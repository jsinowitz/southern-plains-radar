# NEXRAD Radar

Level 2 radar website for the whole country (155 NWS radars). It opens over the NWS Tulsa area and loads the six radars nearest the middle of the map.
Radar data goes straight from NOAA's public storage to each visitor's browser, so there is no server to wake up.

## Put it online (all in a web browser)

1. **GitHub:** create a repository, choose *uploading an existing file*, and drag in everything inside this folder, including the `public` folder. Commit.
2. **Cloudflare:** in Workers & Pages, choose *Create application*, then *GitHub*, and pick the repository.
   Name it `southern-plains-radar` (it must match `wrangler.toml`), then *Save and Deploy*.
3. **Synoptic token:** open the new Worker, then *Settings*. Add a variable of type **Secret** named `SYNOPTIC_TOKEN`, paste the token, and *Deploy*.

Never put the token in a file in the repository. Later changes: edit files on GitHub, and Cloudflare redeploys the site.

## Keys

| Key | Action |
|---|---|
| 1 / 2 / 3 | Reflectivity / Velocity / Spectrum width (Level 2) |
| 6 / 0 | ZDR / CC (Level 2) |
| 7 | KDP (Level 3) |
| 4 | Strongest reflectivity above the -20 °C height, from every tilt of the Level 2 volume |
| 5 / 8 / 9 | DVIL / storm total / one-hour accumulation (Level 3) |
| Up, Down or numpad +, - | Tilt |
| Left, Right | Back or forward one scan |
| Space or numpad Enter | Loop |
| L or numpad . | Lock on this radar / follow the map |
| O, W, A, C, B | Stations, warnings, watches and advisories, counties, NWS office areas |
| U | Velocity unfolded / raw |
| F1 | NEXRAD radars on / off |
| F2 | National precipitation type |
| F3 / F4 | MRMS rainfall, last 1 / 3 hours (updates every 2 minutes) |
| F5 / F6 | Flash flood guidance, 1 / 3 hour. Drawn underneath rainfall when both are on |
| F7 | All NWS alerts off, then back to the ones you had showing |
| F8 | Cloud-to-ground lightning, last 5 minutes (a new map about every minute; loops show the lightning for each frame) |
| P | ProbSevere: each storm's chance of severe weather in the next hour (10% or more). Point at a storm for its numbers, click for details |
| M / R | Hail (MESH) and rotation tracks, highest value in the last hour |
| S | Local storm reports, last 6 hours. Click one for details |
| D | Distance and storm speed: click a feature, step to another frame, click it again, then point at a town for its arrival time. Esc starts over |
| F9 | Hide or show the panels (the color scale stays) |

Click a blue terminal radar label for that radar alone; pan away or click it again to return to NEXRAD.
The page uses F5, so reload with Ctrl+R.

Click a station for its recent METARs and observations.

## Files

- `public/`: the page (`index.html`, `app.js`) and the radar decoder (`decode.js`)
- `worker.js`: station and alert routes
- `wrangler.toml`: Cloudflare settings

Radars, colors, frame count (`FRAMES`) and tilts (`TILTS`) are at the top of `public/app.js`.
