// Chapter 7: outro (S3-1, Four ways to sort).
import React from 'react';
import {C, FONT, MONO, rgba, useS} from '../kit';
import {Heap, ez, lin, clamp01, lerp} from '../motifs';

const ITEMS: {at: string; t: React.ReactNode}[] = [
  {at: 't1', t: <>The widest line cuts the closest gap <b style={{color: C.gold}}>in half</b>.</>},
  {at: 't2', t: <>Only the points on the edges hold it in place, and their <b style={{color: C.violet}}>pushes balance</b>.</>},
  {at: 't3', t: <>A kernel classifier is a <b style={{color: C.teal}}>weighted vote</b> of similarities.</>},
  {at: 't4', t: <>A good split leaves the <b style={{color: C.blue}}>purest groups</b>:</>},
];
const RY = [220, 420, 620, 820];

/** Tiny stills, one per takeaway. */
const Still: React.FC<{k: number; x: number; y: number; o: number}> = ({k, x, y, o}) => {
  if (o <= 0) return null;
  const W = k === 3 || k === 4 ? 220 : 320, H = 150;
  const u = 11, ox = 30, oy = 140;
  const X = (v: number) => ox + v * u, Y = (v: number) => oy - v * u;
  const sl = (s: number, c: string, dash = false, w = 3) => {
    const a = Math.max(0, s - 12), b = Math.min(12, s);
    return <line x1={X(a)} y1={Y(s - a)} x2={X(b)} y2={Y(s - b)} stroke={c} strokeWidth={w} strokeDasharray={dash ? '5 4' : undefined} />;
  };
  const flag = (px: number, py: number) => <g><line x1={px + 4} y1={py - 4} x2={px + 4} y2={py - 22} stroke={C.violet} strokeWidth={2.5} /><polygon points={`${px + 4},${py - 22} ${px + 16},${py - 18} ${px + 4},${py - 14}`} fill={C.violet} /></g>;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: W, height: H, opacity: o, transform: `translateX(${(1 - o) * 60}px)`, borderRadius: 14, background: rgba(C.panel, 0.95), border: `2px solid ${rgba(C.slate, 0.4)}`, overflow: 'hidden'}}>
      <svg width={W} height={H}>
        {k === 0 ? <g transform="translate(70,0)">
          {sl(14, C.gold, false, 3.5)}{sl(10, C.slate, true)}{sl(18, C.slate, true)}
          <line x1={X(2)} y1={Y(8)} x2={X(6)} y2={Y(4)} stroke={C.blue} strokeWidth={2.5} />
          <line x1={X(8)} y1={Y(10)} x2={X(10)} y2={Y(12)} stroke={C.red} strokeWidth={2.5} />
          {[[2, 8], [6, 4]].map(([a, b], i) => <rect key={i} x={X(a) - 6} y={Y(b) - 6} width={12} height={12} fill={C.blue} />)}
          {[[8, 10], [10, 12]].map(([a, b], i) => <polygon key={i} points={`${X(a)},${Y(b) - 8} ${X(a) + 7},${Y(b) + 5} ${X(a) - 7},${Y(b) + 5}`} fill={C.red} />)}
          {flag(X(2), Y(8))}{flag(X(6), Y(4))}{flag(X(8), Y(10))}
        </g> : null}
        {k === 1 ? <g transform="translate(70,0)">
          {sl(14, C.gold, false, 4)}
          {[[4, 10, 1], [8, 6, 1], [6, 8, -1]].map(([a, b, d], i) => {
            const L = d > 0 ? 26 : 52, g = 0.707;
            const tx = X(a) - d * g * 6, ty = Y(b) + d * g * 6, sx = tx - d * g * L, sy = ty + d * g * L;
            return <g key={i}><line x1={sx} y1={sy} x2={tx} y2={ty} stroke={C.violet} strokeWidth={5} strokeLinecap="round" /><circle cx={tx} cy={ty} r={4} fill={C.violet} /></g>;
          })}
        </g> : null}
        {k === 2 ? <g>
          <rect x={20 + (11 / 30) * 280} y={52} width={280 - (11 / 30) * 280} height={40} fill={rgba(C.blue, 0.2)} />
          <line x1={20} y1={92} x2={300} y2={92} stroke={C.dim} strokeWidth={3} />
          <line x1={20 + (10 / 30) * 280} y1={82} x2={20 + (10 / 30) * 280} y2={102} stroke={C.gold} strokeWidth={4} />
          <circle cx={20 + (17 / 30) * 280} cy={92} r={8} fill={C.text} />
          <text x={20 + (17 / 30) * 280} y={70} fill={C.text} fontFamily={MONO} fontSize={26} fontWeight={800} textAnchor="middle">7</text>
          <text x={20 + (10 / 30) * 280} y={128} fill={C.gold} fontFamily={MONO} fontSize={20} textAnchor="middle">0</text>
        </g> : null}
        {k === 3 ? <g>
          {[0, 1, 2].map(i => <rect key={i} x={70} y={14 + i * 30} width={80} height={26} rx={4} fill={rgba(C.blue, 0.7)} />)}
          <line x1={56} y1={107} x2={164} y2={107} stroke={C.gold} strokeWidth={3.5} />
          <rect x={70} y={112} width={80} height={26} rx={4} fill={rgba(C.red, 0.7)} />
        </g> : null}
        {k === 4 ? <g>
          <rect x={20} y={20} width={180} height={110} fill="none" stroke={C.slate} strokeWidth={2} />
          <rect x={22} y={20 + 110 * 2 / 3} width={176} height={110 / 3} fill={rgba(C.teal, 0.6)} />
          <line x1={14} y1={20 + 110 * 2 / 3} x2={206} y2={20 + 110 * 2 / 3} stroke={C.text} strokeWidth={2} strokeDasharray="6 5" />
          <text x={110} y={66} fill={C.text} fontFamily={MONO} fontSize={24} fontWeight={700} textAnchor="middle">1/3</text>
        </g> : null}
      </svg>
    </div>
  );
};

export const S0701: React.FC = () => {
  const S = useS();
  const end = ez(S, 'thanks', 16);
  const heapIn = lin(S, 'thanks', 12, 6);
  const sort = ez(S, 'thanks', 36, 14);
  const title = lin(S, 'thanks', 18, 30);
  return (
    <>
      {end < 1 ? <div style={{position: 'absolute', inset: 0, opacity: 1 - end, transform: `scale(${1 - 0.15 * end})`, transformOrigin: '960px 540px'}}>
        <div style={{position: 'absolute', left: 100, top: 110, fontFamily: FONT, fontSize: 28, fontWeight: 800, letterSpacing: 3, textTransform: 'uppercase', color: C.amber}}>Four ways to sort</div>
        {ITEMS.map((it, i) => {
          const p = S.on(it.at) ? S.sp(it.at) : 0;
          return (
            <div key={i} style={{position: 'absolute', left: 100, top: RY[i], width: 1100, opacity: clamp01(p * 1.6), transform: `translateX(${(1 - p) * -40}px)`, display: 'flex', gap: 26, alignItems: 'flex-start'}}>
              <div style={{fontFamily: MONO, fontSize: 40, fontWeight: 700, color: C.amber, lineHeight: 1.3}}>{i + 1}</div>
              <div style={{fontFamily: FONT, fontSize: 40, fontWeight: 600, color: C.text, lineHeight: 1.3}}>
                {it.t}{i === 3 ? <span style={{opacity: lin(S, 't5', 12)}}> average the mixedness, weighted by size.</span> : null}
              </div>
            </div>
          );
        })}
        <Still k={0} x={1300} y={RY[0] - 10} o={ez(S, 't1', 16, 6)} />
        <Still k={1} x={1300} y={RY[1] - 10} o={ez(S, 't2', 16, 6)} />
        <Still k={2} x={1300} y={RY[2] - 10} o={ez(S, 't3', 16, 6)} />
        <Still k={3} x={1300} y={RY[3] - 10} o={ez(S, 't4', 16, 6)} />
        <Still k={4} x={1550} y={RY[3] - 10} o={ez(S, 't5', 16, 6)} />
      </div> : null}
      {heapIn > 0 ? <Heap cx={960} cy={560} t={sort} colX={700} o={heapIn} /> : null}
      {title > 0 ? <div style={{position: 'absolute', left: 0, right: 0, top: 470, textAlign: 'center', opacity: title, fontFamily: FONT, fontSize: 120, fontWeight: 800, color: C.text, letterSpacing: -1}}>Pause and Sort</div> : null}
    </>
  );
};
