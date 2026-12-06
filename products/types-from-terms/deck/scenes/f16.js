/* F16 · (abst), and the Rule Wall */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.TFM, { t, line, term, dial } = D;
  const n1 = v => Math.round(v * 10) / 10;
  // a rule card in parts (same geometry as D.rule), so each part can enter on its own word;
  // the dial is drawn on its own at the spot rule() would put it, so its needle can turn
  const card = (id, x, y, name, prems, concl, c, s, wantDial) => {
    const gap = 44, W = v => term.w(v, s);
    const pw = prems.reduce((a, p) => a + W(p), 0) + gap * (prems.length - 1), bw = Math.max(pw, W(concl)) + 24;
    let out = '', px = x - pw / 2;
    prems.forEach(p => { out += `<g class="pr">${term(px, n1(y - s * 2.4), p, { s, wires: false })}</g>`; px += W(p) + gap; });
    out += `<g class="bar">${line(n1(x - bw / 2), n1(y - s * 1.35), n1(x + bw / 2), n1(y - s * 1.35), 'i', { sw: 1.6 })}</g>`;
    out += `<g class="cc">${term(x, y, concl, { s, a: 'middle', wires: false })}</g>`;
    out += `<g class="nm">${t(n1(x + bw / 2 + 12), n1(y - s * 1.1), name, { s: 16, c, w: 800 })}</g>`;
    const DX = n1(x + bw / 2 + 12 + name.length * 16 * 0.62 + 40), DY = n1(y - s * 1.5);
    return `<g id="${id}">${out}</g>` + (wantDial ? `<g id="${id}d" data-x="${DX}" data-y="${DY}">${dial(DX, DY, 'both', { r: 13 })}</g>` : '');
  };
  const DEG = { '∗': (-2.6 + Math.PI / 2) * 180 / Math.PI, '□': (-0.55 + Math.PI / 2) * 180 / Math.PI };

  G.SCENES.F16 = {
    title: '(abst), and the Rule Wall',
    defaults: { duration: 30.32, cues: { inst: 13.6, wall: 20.64 } },
    svg: () =>
      `<g id="top">${card('r1', 500, 120, '(abst)', ['Γ, x : A ⊢ M : B', 'Γ ⊢ Πx : A. B : s'], 'Γ ⊢ λx : A. M : Πx : A. B', 'b', 18, true)}</g>` +
      `<g id="mid">${card('r2', 500, 270, '(abst)', ['n : nat ⊢ zeros n : V n', 'Πn : nat. V n : ∗'], '⊢ λn : nat. zeros n : Πn : nat. V n', 'b', 16)}` +
        `<g id="ctx">${O.ctxl(500, 305, 'context, not shown:', 'nat : ∗, V : nat → ∗, zeros : Πn : nat. V n')}</g></g>` +
      `<g id="wall">${O.rrow(500, 400, O.RULES, 15, 14, { pi: 1 })}</g>` +
      `<g id="cap">${t(500, 470, 'seven rules; the three with Π say: the output may depend on the input', { a: 'middle', s: 15, c: 'c' })}</g>`,

    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = (n && n.duration) || 30.32;
      const gi = (sel, i) => $(sel + ' .gl[data-i="' + i + '"]');
      const bump = (el, w, k = 1.45) => tl.to(el, { scale: k, transformOrigin: '50% 60%', duration: 0.22, yoyo: true, repeat: 1, ease: 'power1.out' }, w);
      const pr1 = [...$$('#r1 > .pr')], pr2 = [...$$('#r2 > .pr')];

      // (abst): name, first premiss, conclusion, then the Π premiss with its dial
      A.pop(tl, $('#r1 > .nm'), 0.2, { from: 0.4, d: 0.4 });
      sfx('flip', 0.2, 0.35);
      tl.to($('#r1 > .nm'), { scale: 1.25, transformOrigin: '0% 50%', duration: 0.22, yoyo: true, repeat: 1 }, at('pi', 1, 1.76) - 0.05);
      const w1 = at('if', 2, 3.04);
      tl.from(pr1[0], { y: -16, opacity: 0, duration: 0.45, ease: 'power2.out' }, w1 - 0.05);
      const w2 = at('then', w1, 6.8);
      tl.from($('#r1 > .bar line'), { drawSVG: '50% 50%', duration: 0.45, ease: 'power2.out' }, w2 - 0.25);
      tl.from($('#r1 > .cc'), { y: 16, opacity: 0, duration: 0.5, ease: 'power2.out' }, w2);
      sfx('flip', w2, 0.3);
      bump(gi('#r1 > .cc', 4), at('lambda', w2, 6.96) + 0.05, 1.5);
      bump(gi('#r1 > .cc', 16), at('pi', w2, 8.96) - 0.05, 1.5);
      const w3 = at('provided', w2, 11.28);
      tl.from(pr1[1], { y: -16, opacity: 0, duration: 0.45, ease: 'power2.out' }, w3 - 0.1);
      sfx('flip', w3, 0.3);
      // its Sort Dial: the Π may be a type or a kind; one sweep each way
      const dg = $('#r1d'), nd = dg.querySelector('line'), og = `${dg.dataset.x} ${dg.dataset.y}`;
      A.pop(tl, dg, w3 + 0.15, { from: 0.3, d: 0.4 });
      const wf = at('well', w3, 12.48);
      tl.to(nd, { rotation: DEG['∗'], svgOrigin: og, duration: 0.35, ease: 'back.out(2)' }, wf - 0.25);
      tl.to(nd, { rotation: DEG['□'], svgOrigin: og, duration: 0.45, ease: 'back.out(2)' }, wf + 0.3);
      tl.to(nd, { rotation: 0, svgOrigin: og, duration: 0.35, ease: 'power2.inOut' }, wf + 0.85);
      sfx('tick', wf - 0.25, 0.35); sfx('tick', wf + 0.3, 0.35);
      bump(gi('#r1 > .pr:nth-of-type(2)', 16), wf - 0.25, 1.6);

      // the instance: λn : nat. zeros n : Πn : nat. V n
      const c1 = cue.inst;
      A.pop(tl, $('#r2 > .nm'), c1, { from: 0.4, d: 0.4 });
      tl.from(pr2, { y: -16, opacity: 0, duration: 0.45, stagger: 0.2, ease: 'power2.out' }, c1 + 0.05);
      A.fadeIn(tl, $('#ctx'), c1 + 0.5, 0.5);
      sfx('flip', c1, 0.3);
      const la = at('lambda', c1, 14.64);
      tl.from($('#r2 > .bar line'), { drawSVG: '50% 50%', duration: 0.4, ease: 'power2.out' }, la - 0.3);
      tl.from($('#r2 > .cc'), { y: 14, opacity: 0, duration: 0.45, ease: 'power2.out' }, la - 0.1);
      const pi = at('pi', la, 17.52);
      tl.to([22, 23, 25, 27, 28, 29, 30].map(i => gi('#r2 > .cc', i)), { y: -4, duration: 0.2, yoyo: true, repeat: 1, stagger: 0.05 }, pi - 0.05);
      tl.to([32, 34].map(i => gi('#r2 > .cc', i)), { scale: 1.4, transformOrigin: '50% 60%', duration: 0.2, yoyo: true, repeat: 1, stagger: 0.12 }, at('V', pi, 19.12) - 0.05);

      // the Rule Wall: seven pills drop in, then the three rewritten ones get their coral Π badges
      const c2 = cue.wall, pills = [...$$('#wall .rp')], badges = [...$$('#wall .pib')];
      tl.from(pills, { y: -60, opacity: 0, duration: 0.6, stagger: 0.1, ease: 'bounce.out' }, c2);
      sfx('patter', c2 + 0.1, 0.4);
      tl.to(pills, { y: -5, duration: 0.15, yoyo: true, repeat: 1, stagger: 0.07 }, at('seven', c2, 22.16) - 0.05);
      const th = at('three', c2, 23.52);
      tl.from(badges, { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.4, stagger: 0.18, ease: 'back.out(3)' }, th - 0.1);
      sfx('pop', th - 0.05, 0.35); sfx('pop', th + 0.13, 0.3); sfx('pop', th + 0.31, 0.3);
      tl.to([$('#top'), $('#mid')], { opacity: 0.55, duration: 0.5 }, th + 0.6);
      A.fadeUp(tl, $('#cap'), at('All', th, 25.04) - 0.15, { y: 8, d: 0.5 });
      const dp = at('depend', th, 28.64);
      tl.to(badges, { scale: 1.35, transformOrigin: '50% 50%', duration: 0.22, yoyo: true, repeat: 1, stagger: 0.1 }, dp - 0.15);
      sfx('chime', dp, 0.35);

      // idle: the rule drifts, the instance drifts, the wall's caption breathes
      A.bob(tl, $('#top'), w2 + 0.8, w3 - w2 - 1, 2);
      A.bob(tl, $('#mid'), la + 0.6, c2 - la - 0.7, 2);
      A.pulse(tl, $('#ctx'), c1 + 1.2, la + 3 - c1 - 1.2, { to: 0.55 });
      A.bob(tl, $('#wall'), th + 0.8, dur - th - 0.9, 2);
    },
  };
})(window);
