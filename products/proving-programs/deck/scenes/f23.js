/* F23 · Cutting the loop open (Verus) */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, rail, dice, cardT, arrG } = D;
  const DROP = 130; // the loop starts this far down, centred, then rises once cut open

  G.SCENES.F23 = {
    title: 'Cutting the loop open',
    defaults: { duration: 31, cues: { ring: 1.5, cut: 4, entry: 6, pres: 9, dice: 10, exit: 17, small: 22, caption: 26 } },
    svg: () =>
      `<g id="rail">${rail(G.RAIL[5], 4)}</g>` +
      `<g id="loop"><rect id="ring" x="318" y="62" width="364" height="86" rx="12" fill="none" stroke="#ffbf5e" stroke-width="2.5"/>` +
      box(330, 72, 340, 66, 'b', { l: 'while i < n { i += 1; s += i; }', ls: 15, lm: 1 }) +
      `<g id="inv">${t(500, 174, 'invariant  i ≤ n ∧ s = tri(i)', { a: 'middle', s: 15, c: 'a', m: 1 })}</g></g>` +
      `<g id="scis">${t(0, 0, '✂', { a: 'middle', s: 30, c: 'r' })}</g>` +
      arrG('a1', 400, 186, 170, 218, 'a') + arrG('a2', 500, 188, 500, 218, 'a') + arrG('a3', 600, 186, 830, 218, 'a') +
      cardT('c1', 25, 222, 290, 150, '1 · Entry', ['s = 0, i = 0', '⟹ invariant']) +
      cardT('c2', 355, 222, 290, 150, '2 · Preservation', ['havoc i, s (any state)', 'assume inv ∧ i < n', 'run the body once', 'assert inv']) +
      `<g id="dice">${dice(612, 248)}</g>` +
      cardT('c3', 685, 222, 290, 150, '3 · Exit', ['inv ∧ ¬(i < n)', '⟹ postcondition']) +
      cardT('s1', 25, 394, 465, 72, 'Overflow check', ['s + i ≤ 4,294,967,295 at s += i']) +
      cardT('s2', 510, 394, 465, 72, 'Termination', ['n − i decreases each pass']) +
      `<g id="cap">${t(500, 512, 'One arbitrary iteration stands in for all of them.', { a: 'middle', s: 22, w: 700 })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const loop = $('#loop');
      A.fadeIn(tl, $('#rail'), 0, 0.6);
      tl.set(loop, { y: DROP }, 0);
      A.pop(tl, loop.querySelector('rect:nth-of-type(2)'), 0.2, { from: 0.6 });
      tl.from(loop.querySelector('text'), { opacity: 0, duration: 0.4 }, 0.45);

      // the invariant wraps the loop
      A.draw(tl, $('#ring'), cue.ring, { d: 1 });
      A.type(tl, $('#inv text'), cue.ring + 0.9, { cps: 40 });
      sfx('type', cue.ring + 0.9, 0.5);

      // scissors snip along the ring, then the loop rises to make room
      const c = cue.cut;
      tl.fromTo($('#scis'), { x: 296, y: 62 + DROP + 8, opacity: 0 }, { opacity: 1, duration: 0.2 }, c);
      tl.to($('#scis'), { x: 704, duration: 0.8, ease: 'power1.inOut' }, c + 0.15);
      sfx('snip', c + 0.35);
      sfx('whoosh', c + 1.0, 0.6);
      tl.to($('#scis'), { opacity: 0, duration: 0.2 }, c + 0.95);
      tl.to($('#ring'), { strokeDasharray: '6 5', duration: 0.01 }, c + 0.95);
      tl.to(loop, { y: 0, duration: 0.9, ease: 'power3.inOut' }, c + 1.0);
      ['#a1', '#a2', '#a3'].forEach((s, i) => A.arrow(tl, $(s), c + 1.8 + i * 0.12, 0.4));

      // cards fly out of the loop
      const card = (id, at0) => tl.from($(id), { scale: 0.15, opacity: 0, y: -90, transformOrigin: '50% 0%', duration: 0.6, ease: 'back.out(1.6)' }, at0);
      card('#c1', cue.entry);
      sfx('whoosh', cue.entry, 0.7);
      $$('#c1 .ln text').forEach((x, i) => A.type(tl, x, cue.entry + 0.6 + i * 0.6));

      card('#c2', cue.pres);
      sfx('whoosh', cue.pres, 0.7);
      const dz = $('#dice');
      A.pop(tl, dz, cue.dice, { d: 0.3 });
      sfx('dice', cue.dice + 0.05);
      tl.to(dz, { rotation: 720, transformOrigin: '50% 50%', duration: 1.1, ease: 'power3.out' }, cue.dice + 0.1);
      tl.to(dz, { y: -18, duration: 0.25, yoyo: true, repeat: 3, ease: 'power1.out' }, cue.dice + 0.1);
      const pl = $$('#c2 .ln text');
      const when = [cue.dice + 0.2, at('assume', cue.dice, cue.dice + 1.8), at('run', cue.dice, cue.dice + 3.6), at('check', cue.dice, cue.dice + 5)];
      pl.forEach((x, i) => A.type(tl, x, when[i]));

      card('#c3', cue.exit);
      sfx('whoosh', cue.exit, 0.7);
      $$('#c3 .ln text').forEach((x, i) => A.type(tl, x, cue.exit + 0.6 + i * 0.9));

      // the two small obligations slide up
      ['#s1', '#s2'].forEach((s, i) => {
        tl.from($(s), { y: 70, opacity: 0, duration: 0.6, ease: 'back.out(1.4)' }, cue.small + i * 0.9);
        sfx('pop', cue.small + i * 0.9, 0.6);
        A.type(tl, $(`${s} .ln text`), cue.small + i * 0.9 + 0.4);
      });

      // caption, and every obligation card pulses once
      A.fadeUp(tl, $('#cap'), cue.caption);
      sfx('chime', cue.caption + 0.8, 0.7);
      tl.to(['#c1', '#c2', '#c3', '#s1', '#s2'].map(s => $(`${s} > rect`)), { attr: { 'stroke-width': 4.5 }, duration: 0.25, yoyo: true, repeat: 1, stagger: 0.12 }, cue.caption + 0.8);
    },
  };
})(window);
