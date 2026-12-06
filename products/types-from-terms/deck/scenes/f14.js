/* F14 · (form), rewritten for Π */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.TFM, { t, line, term, dial, box } = D;
  const n1 = v => Math.round(v * 10) / 10;
  // the rule card, in parts (same geometry as D.rule(450, 150, '(form)', [P1, P2], C, 't', { s: 20 }))
  const s = 20, P1 = 'Γ ⊢ A : ∗', P2 = 'Γ, x : A ⊢ B : s', C = 'Γ ⊢ Πx : A. B : s';
  const W = v => term.w(v, s), pw = W(P1) + W(P2) + 44, bw = Math.max(pw, W(C)) + 24;
  const x1 = 450 - pw / 2, x2 = x1 + W(P1) + 44, cw = s * 0.6, py = 150 - s * 2.4;
  const DX = 780, DY = 124;
  const DEG = { '∗': (-2.6 + Math.PI / 2) * 180 / Math.PI, '□': (-0.55 + Math.PI / 2) * 180 / Math.PI };

  G.SCENES.F14 = {
    title: '(form), rewritten for Π',
    defaults: { duration: 38.16, cues: { shelf: 15.04, pinned: 20.72, dial: 25.6 } },
    svg: () =>
      // opening: the three rules that change, with their coral Π badges
      `<g id="three">${O.rrow(500, 240, [['(form)', 't'], ['(appl)', 'a'], ['(abst)', 'b']], 18, 24, { pi: 1 })}</g>` +
      `<g id="hlx">${box(n1(x2 - 5), n1(py - s * 0.95), 8 * cw + 10, s * 1.3, 'c', { fo: 0.12 })}</g>` +
      `<g id="hls">${box(n1(x1 + 8 * cw - 5), n1(py - s * 0.95), cw + 10, s * 1.3, 'q', { fo: 0.12 })}</g>` +
      `<g id="rule">` +
        `<g id="p1">${term(x1, n1(py), P1, { s, wires: false })}</g>` +
        `<g id="p2">${term(x2, n1(py), P2, { s, wires: false })}</g>` +
        `<g id="bar">${line(n1(450 - bw / 2), n1(150 - s * 1.35), n1(450 + bw / 2), n1(150 - s * 1.35), 'i', { sw: 1.6 })}</g>` +
        `<g id="cc">${term(450, 150, C, { s, a: 'middle', wires: false })}</g>` +
        `<g id="nm">${t(n1(450 + bw / 2 + 12), n1(150 - s * 1.1), '(form)', { s: 16, c: 't', w: 800 })}</g>` +
      `</g>` +
      `<g id="dl">${dial(DX, DY, 'both', { r: 14 })}</g>` +
      `<g id="dlab">${t(DX, DY + 14 + 16, 'on B only', { a: 'middle', s: 12, c: 'q' })}</g>` +
      `<g id="cx">${t(x2 + 4 * cw, 62, 'B may mention x, so x : A goes on its shelf', { a: 'middle', s: 14, c: 'c' })}</g>` +
      `<g id="cs">${t(330, 205, 'pinned: the input is always a value', { a: 'middle', s: 14, c: 'q' })}</g>` +
      `<g id="i1"><g class="tm">${O.ty(250, 330, 'Πn : nat. nat : ∗', { s: 22, a: 'middle' })}</g><g class="dd">${dial(250, 385, 'both', { r: 13 })}</g>` +
        `<g class="cp">${t(250, 430, 'a function type', { a: 'middle', s: 14, c: 'd' })}</g></g>` +
      `<g id="i2"><g class="tm">${O.ty(700, 330, 'Πn : nat. ∗ : □', { s: 22, a: 'middle' })}</g><g class="dd">${dial(700, 385, 'both', { r: 13 })}</g>` +
        `<g class="cp">${t(700, 430, 'the kind of a family', { a: 'middle', s: 14, c: 'd' })}</g></g>`,

    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = (n && n.duration) || 38.16;
      const needle = $('#dl line');
      const swing = (deg, w, d = 0.45) => tl.to(needle, { rotation: deg, svgOrigin: `${DX} ${DY}`, duration: d, ease: 'back.out(2)' }, w);
      const gi = (sel, i) => $(sel + ' .gl[data-i="' + i + '"]');
      const bump = (el, w, k = 1.4, o = '50% 60%') => tl.to(el, { scale: k, transformOrigin: o, duration: 0.22, yoyo: true, repeat: 1, ease: 'power1.out' }, w);

      // "Three rules change": the three Π-badged pills, then they clear for (form)
      const pills = [...$$('#three .rp')], badges = [...$$('#three .pib')];
      tl.from(pills, { y: -40, opacity: 0, duration: 0.5, stagger: 0.18, ease: 'bounce.out' }, 0.1);
      sfx('pop', 0.15, 0.35);
      tl.from(badges, { scale: 0, transformOrigin: '50% 50%', duration: 0.35, stagger: 0.15, ease: 'back.out(3)' }, at('same', 1, 3.12) - 0.2);
      sfx('blip', at('same', 1, 3.12) - 0.1, 0.3);
      const fm = at('Formation', 3, 4.24);
      tl.to(pills.slice(1), { y: 30, opacity: 0, duration: 0.4, stagger: 0.08, ease: 'power2.in' }, fm - 0.55);
      tl.to(pills[0], { x: 304, y: -134, scale: 0.6, opacity: 0, duration: 0.5, ease: 'power2.in' }, fm - 0.45);

      // (form): name, premisses, bar, conclusion as they are spoken
      A.pop(tl, $('#nm'), fm - 0.05, { from: 0.4, d: 0.4 });
      sfx('flip', fm, 0.35);
      bump($$('#nm text'), at('pi', fm, 5.52) - 0.05, 1.25, '0% 50%');
      tl.from($('#p1'), { y: -16, opacity: 0, duration: 0.45, ease: 'power2.out' }, at('if', fm, 6.84) - 0.05);
      const bb = at('B', fm, 8.4);
      tl.from($('#p2'), { y: -16, opacity: 0, duration: 0.45, ease: 'power2.out' }, bb - 0.1);
      tl.from($('#bar line'), { drawSVG: '50% 50%', duration: 0.5, ease: 'power2.out' }, at('then', bb, 11.6) - 0.3);
      tl.from($('#cc'), { y: 16, opacity: 0, duration: 0.5, ease: 'power2.out' }, at('then', bb, 11.6));
      sfx('flip', at('then', bb, 11.6), 0.3);
      // the Sort Dial joins the card and hunts once
      const wf = at('formed', 13.5, 13.92);
      A.pop(tl, $('#dl'), wf - 0.1, { from: 0.3, d: 0.45 });
      sfx('blip', wf, 0.3);
      tl.to(needle, { rotation: 25, svgOrigin: `${DX} ${DY}`, duration: 0.4, ease: 'sine.inOut', yoyo: true, repeat: 1 }, wf + 0.4);

      // change one: x : A goes on the second premiss's shelf
      const c1 = cue.shelf;
      tl.from($('#hlx rect'), { scaleX: 0, transformOrigin: '0% 50%', opacity: 0, duration: 0.5, ease: 'power2.out' }, c1);
      sfx('whoosh', c1, 0.3);
      A.fadeUp(tl, $('#cx'), c1 + 0.25, { y: -8, d: 0.45 });
      tl.to([gi('#p2', 3), gi('#p2', 5), gi('#p2', 7)], { scale: 1.45, transformOrigin: '50% 60%', duration: 0.22, yoyo: true, repeat: 1, stagger: 0.08 }, at('x', c1, 17.04) - 0.05);
      tl.to([gi('#p2', 11), gi('#cc', 12)], { scale: 1.45, transformOrigin: '50% 60%', duration: 0.22, yoyo: true, repeat: 1 }, at('B', c1, 18.8) - 0.05);
      tl.to(gi('#p2', 3), { scale: 1.45, transformOrigin: '50% 60%', duration: 0.22, yoyo: true, repeat: 1 }, at('x', 19.5, 19.84) - 0.05);

      // change two: the first premiss is pinned at ∗
      const c2 = cue.pinned;
      tl.from($('#hls rect'), { scale: 0, transformOrigin: '50% 50%', opacity: 0, duration: 0.45, ease: 'back.out(2)' }, c2);
      sfx('pop', c2 + 0.05, 0.3);
      const st = gi('#p1', 8);
      bump(st, at('star:', c2, 22.08) - 0.05, 1.6, '50% 55%');
      sfx('stamp', at('star:', c2, 22.08), 0.3);
      A.fadeUp(tl, $('#cs'), at('input', c2, 23.2) - 0.25, { y: 8, d: 0.45 });

      // the dial works on the second premiss only; ∗ builds function types, □ builds kinds of families
      const c3 = cue.dial;
      A.fadeIn(tl, $('#dlab'), c3, 0.4);
      tl.to($('#dl circle'), { attr: { 'stroke-width': 4 }, duration: 0.2, yoyo: true, repeat: 1 }, c3 + 0.1);
      const sGl = [gi('#p2', 15), gi('#cc', 16)];
      tl.to(sGl, { scale: 1.7, fill: D.col('q'), transformOrigin: '50% 70%', duration: 0.25, yoyo: true, repeat: 1, stagger: 0.12 }, at('second', c3, 26.72) - 0.05);
      tl.to($('#hlx rect'), { opacity: 0.35, duration: 0.3 }, c3 + 0.2);
      tl.to($('#hls rect'), { opacity: 0.35, duration: 0.3 }, c3 + 0.2);

      const inst = (id, v, w, wc) => {
        const g = $(`#${id}`), dd = g.querySelector('.dd'), [cx, cy] = id === 'i1' ? [250, 385] : [700, 385];
        tl.from(g.querySelector('.tm'), { y: 16, opacity: 0, duration: 0.5, ease: 'power2.out' }, w);
        A.pop(tl, dd, w + 0.05, { from: 0.3, d: 0.4 });
        tl.to(dd.querySelector('line'), { rotation: DEG[v], svgOrigin: `${cx} ${cy}`, duration: 0.45, ease: 'back.out(2)' }, w + 0.4);
        tl.to(dd.querySelectorAll('.gl')[v === '∗' ? 1 : 0], { fill: D.col('d'), duration: 0.3 }, w + 0.5);
        A.fadeUp(tl, g.querySelector('.cp'), wc - 0.15, { y: 6, d: 0.4 });
        sfx('tick', w + 0.4, 0.4);
      };
      const os = at('star,', c3, 28.72);
      swing(DEG['∗'], os - 0.3);
      sfx('tick', os - 0.3, 0.4);
      inst('i1', '∗', os - 0.1, at('function', os, 29.84));
      tl.to([10, 11, 12, 16].map(i => gi('#i1 .tm', i)), { scale: 1.3, transformOrigin: '50% 60%', duration: 0.22, yoyo: true, repeat: 1 }, at('nat.', os, 32.32) - 0.1);
      const ob = at('box,', os + 2, 33.44);
      swing(DEG['□'], ob - 0.3, 0.5);
      sfx('tick', ob - 0.3, 0.4);
      inst('i2', '□', ob - 0.1, at('kinds', ob, 34.64));
      tl.to([10, 14].map(i => gi('#i2 .tm', i)), { scale: 1.4, transformOrigin: '50% 60%', duration: 0.22, yoyo: true, repeat: 1 }, at('star.', ob, 37.44) - 0.1);
      swing(0, at('star.', ob, 37.44) - 0.05, 0.4);

      // idle: the pinned box and the shelf box breathe; the rule drifts
      A.pulse(tl, $('#cx'), c1 + 1, c2 - c1 - 1, { to: 0.55 });
      A.pulse(tl, $('#cs'), at('input', c2, 23.2) + 0.5, c3 - at('input', c2, 23.2) - 0.5, { to: 0.55 });
      A.bob(tl, $('#rule'), fm + 1, c1 - fm - 1.1, 2);
      A.bob(tl, [$('#i1')], os + 1.4, dur - os - 1.5, 2);
    },
  };
})(window);
