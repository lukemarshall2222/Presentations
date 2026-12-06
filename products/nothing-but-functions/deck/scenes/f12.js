/* F12 · Terms are trees */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, line, term, tree } = D;
  const T = 'y(λx. (xz))', TO = { a: 'middle', dx: 70, dy: 70 };
  const H = G.NBF.HERO, HO = { a: 'middle', dx: 62, dy: 58 };
  // the subterm list, split so each item can light with its subtree (mono, 0.6 em per glyph)
  const ITEMS = ['y(λx.(xz))', 'y', 'λx.(xz)', 'xz', 'x', 'z'];
  const FULL = 'subterms: ' + ITEMS.join(' · '), CW = 14 * 0.6, X0 = 230 - [...FULL].length * CW / 2;
  const breathe = (tl, el, at, len, to = 0.5, d = 0.9) => {
    let n = Math.floor(len / d) - 1; if (n % 2 === 0) n--; if (n < 1) return;
    tl.to(el, { opacity: to, duration: d, ease: 'sine.inOut', yoyo: true, repeat: n }, at);
  };

  G.SCENES.F12 = {
    title: 'Terms are trees',
    defaults: { duration: 23.52, cues: { sub: 9.6, label: 14.4, hero: 20.4 } },
    svg: () => {
      let off = 'subterms: '.length, list = t(X0, 430, 'subterms: ', { s: 14, c: 'a', m: 1 });
      ITEMS.forEach((it, i) => {
        list += `<g class="it" data-i="${i}">${t(X0 + off * CW, 430, it, { s: 14, c: 'a', m: 1 })}</g>`;
        off += [...it].length;
        if (i < ITEMS.length - 1) { list += t(X0 + off * CW, 430, ' · ', { s: 14, c: 'a', m: 1 }); off += 3; }
      });
      return `<g id="t1">${term(230, 70, T, { s: 26, a: 'middle' })}</g>` +
        `<g id="hls">${[0, 1, 2, 3, 4, 5].map(id => `<g class="h" data-id="${id}">${tree(230, 140, T, { ...TO, only: 'hl', hl: { [id]: id === 3 ? 'g' : 'a' } })}</g>`).join('')}</g>` +
        `<g id="tr1">${tree(230, 140, T, TO)}</g>` +
        `<g id="list">${list}</g>` +
        `<rect id="try" x="263" y="197" width="20" height="26" rx="5" fill="none" stroke="#ff6b6b" stroke-width="2" stroke-dasharray="4 3"/>` +
        `<g id="no">${t(330, 222, '✗', { s: 24, c: 'r', w: 800 })}</g>` +
        `<g id="lab">${t(360, 214, 'a label,', { s: 13, c: 'r' })}${t(360, 232, 'not a subterm', { s: 13, c: 'r' })}</g>` +
        `<g id="div">${line(500, 40, 500, 520, 'k', { dash: 1 })}</g>` +
        `<g id="ht">${term(760, 70, H, { s: 26, a: 'middle' })}</g>` +
        `<g id="tr2">${tree(760, 120, H, HO)}</g>` +
        `<g id="cap">${t(760, 520, 'the hero term', { a: 'middle', s: 15, c: 'd', w: 700 })}</g>`;
    },

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 23.52;
      // the term types itself, then its tree unfolds from the root down
      const ty = A.typeTerm(tl, $('#t1'), 0.2, { per: 0.05 });
      sfx('type', 0.2, 0.3);
      A.wires(tl, $('#t1'), 0.3 + ty);
      A.growTree(tl, $('#tr1'), 1.0, { per: 0.16 });
      sfx('pop', 1.0, 0.35);
      // application nodes, λ nodes, leaves: each kind bumps as it is named
      const bump = (sel, tt) => tl.to($$(sel), { scale: 1.3, transformOrigin: '50% 50%', duration: 0.22, yoyo: true, repeat: 1, ease: 'power2.out' }, tt);
      const tA = at('application', 3, 3.28), tL = at('lambda', 5, 5.68), tV = at('variables', 7, 7.6);
      bump('#tr1 .nd[data-k="app"]', tA);
      tl.to($$('#tr1 .edge'), { attr: { stroke: '#ffbf5e' }, duration: 0.35, yoyo: true, repeat: 1 }, at('children', 4, 4.8) - 0.1);
      bump('#tr1 .nd[data-k="lam"]', tL);
      bump('#tr1 .nd[data-k="var"]', tV);

      // subterms = subtrees: each one glows in turn with its item in the list
      const s0 = cue.sub;
      A.fadeIn(tl, $('#list > text'), s0 + 0.1, 0.3);
      $$('#list > text').slice(1).forEach((sep, i) => A.fadeIn(tl, sep, s0 + 0.65 + i * 0.55, 0.2));
      [0, 1, 2, 3, 4, 5].forEach(i => {
        const tt = s0 + 0.3 + i * 0.55, h = $(`#hls .h[data-id="${i}"]`);
        tl.from(h, { opacity: 0, duration: 0.25 }, tt);
        A.fadeUp(tl, $(`#list .it[data-i="${i}"]`), tt, { y: 8, d: 0.3 });
        if (i !== 2 && i !== 3) tl.to(h, { opacity: 0, duration: 0.3 }, tt + 0.5);
      });
      sfx('blip', s0 + 0.3, 0.3);
      tl.to($$('#hls .h[data-id="2"] rect, #hls .h[data-id="3"] rect'), { attr: { 'fill-opacity': 0.25 }, duration: 0.35, yoyo: true, repeat: 1 }, at('subtrees', 12.5, 13.12));

      // the x inside the λ node is a label: a glow tries to wrap it and fails
      const tx = at('x', cue.label, 15.84);
      tl.from($('#try'), { opacity: 0, scale: 1.8, transformOrigin: '50% 50%', duration: 0.35, ease: 'back.out(2)' }, tx);
      const labX = $$('#tr1 .nd[data-id="2"] text')[1];
      tl.to(labX, { attr: { fill: '#ff6b6b' }, duration: 0.3, yoyo: true, repeat: 3 }, tx + 0.2);
      const tLab = at('label', 17, 18.08);
      A.shake(tl, $('#try'), tLab - 0.3, 3);
      tl.to($('#try'), { opacity: 0, duration: 0.3 }, tLab);
      A.pop(tl, $('#no'), tLab - 0.1);
      sfx('snip', tLab - 0.1, 0.4);
      A.fadeUp(tl, $('#lab text'), tLab + 0.05, { y: 6, d: 0.35 });
      A.fadeUp(tl, $$('#lab text')[1], at('not', tLab, 18.8), { y: 6, d: 0.35 });

      // the hero term gets its own tree, on the right
      const h0 = cue.hero;
      tl.from($('#div'), { scaleY: 0, svgOrigin: '500 40', duration: 0.6, ease: 'power2.out' }, h0);
      const ty2 = A.typeTerm(tl, $('#ht'), h0 + 0.2, { per: 0.03 });
      sfx('type', h0 + 0.2, 0.3);
      A.wires(tl, $('#ht'), h0 + 0.2 + ty2, { d: 0.5, stagger: 0.08 });
      A.growTree(tl, $('#tr2'), at('second', h0, 21.04), { per: 0.1 });
      sfx('pop', at('second', h0, 21.04), 0.35);
      A.fadeUp(tl, $('#cap'), at('keep', h0, 22.32) - 0.2);

      // keep the kept glows breathing
      breathe(tl, $$('#hls .h[data-id="2"], #hls .h[data-id="3"]'), s0 + 4.2, dur + 1.1 - s0 - 4.2, 0.55);
      tl.to({}, { duration: 0.01 }, dur + 1.2);
    },
  };
})(window);
