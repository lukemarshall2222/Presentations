/* F41 · Where it came from */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, line, idcard } = D;
  const PTS = [['early 1900s', 'Russell: the ramified\ntheory of types', 130, 'Russell'], ['1940', 'Church: the simply\ntyped λ-calculus', 370, 'nineteen'],
    ['1940s', 'Turing: weak normalisation\n(written up by Gandy, 1980)', 610, 'Turing'], ['1967', 'Sanchis, Tait:\nstrong normalisation', 850, 'Sanchis']];
  const ID = { name: 'λ→', fam: 'simple types', fc: 't', rows: [['INTRODUCED', 'Alonzo Church, 1940'], ['ANCESTOR', 'Russell\'s theory of types'],
    ['KEY FACTS', 'unique types · types survive computation\nevery computation ends'], ['WEAKNESS', 'can\'t express most\ncomputable functions']] };

  G.SCENES.F41 = {
    title: 'Where it came from',
    defaults: { duration: 31.44, cues: { card: 23.76, read: 26.56 } },
    svg: () =>
      `<g id="tline">${line(60, 100, 940, 100, 'd')}</g>` +
      `<circle id="ring" cx="130" cy="100" r="13" fill="none" stroke="#b39dff" stroke-width="2" opacity=".8"/>` +
      PTS.map(([d, l, x], i) => `<g id="p${i}"><circle class="dot" cx="${x}" cy="100" r="6" fill="#b39dff"/>${t(x, 80, d, { a: 'middle', s: 16, c: 't', w: 800 })}</g>` +
        `<g id="pl${i}">${t(x, 130, l, { a: 'middle', s: 13 })}</g>`).join('') +
      `<g id="idc">${idcard(40, 200, 0.85, ID)}</g>` +
      `<g id="r0">${t(470, 280, 'further reading', { s: 16, c: 'd', w: 700 })}</g>` +
      `<g id="r1">${t(470, 318, 'Hindley (1997): simple types, for logic', { s: 17 })}</g><g id="r2">${t(470, 350, 'Pierce (2002): types, for programming', { s: 17 })}</g>`,

    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = n ? n.duration : 31.44;
      // the timeline draws; each point pops as it is named, and a ring travels to it
      A.draw(tl, $('#tline line'), 0.2, { d: 1.2 });
      sfx('whoosh', 0.2, 0.25);
      let prev = null;
      const when = [];
      PTS.forEach(([, , x, w], i) => {
        const tw = at(w, prev != null ? prev : 0, [2, 8.64, 16.8, 19.76][i]);
        when.push(tw);
        A.pop(tl, $(`#p${i}`), tw - 0.15);
        A.fadeUp(tl, $(`#pl${i}`), tw + 0.15);
        sfx('pop', tw - 0.1, 0.35);
        if (i === 0) tl.from($('#ring'), { opacity: 0, scale: 0, transformOrigin: '50% 50%', duration: 0.4 }, tw);
        else tl.to($('#ring'), { attr: { cx: x }, duration: 0.6, ease: 'power2.inOut' }, tw - 0.4);
        prev = tw;
      });
      // highlights while each story is told
      const ch = at('Church', when[1], 10.32);
      tl.to($('#pl1 text'), { attr: { fill: '#b39dff' }, duration: 0.35, yoyo: true, repeat: 1 }, ch);
      const sim = at('simply', ch, 14.16);
      tl.to($('#p1 .dot'), { attr: { r: 9 }, duration: 0.3, yoyo: true, repeat: 3 }, sim);
      tl.to($('#p0 .dot'), { attr: { r: 9 }, duration: 0.3, yoyo: true, repeat: 3 }, at('mathematics.', when[0], 7.12) - 0.3);
      tl.to($('#p3 .dot'), { attr: { r: 9 }, duration: 0.3, yoyo: true, repeat: 3 }, at('strong', when[3], 21.2));
      A.pulse(tl, $('#ring'), when[0] + 0.6, Math.max(0.8, when[1] - when[0] - 1.2), { to: 0.3 });
      A.pulse(tl, $('#ring'), ch + 0.8, Math.max(0.8, when[2] - ch - 1.6), { to: 0.3 });

      // the whole system on one card
      const c1 = cue.card;
      tl.to($('#ring'), { opacity: 0, duration: 0.4 }, c1 - 0.4);
      A.pop(tl, $('#idc'), c1, { from: 0.8, d: 0.6 });
      sfx('flip', c1, 0.35);
      const txt = $$('#idc text').slice(2);
      tl.from(txt, { opacity: 0, y: 6, duration: 0.3, stagger: 0.14 }, c1 + 0.5);
      tl.to($('#idc rect'), { attr: { 'stroke-width': 4 }, duration: 0.3, yoyo: true, repeat: 1 }, at('card.', c1, c1 + 1.76));

      // further reading
      const c2 = cue.read;
      A.fadeUp(tl, $('#r0'), c2);
      A.fadeUp(tl, $('#r1'), at('Hindley', c2, c2 + 1.1) - 0.2);
      A.fadeUp(tl, $('#r2'), at('Pierce', c2, c2 + 3.1) - 0.2);
      sfx('tick', at('Pierce', c2, c2 + 3.1) - 0.1, 0.3);

      // gentle idle motion
      A.bob(tl, $('#idc'), c1 + 2.6, Math.max(1.4, dur - c1 - 2.8), 2);
      tl.to({}, { duration: 0.01 }, dur + 1.0);
    },
  };
})(window);
