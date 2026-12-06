/* F19 · Two ways renaming goes wrong */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, card, arr, term } = D;
  const HU = D.HUES, GREY = D.P.d;
  const breathe = (tl, el, at, len, to = 0.5, d = 0.9) => {
    let n = Math.floor(len / d) - 1; if (n % 2 === 0) n--; if (n < 1) return;
    tl.to(el, { opacity: to, duration: d, ease: 'sine.inOut', yoyo: true, repeat: n }, at);
  };

  G.SCENES.F19 = {
    title: 'Two ways renaming goes wrong',
    defaults: { duration: 33.2, cues: { fail1: 6.56, cond2: 15.2, fail2: 18.88 } },
    svg: () =>
      `<g id="c1">${card(30, 30, 450, 90, 'Condition 1', [], 'v')}${t(46, 96, 'the new name is not already free in M', { s: 16, c: 'i' })}</g>` +
      // failure 1: λx. y → λy. y; before the snap, the y still dangles (the stub of λx. y, same cells)
      `<g id="f1a">${term(70, 220, 'λx. y', { s: 40 })}</g>` +
      `<g id="f1r" class="arrow">${arr(230, 205, 290, 205, 'r')}</g>` +
      `<g id="f1b">${term(310, 220, 'λy. y', { s: 40, wc: { 4: 'r' }, mark: { 1: 'r', 4: 'r' }, spark: [4] })}` +
      `<g id="f1s">${term(310, 220, 'λx. y', { s: 40, only: 'wires' })}</g></g>` +
      `<g id="m1a">${t(46, 300, 'every input ↦ y', { s: 16, c: 'd' })}</g>` +
      `<g id="m1b">${t(46, 330, 'every input ↦ itself', { s: 16, c: 'r', w: 700 })}</g>` +
      `<g id="m1c">${t(260, 315, 'constant → identity', { s: 15, c: 'r' })}</g>` +
      `<g id="c2">${card(520, 30, 450, 90, 'Condition 2', [], 'v')}${t(536, 96, 'the new name is not a binder inside M', { s: 16, c: 'i' })}</g>` +
      // failure 2: λx. λy. x → λy. λy. y; before the snap, the last y is still wired to the outer binder
      `<g id="f2a">${term(545, 220, 'λx. λy. x', { s: 32 })}</g>` +
      `<g id="f2r" class="arrow">${arr(745, 205, 790, 205, 'r')}</g>` +
      `<g id="f2b">${term(800, 220, 'λy. λy. y', { s: 26, wc: { 8: 'r' }, mark: { 8: 'r' }, spark: [8] })}` +
      `<g id="f2w">${term(800, 220, 'λx. λy. x', { s: 26, only: 'wires' })}</g></g>` +
      `<g id="m2a">${t(536, 300, 'return the first input', { s: 16, c: 'd' })}</g>` +
      `<g id="m2b">${t(536, 330, 'return the second input', { s: 16, c: 'r', w: 700 })}</g>` +
      `<g id="moral">${t(500, 470, 'Renaming must never change which binder a variable belongs to.', { a: 'middle', s: 19, w: 700 })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 33.2;
      const spark = (g, tt) => {
        const sp = g.querySelector('.spark');
        tl.from(sp, { scale: 0, rotation: -90, opacity: 0, transformOrigin: '50% 50%', duration: 0.45, ease: 'back.out(3)' }, tt);
        tl.to(sp, { scale: 1.5, transformOrigin: '50% 50%', duration: 0.2, yoyo: true, repeat: 3 }, tt + 0.5);
      };
      // condition 1
      A.fadeUp(tl, $('#c1'), 0.3);
      tl.to($('#c1 rect'), { attr: { 'fill-opacity': 0.3 }, duration: 0.3, yoyo: true, repeat: 1 }, at('free', 4, 5.12));

      // failure 1: rename x to y in λx. y
      const f1 = cue.fail1;
      A.typeTerm(tl, $('#f1a'), f1, { per: 0.05 });
      A.wires(tl, $('#f1a'), f1 + 0.3);
      A.arrow(tl, $('#f1r'), at('y', f1, 7.6) - 0.2);
      // the renamed term arrives: new binder y (still cyan), the old free y still dangling
      const tB = at('lambda', f1, 8.24);
      A.fadeUp(tl, $('#f1b .glyphs'), tB, { y: 8, d: 0.4 });
      A.fadeIn(tl, $('#f1s'), tB + 0.3, 0.3);
      const b1 = $('#f1b .gl[data-i="1"]'), v1 = $('#f1b .gl[data-i="4"]');
      tl.from(b1, { attr: { fill: HU[0] }, duration: 0.3 }, at('captured.', f1, 11.28) - 0.4);
      tl.from(v1, { attr: { fill: GREY }, duration: 0.3 }, at('captured.', f1, 11.28) - 0.4);
      A.fadeUp(tl, $('#m1a'), at('y...', 9, 9.2), { y: 8 });
      // "the loose y" wobbles, then snaps onto the new binder
      const tL = at('loose', f1, 10.32);
      tl.to($('#f1s .stub'), { rotation: 14, svgOrigin: `${term.at(310, 'λy. y', 4, 40)} 188`, duration: 0.14, yoyo: true, repeat: 3 }, tL);
      const tS = at('captured.', f1, 11.28) - 0.4;
      tl.to($('#f1s'), { opacity: 0, duration: 0.15 }, tS);
      tl.from($('#f1b .wire'), { drawSVG: 0, duration: 0.35, ease: 'power3.in' }, tS);
      spark($('#f1b'), tS + 0.33);
      A.shake(tl, $('#f1b .glyphs'), tS + 0.35, 4);
      sfx('zap', tS + 0.33, 0.55);
      A.fadeUp(tl, $('#m1b'), at('constant', f1, 12.32), { y: 8 });
      A.fadeUp(tl, $('#m1c'), at('identity.', f1, 13.92) - 0.3, { y: 8 });

      // condition 2
      const c2 = cue.cond2;
      A.fadeUp(tl, $('#c2'), c2);
      tl.to($('#c2 rect'), { attr: { 'fill-opacity': 0.3 }, duration: 0.3, yoyo: true, repeat: 1 }, at('binder', c2, 17.36));

      // failure 2: rename x to y in λx. λy. x
      const f2 = cue.fail2;
      A.typeTerm(tl, $('#f2a'), f2, { per: 0.04 });
      A.wires(tl, $('#f2a'), f2 + 0.4);
      A.arrow(tl, $('#f2r'), at('y', f2, 19.84) - 0.2);
      const tB2 = at('lambda', f2 + 1.5, 20.56);
      A.fadeUp(tl, $('#f2b .glyphs'), tB2, { y: 8, d: 0.4 });
      // first, the wire the renaming was meant to keep: last y to the outer binder
      const keep = $('#f2w .wire');
      tl.from(keep, { drawSVG: 0, duration: 0.6, ease: 'power1.inOut' }, at('x...', 22, 22.32) - 0.3);
      const v2 = $('#f2b .gl[data-i="8"]');
      const tG = at('grabs', f2, 24.16) - 0.1;
      tl.from(v2, { attr: { fill: HU[0] }, duration: 0.25 }, tG);
      // "the inner lambda" lights up, then grabs it: the cyan wire lets go, the red one snaps on
      tl.to($$('#f2b .gl[data-i="4"], #f2b .gl[data-i="5"]'), { scale: 1.35, transformOrigin: '50% 50%', duration: 0.22, yoyo: true, repeat: 1 }, at('inner', f2, 23.44));
      tl.to(keep, { drawSVG: '0% 0%', duration: 0.25, ease: 'power2.in' }, tG);
      tl.from($('#f2b .wire'), { drawSVG: 0, duration: 0.3, ease: 'power3.in' }, tG + 0.15);
      spark($('#f2b'), tG + 0.45);
      A.shake(tl, $('#f2b .glyphs'), tG + 0.45, 4);
      sfx('zap', tG + 0.45, 0.55);
      A.fadeUp(tl, $('#m2a'), at('"return', f2, 25.2), { y: 8 });
      A.fadeUp(tl, $('#m2b'), at('"return', 26, 27.6), { y: 8 });

      // the moral
      const tM = at('renaming', 28.5, 29.24);
      A.fadeUp(tl, $('#moral'), tM);
      tl.to($('#moral text'), { attr: { fill: '#b39dff' }, duration: 0.4, yoyo: true, repeat: 1 }, at('binder', tM, 31.12));
      breathe(tl, $$('#f1b .spark'), tS + 1.5, c2 - tS - 1.5, 0.45, 0.6);
      breathe(tl, $$('#f1b .spark, #f2b .spark'), tG + 1.5, dur + 1.1 - tG - 1.5, 0.45, 0.7);
      tl.to({}, { duration: 0.01 }, dur + 1.2);
    },
  };
})(window);
