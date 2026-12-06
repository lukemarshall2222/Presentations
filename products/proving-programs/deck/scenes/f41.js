/* F41 · The trap scoreboard (S8)
   One row per tool family. Each row's trap animates into its final state:
   CBMC: drifts off past the horizon · Kani: snaps shut · Verus/Creusot: closed and tagged with the
   stated limit · Lean: fades out of the model, then returns as an amber obligation via Aeneas. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, trap, line, P } = D;
  const TX = 300; // trap column
  const ROWS = [
    ['cbmc', 'CBMC', 'mc', 'n ≤ 100 verified · the trap sat beyond the horizon', 'd'],
    ['kani', 'Kani (u8)', 'mc', 'found it: n = 23 · attempt to add with overflow', 'r'],
    ['dv', 'Verus · Creusot', 'dv', 'won’t verify until you state  n ≤ 92,681', 'a'],
    ['lean', 'Lean (Nat)', 'pa', 'not in the model · returns via Aeneas as an obligation', 'pa'],
  ];
  const rowY = i => 128 + i * 90;

  G.SCENES.F41 = {
    title: 'The trap scoreboard',
    defaults: { duration: 32, cues: { cbmc: 3.6, kani: 10.1, dv: 15.6, lean: 20.2, aeneas: 24.4, caption: 27.7 } },
    svg: () =>
      `<g id="title">${t(500, 58, 'The trap scoreboard', { a: 'middle', s: 26, w: 800 })}</g>` +
      `<g id="trapHero">${trap(500, 290, { k: 1.4 })}</g>` +
      ROWS.map(([id, n, c, txt, tc], i) => {
        const y = rowY(i);
        return `<g class="row" id="${id}">${box(40, y - 36, 920, 72, c, { fo: 0.06 })}` +
          `<g class="nm">${t(64, y + 7, n, { s: 19, w: 800, c })}</g>` +
          `<g class="tx">${t(452, y + 7, txt, { s: 16.5, c: tc, w: 600 })}</g></g>`;
      }).join('') +
      // per-row trap props (positioned in build)
      `<g id="tC">${trap(0, 0, { k: 0.6 })}</g>` +
      `<g id="horizon">${line(930, rowY(0) - 24, 922, rowY(0) + 24, 'd', { sw: 2 })}${line(942, rowY(0) - 24, 934, rowY(0) + 24, 'd', { sw: 2 })}</g>` +
      `<g id="tKo">${trap(TX, rowY(1), { k: 0.6 })}</g><g id="tKc" opacity="0">${trap(TX, rowY(1), { k: 0.6, closed: 1 })}</g>` +
      `<g id="tV">${trap(TX, rowY(2), { k: 0.6, closed: 1, c: 'a' })}</g>` +
      `<g id="chain">${line(TX - 34, rowY(2) - 22, TX + 34, rowY(2) + 22, 'a', { sw: 4 })}${line(TX - 34, rowY(2) + 22, TX + 34, rowY(2) - 22, 'a', { sw: 4 })}</g>` +
      `<g id="limit"><rect x="${TX + 38}" y="${rowY(2) - 14}" width="98" height="28" rx="14" fill="${P.a}"/>${t(TX + 87, rowY(2) + 5, 'n ≤ 92,681', { a: 'middle', s: 13, c: '#16181d', w: 800, m: 1 })}</g>` +
      `<g id="tL">${trap(TX, rowY(3), { k: 0.6, c: 'pa' })}</g>` +
      `<g id="ob"><rect x="${TX - 40}" y="${rowY(3) - 24}" width="80" height="48" rx="9" fill="${P.a}" fill-opacity=".12" stroke="${P.a}" stroke-width="2.5" stroke-dasharray="6 5"/>${t(TX, rowY(3) + 5, 'goal', { a: 'middle', s: 14, c: 'a', w: 700 })}</g>` +
      `<g id="cap">${t(500, 515, 'Same bug, four stories: each is a fact about what the tool represents.', { a: 'middle', s: 19, w: 700 })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const rows = $$('.row');
      // the trap from the running example drops in centre stage, then splits into four rows
      A.fadeIn(tl, $('#title'), 0.1, 0.5);
      tl.from($('#trapHero'), { y: -120, opacity: 0, duration: 0.7, ease: 'bounce.out' }, 0.3);
      tl.to($('#trapHero'), { opacity: 0, scale: 0.4, transformOrigin: '50% 50%', duration: 0.5, ease: 'power2.in' }, cue.cbmc - 0.6);
      sfx('whoosh', 0.3, 0.5);

      const enter = (i, at0) => {
        tl.from(rows[i], { x: -60, opacity: 0, duration: 0.6, ease: 'power3.out' }, at0);
        A.type(tl, rows[i].querySelector('.tx text'), at0 + 0.7, { cps: 34 });
      };

      // CBMC: verified up to 100, the trap slides away past the horizon
      const c = cue.cbmc;
      enter(0, c);
      const hz = at('horizon', c, c + 4.5);
      tl.fromTo($('#tC'), { attr: { transform: `translate(${TX} ${rowY(0)}) scale(1)` } },
        { attr: { transform: `translate(890 ${rowY(0)}) scale(0.55)` }, duration: 1.6, ease: 'power2.inOut', immediateRender: true }, hz - 0.9);
      tl.from($('#tC'), { opacity: 0, duration: 0.3 }, c + 0.2);
      tl.to($('#tC'), { opacity: 0.45, duration: 1.2 }, hz - 0.5);
      tl.from($('#horizon'), { opacity: 0, duration: 0.4 }, hz);
      sfx('whoosh', hz - 0.9, 0.5);

      // Kani: the trap snaps shut on n = 23
      const k = cue.kani, snap = at('twenty-three', k, k + 3.5);
      enter(1, k);
      tl.from($('#tKo'), { opacity: 0, scale: 0.5, transformOrigin: '50% 50%', duration: 0.4, ease: 'back.out(2)' }, k + 0.2);
      tl.to($('#tKo'), { scaleY: 0.2, transformOrigin: '50% 50%', duration: 0.12, ease: 'power4.in' }, snap - 0.1);
      tl.set($('#tKo'), { opacity: 0 }, snap + 0.02);
      tl.set($('#tKc'), { opacity: 1 }, snap + 0.02);
      tl.from($('#tKc'), { scale: 1.5, transformOrigin: '50% 50%', duration: 0.35, ease: 'back.out(3)' }, snap + 0.02);
      A.shake(tl, rows[1], snap + 0.05, 4);
      sfx('stamp', snap, 0.8);

      // Verus / Creusot: closed in amber, chained until the limit is stated
      const v = cue.dv, lim = at('limit', v, v + 3.6);
      enter(2, v);
      tl.from($('#tV'), { opacity: 0, scale: 0.5, transformOrigin: '50% 50%', duration: 0.4, ease: 'back.out(2)' }, v + 0.2);
      A.draw(tl, $$('#chain line'), v + 0.8, { d: 0.4, stagger: 0.15 });
      tl.from($('#limit'), { x: 60, opacity: 0, scale: 1.6, transformOrigin: '0% 50%', duration: 0.4, ease: 'power4.in' }, lim - 0.3);
      sfx('snip', v + 0.8, 0.5);
      sfx('pop', lim + 0.1, 0.7);

      // Lean: the trap fades out of the model... and returns as an obligation via Aeneas
      const l = cue.lean, gone = at('exist', l, l + 3);
      enter(3, l);
      tl.from($('#tL'), { opacity: 0, duration: 0.4 }, l + 0.2);
      tl.to($('#tL'), { opacity: 0.12, scale: 0.8, transformOrigin: '50% 50%', duration: 1.2, ease: 'power1.in' }, gone - 0.4);
      sfx('shimmer', gone - 0.3, 0.45);
      const ae = at('Aeneas', cue.aeneas, cue.aeneas + 2.2);
      tl.from($('#ob'), { scale: 0.3, opacity: 0, transformOrigin: '50% 50%', duration: 0.5, ease: 'back.out(2.2)' }, ae - 0.1);
      sfx('pop', ae, 0.6);

      // caption, and every row pulses once
      A.fadeUp(tl, $('#cap'), cue.caption);
      tl.to(rows.map(r => r.querySelector('rect')), { attr: { 'stroke-width': 4 }, duration: 0.25, yoyo: true, repeat: 1, stagger: 0.14 }, cue.caption + 0.5);
      sfx('chime', cue.caption + 0.5, 0.6);
    },
  };
})(window);
