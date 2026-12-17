// Scenes for section 8: Error codes, one flow (S8-1 … S8-3)
import React from 'react';
import {skew} from '@remotion/effects/skew';
import {C, MONO, rgba, useS, Ring} from '../kit';
import {Fx, Illus} from '../fx';
import {Lb, Tx, Layer, CodeCard, CapLamp, PanelFace, Gate, Draw, Tick, Cross, lerp, clamp01, mix, bump, txt, CAUTION} from '../motifs';

// ---------------------------------------------------------------- S8-1: one set of error codes
const ENUM = [
  {t: 'typedef enum {', at: '3.76s'},
  {t: '    NO_ERROR = 0,', at: '5.92s'},
  {t: '    ERROR_UNKNOWN,', at: '8.64s'},
  {t: '    PARAMETER_BAD,', at: '10.08s'},
  {t: '    INDEX_BAD,', at: '11.92s', c: '        // pointer out of range or null', cat: '12.88s'},
  {t: '    UNINITIALIZED,', at: '16.08s', c: '    // variable or subsystem', cat: '16.08s'},
  {t: '    CATASTROPHIC', at: '19.68s', c: '      // reset; in development: breakpoint', cat: '21.68s'},
  {t: '} ErrorCode;', at: '3.76s'},
];
// caps: [x, y, label, key]
const CAPS: [number, number, string, string][] = [
  [1130, 250, '0', '7.68s'], [1350, 250, 'UNKNOWN', '8.64s'], [1570, 250, 'PARAMETER', '10.08s'],
  [1130, 360, 'INDEX', '11.92s'], [1570, 360, 'UNINIT', '16.08s'],
];
const MODX = (i: number) => 120 + i * 250;
const MODY = 850;
const UART = 5;

export const F27: React.FC = () => {
  const S = useS();
  const lab = S.ease('28.32s', 30);
  const drop = S.ease('32.24s', 16);
  const param = S.ease('33.44s', 10);
  const lead = S.ease('34.80s', 16);
  const mag = S.ease('39.72s', 18);
  const typed = (k: string) => S.on(k);
  return (
    <>
      {/* the modules across the codebase */}
      <Layer>
        {Array.from({length: 7}, (_, i) => (
          <g key={i} opacity={S.ease('2.48s', 8, i * 2)}>
            <rect x={MODX(i)} y={MODY} width={180} height={90} rx={14} fill={rgba(C.blue, i === UART ? 0.12 + 0.14 * lead : 0.12)} stroke={C.blue} strokeWidth={3} />
            {i === UART && lead > 0 ? <Tx x={MODX(i) + 90} y={MODY + 56} s={30} c={C.text} w={800} o={lead}>UART</Tx> : null}
          </g>
        ))}
        {S.on('4.64s') ? Array.from({length: 7}, (_, i) => <Draw key={i} d={`M560,560 L${MODX(i) + 90},${MODY}`} p={S.ease('4.64s', 12, i)} c={C.teal} w={2} len={1500} o={0.55} />) : null}
      </Layer>
      {/* the header */}
      <CodeCard x={100} y={150} w={960} s={24} at="3.76s" title="errorCodes.h" border={C.teal}
        lines={ENUM.map(l => ({t: typed(l.at) ? l.t + (l.c && typed(l.cat) ? l.c : '') : '', g: 't'}))}
        hl={i => (i === 3 ? param : 0)} hc={() => CAUTION} />
      {/* the fault panel: one cap per code, a word each */}
      <Layer o={S.ease('4.64s', 10)}>
        <PanelFace x={1100} y={180} w={700} h={420} title="FAULT PANEL" />
        {CAPS.map(([x, y, t, k], i) => <CapLamp key={i} x={x} y={y} w={200} h={80} c={i === 2 ? CAUTION : null} lit={i === 2 ? param : 0} label={S.on(k) ? t : undefined} s={24} mono={i === 0} />)}
        <CapLamp x={1350} y={360} w={200} h={80} />
        <CapLamp x={1300} y={480} w={300} h={96} c={C.red} lit={S.ease('19.68s', 10)} label={S.on('19.68s') ? 'CATASTROPHIC' : undefined} s={30} />
        {/* the long label that will not fit */}
        {S.on('28.32s') && drop < 1 ? (
          <g opacity={1 - drop} transform={`translate(0,${drop * 160})`}>
            <rect x={1450 - 340} y={lerp(690, 382, lab)} width={680} height={40} rx={8} fill={rgba(C.red, 0.2)} stroke={C.red} strokeWidth={2.5} />
            <text x={1450} y={lerp(690, 382, lab) + 29} textAnchor="middle" fill={C.red} fontFamily={MONO} fontSize={26} fontWeight={700}>UART_FAILED_TO_INIT_SECOND_PARAM_TOO_HIGH</text>
            {S.on('32.24s') ? <line x1={1110} y1={lerp(690, 382, lab) + 20} x2={1790} y2={lerp(690, 382, lab) + 20} stroke={C.red} strokeWidth={4} /> : null}
          </g>
        ) : null}
        {S.on('31.12s') && !S.on('32.24s') ? [1350, 1550].map(x => <line key={x} x1={x} y1={370} x2={x} y2={432} stroke={C.gold} strokeWidth={3} strokeDasharray="5 4" />) : null}
        {/* the lead to the one module where to start */}
        {S.on('34.80s') ? <Draw d={`M1770,290 L1850,290 L1850,800 L${MODX(UART) + 90},800 L${MODX(UART) + 90},${MODY}`} p={lead} c={CAUTION} w={4} len={1400} /> : null}
        {/* the magnifier */}
        {mag > 0 ? (
          <g transform={`translate(${lerp(1100, MODX(UART) + 172, mag)},${lerp(760, MODY + 6, mag)})`} opacity={clamp01(mag * 2)}>
            <circle cx={0} cy={0} r={36} fill={rgba(C.text, 0.06)} stroke={C.text} strokeWidth={5} />
            <line x1={26} y1={26} x2={52} y2={52} stroke={C.text} strokeWidth={8} strokeLinecap="round" />
          </g>
        ) : null}
      </Layer>
      <Lb at="34.80s" d={8} x={1560} y={752} s={26} c={CAUTION}>where to start</Lb>
      <Lb at="38.80s" x={1110} y={616} s={28} c={C.text}>a bug exists</Lb>
      <Lb at="39.72s" x={1090} y={952} w={720} s={26} c={C.dim} wt={600} right>debugging finds the rest</Lb>
    </>
  );
};

// ---------------------------------------------------------------- the flow card (recurring 2), shared by S8-2 and S8-3
const FLOW = [
  'error = FunctionSay();',
  'if (error == NO_ERROR) {',
  '    error = FunctionHello();',
  '}',
  'if (error == NO_ERROR) {',
  '    error = FunctionWorld();',
  '}',
  'if (error != NO_ERROR) {',
  '    /* handle error state */',
  '}',
  'return error;',
];
const FX = 360, FY = 150, FS = 28, FLH = 42;
const lineY = (i: number) => FY + Math.round(FS * 0.6) + i * FLH + FLH / 2;

/** The error token in the card's left gutter. */
const Token: React.FC<{y: number; c: string; t: string; o?: number; ghost?: boolean}> = ({y, c, t, o = 1, ghost}) => (
  <g opacity={o}>
    <rect x={FX - 200} y={y - 22} width={170} height={44} rx={10} fill={ghost ? 'none' : rgba(c, 0.25)} stroke={c} strokeWidth={3} strokeDasharray={ghost ? '6 5' : undefined} />
    <text x={FX - 115} y={y + 9} textAnchor="middle" fill={ghost ? rgba(c, 0.6) : C.text} fontFamily={MONO} fontSize={t.length > 8 ? 22 : 26} fontWeight={700}>{t}</text>
  </g>
);

// ---------------------------------------------------------------- S8-2: let the error flow through
const NEST = [
  'if (FunctionSay() == NO_ERROR) {',
  '    if (FunctionHello() == NO_ERROR) {',
  '        if (FunctionWorld() == NO_ERROR) {',
  '            …',
  '        } else { /* handle */ }',
  '    } else { /* handle */ }',
  '} else { /* handle */ }',
];

export const F28: React.FC = () => {
  const S = useS();
  const crowd = S.ease('5.04s', 16);
  const intro = 1 - S.ease('7.12s', 10);
  // skew: 9.20 s to 10.64 s, then held while the block cross-fades; off after
  const sk = S.ease('9.20s', Math.round((10.64 - 9.2) * 30));
  const fade = S.ease('10.64s', 12);
  const skOn = S.on('9.20s') && fade < 1;
  const skX = Math.max(-89, Math.min(89, 25 * sk));
  const tokStep = S.on('18.64s') ? 4 : S.on('16.80s') ? 2 : S.on('14.48s') ? 1 : 0;
  const tokY = lerp(lerp(lerp(lineY(0), lineY(1), S.ease('14.48s', 10)), lineY(2), S.ease('16.80s', 10)), lineY(4), S.ease('18.64s', 10));
  const tokYY = S.on('20.48s') ? lerp(tokY, lineY(10), S.ease('20.48s', 14)) : tokY;
  const hlLine = (i: number) => {
    if (!S.on('s1')) return 0;
    if (i === 0) return S.ease('12.08s', 8);
    if (i === 1) return S.ease('15.60s', 8);
    if (i === 2) return S.ease('16.80s', 8);
    if (i === 4 || i === 5) return S.ease('18.64s', 8);
    if (i === 10) return S.ease('21.60s', 8);
    return 0;
  };
  void tokStep;
  return (
    <>
      {/* calls, an error with nothing to catch it, then a handler on every call */}
      {intro > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: intro}}>
          {['FunctionSay()', 'FunctionHello()', 'FunctionWorld()'].map((t, i) => (
            <div key={t} style={{position: 'absolute', left: 120, top: 220 + i * 150, width: 380, height: 80, borderRadius: 14, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(28, 700, C.text, true), opacity: S.ease('0.30s', 10, i * 3)}}>{t}</div>
          ))}
          {S.on('4.08s') ? [0, 1, 2].map(i => (
            <div key={i} style={{position: 'absolute', left: 510, top: 220 + i * 150 - 30 * crowd, width: lerp(240, 760, crowd), height: lerp(80, 140, crowd), boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${C.rose}`, background: rgba(C.rose, 0.12), opacity: S.ease('4.08s', 8, i * 3), padding: '10px 18px', ...txt(26, 600, C.rose, true), whiteSpace: 'pre', lineHeight: 1.3}}>
              {crowd > 0.5 ? 'if (error) {\n    /* handle, log, recover… */ }' : 'handle'}
            </div>
          )) : null}
          <Layer>
            {S.on('2.08s') ? (() => {
              const t = S.ease('2.08s', 40);
              return <g opacity={1 - t}><rect x={lerp(500, 1300, t)} y={lerp(238, 120, t)} width={70} height={44} rx={10} fill={rgba(C.red, 0.3)} stroke={C.red} strokeWidth={3} /><Tx x={lerp(535, 1335, t)} y={lerp(268, 150, t)} s={24} c={C.text} w={800} mono>err</Tx></g>;
            })() : null}
          </Layer>
        </div>
      ) : null}
      {/* the nested way, sheared upright: the video's only skew */}
      {S.on('7.12s') && fade < 1 ? (
        <div style={{position: 'absolute', inset: 0, opacity: S.ease('7.12s', 10) * (1 - fade)}}>
          <Fx x={FX - 200} y={FY} w={1200} h={360} effects={skOn ? [skew({x: skX, y: 0, origin: [0, 0]})] : []}>
            <div style={{position: 'absolute', left: 200, top: 0, right: 0, bottom: 0, borderRadius: 18, background: '#0f1218', border: `2px solid ${rgba(C.slate, 0.5)}`, padding: '20px 26px', boxSizing: 'border-box'}}>
              {NEST.map((l, i) => <div key={i} style={{...txt(26, 500, C.text, true), whiteSpace: 'pre', height: 44}}>{l}</div>)}
            </div>
          </Fx>
          <Illus x={FX} y={FY + 380} t="sketch: the nested way" />
        </div>
      ) : null}
      {/* the flat flow */}
      <CodeCard x={FX} y={FY} w={900} s={FS} at="10.64s" lines={FLOW.map((t, i) => ({t, g: 'b', f: i >= 7 && i <= 9 && S.on('20.48s')}))} hl={hlLine} hc={() => C.green} />
      <Layer>
        {S.on('24.08s') ? <Draw d={`M${FX - 16},${lineY(0) - 20} L${FX - 16},${lineY(10) + 20}`} p={S.ease('24.08s', 24)} c={C.green} w={5} len={600} /> : null}
        {S.on('s1') ? <Token y={tokYY} c={C.green} t={S.on('13.20s') ? 'NO_ERROR' : 'error'} o={1 - 0.75 * S.ease('27.52s', 14)} ghost={S.on('27.52s')} /> : null}
        {S.on('21.60s') ? (() => {
          const t = S.ease('21.60s', 16);
          return <g opacity={t}><rect x={lerp(FX + 420, FX + 960, t)} y={lineY(10) - 22} width={170} height={44} rx={10} fill={rgba(C.green, 0.25)} stroke={C.green} strokeWidth={3} /><Tx x={lerp(FX + 505, FX + 1045, t)} y={lineY(10) + 8} s={22} c={C.text} w={700} mono>NO_ERROR</Tx></g>;
        })() : null}
      </Layer>
    </>
  );
};

// ---------------------------------------------------------------- S8-3: pause, FunctionHello fails
export const F29: React.FC = () => {
  const S = useS();
  const red = S.ease('3.44s', 8);
  const tokC = mix(C.green, C.red, red);
  const shut = S.ease('13.08s', 10);
  const bypass = S.ease('18.36s', 18);
  const open3 = S.ease('19.80s', 10);
  const pulse = bump(S.lin('25.88s', 24));
  // token path: line 0 → 2 (Hello) → 4 (second if) → round the gate → 7 (last if) → 10
  let ty = lerp(lineY(0), lineY(2), S.ease('1.04s', 10));
  ty = lerp(ty, lineY(4), S.ease('13.08s', 10) * 0 + S.ease('12.40s', 14));
  ty = lerp(ty, lineY(7), bypass);
  ty = lerp(ty, lineY(10), S.ease('22.92s', 12));
  const tx = -bump(bypass) * 70;
  const hl = (i: number) => {
    if (i === 0) return S.ease('0.00s', 8) * (S.on('1.04s') ? 0.5 : 1);
    if (i === 2) return S.ease('1.04s', 8) * (S.on('12.12s') ? 0.5 : 1);
    if (i === 7) return S.ease('19.80s', 8);
    if (i === 8) return S.ease('21.24s', 8);
    if (i === 10) return S.ease('22.92s', 8);
    return 0;
  };
  const hc = (i: number) => (i === 0 ? C.green : i === 2 ? C.red : C.red);
  const gates = [1, 4, 7];
  return (
    <>
      <CodeCard x={FX} y={FY} w={900} s={FS} at="0.00s" lines={FLOW.map((t, i) => ({t, g: 'b', f: i === 5 && S.on('18.36s')}))} hl={hl} hc={hc} />
      <Layer>
        {/* gates in the gutter */}
        {S.on('s2') ? gates.map((l, k) => (
          <g key={l} opacity={S.ease('s2', 8, k * 2)}>
            <Gate x={FX - 14} y={lineY(l) + 10} shut={k === 1 ? shut : k === 2 ? 1 - open3 : 0} c={k === 1 && shut > 0.5 ? C.red : C.text} />
          </g>
        )) : null}
        {S.on('29.96s') ? <Tick x={FX - 50} y={lineY(7) - 26} c={C.green} p={S.ease('29.96s', 10)} /> : null}
        {/* the bypass */}
        {S.on('18.36s') ? <path d={`M${FX - 200},${lineY(4)} C${FX - 280},${lineY(4)} ${FX - 280},${lineY(7)} ${FX - 200},${lineY(7)}`} fill="none" stroke={C.red} strokeWidth={3 + 3 * pulse} strokeDasharray="10 8" opacity={S.ease('18.36s', 8)} /> : null}
        <g transform={`translate(${tx},0)`}><Token y={ty} c={tokC} t={red > 0.5 ? 'error' : 'error'} /></g>
        {/* PARAMETER_BAD pops out of FunctionHello */}
        {S.on('3.44s') ? (() => {
          const t = S.ease('3.44s', 12);
          const back = S.ease('6.00s', 14);
          return <g opacity={1 - back * 0.0}><rect x={lerp(FX + 560, FX + 640, t)} y={lineY(2) - 22} width={220} height={44} rx={10} fill={rgba(C.red, 0.25)} stroke={C.red} strokeWidth={3} opacity={t} /><Tx x={lerp(FX + 670, FX + 750, t)} y={lineY(2) + 8} s={24} c={C.text} w={700} mono o={t}>PARAMETER_BAD</Tx></g>;
        })() : null}
        {/* FunctionWorld: not called */}
        {S.on('18.36s') ? <Cross x={FX + 560} y={lineY(5)} s={0.8} p={S.ease('18.36s', 8, 6) * (1 + pulse * 0)} /> : null}
        {pulse > 0 ? <rect x={FX + 6} y={lineY(5) - 21} width={520} height={42} rx={8} fill="none" stroke={C.slate} strokeWidth={3} opacity={pulse} /> : null}
        {/* the return hands out PARAMETER_BAD */}
        {S.on('22.92s') ? (() => {
          const t = S.ease('22.92s', 16);
          return <g opacity={t}><rect x={lerp(FX + 420, FX + 930, t)} y={lineY(10) - 22} width={220} height={44} rx={10} fill={rgba(C.red, 0.25)} stroke={C.red} strokeWidth={3} /><Tx x={lerp(FX + 530, FX + 1040, t)} y={lineY(10) + 8} s={24} c={C.text} w={700} mono>PARAMETER_BAD</Tx></g>;
        })() : null}
        {/* not one per call */}
        {S.on('32.04s') ? [0, 2, 5].map((l, k) => (
          <g key={l} opacity={S.ease('32.04s', 6, k * 2)}>
            <Tick x={FX + 960} y={lineY(l)} s={0.7} c={C.slate} />
            <line x1={FX + 940} y1={lineY(l) + 12} x2={FX + 980} y2={lineY(l) - 12} stroke={C.red} strokeWidth={4} />
          </g>
        )) : null}
      </Layer>
      <Lb at="14.84s" x={FX + 560} y={lineY(4) - 20} s={28} c={C.red}>false</Lb>
      <Lb at="18.36s" d={6} x={FX + 600} y={lineY(5) - 20} s={28} c={C.dim}>not called</Lb>
      <Lb at="32.04s" x={FX + 1020} y={lineY(2) - 20} s={28} c={C.dim}>not one per call</Lb>
      <Lb at="7.36s" out="s2" x={100} y={720} w={1400} s={32} c={C.text} wrap><span style={{fontFamily: MONO, color: C.gold}}>FunctionHello</span> fails with <span style={{fontFamily: MONO, color: C.red}}>PARAMETER_BAD</span>. Does <span style={{fontFamily: MONO, color: C.gold}}>FunctionWorld</span> run? What does the function return?</Lb>
      <Ring x={1760} y={190} />
    </>
  );
};
void clamp01;
