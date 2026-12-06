/* F11 · Twice, on types */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.TFT, { t, term, shelf, machine } = D;
  const TS = 'T ≡ ' + O.TT, S = 28;
  const M = { ins: ['∗', '∗ → ∗'], out: '∗', w: 240 };
  // highlight boxes on T: the type input, the machine input, and the body that runs the machine twice
  const HL = [[4, 11, 'q'], [12, 23, 'q'], [24, 30, 'a']];
  const hl = ([a, b, c]) => { const x0 = O.at(500, TS, a, S, 'middle') - S * 0.3; return `<rect x="${x0 - 3}" y="${80 - S * 0.92}" width="${(b - a) * S * 0.6 + 6}" height="${S * 1.25}" rx="6" fill="${D.col(c)}" fill-opacity=".16" stroke="${D.col(c)}" stroke-width="1.5"/>`; };

  G.SCENES.F11 = {
    title: 'Twice, on types',
    defaults: { duration: 20.16, cues: { feed: 9.6, identity: 14 } },
    svg: () =>
      `<g id="hl">${HL.map(hl).join('')}</g>` +
      `<g id="tt">${term(500, 80, TS, { s: S, a: 'middle' })}</g>` +
      `<g id="kd">${O.ty(500, 140, 'T  :  ∗ → (∗ → ∗) → ∗', { s: 22, a: 'middle', w: 600 })}</g>` +
      `<g id="mb">${machine(330, 300, { ...M, only: 'base' })}</g>` +
      `<g id="fn">${machine(330, 300, { ...M, feed: ['nat'], only: 'feed' })}</g>` +
      `<g id="fl">${machine(330, 300, { ...M, feed: [null, 'List'], only: 'feed' })}</g>` +
      `<g id="res">${machine(330, 300, { ...M, res: 'List (List nat)', only: 'feed' })}</g>` +
      `<g id="sh">${shelf(760, 200, 200, ['nat : ∗', 'List : ∗ → ∗'])}</g>` +
      `<g id="rd">${O.ty(330, 410, 'T nat List  ↠β  List (List nat)', { s: 20, a: 'middle', plain: [[0, 1]] })}</g>` +
      `<g id="id">${term(500, 480, 'T nat (λγ : ∗. γ)  ↠β  nat', { s: 22, a: 'middle' })}</g>` +
      `<g id="idc">${t(500, 515, 'the identity machine, twice: nothing changes', { a: 'middle', s: 14, c: 'd' })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 20.16;
      // T, with its type wires; its two inputs and its body light as they are named
      A.fadeUp(tl, $('#tt'), 0.1, { d: 0.5 });
      A.wires(tl, $('#tt'), 0.5, { only: 'type' });
      sfx('shimmer', 0.15, 0.3);
      const hr = $$('#hl rect'), ty = at('type', 1, 1.64), mc = at('machine', ty, 2.16), tw = at('twice', mc, 4);
      [ty - 0.1, mc - 0.1, tw - 0.6].forEach((tt, i) => tl.from(hr[i], { opacity: 0, scaleX: 0.5, transformOrigin: '50% 50%', duration: 0.35, ease: 'power2.out' }, tt));
      sfx('blip', ty, 0.3); sfx('blip', mc, 0.3); sfx('blip', tw - 0.5, 0.3);
      // the two β's of β(β α) blink in turn: the machine, run twice
      const bb = $$('#tt .gl').filter(g => g.textContent === 'β' && +g.dataset.i > 22);
      bb.forEach((g, i) => tl.to(g, { scale: 1.5, transformOrigin: '50% 50%', duration: 0.2, yoyo: true, repeat: 1 }, tw - 0.2 + i * 0.4));
      tl.to(hr, { opacity: 0, duration: 0.5 }, 8.9);

      // its kind, read out piece by piece
      const k = at('kind', tw, 5.28), kg = $$('#kd .gl');
      tl.from(kg.slice(0, 2), { opacity: 0, y: 8, duration: 0.35, ease: 'power2.out' }, k - 0.2);
      tl.from(kg.slice(2), { opacity: 0, y: 8, duration: 0.3, stagger: 0.32, ease: 'power2.out' }, at('star', k, 5.92) - 0.1);
      A.pulse(tl, $('#tt .wires'), 1.6, 7.2, { to: 0.45 });

      // feed it nat and List: List (List nat) rolls out
      const f = cue.feed;
      tl.from($('#mb'), { scale: 0.6, opacity: 0, transformOrigin: '50% 50%', duration: 0.5, ease: 'back.out(1.7)' }, f);
      A.fadeUp(tl, $('#sh'), f + 0.1, { y: 10, d: 0.45 });
      sfx('whoosh', f, 0.35);
      const nt = at('nat', f, 10), ls = at('list', nt, 10.64);
      tl.from($('#fn').children, { y: -50, opacity: 0, duration: 0.4, ease: 'power2.in' }, nt);
      tl.from($('#fl').children, { y: -50, opacity: 0, duration: 0.4, ease: 'power2.in' }, ls);
      sfx('flip', nt + 0.35, 0.35); sfx('flip', ls + 0.35, 0.35);
      const hop = $$('#mb path').slice(0, 2);
      tl.to(hop, { attr: { 'stroke-width': 3.5 }, duration: 0.12, yoyo: true, repeat: 3 }, ls + 0.4);
      const out = at('out', ls, 11.44);
      tl.from($('#res').children, { x: -40, opacity: 0, duration: 0.5, ease: 'power2.out' }, out - 0.2);
      sfx('pop', out + 0.1, 0.4);
      A.fadeUp(tl, $('#rd'), at('list', out, 12) - 0.1, { y: 8, d: 0.45 });

      // the identity machine, twice: nothing changes
      const id = cue.identity;
      A.fadeUp(tl, $('#id'), id, { d: 0.5 });
      A.wires(tl, $('#id'), id + 0.4);
      sfx('flip', id, 0.3);
      const nb = at('nat', id, 16.8), nl = $$('#id .gl').filter(g => +g.dataset.i >= 23);
      tl.to(nl, { scale: 1.35, transformOrigin: '50% 50%', duration: 0.22, yoyo: true, repeat: 1 }, nb);
      sfx('ding', nb, 0.35);
      A.fadeIn(tl, $('#idc'), at('running', nb, 18) - 0.2, 0.4);

      // idle: the machine bobs with its cards
      A.bob(tl, [$('#mb'), $('#fn'), $('#fl'), $('#res')], out + 0.6, dur - out - 0.8, 2.5);
    },
  };
})(window);
