/* F11 · Unwinding the loop (CBMC) */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, rail, arr, pill } = D;
  const BX = 70, BW = 170;
  const COPY_X = 380, COPY_W = 340, COPY_H = 46;
  const COPIES = [[86, 'copy 1'], [144, 'copy 2'], [202, 'copy 3'], [290, 'copy 100']];

  G.SCENES.F11 = {
    title: 'Unwinding the loop',
    defaults: { duration: 28, cues: { cut: 6.4, copy: 7.8, unwind: 14.9, caption: 21.3 } },
    svg: () =>
      `<g id="rail">${rail(G.RAIL[3], 3)}</g>` +
      `<g id="cfg">` +
        `<g id="cond">${box(BX, 132, BW, 56, 'b', { l: 'i < n ?', lm: 1, ls: 17 })}</g>` +
        `<g id="down">${arr(BX + BW / 2, 188, BX + BW / 2, 238, 'b')}</g>` +
        `<g id="body">${box(BX, 240, BW, 56, 'b', { l: 'body', lm: 1, ls: 17 })}</g>` +
        `<g id="exit">${arr(BX + BW, 160, BX + BW + 56, 160, 'd')}${t(BX + BW + 62, 165, 'exit', { s: 13, c: 'd' })}</g>` +
        `<g id="back"><path id="backPath" d="M${BX} 268 C ${BX - 52} 268, ${BX - 52} 160, ${BX - 7} 160" fill="none" stroke="#6aa9ff" stroke-width="2.5" stroke-linecap="round"/>` +
        `<polygon points="${BX},160 ${BX - 11},155 ${BX - 11},165" fill="#6aa9ff"/></g>` +
        `<g id="backLbl">${t(BX - 44, 222, 'back-edge', { s: 12, c: 'd', a: 'end', r: -90 })}</g>` +
        `<circle id="tok" cx="${BX + BW / 2}" cy="160" r="7" fill="#ffbf5e"/>` +
      `</g>` +
      `<g id="scis">${t(0, 0, '✂', { a: 'middle', s: 30, c: 'r' })}</g>` +
      COPIES.map(([y, l], i) => `<g class="copy" id="cp${i}">${box(COPY_X, y, COPY_W, COPY_H, 'b', { fo: 0.16, fill: '#1d2a3d' })}` +
        t(COPY_X + 16, y + 29, 'if (i < n) { body }', { s: 15, m: 1, c: 'b' }) + t(COPY_X + COPY_W - 14, y + 29, `// ${l}`, { s: 13, m: 1, c: 'd', a: 'end' }) + '</g>').join('') +
      `<g id="vdots">${t(COPY_X + COPY_W / 2, 274, '⋮', { a: 'middle', s: 26, c: 'b' })}</g>` +
      `<g id="kPill">${pill(COPY_X + COPY_W + 24, 291, 'n ≤ 100  →  100 copies', 'a', { s: 14 })}</g>` +
      `<g id="unw">${box(COPY_X, 360, COPY_W, 50, 'a', { dash: 1, fo: 0.08, l: 'assert(!(i < n))', ls: 16, lm: 1 })}</g>` +
      `<g id="unwLbl">${t(COPY_X + COPY_W + 24, 380, 'unwinding assertion:', { s: 15, c: 'a', w: 700 })}${t(COPY_X + COPY_W + 24, 402, 'did we unroll far enough?', { s: 15, c: 'a' })}</g>` +
      `<g id="cap">${t(40, 500, 'Loops become straight-line code by copying. No invariant needed.', { s: 21, w: 700 })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      A.fadeIn(tl, $('#rail'), 0, 0.6);
      A.pop(tl, $('#cond'), 0.3, { from: 0.6 });
      A.arrow(tl, $('#down'), 0.6, 0.3);
      A.pop(tl, $('#body'), 0.8, { from: 0.6 });
      A.arrow(tl, $('#exit'), 1.0, 0.3);
      A.draw(tl, $('#backPath'), 1.2, { d: 0.6 });
      tl.from($('#back polygon'), { opacity: 0, duration: 0.2 }, 1.7);
      A.fadeIn(tl, $('#backLbl'), 1.8, 0.4);

      // a token runs round and round the loop until the cut
      const tok = $('#tok'), cx = BX + BW / 2;
      tl.from(tok, { opacity: 0, duration: 0.3 }, 1.8);
      const lap = [{ x: 0, y: 0 }, { x: 0, y: 108 }, { x: BX - cx, y: 108 }, { x: BX - 38 - cx, y: 54 }, { x: BX - cx, y: 0 }, { x: 0, y: 0 }];
      let t0 = 2.0;
      while (t0 + 1.6 < cue.cut - 0.3) {
        lap.slice(1).forEach(p => { tl.to(tok, { x: p.x, y: p.y, duration: 0.3, ease: 'none' }, t0); t0 += 0.32; });
      }
      tl.to(tok, { opacity: 0, duration: 0.3 }, cue.cut - 0.3);

      // the back-edge is cut and falls away
      const c = cue.cut;
      tl.fromTo($('#scis'), { x: BX - 70, y: 190, opacity: 0, rotation: -20 }, { x: BX - 38, y: 222, opacity: 1, rotation: 0, duration: 0.35, ease: 'power2.out', immediateRender: false }, c - 0.2);
      tl.to($('#scis'), { scale: 0.8, transformOrigin: '50% 50%', duration: 0.08, yoyo: true, repeat: 3 }, c + 0.15);
      sfx('snip', c + 0.15);
      tl.to($('#backPath'), { attr: { stroke: '#ff6b6b' }, duration: 0.15 }, c + 0.2);
      tl.to([$('#back'), $('#backLbl')], { y: 40, opacity: 0, duration: 0.6, ease: 'power2.in' }, c + 0.45);
      tl.to($('#scis'), { opacity: 0, y: 260, duration: 0.5 }, c + 0.5);

      // the body is copied out, card after card
      const k = cue.copy;
      $$('.copy').forEach((g, i) => {
        const y = COPIES[i][0];
        tl.from(g, { x: BX - COPY_X, y: 240 - y, scaleX: BW / COPY_W, rotation: i % 2 ? -5 : 5, transformOrigin: '0% 0%', opacity: 0, duration: 0.7, ease: 'back.out(1.3)' }, k + 0.2 + i * 0.35 + (i === 3 ? 0.4 : 0));
        sfx('flip', k + 0.35 + i * 0.35 + (i === 3 ? 0.4 : 0), 0.5);
      });
      tl.to($('#body'), { scale: 1.06, transformOrigin: '50% 50%', duration: 0.12, yoyo: true, repeat: 7 }, k + 0.15);
      A.pop(tl, $('#vdots'), k + 1.45, { d: 0.3 });
      tl.to($('#cfg'), { opacity: 0.4, duration: 0.6 }, k + 1.8);
      const hund = at('hundred', k, k + 3.5);
      A.pop(tl, $('#kPill'), hund, { from: 0.5 });

      // the unwinding assertion closes the stack
      const u = cue.unwind;
      tl.from($('#unw'), { y: 40, opacity: 0, duration: 0.6, ease: 'back.out(1.6)' }, at('unwinding', u, u + 1.5));
      sfx('pop', at('unwinding', u, u + 1.5), 0.7);
      A.type(tl, $('#unwLbl text'), at('unwinding', u, u + 1.5) + 0.3, { cps: 40 });
      A.type(tl, $$('#unwLbl text')[1], at('Did', u, u + 3), { cps: 36 });
      const far = at('FAR', u, u + 4);
      tl.to($('#unw rect'), { attr: { 'stroke-width': 4 }, duration: 0.2, yoyo: true, repeat: 3 }, far);

      A.fadeUp(tl, $('#cap'), cue.caption);
      const copying = at('copying', cue.caption, cue.caption + 4);
      tl.to($$('.copy rect'), { attr: { 'fill-opacity': 0.4 }, duration: 0.2, yoyo: true, repeat: 1, stagger: 0.1 }, copying);
      A.bob(tl, $('#unw'), u + 2, Math.max(2, cue.caption + 3 - u), 2);
    },
  };
})(window);
