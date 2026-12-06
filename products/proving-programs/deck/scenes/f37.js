/* F37 · Tactics build a term; the kernel checks it (Lean) */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, rail, pill, line, mach, kern, stamp } = D;
  // proof-term tree (simplified): [x, y, label, parent]
  const NS = [[170, 100, 'Nat.rec', -1], [70, 170, 'motive', 0], [170, 170, 'rfl', 0], [280, 170, 'λ k ih', 0], [280, 240, 'Eq.trans', 3], [210, 310, '…simp…', 4], [350, 310, '…ring…', 4]];
  // the tactics from the goal panel, and the node each one turns into
  const CHIPS = [['induction', 0], ['rfl', 2], ['simp only', 5], ['ring', 6]];
  const TOOLS = [['simp', 'rewriting'], ['omega', 'linear arithmetic'], ['grind', 'congruence + algebra'], ['bv_decide', 'SAT + checked certificate']];
  const KX = 845, KY = 160;
  const nodeW = l => l.length * 8 + 24;
  const lens = '<circle cx="0" cy="0" r="13" fill="#111318" fill-opacity=".35" stroke="#c9d1dc" stroke-width="3.5"/><line x1="9" y1="9" x2="19" y2="19" stroke="#c9d1dc" stroke-width="4.5" stroke-linecap="round"/>';

  G.SCENES.F37 = {
    title: 'Tactics build a term; the kernel checks it',
    defaults: { duration: 33, cues: { term: 0.2, auto: 4.5, simp: 7.1, omega: 8, grind: 8.7, bv: 9.8, cert: 15.7, kernel: 19.9, qed: 26.1, tower: 30.1 } },
    svg: () => {
      let x = 40;
      const chips = CHIPS.map(([l, n], i) => {
        const w = pill.width(l, 13), s = `<g class="chip" id="chip${i}">${pill(x, 420, l, 'v', { s: 13 })}</g>`;
        CHIPS[i].cx = x + w / 2; x += w + 12;
        return s;
      }).join('');
      let wires = '';
      for (let j = 0; j < 8; j++) wires += `<line class="w" x1="495" y1="258" x2="${467 + j * 8}" y2="294" stroke="#6aa9ff" stroke-width="1.2" opacity=".8"/>`;
      return `<g id="rail">${rail(G.RAIL[7], [3, 4])}</g>` +
        NS.map(([nx, ny, , p], i) => (p < 0 ? '' : `<g class="e" id="e${i}">${line(NS[p][0], NS[p][1], nx, ny, 'v', { sw: 2 })}</g>`)).join('') +
        NS.map(([nx, ny, l], i) => { const w = nodeW(l); return `<g class="n" id="n${i}">${box(nx - w / 2, ny - 15, w, 30, 'v', { fill: '#1b1f27', fo: 1, rx: 15 })}${box(nx - w / 2, ny - 15, w, 30, 'v', { fo: 0.25, rx: 15, l, ls: 13, lm: 1 })}</g>`; }).join('') +
        `<g id="treeLbl">${t(210, 362, 'the proof term the tactics built', { a: 'middle', s: 14, c: 'v' })}</g>` +
        chips +
        `<g id="tools">` + TOOLS.map(([l, n], i) => `<g class="tool" id="tool${i}">${pill(440, 80 + i * 48, l, 'd', { s: 14, w: 110 })}${t(562, 101 + i * 48, n, { s: 13, c: 'd' })}</g>`).join('') + '</g>' +
        `<g id="wires">${wires}</g>` +
        `<g id="mini">${mach(495, 318, { k: 0.45 })}</g>` +
        `<g id="cert">${box(540, 306, 74, 26, 'g', { fo: 0.2, rx: 6, l: 'cert ✓', ls: 12, lm: 1 })}</g>` +
        `<g id="certTxt">${t(440, 380, 'bit-blasts to SAT, like CBMC;\nLean re-checks the certificate', { s: 13, c: 'g' })}</g>` +
        `<g id="kern">${kern(KX, KY, { k: 1.25 })}${t(KX + 18, KY + 62, 'kernel', { a: 'middle', s: 13, c: 'd' })}</g>` +
        `<g id="lens"><g transform="translate(${NS[0][0]} ${NS[0][1]})">${lens}</g></g>` +
        `<g id="qed">${stamp(862, 300, 'Q.E.D.', 'g', { s: 26 })}</g>` +
        `<g id="twLbl">${t(790, 398, 'trust tower: the shortest of the four', { a: 'middle', s: 13, c: 'd' })}</g>` +
        `<g id="twK">${box(720, 410, 140, 32, 'd', { l: 'kernel', ls: 14 })}</g>` +
        `<g id="twM">${box(720, 448, 140, 32, 'pa', { l: 'your model', ls: 14 })}</g>` +
        `<g id="cap">${t(40, 512, 'Trust the small checker, not the tactics, the automation or the solver.', { s: 18, w: 700 })}</g>`;
    },

    build(tl, { $, $$, cue, at, sfx }) {
      A.fadeIn(tl, $('#rail'), 0, 0.6);

      // the tactics you typed drop into place as nodes of the proof term
      const t0 = Math.max(0.3, cue.term);
      tl.from($$('.chip'), { y: 30, opacity: 0, duration: 0.4, stagger: 0.12, ease: 'back.out(2)' }, t0);
      sfx('pop', t0, 0.5);
      const grow = (i, at0) => {
        if (NS[i][3] >= 0) tl.from($(`#e${i} line`), { drawSVG: 0, duration: 0.3 }, at0 - 0.2);
        tl.from($(`#n${i}`), { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.35, ease: 'back.out(2.4)' }, at0);
      };
      const order = [[0, 0], [1, null], [2, 1], [3, null], [4, null], [5, 2], [6, 3]];
      order.forEach(([n, chip], k) => {
        const at0 = t0 + 1 + k * 0.42;
        if (chip != null) {
          const c = $(`#chip${chip}`);
          tl.to(c, { x: NS[n][0] - CHIPS[chip].cx, y: NS[n][1] - 436, scale: 0.7, transformOrigin: '50% 50%', duration: 0.45, ease: 'power2.in' }, at0 - 0.45);
          tl.to(c, { opacity: 0, duration: 0.1 }, at0);
          sfx('pop', at0, 0.45);
        }
        grow(n, at0);
      });
      A.fadeIn(tl, $('#treeLbl'), t0 + 4, 0.4);

      // automation: power tools, each slides in as it is named
      const tools = $$('.tool');
      [cue.simp, cue.omega, cue.grind, cue.bv].forEach((c, i) => {
        tl.from(tools[i], { x: 60, opacity: 0, duration: 0.45, ease: 'back.out(1.6)' }, c - 0.1);
        sfx('whoosh', c - 0.1, 0.4);
      });

      // bv_decide: a miniature bit-blast into a SAT solver...
      const b = cue.bv + 1.2;
      tl.from($$('#wires .w'), { drawSVG: 0, duration: 0.35, stagger: 0.05 }, b);
      sfx('zap', b, 0.5);
      tl.from($('#mini'), { scale: 0, opacity: 0, svgOrigin: '495 318', duration: 0.45, ease: 'back.out(2.4)' }, b + 0.5);
      tl.to($('#mini').querySelectorAll('circle')[1], { x: -4, duration: 0.18, yoyo: true, repeat: 7 }, b + 1);
      // ...whose answer comes with a certificate
      tl.from($('#cert'), { x: -30, scale: 0.4, opacity: 0, svgOrigin: '577 319', duration: 0.5, ease: 'back.out(2)' }, cue.cert);
      sfx('pop', cue.cert, 0.6);
      A.fadeUp(tl, $('#certTxt'), cue.cert + 0.5);

      // the kernel arrives, takes the certificate, and walks the term node by node
      const k = cue.kernel;
      tl.from($('#kern'), { y: 50, scale: 0.4, opacity: 0, svgOrigin: `${KX} ${KY + 40}`, duration: 0.6, ease: 'back.out(2.2)' }, k);
      sfx('pop', k, 0.7);
      tl.to($('#cert'), { x: KX + 50 - 577, y: KY + 35 - 319, scale: 0.6, svgOrigin: '577 319', duration: 0.8, ease: 'power2.inOut' }, k + 0.8);
      tl.to($('#cert'), { opacity: 0, duration: 0.25 }, k + 1.6);
      sfx('whoosh', k + 0.8, 0.5);
      const w0 = at('node', k, k + 2.6);
      tl.from($('#lens'), { opacity: 0, duration: 0.2 }, w0 - 0.2);
      const walk = [0, 1, 2, 3, 4, 5, 6];
      walk.forEach((n, i) => {
        const at0 = w0 + i * 0.45;
        if (i) tl.to($('#lens'), { x: NS[n][0] - NS[0][0], y: NS[n][1] - NS[0][1], duration: 0.3, ease: 'power2.inOut' }, at0 - 0.3);
        tl.to($$(`#n${n} rect`), { attr: { stroke: '#5fd99a' }, duration: 0.15 }, at0);
        tl.to($(`#n${n} rect:nth-of-type(2)`), { attr: { fill: '#5fd99a' }, duration: 0.15 }, at0);
      });
      sfx('patter', w0, 0.3);
      tl.to($('#lens'), { opacity: 0, duration: 0.3 }, w0 + walk.length * 0.45);
      tl.to($('#kern'), { y: -4, duration: 0.3, yoyo: true, repeat: 5, ease: 'sine.inOut' }, w0);

      // Q.E.D.; the tools that did the heavy lifting step back
      const q = cue.qed;
      tl.from($('#qed'), { scale: 2.4, opacity: 0, rotation: -14, svgOrigin: '862 300', duration: 0.4, ease: 'power4.in' }, q - 0.6);
      sfx('stamp', q - 0.25, 1);
      tl.to([$('#tools'), $('#wires'), $('#mini'), $('#certTxt')], { opacity: 0.3, duration: 0.8 }, q + 0.6);
      A.fadeUp(tl, $('#cap'), q + 0.6);

      // the trust tower: just the kernel, on top of your model
      const tw = cue.tower;
      A.fadeIn(tl, $('#twLbl'), tw - 0.3, 0.4);
      const tk = at('kernel', tw - 0.3, tw + 0.3), tm = at('model', tw, tw + 1.6);
      tl.from($('#twK'), { y: -60, opacity: 0, duration: 0.5, ease: 'bounce.out' }, tk);
      sfx('pop', tk + 0.3, 0.5);
      tl.from($('#twM'), { y: 40, opacity: 0, duration: 0.5, ease: 'back.out(2)' }, tm);
      sfx('pop', tm + 0.2, 0.5);
    },
  };
})(window);
