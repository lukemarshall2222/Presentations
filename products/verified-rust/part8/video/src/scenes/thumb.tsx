import React from 'react';
import {C} from '../kit';
import {VThumb} from '../vthumb';

export const Thumb: React.FC = () => <VThumb lock mark="none" title={<>Where the<br /><span style={{color: C.orange}}>Proof</span> Stops</>} sub="trusted code and the edges of a proof" lines={[
  {t: '#[verifier::external_body]', m: 't'},
  {t: 'fn print_u64(x: u64) {', m: 't'},
  {t: '    println!("{}", x);', m: 't'},
  {t: '}', m: 't'},
]} />;
