import React from 'react';
import {C} from '../kit';
import {VThumb} from '../vthumb';

export const Thumb: React.FC = () => <VThumb title={<>Down<br />to <span style={{color: C.gold}}>Zero</span></>} sub="recursion, loops and termination" lines={[
  {t: 'while idx < n', m: 'e'},
  {t: '    invariant', m: 's'},
  {t: '        idx <= n,', m: 's'},
  {t: '        sum == triangle(idx as nat),', m: 's'},
  {t: '    decreases n - idx,', m: 's'},
  {t: '{ … }', m: 'e'},
]} />;
