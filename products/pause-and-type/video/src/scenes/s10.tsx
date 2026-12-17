// Scenes for section 10: Outro
import React from 'react';
import {C, Svg, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {txt, lerp} from '../motifs';
import {Route, WP} from './s0';

// ---------------------------------------------------------------- F29 Nine answers
export const F29: React.FC = () => {
  const S = useS();
  const fade = S.on('7.44s') ? S.ease('7.44s', 14) : 0;
  const walk = S.on('3.2s') ? S.ease('3.2s', 18) : 0;
  // the marker walks back from waypoint 9 to waypoint 4
  const pos = lerp(8, 3, walk);
  const i0 = Math.floor(pos), fr = pos - i0;
  const [mx, my] = i0 >= 8 ? WP[8] : [lerp(WP[i0][0], WP[i0 + 1][0], fr), lerp(WP[i0][1], WP[i0 + 1][1], fr)];
  const four = S.on('3.76s') ? S.lin('3.76s', 8) : 0;
  const title = S.on('7.44s') ? S.ease('7.44s', 14) : 0;
  const rest = S.on('8.48s') ? S.ease('8.48s', 12) : 0;
  return (
    <>
      {fade < 1 ? (
        <div style={{opacity: 1 - fade}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 300, textAlign: 'center', ...txt(56, 800, C.text)}}>That's all nine.</div>
          <Route at={0} tick={i => S.on('0.72s', i * 2) ? S.ease('0.72s', 8, i * 2) : 0} />
          {S.on('3.2s') ? <Svg><circle cx={mx} cy={my + 46} r={12} fill={C.amber} stroke={C.bg} strokeWidth={3} /></Svg> : null}
          {four > 0 ? <Svg><circle cx={WP[3][0]} cy={WP[3][1]} r={36} fill="none" stroke={C.amber} strokeWidth={6} opacity={four} style={{filter: `drop-shadow(0 0 10px ${C.amber})`}} /></Svg> : null}
          {S.on('3.2s') ? <div style={{position: 'absolute', left: WP[3][0] - 80, top: WP[3][1] + 74, width: 160, textAlign: 'center', ...txt(24, 700, C.amber), opacity: four}}>its four seconds</div> : null}
          <Illus x={1600} y={940} at="3.2s" t="for example" />
        </div>
      ) : null}
      {title > 0 ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: 380, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 50, opacity: title, transform: `scale(${0.9 + 0.1 * title})`}}>
          <svg width={200} height={200} style={{overflow: 'visible'}}>
            <circle cx={100} cy={100} r={80} fill={rgba(C.amber, 0.1)} stroke={C.amber} strokeWidth={14} />
            <text x={100} y={130} textAnchor="middle" fill={C.amber} fontFamily="JetBrains Mono" fontWeight={700} fontSize={84}>4</text>
          </svg>
          <div style={{...txt(120, 800, C.text)}}>Pause<span style={{opacity: rest, color: C.text}}> and Type</span></div>
        </div>
      ) : null}
    </>
  );
};
