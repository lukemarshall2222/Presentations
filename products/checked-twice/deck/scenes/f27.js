/* F27 · The pulse that was missed (S5.5)
   The first hour run's report: a long analyzer trace scrolls by (a clock rolls up to 587.879 s) and stops on
   the one stimulus pulse with no answer under it; it turns red, the FAIL stamp stays. Every Kernel-side check passed.
   On {open}: analysed, the Kernel changed, passed since; the pulse stays recorded as an open observation,
   and its red marks keep pulsing. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM;
  const { t, rreport, ribbon, g, P } = D;
  const K = 40; // pulses scrolled past before the missed one comes into view

  // the two analyzer channels: stimulus (D6) every 128 px, response (D0) 20 px later; pulse k = 3 (x 524) has no answer
  const stim = () => { let d = `M${140 - 128 * (K + 2) - 60} 150`; for (let k = -K - 2; k <= 6; k++) { const x = 140 + 128 * k; d += ` H${x} V126 H${x + 8} V150`; } return d + ' H1040'; };
  const resp = () => { let d = `M${140 - 128 * (K + 2) - 60} 220`; for (let k = -K - 2; k <= 6; k++) { if (k === 3) continue; const x = 160 + 128 * k; d += ` H${x} V196 H${x + 40} V220`; } return d + ' H1040'; };

  const idle = (tl, el, vars, start, end, leg = 0.8) => {
    const n = Math.max(2, 2 * Math.round((end - start) / (2 * leg)));
    tl.to(el, Object.assign({ duration: (end - start) / n, yoyo: true, repeat: n - 1, ease: 'sine.inOut' }, vars), start);
  };

  G.SCENES.F27 = {
    title: 'The pulse that was missed',
    defaults: { duration: 24.08, cues: { open: 15.12 } },
    svg: () =>
      `<defs><clipPath id="f27clip"><rect x="80" y="112" width="822" height="118"/></clipPath></defs>` +
      g(rreport(40, 50, 920, 'hour run 1 · 2026-11-01', 'FAIL', [], { rib: false, h: 210 }) + ribbon(952, 252, '2026-11-01'), { id: 'rep' }) +
      g(`<text x="840" y="74" font-size="13" fill="${P.d}" text-anchor="end" class="mono" xml:space="preserve">t = 0.000 s</text>`, { id: 'clock' }) +
      g(t(60, 154, 'D6', { s: 12, m: 1, c: 'a' }) + t(60, 224, 'D0', { s: 12, m: 1, c: 'pa' }), { id: 'chans' }) +
      `<g clip-path="url(#f27clip)"><g id="trace"><path d="${stim()}" fill="none" stroke="${P.a}" stroke-width="2"/><path d="${resp()}" fill="none" stroke="${P.pa}" stroke-width="2"/></g></g>` +
      g(`<path d="M516 150 H524 V126 H532 V150 H540" fill="none" stroke="${P.r}" stroke-width="3.5" stroke-linejoin="round"/>`, { id: 'redp' }) +
      g(`<rect x="516" y="182" width="50" height="48" rx="6" fill="none" stroke="${P.r}" stroke-width="2.5" stroke-dasharray="5 4"/>`, { id: 'box' }) +
      g(t(541, 250, '587.879 s: no answer', { a: 'middle', s: 13, c: 'r', w: 700 }), { id: 'when' }) +
      g(t(60, 296, '1 of 203,333 pulses not answered', { s: 18, c: 'r', w: 700 }), { id: 'one' }) +
      g(t(60, 324, 'every Kernel-side check: pass', { s: 15, c: 'g' }), { id: 'kern' }) +
      g(D.box(60, 360, 880, 90, 'r', { fo: 0.1, rx: 4 }), { id: 'nbox' }) +
      g(t(72, 384, 'analysed · the Kernel changed · the run has passed since', { s: 15 }), { id: 'n1' }) +
      g(t(72, 404.3, 'that one pulse stays recorded as an open observation', { s: 15 }), { id: 'n2' }) +
      g(`<circle class="halo" cx="920" cy="380" r="9" fill="none" stroke="${P.r}" stroke-width="2"/><circle cx="920" cy="380" r="9" fill="${P.r}"/>`, { id: 'dot' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 24.08;

      // the report of the first hour run, its ribbon, its channels
      A.fadeIn(tl, [$('#rep .ttybg'), ...$$('#rep > circle'), $('#rep > text')], 0.1, 0.4);
      A.slideIn(tl, $('#rep .rib'), 0.6, { x: 30 });
      A.fadeIn(tl, $('#chans'), 0.5, 0.4);

      // the long trace scrolls by while the run clock rolls up to 587.879 s, then stops on the missed pulse
      const s0 = 0.7, s1 = at('unanswered', 7, 8.88) - 0.2, sd = s1 - s0;
      tl.from($('#trace'), { x: 128 * K, duration: sd, ease: 'power2.inOut' }, s0);
      A.fadeIn(tl, $('#clock'), s0, 0.3);
      const clk = $('#clock text'), st = { p: 0 };
      tl.fromTo(st, { p: 0 }, { p: 1, duration: sd, ease: 'power2.inOut', immediateRender: false,
        onUpdate: () => { clk.textContent = `t = ${(st.p * 587.879).toFixed(3)} s`; } }, s0);
      tl.set(st, { p: 0 }, 0);
      sfx('patter', s0 + 0.2, 0.25);

      // failed one step
      A.stamp(tl, $('#rep .stamp'), at('failed', 4, 4.92), sfx);
      A.fadeUp(tl, $('#one'), at('one', 6, 6.48), { y: 8 });

      // the missed pulse: red, boxed, timed
      const un = s1 + 0.2;
      A.fail(tl, $('#redp'), un, sfx);
      A.pop(tl, $('#box rect'), un + 0.15, { from: 1.6, d: 0.4, ease: 'power2.out' });
      tl.to(clk, { fill: P.r, duration: 0.3 }, un);
      A.fadeUp(tl, $('#when'), at('nine', un, 9.92), { y: 6 });
      A.fadeUp(tl, $('#kern'), at('every', 12, 12.56), { y: 8 });
      sfx('ding', at('passed', 13, 14.0), 0.25);

      // {open}: the note writes itself; the record stays red
      A.fadeIn(tl, $('#nbox'), cue.open, 0.4);
      const typ = (el, a, d) => tl.from(el.querySelector('text'), { clipPath: 'inset(0 100% 0 0)', duration: d, ease: 'steps(40)' }, a);
      typ($('#n1'), at('analysed', cue.open, 15.44) - 0.1, at('since', cue.open, 18.72) - at('analysed', cue.open, 15.44) + 0.2);
      sfx('type', cue.open + 0.3, 0.25);
      const th = at('that', 19, 19.92);
      typ($('#n2'), th, at('observation', th, 23.4) - th - 0.6);
      A.pop(tl, $('#dot'), at('stays', th, 21.12), { d: 0.4 });
      sfx('blip', at('stays', th, 21.12), 0.3);
      const halo = $('#dot .halo'), h0 = at('stays', th, 21.12) + 0.4;
      tl.fromTo(halo, { attr: { r: 9 }, opacity: 0.9 }, { attr: { r: 22 }, opacity: 0, duration: 0.9, ease: 'power1.out', repeat: Math.max(0, Math.floor((dur - 0.2 - h0) / 0.9) - 1), immediateRender: false }, h0);
      tl.set(halo, { opacity: 0 }, 0);

      // idle: the missed pulse's marks keep breathing, red
      idle(tl, [$('#box'), $('#redp')], { opacity: 0.45 }, un + 1.2, dur - 0.25, 0.8);
    },
  };
})(window);
