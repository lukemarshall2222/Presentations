/* F11 · The Loophole */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, line } = D, { R1, R2 } = G.PARK;
  const OR = '#ff9f6b', LH = 22;

  // receipt with rows as groups (#<id>r<i>); `clip` makes the tape reveal through a growing clip rect
  const receiptG = (id, x, y, w, rows, title, o = {}) => {
    const h = rows.length * LH + 30;
    let zz = `M${x} ${y} H${x + w} V${y + h}`;
    for (let i = 0; i < 10; i++) zz += ` l${-w / 20} 7 l${-w / 20} -7`;
    let s = `<g id="${id}ttl">${t(x + w / 2, y - 10, title, { a: 'middle', s: 13, c: 'd', w: 700 })}</g>`;
    const tape = `<path d="${zz} Z" fill="#e9e5dd" fill-opacity=".1" stroke="${D.col(o.c || 'p')}" stroke-width="2" stroke-linejoin="round"/>`;
    if (o.clip) {
      s += `<clipPath id="${id}clip"><rect id="${id}clipR" x="${x - 6}" y="${y - 6}" width="${w + 12}" height="0"/></clipPath>` +
        `<g id="${id}slot"><rect x="${x - 14}" y="${y - 5}" width="${w + 28}" height="8" rx="4" fill="#2a2f3a" stroke="#343a46" stroke-width="1.5"/></g>` +
        `<g clip-path="url(#${id}clip)">${tape}</g>`;
    } else s += tape;
    rows.forEach(([l, v, c], i) => {
      const last = i === rows.length - 1;
      s += `<g class="row" id="${id}r${i}">` + (last ? `<g class="dash">${line(x + 12, y + 14 + i * LH, x + w - 12, y + 14 + i * LH, 'd', { sw: 1, dash: 1 })}</g>` : '') +
        `<g class="lab">${t(x + 12, y + 30 + i * LH, l, { s: 13, c: c || 'p', w: last ? 800 : 500 })}</g>` +
        `<g class="val">${t(x + w - 12, y + 30 + i * LH, v, { s: 13, c: c || 'i', m: 1, a: 'end', w: last ? 800 : 500 })}</g></g>`;
    });
    return `<g id="${id}">${s}</g>`;
  };

  const R2X = 390, R2Y = 70, R2W = 330;
  const BX = 560, BY = 360, BW = 400, X = v => BX + BW * (v - 34.5) / 2;

  G.SCENES.F11 = {
    title: 'The Loophole',
    defaults: { duration: 23.2, cues: { receipt: 3.68, credits: 9.92, under: 13.8, caption: 17.92 } },
    svg: () =>
      `<g id="r1w">${receiptG('ra', 40, 70, 250, R1, 'without credits', { c: 'd' })}</g>` +
      `<g id="door"><rect x="306" y="120" width="44" height="80" rx="6" fill="${OR}" fill-opacity=".06" stroke="${OR}" stroke-width="2.5" stroke-dasharray="5 5"/></g>` +
      `<g id="doorL">${t(328, 220, 'credit rule', { a: 'middle', s: 11, c: OR, w: 700 })}</g>` +
      D.arrG('dArr', 352, 160, 382, 160, OR) +
      `<rect id="admHl" x="${R2X + 4}" y="${R2Y + 14 + 3 * LH}" width="${R2W - 8}" height="${LH}" rx="4" fill="#ffbf5e" opacity="0"/>` +
      receiptG('rb', R2X, R2Y, R2W, R2, 'with credits', { clip: 1 }) +
      [5, 10, 15].map((n, i) => `<g class="chip" id="chip${i}"><circle cx="${790 + i * 58}" cy="110" r="22" fill="${OR}" fill-opacity=".2" stroke="${OR}" stroke-width="2.5"/>` +
        t(790 + i * 58, 116, String(n), { a: 'middle', s: 16, c: OR, w: 800 }) + '</g>').join('') +
      `<g id="cr1">${t(848, 160, 'credits: $15 value for $9', { a: 'middle', s: 13, c: OR, w: 700 })}</g>` +
      `<g id="cr2">${t(848, 180, 'max 50% of $38.125 → 15', { a: 'middle', s: 12, c: 'd' })}</g>` +
      `<g id="bud">${D.budget('bar', BX, BY, BW, 35.3375, 'g')}</g>` +
      `<g id="under">${t(760, 460, 'under budget', { a: 'middle', s: 18, c: 'g', w: 800 })}</g>` +
      `<g id="cap">${t(330, 520, 'Consistent with the policy, but not implied by it.', { a: 'middle', s: 20, w: 700 })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 23.2;
      // the obvious receipt from F10, then it dims
      A.fadeIn(tl, $('#r1w'), 0, 0.4);
      tl.to($('#r1w'), { opacity: 0.45, duration: 0.6 }, 0.5);

      // a dotted side-door opens on the Credit rule
      const cr = at('credits', 0, 0.72);
      tl.from($('#door'), { scaleX: 0, transformOrigin: '0% 50%', duration: 0.55, ease: 'back.out(2)' }, cr);
      sfx('door', cr, 0.5);
      A.fadeUp(tl, $('#doorL'), cr + 0.3, { y: 6, d: 0.4 });
      A.arrow(tl, $('#dArr'), at('odd', cr, 2.4) - 0.2);
      tl.to($('#door rect'), { attr: { 'stroke-dashoffset': -60 }, duration: 6, ease: 'none' }, at('happens', cr, 2.64));

      // the second receipt prints, row by row
      A.fadeUp(tl, $('#rbttl'), cue.receipt - 0.5, { y: 8 });
      A.fadeIn(tl, $('#rbslot'), cue.receipt - 0.6, 0.4);
      const clip = $('#rbclipR');
      tl.to(clip, { attr: { height: 18 }, duration: 0.3 }, cue.receipt - 0.4);
      const rowT = [
        cue.receipt,
        at('twenty-five', cue.receipt, cue.receipt + 1.2),
        at('so', cue.receipt, cue.receipt + 2.5),
        at('up', cue.receipt, cue.receipt + 3.5),
        at('fifteen', cue.credits, cue.credits + 0.5),
        at('cost', cue.credits, cue.credits + 2.5),
        at('tax', cue.under, cue.under + 0.3),
        at('thirty-five', cue.under, cue.under + 1.2),
      ];
      rowT.forEach((tt, i) => {
        tl.to(clip, { attr: { height: 30 + i * LH + 14 + (i === R2.length - 1 ? 16 : 0) }, duration: 0.35, ease: 'power2.out' }, tt - 0.1);
        const row = $(`#rbr${i}`);
        tl.from(row.querySelector('.lab'), { x: -10, opacity: 0, duration: 0.35, ease: 'power2.out' }, tt);
        A.type(tl, row.querySelector('.lab text'), tt, { cps: 45 });
        tl.from(row.querySelector('.val'), { scale: 1.6, opacity: 0, transformOrigin: '100% 50%', duration: 0.35, ease: 'back.out(2.5)' }, tt + 0.25);
        if (i < R2.length - 1) sfx('tick', tt + 0.25, 0.35);
      });
      A.fadeIn(tl, $('#rbr7 .dash'), rowT[7] - 0.15, 0.3);
      tl.to($('#rbslot'), { opacity: 0, duration: 0.5 }, rowT[7] + 0.8);
      sfx('stamp', rowT[7] + 0.3, 0.45);
      // the discount drops, so admission goes UP
      tl.to($('#rbr1 .val'), { x: 4, duration: 0.06, yoyo: true, repeat: 5 }, rowT[1] + 0.7);
      const adm = rowT[3];
      tl.to($('#admHl'), { opacity: 0.28, duration: 0.25, yoyo: true, repeat: 3 }, adm + 0.5);
      tl.to($('#rbr3 .val'), { y: -5, duration: 0.2, yoyo: true, repeat: 1, ease: 'power2.out' }, adm + 0.6);
      sfx('blip', adm + 0.5, 0.4);

      // the credit counter clicks 5, 10, 15
      const c0 = cue.credits;
      [c0, c0 + 0.26, rowT[4]].forEach((tt, i) => {
        tl.from($(`#chip${i}`), { scale: 1.8, opacity: 0, transformOrigin: '50% 50%', duration: 0.3, ease: 'back.out(3)' }, tt);
        sfx('tick', tt, 0.55);
      });
      tl.to($$('.chip'), { y: -6, duration: 0.15, yoyo: true, repeat: 1, stagger: 0.08 }, rowT[4] + 0.5);
      A.fadeUp(tl, $('#cr1'), at('cost', c0, c0 + 2.5) - 0.1, { y: 8 });
      A.fadeUp(tl, $('#cr2'), at('nine', c0, c0 + 3.1), { y: 8 });

      // the new total slides under the budget
      const bar = $('#bar'), track = bar.querySelector('rect'), fill = bar.querySelector('.fill');
      const b0 = rowT[7] + 0.35;
      tl.from(track, { scaleX: 0, transformOrigin: '0% 50%', duration: 0.5, ease: 'power2.out' }, b0 - 0.6);
      tl.from(bar.querySelector('.mark'), { y: -24, opacity: 0, duration: 0.5, ease: 'bounce.out' }, b0 - 0.4);
      tl.from(fill, { attr: { width: 0 }, duration: 1.3, ease: 'power3.out' }, b0 + 0.1);
      sfx('whoosh', b0 + 0.1, 0.35);
      const fl = b0 + 0.6;
      A.pop(tl, bar.querySelector('.lab'), fl + 0.4, { from: 0.4 });
      const un = at('under', cue.under, cue.under + 3);
      A.pop(tl, $('#under'), un, { from: 0.5 });
      sfx('chime', un, 0.5);

      // caption, and the honest answer
      A.fadeUp(tl, $('#cap'), cue.caption);
      const yes = at('yes', cue.caption, cue.caption + 2.6);
      tl.to($$('.chip'), { scale: 1.15, transformOrigin: '50% 50%', duration: 0.2, yoyo: true, repeat: 1, stagger: 0.1 }, yes);
      tl.to($('#rbr7'), { opacity: 0.5, duration: 0.25, yoyo: true, repeat: 3 }, at('fifteen', cue.caption, cue.caption + 4));
      sfx('shimmer', yes, 0.4);

      // idle motion
      tl.to($('#door rect'), { attr: { 'stroke-dashoffset': -200 }, duration: 14, ease: 'none' }, 9);
      A.bob(tl, $('#under'), un + 0.6, dur - un - 0.8, 2);
      tl.to(fill, { attr: { opacity: 0.6 }, duration: 0.8, yoyo: true, repeat: 3, ease: 'sine.inOut' }, b0 + 1.6);
      A.bob(tl, $('#cr1'), 14, dur - 14.2, 2);
    },
  };
})(window);
