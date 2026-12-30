import { ADAPT } from './adapt-data.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const IMG = 'assets/img/single/';
const press = (btns, on) => btns.forEach((b) => b.setAttribute('aria-pressed', String(b === on)));

/* ---------- header + hero ---------- */
const top = $('#top');
const onScroll = () => top.classList.toggle('is-stuck', window.scrollY > 24);
addEventListener('scroll', onScroll, { passive: true }); onScroll();

const heroVideo = $('#heroVideo'), heroPause = $('#heroPause');
heroPause.addEventListener('click', () => {
  const paused = heroVideo.paused;
  paused ? heroVideo.play() : heroVideo.pause();
  heroPause.setAttribute('aria-pressed', String(!paused));
  heroPause.setAttribute('aria-label', paused ? 'Pause background video' : 'Play background video');
  heroPause.firstElementChild.innerHTML = paused ? '<path d="M3 2h3.5v12H3zM9.5 2H13v12H9.5z"/>' : '<path d="M4 2l10 6-10 6z"/>';
});
if (matchMedia('(prefers-reduced-motion: reduce)').matches) { heroVideo.removeAttribute('autoplay'); heroVideo.pause(); heroPause.click(); }

/* ---------- videos play only while on screen ---------- */
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const vio = new IntersectionObserver((es) => es.forEach((e) => {
  const v = e.target;
  if (e.isIntersecting && !reduce) v.play().catch(() => {}); else v.pause();
}), { threshold: 0.35 });
const watch = (v) => { v.muted = true; vio.observe(v); };

/* ---------- island switcher ---------- */
{
  const root = $('#island'), imgs = $$('.island__view img', root), btns = $$('.tiers button', root), cap = $('#islandCap');
  const caps = ['Level 1: a timber fortress and a single looping path.', 'Level 2: a river splits the map and the fortress turns to stone.', 'Level 3: cliffs, waterfalls and the spired royal fortress.'];
  btns.forEach((b) => b.addEventListener('click', () => {
    const i = +b.dataset.i;
    imgs.forEach((im, k) => im.classList.toggle('is-on', k === i));
    press(btns, b); cap.textContent = caps[i];
  }));
}

/* ---------- towers ---------- */
const TOWERS = [
  { id: 'ballista', name: 'Ballista', role: 'Bolts', tris: '5,324', c: '#d9a15a', free: true },
  { id: 'cannon', name: 'Cannon', role: 'Cannonballs', tris: '4,611', c: '#7f93b8', free: true },
  { id: 'flame', name: 'Flame', role: 'Fire', tris: '4,617', c: '#ff7a2f' },
  { id: 'frost', name: 'Frost', role: 'Frost', tris: '4,132', c: '#5fd6ee' },
  { id: 'lightning', name: 'Lightning', role: 'Lightning', tris: '4,150', c: '#c86bf0' },
  { id: 'totem', name: 'Totem', role: 'Aura', tris: '4,084', c: '#4fd08a' },
];
{
  const grid = $('#towers');
  grid.innerHTML = TOWERS.map((t) => `
    <button class="tower" type="button" data-id="${t.id}" style="--c:${t.c}" aria-label="${t.name} tower: compare wireframe and material">
      <span class="tower__dot" aria-hidden="true"></span>
      <span class="tower__img">${[1, 2, 3].map((l) => `<img loading="lazy" class="${l === 3 ? 'is-on' : ''}" data-l="${l}" src="${IMG}tower_${t.id}_l${l}_s.webp" alt="${l === 3 ? t.name + ' tower' : ''}" width="420" height="420">`).join('')}</span>
      <span class="tower__meta"><b>${t.name}${t.free ? '<span class="badge badge--free">Free</span>' : ''}</b><span>${t.role}, up to ${t.tris} tris</span></span>
    </button>`).join('');
  const btns = $$('#tierCtl button');
  let tier = 3;
  btns.forEach((b) => b.addEventListener('click', () => {
    tier = +b.dataset.t; press(btns, b);
    $$('.tower__img img', grid).forEach((im) => im.classList.toggle('is-on', +im.dataset.l === tier));
  }));
  grid.addEventListener('click', (e) => {
    const card = e.target.closest('.tower'); if (!card) return;
    const t = TOWERS.find((x) => x.id === card.dataset.id);
    setBA({ key: `tower_${t.id}_l${tier}`, label: `${t.name} T${tier}`, tris: tier === 3 ? t.tris : null, k: 'Upgrade tier', v: `${tier} of 3` }, true);
    $('#wire').scrollIntoView({ block: 'start' });
  });

  $('#fx').innerHTML = TOWERS.map((t) => `<figure><video muted loop playsinline preload="none" src="assets/video/fx-${t.id}.mp4" aria-label="${t.name} tower effect"></video><figcaption>${t.name}</figcaption></figure>`).join('');
}

/* ---------- before / after ---------- */
const BA = [
  { key: 'enemy_crusher', label: 'Crusher', tris: '2,750', k: 'Rig', v: '11 bones' },
  { key: 'enemy_runner', label: 'Runner', tris: '3,000', k: 'Rig', v: '19 bones' },
  { key: 'enemy_slime', label: 'Slime', tris: '1,587', k: 'Rig', v: '8 bones' },
  { key: 'fortress_l3', label: 'Fortress T3', tris: '5,952', k: 'Upgrade tier', v: '3 of 3' },
  { key: 'tower_ballista_l3', label: 'Ballista T3', tris: '5,324', k: 'Upgrade tier', v: '3 of 3' },
  { key: 'tower_frost_l3', label: 'Frost T3', tris: '4,132', k: 'Upgrade tier', v: '3 of 3' },
  { key: 'spawner_cave', label: 'Spawner Cave', tris: null, k: 'Role', v: 'Enemy spawn' },
];
const baStage = $('#baStage'), baRange = $('#baRange'), baChips = $('#baChips');
function setBA(item, fromTower) {
  $('#baWire').src = `${IMG}${item.key}_wire.webp`;
  $('#baMat').src = `${IMG}${item.key}_material.webp`;
  $('#baMat').alt = `${item.label}: wireframe on the left, final material on the right`;
  $('#baTris').textContent = item.tris || 'Up to 5,952';
  $('#baExtraK').textContent = item.k; $('#baExtraV').textContent = item.v;
  press($$('.chip', baChips), $$('.chip', baChips).find((c) => c.dataset.key === item.key));
  if (fromTower) { baRange.value = 50; baStage.style.setProperty('--pos', '50%'); }
}
baChips.innerHTML = BA.map((b) => `<button class="chip" type="button" data-key="${b.key}" aria-pressed="false">${b.label}</button>`).join('');
baChips.addEventListener('click', (e) => { const c = e.target.closest('.chip'); if (c) setBA(BA.find((b) => b.key === c.dataset.key)); });
baRange.addEventListener('input', () => baStage.style.setProperty('--pos', baRange.value + '%'));
setBA(BA[0]);

/* ---------- kit ---------- */
$('#kit').innerHTML = ['tile_grass_a', 'tile_path_corner_a', 'tile_path_cross_a', 'tile_path_fortress', 'tile_river_corner_a', 'tile_river_bridge_a', 'cliff_edge_a', 'cliff_corner_outer', 'cliff_waterfall', 'wall_waterfall_1m', 'tree_pine_large', 'tree_pine_cluster', 'rock_cluster_moss', 'stump_hollow', 'plant_fern_a', 'plant_flower_poppy_orange_a']
  .map((n) => `<li><img loading="lazy" src="${IMG}${n}_s.webp" alt="${n.replace(/_/g, ' ')}" width="420" height="420"></li>`).join('');

$$('video[data-auto], #fx video').forEach(watch);

/* ---------- live 3D: load three.js only when the viewer scrolls near ---------- */
{
  const canvas = $('#liveCanvas'), load = $('#liveLoad'), models = $('#liveModels'), clips = $('#liveClips'), clipsRow = $('#liveClipsRow');
  let api = null, booting = false;
  const boot = async () => {
    if (booting) return; booting = true;
    try {
      const { createViewer, MODELS } = await import('./viewer.js');
      api = createViewer(canvas, {
        onState: (s) => {
          load.hidden = !s.loading;
          if (!s.loading) {
            clipsRow.hidden = !s.clips.length;
            clips.innerHTML = s.clips.map((c, i) => `<button class="chip" type="button" data-clip="${c}" aria-pressed="${i === 0}">${c}</button>`).join('');
          }
        },
      });
      models.innerHTML = Object.entries(MODELS).map(([k, m], i) => `<button class="chip" type="button" data-m="${k}" aria-pressed="${i === 0}">${m.label}</button>`).join('');
      models.addEventListener('click', (e) => { const c = e.target.closest('.chip'); if (!c) return; press($$('.chip', models), c); api.show(c.dataset.m); });
      clips.addEventListener('click', (e) => { const c = e.target.closest('.chip'); if (!c) return; press($$('.chip', clips), c); api.play(c.dataset.clip); });
      const mat = $('#liveMat'), wire = $('#liveWire');
      mat.addEventListener('click', () => { press([mat, wire], mat); api.setWire(false); });
      wire.addEventListener('click', () => { press([mat, wire], wire); api.setWire(true); });
      await api.show('crusher');
      api.start();
    } catch (err) { load.hidden = false; load.textContent = '3D preview needs WebGL'; console.error(err); }
  };
  new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { api ? api.start() : boot(); } else api?.stop();
  }), { rootMargin: '300px 0px' }).observe(canvas);
}

/* ---------- section nav highlight ---------- */
{
  const links = $$('.top__nav a');
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) links.forEach((a) => a.setAttribute('aria-current', String(a.hash === '#' + e.target.id)));
  }), { rootMargin: '-45% 0px -50% 0px' });
  links.forEach((a) => { const t = $(a.hash); if (t) io.observe(t); });
}

/* ---------- adaptations ---------- */
{
  const host = $('#adPanels');
  const dl = (items) => `<div class="ad__dl">${items.map((d) => `<a class="btn btn--free btn--sm" href="${d.href}" target="_blank" rel="noopener">${d.label}</a>`).join('')}</div>`;
  const notes = (p) => `
    <div class="ad__notes">
      <h3>${p.title}</h3>
      <p>${p.why}</p>
      <ul class="ad__spec">${p.spec.map(([k, v]) => `<li><span>${k}</span><span>${v}</span></li>`).join('')}</ul>
      ${p.copy ? `<div class="ad__copy"><b>${p.copyLabel}</b>${p.copy}</div>` : ''}
      ${dl(p.downloads)}
    </div>`;
  const b = ADAPT.behance, a = ADAPT.artstation, ig = ADAPT.instagram;
  host.innerHTML = `
  <div class="ad__panel" id="ad-behance" role="tabpanel" aria-labelledby="tab-behance">
    <div class="ad__grid">
      <div class="browser"><div class="browser__bar"><i></i><i></i><i></i><span>behance.net/gallery/stylized-tower-defence-3d-asset-pack</span></div>
        <div class="browser__body" tabindex="0" aria-label="Behance project, scroll to read">${b.images.map((s, i) => `<img loading="lazy" src="${s}" alt="Behance project module ${i + 1}" width="1400">`).join('')}</div></div>
      ${notes(b)}
    </div>
  </div>
  <div class="ad__panel" id="ad-artstation" role="tabpanel" aria-labelledby="tab-artstation" hidden>
    <div class="ad__grid">
      <div class="browser browser--dark"><div class="browser__bar"><i></i><i></i><i></i><span>artstation.com/artwork/stylized-tower-defence</span></div>
        <div class="as"><div class="as__main"><img id="asMain" src="${a.images[0]}" alt="ArtStation artwork image 1" width="1920" height="1080"></div>
        <div class="as__thumbs">${a.images.map((s, i) => `<button type="button" aria-pressed="${i === 0}" data-src="${s}" aria-label="Show image ${i + 1}"><img loading="lazy" src="${s}" alt=""></button>`).join('')}</div></div></div>
      ${notes(a)}
    </div>
  </div>
  <div class="ad__panel" id="ad-instagram" role="tabpanel" aria-labelledby="tab-instagram" hidden>
    <div class="ad__grid">
      <div class="phones">
        <div class="phone"><div class="phone__body"><img loading="lazy" src="${ig.post}" alt="Instagram static post" width="1080" height="1350"></div><p class="phone__cap">Static post, 1080 × 1350</p></div>
        <div class="phone"><div class="phone__body"><div class="car" id="car">${ig.carousel.map((s, i) => `<img loading="lazy" src="${s}" alt="Carousel slide ${i + 1}" width="1080" height="1350">`).join('')}</div>
          <button class="car__nav car__nav--p" type="button" aria-label="Previous slide"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button>
          <button class="car__nav car__nav--n" type="button" aria-label="Next slide"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button>
          <div class="car__dots">${ig.carousel.map((_, i) => `<i class="${i === 0 ? 'is-on' : ''}"></i>`).join('')}</div></div><p class="phone__cap">Carousel, ${ig.carousel.length} slides</p></div>
        <div class="phone"><div class="phone__body"><video muted loop playsinline preload="none" poster="${ig.reelPoster}" src="${ig.reel}" aria-label="Instagram Reel"></video></div><p class="phone__cap">Reel, 1080 × 1920</p></div>
      </div>
      ${notes(ig)}
    </div>
  </div>`;

  const tabs = $$('.ad__tabs .chip'), panels = $$('.ad__panel');
  tabs.forEach((t) => t.addEventListener('click', () => {
    tabs.forEach((x) => { x.setAttribute('aria-selected', String(x === t)); x.setAttribute('aria-pressed', String(x === t)); });
    panels.forEach((p) => { p.hidden = p.id !== t.getAttribute('aria-controls'); });
  }));
  const thumbs = $$('.as__thumbs button');
  thumbs.forEach((t) => t.addEventListener('click', () => { $('#asMain').src = t.dataset.src; press(thumbs, t); }));
  const car = $('#car'), dots = $$('.car__dots i');
  const go = (d) => car.scrollBy({ left: d * car.clientWidth, behavior: 'smooth' });
  $('.car__nav--p').addEventListener('click', () => go(-1));
  $('.car__nav--n').addEventListener('click', () => go(1));
  car.addEventListener('scroll', () => { const i = Math.round(car.scrollLeft / car.clientWidth); dots.forEach((d, k) => d.classList.toggle('is-on', k === i)); }, { passive: true });
  $$('.phone video').forEach(watch);
}
