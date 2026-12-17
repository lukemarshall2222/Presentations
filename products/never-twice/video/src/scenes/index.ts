import React from 'react';
import * as a from './a';
import * as b from './b';
import * as c from './c';
import * as d from './d';
import * as e from './e';
export const SCENE_MAP: Record<string, React.FC> = {...a, ...b, ...c, ...d, ...e} as any;
