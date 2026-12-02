# NaijaStream MVP

Private, static product prototype for a premium Nigerian film and live-entertainment streaming service. `NaijaStream` remains a working title because current brand research found active third-party use.

## Current scope

- Responsive movie discovery and live-sports views
- Transparent liquid-glass interface with layered bubbles and adaptive layouts
- Eight real Nollywood titles loaded from the same metadata service used by Vidy's movie page
- Official trailer playback through YouTube's privacy-enhanced embed
- Search and watchlist stored in browser local storage
- Vidy-compatible full-film adapter mapped but disabled pending distribution clearance
- Rights-holder partnership and prototype legal surfaces
- Live-sports provider slot, intentionally disconnected until a licensed feed is selected

## Content status

The catalogue contains real movies and uses TMDB metadata and imagery with attribution in the interface. The client requests title data from `https://db.wecollege.net/3`, the metadata base URL currently embedded in Vidy's movie bundle, and falls back to a verified local snapshot if that service is unavailable.

Vidy documents movie, TV and anime player routes but explicitly provides no catalogue. Full-film commercial playback is not enabled in this prototype because technical availability is not evidence of distribution rights. Vidy also exposes no current public football/live-sports route.
