// Scenes for section 16: Outro (S16-1)
import React from 'react';
import {C, rgba, useS, In, Svg} from '../kit';
import {Lb, Pill, Tx, Ladder, Plan, Blk, lerp, clamp01, txt} from '../motifs';

// ---------------------------------------------------------------- S16-1: the station assembled from the video's own pieces
export const F59: React.FC = () => {
  const S = useS();
  const back = S.ease('20.44s', 26);
  const sc = lerp(1, 0.3, back), op = 1 - S.ease('20.44s', 22, 6);
  const bar = S.ease('5.28s', 30) * 7;
  const seal = S.ease('7.52s', 14);
  const feed = S.ease('10.80s', 20);
  const shield = S.ease('14.72s', 24);
  const HX = 520, HY = 300, HW = 880, HH = 480;
  return (
    <>
      <div style={{position: 'absolute', inset: 0, opacity: op, transform: `scale(${sc})`, transformOrigin: '960px 560px'}}>
        <In at="0.00s" x={0} y={120} w={1920} from="fade"><div style={{...txt(40, 800, C.text), textAlign: 'center'}}>restrict ⇒ model</div></In>
        <In at="1.92s" x={810} y={186} w={300} from="down"><div style={{textAlign: 'center'}}><Pill c={C.lilac} s={28}>a mathematical model</Pill></div></In>
        <Svg>
          {/* the station silhouette */}
          {S.on('2.80s') ? <rect x={HX} y={HY} width={HW} height={HH} rx={40} fill={rgba(C.hull, 0.03)} stroke={rgba(C.hull, 0.6)} strokeWidth={4} strokeDasharray="14 10" opacity={S.lin('2.80s', 10)} /> : null}
          {/* concentric shields */}
          {shield > 0 ? [0, 1, 2].map(k => {
            const g = 22 + k * 22;
            const per = 2 * (HW + HH + 4 * g);
            return <rect key={k} x={HX - g} y={HY - g} width={HW + 2 * g} height={HH + 2 * g} rx={40 + g} fill="none" stroke={k === 2 ? C.slate : k === 1 ? C.lilac : C.green} strokeWidth={6 - k * 1.5} strokeDasharray={`${per} ${per}`} strokeDashoffset={per * (1 - clamp01(shield * 1.4 - k * 0.2))} opacity={0.8} />;
          }) : null}
          {/* the priority ladder with its ceiling bar */}
          <Ladder x={620} y={440} w={130} gap={32} kernel={S.lin('3.12s', 10)} rungs={S.ease('3.12s', 16)} o={S.lin('3.12s', 8)} bar={bar} barO={S.lin('5.28s', 8)} s={24} />
          {/* the station plan, hatches sealing */}
          <Plan x={900} y={300} s={0.44} p={S.ease('7.52s', 16)} seal={seal} labels={false} rowLabels={false} />
          {/* a budget sleeve */}
          {S.on('8.56s') ? (
            <g opacity={S.lin('8.56s', 10)}>
              <line x1={940} y1={690} x2={1340} y2={690} stroke={C.line} strokeWidth={3} />
              <Blk x1={980} x2={1160} y={690} c={C.sky} h={40} />
              <rect x={970} y={644} width={240} height={52} rx={8} fill="none" stroke={C.amber} strokeWidth={4} />
            </g>
          ) : null}
          {/* the mission plan feeds them all */}
          {S.on('10.80s') ? (
            <g opacity={S.lin('10.80s', 10)}>
              <rect x={840} y={540} width={110} height={140} rx={10} fill={rgba(C.lilac, 0.16)} stroke={C.lilac} strokeWidth={3} />
              {[0, 1, 2, 3].map(k => <line key={k} x1={856} y1={570 + k * 26} x2={930 - (k % 2) * 20} y2={570 + k * 26} stroke={rgba(C.lilac, 0.7)} strokeWidth={4} />)}
              {[[840, 600, 760, 560], [950, 560, 1010, 480], [950, 660, 966, 670]].map(([a, b, c, d], k) => (
                <line key={k} x1={a} y1={b} x2={lerp(a, c, feed)} y2={lerp(b, d, feed)} stroke={C.lilac} strokeWidth={3} strokeDasharray="8 6" />
              ))}
            </g>
          ) : null}
        </Svg>
        <Lb at="3.12s" x={560} y={686} s={24} c={C.slate} wt={700}>the interrupt controller schedules</Lb>
        <Lb at="5.28s" x={560} y={724} s={24} c={C.copper} wt={700}>the ceiling, not a mutex</Lb>
        <Lb at="7.52s" x={1236} y={500} s={24} c={C.hull} wt={700}>MPU walls</Lb>
        <Lb at="8.56s" x={1220} y={650} s={24} c={C.amber} wt={700}>budget</Lb>
        <Lb at="10.80s" x={895} y={496} w={220} center s={24} c={C.lilac} wt={700}>one declaration</Lb>
        <Lb at="14.72s" x={1500} y={290} s={26} c={C.green} wt={700}>checked again, independently</Lb>
        {/* the four cheap checks */}
        <div style={{position: 'absolute', left: 0, width: 1920, top: 912, display: 'flex', justifyContent: 'center', gap: 16}}>
          {['cargo xtask check', 'cargo xtask gen --check', 'cargo test -p rsk-gen -p xtask', 'cargo xtask qemu'].map((t, i) => (
            <span key={t} style={{opacity: S.lin('18.16s', 8, i * 4), transform: `translateY(${(1 - S.ease('18.16s', 12, i * 4)) * 20}px)`}}><Pill c={C.green} s={26} mono>{t}</Pill></span>
          ))}
        </div>
        <Lb at="16.08s" x={960} w={600} center y={862} s={26} c={C.dim} wt={700}>before you push anything</Lb>
      </div>
      {/* the title */}
      <In at="20.44s" x={0} y={400} w={1920} from="pop">
        <div style={{...txt(150, 800, C.text), textAlign: 'center'}}>Never <span style={{position: 'relative', color: C.text}}>Late
          <span style={{position: 'absolute', left: '50%', top: 170 - 60 * (1 - S.ease('22.48s', 14)), transform: 'translateX(-50%)', opacity: S.lin('22.48s', 8), color: C.amber, fontSize: 80}}>▼</span>
        </span></div>
      </In>
    </>
  );
};
