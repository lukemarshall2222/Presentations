/* F14 · One run, one command (S2.2)
   The command types into a terminal; six stage chips light one by one as the narration walks the run
   (build, check; flash, read back, hash ✓; run; read the records; judge); the Rig Report prints, its PASS
   stamp slams and its "run on an earlier binary" ribbon slides in. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.CT;
  const { P, t, box, arr, check, tty, rreport, g } = D;
  const S = [['Build', 's', ['a named declaration', 'variant']], ['Check', 'l', ['Config_Checker', 'Link_Checker']],
    ['Flash · read back', 's', ['hash = the', 'Build_Manifest\'s']], ['Run', 's', ['on the Target,', 'stimulus pulsing']],
    ['Read records', 'ru', ['event mirror · last 512', 'entries · release timing', '· Budget accounts']], ['Judge', 'g', ['rsk-hil: records +', 'capture → steps']]];
  const sx = i => 40 + i * 156;
  G.SCENES.F14 = {
    title: 'One run, one command',
    defaults: { duration: 41.44, cues: { build: 2.16, flash: 9.04, read: 18.64, rep: 35.36 } },
    svg: () =>
      g(tty(40, 60, 920, 54, [[['$ ', 'g'], ['cargo xtask hil --release-timing --short', 'p']]], { s: 15 }), { id: 'term' }) +
      `<g id="cur"><rect x="446" y="92" width="9" height="17" fill="${P.p}" opacity=".8"/></g>` +
      S.map(([l, c, det], i) =>
        g(box(sx(i), 140, 140, 48, c, { l, ls: 14 }), { id: 'sb' + i }) +
        (i ? D.arrG('sa' + i, sx(i) - 15, 164, sx(i) - 2, 164, 'd', { h: 7 }) : '') +
        det.map((s, j) => g(t(sx(i) + 6, 212 + j * 15, s, { s: 12, c: 'p' }), { id: `sd${i}_${j}` })).join('')).join('') +
      g(check(466, 228, 'g', 14), { id: 'hash' }) +
      g(rreport(200, 300, 600, 'hil · release-timing · short', 'PASS', ['periodic Releases at O + kT ......... pass', 'release lag within J_rel ............ pass', 'compares written near the counter ... pass', 'every stimulus pulse answered ....... pass'], { s: 13 }), { id: 'rep' }) +
      g(t(500, 538, 'one rig job at a time', { a: 'middle', s: 13, c: 'd' }), { id: 'one' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 41.44;

      // opening: one command types in; the cursor blinks after it
      A.fadeIn(tl, $$('#term .ttybg, #term circle'), 0, 0.3);
      tl.from($('#term .tr text'), { clipPath: 'inset(0 100% 0 0)', duration: 1.0, ease: 'steps(24)' }, 0.25);
      sfx('type', 0.25, 0.35);
      A.fadeIn(tl, $('#cur'), 1.25, 0.1);
      tl.to($('#cur rect'), { opacity: 0, duration: 0.45, ease: 'steps(1)', yoyo: true, repeat: 2 * Math.floor((dur - 2) / 0.9) - 1 }, 1.4);

      // the stages light in turn: each one brightens as the narration reaches it, the one before settles
      const T = [
        at('builds', cue.build, 2.32) - 0.1,
        at('checks', 5, 6) - 0.1,
        at('flashes', cue.flash, 9.24) - 0.15,
        at('runs.', 16.5, 17.6) - 0.3,
        at('reads', cue.read, 19.52) - 0.6,
        at('judge,', 29, 30) - 0.2,
      ];
      const rect = i => $(`#sb${i} rect`);
      T.forEach((ti, i) => {
        if (i) A.arrow(tl, $('#sa' + i), ti - 0.25, 0.25);
        A.pop(tl, $('#sb' + i), ti, { from: 0.6, d: 0.45 });
        tl.to(rect(i), { attr: { 'fill-opacity': 0.42 }, duration: 0.3 }, ti + 0.2);
        if (i) tl.to(rect(i - 1), { attr: { 'fill-opacity': 0.14 }, duration: 0.5 }, ti + 0.2);
        sfx('pop', ti, 0.25);
      });
      tl.to(rect(5), { attr: { 'fill-opacity': 0.14 }, duration: 0.5 }, cue.rep);
      // details land on the words that name them
      const W = [
        [at('named', cue.build, 3.68), at('variant', cue.build, 4.08)],
        [at('verified', 6, 7.52), at('checkers.', 6, 8.08)],
        [at('hash', cue.flash, 12.24), at('manifest,', cue.flash, 13.2)],
        [at('runs.', 16.5, 17.6), at('runs.', 16.5, 17.6) + 0.3],
        [at('event', cue.read, 23.12), at('entries,', cue.read, 26.32), at('budget', cue.read, 28.32)],
        [at('turns', 30, 31.76), at('capture', 30, 33.68)],
      ];
      W.forEach((ws, i) => ws.forEach((w, j) => A.fadeUp(tl, $(`#sd${i}_${j}`), w - 0.15, { y: 5, d: 0.4 })));
      // the flash read back matches the manifest's hash
      A.pass(tl, $('#hash'), at('exactly', cue.flash, 15.12), sfx);
      // the records stage: the 512-entry ring is named
      A.flash(tl, $('#sd4_0'), at('twelve', cue.read, 25.68), 1.06);

      // rep: the report prints, the stamp slams, the ribbon slides in
      const rep = $('#rep');
      A.fadeUp(tl, [rep.querySelector('.ttybg'), ...rep.querySelectorAll(':scope > circle'), rep.querySelector(':scope > text')], cue.rep, { y: 10, d: 0.45 });
      sfx('whoosh', cue.rep, 0.25);
      A.lines(tl, $$('#rep .pr'), cue.rep + 0.45, { per: 0.32 });
      sfx('type', cue.rep + 0.45, 0.3);
      // the stage chips sweep once as their steps are printed
      [0, 1, 2, 3, 4, 5].forEach(i => A.flash(tl, $('#sb' + i), cue.rep + 0.45 + i * 0.2, 1.06));
      A.stamp(tl, $('#rep .stamp'), at('judged', cue.rep, 37.84) - 0.25, sfx);
      const tRib = at('code,', 37.9, 38.4);
      tl.from($('#rep .rib'), { x: 40, opacity: 0, duration: 0.45, ease: 'power2.out' }, tRib);
      A.fadeIn(tl, $('#one'), tRib + 0.8, 0.5);
      A.pulse(tl, $('#rep .rib'), tRib + 0.7, dur - tRib - 0.8, { to: 0.55 });
    },
  };
})(window);
