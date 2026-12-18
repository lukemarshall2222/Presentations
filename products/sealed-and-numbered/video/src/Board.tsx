import React from 'react';
import {AbsoluteFill} from 'remotion';
import {SCENES} from './script.mjs';
import {sceneFrames, cueFrames} from './timeline.mjs';
import {timing, SceneFrame} from './Main';
import {Background} from './chrome';
import {C, FONT, FrameCtx} from './kit';

/** Contact sheet: each scene frozen at a chosen moment (end by default), in a grid.
    at: 'end', or a fraction 0..1 of the scene, or 'cueN' for N frames after the Nth cue. */
export const Board: React.FC<{ids: string[]; cols: number; at?: string; bare?: boolean}> = ({ids, cols, at = 'end', bare}) => {
  const rows = Math.ceil(ids.length / cols);
  const w = 1920 / cols, h = 1080 / cols;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {ids.map((raw, k) => {
        const [id, own] = raw.split('@');
        const i = SCENES.findIndex((s: any) => s.id === id);
        const dur = sceneFrames(timing[id], i === SCENES.length - 1, (SCENES[i] as any)?.hold || 0);
        const cues = Object.values(cueFrames(timing[id])) as number[];
        const a = own || at;
        const fr = a === 'end' ? dur - 12 : a.startsWith('f') ? +a.slice(1) : a.startsWith('cue') ? Math.min(dur - 12, (cues[+a.slice(3)] ?? dur) + 16) : Math.round(+a * (dur - 12));
        return (
          <div key={k} style={{position: 'absolute', left: (k % cols) * w, top: Math.floor(k / cols) * h, width: w, height: h, overflow: 'hidden', outline: '2px solid #000'}}>
            <div style={{width: 1920, height: 1080, transform: `scale(${1 / cols})`, transformOrigin: '0 0', position: 'relative'}}>
              <FrameCtx.Provider value={fr}>
                <Background />
                <SceneFrame id={id} dur={dur} still />
              </FrameCtx.Provider>
            </div>
            {bare ? null : <div style={{position: 'absolute', right: 8, top: 6, fontFamily: FONT, fontSize: 20, fontWeight: 700, color: C.bg, background: C.gold, borderRadius: 6, padding: '1px 8px'}}>{raw}</div>}
          </div>
        );
      })}
      {rows * cols > ids.length ? null : null}
    </AbsoluteFill>
  );
};
