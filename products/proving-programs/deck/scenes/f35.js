/* F35 · Elaboration: everything is an Expr (Lean) */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, rail, code, arr, line } = D;
  const SRC = ['def sumTo : Nat → Nat', '  | 0     => 0', '  | n + 1 => sumTo n + (n + 1)'];
  // [x, y, label, depth]
  const PROG = [[690, 92, 'λ n', 0], [690, 158, 'Nat.rec', 1], [540, 230, 'motive', 2], [660, 230, '0', 2], [810, 230, 'λ k ih', 2], [810, 298, 'HAdd.hAdd', 3], [730, 366, 'ih', 4], [890, 366, 'k + 1', 4]];
  const PROG_E = [[0, 1], [1, 2], [1, 3], [1, 4], [4, 5], [5, 6], [5, 7]];
  const THM = [[190, 300, '∀ n : Nat', 0], [190, 362, 'Eq', 1], [110, 424, '2 * sumTo n', 2], [280, 424, 'n * (n+1)', 2]];
  const THM_E = [[0, 1], [1, 2], [1, 3]];

  const tree = (id, ns, es, c) =>
    `<g id="${id}">` + es.map(([a, b]) => `<g class="e d${ns[b][3]}">${line(ns[a][0], ns[a][1], ns[b][0], ns[b][1], c, { sw: 2 })}</g>`).join('') +
    ns.map(([x, y, l, d], i) => {
      const w = l.length * 8 + 26;
      return `<g class="n d${d}" id="${id}${i}">` + box(x - w / 2, y - 15, w, 30, c, { fill: '#1b1f27', fo: 1, rx: 15 }) + box(x - w / 2, y - 15, w, 30, c, { fo: 0.25, rx: 15, l, ls: 13, lm: 1 }) + '</g>';
    }).join('') + '</g>';

  G.SCENES.F35 = {
    title: 'Elaboration: everything is an Expr',
    defaults: { duration: 23, cues: { elab: 0.3, tree: 6.8, rec: 9.9, stmt: 13.8, prop: 16.8, same: 19.2 } },
    svg: () =>
      `<g id="rail">${rail(G.RAIL[7], [1, 2])}</g>` +
      `<g id="src">${code(40, 86, SRC, { s: 14, title: 'surface syntax' })}</g>` +
      `<g id="ghost"><rect x="40" y="86" width="${code.size(SRC, 14).w}" height="${code.size(SRC, 14).h}" rx="10" fill="#6aa9ff" fill-opacity=".18" stroke="#6aa9ff" stroke-width="2"/></g>` +
      `<g id="elabA">${arr(345, 128, 420, 128)}${t(382, 114, 'elaborate', { a: 'middle', s: 12, c: 'd' })}</g>` +
      tree('p', PROG, PROG_E, 'b') +
      `<g id="pLbl">${t(690, 418, 'Expr (simplified)', { a: 'middle', s: 13, c: 'd' })}</g>` +
      `<g id="recL">${t(600, 163, 'the recursor for Nat', { a: 'end', s: 13, c: 'b', w: 700 })}</g>` +
      `<g id="stmt">${t(40, 232, 'theorem sumTo_eq : ∀ n, 2 * sumTo n = n * (n+1)', { s: 13, m: 1, c: 'a' })}</g>` +
      tree('q', THM, THM_E, 'a') +
      `<g id="prop">${t(190, 470, 'type: Prop', { a: 'middle', s: 15, c: 'a', w: 700 })}</g>` +
      `<g id="cap">${t(500, 522, 'Program, property and proof: all the same kind of object.', { a: 'middle', s: 20, w: 700 })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      A.fadeIn(tl, $('#rail'), 0, 0.6);
      A.fadeIn(tl, $('#src'), 0, 0.5);
      tl.set($('#ghost'), { opacity: 0 }, 0);

      // the surface syntax is squeezed through the elaborator into the root of a tree
      const e0 = Math.max(0.3, cue.elab) + 1.4;
      A.arrow(tl, $('#elabA'), e0 - 0.6, 0.4);
      A.fadeIn(tl, $('#elabA text'), e0 - 0.4, 0.3);
      tl.set($('#ghost'), { opacity: 1 }, e0);
      tl.to($('#ghost'), { x: 690 - 40 - code.size(SRC, 14).w / 2, y: 92 - 128, scale: 0.18, svgOrigin: `${40 + code.size(SRC, 14).w / 2} 128`, opacity: 0.2, duration: 0.8, ease: 'power3.in' }, e0);
      sfx('whoosh', e0, 0.6);
      tl.to($('#src'), { opacity: 0.45, duration: 0.6 }, e0 + 0.2);
      [0, 1, 2, 3, 4].forEach(d => {
        const at0 = e0 + 0.8 + d * 0.5;
        const es = $$(`#p .e.d${d} line`);
        if (es.length) tl.from(es, { drawSVG: 0, duration: 0.35, ease: 'power1.out' }, at0 - 0.25);
        tl.from($$(`#p .n.d${d}`), { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.4, stagger: 0.08, ease: 'back.out(2.4)' }, at0);
        sfx('pop', at0, 0.55 - d * 0.06);
      });
      A.fadeIn(tl, $('#pLbl'), e0 + 3.4, 0.4);

      // lambdas, applications, constants: each kind of node lights up as it's named
      const pulse = (sel, at0) => tl.to($$(sel).map(n => n.querySelectorAll('rect')[1]), { attr: { 'fill-opacity': 0.75 }, duration: 0.25, yoyo: true, repeat: 1 }, at0);
      pulse('#p0, #p4', at('Lambdas', cue.tree, cue.tree));
      pulse('#p5', at('applications', cue.tree, cue.tree + 1));
      pulse('#p3', at('constants', cue.tree, cue.tree + 2));
      A.bob(tl, $('#p'), e0 + 4, 4, 2);

      // the recursion became the recursor
      const r = at('recursor', cue.rec, cue.rec + 1.6);
      tl.to($('#p1'), { scale: 1.25, transformOrigin: '50% 50%', duration: 0.3, yoyo: true, repeat: 1, ease: 'power2.out' }, r);
      tl.to($('#p1 rect:nth-of-type(2)'), { attr: { 'fill-opacity': 0.6 }, duration: 0.3 }, r);
      tl.from($('#recL'), { x: 30, opacity: 0, duration: 0.5, ease: 'power2.out' }, r + 0.1);
      sfx('ding', r, 0.5);

      // the theorem statement is an Expr too, an amber tree
      const s = cue.stmt;
      A.type(tl, $('#stmt text'), s, { cps: 60 });
      sfx('type', s, 0.4);
      [0, 1, 2].forEach(d => {
        const at0 = s + 0.9 + d * 0.45;
        const es = $$(`#q .e.d${d} line`);
        if (es.length) tl.from(es, { drawSVG: 0, duration: 0.3 }, at0 - 0.2);
        tl.from($$(`#q .n.d${d}`), { scale: 0, opacity: 0, y: -30, transformOrigin: '50% 50%', duration: 0.4, stagger: 0.08, ease: 'back.out(2.4)' }, at0);
        sfx('pop', at0, 0.5);
      });

      // ... whose type is Prop
      tl.from($('#prop'), { y: -24, opacity: 0, duration: 0.5, ease: 'bounce.out' }, cue.prop);
      sfx('pop', cue.prop, 0.7);

      // one kind of object: both trees breathe together
      A.fadeUp(tl, $('#cap'), cue.same);
      tl.to([$('#p'), $('#q')], { scale: 1.03, transformOrigin: '50% 50%', duration: 0.4, yoyo: true, repeat: 1, ease: 'sine.inOut' }, cue.same + 0.5);
      sfx('chime', cue.same + 0.5, 0.6);
    },
  };
})(window);
