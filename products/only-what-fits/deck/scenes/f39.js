/* F39 · Buying power back */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, term, card, pill } = D;
  const UNF = 'Yσ f → f(Yσ f)', RDX = '(λx : σ. M)N';

  G.SCENES.F39 = {
    title: 'Buying power back',
    defaults: { duration: 26, cues: { turing: 8.8, eval: 16.72 } },
    svg: () =>
      `<g id="cd">${card(40, 30, 920, 150, 'PCF · Plotkin, 1977', [], 'i')}</g>` +
      `<g id="yt">${term(60, 112, 'Yσ : (σ → σ) → σ', { s: 24, wires: false })}</g><g id="ytc">${t(60, 150, 'a fixed-point constant at every type', { s: 14, c: 'd' })}</g>` +
      `<g id="un">${term(540, 112, UNF, { s: 24, wires: false })}</g><g id="unc">${t(540, 150, 'it unfolds itself on demand', { s: 14, c: 'd' })}</g>` +
      `<g id="pg">${pill(60, 205, 'Turing-complete again', 'g', { s: 16 })}</g><g id="pr">${pill(300, 205, 'non-termination comes back', 'r', { s: 16 })}</g>` +
      `<g id="cl">${t(640, 227, 'a classic model of functional programming', { s: 15, c: 'd' })}</g>` +
      `<g id="lv">${box(40, 290, 440, 210, 'a', { fo: 0.05 })}</g><g id="lvh">${t(60, 320, 'call-by-value', { s: 18, c: 'a', w: 800 })}</g>` +
      `<g id="lvt">${term(260, 400, RDX, { s: 30, a: 'middle', wires: false, hl: [[11, 12, 'a', 0.3]] })}</g><g id="lvc">${t(260, 460, 'reduce the argument first', { a: 'middle', s: 15 })}</g>` +
      `<g id="ln">${box(520, 290, 440, 210, 'b', { fo: 0.05 })}</g><g id="lnh">${t(540, 320, 'call-by-name', { s: 18, c: 'b', w: 800 })}</g>` +
      `<g id="lnt">${term(740, 400, RDX, { s: 30, a: 'middle', wires: false, hl: [[0, 12, 'b', 0.2]] })}</g><g id="lnc">${t(740, 460, 'contract the redex first', { a: 'middle', s: 15 })}</g>` +
      `<g id="fx"></g>`,

    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = n ? n.duration : 26;
      // the PCF card
      A.fadeIn(tl, $('#cd rect'), 0.2);
      const pcf = at('P', 1, 2.72);
      A.fadeIn(tl, $('#cd text'), pcf - 0.2);
      sfx('flip', pcf - 0.2, 0.3);
      const fp = at('fixed-point', pcf, 4.24);
      A.typeTerm(tl, $('#yt'), fp - 0.1, { per: 0.05 });
      sfx('type', fp - 0.1, 0.25);
      A.fadeIn(tl, $('#ytc'), at('every', fp, 5.52));
      // Yσ f unfolds: a copy of Yσ f lifts across into f( … )
      const uf = at('unfolds', fp, 6.68), gl = i => $(`#un .gl[data-i="${i}"]`);
      const cw = 24 * 0.6;
      tl.from([0, 1, 3, 5].map(gl), { opacity: 0, duration: 0.3, stagger: 0.06 }, uf - 0.5);
      tl.from([7, 8, 13].map(gl), { opacity: 0, duration: 0.3 }, uf);
      const cp = [9, 10, 12].map(gl);
      tl.from(cp, { x: -9 * cw, opacity: 0, duration: 0.8, ease: 'power2.inOut' }, uf + 0.2);
      tl.to(cp, { y: -26, duration: 0.4, ease: 'power1.out', yoyo: true, repeat: 1 }, uf + 0.2);
      sfx('whoosh', uf + 0.2, 0.3);
      A.fadeIn(tl, $('#unc'), uf + 0.8);

      // power back, and non-termination with it
      const c1 = cue.turing;
      A.pop(tl, $('#pg'), at('Turing-complete', c1, c1 + 0.3));
      sfx('ding', at('Turing-complete', c1, c1 + 0.3), 0.35);
      const nt = at('non-termination', c1, c1 + 2.8);
      A.pop(tl, $('#pr'), nt - 0.1);
      A.shake(tl, $('#pr'), nt + 0.5, 3);
      sfx('zap', nt, 0.35);
      A.fadeUp(tl, $('#cl'), at('classic', nt, c1 + 5.8) - 0.2);

      // two evaluation orders, each lighting a different part of the same redex
      const c2 = cue.eval;
      A.fadeIn(tl, $$('#lv, #ln'), c2, 0.6);
      A.fadeUp(tl, $$('#lvt, #lnt'), c2 + 0.4);
      const hv = $('#lvt .hl'), hn = $('#lnt .hl');
      tl.from([hv, hn], { opacity: 0, duration: 0.01 }, 0);
      const cv = at('call', c2, c2 + 2.5);
      A.fadeUp(tl, $('#lvh'), cv - 0.1);
      tl.to($('#lv rect'), { attr: { 'fill-opacity': 0.14 }, duration: 0.4 }, cv - 0.1);
      const arg = at('argument', cv, cv + 2.2);
      tl.to(hv, { opacity: 1, duration: 0.3 }, arg - 0.3);
      tl.to($('#lvt .gl[data-i="11"]'), { attr: { fill: '#ffbf5e' }, duration: 0.3, yoyo: true, repeat: 3 }, arg - 0.3);
      A.fadeUp(tl, $('#lvc'), arg);
      sfx('blip', arg - 0.3, 0.35);
      const cn = at('call', arg, cv + 3.7);
      tl.to($('#lv rect'), { attr: { 'fill-opacity': 0.05 }, duration: 0.4 }, cn - 0.1);
      A.fadeUp(tl, $('#lnh'), cn - 0.1);
      tl.to($('#ln rect'), { attr: { 'fill-opacity': 0.14 }, duration: 0.4 }, cn - 0.1);
      const pl = at('plugs', cn, cn + 1.4);
      tl.to(hn, { opacity: 1, duration: 0.3 }, pl - 0.4);
      A.fadeUp(tl, $('#lnc'), pl - 0.2);
      sfx('blip', pl - 0.4, 0.35);
      // the argument goes in unevaluated: N hops onto the M it replaces
      const xN = D.term.at(740, RDX, 11, 30, 'middle'), xM = D.term.at(740, RDX, 9, 30, 'middle');
      A.fly(tl, $('#fx'), 'N', xN, 400, xM, 400, pl, { s: 30, c: '#6aa9ff', lift: 46, d: 0.8 });

      // gentle idle motion
      A.pulse(tl, $$('#un .gl[data-i="4"]'), uf + 1.2, Math.max(0.8, c1 - uf - 1.4), { to: 0.4 });
      A.pulse(tl, hv, arg + 0.4, Math.max(0.8, dur - arg - 0.6), { to: 0.45 });
      A.pulse(tl, hn, pl + 1, Math.max(0.8, dur - pl - 0.6), { to: 0.45 });
      tl.to({}, { duration: 0.01 }, dur + 1.1);
    },
  };
})(window);
