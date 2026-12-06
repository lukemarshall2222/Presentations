/* F29 · Prophecies: predicting the future (Creusot) */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, pill, rail, code, line } = D;
  const TL = 340, TICKS = [[120, 'borrow starts'], [480, '*s += i'], [840, 'borrow ends']];
  const FLAP_OPEN = 'M330 188 L410 146 L490 188', FLAP_SHUT = 'M330 188 L410 238 L490 188';

  G.SCENES.F29 = {
    title: 'Prophecies: predicting the future',
    defaults: { duration: 39, cues: { question: 3.1, pair: 10.3, now: 12.6, prophecy: 15.4, run: 20.7, ends: 26.2, resolved: 28.8, pure: 33.7 } },
    svg: () =>
      `<g id="rail">${rail(G.RAIL[6], 3)}</g>` +
      `<rect id="mutHl" x="144" y="99" width="40" height="21" rx="5" fill="#ff6b6b" opacity="0"/>` +
      `<g id="code">${code(40, 66, ['a|#[ensures(^s == *s + i)]', 'fn add(s: &mut u32, i: u32) { *s += i; }'], { s: 15 })}</g>` +
      `<g id="okSpec">${t(448, 92, '✓  13 == 10 + 3', { s: 15, c: 'g', w: 700, m: 1 })}</g>` +
      `<g id="call">${t(448, 120, 'called with s = 10, i = 3', { s: 14, c: 'd' })}</g>` +
      // the timeline of the borrow
      `<g id="tline"><line x1="60" y1="${TL}" x2="938" y2="${TL}" stroke="#8b919c" stroke-width="2.5" stroke-linecap="round"/><polygon points="945,${TL} 934,${TL - 5} 934,${TL + 5}" fill="#8b919c"/></g>` +
      TICKS.map(([x, l], i) => `<g class="tick" id="tk${i}">${line(x, TL - 10, x, TL + 10, 'd', { sw: 2.5 })}${t(x, TL + 36, l, { a: 'middle', s: 14, c: 'd', m: l[0] === '*' })}</g>`).join('') +
      `<circle id="ph" cx="120" cy="${TL}" r="8" fill="#ebe7e0"/>` +
      // a &mut borrow ...
      `<g id="chip">${pill(310 - pill.width('&mut s', 15) / 2, 216, '&mut s', 'r', { s: 15 })}</g>` +
      // ... is a pair: *s now, and ^s final (a sealed prophecy)
      `<g id="sNow"><rect x="140" y="186" width="150" height="92" rx="10" fill="#6aa9ff" fill-opacity=".14" stroke="#6aa9ff" stroke-width="2"/>` +
      t(215, 222, '*s', { a: 'middle', s: 24, w: 800, c: 'b', m: 1 }) + `<g id="nowV" opacity="0">${t(215, 256, 'now = 10', { a: 'middle', s: 15 })}</g></g>` +
      `<line id="trail" x1="495" y1="232" x2="752" y2="232" stroke="#ffbf5e" stroke-width="2" opacity=".5"/>` +
      `<g id="env"><rect x="330" y="186" width="160" height="92" rx="8" fill="#ffbf5e" fill-opacity=".14" stroke="#ffbf5e" stroke-width="2"/>` +
      `<path id="flap" d="${FLAP_OPEN}" fill="none" stroke="#ffbf5e" stroke-width="2" stroke-linejoin="round"/>` +
      `<g id="finQ">${t(410, 266, '^s  final = ?', { a: 'middle', s: 14, c: 'a', m: 1 })}</g>` +
      `<g id="fin13" opacity="0">${t(410, 250, '^s = 13', { a: 'middle', s: 22, w: 800, c: 'a', m: 1 })}</g>` +
      `<g id="lblSeal">${t(410, 304, 'prophecy · sealed', { a: 'middle', s: 13, c: 'a' })}</g>` +
      `<g id="lblRes" opacity="0">${t(410, 304, 'prophecy resolved', { a: 'middle', s: 13, c: 'g', w: 700 })}</g></g>` +
      `<g id="cap1">${t(40, 438, '&mut becomes a pair (now, final): mutating Rust becomes a pure functional program.', { s: 18, w: 700 })}</g>` +
      `<g id="cap2">${t(40, 468, 'No heap model needed. Theory: RustHorn / RustHornBelt.', { s: 15, c: 'd' })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      A.fadeIn(tl, $('#rail'), 0, 0.6);
      tl.from($('#code'), { y: -14, opacity: 0, duration: 0.6 }, 0.3);

      // how do you reason about a MUTABLE borrow in pure logic?
      const q = cue.question, mu = at('MUTABLE', q, q + 1.2);
      tl.to($('#mutHl'), { opacity: 0.35, duration: 0.3, yoyo: true, repeat: 3 }, mu);
      // the &mut lifts out of the code and drops into the scene
      tl.from($('#chip'), { x: -146, y: -126, scale: 0.6, opacity: 0, transformOrigin: '50% 50%', duration: 0.8, ease: 'power3.inOut' }, mu + 0.3);
      sfx('whoosh', mu + 0.3, 0.6);
      A.bob(tl, $('#chip'), mu + 1.2, 5, 3);
      // ... by predicting the future: the timeline draws itself forward
      const pr = at('predicts', q, q + 4.5);
      A.draw(tl, $('#tline line'), pr, { d: 1.2, ease: 'power2.inOut' });
      tl.from($('#tline polygon'), { opacity: 0, duration: 0.2 }, pr + 1.1);
      tl.from($$('.tick'), { opacity: 0, y: 8, duration: 0.4, stagger: 0.25 }, pr + 0.4);
      tl.from($('#ph'), { scale: 0, transformOrigin: '50% 50%', duration: 0.3 }, pr + 0.4);
      sfx('shimmer', pr + 0.2, 0.5);
      A.fadeIn(tl, $('#call'), pr + 1.4);

      // the borrow splits into a pair
      const p = cue.pair;
      tl.to($('#chip'), { scale: 1.25, opacity: 0, transformOrigin: '50% 50%', duration: 0.35 }, p);
      tl.from($('#sNow'), { x: 95, scale: 0.4, opacity: 0, transformOrigin: '50% 50%', duration: 0.7, ease: 'back.out(1.6)' }, p + 0.1);
      tl.from($('#env'), { x: -100, scale: 0.4, opacity: 0, transformOrigin: '50% 50%', duration: 0.7, ease: 'back.out(1.6)' }, p + 0.1);
      sfx('pop', p + 0.1, 0.6); sfx('pop', p + 0.25, 0.5);
      tl.to($('#sNow'), { y: -6, duration: 0.2, yoyo: true, repeat: 1 }, cue.now);
      tl.to($('#nowV'), { opacity: 1, duration: 0.3 }, cue.now + 0.1);
      tl.from($('#finQ'), { opacity: 0, duration: 0.3 }, cue.prophecy);

      // the prophecy is sealed until the borrow ends
      const s = at('sealed', cue.prophecy, cue.prophecy + 3);
      tl.to($('#flap'), { attr: { d: FLAP_SHUT }, duration: 0.5, ease: 'back.out(1.6)' }, s);
      tl.from($('#lblSeal'), { opacity: 0, y: 6, duration: 0.4 }, s + 0.2);
      sfx('flip', s, 0.7);
      A.bob(tl, $('#env'), s + 0.6, 4, 3);

      // the code runs: *s += i, the current value counts up to 13
      const r = cue.run, st = { v: 10 }, nowT = $('#nowV text');
      tl.to($('#ph'), { attr: { cx: 480 }, duration: 1.1, ease: 'power2.inOut' }, r);
      tl.to($('#tk1 text'), { fill: '#ebe7e0', duration: 0.3 }, r + 1);
      const th = at('thirteen', r, r + 3.5);
      tl.to(st, { v: 13, duration: 1, ease: 'none', onUpdate: () => { nowT.textContent = `now = ${Math.round(st.v)}`; } }, th - 0.6);
      sfx('type', r + 1, 0.4);

      // the borrow ends: the envelope travels to the end of the timeline
      const e = cue.ends;
      tl.to($('#ph'), { attr: { cx: 840 }, duration: 1.2, ease: 'power2.inOut' }, e - 1.2);
      tl.to($('#env'), { x: 430, duration: 1.3, ease: 'power2.inOut' }, e - 1.1);
      A.draw(tl, $('#trail'), e - 1.1, { d: 1.3, ease: 'power2.inOut' });
      tl.to($('#tk2 text'), { fill: '#ebe7e0', duration: 0.3 }, e);
      sfx('whoosh', e - 1.1, 0.6);
      // ... and opens: the prophecy is resolved, matching the spec
      const op = at('opens', e, e + 1.4);
      tl.to($('#flap'), { attr: { d: FLAP_OPEN }, duration: 0.5, ease: 'back.out(2)' }, op);
      tl.to($('#finQ'), { opacity: 0, duration: 0.2 }, op + 0.2);
      tl.to($('#fin13'), { opacity: 1, duration: 0.3 }, op + 0.3);
      tl.from($('#fin13'), { scale: 0.5, transformOrigin: '50% 50%', duration: 0.5, ease: 'back.out(2.5)' }, op + 0.3);
      sfx('flip', op, 0.6);
      const rs = cue.resolved;
      tl.to($('#lblSeal'), { opacity: 0, duration: 0.2 }, rs);
      tl.to($('#lblRes'), { opacity: 1, duration: 0.3 }, rs);
      tl.to($('#env rect'), { stroke: '#5fd99a', duration: 0.4 }, rs + 0.3);
      const pr2 = at('promised', rs, rs + 2.6);
      tl.from($('#okSpec'), { x: -20, opacity: 0, duration: 0.5, ease: 'back.out(2)' }, pr2 - 0.4);
      sfx('chime', pr2 - 0.4, 0.7);

      // the punchline
      A.fadeUp(tl, $('#cap1'), cue.pure);
      A.fadeUp(tl, $('#cap2'), at('heap', cue.pure, cue.pure + 3.2));
    },
  };
})(window);
