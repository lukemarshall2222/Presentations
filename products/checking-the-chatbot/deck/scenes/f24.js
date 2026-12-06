/* F24 · The park, verified */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, arr, mach, conf, verdict, receipt } = D;
  const SC = [
    ['scenario: C can be TRUE', ['creditUnit = 0', 'finalAdmissionFee = 35.75', 'isEntryAllowed = false'], 'r', 80],
    ['scenario: C can be FALSE', ['creditUnit = 3   (15 credits)', 'finalAdmissionFee = 38.125', 'isEntryAllowed = true'], 'g', 520],
  ];

  G.SCENES.F24 = {
    title: 'The park, verified',
    defaults: { duration: 26.32, cues: { stamp: 6.88, s1: 8.4, s2: 13.56, receipts: 18.32 } },
    svg: () =>
      D.railG('rail', G.RAIL.av) +
      `<g id="claim">${box(40, 80, 400, 110, 'a', { fo: 0.1 })}` +
        t(56, 110, 'P', { s: 14, c: 'a', w: 800 }) + `<g class="ln">${t(80, 110, '(and (= ageClass SENIOR) isLowSeason', { s: 13, m: 1, c: 'a' })}</g>` +
        `<g class="ln">${t(96, 132, '(= totalAdmissionFund 35.4))', { s: 13, m: 1, c: 'a' })}</g>` +
        t(56, 166, 'C', { s: 14, c: 'a', w: 800 }) + `<g class="ln">${t(80, 166, '(not isEntryAllowed)', { s: 13, m: 1, c: 'a' })}</g>` +
        `<g id="badge">${conf(410, 106, '3/3', 'g')}</g></g>` +
      `<g id="ar">${arr(442, 135, 520, 135)}</g>` +
      `<g id="mach">${mach(580, 135, { k: 0.9 })}</g>` +
      `<g id="sat">${verdict(800, 135, 'SATISFIABLE', { s: 22 })}</g>` +
      SC.map(([ti, ls, c, x], k) => `<g class="scen" id="sc${k}">${box(x, 260, 400, 130, 'a', { fo: 0.08 })}${t(x + 16, 288, ti, { s: 14, c: 'a', w: 800 })}` +
        ls.map((l, i) => `<rect class="hl" x="${x + 10}" y="${300 + i * 24}" width="300" height="24" rx="5" fill="${D.col(i === 2 ? c : 'a')}" opacity="0"/>` +
          `<g class="ln">${t(x + 16, 318 + i * 24, l, { s: 14, m: 1, c: i === 2 ? c : 'i' })}</g>`).join('') + '</g>').join('') +
      `<g class="rc" id="rc0">${receipt(170, 430, [['Total', '$35.75', 'r']], { w: 220, total: false })}</g>` +
      `<g class="rc" id="rc1">${receipt(610, 430, [['Total', '$35.3375', 'g']], { w: 220, total: false })}</g>` +
      `<g id="cap">${t(500, 530, 'both worlds, and the difference is the Loophole', { a: 'middle', s: 16, c: '#ff9f6b', w: 700 })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const rail = $('#rail');
      A.fadeIn(tl, rail, 0, 0.4);

      // the park claim arrives and types in
      tl.from($('#claim'), { x: -60, opacity: 0, duration: 0.6, ease: 'power3.out' }, 0.2);
      sfx('whoosh', 0.2, 0.35);
      const tr = at('translates', 0.5, 1.92);
      $$('#claim .ln text').forEach((x, i) => A.type(tl, x, tr + i * 0.55, { cps: 55 }));
      sfx('type', tr, 0.3);
      const ag = at('agree', tr, 4.96);
      A.pop(tl, $('#badge'), ag - 0.2, { ease: 'back.out(3)' });
      sfx('chime', ag, 0.4);

      // into the solver
      const so = at('solver', ag, 5.76);
      A.pop(tl, $('#mach'), so - 1.1, { from: 0.5 });
      A.light(tl, rail, 3, so);
      A.arrow(tl, $('#ar'), so - 0.2, 0.4);
      tl.to($('#claim'), { x: 14, duration: 0.18, yoyo: true, repeat: 1, ease: 'power2.out' }, so);
      const eye = $$('#mach circle');
      tl.to(eye, { attr: { r: 1 }, duration: 0.08, yoyo: true, repeat: 1 }, so + 0.4);
      tl.to($('#mach'), { rotation: 4, transformOrigin: '50% 100%', duration: 0.06, yoyo: true, repeat: 5 }, so + 0.6);

      // SATISFIABLE
      const st = cue.stamp;
      A.light(tl, rail, 4, st);
      tl.from($('#sat'), { scale: 2.4, opacity: 0, svgOrigin: '800 135', duration: 0.3, ease: 'power3.in' }, st - 0.15);
      sfx('stamp', st + 0.15, 0.7);

      // the two scenarios drop out of the stamp
      const drop = (k, s) => {
        const cx = SC[k][3] + 200;
        tl.from($(`#sc${k}`), { x: 800 - cx, y: 135 - 325, scale: 0.15, opacity: 0, svgOrigin: `${cx} 325`, duration: 0.6, ease: 'back.out(1.3)' }, s);
        $$(`#sc${k} .ln text`).forEach((x, i) => A.type(tl, x, s + 0.5 + i * 0.4, { cps: 60 }));
        tl.to($('#sat'), { y: -5, duration: 0.12, yoyo: true, repeat: 1 }, s);
        sfx('flip', s, 0.5);
      };
      const hl = (k, i, s) => tl.to($$(`#sc${k} .hl`)[i], { opacity: 0.22, duration: 0.2, yoyo: true, repeat: 1, repeatDelay: 0.5 }, s);
      const s1 = cue.s1;
      drop(0, s1);
      hl(0, 2, Math.max(s1 + 1.7, at('in', s1, s1 + 1.4)));
      hl(0, 0, at('credits', s1, s1 + 2.4));
      hl(0, 1, at('seventy-five', s1, s1 + 3.8));
      const s2 = cue.s2;
      drop(1, s2);
      hl(1, 0, at('fifteen', s2, s2 + 1.9));
      hl(1, 1, at('fifteen', s2, s2 + 1.9) + 1.1);
      hl(1, 2, at('budget', s2, s2 + 3.7));
      sfx('ding', at('budget', s2, s2 + 3.7), 0.4);

      // mini receipts dock below
      const rc = cue.receipts;
      $$('.rc').forEach((r, i) => {
        tl.from(r, { y: 60, opacity: 0, duration: 0.55, ease: 'back.out(2)' }, rc + 0.1 + i * 0.2);
      });
      sfx('pop', rc + 0.2, 0.4);
      const nv = at('valid', rc, rc + 1.8);
      tl.to($('#sat'), { rotation: 3, svgOrigin: '800 135', duration: 0.07, yoyo: true, repeat: 5 }, nv);
      const bw = at('worlds', nv, rc + 3.9);
      tl.to($$('.scen > rect:first-child'), { attr: { 'stroke-width': 4, 'fill-opacity': 0.18 }, duration: 0.25, yoyo: true, repeat: 1, stagger: 0.25 }, bw);
      const df = at('difference', bw, rc + 5.2);
      A.fadeUp(tl, $('#cap'), df, { y: 10 });
      sfx('shimmer', df, 0.35);
      const lp = at('loophole', df, rc + 7.2);
      tl.to($('#cap'), { scale: 1.08, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1 }, lp);

      // idle
      A.bob(tl, $('#mach'), so + 1.2, 25.6 - so - 1.2, 2);
      tl.to($('#sat'), { opacity: 0.8, duration: 0.9, yoyo: true, repeat: 5, ease: 'sine.inOut' }, st + 1);
      A.bob(tl, $$('.rc'), rc + 1, 25.8 - rc - 1, 2);
      tl.to($('#badge circle'), { attr: { 'fill-opacity': 0.4 }, duration: 0.8, yoyo: true, repeat: 3, ease: 'sine.inOut' }, ag + 1);
    },
  };
})(window);
