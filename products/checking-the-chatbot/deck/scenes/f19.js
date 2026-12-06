/* F19 · From an answer to a claim */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, line, bubble } = D;
  const S1 = '"Since you have at least $50,', S2 = ' you can enter the park."';
  const AMB = '#ffbf5e', INK = '#ebe7e0';

  G.SCENES.F19 = {
    title: 'From an answer to a claim',
    defaults: { duration: 24.16, cues: { split: 9.04, logic: 16.48, vocab: 18.48 } },
    svg: () =>
      D.railG('rail', G.RAIL.av) +
      `<g id="bub">${bubble(150, 80, 700, ' ', { s: 18 })}` +
      `<text id="sent" x="166" y="108" font-size="18" font-weight="500" fill="${INK}"><tspan id="h1">${D.e(S1)}</tspan><tspan id="h2">${D.e(S2)}</tspan></text></g>` +
      `<g id="b1"><g class="bx">${box(80, 200, 360, 70, 'a')}</g><g class="lb">${t(260, 241.5, 'you have at least $50', { a: 'middle', s: 18, c: 'a', w: 600 })}</g></g>` +
      `<g id="b2"><g class="bx">${box(560, 200, 360, 70, 'a')}</g><g class="lb">${t(740, 241.5, 'you can enter the park', { a: 'middle', s: 18, c: 'a', w: 600 })}</g></g>` +
      `<g id="imp" stroke="${AMB}" stroke-width="4" stroke-linecap="round" fill="none"><line x1="478" y1="227" x2="520" y2="227"/><line x1="478" y1="239" x2="520" y2="239"/><path d="M511 219 L526 233 L511 247" stroke-linejoin="round"/></g>` +
      `<g id="pP">${t(260, 300, 'premise P', { a: 'middle', s: 14, c: 'd', w: 700 })}</g>` +
      `<g id="pC">${t(740, 300, 'conclusion C', { a: 'middle', s: 14, c: 'd', w: 700 })}</g>` +
      `<g id="l1">${t(260, 340, '(>= totalAdmissionFund 50)', { a: 'middle', s: 16, m: 1, c: 'a' })}</g>` +
      `<g id="l2">${t(740, 340, 'isEntryAllowed', { a: 'middle', s: 16, m: 1, c: 'a' })}</g>` +
      `<g id="dots">${line(260, 352, 320, 398, 'b', { dash: 1 })}${line(740, 352, 660, 398, 'b', { dash: 1 })}</g>` +
      `<g id="voc"><g class="vbox">${box(250, 400, 500, 120, 'b', { fo: 0.06 })}</g>` +
        `<rect id="hl1" x="262" y="439" width="476" height="19" rx="5" fill="#6aa9ff" opacity="0"/>` +
        `<rect id="hl2" x="262" y="461" width="476" height="19" rx="5" fill="#6aa9ff" opacity="0"/>` +
        `<g class="vt">${t(270, 426, 'policy model vocabulary', { s: 13, c: 'b', w: 700 })}</g>` +
        `<g class="vr">${t(270, 452, 'totalAdmissionFund', { s: 12.5, m: 1, c: 'b' })}</g><g class="vd">${t(420, 452, '"money the visitor can spend"', { s: 12.5, m: 1, c: 'b' })}</g>` +
        `<g class="vr">${t(270, 474, 'isEntryAllowed', { s: 12.5, m: 1, c: 'b' })}</g><g class="vd">${t(420, 474, '"whether the visitor can enter"', { s: 12.5, m: 1, c: 'b' })}</g>` +
        `<g class="vr">${t(270, 496, 'isLowSeason · ageClass · creditUnit · …', { s: 12.5, m: 1, c: 'd' })}</g></g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const rail = $('#rail');
      A.fadeIn(tl, rail, 0, 0.5);
      A.light(tl, rail, 0, at('answer', 1, 2.1));

      // the answer bubble types in
      const sent = $('#sent'), h1 = $('#h1'), h2 = $('#h2');
      // where each half sits inside the sentence (measured before typing empties it)
      const n0 = '"Since '.length, n1 = 'you have at least $50'.length, n2 = S1.length + 1, n3 = 'you can enter the park'.length;
      let c1 = 166 + 7 * 9 + n1 * 4.5, c2 = 166 + S1.length * 9 + n3 * 4.5;
      try {
        c1 = 166 + sent.getSubStringLength(0, n0) + sent.getSubStringLength(n0, n1) / 2;
        c2 = 166 + sent.getSubStringLength(0, n2) + sent.getSubStringLength(n2, n3) / 2;
      } catch (e) { /* keep the estimate */ }
      tl.from($('#bub'), { scale: 0.85, opacity: 0, transformOrigin: '50% 50%', duration: 0.45, ease: 'back.out(2)' }, 3.6);
      sfx('pop', 3.6, 0.45);
      const s0 = at('since', 4, 5.36);
      A.type(tl, h1, s0, { d: Math.max(0.6, at('you', s0 + 0.5, 7.44) - s0 - 0.15) });
      A.type(tl, h2, at('you', s0 + 0.5, 7.44), { d: 1.0 });
      sfx('type', s0, 0.3);
      A.bob(tl, $('#bub'), 1, 7, 2);

      // the split: halves tint amber, copies fly down into two amber boxes, ⇒ draws between
      const sp = cue.split;
      tl.to(h1, { attr: { fill: AMB }, duration: 0.25 }, sp);
      tl.to(h2, { attr: { fill: AMB }, duration: 0.25 }, sp + 0.15);
      [[$('#b1'), c1 - 260], [$('#b2'), c2 - 740]].forEach(([b, dx], i) => {
        const s = sp + 0.25 + i * 0.15;
        tl.from(b.querySelector('.lb'), { x: dx, y: 108 - 241.5, duration: 0.75, ease: 'power3.inOut' }, s);
        tl.from(b.querySelector('.lb text'), { attr: { fill: INK }, duration: 0.6 }, s);
        A.draw(tl, b.querySelector('.bx rect'), s + 0.45, { d: 0.5 });
        tl.from(b.querySelector('.bx rect'), { attr: { 'fill-opacity': 0 }, duration: 0.4 }, s + 0.75);
      });
      sfx('snip', sp + 0.2, 0.5);
      sfx('whoosh', sp + 0.3, 0.4);
      tl.to([h1, h2], { attr: { 'fill-opacity': 0.25 }, duration: 0.2 }, sp + 0.3);
      tl.to([h1, h2], { attr: { fill: INK, 'fill-opacity': 1 }, duration: 0.5 }, sp + 1.3);
      const imp = $$('#imp line, #imp path');
      A.draw(tl, imp.slice(0, 2), sp + 1.1, { d: 0.35, stagger: 0.08 });
      A.draw(tl, imp[2], sp + 1.4, { d: 0.25 });
      sfx('pop', sp + 1.45, 0.4);

      // premise and conclusion get their names
      const pr = at('premise', sp, sp + 1.9), co = at('conclusion', sp, sp + 4.7);
      A.pop(tl, $('#pP'), pr, { from: 0.4 });
      tl.to($('#b1 .bx rect'), { attr: { 'stroke-width': 4 }, duration: 0.2, yoyo: true, repeat: 1 }, pr);
      A.pop(tl, $('#pC'), co, { from: 0.4 });
      tl.to($('#b2 .bx rect'), { attr: { 'stroke-width': 4 }, duration: 0.2, yoyo: true, repeat: 1 }, co);
      sfx('blip', pr, 0.35);
      sfx('blip', co, 0.35);
      tl.to($('#imp'), { opacity: 0.55, duration: 0.7, yoyo: true, repeat: 7, ease: 'sine.inOut' }, sp + 2);

      // each half becomes logic
      const lg = cue.logic;
      tl.from($('#l1'), { y: -30, opacity: 0, duration: 0.4, ease: 'power2.out' }, lg);
      A.type(tl, $('#l1 text'), lg + 0.1, { cps: 40 });
      tl.from($('#l2'), { y: -30, opacity: 0, duration: 0.4, ease: 'power2.out' }, lg + 0.7);
      A.type(tl, $('#l2 text'), lg + 0.8, { cps: 34 });
      sfx('type', lg + 0.1, 0.35);

      // ...over the policy model's own vocabulary
      const vc = cue.vocab;
      tl.from($('#voc .vbox'), { scaleY: 0.1, opacity: 0, svgOrigin: '500 400', duration: 0.5, ease: 'power2.out' }, vc);
      A.fadeIn(tl, $('#voc .vt'), vc + 0.3, 0.4);
      $$('#voc .vr').forEach((r, i) => A.fadeUp(tl, r, vc + 0.5 + i * 0.25, { y: 6, d: 0.35 }));
      $$('#voc .vd').forEach((r, i) => A.fadeUp(tl, r, vc + 0.6 + i * 0.25, { y: 6, d: 0.35 }));
      sfx('whoosh', vc, 0.35);
      const vv = at('variables', vc, vc + 1.9);
      $$('#dots line').forEach((l, i) => {
        tl.from(l, { opacity: 0, duration: 0.05 }, vv + i * 0.2);
        tl.from(l, { attr: { x2: l.getAttribute('x1'), y2: l.getAttribute('y1') }, duration: 0.45, ease: 'power2.out' }, vv + i * 0.2);
        tl.to($(`#hl${i + 1}`), { opacity: 0.18, duration: 0.3 }, vv + 0.35 + i * 0.2);
      });
      sfx('tick', vv + 0.4, 0.4);
      const ds = at('descriptions', vv, vc + 4.4);
      tl.to($$('#voc .vd text'), { attr: { fill: INK }, duration: 0.3, yoyo: true, repeat: 3 }, ds);
      tl.to($$('#voc .vd'), { y: -3, duration: 0.3, yoyo: true, repeat: 1, stagger: 0.15 }, ds);
      sfx('shimmer', ds, 0.35);

      // idle
      A.bob(tl, [$('#b1'), $('#b2')], sp + 2.2, 12, 2);
      tl.to($$('#hl1, #hl2'), { opacity: 0.08, duration: 0.8, yoyo: true, repeat: 1, ease: 'sine.inOut' }, vv + 1.4);
    },
  };
})(window);
