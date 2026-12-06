/* F19 · Over a whole run (S4.3)
   Five Kernel states play as a run: idle → lock A → lock B → unlock B → unlock A; each state's
   ceiling gauge steps from the level before it. Then green restore arcs join each lock to its unlock
   and carry the level it found across; Verus (ghost history) and Lean (induction) chips; two cards. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.CT;
  const { P, t, box, arr, g, badge, ecard } = D;
  const S = [['idle', 0], ['lock A', 4], ['lock B', 6], ['unlock B', 4], ['unlock A', 0]];
  const sx = i => 60 + i * 182, U = 13.7;
  const state = ([op, c], i) => `<g class="st" data-i="${i}">` + box(sx(i), 120, 140, 150, 'ru', { fo: 0.05 }) + t(sx(i) + 70, 146, op, { a: 'middle', s: 14, m: 1, c: 'p' }) +
    `<rect x="${sx(i) + 55}" y="160" width="30" height="96" rx="4" fill="#20242c" stroke="${P.k}"/>` +
    (c ? `<rect class="fill" x="${sx(i) + 55}" y="${256 - c * U}" width="30" height="${c * U}" rx="4" fill="${P.ru}" fill-opacity=".7"/>` : '') +
    // the level the unlock A state falls from (it ends empty)
    (i === 4 ? `<rect class="ghost" x="${sx(i) + 55}" y="${256 - 4 * U}" width="30" height="${4 * U}" rx="4" fill="${P.ru}" fill-opacity=".7"/>` : '') +
    `<g class="lv">${t(sx(i) + 100, 260 - c * U, String(c), { s: 13, c: 'ru', w: 700 })}</g></g>`;
  const arc = (a, b, y, id) => `<path id="${id}" d="M${sx(a) + 70} 116 C${sx(a) + 70} ${y}, ${sx(b) + 70} ${y}, ${sx(b) + 70} 116" fill="none" stroke="${P.g}" stroke-width="2.5"/>`;

  G.SCENES.F19 = {
    title: 'Over a whole run',
    defaults: { duration: 29.68, cues: { rest: 9.36, how: 13.76, cards: 22 } },
    svg: () =>
      g(S.map(state).join(''), { id: 'states' }) +
      g([0, 1, 2, 3].map(i => `<g class="ar">${arr(sx(i) + 144, 195, sx(i) + 178, 195, 'd', { h: 7 })}</g>`).join(''), { id: 'arrs' }) +
      g(arc(1, 4, 50, 'arcA') + arc(2, 3, 80, 'arcB'), { id: 'arcs' }) +
      g(t(500, 56, 'each unlock restores exactly what its lock found', { a: 'middle', s: 14, c: 'g', w: 700 }), { id: 'restT' }) +
      g(badge(60, 296, 'V') + t(126, 311, 'lemmas over a ghost history of the run', { s: 14, c: 'p' }), { id: 'hV' }) +
      g(badge(540, 296, 'L') + t(600, 311, 'induction over the Kernel\'s run', { s: 14, c: 'p' }), { id: 'hL' }) +
      g(N.path('Sched/Restore.lean · Sched/RestoreK.lean', 600, 336), { id: 'path' }) +
      g(ecard(60, 370, 420, 'The System Ceiling is restored by the\nunlock that matches a lock.', 'VL'), { id: 'c1' }) +
      g(ecard(520, 370, 420, 'No deadlock.', 'VL', { as: 'only what the boot\'s own validate checks' }), { id: 'c2' }) +
      '<g id="fx"></g>',
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 29.68;
      const st = $$('#states .st'), ars = $$('#arrs .ar');

      // the run plays: idle first, then each step on its spoken word; each gauge steps from the level before
      const tIdle = 0.4;
      A.pop(tl, st[0], tIdle, { from: 0.7, d: 0.5 });
      sfx('pop', tIdle, 0.25);
      A.bob(tl, st[0], 1.0, 4.0, 2);
      const words = [['lock', 4.5, 5.28], ['lock', 6.0, 6.16], ['unlock', 7.0, 7.24], ['unlock', 7.8, 8.08]];
      let after = 4.5;
      words.forEach(([w, a0, fb], k) => {
        const i = k + 1, tw = at(w, Math.max(after, a0), fb) - 0.2;
        after = tw + 0.5;
        A.arrow(tl, ars[k].querySelector('g'), tw - 0.25, 0.3);
        A.pop(tl, st[i], tw, { from: 0.7, d: 0.4 });
        const [, c] = S[i], prev = S[i - 1][1];
        const fill = st[i].querySelector('.fill'), lv = st[i].querySelector('.lv');
        if (fill) tl.from(fill, { scaleY: Math.max(0.001, prev / c), svgOrigin: `${sx(i) + 70} 256`, duration: 0.45, ease: 'power2.out' }, tw + 0.3);
        const gh = st[i].querySelector('.ghost');
        if (gh) tl.fromTo(gh, { scaleY: 1, svgOrigin: `${sx(i) + 70} 256` }, { scaleY: 0.001, svgOrigin: `${sx(i) + 70} 256`, duration: 0.45, ease: 'power2.in', immediateRender: true }, tw + 0.3);
        tl.from(lv, { y: (c - prev) * U, duration: 0.45, ease: 'power2.out' }, tw + 0.3);
        sfx('tick', tw + 0.3, 0.3);
      });

      // rest: the arcs draw, each carrying the level its lock found to the matching unlock
      const tB = cue.rest, tA = at('exactly', cue.rest, 10.8);
      A.fadeUp(tl, $('#restT'), cue.rest, { y: 8, d: 0.5 });
      A.draw(tl, $('#arcB'), tB, { d: 0.7 });
      A.fly(tl, $('#fx'), '4', sx(2) + 70, 110, sx(3) + 70, 110, tB + 0.05, { c: 'g', s: 16, d: 0.7, lift: 22 });
      A.flash(tl, st[3].querySelector('.lv'), tB + 0.75, 1.5);
      sfx('chime', tB + 0.7, 0.3);
      A.draw(tl, $('#arcA'), tA, { d: 0.9 });
      A.fly(tl, $('#fx'), '0', sx(1) + 70, 110, sx(4) + 70, 110, tA + 0.05, { c: 'g', s: 16, d: 0.9, lift: 36 });
      A.flash(tl, st[4].querySelector('.lv'), tA + 0.95, 1.5);
      sfx('ding', tA + 0.9, 0.35);
      tl.to($$('#arcs path'), { opacity: 0.5, duration: 0.6, yoyo: true, repeat: 1, ease: 'sine.inOut' }, at('found', tA, 12.8));
      A.bob(tl, $('#restT'), tA + 1.2, cue.how - tA - 1.3, 2);

      // how: Verus over a ghost history (the states trace teal), Lean by induction (they step periwinkle)
      const tV = cue.how, tL = at('lean', cue.how, 17.68);
      A.slideIn(tl, $('#hV'), tV, { x: -20, d: 0.45 });
      sfx('pop', tV, 0.3);
      const rects = st.map(s => s.querySelector('rect'));
      tl.to(rects, { attr: { stroke: P.ve }, duration: 0.25, yoyo: true, repeat: 1, ease: 'sine.inOut', stagger: 0.18 }, at('ghost', tV, 15.92) - 0.1);
      A.slideIn(tl, $('#hL'), tL, { x: -20, d: 0.45 });
      sfx('pop', tL, 0.3);
      tl.to(rects, { attr: { stroke: P.ln }, duration: 0.25, yoyo: true, repeat: 1, ease: 'steps(1)', stagger: 0.3 }, at('induction', tL, 18.76));
      A.fadeIn(tl, $('#path'), tL + 0.5, 0.4);
      A.bob(tl, $('#states'), cue.rest + 0.2, Math.min(cue.cards - cue.rest - 0.4, 11.4), 1.5);

      // cards: restored, and no deadlock; the padlock of the one assumption drops on "assumed"
      tl.from($('#c1 .ec'), { y: 30, opacity: 0, duration: 0.5, ease: 'power3.out' }, cue.cards);
      tl.from($('#c2 .ec'), { y: 30, opacity: 0, duration: 0.5, ease: 'power3.out' }, cue.cards + 0.2);
      $$('#c1 .bdg, #c2 .bdg').forEach((b, k) => A.pop(tl, b, cue.cards + 0.5 + k * 0.12, { from: 0, d: 0.3 }));
      sfx('whoosh', cue.cards, 0.3);
      A.flash(tl, $('#c1 .ec'), at('restored', cue.cards, 23.44), 1.03);
      A.flash(tl, $('#c2 .ec'), at('deadlocks', cue.cards, 25.2), 1.03);
      sfx('ding', at('deadlocks', cue.cards, 25.2), 0.3);
      const tAs = at('assumed', cue.cards, 26.8);
      const lockEl = $('#c2 .trust'), asT = [...$$('#c2 .ec > text')].pop();
      tl.from(lockEl, { scale: 2.2, opacity: 0, transformOrigin: '50% 50%', duration: 0.45, ease: 'bounce.out' }, tAs - 0.2);
      tl.from(asT, { opacity: 0, x: -8, duration: 0.4, ease: 'power2.out' }, tAs);
      sfx('door', tAs, 0.3);
      tl.to(asT, { opacity: 0.55, duration: 0.3, yoyo: true, repeat: 1, ease: 'sine.inOut' }, at('boot', tAs, 28.08));
      A.bob(tl, $$('#c1, #c2'), cue.cards + 0.8, dur - cue.cards - 0.9, 1.5);
    },
  };
})(window);
