/* F38 · The invariant became a lemma · Meeting Point #3 (Lean) */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, rail, code, pill } = D;
  const VERUS = ['while i < n', 'a|    invariant s == tri(i)', '    { i += 1; s += i; }'];
  const LEAN = ['def go : Nat → Nat → Nat', '  | 0,     s => s', '  | k + 1, s => go k (s + (k + 1))', '', 'a|theorem go_spec (k s : Nat) :', 'a|    go k s = s + sumTo k'];
  const LH = 13 * 1.45, base = (y0, i) => y0 + 11 + 13 + i * LH; // baseline of line i in a code card
  const MX = 815, MY = 262;

  // freeze-frame #3 with each layer in its own group, so it can assemble from the inside out
  const nested = () => `<g transform="translate(${MX} ${MY}) scale(0.95)">` +
    `<g id="mpP">${box(-140, -92, 280, 184, 'v', { fo: 0.12, rx: 18 })}${t(-124, -70, 'proof term', { s: 13, c: 'v', w: 700 })}${t(0, 82, 'proof : theorem', { a: 'middle', s: 13, m: 1, c: 'i' })}</g>` +
    `<g id="mpT">${box(-108, -56, 216, 118, 'a', { fo: 0.12, rx: 14 })}${t(-94, -36, 'theorem = a type', { s: 13, c: 'a', w: 700 })}</g>` +
    `<g id="mpC">${box(-72, -18, 144, 56, 'b', { fo: 0.2, rx: 10 })}${t(0, 15, 'program', { a: 'middle', s: 15, c: 'b', w: 700 })}</g></g>`;

  G.SCENES.F38 = {
    title: 'The invariant became a lemma · Meeting Point #3',
    defaults: { duration: 29, cues: { verus: 0.2, go: 2.8, lemma: 6.7, eq: 13.5, mp: 17.8, nest: 19.9, caption: 24.6 } },
    svg: () =>
      `<g id="rail" opacity=".55">${rail(G.RAIL[7])}</g>` +
      `<g id="left">` +
      `<g id="verus">${code(30, 84, VERUS, { s: 13, title: 'Verus: loop invariant' })}` +
      `<rect id="ring" x="38" y="${base(84, 1) - 15}" width="214" height="21" rx="6" fill="none" stroke="#ffbf5e" stroke-width="2"/></g>` +
      `<g id="eq">${t(287, 140, '=', { a: 'middle', s: 36, w: 800, c: 'd' })}</g>` +
      `<g id="lean">${code(318, 84, LEAN, { s: 13, title: 'Lean: tail recursion + lemma' })}</g>` +
      `<g id="ghost">${t(30 + 16 + 4 * 13 * 0.6, base(84, 1), 'invariant s == tri(i)', { s: 13, m: 1, c: 'a' })}</g>` +
      `<g id="cap">${t(30, 286, 'The invariant became a lemma;\nthe induction became a recursion.', { s: 18, w: 700 })}</g>` +
      `<g id="map"><g>${pill(30, 330, 'loop invariant → lemma', 'a', { s: 13 })}</g><g>${pill(232, 330, 'induction → recursion', 'v', { s: 13 })}</g></g>` +
      `<g id="aside">${t(30, 400, 'Aside: Std.Do / mvcgen brings Hoare-style VC\ngeneration to Lean do-programs.', { s: 13, c: 'd' })}</g>` +
      `</g>` +
      `<g id="mpTitle">${pill(MX - 80, 124, 'Meeting point #3', 'pa', { s: 13, w: 160 })}</g>` +
      nested() +
      `<g id="mpCap">${t(MX, 428, 'Code is already math.\nProving is type-checking.', { a: 'middle', s: 20, w: 700 })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      A.fadeIn(tl, $('#rail'), 0, 0.6);

      // the Verus loop and its invariant come back from F23
      const v = Math.max(0.2, cue.verus);
      tl.from($('#verus'), { x: -300, opacity: 0, duration: 0.8, ease: 'back.out(1.3)' }, v);
      sfx('whoosh', v, 0.7);
      A.draw(tl, $('#ring'), v + 0.9, { d: 0.7 });
      tl.set($('#ghost'), { opacity: 0 }, 0);

      // the same loop, written as a tail-recursive function
      A.fadeIn(tl, [$('#lean > rect'), $('#lean > text:first-child')], cue.go - 0.4, 0.4);
      const ll = $$('#lean text.mono');
      ll.slice(0, 3).forEach((x, i) => A.type(tl, x, cue.go + 0.2 + i * 0.6, { cps: 44 }));
      sfx('type', cue.go + 0.2, 0.5);

      // the invariant lifts out of the loop and lands as the lemma
      const l = at('lemma', cue.lemma, cue.lemma + 0.6);
      tl.set($('#ghost'), { opacity: 1 }, l);
      tl.to($('#ghost'), { x: (318 - 30), y: base(84, 5) - base(84, 1), duration: 1.1, ease: 'power3.inOut' }, l);
      tl.to($('#ghost'), { opacity: 0, duration: 0.3 }, l + 1.1);
      sfx('whoosh', l, 0.6);
      A.type(tl, ll[4], l + 1.05, { cps: 50 });
      A.type(tl, ll[5], at('go', l + 1, l + 2), { cps: 18 });
      sfx('type', l + 0.6, 0.4);
      tl.to($('#ring'), { attr: { 'stroke-dasharray': '5 5' }, opacity: 0.5, duration: 0.3 }, l + 0.2);

      // "=": the invariant became a lemma
      const e = cue.eq;
      A.pop(tl, $('#eq'), e, { ease: 'back.out(3)' });
      sfx('pop', e, 0.7);
      A.fadeUp(tl, $('#cap'), e + 0.4);
      const mp = $$('#map > g');
      tl.from(mp[0], { scale: 0.6, opacity: 0, transformOrigin: '50% 50%', duration: 0.4, ease: 'back.out(2)' }, at('lemma', e, e + 1.2));
      tl.from(mp[1], { scale: 0.6, opacity: 0, transformOrigin: '50% 50%', duration: 0.4, ease: 'back.out(2)' }, at('recursion', e, e + 2.6) - 0.3);
      A.fadeIn(tl, $('#aside'), e + 3, 0.6);

      // Meeting point #3: the program nested inside the theorem inside the proof
      const m = cue.mp;
      tl.to($('#left'), { opacity: 0.45, duration: 0.8 }, m);
      tl.from($('#mpTitle'), { y: -20, opacity: 0, duration: 0.5, ease: 'back.out(2)' }, m + 0.2);
      sfx('chime', m + 0.2, 0.5);
      const n = cue.nest;
      const layer = (sel, at0) => {
        tl.from($(sel), { scale: 0.3, opacity: 0, transformOrigin: '50% 50%', duration: 0.55, ease: 'back.out(1.8)' }, at0);
        sfx('pop', at0, 0.6);
      };
      layer('#mpC', n);
      layer('#mpT', at('theorem', n, n + 1.2));
      layer('#mpP', at('proof', n, n + 2.4));
      A.bob(tl, $('#mpC'), n + 3.2, 4, 2);

      A.fadeUp(tl, $('#mpCap'), cue.caption);
      sfx('shimmer', cue.caption + 0.4, 0.5);
    },
  };
})(window);
