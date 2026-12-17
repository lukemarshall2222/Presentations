import React from 'react';
import {C} from '../kit';
import {TThumb} from '../tthumb';
export const Thumb: React.FC = () => <TThumb title={<>Pause<br />and Type</>} sub="nine worked problems, simple types" accent={C.amber} s={54} lines={[[["K", C.text], [" : ", C.text], ["α → β → α", C.violet]],
  [["S", C.text], [" : ", C.text], ["(α → β → γ) →", C.violet]],
  [["    (α → β) → α → γ", C.violet]]]} />;
