import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, interpolate, Easing} from 'remotion';
import timingJson from './timing.json';
import {SCENES, CHAPTERS} from './script.mjs';
import {buildTimeline, cueFrames, sceneFrames, FPS, LEAD} from './timeline.mjs';
import {Background, Chrome, Bumper, Captions} from './chrome';
import {SceneCtx, CL} from './kit';
import {SCENE_MAP} from './scenes';

export const timing = timingJson as Record<string, {real: boolean; duration: number; cues: Record<string, number>; gaps: {at: number; d: number}[]; words: {w: string; s: number; e: number}[]}>;
export const TL = buildTimeline(timing);
export {FPS};

/** One scene: supplies cue frames, fades in and out, and adds a slow push-in. */
export const SceneFrame: React.FC<{id: string; dur: number; still?: boolean}> = ({id, dur, still}) => {
  const f = useCurrentFrame();
  const Comp = SCENE_MAP[id];
  const t = timing[id];
  const inP = still ? 1 : interpolate(f, [0, 9], [0, 1], {...CL, easing: Easing.out(Easing.cubic)});
  const outP = still ? 0 : interpolate(f, [dur - 7, dur - 1], [0, 1], {...CL, easing: Easing.in(Easing.cubic)});
  // the slow push-in stops during a pause beat's countdown: nothing moves but the ring
  let fp = f;
  for (const g of t.gaps || []) { const a = Math.round((g.at + LEAD + 0.2) * FPS) - 10, b = a + Math.round(g.d * FPS) + 18; fp -= Math.max(0, Math.min(f, b) - a); }
  const push = 1 + 0.025 * (fp / dur);
  if (!Comp) return <AbsoluteFill style={{color: 'white', fontSize: 80, justifyContent: 'center', alignItems: 'center'}}>{id}</AbsoluteFill>;
  return (
    <SceneCtx.Provider value={{cues: cueFrames(t), dur, gaps: t.gaps || [], id}}>
      <AbsoluteFill style={{opacity: inP * (1 - outP), transform: `translateX(${(1 - inP) * 36 - outP * 36}px) scale(${push})`, transformOrigin: '50% 55%'}}>
        <Comp />
      </AbsoluteFill>
    </SceneCtx.Provider>
  );
};

/** Global frame minus every countdown so far, so the backdrop's drift also stops during pauses. */
const FREEZE = TL.items.filter((it: any) => it.type === 'scene').flatMap((it: any) => (timing[it.id].gaps || []).map(g => {
  const a = it.from + Math.round((g.at + LEAD + 0.2) * FPS) - 10; return [a, a + Math.round(g.d * FPS) + 18];
}));
const frozen = (f: number) => FREEZE.reduce((acc, [a, b]) => acc - Math.max(0, Math.min(f, b) - a), f);

export const Main: React.FC<{captions?: boolean}> = ({captions}) => {
  return (
    <AbsoluteFill>
      <Background t={frozen(useCurrentFrame())} />
      {TL.items.map((it: any) => it.type === 'bumper' ? (
        <Sequence key={'b' + it.ch} from={it.from} durationInFrames={it.dur} name={`Bumper ${it.ch}`}>
          <Bumper n={it.ch} name={CHAPTERS[it.ch]} dur={it.dur} />
          <Audio src={staticFile('sfx/whoosh.mp3')} volume={0.22} />
        </Sequence>
      ) : (
        <Sequence key={it.id} from={it.from} durationInFrames={it.dur} name={it.id}>
          <SceneFrame id={it.id} dur={it.dur} />
          {timing[it.id].real ? <Sequence from={Math.round(LEAD * FPS)}><Audio src={staticFile(`audio/${it.id}.mp3`)} /></Sequence> : null}
          {captions ? <Captions words={timing[it.id].words} lead={LEAD} /> : null}
        </Sequence>
      ))}
      <Chrome chapters={TL.chapters} total={TL.total} />
    </AbsoluteFill>
  );
};

/** One scene on its own, for stills and quick checks. */
export const One: React.FC<{id: string}> = ({id}) => {
  const i = SCENES.findIndex((s: any) => s.id === id);
  const dur = sceneFrames(timing[id], i === SCENES.length - 1);
  return (
    <AbsoluteFill>
      <Background />
      <SceneFrame id={id} dur={dur} still />
    </AbsoluteFill>
  );
};
