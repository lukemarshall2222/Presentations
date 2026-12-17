import React from 'react';
import {C} from '../kit';
import * as a from './a';
import * as b from './b';
import * as c from './c';
import * as d from './d';
import * as e from './e';
const mods: Record<string, any>[] = [a, b, c, d, e]; // add each scene file here
const pick = (m: Record<string, any>) => Object.fromEntries(Object.entries(m).filter(([k]) => /^S\d{4}$/.test(k)));
const wrap = (Comp: React.FC): React.FC => () => React.createElement('div', {style: {position: 'absolute', inset: 0, color: C.text}}, React.createElement(Comp));
const all = Object.assign({}, ...mods.map(pick)) as Record<string, React.FC>;
export const SCENE_MAP: Record<string, React.FC> = Object.fromEntries(Object.entries(all).map(([k, v]) => [k, wrap(v)]));
