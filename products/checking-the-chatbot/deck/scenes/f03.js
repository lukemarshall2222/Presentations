/* F03 · Confident and wrong, at scale */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, pill, page, bubble, bot } = D;
  const COLS = [['Bank', 150], ['Hospital', 500], ['Airline', 850]];
  const N = 12408;

  // a tiny grey chat bubble that floats up from a bot (idle chatter)
  const chip = (cls, x, y) => `<g class="${cls}"><rect x="${x - 11}" y="${y - 7}" width="22" height="14" rx="7" fill="#c9ced6" fill-opacity=".25" stroke="#c9ced6" stroke-width="1.2"/>` +
    [-5, 0, 5].map(d => `<circle cx="${x + d}" cy="${y}" r="1.5" fill="#c9ced6"/>`).join('') + '</g>';

  G.SCENES.F03 = {
    title: 'Confident and wrong, at scale',
    defaults: { duration: 16.56, cues: { bots: 4.56, wrong: 9.587 } },
    svg: () =>
      COLS.map(([n, x], i) =>
        `<g id="pl${i}">${pill(x - 50, 50, n, 'p', { s: 15, w: 100 })}</g>` +
        `<g id="pg${i}">${page(x - 70, 100, 140, 120, { title: 'policy' })}</g>` +
        `<g id="ch${i}">${chip('c0', x + 26, 250)}${chip('c1', x - 26, 250)}</g>` +
        `<g id="bt${i}">${bot(x, 300, { k: 0.9 })}</g>`).join('') +
      `<g id="cnt">${t(500, 400, '12,408 chats today', { a: 'middle', s: 22, w: 800, m: 1, c: 'd' })}</g>` +
      [0, 1, 2].map(i => `<g id="rb${i}">${bubble(70 + i * 22, 420 + i * 28, 330, 'You qualify at 0% interest!', { s: 14, c: 'r' })}</g>`).join('') +
      `<g id="thou">${t(500, 470, '× thousands', { s: 18, c: 'r', w: 800 })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 16.56;
      // three industries, each with its written policy
      ['banks', 'hospitals', 'airlines'].forEach((w, i) => {
        const s = at(w, 0, i * 0.8);
        tl.from($(`#pl${i}`), { y: -30, opacity: 0, duration: 0.5, ease: 'back.out(2)' }, s);
        tl.from($(`#pg${i}`), { y: 40, opacity: 0, duration: 0.6, ease: 'power3.out' }, s + 0.15);
        tl.from($$(`#pg${i} rect`).slice(1), { scaleX: 0, transformOrigin: '0% 50%', duration: 0.3, stagger: 0.06, ease: 'power2.out' }, s + 0.45);
        sfx('flip', s + 0.1, 0.35);
      });
      // "written policies": the ruled lines shimmer
      const wp = at('written', 0, 3.04);
      tl.to($$('[id^="pg"] rect:not(:first-child)'), { opacity: 0.85, duration: 0.25, yoyo: true, repeat: 1, stagger: 0.02 }, wp);
      sfx('shimmer', wp, 0.3);

      // a chatbot in front of each policy; a counter spins up
      const b = cue.bots, cb = at('chatbots', b, b + 0.7);
      [0, 1, 2].forEach(i => A.pop(tl, $(`#bt${i}`), cb + i * 0.15, { from: 0.3 }));
      sfx('pop', cb, 0.5);
      // they chatter: little bubbles float up from each bot, again and again
      [0, 1, 2].forEach(i => ['c0', 'c1'].forEach((c, j) => {
        const el = $(`#ch${i} .${c}`);
        tl.set(el, { opacity: 0 }, 0);
        for (let k = cb + 0.6 + i * 0.35 + j * 0.8; k < dur - 1.3; k += 1.6) {
          tl.fromTo(el, { y: 8 }, { y: -12, duration: 1.2, ease: 'none', immediateRender: false }, k);
          tl.to(el, { opacity: 1, duration: 0.3 }, k);
          tl.to(el, { opacity: 0, duration: 0.3 }, k + 0.9);
        }
      }));
      const th = at('thousands', b, 7.6), st = { n: 0 }, txt = $('#cnt text');
      A.fadeUp(tl, $('#cnt'), cb + 0.4);
      tl.fromTo(st, { n: 0 }, { n: N, duration: th + 1.2 - (cb + 0.4), ease: 'power2.in', immediateRender: false,
        onUpdate: () => { txt.textContent = Math.round(st.n).toLocaleString('en-US') + ' chats today'; } }, cb + 0.4);
      tl.to($('#cnt'), { scale: 1.12, transformOrigin: '50% 50%', duration: 0.2, yoyo: true, repeat: 1 }, th + 1.2);
      sfx('tick', cb + 0.5, 0.3);
      sfx('ding', th + 1.2, 0.4);

      // "regulated industry": the three industries pulse
      const w = cue.wrong;
      tl.to($$('[id^="pl"] rect'), { attr: { 'stroke-width': 4 }, duration: 0.2, yoyo: true, repeat: 1, stagger: 0.12 }, at('regulated', w, w + 0.4));
      // one confident wrong answer...
      const one = at('one', w, 11.6);
      A.pop(tl, $('#rb0'), one, { from: 0.4 });
      tl.from($('#rb0'), { x: 80, y: -120, duration: 0.5, ease: 'power2.out' }, one);
      sfx('blip', one, 0.5);
      A.shake(tl, $('#rb0'), at('wrong', w, 12.56), 5);
      sfx('zap', at('wrong', w, 12.56), 0.4);
      // ...repeated at that scale: it copies itself down the column
      const rp = at('repeated', w, 13.52);
      [1, 2].forEach(i => {
        tl.from($(`#rb${i}`), { x: -22 * i, y: -28 * i, opacity: 0, duration: 0.4, ease: 'power2.out' }, rp + (i - 1) * 0.3);
        sfx('pop', rp + (i - 1) * 0.3, 0.4);
      });
      const sc = at('scale,', w, 14.56);
      tl.from($('#thou'), { x: -30, opacity: 0, duration: 0.45, ease: 'back.out(2)' }, sc);
      tl.to($('#thou'), { scale: 1.15, transformOrigin: '0% 50%', duration: 0.18, yoyo: true, repeat: 1 }, at('cost.', w, 15.84));
      sfx('stamp', at('cost.', w, 15.84), 0.4);

      // idle motion: bots bob out of phase, the red bubbles throb
      [0, 1, 2].forEach(i => A.bob(tl, $(`#bt${i}`), cb + 0.7 + i * 0.3, dur - cb - 3.2 - i * 0.3, 2.5));
      tl.to($$('[id^="rb"] rect'), { attr: { 'fill-opacity': 0.3 }, duration: 0.5, yoyo: true, repeat: 1, ease: 'sine.inOut' }, sc + 0.4);
    },
  };
})(window);
