import React from 'react';
import * as a from './a';
import * as b from './b';
import * as c from './c';
import * as d from './d';
import * as e from './e';
import * as f from './f';
import * as g from './g';

const pick = (m: Record<string, any>) => Object.fromEntries(Object.entries(m).filter(([k]) => /^S\d{4}$/.test(k)));
export const SCENE_MAP: Record<string, React.FC> = {...pick(a), ...pick(b), ...pick(c), ...pick(d), ...pick(e), ...pick(f), ...pick(g)} as any;
