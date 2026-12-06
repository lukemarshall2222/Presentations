/* F22 · Sets and propositions are both types */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.TFM, { t, term, dict, line } = D;
  const ROWS = O.DICT.slice(0, 4).map(([l, r, q = {}], i) => [l, r, { ...q, f: 11 + i }]);
  const tm = (id, x, y, src) => `<g id="${id}">${term(x, y, src, { s: 26, a: 'middle', wires: false })}</g>`;

  G.SCENES.F22 = {
    title: 'Sets and propositions are both types',
    defaults: { duration: 25.36, cues: { prop: 9.48, dict: 20.4 } },
    svg: () =>
      `<g id="div">${line(500, 40, 500, 222, 'k', { sw: 1.4 })}</g>` +
      `<g id="tl">${t(250, 60, 'a set is a type', { a: 'middle', s: 18, w: 800, c: 't' })}</g>` +
      tm('nat', 250, 120, 'nat : ∗') + tm('three', 250, 175, '3 : nat') +
      `<g id="cl">${t(250, 210, 'its elements are terms', { a: 'middle', s: 14, c: 'd' })}</g>` +
      `<g id="tr">${t(750, 60, 'a proposition is a type', { a: 'middle', s: 18, w: 800, c: 't' })}</g>` +
      tm('aa', 750, 120, 'A : ∗') + tm('pa', 750, 175, 'p : A') +
      `<g id="cr1">${t(729, 210, '"p proves A":', { a: 'end', s: 14, c: 'g' })}</g>` +
      `<g id="cr2">${t(735, 210, 'p is a proof object', { s: 14, c: 'g' })}</g>` +
      `<g id="dict">${dict(260, 270, ROWS, { s: 15, lh: 32 })}</g>`,

    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = (n && n.duration) || 25.36;
      const bump = (els, T, sc = 1.1) => tl.to(els, { scale: sc, transformOrigin: '50% 50%', duration: 0.18, yoyo: true, repeat: 1, ease: 'power1.out' }, T);

      // left: a set is a type, its elements are terms
      tl.from($('#div line'), { drawSVG: 0, duration: 0.8, ease: 'power1.inOut' }, 0.1);
      A.fadeUp(tl, $('#tl'), at('set', 0, 2) - 0.15, { y: 8, d: 0.45 });
      A.fadeIn(tl, $('#cl'), at('elements', 2, 4.16) - 0.1, 0.45);
      const na = at('nat', 4, 5.92) - 0.1;
      A.pop(tl, $('#nat'), na, { from: 0.6 });
      sfx('pop', na + 0.05, 0.35);
      bump($('#nat .gl[data-i="6"]'), at('type', na, 6.8) - 0.05, 1.4);
      const th = at('three', na, 7.76) - 0.1;
      A.pop(tl, $('#three'), th, { from: 0.6 });
      sfx('pop', th + 0.05, 0.35);
      bump([4, 5, 6].map(i => $(`#three .gl[data-i="${i}"]`)), at('nat', th, 8.64) - 0.05, 1.3);

      // right: a proposition is a type too; its terms are its proofs
      const pr = cue.prop;
      A.fadeUp(tl, $('#tr'), pr, { y: 8, d: 0.45 });
      sfx('whoosh', pr, 0.3);
      const aa = at('type', pr, 10.64) - 0.1;
      A.pop(tl, $('#aa'), aa, { from: 0.6 });
      sfx('pop', aa + 0.05, 0.35);
      const pt = at('terms', aa, 12.16) - 0.1;
      A.pop(tl, $('#pa'), pt, { from: 0.6 });
      sfx('pop', pt + 0.05, 0.35);
      const p1 = at('p', pt, 14) - 0.05;
      bump($('#pa'), p1, 1.12);
      A.fadeUp(tl, $('#cr1'), at('proves', p1, 16.32) - 0.15, { y: 6, d: 0.4 });
      const po = at('proof', p1, 19.12) - 0.1;
      A.fadeUp(tl, $('#cr2'), po, { y: 6, d: 0.4 });
      // a proof object: the p goes green
      tl.to($('#pa .gl[data-i="0"]'), { attr: { fill: D.col('g') }, duration: 0.35 }, po);
      bump($('#pa .gl[data-i="0"]'), po, 1.5);
      sfx('chime', po + 0.05, 0.4);

      // the Dictionary: the frame, then its first four rows slide in, each echoing its example above
      const dc = cue.dict, dict = $('#dict');
      const frame = [...dict.children].filter(el => !el.classList.contains('sf'));
      tl.from(frame, { y: 14, opacity: 0, duration: 0.5, ease: 'power2.out' }, dc);
      sfx('flip', dc, 0.35);
      const rows = [...dict.querySelectorAll('.sf')];
      const rt = [at('sets', dc, 21.84) - 0.1, at('propositions', dc, 22.4) - 0.05, at('on', dc + 2, 23.04) - 0.1, at('side', dc + 2, 23.44) - 0.05];
      const echo = ['#nat', '#aa', '#three', '#pa'];
      rows.forEach((r, i) => {
        tl.from(r, { x: -28, opacity: 0, duration: 0.4, ease: 'power2.out' }, rt[i]);
        bump($(echo[i]), rt[i] + 0.1, 1.08);
      });
      sfx('patter', rt[0], 0.35);
      // "types on the other": the λP column lights up
      const ty = at('types', rt[3], 24.28) - 0.05;
      bump(rows.map(r => r.lastElementChild), ty, 1.12);
      tl.to(frame.filter(el => el.tagName === 'text').slice(1), { scale: 1.25, transformOrigin: '50% 50%', duration: 0.2, yoyo: true, repeat: 1 }, ty);
      sfx('tick', ty, 0.3);

      // idle
      A.bob(tl, [$('#tl'), $('#cl')], 2.5, 16, 2);
      A.bob(tl, $('#tr'), pr + 0.8, Math.min(dur - pr - 1, 14.5), 2);
    },
  };
})(window);
