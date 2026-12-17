import React from 'react';
import {C} from '../kit';
import {TThumb} from '../tthumb';
export const Thumb: React.FC = () => <TThumb title={<>Errors Flow<br />Backward</>} sub="the multilayer perceptron, and how to train it" accent={C.red} lines={[[["δ = ", C.text], ["(r − y)", C.red], [" v", C.violet]],
  [["    × z(1 − z)", C.teal]]]} />;
