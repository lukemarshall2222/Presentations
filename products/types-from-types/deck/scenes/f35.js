/* F35 · Types from types */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.TFT, { t, box, grid, tower, pill } = D;
  // grid cells and tower floors get step hooks so each can be animated on its own
  const CELL = { tt: 10, ty: 11, yy: 12, yt: 13 }, FL = { 1: 21, 2: 22, 3: 23, 4: 24 };
  const PH = ['constructors need kinds, kinds need a box', ' · the system derives its own types', ' · a type equals what it computes to'];
  // the seven rule pills, laid out as O.rrow(650, 40, RULES, 13, 8), but one group per pill
  const pills = () => {
    const s = 13, gap = 8, W = O.RULES.map(([n]) => pill.width(n, s)), tot = W.reduce((a, b) => a + b, 0) + gap * (W.length - 1);
    let px = 650 - tot / 2;
    return O.RULES.map(([n, c], i) => { const el = `<g class="rp" data-i="${i}">${pill(px, 40, n, c, { s, h: 30 })}</g>`; px += W[i] + gap; return el; }).join('');
  };

  G.SCENES.F35 = {
    title: 'Types from types',
    defaults: { duration: 32.96, cues: { recap: 4.48, last: 21.68, title: 30.832 } },
    svg: () =>
      `<g id="tw">${tower(40, 40, { w: 260, fh: 52, f: FL })}</g>` +
      `<g id="pills">${pills()}</g>` +
      `<g id="grid">${grid(470, 110, { lit: ['tt', 'yy', 'ty'], faint: ['yt'], cw: 150, ch: 56, f: CELL })}</g>` +
      `<text id="recap" x="500" y="300" font-size="14" fill="#ebe7e0" font-weight="500" text-anchor="middle">` +
        PH.map((p, i) => `<tspan id="ph${i}" fill="#ebe7e0" fill-opacity="0">${D.e(p)}</tspan>`).join('') + '</text>' +
      `<g id="dk">${box(550, 174, 150, 56, 'q', { fo: 0.12, dash: 1 })}</g>` +
      `<g id="dkl">${t(625, 250, 'types on terms', { a: 'middle', s: 13, c: 'q' })}</g>` +
      `<g id="ti">${t(500, 420, 'Types From Types', { a: 'middle', s: 46, w: 800 })}</g>` +
      `<g id="st">${t(500, 462, 'type constructors, kinds, and a type system that checks its own types', { a: 'middle', s: 18, c: 'd' })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 32.96;
      const cell = k => $(`#grid .sf[data-f="${CELL[k]}"]`), cR = k => cell(k).querySelector('rect');
      const fl = n => $(`#tw .sf[data-f="${FL[n]}"]`), fR = n => fl(n).querySelector('rect');
      const rp = $$('#pills .rp'), ph = i => $(`#ph${i}`);
      const flash = (el, tm, to = 0.4) => tl.to(el, { attr: { 'fill-opacity': to }, duration: 0.3, yoyo: true, repeat: 1 }, tm);

      // everything returns: the tower stacks from the ground up, the seven rules, the grid
      [1, 2, 3, 4].forEach((n, i) => tl.from(fl(n), { y: 14, opacity: 0, duration: 0.4, ease: 'power2.out' }, 0.1 + i * 0.14));
      sfx('flip', 0.1, 0.3);
      tl.from(rp, { y: -12, opacity: 0, duration: 0.35, stagger: 0.07, ease: 'back.out(2)' }, 0.3);
      tl.from($$('#grid > text'), { opacity: 0, duration: 0.4, stagger: 0.05 }, 0.45);
      tl.from([cell('tt'), cell('ty'), cell('yt')], { opacity: 0, y: 8, duration: 0.45, stagger: 0.1, ease: 'power2.out' }, 0.5);
      // "Let types take types as inputs": types-on-types lights; "type constructors": floor 2
      const tk = at('take', 0, 0.72);
      tl.from(cell('yy'), { opacity: 0, y: -10, duration: 0.45, ease: 'back.out(2)' }, tk);
      sfx('pop', tk, 0.35);
      flash(cR('yy'), tk + 0.5);
      flash(fR(2), at('constructors.', tk, 3.44) - 0.3);

      // recap: kinds need a box; the system derives its types with rules on two floors; a type equals what it computes to
      const c1 = cue.recap;
      tl.to(ph(0), { attr: { 'fill-opacity': 1 }, duration: 0.5 }, c1);
      sfx('tick', c1, 0.3);
      flash(fR(3), at('kinds,', c1, 4.96) - 0.1);
      const bx = at('box.', c1, 6.88);
      flash(fR(4), bx - 0.1);
      tl.to(fl(4), { y: -5, duration: 0.2, yoyo: true, repeat: 1, ease: 'power1.out' }, bx - 0.1);
      sfx('pop', bx - 0.1, 0.3);
      const sy = at('system', bx, 10.72);
      tl.to(ph(1), { attr: { 'fill-opacity': 1 }, duration: 0.5 }, sy);
      sfx('tick', sy, 0.3);
      const ru = at('rules', sy, 12.68), tf = at('two', ru, 13.6);
      tl.to(rp, { y: -6, duration: 0.18, yoyo: true, repeat: 1, stagger: 0.07, ease: 'power1.out' }, ru - 0.1);
      sfx('patter', ru, 0.3);
      flash(fR(2), tf - 0.1);
      flash(fR(3), tf + 0.1);
      const ru2 = at('rule', at('one', tf, 17.2), 17.68), conv = rp[6];
      tl.to(ph(2), { attr: { 'fill-opacity': 1 }, duration: 0.5 }, ru2 - 0.3);
      tl.to(conv, { y: -8, duration: 0.25, yoyo: true, repeat: 1, ease: 'power2.out' }, ru2);
      flash(conv.querySelector('rect'), ru2, 0.5);
      sfx('chime', ru2, 0.35);
      tl.to(ph(2), { attr: { fill: '#3fd1c0' }, duration: 0.3, yoyo: true, repeat: 1 }, at('same.', ru2, 20.92) - 0.2);

      // terms on terms, terms on types, types on types; one combination is left
      const c2 = cue.last;
      [[c2, 'tt'], [at('terms', c2 + 1, 23.2), 'ty'], [at('types', c2 + 2.5, 24.6), 'yy']].forEach(([tm, k]) => {
        flash(cR(k), tm, 0.45);
        tl.to(cell(k), { y: -4, duration: 0.2, yoyo: true, repeat: 1, ease: 'power1.out' }, tm);
        sfx('tick', tm, 0.3);
      });
      const one = at('One', c2, 26.16);
      tl.from($('#dk'), { opacity: 0, duration: 0.7, ease: 'power1.out' }, one - 0.1);
      sfx('shimmer', one, 0.4);
      A.fadeUp(tl, $('#dkl'), at('type', one, 28.36) - 0.2, { y: 6 });
      A.pulse(tl, $('#dk rect'), one + 0.7, 3.2, { to: 0.4 });

      // the title card, then a calm hold on it
      const c3 = cue.title;
      tl.to($$('#tw, #pills, #grid, #recap, #dkl'), { opacity: 0.45, duration: 0.7 }, c3 - 0.1);
      A.fadeUp(tl, $('#ti'), c3, { y: 18, d: 0.8 });
      A.fadeUp(tl, $('#st'), at('type', c3, 31.36) + 0.3, { d: 0.8 });
      sfx('chime', c3, 0.45);
      A.pulse(tl, $('#dk rect'), c3 + 0.4, 3.2, { to: 0.35 });

      // idle motion
      A.bob(tl, $('#grid'), 1.6, 19.6, 1.5);
      A.bob(tl, $('#tw'), 7.6, 13.6, 2);
      tl.to($('#ti'), { y: -3, duration: 1.45, ease: 'sine.inOut' }, dur);
      tl.to({}, { duration: 0.01 }, dur + 1.44);
    },
  };
})(window);
