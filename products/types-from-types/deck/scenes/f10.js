/* F10 · Variables that are machines */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.TFT, { t, term, shelf, machine } = D;
  const M = { ins: ['∗ → ∗'], out: '∗', w: 170 };
  const AB = 'λα : ∗ → ∗. α γ : (∗ → ∗) → ∗';

  G.SCENES.F10 = {
    title: 'Variables that are machines',
    defaults: { duration: 39.2, cues: { apply: 9.76, abstract: 13.28, feed: 21.28, through: 26.88 } },
    svg: () =>
      `<g id="sh">${shelf(40, 40, 220, ['γ : ∗', ['α : ∗ → ∗', { f: 1 }]])}</g>` +
      `<g id="unk">${t(150, 162, 'α: an unknown machine', { a: 'middle', s: 13, c: 'd' })}</g>` +
      `<g id="ap">${term(330, 85, 'α γ : ∗', { s: 22 })}</g>` +
      `<g id="apc">${t(470, 85, 'a machine applied to a type: a type', { s: 14, c: 'd' })}</g>` +
      `<g id="ab">${term(330, 160, AB, { s: 22 })}</g>` +
      `<g id="mb">${machine(150, 330, { ...M, only: 'base' })}</g>` +
      `<g id="ml">${t(150, 418, 'a hopper that takes a machine', { a: 'middle', s: 13, c: 'd' })}</g>` +
      `<g id="card" transform="translate(0 -9)">${machine(150, 330, { ...M, feed: ['λβ : ∗. β'], only: 'feed' })}</g>` +
      `<g id="res">${machine(150, 330, { ...M, res: 'γ', only: 'feed' })}</g>` +
      `<g id="fa">${term(400, 260, '(λα : ∗ → ∗. α γ)(λβ : ∗. β) : ∗', { s: 20 })}</g>` +
      `<g id="fr">${O.ty(400, 306, '(λα : ∗ → ∗. α γ)(λβ : ∗. β)  ↠β  γ', { s: 20, twires: false })}</g>` +
      `<g id="th">${term(400, 395, 'λα : ∗ → ∗. α : (∗ → ∗) → (∗ → ∗)', { s: 20 })}</g>` +
      `<g id="thc">${t(400, 445, 'passes a machine straight through', { s: 14, c: 'd' })}</g>` +
      `<g id="hs">${t(500, 492, 'in Haskell: code that works for any container. The container itself is the parameter.', { a: 'middle', s: 15, c: 'f' })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 39.2;
      // the context: γ : ∗, then α : ∗ → ∗, an unknown machine
      A.fadeUp(tl, $('#sh'), 0.15, { y: 10, d: 0.5 });
      const al = at('alpha', 4, 5.36), tag = $('#sh .sf');
      tl.from(tag, { x: -30, opacity: 0, duration: 0.45, ease: 'back.out(1.6)' }, al);
      sfx('flip', al, 0.35);
      A.fadeIn(tl, $('#unk'), at('unknown', al, 8.16) - 0.1, 0.4);
      A.pulse(tl, tag, al + 0.8, cue.apply - al - 0.8, { to: 0.5 });

      // apply it to γ
      const ap = cue.apply;
      A.fadeUp(tl, $('#ap'), ap, { d: 0.45 });
      sfx('pop', ap, 0.35);
      A.fadeIn(tl, $('#apc'), at('type', ap, 11.28) - 0.1, 0.4);
      const aps = $$('#ap .gl').find(g => g.textContent === '∗'), apt = at('type', ap + 2, 12.32);
      tl.to(aps, { scale: 1.5, transformOrigin: '50% 50%', duration: 0.2, yoyo: true, repeat: 1 }, apt);

      // abstract over the machine: the λ types in, then its kind
      const ab = cue.abstract, ag = $$('#ab .gl'), agi = (a, b) => ag.filter(g => +g.dataset.i >= a && +g.dataset.i < b);
      tl.from(agi(0, 15), { opacity: 0, duration: 0.01, stagger: 0.06 }, ab);
      A.wires(tl, $('#ab'), ab + 0.9, { only: 'type' });
      sfx('type', ab, 0.3);
      const hp = at('hopper', ab, 16.12);
      tl.from($('#mb'), { scale: 0.6, opacity: 0, transformOrigin: '50% 50%', duration: 0.5, ease: 'back.out(1.7)' }, hp - 0.3);
      sfx('whoosh', hp - 0.3, 0.3);
      const icon = [$('#mb rect[width="18"]'), $('#mb rect[width="18"] + path')];
      tl.to(icon, { scale: 1.6, svgOrigin: '150 312', duration: 0.25, yoyo: true, repeat: 1 }, at('machine', hp, 16.88));
      A.fadeIn(tl, $('#ml'), at('machine', hp, 16.88), 0.4);
      const kd = at('kind', hp, 17.92);
      tl.from(agi(15, 29), { opacity: 0, y: 6, duration: 0.3, stagger: 0.14, ease: 'power2.out' }, kd);
      sfx('blip', kd + 1, 0.3);

      // feed it the identity on types: it computes to γ
      const fd = cue.feed, kids = [...$('#card').children];
      tl.from(kids, { y: -60, opacity: 0, duration: 0.45, ease: 'power2.in' }, fd + 0.1);
      sfx('flip', fd + 0.5, 0.4);
      tl.to(icon, { attr: { 'stroke-width': 3 }, duration: 0.15, yoyo: true, repeat: 1 }, fd + 0.55);
      const idn = at('identity', fd, 23.44);
      A.fadeUp(tl, $('#fa'), idn - 0.3, { d: 0.5 });
      A.wires(tl, $('#fa'), idn + 0.1, { only: 'type' });
      const cp = at('computes', idn, 25.4);
      tl.from($('#res').children, { x: -40, opacity: 0, duration: 0.5, ease: 'power2.out' }, cp);
      A.fadeUp(tl, $('#fr'), cp - 0.2, { d: 0.5 });
      sfx('pop', cp + 0.4, 0.4);

      // a machine straight through, and the Haskell reading
      const th = cue.through;
      A.fadeUp(tl, $('#th'), th, { d: 0.5 });
      A.wires(tl, $('#th'), th + 0.4, { only: 'type' });
      sfx('whoosh', th, 0.3);
      A.fadeIn(tl, $('#thc'), at('passes', th, 27.6), 0.4);
      const hk = at('haskell', th, 30.16);
      A.fadeUp(tl, $('#hs'), hk - 0.1, { y: 8, d: 0.5 });
      sfx('chime', hk, 0.35);
      // lists, optional values, trees: the machine-shaped hopper ticks with each
      [at('lists', hk, 34), at('optional', hk, 34.84), at('trees', hk, 36)].forEach(tt => {
        tl.to(icon, { scale: 1.45, svgOrigin: '150 312', duration: 0.18, yoyo: true, repeat: 1 }, tt);
        sfx('tick', tt, 0.3);
      });

      // idle: the result badge glows, the machine bobs
      A.pulse(tl, $('#ab .twire'), kd + 2.6, fd - kd - 2.6, { to: 0.4 });
      A.bob(tl, [$('#mb'), $('#card'), $('#res')], hp + 0.6, dur - hp - 0.8, 2.5);
    },
  };
})(window);
