/* F13 · The roof */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.TFT, { t, pill, tower } = D;
  const CH = [['∗', 'q', 'star'], ['x', 'd', 'variable'], ['A → B', 't', 'arrow'], ['M N', 'a', 'application'], ['λx : A. M', 'b', 'lambda']];

  G.SCENES.F13 = {
    title: 'The roof',
    defaults: { duration: 25.52, cues: { why: 9.92, roof: 23.52 } },
    svg: () =>
      [1, 2, 3, 4].map(n => `<g id="fl${n}">${tower(40, 70, { w: 300, fh: 80, only: [n] })}</g>`).join('') +
      `<g id="ab">${t(190, 58, '?', { a: 'middle', s: 26, c: 'a', w: 800 })}</g>` +
      `<g id="roof"><path d="M30 70 L190 30 L350 70" fill="none" stroke="${D.col('q')}" stroke-width="3" stroke-linejoin="round"/></g>` +
      `<g id="q1">${O.ty(500, 120, '□ : ?', { s: 30 })}</g><g id="x1">${O.no(620, 120, 30)}</g>` +
      `<g id="q2">${O.ty(500, 190, 'M → □ : ?', { s: 30 })}</g><g id="x2">${O.no(700, 190, 30)}</g>` +
      `<g id="wh">${t(400, 280, 'what every rule concludes about:', { s: 15, c: 'd' })}</g>` +
      CH.map(([l, c], i) => `<g id="ch${i}">${O.chip(400 + (i % 3) * 190, 300 + Math.floor(i / 3) * 46, 170, l, c)}</g>`).join('') +
      `<g id="ch5">${pill(780, 346, 'passed through', 's', { s: 15, w: 170 })}</g>` +
      `<g id="nv">${t(400, 420, 'never', { s: 20, c: 'r', w: 800 })}${O.ty(470, 421, '□', { s: 22 })}</g>` +
      `<g id="ff">${t(670, 480, 'four floors, and a roof', { a: 'middle', s: 22, c: 'q', w: 700 })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 25.52;
      // the tower, small; is there a floor above □?
      [1, 2, 3, 4].forEach((n, i) => tl.from($(`#fl${n}`), { y: -30, opacity: 0, duration: 0.4, ease: 'power2.out' }, 0.1 + i * 0.12));
      sfx('whoosh', 0.1, 0.3);
      const fl = at('floor', 0, 0.64), no = at('no', 1.5, 2.4);
      A.pop(tl, $('#ab'), fl, { d: 0.4 });
      A.pulse(tl, $('#ab'), fl + 0.4, 1.6, { to: 0.4 });
      tl.to($('#ab text'), { fill: D.col('r'), duration: 0.15 }, no - 0.1);
      tl.to($('#ab'), { opacity: 0, y: -10, duration: 0.35 }, no + 0.2);
      // □ : ? has no answer, and neither does M → □ : ?
      A.fadeUp(tl, $('#q1'), at('box', 0, 1.44) - 0.3, { d: 0.45 });
      A.pop(tl, $('#x1'), no, { d: 0.4 });
      sfx('zap', no, 0.4);
      const m = at('m', no, 7.04), ki = at('kind', m, 8.56);
      A.fadeUp(tl, $('#q2'), m - 0.5, { d: 0.45 });
      A.pop(tl, $('#x2'), ki, { d: 0.4 });
      sfx('zap', ki, 0.35);
      A.pulse(tl, $('#fl4 rect'), no + 0.8, cue.why - no - 1, { to: 0.5 });

      // why: what every rule concludes about, chip by chip
      const w = cue.why;
      A.fadeUp(tl, $('#wh'), w, { y: 8, d: 0.45 });
      sfx('flip', w, 0.3);
      const ct = CH.map(([, , word], i) => at(word, w, 13.6 + i));
      ct.push(at('passes', w, 18.48));
      ct.forEach((tt, i) => {
        A.pop(tl, $(`#ch${i}`), tt - 0.1, { from: 0.6, d: 0.4 });
        sfx('pop', tt, 0.25);
      });
      const nn = at('none', w, 21.28);
      A.fadeUp(tl, $('#nv'), nn, { y: 8, d: 0.4 });
      tl.to($$('#nv .gl'), { scale: 1.5, transformOrigin: '50% 50%', duration: 0.2, yoyo: true, repeat: 1 }, at('box', nn, 22.16));
      sfx('snip', at('box', nn, 22.16), 0.35);
      A.pulse(tl, [$('#x1'), $('#x2')], w + 0.6, ct[0] - w - 0.6, { to: 0.45 });
      A.pulse(tl, $$('[id^="ch"]'), ct[5] + 0.5, cue.roof - ct[5] - 0.6, { to: 0.6 });

      // four floors, and a roof
      const r = cue.roof;
      A.draw(tl, $('#roof path'), r, { d: 0.8, ease: 'power2.inOut' });
      sfx('chime', r + 0.1, 0.4);
      A.fadeUp(tl, $('#ff'), at('roof', r, 24.88) - 0.6, { y: 8, d: 0.5 });
      tl.to($('#roof path'), { attr: { 'stroke-width': 4.5 }, duration: 0.3, yoyo: true, repeat: 1 }, r + 0.9);
    },
  };
})(window);
