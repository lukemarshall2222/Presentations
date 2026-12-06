/* F40 · Curry-style in your compiler */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, term, badge, note } = D;
  // instances of α → α, each a substitution for α
  const INST = [[260, 'nat → nat', 'α := nat'], [470, 'bool → bool', 'α := bool'], [740, '(β → γ) → (β → γ)', 'α := β → γ']];

  G.SCENES.F40 = {
    title: 'Curry-style in your compiler',
    defaults: { duration: 22.88, cues: { inst: 10.88, algo: 14.48 } },
    svg: () =>
      `<g id="hd">${t(500, 48, 'programmers don\'t want to write types: compilers infer them', { a: 'middle', s: 16, c: 'd' })}</g>` +
      `<g id="lx">${term(300, 140, 'λx. x', { s: 40, a: 'middle' })}</g>` +
      `<g id="inf">${D.arrG('iar', 390, 128, 520, 128, 't')}${t(455, 115, 'infer', { a: 'middle', s: 13, c: 't' })}</g>` +
      `<g id="pb">${badge(630, 128, 'α → α', { s: 28 })}</g>` +
      `<g id="pc">${t(630, 182, 'its principal type', { a: 'middle', s: 15, c: 't', w: 700 })}</g>` +
      `<g id="il">${t(500, 232, 'every other type is an instance: substitute for α', { a: 'middle', s: 15 })}</g>` +
      INST.map(([x, ty, sb], i) => `<g id="ib${i}">${badge(x, 275, ty, { s: 17 })}</g><g id="is${i}">${t(x, 314, sb, { a: 'middle', s: 13, c: 't', m: 1 })}</g>`).join('') +
      `<g id="ah">${t(60, 360, 'the algorithm, found independently:', { s: 15, c: 'd' })}</g>` +
      `<text x="60" y="392" font-size="19" fill="#ebe7e0" font-weight="700"><tspan id="n0" fill-opacity="1">Hindley (1969)</tspan><tspan id="n1" fill-opacity="1"> · Curry (1969)</tspan><tspan id="n2" fill-opacity="1"> · Milner (1978)</tspan></text>` +
      `<g id="w1">${t(60, 440, 'Wand (1987): solve equations between types,', { s: 16 })}</g><g id="w2">${t(60, 464, 'using Robinson\'s unification (1965)', { s: 16 })}</g>` +
      `<g id="nt">${note(640, 380, 320, 'like the scheme from earlier:\nx : E, y : E → A, z : A, u : C', { c: 't', s: 14 })}</g>`,

    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = n ? n.duration : 22.88;
      const T = '#b39dff';
      // λx. x, no types written
      A.typeTerm(tl, $('#lx'), 0.3, { per: 0.12 });
      A.wires(tl, $('#lx'), 1.0);
      sfx('type', 0.3, 0.25);
      A.fadeIn(tl, $('#hd'), at('Programmers', 1, 2.88) - 0.1);
      // the compiler works the type out: the principal type
      const wk = at('works', 3, 6.24);
      A.arrow(tl, $('#iar'), wk, 0.6);
      A.fadeIn(tl, $('#inf text'), wk + 0.3);
      sfx('whoosh', wk, 0.25);
      const gen = at('general', wk, 8.4);
      A.pop(tl, $('#pb'), gen);
      sfx('pop', gen, 0.4);
      const pr = at('principal', gen, 9.6);
      A.fadeUp(tl, $('#pc'), pr - 0.1);
      tl.to($('#pb rect'), { attr: { 'fill-opacity': 0.35 }, duration: 0.35, yoyo: true, repeat: 1 }, pr);

      // instances: substitute for α
      const c1 = cue.inst;
      A.fadeUp(tl, $('#il'), c1);
      const alphas = $$('#pb .gl[data-i="0"], #pb .gl[data-i="4"]');
      const span = Math.max(1.8, Math.min(3, at('it.', c1, c1 + 2.9) - c1));
      INST.forEach((_, i) => {
        const ti = c1 + 0.5 + i * span / 2;
        tl.to(alphas, { attr: { fill: '#ffffff' }, duration: 0.2, yoyo: true, repeat: 1 }, ti - 0.2);
        A.pop(tl, $(`#is${i}`), ti, { from: 0.6, d: 0.35 });
        A.pop(tl, $(`#ib${i}`), ti + 0.3);
        sfx('blip', ti + 0.3, 0.3);
      });

      // the algorithm: equations between types, found three times over
      const c2 = cue.algo;
      A.fadeUp(tl, $('#ah'), c2);
      const eq = at('equations', c2, c2 + 1.2);
      A.fadeUp(tl, $('#w1'), eq - 0.2);
      A.fadeUp(tl, $('#w2'), eq + 0.6);
      const hd = at('hand,', eq, c2 + 3.8);
      A.pop(tl, $('#nt'), hd - 0.6, { from: 0.8 });
      sfx('flip', hd - 0.6, 0.3);
      ['Hindley,', 'Curry,', 'Milner.'].forEach((w, i) => {
        const tw = at(w, hd, c2 + 6.4 + i * 0.64);
        tl.from($(`#n${i}`), { attr: { 'fill-opacity': 0 }, duration: 0.3 }, tw - 0.15);
        sfx('tick', tw - 0.1, 0.3);
      });

      // gentle idle motion
      A.bob(tl, $('#pb'), pr + 0.8, Math.max(1.4, c1 - pr - 0.6), 2);
      A.bob(tl, $('#nt'), hd + 0.4, Math.max(1.4, dur - hd - 0.6), 2);
      tl.to({}, { duration: 0.01 }, dur + 1.2);
    },
  };
})(window);
