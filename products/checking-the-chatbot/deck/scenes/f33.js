/* F33 · What three couriers buy */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, line, courier } = D;
  const x0 = 140, y0 = 70, W = 560, H = 380, ymin = 97, ymax = 100;
  const X = r => x0 + W * r / 100, Y = s => y0 + H - H * (s - ymin) / (ymax - ymin);
  // [recall, soundness, label, colour, label offset]
  const P = {
    one: [28.0, 98.4, 'single translation', 'g'],
    two: [16.9, 99.2, '3 translations, 2/3', 'g', [12, 5]],
    three: [14.9, 99.4, '3 translations, 3/3', 'g', [8, -12]],
    llm: [32.4, 98.2, 'LLM judges 3/3', 'v'],
  };
  const dot = (id, [r, s, l, c, off]) => {
    const [dx, dy] = off || [11, 4];
    return `<g id="${id}"><circle cx="${X(r).toFixed(1)}" cy="${Y(s).toFixed(1)}" r="9" fill="${D.col(c)}"/>` +
      `<g class="lab">${t((X(r) + dx).toFixed(1), (Y(s) + dy).toFixed(1), l, { s: 11.5, c, w: 600 })}</g></g>`;
  };
  // the dashed arrow single → 3/3, bowed left so it passes clear of the 2/3 dot (the sketch's straight one grazes it)
  const ARC = [[291, 263], [192, 228], [219, 160]], ARC_M = [[X(28.0), Y(98.4)], [192, 228], [X(14.9), Y(99.4)]];
  const lerp = (a, b, u) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
  const quad = (a, b, c, u) => lerp(lerp(a, b, u), lerp(b, c, u), u);
  const arcArrow = () => {
    const [p0, p1, p2] = ARC, ang = Math.atan2(p2[1] - p1[1], p2[0] - p1[0]), h = 11;
    const hd = [[p2[0], p2[1]], [p2[0] - h * Math.cos(ang - 0.45), p2[1] - h * Math.sin(ang - 0.45)], [p2[0] - h * Math.cos(ang + 0.45), p2[1] - h * Math.sin(ang + 0.45)]];
    const e = [p2[0] - 7 * Math.cos(ang), p2[1] - 7 * Math.sin(ang)];
    return `<path d="M${p0[0]} ${p0[1]} Q${p1[0]} ${p1[1]} ${e[0].toFixed(1)} ${e[1].toFixed(1)}" fill="none" stroke="#5fd99a" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="6 6"/>` +
      `<polygon points="${hd.map(q => q.map(n => n.toFixed(1)).join(',')).join(' ')}" fill="#5fd99a"/>`;
  };

  G.SCENES.F33 = {
    title: 'What three couriers buy',
    defaults: { duration: 27.28, cues: { three: 8.72, vote: 16.72, bow: 24.992 } },
    svg: () => {
      let ax = `<g id="ax">${line(x0, y0 + H, x0 + W, y0 + H, 'd')}${line(x0, y0, x0, y0 + H, 'd')}</g><g id="ticks">`;
      [0, 25, 50, 75, 100].forEach(v => { ax += t(X(v), y0 + H + 16, String(v), { a: 'middle', s: 11, c: 'd' }); });
      [97, 98, 99, 100].forEach(v => { ax += t(x0 - 8, Y(v) + 4, String(v), { a: 'end', s: 11, c: 'd' }); });
      ax += `</g><g id="xl">${t(x0 + W / 2, y0 + H + 34, 'recall: correct answers approved (%)', { a: 'middle', s: 12, c: 'd' })}</g>` +
        `<g id="yl">${t(x0 - 40, y0 + H / 2, 'soundness (%)', { a: 'middle', s: 12, c: 'd', r: -90 })}</g>` +
        `<g id="l99">${line(x0, Y(99), x0 + W, Y(99), 'g', { dash: 1, sw: 1.5 })}${t(x0 + W, Y(99) - 6, '99% line', { a: 'end', s: 11, c: 'g', w: 700 })}</g>`;
      return `<g id="zoom">${ax}` +
        dot('dLlm', P.llm) + dot('dOne', P.one) +
        `<g id="arr">${arcArrow()}</g>` +
        dot('dThree', P.three) + dot('dTwo', P.two) +
        `<circle id="mover" cx="${X(P.one[0]).toFixed(1)}" cy="${Y(P.one[1]).toFixed(1)}" r="9" fill="#5fd99a" opacity="0"/>` + '</g>' +
        `<g id="b1">${box(740, 90, 230, 140, 'g', { fo: 0.08 })}<g class="h">${t(756, 118, '1 → 3 translations', { s: 15, c: 'g', w: 800 })}</g>` +
          `<g class="r0">${t(756, 146, 'soundness 98.4 → 99.4%', { s: 13, m: 1, c: 'i' })}</g><g class="r1">${t(756, 170, 'FP rate    4.8 → 1.8%', { s: 13, m: 1, c: 'i' })}</g>` +
          `<g class="r2">${t(756, 194, 'recall    28.0 → 14.9%', { s: 13, m: 1, c: 'd' })}</g></g>` +
        `<g id="b2">${box(740, 250, 230, 110, 'a', { fo: 0.08 })}<g class="h">${t(756, 278, 'vote 3/3 → 2/3', { s: 15, c: 'a', w: 800 })}</g>` +
          `<g class="r0">${t(756, 306, 'recall    14.9 → 16.9%', { s: 13, m: 1, c: 'i' })}</g><g class="r1">${t(756, 330, 'soundness 99.4 → 99.2%', { s: 13, m: 1, c: 'd' })}</g></g>` +
        `<g id="c0">${courier(820, 430)}</g><g id="c1">${courier(860, 440)}</g><g id="c2">${courier(900, 430)}</g>` +
        `<g id="bow">${t(860, 490, 'take a bow', { a: 'middle', s: 13, c: 'v', w: 700 })}</g>`;
    },

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 27.28;
      // zoom into ARc's corner: the plot grows out of its top-left corner
      tl.from($('#zoom'), { scale: 0.25, opacity: 0, svgOrigin: `${x0} ${y0}`, duration: 1.0, ease: 'power3.out' }, 0.1);
      sfx('whoosh', 0.1, 0.45);
      tl.from($('#l99 line'), { scaleX: 0, transformOrigin: '0% 50%', duration: 0.8 }, 0.9);

      // single translation, then the LLM judges beside it
      const sg = at('single', 1, 2.0);
      tl.from($('#dOne circle'), { y: -50, opacity: 0, duration: 0.55, ease: 'bounce.out' }, sg);
      tl.from($('#dOne .lab'), { opacity: 0, x: -5, duration: 0.3 }, sg + 0.4);
      sfx('pop', sg, 0.45);
      tl.to($('#dOne circle'), { scale: 1.5, transformOrigin: '50% 50%', duration: 0.2, yoyo: true, repeat: 1 }, at('ninety-eight', sg, 3.92));
      const jd = at('three', sg, 6.56);
      tl.from($('#dLlm circle'), { y: -50, opacity: 0, duration: 0.55, ease: 'bounce.out' }, jd);
      tl.from($('#dLlm .lab'), { opacity: 0, x: -5, duration: 0.3 }, jd + 0.4);
      sfx('pop', jd, 0.4);

      // three couriers: the dot travels up along the arrow to 3/3
      const th = cue.three;
      const fx = X(P.one[0]), fy = Y(P.one[1]);
      // the dashed curve draws on (a growing sub-curve) while the dot rides the matching curve
      const [a0, a1, a2] = ARC, [m0, m1, m2] = ARC_M, path = $('#arr path'), mv = $('#mover'), st = { u: 0 }, dFull = path.getAttribute('d');
      tl.set(mv, { opacity: 1 }, th + 0.3);
      tl.to(st, { u: 1, duration: 1.2, ease: 'power2.inOut', onUpdate: () => {
        const u = st.u;
        if (u >= 1) path.setAttribute('d', dFull); else path.setAttribute('d', `M${a0[0]} ${a0[1]} Q${lerp(a0, a1, u).map(n => n.toFixed(1)).join(' ')} ${quad(a0, a1, a2, u).map(n => n.toFixed(1)).join(' ')}`);
        const [qx, qy] = quad(m0, m1, m2, u);
        mv.setAttribute('transform', `translate(${(qx - fx).toFixed(1)} ${(qy - fy).toFixed(1)})`);
      } }, th + 0.3);
      tl.from($('#arr'), { opacity: 0, duration: 0.05 }, th + 0.3);
      tl.from($('#arr polygon'), { opacity: 0, scale: 0, transformOrigin: '50% 50%', duration: 0.25, ease: 'back.out(3)' }, th + 1.4);
      tl.set(mv, { opacity: 0 }, th + 1.5);
      tl.from($('#dThree circle'), { opacity: 0, duration: 0.01 }, th + 1.5);
      tl.from($('#dThree circle'), { scale: 1.8, transformOrigin: '50% 50%', duration: 0.4, ease: 'back.out(3)' }, th + 1.5);
      tl.from($('#dThree .lab'), { opacity: 0, y: 5, duration: 0.35 }, th + 1.6);
      sfx('whoosh', th + 0.3, 0.4);
      sfx('chime', th + 1.5, 0.45);
      tl.to($('#dOne'), { opacity: 0.6, duration: 0.4 }, th + 0.3);

      tl.from($('#b1'), { x: 40, opacity: 0, duration: 0.5, ease: 'back.out(1.6)' }, th + 0.6);
      A.type(tl, $('#b1 .h text'), th + 0.8, { d: 0.6 });
      A.type(tl, $('#b1 .r0 text'), th + 1.6, { d: 0.9 });
      const fp = at('four', th, 13.28);
      A.type(tl, $('#b1 .r1 text'), fp - 0.2, { d: 2.4 });
      tl.to($('#b1 .r1 text'), { attr: { fill: '#5fd99a' }, duration: 0.3 }, at('one', fp, 15.36));
      sfx('type', fp - 0.2, 0.3);
      A.type(tl, $('#b1 .r2 text'), at('eight', fp + 1, 15.84) + 0.4, { d: 0.8 });

      // relax the vote: the dot slides down to 2/3
      const v = cue.vote;
      const ux = X(P.two[0]), uy = Y(P.two[1]);
      const st2 = { u: 0 }, sx = X(P.three[0]), sy = Y(P.three[1]);
      tl.set(mv, { opacity: 1 }, v + 0.6);
      tl.to(st2, { u: 1, duration: 0.8, ease: 'back.out(1.5)', onUpdate: () => {
        const qx = sx + (ux - sx) * st2.u, qy = sy + (uy - sy) * st2.u;
        mv.setAttribute('transform', `translate(${(qx - fx).toFixed(1)} ${(qy - fy).toFixed(1)})`);
      } }, v + 0.6);
      tl.set(mv, { opacity: 0 }, v + 1.4);
      tl.from($('#dTwo circle'), { opacity: 0, duration: 0.01 }, v + 1.4);
      tl.from($('#dTwo .lab'), { opacity: 0, x: -5, duration: 0.35 }, v + 1.4);
      sfx('tick', v + 0.6, 0.45);
      tl.from($('#b2'), { x: 40, opacity: 0, duration: 0.5, ease: 'back.out(1.6)' }, v + 0.1);
      A.type(tl, $('#b2 .h text'), v + 0.3, { d: 0.6 });
      A.type(tl, $('#b2 .r0 text'), at('recall', v, 19.68) - 0.4, { d: 0.9 });
      A.type(tl, $('#b2 .r1 text'), at('soundness', v, 21.04) - 0.3, { d: 0.9 });
      // the operator's dial: the two boxes pulse in turn
      const dial = at('dial', v, 22.72);
      tl.to($$('#b1 rect, #b2 rect'), { attr: { 'stroke-width': 4 }, duration: 0.2, stagger: 0.25, yoyo: true, repeat: 1 }, dial);
      sfx('blip', dial, 0.4);

      // the three couriers take a bow
      const b = cue.bow;
      ['#c0', '#c1', '#c2'].forEach((c, i) => {
        tl.from($(c), { y: 40, opacity: 0, duration: 0.45, ease: 'back.out(2)' }, b - 0.2 + i * 0.12);
      });
      sfx('pop', b - 0.2, 0.45);
      A.fadeUp(tl, $('#bow'), b + 0.4);
      const bw = at('bow', b, 26.56);
      [[820, 430], [860, 440], [900, 430]].forEach(([x, y], i) => {
        tl.to($(`#c${i}`), { rotation: 28, svgOrigin: `${x} ${y + 12}`, duration: 0.3, yoyo: true, repeat: 1, ease: 'power2.inOut' }, bw - 0.5 + i * 0.08);
      });
      sfx('chime', bw - 0.3, 0.45);
      // idle
      tl.to($('#dThree circle'), { scale: 1.25, transformOrigin: '50% 50%', duration: 0.7, yoyo: true, repeat: 5, ease: 'sine.inOut' }, th + 2.2);
      A.bob(tl, $('#b1'), th + 4, dur - th - 5.6, 2);
    },
  };
})(window);
