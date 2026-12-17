import React from 'react';
import {C, FONT, MONO, rgba, useS} from '../kit';
import {P, monoStack} from '../palette';
import {paintLean} from '../lean';
import {ToolRack, Hook} from '../motifs';

type K = string | number;
/** The rack in its usual place, bottom right. */
export const RACK = {x: 1420, y: 700, scale: 0.52};
export const RackCorner: React.FC<{scene: string; o?: number; lit?: Hook | null; at?: K}> = ({scene, o = 1, lit = null, at}) => {
  const S = useS();
  const p = at === undefined ? 1 : S.ease(at, 16);
  return <ToolRack x={RACK.x} y={RACK.y} scale={RACK.scale} scene={scene} o={o * p} lit={lit} />;
};
/** Typed text: the first n characters of t, n growing from the cue at `cps` characters per frame. */
export const typed = (S: ReturnType<typeof useS>, k: K, t: string, cps = 1.4, d = 0) => {
  if (!S.on(k, d)) return '';
  const n = Math.floor((S.f - S.at(k, d)) * cps);
  return t.slice(0, Math.max(0, n));
};
/** A painted Lean line placed absolutely. */
export const LeanAt: React.FC<{x: number; y: number; t: string; s?: number; o?: number; c?: string; style?: React.CSSProperties}> = ({x, y, t, s = 34, o = 1, c, style}) => (
  <div style={{position: 'absolute', left: x, top: y, fontFamily: monoStack(MONO), fontSize: s, whiteSpace: 'pre', opacity: o, lineHeight: 1.36, fontWeight: 600, ...style}}>{paintLean(t || ' ', c)}</div>
);
/** A small rounded tag. */
export const Pill: React.FC<{c?: string; s?: number; mono?: boolean; children?: React.ReactNode; style?: React.CSSProperties}> = ({c = C.teal, s = 24, mono = true, children, style}) => (
  <span style={{display: 'inline-block', fontFamily: mono ? monoStack(MONO) : FONT, fontSize: s, fontWeight: 700, color: c, background: rgba(c, 0.14), border: `2px solid ${rgba(c, 0.7)}`, borderRadius: 10, padding: '3px 12px', whiteSpace: 'nowrap', ...style}}>{children}</span>
);
export const bump = (p: number) => Math.sin(Math.PI * Math.max(0, Math.min(1, p)));
export {P};
