/* F30 · A solver portfolio, and the stuck goal (Creusot) */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, pill, rail, mach, line, you } = D;
  const CHIPS = [];
  for (let i = 0; i < 8; i++) CHIPS.push([262 + (i % 2) * 92, 86 + Math.floor(i / 2) * 50]);
  const STUCK = 5;
  const SOLV = [[110, 'Alt-Ergo'], [215, 'Z3'], [320, 'CVC5']];
  const OPTS = [['#[logic] lemma (ensures + variant)', 'v', 'lemma'], ['open the goal in the Why3 IDE', 'd', 'I-D-E'], ['fall back to Rocq (Coq)', 'pa', 'fall']];

  G.SCENES.F30 = {
    title: 'A solver portfolio, and the stuck goal',
    defaults: { duration: 33, cues: { split: 0, solvers: 6, green: 12.5, saved: 15, stuck: 22.1, you: 24.9 } },
    svg: () =>
      `<g id="rail">${rail(G.RAIL[6], -1)}</g><g id="rSplit" opacity="0">${rail(G.RAIL[6], [5, 6])}</g><g id="rSolv" opacity="0">${rail(G.RAIL[6], [5, 6, 7])}</g>` +
      `<g id="vc">${box(40, 120, 160, 110, 'a', { l: 'VC', ls: 28 })}</g>` +
      `<g id="vcLbl">${t(120, 252, 'verification conditions', { a: 'middle', s: 12.5, c: 'd' })}</g>` +
      `<g id="aSplit"><line x1="204" y1="175" x2="246" y2="175" stroke="#8b919c" stroke-width="2.5" stroke-linecap="round"/><polygon points="253,175 242,170 242,180" fill="#8b919c"/>${t(228, 160, 'split', { a: 'middle', s: 12, c: 'd' })}</g>` +
      CHIPS.map(([x, y], i) => `<g class="chip" id="ch${i}">${box(x, y, 80, 36, 'a', { l: `goal ${i + 1}`, ls: 13, rx: 8 })}` +
        (i === STUCK
          ? `<g class="bad" opacity="0">${box(x, y, 80, 36, 'r', { fill: '#2b1a1f', fo: 1, l: 'stuck', ls: 13, rx: 8 })}</g>`
          : `<g class="ok" opacity="0">${box(x, y, 80, 36, 'g', { fill: '#16261e', fo: 1, l: '✓', ls: 16, rx: 8 })}</g>`) + '</g>').join('') +
      `<g id="wires">${line(440, 140, 520, 110, 'd', { sw: 1.5 })}${line(440, 190, 520, 215, 'd', { sw: 1.5 })}${line(440, 240, 520, 320, 'd', { sw: 1.5 })}</g>` +
      SOLV.map(([y, l], i) => `<g class="solv" id="sv${i}">${mach(560, y, { k: 0.62, l, ls: 13 })}</g>` +
        `<g class="unk" id="uk${i}">${t(610, y - 22, '?', { s: 20, c: 'd', w: 800 })}</g>`).join('') +
      `<g id="ledger"><rect x="40" y="300" width="44" height="54" rx="5" fill="none" stroke="#8b919c" stroke-width="2"/>` +
      [0, 1, 2].map(i => `<line class="lgl" x1="50" y1="${316 + i * 12}" x2="74" y2="${316 + i * 12}" stroke="#8b919c" stroke-width="2" stroke-linecap="round"/>`).join('') + '</g>' +
      `<g id="ledLbl">${t(98, 333, 'proofs saved and replayed', { s: 14, c: 'd' })}</g>` +
      `<g id="cap">${t(40, 498, 'Sometimes a second opinion is all you need.', { s: 20, w: 700 })}</g>` +
      `<g id="you">${you(825, 330, { k: 0.95 })}</g>` +
      OPTS.map(([l, c], i) => `<g class="opt" id="op${i}">${pill(680, 90 + i * 50, l, c, { s: 13, w: 290 })}</g>`).join(''),

    build(tl, { $, $$, cue, at, sfx }) {
      A.fadeIn(tl, $('#rail'), 0, 0.6);

      // one VC, then split into many small goals that burst out of it
      A.pop(tl, $('#vc'), 0.2, { from: 0.6 });
      A.fadeIn(tl, $('#vcLbl'), 0.6);
      const sp = at('splits', 0, 3.5);
      tl.to($('#rSplit'), { opacity: 1, duration: 0.3 }, sp);
      tl.to($('#vc'), { scale: 0.9, transformOrigin: '50% 50%', duration: 0.12, yoyo: true, repeat: 1 }, sp - 0.2);
      tl.from($('#aSplit'), { opacity: 0, x: -10, duration: 0.3 }, sp);
      CHIPS.forEach(([x, y], i) => tl.from($(`#ch${i}`), { x: 120 - x - 40, y: 175 - y - 18, scale: 0.3, opacity: 0, transformOrigin: '50% 50%', duration: 0.6, ease: 'back.out(1.5)' }, sp + 0.1 + i * 0.07));
      sfx('patter', sp + 0.1, 0.5);

      // three solvers pick up the goals
      const s = cue.solvers;
      tl.to($('#rSolv'), { opacity: 1, duration: 0.3 }, s);
      [['Alt-Ergo', s + 0.6], ['Z-three', s + 1.4], ['C-V-C-five', s + 2.2]].forEach(([w, fb], i) => {
        const tw = at(w, s, fb);
        tl.from($(`#sv${i}`), { x: 80, opacity: 0, duration: 0.5, ease: 'back.out(1.8)' }, tw);
        A.draw(tl, $$('#wires line')[i], tw + 0.2, { d: 0.4 });
        sfx('pop', tw, 0.45);
      });
      $$('.solv').forEach((m, i) => tl.to(A.pupil(m), { x: i % 2 ? 5 : -5, duration: 0.25, yoyo: true, repeat: 9 }, s + 3 + i * 0.1));

      // any one succeeding is enough: goals turn green one by one
      const g = cue.green;
      let k = 0;
      CHIPS.forEach((_, i) => {
        if (i === STUCK) return;
        const at0 = g - 0.4 + k * 0.32;
        tl.to($(`#ch${i} .ok`), { opacity: 1, duration: 0.2 }, at0);
        tl.from($(`#ch${i} .ok`), { scale: 0.7, transformOrigin: '50% 50%', duration: 0.35, ease: 'back.out(3)' }, at0);
        if (k % 2 === 0) sfx('pop', at0, 0.35);
        k++;
      });

      // proofs are saved, so they can be replayed
      const sv = cue.saved;
      tl.from($('#ledger'), { y: 20, opacity: 0, duration: 0.5, ease: 'back.out(1.8)' }, sv);
      tl.from($$('.lgl'), { scaleX: 0, transformOrigin: '0% 50%', duration: 0.25, stagger: 0.2 }, sv + 0.4);
      A.type(tl, $('#ledLbl text'), sv + 0.5, { cps: 34 });
      sfx('type', sv + 0.4, 0.4);
      A.fadeUp(tl, $('#cap'), at('second', sv, sv + 4.4));

      // every solver says "unknown": one goal stays stuck
      const st = cue.stuck, un = at('unknown', st, st + 1.6);
      tl.to($(`#ch${STUCK} .bad`), { opacity: 1, duration: 0.3 }, st);
      tl.to($(`#ch${STUCK}`), { x: 4, duration: 0.06, yoyo: true, repeat: 5 }, st + 0.3);
      sfx('blip', st + 0.1, 0.6);
      tl.from($$('.unk'), { y: 10, opacity: 0, duration: 0.3, stagger: 0.12 }, un);
      tl.to($$('.solv'), { opacity: 0.5, duration: 0.4 }, un + 0.5);

      // you step in, with three ways out
      const y = cue.you;
      tl.from($('#you'), { y: 40, opacity: 0, duration: 0.6, ease: 'back.out(1.8)' }, y);
      sfx('whoosh', y, 0.5);
      OPTS.forEach(([, , w], i) => {
        const tw = at(w, y, y + 1 + i * 1.6);
        tl.from($(`#op${i}`), { x: 60, opacity: 0, duration: 0.5, ease: 'back.out(1.6)' }, tw);
        sfx('pop', tw, 0.45);
      });
      A.bob(tl, $('#you'), y + 0.8, 6, 3);
    },
  };
})(window);
