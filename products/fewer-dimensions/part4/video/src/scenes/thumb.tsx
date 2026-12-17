import React from 'react';
import {C} from '../kit';
import {TThumb} from '../tthumb';
export const Thumb: React.FC = () => <TThumb title={<>Follow the<br />Fold</>} sub="trusting only the near neighbours" accent={C.teal} lines={[[["distance", C.text], [" = ", C.dim]],
  [["shortest path", C.teal]]]} />;
