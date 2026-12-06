/* F07 · Twice */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.FET, { t, term, brace, pill } = D;
  const S = 26, a = i => O.at(500, O.TW, i, S);
  const L0 = 'λx : σ. F(Fx)', a0 = i => O.at(500, L0, i, 22);
  const L2 = 'D nat  →β  λf : nat → nat. λx : nat. f(fx)', S2 = 21;
  const L3 = 'D nat suc  ↠β  λx : nat. suc(suc x)', S3 = 21;
  const PL = 'one type argument, then two term arguments';
  // a small red padlock, centred on (x, y)
  const lock = (x, y) => `<path d="M${x - 5} ${y - 2} v-4 a5 5 0 0 1 10 0 v4" fill="none" stroke="#ff6b6b" stroke-width="2"/>` +
    `<rect x="${x - 8}" y="${y - 3}" width="16" height="12" rx="2.5" fill="#2a1d22" stroke="#ff6b6b" stroke-width="1.8"/>`;

  G.SCENES.F07 = {
    title: 'Twice',
    defaults: { duration: 26.72, cues: { def: 9.6, nat: 15.28, suc: 19.2, args: 23.6 } },
    svg: () =>
      `<g id="l0">${term(500, 65, L0, { s: 22, a: 'middle', ink: 'd', wires: false })}</g>` +
      `<g id="k0">${lock(a0(5), 30)}</g><g id="k1">${lock(a0(8), 30)}</g>` +
      `<g id="l0c">${t(500, 98, 'in simple types: stuck at one σ and one F', { a: 'middle', s: 14, c: 'r' })}</g>` +
      `<g id="dq">${t(228, 175, 'D ≡', { a: 'end', s: 26, m: 1 })}</g>` +
      `<g id="tw">${term(500, 175, O.TW, { s: S, a: 'middle' })}</g>` +
      `<g id="b1">${brace(a(0) - 8, a(6) + 8, 222, 'any type', 'f')}</g>` +
      `<g id="b2">${brace(a(8) - 8, a(18) + 8, 222, 'any function on it', 'b')}</g>` +
      `<g id="l2">${term(500, 310, L2, { s: S2, a: 'middle', free: false, lift: -8 })}</g>` +
      `<g id="l3">${term(450, 375, L3, { s: S3, a: 'middle', free: false })}</g>` +
      `<g id="n2">${t(705, 375, 'n ↦ n + 2', { s: 20, c: 'g', w: 700 })}</g>` +
      `<g id="pl">${pill(500 - pill.width(PL, 15) / 2, 440, PL, 'f', { s: 15 })}</g>` +
      `<g id="fx"></g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 26.72;
      const range = (x, y) => Array.from({ length: y - x + 1 }, (_, k) => x + k);
      const gls = (root, ids) => ids.map(i => $(`${root} .gl[data-i="${i}"]`)).filter(Boolean);
      const bump = (els, time, o = {}) => tl.to(els, Object.assign({ scale: 1.4, transformOrigin: '50% 60%', duration: 0.22, yoyo: true, repeat: 1 }, o), time);

      // the simply typed doubler, stuck at one σ and one F
      A.typeTerm(tl, $('#l0'), 0.3, { per: 0.07 });
      sfx('type', 0.3, 0.3);
      A.fadeUp(tl, $('#l0c'), at('only', 5.8, 6) - 0.1, { y: 8 });
      const tS = at('type', 7, 7.28) - 0.3, tF = at('function', 8.3, 8.48) - 0.3;
      A.pop(tl, $('#k0'), tS, { d: 0.4 });
      bump(gls('#l0', [5]), tS, { fill: '#ff6b6b' });
      A.pop(tl, $('#k1'), tF, { d: 0.4 });
      bump(gls('#l0', [8, 10]), tF, { fill: '#ff6b6b' });
      sfx('stamp', tS, 0.35);
      sfx('stamp', tF, 0.35);

      // abstract over both: D, a type first, then a function
      const df = cue.def;
      tl.from($$('#tw .gl'), { opacity: 0, duration: 0.01, stagger: 0.03 }, df);
      sfx('type', df, 0.3);
      const tTy = at('type', 11, 11.84) - 0.3, tFn = at('function', 12.5, 12.88) - 0.2;
      tl.from($$('#tw .twire'), { drawSVG: 0, duration: 0.6, stagger: 0.1 }, tTy);
      tl.from($('#b1 path'), { drawSVG: '50% 50%', opacity: 0, duration: 0.45 }, tTy);
      A.fadeUp(tl, $('#b1 text'), tTy + 0.15, { y: 6, d: 0.4 });
      bump(gls('#tw', [0, 1]), tTy, { fill: '#8be6d8' });
      tl.from($$('#tw .wire'), { drawSVG: 0, duration: 0.6, stagger: 0.1 }, tFn);
      tl.from($('#b2 path'), { drawSVG: '50% 50%', opacity: 0, duration: 0.45 }, tFn);
      A.fadeUp(tl, $('#b2 text'), tFn + 0.15, { y: 6, d: 0.4 });
      bump(gls('#tw', [8, 9]), tFn);
      sfx('tick', tTy, 0.3);
      sfx('tick', tFn, 0.3);
      // the old locks open: σ and F are now arguments
      tl.to($$('#k0, #k1'), { opacity: 0.3, duration: 0.4 }, at('both', 10, 10.56));
      const tD = at('D', 13.5, 14.4) - 0.1;
      A.pop(tl, $('#dq'), tD, { from: 0.4 });
      sfx('pop', tD, 0.4);

      // a reduction line: the head, the arguments dropping in, the arrow, the result
      const red = (id, L, s, T, args, tArr, tRes) => {
        const ar = [...L].findIndex(c => c === '→' || c === '↠'), n = L.length;
        A.pop(tl, gls(id, [0]), T, { d: 0.35 });
        args.forEach(([w, tw]) => {
          const i0 = L.indexOf(w);
          tl.from(gls(id, range(i0, i0 + w.length - 1)), { y: -30, opacity: 0, duration: 0.45, ease: 'bounce.out' }, tw - 0.1);
          sfx('flip', tw, 0.35);
        });
        A.pop(tl, gls(id, [ar, ar + 1]), tArr, { d: 0.35 });
        tl.from(gls(id, range(ar + 2, n - 1)), { opacity: 0, duration: 0.01, stagger: 0.035 }, tRes);
        tl.from($$(`${id} .wire`), { drawSVG: 0, duration: 0.5, stagger: 0.1 }, tRes + (n - ar) * 0.035);
      };
      const nt = cue.nat;
      red('#l2', L2, S2, nt, [['nat', at('nat', nt, 15.68)]], at('and', 16, 16.28), at('get', 16.4, 16.56));
      // the type flowed into every annotation
      const natRes = [...L2].map((c, i) => (L2.slice(i, i + 3) === 'nat' && i > 6 ? [i, i + 1, i + 2] : [])).flat();
      bump(gls('#l2', natRes), at('numbers', 18, 18.48) - 0.2, { scale: 1.25, fill: '#d6c9ff' });
      const sc = cue.suc;
      red('#l3', L3, S3, sc, [['nat', sc + 0.2], ['suc', at('successor', sc, 19.76)]], at('and', 21, 21.28) - 0.1, at('and', 21, 21.28) + 0.1);
      const tAdd = at('adds', 22, 22.4) - 0.1;
      A.pop(tl, $('#n2'), tAdd, { from: 0.3 });
      sfx('ding', tAdd, 0.4);

      // one type argument, then two term arguments
      const ag = cue.args;
      A.pop(tl, $('#pl'), ag, { from: 0.6, d: 0.4 });
      sfx('chime', ag, 0.3);
      bump(gls('#tw', range(0, 5)), at('type', ag, 23.84), { scale: 1.3, fill: '#8be6d8', stagger: 0.04 });
      bump(gls('#tw', [8, 9, 20, 21]), at('two', 25, 25.2), { scale: 1.35, stagger: 0.06 });
      sfx('blip', at('type', ag, 23.84), 0.3);
      sfx('blip', at('two', 25, 25.2), 0.3);

      // gentle life
      A.pulse(tl, $$('#b1 path, #b2 path'), 14.8, 4.8, { to: 0.5 });
      A.bob(tl, $('#n2'), 23.0, 2.8, 2);
      A.bob(tl, $('#pl'), 23.9, 2.8, 2);
      tl.to({}, { duration: 0.01 }, dur);
    },
  };
})(window);
