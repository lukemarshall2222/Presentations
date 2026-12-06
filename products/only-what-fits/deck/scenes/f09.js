/* F09 · Typing by common sense */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, term, line, shape, badge, arr, stamp } = D;
  // the plug, in three parts (same geometry as D.plug(120, 250, { fn: 'σ → τ', inT: 'σ', argT: 'σ', fit: true, out: 'τ', s: 22 }))
  const PX = 120, PY = 250, PS = 22, PR = PS * 0.62, FW = badge.w('σ → τ', PS);
  const plugBody = () =>
    `<rect x="${PX}" y="${PY - PS * 0.85}" width="${FW + PR}" height="${PS * 1.7}" rx="8" fill="#b39dff" fill-opacity=".12" stroke="#b39dff" stroke-width="1.8"/>` +
    `<circle cx="${PX}" cy="${PY}" r="${PR + 4}" fill="#16181d"/>` + shape(PX, PY, 'σ', PR, { dash: 1, fo: 0.05 }) +
    term(PX + PR + FW / 2 + 2, PY + PS * 0.36, 'σ → τ', { s: PS, a: 'middle', type: true, wires: false });
  const plugArg = () => shape(PX, PY, 'σ', PR, { fo: 0.55 });
  const OX = PX + FW + PR;
  const RED = '#ff6b6b';

  G.SCENES.F09 = {
    title: 'Typing by common sense',
    defaults: { duration: 36.72, cues: { appl: 7.44, abst: 17.76, selfapp: 26.96, typable: 33.6 } },
    svg: () =>
      `<g id="ms">${term(500, 62, 'M : σ', { s: 34, a: 'middle', wires: false })}</g>` +
      `<g id="msc">${t(500, 96, '"M has type σ" · each variable has exactly one type', { a: 'middle', s: 15, c: 'd' })}</g>` +
      // application
      `<g id="ah">${t(60, 150, 'application', { s: 17, c: 'a', w: 800 })}</g>` +
      `<g id="ar">${term(60, 185, 'M : σ → τ  and  N : σ  give  MN : τ', { s: 17, wires: false, plain: [[9, 18], [21, 32]], mark: { 18: 'd', 32: 'd' } })}</g>` +
      `<g id="pb">${plugBody()}</g><g id="pa">${plugArg()}</g>` +
      `<g id="po">${arr(OX + 10, PY, OX + 46, PY, 't')}</g><g id="pt">${badge(OX + 56, PY, 'τ', { s: PS, a: 'start', fo: 0.22 })}</g>` +
      `<g id="ac">${t(60, 305, 'M must be a function; N must fit its input', { s: 14, c: 'd' })}</g>` +
      // abstraction
      `<g id="bh">${t(560, 150, 'abstraction', { s: 17, c: 'b', w: 800 })}</g>` +
      `<g id="br">${term(560, 185, 'x : σ  and  M : τ  give  λx. M : σ → τ', { s: 17, wires: false, plain: [[5, 14], [17, 27]], mark: { 14: 'd', 25: 'b' } })}</g>` +
      `<g id="id">${term(560, 250, 'λx. x : σ → σ', { s: 26, wires: false })}</g>` +
      `<g id="idc">${t(560, 290, 'the identity', { s: 14, c: 'd' })}</g>` +
      // self-application
      `<g id="sep">${line(40, 340, 960, 340, 'k')}</g>` +
      `<g id="xx">${term(160, 410, 'xx', { s: 44, a: 'middle', wires: false, ink: 'r' })}</g>` +
      `<g id="wn">${t(240, 400, 'would need', { s: 16, c: 'd' })}</g>` +
      `<g id="eq">${term(340, 400, 'σ → τ ≡ σ', { s: 24, type: true, tyc: 'r' })}</g>` +
      `<path id="crack" d="M421 372 l-6 8 l8 6 l-7 7 l8 6 l-6 8" fill="none" stroke="${RED}" stroke-width="3" stroke-linejoin="round"/>` +
      `<g id="st">${stamp(760, 400, 'untypable', 'r', { s: 20 })}</g>` +
      `<g id="ty">${t(500, 500, 'typable: M : σ for some type σ', { a: 'middle', s: 18, c: 'g', w: 700 })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 36.72;
      // M : σ, and how to read it
      A.typeTerm(tl, $('#ms'), 0.3, { per: 0.12 });
      sfx('type', 0.3, 0.3);
      const rd = at('"m', 1.5, 2.4);
      A.type(tl, $('#msc text'), rd - 0.1, { d: at('type.', rd, 6.4) - rd + 0.2 });
      A.bob(tl, $('#ms'), 2.5, 4.4, 2);

      // application: the plug test
      const ap = cue.appl;
      A.fadeUp(tl, $('#ah'), ap, { y: 6 });
      A.typeTerm(tl, $('#ar'), at('application', ap, 9.36), { per: 0.035 });
      const fn = at('function', ap, 12.72);
      A.pop(tl, $('#pb'), fn - 0.2, { from: 0.6 });
      sfx('pop', fn - 0.1, 0.35);
      const nn = at('n', fn, 13.68);
      tl.fromTo($('#pa'), { x: -80, opacity: 0 }, { x: -80, opacity: 1, duration: 0.3 }, nn - 0.3);
      // N's shape seats into M's socket
      const fits = at('fits', nn, 14);
      tl.to($('#pa'), { x: 0, duration: 0.45, ease: 'back.in(1.4)' }, fits);
      tl.to($('#pb rect'), { attr: { 'fill-opacity': 0.3 }, duration: 0.15, yoyo: true, repeat: 1 }, fits + 0.45);
      sfx('tick', fits + 0.45, 0.5);
      A.fadeUp(tl, $('#ac'), fits + 0.6, { y: 6 });
      // τ pops out
      const out = at('result', fits, 15.68);
      A.draw(tl, $('#po line'), out, { d: 0.35 });
      tl.from($('#po polygon'), { opacity: 0, duration: 0.15 }, out + 0.3);
      tl.from($('#pt'), { x: -30, scale: 0.3, opacity: 0, svgOrigin: `${OX + 56} ${PY}`, duration: 0.45, ease: 'back.out(2.5)' }, out + 0.35);
      sfx('pop', out + 0.4, 0.45);
      A.bob(tl, $$('#pb, #pa, #po, #pt'), out + 1.2, 9.5, 2);

      // abstraction
      const ab = cue.abst;
      A.fadeUp(tl, $('#bh'), ab, { y: 6 });
      A.typeTerm(tl, $('#br'), at('lambda', ab, 18.96) - 0.2, { per: 0.035 });
      const ma = at('maps', ab, 20.4);
      tl.to($$('#br .gl').filter(g => +g.dataset.i >= 29), { attr: { fill: '#ffffff' }, duration: 0.3, yoyo: true, repeat: 1 }, ma + 0.4);
      const idn = at('identity', ab, 23.04);
      A.typeTerm(tl, $('#id'), idn, { per: 0.05 });
      A.fadeUp(tl, $('#idc'), idn + 0.4, { y: 6 });
      sfx('type', idn, 0.3);
      tl.to($$('#id .gl').filter(g => +g.dataset.i >= 8), { scale: 1.25, transformOrigin: '50% 60%', duration: 0.3, stagger: 0.1, yoyo: true, repeat: 1 }, at('sigma', idn, 25.44));

      // xx: the badge cracks again
      const sa = cue.selfapp;
      A.draw(tl, $('#sep line'), sa, { d: 0.6 });
      const xs = at('x', sa, 27.44);
      tl.from($$('#xx .gl'), { scale: 0.3, opacity: 0, transformOrigin: '50% 70%', duration: 0.4, stagger: 0.15, ease: 'back.out(2)' }, xs);
      tl.to($$('#xx .gl[data-i="1"]'), { x: -10, duration: 0.15, yoyo: true, repeat: 3 }, at('itself?', xs, 28.16));
      sfx('pop', xs, 0.35);
      const wn = at('would', xs, 29.2);
      A.fadeIn(tl, $('#wn'), wn - 0.1, 0.3);
      const eqT = at('sigma-to-tau', wn, 29.68);
      A.typeTerm(tl, $('#eq'), eqT, { per: 0.08 });
      tl.to($$('#eq .gl[data-i="6"]'), { scale: 1.5, transformOrigin: '50% 60%', duration: 0.3, yoyo: true, repeat: 1 }, at('equal', eqT, 30.96));
      // it starts lilac (a hopeful type), then cracks red
      const no = at('no', eqT, 32.16);
      tl.from($$('#eq .gl'), { attr: { fill: '#b39dff' }, duration: 0.3 }, no + 0.1);
      A.draw(tl, $('#crack'), no - 0.15, { d: 0.3, ease: 'power3.in' });
      A.shake(tl, $('#eq'), no + 0.15, 4);
      sfx('snip', no, 0.4);
      tl.from($('#st'), { scale: 2.2, opacity: 0, svgOrigin: '760 400', duration: 0.35, ease: 'power4.in' }, no + 0.2);
      sfx('stamp', no + 0.5, 0.55);

      // typable
      const tp = cue.typable;
      A.fadeUp(tl, $('#ty'), tp, { y: 8 });
      sfx('chime', tp + 0.1, 0.35);
      tl.to($('#ty text'), { attr: { 'font-size': 19.5 }, duration: 0.4, yoyo: true, repeat: 1, ease: 'sine.inOut' }, at('typable.', tp, 35.92));
      tl.to({}, { duration: 0.01 }, dur + 1.2);
    },
  };
})(window);
