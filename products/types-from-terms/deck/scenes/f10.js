/* F10 · An arrow can't say it */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.TFM, { t, term, shelf, dplug } = D;
  const S = 20, PY = 400;
  // a Dependent Plug without its value; the dashed coral wire is revealed through a mask so its dashes survive the draw-on
  const plug = (k, x, v, out) => {
    let s = dplug(x, PY, { fn: 'zeros', out, vi: 2, s: S });
    const d = /class="dwire" d="([^"]+)"/.exec(s)[1];
    s = s.replace('<path class="dwire"', `<path class="dwire" mask="url(#f10mk${k})"`);
    return `<mask id="f10mk${k}" maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="563"><path id="f10mp${k}" d="${d}" fill="none" stroke="#fff" stroke-width="6"/></mask>` +
      `<g id="pl${k}">${s}</g>` +
      `<g id="d${k}">${t(x, PY + S * 0.36, v, { a: 'middle', s: S, c: 'p', w: 700, m: 1 })}</g>`;
  };

  G.SCENES.F10 = {
    title: 'An arrow can\'t say it',
    defaults: { duration: 24.32, cues: { arrow: 11.72, plug: 20.8 } },
    svg: () =>
      `<g id="ctx">${shelf(720, 24, 250, ['nat : ∗', 'V : nat → ∗'])}</g>` +
      `<g id="z3">${term(60, 90, 'zeros 3 : V 3', { s: 24, wires: false, mark: { 12: 'c' } })}</g>` +
      `<g id="z5">${term(60, 140, 'zeros 5 : V 5', { s: 24, wires: false, mark: { 12: 'c' } })}</g>` +
      `<g id="cap0">${t(60, 180, 'zeros n: a vector of n zeros', { s: 14, c: 'd' })}</g>` +
      `<g id="ar">${term(60, 260, 'zeros : nat → V ?', { s: 26, wires: false, mark: { 16: 'r' } })}</g>` +
      `<g id="cap1">${t(60, 300, 'an arrow\'s output type is fixed: it can\'t mention the input', { s: 15, c: 'r' })}</g>` +
      plug(3, 140, '3', 'V 3') + plug(5, 580, '5', 'V 5') +
      `<g id="cap2">${t(500, 525, 'the output\'s type follows the input\'s value', { a: 'middle', s: 15, c: 'c' })}</g>`,

    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = (n && n.duration) || 24.32;
      const G_ = (id, a, b) => $$(`#${id} .gl`).filter(e => +e.dataset.i >= a && +e.dataset.i <= b);
      const show = (els, tt, per = 0.04) => tl.from(els, { opacity: 0, duration: 0.01, stagger: per }, tt);

      // the context, then zeros
      tl.from($('#ctx'), { x: 24, opacity: 0, duration: 0.5, ease: 'power2.out' }, 0.1);
      A.fadeUp(tl, $('#cap0'), at('which', 2, 3.44) - 0.1, { y: 6, d: 0.45 });
      tl.to($('#cap0 text'), { attr: { fill: D.col('i') }, duration: 0.3, yoyo: true, repeat: 1 }, at('zeros.', 4, 4.64));

      // zeros 3 : V 3, then zeros 5 : V 5; the number in each type glows coral
      const line = (id, t0, ty, v) => {
        show(G_(id, 0, 6), t0);
        show(G_(id, 8, 12), ty, 0.06);
        sfx('type', t0, 0.25);
        tl.to($(`#${id} .gl[data-i="6"]`), { scale: 1.4, transformOrigin: '50% 50%', duration: 0.2, yoyo: true, repeat: 1 }, t0 + 0.6);
        tl.to($(`#${id} .gl[data-i="12"]`), { scale: 1.5, transformOrigin: '50% 50%', duration: 0.22, yoyo: true, repeat: 1 }, v);
        sfx('pop', v, 0.3);
      };
      const z3 = at('Zeros', 5, 5.84), z5 = at('Zeros', z3 + 1, 8.72);
      line('z3', z3, at('type', z3, 7.2), at('three.', z3, 7.84));
      line('z5', z5, at('type', z5, 10.0), at('five.', z5, 10.64));

      // the arrow attempt: zeros : nat → V ?   the ? red, shaking
      const a = cue.arrow;
      show(G_('ar', 0, 6), a);
      sfx('type', a, 0.25);
      const nt = at('nat', a, 13.84), vv = at('V', nt, 14.56), wh = at('what', vv, 15.84);
      show(G_('ar', 8, 12), nt, 0.06);
      show(G_('ar', 14, 14), vv);
      const q = $('#ar .gl[data-i="16"]');
      tl.from(q, { scale: 2.4, opacity: 0, transformOrigin: '50% 50%', duration: 0.35, ease: 'back.out(2)' }, wh - 0.1);
      A.shake(tl, q, wh + 0.3, 5);
      sfx('blip', wh + 0.3, 0.45);
      const an = at('An', wh, 16.56);
      A.fadeUp(tl, $('#cap1'), an, { y: 6, d: 0.45 });
      tl.to($('#ar .gl[data-i="12"]'), { scale: 1.5, transformOrigin: '50% 50%', duration: 0.22, yoyo: true, repeat: 1 }, at('fixed.', an, 18.08));
      const ct = at("can't", an, 18.96);
      A.shake(tl, q, ct, 5);
      sfx('blip', ct, 0.3);
      tl.to($$('#z3 .gl[data-i="12"], #z5 .gl[data-i="12"]'), { scale: 1.4, transformOrigin: '50% 50%', duration: 0.2, yoyo: true, repeat: 1 }, at('input.', ct, 20));

      // two Dependent Plugs: the value drops in, the wire draws, the output reads V 3 / V 5
      const p = cue.plug;
      const plugIn = (k, t0) => {
        const kids = $$(`#pl${k} > *`), badge = kids.slice(6, 9);
        tl.from(kids.slice(0, 6), { y: 14, opacity: 0, duration: 0.4, ease: 'power2.out' }, t0 - 0.25);
        tl.from($(`#d${k}`), { y: -70, opacity: 0, duration: 0.45, ease: 'bounce.out' }, t0);
        sfx('pop', t0 + 0.2, 0.35);
        tl.from($(`#f10mp${k}`), { drawSVG: 0, duration: 0.5, ease: 'power1.inOut' }, t0 + 0.35);
        tl.from(badge, { scale: 0.4, opacity: 0, transformOrigin: '50% 50%', duration: 0.35, ease: 'back.out(2.5)' }, t0 + 0.75);
        const bg = kids[8].querySelector('.gl[data-i="2"]');
        tl.to(bg, { attr: { fill: D.col('c') }, scale: 1.4, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1 }, t0 + 0.85);
      };
      plugIn(3, p + 0.15);
      sfx('zap', p + 0.55, 0.25);
      plugIn(5, at('depends', p, 22.4) - 0.15);
      sfx('zap', at('depends', p, 22.4) + 0.25, 0.25);
      A.fadeUp(tl, $('#cap2'), at('value', p, 23.12) - 0.15, { y: 6, d: 0.4 });

      // idle
      A.bob(tl, $('#ctx'), 0.8, z3 - 1, 2);
      A.pulse(tl, q, ct + 0.4, p - ct - 0.4 + 1.2, { to: 0.5 });
      A.bob(tl, $$('#z3, #z5'), at('five.', z3, 10.64) + 0.6, a - 11.24 + 9, 2);
      A.pulse(tl, $$('#pl3 .dwire, #pl5 .dwire'), at('depends', p, 22.4) + 0.4, dur - at('depends', p, 22.4) - 0.5, { to: 0.45 });
    },
  };
})(window);
