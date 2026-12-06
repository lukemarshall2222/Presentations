/* F09 · The policy */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, pill, bubble, e } = D, { Q } = G.PARK;
  const AMB = '#ffbf5e';
  // the four rules; {…} marks a key number (in reading order)
  const POL = [
    ['General admission', ['Regular admission is {$50}.', 'Low season: {75%} of regular.']],
    ['Discount', ['Seniors (over 65): {40%} off.', 'Any discount adds a {$10} fee.']],
    ['Credit', ['Credit pays up to {50%} of admission', '(1 credit = $1). Using credit caps', 'the discount at {25%}. Credits cost', '{$0.60}, sold only in {fives}.']],
    ['Tax', ['{10%} federal tax on the final', 'expense.']],
  ];
  const NUMS = ['$50', '75%', '40%', '$10', '50%', '25%', '$0.60', 'fives', '10%'];
  // the word each number is spoken on, with fallback times
  const SAID = [['fifty', 2.24], ['seventy-five', 3.84], ['forty', 7.2], ['ten-dollar', 9.76], ['half,', 12.4], ['twenty-five', 14.76], ['sixty', 16.96], ['fives.', 18.64], ['ten', 20.08]];

  // one body line, twice: a blurred glow layer (only the numbers can show) under the real text.
  // Both layers lay out identically, so the glow sits exactly behind each number whatever the font.
  let k = 0;
  const bodyLine = (x, y, s) => {
    const parts = s.split(/(\{[^}]+\})/).filter(Boolean);
    let glow = '', ink = '';
    parts.forEach(p => {
      if (p[0] === '{') {
        const n = e(p.slice(1, -1));
        glow += `<tspan class="gn" data-k="${k}" fill="${AMB}" fill-opacity="0" stroke="${AMB}" stroke-width="6" stroke-opacity="0">${n}</tspan>`;
        ink += `<tspan class="nn" data-k="${k}" font-weight="700">${n}</tspan>`;
        k++;
      } else { glow += e(p); ink += e(p); }
    });
    return `<text x="${x}" y="${y}" font-size="16" fill="none" font-weight="500" filter="url(#f09glow)" xml:space="preserve">${glow}</text>` +
      `<text x="${x}" y="${y}" font-size="16" fill="${D.P.i}" font-weight="500" xml:space="preserve">${ink}</text>`;
  };
  const cards = () => {
    k = 0;
    return POL.map(([h, b], i) => {
      const x = 40 + (i % 2) * 470, y = 40 + Math.floor(i / 2) * 175;
      return `<g id="cd${i}">${box(x, y, 450, 155, 'p', { fo: 0.11 })}${t(x + 14, y + 26, h, { c: i === 2 ? '#ff9f6b' : 'p', s: 17, w: 700 })}` +
        b.map((l, j) => bodyLine(x + 14, y + 50 + j * 24, l)).join('') + '</g>';
    }).join('');
  };

  G.SCENES.F09 = {
    title: 'The policy',
    defaults: { duration: 21.68, cues: { fifty: 2.24, low: 3.84, senior: 6.48, fee: 8.44, credit: 11.12, cap: 12.88, cost: 16.16, tax: 19.56 } },
    svg: () =>
      `<defs><filter id="f09glow" x="-20%" y="-150%" width="140%" height="400%"><feGaussianBlur stdDeviation="4"/></filter></defs>` +
      cards() +
      NUMS.map((n, i) => `<g class="np" id="np${i}">${pill(70 + i * 98, 380, n, 'a', { s: 15, w: 86 })}</g>`).join('') +
      `<g id="q">${bubble(170, 470, 660, Q.replace('\n', ' '), { side: 'u', s: 15 })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 21.68;
      // four paper cards slide in
      [0, 1, 2, 3].forEach(i => tl.from($(`#cd${i}`), { x: i % 2 ? 40 : -40, y: 20, opacity: 0, duration: 0.6, ease: 'power3.out' }, 0.1 + i * 0.25));
      sfx('flip', 0.1, 0.4);
      sfx('flip', 0.6, 0.35);

      // each card's border lights while its rule is read
      const CARDCUE = [['fifty', 0], ['senior', 1], ['credit', 2], ['tax', 3]];
      CARDCUE.forEach(([c, i]) => tl.to($(`#cd${i} > rect`), { attr: { 'stroke-width': 3.5, 'fill-opacity': 0.2 }, duration: 0.3, yoyo: true, repeat: 1 }, cue[c] - 0.15));

      // each key number glows amber on the word where it is spoken, and its pill lights in the strip below
      let last = 0;
      SAID.forEach(([w, fb], i) => {
        const s = at(w, last, fb); last = s;
        const gl = $(`.gn[data-k="${i}"]`), nn = $(`.nn[data-k="${i}"]`);
        tl.to(gl, { attr: { 'fill-opacity': 1, 'stroke-opacity': 0.9 }, duration: 0.12, ease: 'power2.out' }, s - 0.05);
        tl.to(gl, { attr: { 'fill-opacity': 0, 'stroke-opacity': 0 }, duration: 0.9, ease: 'power1.in' }, s + 0.35);
        tl.to(nn, { attr: { fill: AMB }, duration: 0.15 }, s - 0.05);
        tl.from($(`#np${i}`), { scale: 0, opacity: 0, y: -40, transformOrigin: '50% 50%', duration: 0.45, ease: 'back.out(2.2)' }, s);
        tl.to($(`#np${i} rect`), { attr: { 'fill-opacity': 0.5 }, duration: 0.2, yoyo: true, repeat: 1 }, s + 0.3);
        sfx('blip', s, 0.35);
      });

      // the question returns underneath
      const qa = at('tax', 19.5, 20.64) - 0.3;
      A.pop(tl, $('#q'), qa, { from: 0.8, d: 0.35 });
      A.type(tl, $('#q text'), qa + 0.15, { cps: 85 });
      sfx('pop', qa, 0.4);

      // idle: the cards drift gently, out of step
      [0, 1, 2, 3].forEach(i => A.bob(tl, $(`#cd${i}`), 1.4 + i * 0.35, dur - 4.2 - i * 0.35, 1.5));
    },
  };
})(window);
