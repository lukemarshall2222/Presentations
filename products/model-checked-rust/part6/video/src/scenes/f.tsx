// Part 5, close: slide 6-18-1 (callback: the codebase map).
import React from 'react';
import {C, FONT, rgba, useS, In, T, Svg} from '../kit';
import {Illus} from '../fx';
import {MapBase, Pin, TILES, MODS, PARSER_TILE, mix} from '../motifs';

export const S0501: React.FC = () => {
  const S = useS();
  const small = TILES.find(t => t.name === 'varint.rs')!;
  const P = PARSER_TILE;
  const route = `M${MODS[1].x + MODS[1].w * 0.62},${MODS[1].y + 30} C ${MODS[1].x + 400},${MODS[1].y + 160} ${P.x + 200},${P.y - 40} ${P.x + P.w / 2},${P.y + P.h / 2}`;
  const rp = S.ease('r2', 40, 6);
  const sq = S.ease('r3', 24, 10);
  const ans = S.sp('answer');
  const dim = 1 - 0.75 * S.lin('used', 14);
  return (
    <>
      <div style={{position: 'absolute', inset: 0, transform: 'translateY(-40px)', opacity: dim}}>
        <MapBase />
        <Pin x={MODS[1].x + MODS[1].w * 0.62} y={MODS[1].y + 4} t="valuable" at={0} c={C.gold} />
        <Pin x={small.x + small.w / 2} y={small.y + 10} t="doable now" at={0} c={C.teal} left />
        <Pin x={MODS[1].x + 30} y={MODS[1].y + MODS[1].h - 6} t="worth growing into" at={0} c={C.violet} left />
        <Svg>
          {S.on('r2') ? <path d={route} fill="none" stroke={C.green} strokeWidth={6} strokeDasharray="1400" strokeDashoffset={1400 * (1 - rp)} strokeLinecap="round" /> : null}
        </Svg>
        {/* which tool: a small ladder at the edge, top rung lit */}
        {S.on('r1') ? (
          <div style={{position: 'absolute', left: 1770, top: 300, width: 110, height: 230, opacity: S.lin('r1', 12)}}>
            {[0, 1, 2].map(i => <div key={i} style={{position: 'absolute', left: 0, top: i * 80, width: 110, height: 40, borderRadius: 8, background: i === 0 ? rgba(C.teal, 0.5) : rgba(C.slate, 0.2), border: `3px solid ${i === 0 ? C.teal : C.slate}`}} />)}
          </div>
        ) : null}
        {/* when it's slow: a lilac square shrinks once */}
        {S.on('r3') ? <div style={{position: 'absolute', left: 1825 - mix(120, 40, sq) / 2 - 20, top: 640 - mix(120, 40, sq), width: mix(120, 40, sq), height: mix(120, 40, sq), borderRadius: 8, background: rgba(C.violet, 0.5), border: `3px solid ${C.violet}`}} /> : null}
      </div>
      <Illus x={1600} y={168} t="for example" at={0} />
      {[['r1', 'which tool: fuzz and property-test first; Kani for exhaustive, bounded proof', C.teal], ['r2', 'where: follow your tests · any input, a call, no assertions · coverage · unwind 1', C.green], ['r3', "when it's slow: bound loops · another solver · a smaller question · stub · check the property", C.violet]].map(([k, t, c], i) => (
        <In key={k} at={k} x={110} y={150 + i * 0} w={1700} out={i < 2 ? (['r2', 'r3'][i]) : 'used'} from="left">
          <div style={{fontFamily: FONT, fontSize: 32, fontWeight: 800, color: c, background: rgba(C.bg, 0.92), borderRadius: 12, padding: '8px 16px', display: 'inline-block'}}>{t}</div>
        </In>
      ))}
      <In at="used" x={110} y={150} w={1460} from="up"><T s={34} w={600} c={C.dim} center>used this way on the Rust standard library and the Firecracker virtual machine monitor</T></In>
      {S.on('answer') ? (
        <div style={{position: 'absolute', left: 210, top: 540, width: 1500, padding: '34px 50px', borderRadius: 30, background: rgba(C.bg, 0.95), border: `4px solid ${C.teal}`, textAlign: 'center', opacity: Math.min(1, ans * 1.6), transform: `scale(${0.9 + 0.1 * ans})`}}>
          <T s={44} w={800} center lh={1.25}>Start where your tests already are, let every input in, and when the solver stalls, ask it a smaller question.</T>
          <T s={30} w={600} c={C.dim} center style={{marginTop: 20}}>Model-Checked Rust · video 6</T>
        </div>
      ) : null}
    </>
  );
};
