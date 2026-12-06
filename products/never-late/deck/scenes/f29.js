/* F29 · The words the tools use (S8.4)
   A vocabulary card in two columns. Each term (lilac mono name + its gloss) lands as the narrator names it;
   a soft lilac marker slides to the term just named and breathes there. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.NL;
  const { t, g } = D;
  const V = [['App_Declaration', 'the rsk::app! block'], ['Kernel', 'privileged code; the only unsafe in a build'], ['Health_Monitor', 'detects overruns, misses, MIT violations, faults'], ['Generator', 'rsk-gen: tables, types, linker script'], ['Task_Model', 'the JSON the Analyzer reads'],
    ['Analyzer', 'the response-time analysis'], ['App_Prover', 'Creusot on the Partition crates'], ['Profile_Lint', 'rejects what the Profile forbids'], ['Link_Checker', 'inspects the linked ELF'], ['Config_Checker', 'recomputes the config independently'],
    ['Flight_Build', 'a device build, debug output removed'], ['HIL rig', 'boards + logic analyzer that measure timing'], ['semihosting', 'how the emulator prints and exits'], ['safe state', 'where the system goes at the end, or on escalation'], ['operating duration', 'how long it runs before the safe state']];
  const X = i => 40 + (i % 2) * 470, Y = i => 100 + Math.floor(i / 2) * 52;
  // the spoken word that names each term, and the earliest time to look for it
  const SAY = [['app', 5, 5.52], ['kernel', 6.5, 7.28], ['health', 8, 8.44], ['generator', 12, 12.64], ['task', 13, 13.84],
    ['analyzer', 15, 15.76], ['app', 16, 16.96], ['profile', 18, 18.32], ['link', 19, 19.52], ['config', 20, 20.56],
    ['flight', 21.5, 22.08], ['hardware', 22.5, 23.2], ['semihosting', 24, 24.32], ['safe', 25, 25.52], ['operating', 26, 26.72]];

  G.SCENES.F29 = {
    title: 'The words the tools use',
    defaults: { duration: 30.72, cues: { mid: 15.6, last: 21.92 } },
    svg: () =>
      g(`<rect x="${X(0) - 10}" y="${Y(0) - 19}" width="450" height="48" rx="7" fill="${D.P.l}" fill-opacity=".1" stroke="${D.P.l}" stroke-opacity=".45" stroke-width="1.5"/>` +
        `<rect x="${X(0) - 10}" y="${Y(0) - 19}" width="4" height="48" rx="2" fill="${D.P.l}"/>`, { id: 'cur' }) +
      g(N.hd('The words the tools use'), { id: 'hd' }) +
      g(t(28, 62, 'in generated files, reports and error messages', { s: 14, c: 'd' }), { id: 'sub' }) +
      V.map(([k, v], i) => g(
        g(t(X(i), Y(i), k, { s: 15, m: 1, c: 'l', w: 700 }), { cls: 'nm' }) +
        g(t(X(i), Y(i) + 22, v, { s: 13, c: 'p' }), { cls: 'gl' }), { id: 'v' + i, cls: 'term' })).join(''),
    build(tl, ctx) {
      const { $, $$, at, sfx, n } = ctx;
      const dur = n ? n.duration : 30.72;

      // opening: the heading, then the line about where these names turn up
      A.fadeUp(tl, $('#hd'), 0.1, { y: 10 });
      A.fadeIn(tl, $('#sub'), at('generated', 1, 1.52) - 0.2, 0.6);
      sfx('whoosh', 0.1, 0.25);

      // each term lands as it is named; the marker slides to it
      const cur = $('#cur');
      const T = SAY.map(([w, after, fb]) => at(w, after, fb) - 0.12);
      V.forEach((_, i) => {
        const el = $('#v' + i), ti = T[i];
        A.slideIn(tl, el.querySelector('.nm'), ti, { x: -18, d: 0.4 });
        A.fadeUp(tl, el.querySelector('.gl'), ti + 0.2, { y: 6, d: 0.45 });
        if (i === 0) tl.from(cur, { opacity: 0, duration: 0.35 }, ti);
        else tl.to(cur, { x: X(i) - X(0), y: Y(i) - Y(0), duration: 0.35, ease: 'power2.inOut' }, ti - 0.05);
        // the name itself brightens once as it is spoken
        A.flash(tl, el.querySelector('.nm'), ti + 0.4, 1.06);
      });
      // one soft sound per group of five (the column filling, then the next group)
      [0, 5, 10].forEach(i => sfx('pop', T[i], 0.25));

      // idle: the marker breathes on the term just named, from the first term to the end
      const m = cur.querySelectorAll('rect');
      A.pulse(tl, m, T[0] + 0.4, dur - T[0] - 0.7, { to: 0.45 });
      // "pause here": the whole card lifts gently
      A.bob(tl, $$('.term'), Math.min(at('pause', 27, 28.32), dur - 3), 2.8, 1.5);
    },
  };
})(window);
