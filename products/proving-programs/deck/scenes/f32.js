/* F32 · Meet Lean: the roles flip */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, rail, mach, you, kern, col } = D;
  const LEAN = { name: 'Lean', fam: 'Proof assistant', fc: 'pa', rows: [
    ['Checks', 'Anything you can state, Lean programs too'],
    ['Origin', 'Leonardo de Moura, Microsoft Research, 2013\nNow developed by the Lean FRO'],
    ['Does', 'You build proofs with tactics;\na small kernel checks every step'],
    ['Famous for', 'Mathlib; AWS Cedar; large\nmathematics formalisations']] };

  // the storyboard ID card, with each row in its own group so rows can arrive on cue
  function idcard(x, y, k, d) {
    const W = 460, fc = col(d.fc);
    const H = 108 + d.rows.reduce((a, r) => a + 22 + r[1].split('\n').length * 20 + 18, 0) - 12;
    let s = `<rect x="0" y="0" width="${W}" height="${H}" rx="16" fill="#1b1f27" stroke="${fc}" stroke-width="2.5"/>` +
      `<path d="M0 16 Q0 0 16 0 L${W - 16} 0 Q${W} 0 ${W} 16 L${W} 76 L0 76 Z" fill="${fc}"/>` +
      t(22, 50, d.name, { s: 32, w: 800, c: '#16181d' }) +
      `<rect x="${W - 22 - d.fam.length * 8 - 20}" y="24" width="${d.fam.length * 8 + 20}" height="30" rx="15" fill="#16181d" fill-opacity=".85"/>` +
      t(W - 22 - (d.fam.length * 8 + 20) / 2, 44, d.fam, { a: 'middle', s: 14, w: 700, c: fc });
    let yy = 108;
    d.rows.forEach(([lab, val], i) => {
      s += `<g class="row" id="row${i}">` + t(22, yy, lab, { s: 13, c: 'd', w: 700 }) + t(22, yy + 22, val, { s: 16, c: 'i' }) + '</g>';
      yy += 22 + val.split('\n').length * 20 + 18;
    });
    return `<g transform="translate(${x} ${y}) scale(${k})">${s}</g>`;
  }

  const STEPS = 8, SX = 565, SY = 452;
  const lens = '<circle cx="0" cy="0" r="15" fill="#111318" fill-opacity=".5" stroke="#c9d1dc" stroke-width="4"/><line x1="10" y1="11" x2="22" y2="23" stroke="#c9d1dc" stroke-width="5" stroke-linecap="round"/>';

  G.SCENES.F32 = {
    title: 'Meet Lean: the roles flip',
    defaults: { duration: 31, cues: { card: 0.3, origin: 5, famous: 12, flip: 20, off: 22, you: 25, kernel: 26.3, every: 28 } },
    svg: () =>
      `<g id="rail" opacity=".55">${rail(G.RAIL[7])}</g>` +
      `<g id="card">${idcard(30, 70, 0.85, LEAN)}</g>` +
      `<g id="m">${mach(700, 230, { k: 1.1 })}</g>` +
      `<g id="mLbl">${t(560, 322, 'solver off', { a: 'middle', s: 14, c: 'd' })}</g>` +
      [0, 1, 2].map(i => `<g class="z">${t(585 + i * 12, 196 - i * 14, 'z', { s: 15 + i * 3, c: 'd', w: 700 })}</g>`).join('') +
      `<g id="you">${you(745, 236, { k: 1.25 })}${t(745, 310, 'you write the proof', { a: 'middle', s: 14, c: 'd' })}</g>` +
      `<g id="kern">${kern(870, 236, { k: 1.15 })}${t(895, 310, 'the kernel checks it', { a: 'middle', s: 14, c: 'd' })}</g>` +
      `<g id="cap">${t(760, 378, 'You write the proof.\nLean checks every step.', { a: 'middle', s: 22, w: 700 })}</g>` +
      Array.from({ length: STEPS }, (_, i) => `<g class="step"><rect x="${SX + i * 50}" y="${SY}" width="40" height="40" rx="8" fill="#ee8fd8" fill-opacity=".12" stroke="#ee8fd8" stroke-width="2"/>` +
        `<g class="tick" opacity="0">${t(SX + i * 50 + 20, SY + 28, '✓', { a: 'middle', s: 20, c: 'g', w: 800 })}</g></g>`).join('') +
      `<g id="lens"><g transform="translate(${SX + 20} ${SY - 18})">${lens}</g></g>`,

    build(tl, { $, $$, cue, sfx }) {
      A.fadeIn(tl, $('#rail'), 0, 0.6);

      // the ID card swings in, rows arrive with the narration
      const c0 = Math.max(0.15, cue.card);
      tl.from($('#card'), { x: -480, rotation: -6, transformOrigin: '0% 100%', duration: 0.9, ease: 'back.out(1.3)' }, c0);
      sfx('whoosh', c0, 0.7);
      const rows = $$('.row');
      tl.from(rows[0], { x: -20, opacity: 0, duration: 0.5 }, c0 + 0.8);
      tl.from(rows[2], { x: -20, opacity: 0, duration: 0.5 }, c0 + 2.6);
      tl.from(rows[1], { x: -20, opacity: 0, duration: 0.5 }, cue.origin);
      tl.from(rows[3], { x: -20, opacity: 0, duration: 0.5 }, cue.famous);

      // the solver from the earlier sections is still awake, searching
      const m = $('#m'), eye = m.querySelectorAll('circle');
      tl.from(m, { x: 160, opacity: 0, duration: 0.8, ease: 'back.out(1.5)' }, c0 + 1.2);
      tl.to(eye[1], { x: -9, duration: 0.35, yoyo: true, repeat: Math.max(1, Math.floor((cue.flip - c0 - 2) / 0.35)), ease: 'sine.inOut' }, c0 + 2);

      // the roles flip: the machine powers down and steps aside
      const f = cue.flip;
      tl.to(m.querySelectorAll('[stroke="#5fd99a"]'), { attr: { stroke: '#8b919c' }, duration: 0.8 }, f + 0.2);
      tl.to(m.querySelectorAll('[fill="#5fd99a"]'), { attr: { fill: '#8b919c' }, duration: 0.8 }, f + 0.2);
      tl.to(eye[1], { x: 0, scale: 0, transformOrigin: '50% 50%', duration: 0.4, ease: 'power2.in' }, f + 0.3);
      tl.to(eye[0], { scaleY: 0.15, transformOrigin: '50% 50%', duration: 0.4, ease: 'power2.in' }, f + 0.5);
      sfx('blip', f + 0.3, 0.5);
      tl.to(m, { x: -140, y: 20, scale: 0.8, svgOrigin: '700 230', opacity: 0.45, duration: 0.9, ease: 'power3.inOut' }, cue.off);
      A.fadeUp(tl, $('#mLbl'), cue.off + 0.7);
      $$('.z').forEach((z, i) => {
        tl.from(z, { opacity: 0, y: 12, duration: 0.5 }, cue.off + 1 + i * 0.3);
        tl.to(z, { y: -6, duration: 1.2, yoyo: true, repeat: 5, ease: 'sine.inOut' }, cue.off + 1.5 + i * 0.3);
      });

      // you step forward; the kernel pops up with its magnifying glass
      tl.from($('#you'), { y: 60, scale: 0.4, opacity: 0, transformOrigin: '50% 100%', duration: 0.6, ease: 'back.out(2.2)' }, cue.you);
      sfx('pop', cue.you, 0.8);
      tl.from($('#kern'), { y: 60, scale: 0.4, opacity: 0, transformOrigin: '50% 100%', duration: 0.6, ease: 'back.out(2.2)' }, cue.kernel);
      sfx('pop', cue.kernel, 0.8);
      A.bob(tl, $('#you'), cue.you + 0.8, 6, 3);

      // every step: the lens walks the row of steps and each one turns green
      const e = cue.every;
      A.fadeUp(tl, $('#cap'), e - 0.6);
      tl.from($$('.step'), { opacity: 0, y: 10, duration: 0.3, stagger: 0.05 }, e - 0.4);
      tl.from($('#lens'), { opacity: 0, duration: 0.2 }, e);
      tl.to($('#lens'), { x: (STEPS - 1) * 50, duration: STEPS * 0.22, ease: 'none' }, e + 0.1);
      $$('.tick').forEach((tk, i) => {
        tl.to(tk, { opacity: 1, duration: 0.12 }, e + 0.2 + i * 0.22);
        tl.to(tk.parentNode.querySelector('rect'), { attr: { stroke: '#5fd99a', fill: '#5fd99a' }, duration: 0.15 }, e + 0.2 + i * 0.22);
      });
      sfx('patter', e + 0.1, 0.35);
      tl.to($('#lens'), { opacity: 0, duration: 0.3 }, e + 0.3 + STEPS * 0.22);
      sfx('ding', e + 0.3 + STEPS * 0.22, 0.6);
    },
  };
})(window);
