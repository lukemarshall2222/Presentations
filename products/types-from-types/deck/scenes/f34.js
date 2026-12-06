/* F34 · Mini ID card */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { idcard } = D;
  const ID = { name: 'λω', fam: 'types on types', fc: 'q', rows: [['EXTENDED TO', 'System Fω (Girard, 1972)'], ['NEW', 'type constructors · kinds · the sort box'],
    ['RULES', 'seven, most of them on two floors'], ['KEPT', 'Subject Reduction · every computation ends\ntypes unique up to conversion']] };
  // highlight bands for the NEW, RULES and KEPT rows, in the card's own (unscaled) coordinates
  const BANDS = [[150, 52, '#ff86b4'], [210, 52, '#3fd1c0'], [270, 72, '#5fd99a']];

  G.SCENES.F34 = {
    title: 'Mini ID card',
    defaults: { duration: 16.16, cues: {} },
    svg: () =>
      `<g id="idc">${idcard(270, 30, 0.85, ID)}<g transform="translate(270 30) scale(0.85)">` +
        BANDS.map(([y, h, c], i) => `<rect class="band" data-i="${i}" x="10" y="${y}" width="440" height="${h}" rx="8" fill="${c}" fill-opacity=".13" stroke="${c}" stroke-width="2" opacity="0"/>`).join('') + '</g></g>',

    build(tl, { $, $$, at, sfx }) {
      const dur = 16.16;
      // card children: frame, header strip, name, family pill (rect, text), then label/value per row
      const k = [...$('#idc > g:first-child').children], [, , name, famR, famT] = k;
      const row = i => [k[5 + i * 2], k[6 + i * 2]], bands = $$('#idc .band');

      // the empty card arrives; "lambda omega" fills its header
      A.pop(tl, $('#idc'), 0.1, { from: 0.85, d: 0.55 });
      tl.set(k.slice(2), { opacity: 0 }, 0); // everything inside is written in below
      sfx('flip', 0.1, 0.35);
      const lw = at('lambda', 0, 1.04);
      tl.fromTo(name, { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: 0.4, ease: 'power2.out', immediateRender: false }, lw - 0.1);
      sfx('pop', lw, 0.35);
      // "types that depend on types": the family pill
      const ty = at('Types', lw, 2.56);
      tl.fromTo([famR, famT], { opacity: 0, y: -8 }, { opacity: 1, y: 0, duration: 0.4, ease: 'back.out(2)', immediateRender: false }, ty - 0.1);
      sfx('tick', ty, 0.3);
      // the lineage row, quietly, before NEW
      const show = (els, tm) => tl.fromTo(els, { opacity: 0, x: -8 }, { opacity: 1, x: 0, duration: 0.35, stagger: 0.1, immediateRender: false }, tm);
      show(row(0), at('types.', ty, 3.84) + 0.15);

      // "New: type constructors, kinds, and box": typed as it is said
      const nw = at('New:', ty, 4.96), tc = at('type', nw, 5.76), bx = at('box.', tc, 7.68);
      show(row(1)[0], nw - 0.1);
      tl.set(row(1)[1], { opacity: 1 }, nw);
      A.type(tl, row(1)[1], tc - 0.1, { d: bx + 0.35 - tc });
      tl.to(bands[0], { opacity: 1, duration: 0.3 }, nw - 0.1);
      sfx('tick', nw, 0.3);
      sfx('type', tc, 0.3);
      tl.to(bands[0], { attr: { 'fill-opacity': 0.3 }, duration: 0.25, yoyo: true, repeat: 1 }, bx);

      // "Seven rules, most of them working on two floors"
      const sv = at('Seven', bx, 8.72), fl = at('floors.', sv, 11.28);
      tl.to(bands[0], { opacity: 0, duration: 0.35 }, sv - 0.2);
      show(row(2)[0], sv - 0.1);
      tl.set(row(2)[1], { opacity: 1 }, sv);
      A.type(tl, row(2)[1], sv + 0.1, { d: fl + 0.35 - sv });
      tl.to(bands[1], { opacity: 1, duration: 0.3 }, sv - 0.1);
      sfx('tick', sv, 0.3);
      tl.to(bands[1], { attr: { 'fill-opacity': 0.3 }, duration: 0.25, yoyo: true, repeat: 1 }, at('two', sv, 11.04));

      // "And it keeps the guarantees, with types unique up to conversion"
      const kp = at('keeps', fl, 12.48), un = at('types', kp, 14.24), cv = at('conversion.', un, 15.6);
      const [kl, kv] = row(3), ts = kv.querySelectorAll('tspan');
      tl.to(bands[1], { opacity: 0, duration: 0.35 }, kp - 0.5);
      show(kl, kp - 0.3);
      tl.set(kv, { opacity: 1 }, kp - 0.3);
      ts.forEach((s, i) => tl.fromTo(s, { attr: { 'fill-opacity': 0 } }, { attr: { 'fill-opacity': 1 }, duration: 0.45 }, i ? un - 0.15 : kp));
      tl.to(bands[2], { opacity: 1, duration: 0.3 }, kp - 0.3);
      sfx('chime', kp, 0.35);
      sfx('tick', un, 0.3);
      tl.to(bands[2], { attr: { 'fill-opacity': 0.32 }, duration: 0.25, yoyo: true, repeat: 1 }, cv - 0.1);
      sfx('ding', cv, 0.3);

      // idle motion: the card drifts, the header breathes
      A.bob(tl, $('#idc'), 0.8, dur - 1.1, 2);
      A.pulse(tl, k[1], 1.6, 3.2, { to: 0.75 });
    },
  };
})(window);
