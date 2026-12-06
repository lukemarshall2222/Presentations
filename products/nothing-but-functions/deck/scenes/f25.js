/* F25 · One step */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, arr, term, tree, sub, lens } = D;
  const TOP = '(λx. M)N  →β  M[x := N]', C = '(λx. x(xy))N  →β  N(Ny)', I = 'λz. ((λx. x)(λy. y))  →β  λz. λy. y';
  const TR = '(λx.M)N', TO = { a: 'middle', dx: 90, dy: 50, r: 16 };
  const atT = i => term.at(500, TOP, i, 32, 'middle'), atC = i => term.at(500, C, i, 30, 'middle'), atI = i => term.at(470, I, i, 26, 'middle');
  const gl = (root, ix) => ix.map(i => `${root} .gl[data-i="${i}"]`).join(', ');
  const range = (a, b) => Array.from({ length: b - a }, (_, k) => a + k);
  const hole = (x, y) => `<circle cx="${x}" cy="${y}" r="10" fill="#111318" stroke="#ffbf5e" stroke-width="1.6" stroke-dasharray="3 3"/>`;

  G.SCENES.F25 = {
    title: 'One step',
    defaults: { duration: 20.64, cues: { surgery: 7.52, copies: 13.36, inside: 16.4 } },
    svg: () =>
      `<g id="top">${term(500, 75, TOP, { s: 32, a: 'middle', hl: [[0, 8, 'a']], wires: false, hues: 1 })}</g>` +
      `<g id="lr">${t(atT(4), 122, 'redex', { a: 'middle', s: 14, c: 'a', w: 700 })}</g>` +
      `<g id="lc">${t(atT(19), 122, 'contractum', { a: 'middle', s: 14, c: 'g', w: 700 })}</g>` +
      `<g id="tr">${tree(250, 160, TR, TO)}</g>` +
      `<g id="ta" class="arrow">${arr(380, 215, 470, 215, 'a')}</g>` +
      `<g id="m">${sub(610, 220, 'M', 'p', { r: 46, s: 22 })}</g>` +
      `<g id="holes">${hole(588, 241)}${hole(634, 241)}</g>` +
      `<g id="h1">${sub(588, 238, 'N', 'a', { r: 12, s: 11 })}</g><g id="h2">${sub(634, 238, 'N', 'a', { r: 12, s: 11 })}</g>` +
      `<g id="mc">${t(740, 230, 'N in every hole x left', { s: 15, c: 'a' })}</g>` +
      `<g id="cp">${term(500, 370, C, { s: 30, a: 'middle', hl: [[0, 12, 'a']] })}</g>` +
      `<g id="in">${term(470, 470, I, { s: 26, a: 'middle', hl: [[5, 19, 'a']] })}</g>` +
      `<g id="ln"><g id="lni">${lens(atI(11), 462, 40, 'a')}</g></g>` +
      `<g id="fx"></g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 20.64;
      // the rule, typed; the redex glows and is named
      tl.from($$('#top .gl'), { opacity: 0, duration: 0.01, stagger: 0.05 }, 0.3);
      sfx('type', 0.3, 0.3);
      const rdx = at('redex:', 4, 4.56);
      A.fadeIn(tl, $('#top .hl'), rdx - 0.2, 0.4);
      A.pop(tl, $('#lr'), rdx);
      sfx('blip', rdx, 0.35);
      A.pulse(tl, $('#top .hl'), rdx + 0.6, dur - rdx - 1.6, { to: 0.5 });
      A.fadeUp(tl, $('#lc'), at('expression.', rdx, 6.32));

      // tree surgery: binder and argument detach, N drops into every hole x left
      const sg = cue.surgery;
      A.growTree(tl, $('#tr'), sg + 0.05, { per: 0.12 });
      const strip = at('strip', sg, 8.64);
      const lam = $('#tr .nd[data-id="1"]'), root = $('#tr .nd[data-id="0"]'), Nn = $('#tr .nd[data-id="3"]');
      A.shake(tl, lam, strip, 3);
      tl.to([lam, root, ...$$('#tr .edge')], { opacity: 0.3, duration: 0.5 }, strip + 0.4);
      tl.to(lam, { y: -6, duration: 0.5 }, strip + 0.4);
      sfx('snip', strip + 0.35, 0.4);
      A.arrow(tl, $('#ta'), strip + 0.8);
      A.pop(tl, $('#m'), strip + 1.1, { from: 0.4 });
      A.fadeIn(tl, $('#holes'), strip + 1.3, 0.3);
      const drop = at('drop', strip, 10.0);
      const [nx, ny] = D.tree.pos(250, 160, TR, 3, TO);
      A.fly(tl, $('#fx'), 'N', nx, ny + 6, 588, 245, drop + 0.2, { s: 15, lift: 40, d: 0.6 });
      A.fly(tl, $('#fx'), 'N', nx, ny + 6, 634, 245, drop + 0.6, { s: 15, lift: 55, d: 0.6 });
      A.pop(tl, $('#h1'), drop + 0.75); A.pop(tl, $('#h2'), drop + 1.15);
      sfx('pop', drop + 0.8, 0.35); sfx('pop', drop + 1.2, 0.35);
      tl.to($('#holes'), { opacity: 0, duration: 0.2 }, drop + 1.3);
      A.fadeUp(tl, $('#mc'), drop + 1.4);
      tl.to(Nn, { opacity: 0.45, duration: 0.4 }, drop + 1.3);

      // example: x appears twice, so N is copied twice
      const cp = cue.copies;
      tl.from($$(gl('#cp', range(0, 12))), { opacity: 0, duration: 0.01, stagger: 0.035 }, cp + 0.05);
      A.fadeIn(tl, $('#cp .hl'), cp + 0.2, 0.4);
      tl.from($$('#cp .wire'), { drawSVG: 0, duration: 0.5, stagger: 0.1 }, cp + 0.5);
      tl.from($('#cp .stub[data-i="8"]'), { opacity: 0, y: 6, duration: 0.3 }, cp + 0.6);
      const twice = at('appears', cp, 13.84);
      tl.to($$(gl('#cp', [5, 7])), { attr: { fill: '#ffbf5e' }, scale: 1.25, transformOrigin: '50% 70%', duration: 0.25, yoyo: true, repeat: 1 }, twice);
      tl.from($$(gl('#cp', [14, 15])), { opacity: 0, duration: 0.2 }, twice + 0.5);
      tl.from($$(gl('#cp', [19, 21, 22])), { opacity: 0, duration: 0.2 }, twice + 0.7);
      const two = at('two', cp, 15.2);
      A.fly(tl, $('#fx'), 'N', atC(11), 370, atC(18), 370, two - 0.7, { s: 30, lift: 55, d: 0.65 });
      A.fly(tl, $('#fx'), 'N', atC(11), 370, atC(20), 370, two - 0.4, { s: 30, lift: 75, d: 0.65 });
      tl.from($('#cp .gl[data-i="18"]'), { opacity: 0, duration: 0.1 }, two - 0.08);
      tl.from($('#cp .gl[data-i="20"]'), { opacity: 0, duration: 0.1 }, two + 0.22);
      sfx('whoosh', two - 0.7, 0.35);
      tl.from($('#cp .stub[data-i="21"]'), { opacity: 0, y: 6, duration: 0.3 }, two + 0.3);
      A.pulse(tl, $('#cp .hl'), two + 0.6, dur - two - 1.6, { to: 0.5 });

      // compatibility: a lens finds a redex deep inside a bigger term
      const ins = cue.inside;
      tl.from($$(gl('#in', range(0, 20))), { opacity: 0, duration: 0.01, stagger: 0.03 }, ins + 0.05);
      tl.from($$('#in .wire[data-i="10"], #in .wire[data-i="17"]'), { drawSVG: 0, duration: 0.4 }, ins + 0.6);
      const any = at('anywhere,', ins, 17.6);
      tl.from($('#ln'), { x: 260, opacity: 0, duration: 0.9, ease: 'power2.out' }, any - 0.5);
      sfx('whoosh', any - 0.5, 0.3);
      const deep = at('deep', ins, 18.88);
      A.fadeIn(tl, $('#in .hl'), deep, 0.4);
      tl.to($('#lni'), { scale: 1.12, transformOrigin: '50% 50%', duration: 0.3, yoyo: true, repeat: 1 }, deep);
      const big = at('bigger', ins, 19.68);
      tl.from($$(gl('#in', range(20, 35))), { opacity: 0, duration: 0.01, stagger: 0.03 }, big - 0.4);
      tl.from($('#in .wire[data-i="34"]'), { drawSVG: 0, duration: 0.4 }, big + 0.1);
      sfx('pop', big, 0.35);
      A.pulse(tl, $("#lni"), deep + 0.7, dur - deep - 1.6, { to: 0.6 });
      tl.to({}, { duration: 0.01 }, dur + 1.2);
    },
  };
})(window);
