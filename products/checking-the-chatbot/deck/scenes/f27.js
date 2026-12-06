/* F27 · Judges too easy to please */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, line } = D;
  const LINES = [['M60 300 Q120 130 200 118 L440 112', '#8b919c', 440, 104, 'single judges 99–100%', 'd'],
    ['M60 300 Q200 200 440 160', '#b39dff', 440, 145, 'three judges 77.6%', 'v'],
    ['M60 310 Q200 290 440 278', '#5fd99a', 440, 296, 'ARc 23.6%', 'g']];
  const BARS = [['single judges', 11.3, 'd', '9.6–11.3%'], ['three judges', 32.2, 'v', '32.2%']];
  const CNT = [['ARc', 1, 'g'], ['three judges', 9, 'v'], ['single judges', 14, 'd']];

  G.SCENES.F27 = {
    title: 'Judges too easy to please',
    defaults: { duration: 30.72, cues: { race: 3.6, rejudge: 9.76, fourteen: 15.64 } },
    svg: () =>
      `<g id="tL">${t(250, 80, 'approved as "Valid" after revision', { a: 'middle', s: 15, w: 700 })}</g>` +
      `<g id="tR">${t(750, 80, 'actually sound (ARc as reference)', { a: 'middle', s: 15, w: 700 })}</g>` +
      `<g id="axL">${line(60, 330, 440, 330, 'd')}${line(60, 110, 60, 330, 'd')}</g>` +
      `<g id="axLl">${t(440, 348, 'revision rounds →', { a: 'end', s: 11, c: 'd' })}</g>` +
      `<g id="axR">${line(560, 330, 940, 330, 'd')}${line(560, 110, 560, 330, 'd')}</g>` +
      LINES.map(([d, c, x, y, l, lc], i) => `<path class="ln" id="ln${i}" d="${d}" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round"/>` +
        `<g class="ll" id="ll${i}">${t(x, y, l, { a: 'end', s: 12, c: lc, w: 700 })}</g>`).join('') +
      BARS.map(([n, v, c, l], i) => {
        const h = 220 * v / 100;
        return `<rect class="bar" id="bar${i}" x="${620 + i * 160}" y="${(330 - h).toFixed(1)}" width="90" height="${h.toFixed(1)}" fill="${D.col(c)}" opacity=".75"/>` +
          `<g class="bl" id="bl${i}">${t(665 + i * 160, 320 - h, l, { a: 'middle', s: 14, c, w: 800 })}</g>` +
          `<g class="bn" id="bn${i}">${t(665 + i * 160, 350, n, { a: 'middle', s: 12, c: 'd' })}</g>`;
      }).join('') +
      `<g id="fh">${t(500, 410, '14 questions people marked "not answerable": answers approved', { a: 'middle', s: 15, w: 700 })}</g>` +
      CNT.map(([n, v, c], i) => `<g class="grp" id="g${i}">${t(170 + i * 290, 448, n, { a: 'middle', s: 13, c: 'd' })}` +
        Array.from({ length: 14 }, (_, k) => `<rect class="blk${k < v ? ' on' : ''}" x="${100 + i * 290 + k * 10}" y="460" width="8" height="18" rx="2" fill="${k < v ? D.col(c) : '#2c313b'}"/>`).join('') +
        `<g class="cnt">${t(170 + i * 290, 500, `${v} / 14`, { a: 'middle', s: 14, c, w: 800 })}</g></g>`).join(''),

    build(tl, { $, $$, cue, at, sfx }) {
      // the left chart: the same loop, other checkers as teacher
      A.fadeUp(tl, $('#tL'), 0.2, { y: 8 });
      A.draw(tl, $$('#axL line'), 0.6, { d: 0.6, stagger: 0.15 });
      A.fadeIn(tl, $('#axLl'), 1.2, 0.4);
      sfx('whoosh', 0.2, 0.3);

      // the race: single judges shoot up, the ensemble less, ARc least
      const r = cue.race, durs = [2.4, 3.2, 3.9];
      $$('.ln').forEach((p, i) => {
        tl.from(p, { drawSVG: 0, duration: durs[i], ease: i === 0 ? 'power1.out' : 'power1.inOut' }, r + 0.1);
        A.pop(tl, $(`#ll${i}`), r + 0.1 + durs[i] - 0.1, { from: 0.4 });
        sfx('pop', r + durs[i], 0.35);
      });
      sfx('patter', r + 0.1, 0.35);
      const dl = at('delighted', r, r + 1.7);
      tl.to($('#ln0'), { attr: { 'stroke-width': 5 }, duration: 0.25, yoyo: true, repeat: 1 }, dl);
      const vd = at('valid', dl, r + 5.3);
      tl.to($('#ll0'), { scale: 1.12, transformOrigin: '100% 50%', duration: 0.2, yoyo: true, repeat: 1 }, vd);
      sfx('ding', vd, 0.35);

      // re-judged against the policy model
      const rj = cue.rejudge;
      A.fadeUp(tl, $('#tR'), rj, { y: 8 });
      A.draw(tl, $$('#axR line'), rj + 0.3, { d: 0.5, stagger: 0.12 });
      sfx('whoosh', rj, 0.3);
      const ch = at('against', rj, rj + 1.6);
      BARS.forEach(([, v], i) => {
        const s = ch + i * 0.45, h = 220 * v / 100;
        tl.from($(`#bar${i}`), { attr: { y: 330, height: 0 }, duration: 0.7, ease: 'power2.out' }, s);
        A.fadeIn(tl, $(`#bn${i}`), s, 0.3);
        A.pop(tl, $(`#bl${i}`), s + 0.6, { from: 0.4 });
      });
      sfx('pop', ch + 0.6, 0.35);
      const tn = at('ten', ch, rj + 4.4);
      tl.to($('#bar0'), { opacity: 1, duration: 0.2, yoyo: true, repeat: 3 }, tn);
      tl.to($('#bl0'), { scale: 1.25, transformOrigin: '50% 50%', duration: 0.22, yoyo: true, repeat: 1 }, tn);
      sfx('zap', tn, 0.35);

      // fourteen unanswerable questions, block by block
      const f = cue.fourteen;
      tl.from($('#fh'), { opacity: 0, duration: 0.1 }, f);
      A.type(tl, $('#fh text'), f, { cps: 48 });
      sfx('type', f, 0.3);
      $$('.grp').forEach((g, i) => {
        tl.from(g.querySelector('text'), { opacity: 0, y: 6, duration: 0.35 }, f + 1.2 + i * 0.15);
        tl.from(g.querySelectorAll('.blk'), { scaleY: 0, svgOrigin: `${170 + i * 290} 478`, opacity: 0, duration: 0.3, stagger: 0.02 }, f + 1.3 + i * 0.15);
      });
      const fill = (i, s, step) => {
        const on = $$(`#g${i} .blk.on`), cnt = $(`#g${i} .cnt text`), c = D.col(CNT[i][2]);
        tl.from(cnt.parentNode, { opacity: 0, duration: 0.01 }, s);
        on.forEach((b, k) => {
          tl.from(b, { attr: { fill: '#2c313b' }, duration: 0.12 }, s + k * step);
          tl.fromTo(b, { y: -6 }, { y: 0, duration: 0.2, ease: 'back.out(3)', immediateRender: false }, s + k * step);
          tl.set(cnt, { textContent: `${k + 1} / 14` }, s + k * step);
        });
        tl.set(cnt, { textContent: '0 / 14' }, 0);
        tl.to(cnt.parentNode, { scale: 1.25, transformOrigin: '50% 50%', duration: 0.18, yoyo: true, repeat: 1 }, s + (on.length - 1) * step + 0.1);
        return c;
      };
      const one = at('one', at('arc', f, f + 3.2), f + 4.04);
      fill(0, one, 0.1);
      sfx('blip', one, 0.45);
      fill(1, one + 1.0, 0.08);
      sfx('tick', one + 1.0, 0.3);
      const all = at('approved', one + 1.5, f + 6.9);
      fill(2, all, 0.085);
      sfx('patter', all, 0.4);
      sfx('chime', all + 1.2, 0.35);

      // the moral: easy to satisfy → teaches the wrong thing
      const ez = at('easy', all, f + 9.7);
      tl.to($('#ln0'), { attr: { 'stroke-width': 5.5 }, duration: 0.3, yoyo: true, repeat: 1 }, ez);
      const ck = at('checker', ez + 1.5, f + 13.1);
      A.shake(tl, $('#g2'), ck, 4);
      const pl = at('policy', ck, f + 14.5);
      tl.to($$('#ln2, #bar0'), { opacity: 1, duration: 0.25, yoyo: true, repeat: 1 }, pl);
      tl.to($('#g0 .cnt'), { scale: 1.3, transformOrigin: '50% 50%', duration: 0.2, yoyo: true, repeat: 1 }, pl);
      sfx('ding', pl, 0.4);

      // idle: labels and counters breathe
      A.bob(tl, $$('.ll'), r + 4.5, 30.3 - r - 4.5, 1.5);
      A.bob(tl, $$('.bl'), ch + 1.5, 30.3 - ch - 1.5, 1.5);
    },
  };
})(window);
