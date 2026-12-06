/* F59 · A ✓ that means something (S13)
   The "ensures true" card earns a hollow, dashed ✓ that turns slowly; on {mut} four mutant cards: each bug crawls in
   as its place is named (Rust source, Lean file, Generator, configuration) and is killed; on {count} the terminal
   prints killed lines and the counter rolls up to 915. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM;
  const { P, t, box, g, rs, cross, mutant, tty } = D;
  const CODE = ['fn plan_frame(…) -> Option<u32>', 've|    ensures true'];
  const CARDS = [['Rust source', 've', 'frame % 8 → % 4', 'rust'], ['a Lean file', 'ln', 'a premise dropped', 'lean'],
    ['the Generator', 'l', 'a Ceiling off by one', 'generator'], ['a configuration', 'l', 'a region overlap', 'configuration']];
  const FB = [11.92, 13.12, 14.24, 15.84];

  G.SCENES.F59 = {
    title: 'A ✓ that means something',
    defaults: { duration: 28.72, cues: { mut: 6.96, count: 20 } },
    svg: () =>
      g(rs(40, 70, CODE, { s: 15 }), { id: 'code' }) +
      g(rs(40, 70, CODE, { s: 15, only: 'hl', hl: [1], hc: 'a' }), { id: 'hl' }) +
      g(`<circle cx="420" cy="100" r="18" fill="none" stroke="${P.g}" stroke-width="2.5" stroke-dasharray="4 4"/>`, { id: 'ring' }) +
      g(`<text x="420" y="108" font-size="22" text-anchor="middle" font-weight="800" fill="none" stroke="${P.g}" stroke-width="1.3">✓</text>`, { id: 'hck' }) +
      g(t(450, 106, 'proves, and says nothing', { s: 15, c: 'd' }), { id: 'says' }) +
      CARDS.map(([w, c, d], i) => {
        const x = 40 + i * 232;
        return g(box(x, 170, 216, 120, c, { fo: 0.05 }) + t(x + 14, 196, w, { s: 14, w: 700, c }), { id: 'c' + i }) +
          g(t(x + 14, 222, d, { s: 13, m: 1, c: 'p' }), { id: 'd' + i }) +
          g(mutant(x + 190, 200), { id: 'b' + i }) +
          g(cross(x + 30, 268, 'r', 22), { id: 'x' + i }) +
          g(t(x + 50, 268, 'killed', { s: 14, c: 'r', w: 700 }), { id: 'k' + i });
      }).join('') +
      g(tty(40, 320, 600, 150, [[['$ ', 'g'], ['cargo xtask mutations', 'p']], [['killed  ', 'r'], ['plan-frame-align-4', 'p']],
        [['killed  ', 'r'], ['pm-step-p8-pvarp-extended-twice', 'p']], [['killed  ', 'r'], ['safe-state-serve-slot-…', 'p']], ['…']], { s: 13 }), { id: 'tty' }) +
      g(t(800, 410, '915', { a: 'middle', s: 64, w: 800, c: 'r' }), { id: 'num' }) +
      g(t(800, 444, 'mutants, each killed', { a: 'middle', s: 14, c: 'd' }), { id: 'numl' }),
    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = n ? n.duration : 28.72;

      // opening: the card with its empty contract; a hollow ✓ that turns slowly the whole time
      A.fadeUp(tl, $('#code'), 0.1, { y: 10 });
      A.pop(tl, $('#ring'), at('check', 0, 0.48), { from: 0.4, d: 0.5 });
      A.pop(tl, $('#hck'), at('check', 0, 0.48) + 0.1, { from: 0.3, d: 0.5 });
      sfx('ding', at('check', 0, 0.48) + 0.15, 0.3);
      tl.to($('#ring circle'), { rotation: 300, svgOrigin: '420 100', duration: dur - 0.8, ease: 'none' }, 0.6);
      A.fadeIn(tl, $('#says'), at('nothing', 0, 2.8) - 0.1, 0.5);
      const en = at('ensures', 0, 3.84);
      tl.from($('#hl rect'), { scaleX: 0, svgOrigin: '46 0', opacity: 0, duration: 0.45, ease: 'power2.out' }, en - 0.1);
      A.flash(tl, $('#hck'), at('proves', en, 5.76), 1.25);

      // mut: four cards; each bug crawls in as its place is named, and is killed
      tl.from([0, 1, 2, 3].map(i => $('#c' + i)), { y: 14, opacity: 0, duration: 0.5, ease: 'power2.out', stagger: 0.12 }, cue.mut);
      sfx('whoosh', cue.mut, 0.25);
      CARDS.forEach(([, , , word], i) => {
        const w = at(word, cue.mut, FB[i]) - 0.1, x = 40 + i * 232;
        tl.from($('#b' + i), { x: -70, y: 45, rotation: -40, svgOrigin: `${x + 190} 200`, opacity: 0, duration: 0.55, ease: 'power1.out' }, w);
        tl.to($('#b' + i), { y: -3, duration: 0.09, yoyo: true, repeat: 3, ease: 'sine.inOut' }, w + 0.55);
        A.typeRow(tl, $('#d' + i), w + 0.15, { d: 0.45, steps: 14 });
        if (!i) sfx('patter', w, 0.2);
        const k = w + 0.8;
        A.pop(tl, $('#x' + i), k, { d: 0.3, ease: 'back.out(3)' });
        tl.to($('#b' + i), { opacity: 0.35, scaleY: 0.7, svgOrigin: `${x + 190} 210`, duration: 0.25, ease: 'power2.in' }, k);
        A.shake(tl, $('#c' + i), k + 0.05, 3);
        A.fadeIn(tl, $('#k' + i), k + 0.15, 0.3);
        sfx('snip', k, 0.4);
      });
      A.pulse(tl, $('#says'), FB[3] + 1.5, cue.count - FB[3] - 1.7, { to: 0.5 });

      // count: the terminal prints; the counter rolls up to 915 on "fifteen"
      const c = cue.count;
      A.fadeIn(tl, $('#tty .ttybg'), c, 0.3);
      A.fadeIn(tl, $$('#tty circle'), c, 0.3);
      A.typeRow(tl, $('#tty .tr[data-i="0"]'), c + 0.15, { d: 0.5 });
      sfx('type', c + 0.15, 0.3);
      A.lines(tl, $$('#tty .tr:not([data-i="0"])'), c + 0.75, { per: 0.32 });
      const fif = at('fifteen', c, 20.84);
      A.fadeIn(tl, $('#num'), c + 0.05, 0.25);
      const st = { v: 0 }, num = $('#num text');
      tl.fromTo(st, { v: 0 }, { v: 915, duration: fif + 0.3 - c - 0.05, ease: 'power2.out', immediateRender: false,
        onUpdate: () => { num.textContent = String(Math.round(st.v)); } }, c + 0.05);
      sfx('dice', c + 0.1, 0.25);
      A.flash(tl, $('#num'), fif + 0.3, 1.12);
      A.fadeUp(tl, $('#numl'), fif + 0.4, { y: 8 });
      const ev = at('caught', fif, 22.8);
      sfx('ding', ev, 0.35);
      tl.to($$('#tty .tr text tspan[fill="' + P.r + '"]'), { opacity: 0.4, duration: 0.2, yoyo: true, repeat: 1 }, ev - 0.3);
      A.pulse(tl, $('#num'), ev + 0.5, dur - ev - 0.9, { to: 0.6 });

      // if a proof still passed with its bug in place: the hollow ✓ again
      A.flash(tl, $('#hck'), at('passed', ev, 24.64), 1.3);
      A.flash(tl, $('#ring'), at('empty', ev, 28.2) - 0.15, 1.15);
    },
  };
})(window);
