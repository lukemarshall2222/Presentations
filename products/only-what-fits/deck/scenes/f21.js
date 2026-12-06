/* F21 · Finding a type, goal by goal */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.OWF, { t, term, flags, arr, check } = D;
  const NS = 'http://www.w3.org/2000/svg';
  const S = 16, CW = S * 0.6, X = 110, Y = 92, LH = 52;
  const HT = O.HERO + ' : ' + O.HERO_T;
  // the search, as flags; f numbers are just handles (1, 2 flags; 3 k1, 4 k2, 5 l, 6 m, 7 n)
  const ITEMS = [{ flag: 'y : α → β', n: '(a)', f: 1 }, { flag: 'z : α', n: '(b)', f: 2 },
    { line: 'y : α → β', n: '(k₁)', why: 'a variable: (var)', f: 3 }, { line: 'z : α', n: '(k₂)', why: 'a variable: (var)', f: 4 },
    { line: 'yz : β', n: '(l)', why: 'an application: (appl)', whyc: 'a', f: 5 }, { close: 1 },
    { line: 'λz : α. yz : α → β', n: '(m)', why: 'a λ: (abst)', whyc: 'b', f: 6 }, { close: 1 },
    { line: HT, n: '(n)', why: 'a λ: (abst)', whyc: 'b', f: 7 }];
  // where each goal line sits: text x, baseline y, and where its type starts
  const LINES = { 3: [X + 2 * 26 + 12, Y + 2 * LH, 'y : α → β'], 4: [X + 2 * 26 + 12, Y + 3 * LH, 'z : α'], 5: [X + 2 * 26 + 12, Y + 4 * LH, 'yz : β'],
    6: [X + 26 + 12, Y + 5 * LH, 'λz : α. yz : α → β'], 7: [X + 12, Y + 6 * LH, HT] };
  const ts = j => [...j].lastIndexOf(':') + 2;
  const qx = f => LINES[f][0] + ts(LINES[f][2]) * CW;           // left edge of the type
  const Q = { 3: '?₁', 4: '?₂', 5: '?', 6: '?', 7: '?' };

  G.SCENES.F21 = {
    title: 'Finding a type, goal by goal',
    defaults: { duration: 27.76, cues: { abst1: 6.72, abst2: 14.08, appl: 16.4, var: 21.04, down: 24.4 } },
    svg: () =>
      `<g id="fl">${flags(X, Y, ITEMS, { s: S, lh: LH, whyX: 975 })}</g>` +
      Object.keys(Q).map(f => `<g id="q${f}">${t(qx(f) + 1, LINES[f][1], Q[f], { s: 17, c: 'a', w: 800 })}</g>`).join('') +
      `<g id="gu"><g class="arrow">${arr(34, 410, 34, 100, 'a')}</g>${t(28, 448, 'goals go up', { s: 13, c: 'a', w: 700 })}</g>` +
      `<g id="gd"><g class="arrow">${arr(52, 100, 52, 410, 't')}</g>${t(28, 468, 'types come down', { s: 13, c: 't', w: 700 })}</g>` +
      `<g id="ck">${check(530, 405, 'g', 26)}</g>` +
      `<g id="cap">${t(500, 525, 'the term\'s shape picks the rule; types flow back down', { a: 'middle', s: 16, c: 'i', w: 600 })}</g>` +
      `<g id="fx"></g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 27.76;
      const grp = f => $$(`#fl .sf[data-f="${f}"]`);              // [item] or [flag, pole]
      const line = f => grp(f)[0];
      const glyphs = f => [...line(f).querySelectorAll('.gl')];
      const head = f => glyphs(f).filter(g => +g.dataset.i < ts(LINES[f][2]));
      const type = f => glyphs(f).filter(g => +g.dataset.i >= ts(LINES[f][2]));
      const why = f => [...line(f).querySelectorAll('text:not(.gl)')][1];
      const num = f => [...line(f).querySelectorAll('text:not(.gl)')][0];

      // clones of the flags' types, made before anything is tweened, to answer the (var) goals (they swing out right, clear of the flags)
      const mkFly = (els, ax, ay, bx, by, at, d, bulge) => {
        const g = document.createElementNS(NS, 'g');
        els.forEach(e => g.appendChild(e.cloneNode(true)));
        $('#fx').appendChild(g);
        const st = { p: 0 };
        const put = p => g.setAttribute('transform', `translate(${((bx - ax) * p + Math.sin(Math.PI * p) * bulge).toFixed(2)} ${((by - ay) * p - Math.sin(Math.PI * p) * 10).toFixed(2)})`);
        put(0); g.style.opacity = 0;
        tl.set(g, { opacity: 1 }, at - 0.001);
        tl.fromTo(st, { p: 0 }, { p: 1, duration: d, ease: 'power2.inOut', onUpdate: () => put(st.p) }, at);
        tl.to(g, { opacity: 0, duration: 0.15 }, at + d);
      };
      const ans = at('answered', 21.5, 22.4);
      const fa = grp(1)[0], fb = grp(2)[0];
      mkFly([...fa.querySelectorAll('.gl')].filter(g => +g.dataset.i >= 4), X + 12 + 4 * CW, Y, qx(3), LINES[3][1], ans, 0.9, 110);
      mkFly([...fb.querySelectorAll('.gl')].filter(g => +g.dataset.i >= 4), X + 26 + 12 + 4 * CW, Y + LH, qx(4), LINES[4][1], ans + 0.45, 0.8, 70);

      // types start hidden: every line is first a goal, "term : ?"
      [3, 4, 5, 6, 7].forEach(f => G.gsap.set(type(f), { opacity: 0 }));

      // the goal: the whole term, in the empty context
      tl.from(head(7), { opacity: 0, duration: 0.01, stagger: 0.03 }, 0.2);
      A.fadeIn(tl, num(7), 0.2, 0.3);
      A.pop(tl, $('#q7'), 1.1);
      sfx('type', 0.2, 0.3);
      tl.to(head(7), { fill: '#ffbf5e', duration: 0.3, yoyo: true, repeat: 1, stagger: 0.01 }, at('start', 3, 3.84));
      A.arrow(tl, $('#gu .arrow'), at('upward.', 4, 5.76) - 0.5, 0.8);
      A.fadeIn(tl, $('#gu text'), at('upward.', 4, 5.76), 0.4);

      // raise a flag: it rises up out of the goal while its pole draws behind it
      const raise = (f, from, t0, d) => {
        const [flag, pole] = grp(f), ln = pole.querySelector('line');
        tl.from(flag, { y: from, opacity: 0, duration: d, ease: 'power2.inOut' }, t0);
        tl.fromTo(ln, { drawSVG: '100% 100%' }, { drawSVG: '0% 100%', duration: d, ease: 'power2.inOut', immediateRender: true }, t0);
        sfx('whoosh', t0, 0.35);
      };
      // a new goal climbs out of the line below
      const goal = (f, dy, t0) => {
        tl.from(line(f), { y: dy, opacity: 0, duration: 0.6, ease: 'power2.out' }, t0);
        tl.from($(`#q${f}`), { y: dy, opacity: 0, duration: 0.6, ease: 'power2.out' }, t0);
        sfx('pop', t0 + 0.4, 0.3);
      };
      const lam = (f, tt) => tl.to(glyphs(f)[0], { scale: 1.7, transformOrigin: '50% 60%', duration: 0.25, yoyo: true, repeat: 1 }, tt);
      const note = (f, tt) => tl.from(why(f), { opacity: 0, x: 14, duration: 0.4, ease: 'back.out(2)' }, tt);

      // (n) is a λ: only (abst) can end here; flag y : α → β goes up; new goal (m)
      const c1 = cue.abst1;
      lam(7, at('lambda,', c1, 7.6));
      note(7, at('abstraction', c1, 8.96));
      raise(1, LINES[6][1] - Y, at('raise', c1, 11.12) - 0.2, 1.1);
      goal(6, LH, at('ask', c1, 12.24));
      // (m) is a λ again: flag z : α; new goal (l)
      const c2 = cue.abst2;
      lam(6, at('lambda,', c2, 14.4));
      note(6, at('lambda,', c2, 14.4) + 0.3);
      raise(2, LINES[5][1] - (Y + LH), at('another', c2 + 0.5, 15.12) - 0.15, 0.8);
      goal(5, LH, at('flag.', c2, 15.44) + 0.4);
      // (l) is an application: (appl) splits it into two goals
      const c3 = cue.appl;
      note(5, at('application,', c3, 16.88));
      tl.to(glyphs(5).slice(0, 2), { fill: '#ffbf5e', duration: 0.3, yoyo: true, repeat: 1 }, at('application,', c3, 16.88));
      const sp = at('splits', c3, 19.2);
      goal(4, LH, sp);
      goal(3, 2 * LH, sp + 0.2);
      // (var) answers both from the flags
      const c4 = cue.var;
      note(3, at('variables,', c4, 21.52));
      note(4, at('variables,', c4, 21.52) + 0.15);
      tl.to([fa.querySelector('rect'), fb.querySelector('rect')], { attr: { 'stroke-width': 3.4 }, duration: 0.25, yoyo: true, repeat: 1, stagger: 0.25 }, ans - 0.3);
      [[3, ans + 0.9], [4, ans + 1.25]].forEach(([f, tt]) => {
        tl.to($(`#q${f} text`), { fill: '#b39dff', opacity: 0, duration: 0.3 }, tt - 0.25);
        tl.to(type(f), { opacity: 1, duration: 0.15 }, tt);
      });
      sfx('blip', ans + 0.9, 0.35);

      // types flow back down, line by line; every ? turns lilac
      const c5 = cue.down;
      A.arrow(tl, $('#gd .arrow'), c5, 0.8);
      A.fadeIn(tl, $('#gd text'), c5 + 0.3, 0.4);
      [[5, at('types', c5, 24.72)], [6, at('flow', c5, 25.2)], [7, at('back', c5, 25.44) + 0.15]].forEach(([f, tt]) => {
        tl.to($(`#q${f} text`), { fill: '#b39dff', scale: 1.4, transformOrigin: '50% 60%', duration: 0.2 }, tt - 0.2);
        tl.to($(`#q${f}`), { opacity: 0, duration: 0.15 }, tt);
        tl.to(type(f), { opacity: 1, duration: 0.01, stagger: 0.03 }, tt);
        sfx('tick', tt, 0.3);
      });
      A.pop(tl, $('#ck'), at('derivation.', c5, 26.8) - 0.2);
      sfx('ding', at('derivation.', c5, 26.8), 0.45);
      A.fadeUp(tl, $('#cap'), at('and', c5, 26.24) - 0.1);

      // gentle life: the open goals pulse
      A.pulse(tl, $('#q7 text'), 1.6, 5.0, { to: 0.5 });
      A.pulse(tl, $('#q6 text'), 13.2, 8.0, { to: 0.5 });
      A.pulse(tl, $('#q5 text'), 16.2, 7.2, { to: 0.5 });
      A.bob(tl, $('#gu'), 6.4, 14, 2);
      tl.to({}, { duration: 0.01 }, dur + 1.2);
    },
  };
})(window);
