import React from 'react';
import {C} from '../kit';
import {TThumb} from '../tthumb';
export const Thumb: React.FC = () => <TThumb title={<>As Likely<br />as Possible</>} sub="estimating a distribution from a sample" accent={C.teal} lines={[[["max ", C.dim], ["L(θ | X)", C.teal]],
  [["m = ", C.text], ["Σ x / N", C.gold]]]} />;
