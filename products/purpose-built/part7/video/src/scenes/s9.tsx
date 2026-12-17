// Scenes for section 9: The facade (S9-1 … S9-3)
import React from 'react';
import {shadowsHighlights} from '@remotion/effects/shadows-highlights';
import {linearGradientTint} from '@remotion/effects/linear-gradient-tint';
import {C, MONO, FONT, rgba, useS, In, H, Svg, Arrow} from '../kit';
import {Fx, Illus} from '../fx';
import {Lb, Pill, Draw, lerp, clamp01, mix, txt, Ok, Pipe, Facade, WOOD, PIPE} from '../motifs';
import {LOOP, ABox, MapCard} from './s8';

// ---------------------------------------------------------------- S9-1: the organ's façade, then the alien
const SLOTS = ['IOSetDir', 'IOToggle', 'IOSet', 'IOClear'];
const GLYPH = 'ΨϞЖξʘλѮζΔϟЮΩ';
const Scientist: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x},${y})`}>
    <circle cx={0} cy={-150} r={36} fill={rgba(C.blue, 0.25)} stroke={C.blue} strokeWidth={4} />
    <path d="M-60,0 L-60,-70 Q-60,-104 -26,-104 L26,-104 Q60,-104 60,-70 L60,0 Z" fill={rgba(C.blue, 0.18)} stroke={C.blue} strokeWidth={4} />
    <path d="M78,-40 L78,-74 L96,-74 L96,-40 L112,-8 L62,-8 Z" fill={rgba(C.green, 0.3)} stroke={C.green} strokeWidth={4} strokeLinejoin="round" />
  </g>
);
const Interp: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x},${y})`}>
    <circle cx={0} cy={-150} r={36} fill={rgba(C.slate, 0.25)} stroke={C.slate} strokeWidth={4} />
    <path d="M-60,0 L-60,-70 Q-60,-104 -26,-104 L26,-104 Q60,-104 60,-70 L60,0 Z" fill={rgba(C.slate, 0.18)} stroke={C.slate} strokeWidth={4} />
    <path d="M-44,-40 L44,-40 M30,-52 L44,-40 L30,-28" fill="none" stroke={C.text} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);
const Alien: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x},${y})`}>
    <path d="M-22,-150 L-36,-186 M22,-150 L36,-186" stroke={C.green} strokeWidth={4} strokeLinecap="round" />
    <circle cx={-36} cy={-190} r={7} fill={C.green} /><circle cx={36} cy={-190} r={7} fill={C.green} />
    <ellipse cx={0} cy={-122} rx={44} ry={34} fill={rgba(C.green, 0.25)} stroke={C.green} strokeWidth={4} />
    <path d="M-40,0 L-34,-76 Q0,-96 34,-76 L40,0 Z" fill={rgba(C.green, 0.18)} stroke={C.green} strokeWidth={4} strokeLinejoin="round" />
  </g>
);
const Bubble: React.FC<{x: number; y: number; t: string; c?: string; o?: number}> = ({x, y, t, c = C.text, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, padding: '10px 22px', borderRadius: 18, background: C.panel, border: `2.5px solid ${rgba(C.slate, 0.8)}`, ...txt(30, 600, c, true), whiteSpace: 'pre'}}>{t}</div>
);

export const F30: React.FC = () => {
  const S = useS();
  const SAY = 'x = y + 2, where y = 1';
  const barO = S.lin('0.20s', 10) * (1 - S.lin('6.56s', 10));
  const caseIn = S.lin('6.56s', 12);
  const front = S.ease('7.60s', 26);
  const aside = S.ease('17.56s', 22);
  // the tangle behind the façade
  const tangle = Array.from({length: 26}, (_, k) => ({x: 640 + ((k * 137) % 640), h: 80 + ((k * 89) % 360), w: 14 + ((k * 7) % 18)}));
  const icons = S.lin('18.72s', 12);
  const say = S.lin('22.40s', 10);
  const pass1 = S.ease('28.32s', 22), glyph = S.lin('30.00s', 18);
  const pass2 = S.ease('33.92s', 22);
  const hop = S.on('35.72s') ? Math.sin(Math.PI * clamp01((S.f - S.at('35.72s')) / 14)) * 30 : 0;
  const isFacade = S.on('30.96s');
  const adaptT = SAY.split('').map((ch, k) => (ch === ' ' || k / SAY.length > glyph ? ch : GLYPH[k % GLYPH.length])).join('');
  const SX = 220, SY = 400, AX = 1180;
  return (
    <>
      <H color={C.teal} at="0.20s">Translate, or simplify?</H>
      {/* the I/O module grows */}
      {barO > 0 ? (
        <div style={{position: 'absolute', left: 140, top: 236, width: 1640, height: 96, boxSizing: 'border-box', opacity: barO, borderRadius: 14, border: `3px solid ${C.teal}`, background: rgba(C.teal, 0.1), display: 'flex', alignItems: 'center', gap: 14, padding: '0 20px'}}>
          <span style={{...txt(30, 800, C.teal), marginRight: 10}}>I/O module</span>
          {[...SLOTS, '', '', '', ''].map((t, k) => {
            const o = S.lin('1.52s', 8, k * 9);
            return <div key={k} style={{opacity: o, transform: `scale(${0.7 + 0.3 * o})`, padding: '4px 14px', minWidth: 60, height: 44, boxSizing: 'border-box', borderRadius: 10, border: `2.5px ${t ? 'solid' : 'dashed'} ${rgba(C.teal, 0.8)}`, ...txt(26, 700, C.teal, true)}}>{t}</div>;
          })}
        </div>
      ) : null}
      {/* the organ case: the tangle, then the façade across its front */}
      {S.on('6.56s') && aside < 1 ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: caseIn * (1 - aside), transform: `translateX(${-aside * 700}px)`}}>
          <Svg>
            <path d="M600,960 L600,420 Q600,350 670,350 L1250,350 Q1320,350 1320,420 L1320,960" fill={rgba(WOOD, 0.08)} stroke={WOOD} strokeWidth={5} />
            {tangle.map((p, k) => <Pipe key={k} x={p.x} yBase={900} h={p.h} w={p.w} c={PIPE} o={0.55} />)}
            {Array.from({length: 9}, (_, k) => <line key={'t' + k} x1={630 + k * 70} y1={420 + (k % 3) * 40} x2={700 + ((k * 211) % 560)} y2={880 - (k % 4) * 60} stroke={rgba(WOOD, 0.8)} strokeWidth={3} />)}
            <rect x={640} y={900} width={640} height={40} rx={6} fill={rgba(WOOD, 0.3)} stroke={WOOD} strokeWidth={3} />
            {front > 0 ? (
              <g transform={`translate(${(1 - front) * -760},0)`}>
                <rect x={620} y={380} width={680} height={520} fill={C.bg} />
                <Facade x0={640} x1={1280} yBase={900} hMax={500} n={11} />
              </g>
            ) : null}
          </Svg>
          <Illus x={600} y={970} t="illustration: an organ's façade" />
          <Lb at="7.60s" d={20} x={1350} y={380} s={30} c={PIPE} wt={800}>the façade</Lb>
          {S.on('12.00s') ? (
            <div style={{position: 'absolute', left: 1350, top: 640, opacity: S.lin('12.00s', 8)}}>
              <Pill c={S.on('14.64s') ? C.slate : C.dim} s={28}>{S.on('14.64s') ? 'the processor' : 'complicated library'}</Pill>
              <div style={{...txt(24, 600, C.dim), marginTop: 8}}>hidden behind it</div>
            </div>
          ) : null}
        </div>
      ) : null}
      {/* the scientist, the interpreter, the alien */}
      {S.on('18.72s') ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: icons}}>
          <Svg>
            <Scientist x={420} y={760} />
            <Interp x={960} y={760} />
            <g transform={`translate(0,${-hop})`}><Alien x={1500} y={760} /></g>
          </Svg>
          {[['scientist', 420], ['interpreter', 960], ['alien', 1500]].map(([t, x]: any) => (
            <div key={t} style={{position: 'absolute', left: x - 150, width: 300, top: 776, textAlign: 'center', ...txt(28, 700, C.dim)}}>{t}</div>
          ))}
        </div>
      ) : null}
      {S.on('26.48s') ? (
        <div style={{position: 'absolute', left: 860, width: 200, top: 826, textAlign: 'center', opacity: S.lin('26.48s', 8)}}>
          <Pill c={isFacade ? C.gold : C.teal} s={28} solid>{isFacade ? 'facade' : 'adapter'}</Pill>
        </div>
      ) : null}
      {S.on('22.40s') ? <Bubble x={SX} y={SY} t={SAY} o={say} /> : null}
      {/* the adapter's take: the same statement, re-lettered */}
      {S.on('28.32s') ? <Bubble x={lerp(SX, AX, pass1)} y={lerp(SY, 270, pass1)} t={adaptT} c={glyph > 0 ? C.green : C.text} o={isFacade ? 0.6 : 1} /> : null}
      <Lb at="30.00s" x={AX - 170} y={280} s={26} c={C.teal} wt={800}>adapter</Lb>
      {/* the facade's take: just the answer */}
      {S.on('33.92s') ? <Bubble x={lerp(SX, AX, pass2)} y={lerp(SY, 420, pass2)} t={pass2 > 0.5 ? 'x = 3' : SAY} c={C.gold} /> : null}
      <Lb at="33.92s" d={22} x={AX - 170} y={430} s={26} c={C.gold} wt={800}>facade</Lb>
      <Lb at="38.00s" x={AX} y={336} s={28} c={C.teal} wt={700}>changes the language</Lb>
      <Lb at="41.20s" x={AX} y={486} s={28} c={C.gold} wt={700}>changes how much you have to know</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S9-2: arguments sink behind the facade bar
const LH = 28 * 1.45;
export const F31: React.FC = () => {
  const S = useS();
  const CX = 520, CY = 236, CW = 880;
  const CH = 2 + 16 + 7 * LH + 16 + 2;
  const ly = (i: number) => CY + 2 + 16 + i * LH;
  const tx = (col: number) => CX + 2 + 12 + 8 + 16.8 + col * 16.8;
  const cardO = S.lin('4.40s', 12);
  // per-line rewrites
  const sink1 = S.ease('6.32s', 22), name1 = S.lin('7.12s', 8);
  const sink2 = S.ease('9.76s', 22), name2 = S.lin('10.56s', 8);
  const bar = S.ease('21.20s', 20);
  const rest = S.ease('21.20s', 24);
  const dly = S.lin('15.20s', 8) * (1 - S.lin('18.48s', 8));
  const sweep = S.on('18.48s') ? clamp01((S.f - S.at('18.48s')) / 24) : 0;
  // the shadows layer behind the bar
  const layerO = S.lin('23.52s', 12);
  const f0 = S.at('24.64s'), f1 = S.at('28.88s');
  const up = clamp01((S.f - f0) / 17), down = clamp01((S.f - f1) / 19);
  const shadows = 1.0 * up * (1 - down);
  const fxOn = S.f >= f0 && S.f <= f1 + 19;
  const LX = CX, LY = 690, LW = CW, LHt = 300;
  const shown = (k: string) => S.lin(k, 8) * (1 - S.lin('28.88s', 10));
  const dark = '#13161b', darkS = '#1a1e24', darkT = '#2a2f38';
  const led = S.on('4.40s') ? (S.on('14.32s') ? 0 : 1) : 0;
  return (
    <>
      <H color={C.blue} at="0.20s">The LED facade</H>
      {/* the hidden works, drawn very dark; only the shadows lift reveals them */}
      {S.on('23.52s') ? (
        <Fx x={LX} y={LY} w={LW} h={LHt} effects={fxOn ? [0, 1, 2].map(() => shadowsHighlights({shadows: Math.max(-1, Math.min(1, shadows)), highlights: 0})) : []}>
          <div style={{position: 'absolute', inset: 0, background: '#0a0b0e', borderRadius: 14}} />
          {[['I/O pin handler', 40, 34, 380, 80], ['I/O map', 480, 34, 360, 80], ['HAL', 40, 150, 800, 64]].map(([t, x, y, w, h]: any) => (
            <div key={t} style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', borderRadius: 12, border: `3px solid ${darkS}`, background: dark, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(30, 800, darkT)}}>{t}</div>
          ))}
          <div style={{position: 'absolute', left: 240, top: 228, width: 400, height: 56, boxSizing: 'border-box', borderRadius: 8, border: `3px solid ${darkS}`, background: dark}} />
        </Fx>
      ) : null}
      {/* an overlay fades the hidden layer in (never the Fx wrapper's opacity) */}
      {S.on('23.52s') && layerO < 1 ? <div style={{position: 'absolute', left: LX - 2, top: LY - 2, width: LW + 4, height: LHt + 4, background: C.bg, opacity: 1 - layerO}} /> : null}
      {[['I/O pin handler', '25.76s', LY + 56], ['I/O map', '26.96s', LY + 56], ['HAL', '27.60s', LY + 162]].map(([t, k, y]: any, i) => {
        const o = shown(k);
        if (o <= 0) return null;
        return <div key={t} style={{position: 'absolute', left: LX + LW + 24, top: y + (i === 1 ? 44 : 0), opacity: o, ...txt(28, 700, C.teal)}}>← {t}</div>;
      })}
      {/* the main loop card, rebuilt line by line so arguments can leave their calls */}
      {S.on('4.40s') ? (
        <div style={{position: 'absolute', left: CX, top: CY, width: CW, height: CH, boxSizing: 'border-box', opacity: cardO, borderRadius: 16, background: '#10141c', border: `2px solid ${rgba(C.slate, 0.45)}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)'}}>
          {LOOP.map((l, i) => (
            <div key={i} style={{position: 'absolute', left: 12, top: 16 + i * LH, height: LH, width: 8, borderRadius: 3, background: l.g === 'b' ? C.blue : C.teal}} />
          ))}
          {sweep > 0 && sweep < 1 ? <div style={{position: 'absolute', left: 0, right: 0, top: 16 + sweep * 7 * LH - 30, height: 60, background: `linear-gradient(180deg, transparent, ${rgba(C.gold, 0.22)}, transparent)`}} /> : null}
        </div>
      ) : null}
      {S.on('4.40s') ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: cardO}}>
          {LOOP.map((l, i) => {
            const y = ly(i);
            const base: React.CSSProperties = {position: 'absolute', top: y, ...txt(28, 600, C.text, true), lineHeight: `${LH}px`, whiteSpace: 'pre'};
            if (i === 1 || i === 3) {
              const nm = i === 1 ? ['IOSetDir', 'LEDInit'] : ['IOToggle', 'LEDBlink'];
              const col0 = i === 1 ? 4 : 8;
              const sk = i === 1 ? sink1 : sink2, nmP = i === 1 ? name1 : name2;
              return (
                <React.Fragment key={i}>
                  <div style={{...base, left: tx(col0), opacity: 1 - nmP}}>{nm[0]}</div>
                  <div style={{...base, left: tx(col0), opacity: nmP, color: C.blue}}>{nm[1]}</div>
                  <div style={{...base, left: tx(col0 + (nmP > 0.5 ? nm[1].length : nm[0].length)), opacity: sk > 0.5 ? 1 : 0}}>();</div>
                  <div style={{...base, left: tx(col0 + nm[0].length) + lerp(0, 0, sk), opacity: sk > 0 ? 0 : 1}}>{i === 1 ? '(LED_PORT, LED_PIN, OUTPUT);' : '(LED_PORT, LED_PIN);'}</div>
                </React.Fragment>
              );
            }
            return <div key={i} style={{...base, left: tx(0), color: C.text, textShadow: i === 4 && dly > 0 ? `0 0 ${18 * dly}px ${C.gold}` : undefined}}>{i === 2 ? <>{'    while (1) { '}<span style={{color: rgba(C.green, 0.8)}}>// spin forever</span></> : l.t}</div>;
          })}
        </div>
      ) : null}
      {/* the sunk argument lists */}
      {[[1, sink1, '(LED_PORT, LED_PIN, OUTPUT)', 4 + 8], [3, sink2, '(LED_PORT, LED_PIN)', 8 + 8]].map(([i, sk, t, col]: any) => {
        if (sk <= 0) return null;
        const y0 = ly(i), y1 = CY + CH + 6 + (i === 1 ? 0 : 44);
        const x1 = i === 1 ? CX + 40 : CX + 420;
        return (
          <div key={i} style={{position: 'absolute', left: lerp(tx(col), x1, sk), top: lerp(y0, y1, sk) + rest * 40, opacity: (1 - 0.45 * sk) * (1 - rest), ...txt(28, 600, C.dim, true), lineHeight: `${LH}px`, whiteSpace: 'pre'}}>{t}</div>
        );
      })}
      {/* the LED beside LEDBlink changes state once */}
      {S.on('4.40s') ? (
        <svg style={{position: 'absolute', left: CX + CW + 20, top: ly(3) - 4, opacity: cardO}} width={60} height={50}>
          <circle cx={26} cy={25} r={22} fill={led ? rgba(C.gold, 0.4) : 'none'} />
          <path d="M14,12 L38,12 L26,32 Z" fill={led ? C.gold : rgba(C.gold, 0.1)} stroke={C.gold} strokeWidth={3} strokeLinejoin="round" />
          <line x1={13} y1={36} x2={39} y2={36} stroke={C.gold} strokeWidth={3} />
        </svg>
      ) : null}
      <Lb at="14.32s" x={CX + CW + 84} y={ly(3) - 2} s={26} c={C.gold} wt={700} out="21.20s">one flip per call</Lb>
      <Lb at="15.20s" x={CX + CW + 20} y={ly(4) + 30} s={26} c={C.dim} wt={700} out="21.20s">delay stays in main</Lb>
      <Lb at="18.48s" d={24} x={CX + CW + 20} y={ly(5) + 40} s={26} c={C.green} wt={700} out="21.20s">no LED_PORT, no LED_PIN ✓</Lb>
      {/* the facade bar */}
      {bar > 0 ? (
        <div style={{position: 'absolute', left: CX + (1 - bar) * -400, top: CY + CH + 24, width: CW, height: 62, boxSizing: 'border-box', opacity: Math.min(1, bar * 1.5), borderRadius: 12, border: `3px solid ${C.teal}`, background: mix(C.bg, C.teal, 0.2), display: 'flex', alignItems: 'center', gap: 18, padding: '0 20px'}}>
          <span style={{...txt(24, 800, C.teal), letterSpacing: 2}}>FACADE</span>
          <span style={{...txt(28, 700, C.text, true)}}>LEDInit() · LEDBlink()</span>
          {S.on('38.96s') ? <span style={{opacity: S.lin('38.96s', 8), marginLeft: 6, width: 160, height: 40, boxSizing: 'border-box', borderRadius: 8, border: `2.5px dashed ${C.teal}`}} /> : null}
        </div>
      ) : null}
      <Lb at="30.16s" x={140} y={ly(0)} w={340} s={28} c={C.blue} wt={700} wrap>main: unchanged</Lb>
      {/* s4: pins, struck; LED */}
      {S.on('32.48s') ? (
        <div style={{position: 'absolute', left: 140, top: ly(2) + 10, opacity: S.lin('32.48s', 8)}}>
          <span style={{position: 'relative', ...txt(30, 700, C.dim)}}>pins<span style={{position: 'absolute', left: -4, right: -4, top: '52%', height: 4, background: C.red, transform: `scaleX(${S.ease('32.48s', 10, 4)})`, transformOrigin: 'left'}} /></span>
        </div>
      ) : null}
      <In at="34.16s" x={140} y={ly(4)} from="pop"><Pill c={C.blue} s={30}>LED</Pill></In>
    </>
  );
};

// ---------------------------------------------------------------- S9-3: three architectures, one tint
const AW = 280;
/** HAL bar and chip as SVG, the HAL's lower edge notched to fit the chip (pattern a or b). */
const halPath = (x: number, y: number, w: number, pat: number[]) => {
  let d = `M${x},${y} L${x + w},${y} L${x + w},${y + 64}`;
  const n = pat.length, seg = w / n;
  for (let k = n - 1; k >= 0; k--) {
    const x1 = x + (k + 1) * seg, x0 = x + k * seg, dd = pat[k] * 14;
    d += ` L${x1},${y + 64 - dd} L${x0},${y + 64 - dd}`;
  }
  return d + ` L${x},${y} Z`;
};
const chipPath = (x: number, y: number, w: number, pat: number[]) => {
  const n = pat.length, seg = w / n;
  let d = `M${x},${y + 74}`;
  for (let k = 0; k < n; k++) {
    const dd = pat[k] * 14;
    d += ` L${x + k * seg},${y - dd} L${x + (k + 1) * seg},${y - dd}`;
  }
  return d + ` L${x + w},${y + 74} Z`;
};
const PA = [0, 1, 0, 0, 1, 0], PB = [1, 0, 1, 1, 0, 1];
const lerpPat = (a: number[], b: number[], t: number) => a.map((v, k) => lerp(v, b[k], t));

export const F32: React.FC = () => {
  const S = useS();
  const X0 = [100, 690, 1280];
  const bx = (k: number) => X0[k] + (k === 0 ? 140 : 220);
  const inA = S.lin('0.56s', 12), inB = S.lin('6.16s', 12), inC = S.lin('9.68s', 12);
  const ledDrop = S.ease('11.80s', 20);
  const mainC = 420 - 100 * S.ease('11.80s', 14);
  const refeed = S.ease('15.20s', 18);
  const tint = S.lin('18.08s', 16) * (1 - S.lin('21.12s', 14));
  const fxOn = S.f >= S.at('18.08s') && S.f <= S.at('21.12s', 14);
  const swapOut = S.ease('23.44s', 18), swapIn = S.ease('23.44s', 18, 14);
  const refit = S.ease('26.48s', 16);
  const HY = 650, CYp = 740;
  const col = (k: number, o: number) => {
    if (o <= 0) return null;
    const x = bx(k);
    const mainY = k === 0 ? 560 : k === 1 ? 420 : mainC;
    const pat = k === 2 ? lerpPat(PA, PB, refit) : PA;
    return (
      <div key={k} style={{position: 'absolute', left: 0, top: 0, width: 1840, height: 900, opacity: o}}>
        <svg width={1840} height={900} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <path d={halPath(x, HY, AW, pat)} fill={mix(C.bg, C.teal, 0.16)} stroke={C.teal} strokeWidth={3} strokeLinejoin="round" />
          {k === 2 ? (
            <>
              <g transform={`translate(${swapOut * 360},0)`} opacity={1 - swapOut}>
                <path d={chipPath(x, CYp, AW, PA)} fill={mix(C.bg, C.slate, 0.16)} stroke={C.slate} strokeWidth={3} strokeLinejoin="round" />
              </g>
              {swapIn > 0 ? (
                <g transform={`translate(${(1 - swapIn) * 360},0)`} opacity={swapIn}>
                  <path d={chipPath(x, CYp, AW, PB)} fill={mix(C.bg, C.copper, 0.16)} stroke={C.copper} strokeWidth={3} strokeLinejoin="round" />
                </g>
              ) : null}
            </>
          ) : <path d={chipPath(x, CYp, AW, PA)} fill={mix(C.bg, C.slate, 0.16)} stroke={C.slate} strokeWidth={3} strokeLinejoin="round" />}
          {k > 0 ? <line x1={x + AW / 2} y1={590} x2={x + AW / 2} y2={HY} stroke={C.teal} strokeWidth={4} /> : null}
          {k > 0 ? <line x1={x + AW / 2} y1={k === 2 ? 500 : mainY + 80} x2={x + AW / 2} y2={520} stroke={C.blue} strokeWidth={4} /> : null}
          {k === 2 && ledDrop > 0 ? <line x1={x + AW / 2} y1={mainY + 80} x2={x + AW / 2} y2={420} stroke={C.blue} strokeWidth={4} opacity={ledDrop} /> : null}
        </svg>
        <div style={{position: 'absolute', left: x, top: HY + 12, width: AW, textAlign: 'center', ...txt(28, 800, C.teal)}}>HAL</div>
        <div style={{position: 'absolute', left: x, top: CYp + 22, width: AW, textAlign: 'center', ...txt(28, 800, k === 2 && swapIn > 0.5 ? C.copper : C.slate)}}>{k === 2 && swapIn > 0.5 ? 'any chip' : 'chip'}</div>
        <ABox x={x} y={mainY} w={AW} h={80} c={C.blue} t="Main" />
        {k > 0 ? <ABox x={x} y={520} w={AW} h={70} c={C.teal} t="I/O pin handler" s={26} /> : null}
        {k > 0 ? <div style={{position: 'absolute', left: X0[k] - 10, top: 0, transform: 'scale(0.9)', transformOrigin: 'left top'}}><MapCard x={0} y={400 / 0.9 - 30} /></div> : null}
      </div>
    );
  };
  const feedY = (k: number) => (k === 1 ? 460 : lerp(mainC + 40, 455, refeed));
  return (
    <>
      <H color={C.gold} at="0.20s">Increasing abstraction</H>
      <Fx x={0} y={220} w={1920} h={660} effects={fxOn ? [linearGradientTint({start: [0, 0.5], end: [1, 0.5], startColor: C.slate, endColor: C.teal, amount: Math.max(0, Math.min(1, 0.35 * tint))})] : []}>
        <div style={{position: 'absolute', left: 0, top: -220, width: 1920, height: 1080}}>
          {col(0, inA)}{col(1, inB)}{col(2, inC)}
          {/* the LED box in (c) */}
          {ledDrop > 0 ? (
            <div style={{position: 'absolute', left: bx(2), top: 420 - (1 - ledDrop) * 80, width: AW, height: 80, boxSizing: 'border-box', opacity: ledDrop, borderRadius: 12, border: `3px solid ${C.blue}`, borderBottom: `6px solid ${C.teal}`, background: mix(C.bg, C.blue, 0.16), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(30, 800, C.blue)}}>LED</div>
          ) : null}
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            {[1, 2].map(k => {
              const o = k === 1 ? inB : inC;
              if (o <= 0) return null;
              return <path key={k} d={`M${X0[k] - 10 + 189},${455} L${bx(k)},${feedY(k)}`} stroke={C.teal} strokeWidth={4} strokeDasharray="4 9" strokeLinecap="round" opacity={o} />;
            })}
            {S.on('27.52s') ? <line x1={bx(2) - 20} y1={HY - 4} x2={bx(2) + AW + 20} y2={HY - 4} stroke={C.gold} strokeWidth={4} strokeDasharray="10 8" opacity={S.lin('27.52s', 8)} /> : null}
          </svg>
        </div>
      </Fx>
      <Lb at="4.00s" x={bx(0)} y={240} w={AW} s={32} c={C.dim} wt={800} center>(a)</Lb>
      <Lb at="7.52s" x={bx(1)} y={240} w={AW} s={32} c={C.dim} wt={800} center>(b)</Lb>
      <Lb at="11.80s" x={bx(2)} y={240} w={AW} s={32} c={C.dim} wt={800} center>(c)</Lb>
      <Svg>
        <Arrow x1={160} y1={912} x2={1780} y2={912} at="19.72s" color={C.gold} w={6} dur={20} />
      </Svg>
      <Lb at="19.72s" x={160} y={936} w={1620} s={30} c={C.gold} wt={700} center>increasing abstraction</Lb>
      <Lb at="27.52s" x={bx(2) - 190} y={HY - 40} s={24} c={C.gold} wt={700}>above</Lb>
      {S.on('30.36s') ? [mainC + 18, 438].map((y, k) => <div key={k} style={{position: 'absolute', left: bx(2) + AW + 12, top: y, opacity: S.lin('30.36s', 8, k * 4)}}><Ok s={40} /></div>) : null}
    </>
  );
};
