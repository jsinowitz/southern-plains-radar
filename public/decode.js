/* Radar decoding worker: bzip2, NEXRAD Level II records, Level III digital radial products. */
'use strict';

/* ---------- bzip2 ---------- */
let ttBuf = null;
function bunzip2(src, start = 0) {
  if (src[start] !== 0x42 || src[start + 1] !== 0x5a) throw new Error('not bzip2');
  const maxBlock = (src[start + 3] - 48) * 100000;
  if (!ttBuf || ttBuf.length < maxBlock) ttBuf = new Uint32Array(maxBlock);
  const tt = ttBuf;
  let pos = start + 4, buf = 0, cnt = 0;
  let out = new Uint8Array(Math.max(1 << 20, (src.length - start) * 8)), op = 0;
  const bits = n => {
    while (cnt < n) { buf = (buf << 8) | src[pos++]; cnt += 8; }
    cnt -= n;
    return (buf >>> cnt) & ((1 << n) - 1);
  };
  const FAST = 10;
  for (;;) {
    const m1 = bits(24), m2 = bits(24);
    if (m1 === 0x177245 && m2 === 0x385090) break;
    if (m1 !== 0x314159 || m2 !== 0x265359) throw new Error('bad bzip2 block');
    bits(16); bits(16);
    if (bits(1)) throw new Error('randomised bzip2 block');
    const orig = bits(24);
    const used = bits(16), seq = new Uint8Array(256);
    let nUse = 0;
    for (let i = 0; i < 16; i++) if (used & (0x8000 >> i)) {
      const b = bits(16);
      for (let j = 0; j < 16; j++) if (b & (0x8000 >> j)) seq[nUse++] = i * 16 + j;
    }
    const nGroups = bits(3), nSel = bits(15), sel = new Uint8Array(nSel), gm = [0, 1, 2, 3, 4, 5];
    for (let i = 0; i < nSel; i++) {
      let j = 0;
      while (bits(1)) j++;
      const v = gm[j];
      for (; j > 0; j--) gm[j] = gm[j - 1];
      gm[0] = sel[i] = v;
    }
    const alpha = nUse + 2, tables = [];
    for (let t = 0; t < nGroups; t++) {
      const len = new Uint8Array(alpha);
      let c = bits(5);
      for (let i = 0; i < alpha; i++) {
        while (bits(1)) c += bits(1) ? -1 : 1;
        len[i] = c;
      }
      const fast = new Uint16Array(1 << FAST), limit = new Int32Array(22).fill(-1), base = new Int32Array(22), perm = new Uint16Array(alpha);
      let code = 0, p = 0;
      for (let l = 1; l <= 20; l++) {
        base[l] = p - code;
        for (let i = 0; i < alpha; i++) if (len[i] === l) {
          perm[p++] = i;
          if (l <= FAST) fast.fill((i << 5) | l, code << (FAST - l), (code + 1) << (FAST - l));
          code++;
        }
        limit[l] = code - 1;
        code <<= 1;
      }
      tables.push({ fast, limit, base, perm });
    }
    const EOB = nUse + 1, count = new Uint32Array(257), mtf = seq;
    let n = 0, gi = 0, left = 0, T = null, run = 0, runBit = 1;
    for (;;) {
      if (left === 0) { T = tables[sel[gi++]]; left = 50; }
      left--;
      let sym;
      while (cnt < 20) { // may read past the end; zeros are harmless there
        if (cnt > 23) break;
        buf = (buf << 8) | (pos < src.length ? src[pos] : 0); pos++; cnt += 8;
      }
      const f = T.fast[(buf >>> (cnt - FAST)) & 1023];
      if (f) { sym = f >> 5; cnt -= f & 31; }
      else {
        let l = FAST + 1, v = (buf >>> (cnt - l)) & ((1 << l) - 1);
        while (v > T.limit[l]) { l++; if (l > 20) throw new Error('bad huffman code'); v = (buf >>> (cnt - l)) & ((1 << l) - 1); }
        sym = T.perm[v + T.base[l]]; cnt -= l;
      }
      if (sym <= 1) { run += runBit << sym; runBit <<= 1; continue; }
      if (run) {
        const b = mtf[0]; count[b] += run;
        if (n + run > maxBlock) throw new Error('bzip2 overrun');
        tt.fill(b, n, n + run); n += run; run = 0; runBit = 1;
      }
      if (sym === EOB) break;
      const j = sym - 1, b = mtf[j];
      if (j < 16) for (let k = j; k > 0; k--) mtf[k] = mtf[k - 1]; else mtf.copyWithin(1, 0, j);
      mtf[0] = b; count[b]++; tt[n++] = b;
    }
    let sum = 0;
    for (let i = 0; i < 256; i++) { const c = count[i]; count[i] = sum; sum += c; }
    for (let i = 0; i < n; i++) tt[count[tt[i] & 255]++] |= i << 8;
    let p = tt[orig] >>> 8, rep = 0, prev = -1;
    for (let i = 0; i < n; i++) {
      const e = tt[p], b = e & 255; p = e >>> 8;
      if (op + 256 > out.length) { const o = new Uint8Array(out.length * 2); o.set(out); out = o; }
      if (rep === 4) { out.fill(prev, op, op + b); op += b; rep = 0; prev = -1; continue; }
      if (b === prev) rep++; else { rep = 1; prev = b; }
      out[op++] = b;
    }
  }
  return out.subarray(0, op);
}

/* ---------- Level II ---------- */
const WANT = { REF: 'REF', VEL: 'VEL', 'SW ': 'SW', ZDR: 'ZDR', RHO: 'CC' };
const TO8 = { REF: [2, 66], VEL: [2, 129], SW: [2, 129], ZDR: [16, 128], CC: [300, -60.5] };

/* One decompressed record -> list of radial groups, one per elevation number. */
function parseRecord(u8) {
  const dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength), groups = [];
  let g = null, p = 0;
  while (p + 28 <= u8.length) {
    const size = dv.getUint16(p + 12) * 2, type = u8[p + 15];
    if (type !== 31) { p += 2432; continue; }
    const h = p + 28, el = u8[h + 22];
    if (h + 72 > u8.length) break;
    if (!g || g.el !== el) groups.push(g = { el, rads: [], t: (dv.getUint16(h + 8) - 1) * 864e5 + dv.getUint32(h + 4), nyq: 0 });
    const r = { az: dv.getFloat32(h + 12), elev: dv.getFloat32(h + 24), status: u8[h + 21] & 15, m: {} };
    const nb = Math.min(10, dv.getUint16(h + 30));
    for (let i = 0; i < nb; i++) {
      const o = dv.getUint32(h + 32 + i * 4);
      if (!o) continue;
      const b = h + o;
      if (b + 28 > u8.length) continue;
      const name = String.fromCharCode(u8[b + 1], u8[b + 2], u8[b + 3]);
      if (name === 'VOL') { g.lat = dv.getFloat32(b + 8); g.lon = dv.getFloat32(b + 12); g.alt = dv.getInt16(b + 16) + dv.getUint16(b + 18); g.vcp = dv.getUint16(b + 40); }
      else if (name === 'RAD') g.nyq = dv.getInt16(b + 16) / 100;
      else if (WANT[name]) r.m[WANT[name]] = { b: b + 28, ng: dv.getUint16(b + 8), first: dv.getUint16(b + 10), gate: dv.getUint16(b + 12), word: u8[b + 19], scale: dv.getFloat32(b + 20), offset: dv.getFloat32(b + 24) };
    }
    g.rads.push(r);
    p += 12 + size;
  }
  const xfer = [];
  const res = groups.map(g => {
    const n = g.rads.length, az = new Float32Array(n), prods = {};
    let elev = 0;
    g.rads.forEach((r, i) => { az[i] = r.az; elev += r.elev; });
    for (const k of Object.keys(TO8)) {
      const with_ = g.rads.filter(r => r.m[k]);
      if (!with_.length) continue;
      const m0 = with_[0].m[k], ng = Math.max(...with_.map(r => r.m[k].ng)), data = new Uint8Array(n * ng);
      let { scale, offset } = m0;
      if (m0.word === 16) [scale, offset] = TO8[k];
      g.rads.forEach((r, i) => {
        const m = r.m[k];
        if (!m) return;
        if (m.word === 8) data.set(u8.subarray(m.b, Math.min(m.b + m.ng, u8.length)), i * ng);
        else for (let j = 0; j < m.ng; j++) {
          const v = dv.getUint16(m.b + j * 2);
          data[i * ng + j] = v < 2 ? v : Math.max(2, Math.min(255, Math.round((v - m.offset) / m.scale * scale + offset)));
        }
      });
      prods[k] = { ng, first: m0.first, gate: m0.gate, scale, offset, data };
      xfer.push(data.buffer);
    }
    xfer.push(az.buffer);
    const last = g.rads[n - 1].status;
    return { el: g.el, n, az, elev: elev / n, t: g.t, nyq: g.nyq, lat: g.lat, lon: g.lon, alt: g.alt, vcp: g.vcp, end: last === 2 || last === 4, endVol: last === 4, prods };
  });
  return { res, xfer };
}

/* ---------- Level III ---------- */
const L3 = { 134: 460000, 135: 346000, 163: 300000, 170: 230000, 172: 230000 }; // product code -> range, metres
function f16(v) { const f = v & 1023, e = (v >> 10) & 31, s = v >> 15 ? -1 : 1; return s * (e ? 2 ** (e - 16) * (1 + f / 1024) : f / 512); }
function parseL3(u8) {
  let h = -1;
  // The WMO text header varies in length: find the message header by its product code and block divider.
  for (let i = 0; i < 80 && h < 0; i++) {
    const c = (u8[i] << 8) | u8[i + 1];
    if (L3[c] && u8[i + 18] === 255 && u8[i + 19] === 255 && ((u8[i + 30] << 8) | u8[i + 31]) === c) h = i;
  }
  if (h < 0) throw new Error('unknown Level III product');
  const dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength), code = dv.getInt16(h), d = h + 18;
  const thr = i => dv.getUint16(d + 42 + i * 2);
  const day = dv.getUint16(d + 22), sec = dv.getUint32(d + 24);
  const body = u8[h + 120] === 0x42 && u8[h + 121] === 0x5a ? bunzip2(u8, h + 120) : u8.subarray(h + 120);
  const b = new DataView(body.buffer, body.byteOffset, body.byteLength);
  let p = 16; // symbology block header (10) + layer header (6)
  if (b.getUint16(p) !== 16) throw new Error('unexpected Level III packet');
  const ng = b.getUint16(p + 4), nr = b.getUint16(p + 12);
  p += 14;
  const az = new Float32Array(nr), data = new Uint8Array(nr * ng);
  for (let i = 0; i < nr; i++) {
    const nb = b.getUint16(p);
    az[i] = (b.getUint16(p + 2) / 10 + b.getUint16(p + 4) / 20) % 360;
    data.set(body.subarray(p + 6, p + 6 + Math.min(nb, ng)), i * ng);
    p += 6 + nb + (nb & 1);
  }
  const values = new Float32Array(256).fill(NaN);
  let topped = 0;
  if (code === 135) { // echo tops: low bits are the height, high bit means the storm goes above the highest beam
    const mask = thr(0), scale = thr(1), offset = thr(2); topped = thr(3);
    for (let i = 2; i < 256; i++) values[i] = ((i & mask) - offset) / scale;
  } else if (code === 134) {
    const ls = f16(thr(0)), lo = f16(thr(1)), start = thr(2), gs = f16(thr(3)), go = f16(thr(4));
    for (let i = 2; i < 255; i++) values[i] = i < start ? (i - lo) / ls : Math.exp((i - go) / gs);
  } else {
    const scale = dv.getFloat32(d + 42), offset = dv.getFloat32(d + 46), max = Math.min(255, thr(5)), lead = Math.max(1, thr(6)), trail = thr(7);
    for (let i = lead; i <= max - trail; i++) values[i] = (i - offset) / scale;
    if (code !== 163) for (let i = 0; i < 256; i++) values[i] /= 100; // hundredths of an inch
  }
  const gate = L3[code] / ng;
  return { topped, ng, nr, first: gate / 2, gate, az, data, values, elev: code === 163 ? dv.getInt16(d + 40) / 10 : 0, t: (day - 1) * 864e5 + sec * 1000, lat: dv.getInt32(d + 2) / 1000, lon: dv.getInt32(d + 6) / 1000 };
}

if (typeof WorkerGlobalScope !== 'undefined') {
  onmessage = e => {
    const { id, kind, buf } = e.data;
    try {
      const u8 = new Uint8Array(buf);
      if (kind === 'l2') { const { res, xfer } = parseRecord(bunzip2(u8)); postMessage({ id, res }, xfer); }
      else { const r = parseL3(u8); postMessage({ id, res: r }, [r.data.buffer, r.az.buffer]); }
    } catch (err) { postMessage({ id, err: String(err && err.message || err) }); }
  };
} else if (typeof module !== 'undefined') module.exports = { bunzip2, parseRecord, parseL3 };
