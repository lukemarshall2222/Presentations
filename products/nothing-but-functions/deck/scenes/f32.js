/* F32 · Why the outcome is unique */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, arr, box } = D;
  // zigzag M =β N: peaks (y 80) and valleys (y 170)
  const P = [[100, 80, 'M'], [230, 170, ''], [360, 80, ''], [490, 170, ''], [620, 80, ''], [750, 170, ''], [880, 80, 'N']];
  // a dashed arrow that grows from its tail
  const grow = (id, x1, y1, x2, y2) => `<g id="${id}" data-x="${x1}" data-y="${y1}">${arr(x1, y1, x2, y2, 'g', { dash: 1 })}</g>`;

  // idle loops: an odd number of repeats, so a yoyo ends where it started
  const odd = (len, p) => { const n = Math.max(1, Math.floor(len / p)); return (n % 2 ? n : n - 1) * p + 0.01; };

  G.SCENES.F32 = {
    title: 'Why the outcome is unique',
    defaults: { duration: 25.12, cues: { zip: 5.92, l: 8.68, cards: 11.28 } },
    svg: () => {
      let zz = '';
      for (let i = 0; i < P.length - 1; i++) {
        const [a, b] = P[i][1] < P[i + 1][1] ? [P[i], P[i + 1]] : [P[i + 1], P[i]];
        zz += D.arrG(`z${i}`, a[0] + (b[0] > a[0] ? 14 : -14), a[1] + 10, b[0] + (b[0] > a[0] ? -14 : 14), b[1] - 10, 'i', { sw: 2 });
      }
      zz += P.map(([x, y, l], i) => `<g id="p${i}"><circle cx="${x}" cy="${y}" r="7" fill="#ebe7e0"/>` + (l ? t(x, y - 18, l, { a: 'middle', s: 22, m: 1, w: 700 }) : '') + '</g>').join('');
      // ifw: the word "if" in card 1, so it can light up at the end
      const ifLine = `<text x="80" y="475" font-size="15" fill="#ebe7e0" text-anchor="start" font-weight="500"><tspan id="ifw">if</tspan> M has a normal form N,</text>`;
      return `<g id="zz">${zz}</g>` +
        grow('d0', 240, 180, 350, 250) + grow('d1', 480, 180, 370, 250) + grow('d2', 500, 180, 610, 250) + grow('d3', 740, 180, 630, 250) +
        `<circle id="v0" cx="360" cy="258" r="6" fill="#5fd99a"/><circle id="v1" cx="620" cy="258" r="6" fill="#5fd99a"/>` +
        grow('e0', 370, 266, 480, 325) + grow('e1', 610, 266, 500, 325) +
        `<g id="L"><circle id="Lglow" cx="490" cy="335" r="18" fill="#5fd99a" opacity=".18"/><circle cx="490" cy="335" r="9" fill="#5fd99a"/>` + t(490, 370, 'L', { a: 'middle', s: 24, m: 1, c: 'g', w: 800 }) + '</g>' +
        `<g id="curves"><path id="cM" d="M100 92 Q130 330 470 336" fill="none" stroke="#5fd99a" stroke-width="1.5" stroke-dasharray="3 6" opacity=".6"/><path id="cN" d="M880 92 Q850 330 510 336" fill="none" stroke="#5fd99a" stroke-width="1.5" stroke-dasharray="3 6" opacity=".6"/></g>` +
        `<g id="c1">${box(60, 410, 420, 120, 'g', { fo: 0.08 })}${t(80, 445, '1 · forward is enough', { s: 18, c: 'g', w: 700 })}${ifLine}${t(80, 498, 'then M ↠β N', { s: 15, m: 1 })}` +
        `<line id="ifu" x1="80" y1="480" x2="92" y2="480" stroke="#ffbf5e" stroke-width="2.5" stroke-linecap="round"/></g>` +
        `<g id="c2">${box(520, 410, 420, 120, 'g', { fo: 0.08 })}${t(540, 445, '2 · at most one outcome', { s: 18, c: 'g', w: 700 })}${t(540, 475, 'a λ-term has at most', { s: 15 })}${t(540, 498, 'one β-normal form', { s: 15 })}</g>`;
    },

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 25.12;
      const growIn = (el, when, d = 0.45) => tl.from(el, { scale: 0, opacity: 0, svgOrigin: `${el.dataset.x} ${el.dataset.y}`, duration: d, ease: 'power2.out' }, when);

      // mo[0]: the zigzag lays itself down, left to right
      const zg = at('zigzag', 2, 3.68) - 0.6;
      A.pop(tl, $('#p0'), 0.3);
      A.pop(tl, $('#p6'), 0.7);
      for (let i = 0; i < 6; i++) {
        A.arrow(tl, $(`#z${i}`), zg + i * 0.32, 0.3);
        if (i < 5) A.pop(tl, $(`#p${i + 1}`), zg + i * 0.32 - 0.05, { d: 0.3 });
      }
      sfx('pop', 0.3, 0.3);
      sfx('tick', zg, 0.35);
      tl.to($$('#p0 text, #p6 text'), { attr: { fill: '#ffbf5e' }, duration: 0.3, yoyo: true, repeat: 1 }, at('terms', 4, 4.96));

      // mo[1]: diamonds close under neighbouring valleys, one segment at a time
      const z = cue.zip;
      growIn($('#d0'), z); growIn($('#d1'), z + 0.15); A.pop(tl, $('#v0'), z + 0.5, { d: 0.35 });
      sfx('blip', z + 0.5, 0.35);
      const z2 = at('diamond', z + 1, z + 1.3);
      growIn($('#d2'), z2); growIn($('#d3'), z2 + 0.15); A.pop(tl, $('#v1'), z2 + 0.5, { d: 0.35 });
      sfx('blip', z2 + 0.5, 0.35);
      const z3 = at('diamond', z2 + 0.3, z + 2.0);
      growIn($('#e0'), z3); growIn($('#e1'), z3 + 0.15);

      // mo[2]: the common reduct L, below both M and N
      const l = cue.l;
      A.pop(tl, $('#L'), l, { from: 0.3 });
      sfx('ding', l + 0.1, 0.45);
      tl.from($$('#cM, #cN'), { opacity: 0, duration: 0.7, ease: 'power1.out' }, l + 0.4);
      tl.from($('#Lglow'), { attr: { r: 9 }, duration: 0.6, ease: 'power2.out' }, l + 0.2);

      // mo[3]: the two facts, as green cards
      const c = cue.cards;
      A.fadeUp(tl, $('#c1'), c, { y: 20 });
      sfx('flip', c, 0.4);
      const c2 = at('And', c + 3, 16.16);
      A.fadeUp(tl, $('#c2'), c2, { y: 20 });
      sfx('flip', c2, 0.4);

      // "But notice that 'if'": the if lights up
      const nf = at('if', 23, 24.32) - 0.6;
      tl.from($('#ifu'), { drawSVG: 0, opacity: 0, duration: 0.35 }, nf);
      tl.to($('#ifw'), { attr: { fill: '#ffbf5e' }, fontWeight: 800, duration: 0.3 }, nf);
      sfx('tick', nf, 0.4);
      tl.to($('#ifw'), { attr: { fill: '#ffe0a8' }, duration: 0.5, yoyo: true, repeat: 1 }, nf + 0.4);

      // idle motion
      A.pulse(tl, $('#Lglow'), l + 1, odd(dur - l - 1.5, 0.8), { to: 0.05 });
      A.pulse(tl, $('#curves'), l + 1.2, odd(9, 0.8), { to: 0.35 });
      A.bob(tl, $('#zz'), c + 1, odd(dur - c - 2, 1.4), 2);
      tl.to({}, { duration: 0.01 }, dur + 1.2);
    },
  };
})(window);
