/* F35 · No self-application */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, term, droste, line, check, pill } = D;

  // the Trouble Card (same layout as the kit's trouble()), with hooks for an animated strike
  const TR = ['self-application is allowed', 'computations can run forever', 'every term has a fixed point'];
  const tcard = (id, x, y, o = {}) => {
    const w = 340, lh = 30, h0 = 52 + TR.length * lh, h = h0 + (o.weak ? 40 : 0), st = new Set(o.struck || []);
    let s = `<rect class="tc-bg" x="0" y="0" width="${w}" height="${h}" rx="10" fill="#ff6b6b" fill-opacity=".07" stroke="#ff6b6b" stroke-width="2"/>` +
      t(16, 28, 'the trouble', { s: 15, c: 'r', w: 800 });
    TR.forEach((tx, i) => {
      const yy = 58 + i * lh, on = st.has(i) || o.anim === i;
      s += `<g class="tc-l" data-i="${i}">${t(16, yy, '− ' + tx, { s: 14, c: on ? 'd' : 'i' })}` +
        (on ? `<g class="tc-st">${line(14, yy - 5, 22 + tx.length * 6.75, yy - 5, 'g', { sw: 2.5 })}</g><g class="tc-ck">${check(w - 22, yy + 1, 'g', 18)}</g>` : '') + '</g>';
    });
    if (o.weak) s += `<g class="tc-weak">${pill(16, h0 - 8, 'too weak: can\'t compute most functions', 'r', { s: o.ws || 12, h: 26 })}</g>`;
    return `<g id="${id}"><g transform="translate(${x} ${y})${o.k ? ` scale(${o.k})` : ''}">${s}</g></g>`;
  };
  // the new strike: the green line draws across, the text dims, the tick pops
  const strike = (tl, root, i, at) => {
    const l = root.querySelector(`.tc-l[data-i="${i}"]`);
    tl.from(l.querySelector('text'), { attr: { fill: '#ebe7e0' }, duration: 0.3 }, at + 0.3);
    tl.from(l.querySelector('.tc-st line'), { drawSVG: 0, duration: 0.5, ease: 'power2.inOut' }, at);
    tl.from(l.querySelector('.tc-ck'), { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.4, ease: 'back.out(3)' }, at + 0.45);
  };

  G.SCENES.F35 = {
    title: 'No self-application',
    defaults: { duration: 21.36, cues: { gen: 6.64, uniq: 14.56, imp: 18, strike: 19.2 } },
    svg: () => tcard('tc', 630, 30, { anim: 0 }) +
      `<g id="sup">${t(40, 80, 'suppose', { s: 17, c: 'd' })}${term(120, 80, 'Γ ⊢ MM : τ', { s: 22, wires: false })}</g>` +
      `<g id="gh">${t(40, 140, 'Generation, (appl):', { s: 15, c: 'a', w: 700 })}</g>` +
      `<g id="g1">${term(40, 178, 'Γ ⊢ M : σ → τ', { s: 20, wires: false })}${t(250, 178, 'as the function', { s: 14, c: 'd' })}</g>` +
      `<g id="g2">${term(40, 214, 'Γ ⊢ M : σ', { s: 20, wires: false })}${t(250, 214, 'as the argument', { s: 14, c: 'd' })}</g>` +
      `<g id="uh">${t(40, 270, 'Uniqueness of Types:', { s: 15, c: '#ee8fd8', w: 700 })}</g>` +
      `<g id="eq">${term(40, 308, 'σ → τ ≡ σ', { s: 26, type: true, tyc: 'r' })}</g>` +
      `<g id="dro">${droste(40, 340, 380, 100, 3, { c: 'r' })}</g>` +
      `<g id="imp">${t(440, 398, 'impossible', { s: 18, c: 'r', w: 800 })}</g>` +
      `<g id="fin">${t(500, 515, 'no term can be applied to itself', { a: 'middle', s: 18, c: 'g', w: 700 })}</g>`,

    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = n ? n.duration : 21.36;
      const AMB = '#ffbf5e';
      // the Trouble Card slides back in, nothing struck yet
      tl.from($('#tc'), { x: 380, opacity: 0, duration: 0.8, ease: 'power3.out' }, 0.2);
      sfx('whoosh', 0.2, 0.3);
      tl.to($$('#tc .tc-l[data-i="0"] text'), { attr: { fill: '#ff6b6b' }, duration: 0.3, yoyo: true, repeat: 1 }, 1.3);
      // suppose MM has a type
      const sp = at('Suppose', 1.5, 2.8);
      A.typeTerm(tl, $('#sup'), sp, { per: 0.06 });
      A.fadeIn(tl, $('#sup > text'), sp, 0.3);
      sfx('type', sp, 0.25);
      tl.to($$('#sup .gl[data-i="4"], #sup .gl[data-i="5"]'), { attr: { fill: AMB }, duration: 0.3, yoyo: true, repeat: 3 }, at('applied', sp, sp + 2.1));

      // Generation: the first M is a function, the second its input
      const c1 = cue.gen;
      A.fadeUp(tl, $('#gh'), c1);
      sfx('flip', c1, 0.25);
      const f1 = at('first', c1, c1 + 1.4), f2 = at('second', c1, c1 + 5);
      tl.to($('#sup .gl[data-i="4"]'), { attr: { fill: AMB }, duration: 0.3, yoyo: true, repeat: 3 }, f1);
      A.fadeUp(tl, $('#g1'), f1 + 0.2);
      tl.to($$('#g1 .gl[data-i="8"], #g1 .gl[data-i="10"], #g1 .gl[data-i="12"]'), { attr: { fill: '#ffffff' }, duration: 0.25, yoyo: true, repeat: 1 }, at('sigma', f1, f1 + 1.9));
      tl.to($('#sup .gl[data-i="5"]'), { attr: { fill: AMB }, duration: 0.3, yoyo: true, repeat: 3 }, f2);
      A.fadeUp(tl, $('#g2'), f2 + 0.2);

      // Uniqueness of Types: those two types are one and the same
      const c2 = cue.uniq;
      A.fadeUp(tl, $('#uh'), c2);
      tl.to($$('#g1 .gl[data-i="8"], #g1 .gl[data-i="10"], #g1 .gl[data-i="12"], #g2 .gl[data-i="8"]'), { attr: { fill: '#ee8fd8' }, duration: 0.3, yoyo: true, repeat: 3 }, c2 + 0.4);
      const th = at('those', c2, c2 + 1.6);
      A.typeTerm(tl, $('#eq'), th, { per: 0.09 });
      sfx('type', th, 0.25);

      // impossible: the box inside a box inside a box
      const c3 = cue.imp;
      const rects = $$('#dro rect'), labs = $$('#dro text');
      tl.from(rects, { opacity: 0, scale: 0.85, transformOrigin: '50% 50%', duration: 0.35, stagger: 0.18, ease: 'back.out(1.6)' }, c3 - 0.3);
      tl.from([...labs].reverse(), { opacity: 0, duration: 0.25, stagger: 0.15 }, c3);
      A.pop(tl, $('#imp'), c3 + 0.1);
      A.shake(tl, $('#eq'), c3 + 0.1, 4);
      sfx('zap', c3, 0.4);

      // the first line of the Trouble Card is struck
      const c4 = cue.strike;
      strike(tl, $('#tc'), 0, c4);
      sfx('snip', c4, 0.4);
      sfx('ding', c4 + 0.5, 0.35);
      A.fadeUp(tl, $('#fin'), c4 + 0.3);

      // gentle idle motion
      A.bob(tl, $('#tc'), 1.2, Math.max(1.4, c1 - 1.6), 2);
      A.pulse(tl, labs[0], c3 + 1, Math.max(0.8, dur - c3 - 1.4), { to: 0.4 });
      tl.to({}, { duration: 0.01 }, dur + 1.1);
    },
  };
})(window);
