import React from 'react';
import {C} from '../kit';
import {VThumb} from '../vthumb';

export const Thumb: React.FC = () => <VThumb mark="q" title={<>True but<br /><span style={{color: C.amber}}>Unproved</span></>} sub="when a true claim won't verify" lines={[
  {t: 'proof fn lemma_fib_is_monotonic(i: nat, j: nat)', m: 'p'},
  {t: '    requires i <= j,', m: 's'},
  {t: '    ensures fib(i) <= fib(j),', m: 's'},
  {t: '{ }', m: 'p'},
]} />;
