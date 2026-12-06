/* F20 · Two floors, and the short version */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.TFM, { t, box, term, flags } = D;
  const BOX = new Set([2, 3, 5, 6, 7, 8]), NONE = new Set([1, 11]), KEEP = [11, 16, 17, 18];
  const N18 = Array.from({ length: 18 }, (_, i) => i + 1);
  const STAR = N18.filter(n => !NONE.has(n) && !BOX.has(n)), FIRST = N18.filter(n => NONE.has(n) || BOX.has(n));
  const CHECK = N18.filter(n => !KEEP.includes(n));
  const cx = n => 50 + ((n - 1) % 6) * 62, cy = n => 120 + Math.floor((n - 1) / 6) * 74;
  // a chip per line: its number, and the sort its rule used (rose □ / ∗, a dim dash when the rule has no s)
  const chip = n => {
    const x = cx(n), y = cy(n), k = NONE.has(n) ? '–' : BOX.has(n) ? '□' : '∗';
    return `<g class="ch" id="ch${n}">` + box(x, y, 52, 56, NONE.has(n) ? 'k' : 'q', { fo: NONE.has(n) ? 0.03 : BOX.has(n) ? 0.14 : 0.05 }) +
      t(x + 26, y + 22, `(${n})`, { a: 'middle', s: 13, c: 'i', m: 1 }) +
      `<g class="sg">${k === '–' ? t(x + 26, y + 46, '–', { a: 'middle', s: 16, c: 'd' }) : term(x + 26, y + 47, k, { s: 18, a: 'middle', wires: false })}</g></g>`;
  };
  const ring = n => `<rect class="kp" x="${cx(n) - 2}" y="${cy(n) - 2}" width="56" height="60" rx="11" fill="none" stroke="${D.col('a')}" stroke-width="2"/>`;

  // the shortened derivation; every item gets its own step tag so the lines can build one by one
  const RAW = [{ flag: 'A : ∗', n: '(a)' }, { flag: 'P : A → ∗', n: '(b)' }, { flag: 'x : A', n: '(c)' }, { line: 'P x : ∗', n: '(11)', why: '(appl) on (b), (c)' },
    { flag: 'y : P x', n: '(e)' }, { line: 'y : P x', n: '(16)', why: '(var) on (11)' }, { close: 1 }, { line: 'λy : P x. y : P x → P x', n: '(17)', why: '(abst) on (16)' }, { close: 1 },
    { line: O.L18 + ' : ' + O.T18, n: '(18)', why: '(abst) on (17)' }];
  let k = 21;
  const L = RAW.map(it => it.close ? it : { ...it, f: k++ });
  const S = 14, LH = 34, Y0 = 90;

  // flags: lines slide in at their times, flags rise, poles grow down with their scope; closed flags dim
  function runFlags(tl, root, items, times, s, lh, y0) {
    const grp = f => [...root.querySelectorAll(`.sf[data-f="${f}"]`)];
    let yy = y0; const open = [], poles = [];
    items.forEach((it, i) => {
      const T = times[i];
      if (it.close) {
        for (let c = 0; c < it.close; c++) { const p = open.pop(); if (T != null) tl.to(grp(p.it.f), { opacity: 0.5, duration: 0.4 }, T); }
        return;
      }
      open.forEach(p => p.segs.push([T || 0, yy + s * 0.5]));
      const el = grp(it.f)[0];
      if (it.flag) {
        const p = { it, segs: [] }; open.push(p); poles.push(p);
        if (T) tl.from(el, { y: 24, opacity: 0, duration: 0.45, ease: 'back.out(1.6)' }, T);
      } else if (T) {
        const kids = [...el.children], why = it.why ? kids.pop() : null;
        tl.from(kids, { x: -16, opacity: 0, duration: 0.4, ease: 'power2.out' }, T);
        if (why) tl.from(why, { x: 12, opacity: 0, duration: 0.35, ease: 'power2.out' }, T + 0.2);
      }
      yy += lh;
    });
    poles.forEach(p => {
      const pl = grp(p.it.f)[1].querySelector('line'), y1 = +pl.getAttribute('y1'), y2 = +pl.getAttribute('y2');
      const fr = y => Math.max(0, Math.min(100, (y - y1) / (y2 - y1) * 100)).toFixed(1) + '%';
      const st = p.segs.filter(([T]) => T <= 0.01), mv = p.segs.filter(([T]) => T > 0.01);
      tl.set(pl, { drawSVG: '0% ' + (st.length ? fr(st[st.length - 1][1]) : '0%') }, 0);
      mv.forEach(([T, y]) => tl.to(pl, { drawSVG: '0% ' + fr(y), duration: 0.35, ease: 'power1.out' }, T));
    });
  }

  G.SCENES.F20 = {
    title: 'Two floors, and the short version',
    defaults: { duration: 20.64, cues: { star: 5.6, short: 10.08 } },
    svg: () =>
      `<g id="ttl">${t(220, 90, 'the sort each rule used', { a: 'middle', s: 15, c: 'q', w: 700 })}</g>` +
      `<g id="chips">${N18.map(chip).join('')}</g>` +
      `<g id="keeps">${KEEP.map(ring).join('')}</g>` +
      `<g id="cap1">${t(220, 370, 'one set of rules, two floors', { a: 'middle', s: 15, c: 'q' })}</g>` +
      `<g id="fl">${flags(480, Y0, L, { s: S, lh: LH, ind: 22, whyX: 990 })}</g>` +
      `<g id="cap2">${t(735, 400, 'eighteen numbered lines → four', { a: 'middle', s: 16, c: 'a', w: 700 })}</g>` +
      `<g id="cap3">${t(735, 425, 'the skipped checks: well-formedness, filled in by a computer', { a: 'middle', s: 13, c: 'd' })}</g>`,

    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = (n && n.duration) || 20.64, root = $('#fl');
      const ch = n => $(`#ch${n}`), sg = list => list.map(n => $(`#ch${n} .sg`));
      const bump = (els, T, o = {}) => tl.to(els, { scale: o.sc || 1.3, transformOrigin: '50% 50%', duration: 0.16, yoyo: true, repeat: 1, stagger: o.st || 0, ease: 'power1.out' }, T);

      // the □ lines (and the two whose rules have no sort) first
      A.fadeUp(tl, $('#ttl'), 0.1, { y: 8, d: 0.45 });
      tl.from(FIRST.map(ch), { scale: 0.4, opacity: 0, transformOrigin: '50% 50%', duration: 0.4, stagger: 0.08, ease: 'back.out(2)' }, 0.3);
      sfx('patter', 0.3, 0.35);
      const bx = at('Box', 2, 2.96) - 0.05, boxes = [...BOX];
      bump(sg(boxes), bx, { st: 0.07, sc: 1.45 });
      tl.to(boxes.map(n => $(`#ch${n} rect`)), { attr: { 'fill-opacity': 0.32 }, duration: 0.25, yoyo: true, repeat: 1, stagger: 0.07 }, bx);
      sfx('tick', bx, 0.3);

      // the ∗ lines on cue
      const st = cue.star;
      tl.from(STAR.map(ch), { scale: 0.4, opacity: 0, transformOrigin: '50% 50%', duration: 0.4, stagger: 0.06, ease: 'back.out(2)' }, st);
      sfx('patter', st, 0.4);
      bump(sg(STAR), at('rest', st, 6.48), { st: 0.04, sc: 1.35 });
      A.fadeUp(tl, $('#cap1'), at('One', st, 7.52) - 0.1, { y: 8, d: 0.45 });
      const two = at('two', st, 8.88) - 0.05;
      bump(sg(boxes), two, { sc: 1.35 });
      bump(sg(STAR), two + 0.3, { sc: 1.35 });
      sfx('chime', two, 0.3);

      // most lines only check well-formedness: a sweep over them, then they step back; four survive, ringed amber
      const sh = cue.short;
      tl.to(CHECK.map(n => $(`#ch${n} rect`)), { attr: { stroke: D.col('s') }, duration: 0.2, yoyo: true, repeat: 1, stagger: 0.05 }, sh);
      sfx('whoosh', sh, 0.3);
      const chk = at('check', sh, 11.6) - 0.05;
      tl.to(CHECK.map(ch), { opacity: 0.6, duration: 0.4 }, chk);
      const sk = at('Skip', sh, 13.76) - 0.05;
      tl.to(CHECK.map(ch), { opacity: 0.25, scale: 0.85, transformOrigin: '50% 50%', duration: 0.45, stagger: 0.02, ease: 'power2.in' }, sk);
      tl.from($$('#keeps .kp'), { opacity: 0, scale: 1.4, transformOrigin: '50% 50%', duration: 0.4, stagger: 0.1, ease: 'back.out(2)' }, sk + 0.3);
      sfx('snip', sk, 0.35); sfx('pop', sk + 0.3, 0.35);

      // the shortened derivation builds on the right as it "shrinks"
      const d0 = at('and', sk, 14.52), fo = at('four', d0, 17.68);
      const tm = [d0, d0 + 0.25, d0 + 0.5, d0 + 0.85, d0 + 1.2, d0 + 1.5, d0 + 1.8, d0 + 1.9, d0 + 2.2, d0 + 2.6];
      runFlags(tl, root, L, tm, S, LH, Y0);
      sfx('flip', d0, 0.3); sfx('tick', d0 + 0.85, 0.25); sfx('tick', d0 + 1.5, 0.25); sfx('tick', d0 + 1.9, 0.25); sfx('tick', d0 + 2.6, 0.3);

      // "to four": the four numbers light amber, with their rings
      const nums = [3, 5, 7, 9].map(i => { const kids = root.querySelector(`.sf[data-f="${L[i].f}"]`).children; return kids[kids.length - 2]; });
      tl.to(nums, { attr: { fill: D.col('a') }, duration: 0.2, stagger: 0.08 }, fo - 0.1);
      bump(nums, fo - 0.1, { st: 0.08, sc: 1.3 });
      bump($$('#keeps .kp'), fo - 0.1, { st: 0.08, sc: 1.12 });
      A.pop(tl, $('#cap2'), fo - 0.05, { from: 0.7 });
      sfx('ding', fo, 0.4);
      A.fadeUp(tl, $('#cap3'), at('computer', fo, 18.8) - 0.2, { y: 6, d: 0.45 });

      // idle
      A.bob(tl, $('#cap1'), 8.2, sk - 8.4, 2);
      A.pulse(tl, $('#keeps'), fo + 0.5, dur - fo - 0.6, { to: 0.5 });
      A.bob(tl, $('#fl'), dur - 2.85, 2.8, 1.5);
    },
  };
})(window);
