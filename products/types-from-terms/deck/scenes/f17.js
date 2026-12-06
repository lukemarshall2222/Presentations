/* F17 · A predicate's kind */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.TFM, { t, term } = D;
  const n1 = v => Math.round(v * 10) / 10;
  const SL = D.col('s');
  // the flag derivation of the sketch (D.flags(110, 80, …, { s: 18, lh: 42, whyX: 560 })), laid out by hand
  // so each flag, pole and numbered line is its own group and can rise on its own word
  const X = 110, Y = 80, S = 18, LH = 42, IND = 26, WHYX = 560, FH = S * 1.75;
  const yL = k => Y + k * LH;                       // baseline of row k
  const lineG = (id, k, depth, src, num, why, o = {}) => {
    const xx = X + depth * IND;
    return `<g id="${id}"><g class="tm">${term(xx + 12, yL(k), src, { s: S, wires: false, mark: o.mark })}</g>` +
      `<g class="no">${t(X - 14, yL(k), num, { s: 13, c: 'd', a: 'end', m: 1 })}</g>` +
      `<g class="wy">${t(WHYX, yL(k), why, { s: 13, c: 'd', a: 'end' })}</g></g>`;
  };
  const flagG = (id, k, depth, src) => {
    const xx = X + depth * IND, w = term.w(src, S) + 24;
    return `<g id="${id}"><rect x="${xx}" y="${n1(yL(k) - FH * 0.72)}" width="${n1(w)}" height="${n1(FH)}" rx="3" fill="#232833" stroke="${SL}" stroke-width="1.8"/>` +
      term(xx + 12, yL(k), src, { s: S, wires: false }) + '</g>';
  };
  const poleTop = k => n1(yL(k) + FH * 0.28);
  const pole = (id, depth, k) => `<line id="${id}" x1="${X + depth * IND}" y1="${poleTop(k)}" x2="${X + depth * IND}" y2="${poleTop(k)}" stroke="${SL}" stroke-width="2"/>`;
  const end = k => n1(yL(k) + S * 0.5);             // where a pole ends under row k

  // the enlarged line (5), its two sides lit, and the floor labels
  const BIG = 'A → ∗ : □', BS = 34, BX = 790, BY = 200, cw = BS * 0.6;
  const XA = O.at(BX, BIG, 0, BS), XS = O.at(BX, BIG, 4, BS);
  const hl = (id, cx, c) => `<rect id="${id}" x="${n1(cx - cw / 2 - 6)}" y="${n1(BY - BS * 0.95)}" width="${n1(cw + 12)}" height="${n1(BS * 1.3)}" rx="7" fill="${D.col(c)}" fill-opacity=".16" stroke="${D.col(c)}" stroke-width="1.8"/>`;

  G.SCENES.F17 = {
    title: 'A predicate\'s kind',
    defaults: { duration: 34.08, cues: { x: 15.44, form: 20.64, floors: 26.24 } },
    svg: () =>
      `<g id="intro">${t(X, 36, 'from scratch: the empty context', { s: 13, c: 's' })}</g>` +
      pole('pA', 0, 1) + pole('pX', 1, 4) +
      lineG('l1', 0, 0, '∗ : □', '(1)', '(sort)') +
      flagG('fA', 1, 0, 'A : ∗') +
      lineG('l2', 2, 1, 'A : ∗', '(2)', '(var) on (1)') +
      lineG('l3', 3, 1, '∗ : □', '(3)', '(weak) on (1), (1)') +
      flagG('fX', 4, 1, 'x : A') +
      lineG('l4', 5, 2, '∗ : □', '(4)', '(weak) on (3), (2)') +
      lineG('l5', 6, 1, 'A → ∗ : □', '(5)', '(form) on (2), (4)', { mark: { 0: 'c' } }) +
      `<g id="big">${hl('hA', XA, 't')}${hl('hS', XS, 'q')}${O.ty(BX, BY, BIG, { s: BS, a: 'middle' })}</g>` +
      `<g id="lA">${t(XA, 250, 'a type', { a: 'middle', s: 14, c: 't' })}${t(XA, 268, '(floor 2)', { a: 'middle', s: 12, c: 'd' })}</g>` +
      `<g id="lS">${t(XS, 250, 'a kind', { a: 'middle', s: 14, c: 'q' })}${t(XS, 268, '(floor 3)', { a: 'middle', s: 12, c: 'd' })}</g>` +
      `<g id="un">${O.ty(BX, 330, 'Πx : A. ∗', { s: 20, a: 'middle' })}${t(BX, 362, 'unabbreviated', { a: 'middle', s: 12, c: 'd' })}</g>` +
      `<g id="cap">${t(BX, 410, 'the kind of a predicate on A', { a: 'middle', s: 16, c: 'c', w: 700 })}</g>`,

    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = (n && n.duration) || 34.08;
      const gi = (sel, i) => $(sel + ' .gl[data-i="' + i + '"]');
      const bump = (el, w, k = 1.45) => tl.to(el, { scale: k, transformOrigin: '50% 60%', duration: 0.22, yoyo: true, repeat: 1, ease: 'power1.out' }, w);
      // a numbered line: its judgement rises, the number ticks in; its reason appears when the rule is named
      const lineIn = (id, w, wy) => {
        tl.from($(`#${id} .tm`), { y: 14, opacity: 0, duration: 0.45, ease: 'power2.out' }, w);
        tl.from($(`#${id} .no`), { x: -10, opacity: 0, duration: 0.35, ease: 'power2.out' }, w + 0.05);
        tl.from($(`#${id} .wy`), { x: 12, opacity: 0, duration: 0.4, ease: 'power2.out' }, wy);
        sfx('flip', w, 0.3);
      };
      // a flag rises from below, then waves once
      const flagIn = (id, w, wave) => {
        const r = $(`#${id} rect`), x = +r.getAttribute('x'), y = +r.getAttribute('y') + +r.getAttribute('height');
        tl.from($(`#${id}`), { y: 26, opacity: 0, duration: 0.5, ease: 'back.out(2)' }, w);
        sfx('whoosh', w, 0.3);
        tl.to($(`#${id}`), { skewX: -8, svgOrigin: `${x} ${y}`, duration: 0.18, yoyo: true, repeat: 3, ease: 'sine.inOut' }, wave);
      };
      const grow = (id, y2, w, d = 0.35) => tl.to($(`#${id}`), { attr: { y2 }, duration: d, ease: 'power2.out' }, w);

      A.fadeIn(tl, $('#intro'), 0.2, 0.6);

      // (1) ∗ : □ by (sort)
      const w1 = at('Star', 2, 2.48);
      lineIn('l1', w1 - 0.1, at('sort', w1, 4.48) - 0.1);
      bump($('#l1 .tm'), at('box', w1, 3.52) - 0.05, 1.12);

      // flag A : ∗, "let A be a type"
      const fa = at('Let', w1, 5.68);
      flagIn('fA', fa - 0.05, at('flag', fa, 7.52) - 0.05);
      grow('pA', end(1), fa + 0.4);

      // (2) A : ∗ by (var); (3) ∗ : □ by (weak); the A pole grows down with them
      const w2 = at('A', at('Under', fa, 8.48), 9.36);
      grow('pA', end(2), w2 - 0.2);
      lineIn('l2', w2 - 0.1, at('variable', w2, 10.8) - 0.1);
      const w3 = at('star', w2, 12.24);
      grow('pA', end(3), w3 - 0.2);
      lineIn('l3', w3 - 0.1, at('weakening', w3, 14.4) - 0.1);

      // flag x : A, and (4) ∗ : □ under it
      const c1 = cue.x;
      grow('pA', end(4), c1 - 0.1);
      flagIn('fX', c1, at('flag', c1, 15.84) - 0.05);
      grow('pX', end(4), c1 + 0.4);
      const w4 = at('star', c1, 18.24);
      grow('pA', end(5), w4 - 0.2);
      grow('pX', end(5), w4 - 0.2);
      lineIn('l4', w4 - 0.1, w4 + 0.6);

      // close the x flag; (5) A → ∗ : □ by (form)
      const c2 = cue.form;
      tl.to($('#pX'), { attr: { 'stroke-width': 4 }, duration: 0.2, yoyo: true, repeat: 1 }, c2);
      tl.to($('#fX rect'), { attr: { 'stroke-width': 3.2 }, duration: 0.2, yoyo: true, repeat: 1 }, c2);
      sfx('snip', c2 + 0.05, 0.35);
      grow('pA', end(6), c2 + 0.35, 0.4);
      const fm = at('formation', c2, 21.52);
      lineIn('l5', fm - 0.15, fm - 0.05);
      tl.to($('#l5 .wy'), { scale: 1.15, transformOrigin: '100% 50%', duration: 0.2, yoyo: true, repeat: 1 }, fm + 0.45);
      bump($('#l5 .no'), at('five', fm, 22.88) - 0.05, 1.3);
      const a5 = at('A', fm, 23.8);
      bump(gi('#l5 .tm', 0), a5 - 0.05, 1.5);
      bump(gi('#l5 .tm', 4), at('star', a5, 24.16) - 0.05, 1.5);
      bump(gi('#l5 .tm', 8), at('box', a5, 24.88) - 0.05, 1.5);
      sfx('stamp', at('box', a5, 24.88), 0.3);

      // different floors: line (5) enlarged; A lit lilac (a type), ∗ lit rose (a kind)
      const c3 = cue.floors;
      tl.from($('#big'), { x: -590, y: 130, scale: 0.53, svgOrigin: `${BX} ${BY}`, opacity: 0, duration: 0.7, ease: 'power3.out' }, c3 - 0.2);
      sfx('whoosh', c3 - 0.2, 0.35);
      const ty = at('type', c3, 26.44);
      tl.from($('#hA'), { scale: 0, transformOrigin: '50% 50%', opacity: 0, duration: 0.4, ease: 'back.out(2)' }, ty);
      tl.to(gi('#l5 .tm', 0), { fill: D.col('t'), duration: 0.2, yoyo: true, repeat: 1 }, ty);
      A.fadeUp(tl, $('#lA'), at('values', ty, 26.72), { y: 8, d: 0.4 });
      const st = at('star', ty, 28.08);
      tl.from($('#hS'), { scale: 0, transformOrigin: '50% 50%', opacity: 0, duration: 0.4, ease: 'back.out(2)' }, st - 0.1);
      tl.to(gi('#l5 .tm', 4), { scale: 1.5, transformOrigin: '50% 60%', duration: 0.2, yoyo: true, repeat: 1 }, st - 0.1);
      A.fadeUp(tl, $('#lS'), st + 0.3, { y: 8, d: 0.4 });
      sfx('pop', st, 0.3);
      const df = at('different', st, 29.6);
      tl.to([$('#hA'), $('#hS')], { attr: { 'stroke-width': 3.5 }, duration: 0.25, yoyo: true, repeat: 1, stagger: 0.25 }, df);
      tl.to([$('#lA'), $('#lS')], { y: -4, duration: 0.25, yoyo: true, repeat: 1, stagger: 0.25 }, df);
      sfx('ding', df + 0.1, 0.3);
      A.fadeUp(tl, $('#un'), at('arrow.', df, 31.2) - 0.2, { y: 10, d: 0.45 });
      const kd = at('kind', df, 32.4);
      A.fadeUp(tl, $('#cap'), kd - 0.25, { y: 8, d: 0.45 });
      sfx('chime', kd, 0.3);

      // idle: the poles' flags flutter faintly, the intro breathes, the big line drifts
      A.pulse(tl, $('#intro'), 1.0, 7.0, { to: 0.5 });
      A.bob(tl, $('#fA'), w3 + 0.8, c1 - w3 - 0.9, 1.5);
      A.pulse(tl, $('#l5 .tm'), c2 + 4.6, c3 - c2 - 4.8, { to: 0.6 });
      A.bob(tl, $('#big'), df + 1, dur - df - 1.1, 2);
    },
  };
})(window);
