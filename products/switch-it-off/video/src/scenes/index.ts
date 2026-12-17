import React from 'react';
import * as a from './a';
import * as b from './b';
import * as c from './c';
import * as d from './d';
import * as e from './e';
import * as f from './f';
import {C} from '../kit';
const pick = (m: Record<string, any>) => Object.fromEntries(Object.entries(m).filter(([k]) => /^S\d{4}$/.test(k)));
// every scene gets the default text colour, so bare mono text never falls back to black
const wrap = (Comp: React.FC): React.FC => () => React.createElement('div', {style: {position: 'absolute', inset: 0, color: C.text}}, React.createElement(Comp));
const all = {...pick(a), ...pick(b), ...pick(c), ...pick(d), ...pick(e), ...pick(f)} as Record<string, React.FC>;
export const SCENE_MAP: Record<string, React.FC> = Object.fromEntries(Object.entries(all).map(([k, v]) => [k, wrap(v)]));
