/* F48 · A plain Endpoint (S13.5)
   The endpoint declaration types in; control's send code; the Kernel-owned mailbox (capacity 4) fills
   message by message, drains to log and fills again; the capacity-2 box takes two and bounces two
   ("Full ×2"); control is never delayed; PeerChanged; then the green validate card. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.NL;
  const { t, rs, mailbox, stamp, box, pill, arr, g } = D;
  const slotsOnly = s => (s.match(/<g class="mslot"[\s\S]*?<\/g>/g) || []).join('');
  const CODE = ['match cx.telemetry.send(&cx.count.get()) {', '    Ok(()) => {}', '    Err(rsk::SendError::PeerChanged) => { /* peer restarted */ }', '    Err(_) => cx.telemetry_full.with(|f| *f = f.saturating_add(1)),', '}'];
  const LH = 11.5 * 1.5;
  const SX = i => 649 + i * 40; // slot centres
  G.SCENES.F48 = {
    title: 'A plain Endpoint',
    defaults: { duration: 36.24, cues: { flow: 3.76, cap2: 15.6, val: 26.72 } },
    svg: () =>
      g(rs(30, 50, ['endpoint telemetry: u32 { ctl => part0.control, sink => part1.log ops = 4 }', '    capacity = 4, payload = 4;'], { s: 12.5 }), { id: 'decl' }) +
      g(rs(30, 130, CODE, { s: 11.5, title: 'control' }), { id: 'code' }) +
      g(rs(30, 130, CODE, { s: 11.5, only: 'hl', hl: [3] }), { id: 'hl' }) +
      g(mailbox(620, 150, 4, 0), { id: 'mb4' }) +
      g(slotsOnly(mailbox(620, 150, 4, 4, { c: 'pa', lab: ['10', '20', '30', '40'] })), { id: 'mb4s' }) +
      g(t(706, 236, 'messages from 10, 20, 30, 40 ms', { a: 'middle', s: 12, c: 'd' }), { id: 'mb4lab' }) +
      g(arr(804, 179, 858, 179, 'd', { sw: 2, h: 9 }), { id: 'logarr', cls: 'arrow' }) +
      g(pill(862, 164, 'log', 'pc', { s: 13, w: 74 }) + t(899, 210, 'drains ≤ 4 / 40 ms', { a: 'middle', s: 11, c: 'd' }), { id: 'log' }) +
      g(mailbox(620, 290, 2, 0, { l: 'capacity 2' }), { id: 'mb2' }) +
      g(slotsOnly(mailbox(620, 290, 2, 2, { c: 'pa', l: 'capacity 2', lab: ['10', '20'] })), { id: 'mb2s' }) +
      g(stamp(820, 318, 'Full ×2', 'r', { s: 13 }), { id: 'full' }) +
      g(t(620, 378, 'control is never delayed', { s: 13, c: 'g' }), { id: 'never' }) +
      g(t(30, 290, 'PeerChanged: the other Partition restarted or stopped;\nstale state is never mistaken for fresh messages', { s: 13, c: 'p' }), { id: 'peer' }) +
      g(box(30, 420, 940, 70, 'g', { fo: 0.06 }), { id: 'valbox' }) +
      g(t(46, 448, 'validate = crate::f   — a total fn(&T) -> bool on the receiving role', { s: 14, m: 1, c: 'g' }), { id: 'val1' }) +
      g(t(46, 474, 'lower → higher level only · a rejected message is a fault of the sender\'s Partition', { s: 13, c: 'p' }), { id: 'val2' }) +
      '<g id="fx"></g>',
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 36.24;
      const fx = $('#fx');

      // opening: the endpoint declaration types in
      A.fadeIn(tl, $('#decl .rsbg'), 0, 0.35);
      const dl = $$('#decl .rl');
      A.typeRow(tl, dl[0], 0.25, { d: 1.6, steps: 40 });
      A.typeRow(tl, dl[1], 1.95, { d: 0.7, steps: 16 });
      sfx('type', 0.25, 0.3);

      // flow: control's send code, the empty Kernel-owned mailbox
      const c0 = cue.flow;
      A.fadeIn(tl, $$('#code > text, #code .rsbg'), c0, 0.35);
      A.lines(tl, $$('#code .rl'), c0 + 0.1, { per: 0.14 });
      A.pop(tl, $('#mb4'), c0 + 0.3, { from: 0.85, d: 0.45 });
      sfx('pop', c0 + 0.3, 0.25);

      // four sends land one after another (the 10, 20, 30, 40 ms messages)
      const slots = $$('#mb4s .mslot'), labs = ['10', '20', '30', '40'];
      tl.set(slots, { opacity: 0 }, 0);
      const fill = (t0, step) => labs.forEach((l, i) => {
        const w = t0 + i * step;
        A.fly(tl, fx, l, 360, 146, SX(i), 184, w, { s: 13, c: 'pa', lift: 40, d: 0.5 });
        tl.to(slots[i], { opacity: 1, duration: 0.15 }, w + 0.45);
        A.flash(tl, slots[i], w + 0.45, 1.1);
      });
      const tSend = at('sends', c0, 4.24) + 0.15;
      fill(tSend, 0.5);
      sfx('pop', tSend + 0.45, 0.2);

      // log drains all four
      const tLog = at('log', c0 + 1, 6.96);
      A.arrow(tl, $('#logarr'), tLog, 0.3);
      A.pop(tl, $('#log'), tLog + 0.2, { from: 0.7, d: 0.4 });
      const tDrain = at('drains', c0, 7.36) + 0.1;
      labs.forEach((l, i) => A.fly(tl, fx, l, SX(i), 184, 899, 184, tDrain + i * 0.12, { s: 13, c: 'pa', lift: 34, d: 0.55 }));
      tl.to(slots, { opacity: 0, duration: 0.2, stagger: 0.12 }, tDrain);
      A.flash(tl, $('#log'), tDrain + 0.6, 1.12);
      sfx('whoosh', tDrain, 0.25);

      // four pile up again between drains: capacity 4 is exactly enough
      const tPile = at('Four', tDrain + 1, 10.16);
      fill(tPile, 0.42);
      sfx('pop', tPile + 0.45, 0.2);
      A.fadeUp(tl, $('#mb4lab'), tPile + 1.8, { y: 6 });
      const tEnough = at('exactly', tPile, 14.16);
      A.flash(tl, $$('#mb4, #mb4s'), tEnough, 1.06);
      sfx('ding', tEnough + 0.1, 0.25);

      // cap2: the capacity-2 box: two sends fit, the third and fourth bounce off
      const c2 = cue.cap2;
      A.pop(tl, $('#mb2'), c2, { from: 0.85, d: 0.45 });
      sfx('pop', c2, 0.25);
      const s2 = $$('#mb2s .mslot');
      tl.set(s2, { opacity: 0 }, 0);
      const tTwo = at('two', c2 + 0.5, 16.92) - 0.35;
      ['10', '20'].forEach((l, i) => {
        A.fly(tl, fx, l, 360, 146, SX(i), 324, tTwo + i * 0.4, { s: 13, c: 'pa', lift: 30, d: 0.5 });
        tl.to(s2[i], { opacity: 1, duration: 0.15 }, tTwo + i * 0.4 + 0.45);
      });
      const tBounce = tTwo + 0.85;
      ['30', '40'].forEach((l, i) => {
        const w = tBounce + i * 0.45;
        A.fly(tl, fx, l, 360, 146, 604, 324, w, { s: 13, c: 'pa', lift: 30, d: 0.42 });
        A.fly(tl, fx, l, 604, 324, 548, 380 - i * 14, w + 0.42, { s: 13, c: 'r', lift: 18, d: 0.4 });
        A.shake(tl, $('#mb2'), w + 0.4, 3);
      });
      sfx('blip', tBounce + 0.4, 0.3);
      A.stamp(tl, $('#full'), at('refused.', c2, 18.08), sfx);
      A.fadeUp(tl, $('#never'), at('never', c2 + 2, 20) - 0.1, { y: 8 });

      // learns its message wasn't taken: the Err(_) arm lights; the other side restarts: the PeerChanged arm
      const hl = $('#hl rect');
      A.fadeIn(tl, hl, at('learns', c2, 21.36), 0.35);
      const tPeer = at('restarts,', c2, 24.16) - 0.3;
      A.hlTo(tl, hl, tPeer, -LH);
      A.fadeUp(tl, $('#peer'), tPeer + 0.1, { y: 8 });
      A.pulse(tl, $('#full'), tPeer + 0.5, cue.val - tPeer - 0.6, { to: 0.6 });

      // val: the validation card for the C → A direction
      const cv = cue.val;
      A.fadeOut(tl, hl, cv, 0.3);
      A.fadeUp(tl, $('#valbox'), cv, { y: 16 });
      sfx('whoosh', cv, 0.25);
      A.typeRow(tl, $('#val1'), cv + 0.35, { d: 1.1, steps: 34 });
      sfx('type', cv + 0.35, 0.25);
      A.flash(tl, $('#val1'), at('validation', cv, 32.12), 1.04);
      A.fadeUp(tl, $('#val2'), at('rejected', cv, 33.44) - 0.1, { y: 6 });
      // C up to A: the cap-4 box and the log pill glow (the upward path), then everything breathes
      A.flash(tl, $('#log'), at('C', cv, 28.88), 1.15);
      A.flash(tl, $$('#mb4, #mb4s'), at('A,', cv, 29.84), 1.06);
      A.bob(tl, $$('#mb4, #mb4s'), cv + 3.4, dur - cv - 3.5, 2);
      A.pulse(tl, $('#valbox'), at('rejected', cv, 33.44) + 0.4, dur - at('rejected', cv, 33.44) - 0.5, { to: 0.6 });
      A.bob(tl, $('#mb2s'), c2 + 3, cv - c2 - 3.2, 2);
    },
  };
})(window);
