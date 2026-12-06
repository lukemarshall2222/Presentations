/* F45 · It refuses what it should, and says what it did (S10.2)
   The declaration's line runs through three gates (accept, own_accept, plan_check), each lighting as it is named;
   a bad declaration is stopped at a gate with nothing emitted; the derives comparison; the card and what is not proved. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.CT;
  const { P, t, box, arr, cross, ecard, g } = D;
  const gate = (id, x, name, what) => g(`<rect x="${x}" y="80" width="14" height="110" rx="4" fill="${P.l}"/>`, { id: id + 'R' }) +
    g(t(x + 7, 214, name, { a: 'middle', s: 14, m: 1, c: 'l', w: 700 }) + t(x + 7, 234, what, { a: 'middle', s: 12, c: 'p' }), { id: id + 'L' });
  const NP = ['the parsing', 'the validation pass\'s diagnostics', 'the emitted text', '→ the Config_Checker reads it back'];
  G.SCENES.F45 = {
    title: 'It refuses what it should, and says what it did',
    defaults: { duration: 43.68, cues: { stop: 25.2, derive: 28.64, not: 35.68 } },
    svg: () =>
      g(box(40, 112, 110, 46, 'l', { l: 'declaration', ls: 13 }), { id: 'decl' }) +
      `<circle id="pkt" cx="152" cy="120" r="5" fill="${P.g}" opacity="0"/>` +
      gate('g1', 250, 'accept', 'numeric conditions') +
      gate('g2', 480, 'own_accept', 'names · peripherals · lines ·\nResources · gating order · chains') +
      gate('g3', 710, 'plan_check', 'disjoint · aligned · inside\nmemory · nothing below a stack') +
      g(arr(152, 120, 860, 120, 'g', { sw: 2 }), { id: 'ok' }) +
      g(t(880, 125, 'emitted', { s: 13, c: 'g', w: 700 }), { id: 'emitted' }) +
      g(arr(152, 150, 470, 150, 'r', { sw: 2 }), { id: 'bad' }) +
      g(cross(500, 156, 'r', 26), { id: 'x' }) +
      g(t(520, 160, 'nothing emitted', { s: 13, c: 'r', w: 700 }), { id: 'nothing' }) +
      g(box(40, 290, 600, 56, 'l', { fo: 0.06 }) + t(56, 314, 'derives: what was derived is what was declared, field by field', { s: 13.5, c: 'l', w: 700 }), { id: 'der' }) +
      g(t(56, 334, 'one-sided: never refusing a correct derivation is shown by runs', { s: 12, c: 'd' }), { id: 'der2' }) +
      g(ecard(40, 370, 600, 'Nothing is emitted for a configuration outside the stated\nconditions; what is derived is what was declared.', 'XVLM', { s: 14 }), { id: 'card' }) +
      g(box(670, 290, 290, 160, 'd', { fo: 0.04, dash: 1 }) + t(686, 316, 'not proved', { s: 14, c: 'd', w: 700 }), { id: 'np' }) +
      NP.map((s, i) => g(t(686, 342 + i * 16.3, s, { s: 13, c: 'd' }), { id: 'np' + i })).join(''),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 43.68;

      // opening: the declaration, three dim gates waiting
      A.pop(tl, $('#decl'), 0.2, { from: 0.7 });
      sfx('pop', 0.2, 0.3);
      ['#g1R', '#g2R', '#g3R'].forEach((s, k) => tl.from($(s), { scaleY: 0, svgOrigin: `0 190`, duration: 0.45, ease: 'back.out(1.6)' }, 2.6 + k * 0.15));
      tl.set(['#g1R', '#g2R', '#g3R'].map($), { opacity: 0.3 }, 0);

      // the green line runs through the gates, each lighting as it is named
      const line = $('#ok line'), head = $('#ok polygon');
      tl.set(line, { drawSVG: '0% 0%' }, 0);
      tl.set(head, { opacity: 0 }, 0);
      const tg = [at('numeric', 4, 5.28), at('ownership', 6, 7.56), at('memory', 13, 14.64)];
      const fr = [0.15, 0.478, 0.806];
      tl.to(line, { drawSVG: '0% 13%', duration: 0.8, ease: 'power1.inOut' }, tg[0] - 0.9);
      tg.forEach((tt, k) => {
        if (k) tl.to(line, { drawSVG: `0% ${fr[k] * 100 - 2}%`, duration: 0.8, ease: 'power1.inOut' }, tt - 0.9);
        tl.to($(`#g${k + 1}R`), { opacity: 1, duration: 0.25 }, tt);
        A.flash(tl, $(`#g${k + 1}R`), tt, 1.18);
        A.fadeUp(tl, $(`#g${k + 1}L`), tt, { y: 8, d: 0.5 });
        sfx('tick', tt, 0.35);
      });
      // "names, peripherals, interrupt lines, resources, a gating order": the ownership list flickers along
      A.glow(tl, $('#g2L text:nth-child(2)'), at('peripherals', 8, 8.96), { from: 0.45, d: 0.35, repeat: 4 });
      // each gate a proved checker: the line passes through to "emitted"
      const tEach = at('each', 19, 19.84);
      ['#g1R', '#g2R', '#g3R'].forEach((s, k) => A.flash(tl, $(s), tEach + k * 0.18, 1.15));
      const tTrue = at('true', 21, 22.24);
      tl.to(line, { drawSVG: '0% 100%', duration: 0.7, ease: 'power1.inOut' }, tTrue - 0.6);
      tl.to(head, { opacity: 1, duration: 0.15 }, tTrue + 0.05);
      A.pop(tl, $('#emitted'), tTrue + 0.1, { from: 0.6, d: 0.4 });
      sfx('ding', tTrue + 0.15, 0.4);

      // {stop}: a bad declaration runs into own_accept and is stopped; nothing emitted
      A.flash(tl, $('#decl'), cue.stop, 1.08);
      A.draw(tl, $('#bad line'), cue.stop + 0.1, { d: 0.75, ease: 'power2.in' });
      tl.from($('#bad polygon'), { opacity: 0, duration: 0.12 }, cue.stop + 0.75);
      const tHit = cue.stop + 0.85;
      A.fail(tl, $('#x'), tHit, sfx);
      A.shake(tl, $('#g2R'), tHit, 3);
      A.fadeUp(tl, $('#nothing'), at('nothing', cue.stop, 27.44) - 0.1, { y: 6, d: 0.4 });

      // {derive}: the comparison after generation
      A.slideIn(tl, $('#der'), cue.derive, { x: -40, d: 0.6 });
      sfx('whoosh', cue.derive, 0.25);
      A.glow(tl, $('#der text'), at('field', cue.derive, 34.0), { from: 0.4, d: 0.25, repeat: 4 });
      A.fadeIn(tl, $('#der2'), cue.derive + 1.6, 0.6);

      // {not}: the card, then what is not proved, item by item as it is said
      A.fadeUp(tl, $('#card'), cue.not, { y: 20, d: 0.6 });
      sfx('flip', cue.not, 0.35);
      tl.from($$('#card .bdg'), { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.3, ease: 'back.out(3)', stagger: 0.12 }, cue.not + 0.4);
      A.fadeIn(tl, $('#np'), cue.not + 0.5, 0.5);
      const tNP = [at('parser', cue.not, 37.28), at('error', cue.not, 38.16), at('emitted', cue.not, 39.28), at('config', cue.not, 40.88)];
      tNP.forEach((tt, k) => A.slideIn(tl, $('#np' + k), tt - 0.1, { x: -10, d: 0.4 }));

      // idle: a packet travels the green line from the declaration to "emitted", over and over
      const p0 = tTrue + 0.6, legs = Math.floor((dur - 0.3 - p0) / 2.2);
      tl.set($('#pkt'), { opacity: 0.9 }, p0);
      tl.fromTo($('#pkt'), { attr: { cx: 152 } }, { attr: { cx: 846 }, duration: 2.2, ease: 'none', repeat: legs - 1, immediateRender: false }, p0);
      tl.set($('#pkt'), { opacity: 0 }, p0 + legs * 2.2);
      A.pulse(tl, $('#x'), tHit + 1.2, dur - tHit - 1.6, { to: 0.5 });
    },
  };
})(window);
