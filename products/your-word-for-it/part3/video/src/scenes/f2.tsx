// S0601 "Behind a pointer": the draper's shop at closing time. Five objects from the video stand on the counter, each
// lit as its line is spoken: the cutting table's slot, the hill with three flags, the bare shelf of !, the balloon on
// its ticket, the two boxed parcels. Then the lights go down until only the tickets catch the light.
import React from 'react';
import {C, FONT, Svg, H, useS, interpolate, CL} from '../kit';
import {PAPER, INK, BRASS, BRASS_D, WOOD, WOOD_L, WOOD_D, WOOD_DD, STRC, TICKC, mono, lerp, smooth, dk, lt, mix, Tx, PigeonWall, Counter} from '../world';
import {UnitTicket} from './a';
import {Flag} from './b';
import {Plate} from './c';

const COLS = [230, 590, 960, 1330, 1690];
const CUES = ['nt', 'al', 'nv', 'ds', 'fn'];
const CAPS: [string, string][] = [['newtype', 'a new type'], ['alias', 'a new name'], ['!', 'no values, fits anywhere'], ['no fixed size', 'behind a pointer'], ['functions', 'values too']];
const BASE = 700;   // where the objects stand on the counter

/** A ticket with no words: two halves, a colour bar on each, a brass pin. */
const MiniTicket: React.FC<{x: number; y: number; w: number; h: number; c2?: string; flip?: number}> = ({x, y, w, h, c2 = STRC, flip = 0}) => {
  const sx = Math.max(0.03, Math.abs(Math.cos(flip * Math.PI))), back = flip > 0.5;
  return (
    <g transform={`translate(${x + w / 2},${y}) scale(${sx},1) translate(${-w / 2},0)`}>
      <rect x={4} y={5} width={w} height={h} rx={6} fill="#000" opacity={0.3} />
      <rect x={0} y={0} width={w} height={h} rx={6} fill={back ? '#e9dfc6' : PAPER} stroke={dk(PAPER, 0.3)} strokeWidth={2} />
      <rect x={0} y={0} width={w / 2 - 2} height={Math.max(5, h * 0.09)} rx={3} fill={TICKC} />
      <rect x={w / 2 + 2} y={0} width={w / 2 - 2} height={Math.max(5, h * 0.09)} rx={3} fill={back ? C.violet : c2} />
      <line x1={w / 2} y1={h * 0.18} x2={w / 2} y2={h * 0.86} stroke={INK} strokeOpacity={0.4} strokeWidth={2} strokeDasharray="5 4" />
      {[0, 1].map(i => <rect key={i} x={w * (0.12 + i * 0.5)} y={h * 0.4} width={w * 0.26} height={Math.max(3, h * 0.08)} rx={2} fill={INK} opacity={0.35} />)}
      <circle cx={w / 2} cy={-1} r={Math.max(5, w * 0.035)} fill={BRASS} stroke={BRASS_D} strokeWidth={1.5} />
    </g>
  );
};

export const S0601: React.FC = () => {
  const S = useS();
  // each object lit on its line, then settling; at the end the lights go down, all but the tickets
  const down = S.on('carries', 70) ? smooth(S.lin('carries', 50, 70)) : 0;
  const act = CUES.map((c, i) => {
    const on = S.ease(c, 14);
    const next = i < CUES.length - 1 ? S.ease(CUES[i + 1], 18) : 0;
    return on * (1 - 0.45 * next);
  });
  const lit = (i: number) => lerp(lerp(0.32, 1, act[i]), 0.16, down);
  const tixLit = (i: number) => Math.max(lit(i), lerp(0.32, 1, Math.max(act[i], down)));
  const wall = lerp(0.3, 0.1, down);
  const br = (b: number): React.CSSProperties => ({filter: `brightness(${b.toFixed(3)})`});
  const flipB = S.on('tx') ? smooth(S.lin('tx', 18, 6)) : 0;
  const slipGlow = S.on('plainone') ? S.ease('plainone', 8) * (1 - S.ease('carries', 10)) : 0;
  const crateGlow = S.on('carries') ? S.ease('carries', 8) * (1 - down) : 0;
  const [c1, c2, c3, c4, c5] = COLS;
  return (<>
    <H at="so" color={C.teal}>Behind a pointer</H>
    <Svg>
      <g style={br(1)}><PigeonWall x={-30} y={232} cols={11} rows={2} cw={180} ch={190} lit={wall} tix={1} /></g>
      <Counter y={640} depth={80} apron={40} lit={lerp(0.55, 0.22, down)} />
    </Svg>
    {/* warm pools of light under the lit object */}
    {COLS.map((x, i) => <div key={i} style={{position: 'absolute', inset: 0, opacity: act[i] * (1 - down), background: `radial-gradient(240px 260px at ${x}px ${BASE - 90}px, rgba(255,214,150,0.22), transparent 70%)`}} />)}
    <Svg>
      {/* 1 newtype: the cutting table's slot, the Millimeters ticket seated in it */}
      <g style={br(tixLit(0))}><UnitTicket x={c1} y={BASE} kind="mm" sc={0.85} /></g>
      <g style={br(lit(0))}>
        <rect x={c1 - 92} y={BASE - 80} width={184} height={80} rx={8} fill={BRASS} stroke={BRASS_D} strokeWidth={3} />
        <rect x={c1 - 92} y={BASE - 80} width={184} height={12} rx={6} fill={lt(BRASS, 0.35)} />
        <rect x={c1 - 34} y={BASE - 80} width={68} height={6} fill="#120f0c" />
      </g>
      {/* 2 alias: one hill, three flags */}
      <g style={br(lit(1))}>
        <path d={`M${c2 - 160},${BASE} Q${c2 - 60},${BASE - 140} ${c2},${BASE - 84} Q${c2 + 70},${BASE - 120} ${c2 + 160},${BASE} Z`} fill="#5d6b3c" stroke="#38401f" strokeWidth={3} />
        <path d={`M${c2 - 110},${BASE - 40} Q${c2 - 40},${BASE - 110} ${c2},${BASE - 74}`} stroke={lt('#5d6b3c', 0.3)} strokeWidth={4} fill="none" opacity={0.7} />
        <Flag x={c2 - 14} y={BASE - 92} top={[c2 - 4, BASE - 240]} t="Kilometers" c={C.teal} left />
        <Flag x={c2 - 18} y={BASE - 88} top={[c2 - 40, BASE - 150]} t="i32" c="#7fd3c7" left />
        <Flag x={c2 + 6} y={BASE - 86} top={[c2 + 44, BASE - 196]} t="Miles" c="#3f9e92" />
      </g>
      {/* 3 never: a bare shelf, its plate reading ! */}
      <g style={br(lit(2))}>
        <rect x={c3 - 120} y={BASE - 170} width={240} height={170} rx={6} fill={WOOD} stroke={WOOD_DD} strokeWidth={3} />
        <rect x={c3 - 104} y={BASE - 154} width={208} height={140} fill={WOOD_DD} />
        <rect x={c3 - 104} y={BASE - 154} width={208} height={20} fill="#000" opacity={0.35} />
        <rect x={c3 - 112} y={BASE - 16} width={224} height={12} fill={WOOD_L} />
        <Plate cx={c3} cy={BASE - 170} t="!" sc={0.8} />
      </g>
      {/* 4 no fixed size: the balloon on its ticket (it turns over on "trait objects") */}
      <g style={br(lit(3))}>
        <path d={`M${c4},${BASE - 196} C${c4 - 16},${BASE - 160} ${c4 + 16},${BASE - 130} ${c4},${BASE - 96}`} stroke="#e7dcc2" strokeWidth={3} fill="none" />
        <ellipse cx={c4} cy={BASE - 270} rx={64} ry={74} fill={STRC} stroke={dk(STRC, 0.45)} strokeWidth={3} />
        <ellipse cx={c4 - 22} cy={BASE - 300} rx={16} ry={24} fill="#fff" opacity={0.35} />
        <path d={`M${c4 - 9},${BASE - 192} L${c4 + 9},${BASE - 192} L${c4},${BASE - 202} Z`} fill={dk(STRC, 0.3)} />
      </g>
      <g style={br(tixLit(3))}><MiniTicket x={c4 - 110} y={BASE - 96} w={220} h={90} flip={flipB} /></g>
      {/* 5 functions: a plain one as a slip; closures boxed with tickets */}
      <g style={br(lit(4))}>
        {[0, 1].map(i => { const x = c5 - 140 + i * 146; return <g key={i}>
          <path d={`M${x + 120},${BASE - 96} L${x + 134},${BASE - 108} L${x + 134},${BASE - 12} L${x + 120},${BASE} Z`} fill={WOOD_D} stroke={WOOD_DD} strokeWidth={2} />
          <path d={`M${x},${BASE - 96} L${x + 14},${BASE - 108} L${x + 134},${BASE - 108} L${x + 120},${BASE - 96} Z`} fill={WOOD_L} stroke={WOOD_DD} strokeWidth={2} />
          <rect x={x} y={BASE - 96} width={120} height={96} fill={WOOD} stroke={crateGlow > 0 ? mix(WOOD_DD, C.teal, crateGlow) : WOOD_DD} strokeWidth={2 + 3 * crateGlow} />
          <line x1={x} y1={BASE - 64} x2={x + 120} y2={BASE - 64} stroke={WOOD_DD} strokeWidth={2} /><line x1={x} y1={BASE - 32} x2={x + 120} y2={BASE - 32} stroke={WOOD_DD} strokeWidth={2} />
        </g>; })}
      </g>
      <g style={br(tixLit(4))}>{[0, 1].map(i => <MiniTicket key={i} x={c5 - 130 + i * 146} y={BASE - 76} w={100} h={46} flip={1} />)}</g>
    </Svg>
    {/* the slip: a plain function as a pointer */}
    <div style={{position: 'absolute', left: c5 - 128, top: BASE - 210, transform: 'rotate(-4deg)', filter: `brightness(${lit(4).toFixed(3)}) drop-shadow(0 8px 10px rgba(0,0,0,0.45))${slipGlow > 0 ? ` drop-shadow(0 0 ${6 * slipGlow}px ${C.gold}) drop-shadow(0 0 ${3 * slipGlow}px ${C.gold})` : ''}`}}>
      <div style={{padding: '8px 18px 9px 22px', background: PAPER, borderRadius: '4px 10px 10px 4px', fontFamily: mono, fontSize: 24, fontWeight: 700, color: INK, whiteSpace: 'pre',
        clipPath: 'polygon(0 6%, 6% 0, 100% 0, 100% 100%, 5% 100%, 0 92%, 3% 80%, 0 66%, 4% 52%, 0 38%, 3% 24%)'}}>fn(i32) -&gt; i32</div>
    </div>
    {/* the five lines */}
    {CAPS.map(([k, g], i) => { const o = S.ease(CUES[i], 12, 4); return o > 0 ? (
      <div key={i} style={{position: 'absolute', left: COLS[i] - 180, top: 808, width: 360, textAlign: 'center', opacity: o, transform: `translateY(${(1 - o) * 14}px)`}}>
        <div style={{fontFamily: mono, fontSize: 32, fontWeight: 700, color: C.gold, lineHeight: 1.3}}>{k}</div>
        <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.text, lineHeight: 1.3}}>{g}</div>
      </div>) : null; })}
  </>);
};
