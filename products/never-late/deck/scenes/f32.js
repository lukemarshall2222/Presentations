/* F32 · The shape of a declaration (S10.1)
   A lilac rsk::app! skeleton types in; the units shelf fills; the header chips and the Partition chips land
   as each field is named while a highlight bar shows where they sit in the skeleton; then an error card. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.NL;
  const { t, box, pill, rs, g } = D;
  const L = [
    'rsk::app! {',
    '    target = …, profile = Ravenscar, operating_duration = …,',
    '    safe_state = …, log_capacity = …;',
    '',
    '    partition <name> (level = …, crate = …, code = …, ram = …, stack = …,',
    '                      fault = …, overrun = …, deadline_miss = …,',
    '                      mit_threshold = …) {',
    '        peripherals = [ … ];',
    '        resource …;   state …;   signal …;',
    '        task … (periodic, …);   task … (sporadic, …);',
    '    }',
    '    protocol …   endpoint …   chain …',
    '}'];
  const units = ['cycles', 'ticks', 'ns', 'us', 'ms', 's', 'min', 'h', 'B', 'KiB', 'MiB'];
  const heads = ['target', 'profile', 'operating_duration', 'safe_state', 'log_capacity', 'fp_flush_to_zero'];
  const parts = ['level', 'crate', 'code', 'ram', 'stack', 'fault', 'overrun', 'deadline_miss', 'mit_threshold', 'peripherals'];
  const bar = (id, hl) => g(rs(40, 70, L, { s: 13, only: 'hl', hl, hc: 'l' }), { id });

  G.SCENES.F32 = {
    title: 'The shape of a declaration',
    defaults: { duration: 36.96, cues: { units: 6, head: 11.84, part: 19.6, err: 31.76 } },
    svg: () =>
      g(rs(40, 70, L, { s: 13, bc: 'l' }), { id: 'code' }) +
      bar('hh', [1, 2]) + bar('hp', [4, 5, 6, 7]) + bar('hi', [8, 9]) +
      g(t(40, 375, 'units', { s: 13, c: 'a', w: 700 }), { id: 'ulab' }) +
      g((() => { let x = 90; return units.map(u => { const l = '.' + u + '()', w = l.length * 6.8 + 16, o = g(pill(x, 357, l, 'a', { s: 11, h: 26, w, m: 1 }), { cls: 'u' }); x += w + 5; return o; }).join(''); })(), { id: 'units' }) +
      g(t(700, 90, 'header', { s: 13, c: 'l', w: 700 }), { id: 'hlab' }) +
      g(heads.map((u, i) => g(pill(700, 100 + i * 32, u, 'l', { s: 12, h: 26, m: 1 }), { cls: 'hc' })).join(''), { id: 'heads' }) +
      g(t(40, 418, 'Partition', { s: 13, c: 'pa', w: 700 }), { id: 'plab' }) +
      g(parts.map((u, i) => g(pill(120 + (i % 5) * 130, 400 + Math.floor(i / 5) * 32, u, 'pa', { s: 12, h: 26, m: 1, w: 122 }), { cls: 'pc' })).join(''), { id: 'parts' }) +
      g(box(40, 478, 920, 40, 'r', { fo: 0.1 }) + t(56, 504, 'error: [PR-03] a Task declares exactly one Priority', { s: 14, m: 1, c: 'r', w: 700 }) +
        g(t(944, 504, 'at the offending span', { a: 'end', s: 12, c: 'p' }), { id: 'span' }), { id: 'err' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 36.96;

      // the skeleton types in, its parts on the words: header, partitions, protocols · endpoints · chains
      const rl = $$('#code .rl');
      A.fadeIn(tl, $$('#code .rsbg'), 0.05, 0.4);
      const tH = at('header', 1, 1.12), tP = at('partitions', 1.8, 2.08), tC = at('protocols', 2.8, 3.04);
      A.lines(tl, rl.slice(0, 1), 0.2);
      A.lines(tl, rl.slice(1, 4), tH - 0.2, { per: 0.15 });
      A.lines(tl, rl.slice(4, 11), tP - 0.1, { per: 0.12 });
      A.lines(tl, rl.slice(11), tC, { per: 0.3 });
      sfx('type', 0.2, 0.3);
      sfx('type', tP - 0.1, 0.25);
      // endpoints, chains: the last code line brightens on each name
      A.flash(tl, rl[11], at('endpoints', 3.5, 3.92), 1.03);
      A.flash(tl, rl[11], at('chains', 4.5, 4.88), 1.03);

      // units: the shelf fills pill by pill; the four named units brighten on their words
      const U = $$('#units .u');
      A.fadeIn(tl, $('#ulab'), cue.units, 0.4);
      U.forEach((u, i) => A.pop(tl, u, cue.units + 0.15 + i * 0.16, { from: 0.5, d: 0.35 }));
      sfx('patter', cue.units + 0.15, 0.3);
      [['cycles', 0, 8.52], ['ticks', 1, 9.16], ['milliseconds', 4, 9.96], ['kilobytes', 9, 10.56]].forEach(([w, i, fb]) =>
        A.flash(tl, U[i], at(w, 8, fb), 1.18));

      // header: a bar on the header lines; each chip lands as its field is named
      const hh = $('#hh'), hp = $('#hp'), hi = $('#hi');
      A.fadeIn(tl, hh, cue.head, 0.35);
      A.fadeIn(tl, $('#hlab'), cue.head, 0.4);
      sfx('whoosh', cue.head, 0.2);
      const HC = $$('#heads .hc');
      const th = [at('board', 12.3, 12.72), at('profile', 13, 13.52), at('long', 14.3, 14.56), at('safe', 16, 16.48), at('event', 18, 18.48), at('log', 18.5, 18.72) + 0.25];
      th.forEach((ti, i) => A.slideIn(tl, HC[i], ti - 0.1, { x: 20, d: 0.4 }));
      A.pulse(tl, hh, cue.head + 0.5, cue.part - cue.head - 0.8, { to: 0.4 });
      A.fadeOut(tl, hh, cue.part - 0.1, 0.3);

      // Partition: the bar moves down to the partition clause; each chip lands on its word
      A.fadeIn(tl, hp, cue.part, 0.35);
      A.fadeIn(tl, $('#plab'), cue.part, 0.4);
      sfx('whoosh', cue.part, 0.2);
      const PC = $$('#parts .pc');
      const tResp = at('responses', 23.5, 24.16), tMem = at('memory', 22, 22.56);
      const tp = [at('level', 20.5, 20.96), at('crate', 21.5, 21.76), tMem, tMem + 0.2, at('sizes', 22.8, 22.96) + 0.1,
        tResp - 0.25, tResp, tResp + 0.25, tResp + 0.5, at('peripherals', 25, 25.2)];
      tp.forEach((ti, i) => A.pop(tl, PC[i], ti - 0.05, { from: 0.6, d: 0.35 }));
      sfx('pop', tp[0], 0.2); sfx('pop', tResp, 0.2);
      A.fadeOut(tl, hp, at('inside', 26.5, 26.96) - 0.1, 0.3);
      // inside it go resources, state, signals, tasks: the bar sits on those lines
      A.fadeIn(tl, hi, at('inside', 26.5, 26.96), 0.35);
      A.flash(tl, rl[8], at('resources', 27.5, 27.84), 1.03);
      A.flash(tl, rl[9], at('tasks', 30.5, 30.72), 1.03);
      A.pulse(tl, hi, at('inside', 26.5, 26.96) + 0.4, cue.err - 27.6, { to: 0.4 });
      A.bob(tl, $('#heads'), cue.part + 0.6, cue.err - cue.part - 0.8, 2);
      A.fadeOut(tl, hi, cue.err - 0.2, 0.3);

      // the error card slides up with a blip, then points at its span and its rule
      tl.from($('#err'), { y: 40, opacity: 0, duration: 0.5, ease: 'power3.out' }, cue.err);
      sfx('blip', cue.err + 0.1, 0.45);
      A.shake(tl, $('#err'), cue.err + 0.55, 4);
      A.flash(tl, $('#span'), at('exact', 33.5, 33.84), 1.12);
      A.glow(tl, $('#err rect'), at('rule', 35.5, 35.76), { from: 0.5, repeat: 2, d: 0.3 });
      A.bob(tl, $('#parts'), cue.err + 1, dur - cue.err - 1.2, 1.5);
    },
  };
})(window);
