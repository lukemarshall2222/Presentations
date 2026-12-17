import React from 'react';
import * as a from './a';
import * as b from './b';
import * as c from './c';
import * as d from './d';
import * as e from './e';
import * as f from './f';
import * as g from './g';
import {Ribbon} from '../motifs';
import {C} from '../kit';
const pick = (m: Record<string, any>) => Object.fromEntries(Object.entries(m).filter(([k]) => /^S\d{4}$/.test(k)));
// the three-link chain rides top right in the middle sections, with the section's link lit
const LIT: Record<number, number[]> = {3: [1, 2], 4: [1, 2], 5: [0], 6: [0], 7: [0], 8: [1], 9: [1], 10: [1]};
// every scene gets the default text colour, so bare mono text never falls back to black
const wrap = (id: string, Comp: React.FC): React.FC => {
  const ch = parseInt(id.slice(1, 3), 10);
  const W: React.FC = () => React.createElement('div', {style: {position: 'absolute', inset: 0, color: C.text}},
    React.createElement(Comp), ch in LIT ? React.createElement(Ribbon, {lit: LIT[ch]}) : null);
  return W;
};
const all = {...pick(a), ...pick(b), ...pick(c), ...pick(d), ...pick(e), ...pick(f), ...pick(g)} as Record<string, React.FC>;
export const SCENE_MAP: Record<string, React.FC> = Object.fromEntries(Object.entries(all).map(([k, v]) => [k, wrap(k, v)]));
