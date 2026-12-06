/* F15 · The logic it's written in */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, line, pill } = D;
  const CW = 16 * 0.6; // mono advance at 16 px
  // tokens of a mono line, each placed at its column so they can pop one by one
  const toks = (cls, x, y, parts) => parts.map(([s, col, sep]) =>
    `<g class="${cls}${sep ? ' sep' : ''}">${t((x + col * CW).toFixed(1), y, s, { s: 16, m: 1, c: 'b' })}</g>`).join('');

  G.SCENES.F15 = {
    title: 'The logic it\'s written in',
    defaults: { duration: 29, cues: { ops: 7.28, quant: 12.88, callback: 22.8 } },
    svg: () =>
      D.railG('rail', G.RAIL.pmc, -1) +
      `<g id="card">${box(60, 80, 520, 330, 'b', { fo: 0.06 })}</g>` +
      `<g id="ttl">${t(80, 112, 'the logic (paper Fig. 6)', { s: 15, c: 'b', w: 800 })}</g>` +
      `<g id="lTy">${t(80, 150, 'types', { s: 13, c: 'd', w: 700 })}</g>` +
      toks('ty', 180, 150, [['Int', 0], ['·', 4, 1], ['Real', 6], ['·', 11, 1], ['Bool', 13], ['·', 18, 1], ['enumerations', 20]]) +
      `<g id="lOp">${t(80, 196, 'ops', { s: 13, c: 'd', w: 700 })}</g>` +
      toks('ar', 180, 196, [['+  −  ×  ÷', 0]]) + toks('cmp', 180, 196, [['=  <  ≤  >  ≥', 14]]) +
      toks('bo', 180, 226, [['and', 0], ['·', 4, 1], ['or', 6], ['·', 9, 1], ['not', 11], ['·', 15, 1], ['=>', 17]]) +
      `<g id="lEx">${t(80, 268, 'example', { s: 13, c: 'd', w: 700 })}</g>` +
      `<g class="ex">${t(180, 268, '(<= (* 2.0 customerCredits)', { s: 14, m: 1, c: 'b' })}</g><g class="ex">${t(196, 290, 'feeAfterDiscount)', { s: 14, m: 1, c: 'b' })}</g>` +
      `<g id="fa">${t(678, 200, '∀', { a: 'middle', s: 80, c: 'd', w: 800 })}</g>` +
      `<g id="ex">${t(762, 200, '∃', { a: 'middle', s: 80, c: 'd', w: 800 })}</g>` +
      `<g id="strike">${line(640, 230, 800, 150, 'r', { sw: 5 })}</g>` +
      `<g id="noq">${t(720, 290, 'no quantifiers', { a: 'middle', s: 18, c: 'r', w: 800 })}</g>` +
      `<g id="noq2">${t(720, 316, 'quantifier-free, nonlinear arithmetic', { a: 'middle', s: 13, c: 'd' })}</g>` +
      `<g id="cb">${pill(250, 460, 'same SMT territory as Verus and Creusot · but the "program" was English', 'dv', { s: 14 })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 29.04, rail = $('#rail');
      A.fadeIn(tl, rail, 0, 0.5);
      A.light(tl, rail, 5, 0.6);
      tl.from($('#card'), { scaleY: 0.1, opacity: 0, transformOrigin: '50% 0%', duration: 0.6, ease: 'power3.out' }, 0.3);
      A.type(tl, $('#ttl text'), 0.6, { cps: 40 });

      // types, one per spoken word
      A.fadeUp(tl, $('#lTy'), 1.6, { y: 6 });
      const ty = $$('.ty'), words = [['whole', 2.52], ['real', 3.44], ['true', 4.4], ['named', 5.68]];
      words.forEach(([w, fb], k) => {
        const tt = at(w, 1, fb);
        A.pop(tl, ty[k * 2], tt, { from: 0.3 });
        if (k > 0) A.fadeIn(tl, ty[k * 2 - 1], tt - 0.1, 0.3);
        sfx('pop', tt, 0.3);
      });

      // operators
      A.fadeUp(tl, $('#lOp'), cue.ops - 0.1, { y: 6 });
      const ar = at('arithmetic', cue.ops, 7.52), cmp = at('comparisons', cue.ops, 8.36);
      tl.from($('.ar'), { y: -20, opacity: 0, duration: 0.45, ease: 'bounce.out' }, ar);
      tl.from($('.cmp'), { y: -20, opacity: 0, duration: 0.45, ease: 'bounce.out' }, cmp);
      sfx('tick', ar + 0.1, 0.4);
      sfx('tick', cmp + 0.1, 0.4);
      const bo = $$('.bo');
      [['and', 9.68], ['or', 10.32], ['not', 10.96], ['implies', 11.52]].forEach(([w, fb], k) => {
        const tt = at(w, cmp + 0.5, fb);
        A.pop(tl, bo[k * 2], tt - 0.05, { from: 0.3 });
        if (k > 0) A.fadeIn(tl, bo[k * 2 - 1], tt - 0.15, 0.3);
      });
      sfx('blip', at('and', cmp + 0.5, 9.68), 0.35);

      // no "for all", no "there exists"
      const all = at('all', cue.quant, 13.68), exi = at('exists', all, 15.12);
      tl.from($('#fa'), { y: -260, opacity: 0, duration: 0.6, ease: 'bounce.out' }, all - 0.4);
      tl.from($('#ex'), { y: -260, opacity: 0, duration: 0.6, ease: 'bounce.out' }, exi - 0.4);
      sfx('chomp', all, 0.4);
      sfx('chomp', exi, 0.4);
      const st = exi + 0.45;
      A.draw(tl, $('#strike line'), st, { d: 0.3, ease: 'power2.in' });
      sfx('snip', st + 0.2, 0.55);
      tl.to([$('#fa'), $('#ex')], { x: 3, duration: 0.05, yoyo: true, repeat: 5 }, st + 0.3);
      A.pop(tl, $('#noq'), st + 0.4, { from: 0.5 });
      A.fadeUp(tl, $('#noq2'), st + 0.8, { y: 6 });

      // a real policy rule never needs them
      const pol = at('policies', st, 16.39);
      A.fadeUp(tl, $('#lEx'), pol, { y: 6 });
      $$('.ex text').forEach((tx, i) => A.type(tl, tx, pol + 0.3 + i * 0.8, { cps: 35 }));
      sfx('type', pol + 0.3, 0.3);
      // fast and decisive
      const fast = at('fast', pol, 21.12);
      tl.to($('#card rect'), { attr: { 'stroke-width': 4, 'fill-opacity': 0.14 }, duration: 0.2, yoyo: true, repeat: 1 }, fast);
      sfx('shimmer', fast, 0.35);

      // callback: same territory as Verus and Creusot
      const cb = cue.callback;
      A.pop(tl, $('#cb'), cb, { from: 0.6 });
      A.type(tl, $('#cb text'), cb + 0.2, { cps: 32 });
      sfx('whoosh', cb, 0.4);
      const en = at('english', cb, 28.4);
      tl.to($('#cb'), { scale: 1.06, transformOrigin: '50% 50%', duration: 0.2, yoyo: true, repeat: 1 }, en);
      sfx('ding', en, 0.4);

      // idle motion
      A.bob(tl, $('#fa'), all + 0.8, dur - all - 1.2, 3);
      A.bob(tl, $('#ex'), exi + 0.6, dur - exi - 1, 3);
      tl.fromTo($('#card rect'), { attr: { 'stroke-opacity': 1 } }, { attr: { 'stroke-opacity': 0.55 }, immediateRender: false, duration: 1.1, yoyo: true, repeat: 3, ease: 'sine.inOut' }, 1.5);
    },
  };
})(window);
