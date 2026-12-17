import React from 'react';
import {C} from '../kit';
import {TThumb} from '../tthumb';
export const Thumb: React.FC = () => <TThumb title={<>Pause<br />and Try</>} sub="ten worked problems, untyped λ" accent={C.amber} lines={[[["S K K", C.text], [" ↠β ", C.gold], ["I", C.green]],
  [["(", C.text], ["λx", C.blue], [". xx)(", C.text], ["λx", C.blue], [". xx)", C.text]]]} />;
