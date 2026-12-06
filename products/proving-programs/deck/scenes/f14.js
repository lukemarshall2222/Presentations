/* F14 · Bit-blasting and the SAT solver (CBMC) */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, rail, mach, stamp, arrG } = D;
  const CLAUSES = ['(x₁ ∨ ¬x₂ ∨ x₉)', '(¬x₃ ∨ x₄)', '(x₂ ∨ ¬x₇)', '(¬x₁ ∨ x₈)', '(x₅ ∨ x₆ ∨ ¬x₉)', '(¬x₄ ∨ x₂)', '(x₇ ∨ ¬x₅)', '(¬x₆ ∨ x₃)',
    '(x₉ ∨ ¬x₈)', '(¬x₂ ∨ x₁)', '(x₃ ∨ ¬x₆)', '(¬x₉ ∨ x₅)', '(x₄ ∨ ¬x₁)', '(¬x₇ ∨ x₆)', '(x₈ ∨ ¬x₃)', '(¬x₅ ∨ x₇)'];
  const CL = CLAUSES.map((c, i) => [418 + (i % 2) * 118, 128 + Math.floor(i / 2) * 40 + (i % 2) * 18]);
  const GATES = [[290, 150], [290, 230], [290, 310], [350, 190], [350, 270], [350, 350]];
  const MX = 765, MY = 268;
  let seed = 7;
  const bit = () => ((seed = seed * 16807 % 2147483647) % 2 ? '1' : '0');

  G.SCENES.F14 = {
    title: 'Bit-blasting and the SAT solver',
    defaults: { duration: 28, cues: { wires: 2.5, gates: 6, rain: 8, eat: 13, sat: 16, unsat: 22 } },
    svg: () => {
      seed = 7;
      let wires = '', bits = '';
      for (let j = 0; j < 32; j++) {
        wires += `<line class="wire" x1="140" y1="268" x2="262" y2="${112 + j * 10}" stroke="#6aa9ff" stroke-width="1.3" opacity=".75"/>`;
        bits += `<g class="bit">${t(272, 115 + j * 10, bit(), { s: 9, m: 1, c: 'b', w: 700 })}</g>`;
      }
      return `<g id="rail">${rail(G.RAIL[3], [5, 6])}</g>` +
        `<g id="eqRest">${t(560, 300, '= s₀ + i₁', { s: 44, m: 1, c: 'b', w: 700, a: 'middle' })}</g>` +
        `<rect id="s1Box" x="40" y="240" width="100" height="56" rx="10" fill="#6aa9ff" fill-opacity=".14" stroke="#6aa9ff" stroke-width="2"/>` +
        `<g id="s1">${t(90, 277, 's₁', { s: 24, m: 1, c: 'b', w: 700, a: 'middle' })}</g>` +
        `<g id="wires">${wires}</g><g id="bits">${bits}</g>` +
        `<g id="bitsLbl">${t(200, 100, '32 bits', { a: 'middle', s: 15, c: 'b', w: 700 })}</g>` +
        GATES.map(([x, y]) => `<path class="gate" d="M${x} ${y - 16} h14 a16 16 0 0 1 0 32 h-14 z" fill="#6aa9ff" fill-opacity=".15" stroke="#6aa9ff" stroke-width="2"/>`).join('') +
        `<g id="gatesLbl">${t(292, 392, 'an adder, as gates', { s: 14, c: 'd' })}</g>` +
        CLAUSES.map((c, i) => `<g class="cl">${t(CL[i][0], CL[i][1], c, { s: 13, m: 1, c: '#c9ced6' })}</g>`).join('') +
        `<g id="clLbl">${t(535, 470, 'tens of thousands of clauses', { a: 'middle', s: 14, c: 'd' })}</g>` +
        arrG('aIn', 662, MY, 712, MY) +
        `<g id="m">${mach(MX, MY, { l: 'SAT solver' })}</g>` +
        arrG('aSat', 818, 240, 852, 176, 'r') +
        `<g id="satCard">${box(850, 104, 138, 104, 'r', { fill: '#2b1a1f', fo: 1 })}` +
        `<g class="ln">${t(919, 134, 'SAT', { a: 'middle', s: 19, w: 800, c: 'r' })}</g>` +
        `<g class="ln">${t(919, 160, 'counterexample', { a: 'middle', s: 13, c: 'r' })}</g>` +
        `<g class="ln">${t(919, 182, 'step-by-step trace', { a: 'middle', s: 13, c: 'r' })}</g></g>` +
        arrG('aUnsat', 818, 300, 852, 368, 'g') +
        `<g id="stamp">${stamp(919, 402, 'UNSAT', 'g', { s: 21 })}</g>` +
        `<g id="unsatLbl">${t(919, 450, 'verified, within the bound', { a: 'middle', s: 13, c: 'g' })}</g>`;
    },

    build(tl, { $, $$, cue, svg, sfx }) {
      A.fadeIn(tl, $('#rail'), 0, 0.6);

      // zoom in on one variable: the big equation shrinks to s₁ in its box
      A.fadeIn(tl, $('#eqRest'), 0.1, 0.4);
      tl.fromTo($('#s1'), { x: 352, y: 23, scale: 1.85, transformOrigin: '50% 50%', opacity: 0 }, { opacity: 1, duration: 0.4 }, 0.1);
      tl.to($('#eqRest'), { opacity: 0, x: 40, duration: 0.5 }, Math.max(0.9, cue.wires - 1.1));
      tl.to($('#s1'), { x: 0, y: 0, scale: 1, duration: 0.9, ease: 'power3.inOut' }, Math.max(0.9, cue.wires - 1.1));
      A.draw(tl, $('#s1Box'), cue.wires - 0.3, { d: 0.5 });
      sfx('whoosh', Math.max(0.9, cue.wires - 1.1), 0.6);

      // 32 wires fan out, each ending in a bit
      A.draw(tl, $$('.wire'), cue.wires, { d: 0.45, stagger: 0.025 });
      sfx('zap', cue.wires);
      tl.from($$('.bit'), { opacity: 0, scale: 0, transformOrigin: '50% 50%', duration: 0.25, stagger: 0.025, ease: 'back.out(3)' }, cue.wires + 0.35);
      A.fadeUp(tl, $('#bitsLbl'), cue.wires + 1.2);

      // gates
      tl.from($$('.gate'), { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.4, stagger: 0.12, ease: 'back.out(2.5)' }, cue.gates);
      A.fadeUp(tl, $('#gatesLbl'), cue.gates + 0.8);
      [0, 0.24, 0.48].forEach((d, i) => sfx('pop', cue.gates + d, 0.8 - i * 0.15));

      // clause rain
      $$('.cl').forEach((g, i) => tl.from(g, { y: -(CL[i][1] + 40 + (i % 3) * 30), opacity: 0, duration: 0.9, ease: 'bounce.out' }, cue.rain + i * 0.11));
      A.fadeUp(tl, $('#clLbl'), cue.rain + 2.2);
      sfx('patter', cue.rain + 0.4, 0.8);

      // the solver arrives and eats every clause
      const m = $('#m'), e = cue.eat;
      tl.from(m, { x: 200, opacity: 0, duration: 0.7, ease: 'back.out(1.5)' }, e - 0.2);
      A.arrow(tl, $('#aIn'), e + 0.3);
      sfx('whoosh', e - 0.2, 0.6);
      sfx('chomp', e + 0.7);
      $$('.cl').forEach((g, i) => tl.to(g, { x: MX - CL[i][0] - 50, y: MY - CL[i][1], scale: 0.1, opacity: 0, transformOrigin: '50% 50%', duration: 0.45, ease: 'power2.in' }, e + 0.6 + i * 0.05));
      tl.to($('#clLbl'), { opacity: 0, duration: 0.3 }, e + 0.6);
      tl.to(m.querySelector('g'), { scaleY: 0.84, svgOrigin: `${MX} ${MY + 38}`, duration: 0.1, yoyo: true, repeat: 9, ease: 'power1.inOut' }, e + 0.7);
      tl.to(A.pupil(m), { x: -8, duration: 0.18, yoyo: true, repeat: 7 }, e + 0.7);

      // SAT: a trace comes out
      A.arrow(tl, $('#aSat'), cue.sat);
      A.pop(tl, $('#satCard'), cue.sat + 0.35, { from: 0.4 });
      sfx('blip', cue.sat + 0.35);
      sfx('type', cue.sat + 0.75, 0.6);
      $$('#satCard .ln text').forEach((x, i) => A.type(tl, x, cue.sat + 0.7 + i * 0.5, { cps: 34 }));

      // UNSAT: a stamp slams down, the frame shakes
      A.arrow(tl, $('#aUnsat'), cue.unsat);
      tl.from($('#stamp'), { scale: 2.6, opacity: 0, rotation: -18, transformOrigin: '50% 50%', duration: 0.45, ease: 'power4.in' }, cue.unsat + 0.4);
      A.shake(tl, svg.querySelector('.world'), cue.unsat + 0.85, 5);
      sfx('stamp', cue.unsat + 0.8, 1.2);
      A.fadeUp(tl, $('#unsatLbl'), cue.unsat + 1.1);
      tl.to(A.pupil(m), { x: 0, duration: 0.3 }, cue.unsat);
    },
  };
})(window);
