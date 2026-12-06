/* F42 · Declaring Resources, and lock as a closure (S12.1, S12.2)
   The declaration types in and a lilac bar steps through alpha, beta, gamma; the two Ceiling pills pop and the
   Priorities fly into them; the alpha body with its lock lines lit as Critical Sections; "lock = a supervisor call"
   steps in one by one while a small Ceiling Bar rises and drops; then the nested lock turns into a red compile error. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM;
  const { t, box, pill, rs, ladder, g } = D;
  const DECL = ['resource state: u32 = 0;', 'resource other: u32 = 0;', 'signal tick;', 'task alpha (periodic, period = 10.ms(), …, priority = 7,', '            resources = [state, other], raises = [tick]);', 'task beta  (periodic, period = 20.ms(), …, priority = 5, resources = [state]);', 'task gamma (sporadic, signal = tick, mit = 5.ms(), …, priority = 3);'];
  const LH = 12.5 * 1.5, ly = i => 60 + 9 + i * LH - 1; // highlight-bar top for declaration line i
  const STEPS = ['check the declaration', '→ raise the bar', '→ run the closure', '→ lower the bar'];

  G.SCENES.F42 = {
    title: 'Declaring Resources, and lock as a closure',
    defaults: { duration: 39.04, cues: { ceil: 12.08, lock: 17.92, nest: 31.76 } },
    svg: () =>
      g(rs(30, 60, DECL, { s: 12.5 }), { id: 'decl' }) +
      g(`<rect x="36" y="${ly(3)}" width="620" height="${LH * 2}" rx="4" fill="${D.P.l}" fill-opacity=".18"/>`, { id: 'dhl' }) +
      g(g(pill(700, 64, 'state: Ceiling 7', 'ru', { s: 13 }), { id: 'p1' }) + g(pill(700, 102, 'other: Ceiling 7', 'ru', { s: 13 }), { id: 'p2' }), { id: 'pills' }) +
      g(rs(30, 250, ['pub fn alpha(mut cx: rsk_ctx::Alpha) {', '    Mutex::lock(&mut cx.state, |s| *s += 1);', '    let n = cx.other.lock(|o| { *o += 1; *o });', '    if n > 3 { let _ = cx.tick.raise(); }', '}'], { s: 13, hl: [1, 2], hc: 'ru' }), { id: 'body' }) +
      g(t(560, 290, 'lock = a supervisor call:', { s: 14, c: 'ru', w: 700 }), { id: 'svc' }) +
      STEPS.map((s, i) => g(t(560, 318 + i * 20, s, { s: 14, c: 'p' }), { cls: 'stp' })).join('') +
      g(ladder(830, 268, { h: 16, w: 76, ceil: 7, cl: 'Ceiling' }).replace(/font-size="13"/g, 'font-size="11"'), { id: 'lad' }) +
      g(g(box(30, 420, 940, 64, 'r', { fo: 0.1 }) + g(t(46, 446, 'cx.state.lock(|s| cx.state.lock(|t| …))', { s: 14, m: 1, c: 'r' }), { id: 'e1' }), { id: 'err' }) +
        g(t(46, 470, 'error[E0499]: a borrow error at compile time, not a deadlock at run time', { s: 13, c: 'r', w: 700 }), { id: 'e2' }), { id: 'errc' }) +
      '<g id="fx"></g>',
    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = n ? n.duration : 39.04;

      // opening: the declaration types in, resources and signal first, then the three tasks
      A.fadeIn(tl, $('#decl .rsbg'), 0.1, 0.4);
      sfx('type', 0.4, 0.3);
      const rows = $$('#decl .rl');
      A.lines(tl, rows.slice(0, 2), at('two', 0, 0.48) - 0.1, { per: 0.25 });
      A.lines(tl, rows[2], at('signal', 1, 1.84) - 0.1);
      A.lines(tl, rows.slice(3), at('three', 2, 2.72) - 0.1, { per: 0.2 });
      sfx('type', 2.7, 0.25);
      // a lilac bar steps through the tasks as they are named
      const bar = $('#dhl rect'), bgw = +$('#decl .rsbg').getAttribute('width');
      bar.setAttribute('width', bgw - 12);
      const tA = at('alpha', 3.5, 4.08), tB = at('beta', tA, 7.6), tG = at('gamma', tB, 9.68);
      tl.from(bar, { opacity: 0, scaleX: 0, svgOrigin: '36 0', duration: 0.4, ease: 'power2.out' }, tA - 0.1);
      tl.to(bar, { attr: { y: ly(5), height: LH }, duration: 0.35, ease: 'power2.inOut' }, tB - 0.1);
      tl.to(bar, { attr: { y: ly(6) }, duration: 0.35, ease: 'power2.inOut' }, tG - 0.1);
      tl.to(bar, { opacity: 0, duration: 0.4 }, cue.ceil - 0.3);

      // ceil: the two Ceiling pills pop; the Priorities of the Tasks that use each Resource fly in
      A.pop(tl, $('#p1'), cue.ceil, { from: 0.5 });
      A.pop(tl, $('#p2'), cue.ceil + 0.3, { from: 0.5 });
      sfx('pop', cue.ceil, 0.35);
      const fx = $('#fx');
      const numAt = (row, ch, fx0, fy0) => {
        const sp = [...rows[row].querySelectorAll('tspan')].find(s => s.textContent === ch);
        try { const b = sp.getBBox(); if (b.width > 0) return [b.x + b.width / 2, b.y + b.height * 0.8]; } catch (e) { /* fall back */ }
        return [fx0, fy0];
      };
      const pin = (id, fy0) => {
        const tx = $(`#${id} text`);
        try { const b = tx.getBBox(); if (b.width > 0) return [b.x + b.width - 4, b.y + b.height * 0.8]; } catch (e) { /* fall back */ }
        return [834, fy0];
      };
      const a7 = numAt(3, '7', 455, 138), b5 = numAt(5, '5', 455, 175), s7 = pin('p1', 84), o7 = pin('p2', 122);
      const fl = at('tasks', cue.ceil + 1, 14.32);
      A.fly(tl, fx, '7', a7[0], a7[1], s7[0], s7[1], fl, { c: 'pa', s: 16, d: 0.8, lift: 75 });
      A.fly(tl, fx, '5', b5[0], b5[1], s7[0], s7[1], fl + 0.2, { c: 'pc', s: 16, d: 0.8, lift: 80 });
      A.fly(tl, fx, '7', a7[0], a7[1], o7[0], o7[1], fl + 0.6, { c: 'pa', s: 16, d: 0.8, lift: 45 });
      sfx('whoosh', fl, 0.2);
      const sev = at('seven', fl, 16.88);
      A.flash(tl, $('#p1'), sev - 0.1);
      A.flash(tl, $('#p2'), sev + 0.05);
      sfx('pop', sev, 0.3);
      A.bob(tl, $('#pills'), sev + 0.5, dur - sev - 0.8, 2);

      // lock: the alpha body; the lock lines light up as Critical Sections
      A.fadeIn(tl, $('#body .rsbg'), cue.lock, 0.35);
      A.lines(tl, $$('#body .rl'), cue.lock + 0.1, { per: 0.16 });
      sfx('type', cue.lock + 0.1, 0.25);
      const hls = $$('#body .rhl'), cl = at('closure', cue.lock, 19.6);
      tl.from(hls, { scaleX: 0, svgOrigin: '36 0', duration: 0.5, ease: 'power2.out', stagger: 0.15 }, cl);
      const cs = at('critical', cl, 21.44);
      tl.to(hls, { attr: { 'fill-opacity': 0.42 }, duration: 0.3, yoyo: true, repeat: 1, ease: 'sine.inOut' }, cs);
      A.fadeUp(tl, $('#svc'), at('kernel', cs, 23.84) - 0.1, { y: 8 });
      A.fadeIn(tl, $('#lad'), at('kernel', cs, 23.84) + 0.2, 0.5);
      // the four steps, one per spoken verb; the bar rises on "raises" and drops on "lowers"
      const stp = $$('.stp');
      const tC = at('checks', cs, 25.2), tR = at('raises', tC, 27.68), tU = at('runs', tR, 28.96), tL = at('lowers', tU, 30.16);
      [tC, tR, tU, tL].forEach((tt, k) => A.slideIn(tl, stp[k], tt - 0.05, { x: -14, d: 0.4 }));
      $$('#lad .rung line').forEach(l => l.removeAttribute('opacity'));
      A.ceilUp(tl, $('#lad .ceil'), tR + 0.1, sfx);
      tl.to(hls, { attr: { 'fill-opacity': 0.42 }, duration: 0.3, yoyo: true, repeat: 3, ease: 'sine.inOut' }, tU);
      A.ceilDown(tl, $('#lad .ceil'), tL + 0.1, sfx);

      // nest: the nested lock, then the compile error with a blip
      tl.from($('#err'), { y: 24, opacity: 0, duration: 0.5, ease: 'power2.out' }, cue.nest);
      A.typeRow(tl, $('#err'), cue.nest + 0.3, { d: 1.2, steps: 30 });
      sfx('whoosh', cue.nest, 0.25);
      const er = at('error', cue.nest, 35.68);
      A.fadeUp(tl, $('#e2'), at('borrow', cue.nest, 35.28) - 0.1, { y: 8, d: 0.4 });
      A.shake(tl, $('#errc'), er, 4);
      sfx('blip', er, 0.45);
      A.pulse(tl, $('#err > rect'), er + 0.5, dur - er - 0.7, { to: 0.5 });
    },
  };
})(window);
