// Scenes for section 6: Every arrow crossed (S6-1)
import React from 'react';
import {C, rgba, useS, Svg} from '../kit';
import {useP, txt, lerp, clamp01, Lab, DoubleV, VPOS, TAGS, Tg, StatusBoard} from '../motifs';

// ---------------------------------------------------------------- S6-1 · Every arrow crossed: a roll call down the status board
const CALL = ['s1', '5.28s', '6.48s', '8.08s', '9.52s', '10.88s', '12.24s', '13.12s'];
export const F18: React.FC = () => {
  const {S, e, l} = useP();
  const full = e('0.56s', 20);
  const cam = e('3.08s', 30);
  const zoom = lerp(1.07, 1, cam);
  const slide = e('19.92s', 30);
  const V = {x: lerp(VPOS.x, 50, slide), y: lerp(VPOS.y, 330, slide), s: lerp(VPOS.s, 0.5, slide)};
  const pulse = (n: number) => (S.on(CALL[n - 1]) ? Math.sin(Math.PI * S.lin(CALL[n - 1], 16)) : 0);
  const tags: Tg[] = [];
  for (let n = 1; n <= 8; n++) for (const t of TAGS[n]) tags.push({n, t, p: 1, dim: 1 - full, pulse: pulse(n)});
  const lit = CALL.map((k, i) => (S.on(k) ? Math.max(0.35, 1 - 0.65 * S.lin(k, 20, 12)) : 0));
  const bright = S.on('14.64s') ? Math.sin(Math.PI * S.lin('14.64s', 36)) : 0;
  const board = e('23.68s', 20);
  return (
    <>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: '50% 45%'}}>
        <Svg><DoubleV {...V} tags={tags} bright={bright} /></Svg>
        <StatusBoard fill={1} lit={lit} o={1 - l('19.92s', 16)} />
      </div>
      <Lab x={960} y={140} a="c" at="17.28s" out="19.92s" s={44} w={800}>almost every part has to be rethought</Lab>
      {board > 0 ? (
        <div style={{position: 'absolute', left: 1000, top: 250, width: 820, height: 640, opacity: board, transform: `translateX(${(1 - board) * 40}px)`, borderRadius: 18, border: `2.5px solid ${rgba(C.gold, 0.5)}`, background: rgba(C.gold, 0.04)}}>
          {[0, 1, 2, 3].map(k => <div key={k} style={{position: 'absolute', left: 20 + k * 197, top: 20, width: 185, height: 600, borderRadius: 12, border: `2px dashed ${rgba(C.gold, 0.35)}`}} />)}
        </div>
      ) : null}
    </>
  );
};
