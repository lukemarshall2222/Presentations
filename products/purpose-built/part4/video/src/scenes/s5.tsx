// Scenes for section 5: When things go wrong (S5-1 skip now, S5-2 the pinout, S5-3 pause: 0 V, S5-4 performance and samples)
import React from 'react';
import {levels} from '@remotion/effects/levels';
import {C, MONO, rgba, useS, In, H, Svg, Ring} from '../kit';
import {Fx, Illus} from '../fx';
import {Lb, Pill, Chip, Trike, TriChip, TPINS, Barred, Paper, Draw, Tick, Cross, Tx, ScopePanel, tracePath, txt, lerp, clamp01, bump, mix, PAPER, INK, INK2} from '../motifs';

// ================================================================ S5-1 Skip now, come back later
const SECS = ['absolute maximum ratings', 'operating conditions', 'electrical characteristics', 'packaging', 'layout', 'mechanical', 'pinout', 'pin descriptions', 'performance characteristics', 'sample schematics'];
const SHELF_AT = ['8.64s', '10.24s', '11.60s', '13.48s', '14.40s', '14.88s'];
const RED_AT = ['22.00s', '22.96s', '24.48s', '26.00s'];
const SHUF = [3, 7, 0, 9, 5, 1, 8, 2, 6, 4];
export const F17: React.FC = () => {
  const S = useS();
  const CX = 620, CY = 330, TW = 620, TH = 60, GAP = 6;
  const shuf = 1 - S.ease('1.84s', 18);
  const shelf = S.ease('6.32s', 14);
  const dimS = S.ease('16.88s', 14);
  const regroup = S.ease('s2', 18);
  const wrong = S.ease('29.04s', 12);
  const probe = S.ease('30.48s', 14);
  const drift = S.ease('34.88s', 20);
  const blinkOut = S.on('4.16s') && !S.on('4.16s', 10);
  return (
    <>
      <H color={C.red} at="0.30s">Skip now, come back later</H>
      {/* the back shelf */}
      {shelf > 0 ? (
        <div style={{position: 'absolute', left: 100, top: 222, width: 1720, height: 130, opacity: shelf * (1 - 0.5 * dimS), borderBottom: `8px solid ${C.slate}`, background: rgba(C.slate, 0.07), borderRadius: '12px 12px 0 0'}}>
          {S.on('15.92s') ? <div style={{position: 'absolute', right: 20, top: 30, ...txt(54, 900, C.slate), opacity: S.ease('15.92s', 10)}}>✓</div> : null}
        </div>
      ) : null}
      <Lb at="6.32s" d={6} x={1240} y={366} w={580} s={28} c={C.slate} right>hardware team: already read</Lb>
      {SECS.map((t, i) => {
        const onShelf = i < 6 && S.on(SHELF_AT[i]);
        const sp = i < 6 ? S.ease(SHELF_AT[i], 16) : 0;
        const slot0 = lerp(i, SHUF[i], shuf);
        const y0 = CY + slot0 * (TH + GAP), x0 = CX;
        // on the shelf: laid across the top
        const xs = 120 + i * 280, ys = 236;
        // the four left in front, gathered
        const yF = 450 + (i - 6) * 110;
        let x = x0, y = y0, w = TW, h = TH;
        if (i < 6) { x = lerp(x0, xs, sp); y = lerp(y0, ys, sp); w = lerp(TW, 262, sp); h = lerp(TH, 100, sp); }
        else { y = lerp(y0, yF, regroup); x = lerp(x0, 380, regroup); h = lerp(TH, 90, regroup); w = lerp(TW, 700, regroup); }
        const red = i >= 6 ? S.ease(RED_AT[i - 6], 12) : 0;
        const op = (blinkOut && (i === 4 || i === 8)) ? 0.08 : 1;
        return (
          <div key={t} style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: S.ease('1.52s', 12) * op * (onShelf ? 1 - 0.45 * dimS : 1), borderRadius: 10, boxSizing: 'border-box',
            background: PAPER, display: 'flex', alignItems: 'center', padding: '0 22px', boxShadow: '0 8px 20px rgba(0,0,0,0.35)', borderLeft: `8px solid ${i < 6 ? C.slate : red > 0 ? C.red : C.slate}`}}>
            <span style={{...txt(onShelf ? 25 : regroup > 0.5 && i >= 6 ? 36 : 28, 700, INK), whiteSpace: 'normal', lineHeight: 1.1}}>{t}</span>
            {red > 0 ? <div style={{position: 'absolute', right: -64, top: h / 2 - 22, width: 64, height: 44, borderRadius: '0 10px 10px 0', background: C.red, opacity: red, boxShadow: wrong > 0 ? `0 0 ${24 * wrong}px ${rgba(C.red, 0.9)}` : undefined}} /> : null}
          </div>
        );
      })}
      <Svg>
        {probe > 0 ? (
          <g opacity={probe}>
            <line x1={1300} y1={480} x2={1480} y2={720} stroke={C.gold} strokeWidth={8} strokeLinecap="round" />
            <rect x={1240} y={420} width={60} height={90} rx={14} transform="rotate(-37 1270 465)" fill={rgba(C.gold, 0.25)} stroke={C.gold} strokeWidth={4} />
            <line x1={1480} y1={720} x2={1490} y2={736} stroke={C.text} strokeWidth={4} />
          </g>
        ) : null}
        {probe > 0 ? (
          <g opacity={probe}>
            <line x1={1240} y1={860} x2={1800} y2={860} stroke={rgba(C.green, 0.7)} strokeWidth={3} strokeDasharray="10 8" />
            <path d={`M1240,860 C1400,${860 - 30 * drift} 1560,${860 - 70 * drift} 1800,${860 - 90 * drift}`} fill="none" stroke={C.gold} strokeWidth={5} />
          </g>
        ) : null}
      </Svg>
      <Lb at="30.48s" d={6} x={1240} y={900} s={26} c={C.green} wt={600}>target</Lb>
      <Lb at="34.88s" x={1560} y={720} s={28} c={C.gold}>just not as advertised</Lb>
      <Lb at="29.04s" x={380} y={900} s={30} c={C.red}>when things go wrong</Lb>
    </>
  );
};

// ================================================================ S5-2 The pinout
const SPELL: [string, string][] = [['/FT1', '26.64s'], ['nFT1', '27.44s'], ['#FT1', '28.48s'], ['_FT1', '29.28s'], ['FT1*', '30.32s'], ['FT1_N', '31.28s']];
export const F18: React.FC = () => {
  const S = useS();
  const X = 900, Y = 520, s = 1.2;
  const morph = S.ease('0.16s', 20);
  const pinsP = S.ease('5.20s', 18);
  const nm = ['6.48s', '6.48s', '6.88s', '6.88s', '9.36s', '13.44s', '14.80s'].map((k, i) => S.ease(k, 10, i === 1 || i === 3 ? 4 : 0));
  const bar = S.ease('18.24s', 16);
  const strip = S.ease('20.40s', 14);
  const pos = S.ease('22.24s', 14);
  const volt = S.ease('23.44s', 10);
  const cur = SPELL.filter(([, k]) => S.on(k));
  const stack = S.ease('34.04s', 16);
  const P1 = [X + TPINS[0][2] * s, Y + (TPINS[0][3] + 46) * s];
  const over = cur.length && stack < 0.5 ? {0: <Barred x={-124} y={202} t={cur[cur.length - 1][0]} s={30} c={C.gold} a="end" />} : stack >= 0.5 ? {0: <g />} : {};
  const SX = 1520, SYt = 330;
  return (
    <>
      <H color={C.lilac} at="0.30s">The pinout</H>
      <Svg>
        {morph < 1 ? <Trike x={X} y={Y} s={1.6} o={1 - morph} /> : null}
        <TriChip x={X} y={Y} s={s} o={morph} pins={Array(7).fill(pinsP)} names={nm} bar={bar} nameOver={over as any} />
        {/* the voltage bar beside pin 1 */}
        {strip > 0 ? (
          <g opacity={strip * (1 - S.ease('s3', 12))}>
            <rect x={P1[0] - 150} y={P1[1] - 140} width={34} height={160} rx={8} fill="none" stroke={C.gold} strokeWidth={3} />
            <rect x={P1[0] - 146} y={P1[1] - 136 + 152 * volt} width={26} height={Math.max(0, 152 * (1 - volt))} rx={6} fill={C.gold} />
            <Tx x={P1[0] - 133} y={P1[1] + 52} s={24} c={C.gold} mono>{volt > 0.5 ? 'low' : 'high'}</Tx>
          </g>
        ) : null}
        {/* the test strip */}
        {strip > 0 ? (
          <g opacity={strip * (1 - S.ease('s3', 12))} transform={`translate(${SX},${SYt})`}>
            <rect x={0} y={0} width={120} height={420} rx={16} fill={PAPER} stroke={INK2} strokeWidth={3} />
            <rect x={22} y={140} width={76} height={170} rx={10} fill="#f8f5ee" stroke={INK2} strokeWidth={3} />
            <rect x={30} y={180} width={60} height={10} rx={3} fill={C.rose} />
            <rect x={30} y={250} width={60} height={10} rx={3} fill={C.rose} opacity={1 - pos} />
          </g>
        ) : null}
      </Svg>
      {strip > 0 && !S.on('s3', 12) ? (
        <>
          <div style={{position: 'absolute', left: SX + 134, top: SYt + 168, ...txt(24, 700, C.dim), opacity: strip}}>control</div>
          <div style={{position: 'absolute', left: SX + 134, top: SYt + 238, ...txt(24, 700, C.dim), opacity: strip}}>test</div>
          <div style={{position: 'absolute', left: SX - 40, top: SYt + 440, width: 200, textAlign: 'center', ...txt(32, 800, C.green), opacity: pos * (1 - S.ease('s3', 12))}}>positive</div>
        </>
      ) : null}
      {strip > 0 && !S.on('s3', 12) ? <div style={{position: 'absolute', left: SX - 40, top: SYt - 46, opacity: strip}}><Illus x={0} y={0} t="illustration" /></div> : null}
      <Lb at="23.44s" x={160} y={930} w={1600} s={34} c={C.text} center out="s3">bar over the name: on when the voltage is low</Lb>
      {/* the six spellings, stacked */}
      {stack > 0 ? (
        <div style={{position: 'absolute', left: 140, top: 560, opacity: stack, display: 'flex', flexDirection: 'column', gap: 6}}>
          <div style={{...txt(34, 700, C.text, true), textDecoration: 'overline', textDecorationColor: C.lilac, textDecorationThickness: 4}}>FT1</div>
          {SPELL.map(([t]) => <div key={t} style={txt(34, 700, C.gold, true)}>{t}</div>)}
        </div>
      ) : null}
      {stack > 0 ? <div style={{position: 'absolute', left: 300, top: 560, width: 14, height: 400, borderRight: `4px solid ${C.lilac}`, borderTop: `4px solid ${C.lilac}`, borderBottom: `4px solid ${C.lilac}`, opacity: S.ease('36.60s', 10)}} /> : null}
      <Lb at="36.60s" x={330} y={740} s={32} c={C.lilac}>check: active low?</Lb>
    </>
  );
};

// ================================================================ S5-3 Pause: a pin reads 0 V
const PT: [string, string, string, string][] = [
  ['/FT1', '1', 'O', 'Four-hoofed foot channel 1'], ['/FT2', '2', 'O', 'Four-hoofed foot channel 2'], ['/HND1', '3', 'O', 'Three-hoofed hand channel 1'],
  ['/HND2', '4', 'O', 'Three-hoofed hand channel 2'], ['VIN', '5', 'I', 'Power supply'], ['HORN', '6', 'I', 'Mode setting'], ['GND', '7', 'I', 'Ground'],
];
export const F19: React.FC = () => {
  const S = useS();
  const X = 560, Y = 420, s = 0.85;
  const P1 = [X + TPINS[0][2] * s, Y + (TPINS[0][3] + 46) * s];
  const probe = S.ease('0.40s', 14);
  const scope = S.ease('3.20s', 14);
  const flat = S.ease('4.00s', 16);
  const tint = S.ease('19.56s', 14);
  const barG = S.on('13.24s') ? bump(S.lin('13.24s', 30)) * (1 - 0) : 0;
  const tbl = S.ease('26.04s', 18);
  const heads = ['27.40s', '28.12s', '28.76s', '30.24s'];
  const ties = S.ease('31.72s', 20);
  const slash = S.ease('33.32s', 12);
  const SCX = 1000, SCY = 340, SCW = 820, SCH = 240;
  const TX = 100, TY = 690, RH = 44;
  const cols = [170, 90, 90, 560];
  return (
    <>
      <H color={C.lilac} at="0.30s">A pin reads 0 V</H>
      <Svg>
        <TriChip x={X} y={Y} s={s} barGlow={barG} lit={[Math.max(probe * (1 - ties), clamp01(ties * 4)), clamp01(ties * 4 - 1), clamp01(ties * 4 - 2), clamp01(ties * 4 - 3)]} />
        {/* probe */}
        {probe > 0 ? (
          <g opacity={probe}>
            <line x1={P1[0] - 130} y1={P1[1] + 90} x2={P1[0] - 4} y2={P1[1] + 4} stroke={C.gold} strokeWidth={7} strokeLinecap="round" />
            <circle cx={P1[0]} cy={P1[1]} r={7} fill={C.gold} />
          </g>
        ) : null}
        {/* scope */}
        {scope > 0 ? (
          <ScopePanel x={SCX} y={SCY} w={SCW} h={SCH} o={scope}>
            <Tx x={SCX + 24} y={SCY + 40} s={26} c={C.dim} a="start" mono>/FT1</Tx>
            <path d={tracePath([[0, 0], [1, 0]], SCX + 140, SCW - 180, SCY + 60, SCY + SCH - 40, flat)} fill="none" stroke={tint > 0 ? mix(C.gold, C.green, tint) : C.gold} strokeWidth={5} />
            <Tx x={SCX + SCW - 30} y={SCY + SCH - 54} s={28} c={C.gold} a="end" mono o={flat}>0 V</Tx>
          </ScopePanel>
        ) : null}
      </Svg>
      {/* the question */}
      <In at="6.88s" x={SCX} y={SCY + SCH + 30} w={SCW} out="s3">
        <div style={txt(38, 700, C.text)}>Pin <span style={{fontFamily: MONO, color: C.lilac}}>/FT1</span> reads 0 V.</div>
        <div style={{...txt(38, 700, C.gold), marginTop: 6}}>Is the foot-1 signal on or off?</div>
      </In>
      <Lb at="12.12s" x={SCX + 30} y={SCY + 70} s={36} c={C.green}>✓ on (asserted)</Lb>
      <Lb at="14.28s" x={120} y={330} s={34} c={C.lilac} mono>/FT1</Lb>
      {S.on('22.12s') ? (
        <div style={{position: 'absolute', left: SCX + 380, top: SCY + 110, opacity: S.ease('22.12s', 10) * 0.85}}>
          <span style={{...txt(32, 800, C.red), padding: '2px 14px', border: `3px dashed ${C.red}`, borderRadius: 10, position: 'relative'}}>off?
            {S.on('24.48s') ? <span style={{position: 'absolute', left: -6, right: -6, top: '50%', height: 5, background: C.red, transform: `scaleX(${S.ease('24.48s', 10)})`, transformOrigin: 'left'}} /> : null}
          </span>
        </div>
      ) : null}
      {/* the pin table */}
      {tbl > 0 ? (
        <div style={{position: 'absolute', left: TX, top: TY + (1 - tbl) * 80, opacity: tbl, width: 960, background: C.panel2, border: `2px solid ${C.line}`, borderRadius: 14, overflow: 'hidden'}}>
          <div style={{display: 'flex', padding: '8px 18px', borderBottom: `2px solid ${C.line}`}}>
            {['symbol', 'pin', 'type', 'description'].map((h, i) => <span key={h} style={{...txt(26, 800, S.on(heads[i]) ? C.gold : C.dim), width: cols[i]}}>{h}</span>)}
          </div>
          {PT.map((r, i) => (
            <div key={i} style={{display: 'flex', alignItems: 'center', padding: '0 18px', height: RH - 2}}>
              <span style={{...txt(26, 700, C.text, true), width: cols[0]}}>{r[0].startsWith('/') ? <><span style={{color: slash > 0 ? mix(C.text, C.lilac, slash) : C.text, fontWeight: 800}}>/</span>{r[0].slice(1)}</> : r[0]}</span>
              <span style={{...txt(26, 600, C.text, true), width: cols[1]}}>{r[1]}</span>
              <span style={{...txt(26, 700, r[2] === 'O' && ties > 0 ? C.lilac : C.text, true), width: cols[2]}}>{r[2]}{i < 4 && ties > 0 ? <span style={{...txt(26, 900, C.green), marginLeft: 8, opacity: clamp01(ties * 4 - i)}}>✓</span> : null}</span>
              <span style={{...txt(26, 500, C.text), width: cols[3]}}>{r[3]}</span>
            </div>
          ))}
        </div>
      ) : null}
      <Lb at="31.72s" x={1080} y={720} s={28} c={C.lilac} out="s4">4 limbs: outputs, each with a slash</Lb>
      {/* the code card */}
      <In at="35.16s" x={1180} y={680} w={600}>
        <div style={{background: '#0d1328', border: `2px solid ${C.blue}`, borderTop: `6px solid ${C.blue}`, borderRadius: 14, padding: '18px 26px', display: 'flex', alignItems: 'center', gap: 20}}>
          <span style={txt(30, 600, C.text)}>your software reads <span style={{fontFamily: MONO, color: C.lilac}}>/FT1</span>:</span>
          <span style={{display: 'inline-flex', width: 64, height: 56, borderRadius: 8, border: `3px solid ${C.blue}`, alignItems: 'center', justifyContent: 'center', ...txt(36, 700, C.gold, true)}}>{S.on('36.76s') ? '0' : ''}</span>
        </div>
      </In>
      <Lb at="39.48s" x={1180} y={800} s={36} c={C.gold}>on reads as 0</Lb>
      <Ring x={1760} y={190} />
    </>
  );
};

// ================================================================ S5-4 Performance and sample schematics
const MiniSchem: React.FC<{x: number; y: number; c: string; diff?: boolean; o?: number}> = ({x, y, c, diff, o = 1}) => (
  <g transform={`translate(${x},${y})`} opacity={o}>
    <rect x={-60} y={-50} width={120} height={100} rx={8} fill="none" stroke={c} strokeWidth={3} />
    <path d="M-60,-20 L-160,-20 L-160,-90 M60,-20 L170,-20 M60,20 L130,20 L130,90 M-60,20 L-120,20 L-120,90" fill="none" stroke={c} strokeWidth={3} />
    <path d={diff ? 'M0,50 L0,110 L70,110' : 'M0,50 L0,110 L-70,110'} fill="none" stroke={c} strokeWidth={3} />
  </g>
);
export const F20: React.FC = () => {
  const S = useS();
  const GX = 140, GY = 330, GW = 760, GH = 380;
  const bandA = 0.3, bandB = 0.62;
  const graph = S.ease('4.72s', 18);
  const mk = S.on('13.44s') ? lerp(0.45, 0.85, S.ease('13.44s', S.at('15.00s') - S.at('13.44s'))) : 0.45;
  const lv = S.ease('13.84s', S.at('14.60s') - S.at('13.84s')) * (1 - S.ease('15.44s', S.at('16.32s') - S.at('15.44s')));
  // the strip's shade runs #222 → #ddd; the band's edges in that ramp
  const l0 = 0x22 / 255, l1 = 0xdd / 255;
  const bp = lerp(0, l0 + (l1 - l0) * bandA, lv), wp = lerp(1, l0 + (l1 - l0) * bandB, lv);
  const fxOn = lv > 0.005;
  const warm = S.ease('19.92s', 14), therm = S.ease('20.24s', 16);
  const yours = S.ease('26.64s', 16), ring = S.ease('27.12s', 12);
  const q = S.ease('30.96s', 10), grey = S.ease('32.32s', 10), red = S.ease('33.92s', 10);
  const trace = (t: number) => GY + GH - 60 - 220 * (t < bandA ? 0.15 + t * 0.8 : t < bandB ? 0.39 + (t - bandA) * 1.6 : 0.9 + (t - bandB) * 0.1);
  const tPts = Array.from({length: 41}, (_, i) => i / 40);
  const d = tPts.map((t, i) => `${i ? 'L' : 'M'}${GX + t * GW},${trace(t)}`).join(' ');
  const SX = 1360, SY = 840;
  return (
    <>
      <H color={C.red} at="0.30s">Performance and sample schematics</H>
      <In at="1.20s" x={100} y={228} from="fade">
        <div style={{display: 'flex', gap: 30}}>
          {['performance characteristics', 'sample schematics'].map(t => (
            <span key={t} style={{position: 'relative', display: 'inline-block', padding: '8px 22px', background: PAPER, borderRadius: 8, ...txt(28, 700, INK), borderLeft: `8px solid ${C.red}`, marginRight: 40}}>{t}
              <span style={{position: 'absolute', right: -40, top: 8, width: 40, height: 30, background: C.red, borderRadius: '0 8px 8px 0'}} /></span>
          ))}
        </div>
      </In>
      {/* the graph: band, strip (under levels), trace */}
      {graph > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: graph}}>
          <Svg>
            <rect x={GX + bandA * GW} y={GY} width={(bandB - bandA) * GW} height={GH} fill={rgba(C.green, 0.12)} stroke={rgba(C.green, 0.6)} strokeWidth={2} strokeDasharray="8 6" />
            <line x1={GX} y1={GY + GH} x2={GX + GW} y2={GY + GH} stroke={C.dim} strokeWidth={3} />
            <line x1={GX} y1={GY} x2={GX} y2={GY + GH} stroke={C.dim} strokeWidth={3} />
            <path d={d} fill="none" stroke={C.gold} strokeWidth={5} />
          </Svg>
          <Fx x={GX} y={GY + GH + 20} w={GW} h={50} effects={fxOn ? [levels({blackPoint: Math.min(bp, wp - 0.05), whitePoint: wp, gamma: 1})] : []}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 8, background: 'linear-gradient(90deg, #222222, #dddddd)'}} />
          </Fx>
          <div style={{position: 'absolute', left: GX + bandA * GW, top: GY + 8, width: (bandB - bandA) * GW, textAlign: 'center', ...txt(26, 700, C.green)}}>specified range</div>
          <div style={{position: 'absolute', left: GX, top: GY + GH + 80, ...txt(26, 600, C.dim)}}>input →</div>
          <Svg>
            {S.on('13.44s') ? <path d={`M${GX + mk * GW},${GY + GH + 14} l-12,-20 l24,0 Z`} fill={C.gold} /> : null}
          </Svg>
        </div>
      ) : null}
      <Illus x={GX + GW - 110} y={GY - 40} t="sketch" at="4.72s" />
      <Lb at="13.84s" x={GX + 470} y={GY + GH + 76} s={30} c={C.gold} out="s2">accuracy falls off</Lb>
      {/* misbehaving part */}
      <Svg>
        {S.on('9.28s') ? <g opacity={S.ease('9.28s', 10) * (1 - S.ease('s3', 12))}><Chip x={1080} y={420} w={90} h={90} pins={3} /><Cross x={1160} y={360} /></g> : null}
        {/* thermometer and processor */}
        {S.on('19.92s') ? (
          <g opacity={warm * (1 - S.ease('s3', 12))}>
            <rect x={1560} y={300} width={120} height={120} rx={12} fill={rgba(C.red, 0.2 * warm)} stroke={C.slate} strokeWidth={4} style={{filter: `drop-shadow(0 0 ${18 * warm}px ${C.red})`}} />
            <rect x={1440} y={290} width={26} height={150} rx={13} fill="none" stroke={C.text} strokeWidth={3} />
            <circle cx={1453} cy={452} r={20} fill={C.red} />
            <rect x={1446} y={440 - 140 * lerp(0.5, 0.95, therm)} width={14} height={140 * lerp(0.5, 0.95, therm)} fill={C.red} />
            <line x1={1430} y1={440 - 140 * 0.75} x2={1476} y2={440 - 140 * 0.75} stroke={C.gold} strokeWidth={3} />
          </g>
        ) : null}
        {/* sample and yours */}
        {S.on('22.08s') ? <MiniSchem x={SX} y={SY} c={C.slate} o={S.ease('22.08s', 12)} /> : null}
        {yours > 0 ? <MiniSchem x={SX + 6 * (1 - yours)} y={SY} c={C.blue} diff o={0.85 * yours} /> : null}
        {ring > 0 ? <circle cx={SX} cy={SY + 110} r={70} fill="none" stroke={red > 0 ? mix(C.dim, C.red, red) : C.gold} strokeWidth={5} opacity={ring} /> : null}
      </Svg>
      <Lb at="19.92s" x={1590} y={430} s={24} c={C.slate} out="s3">processor</Lb>
      <Lb at="20.24s" x={1270} y={330} w={150} s={26} c={C.gold} right mono out="s3">70 °C</Lb>
      {S.on('17.04s') ? (
        <Paper x={1060} y={500} w={300} h={90} pad="12px 18px" style={{opacity: S.ease('17.04s', 10) * (1 - S.ease('s3', 12))}}>
          <div style={txt(24, 800, INK2)}>storage</div>
          <div style={txt(28, 800, INK)}>rated 0 °C to 70 °C</div>
        </Paper>
      ) : null}
      {S.on('17.04s') && !S.on('s3', 12) ? <Illus x={1060} y={600} t="for example" /> : null}
      <Lb at="22.08s" x={SX - 230} y={SY - 150} s={28} c={C.slate}>sample</Lb>
      <Lb at="26.64s" x={SX + 60} y={SY - 150} s={28} c={C.blue}>yours</Lb>
      <Lb at="25.44s" x={1040} y={600} s={28} c={C.teal} wrap w={760}>sample schematics: the hardware’s vendor driver code</Lb>
      {q > 0 ? <div style={{position: 'absolute', left: SX + 80, top: SY + 70, opacity: q, ...txt(60, 900, red > 0 ? mix(C.dim, C.red, red) : grey > 0 ? C.dim : C.gold)}}>?</div> : null}
      <Lb at="32.32s" x={SX + 160} y={SY + 50} s={28} c={C.dim} out="33.92s">nothing?</Lb>
      <Lb at="33.92s" x={SX + 160} y={SY + 50} s={28} c={C.red}>important</Lb>
    </>
  );
};
