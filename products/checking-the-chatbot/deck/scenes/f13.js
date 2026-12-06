/* F13 · A span becomes a policy unit */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, page, bridge, courier, pill } = D;
  const VARS = [['isLowSeason   Bool', '"Whether the admission day is in the low season"'], ['admissionFee  Real', '"Admission fee before discounts and tax"'], ['baseFee       Real', '"The regular admission fee"']];

  // courier offset on the bridge deck for a horizontal offset dx from its resting spot (325, 140)
  const deckDy = dx => { const tt = (325 + dx - 230) / 190; return 52 * tt * (1 - tt) - 13; };
  // the dashed error arrow as separate dashes, so it can fly back dash by dash
  const E0 = [450, 356], E1 = [300, 210];
  const errArrow = () => {
    const dx = E1[0] - E0[0], dy = E1[1] - E0[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, end = L - 8;
    let s = '';
    for (let d = 0; d < end; d += 12) {
      const d2 = Math.min(d + 6, end);
      s += `<line class="ed" x1="${(E0[0] + ux * d).toFixed(1)}" y1="${(E0[1] + uy * d).toFixed(1)}" x2="${(E0[0] + ux * d2).toFixed(1)}" y2="${(E0[1] + uy * d2).toFixed(1)}" stroke="${D.P.r}" stroke-width="2.5" stroke-linecap="round"/>`;
    }
    const a = Math.atan2(dy, dx), h = 11, p = [[E1[0], E1[1]], [E1[0] - h * Math.cos(a - 0.45), E1[1] - h * Math.sin(a - 0.45)], [E1[0] - h * Math.cos(a + 0.45), E1[1] - h * Math.sin(a + 0.45)]];
    return s + `<polygon id="eHead" points="${p.map(q => q.map(v => v.toFixed(1)).join(',')).join(' ')}" fill="${D.P.r}"/>`;
  };

  G.SCENES.F13 = {
    title: 'A span becomes a policy unit',
    defaults: { duration: 26.7, cues: { cross: 3.52, unit: 5.52, error: 20.29, repaired: 25.52 } },
    svg: () =>
      D.railG('rail', G.RAIL.pmc, -1) +
      `<g id="span">${page(40, 110, 180, 90, { title: 'span 2', hl: [0, 1] })}</g>` +
      `<g id="quote">${t(40, 230, '"The admission fee in the low\nseason is 75% of the regular\nadmission fee."', { s: 12, c: 'p', it: 1 })}</g>` +
      `<g id="br">${bridge(230, 420, 160)}</g>` +
      `<g id="cour"><g id="courIn">${courier(325, 140)}</g></g>` +
      `<rect id="let1" x="-9" y="-6" width="18" height="12" rx="2" fill="#ffbf5e" opacity="0"/>` +
      `<rect id="let2" x="-9" y="-6" width="18" height="12" rx="2" fill="#ffbf5e" opacity="0"/>` +
      `<rect id="let3" x="-9" y="-6" width="18" height="12" rx="2" fill="#5fd99a" opacity="0"/>` +
      `<g id="unit">${box(440, 70, 530, 400, 'b', { fo: 0.07 })}</g>` +
      `<g id="uttl">${t(460, 98, 'policy unit', { s: 15, c: 'b', w: 800 })}</g>` +
      `<g id="smt">${pill(870, 82, 'SMT-LIB', 'b', { s: 12, h: 24 })}</g>` +
      `<g id="sDT"><g class="h">${t(460, 128, 'datatypes', { s: 12, c: 'd', w: 700 })}</g><g class="c">${t(460, 148, 'ageClass ∈ { CHILD, ADULT, SENIOR }', { s: 13, m: 1, c: 'b' })}</g></g>` +
      `<g id="sVar"><g class="h">${t(460, 180, 'variables', { s: 12, c: 'd', w: 700 })}</g>` +
        VARS.map(([v], i) => `<g class="c">${t(460, 200 + i * 22, v, { s: 13, m: 1, c: 'b' })}</g>`).join('') + '</g>' +
      VARS.map(([, d], i) => `<g class="desc">${t(660, 200 + i * 22, d, { s: 11, c: 'p', it: 1 })}</g>`).join('') +
      `<g id="sRule"><g class="h">${t(460, 276, 'rules', { s: 12, c: 'd', w: 700 })}</g><g class="c">${t(460, 298, '(=> isLowSeason', { s: 13, m: 1, c: 'b' })}</g><g class="c">${t(476, 318, '(= admissionFee (* 0.75 baseFee)))', { s: 13, m: 1, c: 'b' })}</g></g>` +
      `<g id="err"><g id="errBox">${box(456, 330, 500, 52, 'r', { fo: 0.12 })}</g><g class="c">${t(470, 352, '(= baseFee 50', { s: 13, m: 1, c: 'r' })}</g><g class="c">${t(470, 372, 'error: missing ")"', { s: 12, c: 'r', w: 700 })}</g></g>` +
      `<g id="eArr">${errArrow()}</g>` +
      `<g id="eChip"><rect x="-24" y="-10" width="48" height="20" rx="10" fill="#2a1d21" stroke="${D.P.r}" stroke-width="2"/>${t(0, 4, 'error', { a: 'middle', s: 11, c: 'r', w: 700 })}</g>` +
      `<g id="fix">${box(456, 396, 500, 52, 'g', { fo: 0.1 })}<g class="c">${t(470, 427, '(= baseFee 50.0)   ✓ repaired', { s: 13, m: 1, c: 'g' })}</g></g>` +
      `<g id="note">${t(700, 510, 'enum values illustrative · names from the paper\'s Fig. 2', { a: 'middle', s: 11, c: 'd' })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 26.72, rail = $('#rail');
      A.fadeIn(tl, rail, 0, 0.5);

      // span 2 waits at the foot of the bridge
      tl.from($('#span'), { x: -40, opacity: 0, duration: 0.6, ease: 'power2.out' }, 0.2);
      $$('#quote tspan').forEach((s, i) => A.type(tl, s, 0.6 + i * 0.55, { cps: 55 }));
      A.draw(tl, $$('#br path'), 0.7, { d: 0.6 });
      tl.from($$('#br rect, #br line'), { opacity: 0, duration: 0.2, stagger: 0.04 }, 1.0);
      const ls = at('low-season', 0, 1.68);
      tl.to($$('#span rect[opacity="0.95"]'), { opacity: 0.35, duration: 0.2, yoyo: true, repeat: 3 }, ls);

      // a courier takes it across
      const cr = cue.cross, cour = $('#cour'), cin = $('#courIn');
      tl.fromTo(cour, { x: -88, y: deckDy(-88) - 20, opacity: 0 }, { x: -88, y: deckDy(-88), opacity: 1, duration: 0.4, ease: 'back.out(2)' }, cr - 0.6);
      // the sentence goes into the envelope
      const let1 = $('#let1');
      tl.fromTo(let1, { x: 130, y: 150, opacity: 1, scale: 1.4 }, { x: 325 - 88 + 16, y: 139 + deckDy(-88), scale: 0.8, duration: 0.55, ease: 'power2.inOut', immediateRender: false }, cr - 0.2);
      tl.set(let1, { opacity: 0 }, cr + 0.35);
      sfx('whoosh', cr - 0.2, 0.35);
      const walk = (from, to, t0, d) => {
        const n = 6, kf = [];
        for (let k = 1; k <= n; k++) { const dx = from + (to - from) * k / n; kf.push({ x: dx, y: deckDy(dx), duration: d / n, ease: 'none' }); }
        tl.to(cour, { keyframes: kf }, t0);
        tl.to(cin, { rotation: 6, transformOrigin: '50% 100%', duration: 0.12, yoyo: true, repeat: Math.round(d / 0.12) - 1 + (Math.round(d / 0.12) % 2), ease: 'sine.inOut' }, t0);
      };
      walk(-88, 88, cr + 0.35, 1.5);
      sfx('patter', cr + 0.4, 0.4);

      // on the far side: a policy unit
      const un = cue.unit, let2 = $('#let2');
      tl.fromTo(let2, { x: 325 + 88 + 16, y: 139 + deckDy(88), opacity: 1 }, { x: 600, y: 98, scale: 2, opacity: 0, duration: 0.5, ease: 'power2.out', immediateRender: false }, un - 0.2);
      tl.from($('#unit'), { scale: 0.6, opacity: 0, transformOrigin: '50% 50%', duration: 0.55, ease: 'back.out(1.6)' }, un);
      sfx('pop', un + 0.1, 0.5);
      walk(88, 0, un + 0.4, 0.9);
      const pu = at('policy', un, 6.76);
      A.fadeUp(tl, $('#uttl'), pu - 0.2, { y: 8 });
      A.light(tl, rail, 2, pu);
      A.fadeIn(tl, $('#note'), un + 3, 0.6);

      // section by section
      const section = (sel, t0, cps = 45) => {
        const g = $(sel);
        A.fadeUp(tl, g.querySelector('.h'), t0, { y: 6, d: 0.35 });
        g.querySelectorAll('.c text').forEach((tx, i) => A.type(tl, tx, t0 + 0.25 + i * 0.45, { cps }));
        sfx('type', t0 + 0.25, 0.3);
      };
      section('#sDT', at('kinds', un, 7.92));
      section('#sVar', at('variables', un, 9.84) - 0.2, 50);
      section('#sRule', at('rules', un, 10.72) + 0.2, 45);
      const smt = at('s-m-t', un, 13.68);
      A.pop(tl, $('#smt'), smt, { from: 0.4 });
      sfx('blip', smt, 0.4);
      tl.to($$('#sVar .c, #sRule .c, #sDT .c'), { x: 4, duration: 0.15, yoyo: true, repeat: 1, stagger: 0.06 }, smt + 0.2);

      // every variable gets a plain-English description
      const pe = at('plain-english', smt, 16.96);
      $$('.desc text').forEach((tx, i) => A.type(tl, tx, pe - 0.3 + i * 0.5, { cps: 60 }));
      sfx('type', pe - 0.3, 0.3);
      tl.to($$('.desc'), { opacity: 0.45, duration: 0.3, yoyo: true, repeat: 1, stagger: 0.12 }, at('matter', pe, 19.16));

      // a malformed rule flashes red; its error goes back to the LLM
      const mf = at('malformed', cue.error, 22.24);
      tl.from($('#errBox'), { scaleY: 0, opacity: 0, transformOrigin: '50% 0%', duration: 0.35, ease: 'power2.out' }, mf - 0.6);
      const ec = $$('#err .c text');
      A.type(tl, ec[0], mf - 0.4, { cps: 40 });
      tl.to($('#errBox rect'), { attr: { 'fill-opacity': 0.45 }, duration: 0.12, yoyo: true, repeat: 3 }, mf + 0.1);
      A.shake(tl, $('#err'), mf + 0.1, 5);
      sfx('zap', mf + 0.1, 0.5);
      A.type(tl, ec[1], mf + 0.6, { cps: 40 });
      const back = at('error', mf, 23.6);
      tl.from($$('#eArr .ed'), { opacity: 0, duration: 0.05, stagger: 0.04 }, back);
      const nd = $$('#eArr .ed').length;
      tl.from($('#eHead'), { opacity: 0, scale: 0, transformOrigin: '50% 50%', duration: 0.2, ease: 'back.out(3)' }, back + nd * 0.04);
      tl.fromTo($('#eChip'), { x: E0[0], y: E0[1], opacity: 0 }, { x: E1[0] + 6, y: E1[1] + 6, opacity: 1, duration: nd * 0.04 + 0.1, ease: 'power1.in', immediateRender: false }, back);
      tl.to($('#eChip'), { opacity: 0, scale: 0.3, transformOrigin: '50% 50%', duration: 0.25 }, back + nd * 0.04 + 0.15);
      tl.set($('#eChip'), { opacity: 0 }, 0);
      sfx('whoosh', back, 0.4);
      tl.to(cin, { y: -10, duration: 0.15, yoyo: true, repeat: 1, ease: 'power2.out' }, back + nd * 0.04 + 0.1);

      // ...until it's fixed
      const rp = cue.repaired, let3 = $('#let3');
      tl.fromTo(let3, { x: 341, y: 139, opacity: 1 }, { x: 445, y: 422, scale: 1.6, opacity: 0, duration: 0.45, ease: 'power2.in', immediateRender: false }, rp - 0.2);
      tl.from($('#fix'), { scale: 0.5, opacity: 0, transformOrigin: '50% 50%', duration: 0.4, ease: 'back.out(2)' }, rp + 0.2);
      A.type(tl, $('#fix .c text'), rp + 0.3, { cps: 60 });
      sfx('ding', at('fixed', rp, 26.08), 0.55);
      tl.to($('#err'), { opacity: 0.7, duration: 0.4 }, rp + 0.4);

      // idle motion
      A.bob(tl, cour, un + 1.5, back - un - 1.6, 2);
      A.bob(tl, $('#span'), 2, 18, 2);
      tl.fromTo($('#unit rect'), { attr: { 'stroke-opacity': 1 } }, { attr: { 'stroke-opacity': 0.6 }, immediateRender: false, duration: 1, yoyo: true, repeat: 7, ease: 'sine.inOut' }, 7);
    },
  };
})(window);
