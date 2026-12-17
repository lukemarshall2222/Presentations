// Scenes for section 9: Outro (S9-1)
import React from 'react';
import {Audio, Sequence, staticFile} from 'remotion';
import {C, useS, Svg} from '../kit';
import {Illus} from '../fx';
import {Code, Door, MPlate, NumLine, Mark, Lb, clamp01, txt} from '../motifs';
import {SUM_TO, DOORS} from './s0';

// S9-1: three doors swing open on their Meeting Point plates
export const F43: React.FC = () => {
  const S = useS();
  const gone = 1 - S.ease('7.0s', 14);
  const DW = 360, DH = 540, DY = 240;
  const fw = Math.round(DW * 0.07), lw = DW - 2 * fw, lh = DH - 2 * fw;
  const opens = ['11.0s', '13.0s', '14.7s'];
  const kinds = ['mcr', 'dv', 'pa'] as const;
  const ns = ['#1', '#2', '#3'];
  return (
    <>
      {/* the callback: the card, its six ticks, the long dim line */}
      {gone > 0 ? <div style={{position: 'absolute', inset: 0, opacity: gone}}>
        {S.on('1.8s') ? <Code x={120} y={200} w={600} s={24} lines={SUM_TO} o={S.lin('1.8s', 10)} /> : null}
        {S.on('3.4s') ? <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
          {Array.from({length: 6}, (_, i) => <Mark key={i} x={820 + i * 64} y={300} ok s={1.2} o={S.lin('3.4s', 6, i * 3)} />)}
        </svg> : null}
        <Svg><NumLine x={120} y={640} w={1680} p={S.ease('5.1s', 30)} col="#3d434e" es={24} pts={60} /></Svg>
      </div> : null}
      {DOORS.map((d, i) => {
        if (!S.on('8.1s', i * 3)) return null;
        const inP = S.sp('8.1s', i * 3);
        const open = 78 * S.ease(opens[i], 24);
        return (
          <div key={i} style={{position: 'absolute', left: 0, top: 0, opacity: clamp01(inP * 1.5), transform: `translateY(${(1 - inP) * 40}px)`}}>
            <Door x={d.x} y={DY} w={DW} h={DH} kind={d.kind} lock={1} open={open} tag={d.f.t} tagC={d.f.c} tagP={S.lin('9.3s', 12, i * 3)}
              behind={<MPlate x={56} y={160} w={lw - 66} n={ns[i]} kind={kinds[i]} k={[1, 1, 1, 1]} />} />
          </div>
        );
      })}
      <Lb at="16.5s" x={0} y={140} w={1920} center s={60} c={C.text} wt={800}>Three Ways to Trust Code</Lb>
      <Illus x={1700} y={980} at="8.1s" />
      <Sequence from={S.at('11.0s')}><Audio src={staticFile('sfx/door.mp3')} volume={0.5} /></Sequence>
      <Sequence from={S.at('19.5s')}><Audio src={staticFile('sfx/chime.mp3')} volume={0.5} /></Sequence>
    </>
  );
};
