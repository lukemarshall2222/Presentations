/* F43 · Three doors, open (S9 · outro)
   Bookend: a quick reprise of F01 (the function, six ticks, four billion inputs), which sinks away as
   the three doors from F02 rise. Each door swings open on its verb to show its Meeting Point mini.
   The closing line holds for ~3 s of silence. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, code, nl, mp1, mp2, mp3, P } = D;
  const SUM_TO = ['fn sum_to(n: u32) -> u32 {', '    let mut s = 0;', '    let mut i = 0;', '    while i < n { i += 1; s += i; }', '    s', '}'];
  const DY = 90; // door top
  const DOORS = [
    [135, 'mc', 'model checkers', 'search for a\ncounterexample', () => mp1(135 + 84, 196, 0.32)],
    [435, 'dv', 'deductive verifiers', 'discharge\nobligations', () => mp2(435 + 85, 196, 0.31)],
    [735, 'pa', 'proof assistants', 'construct\na proof', () => mp3(735 + 80, 196, 0.32)],
  ];
  // the door from the draw kit, split into frame / inside / leaf so the leaf can swing
  const doorParts = ([x, c, fam, verb, mini], i) => {
    const C = P[c];
    return `<g class="door" id="door${i}">` +
      `<rect class="frame" x="${x}" y="${DY}" width="130" height="200" rx="8" fill="#0d0f13" stroke="${C}" stroke-width="3"/>` +
      `<g class="inside"><rect x="${x + 4}" y="${DY + 4}" width="122" height="192" rx="6" fill="${C}" fill-opacity=".08"/>` +
      `<g class="mini">${mini()}</g>` +
      `<polygon points="${x + 3},${DY + 3} ${x + 34},${DY + 20} ${x + 34},${DY + 184} ${x + 3},${DY + 197}" fill="${C}" fill-opacity=".45"/></g>` +
      `<g class="leaf"><rect x="${x + 7}" y="${DY + 7}" width="116" height="186" rx="6" fill="${C}" fill-opacity=".22"/>` +
      `<rect x="${x + 20}" y="${DY + 22}" width="90" height="70" rx="4" fill="none" stroke="${C}" stroke-opacity=".5" stroke-width="2"/>` +
      `<rect x="${x + 20}" y="${DY + 108}" width="90" height="70" rx="4" fill="none" stroke="${C}" stroke-opacity=".5" stroke-width="2"/>` +
      `<circle cx="${x + 110}" cy="${DY + 100}" r="5" fill="${C}"/></g>` +
      `<g class="fam">${t(x + 65, DY + 230, fam, { a: 'middle', c, s: 15, w: 600 })}</g>` +
      `<g class="verb">${t(x + 65, DY + 230, verb, { a: 'middle', c, s: 16, w: 700 })}</g></g>`;
  };

  G.SCENES.F43 = {
    title: 'Three doors, open',
    defaults: { duration: 21, cues: { doors: 7.8, d1: 10.5, d2: 12.4, d3: 14.1, line: 15.7 } },
    svg: () =>
      `<g id="reprise"><g id="code">${code(60, 96, SUM_TO, { s: 15 })}</g>` +
      [0, 1, 3, 6, 10, 15].map((v, i) => `<g class="tick">${t(560, 122 + i * 28, `sum_to(${i}) = ${v}`, { m: 1, s: 15 })}${t(760, 122 + i * 28, '✓', { s: 17, c: 'g', w: 800 })}</g>`).join('') +
      `<g id="line">${nl(60, 370, 880, { ticks: 24 })}</g>` +
      `<g id="specks">${nl(60, 370, 880, { ticks: 0, m: [0.001, 0.003, 0.005, 0.007, 0.009, 0.011].map(f => [f, '', 'g', 3]) }).replace(/<line[^>]*\/>/g, '')}</g>` +
      `<g id="ends">${t(60, 404, '0', { s: 14, c: 'd' })}${t(940, 404, '4,294,967,295', { a: 'end', s: 14, c: 'd' })}</g>` +
      `<g id="count">${t(500, 456, '6 tested · 4,294,967,296 possible inputs', { a: 'middle', s: 22, w: 700 })}</g></g>` +
      DOORS.map(doorParts).join('') +
      `<g id="close">${t(500, 450, 'Three ways to trust code.', { a: 'middle', s: 34, w: 800 })}</g>` +
      `<g id="sub">${t(500, 492, 'search · discharge · construct', { a: 'middle', s: 17, c: 'd', w: 600 })}</g>`,

    build(tl, { $, $$, cue, at, sfx, n }) {
      // reprise of the cold open
      tl.from($('#code'), { y: 20, opacity: 0, duration: 0.6, ease: 'power2.out' }, 0.2);
      sfx('type', 0.3, 0.35);
      const six = at('six', 0, 2.2);
      tl.from($$('.tick'), { x: 24, opacity: 0, duration: 0.3, stagger: 0.12, ease: 'back.out(2)' }, six - 0.1);
      sfx('pop', six, 0.45);
      const fb = at('four', six, six + 2.4);
      A.draw(tl, $$('#line line'), fb - 0.2, { d: 0.5, stagger: 0.01 });
      tl.from($$('#specks circle'), { scale: 0, transformOrigin: '50% 50%', duration: 0.25, stagger: 0.05 }, fb + 0.2);
      A.fadeIn(tl, $('#ends'), fb + 0.3, 0.4);
      A.fadeUp(tl, $('#count'), at('checked', fb, fb + 2) - 0.3);
      sfx('whoosh', fb - 0.2, 0.4);

      // the reprise sinks away; the three doors rise, closed
      const d0 = cue.doors;
      tl.to($('#reprise'), { y: 60, opacity: 0, duration: 0.7, ease: 'power2.in' }, d0 - 0.6);
      $$('.door').forEach((d, i) => {
        tl.from(d, { y: 60, opacity: 0, duration: 0.7, ease: 'back.out(1.6)' }, d0 + i * 0.15);
        tl.set(d.querySelector('.verb'), { opacity: 0 }, 0);
      });
      sfx('whoosh', d0, 0.6);

      // each door swings open on its verb
      ['d1', 'd2', 'd3'].forEach((k, i) => {
        const o = cue[k], d = $(`#door${i}`), x = DOORS[i][0];
        tl.to(d.querySelector('.leaf'), { scaleX: 0.18, skewY: -6, svgOrigin: `${x + 3} ${DY + 100}`, duration: 0.45, ease: 'power2.in' }, o - 0.1);
        tl.to(d.querySelector('.leaf'), { opacity: 0, duration: 0.15 }, o + 0.3);
        tl.from(d.querySelector('.mini'), { scale: 0.3, opacity: 0, transformOrigin: '50% 50%', duration: 0.55, ease: 'back.out(2)' }, o + 0.25);
        tl.to(d.querySelector('.fam'), { opacity: 0, y: -8, duration: 0.25 }, o);
        tl.to(d.querySelector('.verb'), { opacity: 1, duration: 0.3 }, o + 0.15);
        tl.from(d.querySelector('.verb'), { y: 10, duration: 0.4, ease: 'power2.out' }, o + 0.15);
        sfx('door', o, 0.7);
        sfx('pop', o + 0.3, 0.4);
        A.bob(tl, d.querySelector('.mini'), o + 0.9, 6, 2);
      });

      // closing line, a glow around each frame, then hold in silence
      const l = cue.line;
      A.fadeUp(tl, $('#close'), l, { y: 18, d: 0.8 });
      A.fadeIn(tl, $('#sub'), l + 1.2, 0.8);
      tl.to($$('.frame'), { attr: { 'stroke-width': 5 }, duration: 0.3, yoyo: true, repeat: 1, stagger: 0.15 }, l + 0.6);
      sfx('chime', l + 0.5, 0.8);
      tl.to({}, { duration: 0.01 }, (n ? n.duration : this.defaults.duration - 3) + 3);
    },
  };
})(window);
