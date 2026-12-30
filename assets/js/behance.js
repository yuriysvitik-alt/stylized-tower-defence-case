// Behance project mock: image, text, video and before/after slider modules.
// Shared by the case page and adaptations/view.html.
const img = (src, alt, w, h) => `<img loading="lazy" src="${src}" alt="${alt}" width="${w}" height="${h}">`;

export function renderBehance(b, base = '') {
  const u = (s) => base + s;
  const mods = b.modules.map((m) => {
    if (m.t === 'img') return `<div class="bh__m">${img(u(m.src), m.alt, 1400, m.h)}</div>`;
    if (m.t === 'text') return `<div class="bh__m bh__text">${m.html}</div>`;
    if (m.t === 'video') return `<div class="bh__m bh__video" style="aspect-ratio:${m.w}/${m.h}">
      <video muted loop playsinline preload="none" poster="${u(m.poster)}" src="${u(m.src)}" aria-label="${m.alt}"></video>
      <button class="bh__play" type="button" aria-pressed="true" aria-label="Pause video"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 2h3.5v12H3zM9.5 2H13v12H9.5z"/></svg></button></div>`;
    if (m.t === 'slider') return `<div class="bh__m bh__ba" style="aspect-ratio:1400/${m.h};--p:50%">
      ${img(u(m.before), m.alt + ', wireframe', 1400, m.h)}
      <div class="bh__after">${img(u(m.after), m.alt + ', material', 1400, m.h)}</div>
      <span class="bh__tag bh__tag--l">Wireframe</span><span class="bh__tag bh__tag--r">Material</span>
      <span class="bh__line" aria-hidden="true"><i><svg viewBox="0 0 24 24"><path d="M9 6l-6 6 6 6M15 6l6 6-6 6"/></svg></i></span>
      <input class="bh__range" type="range" min="0" max="100" value="50" step="1" aria-label="${m.alt}: drag to compare wireframe and material">
    </div>`;
    return '';
  }).join('');
  return `<div class="bh" style="--bh-bg:${b.bg}">${mods}</div>`;
}

export function initBehance(root) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // sliders: drag anywhere, or use the arrow keys
  root.querySelectorAll('.bh__ba').forEach((ba) => {
    const range = ba.querySelector('.bh__range');
    const set = (p) => { p = Math.max(0, Math.min(100, p)); ba.style.setProperty('--p', p + '%'); range.value = String(Math.round(p)); };
    const fromX = (x) => { const r = ba.getBoundingClientRect(); set(((x - r.left) / r.width) * 100); };
    let drag = false;
    ba.addEventListener('pointerdown', (e) => { drag = true; ba.dataset.touched = '1'; ba.setPointerCapture(e.pointerId); fromX(e.clientX); });
    ba.addEventListener('pointermove', (e) => { if (drag) fromX(e.clientX); });
    const end = () => { drag = false; };
    ba.addEventListener('pointerup', end); ba.addEventListener('pointercancel', end);
    range.addEventListener('input', () => { ba.dataset.touched = '1'; set(+range.value); });
    // one short nudge the first time it scrolls into view, so it reads as draggable
    if (!reduce) new IntersectionObserver((es, io) => es.forEach((e) => {
      if (!e.isIntersecting) return; io.disconnect();
      const keys = [[0, 50], [450, 34], [1000, 66], [1450, 50]], t0 = performance.now();
      const step = (now) => { if (ba.dataset.touched) return; const t = now - t0; let i = 1; while (i < keys.length - 1 && keys[i][0] < t) i++;
        const [ta, a] = keys[i - 1], [tb, b] = keys[i], k = Math.min(1, Math.max(0, (t - ta) / (tb - ta))), ease = k * k * (3 - 2 * k);
        set(a + (b - a) * ease); if (t < keys[keys.length - 1][0]) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }), { threshold: 0.6 }).observe(ba);
  });
  // videos: play while on screen, with a pause button
  const vio = new IntersectionObserver((es) => es.forEach((e) => {
    const v = e.target; if (e.isIntersecting && !reduce && !v.dataset.off) v.play().catch(() => {}); else v.pause();
  }), { threshold: 0.3 });
  root.querySelectorAll('.bh__video').forEach((box) => {
    const v = box.querySelector('video'), btn = box.querySelector('.bh__play');
    v.muted = true; if (reduce) v.dataset.off = '1';
    const paint = () => { const on = !v.dataset.off; btn.setAttribute('aria-pressed', String(on)); btn.setAttribute('aria-label', on ? 'Pause video' : 'Play video');
      btn.firstElementChild.innerHTML = on ? '<path d="M3 2h3.5v12H3zM9.5 2H13v12H9.5z"/>' : '<path d="M4 2l10 6-10 6z"/>'; };
    btn.addEventListener('click', () => { if (v.dataset.off) { delete v.dataset.off; v.play().catch(() => {}); } else { v.dataset.off = '1'; v.pause(); } paint(); });
    paint(); vio.observe(v);
  });
}
