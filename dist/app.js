const DEMO_VIDEO = './assets/demo.mp4';

const catalogue = [
  { id: 'lagos-after-dark', title: 'Lagos After Dark', type: 'Film', year: 2026, age: '16+', length: '1h 48m', genres: ['Crime', 'Drama', 'Lagos'], atlas: 1, badge: 'Featured', description: 'A night-shift photographer captures the wrong moment on Third Mainland Bridge and has until sunrise to decide which truth Lagos will wake up to.' },
  { id: 'the-fifth-seat', title: 'The Fifth Seat', type: 'Series', year: 2026, age: '16+', length: '8 episodes', genres: ['Political', 'Thriller', 'Abuja'], atlas: 2, badge: 'New series', description: 'Four power brokers enter a closed-door meeting in Abuja. A fifth chair appears, and nobody will admit who it belongs to.' },
  { id: 'red-earth', title: 'Red Earth', type: 'Film', year: 2025, age: '13+', length: '1h 57m', genres: ['Family', 'Drama', 'Enugu'], atlas: 3, badge: 'Top 10', description: 'Three generations return home for one ceremony and confront the inheritance that has kept them apart.' },
  { id: 'zaria-sunrise', title: 'Zaria Sunrise', type: 'Series', year: 2026, age: '13+', length: '6 episodes', genres: ['Romance', 'Drama', 'Kano'], atlas: 4, badge: 'Romance', description: 'Two architects compete for the same landmark project and discover a blueprint neither expected.' },
  { id: 'black-tide', title: 'Black Tide', type: 'Film', year: 2026, age: '18+', length: '2h 04m', genres: ['Action', 'Thriller', 'Port Harcourt'], atlas: 5, badge: 'Action', description: 'A retired riverine operative must cross hostile waters to expose the deal threatening his community.' },
  { id: 'the-bronze-keeper', title: 'The Bronze Keeper', type: 'Series', year: 2026, age: '13+', length: '7 episodes', genres: ['Fantasy', 'Mystery', 'Benin'], atlas: 6, badge: 'Original', description: 'A museum conservator discovers that the stories carried by an ancient bronze are beginning to answer back.' },
  { id: 'campus-99', title: 'Campus 99', type: 'Series', year: 2025, age: '13+', length: '10 episodes', genres: ['Comedy', 'Youth', 'Ibadan'], atlas: 7, badge: 'Feel good', description: 'Four unlikely roommates start a campus business and accidentally become the most visible students in school.' },
  { id: 'auntie-efi', title: 'Auntie Efi’s Table', type: 'Film', year: 2026, age: 'All', length: '1h 36m', genres: ['Food', 'Family', 'Calabar'], atlas: 8, badge: 'Family', description: 'A celebrated chef returns to Calabar to save the family restaurant and rediscovers the recipe she ran from.' },
  { id: 'homebound', title: 'Homebound', type: 'Film', year: 2026, age: '13+', length: '1h 51m', genres: ['Drama', 'Diaspora', 'Homecoming'], atlas: 9, badge: 'New', description: 'A London lawyer arrives for a short visit and finds that the life she postponed has been waiting for her.' }
].map(item => ({ ...item, provider: 'demo', playbackId: item.id, demoUrl: DEMO_VIDEO }));

const playbackProviders = {
  demo: {
    kind: 'video',
    resolve(media) { return media.demoUrl; }
  },
  licensed: {
    kind: 'video',
    resolve(media) {
      if (!media.playbackUrl) throw new Error('Licensed playback URL is not configured.');
      return media.playbackUrl;
    }
  }
};

const legalCopy = {
  terms: `<h2>Prototype terms</h2><p>This private prototype demonstrates the intended NaijaStream experience. It is not yet a consumer streaming service and does not sell access to films.</p><h3>Content standard</h3><p>Production content will be published only after written authorization from the relevant rights holder or authorized distributor, covering the applicable territory, term and method of monetization.</p><h3>Accounts and payments</h3><p>Account, subscription and payment functionality shown or described in this prototype is not yet operational.</p>`,
  privacy: `<h2>Prototype privacy notice</h2><p>This demonstration stores only watchlist choices and demo playback progress in your browser’s local storage. It does not create an account, transmit payment information or collect identity documents.</p><h3>Production requirement</h3><p>Before public launch, the service will publish a full privacy notice covering account data, analytics, payments, playback history, retention, security and user rights.</p>`,
  rights: `<h2>Rights and takedowns</h2><p>NaijaStream’s production policy is to verify authorization before making a title available. A notice-and-takedown process is an additional protection, not a substitute for licensing.</p><h3>Submitting a notice</h3><p>A rights owner will be able to identify the work and URL, provide contact information and authority to act, and request prompt review. Valid notices will be investigated and access disabled where appropriate.</p><h3>Prototype catalogue</h3><p>All titles and artwork visible here are fictional demonstrations. The video player uses open demo footage and does not represent any listed film.</p>`
};

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const state = {
  view: 'home',
  saved: new Set(JSON.parse(localStorage.getItem('naijastream-list') || '[]')),
  progress: JSON.parse(localStorage.getItem('naijastream-progress') || '{}'),
  activeMedia: null,
  toastTimer: null
};

function cardTemplate(media, showProgress = false) {
  const progress = state.progress[media.id];
  const percentage = progress?.duration ? Math.min(100, Math.round((progress.time / progress.duration) * 100)) : 0;
  return `<article class="media-card" data-details="${media.id}" tabindex="0" aria-label="Open ${media.title} details">
    <div class="card-art atlas atlas-${media.atlas}">
      <span class="card-badge">${media.badge}</span>
      <button class="card-add ${state.saved.has(media.id) ? 'saved' : ''}" data-save="${media.id}" aria-label="${state.saved.has(media.id) ? 'Remove from' : 'Add to'} My list">${state.saved.has(media.id) ? '✓' : '+'}</button>
      <div class="card-copy"><strong>${media.title}</strong><small>${media.year} · ${media.type}</small></div>
      ${showProgress && percentage ? `<span class="progress-track"><i style="width:${percentage}%"></i></span>` : ''}
    </div>
  </article>`;
}

function renderRows() {
  $('#trending-row').innerHTML = catalogue.slice(0, 6).map(item => cardTemplate(item)).join('');
  $('#series-row').innerHTML = catalogue.filter(item => item.type === 'Series').map(item => cardTemplate(item)).join('');
  $('#voices-row').innerHTML = catalogue.slice(5).concat(catalogue.slice(0, 2)).map(item => cardTemplate(item)).join('');
  renderContinue();
  $('#list-count').textContent = state.saved.size;
}

function renderContinue() {
  const watched = catalogue.filter(item => state.progress[item.id]?.time > 3);
  $('#continue-section').hidden = !watched.length;
  $('#continue-row').innerHTML = watched.map(item => cardTemplate(item, true)).join('');
}

function toast(message) {
  const element = $('#toast');
  element.textContent = message;
  element.classList.add('show');
  clearTimeout(state.toastTimer);
  state.toastTimer = setTimeout(() => element.classList.remove('show'), 2400);
}

function setView(view) {
  state.view = view;
  $$('.nav-link, .mobile-nav button').forEach(button => button.classList.toggle('is-active', button.dataset.view === view));
  $$('[data-section]').forEach(section => {
    const views = section.dataset.section.split(' ');
    section.hidden = !views.includes(view);
  });
  $('#search-results').hidden = true;
  if (view === 'home') $('#home').scrollIntoView({ behavior: 'smooth' });
  else $('#catalogue-view').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function getMedia(id) { return catalogue.find(item => item.id === id); }

function openDetails(id) {
  const media = getMedia(id);
  if (!media) return;
  state.activeMedia = media;
  $('#dialog-art').className = `dialog-backdrop atlas atlas-${media.atlas}`;
  $('#dialog-title').textContent = media.title;
  $('#dialog-meta').innerHTML = `<span class="match">Demo title</span><span>${media.year}</span><span class="rating">${media.age}</span><span>${media.length}</span><span>${media.genres.join(' · ')}</span>`;
  $('#dialog-description').textContent = media.description;
  $('#dialog-play').dataset.play = media.id;
  $('#dialog-list').dataset.save = media.id;
  $('#dialog-list').textContent = state.saved.has(media.id) ? '✓ In my list' : '+ My list';
  $('#details-dialog').showModal();
}

function toggleSaved(id) {
  const media = getMedia(id);
  if (!media) return;
  if (state.saved.has(id)) { state.saved.delete(id); toast(`${media.title} removed from My list`); }
  else { state.saved.add(id); toast(`${media.title} added to My list`); }
  localStorage.setItem('naijastream-list', JSON.stringify([...state.saved]));
  renderRows();
  if ($('#details-dialog').open && state.activeMedia?.id === id) $('#dialog-list').textContent = state.saved.has(id) ? '✓ In my list' : '+ My list';
}

function playMedia(id) {
  const media = getMedia(id);
  if (!media) return;
  const provider = playbackProviders[media.provider];
  if (!provider) return toast('Playback provider is not configured.');
  state.activeMedia = media;
  if ($('#details-dialog').open) $('#details-dialog').close();
  const player = $('#video-player');
  $('#player-title').textContent = media.title;
  $('#player-loading').hidden = false;
  try {
    player.onloadedmetadata = () => {
      const saved = state.progress[media.id];
      if (saved?.time && saved.time < player.duration - 10) player.currentTime = saved.time;
      $('#player-loading').hidden = true;
      player.play().catch(() => {});
    };
    player.onerror = () => {
      $('#player-loading').hidden = true;
      toast('The demo video could not be loaded.');
    };
    player.src = provider.resolve(media);
    player.load();
    $('#player-dialog').showModal();
  } catch (error) { toast(error.message); }
}

function closePlayer() {
  const player = $('#video-player');
  player.pause();
  saveProgress();
  player.removeAttribute('src');
  player.load();
  $('#player-dialog').close();
  renderContinue();
}

function saveProgress() {
  const player = $('#video-player');
  if (!state.activeMedia || !Number.isFinite(player.duration) || player.currentTime < 1) return;
  state.progress[state.activeMedia.id] = { time: player.currentTime, duration: player.duration, updatedAt: Date.now() };
  localStorage.setItem('naijastream-progress', JSON.stringify(state.progress));
}

function runSearch(query) {
  const term = query.trim().toLowerCase();
  if (!term) { $('#search-results').hidden = true; return; }
  const results = catalogue.filter(item => [item.title, item.type, ...item.genres].join(' ').toLowerCase().includes(term));
  $$('[data-section]').forEach(section => section.hidden = true);
  $('#search-results').hidden = false;
  $('#search-summary').textContent = `${results.length} result${results.length === 1 ? '' : 's'} for “${query.trim()}”`;
  $('#search-row').innerHTML = results.map(item => cardTemplate(item)).join('');
  $('#search-empty').hidden = !!results.length;
  $('#catalogue-view').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

document.addEventListener('click', event => {
  const viewButton = event.target.closest('[data-view]');
  if (viewButton) setView(viewButton.dataset.view);

  const saveButton = event.target.closest('[data-save]');
  if (saveButton) { event.stopPropagation(); toggleSaved(saveButton.dataset.save); return; }

  const playButton = event.target.closest('[data-play]');
  if (playButton) { playMedia(playButton.dataset.play); return; }

  const details = event.target.closest('[data-details]');
  if (details) openDetails(details.dataset.details);

  if (event.target.closest('[data-close-dialog]')) $('#details-dialog').close();
  if (event.target.closest('[data-close-player]')) closePlayer();
  if (event.target.closest('[data-close-legal]')) $('#legal-dialog').close();
  if (event.target.closest('[data-close-creator]')) $('#creator-dialog').close();

  const legal = event.target.closest('[data-legal]');
  if (legal) { $('#legal-content').innerHTML = legalCopy[legal.dataset.legal]; $('#legal-dialog').showModal(); }
  if (event.target.closest('[data-open-creator]')) $('#creator-dialog').showModal();
});

document.addEventListener('keydown', event => {
  const card = event.target.closest('.media-card');
  if (card && (event.key === 'Enter' || event.key === ' ')) { event.preventDefault(); openDetails(card.dataset.details); }
  if (event.key === 'Escape' && $('#player-dialog').open) closePlayer();
});

$('#search-toggle').addEventListener('click', () => {
  const panel = $('#search-panel');
  panel.hidden = !panel.hidden;
  $('#search-toggle').setAttribute('aria-expanded', String(!panel.hidden));
  if (!panel.hidden) $('#search-input').focus();
});
$('#search-close').addEventListener('click', () => { $('#search-panel').hidden = true; $('#search-toggle').setAttribute('aria-expanded', 'false'); });
$('#search-input').addEventListener('input', event => runSearch(event.target.value));
$('#my-list-button').addEventListener('click', () => {
  const results = catalogue.filter(item => state.saved.has(item.id));
  $$('[data-section]').forEach(section => section.hidden = true);
  $('#search-results').hidden = false;
  $('#search-summary').textContent = `My list · ${results.length} title${results.length === 1 ? '' : 's'}`;
  $('#search-row').innerHTML = results.map(item => cardTemplate(item)).join('');
  $('#search-empty').textContent = 'Your list is empty. Add a title to see it here.';
  $('#search-empty').hidden = !!results.length;
  $('#catalogue-view').scrollIntoView({ behavior: 'smooth', block: 'start' });
});

$('#video-player').addEventListener('timeupdate', () => {
  const player = $('#video-player');
  if (Math.floor(player.currentTime) % 5 === 0) saveProgress();
});
$('#video-player').addEventListener('ended', saveProgress);
window.addEventListener('beforeunload', saveProgress);
window.addEventListener('scroll', () => $('#site-header').classList.toggle('scrolled', window.scrollY > 20), { passive: true });

renderRows();
