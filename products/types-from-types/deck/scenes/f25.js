/* F25 · Skip the obvious */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.TFT, { t, flags, term, g } = D;
  const RED = O.RED, SELF = O.SELF;
  // the full derivation of (16), small and grey; every item tagged so lines can be picked out
  const FS = 14, FLH = 30, FX = 60, FY = 80;
  const FULL = [{ flag: 'β : ∗', f: 11 }, { line: '∗ : □', n: '(10)', f: 12 }, { flag: 'α : ∗', f: 13 }, { line: 'α : ∗', n: '(11)', f: 14 }, { line: 'α → α : ∗', n: '(12)', f: 15 }, { close: 1 },
    { line: '∗ → ∗ : □', n: '(13)', f: 16 }, { line: SELF + ' : ∗ → ∗', n: '(14)', f: 17 }, { line: 'β : ∗', n: '(15)', f: 18 }, { line: RED + ' : ∗', n: '(16)', f: 19 }];
  // the lines the shortened form drops: [step tag, row, depth, judgement]
  const DROP = [[12, 1, 1, '∗ : □'], [14, 3, 2, 'α : ∗'], [16, 5, 1, '∗ → ∗ : □'], [18, 7, 1, 'β : ∗']];
  const ghost = ([f, row, d, j]) => `<g class="gh" opacity="0">${term(FX + d * 26 + 12, FY + row * FLH, j, { s: FS, wires: false })}</g>`;
  const tick = ([f, row]) => `<g class="ok">${t(300, FY + row * FLH, '✓', { s: 15, c: 'g', w: 800 })}</g>`;
  const SHORT = [{ flag: 'β : ∗', n: '(a)', f: 21 }, { flag: 'α : ∗', n: '(b)', f: 22 }, { line: 'α → α : ∗', n: '(12)', why: '(form) on (b), (b)', whyc: 't', f: 23 }, { close: 1 },
    { line: SELF + ' : ∗ → ∗', n: '(14)', why: '(abst) on (12)', whyc: 'b', f: 24 }, { line: RED + ' : ∗', n: '(16)', why: '(appl) on (14), (a)', whyc: 'a', f: 25 }];

  G.SCENES.F25 = {
    title: 'Skip the obvious',
    defaults: { duration: 31.84, cues: { short: 4.96, computer: 18.8 } },
    svg: () =>
      `<g id="full">${g(flags(FX, FY, FULL, { s: FS, lh: FLH }), { op: 0.45 })}</g>` +
      `<g id="fcap">${t(60, 410, 'full: 2 flags, 8 lines', { s: 14, c: 'd' })}</g>` +
      `<g id="ghosts">${DROP.map(ghost).join('')}</g>` +
      `<g id="oks">${DROP.map(tick).join('')}</g>` +
      `<g id="sh">${flags(540, 100, SHORT, { s: 17, lh: 42 })}</g>` +
      `<g id="sc1">${t(540, 340, 'shortened: 2 flags, 3 lines', { s: 15, c: 'a', w: 700 })}</g>` +
      `<g id="sc2">${t(540, 366, '(abst) cites its first premiss only', { s: 13, c: 'd' })}</g>` +
      `<g id="mach">${D.mach(620, 450, { c: 'g', k: 0.7 })}</g>` +
      `<g id="mc1">${t(680, 440, 'a computer fills in the rest', { s: 16, c: 'g', w: 700 })}</g>` +
      `<g id="mc2">${t(680, 466, 'less precise: a debatable trade', { s: 14, c: 'd' })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 31.84;
      const fit = (root, f) => [...$$(`${root} .sf[data-f="${f}"]`)];
      const kids = el => [...el.children];

      // the full derivation, line after line, then it greys
      const wrap = $('#full > g');
      FULL.filter(x => !x.close).forEach((x, i) => {
        const [el, pole] = fit('#full', x.f), w = 0.15 + i * 0.13;
        tl.from(el, { x: x.flag ? 0 : -12, y: x.flag ? 16 : 0, opacity: 0, duration: 0.35, ease: 'power2.out' }, w);
        if (pole) tl.from(pole.querySelector('line'), { drawSVG: 0, duration: x.f === 11 ? 1.0 : 0.3, ease: 'none' }, w + 0.2);
      });
      tl.from(wrap, { opacity: 1, duration: 0.6, ease: 'power1.inOut' }, at('computation.', 3, 3.68) - 0.2);
      sfx('patter', 0.15, 0.35);
      const fu = at('full', 1, 2.28);
      A.fadeIn(tl, $('#fcap'), fu - 0.1, 0.4);

      // shortened: the obvious lines leave as ghosts, drifting right and fading
      const s = cue.short, dropEls = DROP.map(([f]) => fit('#full', f)[0]);
      $$('#ghosts .gh').forEach((gh, i) => {
        const w = s + 0.05 + i * 0.16;
        tl.set(gh, { opacity: 0.8 }, w);
        tl.to(gh, { x: 150, opacity: 0, duration: 0.9, ease: 'power1.in' }, w);
        tl.to(dropEls[i], { opacity: 0.3, duration: 0.3 }, w);
      });
      sfx('whoosh', s, 0.4);
      // two flags…
      const tf = at('two', s, 6.08) - 0.1;
      [21, 22].forEach((f, i) => {
        const [el] = fit('#sh', f);
        tl.from(el, { y: 30, opacity: 0, duration: 0.45, ease: 'back.out(1.6)' }, tf + i * 0.3);
      });
      sfx('pop', tf, 0.35); sfx('pop', tf + 0.3, 0.35);
      const pa = fit('#sh', 21)[1].querySelector('line'), pb = fit('#sh', 22)[1].querySelector('line');
      tl.from([pa, pb], { drawSVG: 0, duration: 0.5, ease: 'power1.out' }, tf + 0.5);
      // …and three lines, each citing its rule as it is said
      A.fadeUp(tl, $('#sc1'), at('lines:', s, 7.2) - 0.2, { y: 8, d: 0.4 });
      const lineIn = (f, w, wy) => {
        const k = kids(fit('#sh', f)[0]), why = k.pop();
        tl.from(k, { x: -16, opacity: 0, duration: 0.4, ease: 'power2.out' }, w);
        tl.from(why, { opacity: 0, x: 12, duration: 0.35, ease: 'power2.out' }, wy);
        tl.to(why, { scale: 1.2, transformOrigin: '0% 50%', duration: 0.2, yoyo: true, repeat: 1 }, wy + 0.35);
        sfx('flip', w, 0.3); sfx('tick', wy, 0.3);
      };
      const l1 = at('alpha', s, 8.4) - 0.1;
      lineIn(23, l1, at('type,', l1, 9.72) - 0.2);
      const l2 = at('so', l1, 10.24) - 0.1;
      lineIn(24, l2, at('machine', l2, 10.64));
      const l3 = at('so', l2 + 1, 12.96) - 0.1;
      lineIn(25, l3, at('application', l3, 13.48));
      // (abst) with its first premiss only
      const ab = at('Abstraction', l3, 15.44) - 0.1;
      A.fadeUp(tl, $('#sc2'), ab, { y: 6, d: 0.4 });
      const abWhy = kids(fit('#sh', 24)[0]).pop();
      tl.to(abWhy, { scale: 1.3, transformOrigin: '0% 50%', duration: 0.25, yoyo: true, repeat: 1 }, at('first', ab, 17.12) - 0.1);
      sfx('blip', at('first', ab, 17.12), 0.3);

      // the trade-off
      const c = cue.computer;
      A.fadeUp(tl, $('#mc2'), at('less', c, 19.04) - 0.1, { y: 8, d: 0.4 });
      const lb = at('long,', c, 23.28) - 0.2;
      const fullLines = FULL.filter(x => x.line).map(x => fit('#full', x.f)[0]);
      tl.to(fullLines, { y: 3, duration: 0.18, yoyo: true, repeat: 1, stagger: 0.12, ease: 'sine.inOut' }, lb);
      sfx('patter', lb, 0.3);
      // a computer fills in every skipped step: the dropped lines get checked off
      const cm = at('computer', lb, 25.64) - 0.2;
      A.pop(tl, $('#mach'), cm, { from: 0.4 });
      A.fadeUp(tl, $('#mc1'), cm + 0.2, { y: 8, d: 0.4 });
      sfx('ding', cm, 0.35);
      const fl = at('fill', cm, 26.24);
      $$('#oks .ok').forEach((ok, i) => {
        A.pop(tl, ok, fl + i * 0.3, { from: 0.3 });
        tl.to(dropEls[i], { opacity: 0.75, duration: 0.3 }, fl + i * 0.3);
      });
      sfx('blip', fl, 0.3); sfx('blip', fl + 0.6, 0.3);
      // write the interesting steps; let a machine check the rest
      const wr = at('Write', fl, 28.32);
      tl.to([23, 24, 25].map(f => kids(fit('#sh', f)[0]).pop()), { scale: 1.15, transformOrigin: '0% 50%', duration: 0.22, yoyo: true, repeat: 1, stagger: 0.15 }, wr);
      const pupil = $$('#mach circle')[1];
      tl.to(pupil, { attr: { cx: -5 }, duration: 0.35, yoyo: true, repeat: 3, ease: 'sine.inOut' }, at('check', wr, 30.88) - 0.6);
      sfx('chime', at('check', wr, 30.88), 0.3);

      // idle: the shortened card breathes, the machine bobs
      A.pulse(tl, $('#sc1'), l3 + 0.8, c - l3 - 1, { to: 0.6 });
      A.bob(tl, $('#mach'), cm + 0.6, dur - cm - 0.7, 2);
      A.pulse(tl, $('#oks'), fl + 1.6, dur - fl - 1.7, { to: 0.5 });
    },
  };
})(window);
