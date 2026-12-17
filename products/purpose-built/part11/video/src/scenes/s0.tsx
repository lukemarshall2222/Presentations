// Scenes for section 0: Cold open (S0-1, S0-2)
import React from 'react';
import {C, MONO, FONT, rgba, useS, In, Svg} from '../kit';
import {Illus} from '../fx';
import {Board, Lb, Pill, Draw, Wheel, lerp, clamp01, mix, txt} from '../motifs';

const BX = 360, BY = 112, BS = 1.3;
// local path of the rose IRQ line: from the dial's pin into the chip, up to the handler card
const ROSE = 'M182,270 L262,270 L262,165 L282,165';

/** The handler card and the flag pennant on the board's code card (local coordinates). */
const HandlerCard: React.FC<{lit: number; o?: number}> = ({lit, o = 1}) => (
  <g opacity={o}>
    <rect x={282} y={132} width={300} height={66} rx={10} fill={mix('#0f1218', rgba(C.rose, 0.3), lit)} stroke={mix(C.line, C.rose, lit)} strokeWidth={3.5} />
    <text x={432} y={175} textAnchor="middle" fill={mix(C.dim, C.text, lit)} fontFamily={MONO} fontWeight={700} fontSize={25}>TIM2_IRQHandler</text>
  </g>
);
const Pennant: React.FC<{up: number}> = ({up}) => (
  <g>
    <line x1={292} y1={330} x2={292} y2={222} stroke={C.lilac} strokeWidth={4} opacity={up > 0 ? 1 : 0.35} />
    <g transform={`translate(292,224) scale(1,${clamp01(up)})`} opacity={clamp01(up * 2)}>
      <path d="M0,0 L296,0 L282,22 L296,44 L0,44 Z" fill={rgba(C.lilac, 0.22)} stroke={C.lilac} strokeWidth={3} strokeLinejoin="round" />
      <text x={14} y={31} fill={C.lilac} fontFamily={MONO} fontWeight={700} fontSize={22}>gFeedChicken = TRUE</text>
    </g>
  </g>
);

// S0-1: one timer, one fed chicken
export const F01: React.FC = () => {
  const S = useS();
  const dial = S.ease('11.04s', 14) * (1 - S.ease('s1', 24));
  const rose = S.ease('14.12s', 14);
  const lit = S.ease('17.04s', 10);
  const pen = S.ease('18.48s', 12) * (1 - S.ease('22.56s', 18, 8)) + S.ease('32.64s', 12);
  const loop = S.ease('21.20s', 30);
  const grainP = S.lin('22.56s', 40);
  const hatch = S.ease('22.56s', 10);
  const bill = (k: string) => S.ease(k, 14);
  // the bill: outline rectangles round each piece (local coords) and a numbered chip along the bottom
  const outline = (p: number, x: number, y: number, w: number, h: number) => p > 0 ? <rect x={x} y={y} width={w} height={h} rx={14} fill="none" stroke={C.gold} strokeWidth={4} strokeDasharray={`${(w + h) * 2} ${(w + h) * 2}`} strokeDashoffset={(w + h) * 2 * (1 - p)} /> : null;
  return (
    <>
      <Svg>
        <Board x={BX} y={BY} s={BS} dial={dial} hatch={hatch} grain={grainP}
          o={{chip: S.ease('0.88s', 14), chicken: S.ease('3.28s', 12), button: S.ease('4.32s', 12), fox: S.ease('5.44s', 12), feeder: S.ease('6.80s', 12), dial: S.ease('7.92s', 12), label: S.ease('9.12s', 10)}}>
          {S.on('0.88s') ? <HandlerCard lit={lit} o={S.ease('0.88s', 14)} /> : null}
          <Draw d={ROSE} p={rose} c={C.rose} w={8} len={260} />
          {S.on('18.48s') ? <Pennant up={pen} /> : null}
          {loop > 0 ? (
            <g>
              <ellipse cx={440} cy={360} rx={125} ry={42} fill="none" stroke={rgba(C.blue, 0.35)} strokeWidth={4} />
              {(() => { const a = loop * 2 * Math.PI * 1.25 + Math.PI; return <circle cx={440 + Math.cos(a) * 125} cy={360 + Math.sin(a) * 42} r={11} fill={C.blue} stroke={C.text} strokeWidth={2.5} />; })()}
              <text x={440} y={370} textAnchor="middle" fill={C.blue} fontFamily={FONT} fontWeight={700} fontSize={24} opacity={0.9}>main loop</text>
            </g>
          ) : null}
          {outline(bill('30.48s'), 274, 124, 316, 82)}
          {outline(bill('32.64s'), 280, 214, 316, 64)}
        </Board>
      </Svg>
      {/* (1) two manual tabs slide out of the board's top edge */}
      {S.on('28.04s') ? [0, 1].map(k => (
        <div key={k} style={{position: 'absolute', left: BX + 285 * BS + k * 230, top: lerp(BY + 100, BY + 22, S.ease('28.04s', 16, k * 4)), width: 210, height: 60, borderRadius: '12px 12px 0 0', background: rgba(C.slate, 0.18), border: `2.5px solid ${C.gold}`, borderBottom: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: S.ease('28.04s', 10, k * 4), ...txt(24, 700, C.text)}}>{k === 0 ? 'peripheral pages' : 'interrupt pages'}</div>
      )) : null}
      {/* (3) a one-row vector table under the board */}
      <In at="31.12s" x={549} y={748} w={740} from="up">
        <div style={{display: 'flex', alignItems: 'center', gap: 18, border: `3px solid ${C.gold}`, borderRadius: 12, padding: '10px 20px', background: rgba(C.panel, 0.9)}}>
          <span style={txt(28, 700, C.dim)}>vector table:</span>
          <span style={txt(28, 700, C.rose, true)}>TIM2_IRQHandler</span>
        </div>
      </In>
      {/* the bill along the bottom edge */}
      <div style={{position: 'absolute', left: 100, top: 935, width: 1720, display: 'flex', justifyContent: 'center', gap: 22}}>
        {[['28.04s', 'registers, two parts of the manual'], ['30.48s', 'a handler'], ['31.12s', 'a vector table entry'], ['32.64s', 'a shared flag']].map(([k, t], i) => (
          <div key={i} style={{opacity: S.on(k) ? Math.min(1, S.sp(k) * 1.6) : 0, transform: `translateY(${(1 - S.sp(k)) * 20}px)`, display: 'flex', alignItems: 'center', gap: 10}}>
            <span style={{...txt(26, 800, C.bg, true), background: C.gold, borderRadius: 8, padding: '2px 10px'}}>{i + 1}</span>
            <span style={txt(28, 700, C.text)}>{t}</span>
          </div>
        ))}
      </div>
    </>
  );
};

// S0-2: should this be an interrupt? Then the title, and the wheel's first tick
export const F02: React.FC = () => {
  const S = useS();
  const pulse = S.on('0.96s') ? 0.55 + 0.45 * Math.sin(clamp01(S.lin('0.96s', 24)) * Math.PI) : 1;
  const refill = S.ease('2.80s', 8);
  const run = S.lin('2.80s', 120, 8);
  const dial = refill * (1 - run);
  const drain = S.ease('3.84s', 26);
  const mv = S.ease('s2', 22);
  const bx = lerp(BX, 90, mv), by = lerp(BY, 600, mv), bs = lerp(BS, 0.5, mv);
  const qd = S.ease('11.52s', 18);
  const qx = lerp(680, 1330, qd), qy = lerp(330, 830, qd), qs = lerp(1, 0.4, qd);
  const step = S.ease('13.36s', 10);
  const preO = 1 - mv;
  return (
    <>
      <Svg>
        <Board x={bx} y={by} s={bs} dial={dial} dimAll={1} o={{chip: 1, chicken: 1, button: 1, fox: 1, feeder: 1, dial: 1, label: 1}}>
          <HandlerCard lit={0} o={0.4} />
          <path d={ROSE} stroke={mix(C.rose, C.dim, 0)} strokeWidth={8} fill="none" strokeLinecap="round" opacity={pulse} />
          <Draw d={ROSE} p={drain} c={'#5a5f6b'} w={9} len={260} />
        </Board>
        {S.on('s2') ? (
          <g opacity={S.ease('s2', 16)}>
            <Wheel cx={1460} cy={560} R={210} step={step} counter={null} booth={false} bulbs={1} />
          </g>
        ) : null}
      </Svg>
      {S.on('s2') ? <Illus x={1400} y={900} at="s2" /> : null}
      <div style={{position: 'absolute', inset: 0, opacity: preO}}>
        <Lb at="4.92s" x={BX - 10} y={BY + 405 * BS} s={34} c={C.dim} wt={700} it>it only waits</Lb>
      </div>
      {S.on('6.64s') && !S.on('s2') ? (
        <div style={{position: 'absolute', left: qx - 60, top: qy - 80, width: 120, textAlign: 'center', transform: `scale(${qs * Math.min(1, S.sp('6.64s') * 1.2)})`, ...txt(150, 800, C.gold)}}>?</div>
      ) : null}
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: preO}}>
        <div style={{position: 'absolute', left: 520, top: 830, display: 'flex', gap: 28}}>
          <div style={{opacity: S.on('9.52s') ? Math.min(1, S.sp('9.52s') * 1.6) : 0}}><Pill c={C.blue} s={34}>1 · set it up properly</Pill></div>
          <div style={{opacity: S.on('11.52s') ? Math.min(1, S.sp('11.52s') * 1.6) : 0}}><Pill c={C.gold} s={34}>2 · should you have?</Pill></div>
        </div>
      </div>
      {S.on('s2') ? (
        <div style={{position: 'absolute', left: 120, top: 250, opacity: Math.min(1, S.sp('s2') * 1.5), transform: `translateY(${(1 - S.sp('s2')) * 40}px)`}}>
          <div style={{...txt(128, 800, C.text), lineHeight: 1.02}}>Wait for<br />the Tick</div>
          <div style={{height: 10, width: 420 * S.ease('s2', 20, 4), background: C.gold, borderRadius: 5, marginTop: 26}} />
        </div>
      ) : null}
    </>
  );
};
