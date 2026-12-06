/* F36 · Neighbours */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, line } = D;
  const ISL = [['LLM judges &\nhallucination checkers', 'no formal guarantee', 190, 150, 'd', 'L-L-M', 'no'],
    ['other neurosymbolic\nLINC · Logic-LM · SAT-LM · PoT', 'formalize everything, every query', 810, 150, '#ff9f6b', 'Other', 'formalize'],
    ['math autoformalization', 'background already formal', 190, 420, 'v', 'Math', 'starts'],
    ['policy languages (Catala)', 'humans write the logic', 810, 420, 'b', 'languages', 'have']];
  // little waves in the open sea between the islands
  const WAVES = [[470, 90], [540, 140], [455, 205], [560, 470], [470, 515], [640, 525]];
  const wave = (x, y) => `<path d="M${x} ${y} q8 -7 16 0 t16 0" fill="none" stroke="#5fd3e0" stroke-width="2" stroke-linecap="round" opacity=".45"/>`;

  G.SCENES.F36 = {
    title: 'Neighbours',
    defaults: { duration: 28.88, cues: { diff: 3.12, boat: 21.84 } },
    svg: () =>
      `<g id="waves">${WAVES.map(([x, y], i) => `<g class="wv" id="w${i}">${wave(x, y)}</g>`).join('')}</g>` +
      ISL.map(([n, d, x, y, c], i) => `<g class="isl" id="i${i}"><ellipse cx="${x}" cy="${y}" rx="170" ry="80" fill="${D.col(c)}" fill-opacity=".1" stroke="${D.col(c)}" stroke-width="2"/>` +
        `${t(x, y - 12, n, { a: 'middle', s: 15, c, w: 800 })}<g class="df">${t(x, y + 40, d, { a: 'middle', s: 13, c: 'i' })}</g></g>`).join('') +
      `<g id="boat"><g id="rock"><g id="flag"><g id="flap"><polygon points="500,228 558,244 500,260" fill="#5fd99a"/>${t(506, 248, 'ARc', { s: 11, c: '#16181d', w: 800 })}</g></g>` +
        `${line(500, 300, 500, 228, 'i', { sw: 2 })}<path d="M440 300 Q500 340 560 300 L545 320 Q500 345 455 320 Z" fill="#5fd99a" fill-opacity=".5" stroke="#5fd99a" stroke-width="2"/></g></g>` +
      `<g id="fb">${box(372, 360, 256, 84, 'g', { fo: 0.15 })}<g class="h">${t(500, 388, 'ARc\'s flag', { a: 'middle', s: 14, c: 'g', w: 800 })}</g>` +
        `<g class="l1">${t(500, 410, 'formalize once · vet it', { a: 'middle', s: 13, c: 'i' })}</g><g class="l2">${t(500, 430, 'cross-check translations by proof', { a: 'middle', s: 13, c: 'i' })}</g></g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 28.88;
      // the sea moves the whole time
      $$('.wv').forEach((w, i) => {
        A.fadeIn(tl, w, 0.2 + i * 0.1, 0.6);
        tl.to(w, { x: i % 2 ? 10 : -10, duration: 1.6 + (i % 3) * 0.3, yoyo: true, repeat: Math.floor((dur - 1.5) / (1.6 + (i % 3) * 0.3)) - 1, ease: 'sine.inOut' }, 0.6 + i * 0.1);
      });
      // four islands rise out of the sea
      ISL.forEach((_, i) => {
        tl.from($(`#i${i}`), { opacity: 0, scale: 0.6, y: 20, transformOrigin: '50% 50%', duration: 0.7, ease: 'back.out(1.6)' }, 0.3 + i * 0.35);
      });
      sfx('shimmer', 0.3, 0.4);

      // each island's one-line difference, on its sentence
      let prev = cue.diff;
      ISL.forEach(([, , , , , w0, w1], i) => {
        const t0 = at(w0, prev, [3.12, 7.8, 12.24, 17.52][i]), t1 = at(w1, t0, t0 + 2);
        tl.to($(`#i${i} ellipse`), { attr: { 'fill-opacity': 0.28, 'stroke-width': 3.5 }, duration: 0.3, yoyo: true, repeat: 1 }, t0);
        tl.to($(`#i${i}`), { y: -6, duration: 0.25, yoyo: true, repeat: 1, ease: 'power1.out' }, t0);
        sfx('pop', t0, 0.35);
        tl.from($(`#i${i} .df`), { opacity: 0, y: 8, duration: 0.4, ease: 'power2.out' }, t1 - 0.2);
        A.type(tl, $(`#i${i} .df text`), t1 - 0.1, { cps: 30 });
        prev = t0 + 0.5;
      });

      // ARc's boat sails in from the left and docks; its flag goes up
      const b = cue.boat;
      tl.from($('#boat'), { x: -560, duration: 1.6, ease: 'power2.out' }, b - 0.6);
      tl.from($('#rock'), { rotation: -6, svgOrigin: '500 320', duration: 1.6, ease: 'elastic.out(1, 0.4)' }, b + 0.8);
      sfx('whoosh', b - 0.6, 0.45);
      tl.from($('#flag'), { y: 58, scaleY: 0.2, svgOrigin: '500 300', opacity: 0, duration: 0.6, ease: 'back.out(2)' }, b + 1.1);
      sfx('ding', b + 1.6, 0.45);
      // rocking at the dock until the end
      tl.to($('#rock'), { rotation: 2.5, svgOrigin: '500 320', duration: 1.1, yoyo: true, repeat: Math.floor((dur - b - 2.6) / 1.1) - 1, ease: 'sine.inOut' }, b + 2.4);
      tl.to($('#flap'), { skewY: -6, svgOrigin: '500 244', duration: 0.5, yoyo: true, repeat: Math.floor((dur - b - 2) / 0.5) - 1, ease: 'sine.inOut' }, b + 1.8);

      // the flag's words
      const f = at('formalizes', b, 22.08);
      tl.from($('#fb'), { y: 24, opacity: 0, duration: 0.45, ease: 'back.out(1.8)' }, f + 0.4);
      A.type(tl, $('#fb .h text'), f + 0.5, { d: 0.5 });
      A.type(tl, $('#fb .l1 text'), at('once', f, 23.44) - 0.3, { d: 1.4 });
      A.type(tl, $('#fb .l2 text'), at('cross-checks', f, 25.6), { d: 2.2 });
      sfx('type', at('cross-checks', f, 25.6), 0.3);
      tl.to($$('#fb rect'), { attr: { 'stroke-width': 4 }, duration: 0.25, yoyo: true, repeat: 1 }, at('proof', f, 28.44) - 0.1);
    },
  };
})(window);
