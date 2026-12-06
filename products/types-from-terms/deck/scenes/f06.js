/* F06 · A type for every number */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.TFM, { t, arr, badge, vcard, machine } = D;
  const M = { src: 'λn : nat. S n', ins: ['nat'], out: '∗', vals: true };
  // machine centred on x = 250, body from y = 230; hopper at (250, 200..230), chute mouth at (385, 263)
  const HX = 250, CHX = 385, CHY = 263;
  const ROWS = [['0', '{0}', 'just zero'], ['1', 'nat', 'every natural number'], ['2', '{0, 2, 4, …}', 'the evens']];
  const ry = i => 150 + i * 80;
  const TL = 'λn : nat. S n : nat → ∗', HEAD = O.len('λn : nat. S n');

  G.SCENES.F06 = {
    title: 'A type for every number',
    defaults: { duration: 26.56, cues: { zero: 2.56, fan: 4.8, type: 12.32 } },
    svg: () =>
      `<g id="mach">${machine(HX, 230, M)}</g>` +
      `<g id="lab">${t(HX, 318, 'a value goes in, a type comes out', { a: 'middle', s: 13, c: 'c' })}</g>` +
      ROWS.map(([v, out, l], i) => {
        const y = ry(i);
        return `<g id="row${i}">${vcard(560, y, v, { s: 18 })}${arr(584, y, 630, y, 'c')}<g class="bd">${badge(640, y, out, { s: 18, a: 'start' })}</g>${t(640, y + 34, l, { s: 13, c: 'd' })}</g>`;
      }).join('') +
      ROWS.map(([v], i) => `<g id="fc${i}">${vcard(HX, 150, v, { s: 18 })}</g>`).join('') +
      `<g id="tl">${O.ty(330, 450, TL, { s: 24, a: 'middle' })}</g>` +
      `<g id="tcap">${t(330, 508, 'a number in, a type out', { a: 'middle', s: 14, c: 'd' })}</g>` +
      `<g id="fam">${t(780, 450, 'a family of types', { a: 'middle', s: 18, c: 'c', w: 700 })}</g>` +
      `<g id="idx">${t(780, 478, 'also: an indexed type', { a: 'middle', s: 14, c: 'd' })}</g>`,

    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = (n && n.duration) || 26.56;
      const body = $('#mach > rect'), [hop, chute] = $$('#mach > path'), ball = $$('#mach > circle')[4];
      const src = $$('#mach > .glyphs')[0], mgl = i => src.querySelector(`.gl[data-i="${i}"]`);
      const jump = (els, tx, k = 1.4) => tl.to(els, { scale: k, transformOrigin: '50% 50%', duration: 0.22, yoyo: true, repeat: 1 }, tx);
      const flash = (el, tx, w = 3.8) => tl.to(el, { attr: { 'stroke-width': w }, duration: 0.18, yoyo: true, repeat: 1 }, tx);

      // the machine arrives; "the multiples of a number n": S n lights, then its n
      tl.from($('#mach'), { scale: 0.75, opacity: 0, transformOrigin: '50% 50%', duration: 0.5, ease: 'back.out(1.6)' }, 0.05);
      sfx('whoosh', 0.05, 0.35);
      const mu = at('multiples', 0, 0.4), nn = at('n.', mu, 1.6);
      jump([mgl(10), mgl(12)], mu + 0.1, 1.4);
      A.wires(tl, $('#mach'), nn - 0.2, { only: 'dep', d: 0.5 });
      jump(mgl(1), nn, 1.5);
      A.fadeIn(tl, $('#lab'), nn + 0.3, 0.45);

      // feed: a value card drops into the hopper, the machine works, its row rolls out of the chute to the right
      const feed = (i, tx) => {
        const fc = $(`#fc${i}`), row = $(`#row${i}`), y = ry(i);
        tl.from(fc, { y: -90, opacity: 0, duration: 0.3, ease: 'power2.in' }, tx);
        tl.to(fc, { y: 64, scale: 0.3, opacity: 0, transformOrigin: '50% 50%', duration: 0.25, ease: 'power2.in' }, tx + 0.4);
        flash(hop, tx + 0.55);
        tl.to(ball, { attr: { 'fill-opacity': 0.9 }, duration: 0.15, yoyo: true, repeat: 1 }, tx + 0.6);
        A.shake(tl, $('#mach'), tx + 0.65, 3);
        flash(chute, tx + 0.85);
        tl.from(row, { x: CHX + 12 - 560, y: CHY - y, scale: 0.35, opacity: 0, transformOrigin: '0% 50%', duration: 0.55, ease: 'power3.out' }, tx + 0.9);
        sfx('flip', tx + 0.3, 0.3);
        sfx('pop', tx + 0.95, 0.35);
      };
      const Z = cue.zero, F = cue.fan, two = at('Two', F + 1, 7.2);
      feed(0, Z);
      feed(1, F);
      feed(2, two);
      // "one set, one type, for every number": the family fans, row by row
      const set = at('set,', two, 9.36), ty1 = at('type,', set, 10.24), ev = at('every', ty1, 11.04);
      tl.to($$('.bd'), { scale: 1.15, transformOrigin: '0% 50%', duration: 0.2, yoyo: true, repeat: 1, stagger: 0.15 }, set);
      tl.to($$('.bd rect'), { attr: { 'fill-opacity': 0.4 }, duration: 0.2, yoyo: true, repeat: 1, stagger: 0.15 }, ty1);
      tl.to([0, 1, 2].map(i => $(`#row${i}`)), { x: 8, duration: 0.2, yoyo: true, repeat: 1, stagger: 0.15, ease: 'power1.inOut' }, ev);
      sfx('tick', ev, 0.3);

      // as a function: the type line types in on the cue; λn and S n glow on the machine as they are said
      const T = cue.type, tg = $$('#tl .gl'), g = i => $(`#tl .gl[data-i="${i}"]`);
      tl.from(tg.filter(e => +e.dataset.i < HEAD), { opacity: 0, duration: 0.01, stagger: 0.045 }, T);
      sfx('type', T, 0.3);
      const lam = at('lambda', T, 13.68), sn = at('S', lam, 14.8);
      jump([mgl(0), mgl(1), g(0), g(1)], lam, 1.35);
      jump([mgl(10), mgl(12), g(10), g(12)], sn, 1.35);
      A.wires(tl, $('#tl'), sn + 0.2, { only: 'dep', d: 0.5 });
      // "it takes a term and returns a type": hopper, then chute
      const term = at('term', sn, 16.56), rt = at('type.', term, 17.68);
      flash(hop, term, 4.2);
      tl.to(ball, { attr: { 'fill-opacity': 0.9 }, duration: 0.2, yoyo: true, repeat: 1 }, term);
      flash(chute, rt, 4.2);
      tl.to($$('#mach > .glyphs')[2], { scale: 1.5, transformOrigin: '50% 50%', duration: 0.22, yoyo: true, repeat: 1 }, rt);
      // "its type is nat to star": the rest of the line, the ∗ popping rose
      const its = at('Its', rt, 18.44), star = at('star:', its, 20);
      tl.from(tg.filter(e => +e.dataset.i >= HEAD && +e.dataset.i < 22), { opacity: 0, duration: 0.01, stagger: 0.06 }, its + 0.2);
      tl.from(g(22), { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.45, ease: 'back.out(3)' }, star - 0.1);
      sfx('pop', star, 0.4);
      A.fadeUp(tl, $('#tcap'), at('number', star, 20.8) - 0.1, { y: 6, d: 0.4 });
      // a family of types, also called an indexed type
      const fam = at('family', star, 23.76), ix = at('indexed', fam, 25.44);
      tl.from($('#fam'), { scale: 0.6, opacity: 0, transformOrigin: '50% 50%', duration: 0.45, ease: 'back.out(2)' }, fam - 0.15);
      sfx('chime', fam, 0.35);
      A.fadeUp(tl, $('#idx'), ix - 0.15, { y: 6, d: 0.4 });

      // idle: the machine breathes between feeds and after; the family bobs; the captions pulse
      A.pulse(tl, $('#lab'), Z + 1.6, Math.max(1.6, F - Z - 1.6), { to: 0.55 });
      A.pulse(tl, $$('#tl .dwire'), sn + 0.9, its - sn - 0.9, { to: 0.4 });
      A.bob(tl, $$('#row0, #row1, #row2'), ev + 0.7, fam - ev - 0.9, 2);
      A.pulse(tl, $('#tcap'), fam + 0.5, Math.max(1.6, dur - fam - 0.6), { to: 0.6 });
      A.pulse(tl, body, two + 1.6, ev - two - 1.7, { to: 0.6 });
      tl.to(body, { attr: { 'stroke-width': 3.2 }, duration: 0.8, yoyo: true, repeat: 1, ease: 'sine.inOut' }, fam + 0.3);
    },
  };
})(window);
