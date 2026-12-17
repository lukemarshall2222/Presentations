// Chapter 0: intro (S0-1, Pause and Sort).
import React from 'react';
import {C, FONT, MONO, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {Heap, Lab, ez, lin, clamp01, lerp} from '../motifs';

const CHIPS = [
  {t: 'the widest gap', at: 'widest'},
  {t: 'a weighted vote', at: 'vote'},
  {t: 'the tidiest split', at: 'tidy'},
  {t: 'how mixed is it?', at: 'tidy', d: 10},
];
const STEPS = [
  {t: 'Question', at: 'quiet'},
  {t: '4 s', at: 'pause', ring: true},
  {t: 'Answer', at: 'work'},
  {t: 'In plain words', at: 'plain'},
];

export const S0001: React.FC = () => {
  const S = useS();
  const title = 'Pause and Sort';
  const n = Math.floor(clamp01(S.f / 26) * title.length);
  // the heap shakes, then sorts into two columns
  const shake = S.on('sort') ? Math.max(0, 1 - S.lin('sort', 22)) * (S.f < S.at('sort', 22) ? 1 : 0) : 0;
  const t = ez(S, 'sort', 34, 16);
  const down = ez(S, 'quiet', 22);
  const chipY = lerp(500, 800, down);
  return (
    <>
      <div style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center', fontFamily: FONT, fontSize: 120, fontWeight: 800, color: C.text, letterSpacing: -1}}>
        {title.slice(0, n)}<span style={{opacity: 0}}>{title.slice(n)}</span>
      </div>
      <Heap cx={960} cy={600} t={t} colX={740} shake={shake} />
      <Illus x={100} y={960} />
      {/* four problem chips between the columns */}
      <div style={{position: 'absolute', left: 330, width: 1260, top: chipY, display: 'flex', justifyContent: 'center', gap: 22}}>
        {CHIPS.map((c, i) => {
          const p = S.on(c.at, c.d ?? 0) ? S.sp(c.at, c.d ?? 0) : 0;
          return <div key={i} style={{opacity: clamp01(p * 1.6), transform: `translateY(${(1 - p) * 30}px)`, padding: '12px 24px', borderRadius: 999, border: `2.5px solid ${rgba(C.slate, 0.7)}`, background: rgba(C.slate, 0.1),
            fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>
            <span style={{fontFamily: MONO, color: C.amber, marginRight: 12}}>{i + 1}</span>{c.t}</div>;
        })}
      </div>
      {/* the four-step strip */}
      <div style={{position: 'absolute', left: 330, width: 1260, top: 500, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 16}}>
        {STEPS.map((s, i) => {
          const p = S.on(s.at) ? S.sp(s.at) : 0;
          return (
            <React.Fragment key={i}>
              {i > 0 ? <div style={{fontFamily: FONT, fontSize: 40, color: C.dim, opacity: p}}>→</div> : null}
              <div style={{opacity: clamp01(p * 1.6), transform: `scale(${0.8 + 0.2 * p})`, display: 'flex', alignItems: 'center', gap: 14, padding: '16px 28px', borderRadius: 18,
                background: rgba(s.ring ? C.amber : C.text, 0.08), border: `2.5px solid ${rgba(s.ring ? C.amber : C.slate, 0.8)}`, fontFamily: FONT, fontSize: 38, fontWeight: 800, color: s.ring ? C.amber : C.text, whiteSpace: 'nowrap'}}>
                {s.ring ? <svg width={48} height={48}><circle cx={24} cy={24} r={18} fill={rgba(C.amber, 0.12)} stroke={C.amber} strokeWidth={6} /></svg> : null}
                {s.t}
              </div>
            </React.Fragment>
          );
        })}
      </div>
    </>
  );
};
