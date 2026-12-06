/* F22 · Lowering: one logical language (Verus) */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, line, rail, arrG } = D;
  const DY = 50;
  const SRC = ['while i < n', 'a|  invariant …', '{ i += 1; s += i; }'];
  const NODES = [[340, 100, 'while'], [300, 166, 'inv'], [382, 166, 'body'], [344, 228, '+='], [420, 228, '+=']].map(([x, y, l]) => [x, y + DY, l]);
  const EDGES = [[0, 1], [0, 2], [2, 3], [2, 4]];
  const AIR = ['v|havoc i, s', 'a|assume inv(i, s)', 'assume i < n', 'i′ = i + 1', 's′ = s + i′', 'a|assert inv(i′, s′)'];
  const SMT = ['(declare-const n Int)', '(declare-const i Int)', 'a|(assert (<= 0 n 92681))', '(assert (not (=> … …)))', '(check-sat)'];
  const AX = 478, AY = 80 + DY, AFS = 13, SX = 706, SY = 80 + DY, SFS = 12;

  const railHL = (stages, y = 22) => {
    const n = stages.length, gap = 8, w = (960 - (n - 1) * gap) / n;
    return stages.map((s, i) => {
      const x = 20 + i * (w + gap), fs = Math.min(12.5, (w - 10) / (s.length * 0.58));
      return `<g class="rhl" id="hl${i}" opacity="0"><rect x="${x}" y="${y - 13}" width="${w}" height="26" rx="13" fill="#ffbf5e"/>` +
        t(x + w / 2, y + fs * 0.36, s, { a: 'middle', s: Math.round(fs * 10) / 10, c: '#16181d', w: 700 }) + '</g>';
    }).join('');
  };
  const codeT = (id, x, y, lines, fs, title) => {
    const L = lines.map(l => { const m = /^([a-z]{1,2})\|/.exec(l); return m ? { c: m[1], s: l.slice(m[0].length) } : { c: 'b', s: l }; });
    const w = Math.max(...L.map(l => l.s.length)) * fs * 0.6 + 32, h = L.length * fs * 1.45 + 22;
    return `<g id="${id}">` + (title ? `<g class="ttl">${t(x + 2, y - 9, title, { s: 13, c: 'd', w: 700 })}</g>` : '') +
      `<rect class="bg" x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#1b1f27" stroke="#343a46" stroke-width="1.5"/>` +
      L.map((l, i) => `<g class="ln">${t(x + 16, y + 11 + fs + i * fs * 1.45, l.s, { s: fs, c: l.c, m: 1 })}</g>`).join('') + '</g>';
  };
  const ly = (y, fs, i) => y + 11 + fs + i * fs * 1.45;

  G.SCENES.F22 = {
    title: 'Lowering: one logical language',
    defaults: { duration: 32, cues: { rustc: 0, vir: 2.6, air: 8.4, smt: 13.8, caption: 19, ints: 23.1, loop: 29.1 } },
    svg: () =>
      `<g id="rail">${rail(G.RAIL[5])}${railHL(G.RAIL[5])}</g>` +
      codeT('src', 30, 90 + DY, SRC, 13) +
      `<g id="ok">${t(30, 244, 'types ✓ borrows ✓', { s: 13, c: 'g', w: 700 })}</g>` +
      `<g id="srcFly" opacity="0">${box(30, 90 + DY, 180, 78, 'b', { fo: 0.25 })}</g>` +
      arrG('a0', 228, 130 + DY, 262, 130 + DY) +
      EDGES.map(([a, b], i) => `<g class="edge">${line(NODES[a][0], NODES[a][1], NODES[b][0], NODES[b][1], 'b')}</g>`).join('') +
      NODES.map(([x, y, l], i) => `<g class="node" id="nd${i}">${box(x - 30, y - 14, 60, 28, 'b', { fo: 1, fill: '#1d2533', l, ls: 12, lm: 1, rx: 14 })}</g>`).join('') +
      NODES.map(([x, y], i) => `<rect class="nfly" x="${x - 30}" y="${y - 14}" width="60" height="28" rx="14" fill="#6aa9ff" fill-opacity=".3" stroke="#6aa9ff" stroke-width="2" opacity="0"/>`).join('') +
      `<g id="virL">${t(356, 276 + DY, 'VIR', { a: 'middle', s: 15, w: 700, c: 'd' })}</g>` +
      arrG('a1', 442, 160 + DY, 470, 160 + DY) +
      codeT('air', AX, AY, AIR, AFS, 'AIR') +
      AIR.map((l, i) => `<rect class="afly" x="${AX + 10}" y="${ly(AY, AFS, i) - 13}" width="150" height="17" rx="4" fill="#5fd3e0" opacity="0"/>`).join('') +
      arrG('a2', 670, 160 + DY, 700, 160 + DY) +
      codeT('smt', SX, SY, SMT, SFS, 'SMT-LIB') +
      `<g id="cap">${t(30, 420, 'Program and specs now share one logical language.', { s: 23, w: 700 })}</g>` +
      `<g id="ints">${t(30, 452, 'Integers are mathematical (int, nat); u32 arithmetic carries explicit range facts.', { s: 16, c: 'd' })}</g>` +
      `<rect id="loopHl" x="308" y="${86 + DY}" width="64" height="28" rx="14" fill="none" stroke="#ffbf5e" stroke-width="3" opacity="0"/>` +
      `<g id="loopT">${t(340, 70 + DY, 'still a loop in here', { a: 'middle', s: 13, c: 'a', w: 700 })}</g>` +
      `<g id="note">${t(40, 538, 'VIR, AIR and SMT-LIB are simplified sketches, not tool output', { s: 11, c: 'd' })}</g>`,

    build(tl, { $, $$, cue, sfx }) {
      A.fadeIn(tl, $('#rail'), 0, 0.5);
      const steps = [[1, 0.2], [2, cue.vir], [4, cue.air], [5, cue.smt]];
      steps.forEach(([i, at], k) => {
        tl.to($(`#hl${i}`), { opacity: 1, duration: 0.3 }, at);
        if (k + 1 < steps.length) tl.to($(`#hl${i}`), { opacity: 0, duration: 0.3 }, steps[k + 1][1]);
      });

      // source code, already checked by rustc
      tl.from($('#src .bg'), { opacity: 0, duration: 0.4 }, 0.2);
      $$('#src .ln text').forEach((x, i) => A.type(tl, x, 0.4 + i * 0.3, { cps: 60 }));
      A.pop(tl, $('#ok'), 1.6, { ease: 'back.out(3)' });
      sfx('ding', 1.6, 0.4);

      // VIR: the code collapses into a tree
      const v = cue.vir;
      A.arrow(tl, $('#a0'), v - 0.2, 0.3);
      tl.set($('#srcFly'), { opacity: 1 }, v);
      tl.to($('#srcFly'), { x: 280, y: -40, scale: 0.33, transformOrigin: '50% 50%', opacity: 0, duration: 0.7, ease: 'power2.in' }, v);
      $$('.node').forEach((n, i) => tl.from(n, { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.45, ease: 'back.out(2.4)' }, v + 0.6 + i * 0.18));
      $$('.edge line').forEach((e, i) => A.draw(tl, e, v + 0.8 + i * 0.18, { d: 0.35 }));
      A.fadeUp(tl, $('#virL'), v + 1.6);
      sfx('whoosh', v, 0.5);
      sfx('pop', v + 0.6, 0.5); sfx('pop', v + 1.0, 0.4);
      A.bob(tl, $$('.node'), v + 2, 5, 2);

      // AIR: the tree flattens into straight-line havoc / assume / assert
      const a = cue.air;
      A.arrow(tl, $('#a1'), a - 0.2, 0.3);
      tl.from($('#air .bg'), { opacity: 0, scaleY: 0.2, svgOrigin: `${AX} ${AY}`, duration: 0.4 }, a);
      A.fadeIn(tl, $('#air .ttl'), a, 0.4);
      $$('.nfly').forEach((f, i) => {
        tl.set(f, { opacity: 1 }, a + 0.2);
        tl.to(f, { x: AX + 16 - (NODES[i][0] - 30), y: ly(AY, AFS, i) - 13 - (NODES[i][1] - 14), attr: { width: 140, height: 18 }, opacity: 0, duration: 0.8, ease: 'power2.inOut' }, a + 0.2 + i * 0.07);
      });
      $$('#air .ln text').forEach((x, i) => A.type(tl, x, a + 0.8 + i * 0.32, { cps: 50 }));
      sfx('whoosh', a + 0.2, 0.55);
      sfx('type', a + 0.8, 0.45);

      // SMT-LIB: each AIR line prints as an s-expression
      const s = cue.smt;
      A.arrow(tl, $('#a2'), s - 0.2, 0.3);
      tl.from($('#smt .bg'), { opacity: 0, scaleY: 0.2, svgOrigin: `${SX} ${SY}`, duration: 0.4 }, s);
      A.fadeIn(tl, $('#smt .ttl'), s, 0.4);
      $$('.afly').slice(0, 5).forEach((f, i) => {
        tl.set(f, { opacity: 0.35 }, s + 0.2 + i * 0.12);
        tl.to(f, { x: SX - AX, y: ly(SY, SFS, i) - ly(AY, AFS, i), opacity: 0, duration: 0.6, ease: 'power2.inOut' }, s + 0.2 + i * 0.12);
      });
      $$('#smt .ln text').forEach((x, i) => A.type(tl, x, s + 0.6 + i * 0.32, { cps: 55 }));
      sfx('whoosh', s + 0.2, 0.45);
      sfx('type', s + 0.6, 0.4);

      // one logical language
      tl.from($('#cap'), { y: 18, opacity: 0, duration: 0.6, ease: 'power2.out' }, cue.caption);
      tl.to([$('#src'), $('#air'), $('#smt')], { y: -6, duration: 0.3, yoyo: true, repeat: 1, stagger: 0.15 }, cue.caption + 0.3);
      sfx('shimmer', cue.caption + 0.3, 0.55);
      A.fadeUp(tl, $('#ints'), cue.ints);

      // but there is still a loop in the middle of it
      const l = cue.loop;
      tl.to($('#loopHl'), { opacity: 1, duration: 0.3 }, l + 0.2);
      tl.to($('#loopHl'), { attr: { 'stroke-width': 5 }, duration: 0.35, yoyo: true, repeat: 3 }, l + 0.5);
      A.fadeUp(tl, $('#loopT'), l + 0.4);
      sfx('pop', l + 0.2, 0.5);
    },
  };
})(window);
