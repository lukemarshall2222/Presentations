/* F30 · The shape picks the rule */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.OWF, { t, term, box, badge, trio } = D;

  G.SCENES.F30 = {
    title: 'The shape picks the rule',
    defaults: { duration: 25.04, cues: { gen: 4.64, sub: 12.88, uniq: 17.76 } },
    svg: () =>
      `<g id="trio">${trio(219, 22, { typed: true, rules: 1 })}</g>` +
      `<g id="gen">${t(500, 242, 'Generation Lemma: the term\'s shape decides the last rule', { a: 'middle', s: 17, w: 700 })}</g>` +
      `<g id="gen2">${t(500, 266, 'derivations are syntax-directed', { a: 'middle', s: 14, c: 'd' })}</g>` +
      `<g id="sub">${box(30, 295, 455, 235, '#ee8fd8', { fo: 0.04 })}${t(48, 322, 'Subterm Lemma', { s: 16, c: '#ee8fd8', w: 800 })}${t(48, 346, 'every subterm of a legal term is legal', { s: 14 })}</g>` +
      `<g id="chk">${term(257, 398, O.CHK, { s: 22, a: 'middle', wires: false, hl: [[9, 18, 'g', 0.15]] })}</g>` +
      `<g id="sj">${term(257, 455, 'z : δ ⊢ λu : γ. z : γ → δ', { s: 17, a: 'middle', wires: false })}</g>` +
      `<g id="sj2">${t(257, 485, 'for any type δ', { a: 'middle', s: 13, c: 'd' })}</g>` +
      `<g id="uq">${box(515, 295, 455, 235, '#ee8fd8', { fo: 0.04 })}${t(533, 322, 'Uniqueness of Types', { s: 16, c: '#ee8fd8', w: 800 })}${t(533, 346, 'in a given context, at most one type', { s: 14 })}</g>` +
      `<g id="ch">${t(742, 390, 'Church-style: one context, one type', { a: 'middle', s: 15 })}</g>` +
      `<g id="one">${badge(742, 422, 'γ → β', { s: 17, c: 'g' })}</g>` +
      `<g id="cu">${t(742, 470, 'Curry-style: many types fit', { a: 'middle', s: 15, c: 'd' })}</g>` +
      [[600, 'δ → α'], [690, 'γ → β'], [845, '(α → α) → α → β']].map(([x, ty], i) => `<g class="many" data-x="${x}">${badge(x, 505, ty, { s: 13, c: 'd' })}</g>`).join(''),

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 25.04, cards = [...$('#trio > g').children].filter(e => e.tagName === 'rect');
      const rules = $$('#trio .sf');
      // the three term cards; each drops its rule
      tl.from(cards, { opacity: 0, y: -10, duration: 0.45, stagger: 0.15 }, 0.15);
      tl.from($$('#trio > g > text, #trio > g > .glyphs'), { opacity: 0, duration: 0.45, stagger: 0.05 }, 0.3);
      sfx('flip', 0.15, 0.3);
      const r0 = at('one', 0, 2.48) - 0.1;
      rules.forEach((r, i) => {
        const tm = r0 + i * 0.45;
        tl.from(r.querySelector('line'), { drawSVG: 0, duration: 0.25 }, tm);
        tl.from(r.querySelector('polygon'), { opacity: 0, duration: 0.1 }, tm + 0.2);
        tl.from([r.querySelector('rect'), r.querySelector('text')], { y: -22, opacity: 0, duration: 0.5, ease: 'bounce.out' }, tm + 0.15);
        sfx('blip', tm + 0.3, 0.3);
      });

      // Generation Lemma: read backwards, the shape tells you the last rule
      const gn = cue.gen;
      A.fadeUp(tl, $('#gen'), gn);
      const sh = at('shape', gn, 7.52);
      [0, 1, 2].forEach(i => {
        tl.to(cards[i], { attr: { 'fill-opacity': 0.35 }, duration: 0.25, yoyo: true, repeat: 1 }, sh + i * 0.5);
        tl.to(rules[i].querySelector('rect'), { attr: { 'fill-opacity': 0.5 }, duration: 0.25, yoyo: true, repeat: 1 }, sh + i * 0.5 + 0.25);
      });
      A.fadeUp(tl, $('#gen2'), at('which', gn, 8.96));
      tl.to($('#gen text'), { scale: 1.06, transformOrigin: '50% 50%', duration: 0.3, yoyo: true, repeat: 1 }, at('Generation', gn, 11.36));
      sfx('ding', at('Generation', gn, 11.36), 0.35);

      // Subterm Lemma: a piece glows, and is legal on its own
      const sb = cue.sub;
      A.fadeUp(tl, $('#sub'), sb);
      A.typeTerm(tl, $('#chk'), sb + 0.3, { per: 0.03 });
      const pc = at('piece', sb, 14.8);
      tl.from($('#chk .hl'), { scaleX: 0, transformOrigin: '0% 50%', opacity: 0, duration: 0.5, ease: 'power2.out' }, pc);
      sfx('shimmer', pc, 0.35);
      const lg = at('legal', pc + 0.6, 16.32);
      tl.from($('#sj'), { y: -50, scale: 0.8, opacity: 0, transformOrigin: '50% 50%', duration: 0.6, ease: 'power2.out' }, lg - 0.2);
      A.fadeIn(tl, $('#sj2'), lg + 0.5);
      A.bob(tl, $('#trio'), 5, sb - 5.5, 2);

      // Uniqueness: one green badge, unlike Curry-style's scatter
      const uq = cue.uniq;
      A.fadeUp(tl, $('#uq'), uq);
      A.fadeUp(tl, $('#ch'), at('given', uq, 18.56));
      const om = at('one', uq, 21.04);
      A.pop(tl, $('#one'), om - 0.1);
      sfx('pop', om, 0.4);
      A.fadeUp(tl, $('#cu'), at('Curry\'s', uq, 22.56));
      const mf = at('many', uq, 23.84);
      $$('.many').forEach((m, i) => tl.from(m, { x: 742 - +m.dataset.x, y: -35, scale: 0.4, opacity: 0, transformOrigin: '50% 50%', duration: 0.55, ease: 'back.out(1.6)' }, mf - 0.6 + i * 0.12));
      sfx('dice', mf - 0.5, 0.4);
      A.pulse(tl, $('#one'), om + 0.6, dur - om - 0.6, { to: 0.6 });
      tl.to({}, { duration: 0.01 }, dur + 1.1);
    },
  };
})(window);
