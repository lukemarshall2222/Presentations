/* F19 · Types flow down */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.FET, { t, term, flags } = D;
  const TW = O.TW, TW_T = O.TW_T, len = O.len;
  const S = 18, CW = S * 0.6, X = 110, IND = 26;
  const L = [{ flag: 'α : ∗', n: '(a)', f: 11 }, { flag: 'f : α → α', n: '(b)', f: 12 }, { flag: 'x : α', n: '(c)', f: 13 },
    { line: 'fx : α', n: '(1)', why: '(appl)', whyc: 'a' }, { line: 'f(fx) : α', n: '(2)', why: '(appl)', whyc: 'a' }, { close: 1 },
    { line: 'λx : α. f(fx) :', n: '(l)', why: '(abst)', whyc: 'b' }, { close: 1 },
    { line: 'λf : α → α. λx : α. f(fx) :', n: '(m)', why: '(abst)', whyc: 'b' }, { close: 1 },
    { line: TW + ' :', n: '(n)', why: '(abst2)', whyc: 'f' }];
  // the three types that flow down: [depth, row, line text, type]
  const TY = [[2, 5, 'λx : α. f(fx) :', 'α → α'], [1, 6, 'λf : α → α. λx : α. f(fx) :', '(α → α) → α → α'], [0, 7, TW + ' :', TW_T]];
  const pos = ([d, r, src]) => [X + d * IND + 12 + (len(src) + 1) * CW, 70 + r * 42];
  const GX = 150, GY = 80; // where the remembered guess floats in from (offset)

  G.SCENES.F19 = {
    title: 'Types flow down',
    defaults: { duration: 18.8, cues: { x: 2.32, f: 5.6, pi: 10.32, done: 15.36 } },
    svg: () =>
      `<g id="fl">${flags(X, 70, L, { s: S, lh: 42, whyX: 940 })}</g>` +
      TY.map((r, k) => { const [x, y] = pos(r); return `<g id="q${k}">${t(x, y, '?', { s: S, c: 'a', m: 1, w: 700 })}</g><g id="ty${k}">${term(x, y, r[3], { s: S, type: true })}</g>`; }).join('') +
      (() => { const [x, y] = pos(TY[2]); return `<g id="guess" opacity="0">${term(x, y, TW_T, { s: S, type: true, twires: false })}</g>`; })() +
      `<g id="arw"><line x1="38" y1="200" x2="38" y2="372" stroke="#b39dff" stroke-width="2" stroke-linecap="round"/><polygon points="38,382 32,370 44,370" fill="#b39dff"/></g>` +
      `<g id="done">${t(500, 420, 'the guess from earlier, now derived ✓', { a: 'middle', s: 17, c: 'g', w: 700 })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 18.8;
      const it = f => [...$$(`#fl .sf[data-f="${f}"]`)];
      // close a flag: its box and pole flash, then the pole dims a little
      const close = (f, w) => {
        const [fl, pole] = it(f), r = fl.querySelector('rect'), ln = pole.querySelector('line');
        tl.to(r, { attr: { 'stroke-width': 3.6 }, duration: 0.25, yoyo: true, repeat: 1 }, w);
        tl.to(ln, { attr: { 'stroke-width': 4.5 }, stroke: '#ebe7e0', duration: 0.3, yoyo: true, repeat: 1 }, w + 0.1);
        sfx('tick', w, 0.35);
      };
      // a type slides down from the line above into the empty '?' spot
      const flow = (k, w) => {
        tl.to($(`#q${k}`), { opacity: 0, y: 8, duration: 0.25 }, w - 0.1);
        tl.from($$(`#ty${k} .gl`), { y: -42, opacity: 0, duration: 0.55, ease: 'power2.out', stagger: 0.02 }, w);
        sfx('whoosh', w, 0.35);
      };
      const gl = (k, i) => $(`#ty${k} .gl[data-i="${i}"]`);

      // "the types flow back down"
      A.arrow(tl, $('#arw'), 0.4, 0.8);
      A.pulse(tl, $('#q2 text'), 0.2, 9.6, { to: 0.4 });
      tl.to($$('#q0 text, #q1 text'), { scale: 1.4, transformOrigin: '50% 60%', duration: 0.25, yoyo: true, repeat: 1, stagger: 0.2 }, at('down.', 1, 1.36) - 0.2);

      // step 1: close x : α — the line gains α → α
      close(13, cue.x);
      const g1 = at('gives', cue.x, 3.68);
      flow(0, g1);
      tl.to(gl(0, 2), { fill: '#6aa9ff', scale: 1.4, transformOrigin: '50% 60%', duration: 0.25, yoyo: true, repeat: 1 }, g1 + 0.6);
      sfx('pop', g1 + 0.6, 0.3);

      // step 2: close f : α → α — (α → α) → α → α
      close(12, cue.f);
      const g2 = at('gives', cue.f, 6.96);
      flow(1, g2);
      tl.to(gl(1, 8), { fill: '#6aa9ff', scale: 1.4, transformOrigin: '50% 60%', duration: 0.25, yoyo: true, repeat: 1 }, g2 + 0.7);
      sfx('pop', g2 + 0.7, 0.3);

      // step 3: close α : ∗ — the type is wrapped in a Π
      const cp = cue.pi;
      close(11, at('closing', cp, 10.68));
      const tn = at('turns', cp, 11.92);
      flow(2, tn);
      const pi = at('pi:', tn, 12.84);
      tl.to([0, 1, 2, 3, 4, 5].map(i => gl(2, i)).filter(Boolean), { scale: 1.35, transformOrigin: '50% 60%', duration: 0.22, yoyo: true, repeat: 1, stagger: 0.03 }, pi - 0.15);
      sfx('shimmer', pi, 0.35);
      A.wires(tl, $('#ty2'), at('every', pi, 13.68) - 0.2, { only: 'type', d: 0.45, stagger: 0.1 });

      // step 4: the guess from earlier floats in and locks on
      const cd = cue.done, lock = at('guessed,', cd, 16.96);
      tl.fromTo($('#guess'), { x: GX, y: GY, opacity: 0 }, { opacity: 0.45, duration: 0.4, immediateRender: false }, cd);
      tl.to($('#guess'), { x: 0, y: 0, duration: lock - cd - 0.3, ease: 'power2.inOut' }, cd + 0.2);
      tl.to($('#guess'), { opacity: 0, duration: 0.25 }, lock - 0.1);
      tl.to($$('#ty2 .gl'), { fill: '#5fd99a', duration: 0.25, yoyo: true, repeat: 1, repeatDelay: 0.3 }, lock - 0.1);
      sfx('chime', lock - 0.1, 0.4);
      A.fadeUp(tl, $('#done'), at('now', lock, 17.76) - 0.2, { y: 10 });

      // gentle life: the Π of the new type breathes
      A.pulse(tl, gl(2, 0), 14.4, 1.6, { to: 0.6 });
      tl.to({}, { duration: 0.01 }, dur + 0.3);
    },
  };
})(window);
