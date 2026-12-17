import React from 'react';
import {C} from '../kit';
import {TThumb} from '../tthumb';
export const Thumb: React.FC = () => <TThumb title={<>For Every<br />Type</>} sub="λ2: functions that take types" accent={C.teal} lines={[[["λα", C.teal], [" : ∗. ", C.text], ["λx", C.blue], [" : ", C.text], ["α", C.violet], [". x", C.text]],
  [["  : ", C.text], ["Πα", C.teal], [" : ∗. ", C.text], ["α → α", C.violet]]]} />;
