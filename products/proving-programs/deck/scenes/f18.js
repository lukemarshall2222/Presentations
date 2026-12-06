/* F18 · Springing the trap in a smaller world (Kani) */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, rail, mach, stamp, trap, arrG } = D;
  const TEST = ['#[test]', 'fn kani_concrete_playback_check() {', '    let concrete_vals: Vec<Vec<u8>> =', '        vec![vec![23]];',
    '    kani::concrete_playback_run(', '        concrete_vals, check_sum_to);', '}'];
  const MX = 290, MY = 217;

  const railHL = (stages, y = 22) => {
    const n = stages.length, gap = 8, w = (960 - (n - 1) * gap) / n;
    return stages.map((s, i) => {
      const x = 20 + i * (w + gap), fs = Math.min(12.5, (w - 10) / (s.length * 0.58));
      return `<g class="rhl" id="hl${i}" opacity="0"><rect x="${x}" y="${y - 13}" width="${w}" height="26" rx="13" fill="#ffbf5e"/>` +
        t(x + w / 2, y + fs * 0.36, s, { a: 'middle', s: Math.round(fs * 10) / 10, c: '#16181d', w: 700 }) + '</g>';
    }).join('');
  };
  const codeT = (id, x, y, lines, fs, title) => {
    const w = Math.max(...lines.map(l => l.length)) * fs * 0.6 + 32, h = lines.length * fs * 1.45 + 22;
    return `<g id="${id}">${t(x + 2, y - 9, title, { s: 13, c: 'd' })}<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#1b1f27" stroke="#343a46" stroke-width="1.5"/>` +
      lines.map((l, i) => `<g class="ln">${t(x + 16, y + 11 + fs + i * fs * 1.45, l, { s: fs, c: i === 3 ? 'r' : 'b', m: 1 })}</g>`).join('') + '</g>';
  };

  G.SCENES.F18 = {
    title: 'Springing the trap in a smaller world',
    defaults: { duration: 30, cues: { u8: 2.5, run: 5.2, cex: 7.3, fits: 12.4, over: 16.3, brill: 21.1, test: 25.2 } },
    svg: () =>
      `<g id="rail">${rail(G.RAIL[4])}${railHL(G.RAIL[4])}</g>` +
      `<g id="u32">${box(40, 92, 120, 54, 'b', { l: 'u32', ls: 22, lm: 1 })}</g>` +
      `<path id="strike" d="M52 119 L148 119" stroke="#ff6b6b" stroke-width="3.5" stroke-linecap="round" fill="none"/>` +
      arrG('aDown', 100, 150, 100, 186, 'b') +
      `<g id="u8">${box(40, 190, 120, 54, 'b', { l: 'u8', ls: 22, lm: 1, fo: 0.25 })}</g>` +
      `<g id="b1">${t(40, 278, 'n ≤ 255', { m: 1, s: 15 })}</g><g id="b2">${t(40, 300, 'unwind 256', { m: 1, s: 15 })}</g>` +
      arrG('aIn', 170, MY, 236, MY) +
      `<g id="m">${mach(MX, MY, { l: 'Kani → CBMC' })}</g>` +
      arrG('aOut', 345, MY, 395, MY, 'r') +
      `<g id="stamp">${stamp(500, 196, 'COUNTEREXAMPLE', 'r', { s: 17, r: -5 })}</g>` +
      `<g id="cexT">${t(500, 248, 'n = 23 · attempt to add with overflow', { a: 'middle', s: 14, c: 'r', w: 600 })}</g>` +
      `<g id="trapO">${trap(500, 300, { k: 0.9 })}</g><g id="trapC" opacity="0">${trap(500, 300, { closed: 1, k: 0.9 })}</g>` +
      `<g id="fits">${t(410, 360, '22·23/2 = 253   fits in u8 ✓', { m: 1, s: 14, c: 'g' })}</g>` +
      `<g id="over">${t(410, 384, '23·24/2 = 276   > 255 ✗', { m: 1, s: 14, c: 'r' })}</g>` +
      arrG('aTest', 612, 188, 650, 150, 'r', { sw: 2 }) +
      codeT('test', 655, 92, TEST, 12, 'generated test (illustrative)') +
      `<g id="cap">${t(40, 482, 'Shrink the world, and the bug comes into view.', { s: 22, w: 700 })}</g>`,

    build(tl, { $, $$, cue, sfx, svg }) {
      A.fadeIn(tl, $('#rail'), 0, 0.5);
      tl.to($('#hl0'), { opacity: 1, duration: 0.3 }, 0.2).to($('#hl0'), { opacity: 0, duration: 0.3 }, cue.run);
      tl.to($('#hl5'), { opacity: 1, duration: 0.3 }, cue.run).to($('#hl5'), { opacity: 0, duration: 0.3 }, cue.test);
      tl.to($('#hl6'), { opacity: 1, duration: 0.3 }, cue.test);

      // u32 is struck out and a u8 drops out of it
      A.pop(tl, $('#u32'), 0.3, { from: 0.6 });
      const u = cue.u8;
      A.draw(tl, $('#strike'), u, { d: 0.35 });
      tl.to($('#u32'), { opacity: 0.4, duration: 0.4 }, u + 0.3);
      A.arrow(tl, $('#aDown'), u + 0.3, 0.3);
      tl.from($('#u8'), { y: -98, opacity: 0, duration: 0.7, ease: 'back.out(1.6)' }, u + 0.4);
      A.type(tl, $('#b1 text'), u + 1.1, { cps: 24 });
      A.type(tl, $('#b2 text'), u + 1.5, { cps: 24 });
      sfx('snip', u, 0.5);
      sfx('whoosh', u + 0.4, 0.5);

      // Kani answers in a blink
      const r = cue.run, m = $('#m');
      A.arrow(tl, $('#aIn'), r - 0.4, 0.35);
      tl.from(m, { x: 120, opacity: 0, duration: 0.6, ease: 'back.out(1.6)' }, r - 0.2);
      tl.to(A.pupil(m), { x: -8, duration: 0.1, yoyo: true, repeat: 9, ease: 'none' }, r + 0.5);
      tl.from($('#trapO'), { opacity: 0, scale: 0.6, transformOrigin: '50% 50%', duration: 0.5 }, r + 0.4);
      sfx('whoosh', r - 0.2, 0.5);

      // counterexample: stamp slams, trap snaps shut
      const c = cue.cex;
      A.arrow(tl, $('#aOut'), c - 0.1, 0.3);
      tl.from($('#stamp'), { scale: 1.4, opacity: 0, transformOrigin: '50% 50%', duration: 0.35, ease: 'power4.in' }, c + 0.15);
      A.shake(tl, svg.querySelector('.world'), c + 0.5, 4);
      A.type(tl, $('#cexT text'), c + 0.6, { cps: 40 });
      sfx('blip', c, 0.7);
      sfx('stamp', c + 0.45, 0.9);
      const tc = c + 2.2;
      tl.set($('#trapO'), { opacity: 0 }, tc).set($('#trapC'), { opacity: 1 }, tc);
      tl.from($('#trapC'), { scaleY: 1.6, transformOrigin: '50% 50%', duration: 0.3, ease: 'back.out(3)' }, tc);
      sfx('chomp', tc, 0.45);

      // why 23: the arithmetic
      A.type(tl, $('#fits text'), cue.fits + 0.3, { cps: 30 });
      sfx('ding', cue.fits + 1.1, 0.45);
      A.type(tl, $('#over text'), cue.over + 0.3, { cps: 30 });
      sfx('blip', cue.over + 1.1, 0.4);

      A.fadeUp(tl, $('#cap'), cue.brill);
      A.bob(tl, $('#trapC'), cue.brill, 8, 2);

      // concrete playback: the trace becomes a #[test]
      const te = cue.test;
      A.arrow(tl, $('#aTest'), te, 0.35);
      tl.from($('#test'), { x: -40, opacity: 0, duration: 0.5, ease: 'power2.out' }, te + 0.3);
      $$('#test .ln text').forEach((x, i) => A.type(tl, x, te + 0.6 + i * 0.32, { cps: 80 }));
      sfx('type', te + 0.6, 0.55);
      sfx('type', te + 1.6, 0.45);
    },
  };
})(window);
