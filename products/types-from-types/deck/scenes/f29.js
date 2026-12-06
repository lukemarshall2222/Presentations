/* F29 · Three panels */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.TFT, { t, term, box } = D;
  // [title, subtitle, colour, A1, B1, A2, B2, arrow, arrow under the type?]
  const P3 = [['Subject Reduction', 'a theorem', 'g', 'A', 'B', 'A′', 'B', '↓ β', 0], ['Type Reduction', 'a special case of (conv)', 'f', 'A', 'B', 'A', 'B′', '↓ β', 1], ['Conversion', 'the rule (conv)', 'f', 'A', 'B', 'A', 'B′', '= β', 1]];
  const X = i => 185 + i * 315;
  const panel = ([ti, sub, c, a1, b1, a2, b2, ar, onT], i) =>
    `<g id="p${i}">` +
    `<g class="bx">${box(40 + i * 315, 70, 290, 320, c, { fo: 0.05 })}</g>` +
    `<g class="ti">${t(X(i), 104, ti, { a: 'middle', s: 18, c, w: 800 })}</g>` +
    `<g class="sub">${t(X(i), 128, sub, { a: 'middle', s: 13, c: 'd' })}</g>` +
    `<g class="j1">${term(X(i), 190, `Γ ⊢ ${a1} : ${b1}`, { s: 24, a: 'middle', wires: false })}</g>` +
    `<g class="ar">${t(X(i) + (onT ? 52 : 4), 245, ar, { a: 'middle', s: 22, c: 'a', w: 700 })}</g>` +
    `<g class="j2">${term(X(i), 300, `Γ ⊢ ${a2} : ${b2}`, { s: 24, a: 'middle', wires: false })}</g>` +
    (i ? `<g class="if">${t(X(i), 345, 'if Γ ⊢ B′ : s', { a: 'middle', s: 14, c: 'q' })}</g>` : '') + '</g>';

  G.SCENES.F29 = {
    title: 'Three panels',
    defaults: { duration: 29.6, cues: { typered: 8.72, conv: 18.88, summary: 24.88 } },
    svg: () =>
      `<g id="ghosts">${[0, 1, 2].map(i => box(40 + i * 315, 70, 290, 320, 'd', { fo: 0, dash: 1 })).join('')}</g>` +
      P3.map(panel).join('') +
      `<g id="sum">${t(500, 450, 'computing the subject never needed a new rule; computing the type did', { a: 'middle', s: 17, w: 600 })}</g>`,

    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = (n && n.duration) || 29.6;
      const q = (i, c) => $(`#p${i} .${c}`);
      // glyph i (0-based) of judgement j in panel p: Γ ⊢ A : B, so the subject is glyph 4 and the type glyph 8
      const g = (p, j, i) => $(`#p${p} .${j} .gl[data-i="${i}"]`);

      // three ideas, side by side: three empty frames
      tl.from($$('#ghosts rect'), { opacity: 0, y: 16, duration: 0.45, stagger: 0.15, ease: 'power2.out' }, 0.2);
      sfx('whoosh', 0.2, 0.3);

      // each panel: frame and title, then subtitle, judgement, arrow, judgement, as they are said
      const open = (i, t0) => {
        tl.to($$('#ghosts rect')[i], { opacity: 0, duration: 0.3 }, t0);
        tl.from(q(i, 'bx'), { opacity: 0, scale: 0.96, transformOrigin: '50% 50%', duration: 0.4 }, t0);
        A.fadeUp(tl, q(i, 'ti'), t0 + 0.1, { y: 8, d: 0.4 });
        sfx('flip', t0, 0.35);
      };
      const derive = (i, t1, t2) => {
        A.fadeUp(tl, q(i, 'j1'), t1, { y: 8, d: 0.4 });
        tl.from(q(i, 'ar'), { y: -14, opacity: 0, duration: 0.4, ease: 'power2.out' }, t1 + 0.4);
        A.fadeUp(tl, q(i, 'j2'), t2, { y: -8, d: 0.4 });
      };
      const glow = (els, c, t0) => tl.to(els, { fill: D.col(c), scale: 1.3, transformOrigin: '50% 60%', duration: 0.25, yoyo: true, repeat: 1 }, t0);

      // Subject Reduction: compute the subject (A → A′), the type stays
      const s0 = at('subject', 2, 3.52);
      open(0, s0 - 0.1);
      A.fadeIn(tl, q(0, 'sub'), at('theorem', s0, 4.88) - 0.2, 0.4);
      const cs = at('compute', s0, 5.76);
      derive(0, cs - 0.3, at('subject', cs, 6.4));
      glow([g(0, 'j1', 4), g(0, 'j2', 4)], 'a', at('subject', cs, 6.4) + 0.3);
      const st = at('stays', cs, 7.44);
      glow([g(0, 'j1', 8), g(0, 'j2', 9)], 'g', st - 0.2);
      sfx('ding', st, 0.3);

      // Type Reduction: compute the type (B → B′), the subject keeps it
      const tr = cue.typered;
      open(1, tr);
      const ct = at('compute', tr, 10.88);
      derive(1, ct - 0.3, at('subject', ct, 12.4) - 0.6);
      glow([g(1, 'j1', 8), g(1, 'j2', 8)], 'a', ct + 0.5);
      glow([g(1, 'j1', 4), g(1, 'j2', 4)], 'g', at('keeps', ct, 12.56) - 0.1);
      const sp = at('special', tr, 17.12);
      A.fadeIn(tl, q(1, 'sub'), sp - 0.3, 0.4);
      A.fadeUp(tl, q(1, 'if'), sp + 0.2, { y: 6, d: 0.4 });

      // Conversion: swap the type for any well-formed one it's beta-equal to
      const c = cue.conv;
      open(2, c);
      A.fadeIn(tl, q(2, 'sub'), at('itself', c, 19.68) - 0.2, 0.4);
      const sw = at('swap', c, 20.8);
      derive(2, sw - 0.4, at('type', sw, 21.2) + 0.3);
      const wf = at('well-formed', sw, 22);
      A.fadeUp(tl, q(2, 'if'), wf - 0.1, { y: 6, d: 0.4 });
      const be = at('beta-equal', wf, 23.28);
      tl.to(q(2, 'ar'), { scale: 1.35, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1 }, be);
      sfx('tick', be, 0.35);

      // the summary: the subject panel glows green, then the two type panels glow teal
      const s = cue.summary;
      A.fadeUp(tl, $('#sum'), s, { y: 8, d: 0.5 });
      sfx('chime', s + 0.1, 0.35);
      const lw = (i, t0, w) => tl.to(q(i, 'bx').querySelector('rect'), { attr: { 'stroke-width': w, 'fill-opacity': 0.12 }, duration: 0.4 }, t0);
      lw(0, s + 0.2, 4);
      const did = at('computing', s + 2, 28.08);
      lw(0, did - 0.2, 2); lw(1, did, 4); lw(2, did + 0.15, 4);

      // idle: each finished panel's arrow breathes
      A.pulse(tl, q(0, 'ar'), st + 0.4, tr - st - 0.5, { to: 0.45 });
      A.pulse(tl, q(1, 'ar'), sp + 0.8, c - sp - 0.8, { to: 0.45 });
      A.pulse(tl, q(2, 'if'), be + 0.7, s - be - 0.7, { to: 0.5 });
      A.bob(tl, $('#sum'), s + 0.7, did - s - 0.8, 2);
      tl.to([q(1, 'ar'), q(2, 'ar')], { opacity: 0.45, duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 1 }, did + 0.4);
    },
  };
})(window);
