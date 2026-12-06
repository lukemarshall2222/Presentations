/* F13 · Response-time analysis (S4.3)
   The equation types in term by term with its two labels; R on both sides; the table fills row by row; R_A = 1;
   then B's iteration 3 → 4 → 4 term by term, while B's window grows on the Timeline and A's Job lands inside it. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.NL;
  const { t, g, check } = D;
  const T = D.TL({ x: 460, y: 250, w: 500, t0: 0, t1: 20, lanes: [['A', 'pa'], ['B', 'pc']], lh: 56, tick: 5, lw: 40 });
  const EQ = 'R  =  C  +  Σ ⌈ R / T ⌉ · C';

  // reveal a one-line <text> left to right in chunks: cuts = [[chars shown, time], …]
  function typer(tl, el, cuts, d = 0.3) {
    const L = el.textContent.length;
    let bx = null;
    try { bx = el.getBBox(); } catch (e) { /* no layout */ }
    const right = k => {
      if (k >= L) return 0;
      try {
        const x = el.getStartPositionOfChar(k).x;
        if (bx && bx.width > 0) return Math.max(0, Math.min(100, 100 - (x - bx.x) / bx.width * 100));
      } catch (e) { /* fall through */ }
      return 100 - k / L * 100;
    };
    tl.set(el, { clipPath: 'inset(0% 100% 0% 0%)' }, 0);
    cuts.forEach(([k, at]) => tl.to(el, { clipPath: `inset(0% ${right(k).toFixed(2)}% 0% 0%)`, duration: d, ease: 'power1.out' }, at));
  }
  // an amber highlight box around chars [k0, k1) of a <text>, added to layer
  function hilite(layer, el, k0, k1, fb) {
    let x0 = fb[0], x1 = fb[1], y = fb[2], h = fb[3];
    try {
      const a = el.getStartPositionOfChar(k0), b = el.getEndPositionOfChar(k1 - 1), bb = el.getBBox();
      if (bb.width > 0) { x0 = a.x; x1 = b.x; y = bb.y; h = bb.height; }
    } catch (e) { /* use the fallback */ }
    const r = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    const pad = 5;
    r.setAttribute('x', (x0 - pad).toFixed(1)); r.setAttribute('y', (y - 2).toFixed(1));
    r.setAttribute('width', (x1 - x0 + 2 * pad).toFixed(1)); r.setAttribute('height', (h + 4).toFixed(1));
    r.setAttribute('rx', 6); r.setAttribute('fill', D.P.a); r.setAttribute('fill-opacity', '0.16');
    r.setAttribute('stroke', D.P.a); r.setAttribute('stroke-width', '1.5');
    layer.appendChild(r);
    return r;
  }

  G.SCENES.F13 = {
    title: 'Response-time analysis',
    defaults: { duration: 39.76, cues: { read: 13.76, three: 20.64, b: 26.8 } },
    svg: () =>
      '<g id="hl"></g>' +
      g(t(500, 60, 'will every deadline be met?', { a: 'middle', s: 22, c: 'd', it: 1 }), { id: 'q' }) +
      g(t(500, 60, EQ, { a: 'middle', s: 30, m: 1, w: 700 }), { id: 'eq' }) +
      g(t(370, 86, 'own work', { a: 'middle', s: 12, c: 'a' }), { id: 'lOwn' }) +
      g(t(590, 86, 'higher Jobs that land while you wait', { a: 'middle', s: 12, c: 'a' }), { id: 'lHigh' }) +
      g(t(500, 118, 'R is on both sides: start at C, repeat until it stops changing', { a: 'middle', s: 14, c: 'd' }), { id: 'read' }) +
      g(N.tbl(40, 180, [{ w: 70 }, { w: 80, a: 'middle' }, { w: 70, a: 'middle' }, { w: 70, a: 'middle' }, { w: 70, a: 'middle' }],
        [['Task', 'Priority', 'T', 'C', 'D'], ['pa|A', '7', '10', '1', '10'], ['pc|B', '5', '20', '3', '20'], ['pb|C', '2', '40', '5', '40']], { s: 15 }), { id: 'tbl' }) +
      g(t(40, 330, 'R_A = 1', { s: 16, c: 'pa', m: 1, w: 700 }), { id: 'ra' }) +
      g(T.axis(), { id: 'axis' }) +
      g(T.win(1, 0, 4), { id: 'win' }) +
      g(T.rel(0, 0) + T.rel(1, 0), { id: 'rel0' }) + g(T.rel(0, 10), { id: 'rel10' }) +
      g(T.job(0, 0, 1), { id: 'jA' }) + g(T.job(1, 1, 4), { id: 'jB' }) +
      g(T.dl(1, 20), { id: 'dl' }) +
      g(t(T.X(2), 242, '3 → 4 → 4', { a: 'middle', s: 14, c: 'a', w: 700 }), { id: 'it' }) +
      g(t(40, 360, 'R_B: 3 → 3 + 1 = 4 → 4', { s: 16, c: 'pc', m: 1, w: 700 }), { id: 'rb' }) +
      g(check(275, 355), { id: 'ck' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 39.76;

      // the question, then the equation in its place, term by term
      A.fadeUp(tl, $('#q'), 0.3, { y: 8 });
      A.fadeOut(tl, $('#q'), at('task\'s', 4.5, 5.28) - 0.6, 0.4);
      const eq = $('#eq text');
      typer(tl, eq, [[6, at('task\'s', 4.5, 5.28)], [9, at('own', 7, 7.84)], [12, at('plus', 8, 8.76)], [27, at('every', 9, 9.6)]], 0.35);
      sfx('type', at('task\'s', 4.5, 5.28), 0.3);
      A.fadeUp(tl, $('#lOwn'), at('own', 7, 7.84), { y: 6, d: 0.4 });
      A.fadeUp(tl, $('#lHigh'), at('land', 11, 11.6), { y: 6, d: 0.4 });

      // R is on both sides: both R's light up; then "start at its own work" lights C; repeat
      const hl = $('#hl');
      const hR = [hilite(hl, eq, 0, 1, [257, 275, 38, 30]), hilite(hl, eq, 16, 17, [545, 563, 38, 30])];
      const hC = hilite(hl, eq, 6, 7, [365, 383, 38, 30]);
      tl.set([...hR, hC], { opacity: 0 }, 0);
      tl.fromTo(hR, { opacity: 0, scale: 1.4, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: 0.35, ease: 'back.out(2)', stagger: 0.25, immediateRender: false }, at('r', cue.read - 0.2, cue.read));
      A.fadeUp(tl, $('#read'), cue.read + 0.2, { y: 8 });
      sfx('pop', cue.read, 0.3);
      tl.to(hR, { opacity: 0, duration: 0.4 }, at('start', 15.5, 16.08) - 0.1);
      tl.fromTo(hC, { opacity: 0 }, { opacity: 1, duration: 0.3, immediateRender: false }, at('own', 16.5, 16.8));
      tl.to(hC, { opacity: 0, duration: 0.4 }, at('stops', 18.5, 18.88));
      A.flash(tl, $('#read'), at('repeat', 17.5, 17.68), 1.04);

      // three Tasks: the table fills row by row; A has nothing above it, R_A = 1
      const rows = $$('#tbl .trow');
      A.fadeIn(tl, $('#tbl > line'), cue.three, 0.4);
      rows.forEach((r, k) => tl.from(r, { opacity: 0, x: -10, duration: 0.35, ease: 'power2.out' }, cue.three + k * 0.3 + (k ? 0.2 : 0)));
      sfx('flip', cue.three, 0.3);
      A.flash(tl, rows[1], at('a', 22, 22.16), 1.06);
      A.fadeUp(tl, $('#ra'), at('one', 25, 25.28) - 0.1, { y: 8 });
      sfx('pop', at('one', 25, 25.28), 0.3);

      // B: the Timeline, B's window opens at 3, A's Job lands in it, the window widens to 4, then stays
      A.flash(tl, rows[2], cue.b, 1.06);
      A.draw(tl, $$('#axis line'), cue.b, { d: 0.5, stagger: 0.02 });
      A.fadeIn(tl, $$('#axis text'), cue.b + 0.15, 0.4);
      const tStart = at('starts', 27, 27.2), t3 = at('three', 27.5, 27.76);
      A.rel(tl, $$('#rel0 .rel'), tStart, sfx);
      const win = $('#win rect'), wo = `${T.X(0)} 0`;
      tl.fromTo(win, { scaleX: 0, svgOrigin: wo }, { scaleX: 0.75, svgOrigin: wo, duration: 0.6, ease: 'power2.out' }, t3);
      const tA = at('a', 30, 30.4), t4 = at('four', 31.5, 32);
      A.jobs(tl, $('#jA .job'), tA - 0.2, { d: 0.5 });
      sfx('pop', tA + 0.1, 0.3);
      A.jobs(tl, $('#jB .job'), tA + 0.4, { d: t4 - tA });
      tl.to(win, { scaleX: 1, svgOrigin: wo, duration: 0.5, ease: 'power2.out' }, t4);
      // still just one A in four: A's next Release is at 10, outside the window
      const tStill = at('one', 34, 34.48);
      A.rel(tl, $('#rel10 .rel'), at('still', 33.5, 33.96), sfx);
      A.flash(tl, $('#rel10 .rel'), tStill + 0.2, 1.3);
      tl.to(win, { opacity: 0.4, duration: 0.3, yoyo: true, repeat: 1, ease: 'sine.inOut' }, at('four', 33, 33.12));

      // the iteration, term by term, in sync with the words
      const tFour2 = at('four', 36.5, 36.96);
      typer(tl, $('#it text'), [[1, t3], [5, t4], [9, tFour2]]);
      typer(tl, $('#rb text'), [[6, t3], [14, tA], [18, t4], [22, tFour2]]);

      // well inside its deadline of twenty: ✓ and the deadline marker
      A.pass(tl, $('#ck'), at('well', 37.5, 37.68), sfx);
      tl.from($('#dl'), { y: -20, opacity: 0, duration: 0.4, ease: 'bounce.out' }, at('deadline', 38, 38.48));
      A.pulse(tl, win, at('well', 37.5, 37.68) + 0.4, dur - 38.1, { to: 0.5 });
    },
  };
})(window);
