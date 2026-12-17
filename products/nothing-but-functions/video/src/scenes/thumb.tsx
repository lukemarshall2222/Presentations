import React from 'react';
import {C} from '../kit';
import {TThumb} from '../tthumb';
export const Thumb: React.FC = () => <TThumb title={<>Nothing But<br />Functions</>} sub="the untyped lambda calculus" accent={C.blue} lines={[[["(", C.text], ["λx", C.blue], [". M) N", C.text]],
  [["  →β ", C.gold], ["M[x := N]", C.text]]]} />;
