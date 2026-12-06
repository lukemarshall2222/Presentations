/* F06 · A function that returns a type */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.TFT, { t, brace, term, machine } = D;
  const SELF = O.SELF, S = 30, a = i => O.at(260, SELF, i, S);
  const M = { src: SELF, ins: ['∗'], out: '∗', feed: ['β'], res: 'β → β' };
  const LS = 21, cw = LS * 0.6, gx = i => 60 + (i + 0.5) * cw;
  const LINES = [['(λα : ∗. α → α) β  →β  β → β', 290], ['(λα : ∗. α → α) γ  →β  γ → γ', 345], ['(λα : ∗. α → α)(γ → β)  →β  (γ → β) → (γ → β)', 400]];
  // glyph count of the left side (the redex) of each line; the right side starts two cells later
  const LEFT = LINES.map(([src]) => [...src.slice(0, src.indexOf('  →β'))].length);

  G.SCENES.F06 = {
    title: 'A function that returns a type',
    defaults: { duration: 30.24, cues: { beta: 12.8, gamma: 18.88, arrow: 21.76, level: 27.48 } },
    svg: () =>
      `<g id="self">${term(260, 110, SELF, { s: S, a: 'middle' })}</g>` +
      `<g id="br0">${brace(a(0) - 12, a(5) + 12, 140, 'takes a type α', 'f')}</g>` +
      `<g id="br1">${brace(a(8) - 12, a(12) + 12, 140, 'returns α → α', 't')}</g>` +
      `<g id="cap">${t(260, 214, 'not a type: a machine that makes types', { a: 'middle', s: 15, c: 'd' })}</g>` +
      `<g id="mach">${machine(720, 90, { ...M, only: 'base' })}</g>` +
      `<g id="feed">${machine(720, 90, { ...M, only: 'feed' })}</g>` +
      LINES.map(([src, y], i) => `<g id="l${i}">${O.ty(60, y, src, { s: LS })}</g>`).join('') +
      `<g id="lvl">${t(60, 470, 'β-reduction, one level up: the argument type flows into every α', { s: 16, c: 'f', w: 600 })}</g>` +
      '<g id="fx"></g>',

    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = (n && n.duration) || 30.24;
      const gl = (root, from, to) => $$(`${root} .gl`).filter(g => +g.dataset.i >= from && +g.dataset.i < to);

      // α → α, then the λα : ∗. grows on its front and its type wires run into both α's
      tl.from(gl('#self', 7, 13), { opacity: 0, y: 10, duration: 0.4, stagger: 0.06, ease: 'power2.out' }, 0.25);
      const abs = at('abstract', 1, 2.48);
      tl.from(gl('#self', 0, 7), { opacity: 0, x: -18, duration: 0.35, stagger: 0.06, ease: 'power2.out' }, abs - 0.1);
      sfx('whoosh', abs - 0.1, 0.3);
      A.wires(tl, $('#self'), abs + 0.6, { only: 'type', d: 0.7 });
      // the braces as the two halves are read, the caption on "isn't a type"
      A.fadeUp(tl, $('#br0'), at('lambda', abs, 4.96) - 0.1, { y: -6, d: 0.4 });
      A.fadeUp(tl, $('#br1'), at('alpha', 5.5, 6.16) - 0.1, { y: -6, d: 0.4 });
      const isnt = at("isn't", 6, 7.28);
      A.fadeUp(tl, $('#cap'), isnt - 0.1, { y: 8, d: 0.45 });
      tl.to($$('#self .gl'), { opacity: 0.45, duration: 0.3, yoyo: true, repeat: 1 }, at('nothing', isnt, 8.48));

      // the machine
      const mc = at('machine', isnt, 10.8);
      tl.from($('#mach'), { scale: 0.7, opacity: 0, transformOrigin: '50% 50%', duration: 0.55, ease: 'back.out(1.6)' }, mc - 0.3);
      A.wires(tl, $('#mach'), mc + 0.25, { only: 'type' });
      sfx('whoosh', mc - 0.3, 0.35);
      const star = $('#mach polygon');
      const kick = tt => tl.to(star, { attr: { 'fill-opacity': 0.85 }, duration: 0.15, yoyo: true, repeat: 1 }, tt);

      // β: the card drops in, the redex types, β flows into both α's, β → β rolls out
      const kids = [...$('#feed').children], card = kids.slice(0, 3), out = kids.slice(3);
      const B = cue.beta;
      tl.from(card, { y: -50, opacity: 0, duration: 0.45, ease: 'power2.in' }, B);
      sfx('flip', B + 0.4, 0.4);
      kick(B + 0.45);
      const typeSide = (i, from, to, tt, per = 0.035) => tl.from(gl(`#l${i}`, from, to), { opacity: 0, duration: 0.01, stagger: per }, tt);
      typeSide(0, 0, LEFT[0], B + 0.1);
      const flows = at('flows', B, 15.36), get0 = at('get', flows, 17.2);
      [9, 13].forEach((k, j) => A.fly(tl, $('#fx'), 'β', gx(16), 290, gx(k), 290, flows - 0.3 + j * 0.15, { s: LS, c: D.col('t'), lift: 34, d: 0.6 }));
      tl.from($$('#l0 .twire'), { drawSVG: 0, duration: 0.5, stagger: 0.1 }, flows - 0.3);
      tl.to(gl('#l0', 8, 14).filter(g => g.textContent === 'α'), { scale: 1.45, transformOrigin: '50% 50%', duration: 0.2, yoyo: true, repeat: 1 }, flows + 0.3);
      sfx('whoosh', flows - 0.3, 0.3);
      typeSide(0, LEFT[0], 99, get0 - 0.1);
      tl.from(out, { x: -36, opacity: 0, duration: 0.45, ease: 'power2.out' }, get0);
      sfx('pop', get0 + 0.1, 0.4);

      // γ, then γ → β: each line types, the argument flies up into the hopper, the result side follows
      const feed = (i, c, label, tArg, tGet) => {
        typeSide(i, 0, LEFT[i], c);
        A.wires(tl, $(`#l${i}`), c + 0.5, { only: 'type', d: 0.4 });
        const k = LEFT[i] - [...label].length - (i === 2 ? 2 : 0) + (i === 2 ? 1 : 0);
        A.fly(tl, $('#fx'), label, gx(k + ([...label].length - 1) / 2), LINES[i][1], 720, 72, tArg, { s: 16, c: D.col('t'), lift: 90, d: 0.7 });
        kick(tArg + 0.65);
        sfx('flip', tArg + 0.55, 0.35);
        typeSide(i, LEFT[i], 99, tGet - 0.1, 0.025);
        tl.to(out, { x: 8, duration: 0.18, yoyo: true, repeat: 1, ease: 'power2.out' }, tGet);
        sfx('pop', tGet, 0.3);
      };
      const Gm = cue.gamma;
      feed(1, Gm, 'γ', at('gamma,', Gm, 19.28), at('get', Gm, 20.16));
      const Ar = cue.arrow;
      feed(2, Ar, 'γ → β', at('gamma', Ar, 23.52) - 0.2, at('get', Ar, 25.04));
      // "arrow itself": the middle arrow of the result glows
      const itself = at('arrow', Ar + 3, 26.16);
      const mid = LEFT[2] + 2 + 4 + 8;
      tl.to(gl('#l2', mid, mid + 1), { scale: 1.6, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1 }, itself);

      // one level up: the caption, and every type wire pulses once more
      const Lv = cue.level;
      A.fadeUp(tl, $('#lvl'), Lv, { y: 8, d: 0.45 });
      tl.to($$('#l0 .twire, #l1 .twire, #l2 .twire, #self .twire'), { attr: { 'stroke-width': 3.2 }, duration: 0.3, yoyo: true, repeat: 1, stagger: 0.05 }, at('one', Lv, 29.36) - 0.2);
      sfx('shimmer', Lv, 0.35);

      // idle: the binder breathes, then the hopper star
      A.pulse(tl, $$('#self .twire'), abs + 1.6, mc - abs - 1.8, { to: 0.35 });
      A.pulse(tl, $$('#mach .twire'), mc + 1.0, B - mc - 1.0, { to: 0.35 });
      A.pulse(tl, $$('#feed > rect')[1] || out[2], get0 + 0.6, Ar + 1.6 - get0 - 0.6, { to: 0.55 });
      A.pulse(tl, [$('#br0'), $('#br1')], at('alpha', 5.5, 6.16) + 0.4, Math.max(1.6, mc - 0.4 - at('alpha', 5.5, 6.16) - 0.4), { to: 0.5 });
      A.pulse(tl, $('#lvl'), Lv + 0.6, dur - Lv - 0.7, { to: 0.65 });
    },
  };
})(window);
