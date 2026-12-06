/* F35 · Limits */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, card } = D;
  const CARDS = [['Hard documents', 'tables · cross-references\nimplicit assumptions', 'p'], ['Language traps', 'ambiguous pronouns\nimplicit time scope', 'v'], ['Cost', '3 LLM calls per check\n≈ 5–15 s latency', 'a'],
    ['People', 'vetting: "a significant\nupfront cost"', 'i'], ['Benchmark realism', 'mutated answers ≠\nreal LLM mistakes', 'd']];
  const pos = i => [40 + (i % 3) * 315, 60 + Math.floor(i / 3) * 190];
  const NEXT = [['next: ', null], ['focused vetting', 'smarter'], [' · ', null], ['fine-tuned translators', 'better'], [' · ', null], ['richer logics', 'richer'], [' · ', null], ['"three nines"', 'three']];

  // a small picture in the empty lower-right corner of each card (local to this scene)
  const ICON = [
    (x, y) => { let s = ''; for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) s += `<rect x="${x + c * 18}" y="${y + r * 13}" width="16" height="11" rx="2" fill="#c9ced6" opacity="${r === 0 ? 0.6 : 0.25}"/>`; return s; },
    (x, y) => `<rect x="${x}" y="${y}" width="70" height="36" rx="10" fill="#b39dff" fill-opacity=".15" stroke="#b39dff" stroke-width="2"/>` + t(x + 35, y + 24, 'he? it?', { a: 'middle', s: 13, c: 'v', w: 700 }),
    (x, y) => [0, 1, 2].map(i => D.bot(x + 8 + i * 26, y + 20, { k: 0.4, c: 'a' })).join('') +
      `<circle cx="${x + 92}" cy="${y + 18}" r="14" fill="none" stroke="#ffbf5e" stroke-width="2"/><path d="M${x + 92} ${y + 9} V${y + 18} H${x + 99}" fill="none" stroke="#ffbf5e" stroke-width="2" stroke-linecap="round"/>`,
    (x, y) => D.you(x + 40, y + 18, { k: 0.6 }) + `<g transform="translate(${x + 66} ${y + 14}) rotate(35)"><rect x="-3" y="-18" width="6" height="28" rx="2" fill="#ffbf5e"/><path d="M-3 10 L0 17 L3 10 Z" fill="#ebe7e0"/></g>`,
    (x, y) => `<rect x="${x}" y="${y + 6}" width="34" height="26" rx="6" fill="#8b919c" fill-opacity=".2" stroke="#8b919c" stroke-width="2"/>` + t(x + 48, y + 26, '≠', { a: 'middle', s: 20, c: 'r', w: 800 }) +
      `<rect x="${x + 62}" y="${y + 6}" width="34" height="26" rx="6" fill="#b39dff" fill-opacity=".2" stroke="#b39dff" stroke-width="2"/>`,
  ];

  G.SCENES.F35 = {
    title: 'Limits',
    defaults: { duration: 28.96, cues: { lang: 7.52, cost: 10.64, people: 14.96, bench: 17.44, next: 22.48 } },
    svg: () => CARDS.map(([h, b, c], i) => {
      const [x, y] = pos(i);
      return `<g class="cd" id="c${i}">${card(x, y, 295, 160, h, b.split('\n'), c, { sans: 1, bs: 16, lh: 26, ts: 18 })}<g class="ic">${ICON[i](x + 175, y + 100)}</g></g>`;
    }).join('') +
      `<g id="next"><text x="500" y="500" font-size="16" fill="${D.P.d}" text-anchor="middle" font-weight="700">` +
      NEXT.map(([s], i) => `<tspan class="nx" id="n${i}" fill="${D.P.d}" fill-opacity="1">${D.e(s)}</tspan>`).join('') + '</text></g>',

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 28.96;
      // each card flips in on its cue; its title then body follow
      const times = [at('Tables', 1, 2.64) - 0.3, cue.lang, cue.cost, cue.people, cue.bench];
      times.forEach((tm, i) => {
        const [x, y] = pos(i), el = $(`#c${i}`);
        tl.from(el, { scaleX: 0, svgOrigin: `${x + 147.5} ${y + 80}`, duration: 0.45, ease: 'back.out(1.6)' }, tm);
        tl.from([...el.querySelectorAll(':scope > text')], { opacity: 0, x: -8, duration: 0.3, stagger: 0.18 }, tm + 0.3);
        tl.from(el.querySelector('.ic'), { scale: 0, transformOrigin: '50% 50%', opacity: 0, duration: 0.4, ease: 'back.out(2.5)' }, tm + 0.9);
        sfx('flip', tm, 0.5);
        // a little nod when it lands, then a gentle breathing while it is the newest card
        tl.to(el, { y: -6, duration: 0.18, yoyo: true, repeat: 1, ease: 'power1.out' }, tm + 0.45);
        const until = i < 4 ? times[i + 1] : cue.next;
        tl.to(el.querySelector('rect'), { attr: { 'fill-opacity': 0.24 }, duration: 0.7, yoyo: true, repeat: Math.max(1, Math.floor((until - tm - 1) / 0.7) - 1 | 1), ease: 'sine.inOut' }, tm + 0.8);
      });
      // "Pronouns, and time": the two body lines light in turn
      tl.to($$('#c1 > text')[1], { attr: { fill: '#b39dff' }, duration: 0.25, yoyo: true, repeat: 1 }, at('Pronouns', 7, 7.52) + 0.3);
      tl.to($$('#c1 > text')[2], { attr: { fill: '#b39dff' }, duration: 0.25, yoyo: true, repeat: 1 }, at('time', 8, 8.72));

      // next on their list: each item lights as it is said
      const n = cue.next;
      tl.from($('#n0'), { attr: { 'fill-opacity': 0 }, duration: 0.3 }, n);
      sfx('pop', n, 0.35);
      NEXT.forEach(([, w], i) => {
        if (!w) return;
        const tw = at(w, n, n + i * 0.7);
        tl.from($(`#n${i}`), { attr: { 'fill-opacity': 0 }, duration: 0.3 }, tw - 0.1);
        tl.to($(`#n${i}`), { attr: { fill: '#ebe7e0' }, duration: 0.2, yoyo: true, repeat: 1 }, tw - 0.1);
        if (i > 1) tl.from($(`#n${i - 1}`), { attr: { 'fill-opacity': 0 }, duration: 0.2 }, tw - 0.2);
      });
      sfx('chime', at('nines', n, 28.16) - 0.2, 0.4);
      // idle: cards drift gently
      $$('.cd').forEach((el, i) => A.bob(tl, el, cue.next + 0.2 + i * 0.15, dur - cue.next - 1.8 - i * 0.15, 2));
    },
  };
})(window);
