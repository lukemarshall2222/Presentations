/* F29 · The safe state is really safe (S6.2)
   The safe state draws inside its copper border; nothing pending or deferred. {events}: a deadline and a Budget
   event fly at it and bounce off a wall (no effect); a Release finds nothing to start. {mut}: two mutants crawl
   into serve_slot and are killed. {card}: the Evidence Card and its invariant clause. {last}: scattered Kernel
   states (one a garbled log index) appear, their arrows converge on the funnel, and they drain into the safe state. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.CT;
  const { t, pill, arr, rs, mutant, cross, ecard, badges, g, P } = D;

  const idle = (tl, el, vars, start, end, leg = 0.8) => {
    const n = Math.max(2, 2 * Math.round((end - start) / (2 * leg)));
    tl.to(el, Object.assign({ duration: (end - start) / n, yoyo: true, repeat: n - 1, ease: 'sine.inOut' }, vars), start);
  };
  const wall = y => `<path d="M276 ${y} v26" stroke="${P.d}" stroke-width="4"/>`;
  // scattered Kernel states above the funnel: [x, y, colour] squares, and the garbled log index
  const TOK = [[668, 202, 'pa'], [712, 214, 'a'], [762, 200, 'pc'], [806, 212, 'ru']];
  const TGT = [[730, 247], [760, 247], [790, 247], [818, 247]];
  const GARB = { x: 846, y: 204, l: 'log idx 0xF?', to: [850, 247] };
  const toksSvg = cls => TOK.map(([x, y, c]) => `<rect class="${cls}" x="${x}" y="${y}" width="16" height="16" rx="3" fill="${P[c]}" fill-opacity=".45" stroke="${P[c]}" stroke-width="1.5"${cls === 'gh' ? ' opacity="0"' : ''}/>`).join('') +
    `<g class="${cls} garb"${cls === 'gh' ? ' opacity="0"' : ''}>${pill(GARB.x, GARB.y, GARB.l, 'r', { s: 11, h: 20, m: 1, dash: 1 })}</g>`;

  G.SCENES.F29 = {
    title: 'The safe state is really safe',
    defaults: { duration: 29.28, cues: { events: 7.92, mut: 14.64, card: 17.52, last: 20.8 } },
    svg: () =>
      g(`<rect x="30" y="54" width="600" height="250" rx="12" fill="#1a1c20" stroke="${P.ru}" stroke-width="3"/>`, { id: 'safe' }) +
      g(t(50, 84, 'safe state', { s: 18, c: 'ru', w: 800 }), { id: 'stitle' }) +
      g(t(50, 288, 'pending: none · deferred: none', { s: 13, c: 'd', m: 1 }), { id: 'none' }) +
      g(pill(60, 110, 'deadline event', 'a', { s: 13 }), { id: 'pA' }) + g(arr(200, 125, 270, 125, 'a'), { id: 'aA' }) + g(wall(112), { id: 'wA' }) + g(t(290, 130, 'no effect', { s: 14, c: 'd' }), { id: 'nA' }) +
      g(pill(60, 160, 'Budget event', 'a', { s: 13 }), { id: 'pB' }) + g(arr(190, 175, 270, 175, 'a'), { id: 'aB' }) + g(wall(162), { id: 'wB' }) + g(t(290, 180, 'no effect', { s: 14, c: 'd' }), { id: 'nB' }) +
      g(pill(60, 210, 'Release', 'a', { s: 13 }), { id: 'pC' }) + g(arr(150, 225, 270, 225, 'a', { dash: 1 }), { id: 'aC' }) + g(t(290, 230, 'nothing pending or deferred', { s: 14, c: 'd' }), { id: 'nC' }) +
      g(rs(660, 70, ['fn serve_slot(…) {', '    …', '}'], { s: 13, w: 300, title: 'serve_slot' }), { id: 'code' }) +
      g(mutant(900, 100), { id: 'm1' }) + g(mutant(930, 120), { id: 'm2' }) +
      g(cross(700, 190, 'r', 22), { id: 'x1' }) + g(cross(730, 190, 'r', 22), { id: 'x2' }) + g(t(752, 190, '2 mutants killed', { s: 14, c: 'r', w: 700 }), { id: 'klab' }) +
      g(ecard(30, 318, 600, 'In the safe state no Release is pending or deferred; a deadline or\nBudget event served in it takes no effect; an entry that starts in it\nchanges nothing.', 'VM', { s: 14 }), { id: 'card' }) +
      g(N.path('&&& (self.safe_state ==> self.no_release())', 30, 448), { id: 'clause' }) +
      g(`<path d="M680 250 h260 l-90 100 v60 h-80 v-60 z" fill="${P.ru}" fill-opacity=".12" stroke="${P.ru}" stroke-width="2"/>`, { id: 'fun' }) +
      g(TOK.map(([x, y, c], i) => `<g class="arw">${arr(x + 8, y + 16, TGT[i][0], TGT[i][1], c, { sw: 1.5, h: 7 })}</g>`).join('') +
        `<g class="arw">${arr(GARB.x + 52, GARB.y + 21, GARB.to[0], GARB.to[1], 'r', { sw: 1.5, h: 7 })}</g>`, { id: 'arws' }) +
      g(toksSvg('tok'), { id: 'toks' }) + g(toksSvg('gh'), { id: 'ghost' }) +
      g(t(810, 274, 'any Kernel state', { a: 'middle', s: 13, c: 'p' }), { id: 'fany' }) +
      g(t(810, 296, 'even a garbled log index', { a: 'middle', s: 12, c: 'd' }), { id: 'fgarb' }) +
      g([0, 1, 2].map(k => `<circle class="drop" cx="810" cy="318" r="4" fill="${P.ru}" opacity="0"/>`).join(''), { id: 'drops' }) +
      g(t(810, 400, 'safe state', { a: 'middle', s: 14, c: 'ru', w: 700 }), { id: 'fsafe' }) +
      g(badges(724, 430, 'LK'), { id: 'fbd' }) + g(N.path('Sched/LastResort.lean', 690, 476), { id: 'fpath' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 29.28;

      // opening: the safe state draws its copper border; nothing is pending or deferred
      A.draw(tl, $('#safe rect'), 0.1, { d: 1.0 });
      A.fadeIn(tl, $('#safe rect'), 0.1, 0.4);
      A.fadeUp(tl, $('#stitle'), 0.5, { y: 8 });
      sfx('door', 0.3, 0.3);
      A.glow(tl, $('#safe rect'), at('escalates', 2, 2.72), { from: 0.4, d: 0.25, repeat: 2 });
      A.fadeUp(tl, $('#none'), at('nothing', 5, 5.52), { y: 6 });
      idle(tl, $('#stitle'), { opacity: 0.6 }, 2.0, cue.events - 0.2, 0.8);

      // {events}: each event flies at the safe state and bounces off the wall
      const hit = (p, a, w, lab, t0) => {
        A.slideIn(tl, $(p), t0, { x: -24, d: 0.35 });
        A.arrow(tl, $(a + ' > g'), t0 + 0.25, 0.35);
        A.pop(tl, $(w), t0 + 0.45, { from: 0.3, d: 0.2 });
        tl.to([$(a), $(p)], { x: -10, duration: 0.14, ease: 'power2.out', yoyo: true, repeat: 1 }, t0 + 0.65);
        tl.to($(w), { scaleY: 1.4, transformOrigin: '50% 50%', duration: 0.1, yoyo: true, repeat: 1 }, t0 + 0.62);
        sfx('tick', t0 + 0.62, 0.4);
        A.fadeIn(tl, $(lab), t0 + 0.8, 0.3);
      };
      hit('#pA', '#aA', '#wA', '#nA', cue.events);
      hit('#pB', '#aB', '#wB', '#nB', at('budget', cue.events, 8.88) - 0.1);
      tl.to([$('#nA'), $('#nB')], { scale: 1.12, transformOrigin: '0% 50%', duration: 0.2, yoyo: true, repeat: 1 }, at('effect', cue.events, 10.8) - 0.1);
      const en = at('entry', cue.events, 12.08) - 0.2;
      A.slideIn(tl, $('#pC'), en, { x: -24, d: 0.35 });
      tl.from($('#aC line'), { scaleX: 0, svgOrigin: '150 225', duration: 0.6, ease: 'power1.inOut' }, en + 0.25);
      A.pop(tl, $('#aC polygon'), en + 0.75, { d: 0.2 });
      A.fadeIn(tl, $('#nC'), en + 0.9, 0.4);
      A.glow(tl, $('#nC'), at('nothing', en, 13.68), { from: 0.45, d: 0.2, repeat: 2 });

      // {mut}: serve_slot; two mutants crawl in and are killed
      A.fadeUp(tl, $('#code'), cue.mut, { y: 10, d: 0.45 });
      [['#m1', 0.35, '#x1', 15.85], ['#m2', 0.6, '#x2', 16.3]].forEach(([m, dl, x, kt]) => {
        const mm = $(m + ' .mut');
        tl.from(mm, { x: '+=90', opacity: 0, duration: 0.9, ease: 'power1.out' }, cue.mut + dl);
        tl.to(mm, { rotation: 12, transformOrigin: '50% 50%', duration: 0.15, yoyo: true, repeat: 5, ease: 'sine.inOut' }, cue.mut + dl);
        tl.to(mm, { scaleY: 0.35, opacity: 0.35, transformOrigin: '50% 100%', duration: 0.2, ease: 'power2.in' }, kt);
        A.fail(tl, $(x), kt, null);
        sfx('snip', kt, 0.45);
      });
      sfx('patter', cue.mut + 0.4, 0.2);
      A.fadeUp(tl, $('#klab'), at('caught', cue.mut, 16.84) - 0.2, { y: 6 });

      // {card}: the card, carried by the invariant clause
      A.fadeUp(tl, $('#card .ec'), cue.card, { y: 16, d: 0.6 });
      sfx('flip', cue.card, 0.3);
      $$('#card .bdg').forEach((b, k) => A.pop(tl, b, cue.card + 0.5 + k * 0.2, { d: 0.35 }));
      const inv = at('invariant', cue.card, 18.48);
      tl.from($('#clause text'), { clipPath: 'inset(0 100% 0 0)', duration: 0.9, ease: 'steps(30)' }, inv - 0.1);
      sfx('type', inv - 0.1, 0.25);

      // {last}: the funnel, scattered states, and all their arrows converging on the safe state
      const fp = $('#fun path');
      tl.from(fp, { drawSVG: 0, duration: 0.9, ease: 'power1.inOut' }, cue.last);
      tl.from(fp, { attr: { 'fill-opacity': 0 }, duration: 0.5 }, cue.last + 0.6);
      sfx('whoosh', cue.last, 0.3);
      const toks = $$('#toks .tok');
      tl.from(toks, { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.35, ease: 'back.out(2.5)', stagger: 0.12 }, cue.last + 0.4);
      A.fadeIn(tl, $('#fany'), cue.last + 1.0, 0.4);
      A.fadeIn(tl, $('#fgarb'), cue.last + 1.3, 0.4);
      // "badly wrong": the states jitter, the garbled index flickers
      const bw = at('badly', cue.last, 24.48);
      tl.to(toks, { y: -3, duration: 0.08, yoyo: true, repeat: 5, stagger: 0.05, ease: 'none' }, bw - 0.3);
      tl.to($('#toks .garb'), { opacity: 0.35, duration: 0.07, yoyo: true, repeat: 7, ease: 'none' }, bw - 0.2);
      // "proved to reach": every arrow draws onto the funnel, the states drain in
      const pr = at('proved', bw, 25.96);
      $$('#arws .arw').forEach((a, k) => A.arrow(tl, a.querySelector('g'), pr - 0.2 + k * 0.08, 0.4));
      sfx('shimmer', pr, 0.3);
      // copies of the states drain down the funnel; the states and their arrows stay
      $$('#ghost .gh').forEach((tk, k) => {
        const [cx, cy] = k < TOK.length ? [TOK[k][0] + 8, TOK[k][1] + 8] : [GARB.x + 52, GARB.y + 10];
        tl.fromTo(tk, { x: 0, y: 0, scale: 1, opacity: 0.9 }, { x: 810 - cx, y: 330 - cy, scale: 0.25, opacity: 0, transformOrigin: '50% 50%', duration: 0.7, ease: 'power2.in', immediateRender: false }, pr + 0.4 + k * 0.08);
      });
      tl.to(toks, { opacity: 0.6, duration: 0.4 }, pr + 1.2);
      const sf = at('safe', pr, 26.72);
      A.pop(tl, $('#fsafe'), sf, { d: 0.4 });
      sfx('ding', sf + 0.05, 0.35);
      A.pop(tl, $$('#fbd .bdg'), pr + 0.3, { d: 0.35 });
      A.fadeIn(tl, $('#fpath'), pr + 0.5, 0.4);
      A.flash(tl, [$('#fany'), $('#fgarb')], at('any', sf, 27.6), 1.08);
      // idle: drops keep falling down the neck into the safe state
      const drops = $$('#drops .drop');
      for (let tt = pr + 1.0, k = 0; tt + 0.8 < dur - 0.15; tt += 0.35, k++) {
        tl.fromTo(drops[k % 3], { attr: { cy: 318 }, opacity: 0.9 }, { attr: { cy: 384 }, opacity: 0, duration: 0.8, ease: 'power1.in', immediateRender: false }, tt);
      }
      idle(tl, $('#safe rect'), { opacity: 0.6 }, en + 2.0, dur - 0.3, 0.9);
    },
  };
})(window);
