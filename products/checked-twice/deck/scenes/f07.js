/* F07 · A theorem about the compiled code
   The Lean theorem types in; on {if} a periwinkle highlight steps through its hypotheses while the plain-
   words reading builds under it, one gloss per hypothesis; on {then} it reaches the conclusion and "the only
   change" lands; on {total} the totality card types in, synced to the words. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.CT;
  const { P, t, box, arr, g, code } = D;
  const TH = ['theorem periodic_release_made',
    '    (h : logic.kernel.Kernel.periodic_release k cfg t i = ok k\')',
    '    (hkind : ∀ tc, cfg.tasks.index_usize (UScalar.cast .Usize t) = ok tc → tc.kind = logic.KIND_PERIODIC)',
    '    … (hrel : rel k.sched t.val = 0) (hsafe : k.safe_state = false) :',
    '    logic.sched.Sched.make_pending k.sched cfg t = ok k\'.sched'];
  const FS = 11.5, LH = FS * 1.5, SZ = D.rs.size(TH, FS);
  const GL = [['if the compiled release\nsucceeds…', 60], ['…for a periodic\nTask…', 300], ['…with nothing pending,\noutside the safe state…', 540]];

  G.SCENES.F07 = {
    title: 'A theorem about the compiled code',
    defaults: { duration: 24.4, cues: { if: 3.36, then: 10.24, total: 14 } },
    svg: () =>
      g(code(30, 70, TH, 'ln', { s: FS }) + `<rect id="hl" x="36" y="${70 + 8 + LH}" width="${SZ.w - 12}" height="${LH}" rx="4" fill="${P.ln}" fill-opacity=".2"/>`, { id: 'th' }) +
      g(GL.map(([s, x]) => `<g class="gl">${t(x, 220, s, { s: 14, c: 'p' })}</g>`).join(''), { id: 'gls' }) +
      g(arr(500, 262, 500, 292, 'ln'), { id: 'a1' }) +
      g(box(250, 296, 500, 48, 'ln', { l: '…the only change: the Task is now pending', ls: 15 }), { id: 'only' }) +
      g(box(150, 384, 700, 96, 'ln', { fo: 0.05 }), { id: 'tot' }) +
      g(t(172, 414, 'returns for every input', { s: 17, w: 700, c: 'ln' }), { id: 'tt' }) +
      g(t(172, 440, '= no overflow, no bad index, no panic — on the compiled code', { s: 14, c: 'p' }), { id: 'tl2' }) +
      g(N.path('Sched/CoreTotal.lean · Sched/TotalTime.lean', 172, 466), { id: 'tp' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 24.4;
      const rl = $$('#th .rl'), hl = $('#hl'), gl = $$('#gls .gl');

      // the theorem types in, line by line
      tl.from($('#th .rsbg'), { opacity: 0, y: 8, duration: 0.4, ease: 'power2.out' }, 0.15);
      [[0, 0.35, 0.5], [1, 0.85, 0.6], [2, 1.45, 0.9], [3, 2.35, 0.6], [4, 2.95, 0.5]].forEach(([i, w, d]) => A.typeRow(tl, rl[i], w, { d, steps: 24 }));
      sfx('type', 0.35, 0.25);

      // {if}: the highlight steps through the hypotheses as each gloss is read
      tl.from(hl, { opacity: 0, duration: 0.25 }, cue.if);
      A.fadeUp(tl, gl[0], cue.if, { y: 8 });
      const tpd = at('periodic', cue.if, 6.52) - 0.2;
      A.hlTo(tl, hl, tpd, LH);
      A.fadeUp(tl, gl[1], tpd, { y: 8 });
      const tnp = at('nothing', tpd, 7.52) - 0.2;
      A.hlTo(tl, hl, tnp, 2 * LH);
      A.fadeUp(tl, gl[2], tnp, { y: 8 });
      A.glow(tl, gl[2], at('safe', tnp, 9.2), { from: 0.5, d: 0.2, repeat: 1 });

      // {then}: the conclusion: the only change is that the Task is now pending
      A.hlTo(tl, hl, cue.then, 3 * LH);
      A.arrow(tl, $('#a1 g'), cue.then + 0.1, 0.3);
      A.pop(tl, $('#only'), cue.then + 0.35, { from: 0.7 });
      sfx('pop', cue.then + 0.35, 0.3);
      A.glow(tl, $('#only text'), at('pending.', cue.then, 12.96), { from: 0.5, d: 0.2, repeat: 1 });
      tl.to(hl, { opacity: 0, duration: 0.4 }, cue.total - 0.3);

      // {total}: totality is a theorem too; the card types in as it is said
      A.fadeUp(tl, $('#tot'), cue.total, { y: 12 });
      sfx('whoosh', cue.total, 0.25);
      const tr = at('this', cue.total, 14.64);
      tl.from($('#tt text'), { clipPath: 'inset(0 100% 0 0)', duration: at('input"', tr, 16.4) + 0.4 - tr, ease: 'steps(23)' }, tr);
      A.glow(tl, $('#tt'), at('theorem', tr, 17.28), { from: 0.5, d: 0.2, repeat: 1 });
      const tn = at('no', tr, 19.12) - 0.1, te = at('code.', tn, 23.76);
      tl.from($('#tl2 text'), { clipPath: 'inset(0 100% 0 0)', duration: te + 0.3 - tn, ease: 'steps(58)' }, tn);
      sfx('type', tn, 0.2);
      A.fadeIn(tl, $('#tp'), tn + 0.6, 0.5);
      A.pulse(tl, $('#tot rect'), at('theorem', tr, 17.28) + 0.5, dur - at('theorem', tr, 17.28) - 0.6, { to: 0.55 });
    },
  };
})(window);
