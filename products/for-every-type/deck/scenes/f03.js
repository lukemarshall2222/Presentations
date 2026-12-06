/* F03 · Types and judgements */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.FET, { t, term, brace, badge } = D;
  const J = 'x : α → β, y : α ⊢ x y : β', S = 28, a = i => O.at(500, J, i, S);
  const TURN = O.idx(J, '⊢'), YT = O.idx(J, 'y', 15), N = O.len(J);

  G.SCENES.F03 = {
    title: 'Types and judgements',
    defaults: { duration: 21.68, cues: { judge: 10.4, binder: 18.64 } },
    svg: () =>
      `<g id="gram">${term(500, 85, 'T = V | T → T', { s: 34, a: 'middle', type: true })}</g>` +
      `<g id="gcap">${t(500, 125, 'a type is a type variable, or an arrow between types', { a: 'middle', s: 15, c: 'd' })}</g>` +
      `<g id="ex">${badge(840, 78, 'σ → τ', { s: 18 })}</g>` +
      `<g id="excap">${t(840, 116, 'functions from σ to τ', { a: 'middle', s: 13, c: 'd' })}</g>` +
      `<rect id="band" x="${a(0) - 14}" y="198" width="${a(TURN) - a(0) - 8}" height="46" rx="8" fill="#232833"/>` +
      `<g id="judg">${term(500, 230, J, { s: S, a: 'middle' })}</g>` +
      `<g id="bc">${brace(a(0) - 8, a(TURN - 2) + 8, 262, 'context', 's')}</g>` +
      `<g id="bt">${brace(a(TURN + 2) - 8, a(YT) + 8, 262, 'term', 'i')}</g>` +
      `<g id="by">${brace(a(N - 1) - 12, a(N - 1) + 12, 262, 'type', 't')}</g>` +
      `<g id="jcap">${t(500, 340, '"in this context, this term has this type"', { a: 'middle', s: 16, c: 'd' })}</g>` +
      `<g id="lam">${term(500, 430, 'λx : σ. M', { s: 30, a: 'middle', wires: false })}</g>` +
      `<g id="lcap">${t(500, 470, 'every binder carries its type', { a: 'middle', s: 15, c: 'b' })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 21.68;
      const gl = (root, ids) => ids.map(i => $(`${root} .gl[data-i="${i}"]`)).filter(Boolean);
      const flash = (els, time, c) => tl.to(els, Object.assign({ scale: 1.45, transformOrigin: '50% 60%', duration: 0.22, yoyo: true, repeat: 1 }, c ? {} : {}), time);

      // the grammar types itself
      A.typeTerm(tl, $('#gram'), 0.2, { per: 0.06 });
      sfx('type', 0.2, 0.3);
      A.fadeUp(tl, $('#gcap'), at('type', 3, 3.6));
      flash(gl('#gram', [4]), at('variables', 3, 3.92));
      flash(gl('#gram', [10]), at('arrow', 4, 5.28));
      sfx('blip', at('arrow', 4, 5.28), 0.3);
      // sigma to tau: a function type, as an example
      A.pop(tl, $('#ex'), at('sigma', 6, 6.32) - 0.1);
      sfx('pop', at('sigma', 6, 6.32), 0.35);
      A.fadeUp(tl, $('#excap'), at('functions', 8, 8.36) - 0.1, { y: 8 });
      flash(gl('#ex', [0]), at('sigma', 8.5, 8.88));
      flash(gl('#ex', [4]), at('tau', 9, 9.44));

      // a judgement: the slate band (the context), then the judgement types itself
      const j = cue.judge;
      tl.from($('#band'), { scaleX: 0, svgOrigin: `${a(0) - 14} 221`, duration: 0.5, ease: 'power2.out' }, j);
      tl.from($$('#judg .gl'), { opacity: 0, duration: 0.01, stagger: 0.035 }, j + 0.1);
      A.wires(tl, $('#judg'), j + 1.0);
      sfx('type', j + 0.1, 0.3);
      const brc = (id, time) => {
        tl.from($(`${id} path`), { drawSVG: '50% 50%', duration: 0.45, ease: 'power2.out' }, time);
        A.fadeUp(tl, $(`${id} text`), time + 0.15, { y: 6, d: 0.4 });
        sfx('tick', time, 0.3);
      };
      brc('#bc', at('context', j, 12.32) - 0.1);
      brc('#bt', at('term', 13, 13.36) - 0.1);
      brc('#by', at('type', 14, 14.32) - 0.1);
      A.fadeUp(tl, $('#jcap'), at('type', 14, 14.32) + 0.5);
      // the context lists the types of the free variables
      tl.to($('#band'), { attr: { fill: '#2f3746' }, duration: 0.3, yoyo: true, repeat: 1 }, at('context', 15, 15.36));
      const fv = gl('#judg', [0, O.idx(J, 'y'), TURN + 2, YT]);
      tl.to(fv, { scale: 1.35, transformOrigin: '50% 60%', duration: 0.25, yoyo: true, repeat: 1, stagger: 0.08 }, at('free', 17, 17.2));
      sfx('blip', at('free', 17, 17.2), 0.3);

      // every λ carries the type of its variable
      const b = cue.binder;
      A.fadeUp(tl, $('#lam'), b, { y: 12, d: 0.5 });
      sfx('pop', b, 0.35);
      flash(gl('#lam', [0]), at('lambda', b, 19.2));
      A.fadeUp(tl, $('#lcap'), at('carries', b, 19.76) - 0.1, { y: 8 });
      tl.to(gl('#lam', [5]), { scale: 1.5, transformOrigin: '50% 60%', duration: 0.25, yoyo: true, repeat: 1 }, at('type', 20, 20.32));
      sfx('blip', at('type', 20, 20.32), 0.3);

      // gentle life
      A.bob(tl, $('#ex'), 10, 8.4, 2);
      A.pulse(tl, $('#band'), 15.9, 2.4, { to: 0.7 });
      A.bob(tl, $$('#gram, #gcap'), 18.6, 2.9, 2);
      tl.to({}, { duration: 0.01 }, dur);
    },
  };
})(window);
