/* F20 · Three couriers */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, bubble, bridge, courier, conf, mach } = D;
  const CR = [[350, 170], [420, 186], [490, 170]];
  const TR = [
    ['P: senior ∧ lowSeason ∧ fund = 35.4', 'C: ¬isEntryAllowed'],
    ['P: ageClass=SENIOR ∧ isLowSeason ∧ 35.4=fund', 'C: (not isEntryAllowed)'],
    ['P: isLowSeason ∧ fund = 35.40 ∧ senior', 'C: isEntryAllowed = false'],
  ];
  const env = (x, y) => `<rect x="${x + 6}" y="${y - 8}" width="20" height="14" rx="2" fill="#e9e5dd" stroke="#b39dff" stroke-width="1.5"/><path d="M${x + 6} ${y - 8} L${x + 16} ${y} L${x + 26} ${y - 8}" fill="none" stroke="#b39dff" stroke-width="1.5"/>`;

  G.SCENES.F20 = {
    title: 'Three couriers',
    defaults: { duration: 31.2, cues: { couriers: 2.08, cards: 8.16, check: 11.36, fine: 24.64 } },
    svg: () =>
      D.railG('rail', G.RAIL.av) +
      `<g id="qa">${bubble(30, 100, 220, 'Q: senior, low season,\n$35.40. Can I visit?\nA: No, not enough.', { s: 13 })}</g>` +
      `<g id="br">${bridge(270, 560, 200, { sag: 30 })}</g>` +
      CR.map(([x, y], i) => `<g class="cr" id="cr${i}">${courier(x, y)}</g>`).join('') +
      CR.map(([x, y], i) => `<g class="env" id="env${i}">${env(x, y)}</g>`).join('') +
      [0, 1, 2].map(i => `<g class="card" id="cd${i}">${box(590, 80 + i * 120, 370, 96, 'v', { fo: 0.1 })}` +
        t(606, 106 + i * 120, `translation ${i + 1}`, { s: 12, c: 'v', w: 700 }) +
        `<g class="ln">${t(606, 132 + i * 120, TR[i][0], { s: 12.5, m: 1, c: 'a' })}</g><g class="ln">${t(606, 156 + i * 120, TR[i][1], { s: 12.5, m: 1, c: 'a' })}</g></g>`).join('') +
      [0, 1].map(i => `<g class="lk" id="lk${i}"><path d="M590 ${128 + i * 120} Q574 ${128 + i * 120} 574 ${170 + i * 120}" fill="none" stroke="#5fd99a" stroke-width="2.5" stroke-linecap="round"/>` +
        `<path d="M574 ${206 + i * 120} Q574 ${248 + i * 120} 590 ${248 + i * 120}" fill="none" stroke="#5fd99a" stroke-width="2.5" stroke-linecap="round"/>` +
        `<g class="eq">${t(574, 196 + i * 120, '≡', { a: 'middle', s: 26, c: 'g', w: 800 })}</g></g>`).join('') +
      `<g id="badge">${conf(250, 400, '3/3', 'g')}</g>` +
      `<g id="mach">${mach(140, 430, { k: 0.8, l: 'checks meaning by proof' })}</g>` +
      `<g id="cf">${t(480, 530, 'cf = |{ T : T ⊨ (P ⇒ C) and T ⊭ ¬P }| / 3', { a: 'middle', s: 15, m: 1, c: 'i' })}</g>` +
      `<g id="cfn">${t(480, 552, 'variable names simplified', { a: 'middle', s: 11, c: 'd' })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const rail = $('#rail');
      A.fadeIn(tl, rail, 0, 0.5);
      A.pop(tl, $('#qa'), 0.2, { from: 0.7 });
      sfx('pop', 0.2, 0.4);
      A.draw(tl, $$('#br > path'), 0.5, { d: 0.8, stagger: 0.1 });
      tl.from($$('#br > line, #br > rect'), { opacity: 0, scale: 0, transformOrigin: '50% 50%', duration: 0.25, stagger: 0.04, ease: 'back.out(2)' }, 0.8);
      A.bob(tl, $('#qa'), 1, 6, 2);

      // three couriers set off together, slightly staggered, and bounce across
      const c = cue.couriers;
      A.light(tl, rail, 1, c);
      CR.forEach(([x], i) => {
        const el = $(`#cr${i}`), s = c + 0.1 + i * 0.18, d = 2.6;
        tl.from(el, { x: 175 + i * 45 - x, duration: d, ease: 'power1.inOut' }, s);
        tl.from(el, { opacity: 0, duration: 0.3 }, s);
        tl.to(el, { y: -6, duration: 0.17, yoyo: true, repeat: Math.round(d / 0.17) | 1, ease: 'sine.inOut' }, s);
      });
      sfx('patter', c + 0.1, 0.5);
      // "three times": each hops in turn
      const th = at('three', c, c + 3.6);
      $$('.cr').forEach((el, i) => tl.to(el, { y: -14, duration: 0.18, yoyo: true, repeat: 1, ease: 'power2.out' }, th + 0.1 + i * 0.16));
      sfx('blip', th + 0.1, 0.35);
      // couriers stay gently alive afterwards
      $$('.cr').forEach((el, i) => A.bob(tl, el, th + 1 + i * 0.4, 29.5 - th - 1 - i * 0.4, 2));

      // the envelopes fly out and open into three cards
      const cd = cue.cards;
      CR.forEach(([x, y], i) => {
        const e = $(`#env${i}`), s = cd + i * 0.15, cy = 128 + i * 120;
        tl.fromTo(e, { opacity: 1 }, { x: 775 - (x + 16), y: cy - (y - 1), scale: 3, transformOrigin: '50% 50%', opacity: 0, duration: 0.55, ease: 'power2.in', immediateRender: false }, s);
        tl.set(e, { opacity: 0 }, 0);
        tl.from($(`#cd${i}`), { scale: 0.2, opacity: 0, svgOrigin: `775 ${cy}`, duration: 0.45, ease: 'back.out(1.7)' }, s + 0.45);
        $$(`#cd${i} .ln text`).forEach((tx, k) => A.type(tl, tx, s + 0.7 + k * 0.45, { cps: 60 }));
      });
      sfx('flip', cd + 0.45, 0.5);
      sfx('type', cd + 0.75, 0.3);
      // "worded differently": the P lines wiggle in turn
      const wd = at('differently', cd, cd + 2.1);
      tl.to($$('.card .ln:first-of-type'), { x: 4, duration: 0.1, yoyo: true, repeat: 3, stagger: 0.12 }, wd);

      // the solver checks meaning by proof
      const ck = cue.check;
      A.light(tl, rail, 2, ck);
      A.pop(tl, $('#mach'), ck, { from: 0.5 });
      sfx('pop', ck, 0.4);
      const pupil = $$('#mach circle')[1];
      tl.to(pupil, { attr: { cx: 7 }, duration: 0.3 }, ck + 0.6);
      tl.to(pupil, { attr: { cy: -12 }, duration: 0.5, yoyo: true, repeat: 3, ease: 'sine.inOut' }, ck + 1);
      A.bob(tl, $('#mach'), ck + 0.8, 30.5 - ck - 0.8, 2);
      const pf = at('proof', ck, ck + 3.6);
      $$('.lk').forEach((lk, i) => {
        const s = pf + i * 0.45;
        A.draw(tl, lk.querySelectorAll('path'), s, { d: 0.35, stagger: 0.12 });
        A.pop(tl, lk.querySelector('.eq'), s + 0.25, { from: 0.2 });
        tl.to($$(`#cd${i} rect, #cd${i + 1} rect`), { attr: { stroke: '#5fd99a' }, duration: 0.2, yoyo: true, repeat: 1 }, s + 0.25);
      });
      sfx('ding', pf + 0.3, 0.45);
      sfx('ding', pf + 0.75, 0.4);
      // "different wording? That's fine."
      const fn = at('fine', pf, pf + 5);
      tl.to($$('.lk .eq'), { scale: 1.35, transformOrigin: '50% 50%', duration: 0.2, yoyo: true, repeat: 1 }, fn);

      // all three agree: the badge counts up to 3/3
      const ag = at('agree', fn, fn + 1.1);
      const bt = $('#badge text');
      tl.from($('#badge'), { scale: 0, transformOrigin: '50% 50%', duration: 0.45, ease: 'back.out(2.5)' }, ag);
      ['1/3', '2/3', '3/3'].forEach((s, i) => {
        tl.set(bt, { textContent: s }, ag + i * 0.35);
        tl.to($(`#cd${i} rect`), { attr: { 'fill-opacity': 0.25 }, duration: 0.2, yoyo: true, repeat: 1 }, ag + i * 0.35);
      });
      sfx('tick', ag, 0.35);
      sfx('tick', ag + 0.35, 0.35);
      sfx('tick', ag + 0.7, 0.35);
      const tt = at('three', ag + 1.5, ag + 2.4);
      tl.to($('#badge'), { scale: 1.35, transformOrigin: '50% 50%', duration: 0.2, yoyo: true, repeat: 1 }, tt);
      sfx('chime', tt, 0.5);
      tl.to($('#badge circle'), { attr: { 'fill-opacity': 0.4 }, duration: 0.9, yoyo: true, repeat: 7, ease: 'sine.inOut' }, tt + 0.5);

      // the fine print
      const fi = cue.fine;
      tl.from($('#cf'), { opacity: 0, duration: 0.2 }, fi);
      A.type(tl, $('#cf text'), fi + 0.1, { cps: 30 });
      sfx('type', fi + 0.1, 0.3);
      A.fadeIn(tl, $('#cfn'), fi + 1.8, 0.5);
      const im = at('impossible', fi, fi + 5.6);
      tl.to($('#cf text'), { attr: { fill: '#ffbf5e' }, duration: 0.25, yoyo: true, repeat: 1 }, im);
    },
  };
})(window);
