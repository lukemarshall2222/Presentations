/* F16 · Vetting: lint and inspect */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, pill, bubble, bot, you } = D;

  G.SCENES.F16 = {
    title: 'Vetting: lint and inspect',
    defaults: { duration: 27.9, cues: { lint: 7.68, inspect: 14.52, feedback: 23.64 } },
    svg: () =>
      D.railG('rail', G.RAIL.pmc, -1) +
      `<g id="draft"><rect x="390" y="170" width="220" height="56" rx="12" fill="#6aa9ff" fill-opacity=".08" stroke="#6aa9ff" stroke-width="2" stroke-dasharray="6 5"/>` +
        t(500, 204, 'draft policy model', { a: 'middle', s: 16, c: 'b', w: 700 }) + `</g>` +
      `<g id="huh">${t(622, 176, '?', { s: 26, c: 'r', w: 800 })}</g>` +
      `<g id="you">${you(70, 300, { l: 'you' })}</g>` +
      ['lint', 'inspect', 'test'].map((n, i) => `<g class="tab" id="tab${i}">${pill(140 + i * 110, 70, n, i < 2 ? 'i' : 'd', { s: 14, w: 100 })}</g>`).join('') +
      `<g id="warn">${box(140, 115, 380, 160, 'a', { fo: 0.08 })}<g class="h">${t(156, 142, 'warnings', { s: 14, c: 'a', w: 800 })}</g>` +
        `<g class="wl">${t(156, 172, '⚠ unused variable: parkMapUrl', { s: 14, c: 'i' })}</g>` +
        `<g class="wl">${t(156, 200, '⚠ contradictory rules: R12 vs R31 (solver)', { s: 14, c: 'r' })}</g>` +
        `<g class="wl">${t(156, 228, '⚠ disjoint rule set: parking fees', { s: 14, c: 'i' })}</g>` +
        `<g class="il">${t(156, 258, 'illustrative warnings', { s: 11, c: 'd' })}</g></g>` +
      `<g id="insp"><g id="inspBox">${box(550, 115, 410, 160, 'b', { fo: 0.08 })}</g>` +
        `<g class="h1">${t(566, 142, 'SMT-LIB (experts)', { s: 13, c: 'd', w: 700 })}</g>` +
        `<g class="c1">${t(566, 166, '(=> isLowSeason', { s: 13, m: 1, c: 'b' })}</g><g class="c1">${t(582, 186, '(= admissionFee (* 0.75 baseFee)))', { s: 13, m: 1, c: 'b' })}</g>` +
        `<g class="h2">${t(566, 216, 'structured English (everyone)', { s: 13, c: 'd', w: 700 })}</g>` +
        `<g id="tpl">${pill(800, 202, 'template', 'g', { s: 11, h: 22 })}</g>` +
        `<g class="c2">${t(566, 242, 'If the admission day is in the low season,', { s: 13, c: 'i' })}</g><g class="c2">${t(566, 262, 'then the fee is 0.75 × the regular fee.', { s: 13, c: 'i' })}</g></g>` +
      `<g id="bub">${bubble(140, 320, 520, '"Low season only applies on weekdays."', { side: 'b', c: 'p', s: 15 })}</g>` +
      D.arrG('a1', 670, 345, 760, 345, 'v') +
      `<g id="llm">${bot(800, 345, { k: 0.8 })}</g>` +
      D.arrG('a2', 830, 320, 880, 282, 'b') +
      `<g id="cap1">${t(500, 440, 'feedback in English → LLM repair → model updated', { a: 'middle', s: 15, c: 'd' })}</g>` +
      `<g id="cap2">${t(500, 462, 'example feedback is illustrative', { a: 'middle', s: 11, c: 'd' })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 27.92, rail = $('#rail');
      A.fadeIn(tl, rail, 0, 0.5);

      // a first draft can be wrong
      A.pop(tl, $('#draft'), 0.4, { from: 0.6 });
      const wr = at('wrong', 0, 1.36);
      A.pop(tl, $('#huh'), wr, { from: 0.2 });
      A.shake(tl, $('#draft'), wr + 0.1, 4);
      sfx('blip', wr, 0.35);
      // only a person knows: you step up
      const ps = at('person', wr, 2.96);
      tl.from($('#you'), { x: -90, opacity: 0, duration: 0.7, ease: 'back.out(1.6)' }, ps - 0.3);
      sfx('whoosh', ps - 0.3, 0.35);
      // so the model gets vetted: the vetting tabs
      const vt = at('vetted', ps, 6.8);
      A.light(tl, rail, 4, vt - 0.1);
      tl.to([$('#draft'), $('#huh')], { scale: 0.4, opacity: 0, transformOrigin: '50% 50%', duration: 0.4, ease: 'back.in(2)' }, vt - 0.2);
      $$('.tab').forEach((tb, i) => A.pop(tl, tb, vt + i * 0.12, { from: 0.4 }));
      sfx('pop', vt, 0.45);
      const tabFlash = (i, when) => tl.to($(`#tab${i} rect`), { attr: { 'fill-opacity': 0.55 }, duration: 0.25, yoyo: true, repeat: 3 }, when);

      // lint
      const li = cue.lint;
      tabFlash(0, li);
      tl.from($('#warn rect'), { scaleY: 0, opacity: 0, transformOrigin: '50% 0%', duration: 0.45, ease: 'power3.out' }, li);
      A.fadeUp(tl, $('#warn .h'), li + 0.2, { y: 6 });
      const wl = $$('.wl');
      [['unused', 8.72], ['contradict', 10.68], ['never', 13.16]].forEach(([w, fb], i) => {
        const tt = at(w, li, fb) - 0.2;
        tl.from(wl[i], { x: -16, opacity: 0, duration: 0.4, ease: 'back.out(2)' }, tt);
        sfx('tick', tt, 0.45);
      });
      A.shake(tl, wl[1], at('contradict', li, 10.68) + 0.4, 4);
      sfx('zap', at('contradict', li, 10.68) + 0.4, 0.35);
      A.fadeIn(tl, $('#warn .il'), at('unused', li, 8.72) + 0.4, 0.5);

      // inspect: one rule, two ways
      const ins = cue.inspect;
      tabFlash(1, ins);
      tl.from($('#inspBox'), { scaleY: 0, opacity: 0, transformOrigin: '50% 0%', duration: 0.45, ease: 'power3.out' }, ins);
      sfx('flip', ins, 0.4);
      const lg = at('logic', ins, 17.12) - 0.3;
      A.fadeUp(tl, $('#insp .h1'), lg, { y: 6 });
      $$('#insp .c1 text').forEach((tx, i) => A.type(tl, tx, lg + 0.2 + i * 0.5, { cps: 45 }));
      sfx('type', lg + 0.2, 0.3);
      const pl = at('plain', ins, 19.08) - 0.3;
      A.fadeUp(tl, $('#insp .h2'), pl, { y: 6 });
      $$('#insp .c2 text').forEach((tx, i) => A.type(tl, tx, pl + 0.3 + i * 0.9, { cps: 48 }));
      const tp = at('templates', pl, 21.52) - 0.1;
      tl.from($('#tpl'), { scale: 2.2, opacity: 0, transformOrigin: '50% 50%', duration: 0.3, ease: 'power3.in' }, tp);
      sfx('stamp', tp + 0.3, 0.55);
      tl.to($('#tpl rect'), { attr: { 'fill-opacity': 0.5 }, duration: 0.25, yoyo: true, repeat: 1 }, at('hallucinate', tp, 22.56));

      // you write feedback in English; an LLM repairs the model
      const fb = cue.feedback, yb = $('#you');
      tl.to(yb, { y: -10, duration: 0.18, yoyo: true, repeat: 1, ease: 'power2.out' }, fb);
      const wt = at('write', fb, 24.28) - 0.3;
      tl.from($('#bub'), { scale: 0.3, opacity: 0, svgOrigin: '150 372', duration: 0.45, ease: 'back.out(2)' }, wt);
      A.type(tl, $('#bub text'), wt + 0.2, { cps: 40 });
      sfx('type', wt + 0.2, 0.35);
      A.fadeIn(tl, $('#cap2'), wt + 0.6, 0.5);
      const en = at('english', wt, 25.04);
      A.arrow(tl, $('#a1'), en + 0.2);
      A.pop(tl, $('#llm'), en + 0.5, { from: 0.4 });
      sfx('blip', en + 0.6, 0.45);
      const rp = at('repairs', en, 26.72) - 0.2;
      tl.to($('#llm'), { rotation: -8, transformOrigin: '50% 100%', duration: 0.12, yoyo: true, repeat: 3 }, rp - 0.4);
      A.arrow(tl, $('#a2'), rp, 0.35);
      tl.to($('#inspBox rect'), { attr: { 'fill-opacity': 0.3, 'stroke-width': 4 }, duration: 0.25, yoyo: true, repeat: 1 }, rp + 0.35);
      sfx('shimmer', rp + 0.35, 0.5);
      A.fadeUp(tl, $('#cap1'), rp - 0.6, { y: 6 });

      // idle motion
      A.bob(tl, yb, ps + 0.6, fb - ps - 0.8, 2);
      A.bob(tl, $('#warn'), li + 6, 7, 1.5);
      tl.to($('#tpl rect'), { attr: { 'stroke-width': 3 }, duration: 0.6, yoyo: true, repeat: 3 }, tp + 1.3);
    },
  };
})(window);
