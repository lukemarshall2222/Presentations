/* F38 · Types from terms (the last frame) */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.TFM, { t, box, grid, dict, logic } = D;
  // grid cells get step hooks so each can be animated on its own
  const CELL = { tt: 11, ty: 12, yy: 13, yt: 14 };
  const DX = 520, DY = 100, DLH = 34, DW = 440;
  // the recap line, in four pieces that light as they are said
  const RC = ['families of types', ' · output types that depend on inputs', ' · statements are types,', ' proofs are terms'];
  // ¬ ∧ ∨ ∃, placed where logic(500, 360, '¬   ∧   ∨   ∃', { s: 26, a: 'middle' }) puts them, one group each
  const MX = [0, 4, 8, 12].map(i => 500 - (13 * 26 * 0.6) / 2 + (i + 0.5) * 26 * 0.6);

  G.SCENES.F38 = {
    title: 'Types from terms',
    defaults: { duration: 27.52, cues: { recap: 7.64, missing: 18.56, title: 25.4 } },
    svg: () =>
      `<g id="grid">${grid(30, 80, { lit: ['tt', 'yt'], faint: ['ty', 'yy'], cw: 150, ch: 60, cap: { ty: 'polymorphism', yy: 'type constructors' }, f: CELL })}</g>` +
      `<mask id="f38olm" maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="563"><path id="olp" d="M22 50 H432 V230 H22 Z" fill="none" stroke="#fff" stroke-width="16"/></mask>` +
      `<g id="ol" mask="url(#f38olm)">${box(22, 50, 410, 180, 'c', { fo: 0, dash: 1 })}</g>` +
      `<g id="rules">${O.rrow(720, 40, O.RULES, 13, 8, { pi: 1 })}</g>` +
      `<g id="dh">${[0, 1].map(i => `<rect x="${DX + 6}" y="${DY + 40 + i * DLH + 2}" width="${DW - 12}" height="${DLH - 4}" rx="6" fill="${D.col('t')}" fill-opacity=".16" opacity="0"/>`).join('')}</g>` +
      `<g id="dict">${dict(DX, DY, [[...O.DICT[5], { f: 21 }], [...O.DICT[6], { f: 22 }]], { s: 15, lh: DLH, w1: 200, w2: 240 })}</g>` +
      `<text id="recap" x="500" y="300" font-size="14" fill="#ebe7e0" text-anchor="middle" font-weight="500">` +
        RC.map((p, i) => `<tspan id="rc${i}" fill="#ebe7e0" fill-opacity="0">${D.e(p)}</tspan>`).join('') + '</text>' +
      `<g id="miss">${MX.map((x, i) => `<g id="m${i}">${logic(+x.toFixed(1), 360, '¬∧∨∃'[i], { s: 26, a: 'middle', c: 'r' })}</g>`).join('')}</g>` +
      `<g id="mc">${t(500, 390, 'not in λP: getting them takes more, by combining the extensions', { a: 'middle', s: 14, c: 'r' })}</g>` +
      `<g id="ti">${t(500, 455, 'Types From Terms', { a: 'middle', s: 46, w: 800 })}</g>` +
      `<g id="st">${t(500, 495, 'types that depend on values, and proofs that are programs', { a: 'middle', s: 18, c: 'd' })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 27.52;
      const cell = k => $(`#grid .sf[data-f="${CELL[k]}"]`), cR = k => cell(k).querySelector('rect');
      const rp = $$('#rules .rp'), pib = $$('#rules .pib'), row = i => $(`#dict .sf[data-f="${21 + i}"]`), hr = $$('#dh rect');
      const flash = (el, tm, to = 0.42) => tl.to(el, { attr: { 'fill-opacity': to }, duration: 0.3, yoyo: true, repeat: 1 }, tm);
      const lit = (id, tm) => tl.to($(id), { attr: { 'fill-opacity': 1 }, duration: 0.45 }, tm);

      // everything returns: the grid, the seven rules, the dictionary
      tl.from($$('#grid > text'), { opacity: 0, duration: 0.4, stagger: 0.05 }, 0.05);
      tl.from(cell('tt'), { opacity: 0, y: 8, duration: 0.45, ease: 'power2.out' }, 0.15);
      tl.from([cell('ty'), cell('yy')], { opacity: 0, duration: 0.6, stagger: 0.1 }, 0.3);
      sfx('flip', 0.1, 0.3);
      // "Let types depend on terms": the types-on-terms cell lights
      const dp = at('depend', 0, 0.72);
      tl.from(cell('yt'), { opacity: 0, y: -10, duration: 0.45, ease: 'back.out(2)' }, dp - 0.15);
      sfx('pop', dp - 0.1, 0.35);
      flash(cR('yt'), at('terms,', dp, 1.36) - 0.1);
      tl.from(rp, { y: -12, opacity: 0, duration: 0.35, stagger: 0.07, ease: 'back.out(2)' }, 0.6);
      sfx('patter', 0.6, 0.3);
      // "families of types": the dictionary arrives
      const fam = at('families', dp, 2.64);
      tl.from($$('#dict > rect, #dict > text, #dict > line'), { opacity: 0, duration: 0.4 }, fam - 0.3);
      [0, 1].forEach(i => tl.from(row(i), { x: -16, opacity: 0, duration: 0.4, ease: 'power2.out' }, fam - 0.1 + i * 0.15));
      sfx('flip', fam - 0.2, 0.3);
      tl.to(cell('yt'), { y: -4, duration: 0.2, yoyo: true, repeat: 1 }, fam);
      // "functions whose output type depends on their input": the Π badges pop onto three rules
      const fn = at('functions', fam, 4.16);
      tl.from(pib, { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.4, stagger: 0.14, ease: 'back.out(3)' }, fn);
      sfx('pop', fn, 0.4);
      flash(cR('yt'), at('depends', fn, 5.96) - 0.1);

      // recap: statements are types, proofs are terms
      const r = cue.recap;
      lit('#rc0', r - 0.05); lit('#rc1', r + 0.35);
      sfx('tick', r, 0.3);
      const stt = at('statements,', r, 8.48), pf = at('proofs.', stt, 10.64);
      lit('#rc2', stt - 0.1); lit('#rc3', pf - 0.45);
      sfx('tick', pf - 0.4, 0.3);
      // "Implies is the arrow, for all is Π": each dictionary row lights; then the Π badges swell
      const im = at('Implies', pf, 11.64), fa = at('for', im, 13.4), pi = at('pi,', fa, 14.36);
      [[0, im], [1, fa]].forEach(([i, tm]) => {
        tl.to(hr[i], { opacity: 1, duration: 0.25, yoyo: true, repeat: 1, repeatDelay: 1.0 }, tm - 0.1);
        tl.to(row(i), { x: 6, duration: 0.2, yoyo: true, repeat: 1, ease: 'power1.out' }, tm - 0.1);
        sfx('tick', tm, 0.3);
      });
      tl.to(pib, { scale: 1.35, transformOrigin: '50% 50%', duration: 0.2, yoyo: true, repeat: 1, stagger: 0.08 }, pi - 0.1);
      // "the rules of logic are application and abstraction": (appl) and (abst) lift
      const ap = at('application', pi, 16.64), ab = at('abstraction.', ap, 17.32);
      [[4, ap], [5, ab]].forEach(([i, tm]) => {
        tl.to(rp[i], { y: -8, duration: 0.22, yoyo: true, repeat: 1, ease: 'power2.out' }, tm - 0.1);
        flash(rp[i].querySelector('rect'), tm - 0.1, 0.45);
      });
      sfx('pop', ap - 0.05, 0.3);

      // missing: ¬ ∧ ∨ ∃ appear faint at the cue, and each flickers red as it is named
      const m = cue.missing, ms = [0, 1, 2, 3].map(i => $(`#m${i}`));
      tl.fromTo(ms, { opacity: 0, y: 10 }, { opacity: 0.25, y: 0, duration: 0.45, stagger: 0.08, ease: 'power2.out', immediateRender: false }, m);
      tl.set(ms, { opacity: 0 }, 0);
      sfx('zap', m + 0.05, 0.3);
      const W = ['not,', 'and,', 'or,', 'exists.'], fb = [19.84, 20.72, 21.6, 22.56];
      let prev = m;
      W.forEach((w, i) => {
        const tm = at(w, prev, fb[i]); prev = tm;
        tl.to(ms[i], { opacity: 1, duration: 0.06, yoyo: true, repeat: 4, ease: 'none' }, tm - 0.05);
        tl.to(ms[i], { scale: 1.25, transformOrigin: '50% 50%', duration: 0.18, yoyo: true, repeat: 1 }, tm - 0.05);
        sfx('blip', tm, 0.35);
      });
      // "To get them, we need more": the caption; the faint cells glow faintly, a dashed outline draws round the grid
      const tg = at('To', prev, 23.48), nd = at('need', tg, 24.24);
      A.fadeUp(tl, $('#mc'), tg - 0.1, { y: 6, d: 0.45 });
      const glow = (k, c, tm) => {
        tl.fromTo(cR(k), { attr: { 'stroke-opacity': 1 } }, { attr: { stroke: D.col(c), fill: D.col(c), 'fill-opacity': 0.05, 'stroke-opacity': 0.5 }, duration: 0.6, immediateRender: false }, tm);
        tl.to(cell(k).querySelector('text'), { attr: { fill: D.col(c) }, opacity: 0.75, duration: 0.6 }, tm);
      };
      glow('ty', 'v', nd - 0.3); glow('yy', 'f', nd - 0.15);
      sfx('shimmer', nd - 0.3, 0.35);
      tl.from($('#olp'), { drawSVG: 0, duration: 1.1, ease: 'power1.inOut' }, nd);
      // "the extensions": the faint cells swell once more
      const ex = at('extensions', nd, 25.84);
      [['ty', ex - 0.1], ['yy', ex + 0.05]].forEach(([k, tm]) => flash(cR(k), tm, 0.2));

      // the title card, then a calm hold on it
      const c3 = cue.title;
      tl.to($$('#rules, #dict, #dh, #recap, #miss, #mc'), { opacity: 0.4, duration: 0.7 }, c3 - 0.1);
      A.fadeUp(tl, $('#ti'), c3, { y: 18, d: 0.8 });
      A.fadeUp(tl, $('#st'), at('combined.', c3, 26.96) - 0.3, { d: 0.8 });
      sfx('chime', c3 + 0.05, 0.45);
      A.pulse(tl, $('#ol rect'), at('combined.', c3, 26.96) + 0.2, 1.65, { to: 0.45 });

      // idle motion
      A.bob(tl, $('#grid'), 2.2, 16.6, 1.5);
      A.bob(tl, $('#dict'), 5.2, 5.6, 1.5);
      A.pulse(tl, $('#recap'), pf + 0.4, 6.4, { to: 0.7 });
      tl.to($('#ti'), { y: -3, duration: 1.4, ease: 'sine.inOut' }, dur);
      tl.to({}, { duration: 0.01 }, dur + 1.44);
    },
  };
})(window);
