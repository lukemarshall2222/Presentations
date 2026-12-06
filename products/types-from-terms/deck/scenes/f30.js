/* F30 · The theorem */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, logic, line } = D;
  const TH = '∀x∈S ∀y∈S Q(x, y) ⇒ ∀u∈S Q(u, u)', TS = 24, TX0 = 500 - [...TH].length * TS * 0.6 / 2;
  const tx = i => TX0 + i * TS * 0.6;   // left edge of glyph i of the theorem
  const hl = (id, a, b) => `<rect id="${id}" x="${tx(a) - 5}" y="49" width="${tx(b) - tx(a) + 10}" height="31" rx="6" fill="${D.col('m')}" fill-opacity=".13" stroke="${D.col('m')}" stroke-width="1.5"/>`;
  // a proof line: number, parchment statement, the rule it uses
  const row = (id, y, n, src, why, ind = 0) =>
    `<g id="${id}"><g class="nn">${t(80, y, n, { s: 13, c: 'd', m: 1, a: 'end' })}</g><g class="st">${logic(100 + ind, y, src, { s: 18 })}</g>` +
    (why ? `<g class="why">${t(940, y, why, { s: 14, c: 'm', a: 'end' })}</g>` : '') + '</g>';
  const flag = (id, x, w, y) => `<rect id="${id}" x="${x}" y="${y}" width="${w}" height="30" rx="3" fill="#2a2618" stroke="${D.col('m')}" stroke-width="1.6"/>`;

  G.SCENES.F30 = {
    title: 'The theorem',
    defaults: { duration: 29.28, cues: { assume: 12, steps: 18.32 } },
    svg: () =>
      hl('hL', 0, 17) + hl('hR', 20, 32) +
      `<g id="th">${logic(500, 70, TH, { s: TS, a: 'middle' })}</g>` +
      `<g id="sq">${t(500, 140, 'S a set,  Q a relation on S', { a: 'middle', s: 13, c: 'd' })}</g>` +
      `<g id="rd">${t(500, 110, '"if Q holds for every pair, it holds for every pair of a thing with itself"', { a: 'middle', s: 15, c: 'd' })}</g>` +
      `<g id="pa">${line(100, 205, 100, 405, 'm', { sw: 2 })}</g><g id="pb">${line(126, 255, 126, 355, 'm', { sw: 2 })}</g>` +
      `<g id="fa">${flag('fra', 96, 282, 174)}${row('ra', 195, '(a)', 'assume ∀x∈S ∀y∈S Q(x, y)', '', 8)}</g>` +
      `<g id="fb">${flag('frb', 122, 130, 224)}${row('rb', 245, '(b)', 'let u ∈ S', '', 34)}</g>` +
      row('r1', 295, '(1)', '∀y∈S Q(u, y)', '(∀-elim) on (a), (b)', 40) + row('r2', 345, '(2)', 'Q(u, u)', '(∀-elim) on (1), (b)', 40) +
      row('r3', 395, '(3)', '∀u∈S Q(u, u)', '(∀-intro) on (2)', 14) + row('r4', 445, '(4)', TH, '(⇒-intro) on (3)', 0),

    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = (n && n.duration) || 29.28;

      // the theorem, in parchment
      A.pop(tl, $('#th'), 0.15, { from: 0.85 });
      sfx('pop', 0.2, 0.35);
      A.fadeIn(tl, $('#sq'), at('Let', 0, 2.08) - 0.1, 0.4);
      const S = at('S', 0, 2.48), Q = at('Q', S, 4.0);
      tl.to($('#sq text'), { attr: { fill: D.col('m') }, duration: 0.2, yoyo: true, repeat: 1 }, S);
      tl.to($('#sq text'), { attr: { fill: D.col('m') }, duration: 0.2, yoyo: true, repeat: 1 }, Q);
      // "if Q holds for every pair …" lights the left side, "… for every pair u, u" the right
      const iff = at('If', Q, 6.08), thn = at('then', iff, 9.04);
      tl.from($('#hL'), { opacity: 0, scaleX: 0.2, transformOrigin: '0% 50%', duration: 0.45, ease: 'power2.out' }, iff - 0.05);
      tl.to($('#hL'), { opacity: 0.25, duration: 0.4 }, thn);
      tl.from($('#hR'), { opacity: 0, scaleX: 0.2, transformOrigin: '0% 50%', duration: 0.45, ease: 'power2.out' }, thn - 0.05);
      A.fadeUp(tl, $('#rd'), iff + 0.3, { y: 6, d: 0.5 });
      sfx('blip', iff, 0.25); sfx('blip', thn, 0.25);

      // natural deduction, in flags: (a) rises and its pole grows
      const as = cue.assume;
      tl.to([$('#hL'), $('#hR')], { opacity: 0, duration: 0.4 }, as);
      tl.from($('#fra'), { y: 24, opacity: 0, duration: 0.45, ease: 'back.out(1.6)' }, as);
      tl.from($('#ra .nn'), { opacity: 0, x: -8, duration: 0.35 }, as + 0.1);
      sfx('flip', as, 0.35);
      tl.from($('#pa line'), { drawSVG: 0, duration: 1.4, ease: 'power1.inOut' }, as + 0.35);
      const asm = at('assume', as, 13.68);
      A.type(tl, $('#ra .st text'), asm, { d: 1.4 });
      tl.to($('#hL'), { opacity: 1, duration: 0.25, yoyo: true, repeat: 1 }, asm);
      // (b) let u ∈ S
      const lt = at('Let', asm, 16.32);
      tl.from($('#frb'), { y: 24, opacity: 0, duration: 0.45, ease: 'back.out(1.6)' }, lt - 0.1);
      tl.from($('#rb .nn'), { opacity: 0, x: -8, duration: 0.35 }, lt);
      sfx('flip', lt - 0.05, 0.35);
      A.type(tl, $('#rb .st text'), lt + 0.1, { d: 0.8 });
      tl.from($('#pb line'), { drawSVG: 0, duration: 0.9, ease: 'power1.inOut' }, lt + 0.3);

      // the steps, line by line as they are spoken
      const lineIn = (id, w, rule, flash) => {
        tl.from($(`#${id} .nn`), { opacity: 0, x: -8, duration: 0.3 }, w);
        tl.from($(`#${id} .st`), { opacity: 0, x: -16, duration: 0.45, ease: 'power2.out' }, w);
        tl.from($(`#${id} .why`), { opacity: 0, x: 14, duration: 0.4, ease: 'power2.out' }, rule);
        sfx('tick', w, 0.3);
        if (flash) tl.to(flash, { attr: { fill: D.col('m') }, fillOpacity: 0.35, duration: 0.25, yoyo: true, repeat: 1 }, rule);
      };
      const st = cue.steps, so = at('So', st, 21.44), th3 = at('That', so, 23.92), an = at('And', th3, 27.2);
      lineIn('r1', st, at('every', st, 20.16), [$('#fra'), $('#frb')]);
      lineIn('r2', so, so + 0.6, [$('#frb')]);
      lineIn('r3', th3, at('arbitrary', th3, 24.48), [$('#frb')]);
      // (3) closes flag (b): its pole flashes
      tl.to($('#pb line'), { attr: { 'stroke-width': 4 }, duration: 0.2, yoyo: true, repeat: 1 }, at('all', th3, 26.16));
      lineIn('r4', an, at('proves', an, 27.84), [$('#fra')]);
      tl.to($('#pa line'), { attr: { 'stroke-width': 4 }, duration: 0.2, yoyo: true, repeat: 1 }, at('implication.', an, 28.32));
      tl.to($('#r4 .st text'), { attr: { fill: D.col('g') }, duration: 0.3, yoyo: true, repeat: 1 }, at('implication.', an, 28.32) - 0.05);
      sfx('chime', at('implication.', an, 28.32), 0.35);

      // idle: the theorem breathes, the open flags drift
      A.bob(tl, $('#th'), 1.0, Math.min(10.8, as - 1.1), 2);
      A.pulse(tl, $('#hR'), thn + 0.6, Math.max(1.6, as - thn - 0.7), { to: 0.5 });
      A.bob(tl, [$('#th'), $('#rd'), $('#sq')], st + 0.4, dur - st - 0.6, 2);
    },
  };
})(window);
