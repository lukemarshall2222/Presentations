import React from 'react';
import {C, FONT, MONO, In, Node, Arrow, Svg, T, rgba, useS} from '../kit';

type K = string | number;

/** A small top-view robot. */
export const Bot: React.FC<{x: number; y: number; s?: number; color?: string; rot?: number}> = ({x, y, s = 1, color = C.blue, rot = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-34} y={-30} width={14} height={22} rx={5} fill={C.slate} />
    <rect x={-34} y={8} width={14} height={22} rx={5} fill={C.slate} />
    <rect x={-30} y={-24} width={60} height={48} rx={16} fill={rgba(color, 0.35)} stroke={color} strokeWidth={4} />
    <circle cx={16} cy={0} r={6} fill={color} />
  </g>
);

/** A green tick (or red cross) that pops on a cue. */
export const Tick: React.FC<{x: number; y: number; at?: K; d?: number; size?: number; bad?: boolean}> = ({x, y, at = 0, d = 0, size = 44, bad}) => {
  const S = useS();
  const s = S.sp(at, d, {damping: 10, stiffness: 180});
  if (S.f < S.at(at, d)) return null;
  const col = bad ? C.red : C.green;
  return (
    <div style={{position: 'absolute', left: x - size / 2, top: y - size / 2, width: size, height: size, borderRadius: size, background: col, transform: `scale(${s})`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 6px 16px rgba(0,0,0,0.4)'}}>
      <svg width={size * 0.6} height={size * 0.6} viewBox="0 0 24 24">
        {bad ? <path d="M5 5 L19 19 M19 5 L5 19" stroke={C.bg} strokeWidth={4.5} strokeLinecap="round" /> : <path d="M4 13 L10 19 L20 6" fill="none" stroke={C.bg} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />}
      </svg>
    </div>
  );
};

type CapProps = {
  x: number; y: number; name: string; comp?: string; input?: string; output?: string; inTat?: React.ReactNode; outTat?: React.ReactNode; cons?: React.ReactNode;
  scale?: number; ring?: K; aCap?: K; aIO?: K; aIn?: K; aOut?: K; aComp?: K; aCons?: K; aTat?: K; aInTat?: K; aOutTat?: K;
};
/** The capability-card motif. Bounding box 1000 x 470 from (x, y). */
export const CapCard: React.FC<CapProps> = ({x, y, name, comp, input, output, inTat, outTat, cons, scale = 1, ring, aCap = 0, aIO = 0, aIn, aOut, aComp = 0, aCons = 0, aTat = 0, aInTat, aOutTat}) => {
  const ai = aIn ?? aIO, ao = aOut ?? aIO, ait = aInTat ?? aTat, aot = aOutTat ?? aTat;
  const tag = (k: string) => <div style={{position: 'absolute', left: 14, top: -15, fontFamily: FONT, fontSize: 19, fontWeight: 700, letterSpacing: 1.2, textTransform: 'uppercase', color: C.dim, background: C.bg, padding: '0 8px', borderRadius: 6}}>{k}</div>;
  const S = useS();
  const rs = ring !== undefined ? S.sp(ring) : 0;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `scale(${scale})`, transformOrigin: `${x}px ${y}px`}}>
      {ring !== undefined && S.on(ring) ? <div style={{position: 'absolute', left: x + 332, top: y + 132, width: 336, height: 186, borderRadius: 26, border: `5px dashed ${C.gold}`, boxSizing: 'border-box', opacity: Math.min(1, rs * 1.5), transform: `scale(${1.2 - 0.2 * rs})`}} /> : null}
      <Svg>
        {input ? <Arrow x1={x + 244} y1={y + 225} x2={x + 346} y2={y + 225} at={ai} d={6} /> : null}
        {output ? <Arrow x1={x + 654} y1={y + 225} x2={x + 756} y2={y + 225} at={ao} d={10} /> : null}
        {comp ? <Arrow x1={x + 500} y1={y + 148} x2={x + 500} y2={y + 92} at={aComp} d={4} color={C.slate} w={4} /> : null}
        {cons ? <Arrow x1={x + 500} y1={y + 302} x2={x + 500} y2={y + 352} at={aCons} d={4} color={C.amber} w={4} head={false} dash /> : null}
        {inTat ? <Arrow x1={x + 120} y1={y + 282} x2={x + 120} y2={y + 332} at={ait} d={4} color={C.gold} w={4} head={false} /> : null}
        {outTat ? <Arrow x1={x + 880} y1={y + 282} x2={x + 880} y2={y + 332} at={aot} d={4} color={C.gold} w={4} head={false} /> : null}
      </Svg>
      {comp ? <In at={aComp} x={x + 360} y={y} w={280} h={90} from="down"><Node color={C.slate} s={32}>{comp}</Node>{tag('component')}</In> : null}
      <In at={aCap} x={x + 350} y={y + 150} w={300} h={150} from="pop"><Node color={C.blue} s={42}>{name}</Node>{tag('capability')}</In>
      {input ? <In at={ai} x={x} y={y + 170} w={240} h={110} from="left"><Node color={C.teal} s={32}>{input}</Node>{tag('data in')}</In> : null}
      {output ? <In at={ao} d={4} x={x + 760} y={y + 170} w={240} h={110} from="right"><Node color={C.teal} s={32}>{output}</Node>{tag('data out')}</In> : null}
      {inTat ? <In at={ait} x={x - 30} y={y + 334} w={300}><Node color={C.gold} soft s={26} style={{padding: '14px 12px'}}>{inTat}</Node>{tag('tatum')}</In> : null}
      {outTat ? <In at={aot} d={3} x={x + 730} y={y + 334} w={300}><Node color={C.gold} soft s={26} style={{padding: '14px 12px'}}>{outTat}</Node>{tag('tatum')}</In> : null}
      {cons ? <In at={aCons} x={x + 330} y={y + 354} w={340}><Node color={C.amber} soft s={26} style={{padding: '14px 12px'}}>{cons}</Node>{tag('constraint')}</In> : null}
    </div>
  );
};

/** Axes for a schematic plot. Children draw in pixel space using the returned mappers. */
export const plot = (x: number, y: number, w: number, h: number, xr: [number, number], yr: [number, number]) => ({
  X: (v: number) => x + ((v - xr[0]) / (xr[1] - xr[0])) * w,
  Y: (v: number) => y + h - ((v - yr[0]) / (yr[1] - yr[0])) * h,
  x, y, w, h,
});
export const Axes: React.FC<{p: ReturnType<typeof plot>; xl: string; yl: string; xt?: number[]; yt?: number[]; dp?: number; xdp?: number; at?: K}> = ({p, xl, yl, xt = [], yt = [], dp = 1, xdp, at = 0}) => {
  const S = useS();
  const o = S.lin(at, 10);
  if (o <= 0) return null;
  return (
    <g opacity={o}>
      <rect x={p.x} y={p.y} width={p.w} height={p.h} rx={14} fill={rgba('#000000', 0.25)} stroke={C.line} strokeWidth={2} />
      {yt.map(t => (
        <g key={'y' + t}>
          <line x1={p.x} y1={p.Y(t)} x2={p.x + p.w} y2={p.Y(t)} stroke={rgba('#ffffff', 0.07)} strokeWidth={2} />
          <text x={p.x - 14} y={p.Y(t) + 9} textAnchor="end" fill={C.dim} fontFamily={MONO} fontSize={24}>{t.toFixed(dp)}</text>
        </g>
      ))}
      {xt.map(t => <text key={'x' + t} x={p.X(t)} y={p.y + p.h + 34} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={24}>{t.toFixed(xdp ?? dp)}</text>)}
      <text x={p.x + p.w / 2} y={p.y + p.h + 76} textAnchor="middle" fill={C.text} fontFamily={FONT} fontWeight={600} fontSize={28}>{xl}</text>
      <text transform={`translate(${p.x - 88},${p.y + p.h / 2}) rotate(-90)`} textAnchor="middle" fill={C.text} fontFamily={FONT} fontWeight={600} fontSize={28}>{yl}</text>
      <text x={p.x + p.w - 14} y={p.y + 30} textAnchor="end" fill={rgba('#ffffff', 0.35)} fontFamily={FONT} fontSize={22} fontStyle="italic">schematic</text>
    </g>
  );
};

/** A back-and-forth sweep path in a room. drift bends it the way small movement errors do. */
export const lawnPath = (x: number, y: number, w: number, h: number, lanes: number, kd = 1, kth = 1) => {
  // drive the plan the way the robot would: each leg is kd of its command, each turn kth of 90 degrees
  const pts: [number, number][] = [];
  const lw = w / lanes;
  let px = x + lw / 2, py = y + h - 12, hd = 0; // heading in degrees, 0 = up the page
  pts.push([px, py]);
  const go = (len: number) => { px += Math.sin((hd * Math.PI) / 180) * len * kd; py -= Math.cos((hd * Math.PI) / 180) * len * kd; pts.push([px, py]); };
  for (let i = 0; i < lanes; i++) {
    go(h - 24);
    if (i === lanes - 1) break;
    const dir = i % 2 === 0 ? 1 : -1;
    hd += dir * 90 * kth; go(lw); hd += dir * 90 * kth;
  }
  return pts;
};
export const Path: React.FC<{pts: [number, number][]; at?: K; d?: number; dur?: number; color?: string; w?: number; opacity?: number}> = ({pts, at = 0, d = 0, dur = 60, color = C.teal, w = 10, opacity = 1}) => {
  const S = useS();
  const p = S.ease(at, dur, d);
  if (p <= 0) return null;
  let len = 0;
  for (let i = 1; i < pts.length; i++) len += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  return <path d={'M' + pts.map(q => q.join(',')).join(' L')} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${len} ${len}`} strokeDashoffset={len * (1 - p)} opacity={opacity} />;
};

export const Formula: React.FC<{s?: number; c?: string; children?: React.ReactNode; style?: React.CSSProperties}> = ({s = 48, c = C.text, children, style}) => (
  <T mono s={s} w={500} c={c} style={{whiteSpace: 'nowrap', ...style}}>{children}</T>
);
export const sub = (t: React.ReactNode) => <sub style={{fontSize: '0.62em', verticalAlign: 'baseline', position: 'relative', top: '0.32em'}}>{t}</sub>;
