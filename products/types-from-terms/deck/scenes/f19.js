/* F19 · An inhabitant */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.TFM, { t, flags } = D;
  const RC = { '(var)': 'd', '(weak)': 's', '(form)': 't', '(appl)': 'a', '(abst)': 'b' };
  const S = 15, LH = 34, X0 = 110, Y0 = 56;
  // lines (13)–(18); every item gets its own step tag (11, 12, …) so the lines can build one by one
  const RAW = [{ flag: 'A : ∗' }, { flag: 'P : A → ∗' }, { flag: 'x : A' }, { flag: 'y : P x' }, { line: 'P x : ∗', n: '(13)', why: '(weak) on (11), (11)' }, { close: 1 },
    { line: 'P x → P x : ∗', n: '(14)', why: '(form) on (11), (13)' }, { close: 1 }, { line: 'Πx : A. P x → P x : ∗', n: '(15)', why: '(form) on (7), (14)' },
    { flag: 'x : A' }, { flag: 'y : P x' }, { line: 'y : P x', n: '(16)', why: '(var) on (11)' }, { close: 1 }, { line: 'λy : P x. y : P x → P x', n: '(17)', why: '(abst) on (16), (14)' },
    { close: 1 }, { line: O.L18 + ' : ' + O.T18, n: '(18)', why: '(abst) on (17), (15)' }];
  let k = 11;
  const L = RAW.map(it => it.close ? it : { ...it, f: k++, whyc: it.why ? RC[it.why.split(' ')[0]] : undefined });
  const F = i => L[i].f;
  const Y18 = Y0 + 11 * LH, W18 = O.len(O.L18 + ' : ' + O.T18) * S * 0.6;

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

  G.SCENES.F19 = {
    title: 'An inhabitant',
    defaults: { duration: 34.72, cues: { type: 5.2, term: 18, done: 25.28 } },
    svg: () =>
      `<defs><filter id="f19blur" x="-10%" y="-60%" width="120%" height="220%"><feGaussianBlur stdDeviation="5"/></filter></defs>` +
      `<rect id="h15" x="168" y="${Y0 + 6 * LH - 16}" width="${21 * S * 0.6 + 12}" height="23" rx="6" fill="${D.col('t')}" fill-opacity=".14" stroke="${D.col('t')}" stroke-width="1.4"/>` +
      `<g id="glow"><rect x="166" y="${Y18 - 17}" width="${W18 + 16}" height="25" rx="8" fill="none" stroke="${D.col('g')}" stroke-width="5" opacity=".7" filter="url(#f19blur)"/>` +
      `<rect x="166" y="${Y18 - 17}" width="${W18 + 16}" height="25" rx="8" fill="${D.col('g')}" fill-opacity=".12" stroke="${D.col('g')}" stroke-width="1.5"/></g>` +
      `<g id="goal"><rect x="168" y="${Y18 - 17}" width="64" height="25" rx="8" fill="${D.col('a')}" fill-opacity=".08" stroke="${D.col('a')}" stroke-width="1.6" stroke-dasharray="5 4"/>` +
      `${t(200, Y18 + 1, '?', { a: 'middle', s: 17, c: 'a', w: 800, m: 1 })}</g>` +
      `<g id="fl">${flags(X0, Y0, L, { s: S, lh: LH, whyX: 985 })}</g>` +
      `<g id="ok">${O.yes(700, 470, 28)}</g><g id="cap">${t(730, 468, 'a term of a dependent type', { s: 15, c: 'g', w: 700 })}</g>`,

    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = (n && n.duration) || 34.72, root = $('#fl');
      const gl = (f, i) => root.querySelector(`.sf[data-f="${f}"] .gl[data-i="${i}"]`);
      const bump = (els, T, o = {}) => tl.to(els, { scale: o.sc || 1.3, transformOrigin: '50% 50%', duration: 0.16, yoyo: true, repeat: 1, stagger: o.st || 0, ease: 'power1.out' }, T);

      // the goal: an amber ? where line (18) will land
      A.fadeIn(tl, $('#goal'), at('term', 0, 0.96) - 0.1, 0.4);
      A.pulse(tl, $('#goal'), 1.6, cue.done - 1.8, { to: 0.45 });

      // when each line arrives (null = already on screen); closes dim their flag
      const ty = cue.type, tm = cue.term, dn = cue.done;
      const tx1 = at('x', 3.5, 4.08) - 0.1, ty1 = at('y', 4, 4.56) - 0.1;
      const t14 = at('fourteen', ty, 6.72) - 0.05, tcy = t14 - 0.3;
      const tcx = at('Close', 9, 10.64), t15 = at('fifteen', tcx, 12) - 0.05;
      const tx2 = at('raise', tm, 19.52), ty2 = at('y', tx2, 20.24) - 0.1, t16 = at('y', ty2 + 0.5, 21.6) - 0.05;
      const tcy2 = at('Abstract', t16, 24.08), t17 = tcy2 + 0.25;
      const t18 = dn + 0.12;
      runFlags(tl, root, L, [null, null, tx1, ty1, ty, tcy, t14, tcx, t15, tx2, ty2, t16, tcy2, t17, dn, t18], S, LH, Y0);
      sfx('flip', tx1, 0.3); sfx('flip', ty1, 0.25);
      sfx('tick', ty, 0.25); sfx('tick', t14, 0.25); sfx('snip', tcx, 0.3); sfx('tick', t15, 0.3);

      // reading (14) and (15) as they are said
      const pr = at('P', t14, 7.92);
      bump([0, 2, 4, 6, 8].map(i => gl(F(6), i)), pr, { st: 0.22, sc: 1.25 });
      const pi = at('pi', t15, 13.16);
      bump([0, 1].map(i => gl(F(8), i)), pi, { st: 0.1 });
      bump([8, 10, 12, 14, 16].map(i => gl(F(8), i)), at('P', pi, 14.56), { st: 0.2, sc: 1.25 });

      // "Now the term": the type part steps back, (15) is kept in a lilac box for later
      tl.to([F(4), F(6)].map(f => root.querySelector(`.sf[data-f="${f}"]`)), { opacity: 0.55, duration: 0.4 }, tm);
      tl.from($('#h15'), { opacity: 0, scaleX: 0.3, transformOrigin: '0% 50%', duration: 0.4, ease: 'power2.out' }, tm);
      sfx('whoosh', tm, 0.3);
      A.pulse(tl, $('#h15'), tm + 0.5, dn - tm - 0.6, { to: 0.4 });
      sfx('flip', tx2, 0.3); sfx('flip', ty2, 0.25); sfx('tick', t16, 0.25);
      sfx('snip', tcy2, 0.3); sfx('tick', t17, 0.3);

      // done: x closes, (18) replaces the goal and glows
      tl.to($('#goal'), { opacity: 0, scale: 0.6, transformOrigin: '50% 50%', duration: 0.25 }, dn);
      sfx('snip', dn, 0.3); sfx('pop', t18, 0.4);
      tl.to($('#h15'), { opacity: 0, duration: 0.5 }, dn);
      const e18 = at('eighteen', dn, 27.2);
      tl.from($$('#glow rect'), { opacity: 0, scaleX: 0.2, transformOrigin: '0% 50%', duration: 0.5, ease: 'power2.out' }, e18 - 0.3);
      A.pop(tl, $('#ok'), e18 - 0.1);
      A.fadeUp(tl, $('#cap'), e18 + 0.15, { y: 8, d: 0.45 });
      sfx('chime', e18 - 0.05, 0.45);

      // (18) read glyph by glyph as it is said
      const w = (word, after, fb) => at(word, after, fb) - 0.05;
      const l1 = w('lambda', e18, 28.32), l2 = w('lambda', l1 + 0.3, 29.2), yy = w('y', l2 + 0.4, 30.4), hs = w('has', yy, 30.96);
      const p1 = w('pi', hs, 31.68), aa = w('A', p1, 32.56), pp = w('P', aa, 33.04), to = w('to', pp, 33.68), pp2 = w('P', to, 33.92);
      const f18 = F(15);
      [[l1, [0, 1]], [l2, [8, 9]], [yy, [18]], [hs, [20]], [p1, [22, 23]], [aa, [27]], [pp, [30, 32]], [to, [34]], [pp2, [36, 38]]]
        .forEach(([T, ix]) => bump(ix.map(i => gl(f18, i)), T, { st: 0.08 }));

      // idle
      A.pulse(tl, $('#glow'), e18 + 0.6, dur - e18 - 0.8, { to: 0.5 });
      A.bob(tl, [$('#ok'), $('#cap')], e18 + 0.8, dur - e18 - 1, 2);
    },
  };
})(window);
