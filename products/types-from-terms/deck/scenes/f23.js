/* F23 · Inhabited means true */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.TFM, { t, vcard, prop, lamp, line } = D;
  const S = 28, W = 270, H = S * 3.2, LY = 110 + H / 2 - 3;   // card size, lamp centre y
  const X3 = 150, X4 = 580;

  G.SCENES.F23 = {
    title: 'Inhabited means true',
    defaults: { duration: 23.68, cues: { three: 2.88, four: 8.56, rule: 14.4 } },
    svg: () =>
      `<g id="p3">${prop(X3, 110, 'P 3', { s: S, say: '"3 is prime"', w: W })}</g>` +
      `<g id="p4">${prop(X4, 110, 'P 4', { s: S, say: '"4 is prime"', w: W })}</g>` +
      // P 3: an empty amber socket, then the proof plugs in and the lamp lights
      `<g id="sock">${line(285, 110 + H, 285, 110 + H + 14, 'a', { sw: 2 })}<rect x="243" y="${110 + H + 16}" width="84" height="28" rx="14" fill="none" stroke="${D.col('a')}" stroke-width="1.8" stroke-dasharray="5 4"/>${t(285, 110 + H + 35, '?', { a: 'middle', s: 17, c: 'a', w: 800, m: 1 })}</g>` +
      `<g id="pf">${line(285, 110 + H, 285, 110 + H + 14, 'g', { sw: 2 })}${vcard(285, 110 + H + 30, 'a proof', { s: 14, c: 'g' })}</g>` +
      `<g id="l3">${lamp(X3 + W - 24, LY, 'on', { r: 10 })}</g>` +
      `<g id="tr">${t(285, 290, 'true', { a: 'middle', s: 17, c: 'g', w: 700 })}</g>` +
      // P 4: no term, the lamp stays dark and a red ✗ pops
      `<g id="x4">${t(X4 + W - 44 + 18, LY + 4.5, '✗', { s: 16, c: 'r', w: 800 })}</g>` +
      `<g id="nt">${t(715, 230, 'no term can have this type', { a: 'middle', s: 14, c: 'r' })}</g>` +
      `<g id="fa">${t(715, 290, 'false', { a: 'middle', s: 17, c: 'r', w: 700 })}</g>` +
      `<g id="r1">${t(500, 410, 'a proposition is true when it is inhabited,', { a: 'middle', s: 19, w: 700 })}</g>` +
      `<g id="r2">${t(500, 440, 'and false when it is not', { a: 'middle', s: 19, w: 700 })}</g>`,

    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = (n && n.duration) || 23.68;
      const card = id => $(`#${id} rect`);

      // two statements, two dark lamps
      tl.from($('#p3'), { x: -70, opacity: 0, duration: 0.55, ease: 'power3.out' }, 0.1);
      tl.from($('#p4'), { x: 70, opacity: 0, duration: 0.55, ease: 'power3.out' }, 0.25);
      sfx('whoosh', 0.12, 0.35);
      // "a question about types": both cards brighten once
      const q = at('question', 0, 0.88);
      tl.to([card('p3'), card('p4')], { attr: { 'stroke-width': 3.2 }, duration: 0.25, yoyo: true, repeat: 1 }, q);

      // P 3: picked out, an empty socket waits, the proof plugs in, the lamp lights
      const c3 = cue.three;
      tl.to($('#p3'), { scale: 1.05, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1, ease: 'power1.out' }, c3);
      tl.to(card('p3'), { attr: { 'stroke-width': 3.2 }, duration: 0.3 }, c3);
      const term = at('term', c3, 4.88);
      tl.from($('#sock'), { opacity: 0, y: 10, duration: 0.35, ease: 'power2.out' }, term - 0.1);
      A.pulse(tl, $('#sock rect'), term + 0.3, 1.6, { to: 0.35 });
      const pr = at('proof', c3, 6.16);
      tl.to($('#sock'), { opacity: 0, duration: 0.15 }, pr - 0.15);
      tl.from($('#pf'), { y: 40, opacity: 0, duration: 0.35, ease: 'back.out(2)' }, pr - 0.2);
      sfx('pop', pr - 0.1, 0.4);
      const lit = at('lights', c3, 7.52);
      tl.from($('#l3'), { opacity: 0, scale: 0.4, transformOrigin: '50% 50%', duration: 0.3, ease: 'back.out(2.5)' }, lit - 0.2);
      sfx('chime', lit - 0.15, 0.5);
      A.fadeUp(tl, $('#tr'), lit, { y: 6, d: 0.4 });
      tl.to(card('p3'), { attr: { 'stroke-width': 2 }, duration: 0.3 }, lit);
      tl.to(card('p3'), { attr: { stroke: D.col('g') }, duration: 0.3, yoyo: true, repeat: 1, repeatDelay: 0.9 }, lit);

      // P 4: no term can exist; the lamp stays dark, a red ✗ pops
      const c4 = cue.four;
      tl.to($('#p4'), { scale: 1.05, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1, ease: 'power1.out' }, c4);
      tl.to(card('p4'), { attr: { 'stroke-width': 3.2 }, duration: 0.3 }, c4);
      // the dark lamp slides left to make room for its ✗
      const l4 = [...$$('#p4 circle'), [...$$('#p4 rect')].pop()];
      tl.to(l4, { x: -20, duration: 0.35, ease: 'power2.inOut' }, c4 + 0.5);
      const no = at('no', c4, 10);
      A.fadeUp(tl, $('#nt'), no - 0.1, { y: 6, d: 0.4 });
      const ex = at('exist', c4, 11.48);
      A.pop(tl, $('#x4'), ex - 0.1, { d: 0.4 });
      sfx('blip', ex - 0.05, 0.45);
      const dk = at('dark', c4, 13.12);
      tl.to(l4, { x: -17, duration: 0.05, yoyo: true, repeat: 5, ease: 'none' }, dk - 0.2).set(l4, { x: -20 }, dk + 0.12);
      A.fadeUp(tl, $('#fa'), dk - 0.1, { y: 6, d: 0.4 });
      tl.to(card('p4'), { attr: { 'stroke-width': 2 }, duration: 0.3 }, dk - 0.1);
      tl.to(card('p4'), { attr: { stroke: D.col('r') }, duration: 0.3, yoyo: true, repeat: 1, repeatDelay: 0.6 }, dk - 0.1);

      // the rule
      const r = cue.rule;
      A.fadeUp(tl, $('#r1'), r, { y: 8, d: 0.5 });
      sfx('flip', r, 0.3);
      const fl = at('false', r, 17.76);
      A.fadeUp(tl, $('#r2'), fl - 0.3, { y: 8, d: 0.5 });
      // "inhabited": the lit lamp flares; "false": the ✗ flares
      const inh = at('inhabited', r, 16.4);
      tl.to($('#l3'), { scale: 1.35, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1 }, inh);
      tl.to($('#x4'), { scale: 1.4, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1 }, fl);
      // "the term is its proof": the proof card and the lamp flash together
      const tm = at('term', r + 5, 22.48);
      tl.to($('#pf'), { scale: 1.12, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1 }, at('term', r, 20.16));
      tl.to($('#pf'), { scale: 1.12, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1 }, tm);

      // idle: the lit lamp glows, the cards breathe
      A.pulse(tl, $('#l3 circle'), lit + 0.4, 6.4, { to: 0.6 });
      A.bob(tl, $('#p4'), 1, 7.2, 2);
      A.bob(tl, $('#p3'), 9, 5.4, 2);
      A.pulse(tl, $('#r1'), 17.6, Math.min(4.8, dur - 17.6), { to: 0.75 });
      A.bob(tl, $('#pf'), 9.4, 4.2, 2);
    },
  };
})(window);
