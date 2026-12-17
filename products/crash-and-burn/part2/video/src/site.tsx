// Pass It Up's world: a building site's chain of command. Simple flat drawings, all illustration.
// The series' navigation lights come from ship.tsx (Part 1's file, copied unchanged).
import React from 'react';
import {C, FONT, MONO, rgba, useS, interpolate, CL} from './kit';
import {monoStack} from './palette';

type K = string | number;
export const PAPER = '#efe8d6', INK = '#2b261d', CHALK = '#eef0e6', BOARD = '#24332c';

// ---------------------------------------------------------------- people and the chain of command
/** A plain figure (no hat): head, body, arms held out in front. */
export const Person: React.FC<{x: number; y: number; color: string; s?: number; arms?: number}> = ({x, y, color, s = 1, arms = 0}) => (
  <svg style={{position: 'absolute', left: x - 60 * s, top: y - 170 * s, overflow: 'visible'}} width={120 * s} height={170 * s} viewBox="0 0 120 170">
    <circle cx={60} cy={30} r={24} fill="#d8c3a5" stroke="#000" strokeOpacity={0.25} strokeWidth={2} />
    <path d="M24,170 C24,90 36,66 60,66 C84,66 96,90 96,170 Z" fill={color} stroke="#000" strokeOpacity={0.25} strokeWidth={2} />
    <path d={`M32,96 L${70 + 20 * arms},${116 - 10 * arms}`} stroke={color} strokeWidth={14} strokeLinecap="round" />
    <path d={`M88,96 L${96 + 18 * arms},${120 - 10 * arms}`} stroke={color} strokeWidth={14} strokeLinecap="round" filter="brightness(0.85)" />
  </svg>
);

/** The site office: a cabin with a window and a door. */
export const Office: React.FC<{x: number; y: number; w?: number; h?: number; children?: React.ReactNode}> = ({x, y, w = 260, h = 170, children}) => (
  <div style={{position: 'absolute', left: x, top: y - h, width: w, height: h}}>
    <div style={{position: 'absolute', left: -12, right: -12, top: 0, height: 18, background: '#5d6575', borderRadius: 4}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 18, bottom: 0, background: 'linear-gradient(180deg,#46607a,#3a5068)', border: '3px solid #2a3a4c', borderTop: 'none'}} />
    <div style={{position: 'absolute', left: 26, top: 50, width: w * 0.42, height: 60, background: rgba('#bfe3ff', 0.35), border: '4px solid #e8eef5'}} />
    <div style={{position: 'absolute', right: 30, top: 52, width: 52, height: h - 52, background: '#2a3a4c', border: '3px solid #e8eef5', borderBottom: 'none'}} />
    {children}
  </div>
);

/** A scaffold board: the floor of one level. */
export const Plank: React.FC<{x: number; y: number; w: number}> = ({x, y, w}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: 16, borderRadius: 3, background: 'linear-gradient(180deg,#b8915a,#8d6a3b)', boxShadow: '0 6px 12px rgba(0,0,0,0.4)'}} />
);

/** The three levels: labourer (bottom), foreman, site office (top), joined by a ladder. Floor y of each level. */
export const LEVELS = (y0: number, gap: number) => [y0, y0 - gap, y0 - 2 * gap];
export const Chain: React.FC<{x: number; y: number; gap?: number; w?: number; o?: number; labels?: boolean; office?: React.ReactNode}> = ({x, y, gap = 230, w = 440, o = 1, labels = true, office}) => {
  const [l0, l1, l2] = LEVELS(y, gap);
  const lab = (t: string, yy: number) => labels ? <div style={{position: 'absolute', left: x + w + 30, top: yy - 44, fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.dim, letterSpacing: 1.5, textTransform: 'uppercase'}}>{t}</div> : null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      {/* ladder */}
      <svg style={{position: 'absolute', left: x - 70, top: l2 - 6, overflow: 'visible'}} width={50} height={y - l2 + 12}>
        <line x1={8} y1={0} x2={8} y2={y - l2 + 12} stroke="#8a8f99" strokeWidth={5} />
        <line x1={42} y1={0} x2={42} y2={y - l2 + 12} stroke="#8a8f99" strokeWidth={5} />
        {Array.from({length: Math.floor((y - l2) / 34)}, (_, i) => <line key={i} x1={8} y1={20 + i * 34} x2={42} y2={20 + i * 34} stroke="#8a8f99" strokeWidth={4} />)}
      </svg>
      <Plank x={x} y={l0} w={w} /><Plank x={x} y={l1} w={w} /><Plank x={x} y={l2} w={w} />
      <Person x={x + 110} y={l0} color={C.orange} arms={1} />
      <Person x={x + 110} y={l1} color={C.teal} arms={1} />
      <Office x={x + 40} y={l2} w={w - 80}>{office}</Office>
      {lab('labourer', l0)}{lab('foreman', l1)}{lab('site office', l2)}
    </div>
  );
};

/** A problem slip: a torn-off paper chit with a red stripe. */
export const Slip: React.FC<{x: number; y: number; rot?: number; s?: number; text?: string; o?: number; crumple?: number}> = ({x, y, rot = -6, s = 1, text = 'file not found', o = 1, crumple = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 230 * s, height: 96 * s, opacity: o, transform: `rotate(${rot + crumple * 40}deg) scale(${1 - 0.72 * crumple}, ${1 - 0.6 * crumple})`, transformOrigin: '50% 50%'}}>
    <div style={{position: 'absolute', inset: 0, background: PAPER, borderRadius: `${6 * s}px ${6 * s}px ${14 * s}px ${4 * s}px`, borderTop: `${10 * s}px solid ${C.red}`, boxShadow: '0 10px 22px rgba(0,0,0,0.45)', filter: crumple > 0 ? `contrast(${1 + crumple}) brightness(${1 - 0.25 * crumple})` : undefined}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 26 * s, textAlign: 'center', fontFamily: monoStack(MONO), fontSize: 26 * s, fontWeight: 700, color: INK, opacity: 1 - crumple}}>{text}</div>
    {crumple > 0 ? <svg style={{position: 'absolute', inset: 0}} width={230 * s} height={96 * s}>{[0, 1, 2, 3].map(i => <path key={i} d={`M${20 + i * 50},${10} L${50 + i * 45},${90} `} stroke={INK} strokeOpacity={0.35 * crumple} strokeWidth={3} />)}</svg> : null}
  </div>
);

// ---------------------------------------------------------------- the gin wheel
/** A gin wheel: a bracket at the top, a wheel turned by `turn` (radians), and a rope down to `ropeTo` (y). */
export const GinWheel: React.FC<{cx: number; y: number; turn: number; ropeTo: number; r?: number}> = ({cx, y, turn, ropeTo, r = 46}) => (
  <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
    <rect x={cx - 220} y={y - 70} width={440} height={22} rx={4} fill="#6d7381" />
    <path d={`M${cx - 20},${y - 48} L${cx - 10},${y} M${cx + 20},${y - 48} L${cx + 10},${y}`} stroke="#6d7381" strokeWidth={10} />
    <g transform={`translate(${cx},${y}) rotate(${(turn * 180) / Math.PI})`}>
      <circle r={r} fill="none" stroke="#c9ccd3" strokeWidth={9} />
      {[0, 1, 2, 3, 4, 5].map(i => <line key={i} x1={0} y1={0} x2={Math.cos((i * Math.PI) / 3) * r} y2={Math.sin((i * Math.PI) / 3) * r} stroke="#c9ccd3" strokeWidth={5} />)}
      <circle r={9} fill="#c9ccd3" />
    </g>
    <line x1={cx + r} y1={y} x2={cx + r} y2={ropeTo} stroke="#d8c08f" strokeWidth={5} />
  </svg>
);

/** A builder's bucket, open at the top; children are drawn on its front face. Handle at (cx, top - 60). */
export const Bucket: React.FC<{cx: number; top: number; w?: number; h?: number; children?: React.ReactNode}> = ({cx, top, w = 760, h = 190, children}) => (
  <div style={{position: 'absolute', left: cx - w / 2, top, width: w, height: h}}>
    <svg style={{position: 'absolute', left: 0, top: -70, overflow: 'visible'}} width={w} height={h + 70}>
      <path d={`M${40},${74} Q${w / 2},${-30} ${w - 40},${74}`} fill="none" stroke="#9aa1ad" strokeWidth={7} />
      <path d={`M0,70 L${w},70 L${w - 46},${h + 70} L46,${h + 70} Z`} fill="#2f3542" stroke="#596172" strokeWidth={5} />
      <rect x={-6} y={62} width={w + 12} height={16} rx={6} fill="#596172" />
    </svg>
    <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{children}</div>
  </div>
);

// ---------------------------------------------------------------- the planning board
/** A chalk planning board. Children are positioned inside it. */
export const PlanBoard: React.FC<{x: number; y: number; w: number; h: number; title?: string; children?: React.ReactNode}> = ({x, y, w, h, title, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 10, background: `radial-gradient(ellipse at 30% 20%, #2e4038, ${BOARD})`, border: '12px solid #7a5a35', boxShadow: '0 18px 40px rgba(0,0,0,0.5)'}} />
    {title ? <div style={{position: 'absolute', left: 36, top: 26, fontFamily: FONT, fontSize: 26, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: rgba(CHALK, 0.55)}}>{title}</div> : null}
    {children}
  </div>
);
/** Chalk text written on from left to right on a cue. */
export const ChalkText: React.FC<{x: number; y: number; at: K; d?: number; s?: number; c?: string; dur?: number; mono?: boolean; children: React.ReactNode}> = ({x, y, at, d = 0, s = 40, c = CHALK, dur = 16, mono, children}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = S.lin(at, dur, d);
  return <div style={{position: 'absolute', left: x, top: y, fontFamily: mono ? monoStack(MONO) : FONT, fontSize: s, fontWeight: 600, fontStyle: mono ? undefined : 'italic', color: c, whiteSpace: 'nowrap', clipPath: `inset(-20% ${100 - p * 100}% -20% -2%)`, textShadow: `0 0 2px ${rgba(c, 0.5)}`}}>{children}</div>;
};

// ---------------------------------------------------------------- small site things
/** A site skip (open-topped steel container). */
export const Skip: React.FC<{x: number; y: number; w?: number; h?: number}> = ({x, y, w = 300, h = 150}) => (
  <svg style={{position: 'absolute', left: x, top: y, overflow: 'visible'}} width={w} height={h}>
    <path d={`M0,0 L${w},0 L${w - 50},${h} L50,${h} Z`} fill="#d9a23a" stroke="#8f6a22" strokeWidth={5} />
    <path d={`M18,22 L${w - 18},22`} stroke="#8f6a22" strokeWidth={4} />
    {[0.3, 0.5, 0.7].map(t => <line key={t} x1={w * t} y1={30} x2={w * t + (t - 0.5) * 30} y2={h - 10} stroke="#b9862c" strokeWidth={5} />)}
    <rect x={-8} y={-10} width={w + 16} height={14} rx={4} fill="#8f6a22" />
  </svg>
);

/** A pin flag pushed into the ground: thin wire and a small flag. `p` 0..1 pushes it in. */
export const PinFlag: React.FC<{x: number; y: number; p: number; color?: string}> = ({x, y, p, color = C.orange}) => (
  <svg style={{position: 'absolute', left: x - 4, top: y - 80, overflow: 'visible', opacity: Math.min(1, p * 2)}} width={60} height={90}>
    <g transform={`translate(0, ${(1 - p) * -40})`}>
      <line x1={4} y1={0} x2={4} y2={84} stroke="#c9ccd3" strokeWidth={3} />
      <path d="M5,2 L50,14 L5,28 Z" fill={color} />
    </g>
  </svg>
);

/** An adjustable steel prop (shoring): base plate, outer tube, inner tube, head plate. `h` is its height. */
export const Prop: React.FC<{x: number; bottom: number; h: number; o?: number}> = ({x, bottom, h, o = 1}) => (
  <svg style={{position: 'absolute', left: x - 30, top: bottom - h, overflow: 'visible', opacity: o}} width={60} height={h}>
    <rect x={0} y={0} width={60} height={10} rx={2} fill="#c9ccd3" />
    <rect x={22} y={10} width={16} height={h * 0.5} fill="#e08a5b" />
    <rect x={18} y={10 + h * 0.5 - 18} width={24} height={14} rx={3} fill="#9aa1ad" />
    <rect x={17} y={10 + h * 0.5} width={26} height={h * 0.5 - 20} fill="#d07a4b" />
    <rect x={0} y={h - 10} width={60} height={10} rx={2} fill="#c9ccd3" />
  </svg>
);

/** A ruled paper page (diary or incident book). */
export const Page: React.FC<{x: number; y: number; w: number; h: number; head?: React.ReactNode; rule?: number; rot?: number; o?: number; children?: React.ReactNode}> = ({x, y, w, h, head, rule = 52, rot = 0, o = 1, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, transform: `rotate(${rot}deg)`, opacity: o}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 8, background: PAPER, boxShadow: '0 16px 36px rgba(0,0,0,0.5)',
      backgroundImage: `repeating-linear-gradient(180deg, transparent 0, transparent ${rule - 2}px, ${rgba('#6a8bb0', 0.45)} ${rule - 2}px, ${rgba('#6a8bb0', 0.45)} ${rule}px)`, backgroundPosition: `0 ${rule + 30}px`}} />
    <div style={{position: 'absolute', left: 56, top: 0, bottom: 0, width: 2, background: rgba(C.red, 0.5)}} />
    {head ? <div style={{position: 'absolute', left: 70, top: 22, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: '#6a5f4d', letterSpacing: 1.5, textTransform: 'uppercase'}}>{head}</div> : null}
    {children}
  </div>
);
/** Handwriting on a page line. */
export const Hand: React.FC<{x: number; y: number; at: K; d?: number; s?: number; c?: string; dur?: number; mono?: boolean; children: React.ReactNode}> = ({x, y, at, d = 0, s = 30, c = INK, dur = 18, mono, children}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = S.lin(at, dur, d);
  return <div style={{position: 'absolute', left: x, top: y, fontFamily: mono ? monoStack(MONO) : FONT, fontStyle: mono ? undefined : 'italic', fontSize: s, fontWeight: 600, color: c, whiteSpace: 'nowrap', clipPath: `inset(-30% ${100 - p * 100}% -30% -2%)`}}>{children}</div>;
};

/** A rubber stamp mark. */
export const Stamp: React.FC<{x: number; y: number; at: K; d?: number; c?: string; rot?: number; children: React.ReactNode}> = ({x, y, at, d = 0, c = '#6f7680', rot = -8, children}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = S.sp(at, d, {damping: 12, stiffness: 220});
  return <div style={{position: 'absolute', left: x, top: y, transform: `rotate(${rot}deg) scale(${1.6 - 0.6 * p})`, opacity: Math.min(1, p * 1.5), fontFamily: FONT, fontSize: 24, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: c, border: `3px solid ${c}`, borderRadius: 6, padding: '2px 10px', whiteSpace: 'nowrap'}}>{children}</div>;
};

/** A walkie-talkie. */
export const Walkie: React.FC<{x: number; y: number; s?: number; glow?: number}> = ({x, y, s = 1, glow = 0}) => (
  <svg style={{position: 'absolute', left: x, top: y, overflow: 'visible'}} width={120 * s} height={260 * s} viewBox="0 0 120 260">
    <rect x={78} y={0} width={12} height={80} rx={5} fill="#3a3f4a" />
    <rect x={10} y={70} width={100} height={190} rx={18} fill="#2c313b" stroke="#4c5363" strokeWidth={4} />
    <rect x={24} y={90} width={72} height={40} rx={6} fill={rgba(C.green, 0.2 + 0.6 * glow)} stroke="#4c5363" strokeWidth={3} />
    {[0, 1, 2, 3].map(i => <line key={i} x1={28} y1={160 + i * 18} x2={92} y2={160 + i * 18} stroke="#4c5363" strokeWidth={6} strokeLinecap="round" />)}
  </svg>
);
