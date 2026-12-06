/* F08 · Statements about a number */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.TFM, { t, vcard, prop, lamp, term } = D;
  const HEAD = 'λn : nat. P n : nat → ∗';
  // the digit in P 3 / P 4 sits at glyph 2 of the card's term (x + 16, s 22)
  const DX = O.at(376, 'P 3', 2, 22, 'start');
  const arrow = (id, y) => D.arrG(id, 304, y, 350, y, 'c');

  G.SCENES.F08 = {
    title: 'Statements about a number',
    defaults: { duration: 23.2, cues: { three: 9.28, four: 12.88, pred: 16.56 } },
    svg: () =>
      `<g id="head">${O.ty(500, 75, HEAD, { s: 26, a: 'middle' })}</g>` +
      `<g id="cap0">${t(500, 130, 'P n: the statement "n is prime"', { a: 'middle', s: 15, c: 'd' })}</g>` +
      `<g id="v3">${vcard(280, 190, '3', { s: 20 })}</g>${arrow('a3', 190)}` +
      `<g id="p3">${prop(360, 158, 'P 3', { s: 22, say: '"3 is prime"', w: 230, st: 'off' })}</g>` +
      `<g id="l3">${lamp(566, 190.2, 'on', { r: 10 })}</g>` +
      `<g id="tr">${t(620, 196, 'true', { s: 16, c: 'g', w: 700 })}</g>` +
      `<g id="v4">${vcard(280, 290, '4', { s: 20 })}</g>${arrow('a4', 290)}` +
      `<g id="p4">${prop(360, 258, 'P 4', { s: 22, say: '"4 is prime"', w: 230, st: 'no' })}</g>` +
      `<g id="fa">${t(620, 296, 'false', { s: 16, c: 'r', w: 700 })}</g>` +
      `<g id="c1">${t(330, 430, 'a function from values to statements:', { a: 'middle', s: 17 })}</g>` +
      `<g id="c2">${t(330, 460, 'a predicate', { a: 'middle', s: 20, c: 'c', w: 800 })}</g>` +
      `<circle id="halo" cx="${O.at(760, 'λP', 1, 44)}" cy="436" r="34" fill="${D.col('c')}" opacity="0"/>` +
      `<g id="lp">${term(760, 450, 'λP', { s: 44, a: 'middle', wires: false, mark: { 1: 'c' } })}</g>` +
      `<g id="c3">${t(760, 490, 'P for predicate', { a: 'middle', s: 14, c: 'd' })}</g>` +
      '<g id="fx"></g>',

    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = (n && n.duration) || 23.2;

      // the predicate's type writes itself; its dependency wire draws on "n"
      A.typeTerm(tl, $('#head'), 0.1, { per: 0.035 });
      sfx('type', 0.1, 0.3);
      A.wires(tl, $('#head'), at('P', 2, 3.6), { only: 'dep' });
      A.fadeUp(tl, $('#cap0'), at('statement', 3, 4.64) - 0.1, { y: 6, d: 0.45 });
      tl.to($('#cap0 text'), { attr: { fill: D.col('i') }, duration: 0.3, yoyo: true, repeat: 1 }, at('prime', 5, 6.16));
      const nts = at('nat', 6.5, 7.84);
      tl.to([16, 17, 18, 20, 22].map(i => $(`#head .gl[data-i="${i}"]`)), { scale: 1.3, transformOrigin: '50% 50%', duration: 0.22, yoyo: true, repeat: 1, stagger: 0.05 }, nts);

      // feed a value: the card appears, the arrow draws, the value flies into the statement, the lamp answers
      const feed = (k, c, word, after, fb, verdict) => {
        tl.from($(`#v${k}`), { x: -40, opacity: 0, duration: 0.4, ease: 'power2.out' }, c);
        tl.from($(`#p${k}`), { x: 30, opacity: 0, duration: 0.45, ease: 'power2.out' }, c + 0.1);
        sfx('whoosh', c, 0.3);
        A.arrow(tl, $(`#a${k}`), c + 0.35, 0.35);
        const w = at(word, after, fb);
        const dy = k === 3 ? 0 : 100;
        A.fly(tl, $('#fx'), String(k), 280, 197 + dy, DX, 189 + dy, w - 0.2, { s: 22, c: D.col('p'), lift: 26, d: 0.55 });
        tl.fromTo($(`#p${k} .gl[data-i="2"]`), { opacity: 0 }, { opacity: 1, duration: 0.05 }, w + 0.32);
        tl.to($(`#p${k} .gl[data-i="2"]`), { scale: 1.4, transformOrigin: '50% 50%', duration: 0.18, yoyo: true, repeat: 1 }, w + 0.35);
        sfx('pop', w + 0.3, 0.3);
        return w;
      };

      const c3 = cue.three;
      const w3 = feed(3, c3, 'three', c3 + 0.6, 10.64);
      const tru = at('true', w3, 12.08);
      tl.from($('#l3'), { opacity: 0, scale: 0.4, transformOrigin: '50% 50%', duration: 0.35, ease: 'back.out(3)' }, tru - 0.15);
      sfx('ding', tru - 0.1, 0.45);
      A.fadeUp(tl, $('#tr'), tru, { y: 6, d: 0.35 });

      const c4 = cue.four;
      const w4 = feed(4, c4, 'four', c4 + 0.6, 14.16);
      const fal = at('false', w4, 15.6);
      const x4 = $$('#p4 > text').pop();
      tl.to($('#p4 circle'), { attr: { stroke: D.col('i') }, duration: 0.15, yoyo: true, repeat: 1 }, fal - 0.55);
      tl.from(x4, { opacity: 0, scale: 0, transformOrigin: '50% 50%', duration: 0.35, ease: 'back.out(3)' }, fal - 0.15);
      A.shake(tl, $('#p4'), fal - 0.1, 4);
      sfx('blip', fal - 0.1, 0.45);
      A.fadeUp(tl, $('#fa'), fal, { y: 6, d: 0.35 });

      // a predicate; the big λP, its P glowing coral
      const p = cue.pred;
      A.fadeUp(tl, $('#c1'), p, { y: 8, d: 0.45 });
      tl.to($('#head .dwire'), { opacity: 0.4, duration: 0.25, yoyo: true, repeat: 1 }, p);
      const pd = at('predicate', p, 20);
      tl.from($('#c2'), { scale: 0.5, opacity: 0, transformOrigin: '50% 50%', duration: 0.45, ease: 'back.out(2.5)' }, pd - 0.1);
      sfx('pop', pd, 0.35);
      const th = at("That's", pd, 21.04), pp = at('P', th, 21.52);
      tl.from($('#lp'), { y: 20, opacity: 0, duration: 0.5, ease: 'power3.out' }, th - 0.1);
      sfx('whoosh', th - 0.1, 0.3);
      tl.to($('#halo'), { opacity: 0.22, duration: 0.3, ease: 'power1.out' }, pp - 0.1);
      tl.to($('#lp .gl[data-i="1"]'), { scale: 1.25, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1 }, pp - 0.1);
      sfx('chime', pp - 0.05, 0.4);
      A.fadeUp(tl, $('#c3'), pp + 0.15, { y: 6, d: 0.4 });
      tl.to($('#halo'), { opacity: 0.1, duration: 0.6, yoyo: true, repeat: 1, ease: 'sine.inOut' }, pp + 0.3);

      // idle
      A.bob(tl, $('#head'), 1.2, c3 - 1.4, 2.5);
      A.pulse(tl, $('#l3 circle'), tru + 0.4, dur - tru - 0.5, { to: 0.45 });
      A.bob(tl, $$('#v3, #v4'), w4 + 0.8, dur - w4 - 0.9, 2);
      A.pulse(tl, $('#c2 text'), pd + 0.6, th - pd - 0.5, { to: 0.6 });
    },
  };
})(window);
