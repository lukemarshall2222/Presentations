/* F08 · What type does a machine have? */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.TFT, { t, term, brace, machine } = D;
  const J = O.SELF + ' : ∗ → ∗', S = 28, ax = i => O.at(400, J, i, S);
  const X0 = ax(0) - S * 0.3; // left edge of J, so the '?' stand-in lines up with the kind
  const TW = O.TWO + ' : ∗ → (∗ → ∗)';

  G.SCENES.F08 = {
    title: 'What type does a machine have?',
    defaults: { duration: 32.16, cues: { so: 9.04, two: 18.4, super: 22.48 } },
    svg: () =>
      `<g id="f1">${O.ty(80, 80, 'α : ∗', { s: 24 })}${t(200, 80, 'α is a type', { s: 15, c: 'd' })}</g>` +
      `<g id="f2">${O.ty(400, 80, 'α → α : ∗', { s: 24 })}${t(580, 80, 'α → α is a type', { s: 15, c: 'd' })}</g>` +
      `<g id="jhl"><rect x="${ax(0) - 12}" y="${200 - S * 0.95}" width="${ax(12) - ax(0) + 24}" height="${S * 1.3}" rx="8" fill="${D.col('f')}" fill-opacity=".12" stroke="${D.col('f')}" stroke-width="1.5"/></g>` +
      `<g id="j">${term(400, 200, J, { s: S, a: 'middle' })}</g>` +
      `<g id="q">${term(ax(16), 200, '?', { s: S, a: 'middle', wires: false, ink: 'a' })}</g>` +
      `<g id="bin">${brace(ax(16) - 10, ax(16) + 10, 230, '', 'q')}${t(ax(16) - 14, 261, 'a type in', { a: 'middle', s: 13, c: 'q', w: 700 })}</g>` +
      `<g id="bout">${brace(ax(20) - 10, ax(20) + 10, 230, '', 'q')}${t(ax(20) + 24, 261, 'a type out', { a: 'middle', s: 13, c: 'q', w: 700 })}</g>` +
      `<g id="two">${term(400, 340, TW, { s: 24, a: 'middle' })}</g>` +
      `<g id="twoc">${t(400, 395, 'two types in, a type out', { a: 'middle', s: 14, c: 'd' })}</g>` +
      `<g id="mach">${machine(850, 230, { ins: ['∗'], out: '∗', w: 130 })}</g>` +
      `<g id="mk">${O.ty(850, 330, '∗ → ∗', { s: 22, a: 'middle' })}</g>` +
      `<g id="mc">${t(850, 358, 'the type of a machine', { a: 'middle', s: 14, c: 'q' })}</g>` +
      `<g id="sup">${t(500, 460, 'star was the type of all types; now we need more super-types like it', { a: 'middle', s: 16, c: 'd' })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 32.16;
      const jg = $$('#j .gl'), glyph = i => jg.find(g => +g.dataset.i === i);

      // the question first: λα : ∗. α → α : ?
      tl.from([$('#j'), $('#q')], { y: 12, opacity: 0, duration: 0.55, ease: 'power2.out' }, 0.15);
      sfx('pop', 0.2, 0.3);
      A.pulse(tl, $('#q'), 0.9, 8, { to: 0.4 });

      // two facts, each with a rose ∗
      const st1 = at('star', 4, 5.2), f1s = $$('#f1 .gl').find(g => g.textContent === '∗');
      A.fadeUp(tl, $('#f1'), at('alpha', 2, 2.64) - 0.1);
      tl.from(f1s, { scale: 2.2, transformOrigin: '50% 50%', duration: 0.45, ease: 'back.out(2)' }, st1);
      sfx('blip', st1, 0.35);
      const a2 = at('and', 6, 6.16), f2s = $$('#f2 .gl').find(g => g.textContent === '∗');
      A.fadeUp(tl, $('#f2'), a2);
      tl.from(f2s, { scale: 2.2, transformOrigin: '50% 50%', duration: 0.45, ease: 'back.out(2)' }, at('too', a2, 8.08) - 0.2);
      sfx('blip', at('too', a2, 8.08) - 0.2, 0.3);

      // so: the machine part lights, its type wires draw
      const so = cue.so;
      tl.from($('#jhl rect'), { opacity: 0, scaleX: 0.6, transformOrigin: '50% 50%', duration: 0.45, ease: 'power2.out' }, so);
      A.wires(tl, $('#j'), so + 0.3, { only: 'type' });
      sfx('shimmer', so, 0.35);
      // a type in, a type out: the kind builds under its braces, the '?' gives way
      const tin = at('star', so + 2, so + 3.7), tout = at('star', tin + 0.5, so + 5.9), sts = at('star', tout + 0.5, 16.8);
      tl.to($('#q'), { opacity: 0, duration: 0.25 }, tin - 0.15);
      tl.from(glyph(16), { opacity: 0, scale: 0, transformOrigin: '50% 50%', duration: 0.4, ease: 'back.out(2)' }, tin);
      A.draw(tl, $('#bin path'), tin + 0.1, { d: 0.4 });
      A.fadeIn(tl, $('#bin text'), tin + 0.3, 0.35);
      tl.from(glyph(20), { opacity: 0, scale: 0, transformOrigin: '50% 50%', duration: 0.4, ease: 'back.out(2)' }, tout);
      A.draw(tl, $('#bout path'), tout + 0.1, { d: 0.4 });
      A.fadeIn(tl, $('#bout text'), tout + 0.3, 0.35);
      sfx('pop', tin, 0.35); sfx('pop', tout, 0.35);
      tl.from(glyph(18), { opacity: 0, x: -8, duration: 0.35, ease: 'power2.out' }, sts);
      tl.to(glyph(18), { scale: 1.35, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1 }, sts + 0.4);
      sfx('ding', sts + 0.3, 0.35);
      A.pulse(tl, $('#jhl rect'), so + 0.8, cue.two - so - 1.2, { to: 0.45 });

      // two inputs
      const tw = cue.two;
      A.fadeUp(tl, $('#two'), tw, { d: 0.5 });
      A.wires(tl, $('#two'), tw + 0.35, { only: 'type' });
      sfx('whoosh', tw, 0.3);
      A.fadeIn(tl, $('#twoc'), at('machine', tw, tw + 0.64) + 0.1, 0.4);
      const kstars = $$('#two .gl').filter(g => +g.dataset.i >= 23 && g.textContent === '∗');
      kstars.forEach((g, i) => tl.to(g, { scale: 1.45, transformOrigin: '50% 50%', duration: 0.18, yoyo: true, repeat: 1 }, [20.16, 20.8, 21.44][i] || tw + 2 + i * 0.6));

      // super: a machine, and its type ∗ → ∗
      const su = cue.super;
      tl.from($('#mach'), { scale: 0.6, opacity: 0, transformOrigin: '50% 50%', duration: 0.55, ease: 'back.out(1.7)' }, su);
      sfx('whoosh', su, 0.35);
      A.fadeUp(tl, $('#sup'), su + 0.3, { y: 8, d: 0.5 });
      const ss = at('star', su + 4, 27.68);
      tl.from($('#mk'), { y: -22, opacity: 0, scale: 0.8, transformOrigin: '50% 50%', duration: 0.5, ease: 'back.out(2)' }, ss - 0.1);
      sfx('chime', ss, 0.4);
      A.fadeIn(tl, $('#mc'), at('machine', ss, 29.44) - 0.2, 0.4);

      // idle: the hopper star glows, the machine bobs
      A.pulse(tl, $('#mach polygon'), su + 0.7, dur - su - 1, { to: 0.35 });
      A.bob(tl, $('#mach'), su + 0.8, dur - su - 1, 2.5);
    },
  };
})(window);
