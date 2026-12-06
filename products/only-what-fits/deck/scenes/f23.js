/* F23 · Type checking */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.OWF, { t, term, flags, check } = D;
  const GOAL = O.CHK_CTX + ' ⊢ ' + O.CHK + ' : γ → β';
  const M1 = 'λz : β. λu : γ. z : β → γ → β', M2 = 'yx : β';
  const LX = 174, Y1 = 358, Y2 = 399, CW = 15 * 0.6;
  // an amber goal still owed: the line with its type as "?"
  const ghost = (id, src, y, n) => `<g id="${id}">${term(LX, y, src, { s: 15, wires: false, mark: { [[...src].length - 1]: 'a' } })}` +
    t(96, y, n, { s: 13, c: 'd', a: 'end', m: 1 }) + '</g>';
  const B1 = LX + (M1.indexOf(': β →') + 2.5) * CW, B2 = LX + 5.5 * CW;

  G.SCENES.F23 = {
    title: 'Type checking',
    defaults: { duration: 25.76, cues: { split: 3.52, arg: 10.4, fun: 15.36, fit: 19.28 } },
    svg: () =>
      `<g id="goal">${t(110, 50, 'goal:', { s: 14, c: 'a', w: 700, a: 'end' })}${term(122, 50, GOAL, { s: 15, wires: false })}</g>` +
      `<g id="fl">${flags(110, 112, [{ flag: 'x : α → α', n: '(a)', f: 1 }, { flag: 'y : (α → α) → β', n: '(b)', f: 2 }, { flag: 'z : β', n: '(c)', f: 31 }, { flag: 'u : γ', n: '(d)', f: 32 },
        { line: 'z : β', n: '(1)', why: '(var) on (c)', f: 33 }, { close: 1 }, { line: 'λu : γ. z : γ → β', n: '(2)', why: '(abst) on (1)', whyc: 'b', f: 34 }, { close: 1 },
        { line: M1, n: '(m₁)', why: '(abst) on (2)', whyc: 'b', f: 35 }, { line: M2, n: '(m₂)', why: '(appl) on (b), (a)', whyc: 'a', f: 20 },
        { line: O.CHK + ' : γ → β', n: '(n)', why: '(appl) on (m₁), (m₂)   (?)', whyc: 'a', f: 10 }], { s: 15, lh: 41, whyX: 975 })
        .replace('   (?)</text>', '   <tspan id="owe" fill-opacity="1">(?)</tspan></text>')}</g>` +
      ghost('g1', 'λz : β. λu : γ. z : ?', Y1, '(m₁)') + ghost('g2', 'yx : ?', Y2, '(m₂)') +
      `<path id="match" d="M${B2} 386 C${B2 + 20} 368 ${B1 - 30} 382 ${B1} 364" fill="none" stroke="#ffbf5e" stroke-width="2"/>` +
      `<g id="fit">${t(975, 500, 'the (?): the function wants a β, and yx is a β', { s: 15, c: 'g', a: 'end', w: 700 })}</g>` +
      `<g id="tick">${check(540, 444, 'g', 24)}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 25.76, sf = k => $(`#fl .sf[data-f="${k}"]`), sfa = k => $$(`#fl .sf[data-f="${k}"]`);
      // the goal judgement types itself; its context becomes the two standing flags
      A.typeTerm(tl, $('#goal'), 0.2, { per: 0.018 });
      sfx('type', 0.2, 0.3);
      A.steps(tl, $('#fl'), { 1: 1.6, 2: 1.95 });

      // split: the bottom line, then two amber goals rise from it, and the owed (?) note
      const sp = cue.split;
      A.fadeUp(tl, sf(10), sp + 0.1);
      tl.from($('#owe'), { attr: { 'fill-opacity': 0 }, duration: 0.01 }, at("note:", 3.52, 7.36) - 0.05);
      const sl = at('split', sp, 5.76);
      tl.from($('#g1'), { y: Y2 - Y1 + 41, opacity: 0, duration: 0.55, ease: 'power2.out' }, sl);
      tl.from($('#g2'), { y: 41, opacity: 0, duration: 0.55, ease: 'power2.out' }, sl + 0.2);
      sfx('whoosh', sl, 0.3);
      const nt = at('note:', sp, 7.36);
      tl.fromTo($('#owe'), { attr: { fill: '#ffbf5e' } }, { attr: { fill: '#ffffff' }, duration: 0.2, yoyo: true, repeat: 3 }, nt);
      sfx('blip', nt, 0.4);
      tl.to($('#owe'), { attr: { 'fill-opacity': 0.4 }, duration: 0.8, ease: 'sine.inOut', yoyo: true, repeat: 17 }, nt + 1);
      A.bob(tl, $('#g1'), sl + 0.8, cue.fun - sl - 1.2, 2);

      // the argument: yx from the flags (b) and (a); the ? becomes β
      const ag = cue.arg, yx = at('y', ag, 11.44);
      const fr = k => sf(k).querySelector('rect');
      tl.to([fr(2), fr(1)], { attr: { stroke: '#ffbf5e' }, duration: 0.25, stagger: 0.3, yoyo: true, repeat: 1 }, yx);
      const bt = at('beta.', ag, 14.52);
      tl.to($('#g2'), { opacity: 0, duration: 0.35 }, bt - 0.3);
      tl.from(sf(20), { opacity: 0, duration: 0.35 }, bt - 0.3);
      tl.from(sf(20).querySelector('.gl[data-i="5"]'), { scale: 0, svgOrigin: `${B2} ${Y2 - 5}`, duration: 0.4, ease: 'back.out(3)' }, bt - 0.1);
      sfx('pop', bt, 0.4);

      // the function: two (abst) steps under flags z : β and u : γ
      const fn = cue.fun;
      A.fadeUp(tl, sfa(31), at('beta', fn, 16.52) - 0.15);
      A.fadeUp(tl, sfa(32), at('gamma,', fn, 17.2) - 0.15);
      A.fadeUp(tl, sfa(33), at('gamma,', fn, 17.2) + 0.25);
      A.fadeUp(tl, sfa(34), at('gamma,', fn, 17.2) + 0.6);
      sfx('flip', at('beta', fn, 16.52), 0.35);
      const rb = at('beta.', fn, 18.4);
      tl.to($('#g1'), { opacity: 0, duration: 0.35 }, rb - 0.4);
      tl.from(sf(35), { opacity: 0, duration: 0.35 }, rb - 0.4);
      tl.from([...sf(35).querySelectorAll('.gl')].filter(g => +g.dataset.i >= M1.indexOf(': β →') + 2), { opacity: 0, y: -8, duration: 0.3, stagger: 0.05 }, rb - 0.2);
      sfx('pop', rb, 0.35);

      // fit: the wanted β and the given β glow; the match is drawn; the (?) is discharged
      const ft = cue.fit, w1 = at('beta,', ft, 20.92), w2 = at('beta.', ft, 22.56);
      const g1 = sf(35).querySelector(`.gl[data-i="${M1.indexOf(': β →') + 2}"]`), g2 = sf(20).querySelector('.gl[data-i="5"]');
      tl.to(g1, { attr: { fill: '#ffbf5e' }, scale: 1.4, svgOrigin: `${B1} ${Y1 - 5}`, duration: 0.3, yoyo: true, repeat: 1 }, w1 - 0.1);
      tl.to(g2, { attr: { fill: '#ffbf5e' }, scale: 1.4, svgOrigin: `${B2} ${Y2 - 5}`, duration: 0.3, yoyo: true, repeat: 1 }, w2 - 0.1);
      A.draw(tl, $('#match'), w2 + 0.2, { d: 0.5 });
      const fits = at('fits.', ft, 23.6);
      tl.to($('#match'), { attr: { stroke: '#5fd99a' }, duration: 0.3 }, fits - 0.1);
      tl.to($('#owe'), { attr: { fill: '#5fd99a' }, duration: 0.3 }, fits - 0.1);
      tl.from($('#tick'), { scale: 0, opacity: 0, svgOrigin: '540 436', duration: 0.45, ease: 'back.out(3)' }, fits - 0.1);
      sfx('ding', fits - 0.05, 0.5);
      A.fadeUp(tl, $('#fit'), fits + 0.1);
      const hd = at('holds.', ft, 24.96);
      tl.to($$('#goal .gl'), { attr: { fill: '#5fd99a' }, duration: 0.3, yoyo: true, repeat: 1, stagger: 0.008 }, hd - 0.5);
      A.bob(tl, $('#tick'), fits + 0.6, dur - fits - 0.6, 2);
      tl.to({}, { duration: 0.01 }, dur + 1);
    },
  };
})(window);
