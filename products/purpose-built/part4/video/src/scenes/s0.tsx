// Scenes for section 0: Cold open (S0-1 an embedded system, S0-2 the board arrives)
import React from 'react';
import {C, MONO, rgba, useS, In, H, Svg, Arrow} from '../kit';
import {Illus} from '../fx';
import {Lb, Pill, Board, BP, Role, Cursor, Paper, Lines, Draw, Tick, txt, lerp, clamp01, bump, mix, PAPER, INK} from '../motifs';

// ================================================================ S0-1 An embedded system
export const F01: React.FC = () => {
  const S = useS();
  const BX = 960, BY = 770, s = 1.15;
  const chip = S.sp('0.64s', 0, {damping: 16});
  const pins = S.ease('4.16s', 24);
  const e = (k: string, d = 16) => S.ease(k, d);
  const drv = S.sp('14.56s', 0, {damping: 14});
  const ticks = S.ease('16.88s', 22);
  const app = S.sp('19.68s', 0, {damping: 14});
  const fade = S.ease('23.84s', 18);
  const br = S.ease('23.84s', 24, 6);
  const cur = S.ease('25.64s', 26);
  const W = (k: string) => [BX + BP[k][0] * s, BY + BP[k][1] * s];
  const DY = 470, DH = 84, AY = 318, AH = 100;
  return (
    <>
      <H color={C.slate} at="0.30s">An embedded system</H>
      <Svg>
        <g transform={`translate(0,${(1 - chip) * 50})`} opacity={clamp01(chip * 1.6)}>
          <Board x={BX} y={BY} s={s} pins={pins} led={e('9.12s')} btn={e('10.08s')} sens={e('10.88s')} mot={e('11.76s')} />
        </g>
        {/* drivers' ticks into each peripheral's pin */}
        {ticks > 0 ? ['led', 'btn', 'sens', 'mot'].map((k, i) => {
          const [px] = W(k);
          const xx = lerp(BX, px, 0.72);
          return <Draw key={k} d={`M${xx},${DY + DH} L${xx},${W(k)[1] - 40}`} p={clamp01(ticks * 1.6 - i * 0.2)} c={C.teal} w={4} len={400} dash={undefined} o={1 - 0.6 * fade} />;
        }) : null}
        {/* the gold bracket: this video */}
        {br > 0 ? <rect x={BX - 550} y={DY + DH - 12} width={1100} height={BY + 165 - (DY + DH - 12)} rx={26} fill="none" stroke={C.gold} strokeWidth={5} strokeDasharray="2900 2900" strokeDashoffset={2900 * (1 - br)} /> : null}
        {cur > 0 ? <Cursor x={lerp(1240, BX + 330, cur)} y={lerp(AY + 30, BY - 60, cur)} s={1.2} o={clamp01(cur * 3)} /> : null}
      </Svg>
      {S.on('14.56s') ? (
        <div style={{position: 'absolute', left: BX - 420, top: DY - (1 - drv) * 120, width: 840, height: DH, borderRadius: 16, boxSizing: 'border-box', opacity: clamp01(drv * 1.6),
          background: rgba(C.teal, 0.22 * (1 - fade)), border: `3px solid ${C.teal}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <span style={txt(38, 800, mix(C.text, C.teal, fade))}>drivers</span>
        </div>
      ) : null}
      {S.on('19.68s') ? (
        <div style={{position: 'absolute', left: BX - 420, top: AY - (1 - app) * 120, width: 840, height: AH, borderRadius: 16, boxSizing: 'border-box', opacity: clamp01(app * 1.6) * (1 - 0.45 * fade),
          background: rgba(C.blue, 0.24 * (1 - fade)), border: `3px solid ${C.blue}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <span style={txt(40, 800, mix(C.text, C.blue, fade))}>your code <span style={{color: C.dim, fontWeight: 600}}>(the application)</span></span>
        </div>
      ) : null}
      <Lb at="0.64s" x={BX - 90} y={BY - 190} w={180} s={26} c={C.slate} center wt={700}>microcontroller</Lb>
      {[['LED', 'led', '9.12s', -1], ['button', 'btn', '10.08s', -1], ['sensor', 'sens', '10.88s', 1], ['motor', 'mot', '11.76s', 1]].map(([t, k, at, sd]) => {
        const [px, py] = W(k as string);
        return <Lb key={k as string} at={at as string} x={(sd as number) < 0 ? px - 250 - 60 : px + 60} y={py - 20} w={250} s={30} c={C.slate} right={(sd as number) < 0}>{t}</Lb>;
      })}
      <Lb at="23.84s" d={10} x={BX + 570} y={DY + 110} s={34} c={C.gold}>this video</Lb>
    </>
  );
};

// ================================================================ S0-2 The board arrives
const Tools: React.FC<{x: number; y: number; o?: number}> = ({x, y, o = 1}) => (
  <g transform={`translate(${x},${y})`} opacity={o}>
    <rect x={-46} y={-34} width={92} height={62} rx={8} fill={rgba(C.blue, 0.12)} stroke={C.blue} strokeWidth={4} />
    <rect x={-58} y={28} width={116} height={10} rx={4} fill={C.blue} />
    <path d="M-24,-10 L-8,2 L-24,14 M2,14 L22,14" fill="none" stroke={C.blue} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);
export const F02: React.FC = () => {
  const S = useS();
  const BX = 1290, BY = 520, s = 0.9;
  const LED = [BX + BP.led[0] * s, BY + BP.led[1] * s], MOT = [BX + BP.mot[0] * s, BY + BP.mot[1] * s];
  const CX = 130, CY = 270, CW = 600;
  const land = S.sp('4.48s', 0, {damping: 12});
  const flash = S.ease('6.24s', 22);
  const nothing = S.ease('7.12s', 12);
  // blame arrows
  const swing = S.ease('17.04s', 22);
  const melt = S.ease('19.24s', 16);
  const L0 = {x1: 300, y1: 820, x2: BX - 200, y2: BY + 60}, L1 = {x1: 340, y1: 860, x2: 900, y2: 860};
  const R0 = {x1: 1620, y1: 820, x2: CX + CW / 2, y2: CY + 110}, R1 = {x1: 1580, y1: 860, x2: 1020, y2: 860};
  const li = (a: any, b: any, t: number) => ({x1: lerp(a.x1, b.x1, t), y1: lerp(a.y1, b.y1, t), x2: lerp(a.x2, b.x2, t), y2: lerp(a.y2, b.y2, t)});
  const LA = li(L0, L1, swing), RA = li(R0, R1, swing);
  const sheet = S.ease('22.64s', 20);
  const ring = S.ease('24.32s', 18);
  const blink = S.on('26.08s') ? bump(S.lin('26.08s', 24)) : 0;
  const t1 = S.ease('27.36s', 12), t2 = S.ease('28.16s', 12), t3 = S.ease('29.04s', 12);
  const lim = S.ease('31.00s', 14);
  const fin = S.ease('38.52s', 14);
  const CHIP = [BX, BY], TOOLS = [810, 410], CODE = [CX + CW - 40, CY + 50];
  const roleO = 1 - melt * 0.3;
  return (
    <>
      <div style={{opacity: 1 - 0.85 * fin}}>
        <H color={C.blue} at="0.30s">The board arrives</H>
        <In at="0.72s" x={CX} y={CY} w={CW}>
          <div style={{background: '#0d1328', border: `2px solid ${rgba(C.blue, 0.7)}`, borderTop: `6px solid ${C.blue}`, borderRadius: 16, padding: '22px 30px', boxShadow: '0 18px 44px rgba(0,0,0,0.45)'}}>
            <span style={txt(34, 600, C.text, true)}><span style={{color: C.blue}}>motor_run</span>(FULL_SPEED);</span>
          </div>
        </In>
        <Illus x={CX} y={CY + 118} t="for example" at="0.72s" d={8} />
        {/* the datasheet stapled under the board */}
        {sheet > 0 ? (
          <Paper x={BX - 170} y={BY + 140 - (1 - sheet) * 60} w={340} h={210} rot={-3} style={{opacity: clamp01(sheet * 2)}} pad="56px 26px 0">
            <div style={{position: 'absolute', left: 22, top: 12, ...txt(24, 800, INK)}}>datasheet</div>
            <div style={{position: 'absolute', right: 26, top: -6, width: 46, height: 8, borderRadius: 2, background: '#8b919c'}} />
            <Lines n={6} w={280} gap={20} h={8} seed={2} />
          </Paper>
        ) : null}
        {sheet > 0 ? <Illus x={BX + 190} y={BY + 150} t="illustration" at="22.64s" d={8} /> : null}
        <Svg>
          {/* desk */}
          <line x1={BX - 420} y1={BY + 128} x2={BX + 420} y2={BY + 128} stroke={rgba(C.dim, 0.5)} strokeWidth={4} opacity={clamp01(land * 2)} />
          {S.on('4.48s') ? (
            <g transform={`translate(0,${(1 - land) * -160})`} opacity={clamp01(land * 2)}>
              <Board x={BX} y={BY} s={s} lit={blink} ring={ring} ang={0} />
            </g>
          ) : null}
          {/* flash progress */}
          {flash > 0 ? (
            <g opacity={1 - S.ease('8.56s', 10)}>
              <line x1={CX + CW + 20} y1={CY + 50} x2={BX - 100} y2={BY - 40} stroke={rgba(C.blue, 0.25)} strokeWidth={10} strokeLinecap="round" />
              <line x1={CX + CW + 20} y1={CY + 50} x2={lerp(CX + CW + 20, BX - 100, flash)} y2={lerp(CY + 50, BY - 40, flash)} stroke={C.blue} strokeWidth={10} strokeLinecap="round" />
            </g>
          ) : null}
          {/* the spin arc that should be there */}
          {nothing > 0 ? (
            <g opacity={nothing * (1 - S.ease('8.56s', 10)) * 0.8}>
              <path d={`M${MOT[0] + 52},${MOT[1] - 10} A52,52 0 1 1 ${MOT[0] + 20},${MOT[1] - 48}`} fill="none" stroke={rgba(C.dim, 0.6)} strokeWidth={4} strokeDasharray="10 10" />
            </g>
          ) : null}
          {/* blame */}
          {S.on('11.20s') ? <Role x={260} y={830} s={1.1} c={C.blue} o={clamp01(S.ease('11.20s', 10) * 2) * roleO} /> : null}
          {S.on('14.08s') ? <Role x={1660} y={830} s={1.1} c={C.slate} o={clamp01(S.ease('14.08s', 10) * 2) * roleO} /> : null}
          {S.on('11.20s') && melt < 1 ? <g opacity={1 - melt}><Arrow {...LA} at="11.20s" d={4} color={C.blue} w={7} dur={16} /></g> : null}
          {S.on('14.08s') && melt < 1 ? <g opacity={1 - melt}><Arrow {...RA} at="14.08s" d={4} color={C.slate} w={7} dur={16} /></g> : null}
          {/* the blink's proof running back */}
          {t1 > 0 ? <Draw d={`M${LED[0]},${LED[1]} L${CHIP[0]},${CHIP[1]}`} p={t1} c={C.green} w={4} dash="4 12" /> : null}
          {t2 > 0 ? <Draw d={`M${CHIP[0]},${CHIP[1]} L${TOOLS[0]},${TOOLS[1]}`} p={t2} c={C.green} w={4} dash="4 12" /> : null}
          {t3 > 0 ? <Draw d={`M${TOOLS[0]},${TOOLS[1]} L${CODE[0]},${CODE[1]}`} p={t3} c={C.green} w={4} dash="4 12" /> : null}
          {S.on('28.16s') ? <Tools x={TOOLS[0]} y={TOOLS[1]} o={t2} /> : null}
          {t1 > 0 ? <Tick x={CHIP[0] + 60} y={CHIP[1] - 150} p={t1} s={1.4} /> : null}
          {t2 > 0 ? <Tick x={TOOLS[0] + 80} y={TOOLS[1] - 30} p={t2} s={1.4} /> : null}
          {t3 > 0 ? <Tick x={CODE[0] + 70} y={CODE[1] - 60} p={t3} s={1.4} /> : null}
          {lim > 0 ? <line x1={CX - 30} y1={CY - 30 + 160 * (1 - lim)} x2={CX - 30} y2={CY + 130} stroke={C.gold} strokeWidth={7} strokeLinecap="round" opacity={lim} /> : null}
        </Svg>
        {blink > 0 || S.on('26.08s') ? <Lb at="26.08s" x={LED[0] - 160} y={LED[1] - 110} w={320} s={30} c={C.green} center out="27.36s">blink ✓</Lb> : null}
        <Lb at="11.20s" d={6} x={110} y={920} s={32} c={C.blue} out="19.24s">“the hardware’s broken”</Lb>
        <Lb at="14.08s" d={6} x={1310} y={920} w={500} s={32} c={C.slate} right out="19.24s">“the software’s broken”</Lb>
        {S.on('19.24s') ? <div style={{position: 'absolute', left: 900, top: 800, width: 120, textAlign: 'center', ...txt(110, 800, C.dim), opacity: melt, transform: `scale(${0.6 + 0.4 * melt})`}}>?</div> : null}
        <Lb at="28.16s" x={TOOLS[0] - 60} y={TOOLS[1] + 50} w={120} s={26} c={C.blue} center>tools</Lb>
      </div>
      {/* the two chips, then the title */}
      {S.on('33.60s') ? (
        <div style={{position: 'absolute', left: lerp(BX - 120, 960 - 300, fin), top: lerp(BY + 370, 640, fin), opacity: S.ease('33.60s', 10)}}>
          <Pill c={C.gold} s={34}>reading</Pill>
        </div>
      ) : null}
      {S.on('35.68s') ? (
        <div style={{position: 'absolute', left: lerp(LED[0] - 120, 960 + 20, fin), top: lerp(LED[1] - 190, 640, fin), opacity: S.ease('35.68s', 10)}}>
          <Pill c={C.gold} s={34}>tiny steps</Pill>
        </div>
      ) : null}
      {S.on('38.52s') ? (
        <div style={{position: 'absolute', left: 0, width: 1920, top: 420, textAlign: 'center', opacity: fin, transform: `scale(${0.9 + 0.1 * fin})`}}>
          <span style={txt(104, 800, C.text)}>The Datasheet Is the API</span>
        </div>
      ) : null}
    </>
  );
};
