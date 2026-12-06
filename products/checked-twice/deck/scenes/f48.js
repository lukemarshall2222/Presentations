/* F48 · On the rig: stack painting, and a checker caught (S10.5)
   The --stack Rig Report: the stacks are painted, the app runs, the painted use (amber) grows toward the
   Link_Checker's bound and stays under it; PASS, the ribbon. Then the nightly campaign's red finding. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.CT;
  const { P, t, box, line, rreport, g, e } = D;
  const BARS = [['measure · Kernel main stack', 2268, 3928, '2,268 of 3,928'], ['stress short · Kernel main stack', 1268, 4576, '1,268 of 4,576'], ['stress short · part1 Partition', 176, 280, '176 of 280']];
  // the kit's bound() bar, split into addressable parts, with a painted-pattern layer under the fill
  const bar = (k, x, y, w, val, max, l, v) => {
    const f = Math.min(1, val / max);
    return `<g class="bnd" id="b${k}">` +
      g(`<rect x="${x}" y="${y}" width="${w}" height="10" rx="5" fill="#2a2f39"/>` + t(x, y - 7, l, { s: 12, c: 'd' }), { id: `b${k}track` }) +
      `<rect id="b${k}paint" x="${x}" y="${y}" width="${w}" height="10" rx="5" fill="url(#f48paint)"/>` +
      `<rect class="bfill" id="b${k}fill" x="${x}" y="${y}" width="${D.n1(w * f)}" height="10" rx="5" fill="${P.a}"/>` +
      g(line(x + w, y - 5, x + w, y + 15, 'i', { sw: 2 }) + t(x + w + 6, y + 9, 'bound', { s: 11.5, c: 'i' }), { id: `b${k}bound` }) +
      g(t(x + w * f, y + 26, v, { a: f > 0.8 ? 'end' : 'middle', s: 11.5, c: 'a', w: 700 }), { id: `b${k}val` }) + '</g>';
  };
  const L = ['the nightly campaign: the verification job, then the hour-long timing and stress runs',
    '2026-11-27: caught the Link_Checker\'s decoder under-counting a class of stack frames by ',
    'and the main-stack bound on four rig builds. ',
    'Campaigns on 2026-11-18, 11-27 and 12-04 each failed on something they then led to fixing.'];
  const nl = (i, inner) => `<text id="n${i}" x="42" y="${D.n1(354 + i * 18.23)}" font-size="13.5" fill="${P.i}" font-weight="500">${inner}</text>`;
  G.SCENES.F48 = {
    title: 'On the rig: stack painting, and a checker caught',
    defaults: { duration: 34, cues: { night: 15.08 } },
    svg: () =>
      `<defs><pattern id="f48paint" width="7" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="3" height="10" fill="${P.s}" opacity=".45"/></pattern></defs>` +
      g(rreport(30, 54, 940, 'cargo xtask hil --stack', 'PASS', [], { h: 250, date: 'stress short 2026-12-04' }), { id: 'rep' }) +
      BARS.map(([l, v, b, s], i) => bar(i, 300, 108 + i * 58, 440, v, b, l, s)).join('') +
      g(t(46, 280, 'deepest use seen ≤ the Link_Checker\'s bound, in every region', { s: 13, c: 'g' }), { id: 'ok' }) +
      `<g id="night">` + box(30, 330, 940, 130, 'r', { fo: 0.1, rx: 4 }) +
      nl(0, e(L[0])) + nl(1, e(L[1]) + `<tspan id="n1b" fill="${P.r}" font-weight="700">about 1,700 bytes,</tspan>`) +
      nl(2, e(L[2]) + `<tspan id="n2b" fill="${P.g}" font-weight="700">Both fixed.</tspan>`) + nl(3, e(L[3])) + '</g>',
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 34;

      // opening: the report panel, its title typed
      A.fadeIn(tl, [$('#rep .ttybg'), ...$$('#rep > circle')], 0.1, 0.4);
      A.typeRow(tl, $('#rep'), 0.3, { d: 0.7, steps: 23 });
      sfx('type', 0.3, 0.3);
      [0, 1, 2].forEach(k => {
        A.fadeIn(tl, $(`#b${k}track`), 0.5 + k * 0.12, 0.4);
        A.fadeIn(tl, $(`#b${k}bound`), 0.7 + k * 0.12, 0.4);
      });
      // "painted with a pattern before the run": the pattern sweeps along each stack
      const tPaint = at('painted', 1, 1.92) - 0.1;
      [0, 1, 2].forEach(k => tl.from($(`#b${k}paint`), { scaleX: 0, svgOrigin: `300 0`, duration: 0.8, ease: 'power1.inOut' }, tPaint + k * 0.1));
      sfx('patter', tPaint, 0.25);
      // "read back after": the painted use (amber) grows toward the bound, slowing as it nears it, staying under
      const tRead = at('read', 3.5, 4.16);
      [0, 1, 2].forEach(k => tl.from($(`#b${k}fill`), { scaleX: 0, svgOrigin: `300 0`, duration: 1.6, ease: 'power3.out' }, tRead + k * 0.15));
      // "the deepest use seen is a lower bound": the readings land
      const tDeep = at('deepest', 5, 5.92);
      [0, 1, 2].forEach(k => A.fadeUp(tl, $(`#b${k}val`), tDeep + k * 0.12, { y: 6, d: 0.4 }));
      // "the link checker's bound is an upper bound": the bound markers flash
      const tUp = at('upper', 10, 11.2);
      [0, 1, 2].forEach(k => A.flash(tl, $(`#b${k}bound`), tUp - 0.2 + k * 0.1, 1.25));
      // "they must never cross, and they don't": the verdict line, PASS, the ribbon
      A.fadeUp(tl, $('#ok'), at('never', 12, 12.8) - 0.2, { y: 8, d: 0.5 });
      A.stamp(tl, $('#rep .stamp'), at('don\'t', 13.5, 14.24) - 0.3, sfx);
      tl.from($('#rep .rib'), { x: 40, opacity: 0, duration: 0.45, ease: 'power2.out' }, at('don\'t', 13.5, 14.24) + 0.25);

      // {night}: the nightly campaign's finding slides in, in red, its lines arriving as they are said
      tl.from($('#night rect'), { y: 30, opacity: 0, duration: 0.55, ease: 'power2.out' }, cue.night);
      sfx('whoosh', cue.night, 0.3);
      // "the checkers are checked too": the Link_Checker's bound markers are put to the test
      [0, 1, 2].forEach(k => A.flash(tl, $(`#b${k}bound`), cue.night + 0.5 + k * 0.1, 1.25));
      A.fadeIn(tl, $('#n0'), at('in', cue.night, 17.52) - 0.1, 0.45);
      tl.from($('#n1'), { fillOpacity: 0, duration: 0.45 }, at('caught', cue.night, 22.32) - 0.1);
      tl.from($('#n1b'), { fillOpacity: 0, duration: 0.3 }, at('seventeen', cue.night, 26.6) - 0.1);
      sfx('blip', at('seventeen', cue.night, 26.6), 0.35);
      A.shake(tl, $('#night'), at('seventeen', cue.night, 26.6), 3);
      tl.from($('#n2'), { fillOpacity: 0, duration: 0.4 }, at('bytes', cue.night, 27.52) + 0.3);
      tl.from($('#n2b'), { fillOpacity: 0, duration: 0.3 }, at('fixed', cue.night, 28.8) - 0.1);
      sfx('ding', at('fixed', cue.night, 28.8), 0.35);
      A.fadeIn(tl, $('#n3'), at('each', 29, 29.8) - 0.1, 0.45);

      // idle: the verdict line breathes; the fills shimmer lightly
      A.pulse(tl, $('#ok'), 15.6, dur - 16.0, { to: 0.6 });
      [0, 1, 2].forEach(k => A.pulse(tl, $(`#b${k}fill`), 6.4 + k * 0.3, cue.night - 6.8, { to: 0.7 }));
    },
  };
})(window);
