/* F29 · Line (18), read again */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.TFM, { t, term, logic, lamp, dict } = D;
  // the full Dictionary, each row its own step tag (20, 21, …) so the rows can slide in one by one
  const ROWS = O.DICT.map(([l, r, q], i) => [l, r, { ...(q || {}), f: 20 + i }]);
  const glow = (id, x, y, w, c) => `<rect id="${id}" x="${x}" y="${y}" width="${w}" height="26" rx="6" fill="${D.col(c)}" fill-opacity=".14" stroke="${D.col(c)}" stroke-width="1.4"/>`;

  G.SCENES.F29 = {
    title: 'Line (18), read again',
    defaults: { duration: 37.2, cues: { proof: 13.6, dark: 19.6, dict: 25.76 } },
    svg: () =>
      glow('g12', 92, 71, 108, 'm') + glow('g15', 92, 141, 200, 'm') + glow('gimp', 524, 232, 442, 'g') + glow('gall', 524, 262, 442, 'g') +
      `<g id="n12">${t(50, 90, '(12)', { s: 13, c: 'd', m: 1 })}</g>` +
      `<g id="l12">${logic(100, 90, '∀x∈A P(x)', { s: 17 })}</g>` +
      `<g id="p12">${t(100, 112, 'is a proposition', { s: 13, c: 'd' })}</g>` +
      `<g id="n15">${t(50, 160, '(15)', { s: 13, c: 'd', m: 1 })}</g>` +
      `<g id="l15">${logic(100, 160, '∀x∈A (P(x) ⇒ P(x))', { s: 17 })}</g>` +
      `<g id="p15">${t(100, 182, 'is a proposition', { s: 13, c: 'd' })}</g>` +
      // (18) proves (15): a thin green arc from its label up to (15)
      `<g id="link"><path d="M46 236 C24 236 24 156 42 156" fill="none" stroke="${D.col('g')}" stroke-width="1.8" stroke-linecap="round"/>` +
      `<polygon points="47,156 40,152.5 40,159.5" fill="${D.col('g')}"/></g>` +
      `<g id="n18">${t(50, 240, '(18)', { s: 13, c: 'd', m: 1 })}</g>` +
      `<g id="l18">${term(100, 240, O.L18, { s: 17 })}</g>` +
      `<g id="loff">${lamp(330, 234, 'off', { r: 10 })}</g><g id="lon">${lamp(330, 234, 'on', { r: 10 })}</g>` +
      `<g id="c18">${t(100, 282, 'proves it: a tautology', { s: 13, c: 'g' })}</g>` +
      `<g id="pix">${O.ty(100, 330, 'Πx : A. P x', { s: 17 })}</g>` +
      `<g id="ldark">${lamp(250, 324, 'off', { r: 10 })}</g><g id="lx">${O.no(268, 328.5, 16)}</g>` +
      `<g id="cpi">${t(100, 372, 'no inhabitant: not a tautology', { s: 13, c: 'r' })}</g>` +
      `<g id="dict">${dict(520, 40, ROWS, { s: 14, lh: 30, w1: 200, w2: 250 })}</g>` +
      `<g id="ft1">${t(500, 440, 'no "not", "and", "or", "exists": just ⇒ and ∀', { a: 'middle', s: 17, w: 700 })}</g>` +
      `<g id="ft2">${t(500, 470, 'minimal predicate logic', { a: 'middle', s: 16, c: 'm' })}</g>`,

    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = (n && n.duration) || 37.2;

      // the two line numbers are waiting; each lights as it is read
      tl.from([$('#n12'), $('#n15')], { opacity: 0, x: -10, duration: 0.45, stagger: 0.15, ease: 'power2.out' }, 0.2);
      const read = (k, line, from, to, prop) => {
        tl.to($('#n' + k + ' text'), { attr: { fill: D.col('m') }, duration: 0.25 }, line);
        tl.from($('#g' + k), { opacity: 0, scaleX: 0.3, transformOrigin: '0% 50%', duration: 0.4, ease: 'power2.out' }, line + 0.1);
        A.type(tl, $('#l' + k + ' text'), from, { d: to - from });
        A.fadeUp(tl, $('#p' + k), prop, { y: 6, d: 0.4 });
        tl.to($('#g' + k), { opacity: 0.35, duration: 0.5 }, prop + 0.6);
      };
      const l12 = at('Line', 0, 2.24), l15 = at('Line', 7, 7.6);
      read(12, l12, at('for', l12, 3.68), at('is', l12, 6.08) - 0.2, at('is', l12, 6.08));
      sfx('type', at('for', l12, 3.68), 0.3);
      read(15, l15, at('for', l15, 8.96), at('is', l15, 12.24) - 0.2, at('is', l15, 12.24));
      sfx('type', at('for', l15, 8.96), 0.3);

      // (18) arrives, typed as it is spoken; it proves (15)
      const p = cue.proof;
      A.fadeUp(tl, $('#n18'), p, { y: 8, d: 0.35 });
      tl.from([$('#loff')], { opacity: 0, duration: 0.35 }, p + 0.1);
      sfx('pop', p, 0.35);
      const pv = at('proves', p, 14.64);
      tl.from($('#link path'), { drawSVG: '100% 100%', duration: 0.5, ease: 'power1.inOut' }, pv);
      tl.from($('#link polygon'), { opacity: 0, scale: 0, transformOrigin: '50% 50%', duration: 0.2, ease: 'back.out(3)' }, pv + 0.45);
      tl.to($('#g15'), { opacity: 1, attr: { stroke: D.col('g'), fill: D.col('g') }, duration: 0.3 }, pv + 0.45);
      const lx = at('lambda', p, 15.6), ly = at('lambda', lx + 0.3, 16.56), yy = at('y.', ly, 17.6);
      const gl = [...$$('#l18 .gl')];   // λ x : A . | λ y : P x . | y
      tl.from(gl.slice(0, 5), { opacity: 0, duration: 0.01, stagger: 0.09 }, lx);
      tl.from(gl.slice(5, 12), { opacity: 0, duration: 0.01, stagger: 0.07 }, ly);
      tl.from(gl.slice(12), { opacity: 0, duration: 0.01 }, yy);
      sfx('type', lx, 0.3);
      A.wires(tl, $('#l18'), yy + 0.15, { stagger: 0.1 });
      const taut = at('tautology.', yy, 18.44);
      tl.from($('#lon'), { opacity: 0, duration: 0.3 }, taut - 0.1);
      tl.from($('#lon circle'), { scale: 0.4, transformOrigin: '50% 50%', duration: 0.45, ease: 'back.out(3)' }, taut - 0.1);
      sfx('chime', taut - 0.05, 0.45);
      A.fadeUp(tl, $('#c18'), taut, { y: 6, d: 0.35 });
      tl.to($('#g15'), { opacity: 0.3, duration: 0.5 }, taut + 0.8);

      // Πx : A. P x alone: its lamp stays dark, a red ✗
      const dk = cue.dark;
      A.fadeUp(tl, $('#pix'), dk, { y: 10, d: 0.45 });
      tl.from($('#ldark'), { opacity: 0, duration: 0.35 }, dk + 0.2);
      sfx('whoosh', dk, 0.3);
      const noi = at('no', dk, 22.72);
      tl.to($('#ldark circle'), { attr: { stroke: D.col('r') }, duration: 0.15, yoyo: true, repeat: 3 }, noi - 0.1);
      A.pop(tl, $('#lx'), noi);
      sfx('blip', noi + 0.05, 0.4);
      A.fadeUp(tl, $('#cpi'), at('isn\'t', noi, 24.08) - 0.2, { y: 6, d: 0.35 });

      // the whole Dictionary slides in, row by row
      const dc = cue.dict, rows = [...$$('#dict .sf')], frame = [...$('#dict').children].filter(e => !e.classList.contains('sf'));
      tl.from(frame, { x: 60, opacity: 0, duration: 0.5, ease: 'power3.out' }, dc);
      sfx('whoosh', dc, 0.35);
      tl.from(rows, { x: 30, opacity: 0, duration: 0.35, stagger: 0.17, ease: 'power2.out' }, dc + 0.25);
      sfx('patter', dc + 0.3, 0.3);

      // what's missing: no not, and, or, exists
      const nn = at('no', dc + 2, 28.88);
      A.fadeUp(tl, $('#ft1'), nn - 0.15, { y: 8, d: 0.45 });
      [at('not,', nn, 29.12), at('and,', nn, 30.08), at('or,', nn, 31.04), at('exists.', nn, 31.92)].forEach(w => sfx('tick', w, 0.25));
      // just implies and for all: their two rows glow
      const ji = at('implies', nn, 33.44), fa = at('for', ji, 34.32);
      tl.from($('#gimp'), { opacity: 0, scaleX: 0.2, transformOrigin: '0% 50%', duration: 0.35, ease: 'power2.out' }, ji - 0.05);
      tl.from($('#gall'), { opacity: 0, scaleX: 0.2, transformOrigin: '0% 50%', duration: 0.35, ease: 'power2.out' }, fa - 0.05);
      sfx('blip', ji, 0.3);
      const mn = at('minimal', fa, 35.6);
      A.pop(tl, $('#ft2'), mn - 0.1, { from: 0.7 });
      sfx('chime', mn, 0.35);

      // idle: the lit lamp glows, the dark one flickers, the dictionary drifts
      A.pulse(tl, $('#lon circle'), taut + 0.6, dur - taut - 0.8, { to: 0.6 });
      A.bob(tl, $('#lx'), noi + 0.6, dur - noi - 0.8, 2);
      A.bob(tl, [$('#l12'), $('#l15')], 6.8, Math.min(6.5, p - 6.9), 2);
      A.pulse(tl, [$('#gimp'), $('#gall')], fa + 0.5, dur - fa - 0.6, { to: 0.5 });
    },
  };
})(window);
