/* F04 · The judge is the defendant */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, pill, bot } = D;
  const CARDS = ['LLM-as-a-judge', 'SelfCheckGPT', 'MiniCheck', 'RefChecker', 'FACTS Grounding'];
  // the words each checker card lands on, with fallbacks
  const WORDS = [['cleverer', 8.0], ['sampling', 9.72], ['splitting', 11.6], ['claims,', 12.64], ['checking', 13.6]];
  // the judge's hat, drawn on its own so it can drop onto an ordinary bot (bot(670, 200, k 1.7) with hat: 'a')
  const HAT = `<polygon points="632.6,159.2 670,125.2 707.4,159.2" fill="${D.P.a}" opacity=".9"/>`;

  G.SCENES.F04 = {
    title: 'The judge is the defendant',
    defaults: { duration: 18.56, cues: { cards: 7.52, caption: 16.48 } },
    svg: () =>
      `<g id="cb"><g class="body">${bot(330, 200, { k: 1.7 })}</g>${t(330, 295, 'chatbot', { a: 'middle', s: 15, c: 'd' })}</g>` +
      `<g id="eq">${t(500, 210, '=', { a: 'middle', s: 54, c: 'd', w: 800 })}</g>` +
      `<g id="jd"><g class="body">${bot(670, 200, { k: 1.7 })}<g id="hat">${HAT}</g></g>${t(670, 295, 'judge', { a: 'middle', s: 15, c: 'd' })}</g>` +
      CARDS.map((n, i) => `<g id="cd${i}">${pill(60 + i * 182, 360, n, 'd', { s: 14, w: 170 })}</g>`).join('') +
      `<g id="cap">${t(500, 460, 'Useful. But no formal guarantee.', { a: 'middle', s: 24, w: 700 })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 18.56;
      const eyes = sel => $$(`${sel} .body circle`).slice(1, 3);
      // the chatbot, then another LLM to grade it
      tl.from($('#cb'), { x: -60, opacity: 0, duration: 0.6, ease: 'back.out(1.8)' }, 0.1);
      sfx('pop', 0.15, 0.4);
      const an = at('another', 0, 1.6);
      tl.from($('#jd'), { x: 60, opacity: 0, duration: 0.6, ease: 'back.out(1.8)' }, an);
      sfx('pop', an, 0.4);
      // the judge only adds a hat
      const gr = at('grade', 0, 2.92);
      tl.from($('#hat'), { y: -90, opacity: 0, duration: 0.55, ease: 'bounce.out' }, gr - 0.2);
      sfx('tick', gr + 0.2, 0.5);

      // "the same kind of tool": equals sign, both bots hop and blink in unison
      const sm = at('same', 3.5, 5.04);
      A.pop(tl, $('#eq'), sm, { ease: 'back.out(3)' });
      sfx('blip', sm, 0.5);
      tl.to([$('#cb .body'), $('#jd .body')], { y: -14, duration: 0.18, yoyo: true, repeat: 1, ease: 'power2.out' }, sm + 0.25);
      tl.to([...eyes('#cb'), ...eyes('#jd')], { scaleY: 0.1, transformOrigin: '50% 50%', duration: 0.09, yoyo: true, repeat: 1 }, at('tool', sm, 5.68));
      // "that made the mistake": the chatbot flinches
      const mk = at('mistake.', sm, 6.56);
      tl.to($('#cb .body'), { rotation: -8, svgOrigin: '330 261', duration: 0.12, yoyo: true, repeat: 3, ease: 'sine.inOut' }, mk);

      // today's checkers line up as grey cards, each on its word
      CARDS.forEach((_, i) => {
        const w = at(WORDS[i][0], cue.cards, WORDS[i][1]);
        tl.from($(`#cd${i}`), { y: 50, opacity: 0, rotation: i % 2 ? 6 : -6, svgOrigin: `${145 + i * 182} 376`, duration: 0.5, ease: 'back.out(2)' }, w);
        sfx('flip', w, 0.35);
      });
      // "All useful": a ripple along the row
      const us = at('useful.', cue.cards, 15.44);
      tl.to(CARDS.map((_, i) => $(`#cd${i} rect`)), { attr: { 'stroke-width': 3.5, 'fill-opacity': 0.3 }, duration: 0.2, yoyo: true, repeat: 1, stagger: 0.08 }, us - 0.2);
      sfx('shimmer', us - 0.2, 0.3);

      // the caption; on "promise" the judge shakes its head and its hat blinks red
      const c = cue.caption;
      A.fadeUp(tl, $('#cap'), c, { y: 16 });
      sfx('whoosh', c, 0.35);
      const pr = at('promise', c, 17.44);
      tl.to($('#jd .body'), { rotation: 7, svgOrigin: '670 261', duration: 0.12, yoyo: true, repeat: 3, ease: 'sine.inOut' }, pr);
      tl.to($('#hat polygon'), { attr: { fill: '#ff6b6b' }, duration: 0.15, yoyo: true, repeat: 3 }, pr);
      sfx('zap', pr, 0.35);

      // idle: the two bots breathe in step (same tool), and blink now and then
      A.bob(tl, [$('#cb'), $('#jd')], 3.6, dur - 3.6 - 1.6, 3);
      [8.6, 11.0, 13.4].forEach(b => tl.to([...eyes('#cb'), ...eyes('#jd')], { scaleY: 0.1, transformOrigin: '50% 50%', duration: 0.08, yoyo: true, repeat: 1 }, b));
    },
  };
})(window);
