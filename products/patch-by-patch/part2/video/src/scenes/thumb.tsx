import React from 'react';
import {C} from '../kit';
import {TThumb} from '../tthumb';
export const Thumb: React.FC = () => <TThumb title={<>A Bell for<br />Every Patch</>} sub="radial basis function networks" accent={C.teal} lines={[[["p = exp(", C.text], ["−(x − m)² / 2s²", C.teal], [")", C.text]]]} />;
