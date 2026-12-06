/* F20 · Trees vs flags */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, flags } = D;
  const RC = { '(sort)': 'q', '(var)': 'd', '(weak)': 's' };
  // every item gets its own step tag (11, 12, …) so the lines can build one by one
  const RAW = [{ line: '∗ : □', n: '(1)', why: '(sort)' }, { flag: 'α : ∗' }, { line: 'α : ∗', n: '(2)', why: '(var) on (1)' },
    { flag: 'x : α' }, { line: 'x : α', n: '(3)', why: '(var) on (2)' }, { line: 'α : ∗', n: '(4)', why: '(weak) on (2), (2)' }, { close: 1 },
    { line: '∗ : □', n: '(5)', why: '(weak) on (1), (1)' }, { flag: 'β : ∗' }, { line: 'α : ∗', n: '(6)', why: '(weak) on (2), (5)' }, { line: 'β : ∗', n: '(7)', why: '(var) on (5)' }];
  let k = 11;
  const L = RAW.map(it => it.close ? it : { ...it, f: k++, whyc: it.why ? RC[it.why.split(' ')[0]] : undefined });
  const N = k - 11;
  // thin slate arrows from the lines that use (2) back to it: (3), (4) twice, (6)
  const USES = [[225, 139, 44], [262, 143.5, 36], [270, 148, 28], [385, 152.5, 20]];
  const back = ([y1, y2, bx]) => `<g class="ar"><path d="M68 ${y1} C${bx} ${y1} ${bx} ${y2} 56 ${y2}" fill="none" stroke="${D.col('s')}" stroke-width="1.6" stroke-linecap="round"/>` +
    `<polygon points="63,${y2} 56,${y2 - 3.5} 56,${y2 + 3.5}" fill="${D.col('s')}"/></g>`;
  const glow = (id, y, w) => `<rect id="${id}" x="66" y="${y - 18}" width="${w}" height="25" rx="6" fill="${D.col('g')}" fill-opacity=".14" stroke="${D.col('g')}" stroke-width="1.5"/>`;
  const tick = (x, c) => `<line class="tk" x1="${x}" y1="199" x2="${x}" y2="211" stroke="${D.col(c)}" stroke-width="2.5" stroke-linecap="round"/>`;

  G.SCENES.F20 = {
    title: 'Trees vs flags',
    defaults: { duration: 17.6, cues: { count: 7.68 } },
    svg: () =>
      glow('h1', 70, 120) + glow('h2', 150, 150) +
      `<g id="fl">${flags(110, 70, L, { s: 18, lh: 40, whyX: 560 })}</g>` +
      `<g id="arws">${USES.map(back).join('')}</g>` +
      `<g id="b1">${box(640, 120, 310, 100, 'k', { fo: 0.04 })}${t(660, 150, 'line (1)', { s: 15, c: 'd', w: 700 })}</g>` +
      `<g id="tr">${t(660, 190, 'trees: 7 times', { s: 18, c: 'r' })}${[0, 1, 2, 3, 4, 5, 6].map(i => tick(663 + i * 10, 'r')).join('')}</g>` +
      `<g id="fo">${t(810, 190, 'flags: once', { s: 18, c: 'g' })}${tick(813, 'g')}</g>` +
      `<g id="b2">${box(640, 250, 310, 100, 'k', { fo: 0.04 })}${t(660, 280, 'line (2)', { s: 15, c: 'd', w: 700 })}</g>` +
      `<g id="b2t">${t(660, 320, 'written once, used 4 times', { s: 18, c: 'g' })}</g>` +
      `<g id="rep">${t(795, 420, 'trees repeat themselves', { a: 'middle', s: 16, c: 'd' })}</g>` +
      `<g id="dont">${t(795, 448, "flags don't", { a: 'middle', s: 16, c: 'g', w: 700 })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 17.6;
      const it = f => [...$$(`#fl .sf[data-f="${f}"]`)];
      // the lines arrive in order: flags rise and run their poles down, judgements slide in
      const T0 = 0.15, per = 0.29, whys = [];
      L.filter(x => !x.close).forEach((x, i) => {
        const w = T0 + i * per, [el, pole] = it(x.f);
        if (x.flag) {
          tl.from(el, { y: 30, opacity: 0, duration: 0.45, ease: 'back.out(1.6)' }, w);
          // the pole runs down to the end of the flag's scope
          const scope = x.flag === 'α : ∗' ? 8 : 2;
          tl.from(pole.querySelector('line'), { drawSVG: 0, duration: scope * per, ease: 'none' }, w + 0.25);
        } else {
          const kids = [...el.children], why = kids.pop();
          tl.from(kids, { x: -16, opacity: 0, duration: 0.4, ease: 'power2.out' }, w);
          whys.push(why);
        }
      });
      sfx('patter', T0, 0.4);
      // the citations (rule names in their colours) come in as the lines "point back"
      const wr = at('written', 3, 4.16) - 0.6;
      whys.forEach((el, i) => tl.from(el, { opacity: 0, x: 14, duration: 0.35, ease: 'power2.out' }, wr + i * 0.42));
      sfx('tick', wr, 0.3); sfx('tick', wr + 1.7, 0.25);
      const pb = at('point', 5, 6.24);
      tl.to(whys, { scale: 1.08, transformOrigin: '100% 50%', duration: 0.2, yoyo: true, repeat: 1, stagger: 0.06 }, pb);

      // line (1): once in flags, seven times in trees
      const c = cue.count, first = at('first', c, 7.88);
      A.fadeUp(tl, $('#b1'), c, { y: 10, d: 0.45 });
      tl.from($('#h1'), { opacity: 0, scaleX: 0.3, transformOrigin: '0% 50%', duration: 0.4, ease: 'power2.out' }, first);
      sfx('blip', first, 0.35);
      const once = at('once', c, 8.8);
      A.pop(tl, $('#fo text'), once - 0.1, { from: 0.6 });
      tl.from($('#fo .tk'), { scaleY: 0, transformOrigin: '50% 100%', duration: 0.25 }, once + 0.2);
      sfx('pop', once, 0.35);
      const sev = at('seven', c, 9.68);
      A.pop(tl, $('#tr text'), sev - 0.1, { from: 0.6 });
      tl.from($$('#tr .tk'), { scaleY: 0, transformOrigin: '50% 100%', duration: 0.18, stagger: 0.07 }, sev + 0.2);
      sfx('patter', sev + 0.2, 0.35);

      // line (2): written once, used four times
      const l2 = at('line', c + 2.5, 11.0);
      tl.to($('#h1'), { opacity: 0, duration: 0.4 }, l2);
      A.fadeUp(tl, $('#b2'), l2, { y: 10, d: 0.45 });
      tl.from($('#h2'), { opacity: 0, scaleX: 0.3, transformOrigin: '0% 50%', duration: 0.4, ease: 'power2.out' }, l2 + 0.15);
      sfx('blip', l2 + 0.15, 0.35);
      A.fadeUp(tl, $('#b2t'), at('written', l2, 11.92), { y: 8, d: 0.4 });
      const used = at('used', l2, 12.96) - 0.1;
      $$('#arws .ar').forEach((g, i) => {
        tl.from(g.querySelector('path'), { drawSVG: '100% 100%', duration: 0.4, ease: 'power1.inOut' }, used + i * 0.18);
        tl.from(g.querySelector('polygon'), { opacity: 0, scale: 0, transformOrigin: '50% 50%', duration: 0.2, ease: 'back.out(3)' }, used + i * 0.18 + 0.35);
      });
      sfx('flip', used, 0.3); sfx('flip', used + 0.54, 0.3);

      // the moral
      const tr = at('Trees', 14, 14.64);
      A.fadeUp(tl, $('#rep'), tr - 0.1, { y: 8, d: 0.45 });
      tl.to($('#tr'), { x: 3, duration: 0.06, yoyo: true, repeat: 5 }, tr + 0.5).set($('#tr'), { x: 0 }, tr + 0.86);
      const fd = at('Flags', tr, 16.48);
      A.pop(tl, $('#dont'), fd - 0.1, { from: 0.7 });
      sfx('chime', fd, 0.35);

      // idle: the glows breathe, the arrows pulse, the tally cards drift
      A.pulse(tl, $('#h2'), l2 + 0.8, dur - l2 - 1, { to: 0.45 });
      A.pulse(tl, $('#arws'), used + 1.4, dur - used - 1.5, { to: 0.5 });
      A.bob(tl, [$('#b1'), $('#tr'), $('#fo')], c + 0.6, dur - c - 0.8, 2);
    },
  };
})(window);
