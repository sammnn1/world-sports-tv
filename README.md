# World Sports TV — starter 0.1.0

A shared Stremio-protocol addon scaffold intended for Stremio and Nuvio.

## What this first version does
- Publishes a searchable directory of sports broadcasters by region.
- Shows each broadcaster's official website and access notes.
- Exposes a TV stream handler, but returns a playable stream only when an authorized direct URL is configured.

## Important
A broadcaster's website URL is not necessarily a playable stream URL. This project deliberately does not scrape pay-TV services or bundle unauthorized IPTV links. Availability and rights vary by country and competition.

## Run locally
1. Install Node.js 18+.
2. In this folder run `npm install`.
3. Run `npm start`.
4. Open `http://localhost:7000/manifest.json` to check the manifest.

A locally running server is not reachable by your phone/TV unless it is exposed through a secure HTTPS host.

## Install in Nuvio
After hosting this service at a public HTTPS address, add:
`https://YOUR-HOST/manifest.json`

Nuvio documentation: https://nuvio.tv/docs/addon-protocol

## Install in Stremio
After hosting, open the manifest URL in Stremio or use its add-on installation flow.

## Configure authorized streams
Copy `streams.local.example.json` to `streams.local.json`, then add direct HLS/DASH URLs only when you own them or have permission to redistribute them. Keep `streams.local.json` private; it is git-ignored.

## Next development steps
- Validate the exact live-TV catalog/EPG behavior on current Nuvio and Stremio versions.
- Add verified free-to-air broadcaster streams where the broadcaster explicitly publishes a direct playable feed.
- Add country, sport, language, and competition filters.
