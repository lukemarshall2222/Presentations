/* F38 · Busy for 3 ms, and what you can't write (S11.3, S11.4)
   The busy loop types in, its while line lights and the second guard is underlined; the Budget Meter (1 ms) drains
   against 3 ms of work (QEMU: nothing; board: END_JOB) and refills at 4 ms; seven "can't write" cards pop as named;
   then the gen --check note. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM;
  const { t, box, rs, meter, g, P } = D;
  const CODE = ["#[allow(unused_labels)]", 'pub fn tick(mut cx: rsk_ctx::Tick) {', '    let start = rsk::now();', '    let mut i = 0u32;', "    'busy: while rsk::now().wrapping_sub(start) < rsk_target::ms(3) && i < 10_000_000 {", '        i += 1;', '    }', '    cx.count.with(|c| *c = c.saturating_add(1));', '}'];
  const CANT = [['async fn', 'doesn\'t compile'], ['keep a lock\'s &mut', 'borrow error'], ['re-lock inside lock', 'E0499'], ['static mut', '[PR-05]'], ['loop {}', '[PR-16]'], ['recursion', 'Link Checker'], ['no priority', '[PR-03]']];
  const cx = i => 40 + (i % 4) * 232, cy = i => 340 + Math.floor(i / 4) * 62;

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

  G.SCENES.F38 = {
    title: 'Busy for 3 ms, and what you can\'t write',
    defaults: { duration: 41.04, cues: { bud: 9.52, cant: 23.52, drift: 36.24 } },
    svg: () =>
      g(rs(40, 60, CODE, { s: 12, hl: [4] }) + `<rect id="guard" x="545.6" y="156" width="122.4" height="2.5" rx="1" fill="${P.a}"/>`, { id: 'code' }) +
      g(t(40, 270, 'every loop needs a bound the lint can see   ·   or  #[rsk::bounds(\'scan = 8)]', { s: 13, c: 'a' }), { id: 'bound' }) +
      g(meter(40, 292, 1, { l: 'budget 1 ms' }), { id: 'meter' }) +
      g(t(110, 305, 'vs 3 ms of work:  QEMU → nothing  ·  board → END_JOB, count never moves  ·  fix: 4.ms()', { s: 13, c: 'p' }), { id: 'mline' }) +
      g(CANT.map((_, i) => `<rect x="${cx(i)}" y="${cy(i)}" width="220" height="52" rx="10" fill="none" stroke="${P.r}" stroke-opacity=".45" stroke-width="1.5" stroke-dasharray="5 5"/>`).join(''), { id: 'slots' }) +
      CANT.map(([a, b], i) => g(box(cx(i), cy(i), 220, 52, 'r', { fo: 0.07 }) + t(cx(i) + 14, cy(i) + 22, a, { s: 13, m: 1 }) + t(cx(i) + 14, cy(i) + 42, '→ ' + b, { s: 12, c: 'r', w: 700 }), { id: 'cant' + i })).join('') +
      g(t(736, 430, 'cargo xtask gen --check', { s: 13, m: 1, c: 'l' }) + t(736, 450, 'has gen/ drifted?', { s: 12, c: 'p' }), { id: 'drift' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 41.04;

      // the code card opens and its lines type in
      tl.from('#code .rsbg', { opacity: 0, duration: 0.4 }, 0.05);
      A.lines(tl, $$('#code .rl'), 0.2, { per: 0.2 });
      sfx('type', 0.25, 0.3);
      sfx('type', 1.1, 0.25);
      // the while line lights on "loop on the time base"; the second guard is underlined on "bound"
      const hlb = $('#code .rhl');
      tl.from(hlb, { opacity: 0, scaleX: 0, svgOrigin: '46 0', duration: 0.45, ease: 'power2.out' }, at('loop', 2, 2.4));
      const guard = $('#guard'), l4 = $$('#code .rl text')[4];
      try {
        const W = l4.getComputedTextLength();
        if (W > 0) {
          const x0 = +l4.getAttribute('x');
          guard.setAttribute('x', (x0 + l4.getSubStringLength(0, 68)).toFixed(1));
          guard.setAttribute('width', l4.getSubStringLength(68, 17).toFixed(1));
        }
      } catch (e) { /* keep the 0.6 em estimate */ }
      const tB = at('bound', 4, 5.68);
      tl.from(guard, { scaleX: 0, svgOrigin: `${guard.getAttribute('x')} 0`, duration: 0.4, ease: 'power2.out' }, tB - 0.1);
      A.fadeUp(tl, $('#bound'), at('lint', tB, 6.36), { y: 8, d: 0.5 });
      A.pulse(tl, hlb, tB + 0.5, cue.bud - tB - 0.6, { to: 0.35 });

      // the budget: 1 ms against 3 ms of work
      A.pop(tl, $('#meter'), cue.bud, { from: 0.4, d: 0.45 });
      sfx('pop', cue.bud, 0.3);
      const ml = $('#mline text');
      const tQ = at('qemu', cue.bud, 12.72), tBo = at('board', tQ, 16.88), tFix = at('raise', tBo, 22.16);
      reveal(tl, ml, [[16, at('budget', cue.bud, 10.8) - 0.2, 0.4], [32, tQ, 0.4], [71, tBo, 0.8], [86, tFix, 0.4]]);
      A.flash(tl, $('#meter'), tQ + 0.5, 1.15);
      // on the board the Job runs, the meter drains to empty, and the Job is cut
      const mf = $('#meter .mfill'), parts = $$('#meter rect');
      const tCut = at('millisecond', tBo, 19.28);
      A.drain(tl, $('#meter'), tCut - 1.5, 1.5, 0);
      tl.to(parts[0], { stroke: P.r, duration: 0.2 }, tCut);
      tl.to(parts[1], { fill: P.r, duration: 0.2 }, tCut);
      tl.to('#meter text', { fill: P.r, duration: 0.2 }, tCut);
      A.shake(tl, $('#meter'), tCut, 4);
      sfx('blip', tCut, 0.45);
      // raise it to four: the meter refills, amber again
      const tFour = at('four', tFix, 22.64);
      tl.to(mf, { scaleX: 1, svgOrigin: `${mf.getAttribute('x')} 0`, duration: 0.5, ease: 'power2.out' }, tFour);
      tl.to(parts[0], { stroke: P.a, duration: 0.3 }, tFour);
      tl.to(parts[1], { fill: P.a, duration: 0.3 }, tFour);
      tl.to('#meter text', { fill: P.a, duration: 0.3 }, tFour);
      sfx('ding', tFour + 0.2, 0.35);

      // what you can't write: seven empty slots, then each card pops as it is named
      tl.from($$('#slots rect'), { opacity: 0, duration: 0.3, stagger: 0.06 }, cue.cant);
      const cw = [['async', 27.12], ['keeping', 28.4], ['locking', 29.84], ['static', 31.12], ['endless', 32.32], ['recursion', 33.32], ['no', 34.96]];
      let last = 0;
      cw.forEach(([w, fb], i) => {
        const tt = at(w, i ? last : cue.cant, fb) - 0.1;
        last = tt;
        A.pop(tl, $('#cant' + i), tt, { from: 0.6, d: 0.35, ease: 'back.out(2.5)' });
        sfx(i === 0 ? 'blip' : 'pop', tt, i === 0 ? 0.35 : 0.22);
      });
      tl.to('#slots', { opacity: 0, duration: 0.4 }, last + 0.5);

      // drift: the check command
      A.fadeUp(tl, $('#drift'), cue.drift + 0.1, { y: 8, d: 0.5 });
      A.flash(tl, $('#drift text:last-child'), at('drifted', cue.drift, 37.8), 1.12);

      // idle: the meter breathes between beats, the cards bob, the check line pulses
      A.pulse(tl, $('#meter .mfill'), tQ + 0.9, tCut - 1.5 - tQ - 1.0, { to: 0.6 });
      A.bob(tl, $$('[id^="cant"]'), last + 0.5, cue.drift - last - 0.5, 1.5);
      A.pulse(tl, $('#drift text'), cue.drift + 2.4, dur - cue.drift - 2.6, { to: 0.6 });
    },
  };
})(window);
