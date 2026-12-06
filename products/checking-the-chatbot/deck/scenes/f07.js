/* F07 · Two translations, one solver */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, P = D.P, { t, box, page, bubble, bridge, mach, arr } = D;
  // the claim label and the solver's question as separate glyphs, so each part can pop when it is spoken
  const CLAIM = [['claim', 453, 'a'], ['P', 470, 'a'], ['⇒', 492, 'a'], ['C', 514, 'a']];
  const QUEST = [['M', 671, 'b'], ['∧', 693, 'i'], ['P', 714, 'a'], ['⊨', 737, 'g'], ['C', 759, 'a'], ['?', 780, 'i']];
  // the seven verdict pills (like D.verdictRow(60, 470, 11, 10), a little roomier so long names fit); PILLX = centres
  const PW = n => D.pill.width(n, 11) + 8;
  const PILLX = (() => { let x = 60; return D.VNAMES.map(n => { const c = x + PW(n) / 2; x += PW(n) + 10; return c; }); })();
  const vrow = () => D.VNAMES.map((n, i) => `<g class="vp">${D.pill(PILLX[i] - PW(n) / 2, 470, n, D.VERDICT[n], { s: 11, h: 26, w: PW(n) })}</g>`).join('');

  // a morphing outline: starts as the page or bubble, ends as the model or claim box
  const ghost = (id, x, y, w, h, rx) => `<g id="${id}" opacity="0"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="#b39dff" fill-opacity=".08" stroke="${P.p}" stroke-width="2.5"/></g>`;

  G.SCENES.F07 = {
    title: 'Two translations, one solver',
    defaults: { duration: 28.96, cues: { model: 0, bridges: 9.92, question: 15.52, verdicts: 21.44 } },
    svg: () =>
      `<g id="pol">${page(40, 70, 150, 110, { title: 'policy' })}</g>` +
      `<g id="ans">${bubble(40, 300, 150, 'No, $35.40 is\nnot enough.', { s: 13 })}</g>` +
      D.arrG('ar1', 200, 125, 360, 125) + D.arrG('ar2', 200, 330, 360, 330) +
      `<g id="br1"><g class="sw">${bridge(200, 360, 132, {})}</g></g><g id="br2"><g class="sw">${bridge(200, 360, 336, {})}</g></g>` +
      `<g id="llm">${t(280, 250, 'LLM', { a: 'middle', s: 15, c: 'v', w: 800 })}</g>` +
      `<g id="mdl">${box(370, 80, 190, 90, 'b')}<g class="lab">${t(465, 131, 'policy model M', { a: 'middle', s: 17, c: 'b', w: 600 })}</g></g>` +
      `<g id="clm">${box(370, 290, 190, 90, 'a')}` + CLAIM.map(([s, x, c], i) => `<g class="cl${i}">${t(x, 341.5, s, { a: i ? 'middle' : 'end', s: 18, c, w: i ? 800 : 600 })}</g>`).join('') + '</g>' +
      ghost('gh1', 40, 70, 150, 110, 8) + ghost('gh2', 40, 300, 150, 54, 14) +
      D.arrG('aq1', 562, 125, 640, 210, 'b') + D.arrG('aq2', 562, 335, 640, 260, 'a') +
      `<g id="qb">${box(640, 200, 170, 70, 'k')}` + QUEST.map(([s, x, c], i) => `<g class="q${i}">${t(x, 242, s, { a: 'middle', s: 19, c, w: 700 })}</g>`).join('') + '</g>' +
      D.arrG('aq3', 812, 235, 846, 235) +
      `<g id="sol">${mach(905, 235, { k: 0.8 })}</g>` +
      `<g id="vr">${vrow()}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 28.96;
      // the policy page and the chatbot's answer, each with a plain arrow
      A.fadeUp(tl, $('#pol'), 0, { d: 0.4 });
      A.pop(tl, $('#ans'), 0.15, { from: 0.6, d: 0.4 });
      A.arrow(tl, $('#ar1'), 0.3, 0.35); A.arrow(tl, $('#ar2'), 0.4, 0.35);

      // morph: a ghost of the source lifts off, turns violet in flight, and lands as the target box
      const morph = (g, to, mid, end, real, lab, when) => {
        const r = g.querySelector('rect');
        tl.set(g, { opacity: 1 }, when);
        tl.to(r, { attr: mid, duration: 0.45, ease: 'power2.in' }, when);
        tl.to(r, { attr: { stroke: P.v, 'stroke-width': 3 }, duration: 0.3 }, when);
        tl.to(r, { attr: to, duration: 0.5, ease: 'back.out(1.4)' }, when + 0.45);
        tl.to(r, { attr: { stroke: end }, duration: 0.3 }, when + 0.55);
        tl.from(real, { opacity: 0, duration: 0.25 }, when + 0.85);
        tl.to(g, { opacity: 0, duration: 0.25 }, when + 0.95);
        tl.from(lab, { opacity: 0, y: 6, duration: 0.3, stagger: 0.12 }, when + 0.95);
        sfx('whoosh', when, 0.4);
        sfx('pop', when + 0.85, 0.4);
      };
      const be = at('becomes', 0, 0.72);
      morph($('#gh1'), { x: 370, y: 80, width: 190, height: 90, rx: 10 }, { x: 190, y: 85, width: 150, height: 80, rx: 18 }, P.b,
        $('#mdl > rect'), $('#mdl .lab'), be - 0.1);
      tl.to($('#mdl > rect'), { attr: { 'stroke-width': 4 }, duration: 0.2, yoyo: true, repeat: 1 }, at('once.', be, 3.68));
      const be2 = at('becomes', 4, 5.2);
      morph($('#gh2'), { x: 370, y: 290, width: 190, height: 90, rx: 10 }, { x: 200, y: 300, width: 150, height: 70, rx: 18 }, P.a,
        $('#clm > rect'), $$('#clm [class^="cl"]'), be2 - 0.15);
      // premises, therefore, conclusion
      const pop = (el, w) => tl.to(el, { scale: 1.6, transformOrigin: '50% 60%', duration: 0.16, yoyo: true, repeat: 1, ease: 'power2.out' }, w);
      pop($('#clm .cl1'), at('premises,', be2, 6.96));
      pop($('#clm .cl2'), at('therefore', be2, 7.84));
      pop($('#clm .cl3'), at('conclusion.', be2, 8.72));

      // both arrows are translations, done by an LLM: they become rope bridges
      const b = cue.bridges, tr = at('translations', b, 11.48);
      tl.to($$('#ar1 line, #ar2 line'), { attr: { 'stroke-width': 4.5 }, duration: 0.2, yoyo: true, repeat: 1 }, at('arrows', b, 10.56));
      tl.to([$('#ar1'), $('#ar2')], { opacity: 0, duration: 0.3 }, tr - 0.1);
      [1, 2].forEach(i => {
        tl.from($$(`#br${i} path`), { drawSVG: 0, duration: 0.6, ease: 'power1.inOut' }, tr + (i - 1) * 0.15);
        tl.from($$(`#br${i} rect, #br${i} line`), { opacity: 0, scaleY: 0, transformOrigin: '50% 0%', duration: 0.2, stagger: 0.04, ease: 'back.out(2)' }, tr + 0.3 + (i - 1) * 0.15);
      });
      sfx('patter', tr + 0.2, 0.4);
      const lm = at('L-L-M.', tr, 14.32) - 0.3;
      A.pop(tl, $('#llm'), lm, { ease: 'back.out(3)' });
      sfx('blip', lm, 0.45);

      // the solver asks one question: do M and P force C?
      const q = cue.question, sv = at('solver', q, 15.84);
      A.pop(tl, $('#sol'), sv - 0.1, { from: 0.4 });
      sfx('pop', sv - 0.1, 0.45);
      A.arrow(tl, $('#aq1'), sv + 0.4); A.arrow(tl, $('#aq2'), sv + 0.5);
      const qn = at('question:', sv, 17.04);
      tl.from($('#qb > rect'), { scale: 0.4, opacity: 0, transformOrigin: '50% 50%', duration: 0.4, ease: 'back.out(2)' }, qn - 0.3);
      tl.from($$('#qb [class^="q"]'), { opacity: 0, y: 8, duration: 0.25, stagger: 0.07 }, qn - 0.1);
      A.arrow(tl, $('#aq3'), qn + 0.4, 0.3);
      sfx('type', qn - 0.1, 0.35);
      const qpop = (i, w, src) => { pop($(`#qb .q${i}`), w); if (src) tl.to(src, { attr: { 'fill-opacity': 0.35 }, duration: 0.2, yoyo: true, repeat: 1 }, w); };
      const po = at('policy', qn, 18.6);
      qpop(0, po, $('#mdl > rect'));
      qpop(2, at('premises', po, 19.2), $('#clm > rect'));
      qpop(3, at('force', po, 19.84));
      qpop(4, at('conclusion?', po, 20.32), $('#clm > rect'));
      sfx('tick', at('force', po, 19.84), 0.4);

      // the solver deals out seven findings, one by one
      const v = cue.verdicts, eye = A.pupil($('#sol'));
      tl.to(eye, { attr: { cx: -5 }, duration: 0.1, yoyo: true, repeat: 3 }, v);
      const deal = at('answers', v, 21.6) + 0.1;
      $$('#vr .vp').forEach((p, i) => {
        tl.from(p, { x: 905 - PILLX[i], y: 235 - 483, rotation: (i % 2 ? 1 : -1) * (14 + i * 3), scale: 0.4, opacity: 0, transformOrigin: '50% 50%',
          duration: 0.55, ease: 'power3.out' }, deal + i * 0.17);
        sfx('flip', deal + i * 0.17, 0.3);
      });

      // "those two translations": the bridges glow
      const two = at('two', 24, 27.0);
      tl.to($$('#br1 path, #br2 path'), { attr: { 'stroke-width': 4.5 }, duration: 0.3, yoyo: true, repeat: 3 }, two);
      tl.to($('#llm'), { scale: 1.3, transformOrigin: '50% 50%', duration: 0.3, yoyo: true, repeat: 1 }, two);
      sfx('shimmer', two, 0.4);

      // idle: planks sway, the solver looks about, the boxes breathe
      tl.to($$('#br1 .sw rect, #br2 .sw rect'), { y: 2.5, duration: 0.7, ease: 'sine.inOut', stagger: { each: 0.06, yoyo: true, repeat: Math.floor((dur - tr - 2.6) / 0.7) } }, tr + 0.9);
      tl.to(eye, { attr: { cx: 8 }, duration: 0.8, yoyo: true, repeat: 3, ease: 'sine.inOut' }, deal + 1.6);
      A.bob(tl, [$('#mdl'), $('#clm')], 9.2, 5, 2);
      A.bob(tl, $('#vr'), deal + 1.8, dur - deal - 3.4, 2);
    },
  };
})(window);
