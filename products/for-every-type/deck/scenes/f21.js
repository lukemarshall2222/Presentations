/* F21 · Two kinds of β */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.FET, { t, term } = D;
  const R1 = '(λx : σ. M)N  →β  M[x := N]', R2 = '(λα : ∗. M)B  →β  M[α := B]';
  const EX = '(λα : ∗. λx : α. x) nat  →β  λx : nat. x';
  const RN1 = 'λα : ∗. λx : α. x  =α  λβ : ∗. λx : β. x', RN2 = 'Πα : ∗. α → α  =α  Πβ : ∗. β → β';
  const ix = (s, ch, from = 0) => O.idx(s, ch, from);
  // gear-like β badge on the left of each rule row
  const gear = (id, x, y, c) => `<g id="${id}"><circle cx="${x}" cy="${y}" r="17" fill="${D.col(c)}" fill-opacity=".12" stroke="${D.col(c)}" stroke-width="2" stroke-dasharray="5 3.4"/>` +
    t(x, y + 6, 'β', { a: 'middle', s: 17, c, w: 700 }) + '</g>';

  G.SCENES.F21 = {
    title: 'Two kinds of β',
    defaults: { duration: 20.16, cues: { type: 8.32, ex: 12.84, rename: 15.6 } },
    svg: () =>
      gear('g1', 140, 82, 'b') + gear('g2', 140, 202, 'f') +
      `<g id="r1">${term(500, 90, R1, { s: 26, a: 'middle', wires: false })}</g>` +
      `<g id="c1">${t(500, 130, 'first order: a term goes in', { a: 'middle', s: 15, c: 'b', w: 600 })}</g>` +
      `<g id="r2">${term(500, 210, R2, { s: 26, a: 'middle', wires: false, mark: { 11: 't', 25: 't' } })}</g>` +
      `<g id="c2">${t(500, 250, 'second order: a type goes in', { a: 'middle', s: 15, c: 'f', w: 600 })}</g>` +
      `<g id="ex">${term(500, 330, EX, { s: 22, a: 'middle' })}</g>` +
      `<g id="n1">${term(500, 435, RN1, { s: 19, a: 'middle', twires: false })}</g>` +
      `<g id="n2">${term(500, 480, RN2, { s: 19, a: 'middle', twires: false, mark: { 0: 'f', 1: 'f', 19: 'f', 20: 'f' } })}</g>` +
      `<g id="nc">${t(500, 520, 'bound type variables can be renamed too', { a: 'middle', s: 14, c: 'd' })}</g>` +
      `<g id="fx"></g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 20.16, fx = $('#fx');
      const gl = (sel, f) => $$(`${sel} .gl`).filter(e => f(+e.dataset.i));
      const fitB = l => Math.floor(l / 2.8) * 2.8 + 0.01, fitP = l => Math.floor(l / 1.6) * 1.6 + 0.01;
      // type a term glyph by glyph, leaving out the holes that are filled later
      const typeBut = (sel, when, skip, per = 0.03) => tl.from(gl(sel, i => !skip.includes(i)), { opacity: 0, duration: 0.01, stagger: per }, when);
      const flowIn = (sel, src, s, y, from, to, when, c) => {
        // the argument glows, a copy flies into the hole, the hole flashes
        const a = gl(sel, i => i === from), b = gl(sel, i => i === to);
        tl.to(a, { scale: 1.35, transformOrigin: '50% 50%', duration: 0.2, yoyo: true, repeat: 1 }, when - 0.3);
        A.fly(tl, fx, src[from], term.at(500, src, from, s, 'middle'), y, term.at(500, src, to, s, 'middle'), y, when, { s, c, lift: 46, d: 0.75 });
        tl.from(b, { opacity: 0, duration: 0.15 }, when + 0.7);
        tl.to(b, { scale: 1.4, transformOrigin: '50% 50%', duration: 0.18, yoyo: true, repeat: 1 }, when + 0.72);
      };

      // first order, as before: a term goes in
      A.pop(tl, $('#g1'), 0.1, { d: 0.45 });
      typeBut('#r1', 0.2, [ix(R1, 'N', 15)]);
      A.spin(tl, $('#g1 circle'), at('same', 0, 1.04), 140, 82, { deg: 90, d: 1.2 });
      const tl1 = at('term-level', 2, 3.84);
      A.fadeUp(tl, $('#c1'), tl1);
      tl.to($('#r1 .gl[data-i="1"]'), { scale: 1.4, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1 }, tl1);
      const fl1 = at('flows', tl1, 6.64);
      flowIn('#r1', R1, 26, 90, ix(R1, 'N'), ix(R1, 'N', 15), fl1 - 0.1, '#ebe7e0');
      sfx('whoosh', fl1, 0.35);
      A.spin(tl, $('#g1 circle'), fl1, 140, 82, { deg: 180, d: 0.9 });

      // second order: a type goes in
      const ty = cue.type;
      A.pop(tl, $('#g2'), ty, { d: 0.45 });
      typeBut('#r2', ty + 0.05, [25]);
      tl.to($$('#r2 .gl[data-i="1"], #r2 .gl[data-i="2"]'), { scale: 1.4, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1 }, at('type-level', ty, 8.96));
      A.fadeUp(tl, $('#c2'), at('type,', ty, 10.16) - 0.2);
      const fl2 = at('flows', ty, 11.52);
      flowIn('#r2', R2, 26, 210, 11, 25, fl2 - 0.1, '#b39dff');
      sfx('whoosh', fl2, 0.35);
      A.spin(tl, $('#g2 circle'), fl2, 140, 202, { deg: 90, d: 0.9 });

      // the example: nat flows along the teal wire into the annotation
      const ex = cue.ex, nat0 = ix(EX, 'n'), arrow = ix(EX, '→');
      tl.from(gl('#ex', i => i < arrow), { opacity: 0, duration: 0.01, stagger: 0.03 }, ex);
      A.wires(tl, $('#ex'), ex + 0.6, { only: 'type', d: 0.5 });
      $$('#ex .wire').forEach(w => tl.from(w, { drawSVG: 0, duration: 0.4 }, +w.dataset.i < arrow ? ex + 0.6 : at('annotations.', ex, 14.32) + 0.5));
      const ann = at('inside', ex, 13.68), natR = ix(EX, 'n', arrow);
      tl.from(gl('#ex', i => i >= arrow && (i < natR || i >= natR + 3)), { opacity: 0, duration: 0.01, stagger: 0.02 }, ann - 0.15);
      // nat leaves its seat, and lands where α sat in the annotation
      tl.to(gl('#ex', i => i >= nat0 && i < nat0 + 3), { attr: { fill: '#3fd1c0' }, duration: 0.25, yoyo: true, repeat: 1 }, ann - 0.3);
      A.fly(tl, fx, 'nat', term.at(500, EX, nat0 + 1, 22, 'middle'), 330, term.at(500, EX, natR + 1, 22, 'middle'), 330, ann, { s: 22, c: '#3fd1c0', lift: 40, d: 0.7 });
      tl.from(gl('#ex', i => i >= natR && i < natR + 3), { opacity: 0, duration: 0.15 }, ann + 0.65);
      sfx('flip', ann + 0.6, 0.4);
      const annH = at('annotations.', ex, 14.32);
      tl.to(gl('#ex', i => i >= natR - 4 && i < natR + 3), { scale: 1.25, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1, stagger: 0.03 }, annH);

      // renaming: bound type variables swap names, under λα : ∗ and under Π
      const rn = cue.rename;
      A.fadeUp(tl, $('#n1'), rn);
      A.fadeUp(tl, $('#n2'), at('type', rn, 16.16));
      const rnm = at('renamed,', rn, 17.36);
      const betas = [...gl('#n1', i => [...RN1][i] === 'β'), ...$$('#n2 .gl').filter(e => e.textContent === 'β')];
      tl.from(betas, { scaleY: 0, transformOrigin: '50% 50%', duration: 0.3, ease: 'back.out(2)', stagger: 0.05 }, rnm - 0.1);
      sfx('flip', rnm, 0.35);
      A.fadeUp(tl, $('#nc'), at('just', rn, 18.16));
      // idle: the gears turn slowly
      A.bob(tl, $('#ex'), ann + 1.2, fitB(dur - ann - 1.3), 2);
      A.pulse(tl, $$('#g1, #g2'), rn + 0.4, fitP(dur - rn - 0.5), { to: 0.5 });
    },
  };
})(window);
