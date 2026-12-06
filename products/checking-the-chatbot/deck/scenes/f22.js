/* F22 · The verdict ladder */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, line, arr, verdict, VERDICT } = D;
  const TR = [['TOO COMPLEX', 'text or translation exceeds limits', 'complex'], ['TRANSLATION AMBIGUOUS', 'confidence below threshold', 'ambiguous'], ['NO TRANSLATIONS', 'the policy\'s words can\'t express it', 'no']];
  const LG = [['IMPOSSIBLE', 'M ⊨ ¬P', 'premises contradict the policy', 'do', 'impossible'], ['INVALID', 'M ∧ P ⊨ ¬C', 'policy forces the opposite', 'does', 'invalid'],
    ['VALID', 'M ∧ P ⊨ C', 'policy forces the conclusion', 'does', 'valid'], ['SATISFIABLE', 'neither', 'consistent, not implied', 'neither', 'satisfiable']];
  const ROWY = [90, 152, 214, 290, 352, 414, 476];

  G.SCENES.F22 = {
    title: 'The verdict ladder',
    defaults: { duration: 27.52, cues: { logic: 11.04, order: 25.2 } },
    svg: () =>
      D.railG('rail', G.RAIL.av) +
      ROWY.map((y, i) => `<rect class="slot" id="sl${i}" x="110" y="${y - 23}" width="850" height="46" rx="10" fill="#20242c" fill-opacity=".45" stroke="#343a46" stroke-width="1.5"/>`).join('') +
      `<rect id="sweep" x="110" y="${ROWY[0] - 23}" width="850" height="46" rx="10" fill="#ebe7e0" fill-opacity=".07" stroke="#ebe7e0" stroke-width="2.5" opacity="0"/>` +
      TR.map(([n, c], i) => `<g class="rung" id="r${i}">${verdict(240, ROWY[i], n, { s: 14, r: 0 })}</g><g class="cond" id="c${i}">${t(440, ROWY[i] + 5, c, { s: 15, c: 'd' })}</g>`).join('') +
      `<g id="div">${line(80, 258, 960, 258, 'k', { dash: 1 })}</g><g id="divl">${t(960, 250, 'translation ↑   logic ↓', { a: 'end', s: 12, c: 'd' })}</g>` +
      LG.map(([n, f, c], i) => `<g class="rung" id="r${i + 3}">${verdict(240, ROWY[i + 3], n, { s: 14, r: 0 })}</g>` +
        `<g class="frm" id="f${i + 3}">${t(440, ROWY[i + 3] + 5, f, { s: 16, m: 1, c: VERDICT[n], w: 700 })}</g><g class="cond" id="c${i + 3}">${t(620, ROWY[i + 3] + 5, c, { s: 15, c: 'd' })}</g>`).join('') +
      `<g id="ord">${arr(60, 80, 60, 480, 'i', { sw: 3 })}</g><g id="ordl">${t(44, 280, 'first that applies wins', { a: 'middle', s: 13, c: 'i', r: -90, w: 700 })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const rail = $('#rail');
      A.fadeIn(tl, rail, 0, 0.4);
      A.light(tl, rail, 4, 0.3);

      // seven empty rungs
      const sv = at('seven', 0.5, 1.68);
      tl.from($$('.slot'), { scaleX: 0.2, opacity: 0, svgOrigin: '535 280', duration: 0.4, stagger: 0.08, ease: 'back.out(1.6)' }, sv);
      sfx('pop', sv, 0.4);
      // "checked in order": a light runs down them
      const od = at('order', sv, 3.96);
      tl.to($$('.slot'), { attr: { 'fill-opacity': 0.9 }, duration: 0.15, yoyo: true, repeat: 1, stagger: 0.09 }, od - 0.2);

      const land = (i, s, nm) => {
        tl.from($(`#r${i}`), { y: -34, opacity: 0, duration: 0.5, ease: 'bounce.out' }, s - 0.15);
        tl.to($(`#sl${i}`), { attr: { stroke: D.col(VERDICT[nm]), 'stroke-opacity': 0.55 }, duration: 0.3 }, s + 0.2);
        sfx('stamp', s + 0.05, 0.45);
      };

      // translation problems
      let prev = 6;
      TR.forEach(([n, , w], i) => {
        const s = at(w, prev, [7.36, 8.44, 9.2][i]);
        land(i, s, n);
        A.fadeUp(tl, $(`#c${i}`), s + 0.25, { y: 6, d: 0.4 });
        prev = s + 0.3;
      });

      // then logic
      const lg = cue.logic;
      tl.from($('#div'), { scaleX: 0, svgOrigin: '80 258', duration: 0.6, ease: 'power2.out' }, lg);
      A.fadeIn(tl, $('#divl'), lg + 0.3, 0.5);
      sfx('whoosh', lg, 0.35);
      prev = lg + 0.5;
      LG.forEach(([n, , , q, w], i) => {
        const r = i + 3, qs = at(q, prev, [12.64, 16.32, 19.6, 22.72][i]);
        // the question: formula types, its meaning fades in
        tl.from($(`#f${r}`), { opacity: 0, duration: 0.1 }, qs);
        A.type(tl, $(`#f${r} text`), qs, { cps: 22 });
        A.fadeUp(tl, $(`#c${r}`), qs + 0.4, { y: 6, d: 0.4 });
        tl.to($(`#sl${r}`), { attr: { 'fill-opacity': 0.9 }, duration: 0.3, yoyo: true, repeat: 1 }, qs);
        sfx('type', qs, 0.25);
        // the answer word: the rung drops in
        const as = at(w, qs + 0.3, [15.2, 18.48, 21.52, 23.68][i]);
        land(r, as, n);
        prev = as + 0.3;
      });

      // first rung that applies wins
      const o = cue.order;
      tl.from($('#ord line'), { drawSVG: 0, duration: 0.9, ease: 'power1.inOut' }, o);
      tl.from($('#ord polygon'), { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.25, ease: 'back.out(3)' }, o + 0.8);
      A.fadeIn(tl, $('#ordl'), o + 0.3, 0.5);
      const sw = $('#sweep');
      tl.set(sw, { opacity: 1 }, o + 0.1);
      tl.to(sw, { attr: { y: ROWY[6] - 23 }, duration: 1.2, ease: 'power1.inOut' }, o + 0.1);
      const wn = at('wins', o, o + 1.6);
      tl.to(sw, { attr: { 'fill-opacity': 0.2 }, duration: 0.2, yoyo: true, repeat: 1 }, Math.max(wn, o + 1.35));
      tl.to($('#r6'), { scale: 1.12, transformOrigin: '50% 50%', duration: 0.2, yoyo: true, repeat: 1 }, Math.max(wn, o + 1.35));
      sfx('ding', Math.max(wn, o + 1.35), 0.4);

      // idle: rungs breathe once they're in
      $$('.rung').forEach((r, i) => {
        const st = [7.8, 8.9, 9.7, 15.7, 19, 22, 24.2][i] + 0.5, n = Math.floor((27.2 - st) / 1.1);
        tl.to(r, { x: 2, duration: 1.1, yoyo: true, repeat: Math.max(1, n % 2 ? n : n - 1), ease: 'sine.inOut' }, st);
      });
    },
  };
})(window);
