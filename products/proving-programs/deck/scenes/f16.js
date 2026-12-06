/* F16 · Meet Kani: a familiar harness */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, pill, rail, idcard } = D;
  const KANI = { name: 'Kani', fam: 'Model checker', fc: 'mc', rows: [
    ['Checks', 'Rust, including unsafe code'],
    ['Origin', 'Open source, started at AWS (early 2020s)\nBuilt on top of CBMC'],
    ['Does', 'Proof harnesses that look like tests,\nwith “any value” inputs'],
    ['Famous for', 'Rust std-library verification effort;\nFirecracker']] };
  const CODE = ['#[kani::proof]', '#[kani::unwind(101)]', 'fn check_sum_to() {', '    let n: u32 = kani::any();', 'a|    kani::assume(n <= 100);',
    '    let s = sum_to(n);', 'a|    assert!(2 * s as u64 == n as u64 * (n as u64 + 1));', '}'];
  const CX = 450, CY = 104, FS = 14.5, LH = FS * 1.45, CW = FS * 0.6;
  const lineY = i => CY + 11 + FS + i * LH;

  // code card whose lines can be typed one by one
  const codeT = (id, x, y, lines, fs) => {
    const L = lines.map(l => { const m = /^([a-z]{1,2})\|/.exec(l); return m ? { c: m[1], s: l.slice(m[0].length) } : { c: 'b', s: l }; });
    const w = Math.max(...L.map(l => l.s.length)) * fs * 0.6 + 32, h = L.length * fs * 1.45 + 22;
    return `<g id="${id}"><rect class="bg" x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#1b1f27" stroke="#343a46" stroke-width="1.5"/>` +
      L.map((l, i) => `<g class="ln">${t(x + 16, y + 11 + fs + i * fs * 1.45, l.s, { s: fs, c: l.c, m: 1 })}</g>`).join('') + '</g>';
  };

  G.SCENES.F16 = {
    title: 'Meet Kani: a familiar harness',
    defaults: { duration: 34, cues: { card: 5, harness: 13, any: 16, assume: 20.5, twins: 25.5, caption: 31.5 } },
    svg: () =>
      `<g id="rail" opacity=".45">${rail(G.RAIL[4])}</g>` +
      `<g id="card">${idcard(30, 66, 0.85, KANI)}</g>` +
      `<g id="eng">${pill(30, 418, 'engine inside: CBMC', 'mc', { s: 14 })}</g>` +
      // the CBMC twins sit behind the code card and slide out from under it
      `<g id="tw0">${t(CX, 356, 'kani::any()      ≈  nondet_uint()', { m: 1, s: 15, c: 'd' })}</g>` +
      `<g id="tw1">${t(CX, 384, 'kani::assume(…)  ≈  __CPROVER_assume(…)', { m: 1, s: 15, c: 'd' })}</g>` +
      `<g id="ttl">${t(CX + 2, CY - 9, 'Kani harness', { s: 13, c: 'd' })}</g>` +
      `<rect id="hlAny" x="${CX + 16 + 17 * CW - 3}" y="${lineY(3) - 15}" width="${11 * CW + 6}" height="20" rx="4" fill="#ffbf5e" opacity="0"/>` +
      `<rect id="hlAs" x="${CX + 16 + 4 * CW - 3}" y="${lineY(4) - 15}" width="${23 * CW + 6}" height="20" rx="4" fill="#ffbf5e" opacity="0"/>` +
      codeT('code', CX, CY, CODE, FS) +
      `<g id="cap">${t(CX, 434, 'If this looks familiar, it should.', { s: 21, w: 700 })}</g>` +
      `<g id="accent">${pill(CX, 454, 'with a Rust accent', 'mc', { s: 13 })}</g>`,

    build(tl, { $, $$, cue, sfx }) {
      A.fadeIn(tl, $('#rail'), 0, 0.6);
      // the ID card flips in edge-on
      const card = $('#card');
      tl.from(card, { scaleX: 0, opacity: 0, svgOrigin: '225 234', duration: 0.7, ease: 'back.out(1.6)' }, 0.3);
      sfx('flip', 0.35);
      A.bob(tl, card, 1.2, 30, 2.5);
      tl.from($('#eng'), { y: -40, opacity: 0, duration: 0.6, ease: 'back.out(2)' }, cue.card + 2.2);
      sfx('pop', cue.card + 2.2, 0.5);

      // the harness types itself in, line by line
      const h = cue.harness;
      tl.from($('#code .bg'), { opacity: 0, scaleY: 0.2, svgOrigin: `${CX} ${CY}`, duration: 0.5, ease: 'power2.out' }, h - 0.4);
      A.fadeIn(tl, $('#ttl'), h - 0.3, 0.4);
      $$('#code .ln text').forEach((x, i) => A.type(tl, x, h + i * 0.32, { cps: 70 }));
      sfx('type', h, 0.5);
      sfx('type', h + 1.2, 0.4);

      // kani::any(): any value at all
      tl.to($('#hlAny'), { opacity: 0.3, duration: 0.25, yoyo: true, repeat: 3 }, cue.any + 0.6);
      tl.to($('#hlAny'), { opacity: 0.22, duration: 0.3 }, cue.any + 1.7);
      sfx('pop', cue.any + 0.6, 0.6);
      // kani::assume narrows them
      tl.to($('#hlAs'), { opacity: 0.3, duration: 0.25, yoyo: true, repeat: 3 }, cue.assume + 0.3);
      tl.to($('#hlAs'), { opacity: 0.22, duration: 0.3 }, cue.assume + 1.4);
      sfx('pop', cue.assume + 0.3, 0.6);

      // the CBMC twins slide out from behind their Kani lines
      tl.from($('#tw0'), { y: lineY(3) - 356, opacity: 0, duration: 0.9, ease: 'power3.out' }, cue.twins + 0.3);
      tl.from($('#tw1'), { y: lineY(4) - 384, opacity: 0, duration: 0.9, ease: 'power3.out' }, cue.twins + 0.55);
      sfx('whoosh', cue.twins + 0.3, 0.6);
      A.fadeUp(tl, $('#cap'), cue.twins + 0.9);
      A.pop(tl, $('#accent'), cue.caption, { ease: 'back.out(2.6)' });
      sfx('ding', cue.caption, 0.5);
    },
  };
})(window);
