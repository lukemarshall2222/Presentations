import React from 'react';
import {C} from '../kit';
import {TThumb} from '../tthumb';
export const Thumb: React.FC = () => <TThumb title={<>Types From<br />Terms</>} sub="λP: propositions as types" accent={C.coral} s={56} lines={[[["λx", C.blue], [" : A. ", C.text], ["λf", C.blue], [" : A → B. ", C.text], ["f x", C.green]],
  [["  : ", C.text], ["A → (A → B) → B", C.lilac]]]} />;
