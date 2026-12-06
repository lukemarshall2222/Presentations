/* F20 · Three questions */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, term, jtpl, stamp } = D;
  const Q = [[['?', 'M', '?'], '1 · well-typedness', 'is this term legal at all?'], [['Γ', 'M', 'σ'], '2 · type checking', 'is this judgement right?'], [['Γ', '?', 'σ'], '3 · term finding', 'does anything live in this type?']];
  const odd = n => { const r = Math.max(1, Math.floor(n)); return r % 2 ? r : r - 1; };

  G.SCENES.F20 = {
    title: 'Three questions',
    defaults: { duration: 20.88, cues: { check: 6.72, find: 9.36, decide: 13.36 } },
    svg: () => Q.map(([q, l, sub], i) =>
      `<g id="j${i}">${jtpl(620, 40 + i * 128, q, { w: 170, labels: i === 0 })}</g>` +
      `<g id="l${i}">${t(30, 66 + i * 128, l, { s: 18, c: 'l', w: 800 })}${t(30, 90 + i * 128, sub, { s: 14, c: 'd' })}</g>`).join('') +
      `<g id="qt">${t(620 - 301 + 170 + 23, 160, '?', { a: 'middle', s: 22, c: 'a', w: 800 })}</g>` +
      `<g id="va">${t(30, 140, 'variant, type assignment:', { s: 13, c: 'd' })}${term(195, 140, 'Γ ⊢ M : ?', { s: 15, wires: false, mark: { 8: 'a' } })}</g>` +
      `<g id="st">${stamp(500, 455, 'ALL DECIDABLE IN λ→', 'g', { s: 20 })}</g>` +
      `<g id="cap">${t(500, 525, 'in richer type systems, term finding often isn\'t', { a: 'middle', s: 14, c: 'd', it: 1 })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 20.88;
      const row = i => { const r = $(`#j${i}`), rc = [...r.querySelectorAll('rect')], tx = [...r.querySelectorAll('text')];
        return { rects: rc, slots: [tx[0], tx[2], tx[4]], seps: [tx[1], tx[3]], labs: tx.slice(5) }; };
      // a '?' slot glows amber while its question is asked
      const glow = (rect, txt, from, len) => {
        tl.to(rect, { attr: { 'fill-opacity': 0.42, 'stroke-width': 3.6 }, duration: 0.5, yoyo: true, repeat: odd(len / 0.5), ease: 'sine.inOut' }, from);
        tl.to(txt, { scale: 1.25, transformOrigin: '50% 60%', duration: 0.5, yoyo: true, repeat: odd(len / 0.5), ease: 'sine.inOut' }, from);
      };
      const build = (i, t0) => {
        const r = row(i);
        r.rects.forEach((rc, k) => tl.from([rc, r.slots[k]], { opacity: 0, scale: 0.6, transformOrigin: '50% 50%', duration: 0.35, ease: 'back.out(2)' }, t0 + k * 0.25));
        tl.from(r.seps, { opacity: 0, duration: 0.3, stagger: 0.25 }, t0 + 0.15);
        sfx('pop', t0, 0.35);
        return r;
      };

      // 1 · well-typedness: ? ⊢ M : ?
      const r0 = build(0, 0.3);
      A.fadeIn(tl, r0.labs, at('slots.', 1, 2.48), 0.4);
      tl.from(r0.labs, { y: 8, duration: 0.4, stagger: 0.12 }, at('slots.', 1, 2.48));
      const g0 = at('Given', 3, 3.52);
      A.fadeUp(tl, $('#l0'), g0);
      tl.to(r0.slots[1], { scale: 1.3, transformOrigin: '50% 60%', duration: 0.25, yoyo: true, repeat: 1 }, at('term,', g0, 3.92));
      const ty = at('type', g0, 5.28) - 0.2;
      glow(r0.rects[0], r0.slots[0], ty, cue.check - ty - 0.2);
      glow(r0.rects[2], r0.slots[2], ty, cue.check - ty - 0.2);
      sfx('blip', ty, 0.3);
      A.fadeUp(tl, $('#va'), ty + 0.6);

      // 2 · type checking: every slot filled, a ? over the turnstile
      const cc = cue.check;
      build(1, cc);
      A.fadeUp(tl, $('#l1'), cc + 0.2);
      const rt = at('right?', cc, 8.48);
      tl.from($('#qt'), { opacity: 0, y: 14, scale: 0.3, transformOrigin: '50% 50%', duration: 0.4, ease: 'back.out(2.5)' }, rt - 0.3);
      sfx('blip', rt - 0.2, 0.3);
      tl.to($('#qt'), { scale: 1.3, transformOrigin: '50% 80%', duration: 0.5, yoyo: true, repeat: odd((cue.find - rt) / 0.5), ease: 'sine.inOut' }, rt + 0.15);

      // 3 · term finding: Γ ⊢ ? : σ
      const cf = cue.find;
      const r2 = build(2, cf);
      A.fadeUp(tl, $('#l2'), cf + 0.2);
      const an = at('term', cf, 11.6) - 0.2;
      glow(r2.rects[1], r2.slots[1], an, cue.decide - an - 0.1);
      sfx('blip', an, 0.3);

      // all three decidable; the third often isn't in richer systems
      const cd = cue.decide;
      tl.from($('#st'), { scale: 2.2, opacity: 0, svgOrigin: '500 455', duration: 0.35, ease: 'power4.in' }, cd + 0.15);
      sfx('stamp', cd + 0.45, 0.6);
      tl.to($$('#j0 rect, #j1 rect, #j2 rect'), { attr: { stroke: '#5fd99a' }, duration: 0.3, yoyo: true, repeat: 1, stagger: 0.04 }, at('all', cd, 14.6));
      const ri = at('richer', cd, 17.44);
      A.fadeUp(tl, $('#cap'), ri - 0.1);
      glow(r2.rects[1], r2.slots[1], at('third', ri, 18.96) - 0.1, 1.6);

      // gentle life
      A.bob(tl, $('#st'), cd + 1, 4.2, 2);
      tl.to({}, { duration: 0.01 }, dur + 0.6);
    },
  };
})(window);
