/* F08 · What IronOxide adds (S2.4)
   Three badges, each filled on its cue (spatial, temporal, generated configuration, the last written out
   phrase by phrase); the RTIC comparison card; then the Profile chip, PR-01 … PR-39. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.NL;
  const { t, box, pill, g } = D;
  const B = [
    [80, 'pa', 'Spatial partitioning', 'every Job runs unprivileged, behind the MPU'],
    [180, 'a', 'Temporal partitioning', 'Budgets enforced, MITs enforced'],
    [280, 'l', 'Generated, cross-checked configuration', 'one declaration in · independent checkers · Verus · Creusot · a proven Analyzer'],
  ];
  G.SCENES.F08 = {
    title: 'What IronOxide adds',
    defaults: { duration: 38.96, cues: { temp: 10.8, gen: 15.92, rtic: 24.8, prof: 32.48 } },
    svg: () =>
      B.map(([y, c, h, s], i) => g(box(40, y, 600, 84, c, { fo: 0.08 }), { id: 'bb' + i, cls: 'bb' }) +
        g(t(60, y + 34, h, { s: 20, w: 800, c }), { id: 'bh' + i }) + g(t(60, y + 62, s, { s: 15, c: 'p' }), { id: 'bs' + i })).join('') +
      g(box(670, 80, 290, 284, 's', { fo: 0.06 }) + t(690, 112, 'closest relative: RTIC', { s: 16, w: 700 }), { id: 'rtic' }) +
      g(t(690, 142, 'same: interrupt controller as\nscheduler, ceilings by masking', { s: 14, c: 'p' }), { id: 'same' }) +
      g(t(690, 212, 'different:', { s: 14, c: 'a', w: 700 }), { id: 'diffh' }) +
      g(['· unprivileged Jobs', '· a Kernel above every ceiling', '· generated, checked config'].map((l, i) => t(690, 236 + i * 17.5, l, { s: 14, c: 'p' })).join(''), { id: 'diff' }) +
      g(pill(40, 400, 'PR-01 … PR-39', 'r', { s: 16, m: 1 }), { id: 'pr' }) +
      g(t(220, 421, 'the Profile: you\'ll meet these numbers in error messages', { s: 15, c: 'd' }), { id: 'prt' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 38.96;

      // opening: three empty badges; they tick off on "three things"; the first fills on "spatial"
      A.fadeIn(tl, $$('.bb'), 0.2, 0.5);
      tl.from($$('.bb rect'), { scaleX: 0.92, transformOrigin: '0% 50%', duration: 0.6, ease: 'power2.out', stagger: 0.15 }, 0.2);
      sfx('whoosh', 0.2, 0.25);
      const tThree = at('three', 2, 3.2);
      $$('.bb').forEach((b, i) => A.flash(tl, b, tThree + i * 0.2, 1.02));
      const tSp = at('spatial', tThree, 4.56) - 0.05;
      A.slideIn(tl, $('#bh0'), tSp, { x: -16 });
      sfx('pop', tSp, 0.25);
      A.fadeUp(tl, $('#bs0'), at('every', tSp, 6.32) - 0.1, { y: 8 });
      tl.to($('#bb0 rect'), { attr: { 'fill-opacity': 0.22 }, duration: 0.3, yoyo: true, repeat: 1, ease: 'sine.inOut' }, at('protection', tSp, 9.44));

      // temp: the second badge fills
      A.slideIn(tl, $('#bh1'), cue.temp, { x: -16 });
      sfx('pop', cue.temp, 0.25);
      A.fadeUp(tl, $('#bs1'), at('enforces', cue.temp, 13) - 0.1, { y: 8 });
      tl.to($('#bb1 rect'), { attr: { 'fill-opacity': 0.22 }, duration: 0.3, yoyo: true, repeat: 1, ease: 'sine.inOut' }, at('rates', cue.temp, 15.04));

      // gen: the third badge; its line writes itself phrase by phrase (right-inset % still hidden after each)
      A.slideIn(tl, $('#bh2'), cue.gen, { x: -16 });
      sfx('pop', cue.gen, 0.25);
      const s2 = $('#bs2 text');
      tl.set(s2, { clipPath: 'inset(0 100% 0 0)' }, 0);
      [['declaration', 18.16, 77], ['independent', 20.16, 47.5], ['kernel', 21.92, 24.5], ['analysis', 22.56, 0]].forEach(([w, fb, right]) =>
        tl.to(s2, { clipPath: `inset(0 ${right}% 0 0)`, duration: 0.45, ease: 'power1.out' }, at(w, cue.gen, fb) - 0.1));
      sfx('type', at('declaration', cue.gen, 18.16) - 0.1, 0.2);
      A.bob(tl, $$('#bh0, #bh1'), cue.gen + 0.6, cue.rtic - cue.gen - 0.8, 2);

      // rtic: the side card slides in; the same, then the different
      A.slideIn(tl, $('#rtic'), cue.rtic, { x: 30, d: 0.55 });
      sfx('whoosh', cue.rtic, 0.25);
      A.fadeUp(tl, $('#same'), at('same', cue.rtic, 27.76) - 0.15, { y: 8 });
      const tBut = at('but', cue.rtic, 29.68) - 0.1;
      A.fadeUp(tl, $('#diffh'), tBut, { y: 8 });
      A.lines(tl, $$('#diff text'), tBut + 0.35, { per: 0.3 });
      tl.to($('#rtic rect'), { attr: { stroke: D.P.a }, duration: 0.3, yoyo: true, repeat: 1 }, at('privilege', tBut, 31.36));

      // prof: the Profile chip, then what it is; it twitches on "error messages"
      A.pop(tl, $('#pr'), cue.prof, { from: 0.5, d: 0.45 });
      sfx('pop', cue.prof, 0.3);
      A.fadeUp(tl, $('#prt'), at('profile', cue.prof, 33.84) - 0.1, { y: 8 });
      const tErr = at('error', cue.prof, 37.96);
      A.shake(tl, $('#pr'), tErr, 4);
      sfx('blip', tErr, 0.3);
      A.pulse(tl, $('#rtic'), cue.prof + 0.4, dur - cue.prof - 0.6, { to: 0.7 });
      A.bob(tl, $('#prt'), cue.prof + 2.2, tErr - cue.prof - 2.3, 2);
    },
  };
})(window);
