/* F51 · What it supposes (S11.3)
   The theorem flips over: four hypothesis rows drop in as they are said, each with its padlock. Then the finding:
   the Follows row cracks, the finding card slides in, an arrow, and Along replaces it with its witnesses.
   Last, "every time bound: nothing proved", with the three hypotheses that come from the rig. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.CT;
  const { P, t, box, arr, pill, trust, g } = D;
  const H = ['each arrival is served within its jitter', 'a Job needs no more than its Budget', 'each Kernel section is within its measured bound', 'the run follows the execution: Follows'];
  G.SCENES.F51 = {
    title: 'What it supposes',
    defaults: { duration: 40.8, cues: { find: 16.24, time: 34.72 } },
    svg: () =>
      g(box(40, 50, 470, 30, 'g', { fo: 0.08, rx: 6 }) + t(275, 70, 'the deadline theorem: every Job within R', { a: 'middle', s: 14, c: 'g', w: 700 }), { id: 'thm' }) +
      g(t(40, 70, 'the deadline theorem supposes:', { s: 15, c: 'd' }), { id: 'hd' }) +
      H.map((h, i) => g(box(40, 84 + i * 46, 470, 38, 'tr', { fo: 0.06 }) + t(84, 108 + i * 46, `${i + 1}  ${h}`, { s: 14, c: 'i' }), { id: `h${i}` }) +
        g(trust(62, 101 + i * 46, { s: 1.1 }), { id: `p${i}` })).join('') +
      `<path id="crack" d="M300 222 l14 10 l-8 8 l16 10" fill="none" stroke="${P.r}" stroke-width="3"/>` +
      g(box(560, 84, 400, 130, 'r', { fo: 0.06 }), { id: 'fbox' }) +
      g(t(576, 110, 'a proof found that Follows, as first stated,', { s: 14, c: 'r', w: 700 }), { id: 'f1' }) +
      g(t(576, 132, 'holds of no all-sporadic configuration', { s: 14, c: 'r', w: 700 }), { id: 'f2' }) +
      g(N.path('Sched/FollowsFinding.lean', 576, 156), { id: 'f3' }) +
      g(arr(760, 172, 760, 196, 'ln'), { id: 'farr' }) +
      g(box(560, 222, 400, 78, 'ln', { fo: 0.08 }) + t(576, 248, 'Along: for one execution', { s: 14, c: 'ln', w: 700 }), { id: 'along' }) +
      g(t(576, 270, 'witnesses: an entry observing the time base;\na Release followed by a dispatch', { s: 12.5, c: 'p', lh: 1.35 }), { id: 'wit' }) +
      g(box(40, 320, 920, 110, 's', { fo: 0.05 }), { id: 'tbox' }) +
      g(t(60, 350, 'every time bound: nothing proved', { s: 17, w: 700, c: 's' }), { id: 't1' }) +
      g(t(60, 376, 'no static execution-time analysis; all times are measured on the rig', { s: 14, c: 'p' }), { id: 't2' }) +
      [1, 2, 3].map(k => g(pill(560 + (k - 1) * 120, 356, 'hyp. ' + k + ' ← rig', 'a', { s: 12, h: 26, w: 110 }), { id: `pill${k}` })).join(''),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 40.8;

      // opening: the theorem card flips over to show what it supposes
      A.fadeIn(tl, $('#thm'), 0.05, 0.3);
      const tFlip = at('over', 0.5, 0.96);
      tl.to($('#thm'), { scaleY: 0, svgOrigin: '275 65', duration: 0.25, ease: 'power2.in' }, tFlip);
      tl.from($('#hd'), { scaleY: 0, svgOrigin: '275 65', opacity: 0, duration: 0.3, ease: 'power2.out' }, tFlip + 0.25);
      sfx('flip', tFlip, 0.4);

      // the four hypotheses drop in as they are said, each padlock landing on its row
      const tH = [at('each', 3, 3.76), at('no', 6, 6.72), at('each', 8.5, 9.12), at('and', 12, 12.48)];
      tH.forEach((tt, i) => {
        A.slideIn(tl, $(`#h${i}`), tt - 0.1, { x: -24, d: 0.45 });
        tl.from($(`#p${i}`), { y: -26, opacity: 0, duration: 0.45, ease: 'bounce.out' }, tt + 0.25);
        sfx('tick', tt + 0.5, 0.35);
      });

      // {find}: the Follows row is singled out; a proof cracks it
      A.glow(tl, $('#h3'), cue.find, { from: 0.45, d: 0.25, repeat: 4 });
      const tC = at('proof', cue.find, 18.64);
      A.draw(tl, $('#crack'), tC, { d: 0.35, ease: 'power2.in' });
      A.shake(tl, $('#h3'), tC + 0.3, 4);
      sfx('zap', tC + 0.25, 0.45);
      tl.from($('#fbox'), { x: 40, opacity: 0, duration: 0.5, ease: 'power2.out' }, tC + 0.2);
      A.fadeIn(tl, $('#f1'), tC + 0.4, 0.4);
      A.fadeIn(tl, $('#f2'), at('holds', tC, 21.6) - 0.1, 0.4);
      A.fadeIn(tl, $('#f3'), at('sporadic', tC, 24.16) + 0.3, 0.4);
      // "something that could never be true": the crack flares, the row shakes again
      const tN = at('never', 25, 27.36);
      A.glow(tl, $('#crack'), tN, { from: 0.25, d: 0.15, repeat: 4 });
      A.shake(tl, $('#h3'), tN, 3);
      sfx('blip', tN, 0.35);
      // "replaced with one stated for a single execution": the arrow, Along, then its two witnesses
      const tR = at('replaced', 28, 29.36);
      A.arrow(tl, $('#farr g'), tR - 0.1, 0.3);
      tl.from($('#along'), { y: -14, opacity: 0, duration: 0.5, ease: 'power2.out' }, tR + 0.2);
      sfx('whoosh', tR + 0.2, 0.25);
      const wl = $$('#wit tspan');
      const tW = at('witnesses', 32, 32.8);
      tl.from(wl[0], { fillOpacity: 0, duration: 0.4 }, tW - 0.2);
      tl.from(wl[1], { fillOpacity: 0, duration: 0.4 }, tW + 0.4);
      sfx('ding', at('proved', 33.5, 33.92), 0.35);

      // {time}: no time bound is proved; hypotheses 1 to 3 come from the rig
      A.fadeUp(tl, $('#tbox'), cue.time, { y: 16, d: 0.5 });
      A.fadeUp(tl, $('#t1'), at('no', cue.time, 35.76) - 0.15, { y: 8, d: 0.45 });
      A.fadeIn(tl, $('#t2'), at('every', 38, 38.4) - 0.1, 0.45);
      const tM = at('measured', 38.5, 39.52) - 0.2;
      [1, 2, 3].forEach(k => {
        A.pop(tl, $(`#pill${k}`), tM + (k - 1) * 0.2, { d: 0.35 });
        A.flash(tl, $(`#p${k - 1}`), tM + (k - 1) * 0.2, 1.3);
      });
      sfx('pop', tM, 0.3);

      // idle: the padlocks settle with a slight bob; the crack smoulders
      [0, 1, 2, 3].forEach(i => A.bob(tl, $(`#p${i}`), tH[3] + 1.2 + i * 0.15, cue.find - tH[3] - 1.6, 1.5));
      A.pulse(tl, $('#crack'), tC + 0.6, tN - tC - 1.0, { to: 0.5 });
      A.bob(tl, $('#along'), tR + 1.0, cue.time - tR - 1.2, 2);
    },
  };
})(window);
