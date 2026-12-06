/* F23 · Capture */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, arr, term, spark } = D;
  const TOP = '(λy. yx)[x := xy]', S0 = 38;
  const NAIVE = 'λy. y(xy)', S1 = 42;
  const REN = 'λz. zx', S2 = 34;
  const OK = 'λz. z(xy)';
  const top = i => term.at(500, TOP, i, S0, 'middle');
  const nv = i => term.at(250, NAIVE, i, S1, 'middle');
  const rn = i => term.at(750, REN, i, S2, 'middle');
  const ok = i => term.at(750, OK, i, S1, 'middle');
  const gl = (root, ...ix) => ix.map(i => `${root} .gl[data-i="${i}"]`).join(', ');

  G.SCENES.F23 = {
    title: 'Capture',
    defaults: { duration: 24.8, cues: { naive: 7.52, rename: 16.48, graft: 20.2 } },
    svg: () => {
      // the free stub the grafted y carries before it is captured (same shape as term()'s stubs)
      const ny = nv(7), nTop = 330 - S1 * 0.8;
      const stub = `<g id="nstub"><line x1="${ny}" y1="${nTop}" x2="${ny}" y2="${nTop - 13}" stroke="#8b919c" stroke-width="1.6" stroke-dasharray="3 3"/><circle cx="${ny}" cy="${nTop - 16}" r="2.6" fill="none" stroke="#8b919c" stroke-width="1.4"/></g>`;
      // the old y glyphs that flip into z
      const oldY = [1, 4].map(i => `<text x="${rn(i)}" y="285" font-size="${S2}" fill="#5fd3e0" text-anchor="middle" font-weight="500" class="mono">y</text>`).join('');
      return `<g id="top">${term(500, 90, TOP, { s: S0, a: 'middle', plain: [[9, 10]] })}</g>` +
        `<g id="cap0">${t(500, 140, 'the y in xy is free', { a: 'middle', s: 16, c: 'd' })}</g>` +
        `<g id="lb">${box(30, 180, 440, 330, 'r', { fo: 0.04 })}${t(50, 215, 'naive', { s: 16, c: 'r', w: 700 })}</g>` +
        `<g id="nv">${term(250, 330, NAIVE, { s: S1, a: 'middle', wc: { 7: 'r' }, mark: { 7: 'r' }, spark: [7], lift: 6 })}</g>` + stub +
        `<g id="nvc">${t(250, 410, 'the free y got captured', { a: 'middle', s: 17, c: 'r', w: 700 })}</g>` +
        `<g id="nvx">${t(250, 470, '✗', { a: 'middle', s: 40, c: 'r', w: 800 })}</g>` +
        `<g id="rb">${box(530, 180, 440, 330, 'g', { fo: 0.04 })}${t(550, 215, 'rename first', { s: 16, c: 'g', w: 700 })}</g>` +
        `<g id="rn">${term(750, 285, REN, { s: S2, a: 'middle' })}</g><g id="oldy">${oldY}</g>` +
        `<g id="rnc">${t(750, 320, 'y → z', { a: 'middle', s: 15, c: 'd', m: 1 })}</g>` +
        `<g id="ra" class="arrow">${arr(750, 335, 750, 362, 'd')}</g>` +
        `<g id="ok">${term(750, 415, OK, { s: S1, a: 'middle' })}</g>` +
        `<g id="okc">${t(750, 470, '✓ y stays free', { a: 'middle', s: 17, c: 'g', w: 700 })}</g>` +
        `<g id="fx"></g>`;
    },

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 24.8;
      // the problem, typed; the y in xy dangles free
      const ty = A.typeTerm(tl, $('#top'), 0.3, { per: 0.05 });
      sfx('type', 0.3, 0.3);
      A.wires(tl, $('#top'), 0.4 + ty);
      const xy = at('y', 3, 3.6);
      A.fadeUp(tl, $('#cap0'), xy + 0.2);
      const yStub = $('#top .stub[data-i="15"]');
      tl.to(yStub, { scale: 1.6, transformOrigin: '50% 100%', duration: 0.3, yoyo: true, repeat: 3 }, xy + 0.4);
      tl.from($('#top .gl[data-i="15"]'), { attr: { fill: '#ffbf5e' }, duration: 0.8 }, xy + 0.4);

      // naive: xy flies into the hole x left; the free y's stub snaps onto λy (captured)
      const nvt = cue.naive;
      A.fadeIn(tl, $('#lb'), nvt, 0.5);
      tl.from($$(gl('#nv', 0, 1, 2, 4)), { opacity: 0, duration: 0.3, stagger: 0.06 }, nvt + 0.3);
      tl.from($('#nv .wire[data-i="4"]'), { drawSVG: 0, duration: 0.5 }, nvt + 0.7);
      tl.to($('#top .gl[data-i="6"]'), { opacity: 0.25, duration: 0.3, yoyo: true, repeat: 1 }, nvt + 0.6);
      const put = at('put', nvt, 9.44) - 0.6;
      A.fly(tl, $('#fx'), 'xy', top(14.5), 90, nv(6.5), 330, put, { s: S1, lift: 70, d: 0.9 });
      sfx('whoosh', put, 0.4);
      tl.from($$(gl('#nv', 5, 6, 7, 8)), { opacity: 0, duration: 0.15 }, put + 0.85);
      tl.set($('#nv .gl[data-i="7"]'), { attr: { fill: '#8b919c' } }, put + 0.8);
      A.fadeIn(tl, $$('#nstub, #nv .stub'), put + 0.95, 0.25);
      const cap = at('captured', nvt, 10.28);
      tl.to($('#nstub'), { opacity: 0, duration: 0.15 }, cap);
      tl.from($('#nv .wire[data-i="7"]'), { drawSVG: 0, duration: 0.35, ease: 'power3.in' }, cap);
      tl.to($('#nv .gl[data-i="7"]'), { attr: { fill: '#ff6b6b' }, duration: 0.01 }, cap + 0.3);
      A.pop(tl, $('#nv .spark'), cap + 0.32, { d: 0.35, ease: 'back.out(4)' });
      sfx('zap', cap + 0.3, 0.55);
      A.shake(tl, $('#nv'), cap + 0.35, 4);
      A.fadeUp(tl, $('#nvc'), cap + 0.7);
      A.pop(tl, $('#nvx'), at('bound.', cap, 13.84) - 0.1);
      sfx('stamp', at('bound.', cap, 13.84), 0.4);
      tl.to($('#nv .spark'), { scale: 1.35, transformOrigin: '50% 50%', duration: 0.6, yoyo: true, repeat: Math.floor((dur - 15) / 0.6), ease: 'sine.inOut' }, 15);

      // rename first: λy. yx becomes λz. zx (the y glyphs flip into z)
      const rnt = cue.rename;
      A.fadeIn(tl, $('#rb'), rnt, 0.5);
      tl.from($$('#rn .gl'), { opacity: 0, duration: 0.01, stagger: 0.06 }, rnt + 0.3);
      tl.from($$('#oldy text'), { opacity: 0, duration: 0.01, stagger: 0.18 }, rnt + 0.36);
      A.wires(tl, $('#rn'), rnt + 0.8);
      const flip = at('rename', rnt, 17.68);
      tl.to($$('#oldy text'), { scaleY: 0, transformOrigin: '50% 70%', duration: 0.2, ease: 'power1.in' }, flip);
      tl.from($$(gl('#rn', 1, 4)), { scaleY: 0, transformOrigin: '50% 70%', duration: 0.25, ease: 'back.out(2)' }, flip + 0.2);
      sfx('flip', flip, 0.4);
      A.fadeIn(tl, $('#rnc'), at('to', flip, 19.2), 0.4);

      // then graft: the y stays free
      const gr = cue.graft;
      A.arrow(tl, $('#ra'), gr);
      tl.from($$(gl('#ok', 0, 1, 2, 4)), { opacity: 0, duration: 0.2, stagger: 0.05 }, gr + 0.3);
      tl.from($('#ok .wire'), { drawSVG: 0, duration: 0.5 }, gr + 0.5);
      A.fly(tl, $('#fx'), 'xy', top(14.5), 90, ok(6.5), 415, gr + 0.4, { s: S1, lift: 50, d: 0.9 });
      sfx('whoosh', gr + 0.4, 0.4);
      tl.from($$(gl('#ok', 5, 6, 7, 8)), { opacity: 0, duration: 0.15 }, gr + 1.25);
      const stays = at('stays', gr, 22.4);
      tl.from($$('#ok .stub'), { opacity: 0, y: 6, duration: 0.35, stagger: 0.1 }, stays - 0.7);
      A.fadeUp(tl, $('#okc'), stays);
      sfx('chime', stays + 0.1, 0.45);
      tl.to($('#ok .stub[data-i="7"]'), { y: -3, duration: 0.5, yoyo: true, repeat: 3, ease: 'sine.inOut' }, stays + 0.6);
      tl.to({}, { duration: 0.01 }, dur + 1.2);
    },
  };
})(window);
