// The apothecary's shelf: stoppered jars with paper labels, a wooden shelf, brass plates, paper slips, the reading
// lamp, a paper label card for code, and a plain hand. Also the series colours and the source listings.
import React from 'react';
import {C, FONT, MONO, rgba} from './kit';
import type {PL} from './pat';

// ---------------------------------------------------------------- series colours (all three Ravenscar videos)
export const R = {
  task: C.blue, prot: C.teal, ann: C.violet, prio: C.gold, intr: C.orange, bad: C.red, ok: C.green, clock: C.slate,
};
export const PAPER = '#e6dcc2';
export const PAPER2 = '#d8ccae';
export const INK = '#2b2620';
export const INK_ANN = '#5b3fa6';
export const INK_PRIO = '#8a5800';
export const WOOD = '#6e4b2e';
export const WOOD2 = '#4d331f';
export const BRASS = '#c59a4a';

export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const bell = (p: number) => Math.max(0, Math.sin(Math.PI * clamp01(p)));

// ---------------------------------------------------------------- the shelf
/** A wooden shelf: top surface at y, from x to x + w, with carved brackets at the ends (bk 0..1 brings them in). */
export const Shelf: React.FC<{x: number; y: number; w: number; o?: number; bk?: number; h?: number}> = ({x, y, w, o = 1, bk = 1, h = 28}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h + 60, opacity: o, color: C.text}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: w, height: 10, background: `linear-gradient(180deg, #8a6440, ${WOOD})`, borderRadius: '3px 3px 0 0'}} />
    <div style={{position: 'absolute', left: 0, top: 10, width: w, height: h - 10, background: `linear-gradient(180deg, ${WOOD}, ${WOOD2})`, borderBottom: `3px solid #2e1f12`, boxShadow: '0 14px 30px rgba(0,0,0,0.45)'}} />
    {bk > 0 ? [0, 1].map(i => (
      <svg key={i} width={46} height={70} viewBox="0 0 46 70" style={{position: 'absolute', top: h - 2, left: i ? w - 46 - (1 - bk) * -60 : (1 - bk) * -60, opacity: bk, transform: i ? 'scaleX(-1)' : undefined}}>
        <path d="M2 0 L44 0 L44 8 C30 10 22 24 20 40 C18 54 10 64 2 68 Z" fill={WOOD2} stroke="#2e1f12" strokeWidth={2} />
      </svg>
    )) : null}
  </div>
);

// ---------------------------------------------------------------- a jar
export type JarProps = {
  x: number; y: number; w?: number; h?: number;      // x = centre, y = the shelf top the jar stands on
  label?: React.ReactNode; labelH?: number;          // paper label on the front
  tint?: string;                                     // glass tint
  fill?: number;                                     // contents level 0..1 (dark, unreadable)
  inside?: React.ReactNode;                          // drawn inside the body (clipped), e.g. a float
  cork?: boolean; o?: number; dim?: number; ring?: string; lift?: number;
};
/** A stoppered glass jar standing on the shelf at (x, y). */
export const Jar: React.FC<JarProps> = ({x, y, w = 160, h = 230, label, labelH, tint = '#9fc3d6', fill = 0.62, inside, cork = true, o = 1, dim = 0, ring, lift = 0}) => {
  const neckH = h * 0.12, bodyTop = neckH, bodyH = h - neckH;
  const lh = labelH ?? bodyH * 0.38;
  return (
    <div style={{position: 'absolute', left: x - w / 2, top: y - h - lift, width: w, height: h, opacity: o * (1 - 0.6 * dim), color: C.text}}>
      {/* cork */}
      {cork ? <div style={{position: 'absolute', left: w * 0.28, top: -h * 0.07, width: w * 0.44, height: h * 0.1, borderRadius: '6px 6px 3px 3px', background: 'linear-gradient(180deg, #c49464, #8c6239)', border: '2px solid #5e3f22'}} /> : null}
      {/* neck */}
      <div style={{position: 'absolute', left: w * 0.3, top: 0, width: w * 0.4, height: neckH + 6, background: `linear-gradient(90deg, ${rgba(tint, 0.22)}, ${rgba('#ffffff', 0.28)} 30%, ${rgba(tint, 0.12)} 60%, ${rgba('#000000', 0.25)})`, border: `2px solid ${rgba('#dfe9f0', 0.55)}`, borderBottom: 'none', borderRadius: '4px 4px 0 0'}} />
      {/* body */}
      <div style={{position: 'absolute', left: 0, top: bodyTop, width: w, height: bodyH, borderRadius: `${w * 0.16}px ${w * 0.16}px ${w * 0.1}px ${w * 0.1}px`, overflow: 'hidden',
        background: `linear-gradient(90deg, ${rgba(tint, 0.2)}, ${rgba('#ffffff', 0.22)} 16%, ${rgba(tint, 0.1)} 40%, ${rgba('#0b0d12', 0.35)} 100%)`,
        border: `2.5px solid ${ring || rgba('#dfe9f0', 0.6)}`, boxShadow: ring ? `0 0 0 3px ${rgba(ring, 0.35)}` : undefined}}>
        {fill > 0 ? <div style={{position: 'absolute', left: 0, bottom: 0, width: '100%', height: `${fill * 100}%`, background: `linear-gradient(180deg, ${rgba('#2a2f3a', 0.92)}, ${rgba('#14161c', 0.96)})`}} /> : null}
        {inside}
        {/* a highlight streak */}
        <div style={{position: 'absolute', left: w * 0.1, top: bodyH * 0.08, width: w * 0.07, height: bodyH * 0.8, borderRadius: 99, background: rgba('#ffffff', 0.18)}} />
      </div>
      {label !== undefined ? (
        <div style={{position: 'absolute', left: w * 0.08, top: bodyTop + bodyH * 0.18, width: w * 0.84, height: lh, boxSizing: 'border-box', background: `linear-gradient(180deg, ${PAPER}, ${PAPER2})`, border: '1.5px solid #9c8b68', borderRadius: 4, padding: '4px 6px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: INK, fontFamily: MONO, fontSize: Math.max(13, w * 0.1), fontWeight: 700, textAlign: 'center', lineHeight: 1.15, overflow: 'hidden', boxShadow: '0 2px 4px rgba(0,0,0,0.35)'}}>
          {label}
        </div>
      ) : null}
    </div>
  );
};

/** A brass plate on the shelf edge, under a jar at centre x. */
export const Plate: React.FC<{x: number; y: number; t: string; c?: string; o?: number; s?: number}> = ({x, y, t, c = BRASS, o = 1, s = 20}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: 'translateX(-50%)', opacity: o, padding: '2px 12px', borderRadius: 4, background: `linear-gradient(180deg, ${c}, ${rgba(c, 0.7)})`, border: '1.5px solid #6d5420', fontFamily: MONO, fontSize: s, fontWeight: 800, color: '#1d1608', whiteSpace: 'nowrap', boxShadow: '0 3px 6px rgba(0,0,0,0.4)'}}>{t}</div>
);

/** A paper slip (a word, a tag). */
export const Slip: React.FC<{x: number; y: number; t: React.ReactNode; c?: string; o?: number; s?: number; rot?: number; w?: number; style?: React.CSSProperties}> = ({x, y, t, c = INK, o = 1, s = 24, rot = 0, w, style}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, transform: `rotate(${rot}deg)`, padding: `${s * 0.25}px ${s * 0.55}px`, background: `linear-gradient(180deg, ${PAPER}, ${PAPER2})`, border: '1.5px solid #9c8b68', borderRadius: 3, fontFamily: MONO, fontSize: s, fontWeight: 700, color: c, whiteSpace: 'nowrap', textAlign: 'center', boxShadow: '0 4px 10px rgba(0,0,0,0.4)', ...style}}>{t}</div>
);

// ---------------------------------------------------------------- paper label card (code written on a label)
/** Ink colours for code on paper: annotations purple, pragmas brown-gold, comments grey, the rest ink. */
export const inkLine = (t: string): React.ReactNode => {
  const ai = t.indexOf('--#');
  if (ai >= 0) return <><span style={{color: INK}}>{t.slice(0, ai)}</span><span style={{color: INK_ANN, fontWeight: 800}}>{t.slice(ai)}</span></>;
  const ci = t.indexOf('--');
  const code = ci >= 0 ? t.slice(0, ci) : t, com = ci >= 0 ? t.slice(ci) : '';
  const parts = code.split(/(\bpragma\s+\w+|\bprotected\b|\bprocedure\b|\btask\b|\btype\b|\bis\b|\bend\b|\brecord\b|\brange\b)/);
  return <>{parts.map((p, i) => <span key={i} style={{color: /^pragma/.test(p) ? INK_PRIO : /^(protected|procedure|task|type|is|end|record|range)$/.test(p) ? '#6a2f7a' : INK, fontWeight: /^pragma/.test(p) ? 800 : 600}}>{p}</span>)}{com ? <span style={{color: '#7b7262', fontStyle: 'italic'}}>{com}</span> : null}</>;
};
/** A paper card with code written on it. lines may carry their own colour override (c) and opacity (o). */
export const LabelCard: React.FC<{x: number; y: number; w: number; lines: {t: string; c?: string; o?: number; dy?: number; strike?: boolean}[]; s?: number; title?: string; o?: number; rot?: number; children?: React.ReactNode}> = ({x, y, w, lines, s = 26, title, o = 1, rot = 0, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, transform: `rotate(${rot}deg)`, boxSizing: 'border-box', padding: `${s * 0.6}px ${s * 0.8}px`, background: `linear-gradient(180deg, ${PAPER}, ${PAPER2})`, border: '2px solid #9c8b68', borderRadius: 6, boxShadow: '0 16px 36px rgba(0,0,0,0.5)', color: INK}}>
    {title ? <div style={{fontFamily: FONT, fontSize: s * 0.62, fontWeight: 800, letterSpacing: 1.5, textTransform: 'uppercase', color: '#7b6a48', marginBottom: s * 0.3}}>{title}</div> : null}
    {lines.map((l, i) => (
      <div key={i} style={{position: 'relative', fontFamily: MONO, fontSize: s, lineHeight: `${s * 1.45}px`, height: s * 1.45, whiteSpace: 'pre', opacity: l.o ?? 1, transform: `translateY(${l.dy || 0}px)`, color: l.c || INK, textDecoration: l.strike ? 'line-through' : undefined}}>
        {l.c ? <span style={{fontWeight: 700}}>{l.t || ' '}</span> : inkLine(l.t || ' ')}
      </div>
    ))}
    {children}
  </div>
);

// ---------------------------------------------------------------- the lamp
/** A small oil lamp, unlit (lit 0) or lit (lit 1). (x, y) is the base centre. */
export const Lamp: React.FC<{x: number; y: number; lit?: number; s?: number; o?: number}> = ({x, y, lit = 0, s = 1, o = 1}) => (
  <div style={{position: 'absolute', left: x - 50 * s, top: y - 150 * s, width: 100 * s, height: 150 * s, opacity: o, color: C.text}}>
    {lit > 0 ? <div style={{position: 'absolute', left: -110 * s, top: -90 * s, width: 320 * s, height: 280 * s, borderRadius: '50%', background: `radial-gradient(closest-side, ${rgba('#ffd27a', 0.38 * lit)}, ${rgba('#ffd27a', 0)})`}} /> : null}
    <svg width={100 * s} height={150 * s} viewBox="0 0 100 150" style={{position: 'absolute', left: 0, top: 0}}>
      {lit > 0 ? <path d="M50 30 C42 44 44 56 50 62 C56 56 58 44 50 30 Z" fill="#ffcf5e" opacity={lit} /> : null}
      <path d="M36 66 C30 50 34 34 42 22 L58 22 C66 34 70 50 64 66 Z" fill={rgba('#dfe9f0', 0.22)} stroke={rgba('#dfe9f0', 0.7)} strokeWidth={2.5} />
      <rect x={44} y={60} width={12} height={10} fill="#8c6239" />
      <path d="M22 70 L78 70 L72 104 C70 112 30 112 28 104 Z" fill={BRASS} stroke="#6d5420" strokeWidth={2.5} />
      <rect x={34} y={112} width={32} height={12} fill="#a07a34" stroke="#6d5420" strokeWidth={2} />
      <rect x={20} y={124} width={60} height={14} rx={4} fill={BRASS} stroke="#6d5420" strokeWidth={2.5} />
      <path d="M78 80 C96 80 96 100 76 100" fill="none" stroke="#a07a34" strokeWidth={5} />
    </svg>
  </div>
);

// ---------------------------------------------------------------- a hand
/** A plain hand, fingers pointing in direction `rot` (deg, 0 = up). (x, y) is the fingertips. */
export const Hand: React.FC<{x: number; y: number; rot?: number; c?: string; s?: number; o?: number}> = ({x, y, rot = 0, c = '#d9b48f', s = 1, o = 1}) => (
  <div style={{position: 'absolute', left: x - 40 * s, top: y, width: 80 * s, height: 200 * s, opacity: o, transformOrigin: `${40 * s}px 0px`, transform: `rotate(${rot}deg)`, color: C.text}}>
    <svg width={80 * s} height={200 * s} viewBox="0 0 80 200">
      <path d="M14 70 L14 26 C14 18 24 18 24 26 L24 60 L26 12 C26 4 37 4 37 12 L37 58 L40 8 C40 0 51 0 51 8 L51 60 L54 18 C54 10 64 10 64 18 L64 82 C64 100 60 112 56 120 L56 200 L22 200 L22 122 C14 112 4 100 2 86 C0 76 10 70 14 78 Z" fill={c} stroke={rgba('#000000', 0.45)} strokeWidth={2.5} strokeLinejoin="round" />
    </svg>
  </div>
);

// ---------------------------------------------------------------- marks
export const Tick: React.FC<{size?: number; c?: string}> = ({size = 48, c = C.green}) => (
  <svg width={size} height={size} viewBox="0 0 52 52" style={{display: 'block'}}><circle cx={26} cy={26} r={22} fill={rgba(c, 0.18)} stroke={c} strokeWidth={4} /><path d="M15 27 L23 35 L38 18" fill="none" stroke={c} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /></svg>
);
export const Cross: React.FC<{size?: number; c?: string}> = ({size = 48, c = C.red}) => (
  <svg width={size} height={size} viewBox="0 0 52 52" style={{display: 'block'}}><circle cx={26} cy={26} r={22} fill={rgba(c, 0.18)} stroke={c} strokeWidth={4} /><path d="M17 17 L35 35 M35 17 L17 35" fill="none" stroke={c} strokeWidth={5} strokeLinecap="round" /></svg>
);
/** A check with a short phrase. */
export const Check: React.FC<{t: string; ok?: boolean; s?: number}> = ({t, ok = true, s = 24}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 10, color: C.text}}>
    {ok ? <Tick size={s * 1.5} /> : <Cross size={s * 1.5} />}
    <div style={{fontFamily: FONT, fontSize: s, fontWeight: 700, color: ok ? C.green : C.red, whiteSpace: 'nowrap'}}>{t}</div>
  </div>
);

// ---------------------------------------------------------------- source listings (The SPARK Ravenscar Profile, Issue 1.9)
const L = (ts: string[], spec: number[] = []): PL[] => ts.map((t, i) => ({t, spec: spec.includes(i)}));

/** §3.1.3.1, Ada.Real_Time (excerpt). */
export const REAL_TIME = L([
  'package Ada.Real_Time',
  '--# own protected in ClockTime : Time;',
  'is',
  '  type Time is private;',
  '  type Time_Span is private;',
  '  ...',
  '  function Clock return Time;',
  '  --# global ClockTime;',
  '  ...',
  '  function Nanoseconds  (NS : Integer) return Time_Span;',
  '  function Microseconds (US : Integer) return Time_Span;',
  '  function Milliseconds (MS : Integer) return Time_Span;',
  '  ...',
  'end Ada.Real_Time;',
], [1, 7]);

/** §3.1.3.2, Ada.Synchronous_Task_Control (excerpt). */
export const SYNC = L([
  'package Ada.Synchronous_Task_Control',
  'is',
  '  type Suspension_Object is limited private;',
  '',
  '  procedure Set_True(S : in out Suspension_Object);',
  '  --# derives S from ;',
  '',
  '  procedure Set_False(S : in out Suspension_Object);',
  '  --# derives S from ;',
  '',
  '  procedure Suspend_Until_True(S : in out Suspension_Object);',
  '  --# derives S from ;',
  '  ...',
], [5, 8, 11]);

/** §3.1.4.1, the configuration file's package System. */
export const SYSTEM_CFG = L([
  'subtype Any_Priority       is Integer      range  0 .. 31;',
  'subtype Priority           is Any_Priority range  0 .. 30;',
  'subtype Interrupt_Priority is Any_Priority range 31 .. 31;',
]);

/** §3.1.3.3, Ada.Interrupts. */
export const INTERRUPTS = L([
  'package Ada.Interrupts is',
  '   type Interrupt_ID is implementation-defined discrete type;',
  'private',
  '  --# hide Ada.Interrupts;',
  'end Ada.Interrupts;',
], [3]);

/** §A.4, the epoch constant. */
export const EPOCH = L([
  'package Epoch',
  'is',
  '   StartTime  : constant Ada.Real_Time.Time := Ada.Real_Time.Clock;',
  '   StartTask1 : constant Ada.Real_Time.Time := StartTime +',
  '                           Ada.Real_Time.Milliseconds (10);',
  '   ...',
]);
