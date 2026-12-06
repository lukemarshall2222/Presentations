/* F15 · Declare before you use */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.FET, { t, term, card, shelf } = D;
  const CTX = O.CTX, RH = 16 * 2.05;

  G.SCENES.F15 = {
    title: 'Declare before you use',
    defaults: { duration: 31.12, cues: { rule: 7.12, build: 13.92, more: 21.04, swap: 24.16 } },
    svg: () =>
      `<g id="st1">${term(150, 60, 'M : σ', { s: 22, a: 'middle', wires: false })}${t(150, 88, 'a term has a type', { a: 'middle', s: 13, c: 'd' })}</g>` +
      `<g id="st2">${term(420, 60, 'σ : ∗', { s: 22, a: 'middle', wires: false })}${t(420, 88, 'σ is a type', { a: 'middle', s: 13, c: 'f' })}</g>` +
      `<g id="cd">${card(520, 115, 440, 130, 'a λ2-context, one declaration at a time', ['∅  is one', 'add  α : ∗  for a new type variable', 'add  x : ρ  once every type variable in ρ', '           is already declared'], 's', { tc: 'f', bs: 14, lh: 19 })}</g>` +
      `<rect id="cdhl" x="528" y="190" width="424" height="44" rx="6" fill="#3fd1c0" fill-opacity=".12" stroke="#3fd1c0" stroke-width="1.5" opacity="0"/>` +
      `<g id="sh">${shelf(60, 120, 300, CTX.map((d, i) => [d, { f: 21 + i }]), { threads: true })}</g>` +
      `<g id="empty">${t(210, 212, '∅', { a: 'middle', s: 34, c: 'd' })}</g>` +
      `<g id="dom">${term(210, 318, 'dom = (α, x, β, y)', { s: 17, a: 'middle', wires: false })}</g>` +
      `<g id="sh2">${shelf(560, 300, 260, [['x : α → α', { f: 31 }], ['α : ∗', { f: 32 }]], { threads: true, title: 'shuffled' })}</g>` +
      `<g id="x">${t(835, 360, '✗', { s: 34, c: 'r', w: 800 })}</g>` +
      `<g id="cap">${t(690, 430, 'x uses α before α exists: not a λ2-context', { a: 'middle', s: 14, c: 'r' })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 31.12;
      const sf = (root, f) => [...$$(`${root} .sf[data-f="${f}"]`)];
      // tag i of the first shelf, and the threads hanging from it
      const tag = i => sf('#sh', 21 + i)[0], threads = i => sf('#sh', 21 + i).slice(1);
      const drawThread = (th, w) => {
        tl.from(th.querySelector('path'), { drawSVG: 0, duration: 0.55, ease: 'power1.inOut' }, w);
        tl.from(th.querySelector('circle'), { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.25, ease: 'back.out(3)' }, w + 0.5);
      };
      const drop = (el, w) => { tl.from(el, { y: -30, opacity: 0, duration: 0.45, ease: 'back.out(1.6)' }, w); sfx('pop', w + 0.1, 0.35); };

      // two kinds of statement
      A.fadeUp(tl, $('#st1'), at('term', 2, 3.52) - 0.2);
      A.fadeUp(tl, $('#st2'), at('something', 4.5, 5.36) - 0.1);
      tl.to($$('#st2 .gl[data-i="4"]'), { scale: 1.5, transformOrigin: '50% 60%', duration: 0.25, yoyo: true, repeat: 1 }, at('type.', 5.5, 6.16));
      sfx('blip', at('type.', 5.5, 6.16), 0.3);

      // step 1: how a λ2-context is built
      const cr = cue.rule;
      A.fadeUp(tl, $('#cd'), cr, { y: 12 });
      sfx('flip', cr, 0.35);
      const dc = at('declared', cr, 11.36);
      tl.to($('#cdhl'), { opacity: 1, duration: 0.35 }, dc - 0.2);
      tl.to($('#cdhl'), { attr: { 'fill-opacity': 0.28 }, duration: 0.35, yoyo: true, repeat: 1 }, at('before', dc, 12));
      tl.to($('#cdhl'), { opacity: 0, duration: 0.4 }, cue.build + 0.6);

      // step 2: start empty, declare α, then x : α → α with its thread up to α
      const cb = cue.build;
      tl.from($$('#sh > rect, #sh > text'), { opacity: 0, y: 10, duration: 0.45 }, cb);
      A.fadeIn(tl, $('#empty'), cb + 0.3, 0.3);
      tl.to($$('#cd text')[1], { fill: '#3fd1c0', duration: 0.25, yoyo: true, repeat: 1 }, at('empty', cb, 14.56));
      const da = at('alpha.', cb, 16.56) - 0.5;
      tl.to($('#empty'), { opacity: 0, scale: 0.5, svgOrigin: '210 200', duration: 0.3 }, da - 0.2);
      drop(tag(0), da);
      tl.to($$('#cd text')[2], { fill: '#3fd1c0', duration: 0.25, yoyo: true, repeat: 1 }, da + 0.1);
      const nx = at('x', da, 18.24) - 0.1;
      drop(tag(1), nx);
      tl.to($$('#cd text')[3], { fill: '#3fd1c0', duration: 0.25, yoyo: true, repeat: 1 }, nx + 0.1);
      drawThread(threads(1)[0], at('alpha', nx, 19.36) - 0.1);
      sfx('snip', at('alpha', nx, 19.36), 0.25);

      // step 3: β, then y using both
      const cm = cue.more;
      drop(tag(2), cm);
      const ny = at('y', cm, 22.4) - 0.15;
      drop(tag(3), ny);
      threads(3).forEach((th, k) => drawThread(th, at('both.', ny, 23.12) - 0.4 + k * 0.2));
      A.fadeUp(tl, $('#dom'), at('both.', ny, 23.12) + 0.3, { y: 8 });

      // step 4: shuffle x above α; the thread points down and is red
      const cs = cue.swap, xt = sf('#sh2', 31)[0], th = sf('#sh2', 31)[1], at2 = sf('#sh2', 32)[0];
      tl.from($$('#sh2 > rect, #sh2 > text'), { opacity: 0, y: 10, duration: 0.4 }, cs - 0.1);
      // the tags arrive in the valid order (α, then x), then trade places
      tl.from(at2, { opacity: 0, duration: 0.3 }, cs);
      tl.from(xt, { opacity: 0, duration: 0.3 }, cs + 0.1);
      const sw = at('above', cs, 25.04) - 0.2;
      tl.fromTo(xt, { y: RH }, { y: 0, duration: 0.7, ease: 'power2.inOut', immediateRender: true }, sw);
      tl.fromTo(at2, { y: -RH }, { y: 0, duration: 0.7, ease: 'power2.inOut', immediateRender: true }, sw);
      tl.to(xt, { x: 100, duration: 0.35, ease: 'power2.out', yoyo: true, repeat: 1 }, sw);
      sfx('flip', sw, 0.4);
      const us = at('using', sw, 26.8);
      // (a dashed thread: grow it from the x tag rather than drawSVG, which would wipe its dashes)
      tl.from(th.querySelector('path'), { opacity: 0, scaleY: 0, svgOrigin: '594 348', duration: 0.6, ease: 'power2.out' }, us - 0.2);
      tl.from(th.querySelector('circle'), { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.25 }, us + 0.35);
      const ex = at('exist', us, 28.12);
      A.shake(tl, th, ex - 0.1, 3);
      sfx('snip', ex - 0.1, 0.45);
      A.pop(tl, $('#x'), ex, { d: 0.45 });
      A.shake(tl, $('#x'), ex + 0.45, 4);
      sfx('zap', ex + 0.05, 0.35);
      A.fadeUp(tl, $('#cap'), at("That's", ex, 29.12) - 0.1, { y: 8 });

      // gentle life
      A.bob(tl, $('#st2'), 7.2, 6.4, 2);
      A.pulse(tl, threads(1)[0].querySelector('circle'), 20.2, 3.6, { to: 0.4 });
      A.pulse(tl, $('#dom'), 24.4, 6.4, { to: 0.6 });
      tl.to({}, { duration: 0.01 }, dur + 0.3);
    },
  };
})(window);
