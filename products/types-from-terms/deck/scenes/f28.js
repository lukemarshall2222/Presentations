/* F28 · The rules come for free */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.TFM, { t, box, line, term, logic, ndrule, rule } = D;
  const s = 15, AP1 = 'Γ, x : A ⊢ M : B', AP2 = 'Γ ⊢ Πx : A. B : s', CA = 'Γ ⊢ M N : B[x := N]';
  const PW = term.w(AP1, s) + term.w(AP2, s) + 44, PX = 725 - PW / 2;           // (abst) premisses: left edge
  const XA = term.at(PX, AP1, 5, s, 'start');                                    // the ':' of x : A in (abst)'s first premiss
  const XB = O.at(730, CA, 13, s);                                               // inside B[x := N] in (appl)'s conclusion
  const pc = D.col('m');
  // a dashed parchment link, revealed by drawing a solid mask path along it (DrawSVG would overwrite the dashes)
  const dlink = (id, d) => `<mask id="f28${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="563"><path id="${id}m" d="${d}" fill="none" stroke="#fff" stroke-width="8"/></mask>` +
    `<path id="${id}" d="${d}" mask="url(#f28${id})" fill="none" stroke="${pc}" stroke-width="1.6" stroke-dasharray="4 4"/>`;

  G.SCENES.F28 = {
    title: 'The rules come for free',
    defaults: { duration: 44.4, cues: { match: 11.44, intro: 19.36, extra: 28, arrow: 36.32 } },
    svg: () =>
      `<g id="elim">${ndrule(240, 140, '(∀-elim)', ['∀x∈S P(x)', 'N ∈ S'], 'P(N)', { s: 17 })}</g>` +
      `<g id="appl">${rule(730, 140, '(appl)', ['Γ ⊢ M : Πx : A. B', 'Γ ⊢ N : A'], CA, 'a', { s })}</g>` +
      // the Mirror's first link: P(N) ↔ B[x := N]
      dlink('lk1', `M264 138 C400 ${140 + 24} 560 ${140 + 24} ${XB} ${140 + 6}`) +
      `<g id="lk1t">${t(470, 190, 'P(N) ↔ B[x := N]', { a: 'middle', s: 13, c: 'm' })}</g>` +
      `<g id="fa">${t(470, 80, '∀ ↔ Π', { a: 'middle', s: 14, c: 'm', w: 700 })}</g>` +
      // (∀-intro): its flag, the pole growing down, P(x), the bar, the conclusion
      `<g id="flag"><rect x="120" y="250" width="130" height="28" rx="3" fill="#2a2618" stroke="${pc}" stroke-width="1.6"/>${logic(134, 270, 'let x ∈ S', { s: 15 })}</g>` +
      `<g id="pole">${line(124, 278, 124, 330, 'm', { sw: 2 })}</g>` +
      `<g id="px">${logic(150, 318, 'P(x)', { s: 17 })}</g>` +
      `<g id="bar">${line(110, 340, 300, 340, 'm', { sw: 1.6 })}</g>` +
      `<g id="ic">${logic(205, 368, '∀x∈S P(x)', { s: 17, a: 'middle' })}</g>` +
      `<g id="in">${t(310, 345, '(∀-intro)', { s: 15, c: 'm', w: 800 })}</g>` +
      `<g id="abst">${rule(725, 360, '(abst)', [AP1, AP2], 'Γ ⊢ λx : A. M : Πx : A. B', 'b', { s })}</g>` +
      // the flag ↔ x : A
      dlink('lk2', `M252 262 C360 232 ${XA - 70} 250 ${XA} 308`) +
      `<g id="lk2t">${t(470, 290, 'the flag ↔ x : A', { a: 'middle', s: 13, c: 'm' })}</g>` +
      // only the type side: the well-formedness check, contexts and proof objects
      `<g id="wf">${box(PX + term.w(AP1, s) + 38, 360 - s * 3.4, term.w(AP2, s) + 12, s * 1.45, 'q', { fo: 0.06, dash: 1 })}</g>` +
      `<g id="wft">${t(820, 410, 'abst\'s well-formedness check: no logic twin', { a: 'middle', s: 12, c: 'q' })}</g>` +
      `<g id="po">${t(730, 200, 'only the type side: contexts and proof objects (M, N, M N)', { a: 'middle', s: 12, c: 'g' })}</g>` +
      `<g id="ft">${t(500, 480, '(⇒-elim) and (⇒-intro): the arrow cases of (appl) and (abst)', { a: 'middle', s: 15, c: 'm', w: 700 })}</g>`,

    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = (n && n.duration) || 44.4;
      const et = $$('#elim text'), eb = $('#elim line');                 // [∀x∈S P(x), N ∈ S, P(N), (∀-elim)]
      const ag = $$('#appl g.glyphs'), bg = $$('#abst g.glyphs');         // (appl) / (abst): premiss 1, premiss 2, conclusion
      const gi = (grp, i) => grp.querySelector(`.gl[data-i="${i}"]`);
      const glow = (els, tt, sc = 1.35) => tl.to(els, { scale: sc, transformOrigin: '50% 50%', duration: 0.22, yoyo: true, repeat: 1 }, tt);

      // (∀-elim) builds as it is read: the bar and name first, "if P holds for every x in S", "and N is in S", "then P holds for N"
      tl.from(eb, { drawSVG: '50% 50%', duration: 0.5, ease: 'power2.out' }, 0.15);
      tl.from(eb, { opacity: 0, duration: 0.08 }, 0.15);
      tl.from(et[3], { opacity: 0, x: 14, duration: 0.45, ease: 'power2.out' }, 0.35);
      sfx('flip', 0.2, 0.3);
      glow(et[3], at('Using', 0, 4.08), 1.15);
      const p1 = at('P', 4.5, 5.44), p2 = at('N', p1, 8), p3 = at('then', p2, 9.36);
      tl.from(et[0], { opacity: 0, y: -12, duration: 0.4, ease: 'power2.out' }, p1 - 0.15);
      tl.from(et[1], { opacity: 0, y: -12, duration: 0.4, ease: 'power2.out' }, p2 - 0.15);
      tl.from(et[2], { opacity: 0, y: 12, duration: 0.4, ease: 'back.out(2)' }, p3);
      sfx('pop', p1 - 0.1, 0.3); sfx('pop', p3 + 0.05, 0.35);

      // "Put application beside it"
      const m = cue.match;
      tl.from($('#appl'), { x: 70, opacity: 0, duration: 0.6, ease: 'power3.out' }, m);
      sfx('whoosh', m, 0.35);
      // "the for all is the pi"
      const fa = at('pi', m, 14.48);
      A.fadeUp(tl, $('#fa'), at('for', m, 13.52) - 0.1, { y: 6, d: 0.4 });
      glow(et[0], at('all', m, 13.76), 1.1);
      glow(gi(ag[0], 8), fa - 0.05, 1.5);
      // "and P of N is B, with N in place of x": the dashed link draws
      const pn = at('P', fa, 15.52);
      tl.from($('#lk1m'), { drawSVG: 0, duration: 0.8, ease: 'power1.inOut' }, pn - 0.1);
      sfx('snip', pn, 0.3);
      A.fadeUp(tl, $('#lk1t'), pn + 0.4, { y: 6, d: 0.4 });
      glow(et[2], pn, 1.2);
      glow([10, 11, 12, 13, 14, 15, 16, 17, 18].map(i => gi(ag[2], i)), at('B', pn, 16.48) - 0.05, 1.2);
      const np = at('N', pn + 1, 17.36);
      glow(gi(ag[2], 17), np, 1.6);
      glow(gi(ag[2], 12), at('x', np, 18.32), 1.6);

      // (∀-intro): the flag rises, the pole grows down, P(x), the bar, ∀x∈S P(x)
      const ii = cue.intro;
      tl.from($('#flag'), { y: 40, opacity: 0, duration: 0.5, ease: 'back.out(1.8)' }, ii);
      sfx('flip', ii, 0.35);
      // (round caps would leave a dot before these lines draw, so they stay hidden until then)
      tl.set([$('#pole'), $('#bar')], { opacity: 0 }, 0);
      tl.set($('#pole'), { opacity: 1 }, ii + 0.45);
      tl.from($('#pole line'), { drawSVG: 0, duration: 0.5, ease: 'power1.out' }, ii + 0.45);
      A.fadeUp(tl, $('#px'), at('holds', ii, 20.88) - 0.1, { y: 8, d: 0.4 });
      glow($('#flag'), at('arbitrary', ii, 21.6), 1.08);
      tl.set($('#bar'), { opacity: 1 }, at('it', ii + 2, 22.72) - 0.1);
      tl.from($('#bar line'), { drawSVG: '50% 50%', duration: 0.4 }, at('it', ii + 2, 22.72) - 0.1);
      A.fadeIn(tl, $('#in'), at('it', ii + 2, 22.72) + 0.1, 0.4);
      tl.from($('#ic'), { y: 12, opacity: 0, duration: 0.4, ease: 'back.out(2)' }, at('all', ii + 2, 23.36) - 0.1);
      sfx('pop', at('all', ii + 2, 23.36), 0.35);
      // "That's abstraction, with the flag x of type A"
      const ab = at('abstraction', ii, 24.52);
      tl.from($('#abst'), { x: 70, opacity: 0, duration: 0.6, ease: 'power3.out' }, ab - 0.3);
      sfx('whoosh', ab - 0.3, 0.35);
      const fl = at('flag', ab, 25.76);
      tl.from($('#lk2m'), { drawSVG: 0, duration: 0.8, ease: 'power1.inOut' }, fl - 0.1);
      sfx('snip', fl, 0.3);
      A.fadeUp(tl, $('#lk2t'), fl + 0.4, { y: 6, d: 0.4 });
      glow($('#flag'), fl - 0.05, 1.08);
      glow([3, 5, 7].map(i => gi(bg[0], i)), at('x', fl, 26.24), 1.45);

      // "The type side adds two things: contexts, and proof objects."
      const ex = cue.extra;
      tl.to([$('#elim'), $('#flag'), $('#pole'), $('#px'), $('#bar'), $('#ic'), $('#in')], { opacity: 0.5, duration: 0.4 }, ex);
      tl.to([$('#elim'), $('#flag'), $('#pole'), $('#px'), $('#bar'), $('#ic'), $('#in')], { opacity: 1, duration: 0.5 }, at('check', ex, 34.08) + 0.6);
      const ctx = at('contexts', ex, 30.6);
      const gam = [...ag, ...bg].map(g => gi(g, 0));
      glow(gam, ctx, 1.5);
      tl.to(gam, { attr: { fill: D.col('s') }, duration: 0.3, yoyo: true, repeat: 1, repeatDelay: 0.5 }, ctx);
      const po = at('proof', ex, 31.28);
      const prf = [gi(ag[0], 4), gi(ag[1], 4), gi(ag[2], 4), gi(ag[2], 6), gi(bg[0], 11), ...[4, 5, 7, 9, 10, 12].map(i => gi(bg[2], i))];
      tl.to(prf, { attr: { fill: D.col('g') }, duration: 0.3, stagger: 0.04 }, po - 0.1);
      glow(prf, po + 0.1, 1.3);
      A.fadeUp(tl, $('#po'), po, { y: 6, d: 0.4 });
      sfx('shimmer', po, 0.3);
      // "And abstraction adds one check that logic takes for granted."
      glow($('#abst > text'), at('abstraction', ex, 32.72), 1.2);
      const ck = at('check', ex, 34.08);
      tl.from($('#wf'), { opacity: 0, scale: 1.25, transformOrigin: '50% 50%', duration: 0.35, ease: 'power2.out' }, ck - 0.2);
      sfx('stamp', ck - 0.1, 0.35);
      A.fadeUp(tl, $('#wft'), ck + 0.1, { y: 6, d: 0.4 });

      // "The rules for implies are the arrow cases of the same two."
      const ar = cue.arrow;
      A.fadeUp(tl, $('#ft'), ar, { y: 10, d: 0.5 });
      sfx('flip', ar, 0.3);
      glow([$('#appl > text'), $('#abst > text')], at('same', ar, 39.2), 1.2);
      // "Logic's rules weren't added … They were already there.": the two links flash
      const lr = at('Logic\'s', ar, 40.32);
      tl.to([$('#lk1'), $('#lk2')], { attr: { 'stroke-width': 3 }, duration: 0.3, yoyo: true, repeat: 1 }, lr);
      const th = at('already', lr, 43.56);
      tl.to([$('#lk1'), $('#lk2')], { attr: { stroke: D.col('i') }, duration: 0.3, yoyo: true, repeat: 1 }, th - 0.1);
      glow([$('#elim'), $('#ic')], th - 0.1, 1.04);

      // idle: the links breathe, the flag sways a little
      A.pulse(tl, $('#lk1'), pn + 1, 3.2, { to: 0.45 });
      A.bob(tl, $('#flag'), 22.4, 5.4, 2);
      A.pulse(tl, $('#wf'), ck + 0.5, 1.6, { to: 0.5 });
      A.pulse(tl, $('#ft'), ar + 0.8, 3.2, { to: 0.65 });
      A.pulse(tl, $('#lk2'), fl + 1.2, 1.6, { to: 0.45 });
      A.bob(tl, $('#elim'), 10.4, 2.8, 2);
    },
  };
})(window);
