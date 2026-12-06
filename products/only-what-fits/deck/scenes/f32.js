/* F32 · Substitution keeps types */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, term, sub, shape, badge, line } = D;

  // quadratic Bézier point
  const qb = (p0, p1, p2, u) => [0, 1].map(k => (1 - u) * (1 - u) * p0[k] + 2 * (1 - u) * u * p1[k] + u * u * p2[k]);
  const NK = 15 / 28; // the copy of N shrinks from r 28 to r 15 as it seats
  // the two flight paths: from N to each x-hole (the sketch's dashed arcs)
  const PATHS = [[[470, 200], [330, 225], [215, 368]], [[470, 200], [370, 290], [285, 368]]];
  const tr = (x, y, k) => `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${k.toFixed(3)})`;

  G.SCENES.F32 = {
    title: 'Substitution keeps types',
    defaults: { duration: 17.92, cues: { copy: 4.56, result: 8.88 } },
    svg: () =>
      `<g id="lem">${box(100, 22, 800, 100, 't', { fo: 0.05 })}${t(120, 48, 'Substitution Lemma', { s: 15, c: 't', w: 800 })}</g>` +
      `<g id="l1">${t(120, 80, 'if', { s: 17, c: 'd' })}${term(140, 80, 'Γ′, x : σ, Γ″ ⊢ M : τ', { s: 18, wires: false })}</g>` +
      `<g id="l1b">${t(390, 80, 'and', { s: 17, c: 'd' })}${term(428, 80, 'Γ′ ⊢ N : σ', { s: 18, wires: false })}</g>` +
      `<g id="l2">${t(120, 108, 'then', { s: 17, c: 'd' })}${term(165, 108, 'Γ′, Γ″ ⊢ M[x := N] : τ', { s: 18, wires: false })}</g>` +
      // M with two x-holes (σ sockets) and its τ badge
      `<g id="ML">${sub(250, 250, 'M', 'p', { r: 80, s: 36 })}` +
        `<g id="stL">${line(215, 338, 215, 360, 'd', { sw: 1.5 })}${line(285, 338, 285, 360, 'd', { sw: 1.5 })}</g>` +
        `<g id="sk1">${shape(215, 375, 'σ', 13, { dash: 1, fo: 0.05 })}</g><g id="sk2">${shape(285, 375, 'σ', 13, { dash: 1, fo: 0.05 })}</g>` +
        `${t(250, 412, 'two x-holes, each of type σ', { a: 'middle', s: 13, c: 'd' })}</g>` +
      `<g id="tauL">${badge(250, 470, 'τ', { s: 18 })}</g>` +
      // N : σ
      `<g id="N">${sub(470, 200, 'N', 'p', { r: 28 })}</g><g id="sigN">${badge(470, 275, 'σ', { s: 15 })}</g>` +
      `<g id="arcs"><path id="a1" d="M448 220 Q330 230 222 358" fill="none" stroke="#ffbf5e" stroke-width="2" stroke-dasharray="5 5"/>` +
        `<path id="a2" d="M455 232 Q370 290 292 358" fill="none" stroke="#ffbf5e" stroke-width="2" stroke-dasharray="5 5"/></g>` +
      // the two flying copies of N (positioned by the timeline)
      PATHS.map((p, i) => `<g id="nc${i + 1}"><g class="mv" transform="${tr(p[2][0], p[2][1], NK)}">${sub(0, 0, 'N', 'p', { r: 28 })}</g></g>`).join('') +
      // the result
      `<g id="arw">${D.arrG('ar', 560, 360, 640, 360, 'd')}</g>` +
      `<g id="R">${sub(790, 250, 'M', 'p', { r: 80, s: 36 })}${line(755, 338, 755, 352, 'd', { sw: 1.5 })}${line(825, 338, 825, 352, 'd', { sw: 1.5 })}` +
        `${sub(755, 368, 'N', 'p', { r: 15, s: 13 })}${sub(825, 368, 'N', 'p', { r: 15, s: 13 })}<g id="tauR">${badge(790, 470, 'τ', { s: 18 })}</g></g>` +
      `<g id="rcap">${t(790, 520, 'M[x := N]: same type', { a: 'middle', s: 15, c: 't', w: 700 })}</g>`,

    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = n ? n.duration : 17.92;
      const T = '#b39dff';
      // the lemma card
      A.fadeIn(tl, $('#lem rect'), 0.1, 0.5);
      A.fadeIn(tl, $('#lem text'), 0.3, 0.4);
      const lem = at('Lemma.', 0, 2.2);
      A.fadeUp(tl, $('#l1'), 0.7);
      A.fadeUp(tl, $('#l1b'), 1.3);
      A.fadeUp(tl, $('#l2'), Math.max(1.9, lem - 0.6));
      sfx('flip', 0.6, 0.3);
      A.pulse(tl, $('#lem rect'), 2.6, Math.max(0.5, cue.copy - 3), { to: 0.6 });

      // M with its holes, and N
      const c0 = cue.copy;
      A.pop(tl, $('#ML'), c0 - 0.2, { from: 0.85, d: 0.5 });
      A.pop(tl, $('#tauL'), c0 + 0.2);
      tl.from($$('#sk1, #sk2'), { scale: 0, transformOrigin: '50% 50%', duration: 0.35, stagger: 0.12, ease: 'back.out(3)' }, c0 + 0.3);
      A.pop(tl, $('#N'), at('N', c0, c0 + 0.5));
      A.pop(tl, $('#sigN'), at('type', c0, c0 + 1.8) - 0.1);
      sfx('pop', c0 + 0.2, 0.35);
      // the dashed paths draw, then N copies itself into both holes
      const fl = at('x,', c0 + 1, c0 + 2.6);
      tl.from($$('#arcs path'), { opacity: 0, duration: 0.5, stagger: 0.15 }, fl - 0.6);
      tl.to($$('#arcs path'), { strokeDashoffset: -80, duration: dur - fl, ease: 'none' }, fl);
      PATHS.forEach((p, i) => {
        const g = $(`#nc${i + 1}`), mv = g.querySelector('.mv'), st = { u: 0 }, t0 = fl + i * 0.45;
        const put = () => { const [x, y] = qb(p[0], p[1], p[2], st.u); mv.setAttribute('transform', tr(x, y, 1 + (NK - 1) * st.u)); };
        tl.from(g, { opacity: 0, duration: 0.15 }, t0);
        tl.fromTo(st, { u: 0 }, { u: 1, duration: 0.9, ease: 'power2.inOut', onUpdate: put }, t0);
        // seated: the socket lights up
        tl.to($(`#sk${i + 1} circle`), { attr: { 'fill-opacity': 0.5, 'stroke-width': 3.5 }, duration: 0.2, yoyo: true, repeat: 1 }, t0 + 0.85);
        sfx('blip', t0 + 0.9, 0.35);
      });
      sfx('whoosh', fl, 0.3);
      // the τ badge does not move or change: a calm glow while the copies land
      tl.to($('#tauL rect'), { attr: { 'fill-opacity': 0.3 }, duration: 0.6, yoyo: true, repeat: 1, ease: 'sine.inOut' }, fl + 1.2);

      // the result glides in on the right with the same badge; the original keeps its empty holes
      const r0 = cue.result;
      A.arrow(tl, $('#ar'), r0 - 0.1);
      tl.from($('#R'), { opacity: 0, x: -120, duration: 0.9, ease: 'power2.out' }, r0 + 0.25);
      tl.to($$('#nc1, #nc2'), { opacity: 0, duration: 0.6 }, r0 + 0.25);
      sfx('whoosh', r0, 0.3);
      const same = at('same', r0, r0 + 1.6);
      A.fadeUp(tl, $('#rcap'), same);
      tl.to($$('#tauL rect, #tauR rect'), { attr: { 'fill-opacity': 0.45, 'stroke-width': 3 }, duration: 0.35, yoyo: true, repeat: 3 }, same);
      sfx('chime', same, 0.35);

      // "an x of type σ and an N of type σ look exactly alike": the holes and N's badge flash together
      const al = at('sigma', same + 1, same + 3.5);
      const al2 = at('sigma', al + 0.3, al + 1.4);
      tl.to($$('#sk1 circle, #sk2 circle'), { attr: { 'fill-opacity': 0.55, 'stroke-width': 3.2 }, duration: 0.3, yoyo: true, repeat: 3 }, al - 0.1);
      tl.to($('#sigN rect'), { attr: { 'fill-opacity': 0.5, 'stroke-width': 3.2 }, duration: 0.3, yoyo: true, repeat: 3 }, al2 - 0.1);
      const alike = at('alike.', al2, al2 + 1);
      tl.to($$('#sk1 circle, #sk2 circle, #sigN rect'), { attr: { 'fill-opacity': 0.45 }, duration: 0.4, yoyo: true, repeat: 1 }, alike);

      // gentle idle motion
      A.bob(tl, $('#N'), c0 + 1, Math.max(1.4, fl - c0 - 1.2), 2);
      A.bob(tl, $('#R'), r0 + 1.5, Math.max(1.4, dur - r0 - 2), 2);
      tl.to({}, { duration: 0.01 }, dur + 0.6);
    },
  };
})(window);
