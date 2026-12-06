/* F26 · The surprise */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.TFT, { t, term, shelf, arr } = D;
  const J1 = 'x : ' + O.RED;          // the (var) judgement
  const TY0 = O.len('x : ');          // where its type starts

  G.SCENES.F26 = {
    title: 'The surprise',
    defaults: { duration: 29.52, cues: { computes: 12.48, fails: 18.64 } },
    svg: () =>
      `<g id="shelf">${shelf(60, 60, 360, ['β : ∗', 'x : ' + O.RED])}</g>` +
      // the redex glows teal when it computes
      `<g id="j1">${term(520, 140, J1, { s: 24, wires: false, hl: [[TY0, O.len(J1), 'f', 0.14]] })}</g>` +
      `<g id="var">${t(520, 180, '(var)', { s: 14, c: 'd', w: 700 })}</g>` +
      `<g id="ok">${O.yes(890, 140)}</g>` +
      D.arrG('carr', 680, 160, 680, 230, 'f') +
      `<g id="ctx">${t(695, 205, 'computes to', { s: 14, c: 'f' })}</g>` +
      `<g id="bb">${O.ty(640, 260, 'β → β', { s: 24 })}</g>` +
      `<g id="want">${term(520, 360, 'x : β → β', { s: 30, wires: false })}</g>` +
      `<g id="q">${t(720, 360, '?', { s: 30, c: 'a', w: 800 })}</g>` +
      `<g id="no">${O.no(720, 360, 30)}</g>` +
      `<g id="nd">${t(520, 410, 'not derivable: no rule computes a type', { s: 17, c: 'r', w: 600 })}</g>`,

    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = (n && n.duration) || 29.52, R = D.col('r');

      // the context: the panel, then β : ∗ and x : … as they are declared
      const sh = [...$('#shelf').children];               // rect, title, then [tag rect, term group] per declaration
      tl.from(sh.slice(0, 2), { opacity: 0, duration: 0.5 }, 0.2);
      const b = at('beta', 2, 3.04), x = at('x', b, 4.8);
      tl.from(sh.slice(2, 4), { x: -20, opacity: 0, duration: 0.4, ease: 'power2.out' }, b - 0.1);
      sfx('pop', b, 0.35);
      tl.from(sh.slice(4, 6), { x: -20, opacity: 0, duration: 0.4, ease: 'power2.out' }, x - 0.1);
      sfx('pop', x, 0.35);

      // (var): x has that type, green ✓
      const v = at('variable', x, 9.68), has = at('type', v, 11.68);
      A.typeTerm(tl, $('#j1'), v - 0.2, { per: 0.03 });
      tl.from($('#j1 .hl'), { opacity: 0, duration: 0.3 }, cue.computes);
      A.fadeIn(tl, $('#var'), v + 0.3, 0.4);
      A.pop(tl, $('#ok'), has);
      sfx('ding', has, 0.35);

      // that type computes to β → β
      const c = cue.computes;
      tl.to($('#j1 .hl'), { attr: { 'fill-opacity': 0.4 }, duration: 0.25, yoyo: true, repeat: 1 }, c);
      A.arrow(tl, $('#carr'), c + 0.15, 0.45);
      A.fadeIn(tl, $('#ctx'), c + 0.4, 0.4);
      sfx('shimmer', c + 0.2, 0.35);
      const bb = at('beta', c, 13.92);
      tl.from($('#bb'), { y: -24, opacity: 0, duration: 0.45, ease: 'back.out(1.8)' }, bb - 0.15);

      // so surely x : β → β ?
      const sx = at('x', c, 16.32);
      A.typeTerm(tl, $('#want'), sx - 0.2, { per: 0.05 });
      sfx('type', sx - 0.2, 0.3);
      const q = at('beta?', sx, 17.76);
      A.pop(tl, $('#q'), q - 0.1);
      A.pulse(tl, $('#q'), q + 0.4, cue.fails - q - 0.4, { to: 0.4 });

      // it doesn't: the ? becomes a red ✗, the judgement turns red and shakes
      const f = cue.fails;
      tl.to($('#q'), { opacity: 0, scale: 0.4, transformOrigin: '50% 50%', duration: 0.2 }, f);
      A.pop(tl, $('#no'), f + 0.05);
      tl.to($$('#want .gl'), { fill: R, duration: 0.3 }, f + 0.1);
      A.shake(tl, $('#want'), f + 0.2, 5);
      sfx('zap', f + 0.05, 0.4);
      const nr = at('no', f, 21.28);
      A.fadeUp(tl, $('#nd'), nr - 0.1, { y: 8, d: 0.45 });

      // everyone can see it computes: the teal arrow and β → β glow again; the rules can't: the ✗ shakes
      const ev = at('computes', nr, 26.16);
      tl.to($('#carr line'), { attr: { 'stroke-width': 4.5 }, duration: 0.3, yoyo: true, repeat: 3 }, ev - 0.3);
      tl.to($('#bb'), { scale: 1.12, svgOrigin: '676 252', duration: 0.3, yoyo: true, repeat: 1 }, at('beta', ev, 26.8));
      const cant = at("can't", ev, 28.88);
      A.shake(tl, $('#no'), cant - 0.2, 6);
      sfx('snip', cant - 0.2, 0.3);

      // idle: the ✓ breathes, then the red verdict pulses
      A.pulse(tl, $('#ok'), has + 0.6, c - has - 0.6, { to: 0.5 });
      A.pulse(tl, $('#nd'), nr + 0.6, ev - nr - 0.9, { to: 0.55 });
      A.bob(tl, $('#bb'), bb + 0.5, ev - bb - 1);
      tl.to({}, { duration: 0.01 }, dur - 0.02);
    },
  };
})(window);
