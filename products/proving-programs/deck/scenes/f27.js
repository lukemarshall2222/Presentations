/* F27 · Meet Creusot: specs as attributes */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { P, t, box, rail, idcard } = D;
  const CREUSOT = { name: 'Creusot', fam: 'Deductive verifier', fc: 'dv', rows: [
    ['Checks', 'Ordinary Rust + #[requires] / #[ensures]'],
    ['Origin', 'Inria / Université Paris-Saclay, ~2020\nBuilt on the Why3 platform'],
    ['Does', 'Proves contracts for all inputs;\nprophecies for &mut; many solvers'],
    ['Famous for', 'CreuSAT, a SAT solver written in Rust\nand verified with Creusot']] };
  // the code: [colour, text, isAttribute]
  const CODE = [
    ['a', '#[requires(n@ <= 92681)]', 1],
    ['a', '#[ensures(2 * result@ == n@ * (n@ + 1))]', 1],
    ['b', 'pub fn sum_to(n: u32) -> u32 {', 0],
    ['b', '    let mut s = 0u32; let mut i = 0u32;', 0],
    ['a', '    #[invariant(i@ <= n@)]', 1],
    ['a', '    #[invariant(2 * s@ == i@ * (i@ + 1))]', 1],
    ['b', '    while i < n { i += 1; s += i; }', 0],
    ['b', '    s', 0],
    ['b', '}', 0],
  ];
  const CX = 450, CY = 70, FS = 13, LH = FS * 1.45, CW = 41 * FS * 0.6 + 32;
  const plainIdx = []; CODE.forEach((c, i) => { if (!c[2]) plainIdx.push(i); });

  G.SCENES.F27 = {
    title: 'Meet Creusot: specs as attributes',
    defaults: { duration: 36, cues: { card: 1.4, code: 13.3, attrs: 17.9, view: 25.8, morph: 28.4 } },
    svg: () =>
      `<g id="rail" opacity=".55">${rail(G.RAIL[6], -1)}</g><g id="railOn" opacity="0">${rail(G.RAIL[6], 0)}</g>` +
      `<g id="card">${idcard(30, 66, 0.85, CREUSOT)}</g>` +
      `<rect id="famHl" x="38" y="330" width="376" height="66" rx="8" fill="#5fd3e0" opacity="0"/>` +
      `<rect id="codeBox" x="${CX}" y="${CY}" width="${CW}" height="${(plainIdx.length * LH + 22).toFixed(1)}" rx="10" fill="#1b1f27" stroke="#343a46" stroke-width="1.5"/>` +
      CODE.map(([c, s, at], i) => `<g class="cl ${at ? 'attr' : 'plain'}"${at ? ' opacity="0"' : ` transform="translate(0 ${((plainIdx.indexOf(i) - i) * LH).toFixed(1)})"`}>${t(CX + 16, (CY + 11 + FS + i * LH).toFixed(1), s, { s: FS, c, m: 1 })}</g>`).join('') +
      `<circle id="atRing" cx="${CX + 16 + 12 * FS * 0.6 + 4}" cy="${CY + 11 + FS - 4.5}" r="10" fill="none" stroke="#ffbf5e" stroke-width="2.5"/>` +
      `<g id="cap">${t(450, 300, 'Specs are ordinary Rust attributes, written in Pearlite.', { s: 16 })}</g>` +
      // the @ view: u32 → Int
      `<g id="u32ghost" opacity="0">${box(450, 340, 180, 60, 'b', { l: 'u32  [0, 2³²)', ls: 18 })}</g>` +
      `<line id="ceil" x1="450" y1="332" x2="630" y2="332" stroke="#6aa9ff" stroke-width="2.5" stroke-dasharray="6 5"/>` +
      `<g id="ceilLbl">${t(540, 326, 'ceiling: 2³²', { a: 'middle', s: 12, c: 'b' })}</g>` +
      `<rect id="valBox" x="450" y="340" width="180" height="60" rx="10" fill="#6aa9ff" fill-opacity=".14" stroke="#6aa9ff" stroke-width="2"/>` +
      `<g id="uLbl">${t(540, 377, 'u32  [0, 2³²)', { a: 'middle', s: 18, c: 'b', w: 600 })}</g>` +
      `<g id="iLbl">${t(800, 376, 'Int  (−∞, ∞)', { a: 'middle', s: 17, m: 1, c: 'a', w: 600 })}</g>` +
      `<g id="aView"><line x1="636" y1="370" x2="690" y2="370" stroke="#ffbf5e" stroke-width="2.5" stroke-linecap="round"/><polygon points="697,370 687,365 687,375" fill="#ffbf5e"/>` +
      t(665, 358, '@', { a: 'middle', s: 22, w: 800, c: 'a' }) + '</g>' +
      `<g id="cap2">${t(450, 444, 'Specs talk about real numbers, not machine words.', { s: 16, c: 'd' })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      A.fadeIn(tl, $('#rail'), 0, 0.6);

      // the ID card flips in
      const c = cue.card, card = $('#card');
      tl.from(card, { scaleX: 0, opacity: 0, svgOrigin: '225 236', duration: 0.7, ease: 'back.out(1.6)' }, c);
      sfx('flip', c, 0.7);
      const sh = at('showcase', c, c + 8);
      tl.to($('#famHl'), { opacity: 0.16, duration: 0.4, yoyo: true, repeat: 1, repeatDelay: 1.6 }, sh);
      sfx('ding', sh + 0.2, 0.4);
      A.bob(tl, card, c + 1, 34, 2);

      // the code arrives as plain Rust, with no specs yet
      const k = cue.code, plain = $$('.cl.plain'), attrs = $$('.cl.attr'), box0 = $('#codeBox');
      tl.from(box0, { opacity: 0, x: 60, duration: 0.6, ease: 'power3.out' }, k);
      plain.forEach((g, j) => tl.from(g, { opacity: 0, x: 60, duration: 0.5, ease: 'power3.out' }, k + 0.1 + j * 0.06));
      sfx('whoosh', k, 0.6);

      // the specs slot in as attributes: plain lines slide apart to make room
      const s = cue.attrs;
      tl.to(box0, { attr: { height: CODE.length * LH + 22 }, duration: 0.7, ease: 'power3.inOut' }, s);
      plain.forEach(g => tl.to(g, { y: 0, duration: 0.7, ease: 'power3.inOut' }, s));
      attrs.forEach((g, j) => tl.fromTo(g, { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.45, ease: 'back.out(1.8)' }, s + 0.5 + j * 0.35));
      sfx('pop', s + 0.5, 0.5); sfx('pop', s + 1.2, 0.45); sfx('type', s + 0.6, 0.35);
      tl.to($('#railOn'), { opacity: 1, duration: 0.4 }, s);
      A.fadeUp(tl, $('#cap'), at('Pearlite', s, s + 4));

      // the @ is the view operator
      const v = cue.view;
      tl.from($('#atRing'), { scale: 2.5, opacity: 0, transformOrigin: '50% 50%', duration: 0.5, ease: 'back.out(2)' }, v);
      tl.to($('#atRing'), { opacity: 0, duration: 0.4 }, v + 2.6);
      tl.from([$('#valBox'), $('#uLbl'), $('#ceil'), $('#ceilLbl')], { opacity: 0, y: 16, duration: 0.5, stagger: 0.05 }, v + 0.4);
      sfx('pop', v, 0.6);

      // morph: the u32 box breaks through its ceiling and becomes an unbounded Int
      const m = cue.morph;
      tl.to($('#u32ghost'), { opacity: 0.3, duration: 0.01 }, m);
      tl.from($('#aView'), { opacity: 0, x: -20, duration: 0.4 }, m + 0.1);
      tl.to([$('#ceil'), $('#ceilLbl')], { y: -60, opacity: 0, duration: 0.7, ease: 'power2.in' }, m + 0.2);
      tl.to($('#valBox'), { attr: { x: 700, width: 200 }, stroke: '#ffbf5e', fill: '#ffbf5e', duration: 0.9, ease: 'power3.inOut' }, m + 0.3);
      tl.to($('#uLbl'), { x: 260, opacity: 0, duration: 0.6, ease: 'power3.inOut' }, m + 0.3);
      tl.from($('#iLbl'), { opacity: 0, scale: 0.7, transformOrigin: '50% 50%', duration: 0.5, ease: 'back.out(2)' }, m + 0.8);
      sfx('shimmer', m + 0.3, 0.7);
      A.fadeUp(tl, $('#cap2'), at('real', m, m + 3));
    },
  };
})(window);
