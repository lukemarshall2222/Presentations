import React from 'react';
import {C} from '../kit';
import {VThumb} from '../vthumb';

export const Thumb: React.FC = () => <VThumb title={<>Ownership<br />You <span style={{color: C.teal}}>Can't See</span></>} sub="ghost permissions for pointers and cells" lines={[
  {t: 'let (p, Tracked(mut perm)) = PPtr::<u64>::empty();', m: 'e'},
  {t: 'p.write(Tracked(&mut perm), 17);', m: 'e'},
  {t: 'let x = p.read(Tracked(&perm));', m: 'e'},
  {t: 'p.free(Tracked(perm));', m: 'e'},
]} />;
