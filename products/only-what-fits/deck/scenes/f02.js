/* F02 · The promise */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.OWF, { t, term, pill, badge, sieve } = D;
  const RED = [['xx', 'eats itself', 190], [O.OMEGA, 'never finishes', 500], ['Y', 'a fixed point for everything', 810]];
  const GOLD = '#e8c35a', LILAC = '#b39dff';

  G.SCENES.F02 = {
    title: 'The promise',
    defaults: { duration: 24.88, cues: { sieve: 9.68, drop: 15.2, flip: 18.32 } },
    svg: () =>
      // the well-typed terms (drawn under the sieve, so they come through it)
      `<g id="ta1">${D.arrG('tar1', 300, 240, 300, 282, 't')}</g><g id="tt1">${term(300, 320, 'λx : α. x', { s: 24, a: 'middle', wires: false })}</g>` +
      `<g id="tb1">${badge(300, 360, 'α → α', { s: 17 })}</g>` +
      `<g id="ta2">${D.arrG('tar2', 700, 240, 700, 282, 't')}</g><g id="tt2">${term(700, 320, 'λx : α. λy : β. x', { s: 24, a: 'middle', wires: false })}</g>` +
      `<g id="tb2">${badge(700, 360, 'α → β → α', { s: 17 })}</g>` +
      `<g id="ok">${t(500, 410, 'everything that passes computes to an answer', { a: 'middle', s: 15, c: 'g', w: 600 })}</g>` +
      // the sieve and the bounce arrows
      `<g id="sv">${sieve(80, 215, 840, { lx: 930, la: 'end' })}</g>` +
      RED.map(([, , x], i) => D.arrG('ra' + i, x, 205, x, 168, 'r')).join('') +
      // the three misbehaving terms with their red tags
      RED.map(([s, l, x], i) => `<g id="r${i}"><g class="tm">${term(x, 95, s, { s: 30, a: 'middle', wires: false })}</g>` +
        `<g class="tag">${pill(x - pill.width(l, 13) / 2, 118, l, 'r', { s: 13, h: 28 })}</g></g>`).join('') +
      // one formula, two readings
      `<g id="ab">${term(500, 485, 'A → B → A', { s: 36, a: 'middle', type: true })}</g>` +
      `<g id="cty">${t(300, 482, 'a type', { a: 'end', s: 18, c: 't', w: 700 })}</g>` +
      `<g id="cth">${t(700, 482, 'a theorem', { s: 18, c: 'l', w: 700 })}</g>` +
      `<g id="two">${t(500, 525, 'the same thing, read two ways', { a: 'middle', s: 13, c: 'd' })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 24.88;
      // the three terms slide past from the right; each tag pops as it is named
      RED.forEach((r, i) => tl.from($(`#r${i} .tm`), { x: 260, opacity: 0, duration: 0.8, ease: 'power3.out' }, 0.3 + i * 0.35));
      sfx('whoosh', 0.3, 0.35);
      const tags = [at('eats', 3, 3.92), at('never', 5, 5.36), at('gives', 6.5, 6.96)];
      tags.forEach((tt, i) => {
        A.pop(tl, $(`#r${i} .tag`), tt - 0.1, { from: 0.5 });
        tl.to($$(`#r${i} .tm .gl`), { attr: { fill: '#ff6b6b' }, duration: 0.3, yoyo: true, repeat: 1 }, tt);
        sfx('pop', tt, 0.35);
      });
      // a gentle drift while they wait
      RED.forEach((r, i) => A.bob(tl, $(`#r${i}`), 1.6 + i * 0.3, 7.2, 2));

      // the sieve wipes in under them; the red terms fall onto it and bounce back up
      const sv = cue.sieve;
      tl.from($$('#sv rect, #sv circle'), { scaleX: 0, svgOrigin: '80 223', duration: 0.7, ease: 'power2.out' }, sv);
      A.fadeIn(tl, $('#sv text'), sv + 0.4);
      sfx('shimmer', sv, 0.4);
      RED.forEach((r, i) => {
        const b = sv + 0.8 + i * 0.35;
        tl.to($(`#r${i}`), { y: 60, duration: 0.42, ease: 'power2.in' }, b);
        tl.to($(`#r${i}`), { y: 0, duration: 0.55, ease: 'power2.out' }, b + 0.42);
        tl.to($$('#sv rect'), { attr: { fill: '#ff6b6b' }, duration: 0.12, yoyo: true, repeat: 1 }, b + 0.4);
        A.arrow(tl, $('#ra' + i), b + 0.5, 0.35);
        sfx('blip', b + 0.42, 0.35);
      });
      // "all of them are filtered out": a second, smaller bounce
      const fo = at('filtered', sv, 14.16);
      RED.forEach((r, i) => {
        tl.to($(`#r${i}`), { y: 24, duration: 0.22, ease: 'power2.in', yoyo: true, repeat: 1 }, fo - 0.4 + i * 0.12);
        tl.to($$(`#r${i} .tag rect`), { attr: { 'fill-opacity': 0.4 }, duration: 0.25, yoyo: true, repeat: 1 }, fo - 0.2 + i * 0.12);
      });
      A.pulse(tl, $$('#sv rect'), sv + 1.2, 13, { to: 0.75 });

      // well-typed terms drop through the sieve and land wearing badges
      const dr = cue.drop;
      [1, 2].forEach((k, i) => {
        const d0 = dr + 0.1 + i * 0.4;
        tl.from($('#tt' + k), { y: -100, opacity: 0, duration: 0.8, ease: 'bounce.out' }, d0);
        tl.from($('#tar' + k + ' line'), { drawSVG: 0, duration: 0.4 }, d0);
        tl.from($('#tar' + k + ' polygon'), { opacity: 0, duration: 0.2 }, d0 + 0.35);
        A.pop(tl, $('#tb' + k), d0 + 0.75);
        sfx('pop', d0 + 0.8, 0.4);
      });
      A.fadeUp(tl, $('#ok'), at('answer', dr, 17.44) - 0.2, { y: 6 });
      sfx('chime', at('answer', dr, 17.44), 0.35);
      A.bob(tl, $$('#tb1, #tb2'), 17.2, 7.0, 2);

      // A → B → A flips between two readings
      const fl = cue.flip;
      tl.from($('#ab'), { scale: 0.6, opacity: 0, svgOrigin: '500 473', duration: 0.5, ease: 'back.out(2)' }, fl);
      A.fadeUp(tl, $('#cty'), fl + 0.4, { y: 6 });
      const flip = (tt, to, cap) => {
        tl.to($('#ab'), { scaleY: 0, svgOrigin: '500 473', duration: 0.16, ease: 'power2.in' }, tt);
        tl.set($$('#ab .gl'), { attr: { fill: to } }, tt + 0.16);
        tl.to($('#ab'), { scaleY: 1, svgOrigin: '500 473', duration: 0.2, ease: 'back.out(2)' }, tt + 0.16);
        if (cap) tl.to($(cap), { scale: 1.15, svgOrigin: cap === '#cty' ? '270 476' : '740 476', duration: 0.2, yoyo: true, repeat: 1 }, tt + 0.1);
        sfx('flip', tt, 0.4);
      };
      const pr = at('proof:', fl, 21.96);
      flip(pr, GOLD);
      A.fadeUp(tl, $('#cth'), pr + 0.15, { y: 6 });
      A.fadeIn(tl, $('#two'), pr + 0.7);
      flip(at('type', pr, 23), LILAC, '#cty');
      flip(at('theorem', pr, 24.16), GOLD, '#cth');
      flip(dur + 0.4, LILAC);
      tl.to({}, { duration: 0.01 }, dur + 1.2);
    },
  };
})(window);
