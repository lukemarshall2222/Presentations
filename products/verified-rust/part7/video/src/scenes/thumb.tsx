import React from 'react';
import {C} from '../kit';
import {VThumb} from '../vthumb';

export const Thumb: React.FC = () => <VThumb title={<>A Tree That<br />Is a <span style={{color: C.gold}}>Map</span></>} sub="a verified binary search tree" lines={[
  {t: 'fn insert(&mut self, key: u64, value: V)', m: 'e'},
  {t: '    ensures', m: 's'},
  {t: '        final(self)@ == old(self)@.insert(key, value),', m: 's'},
]} />;
