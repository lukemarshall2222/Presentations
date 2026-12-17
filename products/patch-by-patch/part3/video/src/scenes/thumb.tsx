import React from 'react';
import {C} from '../kit';
import {TThumb} from '../tthumb';
export const Thumb: React.FC = () => <TThumb title={<>Ask the<br />Expert</>} sub="local models that decide who answers" accent={C.violet} lines={[[["y = Σ ", C.text], ["gate", C.gold], [" × ", C.text], ["expert", C.violet]]]} />;
