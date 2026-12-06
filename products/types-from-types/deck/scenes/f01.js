/* F01 · One shape, many types */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.TFT, { t, box, badge, code, machine } = D;
  const B = [['β → β', 170], ['γ → γ', 430], ['(γ → β) → (γ → β)', 750]];
  // matching tints under the two halves of each badge: [badge, from, to] glyph ranges
  const TINT = [[0, 0, 1], [0, 4, 5], [1, 0, 1], [1, 4, 5], [2, 0, 7], [2, 10, 17]];
  const tint = ([b, a, z]) => {
    const [src, x] = B[b], s = 22, x0 = x - badge.w(src, s) / 2 + s * 0.65;
    return `<rect class="tint" data-b="${b}" x="${x0 + a * s * 0.6 - 2}" y="98" width="${(z - a) * s * 0.6 + 4}" height="6" rx="3" fill="${D.col('f')}" opacity=".8"/>`;
  };
  const M = { src: O.SELF, ins: ['∗'], out: '∗', feed: ['β'], res: 'β → β' };

  G.SCENES.F01 = {
    title: 'One shape, many types',
    defaults: { duration: 32.08, cues: { template: 2.96, list: 6.4, machine: 19.36, more: 24.88 } },
    svg: () =>
      B.map(([src, x], i) => `<g id="b${i}">${badge(x, 70, src, { s: 22 })}</g>`).join('') +
      `<g id="tints">${TINT.map(tint).join('')}</g>` +
      `<g id="tpl">${box(400, 132, 200, 52, 'f', { fo: 0.06, dash: 1 })}${t(500, 167, '♦ → ♦', { a: 'middle', s: 30, c: 'f', w: 700, m: 1 })}</g>` +
      `<g id="tplc">${t(500, 205, 'the same type on both sides of the arrow', { a: 'middle', s: 14, c: 'd' })}</g>` +
      `<g id="code">${code(60, 262, ['i|List<T>', 'd|', 't|List<nat>    a type  ✓', 't|List<bool>   a type  ✓', 'r|List         not a type'], { s: 17, title: 'in generic code' })}</g>` +
      `<g id="mach">${machine(620, 330, { ...M, only: 'base' })}</g>` +
      `<g id="feed">${machine(620, 330, { ...M, only: 'feed' })}</g>` +
      `<g id="lab">${t(620, 430, 'a type constructor: a function from types to types', { a: 'middle', s: 13, c: 'f' })}</g>` +
      `<g id="o1">${O.ty(845, 465, 'γ → γ', { s: 17, a: 'middle' })}</g>` +
      `<g id="o2">${O.ty(845, 500, '(γ → β) → (γ → β)', { s: 17, a: 'middle' })}</g>` +
      `<g id="oc">${t(560, 482, 'feed γ, then γ → β:', { s: 14, c: 'd' })}</g>`,

    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = (n && n.duration) || 30;
      // the three types arrive as they are mentioned
      B.forEach((_, i) => {
        tl.from($(`#b${i}`), { y: -30, opacity: 0, duration: 0.5, ease: 'back.out(1.8)' }, 0.15 + i * 0.35);
        sfx('pop', 0.15 + i * 0.35, 0.35);
      });

      // "Something, arrow, the same something": halves light in matching pairs, the template lifts off
      const c = cue.template, same = at('same', c, c + 1.4);
      const tints = $$('#tints rect');
      tints.forEach((r, i) => tl.from(r, { scaleX: 0, transformOrigin: '50% 50%', opacity: 0, duration: 0.35, ease: 'power2.out' }, (i % 2 ? same : c) + Math.floor(i / 2) * 0.12));
      tl.from($('#tpl'), { y: -70, opacity: 0, scale: 0.7, transformOrigin: '50% 50%', duration: 0.7, ease: 'power3.out' }, same + 0.5);
      A.fadeIn(tl, $('#tplc'), same + 0.9);
      sfx('shimmer', same + 0.5, 0.4);

      // List<T>: the code card, line by line; the bare List is red and shakes
      const l = cue.list, lines = $$('#code text').slice(1); // [0] is the title
      A.fadeUp(tl, $('#code'), l, { d: 0.4 });
      tl.from(lines[2], { opacity: 0, x: -10, duration: 0.35 }, at('type', l + 2, l + 3));
      tl.from(lines[3], { opacity: 0, x: -10, duration: 0.35 }, at('every', l + 2, l + 3.6));
      const bare = at("isn't", l, l + 5.5);
      tl.from(lines[4], { opacity: 0, x: -10, duration: 0.35 }, bare - 0.3);
      A.shake(tl, lines[4], bare + 0.2, 4);
      sfx('snip', bare + 0.2, 0.35);

      // the template becomes a machine; β drops in, β → β rolls out
      const m = cue.machine;
      tl.to($('#tpl'), { opacity: 0.35, duration: 0.5 }, m);
      tl.from($('#mach'), { scale: 0.7, opacity: 0, transformOrigin: '50% 50%', duration: 0.55, ease: 'back.out(1.6)' }, m);
      A.wires(tl, $('#mach'), m + 0.45, { only: 'type' });
      sfx('whoosh', m, 0.35);
      // #feed holds the type card (rect, wires, glyphs), then the arrow (line, polygon) and the result badge
      const kids = [...$('#feed').children], card = kids.slice(0, 3), out = kids.slice(3);
      const beta = at('beta,', m, m + 2.4);
      tl.from(card, { y: -60, opacity: 0, duration: 0.45, ease: 'power2.in' }, beta - 0.1);
      sfx('flip', beta + 0.3, 0.4);
      tl.to($('#mach polygon'), { attr: { 'fill-opacity': 0.8 }, duration: 0.15, yoyo: true, repeat: 1 }, beta + 0.35);
      const rolls = at('rolls', beta, beta + 1.4);
      tl.from(out, { x: -40, opacity: 0, duration: 0.5, ease: 'power2.out' }, rolls - 0.5);
      sfx('pop', rolls - 0.2, 0.4);

      // more outputs, and the name
      const g = at('gamma,', cue.more, cue.more + 0.6);
      A.fadeIn(tl, $('#oc'), g - 0.2, 0.4);
      A.fadeUp(tl, $('#o1'), g + 0.6, { y: 8, d: 0.4 });
      A.fadeUp(tl, $('#o2'), g + 1.5, { y: 8, d: 0.4 });
      sfx('flip', g + 0.6, 0.3);
      const name = at('constructor.', cue.more, dur - 1);
      A.fadeUp(tl, $('#lab'), name - 0.9, { y: 6, d: 0.45 });
      sfx('chime', name - 0.6, 0.35);

      // idle: the template breathes, the hopper star glows
      A.pulse(tl, $('#tpl'), same + 1.4, m - same - 1.6, { to: 0.6 });
      A.pulse(tl, $('#mach polygon'), rolls + 0.3, Math.max(1.6, dur - rolls - 0.4), { to: 0.45 });
    },
  };
})(window);
