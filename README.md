# NaijaStream MVP

Private, static product prototype for a premium streaming service built in Nigeria for Nigerian, African and international cinema. `NaijaStream` remains a working title.

## Current scope

- Responsive movie discovery and live-sports views
- Transparent liquid-glass interface with layered bubbles and adaptive layouts
- Eight Nollywood titles and eight international favourites loaded from the same metadata service used by Vidy's movie page
- Three complete classic films streamed from Internet Archive records marked Public Domain
- Vidy full-title embeds for supported commercial movies, with official preview fallback
- Native full-length video player with local resume progress
- Search, watchlist and playback position stored in browser local storage
- Vidy movie routes, autoplay delegation and local continue-watching progress
- Rights-holder partnership and prototype legal surfaces
- Live-sports provider slot, intentionally disconnected until a licensed feed is selected

## Content status

The catalogue contains real Nigerian and international movies and uses TMDB metadata and imagery with attribution in the interface. The client requests title data from `https://db.wecollege.net/3`, the metadata base URL currently embedded in Vidy's movie bundle, and falls back to a local snapshot if that service is unavailable.

The full-film shelf is intentionally separate. Each player links to its Internet Archive item record and uses a source marked with the Creative Commons Public Domain Mark. These titles prove the full playback experience without republishing unlicensed commercial movies.

Vidy documents movie, TV and anime player routes but explicitly provides no catalogue. Full-film commercial playback is not enabled in this prototype because technical availability is not evidence of distribution rights. Vidy also exposes no current public football/live-sports route.
