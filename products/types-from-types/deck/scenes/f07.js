/* F07 · More inputs */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.TFT, { t, code, machine } = D;
  const M = { src: O.TWO, ins: ['∗', '∗'], out: '∗', feed: ['nat', 'bool'], res: 'nat → bool' };
  const RL = '(λα : ∗. λβ : ∗. α → β) nat bool  ↠β  nat → bool';
  const LEFT = [...RL.slice(0, RL.indexOf('  ↠β'))].length;

  G.SCENES.F07 = {
    title: 'More inputs',
    defaults: { duration: 14.88, cues: { feed: 7.84, map: 11.4 } },
    svg: () =>
      `<g id="mach">${machine(420, 180, { ...M, only: 'base' })}</g>` +
      `<g id="cap">${t(420, 290, 'two inputs, one type out', { a: 'middle', s: 13, c: 'd' })}</g>` +
      `<g id="feed">${machine(420, 180, { ...M, only: 'feed' })}</g>` +
      `<g id="red">${O.ty(500, 360, RL, { s: 21, a: 'middle' })}</g>` +
      `<g id="code">${code(330, 410, ['t|Map<K, V>'], { s: 18 })}</g>` +
      `<g id="cc">${t(500, 442, 'a type built from two types', { s: 15, c: 'd' })}</g>`,

    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = (n && n.duration) || 14.88;
      const stars = $$('#mach polygon'), hop = $$('#mach > path').slice(0, 2), wires = $$('#mach .twire');
      const gl = (root, from, to) => $$(`${root} .gl`).filter(g => +g.dataset.i >= from && +g.dataset.i < to);
      const flash = (el, tt) => tl.to(el, { attr: { 'fill-opacity': 0.85 }, duration: 0.15, yoyo: true, repeat: 1 }, tt);

      // the machine arrives; "two inputs, one type out"
      tl.from($('#mach'), { scale: 0.75, opacity: 0, transformOrigin: '50% 50%', duration: 0.55, ease: 'back.out(1.6)' }, 0.1);
      sfx('whoosh', 0.1, 0.35);
      const two = at('two,', 2, 3.2);
      A.fadeUp(tl, $('#cap'), at('this', 1.5, 2.48), { y: 6, d: 0.4 });
      // each hopper gets its own teal wire as its variable is named
      const tw = [at('alpha', two, 3.92), at('beta,', two, 4.76)];
      tw.forEach((tt, i) => {
        tl.from(wires[i], { drawSVG: 0, duration: 0.5, ease: 'power1.inOut' }, tt - 0.1);
        tl.to(hop[i], { attr: { 'stroke-width': 3.6 }, duration: 0.2, yoyo: true, repeat: 1 }, tt);
        flash(stars[i], tt);
        sfx('tick', tt, 0.3);
      });
      // "builds the function type between them": the arrow on the body and the chute light
      const bld = at('builds', tw[1], 5.6);
      tl.to(gl('#mach', 18, 19), { scale: 1.6, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1 }, bld + 0.3);
      tl.to($$('#mach > path')[2], { attr: { 'stroke-width': 3.6 }, duration: 0.25, yoyo: true, repeat: 1 }, bld + 0.6);

      // nat and bool drop in, nat → bool rolls out; the reduction types underneath
      const F = cue.feed, kids = [...$('#feed').children];
      const cards = [kids.slice(0, 3), kids.slice(3, 6)], out = kids.slice(6);
      const td = [at('nat', F, 8.24), at('bool,', F, 8.8)];
      td.forEach((tt, i) => {
        tl.from(cards[i], { y: -50, opacity: 0, duration: 0.4, ease: 'power2.in' }, i ? tt - 0.25 : F);
        flash(stars[i], (i ? tt - 0.25 : F) + 0.4);
        sfx('flip', (i ? tt - 0.25 : F) + 0.35, 0.35);
      });
      tl.from(gl('#red', 0, LEFT), { opacity: 0, duration: 0.01, stagger: 0.022 }, F + 0.2);
      A.wires(tl, $('#red'), F + 1.0, { only: 'type', d: 0.45 });
      const outT = at('out', F, 9.52);
      tl.from(out, { x: -36, opacity: 0, duration: 0.45, ease: 'power2.out' }, outT);
      sfx('pop', outT + 0.1, 0.4);
      tl.from(gl('#red', LEFT, 99), { opacity: 0, duration: 0.01, stagger: 0.03 }, at('nat', outT, 10.16) - 0.2);

      // like Map<K, V>: two type parameters; each hopper glows as keys and values are named
      const Mp = cue.map;
      A.fadeUp(tl, $('#code'), Mp, { y: 10, d: 0.45 });
      A.fadeIn(tl, $('#cc'), at('parameters,', Mp, 11.84) - 0.1, 0.45);
      sfx('pop', Mp, 0.3);
      [at('keys', Mp, 13.76), at('values.', Mp, 14.08)].forEach((tt, i) => {
        flash(stars[i], tt);
        tl.to(cards[i], { y: -5, duration: 0.18, yoyo: true, repeat: 1, ease: 'power1.out' }, tt);
      });

      // idle
      A.pulse(tl, wires, bld + 1.0, F - bld - 1.0, { to: 0.4 });
      A.pulse(tl, $('#cap'), outT + 0.6, dur - outT - 0.8, { to: 0.6 });
    },
  };
})(window);
