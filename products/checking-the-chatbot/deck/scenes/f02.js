/* F02 · A cheaper way in */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, line, page, bridge, mach, stamp } = D, { R1, R2 } = G.PARK;
  const OR = '#ff9f6b';

  // receipt tape whose rows are separate groups (<g class="row">), so they can print one by one
  const receiptG = (id, x, y, rows, o = {}) => {
    const w = o.w || 220, lh = 22, h = rows.length * lh + 30;
    let zz = `M${x} ${y} H${x + w} V${y + h}`;
    for (let i = 0; i < 10; i++) zz += ` l${-w / 20} 7 l${-w / 20} -7`;
    let s = `<g class="ttl">${t(x + w / 2, y - 10, o.title, { a: 'middle', s: 13, c: 'd', w: 700 })}</g>` +
      `<path class="tape" d="${zz} Z" fill="#e9e5dd" fill-opacity=".1" stroke="${D.P.p}" stroke-width="2" stroke-linejoin="round"/>`;
    rows.forEach(([l, v, c], i) => {
      const last = i === rows.length - 1;
      s += `<g class="row${last ? ' tot' : ''}">` + (last ? line(x + 12, y + 14 + i * lh, x + w - 12, y + 14 + i * lh, 'd', { sw: 1, dash: 1 }) : '') +
        t(x + 12, y + 30 + i * lh, l, { s: 13, c: c || 'p', w: last ? 800 : 500 }) + t(x + w - 12, y + 30 + i * lh, v, { s: 13, c: c || 'i', m: 1, a: 'end', w: last ? 800 : 500 }) + '</g>';
    });
    return `<g id="${id}">${s}</g>`;
  };

  // the bridge's lower rope, so a packet can ride along it
  const BX1 = 240, BX2 = 760, BY = 452, SAG = 26;
  const ropeY = x => { const u = (x - BX1) / (BX2 - BX1); return BY + SAG * 2 * u * (1 - u); };

  G.SCENES.F02 = {
    title: 'A cheaper way in',
    defaults: { duration: 14.72, cues: { wrong: 0, door: 1.6, receipt: 3.12, pull: 4.96 } },
    svg: () =>
      `<g id="top">` +
      receiptG('r1', 50, 70, R1, { w: 290, title: 'what the judges checked' }) +
      `<g id="door"><rect class="glow" x="354" y="152" width="52" height="86" rx="5" fill="${OR}" opacity=".08"/>` +
      `<rect class="frame" x="352" y="150" width="56" height="90" rx="6" fill="none" stroke="${OR}" stroke-width="2.5" stroke-dasharray="5 5"/>` +
      `<rect class="leaf" x="355" y="153" width="50" height="84" rx="4" fill="${OR}" fill-opacity=".55" stroke="${OR}" stroke-width="1.5"/>` +
      `<g class="lab">${t(380, 262, 'buy 15\ncredits', { a: 'middle', s: 12, c: OR, w: 700 })}</g></g>` +
      receiptG('r2', 430, 70, R2, { w: 300, title: 'the Loophole' }) +
      `<g id="wrong">${stamp(860, 150, 'WRONG', 'r', { s: 24, r: -10 })}</g>` +
      `</g>` +
      `<g id="panel"><rect x="30" y="378" width="940" height="160" rx="12" fill="#111318" stroke="#2c313b"/></g>` +
      `<g id="eng">${page(70, 400, 150, 110, { title: 'English' })}</g>` +
      `<g id="br"><g class="sway">${bridge(BX1, BX2, BY, {})}</g></g>` +
      `<circle id="pkt" cx="${BX1}" cy="${BY - 9}" r="6" fill="#b39dff" opacity="0"/>` +
      `<g id="brl">${t(500, BY + SAG + 30, 'English → logic: done by an LLM', { a: 'middle', s: 13, c: 'v', w: 700 })}</g>` +
      `<g id="sol">${mach(850, 448, { l: 'solver', k: 0.85 })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 14.72;
      // the receipt the judges checked is already there
      A.fadeUp(tl, $('#r1'), 0, { d: 0.45 });
      const wr = at('wrong.', 0, 0.92);
      tl.to($$('#r1 .tot text'), { attr: { fill: '#ff6b6b' }, duration: 0.15, yoyo: true, repeat: 3 }, wr);
      A.shake(tl, $('#r1 .tot'), wr, 4);
      sfx('zap', wr, 0.4);

      // a dotted side door opens on the receipt
      const d = cue.door;
      tl.from($('#door .frame'), { scaleY: 0, opacity: 0, svgOrigin: '380 240', duration: 0.45, ease: 'back.out(2)' }, d);
      tl.fromTo($('#door .leaf'), { scaleX: 1, opacity: 1 }, { scaleX: 0.05, opacity: 0, svgOrigin: '355 195', duration: 0.6, ease: 'power2.in', immediateRender: false }, d + 0.45);
      tl.set($('#door .leaf'), { opacity: 0 }, 0);
      tl.set($('#door .leaf'), { opacity: 1 }, d + 0.44);
      tl.from($('#door .glow'), { opacity: 0, duration: 0.5 }, d + 0.7);
      tl.to($('#door .glow'), { opacity: 0.17, duration: 0.9, yoyo: true, repeat: Math.floor((dur - d - 2) / 0.9), ease: 'sine.inOut' }, d + 1.2);
      A.fadeUp(tl, $('#door .lab'), d + 0.7, { y: 8 });
      sfx('door', d + 0.4, 0.5);

      // the second receipt prints, row by row; its total lands under budget
      const r = cue.receipt;
      A.fadeIn(tl, $('#r2 .ttl'), r, 0.3);
      tl.from($('#r2 .tape'), { scaleY: 0, svgOrigin: '580 70', duration: 0.5, ease: 'power2.out' }, r);
      const rows = $$('#r2 .row');
      rows.forEach((g, i) => tl.from(g, { opacity: 0, x: -10, duration: 0.16, ease: 'power1.out' }, r + 0.2 + i * 0.11));
      sfx('type', r + 0.2, 0.4);
      const tot = r + 0.2 + (rows.length - 1) * 0.11;
      tl.to($$('#r2 .tot text'), { attr: { fill: '#ffffff' }, duration: 0.15, yoyo: true, repeat: 1 }, tot + 0.2);
      sfx('ding', tot + 0.2, 0.4);

      // WRONG slams onto the judges' verdict
      const s = tot + 0.25;
      tl.from($('#wrong'), { scale: 2.4, opacity: 0, svgOrigin: '860 150', duration: 0.3, ease: 'power3.in' }, s);
      tl.to($('#top'), { x: 3, duration: 0.05, yoyo: true, repeat: 3, ease: 'none' }, s + 0.3);
      sfx('stamp', s + 0.28, 0.7);

      // pull back: the camera eases out, then English, a bridge and a solver appear below
      const p = cue.pull;
      tl.from($('#top'), { scale: 1.08, svgOrigin: '500 175', duration: 1.1, ease: 'power2.inOut' }, p);
      tl.from($('#panel'), { opacity: 0, scaleY: 0.4, svgOrigin: '500 458', duration: 0.6, ease: 'power2.out' }, p + 0.1);
      sfx('whoosh', p, 0.5);
      A.pop(tl, $('#eng'), at('system', p, p + 1.4) - 0.2, { from: 0.6 });
      sfx('pop', at('system', p, p + 1.4) - 0.2, 0.4);
      const bs = at('checks', p, p + 1.8) - 0.4;
      tl.from($$('#br path'), { drawSVG: 0, duration: 0.7, ease: 'power1.inOut' }, bs);
      tl.from($$('#br rect, #br line'), { opacity: 0, scaleY: 0, transformOrigin: '50% 0%', duration: 0.25, stagger: 0.05, ease: 'back.out(2)' }, bs + 0.3);
      A.pop(tl, $('#sol'), bs + 0.6, { from: 0.5 });
      sfx('blip', bs + 0.6, 0.4);

      // a packet of English rides across the bridge into the solver
      const pk = $('#pkt'), st = { x: BX1 };
      const move = () => pk.setAttribute('cx', st.x.toFixed(1)) || pk.setAttribute('cy', (ropeY(st.x) - 9).toFixed(1));
      const go = at('logic,', p, p + 3.6) - 0.9;
      tl.to(pk, { opacity: 1, duration: 0.2 }, go);
      tl.to(st, { x: BX2, duration: 1.3, ease: 'sine.inOut', onUpdate: move }, go);
      tl.to(pk, { opacity: 0, scale: 0.2, transformOrigin: '50% 50%', duration: 0.25 }, go + 1.2);
      const eye = A.pupil($('#sol'));
      tl.to(eye, { attr: { cx: -3 }, duration: 0.25, yoyo: true, repeat: 1 }, go + 1.4);
      A.fadeUp(tl, $('#brl'), go + 1.0, { y: 8 });
      sfx('chime', go + 1.4, 0.35);

      // "opinions": the WRONG stamp throbs once
      tl.to($('#wrong'), { scale: 1.08, svgOrigin: '860 150', duration: 0.2, yoyo: true, repeat: 1 }, at('opinions...', p, p + 4.9));

      // "the one shaky bridge": it wobbles
      const sh = at('shaky', p, 12.3);
      tl.to($('#br .sway'), { rotation: 2.2, svgOrigin: '500 452', duration: 0.18, yoyo: true, repeat: 5, ease: 'sine.inOut' }, sh);
      tl.to($('#br .sway'), { rotation: 0, svgOrigin: '500 452', duration: 0.2 }, sh + 1.1);
      sfx('patter', sh, 0.4);

      // idle motion
      A.bob(tl, $('#r1'), 1.5, 3.4, 2);
      A.bob(tl, $('#sol'), bs + 1.2, dur - bs - 1.4, 2);
      A.bob(tl, $('#eng'), p + 1.6, dur - p - 1.8, 1.5);
      tl.to(eye, { attr: { cx: 8 }, duration: 0.55, yoyo: true, repeat: 1, ease: 'sine.inOut' }, sh + 1.2);
    },
  };
})(window);
