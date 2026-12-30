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
const L3 = { 134: 460000, 135: 346000, 163: 300000, 170: 230000, 172: 230000, 180: 90000, 182: 90000, 186: 417000 }; // product code -> range, metres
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
  // Look through the symbology block for the radial data. With nothing to show, radars send a "null" product that
  // holds only a text note (or no symbology block at all): that is an empty map, not an error.
  let p = -1;
  if (dv.getUint32(d + 90) && body.length > 30) {
    let q = 10;
    for (let l = b.getUint16(8); l > 0 && p < 0 && q + 6 < body.length; l--) {
      const end = Math.min(body.length, q + 6 + b.getUint32(q + 2));
      for (let k = q + 6; k + 4 <= end;) { if (b.getUint16(k) === 16) { p = k; break; } k += 4 + b.getUint16(k + 2); }
      q = end;
    }
  }
  if (p < 0) return { empty: true, ng: 1, nr: 360, first: 500, gate: 1000, az: Float32Array.from({ length: 360 }, (_, i) => i + .5), data: new Uint8Array(360), values: new Float32Array(256).fill(NaN), elev: code === 163 || code >= 180 ? dv.getInt16(d + 40) / 10 : 0, t: (day - 1) * 864e5 + sec * 1000, lat: dv.getInt32(d + 2) / 1000, lon: dv.getInt32(d + 6) / 1000 };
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
  } else if (code >= 180) { // terminal radars: first level and step in tenths
    const lo = dv.getInt16(d + 42) / 10, inc = dv.getInt16(d + 44) / 10; for (let i = 2; i < 256; i++) values[i] = lo + (i - 2) * inc;
  } else if (code === 134) {
    const ls = f16(thr(0)), lo = f16(thr(1)), start = thr(2), gs = f16(thr(3)), go = f16(thr(4));
    for (let i = 2; i < 255; i++) values[i] = i < start ? (i - lo) / ls : Math.exp((i - go) / gs);
  } else {
    const scale = dv.getFloat32(d + 42), offset = dv.getFloat32(d + 46), max = Math.min(255, thr(5)), lead = Math.max(1, thr(6)), trail = thr(7);
    for (let i = lead; i <= max - trail; i++) values[i] = (i - offset) / scale;
    if (code !== 163) for (let i = 0; i < 256; i++) values[i] /= 100; // hundredths of an inch
  }
  const gate = code === 186 ? 300 : code >= 180 ? 150 : L3[code] / ng;
  return { topped, ng, nr, first: gate / 2, gate, az, data, values, elev: code === 163 || code >= 180 ? dv.getInt16(d + 40) / 10 : 0, t: (day - 1) * 864e5 + sec * 1000, lat: dv.getInt32(d + 2) / 1000, lon: dv.getInt32(d + 6) / 1000 };
}

/* ---------- Velocity unfolding ----------
   Region based: split the sweep into patches of similar velocity, then join patches in order of how long a border
   they share, shifting the smaller one by whole Nyquist intervals so that the border is as smooth as possible. */
function unfold(s) {
  const { data, ng, nr, scale, offset, nyq, az } = s, N = nr * ng;
  if (!nyq || nyq < 4 || nr < 300) return s;
  const order = Array.from({ length: nr }, (_, i) => i).sort((a, b) => az[a] - az[b]);   // rows by azimuth
  const val = new Float32Array(N), sec = new Uint8Array(N), step = 2 * nyq;
  for (let r = 0; r < nr; r++) { const o = order[r] * ng, q = r * ng; for (let g = 0; g < ng; g++) { const d = data[o + g]; if (d > 1) { const v = (d - offset) / scale; val[q + g] = v / step; sec[q + g] = 1 + Math.max(0, Math.min(2, Math.floor((v / nyq + 1) * 1.5))); } } }
  // Drop isolated gates before building patches; they are put back at the end.
  const lab = new Int32Array(N), stack = new Int32Array(N), sizes = [0]; let n = 0;
  for (let i = 0; i < N; i++) {
    if (!sec[i] || lab[i]) continue;
    const c = sec[i]; let sp = 0, cnt = 0; lab[i] = ++n; stack[sp++] = i;
    while (sp) {
      const k = stack[--sp], g = k % ng; cnt++;
      const near = [g ? k - 1 : -1, g < ng - 1 ? k + 1 : -1, k >= ng ? k - ng : k - ng + N, k + ng < N ? k + ng : k + ng - N];
      for (const j of near) if (j >= 0 && sec[j] === c && !lab[j]) { lab[j] = n; stack[sp++] = j; }
    }
    sizes.push(cnt);
  }
  const edges = Array(n + 1);
  const link = (a, b, d, w) => { let m = edges[a] || (edges[a] = new Map()), e = m.get(b); if (e) { e[0] += w; e[1] += d * w; } else m.set(b, [w, d * w]); };
  const pair = (i, j, w) => { const a = lab[i], b = lab[j]; if (a !== b) { const d = val[i] - val[j]; link(a, b, d, w); link(b, a, -d, w); } };
  for (let r = 0; r < nr; r++) for (let g = 0, last = -1; g < ng; g++) {
    const i = r * ng + g; if (!lab[i]) continue;
    if (last >= 0 && g - last <= 40) pair(i, r * ng + last, g - last === 1 ? 1 : .2 / (g - last));
    last = g;
    for (let k = 1; k <= 12; k++) { const j = ((r + k) % nr) * ng + g; if (lab[j]) { pair(i, j, k === 1 ? 1 : .2 / k); break; } }
  }
  const root = new Int32Array(n + 1), shift = new Int32Array(n + 1), size = Float64Array.from(sizes);
  for (let i = 1; i <= n; i++) root[i] = i;
  const find = i => { let r = i, t = 0; while (root[r] !== r) { t += shift[r]; r = root[r]; } while (root[i] !== r && i !== r) { const nx = root[i], st = shift[i]; root[i] = r; shift[i] = t; t -= st; i = nx; } return r; };
  const heap = [], up = (w, a, b) => { let i = heap.length; heap.push([w, a, b]); while (i) { const p = (i - 1) >> 1; if (heap[p][0] >= w) break; heap[i] = heap[p]; i = p; } heap[i] = [w, a, b]; };
  const pop = () => { const t = heap[0], x = heap.pop(); if (heap.length) { let i = 0; for (;;) { let c = 2 * i + 1; if (c >= heap.length) break; if (c + 1 < heap.length && heap[c + 1][0] > heap[c][0]) c++; if (heap[c][0] <= x[0]) break; heap[i] = heap[c]; i = c; } heap[i] = x; } return t; };
  for (let a = 1; a <= n; a++) if (edges[a]) for (const [b, e] of edges[a]) if (a < b) up(e[0], a, b);
  while (heap.length) {
    let [w, a, b] = pop();
    if (root[a] !== a || root[b] !== b) continue;
    const e = edges[a].get(b); if (!e || Math.abs(e[0] - w) > 1e-6 * w) continue;     // out of date: a newer entry exists
    if (size[a] < size[b]) [a, b] = [b, a];
    const ab = edges[a].get(b), f = Math.round(ab[1] / ab[0]);                              // b moves by f intervals to meet a
    root[b] = a; shift[b] = f; size[a] += size[b]; edges[a].delete(b);
    for (const [c, x] of edges[b]) {
      if (c === a) continue;
      const wt = x[0], sum = x[1] + f * wt, m = edges[c]; m.delete(b);
      link(a, c, sum / wt, wt); link(c, a, -sum / wt, wt); up(edges[a].get(c)[0], a, c);
    }
    edges[b] = null;
  }
  // Each joined area as a whole should need as little shifting as possible.
  const sum = new Map(); for (let i = 1; i <= n; i++) { const r = find(i), f = r === i ? 0 : shift[i], q = sum.get(r) || [0, 0]; q[0] += f * sizes[i]; q[1] += sizes[i]; sum.set(r, q); }
  const fold = new Int8Array(n + 1); for (let i = 1; i <= n; i++) { const r = find(i), q = sum.get(r); fold[i] = Math.max(-4, Math.min(4, (r === i ? 0 : shift[i]) - Math.round(q[0] / q[1]))); }
  // Areas cut off from the main one have no neighbour to compare with, so judge them against the overall wind.
  let main = 0, best = 0; for (const [r, q] of sum) if (q[1] > best) { best = q[1]; main = r; }
  if (best > 4000) {
    const sn = new Float32Array(nr), cs = new Float32Array(nr); for (let r = 0; r < nr; r++) { const t = az[order[r]] * Math.PI / 180; sn[r] = Math.sin(t); cs[r] = Math.cos(t); }
    let ss = 0, cc = 0, sc_ = 0, sv = 0, cv = 0;
    for (let r = 0; r < nr; r++) for (let g = 0; g < ng; g++) { const l = lab[r * ng + g]; if (l && find(l) === main) { const v = val[r * ng + g] + fold[l]; ss += sn[r] * sn[r]; cc += cs[r] * cs[r]; sc_ += sn[r] * cs[r]; sv += sn[r] * v; cv += cs[r] * v; } }
    const det = ss * cc - sc_ * sc_;
    if (det > .02 * (ss + cc) ** 2) {
      const A = (sv * cc - cv * sc_) / det, B = (cv * ss - sv * sc_) / det, off = new Map();
      for (let r = 0; r < nr; r++) for (let g = 0; g < ng; g++) { const l = lab[r * ng + g]; if (!l) continue; const q = find(l); if (q === main) continue; let o = off.get(q); if (!o) off.set(q, o = [0, 0]); o[0] += A * sn[r] + B * cs[r] - val[r * ng + g] - fold[l]; o[1]++; }
      for (let i = 1; i <= n; i++) { const o = off.get(find(i)); if (o) fold[i] = Math.max(-4, Math.min(4, fold[i] + Math.round(o[0] / o[1]))); }
    }
  }
  let top = 0; for (let i = 0; i < N; i++) if (lab[i]) { const v = Math.abs(val[i] + fold[lab[i]]) * step; if (v > top) top = v; }
  const sc = top <= 62 ? 2 : Math.max(1, 125 / top), of = 129, out = new Uint8Array(N);
  for (let r = 0; r < nr; r++) { const o = order[r] * ng, q = r * ng; for (let g = 0; g < ng; g++) { const d = data[o + g]; out[o + g] = d < 2 ? d : Math.max(2, Math.min(255, Math.round((val[q + g] + fold[lab[q + g]]) * step * sc + of))); } }
  return { ...s, data: out, scale: sc, offset: of, unfolded: true };
}

/* ---------- Strongest reflectivity above the -20 C level ----------
   Uses every tilt of one volume at the radar's own resolution. For each half degree and 250 m of range it finds which
   beams pass above the -20 C height, adds the value interpolated right at that height, and keeps the largest. */
function aboveLevel({ tilts, iso, alt }) {
  const RE = 8494667, NA = 720, NG = 1200, GATE = 250, FIRST = 250, T = tilts.slice().sort((a, b) => a.elev - b.elev), n = T.length;
  const data = new Uint8Array(NA * NG), out = new Float32Array(NA).map((_, i) => (i + .5) / 2), idx = [], hgt = [];
  for (const t of T) {
    const I = new Int32Array(NG), H = new Float32Array(NG), e = t.elev * Math.PI / 180;
    for (let g = 0; g < NG; g++) { const th = Math.atan((FIRST + g * GATE) / RE), r = RE * Math.sin(th) / Math.cos(th + e), k = Math.floor((r - t.first) / t.gate + .5); I[g] = k < 0 ? -1 : k; H[g] = RE * Math.cos(e) / Math.cos(th + e) - RE + alt; }
    idx.push(I); hgt.push(H);
    // two nearest radials for every output azimuth, so 1 degree tilts blend smoothly
    const ord = Array.from({ length: t.nr }, (_, i) => i).sort((a, b) => t.az[a] - t.az[b]), m = ord.length; t.lo = new Int32Array(NA); t.hi = new Int32Array(NA); t.f = new Float32Array(NA);
    for (let a = 0, q = 0; a < NA; a++) {
      while (q < m && t.az[ord[q]] <= out[a]) q++;
      const l = ord[(q - 1 + m) % m], h = ord[q % m], gap = (t.az[h] - t.az[l] + 360) % 360 || .5, d = (out[a] - t.az[l] + 360) % 360;
      if (gap > 3) { t.lo[a] = t.hi[a] = d < 1 ? l : gap - d < 1 ? h : -1; } else { t.lo[a] = l; t.hi[a] = h; t.f[a] = d / gap; }
    }
  }
  const NONE = -32, val = (t, a, k) => { // dBZ, NONE for no echo
    if (k < 0 || k >= t.ng || t.lo[a] < 0) return NONE;
    const p = t.data[t.lo[a] * t.ng + k], q = t.data[t.hi[a] * t.ng + k], P = p < 2 ? NONE : (p - t.offset) / t.scale, Q = q < 2 ? NONE : (q - t.offset) / t.scale;
    return P === NONE || Q === NONE ? (t.f[a] < .5 ? P : Q) : P + (Q - P) * t.f[a];
  };
  let peak = NONE;
  for (let a = 0; a < NA; a++) {
    const sn = Math.sin(out[a] * Math.PI / 180), cs = Math.cos(out[a] * Math.PI / 180);
    for (let g = 0; g < NG; g++) {
      const s = FIRST + g * GATE, H = iso.h + (iso.gx * sn + iso.gy * cs) * s; let best = NONE, k = 0;
      while (k < n && hgt[k][g] < H) k++;
      if (k === n) { data[a * NG + g] = 1; continue; }                       // no beam reaches the level here
      if (k > 0) { const lo = val(T[k - 1], a, idx[k - 1][g]), hi = val(T[k], a, idx[k][g]); if (lo > NONE && hi > NONE) best = lo + (hi - lo) * (H - hgt[k - 1][g]) / (hgt[k][g] - hgt[k - 1][g]); }
      for (; k < n; k++) { const v = val(T[k], a, idx[k][g]); if (v > best) best = v; }
      if (best > NONE) { data[a * NG + g] = Math.max(2, Math.min(255, Math.round(best * 2 + 66))); if (best > peak) peak = best; }
    }
  }
  return { nr: NA, ng: NG, first: FIRST, gate: GATE, scale: 2, offset: 66, elev: 0, az: out, data, iso, alt, peak, top: T[n - 1].elev };
}

/* ---------- MRMS rainfall (GRIB2 with PNG packing) ----------
   Adds up one or more national 1-hour grids. Output is tenths of a millimetre over the lower 48. */
const US = { w: -126, e: -66, s: 24, n: 50 };
async function rainTotal(bufs, stride = 1) { let sum = null; for (const b of bufs) sum = await addGrid(b, stride, sum); return sum; }
async function addGrid(buf, stride, sum) {
  let x0, y0, w, h, out, table;
  const { G, t } = await readGrid(buf, (G, D, bits) => {
    if (D.tpl !== 41 || (bits !== 8 && bits !== 16)) throw new Error('unexpected MRMS packing');
    x0 = Math.round((US.w - G.w) / G.dx); y0 = Math.round((G.n - US.n) / G.dy); w = Math.floor((Math.round((US.e - G.w) / G.dx) - x0) / stride); h = Math.floor((Math.round((G.n - US.s) / G.dy) - y0) / stride);
    out = sum?.data || new Uint16Array(w * h); table = new Uint16Array(1 << bits);
    for (let i = 0; i < table.length; i++) table[i] = Math.max(0, Math.min(20000, Math.round(D.val(i) * 10)));   // missing values are negative
    return Math.round((G.n - US.s) / G.dy);
  }, (cur, y, bits) => {
    const Y = y - y0; if (Y < 0 || Y % stride || Y / stride >= h) return;
    const o = Y / stride * w; for (let x = 0; x < w; x++) { const c = x0 + x * stride; out[o + x] += table[bits === 16 ? (cur[c * 2] << 8) | cur[c * 2 + 1] : cur[c]]; }
  });
  return { data: out, w, h, t: Math.max(t, sum?.t || 0), west: G.w + (x0 - .5) * G.dx, north: G.n - (y0 - .5) * G.dy, d: G.dx * stride };
}
/* Lightning: the middle of every cell that had a cloud-to-ground flash, as map positions 0..1 */
async function strikes(buf) {
  const xy = []; let least = 0;
  const { G, t } = await readGrid(buf, (G, D, bits) => {
    if (bits > 24) throw new Error('unexpected MRMS packing');
    if (!bits) return 0;                                                       // one value everywhere: no lightning
    while (least < 2 ** bits && D.val(least) <= 1e-6) { const step = Math.floor((1e-6 * D.k10 - D.R) / D.k2); least = Math.max(least + 1, step); }
    return G.ny;
  }, (cur, y, bits, G, bit0) => {
    const la = (G.n - y * G.dy) * Math.PI / 180, Y = .5 - Math.log(Math.tan(Math.PI / 4 + la / 2)) / (2 * Math.PI), by = bits >> 3;
    for (let x = 0; x < G.nx; x++) {
      let v = 0;
      if (bits === 8) v = cur[x]; else if (bits === 16) v = (cur[x * 2] << 8) | cur[x * 2 + 1]; else if (bits === 24) v = cur[x * 3] * 65536 + (cur[x * 3 + 1] << 8) + cur[x * 3 + 2];
      else for (let b = bit0 + x * bits, k = 0; k < bits; k++, b++) v = v * 2 + ((cur[b >> 3] >> (7 - (b & 7))) & 1);
      if (v >= least) xy.push((G.w + x * G.dx + 180) / 360, Y);
    }
  });
  return { t, data: Float64Array.from(xy) };
}
/* Unpacks a national grid row by row. begin(grid, packing, bits) returns how many rows are wanted; onRow gets the raw row. */
async function readGrid(buf, begin, onRow) {
  let u8 = new Uint8Array(buf); if (u8[0] === 31 && u8[1] === 139) u8 = new Uint8Array(await new Response(new Blob([u8]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
  const dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength), sg = (p, n) => { const v = n === 2 ? dv.getUint16(p) : dv.getUint32(p), h = n === 2 ? 0x8000 : 0x80000000; return v >= h ? -(v - h) : v; };
  if (dv.getUint32(0) !== 0x47524942) throw new Error('not GRIB');
  let p = 16, G, D, img, t;
  while (dv.getUint32(p) !== 0x37373737) {
    const L = dv.getUint32(p), k = u8[p + 4];
    if (k === 1) t = Date.UTC(dv.getUint16(p + 12), u8[p + 14] - 1, u8[p + 15], u8[p + 16], u8[p + 17], u8[p + 18]);
    if (k === 3) G = { nx: dv.getUint32(p + 30), ny: dv.getUint32(p + 34), n: sg(p + 46, 4) / 1e6, w: ((sg(p + 50, 4) / 1e6 + 180) % 360) - 180, dx: dv.getUint32(p + 63) / 1e6, dy: dv.getUint32(p + 67) / 1e6, scan: u8[p + 71] };
    if (k === 5) { const R = dv.getFloat32(p + 11), k2 = 2 ** sg(p + 15, 2), k10 = 10 ** sg(p + 17, 2); D = { tpl: dv.getUint16(p + 9), R, k2, k10, bits: u8[p + 19], val: i => (R + i * k2) / k10 }; }
    if (k === 6 && u8[p + 5] !== 255) throw new Error('unexpected MRMS packing');
    if (k === 7) img = u8.subarray(p + 5, p + L);
    p += L;
  }
  if (G.scan !== 0 || (D.tpl !== 41 && D.tpl !== 0)) throw new Error('unexpected MRMS packing');
  if (!D.bits || !img?.length) { begin(G, D, 0); return { G, t }; }
  if (D.tpl === 0) { const n = begin(G, D, D.bits); for (let y = 0; y < n; y++) { const b = y * G.nx * D.bits; onRow(img.subarray(b >> 3), y, D.bits, G, b & 7); } return { G, t }; }
  const iv = new DataView(img.buffer, img.byteOffset, img.byteLength), bits = img[24] * ({ 0: 1, 2: 3, 6: 4 }[img[25]] || NaN), idat = []; let q = 8;
  if (!bits || img[28]) throw new Error('unexpected MRMS packing');
  while (q < img.length) { const L = iv.getUint32(q); if (iv.getUint32(q + 4) === 0x49444154) idat.push(img.subarray(q + 8, q + 8 + L)); q += 12 + L; }
  const y1 = begin(G, D, bits), bpp = Math.max(1, bits / 8), row = Math.ceil(G.nx * bits / 8);
  const rd = new Blob(idat).stream().pipeThrough(new DecompressionStream('deflate')).getReader();
  let cur = new Uint8Array(row), prev = new Uint8Array(row), y = 0, at = -1, f = 0;
  while (y < y1) {
    const { done, value } = await rd.read(); if (done) throw new Error('short MRMS image');
    let i = 0;
    while (i < value.length && y < y1) {
      if (at < 0) { f = value[i++]; at = 0; continue; }
      const m = Math.min(row - at, value.length - i); cur.set(value.subarray(i, i + m), at); at += m; i += m;
      if (at < row) break;
      if (f === 1) for (let x = bpp; x < row; x++) cur[x] += cur[x - bpp];
      else if (f === 2) for (let x = 0; x < row; x++) cur[x] += prev[x];
      else if (f === 3) for (let x = 0; x < row; x++) cur[x] += ((x < bpp ? 0 : cur[x - bpp]) + prev[x]) >> 1;
      else if (f === 4) for (let x = 0; x < row; x++) { const a = x < bpp ? 0 : cur[x - bpp], b = prev[x], c = x < bpp ? 0 : prev[x - bpp], pa = Math.abs(b - c), pb = Math.abs(a - c), pc = Math.abs(a + b - 2 * c); cur[x] += pa <= pb && pa <= pc ? a : pb <= pc ? b : c; }
      onRow(cur, y, bits, G, 0);
      [cur, prev] = [prev, cur]; at = -1; y++;
    }
  }
  rd.cancel().catch(() => { });
  return { G, t };
}

if (typeof WorkerGlobalScope !== 'undefined') {
  onmessage = async e => {
    const { id, kind, buf } = e.data;
    try {
      const u8 = new Uint8Array(buf);
      if (kind === 'l2') { const { res, xfer } = parseRecord(bunzip2(u8)); postMessage({ id, res }, xfer); }
      else if (kind === 'unfold') { const r = unfold({ ...e.data.meta, data: u8 }); postMessage({ id, res: r }, [r.data.buffer]); }
      else if (kind === 'above') { const r = aboveLevel(e.data.meta); postMessage({ id, res: r }, [r.data.buffer]); }
      else if (kind === 'rain') { const r = await rainTotal(e.data.meta.bufs, e.data.meta.stride); postMessage({ id, res: r }, [r.data.buffer]); }
      else if (kind === 'strikes') { const r = await strikes(buf); postMessage({ id, res: r }, [r.data.buffer]); }
      else { const r = parseL3(u8); postMessage({ id, res: r }, [r.data.buffer, r.az.buffer]); }
    } catch (err) { postMessage({ id, err: String(err && err.message || err) }); }
  };
} else if (typeof module !== 'undefined') module.exports = { bunzip2, parseRecord, parseL3, unfold, aboveLevel, rainTotal, strikes };
