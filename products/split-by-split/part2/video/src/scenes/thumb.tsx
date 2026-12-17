import React from 'react';
import {C} from '../kit';
import {TThumb} from '../tthumb';
export const Thumb: React.FC = () => <TThumb title={<>Branches<br />Into Rules</>} sub="rules from trees, and rules from data" accent={C.gold} lines={[[["IF ", C.dim], ["x1 > 0.5", C.blue]],
  [["THEN ", C.dim], ["class A", C.gold]]]} />;
