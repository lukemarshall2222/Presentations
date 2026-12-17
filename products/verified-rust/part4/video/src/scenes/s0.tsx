// Scenes for section 0: Cold open
import React from 'react';
import {C, M, FONT, MONO, In, H, Svg, Arrow, rgba, useS} from '../kit';
import {Results} from '../verus';
import {Illus} from '../fx';
import {Code, Mach, Lbl, Hand, Abs, lineTop, lerp, tx, mx, PENCIL, V} from '../motifs';
import {Mark} from '../verus';

const POW = ['spec fn pow(base: nat, exp: nat) -> nat', '    decreases exp,', '{', '    if exp == 0 { 1 } else { base * pow(base, (exp - 1) as nat) }', '}'];

// ---------------------------------------------------------------- F01 Three true facts
const FACTS = [
  {sig: 'proof fn fact1(x: int, y: int, z: int) {', a: '    assert(x * (y + z) == x * y + x * z);', c: 28},
  {sig: 'proof fn fact2(a: u32, b: u32) {', a: '    assert(a & b == b & a);', c: 14},
  {sig: 'proof fn fact3() {', a: '    assert(pow(2, 8) == 256);', c: 16},
];
const FY = [250, 425, 600];
export const F01: React.FC = () => {
  const S = useS();
  const NX = 980; // the hand-worked notes
  const rej = '21.4s';
  // the arcs of the distributive split
  const split = S.ease('4.9s', 16);
  const tt = [[0, 0, 0, 0], [0, 1, 0, 0], [1, 0, 0, 0], [1, 1, 1, 1]];
  const fold = (k: number) => S.on('15.8s', k * 9);
  return (
    <>
      <H color={C.teal}>Three true facts</H>
      <Illus x={1240} y={214} t="worked by hand: illustration" at="4.9s" />
      {FACTS.map((f, i) => {
        const fly = S.ease('s2', 14, i * 6);
        return (
          <React.Fragment key={i}>
            <Code x={100} y={FY[i]} w={850} s={24} at={i * 4} lines={[
              {t: f.sig, m: 'p'}, {t: f.a, m: 'p'},
              {t: '           ' + '^'.repeat(f.c) + ' assertion failed', c: M.bad, at: rej},
              {t: '}', m: 'p'},
            ]} />
            <Mark x={884} y={FY[i] + 8} s={44} kind="bad" at={rej} d={i * 3} />
            {fly > 0 && fly < 1 ? (
              <div style={{position: 'absolute', left: lerp(900, 1452, fly), top: lerp(FY[i] + 60, 510, fly) - 20, opacity: 1 - fly * 0.6, transform: `scale(${1 - 0.5 * fly})`}}>
                <span style={{...mx(24, C.bg, 700), background: C.teal, borderRadius: 8, padding: '4px 10px'}}>{`fact${i + 1}`}</span>
              </div>
            ) : null}
          </React.Fragment>
        );
      })}
      <Code x={100} y={792} w={930} s={22} at={12} lines={POW.map(t => ({t, m: 's' as const}))} />
      {/* 1: the bracket split */}
      <Hand x={NX} y={262} at="4.9s" s={32}><span style={{fontFamily: MONO, fontStyle: 'normal'}}>x(y + z)</span></Hand>
      {split > 0 ? (
        <Svg>
          <Arrow x1={NX + 10} y1={262} x2={NX + 48} y2={262} bend={-26} at="4.9s" color={PENCIL} w={3} dur={12} />
          <Arrow x1={NX + 10} y1={262} x2={NX + 116} y2={262} bend={-44} at="4.9s" d={4} color={PENCIL} w={3} dur={12} />
        </Svg>
      ) : null}
      <Hand x={NX} y={318} at="5.5s" s={32}><span style={{fontFamily: MONO, fontStyle: 'normal'}}>= xy + xz</span></Hand>
      {/* 2: the truth table */}
      <Lbl x={NX} y={428} at="10.6s" s={26} c={PENCIL} mono>{'a  b   a & b   b & a'}</Lbl>
      {tt.map((r, i) => (
        <Lbl key={i} x={NX} y={464 + i * 30} at={S.at('10.6s', 8 + i * 7)} s={26} c={PENCIL} mono>
          {`${r[0]}  ${r[1]}     ${r[2]}       ${r[3]}`}<span style={{color: M.ok}}>{'   ='}</span>
        </Lbl>
      ))}
      {/* 3: eight 2s folding pairwise */}
      <Lbl x={NX} y={606} at="13.9s" s={28} c={PENCIL} mono>{'2  2  2  2  2  2  2  2'}</Lbl>
      {fold(0) ? <Lbl x={NX + 25} y={646} at={S.at('15.8s')} s={28} c={PENCIL} mono>{'4     4     4     4'}</Lbl> : null}
      {fold(1) ? <Lbl x={NX + 75} y={686} at={S.at('15.8s', 9)} s={28} c={PENCIL} mono>{'16          16'}</Lbl> : null}
      {S.on('15.8s', 18) ? <Lbl x={NX + 165} y={726} at={S.at('15.8s', 18)} s={30} c={C.text} mono w={700}>{'256'}</Lbl> : null}
      {/* the machine */}
      <Mach x={1490} y={420} at={10} ledgeW={90} busy={['s2', rej]} glow={S.on('s2') && !S.on(rej) ? 1 : 0} />
      <Lbl x={1460} y={340} at={10} s={26} c={C.dim}>Verus + Z3</Lbl>
      {S.on(rej) ? (
        <In at={rej} d={6} x={1180} y={830}><Results v={2} e={3} s={24} /></In>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- F02 Each has its own tool
type Prof = (y: number, h: number) => number;
const PROF: Prof[] = [
  (y, h) => 9 + 8 * Math.sin((y / h) * Math.PI * 4),
  (y, h) => (Math.floor(y / (h / 5)) % 2 === 0 ? 17 : 3),
  (y, h) => 3 + 14 * Math.floor(y / (h / 4)) / 3,
];
const profPts = (f: Prof, x0: number, y0: number, h: number, sign = -1) => {
  const pts: string[] = [];
  for (let k = 0; k <= 160; k++) { const y = (k / 160) * h; pts.push(`${x0 + sign * f(y, h)},${y0 + y}`); }
  return pts;
};
const TABS = ['by (nonlinear_arith)', 'by (bit_vector)', 'by (compute)'];
export const F02: React.FC = () => {
  const S = useS();
  const X = 920, Y = 260, s = 26, lh = s * 1.45;
  const seat = ['s1', 's2', 's3'];
  const green = ['5.5s', '8.6s', '11.6s'];
  const lift = S.ease('14.3s', 10) * 12;
  const dimR = 1 - 0.72 * S.ease('s5', 16);
  return (
    <>
      <div style={{opacity: dimR}}>
        <H color={C.teal}>Each has its own tool</H>
        <Code x={100} y={Y} w={X - 100} s={s} lines={[
          {t: 'proof fn three_true_facts(x: int, y: int, z: int,', m: 'p'},
          {t: '                          a: u32, b: u32) {', m: 'p'},
          {t: '    assert(x * (y + z) == x * y + x * z);', m: 'p'},
          {t: '    assert(a & b == b & a);', m: 'p'},
          {t: '    assert(pow(2, 8) == 256);', m: 'p'},
          {t: '}', m: 'p'},
        ]} />
        <Svg>
          {[0, 1, 2].map(i => {
            const top = lineTop(Y, s, i + 2) + 3, h = lh - 6;
            const pts = profPts(PROF[i], X, top, h);
            return (
              <g key={i}>
                <polygon points={[`${X + 2},${top}`, ...pts, `${X + 2},${top + h}`].join(' ')} fill={C.bg} />
                <polyline points={pts.join(' ')} fill="none" stroke={C.dim} strokeWidth={2} />
              </g>
            );
          })}
        </Svg>
        {[0, 1, 2].map(i => {
          const p = S.ease(seat[i], 18, i === 0 ? S.at('3.9s') - S.at('s1') : 0);
          if (!S.on(seat[i])) return null;
          const top = lineTop(Y, s, i + 2) + 3, h = lh - 6, W = 360;
          const off = lerp(260, 0, p) + lift;
          const pts = profPts(PROF[i], 0, 0, h);
          return (
            <div key={i} style={{position: 'absolute', left: X + off, top, width: W, height: h, opacity: Math.min(1, p * 2)}}>
              <svg width={W + 20} height={h} style={{position: 'absolute', left: -20, top: 0, overflow: 'visible'}}>
                <polygon points={[`${20 + 1},0`, ...pts.map(q => { const [a, b] = q.split(','); return `${20 + +a},${b}`; }), `${20 + 1},${h}`].join(' ')} fill={C.teal} />
              </svg>
              <div style={{position: 'absolute', left: 0, top: 0, width: W, height: h, background: C.teal, borderRadius: '0 8px 8px 0', ...mx(24, C.bg, 700), lineHeight: `${h}px`, paddingLeft: 10, boxSizing: 'border-box'}}>{TABS[i]}</div>
            </div>
          );
        })}
        {[0, 1, 2].map(i => {
          const y = lineTop(Y, s, i + 2) - 2;
          return S.on(green[i])
            ? <Mark key={i} x={X + 392} y={y} s={42} kind="ok" at={green[i]} />
            : <Mark key={i} x={X + 392} y={y} s={42} kind="bad" at={4} />;
        })}
        <In at="11.6s" d={4} x={100} y={Y + 6 * lh + 40}><Results v={5} e={0} s={24} /></In>
        <Lbl x={1400} y={250} at="s4" s={26} c={C.dim} w={700} style={{letterSpacing: 2, textTransform: 'uppercase'}}>the plan</Lbl>
        {[['find the gap', '19.8s', C.gold], ['hand it over', '21.9s', C.teal], ['when it’s slow', '24.6s', C.amber]].map(([t, k, c], i) => (
          <In key={i} at={k} x={1400} y={300 + i * 130} w={420} h={110} from="right">
            <div style={{boxSizing: 'border-box', width: '100%', height: '100%', borderRadius: 18, border: `2.5px solid ${c}`, background: rgba(c, 0.12), display: 'flex', alignItems: 'center', paddingLeft: 30, ...tx(38, 800, C.text)}}>{t}</div>
          </In>
        ))}
      </div>
      {S.on('s5') ? (
        <div style={{position: 'absolute', left: 0, width: 1920, top: 700, textAlign: 'center', ...tx(124, 800, C.text), lineHeight: 1}}>
          <span style={{opacity: S.lin('s5', 10)}}>True</span>
          <span style={{opacity: S.lin('26.6s', 12), color: '#8d93a0'}}> but unproved</span>
        </div>
      ) : null}
    </>
  );
};
