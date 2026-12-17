// Can It Do That?'s world: a newsroom. Newsprint, ink, a phone-sized post, the press. All drawn here.
import React from 'react';
import {loadFont} from '@remotion/google-fonts/PlayfairDisplay';
import {C, FONT, MONO, rgba, interpolate, rnd, CL} from './kit';
import {monoStack, R} from './palette';
import {paintRust} from './rustkit';

const pf = loadFont('normal', {weights: ['400', '700', '900'], subsets: ['latin']});
const pfi = loadFont('italic', {weights: ['700'], subsets: ['latin']});
export const SERIF = `${pf.fontFamily}, Georgia, serif`;
export const SERIF_I = `${pfi.fontFamily}, Georgia, serif`;
export const N = {paper: '#ece4d2', paperLo: '#d8cdb4', ink: '#26221b', soft: '#6d6453', rule: '#b4a88e', red: '#b3312d', glove: '#f3efe6', limb: '#7784a3', steel: '#8b93a3'};

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (t: number) => Math.max(0, Math.min(1, t));
export const smooth = (t: number) => { const x = clamp01(t); return x * x * (3 - 2 * x); };
/** Progress of f through [a, b], eased in and out. */
export const prog = (f: number, a: number, b: number) => smooth(interpolate(f, [a, b], [0, 1], CL));

// ---------------------------------------------------------------- ink on paper
const INK: Record<string, string> = {[R.kw]: '#5f3dc4', [R.type]: '#0b6e62', [R.val]: '#9a6200', [R.str]: '#8a5a12', [R.fn]: '#1f5fb4', [R.punct]: '#4a4437', [R.ident]: N.ink, [R.comment]: N.soft};
/** Rust in printer's inks, for setting on newsprint. */
export const InkRs: React.FC<{t: string}> = ({t}) => (
  <span style={{fontFamily: monoStack(MONO), whiteSpace: 'pre', color: N.ink}}>
    {paintRust(t).map((e, i) => React.isValidElement(e) ? React.cloneElement(e as React.ReactElement<any>, {key: i, style: {...(e.props as any).style, color: INK[(e.props as any).style.color] ?? N.ink}}) : e)}
  </span>
);

/** A sheet of newsprint. */
export const Sheet: React.FC<{x?: number; y?: number; w: number; h: number; rot?: number; flat?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> = ({x = 0, y = 0, w, h, rot = 0, flat, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, transform: rot ? `rotate(${rot}deg)` : undefined, background: `linear-gradient(112deg, #f3ecdc 0%, ${N.paper} 45%, ${N.paperLo} 100%)`, boxShadow: flat ? undefined : '0 18px 38px rgba(0,0,0,0.5), 0 2px 0 rgba(255,255,255,0.25) inset', borderRadius: 3, color: N.ink, ...style}}>
    {children}
  </div>
);

/** Columns of body type, as grey lines. */
export const Cols: React.FC<{x: number; y: number; w: number; h: number; n?: number; gap?: number; lh?: number; seed?: string; o?: number}> = ({x, y, w, h, n = 3, gap = 16, lh = 13, seed = 'c', o = 0.42}) => {
  const cw = (w - gap * (n - 1)) / n, rows = Math.floor(h / lh);
  return (
    <svg width={w} height={h} style={{position: 'absolute', left: x, top: y, overflow: 'visible'}}>
      {Array.from({length: n}, (_, c) => (
        <g key={c}>
          {c > 0 ? <line x1={c * (cw + gap) - gap / 2} y1={0} x2={c * (cw + gap) - gap / 2} y2={rows * lh - 6} stroke={N.rule} strokeWidth={1} opacity={Math.min(1, o * 4)} /> : null}
          {Array.from({length: rows}, (_, r) => {
            const end = rnd(`${seed}${c}-${r}`) < 0.16 || r === rows - 1;
            return <rect key={r} x={c * (cw + gap)} y={r * lh} width={end ? cw * (0.35 + 0.4 * rnd(`${seed}w${c}-${r}`)) : cw} height={lh * 0.42} rx={1} fill={N.soft} opacity={o} />;
          })}
        </g>
      ))}
    </svg>
  );
};

/** The front-page picture: a cup held up, in halftone greys. */
export const CupPhoto: React.FC<{w: number; h: number}> = ({w, h}) => (
  <svg width={w} height={h} viewBox="0 0 240 180" preserveAspectRatio="xMidYMid slice" style={{display: 'block'}}>
    <defs><linearGradient id="cupbg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4c4740" /><stop offset="1" stopColor="#8b8372" /></linearGradient>
      <linearGradient id="cup" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8d8778" /><stop offset="0.35" stopColor="#f6f1e4" /><stop offset="0.7" stopColor="#b8b09c" /><stop offset="1" stopColor="#6b6557" /></linearGradient></defs>
    <rect width={240} height={180} fill="url(#cupbg)" />
    {Array.from({length: 26}, (_, i) => <circle key={i} cx={rnd(`h${i}`) * 240} cy={128 + rnd(`v${i}`) * 48} r={9 + rnd(`r${i}`) * 5} fill="#2f2b25" opacity={0.75} />)}
    {[-1, 1].map(s => <path key={s} d={`M${120 + s * 58},180 C${120 + s * 62},120 ${120 + s * 44},96 ${120 + s * 24},84`} stroke="#2a261f" strokeWidth={17} fill="none" strokeLinecap="round" />)}
    <path d="M88,22 L152,22 C150,48 138,56 130,60 L110,60 C102,56 90,48 88,22 Z" fill="url(#cup)" />
    <rect x={108} y={60} width={24} height={9} fill="url(#cup)" /><rect x={101} y={69} width={38} height={16} fill="url(#cup)" /><rect x={97} y={86} width={46} height={16} fill="url(#cup)" />
    <rect x={93} y={103} width={54} height={30} fill="url(#cup)" /><rect x={93} y={112} width={54} height={2} fill="#6b6557" /><rect x={93} y={122} width={54} height={2} fill="#6b6557" />
  </svg>
);

/** The article: a broadsheet front page, 560 × 700 at s = 1. Field positions are in ART. */
export const ART = {w: 560, h: 700, headline: {x: 30, y: 100, w: 500, h: 118}, author: {x: 30, y: 232, w: 170, h: 34}, location: {x: 30, y: 274, w: 290, h: 34}};
export const ArticlePage: React.FC<{x: number; y: number; s?: number; rot?: number; o?: number; glow?: {headline?: number; author?: number; location?: number}; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, s = 1, rot = 0, o = 1, glow = {}, style, children}) => {
  const g = (k: 'headline' | 'author' | 'location') => glow[k] ? <div style={{position: 'absolute', left: ART[k].x - 8, top: ART[k].y - 4, width: ART[k].w + 16, height: ART[k].h + 8, borderRadius: 6, background: rgba('#ffbf5e', 0.42 * glow[k]!), outline: `3px solid ${rgba('#c07c10', glow[k]!)}`}} /> : null;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: ART.w, height: ART.h, transform: `rotate(${rot}deg) scale(${s})`, transformOrigin: '0 0', opacity: o, ...style}}>
      <Sheet w={ART.w} h={ART.h}>
        <div style={{position: 'absolute', left: 30, right: 30, top: 20, borderBottom: `4px double ${N.ink}`, height: 62, textAlign: 'center', fontFamily: SERIF, fontWeight: 900, fontSize: 43, letterSpacing: 0.5}}>The Daily Crate</div>
        {g('headline')}{g('author')}{g('location')}
        <div style={{position: 'absolute', left: ART.headline.x, top: ART.headline.y, width: 500, fontFamily: SERIF, fontWeight: 700, fontSize: 40, lineHeight: 1.36}}>Penguins win the Stanley Cup Championship!</div>
        <div style={{position: 'absolute', left: 30, top: 232, fontFamily: SERIF, fontWeight: 700, fontSize: 25}}>By Iceburgh</div>
        <div style={{position: 'absolute', left: 30, top: 276, fontFamily: FONT, fontWeight: 700, fontSize: 23}}>Pittsburgh, PA, USA</div>
        <div style={{position: 'absolute', left: 30, top: 326, width: 310, height: 206, border: `1px solid ${N.ink}`}}><CupPhoto w={308} h={204} /></div>
        <Cols x={360} y={330} w={170} h={206} n={1} seed="a1" />
        <Cols x={30} y={552} w={500} h={124} n={3} seed="a2" />
        {children}
      </Sheet>
    </div>
  );
};

/** The post on a phone, 300 × 560 at s = 1. Field positions are in PHO. */
export const PHO = {w: 300, h: 560, username: {x: 96, y: 84, w: 184, h: 40}, content: {x: 28, y: 152, w: 244, h: 190}};
export const PhonePost: React.FC<{x: number; y: number; s?: number; rot?: number; o?: number; glow?: {username?: number; content?: number}; style?: React.CSSProperties; blank?: boolean}> = ({x, y, s = 1, rot = 0, o = 1, glow = {}, style, blank}) => {
  const g = (k: 'username' | 'content') => glow[k] ? <div style={{position: 'absolute', left: PHO[k].x - 6, top: PHO[k].y - 2, width: PHO[k].w + 8, height: PHO[k].h + 8, borderRadius: 8, background: rgba('#ffbf5e', 0.24 * glow[k]!), outline: `3px solid ${rgba('#ffbf5e', glow[k]!)}`}} /> : null;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: PHO.w, height: PHO.h, transform: `rotate(${rot}deg) scale(${s})`, transformOrigin: '0 0', opacity: o, ...style}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 42, background: 'linear-gradient(135deg,#59617a,#262b38 35%,#1b1f29)', boxShadow: '0 18px 38px rgba(0,0,0,0.5)'}} />
      <div style={{position: 'absolute', left: 11, top: 11, right: 11, bottom: 11, borderRadius: 33, background: 'linear-gradient(180deg,#25314a,#1b2436)', overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 95, top: 14, width: 88, height: 16, borderRadius: 9, background: '#0d1017'}} />
      </div>
      {blank ? null : <>
        {g('username')}{g('content')}
        <svg style={{position: 'absolute', left: 28, top: 76}} width={58} height={58} viewBox="0 0 58 58">
          <circle cx={29} cy={29} r={28} fill="#e08a5b" /><path d="M13,20 C19,17 25,18 29,22 C33,18 39,17 45,20 L45,41 C39,38 33,39 29,43 C25,39 19,38 13,41 Z" fill="#fff6ea" /><path d="M29,22 L29,43" stroke="#e08a5b" strokeWidth={2.5} />
        </svg>
        <div style={{position: 'absolute', left: 98, top: 88, fontFamily: FONT, fontSize: 27, fontWeight: 800, color: '#fff'}}>horse_ebooks</div>
        <div style={{position: 'absolute', left: 28, top: 154, width: 244, fontFamily: FONT, fontSize: 28, fontWeight: 500, lineHeight: 1.32, color: '#e6ebf6'}}>unfortunately, as you probably already know, people</div>
        <div style={{position: 'absolute', left: 28, right: 28, top: 372, height: 2, background: 'rgba(255,255,255,0.16)'}} />
        <svg style={{position: 'absolute', left: 34, top: 394}} width={232} height={40} viewBox="0 0 232 40" fill="none" stroke="#93a0bd" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round">
          <path d="M6,20 C6,8 34,8 34,20 C34,30 20,32 14,30 L6,34 L8,27 C7,25 6,23 6,20 Z" />
          <path d="M100,14 L126,14 L126,24 M120,19 L126,26 L132,19 M134,30 L108,30 L108,20 M102,25 L108,18 L114,25" />
          <path d="M210,32 C196,24 192,16 198,10 C203,6 208,8 210,13 C212,8 217,6 222,10 C228,16 224,24 210,32 Z" />
        </svg>
        {[464, 486, 508].map((yy, i) => <div key={i} style={{position: 'absolute', left: 28, top: yy, width: [220, 180, 110][i], height: 8, borderRadius: 4, background: 'rgba(255,255,255,0.12)'}} />)}
      </>}
    </div>
  );
};

// ---------------------------------------------------------------- limbs, so that a page can raise a hand
/** A gloved hand. up: open, fingers up. Otherwise a fist/mitt. Centred on (0,0), about 60 wide. */
export const Hand: React.FC<{x: number; y: number; s?: number; rot?: number; open?: boolean; flip?: boolean; c?: string}> = ({x, y, s = 1, rot = 0, open = true, flip, c = N.glove}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${flip ? -s : s},${s})`} stroke="#2a2e3a" strokeWidth={2.6} strokeLinejoin="round">
    {open ? <>
      {[[-17, -42, -9], [-6, -50, -2], [6, -49, 4], [17, -40, 12]].map(([fx, fy, r], i) => <rect key={i} x={-6} y={0} width={12} height={40} rx={6} fill={c} transform={`translate(${fx},${fy}) rotate(${r})`} />)}
      <rect x={-6} y={-30} width={13} height={32} rx={6.5} fill={c} transform="translate(-24,4) rotate(-48)" />
      <path d="M-22,-10 C-22,-18 22,-18 22,-8 C23,14 14,24 0,24 C-14,24 -22,12 -22,-10 Z" fill={c} />
      <path d="M-19,-9 C-19,-15 19,-15 19,-7 L19,0 L-19,0 Z" fill={c} stroke="none" />
    </> : <ellipse cx={0} cy={0} rx={21} ry={18} fill={c} />}
    <rect x={-18} y={20} width={36} height={13} rx={5} fill="#cfd3dc" />
  </g>
);
/** An arm from a shoulder to a hand, with a bend. */
export const Arm: React.FC<{x1: number; y1: number; x2: number; y2: number; bend?: number; w?: number; hand?: number; open?: boolean; rot?: number; flip?: boolean; c?: string}> = ({x1, y1, x2, y2, bend = 30, w = 22, hand = 1, open = true, rot = 0, flip, c = N.limb}) => {
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1;
  const cx = (x1 + x2) / 2 - (dy / L) * bend, cy = (y1 + y2) / 2 + (dx / L) * bend;
  return <g><path d={`M${x1},${y1} Q${cx},${cy} ${x2},${y2}`} stroke="#2a2e3a" strokeWidth={w + 5} fill="none" strokeLinecap="round" /><path d={`M${x1},${y1} Q${cx},${cy} ${x2},${y2}`} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" />
    <Hand x={x2} y={y2 - 22 * hand} s={hand} open={open} rot={rot} flip={flip} /></g>;
};
/** Two legs with shoes under a body whose hips are at (x, y). step is a walk phase in radians (0 = standing). */
export const Legs: React.FC<{x: number; y: number; w?: number; h?: number; step?: number; amp?: number}> = ({x, y, w = 60, h = 70, step = 0, amp = 0}) => (
  <g>
    {[-1, 1].map(s => {
      const a = Math.sin(step + (s > 0 ? Math.PI : 0)) * amp, up = Math.max(0, Math.cos(step + (s > 0 ? Math.PI : 0))) * amp * 0.35;
      const hx = x + s * w / 2, fx = hx + a, fy = y + h - up;
      return <g key={s}><path d={`M${hx},${y} Q${hx + a * 0.2 + 5},${y + h * 0.5} ${fx},${fy}`} stroke="#2a2e3a" strokeWidth={19} fill="none" strokeLinecap="round" /><path d={`M${hx},${y} Q${hx + a * 0.2 + 5},${y + h * 0.5} ${fx},${fy}`} stroke={N.limb} strokeWidth={14} fill="none" strokeLinecap="round" />
        <path d={`M${fx - 12},${fy - 8} L${fx + 12},${fy - 8} C${fx + 34},${fy - 4} ${fx + 36},${fy + 12} ${fx + 30},${fy + 12} L${fx - 12},${fy + 12} Z`} fill="#b3312d" stroke="#2a2e3a" strokeWidth={2.5} /></g>;
    })}
  </g>
);

/** The late-news box: the one line kept open on a front page. w × 108. */
export const LateBox: React.FC<{x: number; y: number; w: number; o?: number; children?: React.ReactNode; glow?: number}> = ({x, y, w, o = 1, children, glow = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: 108, opacity: o, background: N.paper, boxShadow: `0 14px 30px rgba(0,0,0,0.45), 0 0 ${40 * glow}px ${rgba(C.gold, 0.6 * glow)}`, borderRadius: 3}}>
    <div style={{position: 'absolute', inset: 6, border: `2.5px solid ${N.ink}`}} />
    <div style={{position: 'absolute', left: 6, top: 6, height: 32, padding: '0 14px', background: N.red, color: '#fff6ea', fontFamily: FONT, fontWeight: 800, fontSize: 21, letterSpacing: 3, lineHeight: '32px'}}>LATE NEWS</div>
    <div style={{position: 'absolute', left: 24, right: 24, bottom: 20, borderBottom: `2px dashed ${N.soft}`}} />
    <div style={{position: 'absolute', left: 26, right: 20, top: 44, height: 42, display: 'flex', alignItems: 'center', fontFamily: SERIF, fontWeight: 700, fontSize: 27, whiteSpace: 'nowrap', color: N.ink}}>{children}</div>
  </div>
);

/** A press cylinder standing on end, rolling sideways: x is its centre, turn its rotation in px of surface. */
export const Cylinder: React.FC<{x: number; y: number; h: number; r?: number; turn: number}> = ({x, y, h, r = 120, turn}) => {
  const bars = 16;
  return (
    <div style={{position: 'absolute', left: x - r, top: y, width: 2 * r, height: h}}>
      <div style={{position: 'absolute', left: r - 20, top: -54, width: 40, height: h + 108, background: 'linear-gradient(90deg,#3b404c,#b7bdca 40%,#4a505e)', borderRadius: 6}} />
      <div style={{position: 'absolute', left: r - 34, top: -22, width: 68, height: h + 44, background: 'linear-gradient(90deg,#3b404c,#d5dae4 40%,#4a505e)', borderRadius: 6}} />
      <div style={{position: 'absolute', inset: 0, borderRadius: 10, overflow: 'hidden', background: '#6f7788', boxShadow: '0 20px 60px rgba(0,0,0,0.6)'}}>
        <svg width={2 * r} height={h} style={{position: 'absolute', inset: 0}}>
          {/* raised type on the plate, foreshortened toward the edges as it turns */}
          {Array.from({length: bars}, (_, i) => {
            const a = ((i / bars) * 2 * Math.PI + turn / r) % (2 * Math.PI);
            const c = Math.cos(a); if (c <= 0.06) return null;
            const px = r + Math.sin(a) * r, bw = r * 0.2 * c;
            return Array.from({length: Math.floor(h / 34)}, (_, k) => {
              const t = rnd(`cy${i}-${k}`);
              return t < 0.16 ? null : <rect key={`${i}-${k}`} x={px - bw / 2} y={10 + k * 34 + (t < 0.4 ? 7 : 0)} width={bw} height={t < 0.4 ? 12 : 24} rx={1.5} fill="#2b303b" opacity={0.4 + 0.5 * c} />;
            });
          })}
        </svg>
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(8,10,16,0.85) 0%, rgba(8,10,16,0.15) 22%, rgba(255,255,255,0.5) 38%, rgba(255,255,255,0.05) 52%, rgba(8,10,16,0.35) 78%, rgba(8,10,16,0.9) 100%)'}} />
      </div>
    </div>
  );
};

/** The question card, on a stick. (x, y) is the card's top left. */
export const AskCard: React.FC<{x: number; y: number; w?: number; t?: string; rot?: number; stick?: number; s?: number}> = ({x, y, w = 290, t = 'summarize?', rot = 0, stick = 260, s = 36}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: 110, transform: `rotate(${rot}deg)`, transformOrigin: `50% ${110 + stick}px`}}>
    <div style={{position: 'absolute', left: w / 2 - 8, top: 60, width: 16, height: 50 + stick, background: 'linear-gradient(90deg,#8d6a3b,#c79b62,#7b5b31)', borderRadius: 5}} />
    <div style={{position: 'absolute', inset: 0, borderRadius: 12, background: '#fbf6ea', border: `5px solid ${C.blue}`, boxShadow: '0 12px 26px rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: monoStack(MONO), fontWeight: 700, fontSize: s, color: '#1f5fb4'}}>{t}</div>
  </div>
);

/** A byline as a newspaper sets it: the trait large, "for Type" smaller under it, between rules. */
export const Byline: React.FC<{x: number; y: number; w?: number; type: string; p?: number; hot?: number}> = ({x, y, w = 360, type, p = 1, hot = 0}) => (
  <Sheet x={x} y={y} w={w} h={150} style={{transform: `translateX(${(1 - p) * -60}px)`, opacity: clamp01(p * 1.5)}}>
    <div style={{position: 'absolute', left: 22, right: 22, top: 16, borderTop: `4px double ${N.ink}`}} />
    <div style={{position: 'absolute', left: 22, right: 22, bottom: 16, borderTop: `2px solid ${N.ink}`, transform: `scaleX(${p})`, transformOrigin: '0 0'}} />
    <div style={{position: 'absolute', left: 22, top: 26, fontFamily: SERIF, fontWeight: 900, fontSize: 50, lineHeight: 1.1}}><span style={{background: rgba('#ffbf5e', 0.75 * hot), boxShadow: `0 0 0 5px ${rgba('#ffbf5e', 0.75 * hot)}`}}>Summary</span></div>
    <div style={{position: 'absolute', left: 22, top: 90, fontFamily: SERIF_I, fontStyle: 'italic', fontWeight: 700, fontSize: 30, lineHeight: 1.1}}><span style={{background: rgba('#ffbf5e', 0.75 * hot), boxShadow: `0 0 0 4px ${rgba('#ffbf5e', 0.75 * hot)}`}}>for</span> {type}</div>
  </Sheet>
);

/** A telegram form. */
export const Telegram: React.FC<{x: number; y: number; w?: number; to: string; t: string; rot?: number; s?: number; o?: number}> = ({x, y, w = 360, to, t, rot = 0, s = 1, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: 170, transform: `rotate(${rot}deg) scale(${s})`, opacity: o, background: 'linear-gradient(160deg,#f2dc9f,#e2c67d)', boxShadow: '0 14px 28px rgba(0,0,0,0.5)', borderRadius: 3, color: N.ink}}>
    <div style={{position: 'absolute', left: 16, right: 16, top: 12, display: 'flex', justifyContent: 'space-between', borderBottom: `3px solid ${N.ink}`, paddingBottom: 5, fontFamily: FONT, fontWeight: 800, fontSize: 20, letterSpacing: 3}}><span>TELEGRAM</span></div>
    <div style={{position: 'absolute', left: 16, top: 54, fontFamily: FONT, fontWeight: 600, fontSize: 21, color: '#6c5722'}}>to {to}</div>
    <div style={{position: 'absolute', left: 16, right: 16, top: 90, height: 54, background: '#fbf3da', border: `1.5px solid ${rgba(N.ink, 0.35)}`, display: 'flex', alignItems: 'center', paddingLeft: 14, fontFamily: monoStack(MONO), fontWeight: 700, fontSize: 34, letterSpacing: 1}}>{t}</div>
  </div>
);

/** A press pass on a ribbon; (x, y) is where the ribbon meets the neck. */
export const Pass: React.FC<{x: number; y: number; t?: string; s?: number; ok?: number}> = ({x, y, t = 'Summary', s = 1, ok = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-38,-34 L0,20 L38,-34" fill="none" stroke={C.red} strokeWidth={8} />
    <rect x={-72} y={18} width={144} height={84} rx={9} fill="#fbf6ea" stroke={ok > 0.5 ? C.green : '#2a2e3a'} strokeWidth={ok > 0.5 ? 7 : 3} />
    <rect x={-72} y={18} width={144} height={30} rx={9} fill="#2f5fa8" /><rect x={-72} y={36} width={144} height={12} fill="#2f5fa8" />
    <text x={0} y={41} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={22} letterSpacing={4} fill="#fff">PRESS</text>
    <text x={0} y={84} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={29} fill="#0b6e62">{t}</text>
  </g>
);

/** A person in silhouette from the chest up, seen from behind or in shadow. Base at (x, y). */
export const Bust: React.FC<{x: number; y: number; s?: number; c?: string; hat?: boolean}> = ({x, y, s = 1, c = '#0f1218', hat}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} fill={c}>
    <path d="M-92,0 C-92,-70 -58,-92 -24,-98 L-20,-124 L20,-124 L24,-98 C58,-92 92,-70 92,0 Z" />
    <ellipse cx={0} cy={-156} rx={39} ry={46} />
    {hat ? <path d="M-62,-178 C-30,-190 30,-190 62,-178 C62,-170 30,-168 0,-168 C-30,-168 -62,-170 -62,-178 Z M-38,-182 C-38,-222 38,-222 38,-182 Z" /> : <path d="M-39,-168 C-40,-212 40,-212 39,-168 C28,-190 -20,-186 -39,-168 Z" />}
  </g>
);

/** A whiteboard in an aluminium frame, with a pen tray. */
export const Board: React.FC<{x: number; y: number; w: number; h: number; children?: React.ReactNode}> = ({x, y, w, h, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 10, background: 'linear-gradient(135deg,#f4f6f8,#dfe4ea 60%,#eef1f5)', border: '13px solid #9aa3b3', boxShadow: '0 20px 44px rgba(0,0,0,0.5), inset 0 0 18px rgba(40,50,70,0.25)'}} />
    <div style={{position: 'absolute', left: w * 0.3, width: w * 0.4, top: h - 8, height: 16, borderRadius: 4, background: '#7a8394', boxShadow: '0 8px 14px rgba(0,0,0,0.4)'}} />
    {[[0.36, N.red], [0.46, '#1f5fb4'], [0.56, '#26221b']].map(([t, c], i) => <div key={i} style={{position: 'absolute', left: w * (t as number), top: h - 16, width: 74, height: 11, borderRadius: 5, background: c as string}} />)}
    {children}
  </div>
);

/** One run of characters of a compiler message, redrawn in the colour rustc gives it. The shared card colours a whole
    underline line by its first mark, so a line with both ---- and ^^^^ needs the other one put right. (x, y) is the card's. */
export const Recolor: React.FC<{g: {colX: (c: number) => number; lineTop: (i: number) => number; lh: number; cw: number}; line: number; col: number; t: string; s: number; c: string; o?: number}> = ({g, line, col, t, s, c, o = 1}) => o > 0 ? (
  <div style={{position: 'absolute', left: g.colX(col), top: g.lineTop(line), height: g.lh, lineHeight: `${g.lh}px`, width: t.length * g.cw, background: R.term, fontFamily: monoStack(MONO), fontSize: s, fontWeight: 700, whiteSpace: 'pre', color: c, opacity: o}}>{t}</div>
) : null;
