/* F32 · Work from the goal */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.TFM, { t, box, term, logic, flags } = D;
  // every item gets its own step tag (11, 12, …) so each flag, pole and goal can be animated on its own word
  const ITEMS = [{ flag: 'S : ∗', n: '(a)', f: 11 }, { flag: 'Q : S → S → ∗', n: '(b)', f: 12 }, { flag: 'z : Πx : S. Πy : S. Q x y', n: '(c)', f: 13 },
    { flag: 'u : S', n: '(d)', f: 14 }, { line: '? : Q u u', n: '(l)', mark: { 0: 'a' }, f: 15 }, { close: 1 },
    { line: '? : Πu : S. Q u u', n: '(m)', why: '(abst)', whyc: 'b', mark: { 0: 'a' }, f: 16 }, { close: 1 },
    { line: '? : ' + O.GOAL, n: '(n)', why: '(abst)', whyc: 'b', mark: { 0: 'a' }, f: 17 }];
  const LX = 200, LY = 222, S = 14;   // where (l) sits: its ? is replaced by z u u at the end
  // a soft glow behind one glyph of a flags line (term at x, baseline y, size s)
  const gglow = (id, x, y, i, n = 1) => `<rect id="${id}" x="${x + i * S * 0.6 - 3}" y="${y - S * 0.95}" width="${n * S * 0.6 + 6}" height="${S * 1.3}" rx="4" fill="${D.col('a')}" fill-opacity=".22" stroke="${D.col('a')}" stroke-width="1.3"/>`;

  G.SCENES.F32 = {
    title: 'Work from the goal',
    defaults: { duration: 31.12, cues: { z: 2.08, u: 11.28, fwd: 18.64 } },
    svg: () =>
      gglow('garr', 156, 298, 28) + gglow('gpi', 178, 260, 4) +
      `<g id="fl">${flags(100, 70, ITEMS, { s: S, lh: 38, ind: 22, whyX: 605 })}</g>` +
      `<g id="lnew">${term(LX, LY, 'z u u : Q u u', { s: S, wires: false, mark: { 0: 'g', 2: 'g', 4: 'g' } })}</g>` +
      `<g id="fwd">${box(620, 140, 360, 230, 'k', { fo: 0.04 })}${t(630, 168, 'forwards', { s: 13, c: 'd', w: 700 })}</g>` +
      `<g id="zu">${term(630, 210, 'z u : Πy : S. Q u y', { s: 18, wires: false })}</g>` +
      `<g id="zul">${logic(640, 234, '∀y∈S Q(u, y)', { s: 13 })}</g>` +
      `<g id="zuu">${term(630, 290, 'z u u : Q u u', { s: 18, wires: false })}</g>` +
      `<g id="zuul">${logic(640, 314, 'Q(u, u)', { s: 13 })}</g>` +
      `<g id="ok">${O.yes(940, 292, 22)}</g>` +
      `<g id="cap">${t(795, 355, 'u goes in for x, then for y', { a: 'middle', s: 13, c: 'c' })}</g>` +
      '<g id="fx"></g>',

    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = (n && n.duration) || 31.12;
      const it = f => [...$$(`#fl .sf[data-f="${f}"]`)];
      const q = f => it(f)[0].querySelector('.gl[data-i="0"]');      // a goal line's ?
      const why = f => [...it(f)[0].children].pop();
      const flagIn = (f, w, len) => {
        const [el, pole] = it(f);
        tl.from(el, { y: 26, opacity: 0, duration: 0.45, ease: 'back.out(1.6)' }, w);
        tl.from(pole.querySelector('line'), { drawSVG: 0, duration: len, ease: 'power1.inOut' }, w + 0.3);
        sfx('flip', w, 0.35);
      };
      const goalIn = (f, w) => {
        const kids = [...it(f)[0].children];
        tl.from(kids.filter(k => k !== why(f) || f === 15), { x: -14, opacity: 0, duration: 0.45, ease: 'power2.out' }, w);
        tl.from(q(f), { scale: 0.2, transformOrigin: '50% 50%', duration: 0.4, ease: 'back.out(3)' }, w + 0.15);
        sfx('blip', w + 0.15, 0.3);
      };

      // the context flags, and the goal underneath
      flagIn(11, 0.1, 0.9); flagIn(12, 0.3, 0.9);
      const g0 = at('goal.', 0, 1.2);
      goalIn(17, g0 - 0.3);
      A.pulse(tl, q(17), g0 + 0.3, 5.8, { to: 0.35 });

      // it's an arrow: (abst). Raise flag z; the new goal is Πu : S. Q u u
      const z = cue.z;
      tl.from($('#garr'), { opacity: 0, scale: 0.3, transformOrigin: '50% 50%', duration: 0.35, ease: 'back.out(2)' }, z);
      sfx('tick', z, 0.3);
      const ab1 = at('abstraction:', z, 3.68);
      tl.fromTo(why(17), { opacity: 0, x: 12 }, { opacity: 1, x: 0, duration: 0.4, ease: 'power2.out' }, ab1);
      const az = at('assume', z, 5.04);
      flagIn(13, az, 1.1);
      tl.to($('#garr'), { opacity: 0, duration: 0.4 }, az + 0.4);
      const ng = at('new', az, 7.92);
      goalIn(16, ng);
      tl.to(q(17), { opacity: 0.3, duration: 0.4 }, ng);
      A.pulse(tl, q(16), ng + 0.6, 7.5, { to: 0.35 });

      // it's a Π: (abst) again. Raise flag u; the new goal is Q u u
      const u = cue.u;
      tl.from($('#gpi'), { opacity: 0, scale: 0.3, transformOrigin: '50% 50%', duration: 0.35, ease: 'back.out(2)' }, u);
      sfx('tick', u, 0.3);
      const ab2 = at('abstraction', u, 12.72);
      tl.fromTo(why(16), { opacity: 0, x: 12 }, { opacity: 1, x: 0, duration: 0.4, ease: 'power2.out' }, ab2);
      const au = at('assume', u, 14.16);
      flagIn(14, au, 0.6);
      tl.to($('#gpi'), { opacity: 0, duration: 0.4 }, au + 0.4);
      const nw = at('Now', au, 16.08);
      goalIn(15, nw + 0.1);
      tl.to(q(16), { opacity: 0.3, duration: 0.4 }, nw + 0.1);
      A.pulse(tl, q(15), nw + 0.7, 12.6, { to: 0.35 });

      // now forwards: z u, then z u u
      const fw = cue.fwd;
      A.fadeUp(tl, $('#fwd'), fw, { y: 12, d: 0.45 });
      sfx('whoosh', fw, 0.3);
      const fz = it(13)[0].querySelector('rect'), fu = it(14)[0].querySelector('rect');
      const flash = (el, w) => tl.to(el, { attr: { stroke: D.col('g') }, duration: 0.25, yoyo: true, repeat: 1 }, w);
      const typeIn = (sel, split, w1, w2) => {
        const g = [...$$(sel + ' .gl')];
        tl.from(g.filter(e => +e.dataset.i <= split), { opacity: 0, duration: 0.01, stagger: 0.12 }, w1);
        tl.from(g.filter(e => +e.dataset.i > split), { opacity: 0, duration: 0.01, stagger: 0.07 }, w2);
      };
      const za = at('z', fw, 20.56), ht = at('has', za, 21.68);
      typeIn('#zu', 2, za, ht);
      flash(fz, za); flash(fu, at('u', za, 21.36));
      sfx('type', za, 0.3);
      A.fadeUp(tl, $('#zul'), at('Q', ht, 23.32), { y: 6, d: 0.4 });
      A.fadeUp(tl, $('#cap'), at('u', ht, 24.64) - 0.1, { y: 6, d: 0.4 });
      const ap = at('Apply', ht, 26.24), qq = at('Q', ap, 27.92);
      typeIn('#zuu', 4, ap + 0.1, qq - 0.1);
      flash(fz, ap); flash(fu, at('u', ap, 26.88));
      sfx('type', ap + 0.1, 0.3);
      A.fadeUp(tl, $('#zuul'), qq + 0.4, { y: 6, d: 0.4 });

      // the goal is filled: z u u flies back into (l), the amber ? gives way, ✓
      const fl = at('The', qq, 29.5), fd = A.fly(tl, $('#fx'), 'z u u', 657, 290, LX + 2.5 * S * 0.6, LY, fl - 0.5, { s: 18, c: D.col('g'), d: 0.6, lift: 70 });
      sfx('whoosh', fl - 0.5, 0.3);
      const land = fl - 0.5 + fd;
      tl.to([...it(15)[0].querySelectorAll('.gl')], { opacity: 0, duration: 0.2 }, land - 0.1);
      tl.from($$('#lnew .gl'), { opacity: 0, duration: 0.25, stagger: 0.03 }, land - 0.05);
      tl.from($('#lnew'), { scale: 1.25, transformOrigin: '0% 50%', duration: 0.4, ease: 'back.out(2)' }, land - 0.05);
      const fi = at('filled.', fl, 30.32);
      A.pop(tl, $('#ok'), fi - 0.3);
      sfx('ding', fi - 0.25, 0.45);
      tl.to({}, { duration: 0.01 }, dur + 0.3);

      // idle: the forwards box drifts
      A.bob(tl, [$('#zu'), $('#zul')], at('Q', ht, 23.32) + 0.5, 3, 2);
    },
  };
})(window);
