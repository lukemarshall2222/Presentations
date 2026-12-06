/* F58 · Where to go next (S15.3)
   The repository's documents pop onto the shelf as they are named; the background-reading cards as each work is named;
   then the three green next-experiment cards. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM;
  const { t, box, g } = D;
  const docs = ['design.md', 'requirements.md', 'profile.md', 'verification_\nplan.md', 'traceability_\nmatrix.md', 'p1-demo\ndecl'];
  const refs = ['Burns & Wellings', 'Joseph & Pandya 1986', 'Audsley et al. 1993', 'Baker 1991', 'Honda, Yoshida & Carbone 2008', 'Ada RM §D.13 · ISO guide'];
  const nexts = ['add a chain across telemetry;\nwatch the Analyzer bound it', 'the Resource example at level B,\nEND_JOB, and an injected long Job', 'a third Partition joining\nthe first two via Triangle'];

  G.SCENES.F58 = {
    title: 'Where to go next',
    defaults: { duration: 40.96, cues: { bg: 15.28, next: 27.52 } },
    svg: () =>
      g(t(40, 62, 'in the repository', { s: 14, c: 'l', w: 700 }), { id: 'h0' }) +
      docs.map((d, i) => g(box(40 + i * 152, 74, 140, 110, 'l', { fo: 0.08, rx: 4 }) + t(110 + i * 152, d.includes('\n') ? 126 : 134, d, { a: 'middle', s: 12, m: 1, r: 0 }), { cls: 'doc' })).join('') +
      g(t(40, 222, 'background reading', { s: 14, c: 'a', w: 700 }), { id: 'h1' }) +
      refs.map((r, i) => g(box(40 + (i % 3) * 310, 234 + Math.floor(i / 3) * 52, 296, 42, 'a', { fo: 0.06, l: r, ls: 13 }), { cls: 'ref' })).join('') +
      g(t(40, 368, 'next experiments', { s: 14, c: 'g', w: 700 }), { id: 'h2' }) +
      nexts.map((s, i) => g(box(40 + i * 310, 380, 296, 80, 'g', { fo: 0.06 }) + t(56 + i * 310, 410, s, { s: 13, c: 'p' }), { cls: 'nx' })).join(''),
    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = n ? n.duration : 40.96;

      // opening: the shelf heading, then each document as it is named
      A.fadeUp(tl, $('#h0'), 0.1, { y: 8 });
      sfx('whoosh', 0.1, 0.2);
      const doc = $$('.doc');
      const dT = [at('design', 2, 2.4), at('requirements', 3, 4), at('profile', 4, 4.8), at('verification', 7, 7.48), at('matrix', 8.5, 8.96), at("demo's", 12, 12.72)];
      dT.forEach((tt, i) => {
        tl.from(doc[i], { y: -18, opacity: 0, duration: 0.45, ease: 'back.out(2)' }, tt - 0.15);
        if (i % 2 === 0) sfx('pop', tt - 0.15, 0.25);
      });
      // "requirement to code to evidence": the matrix card glows along with it
      A.flash(tl, doc[4], at('evidence', 10, 11.2), 1.06);
      A.pulse(tl, $$('.doc rect'), dT[0] + 0.5, dT[3] - dT[0] - 0.8, { to: 0.6 });

      // bg: the background-reading cards as each work is named
      A.fadeUp(tl, $('#h1'), cue.bg, { y: 8 });
      sfx('flip', cue.bg, 0.25);
      const ref = $$('.ref');
      const orig = at('original', cue.bg, 17.88);
      const rT = [at('burns', cue.bg, 16.48), orig, orig + 0.45, at('baker', orig, 19.84), at('multiparty', orig, 22.36), at('ada', orig, 24.56)];
      rT.forEach((tt, i) => {
        A.pop(tl, ref[i], tt - 0.15, { from: 0.85, d: 0.4 });
        if (i !== 2) sfx('tick', tt - 0.15, 0.2);
      });
      A.pulse(tl, $$('.ref rect'), rT[5] + 0.5, cue.next - rT[5] - 0.6, { to: 0.6 });
      A.bob(tl, doc, dT[5] + 0.6, rT[5] - dT[5] - 0.8, 1.5);

      // next: three green experiment cards
      A.fadeUp(tl, $('#h2'), cue.next, { y: 8 });
      sfx('whoosh', cue.next, 0.25);
      const nx = $$('.nx');
      const nT = [at('chain', cue.next, 30.32), at('resource', 32, 33.12), at('third', 37, 37.76)];
      nT.forEach((tt, i) => {
        tl.from(nx[i], { y: 20, opacity: 0, duration: 0.5, ease: 'back.out(1.6)' }, tt - 0.15);
        sfx('pop', tt - 0.15, 0.3);
      });
      A.bob(tl, ref, nT[0] + 0.5, nT[2] - nT[0] - 0.7, 1.5);
      A.pulse(tl, nx.map(x => x.querySelector('rect')), nT[2] + 0.5, dur - nT[2] - 0.6, { to: 0.55 });
    },
  };
})(window);
