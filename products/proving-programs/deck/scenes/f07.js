/* F07 · The spec, and a trap */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, trap } = D;
  const SUM_TO = ['fn sum_to(n: u32) -> u32 {', '    let mut s = 0;', '    let mut i = 0;', '    while i < n { i += 1; s += i; }', '    s', '}'];
  const FS = 17, LH = FS * 1.45, CX = 60, CY = 90, CW = FS * 0.6;
  const ly = i => CY + 11 + FS + i * LH;
  const SX = CX + 16 + 26 * CW;            // where "s += i" starts on line 3
  const TX = 540, TY = ly(3) - 6;          // the trap sits just right of the code card

  G.SCENES.F07 = {
    title: 'The spec, and a trap',
    defaults: { duration: 15, cues: { spec: 1.8, flip: 5.3, trap: 9.3, see: 11.8 } },
    svg: () =>
      `<g id="code"><rect x="${CX}" y="${CY}" width="${35 * CW + 32}" height="${SUM_TO.length * LH + 22}" rx="10" fill="#1b1f27" stroke="#343a46" stroke-width="1.5"/>` +
      `<rect id="hot" x="${SX - 4}" y="${ly(3) - FS + 1}" width="${6 * CW + 8}" height="${FS + 6}" rx="4" fill="#ff6b6b" opacity="0"/>` +
      SUM_TO.map((l, i) => t(CX + 16, ly(i), l, { s: FS, m: 1, c: 'b' })).join('') + '</g>' +
      `<path id="squig" d="M${SX} ${ly(3) + 6} ${[...Array(12)].map((_, k) => `l${(6 * CW / 12).toFixed(2)} ${k % 2 ? 3 : -3}`).join(' ')}" fill="none" stroke="#ff6b6b" stroke-width="2"/>` +
      `<g id="spec"><g id="specA">${box(60, 282, 410, 58, 'a', { l: 's = n(n+1) / 2', ls: 24, lm: 1 })}</g>` +
      `<g id="specB">${box(60, 282, 410, 58, 'a', { l: '2·s == n·(n+1)', ls: 24, lm: 1, fo: 0.2 })}</g></g>` +
      `<g id="specLbl">${t(490, 318, 'every tool will try to prove this', { s: 17, c: 'a' })}</g>` +
      `<g id="trapOpen">${trap(TX, TY, { k: 0.8 })}</g><g id="trapShut">${trap(TX, TY, { k: 0.8, closed: true })}</g>` +
      `<g id="trapLbl">${t(TX + 52, TY + 7, 'a trap is hiding in s += i', { s: 17, c: 'r', w: 600 })}</g>` +
      `<g id="see">${t(500, 460, 'Let’s see which tools spring it.', { a: 'middle', s: 22, c: 'd' })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      tl.from($('#code'), { x: -60, opacity: 0, duration: 0.7, ease: 'power3.out' }, 0.1);
      sfx('whoosh', 0.1, 0.5);
      A.bob(tl, $('#code'), 1, cue.spec - 1, 2);

      // the spec docks under the function, first as Gauss's formula...
      const s = cue.spec;
      tl.from($('#spec'), { y: -120, opacity: 0, duration: 0.8, ease: 'bounce.out' }, s + 0.2);
      tl.set($('#specB'), { opacity: 0 }, 0);
      sfx('pop', s + 0.75, 0.6);
      A.type(tl, $('#specLbl text'), s + 1.2, { cps: 30 });

      // ... then multiplied out, so no division is needed: it flips into 2·s == n·(n+1)
      const f = at('Two', cue.flip - 0.5, cue.flip) - 0.1;
      tl.to($('#spec'), { scaleY: 0, svgOrigin: '265 311', duration: 0.22, ease: 'power2.in' }, f)
        .set($('#specA'), { opacity: 0 }, f + 0.22)
        .set($('#specB'), { opacity: 1 }, f + 0.22)
        .to($('#spec'), { scaleY: 1, svgOrigin: '265 311', duration: 0.5, ease: 'back.out(2.5)' }, f + 0.22);
      sfx('flip', f, 0.7);
      tl.to($('#specB rect'), { attr: { 'fill-opacity': 0.4 }, duration: 0.3, yoyo: true, repeat: 1 }, at('equals', f, f + 1.4));

      // a trap is hiding: s += i lights red, a trap snaps shut beside it
      const tr = cue.trap;
      tl.to($('#hot'), { opacity: 0.25, duration: 0.3 }, at('trap', tr, tr + 0.7));
      A.draw(tl, $('#squig'), at('trap', tr, tr + 0.7), { d: 0.4 });
      tl.from($('#trapOpen'), { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.4, ease: 'back.out(3)' }, at('hiding', tr, tr + 1));
      tl.set($('#trapShut'), { opacity: 0 }, 0);
      const snap = at('code.', tr, tr + 1.7);
      tl.set($('#trapOpen'), { opacity: 0 }, snap).set($('#trapShut'), { opacity: 1 }, snap)
        .set($('#trapOpen'), { opacity: 1 }, snap + 0.28).set($('#trapShut'), { opacity: 0 }, snap + 0.28);
      sfx('snip', snap, 0.8);
      A.shake(tl, $('#trapOpen'), snap + 0.3, 3);
      A.fadeUp(tl, $('#trapLbl'), snap + 0.3);
      tl.to($('#hot'), { opacity: 0.12, duration: 0.6, yoyo: true, repeat: 3, ease: 'sine.inOut' }, snap + 0.8);

      // let's see which tools spring it
      A.fadeUp(tl, $('#see'), cue.see);
      tl.to($('#trapOpen'), { y: -4, duration: 0.35, yoyo: true, repeat: 5, ease: 'sine.inOut' }, cue.see + 0.6);
    },
  };
})(window);
