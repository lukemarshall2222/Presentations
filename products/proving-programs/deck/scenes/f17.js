/* F17 · A new front door, and free properties (Kani) */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, pill, rail, arrG } = D;
  const PROPS = ['arithmetic overflow', 'index out of bounds', 'unwrap() on None', 'UB in unsafe', 'explicit panic!'];
  const REPLAY = ['unwind', 'SSA', 'bit-blast', 'SAT', 'trace'];
  const BB = [[425, 92, 'bb0'], [505, 136, 'bb1'], [425, 180, 'bb2']];

  // amber overlay for one rail stage, so the highlight can move along the rail
  const railHL = (stages, y = 22) => {
    const n = stages.length, gap = 8, w = (960 - (n - 1) * gap) / n;
    return stages.map((s, i) => {
      const x = 20 + i * (w + gap), fs = Math.min(12.5, (w - 10) / (s.length * 0.58));
      return `<g class="rhl" id="hl${i}" opacity="0"><rect x="${x}" y="${y - 13}" width="${w}" height="26" rx="13" fill="#ffbf5e"/>` +
        t(x + w / 2, y + fs * 0.36, s, { a: 'middle', s: Math.round(fs * 10) / 10, c: '#16181d', w: 700 }) + '</g>';
    }).join('');
  };

  G.SCENES.F17 = {
    title: 'A new front door, and free properties',
    defaults: { duration: 36, cues: { rust: 0, rustc: 3, mir: 5.8, goto: 9.8, cbmc: 12.4, free: 23, p1: 25.5, p2: 27.2, p3: 28.6, p4: 30.2, panic: 32.7 } },
    svg: () => {
      let x = 40, pills = '';
      PROPS.forEach((p, i) => { pills += `<g class="pp" id="pp${i}">${pill(x, 318, p, i === 4 ? 'r' : 'a', { s: 14 })}</g>`; x += D.pill.width(p, 14) + 12; });
      return `<g id="rail">${rail(G.RAIL[4])}${railHL(G.RAIL[4])}</g>` +
        `<g id="rustBox">${box(40, 122, 120, 56, 'b', { l: 'Rust' })}</g>` + arrG('a1', 160, 150, 205, 150) +
        `<g id="rustc">${box(210, 110, 160, 80, 'k', { l: 'rustc' })}</g>` +
        `<g id="ok">${t(290, 178, 'types ✓ borrows ✓', { a: 'middle', s: 12, c: 'g', w: 700 })}</g>` +
        `<g id="tok">${box(76, 139, 48, 22, 'b', { l: 'fn', ls: 12, lm: 1, fo: 0.5, rx: 6 })}</g>` +
        arrG('a2', 370, 150, 418, 150) +
        BB.map(([bx, by, l], i) => `<g class="bb" id="bb${i}">${box(bx, by, 66, 30, 'b', { l, ls: 13, lm: 1 })}</g>`).join('') +
        `<g id="bbE">${D.arr(491, 112, 505, 140, 'b', { sw: 1.8, h: 8 })}${D.arr(505, 160, 491, 184, 'b', { sw: 1.8, h: 8 })}${D.arr(458, 122, 458, 178, 'b', { sw: 1.8, h: 8 })}</g>` +
        `<g id="mirL">${t(498, 236, 'MIR', { a: 'middle', s: 15, c: 'd', w: 700 })}</g>` +
        arrG('a3', 580, 150, 640, 150) + `<g id="kc">${t(612, 198, 'kani-compiler', { a: 'middle', s: 12, c: 'd' })}</g>` +
        `<g id="goto">${box(645, 122, 100, 56, 'b', { l: 'GOTO' })}</g>` +
        BB.map(([bx, by], i) => `<rect class="fly" x="${bx}" y="${by}" width="66" height="30" rx="10" fill="#6aa9ff" fill-opacity=".25" stroke="#6aa9ff" stroke-width="2" opacity="0"/>`).join('') +
        arrG('a4', 745, 150, 790, 150) +
        `<g id="win">${box(795, 92, 185, 120, 'k', { fo: 0.06 })}${t(887, 120, 'CBMC', { a: 'middle', s: 17, w: 700 })}` +
        t(887, 142, '▶▶  replaying at 4×', { a: 'middle', s: 12.5, c: 'd' }) +
        REPLAY.map((s, i) => `<g class="rp" opacity="0">${t(887, 170, s, { a: 'middle', s: 15, c: 'a', m: 1, w: 700 })}</g>`).join('') +
        [0, 1, 2, 3, 4, 5].map(i => `<circle class="dot" cx="${827 + i * 24}" cy="194" r="5" fill="#343a46"/>`).join('') + '</g>' +
        `<g id="freeT">${t(40, 296, 'Free properties: Rust says these must never happen', { s: 18, c: 'a', w: 700 })}</g>` + pills +
        `<g id="cap">${t(40, 462, 'A panic is a property violation.', { s: 26, w: 800 })}</g>` +
        `<path id="ul" d="M64 474 L136 474" stroke="#ff6b6b" stroke-width="3.5" stroke-linecap="round" fill="none"/>`;
    },

    build(tl, { $, $$, cue, sfx }) {
      A.fadeIn(tl, $('#rail'), 0, 0.5);
      // the rail highlight follows the code down the pipeline
      const steps = [[0, 0.2], [1, cue.rustc], [2, cue.mir], [3, cue.goto], [4, cue.goto + 0.9], [5, cue.cbmc]];
      steps.forEach(([i, at], k) => {
        tl.to($(`#hl${i}`), { opacity: 1, duration: 0.3 }, at);
        if (k + 1 < steps.length) tl.to($(`#hl${i}`), { opacity: 0, duration: 0.3 }, steps[k + 1][1]);
      });

      // Rust source walks through the ordinary compiler
      A.pop(tl, $('#rustBox'), 0.3, { from: 0.6 });
      A.pop(tl, $('#tok'), 0.6, { from: 0.2 });
      A.arrow(tl, $('#a1'), 1.0);
      A.pop(tl, $('#rustc'), 1.3, { from: 0.7 });
      const r = cue.rustc;
      tl.to($('#tok'), { x: 214, duration: 0.8, ease: 'power2.inOut' }, r);
      tl.to($('#tok'), { opacity: 0, scale: 0.4, transformOrigin: '50% 50%', duration: 0.3 }, r + 0.7);
      tl.to($('#rustc rect'), { attr: { 'fill-opacity': 0.4 }, duration: 0.2, yoyo: true, repeat: 1 }, r + 0.8);
      A.pop(tl, $('#ok'), r + 1.2, { ease: 'back.out(3)' });
      sfx('whoosh', r, 0.5);
      sfx('ding', r + 1.2, 0.5);

      // MIR: basic blocks pop out of rustc
      const m = cue.mir;
      A.arrow(tl, $('#a2'), m - 0.3, 0.35);
      $$('.bb').forEach((b, i) => tl.from(b, { x: 290 - BB[i][0], y: 150 - BB[i][1], scale: 0.3, opacity: 0, transformOrigin: '50% 50%', duration: 0.6, ease: 'back.out(1.8)' }, m + i * 0.15));
      tl.from($('#bbE'), { opacity: 0, duration: 0.4 }, m + 0.6);
      A.fadeUp(tl, $('#mirL'), m + 0.7);
      sfx('pop', m, 0.5); sfx('pop', m + 0.3, 0.4);

      // kani-compiler: the blocks fold into one GOTO program
      const g = cue.goto;
      A.arrow(tl, $('#a3'), g - 0.2, 0.35);
      A.fadeIn(tl, $('#kc'), g, 0.4);
      $$('.fly').forEach((f, i) => {
        tl.set(f, { opacity: 1 }, g + 0.2);
        tl.to(f, { x: 662 - BB[i][0], y: 135 - BB[i][1], opacity: 0, duration: 0.8, ease: 'power2.in' }, g + 0.2 + i * 0.08);
      });
      A.pop(tl, $('#goto'), g + 0.75, { from: 0.4, ease: 'back.out(2.4)' });
      sfx('whoosh', g + 0.2, 0.6);

      // and from there it is CBMC: the whole S3 pipeline replays in a corner window
      const c = cue.cbmc;
      A.arrow(tl, $('#a4'), c - 0.3, 0.35);
      A.pop(tl, $('#win'), c, { from: 0.5 });
      sfx('pop', c, 0.6);
      const rps = $$('.rp'), dots = $$('.dot'), end = cue.free - 0.2;
      let k = 0;
      for (let at = c + 0.6; at < end; at += 0.55, k++) {
        tl.set(rps, { opacity: 0 }, at).set(rps[k % 5], { opacity: 1 }, at);
        tl.set(dots, { attr: { fill: '#343a46' } }, at).set(dots.slice(0, (k % 6) + 1), { attr: { fill: '#ffbf5e' } }, at);
      }
      sfx('patter', c + 0.6, 0.35);
      sfx('patter', c + 4.6, 0.3);
      tl.to($('#win'), { opacity: 0.55, duration: 0.5 }, end);

      // properties sprout on their own
      A.fadeUp(tl, $('#freeT'), cue.free);
      [cue.p1, cue.p2, cue.p3, cue.p4, cue.panic].forEach((at, i) => {
        tl.from($(`#pp${i}`), { y: 26, scale: 0, opacity: 0, transformOrigin: '50% 100%', duration: 0.5, ease: 'back.out(2.4)' }, at + 0.1);
        sfx('pop', at + 0.1, 0.45);
      });
      A.bob(tl, $$('.pp').slice(0, 4), cue.p4 + 0.8, 6, 2);

      // a panic is a property violation
      tl.from($('#cap'), { scale: 1.3, opacity: 0, transformOrigin: '0% 50%', duration: 0.45, ease: 'power3.out' }, cue.panic + 0.7);
      A.draw(tl, $('#ul'), cue.panic + 1.4, { d: 0.4 });
      sfx('stamp', cue.panic + 0.75, 0.55);
    },
  };
})(window);
