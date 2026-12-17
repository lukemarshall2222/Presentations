import React from 'react';
import {C} from '../kit';
import {TThumb} from '../tthumb';
export const Thumb: React.FC = () => <TThumb title={<>Pull Apart,<br />Line Up</>} sub="projections that use more than the inputs" accent={C.green} lines={[[["(m1 − m2)²", C.green]],
  [["─────────", C.dim]],
  [["s1² + s2²", C.red]]]} />;
