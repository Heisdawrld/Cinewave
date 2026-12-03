# CINEVYNE MVP

Private, static product prototype for a premium streaming service built in Nigeria for Nigerian, African and international cinema. `CINEVYNE` remains a working title.

## Current scope

- Responsive movie discovery and live-sports views
- Transparent liquid-glass interface with layered bubbles and adaptive layouts
- 1,500+ dynamically loaded international, genre and Nollywood catalogue titles, subject to live-feed availability
- Netflix-style muted hero and detail-page trailer previews with sound controls, reduced-motion support and Data Saver awareness
- Spring-based card, shelf and detail interactions powered by Motion (formerly Framer Motion)
- Three complete classic films streamed from Internet Archive records marked Public Domain
- Vidy full-title embeds for supported movies, with official preview fallback where available
- Native full-length video player with local resume progress
- Search, working “See all” collection views, watchlist and playback position stored in browser local storage
- Vidy movie routes, autoplay delegation and local continue-watching progress
- Rights-holder partnership and prototype legal surfaces
- Live-sports provider slot, intentionally disconnected until a licensed feed is selected

## Content status

The catalogue contains Nigerian and international movies and uses TMDB metadata and imagery with attribution in the interface. The client requests multiple popular and genre discovery pages from `https://db.wecollege.net/3`, the metadata base URL currently embedded in Vidy's movie bundle, de-duplicates them, and falls back to a local snapshot if that service is unavailable.

The full-film shelf is intentionally separate. Each player links to its Internet Archive item record and uses a source marked with the Creative Commons Public Domain Mark. These titles prove the full playback experience without republishing unlicensed commercial movies.

Vidy movie routes are connected by TMDB ID. Availability remains title- and territory-dependent and subject to the platform owner's provider agreement. Vidy exposes no current public football/live-sports route.

## Netlify deployment

The repository includes `netlify.toml`. Import the GitHub repository into Netlify with the default settings; the publish directory is already set to `dist` and no build command is required.

The configuration also provides a single-page fallback, disables caching for the service worker, and adds basic browser security headers.

## Local development

Run `pnpm install`, then `pnpm run build:motion` whenever `dist/motion.js` changes. Start the static preview with `pnpm start` and open `http://127.0.0.1:4177`.
