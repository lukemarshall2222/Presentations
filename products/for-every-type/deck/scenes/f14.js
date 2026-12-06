/* F14 · Five ways to build */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.FET, { t, box, term } = D;
  const GR = 'T₂ = V | T₂ → T₂ | Πα : ∗. T₂';
  const CARDS = [['variable', 'x', 'd'], ['application', 'M N', 'a'], ['type application', 'M B', 'f'], ['abstraction', 'λx : σ. M', 'b'], ['type abstraction', 'λα : ∗. M', 'f']];
  const cx = i => 45 + i * 185;
  const L1 = 'Πα, β : ∗. α → β → α', L2 = 'Πα : ∗. Πβ : ∗. α → β → α';

  G.SCENES.F14 = {
    title: 'Five ways to build',
    defaults: { duration: 30.16, cues: { terms: 8.56, vars: 19.84, runs: 27.6 } },
    svg: () =>
      `<g id="gram">${term(500, 65, GR, { s: 28, a: 'middle', type: true })}</g>` +
      `<g id="big">${t(500, 330, 'λ2', { a: 'middle', s: 120, c: 'f', w: 800 })}</g>` +
      CARDS.map((_, i) => `<g id="ph${i}">${box(cx(i), 120, 170, 100, 'k', { fo: 0, dash: 1, sw: 1.5 })}</g>`).join('') +
      CARDS.map(([nm, ex, c], i) => {
        const x = cx(i);
        return `<g id="cd${i}">` + box(x, 120, 170, 100, c, { fo: 0.12 }) + t(x + 85, 148, nm, { a: 'middle', s: 14, c, w: 700 }) +
          term(x + 85, 195, ex, { s: ex.length > 4 ? 19 : 26, a: 'middle', wires: false, mark: ex === 'M B' ? { 2: 't' } : {} }) + '</g>';
      }).join('') +
      `<g id="twin">${t(500, 250, 'first order, and its second-order twin', { a: 'middle', s: 13, c: 'd' })}</g>` +
      `<g id="vh">${t(500, 320, 'two kinds of variables:', { a: 'middle', s: 16, c: 'd' })}</g>` +
      `<g id="tv">${term(330, 360, 'x, y, …', { s: 22, a: 'middle', wires: false })}${t(330, 390, 'term variables', { a: 'middle', s: 13, c: 'd' })}</g>` +
      `<g id="yv">${term(670, 360, 'α, β, …', { s: 22, a: 'middle', type: true })}${t(670, 390, 'type variables', { a: 'middle', s: 13, c: 'd' })}</g>` +
      `<g id="r1">${term(290, 470, L1, { s: 20, a: 'middle', type: true })}</g>` +
      `<g id="rm">${t(500, 470, 'means', { a: 'middle', s: 14, c: 'd' })}</g>` +
      `<g id="r2">${term(730, 470, L2, { s: 20, a: 'middle', type: true })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 30.16;
      const gl = (root, a, b) => [...$$(`${root} .gl`)].filter(e => +e.dataset.i >= a && +e.dataset.i <= b);

      // "the whole system, called lambda two"
      tl.from($('#big'), { scale: 0.6, opacity: 0, svgOrigin: '500 290', duration: 0.6, ease: 'back.out(2)' }, 0.1);
      sfx('shimmer', 0.2, 0.35);
      tl.to($('#big'), { scale: 1.06, svgOrigin: '500 290', duration: 0.5, yoyo: true, repeat: 1, ease: 'sine.inOut' }, at('lambda', 1, 2.16));
      tl.to($('#big'), { opacity: 0, scale: 0.85, svgOrigin: '500 290', duration: 0.5 }, cue.terms - 0.6);

      // the type grammar, a piece per spoken word; the Π part arrives teal and glows
      A.fadeIn(tl, gl('#gram', 0, 4), 0.3, 0.4);
      const tv = at('type', 3, 4.64), ar = at('arrows,', tv, 5.92), pi = at('pi-types.', ar, 7.28);
      A.pop(tl, gl('#gram', 5, 5), tv, { d: 0.4 });
      tl.from(gl('#gram', 7, 15), { opacity: 0, y: 10, duration: 0.4, stagger: 0.04, ease: 'power2.out' }, ar - 0.1);
      tl.from(gl('#gram', 17, 28), { opacity: 0, x: 30, duration: 0.5, stagger: 0.03, ease: 'power3.out' }, pi - 0.15);
      sfx('pop', pi, 0.4);
      tl.to(gl('#gram', 19, 24), { scale: 1.25, transformOrigin: '50% 60%', duration: 0.25, yoyo: true, repeat: 1, stagger: 0.04 }, pi + 0.45);

      // step 1: five shapes; dashed spaces first, then each card lands as it is named
      const ct = cue.terms;
      CARDS.forEach((_, i) => tl.from($(`#ph${i}`), { opacity: 0, y: 12, duration: 0.35 }, ct + 0.05 + i * 0.1));
      sfx('tick', ct + 0.1, 0.3);
      const v = at('variable;', ct, 10.72), ap = at('application,', v, 12.4), ty = at('type;', ap, 14.48);
      const ab = at('abstraction,', ty, 16.16), ty2 = at('type.', ab, 18.8);
      const land = [v - 0.15, ap - 0.15, ty - 0.35, ab - 0.15, ty2 - 0.35];
      [0, 1, 3].forEach(i => {
        tl.from($(`#cd${i}`), { y: -24, opacity: 0, duration: 0.45, ease: 'back.out(1.6)' }, land[i]);
        sfx('flip', land[i], 0.35);
      });
      // the teal twins slide out from behind their first-order card
      [2, 4].forEach(i => {
        tl.from($(`#cd${i}`), { x: -185, opacity: 0, duration: 0.6, ease: 'power3.out' }, land[i]);
        tl.to($(`#cd${i} rect`), { attr: { 'fill-opacity': 0.4 }, duration: 0.3, yoyo: true, repeat: 1 }, land[i] + 0.55);
        sfx('whoosh', land[i], 0.35);
      });
      CARDS.forEach((_, i) => tl.to($(`#ph${i}`), { opacity: 0, duration: 0.2 }, land[i] + 0.3));
      A.fadeUp(tl, $('#twin'), ty2 + 0.4, { y: 8 });

      // step 2: two kinds of variables
      const cv = cue.vars;
      A.fadeUp(tl, $('#vh'), cv, { y: 8 });
      const tm = at('term', cv, 22.2), tp = at('type', tm, 24.56);
      A.fadeUp(tl, $('#tv'), tm - 0.1);
      A.fadeUp(tl, $('#yv'), tp - 0.1);
      sfx('blip', tm, 0.3); sfx('blip', tp, 0.3);
      // the variable card glows with "term variables", the type cards with "type variables"
      tl.to($('#cd0 rect'), { attr: { 'fill-opacity': 0.4 }, duration: 0.3, yoyo: true, repeat: 1 }, tm);
      tl.to($$('#cd2 rect, #cd4 rect'), { attr: { 'fill-opacity': 0.4 }, duration: 0.3, yoyo: true, repeat: 1 }, tp);
      const xs = [at('x', tm, 23.36), at('y,', tm, 23.84)], gs = [at('alpha', tp, 26), at('beta.', tp, 26.64)];
      [[xs[0], 0], [xs[1], 3]].forEach(([w, i]) => tl.to($(`#tv .gl[data-i="${i}"]`), { scale: 1.35, transformOrigin: '50% 60%', duration: 0.18, yoyo: true, repeat: 1 }, w));
      [[gs[0], 0], [gs[1], 3]].forEach(([w, i]) => tl.to($(`#yv .gl[data-i="${i}"]`), { scale: 1.35, transformOrigin: '50% 60%', duration: 0.18, yoyo: true, repeat: 1 }, w));

      // step 3: runs of binders written together, and what that means
      const cr = cue.runs;
      A.typeTerm(tl, $('#r1'), cr, { per: 0.03 });
      sfx('type', cr, 0.3);
      A.wires(tl, $('#r1'), cr + 0.6, { only: 'type', d: 0.4, stagger: 0.06 });
      A.fadeIn(tl, $('#rm'), at('binders', cr, 28.24), 0.3);
      const wr = at('written', cr, 29.04) - 0.2;
      tl.from($$('#r2 .gl'), { opacity: 0, x: -20, duration: 0.3, stagger: 0.025, ease: 'power2.out' }, wr);
      A.wires(tl, $('#r2'), wr + 0.6, { only: 'type', d: 0.4, stagger: 0.06 });
      sfx('whoosh', wr, 0.3);

      // gentle life: the teal Π of the grammar breathes while the cards come in
      A.pulse(tl, gl('#gram', 19, 24), 9, 9.6, { to: 0.6 });
      A.bob(tl, $('#vh'), 20.6, 8.4, 2);
      tl.to({}, { duration: 0.01 }, dur + 0.3);
    },
  };
})(window);
