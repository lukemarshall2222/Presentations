/* F21 · When couriers disagree */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, pill, bridge, courier, conf, verdict } = D;
  const CR = [[130, 140], [200, 156], [270, 140]];
  const GX = 830, GY = 180, GR = 56;
  const onArc = v => [GX + GR * Math.cos(Math.PI * (1 - v)), GY - GR * Math.sin(Math.PI * (1 - v))];
  const env = (x, y, c) => `<rect x="${x + 6}" y="${y - 8}" width="20" height="14" rx="2" fill="#e9e5dd" stroke="${c}" stroke-width="1.5"/><path d="M${x + 6} ${y - 8} L${x + 16} ${y} L${x + 26} ${y - 8}" fill="none" stroke="${c}" stroke-width="1.5"/>`;
  const CHIP = 'Three Ways: "flip the property"   →   here: "translate 3×, agree by proof"';
  const CHIPW = pill.width(CHIP, 14);

  G.SCENES.F21 = {
    title: 'When couriers disagree',
    defaults: { duration: 27.28, cues: { claims: 3.52, dial: 10.32, callback: 19.28 } },
    svg: () => {
      const [ax, ay] = onArc(2 / 3), [bx, by] = onArc(1 / 3);
      return D.railG('rail', G.RAIL.av) +
        `<g id="br">${bridge(60, 340, 170, { sag: 30 })}</g>` +
        CR.map(([x, y], i) => `<g class="cr" id="cr${i}">${i === 2 ? `<g id="crR">${courier(x, y, { c: 'r' })}</g><g id="crV">${courier(x, y)}</g>` : courier(x, y)}</g>`).join('') +
        CR.map(([x, y], i) => `<g class="env" id="env${i}">${env(x, y, i === 2 ? '#ff6b6b' : '#b39dff')}</g>`).join('') +
        `<g id="cA">${box(400, 80, 290, 110, 'a', { fo: 0.1 })}${t(416, 108, 'claim A', { s: 13, c: 'a', w: 800 })}<g class="ln">${t(416, 136, 'C: ¬isEntryAllowed', { s: 13, m: 1, c: 'a' })}</g></g>` +
        `<g id="bA">${conf(660, 110, '2/3', 'a')}</g>` +
        `<g id="cB">${box(400, 210, 290, 110, 'r', { fo: 0.1 })}${t(416, 238, 'claim B', { s: 13, c: 'r', w: 800 })}<g class="ln">${t(416, 266, 'C: needsCredits', { s: 13, m: 1, c: 'r' })}</g></g>` +
        `<g id="bB">${conf(660, 240, '1/3', 'r')}</g>` +
        `<g id="gauge"><path class="bg" d="M${GX - GR} ${GY} A${GR} ${GR} 0 0 1 ${GX + GR} ${GY}" fill="none" stroke="#343a46" stroke-width="10" stroke-linecap="round"/>` +
          `<path class="fg" d="M${GX - GR} ${GY} A${GR} ${GR} 0 0 1 ${GX + GR} ${GY}" fill="none" stroke="#ebe7e0" stroke-width="10" stroke-linecap="round"/>` +
          `<g id="needle"><path d="M${GX + GR + 20} ${GY - 7} L${GX + GR + 9} ${GY} L${GX + GR + 20} ${GY + 7} Z" fill="#ebe7e0"/></g>` +
          `<g class="val">${t(GX, GY - 8, '3/3', { a: 'middle', s: 20, c: 'i', w: 800 })}</g>` +
          `<g class="lab">${t(GX, GY + 26, 'threshold', { a: 'middle', s: 13, c: 'd', w: 600 })}</g>` +
          `<circle id="dA" cx="${ax.toFixed(1)}" cy="${ay.toFixed(1)}" r="6" fill="#ffbf5e" stroke="#16181d" stroke-width="2"/>` +
          `<circle id="dB" cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="6" fill="#ff6b6b" stroke="#16181d" stroke-width="2"/></g>` +
        `<g id="amb">${verdict(830, 290, 'TRANSLATION AMBIGUOUS', { s: 14 })}</g>` +
        `<g id="cap">${t(545, 360, 'neither reaches 3/3 → shown side by side', { a: 'middle', s: 13, c: 'd' })}</g>` +
        `<defs><clipPath id="f21clip"><rect id="f21cr" x="146" y="436" width="${(CHIPW + 8).toFixed(1)}" height="40"/></clipPath></defs>` +
        `<g id="chip"><g class="bgp">${pill(150, 440, ' ', 'in', { s: 14, w: CHIPW })}</g>` +
          `<g clip-path="url(#f21clip)">${t(150 + CHIPW / 2, 440 + 16 + 14 * 0.36, CHIP, { a: 'middle', s: 14, c: 'i', w: 600 })}</g></g>`;
    },

    build(tl, { $, $$, cue, at, sfx }) {
      const rail = $('#rail');
      A.fadeIn(tl, rail, 0, 0.4);
      A.light(tl, rail, 2, 0.3);
      A.draw(tl, $$('#br > path'), 0.1, { d: 0.6, stagger: 0.1 });
      tl.from($$('#br > line, #br > rect'), { opacity: 0, duration: 0.3, stagger: 0.03 }, 0.3);

      // replay: three couriers cross again
      CR.forEach(([x], i) => {
        const el = $(`#cr${i}`), s = 0.2 + i * 0.15, d = 1.9;
        tl.from(el, { x: -10 + i * 60 - x, duration: d, ease: 'power1.inOut' }, s);
        tl.from(el, { opacity: 0, duration: 0.3 }, s);
        tl.to(el, { y: -6, duration: 0.16, yoyo: true, repeat: 11, ease: 'sine.inOut' }, s);
      });
      sfx('patter', 0.2, 0.45);
      // ...but one of them turns red
      const df = at('different', 1.5, 2.48);
      tl.to($('#crV'), { opacity: 0, duration: 0.35 }, df);
      tl.from($('#crR'), { opacity: 0, duration: 0.35 }, df);
      A.shake(tl, $('#cr2'), df + 0.2, 4);
      sfx('zap', df, 0.45);

      // envelopes fly into two candidate claims
      const cl = cue.claims;
      CR.forEach(([x, y], i) => {
        const e = $(`#env${i}`), s = cl + 0.1 + i * 0.15, ty = i === 2 ? 265 : 135;
        tl.set(e, { opacity: 0 }, 0);
        tl.fromTo(e, { opacity: 1 }, { x: 545 - (x + 16), y: ty - (y - 1), scale: 2.2, transformOrigin: '50% 50%', opacity: 0, duration: 0.5, ease: 'power2.in', immediateRender: false }, s);
      });
      sfx('whoosh', cl + 0.1, 0.4);
      tl.from($('#cA'), { scale: 0.3, opacity: 0, svgOrigin: '545 135', duration: 0.45, ease: 'back.out(1.7)' }, cl + 0.5);
      tl.from($('#cB'), { scale: 0.3, opacity: 0, svgOrigin: '545 265', duration: 0.45, ease: 'back.out(1.7)' }, cl + 0.75);
      A.type(tl, $('#cA .ln text'), cl + 0.8, { cps: 40 });
      A.type(tl, $('#cB .ln text'), cl + 1.1, { cps: 40 });
      sfx('flip', cl + 0.5, 0.45);
      const tw = at('two', cl + 2.5, 7.2), on = at('one', tw, 8.64);
      A.pop(tl, $('#bA'), tw, { ease: 'back.out(3)' });
      tl.to($$('#cr0, #cr1'), { y: -12, duration: 0.16, yoyo: true, repeat: 1, stagger: 0.1 }, tw);
      A.pop(tl, $('#bB'), on, { ease: 'back.out(3)' });
      tl.to($('#cr2'), { y: -12, duration: 0.16, yoyo: true, repeat: 1 }, on);
      sfx('pop', tw, 0.45);
      sfx('pop', on, 0.4);

      // the threshold dial: all three must agree
      const dl = cue.dial;
      A.fadeIn(tl, $('#gauge .bg'), dl, 0.3);
      A.fadeIn(tl, $('#gauge .lab'), dl + 0.1, 0.4);
      A.draw(tl, $('#gauge .fg'), dl + 0.3, { d: 1.1, ease: 'power2.inOut' });
      tl.from($('#needle'), { rotation: -180, svgOrigin: `${GX} ${GY}`, duration: 1.1, ease: 'power2.inOut' }, dl + 0.3);
      tl.from($('#needle'), { opacity: 0, duration: 0.2 }, dl + 0.3);
      sfx('tick', dl + 0.3, 0.4);
      const th = at('three', dl, dl + 1.4);
      A.pop(tl, $('#gauge .val'), th, { ease: 'back.out(3)' });
      // the two claims try the dial and fall short
      const ag = at('agree', th, dl + 2.2);
      const [ax, ay] = onArc(2 / 3), [bx, by] = onArc(1 / 3);
      tl.from($('#dA'), { attr: { cx: 660, cy: 110 }, opacity: 0, duration: 0.6, ease: 'power2.inOut' }, ag);
      tl.from($('#dB'), { attr: { cx: 660, cy: 240 }, opacity: 0, duration: 0.6, ease: 'power2.inOut' }, ag + 0.2);
      A.shake(tl, $('#bA'), ag + 0.7, 4);
      A.shake(tl, $('#bB'), ag + 0.9, 4);
      sfx('blip', ag + 0.6, 0.35);
      tl.to($('#needle'), { rotation: -8, svgOrigin: `${GX} ${GY}`, duration: 0.25, yoyo: true, repeat: 3, ease: 'sine.inOut' }, ag + 1.3);

      // so Arc doesn't guess: TRANSLATION AMBIGUOUS
      const am = at('ambiguous', ag, dl + 6.4);
      tl.from($('#amb'), { scale: 2.4, opacity: 0, svgOrigin: '830 290', duration: 0.35, ease: 'power3.in' }, am - 0.25);
      sfx('stamp', am + 0.1, 0.65);
      const bo = at('both', am, am + 1.3);
      A.fadeUp(tl, $('#cap'), bo, { y: 8 });
      tl.to($$('#cA > rect, #cB > rect'), { attr: { 'stroke-width': 4 }, duration: 0.22, yoyo: true, repeat: 3 }, bo);

      // callback chip, revealed in two halves as they are spoken; fit the pill to the real text width
      const cb = cue.callback, ctx = $('#chip > g[clip-path] text'), cx = 150 + CHIPW / 2;
      let tw0 = CHIPW - 26, half = tw0 * 0.47;
      try {
        const w = ctx.getComputedTextLength();
        if (w > 50) { tw0 = w; half = ctx.getSubStringLength(0, CHIP.indexOf('→') + 1); }
      } catch (e) { /* keep the estimate */ }
      const pr = $('#chip .bgp rect');
      pr.setAttribute('x', (cx - tw0 / 2 - 22).toFixed(1));
      pr.setAttribute('width', (tw0 + 44).toFixed(1));
      const cr = $('#f21cr');
      cr.setAttribute('x', (cx - tw0 / 2 - 4).toFixed(1));
      tl.from($('#chip .bgp'), { scaleX: 0, opacity: 0, svgOrigin: `${cx - tw0 / 2 - 22} 456`, duration: 0.45, ease: 'power2.out' }, cb);
      tl.set(cr, { attr: { width: 0 } }, 0);
      tl.to(cr, { attr: { width: half + 4 }, duration: 2.0, ease: 'none' }, cb + 0.3);
      const hr = at('here', cb, cb + 3.3);
      tl.to(cr, { attr: { width: tw0 + 12 }, duration: 3.2, ease: 'none' }, hr);
      sfx('chime', cb, 0.35);

      // idle
      $$('.cr').forEach((el, i) => A.bob(tl, el, 3 + i * 0.3, 23.5 - i * 0.3, 2));
      A.bob(tl, [$('#bA'), $('#bB')], on + 2.5, 26.5 - on - 2.5, 2);
      tl.to($('#amb'), { opacity: 0.8, duration: 0.8, yoyo: true, repeat: 7, ease: 'sine.inOut' }, am + 1.2);
    },
  };
})(window);
