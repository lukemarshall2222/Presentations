/* F08 · Meet CBMC (ID card) */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, rail, door, col } = D;
  const CBMC = { name: 'CBMC', fam: 'Model checker', fc: 'mc', rows: [
    ['Checks', 'C and C++ programs'],
    ['Origin', 'Academic research, early 2000s\n(Kroening & Clarke) · CProver toolset'],
    ['Does', 'Explores every path up to a loop bound;\nreports violations with a full trace'],
    ['Famous for', 'Industrial proofs of low-level C,\nsuch as AWS C libraries']] };
  const CX = 290, CY = 74, W = 460;

  // the shared ID card, rebuilt with one group per row so rows can land on their cues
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
      const h = 22 + val.split('\n').length * 20;
      s += `<g class="row" id="row${i}"><rect class="hl" x="10" y="${yy - 20}" width="${W - 20}" height="${h + 8}" rx="8" fill="${fc}" opacity="0"/>` +
        t(22, yy, lab, { s: 13, c: 'd', w: 700 }) + t(22, yy + 22, val, { s: 16, c: 'i' }) + '</g>';
      yy += h + 18;
    });
    return { s, H };
  }

  G.SCENES.F08 = {
    title: 'Meet CBMC',
    defaults: { duration: 25, cues: { card: 3.4, origin: 9.9, does: 13.4, famous: 19.9 } },
    svg: () => {
      const c = idcard(CBMC);
      return `<g id="rail" opacity=".45">${rail(G.RAIL[3])}</g>` +
        `<g id="doorC">${door(70, 120, 'Search every case\nmodel checkers', 'mc')}</g>` +
        `<g id="doorO" opacity="0">${door(70, 120, 'Search every case\nmodel checkers', 'mc', { open: true })}</g>` +
        `<g id="glow"><rect x="78" y="128" width="114" height="184" rx="6" fill="#ff9f6b" opacity="0"/></g>` +
        `<g id="cardB"><g transform="translate(${CX} ${CY})"><g id="card">${c.s}</g></g></g>` +
        `<g id="cap">${t(520, 532, 'The veteran: hand it C code and a bound.', { a: 'middle', s: 20, c: 'd' })}</g>`;
    },

    build(tl, { $, $$, cue, at, sfx }) {
      A.fadeIn(tl, $('#rail'), 0, 0.6);
      A.fadeIn(tl, $('#doorC'), 0.1, 0.5);
      tl.from($('#doorC'), { y: 40, duration: 0.7, ease: 'back.out(1.6)' }, 0.1);

      // the model-checker door swings open and glows
      const o = Math.max(1.2, cue.card - 1.2);
      tl.to($('#doorC'), { opacity: 0, duration: 0.25 }, o);
      tl.to($('#doorO'), { opacity: 1, duration: 0.25 }, o);
      tl.to($('#glow rect'), { opacity: 0.35, duration: 0.3, yoyo: true, repeat: 1 }, o + 0.1);
      sfx('flip', o, 0.6);

      // the ID card flies out of the doorway, flipping flat to face us
      const card = $('#card');
      tl.from(card, { x: 135 - CX - W / 2, y: 220 - CY - 200, scaleX: 0.04, scaleY: 0.3, transformOrigin: '50% 50%', opacity: 0, duration: 0.9, ease: 'back.out(1.3)' }, cue.card);
      sfx('whoosh', cue.card, 0.8);
      tl.to([$('#doorO')], { opacity: 0.35, duration: 0.6 }, cue.card + 0.6);
      tl.set($$('.row'), { opacity: 0 }, 0);

      // rows land one by one, each lit while it is spoken about
      const rows = $$('.row');
      const when = [cue.card + 1.1, cue.origin, cue.does, cue.famous];
      rows.forEach((r, i) => {
        tl.fromTo(r, { opacity: 0, x: -16 }, { opacity: 1, x: 0, duration: 0.45, ease: 'power2.out', immediateRender: false }, when[i]);
        if (i > 0) {
          tl.to(r.querySelector('.hl'), { opacity: 0.13, duration: 0.3 }, when[i]);
          tl.to(r.querySelector('.hl'), { opacity: 0, duration: 0.5 }, (when[i + 1] || when[i] + 4.5) - 0.2);
          sfx('pop', when[i], 0.4);
        }
      });
      // "every path": stress the key line
      const every = at('EVERY', cue.does, cue.does + 2.5);
      tl.to($('#row2 .hl'), { opacity: 0.28, duration: 0.2, yoyo: true, repeat: 1 }, every);

      A.fadeUp(tl, $('#cap'), cue.does + 1.2);
      A.bob(tl, $('#cardB'), cue.card + 1.2, 22, 2.5);
    },
  };
})(window);
