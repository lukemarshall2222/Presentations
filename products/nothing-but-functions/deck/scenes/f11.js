/* F11 · Meet the λ-calculus (ID card) */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, col, note } = D;
  const CARD = { name: 'λ-calculus', fam: 'model of computation', fc: 'b',
    rows: [['INVENTOR', 'Alonzo Church, 1930s'], ['AIM', 'a formal foundation for mathematics,\nand a precise account of what is computable'], ['PIECES', 'variables · abstraction · application · β']] };
  const CX = 130, CY = 40, W = 460;

  // the shared ID card (D.idcard), rebuilt with one group per row line so they can land on cue
  function idcard(d) {
    const fc = col(d.fc);
    const H = 108 + d.rows.reduce((a, r) => a + 22 + r[1].split('\n').length * 20 + 18, 0) - 12;
    let s = `<rect x="0" y="0" width="${W}" height="${H}" rx="16" fill="#1b1f27" stroke="${fc}" stroke-width="2.5"/>` +
      `<path d="M0 16 Q0 0 16 0 L${W - 16} 0 Q${W} 0 ${W} 16 L${W} 76 L0 76 Z" fill="${fc}"/>` +
      t(22, 50, d.name, { s: 32, w: 800, c: '#16181d' }) +
      `<rect x="${W - 22 - d.fam.length * 8 - 20}" y="24" width="${d.fam.length * 8 + 20}" height="30" rx="15" fill="#16181d" fill-opacity=".85"/>` +
      t(W - 22 - (d.fam.length * 8 + 20) / 2, 44, d.fam, { a: 'middle', s: 14, w: 700, c: fc });
    let yy = 108;
    d.rows.forEach(([lab, val], i) => {
      const lines = val.split('\n'), h = 22 + lines.length * 20;
      s += `<g class="row" id="row${i}"><rect class="rhl" x="10" y="${yy - 20}" width="${W - 20}" height="${h + 8}" rx="8" fill="${fc}" opacity="0"/>` +
        t(22, yy, lab, { s: 13, c: 'd', w: 700 }) +
        lines.map((l, j) => `<g class="ln" id="ln${i}_${j}">${t(22, yy + 22 + j * 20, l, { s: 16, c: 'i' })}</g>`).join('') + '</g>';
      yy += h + 18;
    });
    return { s, H };
  }

  G.SCENES.F11 = {
    title: 'Meet the λ-calculus',
    defaults: { duration: 14, cues: { note: 10.32 } },
    svg: () => {
      const c = idcard(CARD);
      return `<g id="cardB"><g transform="translate(${CX} ${CY})"><g id="card">${c.s}</g></g></g>` +
        `<g id="note">${note(650, 150, 290, 'Why λ?\nNobody is quite sure.\n(Cardone & Hindley, 2009)', { s: 17, r: 3 })}</g>`;
    },

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 14;
      // the card flips in, edge-on first
      tl.from($('#card'), { scaleX: 0.02, opacity: 0, transformOrigin: '50% 50%', duration: 0.8, ease: 'back.out(1.4)' }, 0.15);
      sfx('flip', 0.15, 0.55);
      tl.from($('#card'), { rotation: -6, transformOrigin: '50% 50%', duration: 1.0, ease: 'elastic.out(1, 0.5)' }, 0.3);

      // rows land as they are spoken about, each lit while it is current
      const land = (sel, time) => tl.from($$(sel), { opacity: 0, x: -14, duration: 0.45, ease: 'power2.out' }, time);
      const lit = (i, from, to) => {
        tl.to($(`#row${i} .rhl`), { opacity: 0.14, duration: 0.3 }, from);
        tl.to($(`#row${i} .rhl`), { opacity: 0, duration: 0.5 }, to);
      };
      const inv = at('invented', 0.5, 1.36);
      land('#row0 > text, #ln0_0', inv);
      lit(0, inv, at('as', inv, 4.56));
      tl.from($$('#ln0_0 text'), { scale: 1.15, transformOrigin: '0% 50%', duration: 0.3 }, at('Church', inv, 2.56));
      sfx('pop', inv, 0.35);
      const fd = at('foundation', inv, 4.72);
      land('#row1 > text, #ln1_0', fd - 0.2);
      lit(1, fd - 0.2, at('computed.', fd, 8.96) + 0.6);
      sfx('pop', fd - 0.2, 0.35);
      land('#ln1_1', at('pin', fd, 6.8) - 0.1);
      const pc = at('computed.', fd, 8.96) + 0.4;
      land('#row2 > text, #ln2_0', pc);
      sfx('pop', pc, 0.3);
      tl.to($('#row2 .rhl'), { opacity: 0.12, duration: 0.25, yoyo: true, repeat: 1 }, pc + 0.1);

      // the sticky note slaps on
      const n = cue.note;
      tl.from($('#note'), { scale: 1.3, opacity: 0, rotation: 8, transformOrigin: '50% 50%', duration: 0.35, ease: 'power3.in' }, n);
      sfx('stamp', n + 0.3, 0.5);
      tl.to($('#cardB'), { x: -3, duration: 0.06, yoyo: true, repeat: 1 }, n + 0.35);
      // "even the historians aren't sure": the note shrugs
      const hs = at('sure.', n, 13.52);
      tl.to($('#note'), { rotation: -2.5, transformOrigin: '50% 50%', duration: 0.18, yoyo: true, repeat: 3, ease: 'sine.inOut' }, hs - 0.4);
      A.bob(tl, $('#cardB'), 1.3, dur - 1.5, 2.5);
      tl.to({}, { duration: 0.01 }, dur + 1.2);
    },
  };
})(window);
