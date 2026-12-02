const SOURCE_ENDPOINT = 'https://db.wecollege.net/3';
const IMAGE_ROOT = 'https://image.tmdb.org/t/p';
const VIDY_PLAYER_ROOT = 'https://www.vidy.st';
const VIDY_FULL_PLAYBACK_ENABLED = false;

const movieSeeds = [
  { id: 1206988, trailer: 'pEUZVfeCU94', title: 'A Tribe Called Judah', year: 2023, runtime: 134, rating: 9.1, poster_path: '/9aMG2ftIFqFAN69FdjovKJY0hsd.jpg', backdrop_path: '/jX7Mb37fa7JhB9c3acL1evERNwW.jpg', genres: ['Comedy', 'Crime'], overview: "With the help of their mother, the Judah boys plan to rob a small mall. But when they arrive, they're met by real armed robbers." },
  { id: 1172009, trailer: 'E_f5GAMFfTM', title: 'The Black Book', year: 2023, runtime: 124, rating: 6.7, poster_path: '/kn28W24slBLyGr8ZIZnxNE5YZrY.jpg', backdrop_path: '/9WxqnP9c29wXd03sALSpxpTx8fk.jpg', genres: ['Action', 'Mystery', 'Thriller'], overview: 'After his son is wrongly accused of kidnapping, a grieving deacon fights a crooked police gang to clear him.' },
  { id: 1023994, trailer: 'rXIKrHPaB-o', title: 'Aníkúlápó', year: 2022, runtime: 142, rating: 7.1, poster_path: '/xb30hkUpBm23stnVgDJGYGsC0R0.jpg', backdrop_path: '/gCojEROJs4JUVCCMA4fDFGc8OFc.jpg', genres: ['Drama', 'Fantasy'], overview: 'After an affair with a queen leads to his demise, an eager traveler encounters a mystical bird with the power to give him another life.' },
  { id: 1104040, trailer: 'TBLNplnMVzA', title: 'Gangs of Lagos', year: 2023, runtime: 124, rating: 6.0, poster_path: '/nGwFsB6EXUCr21wzPgtP5juZPSv.jpg', backdrop_path: '/rPSJAElGxOTko1zK6uIlYnTMFxN.jpg', genres: ['Crime'], overview: 'A group of friends navigate their destinies after growing up on the bustling streets of Isale Eko, Lagos.' },
  { id: 543774, trailer: 'v45GprEyM7U', title: 'Lionheart', year: 2018, runtime: 95, rating: 6.1, poster_path: '/ndS2uJ8Sum1qEU0fn5c8tdGAMDe.jpg', backdrop_path: '/oQb0md9X1S48jwCkYhQzokKzH9z.jpg', genres: ['Drama', 'Comedy'], overview: "To save her father's ailing bus company, Adaeze must find a way to work alongside her unconventional uncle Godswill." },
  { id: 412196, trailer: 'zbnXd-zCD6I', title: 'The Wedding Party', year: 2016, runtime: 110, rating: 5.3, poster_path: '/qJpP0QJZE1Lcxswchana8opO9uW.jpg', backdrop_path: '/dxknBvE4QZYZlJvV5OwvCpIzSkl.jpg', genres: ['Comedy', 'Romance'], overview: 'A lavish wedding escalates into pure Lagosian chaos in this fast-moving romantic comedy.' },
  { id: 570465, trailer: 'cF-FQLKaUCk', title: 'King of Boys', year: 2018, runtime: 169, rating: 6.4, poster_path: '/3nO3VboeVLVOwIHMkTRIwTrrKQP.jpg', backdrop_path: '/8lUYBdpIo8ysI9UzVn8Zs1AwB5x.jpg', genres: ['Drama'], overview: 'A powerful businesswoman with a complicated past is drawn into a political struggle that threatens everything she holds dear.' },
  { id: 1163045, trailer: 'InNrl2-tl58', title: 'Jagun Jagun', year: 2023, runtime: 134, rating: 6.7, poster_path: '/uPZtE5DSo9VIX2N3NPtmTayhgP8.jpg', backdrop_path: '/4Yon9Qmg3U4onL0OywXAHSkFTUG.jpg', genres: ['Action', 'Drama'], overview: 'A young man determined to become a powerful warrior joins an elite army and faces a ruthless warlord.' }
];

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const image = (path, size = 'w500') => path ? `${IMAGE_ROOT}/${size}${path}` : '';
const runtime = minutes => `${Math.floor(minutes / 60)}h ${minutes % 60}m`;

let catalogue = movieSeeds.map(normalizeMovie);
let activeMovie = catalogue[0];
let toastTimer;
const saved = new Set(JSON.parse(localStorage.getItem('naijastream-real-list') || '[]').map(Number));

function normalizeMovie(raw) {
  const seed = movieSeeds.find(item => item.id === Number(raw.id)) || raw;
  return {
    ...seed,
    ...raw,
    id: Number(raw.id),
    title: raw.title || raw.original_title || seed.title,
    year: raw.year || Number(String(raw.release_date || '').slice(0, 4)) || seed.year,
    runtime: Number(raw.runtime || seed.runtime),
    rating: Number(raw.rating || raw.vote_average || seed.rating).toFixed(1),
    genres: Array.isArray(raw.genres) ? raw.genres.map(genre => typeof genre === 'string' ? genre : genre.name).filter(Boolean) : seed.genres,
    overview: raw.overview || seed.overview,
    poster: image(raw.poster_path || seed.poster_path),
    backdrop: image(raw.backdrop_path || seed.backdrop_path, 'original'),
    vidyRoute: `${VIDY_PLAYER_ROOT}/movie/${raw.id}?color=67F59E`
  };
}

async function hydrateFromVidyMetadata() {
  const requests = movieSeeds.map(async seed => {
    try {
      const response = await fetch(`${SOURCE_ENDPOINT}/movie/${seed.id}?append_to_response=videos`);
      if (!response.ok) throw new Error(String(response.status));
      return normalizeMovie(await response.json());
    } catch {
      return normalizeMovie(seed);
    }
  });
  catalogue = await Promise.all(requests);
  activeMovie = catalogue[0];
  renderAll();
}

function posterCard(movie) {
  return `<article class="media-card" tabindex="0" data-details="${movie.id}" aria-label="${movie.title}, ${movie.year}">
    <div class="poster-art">
      <img src="${movie.poster}" alt="${movie.title} poster" loading="lazy">
      <div class="card-top"><span class="quality-chip">${movie.year}</span><button class="save-bubble ${saved.has(movie.id) ? 'saved' : ''}" type="button" data-save="${movie.id}" aria-label="${saved.has(movie.id) ? 'Remove' : 'Add'} ${movie.title} ${saved.has(movie.id) ? 'from' : 'to'} My List">${saved.has(movie.id) ? '✓' : '+'}</button></div>
      <span class="card-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m8 5 11 7-11 7V5Z"/></svg></span>
    </div>
    <div class="card-info"><strong>${movie.title}</strong><span>${movie.genres.slice(0, 2).join(' · ')} · ${runtime(movie.runtime)}</span></div>
  </article>`;
}

function landscapeCard(movie) {
  return `<article class="landscape-card" tabindex="0" data-details="${movie.id}" aria-label="Details for ${movie.title}">
    <img src="${movie.backdrop}" alt="" loading="lazy">
    <div class="landscape-copy"><div><strong>${movie.title}</strong><span>${movie.year} · ${movie.genres.join(' · ')}</span></div><span class="score-chip">${movie.rating}</span></div>
  </article>`;
}

function renderAll() {
  $('#featured-row').innerHTML = catalogue.map(posterCard).join('');
  $('#crime-row').innerHTML = catalogue.filter(movie => movie.genres.some(genre => ['Crime', 'Action', 'Thriller', 'Drama'].includes(genre))).slice(0, 5).map(landscapeCard).join('');
  $('#movie-night-row').innerHTML = [...catalogue].reverse().map(posterCard).join('');
  $('#list-count').textContent = saved.size;
  setHero(activeMovie);
}

function formatHeroTitle(title) {
  const words = title.split(' ');
  if (words.length < 3) return title;
  const splitAt = Math.ceil(words.length / 2);
  return `${words.slice(0, splitAt).join(' ')}<br>${words.slice(splitAt).join(' ')}`;
}

function setHero(movie) {
  activeMovie = movie;
  $('#hero').style.setProperty('--hero-image', `url("${movie.backdrop}")`);
  $('#hero-title').innerHTML = formatHeroTitle(movie.title);
  $('#hero-description').textContent = movie.overview;
  $('#hero-meta').innerHTML = [movie.year, runtime(movie.runtime), ...movie.genres.slice(0, 2)].map(value => `<span>${value}</span>`).join('');
  $('#hero-score').textContent = movie.rating;
  $('#hero-float-title').textContent = movie.title;
  $('#hero-save').textContent = saved.has(movie.id) ? '✓' : '+';
  $('#hero-save').setAttribute('aria-label', `${saved.has(movie.id) ? 'Remove' : 'Add'} ${movie.title} ${saved.has(movie.id) ? 'from' : 'to'} My List`);
}

function getMovie(id) { return catalogue.find(movie => movie.id === Number(id)); }

function openDetails(movie) {
  if (!movie) return;
  activeMovie = movie;
  $('#detail-backdrop').style.backgroundImage = `url("${movie.backdrop}")`;
  $('#detail-title').textContent = movie.title;
  $('#detail-meta').innerHTML = [movie.year, runtime(movie.runtime), ...movie.genres, `★ ${movie.rating}`].map(value => `<span>${value}</span>`).join('');
  $('#detail-overview').textContent = movie.overview;
  $('#detail-trailer').dataset.trailer = movie.id;
  $('#detail-save').dataset.save = movie.id;
  $('#detail-save').textContent = saved.has(movie.id) ? '✓ In My List' : '+ My List';
  $('#detail-dialog').dataset.vidyRoute = movie.vidyRoute;
  showDialog($('#detail-dialog'));
}

function openTrailer(movie) {
  if (!movie?.trailer) return toast('No official trailer is available for this title yet.');
  $('#detail-dialog').close();
  $('#trailer-frame').src = `https://www.youtube-nocookie.com/embed/${movie.trailer}?autoplay=1&rel=0&modestbranding=1`;
  $('#trailer-title').textContent = movie.title;
  showDialog($('#trailer-dialog'));
}

function closeTrailer() {
  $('#trailer-frame').src = 'about:blank';
  $('#trailer-dialog').close();
  document.body.classList.remove('modal-open');
}

function toggleSaved(movie) {
  if (!movie) return;
  if (saved.has(movie.id)) { saved.delete(movie.id); toast(`${movie.title} removed from My List`); }
  else { saved.add(movie.id); toast(`${movie.title} added to My List`); }
  localStorage.setItem('naijastream-real-list', JSON.stringify([...saved]));
  renderAll();
  if ($('#detail-dialog').open && activeMovie.id === movie.id) $('#detail-save').textContent = saved.has(movie.id) ? '✓ In My List' : '+ My List';
}

function renderSearchResults(results) {
  $('#search-results').innerHTML = results.map(movie => `<button class="search-result" type="button" data-details="${movie.id}"><img src="${movie.poster}" alt=""><span><b>${movie.title}</b><span>${movie.year} · ${movie.genres.join(' · ')}</span></span></button>`).join('');
}

function openSearch(mode = 'search') {
  const dialog = $('#search-dialog');
  $('#search-input').value = '';
  if (mode === 'list') {
    const results = catalogue.filter(movie => saved.has(movie.id));
    $('#search-summary').textContent = results.length ? `${results.length} saved ${results.length === 1 ? 'title' : 'titles'}` : 'My List is empty. Add a title from any shelf.';
    renderSearchResults(results);
  } else {
    $('#search-summary').textContent = 'Start typing to search the live catalogue.';
    $('#search-results').innerHTML = '';
  }
  showDialog(dialog);
  if (mode === 'search') setTimeout(() => $('#search-input').focus(), 80);
}

function normalizeForSearch(value) {
  return String(value).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

function runSearch(query) {
  const term = normalizeForSearch(query.trim());
  if (!term) { $('#search-summary').textContent = 'Start typing to search the live catalogue.'; $('#search-results').innerHTML = ''; return; }
  const results = catalogue.filter(movie => normalizeForSearch([movie.title, movie.year, ...movie.genres].join(' ')).includes(term));
  $('#search-summary').textContent = `${results.length} ${results.length === 1 ? 'result' : 'results'} for “${query.trim()}”`;
  renderSearchResults(results);
}

function showView(view) {
  $$('[data-view-panel]').forEach(panel => panel.hidden = panel.dataset.viewPanel !== view);
  $$('[data-view]').forEach(button => button.classList.toggle('active', button.dataset.view === view));
  if (view === 'home') $('#hero').hidden = false;
  else $('#hero').hidden = true;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showDialog(dialog) { dialog.showModal(); document.body.classList.add('modal-open'); }
function closeDialog(dialog) { if (dialog.open) dialog.close(); if (!$('dialog[open]')) document.body.classList.remove('modal-open'); }

function toast(message) {
  const element = $('#toast');
  element.textContent = message;
  element.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => element.classList.remove('show'), 2300);
}

const legalCopy = {
  terms: `<span class="kicker">Prototype terms</span><h2>Terms of use</h2><p>This is a private product prototype. It does not sell subscriptions or provide full-film access. “NaijaStream” is a working name pending formal brand clearance.</p><h3>Production content</h3><p>A title will be made available for full playback only after the applicable territory, term, devices and monetization rights are verified with an authorized producer or distributor.</p><h3>Metadata</h3><p>Movie information and imagery are used for product demonstration and require the appropriate data licence and attribution before commercial launch.</p>`,
  privacy: `<span class="kicker">Prototype privacy</span><h2>Privacy notice</h2><p>This demonstration stores My List choices in your browser’s local storage. It does not create accounts, collect payment details or transmit identity documents.</p><h3>Production requirement</h3><p>Before launch, a full privacy notice will cover accounts, analytics, payments, watch history, retention, security and user rights.</p>`,
  rights: `<span class="kicker">Rights first</span><h2>Rights and licensing</h2><p>Metadata discovery and full-film distribution are separate. A working player route does not prove that our service has the right to monetize a title.</p><h3>Provider integration</h3><p>The Vidy route format is mapped but disabled for commercial films in this prototype. Production playback requires documented authorization, availability monitoring and a service agreement.</p><h3>Notices</h3><p>A formal rights portal will let authorized owners identify a work, provide evidence of authority and request prompt investigation or removal.</p>`
};

document.addEventListener('click', event => {
  const saveButton = event.target.closest('[data-save]');
  if (saveButton) { event.stopPropagation(); toggleSaved(getMovie(saveButton.dataset.save)); return; }

  const detailTarget = event.target.closest('[data-details]');
  if (detailTarget) { openDetails(getMovie(detailTarget.dataset.details)); return; }

  const viewButton = event.target.closest('[data-view]');
  if (viewButton) { showView(viewButton.dataset.view); return; }

  const scrollButton = event.target.closest('[data-scroll]');
  if (scrollButton) { showView('home'); setTimeout(() => document.getElementById(scrollButton.dataset.scroll)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60); return; }

  const closeButton = event.target.closest('[data-close]');
  if (closeButton) { closeDialog(document.getElementById(closeButton.dataset.close)); return; }

  const legalButton = event.target.closest('[data-legal]');
  if (legalButton) { $('#legal-content').innerHTML = legalCopy[legalButton.dataset.legal]; showDialog($('#legal-dialog')); }
});

document.addEventListener('keydown', event => {
  const card = event.target.closest('[data-details]');
  if (card && (event.key === 'Enter' || event.key === ' ')) { event.preventDefault(); openDetails(getMovie(card.dataset.details)); }
  if (event.key === 'Escape' && $('#trailer-dialog').open) closeTrailer();
});

$('#hero-play').addEventListener('click', () => openTrailer(activeMovie));
$('#hero-info').addEventListener('click', () => openDetails(activeMovie));
$('#hero-save').addEventListener('click', () => toggleSaved(activeMovie));
$('#detail-trailer').addEventListener('click', () => openTrailer(getMovie($('#detail-trailer').dataset.trailer)));
$('#trailer-close').addEventListener('click', closeTrailer);
$('#search-open').addEventListener('click', () => openSearch('search'));
$('#list-open').addEventListener('click', () => openSearch('list'));
$('#search-input').addEventListener('input', event => runSearch(event.target.value));
$('#partner-open').addEventListener('click', () => showDialog($('#partner-dialog')));
$('#sports-partner').addEventListener('click', () => showDialog($('#partner-dialog')));

$$('dialog').forEach(dialog => dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog === $('#trailer-dialog') ? closeTrailer() : closeDialog(dialog);
}));

window.addEventListener('scroll', () => $('#topbar').classList.toggle('scrolled', window.scrollY > 24), { passive: true });

if (VIDY_FULL_PLAYBACK_ENABLED) console.info('Vidy full-film adapter enabled.');
renderAll();
hydrateFromVidyMetadata();
