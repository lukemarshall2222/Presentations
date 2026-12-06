/* F06 · The polymorphic identity */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.FET, { t, term, brace } = D;
  const S = 38, a = i => O.at(500, O.ID, i, S);
  const L2 = '(λα : ∗. λx : α. x) nat  →β  λx : nat. x', S2 = 24;
  const L3 = '(λα : ∗. λx : α. x)(nat → bool)  →β  λx : nat → bool. x', S3 = 21;
  // the parts of a reduction line: the copy of the identity, the type argument, the →β, the result and its type
  const parts = L => {
    const cp = L.indexOf(')'), ar = L.indexOf('→β'), rs = L.indexOf('nat', ar), re = L.lastIndexOf('.') - 1;
    const as = L.indexOf('nat', cp) - (L[cp + 1] === '(' ? 1 : 0), ae = L.lastIndexOf(L[cp + 1] === '(' ? ')' : 't', ar);
    return { cp, ar, as, ae, rs, re, n: L.length };
  };

  G.SCENES.F06 = {
    title: 'The polymorphic identity',
    defaults: { duration: 33.12, cues: { star: 7.76, nat: 17.44, fun: 25.36, second: 29.36 } },
    svg: () =>
      `<g id="hero">${term(500, 95, O.ID, { s: S, a: 'middle' })}</g>` +
      `<g id="b1">${brace(a(0) - 10, a(6) + 8, 160, 'takes a type', 'f')}</g>` +
      `<g id="b2">${brace(a(8) - 10, a(16) + 10, 160, 'then a value of that type', 'b')}</g>` +
      `<g id="star">${t(500, 230, 'α : ∗   "α is a type"   ·   ∗ is the type of all types', { a: 'middle', s: 16, c: 'f', w: 600 })}</g>` +
      `<g id="l2">${term(500, 310, L2, { s: S2, a: 'middle' })}</g>` +
      `<g id="c2">${t(500, 345, 'the identity on numbers', { a: 'middle', s: 14, c: 'd' })}</g>` +
      `<g id="l3">${term(500, 405, L3, { s: S3, a: 'middle' })}</g>` +
      `<g id="c3">${t(500, 440, 'the identity on functions', { a: 'middle', s: 14, c: 'd' })}</g>` +
      `<g id="sec">${t(500, 505, 'a term that depends on a type: second order', { a: 'middle', s: 17, c: 'f', w: 700 })}</g>` +
      `<g id="fx"></g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 33.12;
      const range = (x, y) => Array.from({ length: y - x + 1 }, (_, k) => x + k);
      const gls = (root, ids) => ids.map(i => $(`${root} .gl[data-i="${i}"]`)).filter(Boolean);
      const wiresIn = (root, lo, hi) => $$(`${root} .wire, ${root} .twire`).filter(w => +w.dataset.i >= lo && +w.dataset.i <= hi);

      // the hero types itself as it is read: λα : ∗. — λx : α. — x
      tl.from(gls('#hero', range(0, 6)), { opacity: 0, duration: 0.01, stagger: 0.09 }, 0.4);
      tl.from(gls('#hero', range(8, 14)), { opacity: 0, duration: 0.01, stagger: 0.09 }, at('lambda', 2, 2.32) - 0.1);
      tl.from(gls('#hero', [16]), { opacity: 0, scale: 1.6, transformOrigin: '50% 60%', duration: 0.3 }, at('x', 4, 4.56) - 0.1);
      sfx('type', 0.4, 0.3);
      tl.from($$('#hero .twire'), { drawSVG: 0, duration: 0.6 }, at('alpha', 3.5, 3.76));
      tl.from($$('#hero .wire'), { drawSVG: 0, duration: 0.6 }, at('x', 4, 4.56) + 0.15);
      const brc = (id, time) => {
        tl.from($(`${id} path`), { drawSVG: '50% 50%', opacity: 0, duration: 0.45, ease: 'power2.out' }, time);
        A.fadeUp(tl, $(`${id} text`), time + 0.15, { y: 6, d: 0.4 });
      };
      brc('#b2', at('x', 4, 4.56) + 0.4);
      brc('#b1', at('first', 5, 5.76));
      tl.to(gls('#hero', [0, 1]), { scale: 1.3, transformOrigin: '50% 60%', duration: 0.25, yoyo: true, repeat: 1 }, at('lambda', 5.8, 6.08));
      sfx('tick', at('first', 5, 5.76), 0.3);

      // ∗, the type of all types
      const st = cue.star;
      A.fadeUp(tl, $('#star'), st, { y: 10 });
      const starG = gls('#hero', [5]);
      tl.to(starG, { rotation: 360, transformOrigin: '50% 50%', duration: 0.9, ease: 'power2.inOut' }, at('star', st, 8.96) - 0.1);
      tl.to(starG, { scale: 1.5, transformOrigin: '50% 50%', duration: 0.45, yoyo: true, repeat: 1 }, at('star', st, 8.96) - 0.1);
      sfx('shimmer', at('star', st, 8.96), 0.35);
      tl.to(gls('#hero', range(1, 5)), { fill: '#8be6d8', scale: 1.2, transformOrigin: '50% 60%', duration: 0.25, yoyo: true, repeat: 1, stagger: 0.05 }, at('alpha', 11, 11.56));
      // on its own, it is not an identity yet: it waits for a type
      tl.to($('#hero'), { opacity: 0.5, duration: 0.4 }, at('isnt', 15, 15.6));
      tl.to($('#hero'), { opacity: 1, duration: 0.3 }, cue.nat);

      // a reduction line: the copy, the type argument dropping in, →β, the type flying into the result
      const line = (id, L, s, T, tArg, tArr, tFly, tCap, capId) => {
        const p = parts(L), X = i => D.term.at(500, L, i, s, 'middle'), y = id === '#l2' ? 310 : 405;
        tl.from(gls(id, range(0, p.cp)), { opacity: 0, x: -14, duration: 0.3, stagger: 0.018, ease: 'power2.out' }, T);
        tl.from(wiresIn(id, 0, p.cp), { drawSVG: 0, duration: 0.5 }, T + 0.4);
        sfx('whoosh', T, 0.3);
        // the type argument drops in from above, lilac
        tl.from(gls(id, range(p.cp + 1, p.ar - 1)), { y: -34, opacity: 0, duration: 0.45, ease: 'bounce.out' }, tArg - 0.1);
        sfx('flip', tArg, 0.4);
        // →β
        A.pop(tl, gls(id, [p.ar, p.ar + 1]), tArr, { d: 0.35 });
        // the bound α in the copy lights, and the argument flies into the result's annotation
        tl.to(gls(id, [L.indexOf('α', 4)]), { fill: '#3fd1c0', scale: 1.5, transformOrigin: '50% 60%', duration: 0.2, yoyo: true, repeat: 1 }, tFly - 0.15);
        const lab = L.slice(p.as, p.ae + 1).replace(/^\(|\)$/g, ''), a0 = L.indexOf('nat', p.cp), a1 = p.ae - (L[p.ae] === ')' ? 1 : 0);
        A.fly(tl, $('#fx'), lab, (X(a0) + X(a1)) / 2, y, (X(p.rs) + X(p.re)) / 2, y, tFly, { s, c: '#b39dff', lift: 40, d: 0.75 });
        sfx('whoosh', tFly, 0.3);
        tl.from(gls(id, range(p.ar + 2, p.rs - 1)), { opacity: 0, duration: 0.01, stagger: 0.05 }, tFly + 0.1);
        tl.from(gls(id, range(p.rs, p.re)), { opacity: 0, duration: 0.12 }, tFly + 0.7);
        tl.from(gls(id, range(p.re + 1, p.n - 1)), { opacity: 0, duration: 0.01, stagger: 0.05 }, tFly + 0.8);
        tl.from(wiresIn(id, p.rs, p.n), { drawSVG: 0, duration: 0.4 }, tFly + 0.9);
        sfx('pop', tFly + 0.75, 0.35);
        A.fadeUp(tl, $(capId), tCap, { y: 8 });
      };
      const n = cue.nat;
      line('#l2', L2, S2, n, at('nat', 18, 18.88), at('compute', 19, 19.68), at('flows', 20.5, 21.12) - 0.2, at('identity', 23, 23.6), '#c2');
      tl.to($$('#hero .twire'), { attr: { 'stroke-width': 3.6 }, duration: 0.3, yoyo: true, repeat: 1 }, at('alpha', 21.5, 22.28) - 0.1);
      const f = cue.fun;
      line('#l3', L3, S3, f, at('nat', f, 25.84), at('and', 26.5, 27) - 0.3, at('and', 26.5, 27), at('functions', 28, 28.24) - 0.3, '#c3');

      // second order
      const sc = cue.second;
      A.fadeUp(tl, $('#sec'), sc, { y: 12 });
      sfx('chime', sc + 0.1, 0.35);
      tl.to(gls('#hero', range(0, 6)), { scale: 1.25, transformOrigin: '50% 60%', duration: 0.25, yoyo: true, repeat: 1, stagger: 0.04 }, at('depends', sc, 30));
      tl.to($('#sec'), { scale: 1.08, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1 }, at('second', 32, 32.16));

      // gentle life
      A.pulse(tl, $('#b1 path'), 9.6, 4.8, { to: 0.45 });
      A.bob(tl, $$('#l2, #c2'), 24.4, 8.4, 2);
      A.pulse(tl, $('#hero .twire'), 30.8, 1.6, { to: 0.4 });
      tl.to({}, { duration: 0.01 }, dur);
    },
  };
})(window);
