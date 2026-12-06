/* F12 · Divide and conquer */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, line, page, bridge, bot } = D;
  const CUTS = [160, 250, 340, 430];
  const SEG = [115, 205, 295, 385, 480]; // centre of each piece of the document

  G.SCENES.F12 = {
    title: 'Divide and conquer',
    defaults: { duration: 14.1, cues: { cut: 2.96, queue: 9.12 } },
    svg: () =>
      D.railG('rail', G.RAIL.pmc, -1) +
      `<clipPath id="f12clip"><rect id="f12clipR" x="60" y="62" width="220" height="0"/></clipPath>` +
      `<g id="doc" clip-path="url(#f12clip)">${page(70, 70, 200, 460, { title: 'refund policy, 40 pages' })}</g>` +
      `<g id="rod"><rect x="62" y="0" width="216" height="10" rx="5" fill="#c9ced6" opacity=".85"/></g>` +
      CUTS.map((y, i) => `<g class="cut" id="cut${i}">${line(60, y, 280, y, 'r', { dash: 1, sw: 2 })}</g>`).join('') +
      `<g id="llm">${bot(600, 170, { l: 'LLM' })}</g>` +
      `<g id="huh">${t(648, 130, '?', { s: 30, c: 'v', w: 800 })}${t(668, 112, '?', { s: 20, c: 'v', w: 800 })}</g>` +
      [0, 1, 2, 3, 4].map(i => `<g class="span" id="sp${i}">${page(360 + i * 92, 260, 80, 80, { title: `span ${i + 1}`, ts: 11 })}</g>`).join('') +
      `<g id="br">${bridge(820, 960, 300, { planks: 5 })}</g>` +
      `<g id="cap">${t(600, 380, 'one piece at a time', { a: 'middle', s: 16, c: 'd' })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 14.08, rail = $('#rail');
      A.fadeIn(tl, rail, 0, 0.5);
      A.light(tl, rail, 0, 0.5);

      // the document unrolls a little, then (it is long) all the way
      const clip = $('#f12clipR'), rod = $('#rod');
      tl.set(rod, { y: 62 }, 0);
      A.fadeIn(tl, rod, 0.2, 0.3);
      tl.to(clip, { attr: { height: 150 }, duration: 1.2, ease: 'power2.out' }, 0.4);
      tl.to(rod, { y: 207, duration: 1.2, ease: 'power2.out' }, 0.4);
      sfx('flip', 0.4, 0.4);
      const lg = at('long', cue.cut, cue.cut + 1.2);
      tl.to(clip, { attr: { height: 480 }, duration: 1.4, ease: 'power2.inOut' }, cue.cut);
      tl.to(rod, { y: 532, duration: 1.4, ease: 'power2.inOut' }, cue.cut);
      tl.to(rod, { opacity: 0, duration: 0.4 }, cue.cut + 1.5);
      sfx('whoosh', cue.cut, 0.4);
      tl.to($('#doc'), { x: 3, duration: 0.08, yoyo: true, repeat: 3 }, lg + 0.1);

      // an LLM faced with all of it gets lost
      const llm = at('l-l-ms', cue.cut, 5.2);
      A.pop(tl, $('#llm'), llm - 0.1, { from: 0.4 });
      sfx('blip', llm, 0.4);
      const worse = at('worse', llm, 6.0);
      A.pop(tl, $('#huh'), worse, { from: 0.2 });
      tl.to($('#llm'), { rotation: -10, transformOrigin: '50% 100%', duration: 0.35, yoyo: true, repeat: 1, ease: 'sine.inOut' }, worse + 0.2);
      // distractions: lines of the document flash all over
      const lines = $$('#doc rect[opacity="0.35"]');
      const pick = [3, 17, 9, 25, 12, 4, 21, 28, 7, 15];
      pick.forEach((k, i) => lines[k] && tl.to(lines[k], { attr: { fill: '#ffbf5e', opacity: 0.9 }, duration: 0.15, yoyo: true, repeat: 1 }, worse + 0.5 + i * 0.22));
      const dis = at('distracting', worse, 8.03);
      A.shake(tl, $('#llm'), dis + 0.1, 5);
      tl.to($('#huh'), { y: -6, duration: 0.25, yoyo: true, repeat: 3 }, dis);
      tl.to([$('#llm'), $('#huh')], { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.4, ease: 'back.in(2)' }, cue.queue);

      // cut into spans
      const cut = at('cut', cue.queue, cue.queue + 0.9);
      $$('.cut').forEach((c, i) => tl.from(c, { scaleX: 0, transformOrigin: '0% 50%', opacity: 0, duration: 0.25, ease: 'power2.out' }, cut - 0.1 + i * 0.13));
      sfx('snip', cut, 0.6);
      sfx('snip', cut + 0.35, 0.5);
      A.light(tl, rail, 1, cut);

      // the spans slide out into a queue at the foot of the bridge
      const sp = at('spans', cut, cut + 0.9);
      $$('.span').forEach((s, i) => tl.from(s, { x: 130 - (360 + i * 92), y: SEG[i] - 300, scale: 0.7, opacity: 0, transformOrigin: '50% 50%', duration: 0.7, ease: 'power3.out' }, sp - 0.3 + (4 - i) * 0.16));
      sfx('whoosh', sp - 0.2, 0.45);
      const brT = sp + 0.6;
      A.draw(tl, $$('#br path'), brT, { d: 0.6 });
      tl.from($$('#br rect, #br line'), { opacity: 0, scale: 0, transformOrigin: '50% 50%', duration: 0.3, stagger: 0.05 }, brT + 0.3);
      A.fadeUp(tl, $('#cap'), at('each', sp, sp + 1));
      // one at a time: span 5 steps up to the bridge
      const own = at('own', sp, 13.5);
      tl.to($('#sp4'), { rotation: 8, transformOrigin: '50% 100%', duration: 0.2, yoyo: true, repeat: 3, ease: 'sine.inOut' }, own - 0.6);

      // idle motion
      $$('.span').forEach((s, i) => tl.to(s, { y: -3, duration: 0.6, yoyo: true, repeat: 2, ease: 'sine.inOut' }, sp + 0.9 + i * 0.12));
      A.bob(tl, $('#llm'), llm + 0.5, cue.queue - llm - 0.6, 2);
    },
  };
})(window);
