/* F22 · The chain */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, term, badge, card, check } = D;
  const S = 21, X = 80;
  const L = [['D nat suc two', '', 'f'], ['→β (λf : nat → nat. λx : nat. f(fx)) suc two', 'a type goes in', 'f'],
    ['→β (λx : nat. suc(suc x)) two', 'a function goes in', 'a'], ['→β suc(suc two)', 'a number goes in', 'a']];
  const Y = i => 80 + i * 75;
  const gx = (i, k) => term.at(X, L[i][0], k, S);
  // which glyphs of each line arrive by flying in from the line above: [from line, from glyph (centre), [target starts], label, colour]
  const FLOW = [null, [0, 3, [9, 15, 25], 'nat', '#3fd1c0'], [1, 38, [14, 18], 'suc', '#ffbf5e'], [2, 27, [11], 'two', '#ffbf5e']];

  G.SCENES.F22 = {
    title: 'The chain',
    defaults: { duration: 21.52, cues: { t: 4.96, f: 6.64, n: 7.92, sr: 12.24 } },
    svg: () =>
      L.map(([s, l, c], i) => `<g id="l${i}"><g class="tm">${term(X, Y(i), s, { s: S })}</g>` +
        (l ? `<g class="lab">${t(X, Y(i) + 26, l, { s: 13, c })}</g>` : '') + `<g class="bd">${badge(900, Y(i) - 7, 'nat', { s: 18 })}</g></g>`).join('') +
      `<g id="key">${t(920, 40, 'D = Twice', { s: 13, c: 'd', a: 'end' })}</g>` +
      `<g id="cA">${card(80, 390, 390, 90, 'derive each one', ['four derivations: the laborious way'], 'd', { sans: 1, bs: 14 })}</g>` +
      `<g id="cB">${card(530, 390, 390, 90, 'Subject Reduction, once', ['computing never changes a type: the easy way'], 'g', { sans: 1, bs: 14 })}</g>` +
      `<g id="ok">${check(752, 418, 'g', 22)}</g>` +
      `<g id="fx"></g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 21.52, fx = $('#fx');
      const fitP = l => Math.floor(l / 1.6) * 1.6 + 0.01;
      const gl = (i, f) => $$(`#l${i} .tm .gl`).filter(e => f(+e.dataset.i));
      const glow = (i, a, b, c, when) => tl.to(gl(i, k => k >= a && k < b), { attr: { fill: c }, scale: 1.3, transformOrigin: '50% 50%', duration: 0.22, yoyo: true, repeat: 1 }, when);

      // D nat suc two; each argument glows as it is named
      A.typeTerm(tl, $('#l0 .tm'), 0.1, { per: 0.04 });
      A.fadeIn(tl, $('#key'), at('Twice,', 0, 0.48));
      glow(0, 2, 5, '#3fd1c0', at('nat,', 0, 1.84));
      glow(0, 6, 9, '#ffbf5e', at('successor,', 0, 2.56));
      glow(0, 10, 13, '#ffbf5e', at('two.', 0, 3.76));
      A.pop(tl, $('#l0 .bd'), at('two.', 0, 3.76) + 0.5, { d: 0.4 });
      sfx('pop', at('two.', 0, 3.76) + 0.5, 0.3);

      // three β steps: the argument glows, flies down into its holes, the rest of the next line appears
      [cue.t, cue.f, cue.n].forEach((c, j) => {
        const i = j + 1, [from, fc, targets, lab, col] = FLOW[i], len = lab.length;
        const flying = k => targets.some(s0 => k >= s0 && k < s0 + len);
        glow(from, fc - 1, fc + 2, col, c);
        tl.from(gl(i, k => !flying(k)), { opacity: 0, duration: 0.01, stagger: 0.012 }, c + 0.1);
        targets.forEach((s0, m) => A.fly(tl, fx, lab, gx(from, fc), Y(from), gx(i, s0 + 1), Y(i), c + 0.05 + m * 0.08, { s: S, c: col, lift: -24, d: 0.55 }));
        tl.from(gl(i, flying), { opacity: 0, duration: 0.12 }, c + 0.6);
        A.wires(tl, $(`#l${i} .tm`), c + 0.5, { d: 0.45 });
        A.fadeUp(tl, $(`#l${i} .lab`), c + 0.3, { y: 6, d: 0.4 });
        sfx('whoosh', c + 0.05, 0.35);
      });
      // ... leaving the successor of the successor of two
      const lv = at('leaving', cue.n, 8.96);
      glow(3, 3, 6, '#ffbf5e', at('successor', lv, 9.44));
      glow(3, 7, 10, '#ffbf5e', at('successor', lv + 0.5, 10.32));
      glow(3, 11, 14, '#ffbf5e', at('two.', lv, 11.28));

      // every line has the same type: the nat badge drops down the chain
      const sr = cue.sr;
      [1, 2, 3].forEach(i => tl.from($(`#l${i} .bd`), { y: -75 * i, opacity: 0, duration: 0.45 + 0.08 * i, ease: 'power2.out' }, sr + 0.1 * i));
      sfx('flip', sr + 0.1, 0.35);
      const nt = at('nat.', sr, 14.32);
      tl.to($$('.bd rect'), { attr: { 'fill-opacity': 0.45 }, duration: 0.25, yoyo: true, repeat: 1, stagger: 0.1 }, nt);
      sfx('chime', nt, 0.3);

      // derive each one (laborious) or Subject Reduction once (easy)
      const dv = at('derive', sr, 15.44);
      A.fadeUp(tl, $('#cA'), dv - 0.3);
      const or = at('Or', dv, 17.04);
      A.pop(tl, $('#cB'), or, { from: 0.85, d: 0.45 });
      tl.to($('#cA'), { opacity: 0.55, duration: 0.5 }, or + 0.2);
      const nv = at('computing', or, 19.56);
      A.pop(tl, $('#ok'), nv, { d: 0.45 });
      sfx('ding', nv, 0.45);
      A.pulse(tl, $('#cB rect'), nv + 0.3, fitP(dur - nv - 0.3), { to: 0.6 });
    },
  };
})(window);
