/* F26 · Pause and try */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, term, badge, check } = D;
  const ANS = 'λx : α → α → γ. λy : α. λz : β. xyy';

  G.SCENES.F26 = {
    title: 'Pause and try',
    defaults: { duration: 23.52, cues: { count: 4.64, reveal: 8.827 } },
    svg: () =>
      `<g id="hd">${t(500, 66, 'pause and try', { a: 'middle', s: 18, c: 'l', w: 800 })}</g>` +
      `<g id="sub">${t(500, 98, 'find a term of this type, in the empty context', { a: 'middle', s: 15, c: 'd' })}</g>` +
      `<g id="bd">${badge(500, 170, '(α → α → γ) → α → β → γ', { s: 30 })}</g>` +
      `<g id="ring"><circle cx="500" cy="285" r="38" fill="none" stroke="#343a46" stroke-width="7"/>` +
        `<path id="arc" d="M500 247 A38 38 0 0 1 500 323 A38 38 0 0 1 500 247" fill="none" stroke="#e8c35a" stroke-width="7" stroke-linecap="round"/>` +
        ['3', '2', '1'].map(n => `<g id="n${n}">${t(500, 297, n, { a: 'middle', s: 32, c: 'l', w: 800 })}</g>`).join('') + '</g>' +
      `<g id="ans">${term(500, 410, ANS, { s: 26, a: 'middle' })}</g>` +
      `<g id="tick">${check(800, 410, 'g', 26)}</g>` +
      `<g id="why">${t(500, 455, 'x needs two α\'s, so feed it y twice; z is never used', { a: 'middle', s: 15, c: 'd' })}</g>` +
      `<g id="lg">${t(500, 495, 'as logic: if two A\'s give C, then from an A and a B, you get C', { a: 'middle', s: 15, c: 'l' })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 23.52;
      A.pop(tl, $('#hd'), 0.1, { from: 0.6 });
      A.fadeUp(tl, $('#sub'), at('Find', 0, 1.2));
      A.pop(tl, $('#bd'), at('this', 0, 2.08) - 0.1, { from: 0.7 });
      sfx('pop', at('this', 0, 2.08), 0.4);
      A.bob(tl, $('#bd'), 3, 5.6, 2);

      // the ring timer appears on "pause", then counts 3, 2, 1 through the silence
      const c = cue.count, rv = cue.reveal;
      A.pop(tl, $('#ring'), c, { from: 0.5 });
      sfx('blip', c, 0.35);
      const try_ = at('try.', c, 5.96), s0 = Math.min(try_ + 0.45, rv - 2.1), beat = (rv - 0.05 - s0) / 3;
      tl.fromTo($('#arc'), { drawSVG: '0% 100%' }, { drawSVG: '100% 100%', duration: rv - 0.05 - s0, ease: 'none' }, s0);
      [['#n2', 1], ['#n1', 2]].forEach(([id, k]) => tl.from($(id), { opacity: 0, duration: 0.01 }, s0 + k * beat));
      [['#n3', 1], ['#n2', 2], ['#n1', 3]].forEach(([id, k]) => tl.to($(id), { opacity: 0, duration: 0.01 }, s0 + k * beat));
      [0, 1, 2].forEach(k => {
        const id = ['#n3', '#n2', '#n1'][k];
        tl.fromTo($(id), { scale: 1.5 }, { scale: 1, svgOrigin: '500 286', duration: 0.35, ease: 'back.out(2)', immediateRender: false }, s0 + k * beat);
        sfx('tick', s0 + k * beat, 0.45);
      });
      // reveal: the ring dims, the answer types itself as it is spoken, wires drawing to each binder
      tl.to($('#arc'), { drawSVG: '0% 100%', attr: { stroke: '#5fd99a' }, duration: 0.5, ease: 'power2.out' }, rv);
      tl.to($('#ring'), { opacity: 0.4, duration: 0.5 }, rv + 0.6);
      sfx('chime', rv, 0.4);
      const segs = [[0, 16, at('x,', rv, 10.24) - 0.3], [16, 24, at('y,', rv, 10.72) - 0.15], [24, 32, at('z,', rv, 11.28) - 0.15],
        [32, 33, at('x', rv + 3, 12.64)], [33, 34, at('y,', rv + 3, 13.68)], [34, 35, at('twice.', rv + 3, 14.32)]];
      segs.forEach(([a, b, tm]) => {
        const gl = $$('#ans .gl').filter(g => +g.dataset.i >= a && +g.dataset.i < b);
        tl.from(gl, { opacity: 0, y: -8, duration: 0.2, stagger: 0.03 }, tm);
        const w = $$('#ans .wire').filter(g => +g.dataset.i >= a && +g.dataset.i < b);
        if (w.length) tl.from(w, { drawSVG: 0, duration: 0.5, ease: 'power1.inOut' }, tm + 0.05);
      });
      sfx('type', segs[0][2], 0.3);
      sfx('snip', segs[3][2], 0.3);
      sfx('snip', segs[5][2], 0.3);
      const tw = segs[5][2] + 0.4;
      tl.from($('#tick'), { scale: 0, opacity: 0, svgOrigin: '800 402', duration: 0.45, ease: 'back.out(3)' }, tw);
      sfx('ding', tw, 0.45);
      // z is never used: it dims for a moment
      const zu = at('Z', rv, 15.28);
      A.fadeUp(tl, $('#why'), zu - 0.1);
      tl.to($$('#ans .gl').filter(g => [24, 25, 27, 29].includes(+g.dataset.i)), { opacity: 0.3, duration: 0.35, yoyo: true, repeat: 3 }, zu);
      // as logic
      const lg = at('logic:', rv, 17.76);
      A.type(tl, $('#lg text'), lg - 0.2, { d: at('C.', lg, 22.96) - lg });
      A.bob(tl, $('#ans'), lg, dur - lg - 0.3, 2);
      tl.to({}, { duration: 0.01 }, dur + 1.1);
    },
  };
})(window);
