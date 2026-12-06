/* F23 · A 64-bit clock from a 32-bit counter (S5.2)
   Top: the readings before a wrap. Below: the 32-bit counter rolls FFFF FFFE → 0000 0001 and wraps,
   while the 64-bit instant rolls on through the carry. Then the Evidence Card with its padlocked
   assumption; on {arm} the padlock turns into a ✓, since a compare is armed within 2,000,000 ticks. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.CT;
  const { t, box, arr, pill, g, check, ecard } = D;
  // an odometer; every digit's text is a .dg[data-i] (i counts digits, skipping spaces)
  const odo = (x, y, digits, c, lab) => { let k = 0;
    return (lab ? t(x - 16, y + 30, lab, { a: 'end', s: 14, c: 'd' }) : '') + [...digits].map((d, i) => d === ' ' ? '' :
      `<g class="dc">` + box(x + i * 30, y, 26, 40, c, { fo: 0.1, rx: 4 }) + `<g class="dg" data-i="${k++}">` + t(x + i * 30 + 13, y + 28, d, { a: 'middle', s: 20, m: 1, c, w: 700 }) + '</g></g>').join(''); };
  const V32 = ['FFFFFFFE', 'FFFFFFFF', '00000000', '00000001'];
  const V64 = ['00000000FFFFFFFE', '00000000FFFFFFFF', '0000000100000000', '0000000100000001'];

  G.SCENES.F23 = {
    title: 'A 64-bit clock from a 32-bit counter',
    defaults: { duration: 24.56, cues: { card: 6.24, arm: 16.96 } },
    svg: () =>
      g(odo(630, 150, 'FFFF FFFE', 's', '32-bit counter'), { id: 'c32a' }) +
      g(odo(330, 80, '0000 0000 FFFF FFFE', 'g', '64-bit instant'), { id: 'c64a' }) +
      g(arr(500, 210, 500, 236, 'd'), { id: 'down' }) +
      // the rolling rows start at the "before" values; the roll brings them to the sketch's "after" values
      g(odo(630, 300, 'FFFF FFFE', 's', ''), { id: 'c32b' }) +
      g(odo(330, 240, '0000 0000 FFFF FFFE', 'g', ''), { id: 'c64b' }) +
      g(t(615, 326, 'wrapped', { a: 'end', s: 13, c: 's' }), { id: 'wrapped' }) +
      g(ecard(150, 370, 700, 'The 64-bit instant is the true tick count across every wrap.', 'VL', { s: 15, as: 'two readings less than one counter period apart' }), { id: 'card' }) +
      g(check(170, 440, 'g', 17), { id: 'ok' }) +
      g(pill(250, 486, 'proved too: a housekeeping compare is armed within 2,000,000 ticks', 'g', { s: 13 }), { id: 'pill' }) +
      g(N.path('ArchState::extend · Hw/TimeBaseProofs.lean', 28, 548), { id: 'path' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 24.56;

      // roll an odometer through its values at the given times; changed digits drop in from above
      const roll = (row, vals, times) => {
        const dg = $$(row + ' .dg'), txt = dg.map(d => d.querySelector('text'));
        const st = { v: 0 };
        tl.fromTo(st, { v: 0 }, { v: vals.length - 1, duration: times[times.length - 1] - times[0] + 0.01, ease: 'none', immediateRender: false,
          onUpdate: () => {
            const s = Math.min(vals.length - 1, Math.floor(st.v + 1e-6));
            txt.forEach((tx, i) => { const ch = vals[s][i]; if (tx.textContent !== ch) tx.textContent = ch; });
          } }, times[0]);
        times.forEach((tt, k) => { if (!k) return;
          const ch = dg.filter((d, i) => vals[k][i] !== vals[k - 1][i]);
          tl.fromTo(ch, { y: -12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.16, ease: 'power2.out', immediateRender: false }, tt);
          sfx('tick', tt, 0.25);
        });
      };

      // the 32-bit hardware counter, then it wraps
      A.fadeUp(tl, $$('#c32a .dc'), 0.3, { y: 8, d: 0.4, stagger: 0.04 });
      A.fadeIn(tl, $('#c32a > text'), 0.3, 0.4);
      tl.to($$('#c32a .dc rect'), { attr: { 'fill-opacity': 0.35 }, duration: 0.3, yoyo: true, repeat: 1, stagger: 0.03 }, at('thirty-two', 0.5, 1.36));
      const tW = at('wraps', 2, 3.2);
      A.arrow(tl, $('#down g'), tW - 1.0, 0.35);
      A.fadeUp(tl, $$('#c32b .dc'), tW - 0.8, { y: 8, d: 0.35, stagger: 0.03 });
      roll('#c32b', V32, [tW - 0.4, tW - 0.1, tW + 0.2, tW + 0.5]);
      A.fail(tl, $('#wrapped'), tW + 0.3, null);
      sfx('zap', tW + 0.25, 0.3);

      // the Kernel's 64-bit instant: it rolls through the carry and keeps counting
      const tK = at('kernel\'s', 3.5, 4.4) - 0.2;
      A.fadeUp(tl, $$('#c64a .dc'), tK, { y: 8, d: 0.35, stagger: 0.02 });
      A.fadeIn(tl, $('#c64a > text'), tK, 0.4);
      A.fadeUp(tl, $$('#c64b .dc'), tK + 0.3, { y: 8, d: 0.35, stagger: 0.02 });
      const tI = at('instant', tK, 4.96) - 0.1;
      roll('#c64b', V64, [tI, tI + 0.25, tI + 0.5, tI + 0.75]);
      const tD = at('doesn\'t', tI, 5.28) + 0.3;
      tl.to($$('#c64b .dc rect'), { attr: { 'fill-opacity': 0.35 }, duration: 0.25, yoyo: true, repeat: 1, stagger: 0.02 }, tD);
      sfx('ding', tD, 0.3);

      // the card: true count across every wrap; Verus and Lean on their words; the assumption's padlock drops in
      const card = $('#card .ec');
      tl.from(card, { y: 30, opacity: 0, duration: 0.55, ease: 'power3.out' }, cue.card);
      sfx('whoosh', cue.card, 0.3);
      const lock = $('#card .trust'), asT = [...$$('#card .ec > text')].pop();
      tl.set([lock, asT], { opacity: 0 }, 0);   // hidden until "assuming"
      A.flash(tl, $('#c64b'), at('true', cue.card, 9.04), 1.03);
      A.glow(tl, $('#wrapped'), at('wrap', cue.card, 10.8), { from: 0.3, repeat: 2 });
      $$('#card .bdg').forEach((b, k) => A.pop(tl, b, at(k ? 'lean' : 'verus', cue.card, k ? 12.96 : 11.92) - 0.1, { from: 0, d: 0.35 }));
      sfx('pop', at('verus', cue.card, 11.92), 0.3);
      const tAs = at('assuming', cue.card, 13.68);
      const ls = +gsap.getProperty(lock, 'scaleX');
      tl.fromTo(lock, { scale: ls * 2.2, opacity: 0, transformOrigin: '50% 50%' }, { scale: ls, opacity: 1, transformOrigin: '50% 50%', duration: 0.45, ease: 'bounce.out', immediateRender: false }, tAs - 0.2);
      tl.fromTo(asT, { opacity: 0, x: -8 }, { opacity: 1, x: 0, duration: 0.4, ease: 'power2.out', immediateRender: false }, tAs);
      sfx('door', tAs, 0.3);
      A.bob(tl, $('#c32b'), tW + 1.2, cue.card - tW - 1.3, 1.5);

      // arm: the assumption glows; it is proved as well: the padlock turns into a ✓; the pill lands
      A.glow(tl, asT, cue.arm, { from: 0.4, repeat: 2 });
      const tP = at('proved', cue.arm, 18.04);
      tl.to(lock, { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.3, ease: 'back.in(2)' }, tP);
      A.pass(tl, $('#ok'), tP + 0.3, sfx);
      tl.to(asT, { fill: D.P.g, duration: 0.4 }, tP + 0.3);
      const tAf = at('after', tP, 19.36);
      tl.from($('#pill'), { y: 16, opacity: 0, duration: 0.5, ease: 'power3.out' }, tAf);
      sfx('whoosh', tAf, 0.25);
      A.flash(tl, $('#pill'), at('million', tAf, 23.44), 1.06);
      A.fadeIn(tl, $('#path'), tAf + 0.5, 0.4);
      A.pulse(tl, $('#wrapped'), tAf, 3.2, { to: 0.5 });
      A.bob(tl, $('#card'), cue.arm + 0.4, dur - cue.arm - 0.5, 1.5);
    },
  };
})(window);
