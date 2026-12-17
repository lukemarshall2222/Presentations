// Scenes for section 6: Outro
import React from 'react';
import {C, FONT, MONO, H, rgba, useS} from '../kit';
import {Tx, Mx, Ic, TwoQ, lerp, INK, PAPER, PAPER2} from '../motifs';

const Card: React.FC<{x: number; y: number; w: number; at: string; c?: string; children: React.ReactNode; dim?: number}> = ({x, y, w, at, c = C.violet, children, dim = 0}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const s = S.sp(at);
  return <div style={{position: 'absolute', left: x, top: y + (1 - s) * 30, width: w, opacity: Math.min(1, s * 1.5) * (1 - 0.55 * dim), boxSizing: 'border-box', padding: '16px 22px', borderRadius: 16,
    background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(c, 0.6)}`, borderLeft: `6px solid ${c}`, color: C.text, fontFamily: FONT, fontSize: 30, fontWeight: 700, lineHeight: 1.25}}>{children}</div>;
};

// ---------------------------------------------------------------- F25 Ask, split, repeat, cut back
export const F25: React.FC = () => {
  const S = useS();
  const SC = 0.92, TX = 960 - 410 * SC, TY = 240;
  const root = [TX + 410 * SC, TY + 50 * SC], leafA = [TX + 110 * SC, TY + 270 * SC];
  const lit = S.lin('21.04s', 12);
  const dimAll = S.lin('s2', 14);
  const t1 = S.ease('25.92s', 20), t2 = S.ease('27.52s', 20);
  const LB = {x: 960, y: 770};
  const testSlot = [LB.x - 70, LB.y], thenSlot = [LB.x + 200, LB.y];
  const words = [['Ask,', 's2'], ['split,', '32.72s'], ['repeat.', '33.68s']] as const;
  return (
    <>
      <H color={C.green}>The recipe</H>
      <div style={{opacity: 1 - 0.55 * dimAll}}>
        <TwoQ x={TX} y={TY} sc={SC} o={S.lin('0.88s', 14)} st={{lit: lit > 0 ? {root: lit, ea: lit, a: lit} : {}, dimOthers: lit}} />
      </div>
      <Card x={60} y={260} w={500} at="3.12s" dim={dimAll}>try every simple question</Card>
      <Card x={60} y={380} w={500} at="5.16s" c={C.green} dim={dimAll}>keep the purest
        <div style={{fontSize: 26, fontWeight: 600, color: C.dim, marginTop: 6, fontFamily: FONT}}>
          {S.on('7.76s') ? <span style={{color: C.violet}}>entropy · Gini</span> : null}{S.on('9.88s') ? <span style={{color: C.dim}}> or </span> : null}{S.on('9.88s') ? <span style={{color: C.red}}>squared error</span> : null}
        </div>
      </Card>
      <Card x={1360} y={260} w={500} at="11.84s" c={C.blue} dim={dimAll}>repeat on each piece</Card>
      <Card x={1360} y={380} w={500} at="16.96s" c={C.gold} dim={dimAll}>grow fully, prune back</Card>
      {/* the address label */}
      {S.on('23.64s') ? <div style={{position: 'absolute', left: LB.x - 360, top: LB.y - 40, width: 720, height: 80, opacity: S.lin('23.64s', 10) * (1 - 0.55 * dimAll), transform: `rotate(${-1.2 * (1 - S.ease('23.64s', 16))}deg)`,
        background: PAPER, border: `2px solid ${PAPER2}`, borderRadius: 8, boxShadow: '0 12px 28px rgba(0,0,0,0.45)'}}>
        <div style={{position: 'absolute', left: 26, top: 18, fontFamily: MONO, fontSize: 34, fontWeight: 800, color: INK}}>IF</div>
        {t2 >= 1 ? null : null}
        <div style={{position: 'absolute', left: 440, top: 18, fontFamily: MONO, fontSize: 34, fontWeight: 800, color: INK, opacity: S.lin('27.52s', 8)}}>THEN</div>
      </div> : null}
      {S.on('25.92s') ? <Tx x={lerp(root[0], testSlot[0], t1)} y={lerp(root[1], testSlot[1], t1)} s={lerp(26, 34, t1)} c={t1 > 0.6 ? INK : C.text} w={800} a="c" mid o={1 - 0.55 * dimAll}><Mx t="x_1 ≤ 4.2" /></Tx> : null}
      {S.on('27.52s') ? <Tx x={lerp(leafA[0], thenSlot[0] + 112, t2)} y={lerp(leafA[1], thenSlot[1], t2)} s={34} c={INK} w={800} a="c" mid o={1 - 0.55 * dimAll}><Ic k={0} s={0.9} c={t2 > 0.6 ? '#2f6fd0' : undefined} /></Tx> : null}
      <Tx x={960} y={826} s={26} c={rgba(C.text, 0.6)} w={600} a="c" mono at="29.92s" o={1 - 0.55 * dimAll}><span style={{color: rgba(C.text, 0.6)}}>IF <Mx t="x_1 > 4.2" /> AND <Mx t="x_2 ≤ 4.55" /> THEN </span><Ic k={0} s={0.8} /></Tx>
      <Tx x={960} y={866} s={26} c={rgba(C.text, 0.6)} w={600} a="c" mono at="29.92s" d={4} o={1 - 0.55 * dimAll}><span style={{color: rgba(C.text, 0.6)}}>IF <Mx t="x_1 > 4.2" /> AND <Mx t="x_2 > 4.55" /> THEN </span><Ic k={1} s={0.8} /></Tx>
      {/* the title, a word at a time */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 904, textAlign: 'center', fontFamily: FONT, fontSize: 68, fontWeight: 800, color: C.text, whiteSpace: 'nowrap'}}>
        {words.map(([w, k], i) => S.on(k) ? <span key={i} style={{display: 'inline-block', margin: '0 16px', opacity: S.lin(k, 8), transform: `translateY(${(1 - S.ease(k, 12)) * 24}px)`, color: i === 2 ? C.green : C.text}}>{w}</span> : null)}
      </div>
    </>
  );
};
