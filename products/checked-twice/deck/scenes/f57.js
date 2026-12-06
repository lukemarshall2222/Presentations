/* F57 · PACEMAKER: more proved, one tested (S12.2)
   The "also proved" card, its three clauses lit in turn as they are spoken; the P8 card on the therapy
   Partition's Resource; then one card outlined amber, not green: tested, not proved, and the bug it found. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.CT;
  const { P, t, box, ecard, badge, g } = D;
  const C1 = 'The instructions the step returns are of the Pace its state has pending; a frame the decoder returns had its CRC;';
  const C2 = 'only a Pace a compare can have delivered is accounted.';
  const hr = id => `<rect id="${id}" x="0" y="0" width="0" height="19" rx="4" fill="${P.g}" fill-opacity=".16"/>`;
  G.SCENES.F57 = {
    title: 'PACEMAKER: more proved, one tested',
    defaults: { duration: 38.48, cues: { p8: 15.04, test: 22.48 } },
    svg: () =>
      g(ecard(40, 64, 920, C1 + '\n' + C2, 'C', { s: 14 }), { id: 'c1' }) +
      g(hr('h1') + hr('h2') + hr('h3'), { id: 'hls' }) +
      g(ecard(40, 164, 920, 'P8 · The PVARP is extended in at most one of two successive cycles: kept as the declared invariant\nof the Resource timing by every Critical Section (pm-hw, three therapy builds, comms, diag).', 'C', { s: 14, as: 'the registers\' behaviour' }), { id: 'c8' }) +
      g(box(40, 300, 920, 150, 'a', { fo: 0.06, sw: 2.5 }), { id: 'tbox' }) +
      g(t(60, 330, 'tested, not proved', { s: 15, c: 'a', w: 800 }), { id: 'tt' }) +
      g(t(60, 358, '"An unconfirmed Chamber has a report to come."', { s: 15, c: 'i', w: 600 }), { id: 'tq' }) +
      g(t(60, 386, 'a randomized test of step against a model of the driver · no violation in ten Modes', { s: 13.5, c: 'p' }), { id: 'tr' }) +
      g(t(60, 412, 'it found finding B52 in the step before the fix: a late ventricular report could leave the atrium unpaced', { s: 13.5, c: 'p' }), { id: 'tb' }) +
      g(badge(60, 422, 'T'), { id: 'tbdg' }) +
      g(N.path('crates/pm-core/tests/unconfirmed_invariant.rs', 120, 437), { id: 'tpath' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 38.48;

      // also proved: the card, its badge
      const e1 = $('#c1 .ec');
      tl.from(e1, { y: 20, opacity: 0, duration: 0.5, ease: 'power2.out' }, 0.05);
      sfx('flip', 0.05, 0.3);
      tl.from(e1.querySelector('.bdg'), { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.35, ease: 'back.out(3)' }, at('proved:', 0.3, 0.48));
      sfx('pop', at('proved:', 0.3, 0.48), 0.25);
      // a highlight steps through the three clauses as each is spoken
      const txt = e1.querySelector('text'), i1 = C1.indexOf(';') + 1, i2 = C1.length, i3 = C1.length + C2.length;
      const place = (id, a, b, y) => {
        const r = $('#' + id);
        try {
          const x0 = txt.getStartPositionOfChar(a).x, x1 = txt.getEndPositionOfChar(b - 1).x;
          r.setAttribute('x', (x0 - 4).toFixed(1)); r.setAttribute('width', (x1 - x0 + 8).toFixed(1)); r.setAttribute('y', y);
        } catch (err) { r.setAttribute('width', 0); }
        return r;
      };
      const by = 64 + 8 + 14; // baseline of the claim's first line
      const placeAll = () => [place('h1', 0, i1, by - 14), place('h2', i1 + 1, i2, by - 14), place('h3', i2, i3, by + 18.2 - 14)];
      const H = placeAll();
      // measure again once the web font is in (the first measure may use the fallback font's widths)
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(placeAll);
      const tH = [at('instructions', 1.3, 1.52), at('frame', 6.5, 6.64), at('only', 9.8, 9.92)];
      H.forEach((r, k) => {
        tl.from(r, { opacity: 0, duration: 0.35, ease: 'power1.out' }, tH[k] - 0.1);
        tl.to(r, { opacity: 0, duration: 0.4 }, k < 2 ? tH[k + 1] - 0.3 : cue.p8 - 0.4);
      });
      A.flash(tl, txt, at('checksum;', 8.5, 8.64), 1.01);
      A.flash(tl, txt, at('delivered.', 13.5, 13.68), 1.01);

      // {p8}: on the hardware side, the declared invariant of a Resource, kept by every Critical Section
      const e8 = $('#c8 .ec'), k8 = [...e8.children];
      tl.from(e8, { y: 20, opacity: 0, duration: 0.5, ease: 'power2.out' }, cue.p8);
      sfx('flip', cue.p8, 0.3);
      tl.from(e8.querySelector('.bdg'), { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.35, ease: 'back.out(3)' }, cue.p8 + 0.5);
      A.flash(tl, e8, at('invariant', 18.2, 18.32), 1.015);
      tl.from(e8.querySelector('.trust'), { y: '-=14', opacity: 0, duration: 0.4, ease: 'bounce.out' }, at('kept', 19.8, 20));
      A.fadeIn(tl, k8[k8.length - 1], at('kept', 19.8, 20) + 0.15, 0.4);
      A.flash(tl, e8, at('section.', 21.3, 21.44), 1.015);

      // {test}: one card outlined amber, not green: tested, not proved
      tl.from($('#tbox'), { x: 60, opacity: 0, duration: 0.55, ease: 'power3.out' }, cue.test);
      sfx('whoosh', cue.test, 0.3);
      tl.from($('#tt'), { x: 60, opacity: 0, duration: 0.55, ease: 'power3.out' }, cue.test + 0.08);
      A.flash(tl, $('#tt'), at('tested:', 23.8, 24), 1.08);
      A.fadeUp(tl, $('#tq'), at('unconfirmed', 25, 25.12), { y: 8 });
      A.fadeUp(tl, $('#tr'), at('randomized', 29.2, 29.36), { y: 8 });
      A.pop(tl, $('#tbdg'), at('test', 29.9, 30.08), { from: 0.3, d: 0.4 });
      sfx('pop', at('test', 29.9, 30.08), 0.25);
      A.flash(tl, $('#tr'), at('ten', 30.9, 31.04), 1.03);
      // it found a real bug, now fixed
      const tBug = at('found', 32.2, 32.4);
      A.fadeUp(tl, $('#tb'), tBug, { y: 8 });
      A.fadeIn(tl, $('#tpath'), tBug + 0.5, 0.5);
      sfx('blip', tBug + 0.6, 0.3);
      tl.to($('#tb text'), { fill: P.a, duration: 0.3 }, at('late', 34.9, 35.04));
      A.flash(tl, $('#tb'), at('unpaced.', 37.6, 37.76) - 0.3, 1.02);

      // idle: the amber outline breathes; the proved cards rest
      A.pulse(tl, $('#tbox rect'), cue.test + 1.2, dur - cue.test - 1.4, { to: 0.6 });
      A.bob(tl, e1.querySelector('.bdg'), 2, 12, 2);
      A.bob(tl, $('#tbdg'), 31, dur - 31.2, 2);
    },
  };
})(window);
