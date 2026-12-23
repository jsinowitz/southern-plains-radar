// Runs on Cloudflare. Serves ./public and answers two small data routes:
//   /api/stations   surface observations from Synoptic (the token stays here, never in the page)
//   /api/nws/...    NWS alerts, for browsers that cannot read them directly
const STATIONS = 'https://api.synopticdata.com/v2/stations/latest?' + new URLSearchParams({
  bbox: '-104.2,31.3,-89.7,39.2', within: '45', status: 'active', units: 'temp|F,speed|kts,pres|mb',
  vars: 'air_temp,dew_point_temperature,wind_speed,wind_direction,wind_gust,sea_level_pressure,altimeter' });
const FRESH = 240; // seconds: visitors share one station download
let kept = null, made = null;

const json = (body, status = 200, age = 0) => new Response(body, { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': age ? `public, max-age=${age}` : 'no-store' } });

async function stations(env) {
  if (!env.SYNOPTIC_TOKEN) return json('{"error":"SYNOPTIC_TOKEN is not set"}', 503);
  if (kept && Date.now() - kept.t < FRESH * 1000) return json(kept.body, 200, 60);
  const secret = env.SYNOPTIC_TOKEN.trim(), ask = async token => { const r = await fetch(STATIONS + '&token=' + encodeURIComponent(token), { cf: { cacheEverything: true, cacheTtlByStatus: { '200-299': FRESH, '300-599': 0 } } }); return r.ok ? r.arrayBuffer() : null; };
  let body = await ask(made || secret);
  if (!made && (!body || body.byteLength < 3000)) {
    // Synoptic issues an API key and a token, and they are easy to mix up. If this was the key, trade it for a token.
    const a = await fetch('https://api.synopticdata.com/v2/auth?apikey=' + encodeURIComponent(secret)).then(r => r.json()).catch(() => null);
    if (a?.TOKEN) { made = a.TOKEN; body = await ask(made); }
  }
  if (!body) return json('{"error":"Synoptic did not answer"}', 502);
  if (body.byteLength < 3000) { made = null; return json(body); } // an error message rather than data, so do not keep it
  kept = { t: Date.now(), body };
  return json(body, 200, 60);
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (!url.pathname.startsWith('/api/')) return env.ASSETS.fetch(req);
    if (req.method !== 'GET') return json('{"error":"GET only"}', 405);
    if (url.pathname === '/api/stations') return stations(env);
    const m = url.pathname.match(/^\/api\/nws(\/alerts\/active|\/zones\/\w+\/\w+)$/);
    if (!m) return json('{"error":"not found"}', 404);
    const zone = m[1].startsWith('/zones'), ttl = zone ? 86400 : 30;
    const r = await fetch('https://api.weather.gov' + m[1] + (zone ? '' : url.search), { headers: { 'User-Agent': 'southern-plains-radar', Accept: 'application/geo+json' }, cf: { cacheEverything: true, cacheTtlByStatus: { '200-299': ttl, '300-599': 0 } } });
    return new Response(r.body, { status: r.status, headers: { 'Content-Type': 'application/json', 'Cache-Control': r.ok ? `public, max-age=${ttl}` : 'no-store' } });
  },
};
