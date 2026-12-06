/* F09 · Throw away the numbers */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, gear } = D;
  const PILE = [['x² + 1', 200, 120, -8], ['sin(π)', 420, 90, 5], ['+', 600, 140, 0], ['3', 760, 100, -4], ['√7', 300, 210, 6], ['×', 520, 220, -10], ['10', 700, 230, 3], ['cos', 850, 200, -6]];
  const REST = [['x² + 1', 200, 520, 28], ['sin(π)', 430, 540, -20], ['3', 760, 530, 40], ['√7', 620, 548, 12]];
  const PX = 160, PY = 230, GX = PX + 610, GY = PY + 55;
  const CARDS = [['abstraction', 'λx. M', 'b'], ['application', 'M N', 'a'], ['variable', 'x', 'd']];

  G.SCENES.F09 = {
    title: 'Throw away the numbers',
    defaults: { duration: 13.84, cues: { fall: 5.04, remain: 8.96 } },
    svg: () =>
      `<g id="rest" opacity=".18">${REST.map(([s, x, y, r]) => t(x, y, s, { a: 'middle', s: 34, c: 'p', m: 1, r })).join('')}</g>` +
      PILE.map(([s, x, y, r], i) => `<g class="it" id="it${i}">${t(x, y, s, { a: 'middle', s: 38, c: 'p', m: 1, r, w: 600 })}</g>`).join('') +
      // the pieces motif (D.pieces), one group per card
      CARDS.map(([name, ex, c], i) => `<g class="pc" id="pc${i}">` + box(PX + i * 180, PY, 160, 110, c, { fo: 0.12 }) +
        t(PX + 80 + i * 180, PY + 30, name, { a: 'middle', s: 15, c, w: 700 }) +
        t(PX + 80 + i * 180, PY + 78, ex, { a: 'middle', s: 30, c: c === 'd' ? 'i' : c, w: 700, m: 1 }) + '</g>').join('') +
      `<g id="gearB"><g id="gear">${gear(GX, GY, 48, 'g', 'β')}</g>${t(GX, PY + 136, 'computing', { a: 'middle', s: 14, c: 'g', w: 700 })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 13.84;
      // a pile of familiar maths
      PILE.forEach((p, i) => A.pop(tl, $(`#it${i}`), 0.15 + i * 0.16, { from: 0.4, d: 0.45 }));
      sfx('patter', 0.2, 0.35);
      $$('.it').forEach((el, i) => tl.to(el, { y: i % 2 ? -4 : 4, duration: 1.3, ease: 'sine.inOut', yoyo: true, repeat: 1 }, 1.6 + i * 0.1));
      // "throws away numbers": the numbers twitch
      const nm = at('numbers,', 3, 4.32);
      [3, 4, 6].forEach(i => A.shake(tl, $(`#it${i}`), nm - 0.1, 4));

      // it greys out and falls off the bottom edge
      const f = cue.fall;
      tl.to($$('.it text'), { attr: { fill: '#5a5f68' }, duration: 0.5 }, f);
      const order = [2, 5, 0, 3, 7, 1, 6, 4];
      order.forEach((k, j) => {
        const [, x, y] = PILE[k];
        tl.to($(`#it${k}`), { y: 640 - y, rotation: (k % 2 ? 1 : -1) * (25 + k * 6), svgOrigin: `${x} ${y}`, opacity: 0.3, duration: 1.1, ease: 'power2.in' }, f + 0.2 + j * 0.28);
      });
      sfx('whoosh', f + 0.3, 0.4);
      sfx('patter', f + 1.4, 0.4);
      // what's left at the bottom: a faint sediment
      tl.from($('#rest'), { opacity: 0, y: -30, duration: 0.8, ease: 'power2.out' }, f + 1.4);

      // what remains: the pieces rise from below
      const r = cue.remain;
      $$('.pc').forEach((c, i) => tl.from(c, { y: 260, opacity: 0, duration: 0.8, ease: 'back.out(1.3)' }, r + i * 0.2));
      sfx('whoosh', r, 0.35);
      const glow = (sel, time) => tl.to($$(sel), { attr: { 'fill-opacity': 0.32 }, duration: 0.3, yoyo: true, repeat: 1 }, time);
      glow('#pc2 rect', at('variables,', r, 10));
      const bw = at('two', r, 11.28);
      glow('#pc0 rect', bw);
      glow('#pc1 rect', bw + 0.3);
      const rl = at('one', bw, 12.88);
      A.pop(tl, $('#gearB'), rl - 0.3, { d: 0.6 });
      sfx('pop', rl - 0.2, 0.45);
      A.spin(tl, $('#gear polygon'), rl + 0.2, GX, GY, { deg: 240, d: dur + 1.2 - rl - 0.2, ease: 'power1.out' });
      tl.to({}, { duration: 0.01 }, dur + 1.2);
    },
  };
})(window);
