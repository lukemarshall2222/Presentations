// Too Big, Too Small: this video's own recurring elements and its piano tuner's workshop.
// The string strip (recurring 5), and the workshop pieces later slides call back: the tool stand, the tuning
// fork and its tag, the tuning meter, the tool roll, the stave with repeat signs and a playhead.
// All positions are in the 1920×1080 frame unless a component says "local".
import React from 'react';
import {interpolateColors} from 'remotion';
import {C, FONT, MONO, rgba, useS, In, CL, interpolate} from './kit';
import {R, monoStack} from './palette';
import {paintRust} from './rustkit';
type K = string | number;

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const mix = (a: string, b: string, t: number) => interpolateColors(clamp01(t), [0, 1], [a, b]);
export {CL, interpolate};
/** The string strip's colour for \n and \r cells. */
export const ROSE = '#f08cb0';
/** Workshop wood and felt (pictures only). */
export const WOOD = C.orange;
/** The four jobs. */
export const JOB = {read: C.blue, pick: C.gold, compare: C.violet, repeat: C.green};

export const txt = (s: number, w = 600, c: string = C.text, mono = false): React.CSSProperties => ({fontFamily: mono ? monoStack(MONO) : FONT, fontSize: s, fontWeight: w, color: c, lineHeight: 1.25, whiteSpace: 'nowrap'});

/** A label placed absolutely. */
export const Lab: React.FC<{x: number; y: number; c?: string; s?: number; w?: number; center?: boolean; o?: number; mono?: boolean; wt?: number; it?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, c = C.dim, s = 30, w, center, o = 1, mono, wt = 600, it, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: center ? 'center' : undefined, fontFamily: mono ? monoStack(MONO) : FONT, fontSize: s, fontWeight: wt, fontStyle: it ? 'italic' : undefined, color: c, whiteSpace: w ? undefined : 'nowrap', lineHeight: 1.25, opacity: o, ...style}}>{children}</div>
);

/** A caption that fades in on a key (italic). */
export const Cap: React.FC<{at: K; d?: number; x: number; y: number; w?: number; c?: string; s?: number; out?: K; center?: boolean; children?: React.ReactNode}> = ({at, d = 0, x, y, w, c = C.text, s = 32, out, center, children}) => (
  <In at={at} d={d} x={x} y={y} w={w} from="fade" out={out}>
    <div style={{textAlign: center ? 'center' : 'left', fontFamily: FONT, fontSize: s, fontStyle: 'italic', fontWeight: 600, color: c, lineHeight: 1.25, whiteSpace: w ? undefined : 'nowrap'}}>{children}</div>
  </In>
);

/** Inline painted Rust. */
export const Rs: React.FC<{t: string; s?: number}> = ({t, s}) => <span style={{fontFamily: monoStack(MONO), whiteSpace: 'pre', fontSize: s, color: R.ident}}>{paintRust(t)}</span>;

/** A value chip: mono text in a rounded box. */
export const Val: React.FC<{t: React.ReactNode; color?: string; s?: number; solid?: boolean; style?: React.CSSProperties}> = ({t, color = C.gold, s = 34, solid, style}) => (
  <div style={{display: 'inline-block', fontFamily: monoStack(MONO), fontSize: s, fontWeight: 700, color: solid ? C.bg : color, background: solid ? color : rgba(color, 0.12), border: `2.5px solid ${rgba(color, 0.75)}`, borderRadius: 12, padding: `${s * 0.2}px ${s * 0.5}px`, whiteSpace: 'pre', lineHeight: 1.15, ...style}}>{t}</div>
);

/** A tick or cross that pops on a key. */
export const Tick: React.FC<{x: number; y: number; at: K; d?: number; s?: number; color?: string; cross?: boolean}> = ({x, y, at, d = 0, s = 44, color, cross}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = S.sp(at, d);
  const c = color ?? (cross ? C.red : C.green);
  return <div style={{position: 'absolute', left: x, top: y, width: s, height: s, transform: `scale(${p})`, fontFamily: FONT, fontSize: s, fontWeight: 900, color: c, lineHeight: 1}}>{cross ? '✗' : '✓'}</div>;
};

/** A ring that pulses round a box once on a key (a "rings" beat). */
export const RingBox: React.FC<{x: number; y: number; w: number; h: number; at: K; d?: number; color?: string; hold?: boolean; r?: number}> = ({x, y, w, h, at, d = 0, color = C.gold, hold = true, r = 8}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = S.lin(at, 16, d);
  const grow = 10 * (1 - p);
  const o = hold ? interpolate(p, [0, 0.3, 1], [0, 1, 0.9], CL) : interpolate(p, [0, 0.3, 1], [0, 1, 0], CL);
  return <div style={{position: 'absolute', left: x - grow, top: y - grow, width: w + 2 * grow, height: h + 2 * grow, border: `3px solid ${color}`, borderRadius: r, opacity: o, boxShadow: `0 0 ${18 * (1 - p) + 6}px ${rgba(color, 0.5)}`, boxSizing: 'border-box'}} />;
};

/** A strike-through line drawn across a span on a key. */
export const Strike: React.FC<{x: number; y: number; w: number; at: K; d?: number; color?: string; th?: number}> = ({x, y, w, at, d = 0, color = C.red, th = 4}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = S.ease(at, 12, d);
  return <div style={{position: 'absolute', left: x, top: y - th / 2, width: w * p, height: th, borderRadius: th, background: color}} />;
};

/** A key cap (Ctrl-C, Ctrl-D). */
export const KeyCap: React.FC<{t: string; s?: number; style?: React.CSSProperties}> = ({t, s = 34, style}) => (
  <div style={{display: 'inline-block', fontFamily: FONT, fontSize: s, fontWeight: 800, color: C.text, background: `linear-gradient(180deg, #3a404d, #2a2f39)`, border: `2px solid #555d6d`, borderBottom: `7px solid #1a1d23`, borderRadius: 12, padding: `${s * 0.18}px ${s * 0.55}px`, whiteSpace: 'nowrap', ...style}}>{t}</div>
);

// ---------------------------------------------------------------- the string strip (recurring 5)
export type Cell = {t: string; k: 'd' | 's' | 'n' | 'r' | 'x'; o?: number; dx?: number; dy?: number; sx?: number; glow?: number};
export const CW = 84, CG = 8;
/** A String as a row of cells, its name on a tag at the left. Local cell i sits at x + tagW + i * (CW + CG).
    Kinds: d digit (gold), s space (dim ·), n newline (rose \n), r carriage return (rose \r), x unknown (dim). */
export const Strip: React.FC<{x: number; y: number; name?: string; cells: Cell[]; o?: number; tagW?: number; brackets?: boolean; cw?: number; tag?: boolean}> = ({x, y, name = 'guess', cells, o = 1, tagW = 170, brackets, cw = CW, tag = true}) => {
  const col = (k: Cell['k']) => k === 'd' ? C.gold : k === 'n' || k === 'r' ? ROSE : C.dim;
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: o}}>
      {tag ? <div style={{position: 'absolute', left: 0, top: cw / 2 - 26, height: 52, padding: '0 16px', display: 'flex', alignItems: 'center', borderRadius: 10, background: rgba(C.teal, 0.14), border: `2px solid ${rgba(C.teal, 0.7)}`, ...txt(28, 700, C.teal, true)}}>{name}</div> : null}
      {brackets ? (
        <div style={{position: 'absolute', left: tagW, top: 0, height: cw, display: 'flex', alignItems: 'center', ...txt(cw * 0.8, 500, C.dim, true)}}>[&nbsp;]</div>
      ) : null}
      {cells.map((c, i) => {
        const cc = col(c.k);
        const sx = c.sx ?? 1;
        if ((c.o ?? 1) <= 0.001 || sx <= 0.001) return null;
        return (
          <div key={i} style={{position: 'absolute', left: tagW + i * (cw + CG) + (c.dx ?? 0), top: (c.dy ?? 0), width: cw, height: cw, opacity: c.o ?? 1, transform: `scaleX(${sx})`, boxSizing: 'border-box',
            borderRadius: 12, background: rgba(cc, c.k === 'x' ? 0.06 : 0.12), border: `2.5px solid ${rgba(cc, c.k === 'x' ? 0.35 : 0.75)}`, display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: c.glow ? `0 0 ${20 * c.glow}px ${rgba(C.green, 0.8 * c.glow)}` : undefined, ...txt(c.k === 'd' ? cw * 0.52 : cw * 0.4, 700, cc, true)}}>{c.k === 's' ? '·' : c.t}</div>
        );
      })}
    </div>
  );
};

// ---------------------------------------------------------------- tool stand (S0-1, S5-3)
export const SOCK = [{n: 'read', c: JOB.read}, {n: 'pick', c: JOB.pick}, {n: 'compare', c: JOB.compare}, {n: 'repeat', c: JOB.repeat}];
/** A slim tool stand with four sockets (local width w). fill[i] 0..1 drops a tool into socket i; ring[i] 0..1 outlines
    the empty socket in its colour; o[i] dims. A tuning hammer is the tool. */
export const ToolStand: React.FC<{x: number; y: number; w?: number; fill: number[]; ring?: number[]; bright?: number[]; o?: number; tick?: number}> = ({x, y, w = 1160, fill, ring = [0, 0, 0, 0], bright = [0, 0, 0, 0], o = 1, tick = 0}) => {
  const step = w / 4;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: 180, opacity: o}}>
      <svg width={w} height={180} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        {/* the rail */}
        <rect x={0} y={96} width={w} height={22} rx={8} fill={rgba(WOOD, 0.55)} stroke={rgba(WOOD, 0.9)} strokeWidth={2} />
        <rect x={20} y={118} width={14} height={46} fill={rgba(WOOD, 0.45)} />
        <rect x={w - 34} y={118} width={14} height={46} fill={rgba(WOOD, 0.45)} />
        {SOCK.map((s, i) => {
          const cx = step * i + step / 2;
          const f = clamp01(fill[i]);
          const rg = clamp01(Math.max(ring[i], f));
          const stroke = mix(C.line, s.c, rg);
          const ty = lerp(-70, 0, f);
          return (
            <g key={i}>
              <rect x={cx - 46} y={70} width={92} height={40} rx={10} fill={rgba(s.c, 0.08 + 0.12 * rg)} stroke={stroke} strokeWidth={3 + 2 * rg} />
              {f > 0 ? (
                <g transform={`translate(${cx}, ${ty})`} opacity={clamp01(f * 2)}>
                  {/* a tuning hammer: handle and head */}
                  <rect x={-9} y={6} width={18} height={84} rx={8} fill={s.c} />
                  <rect x={-38} y={-8} width={76} height={24} rx={8} fill={s.c} />
                  <rect x={-38} y={-8} width={76} height={24} rx={8} fill="none" stroke={rgba('#ffffff', 0.25 + 0.5 * bright[i])} strokeWidth={2} />
                </g>
              ) : null}
            </g>
          );
        })}
      </svg>
      {SOCK.map((s, i) => (
        <div key={i} style={{position: 'absolute', left: step * i, width: step, top: 134, textAlign: 'center', ...txt(28, 700, mix(C.dim, s.c, clamp01(Math.max(ring[i], fill[i]))))}}>{s.n}</div>
      ))}
      {tick > 0 ? <div style={{position: 'absolute', left: step / 2 + 50, top: 22, opacity: tick, transform: `scale(${0.6 + 0.4 * tick})`, ...txt(46, 900, C.green)}}>✓</div> : null}
    </div>
  );
};

// ---------------------------------------------------------------- tuning fork (S1-1, S1-4, S2-3, S5-2)
/** A tuning fork, local box 200×420 (stem bottom at y 410). shiver 0..1 shakes the tines. Draw it in an
    absolutely placed div; scale with sc. */
export const Fork: React.FC<{x: number; y: number; sc?: number; shiver?: number; o?: number; color?: string; f?: number}> = ({x, y, sc = 1, shiver = 0, o = 1, color = '#cfd3dc', f = 0}) => {
  const a = shiver * 7 * Math.sin(f * 1.9);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 200, height: 420, opacity: o, transform: `scale(${sc})`, transformOrigin: '0 0'}}>
      <svg width={200} height={420} style={{overflow: 'visible'}}>
        <path d={`M${64 - a},20 L${64 - a * 0.4},200 Q64,262 100,262 Q136,262 ${136 + a * 0.4},200 L${136 + a},20`} fill="none" stroke={color} strokeWidth={18} strokeLinecap="round" />
        <rect x={91} y={258} width={18} height={130} rx={8} fill={color} />
        <circle cx={100} cy={394} r={16} fill={color} />
        {shiver > 0.05 ? <>
          <path d={`M30,60 q-14,20 0,40`} fill="none" stroke={rgba(C.gold, shiver)} strokeWidth={4} strokeLinecap="round" />
          <path d={`M170,60 q14,20 0,40`} fill="none" stroke={rgba(C.gold, shiver)} strokeWidth={4} strokeLinecap="round" />
          <path d={`M12,46 q-20,34 0,68`} fill="none" stroke={rgba(C.gold, shiver * 0.6)} strokeWidth={4} strokeLinecap="round" />
          <path d={`M188,46 q20,34 0,68`} fill="none" stroke={rgba(C.gold, shiver * 0.6)} strokeWidth={4} strokeLinecap="round" />
        </> : null}
      </svg>
    </div>
  );
};
/** The gold tag that hangs from the fork's stem: secret_number over a value (or ?). */
export const ForkTag: React.FC<{x: number; y: number; v: React.ReactNode; o?: number; s?: number; vc?: string}> = ({x, y, v, o = 1, s = 1, vc}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, transform: `scale(${s})`, transformOrigin: '50% 0'}}>
    <div style={{position: 'absolute', left: 118, top: -40, width: 3, height: 42, background: rgba(C.gold, 0.8)}} />
    <div style={{width: 240, boxSizing: 'border-box', padding: '12px 16px', borderRadius: '14px 14px 14px 14px', background: rgba(C.gold, 0.14), border: `3px solid ${C.gold}`, textAlign: 'center'}}>
      <div style={{...txt(24, 700, C.gold, true)}}>secret_number</div>
      <div style={{...txt(56, 800, vc ?? C.gold, true), lineHeight: 1.1}}>{v}</div>
    </div>
  </div>
);

// ---------------------------------------------------------------- tuning meter (S2-1 and callbacks)
/** Needle angles: rest (off-scale left), Less, Equal, Greater. */
export const NEEDLE = {rest: -72, less: -38, equal: 0, greater: 38};
/** A round tuner's meter, centre (cx, cy) on the frame (the pivot), radius r. ang is the needle angle in degrees
    (0 = straight up). Zones: Less flat (left), Equal in tune (centre), Greater sharp (right). */
export const Meter: React.FC<{cx: number; cy: number; r: number; ang: number; o?: number; labels?: boolean; subs?: boolean; lit?: number; needleC?: string}> = ({cx, cy, r, ang, o = 1, labels = true, subs = true, lit = -1, needleC = C.text}) => {
  const P = (a: number, rr: number) => [cx + rr * Math.sin(a * Math.PI / 180), cy - rr * Math.cos(a * Math.PI / 180)];
  const arc = (a0: number, a1: number, rr: number) => { const [x0, y0] = P(a0, rr), [x1, y1] = P(a1, rr); return `M${x0},${y0} A${rr},${rr} 0 0 1 ${x1},${y1}`; };
  const zones = [{a0: -58, a1: -19, c: C.blue, n: 'Less', s: 'flat'}, {a0: -17, a1: 17, c: C.green, n: 'Equal', s: 'in tune'}, {a0: 19, a1: 58, c: C.gold, n: 'Greater', s: 'sharp'}];
  const fs = Math.max(22, r * 0.12);
  const [nx, ny] = P(ang, r * 0.86);
  return (
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: o}}>
      <path d={`${arc(-70, 70, r * 1.08)}`} fill="none" stroke={rgba(C.slate, 0.6)} strokeWidth={4} />
      <path d={`M${P(-70, r * 1.08).join(',')} L${cx},${cy} L${P(70, r * 1.08).join(',')}`} fill={rgba(C.slate, 0.06)} stroke="none" />
      {zones.map((z, i) => (
        <path key={i} d={arc(z.a0, z.a1, r * 0.92)} fill="none" stroke={rgba(z.c, lit === i ? 1 : 0.7)} strokeWidth={lit === i ? r * 0.12 : r * 0.08} strokeLinecap="butt" />
      ))}
      {[-58, -38, -19, 0, 19, 38, 58].map((a, i) => { const [x0, y0] = P(a, r * 0.78), [x1, y1] = P(a, r * 0.86); return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={C.slate} strokeWidth={3} />; })}
      {labels ? zones.map((z, i) => {
        const [lx, ly] = P((z.a0 + z.a1) / 2, r * 1.2);
        return (
          <g key={'l' + i}>
            <text x={lx} y={ly + (i === 1 ? -fs * 0.3 : 0)} textAnchor="middle" fill={z.c} fontFamily={MONO} fontWeight={700} fontSize={fs}>{z.n}</text>
            {subs ? <text x={lx} y={ly + (i === 1 ? -fs * 0.3 : 0) - fs * 1.1} textAnchor="middle" fill={C.dim} fontFamily={FONT} fontStyle="italic" fontWeight={600} fontSize={fs * 0.85}>{z.s}</text> : null}
          </g>
        );
      }) : null}
      <line x1={cx} y1={cy} x2={nx} y2={ny} stroke={needleC} strokeWidth={Math.max(4, r * 0.03)} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={Math.max(9, r * 0.06)} fill={C.slate} />
    </svg>
  );
};

// ---------------------------------------------------------------- stave, repeat signs, playhead (S4-1 and callbacks)
/** Five stave lines (SVG, frame coords), top line at y, line gap g. */
export const Stave: React.FC<{x: number; y: number; w: number; g?: number; o?: number; p?: number}> = ({x, y, w, g = 18, o = 1, p = 1}) => (
  <g opacity={o}>{[0, 1, 2, 3, 4].map(i => <line key={i} x1={x} y1={y + i * g} x2={x + w * clamp01(p)} y2={y + i * g} stroke={rgba(C.slate, 0.8)} strokeWidth={2.5} />)}</g>
);
/** A repeat sign across a stave (SVG): thick + thin bar and two dots facing in. open: dots to the right. */
export const RepeatSign: React.FC<{x: number; y: number; g?: number; open?: boolean; o?: number; c?: string; swing?: number}> = ({x, y, g = 18, open, o = 1, c = C.green, swing = 0}) => {
  const h = 4 * g;
  const d = open ? 1 : -1;
  return (
    <g opacity={o} transform={swing ? `rotate(${swing * (open ? -1 : 1)} ${x} ${y + h})` : undefined}>
      <rect x={x - 5} y={y} width={10} height={h} fill={c} />
      <rect x={x + d * 14 - 1.5} y={y} width={3} height={h} fill={c} />
      <circle cx={x + d * 28} cy={y + 1.5 * g} r={5} fill={c} />
      <circle cx={x + d * 28} cy={y + 2.5 * g} r={5} fill={c} />
    </g>
  );
};
/** A final double bar (SVG). */
export const FinalBar: React.FC<{x: number; y: number; g?: number; o?: number; c?: string}> = ({x, y, g = 18, o = 1, c = C.slate}) => (
  <g opacity={o}><rect x={x - 16} y={y} width={3} height={4 * g} fill={c} /><rect x={x - 8} y={y} width={10} height={4 * g} fill={c} /></g>
);
/** A playhead: a vertical line with a small triangle cap (SVG). */
export const Playhead: React.FC<{x: number; y: number; h: number; o?: number; c?: string}> = ({x, y, h, o = 1, c = C.green}) => (
  <g opacity={o}>
    <line x1={x} y1={y} x2={x} y2={y + h} stroke={c} strokeWidth={4} />
    <polygon points={`${x - 10},${y - 14} ${x + 10},${y - 14} ${x},${y}`} fill={c} />
  </g>
);

// ---------------------------------------------------------------- tool roll (S1-2, S6-1)
/** A canvas tool roll on a bench (local box w×(h+80)). open 0..1 unrolls it upward from the roll at the bottom. */
export const ToolRoll: React.FC<{x: number; y: number; w?: number; h?: number; open: number; o?: number; names?: string[]; tag?: boolean; sc?: number}> = ({x, y, w = 500, h = 250, open, o = 1, names = ['gen', 'gen_range', 'gen_bool', 'fill'], tag = true, sc = 1}) => {
  const op = clamp01(open);
  const hh = h * op;
  const canvas = '#c9b48a';
  const units = names.map(n => n.length + 3), tot = units.reduce((a, b) => a + b, 0);
  const pws = units.map(u => (w - 40) * u / tot), pxs = pws.map((_, i) => pws.slice(0, i).reduce((a, b) => a + b, 0));
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h + 80, opacity: o, transform: `scale(${sc})`, transformOrigin: '0 100%'}}>
      {op > 0.01 ? (
        <div style={{position: 'absolute', left: 0, top: h - hh + 10, width: w, height: hh, background: `linear-gradient(180deg, ${canvas}, #b39c70)`, borderRadius: '12px 12px 0 0', overflow: 'hidden', border: `2px solid #8a7550`}}>
          {names.map((n, i) => { const pw = pws[i]; return (
            <div key={i} style={{position: 'absolute', left: 20 + pxs[i] + 6, top: 16, width: pw - 12, height: h - 40, borderRadius: 10, background: rgba('#7a6440', 0.45), border: `2px dashed ${rgba('#5a4628', 0.8)}`}}>
              <div style={{position: 'absolute', left: pw / 2 - 6 - 8, top: 22, width: 16, height: h - 140, borderRadius: 8, background: '#3b4250'}} />
              <div style={{position: 'absolute', left: pw / 2 - 6 - 30, top: 14, width: 60, height: 20, borderRadius: 6, background: '#3b4250'}} />
              <div style={{position: 'absolute', left: 0, right: 0, bottom: 10, textAlign: 'center', ...txt(22, 700, '#2a2116', true)}}>{n}</div>
            </div>
          ); })}
        </div>
      ) : null}
      {/* the roll itself, lying on the bench */}
      <div style={{position: 'absolute', left: 0, top: h, width: w, height: 70, borderRadius: 35, background: `linear-gradient(180deg, #d8c59c, ${canvas} 45%, #8e784f)`, border: `2px solid #8a7550`, boxShadow: '0 10px 20px rgba(0,0,0,0.4)'}}>
        <div style={{position: 'absolute', left: w * 0.62, top: -4, width: 30, height: 78, background: '#6b4a2c', borderRadius: 4}} />
      </div>
      {tag ? <div style={{position: 'absolute', left: w * 0.62 + 34, top: h + 16, padding: '2px 12px', borderRadius: 8, background: C.bg, border: `2px solid ${C.teal}`, ...txt(24, 700, C.teal, true)}}><span style={{color: C.violet}}>trait</span> Rng</div> : null}
    </div>
  );
};

// ---------------------------------------------------------------- dust sheet (S3-1, S6-1)
/** A sacking dust sheet draped over a w×h area (local). drop 0..1 lowers it. */
export const SheetShape: React.FC<{w: number; h: number; drop?: number; flat?: boolean}> = ({w, h, drop = 1, flat}) => {
  const d = clamp01(drop);
  const top = lerp(-h * 0.9, 0, d);
  return (
    <svg width={w} height={h + 30} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      <path d={`M${w * 0.06},${top + 18} Q${w * 0.5},${top - 14} ${w * 0.94},${top + 18} L${w},${top + h + 6} Q${w * 0.84},${top + h - 10} ${w * 0.7},${top + h + 14} Q${w * 0.52},${top + h - 6} ${w * 0.36},${top + h + 16} Q${w * 0.18},${top + h - 8} 0,${top + h + 8} Z`}
        fill={flat ? '#7e7564' : '#a69a80'} stroke="#5d5545" strokeWidth={3} />
      <path d={`M${w * 0.3},${top + 20} Q${w * 0.28},${top + h * 0.5} ${w * 0.36},${top + h + 10}`} fill="none" stroke={rgba('#000000', 0.18)} strokeWidth={6} />
      <path d={`M${w * 0.66},${top + 18} Q${w * 0.7},${top + h * 0.5} ${w * 0.7},${top + h + 8}`} fill="none" stroke={rgba('#000000', 0.18)} strokeWidth={6} />
    </svg>
  );
};

/** A name tag standing on the bench: name: Type. */
export const NameTag: React.FC<{name: string; ty: string; c: string; s?: number; style?: React.CSSProperties}> = ({name, ty, c, s = 34, style}) => (
  <div style={{display: 'inline-block', padding: `${s * 0.35}px ${s * 0.6}px`, borderRadius: 14, background: `linear-gradient(180deg, ${rgba(c, 0.22)}, ${rgba(c, 0.1)})`, border: `3px solid ${c}`, boxShadow: '0 12px 26px rgba(0,0,0,0.45)', ...txt(s, 700, C.text, true), ...style}}>
    {name}: <span style={{color: c}}>{ty}</span>
  </div>
);
