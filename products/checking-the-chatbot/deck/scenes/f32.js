/* F32 · The scoreboard */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, line } = D;
  const OR = '#ff9f6b';
  // [recall, soundness, label, colour, family, label offset] (Table 1, v2)
  const PTS = [
    [14.9, 99.4, 'ARc (3/3)', 'g', 'arc', [10, -10]], [16.9, 99.2, '', 'g', 'arc'], [28.0, 98.4, '', 'g', 'arc'],
    [32.4, 98.2, 'LLM judges, 3/3', 'v', 'llm', [14, 22]], [55.0, 97.1, 'Sonnet 4.5 + thinking', 'v', 'llm'], [35.4, 97.9, '', 'v', 'llm'],
    [86.3, 93.0, 'SelfCheckGPT', 'd', 'hal'], [84.4, 88.5, 'MiniCheck', 'd', 'hal'], [76.0, 91.9, 'RefChecker', 'd', 'hal'], [87.6, 83.8, 'FACTS response-level', 'd', 'hal'], [70.6, 95.0, 'FACTS', 'd', 'hal'],
    [18.6, 98.0, 'Logic-LM', OR, 'neu', [-10, 18, 'end']], [6.6, 99.9, 'LINC', OR, 'neu', [-8, -12, 'end']], [72.2, 88.8, 'Proof of Thought', OR, 'neu', [-11, 4, 'end']],
  ];
  const x0 = 130, y0 = 70, W = 600, H = 380, ymin = 82, ymax = 100;
  const X = r => x0 + W * r / 100, Y = s => y0 + H - H * (s - ymin) / (ymax - ymin);

  const axes = () => {
    let s = `<g id="ax">${line(x0, y0 + H, x0 + W, y0 + H, 'd')}${line(x0, y0, x0, y0 + H, 'd')}</g><g id="ticks">`;
    [0, 25, 50, 75, 100].forEach(v => { s += t(X(v), y0 + H + 16, String(v), { a: 'middle', s: 11, c: 'd' }); });
    for (let v = ymin; v <= ymax; v += 4) s += t(x0 - 8, Y(v) + 4, String(v), { a: 'end', s: 11, c: 'd' });
    s += '</g>';
    s += `<g id="xl">${t(x0 + W / 2, y0 + H + 34, 'recall: correct answers approved (%)', { a: 'middle', s: 12, c: 'd' })}</g>`;
    s += `<g id="yl">${t(x0 - 40, y0 + H / 2, 'soundness (%)', { a: 'middle', s: 12, c: 'd', r: -90 })}</g>`;
    s += `<g id="l99">${line(x0, Y(99), x0 + W, Y(99), 'g', { dash: 1, sw: 1.5 })}</g><g id="l99t">${t(x0 + W, Y(99) - 6, '99% line', { a: 'end', s: 11, c: 'g', w: 700 })}</g>`;
    return s;
  };
  const dots = () => PTS.map(([r, sd, l, c, fam, off], i) => {
    const [dx, dy, an] = off || [11, 4, 'start'];
    return `<g class="pt ${fam}" id="p${i}"><circle cx="${X(r).toFixed(1)}" cy="${Y(sd).toFixed(1)}" r="7" fill="${D.col(c)}"/>` +
      (l ? `<g class="lab">${t((X(r) + dx).toFixed(1), (Y(sd) + dy).toFixed(1), l, { s: 11.5, c, w: 600, a: an })}</g>` : '') + '</g>';
  }).join('');
  const ring = (id, i) => `<circle id="${id}" cx="${X(PTS[i][0]).toFixed(1)}" cy="${Y(PTS[i][1]).toFixed(1)}" r="13" fill="none" stroke="${D.P.a}" stroke-width="2.5" opacity="0"/>`;

  G.SCENES.F32 = {
    title: 'The scoreboard',
    defaults: { duration: 44.88, cues: { baselines: 9.2, arc: 22.16, line: 25.2, caption: 34.16 } },
    svg: () => axes() +
      `<g id="guide"><polygon points="${X(14.9).toFixed(1)},${y0 + H - 2} ${(X(14.9) - 7).toFixed(1)},${y0 + H - 14} ${(X(14.9) + 7).toFixed(1)},${y0 + H - 14}" fill="#5fd99a"/>` +
        `${t(X(14.9), y0 + H + 16, '14.9', { a: 'middle', s: 12, c: 'g', w: 800 })}</g>` +
      `<g id="demo"><circle cx="430" cy="270" r="7" fill="#ebe7e0"/>${t(444, 274, '= one method', { s: 13, c: 'i' })}</g>` +
      dots() + ring('rLinc', 12) + ring('rArc', 0) +
      `<g id="lgV">${t(870, 110, 'LLM judges', { a: 'middle', s: 13, c: 'v', w: 700 })}</g>` +
      `<g id="lgD">${t(870, 132, 'hallucination checkers', { a: 'middle', s: 13, c: 'd', w: 700 })}</g>` +
      `<g id="lgO">${t(870, 154, 'neurosymbolic', { a: 'middle', s: 13, c: OR, w: 700 })}</g>` +
      `<g id="lgG">${t(870, 176, 'ARc', { a: 'middle', s: 13, c: 'g', w: 700 })}</g>` +
      `<g id="co">${box(770, 230, 200, 110, 'a', { fo: 0.08 })}<g class="h">${t(870, 258, 'no verdict at all', { a: 'middle', s: 13, c: 'a', w: 700 })}</g>` +
        `<g class="r0">${t(870, 286, 'LINC   696 / 1,689', { a: 'middle', s: 13, m: 1, c: 'i' })}</g><g class="r1">${t(870, 308, 'Logic-LM 1,149', { a: 'middle', s: 13, m: 1, c: 'i' })}</g>` +
        `<g class="r2">${t(870, 330, 'ARc        5', { a: 'middle', s: 13, m: 1, c: 'g' })}</g></g>` +
      `<g id="cap">${t(500, 540, 'Soundness bought with recall, on purpose: "not Valid" means revise or escalate.', { a: 'middle', s: 16, w: 700 })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 44.88;
      // empty axes draw on
      A.draw(tl, $$('#ax line'), 0.3, { d: 0.7, stagger: 0.15 });
      tl.from($$('#ticks text'), { opacity: 0, y: 4, duration: 0.3, stagger: 0.04 }, 0.8);
      A.fadeIn(tl, $('#xl'), 1.2);
      A.fadeIn(tl, $('#yl'), 1.2);
      sfx('whoosh', 0.3, 0.35);
      // "Each dot is one method"
      const dt = at('dot', 1, 1.76);
      tl.from($('#demo circle'), { y: -50, opacity: 0, duration: 0.6, ease: 'bounce.out' }, dt - 0.2);
      tl.from($('#demo text'), { opacity: 0, x: -6, duration: 0.3 }, dt + 0.5);
      sfx('pop', dt + 0.1, 0.4);
      tl.to($('#demo'), { opacity: 0, scale: 0.5, transformOrigin: '50% 50%', duration: 0.4, ease: 'power2.in' }, 4.5);
      // "Up is safer. Right approves more."
      const up = at('Up', 4, 4.96), rt = at('Right', up, 6.56);
      tl.to($('#yl text'), { attr: { fill: '#ebe7e0' }, x: -6, duration: 0.3, yoyo: true, repeat: 3 }, up);
      tl.to($('#xl text'), { attr: { fill: '#ebe7e0' }, x: 8, duration: 0.3, yoyo: true, repeat: 3 }, rt);

      // drop a family of dots: dots bounce in, labels follow
      const drop = (fam, at0, gap = 0.12) => {
        const pts = $$(`.pt.${fam}`);
        pts.forEach((p, i) => {
          tl.from(p.querySelector('circle'), { y: -60, opacity: 0, duration: 0.55, ease: 'bounce.out' }, at0 + i * gap);
          const lab = p.querySelector('.lab');
          if (lab) tl.from(lab, { opacity: 0, x: -4, duration: 0.35 }, at0 + i * gap + 0.4);
        });
        sfx('patter', at0, 0.4);
      };
      const b = cue.baselines;
      const llm = at('L-L-M', b, 9.44);
      drop('llm', llm);
      A.fadeUp(tl, $('#lgV'), llm, { y: 8 });
      // the 99% line draws on as the judges sit "just under ninety-nine"
      const nn = at('ninety-nine', llm, 11.28);
      tl.from($('#l99 line'), { scaleX: 0, transformOrigin: '0% 50%', duration: 0.9, ease: 'power1.inOut' }, nn - 0.2);
      A.fadeIn(tl, $('#l99t'), nn + 0.5);
      sfx('shimmer', nn - 0.2, 0.35);
      const hal = at('Hallucination', nn, 12.8);
      drop('hal', hal, 0.18);
      A.fadeUp(tl, $('#lgD'), hal, { y: 8 });
      const neu = at('neurosymbolic', hal, 19.12);
      drop('neu', neu - 0.2, 0.25);
      A.fadeUp(tl, $('#lgO'), neu - 0.2, { y: 8 });
      tl.to($$('.pt.neu circle'), { x: '+=5', duration: 0.12, yoyo: true, repeat: 5 }, at('place', neu, 21.2) - 0.3);

      // ARc last, with a pulse
      const a = cue.arc;
      tl.to($$('.pt:not(.arc)'), { opacity: 0.55, duration: 0.5 }, a);
      $$('.pt.arc').forEach((p, i) => {
        tl.from(p.querySelector('circle'), { y: -80, scale: 0, transformOrigin: '50% 50%', opacity: 0, duration: 0.6, ease: 'back.out(2.5)' }, a + 0.1 + (2 - i) * 0.15);
      });
      tl.from($('#p0 .lab'), { opacity: 0, scale: 0.6, transformOrigin: '0% 50%', duration: 0.4, ease: 'back.out(2)' }, a + 0.6);
      A.fadeUp(tl, $('#lgG'), a + 0.1, { y: 8 });
      sfx('pop', a + 0.1, 0.55);
      const four = at('four', a, 24.44);
      tl.to($('#p0 circle'), { scale: 1.7, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 3, ease: 'power2.out' }, four - 0.4);
      sfx('chime', four - 0.4, 0.45);

      // only LINC clears the line too; the "no verdict" callout
      const l = cue.line;
      tl.to($('#l99 line'), { attr: { 'stroke-width': 4 }, duration: 0.3, yoyo: true, repeat: 3 }, l);
      tl.to($$('.pt:not(.arc)'), { opacity: 1, duration: 0.5 }, l);
      const lk = at('Link', l, 27.84);
      tl.fromTo($('#rLinc'), { opacity: 1, scale: 1, transformOrigin: '50% 50%' }, { opacity: 0, scale: 2.4, transformOrigin: '50% 50%', duration: 0.8, repeat: 2, ease: 'power1.out', immediateRender: false }, lk - 0.1);
      sfx('blip', lk - 0.1, 0.45);
      const vd = at('verdict', lk, 29.12);
      tl.from($('#co'), { x: 30, opacity: 0, duration: 0.45, ease: 'back.out(1.8)' }, vd - 0.4);
      A.type(tl, $('#co .h text'), vd - 0.1, { d: 0.6 });
      A.type(tl, $('#co .r0 text'), vd + 0.6, { d: 0.9 });
      A.type(tl, $('#co .r1 text'), vd + 1.8, { d: 0.8 });
      sfx('type', vd + 0.6, 0.3);
      const af = at('Arc', vd + 1, 32.24);
      A.type(tl, $('#co .r2 text'), af, { d: 0.7 });
      tl.fromTo($('#rArc'), { opacity: 1, scale: 1, transformOrigin: '50% 50%' }, { opacity: 0, scale: 2.4, transformOrigin: '50% 50%', duration: 0.8, repeat: 1, ease: 'power1.out', immediateRender: false }, af);
      tl.to($('#co .r2 text'), { scale: 1.2, transformOrigin: '50% 50%', duration: 0.2, yoyo: true, repeat: 1 }, at('five', af, 33.2));

      // ARc pays with recall: a guide drops to the x axis at 14.9
      const c = cue.caption;
      const sev = at('seven', c, 37.84);
      tl.from($('#guide'), { y: -40, opacity: 0, duration: 0.6, ease: 'bounce.out' }, sev - 0.6);
      tl.to($('#guide'), { opacity: 0, duration: 0.6 }, sev + 2.4);
      tl.to($('#xl text'), { attr: { fill: '#5fd99a' }, duration: 0.3, yoyo: true, repeat: 1 }, sev - 0.2);
      A.fadeUp(tl, $('#cap'), at('deliberate', c, 39.84) - 0.3);
      sfx('pop', at('deliberate', c, 39.84) - 0.3, 0.35);
      // idle: ARc's dot glows to the end
      tl.to($$('.pt.arc circle'), { opacity: 0.6, duration: 0.8, yoyo: true, repeat: Math.floor((dur - 34) / 0.8) - 1, ease: 'sine.inOut' }, 34);
      A.bob(tl, $('#co'), vd + 3, dur - vd - 4.5, 2);
    },
  };
})(window);
