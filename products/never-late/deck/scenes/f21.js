/* F21 · Budgets come from measurement; taming interrupts (S6.2, S6.3)
   The HIL rig writes a WCET record; the Analyzer's rule; the QEMU warning; then a chattering line plays on a
   Timeline: many pulses, a masked window after each accepted event, only a few Task Jobs; then mit_threshold. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM;
  const { t, box, arr, line, devboard, TL, g } = D;
  const T = TL({ x: 520, y: 150, w: 440, t0: 0, t1: 45, lanes: [['line', 'pc'], ['Task', 'pc']], lh: 56, tick: 15, lw: 60 });
  const TICKS = [2, 5, 7, 9, 12, 17, 18, 21, 26, 33, 36, 38, 41], ACC = [2, 17, 33], MIT = 15;

  // a Timeline clock: v (ms) follows piecewise-linear keys [[time, v], …]; every item's rect width tracks X(v)
  function clock(tl, keys, items) {
    const st = { v: keys[0][1] };
    const render = () => items.forEach(it => it.el.setAttribute('width', Math.max(0, Math.min(it.w, T.X(st.v) - it.x)).toFixed(1)));
    render();
    tl.fromTo(st, { v: keys[0][1] }, { v: keys[0][1], duration: 0.01, immediateRender: false, onUpdate: render }, 0);
    for (let k = 0; k + 1 < keys.length; k++) {
      const [t0, v0] = keys[k], [t1, v1] = keys[k + 1];
      if (v1 > v0) tl.fromTo(st, { v: v0 }, { v: v1, duration: t1 - t0, ease: 'none', immediateRender: false, onUpdate: render }, t0);
    }
    return v => {
      for (let k = 0; k + 1 < keys.length; k++) {
        const [t0, v0] = keys[k], [t1, v1] = keys[k + 1];
        if (v1 > v0 && v >= v0 && v <= v1) return t0 + (v - v0) / (v1 - v0) * (t1 - t0);
      }
      return keys[keys.length - 1][0];
    };
  }
  const items = els => els.map(r => ({ el: r, x: +r.getAttribute('x'), w: +r.getAttribute('width') }));

  G.SCENES.F21 = {
    title: 'Budgets come from measurement; taming interrupts',
    defaults: { duration: 40.64, cues: { ana: 8.48, qemu: 12.32, chat: 21.68, thr: 36.88 } },
    svg: () =>
      g(devboard(40, 90, 'nRF52840'), { id: 'b1' }) + g(devboard(180, 90, 'stimulus'), { id: 'b2' }) +
      g(box(330, 92, 110, 66, 's', { fo: 0.06, l: 'logic\nanalyzer', ls: 12 }), { id: 'la' }) +
      g(arr(240, 190, 240, 230, 's'), { id: 'arr' }) +
      g(box(110, 240, 260, 46, 'a', { l: 'WCET = longest run + margin', ls: 14 }), { id: 'wcet' }) +
      g(t(40, 320, 'Analyzer: Budget ≥ record, or reject', { s: 15, c: 'a', w: 700 }), { id: 'ana' }) +
      g(box(40, 350, 420, 70, 'r', { fo: 0.06 }) + t(56, 378, 'QEMU has no cycle counter', { s: 16, c: 'r', w: 700 }) +
        t(56, 402, 'Budgets aren\'t enforced; a long Job only misses its deadline', { s: 13, c: 'p' }), { id: 'qemu' }) +
      g(T.axis(), { id: 'axis' }) +
      g(ACC.map(v => `<rect class="mask" x="${T.X(v)}" y="${T.Y(0) + 10}" width="${D.n1(T.X(Math.min(v + MIT, 45)) - T.X(v) - (v + MIT < 45 ? 4 : 0))}" height="6" fill="${D.P.ru}" opacity=".7"/>`).join(''), { id: 'masks' }) +
      g(TICKS.map(v => `<g class="tick${ACC.includes(v) ? ' acc' : ''}" data-v="${v}">` + line(T.X(v), T.Y(0) + 18, T.X(v), T.Y(0) + 44, 'pc', { sw: 2 }) + '</g>').join(''), { id: 'ticks' }) +
      g(ACC.map(v => T.rel(1, v, 'ru')).join(''), { id: 'rels' }) +
      g(ACC.map(v => T.job(1, v + 0.3, v + 2.5)).join(''), { id: 'jobs' }) +
      g(t(740, 132, 'masked for one MIT after each accepted event', { a: 'middle', s: 12, c: 'ru', w: 700 }), { id: 'mlab' }) +
      g(t(520, 420, 'more than mit_threshold deferrals in a row\n= a fault of the Partition', { s: 14, c: 'p' }), { id: 'thr' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 40.64;

      // opening: the rig (board under test, stimulus board, logic analyzer); it records the longest run + margin
      A.pop(tl, $('#b1'), 0.2, { from: 0.7, d: 0.5 });
      A.pop(tl, $('#b2'), 0.4, { from: 0.7, d: 0.5 });
      sfx('pop', 0.2, 0.3);
      const tRig = at('rig', 2.5, 2.88);
      A.pop(tl, $('#la'), tRig, { from: 0.7, d: 0.5 });
      sfx('pop', tRig, 0.25);
      A.flash(tl, $('#b1'), at('board', 4.5, 4.88), 1.06);
      const tRec = at('records', 5.4, 5.6);
      A.arrow(tl, $('#arr g'), tRec);
      A.pop(tl, $('#wcet'), tRec + 0.4, { from: 0.7, d: 0.45 });
      sfx('type', tRec + 0.4, 0.25);
      A.flash(tl, $('#wcet'), at('margin', 7.3, 7.52), 1.05);
      A.pulse(tl, $$('#b1 rect:nth-of-type(2), #b2 rect:nth-of-type(2)'), 1.2, tRec - 1.4, { to: 0.4 });

      // ana: the Analyzer's rule
      A.fadeUp(tl, $('#ana'), cue.ana, { y: 8, d: 0.5 });
      A.shake(tl, $('#ana'), at('refuses', 9, 9.32), 3);

      // qemu: the warning card slides up with a blip
      tl.from($('#qemu'), { y: 30, opacity: 0, duration: 0.5, ease: 'power2.out' }, cue.qemu);
      sfx('blip', cue.qemu, 0.4);
      A.flash(tl, $('#qemu text'), at('cycle', 15.3, 15.52), 1.06);
      A.shake(tl, $('#qemu'), at('misses', 19.8, 20.0), 3);
      A.bob(tl, $$('#b1, #b2, #la'), 9.0, cue.chat - 9.4, 2);

      // chat: the line chatters; each accepted event releases the Task and starts a masked window of one MIT
      A.draw(tl, $$('#axis line'), cue.chat, { d: 0.5, stagger: 0.03 });
      A.fadeIn(tl, $$('#axis text'), cue.chat + 0.2, 0.4);
      sfx('whoosh', cue.chat, 0.25);
      const when = clock(tl, [[cue.chat + 0.9, 0], [at('window', 35, 35.92) - 0.6, 45]], items($$('#masks rect')).concat(items($$('#jobs .job rect'))));
      sfx('patter', when(5), 0.3);
      $$('#ticks .tick').forEach(tk => {
        const v = +tk.dataset.v, tt = when(v), x = T.X(v);
        tl.from(tk.querySelector('line'), { scaleY: 0, svgOrigin: `${x} ${T.Y(0) + 44}`, duration: 0.14, ease: 'power2.out' }, tt);
        if (!tk.classList.contains('acc')) tl.to(tk, { opacity: 0.35, duration: 0.3 }, tt + 0.25);
      });
      const rels = $$('#rels .rel');
      ACC.forEach((v, k) => A.rel(tl, rels[k], when(v), sfx, 0.3));
      // "timestamps each accepted event": the accepted pulses flash; "masks the line for one MIT": the label lands
      A.flash(tl, $$('#ticks .acc'), at('accepted', 29.8, 30.08), 1.35);
      A.fadeUp(tl, $('#mlab'), at('masks', 31, 31.36), { y: 8, d: 0.5 });
      tl.to($$('#masks rect'), { opacity: 0.3, duration: 0.25, yoyo: true, repeat: 3, ease: 'sine.inOut' }, at('m-i-t', 32.5, 32.8));
      A.flash(tl, $$('#jobs .job'), at('one', 34.8, 35.04), 1.15);

      // thr: too many deferrals in a row are a fault of the Partition
      A.fadeUp(tl, $('#thr'), cue.thr, { y: 8, d: 0.5 });
      sfx('pop', cue.thr, 0.25);
      A.shake(tl, $('#thr'), at('fault', 39.2, 39.36), 3);
      A.pulse(tl, $$('#ticks .tick:not(.acc)'), at('window', 35, 35.92) + 0.2, dur - 36.3, { to: 0.15 });
    },
  };
})(window);
