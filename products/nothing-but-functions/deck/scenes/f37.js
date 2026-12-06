/* F37 · Booleans, and recursion */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, line, term } = D;
  const FAC = 'fac x =β if (iszero x) then 1 else mult x (fac (pred x))';
  const fx = i => term.at(60, FAC, i, 18);
  // the Ledger, drawn as D.ledger does, with every item in its own group (class li, data-side g|b)
  function ledgerG(x, y, w, h, good, bad, o = {}) {
    const s = o.s || 14, lh = o.lh || s * 1.75, half = w / 2;
    let out = `<g class="lframe">${box(x, y, w, h, 'k', { fo: 0.05, fill: '#1b1f27' })}${line(x + half, y + 14, x + half, y + h - 14, 'k')}</g>` +
      `<g class="lhead">${t(x + 18, y + 30, 'what we gained', { s: 15, c: 'g', w: 800 })}${t(x + half + 18, y + 30, 'what went wrong', { s: 15, c: 'r', w: 800 })}</g>`;
    const item = (txt, i, xx, c, mk, side) => `<g class="li" data-side="${side}">` + t(xx, y + 60 + i * lh, mk, { s, c, w: 800 }) + t(xx + s * 1.2, y + 60 + i * lh, txt, { s, c: 'i' }) + '</g>';
    let gi = 0, bi = 0;
    good.forEach(it => { out += item(it, gi, x + 18, 'g', '+', 'g'); gi += it.split('\n').length; });
    bad.forEach(it => { out += item(it, bi, x + half + 18, 'r', '−', 'b'); bi += it.split('\n').length; });
    return out;
  }
  // a Ledger item arrives: slides in, its mark pops, its text flashes its column's colour
  const enter = (tl, el, when, sfx) => {
    const good = el.dataset.side === 'g', [mk, tx] = el.querySelectorAll('text');
    tl.from(el, { x: -24, opacity: 0, duration: 0.45, ease: 'power2.out' }, when);
    tl.from(mk, { scale: 2.2, transformOrigin: '50% 50%', duration: 0.4, ease: 'back.out(3)' }, when + 0.1);
    tl.fromTo(tx, { attr: { fill: good ? '#5fd99a' : '#ff6b6b' } }, { attr: { fill: '#ebe7e0' }, duration: 1.2, ease: 'power1.in', immediateRender: false }, when + 0.3);
    sfx(good ? 'chime' : 'stamp', when + 0.1, good ? 0.35 : 0.3);
  };
  // idle loops: an odd number of repeats, so a yoyo ends where it started
  const odd = (len, p) => { const n = Math.max(1, Math.floor(len / p)); return (n % 2 ? n : n - 1) * p + 0.01; };

  G.SCENES.F37 = {
    title: 'Booleans, and recursion',
    defaults: { duration: 32.88, cues: { iszero: 10, fac: 12.16, ledger: 20.64 } },
    svg: () => `<g id="fe">${t(970, 30, 'from the exercises', { a: 'end', s: 12, c: 'd', it: 1 })}</g>` +
      `<g id="tl">${t(60, 80, 'true  :=', { s: 20, m: 1 })}</g><g id="tt">${term(200, 80, 'λxy. x', { s: 22 })}</g><g id="tp">${t(400, 80, 'pick the first', { s: 15, c: 'd' })}</g>` +
      `<g id="fl">${t(60, 125, 'false :=', { s: 20, m: 1 })}</g><g id="ft">${term(200, 125, 'λxy. y', { s: 22 })}</g><g id="fp">${t(400, 125, 'pick the second', { s: 15, c: 'd' })}</g>` +
      `<g id="ite">${t(600, 80, 'if x then u else v:', { s: 15, c: 'd' })}</g><g id="itt">${term(600, 125, 'λx. xuv', { s: 22 })}</g>` +
      `<g id="isz">${t(60, 185, 'iszero :=', { s: 20, m: 1 })}${term(200, 185, 'λz. z(λx. false)true', { s: 22 })}</g>` +
      `<g id="fbox">${box(40, 220, 920, 120, 'a', { fo: 0.05 })}</g>` +
      `<g id="both">${[0, FAC.indexOf('(fac') + 1].map(i => `<line x1="${fx(i) - 6}" y1="272" x2="${fx(i + 2) + 6}" y2="272" stroke="#ffbf5e" stroke-width="2.5" stroke-linecap="round"/>`).join('')}</g>` +
      `<g id="fac">${term(60, 265, FAC, { s: 18, wires: false })}</g>` +
      `<g id="solve">${t(60, 315, 'fac appears on both sides: Y solves it.', { s: 16, c: 'g', w: 700 })}</g>` +
      `<g id="pred">${box(720, 290, 220, 38, 'd', { fo: 0.15, l: 'pred: harder (sealed)', ls: 13 })}</g>` +
      `<g id="tur">${t(60, 375, 'Turing\'s own:  Z := UU,  U := λzx. x(zzx)', { s: 16, m: 1, c: 'd' })}</g>` +
      `<g id="lg">${ledgerG(60, 395, 880, 150, ['recursive equations can be solved'], ['every term has a fixed point', 'self-application is allowed (xx)'], { s: 15 })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 32.88;
      A.fadeIn(tl, $('#fe'), 0.2);
      // mo[0]: true and false pick; if-then-else is application
      A.fadeIn(tl, $$('#tl, #fl'), 0.2, 0.4);
      A.typeTerm(tl, $('#tt'), 0.4, { per: 0.05 });
      A.typeTerm(tl, $('#ft'), at('false', 0.3, 0.56), { per: 0.05 });
      A.wires(tl, $('#tt'), 1.0); A.wires(tl, $('#ft'), 1.3);
      sfx('type', 0.4, 0.3);
      const pf = at('first', 2.5, 3.76), ps = at('second', pf, 5.84);
      A.fadeUp(tl, $('#tp'), pf - 0.4, { y: 8 });
      // the picked variable jumps
      tl.to($$('#tt .gl[data-i="1"], #tt .gl[data-i="5"]'), { y: -7, duration: 0.2, yoyo: true, repeat: 1, ease: 'power1.out' }, pf);
      A.fadeUp(tl, $('#fp'), ps - 0.4, { y: 8 });
      tl.to($$('#ft .gl[data-i="2"], #ft .gl[data-i="5"]'), { y: -7, duration: 0.2, yoyo: true, repeat: 1, ease: 'power1.out' }, ps);
      sfx('tick', pf, 0.3); sfx('tick', ps, 0.3);
      const it = at('if-then-else', 6, 7.2);
      A.fadeIn(tl, $('#ite'), it - 0.3, 0.4);
      A.typeTerm(tl, $('#itt'), it, { per: 0.05 });
      A.wires(tl, $('#itt'), it + 0.4);
      sfx('pop', it, 0.3);

      // mo[1]: iszero
      const z = cue.iszero;
      tl.from($('#isz text:not(.gl)'), { opacity: 0, duration: 0.3 }, z);
      const tz = A.typeTerm(tl, $('#isz'), z + 0.1, { per: 0.04 });
      A.wires(tl, $('#isz'), z + 0.1 + tz);
      sfx('type', z + 0.1, 0.3);

      // mo[2]: factorial as an equation; pred sealed; Y solves it
      const f = cue.fac;
      A.fadeIn(tl, $('#fbox'), f, 0.4);
      const pr = at('predecessor', f, 13.52);
      A.pop(tl, $('#pred'), pr, { from: 0.6 });
      sfx('door', pr, 0.3);
      const fa = at('factorial', f, 14.48);
      A.typeTerm(tl, $('#fac'), fa, { per: 0.028 });
      sfx('type', fa, 0.3);
      const fb = at('fac', fa, 16.48);
      tl.from($$('#both line'), { drawSVG: '50% 50%', opacity: 0, duration: 0.35, stagger: 0.25 }, fb);
      sfx('tick', fb, 0.3);
      const sv = at('solves', f, 19.52);
      A.fadeUp(tl, $('#solve'), sv - 0.3, { y: 8 });
      sfx('ding', sv, 0.4);

      // mo[3]: Turing's footnote, then the Ledger fills: green, then red
      const l = cue.ledger;
      A.fadeIn(tl, $('#tur'), l + 0.4, 0.6);
      tl.from($('#lg .lframe'), { opacity: 0, y: 20, duration: 0.6, ease: 'power2.out' }, l + 1.6);
      tl.from($('#lg .lhead'), { opacity: 0, duration: 0.5 }, l + 2.0);
      const li = $$('#lg .li');
      enter(tl, li[0], at('recursion,', 25, 26.68), sfx);
      enter(tl, li[1], at('fixed', 28, 28.88), sfx);
      enter(tl, li[2], at('self-application', 30, 30.88), sfx);

      // idle
      A.pulse(tl, $('#both'), fb + 0.6, odd(l + 1.4 - fb - 0.6, 0.8), { to: 0.4 });
      A.bob(tl, $('#pred'), pr + 0.6, odd(l - pr, 1.4), 2);
      A.pulse(tl, $('#lg .lhead'), l + 2.6, odd(dur - l - 3, 0.8), { to: 0.6 });
      tl.to({}, { duration: 0.01 }, dur + 1.2);
    },
  };
})(window);
