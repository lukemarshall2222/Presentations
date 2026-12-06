/* F21 · Three modes, and erasure (Verus) */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, rail, arrG } = D;
  const CODE = ['a|spec fn tri(n: nat) -> nat decreases n {', 'a|    if n == 0 { 0 } else { n + tri((n - 1) as nat) } }', '', 'b|fn sum_to(n: u32) -> (s: u32)',
    'a|    requires n <= 92681', 'a|    ensures s == tri(n as nat)', 'b|{', 'b|    let mut s: u32 = 0; let mut i: u32 = 0;', 'b|    while i < n',
    'a|        invariant i <= n, n <= 92681, s == tri(i as nat)', 'a|        decreases n - i', 'b|    {', 'b|        i += 1;',
    'v|        proof { lemma_tri_le(i as nat); }', 'b|        s += i;', 'b|    }', 'b|    s', 'b|}'];
  const PLAIN = ['fn sum_to(n: u32) -> u32 {', '    let mut s = 0; let mut i = 0;', '    while i < n { i += 1; s += i; }', '    s }'];
  const COL = { b: '#6aa9ff', a: '#ffbf5e', v: '#b39dff' }, DIM = '#4a505c';
  const X = 30, Y = 62, FS = 12.5, LH = FS * 1.45;
  const L = CODE.map(l => ({ k: l[0], s: l.slice(2) }));

  const railHL = (stages, y = 22) => {
    const n = stages.length, gap = 8, w = (960 - (n - 1) * gap) / n;
    return stages.map((s, i) => {
      const x = 20 + i * (w + gap), fs = Math.min(12.5, (w - 10) / (s.length * 0.58));
      return `<g class="rhl" id="hl${i}" opacity="0"><rect x="${x}" y="${y - 13}" width="${w}" height="26" rx="13" fill="#ffbf5e"/>` +
        t(x + w / 2, y + fs * 0.36, s, { a: 'middle', s: Math.round(fs * 10) / 10, c: '#16181d', w: 700 }) + '</g>';
    }).join('');
  };
  const lines = (cls, colour, keep = () => true) => L.map((l, i) => l.s && keep(l.k) ? `<g class="${cls} k${l.k}">${t(X + 16, Y + 11 + FS + i * LH, l.s, { s: FS, m: 1, c: colour(l.k) })}</g>` : '').join('');

  G.SCENES.F21 = {
    title: 'Three modes, and erasure',
    defaults: { duration: 31, cues: { code: 0, exec: 2.7, spec: 5.1, proof: 12.5, compile: 17.3, plain: 20.6, verify: 23.3, cost: 27.8 } },
    svg: () =>
      `<g id="rail">${rail(G.RAIL[5])}${railHL(G.RAIL[5])}</g>` +
      `<rect id="codeBg" x="${X}" y="${Y}" width="${57 * FS * 0.6 + 32}" height="${L.length * LH + 22}" rx="10" fill="#1b1f27" stroke="#343a46" stroke-width="1.5"/>` +
      lines('src', () => DIM) +
      `<g id="flyC" opacity="0">${lines('fc', k => COL[k], k => k === 'b')}</g>` +
      `<g id="flyV" opacity="0">${lines('fv', k => COL[k])}</g>` +
      ['b:exec · runs', 'a:spec · describes', 'v:proof · connects'].map((s, i) => {
        const [c, l] = s.split(':');
        return `<g class="lg" id="lg${c}"><rect x="${X + i * 152}" y="438" width="14" height="14" rx="3" fill="${COL[c]}"/>${t(X + 22 + i * 152, 450, l, { s: 14, c, w: 600 })}</g>`;
      }).join('') +
      arrG('aC', 492, 210, 598, 150) +
      `<g id="cBox">${box(605, 74, 375, 150, 'b', { fo: 0.08 })}${t(620, 100, 'Compile path', { s: 15, w: 700, c: 'b' })}</g>` +
      PLAIN.map((l, i) => `<g class="pl">${t(620, 130 + i * 21, l, { s: 12.5, m: 1, c: 'b' })}</g>`).join('') +
      `<g id="cLbl">${t(792, 244, 'ghost code erased → plain rustc', { a: 'middle', s: 13, c: 'd' })}</g>` +
      arrG('aV', 492, 300, 598, 350) +
      `<g id="vBox">${box(605, 280, 375, 130, 'k', { fo: 0.06 })}${t(620, 306, 'Verify path', { s: 15, w: 700 })}` +
      t(620, 334, 'everything stays: exec + spec + proof', { s: 14 }) + '</g>' +
      ['b', 'a', 'v'].map((c, i) => `<rect class="sq" x="${620 + i * 34}" y="354" width="26" height="26" rx="6" fill="${COL[c]}" fill-opacity=".85"/>`).join('') +
      `<g id="z3">${t(732, 373, '→ Z3', { s: 16, c: 'g', w: 700 })}</g>` +
      `<g id="cost">${t(792, 446, 'zero runtime cost for ghost code', { a: 'middle', s: 17, c: 'g', w: 700 })}</g>` +
      `<g id="note">${t(30, 548, 'lemma name illustrative', { s: 11, c: 'd' })}</g>`,

    build(tl, { $, $$, cue, sfx }) {
      A.fadeIn(tl, $('#rail'), 0, 0.5);
      tl.to($('#hl3'), { opacity: 1, duration: 0.4 }, 0.3);

      // the code arrives untinted
      tl.from($('#codeBg'), { opacity: 0, scaleY: 0.2, svgOrigin: `${X} ${Y}`, duration: 0.5 }, 0.1);
      tl.from($$('.src'), { opacity: 0, x: -12, duration: 0.3, stagger: 0.04 }, 0.3);
      A.fadeIn(tl, $('#note'), 1, 0.5);

      // tint by mode: exec blue, then spec amber, then proof violet
      const tint = (k, at0) => {
        tl.to($$(`.src.k${k} text`), { attr: { fill: COL[k] }, duration: 0.35, stagger: 0.06 }, at0);
        tl.from($(`#lg${k}`), { y: 16, opacity: 0, duration: 0.5, ease: 'back.out(2)' }, at0);
        sfx('pop', at0, 0.45);
      };
      tint('b', cue.exec + 0.2);
      tint('a', cue.spec + 0.3);
      tint('v', cue.proof + 0.3);
      tl.to($$('.src.kv'), { scale: 1.06, transformOrigin: '0% 50%', duration: 0.3, yoyo: true, repeat: 1 }, cue.proof + 0.8);

      // compile: copies of every line fly toward rustc; the ghost lines dissolve on the way
      const c = cue.compile;
      A.arrow(tl, $('#aC'), c, 0.4);
      A.pop(tl, $('#cBox'), c + 0.3, { from: 0.85 });
      tl.set($('#flyC'), { opacity: 1 }, c + 0.5);
      // ghost lines are erased from the compiled copy: they dim in place while exec lines fly to rustc
      tl.to($$('.src.ka, .src.kv'), { opacity: 0.18, duration: 0.5, stagger: 0.03 }, c + 0.4);
      tl.to($('#flyC'), { x: 537, y: -70, scale: 0.4, svgOrigin: '255 235', duration: 0.9, ease: 'power3.out' }, c + 0.6);
      tl.to($('#flyC'), { opacity: 0, duration: 0.3 }, c + 1.3);
      sfx('whoosh', c + 0.5, 0.6);
      sfx('snip', c + 0.4, 0.5);
      $$('.pl text').forEach((x, i) => A.type(tl, x, cue.plain + 0.1 + i * 0.35, { cps: 70 }));
      sfx('type', cue.plain + 0.1, 0.45);
      A.fadeUp(tl, $('#cLbl'), cue.plain + 1.4);

      // verify: everything stays, all three colours head for the solver
      const v = cue.verify;
      A.arrow(tl, $('#aV'), v, 0.4);
      A.pop(tl, $('#vBox'), v + 0.3, { from: 0.85 });
      tl.to($$('.src.ka, .src.kv'), { opacity: 1, duration: 0.4 }, v + 0.1);
      tl.set($('#flyV'), { opacity: 1 }, v + 0.5);
      tl.to($('#flyV'), { x: 640, y: 142, scale: 0.2, svgOrigin: '255 235', duration: 0.9, ease: 'power3.out' }, v + 0.5);
      tl.to($('#flyV'), { opacity: 0, duration: 0.4 }, v + 1.0);
      sfx('whoosh', v + 0.5, 0.6);
      tl.from($$('.sq'), { scale: 0, transformOrigin: '50% 50%', duration: 0.35, stagger: 0.15, ease: 'back.out(3)' }, v + 1.4);
      A.fadeIn(tl, $('#z3'), v + 1.9, 0.4);
      sfx('pop', v + 1.4, 0.45);
      tl.to($$('.sq'), { y: -4, duration: 0.6, ease: 'sine.inOut', yoyo: true, repeat: 5, stagger: 0.2 }, v + 2.4);

      A.fadeUp(tl, $('#cost'), cue.cost);
      sfx('chime', cue.cost, 0.55);
    },
  };
})(window);
