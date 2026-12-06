/* F33 · Fixed points in ordinary maths */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, plot } = D;
  // the plot grid of D.plot: x0, y0, w, h, max 5
  const XY = (x, y, w, h) => [v => x + w * v / 5, v => y + h - h * v / 5];
  const [X1, Y1] = XY(90, 110, 330, 330), [X2, Y2] = XY(580, 110, 330, 330);
  const SQ = [[0, 0], [1, 1], [2, 4], [3, 9]], SU = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5]];
  const dot = (cx, cy, c, cls) => `<circle class="${cls}" cx="${cx}" cy="${cy}" r="6" fill="${c}"/>`;

  // idle loops: an odd number of repeats, so a yoyo ends where it started
  const odd = (len, p) => { const n = Math.max(1, Math.floor(len / p)); return (n % 2 ? n : n - 1) * p + 0.01; };

  G.SCENES.F33 = {
    title: 'Fixed points in ordinary maths',
    defaults: { duration: 11.44, cues: { succ: 7.68 } },
    svg: () =>
      `<g id="pl1">${plot(90, 110, 330, 330, [], { title: 'f(n) = n²' })}</g>` +
      `<g id="d1">${SQ.map(([a, b]) => b <= 5 ? dot(X1(a), Y1(b), '#6aa9ff', 'pt') : `<g class="pt">${t(X1(a), 104, `${b} ↑`, { a: 'middle', s: 12, c: 'b', m: 1 })}</g>`).join('')}</g>` +
      `<g id="fx">${[0, 1].map(v => `<circle class="ring" cx="${X1(v)}" cy="${Y1(v)}" r="13" fill="none" stroke="#5fd99a" stroke-width="2.5"/>`).join('')}</g>` +
      `<g id="cap1">${t(255, 520, 'fixed points: 0 and 1', { a: 'middle', s: 17, c: 'g', w: 700 })}</g>` +
      `<g id="pl2">${plot(580, 110, 330, 330, [], { title: 's(n) = n + 1', c: 'a' })}</g>` +
      // each number moves: a small lift from the diagonal up to its image
      `<g id="mv">${SU.map(([a]) => `<line class="mvl" x1="${X2(a)}" y1="${Y2(a) - 8}" x2="${X2(a)}" y2="${Y2(a + 1) + 9}" stroke="#ffbf5e" stroke-width="1.6" stroke-dasharray="2 4" opacity=".7"/>`).join('')}</g>` +
      `<g id="d2">${SU.map(([a, b]) => dot(X2(a), Y2(b), '#ffbf5e', 'pt')).join('')}</g>` +
      `<g id="cap2">${t(745, 520, 'no fixed point at all', { a: 'middle', s: 17, c: 'r', w: 700 })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 11.44;
      // mo[0]: the squaring plot; dots on the diagonal get circled
      A.fadeIn(tl, $$('#pl1 line:not([stroke-dasharray]), #pl1 text'), 0.2, 0.6);
      tl.from($('#pl1 line[stroke-dasharray]'), { opacity: 0, duration: 0.8 }, at('unchanged', 2, 2.88) - 0.2);
      const sq = at('Squaring', 3, 4.24);
      tl.from($$('#d1 .pt'), { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.35, stagger: 0.18, ease: 'back.out(2)' }, sq);
      sfx('blip', sq, 0.35);
      const z = at('zero', 5, 5.92), o = at('one', z, 6.72);
      tl.from($$('#fx .ring')[0], { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.4, ease: 'back.out(2)' }, z);
      tl.from($$('#fx .ring')[1], { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.4, ease: 'back.out(2)' }, o);
      sfx('ding', z, 0.35); sfx('ding', o, 0.35);
      A.fadeUp(tl, $('#cap1'), o + 0.3);

      // mo[1]: add one: every dot sits one step above the diagonal
      const s = cue.succ;
      A.fadeIn(tl, $$('#pl2 line, #pl2 text'), s, 0.5);
      tl.from($$('#d2 .pt'), { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.35, stagger: 0.12, ease: 'back.out(2)' }, s + 0.3);
      sfx('blip', s + 0.3, 0.35);
      // each dot lands on the diagonal, then hops up off it
      tl.from($$('#d2 .pt'), { attr: { cy: (i) => Y2(SU[i][0]) }, duration: 0.4, stagger: 0.12, ease: 'back.out(2.5)' }, s + 0.6);
      sfx('patter', s + 0.6, 0.3);
      const no = at('none', s, 8.64);
      A.fadeUp(tl, $('#cap2'), no);
      sfx('tick', no, 0.35);
      // "every number moves": each dot hops up off the diagonal
      const ev = at('Every', no, 9.84);
      tl.from($$('#mv .mvl'), { opacity: 0, duration: 0.3, stagger: 0.12 }, ev);
      tl.to($$('#d2 .pt'), { attr: { r: 8.5 }, duration: 0.25, stagger: 0.12, yoyo: true, repeat: 1 }, ev);
      sfx('blip', ev, 0.3);

      // idle
      A.pulse(tl, $('#fx'), o + 0.6, odd(dur - o - 0.8, 0.8), { to: 0.45 });
      A.bob(tl, $('#cap1'), o + 1, odd(3, 1.4), 2);
      tl.to({}, { duration: 0.01 }, dur + 1.2);
    },
  };
})(window);
