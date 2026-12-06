/* F27 · Every free variable is declared */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.OWF, { t, term, box, brace } = D;
  const J = O.CHK_CTX + ' ⊢ ' + O.CHK + ' : γ → β', S = 20, K = O.idx(J, '⊢');
  const xs = i => O.at(500, J, i, S), TOP = 250 - S * 0.8;
  // the free occurrences in the term (right of ⊢) that the context declares
  const FREE = [...J].map((c, i) => i).filter(i => i > K && /[xy]/.test(J[i]) && !/λ/.test(J[i - 1]));

  G.SCENES.F27 = {
    title: 'Every free variable is declared',
    defaults: { duration: 20, cues: { wires: 7.76, dom: 10.48, doubt: 12.48 } },
    svg: () =>
      `<g id="card">${box(140, 28, 720, 84, '#ee8fd8', { fo: 0.06 })}${t(500, 56, 'Free Variables Lemma', { a: 'middle', s: 15, c: '#ee8fd8', w: 800 })}` +
        `<g id="lem">${t(372, 92, 'if', { s: 18, c: 'd' })}${term(392, 92, 'Γ ⊢ L : σ', { s: 20, wires: false })}${t(505, 92, ', then', { s: 18, c: 'd' })}` +
        `${term(565, 92, 'FV(L) ⊆ dom(Γ)', { s: 20, wires: false, ink: 'i' })}</g></g>` +
      `<g id="j0">${term(500, 250, J, { s: S, a: 'middle', wires: false })}</g>` +
      `<g id="j1">${term(500, 250, J, { s: S, a: 'middle' })}</g>` +
      `<g id="stubs">${FREE.map(i => `<g class="st"><line x1="${xs(i)}" y1="${TOP}" x2="${xs(i)}" y2="${TOP - 13}" stroke="#8b919c" stroke-width="1.6" stroke-dasharray="3 3"/>` +
        `<circle cx="${xs(i)}" cy="${TOP - 16}" r="2.6" fill="none" stroke="#8b919c" stroke-width="1.4"/></g>`).join('')}</g>` +
      `<g id="cap">${t(500, 395, 'every dangling wire lands on a declaration', { a: 'middle', s: 16, c: 'i', w: 600 })}</g>` +
      `<g id="br">${brace(xs(0) - 6, xs(K - 2) + 6, 264, 'dom(Γ) = (x, y)', 's', { s: 15, m: 1 })}</g>` +
      `<g id="d1">${t(500, 460, 'free variables get their types from the context; bound ones, at their λ', { a: 'middle', s: 16 })}</g>` +
      `<g id="d2">${t(500, 492, 'so no variable\'s type is ever in doubt', { a: 'middle', s: 16, c: 'g', w: 700 })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 20;
      const wires = $$('#j1 .wire'), ctxW = wires.filter(w => +w.dataset.to < K), lamW = wires.filter(w => +w.dataset.to > K);
      const j1g = $('#j1 .glyphs');
      // the lemma, then the judgement types itself
      A.fadeUp(tl, $('#card'), 0.1);
      sfx('flip', 0.1, 0.3);
      A.typeTerm(tl, $('#j0'), at('derivable', 0, 2.2) - 0.3, { per: 0.02 });
      sfx('type', at('derivable', 0, 2.2) - 0.3, 0.3);
      // every free variable of the term: dangling stubs
      const fv = at('free', 0, 4.16);
      tl.from($$('#stubs .st'), { opacity: 0, y: 6, duration: 0.35, stagger: 0.12 }, fv);
      tl.to(FREE.map(i => $(`#j0 .gl[data-i="${i}"]`)), { attr: { fill: '#ffbf5e' }, duration: 0.3, yoyo: true, repeat: 1 }, fv);
      sfx('blip', fv, 0.35);
      // …is declared in the context: the context glows slate
      tl.to($$('#j0 .gl').filter(g => +g.dataset.i < K), { attr: { fill: '#9aa3b5' }, duration: 0.3, yoyo: true, repeat: 1, stagger: 0.01 }, at('context.', fv, 6.48) - 0.6);
      A.bob(tl, $('#card'), 1, 6, 2);

      // the wires arc back from each free occurrence to its declaration
      const wr = cue.wires;
      tl.from(j1g, { opacity: 0, duration: 0.5 }, wr);
      tl.to($$('#stubs .st'), { opacity: 0, duration: 0.3 }, wr + 0.2);
      tl.from(ctxW, { drawSVG: 0, duration: 0.9, stagger: 0.25, ease: 'power1.inOut' }, wr + 0.2);
      const ld = at('lands', wr, 9.04);
      ctxW.forEach((w, k) => {
        const g = $$(`#j0 .gl[data-i="${w.dataset.to}"], #j1 .gl[data-i="${w.dataset.to}"]`), x = xs(+w.dataset.to);
        tl.to(g, { scale: 1.6, svgOrigin: `${x} 244`, duration: 0.2, yoyo: true, repeat: 1 }, wr + 1.1 + k * 0.25);
      });
      sfx('whoosh', wr + 0.2, 0.3);
      sfx('blip', wr + 1.1, 0.35);
      A.fadeUp(tl, $('#cap'), ld);

      // dom(Γ): the declared variables
      const dm = cue.dom;
      A.draw(tl, $('#br path'), dm, { d: 0.5 });
      A.fadeIn(tl, $('#br text'), dm + 0.35);
      sfx('pop', dm + 0.35, 0.35);
      const dc = at('declared', dm, 10.8);
      tl.to(ctxW.map(w => $$(`#j0 .gl[data-i="${w.dataset.to}"], #j1 .gl[data-i="${w.dataset.to}"]`)).flat(), { y: -6, duration: 0.25, yoyo: true, repeat: 1, stagger: 0.15 }, dc);

      // free from the context, bound from their λ: no type is in doubt
      const db = cue.doubt;
      A.fadeUp(tl, $('#d1'), db);
      const bd = at('bound', db, 15.36);
      tl.from(lamW, { drawSVG: 0, duration: 0.6, ease: "power1.inOut" }, bd);
      tl.to(lamW, { attr: { 'stroke-width': 3.5 }, duration: 0.3, yoyo: true, repeat: 1 }, bd + 0.6);
      sfx('snip', bd, 0.35);
      A.fadeUp(tl, $('#d2'), at('so', bd, 17.28));
      sfx('ding', at('doubt.', bd, 19.44), 0.4);
      A.pulse(tl, $('#br text'), dm + 1.2, dur - dm - 1.4, { to: 0.6 });
      tl.to({}, { duration: 0.01 }, dur + 1.2);
    },
  };
})(window);
