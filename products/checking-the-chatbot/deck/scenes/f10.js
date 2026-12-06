/* F10 · The obvious receipt */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, line } = D, { R1 } = G.PARK;

  // a receipt whose tape is revealed by a clip rect and whose rows are separate groups (.row)
  const RX = 110, RY = 80, RW = 340, LH = 22, RH = R1.length * LH + 30;
  const receiptG = () => {
    let zz = `M${RX} ${RY} H${RX + RW} V${RY + RH}`;
    for (let i = 0; i < 10; i++) zz += ` l${-RW / 20} 7 l${-RW / 20} -7`;
    let s = `<clipPath id="f10clip"><rect id="f10clipR" x="${RX - 6}" y="${RY - 6}" width="${RW + 12}" height="0"/></clipPath>` +
      `<g id="ttl">${t(RX + RW / 2, RY - 10, 'without credits', { a: 'middle', s: 13, c: 'd', w: 700 })}</g>` +
      `<g id="slot"><rect x="${RX - 14}" y="${RY - 5}" width="${RW + 28}" height="8" rx="4" fill="#2a2f3a" stroke="#343a46" stroke-width="1.5"/></g>` +
      `<g clip-path="url(#f10clip)"><path id="tape" d="${zz} Z" fill="#e9e5dd" fill-opacity=".1" stroke="#c9ced6" stroke-width="2" stroke-linejoin="round"/></g>`;
    R1.forEach(([l, v, c], i) => {
      const last = i === R1.length - 1;
      s += `<g class="row" id="row${i}">` + (last ? `<g id="dash">${line(RX + 12, RY + 14 + i * LH, RX + RW - 12, RY + 14 + i * LH, 'd', { sw: 1, dash: 1 })}</g>` : '') +
        `<g class="lab">${t(RX + 12, RY + 30 + i * LH, l, { s: 13, c: c || 'p', w: last ? 800 : 500 })}</g>` +
        `<g class="val">${t(RX + RW - 12, RY + 30 + i * LH, v, { s: 13, c: c || 'i', m: 1, a: 'end', w: last ? 800 : 500 })}</g></g>`;
    });
    return s;
  };

  const BX = 540, BY = 260, BW = 400, X = v => BX + BW * (v - 34.5) / 2;

  G.SCENES.F10 = {
    title: 'The obvious receipt',
    defaults: { duration: 14.5, cues: { r1: 1.76, r2: 4.32, r3: 5.48, r4: 7.04, total: 8.32, bar: 10.44, right: 12.77 } },
    svg: () =>
      `<g id="rc">${receiptG()}</g>` +
      `<g id="bud">${D.budget('bar', BX, BY, BW, 35.75, 'r')}</g>` +
      `<g id="over">${t(740, 360, '$0.35 over budget', { a: 'middle', s: 20, c: 'r', w: 800 })}</g>` +
      `<g id="right">${t(740, 390, 'so "No" looks right', { a: 'middle', s: 16, c: 'd' })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 14.48;
      // the printer slot and title appear; the tape starts to feed
      A.fadeIn(tl, $('#slot'), 0.1, 0.4);
      A.fadeUp(tl, $('#ttl'), 0.3, { y: 8 });
      const clip = $('#f10clipR');
      tl.to(clip, { attr: { height: 18 }, duration: 0.3 }, 0.4);
      const feed = (i, when) => tl.to(clip, { attr: { height: 30 + i * LH + 14 }, duration: 0.35, ease: 'power2.out' }, when);

      // one row per narrated number
      const times = [cue.r1, cue.r2, cue.r3, cue.r4, cue.total];
      times.forEach((tt, i) => {
        feed(i, tt - 0.1);
        const row = $(`#row${i}`);
        tl.from(row.querySelector('.lab'), { x: -10, opacity: 0, duration: 0.35, ease: 'power2.out' }, tt);
        A.type(tl, row.querySelector('.lab text'), tt, { cps: 40 });
        tl.from(row.querySelector('.val'), { scale: 1.6, opacity: 0, transformOrigin: '100% 50%', duration: 0.35, ease: 'back.out(2.5)' }, tt + 0.25);
        if (i < 4) sfx('tick', tt + 0.25, 0.4);
      });
      // the total: dashed rule, then a thump
      A.fadeIn(tl, $('#dash'), cue.total - 0.15, 0.3);
      tl.to(clip, { attr: { height: RH + 18 }, duration: 0.4, ease: 'power2.out' }, cue.total + 0.3);
      tl.to($('#row4 .val'), { scale: 1.18, transformOrigin: '100% 50%', duration: 0.18, yoyo: true, repeat: 1 }, at('seventy-five', cue.total, cue.total + 0.7));
      sfx('stamp', cue.total + 0.3, 0.45);
      tl.to($('#slot'), { opacity: 0, duration: 0.5 }, cue.total + 0.8);

      // the budget bar appears, with the budget marked
      const bar = $('#bar'), track = bar.querySelector('rect'), fill = bar.querySelector('.fill');
      const shown = cue.total + 0.9;
      tl.from(track, { scaleX: 0, transformOrigin: '0% 50%', duration: 0.5, ease: 'power2.out' }, shown);
      tl.from(bar.querySelector('.mark'), { y: -24, opacity: 0, duration: 0.5, ease: 'bounce.out' }, shown + 0.3);
      sfx('pop', shown + 0.4, 0.4);

      // the fill grows; it turns red as it crosses $35.40
      const g0 = cue.bar - 0.1, gd = 1.5, crossT = g0 + gd * (X(35.4) - BX) / (X(35.75) - BX);
      tl.from(fill, { attr: { width: 0 }, duration: gd, ease: 'none' }, g0);
      tl.from(fill, { attr: { fill: '#8b919c' }, duration: 0.2, ease: 'none' }, crossT);
      sfx('whoosh', g0, 0.35);
      sfx('zap', crossT, 0.45);
      tl.to(bar.querySelector('.mark'), { x: 3, duration: 0.05, yoyo: true, repeat: 5, ease: 'none' }, crossT);
      // the total flies over from the receipt
      const fl = g0 + gd - 0.2;
      tl.from(bar.querySelector('.lab'), { x: (RX + RW - 12 - 24) - X(35.75), y: (RY + 30 + 4 * LH) - (BY + 46), duration: 0.8, ease: 'power2.inOut' }, fl);
      tl.from(bar.querySelector('.lab text'), { opacity: 0, duration: 0.2 }, fl);

      // $0.35 over
      const ov = at('over', cue.bar, cue.bar + 0.9);
      A.pop(tl, $('#over'), ov - 0.2, { from: 0.6 });
      A.shake(tl, $('#over'), ov + 0.35, 4);
      sfx('pop', ov - 0.1, 0.4);

      // the chatbot looks right
      A.fadeUp(tl, $('#right'), cue.right);
      tl.to($('#row4'), { opacity: 0.55, duration: 0.35, yoyo: true, repeat: 3 }, at('right', cue.right, cue.right + 1));

      // idle motion
      A.bob(tl, $('#rc'), 1.2, cue.bar - 1.4, 2);
      tl.to(fill, { attr: { opacity: 0.6 }, duration: 0.7, yoyo: true, repeat: 3, ease: 'sine.inOut' }, cue.bar + 1.8);
      A.bob(tl, $('#over'), ov + 0.8, dur - ov - 0.9, 2);
    },
  };
})(window);
