/* F08 · What Lean adds
   Four tiles land one per cue: Runs (a chain of states, filled by induction), Assumption classes (the
   hardware's contract as a parameter), A machine semantics (halfwords decode into an instruction), Two
   provers (a Verus bar and a Lean bar on one function). On {land} a mini Ladder: the Lean bracket slides
   onto Compiled code and extends down to Binary for the stubs. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.CT;
  const { P, t, box, arr, g, rs } = D;
  const TX = i => 40 + (i % 2) * 320, TY = i => 64 + Math.floor(i / 2) * 170;
  const tile = (i, title) => g(box(TX(i), TY(i), 300, 150, 'ln', { fo: 0.05 }), { id: 'tb' + i }) + g(t(TX(i) + 16, TY(i) + 28, title, { s: 15, w: 700, c: 'ln' }), { id: 'tt' + i });

  G.SCENES.F08 = {
    title: 'What Lean adds',
    defaults: { duration: 32.96, cues: { cls: 8.96, mach: 14.72, two: 21.16, land: 28.16 } },
    svg: () => {
      const x0 = TX(0), y0 = TY(0), x1 = TX(1), y1 = TY(1), x2 = TX(2), y2 = TY(2), x3 = TX(3), y3 = TY(3);
      return tile(0, 'Runs') +
        g([0, 1, 2, 3, 4].map(k => `<circle class="st" cx="${x0 + 40 + k * 55}" cy="${y0 + 80}" r="12" fill="${P.ln}" fill-opacity="0" stroke="${P.ln}" stroke-width="2"/>`).join('') +
          [0, 1, 2, 3].map(k => `<g class="sa">${arr(x0 + 53 + k * 55, y0 + 80, x0 + 82 + k * 55, y0 + 80, 'ln', { sw: 1.5, h: 6 })}</g>`).join(''), { id: 'chain' }) +
        g(t(x0 + 16, y0 + 126, 'steps = the Kernel\'s functions', { s: 12, c: 'p' }), { id: 'c0' }) +
        tile(1, 'Assumption classes') +
        g(rs(x1 + 16, y1 + 46, ['class HSpec (hw) where', '  apply_ok : …'], { s: 12, bc: 'ln' }), { id: 'cls' }) +
        g(t(x1 + 16, y1 + 132, 'theorems hold for any instance', { s: 12, c: 'p' }), { id: 'c1' }) +
        tile(2, 'A machine semantics') +
        g(t(x2 + 16, y2 + 70, 'f3ef 8811', { s: 15, m: 1, c: 's' }), { id: 'hex' }) +
        g(arr(x2 + 110, y2 + 65, x2 + 150, y2 + 65, 'ln'), { id: 'dec' }) +
        g(t(x2 + 160, y2 + 70, 'mrs r1, basepri', { s: 13, m: 1, c: 'ln' }), { id: 'ins' }) +
        g(t(x2 + 16, y2 + 106, 'read as halfwords from\nthe linked binary', { s: 12, c: 'p' }), { id: 'c2' }) +
        tile(3, 'Two provers, one function') +
        g(box(x3 + 90, y3 + 52, 120, 40, 'ru', { l: 'unlock', ls: 14, lm: 1 }), { id: 'fn' }) +
        g(`<rect x="${x3 + 60}" y="${y3 + 46}" width="9" height="52" rx="4" fill="${P.ve}"/>` + t(x3 + 40, y3 + 120, 'Verus: source', { s: 12, c: 've' }), { id: 'vb' }) +
        g(`<rect x="${x3 + 230}" y="${y3 + 46}" width="9" height="52" rx="4" fill="${P.ln}"/>` + t(x3 + 186, y3 + 120, 'Lean: compiled', { s: 12, c: 'ln' }), { id: 'lb' }) +
        g(N.mini(700, 70, { w: 160, h: 36, br: [[2, 2, 'ln', 'Lean'], [3, 3, 'ln', 'stubs']] }), { id: 'mini' }) +
        g(t(700, 290, '3,779 build jobs, no error', { s: 14, c: 'ln', w: 700 }), { id: 'jobs' }) +
        g(t(700, 318, 'Aeneas was first tried on one\npure control law; it now carries\nthe Kernel, the drivers, the\ntables and the tools.', { s: 12.5, c: 'd' }), { id: 'hist' });
    },
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 32.96;
      const tileIn = (i, when) => {
        tl.from($('#tb' + i), { opacity: 0, y: 12, duration: 0.5, ease: 'power2.out' }, when);
        A.typeRow(tl, $('#tt' + i), when + 0.15, { d: 0.45, steps: 14 });
        sfx('whoosh', when, 0.22);
      };

      // Runs: a chain of states grows as runs are named; by induction, each state is filled from the one before
      tileIn(0, 0.2);
      const st = $$('#chain .st'), sa = $$('#chain .sa g');
      const tr = at('proves', 2, 3.6);
      st.forEach((c, k) => {
        A.pop(tl, c, tr + k * 0.32, { d: 0.35 });
        if (k < 4) A.arrow(tl, sa[k], tr + k * 0.32 + 0.12, 0.2);
      });
      sfx('patter', tr, 0.25);
      const ti = at('induction:', tr, 5.88);
      tl.to(st, { attr: { 'fill-opacity': 0.6 }, duration: 0.25, stagger: 0.22 }, ti);
      sfx('tick', ti, 0.2);
      A.fadeUp(tl, $('#c0'), ti + 1.0, { y: 6 });
      A.pulse(tl, st, ti + 1.4, cue.cls - ti - 1.5, { to: 0.5 });

      // {cls}: the hardware's contract is a parameter; theorems hold for any instance
      tileIn(1, cue.cls);
      const cl = $$('#cls .rl');
      tl.from($('#cls .rsbg'), { opacity: 0, duration: 0.35 }, cue.cls + 0.3);
      A.typeRow(tl, cl[0], cue.cls + 0.45, { d: 0.6, steps: 22 });
      A.typeRow(tl, cl[1], cue.cls + 1.1, { d: 0.4, steps: 13 });
      A.glow(tl, cl[0], at('parameter,', cue.cls, 11.16) - 0.2, { from: 0.4, d: 0.2, repeat: 2 });
      A.fadeUp(tl, $('#c1'), at('proven', cue.cls, 12.64) - 0.2, { y: 6 });
      A.pulse(tl, $('#cls .rsbg'), at('proven', cue.cls, 12.64) + 0.6, cue.mach - at('proven', cue.cls, 12.64) - 0.7, { to: 0.6 });

      // {mach}: halfwords from the linked binary decode into an instruction of the model
      tileIn(2, cue.mach);
      const th = at('model', cue.mach, 15.2);
      A.typeRow(tl, $('#hex'), th, { d: 0.5, steps: 9 });
      sfx('type', th, 0.2);
      const tn = at('instructions,', th, 16.64);
      A.arrow(tl, $('#dec g'), tn - 0.3, 0.3);
      A.typeRow(tl, $('#ins'), tn, { d: 0.6, steps: 15 });
      const tb = at('bytes', tn, 19.28);
      A.fadeUp(tl, $('#c2'), tb - 0.2, { y: 6 });
      A.glow(tl, $('#hex'), tb, { from: 0.35, d: 0.2, repeat: 2 });
      A.pulse(tl, $('#dec'), tn + 0.6, tb - tn - 0.8, { to: 0.4 });

      // {two}: Verus and Lean on the same function, from different text: a slip would have to happen twice
      tileIn(3, cue.two);
      A.pop(tl, $('#fn'), cue.two + 0.2, { from: 0.7 });
      A.slideIn(tl, $('#vb'), at('verus', cue.two, 21.6) - 0.1, { x: -24 });
      A.slideIn(tl, $('#lb'), at('lean', cue.two, 22.16) - 0.1, { x: 24 });
      const td = at('different', cue.two, 24.72);
      A.glow(tl, [$('#vb text'), $('#lb text')], td, { from: 0.4, d: 0.2, repeat: 1 });
      const tt = at('twice.', td, 27.12);
      A.flash(tl, $('#vb rect'), tt - 0.6, 1.25);
      A.flash(tl, $('#lb rect'), tt, 1.25);
      sfx('pop', tt - 0.6, 0.25);
      sfx('pop', tt, 0.25);

      // {land}: the mini Ladder; the Lean bracket slides onto Compiled code and extends to Binary for the stubs
      tl.from($$('#mini .shelf'), { y: 10, opacity: 0, duration: 0.4, stagger: 0.07 }, cue.land);
      const br = $$('#mini .brkt'), tc = at('compiled', cue.land, 29.2);
      tl.from(br[0], { x: 70, opacity: 0, duration: 0.6, ease: 'power3.out' }, tc - 0.3);
      tl.to($('#mini .shelf[data-i="2"] rect'), { attr: { 'fill-opacity': 0.3 }, duration: 0.4 }, tc + 0.2);
      sfx('whoosh', tc - 0.3, 0.3);
      const tx = at('reaches', tc, 30.52);
      tl.from(br[1].querySelector('rect'), { scaleY: 0, svgOrigin: `0 ${70 + 3 * 36 - 7}`, duration: 0.5, ease: 'power2.out' }, tx);
      tl.from(br[1].querySelector('text'), { opacity: 0, x: -6, duration: 0.4 }, tx + 0.3);
      tl.to($('#mini .shelf[data-i="3"] rect'), { attr: { 'fill-opacity': 0.25 }, duration: 0.4 }, tx + 0.3);
      A.fadeUp(tl, $('#jobs'), tx + 0.6, { y: 6 });
      A.fadeIn(tl, $('#hist'), tx + 1.0, 0.6);
    },
  };
})(window);
