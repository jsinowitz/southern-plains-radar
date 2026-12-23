# Southern Plains Radar

Level 2 radar website for Oklahoma, north Texas, the panhandles, southern Kansas, southern Missouri and western Arkansas.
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
| 5 / 8 / 9 | DVIL / storm total / one-hour accumulation (Level 3) |
| Up, Down or numpad +, - | Tilt |
| Left, Right | Back or forward one scan |
| Space or numpad Enter | Loop |
| L or numpad . | Lock on this radar / follow the map |
| O, W, A, C | Stations, warnings, watches and advisories, counties |

## Files

- `public/`: the page (`index.html`, `app.js`) and the radar decoder (`decode.js`)
- `worker.js`: station and alert routes
- `wrangler.toml`: Cloudflare settings

Radars, colors, frame count (`FRAMES`) and tilts (`TILTS`) are at the top of `public/app.js`.
