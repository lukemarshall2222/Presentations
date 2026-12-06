/* F17 · Nothing goes wrong in any function (S4.1)
   The 24 rsk-logic function tiles pop in a quick wave; three waves of tool marks sweep over them
   (Verus teal with the 353 count rolling up, Lean periwinkle "returns", Kani's 17 dashed harness pips);
   then the Evidence Card slides in and its badges pop. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM;
  const { P, t, box, g, badge, ecard } = D;
  const FNS = ['select', 'start', 'lock', 'unlock', 'finish_top', 'make_pending', 'dispatch', 'timer_event', 'periodic_due', 'advance_periodic', 'intake', 'intake_decision',
    'charge', 'overrun', 'arm', 'disarm', 'fault', 'end_job', 'enter_safe_state', 'record_event', 'settle', 'recompute_ceiling', 'mask', 'try_unmask'];
  const KANI = new Set([0, 1, 2, 3, 4, 6, 7, 8, 9, 10, 12, 13, 17, 18, 19, 20, 23]);
  const xy = i => [40 + (i % 6) * 152, 70 + Math.floor(i / 6) * 50];
  const tiles = () => FNS.map((f, i) => { const [x, y] = xy(i);
    return `<g class="tile" data-i="${i}">` + box(x, y, 142, 40, 'ru', { fo: 0.06, rx: 6 }) + t(x + 10, y + 31, f, { s: 11.5, m: 1, c: 'p' }) + '</g>'; }).join('');
  const dots = (c, set, dash) => FNS.map((f, i) => { if (set && !set.has(i)) return ''; const [x, y] = xy(i); const k = { ve: 0, ln: 1, ka: 2 }[c];
    return `<rect class="dot" data-i="${i}" x="${x + 104 + k * 12}" y="${y + 4}" width="9" height="9" rx="2" fill="${P[c]}" fill-opacity="${dash ? 0.25 : 1}" stroke="${P[c]}"${dash ? ' stroke-dasharray="2 2"' : ''}/>`; }).join('');
  // the Verus legend, with phrases addressable as tspans (lit as they are spoken) and the count rolling up
  const sp = (id, s) => `<tspan id="${id}" fill-opacity="1">${s}</tspan>`;
  const vLegend = `<text x="110" y="305" font-size="14" fill="${P.p}" font-weight="500">` +
    sp('vo', 'no overflow') + ' · ' + sp('vb', 'no bad index') + ' · ' + sp('vp', 'no panic') + ' · ' + sp('vi', 'invariant kept') + ' — ' +
    `<tspan id="vn" fill-opacity="1" fill="${P.ve}" font-weight="700">0</tspan>` + ' verified</text>';
  const kLegend = `<text x="110" y="369" font-size="14" fill="${P.p}" font-weight="500"><tspan id="kn" fill-opacity="1" fill="${P.ka}" font-weight="700">0</tspan> harnesses, at the demo's sizes</text>`;

  G.SCENES.F17 = {
    title: 'Nothing goes wrong in any function',
    defaults: { duration: 32.24, cues: { verus: 8.48, lean: 17.68, kani: 22, card: 25.76 } },
    svg: () =>
      g(t(40, 52, 'crates/rsk-logic', { s: 14, m: 1, c: 'd' }), { id: 'hdr' }) +
      g(tiles(), { id: 'tiles' }) +
      g(dots('ve'), { id: 'dve' }) + g(dots('ln'), { id: 'dln' }) + g(dots('ka', KANI, 1), { id: 'dka' }) +
      g(badge(40, 290, 'V'), { id: 'bV' }) + g(vLegend, { id: 'lgV' }) +
      g(badge(40, 322, 'L'), { id: 'bL' }) + g(t(110, 337, 'every function returns, on the compiled code (Sched/Total*.lean)', { s: 14, c: 'p' }), { id: 'lgL' }) +
      g(badge(40, 354, 'K'), { id: 'bK' }) + g(kLegend, { id: 'lgK' }) +
      g(ecard(150, 410, 700, 'No Kernel function overflows, indexes out of range or panics,\nand every one keeps the Kernel invariant.', 'VLK', { s: 15 }), { id: 'card' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 32.24;
      const tileEls = $$('#tiles .tile');
      // wave order: by diagonal (column + row), so each wave sweeps from the top-left corner
      const wave = (els, t0, step) => els.forEach(el => { const i = +el.dataset.i; el._w = t0 + ((i % 6) + Math.floor(i / 6)) * step; });

      // opening: the crate name, then the 24 tiles pop in a quick diagonal wave
      A.fadeUp(tl, $('#hdr'), 0.1, { y: 8, d: 0.5 });
      const t0 = at('logic', 0.5, 1.28) - 0.4;
      wave(tileEls, t0, 0.09);
      tileEls.forEach(el => A.pop(tl, el, el._w, { from: 0.6, d: 0.4 }));
      sfx('patter', t0, 0.3);
      // "no hardware, no assembly": the tiles breathe once, all Kernel logic
      tl.to($$('#tiles rect'), { attr: { 'fill-opacity': 0.16 }, duration: 0.5, yoyo: true, repeat: 1, ease: 'sine.inOut', stagger: 0.02 }, at('hardware', 3, 4.04));
      // "the most thoroughly proved part": the tiles bob gently until the Verus wave
      A.bob(tl, $('#tiles'), at('thoroughly', 5, 6.64), Math.min(2.9, cue.verus - 6.7), 2);

      // Verus: teal marks sweep over every tile, the legend lights phrase by phrase, the count rolls up to 353
      const ve = $$('#dve .dot');
      wave(ve, cue.verus, 0.06);
      ve.forEach(d => A.pop(tl, d, d._w, { from: 0, d: 0.3 }));
      A.pop(tl, $('#bV'), cue.verus, { from: 0.4, d: 0.4 });
      A.fadeIn(tl, $('#lgV'), cue.verus + 0.15, 0.4);
      sfx('shimmer', cue.verus, 0.3);
      [['#vo', 'overflow', 10.32], ['#vb', 'bad', 11.12], ['#vp', 'panics', 12.16], ['#vi', 'invariant', 14.0]].forEach(([id, w, fb]) =>
        tl.from($(id), { attr: { 'fill-opacity': 0.25 }, duration: 0.35, ease: 'power1.out' }, at(w, cue.verus, fb) - 0.05));
      const vn = $('#vn'), cnt = { v: 0 };
      const tc0 = cue.verus + 0.4, tc1 = at('fifty-three', cue.verus, 15.92) + 0.3;
      tl.fromTo(cnt, { v: 0 }, { v: 353, duration: tc1 - tc0, ease: 'power2.out', immediateRender: false, onUpdate: () => { vn.textContent = String(Math.round(cnt.v)); } }, tc0);
      tl.to(vn, { attr: { 'fill-opacity': 0.35 }, duration: 0.18, yoyo: true, repeat: 3, ease: 'sine.inOut' }, tc1);
      A.flash(tl, $('#bV'), tc1, 1.2);
      sfx('ding', tc1, 0.35);
      A.pulse(tl, $$('#dve .dot'), tc1 + 0.4, cue.lean - tc1 - 0.6, { to: 0.5 });

      // Lean: periwinkle marks sweep; on "returns" every one of them flashes
      const ln = $$('#dln .dot');
      wave(ln, cue.lean, 0.06);
      ln.forEach(d => A.pop(tl, d, d._w, { from: 0, d: 0.3 }));
      A.pop(tl, $('#bL'), cue.lean, { from: 0.4, d: 0.4 });
      A.fadeUp(tl, $('#lgL'), cue.lean + 0.15, { y: 6, d: 0.45 });
      sfx('shimmer', cue.lean, 0.3);
      const tRet = at('returns', cue.lean, 20.88);
      tl.to(ln, { attr: { 'fill-opacity': 0.3 }, duration: 0.2, yoyo: true, repeat: 3, ease: 'sine.inOut', stagger: 0.01 }, tRet);
      sfx('ding', tRet, 0.3);

      // Kani: 17 dashed orange harness pips land on their subset of tiles, the count ticks to 17
      const ka = $$('#dka .dot');
      const t17 = at('seventeen', cue.kani, 23.04);
      ka.forEach((d, k) => A.pop(tl, d, cue.kani + 0.15 + k * ((t17 + 0.5 - cue.kani - 0.15) / ka.length), { from: 0, d: 0.25 }));
      A.pop(tl, $('#bK'), cue.kani, { from: 0.4, d: 0.4 });
      A.fadeIn(tl, $('#lgK'), cue.kani + 0.15, 0.4);
      sfx('patter', cue.kani + 0.15, 0.25);
      const kn = $('#kn'), kc = { v: 0 };
      tl.fromTo(kc, { v: 0 }, { v: 17, duration: t17 + 0.5 - cue.kani - 0.15, ease: 'none', immediateRender: false, onUpdate: () => { kn.textContent = String(Math.round(kc.v)); } }, cue.kani + 0.15);
      tl.to(kn, { attr: { 'fill-opacity': 0.35 }, duration: 0.18, yoyo: true, repeat: 3, ease: 'sine.inOut' }, t17 + 0.5);
      A.flash(tl, $('#bK'), t17 + 0.5, 1.2);
      A.pulse(tl, ka, t17 + 1, cue.card - t17 - 1.1, { to: 0.4 });

      // the card slides in; its badges pop one by one
      const card = $('#card .ec');
      tl.from(card, { y: 40, opacity: 0, duration: 0.6, ease: 'power3.out' }, cue.card);
      sfx('whoosh', cue.card, 0.3);
      $$('#card .bdg').forEach((b, k) => A.pop(tl, b, cue.card + 0.55 + k * 0.22, { from: 0, d: 0.35 }));
      sfx('pop', cue.card + 0.55, 0.3);
      // the claim's words, echoed on the tiles: one teal sweep on "every one keeps the invariant"
      const tEv = at('every', cue.card + 3, 30.32);
      tl.to(ve, { scale: 1.6, transformOrigin: '50% 50%', duration: 0.2, yoyo: true, repeat: 1, ease: 'power1.out', stagger: 0.02 }, tEv);
      // idle: the card bobs, the tiles breathe
      A.bob(tl, $('#card'), cue.card + 0.9, dur - cue.card - 1.0, 2);
      A.pulse(tl, $$('#dln .dot'), cue.card + 0.6, Math.min(3.3, tEv - cue.card - 0.7), { to: 0.5 });
    },
  };
})(window);
