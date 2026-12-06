/* F41 · Types, as a filter (the last frame: ends on the title card) */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, arr, term, pieces } = D, { HERO, BAD } = G.NBF;
  // idle loops: an odd number of repeats, so a yoyo ends where it started
  const odd = (len, p) => { const n = Math.max(1, Math.floor(len / p)); return (n % 2 ? n : n - 1) * p + 0.01; };

  G.SCENES.F41 = {
    title: 'Types, as a filter',
    defaults: { duration: 22.32, cues: { types: 12.4, filter: 17.8, title: 20.592 } },
    svg: () =>
      // the Ledger's red column, lifted off on its own
      `<g id="red"><g id="rbox">${box(560, 30, 400, 160, 'r', { fo: 0.06 })}</g>${t(580, 62, 'what went wrong', { s: 16, c: 'r', w: 800 })}` +
        BAD.map((s, i) => `<g class="li">${t(580, 95 + i * 30, '− ' + s.replace('\n', ' '), { s: 13.5 })}</g>`).join('') + '</g>' +
      `<g id="pc">${pieces(40, 30, { k: 0.72 })}</g>` +
      `<g id="bar"><rect x="40" y="250" width="920" height="16" rx="8" fill="#6aa9ff" fill-opacity=".35" stroke="#6aa9ff" stroke-width="2"/></g>` +
      `<g id="tlab">${t(48, 292, 'types', { s: 16, c: 'b', w: 800 })}</g>` +
      `<g id="xx">${term(200, 225, 'xx', { s: 30, a: 'middle', wires: false, ink: 'r' })}</g>${D.arrG('axx', 185, 192, 150, 150, 'r')}` +
      `<g id="om">${term(330, 225, 'Ω', { s: 30, a: 'middle', ink: 'r' })}</g>${D.arrG('aom', 345, 192, 380, 150, 'r')}` +
      `<g id="hero">${term(720, 330, HERO, { s: 24, a: 'middle', wires: false, ink: 'g' })}</g>${D.arrG('ah', 720, 270, 720, 300, 'g')}` +
      `<g id="pt">${t(720, 365, 'passes through', { a: 'middle', s: 14, c: 'g' })}</g>` +
      `<g id="ttl">${t(500, 460, 'Nothing But Functions', { a: 'middle', s: 44, w: 800 })}</g>` +
      `<g id="sub">${t(500, 505, 'Next in the book: the simply typed lambda calculus', { a: 'middle', s: 17, c: 'd' })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 22.32;
      // mo[0]: the red column lifts off the Ledger and hovers
      tl.from($('#red'), { y: 150, opacity: 0, duration: 1.4, ease: 'power2.out' }, 0.2);
      sfx('whoosh', 0.2, 0.35);
      const pm = at('permissive.', 3, 4.32);
      tl.to($('#rbox rect'), { attr: { 'fill-opacity': 0.2 }, duration: 0.4, yoyo: true, repeat: 1 }, pm);
      // each problem flares as it is named
      const li = $$('#red .li text');
      [at('eat', 5, 6.32), at('run', 7, 8.52), at('fixed', 9.6, 11.12)].forEach((s, i) => {
        tl.fromTo(li[i], { attr: { fill: '#ebe7e0' } }, { attr: { fill: '#ff6b6b' }, duration: 0.25, yoyo: true, repeat: 1, repeatDelay: 0.5 }, s - 0.2);
        tl.to(li[i], { x: 6, duration: 0.25, yoyo: true, repeat: 1, ease: 'power1.out' }, s - 0.2);
        sfx('tick', s - 0.2, 0.3);
      });
      A.bob(tl, $('#red'), 1.8, odd(10.4, 1.4), 3);

      // mo[1]: the three pieces, and a thin layer of types slides under them
      const ty = cue.types;
      A.fadeUp(tl, $('#pc'), ty, { y: -12 });
      sfx('flip', ty, 0.35);
      const tw = at('types:', ty, 13.96);
      tl.from($('#bar'), { scaleX: 0, svgOrigin: '40 258', duration: 0.7, ease: 'power2.out' }, tw - 0.3);
      sfx('whoosh', tw - 0.3, 0.35);
      A.fadeIn(tl, $('#tlab'), tw + 0.2, 0.4);
      tl.to($('#bar rect'), { attr: { 'fill-opacity': 0.6 }, duration: 0.5, yoyo: true, repeat: 1 }, at('restrictions', tw, 15.36));

      // mo[2]: the good drops through; the bad bounces off
      const f = cue.filter;
      tl.from($('#hero'), { opacity: 0, duration: 0.25 }, f);
      tl.from($('#hero'), { y: -105, duration: 0.85, ease: 'power2.in' }, f);
      tl.to($('#bar rect'), { attr: { 'fill-opacity': 0.12 }, duration: 0.15, yoyo: true, repeat: 1 }, f + 0.45);
      A.arrow(tl, $('#ah'), f + 0.9, 0.3);
      A.fadeUp(tl, $('#pt'), f + 1.0, { y: 6 });
      sfx('chime', f + 0.85, 0.4);
      const rb = at('rule', f, 18.88) - 0.2;
      tl.from($$('#xx, #om'), { opacity: 0, duration: 0.2, stagger: 0.15 }, rb);
      tl.from($$('#xx, #om'), { y: -80, duration: 0.8, ease: 'bounce.out', stagger: 0.15 }, rb);
      tl.to($('#bar rect'), { attr: { stroke: '#ff6b6b' }, duration: 0.15, yoyo: true, repeat: 1 }, rb + 0.35);
      sfx('zap', rb + 0.35, 0.3);
      A.arrow(tl, $('#axx'), rb + 0.7, 0.3);
      A.arrow(tl, $('#aom'), rb + 0.85, 0.3);

      // mo[3]: the title card, then a calm hold
      const ti = cue.title;
      A.fadeUp(tl, $('#ttl'), ti, { y: 16, d: 0.9 });
      sfx('chime', ti + 0.1, 0.4);
      A.fadeUp(tl, $('#sub'), at('book', ti, 21.16), { y: 8, d: 0.8 });
      A.pulse(tl, $('#bar rect'), f + 2, odd(dur - f - 2, 0.8), { to: 0.6 });
      tl.to({}, { duration: 0.01 }, dur + 1.45);
    },
  };
})(window);
