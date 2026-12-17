import React from 'react';
import {C} from '../kit';
import {VThumb} from '../vthumb';

export const Thumb: React.FC = () => <VThumb title={<>Three Kinds<br />of <span style={{color: C.gold}}>Code</span></>} sub="spec, proof and exec, checked together" lines={[
  {t: 'fn octuple(x1: i8) -> (x8: i8)', m: 'e'},
  {t: '    requires -16 <= x1 < 16,', m: 's'},
  {t: '    ensures x8 == 8 * x1,', m: 's'},
  {t: '{ … }', m: 'e'},
]} />;
