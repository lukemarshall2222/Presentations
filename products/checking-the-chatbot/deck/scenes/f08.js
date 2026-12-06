/* F08 · Meet ARc */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, g } = D;
  const ARC = { name: 'ARc', fam: 'Neurosymbolic guardrail', fc: 'g', rows: [
    ['Checks', 'English answers against English policies'],
    ['Origin', 'Amazon Web Services · 29 authors incl.\nByron Cook · arXiv 2511.09008'],
    ['Does', 'Formalizes a policy once; checks each answer\nby translating it 3× and asking an SMT solver'],
    ['Ships as', 'Automated Reasoning checks in\nAmazon Bedrock Guardrails'],
    ['Famous for', '"over 99% soundness" on its benchmark']] };

  // D.idcard, with the name, badge and each row as its own group so they can fill one at a time
  const idcardG = (x, y, k, d) => {
    const W = 460, fc = D.col(d.fc), fw = d.fam.length * 8 + 20;
    const H = 108 + d.rows.reduce((a, r) => a + 22 + r[1].split('\n').length * 20 + 18, 0) - 12;
    let s = `<rect class="bg" x="0" y="0" width="${W}" height="${H}" rx="16" fill="#1b1f27" stroke="${fc}" stroke-width="2.5"/>` +
      `<path class="hd" d="M0 16 Q0 0 16 0 L${W - 16} 0 Q${W} 0 ${W} 16 L${W} 76 L0 76 Z" fill="${fc}"/>` +
      `<g class="nm">${t(22, 50, d.name, { s: 32, w: 800, c: '#16181d' })}</g>` +
      `<g class="fam"><rect x="${W - 22 - fw}" y="24" width="${fw}" height="30" rx="15" fill="#16181d" fill-opacity=".85"/>` +
      t(W - 22 - fw / 2, 44, d.fam, { a: 'middle', s: 14, w: 700, c: fc }) + '</g>';
    let yy = 108;
    d.rows.forEach(([lab, val]) => {
      s += `<g class="row">${t(22, yy, lab, { s: 13, c: 'd', w: 700 })}${t(22, yy + 22, val, { s: 16, c: 'i' })}</g>`;
      yy += 22 + val.split('\n').length * 20 + 18;
    });
    return { svg: g(s, { x, y, k }), cx: x + W * k / 2, cy: y + H * k / 2 };
  };
  const CARD = idcardG(40, 50, 0.95, ARC);
  const CHIPS = [[530, 90, 430, 76, 'b'], [530, 190, 430, 76, 'a'], [530, 290, 430, 96, 'v']];

  G.SCENES.F08 = {
    title: 'Meet ARc',
    defaults: { duration: 22.88, cues: { rows: 3.84, halves: 8.84 } },
    svg: () =>
      `<g id="card">${CARD.svg}</g>` +
      CHIPS.slice(0, 2).map(([x, y, w, h], i) => `<rect id="ph${i}" x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="none" stroke="#8b919c" stroke-width="2" stroke-dasharray="7 6"/>`).join('') +
      `<g id="c0"><g class="bx">${box(...CHIPS[0].slice(0, 4), 'b', { fo: 0.12 })}</g>${t(550, 120, 'Policy Model Creator (PMC)', { s: 17, c: 'b', w: 800 })}` +
      `${t(550, 148, 'offline · once per policy · humans can vet it', { s: 14, c: 'd' })}</g>` +
      `<g id="c1"><g class="bx">${box(...CHIPS[1].slice(0, 4), 'a', { fo: 0.12 })}</g>${t(550, 220, 'Answer Verifier (AV)', { s: 17, c: 'a', w: 800 })}` +
      `${t(550, 248, 'online · every answer · seconds', { s: 14, c: 'd' })}</g>` +
      `<g id="c2"><g class="bx">${box(...CHIPS[2].slice(0, 4), 'v', { fo: 0.1 })}</g>${t(550, 320, 'neurosymbolic =', { s: 17, c: 'v', w: 800 })}` +
      `${t(550, 346, 'neuro: LLMs translate English into logic', { s: 14, c: 'i' })}${t(550, 370, 'symbolic: an SMT solver decides', { s: 14, c: 'g' })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 22.88;
      // the ID card flips in edge-on
      tl.from($('#card'), { scaleX: 0, opacity: 0, svgOrigin: `${CARD.cx} ${CARD.cy}`, duration: 0.7, ease: 'back.out(1.6)' }, 0.1);
      sfx('flip', 0.15, 0.5);
      tl.from($('#card .nm'), { scale: 0.3, opacity: 0, transformOrigin: '0% 100%', duration: 0.45, ease: 'back.out(2.5)' }, 0.75);
      tl.from($('#card .fam'), { x: 40, opacity: 0, duration: 0.5, ease: 'back.out(2)' }, at('reasoning', 0, 1.12));
      sfx('pop', at('reasoning', 0, 1.12), 0.4);
      const ar = at('arc,', 0, 2.48);
      tl.to($('#card .nm'), { scale: 1.25, transformOrigin: '0% 100%', duration: 0.18, yoyo: true, repeat: 1 }, ar);
      sfx('blip', ar, 0.45);

      // rows fill one at a time: the label drops in, the value types
      const rows = $$('#card .row');
      const r0 = cue.rows, when = [r0, at('amazon', r0, 4.68) - 0.1, 5.55, at('ships', r0, 6.32), 7.25];
      rows.forEach((row, i) => {
        const [lab, val] = row.querySelectorAll('text');
        tl.from(lab, { opacity: 0, x: -12, duration: 0.25, ease: 'power2.out' }, when[i]);
        const parts = val.querySelectorAll('tspan');
        let tt = when[i] + 0.12;
        (parts.length ? [...parts] : [val]).forEach(p => { tt += A.type(tl, p, tt, { cps: 95 }); });
        sfx('type', when[i] + 0.1, 0.3);
      });

      // two halves: two empty slots, then each fills as it is named
      const h = cue.halves;
      [0, 1].forEach(i => tl.from($(`#ph${i}`), { opacity: 0, scale: 0.9, transformOrigin: '50% 50%', duration: 0.4, ease: 'back.out(2)' }, h + i * 0.2));
      tl.to($$('#ph0, #ph1'), { attr: { stroke: '#ebe7e0' }, duration: 0.15, yoyo: true, repeat: 1, stagger: 0.15 }, at('halves.', h, 9.44));
      sfx('tick', h, 0.4);
      const chip = (i, w, sub) => {
        const c = $(`#c${i}`), [ttl, s1, s2] = c.querySelectorAll('text');
        tl.from(c.querySelector('.bx'), { scaleX: 0.2, opacity: 0, svgOrigin: `${CHIPS[i][0]} ${CHIPS[i][1] + CHIPS[i][3] / 2}`, duration: 0.45, ease: 'back.out(1.6)' }, w - 0.15);
        if (i < 2) tl.to($(`#ph${i}`), { opacity: 0, duration: 0.2 }, w);
        A.type(tl, ttl, w + 0.1, { cps: 45 });
        sfx('pop', w - 0.15, 0.45);
        sub.forEach(([el, sw]) => { A.type(tl, el, sw, { cps: 48 }); });
        return [ttl, s1, s2];
      };
      const pm = at('policy', h, 10.68) - 0.2, c0t = $$('#c0 text');
      chip(0, pm, [[c0t[1], at('once,', pm, 12.16) - 0.2]]);
      const av = at('answer', pm + 1, 13.76) - 0.2, c1t = $$('#c1 text');
      chip(1, av, [[c1t[1], at('every', av, 15.44) - 0.3]]);
      const ns = at('neurosymbolic', av, 16.96) - 0.1, c2t = $$('#c2 text');
      chip(2, ns, [[c2t[1], at('l-l-ms', ns, 19.52) - 0.2], [c2t[2], at('solver', ns, 21.64) - 0.3]]);
      sfx('chime', at('decides.', ns, 22.0), 0.35);

      // idle: the card breathes; the chips catch the light as they are named
      A.bob(tl, $('#card'), 1.2, dur - 1.2 - 1.6, 2.5);
      tl.to($('#c0 .bx rect'), { attr: { 'stroke-width': 3.5 }, duration: 0.25, yoyo: true, repeat: 1 }, at('offline.', pm, 12.72));
      tl.to($('#c1 .bx rect'), { attr: { 'stroke-width': 3.5 }, duration: 0.25, yoyo: true, repeat: 1 }, at('answer.', av, 15.92));
      tl.to($('#card .bg'), { attr: { 'stroke-width': 4.5 }, duration: 0.3, yoyo: true, repeat: 1 }, at('decides.', ns, 22.0) - 0.2);
    },
  };
})(window);
