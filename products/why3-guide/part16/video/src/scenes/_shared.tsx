// Shared helpers for Part 16's scene files (not a scene module).
import React from 'react';
import {C, FONT, MONO, In, Svg, rgba, useS} from '../kit';
import {GoalChip, W, type Status} from '../series';
export {Fx, Illus, GoalChip, Code, W} from '../series';

export type K = string | number;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
/** Who owns a line: Why3's generated text, its marker comments, the user's lines, lines that will be lost. */
export const GEN = '#9fbcb0', MINE = '#f6e6c2', MARK = W.proved, LOST = W.unknown;
export const WOOD = '#8a5d33', WOOD2 = '#6b4424', PAPER = '#f1e8d2', INK = '#27220f', BRASS = '#d9b25c', STEEL = '#8f9bb8';

/** A plain absolutely placed box. */
export const B: React.FC<{x: number; y: number; w?: number; h?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, w, h, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', color: C.text, fontFamily: FONT, ...style}}>{children}</div>
);

/** Positioned text that arrives on a cue. */
export const Lb: React.FC<{x: number; y: number; w?: number; at?: K; d?: number; out?: K; s?: number; c?: string; mono?: boolean; center?: boolean; right?: boolean; it?: boolean; wt?: number; from?: any; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, w, at = 0, d = 0, out, s = 28, c = C.text, mono, center, right, it, wt = 600, from = 'fade', style, children}) => (
    <In at={at} d={d} out={out} x={x} y={y} w={w} from={from}>
      <div style={{fontFamily: mono ? MONO : FONT, fontSize: s, color: c, fontWeight: wt, fontStyle: it ? 'italic' : undefined, textAlign: center ? 'center' : right ? 'right' : undefined, lineHeight: 1.25, whiteSpace: w ? undefined : 'nowrap', ...style}}>{children}</div>
    </In>
  );

export const ChipAt: React.FC<{x: number; y: number; name: string; status: Status; from?: Status; flip?: K; at?: K; d?: number; size?: number; out?: K; word?: boolean}> =
  ({x, y, name, status, from, flip, at = 0, d = 0, size = 28, out, word}) => (
    <In at={at} d={d} x={x} y={y} from="pop" out={out}><GoalChip name={name} status={status} from={from} at={flip} size={size} word={word} /></In>
  );

export const M: React.FC<{c?: string; children?: React.ReactNode}> = ({c = 'inherit', children}) => <span style={{fontFamily: MONO, color: c}}>{children}</span>;

/** A term and its definition, said once where it first appears. */
export const Term: React.FC<{at?: K; d?: number; x: number; y: number; w?: number; word: string; out?: K; c?: string; children?: React.ReactNode}> = ({at = 0, d = 0, x, y, w, word, out, c = C.gold, children}) => (
  <In at={at} d={d} x={x} y={y} w={w} from="fade" out={out}>
    <div style={{fontFamily: FONT, fontSize: 26, lineHeight: 1.3, color: C.dim, whiteSpace: w ? 'normal' : 'nowrap', boxSizing: 'border-box', padding: '8px 18px', borderRadius: 10, background: rgba(C.panel, 0.92), border: `1.5px solid ${rgba(c, 0.45)}`}}>
      <span style={{color: c, fontWeight: 800}}>{word}</span>{': '}{children}
    </div>
  </In>
);

/** A rounded label tag. */
export const TagBox: React.FC<{x: number; y: number; w?: number; at?: K; d?: number; out?: K; c?: string; s?: number; mono?: boolean; from?: any; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, w, at = 0, d = 0, out, c = C.teal, s = 26, mono, from = 'pop', style, children}) => (
    <In at={at} d={d} out={out} x={x} y={y} w={w} from={from}>
      <div style={{boxSizing: 'border-box', fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: 700, color: c, background: `linear-gradient(${rgba(c, 0.14)}, ${rgba(c, 0.14)}), ${C.bg}`, border: `2px solid ${rgba(c, 0.6)}`, borderRadius: 10, padding: '6px 16px', whiteSpace: w ? 'normal' : 'nowrap', lineHeight: 1.25, ...style}}>{children}</div>
    </In>
  );

/** 0 -> 1 -> 0 after a cue. */
export const useBump = () => {
  const S = useS();
  return (k: K, n = 24, d = 0) => { const t = S.f - S.at(k, d); return t <= 0 || t >= n ? 0 : Math.sin(Math.PI * t / n); };
};

// ---- scripts coloured by who owns each line ------------------------------------------------------
export type Who = 'gen' | 'mark' | 'mine' | 'lost' | 'plain' | 'gone';
const WHO: Record<Who, string> = {gen: GEN, mark: MARK, mine: MINE, lost: LOST, plain: C.text, gone: C.dim};
export type SL = {t: React.ReactNode; who?: Who; o?: number; dx?: number; dy?: number; hl?: string; strike?: number; tag?: React.ReactNode; c?: string};
/** Lines of a script, coloured by owner, on the same card as the series Code. */
export const Script: React.FC<{lines: SL[]; s?: number; w?: number | string; title?: string; tag?: string; lh?: number; bare?: boolean; padX?: number; style?: React.CSSProperties}> =
  ({lines, s = 26, w, title, tag, lh = 1.38, bare, padX = 26, style}) => (
    <div style={{width: w, boxSizing: 'border-box', color: C.text, ...(bare ? {} : {background: W.code, border: `2px solid ${W.codeEdge}`, borderRadius: 16, padding: `18px ${padX}px`}), ...style}}>
      {title || tag ? (
        <div style={{display: 'flex', justifyContent: 'space-between', gap: 24, marginBottom: 10, fontFamily: FONT, fontSize: 24, lineHeight: 1.25, color: C.dim}}>
          <span style={{fontFamily: MONO, color: C.slate}}>{title}</span><span style={{fontStyle: 'italic'}}>{tag}</span>
        </div>
      ) : null}
      <div style={{fontFamily: MONO, fontSize: s, lineHeight: lh, whiteSpace: 'pre', color: C.text}}>
        {lines.map((l, i) => (
          <div key={i} style={{position: 'relative', height: s * lh, opacity: l.o ?? 1, transform: `translate(${l.dx ?? 0}px, ${l.dy ?? 0}px)`, color: l.c ?? WHO[l.who ?? 'plain'], fontWeight: l.who === 'mark' ? 700 : 500,
            background: l.hl ? rgba(l.hl, 0.17) : undefined, boxShadow: l.hl ? `inset 5px 0 0 ${l.hl}` : undefined, margin: `0 -${bare ? 8 : padX}px`, padding: `0 ${bare ? 8 : padX}px`}}>
            {l.strike ? <span style={{position: 'relative'}}>{l.t}<span style={{position: 'absolute', left: 0, top: '50%', height: 3, width: `${100 * l.strike}%`, background: W.invalid}} /></span> : l.t || ' '}
            {l.tag ? <span style={{position: 'absolute', right: bare ? 8 : 16, top: 0}}>{l.tag}</span> : null}
          </div>
        ))}
      </div>
    </div>
  );

/** A numbered circle (the four edits). */
export const Num1: React.FC<{n: number; c?: string; s?: number; style?: React.CSSProperties}> = ({n, c = MINE, s = 34, style}) => (
  <span style={{display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: s, height: s, borderRadius: '50%', background: c, color: C.bg, fontFamily: FONT, fontSize: s * 0.72, fontWeight: 800, lineHeight: 1, ...style}}>{n}</span>
);

// ---- the folding screen (recurring: S0-2, S1-1, S2-1, S3-1, S6-1, S7-1) ---------------------------
const PW = 340, PH = 520;
const PANEL = [
  {name: 'hand-off', c: '#e0a84a'}, {name: 'realizations', c: '#4fb37a'}, {name: 'three assistants', c: '#5b9dff'}, {name: 'toolbox', c: '#b08cff'},
];
const Motif: React.FC<{i: number; fill?: number}> = ({i, fill = 1}) => {
  const c = PANEL[i].c;
  if (i === 0) return (
    <g>
      <path d="M34,352 L84,320 C104,304 134,304 154,308 L208,308 C234,308 234,338 208,338 L160,338 M210,334 L272,294 C294,282 312,306 294,324 L218,388 C206,398 194,402 180,402 L34,402" fill="none" stroke={c} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />
      <rect x={120} y={160} width={160} height={70} rx={35} fill={rgba(W.unknown, 0.2)} stroke={W.unknown} strokeWidth={6} />
      <circle cx={157} cy={195} r={24} fill={W.unknown} /><text x={157} y={206} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={32} fill="#0a0f1f">?</text>
      <text x={196} y={206} fontFamily={MONO} fontWeight={700} fontSize={30} fill="#f1f4ff">goal</text>
    </g>
  );
  if (i === 1) return (
    <g>
      <defs><clipPath id="keyfill"><rect x={0} y={420 - 290 * fill} width={340} height={300} /></clipPath></defs>
      {[0, 1].map(k => (
        <g key={k} clipPath={k ? 'url(#keyfill)' : undefined} fill={k ? c : 'none'} stroke={c} strokeWidth={7} strokeLinejoin="round" strokeDasharray={k ? undefined : '14 10'}>
          <path fillRule="evenodd" d="M170,130 a62,62 0 1 1 -0.1,0 Z M170,166 a26,26 0 1 0 0.1,0 Z" />
          <path d="M152,250 L188,250 L188,410 L152,410 Z M188,330 L232,330 L232,356 L188,356 Z M188,376 L220,376 L220,402 L188,402 Z" />
        </g>
      ))}
    </g>
  );
  if (i === 2) return (
    <g>
      {['.v', '.thy', '.pvs'].map((t, k) => (
        <g key={t} transform={`translate(${52 + k * 48},${126 + k * 94})`}>
          <path d="M0,0 H96 L130,34 V112 H0 Z" fill={C.panel} stroke={c} strokeWidth={6} strokeLinejoin="round" /><path d="M96,0 V34 H130" fill="none" stroke={c} strokeWidth={6} />
          <text x={65} y={84} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={36} fill="#f1f4ff">{t}</text>
        </g>
      ))}
    </g>
  );
  return (
    <g fill="none" stroke={c} strokeWidth={10} strokeLinejoin="round" strokeLinecap="round">
      <path d="M60,250 H280 V400 H60 Z" fill={rgba(c, 0.16)} /><path d="M60,310 H280 M150,296 V326 H190 V296" /><path d="M120,250 V204 H220 V250" />
      <path d="M92,236 V150 M92,150 l-18,-20 M92,150 l18,-20 M248,236 V140 M236,140 h24" strokeWidth={8} />
    </g>
  );
};
/** Four hinged painted panels. open[i] 0 = edge-on, 1 = unfolded; lit[i] 0..1 brightens a panel. */
export const FoldingScreen: React.FC<{x: number; y: number; k?: number; open: number[]; lit?: number[]; names?: boolean; fill?: number}> = ({x, y, k = 1, open, lit = [1, 1, 1, 1], names = true, fill = 1}) => {
  let px = 0;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 4 * PW, height: PH + 40, transform: `scale(${k})`, transformOrigin: '0 0'}}>
      {PANEL.map((p, i) => {
        const o = clamp01(open[i]), w = PW * (0.055 + 0.945 * o), sk = (i % 2 ? -1 : 1) * (2.2 + 7 * (1 - o)) * (o > 0.02 ? 1 : 0.3), rise = i % 2 ? Math.tan(2.2 * Math.PI / 180) * PW : 0;
        const left = px; px += w;
        const L = lit[i] ?? 1;
        return (
          <div key={i} style={{position: 'absolute', left, top: rise, width: PW, height: PH, transformOrigin: '0 0', transform: `scaleX(${w / PW}) skewY(${sk}deg)`, boxSizing: 'border-box', borderRadius: 8, border: `9px solid ${WOOD}`,
            background: `linear-gradient(${i % 2 ? 100 : 80}deg, #18213f, #202b52)`, overflow: 'hidden', color: C.text}}>
            <div style={{position: 'absolute', inset: 0, background: `radial-gradient(circle at 50% 48%, ${rgba(p.c, 0.3 * L)}, transparent 75%)`}} />
            <svg width={PW} height={PH} viewBox={`0 0 ${PW} ${PH}`} style={{position: 'absolute', left: -9, top: -9, opacity: 0.28 + 0.72 * L}}><Motif i={i} fill={fill} /></svg>
            {names ? <div style={{position: 'absolute', left: 0, right: 0, bottom: 22, textAlign: 'center', fontFamily: FONT, fontSize: 34, fontWeight: 800, color: L > 0.5 ? p.c : C.dim}}>{p.name}</div> : null}
            <div style={{position: 'absolute', inset: 0, background: `rgba(6,9,20,${0.5 * (1 - L)})`}} />
          </div>
        );
      })}
    </div>
  );
};
/** The screen at the top right edge, with the panel for this part of the video brightening. */
export const MiniScreen: React.FC<{i: number; at?: K}> = ({i, at = 0}) => {
  const S = useS();
  const l = S.lin(at, 20, 8);
  return <div style={{opacity: S.lin(0, 10)}}><FoldingScreen x={1476} y={56} k={0.256} open={[1, 1, 1, 1]} lit={[0, 1, 2, 3].map(j => (j === i ? 0.1 + 0.9 * l : 0.05))} names={false} /></div>;
};

// ---- the dinghy (recurring: S0-1, S7-1) ------------------------------------------------------------
/** Local box 1000 x 640, waterline at y = 560. fill 0..1 = wind in the sail; oars 0..1 slide out; dip 0..1 = stroke. */
export const Dinghy: React.FC<{x: number; y: number; k?: number; fill: number; oars: number; dip?: number; names: number[]; marks?: number; chip: React.ReactNode; shipped?: boolean; inset?: React.ReactNode; hull?: React.ReactNode; oarLabel?: boolean}> =
  ({x, y, k = 1, fill, oars, dip = 0, names, marks = 0, chip, shipped, inset, hull, oarLabel = true}) => {
    const cw = lerp(236, 330, fill), q = lerp(214, 450, fill);
    const leech = `M408,96 L${lerp(618, 600, fill)},56 Q${408 + q},${lerp(250, 230, fill)} ${408 + cw},430 L408,430 Z`;
    const ang = shipped ? 0 : lerp(34, 20, dip);
    const oar = (dy: number, far?: boolean) => (
      <g transform={`translate(${far ? 480 : 420},${484 + dy}) rotate(${shipped ? 2 : 180 - ang})`} opacity={oars * (far ? 0.65 : 1)}>
        <rect x={-60} y={-7} width={60 + 250 * oars} height={14} rx={7} fill={far ? '#a98552' : '#c9a066'} />
        <rect x={250 * oars} y={-24} width={240} height={48} rx={22} fill={far ? '#a98552' : '#c9a066'} stroke="#6b4424" strokeWidth={4} />
      </g>
    );
    const bx = 420 + Math.cos((180 - ang) * Math.PI / 180) * 370, by = 484 + Math.sin((180 - ang) * Math.PI / 180) * 370;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: 1000, height: 640, transform: `scale(${k})`, transformOrigin: '0 0', color: C.text}}>
        <svg width={1000} height={640} viewBox="0 0 1000 640" style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          {oars > 0.02 && !shipped ? oar(-14, true) : null}
          <rect x={398} y={40} width={14} height={450} rx={5} fill="#a9814f" />
          <line x1={404} y1={98} x2={lerp(628, 610, fill)} y2={54} stroke="#a9814f" strokeWidth={10} strokeLinecap="round" />
          <path d={leech} fill="#e9e1cc" stroke="#b9ad8d" strokeWidth={4} />
          {fill < 0.5 ? <g stroke="#b9ad8d" strokeWidth={4} fill="none" opacity={1 - 2 * fill}><path d="M600,110 q-22,90 8,170" /><path d="M612,300 q-18,60 4,116" /><path d="M560,392 q-60,20 -120,10" /></g> : null}
          <line x1={404} y1={434} x2={408 + cw + 14} y2={434} stroke="#a9814f" strokeWidth={10} strokeLinecap="round" />
          <path d="M110,470 L975,452 C950,540 880,588 800,592 L250,592 C180,590 130,548 110,470 Z" fill={WOOD} stroke="#3c2512" strokeWidth={6} />
          <path d="M128,512 L958,496 M160,552 L925,538" stroke="#6b4424" strokeWidth={5} fill="none" />
          <path d="M104,468 L980,450" stroke="#c08a52" strokeWidth={14} strokeLinecap="round" />
          {oars > 0.02 ? oar(shipped ? 34 : 0) : null}
        </svg>
        {['Alt-Ergo', 'Z3', 'cvc5'].map((n, i) => (
          <div key={n} style={{position: 'absolute', left: 426, top: 148 + i * 84, fontFamily: MONO, fontSize: 32, fontWeight: 700, color: INK, opacity: names[i], whiteSpace: 'nowrap'}}>
            {n} <span style={{color: '#b07410', opacity: marks, fontFamily: FONT, fontWeight: 800}}>?</span>
          </div>
        ))}
        {inset}
        {oars > 0.6 && oarLabel ? <div style={{position: 'absolute', left: (shipped ? 790 : bx) - 130, top: (shipped ? 522 : by) - 17, width: 260, textAlign: 'center', fontFamily: FONT, fontSize: 27, fontWeight: 800, color: INK, opacity: clamp01((oars - 0.6) * 3), transform: `rotate(${shipped ? 2 : -ang}deg)`, whiteSpace: 'nowrap'}}>proof assistant</div> : null}
        <div style={{position: 'absolute', left: 780, top: 388}}>{chip}</div>
        {hull}
      </div>
    );
  };

export const FILE = (f: string) => <M c={C.teal}>{f}</M>;
export {Svg};
