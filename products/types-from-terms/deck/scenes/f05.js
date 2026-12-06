/* F05 · Computing, and a fixed output type */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.TFM, { t, badge, grid, term, dplug } = D;
  const L = '(λx : nat. f (f x)) 3', R = 'f (f 3)', S = 26;
  // the plug: card from x = 100, socket at (100, 260), output badge from x = 350
  const PY = 260, VS = 20, BX = 350;
  const val = (id, v) => `<g id="${id}">${t(100, PY + VS * 0.36, v, { a: 'middle', s: VS, c: 'p', w: 700, m: 1 })}</g>`;
  // the small grid at (540, 330), cells 150 x 56: yt at (620, 394)
  const GX = 540, GY = 330, CW = 150, CH = 56;

  G.SCENES.F05 = {
    title: 'Computing, and a fixed output type',
    defaults: { duration: 20.24, cues: { fixed: 6.64, grid: 14.72 } },
    svg: () =>
      `<g id="L">${term(300, 100, L, { s: S, a: 'middle' })}</g>` +
      `<g id="red">${t(560, 100, '→β', { a: 'middle', s: 26, c: 'a', w: 700, m: 1 })}</g>` +
      `<g id="R">${term(720, 100, R, { s: S, a: 'middle' })}</g>` +
      `<g id="cap0">${t(500, 155, 'the argument flows into every x', { a: 'middle', s: 14, c: 'd' })}</g>` +
      `<g id="plug">${dplug(100, PY, { fn: 'f : nat → nat', s: VS })}</g>` +
      val('v7', '7') + val('v2', '2') + val('v42', '42') +
      `<g id="out">${badge(BX, PY, 'nat', { s: VS, a: 'start', c: 't', fo: 0.14 })}</g>` +
      `<g id="cap1">${t(260, 330, 'whatever goes in, a nat comes out', { a: 'middle', s: 15, c: 'd' })}</g>` +
      `<g id="cap2">${t(260, 360, 'the output type is fixed in advance', { a: 'middle', s: 15, c: 't', w: 700 })}</g>` +
      `<g id="grid">${grid(GX, GY, { lit: ['tt'], cw: CW, ch: CH, f: { tt: 9 } })}</g>` +
      `<rect id="hint" x="${GX + 80}" y="${GY + CH + 8}" width="${CW}" height="${CH}" rx="10" fill="${D.col('c')}" fill-opacity=".1" stroke="${D.col('c')}" stroke-width="2" stroke-dasharray="6 5" opacity="0"/>` +
      `<g id="gcap">${t(724, 480, 'only terms on terms', { a: 'middle', s: 14, c: 'b' })}</g>` +
      '<g id="fx"></g>',

    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = (n && n.duration) || 20.24;
      const gl = (sel, i) => $(`${sel} .gl[data-i="${i}"]`);
      const jump = (els, tx, k = 1.45) => tl.to(els, { scale: k, transformOrigin: '50% 50%', duration: 0.22, yoyo: true, repeat: 1 }, tx);

      // β-reduction: the redex types in, its wire draws, →β lands on "beta-reduction"
      A.typeTerm(tl, $('#L'), 0.05, { per: 0.035 });
      A.wires(tl, $('#L'), 0.8);
      sfx('type', 0.05, 0.3);
      const br = at('beta-reduction:', 0.5, 1.04);
      A.pop(tl, $('#red'), br);
      sfx('pop', br, 0.3);
      // "feed a function an argument": the 3 glows; "it flows into every x": it flies along an arc into x
      const arg = at('argument,', 2, 3.52), fl = at('flows', arg, 4.56), ev = at('x.', fl, 5.76);
      jump(gl('#L', 20), arg, 1.5);
      jump(gl('#L', 2), arg + 0.45, 1.4);
      A.fly(tl, $('#fx'), '3', O.at(300, L, 20, S), 100, O.at(300, L, 16, S), 100, fl - 0.2, { s: S, lift: 58, d: 0.75 });
      sfx('whoosh', fl - 0.2, 0.35);
      tl.to(gl('#L', 16), { scale: 1.6, fill: D.col('a'), transformOrigin: '50% 50%', duration: 0.2, yoyo: true, repeat: 1 }, fl + 0.5);
      tl.from($('#R'), { x: -30, opacity: 0, duration: 0.45, ease: 'power2.out' }, ev - 0.35);
      jump(gl('#R', 5), ev + 0.1, 1.6);
      sfx('pop', ev - 0.3, 0.35);
      A.fadeIn(tl, $('#cap0'), ev, 0.45);

      // a function's output type is fixed: the plug arrives, then its output badge is set
      const fx = cue.fixed;
      tl.from($('#plug'), { x: -40, opacity: 0, duration: 0.5, ease: 'power3.out' }, fx);
      sfx('whoosh', fx, 0.3);
      const ou = at('output', fx, 8.76), fixd = at('fixed', ou, 9.6);
      tl.from($('#plug > line'), { drawSVG: 0, duration: 0.35, ease: 'power1.inOut' }, ou);
      tl.from($('#plug > polygon'), { opacity: 0, scale: 0, transformOrigin: '50% 50%', duration: 0.2, ease: 'back.out(3)' }, ou + 0.3);
      tl.from($('#out'), { scale: 1.8, opacity: 0, transformOrigin: '50% 50%', duration: 0.3, ease: 'power3.in' }, fixd - 0.2);
      sfx('stamp', fixd + 0.1, 0.4);
      A.fadeUp(tl, $('#cap2'), fixd + 0.4, { y: 6, d: 0.4 });

      // "nat to nat returns a nat, whatever you feed it": 7 drops in, a nat comes out; 2 and 42 too, the output never changes
      const nt = at('Nat', fixd, 11.2), rt = at('returns', nt, 12.08), wv = at('whatever', rt, 13.2);
      jump($$('#plug .gl'), nt, 1.2);
      const outPulse = tx => {
        tl.to($('#out'), { x: 8, duration: 0.15, yoyo: true, repeat: 1, ease: 'power1.out' }, tx);
        tl.to($('#out rect'), { attr: { 'fill-opacity': 0.45 }, duration: 0.15, yoyo: true, repeat: 1 }, tx);
      };
      // value cards: [id, in, out]; 7 comes back at the end, as in the end state
      const back = wv + 1.0;
      const feeds = [['#v7', rt - 0.3, wv], ['#v2', wv, wv + 0.5], ['#v42', wv + 0.5, back], ['#v7', back, null]];
      tl.set($$('#v7, #v2, #v42'), { opacity: 0, y: -60 }, 0);
      feeds.forEach(([id, tin, tout], i) => {
        if (i) tl.set($(id), { y: -60 }, tin - 0.01);
        tl.to($(id), { y: 0, opacity: 1, duration: 0.3, ease: 'power2.in' }, tin);
        if (tout != null) tl.to($(id), { y: 40, opacity: 0, duration: 0.2, ease: 'power1.in' }, tout - 0.05);
        outPulse(tin + 0.3);
        sfx(i ? 'tick' : 'flip', tin + 0.25, 0.3);
      });
      A.fadeUp(tl, $('#cap1'), wv, { y: 6, d: 0.4 });

      // hold on to that: the small grid, only terms on terms; the empty cell below hints at what changes
      const gr = cue.grid;
      tl.from([...$('#grid').children].filter(e => !e.classList.contains('sf')), { opacity: 0, duration: 0.45, ease: 'power1.out' }, gr);
      A.pop(tl, $('#grid .sf[data-f="9"]'), gr + 0.15, { from: 0.6 });
      sfx('pop', gr + 0.15, 0.3);
      A.fadeIn(tl, $('#gcap'), gr + 0.5, 0.45);
      const fx2 = at('fixed.', gr, 17.28);
      tl.to($('#out'), { scale: 1.2, transformOrigin: '50% 50%', duration: 0.22, yoyo: true, repeat: 1 }, fx2 - 0.1);
      tl.to($('#cap2'), { scale: 1.06, transformOrigin: '50% 50%', duration: 0.22, yoyo: true, repeat: 1 }, fx2 - 0.1);
      sfx('stamp', fx2, 0.3);
      const ch = at('about', fx2, 19.04);
      tl.fromTo($('#hint'), { opacity: 0 }, { opacity: 0.8, duration: 0.12, repeat: 5, yoyo: true, ease: 'none', immediateRender: false }, ch);
      tl.to($('#hint'), { opacity: 0.6, duration: 0.3 }, ch + 0.75);
      A.shake(tl, $('#out'), ch + 0.3, 4);
      sfx('zap', ch, 0.3);

      // idle
      A.pulse(tl, $$('#L .wire, #L .stub'), ev + 0.5, fx - ev - 0.5 + 0.1, { to: 0.4 });
      A.pulse(tl, $('#cap0'), ev + 0.6, Math.max(1.6, gr - ev - 0.6), { to: 0.6 });
      A.bob(tl, $('#plug'), fx + 0.6, Math.max(2.8, nt - fx - 0.8), 2);
      A.bob(tl, $('#grid .sf[data-f="9"]'), gr + 0.8, Math.max(2.8, ch - gr - 0.9), 2);
    },
  };
})(window);
