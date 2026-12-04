/* Discovery and navigation, built on the existing catalogue and player. */
(() => {
  const q = (s) => document.querySelector(s);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const escape = (value) => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const featuredIds = [693134, 872585, 1023994];
  const hero = q('#hero');
  const featureBar = document.createElement('div');
  featureBar.className = 'feature-bar';
  featureBar.setAttribute('aria-label', 'Featured films');
  hero.append(featureBar);
  const info = document.createElement('button');
  info.type = 'button'; info.className = 'hero-info'; info.textContent = 'More info';
  info.onclick = () => details(activeMovie);
  q('.hero-actions').append(info);

  const discover = document.createElement('section');
  discover.className = 'discovery-studio';
  discover.innerHTML = `<div class="discovery-heading"><div><p class="eyebrow">FIND YOUR NEXT FAVOURITE</p><h2>What are you in the mood for?</h2></div><button type="button" class="surprise-button">✦ Pick for me</button></div><div class="mood-grid"></div>`;
  q('#catalogue').prepend(discover);
  const moods = [
    {title:'A little escape', sub:'Big worlds. Bigger imagination.', key:'scifi', id:693134},
    {title:'Keep me guessing', sub:'One more twist. One more scene.', key:'action', id:414906},
    {title:'Something light', sub:'Switch off. Settle in. Smile.', key:'comedy', id:545611},
    {title:'Stories from home', sub:'Nollywood, in all its colours.', key:'nollywood', id:1023994},
  ];
  discover.querySelector('.surprise-button').onclick = () => {
    const choices = personalizedMovies(collections().trending).filter(m => Number(m.rating) >= 6 && m.poster);
    if (choices.length) details(choices[Math.floor(Math.random() * choices.length)]);
    else showCollection('all');
  };
  let moodBuilt = false;
  function refreshExperience() {
    if (!moodBuilt) {
      q('.mood-grid').innerHTML = moods.map((m, i) => {
        const film = byId(m.id) || collections()[m.key][0];
        const art = film?.backdrop?.replace('/original/', '/w780/') || '';
        return `<button type="button" class="mood-card mood-${i}" data-open-shelf="${m.key}"><img src="${escape(art)}" alt="" loading="lazy"><span><strong>${m.title}</strong><small>${m.sub}</small></span></button>`;
      }).join('');
      moodBuilt = true;
    }
    featureBar.replaceChildren();
    featuredIds.map(byId).filter(Boolean).forEach((film, i) => {
      const button = document.createElement('button');
      button.type = 'button'; button.className = 'feature-choice';
      button.setAttribute('aria-pressed', String(film.id === activeMovie.id));
      button.innerHTML = `<img src="${escape(film.poster)}" alt=""><span><small>FEATURED FILM ${String(i+1).padStart(2,'0')}</small><strong>${escape(film.title)}</strong></span>`;
      button.onclick = () => {
        setHero(film);
        featureBar.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
        if (!reduced) q('.hero-content').animate([{opacity:.25,transform:'translateY(12px)'},{opacity:1,transform:'translateY(0)'}], {duration:450,easing:'ease-out'});
      };
      featureBar.append(button);
    });
    // Continue watching should contain history, not an invented starter list.
    q('#continue-section').hidden = !readStoredArray('naijastream-recent').length;
    document.querySelectorAll('.shelf').forEach(shelf => {
      if (shelf.querySelector('.rail-controls')) return;
      const row = shelf.querySelector('.media-row');
      const heading = shelf.querySelector('.shelf-heading');
      if (!row || !heading) return;
      const controls = document.createElement('div'); controls.className = 'rail-controls';
      const label = shelf.querySelector('h2').textContent;
      [-1,1].forEach(direction => {
        const button = document.createElement('button'); button.type = 'button';
        button.setAttribute('aria-label', `${direction < 0 ? 'Previous' : 'Next'} ${label} titles`);
        button.innerHTML = `<svg viewBox="0 0 24 24"><path d="${direction < 0 ? 'm14 6-6 6 6 6' : 'm10 6 6 6-6 6'}"/></svg>`;
        button.onclick = () => row.scrollBy({left:direction*row.clientWidth*.85,behavior:reduced?'instant':'smooth'});
        controls.append(button);
      });
      heading.append(controls);
    });
  }

  const filters = document.createElement('div'); filters.className = 'collection-tools';
  filters.innerHTML = `<label>Genre<select id="collection-genre"><option value="">Every genre</option>${tasteOptions.map(g=>`<option>${g}</option>`).join('')}</select></label><label>Sort by<select id="collection-sort"><option value="recommended">Recommended</option><option value="rating">Audience rating</option><option value="newest">Newest first</option><option value="title">Title A–Z</option></select></label><button type="button" id="collection-reset">Reset filters</button>`;
  q('#catalog-grid').before(filters);
  function filterCatalogue() {
    const term = norm(q('#catalog-search').value.trim());
    const genre = q('#collection-genre').value;
    let items = openCollection.filter(m => (!genre || m.genres.includes(genre)) && (!term || norm([m.title,m.year,m.region,...m.genres].join(' ')).includes(term)));
    const sort = q('#collection-sort').value;
    if (sort === 'rating') items.sort((a,b)=>Number(b.rating)-Number(a.rating));
    if (sort === 'newest') items.sort((a,b)=>Number(b.year)-Number(a.year));
    if (sort === 'title') items.sort((a,b)=>a.title.localeCompare(b.title));
    renderCollection(items);
  }
  function resetFilters() { q('#collection-genre').value=''; q('#collection-sort').value='recommended'; }
  q('#collection-genre').onchange = filterCatalogue;
  q('#collection-sort').onchange = filterCatalogue;
  q('#catalog-search').oninput = filterCatalogue;
  q('#collection-reset').onclick = () => { resetFilters(); q('#catalog-search').value=''; filterCatalogue(); };
  new MutationObserver(() => { if (q('#catalog-dialog').open) { resetFilters(); filterCatalogue(); } }).observe(q('#catalog-dialog'),{attributes:true,attributeFilter:['open']});
  document.querySelectorAll('.dialog-close').forEach(b => { if (!b.hasAttribute('aria-label')) b.setAttribute('aria-label','Close dialog'); });
  addEventListener('keydown', e => {
    if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) && !document.querySelector('dialog[open]')) { e.preventDefault(); showSearch(); }
  });
  let ticking = false;
  q('#site-header').classList.toggle('scrolled', scrollY > 40);
  addEventListener('scroll', () => {
    if (!ticking) requestAnimationFrame(() => { q('#site-header').classList.toggle('scrolled',scrollY>40); ticking=false; });
    ticking=true;
  },{passive:true});
  addEventListener('cinevyne:refresh',refreshExperience);
  refreshExperience();
})();
