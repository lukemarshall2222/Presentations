/* F55 · The verification job (S14.5)
   The verify stages light one after another as they are named, each dropping its evidence square; the "first" line;
   the panic-free conditions term by term, then the four idiom cards on their habits; the proof-member footnote. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM;
  const { t, box, g, rs } = D;
  const PAL = D.P;
  const S = ['static', 'sandbox', 'builds', 'drift', 'tests', 'Verus', 'Kani', 'Creusot', 'Analyzer', 'QEMU'];
  const span = (cls, parts, c) => parts.map((s, i) => `<tspan class="${cls}"${c && c[i] ? ` fill="${PAL[c[i]]}"` : ''} fill-opacity="1">${D.e(s)}</tspan>`).join('');
  const FIRST = ['first: check · gen --check · tests · qemu   ·   ', 'never two verifies at once'];
  const PANIC = ['panic-free: ', 'no overflow · ', 'no out-of-bounds · ', 'no failing unwrap · ', 'every loop terminates'];

  G.SCENES.F55 = {
    title: 'The verification job',
    defaults: { duration: 48.8, cues: { first: 16.72, panic: 23.2, member: 43.68 } },
    svg: () =>
      g(t(40, 62, 'cargo xtask verify  ·  ~40 min', { s: 16, m: 1, w: 700 }), { id: 'ti' }) +
      S.map((s, i) => g(g(box(40 + i * 92, 80, 86, 40, i < 5 ? 'g' : 'a', { fo: 0.15, l: s, ls: 12 }), { cls: 'lit' }), { cls: 'stg' }) +
        g(t(83 + i * 92, 138, '▣', { a: 'middle', s: 12, c: 'd' }), { cls: 'ev' })).join('') +
      g(t(960, 156, 'one evidence item each', { a: 'end', s: 11, c: 'd' }), { id: 'evl' }) +
      `<g id="first"><text x="40" y="180" font-size="14" fill="${PAL.p}" text-anchor="start" font-weight="500" xml:space="preserve">${span('fp', FIRST)}</text></g>` +
      `<g id="panic"><text x="40" y="222" font-size="14" fill="${PAL.a}" text-anchor="start" font-weight="500">${span('pp', PANIC)}</text></g>` +
      g(rs(40, 250, ['c.saturating_add(1)'], { s: 12, title: '1' }), { cls: 'idm' }) +
      g(rs(280, 250, ['#[cfg_attr(creusot, invariant(i@ <= N))]', '#[cfg_attr(creusot, variant(N - i@))]'], { s: 11, title: '2' }), { cls: 'idm' }) +
      g(rs(40, 340, ['#[cfg_attr(creusot, ensures(…))] |s| { … }'], { s: 11, title: '3' }), { cls: 'idm' }) +
      g(rs(450, 340, ['rsk_target::ms(3)  // carries a contract'], { s: 11, title: '4' }), { cls: 'idm' }) +
      g(t(40, 440, 'one proof member per Partition × configuration  ·  cargo creusot -p <member> -- --offline', { s: 13, c: 'd', m: 1 }), { id: 'mem' }),
    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = n ? n.duration : 48.8;

      // opening: the command and its ten stages, waiting dim
      A.fadeUp(tl, $('#ti'), 0.1, { y: 8 });
      sfx('whoosh', 0.1, 0.25);
      const stg = $$('.stg'), lit = $$('.lit'), ev = $$('.ev');
      A.fadeIn(tl, stg, 0.4, 0.5);
      tl.from(stg, { y: 8, duration: 0.5, ease: 'power2.out', stagger: 0.06 }, 0.4);
      tl.set(lit, { opacity: 0.28 }, 0);
      A.flash(tl, $('#ti'), at('forty', 1, 2.16), 1.05);

      // each stage lights as it is named; sandbox and drift (unnamed) light between their neighbours
      const st = at('static', 3, 4.08), bu = at('builds', st, 5.04), te = at('tests', bu, 5.76);
      const ve = at('verus', te, 7.6), ka = at('kani', ve, 8.16), cr = at('creusot', ka, 9.12);
      const an = at('analyzer', cr, 12), qe = at('qemu', an, 12.8);
      const times = [st, (st + bu) / 2, bu, (bu + te) / 2, te, ve, ka, cr, an, qe];
      times.forEach((tt, i) => {
        tl.to(lit[i], { opacity: 1, duration: 0.25, ease: 'power1.out' }, tt);
        A.flash(tl, lit[i], tt, 1.08);
        tl.from(ev[i], { y: -22, opacity: 0, duration: 0.35, ease: 'bounce.out' }, tt + 0.2);
        sfx('tick', tt, 0.2);
      });
      const evT = at('evidence', qe, 15.12);
      A.fadeIn(tl, $('#evl'), evT - 0.2, 0.4);
      A.flash(tl, ev, evT, 1.3);
      sfx('chime', evT, 0.25);

      // first: the cheap checks; then "never two at once"
      const fp = $$('.fp');
      tl.from(fp[0], { attr: { 'fill-opacity': 0 }, duration: 0.45 }, cue.first);
      tl.from($('#first'), { x: -16, duration: 0.5, ease: 'power2.out' }, cue.first);
      sfx('flip', cue.first, 0.25);
      const nv = at('never', cue.first, 18.56);
      tl.from(fp[1], { attr: { 'fill-opacity': 0 }, duration: 0.4 }, nv);
      tl.fromTo(fp[1], { attr: { fill: PAL.p } }, { attr: { fill: PAL.r }, duration: 0.3, yoyo: true, repeat: 1, immediateRender: false }, nv + 0.4);
      A.pulse(tl, $$('.ev text'), cue.first + 0.5, cue.panic - cue.first - 0.6, { to: 0.4 });

      // panic: the conditions term by term, then the four habits as code cards
      const pp = $$('.pp');
      tl.from(pp[0], { attr: { 'fill-opacity': 0 }, duration: 0.4 }, cue.panic);
      tl.from($('#panic'), { x: -16, duration: 0.5, ease: 'power2.out' }, cue.panic);
      sfx('whoosh', cue.panic, 0.2);
      [['overflow', 26.88], ['out-of-bounds', 27.92], ['failing', 29.6], ['every', 30.88]].forEach(([w, fb], k) =>
        tl.from(pp[k + 1], { attr: { 'fill-opacity': 0 }, duration: 0.35 }, at(w, cue.panic, fb) - 0.15));
      const idm = $$('.idm');
      const hab = [at('saturating', 33, 34.64), at('loop', 35.5, 36.24), at('contracts', 37.5, 38.32), at('generated', 39.5, 40.24)];
      hab.forEach((tt, k) => {
        A.pop(tl, idm[k], tt - 0.1, { from: 0.8, d: 0.45 });
        sfx('pop', tt - 0.1, 0.25);
      });
      A.pulse(tl, $('#panic'), 31.8, hab[0] - 32.2, { to: 0.6 });
      A.bob(tl, idm, hab[3] + 0.6, cue.member - hab[3] - 0.6, 2);

      // member: one proof member per Partition × configuration
      A.fadeUp(tl, $('#mem'), cue.member, { y: 8 });
      sfx('flip', cue.member, 0.2);
      tl.to($('#mem text'), { attr: { fill: PAL.p }, duration: 0.4, yoyo: true, repeat: 1 }, at('one', cue.member + 2, 47.76) - 0.2);
      A.pulse(tl, $$('.ev text'), cue.member + 0.6, dur - cue.member - 0.8, { to: 0.4 });
    },
  };
})(window);
