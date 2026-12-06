/* F17 · A first derivation, and three that fail */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.TFT, { t, arr, term, dtree, flags, dial } = D;
  const TREE = { j: 'α : ∗, x : α ⊢ x : α', r: '(var)', n: '(3)', f: 3, c: [{ j: 'α : ∗ ⊢ α : ∗', r: '(var)', n: '(2)', f: 2, c: [{ j: '∅ ⊢ ∗ : □', r: '(sort)', n: '(1)', f: 1 }] }] };
  const FL = [{ line: '∗ : □', n: '(1)', why: '(sort)', f: 1 }, { flag: 'α : ∗', f: 2 }, { line: 'α : ∗', n: '(2)', why: '(var) on (1)', f: 3 }, { flag: 'x : α', f: 4 }, { line: 'x : α', n: '(3)', why: '(var) on (2)', f: 5 }];
  const FAIL = [['(?1)', 'α : ∗, x : α ⊢ α : ∗'], ['(?2)', 'α : ∗, β : ∗ ⊢ α : ∗'], ['(?3)', 'α : ∗, β : ∗ ⊢ β : ∗']];
  // a slate highlight behind glyphs a..b of a term drawn at (x, y) with size s and anchor a
  const hl = (x, y, src, a, b, s, an) => {
    const cw = s * 0.6, x1 = term.at(x, src, a, s, an) - cw / 2 - 3, x2 = term.at(x, src, b, s, an) + cw / 2 + 3;
    return `<rect x="${x1.toFixed(1)}" y="${(y - s * 0.95).toFixed(1)}" width="${(x2 - x1).toFixed(1)}" height="${(s * 1.3).toFixed(1)}" rx="5" fill="${D.col('s')}" fill-opacity=".22" stroke="${D.col('s')}" stroke-width="1.4"/>`;
  };
  const RX = 540, RY = 382, RR = 24, RC = 2 * Math.PI * RR;

  G.SCENES.F17 = {
    title: 'A first derivation, and three that fail',
    defaults: { duration: 49.603, cues: { flags: 11.36, fail: 14, puzzle: 34.56, reveal: 39.523 } },
    svg: () =>
      `<g id="hlt">${hl(250, 140, TREE.c[0].j, 0, 4, 17, 'middle')}${hl(250, 140, TREE.c[0].j, 8, 12, 17, 'middle')}` +
      `${hl(250, 200, TREE.j, 7, 11, 17, 'middle')}${hl(250, 200, TREE.j, 15, 19, 17, 'middle')}</g>` +
      `<g id="tree">${dtree(250, 200, TREE, { s: 17 })}</g>` +
      `<g id="td2">${dial(398, 119, '□', { r: 10 })}</g><g id="td3">${dial(434, 179, '∗', { r: 10 })}</g>` +
      `<g id="flags">${flags(620, 70, FL, { s: 17, lh: 34, whyX: 960 })}</g>` +
      `<g id="hl3">${hl(150, 388, FAIL[2][1], 7, 11, 20)}${hl(150, 388, FAIL[2][1], 15, 19, 20)}</g>` +
      FAIL.map(([n, j], i) => `<g id="r${i}">${t(90, 300 + i * 44, n, { s: 15, c: 'r', w: 700, m: 1 })}${term(150, 300 + i * 44, j, { s: 20, wires: false })}</g>` +
        `<g id="x${i}">${O.no(470, 300 + i * 44)}</g>`).join('') +
      // the puzzle ring: '?' first, then a 3-2-1 countdown over the silence
      `<g id="ring"><circle cx="${RX}" cy="${RY}" r="${RR}" fill="#16181d" stroke="${D.col('a')}" stroke-width="4" opacity=".22"/>` +
      `<circle id="rf" cx="${RX}" cy="${RY}" r="${RR}" fill="none" stroke="${D.col('a')}" stroke-width="4" stroke-linecap="round" stroke-dasharray="${RC.toFixed(1)}" stroke-dashoffset="0" transform="rotate(-90 ${RX} ${RY})"/>` +
      `<g id="qm">${t(RX, RY + 8, '?', { a: 'middle', s: 22, c: 'a', w: 800 })}</g>` +
      ['3', '2', '1'].map((n, i) => `<g id="dg${i}" opacity="0">${t(RX, RY + 8, n, { a: 'middle', s: 22, c: 'a', w: 800 })}</g>`).join('') + '</g>' +
      `<g id="pc">${t(580, 390, 'the last declaration, and still stuck: why?', { s: 15, c: 'a' })}</g>` +
      `<g id="ra" class="arrow">${arr(300, 405, 300, 440, 'r')}</g>` +
      `<g id="r3">${t(90, 470, '(?4)', { s: 15, c: 'r', w: 700, m: 1 })}${term(150, 470, 'α : ∗ ⊢ ∗ : □', { s: 20, wires: false })}</g>` +
      `<g id="c1">${t(330, 470, 'the premiss (var) needs, and nothing gives it', { s: 14, c: 'd' })}</g>` +
      `<g id="c2">${t(330, 500, '(sort) only works in the empty context', { s: 14, c: 'q' })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 49.603;
      const fitB = l => Math.max(2.81, Math.floor(l / 2.8) * 2.8 + 0.01), fitP = l => Math.max(1.61, Math.floor(l / 1.6) * 1.6 + 0.01);
      const node = k => $(`#tree .sf[data-f="${k}"]`);

      // the tree: a faint ghost first, then each line lights as it is spoken, top (the axiom) down
      A.fadeIn(tl, $('#tree'), 0.1, 0.5);
      const T = [at('star', 1, 2.16), at('declare', 3, 4.72), at('declare', 7, 9.08)];
      T.forEach((tt, k) => {
        tl.from(node(k + 1), { opacity: 0.13, duration: 0.4, ease: 'power1.out' }, tt - 0.15);
        tl.from(node(k + 1), { y: -8, duration: 0.4, ease: 'back.out(2)' }, tt - 0.15);
        const bar = node(k + 1).querySelector('line');
        if (bar) A.draw(tl, bar, tt - 0.1, { d: 0.4 });
        sfx(k ? 'flip' : 'pop', tt, 0.35);
      });
      A.pop(tl, $('#td2'), T[1] + 0.3, { d: 0.4 });
      A.pop(tl, $('#td3'), T[2] + 0.3, { d: 0.4 });
      // "alpha, a type" / "x of type alpha": the new declarations glow on their own beat
      tl.to(node(2), { scale: 1.05, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1 }, at('alpha', T[1], 5.2));

      // the same three lines, as flags
      const f = cue.flags;
      [1, 2, 3, 4, 5].forEach((k, i) => {
        const els = $$(`#flags .sf[data-f="${k}"]`);
        tl.from(els, { x: -16, opacity: 0, duration: 0.35, ease: 'power2.out' }, f + i * 0.28);
      });
      sfx('flip', f, 0.35);
      A.bob(tl, $('#flags'), f + 1.8, fitB(cue.puzzle - f - 2), 2);

      // fail: (var) only derives the last declaration
      const fl = cue.fail;
      tl.from($$('#hlt rect'), { opacity: 0, scaleX: 0.3, transformOrigin: '50% 50%', duration: 0.35, stagger: 0.1 }, fl);
      tl.to([$('#td2'), $('#td3')], { scale: 1.3, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1 }, fl);
      const last = at('last', fl, 16);
      tl.to($$('#hlt rect'), { attr: { 'fill-opacity': 0.45 }, duration: 0.3, yoyo: true, repeat: 1 }, last);
      tl.to($('#hlt'), { opacity: 0, duration: 0.5 }, last + 1.4);
      sfx('blip', fl, 0.3);

      const row = (i, tIn, tNo) => {
        tl.from($(`#r${i}`), { x: -30, opacity: 0, duration: 0.45, ease: 'power2.out' }, tIn - 0.1);
        A.pop(tl, $(`#x${i}`), tNo - 0.1, { d: 0.35 });
        A.shake(tl, $(`#r${i}`), tNo + 0.2, 4);
        sfx('snip', tNo, 0.4);
      };
      const c1 = at('context', fl, 17.84);
      row(0, c1 - 0.2, at('type', c1, 21.68));
      const nor = at('nor', c1, 22.56);
      row(1, nor, at('beta', nor, 24.36));
      const pz = at('puzzle', nor, 25.72), r3 = at('in', pz, 26.68);
      const beta2 = at('beta', at('is', r3 + 1, 29.52) + 0.5, 30.72), fails = at('fails', beta2, 33.44);
      row(2, r3, fails);
      tl.from($$('#hl3 rect'), { opacity: 0, scaleX: 0.3, transformOrigin: '50% 50%', duration: 0.35, stagger: 0.15 }, beta2);
      tl.to($('#hl3'), { opacity: 0, duration: 0.5 }, fails + 0.6);

      // puzzle: the ring pops with a '?', then counts 3-2-1 through the silence
      const p = cue.puzzle;
      A.pop(tl, $('#ring'), p, { d: 0.4 });
      A.fadeIn(tl, $('#pc'), p + 0.15, 0.4);
      sfx('pop', p, 0.4);
      const c0 = at('why', p, 36) + 0.4, cEnd = cue.reveal - 0.03, step = (cEnd - c0) / 3;
      tl.to($('#qm'), { scale: 1.3, transformOrigin: '50% 50%', duration: 0.3, yoyo: true, repeat: 1 }, p + 0.6);
      tl.to($('#qm'), { opacity: 0, duration: 0.15 }, c0 - 0.15);
      tl.to($('#rf'), { attr: { 'stroke-dashoffset': RC }, duration: cEnd - c0, ease: 'none' }, c0);
      [0, 1, 2].forEach(k => {
        const tk = c0 + k * step;
        tl.fromTo($(`#dg${k}`), { opacity: 0, scale: 1.6, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: 0.2, ease: 'power2.out', immediateRender: false }, tk);
        tl.to($(`#dg${k}`), { opacity: 0, duration: 0.15 }, tk + step - 0.15);
        sfx('tick', tk, 0.45);
      });
      tl.to($('#ring'), { scale: 0.3, opacity: 0, transformOrigin: '50% 50%', duration: 0.3, ease: 'power2.in' }, cEnd);
      tl.to($('#pc'), { opacity: 0.4, duration: 0.4 }, cEnd);

      // reveal: the premiss (var) would need, and why (sort) cannot give it
      const rv = cue.reveal;
      A.arrow(tl, $('#ra'), rv, 0.4);
      A.fadeUp(tl, $('#r3'), rv + 0.35, { y: -8, d: 0.45 });
      sfx('whoosh', rv, 0.3);
      const needs = at('needs', rv, 42);
      A.fadeIn(tl, $('#c1'), needs - 0.1, 0.45);
      const r3g = $$('#r3 .gl'); // α : ∗ ⊢ ∗ : □
      tl.to([r3g[4], r3g[6]], { scale: 1.45, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1, stagger: 0.25 }, at('star', needs, 42.4) - 0.1);
      tl.to(r3g.slice(0, 3), { scale: 1.3, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1 }, at('alpha', needs, 45.12) - 0.1);
      const srt = at('sort', needs, 46.4);
      A.fadeUp(tl, $('#c2'), srt - 0.2, { y: 6, d: 0.4 });
      sfx('blip', srt, 0.3);
      const empty = at('empty', srt, 48.16), g1 = $$('#tree .sf[data-f="1"] .gl');
      tl.to(g1[0], { scale: 1.6, attr: { fill: D.col('q') }, transformOrigin: '50% 50%', duration: 0.3, yoyo: true, repeat: 1 }, empty - 0.1);

      // idle
      A.pulse(tl, $('#td3'), fl + 1, fitP(c1 - fl - 1.2), { to: 0.6 });
      A.pulse(tl, $('#ra'), rv + 1, fitP(dur - rv - 1.2), { to: 0.5 });
    },
  };
})(window);
