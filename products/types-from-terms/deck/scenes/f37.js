/* F37 · Mini ID card */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { idcard } = D;
  const ID = { name: 'λP', fam: 'types on terms', fc: 'c', rows: [['NEW', 'families of types · Π-types (the dependent product)'], ['RULES', 'seven; (form), (appl), (abst) rewritten for Π'],
    ['CODES', 'minimal predicate logic: ⇒ as →, ∀ as Π'], ['BIG IDEA', 'propositions as types, proofs as terms']] };
  // highlight bands for the four rows, in the card's own (unscaled) coordinates: coral (new), lilac (rules), parchment (logic), green (proofs)
  const BANDS = [[90, D.col('c')], [150, D.col('t')], [210, D.col('m')], [270, D.col('g')]];

  G.SCENES.F37 = {
    title: 'Mini ID card',
    defaults: { duration: 19.36, cues: {} },
    svg: () =>
      `<g id="idc">${idcard(270, 25, 0.85, ID)}<g transform="translate(270 25) scale(0.85)">` +
        BANDS.map(([y, c], i) => `<rect class="band" data-i="${i}" x="10" y="${y}" width="440" height="52" rx="8" fill="${c}" fill-opacity=".13" stroke="${c}" stroke-width="2" opacity="0"/>`).join('') + '</g></g>',

    build(tl, { $, $$, at, sfx }) {
      const dur = 19.36;
      // card children: frame, header strip, name, family pill (rect, text), then label/value per row
      const k = [...$('#idc > g:first-child').children], [, head, name, famR, famT] = k;
      const row = i => [k[5 + i * 2], k[6 + i * 2]], bands = $$('#idc .band');
      const show = (els, tm) => tl.fromTo(els, { opacity: 0, x: -8 }, { opacity: 1, x: 0, duration: 0.35, immediateRender: false }, tm);

      // the empty card arrives; "lambda P" fills its header
      A.pop(tl, $('#idc'), 0.05, { from: 0.85, d: 0.5 });
      tl.set(k.slice(2), { opacity: 0 }, 0);
      sfx('flip', 0.05, 0.35);
      const lw = at('lambda', 0, 1.12);
      tl.fromTo(name, { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: 0.4, ease: 'power2.out', immediateRender: false }, lw - 0.1);
      sfx('pop', lw, 0.35);
      // "Types that depend on terms": the coral family pill
      const ty = at('Types', lw, 2.48);
      tl.fromTo([famR, famT], { opacity: 0, y: -8 }, { opacity: 1, y: 0, duration: 0.4, ease: 'back.out(2)', immediateRender: false }, ty - 0.1);
      sfx('tick', ty, 0.3);
      tl.fromTo(head, { attr: { 'fill-opacity': 1 } }, { attr: { 'fill-opacity': 0.6 }, duration: 0.25, yoyo: true, repeat: 1, immediateRender: false }, at('terms.', ty, 3.68));

      // each row: its band lights, the label slides in, the value types as it is said
      const rowIn = (i, labT, from, to, prev) => {
        if (prev != null) tl.to(bands[prev], { opacity: 0, duration: 0.35 }, labT - 0.3);
        tl.to(bands[i], { opacity: 1, duration: 0.3 }, labT - 0.1);
        show(row(i)[0], labT - 0.1);
        tl.set(row(i)[1], { opacity: 1 }, from - 0.1);
        A.type(tl, row(i)[1], from - 0.1, { d: Math.max(0.6, to - from) });
        sfx('tick', labT, 0.3);
        sfx('type', from, 0.25);
      };
      // NEW: families of types and Π-types
      const nw = at('New:', ty, 4.96), fam = at('families', nw, 5.76), pt = at('types.', fam + 0.5, 7.52);
      rowIn(0, nw, fam, pt + 0.4);
      tl.to(bands[0], { attr: { 'fill-opacity': 0.3 }, duration: 0.25, yoyo: true, repeat: 1 }, at('pi', fam, 7.2) - 0.05);
      // RULES: seven, three rewritten for Π
      const sv = at('Seven', pt, 8.56), pi = at('pi.', sv, 11.04);
      rowIn(1, sv, sv + 0.15, pi + 0.35, 0);
      tl.to(bands[1], { attr: { 'fill-opacity': 0.3 }, duration: 0.25, yoyo: true, repeat: 1 }, at('three', sv, 9.8) - 0.05);
      // CODES: minimal predicate logic
      const it = at('It', pi, 11.92), cd = at('codes', it, 12.08), lg = at('logic.', cd, 13.44);
      rowIn(2, it, cd, lg + 0.7, 1);
      // BIG IDEA: propositions as types, proofs as terms
      const an = at('And', lg, 14.48), pr = at('propositions', an, 16.08), tm = at('terms.', pr, 18.56);
      rowIn(3, at('big', an, 14.8), pr, tm + 0.35, 2);
      tl.to(bands[3], { attr: { 'fill-opacity': 0.32 }, duration: 0.25, yoyo: true, repeat: 1 }, at('proofs', pr, 17.92) - 0.05);
      sfx('chime', tm, 0.35);

      // idle: the card drifts; the header strip breathes
      A.bob(tl, $('#idc'), 0.7, dur - 0.9, 2);
      A.pulse(tl, head, 4.2, 3.2, { to: 0.8 });
      tl.to({}, { duration: 0.01 }, dur - 0.1);
    },
  };
})(window);
