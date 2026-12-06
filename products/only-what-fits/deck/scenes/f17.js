/* F17 · The Three Readings */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.OWF, { t, term, rule, line } = D;
  const XP = 'Γ, x : σ ⊢ M : τ';
  const xL = O.at(825, XP, 3, 14) - 4.2, xR = O.at(825, XP, 7, 14) + 4.2, xB = 370 - 14 * 2.4;   // the x : σ in the (abst) premiss
  const lt = (x, y, s, o = {}) => t(x, y, s, Object.assign({ a: 'middle', s: 17, c: 'l', m: 1, w: 600 }, o));

  G.SCENES.F17 = {
    title: 'The Three Readings',
    defaults: { duration: 25.76, cues: { logic: 2.32, lam: 2.96, rows: 4.56, flag: 21.68 } },
    svg: () =>
      // the two rows, lit later
      `<rect id="rowU" x="10" y="88" width="980" height="132" rx="12" fill="#ffbf5e" fill-opacity=".06" stroke="#ffbf5e" stroke-width="1.5"/>` +
      `<rect id="rowB" x="10" y="278" width="980" height="120" rx="12" fill="#6aa9ff" fill-opacity=".06" stroke="#6aa9ff" stroke-width="1.5"/>` +
      [['maths', 'p', 175], ['logic', 'l', 500], ['λ→', 't', 825]].map(([h, c, cx], i) => `<g id="h${i}">${t(cx, 40, h, { a: 'middle', s: 20, c, w: 800 })}</g>`).join('') +
      `<g id="lu">${t(20, 78, 'using', { s: 13, c: 'a', w: 700 })}</g><g id="lb">${t(20, 268, 'building', { s: 13, c: 'b', w: 700 })}</g>` +
      `<g id="m1">${rule(175, 170, '', ['f ∈ A → B', 'c ∈ A'], 'f(c) ∈ B', 'p', { s: 15 })}</g>` +
      `<g id="m2">${rule(175, 370, '', ['f(x) ∈ B  (any x ∈ A)'], 'f ∈ A → B', 'p', { s: 15 })}</g>` +
      // logic: modus ponens (each piece its own text, laid out as lrule does)
      `<g id="l1"><g class="p1">${lt(469.4, 130.9, 'A ⇒ B')}</g><g class="p2">${lt(551, 130.9, 'A')}</g>` +
        `<g class="br">${line(431.9, 147.9, 568.1, 147.9, 'l', { sw: 1.6 })}</g><g class="cn">${lt(500, 170, 'B')}</g>` +
        `<g class="nt">${t(500, 205, 'modus ponens', { a: 'middle', s: 13, c: 'd' })}</g></g>` +
      `<g id="l2"><g class="fl"><rect x="430" y="282" width="110" height="28" rx="3" fill="#2a2618" stroke="#e8c35a" stroke-width="1.6"/>${t(485, 302, 'assume A', { a: 'middle', s: 15, c: 'l', w: 600 })}</g>` +
        `<g class="po">${line(430, 310, 430, 345, 'l', { sw: 2 })}</g><g class="db">${t(450, 340, '⋮   B', { s: 17, c: 'l', m: 1 })}</g>` +
        `<g class="br">${line(420, 352, 580, 352, 'l', { sw: 1.6 })}</g><g class="cn">${lt(500, 376, 'A ⇒ B')}</g></g>` +
      `<g id="x1">${rule(825, 170, '', ['Γ ⊢ M : σ → τ', 'Γ ⊢ N : σ'], 'Γ ⊢ MN : τ', 'a', { s: 13 })}</g>` +
      `<rect id="xs" x="${xL.toFixed(1)}" y="${(xB - 13.5).toFixed(1)}" width="${(xR - xL).toFixed(1)}" height="18" rx="3" fill="#e8c35a" fill-opacity=".12" stroke="#e8c35a" stroke-width="1.4"/>` +
      `<g id="x2">${rule(825, 370, '', [XP], 'Γ ⊢ λx : σ. M : σ → τ', 'b', { s: 14 })}</g>` +
      `<path id="link" d="M540 296 C640 250 700 300 ${O.at(825, XP, 3, 14)} ${(xB - 14).toFixed(1)}" fill="none" stroke="#e8c35a" stroke-width="2"/>` +
      `<g id="c1">${t(500, 470, 'an assumption in logic is a declaration in the context', { a: 'middle', s: 17, c: 'l', w: 700 })}</g>` +
      `<g id="c2">${t(500, 505, 'using: apply · modus ponens · (appl)', { a: 'middle', s: 13, c: 'd' })}</g>` +
      `<g id="c3">${t(500, 527, 'building: abstract · assume, then conclude · (abst)', { a: 'middle', s: 13, c: 'd' })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 25.76;
      const gl = (id, k) => $$(`${id} .glyphs`)[k];
      const flash = (els, tt, c) => tl.to(els, { fill: c, duration: 0.25, yoyo: true, repeat: 1, ease: 'sine.inOut' }, tt);
      const lift = (el, tt) => tl.to(el, { scale: 1.06, transformOrigin: '50% 50%', duration: 0.3, yoyo: true, repeat: 1, ease: 'sine.inOut' }, tt);

      // maths, on screen from the start
      A.pop(tl, $('#h0'), 0.1);
      A.fadeIn(tl, [$('#lu'), $('#lb')], 0.3, 0.5);
      A.fadeUp(tl, $('#m1'), 0.4);
      A.fadeUp(tl, $('#m2'), 0.8);
      // logic arrives: modus ponens, then the flag with its pole drawing down
      const cl = cue.logic;
      A.pop(tl, $('#h1'), cl);
      sfx('pop', cl, 0.35);
      A.fadeUp(tl, $$('#l1 .p1, #l1 .p2'), cl + 0.05, { d: 0.4 });
      A.draw(tl, $('#l1 .br line'), cl + 0.25, { d: 0.3 });
      A.fadeUp(tl, $$('#l1 .cn, #l1 .nt'), cl + 0.4, { d: 0.4 });
      tl.from($('#l2 .fl'), { y: 30, opacity: 0, duration: 0.45, ease: 'back.out(1.8)' }, cl + 0.35);
      A.draw(tl, $('#l2 .po line'), cl + 0.75, { d: 0.4 });
      A.fadeIn(tl, $('#l2 .db'), cl + 1.0, 0.3);
      A.draw(tl, $('#l2 .br line'), cl + 1.15, { d: 0.3 });
      A.fadeUp(tl, $('#l2 .cn'), cl + 1.3, { d: 0.4 });
      // λ→ arrives: (appl) and (abst)
      const cm = cue.lam;
      A.pop(tl, $('#h2'), cm);
      A.fadeUp(tl, $('#x1'), cm + 0.15);
      A.fadeUp(tl, $('#x2'), cm + 0.45);

      // rows light across: using …
      const cr = cue.rows;
      tl.from($('#rowU'), { scaleX: 0, svgOrigin: '10 154', opacity: 0, duration: 0.7, ease: 'power2.out' }, cr);
      sfx('shimmer', cr, 0.3);
      lift($('#m1'), at('Applying', cr, 4.56) + 0.2);
      lift($('#l1'), at('using', cr, 5.92));
      lift($('#x1'), at('application', cr, 7.52));
      // from "A to B" and an A, get a B: the same three pieces light in every column
      const fr = at('from', 9.5, 10.36);
      flash([...gl('#m1', 0).children, ...$$('#l1 .p1 text'), ...gl('#x1', 0).children], at('B"', fr, 10.96) - 0.25, '#ffbf5e');
      flash([...gl('#m1', 1).children, ...$$('#l1 .p2 text'), ...gl('#x1', 1).children], at('A,', fr, 11.84) - 0.1, '#ffbf5e');
      flash([...gl('#m1', 2).children, ...$$('#l1 .cn text'), ...gl('#x1', 2).children], at('B.', fr, 12.72) - 0.1, '#ffbf5e');
      // … and building
      const bu = at('building', 13, 13.76);
      tl.from($('#rowB'), { scaleX: 0, svgOrigin: '10 338', opacity: 0, duration: 0.7, ease: 'power2.out' }, bu - 0.1);
      sfx('shimmer', bu, 0.3);
      lift($('#m2'), bu + 0.2);
      lift($('#l2'), at('proving', bu, 15.04));
      tl.to($('#l2 .fl rect'), { attr: { 'stroke-width': 3.2 }, duration: 0.3, yoyo: true, repeat: 1 }, at('assuming', bu, 16.52));
      flash($$('#l2 .db text'), at('deriving', bu, 17.44), '#ffffff');
      lift($('#x2'), at('abstraction', bu, 18.88));

      // the flag lines up with the declaration (abst) adds
      const cf = cue.flag;
      tl.to($('#l2 .fl'), { scale: 1.12, transformOrigin: '50% 50%', duration: 0.3, yoyo: true, repeat: 1 }, cf);
      A.draw(tl, $('#link'), cf + 0.1, { d: 0.8 });
      tl.set($('#link'), { strokeDasharray: '5 4', strokeDashoffset: 0 }, cf + 0.92);
      A.pop(tl, $('#xs'), cf + 0.8, { from: 0.6 });
      flash(gl('#x2', 0).querySelectorAll('[data-i="3"], [data-i="5"], [data-i="7"]'), at('declaration', cf, 23.92), '#e8c35a');
      sfx('chime', cf + 0.85, 0.4);
      A.fadeUp(tl, $('#c1'), at('assumption', cf, 21.76) + 0.2);
      A.fadeUp(tl, $('#c2'), at('declaration', cf, 23.92) - 0.3);
      A.fadeUp(tl, $('#c3'), at('declaration', cf, 23.92) + 0.3);

      // gentle life
      A.pulse(tl, $('#rowU'), cr + 1.0, 12, { to: 0.55 });
      A.pulse(tl, $('#rowB'), bu + 1.0, dur - bu - 1.2, { to: 0.55 });
      A.pulse(tl, $('#link'), cf + 1.2, dur - cf - 1.3, { to: 0.45 });
      A.bob(tl, $('#l2 .fl'), 5, 14, 2);
      tl.to({}, { duration: 0.01 }, dur + 0.8);
    },
  };
})(window);
