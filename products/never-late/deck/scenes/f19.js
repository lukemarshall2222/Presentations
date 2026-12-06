/* F19 · What that buys, and what it costs (S5.5)
   Four green property cards, two at a time, each ✓ landing as it is named; the small ladder whose bar is BASEPRI
   rises; the lock / unprivileged notes; then the amber cost line. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.NL;
  const { t, box, check, ladder, g } = D;
  const card = (id, x, y, h, s) => g(box(x, y, 440, 74, 'g', { fo: 0.07 }) + t(x + 16, y + 30, h, { s: 17, w: 700 }) + t(x + 16, y + 55, s, { s: 13, c: 'p' }) +
    t(x + 424, y + 62, 'Verus', { a: 'end', s: 11, c: 'g' }), { id }) + g(check(x + 412, y + 32), { id: id + 'k' });
  const LO = { h: 22, w: 160 };
  const small = s => s.replace(/font-size="13"/g, 'font-size="11"');
  const ceilOnly = () => small((/<g class="ceil"[\s\S]*?<\/g>/.exec(ladder(110, 300, Object.assign({ ceil: 5, cl: 'BASEPRI' }, LO))) || [''])[0]);

  G.SCENES.F19 = {
    title: 'What that buys, and what it costs',
    defaults: { duration: 39.36, cues: { stack: 14.56, hw: 22.4, cost: 32.64 } },
    svg: () =>
      card('c1', 40, 80, 'bounded blocking', 'at most one Critical Section: the B term') + card('c2', 520, 80, 'no deadlock', 'a Job never waits for a lock') +
      card('c3', 40, 170, 'no lock queues', 'lock never blocks') + card('c4', 520, 170, 'Jobs nest like a stack', 'hence "Stack Resource Policy"') +
      g(ceilOnly(), { id: 'ceil' }) +
      g(small(ladder(110, 300, LO)), { id: 'lad' }) +
      g(t(450, 330, 'lock = a supervisor call that raises BASEPRI;\nunlock restores it', { s: 14, c: 'p' }), { id: 'n1' }) +
      g(t(450, 380, 'Task bodies are unprivileged: they can\'t touch it', { s: 14, c: 'ru', w: 700 }), { id: 'n2' }) +
      g(N.cap('The cost: a long Critical Section in a low Task delays every high Task that shares the Resource.', 'a', 500), { id: 'cap' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 39.36;

      // opening: the first two cards, then their ✓s as each property is named; "proven" lights the Verus tags
      A.fadeUp(tl, $('#c1'), 0.15, { y: 12 });
      A.fadeUp(tl, $('#c2'), 0.35, { y: 12 });
      sfx('whoosh', 0.15, 0.25);
      tl.to($$('#c1 text:last-of-type, #c2 text:last-of-type'), { opacity: 0.3, duration: 0.3, yoyo: true, repeat: 3, ease: 'sine.inOut' }, at('proven', 3, 3.28));
      A.flash(tl, $('#c1'), at('blocking', 5.5, 6.08), 1.03);
      A.pass(tl, $('#c1k'), at('section', 7.5, 8.16), sfx);
      A.flash(tl, $('#c2'), at('deadlock', 11, 11.6), 1.03);
      A.pass(tl, $('#c2k'), at('lock', 13, 13.76) - 0.1, sfx);

      // stack: the next two cards; ✓ on "never blocks" and on "stack"
      A.fadeUp(tl, $('#c3'), cue.stack, { y: 12 });
      A.fadeUp(tl, $('#c4'), cue.stack + 0.2, { y: 12 });
      sfx('whoosh', cue.stack, 0.25);
      A.pass(tl, $('#c3k'), at('blocks', 16.5, 17.04), sfx);
      A.pass(tl, $('#c4k'), at('stack', 19, 19.6), sfx);
      A.bob(tl, $$('#c1, #c2, #c1k, #c2k'), 1.0, cue.stack - 1.4, 1.5);

      // hw: the small ladder; on "base-priority register" its bar (BASEPRI) rises and the rungs under it grey out
      A.draw(tl, $$('#lad .ladder > line'), cue.hw, { d: 0.5 });
      A.fadeIn(tl, $$('#lad .rung'), cue.hw + 0.15, 0.3);
      tl.from($$('#lad .rung'), { x: -8, duration: 0.3, ease: 'power2.out', stagger: 0.04 }, cue.hw + 0.15);
      const tUp = at('base-priority', 23.5, 24.24);
      A.ceilUp(tl, $('#ceil .ceil'), tUp, sfx, { d: 0.8 });
      tl.to($$('#lad .rung').filter(r => +r.dataset.l <= 5).map(r => r.querySelector('line')), { opacity: 0.45, duration: 0.4 }, tUp + 0.5);
      A.fadeUp(tl, $('#n1'), at('a', 25.5, 26.08), { y: 8, d: 0.5 });
      tl.to($('#ceil rect'), { opacity: 0.45, duration: 0.25, yoyo: true, repeat: 3, ease: 'sine.inOut' }, at('raises', 27.5, 28.16));
      A.fadeUp(tl, $('#n2'), at('task', 28.8, 29.2), { y: 8, d: 0.5 });
      A.shake(tl, $('#n2'), at('touch', 31, 31.68), 3);

      // cost: the amber line
      A.fadeUp(tl, $('#cap'), cue.cost, { y: 10, d: 0.6 });
      sfx('pop', cue.cost, 0.25);
      A.flash(tl, $('#cap'), at('delays', 36, 36.24), 1.04);
      A.pulse(tl, $('#ceil rect'), cue.cost + 0.4, dur - cue.cost - 0.6, { to: 0.5 });
    },
  };
})(window);
