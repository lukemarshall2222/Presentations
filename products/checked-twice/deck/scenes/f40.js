/* F40 · Endpoint services (S9.1)
   A Kernel-owned mailbox between part0 and part1: a send appends at the back, a receive takes the oldest
   whole, a refused send bounces off and changes nothing, a stop empties part0's channel and tells the peer. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.CT;
  const { t, box, pill, arr, ecard, mailbox, g, P } = D;
  const slot = (x, y, lab) => `<rect x="${x}" y="${y}" width="34" height="34" rx="4" fill="${P.pa}" fill-opacity=".35" stroke="${P.pa}" stroke-width="1.5"/>` +
    t(x + 17, y + 22, lab, { a: 'middle', s: 11, c: 'i', w: 700 });
  G.SCENES.F40 = {
    title: 'Endpoint services',
    defaults: { duration: 24.72, cues: { send: 3.28, recv: 6.04, ref: 10.16, stop: 14.64, card: 20.4 } },
    svg: () =>
      g(box(40, 110, 170, 60, 'pa', { l: 'part0 · control', ls: 14, lm: 1 }), { id: 'p0' }) +
      g(box(790, 110, 170, 60, 'pc', { l: 'part1 · log', ls: 14, lm: 1 }), { id: 'p1' }) +
      g(mailbox(400, 110, 4, 2, { c: 'pa', lab: ['10', '20'] }), { id: 'mb' }) +
      // send
      g(arr(212, 140, 396, 140, 'pa'), { id: 'aSend' }) +
      g(t(300, 130, 'send 30', { a: 'middle', s: 13, m: 1, c: 'pa' }), { id: 'lSend' }) +
      g(slot(492, 122, '30'), { id: 'm30' }) +
      // receive
      g(arr(580, 140, 786, 140, 'pc'), { id: 'aRecv' }) +
      g(t(690, 130, 'recv → 10, whole', { a: 'middle', s: 13, m: 1, c: 'pc' }), { id: 'lRecv' }) +
      g(`<rect x="412" y="122" width="34" height="34" rx="4" fill="#111318" stroke="${P.d}" stroke-dasharray="3 3"/>`, { id: 'hole' }) +
      // refused
      g(arr(212, 200, 340, 200, 'r'), { id: 'aRef' }) +
      g(`<path d="M346 188 v24" stroke="${P.r}" stroke-width="4"/>`, { id: 'wall' }) +
      g(t(230, 222, 'refused send', { s: 13, c: 'r' }), { id: 'lRef' }) +
      g(`<rect x="0" y="0" width="26" height="20" rx="4" fill="${P.r}" fill-opacity=".35" stroke="${P.r}" stroke-width="1.5"/>`, { id: 'bad' }) +
      g(t(490, 210, '= every channel as it was', { a: 'middle', s: 14, c: 'g', w: 700 }), { id: 'same' }) +
      // stop
      g(t(40, 270, 'stop part0:', { s: 14, c: 'ru', w: 700 }), { id: 'lStop' }) +
      g(mailbox(150, 250, 4, 0, { c: 'pa' }), { id: 'mb2' }) +
      g(g(slot(162, 262, '20')) + g(slot(202, 262, '30')), { id: 'old' }) +
      g(pill(360, 262, 'PeerChanged', 'pc', { s: 13 }), { id: 'peer' }) +
      g(t(500, 282, 'the peer is told', { s: 13, c: 'p' }), { id: 'told' }) +
      // the card
      g(ecard(40, 330, 920, 'An accepted argument names a real Endpoint, role and permitted buffer; send appends; receive takes the oldest, whole;\na refused operation changes no channel; a stop or restart empties the Partition\'s channels and flags the peers.', 'VL', { s: 13.5 }), { id: 'card' }) +
      g(N.path('endpoint_send_core · endpoint_recv_core · Sched/Endpoint*.lean (the raw byte copy: Verus only)', 40, 430), { id: 'cpath' }) +
      '<g id="fx"></g>',
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 24.72;

      // opening: two Partitions, a Kernel-owned mailbox between them
      A.pop(tl, $('#p0'), 0.1, { from: 0.7 });
      A.pop(tl, $('#p1'), 0.3, { from: 0.7 });
      const tMb = at('kernel-owned', 1, 1.48);
      A.fadeUp(tl, $('#mb'), tMb - 0.3, { y: 10 });
      sfx('whoosh', 0.1, 0.25);
      A.lines(tl, $$('#mb .mslot'), tMb + 0.2, { per: 0.2, x: 0 });
      A.glow(tl, $('#mb > rect'), at('mailboxes', 1.5, 2.08), { from: 0.4, d: 0.25, repeat: 2 });

      // {send}: a message flies in and appends at the back
      A.arrow(tl, $('#aSend g'), cue.send, 0.4);
      A.fadeIn(tl, $('#lSend'), cue.send + 0.2, 0.3);
      tl.from($('#m30'), { x: -270, opacity: 0, duration: 0.8, ease: 'power2.inOut' }, cue.send + 0.35);
      sfx('whoosh', cue.send + 0.35, 0.25);
      sfx('pop', cue.send + 1.15, 0.3);
      A.flash(tl, $('#m30'), at('back', 5, 5.28), 1.15);

      // {recv}: the oldest message leaves whole, under the others, into part1
      A.arrow(tl, $('#aRecv g'), cue.recv, 0.4);
      const m10 = $('#mb .mslot[data-i="0"]');
      tl.to(m10, { keyframes: [{ y: 50, duration: 0.3, ease: 'power2.out' }, { x: 384, duration: 0.8, ease: 'power1.inOut' }, { y: 0, opacity: 0, duration: 0.3, ease: 'power2.in' }] }, cue.recv + 0.3);
      sfx('whoosh', cue.recv + 0.3, 0.25);
      A.fadeIn(tl, $('#hole'), cue.recv + 0.45, 0.3);
      A.fadeIn(tl, $('#lRecv'), at('oldest', 7, 7.68) - 0.2, 0.4);
      A.flash(tl, $('#p1'), cue.recv + 1.6, 1.06);
      A.flash(tl, $('#lRecv'), at('all', 9, 9.2), 1.12);

      // {ref}: a refused send bounces off; every channel stays as it was
      A.arrow(tl, $('#aRef g'), cue.ref, 0.35);
      A.pop(tl, $('#wall'), cue.ref + 0.2, { d: 0.3 });
      const bad = $('#bad');
      tl.fromTo(bad, { x: 214, y: 190, opacity: 0 }, { keyframes: [{ opacity: 1, duration: 0.1 }, { x: 314, duration: 0.45, ease: 'power2.in' }, { x: 236, opacity: 0, duration: 0.6, ease: 'power2.out' }] }, cue.ref + 0.5);
      A.shake(tl, $('#wall'), cue.ref + 1.05, 3);
      sfx('blip', cue.ref + 1.05, 0.45);
      A.fadeIn(tl, $('#lRef'), cue.ref + 0.4, 0.4);
      const tSame = at('every', 11.5, 12.28);
      A.fadeUp(tl, $('#same'), tSame, { y: 8 });
      A.glow(tl, $('#mb > rect'), tSame + 0.2, { from: 0.4, d: 0.25, repeat: 2 });
      A.pulse(tl, $('#same'), tSame + 1.0, cue.stop - tSame - 1.2, { to: 0.6 });

      // {stop}: part0 stops; its channel empties; PeerChanged flies to the peer
      A.fadeUp(tl, $('#lStop'), cue.stop, { y: 8 });
      A.shake(tl, $('#p0'), cue.stop + 0.1, 4);
      sfx('zap', cue.stop + 0.1, 0.3);
      tl.to($('#p0'), { opacity: 0.4, duration: 0.3 }, cue.stop + 0.3);
      tl.to($('#p0'), { opacity: 1, duration: 0.5 }, at('restarted', 15.5, 16.24));
      A.fadeUp(tl, $('#mb2'), at('stopped', 15, 15.68), { y: 8 });
      A.fadeIn(tl, $('#old'), at('stopped', 15, 15.68) + 0.65, 0.3);
      const tEmpty = at('emptied', 17.5, 18.08);
      tl.to($$('#old > *'), { y: 24, opacity: 0, duration: 0.45, ease: 'power2.in', stagger: 0.12 }, tEmpty - 0.1);
      sfx('snip', tEmpty, 0.3);
      const tPeer = at('peers', 18.5, 19.04);
      A.pop(tl, $('#peer'), tPeer - 0.2, { d: 0.4 });
      A.fly(tl, $('#fx'), 'PeerChanged', 413, 281.7, 875, 196, tPeer + 0.3, { s: 13, c: 'pc', d: 0.7, lift: 40, m: false });
      A.flash(tl, $('#p1'), tPeer + 1.0, 1.08);
      sfx('ding', tPeer + 1.0, 0.3);
      A.fadeIn(tl, $('#told'), at('told', 19.3, 19.56), 0.4);

      // {card}
      A.fadeUp(tl, $('#card'), cue.card, { y: 12 });
      sfx('flip', cue.card, 0.3);
      const b = $$('#card .bdg');
      A.pop(tl, b[0], at('verus', 20.5, 21.2), { d: 0.35 });
      A.pop(tl, b[1], at('lean', 22, 22.48), { d: 0.35 });
      A.fadeIn(tl, $('#cpath'), at('compiled', 23, 23.2), 0.5);
      A.bob(tl, $('#peer'), cue.card + 0.4, dur - cue.card - 0.6, 2);
    },
  };
})(window);
