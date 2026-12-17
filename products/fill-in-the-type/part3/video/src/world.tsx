// Long Enough to Borrow's world: a radio station. Drawings only; every one is an illustration.
// Colour rules: 'a is orange (C.orange), 'b is slate (C.slate). Wood, brass and cream are the station's own.
import React from 'react';
import {C, FONT, MONO, rgba, useS} from './kit';
import {monoStack} from './palette';

export const W = {
  wood: '#6b4429', woodD: '#3f2717', woodL: '#8d5f3a', brass: '#cfa45a', brassD: '#8a6a34', cream: '#efe6d0', creamD: '#d5c8a8',
  ink: '#2b241a', black: '#15161a', metal: '#8c93a0', metalD: '#4a505c', metalL: '#c3c8d1', wall: '#2c3440', wallD: '#20262f', floor: '#3a2f28', skin: '#c99a73', hair: '#33241c',
};
export const mono = monoStack(MONO);

/** Linear-gradient defs shared by the SVG drawings. */
export const Defs: React.FC<{id: string}> = ({id}) => (
  <defs>
    <linearGradient id={`${id}-wood`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={W.woodL} /><stop offset="0.25" stopColor={W.wood} /><stop offset="1" stopColor={W.woodD} /></linearGradient>
    <linearGradient id={`${id}-brass`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f0d089" /><stop offset="0.5" stopColor={W.brass} /><stop offset="1" stopColor={W.brassD} /></linearGradient>
    <linearGradient id={`${id}-metal`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={W.metalL} /><stop offset="0.4" stopColor={W.metal} /><stop offset="1" stopColor={W.metalD} /></linearGradient>
    <linearGradient id={`${id}-cream`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f8f1df" /><stop offset="1" stopColor={W.creamD} /></linearGradient>
    <linearGradient id={`${id}-dark`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a3f4a" /><stop offset="1" stopColor="#15171c" /></linearGradient>
  </defs>
);

/** A studio microphone on a boom: capsule centre at (x, y), facing left when flip. */
export const Mic: React.FC<{x: number; y: number; s?: number; rot?: number; id: string}> = ({x, y, s = 1, rot = 0, id}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-17} y={-30} width={34} height={58} rx={17} fill={`url(#${id}-metal)`} stroke="#1c1f26" strokeWidth={2.5} />
    {[-16, -8, 0, 8].map(k => <line key={k} x1={-13} x2={13} y1={k} y2={k} stroke="#23262e" strokeWidth={2} opacity={0.65} />)}
    <rect x={-18} y={14} width={36} height={8} fill={W.brass} />
    <rect x={-9} y={28} width={18} height={16} rx={4} fill="#2a2e37" />
  </g>
);

/** A guest seated in a studio chair at a desk with a microphone, facing right. Local box about 460 x 420, feet at y 410. */
export const Guest: React.FC<{id: string; present?: number; chair?: boolean; nod?: number}> = ({id, present = 1, chair = true, nod = 0}) => (
  <g>
    {chair ? <g>
      <path d="M78,150 Q66,150 68,168 L88,300 L108,300 L98,160 Q96,150 78,150 Z" fill="#3b4250" stroke="#1b1e25" strokeWidth={3} />
      <rect x={84} y={294} width={150} height={24} rx={11} fill="#4a5262" stroke="#1b1e25" strokeWidth={3} />
      <rect x={150} y={318} width={14} height={62} fill={W.metal} />
      <path d="M100,400 L157,374 L214,400" fill="none" stroke={W.metal} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
      {[100, 157, 214].map(x => <circle key={x} cx={x} cy={404} r={8} fill="#15171c" />)}
    </g> : null}
    <g opacity={present}>
      <path d="M150,288 L258,292 L262,392" fill="none" stroke="#2f4564" strokeWidth={42} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M248,396 q0,-12 14,-12 h14 q26,4 28,20 h-56 z" fill="#1b1e25" />
      <path d="M112,296 C104,220 116,160 158,152 C196,152 206,190 200,232 L196,302 Z" fill="#3f9e92" />
      <path d="M112,296 C104,220 116,160 158,152 C140,176 138,240 146,300 Z" fill="#2f7a71" />
      <path d="M168,186 L206,246 L276,240" fill="none" stroke="#4db3a6" strokeWidth={28} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={290} cy={238} r={14} fill={W.skin} />
      <rect x={148} y={128} width={30} height={34} rx={10} fill="#b5875f" />
      <g transform={`rotate(${nod * 5} 162 140)`}><ellipse cx={170} cy={98} rx={38} ry={43} fill={W.skin} />
      <path d="M205,96 q11,9 2,15 q-5,2 -8,0 z" fill={W.skin} />
      <path d="M133,110 C122,64 146,44 176,48 C200,50 208,68 206,80 C186,76 170,80 166,94 C162,110 152,118 140,124 Z" fill={W.hair} />
      <circle cx={192} cy={96} r={3.4} fill="#221a14" />
      <path d="M188,120 q8,4 13,-1" fill="none" stroke="#7c4a34" strokeWidth={3} strokeLinecap="round" />
      <path d="M153,98 C145,60 152,47 173,48" fill="none" stroke="#1b1e25" strokeWidth={10} strokeLinecap="round" />
      <rect x={142} y={84} width={26} height={42} rx={12} fill="#23272f" stroke={W.metalL} strokeWidth={2.5} /></g>
    </g>
  </g>
);

/** The studio desk with a boom microphone, in the guest's local box. */
export const Desk: React.FC<{id: string}> = ({id}) => (
  <g>
    <path d={`M414,250 L392,120 L282,92`} fill="none" stroke={W.metal} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round" />
    <circle cx={392} cy={120} r={9} fill={W.metalL} />
    <Mic id={id} x={250} y={110} s={0.95} rot={244} />
    <rect x={250} y={252} width={224} height={20} rx={5} fill={`url(#${id}-wood)`} stroke="#22150c" strokeWidth={2.5} />
    <rect x={424} y={272} width={30} height={136} fill={W.woodD} />
    <rect x={318} y={240} width={62} height={12} rx={2} fill={W.cream} />
  </g>
);

/** The station corridor: the office door (with a note on it) on the left, the open door of Studio 2 on the right. */
export const Corridor: React.FC<{note: number; light: number; guest: number; id?: string; noteGlow?: number; nod?: number}> = ({note, light, guest, id = 'cor', noteGlow = 0, nod = 0}) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
    <Defs id={id} />
    <defs>
      <linearGradient id={`${id}-wall`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#262d38" /><stop offset="1" stopColor="#38424f" /></linearGradient>
      <radialGradient id={`${id}-room`} cx="0.5" cy="0.3" r="0.8"><stop offset="0" stopColor="#ffe3a8" /><stop offset="0.55" stopColor="#c48a4c" /><stop offset="1" stopColor="#6b4526" /></radialGradient>
      <radialGradient id={`${id}-halo`}><stop offset="0" stopColor={C.red} stopOpacity="0.35" /><stop offset="1" stopColor={C.red} stopOpacity="0" /></radialGradient>
      <clipPath id={`${id}-door`}><rect x={1040} y={230} width={560} height={640} /></clipPath>
    </defs>
    <rect x={-80} y={-60} width={2080} height={940} fill={`url(#${id}-wall)`} />
    <rect x={-80} y={640} width={2080} height={240} fill="#222932" />
    <rect x={-80} y={632} width={2080} height={12} fill={W.brassD} opacity={0.7} />
    <rect x={-80} y={870} width={2080} height={280} fill="#2a221d" />
    <path d="M-80,870 H2000" stroke="#12100e" strokeWidth={8} />
    {/* light spilling from the studio onto the floor */}
    <path d="M1040,874 L1600,874 L1820,1140 L760,1140 Z" fill="#ffcf85" opacity={0.2 * light} />
    {/* office door */}
    <rect x={270} y={196} width={428} height={678} fill="#171b22" />
    <rect x={290} y={216} width={388} height={658} fill={`url(#${id}-wood)`} />
    <rect x={326} y={256} width={316} height={300} rx={4} fill="#9fb3bd" opacity={0.32} stroke="#2b1a0f" strokeWidth={7} />
    <path d="M336,540 L470,266 L540,266 L400,546 Z" fill="#ffffff" opacity={0.07} />
    <rect x={326} y={600} width={316} height={230} rx={4} fill="none" stroke="#2b1a0f" strokeWidth={6} opacity={0.7} />
    <circle cx={646} cy={580} r={15} fill={`url(#${id}-brass)`} stroke="#3d2c12" strokeWidth={2} />
    <text x={484} y={176} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={30} letterSpacing={6} fill={W.creamD}>OFFICE</text>
    {/* Studio 2 doorway */}
    <rect x={1016} y={206} width={608} height={668} fill="#14171d" />
    <g clipPath={`url(#${id}-door)`}>
      <rect x={1040} y={230} width={560} height={640} fill="#161a21" />
      <rect x={1040} y={230} width={560} height={640} fill={`url(#${id}-room)`} opacity={light} />
      {Array.from({length: 4}, (_, r) => Array.from({length: 7}, (_, c) => <path key={`${r}${c}`} d={`M${1046 + c * 80},${246 + r * 78} h68 l-34,34 z M${1046 + c * 80},${314 + r * 78} h68 l-34,-34 z`} fill="#000" opacity={0.10 + 0.05 * ((r + c) % 2)} />))}
      <rect x={1040} y={770} width={560} height={100} fill="#000" opacity={0.28} />
      <g transform="translate(1058,400) scale(1.14)">
        <Guest id={id} present={guest} nod={nod} /><Desk id={id} />
      </g>
      <rect x={1040} y={230} width={560} height={640} fill="#0b0e14" opacity={0.74 * (1 - light)} />
    </g>
    {/* the open door leaf, seen edge-on */}
    <path d="M1600,230 L1690,196 L1690,908 L1600,870 Z" fill={W.wood} stroke="#22150c" strokeWidth={4} />
    <path d="M1618,262 L1672,244 L1672,520 L1618,520 Z" fill="#9fb3bd" opacity={0.25} />
    <circle cx={1668} cy={580} r={10} fill={W.brass} />
    {/* studio light over the door */}
    <rect x={1230} y={120} width={180} height={62} rx={10} fill="#15171c" stroke={W.metalD} strokeWidth={4} />
    <rect x={1242} y={130} width={156} height={42} rx={6} fill={light > 0.5 ? C.red : '#3b2226'} opacity={0.35 + 0.65 * light} />
    <text x={1320} y={160} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={26} letterSpacing={3} fill="#fff" opacity={0.4 + 0.6 * light}>STUDIO 2</text>
    {light > 0 ? <ellipse cx={1320} cy={150} rx={300} ry={150} fill={`url(#${id}-halo)`} opacity={light} /> : null}
    {/* the note */}
    {note > 0 ? (
      <g opacity={note} transform="rotate(-3 484 420)">
        <rect x={362} y={316} width={252} height={196} fill="#000" opacity={0.3} transform="translate(6,9)" />
        <rect x={362} y={316} width={252} height={196} fill="#f7ecc4" />
        <rect x={444} y={302} width={88} height={30} fill="#fff" opacity={0.55} />
        <text x={488} y={376} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={31} fill={W.ink}>guest is in</text>
        <text x={488} y={418} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={36} fill={W.ink}>Studio 2</text>
        <path d="M420,466 H540" stroke={C.red} strokeWidth={10} strokeLinecap="round" /><path d="M532,446 L568,466 L532,486 Z" fill={C.red} />
        {noteGlow > 0 ? <rect x={356} y={310} width={264} height={208} fill="none" stroke={C.gold} strokeWidth={5} opacity={noteGlow} /> : null}
      </g>
    ) : null}
  </svg>
);

/** An on-air sign. on = 0 (dark) to 1 (lit). Centre x, top y. */
export const OnAir: React.FC<{cx: number; y: number; s?: number; on: number}> = ({cx, y, s = 1, on}) => (
  <div style={{position: 'absolute', left: cx - 330 * s, top: y, width: 660 * s, height: 250 * s}}>
    {on > 0 ? <div style={{position: 'absolute', left: -560 * s, top: -330 * s, width: 1780 * s, height: 1300 * s, background: `radial-gradient(closest-side, ${rgba('#ff4a3d', 0.34 * on)}, ${rgba('#ff4a3d', 0.1 * on)} 55%, transparent)`}} /> : null}
    <svg viewBox="0 0 660 250" width={660 * s} height={250 * s} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
      <Defs id="onair" />
      {[190, 470].map(x => <g key={x}><rect x={x - 6} y={-70} width={12} height={84} fill={W.metalD} /><rect x={x - 22} y={-2} width={44} height={16} rx={4} fill={W.metal} /></g>)}
      <rect x={4} y={12} width={652} height={226} rx={34} fill="url(#onair-dark)" stroke={W.metalD} strokeWidth={6} />
      <rect x={34} y={40} width={592} height={170} rx={18} fill={on > 0 ? '#7a1a18' : '#2a1a1c'} />
      <rect x={34} y={40} width={592} height={170} rx={18} fill="#ff3b30" opacity={on} />
      <rect x={34} y={40} width={592} height={58} rx={18} fill="#fff" opacity={0.06 + 0.16 * on} />
      <text x={330} y={166} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={124} letterSpacing={14} fill={on > 0.02 ? '#fff6ea' : '#5b3c3d'} opacity={0.55 + 0.45 * on}>ON AIR</text>
      {[26, 634].map(x => [34, 216].map(yy => <circle key={`${x}${yy}`} cx={x} cy={yy} r={6} fill={W.metal} />))}
    </svg>
  </div>
);

/** A portable radio with a five-bar reception meter (level 0..1). Local size 300 x 250. */
export const Portable: React.FC<{x: number; y: number; level: number; s?: number; label?: string; color?: string}> = ({x, y, level, s = 1, label, color = C.orange}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 300 * s, height: 250 * s}}>
    <svg viewBox="0 0 300 250" width={300 * s} height={250 * s} style={{overflow: 'visible'}}>
      <Defs id="port" />
      <line x1={252} y1={50} x2={286} y2={0} stroke={W.metalL} strokeWidth={6} strokeLinecap="round" /><circle cx={286} cy={-2} r={8} fill={W.metalL} />
      <path d="M50,50 Q50,12 88,12 H190 Q228,12 228,50" fill="none" stroke="#5d5546" strokeWidth={15} /><path d="M54,50 Q54,16 90,16 H188 Q224,16 224,50" fill="none" stroke="#8d8268" strokeWidth={4} />
      <rect x={4} y={44} width={292} height={196} rx={22} fill="url(#port-cream)" stroke="#8f8260" strokeWidth={4} />
      <rect x={20} y={60} width={116} height={164} rx={12} fill="#37332b" />
      {Array.from({length: 7}, (_, r) => Array.from({length: 5}, (_, c) => <circle key={`${r}${c}`} cx={36 + c * 21} cy={78 + r * 21} r={6} fill="#171510" />))}
      <rect x={152} y={60} width={128} height={94} rx={10} fill="#14161b" stroke={W.brassD} strokeWidth={4} />
      {[0, 1, 2, 3, 4].map(i => { const on = Math.max(0, Math.min(1, level * 5 - i)); const h = 18 + i * 13; return <g key={i}><rect x={164 + i * 22} y={144 - h} width={15} height={h} rx={3} fill="#2b2f38" /><rect x={164 + i * 22} y={144 - h * on} width={15} height={h * on} rx={3} fill={color} /></g>; })}
      {[180, 250].map((cx, i) => <g key={i}><circle cx={cx} cy={192} r={24} fill="#2c3038" stroke={W.brass} strokeWidth={4} /><line x1={cx} y1={192} x2={cx + 15 * Math.cos(-2.2 + i + level)} y2={192 + 15 * Math.sin(-2.2 + i + level)} stroke={W.cream} strokeWidth={4} strokeLinecap="round" /></g>)}
    </svg>
    {label ? <div style={{position: 'absolute', left: 0, right: 0, top: 252 * s, textAlign: 'center', fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim}}>{label}</div> : null}
  </div>
);

/** A printed programme strip beside code: one vertical band with a lifetime's name at its head. */
export const Strip: React.FC<{x: number; y0: number; y1: number; w?: number; color: string; label: string; o?: number; hatch?: [number, number]; hatchO?: number; labelAt?: number; children?: React.ReactNode}> = ({x, y0, y1, w = 92, color, label, o = 1, hatch, hatchO = 1, labelAt, children}) => {
  const h = Math.max(0, y1 - y0);
  if (h < 2 || o <= 0) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y0, width: w, height: h, opacity: o}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 8, background: `linear-gradient(90deg, ${rgba(color, 0.95)}, ${rgba(color, 0.78)})`, boxShadow: '0 8px 20px rgba(0,0,0,0.4)'}} />
      <div style={{position: 'absolute', left: 8, top: 8, bottom: 8, width: 3, background: rgba('#ffffff', 0.35)}} />
      {Array.from({length: Math.floor((h - 12) / 26)}, (_, i) => <div key={i} style={{position: 'absolute', right: 6, top: 12 + i * 26, width: 9, height: 13, borderRadius: 3, background: rgba('#14161b', 0.6)}} />)}
      {hatch ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: hatch[0] - y0, height: hatch[1] - hatch[0], opacity: hatchO, borderRadius: '0 0 8px 8px', border: `3px solid ${C.red}`, boxSizing: 'border-box',
          background: `repeating-linear-gradient(45deg, ${C.red} 0 8px, #2a1518 8px 18px)`}} />
      ) : null}
      {h > 46 ? <div style={{position: 'absolute', left: 14, right: 16, top: (labelAt ?? 0) + h / 2 - 24 - (labelAt ? h / 2 - 24 : 0), textAlign: 'center', fontFamily: mono, fontSize: 36, fontWeight: 700, color: '#16181d', lineHeight: '48px'}}>{label}</div> : null}
      {children}
    </div>
  );
};

/** Is the frame's cue on, as a 0..1 ease that is safe before the cue. */
export const useE = () => { const S = useS(); return (k: string, dur = 18, d = 0) => S.on(k, d) ? S.ease(k, dur, d) : 0; };

// ---------------------------------------------------------------- phone-in
/** A desk telephone, off-hook or on hold. Local size 150 x 110. lit = the hold lamp. */
export const Phone: React.FC<{x: number; y: number; s?: number; lit: number; color: string; id: string}> = ({x, y, s = 1, lit, color, id}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <Defs id={id} />
    <path d="M22,104 L34,52 Q38,40 52,40 H98 Q112,40 116,52 L128,104 Q129,112 120,112 H30 Q21,112 22,104 Z" fill="#3a3f4a" stroke="#14161b" strokeWidth={3} />
    <path d="M6,34 Q8,10 34,10 H116 Q142,10 144,34 L144,42 Q144,50 134,50 H118 Q110,50 110,42 Q110,32 100,32 H50 Q40,32 40,42 Q40,50 32,50 H16 Q6,50 6,42 Z" fill="#565d6b" stroke="#14161b" strokeWidth={3} />
    <path d="M22,18 Q30,14 44,14 H106" fill="none" stroke="#fff" strokeOpacity={0.25} strokeWidth={4} strokeLinecap="round" />
    {[0, 1, 2].map(r => [0, 1, 2].map(c => <rect key={`${r}${c}`} x={50 + c * 13} y={56 + r * 13} width={9} height={9} rx={2} fill={W.cream} opacity={0.85} />))}
    <circle cx={106} cy={66} r={9} fill="#16181d" /><circle cx={106} cy={66} r={7} fill={color} opacity={0.18 + 0.82 * lit} />
    {lit > 0 ? <circle cx={106} cy={66} r={17} fill={color} opacity={0.25 * lit} /> : null}
  </g>
);

// ---------------------------------------------------------------- records
/** A vinyl record, centre (cx, cy). */
export const Record: React.FC<{cx: number; cy: number; r?: number; turn?: number; color?: string; id?: string}> = ({cx, cy, r = 250, turn = 0, color = C.orange}) => (
  <g transform={`translate(${cx},${cy}) rotate(${turn})`}>
    <circle r={r} fill="#0e0f12" stroke="#2b2e36" strokeWidth={3} />
    {Array.from({length: 13}, (_, i) => <circle key={i} r={r * (0.42 + i * 0.043)} fill="none" stroke="#2a2d35" strokeWidth={1.6} />)}
    <path d={`M0,0 L${r * 0.96 * Math.cos(-0.9)},${r * 0.96 * Math.sin(-0.9)} A${r * 0.96},${r * 0.96} 0 0 1 ${r * 0.96 * Math.cos(-0.5)},${r * 0.96 * Math.sin(-0.5)} Z`} fill="#fff" opacity={0.08} />
    <path d={`M0,0 L${-r * 0.96 * Math.cos(-0.9)},${-r * 0.96 * Math.sin(-0.9)} A${r * 0.96},${r * 0.96} 0 0 1 ${-r * 0.96 * Math.cos(-0.5)},${-r * 0.96 * Math.sin(-0.5)} Z`} fill="#fff" opacity={0.08} />
    <circle r={r * 0.36} fill={color} /><circle r={r * 0.3} fill="none" stroke="#16181d" strokeOpacity={0.4} strokeWidth={2} /><circle r={r * 0.035} fill="#16181d" />
    <rect x={-r * 0.2} y={-r * 0.23} width={r * 0.4} height={r * 0.05} fill="#16181d" opacity={0.6} /><rect x={-r * 0.14} y={r * 0.16} width={r * 0.28} height={r * 0.04} fill="#16181d" opacity={0.45} />
  </g>
);
/** A record sleeve: square card stock with a band of print at the top. Children sit on it. */
export const Sleeve: React.FC<{x: number; y: number; w: number; h: number; title?: string; children?: React.ReactNode}> = ({x, y, w, h, title, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h}}>
    <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(135deg,#f7efdc,#dccfae)', borderRadius: 5, boxShadow: '0 26px 54px rgba(0,0,0,0.55)'}} />
    <div style={{position: 'absolute', right: 0, top: 0, bottom: 0, width: 14, background: 'linear-gradient(90deg,transparent,rgba(60,44,20,0.35))'}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 74, background: '#2f4a52', borderRadius: '5px 5px 0 0'}}>
      {[0, 1, 2].map(i => <div key={i} style={{position: 'absolute', left: 0, right: 0, bottom: -14 - i * 11, height: 6, background: ['#c9772e', '#d9a648', '#2f4a52'][i]}} />)}
      {title ? <div style={{position: 'absolute', left: 30, top: 15, fontFamily: FONT, fontSize: 32, fontWeight: 800, letterSpacing: 2, color: W.cream}}>{title}</div> : null}
    </div>
    {children}
  </div>
);
/** 'a written in by hand. p = how much is written (0..1). */
export const Hand: React.FC<{s: number; p: number; t?: string; style?: React.CSSProperties}> = ({s, p, t = "'a", style}) => p <= 0 ? null : (
  <span style={{display: 'inline-block', fontFamily: mono, fontStyle: 'italic', fontSize: s, fontWeight: 700, color: '#d2601f', transform: 'rotate(-7deg)', clipPath: `inset(-20% ${(1 - p) * 110 - 10}% -20% -10%)`, lineHeight: 1, ...style}}>{t}</span>
);

// ---------------------------------------------------------------- mixing console
/** A run of fader channels, for a control room's foreground. Drawn in a (w x h) box. */
export const Console: React.FC<{x: number; y: number; w: number; h: number; id?: string}> = ({x, y, w, h, id = 'con'}) => {
  const n = Math.floor((w - 60) / 46);
  return (
    <svg style={{position: 'absolute', left: x, top: y, overflow: 'visible'}} width={w} height={h}>
      <Defs id={id} />
      <path d={`M40,0 H${w - 40} L${w},${h} H0 Z`} fill="#2a2e37" stroke="#14161b" strokeWidth={4} />
      <path d={`M40,0 H${w - 40} L${w - 36},10 H36 Z`} fill={`url(#${id}-wood)`} />
      {Array.from({length: n}, (_, i) => { const cx = 52 + i * ((w - 104) / (n - 1)); const k = (i * 37) % 60; return <g key={i}>
        <circle cx={cx} cy={30} r={9} fill={['#c9772e', '#5f8f98', '#9aa3b5'][i % 3]} stroke="#14161b" strokeWidth={2} />
        <rect x={cx - 3} y={50} width={6} height={h - 66} rx={3} fill="#111318" /><rect x={cx - 12} y={56 + (k / 60) * (h - 96)} width={24} height={15} rx={3} fill={`url(#${id}-metal)`} /></g>; })}
    </svg>
  );
};

// ---------------------------------------------------------------- screens, desk, headphones, loudspeaker
/** A studio monitor (a screen in a metal case). Children fill the screen. */
export const Monitor: React.FC<{x: number; y: number; w: number; h: number; border?: string; children?: React.ReactNode}> = ({x, y, w, h, border = W.metalD, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h}}>
    <div style={{position: 'absolute', inset: -16, bottom: -38, borderRadius: 18, background: 'linear-gradient(180deg,#4a505c,#262a33)', boxShadow: '0 18px 36px rgba(0,0,0,0.5)'}} />
    <div style={{position: 'absolute', inset: -5, border: `5px solid ${border}`, borderRadius: 8}} />
    {[0, 1, 2].map(i => <div key={i} style={{position: 'absolute', right: 10 + i * 26, bottom: -29, width: 15, height: 15, borderRadius: 8, background: i === 0 ? C.red : W.metal}} />)}
    {children}
  </div>
);
/** Headphones lying on the desk, seen from above. Local 300 x 190. */
export const Headphones: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={150} cy={172} rx={140} ry={18} fill="#000" opacity={0.35} />
    <path d="M48,120 C36,-18 264,-18 252,120" fill="none" stroke="#1b1e25" strokeWidth={26} strokeLinecap="round" />
    <path d="M48,120 C36,-18 264,-18 252,120" fill="none" stroke="#596172" strokeWidth={12} strokeLinecap="round" />
    {[[20, -8], [222, 8]].map(([bx, r], i) => <g key={i} transform={`rotate(${r} ${bx + 28} 130)`}><rect x={bx} y={86} width={58} height={88} rx={24} fill="#23272f" stroke={W.metalL} strokeWidth={4} /><rect x={bx + (i ? -10 : 44)} y={96} width={24} height={68} rx={11} fill="#0f1115" /></g>)}
  </g>
);
/** A loudspeaker cabinet. Local 230 x 300. beat pushes the cone. */
export const Speaker: React.FC<{x: number; y: number; s?: number; beat?: number; id?: string}> = ({x, y, s = 1, beat = 0, id = 'spk'}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <Defs id={id} />
    <rect width={230} height={300} rx={14} fill={`url(#${id}-wood)`} stroke="#22150c" strokeWidth={4} />
    <rect x={14} y={14} width={202} height={272} rx={8} fill="#1a1c22" />
    <circle cx={115} cy={78} r={38} fill="#2c3038" stroke={W.metalD} strokeWidth={5} /><circle cx={115} cy={78} r={14 + beat * 2} fill={W.metalL} />
    <circle cx={115} cy={196} r={76} fill="#2c3038" stroke={W.metal} strokeWidth={6} /><circle cx={115} cy={196} r={58 + beat * 3} fill="#1f232b" stroke="#3a3f4a" strokeWidth={5} /><circle cx={115} cy={196} r={24 + beat * 3} fill="#4a505c" />
  </g>
);

// ---------------------------------------------------------------- outside broadcast
/** A standing figure, facing left, one arm held out. Feet at (x, y); about 300 high. */
export const Stander: React.FC<{x: number; y: number; s?: number; color?: string; arm?: number}> = ({x, y, s = 1, color = '#b86a3a', arm = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={62} ry={9} fill="#000" opacity={0.35} />
    <path d="M14,-140 L20,-8" stroke="#24364f" strokeWidth={30} strokeLinecap="round" /><path d="M-10,-140 L-14,-8" stroke="#2f4564" strokeWidth={30} strokeLinecap="round" />
    <path d="M-34,0 q0,-16 18,-16 h16 v16 z M0,0 q2,-16 20,-16 h14 v16 z" fill="#15171c" />
    <path d="M-34,-128 C-38,-200 -34,-236 2,-238 C38,-236 42,-200 38,-128 Z" fill={color} /><path d="M10,-238 C38,-236 42,-200 38,-128 H14 Z" fill="#000" opacity={0.18} />
    <path d={`M-4,-212 L${-40 - 8 * arm},${-168} L${-84 * arm - 14},${-182 - 4 * arm}`} fill="none" stroke={color} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" /><circle cx={-84 * arm - 18} cy={-183 - 4 * arm} r={12} fill={W.skin} />
    <rect x={-10} y={-258} width={22} height={26} rx={8} fill="#b5875f" />
    <ellipse cx={-2} cy={-282} rx={28} ry={33} fill={W.skin} /><path d="M-27,-280 q-9,7 -2,12 q4,2 7,0 z" fill={W.skin} />
    <path d="M-26,-294 C-22,-322 22,-326 28,-290 C30,-272 24,-258 16,-256 C18,-276 8,-292 -26,-294 Z" fill="#5a3622" />
    <circle cx={-17} cy={-282} r={2.8} fill="#221a14" />
  </g>
);
/** An outside broadcast van, facing left. Ground at (x, y), x = its left bumper; about 560 x 270. */
export const Van: React.FC<{x: number; y: number; s?: number; roll?: number; hatch?: React.ReactNode; id?: string}> = ({x, y, s = 1, roll = 0, hatch, id = 'van'}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <Defs id={id} />
    <ellipse cx={280} cy={4} rx={300} ry={13} fill="#000" opacity={0.4} />
    <path d="M420,-246 V-330 M420,-330 L450,-352" stroke={W.metal} strokeWidth={8} strokeLinecap="round" /><path d="M428,-372 Q474,-380 482,-330 Z" fill={W.metalL} stroke={W.metalD} strokeWidth={3} /><circle cx={440} cy={-345} r={6} fill={C.red} />
    <path d="M10,-40 V-104 Q12,-124 36,-130 L80,-142 L124,-222 Q132,-240 154,-240 H536 Q558,-240 558,-218 V-40 Z" fill={`url(#${id}-cream)`} stroke="#5d543c" strokeWidth={4} />
    <path d="M10,-92 H558 V-62 H10 Z" fill="#2f7a78" /><path d="M10,-58 H558 V-50 H10 Z" fill="#c9772e" />
    <path d="M96,-144 L136,-216 Q140,-222 150,-222 H206 V-144 Z" fill="#8fb4c4" stroke="#3a3f4a" strokeWidth={4} /><path d="M120,-150 L152,-218 H168 L136,-150 Z" fill="#fff" opacity={0.25} />
    <path d="M216,-232 V-44" stroke="#8f8260" strokeWidth={3} />
    <text x={236} y={-68} fontFamily={FONT} fontWeight={800} fontSize={23} letterSpacing={2} fill={W.cream}>OUTSIDE BROADCAST</text>
    <rect x={10} y={-46} width={548} height={18} rx={6} fill="#3a3f4a" /><rect x={4} y={-110} width={20} height={22} rx={5} fill="#ffe7a6" />
    <rect x={256} y={-218} width={268} height={112} rx={8} fill="#1c1f26" stroke="#5d543c" strokeWidth={4} />{hatch}
    {[112, 452].map(cx => <g key={cx} transform={`translate(${cx},-28) rotate(${roll})`}><circle r={38} fill="#15171c" /><circle r={19} fill={W.metalL} /><circle r={7} fill="#3a3f4a" />{[0, 72, 144, 216, 288].map(a => <circle key={a} cx={13 * Math.cos(a / 57.3)} cy={13 * Math.sin(a / 57.3)} r={2.6} fill="#3a3f4a" />)}</g>)}
  </g>
);
/** A tape reel. */
export const Reel: React.FC<{cx: number; cy: number; r?: number; turn?: number; full?: number}> = ({cx, cy, r = 110, turn = 0, full = 0.8}) => (
  <g transform={`translate(${cx},${cy}) rotate(${turn})`}>
    <circle r={r} fill="#8c93a0" opacity={0.28} /><circle r={r * (0.34 + 0.6 * full)} fill="#4a2f1e" /><circle r={r * (0.34 + 0.6 * full) - 6} fill="none" stroke="#6b4429" strokeWidth={2} />
    {[0, 120, 240].map(a => <path key={a} d={`M${r * 0.2},${-r * 0.1} L${r * 0.86},${-r * 0.3} A${r * 0.91},${r * 0.91} 0 0 1 ${r * 0.86},${r * 0.3} L${r * 0.2},${r * 0.1} Z`} fill="#c3c8d1" opacity={0.85} transform={`rotate(${a})`} />)}
    <circle r={r} fill="none" stroke={W.metalL} strokeWidth={7} /><circle r={r * 0.3} fill={W.metalL} stroke={W.metalD} strokeWidth={4} /><circle r={r * 0.09} fill="#15171c" />
  </g>
);
