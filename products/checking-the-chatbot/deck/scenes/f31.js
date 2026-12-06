/* F31 · The benchmark */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, pill, verdict } = D;
  const MUT = [['remove a condition', 'SATISFIABLE', 'drop'], ['negate the claim', 'INVALID', 'negate'], ['merge contradictions', 'IMPOSSIBLE', 'merge']];
  const PARTS = [[377, 'g', 'Valid 377'], [112, 'r', 'Invalid 112'], [56, 'a', 'Satisfiable 56'], [4, '#ff3b3b', 'Impossible 4'], [14, 'd', 'No Translations 14']];

  G.SCENES.F31 = {
    title: 'The benchmark',
    defaults: { duration: 28.64, cues: { mutate: 8.24, bar: 16, runs: 19.12 } },
    svg: () => {
      let bar = '', x = 60;
      PARTS.forEach(([n, c, l], i) => {
        const w = 880 * n / 563;
        bar += `<g class="seg"><rect x="${x.toFixed(1)}" y="290" width="${w.toFixed(1)}" height="40" fill="${D.col(c)}" opacity=".75"/></g>` +
          `<g class="sl">${t(i < 3 ? x + w / 2 : 860, i < 3 ? 316 : 360 + (i - 3) * 20, l, { a: 'middle', s: i < 3 ? 13 : 12, c: i < 3 ? '#16181d' : c, w: 800 })}</g>`;
        x += w;
      });
      return `<g id="cq">${box(40, 70, 260, 110, 'p', { fo: 0.06 })}${t(170, 104, 'ConditionalQA', { a: 'middle', s: 19, w: 800 })}` +
          `<g class="l1">${t(170, 134, '391 Q&As · 59 documents', { a: 'middle', s: 14, c: 'd' })}</g><g class="l2">${t(170, 158, 'answers with conditions', { a: 'middle', s: 13, c: 'd' })}</g></g>` +
        `<g id="a0">${D.arr(302, 125, 360, 125)}</g>` +
        MUT.map(([m, v], i) => `<g id="m${i}"><g class="mt">${t(380, 90 + i * 44, m, { s: 14, c: 'i' })}</g><g class="ma">${D.arr(540, 85 + i * 44, 580, 85 + i * 44, 'd', { sw: 1.5, h: 8 })}</g>` +
          `<g class="mv">${verdict(680, 85 + i * 44, v, { s: 11, r: 0 })}</g></g>`).join('') +
        `<g id="bT">${t(500, 270, 'ConditionalQA-logic: 563 examples', { a: 'middle', s: 17, w: 800 })}</g>` +
        `<g id="bar">${bar}</g>` +
        `<g id="runs"><text x="500" y="440" font-size="20" fill="${D.P.i}" text-anchor="middle" font-weight="700" class="mono" xml:space="preserve">× <tspan id="rn">3</tspan> runs per method = <tspan id="rt">1,689</tspan> decisions</text></g>` +
        `<g id="nv">${pill(290, 470, 'policy models auto-generated · NOT vetted', 'r', { s: 15 })}</g>`;
    },

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 28.64;
      // ConditionalQA
      const cq = at('Conditional', 0, 1.28);
      A.pop(tl, $('#cq'), cq - 0.3, { from: 0.6 });
      sfx('pop', cq - 0.3, 0.45);
      A.type(tl, $('#cq .l1 text'), at('questions', cq, 3.2), { d: 1.2 });
      A.type(tl, $('#cq .l2 text'), at('answers', cq, 6.0), { d: 1.0 });
      A.bob(tl, $('#cq'), 7.2, dur - 8.6, 2);

      // three mutations, each stamping its new label
      const mu = cue.mutate;
      A.arrow(tl, $('#a0'), mu, 0.4);
      sfx('whoosh', mu, 0.35);
      tl.to($$('#cq rect'), { attr: { 'stroke-width': 4 }, duration: 0.2, yoyo: true, repeat: 1 }, at('mutated', mu, 8.88));
      MUT.forEach(([, , w], i) => {
        const tw = at(w, mu, [11.8, 12.92, 14.08][i]);
        tl.from($(`#m${i} .mt`), { x: -20, opacity: 0, duration: 0.35, ease: 'power2.out' }, tw - 0.15);
        A.arrow(tl, $(`#m${i} .ma`), tw + 0.15, 0.25);
        tl.from($(`#m${i} .mv`), { scale: 2.2, opacity: 0, svgOrigin: `680 ${85 + i * 44}`, duration: 0.25, ease: 'power3.in' }, tw + 0.3);
        sfx('stamp', tw + 0.5, 0.5);
      });

      // ConditionalQA-logic: the bar grows left to right, the count runs up to 563
      const b = cue.bar;
      A.fadeUp(tl, $('#bT'), b - 0.2);
      const title = $('#bT text'), st = { n: 0 };
      tl.to(st, { n: 563, duration: 1.8, ease: 'power1.out', onUpdate: () => { title.textContent = `ConditionalQA-logic: ${Math.round(st.n)} examples`; } }, b);
      let tt = b + 0.1;
      $$('#bar .seg').forEach((seg, i) => {
        const d = Math.max(0.18, 1.6 * PARTS[i][0] / 563);
        tl.from(seg, { scaleX: 0, transformOrigin: '0% 50%', duration: d, ease: i === 0 ? 'power1.in' : 'none' }, tt);
        tt += d;
      });
      sfx('shimmer', b + 0.1, 0.4);
      tl.from($$('#bar .sl'), { opacity: 0, y: 6, duration: 0.3, stagger: 0.12 }, b + 0.9);
      // idle: segments breathe
      tl.to($$('#bar .seg rect'), { opacity: 0.6, duration: 1.1, stagger: { each: 0.25, yoyo: true, repeat: 7 }, ease: 'sine.inOut' }, b + 2.5);

      // × 3 runs: the counter ticks up to 1,689
      const r = cue.runs;
      A.fadeUp(tl, $('#runs'), r);
      const rn = $('#rn'), rt = $('#rt');
      const steps = [[r, '1', '  563'], [at('three', r, 20.8) - 0.3, '2', '1,126'], [at('times', r, 21.04) + 0.15, '3', '1,689']];
      const show = ([, n, tot]) => { rn.textContent = n; rt.textContent = tot; };
      show(steps[0]);
      steps.forEach((s, i) => {
        const tm = s[0], prev = steps[Math.max(0, i - 1)], st = { p: 0 };
        tl.to(st, { p: 1, duration: 0.05, onUpdate: () => show(st.p > 0.5 ? s : prev) }, tm);
        tl.fromTo($$('#runs text tspan'), { scale: 1.5, transformOrigin: '50% 70%' }, { scale: 1, transformOrigin: '50% 70%', duration: 0.3, ease: 'back.out(3)', immediateRender: false }, tm);
        sfx('tick', tm, i === 2 ? 0.6 : 0.4);
      });

      // never vetted: the red pill slams
      const nv = at('policy', r + 2, 22.24);
      tl.from($('#nv'), { y: 30, opacity: 0, duration: 0.45, ease: 'back.out(2)' }, nv);
      sfx('pop', nv, 0.45);
      const nev = at('never', nv, 25.04);
      A.shake(tl, $('#nv'), nev + 0.1, 5);
      tl.to($$('#nv rect'), { attr: { 'fill-opacity': 0.4 }, duration: 0.25, yoyo: true, repeat: 3 }, nev + 0.1);
      sfx('blip', nev + 0.1, 0.45);
    },
  };
})(window);
