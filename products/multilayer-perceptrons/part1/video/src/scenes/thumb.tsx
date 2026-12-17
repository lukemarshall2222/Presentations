import React from 'react';
import {C} from '../kit';
import {TThumb} from '../tthumb';
export const Thumb: React.FC = () => <TThumb title={<>One Neuron,<br />One Line</>} sub="the perceptron, and the problem it can’t solve" accent={C.blue} lines={[[["Δw = ", C.text], ["η", C.gold], [" (r − y)", C.red], [" x", C.blue]]]} />;
