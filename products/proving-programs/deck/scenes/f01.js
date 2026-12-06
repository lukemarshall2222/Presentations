/* F01 · Is this correct? (cold open) */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, line } = D;
  const SUM_TO = ['fn sum_to(n: u32) -> u32 {', '    let mut s = 0;', '    let mut i = 0;', '    while i < n { i += 1; s += i; }', '    s', '}'];
  const FS = 17, LH = FS * 1.45, CX = 60, CY = 112;
  const VALS = [0, 1, 3, 6, 10, 15];
  const NLY = 420, NLX = 60, NLW = 880;
  const dotX = i => 110 + i * 150;          // zoomed-in: inputs 0..5 spread across the line
  const farX = i => NLX + 1.2 + i * 0.9;    // zoomed-out: all six squeezed into the first pixel

  G.SCENES.F01 = {
    title: 'Is this correct?',
    defaults: { duration: 19, cues: { type: 2, ask: 4.8, tests: 5.9, pull: 9.7, six: 14.2, rest: 16 } },
    svg: () => {
      const w = 35 * FS * 0.6 + 32;
      let s = `<g id="near"><rect id="card" x="${CX}" y="${CY}" width="${w}" height="${SUM_TO.length * LH + 22}" rx="10" fill="#1b1f27" stroke="#343a46" stroke-width="1.5"/>` +
        SUM_TO.map((l, i) => `<g class="cl">${t(CX + 16, CY + 11 + FS + i * LH, l, { s: FS, m: 1, c: 'b' })}</g>`).join('') +
        `<g id="ask">${t(CX, 76, 'Is this correct?', { s: 34, w: 800 })}</g>` +
        VALS.map((v, i) => `<g class="tr"><g class="tx">${t(600, 142 + i * 30, `sum_to(${i}) = ${v}`, { m: 1, s: 16 })}</g>` +
          `<g class="ck">${t(830, 142 + i * 30, '✓', { s: 18, c: 'g', w: 800, a: 'middle' })}</g></g>`).join('') + '</g>';
      // number line: near ticks (0..5) and far ticks (the whole u32 range)
      s += `<g id="axis">${line(NLX, NLY, NLX + NLW, NLY, 'd')}</g>`;
      s += `<g id="nearTicks">` + VALS.map((v, i) => line(dotX(i), NLY - 6, dotX(i), NLY + 6, 'k', { sw: 1.5 }) + t(dotX(i), NLY + 30, String(i), { a: 'middle', s: 14, c: 'd' })).join('') + '</g>';
      let far = '';
      for (let i = 0; i <= 24; i++) far += line(NLX + NLW * i / 24, NLY - 5, NLX + NLW * i / 24, NLY + 5, 'k', { sw: 1.5 });
      s += `<g id="farTicks">${far}${t(NLX, NLY + 30, '0', { s: 14, c: 'd' })}</g>`;
      s += `<g id="endLbl">${t(NLX + NLW, NLY + 30, '5', { a: 'end', s: 14, c: 'd', m: 1 })}</g>`;
      // untested inputs: faint grey specks along the line
      let ghosts = '';
      for (let i = 0; i < 69; i++) ghosts += `<circle class="gh" cx="${(NLX + 30 + i * 12.4).toFixed(1)}" cy="${NLY}" r="2.4" fill="#8b919c" opacity=".5"/>`;
      s += `<g id="ghosts">${ghosts}</g>`;
      s += VALS.map((v, i) => `<circle class="dot" cx="${dotX(i)}" cy="${NLY}" r="9" fill="#5fd99a"/>`).join('');
      s += `<g id="cap">${t(500, 500, '6 tested · 4,294,967,296 possible inputs', { a: 'middle', s: 22, w: 700 })}</g>`;
      s += `<g id="arrowSix">${t(NLX + 4, NLY - 22, '↓ the six tests', { s: 13, c: 'g', w: 700 })}</g>`;
      return s;
    },

    build(tl, { $, $$, cue, at, sfx }) {
      const lines = $$('.cl text');
      // the function types itself
      A.fadeIn(tl, $('#card'), 0.1, 0.4);
      let tt = Math.min(0.4, cue.type - 1.4);
      lines.forEach(x => { tt += A.type(tl, x, tt, { cps: 30 }) + 0.12; });
      sfx('type', 0.4, 0.5);
      sfx('type', 1.6, 0.4);

      // the question
      tl.from($('#ask'), { y: -24, opacity: 0, duration: 0.6, ease: 'back.out(2)' }, cue.ask);
      tl.to($('#ask'), { rotation: -2, transformOrigin: '0% 100%', duration: 0.12, yoyo: true, repeat: 3 }, cue.ask + 0.6);

      // six tests, six green ticks
      const rows = $$('.tr'), cks = $$('.ck');
      const span = Math.max(1.6, at('passes.', cue.tests, cue.tests + 2.7) - cue.tests);
      rows.forEach((r, i) => {
        const w = cue.tests + i * span / 6;
        tl.from(r.querySelector('.tx'), { x: 30, opacity: 0, duration: 0.35, ease: 'power2.out' }, w);
        tl.from(cks[i], { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.35, ease: 'back.out(3)' }, w + 0.18);
        sfx('pop', w + 0.18, 0.35 + i * 0.05);
      });

      // a number line: the six tests are now six dots, spread over inputs 0..5
      const p = cue.pull, dots = $$('.dot');
      A.fadeIn(tl, [$('#axis'), $('#nearTicks'), $('#endLbl')], p - 0.2, 0.5);
      tl.set($('#farTicks'), { opacity: 0 }, 0);
      cks.forEach((c, i) => {
        const r = c.getBBox();
        tl.to(c, { x: dotX(i) - (r.x + r.width / 2), y: NLY - (r.y + r.height / 2), duration: 0.8, ease: 'power2.inOut' }, p + i * 0.06);
        tl.to(c, { opacity: 0, duration: 0.15 }, p + 0.75 + i * 0.06);
      });
      tl.from(dots, { scale: 0, transformOrigin: '50% 50%', duration: 0.3, stagger: 0.06, ease: 'back.out(3)' }, p + 0.75);
      sfx('whoosh', p, 0.6);
      tl.to($('#near'), { opacity: 0.28, duration: 0.6 }, p + 0.4);

      // the camera pulls back: the six dots collapse into the first pixel of 2^32
      const z = at('FOUR', p, p + 2.1) - 0.2, zd = 2.4;
      dots.forEach((d, i) => tl.to(d, { attr: { cx: farX(i), r: 3 }, duration: zd, ease: 'power3.inOut' }, z));
      tl.to($('#nearTicks'), { opacity: 0, duration: 0.5 }, z);
      tl.to($('#farTicks'), { opacity: 1, duration: 0.8 }, z + 0.4);
      const endTxt = $('#endLbl text'), st = { p: 0 };
      tl.to(st, { p: 1, duration: zd, ease: 'power3.inOut', onUpdate: () => {
        endTxt.textContent = Math.round(5 * Math.pow(4294967295 / 5, st.p)).toLocaleString('en-US');
      } }, z);
      sfx('whoosh', z, 0.8);

      // and we checked six
      A.fadeUp(tl, $('#arrowSix'), cue.six);
      tl.to(dots, { attr: { r: 4.5 }, duration: 0.18, yoyo: true, repeat: 3 }, cue.six + 0.2);
      A.fadeUp(tl, $('#cap'), cue.six + 0.5);

      // every other point: untested specks wash across the line
      const gh = $$('.gh');
      tl.from(gh, { opacity: 0, scale: 0, transformOrigin: '50% 50%', duration: 0.25, stagger: 0.025, ease: 'back.out(2)' }, cue.rest + 0.2);
      sfx('patter', cue.rest + 0.2, 0.45);
      tl.to(gh, { opacity: 0.2, duration: 0.8, stagger: { each: 0.01, from: 'end' } }, at('nobody', cue.rest, cue.rest + 2.2));
    },
  };
})(window);
