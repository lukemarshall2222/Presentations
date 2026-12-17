// Scenes for section 3: Fuel
import React from 'react';
import {pixelate} from '@remotion/effects/pixelate';
import {C, MONO, rgba, useS, H, Svg} from '../kit';
import {CodeCard, Z3} from '../verus';
import {Fx, Illus} from '../fx';
import {Strip, Abs, txt, mono, lerp, cl01, Gauge} from '../motifs';

type Sg = [string, string?];
const Line: React.FC<{segs: Sg[]; s?: number}> = ({segs, s = 30}) => (
  <span style={mono(s, C.text, 600)}>{segs.map((g, i) => <span key={i} style={{color: g[1] || C.text}}>{g[0]}</span>)}</span>
);

/** Animation S3-1: an inlined call opens and is gone; triangle keeps opening; fuel; the closed box pixelates. */
export const F06: React.FC = () => {
  const S = useS();
  const dimAB = 1 - 0.6 * S.lin('s3', 12);
  // row A: min
  const open = S.ease('7.9s', 14), gone = S.ease('10.7s', 14);
  const body: Sg[] = [['if ', '#d6a8e8'], ['a + 1 <= 5 { a + 1 } '], ['else', '#d6a8e8'], [' { 5 }']];
  // row B: triangle keeps opening
  const tStep = S.on('18.2s') ? 3 : S.on('15.8s') ? 2 : S.on('12.1s') ? 1 : 0;
  const G = C.gold, K = '#d6a8e8';
  const B: Sg[][] = [
    [['triangle(x)', C.violet]],
    [['if', K], [' x == 0 { 0 } '], ['else', K], [' { x + '], ['triangle(x - 1)', G], [' }']],
    [['if', K], [' x == 0 { 0 } '], ['else', K], [' { x + ('], ['if', K], [' x - 1 == 0 { 0 } '], ['else', K], [' { x - 1 + '], ['triangle(x - 2)', G], [' }) }']],
    [['if', K], [' x == 0 { 0 } '], ['else', K], [' { x + ('], ['if', K], [' x - 1 == 0 { 0 } '], ['else', K], [' { x - 1 + ('], ['if', K], [' x - 2 == 0 { 0 } '], ['else', K], [' { x - 2 + '], ['triangle(x - 3)', G], [' }) }) }']],
  ];
  const bIn = tStep ? S.ease(['12.1s', '15.8s', '18.2s'][tStep - 1], 12) : 1;
  // Z3 and gauge
  const gIn = S.lin('22.7s', 12);
  const tok = S.ease('25.0s', 16);
  const needle = lerp(0, 1, S.ease('27.4s', 14));
  // row C
  const opC = S.ease('30.2s', 14);
  const px = S.ease('34.5s', 30);
  const red = S.lin('37.4s', 8);
  return (
    <>
      <H color={C.slate}>Unfolding</H>
      {S.on('s1') ? (
        <div style={{position: 'absolute', left: 100, top: 270, opacity: S.lin('s1', 10) * dimAB, display: 'flex', alignItems: 'center', gap: 0}}>
          <span style={{...mono(34, C.violet, 700), opacity: 1 - gone, transform: `translate(${-open * 20}px, ${-gone * 30}px)`, display: 'inline-block'}}>min(</span>
          <span style={{display: 'inline-block', position: 'relative', ...mono(34, C.text, 600)}}>
            <span style={{opacity: 1 - open}}>a + 1, 5</span>
            <span style={{position: 'absolute', left: 0, top: 0, opacity: open, transform: `scaleX(${0.6 + 0.4 * open})`, transformOrigin: 'left'}}>{body.map((g, i) => <span key={i} style={{color: g[1] || C.text}}>{g[0]}</span>)}</span>
            <span style={{display: 'inline-block', width: open * 690}} />
          </span>
          <span style={{...mono(34, C.violet, 700), opacity: 1 - gone, transform: `translate(${open * 20}px, ${-gone * 30}px)`, display: 'inline-block'}}>)</span>
          {S.on('11.2s') ? <span style={{marginLeft: 40, opacity: S.lin('11.2s', 10), ...txt(28, 700, C.green)}}>✓ no calls left</span> : null}
        </div>
      ) : null}
      {S.on('s2') ? (
        <div style={{position: 'absolute', left: 100, top: 400, width: 1720, height: 70, overflow: 'hidden', opacity: S.lin('s2', 10) * dimAB, WebkitMaskImage: 'linear-gradient(90deg, black 85%, transparent 100%)', maskImage: 'linear-gradient(90deg, black 85%, transparent 100%)'}}>
          <div style={{position: 'absolute', left: 0, top: 8, whiteSpace: 'nowrap', opacity: bIn, transform: 'none'}}><Line segs={B[tStep]} s={30} /></div>
        </div>
      ) : null}
      {S.on('19.0s') ? <Abs x={100} y={482} o={S.lin('19.0s', 10) * dimAB}><span style={txt(28, 600, C.dim)}>It never finishes by itself.</span></Abs> : null}
      {/* the Z3 machine with its fuel gauge */}
      {S.on('s3') ? (
        <>
          <Z3 x={1530} y={560} s={0.9} at="s3" />
          <Svg>
            {gIn > 0 ? <Gauge cx={1360} cy={760} r={110} v={needle} o={gIn} /> : null}
            {S.on('25.0s') ? (
              <g opacity={1 - S.lin('25.0s', 6, 16)}>
                <circle cx={1647} cy={lerp(470, 568, tok)} r={20} fill={C.gold} />
                <text x={1647} y={lerp(470, 568, tok) + 9} textAnchor="middle" fill={C.bg} fontFamily={MONO} fontSize={24} fontWeight={700}>1</text>
              </g>
            ) : null}
          </Svg>
          {S.on('25.0s') ? <Abs x={1240} y={880} w={480} o={S.lin('25.0s', 10)} style={{textAlign: 'center'}}><span style={txt(26, 600, C.dim)}>one unfolding costs one unit; default 1</span></Abs> : null}
        </>
      ) : null}
      {S.on('s4') ? (
        <div style={{position: 'absolute', left: 100, top: 620, opacity: S.lin('s4', 10)}}>
          <div style={{position: 'relative', height: 80, width: 1000}}>
            <span style={{position: 'absolute', left: 0, top: 10, opacity: 1 - opC, ...mono(44, C.violet, 700)}}>triangle(10)</span>
            {opC > 0 ? (
              <>
                <span style={{position: 'absolute', left: 0, top: 10, opacity: opC, ...mono(44, red > 0.5 ? C.red : C.text, 700)}}>10 + </span>
                <Fx x={128} y={0} w={330} h={80} effects={px > 0.01 ? [pixelate({blockSize: Math.round(lerp(2, 20, px))})] : []}>
                  <div style={{position: 'absolute', left: 4, top: 6, padding: '2px 12px', borderRadius: 10, border: `3px solid ${C.violet}`, background: '#2b2540', opacity: opC, ...mono(44, C.violet, 700)}}>triangle(9)</div>
                </Fx>
                {red > 0 ? <span style={{position: 'absolute', left: 470, top: 10, opacity: red, ...mono(44, C.red, 700)}}>== 55?</span> : null}
              </>
            ) : null}
          </div>
          {S.on('36.4s') ? <div style={{position: 'absolute', left: 270, top: 90, opacity: S.lin('36.4s', 8), ...txt(48, 800, C.amber)}}>?</div> : null}
          {S.on('34.5s') ? <div style={{position: 'absolute', left: 0, top: 160, opacity: S.lin('34.5s', 10), ...txt(28, 600, C.dim)}}>fuel spent: <span style={{color: C.violet, fontFamily: MONO}}>triangle(9)</span> stays a closed box</div> : null}
        </div>
      ) : null}
    </>
  );
};

/** Animation S3-2: a shaft of eleven sealed boxes; a knotted rope of fuel lowers a lamp; then a ladder of asserts. */
export const F07: React.FC = () => {
  const S = useS();
  const BX = 1250, BW = 380, BH = 54, by = (k: number) => 268 + (10 - k) * 66;
  const gaugeV = S.on('s3') ? lerp(11, 1, S.ease('s3', 14)) : lerp(1, 11, S.ease('5.4s', 16));
  // phase 1: lamp down to box 0, values climb
  const down1 = S.ease('8.6s', 84); // reaches the bottom about "zero," (11.4 s)
  const climb = S.lin('13.1s', 18);
  const vals = [0, 1, 3, 6, 10, 15, 21, 28, 36, 45, 55];
  // phase 2: ten knots
  const p2 = S.on('s2');
  const cut = S.ease('17.6s', 14);
  const p3 = S.on('s3');
  const ropeO = 1 - S.lin('s3', 12);
  const lampDepth = p2 ? lerp(11, 10, cut) : 11 * down1; // number of boxes passed
  const lampY = 230 + lampDepth * 66;
  const rungK = ['27.6s', '28.5s', '29.2s', '29.6s', '29.7s', '29.8s', '29.9s', '30.0s', '30.05s', '30.1s', '30.15s'];
  const removeP = S.ease('34.6s', 20);
  const shaftDim = 1 - 0.6 * S.lin('39.8s', 12);
  return (
    <>
      <H color={C.slate}>More fuel</H>
      <CodeCard x={100} y={270} w={720} s={26} gut lines={[
        {t: 'fn test_triangle_assert_by() {', m: 'e'}, {t: '    assert(triangle(10) == 55) by {', m: 'p'}, {t: '        reveal_with_fuel(triangle, 11);', m: 'p'}, {t: '    }', m: 'p'}, {t: '}', m: 'e'},
      ]} hl={[{at: '3.0s', a: 3, b: 3, c: C.gold, until: '8.3s'}, {at: '39.8s', a: 2, b: 4, c: C.gold}]} />
      {S.on('39.8s') ? <div style={{position: 'absolute', left: 96, top: 306, width: 728, height: 122, borderRadius: 10, border: `3px solid ${C.gold}`, opacity: S.lin('39.8s', 10)}} /> : null}
      <Z3 x={110} y={540} s={0.75} />
      <Svg>
        <Gauge cx={560} cy={700} r={110} v={gaugeV} />
        {/* shaft */}
        <g opacity={shaftDim}>
          <rect x={BX - 20} y={250} width={BW + 40} height={760} rx={14} fill={rgba('#000', 0.25)} stroke={rgba(C.slate, 0.5)} strokeWidth={2} />
          {vals.map((v, k) => {
            const y = by(k);
            if (S.on('s1') === false) return null;
            const appear = S.lin('s1', 10, (10 - k) * 1);
            let open = 0, shown = false, sealed = true;
            if (!p2) { open = cl01(down1 * 11 - (10 - k) - 0.5); sealed = open < 0.5; shown = climb * 11 > k; }
            else if (!p3) { open = k >= 1 ? 1 : 0; sealed = k === 0; shown = false; }
            const ladder = p3;
            const rung = ladder ? S.lin(rungK[k], 6) : 0;
            const rungRed = ladder && k === 1 && S.on('37.2s');
            const fall = k === 0 && ladder ? removeP : 0;
            const col = ladder ? (rungRed ? C.red : rung > 0.5 ? C.green : C.slate) : sealed ? C.slate : C.violet;
            const gold = p2 && !p3 && k === 0 && S.on('19.3s');
            return (
              <g key={k} opacity={appear * (1 - fall)} transform={`translate(0 ${fall * 120})`}>
                <rect x={BX} y={y} width={BW} height={BH} rx={8} fill={ladder ? rgba(col, 0.12 * rung + 0.04) : sealed ? '#2a2f3a' : rgba(C.violet, 0.14)} stroke={gold ? C.gold : col} strokeWidth={gold ? 4 : 2.5} />
                {sealed && !ladder ? <rect x={BX + BW - 40} y={y + 14} width={24} height={26} rx={4} fill={C.slate} /> : null}
                <text x={BX + 18} y={y + 37} fill={C.text} fontFamily={MONO} fontSize={26} fontWeight={600}>
                  {ladder ? `triangle(${k}) == ${v}` : `triangle(${k})`}
                  {!ladder && shown ? <tspan fill={C.gold} fontWeight={700}>{`  = ${v}`}</tspan> : null}
                </text>
                {ladder ? <rect x={BX - 70} y={y + 20} width={56 * rung} height={12} rx={6} fill={col} /> : null}
                {ladder && k > 0 && S.on('32.9s') ? (
                  <g opacity={S.lin('32.9s', 10, k)}>
                    <line x1={BX - 42} y1={y + BH + 12} x2={BX - 42} y2={y + 40} stroke={C.teal} strokeWidth={3} />
                    <path d={`M${BX - 49},${y + 46} L${BX - 42},${y + 34} L${BX - 35},${y + 46} Z`} fill={C.teal} />
                  </g>
                ) : null}
              </g>
            );
          })}
          {/* rope and lamp */}
          {S.on('s1') && ropeO > 0 ? (
            <g opacity={ropeO}>
              <line x1={BX - 36} y1={236} x2={BX - 36} y2={lampY} stroke="#c9b48a" strokeWidth={4} />
              {Array.from({length: 11}, (_, i) => 236 + (i + 1) * 66 - 33).filter(y => y < lampY).map((y, i) => <circle key={i} cx={BX - 36} cy={y} r={7} fill="#c9b48a" />)}
              <circle cx={BX - 36} cy={lampY + 10} r={13} fill={C.gold} style={{filter: `drop-shadow(0 0 10px ${C.gold})`}} />
            </g>
          ) : null}
        </g>
      </Svg>
      {S.on('23.1s') && !p3 ? <Abs x={880} y={540} o={S.lin('23.1s', 10) * ropeO}><div style={{...mono(36, C.gold, 700)}}>10 + 1 = 11</div><div style={txt(24, 600, C.dim)}>ten calls down, plus the bottom one</div></Abs> : null}
      {S.on('s1') ? <Abs x={860} y={350} o={S.lin('s1', 10) * (p3 ? 0 : 1)}><span style={txt(24, 600, C.dim)}>knots = fuel</span></Abs> : null}
      <Illus x={100} y={790} t="shaft and rope: illustration" at="s1" />
      <Strip w={720} items={[
        {at: '14.9s', until: 's2', ok: 'verified', results: [5, 0]},
        {at: '20.8s', until: 's3', err: 'assertion failed', src: '    assert(triangle(10) == 55) by {', caret: [11, 18], label: 'assertion failed'},
        {at: '37.2s', err: 'assertion failed', src: '    assert(triangle(1) == 1);', caret: [11, 16], label: 'assertion failed'},
      ]} />
    </>
  );
};
