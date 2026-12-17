// Scenes for section 1: The paper and the board (S1-1)
import React from 'react';
import {C, FONT, MONO, rgba, useS, Svg, H, In} from '../kit';
import {Illus} from '../fx';
import {Board, BD, Tx, IconBug, lerp, clamp01, mix, Lb} from '../motifs';

// S1-1: each document lights its own layer of the same board
const DOCS = [
  {t: 'user manual', sub: 'the software view', k: '3.68s', sk: '4.96s', c: C.blue},
  {t: 'datasheet', sub: 'the electrical view', k: '6.40s', sk: '8.08s', c: C.gold},
  {t: 'app notes', sub: 'how to do one job', k: '9.36s', sk: '11.84s', c: C.blue},
  {t: 'errata', sub: 'known bugs', k: '14.12s', sk: '15.92s', c: C.red},
  {t: 'schematic', sub: 'every wire', k: '23.32s', sk: '30.16s', c: C.copper},
];
export const F03: React.FC = () => {
  const S = useS();
  const BX = 790, BY = 250, BS = 1.38;
  const plain = S.ease('17.28s', 14);
  const soft = S.ease('4.96s', 16) * (1 - S.ease('8.08s', 14));
  const gold = S.ease('8.08s', 14) * (1 - plain);
  const path = S.on('11.84s') && !S.on('17.28s');
  const fan = S.ease('29.76s', 18);
  const boxes = S.ease('20.96s', 16) * (1 - S.ease('29.76s', 10));
  const pulse = S.on('27.36s') && !S.on('29.76s') ? 0.5 + 0.5 * Math.sin((S.f - S.at('27.36s')) / 4) : 0;
  const lines = S.ease('22.16s', 14) * (1 - S.ease('29.76s', 10));
  const today = S.ease('31.12s', 12);
  const P = BD.proc;
  const fx = (v: number) => BX + v * BS, fy = (v: number) => BY + v * BS;
  return (
    <>
      <H color={C.copper} at="0.30s">The paper, and the board</H>
      {/* document slots */}
      {DOCS.map((d, i) => {
        const y = 262 + i * 148;
        const slot = S.ease('1.68s', 14, i * 3);
        const on = S.on(d.k);
        const p = S.sp(d.k, 0);
        const dimmed = i < 4 ? today : 0;
        return (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: 100, top: y, width: 520, height: 128, borderRadius: 16, border: `2px dashed ${rgba(C.line, 0.9)}`, opacity: slot * (on ? 0 : 1)}} />
            {on ? (
              <div style={{position: 'absolute', left: 100, top: y, width: 520, height: 128, borderRadius: 16, boxSizing: 'border-box', padding: '16px 26px', fontFamily: FONT, background: i === 4 ? '#0b0c0f' : `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(d.c, 0.6)}`, borderLeft: `10px solid ${d.c}`, opacity: Math.min(1, p * 1.5) * (1 - 0.7 * dimmed), transform: `translateX(${(1 - p) * -60}px)`}}>
                <div style={{fontSize: 38, fontWeight: 800, color: C.text}}>{d.t}</div>
                <div style={{fontSize: 30, fontWeight: 600, color: d.c, opacity: S.ease(d.sk, 12), marginTop: 6}}>{d.sub}</div>
                {i === 4 ? <svg width={150} height={90} style={{position: 'absolute', right: 18, top: 18}}><path d="M10,20 L60,20 L60,70 L140,70 M60,45 L110,45 L110,10" fill="none" stroke={C.copper} strokeWidth={4} /><circle cx={60} cy={45} r={6} fill={C.copper} /></svg> : null}
              </div>
            ) : null}
          </React.Fragment>
        );
      })}
      <Svg>
        <g opacity={S.ease('0.88s', 18)}>
          <Board x={BX} y={BY} s={BS} procFace={soft > 0 ? C.blue : undefined} procGlow={soft} pins={gold} traces={fan} hl={path ? ['led'] : []} led={path && S.on('12.96s') ? 1 : 0} pwr={0} />
        </g>
        {/* register names on the processor's face (the software view) */}
        {soft > 0 ? ['CTRL', 'STATUS', 'DATA'].map((r, i) => <Tx key={r} x={fx(P.x + P.w / 2)} y={fy(P.y + 56 + i * 44)} s={30} mono c={C.lilac} a="middle" o={soft}>{r}</Tx>) : null}
        {/* voltage ticks on the pins (the electrical view) */}
        {gold > 0 ? Array.from({length: 8}, (_, i) => {
          const yy = fy(P.y + 14 + i * 22);
          return <g key={i} opacity={gold}><line x1={fx(P.x - 36)} y1={yy} x2={fx(P.x - 26)} y2={yy - 8} stroke={C.gold} strokeWidth={3} /><line x1={fx(P.x + P.w + 26)} y1={yy} x2={fx(P.x + P.w + 36)} y2={yy - 8} stroke={C.gold} strokeWidth={3} /></g>;
        }) : null}
        {/* the code stub for one job */}
        {path && S.on('12.96s') ? <g opacity={S.ease('12.96s', 12)}>
          <rect x={fx(560)} y={fy(470) + 12} width={250} height={104} rx={10} fill={rgba(C.blue, 0.12)} stroke={C.blue} strokeWidth={3} />
          {[150, 200, 120].map((w, i) => <rect key={i} x={fx(560) + 22} y={fy(470) + 32 + i * 26} width={w} height={11} rx={5} fill={rgba(C.blue, 0.8)} />)}
          <line x1={fx(630)} y1={fy(410)} x2={fx(630)} y2={fy(470) + 12} stroke={C.blue} strokeWidth={2} strokeDasharray="5 5" />
        </g> : null}
        {/* the bug */}
        {S.on('15.92s') && !S.on('17.28s') ? <IconBug x={fx(P.x + P.w - 10)} y={fy(P.y + 8)} s={1.1} o={S.ease('15.92s', 10) * (1 - plain)} /> : null}
        {/* block diagram boxes */}
        {boxes > 0 ? <g opacity={boxes}>
          {[[P.x - 30, P.y - 30, P.w + 60, P.h + 60], [BD.chip2.x - 24, BD.chip2.y - 24, BD.chip2.w + 48, BD.chip2.h + 48], [120, 26, 360, 52]].map(([x, y, w, h], i) => (
            <rect key={i} x={fx(x)} y={fy(y)} width={w * BS} height={h * BS} rx={12} fill={rgba(C.slate, 0.25 + 0.25 * pulse)} stroke={C.slate} strokeWidth={4 + 3 * pulse} />
          ))}
          <line x1={fx(P.x + P.w + 30)} y1={fy(225)} x2={fx(BD.chip2.x - 24)} y2={fy(225)} stroke={C.copper} strokeWidth={6} opacity={lines} />
          <line x1={fx(310)} y1={fy(P.y - 30)} x2={fx(310)} y2={fy(78)} stroke={C.copper} strokeWidth={6} opacity={lines} />
        </g> : null}
      </Svg>
      <Lb at="22.16s" x={BX} y={BY + BD.h * BS + 18} s={32} c={C.slate} out="29.76s">hardware block diagram</Lb>
      <Lb at="30.16s" x={BX} y={BY + BD.h * BS + 18} s={32} c={C.copper}>every wire</Lb>
      {S.on('4.96s') && !S.on('17.28s') ? <div style={{position: 'absolute', left: 0, top: 0}}><Illus x={BX + BD.w * BS - 170} y={BY - 50} at="4.96s" /></div> : null}
    </>
  );
};
