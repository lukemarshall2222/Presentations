/* F30 · Parametricity */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, P = D.P, { t, box, arr, line, term, lens } = D;
  const ROWS = [['n : nat', 'n + 1'], ['x : real', '|x|'], ['l : list', 'empty list']];
  // a sealed α crate: a lid strip along its top edge
  const crate = (id, x) => `<g id="${id}">${box(x, 128, 46, 36, 't', { fo: 0.25, l: 'α', ls: 18, lm: 1 })}` +
    `<g class="tape">${line(x + 5, 136, x + 41, 136, 't', { sw: 3 })}</g></g>`;

  G.SCENES.F30 = {
    title: 'Parametricity',
    defaults: { duration: 30, cues: { peek: 12.32, only: 19.6 } },
    svg: () =>
      `<g id="fty">${term(500, 60, 'f : Πα : ∗. α → α', { s: 26, a: 'middle', wires: false, twires: true })}</g>` +
      `<g id="rey">${t(930, 40, 'Reynolds, 1974', { s: 13, c: 'd', a: 'end' })}</g>` +
      `<g id="fbox">${box(400, 100, 200, 90, 'k', { fo: 0.06 })}${t(500, 152, 'f', { a: 'middle', s: 26, m: 1 })}</g>` +
      crate('cl', 290) + D.arrG('ain', 340, 146, 395, 146, 't') +
      D.arrG('aout', 605, 146, 660, 146, 't') + crate('cr', 665) +
      `<g id="fcap">${t(500, 220, 'it can pass the box along, but never open it', { a: 'middle', s: 14, c: 'd' })}</g>` +
      // an overloaded F that inspects the type
      ROWS.map(([a, b], i) => {
        const y = 285 + i * 38;
        // the type it inspects gets a red frame, and a red magnifier sits at the row's left
        return `<g id="row${i}">${term(330, y, a, { s: 17, a: 'end', wires: false, hl: [[4, [...a].length, 'r', 0.15]] })}${arr(345, y - 6, 395, y - 6, 'd')}${t(410, y, b, { s: 17, m: 1 })}</g>` +
          `<g id="lens${i}">${lens(220, y - 10, 8, 'r')}</g>`;
      }).join('') +
      `<g id="F">${t(560, 290, 'F', { s: 22, m: 1, c: 'r' })}</g>` +
      `<g id="Fc">${t(600, 324, 'must inspect the type: not parametric', { s: 15, c: 'r' })}</g>` +
      // the consequence
      `<g id="only">${t(500, 445, 'the only closed term of type Πα : ∗. α → α is the identity', { a: 'middle', s: 17, c: 'g', w: 700 })}</g>` +
      `<g id="alone">${t(500, 480, 'the type alone tells you what the function does', { a: 'middle', s: 15, c: 'd' })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 30;
      // f's type, then its credit
      A.typeTerm(tl, $('#fty'), 0.1, { per: 0.04 });
      sfx('type', 0.1, 0.3);
      A.wires(tl, $('#fty'), at('functions', 0, 0.72) + 0.1, { d: 0.6 });
      A.fadeIn(tl, $('#rey'), at('parametricity.', 2, 3.36));
      tl.to($$('#fty .gl[data-i="4"]'), { y: -6, duration: 0.25, yoyo: true, repeat: 1 }, at('parametricity.', 2, 3.36));

      // the function box; a sealed α crate goes in …
      const fn = at('function', 4, 5.28);
      A.pop(tl, $('#fbox'), fn - 0.3, { from: 0.85 });
      sfx('pop', fn - 0.3, 0.3);
      const ev = at('every', fn, 6.32);
      tl.from($('#cl'), { x: -50, opacity: 0, duration: 0.5, ease: 'power2.out' }, ev - 0.3);
      A.arrow(tl, $('#ain'), ev + 0.2, 0.35);
      // … it can't look inside: the crate rattles but stays shut
      const lk = at('look', ev, 7.44);
      A.shake(tl, $('#cl'), lk, 3);
      tl.to($('#fbox rect'), { attr: { stroke: P.r }, duration: 0.2, yoyo: true, repeat: 1 }, lk);
      sfx('tick', lk, 0.35);
      // … and passes out, still sealed
      const tr = at('treat', lk, 10.08);
      tl.fromTo($('#cr'), { x: -188, opacity: 0 }, { x: 0, opacity: 1, duration: 0.9, ease: 'power2.inOut' }, tr - 0.2);
      A.arrow(tl, $('#aout'), tr + 0.25, 0.35);
      sfx('whoosh', tr - 0.2, 0.3);
      const sl = at('sealed', tr, 11);
      tl.from($$('#cl .tape line, #cr .tape line'), { drawSVG: 0, duration: 0.35 }, sl - 0.1);
      A.fadeUp(tl, $('#fcap'), sl, { y: 8 });
      sfx('blip', sl, 0.3);

      // an overloaded F peeks at the type
      const c1 = cue.peek;
      const rowT = [at('adds', c1, 13.12) - 0.1, at('numbers', c1, 14.04) + 0.1, at('empties', c1, 14.64)];
      rowT.forEach((ti, i) => {
        tl.from($(`#row${i}`), { x: -20, opacity: 0, duration: 0.4, ease: 'power2.out' }, ti);
        sfx('tick', ti, 0.25);
      });
      const isnt = at("isn't", c1, 15.84);
      A.pop(tl, $('#F'), isnt - 0.1, { from: 1.8, ease: 'power3.out', d: 0.35 });
      sfx('zap', isnt - 0.1, 0.35);
      const insp = at('inspect', isnt, 17.68);
      [0, 1, 2].forEach(i => {
        A.pop(tl, $(`#lens${i}`), insp - 0.2 + i * 0.18, { d: 0.35 });
        tl.from($(`#row${i} .hl`), { opacity: 0, scaleX: 0.3, transformOrigin: '50% 50%', duration: 0.35 }, insp - 0.1 + i * 0.18);
      });
      tl.to($$('#lens0, #lens1, #lens2'), { x: 5, y: -2, duration: 0.25, yoyo: true, repeat: 3, ease: 'sine.inOut', stagger: 0.1 }, insp + 0.45);
      A.pulse(tl, $$('#row0 .hl, #row1 .hl, #row2 .hl'), insp + 1.2, 1.6, { to: 0.4 });
      sfx('blip', insp - 0.2, 0.3);
      A.fadeUp(tl, $('#Fc'), insp + 0.2, { y: 8 });

      // the consequence: only the identity
      const c2 = cue.only;
      A.fadeUp(tl, $('#only'), c2 + 0.1, { y: 10 });
      sfx('chime', c2 + 0.1, 0.3);
      A.pulse(tl, $$('#cl, #cr'), c2 + 0.9, 4.0, { to: 0.6 });
      const id = at('identity.', c2, 25.84);
      // the identity just hands the crate straight through
      tl.fromTo($('#cr'), { x: -188, opacity: 0 }, { x: 0, opacity: 1, duration: 0.8, ease: 'power2.inOut', immediateRender: false }, id - 0.3);
      tl.to($$('#only text'), { attr: { fill: '#9af0c0' }, duration: 0.35, yoyo: true, repeat: 1 }, id);
      sfx('whoosh', id - 0.3, 0.25);
      sfx('ding', id + 0.3, 0.35);
      const al = at('alone', id, 27.52);
      A.fadeUp(tl, $('#alone'), at('type', id, 27.32) - 0.2, { y: 8 });
      tl.fromTo($$('#fty .twire'), { drawSVG: '0%' }, { drawSVG: '100%', duration: 0.6, stagger: 0.12, immediateRender: false }, al);
      A.pulse(tl, $('#fty'), Math.min(al + 0.3, dur - 1.65), 1.6, { to: 0.6 });
    },
  };
})(window);
