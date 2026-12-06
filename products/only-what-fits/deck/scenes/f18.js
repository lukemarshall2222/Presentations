/* F18 · Tree to list */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.OWF, { t, term, dtree, arr } = D;
  // the small tree (text at 11, the smallest allowed) and where dtree puts each node
  const S = 11, RH = 40, GAP = 120, X0 = 500, Y0 = 178;
  const TREE = O.heroTree({ 1: 1, 2: 2, 3: 3, 4: 4, 5: 5 }), L = O.HERO_LIST;
  const w = j => term.w(j, S), span = w(L[0][1]) + GAP + w(L[1][1]);
  const NODE = [[X0 - span / 2 + w(L[0][1]) / 2, Y0 - 3 * RH], [X0 + span / 2 - w(L[1][1]) / 2, Y0 - 3 * RH], [X0, Y0 - 2 * RH], [X0, Y0 - RH], [X0, Y0]];
  const NUMX = [NODE[0][0] - (w(L[0][1]) + 12) / 2 - 8, NODE[1][0] - (w(L[1][1]) + 12) / 2 - 8, ...[2, 3, 4].map(() => X0 - (span + 12) / 2 - 8)];
  const rowY = i => 255 + i * 42;
  const GR = [['i', 300, 478], ['ii', 300, 530], ['iii', 410, 504], ['iv', 510, 504], ['v', 610, 504]];

  G.SCENES.F18 = {
    title: 'Tree to list',
    defaults: { duration: 19.84, cues: { list: 3.92, swap: 12, order: 16.04 } },
    svg: () =>
      `<g id="tree">${dtree(X0, Y0, TREE, { s: S, rh: RH, gap: GAP })}</g>` +
      `<g id="ar" class="arrow">${arr(500, 196, 500, 222, 'd')}</g>` +
      L.map(([n, j, why], i) => `<g id="row${i}"><g class="n">${t(150, rowY(i), n, { s: 14, c: 'd', a: 'end', m: 1 })}</g>` +
        `<g class="j">${term(165, rowY(i), j, { s: 16, wires: false })}</g>` +
        `<g class="w">${t(960, rowY(i), why, { s: 14, c: why.startsWith('(var)') ? 'd' : why.startsWith('(appl)') ? 'a' : 'b', a: 'end', w: 600 })}</g></g>`).join('') +
      `<g id="sw"><path d="M106 250 C84 258 84 290 106 297" fill="none" stroke="#ffbf5e" stroke-width="2"/><polygon points="106,250 96,247 99,256" fill="#ffbf5e"/><polygon points="106,297 96,300 99,291" fill="#ffbf5e"/></g>` +
      `<g id="swt">${t(560, 278, '(i) and (ii) may swap places', { s: 14, c: 'a' })}</g>` +
      `<g id="gr">` + GR.map(([l, x, y], k) => `<g class="nd" id="n${k}"><circle cx="${x}" cy="${y}" r="17" fill="#16181d" stroke="#8b919c" stroke-width="1.8"/>${t(x, y + 5, l, { a: 'middle', s: 13, m: 1, c: 'i' })}</g>`).join('') +
        `<g class="arrow" id="e0">${arr(318, 483, 392, 500, 'd')}</g><g class="arrow" id="e1">${arr(318, 526, 392, 509, 'd')}</g>` +
        `<g class="arrow" id="e2">${arr(428, 504, 492, 504, 'd')}</g><g class="arrow" id="e3">${arr(528, 504, 592, 504, 'd')}</g></g>` +
      `<g id="gt1">${t(650, 498, 'a strict partial order:', { s: 15, c: 'i', w: 700 })}</g>` +
      `<g id="gt2">${t(650, 520, 'each line comes after the lines it uses', { s: 14, c: 'd' })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 19.84;
      const node = k => $(`#tree .sf[data-f="${k}"]`);
      // the tree grows from the leaves down
      [1, 2, 3, 4, 5].forEach((k, i) => {
        const n = node(k), bar = n.querySelector('line');
        if (bar) tl.from(bar, { drawSVG: '50% 50%', duration: 0.3 }, 0.15 + i * 0.2);
        tl.from([...n.querySelectorAll('.glyphs, text:not(.gl)')], { opacity: 0, y: -6, duration: 0.35 }, 0.2 + i * 0.2);
      });
      // "it spreads out fast": the tree stretches sideways and back
      tl.to($('#tree'), { scaleX: 1.12, svgOrigin: '500 120', duration: 0.45, yoyo: true, repeat: 1, ease: 'sine.inOut' }, at('spreads', 1.5, 2.16));

      // step 1: the tree straightens: every judgement slides from its node to its numbered line
      const cl = cue.list;
      A.arrow(tl, $('#ar'), cl, 0.35);
      sfx('whoosh', cl + 0.1, 0.4);
      L.forEach(([n, j], i) => {
        const y = rowY(i), t0 = cl + 0.15 + i * 0.32;
        const srcL = NODE[i][0] - w(j) / 2;
        tl.from($(`#row${i} .j`), { x: srcL - 165, y: NODE[i][1] - y, scale: S / 16, svgOrigin: `165 ${y}`, duration: 0.95, ease: 'power2.inOut' }, t0);
        tl.from($(`#row${i} .n`), { x: NUMX[i] - 150, y: NODE[i][1] - y, scale: 12 / 14, svgOrigin: `150 ${y}`, duration: 0.95, ease: 'power2.inOut' }, t0);
        tl.to(node(i + 1), { opacity: 0.45, duration: 0.4 }, t0);
      });
      // margin notes: which rule, from which lines
      const nt = at('note', cl, 8.64);
      L.forEach((_, i) => A.fadeUp(tl, $(`#row${i} .w`), nt - 0.2 + i * 0.2, { y: 8 }));
      sfx('pop', nt, 0.3);
      tl.to($$('#row2 .w text, #row3 .w text, #row4 .w text'), { scale: 1.12, transformOrigin: '100% 50%', duration: 0.25, yoyo: true, repeat: 1, stagger: 0.18 }, at('lines.', nt, 10.96) - 0.3);

      // step 2: (i) and (ii) may swap
      const cs = cue.swap;
      A.draw(tl, $('#sw path'), cs, { d: 0.5 });
      tl.from($$('#sw polygon'), { opacity: 0, scale: 0, transformOrigin: '50% 50%', duration: 0.25, ease: 'back.out(3)' }, cs + 0.4);
      A.fadeUp(tl, $('#swt'), cs + 0.3);
      const sw = at('swap.', cs, 15.12) - 0.9;
      tl.to($('#row0'), { y: 42, duration: 0.6, ease: 'power2.inOut' }, sw);
      tl.to($('#row1'), { y: -42, duration: 0.6, ease: 'power2.inOut' }, sw);
      tl.to($('#sw'), { rotation: 180, svgOrigin: '93 273.5', duration: 0.6, ease: 'power2.inOut' }, sw);
      sfx('flip', sw, 0.4);
      tl.to([$('#row0'), $('#row1')], { y: 0, duration: 0.6, ease: 'power2.inOut' }, sw + 1.15);
      // line (i) swings out to the right as it passes, so the two lines never sit on each other
      [sw, sw + 1.15].forEach(tt => {
        tl.to([$('#row0 .j'), $('#row0 .n')], { x: 330, duration: 0.3, ease: 'power2.out', yoyo: true, repeat: 1 }, tt);
        tl.to($('#swt'), { opacity: 0.12, duration: 0.15, yoyo: true, repeat: 1, repeatDelay: 0.3 }, tt);
      });
      tl.to($('#sw'), { rotation: 360, svgOrigin: '93 273.5', duration: 0.55, ease: 'power2.inOut' }, sw + 1.15);

      // step 3: the only constraint, as a little order graph
      const co = cue.order;
      [0, 1].forEach(k => A.pop(tl, $(`#n${k}`), co + k * 0.15));
      A.arrow(tl, $('#e0'), co + 0.35, 0.3); A.arrow(tl, $('#e1'), co + 0.35, 0.3);
      A.pop(tl, $('#n2'), co + 0.65);
      A.arrow(tl, $('#e2'), co + 0.85, 0.25);
      A.pop(tl, $('#n3'), co + 1.05);
      A.arrow(tl, $('#e3'), co + 1.25, 0.25);
      A.pop(tl, $('#n4'), co + 1.45);
      sfx('pop', co, 0.35);
      A.fadeUp(tl, $('#gt1'), co + 0.5);
      A.fadeUp(tl, $('#gt2'), at('comes', co, 17.84) - 0.2);
      tl.to($$('#gr line'), { stroke: '#ffbf5e', duration: 0.3, yoyo: true, repeat: 1, stagger: 0.12 }, at('uses.', co, 19.12) - 0.5);

      // gentle life
      A.pulse(tl, $$('#tree .sf'), 6.0, 10, { to: 0.3 });
      A.bob(tl, $('#gr'), 18.0, 1.4, 2);
      tl.to({}, { duration: 0.01 }, dur + 1.2);
    },
  };
})(window);
