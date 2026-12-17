// Checked Twice: this video's recorded elements (the Ladder of Levels, the Evidence Card and its tray,
// the Rig Report with its tied-on mark, the Trust Tag padlock) and its parachute-loft world (the spool,
// the canopy and its lines, the lead seal, the pack, the drop-test target, the log page, the inspection tag).
// Positions are in the 1920×1080 frame.
import React from 'react';
import {interpolateColors} from 'remotion';
import {C, FONT, MONO, rgba, useS, In, CL, interpolate} from './kit';
type K = string | number;

export const NYL = C.nylon;      // canopy nylon: loft drawings only
export const GOLD = C.trust;     // trust gold: padlocks and Assumes rows only
export const KW = '#a9b6cc';     // code keywords (light syntax colour)
export const INK = '#0c0f14';

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const mix = (a: string, b: string, t: number) => interpolateColors(clamp01(t), [0, 1], [a, b]);
export const bump = (p: number) => Math.sin(Math.PI * clamp01(p));
export {CL, interpolate};

export const txt = (s: number, w = 600, c: string = C.text, mono = false): React.CSSProperties => ({fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, color: c, lineHeight: 1.22, whiteSpace: 'nowrap'});

/** A placed text label that springs in on a key. */
export const Lb: React.FC<{at?: K; d?: number; x: number; y: number; w?: number; s?: number; c?: string; wt?: number; center?: boolean; right?: boolean; from?: any; out?: K; dim?: K; it?: boolean; wrap?: boolean; mono?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({at = 0, d = 0, x, y, w, s = 30, c = C.text, wt = 700, center, right, from = 'up', out, dim, it, wrap, mono, style, children}) => (
    <In at={at} d={d} x={x} y={y} w={w} from={from} out={out} dim={dim}>
      <div style={{...txt(s, wt, c, mono), whiteSpace: wrap ? 'normal' : 'nowrap', textAlign: center ? 'center' : right ? 'right' : 'left', fontStyle: it ? 'italic' : 'normal', ...style}}>{children}</div>
    </In>
  );

/** A rounded tag as a plain element. */
export const Pill: React.FC<{c?: string; s?: number; solid?: boolean; mono?: boolean; dash?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> = ({c = C.teal, s = 28, solid, mono, dash, style, children}) => (
  <span style={{display: 'inline-block', padding: `${s * 0.22}px ${s * 0.55}px`, borderRadius: 12, ...txt(s, 700, solid ? C.bg : c, mono), background: solid ? c : rgba(c, 0.13), border: `2.5px ${dash ? 'dashed' : 'solid'} ${rgba(c, 0.8)}`, ...style}}>{children}</span>
);

/** SVG text with an explicit fill. */
export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; w?: number; mono?: boolean; a?: 'start' | 'middle' | 'end'; o?: number; it?: boolean; children?: React.ReactNode}> = ({x, y, s = 28, c = C.text, w = 700, mono, a = 'middle', o = 1, it, children}) => (
  <text x={x} y={y} fill={c} fontFamily={mono ? MONO : FONT} fontSize={s} fontWeight={w} textAnchor={a} opacity={o} fontStyle={it ? 'italic' : 'normal'}>{children}</text>
);

/** An SVG group that fades in on a key (and out on another). */
export const G: React.FC<{at?: K; d?: number; out?: K; dur?: number; o?: number; children?: React.ReactNode}> = ({at = 0, d = 0, out, dur = 10, o = 1, children}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const v = S.lin(at, dur, d) * (out === undefined ? 1 : 1 - S.lin(out, 8));
  if (v <= 0) return null;
  return <g opacity={v * o}>{children}</g>;
};

/** A path that draws itself from 0..1. */
export const Draw: React.FC<{d: string; p: number; c?: string; w?: number; len?: number; dash?: string; o?: number; fill?: string}> = ({d, p, c = C.text, w = 4, len = 3000, dash, o = 1, fill = 'none'}) => {
  if (p <= 0) return null;
  if (dash) return <path d={d} fill={fill} stroke={c} strokeWidth={w} strokeDasharray={dash} opacity={o * clamp01(p * 3)} strokeLinecap="round" />;
  return <path d={d} fill={fill} stroke={c} strokeWidth={w} strokeDasharray={`${len} ${len}`} strokeDashoffset={len * (1 - clamp01(p))} opacity={o} strokeLinecap="round" strokeLinejoin="round" />;
};

/** A check or a cross, drawn round x,y. */
export const Mark: React.FC<{x: number; y: number; ok?: boolean; s?: number; c?: string; o?: number}> = ({x, y, ok, s = 1, c, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    {ok ? <path d="M-16,0 L-5,12 L18,-14" fill="none" stroke={c || C.green} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
      : <path d="M-13,-13 L13,13 M13,-13 L-13,13" fill="none" stroke={c || C.red} strokeWidth={7} strokeLinecap="round" />}
  </g>
);

// ---------------------------------------------------------------- tools and badges
export const TOOL: Record<string, {c: string; t: string; dash?: boolean; outline?: boolean}> = {
  verus: {c: C.verus, t: 'Verus'}, lean: {c: C.lean, t: 'Lean'}, creusot: {c: C.creusot, t: 'Creusot'},
  kani: {c: C.kani, t: 'Kani', dash: true}, checker: {c: C.checkers, t: 'checker'}, rule: {c: C.text, t: 'rule', outline: true},
  bugs: {c: C.red, t: 'planted bugs'}, rig: {c: C.slate, t: 'rig'}, model: {c: C.slate, t: 'hardware model'},
};
export const Badge: React.FC<{k: string; s?: number; t?: string; style?: React.CSSProperties}> = ({k, s = 24, t, style}) => {
  const b = TOOL[k];
  return (
    <span style={{display: 'inline-block', padding: `${s * 0.2}px ${s * 0.5}px`, borderRadius: 999, ...txt(s, 700, b.outline ? C.text : b.c),
      background: b.outline ? 'transparent' : rgba(b.c, 0.14), border: `2.5px ${b.dash ? 'dashed' : 'solid'} ${b.outline ? C.text : rgba(b.c, 0.85)}`, ...style}}>{t || b.t}</span>
  );
};

// ---------------------------------------------------------------- the Trust Tag (recurring 4)
/** A small gold padlock centred on x,y (SVG). Always locked. */
export const Lock: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <path d="M-10,-4 L-10,-13 A10,10 0 0 1 10,-13 L10,-4" fill="none" stroke={GOLD} strokeWidth={4.5} />
    <rect x={-15} y={-5} width={30} height={23} rx={5} fill={GOLD} />
    <circle cx={0} cy={5} r={3.4} fill={INK} />
    <rect x={-1.6} y={5} width={3.2} height={7} fill={INK} />
  </g>
);
/** The padlock as an inline HTML element. */
export const LockI: React.FC<{s?: number; style?: React.CSSProperties}> = ({s = 1, style}) => (
  <svg width={36 * s} height={42 * s} viewBox="-18 -24 36 44" style={{display: 'inline-block', verticalAlign: 'middle', ...style}}><Lock x={0} y={0} /></svg>
);

// ---------------------------------------------------------------- a red bug (planted bugs only)
export const Bug: React.FC<{x: number; y: number; s?: number; o?: number; rot?: number; crossed?: number}> = ({x, y, s = 1, o = 1, rot = 0, crossed = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    {[-1, 1].map(k => [-8, 0, 8].map(dy => <line key={`${k}${dy}`} x1={0} y1={dy} x2={k * 20} y2={dy + (dy - 2) * 0.6} stroke={C.red} strokeWidth={3} strokeLinecap="round" />))}
    <ellipse cx={0} cy={2} rx={11} ry={15} fill={C.red} />
    <circle cx={0} cy={-15} r={7} fill={C.red} />
    <line x1={0} y1={-10} x2={0} y2={16} stroke={INK} strokeWidth={2} />
    {crossed > 0 ? <path d="M-24,-24 L24,24 M24,-24 L-24,24" stroke={C.text} strokeWidth={5} strokeLinecap="round" opacity={crossed} /> : null}
  </g>
);

// ---------------------------------------------------------------- the Ladder of Levels (recurring 1)
export const SHELF = [
  {t: 'Chip', c: C.slate, fill: true},
  {t: 'Binary', c: C.slate},
  {t: 'Compiled code', c: C.lean},
  {t: 'Source', c: C.verus},
  {t: 'Specification', c: C.text},
];
type BrK = 'verus' | 'creusot' | 'lean' | 'kani' | 'checkers' | 'stub' | 'rig';
const BR: Record<BrK, {shelf: number; to?: number; col: number; c: string; t: string; dash?: boolean; thin?: boolean}> = {
  verus: {shelf: 3, col: 0, c: C.verus, t: 'Verus'},
  creusot: {shelf: 3, col: 1, c: C.creusot, t: 'Creusot'},
  lean: {shelf: 2, col: 0, c: C.lean, t: 'Lean'},
  kani: {shelf: 2, col: 1, c: C.kani, t: 'Kani', dash: true},
  checkers: {shelf: 1, col: 0, c: C.checkers, t: 'checkers'},
  stub: {shelf: 2, to: 1, col: 2, c: C.lean, t: 'stubs', thin: true},
  rig: {shelf: 0, col: 0, c: C.slate, t: 'rig'},
};
export type LadderProps = {
  x: number; y: number; w?: number; sh?: number; g?: number; fs?: number; small?: boolean;
  show?: number[]; crack?: number; hooks?: number; br?: Partial<Record<BrK, number>>; lab?: BrK[]; o?: number;
  gapTop?: number; patch?: number; chipBlink?: number; names?: boolean; glow?: Partial<Record<BrK, number>>;
};
/** Geometry of a ladder, so scenes can attach things to its shelves. */
export const ladderGeo = (p: {x: number; y: number; w?: number; sh?: number; g?: number; small?: boolean}) => {
  const w = p.w ?? (p.small ? 300 : 760), sh = p.sh ?? (p.small ? 46 : 104), g = p.g ?? (p.small ? 14 : 30);
  const gt = g * 1.7; // the open gap under Specification
  const top = (i: number) => p.y + (4 - i) * (sh + g) + (i < 4 ? gt - g : 0);
  const colW = p.small ? 34 : 150;
  const colX = (k: number) => p.x + w + (p.small ? 22 : 30) + k * colW;
  return {w, sh, g, gt, top, mid: (i: number) => top(i) + sh / 2, colX, colW, bottom: top(0) + sh, crackY: top(1) - g / 2};
};
export const Ladder: React.FC<LadderProps> = (p) => {
  const {x, small, show = [1, 1, 1, 1, 1], crack = 0, hooks = 0, br = {}, lab, o = 1, gapTop = 0, patch = 0, chipBlink = 0, names = true, glow = {}} = p;
  const L = ladderGeo(p);
  const fs = p.fs ?? (small ? 24 : 34);
  const N = 22;
  const jag = Array.from({length: N + 1}, (_, i) => `${i === 0 ? 'M' : 'L'}${x + (L.w * i) / N},${L.crackY + (i % 2 ? -L.g * 0.32 : L.g * 0.32)}`).join(' ');
  return (
    <g opacity={o}>
      {gapTop > 0 ? <rect x={x + 6} y={L.top(4) + L.sh + 6} width={L.w - 12} height={L.gt - 12} rx={8} fill="none" stroke={rgba(C.text, 0.25)} strokeWidth={2} strokeDasharray="6 8" opacity={gapTop} /> : null}
      {SHELF.map((s, i) => {
        const v = show[i] ?? 1;
        if (v <= 0) return null;
        const yy = L.top(i);
        return (
          <g key={i} opacity={clamp01(v)} transform={`translate(0,${(1 - clamp01(v)) * -16})`}>
            <rect x={x} y={yy} width={L.w} height={L.sh} rx={small ? 8 : 14} fill={s.fill ? rgba(s.c, 0.55) : rgba(s.c, 0.06)} stroke={s.c} strokeWidth={small ? 2.5 : 4} />
            {names ? <Tx x={x + (small ? 14 : 26)} y={yy + L.sh / 2 + fs * 0.35} s={fs} c={s.fill ? C.bg : s.c} a="start" w={800}>{s.t}</Tx> : null}
          </g>
        );
      })}
      {crack > 0 ? <Draw d={jag} p={crack} c={C.red} w={small ? 3.5 : 6} len={L.w * 1.6} /> : null}
      {patch > 0 ? <g opacity={patch}>
        <rect x={x + L.w * 0.08} y={L.crackY - L.g * 0.45} width={L.w * 0.22} height={L.g * 0.9} rx={4} fill={rgba(C.checkers, 0.85)} />
        <rect x={x + L.w * 0.42} y={L.crackY - L.g * 0.45} width={L.w * 0.16} height={L.g * 0.9} rx={4} fill={rgba(C.lean, 0.85)} />
        <rect x={x + L.w * 0.68} y={L.crackY - L.g * 0.45} width={L.w * 0.14} height={L.g * 0.9} rx={4} fill={rgba(C.checkers, 0.85)} />
      </g> : null}
      {hooks > 0 ? [0, 1, 2, 3, 4].map(i => {
        const hx = L.colX(0), hy = L.top(i) + 8;
        const blink = i === 0 ? 1 - 0.6 * chipBlink : 1;
        return <path key={i} d={`M${hx},${hy} l0,${L.sh * 0.35} a${small ? 5 : 9},${small ? 5 : 9} 0 0 0 ${small ? 10 : 18},0`} fill="none" stroke={C.dim} strokeWidth={small ? 2.5 : 4} strokeLinecap="round" opacity={hooks * blink} />;
      }) : null}
      {(Object.keys(br) as BrK[]).map(k => {
        const v = br[k] ?? 0;
        if (v <= 0) return null;
        const b = BR[k];
        const y1 = L.top(b.shelf) + 4, y2 = L.top(b.to ?? b.shelf) + L.sh - 4;
        const bx = L.colX(b.col) + (1 - clamp01(v)) * 40;
        const bw = b.thin ? (small ? 5 : 7) : (small ? 10 : 16);
        const gl = glow[k] ?? 0;
        const showLab = lab ? lab.includes(k) : !small;
        return (
          <g key={k} opacity={clamp01(v)}>
            {gl > 0 ? <rect x={bx - 8} y={y1 - 8} width={bw + 16} height={y2 - y1 + 16} rx={10} fill={rgba(b.c, 0.3 * gl)} /> : null}
            <rect x={bx} y={y1} width={bw} height={y2 - y1} rx={bw / 2} fill={b.dash ? 'none' : b.c} stroke={b.c} strokeWidth={b.dash ? (small ? 2.5 : 4) : 0} strokeDasharray={b.dash ? (small ? '5 4' : '9 7') : undefined} />
            <line x1={bx} y1={y1 + 2} x2={bx - (small ? 12 : 22)} y2={y1 + 2} stroke={b.c} strokeWidth={small ? 3 : 5} strokeLinecap="round" />
            <line x1={bx} y1={y2 - 2} x2={bx - (small ? 12 : 22)} y2={y2 - 2} stroke={b.c} strokeWidth={small ? 3 : 5} strokeLinecap="round" />
            {showLab ? (small
              ? <Tx x={bx + bw + 8} y={(y1 + y2) / 2 + 9} s={24} c={b.c} a="start">{b.t}</Tx>
              : <Tx x={bx + bw + 10} y={b.thin ? y2 - 10 : (y1 + y2) / 2 + 10} s={b.thin ? 24 : 28} c={b.c} a="start">{b.t}</Tx>) : null}
          </g>
        );
      })}
    </g>
  );
};

// ---------------------------------------------------------------- the Evidence Card (recurring 2) and its tray
export const TRAY = {x: 1712, y: 908, w: 132, h: 84};
/** The corner tray: n filed cards stacked. */
export const Tray: React.FC<{n: number; o?: number}> = ({n, o = 1}) => (
  <div style={{position: 'absolute', left: TRAY.x, top: TRAY.y, width: TRAY.w, height: TRAY.h, opacity: o}}>
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 26, borderRadius: 8, border: `2.5px solid ${rgba(C.dim, 0.7)}`, borderTop: 'none', background: rgba(C.panel, 0.9)}} />
    {Array.from({length: Math.min(5, n)}, (_, i) => (
      <div key={i} style={{position: 'absolute', left: 12 + i * 3, bottom: 10 + i * 9, width: TRAY.w - 24, height: 40, borderRadius: 6, background: C.panel2, border: `2px solid ${rgba(C.text, 0.4)}`, borderTop: `4px solid ${C.text}`}} />
    ))}
  </div>
);

export const EvCard: React.FC<{
  x: number; y: number; w?: number; at?: K; claim: React.ReactNode; how?: string[]; assumes?: React.ReactNode; lock?: boolean;
  ac?: K; ah?: K; aa?: K; file?: K; tray?: number; s?: number; out?: K; dim?: K;
}> = ({x, y, w = 600, at = 0, claim, how = [], assumes, lock, ac, ah, aa, file, tray = 0, s = 28, out, dim}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const fp = file !== undefined ? S.ease(file, 20) : 0;
  const row = (k: string, c: string, key: K | undefined, body: React.ReactNode) => {
    const on = key === undefined ? true : S.on(key);
    const p = key === undefined ? 1 : S.lin(key, 10);
    return (
      <div style={{display: 'flex', alignItems: 'flex-start', gap: 18, padding: '10px 0', borderTop: `1.5px solid ${rgba(C.line, 0.9)}`}}>
        <div style={{...txt(22, 800, c), letterSpacing: 2, textTransform: 'uppercase', width: 128, flexShrink: 0, paddingTop: 4}}>{k}</div>
        <div style={{flex: 1, opacity: on ? p : 0, transform: `translateX(${(1 - p) * 14}px)`}}>{body}</div>
      </div>
    );
  };
  const tx = lerp(0, TRAY.x + 10 - x, fp), ty = lerp(0, TRAY.y + 10 - y, fp), sc = lerp(1, 110 / w, fp);
  return (
    <>
      {file !== undefined && S.on(file, -6) ? <Tray n={tray + (fp >= 1 ? 1 : 0)} o={S.lin(file, 8, -6)} /> : null}
      {fp < 1 ? (
        <In at={at} x={x} y={y} w={w} from="right" out={out} dim={dim} style={{transform: `translate(${tx}px,${ty}px) scale(${sc})`, transformOrigin: '0 0', opacity: 1 - fp * 0.6}}>
          <div style={{boxSizing: 'border-box', width: w, borderRadius: 18, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(C.text, 0.35)}`, borderTop: `6px solid ${C.text}`, padding: '12px 22px 8px', boxShadow: '0 18px 44px rgba(0,0,0,0.45)'}}>
            {row('Claim', C.text, ac, <div style={{...txt(s, 600), whiteSpace: 'normal', lineHeight: 1.25}}>{claim}</div>)}
            {row('How', C.dim, ah, <div style={{display: 'flex', flexWrap: 'wrap', gap: 8}}>{how.map(k => <Badge key={k} k={k} s={22} />)}</div>)}
            {row('Assumes', GOLD, aa, <div style={{...txt(s * 0.86, 600, assumes ? GOLD : C.dim), whiteSpace: 'normal', display: 'flex', alignItems: 'center', gap: 10}}>{lock ? <LockI s={0.8} /> : null}<span>{assumes ?? '—'}</span></div>)}
          </div>
        </In>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- the Rig Report (recurring 3)
/** The small red-edged tag, tied to the report's corner by a thread. */
export const EarlierMark: React.FC<{o?: number; style?: React.CSSProperties}> = ({o = 1, style}) => (
  <div style={{position: 'absolute', right: 18, top: -20, opacity: o, display: 'flex', alignItems: 'center', ...style}}>
    <svg width={44} height={30} style={{marginRight: -4}}><path d="M2,22 C14,4 26,30 42,14" fill="none" stroke={C.red} strokeWidth={2.5} /><circle cx={4} cy={22} r={4} fill="none" stroke={C.dim} strokeWidth={2} /></svg>
    <div style={{...txt(22, 700, C.text), background: '#2a1d20', border: `2px solid ${C.red}`, borderLeft: `8px solid ${C.red}`, borderRadius: 7, padding: '4px 12px'}}>run on an earlier binary</div>
  </div>
);
export const Rig: React.FC<{x: number; y: number; w: number; h: number; at?: K; cmd: React.ReactNode; mark?: K | false; ex?: boolean; children?: React.ReactNode; from?: any; out?: K; dim?: K; style?: React.CSSProperties}> =
  ({x, y, w, h, at = 0, cmd, mark = at, ex, children, from = 'up', out, dim, style}) => {
    const S = useS();
    const mo = mark === false ? 0 : S.on(mark as K, 6) ? S.lin(mark as K, 10, 6) : 0;
    return (
      <In at={at} x={x} y={y} w={w} h={h} from={from} out={out} dim={dim}>
        <div style={{position: 'relative', boxSizing: 'border-box', width: w, height: h, borderRadius: 16, background: '#0b0e13', border: `2.5px solid ${rgba(C.slate, 0.7)}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)', ...style}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 10, padding: '10px 18px', borderBottom: `1.5px solid ${rgba(C.slate, 0.35)}`}}>
            {[0, 1, 2].map(i => <div key={i} style={{width: 12, height: 12, borderRadius: 6, background: rgba(C.slate, 0.45)}} />)}
            <div style={{...txt(26, 700, C.slate, true), marginLeft: 8}}>{cmd}</div>
            {ex ? <div style={{marginLeft: 'auto', ...txt(20, 700, C.dim), letterSpacing: 2, textTransform: 'uppercase', border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '2px 10px'}}>for example</div> : null}
          </div>
          <div style={{position: 'relative'}}>{children}</div>
          {mo > 0 ? <EarlierMark o={mo} style={{top: -22}} /> : null}
        </div>
      </In>
    );
  };
/** One printed line of a report: key on the left, value on the right. */
export const RRow: React.FC<{at?: K; d?: number; k: React.ReactNode; v?: React.ReactNode; c?: string; s?: number; y?: number; x?: number; w?: number}> = ({at = 0, d = 0, k, v, c = C.text, s = 26, x = 22, y, w}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = S.lin(at, 8, d);
  return (
    <div style={{position: y === undefined ? 'relative' : 'absolute', left: y === undefined ? undefined : x, top: y, width: w, display: 'flex', justifyContent: 'space-between', gap: 20, padding: y === undefined ? `5px ${x}px` : 0, opacity: p, ...txt(s, 500, c, true)}}>
      <span style={{color: c}}>{k}</span>{v !== undefined ? <span style={{color: c, fontWeight: 700}}>{v}</span> : null}
    </div>
  );
};
/** PASS or FAIL as a plain printed word, with its recorded date. */
export const Verdict: React.FC<{at?: K; ok?: boolean; date?: string; s?: number; muted?: boolean; word?: string}> = ({at = 0, ok = true, date, s = 34, muted, word}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const c = ok ? C.green : muted ? rgba(C.red, 0.6) : C.red;
  return (
    <div style={{display: 'flex', alignItems: 'baseline', gap: 16, opacity: S.lin(at, 8)}}>
      <span style={{...txt(s, 800, c, true), letterSpacing: 2}}>{word || (ok ? 'PASS' : 'FAIL')}</span>
      {date ? <span style={{...txt(24, 500, C.dim)}}>recorded {date}</span> : null}
    </div>
  );
};

// ---------------------------------------------------------------- code cards
const KWS = /\b(pub|fn|let|mut|match|if|else|while|loop|use|mod|const|static|struct|impl|return|theorem|def|requires|ensures|proof|by|Some|None|true|false|kani|forall|exists)\b/g;
const paint = (line: string, base: string) => {
  const ci = line.indexOf('//');
  const code = ci >= 0 ? line.slice(0, ci) : line, com = ci >= 0 ? line.slice(ci) : '';
  const parts: React.ReactNode[] = []; let last = 0; let m: RegExpExecArray | null; KWS.lastIndex = 0;
  while ((m = KWS.exec(code))) { parts.push(code.slice(last, m.index)); parts.push(<span key={m.index} style={{color: base === C.text ? KW : base, fontWeight: 700}}>{m[0]}</span>); last = m.index + m[0].length; }
  parts.push(code.slice(last));
  if (com) parts.push(<span key="c" style={{color: C.dim}}>{com}</span>);
  return parts;
};
export type CLn = string | {t: string; c?: string; at?: K; o?: number; hl?: string; bg?: string; h?: number};
/** A code card. Each line can have its own colour, its own arrival key, opacity and a highlight colour. */
export const CodeC: React.FC<{x: number; y: number; w: number; h?: number; s?: number; title?: React.ReactNode; lines: CLn[]; at?: K; accent?: string; from?: any; out?: K; dim?: K; style?: React.CSSProperties}> =
  ({x, y, w, h, s = 26, title, lines, at = 0, accent = C.slate, from = 'up', out, dim, style}) => {
    const S = useS();
    return (
      <In at={at} x={x} y={y} w={w} h={h} from={from} out={out} dim={dim}>
        <div style={{boxSizing: 'border-box', width: '100%', height: h ? '100%' : undefined, borderRadius: 16, background: '#10141c', border: `2px solid ${rgba(accent, 0.55)}`, borderLeft: `7px solid ${accent}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)', overflow: 'hidden', ...style}}>
          {title ? <div style={{...txt(s * 0.86, 700, C.dim, true), padding: `${s * 0.36}px ${s * 0.8}px`, borderBottom: `1px solid ${rgba(C.line, 0.9)}`, background: rgba(C.panel2, 0.9)}}>{title}</div> : null}
          <div style={{padding: `${s * 0.45}px 0`}}>
            {lines.map((l0, i) => {
              const l = typeof l0 === 'string' ? {t: l0} : l0;
              if (l.at !== undefined && !S.on(l.at)) return null;
              const p = l.at !== undefined ? S.lin(l.at, 8) : 1;
              const c = l.c || C.text;
              return (
                <div key={i} style={{fontFamily: MONO, fontSize: s, lineHeight: 1.42, whiteSpace: 'pre', color: c, opacity: p * (l.o ?? 1), padding: `0 ${s * 0.8}px`, height: l.h !== undefined ? l.h * s * 1.42 : undefined, overflow: 'hidden',
                  background: l.bg || (l.hl ? rgba(l.hl, 0.14) : undefined), borderLeft: `5px solid ${l.hl ? l.hl : 'transparent'}`}}>
                  {paint(l.t || ' ', c)}
                </div>
              );
            })}
          </div>
        </div>
      </In>
    );
  };

// ---------------------------------------------------------------- the bench (S2-1, recalled S12-4)
/** One development board, drawn round its top-left corner. */
export const BoardI: React.FC<{x: number; y: number; w?: number; h?: number; o?: number; lit?: number; label?: string; ls?: number}> = ({x, y, w = 260, h = 150, o = 1, lit = 0, label, ls = 28}) => (
  <g opacity={o}>
    {lit > 0 ? <rect x={x - 10} y={y - 10} width={w + 20} height={h + 20} rx={20} fill={rgba(C.amber, 0.14 * lit)} stroke={rgba(C.amber, 0.7 * lit)} strokeWidth={3} /> : null}
    <rect x={x} y={y} width={w} height={h} rx={12} fill={rgba(C.slate, 0.18)} stroke={C.slate} strokeWidth={3.5} />
    <rect x={x + w * 0.38} y={y + h * 0.3} width={w * 0.24} height={h * 0.4} rx={4} fill={rgba(C.slate, 0.55)} />
    {Array.from({length: 10}, (_, i) => <circle key={i} cx={x + 18 + i * ((w - 36) / 9)} cy={y + 14} r={3.5} fill={C.slate} />)}
    {Array.from({length: 10}, (_, i) => <circle key={'b' + i} cx={x + 18 + i * ((w - 36) / 9)} cy={y + h - 14} r={3.5} fill={C.slate} />)}
    <rect x={x - 16} y={y + h * 0.4} width={22} height={h * 0.22} rx={3} fill={C.slate} />
    {label ? <Tx x={x + w / 2} y={y + h + ls + 10} s={ls} c={C.text}>{label}</Tx> : null}
  </g>
);

// ---------------------------------------------------------------- the register page (S1-4, recalled S13-2)
export const RegPage: React.FC<{x: number; y: number; w?: number; n?: number; o?: number; light?: number}> = ({x, y, w = 300, n = 2, o = 1, light = 0}) => (
  <g opacity={o}>
    <rect x={x} y={y} width={w} height={60 + n * 54} rx={10} fill="#e9e4da" stroke={C.dim} strokeWidth={2} />
    <Tx x={x + 20} y={y + 38} s={24} c="#2b2f37" a="start" w={800}>trusted register</Tx>
    {Array.from({length: n}, (_, i) => (
      <g key={i}>
        <line x1={x + 16} y1={y + 70 + i * 54} x2={x + w - 16} y2={y + 70 + i * 54} stroke="#b6b0a3" strokeWidth={1.5} />
        <Lock x={x + 36} y={y + 96 + i * 54} s={0.8} />
        <rect x={x + 62} y={y + 88 + i * 54} width={w - 96} height={10} rx={5} fill="#9a958a" />
      </g>
    ))}
    <circle cx={x + w / 2} cy={y + 60 + n * 54 + 40} r={16} fill={light > 0 ? mix('#3a404d', C.red, light) : '#3a404d'} stroke={C.slate} strokeWidth={3} />
  </g>
);

// ---------------------------------------------------------------- loft drawings (canopy nylon)
/** A spool of line, centre cx,cy, radius r; turn is the rotation in turns. */
export const Spool: React.FC<{cx: number; cy: number; r?: number; turn?: number; o?: number}> = ({cx, cy, r = 150, turn = 0, o = 1}) => (
  <g opacity={o}>
    <circle cx={cx} cy={cy} r={r} fill={rgba(NYL, 0.07)} stroke={NYL} strokeWidth={5} />
    {Array.from({length: 7}, (_, i) => <circle key={i} cx={cx} cy={cy} r={r * (0.42 + i * 0.075)} fill="none" stroke={rgba(NYL, 0.35)} strokeWidth={2.5} />)}
    <g transform={`rotate(${turn * 360} ${cx} ${cy})`}>
      {[0, 60, 120, 180, 240, 300].map(a => <line key={a} x1={cx} y1={cy} x2={cx + Math.cos(a * Math.PI / 180) * r * 0.36} y2={cy + Math.sin(a * Math.PI / 180) * r * 0.36} stroke={NYL} strokeWidth={4} />)}
      <circle cx={cx + r * 0.88} cy={cy} r={8} fill={NYL} />
    </g>
    <circle cx={cx} cy={cy} r={r * 0.36} fill="none" stroke={NYL} strokeWidth={4} />
  </g>
);
/** A lead seal crimped on a thread between two points. */
export const Seal: React.FC<{x1: number; y1: number; x2: number; y2: number; p: number; crimp: number}> = ({x1, y1, x2, y2, p, crimp}) => {
  const mx = (x1 + x2) / 2, my = Math.max(y1, y2) + 50;
  return (
    <g>
      <Draw d={`M${x1},${y1} Q${mx},${my + 40} ${x2},${y2}`} p={p} c={C.red} w={3} len={1600} />
      {crimp > 0 ? <g transform={`translate(${mx},${my + 20})`} opacity={crimp}>
        <circle r={lerp(20, 14, crimp)} fill="#8d939c" stroke="#c9ced6" strokeWidth={2.5} />
        <line x1={-8} y1={0} x2={8} y2={0} stroke="#5d636c" strokeWidth={3} />
      </g> : null}
    </g>
  );
};
/** A flat hourglass; tilt in degrees, sand 0..1 left in the top bulb, flowing shows the falling stream. */
export const Hourglass: React.FC<{x: number; y: number; s?: number; tilt?: number; sand?: number; flowing?: boolean}> = ({x, y, s = 1, tilt = 0, sand = 1, flowing = true}) => (
  <g transform={`translate(${x},${y}) rotate(${tilt}) scale(${s})`}>
    <rect x={-40} y={-62} width={80} height={8} rx={3} fill={C.amber} />
    <rect x={-40} y={54} width={80} height={8} rx={3} fill={C.amber} />
    <path d="M-30,-54 L30,-54 L4,0 L30,54 L-30,54 L-4,0 Z" fill={rgba(C.amber, 0.08)} stroke={C.amber} strokeWidth={3.5} />
    {sand > 0 ? <path d={`M${-30 * sand + 2},${-2 - 48 * sand} L${30 * sand - 2},${-2 - 48 * sand} L3,-3 L-3,-3 Z`} fill={C.amber} opacity={0.85} /> : null}
    <path d={`M-28,52 L28,52 L${28 - 22 * (1 - sand)},${52 - 40 * (1 - sand) - 4} L${-28 + 22 * (1 - sand)},${52 - 40 * (1 - sand) - 4} Z`} fill={C.amber} opacity={0.85} />
    {flowing && sand > 0 ? <line x1={0} y1={0} x2={0} y2={46} stroke={C.amber} strokeWidth={2.5} strokeDasharray="4 4" /> : null}
  </g>
);

/** A point a fraction t of the way along a polyline. */
export const along = (pts: [number, number][], t: number): [number, number] => {
  const segs = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  const tot = segs.reduce((a, b) => a + b, 0);
  let d = clamp01(t) * tot;
  for (let i = 0; i < segs.length; i++) {
    if (d <= segs[i] || i === segs.length - 1) { const u = segs[i] ? d / segs[i] : 0; return [lerp(pts[i][0], pts[i + 1][0], u), lerp(pts[i][1], pts[i + 1][1], u)]; }
    d -= segs[i];
  }
  return pts[pts.length - 1];
};
export const poly = (pts: [number, number][]) => pts.map((p, i) => `${i ? 'L' : 'M'}${p[0]},${p[1]}`).join(' ');
/** A host computer icon round its top-left corner. */
export const HostI: React.FC<{x: number; y: number; o?: number}> = ({x, y, o = 1}) => (
  <g opacity={o}>
    <rect x={x} y={y} width={200} height={120} rx={10} fill={rgba(C.slate, 0.1)} stroke={C.slate} strokeWidth={3.5} />
    <rect x={x + 14} y={y + 14} width={172} height={80} rx={4} fill={rgba(C.slate, 0.15)} />
    <rect x={x + 70} y={y + 120} width={60} height={14} fill={C.slate} />
    <Tx x={x + 100} y={y + 64} s={26} c={C.text}>host</Tx>
  </g>
);
