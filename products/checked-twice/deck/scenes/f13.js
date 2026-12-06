/* F13 · The bench (S2.1)
   Three boards pop, their probes and USB lines draw to the host; the analyzer and its eight channels;
   the stimulus wire P1.01 → GPIOTE draws and pulses travel up it; the response and the mirror reach the
   analyzer and the D0 / D6 traces scroll; the 64 MHz units note. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.CT;
  const { P, t, box, pill, line, devboard, analyzer, g } = D;
  const X1 = 1500; // traces are drawn long and scroll left through a fixed window (740..908)
  function d6() { let d = 'M740 228'; for (let x = 760; x < X1; x += 56) d += ` H${x} V214 H${x + 6} V228`; return d + ` H${X1}`; }
  function d0() { let d = 'M740 268', hi = false; for (let x = 780; x < X1; x += 56) { hi = !hi; d += ` H${x} V${hi ? 254 : 268}`; } return d + ` H${X1}`; }
  const RATE = 35; // px of trace per second of video: one D6 pulse every 1.6 s
  G.SCENES.F13 = {
    title: 'The bench',
    defaults: { duration: 33.84, cues: { la: 7.2, stim: 10.16, trace: 20.4, units: 27.04 } },
    svg: () =>
      `<defs><mask id="f13mk" maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="563">` +
      `<path id="mk1" d="M358 108 L790 108" stroke="#fff" stroke-width="8" fill="none"/>` +
      `<path id="mk2" d="M358 358 L940 358 L940 150" stroke="#fff" stroke-width="8" fill="none"/>` +
      `<path id="mk3" d="M240 330 L240 300 L520 262" stroke="#fff" stroke-width="8" fill="none"/></mask>` +
      `<clipPath id="f13c6"><rect id="c6" x="738" y="204" width="172" height="32"/></clipPath>` +
      `<clipPath id="f13c0"><rect id="c0" x="738" y="244" width="172" height="32"/></clipPath></defs>` +
      // the stimulus wire and its pulse sit under the Target, whose label is knocked out over the wire
      g(`<line x1="175" y1="330" x2="175" y2="172" stroke="${P.a}" stroke-width="3"/>`, { id: 'wire' }) +
      `<g id="dot"><circle cx="175" cy="330" r="9" fill="${P.a}" opacity=".3"/><circle cx="175" cy="330" r="4.5" fill="${P.a}"/></g>` +
      g(devboard(90, 80, 'Target · runs the Application', { w: 170, h: 90 }).replace(/<text /g, '<text paint-order="stroke" stroke="#16181d" stroke-width="6" stroke-linejoin="round" '), { id: 'tgt' }) +
      g(devboard(90, 330, 'Stimulus · hil-stimulus', { w: 170, h: 90 }), { id: 'stm' }) +
      g(`<g opacity=".4">${devboard(330, 452, 'spare · not wired', { w: 130, h: 54 })}</g>`, { id: 'spare' }) +
      g(box(790, 70, 170, 80, 's', { fo: 0.1, l: 'host', ls: 15 }) + t(875, 136, 'probe-rs', { a: 'middle', s: 12, c: 'd', m: 1 }), { id: 'host' }) +
      g(pill(290, 96, 'J-Link', 's', { s: 12, h: 24 }), { id: 'j1' }) + g(pill(290, 346, 'J-Link', 's', { s: 12, h: 24 }), { id: 'j2' }) +
      g(pill(480, 466, 'J-Link', 's', { s: 12, h: 24, op: 0.4 }), { id: 'j3' }) +
      g(line(262, 108, 290, 108, 's') + line(262, 358, 290, 358, 's'), { id: 'short' }) +
      `<g mask="url(#f13mk)">` + line(358, 108, 790, 108, 's', { dash: 1 }) + line(358, 358, 940, 358, 's', { dash: 1 }) + line(940, 358, 940, 150, 's', { dash: 1 }) +
      `<path d="M240 330 L240 300 L520 262" fill="none" stroke="${P.a}" stroke-width="2" stroke-dasharray="5 4"/></g>` +
      g(analyzer(520, 200, { w: 150, h: 70, live: [0, 6] }), { id: 'la' }) +
      g(t(186, 240, 'P1.01 → GPIOTE', { s: 13, c: 'a', w: 700, m: 1 }), { id: 'wl1' }) + g(t(186, 258, 'releases pulse', { s: 12, c: 'd' }), { id: 'wl2' }) +
      g(`<path d="M262 150 L520 240" fill="none" stroke="${P.pa}" stroke-width="2.5"/>`, { id: 'p0' }) + g(t(386, 168, 'P1.10 → D0', { s: 13, c: 'pa', w: 700, m: 1 }), { id: 'l0' }) +
      g(t(330, 300, 'mirror → D6', { s: 13, c: 'a', m: 1 }), { id: 'l6' }) +
      g(t(710, 222, 'D6', { s: 12, c: 'a', m: 1 }), { id: 'n6' }) + g(t(710, 262, 'D0', { s: 12, c: 'pa', m: 1 }), { id: 'n0' }) +
      `<g clip-path="url(#f13c6)"><g id="tr6"><path d="${d6()}" fill="none" stroke="${P.a}" stroke-width="2"/></g></g>` +
      `<g clip-path="url(#f13c0)"><g id="tr0"><path d="${d0()}" fill="none" stroke="${P.pa}" stroke-width="2"/></g></g>` +
      g(box(580, 430, 380, 56, 'a', { fo: 0.06 }), { id: 'ubox' }) + g(t(770, 464, '64 MHz: 64 cycles = 1 µs', { a: 'middle', s: 18, c: 'a', w: 700 }), { id: 'ut' }) +
      g(N.path('probe-rs 0.32.0 · sigrok-cli 0.7.2', 580, 510), { id: 'upath' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 33.84;

      // opening: three boards, a J-Link on each, the USB lines to the host
      A.pop(tl, $('#tgt'), at('three', 0, 0.8), { from: 0.6 });
      A.pop(tl, $('#stm'), 1.3, { from: 0.6 });
      A.pop(tl, $('#spare'), 1.8, { from: 0.6 });
      sfx('pop', 0.8, 0.3);
      const tJ = at('J-Link', 3, 4.96);
      A.draw(tl, $$('#short line'), tJ - 0.35, { d: 0.3 });
      A.pop(tl, $('#j1'), tJ - 0.1, { from: 0.5, d: 0.4 });
      A.pop(tl, $('#j2'), tJ + 0.05, { from: 0.5, d: 0.4 });
      A.pop(tl, $('#j3'), tJ + 0.2, { from: 0.5, d: 0.4 });
      A.pop(tl, $('#host'), at('probe', tJ, 5.84) - 0.2, { from: 0.6 });
      A.draw(tl, $('#mk1'), tJ + 0.6, { d: 0.6 });
      A.draw(tl, $('#mk2'), tJ + 0.75, { d: 0.7 });
      sfx('whoosh', tJ + 0.6, 0.25);

      // la: the logic analyzer, its eight channels; D0 and D6 are live
      A.pop(tl, $('#la'), cue.la + 0.2, { from: 0.6 });
      sfx('pop', cue.la + 0.2, 0.3);
      const tEight = at('eight', cue.la, 8.88);
      tl.from($$('#la circle'), { scale: 0, transformOrigin: '50% 50%', duration: 0.25, ease: 'back.out(3)', stagger: 0.06 }, tEight - 0.15);
      [0, 6].forEach(k => A.flash(tl, $$('#la circle')[k], tEight + 0.5, 1.6));

      // stim: the Target runs the Application; the Stimulus board drives pulses in through P1.01
      A.flash(tl, $('#tgt'), cue.stim + 0.3, 1.05);
      const tSt = at('stimulus', cue.stim, 13.36);
      A.flash(tl, $('#stm'), tSt, 1.05);
      const tW = at('pulses', tSt, 14.64) - 0.2;
      tl.from($('#wire line'), { drawSVG: '100% 100%', duration: 0.6, ease: 'power1.inOut' }, tW);
      sfx('zap', tW, 0.25);
      A.fadeUp(tl, $('#wl1'), at('pin', tW, 16.16) - 0.15, { y: 6 });
      A.fadeUp(tl, $('#wl2'), at('releases', tW, 17.84) - 0.15, { y: 6 });

      // pulses run up the wire, one every 1.6 s, timed so each reaches the Target as a D6 pulse enters the trace window
      const t0 = cue.trace, dot = $('#dot');
      tl.set(dot, { opacity: 0 }, 0);
      for (let k = -3; ; k++) {
        const ts = t0 + 0.071 + 1.6 * k;
        if (ts < tW + 0.7) continue;
        if (ts + 0.55 > dur - 0.1) break;
        tl.set(dot, { opacity: 1, y: 0 }, ts);
        tl.to(dot, { y: -158, duration: 0.5, ease: 'power1.in' }, ts);
        tl.set(dot, { opacity: 0 }, ts + 0.5);
        A.flash(tl, $('#tgt rect:nth-of-type(2)'), ts + 0.48, 1.12);
      }

      // trace: the response pin to D0, the mirror to D6; both traces scroll
      const tT = at('toggles', t0, 21.44) - 0.2;
      A.draw(tl, $('#p0 path'), tT, { d: 0.6 });
      A.fadeUp(tl, $('#l0'), tT + 0.4, { y: 6 });
      const tRec = at('records,', tT, 23.68) - 0.3;
      A.fadeIn(tl, $('#n0'), tRec, 0.3);
      tl.from($('#c0'), { attr: { width: 0 }, duration: 0.8, ease: 'power1.out' }, tRec);
      const tMi = at('mirror', tRec, 25.28) - 0.2;
      A.draw(tl, $('#mk3'), tMi, { d: 0.6 });
      A.fadeUp(tl, $('#l6'), tMi + 0.3, { y: 6 });
      A.fadeIn(tl, $('#n6'), tMi + 0.5, 0.3);
      tl.from($('#c6'), { attr: { width: 0 }, duration: 0.8, ease: 'power1.out' }, tMi + 0.5);
      sfx('blip', tRec, 0.2);
      tl.to($$('#tr6, #tr0'), { x: -RATE * (dur - t0), duration: dur - t0, ease: 'none' }, t0);

      // units: 64 MHz, so 64 cycles are one microsecond
      A.pop(tl, $('#ubox'), cue.units, { from: 0.8, d: 0.4 });
      A.fadeIn(tl, $('#upath'), cue.units + 0.3, 0.5);
      const ut = $('#ut text'), tMHz = at('sixty-four', cue.units, 29.48), tCyc = at('sixty-four', tMHz + 0.5, 31.2);
      tl.fromTo(ut, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 66% 0 0)', duration: 0.5, ease: 'power1.out' }, tMHz - 0.1);
      tl.to(ut, { clipPath: 'inset(0 0% 0 0)', duration: 0.8, ease: 'power1.out' }, tCyc - 0.1);
      sfx('pop', tMHz, 0.25);
      A.flash(tl, $('#ubox'), tCyc + 0.9, 1.04);
    },
  };
})(window);
