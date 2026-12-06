/* F19 · Flags */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.OWF, { t, term, flags } = D;
  const NS = 'http://www.w3.org/2000/svg';
  const L = O.HERO_LIST, HT = O.HERO + ' : ' + O.HERO_T;
  const ctxMark = j => { const m = {}, k = O.idx(j, '⊢'); for (let i = 0; i < k; i++) m[i] = 'd'; return m; };
  const LONG = [{ flag: 'y : α → β', n: '(a)', f: 11 }, { flag: 'z : α', n: '(b)', f: 12 },
    { line: 'y : α → β', n: '(1)', why: '(var) on (a)', f: 13 }, { line: 'z : α', n: '(2)', why: '(var) on (b)', f: 14 },
    { line: 'yz : β', n: '(3)', why: '(appl) on (1), (2)', whyc: 'a', f: 15 }, { close: 1 },
    { line: 'λz : α. yz : α → β', n: '(4)', why: '(abst) on (3)', whyc: 'b', f: 16 }, { close: 1 },
    { line: HT, n: '(5)', why: '(abst) on (4)', whyc: 'b', f: 17 }];
  const SHORT = [{ flag: 'y : α → β', n: '(a)', f: 21 }, { flag: 'z : α', n: '(b)', f: 22 },
    { line: 'yz : β', n: '(1)', why: '(appl) on (a), (b)', whyc: 'a', f: 23 }, { close: 1 },
    { line: 'λz : α. yz : α → β', n: '(2)', why: '(abst) on (1)', whyc: 'b', f: 24 }, { close: 1 },
    { line: HT, n: '(3)', why: '(abst) on (2)', whyc: 'b', f: 25 }];

  G.SCENES.F19 = {
    title: 'Flags',
    defaults: { duration: 28.24, cues: { flags: 5.36, short: 17.44, caption: 23.28 } },
    svg: () =>
      `<rect id="sweep" x="70" y="58" width="900" height="30" rx="8" fill="#9aa3b5" fill-opacity=".12" opacity="0"/>` +
      `<g id="list">` + L.map(([n, j], i) => `<g class="row" id="r${i}">${t(150, 60 + i * 38, n, { s: 13, c: 'd', a: 'end', m: 1 })}${term(165, 60 + i * 38, j, { s: 14.5, wires: false, mark: ctxMark(j) })}</g>`).join('') +
        `<g id="lt">${t(960, 60, 'the same context, line after line', { s: 14, c: 'd', a: 'end' })}</g></g>` +
      `<g id="ft">${t(960, 282, 'flag notation', { s: 15, c: 's', a: 'end', w: 700 })}</g>` +
      `<g id="lf">${flags(90, 300, LONG, { s: 15, lh: 31 })}</g>` +
      `<g id="st">${t(960, 62, 'shortened: (var) happens silently', { s: 15, c: 's', a: 'end', w: 700 })}</g>` +
      `<g id="sf">${flags(90, 80, SHORT, { s: 15, lh: 34 })}</g>` +
      `<g id="cap">${t(500, 540, 'from here on, flags: they read top to bottom, like a proof in a textbook', { a: 'middle', s: 15, c: 'i', w: 600 })}</g>` +
      `<g id="fx"></g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 28.24;
      const item = (root, f) => $$(`${root} .sf[data-f="${f}"]`);
      const ctxOf = i => { const j = L[i][1], k = O.idx(j, '⊢'); return [...$$(`#r${i} .gl`)].filter(g => +g.dataset.i < k); };
      // clones of the first line's two declarations, flown up to their flags
      const mkFly = (ids, ax, ay, bx, by, at, d) => {
        const g = document.createElementNS(NS, 'g');
        ids.forEach(i => { const e = $(`#r0 .gl[data-i="${i}"]`); if (e) g.appendChild(e.cloneNode(true)); });
        $('#fx').appendChild(g);
        const st = { p: 0 }, k = 15 / 14.5;
        const put = p => { const X = ax + (bx - ax) * p, Y = ay + (by - ay) * p - Math.sin(Math.PI * p) * 40, K = (1 + (k - 1) * p) * (1 + 0.2 * Math.sin(Math.PI * p));
          g.setAttribute('transform', `translate(${X.toFixed(2)} ${Y.toFixed(2)}) scale(${K.toFixed(4)}) translate(${-ax} ${-ay})`); };
        put(0); g.style.opacity = 0;
        tl.set(g, { opacity: 1 }, at - 0.001);
        tl.fromTo(st, { p: 0 }, { p: 1, duration: d, ease: 'power2.inOut', onUpdate: () => put(st.p) }, at);
        tl.to(g.children, { fill: '#ebe7e0', duration: d }, at);
        tl.to(g, { opacity: 0, duration: 0.15 }, at + d);
      };
      const cf = cue.flags;
      mkFly([0, 2, 4, 6, 8], 165, 60, 102, 300, cf + 0.3, 1.2);
      mkFly([11, 13, 15], 165 + 11 * 8.7, 60, 128, 331, cf + 0.6, 1.2);

      // the list, with the same context on every line
      L.forEach((_, i) => A.fadeUp(tl, $(`#r${i}`), 0.1 + i * 0.12, { y: 8, d: 0.45 }));
      A.fadeIn(tl, $('#lt'), at('same', 1, 2.4), 0.5);
      L.forEach((_, i) => tl.to(ctxOf(i), { fill: '#c9ced6', duration: 0.25, yoyo: true, repeat: 1 }, at('over', 3, 3.72) - 0.4 + i * 0.15));

      // step 1: the contexts lift off; each declaration becomes one flag, with a pole
      A.fadeIn(tl, $('#ft'), cf, 0.4);
      L.forEach((_, i) => tl.to(ctxOf(i), { y: -7, opacity: 0.25, duration: 0.5, ease: 'power2.out' }, cf + 0.1 + i * 0.08));
      sfx('whoosh', cf + 0.3, 0.4);
      const [fa, pa] = item('#lf', 11), [fb, pb] = item('#lf', 12);
      const tFl = at('flag,', cf, 8.56);
      tl.from(fa, { opacity: 0, scale: 0.7, transformOrigin: '0% 50%', duration: 0.35, ease: 'back.out(2)' }, cf + 1.45);
      tl.from(fb, { opacity: 0, scale: 0.7, transformOrigin: '0% 50%', duration: 0.35, ease: 'back.out(2)' }, cf + 1.75);
      tl.to([fa.querySelector('rect'), fb.querySelector('rect')], { attr: { 'stroke-width': 3 }, duration: 0.25, yoyo: true, repeat: 1 }, tFl);
      sfx('pop', cf + 1.5, 0.4);
      // lines appear beside the poles
      [13, 14, 15].forEach((f, k) => A.fadeUp(tl, item('#lf', f)[0], at('pole', tFl, 9.76) - 0.3 + k * 0.2, { y: 6, d: 0.4 }));
      const pd = at('down', tFl, 10.48);
      A.draw(tl, pa.querySelector('line'), pd, { d: 1.3, ease: 'power1.inOut' });
      A.draw(tl, pb.querySelector('line'), pd + 0.15, { d: 1.0, ease: 'power1.inOut' });
      // an abstraction discharges a declaration: its pole ends there
      const ab = at('abstraction', 12.5, 13.52);
      A.fadeUp(tl, item('#lf', 16)[0], ab - 0.1, { y: 6, d: 0.4 });
      A.fadeUp(tl, item('#lf', 17)[0], ab + 1.0, { y: 6, d: 0.4 });
      const pe = at('ends.', ab, 16.48);
      tl.to(pb.querySelector('line'), { attr: { 'stroke-width': 4.5 }, stroke: '#ebe7e0', duration: 0.25, yoyo: true, repeat: 1 }, pe - 0.35);
      tl.to(pa.querySelector('line'), { attr: { 'stroke-width': 4.5 }, stroke: '#ebe7e0', duration: 0.25, yoyo: true, repeat: 1 }, pe + 0.05);
      sfx('tick', pe - 0.3, 0.35);

      // step 2: shortened: the (var) lines happen silently
      const cs = cue.short;
      tl.to($('#list'), { opacity: 0, duration: 0.5 }, cs);
      A.fadeIn(tl, $('#st'), cs + 0.4, 0.4);
      tl.to([item('#lf', 13)[0], item('#lf', 14)[0]], { opacity: 0.28, duration: 0.5 }, at('trivial,', cs, 18.88) - 0.3);
      const [sa, spa] = item('#sf', 21), [sb, spb] = item('#sf', 22);
      tl.from(sa, { opacity: 0, y: -18, duration: 0.4, ease: 'back.out(2)' }, cs + 0.5);
      tl.from(sb, { opacity: 0, y: -18, duration: 0.4, ease: 'back.out(2)' }, cs + 0.75);
      sfx('pop', cs + 0.55, 0.35);
      A.draw(tl, spa.querySelector('line'), cs + 1.2, { d: 1.0 });
      A.draw(tl, spb.querySelector('line'), cs + 1.3, { d: 0.7 });
      const sil = at('silently.', cs, 20.56);
      [23, 24, 25].forEach((f, k) => A.fadeUp(tl, item('#sf', f)[0], cs + 1.3 + k * 0.35, { y: 6, d: 0.4 }));
      // three lines
      const th = at('Three', sil, 22);
      [23, 24, 25].forEach((f, k) => tl.to(item('#sf', f)[0].querySelector('text:not(.gl)'), { scale: 1.5, fill: '#ebe7e0', transformOrigin: '100% 60%', duration: 0.2, yoyo: true, repeat: 1 }, th + k * 0.15));
      sfx('blip', th, 0.3);

      // step 3: read top to bottom
      const cc = cue.caption;
      A.fadeUp(tl, $('#cap'), cc);
      const tb = at('top', cc, 25.68);
      tl.fromTo($('#sweep'), { y: 0, opacity: 0 }, { y: 150, opacity: 1, duration: 1.6, ease: 'power1.inOut', immediateRender: false }, tb - 0.2);
      tl.to($('#sweep'), { opacity: 0, duration: 0.4 }, tb + 1.4);

      // gentle life
      A.bob(tl, $('#ft'), 6, 11, 1.5);
      A.pulse(tl, [spa, spb].map(p => p.querySelector('line')), 21, 7, { to: 0.5 });
      tl.to({}, { duration: 0.01 }, dur + 0.6);
    },
  };
})(window);
