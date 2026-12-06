/* F09 · The harness: every input at once (CBMC) */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, rail, arr } = D;
  const CODE = [
    ['b', 'unsigned sum_to(unsigned n);'],
    ['b', ''],
    ['b', 'void harness(void) {'],
    ['b', '  unsigned n = nondet_uint();'],
    ['a', '  __CPROVER_assume(n <= 100);'],
    ['b', '  unsigned s = sum_to(n);'],
    ['a', '  assert(2*s == n*(n+1));'],
    ['b', '}'],
  ];
  const X = 50, Y = 92, FS = 16, LH = 25;
  const ly = i => Y + 30 + i * LH;          // baseline of code line i
  const DX = 470, DY = 196, COLS = 20, ROWS = 4, SP = 24;
  const dot = i => [DX + (i % COLS) * SP, DY + Math.floor(i / COLS) * 20];
  const KEEP = i => i < 2;                   // what survives n ≤ 100: a sliver of four billion

  G.SCENES.F09 = {
    title: 'The harness: every input at once',
    defaults: { duration: 30, cues: { harness: 4.6, nondet: 7.1, assume: 14.8, assert: 19.4, caption: 24.7 } },
    svg: () => {
      let dots = '';
      for (let i = 0; i < COLS * ROWS; i++) {
        const [x, y] = dot(i);
        dots += `<circle class="dot${KEEP(i) ? ' keep' : ''}" cx="${x}" cy="${y}" r="5" fill="#6aa9ff"/>`;
      }
      const hl = (i, c) => `<rect class="hl" id="hl${i}" x="${X + 6}" y="${ly(i) - 18}" width="${CODE[i][1].length * FS * 0.6 + 20}" height="25" rx="6" fill="${c}" opacity="0"/>`;
      return `<g id="rail">${rail(G.RAIL[3], 0)}</g>` +
        `<g id="code"><rect x="${X}" y="${Y}" width="360" height="${CODE.length * LH + 24}" rx="10" fill="#1b1f27" stroke="#343a46" stroke-width="1.5"/>` +
        t(X + 2, Y - 9, 'harness.c', { s: 13, c: 'd' }) +
        hl(3, '#6aa9ff') + hl(4, '#ffbf5e') + hl(6, '#ffbf5e') +
        CODE.map(([c, s], i) => `<g class="ln" id="L${i}">${t(X + 16, ly(i), s, { s: FS, m: 1, c })}</g>`).join('') + '</g>' +
        // nondet: a glowing token that flies out and bursts into every input
        `<g id="tok">${t(X + 16 + 13 * FS * 0.6, ly(3), 'nondet_uint()', { s: FS, m: 1, c: 'b', w: 700 })}</g>` +
        `<g id="dots">${dots}</g>` +
        `<g id="nLbl">${t(DX - 6, DY - 26, 'nondet_uint(): stands for every input', { s: 17, c: 'b', w: 600 })}</g>` +
        `<g id="axis">${t(DX - 5, DY + ROWS * 20 + 8, 'n = 0', { s: 12, c: 'd', m: 1 })}${t(DX + (COLS - 1) * SP + 5, DY + ROWS * 20 + 8, '4,294,967,295', { s: 12, c: 'd', m: 1, a: 'end' })}</g>` +
        `<rect id="sweep" x="${DX - 12}" y="${DY - 12}" width="${COLS * SP}" height="${ROWS * 20 + 4}" rx="6" fill="#ffbf5e" opacity="0"/>` +
        `<g id="keepLbl">${t(DX + 12, DY - 15, '0 … 100', { s: 12, c: 'a', m: 1, w: 700, a: 'middle' })}</g>` +
        `<g id="aLbl">${t(DX - 6, DY + ROWS * 20 + 44, 'assume: prunes the space to n ≤ 100', { s: 17, c: 'a', w: 600 })}</g>` +
        `<g id="aArr">${arr(X + 300, ly(6) + 6, DX - 22, 426, 'a')}</g>` +
        `<g id="cLbl">${t(DX - 6, 390, 'assert: the claim is just another statement', { s: 17, c: 'a', w: 600 })}</g>` +
        `<g id="claim"><rect x="${DX - 14}" y="408" width="300" height="40" rx="8" fill="#ffbf5e" fill-opacity=".12" stroke="#ffbf5e" stroke-width="2"/>${t(DX + 136, 434, '2·s = n·(n+1)', { s: 18, m: 1, c: 'a', a: 'middle', w: 700 })}</g>` +
        `<g id="cap">${t(X, 500, 'The property lives inside the program.', { s: 24, w: 700 })}</g>`;
    },

    build(tl, { $, $$, cue, at, sfx }) {
      A.fadeIn(tl, $('#rail'), 0, 0.6);

      // the harness types in, line by line
      tl.from($('#code > rect'), { scaleY: 0.2, opacity: 0, transformOrigin: '50% 0%', duration: 0.6, ease: 'power2.out' }, 0.3);
      const lines = $$('#code .ln text');
      let at0 = Math.max(0.9, cue.harness - 2.6);
      sfx('type', at0, 0.5);
      lines.forEach(x => { at0 += Math.min(0.42, A.type(tl, x, at0, { cps: 70 }) + 0.05); });
      tl.to($('#code > rect'), { attr: { stroke: '#6aa9ff' }, duration: 0.3, yoyo: true, repeat: 1 }, cue.harness);

      // nondet glows, lifts off the line and bursts into a field of inputs
      const nd = cue.nondet;
      tl.set($('#tok'), { opacity: 0 }, 0);
      tl.to($('#hl3'), { opacity: 0.25, duration: 0.3 }, nd);
      tl.to($('#tok'), { opacity: 1, duration: 0.01 }, nd + 0.2);
      tl.to($('#tok'), { x: DX + 200 - (X + 16 + 13 * FS * 0.6) - 60, y: DY + 30 - ly(3), scale: 1.25, transformOrigin: '50% 50%', duration: 0.7, ease: 'power2.inOut' }, nd + 0.25);
      tl.to($('#tok'), { opacity: 0, scale: 0.4, duration: 0.2 }, nd + 0.95);
      const dots = $$('.dot');
      dots.forEach((d, i) => {
        const [x, y] = dot(i);
        tl.from(d, { x: DX + 200 - x, y: DY + 30 - y, scale: 0, transformOrigin: '50% 50%', opacity: 0, duration: 0.55, ease: 'back.out(1.8)' }, nd + 0.95 + (i % COLS) * 0.012 + Math.floor(i / COLS) * 0.03);
      });
      sfx('zap', nd + 0.9, 0.6);
      A.fadeUp(tl, $('#nLbl'), nd + 0.6);
      A.fadeUp(tl, $('#axis'), nd + 1.5);
      tl.to($('#hl3'), { opacity: 0, duration: 0.6 }, cue.assume - 0.3);
      const every = at('EVERY', nd, nd + 1.6);
      tl.to(dots, { scale: 1.4, transformOrigin: '50% 50%', duration: 0.18, yoyo: true, repeat: 1, stagger: 0.008 }, every);

      // assume: an amber sweep passes and every value above 100 goes dark
      const as = cue.assume;
      tl.to($('#hl4'), { opacity: 0.25, duration: 0.3 }, as);
      tl.fromTo($('#sweep'), { opacity: 0.22, scaleX: 0, transformOrigin: '0% 50%' }, { scaleX: 1, duration: 0.8, ease: 'power1.inOut', immediateRender: false }, as + 0.3);
      tl.to($('#sweep'), { opacity: 0, duration: 0.4 }, as + 1.1);
      tl.to(dots.filter(d => !d.classList.contains('keep')), { opacity: 0.12, scale: 0.6, transformOrigin: '50% 50%', duration: 0.4, stagger: 0.006 }, as + 0.5);
      tl.to(dots.filter(d => d.classList.contains('keep')), { attr: { fill: '#ffbf5e' }, scale: 1.25, transformOrigin: '50% 50%', duration: 0.3 }, as + 1.0);
      sfx('whoosh', as + 0.3, 0.5);
      tl.to($('#nLbl'), { opacity: 0, duration: 0.3 }, as + 0.9);
      A.pop(tl, $('#keepLbl'), as + 1.2, { d: 0.35 });
      A.fadeUp(tl, $('#aLbl'), as + 0.7);
      tl.to($('#hl4'), { opacity: 0, duration: 0.6 }, cue.assert - 0.3);

      // assert: the claim is lifted out of the code, and it is just a line like the others
      const ac = cue.assert;
      tl.to($('#hl6'), { opacity: 0.28, duration: 0.3 }, ac);
      A.arrow(tl, $('#aArr'), ac + 0.3, 0.45);
      A.fadeUp(tl, $('#cLbl'), ac + 0.5);
      A.pop(tl, $('#claim'), ac + 0.8, { from: 0.4 });
      sfx('pop', ac + 0.8, 0.6);
      const just = at('just', ac, ac + 2.5);
      tl.to($$('#code .ln'), { x: 6, duration: 0.15, yoyo: true, repeat: 1, stagger: 0.04 }, just);

      A.fadeUp(tl, $('#cap'), cue.caption);
      tl.to($('#hl6'), { opacity: 0.4, duration: 0.3, yoyo: true, repeat: 1 }, cue.caption + 0.4);
      A.bob(tl, $('#claim'), ac + 1.4, Math.max(2, cue.caption + 2 - ac), 2.5);
    },
  };
})(window);
