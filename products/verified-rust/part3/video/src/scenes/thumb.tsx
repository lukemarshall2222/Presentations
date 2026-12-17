import React from 'react';
import {C} from '../kit';
import {VThumb} from '../vthumb';

export const Thumb: React.FC = () => <VThumb title={<>What the<br /><span style={{color: C.gold}}>Solver</span> Sees</>} sub="quantifiers and triggers" lines={[
  {t: 'forall|i: int, j: int|', m: 's'},
  {t: '    0 <= i < j < s.len() ==>', m: 's'},
  {t: '        #[trigger] s[i] != #[trigger] s[j]', m: 's'},
]} />;
