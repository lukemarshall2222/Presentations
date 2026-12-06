/* F11 · Three more ways a claim is held (S1.6)
   Three tiles, one per cue: a proved checker scans the binary and the build fails on "no"; a nested lock
   and the compile error slamming in; a mutant crawls into a proved line, is killed, and 915 rolls up. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.CT;
  const { P, t, box, arr, badge, stamp, cross, rs, mutant, g } = D;
  const col = (x, c, title) => box(x, 64, 296, 420, c, { fo: 0.04 }) + t(x + 16, 92, title, { s: 16, w: 700, c: c === 'k' ? 'i' : c });
  const LOCK = ['cx.state.lock(|s|', '  cx.state.lock(|t| …))'];
  const MUT = ['ve|frame.unwrap() % 8 == 0', 've|frame.unwrap() % 4 == 0'];
  G.SCENES.F11 = {
    title: 'Three more ways a claim is held',
    defaults: { duration: 32.64, cues: { rule: 18.32, mut: 24.56 } },
    svg: () =>
      // tile 1: checker on every build
      g(col(30, 'l', 'checker on every build'), { id: 'col1' }) +
      g(box(60, 120, 110, 70, 's', { l: 'app.elf', ls: 14, lm: 1, fo: 0.1 }), { id: 'elf' }) +
      `<g id="scan"><rect x="64" y="124" width="5" height="62" rx="2" fill="${P.l}" opacity=".7"/></g>` +
      D.arrG('a1', 172, 155, 206, 155, 'l') +
      g(box(208, 120, 100, 70, 'l', { l: 'checker', ls: 14 }), { id: 'chk' }) +
      g(badge(206, 200, 'V'), { id: 'bv' }) + g(badge(268, 200, 'L'), { id: 'bl' }) +
      g(t(178, 262, 'this image is the configuration', { a: 'middle', s: 13, c: 'p' }), { id: 'cl1' }) +
      g(t(178, 278.3, 'no stack overflows its bound', { a: 'middle', s: 13, c: 'p' }), { id: 'cl2' }) +
      g(stamp(178, 350, 'NO → build fails', 'r', { s: 15 }), { id: 'no' }) +
      // tile 2: compile-time rule
      g(col(352, 'k', 'compile-time rule'), { id: 'col2' }) +
      g(rs(368, 120, LOCK, { s: 13, w: 264 }), { id: 'lock' }) +
      g(rs(368, 120, LOCK, { s: 13, w: 264, only: 'hl', hl: [0] }), { id: 'h0' }) +
      g(rs(368, 120, LOCK, { s: 13, w: 264, only: 'hl', hl: [1], hc: 'r' }), { id: 'h1' }) +
      g(t(368, 222, 'error[E0499]: cannot borrow', { s: 13, m: 1, c: 'r', w: 700 }) + t(368, 242, '`cx.state` as mutable more than once', { s: 12, m: 1, c: 'r' }), { id: 'err' }) +
      g(t(500, 300, 'the type checker\nrefuses the program', { a: 'middle', s: 14, c: 'p' }), { id: 'refuse' }) +
      // tile 3: mutants
      g(col(674, 'r', 'mutants'), { id: 'col3' }) +
      g(rs(690, 120, MUT, { s: 13, w: 264, dim: [0] }), { id: 'mcode' }) +
      `<g id="mut">${mutant(930, 160, { s: 1.1 })}</g>` +
      g(badge(700, 210, 'V'), { id: 'mv' }) +
      g(cross(780, 226, 'r', 24), { id: 'mx' }) + g(t(800, 226, 'killed', { s: 15, c: 'r', w: 700 }), { id: 'killed' }) +
      g(t(822, 330, '915', { a: 'middle', s: 54, w: 800, c: 'r' }), { id: 'n915' }) +
      g(t(822, 362, 'in the mutation register', { a: 'middle', s: 13, c: 'd' }), { id: 'reg' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 32.64;

      // tile 1: the binary, the claim about it, the proved checker reading it, the "no"
      A.fadeIn(tl, $('#col1'), 0.15, 0.5);
      A.pop(tl, $('#elf'), at('binary,', 3, 4.64) - 0.3, { from: 0.6 });
      sfx('pop', 4.34, 0.3);
      A.fadeUp(tl, $('#cl1'), at('image', 6, 7.12), { y: 6 });
      A.fadeUp(tl, $('#cl2'), at('stack', 8, 9.12) - 0.2, { y: 6 });
      const tChk = at('checker', 10, 11.76);
      A.pop(tl, $('#chk'), tChk - 0.2, { from: 0.6 });
      const tPr = at('proved', tChk, 12.96);
      A.pop(tl, $('#bv'), tPr - 0.1, { d: 0.35 });
      A.pop(tl, $('#bl'), tPr + 0.15, { d: 0.35 });
      sfx('pop', tPr, 0.3);
      // it reads the binary: an arrow, then a scan bar sweeps the image
      const tRd = at('reads', tPr, 13.84);
      A.arrow(tl, $('#a1'), tRd - 0.2, 0.35);
      A.fadeIn(tl, $('#scan'), tRd, 0.2);
      tl.to($('#scan rect'), { x: 96, duration: 0.55, ease: 'sine.inOut', yoyo: true, repeat: 3 }, tRd);
      tl.to($('#scan'), { opacity: 0, duration: 0.25 }, tRd + 2.25);
      sfx('patter', tRd, 0.25);
      const tNo = at('fails', 15, 16.64);
      A.stamp(tl, $('#no'), tNo - 0.25, sfx);
      A.shake(tl, $('#chk'), tNo + 0.1, 3);

      // tile 2: the nested lock, then the compiler's refusal
      A.fadeIn(tl, $('#col2'), cue.rule, 0.4);
      A.fadeIn(tl, $('#lock .rsbg'), cue.rule + 0.1, 0.3);
      $$('#lock .rl text').forEach((el, k) => tl.from(el, { clipPath: 'inset(0 100% 0 0)', duration: 0.45, ease: 'steps(16)' }, cue.rule + 0.3 + k * 0.5));
      sfx('type', cue.rule + 0.3, 0.3);
      A.fadeIn(tl, $('#h0'), at('lock', cue.rule, 20.8) - 0.1, 0.3);
      A.fadeIn(tl, $('#h1'), at('twice,', cue.rule, 21.76) - 0.1, 0.3);
      const tErr = at('doesn\'t', 22, 23.2) - 0.3;
      tl.from($('#err'), { scale: 1.6, opacity: 0, transformOrigin: '30% 50%', duration: 0.3, ease: 'power3.in' }, tErr);
      A.shake(tl, $('#err'), tErr + 0.3, 4);
      sfx('blip', tErr + 0.25, 0.45);
      A.fadeUp(tl, $('#refuse'), at('compile.', tErr, 23.84), { y: 8 });

      // tile 3: a mutant crawls in and plants its change; the named proof kills it; 915 roll up
      A.fadeIn(tl, $('#col3'), cue.mut, 0.4);
      const rl = $$('#mcode .rl text');
      A.fadeIn(tl, $('#mcode .rsbg'), cue.mut + 0.1, 0.3);
      tl.from(rl[0], { clipPath: 'inset(0 100% 0 0)', duration: 0.5, ease: 'steps(18)' }, cue.mut + 0.3);
      const tCr = at('project', cue.mut, 27.28) - 1.2;
      tl.from($('#mut'), { x: 30, y: 230, opacity: 0, duration: 1.4, ease: 'power1.out' }, tCr);
      tl.fromTo($('#mut'), { rotation: -10 }, { rotation: 10, svgOrigin: '930 160', duration: 0.14, ease: 'sine.inOut', yoyo: true, repeat: 9, immediateRender: false }, tCr);
      tl.set($('#mut'), { rotation: 0, svgOrigin: '930 160' }, tCr + 1.45);
      sfx('patter', tCr, 0.3);
      const tPl = at('plants', tCr, 27.76);
      tl.from(rl[0], { opacity: 1, duration: 0.4 }, tPl);
      tl.from(rl[1], { clipPath: 'inset(0 100% 0 0)', duration: 0.5, ease: 'steps(18)' }, tPl);
      A.pop(tl, $('#mv'), at('named', tPl, 28.88) - 0.1, { d: 0.35 });
      const tK = at('catch.', tPl, 30);
      A.fail(tl, $('#mx'), tK - 0.2, null);
      sfx('snip', tK - 0.15, 0.5);
      tl.to($('#mut'), { scaleY: 0.35, opacity: 0.35, svgOrigin: '930 170', duration: 0.25, ease: 'power2.in' }, tK - 0.1);
      A.fadeIn(tl, $('#killed'), tK, 0.3);
      // the counter rolls up to 915
      const tN = at('Nine', tK, 30.8) - 0.4, num = $('#n915 text'), st = { v: 0 };
      A.fadeIn(tl, $('#n915'), tN, 0.25);
      tl.fromTo(st, { v: 0 }, { v: 915, duration: 1.5, ease: 'power2.out', immediateRender: false, onUpdate: () => { num.textContent = String(Math.round(st.v)); } }, tN);
      A.flash(tl, $('#n915'), tN + 1.55, 1.12);
      A.fadeUp(tl, $('#reg'), tN + 1.4, { y: 6, d: 0.4 });

      // idle: the stamp and the error breathe, the badges glint
      A.bob(tl, $('#no'), tNo + 0.7, dur - tNo - 1, 2);
      A.pulse(tl, $('#h1'), tErr + 0.8, dur - tErr - 1, { to: 0.4 });
      A.glow(tl, $$('#bv, #bl'), tNo + 0.9, { from: 0.5, d: 0.35, repeat: 2 });
    },
  };
})(window);
