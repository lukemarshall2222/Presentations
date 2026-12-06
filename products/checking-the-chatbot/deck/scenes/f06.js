/* F06 · Five stages, revisited */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, page, bubble, mach, stamp } = D;
  // dashed placeholders for the five stages, so the skeleton can rebuild itself, empty
  const GHOSTS = [[60, 130, 190, 110], [60, 310, 190, 110], [340, 230, 170, 80], [617, 228, 96, 92], [816, 248, 124, 44]];
  // the path a "this one does too" pulse takes through the pipeline
  const PATH = [[200, 185], [252, 185], [336, 250], [362, 297], [488, 297], [512, 270], [600, 270], [665, 262], [722, 270], [790, 270], [830, 270]];

  G.SCENES.F06 = {
    title: 'Five stages, revisited',
    defaults: { duration: 24, cues: { program: 13.28, property: 18.68, caption: 21.44 } },
    svg: () =>
      GHOSTS.map(([x, y, w, h], i) => `<rect class="ghost" id="gh${i}" x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="none" stroke="#343a46" stroke-width="2" stroke-dasharray="6 5"/>`).join('') +
      `<g id="prog">${box(60, 130, 190, 110, 'b', { fo: 0.06 })}${t(155, 122, 'program', { a: 'middle', s: 14, c: 'b', w: 700 })}</g>` +
      `<g id="prop">${box(60, 310, 190, 110, 'a', { fo: 0.06 })}${t(155, 302, 'property', { a: 'middle', s: 14, c: 'a', w: 700 })}</g>` +
      D.arrG('a1', 252, 185, 336, 250) + D.arrG('a2', 252, 365, 336, 290) +
      `<g id="q">${box(340, 230, 170, 80, 'k', { l: 'question' })}</g>` +
      D.arrG('a3', 512, 270, 600, 270) +
      `<g id="eng">${mach(665, 270, { c: 'd', l: 'engine' })}</g>` +
      D.arrG('a4', 722, 270, 790, 270) +
      `<g id="vd">${stamp(878, 270, 'VERDICT', 'i', { s: 18 })}</g>` +
      `<g id="pg">${page(80, 142, 150, 86, { title: 'a policy, in English' })}</g>` +
      `<g id="bb">${bubble(76, 336, 158, 'No, $35.40 is\nnot enough.', { s: 13 })}</g>` +
      `<circle id="pulse" cx="200" cy="185" r="7" fill="#ffbf5e" opacity="0"/>` +
      `<g id="cap">${t(500, 500, 'Nothing in the boxes starts out as code.', { a: 'middle', s: 22, w: 700 })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 24;
      // the five empty slots appear, then pulse on "five"
      $$('.ghost').forEach((g, i) => tl.from(g, { opacity: 0, scale: 0.85, transformOrigin: '50% 50%', duration: 0.4, ease: 'back.out(2)' }, 1.4 + i * 0.25));
      sfx('tick', 1.4, 0.3);
      const fv = at('five', 0, 3.36);
      tl.to($$('.ghost'), { attr: { stroke: '#8b919c' }, duration: 0.15, yoyo: true, repeat: 1, stagger: 0.1 }, fv);

      // each stage fills its slot as it is named
      const fill = (el, ghost, w, snd) => {
        tl.from(el, { scale: 0.6, opacity: 0, transformOrigin: '50% 50%', duration: 0.5, ease: 'back.out(2)' }, w);
        tl.to(ghost, { opacity: 0, duration: 0.3 }, w + 0.1);
        sfx(snd, w, 0.45);
      };
      const rp = at('program.', 4, 5.36) - 0.4, rq = at('property.', rp, 7.04) - 0.4;
      fill($('#prog'), $('#gh0'), rp, 'pop');
      fill($('#prop'), $('#gh1'), rq, 'pop');
      const cm = at('combine', rq, 8.0);
      A.arrow(tl, $('#a1'), cm); A.arrow(tl, $('#a2'), cm + 0.1);
      fill($('#q'), $('#gh2'), at('question.', cm, 9.04) - 0.3, 'blip');
      const hd = at('hand', cm, 10.0);
      A.arrow(tl, $('#a3'), hd);
      fill($('#eng'), $('#gh3'), at('engine.', hd, 10.8) - 0.3, 'blip');
      const rpt = at('report', hd, 11.44);
      A.arrow(tl, $('#a4'), rpt);
      tl.from($('#vd'), { scale: 2.2, opacity: 0, svgOrigin: '878 270', duration: 0.3, ease: 'power3.in' }, at('verdict.', rpt, 12.16) - 0.25);
      tl.to($('#gh4'), { opacity: 0, duration: 0.2 }, at('verdict.', rpt, 12.16));
      sfx('stamp', at('verdict.', rpt, 12.16), 0.6);

      // "This system does too": a pulse runs through the whole pipeline
      const p = cue.program, dot = $('#pulse');
      tl.set(dot, { opacity: 1 }, p);
      PATH.slice(1).forEach(([x, y], i) => tl.to(dot, { attr: { cx: x, cy: y }, duration: 0.17, ease: 'none' }, p + i * 0.17));
      const pe = p + (PATH.length - 1) * 0.17;
      tl.to(dot, { opacity: 0, duration: 0.15 }, pe - 0.1);
      tl.to($('#vd'), { scale: 1.15, svgOrigin: '878 270', duration: 0.15, yoyo: true, repeat: 1 }, pe - 0.05);
      tl.to(A.pupil($('#eng')), { attr: { cx: -5 }, duration: 0.2, yoyo: true, repeat: 1 }, p + 0.9);
      sfx('whoosh', p, 0.35);
      sfx('ding', pe, 0.35);

      // the program is a policy, in English
      const pw = at('program', p + 1, 16.08), po = at('policy,', pw, 16.72);
      tl.to($('#prog rect'), { attr: { 'fill-opacity': 0.3 }, duration: 0.25, yoyo: true, repeat: 1 }, pw);
      tl.from($('#pg'), { y: -70, opacity: 0, duration: 0.6, ease: 'bounce.out' }, po - 0.1);
      tl.from($$('#pg rect').slice(1), { scaleX: 0, transformOrigin: '0% 50%', duration: 0.3, stagger: 0.08 }, po + 0.4);
      sfx('flip', po, 0.45);

      // the property is a chatbot's answer
      const pp = at('property', cue.property, 18.88), ch = at("chatbot's", pp, 19.84);
      tl.to($('#prop rect'), { attr: { 'fill-opacity': 0.3 }, duration: 0.25, yoyo: true, repeat: 1 }, pp);
      A.pop(tl, $('#bb'), ch - 0.15, { from: 0.3 });
      sfx('blip', ch - 0.15, 0.5);
      $$('#bb tspan').forEach((s, i) => A.type(tl, s, ch + 0.15 + i * 0.4, { cps: 40 }));

      // nothing in the boxes starts out as code
      const c = cue.caption;
      A.fadeUp(tl, $('#cap'), c, { y: 16 });
      sfx('shimmer', c, 0.35);
      tl.to([$('#pg'), $('#bb')], { scale: 1.06, transformOrigin: '50% 50%', duration: 0.2, yoyo: true, repeat: 1, stagger: 0.12 }, at('code.', c, 23.36) - 0.1);

      // idle: the engine looks about, the verdict sways
      tl.to(A.pupil($('#eng')), { attr: { cx: -4 }, duration: 0.9, yoyo: true, repeat: 3, ease: 'sine.inOut' }, 14.6);
      tl.to(A.pupil($('#eng')), { attr: { cx: 9 }, duration: 0.8, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 20.4);
      tl.to($('#vd'), { rotation: 3, svgOrigin: '878 270', duration: 1.2, yoyo: true, repeat: 7, ease: 'sine.inOut' }, 13.6 - 1.2 * 0);
      A.bob(tl, $('#q'), 12.8, dur - 12.8 - 2, 2);
    },
  };
})(window);
