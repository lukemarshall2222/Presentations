/* F30 · Precision vs soundness */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box } = D;

  // illustrative tallies: precision counts only Valid verdicts, soundness counts every request
  const tallyP = () => Array.from({ length: 10 }, (_, i) =>
    `<rect class="tk" x="${160 + i * 20}" y="304" width="14" height="14" rx="3" fill="${i === 6 ? '#ff6b6b' : '#5fd99a'}" opacity=".85"/>`).join('');
  const tallyS = () => Array.from({ length: 40 }, (_, i) => {
    const r = Math.floor(i / 20), k = i % 20, valid = [1, 3, 4, 7, 9, 12, 15, 17, 18, 21, 24, 28].includes(i);
    return `<circle class="tk" cx="${617 + k * 13}" cy="${311 + r * 15}" r="4.5" fill="${i === 24 ? '#ff6b6b' : valid ? '#5fd99a' : '#4a505c'}"/>`;
  }).join('');

  G.SCENES.F30 = {
    title: 'Precision vs soundness',
    defaults: { duration: 30.64, cues: { precision: 5.84, soundness: 10, caveat: 20.96 } },
    svg: () =>
      `<g id="hook">${t(500, 230, '"99% sound"', { a: 'middle', s: 46, w: 800, c: 'g' })}<g id="qm">${t(500, 290, 'means what?', { a: 'middle', s: 22, c: 'd', w: 700 })}</g></g>` +
      `<g id="bP">${box(60, 60, 400, 300, 'd', { fo: 0.05 })}</g><g id="bS">${box(540, 60, 400, 300, 'g', { fo: 0.06 })}</g>` +
      `<g id="pH">${t(260, 100, 'precision', { a: 'middle', s: 20, w: 800 })}</g>` +
      `<g id="pQ">${t(260, 130, '"When it says Valid,\nhow often is it right?"', { a: 'middle', s: 15, c: 'i' })}</g>` +
      `<g id="pF">${t(260, 230, 'TP ÷ (TP + FP)', { a: 'middle', s: 20, m: 1, c: 'd' })}</g>` +
      `<g id="pN">${t(260, 270, 'among its Valid verdicts', { a: 'middle', s: 13, c: 'd' })}</g>` +
      `<g id="pT">${tallyP()}<g class="il">${t(260, 346, 'illustrative: 1 wrong out of 10 Valid verdicts', { a: 'middle', s: 11, c: 'd' })}</g></g>` +
      `<g id="sT">${tallyS()}<g class="il">${t(740, 350, 'illustrative: 1 wrong Valid out of 40 requests', { a: 'middle', s: 11, c: 'd' })}</g></g>` +
      `<g id="sH">${t(740, 100, 'soundness (this paper)', { a: 'middle', s: 20, w: 800, c: 'g' })}</g>` +
      `<g id="sQ">${t(740, 130, '"Out of all requests, how often\ndoes a wrong Valid slip through?"', { a: 'middle', s: 15, c: 'i' })}</g>` +
      `<g id="sF">${t(740, 230, '1 − FP ÷ all decisions', { a: 'middle', s: 20, m: 1, c: 'g' })}</g>` +
      `<g id="sN">${t(740, 270, 'among everything it checks', { a: 'middle', s: 13, c: 'd' })}</g>` +
      `<g id="cv"><g id="cvB">${box(120, 400, 760, 110, 'a', { fo: 0.08 })}</g>` +
        `<g id="cv1">${t(500, 436, 'Measured rate, not a logical guarantee.', { a: 'middle', s: 18, c: 'a', w: 800 })}</g>` +
        `<g id="cv2">${t(500, 468, 'Saying "not Valid" more often raises soundness, so recall is always reported with it.', { a: 'middle', s: 15, c: 'i' })}</g></g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 30.64;
      // the hook: "99% sound" ... means what?
      A.pop(tl, $('#hook'), 0.3, { from: 0.4 });
      sfx('pop', 0.3, 0.45);
      const mean = at('mean', 0, 2.64);
      A.fadeUp(tl, $('#qm'), mean - 0.1);
      tl.to($('#hook'), { rotation: 3, svgOrigin: '500 230', duration: 0.12, yoyo: true, repeat: 3 }, mean + 0.3);
      const two = at('two', 2, 4.0);
      tl.to($('#hook'), { opacity: 0, scale: 0.4, y: -120, svgOrigin: '500 230', duration: 0.5, ease: 'power2.in' }, two - 0.2);
      // two question frames draw on
      A.draw(tl, $$('#bP rect, #bS rect'), two, { d: 0.7, stagger: 0.15 });
      tl.from($$('#bP rect, #bS rect'), { attr: { 'fill-opacity': 0 }, duration: 0.6, stagger: 0.15 }, two + 0.3);
      sfx('whoosh', two, 0.35);

      // precision
      const p = cue.precision;
      A.pop(tl, $('#pH'), p, { from: 0.5 });
      sfx('blip', p, 0.45);
      $$('#pQ tspan').forEach((s, i) => A.type(tl, s, at('when', p, 6.96) - 0.1 + i * 1.0, { d: 0.9 }));
      tl.from($('#pF'), { y: 16, opacity: 0, duration: 0.45, ease: 'back.out(2)' }, at('right', p, 9.12) - 0.2);
      A.fadeIn(tl, $('#pN'), at('right', p, 9.12) + 0.2);
      tl.from($$('#pT .tk'), { scale: 0, transformOrigin: '50% 50%', duration: 0.25, stagger: 0.04, ease: 'back.out(3)' }, at('right', p, 9.12) - 0.1);
      sfx('patter', at('right', p, 9.12) - 0.1, 0.35);
      tl.from($('#pT .il'), { opacity: 0, duration: 0.4 }, at('right', p, 9.12) + 0.4);

      // soundness
      const s = cue.soundness;
      tl.to($('#bP'), { opacity: 0.55, duration: 0.4 }, s);
      tl.to($$('#pH, #pQ, #pF, #pN, #pT'), { opacity: 0.55, duration: 0.4 }, s);
      A.pop(tl, $('#sH'), at('soundness', s, 11.28) - 0.2, { from: 0.5 });
      sfx('blip', at('soundness', s, 11.28) - 0.2, 0.45);
      const out = at('out', s, 12.32);
      $$('#sQ tspan').forEach((sp, i) => A.type(tl, sp, out - 0.1 + i * 1.7, { d: 1.6 }));
      sfx('type', out, 0.3);
      tl.from($('#sF'), { y: 16, opacity: 0, duration: 0.45, ease: 'back.out(2)' }, at('through', s, 16.04));
      A.fadeIn(tl, $('#sN'), at('through', s, 16.04) + 0.4);
      tl.from($$('#sT .tk'), { scale: 0, transformOrigin: '50% 50%', duration: 0.25, stagger: 0.02, ease: 'back.out(3)' }, at('all', s, 12.72));
      sfx('patter', at('all', s, 12.72), 0.35);
      tl.from($('#sT .il'), { opacity: 0, duration: 0.4 }, at('all', s, 12.72) + 0.8);
      tl.to($$('#sT .tk')[24], { scale: 1.8, transformOrigin: '50% 50%', duration: 0.2, yoyo: true, repeat: 3 }, at('slip', s, 15.6));
      // the operator cares about the second: it glows, then precision comes back to full
      const sec = at('second', s, 19.84);
      tl.to($('#bS rect'), { attr: { 'stroke-width': 4.5 }, duration: 0.25, yoyo: true, repeat: 3 }, sec - 0.4);
      tl.to($('#sF'), { scale: 1.1, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1 }, sec - 0.3);
      sfx('chime', sec - 0.3, 0.35);
      tl.to($$('#bP, #pH, #pQ, #pF, #pN, #pT'), { opacity: 1, duration: 0.5 }, cue.caveat - 0.3);

      // the caveat card
      const c = cue.caveat;
      tl.from($('#cv'), { y: 40, opacity: 0, duration: 0.5, ease: 'back.out(1.6)' }, c);
      A.fadeIn(tl, $('#cv1'), c + 0.3, 0.1);
      A.type(tl, $('#cv1 text'), at('this', c, 22.32), { d: 1.6 });
      sfx('type', at('this', c, 22.32), 0.3);
      const ref = at('refusing', c, 25.08);
      A.type(tl, $('#cv2 text'), ref, { d: 3.0 });
      // "makes it go up": the soundness formula nudges upward
      const up = at('up', ref, 26.72);
      tl.to($('#sF'), { y: -10, duration: 0.25, yoyo: true, repeat: 1, ease: 'power2.out' }, up - 0.2);
      sfx('blip', up - 0.2, 0.35);
      // idle: the caveat border breathes until the end
      tl.to($('#cvB rect'), { attr: { 'fill-opacity': 0.16 }, duration: 0.9, yoyo: true, repeat: Math.floor((dur - up - 0.5) / 0.9) - 1, ease: 'sine.inOut' }, up + 0.3);
      A.bob(tl, $('#sH'), sec + 0.6, dur - sec - 1.6, 2);
    },
  };
})(window);
