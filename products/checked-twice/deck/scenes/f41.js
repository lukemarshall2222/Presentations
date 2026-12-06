/* F41 · One specification for both sides of a call (S9.2)
   A supervisor call as a bridge: the Partition API packs a request word, it travels the SVC arc to the
   Kernel's handler, which unpacks it. Then svc_abi between them with arrows both ways, then the cards. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.CT;
  const { t, box, arr, ecard, g, P } = D;
  // the SVC arc: M292 125 C420 60, 580 60, 708 125
  const bez = p => {
    const q = 1 - p, a = q * q * q, b = 3 * q * q * p, c = 3 * q * p * p, d = p * p * p;
    return [a * 292 + b * 420 + c * 580 + d * 708, a * 125 + b * 60 + c * 60 + d * 125];
  };
  // highlight bars behind a mono s13 text run starting at x0 (chars i..j)
  const hlb = (x0, y, i, j, c) => `<rect x="${(x0 + i * 7.8 - 2).toFixed(1)}" y="${y - 12}" width="${((j - i + 1) * 7.8 + 4).toFixed(1)}" height="16" rx="3" fill="${P[c]}" fill-opacity=".28"/>`;
  G.SCENES.F41 = {
    title: 'One specification for both sides of a call',
    defaults: { duration: 32.4, cues: { abi: 6.4, cards: 19.68 } },
    svg: () =>
      g(box(40, 70, 250, 110, 'pa', { fo: 0.06 }) + t(56, 98, 'Partition API · crates/rsk', { s: 14, c: 'pa', w: 700 }), { id: 'api' }) +
      g([[17, 20], [22, 23], [24, 25]].map(([i, j], k) => g(hlb(56, 152, i, j, 'a'), { cls: 'hA', id: 'hA' + k })).join(''), {}) +
      g(t(56, 126, 'send(&msg)', { s: 14, m: 1, c: 'p' }), { id: 'call' }) +
      g(t(56, 152, '→ request word 0x0001_0203', { s: 13, m: 1, c: 'd' }), { id: 'word' }) +
      g(box(710, 70, 250, 110, 'ru', { fo: 0.08 }) + t(726, 98, 'Kernel handler', { s: 14, c: 'ru', w: 700 }), { id: 'kern' }) +
      g([[0, 9], [13, 18], [22, 25]].map(([i, j], k) => g(hlb(726, 126, i, j, 'a'), { cls: 'hK', id: 'hK' + k })).join(''), {}) +
      g(t(726, 126, 'Endpoint 1 · role 2 · ch 3', { s: 13, m: 1, c: 'p' }), { id: 'dec' }) +
      `<path id="svc" d="M292 125 C420 60, 580 60, 708 125" fill="none" stroke="${P.s}" stroke-width="3"/>` +
      g(t(500, 70, 'SVC', { a: 'middle', s: 14, c: 's', w: 700 }), { id: 'svcl' }) +
      `<circle id="pk" cx="0" cy="0" r="6.5" fill="${P.pa}" stroke="#111318" stroke-width="1.5" opacity="0"/>` +
      `<circle id="rp" cx="0" cy="0" r="6.5" fill="${P.ru}" stroke="#111318" stroke-width="1.5" opacity="0"/>` +
      g(box(400, 120, 200, 60, 'l', { fo: 0.1, l: 'svc_abi', ls: 18, lm: 1 }), { id: 'abi' }) +
      g(arr(400, 150, 296, 150, 'l'), { id: 'aL' }) + g(arr(600, 150, 706, 150, 'l'), { id: 'aR' }) +
      g(t(500, 205, 'both sides proved against this one predicate', { a: 'middle', s: 14, c: 'l' }), { id: 'abit' }) +
      g(ecard(40, 240, 920, 'Each operation issues its service\'s call with a request word from which the Kernel reads back the same Endpoint, role\nand channel; the reply is read as the Kernel\'s codes mean; the call number is read only from an address checked to be in flash.', 'V', { s: 13.5, as: 'a Job\'s supervisor call is one run of the Kernel\'s handler (proved in Lean up to the Rust half)' }), { id: 'card1' }) +
      g(ecard(40, 360, 920, 'Shared::lock runs the closure once between lock and unlock; an EasyDMA buffer\'s bytes are reachable only when no transfer holds it.', 'V', { s: 13.5 }), { id: 'card2' }) +
      g(N.path('78 verified on rsk · svc_served on the Kernel', 40, 450), { id: 'cpath' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 32.4;
      // a dot riding the SVC arc from p0 to p1 (scrub-safe: positioned from a proxy)
      const ride = (el, at0, d, p0, p1) => {
        const st = { p: p0 };
        const put = () => { const [x, y] = bez(st.p); el.setAttribute('cx', x.toFixed(1)); el.setAttribute('cy', y.toFixed(1)); };
        tl.fromTo(st, { p: p0 }, { p: p1, duration: d, ease: 'power1.inOut', immediateRender: false, onUpdate: put, onStart: put }, at0);
        tl.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.12, immediateRender: false }, at0);
        tl.to(el, { opacity: 0, duration: 0.15 }, at0 + d - 0.1);
      };

      // the two sides and the SVC arc between them
      A.fadeUp(tl, $('#api'), 0.1, { y: 10 });
      A.fadeUp(tl, $('#kern'), 0.3, { y: 10 });
      A.draw(tl, $('#svc'), at('calls', 0.5, 1.04), { d: 0.7 });
      A.fadeIn(tl, $('#svcl'), at('calls', 0.5, 1.04) + 0.4, 0.4);
      sfx('whoosh', 0.1, 0.25);
      // the API packs a request word …
      const tApi = at('a-p-i', 2, 2.48);
      A.typeRow(tl, $('#call'), tApi - 0.2, { d: 0.4, steps: 10 });
      const tPack = at('packs', 2.8, 3.04);
      A.typeRow(tl, $('#word'), tPack, { d: 0.7, steps: 26 });
      sfx('type', tPack, 0.3);
      // … it travels the SVC arc to the Kernel's handler …
      const tGo = at('word', 3.8, 4.0);
      ride($('#pk'), tGo, 0.9, 0, 1);
      sfx('whoosh', tGo, 0.25);
      // … which unpacks it
      const tUn = at('unpacks', 5, 5.2);
      A.typeRow(tl, $('#dec'), tUn, { d: 0.6, steps: 26 });
      A.flash(tl, $('#kern'), tGo + 0.9, 1.03);

      // {abi}: one predicate between them, arrows to both sides
      A.pop(tl, $('#abi'), cue.abi, { from: 0.5, d: 0.5 });
      sfx('pop', cue.abi, 0.35);
      A.arrow(tl, $('#aL g'), cue.abi + 0.4, 0.35);
      A.arrow(tl, $('#aR g'), cue.abi + 0.55, 0.35);
      A.glow(tl, $('#abi'), cue.abi + 0.9, { from: 0.5, d: 0.3, repeat: 4 });
      A.fadeUp(tl, $('#abit'), at('shared', 7.5, 8.32), { y: 8 });
      // the Kernel reads back the endpoint, role and channel the API meant: matching parts light up on both sides
      [['endpoint', 11.5, 12.08], ['role', 12.5, 12.88], ['channel', 13, 13.44]].forEach(([w, a, fb], k) => {
        const tw = at(w, a, fb);
        tl.from([$('#hA' + k), $('#hK' + k)], { opacity: 0, scaleX: 0, transformOrigin: '0% 50%', duration: 0.3, ease: 'power2.out' }, tw);
        sfx('tick', tw, 0.3);
      });
      tl.to($$('.hA, .hK'), { opacity: 0, duration: 0.5 }, at('meant', 14, 14.48) + 0.5);
      // the reply rides back, read as the Kernel's codes mean it
      const tRep = at('reply', 16, 16.76);
      ride($('#rp'), tRep - 0.3, 0.9, 1, 0);
      A.flash(tl, $('#api'), tRep + 0.6, 1.03);
      A.glow(tl, $('#aL g'), tRep + 0.6, { from: 0.4, d: 0.2, repeat: 2 });

      // {cards}: the card and its padlock, then the second card
      A.fadeUp(tl, $('#card1'), cue.cards, { y: 12 });
      sfx('flip', cue.cards, 0.3);
      A.pop(tl, $('#card1 .bdg'), cue.cards + 0.5, { d: 0.35 });
      A.fadeUp(tl, $('#card2'), cue.cards + 0.9, { y: 12 });
      A.pop(tl, $('#card2 .bdg'), cue.cards + 1.4, { d: 0.35 });
      A.fadeIn(tl, $('#cpath'), cue.cards + 1.6, 0.5);
      A.glow(tl, $('#card1 .ec > text'), at('flash', 22.5, 22.96), { from: 0.55, d: 0.25, repeat: 2 });
      const tTr = at('trusted', 23.5, 24.24);
      const asTxt = $$('#card1 .ec > text');
      tl.from($('#card1 .trust'), { y: '-=26', opacity: 0, duration: 0.45, ease: 'bounce.out' }, tTr);
      A.fadeIn(tl, asTxt[asTxt.length - 1], tTr + 0.2, 0.4);
      sfx('pop', tTr + 0.3, 0.35);
      A.glow(tl, asTxt[asTxt.length - 1], at('lean', 30, 30.64), { from: 0.5, d: 0.25, repeat: 2 });
      // idle: packets keep crossing the bridge, each way, quietly
      for (let s = cue.cards + 2.4, k = 0; s + 1.2 < dur - 0.2; s += 2.2, k++) {
        if (k % 2) ride($('#rp'), s, 1.1, 1, 0); else ride($('#pk'), s, 1.1, 0, 1);
      }
      A.pulse(tl, $('#abi'), cue.abi + 3.2, 6.4, { to: 0.7 });
    },
  };
})(window);
