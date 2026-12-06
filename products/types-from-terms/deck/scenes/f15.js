/* F15 · (appl): the argument goes into the type */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.TFM, { t, line, term, box } = D;
  const n1 = v => Math.round(v * 10) / 10;
  // a rule card in parts (same geometry as D.rule), so each part can enter on its own word
  const card = (id, x, y, name, prems, concl, c, s) => {
    const gap = 44, W = v => term.w(v, s);
    const pw = prems.reduce((a, p) => a + W(p), 0) + gap * (prems.length - 1), bw = Math.max(pw, W(concl)) + 24;
    let out = '', px = x - pw / 2;
    prems.forEach(p => { out += `<g class="pr">${term(px, n1(y - s * 2.4), p, { s, wires: false })}</g>`; px += W(p) + gap; });
    out += `<g class="bar">${line(n1(x - bw / 2), n1(y - s * 1.35), n1(x + bw / 2), n1(y - s * 1.35), 'i', { sw: 1.6 })}</g>`;
    out += `<g class="cc">${term(x, y, concl, { s, a: 'middle', wires: false })}</g>`;
    out += `<g class="nm">${t(n1(x + bw / 2 + 12), n1(y - s * 1.1), name, { s: 16, c, w: 800 })}</g>`;
    return `<g id="${id}">${out}</g>`;
  };
  const s = 20, C = 'Γ ⊢ M N : B[x := N]', i0 = [...C].indexOf('B');
  const P1 = 'zeros : Πn : nat. V n', P2 = '3 : nat', CI = 'zeros 3 : V 3', cy = 350;
  const pw = term.w(P1, s) + term.w(P2, s) + 44, x2 = 450 - pw / 2 + term.w(P1, s) + 44;
  const X3 = O.at(450, CI, 12, s);
  // the dependency wire: from the 3 in the premiss down into the 3 of V 3
  const B = [[x2 + 6, cy - s * 2.4 + 8], [x2 + 6, cy - 10], [X3 + 30, cy - 50], [X3, cy - s * 0.9]];
  const WD = `M${B[0][0]} ${B[0][1]} C${B[1][0]} ${B[1][1]} ${B[2][0]} ${B[2][1]} ${B[3][0]} ${B[3][1]}`;
  const bez = p => [0, 1].map(k => { const q = 1 - p; return q * q * q * B[0][k] + 3 * q * q * p * B[1][k] + 3 * q * p * p * B[2][k] + p * p * p * B[3][k]; });

  G.SCENES.F15 = {
    title: '(appl): the argument goes into the type',
    defaults: { duration: 22.8, cues: { inst: 15.72, flow: 18.2 } },
    svg: () =>
      `<g id="hl">${box(n1(O.at(450, C, i0, s) - 8), n1(150 - s * 0.95), n1(9 * s * 0.6 + 6), n1(s * 1.3), 'c', { fo: 0.14 })}</g>` +
      card('r1', 450, 150, '(appl)', ['Γ ⊢ M : Πx : A. B', 'Γ ⊢ N : A'], C, 'a', s) +
      `<g id="cap">${t(O.at(450, C, i0 + 4, s), 195, 'the argument goes into the output type', { a: 'middle', s: 14, c: 'c' })}</g>` +
      card('r2', 450, cy, '(appl)', [P1, P2], CI, 'a', s) +
      `<g id="ctx">${O.ctxl(450, cy + 50, 'context:', 'nat : ∗, V : nat → ∗, zeros : Πn : nat. V n')}</g>` +
      `<g id="ws"><path d="${WD}" fill="none" stroke="${D.col('c')}" stroke-width="2.2" stroke-linecap="round"/></g>` +
      `<g id="wd"><path d="${WD}" fill="none" stroke="${D.col('c')}" stroke-width="2.2" stroke-dasharray="5 4"/></g>` +
      `<circle id="dot" cx="${B[0][0]}" cy="${B[0][1]}" r="4.5" fill="${D.col('c')}" opacity="0"/>`,

    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = (n && n.duration) || 22.8;
      const gi = (sel, i) => $(sel + ' .gl[data-i="' + i + '"]');
      const bump = (el, w, k = 1.45) => tl.to(el, { scale: k, transformOrigin: '50% 60%', duration: 0.22, yoyo: true, repeat: 1, ease: 'power1.out' }, w);
      const pr1 = [...$$('#r1 > .pr')], pr2 = [...$$('#r2 > .pr')];

      // the rule: name, premisses, bar, conclusion as they are spoken
      A.pop(tl, $('#r1 > .nm'), 0.1, { from: 0.4, d: 0.4 });
      sfx('flip', 0.1, 0.35);
      const w1 = at('If', 1.5, 2.16);
      tl.from(pr1[0], { y: -16, opacity: 0, duration: 0.45, ease: 'power2.out' }, w1 - 0.05);
      bump(gi('#r1 > .pr:nth-of-type(1)', 8), at('pi', w1, 3.44) - 0.05, 1.5);
      const w2 = at('and', w1, 6.0);
      tl.from(pr1[1], { y: -16, opacity: 0, duration: 0.45, ease: 'power2.out' }, w2);
      const w3 = at('then', w2, 8.0);
      tl.from($('#r1 > .bar line'), { drawSVG: '50% 50%', duration: 0.45, ease: 'power2.out' }, w3 - 0.2);
      tl.from($('#r1 > .cc'), { y: 16, opacity: 0, duration: 0.5, ease: 'power2.out' }, w3);
      sfx('flip', w3, 0.3);
      // B[x := N]: the coral box grows; N goes in where x was
      const w4 = at('with', w3, 10.96);
      tl.from($('#hl rect'), { scaleX: 0, transformOrigin: '0% 50%', opacity: 0, duration: 0.5, ease: 'power2.out' }, w4 - 0.1);
      sfx('whoosh', w4, 0.3);
      bump(gi('#r1 > .cc', 17), at('N', w4, 11.12) - 0.02, 1.6);
      bump(gi('#r1 > .cc', 12), at('x', w4, 12.16) - 0.05, 1.6);
      A.fadeUp(tl, $('#cap'), at('argument', w4, 13.2) - 0.15, { y: -8, d: 0.45 });
      A.pulse(tl, $('#hl rect'), 14.0, 1.65, { to: 0.45 });

      // the instance: zeros and 3
      const c1 = cue.inst;
      A.pop(tl, $('#r2 > .nm'), c1, { from: 0.4, d: 0.4 });
      tl.from(pr2[0], { y: -16, opacity: 0, duration: 0.45, ease: 'power2.out' }, c1);
      A.fadeIn(tl, $('#ctx'), c1 + 0.4, 0.5);
      sfx('flip', c1, 0.3);
      const th = at('three', c1, 17.44);
      tl.from(pr2[1], { y: -30, opacity: 0, duration: 0.45, ease: 'back.out(2)' }, th - 0.25);
      sfx('pop', th - 0.1, 0.35);

      // zeros 3 : V 3; the wire draws from the 3 into the type, and that 3 turns coral
      const c2 = cue.flow;
      tl.from($('#r2 > .bar line'), { drawSVG: '50% 50%', duration: 0.4, ease: 'power2.out' }, c2 - 0.1);
      tl.from($('#r2 > .cc'), { y: 16, opacity: 0, duration: 0.45, ease: 'power2.out' }, c2);
      const t3 = at('three', c2, 19.12), g3 = gi('#r2 > .cc', 12), p3 = gi('#r2 > .pr:nth-of-type(2)', 0);
      tl.from($('#ws path'), { drawSVG: 0, duration: 0.55, ease: 'power1.inOut' }, t3 - 0.6);
      tl.from($('#wd'), { opacity: 0, duration: 0.25 }, t3 - 0.05);
      tl.to($('#ws'), { opacity: 0, duration: 0.25 }, t3 - 0.05);
      sfx('zap', t3 - 0.55, 0.3);
      tl.to(g3, { fill: D.col('c'), duration: 0.15 }, t3 - 0.05);
      bump(g3, t3 - 0.05, 1.7);
      sfx('ding', t3, 0.35);

      // "the three flows along the wire": a coral bead runs it, the 3 pulses again on arrival
      const fl = at('three', t3 + 0.5, 20.24), st = { p: 0 }, dot = $('#dot');
      tl.to(p3, { fill: D.col('c'), duration: 0.15, yoyo: true, repeat: 1 }, fl - 0.1);
      bump(p3, fl - 0.1, 1.5);
      tl.set(dot, { opacity: 1 }, fl);
      tl.fromTo(st, { p: 0 }, { p: 1, duration: 0.9, ease: 'power1.inOut', onUpdate: () => {
        const [x, y] = bez(st.p); dot.setAttribute('cx', x.toFixed(1)); dot.setAttribute('cy', y.toFixed(1));
      } }, fl);
      tl.to(dot, { opacity: 0, duration: 0.15 }, fl + 0.9);
      bump(g3, fl + 0.85, 1.7);
      sfx('pop', fl + 0.9, 0.3);
      tl.to([gi('#r2 > .cc', 10), g3], { y: -3, duration: 0.25, yoyo: true, repeat: 1, stagger: 0.08 }, at('into', fl, 21.84));

      // idle: the rules drift; the caption breathes
      A.bob(tl, $('#r1'), w3 + 0.7, w4 - w3 - 0.8, 2);
      A.pulse(tl, $('#cap'), 16.2, 3.3, { to: 0.6 });
      A.pulse(tl, $('#wd'), fl + 1.0, Math.max(1.61, dur - fl - 1.1), { to: 0.5 });
    },
  };
})(window);
