/* F24 · Pause and try */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, term } = D;
  const DECL = ['α : ∗', 'β : ∗', 'f : α → β', 'x : α'];
  const ORD = ['α β f x', 'α β x f', 'α x β f', 'β α f x', 'β α x f'];
  const TX = i => 245 + i * 170;
  const RC = 2 * Math.PI * 36;
  // a teal dependency arc under the tags, from the later declaration back to the earlier one it needs (dot on the earlier end)
  const arc = (id, a, b, dy) => `<g id="${id}"><path d="M${TX(b)} 158 C${TX(b)} ${158 + dy} ${TX(a)} ${158 + dy} ${TX(a)} 158" fill="none" stroke="#3fd1c0" stroke-width="1.8"/>` +
    `<circle cx="${TX(a)}" cy="159" r="3.2" fill="#3fd1c0"/></g>`;

  G.SCENES.F24 = {
    title: 'Pause and try',
    defaults: { duration: 14.8, cues: { count: 6, five: 9.36, why: 10.2 } },
    svg: () =>
      `<g id="hd">${t(500, 45, 'pause and try', { a: 'middle', s: 17, c: 'f', w: 800 })}</g>` +
      `<g id="qq">${t(500, 80, 'in how many orders do these make a legal context?', { a: 'middle', s: 15, c: 'd' })}</g>` +
      DECL.map((d, i) => `<g id="tg${i}">${box(170 + i * 170, 110, 150, 44, 's', { fo: 0.08 })}${term(TX(i), 139, d, { s: 18, a: 'middle', wires: false })}</g>`).join('') +
      arc('a0', 0, 2, 40) + arc('a1', 1, 2, 26) + arc('a2', 0, 3, 54) +
      // the countdown ring
      `<g id="ring"><circle cx="500" cy="235" r="36" fill="none" stroke="#3fd1c0" stroke-width="5" opacity=".18"/>` +
      `<circle id="rf" cx="500" cy="235" r="36" fill="none" stroke="#3fd1c0" stroke-width="5" opacity=".8" stroke-linecap="round" stroke-dasharray="${RC.toFixed(1)}" stroke-dashoffset="0" transform="rotate(-90 500 235)"/>` +
      ['3', '2', '1'].map((n, i) => `<g id="dg${i}" opacity="0">${t(500, 247, n, { a: 'middle', s: 32, c: 'f', w: 800 })}</g>`).join('') + '</g>' +
      `<g id="five">${t(500, 330, 'five', { a: 'middle', s: 40, c: 'g', w: 800 })}</g>` +
      ORD.map((s, i) => `<g id="o${i}">${term(140 + i * 180, 400, s, { s: 22, a: 'middle', wires: false, mark: Object.fromEntries([...s].map((c, k) => [k, /[αβ]/.test(c) ? 'f' : 'i'])) })}</g>`).join('') +
      `<g id="cap">${t(500, 470, 'α and β before f; α before x', { a: 'middle', s: 17, c: 'f', w: 600 })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 14.8;
      const fitB = l => Math.floor(l / 2.8) * 2.8 + 0.01, fitP = l => Math.floor(l / 1.6) * 1.6 + 0.01;

      // your turn: the question and the four declarations
      A.pop(tl, $('#hd'), 0.05, { from: 0.6, d: 0.45 });
      sfx('pop', 0.05, 0.35);
      A.type(tl, $('#qq text'), at('In', 0, 1.2), { d: at('context?', 1, 4.8) - at('In', 0, 1.2) + 0.2 });
      const four = at('four', 1, 2.88);
      DECL.forEach((_, i) => tl.from($(`#tg${i}`), { y: -24, opacity: 0, duration: 0.4, ease: 'back.out(2)' }, four - 0.2 + i * 0.12));
      sfx('flip', four - 0.2, 0.35);
      DECL.forEach((_, i) => A.bob(tl, $(`#tg${i}`), four + 0.8 + i * 0.15, fitB(cue.five - four - 1.4), 2));

      // the pause: a teal ring drains over the real silence, counting 3-2-1
      const c0 = cue.count, c1 = cue.five, step = (c1 - c0) / 3;
      A.pop(tl, $('#ring'), c0, { d: 0.35 });
      tl.to($('#rf'), { attr: { 'stroke-dashoffset': RC }, duration: c1 - c0 - 0.1, ease: 'none' }, c0 + 0.05);
      [0, 1, 2].forEach(k => {
        const tk = c0 + k * step;
        tl.fromTo($(`#dg${k}`), { opacity: 0, scale: 1.5, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: 0.2, ease: 'power2.out' }, tk);
        tl.to($(`#dg${k}`), { opacity: 0, duration: 0.15 }, tk + step - 0.15);
        sfx('tick', tk, 0.4);
      });

      // five
      tl.to($('#ring'), { scale: 0.4, opacity: 0, y: 60, transformOrigin: '50% 50%', duration: 0.3, ease: 'power2.in' }, c1 - 0.05);
      A.pop(tl, $('#five'), c1, { d: 0.45 });
      sfx('ding', c1, 0.45);
      ORD.forEach((_, i) => A.fadeUp(tl, $(`#o${i}`), c1 + 0.2 + i * 0.1, { y: 10, d: 0.4 }));
      A.pulse(tl, $('#five'), c1 + 0.8, fitP(dur - c1 - 0.85), { to: 0.6 });

      // why: α and β must come before f, and α before x
      const wy = cue.why;
      A.type(tl, $('#cap text'), wy, { d: 1.2 });
      const glyphs = ch => $$('[id^="o"] .gl').filter(e => e.textContent === ch);
      const bf = at('before', wy, 11.92), ax = at('alpha', wy + 1, 13.12);
      tl.to($$('#tg0 rect, #tg1 rect'), { attr: { stroke: '#3fd1c0' }, duration: 0.25, yoyo: true, repeat: 1 }, at('beta', wy, 10.64));
      A.draw(tl, $$('#a0 path, #a1 path'), bf - 0.3, { d: 0.5 });
      A.fadeIn(tl, $$('#a0 circle, #a1 circle'), bf + 0.1, 0.2);
      tl.to(glyphs('f'), { attr: { fill: '#ffbf5e' }, scale: 1.3, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1 }, at('f,', wy, 12.32));
      sfx('blip', at('f,', wy, 12.32), 0.3);
      A.draw(tl, $('#a2 path'), ax, { d: 0.6 });
      A.fadeIn(tl, $('#a2 circle'), ax + 0.5, 0.2);
      tl.to(glyphs('x'), { attr: { fill: '#ffbf5e' }, scale: 1.3, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1 }, at('x.', wy, 14.16));
      sfx('blip', at('x.', wy, 14.16), 0.3);
    },
  };
})(window);
