/* F15 · The list of types is gone */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.TFT, { t, box, term, stamp, machine } = D;
  const M = { src: O.SELF, ins: ['∗'], out: '∗', feed: ['λβ : ∗. β'], jam: 0 };

  G.SCENES.F15 = {
    title: 'The list of types is gone',
    defaults: { duration: 34.72, cues: { junk: 5.28, principle: 16.8, kinds: 25.6 } },
    svg: () =>
      `<g id="lbox"><g id="lb">${box(60, 70, 360, 150, 't', { fo: 0.06 })}</g>${t(80, 98, 'the types: a fixed set', { s: 15, c: 't', w: 700 })}` +
      `<g id="list">${O.ty(80, 140, 'α    β    α → β    …', { s: 20 })}</g>` +
      `<g id="hand">${t(80, 190, 'handed in from outside', { s: 14, c: 'd' })}</g></g>` +
      `<g id="mw"><g id="mach">${machine(700, 150, { ...M, jam: undefined, only: 'base' })}</g>` +
      `<g id="feed">${machine(700, 150, { ...M, only: 'feed' })}</g>` +
      `<g id="ex">${O.ty(700, 260, '(λα : ∗. α → α)(λβ : ∗. β)', { s: 18, a: 'middle' })}</g></g>` +
      `<g id="jc">${t(700, 305, 'a machine where a type should go: junk', { a: 'middle', s: 14, c: 'r' })}</g>` +
      `<g id="gone">${stamp(350, 205, 'GONE', 'r', { s: 22 })}</g>` +
      `<g id="j1">${term(250, 390, 'Γ ⊢ A : ∗', { s: 30, a: 'middle' })}</g>` +
      `<g id="j1c">${t(250, 430, 'A is a type: derive it', { a: 'middle', s: 15, c: 'g' })}</g>` +
      `<g id="j2">${term(700, 390, 'Γ ⊢ K : □', { s: 30, a: 'middle' })}</g>` +
      `<g id="j2c">${t(700, 430, 'K is a kind: derive it', { a: 'middle', s: 15, c: 'g' })}</g>` +
      `<g id="bot">${t(500, 495, 'nothing is a type just because it looks like one', { a: 'middle', s: 17, w: 600 })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 34.72;
      const fitB = l => Math.max(2.81, Math.floor(l / 2.8) * 2.8 + 0.01), fitP = l => Math.max(1.61, Math.floor(l / 1.6) * 1.6 + 0.01);

      // the fixed set: a lilac box, its types handed in from outside (they fly in from the left edge)
      A.fadeUp(tl, $('#lbox'), 0.1, { d: 0.5 });
      sfx('pop', 0.1, 0.3);
      const hand = at('fixed', 1, 2.32), gl = $$('#list .gl');
      tl.from(gl, { x: -150, opacity: 0, duration: 0.5, ease: 'power3.out', stagger: 0.08 }, hand - 0.25);
      sfx('whoosh', hand - 0.2, 0.3);
      A.fadeIn(tl, $('#hand'), at('outside', hand, 4) - 0.1, 0.4);
      A.bob(tl, $('#list'), hand + 1.2, fitB(cue.principle - hand - 1.6), 2);

      // junk: the machine, the expression, the machine card dropped into a type hopper
      const j = cue.junk;
      tl.from($('#mach'), { scale: 0.7, opacity: 0, transformOrigin: '50% 50%', duration: 0.5, ease: 'back.out(1.6)' }, j);
      A.wires(tl, $('#mach'), j + 0.4, { only: 'type' });
      sfx('whoosh', j, 0.35);
      const junk = at('junk', j, 7.84);
      A.typeTerm(tl, $('#ex'), junk - 0.2, { per: 0.05 });
      A.wires(tl, $('#ex'), junk + 0.9, { only: 'type' });
      const kids = [...$('#feed').children], card = kids.slice(0, 3), marks = kids.slice(3);
      const feeds = at('feeds', junk, 10.88);
      tl.from(card, { y: -70, opacity: 0, duration: 0.45, ease: 'power2.in' }, feeds - 0.1);
      sfx('flip', feeds + 0.3, 0.4);
      const hop = $$('#mach path').find(q => q.getAttribute('fill') === '#211d30'), hopper = at('hopper', feeds, 12.08);
      tl.to(hop, { attr: { 'stroke-width': 4 }, duration: 0.2, yoyo: true, repeat: 1 }, hopper);
      // "wants a type": the hopper's ∗ glows
      const want = at('type', hopper, 13.28);
      tl.to($$('#mach .glyphs')[1], { scale: 1.5, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1 }, want - 0.1);
      // "it looks like a type": the expression brightens
      const looks = at('looks', want, 14.24);
      tl.to($('#ex'), { scale: 1.06, transformOrigin: '50% 50%', duration: 0.3, yoyo: true, repeat: 1 }, looks - 0.1);
      // "it isn't": the hopper jams red
      const isnt = at("isn't", looks, 15.76);
      tl.to(hop, { attr: { stroke: D.col('r') }, duration: 0.15 }, isnt);
      tl.from(card[0], { attr: { stroke: D.col('t'), fill: '#241f36' }, duration: 0.15 }, isnt);
      tl.from(marks, { opacity: 0, scale: 0.3, transformOrigin: '50% 50%', duration: 0.3, ease: 'back.out(3)' }, isnt);
      A.shake(tl, $('#mw'), isnt + 0.05, 5);
      A.fadeUp(tl, $('#jc'), isnt + 0.1, { y: 6, d: 0.35 });
      sfx('zap', isnt, 0.45);

      // the principle: the fixed set crumbles under a GONE stamp
      const p = cue.principle;
      tl.from($('#gone'), { scale: 2.2, opacity: 0, transformOrigin: '50% 50%', duration: 0.35, ease: 'power3.in' }, p);
      sfx('stamp', p + 0.3, 0.55);
      gl.forEach((g, i) => tl.to(g, { y: 26 + (i % 3) * 9, rotation: (i % 2 ? 1 : -1) * (8 + i * 3), opacity: 0, duration: 0.7, ease: 'power2.in' }, p + 0.35 + i * 0.04));
      tl.to($('#lb'), { opacity: 0.3, duration: 0.6 }, p + 0.4);
      tl.to($('#hand'), { opacity: 0.25, duration: 0.6 }, p + 0.4);
      const nothing = at('nothing', p, 18);
      A.fadeUp(tl, $('#bot'), nothing - 0.15, { y: 8, d: 0.5 });
      // something is a type only if the rules derive it has type ∗
      const some = at('something', p, 21.2);
      A.pop(tl, $('#j1'), some - 0.1, { from: 0.6, d: 0.45 });
      sfx('pop', some, 0.35);
      A.fadeUp(tl, $('#j1c'), at('derive', some, 23.4) - 0.1, { y: 6, d: 0.4 });
      const star = at('star', some, 24.72), j1g = $$('#j1 .gl');
      tl.to(j1g[j1g.length - 1], { scale: 1.45, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1 }, star - 0.1);

      // kinds: Γ ⊢ K : □
      const k = cue.kinds;
      A.pop(tl, $('#j2'), k, { from: 0.6, d: 0.45 });
      sfx('pop', k, 0.35);
      A.fadeUp(tl, $('#j2c'), at('derive', k, 27.12) - 0.1, { y: 6, d: 0.4 });
      const bx = at('box', k, 28.56), j2g = $$('#j2 .gl');
      tl.to(j2g[j2g.length - 1], { scale: 1.45, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1 }, bx - 0.1);
      sfx('chime', bx, 0.35);

      // the system checks its own types, with the same judgement it uses for terms: both ⊢ light up
      const checks = at('checks', bx, 30.32), same = at('judgement', checks, 32.72);
      tl.to([$('#j1c'), $('#j2c')], { scale: 1.08, transformOrigin: '50% 50%', duration: 0.3, yoyo: true, repeat: 1 }, checks - 0.1);
      const turn = [$$('#j1 .gl')[1], $$('#j2 .gl')[1]];
      tl.to(turn, { attr: { fill: D.col('i') }, scale: 1.35, transformOrigin: '50% 50%', duration: 0.3, ease: 'back.out(2)' }, same - 0.2);
      sfx('shimmer', same - 0.2, 0.3);

      // idle
      A.bob(tl, $('#mw'), p + 0.5, fitB(dur - p - 0.7), 2.5);
      A.pulse(tl, $('#gone'), p + 1.2, fitP(some - p - 1.4), { to: 0.7 });
      A.pulse(tl, $('#bot'), same + 0.4, fitP(dur - same - 0.5), { to: 0.6 });
    },
  };
})(window);
