/* F22 · The broken twin */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.OWF, { t, term, flags, stamp, shape, spark, badge } = D;
  const SRC = 'λy : α → β. λz : β. yz';
  // the plug, drawn in parts so the β can jam against the α socket
  const S = 28, R = S * 0.62, PX = 560, PY = 360, AX = PX - 3.2 * R, FW = badge.w('α → β', S);

  G.SCENES.F22 = {
    title: 'The broken twin',
    defaults: { duration: 13.44, cues: { search: 4, jam: 5.6, verdict: 11.68 } },
    svg: () =>
      `<g id="tm">${term(500, 70, SRC, { s: 30, a: 'middle', mark: { 17: 'r' } })}</g>` +
      `<text id="ghost" x="${O.at(500, SRC, 17, 30)}" y="70" font-size="30" fill="#b39dff" text-anchor="middle" font-weight="500" class="mono">α</text>` +
      `<g id="cap0">${t(500, 108, 'one letter changed: z : β', { a: 'middle', s: 14, c: 'd' })}</g>` +
      `<g id="fl">${flags(330, 175, [{ flag: 'y : α → β', n: '(a)', f: 11 }, { flag: 'z : β', n: '(b)', f: 12 },
        { line: 'yz : ?', n: '(l)', why: '(appl)?', whyc: 'a', f: 13, mark: { 5: 'a' } }], { s: 18, lh: 46 })}</g>` +
      `<g id="pl"><g id="body">` +
        `<rect x="${PX}" y="${PY - S * 0.85}" width="${FW + R}" height="${S * 1.7}" rx="8" fill="#b39dff" fill-opacity=".12" stroke="#b39dff" stroke-width="1.8"/>` +
        `<circle cx="${PX}" cy="${PY}" r="${R + 4}" fill="#16181d"/>` +
        `<g id="sock">${shape(PX, PY, 'α', R, { dash: 1, fo: 0.05 })}</g>` +
        term(PX + R + FW / 2 + 2, PY + S * 0.36, 'α → β', { s: S, a: 'middle', type: true, wires: false }) +
        t(PX + R + FW / 2 + 2, PY - S * 0.85 - 9, 'y', { a: 'middle', s: 15, c: 'd', m: 1 }) + `</g>` +
        `<g id="argT"><g id="argR">${shape(AX, PY, 'β', R, { c: 'r', fo: 0.4 })}</g>${t(AX, PY - R * 1.1 - 10, 'z', { a: 'middle', s: 15, c: 'd', m: 1 })}</g>` +
        `<g id="spk">${spark(PX - 1.6 * R, PY - R * 1.3, 'r', 8)}</g>` +
        `<g id="jam">${t(PX - 1.6 * R, PY + R * 2.4, 'jam', { a: 'middle', s: 13, c: 'r', w: 800 })}</g>` +
      `</g>` +
      `<g id="cap1">${t(560, 425, 'y wants an α; z is a β', { s: 15, c: 'd' })}</g>` +
      `<g id="stamp">${stamp(500, 500, 'NO TYPE', 'r', { s: 22 })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 13.44;
      // the twin types itself; then one letter flips: α becomes a red β
      const gx = O.at(500, SRC, 17, 30), b = $$('#tm .gl[data-i="17"]');
      tl.from($$('#tm .gl:not([data-i="17"])'), { opacity: 0, duration: 0.01, stagger: 0.03 }, 0.1);
      A.wires(tl, $('#tm'), 0.7);
      sfx('type', 0.1, 0.3);
      const flip = at('letter,', 0, 0.8) + 0.1;
      tl.from($('#ghost'), { opacity: 0, duration: 0.01 }, 0.1 + 16 * 0.03);
      tl.to($('#ghost'), { scaleY: 0, svgOrigin: `${gx} 60`, duration: 0.22, ease: 'power2.in' }, flip);
      tl.to($('#ghost'), { opacity: 0, duration: 0.01 }, flip + 0.22);
      tl.from(b, { opacity: 0, scaleY: 0, svgOrigin: `${gx} 60`, duration: 0.3, ease: 'back.out(2.5)' }, flip + 0.22);
      sfx('flip', flip, 0.45);
      A.fadeUp(tl, $('#cap0'), at('beta.', 0, 3.04) - 0.2);
      tl.to(b, { scale: 1.35, svgOrigin: `${gx} 60`, duration: 0.25, yoyo: true, repeat: 1 }, at('beta.', 0, 3.04));
      A.bob(tl, $('#tm'), 1.5, 2.6, 2);

      // the same search: flags go up, then the application goal
      const sc = cue.search;
      A.steps(tl, $('#fl'), { 11: sc + 0.05, 12: sc + 0.45, 13: sc + 0.95 });
      sfx('whoosh', sc + 0.05, 0.3);

      // at the application: the plug
      const jm = cue.jam;
      const appl = $$('#fl .sf[data-f="13"] text:not(.gl)').filter(e => e.textContent === '(appl)?');
      tl.to(appl, { attr: { fill: '#ffbf5e' }, scale: 1.15, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1 }, at('application,', jm, 5.84));
      A.pop(tl, $('#body'), jm + 0.6, { from: 0.6 });
      sfx('pop', jm + 0.6, 0.4);
      // y wants an α: the socket glows
      const wa = at('alpha,', jm, 7.68);
      tl.to($('#sock'), { scale: 1.3, svgOrigin: `${PX} ${PY}`, duration: 0.3, yoyo: true, repeat: 1, ease: 'sine.inOut' }, wa - 0.2);
      A.fadeUp(tl, $('#cap1'), at('wants', jm, 7.2));
      // z is a β: the triangle slides in, jams against the socket, tilts away
      const zt = at('z', jm, 8.64), hit = at('beta.', zt, 9.28);
      tl.fromTo($('#argT'), { x: -150, opacity: 0 }, { x: 22, opacity: 1, duration: hit - zt, ease: 'power2.in' }, zt);
      tl.fromTo($('#argR'), { rotation: 0, svgOrigin: `${AX} ${PY}` }, { rotation: -14, svgOrigin: `${AX} ${PY}`, duration: 0.5, ease: 'back.out(3)' }, hit);
      tl.to($('#argT'), { x: 0, duration: 0.5, ease: 'back.out(3)' }, hit);
      A.shake(tl, $('#body'), hit, 4);
      A.pop(tl, $('#spk'), hit, { d: 0.35, from: 0.2 });
      A.pop(tl, $('#jam'), hit + 0.15, { d: 0.35 });
      sfx('zap', hit, 0.55);
      // the plug won't fit
      const pw = at('plug', hit, 10.44);
      A.shake(tl, $('#argT'), pw, 3);
      tl.to($('#spk'), { scale: 1.5, svgOrigin: `${PX - 1.6 * R} ${PY - R * 1.3}`, duration: 0.25, yoyo: true, repeat: 1 }, pw);
      A.pulse(tl, $('#spk'), pw + 0.6, dur - pw - 0.8, { to: 0.4 });

      // verdict: the goal's ? turns red, the stamp thumps in
      const vd = cue.verdict;
      tl.to($$('#fl .sf[data-f="13"] .gl[data-i="5"]'), { attr: { fill: '#ff6b6b' }, duration: 0.3 }, vd);
      tl.to(appl, { attr: { fill: '#ff6b6b' }, duration: 0.3 }, vd);
      const no = at('no', vd, 12.56);
      tl.from($('#stamp'), { scale: 2.2, opacity: 0, svgOrigin: '500 500', duration: 0.35, ease: 'power4.in' }, no - 0.35);
      sfx('stamp', no, 0.6);
      A.bob(tl, $('#pl'), vd, 1.4, 2);
      tl.to({}, { duration: 0.01 }, dur + 1.2);
    },
  };
})(window);
