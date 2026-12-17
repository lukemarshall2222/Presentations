import React from 'react';
import {C} from '../kit';
import {TThumb} from '../tthumb';
export const Thumb: React.FC = () => <TThumb title={<>Types From<br />Types</>} sub="λω: type constructors and kinds" accent={C.rose} lines={[[["λα", C.teal], [" : ∗. ", C.text], ["α → α", C.violet]],
  [["  : ", C.text], ["∗ → ∗", C.rose]]]} />;
