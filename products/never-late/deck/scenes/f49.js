/* F49 · A Protocol in code (S13.6)
   The ping endpoint line; role a's match types in; a highlight bar walks take → store, then the S0 arm
   (with the S0 typestate card), then the S1 arm (with the S1 card), and lands on cx.ping.store(next);
   the b-mirrors note fades in. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.NL;
  const { t, rs, scard, g, P } = D;
  const L = ['let next = match cx.ping.take(State::Empty) {', '    State::S0(a) => match a.send_req(1) {', '        Ok(a1) => State::S1(a1),', '        Err(NotSent::Full(a0)) | Err(…(a0)) => State::S0(a0),', '    },', '    State::S1(a) => match a.try_recv() {', '        Ok(RecvS1::Rep(_, a0)) => State::S0(a0),', '        Err(NotReceived::Empty(a1)) | … => State::S1(a1),', '        Err(NotReceived::PeerChanged(a0)) => State::S0(a0),', '    },', '    other => other,', '};', 'cx.ping.store(next);'];
  const H = hl => rs(30, 90, L, { s: 12, only: 'hl', hl });
  const LH = 18, W = rs.size(L, 12).w;
  const NOTE = ['b mirrors it.', 'Using a state twice, or a method the state', 'lacks: compile errors (protocol_state,', 'protocol_reuse). Forgetting store: kind 12.'];
  G.SCENES.F49 = {
    title: 'A Protocol in code',
    defaults: { duration: 45.2, cues: { s0: 8.96, s1: 20, store: 32.72 } },
    svg: () =>
      g(rs(30, 40, ['endpoint ping: protocol Ping { a => part0.alpha, b => part0.beta } capacity = 1, payload = 8;'], { s: 11.5 }), { id: 'decl' }) +
      g(rs(30, 90, L, { s: 12 }), { id: 'code' }) +
      g(H([1, 2, 3, 4]), { id: 'arm0' }) + g(H([5, 6, 7, 8, 9]), { id: 'arm1' }) +
      g(`<rect x="36" y="98" width="${W - 12}" height="${LH}" rx="4" fill="${P.a}" fill-opacity=".2" stroke="${P.a}" stroke-opacity=".75" stroke-width="1.5"/>`, { id: 'walk' }) +
      g(scard(700, 110, 'S0', ['send_req(u32)', 'send_stop()'], { w: 220 }), { id: 'c0' }) +
      g(scard(700, 110, 'S1', ['try_recv()', null], { w: 220 }), { id: 'c1' }) +
      NOTE.map((s, i) => g(t(560, 400 + i * 16.25, s, { s: 13, c: 'p' }), { id: 'n' + i })).join(''),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 45.2;

      // opening: the endpoint line types in, then the match card line by line
      A.fadeIn(tl, $('#decl .rsbg'), 0, 0.3);
      A.typeRow(tl, $('#decl .rl'), 0.15, { d: 1.3, steps: 40 });
      sfx('type', 0.15, 0.3);
      A.fadeIn(tl, $('#code .rsbg'), 1.2, 0.35);
      A.lines(tl, $$('#code .rl'), 1.3, { per: 0.12 });
      sfx('type', 1.3, 0.25);

      // the walker: take the state out (line 0) … store the next state back (line 12)
      const walk = $('#walk rect'), go = (at_, i, d) => A.hlTo(tl, walk, at_, i * LH, d);
      A.fadeIn(tl, walk, at('takes', 2, 3.28), 0.3);
      sfx('tick', at('takes', 2, 3.28), 0.25);
      go(at('stores', 5, 6.88), 12, 0.5);

      // s0: the S0 arm, with its typestate card
      const s0 = cue.s0;
      go(s0, 1);
      A.fadeIn(tl, $('#arm0'), s0, 0.4);
      A.slideIn(tl, $('#c0'), s0 + 0.1, { x: 30 });
      sfx('whoosh', s0, 0.25);
      A.flash(tl, $('#c0 .meth[data-i="0"]'), at('send', s0, 10.16), 1.1);
      go(at('success,', s0, 11.68) - 0.15, 2);
      go(at('failure,', s0, 14.64) - 0.15, 3);
      sfx('tick', at('failure,', s0, 14.64) - 0.15, 0.2);
      A.bob(tl, $('#c0'), at('failure,', s0, 14.64) + 0.4, cue.s1 - 15.4, 2.5);

      // s1: the S1 arm, with its card (the dashed slot: no send in S1)
      const s1 = cue.s1;
      A.fadeOut(tl, $$('#arm0, #c0'), s1 - 0.15, 0.3);
      A.fadeIn(tl, $('#arm1'), s1 + 0.1, 0.4);
      A.slideIn(tl, $('#c1'), s1 + 0.2, { x: 30 });
      sfx('whoosh', s1, 0.25);
      go(s1, 5);
      A.flash(tl, $('#c1 .meth[data-i="0"]'), at('try', s1, 21.12), 1.1);
      go(at('reply', s1, 22.64) - 0.15, 6);
      go(at('empty', s1, 24.96) - 0.15, 7);
      go(at('other', s1, 28.96) - 0.2, 8);
      sfx('tick', at('reply', s1, 22.64) - 0.15, 0.2);
      A.shake(tl, $('#c1 .meth-empty'), at('empty', s1, 24.96), 3);
      A.bob(tl, $('#c1'), at('partition', s1, 29.2) + 0.4, cue.store - 30.0, 2.5);

      // store: every arm ends in a stored state; b mirrors it
      const st = cue.store;
      A.fadeOut(tl, $$('#arm1, #c1'), st - 0.15, 0.3);
      go(st, 12, 0.55);
      A.flash(tl, $('#code .rl[data-i="12"]'), st + 0.55, 1.06);
      sfx('pop', st + 0.5, 0.25);
      A.fadeUp(tl, $('#n0'), at('b', st, 35.52) - 0.1, { y: 8 });
      const tUse = at('Use', st, 37.04) - 0.1;
      A.fadeUp(tl, $$('#n1, #n2, #n3'), tUse, { y: 8, stagger: 0.35 });
      const tForget = at('Forget', st, 41.6);
      A.glow(tl, walk, tForget, { from: 0.35, repeat: 4, d: 0.35 });
      A.flash(tl, $('#n3'), tForget + 0.2, 1.05);
      A.pulse(tl, $('#n0'), 37, dur - 37.2, { to: 0.6 });
    },
  };
})(window);
