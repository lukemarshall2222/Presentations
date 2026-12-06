/* F25 · Feedback you can act on */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box } = D;
  const CARDS = [['the rules used', 'Valid · Invalid · Impossible', 'g'], ['scenarios', 'Satisfiable', 'a'], ['two readings +\nwhat separates them', 'Translation Ambiguous', 'v'],
    ['untranslatable text', 'No Translations', 'd'], ['always-true / false\npremises', 'logic warnings', 'r']];
  const CX = i => 110 + i * 195, CY = 240;

  G.SCENES.F25 = {
    title: 'Feedback you can act on',
    defaults: { duration: 15.28, cues: { caption: 12.08 } },
    svg: () =>
      D.railG('rail', G.RAIL.av) +
      CARDS.map(([h, s, c], i) => `<g transform="translate(${CX(i)} ${CY})"><g class="deal" id="cd${i}"><g class="lift"><g transform="rotate(${(i - 2) * 4})">` +
        box(-90, -80, 180, 160, c, { fo: 0.1 }) + t(0, -30, h, { a: 'middle', s: 15, c: 'i', w: 700 }) + `<g class="sub">${t(0, 56, s, { a: 'middle', s: 11.5, c, w: 700 })}</g>` +
        '</g></g></g></g>').join('') +
      `<g id="cap">${t(500, 440, 'Every verdict comes with evidence.', { a: 'middle', s: 24, w: 700 })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const rail = $('#rail');
      A.fadeIn(tl, rail, 0, 0.4);
      A.light(tl, rail, 5, 0.3);

      // the five cards are dealt into a fan
      CARDS.forEach((_, i) => {
        tl.from($(`#cd${i}`), { x: 500 - CX(i), y: 360, rotation: (2 - i) * 14, scale: 0.6, opacity: 0, svgOrigin: '0 0', duration: 0.6, ease: 'power3.out' }, 0.3 + i * 0.12);
      });
      sfx('flip', 0.3, 0.45);
      sfx('flip', 0.65, 0.35);

      // each card lifts as its kind of evidence is named
      const lift = (i, s, hold = 1.6) => {
        const l = $(`#cd${i} .lift`), r = $(`#cd${i} rect`);
        tl.to(l, { y: -18, scale: 1.03, svgOrigin: '0 0', duration: 0.3, ease: 'back.out(2)' }, s);
        tl.to(r, { attr: { 'fill-opacity': 0.26, 'stroke-width': 3.5 }, duration: 0.3 }, s);
        tl.to(l, { y: 0, scale: 1, svgOrigin: '0 0', duration: 0.4, ease: 'power2.inOut' }, s + hold);
        tl.to(r, { attr: { 'fill-opacity': 0.1, 'stroke-width': 2 }, duration: 0.4 }, s + hold);
        sfx('blip', s, 0.35);
      };
      const ru = at('rules', 1.5, 2.64), sc = at('scenarios', ru, 6.4), rd = at('readings', sc, 8.0), wd = at('words', rd, 10.04);
      lift(0, ru - 0.1, Math.min(3.2, sc - ru - 0.6));
      tl.to($('#cd0 .sub'), { scale: 1.15, transformOrigin: '50% 50%', duration: 0.2, yoyo: true, repeat: 1 }, at('re-check', ru, 5.16));
      lift(1, sc - 0.1, Math.min(1.4, rd - sc - 0.4));
      lift(2, rd - 0.15, Math.min(1.6, wd - rd - 0.4));
      lift(3, wd - 0.1, 1.0);
      lift(4, wd + 1.3, 0.9);

      // caption
      const cp = cue.caption;
      A.fadeUp(tl, $('#cap'), cp, { y: 12 });
      sfx('shimmer', cp, 0.35);
      const mu = at('useful', cp, cp + 2.2);
      tl.to($('#cap'), { scale: 1.06, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1 }, mu);

      // idle: the fan breathes
      CARDS.forEach((_, i) => A.bob(tl, $(`#cd${i}`), 1.6 + i * 0.25, 12.2 - i * 0.25, 2.5));
    },
  };
})(window);
