/* F23 · Four pictures of entailment */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, VERDICT } = D;
  const K = 1.15, PY = 280, PX = [140, 380, 620, 860];
  const KINDS = ['VALID', 'INVALID', 'SATISFIABLE', 'IMPOSSIBLE'];
  // blob centre (local units) for each kind; IMPOSSIBLE has none (∅)
  const BL = [[14, 0, 20], [-58, 0, 18], [-30, 0, 24], [-50, 0, 0]];
  const wx = (i, lx) => +(PX[i] + lx * K).toFixed(1);
  const WORDS = ['inside', 'outside', 'straddling', 'empty'];

  G.SCENES.F23 = {
    title: 'Four pictures of entailment',
    defaults: { duration: 22.96, cues: { vi: 8.48, si: 14.56 } },
    svg: () =>
      D.railG('rail', G.RAIL.av) +
      `<g id="lgB"><circle cx="300" cy="110" r="14" fill="#6aa9ff" fill-opacity=".35" stroke="#6aa9ff" stroke-width="2"/></g><g id="lgBt">${t(324, 116, 'worlds allowed by M ∧ P', { s: 15, c: 'b' })}</g>` +
      `<g id="lgA"><circle cx="600" cy="110" r="14" fill="#ffbf5e" fill-opacity=".14" stroke="#ffbf5e" stroke-width="2"/></g><g id="lgAt">${t(624, 116, 'worlds where C holds', { s: 15, c: 'a' })}</g>` +
      PX.map((x, i) => `<g class="pan" id="p${i}"><g transform="translate(${x} ${PY}) scale(${K})">` +
        `<rect x="-90" y="-62" width="180" height="124" rx="12" fill="none" stroke="#343a46" stroke-width="1.5"/>` +
        `<circle cx="14" cy="0" r="46" fill="#ffbf5e" fill-opacity=".14" stroke="#ffbf5e" stroke-width="2"/>` + t(48, -40, 'C', { s: 14, c: 'a', w: 800 }) + '</g></g>' +
        `<g class="lab" id="lb${i}"><g transform="translate(${x} ${PY}) scale(${K})">${t(0, 84, KINDS[i], { a: 'middle', s: 13, c: VERDICT[KINDS[i]], w: 800 })}</g></g>`).join('') +
      BL.map(([lx, ly, r], i) => `<circle class="blob" id="bl${i}" cx="${wx(i, lx)}" cy="${PY + ly}" r="${(r * K).toFixed(1)}" fill="#6aa9ff" fill-opacity=".35" stroke="#6aa9ff" stroke-width="2.3"/>`).join('') +
      `<g id="empty">${t(wx(3, -50), PY + 6.9, '∅', { a: 'middle', s: 30, c: 'r', w: 800 })}</g>` +
      `<text x="500" y="470" font-size="20" font-weight="700" fill="#8b919c" text-anchor="middle">` +
        WORDS.map((w, i) => `<tspan class="wd" id="w${i}" fill-opacity=".15">${w}</tspan>${i < 3 ? '<tspan fill-opacity="1" class="sep"> · </tspan>' : ''}`).join('') + '</text>',

    build(tl, { $, $$, cue, at, sfx }) {
      const rail = $('#rail');
      A.fadeIn(tl, rail, 0, 0.4);
      A.light(tl, rail, 4, 0.3);

      // legend: blue, then amber
      const bu = at('blue', 0.5, 1.44), am = at('amber', bu, 5.6);
      A.pop(tl, $('#lgB'), bu, { ease: 'back.out(3)' });
      A.type(tl, $('#lgBt text'), bu + 0.3, { cps: 26 });
      A.pop(tl, $('#lgA'), am, { ease: 'back.out(3)' });
      A.type(tl, $('#lgAt text'), am + 0.3, { cps: 26 });
      sfx('pop', bu, 0.4);
      sfx('pop', am, 0.4);
      tl.from($$('.sep'), { attr: { 'fill-opacity': 0 }, duration: 0.4 }, am + 1.2);
      tl.from($$('.wd'), { attr: { 'fill-opacity': 0 }, duration: 0.4 }, am + 1.2);

      const panel = (i, s) => {
        tl.from($(`#p${i}`), { scale: 0.6, opacity: 0, svgOrigin: `${PX[i]} ${PY}`, duration: 0.45, ease: 'back.out(1.8)' }, s);
      };
      const word = (i, s) => {
        tl.to($(`#w${i}`), { attr: { 'fill-opacity': 1, fill: D.col(VERDICT[KINDS[i]]) }, duration: 0.25 }, s);
        tl.to($(`#w${i}`), { attr: { fill: '#8b919c' }, duration: 0.6 }, s + 1.2);
      };
      const label = (i, s) => {
        tl.from($(`#lb${i}`), { scale: 1.8, opacity: 0, svgOrigin: `${PX[i]} ${PY + 92}`, duration: 0.35, ease: 'power3.in' }, s - 0.2);
        sfx('stamp', s + 0.1, 0.45);
      };
      // one blob travels: each panel's blob starts where the previous one sat
      const move = (i, from, s, d = 0.8) => {
        tl.from($(`#bl${i}`), { attr: { cx: from[0], cy: from[1], r: from[2] }, duration: d, ease: 'power2.inOut' }, s);
        tl.from($(`#bl${i}`), { opacity: 0, duration: 0.01 }, s);
        sfx('whoosh', s, 0.35);
      };
      const pos = i => [wx(i, BL[i][0]), PY, BL[i][2] * K];

      // VALID and INVALID
      const vi = cue.vi;
      panel(0, vi - 0.1);
      panel(1, vi + 0.05);
      const e1 = at('entirely', vi, vi + 0.4), ins = at('inside', e1, vi + 1.2);
      move(0, [300, 110, 14], e1, Math.max(0.6, ins - e1));
      word(0, ins);
      label(0, at('valid', ins, vi + 2.56));
      const e2 = at('entirely', ins + 0.5, vi + 3.44), out = at('outside', e2, vi + 4);
      move(1, pos(0), e2, Math.max(0.5, out - e2));
      word(1, out);
      label(1, at('invalid', out, vi + 5.24));

      // SATISFIABLE and IMPOSSIBLE
      const si = cue.si;
      panel(2, si - 0.2);
      panel(3, si - 0.05);
      move(2, pos(1), si, 0.8);
      word(2, si + 0.3);
      label(2, at('satisfiable', si, si + 1.52));
      const dp = at('depends', si, si + 2.96);
      tl.to($('#bl2'), { attr: { cx: '+=7' }, duration: 0.18, yoyo: true, repeat: 3, ease: 'sine.inOut' }, dp);
      const nb = at('no', dp, si + 4.88), al = at('all', nb, si + 5.52);
      // the last blob slides into the fourth panel... and shrinks to nothing
      const b3 = $('#bl3');
      tl.set(b3, { attr: { cx: pos(2)[0], r: pos(2)[2] }, opacity: 0 }, 0);
      tl.set(b3, { opacity: 1 }, nb - 0.9);
      tl.to(b3, { attr: { cx: wx(3, -50) }, duration: 0.7, ease: 'power2.inOut' }, nb - 0.9);
      tl.to(b3, { attr: { r: 0 }, duration: 0.4, ease: 'back.in(2)' }, Math.max(nb - 0.1, al - 0.4));
      sfx('whoosh', nb - 0.9, 0.35);
      tl.from($('#empty'), { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.4, ease: 'back.out(3)' }, al);
      word(3, al);
      sfx('snip', al, 0.4);
      label(3, at('impossible', al, si + 7.44));

      // idle: blobs and legend breathe
      tl.to($$('#bl0, #bl1'), { attr: { r: '+=2' }, duration: 0.9, yoyo: true, repeat: 7, ease: 'sine.inOut', stagger: 0.3 }, vi + 5.6);
      tl.to($('#bl2'), { attr: { r: '+=2' }, duration: 0.9, yoyo: true, repeat: 3, ease: 'sine.inOut' }, si + 4.2);
      A.bob(tl, [$('#lgB'), $('#lgA')], am + 1, 14, 2);
    },
  };
})(window);
