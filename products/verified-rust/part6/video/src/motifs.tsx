// The recurring pieces of "Ownership You Can't See": the key card (a tracked token), the steel strongbox
// (an invariant), the vault door of an InvCell, the one-call timeline, the envelope (an atomic update),
// coins (invariant credits), hands, the experimental tag, the gold question and one-line messages.
// Everything is placed in the 1920×1080 frame; every timing prop is a useS() key.
import React from 'react';
import {interpolate} from 'remotion';
import {C, M, FONT, MONO, rgba, useS, CL} from './kit';

type K = string | number;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const GOLD = C.gold, TEAL = C.teal, LIL = C.violet, BLUE = C.blue;
export const BRASS = '#c9a45c';

export const txt = (s: number, w = 600, c: string = C.text): React.CSSProperties => ({fontFamily: FONT, fontSize: s, fontWeight: w, color: c});
export const mono = (s: number, c: string = C.text, w = 600): React.CSSProperties => ({fontFamily: MONO, fontSize: s, fontWeight: w, color: c, whiteSpace: 'pre'});

/** Absolutely placed text. */
export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; w?: number; mn?: boolean; o?: number; width?: number; center?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, s = 28, c = C.text, w = 600, mn, o = 1, width, center, style, children}) => o <= 0 ? null : (
    <div style={{position: 'absolute', left: x, top: y, width, opacity: o, textAlign: center ? 'center' : undefined, lineHeight: 1.25, ...(mn ? mono(s, c, w) : txt(s, w, c)), ...style}}>{children}</div>
  );

/** Code-card geometry (CodeCard with gut, no title): the centre y of line i (1-based) and the x of column col. */
export const codeY = (y: number, s: number, i: number) => y + 2 + s * 0.5 + (i - 0.5) * s * 1.45;
export const codeX = (x: number, s: number, col: number, gut = true) => x + 2 + (gut ? s * 1.1 : s * 0.8) + col * s * 0.6;

// ---------------------------------------------------------------- key glyph and key card (recurring element 1)
export const KeyGlyph: React.FC<{s?: number; c?: string; hollow?: boolean; dashed?: boolean}> = ({s = 40, c = TEAL, hollow, dashed}) => (
  <svg width={s * 1.6} height={s} viewBox="0 0 64 40" style={{overflow: 'visible', flexShrink: 0}}>
    <g fill={hollow ? 'none' : c} stroke={c} strokeWidth={hollow ? 3 : 0} strokeDasharray={dashed ? '5 4' : undefined}>
      <circle cx={14} cy={20} r={12} />
      <path d="M24,16 H60 V24 H54 V31 H47 V24 H40 V29 H34 V24 H24 Z" />
    </g>
    {!hollow ? <circle cx={12} cy={20} r={4.5} fill={C.bg} /> : null}
  </svg>
);

/** A value that rolls from `a` to `b` as p goes 0 → 1. */
export const Roll: React.FC<{a: React.ReactNode; b: React.ReactNode; p: number; h?: number}> = ({a, b, p, h = 34}) => (
  <span style={{display: 'inline-block', position: 'relative', height: h, overflow: 'hidden', verticalAlign: 'bottom'}}>
    <span style={{display: 'block', transform: `translateY(${-p * h}px)`, lineHeight: `${h}px`}}>
      <span style={{display: 'block', height: h}}>{a}</span>
      <span style={{display: 'block', height: h}}>{b}</span>
    </span>
  </span>
);

export type KeyCardProps = {
  x: number; y: number; w?: number; name?: React.ReactNode; type?: React.ReactNode; sub?: React.ReactNode; holds?: React.ReactNode;
  holdsLabel?: string; o?: number; sc?: number; rot?: number; hollow?: boolean; c?: string; glow?: number; style?: React.CSSProperties;
};
/** The key card: a teal-outlined card with a key glyph, the token's name and type, and a "holds …" line. */
export const KeyCard: React.FC<KeyCardProps> = ({x, y, w = 400, name = 'perm', type, sub, holds, holdsLabel = 'holds', o = 1, sc = 1, rot = 0, hollow, c = TEAL, glow = 0, style}) => o <= 0 ? null : (
  <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, transform: `scale(${sc}) rotate(${rot}deg)`, transformOrigin: 'center', ...style}}>
    <div style={{boxSizing: 'border-box', width: '100%', display: 'flex', gap: 16, alignItems: 'center', padding: '12px 18px', borderRadius: 16,
      border: `3px ${hollow ? 'dashed' : 'solid'} ${c}`, background: hollow ? 'transparent' : `linear-gradient(180deg, ${C.panel2}, ${C.panel})`,
      boxShadow: glow ? `0 0 ${30 * glow}px ${rgba(c, 0.7 * glow)}` : hollow ? undefined : '0 14px 34px rgba(0,0,0,0.45)'}}>
      <KeyGlyph s={38} c={c} hollow={hollow} />
      <div style={{minWidth: 0}}>
        <div style={{...mono(26, c, 700)}}>{name}{type ? <span style={{color: C.dim, fontWeight: 500}}>: {type}</span> : null}</div>
        {sub ? <div style={{...mono(24, C.dim, 500), marginTop: 2}}>{sub}</div> : null}
        {holds !== undefined ? <div style={{...txt(26, 600, C.text), marginTop: 2, display: 'flex', alignItems: 'flex-end', gap: 10}}><span style={{color: C.dim}}>{holdsLabel}</span><span style={{...mono(28, C.text, 700)}}>{holds}</span></div> : null}
      </div>
    </div>
  </div>
);

/** A small key: glyph and a mono name, for places too small for the full card. */
export const MiniKey: React.FC<{x: number; y: number; t?: React.ReactNode; c?: string; o?: number; s?: number; hollow?: boolean}> = ({x, y, t, c = TEAL, o = 1, s = 30, hollow}) => o <= 0 ? null : (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, display: 'flex', alignItems: 'center', gap: 10, padding: '6px 12px', borderRadius: 12, border: `2.5px ${hollow ? 'dashed' : 'solid'} ${c}`, background: hollow ? 'transparent' : rgba(c, 0.12)}}>
    <KeyGlyph s={s} c={c} hollow={hollow} />{t !== undefined ? <span style={{...mono(24, c, 700)}}>{t}</span> : null}
  </div>
);

// ---------------------------------------------------------------- strongbox (recurring element 2)
/** A steel strongbox: brass nameplate with the rule on top, a door with a dial and a bolt. open 0..1 swings
    the door out (squashed toward its hinge); dial is degrees; bolt 1 = home. Children show inside when open. */
export const Strongbox: React.FC<{x: number; y: number; w?: number; h?: number; edge?: string; open?: number; dial?: number; bolt?: number; rule?: React.ReactNode; o?: number; slot?: number; children?: React.ReactNode; ruleS?: number; ruleC?: string}> =
  ({x, y, w = 300, h = 210, edge = TEAL, open = 0, dial = 0, bolt = 1, rule, o = 1, slot = 0, children, ruleS = 24, ruleC = '#2b2112'}) => o <= 0 ? null : (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: 'linear-gradient(180deg, #5c6372, #3a404c)', border: `4px solid ${edge}`, boxShadow: `0 18px 40px rgba(0,0,0,0.55), 0 0 18px ${rgba(edge, 0.25)}`}} />
      {/* interior */}
      <div style={{position: 'absolute', left: 16, top: 16, right: 16, bottom: 16, borderRadius: 10, background: '#101217', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'inset 0 6px 18px rgba(0,0,0,0.8)'}}>{children}</div>
      {/* door */}
      {open < 0.98 ? (
        <div style={{position: 'absolute', left: 12, top: 12, width: w - 24, height: h - 24, borderRadius: 10, transformOrigin: 'left center', transform: `scaleX(${1 - 0.9 * open}) skewY(${open * 10}deg)`,
          background: `linear-gradient(${90 + open * 60}deg, #7a8292, #4b5260)`, border: '2px solid #8d95a6', boxShadow: 'inset 0 0 0 4px rgba(0,0,0,0.15)'}}>
          <svg width={w - 24} height={h - 24} style={{position: 'absolute', left: 0, top: 0}}>
            <g transform={`translate(${(w - 24) * 0.42},${(h - 24) * 0.56}) rotate(${dial})`}>
              <circle r={Math.min(w, h) * 0.2} fill="#2d323c" stroke="#b9c0cc" strokeWidth={4} />
              {Array.from({length: 12}, (_, i) => <line key={i} x1={0} y1={-Math.min(w, h) * 0.2 + 4} x2={0} y2={-Math.min(w, h) * 0.2 + 12} stroke="#b9c0cc" strokeWidth={3} transform={`rotate(${i * 30})`} />)}
              <line x1={0} y1={0} x2={0} y2={-Math.min(w, h) * 0.14} stroke={GOLD} strokeWidth={5} strokeLinecap="round" />
              <circle r={6} fill="#b9c0cc" />
            </g>
            {slot ? <rect x={(w - 24) * 0.75} y={(h - 24) * 0.3} width={10} height={40} rx={4} fill="#101217" stroke={GOLD} strokeWidth={2} opacity={slot} /> : null}
          </svg>
          {/* bolt */}
          <div style={{position: 'absolute', right: -14 + (1 - bolt) * 30, top: (h - 24) / 2 - 9, width: 34, height: 18, borderRadius: 4, background: 'linear-gradient(180deg, #d8dde6, #8e96a5)'}} />
        </div>
      ) : null}
      {rule !== undefined ? (
        <div style={{position: 'absolute', left: -20, right: -20, top: -50, display: 'flex', justifyContent: 'center'}}>
          <div style={{padding: '4px 16px', borderRadius: 8, background: `linear-gradient(180deg, #e0bf78, ${BRASS})`, border: '2px solid #8a6d32', ...mono(ruleS, ruleC, 700), boxShadow: '0 6px 14px rgba(0,0,0,0.4)'}}>{rule}</div>
        </div>
      ) : null}
    </div>
  );

// ---------------------------------------------------------------- the vault door of an InvCell
/** A round vault door with a horizontal slot (InvCell). Children are drawn on its face (the engraving). */
export const Vault: React.FC<{x: number; y: number; r?: number; o?: number; slotGlow?: number; children?: React.ReactNode; plate?: React.ReactNode; slotY?: number}> =
  ({x, y, r = 190, o = 1, slotGlow = 0, children, plate, slotY = 0.68}) => o <= 0 ? null : (
    <div style={{position: 'absolute', left: x - r, top: y - r, width: 2 * r, height: 2 * r, opacity: o}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: '50%', background: 'radial-gradient(circle at 40% 35%, #6f7787, #3b414d 70%)', border: '8px solid #8d95a6', boxShadow: '0 22px 50px rgba(0,0,0,0.6), inset 0 0 0 14px rgba(0,0,0,0.18)'}} />
      {Array.from({length: 8}, (_, i) => {
        const a = (i / 8) * Math.PI * 2;
        return <div key={i} style={{position: 'absolute', left: r + Math.cos(a) * (r - 22) - 8, top: r + Math.sin(a) * (r - 22) - 8, width: 16, height: 16, borderRadius: 8, background: '#aeb5c2'}} />;
      })}
      <div style={{position: 'absolute', left: r * 0.45, width: r * 1.1, top: 2 * r * slotY - 10, height: 20, borderRadius: 10, background: '#0b0c10', border: `3px solid ${slotGlow ? rgba(GOLD, 0.4 + 0.6 * slotGlow) : '#2a2e37'}`, boxShadow: slotGlow ? `0 0 ${24 * slotGlow}px ${GOLD}` : undefined}} />
      {plate ? <div style={{position: 'absolute', left: 0, right: 0, top: 2 * r * 0.86 - 18, display: 'flex', justifyContent: 'center'}}><span style={{background: '#d9dde4', color: '#22252c', ...mono(24, '#22252c', 700), padding: '1px 12px', borderRadius: 6}}>{plate}</span></div> : null}
      <div style={{position: 'absolute', left: r * 0.18, right: r * 0.18, top: r * 0.34, height: r * 0.62, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center'}}>{children}</div>
    </div>
  );

// ---------------------------------------------------------------- a blue memory cell with a number plate
export const CellBox: React.FC<{x: number; y: number; w?: number; h?: number; v?: React.ReactNode; plate?: React.ReactNode; o?: number; c?: string; dashed?: boolean; vs?: number; style?: React.CSSProperties}> =
  ({x, y, w = 150, h = 110, v, plate, o = 1, c = BLUE, dashed, vs = 48, style}) => o <= 0 ? null : (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, ...style}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 14, border: `4px ${dashed ? 'dashed' : 'solid'} ${c}`, background: rgba(c, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', ...mono(vs, C.text, 700)}}>{v}</div>
      {plate ? <div style={{position: 'absolute', left: 0, right: 0, top: h + 6, display: 'flex', justifyContent: 'center'}}><span style={{...mono(24, '#22252c', 700), background: '#d9dde4', padding: '0 10px', borderRadius: 6}}>{plate}</span></div> : null}
    </div>
  );

// ---------------------------------------------------------------- the envelope (recurring element 4)
/** A sealed teal envelope labelled "atomic update". flap 0 = sealed, 1 = open; see 0..1 shows the key inside. */
export const Envelope: React.FC<{x: number; y: number; s?: number; flap?: number; see?: number; o?: number; label?: React.ReactNode; seal?: string; flat?: number; inside?: React.ReactNode; rot?: number}> =
  ({x, y, s = 1, flap = 0, see = 0, o = 1, label = 'atomic update', seal = TEAL, flat = 0, inside, rot = 0}) => {
    if (o <= 0) return null;
    const W = 220 * s, Hh = 140 * s;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: W, height: Hh, opacity: o, transform: `scaleY(${1 - 0.92 * flat}) rotate(${rot}deg)`, transformOrigin: 'center'}}>
        <svg width={W} height={Hh} viewBox="0 0 220 140" style={{position: 'absolute', overflow: 'visible'}}>
          <rect x={2} y={2} width={216} height={136} rx={10} fill={rgba(TEAL, 0.18 + 0.1 * (1 - see))} stroke={TEAL} strokeWidth={4} />
          <path d="M4,136 L110,74 L216,136" fill="none" stroke={rgba(TEAL, 0.7)} strokeWidth={3} />
          <g transform={`translate(0,4) scale(1,${1 - 2 * flap}) translate(0,-4)`} style={{transformOrigin: '110px 4px'}}>
            <path d="M4,4 L110,80 L216,4 Z" fill={flap > 0.5 ? rgba(TEAL, 0.3) : '#20413d'} stroke={TEAL} strokeWidth={4} strokeLinejoin="round" />
          </g>
          {flap < 0.3 ? <circle cx={110} cy={78} r={13} fill={seal} opacity={1 - flap * 3} /> : null}
        </svg>
        {see > 0 && inside ? <div style={{position: 'absolute', left: 0, right: 0, top: Hh * 0.28, display: 'flex', justifyContent: 'center', opacity: see}}>{inside}</div> : null}
        {label ? <div style={{position: 'absolute', left: -60, right: -60, top: Hh + 6, textAlign: 'center', ...txt(24, 700, TEAL), opacity: 1 - flat}}>{label}</div> : null}
      </div>
    );
  };

// ---------------------------------------------------------------- coin (invariant credit)
export const Coin: React.FC<{x: number; y: number; r?: number; o?: number; c?: string; grey?: boolean}> = ({x, y, r = 26, o = 1, c = GOLD, grey}) => o <= 0 ? null : (
  <svg width={2 * r} height={2 * r} style={{position: 'absolute', left: x - r, top: y - r, opacity: o, overflow: 'visible'}}>
    <circle cx={r} cy={r} r={r - 2} fill={grey ? '#666c78' : c} stroke={grey ? '#9aa1ad' : '#b9852c'} strokeWidth={3} />
    <circle cx={r} cy={r} r={r * 0.66} fill="none" stroke={grey ? '#9aa1ad' : '#b9852c'} strokeWidth={2.5} />
    <path d={`M${r},${r * 0.55} L${r * 1.13},${r * 0.9} L${r * 1.45},${r * 0.95} L${r * 1.2},${r * 1.17} L${r * 1.28},${r * 1.5} L${r},${r * 1.32} L${r * 0.72},${r * 1.5} L${r * 0.8},${r * 1.17} L${r * 0.55},${r * 0.95} L${r * 0.87},${r * 0.9} Z`} fill={grey ? '#9aa1ad' : '#b9852c'} />
  </svg>
);

// ---------------------------------------------------------------- a hand (an arm reaching from below/side)
/** A simple mitten hand at (x, y), pointing toward angle a (degrees, 0 = right), open 0 (fist) .. 1 (open palm). */
export const Hand: React.FC<{x: number; y: number; a?: number; open?: number; c?: string; label?: React.ReactNode; o?: number; s?: number; arm?: number}> = ({x, y, a = 0, open = 0, c = '#d9b48f', label, o = 1, s = 1, arm = 140}) => o <= 0 ? null : (
  <div style={{position: 'absolute', left: x, top: y, width: 0, height: 0, opacity: o}}>
    <svg width={1} height={1} style={{position: 'absolute', overflow: 'visible'}}>
      <g transform={`rotate(${a}) scale(${s})`}>
        <rect x={-arm} y={-16} width={arm - 10} height={32} rx={10} fill={rgba(C.slate, 0.9)} />
        <rect x={-30} y={-24} width={44} height={48} rx={16} fill={c} />
        {open > 0.5 ? (
          <>
            {[-18, -6, 6, 18].map((dy, i) => <rect key={i} x={10} y={dy - 5} width={30} height={10} rx={5} fill={c} />)}
            <rect x={-6} y={-36} width={12} height={20} rx={6} fill={c} />
          </>
        ) : (
          <>
            {[-14, -2, 10].map((dy, i) => <rect key={i} x={8} y={dy - 5} width={16} height={12} rx={6} fill={c} stroke="#a8825e" strokeWidth={1.5} />)}
            <rect x={-6} y={-30} width={12} height={14} rx={6} fill={c} />
          </>
        )}
      </g>
    </svg>
    {label ? <div style={{position: 'absolute', left: -Math.cos(a * Math.PI / 180) * (arm * 0.6 * s) - 40, top: -Math.sin(a * Math.PI / 180) * (arm * 0.6 * s) - 50, width: 80, textAlign: 'center', ...mono(26, C.text, 700)}}>{label}</div> : null}
  </div>
);

// ---------------------------------------------------------------- amber experimental tag, gold question
/** The amber "experimental feature" tag, top-left under the headline (S8-1 to S10-3). */
export const ExpTag: React.FC<{at?: K}> = ({at}) => {
  const S = useS();
  if (at !== undefined && !S.on(at)) return null;
  const p = at !== undefined ? S.sp(at) : 1;
  return (
    <div style={{position: 'absolute', left: 136, top: 212, opacity: Math.min(1, p * 1.5), transform: `translateY(${(1 - p) * -16}px)`, ...txt(24, 700, C.amber), border: `2px solid ${rgba(C.amber, 0.8)}`, background: rgba(C.amber, 0.12), borderRadius: 999, padding: '2px 16px'}}>experimental feature</div>
  );
};

/** The gold question of a pause beat. */
export const Question: React.FC<{at: K; x?: number; y?: number; w?: number; children: React.ReactNode}> = ({at, x = 100, y = 850, w = 1100, children}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const p = S.sp(at);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: Math.min(1, p * 1.5), transform: `translateY(${(1 - p) * 30}px)`, boxSizing: 'border-box', padding: '16px 26px', borderRadius: 16, border: `3px solid ${GOLD}`, background: rgba(GOLD, 0.1), ...txt(32, 700, C.text)}}>
      <span style={{color: GOLD, marginRight: 12}}>?</span>{children}
    </div>
  );
};

/** One message line, `error: …` with the kind coloured; optional second line(s) in grey. */
export const Msg: React.FC<{x: number; y: number; at?: K; out?: K; t: React.ReactNode; kind?: string; s?: number; sub?: React.ReactNode[]; w?: number; box?: boolean}> = ({x, y, at = 0, out, t, kind = 'error', s = 24, sub = [], w, box = true}) => {
  const S = useS();
  if (!S.on(at)) return null;
  if (out !== undefined && S.on(out, 8)) return null;
  const p = S.lin(at, 8) * (out === undefined ? 1 : 1 - S.lin(out, 8));
  const col = kind.startsWith('error') ? M.bad : C.dim;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: p, boxSizing: 'border-box', ...(box ? {padding: '8px 16px', borderRadius: 10, background: '#0b0c10', border: `2px solid ${rgba(col, 0.6)}`} : {})}}>
      <div style={{...mono(s, C.text, 700)}}>{kind ? <span style={{color: col}}>{kind}{kind === 'help' ? '' : ''}</span> : null}{kind ? <span>: </span> : null}{t}</div>
      {sub.map((l, i) => <div key={i} style={{...mono(s, '#c9ced8', 500)}}>{l}</div>)}
    </div>
  );
};

/** The results line as a placed block. */
export const ResLine: React.FC<{x: number; y: number; at: K; v: number; e: number; s?: number}> = ({x, y, at, v, e, s = 24}) => {
  const S = useS();
  if (!S.on(at)) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: S.lin(at, 8), ...mono(s, C.dim, 500)}}>
      verification results:: <span style={{color: e ? M.bad : M.ok, fontWeight: 700}}>{v} verified, {e} errors</span>
    </div>
  );
};

/** Moves along a path of points as p goes 0 → 1 (piecewise linear). */
export const along = (pts: [number, number][], p: number): [number, number] => {
  if (p <= 0) return pts[0];
  if (p >= 1) return pts[pts.length - 1];
  const segs = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]));
  const tot = segs.reduce((a, b) => a + b, 0);
  let d = p * tot;
  for (let i = 0; i < segs.length; i++) {
    if (d <= segs[i]) { const t = d / segs[i]; return [lerp(pts[i][0], pts[i + 1][0], t), lerp(pts[i][1], pts[i + 1][1], t)]; }
    d -= segs[i];
  }
  return pts[pts.length - 1];
};
export const fade = (S: ReturnType<typeof useS>, a: K, b?: K, dur = 10) => S.lin(a, dur) * (b === undefined ? 1 : 1 - S.lin(b, dur));
export const ip = (v: number, i: number[], o: number[]) => interpolate(v, i, o, CL);

// ---------------------------------------------------------------- the one-call timeline (recurring element 3)
export type Tick = {t: React.ReactNode; f: number; c?: string; o?: number; below?: boolean};
/** One call as a horizontal line with labelled ticks. draw 0..1 draws the line; squeeze 0..1 merges ticks to the
    centre. Coordinates in the frame. */
export const CallLine: React.FC<{x: number; y: number; w: number; ticks: Tick[]; draw?: number; squeeze?: number; o?: number; label?: React.ReactNode; s?: number}> = ({x, y, w, ticks, draw = 1, squeeze = 0, o = 1, label, s = 24}) => {
  if (o <= 0) return null;
  const tx = (f: number) => x + w * lerp(f, 0.5, squeeze);
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: o, pointerEvents: 'none'}}>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        <line x1={x + w * lerp(0, 0.5, squeeze)} y1={y} x2={x + w * lerp(0, 0.5, squeeze) + w * (1 - squeeze) * draw} y2={y} stroke={C.slate} strokeWidth={5} strokeLinecap="round" />
        {ticks.map((t, i) => (t.o ?? 1) > 0 && draw >= t.f ? <line key={i} x1={tx(t.f)} y1={y - 18} x2={tx(t.f)} y2={y + 18} stroke={t.c || C.text} strokeWidth={6} strokeLinecap="round" opacity={t.o ?? 1} /> : null)}
      </svg>
      {ticks.map((t, i) => (t.o ?? 1) > 0 && draw >= t.f ? (
        <div key={i} style={{position: 'absolute', left: tx(t.f) - 100, width: 200, top: t.below ? y + 26 : y - 30 - s * 1.3, textAlign: 'center', opacity: (t.o ?? 1) * (1 - squeeze), ...mono(s, t.c || C.text, 700)}}>{t.t}</div>
      ) : null)}
      {label ? <div style={{position: 'absolute', left: x - 10, top: y + 30, ...txt(24, 600, C.dim)}}>{label}</div> : null}
    </div>
  );
};
export const INC_TICKS = (ok = GOLD): Tick[] => [
  {t: 'load', f: 0.1}, {t: 'cmpxchg ✗', f: 0.37, c: C.slate}, {t: 'cmpxchg ✗', f: 0.63, c: C.slate}, {t: 'cmpxchg ✓', f: 0.9, c: ok},
];
