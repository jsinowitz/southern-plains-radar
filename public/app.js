'use strict';
/* ===== Configuration ===== */
const SITES = {
  KTLX: ['Oklahoma City, OK', 35.3331, -97.2778], KVNX: ['Vance AFB, OK', 36.7408, -98.1278], KINX: ['Tulsa, OK', 36.1750, -95.5642],
  KFDR: ['Frederick, OK', 34.3622, -98.9767], KAMA: ['Amarillo, TX', 35.2333, -101.7092], KLBB: ['Lubbock, TX', 33.6539, -101.8142],
  KFWS: ['Dallas/Fort Worth, TX', 32.5731, -97.3031], KDYX: ['Dyess AFB, TX', 32.5386, -99.2544], KDDC: ['Dodge City, KS', 37.7608, -99.9689],
  KICT: ['Wichita, KS', 37.6544, -97.4431], KSRX: ['Fort Smith, AR', 35.2906, -94.3617], KLZK: ['Little Rock, AR', 34.8364, -92.2622],
  KSGF: ['Springfield, MO', 37.2353, -93.4006], KSHV: ['Shreveport, LA', 32.4508, -93.8414], KFDX: ['Cannon AFB, NM', 34.6353, -103.6297] };
const REGION = { w: -103.6, e: -90.3, s: 31.9, n: 38.7 };       // pan limits and station box
const STATES = ['OK', 'KS', 'MO', 'AR', 'TX', 'NM', 'LA'];
const FRAMES = 6, TILTS = 4, MIN = 60000, KT = 1.943844;
const HOSTS = {
  l2: 'https://unidata-nexrad-level2.s3.amazonaws.com', chunks: 'https://unidata-nexrad-level2-chunks.s3.amazonaws.com',
  l3: 'https://unidata-nexrad-level3.s3.amazonaws.com', mrms: 'https://noaa-mrms-pds.s3.amazonaws.com', nws: 'https://api.weather.gov' };

/* Color stops: value, r,g,b [, r,g,b at the top of the segment for hard edges] */
const PRODUCTS = {
  REF: { key: 1, name: 'Reflectivity', short: 'REF', unit: 'dBZ', ticks: [0, 20, 40, 60], range: [-10, 75], stops: [[-10, 60, 64, 70], [5, 120, 126, 134], [15, 60, 140, 200], [20, 20, 90, 190], [20.01, 20, 210, 70], [35, 0, 110, 25], [35.01, 255, 235, 0], [45, 225, 150, 0], [50, 255, 40, 20], [60, 150, 0, 0], [60.01, 255, 90, 230], [70, 140, 40, 190], [75, 255, 255, 255]] },
  VEL: { key: 2, name: 'Velocity', short: 'VEL', unit: 'kt', mul: KT, ticks: [-100, -50, 0, 50, 100], range: [-120, 120], stops: [[-120, 255, 130, 240], [-100, 110, 0, 140], [-80, 20, 20, 170], [-64, 60, 220, 240], [-50, 160, 255, 170], [-36, 0, 240, 40], [-10, 0, 100, 10], [-1, 95, 115, 95], [1, 120, 95, 95], [10, 110, 0, 0], [36, 250, 20, 20], [50, 255, 150, 130], [64, 255, 225, 120], [80, 250, 140, 20], [100, 130, 60, 10], [120, 240, 220, 200]] },
  SW: { key: 3, name: 'Spectrum width', short: 'SW', unit: 'kt', mul: KT, ticks: [0, 10, 20, 30, 40], range: [0, 40], stops: [[0, 8, 8, 8], [2.3, 43, 43, 43], [7.8, 121, 121, 121], [11.8, 243, 141, 11], [13.9, 254, 56, 0], [15.9, 247, 2, 0], [18.6, 215, 0, 1], [21.8, 194, 0, 0], [26, 249, 4, 247], [29.5, 162, 78, 205], [30.1, 160, 93, 203], [32, 238, 226, 238], [34.2, 253, 255, 146], [36, 249, 254, 37], [38.2, 160, 236, 55], [40, 118, 227, 64]] },
  H20: { key: 4, name: 'Reflectivity at −20 °C', short: '−20°C', unit: 'dBZ', mosaic: true, ticks: [0, 20, 40, 60], range: [-10, 75] },
  DVIL: { key: 5, name: 'Digital VIL', short: 'DVIL', unit: 'kg/m²', l3: ['DVL'], ticks: [0, 20, 40, 60, 80], range: [0, 80], stops: [[0, 50, 55, 62], [1, 90, 100, 112], [5, 40, 110, 190], [15, 40, 190, 120], [25, 240, 230, 60], [40, 240, 130, 20], [55, 220, 30, 30], [70, 230, 80, 220], [80, 255, 255, 255]] },
  ZDR: { key: 6, name: 'Differential reflectivity', short: 'ZDR', unit: 'dB', ticks: [-2, 0, 2, 4, 6], range: [-3, 7], stops: [[-4, 20, 20, 20], [-1, 95, 95, 100], [0, 190, 190, 195], [0.25, 60, 60, 160], [1, 60, 160, 220], [1.75, 40, 200, 110], [2.5, 240, 240, 80], [3.5, 250, 140, 30], [4.5, 220, 30, 30], [5.5, 240, 110, 200], [7, 255, 255, 255]] },
  KDP: { key: 7, name: 'Specific differential phase', short: 'KDP', unit: '°/km', l3: ['N0K', 'NAK', 'N1K', 'NBK', 'N2K', 'N3K'], ticks: [-1, 0, 1, 2, 4, 6], range: [-2, 7], stops: [[-2, 60, 50, 60], [-0.5, 120, 105, 115], [0, 150, 150, 155], [0.4, 90, 140, 170], [1, 40, 200, 220], [1.6, 30, 170, 60], [2.4, 240, 240, 60], [3.5, 250, 130, 20], [5, 210, 20, 60], [7, 250, 190, 255]] },
  DSTA: { key: 8, name: 'Storm total accumulation', short: 'DSTA', unit: 'in', l3: ['DTA'], ticks: [0, 2, 4, 6, 8], range: [0, 8], rain: 1 },
  DAA: { key: 9, name: 'One-hour accumulation', short: 'DAA', unit: 'in', l3: ['DAA'], ticks: [0, 1, 2, 3, 4], range: [0, 4], rain: .5 },
  CC: { key: 0, name: 'Correlation coefficient', short: 'CC', unit: '', dec: 2, ticks: [.3, .5, .7, .8, .9, 1], range: [.2, 1.05], stops: [[.2, 20, 20, 60], [.45, 50, 50, 130], [.65, 60, 110, 220], [.75, 60, 200, 200], [.8, 60, 200, 80], [.85, 240, 240, 60], [.92, 250, 150, 30], [.96, 210, 30, 30], [.98, 130, 10, 60], [1, 200, 120, 180], [1.05, 250, 230, 245]] } };
PRODUCTS.H20.stops = PRODUCTS.REF.stops;
const RAIN = [[0, 70, 85, 100], [.1, 90, 150, 190], [.5, 40, 100, 200], [1, 40, 180, 80], [2, 240, 230, 60], [3, 245, 140, 20], [4, 220, 30, 30], [6, 220, 70, 200], [8, 255, 255, 255]];
for (const p of Object.values(PRODUCTS)) if (p.rain) p.stops = RAIN.map(s => [s[0] * p.rain, ...s.slice(1)]);
const L2P = ['REF', 'VEL', 'SW', 'ZDR', 'CC'];
const flat = p => p === 'H20' || p === 'DVIL' || p === 'DSTA' || p === 'DAA';

/* ===== State ===== */
const $ = id => document.getElementById(id);
const store = { get(k, d) { try { return localStorage.getItem('spr_' + k) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('spr_' + k, v); } catch { } } };
const PHONE = matchMedia('(max-width:760px),(pointer:coarse)').matches;
const S = { site: 'KTLX', prod: 'REF', tilt: 0, age: 0, lock: false, playing: false, cur: null, mouse: null,
  stn: store.get('stn', '1') === '1', warn: store.get('warn', '1') === '1', watch: store.get('watch', '0') === '1', cnty: store.get('cnty', '1') === '1', cwa: store.get('cwa', '1') === '1', unfold: store.get('unfold', '1') === '1',
  pre: +store.get('pre', PHONE ? 1 : 6), mem: +store.get('mem', PHONE ? 400 : 900), op: +store.get('op', 85) };
const errors = {};
let bytes = 0;
const setErr = (k, m) => { if (m) errors[k] = m; else delete errors[k]; $('msg').textContent = Object.values(errors)[0] || ''; };

/* ===== Network: radar comes straight from NOAA's public storage; alerts fall back to this site's relay ===== */
let nwsRelay = false;
async function get(host, path, signal) {
  const t = AbortSignal.timeout(45000), opt = { signal: signal ? AbortSignal.any([signal, t]) : t };
  let r;
  if (host === 'nws') {
    if (!nwsRelay) try { r = await fetch(HOSTS.nws + path, opt); } catch { nwsRelay = true; }
    if (!r?.ok) r = await fetch('api/nws' + path, opt);
  } else r = await fetch(HOSTS[host] + path, opt);
  if (!r.ok) throw Object.assign(new Error(host + ' returned ' + r.status), { status: r.status });
  return r;
}
async function list(host, params) {
  const r = await get(host, '/?list-type=2&' + new URLSearchParams(params)), x = await r.text();
  return { keys: [...x.matchAll(/<Key>([^<]+)<\/Key>/g)].map(m => m[1]), dirs: [...x.matchAll(/<CommonPrefixes><Prefix>([^<]+)</g)].map(m => m[1]) };
}
const pad = (n, w = 2) => String(n).padStart(w, '0');
const ymd = t => { const d = new Date(t); return [d.getUTCFullYear(), pad(d.getUTCMonth() + 1), pad(d.getUTCDate())]; };
const hms = t => { const d = new Date(t); return [pad(d.getUTCHours()), pad(d.getUTCMinutes()), pad(d.getUTCSeconds())]; };
const stamp = s => { const m = s.match(/(\d{4})_?(\d\d)_?(\d\d)[_-](\d\d)_?(\d\d)_?(\d\d)/); return m ? Date.UTC(m[1], m[2] - 1, m[3], m[4], m[5], m[6]) : NaN; };

/* ===== Worker pool (highest priority first) ===== */
const pool = [], tasks = [], waiting = new Map();
let taskId = 0;
for (let i = 0; i < Math.max(2, Math.min(8, (navigator.hardwareConcurrency || 4) - 1)); i++) {
  const w = new Worker('decode.js'); w.busy = false;
  w.onmessage = e => { w.busy = false; const t = waiting.get(e.data.id); waiting.delete(e.data.id); e.data.err ? t.no(new Error(e.data.err)) : t.ok(e.data.res); feedPool(); };
  pool.push(w);
}
function feedPool() {
  for (const w of pool) {
    if (w.busy || !tasks.length) continue;
    let b = 0; for (let i = 1; i < tasks.length; i++) if (tasks[i].pri() < tasks[b].pri()) b = i;
    const t = tasks.splice(b, 1)[0]; w.busy = true; waiting.set(t.id, t);
    w.postMessage({ id: t.id, kind: t.kind, buf: t.buf, meta: t.meta }, [t.buf]);
  }
}
const decode = (kind, buf, pri, meta) => new Promise((ok, no) => { tasks.push({ id: ++taskId, kind, buf, pri, meta, ok, no }); feedPool(); });

/* ===== Sweep store: memory first, IndexedDB behind it ===== */
const mem = new Map(); let memBytes = 0, db = null;
const have = new Set();           // every sweep we can show, in memory or on disk
const reading = new Set();
const dbReady = new Promise(res => {
  try {
    const q = indexedDB.open('spr-radar-2', 1);
    q.onupgradeneeded = () => { q.result.createObjectStore('sweeps'); q.result.createObjectStore('vols'); q.result.createObjectStore('zones'); };
    q.onsuccess = () => { db = q.result; res(); }; q.onerror = () => res();
  } catch { res(); }
});
const tx = (s, mode, f) => new Promise((ok, no) => { if (!db) return no(new Error('no db')); const q = f(db.transaction(s, mode).objectStore(s)); q.onsuccess = () => ok(q.result); q.onerror = () => no(q.error); });
const pipe = async (u8, S_) => new Uint8Array(await new Response(new Blob([u8]).stream().pipeThrough(S_)).arrayBuffer());
function putMem(k, s) {
  const old = mem.get(k); if (old) { memBytes -= old.data.length; mem.delete(k); dropTex(k); }
  mem.set(k, s); memBytes += s.data.length;
  for (const [ok, o] of mem) {
    if (memBytes <= S.mem * 1e6) break;
    if (o.site === S.site || !o.saved) continue;
    mem.delete(ok); memBytes -= o.data.length;
  }
}
async function addSweep(k, s) {
  putMem(k, s); have.add(k); changed();
  if (!db) return;
  try {
    const { data, ...meta } = s, gz = await pipe(data, new CompressionStream('gzip'));
    await tx('sweeps', 'readwrite', o => o.put({ meta, gz }, k)); s.saved = true;
  } catch { }
}
function getSweep(k) {
  const s = mem.get(k);
  if (s) { mem.delete(k); mem.set(k, s); return s; }
  if (have.has(k) && !reading.has(k)) {
    reading.add(k);
    tx('sweeps', 'readonly', o => o.get(k)).then(async r => {
      if (!r) throw 0;
      putMem(k, { ...r.meta, data: await pipe(r.gz, new DecompressionStream('gzip')), saved: true }); changed();
    }).catch(() => { have.delete(k); const [site, t] = k.split('|'); const v = vols[site]?.get(+t); if (v) v.done = false; pump(); })
      .finally(() => reading.delete(k));
  }
  return null;
}
async function restore() {
  await dbReady; if (!db) return;
  const old = Date.now() - 100 * MIN;
  try {
    const ks = await tx('sweeps', 'readonly', o => o.getAllKeys());
    const t = db.transaction(['sweeps', 'vols'], 'readwrite');
    for (const k of ks) (+k.split('|')[1] < old || !(SITES[k.split('|')[0]] || k.startsWith('MRMS'))) ? t.objectStore('sweeps').delete(k) : have.add(k);
    const vk = await tx('vols', 'readonly', o => o.getAllKeys());
    for (const k of vk) { const [s, tm] = k.split('|'); if (+tm < old) tx('vols', 'readwrite', o => o.delete(k)).catch(() => { }); else if (vols[s]) vols[s].set(+tm, { t: +tm, done: true }); }
  } catch { }
}

/* ===== Volumes and Level III listings ===== */
const vols = {}, l3 = {}, listed = {};
for (const s in SITES) { vols[s] = new Map(); l3[s] = {}; listed[s] = { l2: 0, l3: 0 }; }
const frames = site => [...vols[site].values()].filter(v => v.t > Date.now() - 95 * MIN).sort((a, b) => b.t - a.t).slice(0, FRAMES);
async function listL2(site) {
  listed[site].l2 = Date.now();
  const from = Date.now() - 80 * MIN, days = new Set([from, Date.now()].map(t => ymd(t).join('/')));
  let keys = [];
  for (const d of days) {
    const pre = `${d}/${site}/`;
    keys.push(...(await list('l2', { prefix: pre, 'start-after': `${pre}${site}${ymd(from).join('')}_${hms(from).join('')}` })).keys);
  }
  for (const key of keys) {
    if (!/_V\d\d$/.test(key)) continue;
    const t = stamp(key.split('/').pop().slice(4)), v = vols[site].get(t) || { t };
    v.key = key; vols[site].set(t, v);
  }
  for (const t of vols[site].keys()) if (t < Date.now() - 100 * MIN) vols[site].delete(t);
  listed[site].empty = !frames(site).length;
}
async function listL3(site) {
  listed[site].l3 = Date.now();
  const from = Date.now() - 80 * MIN, id = site.slice(1);
  await Promise.all(Object.values(PRODUCTS).flatMap(p => p.l3 || []).map(async c => {
    const pre = `${id}_${c}_`;
    const { keys } = await list('l3', { prefix: pre, 'start-after': pre + ymd(from).join('_') + '_' + hms(from).join('_') });
    l3[site][c] = keys.map(key => ({ key, t: stamp(key.slice(pre.length)) }));
  }));
}
/* The Level III file that belongs with a volume time. */
function l3For(site, prod, tilt, t) {
  const codes = PRODUCTS[prod].l3.filter(c => l3[site][c]?.length), files = l3[site][codes[flat(prod) ? 0 : tilt]];
  if (!files || !t) return null;
  let b = null; for (const f of files) if (!b || Math.abs(f.t - t) < Math.abs(b.t - t)) b = f;
  return b && Math.abs(b.t - t) < 9 * MIN ? { ...b, k: `${site}|${b.t}|${prod}|${flat(prod) ? 0 : tilt}` } : null;
}
function keyFor(site, prod, tilt, t) {
  if (!PRODUCTS[prod].l3) return `${site}|${t}|${prod}|${tilt}`;
  return l3For(site, prod, tilt, t)?.k;
}

/* ===== MRMS mosaic: one national grid every 2 minutes, independent of the chosen radar ===== */
const mos = { files: [], at: 0, busy: false }, MDIR = 'CONUS/Reflectivity_-20C_00.50/', MNAME = 'MRMS_Reflectivity_-20C_00.50_';
async function listMosaic() {
  if (mos.busy || Date.now() - mos.at < 40000) return;
  mos.busy = true; mos.at = Date.now();
  try {
    const from = Date.now() - 34 * MIN, files = [];
    for (const d of new Set([from, Date.now()].map(t => ymd(t).join('')))) files.push(...(await list('mrms', { prefix: MDIR + d + '/', 'start-after': `${MDIR}${d}/${MNAME}${ymd(from).join('')}-${hms(from).join('')}` })).keys);
    mos.files = files.map(key => ({ key, t: stamp(key.split('/').pop().slice(MNAME.length)) })).filter(f => f.t).sort((a, b) => a.t - b.t);
    mos.files.forEach(f => { f.k = `MRMS|${f.t}|H20|0`; }); setErr('mos');
  } catch (e) { setErr('mos', 'Cannot reach the −20 °C mosaic (' + e.message + ')'); }
  mos.busy = false; changed(); schedulePump();
}
/* Newest grid, then one every 4 minutes (fixed clock slots, so stored grids stay useful). */
function mosFrames() {
  const last = mos.files.at(-1); if (!last) return [];
  const slots = new Map(); for (const f of mos.files) { const q = Math.floor(f.t / (4 * MIN)); if (!slots.has(q)) slots.set(q, f); }
  return [last, ...[...slots.values()].filter(f => f.t < last.t - 1.5 * MIN).reverse()].slice(0, FRAMES);
}
async function loadMosaic(j) {
  const b = await (await get('mrms', '/' + j.mos.key, j.ac.signal)).arrayBuffer(); bytes += b.byteLength;
  addSweep(j.mos.k, { ...await decode('mrms', b, () => j.s()), site: 'MRMS', prod: 'H20', tilt: 0 });
}
const timeline = () => PRODUCTS[S.prod].mosaic ? mosFrames() : frames(S.site);

/* ===== Turning Level II records into sweeps ===== */
class Volume {
  constructor(site, t, live) { Object.assign(this, { site, t, live, cur: null, angles: [], got: {}, full: false, jobs: [] }); }
  feed(groups) {
    for (const g of groups) {
      if (this.cur && this.cur.el !== g.el) this.close();
      (this.cur ||= { el: g.el, gs: [] }).gs.push(g);
      if (g.end) this.close();
    }
  }
  close() {
    const c = this.cur; this.cur = null; if (!c) return;
    const n = c.gs.reduce((a, g) => a + g.n, 0); if (n < 300) return;
    const elev = c.gs.reduce((a, g) => a + g.elev * g.n, 0) / n, g0 = c.gs[0];
    let tilt = this.angles.findIndex(a => Math.abs(a - elev) < .2);
    if (tilt < 0) { this.angles.push(elev); tilt = this.angles.length - 1; }
    if (tilt >= TILTS) { this.full = true; return; }
    const az = new Float32Array(n); { let i = 0; for (const g of c.gs) { az.set(g.az, i); i += g.n; } }
    const doppler = c.gs.some(g => g.prods.VEL);
    for (const p of L2P) {
      const m = c.gs.find(g => g.prods[p])?.prods[p]; if (!m) continue;
      const id = p + tilt, prev = this.got[id];
      // Split cuts: the surveillance pass has longer-range reflectivity than the Doppler pass.
      if (prev && (!this.live || (p === 'REF' && doppler && !prev.doppler))) continue;
      const w = Math.max(...c.gs.map(g => g.prods[p]?.ng || 0));
      let used = 0;
      for (const g of c.gs) { const q = g.prods[p]; if (!q) continue; for (let r = 0; r < g.n; r++) { let j = q.ng - 1; const o = r * q.ng; while (j >= used && !q.data[o + j]) j--; if (j >= used) used = j + 1; } }
      used = Math.max(1, Math.min(w, used));
      const data = new Uint8Array(n * used); let row = 0;
      for (const g of c.gs) { const q = g.prods[p]; if (q) for (let r = 0; r < g.n; r++) data.set(q.data.subarray(r * q.ng, r * q.ng + Math.min(used, q.ng)), (row + r) * used); row += g.n; }
      this.got[id] = { doppler };
      const key = `${this.site}|${this.t}|${p}|${tilt}`, sweep = { site: this.site, prod: p, tilt, elev, t: g0.t, vcp: g0.vcp, nyq: g0.nyq, nr: n, ng: used, first: m.first, gate: m.gate, scale: m.scale, offset: m.offset, az, data, lat: g0.lat || SITES[this.site][1], lon: g0.lon || SITES[this.site][2] };
      if (p !== 'VEL') { addSweep(key, sweep); continue; }
      const { data: raw, ...meta } = sweep, keep = raw.slice();
      this.jobs.push(decode('unfold', raw.buffer, () => -2, meta).catch(e => { console.warn('unfold', e.message); return { ...meta, data: keep }; }).then(v => addSweep(key, v)));
    }
  }
}
/* Feeds bytes in; hands complete compressed records out to the workers and results back in order. */
class RecordStream {
  constructor(vol, pri) { Object.assign(this, { vol, pri, buf: new Uint8Array(0), skip: 24, out: Promise.resolve() }); }
  push(u8) {
    let b = this.buf.length ? new Uint8Array(this.buf.length + u8.length) : u8;
    if (this.buf.length) { b.set(this.buf); b.set(u8, this.buf.length); }
    let p = 0;
    if (this.skip) { if (b.length < 24) { this.buf = b; return; } p = this.skip; this.skip = 0; }
    while (p + 4 <= b.length) {
      const n = Math.abs(new DataView(b.buffer, b.byteOffset + p).getInt32(0)); if (!n || p + 4 + n > b.length) break;
      const job = decode('l2', b.slice(p + 4, p + 4 + n).buffer, this.pri); job.catch(() => { });
      this.out = this.out.then(() => job).then(r => { if (!this.dead) this.vol.feed(r); }, e => console.warn(this.vol.site, e.message));
      p += 4 + n;
    }
    this.buf = b.slice(p);
  }
}

/* ===== Download scheduler: lowest score first ===== */
const running = new Map(), failed = new Map();
let rank = Object.keys(SITES);
const score = (site, age, isL3) => { const r = rank.indexOf(site); return (r === 0 ? age : 6 + r * 1.5 + age * 2) + (isL3 ? (PRODUCTS[S.prod].l3 && r === 0 ? -.5 : 1.5) : 0); };
function wanted() {
  const out = [];
  rank.slice(0, S.pre).forEach(site => frames(site).forEach((v, age) => {
    if (v.key && !v.done) out.push({ id: v.key, l2: true, site, v, s: () => score(site, age, false) });
    for (const p in PRODUCTS) if (PRODUCTS[p].l3) for (let t = 0; t < (flat(p) ? 1 : TILTS); t++) {
      const f = l3For(site, p, t, v.t);
      if (f && !have.has(f.k)) out.push({ id: f.key, site, f, p, t, s: () => score(site, age, true) });
    }
  }));
  mosFrames().forEach((f, age) => { if (!have.has(f.k) && (S.prod === 'H20' || !PHONE)) out.push({ id: f.key, mos: f, s: () => S.prod === 'H20' ? age - .5 : 5 + age }); });
  return out.filter(j => !running.has(j.id) && (failed.get(j.id) || 0) < Date.now()).sort((a, b) => a.s() - b.s());
}
function pump() {
  const q = wanted(), seen = new Set();
  for (const [isL2, max] of [[true, 3], [false, 5]]) {
    const act = [...running.values()].filter(j => !!j.l2 === isL2);
    for (const j of q) {
      if (!!j.l2 !== isL2 || seen.has(j.id)) continue;
      if (act.length >= max) {
        const worst = act.reduce((a, b) => a.s() > b.s() ? a : b);
        if (!isL2 || worst.s() < j.s() + 4) break;
        worst.ac.abort(); act.splice(act.indexOf(worst), 1); running.delete(worst.id);
      }
      seen.add(j.id); act.push(j); start(j);
    }
  }
  status();
}
async function start(j) {
  j.ac = new AbortController(); running.set(j.id, j);
  try { await (j.l2 ? loadL2(j) : j.mos ? loadMosaic(j) : loadL3(j)); failed.delete(j.id); setErr('dl'); }
  catch (e) { if (!j.ac.signal.aborted) { failed.set(j.id, Date.now() + 20000); setErr('dl', 'Radar download failed: ' + e.message); } }
  if (running.get(j.id) === j) running.delete(j.id);
  changed(); schedulePump();
}
let pumpT = 0; const schedulePump = () => { if (!pumpT) pumpT = setTimeout(() => { pumpT = 0; pump(); }, 30); };
async function loadL2(j) {
  const vol = new Volume(j.site, j.v.t, false), rs = new RecordStream(vol, () => j.s());
  const r = await get('l2', '/' + j.v.key, j.ac.signal), rd = r.body.getReader();
  try {
    while (!vol.full) { const { done, value } = await rd.read(); if (done) break; bytes += value.length; rs.push(value); }
  } catch (e) { rs.dead = true; throw e; }
  if (vol.full) rd.cancel().catch(() => { });   // upper tilts are not used, so stop paying for them
  await rs.out; vol.close(); await Promise.all(vol.jobs);
  if (!Object.keys(vol.got).length) throw new Error('no usable data in ' + j.v.key);
  j.v.done = true; if (db) tx('vols', 'readwrite', o => o.put(1, `${j.site}|${j.v.t}`)).catch(() => { });
}
async function loadL3(j) {
  const b = await (await get('l3', '/' + j.f.key, j.ac.signal)).arrayBuffer(); bytes += b.byteLength;
  const r = await decode('l3', b, () => j.s());
  addSweep(j.f.k, { ...r, site: j.site, prod: j.p, tilt: j.t });
}

/* ===== Live scan of the current radar, piece by piece ===== */
const live = { site: null };
const chunkInfo = k => { const m = k.match(/\/(\d+)\/(\d{8}-\d{6})-(\d+)-(\w)$/); return m && { key: k, vol: +m[1], t: stamp(m[2]), n: +m[3], type: m[4] }; };
const chunkList = async (site, n) => (await list('chunks', { prefix: `${site}/${n}/` })).keys.map(chunkInfo).filter(Boolean).sort((a, b) => a.t - b.t || a.n - b.n);
async function newestVolume(site) {
  // Volume folders 1-999 are reused in a ring, so search for the point where time jumps back.
  const nums = (await list('chunks', { prefix: site + '/', delimiter: '/' })).dirs.map(d => +d.split('/')[1]).sort((a, b) => a - b);
  if (!nums.length) return null;
  const time = async i => (await list('chunks', { prefix: `${site}/${nums[i]}/`, 'max-keys': 1 })).keys.map(chunkInfo)[0]?.t || 0;
  const t0 = await time(0); let lo = 0, hi = nums.length - 1;
  while (lo < hi) { const mid = (lo + hi + 1) >> 1; (await time(mid)) >= t0 ? lo = mid : hi = mid - 1; }
  return nums[lo];
}
async function livePoll() {
  const site = S.site;
  if (document.hidden) return;
  if (live.site !== site) {
    Object.assign(live, { site, num: null, vol: null, seen: null });
    const n = await newestVolume(site); if (S.site !== site || live.site !== site) return;
    live.num = n;
  }
  if (!live.num) { live.site = null; return; }
  let cs = await chunkList(site, live.num); if (S.site !== site || !cs.length) return;
  const tm = cs[cs.length - 1].t; cs = cs.filter(c => c.t === tm);
  if (tm < Date.now() - 30 * MIN) { live.site = null; return; }
  const v = vols[site].get(tm) || { t: tm };
  if (!v.done) {
    if (live.vol?.t !== tm) { live.vol = new Volume(site, tm, true); live.rs = new RecordStream(live.vol, () => -1); live.next = 1; }
    vols[site].set(tm, v);
    for (const c of cs) {
      if (c.n !== live.next) continue;
      const b = new Uint8Array(await (await get('chunks', '/' + c.key)).arrayBuffer()); if (S.site !== site) return;
      bytes += b.length; live.rs.push(b); live.next++;
    }
    await live.rs.out; await Promise.all(live.vol.jobs);
  }
  if (v.done || cs[cs.length - 1].type === 'E') {
    if (!v.done && live.next > cs.length) { v.done = true; if (db) tx('vols', 'readwrite', o => o.put(1, `${site}|${tm}`)).catch(() => { }); }
    const nx = live.num % 999 + 1, nc = await chunkList(site, nx);
    if (nc.length && nc[nc.length - 1].t > tm && S.site === site) { live.num = nx; live.soon = true; }
  }
}
(async function liveLoop() {
  for (;;) {
    live.soon = false; const before = S.site;
    try { await livePoll(); setErr('live'); } catch (e) { console.warn('live', e.message); live.site = null; }
    changed();
    for (let i = 0; i < (live.soon ? 1 : 16) && S.site === before; i++) await new Promise(r => setTimeout(r, 500));
    if (S.site !== before) await new Promise(r => setTimeout(r, 1200)); // settle while panning
  }
})();

/* ===== Periodic listing ===== */
const listing = new Set();
function refreshLists() {
  if (document.hidden) return;
  listMosaic();
  rank.slice(0, S.pre).forEach((site, r) => {
    for (const [kind, fn, every] of [['l2', listL2, r ? 90 : 40], ['l3', listL3, r ? 150 : 60]]) {
      const id = site + kind;
      if (listing.has(id) || Date.now() - listed[site][kind] < every * 1000) continue;
      listing.add(id);
      fn(site).then(() => setErr('list'), e => { listed[site][kind] = Date.now() - (every - 15) * 1000; setErr('list', 'Cannot reach the radar feed (' + e.message + ')'); })
        .finally(() => { listing.delete(id); changed(); schedulePump(); });
    }
  });
  schedulePump();
}

/* ===== What to show ===== */
function resolve() {
  const fs = timeline();
  for (let a = S.age; a < fs.length; a++) {
    const k = fs[a].k || keyFor(S.site, S.prod, flat(S.prod) ? 0 : S.tilt, fs[a].t), s = k && getSweep(k);
    if (s) return { k, s, a };
    if (S.age > 0 || (k && reading.has(k))) break;       // only the newest frame falls back to the one before it
  }
  return null;
}
let dirty = false; function changed() { if (!dirty) { dirty = true; requestAnimationFrame(() => { dirty = false; draw(); panels(); }); } }

/* ===== Map geometry (Web Mercator, world = 0..1) ===== */
const mx = lon => (lon + 180) / 360, my = lat => .5 - Math.log(Math.tan(Math.PI / 4 + lat * Math.PI / 360)) / (2 * Math.PI);
const lonOf = x => x * 360 - 180, latOf = y => Math.atan(Math.sinh(Math.PI * (1 - 2 * y))) * 180 / Math.PI;
const V = { x: mx(-97.6), y: my(35.4), z: 7.2, w: 0, h: 0, d: 1 };
const scale = () => 256 * 2 ** V.z, px = (x, y) => [(x - V.x) * scale() + V.w / 2, (y - V.y) * scale() + V.h / 2], unpx = (a, b) => [(a - V.w / 2) / scale() + V.x, (b - V.h / 2) / scale() + V.y];
const R = Math.PI / 180;
function polar(site, lat, lon) { // ground distance (m) and azimuth from a radar
  const [la0, lo0] = Array.isArray(site) ? site : SITES[site].slice(1), a = la0 * R, b = lat * R, dl = (lon - lo0) * R;
  const h = Math.sin((b - a) / 2) ** 2 + Math.cos(a) * Math.cos(b) * Math.sin(dl / 2) ** 2;
  return { d: 2 * 6371000 * Math.asin(Math.sqrt(h)), az: (Math.atan2(Math.sin(dl) * Math.cos(b), Math.cos(a) * Math.sin(b) - Math.sin(a) * Math.cos(b) * Math.cos(dl)) / R + 360) % 360 };
}
function moved() {
  V.z = Math.max(5.6, Math.min(14, V.z));
  V.x = Math.max(mx(REGION.w), Math.min(mx(REGION.e), V.x)); V.y = Math.max(my(REGION.n), Math.min(my(REGION.s), V.y));
  const la = latOf(V.y), lo = lonOf(V.x), d = Object.fromEntries(Object.keys(SITES).map(s => [s, polar(s, la, lo).d]));
  const near = Object.keys(SITES).sort((a, b) => d[a] - d[b]);
  if (!S.lock && near[0] !== S.site && d[near[0]] < d[S.site] * .92) setSite(near[0]);
  rank = [S.site, ...near.filter(s => s !== S.site)];
  changed(); schedulePump();
}
function setSite(s) { if (s === S.site) return; S.site = s; rank = [s, ...rank.filter(x => x !== s)]; refreshLists(); feedPool(); changed(); }

/* ===== WebGL radar layer ===== */
const gl = $('gl').getContext('webgl2', { premultipliedAlpha: true, antialias: false });
const tex = new Map(), GU = {}; let prog, gprog, U;
if (!gl) setErr('gl', 'This browser has WebGL2 turned off, so radar cannot be drawn.');
else {
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; };
  prog = gl.createProgram();
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, `#version 300 es
  uniform vec4 view; uniform float ext; out vec2 m;           // view: site offset and scale in clip units
  void main(){ vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.; m=q*ext; gl_Position=vec4(view.xy+m*view.zw,0,1);} `));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, `#version 300 es
  precision highp float; precision highp usampler2D;
  in vec2 m; out vec4 o; uniform usampler2D data, azs; uniform sampler2D lut;
  uniform float lat0, y0, first, gate, elev, alpha; uniform ivec2 dim;
  const float PI=3.14159265;
  void main(){
    float lat=2.*atan(exp(y0+m.y))-PI/2., c0=cos(lat0), c1=cos(lat);
    float a=sin((lat-lat0)/2.), b=sin(m.x/2.), s=2.*asin(sqrt(a*a+c0*c1*b*b))*6371000./8494667.;
    float r=8494667.*sin(s)/cos(s+elev);
    int g=int(floor((r-first)/gate+.5)); if(g<0||g>=dim.x) discard;
    float az=atan(sin(m.x)*c1, c0*sin(lat)-sin(lat0)*c1*cos(m.x)); if(az<0.) az+=2.*PI;
    uint row=texelFetch(azs,ivec2(min(3599,int(az/(2.*PI)*3600.)),0),0).r; if(row==65535u) discard;
    vec4 c=texelFetch(lut,ivec2(int(texelFetch(data,ivec2(g,int(row)),0).r),0),0);
    o=vec4(c.rgb*c.a*alpha,c.a*alpha);
  }`));
  gl.linkProgram(prog); if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
  gprog = gl.createProgram();
  gl.attachShader(gprog, sh(gl.VERTEX_SHADER, `#version 300 es
  uniform vec4 box; uniform vec2 ys; out vec2 p;             // box: left, top, right, bottom in clip units; ys: Mercator y
  void main(){ vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1); p=vec2(q.x,mix(ys.x,ys.y,q.y)); gl_Position=vec4(mix(box.x,box.z,q.x),mix(box.y,box.w,q.y),0,1);} `));
  gl.attachShader(gprog, sh(gl.FRAGMENT_SHADER, `#version 300 es
  precision highp float; precision highp usampler2D;
  in vec2 p; out vec4 o; uniform usampler2D data; uniform sampler2D lut; uniform ivec2 dim; uniform vec2 lat; uniform float alpha;  // lat: north edge, cell size
  void main(){ float la=degrees(2.*atan(exp(p.y))-1.57079633); ivec2 c=ivec2(int(p.x*float(dim.x)),int(floor((lat.x-la)/lat.y)));
    if(c.x<0||c.y<0||c.x>=dim.x||c.y>=dim.y) discard; vec4 k=texelFetch(lut,ivec2(int(texelFetch(data,c,0).r),0),0); o=vec4(k.rgb*k.a*alpha,k.a*alpha); }`));
  gl.linkProgram(gprog); if (!gl.getProgramParameter(gprog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(gprog));
  for (const n of ['box', 'ys', 'data', 'lut', 'dim', 'lat', 'alpha']) GU[n] = gl.getUniformLocation(gprog, n);
  U = n => gl.getUniformLocation(prog, n); const loc = {}; for (const n of ['view', 'ext', 'data', 'azs', 'lut', 'lat0', 'y0', 'first', 'gate', 'elev', 'alpha', 'dim']) loc[n] = U(n); U = loc;
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
}
function colorAt(p, v) {
  const s = p.stops; if (v <= s[0][0]) return s[0].slice(1, 4);
  for (let i = 1; i < s.length; i++) if (v <= s[i][0]) { const f = (v - s[i - 1][0]) / (s[i][0] - s[i - 1][0]); return [1, 2, 3].map(j => s[i - 1][j] + (s[i][j] - s[i - 1][j]) * f); }
  return s[s.length - 1].slice(1, 4);
}
const valueOf = (s, raw) => { if (s.values) return s.values[raw]; if (raw < 2) return NaN; let v = (raw - s.offset) / s.scale; if (s.unfolded && !S.unfold) v -= 2 * s.nyq * Math.floor((v + s.nyq) / (2 * s.nyq)); return v * (PRODUCTS[s.prod].mul || 1); };
function azLut(s) { // nearest radial for each tenth of a degree
  const a = new Uint16Array(3600).fill(65535), best = new Float32Array(3600).fill(9), half = s.nr > 500 ? .5 : 1;
  for (let i = 0; i < s.nr; i++) for (let k = Math.floor((s.az[i] - half) * 10); k <= (s.az[i] + half) * 10; k++) {
    const d = Math.abs(k / 10 + .05 - s.az[i]), j = (k + 3600) % 3600; if (d < best[j] && d <= half) { best[j] = d; a[j] = i; }
  }
  return a;
}
function mkTex(unit, w, h, ifmt, fmt, d) {
  const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t);
  gl.texImage2D(gl.TEXTURE_2D, 0, ifmt, w, h, 0, fmt, d instanceof Uint16Array ? gl.UNSIGNED_SHORT : gl.UNSIGNED_BYTE, d);
  for (const p of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, p, gl.NEAREST);
  for (const p of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, p, gl.CLAMP_TO_EDGE);
  return t;
}
function dropTex(k) { const t = tex.get(k); if (t) { t.t.forEach(x => gl.deleteTexture(x)); tex.delete(k); } }
function texFor(k, s) {
  let t = tex.get(k); if (t) { tex.delete(k); tex.set(k, t); return t; }
  const c = new Uint8Array(1024), p = PRODUCTS[s.prod];
  for (let i = 0; i < 256; i++) {
    const v = valueOf(s, i);
    if (Number.isFinite(v)) { if ((p.rain || s.prod === 'DVIL' || s.prod === 'ET') && v <= 0) continue; c.set([...colorAt(p, v).map(Math.round), 255], i * 4); }
    else if (i === 1 && (s.prod === 'VEL' || s.prod === 'SW')) c.set([105, 0, 140, 255], 4);
  }
  t = { az: s.grid ? new Uint16Array(3600) : azLut(s) };
  t.t = [mkTex(0, s.ng, s.nr, gl.R8UI, gl.RED_INTEGER, s.data), mkTex(1, 3600, 1, gl.R16UI, gl.RED_INTEGER, t.az), mkTex(2, 256, 1, gl.RGBA8, gl.RGBA, c)];
  tex.set(k, t); if (tex.size > 90) dropTex(tex.keys().next().value);
  return t;
}
function drawRadar() {
  if (!gl) return;
  gl.viewport(0, 0, gl.canvas.width, gl.canvas.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
  const r = resolve();
  if (r) S.cur = { ...r, prod: S.prod };
  else if (S.cur && (S.cur.prod !== S.prod || ((S.cur.s.site === S.site || S.cur.s.grid) && !have.has(S.cur.k)))) S.cur = null;
  S.stale = !r; if (!S.cur) return;
  if (S.cur.s.grid) {
    const { k, s } = S.cur, t = texFor(k, s), merc = la => Math.log(Math.tan(Math.PI / 4 + la * R / 2)), S_ = s.north - s.dy * s.nr, [l, tp] = px(mx(s.west), my(s.north)), [rt, bt] = px(mx(s.west + s.dx * s.ng), my(S_));
    gl.useProgram(gprog); t.t.forEach((x, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, x); });
    gl.uniform1i(GU.data, 0); gl.uniform1i(GU.lut, 2); gl.uniform2i(GU.dim, s.ng, s.nr); gl.uniform4f(GU.box, l / V.w * 2 - 1, 1 - tp / V.h * 2, rt / V.w * 2 - 1, 1 - bt / V.h * 2);
    gl.uniform2f(GU.ys, merc(s.north), merc(S_)); gl.uniform2f(GU.lat, s.north, s.dy); gl.uniform1f(GU.alpha, S.op / 100); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); return;
  }
  const { k, s } = S.cur, t = texFor(k, s), sc = scale(), tau = 2 * Math.PI, [cx, cy] = px(mx(s.lon), my(s.lat));
  gl.useProgram(prog); t.t.forEach((x, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, x); });
  gl.uniform1i(U.data, 0); gl.uniform1i(U.azs, 1); gl.uniform1i(U.lut, 2); gl.uniform2i(U.dim, s.ng, s.nr);
  gl.uniform4f(U.view, cx / V.w * 2 - 1, 1 - cy / V.h * 2, sc / tau / V.w * 2, sc / tau / V.h * 2);
  gl.uniform1f(U.ext, (s.first + s.gate * s.ng) / 6371000 / Math.cos(s.lat * R) * 1.09);
  gl.uniform1f(U.lat0, s.lat * R); gl.uniform1f(U.y0, Math.log(Math.tan(Math.PI / 4 + s.lat * R / 2)));
  gl.uniform1f(U.first, s.first); gl.uniform1f(U.gate, s.gate); gl.uniform1f(U.elev, s.elev * R); gl.uniform1f(U.alpha, S.op / 100);
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
}
/* Same geometry as the shader, for the cursor readout. */
function sample(lat, lon) {
  const c = S.cur; if (!c) return null;
  if (c.s.grid) { const s = c.s, x = Math.floor((lon - s.west) / s.dx), y = Math.floor((s.north - lat) / s.dy), raw = x >= 0 && y >= 0 && x < s.ng && y < s.nr ? s.data[y * s.ng + x] : 0; return { raw, v: valueOf(s, raw), grid: true }; }
  const s = c.s, { d, az } = polar([s.lat, s.lon], lat, lon), th = d / 8494667, r = 8494667 * Math.sin(th) / Math.cos(th + s.elev * R);
  const g = Math.floor((r - s.first) / s.gate + .5), row = texFor(c.k, s).az[Math.min(3599, Math.floor(az * 10))];
  const hgt = Math.sqrt(r * r + 8494667 ** 2 + 2 * r * 8494667 * Math.sin(s.elev * R)) - 8494667;
  const raw = g >= 0 && g < s.ng && row !== 65535 ? s.data[row * s.ng + g] : 0;
  return { raw, v: valueOf(s, raw), d, az, hgt };
}

/* ===== Base map and overlay ===== */
const base = $('base').getContext('2d'), ov = $('ov').getContext('2d'), tiles = new Map();
function tile(style, z, x, y) {
  const k = `${style}/${z}/${x}/${y}`; let t = tiles.get(k);
  if (!t) { t = new Image(); t.crossOrigin = 'anonymous'; t.onload = () => { t.ok = true; changed(); }; t.src = `https://basemap.nationalmap.gov/arcgis/rest/services/${style}/MapServer/tile/${z}/${y}/${x}`; tiles.set(k, t); if (tiles.size > 700) tiles.delete(tiles.keys().next().value); }
  return t.ok ? t : null;
}
function drawTiles(c, style) {
  const z = Math.max(4, Math.min(16, Math.round(V.z))), n = 2 ** z, s = scale() / n, [x0, y0] = unpx(0, 0), [x1, y1] = unpx(V.w, V.h);
  for (let x = Math.floor(x0 * n); x <= x1 * n; x++) for (let y = Math.floor(y0 * n); y <= y1 * n; y++) {
    const [a, b] = px(x / n, y / n), t = tile(style, z, x, y);
    if (t) { c.drawImage(t, a, b, s + .5, s + .5); continue; }
    for (let u = 1; u < 4; u++) { const p = tiles.get(`${style}/${z - u}/${x >> u}/${y >> u}`); if (p?.ok) { const f = p.width >> u, m = (1 << u) - 1; c.drawImage(p, (x & m) * f, (y & m) * f, f, f, a, b, s + .5, s + .5); break; } }
  }
}
const OX = mx(-97), OY = my(35), PK = 1e6;            // path units, kept near zero for precision
const pathView = c => { const k = scale() / PK * V.d, [a, b] = px(OX, OY); c.setTransform(k, 0, 0, k, a * V.d, b * V.d); return k / V.d; };
const lines = {};
fetch('https://cdn.jsdelivr.net/npm/us-atlas@3/counties-10m.json').then(r => r.json()).then(t => {
  const { scale: k, translate: o } = t.transform, st = new Set(), walk = a => a.forEach(v => Array.isArray(v) ? walk(v) : st.add(v < 0 ? ~v : v));
  t.objects.states.geometries.forEach(g => g.arcs && walk(g.arcs)); lines.county = new Path2D(); lines.state = new Path2D();
  t.arcs.forEach((arc, i) => {
    let x = 0, y = 0, inside = false; const pts = arc.map(([dx, dy]) => { x += dx; y += dy; const lo = x * k[0] + o[0], la = y * k[1] + o[1]; if (lo > -108 && lo < -86 && la > 29 && la < 41) inside = true; return [(mx(lo) - OX) * PK, (my(la) - OY) * PK]; });
    if (inside) pts.forEach((p, j) => lines[st.has(i) ? 'state' : 'county'][j ? 'lineTo' : 'moveTo'](...p));
  }); changed();
}).catch(() => { });

/* NWS county warning areas */
const CWAS = 'ABQ AMA DDC EAX EWX FWD GLD ICT LSX LUB LZK MAF MEG OUN PAH PUB SGF SHV SJT TOP TSA'.split(' '), offices = [];
(async () => {
  await dbReady;
  let j = await tx('zones', 'readonly', o => o.get('cwa-1')).catch(() => null);
  if (!j) {
    const q = new URLSearchParams({ where: `cwa IN ('${CWAS.join("','")}')`, outFields: 'cwa,lon,lat', returnGeometry: 'true', outSR: '4326', maxAllowableOffset: '0.003', geometryPrecision: '4', f: 'geojson' });
    j = await (await fetch('https://mapservices.weather.noaa.gov/static/rest/services/nws_reference_maps/nws_reference_map/MapServer/1/query?' + q)).json();
    if (!j.features?.length) throw new Error('no areas returned');
    tx('zones', 'readwrite', o => o.put(j, 'cwa-1')).catch(() => { });
  }
  for (const f of j.features) { const path = geoPath(f.geometry); if (path) offices.push({ id: f.properties.cwa, path, x: mx(f.properties.lon), y: my(f.properties.lat) }); }
  changed();
})().catch(e => console.warn('CWA borders', e.message));
function drawCwa(c) {
  const k = pathView(c); c.strokeStyle = 'rgba(0,0,0,.55)'; c.lineWidth = 4 / k; for (const o of offices) c.stroke(o.path);
  c.strokeStyle = '#b9a2ff'; c.lineWidth = 1.8 / k; for (const o of offices) c.stroke(o.path);
  c.setTransform(V.d, 0, 0, V.d, 0, 0); c.font = '700 13px system-ui'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = 3; c.strokeStyle = 'rgba(0,0,0,.8)'; c.fillStyle = '#c9b8ff';
  for (const o of offices) { const [x, y] = px(o.x, o.y); c.strokeText(o.id, x, y); c.fillText(o.id, x, y); }
}

function draw() {
  drawRadarBase(); drawRadar();
  const c = ov; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, c.canvas.width, c.canvas.height);
  if (lines.state) { const k = pathView(c); if (S.cnty) { c.strokeStyle = 'rgba(190,200,212,.32)'; c.lineWidth = .8 / k; c.stroke(lines.county); } c.strokeStyle = 'rgba(235,240,245,.75)'; c.lineWidth = 1.4 / k; c.stroke(lines.state); }
  if (S.cwa) drawCwa(c);
  c.setTransform(V.d, 0, 0, V.d, 0, 0); drawCities(c);
  drawAlerts(c); c.setTransform(V.d, 0, 0, V.d, 0, 0);
  if (S.stn) drawStations(c);
  drawSites(c); readout();
}
function drawRadarBase() { base.setTransform(V.d, 0, 0, V.d, 0, 0); base.fillStyle = '#fbfbfb'; base.fillRect(0, 0, V.w, V.h); drawTiles(base, 'USGSTopo'); } // tinted dark in CSS
/* name, lat, lon, zoom at which it appears */
const CITIES = 'Oklahoma City,35.47,-97.52,5|Tulsa,36.15,-95.99,5|Wichita,37.69,-97.34,5|Dallas,32.78,-96.80,5|Fort Worth,32.76,-97.33,7.5|Amarillo,35.20,-101.83,5|Lubbock,33.58,-101.86,5|Springfield,37.21,-93.29,5|Little Rock,34.75,-92.29,5|Fort Smith,35.39,-94.40,6|Fayetteville,36.08,-94.17,6|Joplin,37.08,-94.51,6|Lawton,34.60,-98.39,6|Wichita Falls,33.91,-98.49,6|Abilene,32.45,-99.73,6|Dodge City,37.75,-100.02,6|Enid,36.40,-97.88,6|Shreveport,32.53,-93.75,6|Texarkana,33.43,-94.05,6|Tyler,32.35,-95.30,6.5|Liberal,37.04,-100.92,6.5|Woodward,36.43,-99.39,6.5|McAlester,34.93,-95.77,6.5|Ardmore,34.17,-97.14,6.5|Ponca City,36.71,-97.09,7|Stillwater,36.12,-97.06,7|Muskogee,35.75,-95.37,7|Bartlesville,36.75,-95.98,7|Norman,35.22,-97.44,8|Moore,35.34,-97.49,9|Edmond,35.65,-97.48,8|Shawnee,35.33,-96.93,7.5|El Reno,35.53,-97.95,8|Chickasha,35.05,-97.94,7.5|Ada,34.77,-96.68,7|Durant,33.99,-96.37,7.5|Altus,34.64,-99.33,7|Elk City,35.41,-99.40,7|Clinton,35.52,-98.97,7.5|Weatherford,35.53,-98.71,8|Alva,36.81,-98.67,7.5|Guymon,36.68,-101.48,6.5|Hugo,34.01,-95.51,7.5|Idabel,33.90,-94.83,7|Miami,36.87,-94.88,7.5|Hutchinson,38.06,-97.93,6.5|Pratt,37.64,-98.74,7|Garden City,37.97,-100.87,6.5|Great Bend,38.36,-98.76,7|Winfield,37.24,-96.99,7.5|Coffeyville,37.04,-95.62,7.5|Pittsburg,37.41,-94.70,7.5|Branson,36.64,-93.22,7|West Plains,36.73,-91.85,6.5|Rolla,37.95,-91.77,6.5|Poplar Bluff,36.76,-90.39,6.5|Harrison,36.23,-93.11,7|Mountain Home,36.34,-92.38,7.5|Russellville,35.28,-93.13,7|Hot Springs,34.50,-93.06,7|Mena,34.59,-94.24,7|El Dorado,33.21,-92.67,7|Sherman,33.64,-96.61,7|Denton,33.21,-97.13,8|Paris,33.66,-95.56,7|Greenville,33.14,-96.11,7.5|Gainesville,33.63,-97.13,7.5|Childress,34.43,-100.20,7|Vernon,34.15,-99.27,7.5|Pampa,35.54,-100.96,7|Borger,35.67,-101.40,7.5|Dalhart,36.06,-102.51,7|Perryton,36.40,-100.80,7|Plainview,34.18,-101.71,7|Snyder,32.72,-100.92,7|Big Spring,32.25,-101.48,7|Mineral Wells,32.81,-98.11,7.5|Longview,32.50,-94.74,7'.split('|').map(c => { const [n, a, o, z] = c.split(','); return { n, x: mx(+o), y: my(+a), z: +z }; });
function drawCities(c) {
  c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = 3; c.strokeStyle = 'rgba(0,0,0,.8)'; c.fillStyle = '#e3e7eb';
  for (const o of CITIES) {
    if (V.z < o.z) continue; const [x, y] = px(o.x, o.y); if (x < -60 || y < -20 || x > V.w + 60 || y > V.h + 20) continue;
    c.font = `500 ${o.z <= 5 ? 14 : 12}px system-ui`; c.strokeText(o.n, x, y); c.fillText(o.n, x, y);
  }
}
function drawSites(c) {
  c.font = '600 11px system-ui'; c.textAlign = 'center'; c.textBaseline = 'middle';
  for (const s in SITES) {
    const [x, y] = px(mx(SITES[s][2]), my(SITES[s][1])); if (x < -30 || y < -20 || x > V.w + 30 || y > V.h + 20) continue;
    const on = s === S.site, fs = frames(s), n = fs.filter(v => v.done).length;
    c.fillStyle = on ? '#ffd166' : 'rgba(17,20,24,.88)'; c.strokeStyle = on ? '#ffd166' : '#6b7785'; c.lineWidth = 1;
    c.beginPath(); c.roundRect(x - 21, y - 9, 42, 18, 3); c.fill(); c.stroke();
    c.fillStyle = on ? '#1a1500' : listed[s].empty ? '#77818c' : '#eef1f4'; c.fillText(s, x, y);
    if (n) { c.fillStyle = on ? '#fff' : '#8fd3a8'; c.fillRect(x - 21, y + 10, 42 * n / FRAMES, 2.5); }
  }
}

/* ===== NWS alerts ===== */
let alerts = [];
const ACOL = [[/Tornado Warning/, '#ff2020', 9], [/Severe Thunderstorm Warning/, '#ffd400', 8], [/Flash Flood Warning/, '#20e060', 7], [/Snow Squall Warning/, '#d070ff', 7], [/Special Marine|Special Weather/, '#e8b98a', 5], [/Flood/, '#3fa860', 3], [/Tornado Watch/, '#ff6060', 4], [/Severe Thunderstorm Watch/, '#d0a030', 4], [/Red Flag|Fire/, '#ff60a0', 3], [/Winter|Ice|Snow|Blizzard|Freez|Frost|Cold/, '#70a8ff', 3], [/Wind|Dust/, '#c8a060', 2]];
const look = e => ACOL.find(a => a[0].test(e)) || [0, '#b0b8c0', 1];
function geoPath(g) {
  const p = new Path2D(), polys = g.type === 'Polygon' ? [g.coordinates] : g.type === 'MultiPolygon' ? g.coordinates : (g.geometries || []).flatMap(q => q.type === 'Polygon' ? [q.coordinates] : q.type === 'MultiPolygon' ? q.coordinates : []);
  let hit = false;
  for (const poly of polys) for (const ring of poly) { ring.forEach(([lo, la], i) => { if (lo > -106 && lo < -88 && la > 30.5 && la < 40) hit = true; p[i ? 'lineTo' : 'moveTo']((mx(lo) - OX) * PK, (my(la) - OY) * PK); }); p.closePath(); }
  return hit ? p : null;
}
const zoneMem = new Map();
async function zone(url) {
  if (zoneMem.has(url)) return zoneMem.get(url);
  const job = (async () => {
    let g = await tx('zones', 'readonly', o => o.get(url)).catch(() => null);
    if (!g) { g = (await (await get('nws', new URL(url).pathname)).json()).geometry; tx('zones', 'readwrite', o => o.put(g, url)).catch(() => { }); }
    return g && geoPath(g);
  })().catch(() => { zoneMem.delete(url); return null; });
  zoneMem.set(url, job); return job;
}
async function loadAlerts() {
  if (document.hidden) return;
  try {
    const j = await (await get('nws', '/alerts/active?status=actual&area=' + STATES.join(','))).json(), old = new Map(alerts.map(a => [a.id, a]));
    alerts = j.features.map(f => {
      const p = f.properties, [, col, pri] = look(p.event), prev = old.get(p.id);
      return { id: p.id, event: p.event, head: p.headline, desc: p.description, ends: p.ends || p.expires, exp: p.expires, col, pri, poly: !!f.geometry, paths: f.geometry ? [geoPath(f.geometry)].filter(Boolean) : prev?.paths || [], zones: f.geometry ? [] : p.affectedZones || [], loaded: prev?.loaded };
    }).sort((a, b) => a.pri - b.pri);
    setErr('nws'); changed(); if (S.watch) fillZones();
  } catch (e) { setErr('nws', 'NWS alerts unavailable (' + e.message + ')'); }
}
async function fillZones() {
  const q = alerts.filter(a => !a.poly && !a.loaded).flatMap(a => { a.loaded = true; return a.zones.map(z => [a, z]); });
  await Promise.all(Array.from({ length: 5 }, async () => { while (q.length) { const [a, z] = q.pop(), p = await zone(z); if (p) { a.paths.push(p); changed(); } } }));
}
const shown = () => alerts.filter(a => (a.poly ? S.warn : S.watch) && a.paths.length && new Date(a.exp) > Date.now());
function drawAlerts(c) {
  const k = pathView(c);
  for (const a of shown()) for (const p of a.paths) {
    if (a.poly) { c.strokeStyle = '#000'; c.lineWidth = 5 / k; c.stroke(p); c.strokeStyle = a.col; c.lineWidth = 2.6 / k; c.stroke(p); }
    else { c.globalAlpha = .16; c.fillStyle = a.col; c.fill(p); c.globalAlpha = .5; c.strokeStyle = a.col; c.lineWidth = 1 / k; c.stroke(p); c.globalAlpha = 1; }
  }
}

/* ===== Synoptic stations ===== */
let stations = [], thinCache = {};
async function loadStations() {
  if (!S.stn || document.hidden) return;
  try {
    const r = await fetch('api/stations');
    if (r.status === 503) { setErr('syn', 'Stations need the SYNOPTIC_TOKEN secret in Cloudflare.'); return; }
    if (!r.ok) throw new Error('error ' + r.status);
    const j = await r.json();
    if (j.SUMMARY?.RESPONSE_CODE !== 1) { setErr('syn', 'Synoptic: ' + (j.SUMMARY?.RESPONSE_MESSAGE || 'request refused')); return; }
    const val = (o, n) => { const e = o[n + '_value_1'] ?? o[n + '_value_1d']; return e && Number.isFinite(+e.value) && e.value !== null ? +e.value : null; };
    stations = j.STATION.map(s => {
      const o = s.OBSERVATIONS || {}, w = o.wind_speed_value_1 || o.air_temp_value_1;
      return { id: s.STID, name: s.NAME, net: +s.MNET_ID, x: mx(+s.LONGITUDE), y: my(+s.LATITUDE), T: val(o, 'air_temp'), D: val(o, 'dew_point_temperature'), ws: val(o, 'wind_speed'), wd: val(o, 'wind_direction'), g: val(o, 'wind_gust'), p: val(o, 'sea_level_pressure'), alt: val(o, 'altimeter'), at: w?.date_time };
    }).filter(s => s.T !== null || s.ws !== null);
    // Airports first, then whichever sites report the most.
    const q_ = s => (s.net === 1 ? 10 : 0) + (s.T !== null) * 2 + (s.D !== null) * 2 + (s.ws !== null) * 2 + (s.p !== null);
    stations.sort((a, b) => q_(b) - q_(a)); thinCache = {}; setErr('syn'); changed();
  } catch (e) { setErr('syn', 'Synoptic unavailable (' + e.message + ')'); }
}
function thin() { // chosen once per zoom step, so plots do not flicker while panning
  const z = Math.round(V.z * 2) / 2; if (thinCache[z]) return thinCache[z];
  const s = 256 * 2 ** z, W = 74, H = 56, cells = new Map(), out = [];
  for (const o of stations) {
    const X = o.x * s, Y = o.y * s, i = Math.floor(X / W), j = Math.floor(Y / H); let ok = true;
    for (let a = -1; a < 2 && ok; a++) for (let b = -1; b < 2 && ok; b++) for (const q of cells.get((i + a) + ',' + (j + b)) || []) if (Math.abs(q[0] - X) < W && Math.abs(q[1] - Y) < H) { ok = false; break; }
    if (!ok) continue; const k = i + ',' + j; cells.has(k) ? cells.get(k).push([X, Y]) : cells.set(k, [[X, Y]]); out.push(o);
  }
  return thinCache[z] = out;
}
function barb(c, x, y, kt, dir) {
  c.beginPath();
  if (kt < 2.5 || dir === null) { c.arc(x, y, 5, 0, 7); c.stroke(); return; }
  const a = dir * R, ux = Math.sin(a), uy = -Math.cos(a), vx = -uy, vy = ux, L = 26; let k = Math.round(kt / 5) * 5, p = L;
  c.moveTo(x + ux * 3, y + uy * 3); c.lineTo(x + ux * L, y + uy * L);
  const flag = [];
  while (k >= 50) { flag.push(p); p -= 6; k -= 50; }
  while (k >= 10) { c.moveTo(x + ux * p, y + uy * p); c.lineTo(x + ux * (p + 3) + vx * 10, y + uy * (p + 3) + vy * 10); p -= 4; k -= 10; }
  if (k >= 5) { if (p === L) p -= 4; c.moveTo(x + ux * p, y + uy * p); c.lineTo(x + ux * (p + 1.5) + vx * 5, y + uy * (p + 1.5) + vy * 5); }
  c.stroke();
  for (const f of flag) { c.beginPath(); c.moveTo(x + ux * f, y + uy * f); c.lineTo(x + ux * f + vx * 10, y + uy * f + vy * 10); c.lineTo(x + ux * (f - 5), y + uy * (f - 5)); c.fill(); }
}
function drawStations(c) {
  c.textBaseline = 'middle'; c.lineJoin = 'round';
  const txt = (t, x, y, col, al, f = '600 12px system-ui') => { c.font = f; c.textAlign = al; c.strokeStyle = 'rgba(0,0,0,.85)'; c.lineWidth = 3; c.strokeText(t, x, y); c.fillStyle = col; c.fillText(t, x, y); };
  for (const o of thin()) {
    const [x, y] = px(o.x, o.y); if (x < -40 || y < -40 || x > V.w + 40 || y > V.h + 40) continue;
    if (o.ws !== null) { c.strokeStyle = 'rgba(0,0,0,.8)'; c.lineWidth = 3.6; c.fillStyle = '#000'; barb(c, x, y, o.ws, o.wd); c.strokeStyle = c.fillStyle = '#fff'; c.lineWidth = 1.4; barb(c, x, y, o.ws, o.wd); }
    c.beginPath(); c.arc(x, y, 2.2, 0, 7); c.fillStyle = '#fff'; c.fill();
    if (o.T !== null) txt(Math.round(o.T), x - 7, y - 9, '#ff8a80', 'right');
    if (o.D !== null) txt(Math.round(o.D), x - 7, y + 9, '#7ee08f', 'right');
    if (o.p !== null) txt(pad(Math.round(o.p * 10) % 1000, 3), x + 7, y - 9, '#cfe0f2', 'left', '500 11px system-ui');
    if (o.g !== null && o.g >= 15) txt('G' + Math.round(o.g), x + 7, y + 9, '#ffd166', 'left', '600 11px system-ui');
    if (V.z >= 9) txt(o.id, x, y + 21, '#aab4bf', 'center', '500 10px system-ui');
  }
}

/* ===== Panels ===== */
const clock = (t, z) => new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', second: '2-digit', hour12: !z, timeZone: z ? 'UTC' : 'America/Chicago', timeZoneName: z ? undefined : 'short' }).format(t);
function buildPanels() {
  const order = ['KDP', 'DSTA', 'DAA', 'H20', 'DVIL', 'ZDR', 'REF', 'VEL', 'SW', 'CC'];
  for (const p of order) {
    const b = document.createElement('button'); b.dataset.p = p; b.title = PRODUCTS[p].name; b.innerHTML = `<small>${PRODUCTS[p].key}</small><b>${PRODUCTS[p].short}</b>`; if (p === 'CC') b.className = 'wide'; b.onclick = () => setProd(p);
    $('pad').append(b);
  }
}
let legendFor = '';
function panels() {
  const c = S.cur, P = PRODUCTS[S.prod], fl = flat(S.prod);
  $('site').textContent = S.site; $('city').textContent = P.mosaic ? 'All radars combined (NOAA MRMS)' : SITES[S.site][0];
  $('prod').textContent = P.name + (c && !fl ? ` · ${c.s.elev.toFixed(1)}°` : '');
  const w = $('when');
  if (S.stale) w.textContent = P.mosaic ? 'Loading…' : listed[S.site].empty ? 'No scans from this radar in the last 80 minutes' : c ? `Loading; still showing ${c.s.site}` : 'Loading…';
  else { const age = Math.round((Date.now() - c.s.t) / MIN); w.innerHTML = `<b>${clock(c.s.t)}</b> · ${clock(c.s.t, 1)}Z<br>${age} min ago${c.s.vcp ? ' · VCP ' + c.s.vcp : ''}${(S.prod === 'VEL' && c.s.nyq) ? (c.s.unfolded && S.unfold ? ' · unfolded' : ` · folds at ±${Math.round(c.s.nyq * KT)} kt`) : ''}`; }
  $('lock').classList.toggle('on', S.lock); $('lock').firstChild.textContent = S.lock ? `Locked on ${S.site}` : 'Following map center';
  document.querySelectorAll('#pad button').forEach(b => b.classList.toggle('on', b.dataset.p === S.prod));
  if (legendFor !== S.prod) { legendFor = S.prod; legend(P); }
  status();
}
function status() {
  const n = running.size, mb = bytes / 1e6;
  $('stat').innerHTML = `${n ? n + ' downloading · ' : ''}${mb < 10 ? mb.toFixed(1) : Math.round(mb)} MB received · ${have.size} sweeps stored · Map: <a href="https://www.usgs.gov/programs/national-geospatial-program/national-map">USGS</a> · Data: NOAA/NWS, NSF Unidata, Synoptic`;
}
function legend(P) {
  const c = $('legend').firstChild.getContext('2d'), [lo, hi] = P.range, W = 560; c.clearRect(0, 0, W, 76);
  for (let x = 0; x < W; x++) { c.fillStyle = `rgb(${colorAt(P, lo + (hi - lo) * x / W).map(Math.round)})`; c.fillRect(x, 0, 1, 34); }
  c.fillStyle = '#eef1f4'; c.font = '22px system-ui'; c.textBaseline = 'top';
  P.ticks.forEach((t, i) => { const x = (t - lo) / (hi - lo) * W; c.fillRect(Math.min(W - 2, x), 28, 2, 10); c.textAlign = x < 20 ? 'left' : x > W - 90 ? 'right' : 'center'; c.fillText(t + (i === P.ticks.length - 1 ? ' ' + P.unit : ''), Math.min(W, x), 44); });
}
function readout() {
  const e = $('read'); if (!S.mouse) { e.style.display = 'none'; return; } e.style.display = '';
  const [x, y] = unpx(...S.mouse), q = sample(latOf(y), lonOf(x)), P = PRODUCTS[S.prod];
  if (!q) { e.style.display = 'none'; return; }
  const v = Number.isFinite(q.v) ? `${q.raw & (S.cur.s.topped || 0) ? 'Above ' : ''}${q.v.toFixed(P.dec ?? (P.rain ? 2 : 1))} ${P.unit}` : q.raw === 1 && (S.prod === 'VEL' || S.prod === 'SW') ? 'Range folded' : 'No echo';
  if (q.grid) { e.innerHTML = `<b>${v}</b><div>All-radar mosaic, at the height<br>where it is −20 °C</div>`; return; }
  e.innerHTML = `<b>${v}</b><div>${(q.d / 1609.34).toFixed(0)} mi at ${Math.round(q.az)}° from ${S.cur.s.site}${flat(S.prod) ? '' : `<br>Beam ${(q.hgt * 3.28084 / 1000).toFixed(1)} kft above radar`}</div>`;
}

/* ===== Input ===== */
function setProd(p) { S.prod = p; pump(); changed(); }
function setLock(v) { S.lock = v; if (!v) moved(); changed(); }
let playT = 0;
function play(on) {
  S.playing = on; clearTimeout(playT); $('play').textContent = on ? 'Space stops the loop' : 'Space starts a loop'; $('tPlay').textContent = on ? 'Stop' : 'Loop';
  if (on) (function step() { const n = Math.max(1, timeline().length); S.age = S.age <= 0 ? n - 1 : S.age - 1; changed(); playT = setTimeout(step, S.age ? 280 : 1100); })();
  else { S.age = 0; changed(); }
}
const step = d => { if (S.playing) play(false); S.age = Math.max(0, Math.min(Math.max(0, timeline().length - 1), S.age + d)); changed(); };
const tilt = d => { S.tilt = Math.max(0, Math.min(TILTS - 1, S.tilt + d)); changed(); };
const flip = (k, id) => { S[k] = !S[k]; $(id).checked = S[k]; toggled(k); };
function toggled(k) { store.set(k, S[k] ? '1' : '0'); if (k === 'stn' && S.stn && !stations.length) loadStations(); if (k === 'watch' && S.watch) fillZones(); if (k === 'unfold') for (const t of [...tex.keys()]) if (t.includes('|VEL|')) dropTex(t); changed(); }
addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey || /^(text|password)$/.test(e.target.type) || e.target.tagName === 'SELECT') return;
  const m = e.code.match(/^(?:Numpad|Digit)(\d)$/), p = m && Object.keys(PRODUCTS).find(k => PRODUCTS[k].key === +m[1]);
  const act = p ? () => setProd(p) : { ArrowLeft: () => step(1), ArrowRight: () => step(-1), ArrowUp: () => tilt(1), ArrowDown: () => tilt(-1), NumpadAdd: () => tilt(1), NumpadSubtract: () => tilt(-1), Space: () => play(!S.playing), NumpadEnter: () => play(!S.playing), KeyL: () => setLock(!S.lock), NumpadDecimal: () => setLock(!S.lock), KeyO: () => flip('stn', 'oStn'), KeyW: () => flip('warn', 'oWarn'), KeyA: () => flip('watch', 'oWatch'), KeyC: () => flip('cnty', 'oCnty'), KeyB: () => flip('cwa', 'oCwa'), KeyU: () => flip('unfold', 'oUnf'), Escape: closePop }[e.code];
  if (act) { e.preventDefault(); if (document.activeElement?.tagName === 'BUTTON') document.activeElement.blur(); act(); }
});
const O = $('ov'), fingers = new Map(); let drag = null;
const zoomAt = (cx, cy, dz) => { const [x, y] = unpx(cx, cy); V.z = Math.max(5.6, Math.min(14, V.z + dz)); const [a, b] = unpx(cx, cy); V.x += x - a; V.y += y - b; };
const grip = () => { const f = [...fingers.values()], n = f.length; return { x: f.reduce((a, p) => a + p[0], 0) / n, y: f.reduce((a, p) => a + p[1], 0) / n, d: n > 1 ? Math.hypot(f[0][0] - f[1][0], f[0][1] - f[1][1]) : 0 }; };
O.addEventListener('pointerdown', e => { if (e.button) return; fingers.set(e.pointerId, [e.clientX, e.clientY]); drag = { ...grip(), moved: drag ? 99 : 0 }; O.setPointerCapture(e.pointerId); O.classList.add('drag'); });
O.addEventListener('pointermove', e => {
  S.mouse = [e.clientX, e.clientY];
  if (!drag || !fingers.has(e.pointerId)) { readout(); return; }
  fingers.set(e.pointerId, [e.clientX, e.clientY]);
  const g = grip(), dx = g.x - drag.x, dy = g.y - drag.y;
  V.x -= dx / scale(); V.y -= dy / scale(); if (g.d && drag.d) zoomAt(g.x, g.y, Math.log2(g.d / drag.d));
  drag = { ...g, moved: drag.moved + Math.abs(dx) + Math.abs(dy) }; if (drag.moved > 4) closePop(); moved();
});
function lift(e, tap) { if (!fingers.delete(e.pointerId)) return; const d = drag; if (fingers.size) { drag = { ...grip(), moved: 99 }; return; } drag = null; O.classList.remove('drag'); if (tap && d.moved < 5) { S.mouse = [e.clientX, e.clientY]; click(e.clientX, e.clientY); readout(); } }
O.addEventListener('pointerup', e => lift(e, true)); O.addEventListener('pointercancel', e => lift(e, false));
O.addEventListener('pointerleave', e => { if (e.pointerType === 'touch') return; S.mouse = null; readout(); });
O.addEventListener('wheel', e => { e.preventDefault(); zoomAt(e.clientX, e.clientY, -Math.max(-60, Math.min(60, e.deltaY * (e.deltaMode ? 30 : 1))) / 240); moved(); }, { passive: false });
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
function closePop() { $('pop').style.display = 'none'; }
function pop(x, y, html) { const p = $('pop'); p.innerHTML = '<button aria-label="Close">×</button>' + html; p.firstChild.onclick = closePop; p.style.display = 'block'; p.style.left = Math.max(8, Math.min(x + 12, V.w - p.offsetWidth - 12)) + 'px'; p.style.top = Math.max(8, Math.min(y + 12, V.h - p.offsetHeight - 12)) + 'px'; }
function click(x, y) {
  for (const s in SITES) { const [a, b] = px(mx(SITES[s][2]), my(SITES[s][1])); if (Math.abs(a - x) < 22 && Math.abs(b - y) < 11) { S.lock = true; setSite(s); moved(); return; } }
  if (S.stn) { const o = thin().map(o => [o, Math.hypot(...px(o.x, o.y).map((v, i) => v - [x, y][i]))]).sort((a, b) => a[1] - b[1])[0]; if (o && o[1] < 14) { const s = o[0], f = (v, u) => v === null ? 'not reported' : Math.round(v) + u; pop(x, y, `<h3>${esc(s.name)} (${esc(s.id)})</h3><div class="dim">${s.at ? clock(new Date(s.at)) : ''}</div><p>Temperature ${f(s.T, ' °F')}\nDew point ${f(s.D, ' °F')}\nWind ${s.ws === null ? 'not reported' : Math.round(s.ws) + ' kt' + (s.wd !== null ? ' from ' + Math.round(s.wd) + '°' : '')}${s.g !== null ? `, gust ${Math.round(s.g)} kt` : ''}\nSea-level pressure ${s.p === null ? 'not reported' : s.p.toFixed(1) + ' mb'}</p>`); return; } }
  pathView(ov); const hit = shown().filter(a => a.paths.some(p => ov.isPointInPath(p, x * V.d, y * V.d))).reverse(); ov.setTransform(V.d, 0, 0, V.d, 0, 0);
  hit.length ? pop(x, y, hit.map(a => `<h3 style="color:${a.col}">${esc(a.event)}</h3><div class="dim">Until ${clock(new Date(a.ends))}</div><p>${esc(a.desc)}</p>`).join('')) : closePop();
}
$('lock').onclick = () => setLock(!S.lock); $('play').onclick = $('tPlay').onclick = () => play(!S.playing);
$('tDown').onclick = () => tilt(-1); $('tUp').onclick = () => tilt(1); $('tBack').onclick = () => step(1); $('tFwd').onclick = () => step(-1);
for (const [id, k] of [['oStn', 'stn'], ['oWarn', 'warn'], ['oWatch', 'watch'], ['oCnty', 'cnty'], ['oCwa', 'cwa'], ['oUnf', 'unfold']]) { $(id).checked = S[k]; $(id).onchange = e => { S[k] = e.target.checked; toggled(k); e.target.blur(); }; }
for (const [id, k] of [['oPre', 'pre'], ['oMem', 'mem'], ['oOp', 'op']]) { $(id).value = S[k]; $(id).oninput = e => { S[k] = +e.target.value; store.set(k, S[k]); refreshLists(); changed(); }; }
function size() { V.w = innerWidth; V.h = innerHeight; V.d = Math.min(2, devicePixelRatio || 1); for (const i of ['base', 'gl', 'ov']) { $(i).width = Math.round(V.w * V.d); $(i).height = Math.round(V.h * V.d); } changed(); }
addEventListener('resize', size); document.addEventListener('visibilitychange', () => { if (!document.hidden) { refreshLists(); loadAlerts(); loadStations(); } });

buildPanels(); size(); moved();
restore().then(() => { refreshLists(); setInterval(refreshLists, 5000); });
loadAlerts(); setInterval(loadAlerts, 45000); loadStations(); setInterval(loadStations, 5 * MIN);
setInterval(changed, 20000);
window.SPR = { offices, mosFrames, S, V, vols, have, mem, running, sample, frames, moved, live, get memBytes() { return memBytes; } };
