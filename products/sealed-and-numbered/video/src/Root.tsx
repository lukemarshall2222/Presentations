import React from 'react';
import {Composition, Still} from 'remotion';
import {Main, One, TL, FPS, timing} from './Main';
import {Board} from './Board';
import {Thumb} from './scenes/thumb';
import {SCENES} from './script.mjs';
import {sceneFrames} from './timeline.mjs';

export const Root: React.FC = () => (
  <>
    <Composition id="Main" component={Main} durationInFrames={TL.total} fps={FPS} width={1920} height={1080} defaultProps={{captions: false}} />
    <Composition id="One" component={One} durationInFrames={300} fps={FPS} width={1920} height={1080} defaultProps={{id: 'S0001'}}
      calculateMetadata={({props}) => ({durationInFrames: sceneFrames(timing[props.id], props.id === SCENES[SCENES.length - 1].id, (SCENES.find((s: any) => s.id === props.id) as any)?.hold || 0)})} />
    <Still id="Board" component={Board} width={1920} height={1080} defaultProps={{ids: ['S0001'], cols: 3, at: 'end'}}
      calculateMetadata={({props}) => ({height: Math.ceil(props.ids.length / props.cols) * (1080 / props.cols)})} />
    <Still id="Thumb" component={Thumb} width={1280} height={720} />
  </>
);
