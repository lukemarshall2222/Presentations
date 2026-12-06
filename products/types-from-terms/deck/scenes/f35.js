/* F35 · Where the idea came from */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, line } = D;
  const C = D.col('c');
  // [x, name, note]; labels alternate above (even) and below (odd) the line
  const STOPS = [[110, 'Curry', 'illative logic: first ideas'], [300, 'de Bruijn: Automath', 'from the late 1960s'], [500, 'Howard, 1968', 'published 1980: propositions as types'],
    [700, 'Martin-Löf, 1980', 'dependent pairs, inductive types'], [890, 'Edinburgh LF, 1987', 'and Twelf: λP as a framework']];
  const stop = ([x, h, l], i) => {
    const up = i % 2 === 0;
    return `<g id="s${i}"><circle class="halo" cx="${x}" cy="280" r="8" fill="none" stroke="${C}" stroke-width="2" opacity="0"/>` +
      `<g class="dot"><circle cx="${x}" cy="280" r="8" fill="${C}"/></g>` +
      `<g class="stem">${line(x, up ? 272 : 288, x, up ? 220 : 340, 'k', { sw: 1.5 })}</g>` +
      `<g class="hd">${t(x, up ? 190 : 365, h, { a: 'middle', s: 16, w: 700 })}</g>` +
      `<g class="lb">${t(x, up ? 210 : 385, l, { a: 'middle', s: 12, c: 'd' })}</g></g>`;
  };

  G.SCENES.F35 = {
    title: 'Where the idea came from',
    defaults: { duration: 36.24, cues: { howard: 13.6, later: 25.04 } },
    svg: () =>
      `<text id="hdr" x="500" y="70" font-size="17" fill="${C}" text-anchor="middle" font-weight="700">` +
        `<tspan id="h1" fill="${C}" fill-opacity="0">propositions as types: "Curry–Howard",</tspan><tspan id="h2" fill="${C}" fill-opacity="0"> or "Curry–Howard–de Bruijn"</tspan></text>` +
      `<g id="tl">${line(60, 280, 940, 280, 'd', { sw: 2 })}</g>` +
      STOPS.map(stop).join(''),

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 36.24;
      const S = i => $(`#s${i}`), part = (i, c) => S(i).querySelector(c);

      // the line draws left to right
      tl.from($('#tl line'), { drawSVG: 0, duration: 1.6, ease: 'power1.inOut' }, 0.15);
      sfx('whoosh', 0.15, 0.3);

      // a stop arrives: its dot pops on the line, the stem grows, the name drops in, then its note
      const arrive = (i, tm, noteT) => {
        const up = i % 2 === 0;
        A.pop(tl, part(i, '.dot'), tm, { d: 0.4 });
        tl.from(part(i, '.stem line'), { drawSVG: 0, duration: 0.3, ease: 'power1.out' }, tm + 0.1);
        tl.from(part(i, '.hd'), { y: up ? 10 : -10, opacity: 0, duration: 0.4, ease: 'power2.out' }, tm + 0.25);
        A.fadeIn(tl, part(i, '.lb'), noteT, 0.45);
        sfx('pop', tm, 0.4);
      };
      // the newest stop keeps a coral halo rippling until the next one arrives
      const halo = (i, from, to) => {
        const n = Math.max(0, Math.floor((to - from) / 1.4) - 1);
        tl.fromTo(part(i, '.halo'), { attr: { r: 8 }, opacity: 0.8 }, { attr: { r: 22 }, opacity: 0, duration: 1.4, ease: 'power1.out', repeat: n, immediateRender: false }, from);
      };
      const ping = (i, tm) => {
        tl.to(part(i, '.dot'), { scale: 1.7, transformOrigin: '50% 50%', duration: 0.2, yoyo: true, repeat: 1, ease: 'power1.out' }, tm);
        tl.to(part(i, '.hd text'), { attr: { fill: C }, duration: 0.25, yoyo: true, repeat: 1, repeatDelay: 0.6 }, tm);
      };

      // Curry: the first glimpses
      const cu = at('Haskell', 0, 2.24);
      arrive(0, cu, at('first', cu, 3.56) - 0.1);
      // de Bruijn's Automath: from the late sixties; the first to formalise mathematics
      const db = at('Nicolaas', cu, 5.84);
      arrive(1, db, at('late', db, 8.16) - 0.1);
      const fm = at('formalise', db, 10.88);
      tl.to(part(1, '.hd'), { y: 4, duration: 0.2, yoyo: true, repeat: 1, ease: 'power1.out' }, fm - 0.1);
      // Howard, 1968: propositions as types, published in 1980
      const hw = cue.howard;
      arrive(2, hw, at('propositions', hw, 15.04) - 0.1);
      const pub = at('published', hw, 18.56);
      tl.to(part(2, '.lb text'), { attr: { fill: '#ebe7e0' }, duration: 0.25, yoyo: true, repeat: 1, repeatDelay: 1 }, pub - 0.1);
      sfx('tick', pub, 0.3);

      // the header: "Curry–Howard" (Curry and Howard light), "or Curry–Howard–de Bruijn" (de Bruijn too)
      const ch = at('Curry–Howard,', pub, 21.76), ch2 = at('or', ch, 22.88), cdb = at('Curry–Howard–de', ch2, 23.28);
      tl.fromTo($('#h1'), { attr: { 'fill-opacity': 0 } }, { attr: { 'fill-opacity': 1 }, duration: 0.45, immediateRender: false }, ch - 0.15);
      tl.from($('#hdr'), { y: -10, duration: 0.5, ease: 'power2.out' }, ch - 0.15);
      sfx('chime', ch, 0.4);
      ping(0, ch); ping(2, ch + 0.2);
      tl.fromTo($('#h2'), { attr: { 'fill-opacity': 0 } }, { attr: { 'fill-opacity': 1 }, duration: 0.45, immediateRender: false }, ch2 - 0.1);
      ping(1, cdb + 0.3);
      sfx('tick', cdb + 0.3, 0.3);

      // Martin-Löf: a type theory on λP; Edinburgh LF: λP as a framework for logics
      const ml = cue.later;
      arrive(3, ml, at('dependent', ml, 28.72) - 0.1);
      const ed = at('Edinburgh', ml, 31.6);
      arrive(4, ed, at('uses', ed, 32.8) - 0.1);
      const fw = at('framework', ed, 34.44);
      tl.to(part(4, '.lb text'), { attr: { fill: '#ebe7e0' }, duration: 0.25, yoyo: true, repeat: 1, repeatDelay: 0.8 }, fw - 0.1);

      // idle: ripples on the newest stop; the header breathes once it is in
      halo(0, cu + 0.5, db);
      halo(1, db + 0.5, hw);
      halo(2, hw + 0.5, ml);
      halo(3, ml + 0.5, ed);
      halo(4, ed + 0.5, dur - 0.2);
      A.pulse(tl, $('#hdr'), ch2 + 1.2, ml - ch2 - 1.4, { to: 0.7 });
      tl.to({}, { duration: 0.01 }, dur - 0.1);
    },
  };
})(window);
