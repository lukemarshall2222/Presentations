/* F05 · One chip, mixed importance (S1.4)
   Brake logic and a logger share one chip; the cost staircase grows bar by bar; the wall goes up
   between them, spatial and temporal; then the IronOxide card and its three parts. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.NL;
  const { t, box, pill, line, g } = D;
  const LV = ['A', 'B', 'C', 'D', 'E'];
  const PARTS = ['a kernel', 'code generators', 'a verification toolchain'];
  G.SCENES.F05 = {
    title: 'One chip, mixed importance',
    defaults: { duration: 31.28, cues: { rp: 10.72, io: 20.96 } },
    svg: () =>
      g(box(40, 90, 440, 250, 's', { fo: 0.04 }) + t(52, 112, 'one chip', { s: 12, c: 's' }), { id: 'chipbox' }) +
      g(box(70, 140, 160, 90, 'pa', { l: 'brake logic', ls: 16 }), { id: 'brake' }) + g(pill(105, 240, 'level A', 'pa', { s: 12 }), { id: 'lvA' }) +
      g(box(300, 140, 150, 90, 'pc', { l: 'logger', ls: 16 }), { id: 'logger' }) + g(pill(335, 240, 'level E', 'pc', { s: 12 }), { id: 'lvE' }) +
      LV.map((l, i) => g(box(560 + i * 70, 300 - (5 - i) * 40, 56, (5 - i) * 40, 'a', { fo: 0.15 }), { id: 'bar' + i, cls: 'bar' }) +
        g(t(588 + i * 70, 322, l, { a: 'middle', s: 15, c: 'a', w: 700 }), { id: 'bl' + i })).join('') +
      g(t(735, 90, 'cost of assurance', { a: 'middle', s: 13, c: 'd' }), { id: 'cost' }) +
      g(line(265, 120, 265, 320, 'ru', { sw: 5 }), { id: 'wall' }) +
      g(t(265, 362, 'spatial: memory, peripherals', { a: 'middle', s: 14, c: 'ru', w: 700 }), { id: 'sp' }) +
      g(t(265, 382, 'temporal: processor time', { a: 'middle', s: 14, c: 'ru', w: 700 }), { id: 'tp' }) +
      g(box(40, 420, 920, 90, 'ru', { fo: 0.07 }), { id: 'card' }) +
      g(t(60, 455, 'IronOxide', { s: 26, w: 800 }), { id: 'io' }) +
      PARTS.map((l, i) => g(pill(240 + i * 190, 436, l, 'ru', { s: 14, w: 176 }), { id: 'p' + i })).join('') +
      g(t(60, 490, 'for Rust on the Cortex-M4 · crate prefix rsk', { s: 14, c: 'd', m: 1 }), { id: 'for' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 31.28;

      // opening: one chip, then the two kinds of work on it as they are named
      A.fadeIn(tl, $('#chipbox'), 0.1, 0.5);
      tl.from($('#chipbox rect'), { scale: 0.96, transformOrigin: '50% 50%', duration: 0.6, ease: 'power2.out' }, 0.1);
      const tBrake = at('brake', 3, 4.0) - 0.1, tLog = at('diagnostic', tBrake, 5.36) - 0.1;
      A.pop(tl, $('#brake'), tBrake, { from: 0.7, d: 0.45 });
      A.fadeUp(tl, $('#lvA'), tBrake + 0.3, { y: 8 });
      sfx('pop', tBrake, 0.3);
      A.pop(tl, $('#logger'), tLog, { from: 0.7, d: 0.45 });
      A.fadeUp(tl, $('#lvE'), tLog + 0.3, { y: 8 });
      sfx('pop', tLog, 0.25);
      // "the more important the work, the more it costs": the staircase grows bar by bar, A (tallest) to E
      const tImp = at('important', tLog, 7.44) - 0.3;
      LV.forEach((l, i) => {
        const when = tImp + i * 0.28;
        tl.from($('#bar' + i + ' rect'), { scaleY: 0, svgOrigin: '0 300', duration: 0.5, ease: 'power2.out' }, when);
        A.fadeIn(tl, $('#bl' + i), when + 0.1, 0.3);
      });
      sfx('whoosh', tImp, 0.25);
      A.fadeUp(tl, $('#cost'), at('costs', tImp, 8.96) - 0.1, { y: 6 });
      tl.to($('#bar0 rect'), { attr: { 'fill-opacity': 0.5 }, duration: 0.3, yoyo: true, repeat: 1, ease: 'sine.inOut' }, at('assure', tImp, 9.72));

      // rp: the logger has bugs; the wall goes up before it can reach the brakes
      A.flash(tl, $('#logger'), cue.rp, 1.06);
      A.shake(tl, $$('#logger, #lvE'), at('bugs', cue.rp, 11.6), 4);
      sfx('blip', at('bugs', cue.rp, 11.6), 0.3);
      const tHurt = at('hurt', cue.rp, 13.52) - 0.15;
      tl.from($('#wall line'), { drawSVG: '0% 0%', duration: 0.55, ease: 'power2.out' }, tHurt);
      sfx('door', tHurt + 0.3, 0.35);
      A.flash(tl, $('#brake'), at('memory', tHurt, 14.72), 1.04);
      A.flash(tl, $('#brake'), at('time', tHurt, 15.68), 1.04);
      tl.to($('#wall line'), { attr: { 'stroke-width': 8 }, duration: 0.25, yoyo: true, repeat: 1, ease: 'power1.out' }, at('partitioning', tHurt, 17.6));
      A.fadeUp(tl, $('#sp'), at('spatial', tHurt, 18.64) - 0.1, { y: 8 });
      A.fadeUp(tl, $('#tp'), at('temporal', tHurt, 19.84) - 0.1, { y: 8 });
      A.bob(tl, $$('.bar, [id^=bl]'), 11.0, tHurt - 11.2, 2);

      // io: the IronOxide card rises, its three parts arrive as they are named
      A.fadeUp(tl, $('#card'), cue.io, { y: 20, d: 0.6 });
      A.pop(tl, $('#io'), cue.io + 0.15, { from: 0.8, d: 0.5 });
      sfx('whoosh', cue.io, 0.3);
      [['kernel', 22.08], ['generators', 23.68], ['verification', 24.48]].forEach(([w, fb], i) => {
        const when = at(w, cue.io, fb) - 0.15;
        A.pop(tl, $('#p' + i), when, { from: 0.6, d: 0.45 });
        sfx('pop', when, 0.22);
      });
      A.fadeUp(tl, $('#for'), at('rust', cue.io, 29.04) - 0.2, { y: 6 });
      A.pulse(tl, $('#wall'), 20.3, at('rust', cue.io, 29.04) - 20.6, { to: 0.6 });
      A.bob(tl, $('#io'), 26.0, dur - 26.2, 2);
    },
  };
})(window);
