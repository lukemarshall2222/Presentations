/* F26 · Typestate (S7.3)
   Role a's three typestate cards. Methods appear as they are named; each method consumes its state and returns the next:
   a highlight runs S0 → S1 along send_req and back along Rep. A try_recv on S0 finds only a blank slot: it shakes,
   the compile error slides up. Then the more-roles footnote. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM;
  const { t, box, arr, pill, g, scard } = D;
  const L = D.P.l;
  // the Rep path S1 → S0 (cubic), for the moving highlight
  const REP = [[480, 276], [480, 330], [160, 330], [160, 290]];
  const bez = (P, u) => {
    const v = 1 - u, a = v * v * v, b = 3 * v * v * u, c = 3 * v * u * u, d = u * u * u;
    return [a * P[0][0] + b * P[1][0] + c * P[2][0] + d * P[3][0], a * P[0][1] + b * P[1][1] + c * P[2][1] + d * P[3][1]];
  };

  G.SCENES.F26 = {
    title: 'Typestate',
    defaults: { duration: 41.84, cues: { cons: 15.76, err: 24.96, more: 34.4 } },
    svg: () =>
      g(scard(60, 120, 'S0', ['send_req(u32)', 'send_stop()', null]), { id: 's0' }) +
      g(scard(400, 120, 'S1', ['try_recv()', null, null]), { id: 's1' }) +
      g(scard(740, 120, 'S2', ['finish()', null, null]), { id: 's2' }) +
      g(arr(252, 175, 398, 175, 'l'), { id: 'aq' }) + g(t(325, 165, 'send_req', { a: 'middle', s: 12, m: 1, c: 'l' }), { id: 'aql' }) +
      g(`<path d="M${REP.map(p => p.join(' ')).join(' ').replace(/^(\S+ \S+) /, '$1 C ')}" fill="none" stroke="${L}" stroke-width="2.5"/>` +
        `<polygon points="160,277 154,289 166,289" fill="${L}"/>`, { id: 'ar' }) +
      g(t(320, 340, 'Rep → back to S0', { a: 'middle', s: 12, m: 1, c: 'l' }), { id: 'arl' }) +
      g(`<path d="M200 118 C 240 50, 760 50, 800 118" fill="none" stroke="${L}" stroke-width="2" stroke-dasharray="5 4"/>` +
        `<polygon points="800,119 790.6,112.9 799.2,107.9" fill="${L}"/>` + t(500, 58, 'send_stop', { a: 'middle', s: 12, m: 1, c: 'l' }), { id: 'as' }) +
      g(pill(74, 232, 'try_recv()', 'r', { s: 12, h: 28, m: 1, w: 162, dash: 1, fo: 0.1 }), { id: 'ghost' }) +
      g(box(60, 360, 880, 64, 'r', { fo: 0.1 }) + t(80, 386, 'error[E0599]: no method named `try_recv` found for the S0 state type', { s: 14, m: 1, c: 'r', w: 700 }), { id: 'err' }) +
      g(t(80, 410, "the wrong message at the wrong time doesn't compile", { s: 13, c: 'p' }), { id: 'err2' }) +
      g(t(60, 462, 'same machinery, more roles:', { s: 13, c: 'd', w: 700 }), { id: 'mr' }) +
      g(t(60, 486, 'chain = an end-to-end deadline across Tasks', { s: 13, c: 'd' }), { id: 'ch' }) +
      g(t(440, 486, "after = gate one role on another's receive", { s: 13, c: 'd' }), { id: 'af' }) +
      `<circle id="dot" cx="252" cy="175" r="7" fill="${L}" opacity="0"/>`,
    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = n ? n.duration : 41.84;
      const meth = (id, i) => $(`#${id} .meth[data-i="${i}"]`);
      const cardOnly = id => [...$('#' + id).children].filter(e => !e.classList.contains('meth'));

      // opening: one Rust type per protocol state; S0's two methods, then S1's only one, as they are named
      tl.from(cardOnly('s0'), { y: 12, opacity: 0, duration: 0.6, ease: 'power2.out' }, 0.3);
      sfx('whoosh', 0.3, 0.25);
      const ty = at('type', 4, 4.72);
      tl.from(cardOnly('s1'), { y: 12, opacity: 0, duration: 0.6, ease: 'power2.out' }, ty - 0.3);
      tl.from(cardOnly('s2'), { y: 12, opacity: 0, duration: 0.6, ease: 'power2.out' }, ty + 0.1);
      A.pop(tl, meth('s2', 0), ty + 0.5, { from: 0.6, d: 0.4 });
      const sq = at('send', 10, 10.48), ss = at('send', sq + 0.5, 11.6), tr = at('try-receive', ss, 14.32);
      A.pop(tl, meth('s0', 0), sq, { from: 0.6, d: 0.4 });
      sfx('pop', sq, 0.25);
      A.pop(tl, meth('s0', 1), ss, { from: 0.6, d: 0.4 });
      sfx('pop', ss, 0.25);
      A.flash(tl, $('#s1'), at('one', ss, 13.28), 1.03);
      A.pop(tl, meth('s1', 0), tr, { from: 0.6, d: 0.4 });
      sfx('pop', tr, 0.25);
      A.pulse(tl, $$('.meth-empty'), 5.2, 9.8, { to: 0.35 });

      // cons: the method consumes its state (S0 dims) and returns the next one; the highlight runs S0 → S1, then back on Rep
      const c = cue.cons, co = at('consumes', c, 16.48), nx = at('next', co, 19.12);
      A.flash(tl, meth('s0', 0), co - 0.2, 1.08);
      tl.to($('#s0'), { opacity: 0.4, duration: 0.5 }, co + 0.2);
      A.fadeIn(tl, $('#as'), nx - 0.3, 0.6);
      A.flash(tl, $('#s1'), nx, 1.03);
      const sr = at('send', nx, 20.16), rp = at('reply', sr, 22.64);
      A.arrow(tl, $('#aq g'), sr, 0.45);
      A.fadeIn(tl, $('#aql'), sr, 0.3);
      const dot = $('#dot');
      tl.set(dot, { opacity: 1 }, sr);
      tl.fromTo(dot, { attr: { cx: 252 } }, { attr: { cx: 398 }, duration: 0.7, ease: 'power1.inOut', immediateRender: false }, sr);
      tl.set(dot, { opacity: 0 }, sr + 0.75);
      A.flash(tl, $('#s1'), sr + 0.7, 1.04);
      sfx('flip', sr + 0.7, 0.3);
      tl.from($('#ar path'), { drawSVG: 0, duration: 0.6, ease: 'power1.inOut' }, rp - 0.2);
      tl.from($('#ar polygon'), { opacity: 0, duration: 0.2 }, rp + 0.35);
      A.fadeIn(tl, $('#arl'), rp, 0.3);
      const st = { u: 0 };
      tl.set(dot, { opacity: 1 }, rp + 0.3);
      tl.fromTo(st, { u: 0 }, { u: 1, duration: 0.9, ease: 'power1.inOut', immediateRender: false, onUpdate: () => {
        const [x, y] = bez(REP, st.u);
        dot.setAttribute('cx', x.toFixed(1)); dot.setAttribute('cy', y.toFixed(1));
      } }, rp + 0.3);
      tl.set(dot, { opacity: 0 }, rp + 1.25);
      tl.to($('#s0'), { opacity: 1, duration: 0.4 }, rp + 1.1);
      sfx('flip', rp + 1.2, 0.3);

      // err: try_recv on S0 drops toward the blank slot, doesn't fit (shake), the compile error slides up
      const e = cue.err, cl = at('calling', e, 25.12), z = at('zero', cl, 26.88), ce = at('compile', z, 27.6);
      tl.from($('#ghost'), { x: 70, y: -50, opacity: 0, duration: 0.6, ease: 'power2.out' }, cl);
      A.shake(tl, [$('#ghost'), meth('s0', 0).parentNode.querySelector('.meth-empty')], z, 5);
      tl.to($('#ghost'), { y: 30, opacity: 0, duration: 0.45, ease: 'power2.in' }, ce);
      tl.from($('#err'), { y: 40, opacity: 0, duration: 0.5, ease: 'power3.out' }, ce);
      sfx('blip', ce, 0.45);
      const it = at("isn't", ce, 29.68);
      tl.to($('#s0 .meth-empty'), { stroke: D.P.r, duration: 0.25, yoyo: true, repeat: 3 }, it);
      A.fadeUp(tl, $('#err2'), at('task', it, 31.08), { y: 6 });
      A.pulse(tl, $('#err rect'), it + 1.2, cue.more - it - 1.4, { to: 0.5 });

      // more: the same machinery, more roles; chain and after, on their words
      const m = cue.more;
      A.fadeUp(tl, $('#mr'), m, { y: 6 });
      A.fadeUp(tl, $('#ch'), at('chain', m, 38.16) - 0.6, { y: 6 });
      A.fadeUp(tl, $('#af'), at('waiting', m, 40.08) - 0.4, { y: 6 });
      A.bob(tl, $$('#s0, #s1, #s2'), m + 0.4, dur - m - 0.6, 2);
    },
  };
})(window);
