// Chapter 1, what logic means: slides 2-1 (two kinds of code), 2-2 (same note, every time), 3-1 (kites that can't cross).
import React from 'react';
import {linearGradientTint} from '@remotion/effects/linear-gradient-tint';
import {C, FONT, MONO, rgba, useS, In, T, Svg, Arrow} from '../kit';
import {Fx} from '../fx';
import {Src, Pane, Txt, Title, Cap, Note, geo, ly, panelH, paint, WASH, mix, clamp01, bell} from '../pat';

export const LOGIC_ADD = [{t: '#[logic]'}, {t: 'fn logic_add(x: Int, y: Int) -> Int {'}, {t: '    x + y'}, {t: '}'}];
const ADD_ONE = [{t: '#[requires(x < i32::MAX)]', spec: true}, {t: '#[ensures(result@ == logic_add(x@, 1))]', spec: true}, {t: 'pub fn add_one(x: i32) -> i32 {'}, {t: '    x + 1'}, {t: '}'}];
const ALL_ONES = [{t: '#[logic]'}, {t: 'fn all_ones(s: Seq<i32>) -> bool {'}, {t: '    pearlite! {'}, {t: '        forall<i: Int> i >= 0 && i < s.len() ==> s[i]@ == 1'}, {t: '    }'}, {t: '}'}];
const MAKE_ONES = [{t: '#[ensures(all_ones(result@))]', spec: true}, {t: '#[ensures(result@.len() == n@)]', spec: true}, {t: 'pub fn make_ones(n: usize) -> Vec<i32> {'}, {t: '    creusot_std::vec![1; n]'}, {t: '}'}];

// ---------------------------------------------------------------- 2-1 · two kinds of code
export const S0101: React.FC = () => {
  const S = useS();
  const LX = 100, LY = 210, LW = 760, LS = 24;
  const sweep = S.ease('wash', 30);
  const h = panelH(LS, LOGIC_ADD.length, true);
  const g = geo(LS, true);
  return (
    <>
      <Title at="left">What #[logic] means</Title>
      <Src x={LX} y={LY} w={LW} s={LS} title="logic_add" at="left" lines={LOGIC_ADD} />
      {/* the lilac wash sweeps in from the left: proof-only code */}
      {sweep > 0.005 ? (
        <Fx x={LX} y={LY} w={LW} h={h} effects={[linearGradientTint({start: [0, 0.5], end: [1, 0.5], startColor: '#b39dff', endColor: '#6f5ccc', amount: 0.42})]}
          style={{WebkitMaskImage: `linear-gradient(90deg, black ${sweep * 100 - 6}%, transparent ${sweep * 100 + 6}%)`, maskImage: `linear-gradient(90deg, black ${sweep * 100 - 6}%, transparent ${sweep * 100 + 6}%)`}}>
          <Src x={0} y={0} w={LW} s={LS} title="logic_add" static_ lines={LOGIC_ADD} />
        </Fx>
      ) : null}
      <In at="wash" d={20} x={LX} y={LY + h + 14} from="fade"><T s={26} w={700} c={C.violet}>logic: only for proofs, never compiled</T></In>
      <Src x={1000} y={LY} w={820} s={LS} title="add_one" at="right" lines={ADD_ONE} hl={[{at: 'thread', a: 2, b: 2, c: C.violet}]} />
      <In at="right" d={10} x={1000} y={LY + panelH(LS, ADD_ONE.length, true) + 14} from="fade"><T s={26} w={700} c={C.blue}>program code: compiled and run</T></In>
      <Svg><Arrow x1={994} y1={LY + ly(LS, 1) + g.lh / 2} x2={LX + LW + 10} y2={LY + ly(LS, 1) + g.lh / 2} at="thread" color={C.violet} w={4} bend={-30} /></Svg>
      <Src x={100} y={600} w={860} s={20} wash title="all_ones" at="pair" lines={ALL_ONES} />
      <Src x={1000} y={600} w={820} s={20} title="make_ones" at="pair" d={8} lines={MAKE_ONES} />
    </>
  );
};

// ---------------------------------------------------------------- 2-2 · same note, every time
const Fork: React.FC<{x: number; y: number; ring: number}> = ({x, y, ring}) => {
  const wob = Math.sin(ring * 40) * 3 * ring;
  return (
    <g transform={`translate(${x},${y})`}>
      <path d={`M${-34 + wob},0 L${-34 + wob},220 Q${-34},270 0,270 Q34,270 ${34 - wob},220 L${34 - wob},0`} fill="none" stroke="#c9ced8" strokeWidth={16} strokeLinecap="round" />
      <line x1={0} y1={270} x2={0} y2={390} stroke="#c9ced8" strokeWidth={18} strokeLinecap="round" />
      {[1, 2, 3].map(k => (
        <path key={k} d={`M${60 + k * 26},${60} Q${80 + k * 34},${110} ${60 + k * 26},${160}`} fill="none" stroke={rgba(C.violet, 0.8 * ring * (1 - k * 0.2))} strokeWidth={4} strokeLinecap="round" />
      ))}
      {[1, 2, 3].map(k => (
        <path key={'l' + k} d={`M${-60 - k * 26},${60} Q${-80 - k * 34},${110} ${-60 - k * 26},${160}`} fill="none" stroke={rgba(C.violet, 0.8 * ring * (1 - k * 0.2))} strokeWidth={4} strokeLinecap="round" />
      ))}
    </g>
  );
};

export const S0102: React.FC = () => {
  const S = useS();
  // three strikes: two with (2, 3), one with (-7, 40)
  const hits = [S.at('pure', 8), S.at('pure', 44), S.at('total', 10)];
  const ring = Math.max(...hits.map(h => (S.f >= h ? Math.max(0, 1 - (S.f - h) / 30) : 0)));
  const last = hits.filter(h => S.f >= h).length;
  const input = last >= 3 ? 'logic_add(-7, 40)' : 'logic_add(2, 3)';
  const note = last >= 3 ? '33' : '5';
  const FX = 1250, FY = 260;
  return (
    <>
      <Title at="fork">Pure and total</Title>
      <Src x={100} y={260} w={760} s={24} wash title="logic_add" at="fork" lines={LOGIC_ADD} />
      <Svg>{S.on('fork') ? <g opacity={S.lin('fork', 12)}><Fork x={FX} y={FY} ring={ring} /></g> : null}</Svg>
      {last > 0 ? (
        <div style={{position: 'absolute', left: 1430, top: 420, fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.text, padding: '8px 18px', borderRadius: 12, background: '#111318', border: `2px solid ${C.line}`, whiteSpace: 'nowrap'}}>{paint(input, 'in')}</div>
      ) : null}
      {last > 0 ? (
        <div style={{position: 'absolute', left: FX - 70, top: FY - 120, width: 140, textAlign: 'center', fontFamily: MONO, fontSize: 64, fontWeight: 700, color: C.violet, opacity: 0.4 + 0.6 * Math.max(ring, 0.5)}}>{note}</div>
      ) : null}
      {last >= 2 && last < 3 ? <div style={{position: 'absolute', left: FX + 80, top: FY - 100, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.green}}>same input, same note</div> : null}
      <Cap at="pure" d={10} y={760} c={C.text}>pure: no effects, the same answer every time</Cap>
      <Cap at="total" d={10} y={820} c={C.violet}>total: always an answer, for every input</Cap>
    </>
  );
};

// ---------------------------------------------------------------- 3-1 · kites that can't cross
type KiteP = {sx: number; sy: number; kx: number; ky: number; label: string; stake: string; p: number; snap?: number; c?: string};
const Kite: React.FC<KiteP> = ({sx, sy, kx, ky, label, stake, p, snap = 0, c = C.violet}) => {
  if (p <= 0) return null;
  const x = mix(sx, kx, p), y = mix(sy, ky, p);
  const mx = (sx + x) / 2, my = (sy + y) / 2;
  const fall = snap * 140;
  return (
    <g>
      {snap <= 0 ? <path d={`M${sx},${sy} Q${mx},${my + 40 * (1 - p)} ${x},${y + 36}`} fill="none" stroke={rgba(C.text, 0.75)} strokeWidth={2.5} />
        : <>
          <path d={`M${sx},${sy} Q${(sx + mx) / 2},${(sy + my) / 2 + 60 * snap} ${mx - 10},${my + fall}`} fill="none" stroke={rgba(C.text, 0.6)} strokeWidth={2.5} />
          <path d={`M${x},${y + 36 + fall * 0.5} Q${(x + mx) / 2},${(y + my) / 2 + 50 * snap + fall * 0.5} ${mx + 10},${my + fall * 0.8}`} fill="none" stroke={rgba(C.text, 0.6)} strokeWidth={2.5} />
        </>}
      <g transform={`translate(${x},${y + fall * 0.55}) rotate(${snap * 35})`} opacity={1 - snap * 0.5}>
        <polygon points="0,-40 30,0 0,40 -30,0" fill={rgba(c, 0.35)} stroke={c} strokeWidth={3} />
        <line x1={0} y1={-40} x2={0} y2={40} stroke={c} strokeWidth={1.5} />
        <line x1={-30} y1={0} x2={30} y2={0} stroke={c} strokeWidth={1.5} />
        <text x={0} y={-52} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={24} fontWeight={700}>{label}</text>
      </g>
      <rect x={sx - 6} y={sy - 4} width={12} height={34} rx={3} fill="#8a6a4a" />
      <text x={sx} y={sy + 62} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={22} fontWeight={700}>{stake}</text>
    </g>
  );
};

export const S0103: React.FC = () => {
  const S = useS();
  const k1 = S.ease('fields', 26, 10), k2 = S.ease('fields', 26, 22);
  const k3 = S.ease('snap1', 26), s3 = S.ease('snap1', 16, 30);
  const k4 = S.ease('snap2', 26), s4 = S.ease('snap2', 16, 30);
  return (
    <>
      <Title at="fields">Logic calls logic</Title>
      <In at="fields" x={100} y={200} from="fade">
        <div style={{position: 'absolute', left: 0, top: 0, width: 780, height: 540, borderRadius: 30, background: `${WASH}, ${rgba('#2a2440', 0.6)}`, border: `2px solid ${rgba(C.violet, 0.55)}`}} />
        <div style={{position: 'absolute', left: 24, top: 16, fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.violet, whiteSpace: 'nowrap'}}>logic</div>
        <div style={{position: 'absolute', left: 940, top: 0, width: 780, height: 540, borderRadius: 30, background: rgba('#25303a', 0.6), border: `2px solid ${rgba(C.blue, 0.45)}`}} />
        <div style={{position: 'absolute', left: 964, top: 16, fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.blue, whiteSpace: 'nowrap'}}>program</div>
      </In>
      <Svg>
        <Kite sx={260} sy={640} kx={420} ky={330} label="logic_add" stake="all_ones" p={k1} />
        <Kite sx={1200} sy={640} kx={1400} ky={330} label="push" stake="main" p={k2} c={C.blue} />
        <Kite sx={700} sy={640} kx={1220} ky={430} label="v.len()" stake="x" p={k3 * (S.on('snap1', 30) ? 0.62 : 1)} snap={s3} c={C.blue} />
        <Kite sx={1640} sy={640} kx={760} ky={460} label="x(…)" stake="y" p={k4 * (S.on('snap2', 30) ? 0.6 : 1)} snap={s4} />
      </Svg>
      <Pane x={100} y={790} w={1720} at="snap1" d={26} term title="impure_functions.rs · the compiler's errors">
        <Txt s={23} lines={[{t: 'error: called program function `std::vec::Vec::<T, A>::len` in logic context', c: C.red, w: 700}, {t: 'error: called logic function `x` in program context', c: C.red, w: 700, at: S.at('snap2', 26)}]} />
      </Pane>
      <Note x={100} y={985} at="snap1" d={30}>tests/should_fail/impure_functions.rs</Note>
    </>
  );
};
