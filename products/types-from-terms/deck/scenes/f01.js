/* F01 · A type with a number in it */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.TFM, { t, vcard, prop, lamp, line } = D;
  const X3 = O.at(250, 'V 3', 2, 30);      // centre of the 3 in V 3
  const digit = (id, v) => `<g id="${id}" opacity="0">${t(X3, 100, v, { a: 'middle', s: 30, c: 'c', w: 500, m: 1 })}</g>`;

  G.SCENES.F01 = {
    title: 'A type with a number in it',
    defaults: { duration: 25.36, cues: { fit: 5.72, prop: 17.04, proof: 22.24 } },
    svg: () =>
      `<g id="v3">${O.tybox(250, 100, 'V 3', { s: 30, mark: { 2: 'c' } })}${digit('d5', '5')}${digit('d8', '8')}</g>` +
      `<g id="cap1">${t(250, 160, 'vectors of exactly three numbers', { a: 'middle', s: 15, c: 'd' })}</g>` +
      `<g id="good">${vcard(180, 230, '⟨4, 1, 7⟩', { s: 20 })}</g><g id="ok">${O.yes(250, 238, 24)}</g>` +
      `<g id="bad"><g transform="rotate(-12 330 300)">${vcard(330, 300, '⟨4, 1⟩', { s: 20, c: 'r' })}</g></g><g id="x">${O.no(388, 304, 24)}</g>` +
      `<g id="cap2">${t(250, 360, 'wrong length, wrong type', { a: 'middle', s: 14, c: 'r' })}</g>` +
      `<g id="pc">${prop(560, 60, 'P 3', { s: 30, say: '"3 is prime"', w: 300 })}</g>` +
      `<g id="cap3">${t(710, 245, 'a type that is a statement', { a: 'middle', s: 15, c: 'd' })}</g>` +
      `<g id="sock">${line(710, 156, 710, 170, 'a', { sw: 2 })}<rect x="668" y="172" width="84" height="28" rx="14" fill="none" stroke="${D.col('a')}" stroke-width="1.8" stroke-dasharray="5 4"/>${t(710, 191, '?', { a: 'middle', s: 17, c: 'a', w: 800, m: 1 })}</g>` +
      `<g id="pf">${line(710, 156, 710, 170, 'g', { sw: 2 })}${vcard(710, 186, 'a proof', { s: 14, c: 'g' })}</g>` +
      `<g id="lon">${lamp(836, 105, 'on', { r: 10 })}</g>` +
      `<g id="cap4">${t(710, 300, 'its values are proofs', { a: 'middle', s: 16, c: 'g', w: 700 })}</g>`,

    build(tl, { $, cue, at, sfx, n }) {
      const dur = (n && n.duration) || 25.36;
      // V 3 arrives; its 3 glows as "three" is said
      A.pop(tl, $('#v3'), 0.1, { from: 0.6 });
      sfx('pop', 0.15, 0.4);
      A.fadeIn(tl, $('#cap1'), at('vectors', 0, 2.8) - 0.1, 0.4);
      const three = at('three', 0, 4.16), g3 = $('#v3 .gl[data-i="2"]');
      tl.to(g3, { scale: 1.35, transformOrigin: '50% 50%', duration: 0.2, yoyo: true, repeat: 1, ease: 'power1.out' }, three);

      // ⟨4, 1, 7⟩ drops in under the type and fits
      const f = cue.fit;
      tl.from($('#good'), { y: -90, opacity: 0, duration: 0.5, ease: 'bounce.out' }, f);
      sfx('whoosh', f, 0.3);
      const fits = at('fits.', f, f + 1.5);
      A.pop(tl, $('#ok'), fits - 0.1);
      sfx('ding', fits - 0.05, 0.4);

      // ⟨4, 1⟩ comes at the type, hits, and bounces off tilted red
      const b = at('Four,', f + 1, f + 2.4);
      tl.fromTo($('#bad'), { x: -90, y: -200, opacity: 0 }, { x: -90, y: -120, opacity: 1, duration: 0.4, ease: 'power2.in' }, b);
      tl.to($('#bad'), { x: 0, y: 0, duration: 0.8, ease: 'bounce.out' }, b + 0.4);
      A.shake(tl, $('#v3'), b + 0.4, 4);
      sfx('blip', b + 0.42, 0.4);
      const wrong = at('wrong', b, b + 1.5);
      A.pop(tl, $('#x'), wrong - 0.1);
      A.fadeUp(tl, $('#cap2'), wrong + 0.1, { y: 6, d: 0.4 });

      // "Change the three": the 3 flicks to 5, to 8, and back; a different type each time
      const ch = at('three,', b + 2, 12.4);
      tl.to(g3, { opacity: 0, duration: 0.1 }, ch);
      tl.to($('#d5'), { opacity: 1, duration: 0.1 }, ch + 0.05);
      tl.to($('#d5'), { opacity: 0, duration: 0.1 }, ch + 0.65);
      tl.to($('#d8'), { opacity: 1, duration: 0.1 }, ch + 0.7);
      tl.to($('#d8'), { opacity: 0, duration: 0.1 }, ch + 1.35);
      tl.to(g3, { opacity: 1, duration: 0.1 }, ch + 1.4);
      sfx('tick', ch + 0.05, 0.3); sfx('tick', ch + 0.7, 0.3); sfx('tick', ch + 1.4, 0.3);
      const dep = at('depends', ch, 15.12);
      tl.to($('#v3 rect'), { attr: { stroke: D.col('c') }, duration: 0.3, yoyo: true, repeat: 1 }, dep);

      // a type that is a statement: P 3, its lamp dark
      const p = cue.prop;
      tl.from($('#pc'), { x: 80, opacity: 0, duration: 0.6, ease: 'power3.out' }, p);
      sfx('whoosh', p, 0.35);
      A.fadeIn(tl, $('#cap3'), at('statement.', p, p + 2.4) - 0.2, 0.4);
      const prime = at('Three', p + 2, p + 3.5);
      tl.to($('#pc text'), { opacity: 0.6, duration: 0.25, yoyo: true, repeat: 1 }, prime);

      // "What would a value of this type be?": an empty socket under the card, then a proof plugs in and the lamp lights
      const q = cue.proof;
      tl.from($('#sock'), { opacity: 0, y: 10, duration: 0.4, ease: 'power2.out' }, q);
      A.pulse(tl, $('#sock rect'), q + 0.4, 1.6, { to: 0.35 });
      const pr = at('proof.', q, dur - 0.8);
      tl.to($('#sock'), { opacity: 0, duration: 0.15 }, pr - 0.2);
      tl.from($('#pf'), { y: 40, opacity: 0, duration: 0.35, ease: 'back.out(2)' }, pr - 0.25);
      sfx('pop', pr - 0.15, 0.4);
      tl.from($('#lon'), { opacity: 0, duration: 0.25 }, pr + 0.05);
      sfx('chime', pr + 0.05, 0.45);
      A.fadeUp(tl, $('#cap4'), pr + 0.1, { y: 6, d: 0.35 });

      // idle: the vector type breathes
      A.bob(tl, $('#v3'), 0.7, Math.min(10.5, b + 0.3 - 0.7), 2.5);
      A.bob(tl, $('#good'), f + 0.6, Math.max(2.8, p - f - 0.8), 2);
    },
  };
})(window);
