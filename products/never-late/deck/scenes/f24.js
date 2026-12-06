/* F24 · Endpoints (S7.1)
   Two Partitions and the Kernel-owned mailbox between them. A send flies a message into a slot; with the box full,
   a fifth bounces back stamped Full. A recv takes the oldest out to part1 and the rest move up; empty → None.
   Then the declared numbers, the Plain rule and the closing line. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.NL;
  const { t, box, arr, g, mailbox, stamp } = D;
  const PAL = D.P;
  const SX = i => 392 + i * 40; // slot x of mailbox(380, 180, 4, …)
  const msgCard = (id, x, k) => g(`<rect x="${x}" y="192" width="34" height="34" rx="4" fill="${PAL.pa}" fill-opacity=".35" stroke="${PAL.pa}" stroke-width="1.5"/>` +
    t(x + 17, 214, String(k), { a: 'middle', s: 12, c: 'i', w: 700 }), { id, cls: 'msg' });
  const X0 = 370.4, CW = 10.8; // 'capacity · payload · ops' centred at 500, mono 18

  // move el along an arc between offsets (x1,y1) → (x2,y2) relative to where it is drawn
  const arc = (tl, el, x1, y1, x2, y2, at, d = 0.6, lift = 50) => {
    const st = { p: 0 };
    tl.fromTo(st, { p: 0 }, { p: 1, duration: d, ease: 'power2.inOut', immediateRender: false, onUpdate: () => {
      const p = st.p;
      gsap.set(el, { x: x1 + (x2 - x1) * p, y: y1 + (y2 - y1) * p - Math.sin(Math.PI * p) * lift });
    } }, at);
  };

  G.SCENES.F24 = {
    title: 'Endpoints',
    defaults: { duration: 34.56, cues: { send: 9.52, recv: 16.24, decl: 20.24 } },
    svg: () =>
      g(box(40, 120, 220, 160, 'pa', { fo: 0.06, l: 'part0 · level A', ls: 15 }), { id: 'p0' }) +
      g(box(740, 120, 220, 160, 'pc', { fo: 0.06, l: 'part1 · level C', ls: 15 }), { id: 'p1' }) +
      g(mailbox(380, 180, 4, 0, { c: 'pa' }), { id: 'mbox' }) +
      msgCard('m1', SX(0), 1) + msgCard('m2', SX(1), 2) + msgCard('m3', SX(2), 3) + msgCard('m4', SX(3), 4) + msgCard('m5', 336, 5) +
      g(arr(262, 190, 370, 190, 'pa'), { id: 'sarr' }) + g(t(316, 180, 'send', { a: 'middle', s: 14, m: 1, c: 'pa' }), { id: 'slab' }) +
      g(arr(370, 228, 262, 228, 'r'), { id: 'farr' }) + g(stamp(316, 258, 'Full', 'r', { s: 13 }), { id: 'full' }) +
      g(arr(558, 200, 738, 200, 'pa'), { id: 'rarr' }) + g(t(648, 190, 'recv → oldest', { a: 'middle', s: 14, m: 1, c: 'pa' }), { id: 'rlab' }) +
      g(t(648, 230, 'empty → None', { a: 'middle', s: 13, m: 1, c: 'd' }), { id: 'none' }) +
      g(t(X0, 360, 'capacity', { s: 18, m: 1, c: 'l' }), { id: 'w1' }) + g(t(X0 + 9 * CW, 360, '·', { s: 18, m: 1, c: 'l' }), { id: 'dot1' }) + g(t(X0 + 19 * CW, 360, '·', { s: 18, m: 1, c: 'l' }), { id: 'dot2' }) +
      g(t(X0 + 11 * CW, 360, 'payload', { s: 18, m: 1, c: 'l' }), { id: 'w2' }) + g(t(X0 + 21 * CW, 360, 'ops', { s: 18, m: 1, c: 'l' }), { id: 'w3' }) +
      g(t(500, 392, 'Plain messages: Copy, no pointers, every bit pattern valid (u32, arrays, #[repr(C)] structs)', { a: 'middle', s: 14, c: 'p' }), { id: 'plain' }) +
      g(N.cap('Neither side waits. Neither side can corrupt the box.', 'i', 450), { id: 'cap' }),
    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = n ? n.duration : 34.56;
      const m = k => $('#m' + k);

      // opening: two Partitions; Endpoints: a Kernel-owned bounded box between them, two messages already in it
      A.fadeUp(tl, $('#p0'), 0.1, { y: 10 });
      A.fadeUp(tl, $('#p1'), 0.4, { y: 10 });
      sfx('whoosh', 0.1, 0.25);
      const ep = at('endpoints', 4, 5.2);
      A.pop(tl, $('#mbox'), ep, { from: 0.7 });
      sfx('pop', ep, 0.3);
      tl.from([m(1), m(2)], { opacity: 0, scale: 0.4, transformOrigin: '50% 50%', duration: 0.35, ease: 'back.out(2)', stagger: 0.15 }, at('bounded', ep, 6.2));
      A.flash(tl, $('#mbox'), at('kernel', ep, 8.48), 1.05);
      A.bob(tl, [$('#p0'), $('#p1')], 1, ep - 1.4, 2);

      // send: the arrow; message 3 flies in on "copies", 4 on "never waits"; full: 5 bounces back, Full
      const s = cue.send;
      A.arrow(tl, $('#sarr g'), s, 0.4);
      A.fadeIn(tl, $('#slab'), s, 0.3);
      [3, 4, 5].forEach(k => tl.set(m(k), { opacity: 0 }, 0));
      const c1 = at('copies', s, 10.24), c2 = at('never', c1, 11.84);
      tl.set(m(3), { opacity: 1 }, c1);
      arc(tl, m(3), -200, -2, 0, 0, c1, 0.6, 60);
      sfx('pop', c1 + 0.55, 0.3);
      tl.set(m(4), { opacity: 1 }, c2);
      arc(tl, m(4), -240, -2, 0, 0, c2, 0.6, 60);
      sfx('pop', c2 + 0.55, 0.3);
      const fu = at('full', c2, 13.68), er = at('error', fu, 15.24);
      tl.set(m(5), { opacity: 1 }, fu - 0.45);
      arc(tl, m(5), -90, 0, 0, 0, fu - 0.45, 0.45, 12);
      tl.to(m(5).querySelector('rect'), { fill: PAL.r, stroke: PAL.r, duration: 0.15 }, fu);
      A.shake(tl, m(5), fu, 3);
      A.flash(tl, $('#mbox'), fu, 1.03);
      sfx('blip', fu, 0.35);
      tl.to(m(5), { x: -74, y: 36, opacity: 0, duration: 0.6, ease: 'power2.in' }, fu + 0.35);
      A.arrow(tl, $('#farr g'), fu + 0.35, 0.5);
      A.stamp(tl, $('#full'), er - 0.25, sfx);

      // recv: the oldest message leaves for part1, the rest move up; on an empty box, None
      const r = cue.recv;
      A.arrow(tl, $('#rarr g'), r, 0.45);
      const ol = at('oldest', r, 17.76);
      A.fadeIn(tl, $('#rlab'), r + 0.2, 0.4);
      arc(tl, m(1), 0, 0, 400, -8, ol - 0.3, 0.8, 70);
      tl.to(m(1), { opacity: 0, duration: 0.2 }, ol + 0.45);
      A.flash(tl, $('#p1'), ol + 0.5, 1.03);
      sfx('whoosh', ol - 0.3, 0.25);
      tl.to([m(2), m(3), m(4)], { x: -40, duration: 0.4, ease: 'power2.inOut', stagger: 0.08 }, ol + 0.6);
      const no = at('nothing', ol, 19.28);
      A.fadeUp(tl, $('#none'), no - 0.1, { y: 6 });
      A.pulse(tl, $('#mbox .eslot[data-i="3"]'), no + 0.6, dur - no - 0.8, { to: 0.3 });

      // decl: the declared numbers, each on its word; then Plain; then the closing line
      const d = cue.decl, w1 = at('capacity', d, 20.8), w2 = at('type', w1, 22.24), w3 = at('operations', w2, 23.36);
      A.fadeUp(tl, $('#w1'), w1 - 0.1, { y: 8 });
      A.flash(tl, $('#mbox'), w1, 1.04);
      A.fadeIn(tl, $('#dot1'), w2 - 0.2, 0.3);
      A.fadeIn(tl, $('#dot2'), w3 - 0.2, 0.3);
      A.fadeUp(tl, $('#w2'), w2 - 0.1, { y: 8 });
      A.flash(tl, m(2), w2, 1.15);
      A.fadeUp(tl, $('#w3'), w3 - 0.1, { y: 8 });
      A.flash(tl, [$('#slab'), $('#rlab')], w3 + 0.1, 1.12);
      A.fadeUp(tl, $('#plain'), at('messages', w3, 25.44), { y: 8 });
      const ne = at('neither', w3, 31.04);
      A.fadeUp(tl, $('#cap'), ne, { y: 10 });
      A.bob(tl, $('#full'), er + 0.6, ne - er - 0.8, 2);
    },
  };
})(window);
