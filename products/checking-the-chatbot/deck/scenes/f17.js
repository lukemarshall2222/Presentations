/* F17 · Vetting: tests */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, pill } = D;
  const HAND = [['senior, low season, $40 → can enter?', 'VALID', 1], ['child, high season, $10 → can enter?', 'INVALID', 1], ['uses credit → 40% discount?', 'INVALID', 0]];
  const SYM = [['lowSeason ∧ age=70 ∧ credit=0', 'fee = 32.50'], ['lowSeason ∧ credit=15', 'cap = 25%'], ['¬lowSeason ∧ age=30', 'fee = 50.00']];

  G.SCENES.F17 = {
    title: 'Vetting: tests',
    defaults: { duration: 17.2, cues: { sym: 6.48, mismatch: 13.52 } },
    svg: () =>
      D.railG('rail', G.RAIL.pmc, -1) +
      `<g id="hL">${t(260, 90, 'hand-written tests', { a: 'middle', s: 16, w: 800 })}</g>` +
      `<g id="hR">${t(740, 90, 'symbolic tests (solver-generated)', { a: 'middle', s: 16, w: 800, c: 'g' })}</g>` +
      `<rect id="scan" x="34" y="109" width="452" height="62" rx="12" fill="#ebe7e0" opacity="0"/>` +
      HAND.map(([q, v, ok], i) => `<g class="hr" id="hr${i}"><g class="bx">${box(40, 115 + i * 62, 440, 50, ok ? 'k' : 'r', { fo: 0.06 })}</g>` +
        `<g class="q">${t(56, 145 + i * 62, q, { s: 13, c: 'i' })}</g>` +
        `<g class="v">${t(466, 145 + i * 62, (ok ? '✓ ' : '✗ ') + v, { a: 'end', s: 12, c: ok ? 'g' : 'r', w: 800 })}</g></g>`).join('') +
      SYM.map(([q, v], i) => `<g class="sr" id="sr${i}"><g class="bx">${box(520, 115 + i * 62, 440, 50, 'g', { fo: 0.06 })}</g>` +
        `<g class="q">${t(536, 145 + i * 62, q, { s: 12.5, m: 1, c: 'i' })}</g>` +
        `<g class="v">${t(946, 145 + i * 62, v, { a: 'end', s: 12.5, m: 1, c: 'g', w: 700 })}</g></g>`).join('') +
      `<g id="proved">${pill(860, 300, 'proved', 'g', { s: 12, h: 24 })}</g>` +
      `<g id="mL">${t(260, 340, 'mismatch: model or translation', { a: 'middle', s: 14, c: 'r', w: 700 })}</g>` +
      `<g id="mR">${t(740, 340, 'mismatch: the model, for sure', { a: 'middle', s: 14, c: 'g', w: 700 })}</g>` +
      `<g id="vet">${t(500, 420, 'Vet once, offline. Reuse for every answer after.', { a: 'middle', s: 22, w: 700 })}</g>` +
      `<g id="ill">${t(500, 450, 'test cases illustrative', { a: 'middle', s: 11, c: 'd' })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 17.2, rail = $('#rail');
      A.fadeIn(tl, rail, 0, 0.5);
      A.light(tl, rail, 4, 0.4);

      // hand-written tests: questions with the verdict you expect
      A.fadeUp(tl, $('#hL'), at('test', 0, 0.72) - 0.2);
      const wr = at('write', 0, 3.04) - 0.3, hr = $$('.hr');
      hr.forEach((r, i) => {
        tl.from(r.querySelector('.bx'), { scaleX: 0, opacity: 0, transformOrigin: '0% 50%', duration: 0.4, ease: 'power3.out' }, wr + i * 0.4);
        A.type(tl, r.querySelector('.q text'), wr + 0.2 + i * 0.4, { cps: 55 });
      });
      sfx('type', wr + 0.2, 0.35);
      A.fadeIn(tl, $('#ill'), wr + 1.2, 0.5);
      const vd = at('verdict', wr, 4.08) - 0.1;
      hr.forEach((r, i) => {
        A.pop(tl, r.querySelector('.v'), vd + i * 0.2, { from: 0.4 });
        tl.from(r.querySelector('.v text'), { attr: { fill: '#8b919c' }, duration: 0.25 }, at('run', vd, 5.64) + 0.15 + i * 0.3);
      });
      sfx('pop', vd, 0.4);
      // ...and run them: a scan passes over each row
      const run = at('run', vd, 5.64), scan = $('#scan');
      tl.to(scan, { opacity: 0.07, duration: 0.1 }, run);
      tl.to(scan, { y: 124, duration: 0.9, ease: 'none' }, run);
      tl.to(scan, { opacity: 0, duration: 0.2 }, run + 0.9);
      [0, 1].forEach(i => sfx('tick', run + 0.15 + i * 0.3, 0.4));
      const bad = run + 0.75;
      tl.from($('#hr2 .bx rect'), { attr: { stroke: '#343a46', fill: '#343a46' }, duration: 0.2 }, bad);
      A.shake(tl, $('#hr2'), bad + 0.05, 5);
      sfx('zap', bad, 0.45);

      // symbolic tests: the solver writes them itself
      const sy = cue.sym;
      A.fadeUp(tl, $('#hR'), at('solver', sy, 7.28) - 0.2);
      const st = at('write', sy, 8.8) - 0.2, sr = $$('.sr');
      sr.forEach((r, i) => {
        tl.from(r, { x: 40, opacity: 0, duration: 0.45, ease: 'power3.out' }, st + i * 0.35);
        A.type(tl, r.querySelector('.q text'), st + 0.15 + i * 0.35, { cps: 60 });
      });
      sfx('whoosh', st, 0.35);
      sfx('type', st + 0.15, 0.3);
      const vds = at('verdicts', st, 11.28);
      sr.forEach((r, i) => A.pop(tl, r.querySelector('.v'), vds + i * 0.15, { from: 0.4 }));
      sfx('pop', vds, 0.4);
      const pr = at('provably', vds, 12.24);
      tl.from($('#proved'), { scale: 2.3, opacity: 0, transformOrigin: '50% 50%', duration: 0.3, ease: 'power3.in' }, pr - 0.1);
      sfx('stamp', pr + 0.2, 0.55);
      tl.to($$('.sr .bx rect'), { attr: { 'fill-opacity': 0.2 }, duration: 0.25, yoyo: true, repeat: 1, stagger: 0.1 }, pr + 0.3);

      // a mismatch: whose fault?
      const mm = cue.mismatch;
      A.fadeUp(tl, $('#mL'), at('looks', mm, 14.32) - 0.2, { y: 6 });
      tl.to($('#hr2 .bx rect'), { attr: { 'fill-opacity': 0.22 }, duration: 0.25, yoyo: true, repeat: 1 }, at('looks', mm, 14.32));
      const md = at('model', mm, 15.76);
      A.fadeUp(tl, $('#mR'), md - 0.3, { y: 6 });
      sfx('ding', md, 0.45);
      A.fadeUp(tl, $('#vet'), md + 0.5, { y: 10 });
      // the closing line is not narrated: hold the frame ~2 s so it can be read
      tl.to($('#vet'), { scale: 1.03, transformOrigin: '50% 50%', duration: 0.6, yoyo: true, repeat: 1, ease: 'sine.inOut' }, dur + 0.4);
      tl.to({}, { duration: 0.01 }, dur + 2.2);

      // idle motion
      A.bob(tl, $('#proved'), pr + 0.6, dur - pr - 0.8, 2);
      A.bob(tl, $('#hL'), 1.5, 5, 1.5);
      A.bob(tl, $('#hR'), sy + 1.5, 4, 1.5);
    },
  };
})(window);
