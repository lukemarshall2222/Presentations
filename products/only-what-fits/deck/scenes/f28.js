/* F28 · Proof by structural induction */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.OWF, { t, card, dtree, arr } = D;
  // the hero tree, without its numbers (the frame has no room for them at a legible size)
  const strip = n => Object.assign({}, n, { n: undefined, c: n.c && n.c.map(strip) });
  const TREE = strip(O.heroTree({ 1: 1, 2: 2, 3: 3, 4: 4, 5: 5 })), TS = 11, GAP = 60, RH = 60, CX = 290, CY = 400;
  // where the baton sits beside each node (f: 1, 2 leaves · 3 (iii) · 4 (iv) · 5 root)
  const W = j => D.term.w(j, TS);
  const POS = (() => {
    const p = {}, size = n => Math.max(W(n.j), (n.c || []).reduce((a, c) => a + size(c), 0) + GAP * Math.max(0, (n.c || []).length - 1));
    (function go(n, cx, y) {
      p[n.f] = [cx, y - TS * 1.25 - (n.c ? 0.5 : 3)];
      const kids = n.c || [], span = kids.reduce((a, c) => a + size(c), 0) + GAP * Math.max(0, kids.length - 1);
      let px = cx - span / 2;
      kids.forEach(c => { const w = size(c); go(c, px + w / 2, y - RH); px += w + GAP; });
    })(TREE, CX, CY);
    return p;
  })();
  const CASES = [['var', 100, 'case (var)', 'd', ['x : σ is in Γ, so x ∈ dom(Γ)']], ['appl', 210, 'case (appl)', 'a', ['FV(MN) = FV(M) ∪ FV(N)', 'both already inside dom(Γ)']],
    ['abst', 320, 'case (abst)', 'b', ['FV(M) ⊆ dom(Γ) ∪ {x}', 'and λx removes x']]];

  G.SCENES.F28 = {
    title: 'Proof by structural induction',
    defaults: { duration: 33.04, cues: { var: 12.48, appl: 15.84, abst: 21.52, baton: 26.56 } },
    svg: () =>
      `<g id="hd">${t(500, 42, 'structural induction', { a: 'middle', s: 18, c: '#ee8fd8', w: 800 })}</g>` +
      `<g id="hd2">${t(500, 70, 'assume the property for the premisses; show it for the conclusion', { a: 'middle', s: 15 })}</g>` +
      `<g id="tree">${dtree(CX, CY, TREE, { s: TS, rh: RH, gap: GAP })}</g>` +
      CASES.map(([id, y, title, c, body]) => `<g id="c${id}">${card(580, y, 400, 96, title, [], c, c === 'd' ? { tc: 'i' } : {})}` +
        t(596, y + (body.length > 1 ? 52 : 60), body[0], { s: 15, m: 1 }) + (body[1] ? t(596, y + 76, body[1], { s: 14, c: 'd' }) : '') + '</g>').join('') +
      `<g id="rail">${D.arrG('ra', 40, 190, 40, 410, 'g')}<circle id="rdot" cx="40" cy="190" r="7" fill="#5fd99a"/></g>` +
      `<circle id="bat" cx="${POS[1][0]}" cy="${POS[1][1]}" r="5.5" fill="#5fd99a" stroke="#d9ffe9" stroke-width="1.5"/>` +
      `<g id="k1">${t(500, 480, 'the property rides down the derivation, rule by rule', { a: 'middle', s: 17, c: 'g', w: 700 })}</g>` +
      `<g id="k2">${t(500, 510, 'it looks backwards; really it is a forward process', { a: 'middle', s: 14, c: 'd' })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 33.04, node = f => $(`#tree .sf[data-f="${f}"]`);
      const glow = (f, tm, c = '#5fd99a') => tl.to(node(f).querySelectorAll('.gl'), { attr: { fill: c }, duration: 0.3, yoyo: true, repeat: 1, stagger: 0.008 }, tm);
      const light = (id, tm) => tl.to($(`#c${id} rect`), { attr: { 'fill-opacity': 0.35, 'stroke-width': 3.5 }, duration: 0.3, yoyo: true, repeat: 1 }, tm);
      const hop = (f, tm, d = 0.45) => tl.to($('#bat'), { attr: { cx: POS[f][0], cy: POS[f][1] }, duration: d, ease: 'power2.inOut' }, tm);

      // the method, over the hero derivation
      A.pop(tl, $('#hd'), 0.1, { from: 0.7 });
      [5, 4, 3, 1, 2].forEach((f, k) => A.fadeUp(tl, node(f), 0.7 + k * 0.18, { y: 8 }));
      sfx('flip', 0.7, 0.3);
      A.type(tl, $('#hd2 text'), at('assume', 0, 5.24), { d: 2.4 });
      glow(4, at('premises', 0, 6.24), '#ffbf5e');
      glow(5, at('conclusion.', 0, 8.96));
      tl.to($$('#tree text:not(.gl)'), { scale: 1.3, transformOrigin: '0% 50%', duration: 0.25, yoyo: true, repeat: 1, stagger: 0.1 }, at('Three', 0, 10.16));
      A.bob(tl, $('#tree'), 2, 8, 1.5);

      // case (var): the baton starts at the leaves
      const v = cue.var;
      A.pop(tl, $('#cvar'), v, { from: 0.8 });
      tl.from($('#bat'), { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.35, ease: 'back.out(3)' }, v + 0.2);
      glow(1, v + 0.3);
      hop(2, v + 1.1);
      glow(2, v + 1.5);
      light('var', v + 0.3);
      sfx('pop', v, 0.35);
      sfx('blip', v + 1.5, 0.3);

      // case (appl)
      const ap = cue.appl;
      A.pop(tl, $('#cappl'), ap, { from: 0.8 });
      hop(3, at('application,', ap, 16.36) - 0.2);
      glow(3, at('application,', ap, 16.36) + 0.3);
      light('appl', at('application,', ap, 16.36) + 0.3);
      sfx('pop', ap, 0.35);
      tl.to($$('#cappl text')[1], { attr: { fill: '#ffbf5e' }, duration: 0.3, yoyo: true, repeat: 1 }, at('M', ap, 18.32));

      // case (abst): λ removes the variable it took off the shelf
      const ab = cue.abst;
      A.pop(tl, $('#cabst'), ab, { from: 0.8 });
      hop(4, at('abstraction,', ab, 21.76));
      glow(4, at('abstraction,', ab, 21.76) + 0.4);
      light('abst', at('abstraction,', ab, 21.76) + 0.4);
      sfx('pop', ab, 0.35);
      hop(5, at('variable', ab, 24.48));
      glow(5, at('variable', ab, 24.48) + 0.4);
      light('abst', at('variable', ab, 24.48) + 0.4);
      sfx('blip', at('variable', ab, 24.48) + 0.4, 0.3);

      // the baton: down the rail, and down the tree once more, rule by rule
      const bt = cue.baton;
      A.arrow(tl, $('#ra'), bt, 0.5);
      A.pop(tl, $('#rdot'), bt + 0.4);
      A.fadeUp(tl, $('#k2'), at('backwards,', bt, 27.68) - 0.2);
      tl.to($('#bat'), { opacity: 0, duration: 0.25 }, bt + 1);
      hop(1, bt + 1.3, 0.01);
      const rd = at('rides', bt, 30.08), end = at('rule.', rd, 32.4);
      tl.to($('#bat'), { opacity: 1, duration: 0.25 }, rd - 0.4);
      tl.fromTo($('#rdot'), { attr: { cy: 190 } }, { attr: { cy: 410 }, duration: end - rd + 0.2, ease: 'none', immediateRender: false }, rd - 0.3);
      A.fadeUp(tl, $('#k1'), rd - 0.3);
      sfx('whoosh', rd - 0.3, 0.3);
      const seq = [[1, 'var'], [2, 'var'], [3, 'appl'], [4, 'abst'], [5, 'abst']], step = (end - rd) / 5;
      seq.forEach(([f, c], k) => {
        const tm = rd - 0.2 + k * step;
        if (k) hop(f, tm - 0.3, 0.3);
        glow(f, tm);
        light(c, tm);
      });
      sfx('chime', end, 0.4);
      A.pulse(tl, $('#bat'), end + 0.3, 0.8, { to: 0.5 });
      tl.to({}, { duration: 0.01 }, dur + 1.2);
    },
  };
})(window);
