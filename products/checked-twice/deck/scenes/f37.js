/* F37 · The hardware model, tested against the chip (S8.3)
   Fifteen rule cards deal in and flash as their rules are named; the model's lemma pills; the differential-test
   note; then the cards flip green one by one, three get "parts not tested", HW-15 points to the footprint test,
   and the report row prints with its PASS stamp and the earlier-binary ribbon. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.CT;
  const { P, t, box, pill, g, note, rreport } = D;
  const R = ['priority encoding', 'execution priority', 'BASEPRI · _MAX', 'PRIMASK · privilege', 'NVIC arbitration', 'exception frame', 'exception return', 'Handler privilege', 'MPU match · overlap', 'eager FP stacking',
    'precise BusFaults', 'timer compare rule', 'cycle counter', 'tail-chain · late arrival', 'EasyDMA footprint'];
  const xy = i => [34 + (i % 5) * 188, 56 + Math.floor(i / 5) * 62];
  const card = (i, c, fo) => { const [x, y] = xy(i); return box(x, y, 180, 52, c, { fo, rx: 6 }) + t(x + 10, y + 20, 'HW-' + String(i + 1).padStart(2, '0'), { s: 12, m: 1, c, w: 700 }) + t(x + 10, y + 40, R[i], { s: 12.5, c: 'p' }); };
  const PART = [3, 8, 13];
  const LEM = ['NVIC takes exactly the admitted Task\'s vector', 'a Kernel exception is never masked by BASEPRI', 'a Job cannot set PRIMASK'];

  G.SCENES.F37 = {
    title: 'The hardware model, tested against the chip',
    defaults: { duration: 42.08, cues: { lem: 16.08, test: 19.52, res: 32.32 } },
    svg: () =>
      R.map((_, i) => g(card(i, 's', 0.06), { id: 'k' + i, cls: 'kc' })).join('') +
      R.map((_, i) => i === 14 ? '' : g(card(i, 'g', 0.12), { id: 'gk' + i, cls: 'gc' })).join('') +
      PART.map(i => { const [x, y] = xy(i); return g(pill(x + 56, y + 6, 'parts not tested', 'a', { s: 11, h: 18, w: 118 }), { id: 'pt' + i, cls: 'ptag' }); }).join('') +
      (([x, y]) => g(pill(x + 56, y + 6, '→ footprint test', 'a', { s: 11, h: 18, w: 118 }), { id: 'fp' }))(xy(14)) +
      LEM.map((s, i) => g(pill(34 + i * 314, 252, s, 've', { s: 12, w: 304 }), { id: 'lm' + i, cls: 'lem' })).join('') +
      g(note(34, 298, 932, 64, 'code in the Kernel\'s two boot phases and in Task probes performs each rule on the chip and records what happened;\nthe judge compares the record with what the model says', 's', { s: 13 }), { id: 'note' }) +
      g(rreport(34, 384, 932, 'hardware-model differential tests (part of --isolation)', 'PASS', ['g|14 rules matched · 0 mismatched · 3 with parts not tested'], { s: 14, date: '2026-11-29' }), { id: 'rep' }),

    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 42.08;
      const K = i => $('#k' + i);

      // fifteen rules about the chip: the cards deal in
      tl.from($$('.kc'), { y: -24, x: -12, rotation: -6, opacity: 0, transformOrigin: '50% 50%', duration: 0.4, stagger: 0.1, ease: 'power2.out' }, 0.15);
      sfx('flip', 0.15, 0.3); sfx('flip', 0.85, 0.25);
      // each rule flashes as it is named
      const lit = (idx, tt) => idx.forEach((i, k) => {
        A.flash(tl, K(i), tt + k * 0.12, 1.07);
        tl.to(K(i).querySelector('rect'), { attr: { 'fill-opacity': 0.3 }, duration: 0.25, yoyo: true, repeat: 1 }, tt + k * 0.12);
      });
      lit([0], at('priorities', 3, 3.6));
      lit([1, 2], at('mask', 5, 6.0) - 0.3);
      lit([4], at('controller', 7, 7.84) - 0.2);
      lit([5], at('pushes', 9, 10.32) - 0.3);
      lit([8], at('regions', 11, 11.84));
      lit([11], at('timer', 13, 13.36));
      lit([3, 6, 7, 9, 10, 12, 13, 14], at('so', 14.5, 14.88));

      // {lem}: lemmas of the model pop under the cards; they glow on "rely on"
      const lm = cue.lem;
      tl.from($$('.lem'), { y: 14, opacity: 0, scale: 0.9, transformOrigin: '50% 50%', duration: 0.45, stagger: 0.35, ease: 'back.out(2)' }, lm + 0.1);
      sfx('pop', lm + 0.1, 0.25); sfx('pop', lm + 0.8, 0.2);
      A.glow(tl, $$('.lem'), at('rely', lm, 18.48), { from: 0.5, repeat: 2 });

      // {test}: it can only be tested; the note; its lines with the words; the rules are performed one by one
      const ts = cue.test, tsp = $$('#note tspan');
      A.slideIn(tl, $('#note > rect'), ts, { x: -24, d: 0.5 });
      sfx('whoosh', ts, 0.2);
      tl.from(tsp[0], { opacity: 0, duration: 0.5 }, at('code', ts, 24.72) - 0.2);
      tl.from(tsp[1], { opacity: 0, duration: 0.5 }, at('judge', ts, 30.8) - 0.2);
      A.pulse(tl, $$('.lem'), ts + 0.6, 4.0, { to: 0.6 });
      const pf = at('performs', ts, 26.88);
      R.forEach((_, i) => tl.to(K(i).querySelector('rect'), { attr: { 'stroke-width': 3.5 }, duration: 0.12, yoyo: true, repeat: 1 }, pf + i * 0.11));
      sfx('patter', pf, 0.2);

      // {res}: the cards flip green one by one; the report slides up with its ribbon; its row prints
      const rs = cue.res;
      tl.from($$('.gc'), { scaleY: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.22, stagger: 0.08, ease: 'power2.out' }, rs);
      sfx('flip', rs, 0.3); sfx('flip', rs + 0.5, 0.25); sfx('ding', rs + 1.1, 0.3);
      A.fadeUp(tl, $$('#rep > rect, #rep > circle, #rep > text'), rs + 0.3, { y: 12, d: 0.5 });
      A.slideIn(tl, $('#rep .rib'), rs + 0.7, { x: 24, d: 0.45 });
      const row = $('#rep .pr text');
      tl.fromTo(row, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 42% 0 0)', duration: 1.0, ease: 'steps(20)', immediateRender: true }, rs + 0.6);
      sfx('type', rs + 0.6, 0.25);
      // "three have parts the rig doesn't exercise": the tags pop on HW-04, HW-09, HW-14; the row finishes
      const th = at('three', rs, 35.04);
      $$('.ptag').forEach((p, k) => A.pop(tl, p, th + 0.15 + k * 0.25, { from: 0.4, d: 0.35 }));
      sfx('pop', th + 0.15, 0.3);
      tl.to(row, { clipPath: 'inset(0 0% 0 0)', duration: 0.7, ease: 'steps(14)' }, th + 0.3);
      A.stamp(tl, $('#rep .stamp'), at('exercise', th, 36.64) + 0.3, sfx);
      // "the fifteenth, the DMA footprint": HW-15 points to the footprint test, and keeps glowing
      const ff = at('fifteenth', th, 37.92);
      A.flash(tl, K(14), ff, 1.08);
      tl.to(K(14).querySelector('rect'), { stroke: P.a, duration: 0.4 }, ff);
      A.pop(tl, $('#fp'), ff + 0.3, { from: 0.4, d: 0.4 });
      sfx('pop', ff + 0.3, 0.3);
      A.glow(tl, $('#fp'), at('measurement', ff, 40.48), { from: 0.45, repeat: 2, d: 0.3 });
      A.pulse(tl, $$('.gc'), ff + 0.4, Math.min(dur - ff - 0.6, 3.2), { to: 0.7 });
    },
  };
})(window);
