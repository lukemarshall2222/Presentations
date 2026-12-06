/* F14 · Pause and try: what kind? */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.TFT, { t, box, pill, term } = D;
  // [expression, its kind (or sort), floor]
  const Q = [['λα : ∗ → ∗. α', '(∗ → ∗) → (∗ → ∗)', '3'], [O.TT, '∗ → (∗ → ∗) → ∗', '3'], ['(∗ → ∗) → ∗', '□', '4']];
  const RX = 920, RY = 470, RR = 34, RC = 2 * Math.PI * RR;

  G.SCENES.F14 = {
    title: 'Pause and try: what kind?',
    defaults: { duration: 29.447, cues: { pause: 11.28, first: 16.327, second: 20.967, third: 25.527 } },
    svg: () =>
      `<g id="hd">${t(500, 60, 'what kind (or sort) is each?', { a: 'middle', s: 20, w: 700 })}</g>` +
      `<g id="flc">${t(899, 94, 'floor', { a: 'middle', s: 11, c: 'q', w: 700 })}</g>` +
      Q.map(([e], i) => `<g id="c${i}"><g id="cb${i}">${box(60, 100 + i * 105, 880, 80, 'k', { fo: 0.04 })}</g>` +
        `<g id="e${i}">${term(90, 150 + i * 105, e + ' :', { s: 22 })}</g>` +
        `<g id="s${i}">${box(600, 116 + i * 105, 270, 48, 'q', { fo: 0.04, dash: 1 })}</g></g>`).join('') +
      Q.map(([, k, fl], i) => `<g id="a${i}">${O.ty(735, 148 + i * 105 + (k === '□' ? 2 : 0), k, { s: k === '□' ? 28 : 21, a: 'middle' })}</g>` +
        `<g id="fl${i}">${pill(882, 126 + i * 105, fl, 'q', { s: 13, w: 34, h: 28 })}</g>`).join('') +
      // the pause ring: a faint track, the draining arc, a pause sign, then 3, 2, 1
      `<g id="ring"><circle cx="${RX}" cy="${RY}" r="${RR}" fill="#16181d" stroke="${D.col('a')}" stroke-width="5" opacity=".2"/>` +
      `<circle id="rf" cx="${RX}" cy="${RY}" r="${RR}" fill="none" stroke="${D.col('a')}" stroke-width="5" stroke-linecap="round" stroke-dasharray="${RC.toFixed(1)}" stroke-dashoffset="0" transform="rotate(-90 ${RX} ${RY})"/>` +
      `<g id="pz"><rect x="${RX - 11}" y="${RY - 13}" width="8" height="26" rx="2" fill="${D.col('a')}"/><rect x="${RX + 3}" y="${RY - 13}" width="8" height="26" rx="2" fill="${D.col('a')}"/></g>` +
      ['3', '2', '1'].map((n, i) => `<g id="dg${i}" opacity="0">${t(RX, RY + 12, n, { a: 'middle', s: 32, c: 'a', w: 800 })}</g>`).join('') + '</g>' +
      `<g id="pl">${t(860, 482, 'pause', { a: 'end', s: 16, c: 'a', w: 700 })}</g>`,

    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = 29.447;
      const fitP = l => Math.max(1.61, Math.floor(l / 1.6) * 1.6 + 0.01);

      // the question and the three cards
      A.pop(tl, $('#hd'), 0.1, { from: 0.7, d: 0.45 });
      sfx('pop', 0.1, 0.35);
      const each = at('each', 0, 2.2);
      [0, 1, 2].forEach(i => {
        tl.from($(`#c${i}`), { x: -40, opacity: 0, duration: 0.45, ease: 'power2.out' }, each - 0.6 + i * 0.18);
      });
      sfx('flip', each - 0.6, 0.35);

      // each card lights as it is named: the border brightens, its type wires draw
      const named = [at('first', 3, 3.72), at('second', 5, 6.24), at('third', 8, 8.96)];
      named.forEach((tt, i) => {
        tl.to($(`#cb${i} rect`), { attr: { stroke: D.col('i') }, duration: 0.25, yoyo: true, repeat: 1, repeatDelay: 1.1 }, tt - 0.1);
        tl.from($(`#e${i}`), { scale: 0.94, transformOrigin: '0% 50%', duration: 0.35, ease: 'back.out(2)' }, tt - 0.1);
        A.wires(tl, $(`#e${i}`), tt);
      });
      // "itself a kind": the third expression glows rose
      const kind1 = at('kind', 9, 10.32);
      tl.to($('#e2 .glyphs'), { opacity: 0.45, duration: 0.25, yoyo: true, repeat: 1 }, kind1);

      // empty slots breathe while they wait
      [0, 1, 2].forEach(i => A.pulse(tl, $(`#s${i}`), 2.2 + i * 0.25, fitP(9 - i * 0.25), { to: 0.45 }));

      // the pause: ring pops on "Pause", then drains through the real silence, 3, 2, 1
      const p = cue.pause;
      A.pop(tl, $('#ring'), p, { d: 0.4 });
      A.fadeIn(tl, $('#pl'), p + 0.1, 0.35);
      sfx('pop', p, 0.4);
      const c0 = at('out', p, 12.88) + 0.37, c1 = cue.first - 0.03, step = (c1 - c0) / 3;
      tl.to($('#pz'), { opacity: 0.35, duration: 0.45, yoyo: true, repeat: 1 }, p + 0.5);
      tl.to($('#pz'), { opacity: 0, scale: 0.5, transformOrigin: '50% 50%', duration: 0.15 }, c0 - 0.15);
      tl.to($('#rf'), { attr: { 'stroke-dashoffset': RC }, duration: c1 - c0, ease: 'none' }, c0);
      [0, 1, 2].forEach(k => {
        const tk = c0 + k * step;
        tl.fromTo($(`#dg${k}`), { opacity: 0, scale: 1.6, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: 0.2, ease: 'power2.out', immediateRender: false }, tk);
        tl.to($(`#dg${k}`), { opacity: 0, duration: 0.15 }, tk + step - 0.15);
        sfx('tick', tk, 0.45);
      });
      // the slots glow brighter during the wait
      [0, 1, 2].forEach(i => tl.to($(`#s${i} rect`), { attr: { 'fill-opacity': 0.16 }, duration: 0.5, yoyo: true, repeat: 1, repeatDelay: c1 - c0 - 1.1 }, c0));
      tl.to($('#ring'), { scale: 0.3, opacity: 0, transformOrigin: '50% 50%', duration: 0.3, ease: 'power2.in' }, c1);
      tl.to($('#pl'), { opacity: 0, duration: 0.3 }, c1);

      // the answers write themselves in, glyph by glyph, as each "star" and "to" is spoken
      const answer = (i, from, hint) => {
        const ws = (n ? n.words : []).filter(w => w.s >= from - 0.01 && /^(star|to|box)$/.test(w.w.toLowerCase().replace(/[^a-z]/g, '')));
        const gl = [...$$(`#a${i} .gl`)], src = [...Q[i][1]].filter(c => c !== ' ');
        const T = []; let k = 0;
        src.forEach((c, j) => { T[j] = /[∗→□]/.test(c) ? (ws[k] ? ws[k++].s : hint + j * 0.2) : null; });
        // brackets: an opening one comes with the glyph after it, a closing one with the glyph before it
        for (let j = 0; j < T.length; j++) if (T[j] == null && src[j] === ')') T[j] = T[j - 1];
        for (let j = T.length - 1; j >= 0; j--) if (T[j] == null) T[j] = T[j + 1];
        gl.forEach((g, j) => tl.from(g, { opacity: 0, scale: 1.7, transformOrigin: '50% 50%', duration: 0.22, ease: 'power2.out' }, T[j] - 0.06));
        return T[T.length - 1];
      };
      const floor = (i, tt) => {
        A.pop(tl, $(`#fl${i}`), tt, { d: 0.4 });
        tl.to($(`#s${i} rect`), { attr: { 'stroke-dasharray': '0' }, duration: 0.01 }, tt);
        sfx('blip', tt, 0.4);
      };
      const lit = (i, tt) => {
        tl.to($(`#cb${i} rect`), { attr: { stroke: D.col('q') }, duration: 0.3 }, tt - 0.1);
        tl.to($(`#s${i} rect`), { attr: { 'fill-opacity': 0.2 }, duration: 0.3, yoyo: true, repeat: 1 }, tt - 0.1);
      };
      const unlit = (i, tt) => tl.to($(`#cb${i} rect`), { attr: { stroke: D.col('k') }, duration: 0.4 }, tt);

      // first: (∗ → ∗) → (∗ → ∗), floor 3
      lit(0, cue.first);
      const e0 = answer(0, cue.first + 0.5, 17.6);
      sfx('flip', 17.5, 0.3);
      A.fadeIn(tl, $('#flc'), e0 + 0.25, 0.3);
      floor(0, e0 + 0.3);
      unlit(0, cue.second - 0.2);

      // second: ∗ → (∗ → ∗) → ∗, floor 3
      lit(1, cue.second);
      const e1 = answer(1, cue.second + 0.5, 22.1);
      floor(1, e1 + 0.3);
      unlit(1, cue.third - 0.2);

      // third: a kind, so its type is □ (the top floor)
      lit(2, cue.third);
      const kind2 = at('kind', cue.third, 26.93);
      tl.to($('#e2 .glyphs'), { scale: 1.08, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1 }, kind2);
      const bx = at('box', cue.third, 28.81);
      tl.from($('#a2'), { y: -50, opacity: 0, duration: 0.4, ease: 'bounce.out' }, bx - 0.35);
      sfx('chime', bx, 0.45);
      floor(2, bx + 0.15);

      // idle: the floor pills breathe once they are in
      A.pulse(tl, $('#fl0'), e0 + 0.9, fitP(cue.third - e0 - 1), { to: 0.6 });
      A.pulse(tl, $('#a1'), e1 + 0.7, fitP(Math.min(dur - e1 - 0.8, 4.8)), { to: 0.7 });
      tl.to({}, { duration: 0.01 }, Math.min(dur + 0.4, bx + 0.6));
    },
  };
})(window);
