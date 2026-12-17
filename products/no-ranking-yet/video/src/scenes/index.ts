import React from 'react';
import {C} from '../kit';
import {HallKey} from '../motifs';
import * as a from './a';
import * as b from './b';
import * as c from './c';
import * as d from './d';
import * as e from './e';
import * as f from './f';
import * as g from './g';
const mods: Record<string, any>[] = [a, b, c, d, e, f, g];
const pick = (m: Record<string, any>) => Object.fromEntries(Object.entries(m).filter(([k]) => /^S\d{4}$/.test(k)));
// the hallmark key stays docked top-right from the first scene after the title
const NO_KEY = new Set(['S0001', 'S0002']);
const wrap = (id: string, Comp: React.FC): React.FC => () => React.createElement('div', {style: {position: 'absolute', inset: 0, color: C.text}},
  React.createElement(Comp), NO_KEY.has(id) ? null : React.createElement(HallKey));
const all = Object.assign({}, ...mods.map(pick)) as Record<string, React.FC>;
export const SCENE_MAP: Record<string, React.FC> = Object.fromEntries(Object.entries(all).map(([k, v]) => [k, wrap(k, v)]));
