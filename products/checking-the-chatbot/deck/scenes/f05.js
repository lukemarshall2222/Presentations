/* F05 · What a guardrail should optimise */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, pill, line, you } = D;

  G.SCENES.F05 = {
    title: 'What a guardrail should optimise',
    defaults: { duration: 20.48, cues: { tip: 8.72, exits: 14.08 } },
    svg: () =>
      `<g id="ful"><polygon points="500,300 470,360 530,360" fill="#343a46"/></g>` +
      `<g id="lvl">${line(290, 300, 700, 300, 'k', { dash: 1 })}</g>` +
      `<g id="pl">${pill(120, 70, 'never wrongly approve', 'r', { s: 16 })}</g>` +
      `<g id="vs">${t(500, 92, 'vs', { a: 'middle', s: 16, c: 'd' })}</g>` +
      `<g id="pr">${pill(640, 70, 'always approve when right', 'g', { s: 16 })}</g>` +
      // the beam pivots about (500, 300); each pan hangs from a beam end and counter-rotates to stay upright
      `<g id="beam">${line(250, 300, 750, 300, 'i', { sw: 4 })}` +
      `<circle cx="250" cy="300" r="4" fill="#ebe7e0"/><circle cx="750" cy="300" r="4" fill="#ebe7e0"/>` +
      `<g id="panL"><g class="w">${line(250, 302, 250, 316, 'd', { sw: 2 })}${box(200, 316, 100, 70, 'r', { fo: 0.35, l: 'false Valid', ls: 13 })}</g></g>` +
      `<g id="panR"><g class="w">${line(750, 302, 750, 316, 'd', { sw: 2 })}${box(714, 316, 72, 34, 'g', { fo: 0.25, l: 'missed', ls: 12 })}</g></g></g>` +
      `<circle id="piv" cx="500" cy="300" r="6" fill="#16181d" stroke="#8b919c" stroke-width="2.5"/>` +
      `<g id="hv">${t(220, 470, 'heavy', { a: 'middle', s: 14, c: 'r', w: 700 })}</g>` +
      `<g id="lt">${t(820, 214, 'light', { a: 'middle', s: 14, c: 'g', w: 700 })}</g>` +
      `<g id="nv">${t(500, 420, 'a "not Valid" goes to…', { a: 'middle', s: 15, c: 'd' })}</g>` +
      D.arrG('a1', 470, 434, 400, 480, 'a') + `<g id="rv">${t(380, 506, 'revise the answer', { a: 'end', s: 16, c: 'a', w: 700 })}</g>` +
      D.arrG('a2', 530, 434, 600, 480, 'i') + `<g id="ps"><g class="fig">${you(640, 500, { k: 0.55 })}</g>${t(670, 506, 'a person', { s: 16, w: 700 })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 20.48;
      const beam = $('#beam'), pans = [$('#panL'), $('#panR')];
      // tilt the beam to angle a (degrees); pans counter-rotate about their hooks so they hang straight
      const tilt = (a, when, d, ease = 'sine.inOut') => {
        tl.to(beam, { rotation: a, svgOrigin: '500 300', duration: d, ease }, when);
        tl.to(pans[0], { rotation: -a, svgOrigin: '250 300', duration: d, ease }, when);
        tl.to(pans[1], { rotation: -a, svgOrigin: '750 300', duration: d, ease }, when);
      };

      // a level balance and two goals
      tl.from($('#ful'), { y: 30, opacity: 0, duration: 0.5, ease: 'back.out(2)' }, 0.1);
      tl.from($('#beam > line'), { drawSVG: '50% 50%', duration: 0.6, ease: 'power2.out' }, 0.3);
      tl.from($$('#beam > circle'), { scale: 0, transformOrigin: '50% 50%', duration: 0.3, ease: 'back.out(3)' }, 0.8);
      A.pop(tl, $('#piv'), 0.4);
      A.fadeIn(tl, $('#lvl'), 0.9, 0.4);
      const tw = at('two', 0, 1.04);
      A.pop(tl, $('#pl'), tw, { from: 0.5 });
      A.pop(tl, $('#pr'), tw + 0.2, { from: 0.5 });
      sfx('pop', tw, 0.45);
      // "they pull against each other": a tug of war, and the beam wavers
      const pu = at('pull', tw, 2.4);
      A.fadeIn(tl, $('#vs'), pu, 0.3);
      tl.to($('#pl'), { x: -14, duration: 0.25, yoyo: true, repeat: 3, ease: 'sine.inOut' }, pu);
      tl.to($('#pr'), { x: 14, duration: 0.25, yoyo: true, repeat: 3, ease: 'sine.inOut' }, pu);
      tilt(-2.5, pu, 0.5); tilt(2.5, pu + 0.5, 0.7); tilt(-1.5, pu + 1.2, 0.7); tilt(0, pu + 1.9, 0.6);
      // each goal flashes as it is named
      const nv = at('never', pu, 4.08), al = at('always', nv, 6.08);
      tl.to($('#pl rect'), { attr: { 'fill-opacity': 0.45 }, duration: 0.3, yoyo: true, repeat: 1 }, nv);
      tl.to($('#pr rect'), { attr: { 'fill-opacity': 0.45 }, duration: 0.3, yoyo: true, repeat: 1 }, al);
      tilt(-1.5, nv, 0.6); tilt(1.5, al, 0.6); tilt(0, al + 0.9, 0.7);

      // a false "yes" is heavy: the red weight hangs on and the beam tips hard
      const fy = at('false', cue.tip, 8.96);
      tl.from($('#panL .w'), { scaleY: 0, opacity: 0, svgOrigin: '250 302', duration: 0.45, ease: 'back.out(1.6)' }, fy);
      sfx('chomp', fy + 0.1, 0.5);
      tilt(-12, fy + 0.4, 1.3, 'elastic.out(1, 0.45)');
      sfx('whoosh', fy + 0.4, 0.45);
      A.pop(tl, $('#hv'), fy + 0.9, { from: 0.5 });
      // a cautious "can't confirm" is light: the green weight barely moves it
      const ca = at('cautious', fy, 11.36);
      tl.from($('#panR .w'), { scaleY: 0, opacity: 0, svgOrigin: '750 302', duration: 0.4, ease: 'back.out(1.6)' }, ca);
      sfx('tick', ca + 0.1, 0.5);
      tilt(-10.5, ca + 0.3, 0.25, 'power2.out'); tilt(-12, ca + 0.55, 0.5, 'bounce.out');
      A.pop(tl, $('#lt'), ca + 0.5, { from: 0.5 });

      // two exits for a "not Valid"
      const ex = at('not', cue.exits, 14.48);
      A.fadeUp(tl, $('#nv'), ex - 0.2);
      sfx('whoosh', ex, 0.3);
      const rv = at('revised...', ex, 17.52);
      A.arrow(tl, $('#a1'), rv - 0.3);
      A.fadeUp(tl, $('#rv'), rv, { y: 8 });
      sfx('snip', rv, 0.4);
      const hd = at('handed', rv, 19.2);
      A.arrow(tl, $('#a2'), hd - 0.2);
      A.pop(tl, $('#ps .fig'), hd + 0.15, { from: 0.3 });
      A.fadeUp(tl, $('#ps text'), hd + 0.4, { y: 8 });
      sfx('pop', hd + 0.2, 0.45);

      // idle: the tipped beam settles with a slow sway; the goals breathe
      for (let s = ca + 1.4; s + 2.4 < dur; s += 2.4) { tilt(-11, s, 1.2); tilt(-12, s + 1.2, 1.2); }
      A.bob(tl, [$('#pl'), $('#pr')], 3.2, 5, 2);
      tl.to($('#ps .fig'), { y: -6, duration: 0.2, yoyo: true, repeat: 3, ease: 'power1.out' }, hd + 0.8);
    },
  };
})(window);
