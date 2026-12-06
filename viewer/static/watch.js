/* Player overlay for a deck served by the viewer.
   The deck runs untouched: its own player (window.Player) plays one frame at a time and
   advances itself. This script adds one timeline over the whole video on top of it:
   play / pause, a scrub bar across every frame, and full screen.

   Whole-video time = the sum of each frame's length as the deck's player measures it
   (max(narration, animation) + its tail) plus the short gap before it advances. Frame
   lengths are measured up front by building each scene's timeline off-screen, the same way
   the player does, and corrected from the player itself whenever a frame mounts. */
(() => {
  const V = window.VIEWER || {};
  const P = () => window.Player;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const fmt = s => { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, x = String(s % 60).padStart(2, '0'); return h ? `${h}:${String(m).padStart(2, '0')}:${x}` : `${m}:${x}`; };
  const ICON = {
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h4.5v16H6zM13.5 4H18v16h-4.5z"/></svg>',
    replay: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5V1.5L7 6.5l5 5V8a6 6 0 1 1-6 6H3.5A8.5 8.5 0 1 0 12 5z"/></svg>',
    fs: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5v2H6v3zm11-5h5v5h-2V6h-3zM6 15v3h3v2H4v-5zm12 0h2v5h-5v-2h3z"/></svg>',
    unfs: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4h2v5H4V7h3zm8 0h2v3h3v2h-5zM4 15h5v5H7v-3H4zm11 0h5v2h-3v3h-2z"/></svg>',
  };

  document.body.classList.add('clean', 'vw');
  const root = document.createElement('div');
  root.id = 'vw';
  root.innerHTML = `
    <div class="vw-bar">
      <div class="vw-track" aria-label="Seek">
        <div class="vw-rail"><div class="vw-fill"></div><div class="vw-ticks"></div></div>
        <div class="vw-knob"></div>
        <div class="vw-tip" hidden></div>
      </div>
      <div class="vw-row">
        <button type="button" class="vw-btn vw-play" aria-label="Play">${ICON.play}</button>
        <span class="vw-time">0:00 / –:––</span>
        <span class="vw-frame"></span>
        <span class="vw-spacer"></span>
        <a class="vw-back" href="${esc(V.back || '/')}" title="Back to the menu"><span class="vw-arrow" aria-hidden="true">‹</span><span>${esc(V.backLabel || 'Back')}</span></a>
        <button type="button" class="vw-btn vw-fs" aria-label="Full screen">${ICON.fs}</button>
      </div>
    </div>
    <div class="vw-toast" hidden></div>`;
  document.body.appendChild(root);
  const q = s => root.querySelector(s);
  const el = {
    track: q('.vw-track'), fill: q('.vw-fill'), ticks: q('.vw-ticks'), knob: q('.vw-knob'), tip: q('.vw-tip'),
    play: q('.vw-play'), fs: q('.vw-fs'), time: q('.vw-time'), frame: q('.vw-frame'), toast: q('.vw-toast'),
  };
  // buttons never keep focus: Space belongs to the player, not to a focused button
  for (const b of root.querySelectorAll('button')) b.addEventListener('mousedown', e => e.preventDefault());

  let TAIL = 0.3, ADV = 0.2;          // read from the deck's own player.js below
  let scenes = [], offsets = [], duration = 0, ready = false;
  let pending = null;                  // a seek the audio may not have taken yet
  let pausedInGap = false;             // paused in the gap between frames: hold the advance
  let dragging = false, dragT = 0;

  /* ---------- measuring ---------- */
  const norm = s => s.toLowerCase().replace(/[^a-z0-9-]/g, '');
  const host = document.createElement('div');
  host.className = 'vw-probe';
  function measure(sc) {
    const S = window.SCENES && window.SCENES[sc.id];
    const n = (window.NARR || {})[sc.id] || null;
    let d = 0;
    if (S) {
      try {
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('class', 'stage');
        const vb = sc.slide.querySelector('svg.stage');
        if (vb && vb.getAttribute('viewBox')) svg.setAttribute('viewBox', vb.getAttribute('viewBox'));
        host.appendChild(svg);
        svg.innerHTML = `<g class="world">${S.svg()}</g>`;
        const ctx = {
          svg, n, cue: Object.assign({}, S.defaults && S.defaults.cues, n ? n.cues : {}),
          sfx() {}, $: s => svg.querySelector(s), $$: s => [...svg.querySelectorAll(s)],
          at: (word, after = 0, fb = after) => {
            const hit = n && n.words.find(w => w.s >= after - 0.01 && norm(w.w) === norm(word));
            return hit ? hit.s : fb;
          },
        };
        const tl = gsap.timeline({ paused: true });
        S.build(tl, ctx);
        d = tl.duration();
        tl.kill();
      } catch (err) { console.warn(`viewer: could not measure ${sc.id}`, err); }
      host.textContent = '';
    }
    const base = n ? n.duration : (S && S.defaults ? S.defaults.duration : 5);
    return Math.max(base, d) + TAIL;
  }

  function layout() {
    offsets = []; let t = 0;
    scenes.forEach((s, i) => { offsets.push(t); t += s.total + (i < scenes.length - 1 ? ADV : 0); });
    duration = t;
    el.ticks.innerHTML = offsets.slice(1).map(o => `<i style="left:${(o / duration * 100).toFixed(3)}%"></i>`).join('');
  }

  async function init() {
    try {
      const src = await (await fetch('lib/player.js')).text();
      const tail = src.match(/tl\.duration\(\)\)\s*\+\s*([\d.]+)/), adv = src.match(/Reveal\.next\(\);\s*\},\s*(\d+)\)/);
      if (tail) TAIL = parseFloat(tail[1]);
      if (adv) ADV = parseInt(adv[1], 10) / 1000;
    } catch (err) { /* keep the defaults */ }
    document.body.appendChild(host);
    scenes = Reveal.getSlides()
      .map(slide => ({ slide, id: slide.dataset.scene, h: Reveal.getIndices(slide).h }))
      .filter(s => s.id)
      .map(s => Object.assign(s, { title: (s.slide.querySelector('svg.stage') || s.slide).getAttribute('aria-label') || s.id }));
    for (const s of scenes) s.total = measure(s);
    host.remove();
    layout();
    ready = true;
    const keys = Object.assign({}, Reveal.getConfig().keyboard || {}, { 32: toggle, 75: toggle, 70: fullscreen });
    Reveal.configure({ keyboard: keys, overview: false });
    Reveal.on('slidechanged', () => holdGap(false));          // arrow keys etc. move on: let it advance again
    // a key the deck handles itself (replay, next frame…) cancels a pending seek
    document.addEventListener('keydown', e => { if (e.keyCode !== 32 && e.keyCode !== 75) pending = null; }, true);
    requestAnimationFrame(tick);
  }

  /* ---------- where we are ---------- */
  const sceneIndex = () => { const h = Reveal.getIndices().h; return scenes.findIndex(s => s.h === h); };
  const last = () => scenes.length - 1;
  function state() {
    const k = sceneIndex(), st = P() && P().state;
    const live = k >= 0 && st && st.id === scenes[k].id ? st : null;
    return { k, st: live };
  }
  function now() {
    if (dragging) return dragT;
    const { k, st } = state();
    if (k < 0) return 0;
    return offsets[k] + Math.min(st ? st.t : 0, scenes[k].total);
  }
  function isPlaying() {
    const { k, st } = state();
    if (!st) return false;
    if (st.playing) return true;
    // between frames, about to advance on its own
    return st.ended && k < last() && P().opts.auto && !pausedInGap;
  }

  /* ---------- actions ---------- */
  function guard(k, t) { pending = { k, t, until: performance.now() + 3000 }; }
  function holdGap(on) {
    if (on === pausedInGap) return;
    pausedInGap = on;
    P().opts.auto = !on;
  }

  function play() {
    const { k, st } = state();
    if (!ready) return;
    holdGap(false);
    if (k < 0) { Reveal.slide(scenes[0].h); return; }         // title card: start the video
    if (!st) return;
    if (st.ended) {
      if (k < last()) Reveal.next();                          // finish the advance it was waiting for
      else seek(0, true);                                     // the end: from the top
      return;
    }
    P().seek(st.t);                                           // re-apply now the audio has loaded
    P().play();
    guard(k, st.t);
  }
  function pause() {
    const { st } = state();
    if (!st) return;
    if (st.playing) P().pause();
    else if (st.ended) holdGap(true);
  }
  function toggle() { isPlaying() ? pause() : play(); }

  function seek(T, andPlay) {
    if (!ready || !scenes.length) return;
    T = Math.max(0, Math.min(T, duration));
    let k = last();
    for (let i = 0; i < scenes.length; i++) if (T < offsets[i] + scenes[i].total + ADV) { k = i; break; }
    const local = Math.max(0, Math.min(T - offsets[k], scenes[k].total - 0.05));
    const go = andPlay === undefined ? isPlaying() : andPlay;
    holdGap(false);
    if (sceneIndex() !== k) {
      Reveal.slide(scenes[k].h);                              // mounts the frame, which starts it playing
      if (!go) P().pause();                                   // …so stop it before a sound is heard
    }
    P().seek(local);
    const st = P().state;
    if (go && st && !st.playing) P().play();
    guard(k, local);
  }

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

  /* ---------- the bar ---------- */
  const timeAt = x => { const r = el.track.getBoundingClientRect(); return Math.max(0, Math.min(1, (x - r.left) / r.width)) * duration; };
  const sceneAt = T => { let k = 0; for (let i = 0; i < scenes.length; i++) if (offsets[i] <= T) k = i; return scenes[k]; };
  function showTip(x, T) {
    const r = el.track.getBoundingClientRect();
    const s = sceneAt(T);
    el.tip.innerHTML = `<b>${fmt(T)}</b> ${esc(s ? s.title : '')}`;
    el.tip.hidden = false;
    const w = el.tip.offsetWidth;
    el.tip.style.left = `${Math.max(0, Math.min(r.width - w, x - r.left - w / 2))}px`;
  }
  el.track.addEventListener('pointerdown', e => {
    if (!ready || e.button !== 0) return;
    dragging = true; dragT = timeAt(e.clientX);
    el.track.setPointerCapture(e.pointerId);
    root.classList.add('vw-dragging');
    showTip(e.clientX, dragT);
  });
  el.track.addEventListener('pointermove', e => {
    if (!ready) return;
    const T = timeAt(e.clientX);
    if (dragging) dragT = T;
    showTip(e.clientX, T);
  });
  const endDrag = e => {
    if (!dragging) return;
    dragging = false;
    root.classList.remove('vw-dragging');
    seek(timeAt(e.clientX));
  };
  el.track.addEventListener('pointerup', endDrag);
  el.track.addEventListener('pointercancel', () => { dragging = false; root.classList.remove('vw-dragging'); });
  el.track.addEventListener('pointerleave', () => { if (!dragging) el.tip.hidden = true; });

  el.play.addEventListener('click', () => toggle());
  el.fs.addEventListener('click', () => fullscreen());
  document.addEventListener('fullscreenchange', () => {
    const on = !!document.fullscreenElement;
    el.fs.innerHTML = on ? ICON.unfs : ICON.fs;
    el.fs.setAttribute('aria-label', on ? 'Exit full screen' : 'Full screen');
  });

  // controls fade out while it plays and the mouse is still
  let idleTimer = 0;
  function wake() {
    document.body.classList.remove('vw-idle');
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => { if (isPlaying() && !dragging && !root.matches(':hover')) document.body.classList.add('vw-idle'); }, 2500);
  }
  for (const ev of ['mousemove', 'pointerdown', 'keydown', 'touchstart']) document.addEventListener(ev, wake, { passive: true });

  /* ---------- every frame ---------- */
  let shown = '';
  function tick() {
    requestAnimationFrame(tick);
    const { k, st } = state();
    // the player's own measure of the mounted frame is the truth
    if (st && Math.abs(st.total - scenes[k].total) > 0.01) { scenes[k].total = st.total; layout(); }
    if (pending) {
      if (performance.now() > pending.until || k !== pending.k) pending = null;
      else if (st && st.t < pending.t - 0.4) P().seek(pending.t);  // audio jumped back to 0 before it had loaded
    }
    const T = now(), pct = duration ? T / duration * 100 : 0;
    el.fill.style.width = `${pct.toFixed(3)}%`;
    el.knob.style.left = `${pct.toFixed(3)}%`;
    el.time.textContent = `${fmt(T)} / ${fmt(duration)}`;
    const label = k >= 0 ? `${k + 1} / ${scenes.length} · ${scenes[k].title}` : (V.title || '');
    if (label !== shown) { el.frame.textContent = label; shown = label; }
    const playing = isPlaying(), atEnd = st && st.ended && k === last();
    const icon = playing ? 'pause' : atEnd ? 'replay' : 'play';
    if (el.play.dataset.icon !== icon) {
      el.play.dataset.icon = icon;
      el.play.innerHTML = ICON[icon];
      el.play.setAttribute('aria-label', playing ? 'Pause' : atEnd ? 'Play again' : 'Play');
    }
    if (!playing) document.body.classList.remove('vw-idle');
  }

  if (Reveal.isReady()) init(); else Reveal.on('ready', init);
})();
