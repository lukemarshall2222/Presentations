/* F34 · Your turn (pause and try, with ∀) */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.TFM, { t, term, flags, ring } = D;
  // the flags, one step hook each (11 … 16) so each flag and its pole can be animated on its own
  const FL = ['S : ∗', 'P : S → ∗', 'Q : S → ∗', 'f : Πx : S. P x → Q x', 'g : Πy : S. P y', 'z : S'];
  const GX = 90 + 6 * 22 + 12, GY = 370;                 // where flags() puts the goal line
  const RX = 900, RY = 140, RR = 28, RC = +(2 * Math.PI * RR).toFixed(1);
  const PARCH = D.col('m');
  // the statement, split in tspans so each part can light as it is read
  const stmt = () => `<text id="stmt" x="500" y="60" font-size="20" fill="${PARCH}" text-anchor="middle" font-weight="500" class="mono" xml:space="preserve">` +
    `<tspan id="p1" fill="${PARCH}">∀x∈S (P(x) ⇒ Q(x))</tspan><tspan> ⇒ (</tspan><tspan id="p2" fill="${PARCH}">∀y∈S P(y)</tspan>` +
    `<tspan> ⇒ </tspan><tspan id="p3" fill="${PARCH}">∀z∈S Q(z)</tspan><tspan>)</tspan></text>`;

  G.SCENES.F34 = {
    title: 'Your turn',
    defaults: { duration: 39.602, cues: { pause: 16.64, fg: 20.402, done: 29.442 } },
    svg: () =>
      `<g id="st">${stmt()}</g>` +
      `<g id="fl">${flags(90, 130, [...FL.map((f, i) => ({ flag: f, f: 11 + i })), { line: ' ' }], { s: 15, lh: 40, ind: 22 })}</g>` +
      `<g id="goal">${term(GX, GY, '? : Q z', { s: 15, wires: false, mark: { 0: 'a' } })}</g>` +
      `<g id="goalok" opacity="0">${term(GX, GY, 'f z (g z) : Q z', { s: 15, wires: false, mark: { 0: 'g', 1: 'g', 2: 'g', 3: 'g', 4: 'g', 5: 'g', 6: 'g', 7: 'g', 8: 'g' } })}</g>` +
      `<g id="ring">${ring(RX, RY, '', { l: 'pause' }).replace(/stroke-dasharray="[^"]*"/, `stroke-dasharray="${RC} ${RC}" stroke-dashoffset="0"`)}` +
        `<g id="pz"><rect x="${RX - 9}" y="${RY - 11}" width="7" height="22" rx="2" fill="${D.col('a')}"/><rect x="${RX + 2}" y="${RY - 11}" width="7" height="22" rx="2" fill="${D.col('a')}"/></g>` +
        ['3', '2', '1'].map((v, i) => `<g id="dg${i}" opacity="0">${t(RX, RY + 9, v, { a: 'middle', s: 26, c: 'a', w: 800 })}</g>`).join('') + '</g>' +
      `<g id="fz">${term(560, 250, 'f z : P z → Q z', { s: 20, wires: false })}</g>` +
      `<g id="gz">${term(560, 300, 'g z : P z', { s: 20, wires: false })}</g>` +
      `<g id="fgz">${term(560, 360, 'f z (g z) : Q z', { s: 20, wires: false })}</g>` +
      `<g id="ok">${O.yes(800, 362, 24)}</g>` +
      `<g id="pf">${term(500, 450, 'λf. λg. λz. f z (g z)', { s: 24, a: 'middle' })}</g>` +
      `<g id="cap">${t(500, 495, 'plug the assumptions together until the types line up', { a: 'middle', s: 14, c: 'd' })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 39.602;
      const flag = i => $$(`#fl .sf[data-f="${11 + i}"]`), fR = i => flag(i)[0].querySelector('rect'), pole = i => flag(i)[1].querySelector('line');
      const glow = (i, tm, c = '#ebe7e0') => tl.to(fR(i), { attr: { stroke: c, 'stroke-width': 2.6 }, duration: 0.2, yoyo: true, repeat: 1, repeatDelay: 0.5 }, tm);
      const lift = (i, tm) => tl.to(flag(i)[0], { y: -4, duration: 0.18, yoyo: true, repeat: 1, ease: 'power1.out' }, tm);
      const lightPart = (id, tm, hold = 1.6) => tl.to($(id), { attr: { fill: '#fff4d6' }, duration: 0.25, yoyo: true, repeat: 1, repeatDelay: hold }, tm);

      // the statement, then the flags rise briskly, nested, poles growing down
      A.fadeUp(tl, $('#st'), 0.05, { y: 10, d: 0.5 });
      sfx('whoosh', 0.05, 0.3);
      FL.forEach((_, i) => {
        tl.from(flag(i)[0], { y: 14, opacity: 0, duration: 0.3, ease: 'back.out(2)' }, 0.35 + i * 0.12);
        tl.from(pole(i), { drawSVG: 0, duration: 0.45, ease: 'power1.out' }, 0.4 + i * 0.12);
      });
      sfx('flip', 0.4, 0.3);
      A.pop(tl, $('#goal'), 1.15, { d: 0.4 });

      // each part of the statement lights as it is read, with its flag
      const s1 = at('If', 0, 1.2), s2 = at('and', s1, 4.08), s3 = at('then', s2, 6.48);
      lightPart('#p1', s1, 2.2); glow(3, s1 + 0.3, D.col('m'));
      lightPart('#p2', s2, 1.6); glow(4, s2 + 0.3, D.col('m'));
      lightPart('#p3', s3, 1.5); glow(5, s3 + 0.3, D.col('m'));
      // "Abstraction has already raised the flags: f, g, and z"
      const fw = at('f,', 8, 11.84), gw = at('g,', fw, 12.4), zw = at('z.', gw, 13.04);
      [[3, fw], [4, gw], [5, zw]].forEach(([i, tm]) => { lift(i, tm - 0.05); glow(i, tm - 0.05); sfx('tick', tm - 0.05, 0.3); });
      // "Find a term of type Q z": the amber goal swells, then keeps breathing while it waits
      const find = at('Find', zw, 14);
      tl.to($('#goal'), { scale: 1.25, svgOrigin: `${GX + 4.5} ${GY - 5}`, duration: 0.25, yoyo: true, repeat: 1, ease: 'power1.out' }, find + 0.2);
      A.pulse(tl, $('#goal'), find + 1, 29.2 - find - 1, { to: 0.45 });

      // the pause: the ring pops on "Pause", then counts 3, 2, 1 through the real silence
      const p = cue.pause, c0 = at('here.', p, 16.96) + 0.42, c1 = cue.fg - 0.05, step = (c1 - c0) / 3;
      const arc = $$('#ring circle')[1];
      A.pop(tl, $('#ring'), p, { d: 0.4 });
      sfx('pop', p, 0.4);
      tl.to($('#pz'), { opacity: 0, scale: 0.4, transformOrigin: '50% 50%', duration: 0.15 }, c0 - 0.15);
      tl.to(arc, { attr: { 'stroke-dashoffset': RC }, duration: c1 - c0, ease: 'none' }, c0);
      [0, 1, 2].forEach(k => {
        const tk = c0 + k * step;
        tl.fromTo($(`#dg${k}`), { opacity: 0, scale: 1.6, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: 0.2, ease: 'power2.out', immediateRender: false }, tk);
        tl.to($(`#dg${k}`), { opacity: 0, duration: 0.15 }, tk + step - 0.15);
        sfx('tick', tk, 0.45);
      });
      tl.to($('#ring'), { scale: 0.3, opacity: 0, transformOrigin: '50% 50%', duration: 0.3, ease: 'power2.in' }, c1);

      // "f applied to z …": f z : P z → Q z, with f and z lit on the shelf
      const f1 = cue.fg;
      glow(3, f1 - 0.1); glow(5, at('z', f1, 21.44) - 0.1);
      tl.from($('#fz'), { x: -30, opacity: 0, duration: 0.4, ease: 'power2.out' }, f1);
      A.typeTerm(tl, $('#fz'), f1, { per: 0.05 });
      sfx('flip', f1, 0.35);
      // "g applied to z is a proof of P z"
      const g1 = at('g', f1 + 3, 26);
      glow(4, g1 - 0.1); glow(5, at('z', g1, 27) - 0.1);
      tl.from($('#gz'), { x: -30, opacity: 0, duration: 0.4, ease: 'power2.out' }, g1);
      A.typeTerm(tl, $('#gz'), g1, { per: 0.05 });
      sfx('flip', g1, 0.35);

      // "Plug one into the other": f z (g z) : Q z, the two lines light as their parts are named, ✓, and the goal fills
      const d = cue.done;
      tl.from($('#fgz'), { y: 12, opacity: 0, duration: 0.4, ease: 'power2.out' }, d);
      A.typeTerm(tl, $('#fgz'), d, { per: 0.05 });
      sfx('patter', d, 0.3);
      const fz = at('f', d, 31.2), gz = at('g', fz, 32.08), zz = at('z.', gz, 32.32);
      const fl = (sel, tm) => tl.to($$(`${sel} .gl`), { opacity: 0.35, duration: 0.2, yoyo: true, repeat: 1 }, tm);
      fl('#fz', fz - 0.05); fl('#gz', gz - 0.05);
      tl.to($$('#fgz .gl').slice(0, 2), { y: -5, duration: 0.18, yoyo: true, repeat: 1 }, fz - 0.05);
      tl.to($$('#fgz .gl').slice(2, 7), { y: -5, duration: 0.18, yoyo: true, repeat: 1 }, gz - 0.05);
      A.pop(tl, $('#ok'), zz + 0.15, { d: 0.45 });
      sfx('ding', zz + 0.2, 0.45);
      // the amber ? on the shelf is replaced by the green term
      const fillT = zz + 0.55;
      tl.to($('#goal'), { opacity: 0, scale: 0.4, svgOrigin: `${GX + 4.5} ${GY - 5}`, duration: 0.2, ease: 'power2.in' }, fillT);
      tl.fromTo($('#goalok'), { opacity: 0, x: -12 }, { opacity: 1, x: 0, duration: 0.35, ease: 'power2.out', immediateRender: false }, fillT + 0.15);
      tl.to($('#goalok'), { scale: 1.08, svgOrigin: `${GX} ${GY - 5}`, duration: 0.2, yoyo: true, repeat: 1 }, fillT + 0.5);
      sfx('chime', fillT + 0.15, 0.4);

      // "Each assumption is a function": the proof object, its wires drawing
      const ea = at('Each', zz, 33.28);
      A.fadeUp(tl, $('#pf'), ea - 0.1, { y: 10, d: 0.45 });
      A.typeTerm(tl, $('#pf'), ea - 0.1, { per: 0.04 });
      A.wires(tl, $('#pf'), ea + 0.8, { stagger: 0.15 });
      sfx('pop', ea, 0.35);
      const you = at('You', ea, 35.44);
      A.fadeUp(tl, $('#cap'), you, { y: 6, d: 0.45 });

      // idle: the statement and the shelf drift; the finished proof breathes
      A.bob(tl, $('#st'), 1.0, 15.0, 2);
      A.bob(tl, $('#fl'), 20.8, 8.2, 2);
      A.pulse(tl, $('#ok'), zz + 1.0, 4.8, { to: 0.6 });
      A.bob(tl, $('#pf'), you + 0.6, dur - you - 0.7, 2.5);
      tl.to({}, { duration: 0.01 }, dur - 0.1);
    },
  };
})(window);
