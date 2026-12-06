/* F08 · A loose end */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, ledger, term } = D;
  // the Ledger, with its one red item drawn separately so it can be pinned on cue (same place as D.ledger puts it)
  const LX = 540, LY = 120, LW = 420, IX = LX + LW / 2 + 18, IY = LY + 60;

  G.SCENES.F08 = {
    title: 'A loose end',
    defaults: { duration: 9.28, cues: { pin: 4.72 } },
    svg: () =>
      `<g id="xx">${term(280, 250, 'xx', { s: 110, a: 'middle' })}</g>` +
      `<g id="yu">${term(280, 380, 'y(λu. u)', { s: 34, a: 'middle' })}</g>` +
      `<g id="cap">${t(280, 450, 'allowed by the rules', { a: 'middle', s: 16, c: 'd' })}</g>` +
      `<g id="led">${ledger(LX, LY, LW, 230, [], [], { s: 14 })}` +
        `<g id="item"><rect id="ihl" x="${IX - 8}" y="${IY - 18}" width="${LW / 2 - 20}" height="44" rx="6" fill="#ff6b6b" fill-opacity=".12" opacity="0"/>` +
        t(IX, IY, '−', { s: 14, c: 'r', w: 800 }) +
        `<text x="${IX + 16.8}" y="${IY}" font-size="14" fill="#ebe7e0" font-weight="500"><tspan id="q" fill="#ff6b6b" font-weight="800" font-size="14">?</tspan> xx: self-application</text>` +
        `<g id="park">${t(IX + 16.8, IY + 17.5, '(parked for now)', { s: 14, c: 'd' })}</g></g></g>` +
      `<g id="fx"></g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 9.28;
      // x applied to itself, huge, its two stubs dangling
      tl.from($$('#xx .gl'), { scale: 0.3, opacity: 0, transformOrigin: '50% 70%', duration: 0.5, stagger: 0.25, ease: 'back.out(2)' }, 0.2);
      sfx('pop', 0.25, 0.4);
      A.wires(tl, $('#xx'), 0.8);
      A.fadeUp(tl, $('#yu'), 1.0, { y: 10 });
      A.wires(tl, $('#yu'), 1.4, { d: 0.4 });
      A.fadeUp(tl, $('#cap'), at('nothing', 0, 0.8) + 0.6, { y: 6 });
      // "applied to itself": the right x nudges into the left one
      const it = at('itself.', 2, 3.56);
      tl.to($$('#xx .gl[data-i="1"]'), { x: -16, duration: 0.18, yoyo: true, repeat: 3, ease: 'power2.inOut' }, it - 0.4);
      tl.to($$('#xx .gl[data-i="0"]'), { x: -6, duration: 0.18, yoyo: true, repeat: 3, ease: 'power2.inOut' }, it - 0.3);

      // the Ledger slides in; a red ? flies from xx and pins it to the red column
      const p = cue.pin;
      tl.from($('#led'), { x: 500, opacity: 0, duration: 0.7, ease: 'power3.out' }, p);
      sfx('whoosh', p, 0.4);
      const fl = at('treat', p, 5.64) - 0.2;
      A.fly(tl, $('#fx'), '?', 300, 150, IX + 20, IY, fl, { s: 30, c: '#ff6b6b', lift: 90, d: 0.8 });
      tl.from($('#item'), { opacity: 0, duration: 0.3 }, fl + 0.75);
      tl.from($('#q'), { attr: { 'font-size': 30 }, duration: 0.35, ease: 'back.out(2)' }, fl + 0.75);
      sfx('stamp', fl + 0.8, 0.5);
      A.fadeUp(tl, $('#park'), at('expression.', p, 6.8), { y: 4 });

      // "but remember it": the pinned item and xx glow red
      const rm = at('remember', p, 8.16);
      tl.to($('#ihl'), { opacity: 1, duration: 0.3, yoyo: true, repeat: 3 }, rm - 0.1);
      tl.to($$('#xx .gl'), { attr: { fill: '#ff6b6b' }, duration: 0.35, yoyo: true, repeat: 1 }, rm);
      A.bob(tl, $('#xx'), 1.6, 2.4, 3);
      A.bob(tl, $('#yu'), 5, dur - 5, 2);
      tl.to({}, { duration: 0.01 }, dur + 1.2);
    },
  };
})(window);
