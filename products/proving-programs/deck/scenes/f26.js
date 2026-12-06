/* F26 · Ownership helps · Meeting Point #2 (Verus) */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { P, t, box, rail, arr, line } = D;
  const MX = 720, MY = 240, MK = 1.15; // freeze-frame #2, built piece by piece (same drawing as SB_DRAW.mp2)

  const mp2Parts = () => {
    let code = `<rect x="-150" y="-56" width="112" height="112" rx="10" fill="${P.b}" fill-opacity=".16" stroke="${P.b}" stroke-width="2.5"/>`;
    for (let i = 0; i < 5; i++) code += `<rect x="-136" y="${-40 + i * 18}" width="${[70, 54, 80, 46, 62][i]}" height="7" rx="3" fill="${P.b}" opacity="${0.75 - i * 0.12}"/>`;
    const edges = `<g id="eL"><rect x="-160" y="-56" width="7" height="112" rx="3" fill="${P.a}"/>${t(-156, -66, 'requires', { s: 11, c: 'a', w: 700 })}</g>` +
      `<g id="eR"><rect x="-35" y="-56" width="7" height="112" rx="3" fill="${P.a}"/>${t(-46, 74, 'ensures', { s: 11, c: 'a', w: 700 })}</g>`;
    const obs = [-58, -14, 30].map((yy, i) => `<g class="ob">${arr(-22, 0, 24, yy + 14, 'a', { sw: 1.8, h: 8 })}` +
      box(28, yy, 104, 30, 'a', { fo: 0.14, rx: 7 }) + t(40, yy + 20, '✓ ' + ['entry', 'preserve', 'exit'][i], { s: 13, c: 'a', w: 700 }) + '</g>').join('');
    return `<g transform="translate(${MX} ${MY}) scale(${MK})"><g id="mpCode">${code}</g>${edges}${obs}</g>`;
  };

  G.SCENES.F26 = {
    title: 'Ownership helps · Meeting Point #2',
    defaults: { duration: 21, cues: { token: 1.4, perms: 7.3, freeze: 12.3, edges: 14.9, alone: 18.8 } },
    svg: () =>
      `<g id="rail">${rail(G.RAIL[5], -1)}</g>` +
      `<g id="left">` +
      `<g id="fa">${box(40, 130, 130, 60, 'b', { l: 'fn a', lm: 1 })}</g><g id="fb">${box(270, 130, 130, 60, 'b', { l: 'fn b', lm: 1 })}</g>` +
      `<g id="aAB">${arr(172, 160, 266, 160, 'v')}</g>` +
      `<g id="t1">${t(40, 240, 'Safe Rust: no aliased mutation,\nso no heap-aliasing model needed.', { s: 15 })}</g>` +
      `<g id="heap"><rect x="40" y="282" width="150" height="34" rx="8" fill="#8b919c" fill-opacity=".1" stroke="#8b919c" stroke-width="2" stroke-dasharray="5 5"/>` +
      t(115, 304, 'heap model', { a: 'middle', s: 14, c: 'd', w: 600 }) + '</g>' +
      `<line id="hStrike" x1="34" y1="299" x2="196" y2="299" stroke="#ff6b6b" stroke-width="3" stroke-linecap="round"/>` +
      `<g id="t2">${t(40, 372, 'Low-level code: tracked ghost\npermissions, passed like tokens.', { s: 15, c: 'v' })}</g>` +
      `</g>` +
      `<g id="tok"><circle cx="105" cy="112" r="17" fill="#b39dff" fill-opacity=".3" stroke="#b39dff" stroke-width="2.5"/>${t(105, 117, 'perm', { a: 'middle', s: 11, c: 'v', w: 700 })}</g>` +
      `<g id="mp">${mp2Parts()}</g>` +
      `<g id="mpTag">${t(MX, 90, 'MEETING POINT #2', { a: 'middle', s: 14, c: 'dv', w: 800 })}</g>` +
      `<g id="capA">${t(MX, 420, 'Code becomes obligations.', { a: 'middle', s: 19, w: 700 })}</g>` +
      `<g id="capB">${t(MX, 446, 'Each function is checked alone.', { a: 'middle', s: 19, w: 700 })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      A.fadeIn(tl, $('#rail'), 0, 0.6);
      tl.from([$('#fa'), $('#fb')], { y: 20, opacity: 0, duration: 0.5, stagger: 0.15, ease: 'back.out(1.6)' }, 0.2);
      A.draw(tl, $('#aAB line'), 0.7, { d: 0.4 });
      A.fadeIn(tl, $('#aAB polygon'), 1.0, 0.2);

      // one owner at a time: no aliasing, so no heap model
      const k = cue.token;
      A.pop(tl, $('#tok'), k, { ease: 'back.out(2.6)' });
      sfx('pop', k, 0.6);
      A.fadeUp(tl, $('#t1'), k + 0.4);
      const h = at('heap', k, k + 4);
      A.fadeIn(tl, $('#heap'), h - 0.3, 0.3);
      A.draw(tl, $('#hStrike'), h + 0.3, { d: 0.35 });
      tl.to($('#heap'), { opacity: 0.35, duration: 0.3 }, h + 0.6);
      sfx('snip', h + 0.3, 0.5);

      // ghost permissions hop between functions like tokens
      const p = cue.perms;
      A.fadeUp(tl, $('#t2'), p);
      for (let i = 0; i < 3; i++) {
        const s = p + 0.6 + i * 1.4, dx = i % 2 ? 0 : 230;
        tl.to($('#tok'), { x: dx, duration: 1, ease: 'power2.inOut' }, s);
        tl.to($('#tok'), { y: -26, duration: 0.5, yoyo: true, repeat: 1, ease: 'sine.out' }, s);
        sfx('whoosh', s, 0.35);
      }

      // Meeting Point #2: code becomes obligations; specs at the edges; checked alone
      const f = cue.freeze;
      tl.to([$('#left'), $('#tok')], { opacity: 0.25, duration: 0.6 }, f);
      A.fadeUp(tl, $('#mpTag'), f);
      // the code block grows out of fn b
      tl.from($('#mpCode'), { x: -320, y: -60, scale: 0.6, opacity: 0, transformOrigin: '50% 50%', duration: 0.9, ease: 'power3.inOut' }, f + 0.2);
      sfx('whoosh', f + 0.2, 0.6);
      const e = cue.edges;
      tl.from($$('#mp .ob'), { x: -60, opacity: 0, scale: 0.5, transformOrigin: '0% 50%', duration: 0.5, stagger: 0.25, ease: 'back.out(1.8)' }, e);
      sfx('pop', e, 0.5); sfx('pop', e + 0.25, 0.45); sfx('pop', e + 0.5, 0.4);
      A.fadeUp(tl, $('#capA'), e + 0.3);
      const sp = at('specs', e, e + 1.8);
      tl.from($('#eL'), { x: -40, opacity: 0, duration: 0.5, ease: 'back.out(2)' }, sp);
      tl.from($('#eR'), { x: 40, opacity: 0, duration: 0.5, ease: 'back.out(2)' }, sp + 0.15);
      sfx('flip', sp, 0.5);
      // each function alone: the finished freeze-frame gives one small pulse
      const a = cue.alone;
      A.fadeUp(tl, $('#capB'), a);
      tl.to($('#mp'), { scale: 1.04, svgOrigin: `${MX} ${MY}`, duration: 0.3, yoyo: true, repeat: 1 }, a + 0.3);
      sfx('chime', a + 0.3, 0.6);
      A.bob(tl, $('#mp'), a + 1, 2.8, 2);
    },
  };
})(window);
