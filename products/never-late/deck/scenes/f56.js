/* F56 · The event log (S15.1)
   A pause-able reference card: the event-kind table fills row by row behind a reading cursor (a soft tick every few
   rows); then the four accessors light one by one as they are named. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.NL;
  const { g } = D;
  const PAL = D.P;
  const ROWS = [
    ['kind', 'name', 'raised when'], ['1', 'EV_PANIC', 'a Task body panicked'], ['2', 'EV_MEMMANAGE', 'an access outside the Partition\'s view'], ['6', 'EV_OVERRUN', 'a Job exhausted its Budget'],
    ['7', 'EV_DEADLINE_MISS', 'a Job was still running at its deadline'], ['9', 'EV_MIT_VIOLATION', 'a sporadic event arrived inside the MIT'], ['10', 'EV_OPERATING_END', 'the operating duration elapsed'],
    ['12', 'EV_PROTOCOL_VIOLATION', 'a role slot left empty, or an unexpected label'], ['16', 'EV_PARTITION_RESTART', 'a Partition was restarted'], ['17', 'EV_PARTITION_STOP', 'a Partition was stopped'],
    ['18', 'EV_SAFE_STATE', 'the safe state was entered'], ['19', 'EV_END_JOB', 'a Job was ended by a response'], ['25', 'EV_ENDPOINT_FULL', 'a send found the channel full'], ['26', 'EV_MESSAGE_REJECTED', 'a validation function rejected a message']];
  const ACC = ['k.log_len() · ', 'k.log_kind(i) · ', 'k.log_task(i) · ', 'k.log_partition(i)'];
  const RH = 31;

  G.SCENES.F56 = {
    title: 'The event log',
    defaults: { duration: 14.96, cues: { acc: 8 } },
    svg: () =>
      // the reading cursor: a soft bar that walks down the rows as they fill
      `<rect id="cur" x="32" y="${60 - 21}" width="926" height="${RH - 2}" rx="5" fill="${PAL.a}" fill-opacity=".1" stroke="${PAL.a}" stroke-opacity=".35" stroke-width="1"/>` +
      g(N.tbl(40, 60, [{ w: 60, a: 'end' }, { w: 290, m: 1 }, { w: 560 }], ROWS, { s: 14, rh: RH }), { id: 'tbl' }) +
      `<g id="acc"><text x="500" y="520" font-size="14" fill="${PAL.a}" text-anchor="middle" font-weight="500" class="mono" xml:space="preserve">` +
        ACC.map(s => `<tspan class="ac" fill-opacity=".3">${D.e(s)}</tspan>`).join('') + '</text></g>',
    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = n ? n.duration : 14.96;
      const rows = $$('#tbl .trow'), rule = $('#tbl > line'), cur = $('#cur');

      // the header, then each row in turn; the cursor steps down with them
      const t0 = 0.2, per = (at('raises', 5, 7) - 0.2 - t0) / (rows.length - 1);
      A.fadeIn(tl, rows[0], t0, 0.4);
      A.draw(tl, rule, t0 + 0.1, { d: 0.5 });
      sfx('whoosh', t0, 0.2);
      A.fadeIn(tl, cur, t0 + per * 0.6, 0.3);
      rows.forEach((r, i) => {
        if (!i) return;
        const tt = t0 + i * per;
        tl.from(r, { opacity: 0, x: -10, duration: 0.3, ease: 'power2.out' }, tt);
        tl.to(cur, { y: i * RH, duration: Math.min(0.25, per * 0.6), ease: 'power2.inOut' }, tt - 0.05);
        if (i % 4 === 1) sfx('tick', tt, 0.18);
      });
      const tEnd = t0 + (rows.length - 1) * per;
      // the cursor rises back to the top and fades; the kind column breathes once the table is full
      tl.to(cur, { y: 0, duration: 0.6, ease: 'power2.inOut' }, tEnd + 0.35);
      tl.to(cur, { opacity: 0, duration: 0.4 }, tEnd + 0.75);

      // acc: the accessor line, then each accessor lights as it is named
      A.fadeUp(tl, $('#acc'), cue.acc, { y: 10 });
      sfx('flip', cue.acc, 0.25);
      const ac = $$('.ac');
      const named = [at('length', cue.acc, 11.04), at('kind', cue.acc, 12.72), at('task', cue.acc, 13.52), at('partition', 13.9, 14.08)];
      named.forEach((tt, k) => {
        tl.fromTo(ac[k], { attr: { 'fill-opacity': 0.3 } }, { attr: { 'fill-opacity': 1 }, duration: 0.3, immediateRender: false }, tt - 0.1);
        if (k === 0) sfx('tick', tt - 0.1, 0.2);
      });
      // "kind": the kind column glows with it
      const kinds = rows.slice(1).map(r => r.querySelector('text'));
      tl.to(kinds, { attr: { fill: PAL.a }, duration: 0.3, yoyo: true, repeat: 1 }, named[1] - 0.1);
      A.pulse(tl, $('#acc'), cue.acc + 0.7, named[0] - cue.acc - 0.9, { to: 0.6 });
      A.bob(tl, $('#tbl'), tEnd + 0.4, dur - tEnd - 0.6, 1.5);
    },
  };
})(window);
