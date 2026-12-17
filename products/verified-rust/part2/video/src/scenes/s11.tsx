// Scenes for section 11: Vec and its view
import React from 'react';
import {C, rgba, useS, H, Svg} from '../kit';
import {CodeCard, Ln} from '../verus';
import {Illus} from '../fx';
import {Strip, Abs, txt, mono, lerp, MBox} from '../motifs';

export const VEC_LINES: Ln[] = [
  {t: 'fn test_vec2() {', m: 'e'},
  {t: '    let mut v: Vec<u32> = Vec::new();', m: 'e'},
  {t: '    v.push(0);', m: 'e'},
  {t: '    v.push(10);', m: 'e'},
  {t: '    v.push(20);', m: 'e'},
  {t: '    v.push(30);', m: 'e'},
  {t: '    v.push(40);', m: 'e'},
  {t: '    v.set(2, 21);', m: 'e'},
  {t: '    assert(v@ =~= seq![0, 10, 21, 30, 40]);', m: 'p'},
  {t: '    assert(v@[2..4] =~= seq![21, 30]);', m: 'p'},
  {t: '}', m: 'e'},
];

/** A row of Vec cells (HTML) with a pointer box and spare capacity; a shadow row on the floor below. */
const VecRow: React.FC<{x: number; y: number; vals: (number | null)[]; cap: number; o?: number; hot?: number; cw?: number}> = ({x, y, vals, cap, o = 1, hot = -1, cw = 96}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 70, height: 70, boxSizing: 'border-box', border: `3px solid ${C.blue}`, borderRadius: 8, background: rgba(C.blue, 0.2), display: 'flex', alignItems: 'center', justifyContent: 'center', ...mono(26, C.text, 700)}}>ptr</div>
    {Array.from({length: cap}, (_, i) => {
      const v = vals[i];
      const has = v !== null && v !== undefined;
      return <div key={i} style={{position: 'absolute', left: 90 + i * cw, top: 0, width: cw, height: 70, boxSizing: 'border-box', border: `2px ${has ? 'solid' : 'dashed'} ${has ? C.blue : rgba(C.slate, 0.6)}`, background: i === hot ? rgba(C.gold, 0.3) : has ? rgba(C.blue, 0.14) : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', ...mono(28, C.text, 700)}}>{has ? v : ''}</div>;
    })}
  </div>
);
const Shadow: React.FC<{x: number; y: number; vals: (number | null)[]; o?: number; hot?: number; cw?: number}> = ({x, y, vals, o = 1, hot = -1, cw = 96}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o}}>
    {vals.map((v, i) => v === null ? null : (
      <div key={i} style={{position: 'absolute', left: 90 + i * cw, top: 0, width: cw, height: 60, boxSizing: 'border-box', borderRadius: 4, background: i === hot ? rgba(C.gold, 0.4) : rgba(C.violet, 0.35), border: `2px solid ${rgba(C.violet, 0.8)}`, transform: 'skewX(-24deg)', display: 'flex', alignItems: 'center', justifyContent: 'center', ...mono(26, C.text, 700)}}><span style={{display: 'inline-block', transform: 'skewX(24deg)', color: C.text}}>{v}</span></div>
    ))}
  </div>
);

/** Animation S11-1: a Vec row under a lamp casts its view, a Seq, as a shadow on the floor. */
export const F33: React.FC = () => {
  const S = useS();
  const RX = 1000, RY = 370, FY = 620;
  const pushed = S.on('17.0s');
  const two = S.on('s4');
  const set21 = S.on('20.1s'), sh21 = S.on('21.4s');
  const vals: (number | null)[] = [0, 10, set21 ? 21 : 20, 30, pushed ? 40 : null, null, null];
  const shv: (number | null)[] = [0, 10, sh21 ? 21 : 20, 30, pushed ? 40 : null];
  const rowO = S.lin('8.0s', 12) * (1 - S.lin('s4', 10));
  const lamp = S.on('12.0s') ? S.lin('12.0s', 12) : 0;
  const twoO = two ? S.lin('s4', 12) : 0;
  const reach = S.ease('28.6s', 18);
  const grey = S.lin('38.2s', 12);
  return (
    <>
      <H color={C.blue}>Vec and its view</H>
      <CodeCard x={100} y={250} w={760} s={22} gut lines={VEC_LINES} hl={[{at: '20.1s', a: 8, b: 8, c: C.gold, until: 's3'}, {at: '23.2s', a: 9, b: 10, c: C.gold, until: 's4'}]} />
      {S.on('5.0s') ? <MBox x={420} y={250 + 13 + 2 * 22 * 1.45 - 4} o={S.lin('5.0s', 10)} c={C.violet} s={22} t="ensures v@ == old(v)@.push(x)" /> : null}
      {S.on('5.0s') ? <MBox x={420} y={250 + 13 + 7 * 22 * 1.45 - 4} o={S.lin('5.0s', 10)} c={C.violet} s={22} t="ensures v@ == old(v)@.update(i, a)" /> : null}
      {/* lamp and floor */}
      <Svg>
        {lamp > 0 ? (
          <g opacity={lamp * (1 - twoO * 0)}>
            <path d={`M1330,232 L1370,232 L1390,262 L1310,262 Z`} fill={C.gold} />
            <path d={`M1310,262 L1390,262 L1800,${FY + 70} L940,${FY + 70} Z`} fill={rgba(C.gold, 0.06)} />
          </g>
        ) : null}
        <line x1={940} y1={FY + 80} x2={1840} y2={FY + 80} stroke={rgba(C.slate, 0.7)} strokeWidth={3} opacity={S.lin('8.0s', 12)} />
        {two && S.on('28.6s') ? (
          <g opacity={reach}>
            <line x1={RX + 90 + 2 * 96 + 48} y1={RY - 70} x2={RX + 90 + 2 * 96 + 48} y2={lerp(RY - 70, FY + 40, reach)} stroke={C.red} strokeWidth={5} strokeDasharray="10 8" />
            <text x={RX + 90 + 2 * 96 + 62} y={RY - 40} textAnchor="start" fill={C.red} fontFamily="JetBrains Mono, monospace" fontSize={26} fontWeight={700}>v[2]</text>
          </g>
        ) : null}
      </Svg>
      <VecRow x={RX} y={RY} vals={vals} cap={7} o={rowO} hot={set21 && !S.on('s3') ? 2 : -1} />
      {lamp > 0 ? <Shadow x={RX} y={FY} vals={shv} o={lamp * (1 - S.lin('s4', 10))} hot={sh21 && !S.on('s3') ? 2 : -1} /> : null}
      {S.on('8.0s') && !two ? <Abs x={RX} y={RY - 46} o={rowO}><span style={mono(26, C.blue, 700)}>v : Vec&lt;u32&gt;</span><span style={txt(24, 600, C.dim)}>   in memory, with spare capacity</span></Abs> : null}
      {lamp > 0 && !two ? <Abs x={RX} y={FY + 96} o={lamp}><span style={mono(26, C.violet, 700)}>v@ : Seq&lt;u32&gt;</span><span style={txt(24, 600, C.dim)}>   the view</span></Abs> : null}
      {S.on('23.2s') && !two ? (
        <>
          <div style={{position: 'absolute', left: RX + 90 + 2 * 96 - 14, top: FY - 18, width: 2 * 96, height: 12, borderTop: `4px solid ${C.gold}`, borderLeft: `4px solid ${C.gold}`, borderRight: `4px solid ${C.gold}`, opacity: S.lin('23.2s', 8)}} />
          <Abs x={RX + 90} y={FY + 150} o={S.lin('23.2s', 10)}><span style={mono(26, C.gold, 700)}>v@[2..4] =~= seq![21, 30]</span></Abs>
        </>
      ) : null}
      {/* the two-element vector */}
      {two ? (
        <>
          <VecRow x={RX} y={RY} vals={[0, 5, null]} cap={3} o={twoO} />
          <Shadow x={RX} y={FY} vals={[0, 5]} o={twoO} />
          <Abs x={RX} y={RY - 46} o={twoO}><span style={mono(26, C.blue, 700)}>v.len() == 2</span></Abs>
          {S.on('28.6s') ? <Abs x={RX + 90 + 2 * 96 + 100} y={FY + 10} o={reach}><span style={txt(24, 700, C.dim)}>no shadow here</span></Abs> : null}
          <MBox x={100} y={700} o={twoO} c={C.blue} s={24} t={<>let x = v[2];</>} />
          <div style={{position: 'absolute', left: 340, top: 700, width: 54, height: 46, borderRadius: 10, border: `2px solid ${grey > 0 ? C.slate : C.green}`, opacity: twoO, display: 'flex', alignItems: 'center', justifyContent: 'center', ...mono(26, grey > 0.5 ? C.dim : C.green, 700)}}>▶</div>
          {S.on('38.2s') ? <Abs x={410} y={706} o={grey}><span style={txt(24, 700, C.dim)}>nothing ran</span></Abs> : null}
        </>
      ) : null}
      <Illus x={1560} y={940} t="illustration" at="8.0s" />
      <Strip w={760} items={[
        {at: '25.3s', until: 's4', ok: 'verified'},
        {at: '31.4s', err: 'precondition not satisfied', src: '    let x = v[2];', caret: [12, 4], extra: [{t: '   = note: failed precondition', c: C.dim}]},
      ]} />
    </>
  );
};
