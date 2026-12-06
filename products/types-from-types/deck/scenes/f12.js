/* F12 · A type for the kinds */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.TFT, { t, box, term, tower } = D;
  const TY = 70, FH = 96, Y = n => tower.y(TY, n, FH);
  const KL = ['∗ : □', '∗ → ∗ : □', '(∗ → ∗) → ∗ : □'];

  G.SCENES.F12 = {
    title: 'A type for the kinds',
    defaults: { duration: 36.56, cues: { sorts: 10.88, tower: 16.16, chain: 23.6, none: 32.88 } },
    svg: () =>
      `<g id="q">${O.ty(70, 80, '∗ → ∗ : ?', { s: 26, mark: { 8: 'a' } })}</g>` +
      `<g id="bx">${O.ty(70, 132, '□', { s: 22 })}</g>` +
      `<g id="bxc">${t(96, 130, '"box": the type of all kinds', { s: 15, c: 'q', w: 700 })}</g>` +
      KL.map((k, i) => `<g id="kl${i}">${O.ty(70, 180 + i * 42, k, { s: 22 })}</g>`).join('') +
      `<g id="so">${t(70, 330, 'the two sorts:', { s: 15, c: 'q', w: 700 })}</g>` +
      `<g id="ch0">${O.chip(190, 310, 60, '∗', 'q', 20)}</g><g id="ch1">${O.chip(262, 310, 60, '□', 'q', 20)}</g>` +
      `<g id="sc">${t(70, 380, 's stands for either sort', { s: 15, c: 'q' })}</g>` +
      [1, 2, 3, 4].map(n => `<g id="fl${n}">${tower(470, TY, { w: 490, fh: FH, only: [n] })}</g>`).join('') +
      // the chain t : nat : ∗ : □, one floor per colon
      `<g id="c1">${term(700, Y(1), 't', { s: 22, a: 'middle', wires: false })}</g>` +
      `<g id="c2">${O.ty(700, Y(2), 'nat', { s: 22, a: 'middle' })}</g>` +
      `<g id="c3">${O.ty(700, Y(3), '∗', { s: 22, a: 'middle' })}</g>` +
      `<g id="c4">${O.ty(790, Y(4), '□', { s: 24, a: 'middle' })}</g>` +
      D.arrG('a1', 700, Y(1) - 22, 700, Y(2) + 8, 'i') + D.arrG('a2', 700, Y(2) - 22, 700, Y(3) + 8, 't') + D.arrG('a3', 708, Y(3) - 20, 778, Y(4) + 6, 'q') +
      // List : ∗ → ∗ : □, starting a floor up
      `<g id="l2">${O.ty(880, Y(2), 'List', { s: 22, a: 'middle' })}</g>` +
      `<g id="l3">${O.ty(880, Y(3), '∗ → ∗', { s: 22, a: 'middle' })}</g>` +
      D.arrG('a4', 880, Y(2) - 22, 880, Y(3) + 8, 't') + D.arrG('a5', 870, Y(3) - 20, 804, Y(4) + 6, 'q') +
      `<g id="nt">${box(820, Y(1) - 26, 120, 38, 'r', { fo: 0.05, dash: 1 })}${t(880, Y(1) - 1, 'no term', { a: 'middle', s: 14, c: 'r', w: 700 })}</g>` +
      `<g id="ntc">${t(70, 470, 'a proper constructor has no inhabitants:\nnothing has type List, only List nat', { s: 15, c: 'd' })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 36.56;
      // what is the type of ∗ → ∗?  One more symbol: □
      A.fadeUp(tl, $('#q'), 0.15, { d: 0.5 });
      const qm = $$('#q .gl').find(g => g.textContent === '?');
      A.pulse(tl, qm, 0.8, 3.2, { to: 0.35 });
      const bx = at('box', 3, 4.16);
      tl.from($('#bx'), { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.55, ease: 'back.out(2.4)' }, bx - 0.1);
      sfx('pop', bx, 0.45);
      A.fadeIn(tl, $('#bxc'), bx + 0.5, 0.45);
      // ∗ : □, and so does every other kind
      const st = at('star', bx, 7.04), ev = at('every', st, 9.44);
      A.fadeUp(tl, $('#kl0'), st - 0.1, { y: 10, d: 0.45 });
      A.fadeUp(tl, $('#kl1'), ev - 0.4, { y: 10, d: 0.45 });
      A.fadeUp(tl, $('#kl2'), ev + 0.1, { y: 10, d: 0.45 });
      sfx('flip', st, 0.3); sfx('flip', ev - 0.3, 0.25);
      A.pulse(tl, $('#bx'), bx + 1, st - bx - 1.1, { to: 0.5 });

      // the two sorts
      const so = cue.sorts;
      A.fadeIn(tl, $('#so'), so, 0.35);
      A.pop(tl, $('#ch0'), so + 0.05, { d: 0.45 });
      A.pop(tl, $('#ch1'), at('box', so, 11.44) - 0.05, { d: 0.45 });
      sfx('pop', so + 0.1, 0.35); sfx('pop', at('box', so, 11.44), 0.35);
      const ls = at('s', so, 13.84);
      A.fadeUp(tl, $('#sc'), ls - 0.3, { y: 8, d: 0.45 });
      tl.to([$('#ch0'), $('#ch1')], { scale: 1.12, transformOrigin: '50% 50%', duration: 0.2, yoyo: true, repeat: 1, stagger: 0.25 }, ls + 0.4);

      // the Level Tower, floor by floor from the bottom, each as it is named
      const tw = cue.tower;
      const ft = [tw, at('types', tw, 19.04) - 0.15, at('kinds', tw, 21.28) - 0.15, at('box', tw, 22.32) - 0.15];
      ft.forEach((tt, i) => {
        tl.from($(`#fl${i + 1}`), { y: -70, opacity: 0, duration: 0.55, ease: 'bounce.out' }, tt);
        sfx('stamp', tt + 0.3, 0.35);
      });
      const flash = (n, tt) => tl.to($(`#fl${n} rect`), { attr: { 'fill-opacity': 0.26 }, duration: 0.22, yoyo: true, repeat: 1 }, tt);
      flash(1, at('terms', tw, 18));
      ft.slice(1).forEach((tt, i) => flash(i + 2, tt + 0.55));

      // the chain climbs, one floor per colon; then each step lights as it is read out
      const c = cue.chain;
      A.pop(tl, $('#c1'), c, { d: 0.4 });
      sfx('blip', c, 0.35);
      [['a1', 'c2'], ['a2', 'c3'], ['a3', 'c4']].forEach(([a, n], i) => {
        const tt = c + 0.4 + i * 0.6;
        A.arrow(tl, $(`#${a}`), tt, 0.35);
        A.pop(tl, $(`#${n}`), tt + 0.3, { d: 0.4 });
        sfx('blip', tt + 0.3, 0.3);
      });
      const rd = [at('term', c, 26.56), at('type', c + 3, 27.6), at('star', c + 3, 28.16), at('box', c + 3, 29.12)];
      rd.forEach((tt, i) => tl.to($(`#c${i + 1}`), { scale: 1.4, transformOrigin: '50% 50%', duration: 0.2, yoyo: true, repeat: 1 }, tt));
      // List starts one floor up
      const li = at('list', rd[3], 30.64);
      A.pop(tl, $('#l2'), li - 0.1, { d: 0.4 });
      A.arrow(tl, $('#a4'), li + 0.3, 0.35);
      A.pop(tl, $('#l3'), li + 0.6, { d: 0.4 });
      A.arrow(tl, $('#a5'), at('floor', li, 31.84), 0.35);
      sfx('blip', li, 0.3); sfx('blip', li + 0.6, 0.3);
      tl.to($('#c4'), { scale: 1.3, transformOrigin: '50% 50%', duration: 0.2, yoyo: true, repeat: 1 }, at('floor', li, 31.84) + 0.35);

      // nothing has type List
      const no = cue.none;
      tl.from($('#nt'), { opacity: 0, scale: 0.8, transformOrigin: '50% 50%', duration: 0.4, ease: 'back.out(2)' }, no);
      sfx('snip', no + 0.1, 0.4);
      A.shake(tl, $('#nt'), at('list', no, 33.92), 4);
      A.fadeUp(tl, $('#ntc'), no + 0.5, { y: 8, d: 0.5 });

      // idle: the top floor's □ glows, then the empty slot
      A.pulse(tl, $('#fl4 rect'), c + 2.6, no - c - 2.8, { to: 0.5 });
      A.pulse(tl, $('#nt rect'), no + 1.4, dur - no - 1.5, { to: 0.4 });
    },
  };
})(window);
