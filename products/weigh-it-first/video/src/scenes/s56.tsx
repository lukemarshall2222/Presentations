// One puzzle, three answers (S0501 to S0503) and the close (S0601, S0602).
import React from 'react';
import rough from 'roughjs';
import {C, FONT, H, HAND, MONO, Svg, rgba, useS, Ring} from '../kit';
import {Illus} from '../fx';
import {V, n} from '../values';
import {Bullets, Code, ForEx, Lab, Pane, clamp01, ez, lerp, li, since, smooth} from '../motifs';
import {Flag, List, Pack, Pencil, RouteCard, STROKE} from '../world';
import {MAP_LIST} from './s1a';

const B = V.bits;

// ================================================================ shared: stones on a ledge, a mirror line
const DARK = '#3d4248', PALE = '#d9d4c4';
const BitStone: React.FC<{x: number; y: number; on: boolean; o?: number; s?: number; hl?: boolean}> = ({x, y, on, o = 1, s = 1, hl}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={0} rx={32} ry={26} fill={on ? DARK : PALE} stroke={hl ? C.orange : STROKE} strokeWidth={hl ? 5 : 3} />
    <path d="M -16 -12 q 10 -8 24 -6" fill="none" stroke="#ffffff" strokeWidth={3} opacity={on ? 0.2 : 0.5} />
    <text x={0} y={9} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={24} fill={on ? '#e9e3d2' : '#3a3328'}>{on ? 1 : 0}</text>
  </g>
);
const Ledge: React.FC<{x: number; y: number; w: number}> = ({x, y, w}) => (
  <g>
    <path d={`M ${x} ${y} L ${x + w} ${y} L ${x + w - 14} ${y + 26} Q ${x + w / 2} ${y + 60} ${x + 20} ${y + 30} Z`} fill="#5d6166" stroke={STROKE} strokeWidth={3} />
    <path d={`M ${x + 10} ${y + 6} L ${x + w - 10} ${y + 6}`} stroke="#8a8e93" strokeWidth={3} />
  </g>
);
const Mirror: React.FC<{x: number; y: number; h: number; o?: number}> = ({x, y, h, o = 1}) => (
  <g opacity={o}>
    <rect x={x - 4} y={y - h} width={8} height={h + 40} rx={3} fill={rgba('#cfe3e6', 0.55)} stroke={rgba('#ffffff', 0.7)} strokeWidth={1.5} />
    <line x1={x - 1} x2={x - 1} y1={y - h + 10} y2={y + 30} stroke="#ffffff" strokeWidth={2} opacity={0.6} />
  </g>
);
const bitsOf = (s: string) => s.split('').map(ch => ch === '1');

// ================================================================ S0501 Stones on a ledge (pause)
export const S0501: React.FC = () => {
  const S = useS();
  const L = 180, Y = 640, DX = 84, MX = 960;
  const bits = bitsOf(B.x_bin);
  return <>
    <H>Pause: reverse a byte</H>
    <Pane at="rev" x={100} y={200} w={900} s={30}>reverse the order of the bits in a byte</Pane>
    <Pane at="b4" x={100} y={300} w={900} s={32} nowrap><span style={{fontFamily: MONO}}>{B.x} = {B.x_bin.slice(0, 4)} {B.x_bin.slice(4)}</span> → <span style={{fontFamily: MONO, color: C.orange}}>?</span></Pane>
    <Svg>
      <Ledge x={L - 50} y={Y + 26} w={8 * DX + 60} />
      <Mirror x={MX} y={Y + 26} h={170} o={ez(S, 'rev', 16)} />
      <g opacity={ez(S, 'rev', 16)}><Ledge x={MX + 50} y={Y + 26} w={8 * DX + 60} /></g>
      {bits.map((b, i) => S.on('b4', i * 5) ? <BitStone key={i} x={L + i * DX + DX / 2} y={Y - (1 - ez(S, 'b4', 10, i * 5)) * 60} on={b} o={ez(S, 'b4', 8, i * 5)} /> : null)}
    </Svg>
    {S.on('rev') ? <Lab x={MX} y={Y + 120} s={22} c={C.dim} anchor="m" o={li(S, 'rev', 12)}>mirror</Lab> : null}
    <Ring x={1600} y={330} />
    <Illus x={100} y={968} />
  </>;
};

// ================================================================ S0502 Across the mirror
const LOOPREV = `uint8_t SwapBitsInByte(uint8_t input) {
  uint8_t output = 0;
  for (uint8_t i = 0; i < 8; i++) {    // for every bit in the byte
    if (input & (1 << i)) {
      output |= 1 << (7 - i);
    }
  }
  return output;
}`;
export const S0502: React.FC = () => {
  const S = useS();
  const L = 150, Y = 800, DX = 84, MX = 960, R0 = MX + 50 + 30;
  const bits = bitsOf(B.x_bin);
  const hopLen = 18;
  const hopP = (i: number) => clamp01((S.f - S.at('each', i * (hopLen + 4))) / hopLen);
  const hops = bits.filter((_, i) => hopP(i) >= 1).length;
  return <>
    <H>Answer: hex 2D, the plain way</H>
    <Pane at="t0" x={1250} y={196} w={570} s={34} nowrap><span style={{fontFamily: MONO}}>{B.y_bin.slice(0, 4)} {B.y_bin.slice(4)} = {B.y}</span></Pane>
    <Code x={100} y={190} w={1110} s={26} code={LOOPREV} at="loop" hl={[{at: 'each', a: 2, b: 5}]} />
    <Svg>
      <Ledge x={L - 30} y={Y + 26} w={8 * DX + 50} />
      <Mirror x={MX} y={Y + 26} h={170} />
      <Ledge x={MX + 50} y={Y + 26} w={8 * DX + 50} />
      {bits.map((b, i) => {
        const p = hopP(i);
        const x0 = L + i * DX + DX / 2, x1 = R0 + (7 - i) * DX + DX / 2;
        return <BitStone key={i} x={lerp(x0, x1, smooth(p))} y={Y - Math.sin(Math.PI * p) * 170} on={b} hl={p > 0 && p < 1} />;
      })}
    </Svg>
    {S.on('each') ? <Lab x={MX} y={Y + 110} s={26} c={C.paper} anchor="m" o={li(S, 'each', 10)} bg>hops: {hops}</Lab> : null}
    {hops >= 8 ? <Lab x={R0 + 4 * DX} y={Y + 104} s={28} c={C.orange} anchor="m" mono>{B.y_bin.slice(0, 4)} {B.y_bin.slice(4)} = {B.y}</Lab> : null}
    <Pane at="small" x={1250} y={330} w={570} s={28}>small, clear, 8 passes</Pane>
    <Illus x={100} y={968} />
  </>;
};

// ================================================================ S0503 Three ways across
const SWAPS = `uint8_t SwapBitsInByte(uint8_t val) {
  val = ((val & 0x55) << 1) | ((val & 0xAA) >> 1);  // swap neighbours
  val = ((val & 0x33) << 2) | ((val & 0xCC) >> 2);  // swap pairs
  val = ((val & 0x0F) << 4) | ((val & 0xF0) >> 4);  // swap halves
  return val;
}`;
const LOOKUP = `static const uint8_t lookup_table[256] = {0x00, 0x80, 0x40, 0xC0, /* … */ 0x7F, 0xFF};
uint8_t SwapBitsInByte(uint8_t input) { return lookup_table[input]; }`;
// the three answers' spending, as gauge levels 0..1 (an illustration, not measured): code space, RAM, time
const SPEND = [
  {t: 'loop: smallest, slowest', g: [0.2, 0.35, 0.9]},
  {t: 'swaps: 3 steps, no loop, one register fewer', g: [0.35, 0.2, 0.45]},
  {t: 'lookup table: one read, 256 B (in flash, or built in RAM at start-up)', g: [0.9, 0.3, 0.12]},
];
export const S0503: React.FC = () => {
  const S = useS();
  const L = 150, Y = 560, DX = 80;
  // the stone pattern after each of the three moves; every pair moves at once
  const steps = [B.x_bin, ...B.step_bins];
  const cues = ['nb', 'pairs', 'halves'];
  const k = cues.filter(c => S.on(c)).length;
  const p = k > 0 && k <= 3 ? ez(S, cues[k - 1], 18) : 0;
  const width = [1, 2, 4][Math.max(0, k - 1)];
  // where stone j (from the current pattern before the move) goes: swap with its partner block
  const from = bitsOf(steps[Math.max(0, k - 1)]);
  const posOf = (j: number) => { const blk = Math.floor(j / width); const partner = blk % 2 === 0 ? j + width : j - width; return k > 0 ? lerp(j, partner, smooth(p)) : j; };
  // the 16 x 16 grid; the pencil goes straight to B4
  const GX = 1380, GY = 210, CELL = 27;
  const row = 0xB, col = 0x4;
  const pen = ez(S, 'read', 24);
  const gauge = ez(S, 'gauge', 40);
  return <>
    <H>Spend what you have spare</H>
    <Code x={100} y={186} w={1160} s={26} code={SWAPS} at="t0" hl={[{at: 'nb', a: 1}, {at: 'pairs', a: 2}, {at: 'halves', a: 3}, {at: 'three', a: 1, b: 3}]} />
    <Code x={100} y={670} w={1390} s={26} code={LOOKUP} at="table" hl={[{at: 'static', a: 0}]} />
    <Svg>
      <Ledge x={L - 40} y={Y + 26} w={8 * DX + 60} />
      {from.map((b, j) => <BitStone key={j} x={L + posOf(j) * DX + DX / 2} y={Y - (k > 0 && p < 1 ? Math.sin(Math.PI * p) * (j % (2 * width) < width ? 50 : -0) : 0)} on={b} s={0.92} />)}
      {/* the lookup table: 16 x 16 cells */}
      {S.on('table') ? <g opacity={ez(S, 'table', 16)}>
        {Array.from({length: 16}, (_, r) => Array.from({length: 16}, (_, c) => <rect key={r * 16 + c} x={GX + c * CELL} y={GY + r * CELL} width={CELL - 2} height={CELL - 2} rx={3}
          fill={r === row && c === col && pen > 0.9 ? C.orange : rgba(C.moss, 0.35 + 0.25 * ((r + c) % 2))} />))}
        {Array.from({length: 16}, (_, i) => <text key={'c' + i} x={GX + i * CELL + CELL / 2 - 1} y={GY - 8} textAnchor="middle" fontFamily={MONO} fontSize={20} fill={i === col ? C.orange : C.dim}>{i.toString(16).toUpperCase()}</text>)}
        {Array.from({length: 16}, (_, i) => <text key={'r' + i} x={GX - 10} y={GY + i * CELL + CELL / 2 + 7} textAnchor="end" fontFamily={MONO} fontSize={20} fill={i === row ? C.orange : C.dim}>{i.toString(16).toUpperCase()}</text>)}
      </g> : null}
      {S.on('read') ? <Pencil x={lerp(GX + 16 * CELL + 120, GX + col * CELL + CELL / 2, pen)} y={lerp(GY - 60, GY + row * CELL + CELL / 2, pen)} s={0.55} a={-35} /> : null}
    </Svg>
    {k > 0 ? <Lab x={L + 8 * DX + 40} y={Y} s={26} c={C.paper} mono>{['neighbours', 'pairs', 'halves'][k - 1]}: {steps[k].slice(0, 4)} {steps[k].slice(4)}</Lab> : null}
    {S.on('read', 24) ? <Lab x={GX + 16 * CELL} y={GY - 44} s={28} c={C.orange} anchor="r" mono o={li(S, 'read', 10, 24)}>B4 → {B.table_b4}</Lab> : null}
    {/* the three answers and what each spends */}
    {S.on('gauge') ? <div style={{position: 'absolute', left: 100, top: 796, width: 1720, display: 'flex', gap: 30, opacity: li(S, 'gauge', 14)}}>
      {SPEND.map((sp, i) => <div key={i} style={{flex: 1, background: 'rgba(12,17,15,0.88)', border: `1.5px solid ${rgba(C.dim, 0.3)}`, borderRadius: 12, padding: '8px 14px'}}>
        <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.text, minHeight: 56}}>{sp.t}</div>
        {[{c: C.moss, l: 'code'}, {c: C.sky, l: 'RAM'}, {c: C.orange, l: 'time'}].map((g, gi) => <div key={gi} style={{display: 'flex', alignItems: 'center', gap: 8, marginTop: 4}}>
          <span style={{width: 56, fontFamily: FONT, fontSize: 20, fontWeight: 700, color: C.dim}}>{g.l}</span>
          <div style={{flex: 1, height: 12, background: '#1d2420', borderRadius: 6}}><div style={{width: `${100 * sp.g[gi] * gauge}%`, height: 12, background: g.c, borderRadius: 6}} /></div>
        </div>)}
      </div>)}
    </div> : null}
    <Illus x={100} y={968} />
  </>;
};

// ================================================================ S0601 The climb gets steeper
const LEGS = V.legs;
const gen = rough.generator();
const RPath: React.FC<{d: any; t?: number; o?: number}> = ({d, t = 1, o = 1}) => <g opacity={o}>{gen.toPaths(d).map((p: any, i: number) =>
  <path key={i} d={p.d} stroke={p.stroke} strokeWidth={p.strokeWidth} fill={p.fill && p.fill !== 'none' ? p.fill : 'none'} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - t} strokeLinecap="round" />)}</g>;
export const S0601: React.FC = () => {
  const S = useS();
  // x: saving (10% a leg); y: the hours spent so far (1, 2, 4, 8 hours a leg, for example)
  const X0 = 220, XW = 1000, Y0 = 900, YH = 560;
  const total = LEGS.hours.reduce((a: number, b: number) => a + b, 0);
  const pts: [number, number][] = [[X0, Y0]];
  let acc = 0;
  LEGS.hours.forEach((h: number, i: number) => { acc += h; pts.push([X0 + (i + 1) * XW / LEGS.hours.length, Y0 - acc / total * YH]); });
  const legT = (i: number) => i === 0 ? ez(S, 'first', 24) : i === 1 ? ez(S, 'next', 24) : ez(S, 'next', 24, 30 + (i - 2) * 20);
  const beyond = ez(S, 'target', 30, 20);
  const draws = React.useMemo(() => LEGS.hours.map((_: number, i: number) => ({
    line: gen.linearPath([pts[i], pts[i + 1]], {seed: 7 + i, roughness: 1.4, stroke: i < LEGS.target_leg ? C.paper : C.dim, strokeWidth: 5}),
    fill: gen.polygon([pts[i], pts[i + 1], [pts[i + 1][0], Y0], [pts[i][0], Y0]], {seed: 20 + i, roughness: 1.2, stroke: 'none', fill: rgba(C.brownL, 0.55), fillStyle: 'hachure', hachureGap: 12, fillWeight: 2}),
  })), []);
  const axes = React.useMemo(() => [gen.line(X0, Y0, X0 + XW + 40, Y0, {seed: 3, stroke: C.dim, strokeWidth: 3}), gen.line(X0, Y0, X0, Y0 - YH - 40, {seed: 4, stroke: C.dim, strokeWidth: 3})], []);
  const tgt = pts[LEGS.target_leg];
  return <>
    <H>A budget, not a contest</H>
    <Svg>
      <g opacity={ez(S, 'first', 14, -20)}>{axes.map((a, i) => <RPath key={i} d={a} />)}</g>
      {draws.map((d: any, i: number) => { const t = legT(i); if (t <= 0) return null; const fadeBeyond = i >= LEGS.target_leg ? 1 - 0.75 * beyond : 1; return <g key={i}>
        <RPath d={d.fill} t={1} o={t * 0.8 * fadeBeyond} />
        <RPath d={d.line} t={t} o={fadeBeyond} />
      </g>; })}
      {S.on('target') ? <Flag x={tgt[0]} y={tgt[1] - 4} s={1.1} label="target" o={ez(S, 'target', 14)} /> : null}
    </Svg>
    {LEGS.hours.map((h: number, i: number) => legT(i) > 0.5 ? <Lab key={i} x={(pts[i][0] + pts[i + 1][0]) / 2 + 18} y={(pts[i][1] + pts[i + 1][1]) / 2 + 22} s={26} c={i < LEGS.target_leg ? C.paper : C.dim} o={(legT(i) - 0.5) * 2 * (i >= LEGS.target_leg ? 1 - 0.6 * beyond : 1)} hand>{h} h</Lab> : null)}
    {LEGS.saving.map((sv: number, i: number) => <Lab key={'s' + i} x={pts[i + 1][0]} y={Y0 + 32} s={22} c={C.dim} anchor="m" o={ez(S, 'first', 14, -20)}>{sv}%</Lab>)}
    <Lab x={X0 + XW / 2} y={Y0 + 70} s={22} c={C.dim} anchor="m" o={ez(S, 'first', 14, -20)}>saving</Lab>
    <Lab x={X0 - 20} y={Y0 - YH - 30} s={22} c={C.dim} anchor="r" o={ez(S, 'first', 14, -20)}>your time</Lab>
    <ForEx x={X0 + 20} y={Y0 - YH - 50} at="first" />
    <Bullets x={1300} y={220} w={540} s={27} gap={16} items={[
      {at: 'have', t: 'what you have: code space, RAM, processor time'},
      {at: 'spend', t: 'what you spend: your time'},
      {at: 'trap', t: 'ties between parts are traps', c: C.red},
      {at: 'first', t: 'first 10%: easy'},
      {at: 'next', t: 'next 10%: about twice as long'},
      {at: 'safety', t: 'safety products: a bigger margin', c: C.orange},
    ]} />
    <Illus x={100} y={968} />
  </>;
};

// ================================================================ S0602 Room in the lid
export const S0602: React.FC = () => {
  const S = useS();
  const PX = 560, PY = 900, PS = 1;
  const lid = 1 - ez(S, 't0', 30, 10);
  const go = ez(S, 'bug', 150, 20);
  // the boots set off up the trail a few steps, then the last frame holds on the empty space in the lid
  const x = lerp(PX, 680, go), y = lerp(PY, 794, go), s = lerp(PS, 0.8, go);
  const step = Math.max(0, since(S, 'bug', 20)) / 22;
  const lidTop = {x: x, y: y + (36 + 6 - 690) * s};
  return <>
    <H>Weigh it first</H>
    <Svg>
      {/* the route card's trail, into the distance */}
      <path d="M 560 930 C 620 820, 760 760, 740 680 S 860 590, 840 520" fill="none" stroke="#3a3328" strokeWidth={14} strokeLinecap="round" opacity={0.9} />
      <Pack x={x} y={y} s={s} lid={lid} walking={go > 0 && go < 1 ? 1 : 0} step={step}
        topRight={<g opacity={ez(S, 'room', 16)}>
          {/* the margin: a hand's width of space at the top of the lid */}
          <path d="M 62 52 Q 150 30 238 52" fill="none" stroke={C.paper} strokeWidth={4} strokeDasharray="8 7" />
          <path d="M 62 52 L 62 24 M 238 52 L 238 24" stroke={C.paper} strokeWidth={3} />
        </g>} />
    </Svg>
    {S.on('room') ? <Lab x={lidTop.x + 160 * s} y={lidTop.y - 6} s={28} c={C.paper} o={li(S, 'room', 12)} hand style={{fontWeight: 700}}>margin</Lab> : null}
    <List x={1000} y={210} w={420} lines={MAP_LIST} tick={[0, 1, 2, 3, 5, 6, 7]} strike={[3, 4]} o={ez(S, 'weigh', 14)} />
    <RouteCard x={1460} y={250} w={380} rot={2} legs={[{name: 'display write', t: `${V.sampling_face.pct.lcd}%`, c: C.red}, {name: 'wait', t: `${V.sampling_face.pct.wait}%`}]} o={ez(S, 'time', 14)} />
    <Bullets x={1000} y={640} w={840} s={30} gap={16} items={[
      {at: 'weigh', t: 'Weigh it: the map file.'},
      {at: 'time', t: 'Time it: the profiler.'},
      {at: 'trade', t: 'Trade on purpose, biggest first.'},
      {at: 'room', t: 'Leave room from the start.', c: C.orange},
    ]} />
    <Illus x={100} y={968} />
  </>;
};
