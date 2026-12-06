/* Plays one scene per slide: builds its SVG and GSAP timeline, and keeps the timeline
   locked to the narration audio clock (audio.currentTime drives tl.time()).
   Without narration it runs on a wall clock using the scene's default cue times.
   Sound effects are events on the same clock: a scene calls sfx(name, time, gain) and the
   player fires each one as the playhead crosses it while playing (never when scrubbing). */
{
  const SCENES = window.SCENES, NARR = window.NARR || {};
  const $id = id => document.getElementById(id);
  const ui = { bar: $id('uiBar'), fill: $id('uiBarFill'), ticks: $id('uiBarTicks'), cap: $id('uiCap'), gate: $id('uiGate'), state: $id('uiState') };
  const opts = { auto: true, captions: false, sfx: true, sfxGain: 0.5 };
  const SFX = {};
  for (const name of window.SFX_LIST || []) { const a = new Audio(`sfx/${name}.mp3`); a.preload = 'auto'; SFX[name] = a; }
  const playSfx = (name, gain) => {
    if (!opts.sfx || !SFX[name]) return;
    const a = SFX[name].cloneNode();
    a.volume = Math.min(1, gain * opts.sfxGain);
    a.play().catch(() => {});
  };
  let cur = null, last = performance.now();

  const norm = s => s.toLowerCase().replace(/[^a-z0-9-]/g, '');

  function mount(section) {
    unmount();
    const id = section && section.dataset.scene;
    ui.bar.hidden = !id;
    if (!id) return;
    const sc = SCENES[id], n = NARR[id] || null;
    const svg = section.querySelector('svg.stage');
    svg.innerHTML = `<g class="world">${sc.svg()}</g>`;
    const cue = Object.assign({}, sc.defaults.cues, n ? n.cues : {});
    const events = [];
    const ctx = {
      svg, cue, n,
      sfx: (name, t, gain = 1) => { if (!SFX[name]) console.warn(`unknown sfx ${name}`); events.push({ name, t, gain }); },
      $: s => svg.querySelector(s),
      $$: s => [...svg.querySelectorAll(s)],
      // time a word is spoken (first match at or after `after`), else the fallback
      at: (word, after = 0, fb = after) => {
        const hit = n && n.words.find(w => w.s >= after - 0.01 && norm(w.w) === norm(word));
        return hit ? hit.s : fb;
      },
    };
    const tl = gsap.timeline({ paused: true });
    sc.build(tl, ctx);
    const audio = n ? new Audio(`audio/${id}.mp3`) : null;
    if (audio) audio.preload = 'auto';
    const total = Math.max(n ? n.duration : sc.defaults.duration, tl.duration()) + 0.3;
    cur = { id, tl, audio, total, t: 0, playing: false, ended: false, n, events, lastT: -0.01 };
    tl.time(0);
    ui.ticks.innerHTML = Object.entries(cue).map(([k, v]) => `<i style="left:${(v / total * 100).toFixed(2)}%" title="${k} · ${v.toFixed(1)} s"></i>`).join('');
    ui.state.textContent = n ? `${id} · ${n.voice || "george"} · ${n.model} · ${n.duration.toFixed(1)} s` : `${id} · no narration (default timing)`;
    play();
  }

  function unmount() {
    if (!cur) return;
    pause();
    cur.tl.kill();
    cur = null;
  }

  function play() {
    if (!cur || cur.playing) return;
    if (cur.ended) seek(0);
    cur.playing = true;
    last = performance.now();
    if (cur.audio && cur.t < (cur.audio.duration || cur.n.duration)) {
      cur.audio.play().then(() => { ui.gate.hidden = true; }).catch(err => { if (err && err.name === 'NotAllowedError') { cur.playing = false; ui.gate.hidden = false; } });
    }
  }

  function pause() {
    if (!cur) return;
    cur.playing = false;
    if (cur.audio) cur.audio.pause();
  }

  function seek(t) {
    if (!cur) return;
    cur.t = Math.max(0, Math.min(t, cur.total));
    cur.ended = false;
    if (cur.audio && cur.audio.readyState > 0) cur.audio.currentTime = Math.min(cur.t, cur.audio.duration);
    cur.tl.time(Math.min(cur.t, cur.tl.duration()));
  }

  function frame(now) {
    requestAnimationFrame(frame);
    const dt = (now - last) / 1000;
    last = now;
    if (!cur) return;
    if (cur.playing) {
      // while narration is playing, its clock is the truth; after it ends, keep counting
      if (cur.audio && !cur.audio.paused && !cur.audio.ended) cur.t = cur.audio.currentTime;
      else cur.t += dt;
      if (cur.t >= cur.total) {
        cur.t = cur.total; cur.playing = false; cur.ended = true;
        const id = cur.id;
        if (opts.auto) setTimeout(() => { if (cur && cur.id === id && cur.ended && opts.auto) Reveal.next(); }, 200);
      }
    }
    // fire sound effects the playhead just crossed; a big jump (seek, hidden tab) fires nothing
    if (cur.playing && cur.t > cur.lastT && cur.t - cur.lastT < 0.5) {
      for (const e of cur.events) if (e.t > cur.lastT && e.t <= cur.t) playSfx(e.name, e.gain);
    }
    cur.lastT = cur.t;
    cur.tl.time(Math.min(cur.t, cur.tl.duration()));
    ui.fill.style.width = `${(cur.t / cur.total * 100).toFixed(2)}%`;
    if (opts.captions && cur.n) {
      const ws = cur.n.words;
      let i = -1;
      for (let k = 0; k < ws.length && ws[k].s <= cur.t; k++) i = k;
      let a = i, b = i;
      while (a > 0 && !/[.?!:]$/.test(ws[a - 1].w)) a--;
      while (b >= 0 && b < ws.length - 1 && !/[.?!:]$/.test(ws[b].w)) b++;
      ui.cap.textContent = i < 0 ? '' : ws.slice(a, b + 1).map((w, k) => (a + k <= i ? w.w : '')).join(' ').trim();
    }
  }
  requestAnimationFrame(frame);

  ui.bar.addEventListener('click', e => {
    if (!cur) return;
    const r = ui.bar.getBoundingClientRect();
    seek((e.clientX - r.left) / r.width * cur.total);
  });
  ui.gate.addEventListener('click', () => play());

  const toggle = () => (cur && cur.playing ? pause() : play());
  window.Player = {
    mount, play, pause, seek, toggle,
    get state() { return cur && { id: cur.id, t: cur.t, total: cur.total, playing: cur.playing, ended: cur.ended }; },
    opts,
    keys: {
      32: toggle,
      82: () => seek(0) || play(),
      78: () => { opts.auto = !opts.auto; flash(`auto-advance ${opts.auto ? 'on' : 'off'}`); },
      67: () => { opts.captions = !opts.captions; ui.cap.hidden = !opts.captions; flash(`captions ${opts.captions ? 'on' : 'off'}`); },
      72: () => document.body.classList.toggle('clean'),
      77: () => { opts.sfx = !opts.sfx; flash(`sound effects ${opts.sfx ? 'on' : 'off'}`); },
    },
  };

  function flash(msg) {
    ui.state.dataset.msg = msg;
    ui.state.classList.add('msg');
    clearTimeout(flash.t);
    flash.t = setTimeout(() => ui.state.classList.remove('msg'), 1400);
  }
}
