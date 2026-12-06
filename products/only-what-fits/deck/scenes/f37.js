/* F37 · Not every function has a fixed point */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, term, arr, line, check, pill } = D;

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
  const strike = (tl, root, i, at) => {
    const l = root.querySelector(`.tc-l[data-i="${i}"]`);
    tl.from(l.querySelector('text'), { attr: { fill: '#ebe7e0' }, duration: 0.3 }, at + 0.3);
    tl.from(l.querySelector('.tc-st line'), { drawSVG: 0, duration: 0.5, ease: 'power2.inOut' }, at);
    tl.from(l.querySelector('.tc-ck'), { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.4, ease: 'back.out(3)' }, at + 0.45);
  };

  // the argument as a chain: one dot per step down the left margin, joined as each step arrives
  const DOTS = [64, 98, 154, 208, 314, 366, 418];
  const chain = () => DOTS.map((y, i) =>
    (i ? `<line class="ch-l" data-i="${i}" x1="22" y1="${DOTS[i - 1] + 6}" x2="22" y2="${y - 6}" stroke="#4a5263" stroke-width="2"/>` : '') +
    `<circle class="ch-d" data-i="${i}" cx="22" cy="${y}" r="4.5" fill="${i === 5 ? '#ff6b6b' : '#9aa3b5'}"/>`).join('');

  G.SCENES.F37 = {
    title: 'Not every function has a fixed point',
    defaults: { duration: 30.88, cues: { types: 11.12, cr: 15.52, sr: 19.2, contra: 24.08, gone: 25.28 } },
    svg: () => tcard('tc', 630, 30, { struck: [0, 1], anim: 2 }) + `<g id="ch">${chain()}</g>` +
      `<g id="s0a">${t(40, 70, 'take', { s: 17, c: 'd' })}${term(88, 70, 'F : σ → τ', { s: 20, wires: false })}</g>` +
      `<g id="s0b">${t(212, 70, 'with', { s: 17, c: 'd' })}${term(256, 70, 'σ ≢ τ', { s: 20, type: true })}</g>` +
      `<g id="s0c">${t(40, 104, 'and suppose', { s: 17, c: 'd' })}${term(148, 104, 'FM =β M', { s: 20, wires: false })}</g>` +
      `<g id="s1a">${term(40, 160, 'M : σ', { s: 20, wires: false })}</g>` +
      `<g id="s1b">${t(118, 160, ', so', { s: 17, c: 'd' })}${term(160, 160, 'FM : τ', { s: 20, wires: false })}</g>` +
      `<g id="s2a">${t(40, 214, 'Church–Rosser: a common reduct N', { s: 17 })}</g>` +
      `<g id="s2t">${term(400, 196, 'FM', { s: 20, a: 'middle', wires: false })}${term(560, 196, 'M', { s: 20, a: 'middle', wires: false })}</g>` +
      `<g id="s2l">${arr(412, 204, 470, 246, 'g', { dash: 1 })}</g><g id="s2r">${arr(548, 204, 492, 246, 'g', { dash: 1 })}</g>` +
      `<g id="s2n">${term(480, 272, 'N', { s: 20, a: 'middle', wires: false, ink: 'g' })}</g>` +
      `<g id="s3a">${t(40, 320, 'Subject Reduction, twice:', { s: 17 })}</g>` +
      `<g id="s3b">${term(270, 320, 'N : τ', { s: 20, wires: false })}</g>` +
      `<g id="s3c">${t(345, 320, 'and', { s: 17, c: 'd' })}${term(385, 320, 'N : σ', { s: 20, wires: false })}</g>` +
      `<g id="s4">${t(40, 372, 'Uniqueness of Types: contradiction', { s: 17, c: 'r', w: 700 })}</g>` +
      `<g id="s4x">${t(345, 373, '✗', { s: 22, c: 'r', w: 800 })}</g>` +
      `<g id="s5">${t(40, 424, 'and the fixed-point trick was built from xx anyway', { s: 15, c: 'd' })}</g>` +
      `<g id="s5g">${t(500, 505, 'all three troubles, gone; unique outcomes and clean substitution carry over', { a: 'middle', s: 17, c: 'g', w: 700 })}</g>`,

    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = n ? n.duration : 30.88;
      const AMB = '#ffbf5e', T = '#b39dff';
      const dot = (i, when) => {
        const d = $(`#ch .ch-d[data-i="${i}"]`), l = $(`#ch .ch-l[data-i="${i}"]`);
        if (l) tl.from(l, { drawSVG: 0, duration: 0.3, ease: 'power1.inOut' }, when - 0.3);
        tl.from(d, { scale: 0, transformOrigin: '50% 50%', duration: 0.3, ease: 'back.out(3)' }, when);
      };
      // the card slides in, two lines already struck; the third glows
      tl.from($('#tc'), { x: 380, opacity: 0, duration: 0.8, ease: 'power3.out' }, 0.05);
      sfx('whoosh', 0.05, 0.3);
      tl.to($$('#tc .tc-l[data-i="2"] text'), { attr: { fill: '#ff6b6b' }, duration: 0.35, yoyo: true, repeat: 3 }, at('fixed', 0, 2.64) - 0.2);

      // take F : σ → τ with σ ≢ τ, and suppose FM =β M
      const tk = at('Take', 2, 3.92);
      dot(0, tk);
      A.fadeUp(tl, $('#s0a'), tk);
      A.fadeUp(tl, $('#s0b'), at('differ,', tk, tk + 3.6) - 0.4);
      const sp = at('suppose', tk, tk + 4.6);
      dot(1, sp);
      A.fadeUp(tl, $('#s0c'), sp);
      sfx('blip', sp, 0.3);

      // M : σ, so FM : τ
      const c1 = cue.types, mm = at('M', c1, c1 + 0.6);
      dot(2, mm - 0.2);
      A.fadeUp(tl, $('#s1a'), mm - 0.2);
      const fm = at('F', mm, c1 + 2.2);
      A.fadeUp(tl, $('#s1b'), fm - 0.1);
      tl.to($$('#s1a .gl[data-i="4"], #s1b .gl[data-i="5"]'), { attr: { fill: AMB }, duration: 0.3, yoyo: true, repeat: 1 }, at('tau.', fm, c1 + 3.4) - 0.1);

      // Church–Rosser: a common reduct N
      const c2 = cue.cr;
      dot(3, c2);
      A.fadeUp(tl, $('#s2a'), c2);
      A.fadeIn(tl, $('#s2t'), c2 + 0.5);
      const rd = at('reduce', c2, c2 + 1.3);
      tl.from($$('#s2l, #s2r'), { opacity: 0, y: -10, duration: 0.5, stagger: 0.15, ease: 'power2.out' }, rd);
      const nn = at('N.', rd, c2 + 2.8);
      A.pop(tl, $('#s2n'), nn - 0.3);
      sfx('pop', nn - 0.3, 0.35);

      // Subject Reduction, twice: N : τ and N : σ
      const c3 = cue.sr;
      dot(4, c3);
      A.fadeUp(tl, $('#s3a'), c3);
      const ta = at('tau,', c3, c3 + 2.3);
      A.fadeUp(tl, $('#s3b'), ta - 0.3);
      const sg = at('sigma.', ta, c3 + 3.9);
      A.fadeUp(tl, $('#s3c'), sg - 0.3);
      tl.to($$('#s3b .gl[data-i="4"], #s3c .gl[data-i="4"]'), { attr: { fill: '#ffffff' }, duration: 0.3, yoyo: true, repeat: 3 }, sg + 0.1);

      // Uniqueness of Types: contradiction
      const c4 = cue.contra;
      dot(5, c4 - 0.1);
      A.fadeUp(tl, $('#s4'), c4 - 0.1);
      A.pop(tl, $('#s4x'), c4 + 0.3, { from: 2.2, ease: 'power3.in', d: 0.3 });
      A.shake(tl, $('#s4x'), c4 + 0.65, 4);
      sfx('zap', c4 + 0.3, 0.4);
      tl.to($$('#s3b .gl[data-i="4"], #s3c .gl[data-i="4"]'), { attr: { fill: '#ff6b6b' }, duration: 0.3, yoyo: true, repeat: 1 }, c4 + 0.3);

      // all three gone: the last line is struck
      const c5 = cue.gone;
      strike(tl, $('#tc'), 2, c5 + 0.1);
      sfx('snip', c5 + 0.1, 0.4);
      sfx('chime', c5 + 0.6, 0.4);
      tl.to($('#tc .tc-bg'), { attr: { 'fill-opacity': 0.2 }, duration: 0.4, yoyo: true, repeat: 1 }, at('gone.', c5, c5 + 1.4));
      dot(6, c5 + 0.9);
      A.fadeUp(tl, $('#s5'), c5 + 0.9);
      A.fadeUp(tl, $('#s5g'), at('everything', c5, c5 + 2.4) - 0.2);

      // gentle idle motion
      A.bob(tl, $('#tc'), 1, Math.max(1.4, tk - 1.2), 2);
      A.pulse(tl, $('#s2n'), nn + 0.4, Math.max(0.8, c3 - nn - 0.6), { to: 0.5 });
      A.pulse(tl, $$('#ch circle'), c5 + 2.6, Math.max(0.8, dur - c5 - 2.8), { to: 0.5 });
      tl.to({}, { duration: 0.01 }, dur + 1.0);
    },
  };
})(window);
