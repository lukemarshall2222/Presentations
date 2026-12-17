// Part 3's own pictures: the stack as a train (R8), the display gantry, the label maker's address labels,
// and the four parameter-method icons (R9). Scenes compose these; nothing here reads the clock except via props.
import React from 'react';
import {C, FONT, MONO, rgba} from './kit';
import {clamp01, lerp} from './series';

// ================================================================ R8: the train
export const PC: Record<string, string> = {M: C.slate, P: C.teal, Q: C.violet, R: C.brown};
export const LOCALS: Record<string, string[]> = {M: ['x'], P: ['w', 'y', 'z'], Q: ['x'], R: []};
export const CW = 210, CH = 150, CG = 40;           // car width, height, gap between cars
export const TX0 = 110;                              // x of the first car
export const TY = 730;                               // top of the cars (roof line) on work frames
export const carX = (i: number, x0 = TX0) => x0 + i * (CW + CG);

export type SlotV = Record<string, React.ReactNode>;
/** One activation record as a car. sides 0..1 fills the body in (0 = bare frame); hl lights slots. */
export const Car: React.FC<{id: string; x: number; y?: number; o?: number; sides?: number; slots?: SlotV; hl?: string[]; color?: string; label?: React.ReactNode; dim?: boolean; bare?: boolean; roof?: React.ReactNode}> =
  ({id, x, y = TY, o = 1, sides = 1, slots = {}, hl = [], color, label, dim, bare, roof}) => {
    const proc = id[0];
    const col = color || PC[proc] || C.slate;
    const locals = bare ? [] : (LOCALS[proc] || []);
    return (
      <div style={{position: 'absolute', left: x, top: y, width: CW, height: CH, opacity: o, color: C.text}}>
        {/* roof rail: the towline hooks onto it */}
        <div style={{position: 'absolute', left: 18, right: 18, top: -9, height: 9, borderRadius: '5px 5px 0 0', background: rgba(col, 0.55 + 0.35 * sides)}} />
        <div style={{position: 'absolute', inset: 0, boxSizing: 'border-box', borderRadius: 14, border: `3px ${sides < 0.5 ? 'dashed' : 'solid'} ${rgba(col, 0.95)}`, background: `linear-gradient(180deg, ${rgba(col, 0.32 * sides)}, ${rgba(col, 0.14 * sides)})`, boxShadow: sides > 0.5 ? '0 12px 28px rgba(0,0,0,0.45)' : undefined, filter: dim ? 'saturate(0.4) brightness(0.7)' : undefined}} />
        <div style={{position: 'absolute', left: 0, right: 0, top: bare ? 44 : 6, textAlign: 'center', fontFamily: MONO, fontSize: bare ? 40 : 34, fontWeight: 700, color: C.text, opacity: sides}}>{label ?? id}</div>
        {locals.length ? (
          <div style={{position: 'absolute', left: 0, right: 0, top: 60, display: 'flex', justifyContent: 'center', gap: 5, opacity: sides}}>
            {locals.map(v => {
              const val = slots[v];
              const lit = hl.includes(v);
              return (
                <div key={v} style={{position: 'relative', width: 58, height: 76, boxSizing: 'border-box', borderRadius: 9, border: `2.5px solid ${lit ? C.gold : rgba(C.text, 0.35)}`, background: val !== undefined ? rgba(C.gold, 0.2) : rgba('#000000', 0.18), boxShadow: lit ? `0 0 18px ${rgba(C.gold, 0.6)}` : undefined}}>
                  <div style={{position: 'absolute', left: 0, right: 0, top: 0, textAlign: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.dim}}>{v}</div>
                  <div style={{position: 'absolute', left: 0, right: 0, bottom: 4, textAlign: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.gold}}>{val}</div>
                </div>
              );
            })}
          </div>
        ) : null}
        {roof}
        {/* wheels */}
        {[34, CW - 64].map(wx => <div key={wx} style={{position: 'absolute', left: wx, top: CH - 4, width: 30, height: 30, borderRadius: 15, background: '#1d2440', border: `4px solid ${C.steel}`, boxSizing: 'border-box', opacity: 0.35 + 0.65 * sides}} />)}
      </div>
    );
  };

/** The track under the train: two rails with sleepers, drawn left to right with p. */
export const Track: React.FC<{y?: number; x1?: number; x2?: number; p?: number; o?: number}> = ({y = TY + CH + 26, x1 = 90, x2 = 1830, p = 1, o = 1}) => {
  const xe = lerp(x1, x2, clamp01(p));
  const n = Math.floor((x2 - x1) / 40);
  return (
    <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: o}} width={1920} height={1080}>
      {Array.from({length: n}, (_, i) => x1 + 20 + i * 40).filter(sx => sx < xe).map(sx => <rect key={sx} x={sx - 4} y={y - 4} width={8} height={18} fill={rgba(C.steel, 0.35)} />)}
      <line x1={x1} y1={y} x2={xe} y2={y} stroke={C.steel} strokeWidth={4} />
      <line x1={x1} y1={y + 10} x2={xe} y2={y + 10} stroke={rgba(C.steel, 0.6)} strokeWidth={3} />
    </svg>
  );
};

/** The control link: a short steel coupling between two cars' facing ends. p 0..1 snaps it in. */
export const Coupling: React.FC<{x1: number; x2: number; y?: number; p?: number; glow?: number}> = ({x1, x2, y = TY + CH - 40, p = 1, glow = 0}) => {
  if (p <= 0) return null;
  const mid = (x1 + x2) / 2, half = ((x2 - x1) / 2 + 8) * clamp01(p);
  return (
    <div style={{position: 'absolute', left: mid - half, top: y - 7, width: 2 * half, height: 14, borderRadius: 7, background: C.steel, boxShadow: glow > 0 ? `0 0 ${18 * glow}px ${rgba('#ffffff', 0.8 * glow)}` : undefined}}>
      <div style={{position: 'absolute', left: -6, top: -5, width: 16, height: 24, borderRadius: 5, background: '#c3cbe0'}} />
      <div style={{position: 'absolute', right: -6, top: -5, width: 16, height: 24, borderRadius: 5, background: '#c3cbe0'}} />
    </div>
  );
};

/** Geometry of a towline arc from car a's roof to car b's roof (a to the right of b). */
export const towGeom = (xa: number, xb: number, y = TY) => {
  const ax = xa + CW / 2 - 24, bx = xb + CW / 2 + 24, ay = y - 10, by = y - 10;
  const dist = Math.abs(ax - bx);
  const h = 70 + 0.2 * dist;
  return {ax, ay, bx, by, cx: (ax + bx) / 2, cy: ay - h * 2 + 20, top: ay - h, h};
};
/** A point at fraction t along the towline (a → b). */
export const towPoint = (xa: number, xb: number, t: number, y = TY) => {
  const g = towGeom(xa, xb, y);
  const u = 1 - t;
  return {x: u * u * g.ax + 2 * u * t * g.cx + t * t * g.bx, y: u * u * g.ay + 2 * u * t * (g.cy + 0) + t * t * g.by};
};
/** The access link: an amber towline arcing over the train, drawn from car a toward car b with p. */
export const Towline: React.FC<{xa: number; xb: number; y?: number; p?: number; o?: number; bright?: number; color?: string; w?: number}> = ({xa, xb, y = TY, p = 1, o = 1, bright = 0, color = C.amber, w = 5}) => {
  if (p <= 0 || o <= 0) return null;
  const g = towGeom(xa, xb, y);
  const d = `M${g.ax},${g.ay} Q${g.cx},${g.cy} ${g.bx},${g.by}`;
  const len = Math.abs(g.ax - g.bx) * 1.25 + 2 * g.h;
  return (
    <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: o}} width={1920} height={1080}>
      {bright > 0 ? <path d={d} fill="none" stroke={rgba('#ffe2a8', 0.55 * bright)} strokeWidth={w + 12} strokeLinecap="round" strokeDasharray={`${len} ${len}`} strokeDashoffset={len * (1 - p)} /> : null}
      <path d={d} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeDasharray={`${len} ${len}`} strokeDashoffset={len * (1 - p)} />
      <circle cx={g.ax} cy={g.ay} r={7} fill={color} />
      {p > 0.97 ? <path d={`M${g.bx - 8},${g.by - 14} q8,-8 12,4 l-2,10`} fill="none" stroke={color} strokeWidth={4} strokeLinecap="round" /> : null}
    </svg>
  );
};

/** The frame pointer: a small white lantern hung at a car's top right. */
export const Lantern: React.FC<{x: number; y?: number; o?: number}> = ({x, y = TY, o = 1}) => o <= 0 ? null : (
  <div style={{position: 'absolute', left: x + CW - 46, top: y - 74, width: 40, height: 66, opacity: o}}>
    <div style={{position: 'absolute', left: 19, top: 0, width: 2, height: 16, background: C.steel}} />
    <div style={{position: 'absolute', left: -26, top: -8, width: 92, height: 92, borderRadius: 46, background: `radial-gradient(circle, ${rgba('#fff6d8', 0.55)}, transparent 65%)`}} />
    <div style={{position: 'absolute', left: 6, top: 14, width: 28, height: 38, borderRadius: 8, background: '#fffbea', border: `3px solid ${C.steel}`, boxSizing: 'border-box', boxShadow: `0 0 22px ${rgba('#fff3c4', 0.9)}`}} />
    <div style={{position: 'absolute', left: 2, top: 50, width: 36, height: 6, borderRadius: 3, background: C.steel}} />
  </div>
);

/** The stack top: a buffer stop at the right end of the track. */
export const BufferStop: React.FC<{x: number; y?: number; o?: number}> = ({x, y = TY, o = 1}) => o <= 0 ? null : (
  <div style={{position: 'absolute', left: x, top: y + CH - 64, width: 46, height: 90, opacity: o}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 46, height: 30, borderRadius: 6, background: `repeating-linear-gradient(45deg, ${C.red} 0 10px, #f3f3f3 10px 20px)`}} />
    <div style={{position: 'absolute', left: 16, top: 30, width: 14, height: 60, background: C.steel}} />
  </div>
);

export type TCar = {id: string; i?: number; x?: number; o?: number; dx?: number; dy?: number; sides?: number; slots?: SlotV; hl?: string[]; dim?: boolean; label?: React.ReactNode; bare?: boolean; color?: string; roof?: React.ReactNode};
export type TTow = {from: string; to: string; p?: number; o?: number; bright?: number};
/** A whole train: cars by index (or explicit x), couplings between neighbours, towlines, lantern and buffer stop. */
export const Train: React.FC<{cars: TCar[]; tows?: TTow[]; couple?: Record<string, number>; lantern?: string | number | null; lanternO?: number; buffer?: number | null; bufferO?: number; track?: boolean; y?: number; x0?: number; couplingGlow?: (i: number) => number}> =
  ({cars, tows = [], couple = {}, lantern, lanternO = 1, buffer, bufferO = 1, track = true, y = TY, x0 = TX0, couplingGlow}) => {
    const pos: Record<string, number> = {};
    cars.forEach((c, k) => { pos[c.id] = (c.x ?? carX(c.i ?? k, x0)) + (c.dx || 0); });
    return (
      <>
        {track ? <Track y={y + CH + 26} /> : null}
        {cars.map((c, k) => {
          if (k === 0) return null;
          const prev = cars[k - 1];
          const p = couple[c.id] ?? 1;
          const o = Math.min(c.o ?? 1, prev.o ?? 1);
          return o > 0 && p > 0.03 ? <div key={'cp' + c.id} style={{opacity: o}}><Coupling x1={pos[prev.id] + CW} x2={pos[c.id]} y={y + CH - 40} p={p} glow={couplingGlow ? couplingGlow(k) : 0} /></div> : null;
        })}
        {cars.map(c => <Car key={c.id} id={c.id} x={pos[c.id]} y={y + (c.dy || 0)} o={c.o ?? 1} sides={c.sides ?? 1} slots={c.slots} hl={c.hl} dim={c.dim} label={c.label} bare={c.bare} color={c.color} roof={c.roof} />)}
        {tows.map(t => pos[t.from] !== undefined && pos[t.to] !== undefined ? <Towline key={t.from + t.to} xa={pos[t.from]} xb={pos[t.to]} y={y} p={t.p ?? 1} o={t.o ?? 1} bright={t.bright} /> : null)}
        {typeof lantern === 'number' ? <Lantern x={lantern} y={y} o={lanternO} /> : lantern && pos[lantern] !== undefined ? <Lantern x={pos[lantern]} y={y} o={lanternO} /> : null}
        {buffer !== undefined && buffer !== null ? <BufferStop x={buffer} y={y} o={bufferO} /> : null}
      </>
    );
  };

// ================================================================ the display gantry
export const GY = 330;                                   // y of the gantry beam
export const ARM_X = [0, 1, 2, 3].map(i => carX(i) + CW / 2);   // arms sit over M1..R1
/** The display as a signal gantry: four arms d[1]..d[4], each with a pointer needle reaching toward its target x on the
    roof line (target null = the needle hangs straight down). only = which arms to draw (for layering an effect over some);
    beam = draw the beam and legs. after[i] = a dashed afterimage of the needle at that x. */
export const Gantry: React.FC<{target: (number | null)[]; o?: number; ty?: number; gy?: number; ax?: number[]; only?: number[]; beam?: boolean; after?: (number | null)[]; afterO?: number[]; red?: number[]; glow?: number[]; lift?: number[]; legH?: number; fs?: number; swing?: number[]}> =
  ({target, o = 1, ty = TY - 14, gy = GY, ax = ARM_X, only = [0, 1, 2, 3], beam = true, after = [], afterO = [], red = [], glow = [], lift = [], legH, fs = 34, swing = []}) => {
    const x1 = ax[0] - 110, x2 = ax[3] + 110;
    const lh = legH ?? (ty + CH + 30 - gy);
    return (
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: o}} width={1920} height={1080}>
        {beam ? <>
          <rect x={x1} y={gy - 22} width={x2 - x1} height={22} rx={6} fill={rgba(C.steel, 0.5)} stroke={C.steel} strokeWidth={2} />
          <rect x={x1} y={gy - 22} width={14} height={lh} fill={rgba(C.steel, 0.3)} />
          <rect x={x2 - 14} y={gy - 22} width={14} height={lh} fill={rgba(C.steel, 0.3)} />
        </> : null}
        {only.map(i => {
          const axx = ax[i];
          const up = (lift[i] || 0) * 18;
          const px = axx, py = gy + 40 - up;
          const t = target[i];
          const tx = t === null || t === undefined ? px : t, tyy = t === null || t === undefined ? py + 110 : ty;
          const sw = swing[i] ?? 1;
          const ang = lerp(-0.35, Math.atan2(tyy - py, tx - px), sw);
          const Ln = lerp(56, Math.hypot(tx - px, tyy - py) - 6, sw);
          const ex = px + Math.cos(ang) * Ln, ey = py + Math.sin(ang) * Ln;
          const col = (red[i] || 0) > 0 ? C.red : (glow[i] || 0) > 0 ? C.gold : C.amber;
          const a = after[i];
          let aft = null;
          if (a !== null && a !== undefined && (afterO[i] ?? 0) > 0) {
            const aang = Math.atan2(ty - py, a - px), aL = Math.hypot(a - px, ty - py) - 6;
            aft = <line x1={px} y1={py} x2={px + Math.cos(aang) * aL} y2={py + Math.sin(aang) * aL} stroke={rgba(C.amber, 0.5 * (afterO[i] ?? 0))} strokeWidth={5} strokeDasharray="10 9" strokeLinecap="round" />;
          }
          return (
            <g key={i}>
              {aft}
              <line x1={px} y1={py} x2={ex} y2={ey} stroke={col} strokeWidth={6} strokeLinecap="round" style={(glow[i] || 0) > 0 ? {filter: `drop-shadow(0 0 10px ${C.gold})`} : undefined} />
              <polygon points="0,0 -20,-10 -20,10" fill={col} transform={`translate(${ex},${ey}) rotate(${ang * 180 / Math.PI})`} />
              <rect x={axx - 72} y={gy - 6 - up} width={144} height={46} rx={9} fill={C.panel2} stroke={col} strokeWidth={3} style={(red[i] || 0) > 0 || (glow[i] || 0) > 0 ? {filter: `drop-shadow(0 0 12px ${col})`} : undefined} />
              <text x={axx} y={gy + 28 - up} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={fs}>{`d[${i + 1}]`}</text>
              <circle cx={px} cy={py} r={7} fill={col} />
            </g>
          );
        })}
      </svg>
    );
  };

// ================================================================ the label maker's labels
/** An address label printed by the label maker: two fields, left | right. torn 0..1 tears the left field off. */
export const AddrLabel: React.FC<{x: number; y: number; left: React.ReactNode; right: React.ReactNode; p?: number; s?: number; leftC?: string; torn?: number; newLeft?: React.ReactNode; newP?: number; lw?: number; rw?: number}> =
  ({x, y, left, right, p = 1, s = 30, leftC = C.text, torn = 0, newLeft, newP = 0, lw: lw0, rw: rw0}) => {
    if (p <= 0) return null;
    const field = (t: React.ReactNode, c: string, w: number, style: React.CSSProperties = {}) => (
      <div style={{width: w, height: s * 1.6, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: s, fontWeight: 700, color: c, ...style}}>{t}</div>
    );
    const lw = lw0 ?? s * 2.9, rw = rw0 ?? s * 2.1;
    return (
      <div style={{position: 'absolute', left: x, top: y, height: s * 1.6, display: 'flex', clipPath: `inset(0 ${(1 - clamp01(p)) * 100}% 0 0)`, filter: 'drop-shadow(0 6px 10px rgba(0,0,0,0.45))'}}>
        <div style={{position: 'relative', width: lw, height: s * 1.6}}>
          <div style={{position: 'absolute', inset: 0, background: '#efe7d2', borderRadius: '8px 0 0 8px', transform: `translate(${-torn * 60}px, ${torn * 90}px) rotate(${-torn * 25}deg)`, opacity: 1 - torn}}>{field(left, leftC === C.text ? '#2a2f45' : leftC, lw)}</div>
          {newP > 0 ? <div style={{position: 'absolute', inset: 0, background: '#e3f0ff', borderRadius: '8px 0 0 8px', opacity: newP, transform: `translateY(${(1 - newP) * -30}px)`}}>{field(newLeft, '#1d3d78', lw)}</div> : null}
        </div>
        <div style={{width: 3, background: '#7d7766'}} />
        <div style={{background: '#efe7d2', borderRadius: '0 8px 8px 0'}}>{field(right, '#2a2f45', rw)}</div>
      </div>
    );
  };
/** The label maker's hexagonal tag for a call: how many links to follow. */
export const HexTag: React.FC<{x: number; y: number; t: React.ReactNode; p?: number; s?: number; c?: string; w?: number}> = ({x, y, t, p = 1, s = 28, c = C.amber, w}) => {
  if (p <= 0) return null;
  const h = s * 1.7, ww = w ?? s * 2.4;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: ww, height: h, opacity: clamp01(p * 2), transform: `scale(${0.7 + 0.3 * clamp01(p)})`, transformOrigin: '0 50%'}}>
      <svg width={ww} height={h} style={{position: 'absolute', left: 0, top: 0}}>
        <polygon points={`${h * 0.3},0 ${ww - h * 0.3},0 ${ww},${h / 2} ${ww - h * 0.3},${h} ${h * 0.3},${h} 0,${h / 2}`} fill="#efe7d2" stroke={c} strokeWidth={4} />
      </svg>
      <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: s, fontWeight: 700, color: '#2a2f45', whiteSpace: 'nowrap'}}>{t}</div>
    </div>
  );
};

/** The label maker that prints the address labels (an illustration). p 0..1 slides it in; print > 0 pulses its slot. */
export const LabelMaker: React.FC<{x: number; y: number; p?: number; print?: number; w?: number}> = ({x, y, p = 1, print = 0, w = 200}) => p <= 0 ? null : (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: 96, opacity: clamp01(p * 1.5), transform: `translateX(${(1 - p) * 60}px)`, color: C.text}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: 'linear-gradient(180deg, #3a4670, #252f52)', border: `3px solid ${C.steel}`, boxShadow: '0 12px 26px rgba(0,0,0,0.45)'}} />
    <div style={{position: 'absolute', left: 16, top: 12, fontFamily: FONT, fontSize: 24, fontWeight: 800, color: C.text}}>label maker</div>
    <div style={{position: 'absolute', left: 16, right: 16, top: 56, height: 10, borderRadius: 5, background: print > 0 ? rgba(C.gold, 0.4 + 0.6 * print) : '#0b1022'}} />
  </div>
);

// ================================================================ R9: the four method icons
export type Method = 'value' | 'reference' | 'value-result' | 'name';
export const MINK: Record<Method, string> = {value: C.slate, reference: C.blue, 'value-result': C.green, name: C.violet};
export const MNAME: Record<Method, string> = {value: 'value', reference: 'reference', 'value-result': 'value-result', name: 'name'};
/** A method's icon at size sz (px): plaster cast, soldered lead, addressed envelope, fishing line with float. */
export const Icon: React.FC<{kind: Method; sz?: number; o?: number; style?: React.CSSProperties}> = ({kind, sz = 64, o = 1, style}) => {
  const c = MINK[kind];
  return (
    <svg width={sz} height={sz} viewBox="0 0 64 64" style={{display: 'inline-block', verticalAlign: 'middle', opacity: o, overflow: 'visible', ...style}}>
      {kind === 'value' ? <>
        <path d="M10 22 L32 12 L54 22 L54 48 L32 58 L10 48 Z" fill={rgba(c, 0.35)} stroke={c} strokeWidth={3} />
        <path d="M10 22 L32 32 L54 22 M32 32 L32 58" fill="none" stroke={c} strokeWidth={2.5} />
        <text x={21} y={47} fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={14}>10</text>
      </> : kind === 'reference' ? <>
        <path d="M6 44 C 20 44, 22 18, 40 18 L 58 18" fill="none" stroke={c} strokeWidth={5} strokeLinecap="round" />
        <circle cx={58} cy={18} r={6} fill={C.gold} />
        <path d="M58 6 L60 12 M66 12 L62 15 M52 8 L55 13" stroke={C.gold} strokeWidth={2.5} strokeLinecap="round" />
        <rect x={0} y={38} width={14} height={14} rx={3} fill={rgba(c, 0.4)} stroke={c} strokeWidth={2.5} />
      </> : kind === 'value-result' ? <>
        <rect x={6} y={16} width={52} height={36} rx={5} fill={rgba(c, 0.25)} stroke={c} strokeWidth={3} />
        <path d="M6 18 L32 38 L58 18" fill="none" stroke={c} strokeWidth={3} />
        <text x={20} y={50} fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={11}>a[1]</text>
      </> : <>
        <path d="M8 4 L8 10 Q 30 8 36 22" fill="none" stroke={c} strokeWidth={3} />
        <rect x={28} y={22} width={18} height={14} rx={7} fill={rgba(c, 0.5)} stroke={c} strokeWidth={2.5} />
        <path d="M37 36 L37 50 Q 37 58 30 56" fill="none" stroke={c} strokeWidth={3} strokeLinecap="round" />
      </>}
    </svg>
  );
};
/** A method icon with its name under it. */
export const IconTag: React.FC<{kind: Method; x: number; y: number; sz?: number; o?: number}> = ({kind, x, y, sz = 64, o = 1}) => o <= 0 ? null : (
  <div style={{position: 'absolute', left: x - (240 - sz) / 2, top: y, width: 240, textAlign: 'center', opacity: o, color: C.text}}>
    <Icon kind={kind} sz={sz} />
    <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 800, letterSpacing: 1, textTransform: 'uppercase', color: MINK[kind], marginTop: 2}}>{MNAME[kind]}</div>
  </div>
);
export {FONT};
