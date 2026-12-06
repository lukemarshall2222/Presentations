/* F34 · The body, and a safe state that checks itself (S10.3, S10.4)
   The Partition crate types in; a bar walks the tick body (cx, saturating_add, the T) with its notes;
   then the system crate's halt() types in and its lines light as they are described; it turns Kernel-rust
   (privileged), and the closing caption lands. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.NL;
  const { t, rs, g } = D;
  const PL = ['#![no_std]', '#![forbid(unsafe_code)]', '', 'tutorial_decl::rsk_partition_main!();', '', 'pub fn tick(mut cx: rsk_ctx::Tick) {', '    cx.count.with(|c| *c = c.saturating_add(1));', "    rsk::debug(&[b'T']);", '}'];
  const SL = ['tutorial_decl::rsk_system!();', '', 'pub fn halt() -> ! {', '    let n = tutorial_part::rsk_state::TICK_COUNT.peek();', '    if !hw::debugger_attached() {', '        loop { hw::safe_state_idle() }', '    }', '    hw::semihosting_write(b"\\nRSK-SAFE-STATE\\n");', '    hw::semihosting_exit(if n == 10 { 0 } else { 1 });', '}'];
  const LH = 13 * 1.5, barY = i => 70 + 9 + i * LH - 1;

  G.SCENES.F34 = {
    title: 'The body, and a safe state that checks itself',
    defaults: { duration: 37.2, cues: { cx: 5.84, halt: 18.96, count: 27.84 } },
    svg: () =>
      g(rs(30, 70, PL, { s: 13, title: 'part/src/lib.rs', w: 450 }), { id: 'pc' }) +
      `<rect id="bar" class="rhl" x="36" y="${D.n1(barY(5))}" width="438" height="${LH}" rx="4" fill="${D.P.a}" fill-opacity=".16"/>` +
      g(t(30, 330, 'cx: exactly what the declaration gave tick', { s: 14, c: 'a' }), { id: 'n1' }) +
      g(t(30, 354, 'saturating_add: the prover will ask that nothing overflows', { s: 14, c: 'a' }), { id: 'n2' }) +
      g(rs(510, 70, SL, { s: 11.5, title: 'system/src/lib.rs', hl: [3, 8] }), { id: 'sc' }) +
      g(t(510, 330, 'privileged · after every Partition has stopped', { s: 14, c: 'ru' }), { id: 'priv' }) +
      g(N.cap('Count the Jobs. Compare with what the schedule predicts.', 'i', 430), { id: 'cap' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 37.2;

      // the Partition crate: attributes, the manifest on "manifest", the tick body on "defines"
      const pl = $$('#pc .rl');
      A.fadeIn(tl, $$('#pc .rsbg, #pc > text'), 0.05, 0.4);
      A.lines(tl, pl.slice(0, 3), 0.2, { per: 0.15 });
      A.lines(tl, pl.slice(3, 5), at('manifest', 2, 2.24) - 0.3, { per: 0.15 });
      A.lines(tl, pl.slice(5), at('defines', 3, 3.44), { per: 0.2 });
      sfx('type', 0.2, 0.3);
      sfx('type', at('defines', 3, 3.44), 0.25);
      A.flash(tl, pl[3], at('manifest', 2, 2.24) + 0.1, 1.04);

      // the body: a bar on tick's signature (cx), then the saturating add, then the T
      const bar = $('#bar');
      A.fadeIn(tl, bar, cue.cx, 0.35);
      sfx('tick', cue.cx, 0.2);
      A.fadeUp(tl, $('#n1'), at('exactly', 7.5, 7.84), { y: 8, d: 0.5 });
      A.flash(tl, pl[6], at('counter', 11, 11.28), 1.03);
      const tSat = at('saturating', 13, 13.48);
      tl.to(bar, { attr: { y: barY(6) }, duration: 0.4, ease: 'power2.inOut' }, tSat - 0.2);
      A.fadeUp(tl, $('#n2'), at('prover', 14.5, 14.8), { y: 8, d: 0.5 });
      tl.to(bar, { attr: { y: barY(7) }, duration: 0.4, ease: 'power2.inOut' }, at('prints', 17, 17.6) - 0.1);
      A.pulse(tl, bar, cue.cx + 0.5, cue.halt - cue.cx - 0.6, { to: 0.5 });
      A.fadeOut(tl, bar, cue.halt, 0.4);

      // the system crate: halt() types in; its lines light as they are described
      const sl = $$('#sc .rl');
      A.fadeIn(tl, $$('#sc .rsbg, #sc > text'), cue.halt, 0.4);
      A.lines(tl, sl, cue.halt + 0.1, { per: 0.16 });
      sfx('type', cue.halt + 0.1, 0.3);
      A.flash(tl, sl[2], at('safe', 20, 20.48), 1.04);
      A.flash(tl, sl[3], at('peeks', 21.5, 21.8), 1.04);
      A.flash(tl, sl[7], at('marker', 23, 23.36), 1.04);
      A.flash(tl, sl[8], at('exactly', 25.5, 25.92), 1.04);
      A.glow(tl, $$('#sc .rhl'), at('ten', 26, 26.56), { from: 0.4, repeat: 2, d: 0.35 });
      sfx('ding', at('jobs', 26.5, 26.88), 0.25);

      // privileged, after every Partition has stopped: the card takes the Kernel's colour
      tl.to($('#sc .rsbg'), { attr: { stroke: D.P.ru }, duration: 0.5 }, cue.count);
      A.fadeUp(tl, $('#priv'), cue.count + 0.1, { y: 8, d: 0.5 });
      sfx('whoosh', cue.count, 0.2);
      A.flash(tl, $('#priv'), at('stopped', 30.5, 30.68), 1.04);
      A.fadeUp(tl, $('#cap'), at('count', 31, 31.48), { y: 10, d: 0.6 });
      // idle: the halt() highlights breathe, the part card bobs gently
      A.pulse(tl, $$('#sc .rhl'), at('ten', 26, 26.56) + 1.6, dur - at('ten', 26, 26.56) - 1.9, { to: 0.35 });
      A.bob(tl, $('#cap'), at('count', 31, 31.48) + 0.8, dur - at('count', 31, 31.48) - 1.0, 2);
    },
  };
})(window);
