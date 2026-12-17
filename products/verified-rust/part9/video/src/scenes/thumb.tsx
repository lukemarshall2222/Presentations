import React from 'react';
import {C} from '../kit';
import {VThumb} from '../vthumb';

export const Thumb: React.FC = () => <VThumb title={<>The Fine<br /><span style={{color: C.gold}}>Print</span></>} sub="precedence, casts, attributes and more" lines={[
  {t: 'fn first_digit(v: &Vec<char>) -> (r: Option<u32>)', m: 'e'},
  {t: '    ensures', m: 's'},
  {t: '        r matches Some(d) ==> d < 10,', m: 's'},
  {t: '        r is None <== v@.len() == 0,', m: 's'},
]} />;
