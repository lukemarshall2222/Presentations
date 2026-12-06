/* F29 · Junk doesn't matter */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, term, shelf, check } = D;
  const RH = 16 * 2.05;
  const COLS = [['Thinning', 'add an unused declaration', ['y : α → β', 'z : α', ['w : γ', { c: 'g' }]]],
    ['Condensing', 'remove unused declarations', ['y : α → β', 'z : α', 'w : γ']],
    ['Permutation', 'reorder the context', ['z : α', 'y : α → β']]];

  G.SCENES.F29 = {
    title: 'Junk doesn\'t matter',
    defaults: { duration: 27.12, cues: { cond: 10.56, perm: 13.2, caption: 15.92, lists: 20.16 } },
    svg: () => COLS.map(([h, sub, dd], i) => {
      const cx = 175 + i * 325;
      // every tag is tagged with its own step id so it can move on its own
      const tags = dd.map((d, k) => { const [s, q] = Array.isArray(d) ? d : [d, {}]; return [s, Object.assign({ f: 10 + k }, q)]; });
      return `<g id="col${i}"><g class="hd">${t(cx, 50, h, { a: 'middle', s: 19, c: '#ee8fd8', w: 800 })}</g>${t(cx, 76, sub, { a: 'middle', s: 14, c: 'd' })}` +
        `<g class="sh">${shelf(cx - 115, 98, 230, tags, { s: 16 })}</g>` +
        `<g class="j">${term(cx - 10, 290, '⊢ yz : β', { s: 22, a: 'middle', wires: false })}</g><g class="ok">${check(cx + 75, 290, 'g', 22)}</g></g>`;
    }).join('') +
      `<g id="cap">${t(500, 385, 'add junk, remove junk, shuffle: the judgement still holds', { a: 'middle', s: 18, c: 'i', w: 700 })}</g>` +
      `<g id="cap2">${t(500, 415, 'junk: declarations of variables that don\'t occur free in the term', { a: 'middle', s: 14, c: 'd' })}</g>` +
      `<g id="lists">${t(500, 490, 'contexts are still ordered lists: in richer systems, one declaration can depend on another', { a: 'middle', s: 14, c: 'd', it: 1 })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 27.12, tag = (c, k) => $(`#col${c} .sf[data-f="${10 + k}"]`);
      const bounce = (c, tm) => tl.to($(`#col${c} .ok`), { scale: 1.5, svgOrigin: `${250 + c * 325} 282`, duration: 0.22, yoyo: true, repeat: 1, ease: 'power2.out' }, tm);

      // thinning: the judgement holds; a junk tag w : γ drops onto the shelf; still ✓
      A.fadeUp(tl, $('#col0'), 0.2);
      tl.from(tag(0, 2), { x: 90, opacity: 0, duration: 0.6, ease: 'back.out(1.6)' }, at('Add', 0, 6.08) + 0.2);
      sfx('pop', at('Add', 0, 6.08) + 0.6, 0.4);
      tl.to(tag(0, 2).querySelector('rect'), { attr: { 'stroke-width': 3 }, duration: 0.3, yoyo: true, repeat: 1 }, at('use:', 0, 8.32));
      bounce(0, at('still', 0, 9.2));
      sfx('ding', at('still', 0, 9.2), 0.35);
      A.bob(tl, $('#col0 .sh'), 1, 4.2, 2);

      // condensing: the junk tag is swept to a dashed ghost
      const cd = cue.cond;
      A.fadeUp(tl, $('#col1'), cd - 0.1);
      const w1 = tag(1, 2), rm = at('one:', cd, 11.04);
      tl.to(w1, { x: 14, duration: 0.18, yoyo: true, repeat: 1, ease: 'sine.inOut' }, rm - 0.15);
      tl.to([w1.querySelector('rect'), w1.querySelector('g')], { opacity: 0.35, duration: 0.4 }, rm + 0.2);
      tl.set(w1.querySelector('rect'), { attr: { 'stroke-dasharray': '4 4' } }, rm + 0.2);
      sfx('snip', rm + 0.1, 0.4);
      bounce(1, at('still', cd, 11.76));
      sfx('ding', at('still', cd, 11.76), 0.35);

      // permutation: the two tags swap places along little arcs
      const pm = cue.perm;
      A.fadeUp(tl, $('#col2'), pm - 0.1);
      const sw = at('order:', pm, 13.68);
      tl.from(tag(2, 0), { y: RH, duration: 0.8, ease: 'power2.inOut' }, sw);
      tl.from(tag(2, 1), { y: -RH, duration: 0.8, ease: 'power2.inOut' }, sw);
      tl.to(tag(2, 0), { x: -26, duration: 0.4, yoyo: true, repeat: 1, ease: 'sine.out' }, sw);
      tl.to(tag(2, 1), { x: 80, duration: 0.4, yoyo: true, repeat: 1, ease: 'sine.out' }, sw);
      sfx('whoosh', sw, 0.35);
      bounce(2, at('still', pm, 14.48));
      sfx('ding', at('still', pm, 14.48), 0.35);

      // add junk, remove junk, shuffle: nothing changes
      const cp = cue.caption;
      A.type(tl, $('#cap text'), cp, { d: 2.6 });
      [[0, 'Add'], [1, 'remove'], [2, 'shuffle:']].forEach(([c, w]) =>
        tl.to($(`#col${c} .hd text`), { scale: 1.15, transformOrigin: '50% 50%', attr: { fill: '#ffffff' }, duration: 0.25, yoyo: true, repeat: 1 }, at(w, cp, cp + c)));
      const nc = at('nothing', cp, 18.72);
      [0, 1, 2].forEach(c => bounce(c, nc + c * 0.12));
      sfx('chime', nc, 0.4);
      A.fadeUp(tl, $('#cap2'), nc + 0.2);

      // still ordered lists
      const ls = cue.lists;
      A.fadeUp(tl, $('#lists'), ls);
      const dep = at('depend', ls, 25.84);
      tl.to($$('.sh .sf rect'), { attr: { stroke: '#9aa3b5' }, duration: 0.3, yoyo: true, repeat: 1, stagger: 0.04 }, at('ordered', ls, 21.44));
      tl.to($$('#col2 .ok, #col1 .ok, #col0 .ok'), { opacity: 0.6, duration: 0.8, yoyo: true, repeat: 3, ease: 'sine.inOut' }, dep - 2.5);
      A.bob(tl, $('#lists'), ls + 0.8, dur - ls - 1, 2);
      tl.to({}, { duration: 0.01 }, dur + 1);
    },
  };
})(window);
