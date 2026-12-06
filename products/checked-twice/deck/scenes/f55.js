/* F55 · The demo's Partitions (S12.1)
   A Resource declared with its invariant (the invariant line glows orchid); a Task body whose loop carries
   invariant and variant attributes, the variant visibly counting down to 0; then the Creusot card. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.CT;
  const { P, t, rs, ecard, badge, box, g } = D;
  const L1 = ['resource in_cs: u32 = 0,', 'cr|    invariant |v: u32| v@ <= 1;'];
  const L2 = ['cr|#[cfg_attr(creusot, invariant(i@ <= N))]', 'cr|#[cfg_attr(creusot, variant(N - i@))]', 'while i < N {', '    c = c.saturating_add(1);', '    i += 1;', '}'];
  const W1 = rs.size(L1).w, W2 = rs.size(L2).w;
  const ly = (y, i) => y + 9 + 14 + i * 21; // baseline of line i in an rs card at y (s 14)
  const hlr = (x, y, w, h, c, fo, id) => g(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${P[c]}" fill-opacity="${fo}"/>`, { id });
  G.SCENES.F55 = {
    title: 'The demo\'s Partitions',
    defaults: { duration: 31.2, cues: { var: 13.36, card: 20.72 } },
    svg: () =>
      g(badge(150, 47, 'C'), { id: 'cbdg' }) +
      g(rs(40, 70, L1, { s: 14, title: 'the declaration' }), { id: 'decl' }) +
      hlr(46, ly(70, 1) - 15, W1 - 12, 21, 'cr', 0.2, 'inv') +
      g(t(520, 98, 'every Critical Section that', { s: 14, c: 'p' }), { id: 'r1' }) +
      g(t(520, 115.5, 'writes in_cs must keep 0 ≤ v ≤ 1', { s: 14, c: 'p' }), { id: 'r2' }) +
      // the Task body
      g(rs(40, 170, L2, { s: 14, title: 'a Task body' }), { id: 'body' }) +
      hlr(46, ly(170, 0) - 15, W2 - 12, 42, 'cr', 0.16, 'attr') +
      hlr(46, ly(170, 4) - 15, W2 - 12, 21, 'cr', 0.3, 'step') +
      g(t(520, 220, 'the variant shrinks every turn:\nthe loop ends within its bound', { s: 14, c: 'p' }), { id: 'r3' }) +
      g(t(520, 278, 'saturating_add: no overflow\nobligation left open', { s: 14, c: 'p' }), { id: 'r4' }) +
      // the variant counter
      g(box(790, 168, 160, 84, 'cr', { fo: 0.06, rx: 8 }) + t(870, 188, 'variant: N − i@', { a: 'middle', s: 12, c: 'd', m: 1 }) +
        `<text class="vnum mono" x="870" y="222" font-size="26" font-weight="800" fill="${P.cr}" text-anchor="middle">5</text>` +
        `<rect x="806" y="234" width="128" height="8" rx="4" fill="#2a2f39"/><rect class="vbar" x="806" y="234" width="128" height="8" rx="4" fill="${P.cr}"/>`, { id: 'ctr' }) +
      // the card
      g(ecard(40, 360, 920, 'Partition code meets its declared contracts and invariants; every loop terminates within its declared bound; no overflow.', 'C', { s: 14, as: 'the rsk API\'s contracts (trusted on this side, proved on the Kernel\'s)' }), { id: 'card' }) +
      g(N.path('proofs/creusot · 26 members · each under Alt-Ergo/Z3 and CVC5/CVC4', 40, 466), { id: 'path' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 31.2;

      // Creusot; the declaration card opens and types in
      A.pop(tl, $('#cbdg'), at('creusot.', 2, 2.16), { from: 0.3, d: 0.4 });
      sfx('pop', at('creusot.', 2, 2.16), 0.25);
      A.fadeIn(tl, $('#decl > text'), 0.2, 0.4);
      tl.from($('#decl .rsbg'), { scaleX: 0, svgOrigin: `40 0`, opacity: 0, duration: 0.5, ease: 'power2.out' }, 0.2);
      const dl = $$('#decl .rl');
      A.typeRow(tl, dl[0], at('resource', 3.3, 3.52), { d: 0.7, steps: 24 });
      sfx('type', at('resource', 3.3, 3.52), 0.25);
      A.typeRow(tl, dl[1], at('invariant:', 4.8, 4.96), { d: 0.8, steps: 30 });
      // the invariant line glows orchid
      const tInv = at('invariant:', 4.8, 4.96) + 0.8;
      tl.from($('#inv rect'), { scaleX: 0, svgOrigin: '46 0', duration: 0.4, ease: 'power2.out' }, tInv);
      A.glow(tl, $('#inv rect'), tInv + 0.4, { from: 0.3, repeat: 2 });
      // a flag only ever 0 or 1; every Critical Section must keep it so
      A.fadeUp(tl, $('#r1'), at('every', 9.6, 9.76), { y: 8 });
      A.fadeUp(tl, $('#r2'), at('touches', 11, 11.12), { y: 8 });
      A.flash(tl, dl[1], at('zero', 8, 8.16), 1.04);
      A.pulse(tl, $('#inv rect'), at('keep', 12, 12.08), 9, { to: 0.4 });

      // {var}: the loop card, its attributes glowing
      tl.from($('#body .rsbg'), { y: 20, opacity: 0, duration: 0.45, ease: 'power2.out' }, cue.var);
      A.fadeIn(tl, $('#body > text'), cue.var, 0.4);
      A.lines(tl, $$('#body .rl'), cue.var + 0.2, { per: 0.14 });
      sfx('type', cue.var + 0.2, 0.25);
      const tVar = at('variant,', 14.3, 14.48);
      tl.from($('#attr rect'), { opacity: 0, scaleX: 0, svgOrigin: '46 0', duration: 0.4, ease: 'power2.out' }, tVar - 0.2);
      // the variant counter shrinks every turn: 5 → 0
      A.pop(tl, $('#ctr'), tVar, { from: 0.6, d: 0.4 });
      A.fadeUp(tl, $('#r3'), at('so', 15.1, 15.28), { y: 8 });
      const num = $('#ctr .vnum'), bar = $('#ctr .vbar'), st = { p: 0 };
      const t0 = at('provably', 15.5, 15.64), step = 0.36, turns = 5;
      tl.fromTo(st, { p: 0 }, { p: turns, duration: step * turns, ease: 'none', immediateRender: false, onUpdate: () => {
        num.textContent = String(turns - Math.min(turns, Math.floor(st.p + 0.001)));
      } }, t0);
      tl.fromTo(bar, { scaleX: 1 }, { scaleX: 0.001, svgOrigin: '806 0', duration: step * turns, ease: `steps(${turns})`, immediateRender: false }, t0);
      const hs = $('#step rect');
      tl.set(hs, { opacity: 0 }, 0);
      for (let k = 0; k < turns; k++) {
        tl.to(hs, { opacity: 1, duration: 0.12, yoyo: true, repeat: 1 }, t0 + k * step + step - 0.2);
        if (k % 2 === 0) sfx('tick', t0 + k * step + step - 0.1, 0.2);
      }
      // ends within its bound: the 0 turns green
      const tEnd = t0 + step * turns;
      tl.to(num, { fill: P.g, duration: 0.25 }, tEnd);
      A.flash(tl, $('#ctr'), tEnd, 1.08);
      sfx('ding', tEnd, 0.3);
      // no overflow anywhere
      A.fadeUp(tl, $('#r4'), at('no', 18.3, 18.4), { y: 8 });
      A.flash(tl, $$('#body .rl')[3], at('overflow', 18.5, 18.64), 1.04);

      // {card}: 26 members, both solver pairs; the API's contracts trusted on this side
      const ec = $('#card .ec'), kids = [...ec.children];
      const asLock = ec.querySelector('.trust'), asText = kids[kids.length - 1];
      tl.from(ec, { y: 24, opacity: 0, duration: 0.55, ease: 'power2.out' }, cue.card);
      sfx('flip', cue.card, 0.3);
      A.fadeIn(tl, $('#path'), at('members', 21.6, 21.76), 0.5);
      tl.from(ec.querySelector('.bdg'), { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.35, ease: 'back.out(3)' }, at('proved', 24.8, 24.96));
      sfx('pop', at('proved', 24.8, 24.96), 0.3);
      A.flash(tl, $('#path'), at('solver', 25.8, 25.92), 1.04);
      tl.from(asLock, { y: '-=16', opacity: 0, duration: 0.4, ease: 'bounce.out' }, at('trusted', 28.5, 28.64) - 0.1);
      A.fadeIn(tl, asText, at('trusted', 28.5, 28.64), 0.4);
      sfx('door', at('trusted', 28.5, 28.64), 0.25);
      A.flash(tl, asText, at('proved', 29.9, 30.08), 1.03);

      // idle
      A.bob(tl, $('#ctr'), tEnd + 0.6, dur - tEnd - 0.8, 2);
      A.pulse(tl, $('#attr rect'), tVar + 0.6, 6, { to: 0.4 });
    },
  };
})(window);
