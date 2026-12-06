/* F32 · What the MPU views guarantee (S7.1)
   The Memory Map builds; part0's view shades in and the forbidden zones get red walls as each is named;
   Kani's RASR word flickers through values and settles bit by bit into its fields; the card with its padlock. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.CT;
  const { P, t, line, g, memmap, check, badge, ecard, spark } = D;
  const rooms = [{ l: 'Kernel RAM', h: 50, c: 'ru' }, { l: 'part0 RAM', h: 62, c: 'pa', stack: 1 }, { l: 'part1 RAM', h: 50, c: 'pc', stack: 1 }, { l: 'part2 RAM', h: 50, c: 'pb', stack: 1 }, { gap: 18 }, { l: 'Kernel peripherals', h: 40, c: 'ru' }, { l: 'part0 window', h: 36, c: 'pa' }, { l: 'read-only window', h: 36, c: 's' }];
  const ys = memmap.ys(64, rooms);
  const hatch = i => `<rect class="hat" x="44" y="${ys[i] + rooms[i].h - 2}" width="192" height="8" fill="none" stroke="${P.r}" stroke-width="1.5" stroke-dasharray="3 3"/>`;
  const wall = (i, dash) => `<rect class="wall" x="43" y="${ys[i] + 3}" width="194" height="${rooms[i].h - 6}" rx="3" fill="${P.r}" fill-opacity="0.07" stroke="${P.r}" stroke-width="2.5"${dash ? ' stroke-dasharray="6 4"' : ''}/>`;
  const outline = (i, h) => `<rect x="34" y="${ys[i] - 4}" width="212" height="${h}" rx="6" fill="${P.pa}" fill-opacity="0.12" stroke="${P.pa}" stroke-width="3.5"/>`;
  const BIT = i => ((i * 7) % 3 === 0 ? 0.6 : 0.15);
  const FIELDS = [['XN', 470, 2], ['AP', 545, 3], ['TEX S C B', 620, 6], ['SRD', 740, 8], ['SIZE', 875, 5]];

  G.SCENES.F32 = {
    title: 'What the MPU views guarantee',
    defaults: { duration: 36.64, cues: { views: 6.16, kani: 24.48, card: 31.92 } },
    svg: () =>
      g(memmap(40, 64, rooms, { w: 200 }), { id: 'map' }) +
      g(outline(1, 70), { id: 'v0' }) + g(outline(6, 44), { id: 'v1' }) +
      g(t(256, ys[1] + 30, 'part0\'s view', { s: 13, c: 'pa', w: 700 }), { id: 'vlab' }) +
      // red walls: the other Partitions' RAM, the Kernel's RAM and peripherals, the read-only window
      g(wall(2), { id: 'w2' }) + g(wall(3), { id: 'w3' }) + g(wall(0), { id: 'w0' }) + g(wall(5), { id: 'w5' }) + g(wall(7), { id: 'w7' }) +
      g(t(256, ys[0] + 30, 'never in a view', { s: 13, c: 'ru' }), { id: 'never' }) +
      g(hatch(1) + hatch(2) + hatch(3), { id: 'hatch' }) +
      g(t(256, ys[2] + 46, '- - no write below a stack', { s: 12, c: 'r' }), { id: 'nowr' }) +
      g(spark(140, ys[1] + rooms[1].h + 2, 'r', 9), { id: 'ovf' }) +
      // Kani: the RASR word
      g(t(470, 84, 'RASR', { s: 15, m: 1, c: 'ka', w: 700 }) +
        Array.from({ length: 32 }, (_, i) => `<rect class="bit" x="${470 + i * 15}" y="94" width="13" height="26" rx="2" fill="${P.ka}" fill-opacity="${BIT(i)}" stroke="${P.ka}" stroke-width="1"/>`).join(''), { id: 'rasr' }) +
      g(FIELDS.map(([l, x, n]) => g(line(x, 128, x + n * 15 - 2, 128, 'ka', { sw: 2 }) + t(x, 146, l, { s: 11, c: 'ka' }), { cls: 'fld' })).join(''), { id: 'flds' }) +
      g(check(968, 116, 'g', 24), { id: 'kck' }) +
      g(t(470, 180, 'every bit of RBAR and RASR encodes the view', { s: 14, c: 'p' }), { id: 'ktxt' }) +
      g(badge(470, 194, 'K'), { id: 'kb' }) +
      g(ecard(400, 250, 570, 'Partition views share nothing writable; no view grants Kernel\nmemory or a Kernel peripheral; a read-only window is not\nwritable; nothing below a stack is writable, so an overflow faults.', 'VK', { s: 14, as: 'the MPU decides as the hardware model says (tested on the rig)' }), { id: 'card' }) +
      g(N.path('lemma_below_stack_faults · PartitionLayout::wf', 400, 410), { id: 'path' }),

    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 36.64;

      // the memory map builds room by room
      tl.from($$('#map .room'), { opacity: 0, x: -16, duration: 0.45, stagger: 0.28, ease: 'power2.out' }, 0.15);
      tl.from($$('#map > text'), { opacity: 0, duration: 0.3 }, 1.3);
      sfx('whoosh', 0.15, 0.3);
      // "each partition runs inside a view": part0's view shades in early, softly
      const vw = at('view', 2, 2.88);
      tl.from([$('#v0'), $('#v1')], { opacity: 0, duration: 0.5 }, vw);
      tl.from($$('#v0 rect, #v1 rect'), { drawSVG: 0, duration: 0.8, ease: 'power1.inOut' }, vw);
      A.fadeUp(tl, $('#vlab'), vw + 0.4, { y: 8 });
      A.pulse(tl, $$('#v0, #v1'), vw + 1.0, 3.2, { to: 0.55 });

      // {views}: Verus proves; the view flashes, then each forbidden zone gets its red wall as it is named
      const v = cue.views;
      A.flash(tl, $('#vlab'), v, 1.15);
      tl.to($$('#map .room[data-i="1"] rect, #map .room[data-i="6"] rect'), { attr: { 'fill-opacity': 0.3 }, duration: 0.5 }, v + 0.1);
      sfx('shimmer', v, 0.25);
      const wallAt = (id, tt) => {
        tl.from($(id), { opacity: 0, duration: 0.2 }, tt);
        tl.from($(id + ' rect'), { drawSVG: 0, duration: 0.5, ease: 'power1.inOut' }, tt);
        sfx('blip', tt, 0.22);
      };
      const ws = at('share', v, 9.84);
      wallAt('#w2', ws); wallAt('#w3', ws + 0.45);
      const wk = at('kernel', 11, 12.56);
      wallAt('#w0', wk);
      A.fadeUp(tl, $('#never'), wk + 0.2, { y: 6 });
      wallAt('#w5', at('peripheral', wk, 14.08));
      wallAt('#w7', at('read-only', 14, 15.44));
      // nothing below a stack is writable: the hatched bands draw under each stack
      const nb = at('below', 17, 18.48);
      tl.from($$('#hatch .hat'), { scaleX: 0, svgOrigin: '44 0', opacity: 0, duration: 0.4, stagger: 0.25 }, nb);
      A.fadeUp(tl, $('#nowr'), nb + 0.5, { y: 6 });
      // "so a stack overflow faults": a zap under part0's stack
      const of = at('faults', 20, 21.92);
      A.fail(tl, $('#ovf'), of - 0.2, null);
      sfx('zap', of - 0.2, 0.35);
      tl.to($('#ovf'), { opacity: 0, duration: 0.4 }, of + 1.2);
      A.pulse(tl, $$('#w0, #w2, #w3, #w5, #w7'), of + 1.6, 1.6, { to: 0.6 });

      // {kani}: the RASR word arrives and its bits flicker through symbolic values ...
      const k = cue.kani, bits = $$('#rasr .bit');
      A.fadeUp(tl, $('#rasr'), k, { y: 10, d: 0.45 });
      A.pop(tl, $('#kb'), k + 0.2, { from: 0.5, d: 0.4 });
      sfx('pop', k + 0.2, 0.3);
      const rnd = (i, j) => [0.15, 0.6][(i * 13 + j * 5 + (i >> 2)) % 2];
      bits.forEach((b, i) => { for (let j = 0; j < 4; j++) tl.set(b, { attr: { 'fill-opacity': rnd(i, j) } }, k + 0.35 + j * 0.25 + (i % 4) * 0.04); });
      sfx('patter', k + 0.5, 0.2);
      // ... then settle into place bit for bit, left to right
      const bb = at('bit', k, 25.8);
      bits.forEach((b, i) => {
        const tt = bb + i * 0.05;
        tl.fromTo(b, { scaleY: 0.1, transformOrigin: '50% 50%' }, { scaleY: 1, transformOrigin: '50% 50%', duration: 0.18, immediateRender: false }, tt);
        tl.set(b, { attr: { 'fill-opacity': BIT(i) } }, tt);
      });
      sfx('dice', bb, 0.25);
      // the fields underline as "the two hardware words" are named; the text; the check on "exactly that view"
      const fl = at('words', k, 27.76);
      $$('#flds .fld').forEach((f, i) => {
        tl.from(f.querySelector('line'), { drawSVG: 0, duration: 0.3 }, fl + i * 0.18);
        tl.from(f.querySelector('text'), { opacity: 0, y: -4, duration: 0.3 }, fl + i * 0.18 + 0.1);
      });
      A.fadeUp(tl, $('#ktxt'), fl - 0.4, { y: 6 });
      A.pass(tl, $('#kck'), at('exactly', k, 30.0), sfx);

      // {card}: the Evidence Card slides up, its badges pop, the padlock drops onto the assumption
      const c = cue.card;
      A.fadeUp(tl, $('#card .ec > rect'), c, { y: 20, d: 0.5 });
      A.fadeIn(tl, $$('#card .ec > text')[0], c + 0.2, 0.5);
      tl.from($$('#card .bdg'), { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.35, stagger: 0.15, ease: 'back.out(2)' }, c + 0.5);
      sfx('whoosh', c, 0.25);
      const as = at('assumed', c, 32.16);
      const lock = $('#card .trust'), asl = $$('#card .ec > text')[1];
      tl.from(lock, { y: -26, opacity: 0, duration: 0.4, ease: 'bounce.out' }, as + 0.1);
      tl.from(asl, { opacity: 0, x: -8, duration: 0.4 }, as + 0.3);
      sfx('pop', as + 0.4, 0.3);
      A.fadeIn(tl, $('#path'), c + 0.9, 0.5);
      A.glow(tl, lock, as + 0.8, { from: 0.4, repeat: 4, d: 0.35 });
      A.bob(tl, $('#kck'), at('exactly', k, 30.0) + 0.6, Math.min(dur - 30.8, 5.6), 2);
    },
  };
})(window);
