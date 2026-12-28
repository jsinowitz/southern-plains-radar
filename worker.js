// Runs on Cloudflare. Serves ./public and answers two small data routes:
//   /api/stations?c=X_Y   surface observations from Synoptic for one 8 by 6 degree map block (the token stays here)
//   /api/history?id=STID  recent reports from one station: raw METARs and every Synoptic observation
//   /api/nws/...          NWS alerts, for browsers that cannot read them directly
const FIELDS = new URLSearchParams({ within: '45', status: 'active', units: 'temp|F,speed|kts,pres|mb', vars: 'air_temp,dew_point_temperature,wind_speed,wind_direction,wind_gust,sea_level_pressure,altimeter' });
const FRESH = 240, STALE = 1800;             // seconds: visitors share downloads; old data covers short outages
const HEAD = { 'User-Agent': 'nexrad-radar-page', Accept: 'application/json' };
const kept = new Map(); let made = null;

const json = (body, status = 200, age = 0) => new Response(typeof body === 'string' || body instanceof ArrayBuffer ? body : JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': age ? `public, max-age=${age}` : 'no-store' } });
const sleep = ms => new Promise(r => setTimeout(r, ms));

/* One Synoptic call. Returns { body } with data, or { status, message } with Synoptic's own explanation. */
async function ask(service, query, token) {
  let last;
  for (let i = 0; i < 3; i++) {
    let r; try { r = await fetch(`https://api.synopticdata.com/v2/stations/${service}?${query}&token=${encodeURIComponent(token)}`, { headers: HEAD }); }
    catch (e) { last = { status: 0, message: 'could not connect to Synoptic' }; continue; }
    const body = await r.arrayBuffer();
    if (r.ok && body.byteLength > 3000) return { body };
    const text = new TextDecoder().decode(body.slice(0, 3000)); let m = null; try { m = JSON.parse(text).SUMMARY; } catch { }
    if (r.ok && (m?.RESPONSE_CODE === 1 || /^No stations found/i.test(m?.RESPONSE_MESSAGE || ''))) return m.RESPONSE_CODE === 1 ? { body } : { body: new TextEncoder().encode('{"STATION":[]}').buffer };
    last = { status: r.ok ? m?.HTTP_STATUS_CODE || 200 : r.status, message: m?.RESPONSE_MESSAGE || text.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 200) || 'no explanation given' };
    if (last.status !== 429 && last.status < 500) break;
    await sleep(1200 * (i + 1));              // busy or briefly down: wait and try again
  }
  return last;
}

const secretOf = env => (env.SYNOPTIC_TOKEN || '').trim().replace(/^["']|["']$/g, '');
async function synoptic(env, service, query) {
  const secret = secretOf(env); let r = await ask(service, query, made || secret);
  if (!r.body && !made && r.status === 401) {
    // Synoptic issues an API key and a token, and they are easy to mix up. If this was the key, trade it for a token.
    const a = await fetch('https://api.synopticdata.com/v2/auth?apikey=' + encodeURIComponent(secret), { headers: HEAD }).then(q => q.json()).catch(() => null);
    if (a?.TOKEN) { made = a.TOKEN; r = await ask(service, query, made); }
  }
  if (r.status === 401) made = null;
  return r;
}

const past = new Map();
async function history(env, id) {
  if (!/^[A-Za-z0-9_-]{2,16}$/.test(id || '')) return json({ error: 'unknown station' }, 400);
  id = id.toUpperCase(); const old = past.get(id); if (old && Date.now() - old.t < 60000) return json(old.body, 200, 30);
  const q = new URLSearchParams({ stid: id, recent: '120', units: 'temp|F,speed|kts,pres|mb', vars: 'metar,weather_condition,weather_cond_code,visibility,air_temp,dew_point_temperature,wind_speed,wind_direction,wind_gust' });
  const [syn, awc] = await Promise.all([
    secretOf(env) ? synoptic(env, 'timeseries', q) : { status: 503, message: 'SYNOPTIC_TOKEN is not set' },
    /^[KPT][A-Z0-9]{3}$/.test(id) ? fetch(`https://aviationweather.gov/api/data/metar?ids=${id}&hours=3&format=json`, { headers: HEAD }).then(r => r.ok && r.status !== 204 ? r.json() : []).catch(() => []) : []]);
  let obs = null; if (syn.body) try { obs = JSON.parse(new TextDecoder().decode(syn.body)).STATION?.[0]?.OBSERVATIONS || null; } catch { }
  const metars = (Array.isArray(awc) ? awc : []).sort((a, b) => b.obsTime - a.obsTime).map(m => m.rawOb).filter(Boolean);
  const out = { metars, obs, note: syn.body ? undefined : `Synoptic history: "${syn.message}" (code ${syn.status})` };
  if (syn.body) { past.set(id, { t: Date.now(), body: JSON.stringify(out) }); if (past.size > 60) past.delete(past.keys().next().value); }
  return json(out);
}

async function stations(env, c) {
  const m = /^(-\d{1,2})_(\d{1,2})$/.exec(c || ''), x = m && +m[1], y = m && +m[2];
  if (!m || x < -23 || x > -8 || y < 2 || y > 11) return json({ error: 'unknown map block' }, 400);
  if (!secretOf(env)) return json({ error: 'SYNOPTIC_TOKEN is not set' }, 503);
  const old = kept.get(c), age = old ? (Date.now() - old.t) / 1000 : Infinity;
  if (age < FRESH) return json(old.body, 200, 60);
  const bbox = [x * 8, y * 6, x * 8 + 8, y * 6 + 6].join(',');
  const r = await synoptic(env, 'latest', `${FIELDS}&bbox=${bbox}`);
  if (r.body) { kept.set(c, { t: Date.now(), body: r.body }); if (kept.size > 12) kept.delete(kept.keys().next().value); return json(r.body, 200, 60); }
  if (age < STALE) return json(old.body, 200, 30);
  return json({ error: `Synoptic says "${r.message}" (code ${r.status})` }, 502);
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (!url.pathname.startsWith('/api/')) return env.ASSETS.fetch(req);
    if (req.method !== 'GET') return json({ error: 'GET only' }, 405);
    if (url.pathname === '/api/stations') return stations(env, url.searchParams.get('c') || '-12_5');
    if (url.pathname === '/api/history') return history(env, url.searchParams.get('id'));
    const m = url.pathname.match(/^\/api\/nws(\/alerts\/active|\/zones\/\w+\/\w+)$/);
    if (!m) return json({ error: 'not found' }, 404);
    const zone = m[1].startsWith('/zones'), ttl = zone ? 86400 : 30;
    const r = await fetch('https://api.weather.gov' + m[1] + (zone ? '' : url.search), { headers: { 'User-Agent': 'nexrad-radar-page', Accept: 'application/geo+json' }, cf: { cacheEverything: true, cacheTtlByStatus: { '200-299': ttl, '300-599': 0 } } });
    return new Response(r.body, { status: r.status, headers: { 'Content-Type': 'application/json', 'Cache-Control': r.ok ? `public, max-age=${ttl}` : 'no-store' } });
  },
};
