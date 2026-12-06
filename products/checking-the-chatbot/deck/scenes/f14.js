/* F14 · Merging the units */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box } = D;
  const U = ['#6aa9ff', '#5fd3e0', '#ee8fd8']; // one colour per policy unit
  // [name, x, y, unit, drift target]
  const DOTS = [
    ['admissionFee', 120, 120, 0, [170, 170]],
    ['ticketPrice', 300, 200, 1, [220, 236]],
    ['fee', 180, 290, 2, [280, 172]],
    ['isSenior', 420, 110, 0, [440, 152]],
    ['ageOver65', 520, 250, 2, [500, 210]],
    ['discount', 640, 140, 1, [666, 204]],
    ['discount', 720, 300, 2, [690, 232]],
    ['lowSeason', 860, 200, 0, [860, 176]],
  ];
  const RENAME = { 5: 'seniorDiscount', 6: 'creditDiscountCap' };
  const CHIPS = ['isLowSeason ⇒ …', 'isSenior ⇒ …', 'isSenior ⇒ …', 'seniorDiscount …'];
  const chipW = s => s.length * 6.6 + 16;

  G.SCENES.F14 = {
    title: 'Merging the units',
    defaults: { duration: 20.3, cues: { drift: 3.92, split: 10.32, model: 14.16 } },
    svg: () => {
      let cx = 500 - (CHIPS.reduce((a, c) => a + chipW(c), 0) + 12 * 3) / 2;
      const chips = CHIPS.map((c, i) => { const w = chipW(c), x = cx; cx += w + 12;
        return `<g class="chip" id="ch${i}"><rect x="${x.toFixed(1)}" y="438" width="${w.toFixed(1)}" height="24" rx="6" fill="#6aa9ff" fill-opacity=".12" stroke="#6aa9ff" stroke-width="1.5"/>` +
          t((x + 8).toFixed(1), 454, c, { s: 11, m: 1, c: 'b' }) + '</g>'; }).join('');
      return D.railG('rail', G.RAIL.pmc, -1) +
        `<g id="cl0"><ellipse cx="220" cy="200" rx="130" ry="60" fill="#6aa9ff" fill-opacity=".1" stroke="#6aa9ff" stroke-dasharray="5 5"/></g>` +
        `<g id="cl1"><ellipse cx="470" cy="180" rx="100" ry="50" fill="#6aa9ff" fill-opacity=".1" stroke="#6aa9ff" stroke-dasharray="5 5"/></g>` +
        DOTS.map(([n, x, y, u], i) => `<g class="dot" id="d${i}"><circle cx="${x}" cy="${y}" r="9" fill="${U[u]}"/>` +
          `<g class="old">${t(x + 14, y + 5, n, { s: 13, m: 1, c: U[u] })}</g>` +
          (RENAME[i] ? `<g class="new">${t(x + 14, y + 5, RENAME[i], { s: 13, m: 1, c: 'b' })}</g>` : '') + '</g>').join('') +
        `<g class="cn" id="cn0">${t(220, 206, 'admissionFee', { a: 'middle', s: 15, m: 1, c: 'b', w: 700 })}</g>` +
        `<g class="cn" id="cn1">${t(470, 186, 'isSenior', { a: 'middle', s: 15, m: 1, c: 'b', w: 700 })}</g>` +
        `<g class="cn" id="cn2">${t(860, 206, 'isLowSeason', { a: 'middle', s: 15, m: 1, c: 'b', w: 700 })}</g>` +
        `<g id="ren">${t(690, 345, 'same name, different meaning → renamed', { a: 'middle', s: 12, c: 'd' })}</g>` +
        `<g id="leg">${U.map((c, i) => `<circle cx="${46 + i * 70}" cy="540" r="5" fill="${c}"/>` + t(56 + i * 70, 544, `unit ${i + 1}`, { s: 12, c: 'd' })).join('')}</g>` +
        chips +
        `<g id="pm">${box(250, 400, 500, 120, 'b', { fo: 0.16 })}</g>` +
        `<g id="pmT">${t(500, 432, 'policy model', { a: 'middle', s: 20, c: 'b', w: 800 })}</g>` +
        [['datatypes', 330], ['variables + descriptions', 500], ['rules', 670]].map(([l, x], i) => `<g class="pmL" id="pmL${i}">${t(x, 480, l, { a: 'middle', s: 15, c: 'i', w: 700 })}</g>`).join('');
    },

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 20.32, rail = $('#rail');
      A.fadeIn(tl, rail, 0, 0.5);
      A.light(tl, rail, 3, 0.6);

      // variables float up from every unit
      const dots = $$('.dot');
      dots.forEach((d, i) => tl.from(d, { y: 30, opacity: 0, duration: 0.6, ease: 'back.out(2)' }, 0.3 + i * 0.22));
      sfx('pop', 0.4, 0.35);
      A.fadeIn(tl, $('#leg'), 1.2, 0.6);
      // "different ways": the different names for one idea wink
      const dw = at('different', 1.0, 2.48);
      tl.to([0, 1, 2].map(i => $(`#d${i} circle`)), { attr: { r: 12 }, duration: 0.18, yoyo: true, repeat: 1, stagger: 0.12 }, dw);
      dots.forEach((d, i) => tl.to(d, { y: -3 - (i % 2), duration: 0.7, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 2.6 + (i % 3) * 0.15));

      // drift by meaning
      const dr = at('embedded', cue.drift, 5.28) - 0.3;
      DOTS.forEach(([, x, y, , [tx, ty]], i) => tl.to(dots[i], { x: tx - x, y: ty - y, duration: 2.4 + (i % 3) * 0.3, ease: 'sine.inOut' }, dr + (i % 4) * 0.12));
      sfx('whoosh', dr, 0.35);
      // the same-meaning clusters fuse
      const mg = at('merged', dr, 9.28) - 0.15;
      [0, 1, 2, 3, 4, 7].forEach(i => {
        tl.to(dots[i].querySelector('.old'), { opacity: 0, duration: 0.3 }, mg);
        tl.to(dots[i].querySelector('circle'), { attr: { r: 6 }, duration: 0.3 }, mg);
      });
      [0, 1].forEach(k => A.pop(tl, $(`#cl${k}`), mg + k * 0.1, { from: 0.3 }));
      $$('.cn').forEach((c, k) => A.pop(tl, c, mg + 0.2 + k * 0.1, { from: 0.4 }));
      sfx('pop', mg + 0.1, 0.55);
      sfx('chime', mg + 0.3, 0.35);

      // same name, different meaning: pulled apart and renamed
      const nm = at('name', cue.split, 11.24);
      tl.to([5, 6].map(i => dots[i].querySelector('.old text')), { attr: { fill: '#ffbf5e' }, duration: 0.2, yoyo: true, repeat: 3 }, nm - 0.2);
      tl.to([5, 6].map(i => dots[i].querySelector('circle')), { attr: { r: 12 }, duration: 0.2, yoyo: true, repeat: 3 }, nm - 0.2);
      const pa = at('pulled', nm, 13.01) - 0.1;
      [5, 6].forEach(i => {
        tl.to(dots[i], { x: 0, y: 0, duration: 0.7, ease: 'back.out(3)' }, pa);
        tl.to(dots[i].querySelector('.old'), { opacity: 0, duration: 0.2 }, pa + 0.3);
        tl.from(dots[i].querySelector('.new'), { opacity: 0, duration: 0.1 }, pa + 0.4);
        A.type(tl, dots[i].querySelector('.new text'), pa + 0.4, { cps: 40 });
      });
      sfx('snip', pa, 0.5);
      A.fadeUp(tl, $('#ren'), pa + 0.7, { y: 6 });

      // rules rewritten to the new names; duplicates drop; one policy model
      const md = cue.model, chips = $$('.chip');
      chips.forEach((c, i) => tl.from(c, { y: 16, opacity: 0, duration: 0.4, ease: 'back.out(2)' }, md + 0.2 + i * 0.15));
      sfx('type', md + 0.2, 0.3);
      tl.to($$('.cn'), { scale: 1.12, transformOrigin: '50% 50%', duration: 0.2, yoyo: true, repeat: 1, stagger: 0.1 }, at('new', md, 15.52) - 0.1);
      const dp = at('duplicates', md, 16.48);
      tl.to($('#ch2 rect'), { attr: { stroke: '#ff6b6b', fill: '#ff6b6b' }, duration: 0.2 }, dp);
      tl.to($('#ch2 text'), { attr: { fill: '#ff6b6b' }, duration: 0.2 }, dp);
      tl.to($('#ch2'), { y: 70, rotation: 20, opacity: 0, transformOrigin: '50% 50%', duration: 0.6, ease: 'power2.in' }, at('dropped', dp, 17.2));
      sfx('flip', at('dropped', dp, 17.2), 0.4);
      const out = at('out', dp, 18.28) - 0.3;
      [0, 1, 3].forEach(i => tl.to(chips[i], { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.35, ease: 'back.in(2)' }, out + i * 0.05));
      tl.from($('#pm'), { scaleX: 0.2, scaleY: 0.3, opacity: 0, transformOrigin: '50% 50%', duration: 0.5, ease: 'back.out(1.7)' }, out + 0.3);
      sfx('pop', out + 0.35, 0.6);
      A.fadeUp(tl, $('#pmT'), out + 0.5, { y: 8 });
      $$('.pmL').forEach((l, i) => A.pop(tl, l, at('model', out, 19.68) - 0.3 + i * 0.15, { from: 0.5 }));
      sfx('shimmer', out + 0.8, 0.45);

      // idle motion
      [0, 1].forEach(k => tl.to($(`#cl${k} ellipse`), { attr: { 'stroke-dashoffset': -40 }, duration: dur - mg - 1, ease: 'none' }, mg + 0.6));
      tl.to($('#pm rect'), { attr: { 'fill-opacity': 0.26 }, duration: 0.6, yoyo: true, repeat: 1, ease: 'sine.inOut' }, out + 0.9);
    },
  };
})(window);
