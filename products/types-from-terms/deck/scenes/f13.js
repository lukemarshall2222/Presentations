/* F13 · Four rules that don't change */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, line, term, dial } = D;
  const n1 = v => Math.round(v * 10) / 10;
  // a rule card split into parts (same geometry as D.rule), so each part can enter on its own word;
  // the dial is drawn on its own at the spot rule() would put it, so its needle can turn
  const card = (id, x, y, name, prems, concl, c, o = {}) => {
    const s = o.s || 16, ns = 16, gap = 44, W = v => term.w(v, s);
    const pw = prems.reduce((a, p) => a + W(p), 0) + gap * Math.max(0, prems.length - 1);
    const bw = Math.max(pw, W(concl)) + 24;
    let out = '', px = x - pw / 2;
    prems.forEach(p => { out += `<g class="pr">${term(px, n1(y - s * 2.4), p, { s, wires: false })}</g>`; px += W(p) + gap; });
    if (prems.length) out += `<g class="bar">${line(n1(x - bw / 2), n1(y - s * 1.35), n1(x + bw / 2), n1(y - s * 1.35), 'i', { sw: 1.6 })}</g>`;
    out += `<g class="cc">${term(x, y, concl, { s, a: 'middle', wires: false })}</g>`;
    out += `<g class="nm">${t(n1(x + bw / 2 + 12), n1(y - (prems.length ? s * 1.1 : 0)), name, { s: ns, c, w: 800 })}</g>`;
    if (o.side) out += `<g class="sd">${t(n1(x + bw / 2 + 12), n1(y + (prems.length ? s * 0.6 : s * 1.3)), o.side, { s: 13, c: 'd' })}</g>`;
    const DX = n1(x + bw / 2 + 12 + name.length * ns * 0.62 + 40), DY = n1(y - (prems.length ? s * 1.5 : s * 0.4));
    const dl = o.dial ? `<g id="${id}d" data-x="${DX}" data-y="${DY}">${dial(DX, DY, 'both', { r: 13 })}</g>` : '';
    return `<g id="${id}">${out}</g>${dl}`;
  };
  const cap = (id, x, y, s) => `<g id="${id}">${t(x, y, s, { a: 'middle', s: 13, c: 'd' })}</g>`;
  // needle turns (degrees) from 'both' (straight up) to ∗ (left) and □ (right)
  const DEG = { '∗': (-2.6 + Math.PI / 2) * 180 / Math.PI, '□': (-0.55 + Math.PI / 2) * 180 / Math.PI };

  G.SCENES.F13 = {
    title: 'Four rules that don\'t change',
    defaults: { duration: 32.4, cues: { sortvar: 6.08, weak: 20.56, conv: 26.16 } },
    svg: () =>
      `<g id="pr">${t(500, 50, 'nothing is a type (or a kind) until the rules derive it', { a: 'middle', s: 16, c: 's', w: 700 })}</g>` +
      `<g id="gS">${card('rS', 240, 150, '(sort)', [], '∅ ⊢ ∗ : □', 'q', { s: 18 })}${cap('kS', 240, 190, 'the one axiom')}</g>` +
      `<g id="gV">${card('rV', 700, 150, '(var)', ['Γ ⊢ A : s'], 'Γ, x : A ⊢ x : A', 'd', { dial: 1 })}${cap('kV', 700, 190, 'a declaration whose type is checked')}</g>` +
      `<g id="gW">${card('rW', 240, 320, '(weak)', ['Γ ⊢ A : B', 'Γ ⊢ C : s'], 'Γ, x : C ⊢ A : B', 's', { dial: 1 })}${cap('kW', 240, 360, 'add a declaration at the end')}</g>` +
      `<g id="gC">${card('rC', 690, 320, '(conv)', ['Γ ⊢ A : B', 'Γ ⊢ B′ : s'], 'Γ ⊢ A : B′', 'f', { dial: 1, side: 'if B =β B′' })}${cap('kC', 690, 375, 'swap a type for one it computes to')}</g>`,

    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = (n && n.duration) || 32.4;
      const P = (id, cls) => [...$$(`#${id} > .${cls}`)];

      // a card builds: name pops, premisses drop, the bar draws, the conclusion rises
      const enter = (id, w) => {
        A.pop(tl, $(`#${id} > .nm`), w, { from: 0.4, d: 0.4 });
        const pr = P(id, 'pr');
        if (pr.length) tl.from(pr, { y: -14, opacity: 0, duration: 0.4, stagger: 0.12, ease: 'power2.out' }, w + 0.1);
        const bar = $(`#${id} > .bar line`);
        if (bar) tl.from(bar, { drawSVG: '50% 50%', duration: 0.4, ease: 'power2.out' }, w + 0.25);
        tl.from($(`#${id} > .cc`), { y: 14, opacity: 0, duration: 0.45, ease: 'power2.out' }, w + 0.35);
        sfx('flip', w, 0.35);
      };
      // the Sort Dial on a card: pops in; later sweeps to ∗, to □, and back to both
      const dialIn = (id, w) => { A.pop(tl, $(`#${id}d`), w, { from: 0.3, d: 0.45 }); sfx('blip', w, 0.25); };
      const sweep = (id, w1, w2) => {
        const g = $(`#${id}d`), nd = g.querySelector('line'), o = `${g.dataset.x} ${g.dataset.y}`;
        tl.to(nd, { rotation: DEG['∗'], svgOrigin: o, duration: 0.35, ease: 'back.out(2)' }, w1);
        tl.to(nd, { rotation: DEG['□'], svgOrigin: o, duration: 0.45, ease: 'back.out(2)' }, w2);
        tl.to(nd, { rotation: 0, svgOrigin: o, duration: 0.4, ease: 'power2.inOut' }, w2 + 0.55);
        sfx('tick', w1, 0.35); sfx('tick', w2, 0.35);
        const [ms, mb] = g.querySelectorAll('.gl');
        tl.to(ms, { scale: 1.5, transformOrigin: '50% 60%', duration: 0.18, yoyo: true, repeat: 1 }, w1 + 0.05);
        tl.to(mb, { scale: 1.5, transformOrigin: '50% 60%', duration: 0.18, yoyo: true, repeat: 1 }, w2 + 0.05);
      };
      const bump = (el, w, s = 1.4) => tl.to(el, { scale: s, transformOrigin: '50% 60%', duration: 0.22, yoyo: true, repeat: 1, ease: 'power1.out' }, w);

      // the principle
      A.fadeUp(tl, $('#pr'), 0.15, { y: 10, d: 0.6 });
      bump($('#pr'), at('derive', 3, 4.68) - 0.05, 1.05);
      A.pulse(tl, $('#pr'), 1.2, 3.3, { to: 0.6 });

      // (sort): the one axiom, ∗ : □
      const c1 = cue.sortvar;
      enter('rS', c1);
      const so = at('Sort:', c1, 8.96);
      bump($('#rS > .nm'), so - 0.05, 1.3);
      A.fadeUp(tl, $('#kS'), at('axiom,', so, 10.16) - 0.15, { y: 6, d: 0.4 });
      const cS = $$('#rS > .cc .gl');
      bump(cS[2], at('star', so, 11.28) - 0.05, 1.5);
      bump(cS[4], at('box.', so, 12.48) - 0.05, 1.5);
      sfx('ding', at('box.', so, 12.48), 0.3);

      // (var): a declaration goes on the shelf once its type is checked; the dial: a type or a kind
      const va = at('Variable:', c1, 13.76);
      enter('rV', va);
      dialIn('rV', va + 0.5);
      A.fadeUp(tl, $('#kV'), at('declaration', va, 14.96) - 0.1, { y: 6, d: 0.4 });
      tl.to($$('#rV > .cc .gl'), { fill: D.col('s'), duration: 0.25, yoyo: true, repeat: 1, stagger: 0.03 }, at('shelf', va, 15.92) - 0.2);
      tl.to(P('rV', 'pr'), { opacity: 0.45, duration: 0.25, yoyo: true, repeat: 1 }, at('checked,', va, 17.36) - 0.2);
      const vT = at('type', at('is', at('whether', va, 17.92), 18.56), 19.04), vK = at('kind.', vT, 19.84);
      sweep('rV', vT - 0.1, vK - 0.1);

      // (weak): add a declaration at the end, if its type is well formed
      const c2 = cue.weak;
      enter('rW', c2);
      dialIn('rW', c2 + 0.5);
      A.fadeUp(tl, $('#kW'), at('add', c2, 22.0) - 0.1, { y: 6, d: 0.4 });
      const wd = at('declaration', c2, 22.72);
      tl.to($$('#rW > .cc .gl'), { fill: D.col('s'), duration: 0.25, yoyo: true, repeat: 1, stagger: 0.03 }, wd);
      const wT = at('type', at('its', c2, 24.16), 24.48);
      tl.to(P('rW', 'pr')[1], { y: -4, duration: 0.25, yoyo: true, repeat: 1 }, wT - 0.2);
      sweep('rW', wT - 0.1, at('formed.', wT, 25.36) - 0.15);

      // (conv): swap a type for one it computes to, if the new one is well formed
      const c3 = cue.conv;
      enter('rC', c3);
      dialIn('rC', c3 + 0.5);
      A.fadeUp(tl, $('#kC'), at('swapped', c3, 28.32) - 0.1, { y: 6, d: 0.4 });
      const cm = at('computes', c3, 29.44);
      A.fadeIn(tl, $('#rC > .sd'), cm - 0.2, 0.4);
      tl.to($('#rC > .sd'), { x: 4, duration: 0.2, yoyo: true, repeat: 1 }, cm + 0.3);
      const nw = at('new', cm, 30.72);
      sweep('rC', nw - 0.1, at('formed', nw, 31.76) - 0.15);

      // idle: the cards drift gently once they are in
      A.bob(tl, $('#gS'), c1 + 1, dur - c1 - 1.2, 2);
      A.bob(tl, $('#gV'), va + 1.2, c2 - va - 1.2, 2);
      A.bob(tl, $('#gW'), c2 + 1.2, c3 - c2 - 1.2, 2);
      A.pulse(tl, $('#kC'), c3 + 2.8, dur - c3 - 2.9, { to: 0.55 });
      A.pulse(tl, $('#kV'), c2 + 0.5, dur - c2 - 0.6, { to: 0.6 });
    },
  };
})(window);
