/* F18 · A predicate, and a dependent type */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.TFM, { t, flags } = D;
  const RC = { '(var)': 'd', '(weak)': 's', '(form)': 't', '(appl)': 'a', '(abst)': 'b' };
  const S = 17, LH = 38, X0 = 110, Y0 = 70;
  // lines (6)–(12); every item gets its own step tag (11, 12, …) so the lines can build one by one
  const RAW = [{ flag: 'A : ∗' }, { flag: 'P : A → ∗' }, { line: 'P : A → ∗', n: '(6)', why: '(var) on (5)' }, { line: 'A : ∗', n: '(7)', why: '(weak) on (2), (5)' }, { line: '∗ : □', n: '(8)', why: '(weak) on (3), (5)' },
    { flag: 'x : A' }, { line: 'x : A', n: '(9)', why: '(var) on (7)' }, { line: 'P : A → ∗', n: '(10)', why: '(weak) on (6), (7)' }, { line: 'P x : ∗', n: '(11)', why: '(appl) on (10), (9)' },
    { close: 1 }, { line: 'Πx : A. P x : ∗', n: '(12)', why: '(form) on (7), (11)' }];
  let k = 11;
  const L = RAW.map(it => it.close ? it : { ...it, f: k++, whyc: it.why ? RC[it.why.split(' ')[0]] : undefined });
  const F = i => L[i].f;
  // the coral dependency wire under line (12), from the binder x of Πx to the x in P x
  const X12 = X0 + 2 * 26 + 12, Y12 = Y0 + 9 * LH, cw = S * 0.6;
  const xb = X12 + 1.5 * cw, xv = X12 + 10.5 * cw, bot = Y12 + S * 0.3, hh = 6 + Math.min(26, (xv - xb) * 0.16);
  const dw12 = `<path id="dw12" d="M${xb.toFixed(1)} ${bot.toFixed(1)} C${xb.toFixed(1)} ${(bot + hh).toFixed(1)} ${xv.toFixed(1)} ${(bot + hh).toFixed(1)} ${xv.toFixed(1)} ${bot.toFixed(1)}" fill="none" stroke="${D.col('c')}" stroke-width="1.8" stroke-linecap="round" opacity=".9"/>`;

  // flags: lines slide in at their times, flags rise, poles grow down with their scope; closed flags dim
  function runFlags(tl, root, items, times, s, lh, y0) {
    const grp = f => [...root.querySelectorAll(`.sf[data-f="${f}"]`)];
    let yy = y0; const open = [], poles = [];
    items.forEach((it, i) => {
      const T = times[i];
      if (it.close) {
        for (let c = 0; c < it.close; c++) { const p = open.pop(); if (T != null) tl.to(grp(p.it.f), { opacity: 0.5, duration: 0.4 }, T); }
        return;
      }
      open.forEach(p => p.segs.push([T || 0, yy + s * 0.5]));
      const el = grp(it.f)[0];
      if (it.flag) {
        const p = { it, segs: [] }; open.push(p); poles.push(p);
        if (T) tl.from(el, { y: 24, opacity: 0, duration: 0.45, ease: 'back.out(1.6)' }, T);
      } else if (T) {
        const kids = [...el.children], why = it.why ? kids.pop() : null;
        tl.from(kids, { x: -16, opacity: 0, duration: 0.4, ease: 'power2.out' }, T);
        if (why) tl.from(why, { x: 12, opacity: 0, duration: 0.35, ease: 'power2.out' }, T + 0.2);
      }
      yy += lh;
    });
    poles.forEach(p => {
      const pl = grp(p.it.f)[1].querySelector('line'), y1 = +pl.getAttribute('y1'), y2 = +pl.getAttribute('y2');
      const fr = y => Math.max(0, Math.min(100, (y - y1) / (y2 - y1) * 100)).toFixed(1) + '%';
      const st = p.segs.filter(([T]) => T <= 0.01), mv = p.segs.filter(([T]) => T > 0.01);
      tl.set(pl, { drawSVG: '0% ' + (st.length ? fr(st[st.length - 1][1]) : '0%') }, 0);
      mv.forEach(([T, y]) => tl.to(pl, { drawSVG: '0% ' + fr(y), duration: 0.35, ease: 'power1.out' }, T));
    });
  }

  G.SCENES.F18 = {
    title: 'A predicate, and a dependent type',
    defaults: { duration: 26.72, cues: { x: 8.88, px: 11.44, pi: 15.52 } },
    svg: () =>
      `<g id="fl">${flags(X0, Y0, L, { s: S, lh: LH, whyX: 600 })}</g>` + `<g id="w12">${dw12}</g>` +
      `<g id="c1">${t(800, 130, '"let P be a predicate on A"', { a: 'middle', s: 15, c: 'c' })}</g>` +
      `<g id="c2">${t(800, 290, 'P x: a statement about x', { a: 'middle', s: 15, c: 't' })}</g>` +
      `<g id="big">${O.ty(800, 400, 'Πx : A. P x', { s: 26, a: 'middle' })}</g>` +
      `<g id="c3">${t(800, 456, 'x occurs in the body:', { a: 'middle', s: 14, c: 'c' })}</g>` +
      `<g id="c4">${t(800, 477, 'a real dependent type', { a: 'middle', s: 14, c: 'c', w: 700 })}</g>`,

    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = (n && n.duration) || 26.72, root = $('#fl');
      const gl = (f, i) => root.querySelector(`.sf[data-f="${f}"] .gl[data-i="${i}"]`);
      const bump = (els, T, o = {}) => tl.to(els, { scale: o.sc || 1.3, transformOrigin: '50% 50%', duration: 0.16, yoyo: true, repeat: 1, stagger: o.st || 0, ease: 'power1.out' }, T);

      // when each line arrives (null = already on screen)
      const tP = 0.35, t6 = at('Variable', 3, 4.24), t7 = at('A', 6.5, 7.04) - 0.12, t8 = at('star', 7, 7.52) - 0.1;
      const tx = cue.x, t9 = at('type', tx, 9.84) - 0.05, t10 = at('again', tx, 10.64) - 0.15, t11 = cue.px;
      const tc = cue.pi, t12 = at('formation', tc, 16.64);
      runFlags(tl, root, L, [null, tP, t6, t7, t8, tx, t9, t10, t11, tc, t12], S, LH, Y0);
      sfx('flip', tP, 0.35); sfx('tick', t6, 0.25); sfx('tick', t7, 0.22); sfx('tick', t8, 0.22);
      sfx('flip', tx, 0.35); sfx('tick', t9, 0.22); sfx('tick', t10, 0.22);

      // "let P be a predicate on A", then the new flag answers "another flag"
      A.fadeUp(tl, $('#c1'), at('predicate', 0, 1.2) - 0.1, { y: 8, d: 0.45 });
      const fl = at('flag', 2, 3.2);
      tl.to(root.querySelector(`.sf[data-f="${F(1)}"] rect`), { attr: { stroke: D.col('c') }, duration: 0.25, yoyo: true, repeat: 1 }, fl);

      // (11): P applied to x is a type, a statement about x
      sfx('pop', t11, 0.35);
      bump([gl(F(8), 0), gl(F(8), 2)], at('x', t11, 12.32) - 0.05, { st: 0.08 });
      A.fadeUp(tl, $('#c2'), at('statement', t11, 13.84) - 0.15, { y: 8, d: 0.45 });

      // close the x flag (it dims), then formation gives (12)
      sfx('snip', tc, 0.35);
      sfx('pop', t12, 0.35);
      const tw = at('twelve', tc, 17.92);
      bump([0, 1, 8, 10].map(i => gl(F(10), i)), tw, { st: 0.06, sc: 1.25 });

      // the same type, large, read glyph by glyph as it is said
      const tpi = at('pi', tw, 18.96) - 0.1;
      A.typeTerm(tl, $('#big'), tpi, { per: 0.14 });
      sfx('type', tpi, 0.25);

      // x really occurs in the body: the coral dependency wires draw from the binder to the x
      A.fadeUp(tl, $('#c3'), at('This', tpi, 22.44) - 0.1, { y: 8, d: 0.4 });
      const re = at('really', tpi, 23.36) - 0.1;
      tl.from($('#dw12'), { drawSVG: '0% 0%', duration: 0.6, ease: 'power1.inOut' }, re);
      tl.from($$('#big .dwire'), { drawSVG: '100% 100%', duration: 0.6, ease: 'power1.inOut' }, re);
      sfx('shimmer', re, 0.35);
      const bx = $('#big .gl[data-i="10"]');
      bump([$('#big .gl[data-i="1"]'), bx, gl(F(10), 1), gl(F(10), 10)], at('occurs', re, 23.8), { st: 0.05, sc: 1.35 });
      const rl = at('real', re, 25.28) - 0.1;
      A.pop(tl, $('#c4'), rl, { from: 0.7 });
      sfx('chime', rl + 0.05, 0.4);
      tl.to($('#c4'), { scale: 1.06, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1, ease: 'sine.inOut' }, Math.max(rl + 0.6, at('type', rl, 26.16) - 0.1));

      // idle: the callouts drift, the wires breathe
      A.bob(tl, $('#c1'), 1.8, Math.min(12, dur - 2), 2);
      A.bob(tl, $('#c2'), t11 + 3, 8.4, 2);
      A.pulse(tl, [$('#dw12'), $('#big .dwire')], re + 0.8, Math.max(1.6, dur - re - 1), { to: 0.4 });
      A.bob(tl, $('#big'), tpi + 1.8, Math.max(2.8, re - tpi - 2), 2);
    },
  };
})(window);
