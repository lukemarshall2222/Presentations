/* F50 · Starting from a skeleton (S13.7)
   The generated skeleton types in, its todo!() lines lighting amber; the arrow draws to your copy,
   whose to-dos fill in one at a time (amber placeholders replaced by green filled lines); the notes
   about regeneration; then the more-roles caption, item by item. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.NL;
  const { t, rs, arr, g, P } = D;
  const SK = ['#[allow(unreachable_code, unused_variables, …)]', 'pub fn ping_a(cx: &mut rsk_ctx::Alpha) {', '  // S0: send Req or Stop to `b`.', '  State::S0(role) => {', '    if todo!("whether to send Req") {', '      match role.send_req(todo!("the Req payload: u32")) {', '  // S1: receive Rep from `b`.', '    Ok(RecvS1::Rep(m, s0)) => {', '      todo!("use the Rep payload `m`: u32");'];
  const CP = ['pub fn ping_a(cx: &mut rsk_ctx::Alpha) {', '  // S0: send Req to `b`.', '  State::S0(role) => match role.send_req(1) {', '  // S1: receive Rep from `b`.', '    Ok(RecvS1::Rep(m, s0)) => {', '      cx.state.lock(|v| *v = m);', '      State::S0(s0)'];
  const fs = 11.5, LH = fs * 1.5, CW = rs.size(CP, fs).w;
  const ly = i => 60 + 9 + fs + i * LH;
  // an amber to-do placeholder sitting on line i of the copy
  const todo = (i, s) => `<rect x="536" y="${60 + 8 + i * LH}" width="${CW - 12}" height="${LH}" rx="4" fill="${P.a}" fill-opacity=".14"/>` +
    `<text x="546" y="${ly(i)}" font-size="${fs}" class="mono" xml:space="preserve" fill="${P.a}">${D.e(s)}</text>`;
  const MORE = ['same machinery, more roles:  ', 'triangle (three parties)', '  ·  after = gating (call the gating role first)', '  ·  chain deadlines'];
  G.SCENES.F50 = {
    title: 'Starting from a skeleton',
    defaults: { duration: 37.6, cues: { fill: 15.84, copy: 21.52, more: 31.44 } },
    svg: () =>
      g(rs(30, 60, SK, { s: fs, title: 'gen/skeletons/ping_a.rs', hl: [4, 5, 8] }), { id: 'sk' }) +
      g(t(212, 52, '✓ compiles as it stands', { s: 12, c: 'g', w: 700 }), { id: 'ok' }) +
      g(arr(470, 160, 520, 160, 'l'), { id: 'arr', cls: 'arrow' }) +
      g(rs(530, 60, CP, { s: fs, title: 'your copy, filled in', hl: [2, 5], hc: 'g' }), { id: 'cp' }) +
      g(todo(2, '  State::S0(role) => todo!(…)'), { id: 'td2' }) + g(todo(5, '      todo!(…);'), { id: 'td5' }) +
      g(t(30, 330, 'no build reads gen/skeletons/ · gen rewrites it on every change', { s: 14, c: 'p' }), { id: 'n1' }) +
      g(t(30, 356, 'edit a copy: after a protocol change, the fresh skeleton shows what to cover', { s: 14, c: 'a' }), { id: 'n2' }) +
      `<g id="more"><text x="30" y="420" font-size="13" fill="${P.d}" font-weight="500" xml:space="preserve">` +
      MORE.map((s, i) => `<tspan class="mi" data-i="${i}" fill-opacity="1">${D.e(s)}</tspan>`).join('') + '</text></g>',
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 37.6;
      const sk = $$('#sk .rl'), cp = $$('#cp .rl');

      // opening: the generated skeleton types in
      const tGen = at('generator', 1.5, 2.8) - 0.2;
      A.fadeIn(tl, $$('#sk > text, #sk .rsbg'), tGen, 0.35);
      A.lines(tl, sk, tGen + 0.2, { per: 0.3 });
      sfx('type', tGen + 0.2, 0.3);
      // an arm for every state, every message, every way a step can fail
      A.flash(tl, [sk[3], sk[6]], at('arm', 5, 6.32), 1.05);
      A.flash(tl, sk[7], at('message,', 7, 8.08), 1.05);
      A.flash(tl, sk[5], at('fail,', 9, 10.08), 1.05);
      // a to-do wherever the decision is yours: the amber bars light
      const bars = $$('#sk .rhl');
      const tTodo = at('to-do', 10, 11.04);
      tl.from(bars, { scaleX: 0, svgOrigin: '36 0', duration: 0.4, stagger: 0.3, ease: 'power2.out' }, tTodo);
      sfx('pop', tTodo, 0.25);
      const tOk = at('compiles', 13, 13.92);
      A.pop(tl, $('#ok'), tOk, { from: 0.6, d: 0.4 });
      sfx('ding', tOk + 0.05, 0.3);

      // fill: the arrow draws to your copy; its to-dos fill in one at a time
      const f0 = cue.fill;
      A.arrow(tl, $('#arr'), f0, 0.35);
      A.fadeIn(tl, $$('#cp > text, #cp .rsbg'), f0 + 0.2, 0.35);
      const plain = cp.filter((_, i) => i !== 2 && i !== 5);
      A.lines(tl, plain, f0 + 0.3, { per: 0.12 });
      A.fadeIn(tl, $$('#td2, #td5'), f0 + 0.35, 0.3);
      sfx('whoosh', f0, 0.25);
      const fillOne = (td, row, skBars, w) => {
        A.fadeOut(tl, td, w, 0.25);
        tl.from(row.querySelector('text'), { opacity: 0, x: -6, duration: 0.3 }, w + 0.2);
        tl.from(row.querySelector('.rhl'), { scaleX: 0, svgOrigin: '536 0', duration: 0.4, ease: 'power2.out' }, w + 0.2);
        tl.to(skBars, { opacity: 0.3, duration: 0.3 }, w + 0.2);
        sfx('pop', w + 0.2, 0.25);
      };
      const tFill = at('fill', f0, 16.64);
      fillOne($('#td2'), cp[2], [bars[0], bars[1]], tFill);
      fillOne($('#td5'), cp[5], [bars[2]], tFill + 0.9);
      // … and the allow goes with the last
      tl.to(sk[0], { opacity: 0.35, duration: 0.4 }, tFill + 1.3);
      // every error arm stays as generated: the copy's arms glow
      A.flash(tl, [cp[2], cp[4]], at('error', f0, 19.28), 1.04);

      // copy: no build reads the skeleton; the fresh skeleton shows what to cover
      const c0 = cue.copy;
      A.fadeUp(tl, $('#n1'), c0, { y: 8 });
      A.fadeUp(tl, $('#n2'), at('So', c0, 25.92) - 0.1, { y: 8 });
      A.glow(tl, $('#sk .rsbg'), at('fresh', c0, 27.68), { from: 0.4, repeat: 2 });
      tl.fromTo($('#arr'), { x: 0 }, { x: 8, duration: 0.3, yoyo: true, repeat: 3, ease: 'sine.inOut', immediateRender: false }, at('shows', c0, 28.48));
      A.flash(tl, [sk[2], sk[6], cp[1], cp[3]], at('states', c0, 29.2), 1.05);
      A.bob(tl, $('#cp'), c0 + 0.8, 2.9, 2);

      // more: the caption, item by item
      const m0 = cue.more, mi = $$('#more .mi');
      tl.from(mi[0], { attr: { 'fill-opacity': 0 }, duration: 0.4 }, m0);
      tl.from($('#more'), { y: 8, duration: 0.5, ease: 'power2.out' }, m0);
      [['three-party', 32.8], ['gating', 34.32], ['chain', 36.4]].forEach(([w, fb], k) => {
        tl.from(mi[k + 1], { attr: { 'fill-opacity': 0 }, duration: 0.35 }, at(w, m0, fb) - 0.15);
      });
      sfx('pop', m0, 0.2);
      A.pulse(tl, $$('#cp .rhl'), m0 + 0.6, dur - m0 - 0.8, { to: 0.5 });
      A.bob(tl, $('#n2'), c0 + 6, dur - c0 - 6.2, 1.5);
    },
  };
})(window);
