// Motifs for "One Neuron, One Line": maths text, the unit, the signal arm, the update card, the unit square,
// the railway line with signals, and plot helpers. Everything is drawn from data.json or from the outline's numbers.
import React from 'react';
import {C, FONT, MONO, rgba, useS, interpolate, CL} from './kit';
import RAW from './data.json';

type K = string | number;
export const DATA = RAW as {C1: number[][]; C2: number[][]; W: number[][]; pt: number[]; wrong: number[]; acc: number};
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const mix = (a: number[], b: number[], t: number) => a.map((v, i) => lerp(v, b[i], t));

// ---------------------------------------------------------------- maths text
/** Inline maths: `_x` or `_{xy}` is a real subscript, `^x` or `^{xy}` a real superscript. */
export const fm = (s: string): React.ReactNode => {
  const out: React.ReactNode[] = [];
  let buf = '', i = 0, k = 0;
  const flush = () => { if (buf) { out.push(buf); buf = ''; } };
  while (i < s.length) {
    const ch = s[i];
    if ((ch === '_' || ch === '^') && i + 1 < s.length) {
      flush();
      let arg: string;
      if (s[i + 1] === '{') { const j = s.indexOf('}', i + 2); arg = s.slice(i + 2, j); i = j + 1; } else { arg = s[i + 1]; i += 2; }
      out.push(ch === '_'
        ? <sub key={k++} style={{fontSize: '0.64em', verticalAlign: '-0.34em', lineHeight: 0}}>{arg}</sub>
        : <sup key={k++} style={{fontSize: '0.64em', verticalAlign: '0.6em', lineHeight: 0}}>{arg}</sup>);
    } else { buf += ch; i++; }
  }
  flush();
  return <>{out}</>;
};
/** Coloured inline maths. */
export const cm = (s: string, c: string) => <span style={{color: c}}>{fm(s)}</span>;
/** A stacked fraction. */
export const Fr: React.FC<{n: React.ReactNode; d: React.ReactNode; s?: number; c?: string}> = ({n, d, s, c}) => (
  <span style={{display: 'inline-flex', flexDirection: 'column', alignItems: 'center', verticalAlign: 'middle', fontSize: s ? s : '0.9em', lineHeight: 1.12, margin: '0 0.16em', color: c}}>
    <span style={{padding: '0 0.12em'}}>{n}</span>
    <span style={{alignSelf: 'stretch', height: 2.5, background: 'currentColor', margin: '0.08em 0'}} />
    <span style={{padding: '0 0.12em'}}>{d}</span>
  </span>
);
/** 1/2 as a stacked fraction. */
export const Half: React.FC<{c?: string}> = ({c}) => <Fr n="1" d="2" c={c} />;

/** A label placed by an anchor point. a: l (left-middle), c (centre), r (right-middle). Fades in on a key. */
export const Lab: React.FC<{x: number; y: number; a?: 'l' | 'c' | 'r'; s?: number; c?: string; w?: number; mono?: boolean; at?: K; d?: number; out?: K; o?: number; bold?: number; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, a = 'l', s = 30, c = C.text, w, mono, at, d = 0, out, o = 1, bold = 600, style, children}) => {
    const S = useS();
    if (at !== undefined && !S.on(at, d)) return null;
    const p = at !== undefined ? S.ease(at, 12, d) : 1;
    const q = out !== undefined ? 1 - S.lin(out, 10) : 1;
    if (p * q * o <= 0.001) return null;
    const tx = a === 'c' ? -50 : a === 'r' ? -100 : 0;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, transform: `translate(${tx}%, -50%) translateY(${(1 - p) * 14}px)`, opacity: p * q * o, fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: bold, color: c, whiteSpace: w ? undefined : 'nowrap', lineHeight: 1.22, textAlign: a === 'c' ? 'center' : a === 'r' ? 'right' : 'left', ...style}}>{children}</div>
    );
  };

/** A small tag for anything drawn for the video (illustration, for example, one simulation): 24 px. */
export const Tagl: React.FC<{x: number; y: number; t?: string; at?: K; d?: number; a?: 'l' | 'r'; o?: number}> = ({x, y, t = 'illustration', at, d = 0, a = 'l', o = 1}) => {
  const S = useS();
  if (at !== undefined && !S.on(at, d)) return null;
  const p = (at !== undefined ? S.lin(at, 12, d) : 1) * o;
  return <div style={{position: 'absolute', left: x, top: y, transform: a === 'r' ? 'translateX(-100%)' : undefined, opacity: p, fontFamily: FONT, fontSize: 24, fontStyle: 'italic', fontWeight: 600, color: C.dim, border: `1.5px solid ${rgba(C.dim, 0.45)}`, borderRadius: 8, padding: '1px 12px', whiteSpace: 'nowrap'}}>{t}</div>;
};

// ---------------------------------------------------------------- the signal arm (recurring element 2)
/** A railway semaphore at (x, y) = the arm's pivot. v: 0 lowered (flat) .. 1 raised (50°). pins: opacity of the two stop-pins. */
export const Arm: React.FC<{x: number; y: number; v: number; pins?: number; s?: number; o?: number; post?: number}> = ({x, y, v, pins = 1, s = 1, o = 1, post = 150}) => {
  const L = 120 * s, ang = -50 * clamp01(v);
  const pr = 34 * s;
  const pin = (a: number) => [x + Math.cos(a * Math.PI / 180) * (pr + 16 * s), y + Math.sin(a * Math.PI / 180) * (pr + 16 * s)];
  const [p1x, p1y] = pin(8), [p2x, p2y] = pin(-58);
  return (
    <g opacity={o}>
      <line x1={x} y1={y - 16 * s} x2={x} y2={y + post * s} stroke={C.slate} strokeWidth={8 * s} strokeLinecap="round" />
      <line x1={x - 34 * s} y1={y + post * s} x2={x + 34 * s} y2={y + post * s} stroke={C.slate} strokeWidth={6 * s} strokeLinecap="round" />
      <g transform={`rotate(${ang} ${x} ${y})`}>
        <rect x={x} y={y - 13 * s} width={L} height={26 * s} rx={5 * s} fill={C.paper} />
        <rect x={x + L * 0.62} y={y - 13 * s} width={L * 0.16} height={26 * s} fill={C.bg} />
      </g>
      <circle cx={x} cy={y} r={9 * s} fill={C.bg} stroke={C.slate} strokeWidth={4 * s} />
      {pins > 0.01 ? <g opacity={pins}>
        <circle cx={p1x} cy={p1y} r={6 * s} fill={C.slate} />
        <circle cx={p2x} cy={p2y} r={6 * s} fill={C.slate} />
      </g> : null}
    </g>
  );
};

// ---------------------------------------------------------------- the unit (recurring element 1)
export type UIn = {y: number; lab?: React.ReactNode; c?: string; at?: K; d?: number; w?: React.ReactNode; wAt?: K; wd?: number; wo?: number; wLift?: number; o?: number; dx?: number; wt?: number; lo?: number};
/** Input circles on the left (x = ix), wires with weight labels, one violet Σ circle at (cx, cy), an output wire to ox. */
export const Unit: React.FC<{ix: number; cx: number; cy: number; ox?: number; r?: number; ir?: number; ins: UIn[]; at?: K; sigma?: React.ReactNode; ws?: number; ls?: number; o?: number}> =
  ({ix, cx, cy, ox, r = 62, ir = 40, ins, at = 0, sigma = 'Σ', ws = 30, ls = 34, o = 1}) => {
    const S = useS();
    const ap = S.ease(at, 14);
    if (!S.on(at)) return null;
    return (
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: o}}>
        <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          {ins.map((n, i) => {
            const a = n.at ?? at; if (!S.on(a, n.d || 0)) return null;
            const p = S.ease(a, 14, n.d || 0) * (n.o ?? 1);
            const x0 = ix + (n.dx || 0) + ir, dx = cx - x0, dy = cy - n.y, L = Math.hypot(dx, dy);
            const x1 = cx - (dx / L) * r, y1 = cy - (dy / L) * r;
            return <line key={i} x1={x0} y1={n.y} x2={x0 + (x1 - x0) * p} y2={n.y + (y1 - n.y) * p} stroke={rgba(n.c || C.blue, 0.55)} strokeWidth={4} opacity={(n.o ?? 1) * (n.lo ?? 1)} />;
          })}
          {ox ? <line x1={cx + r} y1={cy} x2={cx + r + (ox - cx - r) * ap} y2={cy} stroke={rgba(C.violet, 0.7)} strokeWidth={5} /> : null}
          <circle cx={cx} cy={cy} r={r * (0.6 + 0.4 * ap)} fill={rgba(C.violet, 0.16)} stroke={C.violet} strokeWidth={5} opacity={ap} />
          {ins.map((n, i) => {
            const a = n.at ?? at; if (!S.on(a, n.d || 0)) return null;
            const p = S.sp(a, n.d || 0);
            const col = n.c || C.blue;
            return <circle key={i} cx={ix + (n.dx || 0)} cy={n.y} r={ir * Math.min(1, 0.5 + 0.5 * p)} fill={rgba(col, 0.16)} stroke={col} strokeWidth={4} opacity={Math.min(1, p * 1.5) * (n.o ?? 1)} />;
          })}
        </svg>
        <Lab x={cx} y={cy} a="c" s={r * 0.8} c={C.violet} bold={700} o={ap}>{sigma}</Lab>
        {ins.map((n, i) => {
          const a = n.at ?? at;
          return n.lab !== undefined ? <Lab key={'l' + i} x={ix + (n.dx || 0)} y={n.y} a="c" s={ls} mono c={n.c || C.blue} bold={700} at={a} d={n.d || 0} o={n.o ?? 1}>{n.lab}</Lab> : null;
        })}
        {ins.map((n, i) => {
          if (n.w === undefined) return null;
          const t = n.wt ?? 0.42;
          const x0 = ix + (n.dx || 0) + ir, px = x0 + (cx - x0) * t, py = n.y + (cy - n.y) * t;
          return <Lab key={'w' + i} x={px} y={py - 30 - (n.wLift || 0)} a="c" s={ws} mono c={C.gold} bold={700} at={n.wAt ?? n.at ?? at} d={n.wd || 0} o={n.wo ?? 1}>{n.w}</Lab>;
        })}
      </div>
    );
  };

// ---------------------------------------------------------------- the update card (recurring element 3)
/** Δwⱼ = η (r − y) xⱼ with labels under its factors. lab: opacities of the three labels. */
export const UpdCard: React.FC<{x: number; y: number; s?: number; lab?: number[]; err?: React.ReactNode; idx?: number; glow?: number; o?: number; w?: number}> = ({x, y, s = 44, lab = [1, 1, 1], err, idx = 0, glow = 0, o = 1, w}) => {
  const col = (t: React.ReactNode, c: string, l: string, lo: number) => (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <div style={{fontFamily: MONO, fontSize: s, fontWeight: 700, color: c, whiteSpace: 'nowrap', lineHeight: 1.2}}>{t}</div>
      <div style={{opacity: lo, alignSelf: 'stretch', margin: '6px 6px 0', height: 10, borderLeft: `2.5px solid ${rgba(c, 0.7)}`, borderRight: `2.5px solid ${rgba(c, 0.7)}`, borderBottom: `2.5px solid ${rgba(c, 0.7)}`, borderRadius: '0 0 6px 6px'}} />
      <div style={{opacity: lo, fontFamily: FONT, fontSize: Math.max(24, s * 0.56), fontWeight: 600, color: c, marginTop: 4, whiteSpace: 'nowrap'}}>{l}</div>
    </div>
  );
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, boxSizing: 'border-box', padding: '18px 30px 16px', borderRadius: 22, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2.5px solid ${rgba(C.violet, 0.45 + 0.5 * glow)}`, boxShadow: `0 18px 44px rgba(0,0,0,0.45), 0 0 ${40 * glow}px ${rgba(C.violet, 0.45 * glow)}`}}>
      <div style={{display: 'flex', alignItems: 'flex-start', gap: s * 0.34, justifyContent: 'center'}}>
        <div style={{fontFamily: MONO, fontSize: s, fontWeight: 700, color: C.text, whiteSpace: 'nowrap', lineHeight: 1.2}}>{fm('Δw_j')} =</div>
        {col('η', C.gold, 'learning factor', lab[0])}
        {col(err ?? '(r − y)', C.cyan, 'error', lab[1])}
        {col(fm('x_j'), C.blue, 'input', lab[2])}
      </div>
      {idx > 0.001 ? <div style={{opacity: idx, marginTop: 10, textAlign: 'center', fontFamily: MONO, fontSize: s * 0.72, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>
        {fm('Δw_{ij}')} = {cm('η', C.gold)} {cm('(r_i − y_i)', C.cyan)} {cm('x_j', C.blue)}
      </div> : null}
    </div>
  );
};

// ---------------------------------------------------------------- the unit square (recurring element 4)
export const CORNERS: [number, number][] = [[0, 0], [0, 1], [1, 0], [1, 1]];
/** Projection of the square: (x1, x2, z) to the screen. t = 0 flat (x2 up), t = 1 oblique ground plane. */
export const sqProj = (ox: number, oy: number, L: number, t: number, Hz = 120) => (x1: number, x2: number, z = 0): [number, number] =>
  [ox + x1 * L + x2 * L * 0.5 * t, oy - x2 * L * (1 - 0.62 * t) - z * Hz * t];
/** The square's frame, axes and four corners. fill(i): 0 hollow .. 1 filled (gold). */
export const Square: React.FC<{ox: number; oy: number; L: number; t?: number; fill?: (i: number) => number; o?: number; axes?: boolean; cr?: number; ring?: (i: number) => number; ringC?: string; pulse?: (i: number) => number; lab?: boolean}> =
  ({ox, oy, L, t = 0, fill = () => 0, o = 1, axes = true, cr = 22, ring = () => 0, ringC = C.red, pulse = () => 0, lab = true}) => {
    const P = sqProj(ox, oy, L, t);
    const poly = CORNERS.map(([a, b]) => P(a, b));
    const [p00, p01, p10, p11] = poly;
    return (
      <g opacity={o}>
        <polygon points={[p00, p10, p11, p01].map(p => p.join(',')).join(' ')} fill={rgba(C.slate, 0.05)} stroke={rgba(C.slate, 0.55)} strokeWidth={3} />
        {axes ? <>
          <line x1={P(-0.18, 0)[0]} y1={P(-0.18, 0)[1]} x2={P(1.25, 0)[0]} y2={P(1.25, 0)[1]} stroke={C.dim} strokeWidth={2.5} />
          <line x1={P(0, -0.18)[0]} y1={P(0, -0.18)[1]} x2={P(0, 1.25)[0]} y2={P(0, 1.25)[1]} stroke={C.dim} strokeWidth={2.5} />
        </> : null}
        {CORNERS.map(([a, b], i) => {
          const [x, y] = P(a, b), f = fill(i), pu = pulse(i), rr = cr * (1 + 0.35 * pu);
          return (
            <g key={i}>
              {pu > 0.01 ? <circle cx={x} cy={y} r={rr + 16} fill="none" stroke={rgba(f > 0.5 ? C.gold : C.paper, 0.6 * pu)} strokeWidth={4} /> : null}
              <circle cx={x} cy={y} r={rr} fill={f > 0.01 ? rgba(C.gold, f) : C.bg} stroke={f > 0.5 ? C.gold : C.paper} strokeWidth={4} />
              {ring(i) > 0.01 ? <circle cx={x} cy={y} r={cr + 13} fill="none" stroke={ringC} strokeWidth={5} opacity={ring(i)} /> : null}
            </g>
          );
        })}
      </g>
    );
  };
/** Axis names and corner coordinates for a flat square (HTML, so subscripts are real). */
export const SquareLabels: React.FC<{ox: number; oy: number; L: number; o?: number; coords?: boolean; t?: number}> = ({ox, oy, L, o = 1, coords = true, t = 0}) => {
  const P = sqProj(ox, oy, L, t);
  const [ax, ay] = P(1.3, 0), [bx, by] = P(0, 1.3);
  return (
    <>
      <Lab x={ax + 6} y={ay} s={30} mono c={C.blue} o={o}>{fm('x_1')}</Lab>
      <Lab x={bx} y={by - 22} a="c" s={30} mono c={C.blue} o={o}>{fm('x_2')}</Lab>
      {coords ? CORNERS.map(([a, b], i) => {
        const [x, y] = P(a, b);
        return <Lab key={i} x={x + (a ? 34 : -34)} y={y + (b ? -34 : 36)} a={a ? 'l' : 'r'} s={24} mono c={C.dim} o={o * (1 - t)}>({a}, {b})</Lab>;
      }) : null}
    </>
  );
};

/** A truth table: rows (x1, x2) and output columns. rowsP: opacity of the rows; cols: extra columns with values and opacity. */
export const Truth: React.FC<{x: number; y: number; rowsP?: number; cols: {h: React.ReactNode; v: (string | number)[]; p: number; c?: string}[]; rh?: number; s?: number; hl?: (i: number) => number}> =
  ({x, y, rowsP = 1, cols, rh = 66, s = 34, hl = () => 0}) => {
    const cw = 92;
    const cell = (t: React.ReactNode, c: string, w = cw, o = 1) => <div style={{width: w, textAlign: 'center', fontFamily: MONO, fontSize: s, fontWeight: 700, color: c, opacity: o}}>{t}</div>;
    return (
      <div style={{position: 'absolute', left: x, top: y, opacity: rowsP > 0 ? 1 : 0}}>
        <div style={{display: 'flex', height: rh, alignItems: 'center', borderBottom: `2px solid ${C.line}`, opacity: rowsP}}>
          {cell(fm('x_1'), C.blue)}{cell(fm('x_2'), C.blue)}
          {cols.map((c, k) => <div key={k} style={{opacity: c.p, borderLeft: k === 0 ? `2px solid ${C.line}` : undefined}}>{cell(c.h, c.c || C.violet, c.h && String(c.h).length > 2 ? 140 : cw)}</div>)}
        </div>
        {CORNERS.map(([a, b], i) => (
          <div key={i} style={{display: 'flex', height: rh, alignItems: 'center', opacity: rowsP, background: hl(i) > 0.01 ? rgba(C.gold, 0.14 * hl(i)) : undefined, borderRadius: 8}}>
            {cell(a, C.text)}{cell(b, C.text)}
            {cols.map((c, k) => <div key={k} style={{opacity: c.p, borderLeft: k === 0 ? `2px solid ${C.line}` : undefined}}>{cell(c.v[i], String(c.v[i]) === '1' ? C.gold : C.paper, c.h && String(c.h).length > 2 ? 140 : cw)}</div>)}
          </div>
        ))}
      </div>
    );
  };

// ---------------------------------------------------------------- the railway line with signals (S0-2, S5-2)
/** A single track at height y from x0 to x1 with a buffer stop at x1, signals at xs (lamp colours), and a branch through points at bx. */
export const Track: React.FC<{y: number; x0?: number; x1?: number; p?: number; sig: {x: number; o: number; green: number}[]; bx: number; branch: number; solid?: number; thrown?: number; buffer?: number}> =
  ({y, x0 = 100, x1 = 1800, p = 1, sig, bx, branch, solid = 0, thrown = 0, buffer = 1}) => {
    const xe = x0 + (x1 - x0) * p;
    const sl: React.ReactNode[] = [];
    for (let x = x0 + 10; x < xe - 6; x += 34) sl.push(<line key={x} x1={x} y1={y - 16} x2={x} y2={y + 16} stroke={rgba(C.slate, 0.45)} strokeWidth={4} />);
    // branch curve from the points at bx down to the right
    const bpath = `M${bx},${y} C${bx + 70},${y} ${bx + 110},${y + 110} ${bx + 200},${y + 140}`;
    return (
      <g>
        {sl}
        <line x1={x0} y1={y - 9} x2={xe} y2={y - 9} stroke={C.paper} strokeWidth={3} opacity={0.8} />
        <line x1={x0} y1={y + 9} x2={xe} y2={y + 9} stroke={C.paper} strokeWidth={3} opacity={0.8} />
        {buffer > 0.01 ? <g opacity={buffer}>
          <rect x={x1 - 4} y={y - 34} width={22} height={52} rx={4} fill={rgba(C.red, 0.3)} stroke={C.red} strokeWidth={3} />
          <line x1={x1 + 18} y1={y + 18} x2={x1 + 40} y2={y + 18} stroke={C.slate} strokeWidth={5} />
        </g> : null}
        {branch > 0.01 ? <path d={bpath} fill="none" stroke={solid > 0.5 ? C.green : C.paper} strokeWidth={solid > 0.5 ? 7 : 5} strokeDasharray={solid > 0.5 ? undefined : '16 12'} pathLength={1000} opacity={branch} /> : null}
        {branch > 0.01 ? <line x1={bx - 60} y1={y} x2={bx + 10} y2={y + 2 + 12 * thrown} stroke={thrown > 0.5 ? C.green : C.slate} strokeWidth={5} opacity={branch} /> : null}
        {sig.map((s, i) => s.o > 0.01 ? (
          <g key={i} opacity={s.o}>
            <line x1={s.x} y1={y - 20} x2={s.x} y2={y - 120} stroke={C.slate} strokeWidth={6} />
            <rect x={s.x - 22} y={y - 186} width={44} height={74} rx={12} fill="#0d0f13" stroke={C.slate} strokeWidth={3} />
            <circle cx={s.x} cy={y - 166} r={13} fill={s.green > 0.5 ? rgba(C.green, 0.25) : C.red} opacity={s.green > 0.5 ? 0.5 : 1} />
            <circle cx={s.x} cy={y - 132} r={13} fill={s.green > 0.5 ? C.green : rgba(C.green, 0.18)} />
            {s.green > 0.5 ? <circle cx={s.x} cy={y - 132} r={24} fill={rgba(C.green, 0.25)} /> : <circle cx={s.x} cy={y - 166} r={24} fill={rgba(C.red, 0.22)} />}
          </g>
        ) : null)}
      </g>
    );
  };

// ---------------------------------------------------------------- plots
export type Ax = {x0: number; x1: number; y0: number; y1: number; X0: number; X1: number; Y0: number; Y1: number};
/** Maps data to pixels: X in [X0, X1] to [x0, x1], Y in [Y0, Y1] to [y0 (bottom), y1 (top)]. */
export const ax = (a: Ax) => ({
  px: (v: number) => a.x0 + ((v - a.X0) / (a.X1 - a.X0)) * (a.x1 - a.x0),
  py: (v: number) => a.y0 - ((v - a.Y0) / (a.Y1 - a.Y0)) * (a.y0 - a.y1),
});
/** The decision line wᵀx = 0 clipped to a rectangle in data coordinates; returns two points or null. */
export const lineClip = (w: number[], X0: number, X1: number, Y0: number, Y1: number): [number, number][] | null => {
  const [w0, w1, w2] = w;
  const pts: [number, number][] = [];
  const add = (x: number, y: number) => { if (x >= X0 - 1e-9 && x <= X1 + 1e-9 && y >= Y0 - 1e-9 && y <= Y1 + 1e-9) pts.push([x, y]); };
  if (Math.abs(w2) > 1e-9) { add(X0, -(w0 + w1 * X0) / w2); add(X1, -(w0 + w1 * X1) / w2); }
  if (Math.abs(w1) > 1e-9) { add(-(w0 + w2 * Y0) / w1, Y0); add(-(w0 + w2 * Y1) / w1, Y1); }
  if (pts.length < 2) return null;
  pts.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  return [pts[0], pts[pts.length - 1]];
};
/** The part of a rectangle on the positive side (sign = 1) of wᵀx = 0, as a polygon in data coordinates. */
export const halfPlane = (w: number[], X0: number, X1: number, Y0: number, Y1: number, sign = 1): [number, number][] => {
  const poly: [number, number][] = [[X0, Y0], [X1, Y0], [X1, Y1], [X0, Y1]];
  const f = (p: [number, number]) => sign * (w[0] + w[1] * p[0] + w[2] * p[1]);
  const out: [number, number][] = [];
  for (let i = 0; i < 4; i++) {
    const a = poly[i], b = poly[(i + 1) % 4], fa = f(a), fb = f(b);
    if (fa >= 0) out.push(a);
    if ((fa >= 0) !== (fb >= 0)) { const t = fa / (fa - fb); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); }
  }
  return out;
};
export const sig = (a: number) => 1 / (1 + Math.exp(-a));

/** The sample: gold C₁ and blue C₂ points. */
export const Points: React.FC<{px: (v: number) => number; py: (v: number) => number; o?: number; r?: number; only?: 1 | 2; ring?: (cls: 1 | 2, i: number) => number; show?: (k: number) => number}> = ({px, py, o = 1, r = 9, only, ring, show}) => (
  <g opacity={o}>
    {only !== 1 ? DATA.C2.map(([a, b], i) => <g key={'b' + i} opacity={show ? show(i) : 1}>
      <circle cx={px(a)} cy={py(b)} r={r} fill={rgba(C.blue, 0.85)} stroke={C.bg} strokeWidth={2} />
      {ring && ring(2, i) > 0.01 ? <circle cx={px(a)} cy={py(b)} r={r + 8} fill="none" stroke={C.red} strokeWidth={3.5} opacity={ring(2, i)} /> : null}
    </g>) : null}
    {only !== 2 ? DATA.C1.map(([a, b], i) => <g key={'g' + i} opacity={show ? show(25 + i) : 1}>
      <circle cx={px(a)} cy={py(b)} r={r} fill={rgba(C.gold, 0.9)} stroke={C.bg} strokeWidth={2} />
      {ring && ring(1, i) > 0.01 ? <circle cx={px(a)} cy={py(b)} r={r + 8} fill="none" stroke={C.red} strokeWidth={3.5} opacity={ring(1, i)} /> : null}
    </g>) : null}
  </g>
);

/** A simple path from a list of points. */
export const pth = (pts: [number, number][]) => pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join('');
/** Check and cross marks. */
export const Tick: React.FC<{x: number; y: number; s?: number; c?: string; o?: number}> = ({x, y, s = 1, c = C.green, o = 1}) => (
  <path d={`M${x - 14 * s},${y} L${x - 4 * s},${y + 11 * s} L${x + 16 * s},${y - 13 * s}`} fill="none" stroke={c} strokeWidth={6 * s} strokeLinecap="round" strokeLinejoin="round" opacity={o} />
);
export const Cross: React.FC<{x: number; y: number; s?: number; c?: string; o?: number}> = ({x, y, s = 1, c = C.red, o = 1}) => (
  <g opacity={o} stroke={c} strokeWidth={6 * s} strokeLinecap="round">
    <line x1={x - 13 * s} y1={y - 13 * s} x2={x + 13 * s} y2={y + 13 * s} />
    <line x1={x + 13 * s} y1={y - 13 * s} x2={x - 13 * s} y2={y + 13 * s} />
  </g>
);
export {interpolate, CL};
