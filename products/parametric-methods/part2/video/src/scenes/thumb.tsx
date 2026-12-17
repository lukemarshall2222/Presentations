import React from 'react';
import {C} from '../kit';
import {TThumb} from '../tthumb';
export const Thumb: React.FC = () => <TThumb title={<>Just Wiggly<br />Enough</>} sub="putting estimated distributions to work" accent={C.gold} lines={[[["error = ", C.text], ["bias²", C.red]],
  [["      + ", C.text], ["variance", C.blue]]]} />;
