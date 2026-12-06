/* F33 · The proof object */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.TFM, { t, box, term, mach } = D;
  const PS = 24, PW = 0.6 * PS, PX0 = 500 - [...O.PRF].length * PW / 2;
  // a parchment glow over glyphs a..b of the proof object
  const hl = (id, a, b) => `<rect id="${id}" class="ph" x="${PX0 + a * PW - 4}" y="${128 - PS * 0.92}" width="${(b - a + 1) * PW + 8}" height="${PS * 1.25}" rx="6" fill="${D.col('m')}" fill-opacity=".16" stroke="${D.col('m')}" stroke-width="1.5"/>`;
  const CH = [['λz', '(⇒-intro)', 0, 1], ['λu', '(∀-intro)', 30, 31], ['z u', '(∀-elim)', 38, 40], ['z u u', '(∀-elim)', 38, 42]];

  G.SCENES.F33 = {
    title: 'The proof object',
    defaults: { duration: 28.08, cues: { codes: 7.36, check: 12.64, conv: 19.68 } },
    svg: () =>
      CH.map(([, , a, b], i) => hl('h' + i, a, b)).join('') +
      `<rect id="pg" x="${PX0 - 12}" y="96" width="${[...O.PRF].length * PW + 24}" height="44" rx="10" fill="${D.col('g')}" fill-opacity=".07" stroke="${D.col('g')}" stroke-width="1.6"/>` +
      `<g id="ctx">${term(500, 50, 'S : ∗, Q : S → S → ∗ ⊢', { s: 16, a: 'middle', wires: false })}</g>` +
      `<g id="prf">${term(500, 128, O.PRF, { s: PS, a: 'middle' })}</g>` +
      `<g id="ty">${term(500, 194, ': ' + O.GOAL, { s: 20, a: 'middle', wires: false })}</g>` +
      CH.map(([a, b], i) => {
        const x = 160 + i * 228;
        return `<g id="c${i}">${box(x - 95, 220, 190, 60, 'k', { fo: 0.05 })}${term(x, 245, a, { s: 17, a: 'middle', wires: false })}${t(x, 268, b, { a: 'middle', s: 13, c: 'm', w: 700 })}</g>`;
      }).join('') +
      `<g id="cc">${t(500, 310, 'the term codes every step of the proof', { a: 'middle', s: 14, c: 'd' })}</g>` +
      `<g id="mach">${mach(500, 395, { c: 'g', l: 'type checker', k: 0.8 })}</g>` +
      `<g id="ok">${O.yes(560, 375, 26)}</g>` +
      `<g id="k1">${t(700, 395, 'checking the proof', { s: 15, c: 'g' })}</g>` +
      `<g id="k2">${t(700, 415, '= checking the type', { s: 15, c: 'g' })}</g>` +
      `<text id="ft" x="500" y="520" font-size="14" fill="${D.col('f')}" text-anchor="middle" font-weight="500">computed type =β stated proposition? <tspan id="ft2" fill-opacity="0">(conv) makes it count</tspan></text>` +
      '<g id="fx"></g>',

    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = (n && n.duration) || 28.08;
      const gl = [...$$('#prf .gl')], seg = (a, b) => gl.filter(g => +g.dataset.i >= a && +g.dataset.i <= b);

      // the context, then the proof object typed in as it is read: λz …, λu …, z u u
      A.fadeIn(tl, $('#ctx'), 0.1, 0.5);
      const lz = at('lambda', 0, 1.44), lu = at('lambda', lz + 0.3, 2.56), z = at('z', lu, 3.76), u1 = at('u', z, 4.16), u2 = at('u.', u1, 4.48);
      tl.from(seg(0, 29), { opacity: 0, duration: 0.01, stagger: 0.05 }, lz - 0.1);
      tl.from(seg(30, 37), { opacity: 0, duration: 0.01, stagger: 0.07 }, lu);
      tl.from(seg(38, 38), { opacity: 0, duration: 0.01 }, z);
      tl.from(seg(40, 40), { opacity: 0, duration: 0.01 }, u1);
      tl.from(seg(42, 42), { opacity: 0, duration: 0.01 }, u2);
      sfx('type', lz, 0.3); sfx('type', z, 0.25);
      A.wires(tl, $('#prf'), u2 + 0.2, { stagger: 0.15 });
      sfx('shimmer', u2 + 0.25, 0.3);
      // its type underneath; "this little term is the proof"
      A.fadeUp(tl, $('#ty'), at('This', u2, 5.36) - 0.1, { y: 8, d: 0.5 });
      const pf = at('proof.', u2, 6.56);
      tl.from($('#pg'), { opacity: 0, scale: 0.95, transformOrigin: '50% 50%', duration: 0.35, ease: 'power2.out' }, pf - 0.1);
      sfx('chime', pf, 0.35);
      tl.to($('#pg'), { opacity: 0.35, duration: 0.5 }, pf + 0.8);

      // it codes every step: each part of the term lights with its chip
      const cd = cue.codes, T = [cd, cd + 0.65, cd + 1.3, cd + 1.95];
      CH.forEach((c, i) => {
        A.pop(tl, $('#c' + i), T[i], { from: 0.6, d: 0.4 });
        tl.from($('#h' + i), { opacity: 0, duration: 0.25 }, T[i]);
        if (i < 3) tl.to($('#h' + i), { opacity: 0, duration: 0.25 }, T[i + 1]);
        sfx('pop', T[i] + 0.05, 0.3);
      });
      const rb = at('rebuild', cd, 10.6);
      A.fadeUp(tl, $('#cc'), rb - 0.3, { y: 6, d: 0.4 });
      tl.to($('#h3'), { opacity: 0, duration: 0.4 }, rb + 0.6);
      // a quick sweep: all four chips flash as the derivation is "rebuilt"
      tl.to(CH.map((_, i) => $(`#c${i} rect`)), { attr: { stroke: D.col('m') }, duration: 0.2, yoyo: true, repeat: 1, stagger: 0.12 }, at('derivation.', rb, 11.44) - 0.1);

      // the type checker
      const ck = cue.check;
      A.pop(tl, $('#mach'), ck, { from: 0.4 });
      sfx('door', ck, 0.3);
      A.fadeUp(tl, $('#k1'), at('checking', ck, 12.8) - 0.1, { y: 6, d: 0.4 });
      A.fadeUp(tl, $('#k2'), at('checking', ck + 0.5, 14.08) - 0.1, { y: 6, d: 0.4 });
      // hand it over: a green copy of the term drops into the machine; its eye reads it
      const hd = at('Hand', ck, 15.52);
      A.fly(tl, $('#fx'), 'λz. λu. z u u', 230, 400, 470, 392, hd, { s: 20, c: D.col('g'), d: 0.7, lift: 40 });
      sfx('whoosh', hd, 0.3);
      const pupil = $$('#mach circle')[1];
      tl.to(pupil, { attr: { cx: -6 }, duration: 0.35, ease: 'sine.inOut' }, hd + 0.75);
      tl.to(pupil, { attr: { cx: 7 }, duration: 0.5, ease: 'sine.inOut' }, hd + 1.15);
      tl.to(pupil, { attr: { cx: 4 }, duration: 0.3, ease: 'sine.inOut' }, hd + 1.7);
      const ok = at('checks', hd, 17.92);
      A.pop(tl, $('#ok'), ok - 0.1);
      sfx('ding', ok, 0.45);
      tl.to($('#mach g rect'), { attr: { 'fill-opacity': 0.4 }, duration: 0.25, yoyo: true, repeat: 1 }, ok);

      // one subtlety: the computed type may differ from the stated one only by computing; (conv)
      const cv = cue.conv;
      tl.from($('#ft'), { opacity: 0, y: 8, duration: 0.45, ease: 'power2.out' }, cv);
      sfx('blip', cv, 0.25);
      const df = at('differ', cv, 22.4);
      tl.to($('#ty'), { x: 4, duration: 0.06, yoyo: true, repeat: 5, ease: 'none' }, df).set($('#ty'), { x: 0 }, df + 0.4);
      const co = at('Conversion', cv, 26.08);
      tl.to($('#ft2'), { attr: { 'fill-opacity': 1 }, duration: 0.4 }, co - 0.1);
      tl.to($('#ft'), { scale: 1.08, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1 }, at('same.', co, 27.52) - 0.2);
      sfx('chime', co, 0.35);

      // idle: the term breathes, the machine bobs, the green frame glows
      A.bob(tl, $('#mach'), ok + 0.6, dur - ok - 0.8, 2);
      A.pulse(tl, $('#pg'), pf + 1.4, Math.min(5.6, ck - pf - 1.5), { to: 0.15 });
      A.bob(tl, [$('#ctx'), $('#prf'), $('#pg')], cv + 0.5, dur - cv - 0.7, 1.5);
    },
  };
})(window);
