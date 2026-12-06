/* F29 · Vetting pays */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, arr, you } = D;

  // a gauge whose arc (.arc) can draw on and whose value text (.val) can count up
  const gaugeG = (id, x, y, v, label, c, vs) => {
    const r = 56, a = Math.PI * (1 - v), ex = x + r * Math.cos(a), ey = y - r * Math.sin(a);
    return `<g id="${id}"><g class="trk"><path d="M${x - r} ${y} A${r} ${r} 0 0 1 ${x + r} ${y}" fill="none" stroke="${D.P.k}" stroke-width="10" stroke-linecap="round"/>` +
      t(x, y + 26, label, { a: 'middle', s: 13, c: 'd', w: 600 }) + '</g>' +
      `<path class="arc" d="M${x - r} ${y} A${r} ${r} 0 0 1 ${ex.toFixed(1)} ${ey.toFixed(1)}" fill="none" stroke="${D.col(c)}" stroke-width="10" stroke-linecap="round"/>` +
      `<g class="val">${t(x, y - 8, vs, { a: 'middle', s: 20, c, w: 800 })}</g></g>`;
  };
  // a small pen for "you"
  const pen = (x, y) => `<g transform="translate(${x} ${y}) rotate(35)"><rect x="-4" y="-26" width="8" height="40" rx="2" fill="#ffbf5e"/><rect x="-4" y="-26" width="8" height="8" rx="2" fill="#ebe7e0"/><path d="M-4 14 L0 24 L4 14 Z" fill="#ebe7e0"/></g>`;

  G.SCENES.F29 = {
    title: 'Vetting pays',
    defaults: { duration: 27.76, cues: { notes: 4.48, gauges: 14.96, caption: 22.68 } },
    svg: () =>
      `<g id="you">${you(90, 160, { l: 'you' })}</g>` +
      `<g id="pen">${pen(136, 150)}</g>` +
      `<g id="n1"><g transform="rotate(-3 330 150)">${box(180, 80, 300, 140, 'i', { fo: 0.12 })}<rect x="300" y="70" width="60" height="18" rx="2" fill="#ebe7e0" opacity=".3"/>${t(196, 112, 'Death ON the day of travel:', { s: 15, w: 700 })}${t(196, 140, 'covered, or only before it?', { s: 15 })}</g></g>` +
      `<g id="n2"><g transform="rotate(2 690 150)">${box(540, 80, 320, 140, 'i', { fo: 0.12 })}<rect x="670" y="70" width="60" height="18" rx="2" fill="#ebe7e0" opacity=".3"/>${t(556, 112, '5-hour delay refund:', { s: 15, w: 700 })}${t(556, 140, 'only if you didn\'t travel?', { s: 15 })}</g></g>` +
      `<g id="lU">${t(200, 300, 'unvetted', { a: 'middle', s: 16, c: 'd', w: 700 })}</g>` +
      `<g id="lV">${t(700, 300, 'vetted', { a: 'middle', s: 16, c: 'g', w: 700 })}</g>` +
      gaugeG('gS0', 130, 400, 0.968, 'soundness', 'a', '96.8%') + gaugeG('gR0', 280, 400, 0.25, 'recall', 'd', '25%') +
      `<g id="ar">${arr(380, 380, 560, 380, 'i')}</g>` +
      gaugeG('gS1', 630, 400, 1, 'soundness', 'g', '100%') + gaugeG('gR1', 780, 400, 0.455, 'recall', 'g', '45.5%') +
      `<g id="cap">${t(500, 500, '≈⅓ of tests held out from vetting · "several person-hours" of vetting · airline case study, paper Appendix', { a: 'middle', s: 13, c: 'd' })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 27.76;
      A.pop(tl, $('#you'), 0.3, { from: 0.5 });
      A.bob(tl, $('#you'), 1, dur - 1.6, 3);

      // the two sticky notes slap on, slightly rotated
      const slap = (el, at0, ox, oy, rot) => {
        tl.from(el, { scale: 1.6, rotation: rot, opacity: 0, y: -30, svgOrigin: `${ox} ${oy}`, duration: 0.28, ease: 'power3.in' }, at0);
        tl.to(el, { scaleY: 0.94, scaleX: 1.04, svgOrigin: `${ox} ${oy}`, duration: 0.08, yoyo: true, repeat: 1, ease: 'power1.out' }, at0 + 0.28);
        sfx('snip', at0 + 0.26, 0.55);
      };
      const n1 = cue.notes, n2 = at('Does', n1 + 1, 8.48);
      slap($('#n1'), n1 - 0.2, 330, 150, -14);
      A.type(tl, $$('#n1 text')[0], n1 + 0.15, { d: 1.3 });
      A.type(tl, $$('#n1 text')[1], at('or', n1, 6.84), { d: 1.1 });
      slap($('#n2'), n2 - 0.2, 690, 150, 12);
      A.type(tl, $$('#n2 text')[0], n2 + 0.15, { d: 1.0 });
      A.type(tl, $$('#n2 text')[1], at('require', n2, 10.48), { d: 1.1 });
      // gentle sway so the notes feel stuck on paper
      tl.to($('#n1'), { rotation: 1.2, svgOrigin: '330 80', duration: 1.6, yoyo: true, repeat: 11, ease: 'sine.inOut' }, n1 + 1);
      tl.to($('#n2'), { rotation: -1.2, svgOrigin: '690 80', duration: 1.7, yoyo: true, repeat: 9, ease: 'sine.inOut' }, n2 + 0.8);

      // only a person can answer: the pen hops up beside "you"
      const per = at('person', n2, 13.04);
      tl.from($('#pen'), { y: 30, opacity: 0, rotation: -40, svgOrigin: '136 170', duration: 0.5, ease: 'back.out(2.5)' }, per - 0.1);
      tl.to($('#pen'), { rotation: 10, svgOrigin: '136 170', duration: 0.12, yoyo: true, repeat: 5 }, per + 0.5);
      sfx('pop', per - 0.1, 0.45);

      // before and after vetting: gauges sweep up, numbers count
      const sweep = (id, at0, v, fmt, d = 1.1) => {
        tl.from($(`#${id} .arc`), { drawSVG: 0, duration: d, ease: 'power2.out' }, at0);
        const txt = $(`#${id} .val text`), st = { v: 0 };
        tl.from($(`#${id} .val`), { opacity: 0, duration: 0.2 }, at0);
        tl.to(st, { v, duration: d, ease: 'power2.out', onUpdate: () => { txt.textContent = fmt(st.v); } }, at0);
      };
      const pct1 = x => `${x.toFixed(1)}%`, pct0 = x => `${Math.round(x)}%`;
      const g = cue.gauges;
      A.fadeUp(tl, $('#lU'), g);
      tl.from($$('#gS0 .trk, #gR0 .trk'), { opacity: 0, scale: 0.7, transformOrigin: '50% 100%', duration: 0.4, stagger: 0.12, ease: 'back.out(2)' }, g + 0.1);
      const snd = at('soundness', g, 16.72);
      sweep('gS0', snd, 96.8, pct1, 1.3);
      sweep('gR0', snd + 0.3, 25, pct0, 1.0);
      sfx('tick', snd, 0.4);

      const to = at('to', snd, 19.28);
      A.arrow(tl, $('#ar'), to - 0.3, 0.45);
      sfx('whoosh', to - 0.3, 0.4);
      A.fadeUp(tl, $('#lV'), to);
      tl.from($$('#gS1 .trk, #gR1 .trk'), { opacity: 0, scale: 0.7, transformOrigin: '50% 100%', duration: 0.4, stagger: 0.12, ease: 'back.out(2)' }, to);
      const hun = at('hundred', to, 19.64);
      sweep('gS1', hun, 100, pct0, 0.9);
      sfx('chime', hun + 0.8, 0.45);
      tl.to($('#gS1 .val'), { scale: 1.25, transformOrigin: '50% 50%', duration: 0.18, yoyo: true, repeat: 1 }, hun + 0.9);
      const rec = at('recall', hun, 20.8);
      sweep('gR1', rec, 45.5, pct1, 1.0);
      tl.to($('#gR1 .val'), { scale: 1.25, transformOrigin: '50% 50%', duration: 0.18, yoyo: true, repeat: 1 }, rec + 1.0);
      sfx('pop', rec + 1.0, 0.4);
      // idle: the vetted arcs glow
      tl.to($$('#gS1 .arc, #gR1 .arc'), { opacity: 0.6, duration: 0.9, yoyo: true, repeat: 5, ease: 'sine.inOut' }, rec + 1.4);

      A.fadeUp(tl, $('#cap'), cue.caption);
      tl.to($('#lV text'), { scale: 1.12, transformOrigin: '50% 50%', duration: 0.3, yoyo: true, repeat: 1 }, at('homework', cue.caption, 26.96));
    },
  };
})(window);
