/* F16 · The missing rule */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.FET, { t, term, rule, note } = D;
  const PILLS = [['(var)', 'd'], ['(appl)', 'a'], ['(abst)', 'b'], ['(appl2)', 'f'], ['(abst2)', 'f']];
  const px = i => 180 + i * 160;

  G.SCENES.F16 = {
    title: 'The missing rule',
    defaults: { duration: 26.24, cues: { gap: 3.44, form: 13.84, leaves: 21.36 } },
    svg: () =>
      `<rect id="scan" x="0" y="23" width="120" height="44" rx="22" fill="#ffbf5e" fill-opacity=".14" stroke="#ffbf5e" stroke-width="1.5" opacity="0"/>` +
      PILLS.map(([n, c], i) => `<g id="p${i}">${O.rp(px(i), 30, n, c)}</g>`).join('') +
      `<g id="r2">${rule(500, 190, '(appl2)', ['Γ ⊢ M : Πα : ∗. A', 'Γ ⊢ B : ∗'], 'Γ ⊢ M B : A[α := B]', 'f', { s: 18 })}</g>` +
      `<rect id="amb" x="559" y="128" width="110" height="30" rx="8" fill="#ffbf5e" fill-opacity=".18" stroke="#ffbf5e" stroke-width="1.6"/>` +
      `<g id="qb"><circle cx="684" cy="116" r="12" fill="#ffbf5e" fill-opacity=".2" stroke="#ffbf5e" stroke-width="1.6"/>${t(684, 122, '?', { a: 'middle', s: 16, c: 'a', w: 800 })}</g>` +
      `<g id="never">${t(500, 245, 'no rule concludes anything of type ∗: this rule could never fire', { a: 'middle', s: 15, c: 'r' })}</g>` +
      `<g id="form">${rule(400, 345, '(form)', [], 'Γ ⊢ B : ∗', 'f', { s: 24, ns: 20 })}</g>` +
      `<g id="nt">${note(600, 315, 330, 'if Γ is a λ2-context, and every\nfree type variable in B is declared in Γ', { c: 'f', s: 14, r: 0 })}</g>` +
      `<g id="i1">${term(330, 460, 'α : ∗ ⊢ α → α : ∗', { s: 20, a: 'middle' })}</g>` +
      `<g id="i2">${term(680, 460, 'nat : ∗ ⊢ nat → nat : ∗', { s: 20, a: 'middle' })}</g>` +
      `<g id="cap">${t(500, 510, 'like (var): no premisses, so only at the leaves', { a: 'middle', s: 14, c: 'd' })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 26.24;
      const pr = i => $(`#p${i} rect`);

      // the rules so far, side by side; a gap opens
      PILLS.forEach((_, i) => tl.from($(`#p${i}`), { y: -20, opacity: 0, duration: 0.4, ease: 'back.out(1.8)' }, 0.1 + i * 0.22));
      sfx('tick', 0.15, 0.3);
      // "there's a gap": the row spreads a little and settles
      const gp = at('gap.', 1.5, 2.48);
      PILLS.forEach((_, i) => tl.to($(`#p${i}`), { x: (i - 2) * 6, duration: 0.3, yoyo: true, repeat: 1, ease: 'sine.inOut' }, gp - 0.1));

      // step 1: (appl2) comes down from its pill; its second premiss is owed
      const cg = cue.gap;
      tl.to(pr(3), { attr: { 'fill-opacity': 0.45 }, duration: 0.3, yoyo: true, repeat: 1 }, cg);
      tl.from($('#r2'), { y: -110, x: 160, scale: 0.5, opacity: 0, svgOrigin: '500 170', duration: 0.65, ease: 'power3.out' }, cg + 0.1);
      sfx('whoosh', cg + 0.1, 0.35);
      const bt = at('B', cg, 6.16);
      tl.from($('#amb'), { opacity: 0, scale: 1.3, transformOrigin: '50% 50%', duration: 0.35 }, bt - 0.1);
      A.pop(tl, $('#qb'), bt + 0.4, { d: 0.4 });
      sfx('blip', bt + 0.4, 0.3);
      // scan every rule for a conclusion "… : ∗"; none lights
      const sc = at('concludes', bt, 8.72) - 0.3, sd = 2.2;
      tl.set($('#scan'), { opacity: 1 }, sc);
      tl.fromTo($('#scan'), { x: px(0) - 60 }, { x: px(4) - 60, duration: sd, ease: 'power1.inOut', immediateRender: false }, sc);
      tl.to($('#scan'), { opacity: 0, duration: 0.25 }, sc + sd);
      PILLS.forEach((_, i) => {
        const w = sc + (i / 4) * sd;
        tl.to($(`#p${i}`), { opacity: 0.35, duration: 0.2 }, w + 0.05);
        sfx('tick', w + 0.05, 0.2);
      });
      tl.to($$('#p0, #p1, #p2, #p3, #p4'), { opacity: 1, duration: 0.4 }, at('so', sc + sd, 11.52));
      const nv = at('never', sc, 12.32);
      A.fadeUp(tl, $('#never'), nv - 0.2, { y: 8 });
      A.shake(tl, $('#r2'), nv + 0.2, 3);
      sfx('snip', nv + 0.2, 0.35);

      // step 2: the fix, (form), pins up in teal
      const cf = cue.form;
      tl.to($('#qb'), { scale: 1.6, opacity: 0, transformOrigin: '50% 50%', duration: 0.35, ease: 'power2.in' }, cf);
      sfx('pop', cf, 0.3);
      const fr = at('formation', cf, 14.8);
      tl.from($('#form'), { y: -40, rotation: -6, opacity: 0, svgOrigin: '420 335', duration: 0.55, ease: 'back.out(1.8)' }, fr - 0.15);
      sfx('stamp', fr + 0.2, 0.4);
      // "B is a type": the owed premiss is exactly what (form) concludes
      const bi = at('B', fr, 16.32);
      tl.to($$('#form .gl'), { fill: '#3fd1c0', duration: 0.25, yoyo: true, repeat: 1 }, bi);
      tl.to($('#amb'), { stroke: '#3fd1c0', fill: '#3fd1c0', duration: 0.3, yoyo: true, repeat: 1, repeatDelay: 0.4 }, bi);
      sfx('chime', bi, 0.3);
      A.fadeUp(tl, $('#nt'), at('as', bi, 17.76) - 0.1, { y: 10 });
      tl.to($$('#nt text'), { fill: '#3fd1c0', duration: 0.3, yoyo: true, repeat: 1 }, at('declared.', bi, 20.28) - 0.2);

      // step 3: like (var), no premisses: only at the leaves
      const cl = cue.leaves;
      tl.to(pr(0), { attr: { 'fill-opacity': 0.5 }, duration: 0.3, yoyo: true, repeat: 1 }, cl);
      tl.to($$('#form > text'), { scale: 1.2, transformOrigin: '0% 50%', duration: 0.3, yoyo: true, repeat: 1 }, cl);
      A.fadeUp(tl, $('#i1'), cl + 0.4, { y: 10 });
      A.wires(tl, $('#i1'), cl + 0.9, { only: 'type', d: 0.4 });
      A.fadeUp(tl, $('#i2'), at('has', cl, 22.88) - 0.1, { y: 10 });
      sfx('flip', cl + 0.4, 0.3); sfx('flip', at('has', cl, 22.88), 0.3);
      A.fadeUp(tl, $('#cap'), at('premises,', cl, 23.36) - 0.2, { y: 8 });
      tl.to($$('#i1 .gl, #i2 .gl'), { y: -4, duration: 0.25, yoyo: true, repeat: 1, stagger: 0.02 }, at('leaves.', cl, 25.52) - 0.5);

      // gentle life
      A.pulse(tl, $('#amb'), 6.8, 6.4, { to: 0.55 });
      A.bob(tl, $('#nt'), 18.8, 5.6, 2);
      tl.to({}, { duration: 0.01 }, dur + 0.3);
    },
  };
})(window);
