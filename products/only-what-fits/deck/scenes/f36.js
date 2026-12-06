/* F36 · Normal forms, guaranteed */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.OWF, { t, term, snake, line, check, pill } = D;

  // the Trouble Card (same layout as the kit's trouble()), with hooks for an animated strike
  const TR = ['self-application is allowed', 'computations can run forever', 'every term has a fixed point'];
  const tcard = (id, x, y, o = {}) => {
    const w = 340, lh = 30, h0 = 52 + TR.length * lh, h = h0 + (o.weak ? 40 : 0), st = new Set(o.struck || []);
    let s = `<rect class="tc-bg" x="0" y="0" width="${w}" height="${h}" rx="10" fill="#ff6b6b" fill-opacity=".07" stroke="#ff6b6b" stroke-width="2"/>` +
      t(16, 28, 'the trouble', { s: 15, c: 'r', w: 800 });
    TR.forEach((tx, i) => {
      const yy = 58 + i * lh, on = st.has(i) || o.anim === i;
      s += `<g class="tc-l" data-i="${i}">${t(16, yy, '− ' + tx, { s: 14, c: on ? 'd' : 'i' })}` +
        (on ? `<g class="tc-st">${line(14, yy - 5, 22 + tx.length * 6.75, yy - 5, 'g', { sw: 2.5 })}</g><g class="tc-ck">${check(w - 22, yy + 1, 'g', 18)}</g>` : '') + '</g>';
    });
    if (o.weak) s += `<g class="tc-weak">${pill(16, h0 - 8, 'too weak: can\'t compute most functions', 'r', { s: o.ws || 12, h: 26 })}</g>`;
    return `<g id="${id}"><g transform="translate(${x} ${y})${o.k ? ` scale(${o.k})` : ''}">${s}</g></g>`;
  };
  const strike = (tl, root, i, at) => {
    const l = root.querySelector(`.tc-l[data-i="${i}"]`);
    tl.from(l.querySelector('text'), { attr: { fill: '#ebe7e0' }, duration: 0.3 }, at + 0.3);
    tl.from(l.querySelector('.tc-st line'), { drawSVG: 0, duration: 0.5, ease: 'power2.inOut' }, at);
    tl.from(l.querySelector('.tc-ck'), { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.4, ease: 'back.out(3)' }, at + 0.45);
  };

  G.SCENES.F36 = {
    title: 'Normal forms, guaranteed',
    defaults: { duration: 14.4, cues: { omega: 6.24, strike: 13.52 } },
    svg: () => tcard('tc', 630, 30, { struck: [0], anim: 1 }) +
      `<g id="h1">${t(40, 80, 'Strong Normalisation, directly:', { s: 17, c: 'd' })}</g>` +
      `<g id="h2">${t(40, 112, 'every legal term has a normal form', { s: 20, c: 'g', w: 700 })}</g>` +
      `<g id="om">${term(280, 230, O.OMEGA, { s: 30, a: 'middle', wires: false, ink: 'r' })}</g>` +
      `<g id="sn">${snake(280, 330, { r: 40 })}</g>` +
      `<g id="x1">${line(150, 200, 410, 380, 'r', { sw: 4 })}</g><g id="x2">${line(410, 200, 150, 380, 'r', { sw: 4 })}</g>` +
      `<g id="cap">${t(280, 430, 'Ω contains xx: it has no type at all', { a: 'middle', s: 16, c: 'r', w: 600 })}</g>` +
      `<g id="fin">${t(500, 515, 'every typed computation ends', { a: 'middle', s: 18, c: 'g', w: 700 })}</g>`,

    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = n ? n.duration : 14.4;
      // the card slides in with its first line already struck
      tl.from($('#tc'), { x: 380, opacity: 0, duration: 0.8, ease: 'power3.out' }, 0.1);
      sfx('whoosh', 0.1, 0.3);
      tl.to($$('#tc .tc-l[data-i="1"] text'), { attr: { fill: '#ff6b6b' }, duration: 0.3, yoyo: true, repeat: 1 }, at('trouble', 0, 0.56));
      A.fadeUp(tl, $('#h1'), at('Strong', 0, 1.52) - 0.1);
      const ev = at('every', 2, 3.6);
      A.fadeUp(tl, $('#h2'), ev);
      sfx('chime', ev, 0.3);

      // Ω, the term that looped forever: a spinning snake, then a red cross over both
      const c1 = cue.omega;
      A.typeTerm(tl, $('#om'), c1, { per: 0.05 });
      sfx('type', c1, 0.25);
      A.pop(tl, $('#sn'), at('looped', c1, c1 + 0.9) - 0.1);
      const cant = at('can\'t', c1, c1 + 2.3);
      tl.to($('#sn'), { rotation: 720, svgOrigin: '280 330', duration: cant - c1 - 0.6, ease: 'power1.in' }, c1 + 0.8);
      tl.from($('#x1 line'), { drawSVG: 0, duration: 0.3, ease: 'power2.in' }, cant);
      tl.from($('#x2 line'), { drawSVG: 0, duration: 0.3, ease: 'power2.in' }, cant + 0.3);
      sfx('snip', cant, 0.4);
      sfx('snip', cant + 0.3, 0.35);
      tl.to($('#sn'), { opacity: 0.45, duration: 0.5 }, cant + 0.6);
      tl.to($('#om'), { opacity: 0.7, duration: 0.5 }, cant + 0.6);
      // built out of x applied to itself: the two xx light up
      const xa = at('x', cant, c1 + 5.2);
      A.fadeUp(tl, $('#cap'), xa - 0.6);
      tl.to($('#om'), { opacity: 1, duration: 0.3 }, xa - 0.2);
      tl.to($$('#om .gl[data-i="5"], #om .gl[data-i="6"], #om .gl[data-i="13"], #om .gl[data-i="14"]'), { attr: { fill: '#ffbf5e' }, duration: 0.3, yoyo: true, repeat: 3 }, xa);

      // two down
      const c2 = cue.strike;
      strike(tl, $('#tc'), 1, c2 - 0.1);
      sfx('snip', c2, 0.4);
      sfx('ding', c2 + 0.5, 0.35);
      A.fadeUp(tl, $('#fin'), c2 + 0.2);

      // gentle idle motion
      A.bob(tl, $('#tc'), 1, Math.max(1.4, c1 - 1.4), 2);
      A.pulse(tl, $$('#x1, #x2'), cant + 0.6, Math.max(0.8, dur - cant - 0.8), { to: 0.6 });
      tl.to({}, { duration: 0.01 }, dur + 1.2);
    },
  };
})(window);
