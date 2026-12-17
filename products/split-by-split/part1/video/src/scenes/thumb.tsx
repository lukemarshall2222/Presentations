import React from 'react';
import {C} from '../kit';
import {TThumb} from '../tthumb';
export const Thumb: React.FC = () => <TThumb title={<>Ask, Split,<br />Repeat</>} sub="growing a decision tree, and cutting it back" accent={C.green} lines={[[["I = ", C.text], ["− Σ p log p", C.green]]]} />;
