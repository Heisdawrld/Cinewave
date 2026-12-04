const API = "https://db.wecollege.net/3",
  IMG = "https://image.tmdb.org/t/p",
  VIDY = "https://www.vidy.st";
let accountActive = false;
function readStoredArray(key) {
  try { const value=JSON.parse(localStorage.getItem(key)||'[]'); return Array.isArray(value)?value:[]; } catch { return []; }
}
const make = (
  id,
  region,
  trailer,
  title,
  year,
  runtime,
  rating,
  poster,
  backdrop,
  genres,
  overview,
) => ({
  id,
  region,
  trailer,
  title,
  year,
  runtime,
  rating,
  poster_path: poster,
  backdrop_path: backdrop,
  genres,
  overview,
});
const nigerianSeeds = [
  make(
    1206988,
    "Nigeria",
    "pEUZVfeCU94",
    "A Tribe Called Judah",
    2023,
    134,
    9.1,
    "/9aMG2ftIFqFAN69FdjovKJY0hsd.jpg",
    "/jX7Mb37fa7JhB9c3acL1evERNwW.jpg",
    ["Comedy", "Crime"],
    "With the help of their mother, the Judah boys plan to rob a small mall. But when they arrive, they're met by real armed robbers.",
  ),
  make(
    1172009,
    "Nigeria",
    "E_f5GAMFfTM",
    "The Black Book",
    2023,
    124,
    6.7,
    "/kn28W24slBLyGr8ZIZnxNE5YZrY.jpg",
    "/9WxqnP9c29wXd03sALSpxpTx8fk.jpg",
    ["Action", "Mystery", "Thriller"],
    "A grieving deacon fights a crooked police gang to clear his wrongly accused son.",
  ),
  make(
    1023994,
    "Nigeria",
    "rXIKrHPaB-o",
    "Aníkúlápó",
    2022,
    142,
    7.1,
    "/xb30hkUpBm23stnVgDJGYGsC0R0.jpg",
    "/gCojEROJs4JUVCCMA4fDFGc8OFc.jpg",
    ["Drama", "Fantasy"],
    "An eager traveler encounters a mystical bird with the power to give him another life.",
  ),
  make(
    1104040,
    "Nigeria",
    "TBLNplnMVzA",
    "Gangs of Lagos",
    2023,
    124,
    6.0,
    "/nGwFsB6EXUCr21wzPgtP5juZPSv.jpg",
    "/rPSJAElGxOTko1zK6uIlYnTMFxN.jpg",
    ["Crime", "Action"],
    "Friends navigate their destinies after growing up on the streets of Isale Eko, Lagos.",
  ),
  make(
    543774,
    "Nigeria",
    "v45GprEyM7U",
    "Lionheart",
    2018,
    95,
    6.1,
    "/ndS2uJ8Sum1qEU0fn5c8tdGAMDe.jpg",
    "/oQb0md9X1S48jwCkYhQzokKzH9z.jpg",
    ["Drama", "Comedy"],
    "To save her father's bus company, Adaeze must work alongside her unconventional uncle.",
  ),
  make(
    412196,
    "Nigeria",
    "zbnXd-zCD6I",
    "The Wedding Party",
    2016,
    110,
    5.3,
    "/qJpP0QJZE1Lcxswchana8opO9uW.jpg",
    "/dxknBvE4QZYZlJvV5OwvCpIzSkl.jpg",
    ["Comedy", "Romance"],
    "A lavish wedding escalates into pure Lagosian chaos.",
  ),
  make(
    570465,
    "Nigeria",
    "cF-FQLKaUCk",
    "King of Boys",
    2018,
    169,
    6.4,
    "/3nO3VboeVLVOwIHMkTRIwTrrKQP.jpg",
    "/8lUYBdpIo8ysI9UzVn8Zs1AwB5x.jpg",
    ["Drama", "Crime"],
    "A powerful businesswoman is drawn into a political struggle that threatens everything.",
  ),
  make(
    1163045,
    "Nigeria",
    "InNrl2-tl58",
    "Jagun Jagun",
    2023,
    134,
    6.7,
    "/uPZtE5DSo9VIX2N3NPtmTayhgP8.jpg",
    "/4Yon9Qmg3U4onL0OywXAHSkFTUG.jpg",
    ["Action", "Drama"],
    "A young man determined to become a warrior joins an elite army and faces a ruthless warlord.",
  ),
];
const globalSeeds = [
  make(
    693134,
    "International",
    "U2Qp5pL3ovA",
    "Dune: Part Two",
    2024,
    167,
    8.1,
    "/6izwz7rsy95ARzTR3poZ8H6c5pp.jpg",
    "/eZ239CUp1d6OryZEBPnO2n87gMG.jpg",
    ["Science Fiction", "Adventure"],
    "Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.",
  ),
  make(
    872585,
    "International",
    "qiuSBWVdgLI",
    "Oppenheimer",
    2023,
    181,
    8.0,
    "/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
    "/neeNHeXjMF5fXoCJRsOmkNGC7q.jpg",
    ["Drama", "History"],
    "The story of J. Robert Oppenheimer's role in the development of the atomic bomb.",
  ),
  make(
    414906,
    "International",
    "vc7_mH2PWHs",
    "The Batman",
    2022,
    177,
    7.7,
    "/74xTEgt7R36Fpooo50r9T25onhq.jpg",
    "/rvtdN5XkWAfGX6xDuPL6yYS2seK.jpg",
    ["Crime", "Mystery", "Thriller"],
    "Batman uncovers corruption in Gotham City while facing the Riddler.",
  ),
  make(
    545611,
    "International",
    "wxN1T1uxQ2g",
    "Everything Everywhere All at Once",
    2022,
    140,
    7.7,
    "/u68AjlvlutfEIcpmbYpKcdi09ut.jpg",
    "/fIwiFha3WPu5nHkBeMQ4GzEk0Hv.jpg",
    ["Action", "Adventure", "Science Fiction"],
    "An aging Chinese immigrant is swept into an adventure across the lives she could have led.",
  ),
  make(
    505642,
    "International",
    "_Z3QKkl1WyM",
    "Black Panther: Wakanda Forever",
    2022,
    162,
    7.0,
    "/sv1xJUazXeYqALzczSZ3O6nkH75.jpg",
    "/83H0C66AcvkwpG2738VCTHMY9uv.jpg",
    ["Action", "Adventure", "Science Fiction"],
    "Wakanda fights to protect its home from intervening world powers.",
  ),
  make(
    569094,
    "International",
    "yFrxzaBLDQM",
    "Spider-Man: Across the Spider-Verse",
    2023,
    140,
    8.3,
    "/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg",
    "/kVd3a9YeLGkoeR50jGEXM6EqseS.jpg",
    ["Animation", "Action", "Family"],
    "Miles Morales is catapulted across the Multiverse and must redefine what it means to be a hero.",
  ),
  make(
    724495,
    "International",
    "3RDaPV_rJ1Y",
    "The Woman King",
    2022,
    135,
    7.5,
    "/438QXt1E3WJWb3PqNniK0tAE5c1.jpg",
    "/dOtH7s8gIP6lt3WfeK4ws8udI3E.jpg",
    ["Action", "Drama", "History"],
    "The Agojie warriors of Dahomey prepare the next generation for battle.",
  ),
  make(
    802219,
    "International",
    "ajw425Kuvtw",
    "Bob Marley: One Love",
    2024,
    104,
    6.6,
    "/1lQftpEARVVB9op4TaYiIbactzG.jpg",
    "/lHPap2xBR7DgWLiu6RsfKESgzAi.jpg",
    ["Music", "History", "Drama"],
    "Bob Marley overcomes adversity to become the most famous reggae musician in the world.",
  ),
];
const pd = (
  id,
  title,
  year,
  runtime,
  rating,
  slug,
  file,
  genres,
  overview,
) => ({
  id,
  region: "World classic",
  title,
  year,
  runtime,
  rating,
  genres,
  overview,
  poster: `https://archive.org/services/img/${slug}`,
  backdrop: `https://archive.org/services/img/${slug}`,
  fullMovie: `https://archive.org/download/${slug}/${file}`,
  sourceUrl: `https://archive.org/details/${slug}`,
});
const classics = [
  pd(
    900001,
    "Nosferatu",
    1922,
    94,
    8.0,
    "nosferatu_202504",
    "Nosferatu.mp4",
    ["Horror", "Classic"],
    "F. W. Murnau’s landmark silent vampire film, presented as a complete feature.",
  ),
  pd(
    900002,
    "I Don't Want to Be a Man",
    1918,
    45,
    7.2,
    "i-dont-want-to-be-a-man-1918-by-ernst-lubitsch",
    "I.Don%27t.Want.To.Be.A.Man.1918.1080p.BluRay.x264.AAC-%5BYTS.MX%5D.mp4",
    ["Comedy", "Classic"],
    "Ernst Lubitsch’s playful silent comedy, presented here in full.",
  ),
  pd(
    900003,
    "Battling Butler",
    1926,
    77,
    7.1,
    "battling-butler-1926-by-buster-keaton",
    "Battling.Butler.1926.1080p.BluRay.x264-%5BYTS.AM%5D.mp4",
    ["Comedy", "Classic"],
    "Buster Keaton steps into the boxing ring in this complete silent comedy.",
  ),
];

const seeds = [...nigerianSeeds, ...globalSeeds],
  genreNames = {
    12: "Adventure",
    14: "Fantasy",
    16: "Animation",
    18: "Drama",
    27: "Horror",
    28: "Action",
    35: "Comedy",
    36: "History",
    37: "Western",
    53: "Thriller",
    80: "Crime",
    99: "Documentary",
    878: "Science Fiction",
    9648: "Mystery",
    10402: "Music",
    10749: "Romance",
    10751: "Family",
    10752: "War",
  },
  $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)],
  image = (p, size = "w500") => (p ? `${IMG}/${size}${p}` : ""),
  runtime = (m) =>
    `${Math.floor((Number(m) || 110) / 60)}h ${(Number(m) || 110) % 60}m`;
const saved = new Set(
  readStoredArray("naijastream-list").map(Number),
);
let catalogue = [...seeds.map(normalize), ...classics],
  activeMovie = catalogue.find((m) => m.id === 693134),
  streamMovie = null,
  deferredInstall = null,
  toastTimer,
  openCollection = [],
  heroPreviewTimer = null,
  detailPreviewToken = 0;
function trailerFrom(raw) {
  const videos = raw?.videos?.results || [];
  const youtube = videos.filter(
    (video) => video.site === "YouTube" && video.key,
  );
  return (
    youtube.find((video) => video.official && video.type === "Trailer")?.key ||
    youtube.find((video) => video.type === "Trailer")?.key ||
    youtube.find((video) => video.type === "Teaser")?.key ||
    youtube.find((video) => video.type === "Clip")?.key ||
    ""
  );
}
function normalize(raw) {
  const seed = seeds.find((x) => x.id === Number(raw.id)) || {},
    rawGenres = Array.isArray(raw.genres)
      ? raw.genres.map((g) => (typeof g === "string" ? g : g.name))
      : Array.isArray(raw.genre_ids)
        ? raw.genre_ids.map((id) => genreNames[id])
        : [];
  return {
    ...seed,
    ...raw,
    id: Number(raw.id),
    region: raw.region || seed.region || "International",
    title: raw.title || raw.original_title || seed.title || "Untitled",
    year:
      raw.year ||
      Number(String(raw.release_date || "").slice(0, 4)) ||
      seed.year ||
      "New",
    runtime: Number(raw.runtime || seed.runtime || 110),
    rating: Number(raw.rating || raw.vote_average || seed.rating || 0).toFixed(
      1,
    ),
    genres: rawGenres.filter(Boolean).length
      ? rawGenres.filter(Boolean)
      : seed.genres || ["Drama"],
    overview:
      raw.overview || seed.overview || "Discover this story on CINEVYNE.",
    poster: image(raw.poster_path || seed.poster_path),
    backdrop: image(
      raw.backdrop_path ||
        seed.backdrop_path ||
        raw.poster_path ||
        seed.poster_path,
      "original",
    ),
    trailer: raw.trailer || seed.trailer || trailerFrom(raw),
    vidyRoute: `${VIDY}/movie/${raw.id}?color=CFC9E7&autoplay=true`,
  };
}
const byId = (id) => catalogue.find((m) => m.id === Number(id));
function progressFor(m) {
  const seconds = Number(
    localStorage.getItem(
      `${m.fullMovie ? "naijastream-progress" : "naijastream-vidy"}-${m.id}`,
    ) || 0,
  );
  return seconds
    ? Math.min(94, Math.max(4, Math.round((seconds / (m.runtime * 60)) * 100)))
    : 0;
}
function cardImage(m, type) {
  if (type !== "landscape") return m.poster;
  // TMDB's `original` backdrops are needlessly large for a shelf card. Keep
  // the same artwork, but request the responsive w780 rendition instead.
  return m.backdrop ? m.backdrop.replace("/original/", "/w780/") : m.poster;
}
function card(m, type = "poster", index = 0) {
  const progress = progressFor(m);
  const priority = index < 5 ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"';
  const src = cardImage(m, type);
  const fallback = type === "landscape" && m.poster && m.poster !== src
    ? ` onerror="this.onerror=null;this.src='${m.poster}'"`
    : "";
  return `<article class="movie-card ${type === "landscape" ? "landscape-card" : "poster-card"}" tabindex="0" data-details="${m.id}" aria-label="${m.title}, ${m.year}"><div class="card-art"><img src="${src}" alt="${m.title}" ${priority} decoding="async"${fallback}><button class="card-save ${saved.has(m.id) ? "saved" : ""}" type="button" data-save="${m.id}" aria-label="${saved.has(m.id) ? "Remove from" : "Add to"} watchlist"><svg viewBox="0 0 24 24"><path d="M7 4.5h10v15l-5-3.2-5 3.2v-15Z"/></svg></button>${progress ? `<span class="progress-track"><i style="width:${progress}%"></i></span>` : ""}<div class="card-copy"><strong>${m.title}</strong><span>${m.year} · ${m.genres.slice(0, 2).join(" / ")}</span></div></div>${type === "poster" ? `<div class="card-copy"><strong>${m.title}</strong><span>${m.year} · ${m.genres.slice(0, 2).join(" / ")}</span></div>` : ""}</article>`;
}
function renderRow(id, items, type) {
  $(id).innerHTML = items.map((m, index) => card(m, type, index)).join("");
}
const hasGenre = (movie, ...genres) =>
  genres.some((genre) => movie.genres.includes(genre));
const tasteOptions = [
  "Action", "Comedy", "Drama", "Romance", "Animation", "Science Fiction",
  "Horror", "Family", "Documentary", "Crime",
];
let tastes = new Set(readStoredArray("cinevyne-tastes"));
addEventListener('account:data', event => {
  accountActive = Boolean(event.detail);
  saved.clear();
  (event.detail?.saved || readStoredArray('naijastream-list')).forEach(id=>saved.add(Number(id)));
  tastes = new Set(event.detail?.tastes || readStoredArray('cinevyne-tastes'));
  renderAll();
});
addEventListener('account:notice', event => toast(event.detail));
function personalizedMovies(fallback) {
  if (!tastes.size) return fallback;
  return [...catalogue]
    .filter((m) => m.region !== "World classic")
    .map((m) => ({
      movie: m,
      score: m.genres.reduce((total, genre) => total + (tastes.has(genre) ? 100 : 0), 0)
        + Number(m.rating || 0) * 2 + Math.log1p(Number(m.popularity || 0)),
    }))
    .sort((a, b) => b.score - a.score)
    .map(({ movie }) => movie);
}
function collections() {
  const international = catalogue.filter((m) => m.region === "International");
  const nollywood = catalogue.filter((m) => m.region === "Nigeria");
  const action = catalogue.filter((m) => hasGenre(m, "Action", "Thriller"));
  const comedy = catalogue.filter((m) => hasGenre(m, "Comedy", "Romance"));
  const family = catalogue.filter(
    (m) => hasGenre(m, "Family") && !hasGenre(m, "Horror", "Thriller"),
  );
  const animation = catalogue.filter((m) => hasGenre(m, "Animation"));
  const drama = catalogue.filter((m) => hasGenre(m, "Drama"));
  const scifi = catalogue.filter((m) =>
    hasGenre(m, "Science Fiction", "Fantasy"),
  );
  const recent = JSON.parse(localStorage.getItem("naijastream-recent") || "[]")
    .map(byId)
    .filter(Boolean);
  const trending = [...catalogue]
    .filter((m) => m.region !== "World classic")
    .sort(
      (a, b) =>
        Number(b.popularity || b.rating) - Number(a.popularity || a.rating),
    );
  return {
    continue: recent.length
      ? recent
      : [
          activeMovie,
          ...catalogue.filter((m) => m.id !== activeMovie.id).slice(0, 7),
        ],
    trending,
    forYou: personalizedMovies(trending),
    international,
    nollywood,
    action,
    comedy,
    family,
    animation,
    drama,
    scifi,
    full: classics,
    all: catalogue.filter((m) => m.region !== "World classic"),
  };
}
function renderAll() {
  const c = collections();
  renderRow("#continue-row", c.continue.slice(0, 8), "landscape");
  renderRow("#for-you-row", c.forYou.slice(0, 14), "poster");
  $("#for-you-copy").textContent = tastes.size
    ? `Chosen for your ${[...tastes].slice(0, 3).join(", ").toLowerCase()} tastes.`
    : "Popular picks now; tune your tastes for a more personal mix.";
  renderRow("#trending-row", c.trending.slice(0, 14), "poster");
  renderRow("#international-row", c.international.slice(0, 14), "landscape");
  renderRow("#nollywood-row", c.nollywood.slice(0, 14), "poster");
  renderRow("#action-row", c.action.slice(0, 14), "landscape");
  renderRow("#comedy-row", c.comedy.slice(0, 14), "poster");
  renderRow("#family-row", c.family.slice(0, 14), "landscape");
  renderRow("#animation-row", c.animation.slice(0, 14), "poster");
  renderRow("#drama-row", c.drama.slice(0, 14), "poster");
  renderRow("#scifi-row", c.scifi.slice(0, 14), "landscape");
  renderRow("#full-row", c.full, "landscape");
  setHero(activeMovie);
  dispatchEvent(new Event("cinevyne:refresh"));
}
const previewAllowed = () =>
  !matchMedia("(prefers-reduced-motion: reduce)").matches &&
  !navigator.connection?.saveData;
function youtubePreview(key) {
  const origin = encodeURIComponent(location.origin);
  return `https://www.youtube-nocookie.com/embed/${key}?autoplay=1&mute=1&controls=0&disablekb=1&fs=0&loop=1&playlist=${key}&playsinline=1&rel=0&modestbranding=1&enablejsapi=1&origin=${origin}`;
}
function youtubeCommand(frame, command) {
  frame.contentWindow?.postMessage(
    JSON.stringify({ event: "command", func: command, args: [] }),
    "*",
  );
}
function resetSound(button) {
  button.classList.add("muted");
  button.setAttribute("aria-label", "Turn preview sound on");
  button.title = "Turn preview sound on";
}
function stopPreview(kind) {
  const frame = $(`#${kind}-preview-frame`);
  const layer = $(`#${kind}-preview`);
  const button = $(`#${kind}-preview-sound`);
  if (kind === "hero") clearTimeout(heroPreviewTimer);
  if (frame) {
    frame.onload = null;
    frame.removeAttribute("src");
  }
  layer?.classList.remove("active");
  (kind === "hero" ? $("#hero") : $("#detail-view"))?.classList.remove(
    "previewing",
  );
  if (button) {
    button.hidden = true;
    resetSound(button);
  }
}
function showPreview(kind, key, delay = 0) {
  if (!previewAllowed() || !key) return;
  const frame = $(`#${kind}-preview-frame`);
  const layer = $(`#${kind}-preview`);
  const host = kind === "hero" ? $("#hero") : $("#detail-view");
  const button = $(`#${kind}-preview-sound`);
  const reveal = () => {
    const source = youtubePreview(key);
    const activate = () => {
      if (!frame.src || !frame.src.includes(`/embed/${key}`)) return;
      layer.classList.add("active");
      host.classList.add("previewing");
      button.hidden = false;
    };
    frame.onload = activate;
    frame.src = source;
  };
  if (kind === "hero") heroPreviewTimer = setTimeout(reveal, delay);
  else setTimeout(reveal, delay);
}
async function ensureTrailer(m) {
  if (m.trailer || m.previewChecked || m.region === "World classic")
    return m.trailer || "";
  m.previewChecked = true;
  try {
    const response = await fetch(
      `${API}/movie/${m.id}?append_to_response=videos`,
    );
    if (!response.ok) throw new Error();
    m.trailer = trailerFrom(await response.json());
  } catch {
    m.trailer = "";
  }
  return m.trailer;
}
async function startDetailPreview(m) {
  const token = ++detailPreviewToken;
  stopPreview("detail");
  const trailer = await ensureTrailer(m);
  if (
    token !== detailPreviewToken ||
    $("#detail-view").hidden ||
    activeMovie.id !== m.id ||
    $("#player-dialog").open
  )
    return;
  $("#detail-trailer").hidden = !trailer;
  showPreview("detail", trailer, 650);
}
function togglePreviewSound(kind) {
  const frame = $(`#${kind}-preview-frame`);
  const button = $(`#${kind}-preview-sound`);
  const muted = button.classList.toggle("muted");
  youtubeCommand(frame, muted ? "mute" : "unMute");
  const label = muted ? "Turn preview sound on" : "Mute preview";
  button.setAttribute("aria-label", label);
  button.title = label;
  window.cinevyneMotion?.pulse(button);
}
function setHero(m) {
  activeMovie = m;
  $("#hero").style.setProperty("--hero-image", `url("${m.backdrop}")`);
  $(".hero-image").style.backgroundImage = `url("${m.backdrop}")`;
  $("#hero-title").textContent = m.title;
  $("#hero-meta").innerHTML = [
    m.year,
    m.genres.slice(0, 2).join(" / "),
    runtime(m.runtime),
    "4K",
  ]
    .map((x) => `<span>${x}</span>`)
    .join("");
  $("#hero-description").textContent = m.overview;
  updateSaveButtons(m);
  stopPreview("hero");
  if ($("#detail-view").hidden && !$("#player-dialog").open)
    showPreview("hero", m.trailer, 1400);
}
function updateSaveButtons(m) {
  const on = saved.has(m.id);
  $("#hero-save").classList.toggle("saved", on);
  $("#hero-save span").textContent = on ? "In watchlist" : "Watchlist";
  if (!$("#detail-view").hidden && activeMovie.id === m.id) {
    $("#detail-save").classList.toggle("saved", on);
    $("#detail-save span").textContent = on ? "In watchlist" : "Watchlist";
  }
}
function details(m) {
  if (!m) return;
  stopPreview("hero");
  activeMovie = m;
  $("#detail-image").style.backgroundImage = `url("${m.backdrop}")`;
  $("#detail-title").textContent = m.title;
  $("#detail-meta").innerHTML = [
    m.year,
    m.genres.slice(0, 2).join(" / "),
    runtime(m.runtime),
    "4K HDR",
    "16+",
    `★ ${m.rating}`,
  ]
    .map((x) => `<span>${x}</span>`)
    .join("");
  $("#detail-tagline").textContent = m.overview.split(". ")[0] + ".";
  $("#detail-overview").textContent = m.overview;
  $("#detail-facts").innerHTML =
    `<span>Language</span><b>${String(m.original_language || "EN").toUpperCase()}</b><span>Subtitles</span><b>EN</b><span>Video</span><b>HD / 4K</b><span>Audio</span><b>Stereo</b><span>Rated</span><b>16+</b><span>Genre</span><b>${m.genres.slice(0, 2).join(" / ")}</b>`;
  $("#detail-play").dataset.play = m.id;
  $("#detail-trailer").dataset.trailer = m.id;
  $("#detail-trailer").hidden = !m.trailer;
  $("#detail-save").dataset.save = m.id;
  const similar = catalogue
    .filter((x) => x.id !== m.id && x.genres.some((g) => m.genres.includes(g)))
    .slice(0, 8);
  renderRow("#similar-row", similar, "landscape");
  updateSaveButtons(m);
  $("#detail-view").hidden = false;
  document.body.classList.add("modal-open");
  $("#detail-view").scrollTop = 0;
  history.replaceState(null, "", `#movie-${m.id}`);
  window.cinevyneMotion?.openDetail($("#detail-view"));
  startDetailPreview(m);
}
function closeDetails() {
  if ($("#detail-view").hidden) return;
  detailPreviewToken++;
  stopPreview("detail");
  $("#detail-view").hidden = true;
  document.body.classList.remove("modal-open");
  history.replaceState(null, "", "#home");
  showPreview("hero", activeMovie.trailer, 700);
}
function remember(m) {
  const ids = JSON.parse(localStorage.getItem("naijastream-recent") || "[]")
    .map(Number)
    .filter((id) => id !== m.id);
  localStorage.setItem(
    "naijastream-recent",
    JSON.stringify([m.id, ...ids].slice(0, 10)),
  );
}
function play(m, { trailer = false } = {}) {
  if (!m) return;
  stopPreview("hero");
  detailPreviewToken++;
  stopPreview("detail");
  streamMovie = m;
  remember(m);
  $("#player-title").textContent = m.title;
  $("#player-mode").textContent = trailer ? "OFFICIAL PREVIEW" : "NOW SHOWING";
  $("#player-dialog").dataset.trailer = String(trailer);
  $("#player-meta").textContent = [m.year, m.runtime ? `${m.runtime} min` : "", ...(m.genres || []).slice(0, 2)].filter(Boolean).join(" · ");
  $("#player-hint").textContent = "Use the player controls for sound, subtitles and picture quality.";
  $("#preview-fallback").hidden = !m.trailer || trailer;
  const frame = $("#stream-frame"),
    video = $("#native-player");
  if (trailer) {
    video.pause();
    video.hidden = true;
    frame.hidden = false;
    frame.src = `https://www.youtube-nocookie.com/embed/${m.trailer}?autoplay=1&rel=0&modestbranding=1`;
  } else if (m.fullMovie) {
    frame.src = "about:blank";
    frame.hidden = true;
    video.hidden = false;
    video.src = m.fullMovie;
    video.poster = m.backdrop;
    video.dataset.movie = m.id;
    video.onloadedmetadata = () => {
      const t = Number(
        localStorage.getItem(`naijastream-progress-${m.id}`) || 0,
      );
      if (t > 10 && t < video.duration - 20) video.currentTime = t;
    };
    video.play().catch(() => {});
  } else {
    video.pause();
    video.hidden = true;
    frame.hidden = false;
    const t = Math.floor(
      Number(localStorage.getItem(`naijastream-vidy-${m.id}`) || 0),
    );
    frame.src = `${m.vidyRoute}${t ? `&progress=${t}` : ""}`;
  }
  if (!$("#player-dialog").open) $("#player-dialog").showModal();
  document.body.classList.add("modal-open");
}
function closePlayer() {
  const video = $("#native-player");
  if (!video.hidden && video.dataset.movie)
    localStorage.setItem(
      `naijastream-progress-${video.dataset.movie}`,
      String(video.currentTime || 0),
    );
  video.pause();
  video.removeAttribute("src");
  video.load();
  $("#stream-frame").src = "about:blank";
  if ($("#player-dialog").open) $("#player-dialog").close();
  streamMovie = null;
  if ($("#detail-view").hidden) document.body.classList.remove("modal-open");
  renderAll();
  if (!$("#detail-view").hidden) startDetailPreview(activeMovie);
}
function toggle(m) {
  if (!m) return;
  if (saved.has(m.id)) {
    saved.delete(m.id);
    toast(`${m.title} removed from your watchlist`);
  } else {
    saved.add(m.id);
    toast(`${m.title} added to your watchlist`);
  }
  if (!accountActive) localStorage.setItem("naijastream-list", JSON.stringify([...saved]));
  window.cinevyneAccount?.saveMovie(m.id, saved.has(m.id));
  renderAll();
  updateSaveButtons(m);
}
function showSearch(items = null, label = "Search movies from every shelf.") {
  const list = items || [];
  $("#search-input").value = "";
  $("#search-summary").textContent = label;
  results(list);
  $("#search-dialog").showModal();
  document.body.classList.add("modal-open");
  if (!items) setTimeout(() => $("#search-input").focus(), 60);
}
function results(items) {
  $("#search-results").innerHTML = items
    .map(
      (m) =>
        `<button class="search-result" type="button" data-details="${m.id}"><img src="${m.poster}" alt=""><span><b>${m.title}</b><span>${m.region} · ${m.year}</span></span></button>`,
    )
    .join("");
  dispatchEvent(new Event("cinevyne:refresh"));
}
const norm = (v) =>
  String(v)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
function runSearch(q) {
  const t = norm(q.trim());
  if (!t) {
    $("#search-summary").textContent = "Search movies from every shelf.";
    results([]);
    return;
  }
  const found = catalogue.filter((m) =>
    norm([m.title, m.region, m.year, ...m.genres].join(" ")).includes(t),
  );
  $("#search-summary").textContent =
    `${found.length} result${found.length === 1 ? "" : "s"} for “${q.trim()}”`;
  results(found);
}
const collectionTitles = {
  continue: "Continue watching",
  trending: "Trending now",
  international: "International",
  nollywood: "Nollywood",
  action: "Action & thrillers",
  comedy: "Comedy & romance",
  family: "Family favourites",
  animation: "Animation",
  drama: "Drama",
  scifi: "Sci-fi & fantasy",
  full: "Full movies",
  all: "All movies",
};
function renderCollection(items) {
  $("#catalog-count").textContent =
    `${items.length} movie${items.length === 1 ? "" : "s"} available`;
  $("#catalog-grid").innerHTML = items.length
    ? items.map((m, index) => card(m, "poster", index)).join("")
    : '<p class="catalog-grid-empty">No movies match this search.</p>';
  dispatchEvent(new Event("cinevyne:refresh"));
}
function showCollection(key = "all") {
  openCollection = collections()[key] || collections().all;
  $("#catalog-title").textContent = collectionTitles[key] || "All movies";
  $("#catalog-search").value = "";
  renderCollection(openCollection);
  if (!$("#catalog-dialog").open) $("#catalog-dialog").showModal();
  document.body.classList.add("modal-open");
}
function filterCollection(q) {
  const t = norm(q.trim());
  renderCollection(
    t
      ? openCollection.filter((m) =>
          norm([m.title, m.year, m.region, ...m.genres].join(" ")).includes(t),
        )
      : openCollection,
  );
}
function closeDialog(d) {
  if (d.open) d.close();
  if ($("#detail-view").hidden && !$("#player-dialog").open)
    document.body.classList.remove("modal-open");
}
function toast(message) {
  const el = $("#toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
}
async function fetchMovies(path) {
  try {
    const r = await fetch(`${API}${path}`, {signal: AbortSignal.timeout(12000)});
    if (!r.ok) throw new Error();
    const data = await r.json();
    return (data.results || [])
      .filter((m) => m.id && m.poster_path && m.backdrop_path)
      .map(normalize);
  } catch {
    return [];
  }
}
async function hydrate() {
  const [live, ...firstPages] = await Promise.all([
    Promise.all(
      seeds.map(async (seed) => {
        try {
          const r = await fetch(
            `${API}/movie/${seed.id}?append_to_response=videos`, {signal: AbortSignal.timeout(12000)},
          );
          if (!r.ok) throw new Error();
          return normalize(await r.json());
        } catch {
          return normalize(seed);
        }
      }),
    ),
    ...Array.from({ length: 8 }, (_, index) =>
      fetchMovies(`/discover/movie?sort_by=popularity.desc&page=${index + 1}`),
    ),
  ]);
  const unique = new Map(
    [...live, ...firstPages.flat(), ...classics].map((m) => [m.id, m]),
  );
  catalogue = [...unique.values()];
  activeMovie = byId(693134) || catalogue[0];
  renderAll();
  toast(`${catalogue.length} movies ready — loading the full library`);
  const hash = location.hash.match(/^#movie-(\d+)$/);
  if (hash) details(byId(hash[1]));

  for (let start = 9; start <= 80; start += 6) {
    const pages = await Promise.all(
      Array.from({ length: Math.min(6, 81 - start) }, (_, index) =>
        fetchMovies(
          `/discover/movie?sort_by=popularity.desc&page=${start + index}`,
        ),
      ),
    );
    pages.flat().forEach((movie) => unique.set(movie.id, movie));
    classics.forEach((movie) => unique.set(movie.id, movie));
    catalogue = [...unique.values()];
    if ((start - 9) % 18 === 0) renderAll();
  }
  renderAll();
  toast(`${catalogue.length.toLocaleString()} movies ready to explore`);
  if (hash && $("#detail-view").hidden) details(byId(hash[1]));
}
const legal = {
  terms: `<p class="select-label">TERMS OF USE</p><h2>Simple, clear viewing terms</h2><p>CINEVYNE is a private product prototype. Content availability can change by title, territory and provider. Do not copy, redistribute, record or publicly exhibit streams unless you hold the necessary rights.</p><h3>Availability</h3><p>A title may be unavailable, delayed or replaced by an official trailer. Features and catalogue selections may change as the service develops.</p><h3>Notices</h3><p>Rights holders can submit a title, proof of authority and the requested action for prompt review.</p>`,
  privacy: `<p class="select-label">PRIVACY</p><h2>Your account and viewing</h2><p>When you create an account, Supabase stores your email and securely manages authentication. Your saved movies and genre preferences sync to your account. Guest preferences, recent titles and playback positions remain on this device. We do not collect payment details.</p><h3>Playback</h3><p>When you press play, the selected playback service receives the technical information needed to deliver the video.</p>`,
  rights: `<p class="select-label">RIGHTS</p><h2>Respect for creators</h2><p>Titles are presented through supported playback integrations or source records identified for full public viewing. Availability remains subject to applicable distribution rights and provider conditions.</p><h3>Request a review</h3><p>If you own or represent a work shown here, identify the title, your authority and the action requested. A production contact channel will be added before public launch.</p>`,
};

function openTastes() {
  $("#taste-chips").innerHTML = tasteOptions
    .map((genre) => `<button class="taste-chip${tastes.has(genre) ? " selected" : ""}" type="button" data-taste="${genre}" aria-pressed="${tastes.has(genre)}">${genre}</button>`)
    .join("");
  updateTasteStatus();
  $("#taste-dialog").showModal();
  document.body.classList.add("modal-open");
}
function updateTasteStatus() {
  $("#taste-status").textContent = tastes.size
    ? `${tastes.size} taste${tastes.size === 1 ? "" : "s"} selected.`
    : "Choose at least one genre.";
}

document.addEventListener("click", (e) => {
  const taste = e.target.closest("[data-taste]");
  if (taste) {
    tastes.has(taste.dataset.taste) ? tastes.delete(taste.dataset.taste) : tastes.add(taste.dataset.taste);
    taste.classList.toggle("selected", tastes.has(taste.dataset.taste));
    taste.setAttribute("aria-pressed", String(tastes.has(taste.dataset.taste)));
    updateTasteStatus();
    return;
  }
  const save = e.target.closest("[data-save]");
  if (save) {
    e.stopPropagation();
    toggle(byId(save.dataset.save));
    return;
  }
  const item = e.target.closest("[data-details]");
  if (item) {
    closeDialog($("#search-dialog"));
    closeDialog($("#catalog-dialog"));
    details(byId(item.dataset.details));
    return;
  }
  const shelf = e.target.closest("[data-open-shelf]");
  if (shelf) {
    showCollection(shelf.dataset.openShelf);
    return;
  }
  const closer = e.target.closest("[data-close]");
  if (closer) {
    closeDialog(document.getElementById(closer.dataset.close));
    return;
  }
  const link = e.target.closest("[data-legal]");
  if (link) {
    $("#legal-content").innerHTML = legal[link.dataset.legal];
    $("#legal-dialog").showModal();
    document.body.classList.add("modal-open");
    return;
  }
  const filter = e.target.closest("[data-filter]");
  if (filter) {
    $$(".nav-item").forEach((x) => x.classList.toggle("active", x === filter));
    if (filter.dataset.filter === "Movies") {
      showCollection("all");
      return;
    }
    const target =
      filter.dataset.filter === "Nollywood"
        ? "#nollywood-row"
        : filter.dataset.filter === "Classics"
          ? "#full-row"
          : "#catalogue";
    document
      .querySelector(target)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
});
document.addEventListener("keydown", (e) => {
  const item = e.target.closest("[data-details]");
  if (item && (e.key === "Enter" || e.key === " ")) {
    e.preventDefault();
    details(byId(item.dataset.details));
  }
  if (
    e.key === "Escape" &&
    !$("#detail-view").hidden &&
    !$("#player-dialog").open
  )
    closeDetails();
});
$("#hero-play").onclick = () => play(activeMovie);
$("#hero-save").onclick = () => toggle(activeMovie);
$("#hero-preview-sound").onclick = () => togglePreviewSound("hero");
$("#detail-back").onclick = closeDetails;
$("#detail-play").onclick = () => play(byId($("#detail-play").dataset.play));
$("#detail-save").onclick = () => toggle(byId($("#detail-save").dataset.save));
$("#detail-trailer").onclick = () =>
  play(byId($("#detail-trailer").dataset.trailer), { trailer: true });
$("#detail-preview-sound").onclick = () => togglePreviewSound("detail");
$("#player-close").onclick = closePlayer;
$("#player-reload").onclick = () => {
  if (streamMovie) play(streamMovie, { trailer: $("#player-dialog").dataset.trailer === "true" });
};
$("#player-fullscreen").onclick = async () => {
  const dialog = $("#player-dialog"), video = $("#native-player");
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else if (dialog.requestFullscreen) await dialog.requestFullscreen();
    else if (!video.hidden && video.webkitEnterFullscreen) video.webkitEnterFullscreen();
    else $("#player-hint").textContent = "Tap the full-screen control inside the movie player.";
  } catch {
    $("#player-hint").textContent = "Tap the full-screen control inside the movie player.";
  }
};
$("#preview-fallback").onclick = () =>
  streamMovie && play(streamMovie, { trailer: true });
$("#search-open").onclick = () => showSearch();
$("#profile-button").onclick = () => window.cinevyneAccount?.open();
$("#tune-tastes").onclick = openTastes;
$("#mobile-home").onclick = () => {
  closeDetails();
  scrollTo({ top: 0, behavior: "smooth" });
};
$("#mobile-search").onclick = () => showSearch();
$("#mobile-profile").onclick = () => window.cinevyneAccount?.open();
$("#save-tastes").onclick = () => {
  if (!accountActive) localStorage.setItem("cinevyne-tastes", JSON.stringify([...tastes]));
  window.cinevyneAccount?.saveTastes([...tastes]);
  closeDialog($("#taste-dialog"));
  renderAll();
  toast(tastes.size ? "Your For You shelf is now personalized" : "Showing popular picks for now");
};
const showMyList = () => {
  const items = catalogue.filter((m) => saved.has(m.id));
  showSearch(
    items,
    items.length
      ? `${items.length} title${items.length === 1 ? "" : "s"} in your watchlist.`
      : "Your watchlist is empty.",
  );
};
$("#nav-list").onclick = showMyList;
$("#mobile-list").onclick = showMyList;
$("#search-input").oninput = (e) => runSearch(e.target.value);
$("#share-button").onclick = async () => {
  const data = {
    title: activeMovie.title,
    text: `Watch ${activeMovie.title}`,
    url: location.href,
  };
  if (navigator.share)
    try {
      await navigator.share(data);
    } catch {}
  else {
    await navigator.clipboard?.writeText(location.href);
    toast("Link copied");
  }
};
$("#catalog-search").oninput = (e) => filterCollection(e.target.value);
$("#native-player").ontimeupdate = (e) => {
  const id = e.target.dataset.movie;
  if (id && Math.floor(e.target.currentTime) % 10 === 0)
    localStorage.setItem(
      `naijastream-progress-${id}`,
      String(e.target.currentTime),
    );
};
addEventListener("message", (e) => {
  if (!streamMovie || e.source !== $("#stream-frame").contentWindow || !/^https:\/\/([a-z0-9-]+\.)*vidy\.st$/i.test(e.origin))
    return;
  try {
    const data = typeof e.data === "string" ? JSON.parse(e.data) : e.data;
    if (
      data?.event === "timeupdate" &&
      Number.isFinite(Number(data.currentTime))
    )
      localStorage.setItem(
        `naijastream-vidy-${streamMovie.id}`,
        String(data.currentTime),
      );
  } catch {}
});
document.addEventListener("visibilitychange", () => {
  const command = document.hidden ? "pauseVideo" : "playVideo";
  [$("#hero-preview-frame"), $("#detail-preview-frame")].forEach((frame) =>
    youtubeCommand(frame, command),
  );
});
$$("dialog").forEach((d) =>
  d.addEventListener("click", (e) => {
    if (e.target === d)
      d === $("#player-dialog") ? closePlayer() : closeDialog(d);
  }),
);
addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredInstall = e;
  if (!localStorage.getItem("naijastream-install-dismissed"))
    $("#install-banner").hidden = false;
});
$("#install-button").onclick = async () => {
  if (deferredInstall) {
    deferredInstall.prompt();
    await deferredInstall.userChoice;
    deferredInstall = null;
    $("#install-banner").hidden = true;
  } else {
    toast("On iPhone, tap Share, then “Add to Home Screen”.");
  }
};
$("#install-dismiss").onclick = () => {
  $("#install-banner").hidden = true;
  localStorage.setItem("naijastream-install-dismissed", "1");
};
const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent),
  isStandalone =
    matchMedia("(display-mode: standalone)").matches || navigator.standalone;
if (
  isIOS &&
  !isStandalone &&
  !localStorage.getItem("naijastream-install-dismissed")
) {
  setTimeout(() => {
    $("#install-copy").textContent = "Tap Share, then “Add to Home Screen”.";
    $("#install-banner").hidden = false;
  }, 1800);
}
if ("serviceWorker" in navigator)
  addEventListener("load", () =>
    navigator.serviceWorker.register("sw.js").catch(() => {}),
  );
renderAll();
hydrate();
