// Scenes for section 7: A new map (S7-1)
import React from 'react';
import {C, MONO, rgba, useS, Svg} from '../kit';
import {useP, txt, lerp, clamp01, Lab, Cap, ChipD, AREAS, colPos} from '../motifs';

// ---------------------------------------------------------------- S7-1 · Four areas, twenty-seven questions: one row cut into four lengths
const CUT = ['s1', 's2', 's3', 's4'];
const SUB = ['how we build them · what they contain', 'how much detail, in models and requirements', 'what a test can tell us', 'the new ones we need'];
const SUBK = ['9.76s', '15.04s', '19.12s', '20.00s'];
export const F19: React.FC = () => {
  const {S, e, l} = useP();
  const down = e('s1', 24);
  const rowY = lerp(540, 955, down);
  const dash = e('26.24s', 16);
  return (
    <>
      {AREAS.map((A, i) => {
        if (!S.on(CUT[i])) return null;
        const p = e(CUT[i], 18);
        return (
          <div key={i} style={{position: 'absolute', left: 170 + i * 400, top: 150, width: 380, height: 690, opacity: p, borderRadius: 18, border: `2.5px ${dash > 0.5 ? 'dashed' : 'solid'} ${rgba(C.gold, lerp(0.6, 0.35, dash))}`, background: rgba(C.gold, 0.04)}}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 18, textAlign: 'center', ...txt(42, 800, C.gold)}}>{A.name}</div>
          </div>
        );
      })}
      {SUB.map((t, i) => i < 3 ? <Lab key={i} x={360 + i * 400} y={225} a="c" at={SUBK[i]} s={27} c={C.dim} w={600} maxW={340}>{t}</Lab> : null)}
      <Svg>
        {Array.from({length: 27}, (_, k) => {
          const n = k + 1;
          if (!S.on('2.36s', k)) return null;
          const ai = AREAS.findIndex(A => n >= A.a && n <= A.b);
          const appear = S.sp('2.36s', k);
          const row = {x: 128 + k * 64, y: rowY};
          const dst = colPos(n, 160, 400, 380, 80);
          const r = S.on(CUT[ai]) ? S.ease(CUT[ai], 26, (n - AREAS[ai].a) * 2) : 0;
          const x = lerp(row.x, dst.x, r), y = lerp(row.y, dst.y, r) - Math.sin(r * Math.PI) * 60;
          return <ChipD key={n} x={x} y={y} n={n} r={lerp(26, 32, r)} o={Math.min(1, appear * 1.5)} />;
        })}
      </Svg>
      <Lab x={960} y={880} a="c" at="23.52s" s={46} c={C.gold} w={800}><span style={{fontFamily: MONO}}>27</span> challenges</Lab>
      <Cap x={960} y={950} a="c" at="26.24s" s={32}>some belong to more than one area</Cap>
    </>
  );
};
