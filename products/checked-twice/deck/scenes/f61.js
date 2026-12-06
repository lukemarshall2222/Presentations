/* F61 · What no proof covers (S14)
   The Ladder one last time, every bracket in place. Then each gap lights, one per cue, with what stands in for a proof
   to the right: {tc} the crack thickens red; {chip} the chip shelf's dashed outline; {time} the amber fill on the chip
   and two rows; {tools}; {spec} the top shelf's dashed outline. Dashed outlines march gently once lit. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM;
  const { P, t, g, ladder5, bracket } = D;
  const x = 40, y = 64, w = 220, h = 74;
  const gap = (a, b, c = 'r') => `<rect x="${x - 6}" y="${y + a * h - 2}" width="${w + 12}" height="${(b - a) * h + 4}" rx="8" fill="none" stroke="${P[c]}" stroke-width="3" stroke-dasharray="7 5"/>`;
  const head = (k, txt) => g(t(430, 96 + k * 72, txt, { s: 14.5, w: 700, c: 'r' }), { id: 'h' + k });
  const sub = (k, txt) => g(t(430, 118 + k * 72, txt, { s: 13, c: 'p' }), { id: 's' + k });
  const BR = [[270, 1, 've', 0], [284, 1, 'cr', 0], [270, 2, 'ln', 0], [284, 2, 'ka', 1], [270, 3, 'l', 0], [284, 3, 'ln', 0, 6], [270, 4, 's', 0]];

  G.SCENES.F61 = {
    title: 'What no proof covers',
    defaults: { duration: 40.72, cues: { tc: 2.48, chip: 15.04, time: 19.44, tools: 28.64, spec: 33.16 } },
    svg: () =>
      g(ladder5(x, y, { w, h, ls: 15, crack: 1 }), { id: 'lad' }) +
      BR.map(([bx, s, c, dash, bw], i) => g(bracket(bx, y, s, s, c, '', { h, bw: bw || 8, dash }), { id: 'b' + i })).join('') +
      // tc: the crack thickens red
      g(`<path d="M${x - 4} ${y + 3 * h} h${w + 8}" stroke="${P.r}" stroke-width="5"/>`, { id: 'crk' }) +
      head(0, 'compiler · assembler · linker · the provers · the translation') +
      sub(0, 'assumed; reduced where a checker reads the binary, or two provers agree') +
      // chip: the chip shelf outlined
      g(gap(4, 5), { id: 'gchip' }) +
      head(1, 'that the chip is the hardware model') + sub(1, 'one differential test per rule on the rig') +
      // time: amber fill on the chip; two rows
      g(`<rect x="${x + 4}" y="${y + 4 * h + 6}" width="${w - 8}" height="${h - 12}" rx="6" fill="${P.a}" fill-opacity=".22"/>`, { id: 'amb' }) +
      head(2, 'every Kernel overhead, execution time and jitter') + sub(2, 'measured on the rig') +
      head(3, 'arrivals, the execution a Job needs, that the run follows the machine') + sub(3, 'hypotheses of the deadline theorem') +
      // tools
      head(4, 'parsing · report text · main · the lint\'s completeness · test tooling') +
      sub(4, 'tests, read-back, a conformance suite; none of the tooling runs in the product') +
      // spec: the top shelf outlined in ink
      g(gap(0, 1, 'i'), { id: 'gspec' }) +
      head(5, 'that the specification says what was meant') +
      sub(5, 'nothing mechanical: reading, and one shared statement where both sides use it'),
    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = n ? n.duration : 40.72;
      const rowIn = (k, tt) => { tl.from($('#h' + k), { x: -14, opacity: 0, duration: 0.5, ease: 'power2.out' }, tt); };
      const subIn = (k, tt) => A.fadeIn(tl, $('#s' + k), tt, 0.5);
      const march = (el, t0, t1) => tl.to(el, { attr: { 'stroke-dashoffset': -12 * Math.round((t1 - t0) * 4) }, duration: t1 - t0, ease: 'none' }, t0);

      // opening: the shelves, then every bracket slides onto its shelf
      tl.from($$('#lad .shelf'), { x: -24, opacity: 0, duration: 0.4, ease: 'power2.out', stagger: 0.09 }, 0.1);
      A.fadeIn(tl, $('#lad .crack'), 0.6, 0.3);
      tl.from(BR.map((b, i) => $('#b' + i)), { x: 30, opacity: 0, duration: 0.35, ease: 'power2.out', stagger: 0.12 }, 0.7);
      sfx('whoosh', 0.1, 0.25);
      sfx('patter', 0.75, 0.2);

      // tc: the crack thickens red; the toolchain row; reduced where a checker reads the binary, or two provers agree
      const tc = cue.tc;
      tl.from($('#crk path'), { drawSVG: 0, duration: 0.5, ease: 'power2.out' }, tc);
      sfx('zap', tc, 0.3);
      rowIn(0, tc + 0.1);
      const ck = at('checker', tc, 10.48);
      subIn(0, at('reduced', tc, 9.52) - 0.1);
      A.glow(tl, $('#b4 rect'), ck, { from: 0.3, d: 0.18, repeat: 4 });
      A.flash(tl, $('#b4'), ck, 1.15);
      const tp = at('two', ck, 12.48);
      [0, 2].forEach(i => A.flash(tl, $('#b' + i), tp + (i ? 0.25 : 0), 1.15));
      sfx('tick', ck, 0.3);
      A.pulse(tl, $('#crk'), tc + 0.8, cue.chip - tc - 1, { to: 0.45 });

      // chip: the chip shelf's dashed outline; tested one rule at a time on the rig
      const cp = cue.chip;
      tl.from($('#gchip rect'), { opacity: 0, scale: 1.08, transformOrigin: '50% 50%', duration: 0.45, ease: 'power2.out' }, cp);
      sfx('pop', cp, 0.3);
      rowIn(1, cp + 0.1);
      subIn(1, at('tested', cp, 16.96) - 0.2);
      A.flash(tl, $('#b6'), at('rule', cp, 18), 1.2);
      march($('#gchip rect'), cp + 0.5, dur);

      // time: the amber fill grows over the chip; measured; then the hypotheses of the theorem
      const tm = cue.time;
      tl.from($('#amb rect'), { scaleX: 0, svgOrigin: `${x + 4} 0`, duration: 0.7, ease: 'power2.out' }, tm);
      sfx('shimmer', tm, 0.25);
      rowIn(2, tm + 0.1);
      subIn(2, at('measured', tm, 20.8) - 0.1);
      const sp = at('what', tm, 22.96) - 0.1;
      rowIn(3, sp);
      sfx('tick', sp, 0.25);
      subIn(3, at('hypotheses', sp, 26.6) - 0.1);
      A.pulse(tl, $('#amb'), tm + 1, cue.tools - tm - 1.1, { to: 0.45 });

      // tools: the tooling row; tested, not proved
      const to = cue.tools;
      rowIn(4, to);
      sfx('tick', to, 0.25);
      subIn(4, at('tested', to, 31.36) - 0.15);
      A.pulse(tl, $('#h4'), to + 0.8, cue.spec - to - 0.9, { to: 0.6 });

      // spec: the top shelf's ink outline; nothing mechanical: people read it
      const sc = cue.spec;
      tl.from($('#gspec rect'), { opacity: 0, scale: 1.08, transformOrigin: '50% 50%', duration: 0.45, ease: 'power2.out' }, sc);
      A.flash(tl, $('#lad .shelf[data-i="0"]'), at('specification', sc, 34.48), 1.05);
      sfx('pop', sc, 0.3);
      rowIn(5, sc + 0.1);
      subIn(5, at('no', sc, 37.2) - 0.1);
      march($('#gspec rect'), sc + 0.5, dur);
      A.pulse(tl, $('#lad .shelf[data-i="0"] rect'), at('people', sc, 39) - 0.2, dur - at('people', sc, 39) + 0.1, { to: 0.5 });
    },
  };
})(window);
