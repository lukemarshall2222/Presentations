/* F34 · Every computation ends */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.OWF, { t, box, term, card, gauge } = D;

  // a gauge whose arc and needle can move: the needle is drawn pointing left (v = 0) and turned by 180·v degrees
  const GX = 200, GY = 250, GR = 100;
  const bigGauge = () => {
    const P = D.P;
    return `<path d="M${GX - GR} ${GY} A${GR} ${GR} 0 0 1 ${GX + GR} ${GY}" fill="none" stroke="${P.k}" stroke-width="16" stroke-linecap="round"/>` +
      `<path id="gv" d="M${GX - GR} ${GY} A${GR} ${GR} 0 0 1 ${GX + GR} ${GY}" fill="none" stroke="${P.g}" stroke-width="16" stroke-linecap="round"/>` +
      `<line id="gn" x1="${GX}" y1="${GY}" x2="${GX - GR * 0.82}" y2="${GY}" stroke="${P.i}" stroke-width="3" stroke-linecap="round"/>` +
      `<circle cx="${GX}" cy="${GY}" r="6" fill="${P.i}"/>`;
  };

  G.SCENES.F34 = {
    title: 'Every computation ends',
    defaults: { duration: 28, cues: { gauge: 8.4, fast: 15.28, prog: 20.8 } },
    svg: () =>
      `<g id="ban">${box(60, 18, 880, 76, 'g', { fo: 0.06 })}${t(80, 44, 'Strong Normalisation', { s: 15, c: 'g', w: 800 })}</g>` +
      `<g id="ban2">${t(80, 76, 'every legal term is strongly normalising: every reduction path ends', { s: 18 })}</g>` +
      `<g id="gg">${bigGauge()}</g>` +
      `<g id="gl">${t(GX, GY + 28, 'a positive measure; each step lowers it', { a: 'middle', s: 14, c: 'd' })}</g>` +
      `<g id="tait">${t(200, 312, 'proof not shown; a classic is Tait (1967)', { a: 'middle', s: 13, c: 'd', it: 1 })}</g>` +
      `<g id="c1">${term(390, 160, O.TWO_T, { s: 17, wires: false })}</g><g id="m1">${gauge(930, 165, 22, 0.8)}</g>` +
      `<g id="c2">${term(390, 225, '→β (λy : α → β. yv)z', { s: 17, wires: false })}</g><g id="m2">${gauge(930, 230, 22, 0.5)}</g>` +
      `<g id="c3">${term(390, 290, '→β zv', { s: 17, wires: false, mark: { 3: 'g', 4: 'g' } })}</g><g id="nf">${t(470, 290, 'normal form', { s: 14, c: 'g', w: 700 })}</g>` +
      `<g id="m3">${gauge(930, 295, 22, 0.12)}</g>` +
      `<g id="fc">${card(40, 360, 440, 140, 'finite is not fast', [], 'a')}</g>` +
      `<g id="f1">${t(56, 420, 'the measure always falls, but nobody', { s: 15 })}</g><g id="f2">${t(56, 444, 'says how high it starts: the wait can be', { s: 15 })}</g>` +
      `<g id="f3">${t(56, 468, 'enormous', { s: 15 })}</g>` +
      `<g id="pc">${card(520, 360, 440, 140, 'a programming note', [], 'd', { tc: 'i' })}</g>` +
      `<g id="p1">${t(536, 420, 'Algol 60, an early high-level language,', { s: 15 })}</g><g id="p2">${t(536, 444, 'did not guarantee termination. Any language', { s: 15 })}</g>` +
      `<g id="p3">${t(536, 468, 'powerful enough has programs that never end.', { s: 15 })}</g>`,

    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = n ? n.duration : 28;
      const so = `${GX} ${GY}`;
      // the theorem
      A.fadeIn(tl, $('#ban rect'), 0.1);
      A.fadeIn(tl, $('#ban text'), at('Strong', 0, 1.52) - 0.2);
      sfx('chime', at('Strong', 0, 1.52), 0.3);
      const ev = at('Every', 2, 3.6);
      A.fadeUp(tl, $('#ban2'), ev);
      tl.to($$('#ban2 text'), { attr: { fill: '#5fd99a' }, duration: 0.4, yoyo: true, repeat: 1 }, at('form,', ev, 5.68));
      A.pulse(tl, $('#ban rect'), 1.2, 6.4, { to: 0.6 });

      // the gauge: it fills to the starting height, then drops one notch per β step of the chain
      const g0 = cue.gauge;
      A.pop(tl, $('#gg'), g0 - 0.1, { from: 0.8 });
      tl.fromTo($('#gv'), { drawSVG: '0% 0%' }, { drawSVG: '0% 80%', duration: 0.9, ease: 'power2.out' }, g0 + 0.3);
      tl.fromTo($('#gn'), { rotation: 0, svgOrigin: so }, { rotation: 144, svgOrigin: so, duration: 0.9, ease: 'power2.out' }, g0 + 0.3);
      sfx('tick', g0 + 0.4, 0.3);
      A.fadeIn(tl, $('#gl'), g0 + 0.8);
      const s1 = at('term', g0, g0 + 1.2);
      A.fadeUp(tl, $('#c1'), s1 - 0.2);
      A.pop(tl, $('#m1'), s1 + 0.1);
      const steps = [[at('drops', s1, g0 + 1.8), '#c2', '#m2', 0.5], [at('zero:', s1, g0 + 4.3), '#c3', '#m3', 0.12]];
      steps.forEach(([ts, c, m, v]) => {
        A.fadeUp(tl, $(c), ts - 0.1);
        A.pop(tl, $(m), ts + 0.2);
        tl.to($('#gv'), { drawSVG: `0% ${v * 100}%`, duration: 0.6, ease: 'power2.inOut' }, ts + 0.2);
        tl.to($('#gn'), { rotation: 180 * v, svgOrigin: so, duration: 0.6, ease: 'back.out(1.6)' }, ts + 0.2);
        sfx('tick', ts + 0.25, 0.35);
      });
      const stop = at('stop.', steps[1][0], g0 + 5.8);
      A.pop(tl, $('#nf'), stop - 0.2);
      sfx('ding', stop - 0.1, 0.35);
      A.fadeIn(tl, $('#tait'), stop + 0.3);

      // finite is not fast: nobody says how high it starts, so the needle leaps up and crawls down again
      const c2 = cue.fast;
      A.pop(tl, $('#fc'), c2, { from: 0.9 });
      sfx('flip', c2, 0.3);
      A.fadeUp(tl, $('#f1'), c2 + 0.4);
      const hi = at('high', c2, c2 + 3.6);
      A.fadeUp(tl, $('#f2'), hi - 0.6);
      A.fadeUp(tl, $('#f3'), hi + 0.2);
      tl.to($('#gv'), { drawSVG: '0% 98%', duration: 0.5, ease: 'power2.out' }, hi - 0.2);
      tl.to($('#gn'), { rotation: 176, svgOrigin: so, duration: 0.5, ease: 'power2.out' }, hi - 0.2);
      tl.to($('#gv'), { drawSVG: '0% 12%', duration: 4.5, ease: 'power1.in' }, hi + 0.5);
      tl.to($('#gn'), { rotation: 21.6, svgOrigin: so, duration: 4.5, ease: 'power1.in' }, hi + 0.5);
      sfx('whoosh', hi - 0.2, 0.25);

      // a programming note
      const c3 = cue.prog;
      A.pop(tl, $('#pc'), c3, { from: 0.9 });
      sfx('flip', c3, 0.3);
      A.fadeUp(tl, $('#p1'), c3 + 0.4);
      A.fadeUp(tl, $('#p2'), at('promise', c3, c3 + 2.3) - 0.2);
      A.fadeUp(tl, $('#p3'), at('powerful', c3, c3 + 4.2) - 0.2);
      tl.to($$('#p3 text'), { attr: { fill: '#ff6b6b' }, duration: 0.5, yoyo: true, repeat: 1 }, at('never', c3, c3 + 6.3) - 0.1);

      // gentle idle motion
      A.pulse(tl, $('#nf'), stop + 0.8, c2 - stop - 1, { to: 0.5 });
      A.bob(tl, $('#m3'), c3 + 1, Math.max(1.4, dur - c3 - 1.6), 2);
      tl.to({}, { duration: 0.01 }, dur + 1.0);
    },
  };
})(window);
