/* F40 · Neighbours and descendants */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, card, term } = D;
  const STR = '(λu. v)Ω  →β  v';
  // idle loops: an odd number of repeats, so a yoyo ends where it started
  const odd = (len, p) => { const n = Math.max(1, Math.floor(len / p)); return (n % 2 ? n : n - 1) * p + 0.01; };

  G.SCENES.F40 = {
    title: 'Neighbours and descendants',
    defaults: { duration: 33.04, cues: { bruijn: 8.48, lisp: 13.2, strat: 18.56, reading: 28.72 } },
    svg: () =>
      // combinatory logic
      `<g id="c1">${card(30, 30, 455, 205, 'Combinatory logic · Schönfinkel, 1924', [], 'b')}</g>` +
      `<g id="K">${term(50, 100, 'K := λxy. x', { s: 20 })}</g><g id="S">${term(50, 140, 'S := λxyz. xz(yz)', { s: 20 })}</g>` +
      `<g id="try">${t(50, 185, 'pause and try:', { s: 14, c: 'd' })}${term(170, 185, 'SKK ↠β λx. x', { s: 20 })}</g>` +
      `<g id="nov">${t(50, 215, 'no variables bound at all', { s: 14, c: 'd' })}</g>` +
      // de Bruijn
      `<g id="c2">${card(515, 30, 455, 205, 'de Bruijn indices', [], 'v')}</g>` +
      `<g id="db">${term(535, 110, 'λx. λy. x', { s: 24 })}</g>` +
      `<g id="dbi">${t(720, 110, '↦', { s: 24, c: 'd' })}${t(760, 110, 'λ λ 2', { s: 24, m: 1, c: 'v', w: 700 })}</g>` +
      `<g id="dbt">${t(535, 160, 'count binders instead of naming them:', { s: 14, c: 'i' })}${t(535, 182, 'α-conversion disappears', { s: 14, c: 'i' })}</g>` +
      `<g id="dbn">${t(535, 215, 'illustrative notation', { s: 12, c: 'd', it: 1 })}</g>` +
      // Lisp
      `<g id="c3">${card(30, 260, 455, 205, 'Lisp · McCarthy, 1958', [], 'a')}</g>` +
      `<g id="lc">${t(50, 340, '(lambda (x) (* x x))', { s: 20, m: 1, c: 'a' })}</g>` +
      `<g id="lt">${t(50, 390, 'the first implementation of the', { s: 15 })}${t(50, 412, 'λ-calculus as a programming language', { s: 15 })}</g>` +
      `<g id="ln">${t(50, 445, 'illustrative snippet', { s: 12, c: 'd', it: 1 })}</g>` +
      // evaluation strategies
      `<g id="c4">${card(515, 260, 455, 205, 'Evaluation strategies', [], 'g')}</g>` +
      `<g id="st">${term(535, 340, STR, { s: 24, hl: [[0, 8, 'g', 0.12]] })}</g>` +
      `<g id="stt">${t(535, 390, 'leftmost redex first: finds the', { s: 15 })}${t(535, 412, 'normal form whenever one exists', { s: 15 })}</g>` +
      `<g id="rd">${t(500, 515, 'further reading: Barendregt (1981) · Hindley & Seldin (2008)', { a: 'middle', s: 16, c: 'd' })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 33.04;
      const flipIn = (el, when) => { tl.from(el, { opacity: 0, scaleY: 0.15, transformOrigin: '50% 0%', duration: 0.6, ease: 'power2.out' }, when); sfx('flip', when, 0.4); };

      // mo[0]: combinatory logic, K and S
      flipIn($('#c1'), 0.3);
      const k = at('K', 4, 5.12), s = at('S,', k, 5.84);
      A.typeTerm(tl, $('#K'), k - 0.3, { per: 0.04 }); A.wires(tl, $('#K'), k + 0.2);
      A.typeTerm(tl, $('#S'), s - 0.2, { per: 0.04 }); A.wires(tl, $('#S'), s + 0.5, { stagger: 0.06 });
      sfx('type', k - 0.3, 0.3);
      const nv = at('no', s, 6.72);
      A.fadeUp(tl, $('#nov'), nv, { y: 6 });
      A.fadeUp(tl, $('#try'), nv + 0.5, { y: 6 });
      A.wires(tl, $('#try'), nv + 0.9);

      // mo[1]: de Bruijn: names become numbers
      const b = cue.bruijn;
      flipIn($('#c2'), b);
      A.typeTerm(tl, $('#db'), b + 0.4, { per: 0.05 }); A.wires(tl, $('#db'), b + 0.9);
      const nm = at('numbers,', b, 10.16);
      A.fadeIn(tl, $$('#dbi text')[0], nm - 0.2, 0.3);
      tl.from($$('#dbi text')[1], { opacity: 0, x: -20, duration: 0.5, ease: 'power2.out' }, nm);
      sfx('pop', nm, 0.35);
      const rn = at('renaming', b, 11.2);
      A.fadeUp(tl, $('#dbt'), rn - 0.2, { y: 6 });
      A.fadeIn(tl, $('#dbn'), rn + 0.4);
      // the wire of x dims: no names left to rename
      tl.to($('#db .wires'), { opacity: 0.3, duration: 0.5 }, at('disappears.', b, 11.84));

      // mo[2]: Lisp
      const l = cue.lisp;
      flipIn($('#c3'), l);
      A.type(tl, $('#lc text'), l + 0.5, { cps: 30 });
      sfx('type', l + 0.5, 0.3);
      A.fadeUp(tl, $('#lt'), at('turned', l, 15.32), { y: 6 });
      A.fadeIn(tl, $('#ln'), at('programming', l, 17.04));

      // mo[3]: evaluation strategies; leftmost first finds the normal form
      const st = cue.strat;
      flipIn($('#c4'), st);
      const red = $$('#st .gl').filter(g => +g.dataset.i <= 7), rest = $$('#st .gl').filter(g => +g.dataset.i > 7);
      tl.from(red, { opacity: 0, duration: 0.01, stagger: 0.05 }, st + 0.5);
      tl.from($('#st .stub[data-i="5"]'), { opacity: 0, y: 6, duration: 0.35 }, st + 1.0);
      // Ω is a redex too: it shivers ("many redexes")
      const mr = at('redexes,', st, 20.16);
      tl.to($('#st .gl[data-i="7"]'), { attr: { fill: '#ff6b6b' }, duration: 0.25, yoyo: true, repeat: 3 }, mr);
      A.shake(tl, $('#st .gl[data-i="7"]'), mr, 3);
      const lm = at('leftmost', st, 24.4);
      A.fadeUp(tl, $('#stt'), at('Always', st, 23.48), { y: 6 });
      tl.from($('#st .hl'), { opacity: 0, scaleX: 0.3, transformOrigin: '0% 50%', duration: 0.45 }, lm);
      sfx('blip', lm, 0.35);
      const fa = at('find', lm, 26.36);
      tl.from(rest, { opacity: 0, x: -10, duration: 0.3, stagger: 0.06 }, fa);
      tl.from($('#st .stub[data-i="14"]'), { opacity: 0, y: 6, duration: 0.35 }, fa + 0.4);
      sfx('ding', fa + 0.4, 0.4);

      // mo[4]: further reading
      A.fadeUp(tl, $('#rd'), cue.reading, { y: 8 });

      // idle
      A.pulse(tl, $('#st .hl'), lm + 1, odd(dur - lm - 1.3, 0.8), { to: 0.45 });
      A.bob(tl, $('#dbi'), nm + 1, odd(st - nm - 1, 1.4), 2);
      tl.to({}, { duration: 0.01 }, dur + 1.2);
    },
  };
})(window);
