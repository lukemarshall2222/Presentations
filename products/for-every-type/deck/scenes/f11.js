/* F11 · Why "Π"? */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.FET, { t, term, box, line } = D;
  const COMP = [['nat → nat', 'λx : nat. x'], ['bool → bool', 'λx : bool. x'], ['list → list', 'λx : list. x'], ['…', '…']];
  const bobTo = (tl, el, st, end, amp) => { const k = Math.floor((end - st) / 2.8); if (k > 0) A.bob(tl, el, st, k * 2.8, amp); };
  const pulseTo = (tl, el, st, end, o) => { const k = Math.floor((end - st) / 1.6); if (k > 0) A.pulse(tl, el, st, k * 1.6, o); };

  G.SCENES.F11 = {
    title: 'Why "Π"?',
    defaults: { duration: 20.96, cues: { tuple: 2.08, product: 12.32 } },
    svg: () =>
      `<defs><linearGradient id="f11fade" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#16181d" stop-opacity="0"/><stop offset="1" stop-color="#16181d" stop-opacity="1"/></linearGradient></defs>` +
      `<g id="pt">${term(500, 75, O.ID_T, { s: 36, a: 'middle', type: true })}</g>` +
      // the endless tuple: one compartment per type, running off the right edge
      `<g id="strip">${box(40, 150, 1000, 120, 'f', { fo: 0.05 })}</g>` +
      COMP.map((_, i) => (i ? `<g id="dv${i}">${line(40 + i * 235, 150, 40 + i * 235, 270, 'f', { sw: 1.5 })}</g>` : '')).join('') +
      COMP.map(([ty, tm], i) => `<g id="c${i}"><g class="ty">${term(157 + i * 235, 190, ty, { s: 16, a: 'middle', type: true })}</g>` +
        `<g class="tm">${term(157 + i * 235, 240, tm, { s: 17, a: 'middle', wires: false })}</g></g>`).join('') +
      `<rect id="fade" x="880" y="146" width="122" height="128" fill="url(#f11fade)"/>` +
      `<g id="cap1">${t(500, 300, 'one component for every type', { a: 'middle', s: 15, c: 'd' })}</g>` +
      // the two signs
      `<g id="sg">${t(330, 400, 'Σ', { a: 'middle', s: 54, c: 'p', w: 700 })}</g><g id="sgl">${t(330, 440, 'sum', { a: 'middle', s: 15, c: 'd' })}</g>` +
      `<g id="pi">${t(670, 400, 'Π', { a: 'middle', s: 54, c: 'f', w: 700 })}</g><g id="pil">${t(670, 440, 'product', { a: 'middle', s: 15, c: 'f' })}</g>` +
      `<g id="cap2">${t(500, 505, 'a Π-type is a product over all types: "product types"', { a: 'middle', s: 16, c: 'i' })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 20.96;
      const gl = (root, ids) => ids.map(i => $(`${root} .gl[data-i="${i}"]`)).filter(Boolean);

      // the Π-type, and the question
      A.typeTerm(tl, $('#pt'), 0.1, { per: 0.035 });
      A.wires(tl, $('#pt'), 0.5, { only: 'type' });
      tl.to(gl('#pt', [0]), { scale: 1.5, fill: '#8be6d8', transformOrigin: '50% 60%', duration: 0.3, yoyo: true, repeat: 1, ease: 'sine.inOut' }, at('pi?', 0, 0.88) - 0.1);
      sfx('blip', at('pi?', 0, 0.88), 0.35);

      // step 1: an endless tuple. The strip slides in from the right; its walls draw; components fill in as named
      const c1 = cue.tuple;
      tl.from($('#strip rect'), { x: 420, opacity: 0, duration: 0.8, ease: 'power3.out' }, c1);
      sfx('whoosh', c1, 0.35);
      const tEn = at('endless', c1, 4.24);
      tl.from($$('#dv1 line, #dv2 line, #dv3 line'), { drawSVG: '50% 50%', opacity: 0, duration: 0.35, stagger: 0.18 }, tEn - 0.1);
      tl.from($('#fade'), { opacity: 0, duration: 0.4 }, tEn);
      const tOn = at('one', tEn, 5.68);
      tl.from($$('#c0 .ty, #c1 .ty, #c2 .ty'), { y: -14, opacity: 0, duration: 0.35, stagger: 0.25, ease: 'back.out(2)' }, tOn);
      sfx('pop', tOn + 0.1, 0.35);
      A.fadeUp(tl, $('#cap1'), at('every', tOn, 6.64) - 0.2, { y: 6 });
      const tNu = at('numbers,', c1, 8.72), tBo = at('booleans,', tNu, 10.24), tSo = at('so', tBo, 11.2);
      [[0, tNu], [1, tBo]].forEach(([i, tt]) => {
        A.fadeUp(tl, $(`#c${i} .tm`), tt - 0.6, { y: 8, d: 0.4 });
        tl.to($(`#c${i} .ty`), { scale: 1.15, transformOrigin: '50% 50%', duration: 0.2, yoyo: true, repeat: 1 }, tt - 0.6);
        sfx('flip', tt - 0.55, 0.3);
      });
      A.fadeUp(tl, $('#c2 .tm'), tSo - 0.25, { y: 8, d: 0.4 });
      tl.from($$('#c3 .ty, #c3 .tm'), { opacity: 0, x: 30, duration: 0.45, stagger: 0.1, ease: 'power2.out' }, tSo + 0.1);

      // step 2: Π is the product sign, as Σ is the sum
      const c2 = cue.product;
      const tPi = at('pi', c2, 13.64), tPr = at('product', tPi, 14.24), tSi = at('sigma', tPr, 15.68), tSu = at('sum', tSi, 16.48);
      tl.from($('#pi'), { scale: 0.3, opacity: 0, transformOrigin: '50% 70%', duration: 0.5, ease: 'back.out(2)' }, tPi - 0.15);
      sfx('pop', tPi, 0.4);
      A.fadeUp(tl, $('#pil'), tPr - 0.05, { y: 6, d: 0.4 });
      tl.from($('#sg'), { scale: 0.3, opacity: 0, transformOrigin: '50% 70%', duration: 0.5, ease: 'back.out(2)' }, tSi - 0.15);
      sfx('pop', tSi, 0.35);
      A.fadeUp(tl, $('#sgl'), tSu - 0.05, { y: 6, d: 0.4 });
      // a Π-type: the product of all those types. The big Π answers, the components light in turn
      const tPt = at('pi-type', c2, 18.04);
      A.fadeUp(tl, $('#cap2'), tPt - 0.25, { y: 8, d: 0.45 });
      tl.to([gl('#pt', [0])[0], $('#pi text')], { scale: 1.3, transformOrigin: '50% 60%', duration: 0.3, yoyo: true, repeat: 1, ease: 'sine.inOut' }, tPt);
      sfx('shimmer', tPt, 0.3);
      const tAl = at('all', tPt, 19.84);
      tl.to($$('#c0 .ty, #c1 .ty, #c2 .ty, #c3 .ty'), { scale: 1.2, transformOrigin: '50% 50%', duration: 0.2, yoyo: true, repeat: 1, stagger: 0.12 }, tAl - 0.1);
      tl.to($('#strip rect'), { attr: { 'fill-opacity': 0.16 }, duration: 0.3, yoyo: true, repeat: 1 }, tAl);

      // gentle life
      pulseTo(tl, $$('#c3 .ty, #c3 .tm'), 12.0, 17.0, { to: 0.4 });
      bobTo(tl, $('#pt'), 2.0, 12.0, 2);
      bobTo(tl, $$('#sg, #pi'), 17.0, 20.9, 2);
      tl.to({}, { duration: 0.01 }, dur + 0.3);
    },
  };
})(window);
