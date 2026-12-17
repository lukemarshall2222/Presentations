import React from 'react';
import {C} from '../kit';
import {VThumb} from '../vthumb';

export const Thumb: React.FC = () => <VThumb title={<>The Rust You<br /><span style={{color: C.gold}}>Already</span> Write</>} sub="structs, traits, iterators and closures" lines={[
  {t: 'vec_map(v, |x: u8| -> (y: u8)', m: 'e'},
  {t: '    requires x + k <= 255', m: 's'},
  {t: '    ensures y == x + k', m: 's'},
  {t: '    { x + k })', m: 'e'},
]} />;
