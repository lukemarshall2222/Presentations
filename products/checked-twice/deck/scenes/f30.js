/* F30 · On the rig: corrupted boots (S6.3)
   The boot-checks Rig Report (ribbon throughout) over a small rig strip: rig → board → boot-check bits → verdict.
   The opening walks the loop once (a mutation number goes in, reset, the boot corrupts one thing, the checks run,
   the judge's rule). Then each case: its row types in, its number flies to the board, a reset, its one check bit
   lights and the safe-state stamp lands. {c1}: cases 1–4. {c2}: cases 11 and 12. {ok}: the unmutated build to RSK-OK. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM;
  const { t, box, arr, stamp, spark, rreport, g, P } = D;
  const BX = 476, BY = 330, BW = 16, BS = 18;            // the boot-check bit register: 18 cells, bit 0 on the left
  const bx = b => BX + b * BS;
  const CASES = [
    { n: '1', bit: 8 }, { n: '2', bit: 4 }, { n: '3', bit: 10 }, { n: '4', bit: 9 },
    { n: '11', bit: 17 }, { n: '12', hf: true }, { n: null, ok: true },
  ];
  const LIT = [4, 8, 9, 10, 17];

  const idle = (tl, el, vars, start, end, leg = 0.8) => {
    const n = Math.max(2, 2 * Math.round((end - start) / (2 * leg)));
    tl.to(el, Object.assign({ duration: (end - start) / n, yoyo: true, repeat: n - 1, ease: 'sine.inOut' }, vars), start);
  };

  G.SCENES.F30 = {
    title: 'On the rig: corrupted boots',
    defaults: { duration: 32.08, cues: { c1: 17.92, c2: 24, ok: 29.36 } },
    svg: () =>
      g(rreport(40, 54, 920, 'cargo xtask hil --boot-checks', 'PASS', [
        'judge: safe state · exactly one boot-check bit · no Task released',
        'case 1   a recorded CPUID that differs ............... bit 8',
        'case 2   priority bits: 8 recorded, 3 implemented ..... bit 4',
        'case 3   the wrong clock source ...................... bit 10',
        'case 4   PRIGROUP changed ............................ bit 9',
        'case 11  lazy FP stacking switched on ................ bit 17 alone',
        'case 12  main stack overflows below RAM .............. HardFault from a BusFault',
        'g|unmutated build ...................................... RSK-OK'], { s: 14, date: '2026-12-04' }), { id: 'rep' }) +
      // the rig strip
      g(box(56, 312, 120, 60, 's', { fo: 0.1, rx: 6 }) + t(116, 347, 'rig · probe', { a: 'middle', s: 13, c: 's', w: 700 }), { id: 'rig' }) +
      g(`<circle cx="164" cy="322" r="4" fill="${P.g}"/>`, { id: 'led' }) +
      g(arr(180, 342, 282, 342, 's'), { id: 'a1' }) +
      g(box(286, 312, 150, 60, 's', { fo: 0.12, rx: 6 }) + t(361, 335, 'nRF52840', { a: 'middle', s: 13, c: 'p', w: 700 }), { id: 'board' }) +
      g(['#', ...CASES.map(c => c.n || 'none')].map((v, k) =>
        `<g class="mtx" data-k="${k}" opacity="0">${t(361, 360, v === 'none' ? 'unmutated' : 'mutation ' + v, { a: 'middle', s: 12, c: v === 'none' ? 'g' : 'a', m: 1 })}</g>`).join(''), { id: 'mtxs' }) +
      g(t(361, 304, 'reset', { a: 'middle', s: 12, c: 'a', w: 700 }), { id: 'reset' }) +
      g(spark(422, 324, 'r', 11), { id: 'corrupt' }) +
      g(arr(440, 342, 470, 342, 's'), { id: 'a2' }) +
      g(t(BX, 322, 'boot-check bits', { s: 12, c: 'd' }) +
        [...Array(18)].map((_, b) => `<rect x="${bx(b)}" y="${BY}" width="${BW}" height="22" rx="3" fill="#1b1f27" stroke="${P.s}" stroke-opacity=".7" stroke-width="1.2"/>`).join('') +
        [0, 4, 8, 9, 10, 17].map(b => t(bx(b) + BW / 2, 366, String(b), { a: 'middle', s: 11, c: 'd' })).join(''), { id: 'bits' }) +
      g(`<rect x="${BX - 2}" y="${BY - 2}" width="${BW + 4}" height="26" rx="4" fill="none" stroke="${P.a}" stroke-width="2"/>`, { id: 'scan' }) +
      g(LIT.map(b => `<rect class="lit" data-b="${b}" x="${bx(b)}" y="${BY}" width="${BW}" height="22" rx="3" fill="${P.a}" opacity="0"/>`).join(''), { id: 'lits' }) +
      g(arr(804, 342, 830, 342, 's'), { id: 'a3' }) +
      `<g id="safeSt" opacity="0">${stamp(893, 342, 'SAFE STATE', 'ru', { s: 13, r: -5 })}</g>` +
      `<g id="okSt" opacity="0">${stamp(893, 342, 'RSK-OK', 'g', { s: 14, r: -5 })}</g>` +
      g(t(560, 392, 'exactly one bit', { a: 'middle', s: 12, c: 'a' }), { id: 'r1' }) +
      g(t(716, 392, 'no Task released', { a: 'middle', s: 12, c: 'a' }), { id: 'r2' }) +
      `<g id="hf" opacity="0">${t(638, 392, 'HardFault from a BusFault', { a: 'middle', s: 12, c: 'r', w: 700 })}</g>` +
      g(t(40, 420, 'not shown on the rig: the lockup reset after case 12 (the chip gives none with a probe attached)', { s: 13, c: 'd' }), { id: 'foot' }) +
      '<g id="fx"></g>',
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 32.08;
      const rows = $$('#rep .pr'), mtx = $$('#mtxs .mtx'), lit = b => $(`#lits .lit[data-b="${b}"]`);
      const show = (el, tm) => tl.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.2, immediateRender: false }, tm);
      const hide = (el, tm, to = 0) => tl.to(el, { opacity: to, duration: 0.15 }, tm);
      const slam = (el, tm, gain = 0.3) => {
        tl.fromTo(el, { opacity: 0, scale: 1.8 }, { opacity: 1, scale: 1, svgOrigin: '893 342', duration: 0.3, ease: 'power3.in', immediateRender: false }, tm);
        sfx('stamp', tm + 0.25, gain);
      };
      const typeRow = (row, tm, d = 0.55) => tl.from(row.querySelector('text'), { clipPath: 'inset(0 100% 0 0)', duration: d, ease: 'steps(24)' }, tm);
      const flashReset = tm => tl.fromTo($('#reset'), { opacity: 1, scale: 1.25 }, { opacity: 0.3, scale: 1, svgOrigin: '361 300', duration: 0.5, immediateRender: false }, tm);

      // the report and its ribbon
      A.fadeIn(tl, [$('#rep .ttybg'), ...$$('#rep > circle'), $('#rep > text')], 0.1, 0.4);
      A.slideIn(tl, $('#rep .rib'), 0.6, { x: 30 });
      tl.set($('#reset'), { opacity: 0 }, 0);

      // the loop, once: rig, mutation number, reset, corruption, checks, the judge's rule
      const te = at('each', 3, 3.84);
      A.fadeUp(tl, [$('#rig'), $('#led')], te - 0.3, { y: 8 });
      A.arrow(tl, $('#a1 > g'), te);
      A.fadeUp(tl, $('#board'), te + 0.3, { y: 8 });
      const tm0 = at('mutation', te, 5.36);
      A.fly(tl, $('#fx'), '#', 176, 336, 352, 336, tm0, { s: 14, c: 'a', d: 0.5, lift: 18 });
      show(mtx[0], tm0 + 0.45);
      sfx('whoosh', tm0, 0.2);
      flashReset(at('resets', tm0, 7.44));
      sfx('tick', at('resets', tm0, 7.44), 0.4);
      const tc = at('corrupts', 8, 8.88);
      A.fail(tl, $('#corrupt'), tc, sfx);
      tl.to($('#corrupt'), { opacity: 0, duration: 0.4 }, tc + 1.6);
      const tk = at('checks', tc, 10.72);
      A.arrow(tl, $('#a2 > g'), tk - 0.4, 0.3);
      A.fadeIn(tl, $('#bits'), tk - 0.3, 0.4);
      tl.from($('#scan'), { opacity: 0, duration: 0.15 }, tk);
      tl.fromTo($('#scan rect'), { x: 0 }, { x: 17 * BS, duration: 1.0, ease: 'none', immediateRender: false }, tk);
      tl.to($('#scan'), { opacity: 0, duration: 0.2 }, tk + 1.0);
      typeRow(rows[0], at('judge', tk, 11.92));
      sfx('type', at('judge', tk, 11.92), 0.3);
      A.arrow(tl, $('#a3 > g'), at('safe', 12, 12.96) - 0.3, 0.25);
      slam($('#safeSt'), at('safe', 12, 12.96));
      A.fadeUp(tl, $('#r1'), at('one', 14, 14.64), { y: 6 });
      tl.to($('#bits rect'), { stroke: P.a, duration: 0.2, yoyo: true, repeat: 1, stagger: 0.02 }, at('one', 14, 14.64));
      A.fadeUp(tl, $('#r2'), at('task', 16, 16.56) - 0.1, { y: 6 });
      hide([$('#r1'), $('#r2')], cue.c1 - 0.3);

      // each case: row, number in, reset, one bit, the verdict
      const T = [
        at('a', cue.c1 - 0.05, cue.c1), at('wrong', 19, 19.4), at('the', 20.5, 20.68), at('a', 21.9, 22.04),
        cue.c2, at('the', 26.5, 26.64), cue.ok,
      ];
      let prevBit = null, prevStamp = $('#safeSt'), prevM = mtx[0];
      CASES.forEach((c, i) => {
        const t0 = T[i];
        typeRow(rows[i + 1], t0);
        sfx('type', t0, 0.22);
        if (c.n) A.fly(tl, $('#fx'), '#' + c.n, 176, 336, 352, 336, t0, { s: 14, c: 'a', d: 0.42, lift: 16 });
        hide(prevM, t0 + 0.4); show(mtx[i + 1], t0 + 0.42); prevM = mtx[i + 1];
        flashReset(t0 + 0.45);
        hide(prevStamp, t0 + 0.45, c.bit != null ? 0.15 : 0);
        if (prevBit != null) hide(lit(prevBit), t0 + 0.45);
        if (c.bit != null) {
          tl.fromTo(lit(c.bit), { opacity: 0, scale: 1.7 }, { opacity: 1, scale: 1, svgOrigin: `${bx(c.bit) + BW / 2} ${BY + 11}`, duration: 0.25, ease: 'back.out(2)', immediateRender: false }, t0 + 0.75);
          sfx('blip', t0 + 0.75, 0.2);
          slam($('#safeSt'), t0 + 0.95, 0.25);
          prevBit = c.bit; prevStamp = $('#safeSt');
        } else if (c.hf) {
          show($('#hf'), t0 + 0.8);
          tl.fromTo($('#hf'), { scale: 1.2 }, { scale: 1, svgOrigin: '638 388', duration: 0.3, immediateRender: false }, t0 + 0.8);
          sfx('zap', t0 + 0.8, 0.3);
          prevBit = null;
        } else if (c.ok) {
          hide($('#hf'), t0 + 0.45);
          slam($('#okSt'), at('build', t0, 30.24), 0.35);
          sfx('ding', at('build', t0, 30.24) + 0.3, 0.35);
          prevStamp = $('#okSt');
        }
      });
      A.fadeIn(tl, $('#foot'), T[5] + 1.5, 0.5);
      // the report's verdict last
      A.stamp(tl, $('#rep .stamp'), at('boot', cue.ok, 31.16) - 0.4, sfx);

      // idle: the rig's activity LED blinks throughout
      idle(tl, $('#led'), { opacity: 0.25 }, te + 0.3, dur - 0.3, 0.5);
    },
  };
})(window);
