'use strict';
/* ===== Configuration ===== */
/* id;name;lat;lon */
const SITES = Object.fromEntries('KABR;Aberdeen, SD;45.4558;-98.4131|KABX;Albuquerque, NM;35.1497;-106.8233|KAKQ;Norfolk/Wakefield, VA;36.9839;-77.0075|KAMA;Amarillo, TX;35.2333;-101.7089|KAMX;Miami, FL;25.6106;-80.4131|KAPX;Gaylord, MI;44.9072;-84.7197|KARX;La Crosse, WI;43.8228;-91.1911|KATX;Seattle, WA;48.1947;-122.4944|KBBX;Beale AFB, CA;39.4961;-121.6317|KBGM;Binghamton, NY;42.1997;-75.9850|KBHX;Eureka, CA;40.4983;-124.2919|KBIS;Bismarck, ND;46.7708;-100.7603|KBLX;Billings, MT;45.8539;-108.6061|KBMX;Birmingham, AL;33.1719;-86.7697|KBOX;Boston, MA;41.9558;-71.1375|KBRO;Brownsville, TX;25.9156;-97.4186|KBUF;Buffalo, NY;42.9486;-78.7369|KBYX;Key West, FL;24.5969;-81.7033|KCAE;Columbia, SC;33.9486;-81.1186|KCBW;Caribou, ME;46.0392;-67.8069|KCBX;Boise, ID;43.4908;-116.2344|KCCX;State College, PA;40.9231;-78.0039|KCLE;Cleveland, OH;41.4131;-81.8600|KCLX;Charleston, SC;32.6556;-81.0422|KCRP;Corpus Christi, TX;27.7839;-97.5108|KCXX;Burlington, VT;44.5111;-73.1664|KCYS;Cheyenne, WY;41.1519;-104.8061|KDAX;Sacramento, CA;38.5011;-121.6767|KDDC;Dodge City, KS;37.7608;-99.9683|KDFX;Laughlin AFB, TX;29.2725;-100.2803|KDGX;Jackson, MS;32.2800;-89.9844|KDIX;Philadelphia, PA;39.9469;-74.4111|KDLH;Duluth, MN;46.8369;-92.2097|KDMX;Des Moines, IA;41.7311;-93.7228|KDOX;Dover AFB, DE;38.8256;-75.4400|KDTX;Detroit, MI;42.6997;-83.4717|KDVN;Quad Cities, IA;41.6117;-90.5808|KDYX;Dyess AFB, TX;32.5383;-99.2542|KEAX;Kansas City, MO;38.8103;-94.2642|KEMX;Tucson, AZ;31.8936;-110.6303|KENX;Albany, NY;42.5864;-74.0644|KEOX;Fort Novosel, AL;31.4603;-85.4594|KEPZ;El Paso, TX;31.8731;-106.6975|KESX;Las Vegas, NV;35.7011;-114.8914|KEVX;Eglin AFB, FL;30.5642;-85.9214|KEWX;Austin/San Antonio, TX;29.7036;-98.0281|KEYX;Edwards AFB, CA;35.0978;-117.5600|KFCX;Roanoke, VA;37.0242;-80.2742|KFDR;Frederick, OK;34.3622;-98.9761|KFDX;Cannon AFB, NM;34.6353;-103.6294|KFFC;Atlanta, GA;33.3633;-84.5658|KFSD;Sioux Falls, SD;43.5878;-96.7289|KFSX;Flagstaff, AZ;34.5744;-111.1983|KFTG;Denver, CO;39.7867;-104.5453|KFWS;Dallas/Fort Worth, TX;32.5728;-97.3028|KGGW;Glasgow, MT;48.2064;-106.6242|KGJX;Grand Junction, CO;39.0622;-108.2131|KGLD;Goodland, KS;39.3669;-101.7000|KGRB;Green Bay, WI;44.4983;-88.1111|KGRK;Fort Cavazos, TX;30.7217;-97.3828|KGRR;Grand Rapids, MI;42.8939;-85.5447|KGSP;Greenville/Spartanburg, SC;34.8831;-82.2203|KGWX;Columbus AFB, MS;33.8967;-88.3289|KGYX;Portland, ME;43.8914;-70.2569|KHDC;New Orleans/Hammond, LA;30.5190;-90.4070|KHDX;Holloman AFB, NM;33.0764;-106.1222|KHGX;Houston, TX;29.4719;-95.0789|KHNX;Hanford, CA;36.3142;-119.6311|KHPX;Fort Campbell, KY;36.7367;-87.2850|KHTX;Huntsville, AL;34.9306;-86.0836|KICT;Wichita, KS;37.6544;-97.4425|KICX;Cedar City, UT;37.5908;-112.8622|KILN;Cincinnati, OH;39.4203;-83.8217|KILX;Lincoln, IL;40.1506;-89.3367|KIND;Indianapolis, IN;39.7075;-86.2803|KINX;Tulsa, OK;36.1750;-95.5644|KIWA;Phoenix, AZ;33.2892;-111.6692|KIWX;Fort Wayne, IN;41.4086;-85.7000|KJAX;Jacksonville, FL;30.4844;-81.7019|KJGX;Robins AFB, GA;32.6750;-83.3511|KJKL;Jackson, KY;37.5908;-83.3131|KLBB;Lubbock, TX;33.6542;-101.8136|KLCH;Lake Charles, LA;30.1250;-93.2158|KLGX;Langley Hill, WA;47.1158;-124.1069|KLNX;North Platte, NE;41.9578;-100.5758|KLOT;Chicago, IL;41.6044;-88.0847|KLRX;Elko, NV;40.7397;-116.8028|KLSX;St. Louis, MO;38.6989;-90.6828|KLTX;Wilmington, NC;33.9892;-78.4292|KLVX;Louisville, KY;37.9753;-85.9439|KLWX;Washington/Baltimore, VA;38.9763;-77.4875|KLZK;Little Rock, AR;34.8364;-92.2619|KMAF;Midland/Odessa, TX;31.9433;-102.1889|KMAX;Medford, OR;42.0811;-122.7161|KMBX;Minot AFB, ND;48.3925;-100.8644|KMHX;Morehead City, NC;34.7758;-76.8764|KMKX;Milwaukee, WI;42.9678;-88.5506|KMLB;Melbourne, FL;28.1131;-80.6544|KMOB;Mobile, AL;30.6794;-88.2397|KMPX;Minneapolis, MN;44.8489;-93.5653|KMQT;Marquette, MI;46.5311;-87.5483|KMRX;Knoxville, TN;36.1683;-83.4019|KMSX;Missoula, MT;47.0411;-113.9861|KMTX;Salt Lake City, UT;41.2628;-112.4469|KMUX;San Francisco, CA;37.1553;-121.8975|KMVX;Grand Forks, ND;47.5281;-97.3250|KMXX;Maxwell AFB, AL;32.5367;-85.7897|KNKX;San Diego, CA;32.9189;-117.0419|KNQA;Memphis, TN;35.3447;-89.8733|KOAX;Omaha, NE;41.3203;-96.3664|KOHX;Nashville, TN;36.2472;-86.5625|KOKX;New York City, NY;40.8656;-72.8644|KOTX;Spokane, WA;47.6806;-117.6258|KPAH;Paducah, KY;37.0683;-88.7719|KPBZ;Pittsburgh, PA;40.5317;-80.2183|KPDT;Pendleton, OR;45.6906;-118.8528|KPOE;Fort Johnson, LA;31.1553;-92.9758|KPUX;Pueblo, CO;38.4594;-104.1814|KRAX;Raleigh/Durham, NC;35.6653;-78.4900|KRGX;Reno, NV;39.7542;-119.4611|KRIW;Riverton, WY;43.0661;-108.4767|KRLX;Charleston, WV;38.3119;-81.7239|KRTX;Portland, OR;45.7150;-122.9642|KSFX;Pocatello, ID;43.1058;-112.6853|KSGF;Springfield, MO;37.2353;-93.4003|KSHV;Shreveport, LA;32.4506;-93.8411|KSJT;San Angelo, TX;31.3711;-100.4922|KSOX;Santa Ana Mountains, CA;33.8178;-117.6350|KSRX;Fort Smith, AR;35.2906;-94.3617|KTBW;Tampa Bay, FL;27.7053;-82.4019|KTFX;Great Falls, MT;47.4597;-111.3844|KTLH;Tallahassee, FL;30.3975;-84.3289|KTLX;Oklahoma City, OK;35.3331;-97.2775|KTWX;Topeka, KS;38.9969;-96.2325|KTYX;Montague, NY;43.7558;-75.6800|KUDX;Rapid City, SD;44.1250;-102.8294|KUEX;Hastings, NE;40.3208;-98.4417|KVAX;Moody AFB, GA;30.8900;-83.0019|KVBX;Vandenberg, CA;34.8381;-120.3958|KVNX;Vance AFB, OK;36.7408;-98.1275|KVTX;Los Angeles, CA;34.4117;-119.1786|KVWX;Evansville, IN;38.2600;-87.7247|KYUX;Yuma, AZ;32.4953;-114.6558|PABC;Bethel, AK;60.7928;-161.8742|PACG;Sitka, AK;56.8528;-135.5292|PAEC;Nome, AK;64.5114;-165.2950|PAHG;Kenai, AK;60.7259;-151.3515|PAIH;Middleton Island, AK;59.4619;-146.3011|PAKC;King Salmon, AK;58.6794;-156.6294|PAPD;Fairbanks, AK;65.0356;-147.4992|PHKI;Kauai, HI;21.8942;-159.5522|PHKM;Kohala, HI;20.1256;-155.7778|PHMO;Molokai, HI;21.1328;-157.1800|PHWA;South Shore, HI;19.0950;-155.5689|TJUA;San Juan, PR;18.1175;-66.0786'.split('|').map(q => { const [id, n, a, o] = q.split(';'); return [id, [n, +a, +o]]; }));
const NEXRAD = Object.keys(SITES);
/* FAA terminal radars: shown only when clicked */
for (const q of 'TADW;Andrews AFB, MD;38.6704;-76.8446|TATL;Atlanta, GA;33.6433;-84.2524|TBNA;Nashville, TN;35.9767;-86.6618|TBOS;Boston, MA;42.1515;-70.9302|TBWI;Baltimore, MD;39.0870;-76.6276|TCLT;Charlotte, NC;35.3269;-80.8772|TCMH;Columbus, OH;39.9878;-82.7100|TCVG;Cincinnati, OH;38.8799;-84.5737|TDAL;Dallas Love Field, TX;32.9076;-96.9568|TDAY;Dayton, OH;39.9875;-84.1102|TDCA;Washington National, DC;38.7474;-76.9509|TDEN;Denver, CO;39.7256;-104.5431|TDFW;Dallas/Fort Worth, TX;33.0396;-96.8974|TDTW;Detroit, MI;42.0710;-83.4704|TEWR;Newark, NJ;40.5880;-74.2503|TFLL;Fort Lauderdale, FL;26.1263;-80.3478|THOU;Houston Hobby, TX;29.5328;-95.2444|TIAD;Washington Dulles, VA;39.0675;-77.5012|TIAH;Houston Bush, TX;30.0297;-95.5708|TICH;Wichita, KS;37.4069;-97.4764|TIDS;Indianapolis, IN;39.5978;-86.4085|TJFK;New York JFK, NY;40.5668;-73.8874|TLAS;Las Vegas, NV;36.1292;-115.0147|TLVE;Cleveland, OH;41.2805;-81.9659|TMCI;Kansas City, MO;39.4488;-94.7396|TMCO;Orlando, FL;28.2584;-81.3133|TMDW;Chicago Midway, IL;41.6900;-87.8034|TMEM;Memphis, TN;34.8867;-90.0007|TMIA;Miami, FL;25.7555;-80.4932|TMKE;Milwaukee, WI;42.7619;-87.9994|TMSP;Minneapolis, MN;44.8197;-92.9392|TMSY;New Orleans, LA;29.9385;-90.3811|TOKC;Oklahoma City, OK;35.2474;-97.5395|TORD;Chicago O\'Hare, IL;41.7712;-87.8363|TPBI;West Palm Beach, FL;26.6572;-80.2586|TPHL;Philadelphia, PA;39.9084;-75.0426|TPHX;Phoenix, AZ;33.3678;-112.1580|TPIT;Pittsburgh, PA;40.4641;-80.4697|TRDU;Raleigh/Durham, NC;35.9898;-78.6787|TSDF;Louisville, KY;38.0109;-85.5995|TSJU;San Juan, PR;18.4313;-66.1722|TSLC;Salt Lake City, UT;40.9341;-111.9214|TSTL;St. Louis, MO;38.7668;-90.4698|TTPA;Tampa, FL;27.8196;-82.5179|TTUL;Tulsa, OK;36.0236;-95.8175'.split('|')) { const [id, n, a, o] = q.split(';'); SITES[id] = [n, +a, +o]; }
const TERMS = Object.keys(SITES).filter(s => !NEXRAD.includes(s)), isTerm = s => s[0] === 'T' && s !== 'TJUA', TCODES = { REF: ['TZ0', 'TZ1', 'TZ2', 'TZL'], VEL: ['TV0', 'TV1', 'TV2'] }, TERM_KM = 90;
const REGION = { w: -178, e: -62, s: 14, n: 71 };       // pan limits
const HOME = { lon: -95.25, lat: 35.75, z: 7.2 };        // opens over the NWS Tulsa area
const FRAMES = 6, TILTS = 4, MIN = 60000, KT = 1.943844;
const HOSTS = {
  l2: 'https://unidata-nexrad-level2.s3.amazonaws.com', chunks: 'https://unidata-nexrad-level2-chunks.s3.amazonaws.com',
  l3: 'https://unidata-nexrad-level3.s3.amazonaws.com', mrms: 'https://noaa-mrms-pds.s3.amazonaws.com', nws: 'https://api.weather.gov' };

/* Color stops: value, r,g,b [, r,g,b at the top of the segment for hard edges] */
const PRODUCTS = {
  REF: { key: 1, name: 'Reflectivity', short: 'REF', unit: 'dBZ', ticks: [0, 20, 40, 60], range: [-10, 75], stops: [[-10, 60, 64, 70], [5, 120, 126, 134], [15, 60, 140, 200], [20, 20, 90, 190], [20.01, 20, 210, 70], [35, 0, 110, 25], [35.01, 255, 235, 0], [45, 225, 150, 0], [50, 255, 40, 20], [60, 150, 0, 0], [60.01, 255, 90, 230], [70, 140, 40, 190], [75, 255, 255, 255]] },
  VEL: { key: 2, name: 'Velocity', short: 'VEL', unit: 'kt', mul: KT, ticks: [-100, -50, 0, 50, 100], range: [-120, 120], stops: [[-120, 255, 130, 240], [-100, 110, 0, 140], [-80, 20, 20, 170], [-64, 60, 220, 240], [-50, 160, 255, 170], [-36, 0, 240, 40], [-10, 0, 100, 10], [-1, 95, 115, 95], [1, 120, 95, 95], [10, 110, 0, 0], [36, 250, 20, 20], [50, 255, 150, 130], [64, 255, 225, 120], [80, 250, 140, 20], [100, 130, 60, 10], [120, 240, 220, 200]] },
  SW: { key: 3, name: 'Spectrum width', short: 'SW', unit: 'kt', mul: KT, ticks: [0, 10, 20, 30, 40], range: [0, 40], stops: [[0, 8, 8, 8], [2.3, 43, 43, 43], [7.8, 121, 121, 121], [11.8, 243, 141, 11], [13.9, 254, 56, 0], [15.9, 247, 2, 0], [18.6, 215, 0, 1], [21.8, 194, 0, 0], [26, 249, 4, 247], [29.5, 162, 78, 205], [30.1, 160, 93, 203], [32, 238, 226, 238], [34.2, 253, 255, 146], [36, 249, 254, 37], [38.2, 160, 236, 55], [40, 118, 227, 64]] },
  H20: { key: 4, name: 'Reflectivity above −20 °C', short: '−20°C', unit: 'dBZ', ticks: [0, 20, 40, 60], range: [-10, 75] },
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
const S = { site: 'KINX', prod: 'REF', tilt: 0, age: 0, lock: false, playing: false, cur: null, mouse: null,
  stn: store.get('stn', '1') === '1', warn: store.get('warn', '1') === '1', watch: store.get('watch', '1') === '1', ltg: store.get('ltg', '1') === '1', ps: store.get('ps', '0') === '1', mesh: store.get('mesh', '0') === '1', rot: store.get('rot', '0') === '1', lsr: store.get('lsr', '0') === '1', beam: store.get('beam', '1') === '1', meas: false, cnty: store.get('cnty', '1') === '1', cwa: store.get('cwa', '1') === '1', mos: store.get('mos', '1') === '1', nex: true, bare: false, q: null, f: null, nexWas: true, get grid() { return this.q || this.f; }, unfold: store.get('unfold', '1') === '1',
  pre: Math.min(10, +store.get('pre', PHONE ? 1 : 6)), mem: +store.get('mem', PHONE ? 400 : 900), op: +store.get('op', 85) };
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
    const q = indexedDB.open('spr-radar-3', 1);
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
    for (const k of ks) (+k.split('|')[1] < old || !SITES[k.split('|')[0]]) ? t.objectStore('sweeps').delete(k) : have.add(k);
    const vk = await tx('vols', 'readonly', o => o.getAllKeys());
    for (const k of vk) { const [s, tm] = k.split('|'); if (+tm < old) tx('vols', 'readwrite', o => o.delete(k)).catch(() => { }); else if (vols[s]) vols[s].set(+tm, { t: +tm, done: true }); }
  } catch { }
}

/* ===== Volumes and Level III listings ===== */
const vols = {}, l3 = {}, listed = {};
for (const s in SITES) { vols[s] = new Map(); l3[s] = {}; listed[s] = { l2: 0, l3: 0 }; }
const frames = site => isTerm(site) ? (l3[site].TZ0 || []).filter(f => f.t > Date.now() - 95 * MIN).slice(-FRAMES).reverse().map(f => ({ t: f.t, done: true })) : [...vols[site].values()].filter(v => v.t > Date.now() - 95 * MIN).sort((a, b) => b.t - a.t).slice(0, FRAMES);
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
  await Promise.all((isTerm(site) ? Object.values(TCODES).flat() : Object.values(PRODUCTS).flatMap(p => p.l3 || [])).map(async c => {
    const pre = `${id}_${c}_`;
    const { keys } = await list('l3', { prefix: pre, 'start-after': pre + ymd(from).join('_') + '_' + hms(from).join('_') });
    l3[site][c] = keys.map(key => ({ key, t: stamp(key.slice(pre.length)) }));
  }));
  if (isTerm(site)) listed[site].empty = !frames(site).length;
}
/* The Level III file that belongs with a volume time. */
const codesOf = (site, prod) => isTerm(site) ? TCODES[prod] || [] : PRODUCTS[prod].l3;
function l3For(site, prod, tilt, t) {
  const codes = codesOf(site, prod).filter(c => l3[site][c]?.length), files = l3[site][codes[flat(prod) ? 0 : tilt]];
  if (!files || !t) return null;
  let b = null; for (const f of files) if (!b || Math.abs(f.t - t) < Math.abs(b.t - t)) b = f;
  return b && Math.abs(b.t - t) < 9 * MIN ? { ...b, k: `${site}|${b.t}|${prod}|${flat(prod) ? 0 : tilt}` } : null;
}
function keyFor(site, prod, tilt, t) {
  if (!codesOf(site, prod)) return `${site}|${t}|${prod}|${tilt}`;
  return l3For(site, prod, tilt, t)?.k;
}

/* ===== Height of the -20 C level around a radar (Open-Meteo model analysis, refreshed hourly) ===== */
const isoMem = new Map(), LEVELS = [925, 850, 700, 650, 600, 550, 500, 450, 400, 350, 300, 250];
function isoFor(site) {
  const old = isoMem.get(site); if (old && Date.now() - old.at < 60 * MIN) return old.job;
  const job = (async () => {
    const [, la, lo] = SITES[site], D = 150000, a = D / 111195, o = a / Math.cos(la * Math.PI / 180);
    const q = new URLSearchParams({ latitude: [la, la + a, la - a, la, la].map(v => v.toFixed(3)).join(','), longitude: [lo, lo, lo, lo + o, lo - o].map(v => v.toFixed(3)).join(','), hourly: LEVELS.flatMap(p => [`temperature_${p}hPa`, `geopotential_height_${p}hPa`]).join(','), forecast_hours: '1', timeformat: 'unixtime' });
    try {
      const f = await fetch('https://api.open-meteo.com/v1/forecast?' + q, { signal: AbortSignal.timeout(20000) }), j = await f.json(); if (!Array.isArray(j)) throw new Error(j.reason || 'no data');
      const h = j.map(p => { // highest crossing of -20 C, searching down from the top
        const v = LEVELS.map(l => [p.hourly[`temperature_${l}hPa`]?.[0], p.hourly[`geopotential_height_${l}hPa`]?.[0]]).filter(x => Number.isFinite(x[0]) && Number.isFinite(x[1]));
        if (v.length < 6) throw new Error('incomplete profile');
        for (let i = v.length - 1; i > 0; i--) if (v[i][0] <= -20 && v[i - 1][0] > -20) return v[i - 1][1] + (v[i][1] - v[i - 1][1]) * (v[i - 1][0] + 20) / (v[i - 1][0] - v[i][0]);
        return v[0][0] <= -20 ? 0 : v[v.length - 1][1];
      });
      const iso = { h: h.reduce((x, y) => x + y) / 5, gx: (h[3] - h[4]) / (2 * D), gy: (h[1] - h[2]) / (2 * D), at: Date.now() };
      store.set('iso_' + site, JSON.stringify(iso)); setErr('iso'); return iso;
    } catch (e) {
      const last = JSON.parse(store.get('iso_' + site, 'null')); if (last && Date.now() - last.at < 12 * 60 * MIN) return last;
      isoMem.delete(site); setErr('iso', 'Cannot get the −20 °C height (' + e.message + ')'); throw e;
    }
  })();
  isoMem.set(site, { at: Date.now(), job }); job.catch(() => { }); return job;
}
const timeline = () => frames(S.site);

/* ===== Turning Level II records into sweeps ===== */
class Volume {
  constructor(site, t, live) { Object.assign(this, { site, t, live, cur: null, angles: [], got: {}, full: false, jobs: [], refs: new Map(), deep: live || !PHONE || S.prod === 'H20' }); }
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
    if (tilt >= TILTS && !this.deep) { this.full = true; return; }
    const az = new Float32Array(n); { let i = 0; for (const g of c.gs) { az.set(g.az, i); i += g.n; } }
    const doppler = c.gs.some(g => g.prods.VEL);
    for (const p of tilt < TILTS ? L2P : ['REF']) {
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
      if (p === 'REF') this.refs.set(tilt, { elev, nr: n, ng: used, first: m.first, gate: m.gate, scale: m.scale, offset: m.offset, az, data, t: g0.t, vcp: g0.vcp, alt: g0.alt, lat: g0.lat, lon: g0.lon });
      if (tilt >= TILTS) continue;
      const key = `${this.site}|${this.t}|${p}|${tilt}`, sweep = { site: this.site, prod: p, tilt, elev, t: g0.t, vcp: g0.vcp, nyq: g0.nyq, nr: n, ng: used, first: m.first, gate: m.gate, scale: m.scale, offset: m.offset, az, data, lat: g0.lat || SITES[this.site][1], lon: g0.lon || SITES[this.site][2] };
      if (p !== 'VEL') { addSweep(key, sweep); continue; }
      const { data: raw, ...meta } = sweep, keep = raw.slice();
      this.jobs.push(decode('unfold', raw.buffer, () => -2, meta).catch(e => { console.warn('unfold', e.message); return { ...meta, data: keep }; }).then(v => addSweep(key, v)));
    }
  }
  /* Whole volume in hand: build the layer above -20 C. */
  async above(pri) {
    const tilts = [...this.refs.values()], v = vols[this.site].get(this.t); if (!this.deep || tilts.length < 5) return;
    try {
      const iso = await isoFor(this.site), b = tilts[0], alt = b.alt ?? 300;
      const s = await decode('above', new ArrayBuffer(0), pri, { iso, alt, tilts: tilts.map(({ elev, nr, ng, first, gate, scale, offset, az, data }) => ({ elev, nr, ng, first, gate, scale, offset, az, data })) });
      addSweep(`${this.site}|${this.t}|H20|0`, { ...s, site: this.site, prod: 'H20', tilt: 0, t: b.t, vcp: b.vcp, lat: b.lat || SITES[this.site][1], lon: b.lon || SITES[this.site][2] });
    } catch (e) { if (v) v.retry = Date.now() + 5 * MIN; console.warn('above -20 C', this.site, e.message); }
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
let rank = NEXRAD.slice();
const score = (site, age, isL3) => { const r = rank.indexOf(site); return r < 0 ? 99 : r === 0 ? (isL3 ? age * .5 + (PRODUCTS[S.prod].l3 ? -1 : .2) : age) : 6 + r * 1.5 + age * 2 + (isL3 ? 1.5 : 0); };
function wanted() {
  const out = []; if (!S.nex && !S.grid && !isTerm(S.site)) return out;     // radars switched off: no downloads
  rank.slice(0, S.pre).forEach(site => frames(site).forEach((v, age) => {
    if (v.key && (!v.done || (S.prod === 'H20' && !have.has(`${site}|${v.t}|H20|0`) && (v.retry || 0) < Date.now()))) out.push({ id: v.key, l2: true, site, v, s: () => score(site, age, false) });
    for (const p in PRODUCTS) if (codesOf(site, p)?.length) for (let t = 0; t < (flat(p) ? 1 : TILTS); t++) {
      const f = l3For(site, p, t, v.t);
      if (f && !have.has(f.k)) out.push({ id: f.key, site, f, p, t, s: () => score(site, age, true) });
    }
  }));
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
  try { await (j.l2 ? loadL2(j) : loadL3(j)); failed.delete(j.id); setErr('dl'); }
  catch (e) { if (!j.ac.signal.aborted) { failed.set(j.id, Date.now() + 20000); if (e.status || e.name === 'TypeError' || e.name === 'TimeoutError') setErr('dl', 'Radar download failed: ' + e.message); else { failed.set(j.id, Date.now() + 15 * MIN); console.warn('unreadable file', j.id, e.message); } } }
  if (running.get(j.id) === j) running.delete(j.id);
  changed(); schedulePump();
}
/* Moving to another part of the country: stop those downloads and free that memory (the disk copy stays for a while). */
let keepSet = '';
function unload() {
  const keep = rank.slice(0, S.pre), id = keep.slice().sort().join(); if (id === keepSet) return; keepSet = id;
  for (const j of [...running.values()]) if (!keep.includes(j.site)) { j.ac.abort(); running.delete(j.id); }
  for (const [k, o] of mem) if (!keep.includes(o.site) && o.saved && k !== S.cur?.k) { mem.delete(k); memBytes -= o.data.length; dropTex(k); }
  refreshLists();
}
function prune() {
  const old = Date.now() - 100 * MIN;
  for (const k of have) if (+k.split('|')[1] < old) { have.delete(k); const o = mem.get(k); if (o) { mem.delete(k); memBytes -= o.data.length; dropTex(k); } if (db) tx('sweeps', 'readwrite', q => q.delete(k)).catch(() => { }); }
}
let pumpT = 0; const schedulePump = () => { if (!pumpT) pumpT = setTimeout(() => { pumpT = 0; pump(); }, 30); };
async function loadL2(j) {
  const vol = new Volume(j.site, j.v.t, false), rs = new RecordStream(vol, () => j.s());
  const r = await get('l2', '/' + j.v.key, j.ac.signal), rd = r.body.getReader();
  try {
    while (!vol.full) { const { done, value } = await rd.read(); if (done) break; bytes += value.length; rs.push(value); }
  } catch (e) { rs.dead = true; throw e; }
  if (vol.full) rd.cancel().catch(() => { });   // upper tilts are not used, so stop paying for them
  await rs.out; vol.close(); await Promise.all(vol.jobs); await vol.above(() => j.s());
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
  if (document.hidden || isTerm(site) || (!S.nex && !S.grid)) return;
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
    if (!v.done && live.next > cs.length) { live.vol.close(); await live.vol.above(() => -1); v.done = true; if (db) tx('vols', 'readwrite', o => o.put(1, `${site}|${tm}`)).catch(() => { }); }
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
let ready = false;
function refreshLists() {
  if (!ready || document.hidden || (!S.nex && !S.grid && !isTerm(S.site))) return;
  rank.slice(0, S.pre).forEach((site, r) => {
    for (const [kind, fn, every] of [['l2', listL2, r ? 90 : 40], ['l3', listL3, r ? 150 : 60]]) {
      const id = site + kind; if (kind === 'l2' && isTerm(site)) continue;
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
    const k = keyFor(S.site, S.prod, flat(S.prod) ? 0 : S.tilt, fs[a].t), s = k && getSweep(k);
    if (s) return { k, s, a };
    if (S.age > 0 || (k && reading.has(k))) break;       // only the newest frame falls back to the one before it
  }
  return null;
}
/* The map is drawn once with a margin around the screen. While it is dragged or zoomed the finished picture only slides;
   it is drawn again when the view stops, nears the margin, or shows something else. */
const PAD = PHONE ? 96 : 200, drawn = { x: 0, y: 0, z: 0, key: '' }; let dirty = false, busyTill = 0, restT = 0, followed = 0;
const viewKey = () => [S.site, S.prod, S.tilt, S.age, S.nex, S.q, S.f, S.mos, S.stn, S.warn, S.watch, S.ltg, S.ps, S.mesh, S.rot, S.lsr, S.cnty, S.cwa, S.unfold, S.op, V.w, V.h].join();
function changed() { if (!dirty) { dirty = true; requestAnimationFrame(paint); } }
function paint() {
  dirty = false;
  if (performance.now() < busyTill && drawn.key === viewKey() && slide()) { drawTool(); return; }
  Object.assign(drawn, { x: V.x, y: V.y, z: V.z, key: viewKey() }); V.w += 2 * PAD; V.h += 2 * PAD;
  try { draw(); } finally { V.w -= 2 * PAD; V.h -= 2 * PAD; }
  $('map').style.transform = 'none'; readout(); panels(); drawTool();
}
function slide() { // false when the margin no longer covers the screen
  const k = 2 ** (V.z - drawn.z), [a, b] = px(drawn.x, drawn.y), x = a - k * V.w / 2, y = b - k * V.h / 2;
  if (k > 2.5 || x - k * PAD > 0 || y - k * PAD > 0 || x + k * (V.w + PAD) < V.w || y + k * (V.h + PAD) < V.h) return false;
  $('map').style.transform = `translate(${x}px,${y}px) scale(${k})`; return true;
}

/* ===== Map geometry (Web Mercator, world = 0..1) ===== */
const mx = lon => (lon + 180) / 360, my = lat => .5 - Math.log(Math.tan(Math.PI / 4 + lat * Math.PI / 360)) / (2 * Math.PI);
const lonOf = x => x * 360 - 180, latOf = y => Math.atan(Math.sinh(Math.PI * (1 - 2 * y))) * 180 / Math.PI;
const V = { x: mx(HOME.lon), y: my(HOME.lat), z: PHONE ? 6.4 : HOME.z, w: 0, h: 0, d: 1 };
const scale = () => 256 * 2 ** V.z, px = (x, y) => [(x - V.x) * scale() + V.w / 2, (y - V.y) * scale() + V.h / 2], unpx = (a, b) => [(a - V.w / 2) / scale() + V.x, (b - V.h / 2) / scale() + V.y];
const R = Math.PI / 180, MINZ = 3.8;
const viewBox = (pad = 0) => { const [a, b] = unpx(0, 0), [c, d] = unpx(V.w, V.h); return { w: Math.max(-180, lonOf(a) - pad), e: Math.min(-50, lonOf(c) + pad), n: latOf(b) + pad, s: latOf(d) - pad }; };
const radarOn = () => S.nex || (isTerm(S.site) && !S.grid);
const ptOn = () => S.mos && !S.grid && (V.z < 6 || !radarOn());              // national precipitation type showing
const paused = () => (V.z < 6 && (S.mos || !!S.grid)) || !radarOn();          // do not chase the nearest radar just now
const hideRadar = () => !radarOn() || ptOn();
let settleT = 0; const settle = () => { clearTimeout(settleT); settleT = setTimeout(() => { alertsMoved(); loadStations(); loadCwa(); }, 450); };
function polar(site, lat, lon) { // ground distance (m) and azimuth from a radar
  const [la0, lo0] = Array.isArray(site) ? site : SITES[site].slice(1), a = la0 * R, b = lat * R, dl = (lon - lo0) * R;
  const h = Math.sin((b - a) / 2) ** 2 + Math.cos(a) * Math.cos(b) * Math.sin(dl / 2) ** 2;
  return { d: 2 * 6371000 * Math.asin(Math.sqrt(h)), az: (Math.atan2(Math.sin(dl) * Math.cos(b), Math.cos(a) * Math.sin(b) - Math.sin(a) * Math.cos(b) * Math.cos(dl)) / R + 360) % 360 };
}
function clampView() {
  V.z = Math.max(MINZ, Math.min(14, V.z));
  V.x = Math.max(mx(REGION.w), Math.min(mx(REGION.e), V.x)); V.y = Math.max(my(REGION.n), Math.min(my(REGION.s), V.y));
}
function pan() { // while a finger, the mouse or the wheel is moving the map
  clampView(); const n = performance.now(); busyTill = n + 130; clearTimeout(restT); restT = setTimeout(() => { busyTill = 0; moved(); }, 140);
  if (n - followed > 250) follow(); changed();
}
function moved() { clampView(); follow(); changed(); }
function follow() { // the nearest radars, and what to download next
  followed = performance.now(); const la = latOf(V.y), lo = lonOf(V.x), d = Object.fromEntries(Object.keys(SITES).map(s => [s, polar(s, la, lo).d]));
  const near = NEXRAD.slice().sort((a, b) => d[a] - d[b]);
  if (isTerm(S.site) && !S.lock && d[S.site] > TERM_KM * 1000) setSite(near[0]);        // panned away: back to NEXRAD
  if (paused()) { settle(); return; }
  if (!S.lock && !isTerm(S.site) && near[0] !== S.site && d[near[0]] < d[S.site] * .92) setSite(near[0]);
  rank = [S.site, ...near.filter(s => s !== S.site)];
  unload(); settle(); schedulePump();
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
    if(c.x<0||c.y<0||c.x>=dim.x||c.y>=dim.y) discard; vec4 k=texelFetch(lut,ivec2(min(1023,int(texelFetch(data,c,0).r)/2),0),0); o=vec4(k.rgb*k.a*alpha,k.a*alpha); }`));
  gl.linkProgram(gprog); if (!gl.getProgramParameter(gprog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(gprog));
  for (const n of ['box', 'ys', 'data', 'lut', 'dim', 'lat', 'alpha']) GU[n] = gl.getUniformLocation(gprog, n);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  U = n => gl.getUniformLocation(prog, n); const loc = {}; for (const n of ['view', 'ext', 'data', 'azs', 'lut', 'lat0', 'y0', 'first', 'gate', 'elev', 'alpha', 'dim']) loc[n] = U(n); U = loc;
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
}
function colorAt(p, v) {
  const s = p.stops; if (v <= s[0][0]) return s[0].slice(1, 4);
  for (let i = 1; i < s.length; i++) if (v <= s[i][0]) { const f = (v - s[i - 1][0]) / (s[i][0] - s[i - 1][0]); return [1, 2, 3].map(j => s[i - 1][j] + (s[i][j] - s[i - 1][j]) * f); }
  return s[s.length - 1].slice(1, 4);
}
const valueOf = (s, raw) => { if (s.values) return s.values[raw] * (PRODUCTS[s.prod].mul || 1); if (raw < 2) return NaN; let v = (raw - s.offset) / s.scale; if (s.unfolded && !S.unfold) v -= 2 * s.nyq * Math.floor((v + s.nyq) / (2 * s.nyq)); return v * (PRODUCTS[s.prod].mul || 1); };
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
    if (Number.isFinite(v)) { if ((p.rain || s.prod === 'DVIL') && v <= 0) continue; if (s.prod === 'H20' && v < 5) continue; c.set([...colorAt(p, v).map(Math.round), 255], i * 4); }
    else if (i === 1 && (s.prod === 'VEL' || s.prod === 'SW')) c.set([105, 0, 140, 255], 4);
    else if (i === 1 && s.prod === 'H20') c.set([120, 126, 134, 60], 4);          // too close: no beam gets that high
  }
  t = { az: azLut(s) };
  t.t = [mkTex(0, s.ng, s.nr, gl.R8UI, gl.RED_INTEGER, s.data), mkTex(1, 3600, 1, gl.R16UI, gl.RED_INTEGER, t.az), mkTex(2, 256, 1, gl.RGBA8, gl.RGBA, c)];
  tex.set(k, t); if (tex.size > 90) dropTex(tex.keys().next().value);
  return t;
}
function drawRadar() {
  if (!gl) return;
  gl.viewport(0, 0, gl.canvas.width, gl.canvas.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
  drawRain(); if (hideRadar()) { return; }
  const r = resolve();
  if (r) S.cur = { ...r, prod: S.prod };
  else if (S.cur && (S.cur.prod !== S.prod || (S.cur.s.site === S.site && !have.has(S.cur.k)))) S.cur = null;
  S.stale = !r; if (!S.cur) return;
  const { k, s } = S.cur, t = texFor(k, s), sc = scale(), tau = 2 * Math.PI, [cx, cy] = px(mx(s.lon), my(s.lat));
  gl.useProgram(prog); t.t.forEach((x, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, x); });
  gl.uniform1i(U.data, 0); gl.uniform1i(U.azs, 1); gl.uniform1i(U.lut, 2); gl.uniform2i(U.dim, s.ng, s.nr);
  gl.uniform4f(U.view, cx / V.w * 2 - 1, 1 - cy / V.h * 2, sc / tau / V.w * 2, sc / tau / V.h * 2);
  gl.uniform1f(U.ext, (s.first + s.gate * s.ng) / 6371000 / Math.cos(s.lat * R) * 1.09);
  gl.uniform1f(U.lat0, s.lat * R); gl.uniform1f(U.y0, Math.log(Math.tan(Math.PI / 4 + s.lat * R / 2)));
  gl.uniform1f(U.first, s.first); gl.uniform1f(U.gate, s.gate); gl.uniform1f(U.elev, s.elev * R); gl.uniform1f(U.alpha, S.op / 100);
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
}

/* ===== Base map and overlay ===== */
const mid = $('mid').getContext('2d'), base = $('base').getContext('2d'), ov = $('ov').getContext('2d'), tiles = new Map();
/* Dark tint, worked out once per tile as it arrives: invert, hue half turn, brightness .72, contrast .85, saturation .7 */
function tint(d) {
  const q = v => v < 0 ? 0 : v > 255 ? 255 : v, f = v => q(v) * .612 + 19.125;
  for (let i = 0; i < d.length; i += 4) {
    const r = 255 - d[i], g = 255 - d[i + 1], b = 255 - d[i + 2], R1 = f(-.574 * r + 1.43 * g + .144 * b), G1 = f(.426 * r + .43 * g + .144 * b), B1 = f(.426 * r + 1.43 * g - .856 * b), l = .3 * (.213 * R1 + .715 * G1 + .072 * B1);
    d[i] = .7 * R1 + l; d[i + 1] = .7 * G1 + l; d[i + 2] = .7 * B1 + l;
  }
  return d;
}
const GROUND = `rgb(${tint(new Uint8ClampedArray([251, 251, 251, 255])).slice(0, 3)})`;
function tile(style, z, x, y) {
  const k = `${style}/${z}/${x}/${y}`; let t = tiles.get(k);
  if (!t) { t = { pic: null }; const im = new Image(); im.crossOrigin = 'anonymous';
    im.onload = () => { const q = document.createElement('canvas'); q.width = q.height = 256; const g = q.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0, 256, 256); const m = g.getImageData(0, 0, 256, 256); tint(m.data); g.putImageData(m, 0, 0); t.pic = q; changed(); };
    im.onerror = () => { setTimeout(() => tiles.delete(k), 15000); }; im.src = `https://basemap.nationalmap.gov/arcgis/rest/services/${style}/MapServer/tile/${z}/${y}/${x}`; tiles.set(k, t); if (tiles.size > 700) tiles.delete(tiles.keys().next().value); }
  return t.pic;
}
function drawTiles(c, style) {
  const z = Math.max(3, Math.min(16, Math.round(V.z))), n = 2 ** z, s = scale() / n, [x0, y0] = unpx(0, 0), [x1, y1] = unpx(V.w, V.h);
  for (let x = Math.floor(x0 * n); x <= x1 * n; x++) for (let y = Math.floor(y0 * n); y <= y1 * n; y++) {
    const [a, b] = px(x / n, y / n), t = tile(style, z, x, y);
    if (t) { c.drawImage(t, a, b, s + .5, s + .5); continue; }
    for (let u = 1; u < 4; u++) { const p = tiles.get(`${style}/${z - u}/${x >> u}/${y >> u}`); if (p?.pic) { const f = 256 >> u, m = (1 << u) - 1; c.drawImage(p.pic, (x & m) * f, (y & m) * f, f, f, a, b, s + .5, s + .5); break; } }
    for (let i = 0; i < 4; i++) { const p = tiles.get(`${style}/${z + 1}/${2 * x + (i & 1)}/${2 * y + (i >> 1)}`); if (p?.pic) c.drawImage(p.pic, a + (i & 1) * s / 2, b + (i >> 1) * s / 2, s / 2 + .5, s / 2 + .5); }
  }
}
const OX = mx(-97), OY = my(35), PK = 1e6;            // path units, kept near zero for precision
const pathView = c => { const k = scale() / PK * V.d, [a, b] = px(OX, OY); c.setTransform(k, 0, 0, k, a * V.d, b * V.d); return k / V.d; };
const lines = {}, grow = (b, x, y) => { if (x < b[0]) b[0] = x; if (y < b[1]) b[1] = y; if (x > b[2]) b[2] = x; if (y > b[3]) b[3] = y; };
const inView = p => { const [a, b] = unpx(0, 0), [c, d] = unpx(V.w, V.h); return p.box[2] >= a && p.box[0] <= c && p.box[3] >= b && p.box[1] <= d; };
fetch('https://cdn.jsdelivr.net/npm/us-atlas@3/counties-10m.json').then(r => r.json()).then(t => {
  const { scale: k, translate: o } = t.transform, st = new Set(), walk = a => a.forEach(v => Array.isArray(v) ? walk(v) : st.add(v < 0 ? ~v : v));
  t.objects.states.geometries.forEach(g => g.arcs && walk(g.arcs)); lines.county = new Map(); lines.state = new Map();
  t.arcs.forEach((arc, i) => {
    let x = 0, y = 0; const pts = arc.map(([dx, dy]) => { x += dx; y += dy; return [mx(x * k[0] + o[0]), my(y * k[1] + o[1])]; }), m = lines[st.has(i) ? 'state' : 'county'], id = Math.floor(pts[0][0] * 90) + ',' + Math.floor(pts[0][1] * 90);
    let p = m.get(id); if (!p) { m.set(id, p = new Path2D()); p.box = [9, 9, -9, -9]; }
    pts.forEach(([X, Y], j) => { grow(p.box, X, Y); p[j ? 'lineTo' : 'moveTo']((X - OX) * PK, (Y - OY) * PK); });
  }); changed();
}).catch(() => { });

/* NWS county warning areas */
const offices = [], cwa = { features: [], boxes: [], busy: false, ready: false };
const addOffice = f => { if (!f.geometry || offices.some(o => o.id === f.properties.cwa)) return; const path = geoPath(f.geometry); if (path) offices.push({ id: f.properties.cwa, path, x: mx(f.properties.lon), y: my(f.properties.lat) }); };
async function loadCwa() { // borders arrive for the part of the country in view, then stay
  if (!S.cwa || cwa.busy) return; cwa.busy = true;
  try {
    await dbReady;
    if (!cwa.ready) { cwa.ready = true; const j = await tx('zones', 'readonly', o => o.get('cwa-2')).catch(() => null); if (j) { cwa.features = j.features; cwa.boxes = j.boxes; j.features.forEach(addOffice); changed(); } }
    const v = viewBox(); if (cwa.boxes.some(b => b.w <= v.w && b.e >= v.e && b.s <= v.s && b.n >= v.n)) return;
    const b = viewBox(3), q = new URLSearchParams({ where: offices.length ? `cwa NOT IN ('${offices.map(o => o.id).join("','")}')` : '1=1', geometry: [b.w, b.s, b.e, b.n].map(x => x.toFixed(2)).join(','), geometryType: 'esriGeometryEnvelope', inSR: '4326', spatialRel: 'esriSpatialRelIntersects', outFields: 'cwa,lon,lat', returnGeometry: 'true', outSR: '4326', maxAllowableOffset: '0.004', geometryPrecision: '4', f: 'geojson' });
    const j = await (await fetch('https://mapservices.weather.noaa.gov/static/rest/services/nws_reference_maps/nws_reference_map/MapServer/1/query', { method: 'POST', body: q })).json(); if (!j.features) throw new Error('no areas returned');
    j.features.forEach(addOffice); cwa.features.push(...j.features); cwa.boxes.push(b);
    tx('zones', 'readwrite', o => o.put({ features: cwa.features, boxes: cwa.boxes }, 'cwa-2')).catch(() => { }); changed();
  } catch (e) { console.warn('CWA borders', e.message); } finally { cwa.busy = false; }
}
/* Images drawn by NOAA's map servers, fetched only while they are on screen: precipitation type and flash flood guidance */
const PTYPE = [['Rain', [0, 80, 168], [0, 200, 60]], ['Cool rain', [112, 255, 255], [140, 235, 130]], ['Convective', [255, 48, 48], [255, 215, 0]], ['Hail', [144, 0, 144], [255, 60, 200]], ['Tropical', [0, 255, 0], [0, 125, 70]], ['', [0, 144, 0], [0, 125, 70]], ['Snow', [200, 200, 200], [50, 130, 255]]];
const GRIDS = {
  Q1: { name: 'Rainfall, last hour', hours: 1, range: [0, 4], ticks: [0, 1, 2, 3, 4], k: .5 }, Q3: { name: 'Rainfall, last 3 hours', hours: 3, range: [0, 6], ticks: [0, 1.5, 3, 4.5, 6], k: .75 },
  F1: { name: 'Flash flood guidance, 1 hour', hours: 1, ffg: 3 }, F3: { name: 'Flash flood guidance, 3 hour', hours: 3, ffg: 7 } };
for (const g of [GRIDS.Q1, GRIDS.Q3]) Object.assign(g, { unit: 'in', stops: RAIN.map(q => [q[0] * g.k, ...q.slice(1)]) });
const FFG = [['<.25', '#fff'], ['.25', '#f00'], ['.5', '#ffd700'], ['.75', '#ff0'], ['1', '#80ff00'], ['1.5', '#008b00'], ['2', '#1e90ff'], ['2.5', '#00eeee'], ['3', '#00f'], ['4', '#912cee'], ['5+', '#8b008b']];
const imgTiles = new Map(), ptColor = new Map();
function recolor(g) { // the service's precip type colors -> ours (rain green, snow blue)
  const im = g.getImageData(0, 0, 512, 512), a = new Uint32Array(im.data.buffer);
  for (let i = 0; i < a.length; i++) {
    const v = a[i]; if (!(v >>> 24)) continue; let c = ptColor.get(v);
    if (c === undefined) {
      const q = [v & 255, (v >> 8) & 255, (v >> 16) & 255]; let bd = 1e9, to; for (const [, from, t] of PTYPE) { const d = from.reduce((n, x, j) => n + (x - q[j]) ** 2, 0); if (d < bd) { bd = d; to = t; } }
      if (ptColor.size > 5000) ptColor.clear(); ptColor.set(v, c = ((v & 0xff000000) | to[2] << 16 | to[1] << 8 | to[0]) >>> 0);
    }
    a[i] = c;
  }
  g.putImageData(im, 0, 0);
}
function drawPtype(c) {
  const z = Math.max(2, Math.round(V.z) - 1), n = 2 ** z, s = scale() / n, slot = Math.floor(Date.now() / 120000), M = 20037508.342789, [x0, y0] = unpx(0, 0), [x1, y1] = unpx(V.w, V.h);
  c.globalAlpha = S.op / 100; c.imageSmoothingEnabled = false;
  for (let x = Math.floor(x0 * n); x <= x1 * n; x++) for (let y = Math.floor(y0 * n); y <= y1 * n; y++) {
    if ((x + 1) / n < mx(-131) || x / n > mx(-59) || (y + 1) / n < my(56) || y / n > my(19)) continue;     // the lower 48 only
    const k = `${z}/${x}/${y}`; let t = imgTiles.get(k); if (!t) { imgTiles.set(k, t = { slot: 0 }); if (imgTiles.size > 240) imgTiles.delete(imgTiles.keys().next().value); }
    if (t.slot !== slot) {
      t.slot = slot; const im = new Image(), w = 2 * M / n, box = [-M + x * w, M - (y + 1) * w, -M + (x + 1) * w, M - y * w].map(v => v.toFixed(1)).join(','); im.fetchPriority = 'low'; im.crossOrigin = 'anonymous';
      im.onload = () => { const q = document.createElement('canvas'); q.width = q.height = 512; const g = q.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0, 512, 512); recolor(g); t.img = q; setErr('PT'); changed(); };
      im.onerror = () => { if (!t.img) setErr('PT', 'NOAA precipitation type map is not answering.'); setTimeout(() => { t.slot = 0; }, 30000); };
      im.src = 'https://opengeo.ncep.noaa.gov/geoserver/conus/conus_pcpn_typ/ows?service=WMS&version=1.1.1&request=GetMap&layers=conus_pcpn_typ&styles=&format=image/png&transparent=true&srs=EPSG:3857&width=512&height=512&bbox=' + box + '&_=' + slot;
    }
    const [a, b] = px(x / n, y / n); if (t.img) { c.drawImage(t.img, a, b, s + .5, s + .5); continue; }
    let up = null, u = 1; for (; u < 5; u++) if ((up = imgTiles.get(`${z - u}/${x >> u}/${y >> u}`)?.img)) break;     // until it arrives, whatever another zoom level has
    if (up) { const f = 512 / 2 ** u, m = (1 << u) - 1; c.drawImage(up, (x & m) * f, (y & m) * f, f, f, a, b, s + .5, s + .5); continue; }
    for (let i = 0; i < 4; i++) { const q = imgTiles.get(`${z + 1}/${2 * x + (i & 1)}/${2 * y + (i >> 1)}`)?.img; if (q) c.drawImage(q, a + (i & 1) * s / 2, b + (i >> 1) * s / 2, s / 2 + .5, s / 2 + .5); }
  }
  c.globalAlpha = 1; c.imageSmoothingEnabled = true;
}
/* Flash flood guidance: one picture of the whole country, used at every zoom. It is finer than the 5 km data. */
const FB = [-14026256, 2753408, -7347086, 6446276], FW = PHONE ? 2048 : 4096, ffgPic = { F1: {}, F3: {} };
async function loadFfg(id) {
  const o = ffgPic[id], slot = Math.floor(Date.now() / (15 * MIN)); if (o.busy || o.slot === slot || Date.now() < (o.wait || 0)) return; o.busy = true;
  try {
    const im = new Image(); im.src = `https://mapservices.weather.noaa.gov/raster/rest/services/precip/rfc_gridded_ffg/MapServer/export?bbox=${FB}&bboxSR=3857&imageSR=3857&size=${FW},${Math.round(FW * (FB[3] - FB[1]) / (FB[2] - FB[0]))}&format=png32&transparent=true&layers=show:${GRIDS[id].ffg}&f=image&_=${slot}`;
    await im.decode(); const old = o.img; o.img = await createImageBitmap(im); old?.close(); o.slot = slot; setErr(id);
  } catch { o.wait = Date.now() + 8000; setTimeout(() => { if (S.f === id) loadFfg(id); }, 8500); if (!o.img) setErr(id, 'NOAA flash flood guidance is not answering. Trying again.'); }
  o.busy = false; changed(); if (S.f === id && o.img) loadFfg(id === 'F1' ? 'F3' : 'F1');       // the other one too, so switching is instant
}
function drawFfg(c, id) {
  loadFfg(id); const im = ffgPic[id].img; if (!im) return;
  const M = 40075016.685578, w = v => .5 + v / M, [a, b] = px(w(FB[0]), .5 - FB[3] / M), [d, e] = px(w(FB[2]), .5 - FB[1] / M);
  const fx = im.width / (d - a), fy = im.height / (e - b), l = Math.max(0, Math.floor(-a * fx)), t = Math.max(0, Math.floor(-b * fy)), rt = Math.min(im.width, Math.ceil((V.w - a) * fx)), bt = Math.min(im.height, Math.ceil((V.h - b) * fy));
  if (rt <= l || bt <= t) return;                                              // only the part on screen
  c.globalAlpha = S.op / 100 * .8; c.imageSmoothingEnabled = false; c.drawImage(im, l, t, rt - l, bt - t, a + l / fx, b + t / fy, (rt - l) / fx, (bt - t) / fy); c.globalAlpha = 1; c.imageSmoothingEnabled = true;
}

/* MRMS rainfall: the 1-hour grid every 2 minutes; 3 hours is three of them added up, so both totals keep rolling */
const rain = { Q1: null, Q3: null }, rainBusy = {}, QDIR = 'CONUS/RadarOnly_QPE_01H_00.00/', QNAME = 'MRMS_RadarOnly_QPE_01H_00.00_';
const qpeAfter = async (t, max) => { const d = ymd(t).join(''); return (await list('mrms', { prefix: QDIR + d + '/', 'start-after': `${QDIR}${d}/${QNAME}${d}-${hms(t).slice(0, 2).join('')}`, 'max-keys': max })).keys; };
const qpeTime = k => stamp(k.split('/').pop().slice(QNAME.length));
async function loadRain(id) {
  if (rainBusy[id] || document.hidden) return; rainBusy[id] = true;
  try {
    const day = new Date().setUTCHours(0, 0, 0, 0), from = Date.now() - 16 * MIN; let keys = await qpeAfter(Math.max(from, day), 20); if (!keys.length && from < day) keys = await qpeAfter(from, 20);
    const newest = keys.at(-1); if (!newest) throw new Error('no recent grids');
    const t = qpeTime(newest);
    if (rain[id]?.t !== t) {
      const use = [newest]; for (let h = 1; h < GRIDS[id].hours; h++) { const k = (await qpeAfter(t - h * 60 * MIN, 1))[0]; if (!k || Math.abs(qpeTime(k) - t + h * 60 * MIN) > 10 * MIN) throw new Error('an earlier hour is missing'); use.push(k); }
      const bufs = await Promise.all(use.map(async k => { const b = await (await get('mrms', '/' + k)).arrayBuffer(); bytes += b.byteLength; return b; }));
      const lim = gl ? gl.getParameter(gl.MAX_TEXTURE_SIZE) : 4096, r = await decode('rain', new ArrayBuffer(0), () => -1.5, { bufs, stride: PHONE || lim < 6000 ? 2 : 1 });
      if (rain[id]?.tex) rain[id].tex.forEach(x => gl.deleteTexture(x)); rain[id] = { ...r, t, tex: null };
    }
    setErr('rain');
  } catch (e) { setErr('rain', 'MRMS rainfall unavailable (' + e.message + ')'); }
  rainBusy[id] = false; changed();
}
function rainAt(id, lat, lon) { const r = rain[id]; if (!r) return null; const x = Math.floor((lon - r.west) / r.d), y = Math.floor((r.north - lat) / r.d); return x < 0 || y < 0 || x >= r.w || y >= r.h ? null : r.data[y * r.w + x] / 254; }
function drawRain() { if (S.q) drawGrid(rain[S.q], GRIDS[S.q], S.op / 100); }
function drawGrid(r, P, alpha) { // P.k turns stored tenths into the unit shown; below P.min nothing is drawn
  if (!r || !gl) return;
  if (!r.tex) {
    const c = new Uint8Array(4096), k = P.per || 1 / 254; for (let i = 1; i < 1024; i++) { const v = (i * 2 + 1) * k; if (v >= (P.min || 0)) c.set([...colorAt(P, v).map(Math.round), 255], i * 4); }   // steps of two tenths
    r.tex = [mkTex(0, r.w, r.h, gl.R16UI, gl.RED_INTEGER, r.data), mkTex(2, 1024, 1, gl.RGBA8, gl.RGBA, c)];
  }
  const merc = la => Math.log(Math.tan(Math.PI / 4 + la * R / 2)), so = r.north - r.d * r.h, [l, tp] = px(mx(r.west), my(r.north)), [rt, bt] = px(mx(r.west + r.d * r.w), my(so));
  gl.useProgram(gprog); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, r.tex[0]); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, r.tex[1]);
  gl.uniform1i(GU.data, 0); gl.uniform1i(GU.lut, 2); gl.uniform2i(GU.dim, r.w, r.h); gl.uniform4f(GU.box, l / V.w * 2 - 1, 1 - tp / V.h * 2, rt / V.w * 2 - 1, 1 - bt / V.h * 2);
  gl.uniform2f(GU.ys, merc(r.north), merc(so)); gl.uniform2f(GU.lat, r.north, r.d); gl.uniform1f(GU.alpha, alpha); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
}
/* Hail and rotation tracks: the highest MRMS value at each spot over the last hour, a new grid every 2 minutes */
const TRK = {
  mesh: { dir: 'MESH_Max_60min_00.50', name: 'Hail size (MESH), last hour', unit: 'in', per: 1 / 254, min: .25, range: [.25, 3], ticks: [.5, 1, 1.5, 2, 3], stops: [[.25, 60, 120, 130], [.5, 70, 190, 150], [.75, 150, 220, 90], [1, 250, 220, 60], [1.5, 245, 130, 30], [2, 225, 40, 40], [2.5, 215, 70, 210], [3, 255, 255, 255]] },
  rot: { dir: 'RotationTrack60min_00.50', name: 'Rotation 0–2 km, last hour', unit: '/1000 s', per: .1, min: 3, range: [3, 20], ticks: [5, 10, 15, 20], stops: [[3, 50, 70, 130], [5, 60, 130, 220], [8, 80, 215, 235], [10, 250, 235, 90], [13, 245, 140, 30], [16, 225, 35, 35], [20, 255, 225, 255]] } };
const trk = {}, trkBusy = {};
async function loadTrk(id) {
  if (!S[id] || trkBusy[id] || document.hidden) return; trkBusy[id] = true;
  const dir = 'CONUS/' + TRK[id].dir + '/', name = 'MRMS_' + TRK[id].dir + '_';
  try {
    const now = Date.now(), from = now - 16 * MIN; let k; for (const t of [now, from]) { const d = ymd(t).join(''), a = Math.max(from, new Date(t).setUTCHours(0, 0, 0, 0)); if ((k = (await list('mrms', { prefix: dir + d + '/', 'start-after': `${dir}${d}/${name}${d}-${hms(a).slice(0, 2).join('')}` })).keys.at(-1))) break; }
    if (!k) throw new Error('no recent grids');
    const t = stamp(k.split('/').pop().slice(name.length));
    if (trk[id]?.t !== t) {
      const b = await (await get('mrms', '/' + k)).arrayBuffer(), lim = gl ? gl.getParameter(gl.MAX_TEXTURE_SIZE) : 4096; bytes += b.byteLength;
      const g = await decode('rain', new ArrayBuffer(0), () => -1.4, { bufs: [b], stride: PHONE || lim < 6000 ? 2 : 1 }); dropTrk(id); if (S[id]) trk[id] = { ...g, t, tex: null };
    }
    setErr(id);
  } catch (e) { setErr(id, TRK[id].name + ' unavailable (' + e.message + ')'); }
  trkBusy[id] = false; changed();
}
function dropTrk(id) { trk[id]?.tex?.forEach(x => gl.deleteTexture(x)); delete trk[id]; }
function drawTracks() { for (const id of ['mesh', 'rot']) if (S[id] && trk[id] && Date.now() - trk[id].t < 30 * MIN) drawGrid(trk[id], TRK[id], .75); }
function trkAt(id, lat, lon) { const g = S[id] && trk[id]; if (!g) return null; const x = Math.floor((lon - g.west) / g.d), y = Math.floor((g.north - lat) / g.d); if (x < 0 || y < 0 || x >= g.w || y >= g.h) return null; const v = g.data[y * g.w + x] * TRK[id].per; return v >= TRK[id].min ? v : null; }
/* Guidance at the cursor, in inches, so rainfall can be read against it */
const ffgMem = new Map(); let ffgT = 0;
function ffgAt(lat, lon) {
  if (lat < 24 || lat > 50 || lon < -126 || lon > -66) return null; const a = (Math.round(lat * 40) / 40).toFixed(3), o = (Math.round(lon * 40) / 40).toFixed(3), k = a + ',' + o, h = ffgMem.get(k); if (h !== undefined) return h;
  clearTimeout(ffgT); ffgT = setTimeout(async () => {
    try {
      const q = new URLSearchParams({ geometry: o + ',' + a, geometryType: 'esriGeometryPoint', sr: '4326', layers: 'all:3,7', tolerance: '1', mapExtent: [+o - 1, +a - 1, +o + 1, +a + 1].join(','), imageDisplay: '600,600,96', returnGeometry: 'false', f: 'json' });
      const j = await (await fetch('https://mapservices.weather.noaa.gov/raster/rest/services/precip/rfc_gridded_ffg/MapServer/identify?' + q)).json(), v = l => { const n = parseFloat(j.results?.find(x => x.layerId === l)?.attributes['Service Pixel Value']); return n > 0 && n < 1000 ? n / 25.4 : null; };
      if (ffgMem.size > 3000) ffgMem.clear(); ffgMem.set(k, { 1: v(3), 3: v(7) }); readout();
    } catch { }
  }, 180); return null;
}
function setGrid(id) { // rainfall (F3, F4) and guidance (F5, F6) are independent; guidance is drawn underneath
  const g = GRIDS[id], mine = g.ffg ? 'f' : 'q', before = S.grid;
  S[mine] = S[mine] === id ? null : id;
  if (!before && S.grid) { S.nexWas = S.nex; S.nex = false; } else if (before && !S.grid) S.nex = S.nexWas;
  if (S.q) loadRain(S.q); syncLayers(); moved(); refreshLists();
}
function setNex(v) { S.nex = v; if (!S.grid) S.nexWas = v; else S.nexWas = true; syncLayers(); moved(); refreshLists(); }
function syncLayers() { $('oNex').checked = S.nex; $('oMos').checked = S.mos; for (const g in GRIDS) $('o' + g).checked = S.q === g || S.f === g; changed(); }

function drawCwa(c) {
  const k = pathView(c); c.strokeStyle = 'rgba(0,0,0,.55)'; c.lineWidth = 4 / k; for (const o of offices) if (inView(o.path)) c.stroke(o.path);
  c.strokeStyle = '#b9a2ff'; c.lineWidth = 1.8 / k; for (const o of offices) if (inView(o.path)) c.stroke(o.path);
  c.setTransform(V.d, 0, 0, V.d, 0, 0); c.font = '700 13px system-ui'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = 3; c.strokeStyle = 'rgba(0,0,0,.8)'; c.fillStyle = '#c9b8ff';
  if (V.z >= 5) for (const o of offices) { const [x, y] = px(o.x, o.y); c.strokeText(o.id, x, y); c.fillText(o.id, x, y); }
}

function draw() {
  drawRadarBase(); mid.setTransform(1, 0, 0, 1, 0, 0); mid.clearRect(0, 0, mid.canvas.width, mid.canvas.height); mid.setTransform(V.d, 0, 0, V.d, 0, 0);
  if (ptOn()) drawPtype(mid); else if (S.f) drawFfg(mid, S.f);
  drawRadar(); drawTracks();
  const c = ov; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, c.canvas.width, c.canvas.height);
  if (lines.state) { const k = pathView(c); if (S.cnty && V.z >= 6) { c.strokeStyle = 'rgba(190,200,212,.32)'; c.lineWidth = .8 / k; for (const p of lines.county.values()) if (inView(p)) c.stroke(p); } c.strokeStyle = 'rgba(235,240,245,.75)'; c.lineWidth = 1.4 / k; for (const p of lines.state.values()) if (inView(p)) c.stroke(p); }
  if (S.cwa) drawCwa(c);
  c.setTransform(V.d, 0, 0, V.d, 0, 0); drawCities(c);
  drawAlerts(c); c.setTransform(V.d, 0, 0, V.d, 0, 0);
  drawLtg(c);
  if (S.ps) drawPs(c);
  if (S.stn) drawStations(c);
  if (S.lsr) drawLsr(c);
  drawSites(c);
}
function drawRadarBase() { base.setTransform(V.d, 0, 0, V.d, 0, 0); base.fillStyle = GROUND; base.fillRect(0, 0, V.w, V.h); drawTiles(base, 'USGSTopo'); }
/* name, lat, lon, zoom at which it appears */
const CITIES = 'Oklahoma City,35.47,-97.52,5|Tulsa,36.15,-95.99,5|Wichita,37.69,-97.34,5|Dallas,32.78,-96.80,5|Fort Worth,32.76,-97.33,7.5|Amarillo,35.20,-101.83,5|Lubbock,33.58,-101.86,5|Springfield,37.21,-93.29,5|Little Rock,34.75,-92.29,5|Fort Smith,35.39,-94.40,6|Fayetteville,36.08,-94.17,6|Joplin,37.08,-94.51,6|Lawton,34.60,-98.39,6|Wichita Falls,33.91,-98.49,6|Abilene,32.45,-99.73,6|Dodge City,37.75,-100.02,6|Enid,36.40,-97.88,6|Shreveport,32.53,-93.75,6|Texarkana,33.43,-94.05,6|Tyler,32.35,-95.30,6.5|Liberal,37.04,-100.92,6.5|Woodward,36.43,-99.39,6.5|McAlester,34.93,-95.77,6.5|Ardmore,34.17,-97.14,6.5|Ponca City,36.71,-97.09,7|Stillwater,36.12,-97.06,7|Muskogee,35.75,-95.37,7|Bartlesville,36.75,-95.98,7|Norman,35.22,-97.44,8|Moore,35.34,-97.49,9|Edmond,35.65,-97.48,8|Shawnee,35.33,-96.93,7.5|El Reno,35.53,-97.95,8|Chickasha,35.05,-97.94,7.5|Ada,34.77,-96.68,7|Durant,33.99,-96.37,7.5|Altus,34.64,-99.33,7|Elk City,35.41,-99.40,7|Clinton,35.52,-98.97,7.5|Weatherford,35.53,-98.71,8|Alva,36.81,-98.67,7.5|Guymon,36.68,-101.48,6.5|Hugo,34.01,-95.51,7.5|Idabel,33.90,-94.83,7|Miami,36.87,-94.88,7.5|Hutchinson,38.06,-97.93,6.5|Pratt,37.64,-98.74,7|Garden City,37.97,-100.87,6.5|Great Bend,38.36,-98.76,7|Winfield,37.24,-96.99,7.5|Coffeyville,37.04,-95.62,7.5|Pittsburg,37.41,-94.70,7.5|Branson,36.64,-93.22,7|West Plains,36.73,-91.85,6.5|Rolla,37.95,-91.77,6.5|Poplar Bluff,36.76,-90.39,6.5|Harrison,36.23,-93.11,7|Mountain Home,36.34,-92.38,7.5|Russellville,35.28,-93.13,7|Hot Springs,34.50,-93.06,7|Mena,34.59,-94.24,7|El Dorado,33.21,-92.67,7|Sherman,33.64,-96.61,7|Denton,33.21,-97.13,8|Paris,33.66,-95.56,7|Greenville,33.14,-96.11,7.5|Gainesville,33.63,-97.13,7.5|Childress,34.43,-100.20,7|Vernon,34.15,-99.27,7.5|Pampa,35.54,-100.96,7|Borger,35.67,-101.40,7.5|Dalhart,36.06,-102.51,7|Perryton,36.40,-100.80,7|Plainview,34.18,-101.71,7|Snyder,32.72,-100.92,7|Big Spring,32.25,-101.48,7|Mineral Wells,32.81,-98.11,7.5|Longview,32.50,-94.74,7|Kansas City,39.10,-94.58,5|St. Louis,38.63,-90.20,5|Chicago,41.88,-87.63,5|Minneapolis,44.98,-93.27,5|Denver,39.74,-104.99,5|Omaha,41.26,-95.94,5|Des Moines,41.59,-93.62,5.5|Houston,29.76,-95.37,5|San Antonio,29.42,-98.49,5|Austin,30.27,-97.74,5.5|El Paso,31.76,-106.49,5|Albuquerque,35.08,-106.65,5|Phoenix,33.45,-112.07,5|Tucson,32.22,-110.97,6|Las Vegas,36.17,-115.14,5|Los Angeles,34.05,-118.24,5|San Diego,32.72,-117.16,6|San Francisco,37.77,-122.42,5|Sacramento,38.58,-121.49,6|Fresno,36.74,-119.79,6|Portland,45.52,-122.68,5|Seattle,47.61,-122.33,5|Spokane,47.66,-117.43,6|Boise,43.62,-116.20,5|Salt Lake City,40.76,-111.89,5|Reno,39.53,-119.81,6|Billings,45.78,-108.50,5|Great Falls,47.50,-111.30,6|Missoula,46.87,-113.99,6.5|Cheyenne,41.14,-104.82,6|Casper,42.87,-106.31,6|Rapid City,44.08,-103.23,6|Sioux Falls,43.55,-96.73,6|Fargo,46.88,-96.79,6|Bismarck,46.81,-100.78,5|Duluth,46.79,-92.10,6|Milwaukee,43.04,-87.91,6|Madison,43.07,-89.40,6.5|Green Bay,44.51,-88.02,6.5|Detroit,42.33,-83.05,5|Grand Rapids,42.96,-85.67,6|Indianapolis,39.77,-86.16,5|Cincinnati,39.10,-84.51,6|Columbus,39.96,-83.00,6|Cleveland,41.50,-81.69,6|Louisville,38.25,-85.76,6|Lexington,38.04,-84.50,6.5|Nashville,36.16,-86.78,5|Memphis,35.15,-90.05,5|Knoxville,35.96,-83.92,6|Chattanooga,35.05,-85.31,6.5|Birmingham,33.52,-86.80,5.5|Huntsville,34.73,-86.59,6.5|Montgomery,32.37,-86.30,6|Mobile,30.69,-88.04,6|Jackson,32.30,-90.18,5.5|Tupelo,34.26,-88.70,6.5|New Orleans,29.95,-90.07,5|Baton Rouge,30.45,-91.19,6.5|Lafayette,30.22,-92.02,7|Monroe,32.51,-92.12,6.5|Alexandria,31.31,-92.45,7|Atlanta,33.75,-84.39,5|Savannah,32.08,-81.09,6|Macon,32.84,-83.63,6.5|Charlotte,35.23,-80.84,5.5|Raleigh,35.78,-78.64,6|Wilmington,34.23,-77.94,6.5|Columbia,34.00,-81.03,6|Charleston,32.78,-79.93,6|Jacksonville,30.33,-81.66,5.5|Tallahassee,30.44,-84.28,6|Pensacola,30.42,-87.22,6.5|Orlando,28.54,-81.38,6|Tampa,27.95,-82.46,5.5|Miami,25.76,-80.19,5|Richmond,37.54,-77.44,6|Norfolk,36.85,-76.29,6|Roanoke,37.27,-79.94,6.5|Charleston,38.35,-81.63,6|Washington,38.91,-77.04,5|Baltimore,39.29,-76.61,7|Pittsburgh,40.44,-80.00,5.5|Philadelphia,39.95,-75.17,6|New York,40.71,-74.01,5|Albany,42.65,-73.76,6|Buffalo,42.89,-78.88,6|Syracuse,43.05,-76.15,6.5|Boston,42.36,-71.06,5|Hartford,41.76,-72.67,6.5|Portland,43.66,-70.26,6|Burlington,44.48,-73.21,6|Bangor,44.80,-68.77,6.5|Topeka,39.05,-95.68,6.5|Columbia,38.95,-92.33,6.5|Salina,38.84,-97.61,6.5|Lincoln,40.81,-96.68,6.5|North Platte,41.12,-100.77,6|Grand Island,40.93,-98.34,6.5|Goodland,39.35,-101.71,6.5|Pueblo,38.25,-104.61,6.5|Grand Junction,39.06,-108.55,6|Midland,32.00,-102.08,6|San Angelo,31.46,-100.44,6.5|Waco,31.55,-97.15,6.5|Corpus Christi,27.80,-97.40,6|Laredo,27.51,-99.51,6.5|Brownsville,25.90,-97.50,6|Roswell,33.39,-104.52,6|Peoria,40.69,-89.59,6.5|Springfield,39.78,-89.65,6.5|Davenport,41.52,-90.58,6.5|Cedar Rapids,41.98,-91.67,6.5|Sioux City,42.50,-96.40,6.5|Evansville,37.97,-87.56,6.5|Paducah,37.08,-88.60,6.5|Anchorage,61.22,-149.90,4|Fairbanks,64.84,-147.72,4|Juneau,58.30,-134.42,5|Honolulu,21.31,-157.86,5|Hilo,19.71,-155.08,6|San Juan,18.47,-66.11,5'.split('|').map(c => { const [n, a, o, z] = c.split(','); return { n, x: mx(+o), y: my(+a), z: +z }; });
function drawCities(c) {
  c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = 3; c.strokeStyle = 'rgba(0,0,0,.8)'; c.fillStyle = '#e3e7eb';
  for (const o of CITIES) {
    if (V.z < (o.z <= 5 ? 4.2 : o.z)) continue; const [x, y] = px(o.x, o.y); if (x < -60 || y < -20 || x > V.w + 60 || y > V.h + 20) continue;
    c.font = `500 ${o.z <= 5 ? 14 : 12}px system-ui`; c.strokeText(o.n, x, y); c.fillText(o.n, x, y);
  }
}
function drawSites(c) {
  c.font = '600 11px system-ui'; c.textAlign = 'center'; c.textBaseline = 'middle';
  if (V.z >= 6.6) for (const s of TERMS) {
    const [x, y] = px(mx(SITES[s][2]), my(SITES[s][1])), on = s === S.site && !hideRadar(); if (x < -30 || y < -20 || x > V.w + 30 || y > V.h + 20) continue;
    c.beginPath(); c.roundRect(x - 19, y - 8, 38, 16, 8); c.fillStyle = on ? '#ffd166' : 'rgba(10,44,52,.92)'; c.strokeStyle = on ? '#ffd166' : '#4fc3d9'; c.lineWidth = 1; c.fill(); c.stroke();
    c.font = '600 10px system-ui'; c.fillStyle = on ? '#1a1500' : '#a9ecf7'; c.fillText(s, x, y); c.font = '600 11px system-ui';
  }
  if (S.nex || !S.grid) for (const s of NEXRAD) {
    const [x, y] = px(mx(SITES[s][2]), my(SITES[s][1])); if (x < -30 || y < -20 || x > V.w + 30 || y > V.h + 20) continue;
    const on = s === S.site && !hideRadar();
    if (V.z < 5.8 && !on) { c.fillStyle = rank.indexOf(s) < S.pre && !hideRadar() ? '#8fd3a8' : '#c3ccd6'; c.strokeStyle = '#000'; c.lineWidth = 1; c.beginPath(); c.arc(x, y, 3.2, 0, 7); c.fill(); c.stroke(); continue; }
    const fs = frames(s), n = fs.filter(v => v.done).length;
    c.fillStyle = on ? '#ffd166' : 'rgba(17,20,24,.88)'; c.strokeStyle = on ? '#ffd166' : '#6b7785'; c.lineWidth = 1;
    c.beginPath(); c.roundRect(x - 21, y - 9, 42, 18, 3); c.fill(); c.stroke();
    c.fillStyle = on ? '#1a1500' : listed[s].empty ? '#77818c' : '#eef1f4'; c.fillText(s, x, y);
    if (n) { c.fillStyle = on ? '#fff' : '#8fd3a8'; c.fillRect(x - 21, y + 10, 42 * n / FRAMES, 2.5); }
  }
}

/* ===== NWS alerts ===== */
let alerts = [];
const ACOL = [[/Tornado Warning/, '#ff2020', 9], [/Severe Thunderstorm Warning/, '#ffd400', 8], [/Flash Flood Warning/, '#20e060', 7], [/Snow Squall Warning/, '#d070ff', 7], [/Special Marine|Special Weather/, '#e8b98a', 5], [/Flood/, '#3fa860', 3], [/Tornado Watch/, '#ff6060', 4], [/Severe Thunderstorm Watch/, '#d0a030', 4], [/Red Flag|Fire/, '#ff60a0', 3], [/Winter|Ice|Snow|Blizzard|Freez|Frost|Cold/, '#70a8ff', 3], [/Wind|Dust/, '#c8a060', 2]];
const isWarning = e => /Warning|Emergency|(Special|Severe|Marine) Weather Statement|Flood Statement/.test(e);      // the rest are watches, advisories and outlooks
const look = e => ACOL.find(a => a[0].test(e)) || [0, '#b0b8c0', 1];
function geoPath(g) {
  const p = new Path2D(), polys = g.type === 'Polygon' ? [g.coordinates] : g.type === 'MultiPolygon' ? g.coordinates : (g.geometries || []).flatMap(q => q.type === 'Polygon' ? [q.coordinates] : q.type === 'MultiPolygon' ? q.coordinates : []);
  p.box = [9, 9, -9, -9];
  for (const poly of polys) for (const ring of poly) { ring.forEach(([lo, la], i) => { const X = mx(lo), Y = my(la); grow(p.box, X, Y); p[i ? 'lineTo' : 'moveTo']((X - OX) * PK, (Y - OY) * PK); }); p.closePath(); }
  return polys.length ? p : null;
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
const BOX = Object.fromEntries('AL,-88.5,30.1,-84.9,35|AK,-180,51,-129.9,71.5|AZ,-114.9,31.3,-109,37|AR,-94.7,33,-89.6,36.5|CA,-124.5,32.5,-114.1,42|CO,-109.1,36.9,-102,41|CT,-73.8,40.9,-71.7,42.1|DE,-75.8,38.4,-75,39.9|DC,-77.2,38.7,-76.9,39|FL,-87.7,24.4,-79.9,31|GA,-85.7,30.3,-80.8,35|HI,-160.6,18.8,-154.7,22.3|ID,-117.3,41.9,-111,49|IL,-91.6,36.9,-87.4,42.6|IN,-88.1,37.7,-84.7,41.8|IA,-96.7,40.3,-90.1,43.6|KS,-102.1,36.9,-94.5,40.1|KY,-89.6,36.4,-81.9,39.2|LA,-94.1,28.9,-88.8,33.1|ME,-71.1,43,-66.9,47.5|MD,-79.5,37.9,-75,39.8|MA,-73.6,41.2,-69.9,42.9|MI,-90.5,41.6,-82.1,48.3|MN,-97.3,43.4,-89.4,49.4|MS,-91.7,30.1,-88,35|MO,-95.8,35.9,-89.1,40.7|MT,-116.1,44.3,-104,49|NE,-104.1,39.9,-95.3,43|NV,-120.1,35,-114,42|NH,-72.6,42.7,-70.6,45.4|NJ,-75.6,38.9,-73.9,41.4|NM,-109.1,31.3,-103,37|NY,-79.8,40.4,-71.8,45.1|NC,-84.4,33.8,-75.4,36.6|ND,-104.1,45.9,-96.5,49|OH,-84.9,38.4,-80.5,42|OK,-103.1,33.6,-94.4,37|OR,-124.7,41.9,-116.4,46.3|PA,-80.6,39.7,-74.7,42.3|PR,-67.4,17.8,-65.2,18.6|RI,-71.9,41.1,-71.1,42.1|SC,-83.4,32,-78.5,35.3|SD,-104.1,42.4,-96.4,46|TN,-90.4,34.9,-81.6,36.7|TX,-106.7,25.8,-93.5,36.6|UT,-114.1,36.9,-109,42|VT,-73.5,42.7,-71.4,45.1|VA,-83.7,36.5,-75.2,39.5|WA,-124.8,45.5,-116.9,49|WV,-82.7,37.2,-77.7,40.7|WI,-93,42.4,-86.7,47.1|WY,-111.1,40.9,-104,45'.split('|').map(q => { const [s, ...b] = q.split(','); return [s, b.map(Number)]; }));
let alertStates = new Set();
const statesIn = pad => { const v = viewBox(pad); return Object.keys(BOX).filter(s => { const [w, so, e, n] = BOX[s]; return e >= v.w && w <= v.e && n >= v.s && so <= v.n; }); };
const alertsMoved = () => { if (statesIn(0).some(s => !alertStates.has(s))) loadAlerts(); };
async function loadAlerts() {
  if (document.hidden) return;
  const want = statesIn(2); if (!want.length) return;
  try {
    const j = await (await get('nws', '/alerts/active?status=actual&area=' + want.join(','))).json(), old = new Map(alerts.map(a => [a.id, a]));
    alertStates = new Set(want);
    alerts = j.features.map(f => {
      const p = f.properties, [, col, pri] = look(p.event), prev = old.get(p.id);
      return { id: p.id, event: p.event, head: p.headline, desc: p.description, ends: p.ends || p.expires, exp: p.expires, col, pri, group: isWarning(p.event) ? 'warn' : 'watch', poly: !!f.geometry, paths: f.geometry ? [geoPath(f.geometry)].filter(Boolean) : prev?.paths || [], zones: f.geometry ? [] : p.affectedZones || [], loaded: prev?.loaded };
    }).sort((a, b) => a.pri - b.pri);
    setErr('nws'); changed(); fillZones();
  } catch (e) { setErr('nws', 'NWS alerts unavailable (' + e.message + ')'); }
}
async function fillZones() {
  const q = alerts.filter(a => S[a.group] && !a.poly && !a.loaded).flatMap(a => { a.loaded = true; return a.zones.map(z => [a, z]); });
  await Promise.all(Array.from({ length: 5 }, async () => { while (q.length) { const [a, z] = q.pop(), p = await zone(z); if (p) { a.paths.push(p); changed(); } } }));
}
const shown = () => alerts.filter(a => S[a.group] && a.paths.length && new Date(a.exp) > Date.now());
function drawAlerts(c) {
  const k = pathView(c);
  for (const a of shown()) for (const p of a.paths) {
    if (!inView(p)) continue;
    if (a.poly) { c.strokeStyle = '#000'; c.lineWidth = 5 / k; c.stroke(p); c.strokeStyle = a.col; c.lineWidth = 2.6 / k; c.stroke(p); }
    else { c.globalAlpha = .16; c.fillStyle = a.col; c.fill(p); c.globalAlpha = .5; c.strokeStyle = a.col; c.lineWidth = 1 / k; c.stroke(p); c.globalAlpha = 1; }
  }
}

/* ===== Small national files that arrive every minute or two and are matched to the radar frame on screen ===== */
function timedFeed(flag, label, dir, name, sep, read) {
  const F = { keys: [], newest: null, busy: false, want: null, mem: new Map() }, time = k => stamp(k.split('/').pop().slice(name.length));
  const near = t => { let b = null, d = 4 * MIN; for (const k of F.keys) { const q = Math.abs(time(k) - t); if (q < d) { d = q; b = k; } } return b; };
  async function load(k, pri) { // a frame on screen goes ahead of the queue
    if (F.mem.has(k)) return; F.mem.set(k, null);
    try { const b = await (await get('mrms', '/' + k)).arrayBuffer(); bytes += b.byteLength; const v = await read(b, () => F.want === k ? -1.5 : pri); v.t = time(k); F.mem.set(k, v); changed(); } catch (e) { F.mem.delete(k); throw e; }
  }
  F.poll = async () => {
    if (!S[flag] || document.hidden || F.busy) return; F.busy = true;
    try {
      const from = Math.max(F.keys.length ? time(F.keys.at(-1)) : 0, Date.now() - 100 * MIN), days = [...new Set([from, Date.now()].map(t => ymd(t).join('')))];
      for (const d of days) { const p = dir + d + '/' + name + d + sep; F.keys.push(...(await list('mrms', { prefix: dir + d + '/', 'start-after': d === days[0] ? p + hms(from).join('') + '.zz' : p })).keys); }
      F.keys = [...new Set(F.keys)].filter(k => time(k) > Date.now() - 100 * MIN).sort(); for (const k of F.mem.keys()) if (!F.keys.includes(k)) F.mem.delete(k);
      const k = F.keys.at(-1); if (!k || Date.now() - time(k) > 12 * MIN) throw new Error('the feed is behind');
      await load(k, -1.5); F.newest = k; setErr(flag);
      if (S.nex && !isTerm(S.site) && V.z >= 5) for (const f of frames(S.site).slice(1)) { const q = near(f.t); if (q) load(q, 1e6).catch(() => { }); }       // for loops
    } catch (e) { setErr(flag, label + ' unavailable (' + e.message + ')'); }
    F.busy = false; changed();
  };
  F.shown = () => { // the newest, or in a loop the one that goes with the radar frame
    if (!S[flag]) return null; if (radarOn() && S.cur && S.age > 0) { const k = near(S.cur.s.t); F.want = k; if (!k) return null; if (!F.mem.has(k)) load(k, -1).catch(() => { }); return F.mem.get(k); }
    return F.newest && Date.now() - time(F.newest) < 12 * MIN ? F.mem.get(F.newest) : null;
  };
  return F;
}
/* Lightning: cloud-to-ground flashes in the last 5 minutes (NLDN, through MRMS), a new grid about every minute */
const ltg = timedFeed('ltg', 'Lightning', 'CONUS/NLDN_CG_005min_AvgDensity_00.00/', 'MRMS_NLDN_CG_005min_AvgDensity_00.00_', '-', (b, pri) => decode('strikes', b, pri)), ltgShown = ltg.shown, pollLtg = ltg.poll;
/* ProbSevere: each storm's chance of severe weather in the next hour */
const PSMIN = 10, psNum = v => { const n = parseFloat(v); return Number.isFinite(n) ? n : 0; };
const ps = timedFeed('ps', 'ProbSevere', 'ProbSevere/', 'MRMS_PROBSEVERE_', '_', async b => ({
  storms: (JSON.parse(new TextDecoder().decode(b)).features || []).map(f => {
    const p = f.properties || {}, m = f.models || p.models || {}, prob = (a, k) => Math.round(psNum(m[a]?.PROB ?? p[k])), q = m.probsevere || {};
    const o = { sev: prob('probsevere', 'ProbSevere'), hail: prob('probhail', 'ProbHail'), wind: prob('probwind', 'ProbWind'), tor: prob('probtor', 'ProbTor'), lines: Object.keys(q).filter(k => /^LINE\d+$/.test(k) && k !== 'LINE01').sort().map(k => String(q[k])) };
    o.top = Math.max(o.sev, o.hail, o.wind, o.tor); if (o.top >= PSMIN && f.geometry) o.path = geoPath(f.geometry); return o;
  }).filter(o => o.path).sort((a, b) => a.top - b.top) }));
const psCol = v => v >= 80 ? '#ff4fd8' : v >= 60 ? '#ff5a4a' : v >= 40 ? '#ff9f40' : v >= 20 ? '#ffe066' : '#b9c7d4';
function drawPs(c) {
  const list = ps.shown()?.storms.filter(o => inView(o.path)); if (!list?.length) return; const k = pathView(c); c.lineJoin = 'round';
  for (const o of list) { c.setLineDash([]); c.strokeStyle = 'rgba(0,0,0,.85)'; c.lineWidth = 5.5 / k; c.stroke(o.path); c.setLineDash([9 / k, 5 / k]); c.strokeStyle = psCol(o.top); c.lineWidth = 3 / k; c.stroke(o.path); }
  c.setLineDash([]); c.setTransform(V.d, 0, 0, V.d, 0, 0); c.textAlign = 'center'; c.textBaseline = 'middle'; c.strokeStyle = 'rgba(0,0,0,.9)';
  for (const o of list) {
    if (V.z < 6 && o.top < 40) continue; const b = o.path.box, [x, y] = px((b[0] + b[2]) / 2, b[1]), t = [`${o.sev}%`, ...(o.tor >= 5 ? [`Tor ${o.tor}%`] : [])];
    t.reverse().forEach((w, i) => { const q = w[0] === 'T'; c.font = `700 ${q ? 12 : 14}px system-ui`; c.lineWidth = 4; const Y = y - 11 - (t.length > 1 && !q ? 15 : 0); c.strokeText(w, x, Y); c.fillStyle = q ? '#ff9adf' : psCol(o.top); c.fillText(w, x, Y); });
  }
}
const inPath = (p, x, y) => { pathView(ov); const h = ov.isPointInPath(p, x * V.d, y * V.d); ov.setTransform(V.d, 0, 0, V.d, 0, 0); return h; };
const psAt = (x, y) => S.ps ? (ps.shown()?.storms || []).filter(o => inPath(o.path, x, y)).at(-1) : null;
function drawLtg(c) {
  const g = ltgShown(); if (!g) return; const r = Math.max(2.5, Math.min(7, 2.5 + (V.z - 5) * .9)), a = g.data; c.beginPath();
  for (let i = 0; i < a.length; i += 2) { const [x, y] = px(a[i], a[i + 1]); if (x < -9 || y < -9 || x > V.w + 9 || y > V.h + 9) continue; c.moveTo(x - r, y); c.lineTo(x + r, y); c.moveTo(x, y - r); c.lineTo(x, y + r); }
  c.lineCap = 'round'; c.strokeStyle = '#000'; c.lineWidth = r * .5 + 2.6; c.stroke(); c.strokeStyle = '#fff27a'; c.lineWidth = r * .5 + .4; c.stroke(); c.lineCap = 'butt';
}

/* ===== Local storm reports from the last 3 hours: Iowa State's live copy, or NOAA's own (every 30 minutes) if that fails ===== */
const LSRH = 3, LTYPE = [[/TORNADO/, '#ff3030', 'T', 9], [/FUNNEL|WATERSPOUT|WALL CLOUD/, '#ff9adf', 'FC', 8], [/HAIL/, '#3ddc6b', 0, 7], [/WND|WIND/, '#5aa9ff', 'W', 6], [/FLASH FLOOD/, '#00c2a0', 'FF', 5], [/FLOOD|DEBRIS/, '#2fa08a', 'FL', 4], [/SNOW|BLIZZARD/, '#dfe9ff', 'S', 3], [/ICE|FREEZING|SLEET|FROST/, '#c79bff', 'I', 3], [/RAIN/, '#7fd3e6', 'R', 2], [/LIGHTNING/, '#fff27a', 'L', 2], [/./, '#c3ccd6', '•', 1]];
let lsrs = [], lsrBusy = false;
async function loadLsr() {
  if (!S.lsr || document.hidden || lsrBusy) return; lsrBusy = true; const T = AbortSignal.timeout;
  const ask = async u => { const r = await fetch(u, { signal: T.call(AbortSignal, 20000) }); if (!r.ok) throw new Error('error ' + r.status); return (await r.json()).features || []; };
  try {
    let f; try { f = (await ask(`https://iem.weather.im/geojson/lsr.geojson?hours=${LSRH}`)).map(({ geometry: g, properties: p }) => ({ g, type: p.typetext, mag: p.magf ?? p.magnitude, unit: p.unit, t: Date.parse(p.valid), place: `${p.city}, ${p.county} County, ${p.st || p.state}`, src: p.source, note: p.remark })); }
    catch (e) {
      console.warn('IEM reports', e.message);
      f = (await ask('https://mapservices.weather.noaa.gov/vector/rest/services/obs/nws_local_storm_reports/MapServer/0/query?where=1%3D1&outFields=*&orderByFields=lsr_validtime+DESC&outSR=4326&f=geojson')).map(({ geometry: g, properties: p }) => ({ g, type: p.descript, mag: p.magnitude, unit: p.units, t: +p.lsr_validtime, place: `${p.loc_desc}, ${p.state}`, src: p.wfo && 'NWS ' + p.wfo, note: p.remarks }));
    }
    lsrs = f.filter(o => o.g?.coordinates && o.t > Date.now() - LSRH * 60 * MIN).map(o => {
      const u = String(o.type || '').toUpperCase(), [, col, tag, pri] = LTYPE.find(q => q[0].test(u)), n = parseFloat(o.mag), has = n > 0;
      const text = !has || pri >= 8 || pri === 5 || pri === 4 ? tag || 'H' : /HAIL|SNOW|RAIN|ICE|FREEZ|SLEET/.test(u) ? +n.toFixed(2) + '″' : String(Math.round(n)); return { ...o, x: mx(o.g.coordinates[0]), y: my(o.g.coordinates[1]), col, pri, text, mag: has ? +n.toFixed(2) : null };
    }).sort((a, b) => a.pri - b.pri || a.t - b.t); setErr('lsr');
  } catch (e) { setErr('lsr', 'Storm reports unavailable (' + e.message + ')'); }
  lsrBusy = false; changed();
}
function drawLsr(c) {
  c.font = '700 11px system-ui'; c.textAlign = 'center'; c.textBaseline = 'middle';
  for (const o of lsrs) {
    const [x, y] = px(o.x, o.y); if (x < -30 || y < -20 || x > V.w + 30 || y > V.h + 20) continue;
    c.beginPath(); c.fillStyle = o.col; c.strokeStyle = '#000'; c.lineWidth = 1.5;
    if (V.z < 6.5) { c.arc(x, y, o.pri > 7 ? 5 : 3.6, 0, 7); c.fill(); c.stroke(); continue; }
    const w = Math.max(16, c.measureText(o.text).width + 8); c.roundRect(x - w / 2, y - 8, w, 16, 3); c.fill(); c.stroke(); c.fillStyle = '#0b0d10'; c.fillText(o.text, x, y + .5);
  }
}

/* ===== Distance and storm speed: click a feature, step to another frame, click it again ===== */
const tool = $('tool').getContext('2d'), M = { a: null, b: null }, MI = 1609.344;
const hm = t => new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit' }).format(t), COMPASS = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
const heading = az => `${COMPASS[Math.round(az / 22.5) % 16]} (${Math.round(az) % 360}°)`;
const frameT = () => radarOn() && !ptOn() && S.cur && !S.stale ? S.cur.s.t : null;
function onward(lat, lon, az, d) { const a = lat * R, q = d / 6371000, b = az * R, la = Math.asin(Math.sin(a) * Math.cos(q) + Math.cos(a) * Math.sin(q) * Math.cos(b)); return [la / R, lon + Math.atan2(Math.sin(b) * Math.sin(q) * Math.cos(a), Math.cos(q) - Math.sin(a) * Math.sin(la)) / R]; }
function motion() { // from the earlier click to the later one; null without two different times
  const { a, b } = M; if (!a || !b || !a.t || !b.t || Math.abs(a.t - b.t) < 45000) return null; const [p, q] = a.t < b.t ? [a, b] : [b, a], { d, az } = polar([p.lat, p.lon], q.lat, q.lon);
  return d < 300 ? null : { from: p, at: q, az: polar([q.lat, q.lon], p.lat, p.lon).az + 180, v: d / (q.t - p.t) * 1000, d };       // metres a second, heading at the later point
}
function measClick(x, y) { const [X, Y] = unpx(x, y), o = { lat: latOf(Y), lon: lonOf(X), t: frameT() }; if (!M.a || M.b) { M.a = o; M.b = null; } else M.b = o; measText(); drawTool(); }
function setMeas(v) { S.meas = v; $('oMeas').checked = v; M.a = M.b = null; $('meas').style.display = v ? 'block' : 'none'; closePop(); measText(); drawTool(); readout(); }
function measText() {
  const { a, b } = M, m = motion(); let h;
  if (!a) h = 'Click a storm feature to start.';
  else if (!b) h = `First point set${a.t ? ` at ${hm(a.t)}. For storm speed, step to another frame (← →) and click the same feature there. For distance only, click any second point now.` : '. Click a second point for the distance.'}`;
  else { const { d, az } = polar([a.lat, a.lon], b.lat, b.lon); h = m ? `<b>${Math.round(m.v * 2.23694)} mph</b> (${Math.round(m.v * KT)} kt) toward ${heading((m.az + 360) % 360)}<br>${(m.d / MI).toFixed(1)} mi from ${hm(m.from.t)} to ${hm(m.at.t)}. Point at a town ahead for its arrival time.` : `<b>${(d / MI).toFixed(1)} mi</b> toward ${heading(az)}${a.t && b.t ? '<br>Both clicks were on the same frame, so there is no speed.' : ''}`; }
  $('mText').innerHTML = h; $('mClear').style.display = a ? '' : 'none';
}
function arrival(lat, lon) { // when a feature moving in a straight line gets nearest to this spot
  const m = motion(); if (!m) return null; const { d, az } = polar([m.at.lat, m.at.lon], lat, lon), g = (az - m.az) * R, along = d * Math.cos(g), side = d * Math.sin(g) / MI; if (along < 0 || along / m.v > 10800) return null;
  return { t: m.at.t + along / m.v * 1000, side };
}
function drawTool() {
  const c = tool; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, c.canvas.width, c.canvas.height); if (!S.meas || !M.a) return; c.setTransform(V.d, 0, 0, V.d, 0, 0);
  const at = o => px(mx(o.lon), my(o.lat)), A = at(M.a), B = M.b ? at(M.b) : S.mouse, m = motion(), line = (p, q, dash) => { for (const [col, w] of [['rgba(0,0,0,.85)', 5], ['#fff', 2]]) { c.setLineDash(col === '#fff' ? dash : []); c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(...p); c.lineTo(...q); c.stroke(); } c.setLineDash([]); };
  const text = (t, x, y) => { c.font = '600 12px system-ui'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = 4; c.strokeStyle = 'rgba(0,0,0,.9)'; c.strokeText(t, x, y); c.fillStyle = '#fff'; c.fillText(t, x, y); }, dot = (p, r = 5) => { c.beginPath(); c.arc(...p, r, 0, 7); c.fillStyle = '#ffd166'; c.strokeStyle = '#000'; c.lineWidth = 2; c.fill(); c.stroke(); };
  if (m) {
    let p = at(m.at); for (const n of [15, 30, 45, 60]) { const [la, lo] = onward(m.at.lat, m.at.lon, m.az, m.v * n * 60), q = px(mx(lo), my(la)); line(p, q, [7, 5]); p = q; }
    for (const n of [15, 30, 45, 60]) { const [la, lo] = onward(m.at.lat, m.at.lon, m.az, m.v * n * 60), q = px(mx(lo), my(la)); dot(q, 3.5); text(hm(m.at.t + n * MIN), q[0] + 9, q[1]); }
  }
  if (B) { line(A, B, []); if (M.b) dot(B); else { const [X, Y] = unpx(...B); text((polar([M.a.lat, M.a.lon], latOf(Y), lonOf(X)).d / MI).toFixed(1) + ' mi', B[0] + 12, B[1] + 14); } } dot(A);
}

/* ===== Synoptic stations ===== */
let stations = [], thinCache = {};
const stnCells = new Map(); let stnBusy = false, stnAgain = false, stnWait = 0;
function cellsIn() { // 8 by 6 degree blocks, nearest the middle first
  const v = viewBox(), out = []; for (let x = Math.floor(v.w / 8); x <= Math.floor(v.e / 8); x++) for (let y = Math.floor(v.s / 6); y <= Math.floor(v.n / 6); y++) if (x >= -23 && x <= -8 && y >= 2 && y <= 11) out.push([x, y]);
  const cx = lonOf(V.x) / 8 - .5, cy = latOf(V.y) / 6 - .5; return out.sort((a, b) => Math.hypot(a[0] - cx, a[1] - cy) - Math.hypot(b[0] - cx, b[1] - cy)).slice(0, 9);
}
async function loadStations() { // one request at a time: Synoptic plans can limit simultaneous requests
  if (!S.stn || document.hidden || V.z < 5 || Date.now() < stnWait) return;
  if (stnBusy) { stnAgain = true; return; } stnBusy = true;
  try {
    for (const [x, y] of cellsIn()) {
      const id = x + '_' + y, had = stnCells.get(id); if (had && Date.now() - had.t < 4.5 * MIN) continue;
      const r = await fetch('api/stations?c=' + id), j = await r.json().catch(() => ({}));
      if (r.status === 503) { setErr('syn', 'Stations need the SYNOPTIC_TOKEN secret in Cloudflare.'); stnWait = Date.now() + MIN; break; }
      if (!r.ok) { setErr('syn', 'Stations: ' + (j.error || 'error ' + r.status)); stnWait = Date.now() + 30000; break; }
      const val = (o, n) => { const e = o[n + '_value_1'] ?? o[n + '_value_1d']; return e && Number.isFinite(+e.value) && e.value !== null ? +e.value : null; };
      stnCells.set(id, { t: Date.now(), list: (j.STATION || []).map(s => {
        const o = s.OBSERVATIONS || {}, w = o.wind_speed_value_1 || o.air_temp_value_1;
        return { id: s.STID, name: s.NAME, net: +s.MNET_ID, x: mx(+s.LONGITUDE), y: my(+s.LATITUDE), T: val(o, 'air_temp'), D: val(o, 'dew_point_temperature'), ws: val(o, 'wind_speed'), wd: val(o, 'wind_direction'), g: val(o, 'wind_gust'), p: val(o, 'sea_level_pressure'), alt: val(o, 'altimeter'), at: w?.date_time };
      }).filter(s => s.T !== null || s.ws !== null) });
      for (const [k, c] of stnCells) if (Date.now() - c.t > 15 * MIN) stnCells.delete(k);
      // Airports first, then whichever sites report the most.
      const q_ = s => (s.net === 1 ? 10 : 0) + (s.T !== null) * 2 + (s.D !== null) * 2 + (s.ws !== null) * 2 + (s.p !== null);
      stations = [...new Map([...stnCells.values()].flatMap(c => c.list).map(s => [s.id, s])).values()].sort((a, b) => q_(b) - q_(a) || (a.id < b.id ? -1 : 1)); thinCache = {}; setErr('syn'); changed();
    }
  } catch (e) { setErr('syn', 'Stations unavailable (' + e.message + ')'); }
  stnBusy = false; if (stnAgain) { stnAgain = false; settle(); }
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
const clock = (t, z) => new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', second: '2-digit', hour12: !z, timeZone: z ? 'UTC' : undefined, timeZoneName: z ? undefined : 'short' }).format(t);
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
  $('site').textContent = S.site; $('city').textContent = SITES[S.site][0];
  $('prod').textContent = P.name + (c && !fl ? ` · ${c.s.elev.toFixed(1)}°` : '');
  const w = $('when');
  if (S.stale) w.textContent = listed[S.site].empty ? 'No scans from this radar in the last 80 minutes' : c ? `Loading; still showing ${c.s.site}` : 'Loading…';
  else { const age = Math.round((Date.now() - c.s.t) / MIN); w.innerHTML = `<b>${clock(c.s.t)}</b> · ${clock(c.s.t, 1)}Z<br>${age} min ago${c.s.vcp ? ' · VCP ' + c.s.vcp : ''}${c.s.iso ? ` · −20 °C at ${(c.s.iso.h * 3.28084 / 1000).toFixed(1)} kft` : ''}${(S.prod === 'VEL' && c.s.nyq) ? (c.s.unfolded && S.unfold ? ' · unfolded' : ` · folds at ±${Math.round(c.s.nyq * KT)} kt`) : ''}`; }
  $('lock').classList.toggle('on', S.lock); $('lock').firstChild.textContent = S.lock ? `Locked on ${S.site}` : 'Following map center';
  document.querySelectorAll('#pad button').forEach(b => b.classList.toggle('on', b.dataset.p === S.prod));
  if (isTerm(S.site) && !hideRadar()) { $('city').textContent = 'Terminal radar · ' + SITES[S.site][0]; if (!TCODES[S.prod]) w.textContent = 'Terminal radars only send reflectivity (1) and velocity (2).'; }
  const g = S.grid && GRIDS[S.grid]; let main = S.prod, extra = null, third = null;
  if (ptOn()) { main = 'PT'; $('site').textContent = V.z < 6 ? 'National view' : 'Radars off'; $('city').textContent = V.z < 6 ? 'Zoom in or click a radar to load it' : 'Press F1 to bring them back'; $('prod').textContent = 'Precipitation type'; w.textContent = 'NOAA MRMS, latest available'; }
  else if (g && !radarOn()) { main = S.grid; if (S.q) extra = S.f; const q = S.q && rain[S.q]; $('site').textContent = S.q && S.f ? 'Rain + guidance' : g.ffg ? 'Flood guidance' : 'Rainfall'; $('city').textContent = 'F1 adds the radar on top'; $('prod').textContent = g.name; w.innerHTML = g.ffg ? 'Rain needed to start flash flooding,<br>from the River Forecast Centers' : q ? `<b>${clock(q.t)}</b> · ${clock(q.t, 1)}Z<br>${Math.round((Date.now() - q.t) / MIN)} min ago · MRMS, radar only` : 'Loading…'; }
  else if (!radarOn()) { main = null; $('site').textContent = 'Radars off'; $('city').textContent = 'Press F1 to bring them back'; $('prod').textContent = ''; w.textContent = ''; }
  else if (g) { extra = S.grid; if (S.q) third = S.f; }
  const ids = [main, extra, third, S.mesh && 'mesh', S.rot && 'rot'].filter(Boolean), key = ids.join('/') + S.bare + V.w + 'x' + V.h;
  if (legendFor !== key) { legendFor = key; const box = $('legend'), names = ids.length > 1 && (S.q && S.f || S.mesh || S.rot) || (!main && ids.length); box.style.display = ids.length ? '' : 'none';
    while (box.querySelectorAll('canvas').length < ids.length) { const e = document.createElement('canvas'); e.width = 560; e.height = 76; box.append(document.createElement('small'), e); }
    box.querySelectorAll('canvas').forEach((c, i) => { const id = ids[i]; c.style.display = id ? 'block' : 'none'; c.previousElementSibling.textContent = id && names ? id === 'PT' ? 'Precipitation type' : TRK[id]?.name || (GRIDS[id] ? (GRIDS[id].ffg ? 'Guidance, ' : 'Rainfall, ') + GRIDS[id].hours + ' hr' : PRODUCTS[id].name) : ''; if (id) legendOn(c, id); });
    const cs = getComputedStyle(box), small = cs.transform !== 'none', e = $('read').style, low = parseFloat(cs.bottom) || 34;
    if (small) { e.bottom = low + box.offsetHeight * .7 + 12 + 'px'; e.right = ''; $('opts').style.maxHeight = ''; }      // phones: above the color scale
    else { e.bottom = '34px'; e.right = ids.length ? box.offsetWidth + 22 + 'px' : '12px'; $('opts').style.maxHeight = V.h - (ids.length ? box.offsetHeight : 0) - 58 + 'px'; } }      // otherwise beside it, clear of the settings box
  status();
}
function status() {
  const n = running.size, mb = bytes / 1e6;
  const lt = ltgShown()?.t, q = S.ps && ps.shown(), more = (q ? `ProbSevere ${hm(q.t)}${q.storms.length ? '' : ', no storms at ' + PSMIN + '% or more'} · ` : '') + (S.lsr && !lsrs.length && !lsrBusy ? `No storm reports in ${LSRH} hours · ` : '');
  $('stat').innerHTML = `${more}${lt ? 'Lightning ' + hm(lt - 5 * MIN) + ' to ' + hm(lt) + ' · ' : ''}${n ? n + ' downloading · ' : ''}${mb < 10 ? mb.toFixed(1) : Math.round(mb)} MB received · ${have.size} sweeps stored · Map: <a href="https://www.usgs.gov/programs/national-geospatial-program/national-map">USGS</a> · Data: NOAA/NWS, NSF Unidata, Synoptic${S.lsr ? ', Iowa State' : ''}`;
}
const legendOn = (el, id) => id === 'PT' ? swatches(el, PTYPE.filter(p => p[0]).map(p => [p[0], `rgb(${p[2]})`])) : GRIDS[id]?.ffg ? swatches(el, FFG) : legend(el, TRK[id] || GRIDS[id] || PRODUCTS[id]);
function legend(el, P) {
  const c = el.getContext('2d'), [lo, hi] = P.range, W = 560; c.clearRect(0, 0, W, 76);
  for (let x = 0; x < W; x++) { c.fillStyle = `rgb(${colorAt(P, lo + (hi - lo) * x / W).map(Math.round)})`; c.fillRect(x, 0, 1, 34); }
  c.fillStyle = '#eef1f4'; c.font = '22px system-ui'; c.textBaseline = 'top';
  P.ticks.forEach((t, i) => { const x = (t - lo) / (hi - lo) * W; c.fillRect(Math.min(W - 2, x), 28, 2, 10); c.textAlign = x < 20 ? 'left' : x > W - 90 ? 'right' : 'center'; c.fillText(t + (i === P.ticks.length - 1 ? ' ' + P.unit : ''), Math.min(W, x), 44); });
}
function swatches(el, list) {
  const c = el.getContext('2d'), w = 560 / list.length; c.clearRect(0, 0, 560, 76); c.font = (list.length > 8 ? 20 : 17) + 'px system-ui'; c.textAlign = 'center'; c.textBaseline = 'top';
  list.forEach(([name, col], i) => { c.fillStyle = col; c.fillRect(i * w + 1, 0, w - 2, 34); c.fillStyle = '#eef1f4'; c.fillText(name + (list === FFG && i === list.length - 1 ? '″' : ''), (i + .5) * w, 44); });
}
/* Radar value under a point, with the same geometry as the shader: null off the data, 'fold' where range folded, else knots or inches */
const READ = { VEL: 'Velocity', DAA: 'DAA, 1 hr', DSTA: 'DSTA, storm total' };
function radarAt(lat, lon) {
  const c = S.cur; if (!c || !READ[c.prod] || hideRadar()) return null;
  const s = c.s, t = tex.get(c.k), { d, az } = polar([s.lat, s.lon], lat, lon), a = d / 8494667; if (!t) return null;
  const g = Math.floor((8494667 * Math.sin(a) / Math.cos(a + s.elev * R) - s.first) / s.gate + .5), row = t.az[Math.min(3599, Math.floor(az * 10))]; if (g < 0 || g >= s.ng || row === 65535) return null;
  const i = s.data[row * s.ng + g], v = valueOf(s, i); return Number.isFinite(v) ? v : i === 1 && c.prod === 'VEL' ? 'fold' : null;
}
const beamHt = (lat, lon) => { const s = S.cur.s, e = s.elev * R; return 8494667 * (Math.cos(e) / Math.cos(polar([s.lat, s.lon], lat, lon).d / 8494667 + e) - 1) * 3.28084; };      // feet above the radar
function readout() { // only the layers that need numbers
  if (S.meas) drawTool();
  const e = $('read'), hide = () => { e.style.display = 'none'; }; if (!S.mouse) return hide();
  const [x, y] = unpx(...S.mouse), lat = latOf(y), lon = lonOf(x), v = radarAt(lat, lon), row = (n, t) => `<tr><td>${n}</td><td>${t}</td></tr>`; let out = '';
  if (v !== null && S.cur.prod !== 'VEL') out += row(READ[S.cur.prod], v.toFixed(2) + ' in');
  else if (v !== null) { const k = Math.round(Math.abs(v)); out += row('Velocity', v === 'fold' ? 'range folded' : k + ' kt' + (k ? v < 0 ? ' inbound' : ' outbound' : '')); if (S.beam) out += row('Beam height', (Math.round(beamHt(lat, lon) / 100) * 100).toLocaleString('en-US') + ' ft above radar'); }
  if (S.grid) {
    const h = GRIDS[S.f || S.q].hours, f = ffgAt(lat, lon), w = S.q ? rainAt(S.q, lat, lon) : null;
    out += (S.q ? row(`Rain, ${GRIDS[S.q].hours} hr`, w === null ? '…' : w.toFixed(2) + ' in') : '') + row(`Guidance, ${h} hr`, !f ? '…' : f[h] ? f[h].toFixed(2) + ' in' : 'none');
  }
  const hail = trkAt('mesh', lat, lon), spin = trkAt('rot', lat, lon), o = psAt(...S.mouse), eta = S.meas && arrival(lat, lon);
  if (hail) out += row('Hail (MESH), 1 hr', hail.toFixed(2) + ' in'); if (spin) out += row('Rotation, 1 hr', (spin / 1000).toFixed(4) + ' /s');
  if (o) out += row('Any severe', o.sev + '%') + row('Severe hail chance', o.hail + '%') + row('Severe wind chance', o.wind + '%') + row('Tornado chance', o.tor + '%');
  if (eta) { const n = Math.round((eta.t - Date.now()) / MIN), w = Math.abs(eta.side); out += row('Arrival', `${hm(eta.t)}, ${n > 0 ? `in ${n} min` : n < 0 ? `${-n} min ago` : 'now'}`) + (w >= 1 ? row('Passes', `${Math.round(w)} mi to the ${COMPASS[Math.round(((motion().az + (eta.side > 0 ? -90 : 90)) % 360 + 360) % 360 / 45) * 2 % 16]}`) : ''); }
  if (!out) return hide(); e.innerHTML = `<table>${out}</table>`; e.style.display = '';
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
const setBare = v => { S.bare = v; store.set('bare', v ? '1' : '0'); document.body.classList.toggle('bare', v); $('oBare').checked = v; changed(); };       // hide everything but the map and its color scale
/* F7 turns both kinds of NWS alert off, then brings back whichever were showing */
let pick = [...store.get('pick', '11')].map(v => v === '1');
if (S.warn || S.watch) pick = [S.warn, S.watch];
function flipAlerts() {
  [S.warn, S.watch] = S.warn || S.watch ? [false, false] : pick; $('oWarn').checked = S.warn; $('oWatch').checked = S.watch;
  store.set('warn', S.warn ? '1' : '0'); store.set('watch', S.watch ? '1' : '0'); fillZones(); changed();
}
const flip = (k, id) => { S[k] = !S[k]; $(id).checked = S[k]; toggled(k); };
function toggled(k) { store.set(k, S[k] ? '1' : '0'); if (k === 'stn' && S.stn ) loadStations(); if (k === 'cwa') loadCwa(); if (k === 'mos') moved(); if (k === 'watch' || k === 'warn') { if (S.warn || S.watch) { pick = [S.warn, S.watch]; store.set('pick', pick.map(Number).join('')); } if (S[k]) fillZones(); } if (k === 'ltg') pollLtg(); if (k === 'ps') ps.poll(); if (k === 'lsr') loadLsr(); if (TRK[k]) S[k] ? loadTrk(k) : dropTrk(k); if (!S[k]) setErr(k); if (k === 'unfold') for (const t of [...tex.keys()]) if (t.includes('|VEL|')) dropTex(t); changed(); }
addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey || (e.shiftKey && /^F\d/.test(e.code)) || /^(text|password)$/.test(e.target.type) || e.target.tagName === 'SELECT') return;
  const m = e.code.match(/^(?:Numpad|Digit)(\d)$/), p = m && Object.keys(PRODUCTS).find(k => PRODUCTS[k].key === +m[1]);
  const act = p ? () => setProd(p) : { ArrowLeft: () => step(1), ArrowRight: () => step(-1), ArrowUp: () => tilt(1), ArrowDown: () => tilt(-1), NumpadAdd: () => tilt(1), NumpadSubtract: () => tilt(-1), Space: () => play(!S.playing), NumpadEnter: () => play(!S.playing), KeyL: () => setLock(!S.lock), NumpadDecimal: () => setLock(!S.lock), KeyO: () => flip('stn', 'oStn'), KeyW: () => flip('warn', 'oWarn'), KeyA: () => flip('watch', 'oWatch'), KeyC: () => flip('cnty', 'oCnty'), F1: () => setNex(!S.nex), F2: () => { flip('mos', 'oMos'); }, F3: () => setGrid('Q1'), F4: () => setGrid('Q3'), F5: () => setGrid('F1'), F6: () => setGrid('F3'), F7: flipAlerts, F8: () => flip('ltg', 'oLtg'), F9: () => setBare(!S.bare), KeyB: () => flip('cwa', 'oCwa'), KeyU: () => flip('unfold', 'oUnf'), KeyP: () => flip('ps', 'oPs'), KeyM: () => flip('mesh', 'oMesh'), KeyR: () => flip('rot', 'oRot'), KeyS: () => flip('lsr', 'oLsr'), KeyD: () => setMeas(!S.meas), Escape: () => { if (S.meas && $('pop').style.display !== 'block') M.a ? (M.a = M.b = null, measText(), drawTool()) : setMeas(false); closePop(); } }[e.code];
  if (act) { e.preventDefault(); if (document.activeElement?.tagName === 'BUTTON') document.activeElement.blur(); act(); }
});
const O = $('ov'), fingers = new Map(); let drag = null;
const zoomAt = (cx, cy, dz) => { const [x, y] = unpx(cx, cy); V.z = Math.max(MINZ, Math.min(14, V.z + dz)); const [a, b] = unpx(cx, cy); V.x += x - a; V.y += y - b; };
const grip = () => { const f = [...fingers.values()], n = f.length; return { x: f.reduce((a, p) => a + p[0], 0) / n, y: f.reduce((a, p) => a + p[1], 0) / n, d: n > 1 ? Math.hypot(f[0][0] - f[1][0], f[0][1] - f[1][1]) : 0 }; };
O.addEventListener('pointerdown', e => { if (e.button) return; fingers.set(e.pointerId, [e.clientX, e.clientY]); drag = { ...grip(), moved: drag ? 99 : 0 }; O.setPointerCapture(e.pointerId); O.classList.add('drag'); });
O.addEventListener('pointermove', e => {
  S.mouse = [e.clientX, e.clientY];
  if (!drag || !fingers.has(e.pointerId)) { readout(); return; }
  fingers.set(e.pointerId, [e.clientX, e.clientY]);
  const g = grip(), dx = g.x - drag.x, dy = g.y - drag.y;
  V.x -= dx / scale(); V.y -= dy / scale(); if (g.d && drag.d) zoomAt(g.x, g.y, Math.log2(g.d / drag.d));
  drag = { ...g, moved: drag.moved + Math.abs(dx) + Math.abs(dy) }; if (drag.moved > 4) closePop(); pan();
});
function lift(e, tap) { if (!fingers.delete(e.pointerId)) return; const d = drag; if (fingers.size) { drag = { ...grip(), moved: 99 }; return; } drag = null; O.classList.remove('drag'); if (tap && d.moved < 5) { S.mouse = [e.clientX, e.clientY]; click(e.clientX, e.clientY); readout(); } }
O.addEventListener('pointerup', e => lift(e, true)); O.addEventListener('pointercancel', e => lift(e, false));
O.addEventListener('pointerleave', e => { if (e.pointerType === 'touch') return; S.mouse = null; readout(); });
O.addEventListener('wheel', e => { e.preventDefault(); zoomAt(e.clientX, e.clientY, -Math.max(-60, Math.min(60, e.deltaY * (e.deltaMode ? 30 : 1))) / 240); pan(); }, { passive: false });
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
/* Recent reports for one station: raw METARs, then a row for every observation */
const WX = /^(?:\+|-|VC)?(?:MI|PR|BC|DR|BL|SH|TS|FZ)?(?:DZ|RA|SN|SG|IC|PL|GR|GS|UP|BR|FG|FU|VA|DU|SA|HZ|PY|PO|SQ|FC|SS|DS){0,3}$/, wxOf = raw => String(raw || '').split(/\sRMK\b/)[0].split(/\s+/).slice(2).filter(g => g.length > 1 && WX.test(g)).join(' ');
let histFor = '';
async function history(st) {
  histFor = st.id; const box = document.createElement('div'); box.className = 'hist'; box.innerHTML = '<div class="dim">Loading recent reports…</div>'; $('pop').append(box); fitPop();
  let j; try { const r = await fetch('api/history?id=' + encodeURIComponent(st.id)); j = await r.json(); if (!r.ok) throw new Error(j.error || 'error ' + r.status); } catch (e) { if (histFor === st.id) box.innerHTML = `<div class="dim">Recent reports unavailable: ${esc(e.message)}</div>`; return; }
  if (histFor !== st.id || !box.isConnected) return;
  const o = j.obs || {}, col = n => o[n + '_set_1'] || o[n + '_set_1d'] || [], T = o.date_time || [], c = Object.fromEntries(['metar', 'weather_condition', 'weather_cond_code', 'visibility', 'air_temp', 'dew_point_temperature', 'wind_speed', 'wind_direction', 'wind_gust'].map(n => [n, col(n)]));
  const metars = (j.metars?.length ? j.metars : c.metar.filter(Boolean).reverse()).slice(0, 12), n = v => Number.isFinite(v) ? Math.round(v) : '';
  const hm = t => new Date(t).toISOString().slice(11, 16), airport = metars.length > 0 || c.visibility.some(v => v !== null);
  const rows = T.map((t, i) => { const m = c.metar[i], wx = m ? wxOf(m) : ''; return `<tr${wx || c.weather_condition[i] ? ' class="wx"' : ''}><td>${hm(t)}Z</td>${airport ? `<td><b>${esc(wx || c.weather_condition[i] || (c.weather_cond_code[i] ?? ''))}</b></td><td>${c.visibility[i] == null ? '' : c.visibility[i] < 0 ? '&lt;' + -c.visibility[i] : +(+c.visibility[i]).toFixed(2)}</td>` : ''}<td>${n(c.air_temp[i])}/${n(c.dew_point_temperature[i])}</td><td>${c.wind_speed[i] == null ? '' : `${c.wind_speed[i] < 1 ? 'calm' : pad(n(c.wind_direction[i]), 3) + '° ' + n(c.wind_speed[i])}${c.wind_gust[i] ? ' G' + n(c.wind_gust[i]) : ''}`}</td></tr>`; }).reverse().slice(0, 40);
  const mark = m => esc(m).split(/(\s+)/).map((g, i) => i > 3 && g.length > 1 && WX.test(g) ? `<b>${g}</b>` : g).join('').replace(/ RMK.*/, '<span class="dim">$&</span>');
  box.innerHTML = (metars.length ? `<h4>METARs, last 3 hours</h4>${metars.map(m => `<div class="raw">${mark(m)}</div>`).join('')}` : '') + (rows.length ? `<h4>All observations, last 2 hours</h4><table><tr><th>Time</th>${airport ? '<th>Weather</th><th>Vis mi</th>' : ''}<th>T/Td °F</th><th>Wind kt</th></tr>${rows.join('')}</table>` : '') + (j.note ? `<div class="dim">${esc(j.note)}</div>` : '') || '<div class="dim">No recent reports from this station.</div>';
  fitPop();
}
const fitPop = () => { const p = $('pop'); p.style.left = Math.max(8, Math.min(p.offsetLeft, V.w - p.offsetWidth - 12)) + 'px'; p.style.top = Math.max(8, Math.min(p.offsetTop, V.h - p.offsetHeight - 12)) + 'px'; };
function closePop() { $('pop').style.display = 'none'; }
function pop(x, y, html) { const p = $('pop'); p.innerHTML = '<button aria-label="Close">×</button>' + html; p.firstChild.onclick = closePop; p.style.display = 'block'; p.style.left = Math.max(8, Math.min(x + 12, V.w - p.offsetWidth - 12)) + 'px'; p.style.top = Math.max(8, Math.min(y + 12, V.h - p.offsetHeight - 12)) + 'px'; }
function toggleTerm(s) {
  S.lock = false; if (S.site === s) { setSite(NEXRAD.reduce((a, b) => polar(a, SITES[s][1], SITES[s][2]).d < polar(b, SITES[s][1], SITES[s][2]).d ? a : b)); moved(); return; }
  if (S.grid) { S.q = S.f = null; S.nex = S.nexWas; }
  if (!TCODES[S.prod]) S.prod = 'REF';
  if (polar(s, latOf(V.y), lonOf(V.x)).d > TERM_KM * 600) { V.x = mx(SITES[s][2]); V.y = my(SITES[s][1]); }
  V.z = Math.max(V.z, 8.6); setSite(s); syncLayers(); moved();
}
function click(x, y) {
  if (S.meas) { measClick(x, y); return; }
  if (S.lsr) { const o = lsrs.map(o => [o, Math.hypot(...px(o.x, o.y).map((v, i) => v - [x, y][i]))]).filter(q => q[1] < 13).sort((a, b) => a[1] - b[1]); if (o.length) { pop(x, y, o.slice(0, 6).map(([o]) => `<h3 style="color:${o.col}">${esc(o.type)}${o.mag !== null ? ` ${o.mag} ${esc(o.unit || '')}` : ''}</h3><div class="dim">${clock(o.t)}, ${Math.round((Date.now() - o.t) / MIN)} min ago</div><p>${esc(o.place)}${o.src ? '\nSource: ' + esc(o.src) : ''}${o.note ? '\n' + esc(o.note) : ''}</p>`).join('')); return; } }
  if (V.z >= 6.6) for (const s of TERMS) { const [a, b] = px(mx(SITES[s][2]), my(SITES[s][1])); if (Math.abs(a - x) < 20 && Math.abs(b - y) < 10) { toggleTerm(s); return; } }
  for (const s of S.nex || !S.grid ? NEXRAD : []) { const [a, b] = px(mx(SITES[s][2]), my(SITES[s][1])); if (Math.abs(a - x) < 22 && Math.abs(b - y) < 11) { if (V.z < 6) { V.x = mx(SITES[s][2]); V.y = my(SITES[s][1]); V.z = 7.5; S.lock = false; } else S.lock = true; if (!S.nex) { S.nex = S.nexWas = true; syncLayers(); } setSite(s); moved(); return; } }
  if (S.stn) { const o = thin().map(o => [o, Math.hypot(...px(o.x, o.y).map((v, i) => v - [x, y][i]))]).sort((a, b) => a[1] - b[1])[0]; if (o && o[1] < 14) { const s = o[0], f = (v, u) => v === null ? 'not reported' : Math.round(v) + u; pop(x, y, `<h3>${esc(s.name)} (${esc(s.id)})</h3><div class="dim">${s.at ? clock(new Date(s.at)) : ''}</div><p>Temperature ${f(s.T, ' °F')}\nDew point ${f(s.D, ' °F')}\nWind ${s.ws === null ? 'not reported' : Math.round(s.ws) + ' kt' + (s.wd !== null ? ' from ' + Math.round(s.wd) + '°' : '')}${s.g !== null ? `, gust ${Math.round(s.g)} kt` : ''}\nSea-level pressure ${s.p === null ? 'not reported' : s.p.toFixed(1) + ' mb'}</p>`); history(s); return; } }
  pathView(ov); const hit = shown().filter(a => a.paths.some(p => ov.isPointInPath(p, x * V.d, y * V.d))).reverse(); ov.setTransform(V.d, 0, 0, V.d, 0, 0);
  const o = psAt(x, y), more = o ? `<h3 style="color:${psCol(o.top)}">ProbSevere: ${o.sev}% any severe</h3><div class="dim">Next 60 minutes</div><p>Hail ${o.hail}%, wind ${o.wind}%, tornado ${o.tor}%${o.lines.length ? '\n\n' + esc(o.lines.join('\n')) : ''}</p>` : '';
  hit.length || o ? pop(x, y, more + hit.map(a => `<h3 style="color:${a.col}">${esc(a.event)}</h3><div class="dim">Until ${clock(new Date(a.ends))}</div><p>${esc(a.desc)}</p>`).join('')) : closePop();
}
$('oNex').onchange = e => { setNex(e.target.checked); e.target.blur(); }; for (const g in GRIDS) $('o' + g).onchange = e => { setGrid(g); e.target.blur(); };
for (const e of document.querySelectorAll('#oBody details')) { // sections stay as you left them
  e.open = store.get(e.id, '0') === '1'; e.ontoggle = () => store.set(e.id, e.open ? '1' : '0'); e.firstElementChild.onclick = v => { if (v.detail) v.currentTarget.blur(); };
}
$('oTog').onclick = () => $('opts').classList.toggle('open');
$('lock').onclick = () => setLock(!S.lock); $('play').onclick = $('tPlay').onclick = () => play(!S.playing);
$('tDown').onclick = () => tilt(-1); $('tUp').onclick = () => tilt(1); $('tBack').onclick = () => step(1); $('tFwd').onclick = () => step(-1);
$('oBare').onchange = e => { e.target.blur(); setBare(e.target.checked); }; $('back').onclick = () => setBare(false); setBare(store.get('bare', '0') === '1');
for (const [id, k] of [['oStn', 'stn'], ['oWarn', 'warn'], ['oWatch', 'watch'], ['oLtg', 'ltg'], ['oPs', 'ps'], ['oMesh', 'mesh'], ['oRot', 'rot'], ['oLsr', 'lsr'], ['oBeam', 'beam'], ['oCnty', 'cnty'], ['oCwa', 'cwa'], ['oMos', 'mos'], ['oUnf', 'unfold']]) { $(id).checked = S[k]; $(id).onchange = e => { S[k] = e.target.checked; toggled(k); e.target.blur(); }; }
for (const [id, k] of [['oPre', 'pre'], ['oMem', 'mem'], ['oOp', 'op']]) { $(id).value = S[k]; $(id).oninput = e => { S[k] = +e.target.value; store.set(k, S[k]); refreshLists(); changed(); }; }
$('oMeas').onchange = e => { e.target.blur(); setMeas(e.target.checked); }; $('mClose').onclick = () => setMeas(false); $('mClear').onclick = () => { M.a = M.b = null; measText(); drawTool(); };
function size() { V.w = innerWidth; V.h = innerHeight; V.d = Math.min(2, devicePixelRatio || 1); for (const i of ['base', 'mid', 'gl', 'ov']) { const e = $(i); e.width = Math.round((V.w + 2 * PAD) * V.d); e.height = Math.round((V.h + 2 * PAD) * V.d); e.style.cssText = `left:${-PAD}px;top:${-PAD}px;width:${V.w + 2 * PAD}px;height:${V.h + 2 * PAD}px`; } $('tool').width = Math.round(V.w * V.d); $('tool').height = Math.round(V.h * V.d); changed(); }
addEventListener('resize', size); document.addEventListener('visibilitychange', () => { if (!document.hidden) { refreshLists(); loadAlerts(); loadStations(); } });

buildPanels(); size(); moved();
restore().then(() => { ready = true; refreshLists(); setInterval(refreshLists, 5000); });
loadAlerts(); setInterval(loadAlerts, 45000); loadStations(); setInterval(loadStations, MIN); setInterval(prune, 5 * MIN); setInterval(() => { if (S.q) loadRain(S.q); loadTrk('mesh'); loadTrk('rot'); }, MIN);
setInterval(changed, 20000); setTimeout(pollLtg, 1500); setInterval(pollLtg, 30000);
setTimeout(() => { ps.poll(); loadTrk('mesh'); loadTrk('rot'); loadLsr(); }, 2500); setInterval(ps.poll, 45000); setInterval(loadLsr, 2 * MIN);
window.SPR = { ltg, ps, trk, trkAt, TRK, M, motion, arrival, beamHt, get lsrs() { return lsrs; }, ltgShown, get alerts() { return alerts; }, shown, radarAt, ffgPic, drawn, PAD, wxOf, rain, rainAt, isTerm, hideRadar, ptOn, ffgMem, offices, isoFor, setSite, get rank() { return rank; }, get stations() { return stations; }, get alertStates() { return alertStates; }, S, V, vols, have, mem, running, frames, moved, live, get memBytes() { return memBytes; } };
