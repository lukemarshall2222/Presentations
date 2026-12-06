/* F42 · Protocols that cannot deadlock (S9.3)
   Three lifelines and their messages draw in order; then the Protocol_Checker explores the reachable
   configurations node by node, each turning green: none deadlocked. Then the card. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.CT;
  const { t, line, ecard, life, msg, g, P } = D;
  const NODES = [[560, 90], [660, 70], [660, 130], [760, 100], [860, 70], [860, 140], [760, 190], [900, 210]];
  const EDGES = [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [3, 5], [5, 6], [6, 7], [4, 7]];
  // breadth-first: which node is reached at which step, and the edges that reach it
  const ORDER = [[0, []], [1, [0]], [2, [1]], [3, [2, 3]], [4, [4]], [5, [5]], [6, [6]], [7, [7, 8]]];
  G.SCENES.F42 = {
    title: 'Protocols that cannot deadlock',
    defaults: { duration: 20.16, cues: { chk: 6, card: 14.92 } },
    svg: () =>
      g(life(100, 70, 220, 'alpha'), { id: 'lA' }) + g(life(230, 70, 220, 'beta'), { id: 'lB' }) + g(life(360, 70, 220, 'gamma'), { id: 'lG' }) +
      g(msg(100, 230, 130, 'Req'), { id: 'm0' }) + g(msg(230, 360, 170, 'Fwd'), { id: 'm1' }) +
      g(msg(360, 230, 210, 'Ack'), { id: 'm2' }) + g(msg(230, 100, 250, 'Rep'), { id: 'm3' }) +
      g(EDGES.map(([a, b], k) => g(line(NODES[a][0], NODES[a][1], NODES[b][0], NODES[b][1], 'd', { sw: 1.5 }), { id: 'e' + k })).join(''), { id: 'edges' }) +
      g(NODES.map(([x, y], k) => g(`<circle cx="${x}" cy="${y}" r="12" fill="#1b1f27" stroke="${P.d}" stroke-width="2"/>` +
        g(`<circle cx="${x}" cy="${y}" r="12" fill="${P.g}" fill-opacity=".3" stroke="${P.g}" stroke-width="2"/>`, { cls: 'ok' }), { id: 'n' + k })).join(''), { id: 'nodes' }) +
      `<circle id="scan" cx="560" cy="90" r="18" fill="none" stroke="${P.l}" stroke-width="2" opacity="0"/>` +
      g(t(730, 260, 'every reachable configuration: none deadlocked', { a: 'middle', s: 14, c: 'g', w: 700 }), { id: 'none' }) +
      g(ecard(40, 320, 920, 'A multiparty Protocol the checker accepts has no reachable deadlocked configuration;\nprojection and the role operations are the specification\'s.', 'XVL', { s: 14 }), { id: 'card' }) +
      g(N.path('rsk-protocol · Proto/*.lean (the lexer: Verus only)', 40, 410), { id: 'cpath' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 20.16;

      // three lifelines
      ['#lA', '#lB', '#lG'].forEach((id, k) => {
        const el = $(id);
        A.pop(tl, el.querySelector('rect'), 0.1 + k * 0.2, { from: 0.5, d: 0.4 });
        A.fadeIn(tl, el.querySelector('text'), 0.2 + k * 0.2, 0.3);
        // a dashed lifeline: grow it downwards (DrawSVG would replace its dash pattern)
        tl.from(el.querySelector('line'), { scaleY: 0, svgOrigin: `${[100, 230, 360][k]} 100`, duration: 0.6, ease: 'power1.out' }, 0.4 + k * 0.2);
      });
      sfx('pop', 0.1, 0.25);
      // the messages, in order: who sends what to whom, in what order
      const tm = [at('protocols', 1.5, 1.92), at('sends', 3, 3.28), at('whom', 3.9, 4.08), at('order', 5, 5.12)];
      tm.forEach((s, k) => {
        A.arrow(tl, $('#m' + k + ' g'), s, 0.4);
        A.fadeIn(tl, $('#m' + k + ' > text'), s + 0.15, 0.3);
        sfx('tick', s, 0.25);
      });

      // {chk}: the checker runs; it explores every reachable configuration
      const scan = $('#scan');
      A.pop(tl, $('#n0'), cue.chk, { from: 0.3, d: 0.4 });
      tl.fromTo(scan, { opacity: 0, scale: 1.6, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: 0.35, immediateRender: false }, cue.chk);
      sfx('pop', cue.chk, 0.3);
      A.glow(tl, $('#n0'), cue.chk + 0.5, { from: 0.5, d: 0.25, repeat: 4 });
      const t0 = at('explores', 8.5, 8.96), tEnd = at('none', 13, 13.44) - 0.5, step = (tEnd - t0) / (ORDER.length - 1);
      ORDER.forEach(([k, es], i) => {
        const s = i === 0 ? t0 : t0 + i * step;
        es.forEach(e => A.draw(tl, $('#e' + e + ' line'), s - 0.35, { d: 0.35 }));
        if (i > 0) { A.pop(tl, $('#n' + k), s, { from: 0.3, d: 0.35 }); if (i % 2) sfx('tick', s, 0.25); }
        tl.from($('#n' + k + ' .ok'), { opacity: 0, duration: 0.3 }, s + 0.3);
        const [x, y] = NODES[k];
        tl.to(scan, { attr: { cx: x, cy: y }, duration: Math.min(0.3, step * 0.6), ease: 'power2.inOut' }, s - 0.3);
      });
      tl.to(scan, { opacity: 0, duration: 0.3 }, tEnd + 0.4);
      const tNone = at('none', 13, 13.44);
      A.fadeUp(tl, $('#none'), tNone, { y: 8 });
      A.glow(tl, $$('#nodes .ok'), tNone + 0.2, { from: 0.35, d: 0.25, repeat: 2 });
      sfx('ding', tNone + 0.2, 0.35);

      // {card}: the badges on their words
      A.fadeUp(tl, $('#card'), cue.card, { y: 12 });
      sfx('flip', cue.card, 0.3);
      const b = $$('#card .bdg');
      A.pop(tl, b[0], at('checker', cue.card, 15.04) + 0.2, { d: 0.35 });
      A.pop(tl, b[1], at('verus', 16, 16.64), { d: 0.35 });
      A.pop(tl, b[2], at('lean', 19, 19.44), { d: 0.35 });
      A.fadeIn(tl, $('#cpath'), at('compiled', 18, 18.24), 0.5);
      // idle: the explored graph breathes
      A.pulse(tl, $$('#nodes .ok'), tNone + 1.2, dur - tNone - 1.4, { to: 0.6 });
    },
  };
})(window);
