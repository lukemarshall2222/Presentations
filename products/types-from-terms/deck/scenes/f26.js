/* F26 · Pause and try: modus ponens */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.TFM, { t, term, logic, ring } = D;
  const RX = 880, RY = 120, RR = 28, RC = 2 * Math.PI * RR;
  const GOAL = '? : A → (A → B) → B', ANS = 'λx : A. λf : A → B. f x', COMP = 'λf : A → B. λg : B → C. λa : A. g (f a)';

  G.SCENES.F26 = {
    title: 'Pause and try: modus ponens',
    defaults: { duration: 30.31, cues: { pause: 10.72, reveal: 14.55, bonus: 25.03 } },
    svg: () =>
      `<g id="lg">${logic(500, 70, 'A ⇒ ((A ⇒ B) ⇒ B)', { s: 26, a: 'middle' })}</g>` +
      `<g id="goal">${term(500, 140, GOAL, { s: 26, a: 'middle', wires: false, mark: { 0: 'a' } })}</g>` +
      // the countdown: three D.ring faces (3, 2, 1) swapping, each one's arc draining a third
      [3, 2, 1].map(k => `<g id="rg${k}" opacity="0">${ring(RX, RY, k, { r: RR })}</g>`).join('') +
      `<g id="rl">${t(RX, RY + RR + 20, 'pause', { a: 'middle', s: 13, c: 'a' })}</g>` +
      `<g id="ans">${term(500, 230, ANS, { s: 28, a: 'middle' })}</g>` +
      `<g id="ok">${O.yes(720, 234, 26)}</g>` +
      `<g id="cap">${t(500, 275, 'using an implication is applying a function', { a: 'middle', s: 15, c: 'g' })}</g>` +
      `<g id="lg2">${logic(500, 370, '(A ⇒ B) ⇒ ((B ⇒ C) ⇒ (A ⇒ C))', { s: 20, a: 'middle' })}</g>` +
      `<g id="cmp">${term(500, 425, COMP, { s: 22, a: 'middle' })}</g>` +
      `<g id="cap2">${t(500, 470, 'chaining implications is function composition', { a: 'middle', s: 15, c: 'g' })}</g>`,

    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = (n && n.duration) || 30.31;
      const gl = (root, i) => $(`${root} .gl[data-i="${i}"]`);
      const show = (el, tt) => tl.from(el, { opacity: 0, scale: 1.6, transformOrigin: '50% 50%', duration: 0.2, ease: 'power2.out' }, tt);

      // "Try one." The statement writes itself as it is read
      A.fadeIn(tl, $('#lg'), 0.1, 0.3);
      A.type(tl, $('#lg text'), 0.1, { d: 4.6 });
      sfx('type', 0.15, 0.25);

      // "Find a term of type A to, A to B, to B": the amber ? first, then the type glyph by glyph as it is said
      const find = at('Find', 4, 6.08);
      A.pop(tl, gl('#goal', 0), find - 0.1, { from: 0.3 });
      sfx('pop', find - 0.05, 0.4);
      const W = (n ? n.words : []).filter(w => w.s > find + 0.5 && w.s < cue.pause);
      const wt = (k, fb) => (W[k] ? W[k].s : fb);   // words after "Find a term of": type A to, A to B, to B
      const plan = { 2: wt(1, 6.96), 4: wt(2, 7.36), 6: wt(3, 7.84), 8: wt(4, 8.48), 9: wt(4, 8.48), 11: wt(5, 8.72), 13: wt(6, 8.96), 14: wt(6, 8.96), 16: wt(7, 9.6), 18: wt(8, 9.76) };
      Object.entries(plan).forEach(([i, tt]) => show(gl('#goal', i), tt - 0.05));

      // "Pause here." The ring arrives full, then counts 3, 2, 1 through the silence, its arc draining
      const p = cue.pause;
      const arc = k => $$(`#rg${k} circle`)[1];
      tl.set(arc(3), { attr: { 'stroke-dasharray': `${RC.toFixed(1)} 999` } }, 0);
      tl.fromTo($('#rg3'), { opacity: 0, scale: 0.3, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: 0.4, ease: 'back.out(2)', immediateRender: false }, p);
      A.fadeIn(tl, $('#rl'), p + 0.1, 0.35);
      sfx('pop', p, 0.4);
      const c0 = at('here', p, 11.04) + 0.45, c1 = cue.reveal - 0.05, step = (c1 - c0) / 3;
      [3, 2, 1].forEach((k, j) => {
        const tk = c0 + j * step, a = arc(k);
        if (k !== 3) {
          tl.set(a, { attr: { 'stroke-dasharray': `${(RC * k / 3).toFixed(1)} 999` } }, 0);
          tl.fromTo($(`#rg${k}`), { opacity: 0, scale: 1.3, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: 0.15, ease: 'power2.out', immediateRender: false }, tk);
        }
        tl.to(a, { attr: { 'stroke-dasharray': `${(RC * (k - 1) / 3).toFixed(1)} 999` }, duration: step, ease: 'none' }, tk);
        if (k !== 1) tl.to($(`#rg${k}`), { opacity: 0, duration: 0.1 }, tk + step - 0.05);
        sfx('tick', tk, 0.45);
      });
      // the open goal breathes while you think
      tl.to(gl('#goal', 0), { scale: 1.35, transformOrigin: '50% 50%', duration: 0.45, yoyo: true, repeat: 5, ease: 'sine.inOut' }, c0);
      tl.to($('#rg1'), { scale: 0.3, opacity: 0, transformOrigin: '50% 50%', duration: 0.3, ease: 'power2.in' }, c1);
      tl.to($('#rl'), { opacity: 0, duration: 0.3 }, c1);

      // the answer types in as it is said: λx : A. (a proof x of A) · λf : A → B. (a function f from A to B) · f x (apply f to x)
      const r = cue.reveal;
      const t1 = at('Take', r - 0.1, 14.55), t1e = at('A', r, 16.07);
      [0, 1, 3, 5, 6].forEach((i, j) => show(gl('#ans', i), t1 + (t1e - t1) * j / 4));
      const t2 = at('function', r, 16.87), t2e = at('B', t2, 18.91);
      [8, 9, 11, 13, 15, 17, 18].forEach((i, j) => show(gl('#ans', i), t2 + (t2e - t2) * j / 6));
      sfx('type', t1, 0.3); sfx('type', t2, 0.3);
      const ap = at('Apply', r, 19.67);
      show(gl('#ans', 20), at('f', ap, 20.07) - 0.05);
      show(gl('#ans', 22), at('x', ap, 20.71) - 0.05);
      A.wires(tl, $('#ans'), at('x', ap, 20.71) + 0.15, { d: 0.5 });
      const ok = at('x', ap, 20.71) + 0.55;
      A.pop(tl, $('#ok'), ok);
      sfx('ding', ok, 0.45);
      tl.to(gl('#goal', 0), { attr: { fill: D.col('g') }, duration: 0.3, yoyo: true, repeat: 1, repeatDelay: 0.6 }, ok);
      A.fadeUp(tl, $('#cap'), at('Using', ap, 21.59) - 0.1, { y: 6, d: 0.45 });
      // "applying": the f x glows
      tl.to([gl('#ans', 20), gl('#ans', 22)], { scale: 1.3, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1 }, at('applying', ap, 23.35));

      // bonus: chaining implications is composition, g after f
      const b = cue.bonus;
      tl.from($('#lg2'), { y: 14, opacity: 0, duration: 0.5, ease: 'power2.out' }, b);
      sfx('whoosh', b, 0.3);
      const comp = at('function', b, 27.47);
      A.typeTerm(tl, $('#cmp'), comp - 0.1, { per: 0.035 });
      sfx('type', comp - 0.1, 0.25);
      A.wires(tl, $('#cmp'), comp + 0.9, { d: 0.45, stagger: 0.06 });
      A.fadeUp(tl, $('#cap2'), at('composition', b, 27.75) + 0.3, { y: 6, d: 0.4 });
      // "g after f": g lights, then f
      const gi = [...COMP].lastIndexOf('g'), fi = [...COMP].lastIndexOf('f');
      tl.to(gl('#cmp', gi), { scale: 1.45, transformOrigin: '50% 50%', duration: 0.22, yoyo: true, repeat: 1 }, at('g', b, 28.87) - 0.05);
      tl.to(gl('#cmp', fi), { scale: 1.45, transformOrigin: '50% 50%', duration: 0.22, yoyo: true, repeat: 1 }, at('f', b + 3, 29.91) - 0.05);

      // idle
      A.bob(tl, $('#lg'), 4.8, 5.6, 2);
      A.pulse(tl, $('#rl'), p + 0.6, 2.4, { to: 0.5 });
      A.bob(tl, $('#ans'), ok + 0.5, 3.6, 2);
      A.pulse(tl, $('#ok'), ok + 0.8, 3.2, { to: 0.6 });
      tl.to({}, { duration: 0.01 }, Math.min(dur + 0.4, at('f', b + 3, 29.91) + 0.5));
    },
  };
})(window);
