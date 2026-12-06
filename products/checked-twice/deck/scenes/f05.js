/* F05 · Models, and what is trusted
   Three blueprint outlines fill in as each model is named; the trusted cell_with_own card types in, a gold
   highlight finds the line no proof reads, and the padlock drops onto it on "trusted"; on {reg} its name
   flies into the register ledger; on {count} a mini Ladder arrives, the Verus bracket slides onto Source
   and the counter rolls up to 1,247. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.CT;
  const { P, t, box, g, rs, trust } = D;
  const MODELS = [['hw_model.rs', 'the NVIC · BASEPRI ·\nthe MPU\'s decision ·\nthe exception frame'], ['stub_model.rs', 'the assembly stubs'], ['history.rs', 'the ghost history\nof a run']];
  const CL = ['#[verifier::external_body]', 'fn cell_with_own<T, R, F: FnOnce(&mut T) -> R>(cell: &ResourceCell<T>, f: F) -> (r: R)',
    've|    requires forall|v: &mut T| #[trigger] f.requires((v,)),', 've|    ensures exists|v: &mut T| #[trigger] f.ensures((v,), r),'];
  const FS = 12, LH = 18, SZ = rs.size(CL, FS);

  G.SCENES.F05 = {
    title: 'Models, and what is trusted',
    defaults: { duration: 36.8, cues: { trust: 14.08, reg: 26.2, count: 31.28 } },
    svg: () =>
      g(MODELS.map(([nm, d], i) => `<g class="mdl" data-i="${i}">` + `<g class="mbox">${box(40 + i * 310, 64, 290, 104, 's', { fo: 0.06, dash: 1, rx: 8 })}</g>` +
        `<g class="mname">${t(56 + i * 310, 92, nm, { s: 15, m: 1, c: 's', w: 700 })}</g>` + `<g class="mdesc">${t(56 + i * 310, 118, d, { s: 13, c: 'p' })}</g></g>`).join(''), { id: 'models' }) +
      g(rs(40, 196, CL, { s: FS }) + `<rect id="hl" x="46" y="${196 + 8}" width="${SZ.w - 12}" height="${LH}" rx="4" fill="${P.tr}" fill-opacity=".16"/>`, { id: 'card' }) +
      g(trust(712, 222, { s: 1.4 }), { id: 'pad' }) +
      g(t(712 + 12 * 1.4, 222 + 6 * 1.4, 'trusted: body not read', { s: 13, c: 'tr', w: 600 }), { id: 'padl' }) +
      g(box(700, 250, 260, 74, 'tr', { fo: 0.06 }), { id: 'ledger' }) +
      g(t(714, 274, 'docs/proof_assumptions.toml', { s: 12, m: 1, c: 'tr' }), { id: 'lt' }) +
      g(t(714, 296, 'cargo xtask check fails on\nany trusted item not listed', { s: 12, c: 'p' }), { id: 'lr' }) +
      g(N.mini(60, 360, { w: 190, h: 30, br: [[1, 1, 've', 'Verus']] }), { id: 'mini' }) +
      g(t(400, 400, '1,247 verified', { s: 34, w: 800, c: 've' }), { id: 'count' }) +
      g(t(400, 432, 'rsk-logic 353 · rsk-kernel 489 · rsk 78 · rsk-gen 327', { s: 14, c: 'p' }), { id: 'crates' }) +
      g(N.path('Verus 0.2026.10.04 · Z3 4.16.0', 400, 462), { id: 'ver' }) +
      '<g id="fx"></g>',
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 36.8;
      const mdl = $$('#models .mdl');

      // three blueprint outlines wait; each fills in as its model is named
      tl.fromTo($$('#models .mbox'), { opacity: 0 }, { opacity: 0.35, duration: 0.5, stagger: 0.12 }, 0.3);
      const tm = [at('interrupt', 4, 5.52), at('assembly', 6, 8.8), at('history', 8, 10.08)];
      A.pulse(tl, $('#models'), 1.0, tm[0] - 1.2, { to: 0.6 });
      mdl.forEach((m, i) => {
        tl.to(m.querySelector('.mbox'), { opacity: 1, duration: 0.35 }, tm[i] - 0.1);
        A.typeRow(tl, m.querySelector('.mname'), tm[i] - 0.1, { d: 0.45, steps: 12 });
        sfx('pop', tm[i] - 0.1, 0.3);
      });
      // the first model lists three parts: each appears as it is named
      const sp = $$('#models .mdl[data-i="0"] .mdesc tspan');
      [tm[0] + 0.2, at('memory', tm[0], 6.96), at('memory', tm[0], 6.96) + 0.8].forEach((w, k) =>
        tl.fromTo(sp[k], { attr: { 'fill-opacity': 0 } }, { attr: { 'fill-opacity': 1 }, duration: 0.35 }, w));
      A.fadeUp(tl, mdl[1].querySelector('.mdesc'), tm[1] + 0.3, { y: 6 });
      A.fadeUp(tl, mdl[2].querySelector('.mdesc'), tm[2] + 0.3, { y: 6 });
      // the code is proved against the model: the outlines flash teal in turn
      const tpv = at('proved', tm[2], 12.36);
      tl.to($$('#models .mbox rect'), { attr: { stroke: P.ve }, duration: 0.3, yoyo: true, repeat: 1, stagger: 0.2 }, tpv - 0.1);

      // {trust}: the trusted contract card types in
      const rl = $$('#card .rl'), hl = $('#hl');
      tl.from($('#card .rsbg'), { opacity: 0, duration: 0.4 }, cue.trust);
      A.typeRow(tl, rl[0], cue.trust + 0.15, { d: 0.5, steps: 12 });
      A.typeRow(tl, rl[1], cue.trust + 0.6, { d: 1.1, steps: 30 });
      A.lines(tl, rl.slice(2), cue.trust + 1.7, { per: 0.25 });
      sfx('type', cue.trust + 0.15, 0.25);
      // a single register access: the gold bar sits on the function, then on the line that says its body is not read
      const t1 = at('single', cue.trust, 16.48);
      tl.from(hl, { opacity: 0, duration: 0.3 }, t1);
      tl.set(hl, { y: LH }, 0);
      A.hlTo(tl, hl, at('see', t1, 20.96) - 0.1, 0);
      A.glow(tl, rl.slice(2), at('contracts', t1, 22.84), { from: 0.4, d: 0.2, repeat: 1 });
      // the padlock drops onto the trusted card
      const tt = at('trusted:', t1, 23.52) - 0.15;
      tl.from($('#pad'), { y: -70, opacity: 0, duration: 0.55, ease: 'bounce.out' }, tt);
      sfx('door', tt + 0.3, 0.35);
      A.slideIn(tl, $('#padl'), at('stated,', tt, 24.16), { x: -12 });
      tl.to(hl, { opacity: 0, duration: 0.4 }, cue.reg - 0.6);

      // {reg}: the register ledger: the trusted item's name flies in; the build's check line types in
      A.slideIn(tl, $('#ledger'), cue.reg, { x: 40 });
      A.fly(tl, $('#fx'), 'cell_with_own', 200, 236, 830, 278, cue.reg + 0.35, { c: 'tr', s: 13, d: 0.8, lift: 50 });
      sfx('whoosh', cue.reg + 0.35, 0.25);
      A.typeRow(tl, $('#lt'), cue.reg + 1.0, { d: 0.7, steps: 20 });
      const tk = at('check', cue.reg, 28.96) - 0.2;
      tl.fromTo($$('#lr tspan'), { attr: { 'fill-opacity': 0 } }, { attr: { 'fill-opacity': 1 }, duration: 0.35, stagger: 0.7 }, tk);
      A.bob(tl, $('#pad'), tt + 1.0, cue.count - tt - 1.2, 2);

      // {count}: the mini Ladder; the Verus bracket slides onto Source; the counter rolls up to 1,247
      tl.from($$('#mini .shelf'), { y: 10, opacity: 0, duration: 0.4, stagger: { each: 0.08, from: 'end' } }, cue.count);
      const tv = at('verus', cue.count, 32.08);
      tl.from($('#mini .brkt'), { x: 70, opacity: 0, duration: 0.6, ease: 'power3.out' }, tv - 0.2);
      tl.to($('#mini .shelf[data-i="1"] rect'), { attr: { 'fill-opacity': 0.3 }, duration: 0.4 }, tv + 0.3);
      sfx('whoosh', tv - 0.2, 0.3);
      const ct = $('#count text'), st = { v: 0 };
      const tc = at('twelve', tv, 33.12) - 0.4, tend = at('items,', tv, 34.64);
      tl.from(ct, { opacity: 0, duration: 0.3 }, tc - 0.1);
      tl.fromTo(st, { v: 0 }, { v: 1247, duration: tend - tc, ease: 'power2.out', immediateRender: false,
        onUpdate: () => { ct.textContent = Math.round(st.v).toLocaleString('en-US') + ' verified'; } }, tc);
      A.flash(tl, ct, tend, 1.08);
      sfx('ding', tend, 0.35);
      A.fadeUp(tl, $('#crates'), at('four', tend, 35.76) - 0.3, { y: 6 });
      A.fadeIn(tl, $('#ver'), at('four', tend, 35.76) + 0.1, 0.4);
    },
  };
})(window);
