// Runs on Cloudflare. Serves ./public and answers two small data routes:
//   /api/stations?c=X_Y   surface observations from Synoptic for one 8 by 6 degree map block (the token stays here)
//   /api/nws/...          NWS alerts, for browsers that cannot read them directly
const FIELDS = new URLSearchParams({ within: '45', status: 'active', units: 'temp|F,speed|kts,pres|mb', vars: 'air_temp,dew_point_temperature,wind_speed,wind_direction,wind_gust,sea_level_pressure,altimeter' });
const FRESH = 240, STALE = 1800;             // seconds: visitors share downloads; old data covers short outages
const HEAD = { 'User-Agent': 'nexrad-radar-page', Accept: 'application/json' };
const kept = new Map(); let made = null;

const json = (body, status = 200, age = 0) => new Response(typeof body === 'string' || body instanceof ArrayBuffer ? body : JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': age ? `public, max-age=${age}` : 'no-store' } });
const sleep = ms => new Promise(r => setTimeout(r, ms));

/* One Synoptic call. Returns { body } with data, or { status, message } with Synoptic's own explanation. */
async function ask(bbox, token) {
  let last;
  for (let i = 0; i < 3; i++) {
    let r; try { r = await fetch(`https://api.synopticdata.com/v2/stations/latest?${FIELDS}&bbox=${bbox}&token=${encodeURIComponent(token)}`, { headers: HEAD }); }
    catch (e) { last = { status: 0, message: 'could not connect to Synoptic' }; continue; }
    const body = await r.arrayBuffer();
    if (r.ok && body.byteLength > 3000) return { body };
    const text = new TextDecoder().decode(body.slice(0, 3000)); let m = null; try { m = JSON.parse(text).SUMMARY; } catch { }
    if (r.ok && (m?.RESPONSE_CODE === 1 || /^No stations found/i.test(m?.RESPONSE_MESSAGE || ''))) return { body: new TextEncoder().encode('{"STATION":[]}').buffer };
    last = { status: r.ok ? m?.HTTP_STATUS_CODE || 200 : r.status, message: m?.RESPONSE_MESSAGE || text.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 200) || 'no explanation given' };
    if (last.status !== 429 && last.status < 500) break;
    await sleep(1200 * (i + 1));              // busy or briefly down: wait and try again
  }
  return last;
}

async function stations(env, c) {
  const m = /^(-\d{1,2})_(\d{1,2})$/.exec(c || ''), x = m && +m[1], y = m && +m[2];
  if (!m || x < -23 || x > -8 || y < 2 || y > 11) return json({ error: 'unknown map block' }, 400);
  const secret = (env.SYNOPTIC_TOKEN || '').trim().replace(/^["']|["']$/g, ''); if (!secret) return json({ error: 'SYNOPTIC_TOKEN is not set' }, 503);
  const old = kept.get(c), age = old ? (Date.now() - old.t) / 1000 : Infinity;
  if (age < FRESH) return json(old.body, 200, 60);
  const bbox = [x * 8, y * 6, x * 8 + 8, y * 6 + 6].join(',');
  let r = await ask(bbox, made || secret);
  if (!r.body && !made && r.status === 401) {
    // Synoptic issues an API key and a token, and they are easy to mix up. If this was the key, trade it for a token.
    const a = await fetch('https://api.synopticdata.com/v2/auth?apikey=' + encodeURIComponent(secret), { headers: HEAD }).then(q => q.json()).catch(() => null);
    if (a?.TOKEN) { made = a.TOKEN; r = await ask(bbox, made); }
  }
  if (r.body) { kept.set(c, { t: Date.now(), body: r.body }); if (kept.size > 12) kept.delete(kept.keys().next().value); return json(r.body, 200, 60); }
  if (r.status === 401) made = null;
  if (age < STALE) return json(old.body, 200, 30);
  return json({ error: `Synoptic says "${r.message}" (code ${r.status})` }, 502);
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (!url.pathname.startsWith('/api/')) return env.ASSETS.fetch(req);
    if (req.method !== 'GET') return json({ error: 'GET only' }, 405);
    if (url.pathname === '/api/stations') return stations(env, url.searchParams.get('c') || '-12_5');
    const m = url.pathname.match(/^\/api\/nws(\/alerts\/active|\/zones\/\w+\/\w+)$/);
    if (!m) return json({ error: 'not found' }, 404);
    const zone = m[1].startsWith('/zones'), ttl = zone ? 86400 : 30;
    const r = await fetch('https://api.weather.gov' + m[1] + (zone ? '' : url.search), { headers: { 'User-Agent': 'nexrad-radar-page', Accept: 'application/geo+json' }, cf: { cacheEverything: true, cacheTtlByStatus: { '200-299': ttl, '300-599': 0 } } });
    return new Response(r.body, { status: r.status, headers: { 'Content-Type': 'application/json', 'Cache-Control': r.ok ? `public, max-age=${ttl}` : 'no-store' } });
  },
};
