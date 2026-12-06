/* F38 · Too weak */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, term, arr, line, badge, check, pill } = D;

  // the Trouble Card (same layout as the kit's trouble()), with hooks for animation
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

  const NUMS = [['zero := λf : α → α. λx : α. x', 70], ['one := λf : α → α. λx : α. fx', 110], ['two := λf : α → α. λx : α. f(fx)', 150]];
  // the f's applied in the body of a numeral
  const fs = src => { const ch = [...src], b = src.lastIndexOf('. ') + 2; return ch.map((c, i) => (i >= b && c === 'f' ? i : -1)).filter(i => i >= 0); };

  G.SCENES.F38 = {
    title: 'Too weak',
    defaults: { duration: 19.68, cues: { add: 8, card: 11.92, weak: 13.76 } },
    svg: () => NUMS.map(([s, y], i) => `<g id="nm${i}">${term(60, y, s, { s: 18, wires: false })}</g>`).join('') +
      `<g id="br">${line(470, 64, 470, 146, 'd')}</g><g id="ba">${D.arrG('bar', 480, 105, 560, 105, 'd')}</g>` +
      `<g id="bd">${badge(570, 105, '(α → α) → α → α', { s: 20, a: 'start' })}</g><g id="bc">${t(570, 145, 'every numeral, the same type', { s: 14, c: 'd' })}</g>` +
      `<g id="pa">${pill(60, 196, 'addition ✓', 'g', { s: 16 })}</g><g id="pm">${pill(200, 196, 'multiplication ✓', 'g', { s: 16 })}</g>` +
      `<g id="ab">${t(400, 218, '… and that\'s about it', { s: 18, w: 700 })}</g>` +
      `<g id="sw">${t(60, 266, 'definable on these numerals: only polynomial-like functions (Schwichtenberg, 1976)', { s: 14, c: 'd' })}</g>` +
      tcard('tc', 330, 310, { struck: [0, 1, 2], weak: 1 }),

    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = n ? n.duration : 19.68;
      // numerals: apply f, n times
      const nb = at('Numbers', 0, 2);
      NUMS.forEach((_, i) => A.fadeUp(tl, $(`#nm${i}`), nb - 0.2 + i * 0.4));
      sfx('flip', nb - 0.2, 0.3);
      const ap = at('apply', nb, 3.76);
      NUMS.forEach(([s], i) => {
        const sel = fs(s).map(k => `#nm${i} .gl[data-i="${k}"]`).join(', ');
        if (sel) tl.to($$(sel), { attr: { fill: '#ffbf5e' }, duration: 0.3, yoyo: true, repeat: 3 }, ap + i * 0.25);
      });
      // every numeral, one type
      const ev = at('every', ap, 5.8);
      A.draw(tl, $('#br line'), ev, { d: 0.4 });
      A.arrow(tl, $('#bar'), ev + 0.4, 0.4);
      const sm = at('same', ev, 6.96);
      A.pop(tl, $('#bd'), sm - 0.1);
      sfx('pop', sm, 0.35);
      A.fadeIn(tl, $('#bc'), sm + 0.4);

      // addition ✓, multiplication ✓ … and that's about it
      const c1 = cue.add;
      const ad = at('add', c1, c1 + 0.36), mu = at('multiply', c1, c1 + 1.2);
      A.pop(tl, $('#pa'), ad - 0.1);
      sfx('blip', ad, 0.35);
      A.pop(tl, $('#pm'), mu - 0.1);
      sfx('blip', mu, 0.35);
      const abt = at('about', mu, c1 + 2.9);
      A.fadeUp(tl, $('#ab'), abt - 0.4);
      A.fadeIn(tl, $('#sw'), abt + 0.3);

      // the Trouble Card returns, all three struck
      const c2 = cue.card;
      tl.from($('#tc'), { y: 60, opacity: 0, duration: 0.7, ease: 'power3.out' }, c2 - 0.1);
      sfx('whoosh', c2 - 0.1, 0.3);
      const eve = at('everything,', c2, c2 + 1);
      tl.to($$('#tc .tc-ck'), { scale: 1.35, transformOrigin: '50% 50%', duration: 0.18, yoyo: true, repeat: 1, stagger: 0.12 }, eve);
      sfx('ding', eve, 0.3);

      // …and a new red tag slides on: too weak
      const c3 = cue.weak;
      const bg = $('#tc .tc-bg'), wk = $('#tc .tc-weak');
      tl.from(bg, { attr: { height: 142 }, duration: 0.4, ease: 'power2.out' }, c3 + 0.1);
      tl.from(wk, { x: -240, opacity: 0, duration: 0.6, ease: 'power3.out' }, c3 + 0.3);
      sfx('zap', c3 + 0.4, 0.35);
      const tm = at('too', c3, c3 + 1.7);
      tl.to(wk.querySelector('rect'), { attr: { 'fill-opacity': 0.4 }, duration: 0.3, yoyo: true, repeat: 1 }, tm);
      A.shake(tl, wk, at('can\'t', tm, c3 + 3.4), 3);

      // gentle idle motion
      A.bob(tl, $('#bd'), sm + 0.6, Math.max(1.4, c1 - sm - 0.8), 2);
      A.pulse(tl, wk.querySelector('rect'), at('can\'t', tm, c3 + 3.4) + 0.5, Math.max(0.8, dur - c3 - 3.6), { to: 0.4 });
      tl.to({}, { duration: 0.01 }, dur + 1.1);
    },
  };
})(window);
