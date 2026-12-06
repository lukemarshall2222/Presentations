/* F15 · (abst) moves a declaration */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.OWF, { t, term, shelf, line } = D;
  const NS = 'http://www.w3.org/2000/svg';
  const CONC = 'λz : α. yz : α → β';
  const ann = O.at(450, CONC, 3, 30, 'start');            // the ':' of the λ's annotation
  const rh = 18 * 2.05;
  const zRow = y0 => y0 + 34 + rh;                          // top of the z tag on a shelf at y0
  const zBase = y0 => zRow(y0) + rh * 0.5 + 18 * 0.05;      // baseline of its text

  G.SCENES.F15 = {
    title: '(abst) moves a declaration',
    defaults: { duration: 20.64, cues: { bar: 8.64, move: 9.8, caption: 18.08 } },
    svg: () =>
      `<g id="sh1">${shelf(60, 50, 300, ['y : α → β', 'z : α'], { s: 18 })}</g>` +
      `<g id="tu">${t(400, 118, '⊢', { s: 30, c: 'd', m: 1 })}</g>` +
      `<g id="pr">${term(450, 118, 'yz : β', { s: 30 })}</g>` +
      `<g id="bar">${line(60, 210, 860, 210, 'i', { sw: 2 })}</g>` +
      `<g id="rn">${t(875, 216, '(abst)', { s: 16, c: 'b', w: 800 })}</g>` +
      `<g id="sh2">${shelf(60, 250, 300, ['y : α → β', ['z : α', { gone: 1 }]], { s: 18 })}</g>` +
      // the z tag as it stood before it left (fades to reveal the empty slot)
      `<g id="was"><rect x="70" y="${zRow(250).toFixed(1)}" width="${(5 * 10.8 + 22).toFixed(1)}" height="${(rh - 7).toFixed(1)}" rx="6" fill="#16181d" stroke="#4a5263" stroke-width="1.5"/>` +
        term(81, +zBase(250).toFixed(1), 'z : α', { s: 18, wires: false }) + '</g>' +
      `<g id="tl2">${t(400, 318, '⊢', { s: 30, c: 'd', m: 1 })}</g>` +
      `<g id="cc">${term(450, 318, CONC, { s: 30, wires: false })}</g>` +
      `<path id="arc" d="M200 145 C380 150 420 230 ${ann} 290" fill="none" stroke="#6aa9ff" stroke-width="2.2"/>` +
      `<g id="k1">${t(700, 380, 'the context shrinks by one;', { a: 'middle', s: 15, c: 'd' })}</g>` +
      `<g id="k2">${t(700, 402, 'the type grows an arrow', { a: 'middle', s: 15, c: 'd' })}</g>` +
      `<g id="q1">${t(500, 480, 'above the line, z is free: the context must type it', { a: 'middle', s: 16 })}</g>` +
      `<g id="q2">${t(500, 510, 'below the line, z is bound: its λ carries the type', { a: 'middle', s: 16, c: 'b' })}</g>` +
      `<g id="fx"></g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 20.64;
      const cg = i => $(`#cc .gl[data-i="${i}"]`);
      const cgs = (...ii) => ii.map(cg).filter(Boolean);

      // the flying tag: a clone of the top shelf's z declaration, made before any tween touches it
      const zRect = $$('#sh1 > rect')[2], zTerm = $$('#sh1 > g')[1];
      const fly = document.createElementNS(NS, 'g');
      [zRect, zTerm].forEach(e => { const c = e.cloneNode(true); c.removeAttribute('style'); fly.appendChild(c); });
      $('#fx').appendChild(fly);
      // it follows the blue arc, scaling up to the conclusion's size; anchor = left edge of 'z' on its baseline
      const arc = $('#arc'), L = arc.getTotalLength(), k = 30 / 18;
      const ax = 81, ay = zBase(50), bx = 468, by = 318;
      const p0 = arc.getPointAtLength(0), p1 = arc.getPointAtLength(L);
      const o0 = [ax - p0.x, ay - p0.y], o1 = [bx - p1.x, by - p1.y];
      const st = { p: 0 };
      const put = p => {
        const q = arc.getPointAtLength(L * p), X = q.x + o0[0] * (1 - p) + o1[0] * p, Y = q.y + o0[1] * (1 - p) + o1[1] * p;
        const K = (1 + (k - 1) * p) * (1 + 0.15 * Math.sin(Math.PI * p));
        fly.setAttribute('transform', `translate(${X.toFixed(2)} ${Y.toFixed(2)}) scale(${K.toFixed(4)}) translate(${-ax} ${(-ay).toFixed(2)})`);
      };
      put(0); fly.style.opacity = 0;

      // opening: the premiss, z free in yz
      tl.from($$('#sh1 > rect')[0], { opacity: 0, y: 16, duration: 0.6, ease: 'power2.out' }, 0.1);
      A.fadeIn(tl, $('#sh1 > text'), 0.3, 0.4);
      tl.from([...$$('#sh1 > rect').slice(1), ...$$('#sh1 > g')], { opacity: 0, x: -14, duration: 0.4, stagger: 0.12, ease: 'back.out(2)' }, 0.5);
      A.fadeIn(tl, $('#tu'), 1.0, 0.3);
      A.typeTerm(tl, $('#pr'), 1.1, { per: 0.07 });
      A.wires(tl, $('#pr'), 1.6);
      const zf = at('z', 3, 3.68);
      tl.to($('#pr .gl[data-i="1"]'), { scale: 1.4, fill: '#ffffff', transformOrigin: '50% 60%', duration: 0.25, yoyo: true, repeat: 1 }, zf);
      tl.to($$('#pr .stub')[1], { rotation: 14, svgOrigin: `${O.at(450, 'yz : β', 1, 30, 'start')} 94`, duration: 0.15, yoyo: true, repeat: 5 }, at('free', zf, 4.32));
      tl.to(zRect, { attr: { stroke: '#9aa3b5', 'stroke-width': 3 }, duration: 0.3, yoyo: true, repeat: 1 }, at('context', zf, 6.52));
      sfx('blip', at('context', zf, 6.52), 0.3);

      // step 1: the (abst) bar
      const cb = cue.bar;
      A.draw(tl, $('#bar line'), cb, { d: 0.6, ease: 'power2.out' });
      A.pop(tl, $('#rn'), cb + 0.45);
      sfx('snip', cb + 0.1, 0.35);

      // step 2: the declaration moves off the shelf and into the λ
      const cm = cue.move;
      tl.from($$('#sh2 > rect')[0], { opacity: 0, y: -14, duration: 0.5, ease: 'power2.out' }, cm);
      A.fadeIn(tl, [$('#sh2 > text'), ...$$('#sh2 > rect').slice(1), ...$$('#sh2 > g'), $('#was')], cm + 0.15, 0.4);
      A.fadeIn(tl, $('#tl2'), cm + 0.3, 0.3);
      tl.from([cg(0), ...cgs(6, 8, 9, 11, 17)], { opacity: 0, duration: 0.01, stagger: 0.07 }, cm + 0.4);
      const t0 = at('moves:', cm, 10.72), d = 2.2;
      // lift
      tl.to(zRect, { opacity: 0.35, duration: 0.3 }, t0);
      tl.to(zTerm, { opacity: 0.35, duration: 0.3 }, t0);
      tl.set(fly, { opacity: 1 }, t0 - 0.001);
      tl.fromTo(st, { p: 0 }, { p: 1, duration: d, ease: 'power1.inOut', onUpdate: () => put(st.p) }, t0);
      tl.to(fly.querySelector('rect'), { opacity: 0, duration: 0.5 }, t0 + d - 0.6);
      tl.to(fly.querySelectorAll('.gl'), { fill: '#b39dff', duration: 0.5 }, t0 + d - 0.8);
      tl.to(fly, { opacity: 0, duration: 0.15 }, t0 + d);
      A.draw(tl, arc, t0, { d, ease: 'power1.inOut' });
      tl.set(arc, { strokeDasharray: '6 5', strokeDashoffset: 0 }, t0 + d + 0.01);
      sfx('whoosh', t0 + 0.1, 0.4);
      // the slot it left on the shelf: the context shrinks
      tl.to($('#was'), { opacity: 0, duration: 0.5 }, at('off', cm, 11.64));
      // it lands as the annotation
      tl.from(cgs(1, 2, 3, 4, 5), { opacity: 0, duration: 0.12 }, t0 + d - 0.08);
      tl.to(cgs(1, 3, 5), { scale: 1.3, transformOrigin: '50% 60%', duration: 0.2, yoyo: true, repeat: 1 }, t0 + d + 0.05);
      sfx('pop', t0 + d, 0.45);
      tl.to([zRect, zTerm], { opacity: 1, duration: 0.6 }, t0 + d + 0.4);

      // the context shrinks by one; the type grows an arrow
      const sh = at('The', 13.5, 14.08);
      A.fadeUp(tl, $('#k1'), sh);
      tl.to($$('#sh2 > rect')[2], { attr: { 'stroke-width': 3 }, duration: 0.3, yoyo: true, repeat: 1 }, at('shrinks', sh, 14.88));
      A.fadeUp(tl, $('#k2'), at('and', 15.6, 16.12));
      const gr = at('grows', 15.6, 16.8);
      tl.from(cg(17), { x: -4 * 18, duration: 0.5, ease: 'power2.inOut' }, gr - 0.1);
      tl.from(cgs(13, 15), { opacity: 0, scale: 0, transformOrigin: '50% 60%', duration: 0.4, stagger: 0.1, ease: 'back.out(2.5)' }, gr + 0.2);
      sfx('pop', gr + 0.25, 0.35);

      // step 3: free above, bound below
      const cc = cue.caption;
      A.fadeUp(tl, $('#q1'), cc);
      tl.to($('#pr .gl[data-i="1"]'), { scale: 1.4, transformOrigin: '50% 60%', duration: 0.25, yoyo: true, repeat: 1 }, at('above', cc, 18.48));
      const bd = at('bound', cc, 19.72);
      A.fadeUp(tl, $('#q2'), bd - 0.2);
      tl.to(cgs(1, 9), { scale: 1.4, fill: '#6aa9ff', transformOrigin: '50% 60%', duration: 0.25, yoyo: true, repeat: 1 }, bd);

      // gentle life
      A.pulse(tl, arc, 13.6, 6.8, { to: 0.45 });
      A.bob(tl, $('#rn'), 9.6, 10.6, 2);
      tl.to({}, { duration: 0.01 }, dur + 1.2);
    },
  };
})(window);
