/* F49 · The Analyzer (S11.1)
   The recurrence builds term by term as each term is spoken (work, blocking, overhead, interference, once per release);
   then the iteration from below, w0 = 3 → w1 = 4 → w2 = 4, settling on the least fixed point; then the card. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.CT;
  const { P, t, box, line, ecard, g } = D;
  const EQ = ['w  =  ', 'base', '  +  Σ  ', '⌈(w + Jₖ) / Tₖ⌉', ' · Cₖ'];
  const SUB = ['base = C', ' + B (blocking)', ' + O (Kernel overhead)', ' · the sum runs over more urgent Tasks'];
  const IT = [[3, 'w₀ = 3'], [4, 'w₁ = 4'], [4, 'w₂ = 4']];
  G.SCENES.F49 = {
    title: 'The Analyzer',
    defaults: { duration: 35.12, cues: { iter: 15.92, card: 23.28 } },
    svg: () =>
      g(box(100, 64, 800, 110, 'a', { fo: 0.05 }), { id: 'eqbox' }) +
      `<text id="eq" x="500" y="110" font-size="28" fill="${P.a}" text-anchor="middle" font-weight="700" class="mono" xml:space="preserve">` +
      EQ.map((s, i) => `<tspan id="e${i}">${D.e(s)}</tspan>`).join('') + '</text>' +
      `<text id="sub" x="500" y="150" font-size="14" fill="${P.p}" text-anchor="middle" font-weight="500">` +
      SUB.map((s, i) => `<tspan id="s${i}">${D.e(s)}</tspan>`).join('') + '</text>' +
      g(line(150, 250, 850, 250, 'k', { sw: 3 }), { id: 'nl' }) +
      `<circle id="fpring" cx="710" cy="250" r="17" fill="none" stroke="${P.g}" stroke-width="2"/>` +
      IT.map(([v, l], i) => g(`<circle cx="${150 + v * 140}" cy="250" r="${10 - i * 2}" fill="${P.a}" opacity="${0.5 + i * 0.25}"/>`, { id: `w${i}` }) +
        g(t(150 + v * 140, 226 - i * 18, l, { a: 'middle', s: 14, m: 1, c: 'a' }), { id: `w${i}l` })).join('') +
      g(t(830, 290, 'least fixed point', { a: 'end', s: 16, c: 'g', w: 700 }), { id: 'lfp' }) +
      g(ecard(100, 320, 800, 'The response time reported is the least fixed point of the recurrence; the blocking,\noverhead and interference terms are as specified; the verdict follows.', 'VL', { s: 14 }), { id: 'card' }) +
      g(t(100, 430, 'proved also: which inputs are refused, how names resolve · not proved: the JSON readers, the report text', { s: 13, c: 'd' }), { id: 'small' }) +
      g(N.path('rsk-analyzer: rta.rs · terms.rs · Rta/*.lean', 100, 456), { id: 'path' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 35.12;
      // a glow for a <tspan> (opacity does not apply to it): blink its fill-opacity, ending full
      const glowT = (el, tt, o = {}) => el && tl.fromTo(el, { fillOpacity: o.from }, { fillOpacity: 1, duration: o.d, yoyo: true, repeat: o.repeat + (o.repeat % 2), ease: 'sine.inOut', immediateRender: false }, tt);
      // a term arrives: it fades in from white to amber (the equation) or simply fades in (the labels underneath)
      const term = (sel, tt, hot = true) => tl.from($(sel), Object.assign({ fillOpacity: 0, duration: hot ? 0.8 : 0.5, ease: 'power1.out' }, hot ? { fill: '#ffffff' } : {}), tt);

      // opening: the Analyzer's box; "w =" as the analyzer is named
      A.fadeIn(tl, $('#eqbox'), 0.2, 0.6);
      term('#e0', at('analyzer', 1, 1.84));
      A.flash(tl, $('#eqbox'), at('recurrence', 4, 4.6), 1.03);
      // its own work, plus the longest blocking, plus kernel overhead: base
      const tW = at('work', 5, 6.08) - 0.15;
      term('#e1', tW); term('#s0', tW, false);
      sfx('tick', tW, 0.3);
      term('#s1', at('blocking', 7, 7.44) - 0.1, false);
      sfx('tick', at('blocking', 7, 7.44), 0.3);
      term('#s2', at('overhead', 8, 8.88) - 0.1, false);
      sfx('tick', at('overhead', 8, 8.88), 0.3);
      // plus the interference of more urgent tasks
      const tI = at('interference', 9, 10.08) - 0.1;
      term('#e2', tI); term('#e4', tI + 0.15); term('#s3', tI + 0.3, false);
      sfx('tick', tI, 0.3);
      // each counted once per release that can land in the window
      const tR = at('once', 12, 13.2) - 0.1;
      term('#e3', tR);
      sfx('pop', tR, 0.3);
      glowT($('#e3'), at('window', 14, 14.88) - 0.2, { from: 0.45, d: 0.25, repeat: 2 });

      // {iter}: iterate from below until it stops
      A.draw(tl, $('#nl line'), cue.iter, { d: 0.6 });
      const t0 = at('below', cue.iter, 16.56) - 0.1, t1 = at('number', cue.iter, 17.52) - 0.2, t2 = at('changing', cue.iter, 18.32) - 0.1;
      A.pop(tl, $('#w0'), t0, { d: 0.35 }); A.fadeUp(tl, $('#w0l'), t0 + 0.05, { y: 6, d: 0.35 });
      sfx('tick', t0, 0.35);
      tl.from($('#w1'), { x: -140, opacity: 0, duration: 0.5, ease: 'power2.inOut' }, t1);
      A.fadeUp(tl, $('#w1l'), t1 + 0.35, { y: 6, d: 0.35 });
      sfx('tick', t1 + 0.4, 0.35);
      A.pop(tl, $('#w2'), t2, { d: 0.35 }); A.fadeUp(tl, $('#w2l'), t2 + 0.05, { y: 6, d: 0.35 });
      sfx('tick', t2, 0.35);
      // "the least fixed point, and the response-time bound"
      const tL = at('least', cue.iter, 19.84) - 0.1;
      A.fadeUp(tl, $('#lfp'), tL, { y: 8, d: 0.45 });
      A.pop(tl, $('#fpring'), tL, { from: 2, d: 0.45, ease: 'power2.out' });
      sfx('ding', tL + 0.1, 0.4);
      glowT($('#e0'), at('bound', 21.5, 22.24) - 0.3, { from: 0.4, d: 0.25, repeat: 2 });

      // {card}: Verus and Lean both prove it
      A.fadeUp(tl, $('#card'), cue.card - 0.1, { y: 20, d: 0.55 });
      sfx('flip', cue.card, 0.35);
      const bd = $$('#card .bdg');
      A.pop(tl, bd[0], cue.card + 0.1, { d: 0.3, ease: 'back.out(3)' });
      A.pop(tl, bd[1], at('lean', cue.card, 23.92), { d: 0.3, ease: 'back.out(3)' });
      const ln2 = $$('#card .ec > text tspan')[1];
      if (ln2) tl.from(ln2, { fillOpacity: 0, duration: 0.5 }, at('each', 27, 27.28) - 0.2);
      // "each term is as specified": the terms under the equation answer
      ['#s1', '#s2', '#e3'].forEach((s, k) => glowT($(s), at('term', 27, 27.52) + k * 0.25, { from: 0.4, d: 0.2, repeat: 2 }));
      A.flash(tl, $('#card'), at('follows', 29, 30.24) - 0.2, 1.02);
      // the small print: tested, not proved
      A.fadeIn(tl, $('#small'), at('input', 31, 31.44) - 0.1, 0.5);
      A.fadeIn(tl, $('#path'), at('report', 32, 32.32), 0.5);

      // idle: the fixed point keeps a gentle pulse
      A.pulse(tl, $('#fpring'), tL + 0.6, dur - tL - 1.0, { to: 0.25 });
    },
  };
})(window);
