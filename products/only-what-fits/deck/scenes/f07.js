/* F07 · What types mean */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, badge, box } = D;

  G.SCENES.F07 = {
    title: 'What types mean',
    defaults: { duration: 24.24, cues: { arrow: 6.24, sets: 16.84 } },
    svg: () =>
      `<g id="b1">${badge(330, 70, 'nat', { s: 22 })}</g><g id="b2">${badge(500, 70, 'list', { s: 22 })}</g><g id="b3">${badge(670, 70, 'bool', { s: 22 })}</g>` +
      `<g id="bt">${t(500, 120, 'basic types', { a: 'middle', s: 14, c: 'd' })}</g>` +
      `<g id="f1">${badge(270, 190, 'nat → real', { s: 22 })}</g>` +
      `<g id="f1c">${t(270, 232, 'every function from naturals to reals', { a: 'middle', s: 14, c: 'd' })}</g>` +
      `<g id="f2">${badge(700, 190, '(nat → int) → (int → nat)', { s: 22 })}</g>` +
      `<g id="f2c">${t(700, 232, 'takes a function, returns a function', { a: 'middle', s: 14, c: 'd' })}</g>` +
      `<g id="pn">${box(120, 290, 320, 200, 'p', { fo: 0.06 })}${t(280, 395, 'ℕ', { a: 'middle', s: 72, c: 'p', w: 700 })}</g>` +
      `<g id="pnc">${t(280, 460, 'a set: mathematics', { a: 'middle', s: 16, c: 'p' })}</g>` +
      `<g id="vs">${t(500, 400, 'vs', { a: 'middle', s: 22, c: 'd', w: 700 })}</g>` +
      `<g id="pt">${box(560, 290, 320, 200, 't', { fo: 0.06 })}${t(720, 392, 'nat', { a: 'middle', s: 52, c: 't', w: 700, m: 1 })}</g>` +
      `<g id="ptc">${t(720, 460, 'a type: how a program codes it', { a: 'middle', s: 16, c: 't' })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 24.24;
      // basic types, each as it is named
      A.fadeUp(tl, $('#bt'), 0.4, { y: 6 });
      const pops = [['#b3', at('basic', 0, 1.72)], ['#b1', at('nat', 2, 3.12)], ['#b2', at('list.', 4, 5.2)]];
      pops.forEach(([id, tt]) => { A.pop(tl, $(id), tt - 0.1, { from: 0.4 }); sfx('pop', tt, 0.35); });
      A.bob(tl, $$('#b1, #b2, #b3'), 5.8, 9.8, 2);

      // arrow types: sets of functions
      const ar = cue.arrow;
      const n1 = at('nat', ar, 8.96);
      tl.from($('#f1 rect'), { scaleX: 0, transformOrigin: '50% 50%', opacity: 0, duration: 0.4, ease: 'power2.out' }, ar);
      tl.from($$('#f1 .gl'), { opacity: 0, duration: 0.01, stagger: 0.06 }, ar + 0.3);
      sfx('pop', ar, 0.35);
      // "nat to real": the badge reads itself out; the nat badge above answers as its name is reused
      tl.to($$('#f1 .gl'), { attr: { fill: '#ebe7e0' }, duration: 0.25, stagger: 0.08, yoyo: true, repeat: 1 }, n1);
      tl.to($('#b1 rect'), { attr: { 'fill-opacity': 0.4 }, duration: 0.3, yoyo: true, repeat: 1 }, n1);
      A.fadeUp(tl, $('#f1c'), at('every', n1, 10.32), { y: 6 });
      const tk = at('take', n1, 14.16);
      tl.from($('#f2 rect'), { scaleX: 0, transformOrigin: '50% 50%', opacity: 0, duration: 0.4, ease: 'power2.out' }, at('arrow', n1, 13.44) - 0.1);
      tl.from($$('#f2 .gl'), { opacity: 0, duration: 0.01, stagger: 0.04 }, at('arrow', n1, 13.44) + 0.2);
      sfx('type', at('arrow', n1, 13.44) + 0.2, 0.3);
      // the input is itself a function: (nat → int) lights up
      const inp = $$('#f2 .gl').filter(g => +g.dataset.i <= 10);
      tl.to(inp, { attr: { fill: '#ebe7e0' }, duration: 0.3, yoyo: true, repeat: 3 }, at('input.', tk, 15.36) - 0.4);
      A.fadeUp(tl, $('#f2c'), tk + 0.3, { y: 6 });
      A.bob(tl, $$('#f1, #f2'), 16, 8.2, 2);

      // sets vs types
      const s = cue.sets;
      const st = at('set', s, 18.6);
      A.pop(tl, $('#pn'), st - 0.2, { from: 0.7 });
      sfx('pop', st, 0.35);
      A.fadeUp(tl, $('#pnc'), at('mathematics;', st, 21.12) - 0.4, { y: 6 });
      A.fadeIn(tl, $('#vs'), at('mathematics;', st, 21.12) + 0.4);
      const nt = at('nat', st, 22.24);
      A.pop(tl, $('#pt'), nt - 0.15, { from: 0.7 });
      sfx('pop', nt, 0.35);
      A.fadeUp(tl, $('#ptc'), at('program', nt, 23.32) - 0.2, { y: 6 });
      tl.to($$('#pn text'), { scale: 1.06, transformOrigin: '50% 50%', duration: 0.8, yoyo: true, repeat: 3, ease: 'sine.inOut' }, st + 0.6);
      tl.to({}, { duration: 0.01 }, dur + 1.2);
    },
  };
})(window);
