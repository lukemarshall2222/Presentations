/* F02 · The Ladder of Levels
   Five empty slots; the shelves stack bottom-up as they are named (Chip, Binary; Compiled code, Source;
   Specification), each with its example; then the red crack draws between Compiled code and Binary and
   its label names the compiler, the assembler and the linker as they are spoken. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM;
  const { P, t, box, g, ladder5 } = D;
  const x = 300, y = 80, w = 320, h = 66;
  const SH = [['Specification', 'i'], ['Source', 've'], ['Compiled code', 'ln'], ['Binary', 's'], ['Chip', 's']];
  const EX = [['what was meant', 'i'], ['plan_frame.rs, with its ghost code', 've'], ['MIR: the crate after the compiler\'s front end', 'ln'], ['the linked ELF: machine code', 's'], ['nRF52840 silicon', 's']];
  const shelf = i => g(box(x, y + i * h + 4, w, h - 8, SH[i][1], { fo: i === 4 ? 0.22 : 0.07, rx: 6, sw: 1.5 }) + t(x + 16, y + i * h + h / 2 + 6, SH[i][0], { s: 17, c: SH[i][1], w: 700 }), { id: 'sh' + i, cls: 'shf' });
  const ex = i => g(t(x + w + 24, y + i * h + h / 2 + 5, EX[i][0], { s: 13, c: EX[i][1] === 'i' ? 'd' : EX[i][1] }), { id: 'ex' + i });
  const slot = i => `<rect class="slot" data-i="${i}" x="${x}" y="${y + i * h + 4}" width="${w}" height="${h - 8}" rx="6" fill="none" stroke="${P.d}" stroke-width="1.2" stroke-dasharray="5 5" opacity=".45"/>`;

  G.SCENES.F02 = {
    title: 'The Ladder of Levels',
    defaults: { duration: 28.16, cues: { mid: 9.28, top: 13.32, crack: 17.2 } },
    svg: () =>
      g([0, 1, 2, 3, 4].map(slot).join(''), { id: 'slots' }) +
      g([4, 3, 2, 1, 0].map(shelf).join(''), { id: 'shelves' }) +
      g([0, 1, 2, 3, 4].map(ex).join(''), { id: 'exs' }) +
      g(ladder5.crack(x, y, w, h), { id: 'crack' }) +
      g(`<text x="${x - 18}" y="${y + 3 * h + 5}" font-size="13" fill="${P.r}" text-anchor="end" font-weight="700">` +
        '<tspan class="w">compiler</tspan><tspan class="w"> · assembler</tspan><tspan class="w"> · linker</tspan></text>', { id: 'clab' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 28.16;
      const slots = $$('#slots .slot');

      // five empty slots; they light bottom-up on "five levels"
      tl.from(slots, { opacity: 0, duration: 0.5, stagger: { each: 0.08, from: 'end' } }, 0.3);
      const t5 = at('five', 2, 4.08);
      tl.to(slots, { opacity: 0.9, duration: 0.2, yoyo: true, repeat: 1, stagger: { each: 0.12, from: 'end' } }, t5);
      sfx('tick', t5, 0.2);
      A.pulse(tl, $('#slots'), 1.0, t5 - 1.1, { to: 0.5 });

      // a shelf stacks into its slot; its example slides in beside it
      const put = (i, when, whenEx) => {
        tl.from($('#sh' + i), { y: 34, opacity: 0, duration: 0.6, ease: 'back.out(1.6)' }, when);
        tl.to(slots[i], { opacity: 0, duration: 0.3 }, when + 0.3);
        A.slideIn(tl, $('#ex' + i), whenEx, { x: 24, d: 0.5 });
        sfx('pop', when, 0.3);
      };
      const tc = at('chip', 4, 6.48), tb = at('binary', tc, 7.68);
      put(4, tc - 0.1, tc + 0.3);
      put(3, tb - 0.1, tb + 0.3);
      const tr = at('rust', cue.mid, 11.68);
      put(2, cue.mid, at('compiled', cue.mid, 10.24));
      put(1, tr - 0.1, at('source', tr, 12.08) + 0.2);
      put(0, cue.top, at('what', cue.top, 15.76));
      A.glow(tl, $('#sh0 text'), at('specification:', cue.top, 14.4), { from: 0.5, d: 0.25, repeat: 2 });

      // the crack: drawn left to right, the shelves above jolt; the label names each tool as it is spoken
      A.draw(tl, $('#crack path'), cue.crack, { d: 0.9, ease: 'power2.out' });
      sfx('zap', cue.crack, 0.35);
      tl.to(['#sh0', '#sh1', '#sh2', '#ex0', '#ex1', '#ex2'].map(s => $(s)), { y: -5, duration: 0.12, yoyo: true, repeat: 3, ease: 'power1.inOut' }, cue.crack + 0.3);
      const ws = $$('#clab .w');
      [at('compiler\'s', cue.crack, 19.84), at('assembler', cue.crack, 21.44), at('linker.', cue.crack, 22.32)].forEach((when, k) => {
        tl.fromTo(ws[k], { attr: { 'fill-opacity': 0 } }, { attr: { 'fill-opacity': 1 }, duration: 0.35 }, when);
        sfx('tick', when, 0.2);
      });

      // different tools read different levels: each shelf lights in turn; the crack keeps breathing
      const td = at('different', cue.crack + 4, 23.48);
      tl.to($$('#shelves .shf rect').reverse(), { attr: { 'fill-opacity': 0.32 }, duration: 0.3, yoyo: true, repeat: 1, stagger: 0.35 }, td);
      A.pulse(tl, $('#crack'), cue.crack + 1.2, dur - cue.crack - 1.1, { to: 0.4 });
    },
  };
})(window);
