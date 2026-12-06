/* F07 · Vectors */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.TFM, { t, vcard } = D;
  const HEAD = 'λn : nat. V n : nat → ∗';
  const MEM = [['V 0', '⟨⟩'], ['V 1', '⟨7⟩'], ['V 2', '⟨7, 2⟩'], ['V 3', '⟨4, 1, 7⟩']];
  const MX = i => 170 + i * 220;

  G.SCENES.F07 = {
    title: 'Vectors',
    defaults: { duration: 22, cues: { members: 8.24, promise: 13.28 } },
    svg: () =>
      `<g id="head">${O.ty(500, 75, HEAD, { s: 26, a: 'middle' })}</g>` +
      `<g id="cap0">${t(500, 130, 'V n: the vectors of length n', { a: 'middle', s: 15, c: 'd' })}</g>` +
      MEM.map(([T, v], i) => `<g id="m${i}">${O.tybox(MX(i), 190, T, { s: 22, mark: { 2: 'c' } })}</g><g id="v${i}">${vcard(MX(i), 250, v, { s: 18 })}</g>`).join('') +
      `<g id="p3">${O.tybox(250, 360, 'V 3', { s: 20, mark: { 2: 'c' } })}</g>` +
      `<g id="c3">${t(250, 405, 'promise exactly three things', { a: 'middle', s: 15, c: 'g' })}</g>` +
      `<g id="p0">${O.tybox(720, 360, 'V 0', { s: 20, c: 'r', mark: { 2: 'c' } })}</g>` +
      `<g id="x0">${O.no(770, 366, 22)}</g>` +
      `<g id="c0">${t(720, 405, 'refuse the empty vector', { a: 'middle', s: 15, c: 'r' })}</g>` +
      `<g id="cap2">${t(500, 470, 'checked before the program ever runs', { a: 'middle', s: 16, w: 700 })}</g>`,

    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = (n && n.duration) || 22;
      const hg = i => $(`#head .gl[data-i="${i}"]`);

      // the family's type writes itself; its dependency wire draws as "n" is said
      const per = 0.035;
      A.typeTerm(tl, $('#head'), 0.1, { per });
      sfx('type', 0.1, 0.3);
      A.wires(tl, $('#head'), at('n', 2, 2.48), { only: 'dep' });
      A.fadeUp(tl, $('#cap0'), at('vectors', 2, 3.56) - 0.1, { y: 6, d: 0.45 });
      // "nat to star": the kind glows
      const nts = at('nat', 5, 6.56);
      tl.to([16, 17, 18, 20, 22].map(hg), { scale: 1.3, transformOrigin: '50% 50%', duration: 0.22, yoyo: true, repeat: 1, stagger: 0.05 }, nts);

      // the members arrive in turn, each with its own vector
      const m = cue.members;
      const tm = [m, at('empty', m, 9.92) + 0.45, at('V', m + 2, 11.12) - 0.55, at('V', m + 2, 11.12)];
      const tv = [at('empty', m, 9.92), tm[1] + 0.2, tm[2] + 0.2, at('triples', m, 12.16) - 0.1];
      MEM.forEach((_, i) => {
        tl.from($(`#m${i}`), { y: -26, opacity: 0, duration: 0.45, ease: 'back.out(2)' }, tm[i]);
        tl.from($(`#v${i}`), { y: -34, opacity: 0, duration: 0.45, ease: 'bounce.out' }, tv[i]);
      });
      sfx('pop', tm[0], 0.35); sfx('pop', tm[3], 0.35);
      sfx('patter', tm[1], 0.3);
      sfx('pop', tv[3] + 0.1, 0.35);
      // the number in each member flicks coral as it lands
      MEM.forEach((_, i) => tl.to($(`#m${i} .gl[data-i="2"]`), { scale: 1.35, transformOrigin: '50% 50%', duration: 0.18, yoyo: true, repeat: 1 }, tm[i] + 0.35));

      // the promises: V 3 rises in green, V 0 is refused in red
      const p = cue.promise;
      tl.to($('#m3 rect'), { attr: { 'stroke-width': 3.5 }, duration: 0.25, yoyo: true, repeat: 1 }, p);
      tl.from($('#p3'), { x: 580, y: -170, scale: 0.6, opacity: 0, transformOrigin: '50% 50%', duration: 0.6, ease: 'power3.out' }, p + 0.05);
      sfx('whoosh', p + 0.05, 0.35);
      const pr = at('promise', p, 15.44), ex = at('exactly', pr, 16.36);
      A.fadeUp(tl, $('#c3'), pr - 0.1, { y: 6, d: 0.4 });
      tl.to($('#p3 rect'), { attr: { stroke: D.col('g') }, duration: 0.3, yoyo: true, repeat: 1 }, ex);
      sfx('ding', ex + 0.1, 0.35);
      const rf = at('refuse', ex, 18.24), em = at('empty', rf, 18.92);
      tl.to($('#m0 rect'), { attr: { 'stroke-width': 3.5 }, duration: 0.25, yoyo: true, repeat: 1 }, rf - 0.3);
      tl.from($('#p0'), { x: -550, y: -170, scale: 0.6, opacity: 0, transformOrigin: '50% 50%', duration: 0.55, ease: 'power3.out' }, rf - 0.25);
      sfx('whoosh', rf - 0.25, 0.3);
      A.pop(tl, $('#x0'), em - 0.05);
      A.shake(tl, $('#p0'), em, 5);
      sfx('blip', em, 0.45);
      A.fadeUp(tl, $('#c0'), em + 0.1, { y: 6, d: 0.4 });
      const bf = at('before', em, 20);
      A.fadeUp(tl, $('#cap2'), bf - 0.1, { y: 8, d: 0.45 });
      tl.to($('#cap2 text'), { attr: { fill: D.col('g') }, duration: 0.35, yoyo: true, repeat: 1 }, at('runs', bf, 21.28) - 0.2);

      // idle: the head breathes, the vectors bob, the promises pulse
      A.bob(tl, $('#head'), 1.4, m - 1.6, 2.5);
      A.bob(tl, $$('#v0, #v2'), tv[3] + 0.5, dur - tv[3] - 0.6, 2);
      A.bob(tl, $$('#v1, #v3'), tv[3] + 1.2, dur - tv[3] - 1.3, 2);
      A.pulse(tl, $$('#m0 .gl[data-i="2"], #m1 .gl[data-i="2"], #m2 .gl[data-i="2"], #m3 .gl[data-i="2"]'), tv[3] + 0.5, dur - tv[3] - 0.7, { to: 0.5 });
      A.pulse(tl, $('#x0'), em + 0.6, dur - em - 0.7, { to: 0.5 });
    },
  };
})(window);
