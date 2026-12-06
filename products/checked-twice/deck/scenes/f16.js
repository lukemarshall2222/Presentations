/* F16 · The map (S3)
   The map's outline sketches in, then its regions light up one by one as they are named, each pill on its word
   and its tool badges after; last, a sample Evidence Card flips in and its parts are named: the claim, how it
   is held, what it assumes. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.CT;
  const { t, box, pill, badges, ecard, g } = D;
  const H = n => 40 + Math.ceil(n / 2) * 32 + 30;
  // [id, x, y, w, colour, title, pills, badge keys]
  const R = [
    ['kl', 30, 54, 310, 'ru', 'Kernel logic', ['scheduler', 'time base', 'intake', 'Budgets', 'Health Monitor', 'boot validation'], 'VLK'],
    ['mm', 30, 228, 310, 'ru', 'Memory and MPU', ['views', 'buffer checks'], 'VKX'],
    ['ka', 30, 338, 310, 'ru', 'Kernel_Arch', ['entry cores', 'drivers', 'assembly stubs', 'checksums'], 'VLK'],
    ['ms', 360, 54, 300, 'pa', 'Messages and the API', ['Endpoints', 'protocols', 'Partition API', 'API rules'], 'VLXR'],
    ['dc', 360, 198, 300, 'l', 'Declaration to binary', ['Generator', 'tables', 'Config_Checker', 'Link_Checker', 'ELF reader'], 'VLXM'],
    ['tm', 680, 54, 290, 'a', 'Timing', ['Analyzer', 'deadline theorem'], 'VLH'],
    ['ap', 680, 166, 290, 'cr', 'Applications', ['the demo', 'PACEMAKER'], 'CH'],
  ];
  const region = ([id, x, y, w, c, title, pills, keys]) => {
    const h = H(pills.length);
    return g(box(x, y, w, h, c, { fo: 0.06 }) + t(x + 14, y + 26, title, { s: 15, w: 700, c }), { id: id + '_f' }) +
      pills.map((p, i) => g(pill(x + 14 + (i % 2) * ((w - 34) / 2 + 6), y + 40 + Math.floor(i / 2) * 32, p, c, { s: 12, h: 26, w: (w - 34) / 2 }), { id: `${id}_p${i}` })).join('') +
      g(badges(x + 14, y + h - 26, keys, { s: 10, h: 18 }), { id: id + '_b' });
  };
  G.SCENES.F16 = {
    title: 'The map',
    defaults: { duration: 47.44, cues: { arch: 12.72, msg: 19.92, gen: 24.48, an: 30.4, app: 33.28, card: 38 } },
    svg: () =>
      g(R.map(([, x, y, w, , , pills]) => `<rect x="${x}" y="${y}" width="${w}" height="${H(pills.length)}" rx="10" fill="none" stroke="#4d5361" stroke-width="1.5" stroke-dasharray="4 5"/>`).join('') +
        '<rect x="30" y="480" width="310" height="44" rx="10" fill="none" stroke="#4d5361" stroke-width="1.5" stroke-dasharray="4 5"/>', { id: 'ghost' }) +
      g(R.map(region).join('') +
        g(box(30, 480, 310, 44, 's', { fo: 0.06, dash: 1 }) + t(46, 508, 'hardware model', { s: 14, c: 's', w: 700 }), { id: 'hw_f' }) +
        g(badges(240, 493, 'VH', { s: 10, h: 18 }), { id: 'hw_b' }), { id: 'map' }) +
      g(t(680, 300, 'an Evidence Card', { s: 13, c: 'd' }), { id: 'ecap' }) +
      g(ecard(680, 312, 290, 'A Job\'s frame is 8-aligned\nand inside its stack.', 'V', { s: 14, as: 'Verus and Z3 are sound' }), { id: 'card' }) +
      g(t(960, 330, 'claim', { s: 11, c: 'd', a: 'end' }), { id: 'k1' }) +
      g(t(960, 376, 'how', { s: 11, c: 'd', a: 'end' }), { id: 'k2' }) +
      g(t(960, 401, 'assumes', { s: 11, c: 'd', a: 'end' }), { id: 'k3' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 47.44;

      // opening: the map's outline sketches in, faint
      tl.from($$('#ghost rect'), { opacity: 0, scale: 0.97, transformOrigin: '50% 50%', duration: 0.5, ease: 'power2.out', stagger: 0.15 }, 0.15);

      // each region: its frame lights as it is named, then its pills on their words, then its badges
      const lit = id => $(`#${id}_f rect`);
      let prev = null;
      const open = (id, at0, words, tB) => {
        A.pop(tl, $(`#${id}_f`), at0, { from: 0.92, d: 0.45, ease: 'power2.out' });
        tl.to(lit(id), { attr: { 'fill-opacity': 0.2 }, duration: 0.35 }, at0 + 0.1);
        if (prev) tl.to(lit(prev), { attr: { 'fill-opacity': 0.06 }, duration: 0.6 }, at0 + 0.1);
        prev = id;
        sfx('whoosh', at0, 0.2);
        words.forEach((w, i) => A.pop(tl, $(`#${id}_p${i}`), w - 0.12, { from: 0.5, d: 0.35 }));
        tl.from($$(`#${id}_b .bdg`), { y: 6, opacity: 0, duration: 0.3, ease: 'back.out(2)', stagger: 0.1 }, tB);
        sfx('pop', tB, 0.2);
      };
      const w = (word, after, fb) => at(word, after, fb);
      open('kl', w('kernel\'s', 2, 2.64) - 0.1, [w('scheduler,', 3, 4.24), w('time', 4.5, 5.2), w('intake', 5.5, 6.4), w('budgets', 7.5, 8.24), w('health', 8.5, 9.12), 9.7], 9.95);
      const tMem = w('Memory,', 10, 10.48) - 0.1;
      open('mm', tMem, [w('and', tMem, 11.2), w('protection.', tMem, 11.52) + 0.1], 12.05);
      open('ka', cue.arch, [w('entry', cue.arch, 15.12), w('drivers', cue.arch, 16.12), w('assembly', cue.arch, 16.8), 17.25], 17.55);
      const tHw = w('model', cue.arch, 18.32) - 0.1;
      tl.from($('#hw_f'), { y: 14, opacity: 0, duration: 0.45, ease: 'power2.out' }, tHw);
      tl.from($$('#hw_b .bdg'), { y: 6, opacity: 0, duration: 0.3, ease: 'back.out(2)', stagger: 0.1 }, tHw + 0.45);
      open('ms', cue.msg, [w('channels', cue.msg, 20.4), w('protocols,', cue.msg, 21.04), w('A-P-I', cue.msg, 22.32), w('applications', cue.msg, 22.96)], 23.45);
      open('dc', cue.gen, [w('generator', cue.gen, 24.64), w('tables,', cue.gen, 27.04), w('checkers', cue.gen, 28.16), w('checkers', cue.gen, 28.16) + 0.3, w('re-read', cue.gen, 28.88)], 29.55);
      open('tm', cue.an, [w('analyzer', cue.an, 30.56), w('bounds', cue.an, 31.52)], 32.3);
      open('ap', cue.app, [w('demo,', cue.app, 35.04), w('pacemaker.', cue.app, 36.8) - 0.4], 37.2);
      tl.to(lit('ap'), { attr: { 'fill-opacity': 0.06 }, duration: 0.6 }, cue.card);

      // card: a sample Evidence Card flips in; its parts are named
      A.fadeIn(tl, $('#ecap'), cue.card, 0.4);
      tl.from($('#card'), { scaleX: 0, svgOrigin: '825 362', opacity: 0, duration: 0.6, ease: 'back.out(1.4)' }, cue.card + 0.2);
      sfx('flip', cue.card + 0.2, 0.45);
      const card = $('#card .ec'), txts = card.querySelectorAll(':scope > text');
      tl.set($('#card .bdg'), { opacity: 0 }, 0);
      tl.set(txts[1], { opacity: 0 }, 0);
      // "what is proved, by what": the card's badge; "what the rig adds": the rig badges on the map glow
      const tBy = w('what,', 40, 40.48);
      tl.fromTo($('#card .bdg'), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.4, ease: 'back.out(2)', immediateRender: false }, tBy - 0.15);
      sfx('pop', tBy - 0.15, 0.3);
      $$('#map .bdg[data-k="H"]').forEach((b, k) => A.flash(tl, b, w('rig', 41, 41.52) + k * 0.12, 1.25));
      $$('#map .bdg[data-k="V"]').forEach((b, k) => A.flash(tl, b, w('proved,', 39, 39.68) + k * 0.06, 1.2));
      // the claim, how it is held, what it assumes
      const tCl = w('claim,', 44, 44.32), tHow = w('how', tCl, 45.12), tAs = w('assumes.', tHow, 46.56);
      A.fadeIn(tl, $('#k1'), tCl - 0.1, 0.3);
      A.flash(tl, txts[0], tCl - 0.1, 1.04);
      A.fadeIn(tl, $('#k2'), tHow - 0.1, 0.3);
      A.glow(tl, $('#card .bdg'), tHow, { from: 0.4, d: 0.25, repeat: 2 });
      A.fadeIn(tl, $('#k3'), tAs - 0.25, 0.3);
      tl.from(card.querySelector('.trust'), { opacity: 0, y: '-=16', duration: 0.4, ease: 'bounce.out' }, tAs - 0.25);
      tl.fromTo(txts[1], { opacity: 0 }, { opacity: 1, duration: 0.35, immediateRender: false }, tAs - 0.1);
      sfx('pop', tAs - 0.25, 0.25);
      // idle while the narration explains the card
      A.bob(tl, $('#card'), cue.card + 1, Math.min(5.8, tCl - cue.card - 1.2), 2);
    },
  };
})(window);
