// Scenes for section 1: The bell
import React from 'react';
import {C, FONT, MONO, H, Svg, Card, Ring, In, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {Ax, X, Y, fpath, apath, Shore, Lamp, Pool, Probe, Read, Lbl, mx, Fr, lerp, bell} from '../motifs';

// ---------------------------------------------------------------- F03 The bell
export const F03: React.FC = () => {
  const S = useS();
  const a: Ax = {x0: 120, x1: 1300, lo: -3.6, hi: 5.6, base: 760, k: 360};
  const f = (x: number) => bell(x, 0, 1);
  // the sounding line pays out knot by knot
  const keys = ['14.96s', '17.68s', '20.40s', '33.44s', '33.44s'];
  const reach = (n: number) => (n < 3 ? S.ease(keys[n], 18) : S.ease('33.44s', 24, (n - 3) * 14));
  let rope = 0;
  for (let n = 0; n < 5; n++) { const r = reach(n); if (r > 0) rope = n + r; }
  const knots = [1, 2, 3, 4, 5];
  const vals = ['0.61', '0.14', '0.011', '0.00034', '0.0000037'];
  const area = S.lin('25.76s', 18);
  const p2 = S.lin('9.84s', 10);
  return (
    <>
      <H color={C.gold}>The bell</H>
      <Svg>
        <Shore a={a} water={90} />
        {area > 0 ? <path d={apath(a, f, -3.6, 3.6)} fill={rgba(C.gold, 0.22 * area)} /> : null}
        <Pool a={a} m={0} s={1} c={C.blue} lo={-3.6} hi={3.6} fill={0.1} stroke={4} />
        <Lamp a={a} m={0} />
        {/* spread bracket */}
        {S.on('3.44s') ? <path d={`M${X(a, 0)},${a.base + 50} v12 H${X(a, 1)} v-12`} fill="none" stroke={C.text} strokeWidth={3} opacity={S.lin('3.44s', 10)} /> : null}
        {/* the knotted line */}
        {rope > 0 ? <line x1={X(a, 0)} y1={a.base - 4} x2={X(a, rope)} y2={a.base - 4} stroke="#cdb88f" strokeWidth={4} /> : null}
        {knots.map((k, i) => reach(i) >= 1 ? (
          <g key={k}>
            <circle cx={X(a, k)} cy={a.base - 4} r={8} fill="#cdb88f" stroke={C.bg} strokeWidth={2} />
            <line x1={X(a, k)} y1={a.base - 12} x2={X(a, k)} y2={Y(a, f(k))} stroke={rgba(C.text, 0.6)} strokeWidth={2} strokeDasharray="5 5" />
            <text x={X(a, k)} y={a.base + 36} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={24}>{k}s</text>
          </g>
        ) : null)}
        {S.on('12.72s') ? <Read x={X(a, 0)} y={Y(a, 1)} v="1" c={C.gold} o={S.lin('12.72s', 8)} dx={20} /> : null}
        {reach(0) >= 1 ? <Read x={X(a, 1)} y={Y(a, f(1))} v={vals[0]} c={C.gold} /> : null}
        {reach(1) >= 1 ? <Read x={X(a, 2)} y={Y(a, f(2))} v={vals[1]} c={C.gold} dy={-6} /> : null}
        {reach(2) >= 1 ? <Read x={X(a, 3)} y={Y(a, f(3))} v={vals[2]} c={C.gold} dx={-30} dy={-34} /> : null}
        {reach(3) >= 1 ? <Read x={X(a, 4)} y={Y(a, f(4))} v={vals[3]} c={C.gold} s={24} dx={-44} dy={-80} /> : null}
        {reach(4) >= 1 ? <Read x={X(a, 5)} y={Y(a, f(5))} v={vals[4]} c={C.gold} s={24} dx={-62} dy={-126} /> : null}
      </Svg>
      <Lbl at="1.12s" x={X(a, 0)} y={a.base + 6} center width={200} c={C.text} s={30} mono>{mx('m_h')}</Lbl>
      <Lbl at="3.44s" x={X(a, 1) + 14} y={a.base + 42} c={C.text} s={30} mono>{mx('s_h')}</Lbl>
      <Lbl at="22.88s" x={X(a, 3) - 110} y={a.base - 200} c={C.gold} s={28} w={700}>about 1 in 100</Lbl>
      {/* the formula, in two pieces */}
      <In at="7.36s" x={760} y={214} from="fade">
        <div style={{fontFamily: MONO, fontSize: 40, color: C.text, display: 'flex', alignItems: 'center', whiteSpace: 'nowrap'}}>
          <span>{mx('p_h = exp(−')}</span>
          <Fr n={mx('‖x − m_h‖^2')} d={<span style={{opacity: p2}}>{mx('2s_h^2')}</span>} c={rgba(C.text, p2)} />
          <span style={{opacity: p2}}>)</span>
        </div>
      </In>
      {/* not a density, never zero */}
      <Lbl at="30.16s" x={1360} y={300} c={C.text} s={30} mono>{'area = s√(2π) ≈ 2.51 s'}</Lbl>
      <Lbl at="30.16s" d={6} x={1360} y={346} c={C.gold} s={30} w={700}>not 1: not a density</Lbl>
      <Lbl at="42.32s" x={1360} y={420} c={C.text} s={30} w={700}>beyond 3s: negligible,</Lbl>
      <Lbl at="42.32s" x={1360} y={458} c={C.text} s={30} w={700}>not zero</Lbl>
      {/* seen from above */}
      {S.on('45.84s') ? (
        <In at="45.84s" x={1400} y={540} w={420} h={400} from="fade">
          <div style={{position: 'relative', width: 420, height: 400, borderRadius: 18, border: `2px solid ${rgba(C.line, 0.9)}`, background: '#0f1115', overflow: 'hidden'}}>
            <div style={{position: 'absolute', left: 210 - 180, top: 190 - 180, width: 360, height: 360, borderRadius: '50%', background: `radial-gradient(circle, ${rgba(C.gold, 0.95)} 0%, ${rgba(C.gold, 0.6)} 22%, ${rgba(C.gold, 0.14)} 45%, ${rgba(C.gold, 0.02)} 70%, transparent 100%)`}} />
            <svg width={420} height={400} style={{position: 'absolute', left: 0, top: 0}}>
              <circle cx={210} cy={190} r={60} fill="none" stroke={C.text} strokeWidth={2} strokeDasharray="6 6" />
              <line x1={210} y1={190} x2={270} y2={190} stroke={C.text} strokeWidth={3} />
              <ST2 />
            </svg>
            <div style={{position: 'absolute', left: 0, right: 0, bottom: 14, textAlign: 'center', fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.dim}}>in two dimensions</div>
          </div>
        </In>
      ) : null}
    </>
  );
};
const ST2: React.FC = () => (
  <text x={276} y={182} fill={C.text} fontFamily={MONO} fontSize={28} fontWeight={600}>s<tspan dy={8} fontSize={19}>h</tspan></text>
);

// ---------------------------------------------------------------- F04 Pause: how much is left?
export const F04: React.FC = () => {
  const S = useS();
  const a: Ax = {x0: 140, x1: 1200, lo: -1.5, hi: 2.5, base: 760, k: 400};
  const stones = S.ease('16.35s', 16);
  const hop = S.ease('16.35s', 30, 6);
  const arc = (x1: number, x2: number) => `M${X(a, x1)},${a.base - 14} Q${(X(a, x1) + X(a, x2)) / 2},${a.base - 110} ${X(a, x2)},${a.base - 14}`;
  return (
    <>
      <H color={C.gold}>Pause: how much is left?</H>
      <Svg>
        <Shore a={a} water={110} />
        <Pool a={a} m={0} s={0.5} c={C.blue} fill={0.14} stroke={4} />
        <Lamp a={a} m={0} />
        {S.on('2.56s') ? <path d={`M${X(a, 0)},${a.base + 18} v12 H${X(a, 0.5)} v-12`} fill="none" stroke={C.text} strokeWidth={3} opacity={S.lin('2.56s', 10)} /> : null}
        {S.on('4.08s') ? <>
          <Probe a={a} x={1} top={Y(a, 0.55)} drop={S.ease('4.08s', 14)} />
          <line x1={X(a, 0)} y1={a.base + 70} x2={lerp(X(a, 0), X(a, 1), S.ease('4.08s', 16, 4))} y2={a.base + 70} stroke={C.text} strokeWidth={3} />
          <line x1={X(a, 0)} y1={a.base + 60} x2={X(a, 0)} y2={a.base + 80} stroke={C.text} strokeWidth={3} />
          {S.ease('4.08s', 16, 4) >= 1 ? <line x1={X(a, 1)} y1={a.base + 60} x2={X(a, 1)} y2={a.base + 80} stroke={C.text} strokeWidth={3} /> : null}
        </> : null}
        {stones > 0 ? [0, 0.5].map(s0 => <rect key={s0} x={X(a, s0) + 6} y={a.base - 13} width={X(a, s0 + 0.5) - X(a, s0) - 12} height={13} rx={6} fill="#8d8a82" opacity={stones} />) : null}
        {hop > 0 ? <path d={`${arc(0, 0.5)} ${arc(0.5, 1)}`} fill="none" stroke={C.green} strokeWidth={3.5} strokeDasharray="1200" strokeDashoffset={1200 * (1 - hop)} /> : null}
        {S.on('s1') ? <Read x={X(a, 1)} y={Y(a, bell(1, 0, 0.5))} v="0.14" c={C.green} o={S.lin('s1', 8)} s={34} dy={-8} /> : null}
      </Svg>
      <Lbl at="2.56s" x={X(a, 0) - 20} y={a.base + 4} right width={300} c={C.text} s={28} mono>s = 0.5</Lbl>
      <Lbl at="4.08s" d={8} x={X(a, 1) + 18} y={a.base + 52} c={C.text} s={28} mono>distance 1.0</Lbl>
      <Lbl at="16.35s" d={10} x={X(a, 0.5)} y={a.base - 168} center width={300} c={C.green} s={28} w={700}>two spreads</Lbl>
      {S.on('7.92s') ? (
        <In at="7.92s" x={1290} y={380} w={520} from="fade">
          <Card color={C.gold} fill={false} pad={26}>
            <div style={{fontFamily: MONO, fontSize: 30, color: C.text}}>s = 0.5, distance 1.0:</div>
            <div style={{fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.gold, marginTop: 10}}>the unit outputs?</div>
          </Card>
        </In>
      ) : null}
      {S.on('17.71s') ? (
        <In at="17.71s" x={1290} y={590} w={520} from="fade">
          <Card color={C.green} fill={false} pad={26}>
            <div style={{fontFamily: MONO, fontSize: 32, color: C.text, display: 'flex', alignItems: 'center'}}>
              <Fr n={mx('1^2')} d="2 × 0.25" />
              <span style={{opacity: S.lin('21.87s', 10), display: 'inline-flex', alignItems: 'center'}}>&nbsp;=&nbsp;<Fr n="1" d="1/2" />&nbsp;= 2</span>
            </div>
            <div style={{fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.green, marginTop: 16, opacity: S.lin('24.55s', 10)}}>exp(−2) ≈ 0.135</div>
          </Card>
        </In>
      ) : null}
      <Ring x={1760} y={160} />
    </>
  );
};
