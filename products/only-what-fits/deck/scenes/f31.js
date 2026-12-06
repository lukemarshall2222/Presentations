/* F31 · β with types */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.OWF, { t, term, badge, arr } = D;
  const RULE = '(λx : σ. M)N →β M[x := N]';
  // the diamond, laid out exactly as D.diamond(500, 160, 520, 250, …, { terms: true, s: 17 }) does, in parts
  const S = 17, TOP = O.TWO_T, LT = '(λy : α → β. yv)z', RT = '(λx : α. zx)v', BT = 'zv';
  const YT = 160, YM = 160 + 125 + S * 0.35, YB = 160 + 250 + S * 0.35;
  const P = { top: [500, YT, TOP], l: [240, YM, LT], r: [760, YM, RT], b: [500, YB, BT] };
  const X = (k, i) => O.at(P[k][0], P[k][2], i, S);

  G.SCENES.F31 = {
    title: 'β with types',
    defaults: { duration: 20.96, cues: { paths: 6.32, badges: 9.36, cr: 14.72 } },
    svg: () =>
      `<g id="rule">${term(500, 62, RULE, { s: 28, a: 'middle', wires: false, hl: [[0, 12, 'a']] })}</g>` +
      `<text id="drop" x="${O.at(500, RULE, 5, 28)}" y="62" font-size="28" fill="#b39dff" text-anchor="middle" font-weight="500" class="mono" xml:space="preserve">: σ</text>` +
      `<g id="rc">${t(500, 98, 'the type annotation is simply dropped', { a: 'middle', s: 14, c: 'd' })}</g>` +
      `<g id="ctx">${t(40, 150, 'context:', { s: 14, c: 's', w: 700 })}${term(102, 150, 'v : α, z : α → β', { s: 16, wires: false })}</g>` +
      Object.entries(P).map(([k, [x, y, src]]) => `<g id="t${k}">${term(x, y, src, { s: S, a: 'middle', wires: false, ink: k === 'b' ? 'g' : undefined })}</g>`).join('') +
      D.arrG('al', 470, 172, 270, 268, 'i') + D.arrG('ar', 530, 172, 730, 268, 'i') +
      `<g id="dl">${arr(270, 302, 470, 391, 'g', { dash: 1 })}</g><g id="dr">${arr(730, 302, 530, 391, 'g', { dash: 1 })}</g>` +
      `<g id="fx"></g>` +
      [['top', 690, 155], ['l', 240, 322], ['r', 760, 322], ['b', 548, 409]].map(([k, x, y]) => `<g id="b${k}" data-x="${x}" data-y="${y}">${badge(x, y, 'β', { s: 15 })}</g>`).join('') +
      `<g id="cr">${t(500, 480, 'Church–Rosser still holds: β never looks at types', { a: 'middle', s: 17, c: 'g', w: 700 })}</g>` +
      `<g id="same">${t(500, 510, 'and every term on both paths keeps the type β', { a: 'middle', s: 15, c: 't' })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 20.96, fx = $('#fx');
      // the typed β rule: N flies into M's holes; the annotation falls away
      A.typeTerm(tl, $('#rule'), 0.1, { per: 0.035 });
      sfx('type', 0.1, 0.3);
      tl.from($('#rule .hl'), { opacity: 0, duration: 0.4 }, 0.6);
      const pl = at('plug', 0, 2.64);
      tl.to($('#rule .hl'), { attr: { 'fill-opacity': 0.45 }, duration: 0.3, yoyo: true, repeat: 1 }, pl - 0.2);
      A.fly(tl, fx, 'N', O.at(500, RULE, 11, 28), 62, O.at(500, RULE, 16, 28), 62, pl, { s: 28, lift: 45, d: 0.9 });
      tl.to($$('#rule .gl').filter(g => +g.dataset.i >= 16), { attr: { fill: '#ffbf5e' }, duration: 0.25, yoyo: true, repeat: 1 }, pl + 0.85);
      sfx('whoosh', pl, 0.3);
      const dr = at('drop', pl, 4.48);
      tl.from($('#drop'), { opacity: 0, duration: 0.01 }, dr);
      tl.to($('#drop'), { y: 40, rotation: 18, svgOrigin: `${O.at(500, RULE, 5, 28)} 55`, opacity: 0, duration: 0.8, ease: 'power2.in' }, dr + 0.05);
      tl.to($$('#rule .gl').filter(g => [4, 6].includes(+g.dataset.i)), { opacity: 0.25, duration: 0.3, yoyo: true, repeat: 1 }, dr);
      sfx('snip', dr, 0.35);
      A.fadeUp(tl, $('#rc'), dr + 0.7);
      A.bob(tl, $('#rule'), 1.2, 3.6, 2);

      // the typed two-redex term, run both ways; each argument flies into its hole
      const pt = cue.paths;
      A.fadeUp(tl, $('#ctx'), pt);
      A.typeTerm(tl, $('#ttop'), pt + 0.25, { per: 0.02 });
      sfx('type', pt + 0.25, 0.3);
      const step = (arrow, from, fi, to, ti, ch, tm) => {
        if (arrow) A.arrow(tl, $(arrow), tm - 0.1, 0.4);
        A.fly(tl, fx, ch, X(from, fi), P[from][1], X(to, ti), P[to][1], tm, { s: S, lift: 40, d: 0.6 });
      };
      const tL = pt + 1.0, tR = pt + 1.5, tB = pt + 2.2;
      tl.to($$('#ttop .gl').filter(g => +g.dataset.i === 27), { attr: { fill: '#ffbf5e' }, duration: 0.2 }, tL - 0.2);
      step('#al', 'top', 27, 'l', 14, 'v', tL);
      tl.from($('#tl'), { opacity: 0, duration: 0.3 }, tL + 0.5);
      tl.to($$('#ttop .gl').filter(g => +g.dataset.i === 25), { attr: { fill: '#ffbf5e' }, duration: 0.2 }, tR - 0.2);
      step('#ar', 'top', 25, 'r', 9, 'z', tR);
      tl.from($('#tr'), { opacity: 0, duration: 0.3 }, tR + 0.5);
      tl.to($$('#ttop .gl').filter(g => [25, 27].includes(+g.dataset.i)), { attr: { fill: '#ebe7e0' }, duration: 0.3 }, tR + 0.7);
      sfx('whoosh', tL, 0.3);
      sfx('whoosh', tR, 0.3);
      tl.from([$("#dl"), $("#dr")], { opacity: 0, duration: 0.4 }, tB - 0.2);
      step(null, 'l', 16, 'b', 0, 'z', tB);
      step(null, 'r', 12, 'b', 1, 'v', tB + 0.1);
      tl.from($('#tb'), { opacity: 0, scale: 0.6, transformOrigin: '50% 50%', duration: 0.35, ease: 'back.out(2)' }, tB + 0.6);
      sfx('pop', tB + 0.65, 0.4);

      // every term on both paths wears the same β badge
      const bg = cue.badges;
      [['top', 'every', 10.72], ['l', 'along', 11.36], ['r', 'both', 11.68], ['b', 'paths', 12]].forEach(([k, w, fb]) => {
        const tm = at(w, bg, fb) - 0.1;
        A.pop(tl, $(`#b${k}`), tm);
        sfx('pop', tm + 0.05, 0.3);
      });
      const bb = at('beta.', bg, 13.84);
      ['top', 'l', 'r', 'b'].forEach((k, i) => {
        const e = $(`#b${k}`);
        tl.to(e, { scale: 1.3, svgOrigin: `${e.dataset.x} ${e.dataset.y}`, duration: 0.2, yoyo: true, repeat: 1 }, bb - 0.2 + i * 0.1);
      });
      A.fadeUp(tl, $('#same'), bb - 0.1);
      sfx('chime', bb, 0.35);

      // Church–Rosser: the paths still meet
      const c = cue.cr;
      A.type(tl, $('#cr text'), c, { d: 1.8 });
      const mt = at('meet:', c, 17.84);
      tl.to([$("#dl"), $("#dr")], { opacity: 0.4, duration: 0.25, yoyo: true, repeat: 3 }, mt - 0.5);
      tl.to($('#tb'), { scale: 1.35, transformOrigin: '50% 50%', duration: 0.3, yoyo: true, repeat: 1 }, mt);
      sfx('ding', mt, 0.4);
      A.pulse(tl, $('#cr'), mt + 0.8, dur - mt - 0.8, { to: 0.65 });
      A.bob(tl, $('#ttop'), bb + 0.5, c - bb, 2);
      tl.to({}, { duration: 0.01 }, dur + 1.1);
    },
  };
})(window);
