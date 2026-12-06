/* F38 · The balance sheet */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, line } = D, { GOOD, BAD } = G.NBF;
  // the Ledger, drawn as D.ledger does, with every item in its own group (class li, data-side g|b)
  function ledgerG(x, y, w, h, good, bad, o = {}) {
    const s = o.s || 14, lh = o.lh || s * 1.75, half = w / 2;
    let out = `<g class="lframe">${box(x, y, w, h, 'k', { fo: 0.05, fill: '#1b1f27' })}</g><g class="ldiv">${line(x + half, y + 14, x + half, y + h - 14, 'k')}</g>` +
      `<g class="lhead">${t(x + 18, y + 30, 'what we gained', { s: 15, c: 'g', w: 800 })}${t(x + half + 18, y + 30, 'what went wrong', { s: 15, c: 'r', w: 800 })}</g>`;
    const item = (txt, i, xx, c, mk, side) => `<g class="li" data-side="${side}">` + t(xx, y + 60 + i * lh, mk, { s, c, w: 800 }) + t(xx + s * 1.2, y + 60 + i * lh, txt, { s, c: 'i' }) + '</g>';
    let gi = 0, bi = 0;
    good.forEach(it => { out += item(it, gi, x + 18, 'g', '+', 'g'); gi += it.split('\n').length; });
    bad.forEach(it => { out += item(it, bi, x + half + 18, 'r', '−', 'b'); bi += it.split('\n').length; });
    return out;
  }
  // a Ledger item arrives: slides in, its mark pops, its text flashes its column's colour
  const enter = (tl, el, when, sfx, quiet) => {
    const good = el.dataset.side === 'g', [mk, tx] = el.querySelectorAll('text');
    tl.from(el, { x: -24, opacity: 0, duration: 0.45, ease: 'power2.out' }, when);
    tl.from(mk, { scale: 2.2, transformOrigin: '50% 50%', duration: 0.4, ease: 'back.out(3)' }, when + 0.1);
    tl.fromTo(tx, { attr: { fill: good ? '#5fd99a' : '#ff6b6b' } }, { attr: { fill: '#ebe7e0' }, duration: 1.2, ease: 'power1.in', immediateRender: false }, when + 0.3);
    if (!quiet) sfx(good ? 'chime' : 'stamp', when + 0.1, good ? 0.3 : 0.35);
  };
  // idle loops: an odd number of repeats, so a yoyo ends where it started
  const odd = (len, p) => { const n = Math.max(1, Math.floor(len / p)); return (n % 2 ? n : n - 1) * p + 0.01; };

  G.SCENES.F38 = {
    title: 'The balance sheet',
    defaults: { duration: 26.48, cues: { good: 2.4, bad: 17.92 } },
    svg: () => `<g id="lg">${ledgerG(40, 40, 920, 470, GOOD, BAD, { s: 16, lh: 36 })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 26.48;
      // mo[0]: the Ledger, full size, headers only
      tl.from($('#lg .lframe'), { opacity: 0, scale: 0.94, transformOrigin: '50% 50%', duration: 0.6, ease: 'power2.out' }, 0.2);
      tl.from($('#lg .ldiv line'), { drawSVG: '50% 50%', opacity: 0, duration: 0.6 }, 0.6);
      tl.from($$('#lg .lhead text'), { opacity: 0, y: -8, duration: 0.45, stagger: 0.25 }, 0.8);
      sfx('door', 0.2, 0.3);

      const li = $$('#lg .li'), g = li.filter(e => e.dataset.side === 'g'), b = li.filter(e => e.dataset.side === 'b');
      // mo[1]: nine gains, each as the narrator names it
      const gw = cue.good;
      const GT = [['clean', 2.96], ['variable', 4.8], ['rigorous', 5.92], ['calculation', 7.52], ['outcomes,', 9.36], ['confluence,', 10.28],
        ['unique', 11.32], ['recursion', 12.44], ['language', 14.56]];
      let prev = gw;
      GT.forEach(([w, fb], i) => { const s = Math.max(prev, at(w, prev, fb) - 0.15); enter(tl, g[i], s, sfx, i % 2 === 1); prev = s + 0.3; });
      // the gained header glows once the column is full
      tl.to($$('#lg .lhead text')[0], { attr: { fill: '#b6f5d3' }, duration: 0.4, yoyo: true, repeat: 1 }, prev + 0.9);

      // mo[2]: three problems, landing slowly
      const bw = cue.bad;
      const BT = [['functions', 19.92], ['computations', 22.24], ['every', 24.56]];
      BT.forEach(([w, fb], i) => {
        const s = at(w, bw, fb) - 0.1;
        enter(tl, b[i], s, sfx);
        tl.from(b[i], { y: -10, duration: 0.6, ease: 'bounce.out' }, s);
      });
      tl.to($$('#lg .lhead text')[1], { attr: { fill: '#ffb3b3' }, duration: 0.4, yoyo: true, repeat: 1 }, bw);

      // idle: the column headers breathe
      A.pulse(tl, $$('#lg .lhead text')[0], 1.4, odd(prev - 0.6, 0.8), { to: 0.7 });
      A.pulse(tl, $('#lg .ldiv'), bw + 1, odd(dur - bw - 1, 0.8), { to: 0.4 });
      tl.to({}, { duration: 0.01 }, dur + 1.2);
    },
  };
})(window);
