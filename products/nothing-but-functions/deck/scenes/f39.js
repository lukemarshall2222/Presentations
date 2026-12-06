/* F39 · As powerful as any computer */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box } = D;
  const card = (id, x, y, c, name, sub) => `<g id="${id}">${box(x, y, 280, 90, c, { fo: 0.08 })}${t(x + 140, y + 40, name, { a: 'middle', s: 20, c, w: 700 })}${t(x + 140, y + 68, sub, { a: 'middle', s: 14, c: 'd' })}</g>`;
  // idle loops: an odd number of repeats, so a yoyo ends where it started
  const odd = (len, p) => { const n = Math.max(1, Math.floor(len / p)); return (n % 2 ? n : n - 1) * p + 0.01; };

  G.SCENES.F39 = {
    title: 'As powerful as any computer',
    defaults: { duration: 18.72, cues: { others: 7.2, thesis: 13.44 } },
    svg: () =>
      `<g id="core"><rect id="glow" x="372" y="212" width="256" height="126" rx="16" fill="none" stroke="#5fd99a" stroke-width="2" opacity="0"/>` +
      `${box(380, 220, 240, 110, 'g', { fo: 0.12 })}${t(500, 270, 'the computable', { a: 'middle', s: 20, c: 'g', w: 700 })}${t(500, 298, 'functions', { a: 'middle', s: 20, c: 'g', w: 700 })}</g>` +
      card('ch', 40, 60, 'b', 'λ-definable', 'Church, 1936') + D.arrG('ach', 280, 150, 390, 220, 'b') +
      card('tu', 680, 60, 'a', 'Turing machines', 'Turing, 1936') + D.arrG('atu', 720, 150, 610, 220, 'a') +
      card('hg', 40, 400, 'v', 'Herbrand–Gödel', 'systems of equations') + D.arrG('ahg', 280, 400, 390, 330, 'v') +
      card('gr', 680, 400, 'o', 'general recursive', 'functions') + D.arrG('agr', 720, 400, 610, 330, 'o') +
      `<g id="th">${t(500, 540, 'the Church–Turing thesis', { a: 'middle', s: 18, c: 'i', w: 700 })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 18.72;
      // mo[0]: Church, then Turing; each arrow lands in the same box
      A.fadeUp(tl, $('#ch'), 0.2, { y: -14 });
      sfx('flip', 0.2, 0.35);
      const df = at('definable', 1, 2.16);
      A.arrow(tl, $('#ach'), df - 0.2);
      A.pop(tl, $('#core'), df + 0.3, { from: 0.7 });
      sfx('pop', df + 0.3, 0.35);
      const tu = at('Turing', 4, 4.72);
      A.fadeUp(tl, $('#tu'), tu, { y: -14 });
      sfx('flip', tu, 0.35);
      A.arrow(tl, $('#atu'), at('machines.', tu, 6.0) - 0.2);

      // mo[1]: the other two join from below; the core glows: all the same functions
      const o = cue.others;
      A.fadeUp(tl, $('#hg'), o, { y: 14 });
      A.arrow(tl, $('#ahg'), o + 0.4);
      const sm = at('same', o, 9.12);
      tl.to($('#glow'), { opacity: 1, duration: 0.35, yoyo: true, repeat: 1 }, sm);
      tl.fromTo($('#glow'), { attr: { x: 380, y: 220, width: 240, height: 110 } }, { attr: { x: 364, y: 204, width: 272, height: 142 }, duration: 0.7, immediateRender: false }, sm);
      sfx('chime', sm, 0.35);
      const ev = at('every', o, 11.12) - 0.3;
      A.fadeUp(tl, $('#gr'), ev, { y: 14 });
      A.arrow(tl, $('#agr'), ev + 0.4);
      sfx('flip', o, 0.3); sfx('flip', ev, 0.3);

      // mo[2]: the thesis, worded as a thesis
      const th = cue.thesis;
      A.fadeUp(tl, $('#th'), th, { y: 10 });
      const ct = at('Church-Turing', th, 17.04);
      tl.to($('#th text'), { attr: { fill: '#5fd99a' }, duration: 0.4, yoyo: true, repeat: 1 }, ct);
      tl.to($$('.arrow polygon'), { scale: 1.5, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1, stagger: 0.08 }, ct);
      sfx('ding', ct + 0.2, 0.4);

      // idle
      A.pulse(tl, $('#core rect:nth-of-type(2)'), df + 1, odd(o - df - 1.2, 0.8), { to: 0.6 });
      A.bob(tl, $$('#ch, #tu'), tu + 1.5, odd(o - tu - 1.6, 1.4), 2);
      A.pulse(tl, $('#core'), ev + 1.2, odd(dur - ev - 1.4, 0.8), { to: 0.75 });
      tl.to({}, { duration: 0.01 }, dur + 1.2);
    },
  };
})(window);
