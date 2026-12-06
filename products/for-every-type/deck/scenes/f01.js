/* F01 · Which one is the identity? */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.FET, { t, line, badge, term, plug, slot, tcard, arr } = D;
  const SHELF = [['λx : nat. x', 'nat → nat', 140], ['λx : bool. x', 'bool → bool', 400], ['λx : nat → bool. x', '(nat → bool) → nat → bool', 690]];
  const DROP = [['nat', 'λx : nat. x', 560], ['bool', 'λx : bool. x', 710], ['nat → bool', 'λx : nat → bool. x', 870]];

  G.SCENES.F01 = {
    title: 'Which one is the identity?',
    defaults: { duration: 29.36, cues: { jam: 12.8, slot: 16.96, drop: 24.2 } },
    svg: () =>
      SHELF.map(([tm, ty, x], i) => `<g id="sh${i}"><g class="tm">${term(x, 70, tm, { s: 20, a: 'middle', wires: false })}</g><g class="bd">${badge(x, 110, ty, { s: 14 })}</g></g>`).join('') +
      `<g id="dots">${t(905, 75, '…', { a: 'middle', s: 30, c: 'd' })}</g>` +
      `<g id="rule">${line(40, 145, 960, 145, 'k', { sw: 1.5 })}</g>` +
      // the general identity, and the number that will not fit
      `<g id="gen">${term(230, 235, 'λx : α. x', { s: 26, a: 'middle', wires: false })}</g>` +
      `<g id="plug">${plug(190, 310, { fn: 'α → α', inT: 'α', argT: 'nat', fit: false, s: 18 })}</g>` +
      `<g id="genc">${t(230, 380, 'α is one fixed type: a nat won\'t fit', { a: 'middle', s: 14, c: 'r' })}</g>` +
      // one identity with a type slot
      `<g id="slot">${slot(700, 205, O.ID, { s: 22, w: 340, lab: 'one identity, tuned to a type' })}</g>` +
      DROP.map(([ty, tm, x], i) => `<g id="dc${i}">${tcard(x, 340, ty, { s: 14 })}</g>` +
        `<g id="da${i}" class="arrow">${arr(x, 358, x, 392, 'f')}</g><g id="dt${i}">${term(x, 420, tm, { s: 15, a: 'middle', wires: false })}</g>`).join('') +
      `<g id="dcap">${t(715, 470, 'the same card, three types', { a: 'middle', s: 14, c: 'f', w: 600 })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 29.36;
      // the shelf: one identity per type, arriving as each is named
      // the first arrives with "the function", the others as they are named; the first glows on "numbers"
      const named = [at('numbers,', 4, 5.84), at('booleans,', 5, 6.88), at('functions.', 6, 8)];
      const enter = [at('function', 0, 0.64) - 0.1, named[1] - 0.25, named[2] - 0.25];
      tl.to($('#sh0 .bd rect'), { attr: { 'fill-opacity': 0.45 }, duration: 0.3, yoyo: true, repeat: 1 }, named[0]);
      SHELF.forEach((_, i) => {
        const g = $(`#sh${i}`);
        tl.from(g, { x: 60, opacity: 0, duration: 0.5, ease: 'power3.out' }, enter[i]);
        A.pop(tl, g.querySelector('.bd'), enter[i] + 0.4, { d: 0.4 });
        sfx('whoosh', enter[i], 0.35);
      });
      A.draw(tl, $('#rule'), 0.2, { d: 1 });
      A.fadeIn(tl, $('#dots'), named[2] + 0.6);
      A.pulse(tl, $('#dots'), named[2] + 1.2, 3.6, { to: 0.3 });
      // "stuck at one type": the shelf dims a little
      tl.to($$('#sh0, #sh1, #sh2, #dots'), { opacity: 0.55, duration: 0.6 }, at('stuck', 10, 11.2));

      // a general version; a nat tries the slot and jams
      const j = cue.jam;
      A.typeTerm(tl, $('#gen'), j, { per: 0.05 });
      sfx('type', j, 0.3);
      tl.from($$('#plug > rect, #plug > circle, #plug > .glyphs'), { opacity: 0, duration: 0.4 }, j + 0.5);
      tl.from($('#plug g[transform]'), { x: -50, opacity: 0, duration: 0.45, ease: 'power2.in' }, at('take', j, 15.76));
      tl.from($$('#plug > polygon, #plug > text'), { opacity: 0, scale: 0.4, transformOrigin: '50% 50%', duration: 0.25 }, at('number.', j, 16.2));
      A.shake(tl, $('#plug'), at('number.', j, 16.2), 4);
      sfx('snip', at('number.', j, 16.2), 0.45);
      A.fadeUp(tl, $('#genc'), at('number.', j, 16.2) + 0.2);

      // one identity, tuned to a type: the λα : ∗. part slides onto the front, the slot appears
      const s = cue.slot, idn = at('identity,', s, 18.16), inp = at('input.', s, 23.44);
      const slotG = $('#slot');
      tl.from(slotG.querySelector('rect'), { opacity: 0, scaleX: 0.6, svgOrigin: '700 233', duration: 0.5, ease: 'power2.out' }, s);
      const gl = [...$$('#slot .gl')];
      // first the plain identity λx : α. x, then (on "take the type") its λα : ∗. slides on from the left
      tl.from(gl.filter(e => +e.dataset.i >= 8), { opacity: 0, duration: 0.01, stagger: 0.04 }, s + 0.2);
      tl.from(gl.filter(e => +e.dataset.i < 8), { x: -40, opacity: 0, duration: 0.6, ease: 'power3.out', stagger: 0.03 }, at('take', s, 22.36));
      sfx('whoosh', at('take', s, 22.36), 0.35);
      tl.from($$('#slot .wire'), { drawSVG: 0, duration: 0.5 }, idn);
      tl.from($$('#slot .twire'), { drawSVG: 0, duration: 0.6 }, at('type', inp - 1, 22.76));
      tl.from($$('#slot circle, #slot polygon'), { scale: 0, opacity: 0, svgOrigin: '700 205', duration: 0.5, ease: 'back.out(2.4)' }, at('type', inp - 1, 22.76));
      sfx('pop', at('type', inp - 1, 22.76), 0.45);
      A.fadeIn(tl, $$('#slot > text'), idn + 0.4);
      A.spin(tl, $('#slot polygon'), inp, 700, 205, { deg: 72, d: 0.8 });

      // three types drop into the slot in turn; each time the identity for that type comes out
      const words = [at('nat,', cue.drop, 24.56), at('bool,', cue.drop, 25.28), at('function', cue.drop + 1.2, 26)];
      DROP.forEach(([, , x], i) => {
        const w = words[i];
        // the card falls from above the slot, then slides out to its column
        tl.from($(`#dc${i}`), { x: 700 - x, y: -135, opacity: 0, duration: 0.55, ease: 'power2.inOut' }, w - 0.1);
        tl.to($('#slot polygon'), { attr: { 'fill-opacity': 0.7 }, duration: 0.15, yoyo: true, repeat: 1 }, w + 0.05);
        A.arrow(tl, $(`#da${i}`), w + 0.45, 0.3);
        A.fadeUp(tl, $(`#dt${i}`), w + 0.65, { y: 8, d: 0.4 });
        sfx('flip', w, 0.4);
      });
      A.fadeUp(tl, $('#dcap'), at('identity', 27.2, 28.08));
      sfx('chime', at('identity', 27.2, 28.08), 0.35);
      A.pulse(tl, $('#slot polygon'), words[2] + 0.8, Math.min(1.7, dur - words[2] - 0.8), { to: 0.5 });
    },
  };
})(window);
