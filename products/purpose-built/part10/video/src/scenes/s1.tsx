// Scenes for section 1: What you need first (S1-1)
import React from 'react';
import {C, rgba, useS, In, H, Svg} from '../kit';
import {Illus} from '../fx';
import {Lb, RegRow, LoopRing, Bx, CodeCard, lapAng, lerp, clamp01, txt, Tx, qpt} from '../motifs';

// S1-1: three refresher tiles (register, pointer, loop) fused into one outline
export const F03: React.FC = () => {
  const S = useS();
  const TW = 545, TY = 250, TH = 610;
  const fuse = S.ease('35.40s', 18);
  const TX = [100 + 40 * fuse, 687, 1275 - 40 * fuse];
  const border = 1 - fuse;
  const tile = (i: number, k: string, title: string) => (
    <In key={i} at="0.24s" d={i * 3} x={TX[i]} y={TY} w={TW} h={TH} from="fade">
      <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 22, border: `3px solid ${rgba(C.slate, 0.55 * border + 0.1)}`, background: rgba(C.panel, 0.55)}}>
        {S.on(k) ? <div style={{padding: '18px 24px', opacity: S.ease(k, 10), ...txt(32, 800, C.text)}}>{title}</div> : null}
      </div>
    </In>
  );
  // tile 1: the register
  const bit0 = S.ease('12.00s', 8);
  const led = S.ease('14.28s', 8);
  // tile 2: the pointer
  const T2 = TX[1];
  const HX = T2 + 36, HY = 360, FX = T2 + 255, FY = 500;
  const tok = S.lin('24.96s', 16);
  const fnLit = S.ease('24.96s', 8, 14);
  // tile 3: the loop
  const T3 = TX[2];
  const ang = lapAng(S.f, S.at('31.28s'), 45);
  const lapPh = S.on('32.24s') ? ((S.f - S.at('31.28s')) % 45) / 45 : 1;
  const tick = S.on('32.24s') ? Math.max(0, 1 - Math.abs(lapPh - 0.0) * 6, 1 - Math.abs(lapPh - 1) * 6) : 0;
  return (
    <>
      <H color={C.blue} at="0.10s">Three ideas</H>
      {tile(0, 's1', '1 · a register is an address')}
      {tile(1, 's2', '2 · a function pointer')}
      {tile(2, 's4', '3 · the main loop')}
      {/* tile 1 */}
      <div style={{position: 'absolute', left: TX[0] - 100, top: 0}}>
        {S.on('2.72s') ? <RegRow x={200} y={400} cell={50} bits={[0, 0, 0, 0, 0, 0, 0, bit0]} lit={[0, 0, 0, 0, 0, 0, 0, bit0 * (1 - S.lin('13.2s', 20))]} label="REG" o={S.ease('2.72s', 10)} /> : null}
        <Svg>
          {S.on('4.88s') ? (
            <g opacity={S.ease('4.88s', 10)}>
              <line x1={572} y1={446} x2={572} y2={560} stroke={C.copper} strokeWidth={6} />
              {led > 0 ? <circle cx={572} cy={598} r={60} fill={rgba(C.gold, 0.2 * led)} /> : null}
              <path d="M548,620 L548,590 A24,24 0 0 1 596,590 L596,620 Z" fill={led > 0.5 ? C.gold : rgba(C.slate, 0.3)} stroke={C.slate} strokeWidth={3} />
              <rect x={540} y={620} width={64} height={10} rx={3} fill={C.slate} />
              <Tx x={520} y={606} s={26} c={C.dim} w={600} a="end">LED</Tx>
            </g>
          ) : null}
        </Svg>
        <In at="8.56s" x={130} y={690} w={500}><div style={{...txt(34, 600, C.lilac, true)}}>*REG |= 0x01;</div></In>
        <Lb at="12.00s" x={130} y={746} s={28} c={C.dim}>sets bit 0</Lb>
        <Illus x={130} y={808} t="for example" at="8.56s" />
      </div>
      {/* tile 2 */}
      <Svg>
        {S.on('22.72s') ? (
          <path d={`M${HX + 200},${HY + 40} Q${HX + 260},${HY + 40} ${FX + 20},${FY - 4}`} fill="none" stroke={C.teal} strokeWidth={5} strokeDasharray="400 400" strokeDashoffset={400 * (1 - S.ease('22.72s', 12))} />
        ) : null}
        {S.on('22.72s') ? <polygon points={`${FX + 20},${FY} ${FX + 4},${FY - 20} ${FX + 32},${FY - 18}`} fill={C.teal} opacity={S.ease('22.72s', 8, 8)} /> : null}
        {tok > 0 && tok < 1 ? (() => { const t = tok; const x = (1 - t) * (1 - t) * (HX + 200) + 2 * (1 - t) * t * (HX + 260) + t * t * (FX + 20); const y = (1 - t) * (1 - t) * (HY + 40) + 2 * (1 - t) * t * (HY + 40) + t * t * (FY - 4); return <circle cx={x} cy={y} r={12} fill={C.text} />; })() : null}
      </Svg>
      <In at="16.96s" x={HX} y={HY} w={200} h={80} from="pop"><Bx x={0} y={0} w={200} h={80} c={C.blue} mono s={32}>handler</Bx></In>
      <In at="19.20s" x={HX + 40} y={HY + 92} from="down"><div style={{...txt(24, 700, C.gold, true), border: `2px solid ${C.gold}`, borderRadius: 8, padding: '2px 10px', background: rgba(C.gold, 0.12)}}>an address</div></In>
      <In at="22.72s" x={FX} y={FY} w={270} h={80} from="pop"><Bx x={0} y={0} w={270} h={80} c={C.blue} fill={0.14 + 0.3 * fnLit} mono s={26} style={{boxShadow: fnLit ? `0 0 ${30 * fnLit}px ${rgba(C.blue, 0.7 * fnLit)}` : undefined}}>FeedTheChicken()</Bx></In>
      <In at="23.52s" x={T2 + 30} y={650}><div style={{...txt(34, 600, C.blue, true)}}>handler();</div></In>
      <In at="22.72s" x={T2 + 14} y={716} w={TW - 28}><div style={{...txt(22, 500, C.text, true)}}>void (*handler)(void) = FeedTheChicken;</div></In>
      <Illus x={T2 + 30} y={808} t="for example" at="22.72s" />
      {/* tile 3 */}
      <Svg>
        {S.on('27.92s') ? <LoopRing cx={T3 + TW / 2} cy={560} r={150} ang={S.on('31.28s') ? ang : -90} tick={tick} o={S.ease('27.92s', 10)} /> : null}
      </Svg>
      <Lb at="32.24s" x={T3 + 30} y={770} w={TW - 60} s={28} c={C.dim} center>checking for work, doing it</Lb>
      {/* the fused outline */}
      {fuse > 0 ? (
        <div style={{position: 'absolute', left: 140 - 12, top: TY - 12, width: 1664, height: TH + 24, boxSizing: 'border-box', borderRadius: 30, border: `6px solid ${C.rose}`, opacity: fuse, boxShadow: `0 0 40px ${rgba(C.rose, 0.3 * fuse)}`}} />
      ) : null}
      <In at="36.16s" x={100} y={TY + TH + 30} w={1720}><div style={{textAlign: 'center', ...txt(52, 800, C.rose)}}>an interrupt</div></In>
    </>
  );
};
