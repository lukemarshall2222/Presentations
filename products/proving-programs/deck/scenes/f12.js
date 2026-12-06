/* F12 · Symbolic execution: time becomes names (CBMC) */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, rail } = D;
  const SRC = ['s = 0; i = 0;', 'if (i < n) {', '  i = i + 1;', '  s = s + i;', '}'];
  // SSA equations; src: the unrolled line each comes from (null: from the harness)
  const SSA = [
    ['b', 'n₀ = nondet()', null],
    ['a', 'n₀ ≤ 100', null],
    ['b', 's₀ = 0      i₀ = 0', 0],
    ['v', 'g₁ = (i₀ < n₀)', 1],
    ['b', 'i₁ = i₀ + 1', 2],
    ['b', 's₁ = s₀ + i₁', 3],
    ['b', 'i₂ = g₁ ? i₁ : i₀', 4],
    ['b', 's₂ = g₁ ? s₁ : s₀', 4],
    ['d', '…  the next copy, and the next', null],
  ];
  const LX = 40, LY = 112, LFS = 16, LLH = 30;
  const RX = 410, RY = 92, RFS = 16, RLH = 28;
  const ly = i => LY + 32 + i * LLH, ry = i => RY + 32 + i * RLH;
  const CW = LFS * 0.6;
  // where the name "s" sits in the unrolled code: [line, column]
  const S_AT = [[0, 0], [3, 2], [3, 6]];

  G.SCENES.F12 = {
    title: 'Symbolic execution: time becomes names',
    defaults: { duration: 29, cues: { same: 6.2, fresh: 10.3, guard: 15.8, merge: 17.6, caption: 23.8 } },
    svg: () =>
      `<g id="rail">${rail(G.RAIL[3], 4)}</g>` +
      `<g id="left"><rect x="${LX}" y="${LY}" width="290" height="${SRC.length * LLH + 26}" rx="10" fill="#1b1f27" stroke="#343a46" stroke-width="1.5"/>` +
        t(LX + 2, LY - 9, 'unrolled code (copy 1)', { s: 13, c: 'd' }) +
        S_AT.map(([l, c], i) => `<rect class="sHl" id="sh${i}" x="${LX + 16 + c * CW - 2}" y="${ly(l) - 17}" width="${CW + 4}" height="23" rx="4" fill="#ffbf5e" opacity="0"/>`).join('') +
        SRC.map((s, i) => `<g class="sl" id="S${i}">${t(LX + 16, ly(i), s, { s: LFS, m: 1, c: 'b' })}</g>`).join('') + '</g>' +
      `<g class="mom" id="m0">${t(LX + 160, ly(0) - 3, '← s, moment 1', { s: 13, c: 'a', w: 700 })}</g>` +
      `<g class="mom" id="m1">${t(LX + 160, ly(3) - 3, '← new s = old s + i', { s: 13, c: 'a', w: 700 })}</g>` +
      `<g id="sameLbl">${t(LX, LY + SRC.length * LLH + 58, 'one name, different moments', { s: 15, c: 'a' })}</g>` +
      `<g id="right"><rect id="rRect" x="${RX}" y="${RY}" width="320" height="${SSA.length * RLH + 24}" rx="10" fill="#1b1f27" stroke="#343a46" stroke-width="1.5"/>` +
        t(RX + 2, RY - 9, 'SSA equations', { s: 13, c: 'd' }) +
        `<rect id="gHl" x="${RX + 8}" y="${ry(3) - 19}" width="190" height="25" rx="5" fill="#b39dff" opacity="0"/>` +
        `<rect id="mHl" x="${RX + 8}" y="${ry(6) - 19}" width="220" height="${RLH + 25}" rx="5" fill="#6aa9ff" opacity="0"/>` +
        SSA.map(([c, s], i) => `<g class="eq" id="E${i}">${t(RX + 16, ry(i), s, { s: i === 8 ? 13 : RFS, m: 1, c })}</g>`).join('') + '</g>' +
      `<g id="lFresh">${t(RX + 340, ry(4.5), '← one name per write', { s: 14, c: 'd' })}</g>` +
      `<g id="lGuard">${t(RX + 340, ry(3), '← branches become guards', { s: 14, c: 'v' })}</g>` +
      `<g id="lMerge">${t(RX + 340, ry(6.5), '← paths merge: g ? this : that', { s: 14, c: 'b' })}</g>` +
      `<g id="cap">${t(40, 512, 'Time has turned into names: the program is now a list of equations.', { s: 21, w: 700 })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      A.fadeIn(tl, $('#rail'), 0, 0.6);
      tl.from($('#left'), { x: -40, opacity: 0, duration: 0.7, ease: 'power2.out' }, 0.3);
      tl.from($('#right > rect'), { scaleY: 0, transformOrigin: '50% 0%', opacity: 0, duration: 0.6 }, 1.2);
      tl.from($('#right > text'), { opacity: 0, duration: 0.4 }, 1.4);
      // the harness lines are already there
      [0, 1].forEach(i => A.type(tl, $(`#E${i} text`), 2 + i * 0.5, { cps: 40 }));

      // "s" means different things at different moments
      const sm = cue.same;
      $$('.sHl').forEach((h, i) => tl.to(h, { opacity: 0.35, duration: 0.25, yoyo: true, repeat: 3 }, sm + 0.6 + i * 0.5));
      $$('.mom').forEach((m, i) => A.fadeUp(tl, m, sm + 0.6 + i * 0.6, { y: 6, d: 0.4 }));
      A.fadeUp(tl, $('#sameLbl'), sm + 1.8);

      // fresh names: each write flies across and comes out with a subscript
      const fly = (i, at0) => {
        const src = SSA[i][2];
        tl.from($(`#E${i}`), { x: LX - RX, y: ly(src) - ry(i), opacity: 0, duration: 0.7, ease: 'power3.inOut' }, at0);
        tl.to($(`#S${src}`), { opacity: 0.35, duration: 0.3 }, at0);
        tl.fromTo($(`#E${i}`), { scale: 1.08 }, { scale: 1, transformOrigin: '0% 50%', duration: 0.3, immediateRender: false }, at0 + 0.7);
      };
      const f = cue.fresh;
      tl.to([...$$('.mom'), $('#sameLbl')], { opacity: 0, duration: 0.4 }, f);
      fly(2, at('zero', f, f + 1.6) - 0.3);
      fly(4, at('one', f, f + 2.3) - 0.4);
      fly(5, at('one', f, f + 2.3) - 0.1);
      sfx('whoosh', at('zero', f, f + 1.6) - 0.3, 0.6);
      sfx('whoosh', at('one', f, f + 2.3) - 0.3, 0.5);
      tl.to($('#E5'), { x: 5, duration: 0.12, yoyo: true, repeat: 1 }, at('two', f, f + 3));
      A.fadeUp(tl, $('#lFresh'), f + 2.2);

      // branches become guards
      const g = cue.guard;
      fly(3, g);
      tl.to($('#gHl'), { opacity: 0.22, duration: 0.3 }, g + 0.6);
      A.fadeUp(tl, $('#lGuard'), g + 0.5);
      sfx('pop', g + 0.6, 0.6);

      // where paths meet: a choice
      const m = cue.merge;
      fly(6, m);
      fly(7, m + 0.2);
      tl.to($('#gHl'), { opacity: 0, duration: 0.4 }, m);
      tl.to($('#mHl'), { opacity: 0.16, duration: 0.3 }, m + 0.8);
      A.fadeUp(tl, $('#lMerge'), m + 0.7);
      sfx('pop', m + 0.8, 0.6);
      const thisT = at('this', m, m + 2.2), thatT = at('that', m, m + 3.4);
      tl.to($('#mHl'), { opacity: 0.32, duration: 0.15, yoyo: true, repeat: 1 }, thisT);
      tl.to($('#mHl'), { opacity: 0.32, duration: 0.15, yoyo: true, repeat: 1 }, thatT);

      // the program is now a list of equations
      const c = cue.caption;
      A.fadeIn(tl, $('#E8'), c - 0.6, 0.5);
      tl.to([$('#left'), $('#lFresh'), $('#lGuard'), $('#lMerge'), $('#mHl')], { opacity: 0.25, duration: 0.6 }, c);
      tl.to($('#rRect'), { attr: { stroke: '#6aa9ff' }, duration: 0.4 }, c);
      tl.to($$('.eq'), { x: 4, duration: 0.2, yoyo: true, repeat: 1, stagger: 0.06 }, at('equations', c, c + 3.5) - 0.3);
      A.fadeUp(tl, $('#cap'), c + 0.3);
      sfx('shimmer', at('equations', c, c + 3.5) - 0.2, 0.5);
    },
  };
})(window);
