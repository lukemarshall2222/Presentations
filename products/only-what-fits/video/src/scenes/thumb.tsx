import React from 'react';
import {C} from '../kit';
import {TThumb} from '../tthumb';
export const Thumb: React.FC = () => <TThumb title={<>Only What<br />Fits</>} sub="simple types: one arrow, three rules" accent={C.teal} lines={[[["⊢ ", C.dim], ["λx", C.blue], [" : ", C.text], ["σ", C.violet], [". x", C.text]],
  [["    : ", C.text], ["σ → σ", C.violet]]]} />;
