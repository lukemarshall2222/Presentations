/* F10 · C becomes a GOTO program (CBMC) */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, rail, arr } = D;
  const C = [
    ['b', 'n = nondet_uint();'],
    ['a', '__CPROVER_assume(n <= 100);'],
    ['b', 's = 0; i = 0;'],
    ['b', 'while (i < n) {'],
    ['b', '  i = i + 1;'],
    ['b', '  s = s + i;'],
    ['b', '}'],
    ['a', 'assert(2*s == n*(n+1));'],
  ];
  // GOTO instructions and the C line each one comes from (null: inserted by the tool)
  const GO = [
    ['b', '   ASSIGN n := nondet()', 0],
    ['a', '   ASSUME n <= 100', 1],
    ['b', '   ASSIGN s := 0', 2],
    ['b', '   ASSIGN i := 0', 2],
    ['b', '1: IF !(i < n) GOTO 2', 3],
    ['b', '   ASSIGN i := i + 1', 4],
    ['a', '   ASSERT !overflow(s + i)', null],
    ['b', '   ASSIGN s := s + i', 5],
    ['b', '   GOTO 1', 6],
    ['a', '2: ASSERT 2*s == n*(n+1)', 7],
  ];
  const FS = 14, LH = 21, Y = 98;
  const CX = 36, GX = 430, GW = 280;
  const cy = i => Y + 28 + i * LH;           // baseline of row i
  const SHIFT = i => i >= 7;                 // rows pushed down when the overflow check arrives
  const RX = GX + GW + 2;
  // a jump arrow on the right of the GOTO card, from row a to row b, bulging to x = bx
  const jump = (a, b, bx) => {
    const y1 = cy(a) - 5, y2 = cy(b) - 5;
    return `M${RX} ${y1} C${bx} ${y1} ${bx} ${y2} ${RX + 3} ${y2} M${RX + 11} ${y2 - 6} L${RX + 3} ${y2} L${RX + 11} ${y2 + 6}`;
  };

  G.SCENES.F10 = {
    title: 'C becomes a GOTO program',
    defaults: { duration: 36, cues: { morph: 6.2, jumps: 9.5, assume: 17.8, assert: 20.9, overflow: 25.1, caption: 32.2 } },
    svg: () => {
      const hl = (id, x, y, w, c) => `<rect class="hl" id="${id}" x="${x}" y="${y - 15}" width="${w}" height="21" rx="5" fill="${c}" opacity="0"/>`;
      const row = (i) => {
        const [c, s] = GO[i];
        return `<g class="gl" id="G${i}">${t(GX + 14, cy(i), s, { s: FS, m: 1, c })}</g>`;
      };
      return `<g id="rail">${rail(G.RAIL[3], [1, 2])}</g>` +
        `<g id="cCard"><rect x="${CX}" y="${Y}" width="290" height="${C.length * LH + 20}" rx="10" fill="#1b1f27" stroke="#343a46" stroke-width="1.5"/>` +
        t(CX + 2, Y - 9, 'C', { s: 13, c: 'd' }) +
        hl('hc1', CX + 8, cy(1), 250, '#ffbf5e') + hl('hc7', CX + 8, cy(7), 214, '#ffbf5e') + hl('hc3', CX + 8, cy(3), 150, '#6aa9ff') +
        C.map(([c, s], i) => `<g class="cl" id="C${i}">${t(CX + 14, cy(i), s, { s: FS, m: 1, c })}</g>`).join('') + '</g>' +
        `<g id="cc">${arr(CX + 300, 170, GX - 8, 170)}${t((CX + 300 + GX - 8) / 2, 158, 'goto-cc', { a: 'middle', s: 13, c: 'd', m: 1 })}</g>` +
        `<g id="gCard"><rect id="gRect" x="${GX}" y="${Y}" width="${GW}" height="${GO.length * LH + 20}" rx="10" fill="#1b1f27" stroke="#343a46" stroke-width="1.5"/>` +
        t(GX + 2, Y - 9, 'GOTO program', { s: 13, c: 'd' }) + '</g>' +
        hl('hg1', GX + 8, cy(1), 160, '#ffbf5e') + hl('hg4', GX + 8, cy(4), 200, '#6aa9ff') + hl('hg6', GX + 8, cy(6), 220, '#ffbf5e') +
        `<g id="rows">${[0, 1, 2, 3, 4, 5].map(row).join('')}` +
        `<g id="shift">${hl('hg8', GX + 8, cy(8), 90, '#6aa9ff')}${hl('hg9', GX + 8, cy(9), 214, '#ffbf5e')}${[7, 8, 9].map(row).join('')}</g>` +
        `<g id="ovf">${row(6)}</g></g>` +
        `<path id="jBack" d="${jump(7, 4, RX + 44)}" fill="none" stroke="#6aa9ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` +
        `<path id="jFwd" d="${jump(4, 8, RX + 80)}" fill="none" stroke="#6aa9ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity=".7"/>` +
        `<g id="ovfLbl">${t(RX + 96, cy(6) - 8, 'added by', { s: 12, c: 'a' })}${t(RX + 96, cy(6) + 8, '--unsigned-overflow-check', { s: 11.5, c: 'a', m: 1 })}</g>` +
        `<g id="note">${t(GX, Y + GO.length * LH + 40, 'GOTO syntax simplified', { s: 11, c: 'd' })}</g>` +
        `<g id="cap1">${t(CX, 432, 'Program: a control-flow graph of instructions.', { s: 20, c: 'b', w: 600 })}</g>` +
        `<g id="cap2">${t(CX, 466, 'Properties: ASSERT / ASSUME instructions in the same graph.', { s: 20, c: 'a', w: 600 })}</g>`;
    },

    build(tl, { $, $$, cue, at, sfx }) {
      A.fadeIn(tl, $('#rail'), 0, 0.6);
      tl.from($('#cCard'), { x: -40, opacity: 0, duration: 0.7, ease: 'power2.out' }, 0.2);

      // goto-cc: every C line flies across and re-letters itself as an instruction
      const m = cue.morph;
      tl.set($('#shift'), { y: -LH }, 0);
      A.arrow(tl, $('#cc'), m - 1.2, 0.5);
      tl.from($('#cc text'), { opacity: 0, duration: 0.3 }, m - 0.9);
      A.draw(tl, $('#gRect'), m - 0.6, { d: 0.7 });
      tl.from($('#gCard text'), { opacity: 0, duration: 0.3 }, m - 0.3);
      sfx('whoosh', m, 0.7);
      let k = 0;
      GO.forEach(([, , src], i) => {
        if (src == null) return;
        const g = $(`#G${i}`);
        const dy = cy(src) - (cy(i) - (SHIFT(i) ? LH : 0));
        tl.from(g, { x: CX - GX, y: dy, opacity: 0, duration: 0.75, ease: 'power3.inOut' }, m + k * 0.16);
        tl.to($(`#C${src}`), { opacity: 0.45, duration: 0.3 }, m + k * 0.16);
        k++;
      });
      sfx('patter', m + 0.2, 0.35);

      // the loop dissolves into jumps
      const j = cue.jumps;
      tl.to([$('#hg4'), $('#hc3')], { opacity: 0.25, duration: 0.3 }, j);
      tl.from($('#jFwd'), { drawSVG: 0, duration: 0.8, ease: 'power1.inOut' }, at('past', j, j + 1.6));
      tl.to($('#hg8'), { opacity: 0.25, duration: 0.3 }, at('back', j, j + 3.5) - 0.2);
      tl.from($('#jBack'), { drawSVG: 0, duration: 0.8, ease: 'power1.inOut' }, at('back', j, j + 3.5));
      tl.to([$('#hg4'), $('#hc3'), $('#hg8')], { opacity: 0, duration: 0.5 }, cue.assume - 0.4);

      // assume and assert become instructions in the same list
      tl.to([$('#hc1'), $('#hg1')], { opacity: 0.28, duration: 0.3 }, cue.assume);
      tl.to([$('#C1'), $('#G1')], { x: 6, duration: 0.15, yoyo: true, repeat: 1 }, cue.assume + 0.1);
      tl.to([$('#hc1'), $('#hg1')], { opacity: 0, duration: 0.5 }, cue.assert - 0.3);
      tl.to([$('#hc7'), $('#hg9')], { opacity: 0.28, duration: 0.3 }, cue.assert);
      tl.to([$('#C7'), $('#G9')], { x: 6, duration: 0.15, yoyo: true, repeat: 1 }, cue.assert + 0.1);
      const same = at('same', cue.assert, cue.assert + 2);
      tl.to($('#gRect'), { attr: { stroke: '#ffbf5e' }, duration: 0.25, yoyo: true, repeat: 1 }, same);
      tl.to([$('#hc7'), $('#hg9')], { opacity: 0, duration: 0.5 }, cue.overflow - 0.3);

      // overflow checking: the list opens up and a new ASSERT slots in on its own
      const o = cue.overflow;
      tl.from($('#gRect'), { attr: { height: (GO.length - 1) * LH + 20 }, duration: 0.5, ease: 'power2.inOut' }, o + 0.3);
      tl.to($('#shift'), { y: 0, duration: 0.5, ease: 'power2.inOut' }, o + 0.3);
      tl.to($('#jBack'), { attr: { d: jump(8, 4, RX + 44) }, duration: 0.5, ease: 'power2.inOut' }, o + 0.3);
      tl.to($('#jFwd'), { attr: { d: jump(4, 9, RX + 80) }, duration: 0.5, ease: 'power2.inOut' }, o + 0.3);
      tl.from($('#G6'), { x: 120, opacity: 0, duration: 0.6, ease: 'back.out(1.6)' }, o + 0.7);
      tl.to($('#hg6'), { opacity: 0.3, duration: 0.3, yoyo: true, repeat: 3 }, o + 1.1);
      sfx('pop', o + 0.75, 0.8);
      A.fadeUp(tl, $('#ovfLbl'), o + 1.2);
      const more = at('more', o, o + 4);
      tl.to($('#G6'), { scale: 1.06, transformOrigin: '0% 50%', duration: 0.2, yoyo: true, repeat: 1 }, more);

      A.fadeUp(tl, $('#cap1'), cue.caption);
      A.fadeUp(tl, $('#cap2'), cue.caption + 0.5);
      A.fadeIn(tl, $('#note'), cue.caption + 1, 0.5);
      tl.to($('#hg6'), { opacity: 0.18, duration: 0.4 }, cue.caption + 0.6);
      tl.to($('#hg9'), { opacity: 0.18, duration: 0.4 }, cue.caption + 0.6);
      tl.to($('#hg1'), { opacity: 0.18, duration: 0.4 }, cue.caption + 0.6);
    },
  };
})(window);
