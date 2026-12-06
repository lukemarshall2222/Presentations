/* F34 · The trust tower */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, line, bubble } = D;
  const BL = [['the policy document', 'p', 440], ['the policy model', 'b', 380], ['the 3 translations', 'v', 320], ['SMT solver', 'g', 200]];
  const SIDE = [[560, 476, 'consistent? unambiguous?', 'd'], [530, 400, 'vetting earns this block', 'b'], [500, 324, 'agree by meaning?', 'v'], [440, 248, 'mechanical', 'g']];
  const H = 70, GAP = 6, CX = 330, BASE = 520;
  const by = i => BASE - (i + 1) * (H + GAP);

  G.SCENES.F34 = {
    title: 'The trust tower',
    defaults: { duration: 38.4, cues: { model: 7.12, trans: 12.48, solver: 15.6, crack: 21.28, lean: 33.76 } },
    svg: () =>
      `<g id="ground">${line(60, 522, 640, 522, 'k', { sw: 2 })}</g>` +
      `<g id="tower">` + BL.map(([l, c, w], i) => `<g class="blk" id="b${i}">${box(CX - w / 2, by(i), w, H, c, { fo: 0.2, l, ls: 14 })}</g>`).join('') +
      `<g id="crack"><path d="M200 368 l12 15 l-9 12 l15 19 l-6 12 l6 12" fill="none" stroke="#ff6b6b" stroke-width="3" stroke-linejoin="round"/></g></g>` +
      SIDE.map(([x, y, s, c], i) => `<g class="side" id="s${i}">${t(x, y, s, { s: 14, c })}</g>`).join('') +
      `<g id="q">${bubble(560, 120, 280, 'Is the 10% tax charged\non the credits too?', { side: 'u', s: 14 })}</g>` +
      `<g id="lean"><g transform="translate(880 520)">${D.tower(0, 0, [['your model', 'b', 150], ['Lean kernel', 'g', 100]], { h: 36 })}</g>` +
        `${t(880, 410, 'Three Ways: Lean', { a: 'middle', s: 12, c: 'd' })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 38.4;
      A.draw(tl, $('#ground line'), 0.3, { d: 0.6 });

      // a block drops from above, lands with a squash; the blocks below dip
      const drop = (i, at0) => {
        const el = $(`#b${i}`), bottom = by(i) + H;
        tl.from(el, { y: -(by(i) + H + 20), opacity: 0, duration: 0.5, ease: 'power3.in' }, at0);
        tl.to(el, { scaleY: 0.86, scaleX: 1.04, svgOrigin: `${CX} ${bottom}`, duration: 0.09, yoyo: true, repeat: 1, ease: 'power1.out' }, at0 + 0.5);
        for (let k = 0; k < i; k++) tl.to($(`#b${k}`), { y: 3, duration: 0.09, yoyo: true, repeat: 1 }, at0 + 0.5);
        sfx('door', at0 + 0.5, 0.4);
      };
      const side = (i, at0) => {
        tl.from($(`#s${i}`), { x: -14, opacity: 0, duration: 0.4, ease: 'power2.out' }, at0);
        A.type(tl, $(`#s${i} text`), at0, { cps: 30 });
      };

      // 1: the document
      drop(0, at('document', 2, 3.84) - 0.5);
      side(0, at('consistent', 4, 5.92) - 0.3);
      // 2: the policy model
      drop(1, at('policy', cue.model, 7.76) - 0.3);
      side(1, at('vetting', cue.model, 11.12) - 0.2);
      // 3: the translations
      drop(2, at('translations', cue.trans, 12.88) - 0.4);
      side(2, at('checked', cue.trans, 14.16) - 0.1);
      // 4: the solver, small
      drop(3, at('solver', cue.solver, 16.72) - 0.45);
      side(3, at('mechanical', cue.solver, 18.4) - 0.1);
      const sm = at('smallest', cue.solver, 20.24);
      tl.to($('#b3'), { scale: 0.92, svgOrigin: `${CX} ${by(3) + H}`, duration: 0.18, yoyo: true, repeat: 1 }, sm);
      sfx('blip', sm, 0.35);

      // a crack runs through the policy model; the question bubble
      const c = cue.crack, ck = at('crack', c, 22.48);
      A.draw(tl, $('#crack path'), ck - 0.2, { d: 0.45, ease: 'power2.in' });
      A.shake(tl, $('#tower'), ck + 0.2, 3);
      sfx('snip', ck + 0.1, 0.6);
      const isq = at('Is', ck, 23.36);
      A.pop(tl, $('#q'), isq - 0.1, { from: 0.8, d: 0.4 });
      $$('#q tspan').forEach((s, i) => A.type(tl, s, isq + 0.1 + i * 0.9, { d: 0.85 }));
      sfx('type', isq + 0.1, 0.3);
      // "the model's reading decides": block 2 flashes; "heavily depends on the policy model": the tower leans on it
      const rd = at('decides', isq, 27.0);
      tl.to($('#b1 rect'), { attr: { 'fill-opacity': 0.45 }, duration: 0.25, yoyo: true, repeat: 3 }, rd - 0.3);
      const dep = at('depends', rd, 31.28);
      tl.to($$('#b2, #b3'), { rotation: 1.6, svgOrigin: `${CX} ${by(1)}`, duration: 0.4, yoyo: true, repeat: 3, ease: 'sine.inOut' }, dep - 0.3);
      tl.to($('#crack path'), { attr: { 'stroke-width': 5 }, duration: 0.3, yoyo: true, repeat: 3 }, dep - 0.3);
      sfx('tick', dep - 0.3, 0.35);

      // Lean's mini tower slides in; this one has a much softer bottom
      const l = cue.lean;
      tl.from($('#lean'), { x: 160, opacity: 0, duration: 0.7, ease: 'back.out(1.4)' }, l);
      sfx('whoosh', l, 0.4);
      const soft = at('softer', l, 37.28);
      tl.to($('#b0'), { scaleY: 0.9, scaleX: 1.03, svgOrigin: `${CX} ${BASE - GAP}`, duration: 0.18, yoyo: true, repeat: 3, ease: 'sine.inOut' }, soft - 0.2);
      tl.to($$('#b1, #b2, #b3, #crack'), { y: 6, duration: 0.18, yoyo: true, repeat: 3, ease: 'sine.inOut' }, soft - 0.2);

      // idle: the question bubble and the Lean tower bob
      A.bob(tl, $('#q'), isq + 2.2, dur - isq - 3.6, 2);
      A.bob(tl, $('#lean'), l + 0.9, dur - l - 2.1, 2);
      tl.to($('#s3 text'), { opacity: 0.6, duration: 0.8, yoyo: true, repeat: 3 }, 19.4);
    },
  };
})(window);
