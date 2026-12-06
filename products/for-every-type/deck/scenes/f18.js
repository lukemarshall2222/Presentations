/* F18 · Typing Twice, goal by goal */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.FET, { t, flags } = D;
  const TW = O.TW, q = O.q;
  const S = 18, X = 110, LH = 42, CW = S * 0.6;
  const L = [{ flag: 'α : ∗', n: '(a)', f: 11 }, { flag: 'f : α → α', n: '(b)', f: 12 }, { flag: 'x : α', n: '(c)', f: 13 },
    { line: 'fx : α', n: '(1)', why: '(appl) on (b), (c)', whyc: 'a', f: 14 }, { line: 'f(fx) : α', n: '(2)', why: '(appl) on (b), (1)', whyc: 'a', f: 15 }, { close: 1 },
    { line: 'λx : α. f(fx) : ?', n: '(l)', why: '(abst)', whyc: 'b', mark: q('λx : α. f(fx) : ?'), f: 16 }, { close: 1 },
    { line: 'λf : α → α. λx : α. f(fx) : ?', n: '(m)', why: '(abst)', whyc: 'b', mark: q('λf : α → α. λx : α. f(fx) : ?'), f: 17 }, { close: 1 },
    { line: TW + ' : ?', n: '(n)', why: '(abst2)', whyc: 'f', mark: q(TW + ' : ?'), f: 18 }];
  const rowY = k => 70 + k * LH;
  // a glow behind glyphs a..b of a line at depth d, row k
  const glow = (id, d, k, a, b, c) => `<rect id="${id}" x="${X + d * 26 + 12 + a * CW - 3}" y="${(rowY(k) - S * 0.92).toFixed(1)}" width="${((b - a + 1) * CW + 6).toFixed(1)}" height="${(S * 1.25).toFixed(1)}" rx="6" fill="${c}" fill-opacity=".18" stroke="${c}" stroke-width="1.5" opacity="0"/>`;

  G.SCENES.F18 = {
    title: 'Typing Twice, goal by goal',
    defaults: { duration: 27.68, cues: { abst2: 5.52, abst: 16.56, appl: 21.04 } },
    svg: () =>
      glow('gn', 0, 7, 0, 6, '#3fd1c0') + glow('gm', 1, 6, 0, 10, '#6aa9ff') + glow('gl', 2, 5, 8, 12, '#ffbf5e') +
      `<g id="fl">${flags(X, 70, L, { s: S, lh: LH, whyX: 940 })}</g>` +
      `<g id="cap">${t(60, 520, 'read upward: the term\'s shape picks the rule', { s: 14, c: 'd' })}</g>` +
      `<g id="arw"><line x1="38" y1="380" x2="38" y2="300" stroke="#8b919c" stroke-width="2" stroke-linecap="round"/><polygon points="38,290 32,302 44,302" fill="#8b919c"/></g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 27.68;
      const it = f => [...$$(`#fl .sf[data-f="${f}"]`)];
      const why = f => [...it(f)[0].querySelectorAll(':scope > text')].pop();
      const gls = (f, a, b) => [...it(f)[0].querySelectorAll('.gl')].filter(e => +e.dataset.i >= a && +e.dataset.i <= b);
      const qm = f => { const g = it(f)[0].querySelectorAll('.gl'); return g[g.length - 1]; };
      // raise a flag: it rises into place, then its pole runs down to the end of its scope
      const raise = (f, w) => {
        const [fl, pole] = it(f);
        tl.from(fl, { y: 40, opacity: 0, duration: 0.5, ease: 'back.out(1.6)' }, w);
        tl.from(pole.querySelector('line'), { drawSVG: 0, duration: 0.8, ease: 'power1.inOut' }, w + 0.3);
        sfx('pop', w + 0.1, 0.35);
      };
      // a new goal opens above the line it came from
      const open = (f, w) => {
        const el = it(f)[0];
        tl.from([...el.children].filter(c => c !== why(f)), { y: LH, opacity: 0, duration: 0.55, ease: 'power2.out' }, w);
        sfx('whoosh', w, 0.3);
      };
      const flash = (el, w) => tl.to(el, { attr: { 'stroke-width': 3.4 }, duration: 0.2, yoyo: true, repeat: 1 }, w);

      // the goal: Twice, its type unknown, nothing assumed
      A.typeTerm(tl, it(18)[0], 0.1, { per: 0.022 });
      tl.from(it(18)[0].querySelector(':scope > text'), { opacity: 0, duration: 0.3 }, 0.1);
      sfx('type', 0.1, 0.3);
      tl.to(qm(18), { scale: 1.6, transformOrigin: '50% 60%', duration: 0.25, yoyo: true, repeat: 1 }, at('want,', 2, 3.2) - 0.2);
      sfx('blip', at('want,', 2, 3.2) - 0.2, 0.3);
      tl.to(qm(18), { scale: 1.6, transformOrigin: '50% 60%', duration: 0.25, yoyo: true, repeat: 1 }, at('assumed.', 3.5, 4.44) - 0.2);

      // step 1: a second-order λ on the outside, so (abst2) comes last; raise α : ∗, ask for the body
      const c2 = cue.abst2;
      A.fadeUp(tl, $('#cap'), c2, { y: 8 });
      A.arrow(tl, $('#arw'), c2 + 0.2, 0.5);
      const sl = at('lambda,', c2, 7.28) - 0.4;
      tl.to($('#gn'), { opacity: 1, duration: 0.35 }, sl);
      tl.to(gls(18, 0, 6), { scale: 1.2, transformOrigin: '50% 60%', duration: 0.22, yoyo: true, repeat: 1, stagger: 0.03 }, sl + 0.1);
      const ab = at('abstraction', c2, 9.12);
      tl.fromTo(why(18), { opacity: 0, x: 20 }, { opacity: 1, x: 0, duration: 0.4, ease: 'power2.out' }, ab);
      tl.to(why(18), { scale: 1.25, transformOrigin: '100% 50%', duration: 0.25, yoyo: true, repeat: 1 }, ab + 0.5);
      sfx('tick', ab, 0.35);
      const rf = at('raise', ab, 11.6);
      raise(11, rf - 0.1);
      flash(it(11)[0].querySelector('rect'), at('type,', rf, 13.6) - 0.5);
      tl.to($('#gn'), { opacity: 0, duration: 0.4 }, at('ask', rf, 14.48) - 0.2);
      open(17, at('ask', rf, 14.48));

      // step 2: two ordinary λs, (abst) twice: flags f and x, and the goal above
      const c1 = cue.abst;
      tl.from(why(17), { opacity: 0, x: 20, duration: 0.4, ease: 'power2.out' }, c1);
      sfx('tick', c1, 0.3);
      const lam = at('lambdas:', c1, 17.4);
      tl.to($('#gm'), { opacity: 1, duration: 0.3, yoyo: true, repeat: 1, repeatDelay: 0.6 }, lam - 0.5);
      [0, 12].forEach((i, k) => tl.to(gls(17, i, i), { scale: 1.5, transformOrigin: '50% 60%', duration: 0.2, yoyo: true, repeat: 1 }, lam - 0.4 + k * 0.35));
      const fl = at('flags,', c1, 18.8);
      raise(12, fl - 0.4);
      open(16, fl + 0.1);
      tl.from(why(16), { opacity: 0, duration: 0.3 }, fl + 0.4);
      flash(it(12)[0].querySelector('rect'), at('f', fl, 19.52));
      raise(13, at('x.', fl, 20.08) - 0.15);

      // step 3: simple types from here: fx : α, then f(fx) : α, by (appl)
      const ca = cue.appl;
      tl.to($('#gl'), { opacity: 1, duration: 0.35 }, ca);
      tl.to($('#gl'), { opacity: 0, duration: 0.4 }, at('f', ca, 23.68) - 0.3);
      sfx('blip', ca, 0.3);
      const l1 = at('f', ca, 23.68) - 0.15, l2 = at('f', l1 + 2, 26.32) - 0.15;
      A.fadeUp(tl, it(14)[0], l1, { y: 8, d: 0.45 });
      A.fadeUp(tl, it(15)[0], l2, { y: 8, d: 0.45 });
      sfx('flip', l1, 0.35); sfx('flip', l2, 0.35);
      // the lines each one uses glow
      [it(12)[0].querySelector('rect'), it(13)[0].querySelector('rect')].forEach(r => flash(r, l1 + 0.5));
      flash(it(12)[0].querySelector('rect'), l2 + 0.5);
      tl.to(gls(14, 0, 5), { fill: '#ffbf5e', duration: 0.2, yoyo: true, repeat: 1 }, l2 + 0.5);

      // gentle life: the open goals' '?' breathe
      A.pulse(tl, [qm(16), qm(17), qm(18)], 21.6, 5.6, { to: 0.4 });
      A.bob(tl, $('#cap'), 6.4, 14, 2);
      tl.to({}, { duration: 0.01 }, dur + 0.3);
    },
  };
})(window);
