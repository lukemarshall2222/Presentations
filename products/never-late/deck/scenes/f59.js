/* F59 · Never late (S16, the last frame)
   The three motifs draw on (a Timeline, the Ladder, the Memory Map); the closing line as it is spoken; each clause of
   the recap wakes its motif (the Timeline plays, the Ceiling Bar rises, the walls light); the amber box of cheap
   checks; the title card lands and holds ~1.5 s after the narration. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM;
  const { t, box, g, TL, ladder, memmap } = D;
  const PAL = D.P;
  const T = TL({ x: 40, y: 80, w: 300, t0: 0, t1: 20, lanes: [['H', 'pa'], ['L', 'pc']], lh: 40, tick: 5, lw: 30 });
  const rooms = [{ l: 'part0', h: 34, c: 'pa', lit: 1 }, { l: 'part1', h: 34, c: 'pc', dim: 1 }, { l: 'part2', h: 34, c: 'pb', dim: 1 }, { l: 'Kernel', h: 34, c: 'ru', dim: 1 }];
  const L1 = ['schedule with the interrupt controller · ', 'replace the mutex with a ceiling · ', 'wall with the MPU and the Budget'];
  const L2 = ['generate from one declaration · ', 'check it again, independently'];
  const CMD = ['cargo xtask check · ', 'cargo xtask gen --check · ', 'cargo test -p rsk-gen -p xtask · ', 'cargo xtask qemu'];
  const spans = (cls, parts) => parts.map(s => `<tspan class="${cls}" fill-opacity="1">${D.e(s)}</tspan>`).join('');

  G.SCENES.F59 = {
    title: 'Never late',
    defaults: { duration: 23.36, cues: { model: 2.8, cmds: 16.08, title: 19.76 } },
    svg: () =>
      // the three motifs, small
      g(T.axis(), { id: 'axis' }) +
      g(T.rel(1, 0) + T.rel(0, 6), { id: 'rels' }) +
      g(T.job(1, 0, 6) + T.job(0, 6, 10) + T.job(1, 10, 14), { id: 'jobs' }) +
      g(T.dl(0, 16), { id: 'dl' }) +
      g(ladder(420, 70, { h: 18, w: 140, ceil: 5, cl: 'ceiling' }).replace(/font-size="13"/g, 'font-size="11"'), { id: 'lad' }) +
      g(memmap(720, 70, rooms, { w: 220 }), { id: 'mm' }) +
      // the recap
      g(t(500, 290, 'Restrict the program until it has a model.', { a: 'middle', s: 18, w: 700 }), { id: 'l0' }) +
      `<text x="500" y="318" font-size="14" fill="${PAL.p}" text-anchor="middle" font-weight="500">${spans('s1', L1)}</text>` +
      `<text x="500" y="344" font-size="14" fill="${PAL.l}" text-anchor="middle" font-weight="500">${spans('s2', L2)}</text>` +
      // the cheap checks
      g(box(80, 370, 840, 50, 'a', { fo: 0.06 }), { id: 'cbox' }) +
      `<text x="500" y="401" font-size="12" fill="${PAL.a}" text-anchor="middle" font-weight="500" class="mono" xml:space="preserve">${spans('cm', CMD)}</text>` +
      // the title card
      g(t(500, 490, 'Never Late', { a: 'middle', s: 48, w: 800 }), { id: 'title' }) +
      g(t(500, 522, 'Rust on a Cortex-M4 that can show it meets every deadline', { a: 'middle', s: 15, c: 'd' }), { id: 'sub' }),
    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = n ? n.duration : 23.36;
      const fade = (el, tt, d = 0.4) => tl.from(el, { attr: { 'fill-opacity': 0 }, duration: d, ease: 'power1.out' }, tt);

      // opening: the three motifs draw on
      A.draw(tl, $$('#axis line'), 0.1, { d: 0.5, stagger: 0.02 });
      A.fadeIn(tl, $$('#axis text'), 0.3, 0.4);
      const lad = $('#lad .ladder');
      A.draw(tl, [...lad.children].filter(e => e.tagName === 'line'), 0.3, { d: 0.5 });
      A.draw(tl, $$('#lad .rung line'), 0.4, { d: 0.35, stagger: 0.05 });
      A.fadeIn(tl, $$('#lad .rung text'), 0.5, 0.4);
      tl.from($$('#mm .room'), { opacity: 0, x: 16, duration: 0.4, ease: 'power2.out', stagger: 0.1 }, 0.55);
      sfx('whoosh', 0.1, 0.3);

      // the closing line, as it is spoken
      A.fadeUp(tl, $('#l0'), 0.6, { y: 10, d: 0.6 });
      A.flash(tl, $('#l0'), at('model.', 1, 1.92) - 0.05, 1.04);

      // model: each clause wakes its motif
      const s1 = $$('.s1'), s2 = $$('.s2');
      const ic = Math.max(cue.model, at('interrupt', cue.model, 3.12) - 0.15);
      fade(s1[0], ic);
      sfx('flip', ic, 0.2);
      // the interrupt controller schedules: L runs, H's Release preempts it, L resumes; the deadline is met
      const when = A.play(tl, $('#jobs'), ic + 0.1, { rate: 9 });
      const rels = $$('#rels .rel');
      A.rel(tl, rels[0], when(0), sfx, 0.2);
      A.rel(tl, rels[1], when(6), sfx, 0.2);
      A.fadeIn(tl, $('#dl'), when(15), 0.3);
      // the ceiling replaces the mutex: the Ceiling Bar rises
      const ce = at('ceiling', ic, 5.28);
      fade(s1[1], ce - 0.15);
      A.ceilUp(tl, $('#lad .ceil'), ce, sfx);
      // the MPU and the Budget build the walls: part0's room lights, the others' walls flash
      const mp = at('m-p-u', ce, 7.52);
      fade(s1[2], mp - 0.15);
      A.flash(tl, $('#mm .room[data-i="0"]'), mp, 1.05);
      tl.to($$('#mm .room rect'), { attr: { 'stroke-width': 4 }, duration: 0.25, yoyo: true, repeat: 1, stagger: 0.08 }, at('walls.', mp, 9.52) - 0.2);
      sfx('door', at('walls.', mp, 9.52) - 0.1, 0.25);
      A.pulse(tl, $('#lad .ceil rect'), ce + 0.8, at('generate', mp, 10.8) - ce - 1, { to: 0.5 });
      // generate from one declaration; check it again, independently
      const ge = at('generate', mp, 10.8);
      fade(s2[0], ge - 0.15);
      sfx('flip', ge - 0.15, 0.2);
      const ck = at('check', ge, 13.6);
      fade(s2[1], ck - 0.15);
      A.pulse(tl, $('#mm .room[data-i="0"] rect'), ge + 0.4, cue.cmds - ge - 0.5, { to: 0.5 });

      // cmds: the amber box, its four commands one after another
      A.pop(tl, $('#cbox'), cue.cmds, { from: 0.9, d: 0.45 });
      sfx('pop', cue.cmds, 0.3);
      $$('.cm').forEach((s, k) => fade(s, cue.cmds + 0.25 + k * 0.38, 0.3));
      sfx('type', cue.cmds + 0.25, 0.25);
      const fo = at('four', cue.cmds, 18.16);
      A.flash(tl, $('#cbox'), fo, 1.03);

      // title: Never Late lands; the subtitle under it; a glow on "never late"; hold ~1.5 s after the narration ends
      const ti = cue.title;
      tl.from($('#title'), { scale: 0.75, opacity: 0, transformOrigin: '50% 50%', duration: 0.7, ease: 'back.out(1.6)' }, ti);
      sfx('chime', ti + 0.05, 0.4);
      A.fadeUp(tl, $('#sub'), ti + 0.6, { y: 8 });
      A.pulse(tl, $('#cbox rect'), fo + 0.6, ti - fo - 0.7, { to: 0.5 });
      const nl = at('never', ti, 22.48);
      A.flash(tl, $('#title'), nl, 1.05);
      sfx('shimmer', nl, 0.3);
      A.pulse(tl, $('#sub'), nl + 0.6, dur + 1.4 - nl - 0.6, { to: 0.55 });
      tl.to({}, { duration: 0.01 }, dur + 1.4);
    },
  };
})(window);
