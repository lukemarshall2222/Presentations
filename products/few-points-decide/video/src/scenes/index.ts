import React from 'react';
import {C} from '../kit';
import {EarTags} from '../motifs';
import * as a from './a';
import * as b from './b';
import * as c from './c';
import * as d from './d';
import * as e from './e';
import * as f from './f';
import * as g from './g';
const mods: Record<string, any>[] = [a, b, c, d, e, f, g];
const pick = (m: Record<string, any>) => Object.fromEntries(Object.entries(m).filter(([k]) => /^S\d{4}$/.test(k)));
// Every scene draws its own ear tags where it shows them (chapters 0-6 and 11), so the wrapper only sets the text colour.
void EarTags;
const wrap = (Comp: React.FC): React.FC => () => React.createElement('div', {style: {position: 'absolute', inset: 0, color: C.text}}, React.createElement(Comp));
const all = Object.assign({}, ...mods.map(pick)) as Record<string, React.FC>;
export const SCENE_MAP: Record<string, React.FC> = Object.fromEntries(Object.entries(all).map(([k, v]) => [k, wrap(v)]));
