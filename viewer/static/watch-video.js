/* Player overlay for a rendered video (a deck folder that holds video.mp4 and video.json).
   Same bar as watch.js gives a deck, but it drives the page's <video> element:
   play / pause, a scrub bar with a tick at each chapter, captions and full screen.
   The page's own controls and chapter list are switched off while the viewer is in charge;
   opened on its own, the page still works with the browser's controls. */
(() => {
  const V = window.VIEWER || {};
  const v = document.querySelector('video');
  if (!v) return;
  const CH = (typeof CHAPTERS !== 'undefined' && Array.isArray(CHAPTERS)) ? CHAPTERS : [];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const fmt = s => { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, x = String(s % 60).padStart(2, '0'); return h ? `${h}:${String(m).padStart(2, '0')}:${x}` : `${m}:${x}`; };
  const ICON = {
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h4.5v16H6zM13.5 4H18v16h-4.5z"/></svg>',
    replay: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5V1.5L7 6.5l5 5V8a6 6 0 1 1-6 6H3.5A8.5 8.5 0 1 0 12 5z"/></svg>',
    fs: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5v2H6v3zm11-5h5v5h-2V6h-3zM6 15v3h3v2H4v-5zm12 0h2v5h-5v-2h3z"/></svg>',
    unfs: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4h2v5H4V7h3zm8 0h2v3h3v2h-5zM4 15h5v5H7v-3H4zm11 0h5v2h-3v3h-2z"/></svg>',
    cc: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M4 5h16a1.5 1.5 0 0 1 1.5 1.5v11A1.5 1.5 0 0 1 20 19H4a1.5 1.5 0 0 1-1.5-1.5v-11A1.5 1.5 0 0 1 4 5zm1 4.5v5h5.200v-2H8.700v.500H6.500v-2h2.200v.5h1.5v-2zm7.800 0v5H18v-2h-1.500v.500h-2.200v-2h2.200v.5H18v-2z"/></svg>',
  };

  document.body.classList.add('vw', 'vw-video');
  v.controls = false;                    // the bar below replaces the browser's controls
  v.removeAttribute('controls');
  const root = document.createElement('div');
  root.id = 'vw';
  root.innerHTML = `
    <div class="vw-bar">
      <div class="vw-track" aria-label="Seek">
        <div class="vw-rail"><div class="vw-buf"></div><div class="vw-fill"></div><div class="vw-ticks"></div></div>
        <div class="vw-knob"></div>
        <div class="vw-tip" hidden></div>
      </div>
      <div class="vw-row">
        <button type="button" class="vw-btn vw-play" aria-label="Play">${ICON.play}</button>
        <span class="vw-time">0:00 / –:––</span>
        <span class="vw-frame"></span>
        <span class="vw-spacer"></span>
        <a class="vw-back" href="${esc(V.back || '/')}" title="Back to the menu"><span class="vw-arrow" aria-hidden="true">‹</span><span>${esc(V.backLabel || 'Back')}</span></a>
        <button type="button" class="vw-btn vw-cc" aria-label="Captions" aria-pressed="false" hidden>${ICON.cc}</button>
        <button type="button" class="vw-btn vw-fs" aria-label="Full screen">${ICON.fs}</button>
      </div>
    </div>
    <div class="vw-toast" hidden></div>`;
  document.body.appendChild(root);
  const q = s => root.querySelector(s);
  const el = {
    track: q('.vw-track'), fill: q('.vw-fill'), buf: q('.vw-buf'), ticks: q('.vw-ticks'), knob: q('.vw-knob'), tip: q('.vw-tip'),
    play: q('.vw-play'), cc: q('.vw-cc'), fs: q('.vw-fs'), time: q('.vw-time'), frame: q('.vw-frame'), toast: q('.vw-toast'),
  };
  for (const b of root.querySelectorAll('button')) b.addEventListener('mousedown', e => e.preventDefault());

  let dragging = false, dragT = 0, wasPlaying = false;
  const dur = () => (isFinite(v.duration) && v.duration > 0 ? v.duration : (V.seconds || 0));
  const chapterAt = T => { let k = -1; CH.forEach((c, i) => { if (T >= c.t - 0.01) k = i; }); return k; };

  function layout() {
    const d = dur();
    el.ticks.innerHTML = d ? CH.slice(1).map(c => `<i style="left:${(c.t / d * 100).toFixed(3)}%"></i>`).join('') : '';
  }
  v.addEventListener('loadedmetadata', layout);
  v.addEventListener('durationchange', layout);
  layout();

  /* ---------- actions ---------- */
  function toggle() {
    if (v.ended) { v.currentTime = 0; v.play(); return; }
    if (v.paused) { const p = v.play(); if (p && p.catch) p.catch(() => {}); } else v.pause();
  }
  function seek(T) { const d = dur(); if (d) v.currentTime = Math.max(0, Math.min(T, d - 0.05)); }
  function fullscreen() {
    const d = document, on = d.fullscreenElement || d.webkitFullscreenElement;
    if (on) { (d.exitFullscreen || d.webkitExitFullscreen).call(d); return; }
    const r = d.documentElement, req = r.requestFullscreen || r.webkitRequestFullscreen;
    const fail = () => toast('Full screen is blocked here. Open this page in a browser window to use it.');
    if (!req || d.fullscreenEnabled === false) { fail(); return; }
    try { const p = req.call(r); if (p && p.catch) p.catch(fail); } catch (err) { fail(); }
  }
  function toast(msg) {
    el.toast.textContent = msg;
    el.toast.hidden = false;
    clearTimeout(toast.t);
    toast.t = setTimeout(() => { el.toast.hidden = true; }, 3500);
  }

  /* ---------- captions ---------- */
  const track = () => [...v.textTracks].find(t => t.kind === 'captions' || t.kind === 'subtitles');
  function setCaptions(on) {
    const t = track();
    if (!t) return;
    t.mode = on ? 'showing' : 'hidden';
    el.cc.setAttribute('aria-pressed', String(on));
    el.cc.classList.toggle('vw-on', on);
  }
  function initCaptions() {
    const t = track();
    if (!t) return;
    el.cc.hidden = false;
    setCaptions(false);                  // off until asked for
  }
  initCaptions();
  v.textTracks.addEventListener && v.textTracks.addEventListener('addtrack', initCaptions);
  el.cc.addEventListener('click', () => setCaptions(el.cc.getAttribute('aria-pressed') !== 'true'));

  /* ---------- the bar ---------- */
  const timeAt = x => { const r = el.track.getBoundingClientRect(); return Math.max(0, Math.min(1, (x - r.left) / r.width)) * dur(); };
  function showTip(x, T) {
    const r = el.track.getBoundingClientRect(), k = chapterAt(T);
    el.tip.innerHTML = `<b>${fmt(T)}</b> ${esc(k >= 0 ? CH[k].name : '')}`;
    el.tip.hidden = false;
    const w = el.tip.offsetWidth;
    el.tip.style.left = `${Math.max(0, Math.min(r.width - w, x - r.left - w / 2))}px`;
  }
  el.track.addEventListener('pointerdown', e => {
    if (!dur() || e.button !== 0) return;
    dragging = true; dragT = timeAt(e.clientX); wasPlaying = !v.paused;
    v.pause();                           // scrub silently, resume on release
    seek(dragT);
    el.track.setPointerCapture(e.pointerId);
    root.classList.add('vw-dragging');
    showTip(e.clientX, dragT);
  });
  el.track.addEventListener('pointermove', e => {
    if (!dur()) return;
    const T = timeAt(e.clientX);
    if (dragging) { dragT = T; seek(T); }
    showTip(e.clientX, T);
  });
  const endDrag = e => {
    if (!dragging) return;
    dragging = false;
    root.classList.remove('vw-dragging');
    seek(timeAt(e.clientX));
    if (wasPlaying) v.play();
  };
  el.track.addEventListener('pointerup', endDrag);
  el.track.addEventListener('pointercancel', () => { dragging = false; root.classList.remove('vw-dragging'); if (wasPlaying) v.play(); });
  el.track.addEventListener('pointerleave', () => { if (!dragging) el.tip.hidden = true; });

  el.play.addEventListener('click', toggle);
  v.addEventListener('click', toggle);
  v.addEventListener('dblclick', fullscreen);
  el.fs.addEventListener('click', fullscreen);
  document.addEventListener('fullscreenchange', () => {
    const on = !!document.fullscreenElement;
    el.fs.innerHTML = on ? ICON.unfs : ICON.fs;
    el.fs.setAttribute('aria-label', on ? 'Exit full screen' : 'Full screen');
  });

  // the same keys the deck overlay answers to, plus the usual video ones
  document.addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test((e.target || {}).tagName || '')) return;
    const k = e.key;
    if (k === ' ' || k === 'k' || k === 'K') toggle();
    else if (k === 'f' || k === 'F') fullscreen();
    else if (k === 'c' || k === 'C') { if (!el.cc.hidden) el.cc.click(); }
    else if (k === 'ArrowLeft') seek(v.currentTime - 5);
    else if (k === 'ArrowRight') seek(v.currentTime + 5);
    else if (k === 'PageUp' || k === 'PageDown') {             // previous / next chapter
      const c = chapterAt(v.currentTime), n = k === 'PageDown' ? c + 1 : (v.currentTime - (CH[c] ? CH[c].t : 0) > 2 ? c : c - 1);
      if (CH[n]) seek(CH[n].t);
    } else if (k === 'Home') seek(0);
    else return;
    e.preventDefault();
  });

  // controls fade out while it plays and the mouse is still
  let idleTimer = 0;
  function wake() {
    document.body.classList.remove('vw-idle');
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => { if (!v.paused && !dragging && !root.matches(':hover')) document.body.classList.add('vw-idle'); }, 2500);
  }
  for (const ev of ['mousemove', 'pointerdown', 'keydown', 'touchstart']) document.addEventListener(ev, wake, { passive: true });

  /* ---------- every frame ---------- */
  let shown = null;
  function tick() {
    requestAnimationFrame(tick);
    const d = dur(), T = dragging ? dragT : v.currentTime, pct = d ? T / d * 100 : 0;
    el.fill.style.width = `${pct.toFixed(3)}%`;
    el.knob.style.left = `${pct.toFixed(3)}%`;
    let b = 0;
    for (let i = 0; i < v.buffered.length; i++) if (v.buffered.start(i) <= T + 0.5) b = Math.max(b, v.buffered.end(i));
    el.buf.style.width = d ? `${Math.min(100, b / d * 100).toFixed(2)}%` : '0';
    el.time.textContent = `${fmt(T)} / ${d ? fmt(d) : '–:––'}`;
    const k = chapterAt(T);
    const label = k >= 0 ? `${k + 1} / ${CH.length} · ${CH[k].name}` : (V.title || '');
    if (label !== shown) { el.frame.textContent = label; shown = label; }
    const playing = !v.paused && !v.ended, atEnd = v.ended;
    const icon = playing || (dragging && wasPlaying) ? 'pause' : atEnd ? 'replay' : 'play';
    if (el.play.dataset.icon !== icon) {
      el.play.dataset.icon = icon;
      el.play.innerHTML = ICON[icon];
      el.play.setAttribute('aria-label', icon === 'pause' ? 'Pause' : atEnd ? 'Play again' : 'Play');
    }
    if (!playing) document.body.classList.remove('vw-idle');
  }
  requestAnimationFrame(tick);
  wake();
})();
