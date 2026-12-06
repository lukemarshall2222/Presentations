/* F01 · How do you know? (cold open)
   The claim over a Timeline whose three Jobs finish before their deadlines; zoom out to the pyramid of
   smaller claims (the spoken examples drop in on their words); each claim takes its tool's colour as the
   narration names source, compiled code, binary and boards; the title card lands and the question settles. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.CT;
  const { P, t, box, line, g, check, badges } = D;
  const T = D.TL({ x: 230, y: 92, w: 540, t0: 0, t1: 30, lanes: [['Jobs', 'pa']], lh: 46, tick: 10, lw: 60 });
  const ROWS = [
    [['the right Task runs', 'ln'], ['locks never deadlock', 've'], ['the clock does not drift', 've']],
    [['Budgets are enforced', 've'], ['faults stay contained', 'ln'], ['memory is walled', 'ka'], ['stubs restore registers', 'ln']],
    [['no overflow', 've'], ['this register means that', 'tr'], ['the binary is the config', 'l'], ['the chip takes this exception', 's'], ['this time was measured', 's']],
  ];
  const DIM = '#4b515d';
  const JOBS = [[0.5, 4, 8], [10.5, 14, 18], [20.5, 25, 28]];
  const pyr = () => ROWS.map((r, k) => {
    const w = [220, 200, 178][k], gap = 10, x0 = 500 - (r.length * w + (r.length - 1) * gap) / 2, y = 250 + k * 62;
    return r.map(([s, c], i) => {
      const x = x0 + i * (w + gap);
      return `<g class="card" data-c="${c}" data-r="${k}" data-i="${i}" id="c${k}${i}">` + box(x, y, w, 48, 'k', { fo: 0.5, rx: 6 }) +
        `<rect class="stripe" x="${x}" y="${y}" width="6" height="48" rx="3" fill="${P[c]}"/>` + t(x + w / 2 + 3, y + 29, s, { a: 'middle', s: 12.5, c: 'p' }) + '</g>';
    }).join('');
  }).join('');

  G.SCENES.F01 = {
    title: 'How do you know?',
    defaults: { duration: 42.32, cues: { pyr: 10.6, tools: 21.72, title: 34.64 } },
    svg: () =>
      g(
        g(t(500, 62, 'Every Job finishes within its bound.', { a: 'middle', s: 28, w: 800 }), { id: 'claim' }) +
        g(T.axis(), { id: 'axis' }) +
        g([0, 10, 20].map(v => T.rel(0, v)).join(''), { id: 'rels' }) +
        g(JOBS.map(([a, b]) => T.job(0, a, b)).join(''), { id: 'jobs' }) +
        g(JOBS.map(([, , d]) => T.dl(0, d)).join(''), { id: 'dls' }) +
        g(JOBS.map(([, b, d]) => check((T.X(b) + T.X(d)) / 2, 126, 'g', 16)).join(''), { id: 'oks' }),
        { id: 'top' }) +
      g(line(500, 196, 500, 246, 'd', { dash: 1 }), { id: 'stem' }) +
      g(pyr(), { id: 'pyr' }) +
      g(badges(500 - D.badges.w('VLCKXH', 13) / 2, 450, 'VLCKXH', { s: 13, h: 24 }), { id: 'bdgs' }) +
      g(N.titleCard(0), { id: 'tcard' }) +
      g(t(500, 512, 'How do you know?', { a: 'middle', s: 24, c: 'a', w: 800 }), { id: 'q' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 42.32;

      // opening: zoomed in on the Timeline; the Jobs play left to right, each finishing before its deadline
      tl.from($('#top'), { scale: 1.6, y: 130, svgOrigin: '500 110', duration: 1.3, ease: 'power2.inOut' }, cue.pyr);
      A.draw(tl, $$('#axis line'), 0.2, { d: 0.6, stagger: 0.03 });
      A.fadeIn(tl, $$('#axis text'), 0.4, 0.5);
      sfx('whoosh', 0.2, 0.25);
      const t0 = 1.5, rate = 30 / 8.1, when = v => t0 + v / rate;
      const rels = $$('#rels .rel'), dls = $$('#dls .dl'), jobs = $$('#jobs .job'), oks = $$('#oks .ck');
      JOBS.forEach(([a, b, d], k) => {
        A.rel(tl, rels[k], when(k * 10), sfx, 0.2);
        tl.from(dls[k], { y: -8, opacity: 0, duration: 0.3, ease: 'back.out(2)' }, when(k * 10) + 0.1);
        A.jobs(tl, jobs[k], when(a), { rate });
        A.pass(tl, oks[k], when(b) + 0.1, k === 2 ? sfx : null);
        tl.to(dls[k], { opacity: 0.45, duration: 0.3 }, when(d));
      });
      // the claim types in as it is spoken
      const tc = at('every', 6, 7.76);
      tl.from($('#claim text'), { clipPath: 'inset(0 100% 0 0)', duration: Math.max(1, at('bound.', tc, 9.64) + 0.3 - tc), ease: 'steps(24)' }, tc);
      sfx('type', tc, 0.25);

      // zoom out: the claim stands on a pyramid of smaller claims; the spoken examples drop in on their words
      tl.from($('#stem line'), { scaleY: 0, svgOrigin: '500 196', opacity: 0, duration: 0.5, ease: 'power2.out' }, cue.pyr + 0.9);
      const ex = { c00: at('right', cue.pyr, 14), c01: at('lock', cue.pyr, 16), c21: at('register', cue.pyr, 18.48) };
      const drop = (el, when) => tl.from(el, { y: -36, opacity: 0, duration: 0.55, ease: 'bounce.out' }, when);
      const rest = $$('#pyr .card').filter(c => !ex[c.id]).sort((a, b) => b.dataset.r - a.dataset.r || a.dataset.i - b.dataset.i);
      const tr = at('hundreds', cue.pyr, 11.8);
      rest.forEach((c, k) => drop(c, tr + k * 0.13));
      sfx('patter', tr, 0.3);
      Object.entries(ex).forEach(([id, w]) => {
        const c = $('#' + id);
        drop(c, w - 0.1);
        tl.to(c.querySelector('rect'), { attr: { stroke: P.a }, duration: 0.25, yoyo: true, repeat: 3, ease: 'sine.inOut' }, w + 0.4);
        sfx('pop', w, 0.3);
      });
      A.pulse(tl, $('#stem'), ex.c21 + 0.8, cue.tools - ex.c21 - 1, { to: 0.3 });

      // no single tool: every stripe starts grey and takes its tool's colour when its level is named
      const cards = $$('#pyr .card');
      cards.forEach(c => tl.set(c.querySelector('.stripe'), { attr: { fill: DIM } }, 0));
      tl.to(cards.map(c => c.querySelector('rect')), { attr: { stroke: '#5a606c' }, duration: 0.3, yoyo: true, repeat: 1, stagger: 0.04 }, cue.tools + 0.1);
      const B = k => $(`#bdgs .bdg[data-k="${k}"]`);
      const beats = [
        [at('source,', cue.tools, 25.76), ['ve'], 'VC'],
        [at('compiled', cue.tools, 27.36), ['ln', 'ka'], 'LK'],
        [at('binary,', cue.tools, 30.64) - 0.3, ['l', 'tr'], 'X'],
        [at('boards.', cue.tools, 33.24) - 0.2, ['s'], 'H'],
      ];
      beats.forEach(([w, cols, keys]) => {
        const cs = cards.filter(c => cols.includes(c.dataset.c));
        tl.to(cs.map(c => c.querySelector('.stripe')), { attr: { fill: (i, el) => P[el.parentNode.dataset.c] }, duration: 0.4, stagger: 0.06 }, w);
        tl.to(cs.map(c => c.querySelector('rect')), { attr: { stroke: (i, el) => P[el.parentNode.dataset.c] }, duration: 0.25, yoyo: true, repeat: 1, stagger: 0.06 }, w);
        [...keys].forEach((k, j) => A.pop(tl, B(k), w + 0.1 + j * 0.15, { from: 0.4, d: 0.45 }));
        sfx('pop', w + 0.1, 0.3);
      });
      A.bob(tl, $('#pyr'), cue.tools + 0.6, cue.title - cue.tools - 0.8, 2);
      // the question
      const tq = beats[3][0] + 0.7;
      A.fadeUp(tl, $('#q'), tq, { y: 10, d: 0.6 });

      // the title card lands; the question settles under it and lights when spoken
      tl.from($('#tcard .title'), { opacity: 0, duration: 0.8, ease: 'power1.out' }, cue.title);
      tl.from($$('#tcard .title text'), { y: 12, duration: 0.9, ease: 'power2.out', stagger: 0.15 }, cue.title);
      sfx('shimmer', cue.title, 0.35);
      tl.to($('#q'), { y: -140, duration: 0.9, ease: 'power2.inOut' }, cue.title + 0.3);
      tl.to($$('#tcard .title text'), { scale: 1.025, svgOrigin: '500 290', duration: dur - cue.title - 1.2, ease: 'sine.inOut' }, cue.title + 1.1);
      const tk = at('how', cue.title + 4, dur - 1.1);
      A.flash(tl, $('#q text'), tk, 1.15);
      A.glow(tl, $('#q'), tk + 0.45, { from: 0.6, d: 0.2, repeat: 1 });
    },
  };
})(window);
