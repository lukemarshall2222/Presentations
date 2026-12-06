/* F12 · Church-style: contexts and judgements */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.OWF, { t, term, shelf, brace } = D;
  const CHK = O.CHK, CTX = O.CHK_CTX.split(', ');
  const J = O.CHK_CTX + ' ⊢ ' + CHK + ' : γ → β', s = 17.5, cx = 500, n = [...J].length;
  const i1 = O.idx(J, '⊢'), i2 = [...J].lastIndexOf(':');
  const xs = i => O.at(cx, J, i, s);
  const gx = i => O.at(500, CHK, i, 32);           // glyph centres of the big term
  const iy = O.idx(CHK, 'y'), ix = O.idx(CHK, 'x');
  // the shelf rows (shelf(300, 140, 400, …, s 18)): tag right ends and mid heights
  const rh = 18 * 2.05, tagR = d => 310 + [...d].length * 18 * 0.6 + 22, tagM = k => 140 + 34 + k * rh + (rh - 7) / 2;

  G.SCENES.F12 = {
    title: 'Church-style: contexts and judgements',
    defaults: { duration: 23.2, cues: { context: 4.88, judgement: 10.72, read: 13.44 } },
    svg: () =>
      `<g id="chk">${term(500, 70, CHK, { s: 32, a: 'middle' })}</g>` +
      `<g id="bcap">${t(500, 108, 'bound variables: typed at their λ', { a: 'middle', s: 14, c: 'b' })}</g>` +
      `<g id="sh">${shelf(300, 140, 400, CTX, { title: 'context: types of the free variables', s: 18 })}</g>` +
      // wires from the free x and y down to their declarations on the shelf
      `<g id="cn"><path id="cnx" d="M${gx(ix)} 82 C${gx(ix) + 6} 168 560 ${tagM(0)} ${tagR(CTX[0]) + 6} ${tagM(0)}" fill="none" stroke="#9aa3b5" stroke-width="1.8"/>` +
        `<path id="cny" d="M${gx(iy)} 82 C${gx(iy) - 4} 205 600 ${tagM(1)} ${tagR(CTX[1]) + 6} ${tagM(1)}" fill="none" stroke="#9aa3b5" stroke-width="1.8"/></g>` +
      `<g id="jd">${term(cx, 340, J, { s, a: 'middle' })}</g>` +
      `<g id="bc">${brace(xs(0) - 6, xs(i1 - 2) + 6, 352, 'context', 's')}</g>` +
      `<g id="bt">${brace(xs(i1 + 2) - 6, xs(i2 - 2) + 6, 352, 'term', 'd')}</g>` +
      `<g id="by">${brace(xs(i2 + 2) - 6, xs(n - 1) + 6, 352, 'type', 't')}</g>` +
      `<g id="q">${t(500, 450, '"in this context, this term has this type"', { a: 'middle', s: 19, c: 'i', it: 1 })}</g>` +
      `<g id="fin">${t(500, 500, 'from here on: Church-style, types written down', { a: 'middle', s: 15, c: 'd' })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 23.2;
      const gl = i => $(`#chk .gl[data-i="${i}"]`);
      // the typed term writes itself; the bound wire draws, the free stubs dangle
      A.typeTerm(tl, $('#chk'), 0.2, { per: 0.035 });
      sfx('type', 0.2, 0.3);
      A.wires(tl, $('#chk'), 1.1);
      A.fadeUp(tl, $('#bcap'), at('bound', 0, 1.44));
      // the annotations at the λs pop: z : β, u : γ
      const ann = [4, 5, 6, 12, 13, 14].map(gl).filter(Boolean);
      tl.to(ann, { scale: 1.35, transformOrigin: '50% 60%', duration: 0.25, yoyo: true, repeat: 1, ease: 'sine.inOut' }, at('types', 0, 3.16));
      tl.to($$('#chk .gl[data-i="2"], #chk .gl[data-i="10"]'), { scale: 1.3, transformOrigin: '50% 60%', duration: 0.25, yoyo: true, repeat: 1 }, at('lambdas.', 0, 3.84));

      // step 1: the context shelf slides in; the free x and y reach down to their tags
      const c1 = cue.context;
      const panel = $$('#sh > rect')[0], title = $('#sh > text');
      tl.from(panel, { opacity: 0, y: 24, duration: 0.6, ease: 'power2.out' }, c1);
      A.fadeIn(tl, title, c1 + 0.3, 0.4);
      const tags = $$('#sh > rect').slice(1), tgs = $$('#sh > g');
      const fx = at('x', c1, 5.92), fy = at('y,', c1, 6.32);
      [[gl(ix), fx], [gl(iy), fy]].forEach(([g, tt]) => tl.to(g, { scale: 1.45, fill: '#ffffff', transformOrigin: '50% 60%', duration: 0.22, yoyo: true, repeat: 1 }, tt));
      tl.from([tags[0], tgs[0]], { opacity: 0, x: -16, duration: 0.4, ease: 'back.out(2)' }, fx);
      tl.from([tags[1], tgs[1]], { opacity: 0, x: -16, duration: 0.4, ease: 'back.out(2)' }, fy);
      sfx('pop', fx, 0.35);
      const ctxW = at('context:', c1, 7.84);
      // drawSVG overwrites the dash pattern, so restore it once the wire has drawn
      [['#cnx', ctxW - 0.6], ['#cny', ctxW - 0.35]].forEach(([id, tt]) => {
        A.draw(tl, $(id), tt, { d: 0.7 });
        tl.set($(id), { strokeDasharray: '5 4', strokeDashoffset: 0 }, tt + 0.72);
      });
      tl.to(tags, { attr: { stroke: '#9aa3b5' }, duration: 0.3 }, ctxW + 0.2);
      tl.to(tags, { attr: { 'stroke-width': 2.6 }, duration: 0.3, yoyo: true, repeat: 1 }, at('declarations.', c1, 9.28));

      // step 2: the whole judgement assembles; three braces name its parts
      const c2 = cue.judgement;
      A.typeTerm(tl, $('#jd'), c2 + 0.05, { per: 0.022 });
      sfx('type', c2 + 0.05, 0.3);
      A.wires(tl, $('#jd'), c2 + 1.3, { stagger: 0.06, d: 0.5 });
      const jw = at('judgement:', c2, 12.4);
      ['#bc', '#bt', '#by'].forEach((id, k) => {
        A.draw(tl, $(`${id} path`), jw + k * 0.22, { d: 0.4 });
        A.pop(tl, $(`${id} text`), jw + 0.25 + k * 0.22);
      });
      sfx('pop', jw + 0.3, 0.35);

      // step 3: read it aloud: each part lights as it is named
      const c3 = cue.read;
      A.type(tl, $('#q text'), c3, { cps: 17 });
      [['#bc', 'context,'], ['#bt', 'term'], ['#by', 'type.']].forEach(([id, w]) => {
        tl.to($(`${id} text`), { scale: 1.3, transformOrigin: '50% 50%', duration: 0.3, yoyo: true, repeat: 1, ease: 'sine.inOut' }, at(w, c3, c3 + 1));
        tl.to($(`${id} path`), { attr: { 'stroke-width': 3.4 }, duration: 0.3, yoyo: true, repeat: 1 }, at(w, c3, c3 + 1));
      });
      A.fadeUp(tl, $('#fin'), at('from', 20, 21.28) - 0.2);

      // keep things breathing
      A.pulse(tl, $$('#cn path'), 9.6, 7.2, { to: 0.45 });
      A.bob(tl, $('#chk'), 16.5, 5.6, 2);
      A.pulse(tl, $('#q'), 17.0, 5.6, { to: 0.7 });
    },
  };
})(window);
