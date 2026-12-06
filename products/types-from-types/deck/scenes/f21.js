/* F21 · (form) */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, rule, dial, dtree, term } = D;
  // the rule card (dial drawn on its own, at the spot rule() would put it)
  const RS = 22, PREMS = ['Γ ⊢ A : s', 'Γ ⊢ B : s'], CONC = 'Γ ⊢ A → B : s';
  const BW = rule.w(PREMS, CONC, RS), DX = +(440 + BW / 2 + 12 + 6 * 16 * 0.62 + 40).toFixed(1), DY = +(100 - RS * 1.5).toFixed(1);
  const T8 = { j: 'α : ∗, β : ∗ ⊢ α → β : ∗', r: '(form)', n: '(8)', f: 11, c: [{ j: 'α : ∗, β : ∗ ⊢ α : ∗', n: '(6)', f: 12 }, { j: 'α : ∗, β : ∗ ⊢ β : ∗', n: '(7)', f: 13 }] };
  const T9 = { j: 'α : ∗ ⊢ ∗ → ∗ : □', r: '(form)', n: '(9)', f: 21, c: [{ j: 'α : ∗ ⊢ ∗ : □', n: '(5)', f: 22 }, { j: 'α : ∗ ⊢ ∗ : □', n: '(5)', f: 23 }] };
  // needle angles of the dial (radians): both = straight up, ∗ = left, □ = right
  const DEG = { '∗': (-2.6 + Math.PI / 2) * 180 / Math.PI, '□': (-0.55 + Math.PI / 2) * 180 / Math.PI };

  G.SCENES.F21 = {
    title: '(form)',
    defaults: { duration: 28.56, cues: { type: 10.16, kind: 17.28 } },
    svg: () =>
      `<g id="rule">${rule(440, 100, '(form)', PREMS, CONC, 't', { s: RS })}</g>` +
      `<g id="rdial">${dial(DX, DY, 'both', { r: 13 })}</g>` +
      `<g id="d1">${dial(260, 210, '∗')}</g>` +
      `<g id="t1">${dtree(260, 330, T8, { s: 14, gap: 84 })}</g>` +
      `<g id="c1">${t(260, 370, 'an arrow type', { a: 'middle', s: 15, c: 't' })}</g>` +
      `<g id="d2">${dial(760, 210, '□')}</g>` +
      `<g id="t2">${dtree(760, 330, T9, { s: 14, gap: 84 })}</g>` +
      `<g id="c2">${t(760, 370, 'an arrow kind', { a: 'middle', s: 15, c: 'q' })}</g>` +
      `<g id="same">${t(500, 450, 'same move, one floor apart', { a: 'middle', s: 18, w: 600 })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 28.56;
      const R = [...$('#rule').children]; // p1 (wires, glyphs), p2 (wires, glyphs), bar, conclusion (wires, glyphs), name
      const p1 = R.slice(0, 2), p2 = R.slice(2, 4), bar = R[4], concl = R.slice(5, 7), name = R[7];
      const needle = $('#rdial line');
      const swing = (deg, w, d = 0.45) => tl.to(needle, { rotation: deg, svgOrigin: `${DX} ${DY}`, duration: d, ease: 'back.out(2)' }, w);

      // "we need a rule to build them": the bar draws, the dial wakes up and hunts between the two floors
      A.draw(tl, bar, 0.3, { d: 0.8 });
      A.pop(tl, $('#rdial'), 1.0, { from: 0.5 });
      sfx('blip', 1.0, 0.3);
      tl.to(needle, { rotation: 28, svgOrigin: `${DX} ${DY}`, duration: 0.7, ease: 'sine.inOut', yoyo: true, repeat: 1 }, 1.6);
      tl.to(needle, { rotation: -28, svgOrigin: `${DX} ${DY}`, duration: 0.6, ease: 'sine.inOut', yoyo: true, repeat: 1 }, 3.0);

      // the formation rule: name, premisses, the sort s, conclusion
      const fm = at('formation', 3.5, 4.24);
      A.pop(tl, name, fm, { from: 0.4 });
      sfx('pop', fm, 0.45);
      tl.from(p1, { y: -14, opacity: 0, duration: 0.4, ease: 'power2.out' }, at('A', fm, 6.0) - 0.15);
      tl.from(p2, { y: -14, opacity: 0, duration: 0.4, ease: 'power2.out' }, at('B', fm, 6.32) - 0.15);
      const so = at('sort', fm, 7.2);
      const sGl = [...$$('#rule .gl')].filter(g => g.textContent === 's');
      tl.to(sGl, { scale: 1.7, transformOrigin: '50% 70%', duration: 0.25, yoyo: true, repeat: 1, stagger: 0.12 }, so + 0.2);
      sfx('tick', so + 0.2, 0.3);
      tl.from(concl, { y: 14, opacity: 0, duration: 0.45, ease: 'power2.out' }, at('so', so, 8.4));
      sfx('flip', at('so', so, 8.4), 0.3);
      A.pulse(tl, name, 9.0, 1.6, { to: 0.5 });

      // a tree: the root first, then its premisses above, then the rule that joins them
      const grow = (root, kids, w, wk1, wk2, wr) => {
        const [rw, rg, rbar, rname, rn] = root.children;
        tl.from([rw, rg, rn], { y: 12, opacity: 0, duration: 0.45, ease: 'power2.out' }, w);
        tl.from(rbar, { drawSVG: '50% 50%', opacity: 0, duration: 0.4, ease: 'power2.out' }, wk1 - 0.3);
        tl.from(kids[0], { y: 18, opacity: 0, duration: 0.45, ease: 'power2.out' }, wk1);
        tl.from(kids[1], { y: 18, opacity: 0, duration: 0.45, ease: 'power2.out' }, wk2);
        tl.from(rname, { opacity: 0, x: -8, duration: 0.35 }, wr);
        tl.to(rname, { scale: 1.3, transformOrigin: '0% 50%', duration: 0.2, yoyo: true, repeat: 1 }, wr + 0.35);
        tl.to(name, { scale: 1.2, transformOrigin: '0% 50%', duration: 0.2, yoyo: true, repeat: 1 }, wr + 0.35);
        sfx('stamp', wr + 0.35, 0.35);
      };

      // dial on ∗: an arrow type, from (6) and (7)
      const c1 = cue.type, star = at('star,', c1, 10.96);
      swing(DEG['∗'], c1);
      A.pop(tl, $('#d1'), c1 + 0.1, { from: 0.4 });
      tl.from($('#d1 line'), { rotation: -DEG['∗'], svgOrigin: '260 210', duration: 0.5, ease: 'back.out(2)' }, star - 0.2);
      sfx('tick', c1 + 0.1, 0.45);
      const ab = at('alpha', c1, 13.6);
      grow($('#t1 .sf[data-f="11"]'), [$('#t1 .sf[data-f="12"]'), $('#t1 .sf[data-f="13"]')], ab - 0.1,
        at('six', ab, 15.92) - 0.1, at('seven.', ab, 16.4) - 0.1, at('seven.', ab, 16.4) + 0.3);
      A.fadeUp(tl, $('#c1'), at('type,', ab, 14.72) - 0.1, { y: 6, d: 0.4 });

      // dial on □: an arrow kind, from (5) twice
      const c2 = cue.kind, box = at('box,', c2, 18.0);
      swing(0, c2, 0.25);
      swing(DEG['□'], c2 + 0.3);
      A.pop(tl, $('#d2'), c2 + 0.1, { from: 0.4 });
      tl.from($('#d2 line'), { rotation: -DEG['□'], svgOrigin: '760 210', duration: 0.5, ease: 'back.out(2)' }, box - 0.2);
      sfx('tick', c2 + 0.3, 0.45);
      const ss = at('star', c2, 20.64);
      grow($('#t2 .sf[data-f="21"]'), [$('#t2 .sf[data-f="22"]'), $('#t2 .sf[data-f="23"]')], ss - 0.1, ss + 0.6, ss + 0.85, at('kind.', ss, 21.92) + 0.1);
      A.fadeUp(tl, $('#c2'), at('kind.', ss, 21.92) - 0.2, { y: 6, d: 0.4 });

      // one rule, both floors: the two (form)s flash together, the dial sweeps across, the moral
      const one = at('One', c2, 22.96);
      swing(0, one, 0.35);
      [$('#t1 .sf[data-f="11"]').children[3], $('#t2 .sf[data-f="21"]').children[3]].forEach((el, i) =>
        tl.to(el, { scale: 1.3, transformOrigin: '0% 50%', duration: 0.22, yoyo: true, repeat: 1 }, at('types', one, 24.32) - 0.1 + i * (at('kinds.', one, 25.36) - at('types', one, 24.32))));
      tl.to($('#d1 circle'), { attr: { 'stroke-width': 4 }, duration: 0.2, yoyo: true, repeat: 1 }, at('types', one, 24.32) - 0.1);
      tl.to($('#d2 circle'), { attr: { 'stroke-width': 4 }, duration: 0.2, yoyo: true, repeat: 1 }, at('kinds.', one, 25.36) - 0.1);
      const sm = at('Same', one, 26.32);
      A.fadeUp(tl, $('#same'), sm - 0.15, { y: 10, d: 0.5 });
      sfx('chime', sm, 0.35);
      tl.to(needle, { rotation: DEG['∗'] * 0.5, svgOrigin: `${DX} ${DY}`, duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 1 }, sm + 0.2);

      // idle: the trees' dials and the captions breathe
      A.pulse(tl, $('#c1'), ab + 1.4, c2 - ab - 1.6, { to: 0.5 });
      A.bob(tl, [$('#t1'), $('#d1'), $('#c1')], ss, dur - ss - 0.1, 2);
      A.pulse(tl, $('#c2'), ss + 2, dur - ss - 2.2, { to: 0.5 });
    },
  };
})(window);
