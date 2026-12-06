/* F47 · Checkers that read the binary (S10.4)
   app.elf at the top; three checkers slide in one per cue, each with a scan line reading the binary and an arrow
   down to its column; each column's claims appear as they are said; then the card on stack use. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.CT;
  const { P, t, box, arr, badges, ecard, g } = D;
  const COLS = [
    [40, 'ELF reader', 'every read of the file in bounds;\na symbol found has the name\nasked for; bytes at an address\nare the file\'s', 'VL'],
    [352, 'Config_Checker', 'decoders return for every input\nand accept exactly the encoding\nof what they return; storage,\nvector table and windows as the\nTask Model says', 'VLM'],
    [664, 'Link_Checker', 'decoder = the Lean semantics on\nSP and control; when it says yes,\nno frame exceeds its bound and\nno call chain its usage; an\nunreadable instruction fails', 'VL'],
  ];
  const col = (k, [x, title, lines, keys]) =>
    g(box(x, 150, 296, 200, 'l', { fo: 0.05 }) + t(x + 14, 176, title, { s: 15, w: 700, c: 'l' }), { id: `c${k}` }) +
    g(t(x + 14, 202, lines, { s: 12.5, c: 'p', lh: 1.35 }), { id: `c${k}t` }) +
    g(badges(x + 14, 318, keys), { id: `c${k}b` });
  G.SCENES.F47 = {
    title: 'Checkers that read the binary',
    defaults: { duration: 38.72, cues: { cfg: 9.36, link: 20.16, card: 35.92 } },
    svg: () =>
      g(box(380, 60, 240, 60, 's', { fo: 0.1, l: 'app.elf', ls: 18, lm: 1 }), { id: 'elf' }) +
      `<g id="scan" opacity="0"><rect x="384" y="64" width="3" height="52" fill="${P.l}"/><rect x="372" y="64" width="12" height="52" fill="${P.l}" opacity=".18"/></g>` +
      g(arr(440, 122, 190, 146, 'd', { h: 7 }), { id: 'a0' }) + g(arr(500, 122, 500, 146, 'd', { h: 7 }), { id: 'a1' }) + g(arr(560, 122, 810, 146, 'd', { h: 7 }), { id: 'a2' }) +
      COLS.map((c, k) => col(k, c)).join('') +
      g(ecard(150, 380, 700, 'No function\'s frame, and no chain of calls, exceeds the stack it runs on.', 'X', { s: 15 }) +
        N.path('flow_ok_sound · mrun_within_frame · check_walk_within_usage', 150, 456), { id: 'card' }) +
      g(D.cross(848, 272, 'r', 18), { id: 'xfail' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 38.72;
      // a glow for a <tspan> (opacity does not apply to it): blink its fill-opacity, ending full
      const glowT = (el, tt, o = {}) => el && tl.fromTo(el, { fillOpacity: o.from }, { fillOpacity: 1, duration: o.d, yoyo: true, repeat: o.repeat + (o.repeat % 2), ease: 'sine.inOut', immediateRender: false }, tt);
      const scan = $('#scan');

      // a scan line sweeps across the binary: once fast as each checker reads it
      const sweep = (at0, d = 0.9) => {
        tl.set(scan, { opacity: 1 }, at0);
        tl.fromTo(scan, { x: 0 }, { x: 228, duration: d, ease: 'power1.inOut', immediateRender: false }, at0);
        tl.to(scan, { opacity: 0.6, duration: 0.3 }, at0 + d);
      };
      // a checker: its arrow draws from the binary, its column slides in, its claims arrive as they are said
      const checker = (k, t0, lineTimes) => {
        sweep(t0 - 0.2);
        A.arrow(tl, $(`#a${k} g`), t0, 0.4);
        tl.from($(`#c${k}`), { y: 26, opacity: 0, duration: 0.55, ease: 'power2.out' }, t0 + 0.15);
        sfx('whoosh', t0, 0.25);
        const ts = $$(`#c${k}t tspan`);
        ts.forEach((sp, i) => tl.from(sp, { fillOpacity: 0, duration: 0.4, ease: 'power1.out' }, lineTimes[i]));
        tl.from($$(`#c${k}b .bdg`), { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.3, ease: 'back.out(3)', stagger: 0.12 }, lineTimes[lineTimes.length - 1] + 0.5);
      };

      // opening: the binary; "three checkers": a quick triple flash
      A.pop(tl, $('#elf'), 0.15, { from: 0.7 });
      sfx('pop', 0.15, 0.3);
      A.flash(tl, $('#elf'), at('three', 0.2, 0.32), 1.06);

      // the ELF reader
      const t0 = at('elf', 2, 3.36) - 0.2;
      checker(0, t0, [at('every', t0, 4.64), at('symbol', t0, 6.48), at('asked', t0, 8.28), at('asked', t0, 8.28) + 0.45]);
      // {cfg}: the Config_Checker
      checker(1, cue.cfg, [at('decoders', cue.cfg, 11.24), at('accept', cue.cfg, 11.88), at('what', cue.cfg, 13.52), at('vector', cue.cfg, 15.92) - 0.1, at('placed', cue.cfg, 18.4)]);
      // {link}: the Link_Checker
      checker(2, cue.link, [at('decoder', cue.link, 23.52), at('when', cue.link, 30.16), at('no', 31, 31.44), at('chain', 32, 33.04) - 0.2, cue.card + 0.2]);
      // "exactly as the Lean machine semantics executes it": the column's first claim glows
      glowT($$('#c2t tspan')[0], at('lean', cue.link, 27.68), { from: 0.4, d: 0.3, repeat: 4 });

      // {card}
      A.fadeUp(tl, $('#card'), cue.card - 0.1, { y: 20, d: 0.55 });
      sfx('flip', cue.card, 0.35);
      A.fail(tl, $('#xfail'), at('fails', cue.card, 37.6) - 0.1, sfx);

      // idle: the scan line keeps reading the binary between the checkers' entrances
      const idle = (a, b) => {
        const legs = Math.floor((b - a) / 1.8);
        if (legs < 2) return;
        let r = legs - 1; if (r % 2 === 0) r--; // an odd yoyo count ends back at the right edge
        tl.fromTo(scan, { x: 228 }, { x: 0, duration: 1.8, ease: 'sine.inOut', yoyo: true, repeat: Math.max(1, r), immediateRender: false }, a);
      };
      idle(t0 + 1.0, cue.cfg - 0.3);
      idle(cue.cfg + 1.0, cue.link - 0.3);
      idle(cue.link + 1.0, dur - 0.4);
    },
  };
})(window);
