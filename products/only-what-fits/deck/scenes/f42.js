/* F42 · One arrow, three rules */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, term, trio, sieve, line, check, pill } = D;

  // the Trouble Card (same layout as the kit's trouble())
  const TR = ['self-application is allowed', 'computations can run forever', 'every term has a fixed point'];
  const tcard = (id, x, y, o = {}) => {
    const w = 340, lh = 30, h0 = 52 + TR.length * lh, h = h0 + (o.weak ? 40 : 0), st = new Set(o.struck || []);
    let s = `<rect class="tc-bg" x="0" y="0" width="${w}" height="${h}" rx="10" fill="#ff6b6b" fill-opacity=".07" stroke="#ff6b6b" stroke-width="2"/>` +
      t(16, 28, 'the trouble', { s: 15, c: 'r', w: 800 });
    TR.forEach((tx, i) => {
      const yy = 58 + i * lh, on = st.has(i) || o.anim === i;
      s += `<g class="tc-l" data-i="${i}">${t(16, yy, '− ' + tx, { s: 14, c: on ? 'd' : 'i' })}` +
        (on ? `<g class="tc-st">${line(14, yy - 5, 22 + tx.length * 6.75, yy - 5, 'g', { sw: 2.5 })}</g><g class="tc-ck">${check(w - 22, yy + 1, 'g', 18)}</g>` : '') + '</g>';
    });
    if (o.weak) s += `<g class="tc-weak">${pill(16, h0 - 8, 'too weak: can\'t compute most functions', 'r', { s: o.ws || 12, h: 26 })}</g>`;
    return `<g id="${id}"><g transform="translate(${x} ${y})${o.k ? ` scale(${o.k})` : ''}">${s}</g></g>`;
  };

  // little terms dropping onto the sieve: three fit and pass through, xx bounces off
  const DROPS = [200, 330, 460];
  const PH = ['a variable is what the context says', ' · an application must fit', ' · an abstraction moves a declaration into the λ'];

  G.SCENES.F42 = {
    title: 'One arrow, three rules',
    defaults: { duration: 25.6, cues: { rules: 2.72, beyond: 17.6, title: 23.2 } },
    svg: () =>
      `<g id="trio">${trio(40, 20, { typed: true, rules: true, k: 0.8, f: [1, 2, 3] })}</g>` +
      tcard('tc', 620, 20, { struck: [0, 1, 2], weak: 1, k: 0.9, ws: 12.5 }) +
      `<g id="sv">${sieve(60, 210, 880, { lx: 940, la: 'end' })}</g>` +
      DROPS.map((x, i) => `<circle class="drop" data-i="${i}" cx="${x}" cy="186" r="6" fill="#b39dff" opacity="0"/>`).join('') +
      `<text id="bad" x="590" y="192" font-size="16" fill="#ff6b6b" font-weight="700" text-anchor="middle" class="mono" opacity="0">xx</text>` +
      `<text id="rl" x="500" y="300" font-size="15" fill="#ebe7e0" font-weight="500" text-anchor="middle">${PH.map((p, i) => `<tspan id="ph${i}" fill-opacity="1">${D.e(p)}</tspan>`).join('')}</text>` +
      `<g id="th">${t(500, 327, 'everything that passes computes to an answer · a type with a term is a theorem, the term its proof', { a: 'middle', s: 14, c: 'l' })}</g>` +
      `<g id="rich" opacity="0.5"><g id="r1">${term(300, 375, '∀α. α → α', { s: 26, a: 'middle', type: true })}${t(300, 405, 'types with parameters', { a: 'middle', s: 14, c: 't' })}</g>` +
        `<g id="r2">${term(700, 375, 'Vec n', { s: 26, a: 'middle', type: true })}${t(700, 405, 'types that mention terms', { a: 'middle', s: 14, c: 't' })}</g></g>` +
      `<g id="ti">${t(500, 478, 'Only What Fits', { a: 'middle', s: 44, w: 800 })}</g>` +
      `<g id="st">${t(500, 518, 'one arrow, three rules, and computations that always finish', { a: 'middle', s: 17, c: 'd' })}</g>`,

    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = n ? n.duration : 25.6;
      // everything returns: the three cards with their rules, the sieve, the struck Trouble Card
      const cards = $$('#trio .sf'), boxes = cards.map(c => c.querySelector('rect'));
      tl.from(cards, { opacity: 0, y: 14, duration: 0.5, stagger: 0.25, ease: 'power2.out' }, 0.2);
      sfx('flip', 0.2, 0.3);
      tl.from($('#tc'), { x: 300, opacity: 0, duration: 0.8, ease: 'power3.out' }, 0.7);
      sfx('whoosh', 0.7, 0.25);
      tl.from($('#sv rect'), { scaleX: 0, svgOrigin: '500 218', duration: 0.8, ease: 'power2.out' }, 1.1);
      tl.from($$('#sv circle, #sv text'), { opacity: 0, duration: 0.4, stagger: 0.015 }, 1.5);

      // the three rules in one line, each lighting its card as it is said
      const c1 = cue.rules;
      const ph = [c1, at('application', c1, 5.92) - 0.3, at('abstraction', c1, 7.52) - 0.2];
      ph.forEach((tp, i) => {
        tl.from($(`#ph${i}`), { attr: { 'fill-opacity': 0 }, duration: 0.4 }, tp);
        tl.to(boxes[i], { attr: { 'fill-opacity': 0.35, 'stroke-width': 3.5 }, duration: 0.35, yoyo: true, repeat: 1 }, tp);
        sfx('tick', tp, 0.3);
      });

      // everything that passes: three terms drop through the sieve and turn green; xx bounces off
      const ps = at('passes', ph[2], 11.8);
      $$('.drop').forEach((d, i) => {
        const t0 = ps - 0.4 + i * 0.25;
        tl.to(d, { opacity: 1, duration: 0.15 }, t0);
        tl.to(d, { attr: { cy: 268 }, duration: 0.7, ease: 'power2.in' }, t0 + 0.15);
        tl.to(d, { attr: { fill: '#5fd99a' }, duration: 0.15 }, t0 + 0.55);
        tl.to(d, { opacity: 0, duration: 0.4 }, t0 + 1.0);
      });
      const b0 = ps + 0.4, bad = $('#bad');
      tl.to(bad, { opacity: 1, duration: 0.15 }, b0);
      tl.to(bad, { attr: { y: 205 }, duration: 0.25, ease: 'power2.in' }, b0 + 0.1);
      tl.to(bad, { attr: { y: 170 }, duration: 0.35, ease: 'power2.out' }, b0 + 0.35);
      tl.to(bad, { opacity: 0, duration: 0.3 }, b0 + 0.6);
      sfx('patter', ps - 0.2, 0.3);
      A.fadeUp(tl, $('#th'), at('answer,', ps, 13.16) - 0.4);
      const thm = at('theorem', ps, 16.08);
      tl.to($$('#th text'), { attr: { fill: '#fff3c4' }, duration: 0.3, yoyo: true, repeat: 1 }, thm);

      // richer types sketch in behind; the one tag left pulses
      const c2 = cue.beyond;
      tl.from($('#r1'), { opacity: 0, y: 10, duration: 0.8 }, at('richer', c2, 19.64) - 0.3);
      tl.from($('#r2'), { opacity: 0, y: 10, duration: 0.8 }, at('richer', c2, 19.64) + 0.3);
      sfx('shimmer', at('richer', c2, 19.64) - 0.3, 0.3);
      const wk = $('#tc .tc-weak rect');
      A.pulse(tl, wk, c2, 3.2, { to: 0.35 });
      tl.to($$('#tc .tc-ck'), { scale: 1.3, transformOrigin: '50% 50%', duration: 0.2, yoyo: true, repeat: 1, stagger: 0.12 }, at('troubles', c2, 21.64));

      // the title card, then a calm hold
      const c3 = cue.title;
      tl.to($$('#trio, #tc, #sv, #rl, #th'), { opacity: 0.55, duration: 0.8 }, c3 - 0.2);
      A.fadeUp(tl, $('#ti'), c3, { y: 18 });
      A.fadeUp(tl, $('#st'), c3 + 0.8);
      sfx('chime', c3, 0.45);
      A.bob(tl, $('#rich'), c2 + 1.2, Math.max(1.4, dur - c2 - 1.4), 3);
      tl.to({}, { duration: 0.01 }, dur + 1.5);
    },
  };
})(window);
