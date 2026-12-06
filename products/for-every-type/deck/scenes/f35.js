/* F35 · For every type */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.FET, { t, box, grid, tcard } = D;
  const TOP = [['(var)', 'd'], ['(appl)', 'a'], ['(abst)', 'b']], LOW = [['(form)', 'f'], ['(appl2)', 'f'], ['(abst2)', 'f']];
  const PH = ['one function serves every type', ' · Π says "for every type"', ' · the guarantees still hold'];
  // grid cell hooks: each cell is wrapped in <g class="sf" data-f=k>
  const CELL = { tt: 10, ty: 11, yy: 12, yt: 13 };

  G.SCENES.F35 = {
    title: 'For every type',
    defaults: { duration: 27.52, cues: { recap: 5, cells: 19, title: 25.36 } },
    svg: () =>
      `<g id="pills">` + TOP.map(([n, c], i) => `<g class="pt" data-i="${i}">${O.rp(80 + i * 110, 40, n, c, 14)}</g>`).join('') +
        LOW.map(([n, c], i) => `<g class="pl" data-i="${i}">${O.rp(80 + i * 110, 85, n, c, 14)}</g>`).join('') + '</g>' +
      `<g id="grid">${grid(470, 50, { lit: ['tt', 'ty'], faint: ['yy', 'yt'], cw: 150, ch: 56, f: CELL })}</g>` +
      `<text id="recap" x="500" y="245" font-size="15" fill="#ebe7e0" font-weight="500" text-anchor="middle">` +
        PH.map((p, i) => `<tspan id="ph${i}" fill="#ebe7e0" fill-opacity="${i ? 0 : 1}">${D.e(p)}</tspan>`).join('') + '</text>' +
      `<g id="cards"><g id="nat">${tcard(430, 318, 'Nat', { s: 18 })}</g><g id="bool">${tcard(570, 318, 'Bool', { s: 18 })}</g>` +
        `<g id="cc">${t(500, 360, 'data from types alone', { a: 'middle', s: 13, c: 't' })}</g></g>` +
      `<g id="dk"><g id="dk0">${box(550, 114, 150, 56, 'f', { fo: 0.1, dash: 1 })}</g><g id="dk1">${box(708, 114, 150, 56, 'f', { fo: 0.1, dash: 1 })}</g>` +
        `<g id="dc0">${t(625, 200, 'types on terms', { a: 'middle', s: 12, c: 'f' })}</g><g id="dc1">${t(783, 200, 'types on types', { a: 'middle', s: 12, c: 'f' })}</g></g>` +
      `<g id="ti">${t(500, 420, 'For Every Type', { a: 'middle', s: 46, w: 800 })}</g>` +
      `<g id="st">${t(500, 462, 'functions that take types as inputs', { a: 'middle', s: 18, c: 'd' })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 27.52;
      const cell = k => $(`#grid .sf[data-f="${CELL[k]}"]`);
      const hdr = $$('#grid > text');
      // everything returns: the first-order rules and the grid with terms-on-terms lit
      tl.from($$('#pills .pt'), { opacity: 0, y: -12, duration: 0.4, stagger: 0.12, ease: 'power2.out' }, 0.1);
      sfx('flip', 0.1, 0.3);
      tl.from(hdr, { opacity: 0, duration: 0.4, stagger: 0.06 }, 0.2);
      A.pop(tl, cell('tt'), 0.35, { from: 0.8, d: 0.45 });
      tl.from([cell('yy'), cell('yt')], { opacity: 0, duration: 0.5 }, 0.6);
      // "take types as inputs": terms-on-types lights teal
      const tk = at('take', 0, 0.88);
      A.pop(tl, cell('ty'), tk, { from: 0.8, d: 0.45 });
      sfx('shimmer', tk, 0.35);
      const ph = i => $(`#ph${i}`);
      tl.from(ph(0), { attr: { 'fill-opacity': 0 }, duration: 0.5 }, at('one', tk, 2.8));

      // recap: Π, the two new rules, and the one that says what a type is
      const c1 = cue.recap;
      tl.to(ph(1), { attr: { 'fill-opacity': 1 }, duration: 0.5 }, c1);
      sfx('tick', c1, 0.3);
      tl.to(ph(1), { attr: { fill: '#3fd1c0' }, duration: 0.3, yoyo: true, repeat: 1 }, at('pi,', c1, 6.2));
      const two = at('Two', c1, 8.48), more = at('more', two, 10.32);
      tl.from($$('#pills .pl[data-i="1"], #pills .pl[data-i="2"]'), { opacity: 0, y: 18, duration: 0.45, stagger: 0.25, ease: 'back.out(2)' }, two);
      sfx('pop', two, 0.4);
      tl.from($('#pills .pl[data-i="0"]'), { opacity: 0, y: 18, duration: 0.45, ease: 'back.out(2)' }, more - 0.2);
      sfx('pop', more - 0.2, 0.4);
      const ev = at('Everything', more, 12.72);
      tl.to(ph(2), { attr: { 'fill-opacity': 1 }, duration: 0.5 }, ev);
      tl.to($$('#pills .pt rect'), { attr: { 'fill-opacity': 0.4 }, duration: 0.3, yoyo: true, repeat: 1, stagger: 0.1 }, at('holds,', ev, 14.64) - 0.3);
      tl.to(ph(2), { attr: { fill: '#5fd99a' }, duration: 0.3, yoyo: true, repeat: 1 }, at('holds,', ev, 14.64));
      sfx('ding', at('holds,', ev, 14.64), 0.3);
      // numbers and booleans, from the types themselves
      const nu = at('numbers', ev, 15.52), bo = at('booleans', nu, 16.16);
      A.pop(tl, $('#nat'), nu - 0.1, { d: 0.45 });
      A.pop(tl, $('#bool'), bo - 0.1, { d: 0.45 });
      sfx('pop', nu - 0.1, 0.35);
      sfx('pop', bo - 0.1, 0.35);
      A.fadeUp(tl, $('#cc'), at('themselves.', bo, 17.76) - 0.4, { y: 6 });

      // the grid: terms on terms, and now on types; then the two dark cells
      const c2 = cue.cells, tR = c => cell(c).querySelector('rect');
      tl.to(tR('tt'), { attr: { 'fill-opacity': 0.45 }, duration: 0.3, yoyo: true, repeat: 1 }, c2);
      sfx('tick', c2, 0.3);
      tl.to(tR('ty'), { attr: { 'fill-opacity': 0.45 }, duration: 0.3, yoyo: true, repeat: 1 }, at('now', c2, 20.96));
      sfx('tick', at('now', c2, 20.96), 0.3);
      const wh = at('What', c2, 22.64);
      tl.from($$('#dk0, #dk1'), { opacity: 0, duration: 0.6, stagger: 0.2 }, wh);
      sfx('shimmer', wh, 0.35);
      A.fadeUp(tl, $('#dc0'), at('types', wh, 23.16), { y: 6 });
      A.fadeUp(tl, $('#dc1'), at('things', wh, 24.28) - 0.3, { y: 6 });
      A.pulse(tl, $$('#dk rect'), wh + 0.8, 2.5, { to: 0.4 });

      // the title card
      const c3 = cue.title;
      tl.to($$('#pills, #grid, #recap, #cards, #dk'), { opacity: 0.45, duration: 0.7 }, c3 - 0.1);
      A.fadeUp(tl, $('#ti'), c3, { y: 18, d: 0.8 });
      A.fadeUp(tl, $('#st'), at('type', c3, 25.92) + 0.4, { d: 0.8 });
      sfx('chime', c3, 0.45);

      // idle motion, then a calm hold on the title
      A.bob(tl, $('#cards'), bo + 0.5, 1.4, 2);
      A.bob(tl, $('#grid'), 2.2, 1.4, 1.5);
      tl.to($('#ti'), { y: -3, duration: 1.4, ease: 'sine.inOut' }, dur - 0.3);
      tl.to({}, { duration: 0.01 }, dur + 1.49);
    },
  };
})(window);
