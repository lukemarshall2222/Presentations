/* F24 · Modularity, and Z3 (Verus) */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, rail, code, mach, arrG } = D;
  const BARS = [150, 120, 170, 100, 130];

  G.SCENES.F24 = {
    title: 'Modularity, and Z3',
    defaults: { duration: 34, cues: { caller: 2.7, collapse: 7, call: 10, obligation: 19, unsat: 24.5, nobound: 30 } },
    svg: () =>
      `<g id="rail">${rail(G.RAIL[5], -1)}</g><g id="railOn" opacity="0">${rail(G.RAIL[5], 6)}</g>` +
      // the caller
      `<g id="caller"><rect id="callHl" x="42" y="140" width="196" height="21" rx="5" fill="#ffbf5e" opacity="0"/>` +
      code(30, 90, ['fn caller(k: u32) {', 'a|    // needs k <= 92681', '    let t = sum_to(k);', '    …', '}'], { s: 14 }) + '</g>' +
      // sum_to: the full body, which collapses into its contract
      `<rect id="bodyBox" x="300" y="80" width="220" height="150" rx="10" fill="#8b919c" fill-opacity=".06" stroke="#8b919c" stroke-width="2"/>` +
      `<g id="bodyLbl">${t(410, 106, 'sum_to: full body', { a: 'middle', s: 14, c: 'd' })}</g>` +
      BARS.map((w, i) => `<rect class="bar" x="320" y="${122 + i * 20}" width="${w}" height="8" rx="4" fill="#8b919c" opacity=".35"/>`).join('') +
      `<rect id="reqHl" x="318" y="268" width="184" height="22" rx="5" fill="#ffbf5e" opacity="0"/>` +
      `<rect id="ensHl" x="318" y="292" width="184" height="22" rx="5" fill="#ffbf5e" opacity="0"/>` +
      `<g id="req">${t(410, 284, 'requires n ≤ 92681', { a: 'middle', s: 13, m: 1, c: 'a' })}</g>` +
      `<g id="ens">${t(410, 308, 'ensures s = tri(n)', { a: 'middle', s: 13, m: 1, c: 'a' })}</g>` +
      `<g id="ctrLbl">${t(410, 346, 'the contract is all a caller sees', { a: 'middle', s: 12.5, c: 'd' })}</g>` +
      arrG('aReq', 262, 150, 297, 272, 'a', { sw: 2 }) +
      arrG('aEns', 297, 302, 262, 174, 'g', { sw: 2 }) +
      `<g id="l1">${t(30, 262, 'At the call: assert requires,', { s: 14, c: 'a' })}</g>` +
      `<g id="l2">${t(30, 284, 'then assume ensures.', { s: 14, c: 'g' })}</g>` +
      // the obligation goes to Z3
      `<g id="obW"><g id="ob">${box(560, 100, 210, 96, 'a', { fo: 0.11 })}${t(574, 126, 'Obligation', { c: 'a', s: 15, w: 700 })}` +
      t(574, 152, 'assumptions', { s: 14, m: 1 }) +
      `<g id="gFront">${t(574, 176, '∧ goal', { s: 14, m: 1 })}</g><g id="gBack" opacity="0">${t(574, 176, '∧ ¬goal', { s: 14, m: 1, c: 'r', w: 700 })}</g></g></g>` +
      arrG('aZ', 772, 148, 818, 148) +
      `<g id="z3">${mach(878, 148, { l: 'Z3' })}</g>` +
      `<g id="unsat">${t(878, 262, 'unsat', { a: 'middle', s: 24, w: 800, c: 'g' })}${t(878, 290, '⇒ proven ✓', { a: 'middle', s: 16, c: 'g' })}</g>` +
      `<g id="nb">${box(560, 214, 210, 40, 'g', { fo: 0.1, dash: 1, rx: 20 })}${t(665, 239, '∀ n · no unwinding', { a: 'middle', s: 14, c: 'g', w: 700 })}</g>` +
      `<g id="cap1">${t(30, 430, 'Each function is checked alone, trusting only its neighbours’ promises.', { s: 20, w: 700 })}</g>` +
      `<g id="cap2">${t(30, 462, 'Same ¬ trick as CBMC, but over integers and functions: no bound.', { s: 16, c: 'd' })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      A.fadeIn(tl, $('#rail'), 0, 0.6);

      // sum_to's body sits there, fully visible
      tl.from($('#bodyBox'), { opacity: 0, scale: 0.9, transformOrigin: '50% 50%', duration: 0.5 }, 0.3);
      A.fadeIn(tl, $('#bodyLbl'), 0.5);
      tl.from($$('.bar'), { scaleX: 0, transformOrigin: '0% 50%', duration: 0.4, stagger: 0.08 }, 0.6);

      // the caller arrives and points at the call, without looking inside
      const c = cue.caller;
      tl.from($('#caller'), { x: -80, opacity: 0, duration: 0.7, ease: 'back.out(1.4)' }, c);
      sfx('whoosh', c, 0.6);
      tl.to($('#callHl'), { opacity: 0.3, duration: 0.3, yoyo: true, repeat: 3 }, at('never', c, c + 1.8));
      A.bob(tl, $('#caller'), c + 1, 26, 2);

      // the body collapses into its contract badge
      const k = cue.collapse;
      tl.to($$('.bar'), { scaleX: 0, opacity: 0, transformOrigin: '0% 50%', duration: 0.35, stagger: 0.05 }, k);
      tl.to($('#bodyLbl'), { opacity: 0, y: -8, duration: 0.3 }, k);
      tl.to($('#bodyBox'), { attr: { y: 256, height: 70 }, stroke: '#ffbf5e', fill: '#ffbf5e', duration: 0.9, ease: 'power3.inOut' }, k + 0.2);
      tl.to($('#bodyBox'), { attr: { 'fill-opacity': 0.14 }, duration: 0.5 }, k + 0.6);
      sfx('whoosh', k + 0.2, 0.5);
      A.type(tl, $('#req text'), k + 1.0, { cps: 40 });
      A.type(tl, $('#ens text'), k + 1.4, { cps: 40 });
      sfx('pop', k + 1.0, 0.6);
      A.fadeUp(tl, $('#ctrLbl'), k + 1.8);

      // at the call: assert requires, then assume ensures
      const ck = at('CHECKS', cue.call, cue.call + 0.8), as = at('assumes', cue.call, cue.call + 2);
      A.arrow(tl, $('#aReq'), ck, 0.5);
      tl.to($('#reqHl'), { opacity: 0.32, duration: 0.25, yoyo: true, repeat: 1 }, ck + 0.4);
      A.fadeUp(tl, $('#l1'), ck);
      sfx('pop', ck + 0.4, 0.5);
      A.arrow(tl, $('#aEns'), as, 0.5);
      tl.to($('#ensHl'), { opacity: 0.32, duration: 0.25, yoyo: true, repeat: 1 }, as);
      A.fadeUp(tl, $('#l2'), as);
      sfx('pop', as + 0.4, 0.5);
      A.fadeUp(tl, $('#cap1'), at('Each', cue.call, cue.call + 4));

      // an obligation leaves for Z3; its goal flips to ¬goal, the CBMC trick again
      const o = cue.obligation, ob = $('#ob');
      tl.to($('#railOn'), { opacity: 1, duration: 0.4 }, o);
      tl.from($('#obW'), { x: -250, y: 170, scale: 0.4, opacity: 0, transformOrigin: '0% 0%', duration: 0.8, ease: 'power3.out' }, o);
      sfx('whoosh', o, 0.7);
      tl.from($('#z3'), { x: 120, opacity: 0, duration: 0.7, ease: 'back.out(1.6)' }, o + 0.3);
      A.arrow(tl, $('#aZ'), o + 0.9);
      const f = at('negation', o, o + 2.2);
      tl.to(ob, { scaleX: 0, svgOrigin: '665 148', duration: 0.25, ease: 'power2.in' }, f)
        .set($('#gFront'), { opacity: 0 }, f + 0.25)
        .set($('#gBack'), { opacity: 1 }, f + 0.25)
        .to(ob, { scaleX: 1, svgOrigin: '665 148', duration: 0.5, ease: 'back.out(2.4)' }, f + 0.25);
      sfx('flip', f + 0.1);
      // Z3 searches for a model, finds none
      tl.to(A.pupil($('#z3')), { x: -9, duration: 0.2, yoyo: true, repeat: 7, ease: 'power1.inOut' }, f + 1);
      tl.to(ob, { x: '+=4', duration: 0.12, yoyo: true, repeat: 3 }, cue.unsat - 0.6);

      // unsat ⇒ proven
      const u = cue.unsat;
      A.pop(tl, $('#unsat'), u, { ease: 'back.out(2.6)' });
      tl.to($('#ob > rect'), { stroke: '#5fd99a', duration: 0.4 }, u + 0.2);
      sfx('ding', u + 0.1, 0.8);

      // no bound
      A.pop(tl, $('#nb'), cue.nobound, { from: 0.6 });
      A.fadeUp(tl, $('#cap2'), cue.nobound + 0.4);
      sfx('shimmer', cue.nobound, 0.5);
      A.bob(tl, $('#z3'), u + 0.8, 7, 2);
    },
  };
})(window);
