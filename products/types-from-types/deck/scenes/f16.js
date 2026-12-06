/* F16 · (sort) and the new (var) */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.TFT, { t, box, arr, line, term, dial } = D;
  // the double-duty table: [dial, premiss, new declaration]
  const C = [['□', '∗ : □', 'α : ∗'], ['□', '∗ → ∗ : □', 'β : ∗ → ∗'], ['∗', 'α : ∗', 'x : α'], ['∗', 'α → β : ∗', 'y : α → β']];
  // D.rule, split into separately animated parts (same geometry)
  const ruleParts = (x, y, name, prems, concl, o = {}) => {
    const s = o.s || 16, gap = 44, W = v => term.w(v, s);
    const pw = prems.reduce((a, p) => a + W(p), 0) + gap * Math.max(0, prems.length - 1), bw = Math.max(pw, W(concl)) + 24;
    let px = x - pw / 2;
    const P = prems.map(p => { const el = term(px, y - s * 2.4, p, { s, wires: false }); px += W(p) + gap; return el; });
    const nx = x + bw / 2 + 12;
    return {
      prems: P, bar: prems.length ? line(x - bw / 2, y - s * 1.35, x + bw / 2, y - s * 1.35, 'i', { sw: 1.6 }) : '',
      concl: term(x, y, concl, { s, a: 'middle', wires: false }), nx, ny: y - (prems.length ? s * 1.1 : 0),
      dx: nx + name.length * 16 * 0.62 + 40, dy: y - (prems.length ? s * 1.5 : s * 0.4),
      side: o.side ? t(nx, y + (prems.length ? s * 0.6 : s * 1.3), o.side, { s: 13, c: 'd' }) : '',
    };
  };
  const S = ruleParts(190, 80, '(sort)', [], '∅ ⊢ ∗ : □', { s: 20 });
  const V = ruleParts(560, 110, '(var)', ['Γ ⊢ A : s'], 'Γ, x : A ⊢ x : A', { s: 20, side: 'if x is new' });
  // rotation (degrees) of a dial pointer from 'both' (straight up) to ∗ or □
  const ROT = { '□': (-0.55 + Math.PI / 2) * 180 / Math.PI, '∗': (-2.6 + Math.PI / 2) * 180 / Math.PI };

  G.SCENES.F16 = {
    title: '(sort) and the new (var)',
    defaults: { duration: 39.04, cues: { var: 8.56, box: 24.4, star: 34 } },
    svg: () =>
      `<g id="sort"><g id="sc">${S.concl}</g>${t(S.nx, S.ny, '(sort)', { s: 16, c: 'q', w: 800 })}</g>` +
      `<g id="vn">${t(V.nx, V.ny, '(var)', { s: 16, c: 'd', w: 800 })}</g>` +
      `<g id="vbar">${V.bar}</g><g id="vp">${V.prems[0]}</g><g id="vc">${V.concl}</g><g id="vs">${V.side}</g>` +
      `<g id="vd">${dial(V.dx, V.dy, 'both', { r: 13 })}</g>` +
      `<g id="rl0">${t(70, 232, 'premiss  A : s', { s: 14, c: 'd' })}</g><g id="rl1">${t(70, 292, 'new  x : A', { s: 14, c: 'd' })}</g>` +
      C.map(([, p, n], i) => `<g id="col${i}"><g id="cb${i}">${box(210 + i * 190, 200, 175, 120, i < 2 ? 'q' : 't', { fo: 0.05 })}</g>` +
        `<g id="cp${i}">${O.ty(297 + i * 190, 236, p, { s: 18, a: 'middle' })}</g>` +
        `<g id="ca${i}" class="arrow">${arr(297 + i * 190, 248, 297 + i * 190, 268, 'd')}</g>` +
        `<g id="cn${i}">${term(297 + i * 190, 294, n, { s: 18, a: 'middle', wires: false })}</g>` +
        `<g id="cy${i}">${O.yes(360 + i * 190, 294, 15)}</g></g>`).join('') +
      `<g id="d0">${dial(400, 370, '□', { l: 'type variables' })}</g><g id="d1">${dial(780, 370, '∗', { l: 'term variables' })}</g>` +
      `<g id="two">${t(500, 470, 'one rule, two floors', { a: 'middle', s: 18, c: 'q', w: 700 })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 39.04;
      const fitB = l => Math.max(2.81, Math.floor(l / 2.8) * 2.8 + 0.01), fitP = l => Math.max(1.61, Math.floor(l / 1.6) * 1.6 + 0.01);
      const ptr = g => g.querySelector('line');

      // (sort): the one axiom pops rose; ∅, ∗ and □ light as they are said
      A.pop(tl, $('#sort'), 0.15, { from: 0.5, d: 0.5 });
      sfx('pop', 0.15, 0.4);
      const sg = $$('#sc .gl'); // ∅ ⊢ ∗ : □
      const ax = at('axiom', 1, 3.76);
      tl.to($('#sort'), { scale: 1.08, transformOrigin: '50% 50%', duration: 0.3, yoyo: true, repeat: 1 }, ax - 0.1);
      sfx('shimmer', ax, 0.3);
      const pk = (el, tt) => tl.to(el, { scale: 1.5, transformOrigin: '50% 50%', duration: 0.22, yoyo: true, repeat: 1 }, tt - 0.08);
      pk(sg[0], at('empty', ax, 5.04)); pk(sg[2], at('star', ax, 6.24)); pk(sg[4], at('box', ax, 7.44));

      // (var): the name and bar, then the premiss with its dial, then the conclusion
      const v = cue.var;
      A.pop(tl, $('#vn'), v, { from: 0.5, d: 0.4 });
      A.draw(tl, $('#vbar line'), v + 0.1, { d: 0.5 });
      sfx('pop', v, 0.35);
      const ifA = at('if', v, 10.56);
      A.typeTerm(tl, $('#vp'), ifA - 0.1, { per: 0.07 });
      const sortW = at('sort', ifA, 12.48);
      A.pop(tl, $('#vd'), sortW - 0.15, { d: 0.45 });
      tl.from(ptr($('#vd')), { rotation: -360, svgOrigin: `${V.dx} ${V.dy}`, duration: 0.6, ease: 'power2.out' }, sortW - 0.15);
      sfx('flip', sortW, 0.3);
      const add = at('add', sortW, 13.6);
      A.typeTerm(tl, $('#vc'), add - 0.1, { per: 0.07 });
      A.fadeIn(tl, $('#vs'), at('context', add, 15.36), 0.4);
      // "x has type A": the conclusion's x : A pulses
      const vcg = $$('#vc .gl'), xa = at('then', add, 16.32);
      tl.to(vcg.slice(-3), { scale: 1.35, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1, stagger: 0.06 }, xa + 0.2);
      // "a declaration only goes on the shelf once its type has been shown to be a type or a kind": premiss and new declaration
      const decl = at('declaration', xa, 18.8);
      A.fadeUp(tl, $('#rl1'), decl - 0.1, { y: 6, d: 0.4 });
      tl.to(vcg.slice(2, 5), { attr: { fill: D.col('s') }, duration: 0.3, yoyo: true, repeat: 1, repeatDelay: 0.8 }, decl);
      const shown = at('shown', decl, 22.04);
      A.fadeUp(tl, $('#rl0'), shown - 0.3, { y: 6, d: 0.4 });
      tl.to($('#vp'), { scale: 1.12, transformOrigin: '50% 50%', duration: 0.3, yoyo: true, repeat: 1 }, shown);
      A.pulse(tl, $('#vd'), shown + 0.8, fitP(cue.box - shown - 0.9), { to: 0.5 });

      // double duty, s = □: two rose columns, the dials click to □
      const b = cue.box;
      [0, 1].forEach(i => tl.from($(`#cb${i}`), { scaleY: 0, opacity: 0, transformOrigin: '50% 0%', duration: 0.4, ease: 'power2.out' }, b + i * 0.12));
      A.pop(tl, $('#d0'), b + 0.25, { d: 0.45 });
      sfx('whoosh', b, 0.3);
      const asBox = at('box', b, 26.96);
      tl.from(ptr($('#d0')), { rotation: -ROT['□'], svgOrigin: '400 370', duration: 0.25, ease: 'back.out(3)' }, asBox - 0.1);
      tl.to(ptr($('#vd')), { rotation: ROT['□'], svgOrigin: `${V.dx} ${V.dy}`, duration: 0.25, ease: 'back.out(3)' }, asBox - 0.1);
      sfx('tick', asBox, 0.5);
      // the dial's ∗ mark dims while it points at □
      const vdMarks = $$('#vd .gl');
      tl.to(vdMarks[0], { attr: { fill: D.col('d') }, duration: 0.2 }, asBox - 0.1);
      const fill = (i, tt) => {
        A.fadeUp(tl, $(`#cp${i}`), tt - 0.15, { y: 6, d: 0.35 });
        A.arrow(tl, $(`#ca${i}`), tt + 0.1, 0.3);
        A.fadeUp(tl, $(`#cn${i}`), tt + 0.35, { y: -8, d: 0.35 });
        A.pop(tl, $(`#cy${i}`), tt + 0.6, { d: 0.35 });
        sfx('blip', tt + 0.6, 0.35);
      };
      fill(0, at('alpha', asBox, 29.6));
      fill(1, at('beta', asBox, 31.52));

      // s = ∗: two lilac columns, the dials click to ∗
      const s = cue.star;
      [2, 3].forEach(i => tl.from($(`#cb${i}`), { scaleY: 0, opacity: 0, transformOrigin: '50% 0%', duration: 0.4, ease: 'power2.out' }, s + (i - 2) * 0.12));
      A.pop(tl, $('#d1'), s + 0.2, { d: 0.45 });
      sfx('whoosh', s, 0.3);
      const asStar = at('star', s, 34.72);
      tl.from(ptr($('#d1')), { rotation: -ROT['∗'], svgOrigin: '780 370', duration: 0.25, ease: 'back.out(3)' }, asStar - 0.1);
      tl.to(ptr($('#vd')), { rotation: ROT['∗'], svgOrigin: `${V.dx} ${V.dy}`, duration: 0.3, ease: 'back.out(3)' }, asStar - 0.1);
      tl.to(vdMarks[0], { attr: { fill: D.col('q') }, duration: 0.2 }, asStar - 0.1);
      tl.to(vdMarks[1], { attr: { fill: D.col('d') }, duration: 0.2 }, asStar - 0.1);
      sfx('tick', asStar, 0.5);
      const termV = at('term', asStar, 36);
      A.fadeUp(tl, $('#two'), termV - 0.1, { y: 8, d: 0.45 });
      sfx('chime', termV, 0.3);
      fill(2, at('x', termV, 37.52));
      fill(3, at('x', termV, 37.52) + 0.6);

      // idle
      A.pulse(tl, $('#sort'), 9, fitP(b - 9.2), { to: 0.65 });
      A.bob(tl, $('#d0'), asBox + 0.4, fitB(dur - asBox - 0.6), 2);
      A.pulse(tl, $('#two'), termV + 0.6, fitP(dur - termV - 0.7), { to: 0.6 });
    },
  };
})(window);
