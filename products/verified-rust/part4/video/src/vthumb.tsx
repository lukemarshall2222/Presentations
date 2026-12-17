import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from './chrome';
import {C, FONT, FrameCtx} from './kit';
import {CodeCard, Ln, Mark, ModeChip, Padlock} from './verus';

/** The series thumbnail, 1280×720 (drawn at 1920×1080 and scaled): title top left, a subtitle,
    the three mode chips, and one telling piece of the video's code bottom right with its verdict. */
export const VThumb: React.FC<{
  title: React.ReactNode; sub: string; lines: Ln[]; mark?: 'ok' | 'bad' | 'q' | 'none'; lock?: boolean; s?: number;
}> = ({title, sub, lines, mark = 'ok', lock, s = 42}) => {
  const n = lines.length, lh = s * 1.45, cardH = n * lh + s * 1.4;
  const longest = Math.max(...lines.map(l => (typeof l === 'string' ? l : l.t).length));
  const cardW = Math.round(longest * s * 0.6 + s * 3.4);
  const cx = 1920 - 70 - cardW, cy = 1080 - 70 - cardH;
  return (
    <AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
      <Background />
      <FrameCtx.Provider value={900}>
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: 'scale(0.6667)', transformOrigin: '0 0'}}>
          <div style={{position: 'absolute', left: 96, top: 90, fontFamily: FONT, fontWeight: 800, fontSize: 140, lineHeight: 1.0, color: C.text}}>{title}</div>
          <div style={{position: 'absolute', left: 100, top: 400, fontFamily: FONT, fontWeight: 600, fontSize: 50, color: C.dim}}>{sub}</div>
          <div style={{position: 'absolute', left: 100, top: 500, display: 'flex', gap: 18}}>
            <ModeChip m="s" s={34} /><ModeChip m="p" s={34} /><ModeChip m="e" s={34} />
          </div>
          <CodeCard x={cx} y={cy} w={cardW} s={s} gut lines={lines} />
          {mark !== 'none' ? <Mark x={cx + cardW - 75} y={cy - 75} kind={mark} s={130} /> : null}
          {lock ? <Padlock x={cx + cardW - 75} y={cy - 85} s={110} /> : null}
        </div>
      </FrameCtx.Provider>
    </AbsoluteFill>
  );
};
