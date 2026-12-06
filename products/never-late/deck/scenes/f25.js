/* F25 · A contract about order (S7.2)
   The Conversation for Ping: lifelines drop, the rec box draws, Req and Rep fly across in order, then "or", Stop, end.
   The projection cards (a's view, b's view) slide in; then the checker's two green results. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM;
  const { t, box, arr, line, g, life, msg } = D;
  const ax = 160, bx = 420;

  G.SCENES.F25 = {
    title: 'A contract about order',
    defaults: { duration: 34.32, cues: { proj: 15.12, proof: 25.6 } },
    svg: () =>
      g(life(ax, 70, 360, 'a'), { id: 'la' }) + g(life(bx, 70, 360, 'b'), { id: 'lb' }) +
      g(`<rect x="${ax - 60}" y="116" width="${bx - ax + 120}" height="290" rx="8" fill="none" stroke="${D.P.l}" stroke-dasharray="5 4"/>`, { id: 'rec' }) +
      g(t(ax - 52, 134, 'rec L · choice at a', { s: 12, c: 'l', w: 700 }), { id: 'recl' }) +
      g(msg(ax, bx, 170, 'Req(u32)'), { id: 'req' }) + g(msg(bx, ax, 215, 'Rep(u32)'), { id: 'rep' }) +
      g(t(ax + 130, 250, 'continue L', { a: 'middle', s: 12, c: 'd' }), { id: 'cont' }) +
      g(line(ax - 50, 272, bx + 50, 272, 'l', { dash: 1 }), { id: 'orl' }) + g(t(ax - 52, 290, 'or', { s: 12, c: 'l' }), { id: 'or' }) +
      g(msg(ax, bx, 330, 'Stop()'), { id: 'stop' }) + g(t(ax + 130, 370, 'end', { a: 'middle', s: 12, c: 'd' }), { id: 'end' }) +
      g(arr(530, 250, 590, 250, 'l'), { id: 'parr' }) +
      g(box(600, 110, 360, 110, 'l', { fo: 0.06 }) + t(616, 138, "a's view", { s: 14, c: 'l', w: 700 }), { id: 'av' }) +
      g(t(616, 168, 'send Req, then receive Rep', { s: 15, m: 1 }), { id: 'av1' }) + g(t(616, 186.8, '— or send Stop, then end', { s: 15, m: 1 }), { id: 'av2' }) +
      g(box(600, 240, 360, 110, 'l', { fo: 0.06 }) + t(616, 268, "b's view", { s: 14, c: 'l', w: 700 }) +
        t(616, 298, 'receive Req, then send Rep\n— or receive Stop, then end', { s: 15, m: 1 }), { id: 'bv' }) +
      g(t(600, 392, '✓ deadlock-free', { s: 16, c: 'g', w: 700 }), { id: 'ok1' }) +
      g(t(600, 420, '✓ buffer: one message in flight each way', { s: 16, c: 'g', w: 700 }), { id: 'ok2' }),
    build(tl, { $, cue, at, sfx, n }) {
      const dur = n ? n.duration : 34.32;

      // opening: the lifelines drop, the rec box draws, then the messages fly across in spoken order
      [['#la', ax, 0.1], ['#lb', bx, 0.35]].forEach(([id, x, w]) => {
        A.pop(tl, $(id + ' rect'), w, { from: 0.5, d: 0.4 });
        tl.from($(id + ' > text'), { opacity: 0, duration: 0.3 }, w + 0.1);
        tl.from($(id + ' line'), { scaleY: 0, svgOrigin: `${x} 100`, duration: 0.8, ease: 'power2.out' }, w + 0.25);
      });
      sfx('whoosh', 0.1, 0.25);
      const sm = at('smallest', 3, 3.52);
      tl.from($('#rec rect'), { opacity: 0, scale: 0.94, transformOrigin: '50% 50%', duration: 0.6, ease: 'power2.out' }, sm - 0.2);
      A.fadeUp(tl, $('#recl'), at('repeatedly', sm, 5.84) - 0.2, { y: 6 });
      tl.to($('#rec rect'), { strokeDashoffset: -9 * 40, duration: dur - sm - 0.6, ease: 'none' }, sm + 0.4);
      const flyMsg = (id, w) => {
        A.arrow(tl, $(id + ' g'), w, 0.45);
        A.fadeUp(tl, $(id + ' > text'), w + 0.2, { y: 6, d: 0.4 });
        sfx('flip', w, 0.25);
      };
      flyMsg('#req', at('send', 7, 8.0));
      flyMsg('#rep', at('get', 8.5, 9.2));
      const ro = at('round', 9.5, 10.4);
      A.fadeUp(tl, $('#cont'), ro - 0.1, { y: 6 });
      A.flash(tl, $('#rec'), ro, 1.02);
      const or = at('or', ro, 11.44);
      tl.from($('#orl line'), { scaleX: 0, svgOrigin: `${ax - 50} 272`, duration: 0.5, ease: 'power2.out' }, or);
      A.fadeIn(tl, $('#or'), or, 0.3);
      flyMsg('#stop', at('send', or, 12.08));
      A.fadeUp(tl, $('#end'), at('ends', or, 14.08) - 0.1, { y: 6 });

      // proj: the lens arrow; a's view (each line on its words), then b's mirror image
      const p = cue.proj;
      A.arrow(tl, $('#parr g'), p, 0.4);
      const as = at('sees', p, 18.4);
      A.slideIn(tl, $('#av'), as - 0.4, { x: 40, d: 0.5 });
      A.flash(tl, $('#la rect'), as - 0.3, 1.2);
      A.fadeIn(tl, $('#av1'), at('send', as, 19.28), 0.4);
      A.fadeIn(tl, $('#av2'), at('or', as, 21.88), 0.4);
      sfx('whoosh', as - 0.4, 0.2);
      const bs = at('b', as, 23.6);
      A.slideIn(tl, $('#bv'), bs - 0.1, { x: 40, d: 0.5 });
      A.flash(tl, $('#lb rect'), bs, 1.2);
      sfx('whoosh', bs - 0.1, 0.2);

      // proof: the checker's two results
      const dl = at('deadlock', cue.proof, 27.52), bu = at('buffer', dl, 30.4);
      A.pop(tl, $('#ok1'), dl - 0.1, { from: 0.6 });
      sfx('ding', dl, 0.4);
      A.pop(tl, $('#ok2'), bu - 0.1, { from: 0.6 });
      sfx('ding', bu, 0.4);
      A.pulse(tl, [$('#req g'), $('#rep g')], at('one', bu, 32.32), 1.6, { to: 0.4 });
    },
  };
})(window);
