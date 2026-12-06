/* F33 · Buffers, EasyDMA, and Kernel RAM (S7.2)
   A sampler's EasyDMA request goes through dma_permitted: its own buffer ✓, part0's RAM ✗. The two cards
   (with four planted bugs caught); then Kernel RAM kept: a message flies into a Kernel mailbox and out unchanged. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.CT;
  const { P, t, box, pill, arr, g, check, cross, ecard, mailbox, mutant } = D;
  const MBX = 440, MBY = 456;

  G.SCENES.F33 = {
    title: 'Buffers, EasyDMA, and Kernel RAM',
    defaults: { duration: 33.44, cues: { cards: 11.44, ram: 24.16 } },
    svg: () =>
      g(box(40, 70, 150, 50, 'pb', { l: 'part2 · sampler', ls: 13, lm: 1 }), { id: 'smp' }) +
      g(arr(192, 95, 260, 95, 'd'), { id: 'req' }) +
      `<circle id="pkt" cx="196" cy="95" r="4" fill="${P.pb}"/>` +
      g(box(262, 66, 180, 58, 'ru', { l: 'dma_permitted', ls: 14, lm: 1 }), { id: 'chk' }) +
      g(arr(444, 84, 520, 70, 'g'), { id: 'aok' }) + g(pill(526, 56, 'own permitted buffer', 'pb', { s: 13 }), { id: 'pok' }) + g(check(730, 76, 'g', 22), { id: 'ok' }) +
      g(arr(444, 106, 520, 120, 'r'), { id: 'abad' }) + g(pill(526, 106, 'part0\'s RAM', 'pa', { s: 13 }), { id: 'pbad' }) + g(cross(660, 126, 'r', 22), { id: 'bad' }) +
      g(ecard(40, 170, 440, 'An EasyDMA request is granted only\nfor the owner\'s permitted buffer.', 'VK', { s: 14 }), { id: 'c1' }) +
      g(ecard(520, 170, 440, 'The write service reaches only the caller\'s\nown peripheral: never a pointer, count or\nlist register.', 'VM', { s: 14 }), { id: 'c2' }) +
      g([0, 1, 2, 3].map(i => g(mutant(700 + i * 30, 248, { s: 0.6 }), { cls: 'bug' })).join(''), { id: 'bugs' }) +
      g(ecard(40, 310, 920, 'A Job that writes only what its view grants leaves Kernel RAM as it was,\nso a stored message is the one a later receive copies out.', 'VXL', { s: 14 }), { id: 'c3' }) +
      g(N.path('lemma_kernel_ram_kept_between_entries · storage_in_kernel_ram_ok (each binary) · Sched/StorageJoin.lean', 40, 420), { id: 'path' }) +
      // the Kernel mailbox beat
      g(pill(232, 470, 'a Job stores m', 'pa', { s: 13, w: 150 }), { id: 'snd' }) +
      g(mailbox(MBX, MBY, 3, 1, { l: 'Kernel mailbox', c: 'pa', lab: ['m'] }), { id: 'mbx' }) +
      g(pill(628, 470, 'a later receive copies out m', 'pa', { s: 13, w: 224 }), { id: 'rcv' }) + g(check(872, 491, 'g', 20), { id: 'rck' }) +
      '<g id="fx"></g>',

    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 33.44;

      // a Partition's peripheral with its own DMA; the request heads for the Kernel's check
      A.pop(tl, $('#smp'), 0.15, { from: 0.7, d: 0.5 });
      sfx('whoosh', 0.15, 0.3);
      const rq = at('d-m-a', 0.5, 1.36);
      A.arrow(tl, $('#req g'), rq);
      const ck = at('kernel', 4, 5.56);
      A.pop(tl, $('#chk'), ck - 0.1, { from: 0.6, d: 0.45 });
      sfx('pop', ck, 0.3);
      // packets keep arriving at the check while it is explained
      tl.fromTo($('#pkt'), { attr: { cx: 196 }, opacity: 0 }, { attr: { cx: 252 }, opacity: 1, duration: 0.7, ease: 'none', repeat: 8, repeatDelay: 0.4, immediateRender: true }, rq + 0.5);
      tl.to($('#pkt'), { opacity: 0, duration: 0.2 }, rq + 0.5 + 9 * 1.1);

      // own buffer: granted ✓ (ding); part0's RAM: refused ✗ (blip)
      const gr = at('request', 7, 7.96);
      A.arrow(tl, $('#aok g'), gr);
      A.slideIn(tl, $('#pok'), gr + 0.35, { x: -12, d: 0.4 });
      A.pass(tl, $('#ok'), at('owners', gr, 9.52), sfx);
      const rf = at('buffer', gr, 10.48);
      A.arrow(tl, $('#abad g'), rf - 0.4);
      A.slideIn(tl, $('#pbad'), rf - 0.05, { x: -12, d: 0.4 });
      A.fail(tl, $('#bad'), rf + 0.35, sfx);
      A.pulse(tl, $('#chk'), rf + 1.0, 1.6, { to: 0.6 });

      // {cards}: the buffer card (Verus, then Kani on "Kani"), then the write service card
      const c = cue.cards;
      A.fadeUp(tl, $('#c1 .ec > rect'), c, { y: 16, d: 0.5 });
      A.fadeIn(tl, $('#c1 .ec > text'), c + 0.15, 0.4);
      const b1 = $$('#c1 .bdg');
      A.pop(tl, b1[0], at('verus', c, 12.16), { d: 0.35 });
      A.pop(tl, b1[1], at('kani', c, 14.32), { d: 0.35 });
      sfx('whoosh', c, 0.25); sfx('pop', at('kani', c, 14.32), 0.25);
      const c2 = at('the', 15, 15.28);
      A.fadeUp(tl, $('#c2 .ec > rect'), c2, { y: 16, d: 0.5 });
      A.fadeIn(tl, $('#c2 .ec > text'), c2 + 0.15, 0.4);
      const b2 = $$('#c2 .bdg');
      A.pop(tl, b2[0], c2 + 0.6, { d: 0.35 });
      // "four planted bugs in it are caught": four bugs crawl in beside the mutants badge and are squashed
      const fb = at('four', c2, 21.68);
      A.pop(tl, b2[1], fb, { d: 0.35 });
      tl.from($$('#bugs .bug'), { x: 40, opacity: 0, duration: 0.45, stagger: 0.12, ease: 'power2.out' }, fb + 0.1);
      const cg = at('caught', fb, 23.32);
      tl.to($$('#bugs .bug'), { scaleY: 0.2, opacity: 0, transformOrigin: '50% 100%', duration: 0.25, stagger: 0.1 }, cg - 0.2);
      sfx('snip', cg - 0.2, 0.35); sfx('snip', cg + 0.1, 0.25);
      A.bob(tl, $('#c1'), c + 1.2, 8.4, 2);

      // {ram}: the Kernel-RAM card; its badges; the path
      const r = cue.ram;
      A.fadeUp(tl, $('#c3 .ec > rect'), r, { y: 16, d: 0.5 });
      A.fadeIn(tl, $('#c3 .ec > text'), r + 0.15, 0.4);
      tl.from($$('#c3 .bdg'), { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.35, stagger: 0.18, ease: 'back.out(2)' }, r + 0.5);
      sfx('whoosh', r, 0.25);
      A.fadeIn(tl, $('#path'), r + 0.9, 0.5);
      // the mailbox appears; "kernel RAM untouched": it glows
      const km = at('kernel', r, 27.04);
      A.fadeUp(tl, $('#mbx'), km - 0.4, { y: 8 });
      A.glow(tl, $('#mbx'), at('untouched', km, 27.76), { from: 0.5, repeat: 2 });
      // a message flies in on "stored", sits in its slot, and flies out unchanged on "copies out"
      A.slideIn(tl, $('#snd'), at('message', r, 29.12) - 0.4, { x: -16, d: 0.4 });
      const st = at('stored', r, 29.6);
      A.fly(tl, $('#fx'), 'm', 382, 490, MBX + 29, 490, st, { c: 'pa', s: 16, lift: 30, d: 0.55 });
      A.pop(tl, $('#mbx .mslot'), st + 0.5, { from: 0.4, d: 0.3 });
      sfx('pop', st + 0.5, 0.3);
      A.slideIn(tl, $('#rcv'), at('later', st, 31.84) - 0.2, { x: 16, d: 0.4 });
      const co = at('copies', st, 32.84);
      A.fly(tl, $('#fx'), 'm', MBX + 29, 490, 840, 490, co - 0.35, { c: 'pa', s: 16, lift: 30, d: 0.5 });
      A.pass(tl, $('#rck'), co + 0.15, sfx);
      A.pulse(tl, $('#c3 .ec > rect'), r + 1.2, Math.min(dur - r - 1.4, 4.8), { to: 0.6 });
    },
  };
})(window);
