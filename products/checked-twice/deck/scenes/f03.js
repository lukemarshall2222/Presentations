/* F03 · Verus: a contract on the source
   plan_frame's signature types in; on {ens} the card opens and its ensures clauses arrive, a teal
   highlight stepping through each clause as it is read; on {smt} the contract flies into SMT problems,
   Z3 answers ✓, and three input sliders sweep back and forth while the big ✓ stays lit; on {free}
   the three checks Verus makes unasked pop as they are named. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.CT;
  const { P, t, box, pill, arr, line, g, check, rs, badge } = D;
  const LINES = [
    'pub fn plan_frame(floor: u32, bottom: u32, top: u32) -> (frame: Option<u32>)',
    've|    ensures',
    've|        frame.is_some() ==> frame.unwrap() % 8 == 0,',
    've|        frame.is_some() ==> bottom <= frame.unwrap(),',
    've|        frame.is_some() ==> frame.unwrap() + FRAME_BYTES <= floor,',
    've|        frame.is_none() ==> floor > top || floor < FRAME_BYTES || …,',
    '{ … }'];
  const X = 40, Y = 78, FS = 13, LH = FS * 1.5;
  const SZ = rs.size(LINES, FS), H0 = 2 * LH + 18;
  const KX = [250, 470, 560];
  const fit = (len, d) => { let r = Math.floor(len / d) - 1; if (r % 2 === 0) r--; return Math.max(1, r); };

  G.SCENES.F03 = {
    title: 'Verus: a contract on the source',
    defaults: { duration: 36.96, cues: { ens: 9.52, smt: 20.8, free: 29.28 } },
    svg: () =>
      g(badge(X, 44, 'V', { s: 13, h: 24 }), { id: 'vb' }) +
      g(rs(X, Y, LINES, { s: FS }) + `<rect id="hl" x="${X + 6}" y="${Y + 8}" width="${SZ.w - 12}" height="${LH}" rx="4" fill="${P.ve}" fill-opacity=".18"/>`, { id: 'card' }) +
      g(box(730, 90, 110, 44, 've', { l: 'SMT problems', ls: 13 }), { id: 'smt' }) +
      g(arr(785, 136, 785, 170, 've'), { id: 'a1' }) +
      g(box(745, 172, 80, 44, 've', { l: 'Z3', ls: 16 }), { id: 'z3' }) +
      g(check(870, 202, 'g', 30), { id: 'ok1' }) +
      g(['floor', 'bottom', 'top'].map((nm, i) => `<g class="sl" data-i="${i}">` + line(160, 330 + i * 44, 620, 330 + i * 44, 'k', { sw: 4 }) + t(60, 335 + i * 44, nm, { s: 14, m: 1, c: 'p' }) +
        `<circle class="knob" cx="${KX[i]}" cy="${330 + i * 44}" r="9" fill="${P.ve}"/>` + t(640, 335 + i * 44, 'any u32', { s: 12, c: 'd' }) + '</g>').join(''), { id: 'sliders' }) +
      g(check(760, 382, 'g', 44), { id: 'ok2' }) +
      g(t(800, 378, 'for every input,\nnot for samples', { s: 14, c: 'g', w: 700 }), { id: 'every' }) +
      g(['no overflow', 'no index out of range', 'no panic'].map((s, i) => `<g class="fp">${pill(160 + i * 230, 480, s, 've', { s: 14, w: 210 })}</g>`).join(''), { id: 'free' }) +
      g(t(500, 535, 'checked without being asked', { a: 'middle', s: 13, c: 'd' }), { id: 'fcap' }) +
      '<g id="fx"></g>',
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 36.96;
      const rl = $$('#card .rl'), bg = $('#card .rsbg'), hl = $('#hl');
      const hlY = i => i * LH;

      // the Verus badge; the card opens with only the signature and its body
      A.pop(tl, $('#vb'), 0.2, { from: 0.5 });
      A.glow(tl, $('#vb'), at('verifier', 0, 0.88), { from: 0.5, d: 0.25, repeat: 2 });
      tl.from(bg, { opacity: 0, duration: 0.5 }, at('next', 1, 2.8) - 0.5);
      tl.fromTo(bg, { attr: { height: H0 } }, { attr: { height: SZ.h }, duration: 0.6, ease: 'power2.inOut', immediateRender: true }, cue.ens);
      const ts = at('next', 1, 2.8);
      tl.from(rl[0].querySelector('text'), { clipPath: 'inset(0 100% 0 0)', duration: 1.4, ease: 'steps(30)' }, ts);
      sfx('type', ts, 0.25);
      tl.from(rl[6], { opacity: 0, duration: 0.3 }, ts + 1.4);
      tl.fromTo(rl[6], { y: -5 * LH }, { y: 0, duration: 0.6, ease: 'power2.inOut', immediateRender: true }, cue.ens);
      A.pulse(tl, $('#vb'), ts + 1.8, at('function', 5, 6.64) - ts - 1.9, { to: 0.6 });

      // the function that places a new Job's stack frame: the highlight sits on its signature
      const tf = at('function', 5, 6.64);
      tl.from(hl, { opacity: 0, duration: 0.3 }, tf);
      tl.set(hl, { y: hlY(0) }, 0);

      // {ens}: the ensures clauses arrive; the highlight steps through each one as it is read
      A.typeRow(tl, rl[1], cue.ens + 0.2, { d: 0.4, steps: 8 });
      A.lines(tl, rl.slice(2, 6), cue.ens + 0.55, { per: 0.22 });
      sfx('type', cue.ens + 0.2, 0.25);
      const steps = [[1, cue.ens + 0.1], [2, at('eight-byte', cue.ens, 11.76)], [3, at('above', cue.ens, 13.36) - 0.3], [4, at('fits', cue.ens, 15.04)], [5, at('nothing,', cue.ens, 17.44) - 0.6]];
      steps.forEach(([i, when]) => A.hlTo(tl, hl, when, hlY(i)));
      A.pulse(tl, hl, steps[4][1] + 0.5, cue.smt - steps[4][1] - 0.7, { to: 0.35 });

      // {smt}: the contract flies into SMT problems for Z3, and comes back proved
      tl.to(hl, { opacity: 0, duration: 0.4 }, cue.smt);
      A.glow(tl, rl.slice(1, 6), cue.smt, { from: 0.4, d: 0.2, repeat: 1 });
      A.fly(tl, $('#fx'), 'ensures …', 625, Y + 9 + FS + 3 * LH, 785, 117, cue.smt + 0.25, { c: 've', s: 14, d: 0.7, lift: 25 });
      A.pop(tl, $('#smt'), cue.smt + 0.75, { from: 0.6 });
      sfx('whoosh', cue.smt + 0.1, 0.25);
      const tz = at('z3,', cue.smt, 24.4);
      A.arrow(tl, $('#a1 g'), tz - 0.5);
      A.pop(tl, $('#z3'), tz - 0.1, { from: 0.6 });
      A.pass(tl, $('#ok1'), tz + 0.6, sfx);

      // every input, not samples: the sliders draw, their knobs sweep; the big ✓ never goes out
      const tp = at('proves', tz, 25.6);
      const sl = $$('#sliders .sl');
      sl.forEach((s, i) => {
        A.draw(tl, s.querySelector('line'), tp - 0.2 + i * 0.12, { d: 0.45 });
        tl.from(s.querySelectorAll('text'), { opacity: 0, duration: 0.4 }, tp + i * 0.12);
        A.pop(tl, s.querySelector('.knob'), tp + 0.2 + i * 0.12, { d: 0.35 });
      });
      const t0 = tp + 0.7, len = dur - t0 - 0.1;
      [[360, 1.05], [-300, 0.8], [-390, 1.3]].forEach(([dx, d], i) => {
        tl.to(sl[i].querySelector('.knob'), { x: dx, duration: d, ease: 'sine.inOut', yoyo: true, repeat: fit(len, d) }, t0 + i * 0.1);
      });
      A.pass(tl, $('#ok2'), at('every', tp, 26.32), sfx);
      A.fadeUp(tl, $('#every'), at('not', tp, 27.84) - 0.2, { y: 8 });

      // {free}: checked without being asked; each check pops as it is named
      A.fadeUp(tl, $('#fcap'), cue.free, { y: 8 });
      const fp = $$('#free .fp');
      [at('arithmetic', cue.free, 32.16) - 0.2, at('index', cue.free, 33.84) - 0.1, at('nothing', cue.free, 35.76)].forEach((when, k) => {
        A.pop(tl, fp[k], when, { from: 0.5 });
        sfx('pop', when, 0.3);
      });
    },
  };
})(window);
