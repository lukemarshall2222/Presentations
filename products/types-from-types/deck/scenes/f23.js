/* F23 · Typing a type computation */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.TFT, { t, flags, badge, line, term } = D;
  const RED = O.RED, SELF = O.SELF, S = 17, LH = 38, X = 90, Y = 110;
  const GOAL = 'β : ∗ ⊢ ' + RED + ' : ?', QI = O.len(GOAL) - 1;
  const RC = { '(weak)': 's', '(var)': 'd', '(form)': 't', '(abst)': 'b', '(appl)': 'a' };
  const RAW = [{ flag: 'β : ∗' }, { line: '∗ : □', n: '(10)', why: '(weak)' }, { flag: 'α : ∗' }, { line: 'α : ∗', n: '(11)', why: '(var)' },
    { line: 'α → α : ∗', n: '(12)', why: '(form)' }, { close: 1 }, { line: '∗ → ∗ : □', n: '(13)', why: '(form)' },
    { line: SELF + ' : ∗ → ∗', n: '(14)', why: '(abst) on (12), (13)' }, { line: 'β : ∗', n: '(15)', why: '(var)' },
    { line: RED + ' : ∗', n: '(16)', why: '(appl) on (14), (15)' }, { line: 'β → β : ∗', n: '(17)', why: '(form)' }];
  let k = 11;
  const L = RAW.map(it => it.close ? it : { ...it, f: k++, whyc: it.why ? RC[it.why.split(' ')[0]] : undefined });
  // row of each item (closes take no row)
  const rowY = i => Y + i * LH;

  G.SCENES.F23 = {
    title: 'Typing a type computation',
    defaults: { duration: 37.68, cues: { build: 9.52, feed: 22.96, other: 28.4, same: 32.72 } },
    svg: () =>
      `<g id="goal">${term(500, 50, GOAL, { s: 22, a: 'middle', wires: false, mark: { [QI]: 'a' } })}</g>` +
      `<g id="gstar">${term(term.at(500, GOAL, QI, 22, 'middle'), 50, '∗', { s: 22, a: 'middle', wires: false })}</g>` +
      `<g id="fl">${flags(X, Y, L, { s: S, lh: LH, whyX: 590 })}</g>` +
      `<g id="ra">${O.ty(800, 240, RED, { s: 20, a: 'middle' })}</g>` +
      `<g id="rb">${t(800, 290, '↓ β', { a: 'middle', s: 20, c: 'a', w: 700 })}</g>` +
      `<g id="rc">${O.ty(800, 340, 'β → β', { s: 20, a: 'middle' })}</g>` +
      `<g id="k1">${badge(930, 240, '∗', { s: 16 })}</g><g id="k2">${badge(930, 340, '∗', { s: 16 })}</g>` +
      `<g id="lk">${line(930, 256, 930, 324, 'g', { dash: 1 })}</g>` +
      `<g id="sr1">${t(800, 400, 'Subject Reduction,', { a: 'middle', s: 15, c: 'g' })}</g>` +
      `<g id="sr2">${t(800, 422, 'one floor up', { a: 'middle', s: 15, c: 'g' })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 37.68;
      const it = f => [...$$(`#fl .sf[data-f="${f}"]`)];
      const parts = f => { const kids = [...it(f)[0].children]; return { body: kids.slice(0, 3), n: kids[2], why: kids[3], gl: [...kids[1].querySelectorAll('.gl')] }; };
      const ggl = (a, b) => [...$$('#goal .gl')].filter(g => +g.dataset.i >= a && +g.dataset.i <= b);
      const hop = (els, w, s = 1.3, st = 0.03) => tl.to(els, { scale: s, transformOrigin: '50% 70%', duration: 0.22, yoyo: true, repeat: 1, stagger: st }, w);
      const amber = (el, w) => tl.to(el, { fill: '#ffbf5e', scale: 1.25, transformOrigin: '100% 50%', duration: 0.22, yoyo: true, repeat: 1 }, w);

      // a judgement slides in; its rule name lands (and lights) when it is cited
      const lineIn = (f, w) => { tl.from(parts(f).body, { x: -16, opacity: 0, duration: 0.4, ease: 'power2.out' }, w); sfx('flip', w, 0.3); };
      const cite = (f, w, uses = []) => {
        const { why } = parts(f);
        tl.from(why, { opacity: 0, x: 14, duration: 0.35, ease: 'power2.out' }, w);
        tl.to(why, { scale: 1.2, transformOrigin: '100% 50%', duration: 0.2, yoyo: true, repeat: 1 }, w + 0.35);
        uses.forEach((u, i) => amber(parts(u).n, w + 0.45 + i * 0.2));
        sfx('tick', w, 0.35);
      };
      // a flag rises; its pole then grows down, one row at a time, as lines are added under it
      const poles = {};
      const raise = (f, w) => {
        const [fl, pole] = it(f), ln = pole.querySelector('line');
        tl.from(fl, { y: 30, opacity: 0, duration: 0.45, ease: 'back.out(1.6)' }, w);
        tl.set(ln, { drawSVG: '0% 0%' }, 0);
        poles[f] = { ln, y1: +ln.getAttribute('y1'), y2: +ln.getAttribute('y2') };
        sfx('pop', w, 0.35);
      };
      const extend = (f, row, w) => {
        const p = poles[f], pct = Math.min(100, (rowY(row) + S * 0.5 - p.y1) / (p.y2 - p.y1) * 100);
        tl.to(p.ln, { drawSVG: `0% ${pct.toFixed(1)}%`, duration: 0.35, ease: 'power1.out' }, w);
      };

      // the goal, with its open question
      A.typeTerm(tl, $('#goal'), 0.2, { per: 0.03 });
      sfx('type', 0.2, 0.3);
      tl.from($('#gstar'), { opacity: 0, scale: 0, transformOrigin: '50% 60%', duration: 0.4, ease: 'back.out(2.5)' }, at('star.', 26, 27.6) - 0.2);
      // "in the context beta, a type": the flag β : ∗ rises
      const ctx = at('context', 2, 2.48);
      hop(ggl(0, 4), ctx + 0.2);
      raise(11, at('beta,', ctx, 3.04) - 0.1);
      lineIn(12, at('type,', ctx, 3.84) - 0.1); extend(11, 1, at('type,', ctx, 3.84));
      cite(12, at('type,', ctx, 3.84) + 0.3);
      const lam = at('lambda', ctx, 5.28);
      hop(ggl(8, 24), lam - 0.1, 1.25, 0.06);
      sfx('blip', lam, 0.25);
      const q = $(`#goal .gl[data-i="${QI}"]`);
      tl.to(q, { scale: 1.7, transformOrigin: '50% 70%', duration: 0.3, yoyo: true, repeat: 1 }, at('beta?', lam, 8.16));

      // build the machine: flag α : ∗, then (11), (12) by (form), (13) by (form), (14) by (abst)
      const b = cue.build;
      raise(13, b + 0.1); extend(11, 2, b + 0.1);
      lineIn(14, b + 0.7); extend(13, 3, b + 0.7); extend(11, 3, b + 0.7);
      cite(14, b + 1.0);
      const a1 = at('Alpha', b, 11.36);
      lineIn(15, a1 - 0.1); extend(13, 4, a1 - 0.1); extend(11, 4, a1 - 0.1);
      cite(15, at('formation.', a1, 13.68) - 0.3);
      const s1 = at('Star', a1, 14.56);
      lineIn(16, s1 - 0.1); extend(11, 5, s1 - 0.1);
      cite(16, at('formation', s1, 16.96) - 0.3);
      hop(parts(16).gl.filter(g => g.textContent === '□'), at('box', s1, 17.44), 1.6);
      const so = at('So', s1, 18.56);
      lineIn(17, so - 0.1); extend(11, 6, so - 0.1);
      cite(17, at('abstraction,', so, 18.96), [15, 16]);
      hop(parts(17).gl.slice(-3), at('star', so, 21.36) - 0.2, 1.3, 0.05);

      // feed it: (15) β : ∗ by (var), then (16) by (appl): the question mark becomes ∗
      const fd = cue.feed;
      lineIn(18, fd - 0.05); extend(11, 7, fd - 0.05);
      cite(18, at('type,', fd, 23.68));
      const ap = at('so', fd, 24.24);
      lineIn(19, ap - 0.1); extend(11, 8, ap - 0.1);
      cite(19, at('application,', ap, 25.2), [17, 18]);
      const ks = at('star.', ap, 27.6);
      hop(parts(19).gl.slice(-1), ks - 0.3, 1.6);
      tl.to(q, { opacity: 0, scale: 0.2, transformOrigin: '50% 70%', duration: 0.25 }, ks - 0.3);
      sfx('chime', ks - 0.1, 0.4);

      // the other side: (17) β → β : ∗ by (form); the reduction appears on the right
      const ot = cue.other;
      lineIn(20, at('beta', ot, 28.8) - 0.1); extend(11, 9, at('beta', ot, 28.8) - 0.1);
      const cp = at('computes', ot, 30.4);
      A.fadeUp(tl, $('#ra'), at('what', ot, 29.84) - 0.1, { y: 10, d: 0.45 });
      A.wires(tl, $('#ra'), at('what', ot, 29.84) + 0.3, { only: 'type' });
      tl.from($('#rb'), { y: -10, opacity: 0, duration: 0.35, ease: 'power2.out' }, cp);
      A.fadeUp(tl, $('#rc'), cp + 0.3, { y: -10, d: 0.4 });
      sfx('whoosh', cp, 0.3);
      cite(20, at('type', cp, 31.6) - 0.3);

      // both sides, the same kind: Subject Reduction, one floor up
      const sm = cue.same;
      A.pop(tl, $('#k1'), sm, { from: 0.3 });
      A.pop(tl, $('#k2'), at('reduction', sm, 33.36), { from: 0.3 });
      sfx('pop', sm, 0.35); sfx('pop', at('reduction', sm, 33.36), 0.35);
      tl.from($('#lk line'), { scaleY: 0, opacity: 0, transformOrigin: '50% 0%', duration: 0.5, ease: 'power2.out' }, at('same', sm, 34.4) - 0.1);
      hop([$('#k1'), $('#k2')], at('kind:', sm, 34.88), 1.2, 0.1);
      A.fadeUp(tl, $('#sr1'), at('Subject', sm, 35.76) - 0.15, { y: 8, d: 0.4 });
      A.fadeUp(tl, $('#sr2'), at('one', sm, 36.88) - 0.15, { y: 8, d: 0.4 });
      sfx('chime', at('Subject', sm, 35.76), 0.35);

      // idle: the open question breathes; later the new ∗ and the reduction do
      A.pulse(tl, q, 1.4, 2.4, { to: 0.45 });
      A.pulse(tl, q, 9.0, ks - 9.6, { to: 0.45 });
      A.bob(tl, [$('#ra'), $('#rb'), $('#rc')], cp + 0.8, dur - cp - 0.9, 2);
      A.pulse(tl, $('#gstar'), ks + 0.6, sm - ks - 0.8, { to: 0.55 });
    },
  };
})(window);
