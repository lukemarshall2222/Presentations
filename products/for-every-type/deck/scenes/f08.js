/* F08 · Composition */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.FET, { t, term, brace, arr } = D;
  const CMP = O.CMP, s = 19, a = i => O.at(500, CMP, i, s);
  const RED = '∘ A B C F G  =β  λx : A. G(F x)';
  // the pseudo-code line, in three parts so the type list can light up on its own
  const CS = 22, CW = CS * 0.6, CX0 = 500 - 22 * CW / 2;
  // loops that end exactly at `end` (bob halves are 1.4 s, pulse halves 0.8 s)
  const bobTo = (tl, el, st, end, amp) => { const k = Math.floor((end - st) / 2.8); if (k > 0) A.bob(tl, el, st, k * 2.8, amp); };
  const pulseTo = (tl, el, st, end, o) => { const k = Math.floor((end - st) / 1.6); if (k > 0) A.pulse(tl, el, st, k * 1.6, o); };

  G.SCENES.F08 = {
    title: 'Composition',
    defaults: { duration: 24, cues: { feed: 8.4, pic: 13.68, gen: 18.72 } },
    svg: () =>
      `<g id="def">${t(a(0) - 22, 90, '∘ ≡', { a: 'end', s: 22, m: 1 })}</g>` +
      `<g id="cmp">${term(500, 90, CMP, { s, a: 'middle' })}</g>` +
      `<g id="b1">${brace(a(0) - 8, a(12) + 6, 140, 'three types', 'f')}</g>` +
      `<g id="b2">${brace(a(14) - 8, a(37) + 6, 140, 'two functions', 'b')}</g>` +
      `<g id="b3">${brace(a(39) - 6, a(50) + 6, 140, 'g after f', 'i')}</g>` +
      `<g id="red">${term(500, 245, RED, { s: 24, a: 'middle', mark: { 2: 't', 4: 't', 6: 't' } })}</g>` +
      // the picture: A → B → C, and the composite
      `<g id="pA">${t(330, 345, 'A', { a: 'middle', s: 26, c: 't', w: 700, m: 1 })}</g>` +
      `<g id="aF" class="arrow">${arr(350, 337, 480, 337, 'i')}</g><g id="lF">${t(415, 325, 'F', { a: 'middle', s: 17, m: 1 })}</g>` +
      `<g id="pB">${t(500, 345, 'B', { a: 'middle', s: 26, c: 't', w: 700, m: 1 })}</g>` +
      `<g id="aG" class="arrow">${arr(520, 337, 650, 337, 'i')}</g><g id="lG">${t(585, 325, 'G', { a: 'middle', s: 17, m: 1 })}</g>` +
      `<g id="pC">${t(670, 345, 'C', { a: 'middle', s: 26, c: 't', w: 700, m: 1 })}</g>` +
      `<g id="gf"><path d="M335 360 Q500 420 662 362" fill="none" stroke="#5fd99a" stroke-width="2"/>` +
        `<polygon points="662,362 649,361.3 652.4,370.7" fill="#5fd99a"/></g>` +
      `<g id="lgf">${t(500, 412, 'G ∘ F', { a: 'middle', s: 16, c: 'g', m: 1 })}</g>` +
      // generics
      `<g id="code">${t(CX0, 480, 'compose<', { s: CS, m: 1, c: 'f' })}<g id="cty">${t(CX0 + 8 * CW, 480, 'A, B, C', { s: CS, m: 1, c: 't', w: 700 })}</g>` +
        `${t(CX0 + 15 * CW, 480, '>(f, g)', { s: CS, m: 1, c: 'f' })}</g>` +
      `<g id="cap">${t(500, 515, 'what programmers call generics: write it once, pass in the types', { a: 'middle', s: 15, c: 'd' })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 24;
      const gl = (root, ids) => ids.map(i => $(`${root} .gl[data-i="${i}"]`)).filter(Boolean);
      const range = (p, q) => Array.from({ length: q - p + 1 }, (_, k) => p + k);
      const swell = (els, tt, c) => tl.to(els, Object.assign({ scale: 1.4, transformOrigin: '50% 60%', duration: 0.22, yoyo: true, repeat: 1, ease: 'sine.inOut' }, c ? { fill: c } : {}), tt);
      const brc = (id, tt) => { A.draw(tl, $(`${id} path`), tt, { d: 0.45 }); A.pop(tl, $(`${id} text`), tt + 0.25, { d: 0.4 }); };

      // the definition types itself
      A.fadeIn(tl, $('#def'), 0.05, 0.4);
      A.typeTerm(tl, $('#cmp'), 0.15, { per: 0.026 });
      sfx('type', 0.15, 0.3);
      // three type arguments: the teal binders swell, their type wires draw, the first brace
      const t3 = at('three', 0, 1.52);
      swell(gl('#cmp', [1, 4, 7]), at('type', t3, 1.76));
      A.wires(tl, $('#cmp'), t3, { only: 'type', stagger: 0.08, d: 0.5 });
      brc('#b1', t3);
      sfx('pop', t3 + 0.25, 0.35);
      // two functions, f and g
      const t2 = at('two', t3, 3.28);
      brc('#b2', t2);
      A.wires(tl, $('#cmp'), at('f', t2, 4.32) - 0.1, { only: 'term', stagger: 0.1, d: 0.45 });
      swell(gl('#cmp', [15]), at('f', t2, 4.32));
      swell(gl('#cmp', [27]), at('g,', t2, 4.8));
      // the result is g after f
      const tr = at('result', t2, 5.92);
      brc('#b3', tr);
      swell(gl('#cmp', [46]), at('g', tr, 6.64));
      swell(gl('#cmp', [48]), at('f.', tr, 7.44));

      // step 1: feed it three types and two functions; it computes to the composite
      const c1 = cue.feed;
      A.fadeIn(tl, gl('#red', [0]), c1, 0.3);
      const tT = at('three', c1, 8.8), tF = at('two', c1, 9.6);
      tl.from(gl('#red', [2, 4, 6]), { y: -34, opacity: 0, duration: 0.4, stagger: 0.12, ease: 'back.out(2)' }, tT - 0.1);
      sfx('flip', tT, 0.4);
      tl.from(gl('#red', [8, 10]), { x: -22, opacity: 0, duration: 0.35, stagger: 0.12, ease: 'power2.out' }, tF);
      const tc = at('computes', c1, 11.08);
      A.pop(tl, gl('#red', [13, 14]), tc - 0.15, { d: 0.35 });
      sfx('zap', tc, 0.35);
      tl.from(gl('#red', range(17, 30)), { opacity: 0, duration: 0.01, stagger: 0.04 }, tc + 0.2);
      A.wires(tl, $('#red'), tc + 0.8, { d: 0.4 });
      const tx = at('composite.', c1, 12.24);
      swell(gl('#red', range(17, 30)), tx, '#5fd99a');
      sfx('chime', tx, 0.3);

      // step 2: the picture, each part as it is said
      const c2 = cue.pic;
      const pA = at('A', c2, 13.92), pB = at('B,', c2, 14.32), pB2 = at('B', pB + 0.3, 15.44), pC = at('C:', c2, 15.84);
      A.pop(tl, $('#pA'), pA - 0.15, { d: 0.4 });
      A.arrow(tl, $('#aF'), pA + 0.05, 0.35);
      A.fadeIn(tl, $('#lF'), pA + 0.2, 0.3);
      A.pop(tl, $('#pB'), pB - 0.05, { d: 0.4 });
      sfx('pop', pB, 0.35);
      tl.to($('#pB'), { scale: 1.25, transformOrigin: '50% 50%', duration: 0.2, yoyo: true, repeat: 1 }, pB2 - 0.1);
      A.arrow(tl, $('#aG'), pB2 - 0.05, 0.35);
      A.fadeIn(tl, $('#lG'), pB2 + 0.1, 0.3);
      A.pop(tl, $('#pC'), pC - 0.1, { d: 0.4 });
      const tAr = at('one', pC, 16.64);
      A.draw(tl, $('#gf path'), tAr, { d: 1.0, ease: 'power2.inOut' });
      tl.from($('#gf polygon'), { opacity: 0, scale: 0, transformOrigin: '50% 50%', duration: 0.25, ease: 'back.out(3)' }, tAr + 0.9);
      A.fadeUp(tl, $('#lgf'), tAr + 0.8, { y: 8, d: 0.4 });
      sfx('whoosh', tAr, 0.35);

      // step 3: generics
      const c3 = cue.gen;
      const code = [...$$('#code text')];
      let tt = c3 + 0.05;
      code.forEach(el => { tt += A.type(tl, el, tt, { cps: 30 }); });
      sfx('type', c3 + 0.05, 0.3);
      A.fadeUp(tl, $('#cap'), at('write', c3, 21.36) - 0.1, { y: 8 });
      const tp = at('pass', c3, 22.72);
      tl.to($('#cty'), { scale: 1.2, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1, ease: 'sine.inOut' }, tp);
      sfx('blip', tp, 0.35);

      // gentle life
      pulseTo(tl, $$('#b1 path, #b2 path, #b3 path'), 8.0, 14.4, { to: 0.5 });
      bobTo(tl, $('#red'), 13.0, 18.6, 2);
      pulseTo(tl, $('#gf path'), 17.8, 23.4, { to: 0.45 });
      bobTo(tl, $('#cmp'), 15.6, dur, 2);
      tl.to({}, { duration: 0.01 }, dur - 0.01);
    },
  };
})(window);
