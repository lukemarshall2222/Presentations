/* F18 · Scale */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, page } = D;
  const NUMS = [[600, 'datatypes'], [1968, 'variables'], [1467, 'rules']];
  const fmt = n => Math.round(n).toLocaleString('en-US');

  G.SCENES.F18 = {
    title: 'Scale',
    defaults: { duration: 10.7, cues: { counts: 3.44, caption: 6.4 } },
    svg: () =>
      D.railG('rail', G.RAIL.pmc, -1) +
      [0, 1, 2, 3].map(i => `<g class="pg">${page(70 + i * 10, 90 + i * 10, 150, 200, {})}</g>`).join('') +
      `<g id="pages">${t(180, 352, '274 pages', { a: 'middle', s: 18, w: 800 })}</g>` +
      NUMS.map(([n, l], i) => `<g class="num" id="n${i}">${t(420 + i * 190, 200, fmt(n), { a: 'middle', s: 44, c: 'b', w: 800, m: 1 })}</g>` +
        `<g class="lab">${t(420 + i * 190, 232, l, { a: 'middle', s: 15, c: 'd' })}</g>`).join('') +
      `<g id="curve"><path d="M360 330 Q560 300 900 250" fill="none" stroke="#6aa9ff" stroke-width="2.5"/></g>` +
      `<g id="fig">${t(630, 350, 'grows smoothly with pages (paper Fig. 5)', { a: 'middle', s: 12, c: 'd' })}</g>` +
      `<text id="cap" x="500" y="450" font-size="21" fill="#ebe7e0" text-anchor="middle" font-weight="700">` +
        `<tspan id="c1" fill-opacity="1">Writing it down is automatic. </tspan><tspan id="c2" fill-opacity="1" fill="#ebe7e0">Checking it is the expensive part.</tspan></text>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 10.72, rail = $('#rail');
      A.fadeIn(tl, rail, 0, 0.5);
      A.light(tl, rail, 5, 0.3);

      // a 274-page document: the pages deal in, the count runs up as it is said
      $$('.pg').forEach((p, i) => tl.from(p, { x: -80, rotation: -12, opacity: 0, transformOrigin: '50% 100%', duration: 0.5, ease: 'back.out(1.6)' }, 0.2 + i * 0.18));
      sfx('flip', 0.2, 0.4);
      const pgT = at('two-hundred-seventy-four-page', 0, 1.28), pt = $('#pages text'), pst = { n: 0 };
      A.fadeUp(tl, $('#pages'), pgT - 0.2, { y: 6, d: 0.3 });
      tl.fromTo(pst, { n: 0 }, { n: 274, duration: 1.5, ease: 'power2.out', onUpdate: () => { pt.textContent = `${Math.round(pst.n)} pages`; } }, pgT - 0.2);

      // became: the counters climb
      const ct = cue.counts;
      $$('.num').forEach((g, i) => {
        const tx = g.querySelector('text'), st = { n: 0 }, target = NUMS[i][0];
        A.pop(tl, g, ct + i * 0.2, { from: 0.5 });
        tl.fromTo(st, { n: 0 }, { n: target, duration: 1.4, ease: 'power2.out', onUpdate: () => { tx.textContent = fmt(st.n); } }, ct + i * 0.2);
      });
      $$('.lab').forEach((l, i) => A.fadeUp(tl, l, ct + 0.3 + i * 0.2, { y: 6 }));
      sfx('tick', ct, 0.4);
      sfx('chime', ct + 1.5, 0.35);
      A.draw(tl, $('#curve path'), ct + 0.5, { d: 1.4, ease: 'power2.inOut' });
      A.fadeIn(tl, $('#fig'), ct + 1.4, 0.5);
      const ru = at('rules', ct, 5.36);
      tl.to($('#n2'), { scale: 1.12, transformOrigin: '50% 50%', duration: 0.18, yoyo: true, repeat: 1 }, ru);

      // writing it down is automatic; checking it is the expensive part
      const c1 = $('#c1'), c2 = $('#c2');
      tl.from(c1, { attr: { 'fill-opacity': 0 }, duration: 0.5 }, cue.caption);
      const ck = at('checking', cue.caption, 8.56);
      tl.from(c2, { attr: { 'fill-opacity': 0 }, duration: 0.5 }, ck - 0.1);
      const ex = at('expensive', ck, 9.64);
      tl.to(c2, { attr: { fill: '#ffbf5e' }, duration: 0.25, yoyo: true, repeat: 1, repeatDelay: 0.4 }, ex);
      sfx('ding', ex, 0.4);

      // idle motion
      A.bob(tl, $$('.pg'), 1.2, dur - 1.6, 2);
      $$('.num').forEach((g, i) => A.bob(tl, g, ct + 1.8 + i * 0.2, dur - ct - 2.4, 2));
    },
  };
})(window);
