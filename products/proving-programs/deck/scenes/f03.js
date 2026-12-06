/* F03 · Five stages every tool shares */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, mach, stamp, arrG } = D;
  const SUM_TO = ['fn sum_to(n: u32) -> u32 {', '    let mut s = 0;', '    let mut i = 0;', '    while i < n { i += 1; s += i; }', '    s', '}'];

  G.SCENES.F03 = {
    title: 'Five stages every tool shares',
    defaults: { duration: 19, cues: { prog: 4.6, prop: 6.2, q: 7.8, eng: 9.9, verdict: 11.7, inside: 13.7 } },
    svg: () =>
      // the program arrives as real code, then becomes the "Program" box
      `<g id="src"><rect x="300" y="150" width="340" height="168" rx="10" fill="#1b1f27" stroke="#343a46" stroke-width="1.5"/>` +
      SUM_TO.map((l, i) => t(316, 178 + i * 23, l, { s: 14, m: 1, c: 'b' })).join('') + '</g>' +
      `<g id="spec">${box(345, 360, 310, 50, 'a', { l: '2·s == n·(n+1)', ls: 20, lm: 1 })}</g>` +
      `<g id="bProg">${box(60, 150, 180, 70, 'b', { l: 'Program' })}</g>` +
      `<g id="bProp">${box(60, 300, 180, 70, 'a', { l: 'Property' })}</g>` +
      arrG('a1', 240, 185, 326, 232) + arrG('a2', 240, 335, 326, 272) +
      `<g id="bQ">${box(330, 212, 180, 80, 'k', { l: 'Question' })}</g>` +
      `<circle id="pk1" cx="240" cy="185" r="6" fill="#6aa9ff"/><circle id="pk2" cx="240" cy="335" r="6" fill="#ffbf5e"/>` +
      arrG('a3', 512, 252, 600, 252) +
      `<g id="eng">${mach(665, 252, { c: 'd', l: 'Engine' })}</g>` +
      `<circle id="pk3" cx="512" cy="252" r="7" fill="#ebe7e0"/>` +
      arrG('a4', 722, 252, 790, 252) +
      `<g id="verdict">${stamp(875, 252, 'VERDICT', 'i', { s: 18 })}</g>` +
      `<g id="steps">${t(500, 470, 'represent  →  represent  →  combine  →  engine  →  report', { a: 'middle', s: 18, c: 'd' })}</g>` +
      `<g id="cap">${t(500, 512, 'What differs is what goes inside each box.', { a: 'middle', s: 22, w: 700 })}</g>` +
      [[150, 140], [150, 290], [420, 202], [665, 196], [875, 214]].map(([x, y]) => `<g class="q">${t(x, y, '?', { a: 'middle', s: 24, c: 'a', w: 800 })}</g>`).join(''),

    build(tl, { $, $$, cue, at, sfx }) {
      // code and spec are on screen while the five things are announced
      tl.from($('#src'), { y: 20, opacity: 0, duration: 0.6, ease: 'power2.out' }, 0.2);
      tl.from($('#spec'), { y: 20, opacity: 0, duration: 0.6, ease: 'power2.out' }, 0.7);
      A.bob(tl, $('#src'), 1.2, cue.prog - 1.6, 2);

      // represent the program: the code shrinks into the Program box
      const p = cue.prog;
      tl.to($('#src'), { x: 60 - 300, y: 150 - 150, scale: 0.45, svgOrigin: '300 150', opacity: 0, duration: 0.8, ease: 'power3.inOut' }, p);
      A.pop(tl, $('#bProg'), p + 0.55, { from: 0.6 });
      sfx('whoosh', p, 0.6);

      // represent the property: the spec flies into the Property box
      const q0 = cue.prop;
      tl.to($('#spec'), { x: 60 - 345, y: 300 - 360, scale: 0.58, svgOrigin: '345 360', opacity: 0, duration: 0.8, ease: 'power3.inOut' }, q0);
      A.pop(tl, $('#bProp'), q0 + 0.55, { from: 0.6 });
      sfx('whoosh', q0, 0.6);

      // combine them into a question: both feed packets into it
      const c = cue.q;
      A.arrow(tl, $('#a1'), c, 0.35);
      A.arrow(tl, $('#a2'), c + 0.1, 0.35);
      tl.from([$('#pk1'), $('#pk2')], { opacity: 0, duration: 0.1 }, c + 0.35);
      tl.to($('#pk1'), { attr: { cx: 326, cy: 232 }, duration: 0.5, ease: 'power1.in' }, c + 0.35);
      tl.to($('#pk2'), { attr: { cx: 326, cy: 272 }, duration: 0.5, ease: 'power1.in' }, c + 0.35);
      tl.to([$('#pk1'), $('#pk2')], { opacity: 0, duration: 0.1 }, c + 0.85);
      A.pop(tl, $('#bQ'), c + 0.75, { from: 0.5 });
      sfx('pop', c + 0.8, 0.7);

      // hand it to an engine
      const e = cue.eng;
      tl.from($('#eng'), { x: 120, opacity: 0, duration: 0.7, ease: 'back.out(1.6)' }, e);
      A.arrow(tl, $('#a3'), e + 0.4, 0.35);
      tl.from($('#pk3'), { opacity: 0, duration: 0.1 }, e + 0.75);
      tl.to($('#pk3'), { attr: { cx: 640 }, duration: 0.45, ease: 'power1.in' }, e + 0.75);
      tl.to($('#pk3'), { opacity: 0, duration: 0.1 }, e + 1.15);
      tl.to($('#eng g'), { scaleY: 0.88, svgOrigin: '665 290', duration: 0.1, yoyo: true, repeat: 5 }, e + 1.2);
      tl.to(A.pupil($('#eng')), { x: -8, duration: 0.18, yoyo: true, repeat: 5 }, e + 1.2);
      sfx('chomp', e + 1.15, 0.5);

      // report the verdict
      const v = cue.verdict;
      A.arrow(tl, $('#a4'), v, 0.3);
      tl.from($('#verdict'), { scale: 2.4, opacity: 0, rotation: -14, transformOrigin: '50% 50%', duration: 0.4, ease: 'power4.in' }, v + 0.3);
      sfx('stamp', v + 0.68, 0.9);
      A.fadeUp(tl, $('#steps'), v + 1);

      // what goes inside each box? five question marks
      const i0 = cue.inside;
      A.fadeUp(tl, $('#cap'), i0);
      const qs = $$('.q'), when = at('INSIDE', i0, i0 + 3.6);
      tl.from(qs, { y: 12, scale: 0, opacity: 0, transformOrigin: '50% 100%', duration: 0.4, stagger: 0.12, ease: 'back.out(3)' }, when);
      [0, 1, 2, 3, 4].forEach(k => sfx('pop', when + k * 0.12, 0.4));
      tl.to(qs, { y: -4, duration: 0.6, yoyo: true, repeat: 3, ease: 'sine.inOut', stagger: 0.1 }, when + 0.8);
    },
  };
})(window);
