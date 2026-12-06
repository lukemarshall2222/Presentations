/* F25 · Numbers as a type */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, term, arr } = D;
  const NAT = 'Nat ≡ Πα : ∗. (α → α) → α → α';
  const NUMS = [['Zero ≡ λα : ∗. λf : α → α. λx : α. x', 0], ['One  ≡ λα : ∗. λf : α → α. λx : α. fx', 1], ['Two  ≡ λα : ∗. λf : α → α. λx : α. f(fx)', 2]];
  const RUN = 'Two nat suc zero  ↠β  suc(suc zero)';
  const NY = i => 190 + i * 52;

  G.SCENES.F25 = {
    title: 'Numbers as a type',
    defaults: { duration: 30.88, cues: { nums: 9.68, run: 21.04, none: 26.72 } },
    svg: () =>
      `<g id="def">${term(500, 75, NAT, { s: 28, a: 'middle', mark: { 6: 'f', 7: 'f' } })}</g>` +
      `<g id="rd">${t(500, 120, '"for any type: given a step and a start, produce an answer"', { a: 'middle', s: 15, c: 'd' })}</g>` +
      NUMS.map(([s, n], i) => {
        const y = NY(i);
        let ch = `<g class="d0"><circle cx="760" cy="${y - 6}" r="5" fill="#ebe7e0"/></g>`;
        for (let k = 0; k < n; k++) ch += `<g class="ar">${arr(770 + k * 50, y - 6, 812 + k * 50, y - 6, 'g')}</g><g class="dt"><circle cx="${820 + k * 50}" cy="${y - 6}" r="5" fill="#ebe7e0"/></g>`;
        return `<g id="n${i}"><g class="tm">${term(80, y, s, { s: 18, twires: false })}</g><g class="ch">${ch}</g></g>`;
      }).join('') +
      `<g id="run">${term(500, 385, RUN, { s: 22, a: 'middle' })}</g>` +
      `<g id="runc">${t(500, 420, 'n means "apply the step n times"', { a: 'middle', s: 15, c: 'g' })}</g>` +
      `<g id="none">${t(500, 495, 'no numbers were added to the language: the data type is a type', { a: 'middle', s: 17, c: 't', w: 700 })}</g>` +
      `<g id="fx"></g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 30.88, fx = $('#fx');
      const fitB = l => Math.floor(l / 2.8) * 2.8 + 0.01, fitP = l => Math.floor(l / 1.6) * 1.6 + 0.01;
      const gl = (sel, f) => $$(`${sel} .gl`).filter(e => f(+e.dataset.i));
      const glow = (els, when, c = '#3fd1c0') => tl.to(els, { attr: { fill: c }, scale: 1.3, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1, stagger: 0.02 }, when);

      // Nat: for any type, given a step and a start, produce an answer
      A.typeTerm(tl, $('#def'), 0.35, { per: 0.09 });
      sfx('type', 0.35, 0.3);
      const fr = at('for', 3, 4.08);
      A.type(tl, $('#rd text'), fr, { d: at('alpha.', fr, 8.72) - fr + 0.3 });
      glow(gl('#def', i => i >= 6 && i <= 12), at('any', fr, 4.24));
      glow(gl('#def', i => i >= 14 && i <= 20), at('step', fr, 5.92), '#ffbf5e');
      glow(gl('#def', i => i === 24), at('starting', fr, 6.96), '#ffbf5e');
      glow(gl('#def', i => i === 28), at('produce', fr, 8.24), '#5fd99a');
      sfx('shimmer', at('produce', fr, 8.24), 0.3);

      // the numerals: names first, then each body as it is described
      const nm = cue.nums;
      [0, 1, 2].forEach(i => tl.from(gl(`#n${i}`, k => k < 6), { x: -16, opacity: 0, duration: 0.35, stagger: 0.03, ease: 'power2.out' }, nm + i * 0.2));
      sfx('flip', nm, 0.35);
      const row = (i, when, per = 0.025) => {
        tl.from(gl(`#n${i}`, k => k >= 6), { opacity: 0, duration: 0.01, stagger: per }, when);
        A.wires(tl, $(`#n${i} .tm`), when + 0.8, { only: 'term', d: 0.45 });
        A.pop(tl, $(`#n${i} .d0`), when + 0.3, { d: 0.35 });
      };
      // Zero: a type, a step, a start; returns the start
      const z = at('Zero', nm, 11.92);
      row(0, z);
      glow(gl('#n0', k => k === 7 || k === 8), at('type,', z, 13.04));
      glow(gl('#n0', k => k === 15 || k === 16), at('step,', z, 13.6), '#ffbf5e');
      glow(gl('#n0', k => k === 27 || k === 28), at('start,', z, 14.4), '#ffbf5e');
      const rs = at('returns', z, 15.36);
      glow(gl('#n0', k => k === 35), rs + 0.3, '#5fd99a');
      tl.to($('#n0 .d0 circle'), { attr: { fill: '#5fd99a' }, scale: 1.6, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1 }, rs + 0.3);
      sfx('blip', rs + 0.3, 0.3);
      // One: the step once; Two: the step twice
      const chain = (i, when) => $$(`#n${i} .ar`).forEach((g, k) => {
        A.arrow(tl, g, when + k * 0.35, 0.3);
        A.pop(tl, $$(`#n${i} .dt`)[k], when + k * 0.35 + 0.28, { d: 0.3 });
        sfx('pop', when + k * 0.35 + 0.28, 0.3);
      });
      const one = at('One', z, 17);
      row(1, one);
      chain(1, at('once.', one, 18.24));
      const two = at('Two', one, 19.2);
      row(2, two);
      chain(2, at('twice.', two, 20.08));

      // hand Two nat, suc and zero: it computes to suc(suc zero)
      const rn = cue.run;
      const twoX = term.at(80, NUMS[2][0], 1, 18), runX = k => term.at(500, RUN, k, 22, 'middle');
      A.fly(tl, fx, 'Two', twoX, NY(2), runX(1), 385, rn, { s: 22, c: '#ebe7e0', lift: 30, d: 0.6 });
      tl.from(gl('#run', k => k <= 2), { opacity: 0, duration: 0.1 }, rn + 0.55);
      [[4, 6, 'nat,', 22.16], [8, 10, 'successor', 22.8], [12, 15, 'zero,', 24.08]].forEach(([a, b, w, fb]) =>
        tl.from(gl('#run', k => k >= a && k <= b), { opacity: 0, y: -12, duration: 0.3, ease: 'back.out(2)' }, at(w, rn, fb) - 0.05));
      sfx('flip', at('nat,', rn, 22.16), 0.3);
      const cp = at('computes', rn, 25.24);
      tl.from(gl('#run', k => k >= 18), { opacity: 0, duration: 0.01, stagger: 0.04 }, cp - 0.3);
      sfx('whoosh', cp - 0.3, 0.35);
      const tw = at('two.', cp, 25.84);
      glow(gl('#run', k => k >= 22 && k <= 24 || k >= 26 && k <= 28), tw, '#5fd99a');
      tl.to($$('#n2 .ar line'), { attr: { stroke: '#c9ffe0' }, duration: 0.2, yoyo: true, repeat: 1 }, tw);
      tl.to($$('#n2 .dt circle'), { scale: 1.6, transformOrigin: '50% 50%', duration: 0.2, yoyo: true, repeat: 1, stagger: 0.15 }, tw);
      A.fadeUp(tl, $('#runc'), tw - 0.1);

      // no numbers were added: the type is the data type
      const no = cue.none;
      A.fadeUp(tl, $('#none'), no);
      sfx('chime', no, 0.35);
      const dt = at('data', no, 30);
      glow(gl('#def', k => k <= 2), at('type', no + 1.5, 29.12), '#b39dff');
      tl.to($('#none text'), { attr: { fill: '#d9ccff' }, duration: 0.3, yoyo: true, repeat: 1 }, dt);
      A.bob(tl, $('#def'), 9, fitB(rn - 9.2), 2);
      A.pulse(tl, $('#runc'), tw + 0.8, fitP(no - tw - 0.8), { to: 0.6 });
    },
  };
})(window);
