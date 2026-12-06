/* F39 · The timing contract (S11.5)
   The five-row table fills row by row as each attribute is spoken (a highlight bar steps down with it; each row's
   consequence types in on its word); the amber contract line; then the board note. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.NL;
  const { t, g, P } = D;

  function reveal(tl, el, pts) {
    const n = el.textContent.length;
    let W = 0;
    try { W = el.getComputedTextLength(); } catch (e) { W = 0; }
    const frac = k => (k >= n ? 1 : W > 0 ? el.getSubStringLength(0, k) / W : k / n);
    const ins = k => `inset(-30% ${(100 - frac(k) * 100 - (k >= n ? 3 : 0)).toFixed(2)}% -30% -3%)`;
    pts.forEach(([k, at, d], i) => i
      ? tl.to(el, { clipPath: ins(k), duration: d || 0.3, ease: 'power1.out' }, at)
      : tl.fromTo(el, { clipPath: ins(0) }, { clipPath: ins(k), duration: d || 0.3, ease: 'power1.out' }, at));
  }

  G.SCENES.F39 = {
    title: 'The timing contract',
    defaults: { duration: 36.64, cues: { contract: 21.92, board: 27.84 } },
    svg: () =>
      `<rect id="bar" x="32" y="106" width="936" height="34" rx="6" fill="${P.a}" fill-opacity=".09" stroke="${P.a}" stroke-opacity=".35" stroke-width="1.2"/>` +
      g(N.tbl(40, 90, [{ w: 150, m: 1 }, { w: 330 }, { w: 440 }], [
        ['attribute', 'meaning', 'when broken'],
        ['a|period / mit', 'release interval / min. inter-arrival', 'inside the MIT: deferred; > mit_threshold in a row: a fault'],
        ['a|offset', 'delay of the first release', 'never broken; spreads releases'],
        ['a|deadline', 'Release → finished by', 'the deadline_miss response'],
        ['a|budget', 'execution time per Job', 'the overrun response'],
        ['a|priority', '1–7, 7 most urgent', 'shared priorities allowed; earlier release first']], { s: 14, rh: 40 }), { id: 'tbl' }) +
      g(N.cap('The same numbers feed the analysis: the contract between the application and the proof.', 'a', 360), { id: 'cap' }) +
      g(t(500, 410, 'on the board, every slice of a Job counts, including its supervisor calls', { a: 'middle', s: 14, c: 'p' }), { id: 'b1' }) +
      g(t(500, 434, '(the demo\'s Budgets went up after the first measurements)', { a: 'middle', s: 13, c: 'd' }), { id: 'b2' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 36.64;

      // the header and its rule
      const rows = $$('#tbl .trow');
      A.fadeIn(tl, rows[0], 0.15, 0.5);
      A.draw(tl, $('#tbl > line'), 0.3, { d: 0.7 });

      // row by row: attribute + meaning slide in on the attribute's word, the consequence types in on its own
      const R = [
        { w: ['release', 3.88], c: [[24, at('deferred', 3, 5.6) - 0.2, 0.45], [59, at('too', 5.6, 6.88), 1.5]] },
        { w: ['offset', 9.36], c: [[30, at('spreads', 9, 10.16) - 0.1, 0.6]] },
        { w: ['missed', 12.0], c: [[26, at('triggers', 12, 12.88), 0.6]] },
        { w: ['exhausted', 14.96], c: [[21, at('overrun', 14.9, 16.4) - 0.1, 0.5]] },
        { w: ['priorities', 17.92], c: [[26, at('shared', 17.9, 18.88) - 0.1, 0.5], [48, at('earlier', 18.9, 19.84) - 0.1, 0.6]] },
      ];
      const bar = $('#bar');
      R.forEach((r, k) => {
        const row = rows[k + 1], cells = row.querySelectorAll('text');
        const tt = at(r.w[0], k ? R[k - 1].w[1] : 2, r.w[1]) - 0.15;
        r.w[1] = tt;
        A.slideIn(tl, [cells[0], cells[1]], tt, { x: -18, d: 0.4, stagger: 0.12 });
        reveal(tl, cells[2], r.c);
        sfx('flip', tt, 0.22);
        if (k === 0) tl.from(bar, { opacity: 0, duration: 0.3 }, tt);
        else tl.to(bar, { y: 40 * k, duration: 0.35, ease: 'power2.inOut' }, tt);
      });
      // "too many in a row is a fault": the consequence flashes red-ish once it is complete
      A.flash(tl, rows[1].querySelectorAll('text')[2], at('fault', 6, 8.32), 1.04);
      tl.to(bar, { opacity: 0, duration: 0.4 }, cue.contract - 0.3);

      // the contract: the attribute column glows, the amber line rises
      A.fadeUp(tl, $('#cap'), cue.contract, { y: 10, d: 0.6 });
      const attrs = rows.slice(1).map(r => r.querySelector('text'));
      tl.to(attrs, { scale: 1.08, transformOrigin: '0% 50%', duration: 0.25, yoyo: true, repeat: 1, stagger: 0.1, ease: 'power1.out' }, at('numbers', cue.contract, 22.32));
      sfx('shimmer', at('numbers', cue.contract, 22.32), 0.25);
      A.flash(tl, $('#cap'), at('contract', cue.contract, 25.04), 1.04);

      // the board note
      A.fadeUp(tl, $('#b1'), cue.board, { y: 8, d: 0.5 });
      A.fadeUp(tl, $('#b2'), at("demo's", cue.board, 33.6) - 0.1, { y: 8, d: 0.5 });
      A.flash(tl, $('#tbl .trow[data-i="4"]'), at('budget', cue.board, 30.96), 1.03);

      // idle: the bar breathes on its row, the contract line and the note pulse gently
      A.pulse(tl, $('#cap'), at('proof', cue.contract, 26.96) + 0.4, cue.board - at('proof', cue.contract, 26.96) - 0.2, { to: 0.7 });
      A.bob(tl, $('#tbl'), 0.9, R[0].w[1] - 1.1, 1.5);
      A.bob(tl, $('#tbl'), cue.contract + 0.5, cue.board - cue.contract - 0.6, 1.5);
      A.pulse(tl, $('#b2'), at("demo's", cue.board, 33.6) + 0.6, dur - at("demo's", cue.board, 33.6) - 0.8, { to: 0.6 });
      A.pulse(tl, $('#b1'), cue.board + 0.7, at("demo's", cue.board, 33.6) - cue.board - 0.8, { to: 0.6 });
    },
  };
})(window);
