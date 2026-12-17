import React from 'react';
import * as s0 from './s0';
import * as s1 from './s1';
import * as s2 from './s2';
import * as s3 from './s3';
import * as s4 from './s4';
import * as s5 from './s5';
const pick = (m: Record<string, any>) => Object.fromEntries(Object.entries(m).filter(([k]) => /^F\d{2}$/.test(k)));
export const SCENE_MAP: Record<string, React.FC> = {...pick(s0), ...pick(s1), ...pick(s2), ...pick(s3), ...pick(s4), ...pick(s5)} as any;
