// One Request at a Time: the three drawings shared by all three parts (outline Appendix C).
//   1. Browser   the browser card: tab title, address bar, a page area that is blank, checkered, a page,
//                an error line, or whatever the scene puts in it (children).
//   2. Token     the request tokens: `/` round, `/sleep` clock-faced, any other path question-marked.
//   3. The barber's shop: Chair (turns, can be sketched in outline, can take a sitter, a dryer hood and dial),
//      Lamp, Mirror, Station (mirror + lamp + chair), Bench, Bell, Door (with a two-sided hanging Sign),
//      Hooks (aprons hung or not), Person (a silhouette: front, side or top view; never a face),
//      Interior (back wall and floor), ShopFront (the street side, with the inside seen through the window),
//      and Shop, which lays out a whole room: door, bench and bell, hooks and aprons, 1 to 4 stations.
// This file is copied byte for byte into part1, part2 and part3 (video/src/shop.tsx). Don't edit one copy.
// Every drawing is SVG, placed by the point where it stands on the floor, and scaled by s. State comes in as
// props the scene computes from the frame; nothing here animates by itself.
import React from 'react';
import {C, FONT, MONO, rgba} from './kit';
import {monoStack} from './palette';

// ------------------------------------------------------------------------------------------ helpers
type Pt = [number, number];
const cl01 = (t: number) => Math.max(0, Math.min(1, t));
const lerpN = (a: number, b: number, t: number) => a + (b - a) * t;
const hex3 = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
/** Mix two #rrggbb colours. */
export const shopMix = (a: string, b: string, t: number) => {
  const A = hex3(a), B = hex3(b);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * cl01(t)).toString(16).padStart(2, '0')).join('');
};
const dk = (c: string, t = 0.35) => shopMix(c, '#000000', t);
const lt = (c: string, t = 0.2) => shopMix(c, '#ffffff', t);
/** Brightness k: below 1 darkens, above 1 lightens. */
const shade = (c: string, k: number) => (k < 1 ? dk(c, 1 - k) : lt(c, Math.min(0.6, k - 1)));
const useUid = () => 's' + React.useId().replace(/[^a-z0-9]/gi, '');
const mono = monoStack(MONO);

/** Worker colours, fixed for every part: worker 0 blue, 1 teal, 2 gold, 3 violet; the main thread cream. */
export const WORKER = [C.blue, C.teal, C.gold, C.violet];
export const MAIN_C = '#f3efe6';
/** Neutral silhouette colour for customers. */
export const CUSTOMER = '#858da0';
export const BRASS = '#d4a443';
const LEATHER = '#7b2f2c', PORCELAIN = '#ddd5c4', CHROME = '#c3c9d4', WOOD = '#5a3b27', INK = '#262321', CREAM = '#efe7d4';

// ------------------------------------------------------------------------------------------ 1. browser card
export type Page = 'none' | 'blank' | 'checker' | 'hello' | 'oops' | 'error';
const TAB_H = 50, BAR_H = 58;
/** Where a browser card's parts sit on the frame (for pointers, effects over the page area, and so on). */
export const browserGeom = (x: number, y: number, w: number, h: number, s = 1) => {
  const top = Math.round((TAB_H + BAR_H) * s);
  return {
    page: {x, y: y + top, w, h: h - top},
    url: {x: x + Math.round(150 * s), y: y + Math.round((TAB_H + BAR_H / 2) * s)},
    tab: {x: x + Math.round(120 * s), y: y + Math.round(TAB_H / 2 * s)},
  };
};
export type BrowserProps = {
  x: number; y: number; w: number; h: number; s?: number; o?: number;
  url?: string;              // text in the address bar, e.g. '127.0.0.1:7878/sleep'
  typed?: number;            // characters of url shown (typing in); a caret shows while typing
  tab?: string;              // the tab title: the page's <title>, or the address while there is none
  page?: Page;               // what the page area shows
  error?: string;            // the line shown when page is 'error'
  loading?: number;          // when set, the tab shows a spinner at this angle (degrees): the scene turns it
  pageO?: number;            // opacity of the page's content (not its ground), for pages coming in
  style?: React.CSSProperties;
  children?: React.ReactNode; // drawn over the page area; (0,0) is the page area's top left
};
const Spinner: React.FC<{a: number; r: number}> = ({a, r}) => (
  <svg width={2 * r + 4} height={2 * r + 4} style={{display: 'block'}}>
    <circle cx={r + 2} cy={r + 2} r={r} fill="none" stroke={rgba(C.text, 0.18)} strokeWidth={r * 0.36} />
    <circle cx={r + 2} cy={r + 2} r={r} fill="none" stroke={C.blue} strokeWidth={r * 0.36} strokeLinecap="round" strokeDasharray={`${r * 2.2} ${r * 10}`} transform={`rotate(${a} ${r + 2} ${r + 2})`} />
  </svg>
);
const PageIcon: React.FC<{r: number}> = ({r}) => (
  <svg width={2 * r + 4} height={2 * r + 4} style={{display: 'block'}}>
    <circle cx={r + 2} cy={r + 2} r={r} fill="none" stroke={rgba(C.text, 0.55)} strokeWidth={2} />
    <ellipse cx={r + 2} cy={r + 2} rx={r * 0.45} ry={r} fill="none" stroke={rgba(C.text, 0.55)} strokeWidth={1.6} />
    <path d={`M2,${r + 2} h${2 * r} M${r * 0.3 + 2},${r * 0.5 + 2} h${r * 1.4} M${r * 0.3 + 2},${r * 1.5 + 2} h${r * 1.4}`} stroke={rgba(C.text, 0.55)} strokeWidth={1.6} />
  </svg>
);
/** The page as a browser draws an unstyled HTML file: white, black serif text, default margins. */
const SERIF = '"Times New Roman", Times, serif';
const HtmlPage: React.FC<{h1: string; p: string; s: number}> = ({h1, p, s}) => (
  <div style={{position: 'absolute', left: 24 * s, top: 14 * s, right: 24 * s, fontFamily: SERIF, color: '#000'}}>
    <div style={{fontSize: 60 * s, fontWeight: 700, lineHeight: 1.15, margin: `${20 * s}px 0 ${18 * s}px`}}>{h1}</div>
    <div style={{fontSize: 30 * s, lineHeight: 1.3}}>{p}</div>
  </div>
);
export const Browser: React.FC<BrowserProps> = ({x, y, w, h, s = 1, o = 1, url = '127.0.0.1:7878/', typed, tab, page = 'blank', error = '', loading, pageO = 1, style, children}) => {
  const g = browserGeom(0, 0, w, h, s);
  const n = typed === undefined ? url.length : Math.max(0, Math.min(url.length, Math.floor(typed)));
  const typing = typed !== undefined && n < url.length;
  const tabTitle = tab ?? url.replace(/\/$/, '');
  const ground = page === 'none' ? 'transparent' : page === 'error' ? '#f1f2f4' : '#ffffff';
  const tabW = Math.min(w - 170 * s, 330 * s);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, ...style}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 16 * s, background: '#2b3039', border: `2px solid #3f4653`, boxShadow: '0 22px 50px rgba(0,0,0,0.5)', overflow: 'hidden'}}>
        {/* tab strip */}
        <div style={{position: 'absolute', left: 0, top: 0, right: 0, height: TAB_H * s, background: '#1c2027'}}>
          {[C.red, C.gold, C.green].map((c, k) => <div key={k} style={{position: 'absolute', left: (20 + k * 24) * s, top: (TAB_H / 2 - 7) * s, width: 14 * s, height: 14 * s, borderRadius: 7 * s, background: rgba(c, 0.8)}} />)}
          <div style={{position: 'absolute', left: 104 * s, bottom: 0, width: tabW, height: (TAB_H - 10) * s, background: '#2b3039', borderRadius: `${12 * s}px ${12 * s}px 0 0`, display: 'flex', alignItems: 'center', gap: 10 * s, paddingLeft: 14 * s, paddingRight: 14 * s, boxSizing: 'border-box'}}>
            <div style={{flex: 'none'}}>{loading !== undefined ? <Spinner a={loading} r={9 * s} /> : <PageIcon r={9 * s} />}</div>
            <div style={{fontFamily: FONT, fontSize: 22 * s, fontWeight: 600, color: C.text, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', minWidth: 0}}>{tabTitle}</div>
          </div>
        </div>
        {/* toolbar: back, forward, reload, address */}
        <div style={{position: 'absolute', left: 0, top: TAB_H * s, right: 0, height: BAR_H * s, background: '#2b3039', borderBottom: '1px solid #3f4653'}}>
          <svg width={110 * s} height={BAR_H * s} style={{position: 'absolute', left: 14 * s, top: 0}} viewBox={`0 0 110 ${BAR_H}`}>
            <g stroke={rgba(C.text, 0.55)} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path d={`M22,${BAR_H / 2} h-14 m6,-7 l-6,7 l6,7`} /><path d={`M42,${BAR_H / 2} h14 m-6,-7 l6,7 l-6,7`} opacity={0.5} />
              <path d={`M96,${BAR_H / 2} a10,10 0 1 1 -3,-7`} /><path d={`M94,${BAR_H / 2 - 13} v7 h-7`} />
            </g>
          </svg>
          <div style={{position: 'absolute', left: 130 * s, right: 18 * s, top: 9 * s, bottom: 9 * s, borderRadius: 999, background: '#1a1d23', display: 'flex', alignItems: 'center', paddingLeft: 18 * s, gap: 12 * s, overflow: 'hidden'}}>
            <svg width={20 * s} height={20 * s} viewBox="0 0 20 20" style={{flex: 'none'}}><circle cx={10} cy={10} r={8.5} fill="none" stroke={rgba(C.text, 0.5)} strokeWidth={1.8} /><path d="M10,9 v5 M10,5.6 v0.4" stroke={rgba(C.text, 0.6)} strokeWidth={2.2} strokeLinecap="round" /></svg>
            <div style={{fontFamily: FONT, fontSize: 25 * s, fontWeight: 500, color: C.text, whiteSpace: 'pre'}}>
              {url.slice(0, n)}{typing ? <span style={{display: 'inline-block', width: 2.5 * s, height: 26 * s, marginLeft: 1, verticalAlign: -4 * s, background: C.text}} /> : null}
            </div>
          </div>
        </div>
        {/* the page */}
        <div style={{position: 'absolute', left: 0, top: g.page.y, width: w, height: g.page.h, background: ground, overflow: 'hidden'}}>
          {page === 'checker' ? <div style={{position: 'absolute', inset: 0, backgroundColor: '#ffffff', backgroundImage: 'conic-gradient(#cfcfcf 25%, #ffffff 0 50%, #cfcfcf 0 75%, #ffffff 0)', backgroundSize: `${40 * s}px ${40 * s}px`}} /> : null}
          <div style={{position: 'absolute', inset: 0, opacity: pageO}}>
            {page === 'hello' ? <HtmlPage h1="Hello!" p="Hi from Rust" s={s} /> : null}
            {page === 'oops' ? <HtmlPage h1="Oops!" p="Sorry, I don't know what you're asking for." s={s} /> : null}
            {page === 'error' ? (
              <div style={{position: 'absolute', left: 40 * s, right: 40 * s, top: '50%', transform: 'translateY(-50%)', display: 'flex', alignItems: 'center', gap: 22 * s}}>
                <svg width={54 * s} height={64 * s} viewBox="0 0 54 64" style={{flex: 'none'}}><path d="M4,4 h32 l14,14 v42 h-46 Z" fill="#dfe1e5" stroke="#9aa0a8" strokeWidth={3} strokeLinejoin="round" /><path d="M36,4 v14 h14" fill="none" stroke="#9aa0a8" strokeWidth={3} strokeLinejoin="round" /><path d="M17,30 l20,20 M37,30 l-20,20" stroke="#8a9099" strokeWidth={4} strokeLinecap="round" /></svg>
                <div style={{fontFamily: FONT, fontSize: 28 * s, fontWeight: 600, color: '#3c4043', lineHeight: 1.3}}>{error}</div>
              </div>
            ) : null}
          </div>
          {children}
        </div>
      </div>
    </div>
  );
};

// ------------------------------------------------------------------------------------------ 2. request tokens
export type TokenKind = 'root' | 'sleep' | 'other';
export type TokenProps = {x: number; y: number; r?: number; kind?: TokenKind; dial?: number; rot?: number; o?: number; lit?: number; face?: string; rim?: string};
/** A request token, centred at (x, y). Shape, not colour, tells them apart: `/` plain round, `/sleep` a clock
    face (dial = seconds gone, 0..5: the hand and a gold wedge follow it), any other path a question mark.
    rot turns the whole token (rolling); lit adds a ring of light. */
export const Token: React.FC<TokenProps> = ({x, y, r = 40, kind = 'root', dial, rot = 0, o = 1, lit = 0, face = CREAM, rim = '#5d6475'}) => {
  const id = useUid();
  const sec = dial === undefined ? undefined : Math.max(0, Math.min(5, dial));
  const ang = sec === undefined ? 300 : (sec / 5) * 360;
  const wedge = (a: number) => {
    if (a <= 0) return '';
    if (a >= 359.9) return `M0,${-r * 0.7} A${r * 0.7},${r * 0.7} 0 1 1 -0.01,${-r * 0.7} Z`;
    const ra = (a - 90) * Math.PI / 180, R0 = r * 0.7;
    return `M0,0 L0,${-R0} A${R0},${R0} 0 ${a > 180 ? 1 : 0} 1 ${Math.cos(ra) * R0},${Math.sin(ra) * R0} Z`;
  };
  return (
    <g transform={`translate(${x},${y})`} opacity={o}>
      <defs>
        <radialGradient id={id + 'f'} cx="0.36" cy="0.3" r="0.8"><stop offset="0" stopColor={lt(face, 0.5)} /><stop offset="0.6" stopColor={face} /><stop offset="1" stopColor={dk(face, 0.22)} /></radialGradient>
        <linearGradient id={id + 'r'} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={lt(rim, 0.35)} /><stop offset="1" stopColor={dk(rim, 0.35)} /></linearGradient>
      </defs>
      {lit > 0 ? <circle r={r * 1.28} fill="none" stroke={C.gold} strokeWidth={r * 0.12} opacity={lit} /> : null}
      <ellipse cx={r * 0.12} cy={r * 0.98} rx={r * 0.86} ry={r * 0.18} fill="#000" opacity={0.32} />
      <circle r={r} fill={`url(#${id}r)`} />
      <circle r={r * 0.84} fill={`url(#${id}f)`} />
      <g transform={`rotate(${rot})`}>
        {kind === 'root' ? <><circle r={r * 0.6} fill="none" stroke={dk(face, 0.2)} strokeWidth={r * 0.05} /><circle r={r * 0.6} fill="none" stroke={lt(face, 0.6)} strokeWidth={r * 0.025} transform={`translate(${-r * 0.02},${-r * 0.03})`} /></> : null}
        {kind === 'sleep' ? <g>
          {sec !== undefined && sec > 0 ? <path d={wedge(ang)} fill={C.gold} opacity={0.55} /> : null}
          {Array.from({length: 12}, (_, i) => <line key={i} x1={0} y1={-r * 0.7} x2={0} y2={-r * (i % 3 ? 0.62 : 0.54)} stroke={INK} strokeWidth={r * (i % 3 ? 0.045 : 0.08)} transform={`rotate(${i * 30})`} />)}
          <line x1={0} y1={0} x2={0} y2={-r * 0.36} stroke={INK} strokeWidth={r * 0.1} strokeLinecap="round" transform={`rotate(${sec === undefined ? 60 : 0})`} />
          <line x1={0} y1={0} x2={0} y2={-r * 0.6} stroke={sec === undefined ? INK : '#8a5a10'} strokeWidth={r * 0.065} strokeLinecap="round" transform={`rotate(${ang})`} />
          <circle r={r * 0.08} fill={INK} />
        </g> : null}
        {kind === 'other' ? <text x={0} y={r * 0.36} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={r * 1.05} fill={INK}>?</text> : null}
      </g>
      <path d={`M${-r * 0.62},${-r * 0.5} A${r * 0.8},${r * 0.8} 0 0 1 ${-r * 0.1},${-r * 0.78}`} stroke="#fff" strokeOpacity={0.5} strokeWidth={r * 0.07} fill="none" strokeLinecap="round" />
    </g>
  );
};

// ------------------------------------------------------------------------------------------ 3a. a tiny box projector
// The chair and the bench are built from boxes in 3D (x right, y up, z toward the viewer), turned by yaw about the
// vertical axis, seen with the camera tilted down by pitch (0 = level, PI/2 = straight down), and drawn far to near.
type V3 = [number, number, number];
type Box = {c: V3; h: V3; col: string; front?: boolean; tufts?: boolean};
const LIGHT: V3 = (() => { const v: V3 = [-0.5, 0.72, 0.55]; const m = Math.hypot(...v); return v.map(a => a / m) as V3; })();
const FACES: {n: V3; k: number[]}[] = [
  {n: [1, 0, 0], k: [1, 3, 7, 5]}, {n: [-1, 0, 0], k: [0, 4, 6, 2]}, {n: [0, 1, 0], k: [2, 6, 7, 3]},
  {n: [0, -1, 0], k: [0, 1, 5, 4]}, {n: [0, 0, 1], k: [4, 5, 7, 6]}, {n: [0, 0, -1], k: [0, 2, 3, 1]},
];
type Poly = {pts: Pt[]; depth: number; fill: string; front: boolean; key: string; tufts?: Pt[]};
const turn = (p: V3, yaw: number): V3 => [p[0] * Math.cos(yaw) + p[2] * Math.sin(yaw), p[1], -p[0] * Math.sin(yaw) + p[2] * Math.cos(yaw)];
const view = (p: V3, pitch: number): [number, number, number] => [p[0], -p[1] * Math.cos(pitch) + p[2] * Math.sin(pitch), p[2] * Math.cos(pitch) + p[1] * Math.sin(pitch)];
function boxPolys(boxes: Box[], yaw: number, pitch: number): Poly[] {
  const out: Poly[] = [];
  boxes.forEach((b, bi) => {
    const corner = (i: number): V3 => [b.c[0] + (i & 1 ? 1 : -1) * b.h[0], b.c[1] + (i & 2 ? 1 : -1) * b.h[1], b.c[2] + (i & 4 ? 1 : -1) * b.h[2]];
    const P = Array.from({length: 8}, (_, i) => view(turn(corner(i), yaw), pitch));
    FACES.forEach((f, fi) => {
      const n = turn(f.n, yaw);
      const vz = n[2] * Math.cos(pitch) + n[1] * Math.sin(pitch);
      if (vz <= 0.002) return;
      const lum = 0.5 + 0.62 * Math.max(0, n[0] * LIGHT[0] + n[1] * LIGHT[1] + n[2] * LIGHT[2]);
      const pts = f.k.map(i => [P[i][0], P[i][1]] as Pt);
      const depth = f.k.reduce((a, i) => a + P[i][2], 0) / 4;
      let tufts: Pt[] | undefined;
      if (b.tufts && fi === 4) {
        tufts = [];
        for (const tx of [-0.5, 0, 0.5]) for (const ty of [-0.45, 0.1, 0.6]) {
          const q = view(turn([b.c[0] + tx * b.h[0], b.c[1] + ty * b.h[1], b.c[2] + b.h[2]], yaw), pitch);
          tufts.push([q[0], q[1]]);
        }
      }
      out.push({pts, depth, fill: shade(b.col, lum), front: !!b.front, key: `${bi}-${fi}`, tufts});
    });
  });
  return out.sort((a, b) => a.depth - b.depth);
}
const polyD = (pts: Pt[]) => 'M' + pts.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' L') + ' Z';
/** Draw projected faces: solid with soft edges, or as an outline sketched on (ghost 0..1 of the stroke drawn). */
const Faces: React.FC<{polys: Poly[]; ghost?: number; gc?: string; dark?: number}> = ({polys, ghost, gc = MAIN_C, dark = 0}) => (
  <>{polys.map(p => ghost !== undefined
    ? <path key={p.key} d={polyD(p.pts)} fill="none" stroke={gc} strokeWidth={2.5} strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - cl01(ghost)} opacity={0.8} />
    : <g key={p.key}><path d={polyD(p.pts)} fill={dk(p.fill, dark)} stroke={dk(p.fill, dark)} strokeWidth={5} strokeLinejoin="round" />{p.tufts?.map((t, i) => <circle key={i} cx={t[0]} cy={t[1]} r={4} fill={dk(p.fill, 0.4 + 0.6 * dark)} />)}</g>)}</>
);

// ------------------------------------------------------------------------------------------ 3b. chair, lamp, mirror, station
const PITCH = 0.2;
const CHAIR_BOXES: Box[] = [
  {c: [0, 128, -2], h: [82, 20, 76], col: LEATHER},                    // seat
  {c: [0, 258, -72], h: [76, 100, 12], col: LEATHER, tufts: true},     // back
  {c: [0, 356, -74], h: [7, 8, 5], col: CHROME},                       // headrest stem
  {c: [0, 384, -68], h: [46, 20, 12], col: LEATHER},                   // headrest
  {c: [-92, 150, -6], h: [8, 32, 66], col: PORCELAIN, front: true},    // side panels
  {c: [92, 150, -6], h: [8, 32, 66], col: PORCELAIN, front: true},
  {c: [-94, 192, -2], h: [14, 9, 72], col: LEATHER, front: true},      // arm pads
  {c: [94, 192, -2], h: [14, 9, 72], col: LEATHER, front: true},
  {c: [0, 80, 86], h: [8, 40, 6], col: CHROME, front: true},           // footrest bar
  {c: [0, 42, 122], h: [62, 5, 26], col: CHROME, front: true},         // footrest
];
/** Where a sitter goes in a Chair (chair-local, front view at the default pitch): feet on the footrest, seat height above them. */
export const CHAIR_SIT = (() => { const f = view([0, 47, 122], PITCH), st = view([0, 148, 40], PITCH); return {feet: Math.round(f[1]), seat: Math.round(f[1] - st[1])}; })();
export type ChairProps = {
  x: number; y: number; s?: number; o?: number;
  yaw?: number;            // turn (radians); 0 faces us
  pitch?: number;          // camera tilt (radians); about 0.2 by default, PI/2 seen from above
  ghost?: number;          // draw only an outline, sketched on (0..1 of it drawn)
  gc?: string;             // the outline's colour
  hood?: number;           // a dryer hood on a stand behind the chair: 0 raised, 1 lowered over the sitter's head
  dial?: number;           // the hood's dial, 0..5 seconds; shown when hood is given
  dialC?: string;          // colour of the dial's arc
  dark?: number;           // 0 as lit .. 1 black: a chair in an unlit room
  children?: React.ReactNode; // the sitter, in chair-local units: <Person x={0} y={CHAIR_SIT.feet} sit={1} seat={CHAIR_SIT.seat} />
};
/** A barber's chair: porcelain base, chrome column and footrest, oxblood leather with a tufted back. Stands at (x, y). */
export const Chair: React.FC<ChairProps> = ({x, y, s = 1, o = 1, yaw = 0, pitch = PITCH, ghost, gc, hood, dial = 0, dialC = C.gold, dark = 0, children}) => {
  const D = (c: string) => dk(c, dark);
  const id = useUid();
  const polys = boxPolys(CHAIR_BOXES, yaw, pitch);
  const back = children ? polys.filter(p => !p.front) : polys, front = children ? polys.filter(p => p.front) : [];
  const cp = Math.cos(pitch), sp = Math.sin(pitch);
  const colTop = -112 * cp;
  const hy = hood === undefined ? 0 : lerpN(-412, -340, cl01(hood));
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <defs>
        <linearGradient id={id + 'c'} x1="0" x2="1"><stop offset="0" stopColor={D('#6c7383')} /><stop offset="0.35" stopColor={D('#f1f4f8')} /><stop offset="0.7" stopColor={D('#a8afbd')} /><stop offset="1" stopColor={D('#555c6a')} /></linearGradient>
        <radialGradient id={id + 'b'} cx="0.4" cy="0.3"><stop offset="0" stopColor={D('#f6f1e6')} /><stop offset="1" stopColor={D('#b9b09c')} /></radialGradient>
      </defs>
      {ghost === undefined ? <ellipse cx={8} cy={4} rx={118} ry={Math.max(8, 118 * sp * 0.9)} fill="#000" opacity={0.35} /> : null}
      {/* the hood's stand, behind everything */}
      {hood !== undefined && ghost === undefined ? <g>
        <rect x={-150} y={-6} width={60} height={10} rx={5} fill="#2e333d" /><rect x={-126} y={hy + 30} width={12} height={-hy - 34} fill={`url(#${id}c)`} />
        <path d={`M-120,${hy + 34} Q-120,${hy + 4} -84,${hy + 4} L-40,${hy + 4}`} stroke="#9aa2b2" strokeWidth={10} fill="none" />
      </g> : null}
      {/* pedestal: round, so it doesn't turn */}
      {ghost === undefined ? <g>
        <ellipse cx={0} cy={0} rx={86} ry={Math.max(6, 86 * sp)} fill={D('#8f8776')} />
        <rect x={-86} y={-14 * cp} width={172} height={14 * cp} fill={D('#a59c89')} />
        <ellipse cx={0} cy={-14 * cp} rx={86} ry={Math.max(6, 86 * sp)} fill={`url(#${id}b)`} />
        {cp > 0.3 ? <><rect x={-18} y={colTop} width={36} height={-colTop - 14 * cp} fill={`url(#${id}c)`} /><rect x={-26} y={-14 * cp - 16} width={52} height={14} rx={5} fill={D('#9aa2b2')} /></> : null}
      </g> : <ellipse cx={0} cy={-7} rx={86} ry={Math.max(6, 86 * sp)} fill="none" stroke={gc ?? MAIN_C} strokeWidth={2.5} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - cl01(ghost)} opacity={0.8} />}
      <Faces polys={back} ghost={ghost} gc={gc} dark={dark} />
      {children}
      <Faces polys={front} ghost={ghost} gc={gc} dark={dark} />
      {/* the hood itself, over the sitter's head */}
      {hood !== undefined && ghost === undefined ? <g transform={`translate(0,${hy})`}>
        <path d="M-74,28 C-74,-46 74,-46 74,28 Z" fill="#c9ced8" /><path d="M-74,28 C-74,-46 74,-46 74,28" fill="none" stroke="#eef1f6" strokeWidth={4} />
        <path d="M-60,4 C-50,-26 -20,-34 4,-34" stroke="#fff" strokeOpacity={0.7} strokeWidth={6} fill="none" strokeLinecap="round" />
        <rect x={-78} y={24} width={156} height={12} rx={6} fill="#8d95a5" />
        <Dial x={0} y={-6} r={24} sec={dial} c={dialC} />
      </g> : null}
    </g>
  );
};
/** A five-second dial: ticks 0 to 5, a needle, and an arc of colour behind it. */
export const Dial: React.FC<{x: number; y: number; r?: number; sec?: number; c?: string; o?: number}> = ({x, y, r = 24, sec = 0, c = C.gold, o = 1}) => {
  const t = cl01(sec / 5), a0 = -120, a = a0 + 240 * t;
  const P = (deg: number, rr: number): Pt => [Math.sin(deg * Math.PI / 180) * rr, -Math.cos(deg * Math.PI / 180) * rr];
  const [ax, ay] = P(a0, r * 0.78), [bx, by] = P(a, r * 0.78);
  return (
    <g transform={`translate(${x},${y})`} opacity={o}>
      <circle r={r + 4} fill="#3b404b" /><circle r={r} fill={CREAM} />
      {t > 0 ? <path d={`M${ax},${ay} A${r * 0.78},${r * 0.78} 0 ${240 * t > 180 ? 1 : 0} 1 ${bx},${by}`} stroke={c} strokeWidth={r * 0.28} fill="none" /> : null}
      {[0, 1, 2, 3, 4, 5].map(k => { const [x1, y1] = P(a0 + k * 48, r * 0.92), [x2, y2] = P(a0 + k * 48, r * 0.66); return <line key={k} x1={x1} y1={y1} x2={x2} y2={y2} stroke={INK} strokeWidth={r * 0.08} />; })}
      <line x1={0} y1={0} x2={P(a, r * 0.8)[0]} y2={P(a, r * 0.8)[1]} stroke={INK} strokeWidth={r * 0.1} strokeLinecap="round" /><circle r={r * 0.12} fill={INK} />
    </g>
  );
};
/** A pendant lamp hanging from a cord; the shade's bottom centre at (x, y). on 0..1 lights the bulb and throws a cone
    down to floor (the y where the light lands), if given. */
export const Lamp: React.FC<{x: number; y: number; s?: number; on?: number; cord?: number; floor?: number; c?: string; o?: number; ghost?: number; gc?: string; dark?: number}> = ({x, y, s = 1, on = 0, cord = 160, floor, c: c0 = '#2f5b4c', o = 1, ghost, gc = MAIN_C, dark = 0}) => {
  const c = dk(c0, dark * (1 - on));
  const id = useUid();
  const L = floor === undefined ? 0 : (floor - y) / s;
  if (ghost !== undefined) return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <path d={`M0,${-60 - cord} V-60 M-70,0 C-62,-40 -30,-58 0,-60 C30,-58 62,-40 70,0 Z`} fill="none" stroke={gc} strokeWidth={2.5} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - cl01(ghost)} opacity={0.8} />
    </g>
  );
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <defs>
        <linearGradient id={id + 'k'} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#ffe2a6" stopOpacity={0.5} /><stop offset="1" stopColor="#ffe2a6" stopOpacity={0} /></linearGradient>
        <radialGradient id={id + 'p'}><stop offset="0" stopColor="#ffd9a0" stopOpacity={0.8} /><stop offset="0.55" stopColor="#ffd9a0" stopOpacity={0.25} /><stop offset="1" stopColor="#ffd9a0" stopOpacity={0} /></radialGradient>
        <radialGradient id={id + 'g'}><stop offset="0" stopColor="#fff4d6" stopOpacity={1} /><stop offset="1" stopColor="#ffcf7a" stopOpacity={0} /></radialGradient>
      </defs>
      {on > 0 && L > 0 ? <><path d={`M-58,0 L58,0 L${150 + L * 0.18},${L} L${-150 - L * 0.18},${L} Z`} fill={`url(#${id}k)`} opacity={on * 0.75} /><ellipse cx={0} cy={L} rx={190 + L * 0.12} ry={34} fill={`url(#${id}p)`} opacity={on} /></> : null}
      <line x1={0} y1={-60 - cord} x2={0} y2={-60} stroke="#15161a" strokeWidth={4} />
      <rect x={-9} y={-72} width={18} height={16} rx={3} fill={BRASS} />
      <path d="M-70,0 C-62,-40 -30,-58 0,-60 C30,-58 62,-40 70,0 Z" fill={c} /><path d="M-70,0 C-62,-40 -30,-58 0,-60 C30,-58 62,-40 70,0" fill="none" stroke={lt(c, 0.3)} strokeWidth={3} />
      <path d="M-52,-12 C-44,-36 -24,-48 -6,-50" stroke="#fff" strokeOpacity={0.35} strokeWidth={6} fill="none" strokeLinecap="round" />
      <ellipse cx={0} cy={0} rx={70} ry={10} fill={shopMix('#2a2214', '#fff1c8', on)} />
      {on > 0 ? <circle cx={0} cy={4} r={80} fill={`url(#${id}g)`} opacity={on * 0.8} /> : null}
    </g>
  );
};
/** A wall mirror in a gilt frame, bottom centre at (x, y). lit 0..1 warms the glass. */
export const Mirror: React.FC<{x: number; y: number; w?: number; h?: number; s?: number; lit?: number; dark?: number; o?: number}> = ({x, y, w = 180, h = 250, s = 1, lit = 0, dark = 0, o = 1}) => {
  const id = useUid();
  const D = (c: string) => dk(c, dark);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={D(shopMix('#3a4652', '#8a8070', lit))} /><stop offset="1" stopColor={D(shopMix('#1a2028', '#3b3328', lit))} /></linearGradient></defs>
      <rect x={-w / 2 - 14} y={-h - 14} width={w + 28} height={h + 28} rx={w / 2 + 14} ry={30} fill={D(dk(BRASS, 0.3))} />
      <rect x={-w / 2 - 10} y={-h - 10} width={w + 20} height={h + 20} rx={w / 2 + 10} ry={26} fill={D(BRASS)} />
      <rect x={-w / 2} y={-h} width={w} height={h} rx={w / 2} ry={18} fill={`url(#${id})`} />
      <path d={`M${-w * 0.3},${-h * 0.2} L${-w * 0.05},${-h * 0.8} M${-w * 0.12},${-h * 0.12} L${w * 0.1},${-h * 0.62}`} stroke="#fff" strokeOpacity={0.14 + 0.1 * lit} strokeWidth={12} strokeLinecap="round" />
    </g>
  );
};
/** One working place: a mirror on the wall, a lamp over it, and a chair in front. (x, y) is where the chair stands;
    wall is how far above that the mirror's bottom sits, ceil where the lamp's cord starts (both upward distances). */
export const Station: React.FC<Omit<ChairProps, 'x' | 'y'> & {x: number; y: number; lamp?: number; mirror?: boolean; wall?: number; ceil?: number; lampFloor?: boolean}> = ({x, y, s = 1, lamp = 0, mirror = true, wall = 230, ceil = 760, lampFloor = true, o = 1, ghost, gc, dark = 0, ...chair}) => (
  <g opacity={o}>
    {mirror ? (ghost !== undefined
      ? <rect x={x - 100 * s} y={y - (wall + 270) * s} width={200 * s} height={270 * s} rx={100 * s} ry={26 * s} fill="none" stroke={gc ?? MAIN_C} strokeWidth={2.5} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - cl01(ghost)} opacity={0.6} />
      : <Mirror x={x} y={y - wall * s} s={s} lit={lamp} dark={dark} />) : null}
    <Lamp x={x} y={y - 560 * s} s={s} on={lamp} cord={(ceil - 560) - 60} floor={lampFloor ? y : undefined} ghost={ghost} gc={gc} dark={dark} />
    <Chair x={x} y={y} s={s} ghost={ghost} gc={gc} dark={dark} {...chair} />
  </g>
);

// ------------------------------------------------------------------------------------------ 3c. bench, bell, aprons
const BENCH_SEAT = 100;
/** The x offsets of n places on a bench w wide (bench-local). */
export const benchSeats = (n = 3, w = 460) => Array.from({length: n}, (_, i) => (i - (n - 1) / 2) * Math.min(150, (w - 80) / Math.max(1, n - 1)));
/** Where a sitter goes on a Bench (bench-local, front view): feet on the floor, seat height above them. */
export const BENCH_SIT = (() => { const st = view([0, BENCH_SEAT + 8, 20], PITCH); return {feet: 0, seat: Math.round(-st[1])}; })();
/** A wooden waiting bench with a slatted back, standing at (x, y), w wide. Children are drawn on it (sitters, the bell):
    bench-local units, sitters at benchSeats(), the bell's lip at BELL_SPOT. */
export const Bench: React.FC<{x: number; y: number; w?: number; s?: number; o?: number; pitch?: number; yaw?: number; ghost?: number; gc?: string; dark?: number; children?: React.ReactNode}> = ({x, y, w = 460, s = 1, o = 1, pitch = PITCH, yaw = 0, ghost, gc, dark = 0, children}) => {
  const hw = w / 2, oak = '#8a5a35';
  const boxes: Box[] = [
    {c: [0, BENCH_SEAT, 0], h: [hw, 8, 46], col: oak},
    {c: [-hw + 20, BENCH_SEAT / 2 - 4, 30], h: [10, BENCH_SEAT / 2 - 4, 8], col: dk(oak, 0.25)}, {c: [hw - 20, BENCH_SEAT / 2 - 4, 30], h: [10, BENCH_SEAT / 2 - 4, 8], col: dk(oak, 0.25)},
    {c: [-hw + 20, BENCH_SEAT / 2 + 40, -36], h: [10, BENCH_SEAT / 2 + 44, 8], col: dk(oak, 0.25)}, {c: [hw - 20, BENCH_SEAT / 2 + 40, -36], h: [10, BENCH_SEAT / 2 + 44, 8], col: dk(oak, 0.25)},
    {c: [0, BENCH_SEAT + 70, -40], h: [hw - 6, 11, 5], col: oak}, {c: [0, BENCH_SEAT + 116, -40], h: [hw - 6, 11, 5], col: oak},
    {c: [0, 26, 0], h: [hw - 28, 4, 4], col: dk(oak, 0.3)},
  ];
  const polys = boxPolys(boxes, yaw, pitch);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      {ghost === undefined ? <ellipse cx={10} cy={6} rx={hw + 20} ry={Math.max(8, 50 * Math.sin(pitch))} fill="#000" opacity={0.3} /> : null}
      <Faces polys={polys} ghost={ghost} gc={gc} dark={dark} />
      {children}
    </g>
  );
};
/** Bench-local point where the bell stands when it's set down (its lip's centre). */
export const BELL_SPOT: Pt = [0, -Math.round(BENCH_SEAT * Math.cos(PITCH) + 6)];
/** Bell-local point where a hand holds the handle (add to the bell's x, y; times s). */
export const BELL_GRIP: Pt = [0, -92];
/** The brass hand bell, its lip's centre at (x, y), about 95 tall. tilt swings it (degrees, about the grip). */
export const Bell: React.FC<{x: number; y: number; s?: number; tilt?: number; o?: number; shine?: number}> = ({x, y, s = 1, tilt = 0, o = 1, shine = 0}) => {
  const id = useUid();
  return (
    <g transform={`translate(${x},${y}) scale(${s}) rotate(${tilt},0,${BELL_GRIP[1]})`} opacity={o}>
      <defs>
        <linearGradient id={id + 'b'} x1="0" x2="1"><stop offset="0" stopColor="#7a5514" /><stop offset="0.3" stopColor="#ffe09a" /><stop offset="0.55" stopColor={BRASS} /><stop offset="1" stopColor="#6b4810" /></linearGradient>
        <linearGradient id={id + 'h'} x1="0" x2="1"><stop offset="0" stopColor="#2a1810" /><stop offset="0.4" stopColor="#6d4128" /><stop offset="1" stopColor="#24140c" /></linearGradient>
        <radialGradient id={id + 'g'}><stop offset="0" stopColor="#ffe7a8" stopOpacity={0.9} /><stop offset="1" stopColor="#ffbf5e" stopOpacity={0} /></radialGradient>
      </defs>
      {shine > 0 ? <circle cx={0} cy={-40} r={90} fill={`url(#${id}g)`} opacity={shine} /> : null}
      <ellipse cx={0} cy={2} rx={40} ry={7} fill="#000" opacity={0.3} />
      <path d="M-11,-66 C-12,-80 -7,-86 -9,-98 C-10,-108 10,-108 9,-98 C7,-86 12,-80 11,-66 Z" fill={`url(#${id}h)`} />
      <circle cx={0} cy={-104} r={9} fill={`url(#${id}h)`} />
      <path d="M-16,-62 C-16,-70 16,-70 16,-62 Z" fill="#8a6418" />
      <path d="M-38,-6 C-30,-14 -26,-30 -24,-44 C-22,-58 -12,-64 0,-64 C12,-64 22,-58 24,-44 C26,-30 30,-14 38,-6 C40,-2 38,2 34,2 L-34,2 C-38,2 -40,-2 -38,-6 Z" fill={`url(#${id}b)`} />
      <path d="M-36,-4 L36,-4" stroke="#6b4810" strokeWidth={3} />
      <ellipse cx={0} cy={1} rx={35} ry={4} fill="#3a2608" />
      <circle cx={2} cy={3} r={6} fill="#5a3f10" />
      <path d="M-15,-50 C-13,-58 -8,-60 -3,-60" stroke="#fff6d8" strokeOpacity={0.8} strokeWidth={4} fill="none" strokeLinecap="round" />
    </g>
  );
};
/** A barber's apron hanging from its neck loop at (x, y): bib, body, pocket, a tie at each side. */
export const Apron: React.FC<{x: number; y: number; c: string; s?: number; sway?: number; o?: number}> = ({x, y, c, s = 1, sway = 0, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${sway})`} opacity={o}>
    <path d="M-16,4 C-18,-10 18,-10 16,4" stroke={dk(c, 0.45)} strokeWidth={4} fill="none" />
    <path d="M-24,4 L24,4 L28,64 C40,70 50,74 56,80 L60,196 C30,204 -30,204 -60,196 L-56,80 C-50,74 -40,70 -28,64 Z" fill={c} />
    <path d="M6,4 L24,4 L28,64 C40,70 50,74 56,80 L60,196 C46,200 30,202 14,202 Z" fill="#000" opacity={0.16} />
    <path d="M-24,4 L-28,64 C-40,70 -50,74 -56,80 L-60,196" stroke={lt(c, 0.35)} strokeWidth={3} fill="none" />
    <rect x={-30} y={112} width={60} height={42} rx={5} fill={dk(c, 0.18)} /><path d="M-30,114 h60" stroke={lt(c, 0.3)} strokeWidth={3} />
    <path d="M-56,84 q-20,14 -14,40 M56,84 q20,14 14,40" stroke={dk(c, 0.2)} strokeWidth={6} fill="none" strokeLinecap="round" />
  </g>
);
/** A wooden rail of n brass hooks, the rail's centre at (x, y), gap apart. hung[i] 0..1 drops apron i onto its hook
    (from 60 px above); colors default to the worker colours. */
export const Hooks: React.FC<{x: number; y: number; n?: number; gap?: number; s?: number; hung?: number[]; colors?: string[]; sway?: number[]; o?: number; dark?: number}> = ({x, y, n = 4, gap = 140, s = 1, hung = [], colors = WORKER, sway = [], o = 1, dark = 0}) => {
  const xs = Array.from({length: n}, (_, i) => (i - (n - 1) / 2) * gap);
  const hw = (n - 1) * gap / 2 + 70;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <rect x={-hw + 4} y={-12} width={hw * 2} height={30} rx={5} fill="#000" opacity={0.3} />
      <rect x={-hw} y={-18} width={hw * 2} height={30} rx={5} fill={dk(WOOD, dark)} /><rect x={-hw} y={-18} width={hw * 2} height={6} rx={3} fill={dk(lt(WOOD, 0.2), dark)} />
      {[-hw + 18, hw - 18].map(sx => <circle key={sx} cx={sx} cy={-3} r={5} fill={dk(BRASS, dark)} />)}
      {xs.map((hx, i) => <g key={i}>
        <path d={`M${hx},-6 v22 q0,16 14,14 q10,-2 10,-12`} stroke={dk(BRASS, dark)} strokeWidth={7} fill="none" strokeLinecap="round" />
        {(hung[i] ?? 0) > 0 ? <Apron x={hx} y={20 - (1 - cl01(hung[i])) * 60} c={dk(colors[i % colors.length], dark)} sway={sway[i] ?? 0} o={cl01(hung[i] * 2)} /> : null}
      </g>)}
    </g>
  );
};

// ------------------------------------------------------------------------------------------ 3d. door and sign
export type SignProps = {x: number; y: number; w?: number; h?: number; s?: number; turn?: number; swing?: number; front?: React.ReactNode; back?: React.ReactNode; string?: number; o?: number};
const signFace = (t: React.ReactNode, w: number, h: number, c: string) => typeof t === 'string'
  ? <text x={0} y={h * 0.13} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={Math.min(h * 0.42, (w * 0.84) / (t.length * 0.62))} letterSpacing={2} fill={c}>{t}</text>
  : t;
/** A hanging two-sided sign, hung by its string from a hook at (x, y). turn 0..1 turns it over on the string
    (0 front, 1 back), swing tips it (degrees). front and back: a string (lettered for you) or SVG centred at (0,0). */
export const Sign: React.FC<SignProps> = ({x, y, w = 180, h = 70, s = 1, turn: t = 0, swing = 0, front = 'OPEN', back = 'CLOSED', string = 40, o = 1}) => {
  const k = Math.cos(cl01(t) * Math.PI), showBack = k < 0;
  const face = showBack ? back : front;
  const c = showBack ? '#9b3b2e' : '#2f7a4f';
  return (
    <g transform={`translate(${x},${y}) scale(${s}) rotate(${swing})`} opacity={o}>
      <circle cx={0} cy={0} r={5} fill={BRASS} />
      <path d={`M0,0 L${-w * 0.32 * Math.abs(k)},${string} M0,0 L${w * 0.32 * Math.abs(k)},${string}`} stroke="#c9bfa8" strokeWidth={2.5} />
      <g transform={`translate(0,${string + h / 2}) scale(${Math.max(0.02, Math.abs(k))},1)`}>
        <rect x={-w / 2 + 4} y={-h / 2 + 5} width={w} height={h} rx={8} fill="#000" opacity={0.35} />
        <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={8} fill={showBack ? '#e9e0cb' : CREAM} stroke={dk(CREAM, 0.5)} strokeWidth={3} />
        <rect x={-w / 2 + 7} y={-h / 2 + 7} width={w - 14} height={h - 14} rx={5} fill="none" stroke={c} strokeWidth={2.5} opacity={0.8} />
        {[-1, 1].map(sx => <circle key={sx} cx={sx * w * 0.32} cy={-h / 2 + 6} r={3.5} fill={BRASS} />)}
        <g>{signFace(face, w, h, c)}</g>
      </g>
    </g>
  );
};
export const DOOR_W = 230, DOOR_H = 520;
/** A shop door in its frame, standing at (x, y) (bottom centre). open 0..1 swings it in, showing the dark beyond;
    a two-sided sign hangs inside its glass (sign props pass through; sign={null} for none). light dims it for night. */
export const Door: React.FC<{x: number; y: number; s?: number; open?: number; light?: number; o?: number; sign?: Partial<SignProps> | null; beyond?: string}> = ({x, y, s = 1, open = 0, light = 1, o = 1, sign = {}, beyond = '#0d0e12'}) => {
  const id = useUid();
  const L = (c: string) => shopMix('#0b0c10', c, 0.25 + 0.75 * light);
  const W = DOOR_W, H = DOOR_H, k = Math.cos(cl01(open) * Math.PI * 0.45);
  const paint = L('#24443b');
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={L('#5f7f86')} /><stop offset="1" stopColor={L('#1f2c33')} /></linearGradient></defs>
      <rect x={-W / 2 - 22} y={-H - 22} width={W + 44} height={H + 22} fill={L('#3b2a1f')} /><rect x={-W / 2 - 22} y={-H - 22} width={W + 44} height={6} fill={L('#7a5a40')} />
      <rect x={-W / 2} y={-H} width={W} height={H} fill={beyond} />
      <g transform={`translate(${-W / 2},0) scale(${k},1)`}>
        <rect x={0} y={-H} width={W} height={H} fill={paint} />
        <rect x={0} y={-H} width={8} height={H} fill="#000" opacity={0.25} />
        <rect x={26} y={-H + 26} width={W - 52} height={H * 0.5} rx={4} fill={dk(paint, 0.35)} />
        <rect x={34} y={-H + 34} width={W - 68} height={H * 0.5 - 16} rx={3} fill={`url(#${id})`} />
        <path d={`M${60},${-H + 50} L${100},${-H + 50 + 120} M${92},${-H + 44} L${120},${-H + 110}`} stroke="#fff" strokeOpacity={0.12} strokeWidth={10} strokeLinecap="round" />
        <rect x={26} y={-H * 0.42 + 10} width={W - 52} height={H * 0.42 - 40} rx={4} fill="none" stroke={dk(paint, 0.35)} strokeWidth={6} />
        <rect x={W - 44} y={-H * 0.46} width={12} height={46} rx={6} fill={BRASS} /><circle cx={W - 38} cy={-H * 0.46 + 23} r={10} fill={lt(BRASS, 0.2)} />
        {sign !== null ? <Sign x={W / 2} y={-H + 46} w={150} h={58} string={30} {...sign} /> : null}
      </g>
      <rect x={-W / 2 - 22} y={-6} width={W + 44} height={6} fill={L('#2a1d15')} />
    </g>
  );
};

// ------------------------------------------------------------------------------------------ 3e. people
export type PersonProps = {
  x: number; y: number; s?: number; c?: string; o?: number;
  view?: 'front' | 'side' | 'top';
  sit?: number;            // 0 standing .. 1 seated (front and side views)
  seat?: number;           // seat height above the feet when seated (CHAIR_SIT.seat in a chair, BENCH_SIT.seat on the bench)
  walk?: number;           // side view: the stride's phase (radians); leave out to stand still
  flip?: boolean;          // side view faces right; flip faces left
  hl?: Pt; hr?: Pt;        // hand targets (person-local units, feet at 0,0); the arms reach for them
  lean?: number;           // tilt of the upper body (degrees)
  rot?: number;            // top view: the way they face (degrees; 0 = up the frame)
};
const joint = (a: Pt, h: Pt, l1: number, l2: number, bend: number): [Pt, Pt] => {
  const dx = h[0] - a[0], dy = h[1] - a[1];
  const d = Math.max(0.01, Math.min(Math.hypot(dx, dy), l1 + l2 - 0.5));
  const ca = (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d);
  const base = Math.atan2(dy, dx), ang = base + bend * Math.acos(Math.max(-1, Math.min(1, ca)));
  const e: Pt = [a[0] + Math.cos(ang) * l1, a[1] + Math.sin(ang) * l1];
  const ha = Math.atan2(h[1] - e[1], h[0] - e[0]);
  return [e, [e[0] + Math.cos(ha) * l2, e[1] + Math.sin(ha) * l2]];
};
/** Where a Person's hand ends up (person-local), for placing what it holds. */
export const reach = (sh: Pt, h: Pt, bend = 1): Pt => joint(sh, h, 78, 74, bend)[1];
/** A person as a plain silhouette with a clear pose: solid, lit from the upper left, no face. Feet at (x, y). */
export const Person: React.FC<PersonProps> = ({x, y, s = 1, c = CUSTOMER, o = 1, view: v = 'front', sit = 0, seat = BENCH_SIT.seat, walk, flip, hl, hr, lean = 0, rot = 0}) => {
  const id = useUid();
  const far = dk(c, 0.3), rim = lt(c, 0.38);
  const grad = <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={lt(c, 0.16)} /><stop offset="0.55" stopColor={c} /><stop offset="1" stopColor={dk(c, 0.22)} /></linearGradient></defs>;
  if (v === 'top') return (
    <g transform={`translate(${x},${y}) scale(${s}) rotate(${rot})`} opacity={o}>
      {grad}
      <ellipse cx={6} cy={8} rx={62} ry={34} fill="#000" opacity={0.3} />
      <ellipse cx={-50} cy={6} rx={14} ry={22} fill={far} /><ellipse cx={50} cy={6} rx={14} ry={22} fill={far} />
      <ellipse cx={0} cy={4} rx={56} ry={28} fill={`url(#${id})`} />
      <circle cx={0} cy={-4} r={25} fill={lt(c, 0.08)} /><path d="M-18,-18 A25,25 0 0 1 14,-24" stroke={rim} strokeWidth={4} fill="none" strokeLinecap="round" />
    </g>
  );
  const hip = lerpN(-150, -seat, cl01(sit));
  const dy = hip + 150;
  if (v === 'side') {
    const ph = walk ?? 0, sw = walk === undefined ? 0 : Math.sin(ph);
    const leg = (a: number, col: string, k: number) => {
      if (sit > 0.5) return <path key={k} d={`M0,${hip} L74,${hip + 6} L78,-6`} stroke={col} strokeWidth={32} strokeLinejoin="round" strokeLinecap="round" fill="none" />;
      const fx = Math.sin(a) * 62, kx = fx * 0.5 + (Math.sin(a) > 0 ? 12 : 4);
      return <g key={k}><path d={`M0,${hip} L${kx},${hip / 2 - 2} L${fx},-14`} stroke={col} strokeWidth={30} strokeLinejoin="round" strokeLinecap="round" fill="none" /><path d={`M${fx - 14},2 C${fx - 16},-18 ${fx + 4},-24 ${fx + 26},-8 C${fx + 32},-4 ${fx + 30},2 ${fx + 24},2 Z`} fill={col} /></g>;
    };
    const armTo = (h: Pt | undefined, def: Pt, col: string, k: number) => {
      const [e, hh] = joint([0, -250 + dy], h ?? def, 78, 74, -1);
      return <g key={k}><path d={`M0,${-250 + dy} L${e[0]},${e[1]} L${hh[0]},${hh[1]}`} stroke={col} strokeWidth={24} strokeLinejoin="round" strokeLinecap="round" fill="none" /><circle cx={hh[0]} cy={hh[1]} r={12} fill={col} /></g>;
    };
    return (
      <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`} opacity={o}>
        {grad}
        <ellipse cx={sit > 0.5 ? 40 : 0} cy={3} rx={70} ry={10} fill="#000" opacity={0.3} />
        {armTo(hl, [-sw * 48 + 6, -142 + dy], far, 0)}
        {leg(walk === undefined ? -0.14 : -sw * 0.55, far, 1)}{leg(walk === undefined ? 0.1 : sw * 0.55, c, 2)}
        <g transform={`rotate(${lean},0,${hip})`}>
          <path d={`M-26,${-266 + dy} C-36,${-262 + dy} -38,${-240 + dy} -34,${-216 + dy} L-30,${hip + 4} L30,${hip + 4} L34,${-200 + dy} C38,${-230 + dy} 34,${-258 + dy} 18,${-266 + dy} Z`} fill={`url(#${id})`} />
          <path d={`M-26,${-266 + dy} C-36,${-262 + dy} -38,${-240 + dy} -34,${-216 + dy} L-30,${hip + 4}`} stroke={rim} strokeWidth={3} fill="none" />
          <rect x={-10} y={-286 + dy} width={20} height={24} fill={dk(c, 0.1)} />
          <ellipse cx={4} cy={-306 + dy} rx={25} ry={30} fill={`url(#${id})`} /><path d={`M-14,${-326 + dy} A25,30 0 0 1 16,${-332 + dy}`} stroke={rim} strokeWidth={4} fill="none" strokeLinecap="round" />
          {armTo(hr, [sw * 48 + 6, -142 + dy], c, 3)}
        </g>
      </g>
    );
  }
  // front view
  const legs = sit > 0.5
    ? <g>
        {[1, -1].map(k => <g key={k}><path d={`M${k * 32},${hip + 34} L${k * 34},-16`} stroke={k > 0 ? far : c} strokeWidth={30} strokeLinecap="round" fill="none" /><ellipse cx={k * 36} cy={-6} rx={20} ry={11} fill={k > 0 ? far : c} /></g>)}
        <path d={`M-54,${hip - 6} L54,${hip - 6} C64,${hip + 4} 62,${hip + 30} 52,${hip + 38} L-52,${hip + 38} C-62,${hip + 30} -64,${hip + 4} -54,${hip - 6} Z`} fill={c} />
        <path d={`M0,${hip + 2} L0,${hip + 38} M54,${hip - 6} C64,${hip + 4} 62,${hip + 30} 52,${hip + 38} L4,${hip + 38}`} stroke={far} strokeWidth={4} fill={far} fillOpacity={0.5} />
        <path d={`M-52,${hip + 2} L-6,${hip + 2}`} stroke={rim} strokeWidth={3} strokeLinecap="round" opacity={0.7} />
      </g>
    : [-1, 1].map(k => <g key={k}><path d={`M${k * 22},${hip + 2} L${k * 26},-16`} stroke={k > 0 ? far : c} strokeWidth={32} strokeLinecap="round" fill="none" /><ellipse cx={k * 30} cy={-6} rx={20} ry={11} fill={k > 0 ? far : c} /></g>);
  const shL: Pt = [-48, -254 + dy], shR: Pt = [48, -254 + dy];
  const defL: Pt = sit > 0.5 ? [-40, hip + 26] : [-62, -108], defR: Pt = sit > 0.5 ? [40, hip + 26] : [62, -108];
  const arm = (sh: Pt, h: Pt, bend: number, col: string) => {
    const [e, hh] = joint(sh, h, 78, 74, bend);
    return <g><path d={`M${sh[0]},${sh[1]} L${e[0]},${e[1]} L${hh[0]},${hh[1]}`} stroke={col} strokeWidth={23} strokeLinejoin="round" strokeLinecap="round" fill="none" /><circle cx={hh[0]} cy={hh[1]} r={13} fill={col} /></g>;
  };
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      {grad}
      <ellipse cx={4} cy={3} rx={64} ry={10} fill="#000" opacity={0.3} />
      {legs}
      <g transform={`rotate(${lean},0,${hip})`}>
        <path d={`M-14,${-284 + dy} C-30,${-280 + dy} -46,${-274 + dy} -54,${-262 + dy} C-62,${-250 + dy} -60,${-232 + dy} -54,${-222 + dy} L-44,${-180 + dy} C-46,${-166 + dy} -50,${-156 + dy} -48,${hip + 4} L48,${hip + 4} C50,${-156 + dy} 46,${-166 + dy} 44,${-180 + dy} L54,${-222 + dy} C60,${-232 + dy} 62,${-250 + dy} 54,${-262 + dy} C46,${-274 + dy} 30,${-280 + dy} 14,${-284 + dy} Z`} fill={`url(#${id})`} />
        <path d={`M-14,${-284 + dy} C-30,${-280 + dy} -46,${-274 + dy} -54,${-262 + dy} C-62,${-250 + dy} -60,${-232 + dy} -54,${-222 + dy} L-44,${-180 + dy}`} stroke={rim} strokeWidth={3} fill="none" />
        <path d={`M-14,${-268 + dy} L0,${-246 + dy} L14,${-268 + dy}`} stroke={dk(c, 0.25)} strokeWidth={4} fill="none" />
        <rect x={-10} y={-290 + dy} width={20} height={14} fill={dk(c, 0.12)} />
        <ellipse cx={0} cy={-308 + dy} rx={26} ry={31} fill={`url(#${id})`} /><path d={`M-18,${-328 + dy} A26,31 0 0 1 14,${-336 + dy}`} stroke={rim} strokeWidth={4} fill="none" strokeLinecap="round" />
        {arm(shR, hr ?? defR, -1, far)}{arm(shL, hl ?? defL, 1, c)}
      </g>
    </g>
  );
};

// ------------------------------------------------------------------------------------------ 3f. the room, and the street side
/** The inside of the shop: a papered back wall with a wood dado, and a plank floor. The wall meets the floor at
    y = base; the floor runs down to y + h. light 0 (dark) .. 1 (lit). x, y is the top left. */
export const Interior: React.FC<{x: number; y: number; w: number; h: number; base: number; light?: number; o?: number}> = ({x, y, w, h, base, light = 1, o = 1}) => {
  const id = useUid();
  const L = (c: string) => shopMix('#08090c', c, 0.12 + 0.88 * light);
  const fy = base - y, cx = w / 2;
  return (
    <g transform={`translate(${x},${y})`} opacity={o}>
      <defs>
        <linearGradient id={id + 'w'} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={L('#24332f')} /><stop offset="1" stopColor={L('#34483f')} /></linearGradient>
        <linearGradient id={id + 'f'} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={L('#4a3020')} /><stop offset="1" stopColor={L('#7a5234')} /></linearGradient>
        <pattern id={id + 'p'} width={46} height={46} patternUnits="userSpaceOnUse"><rect width={46} height={46} fill="none" /><rect x={20} width={6} height={46} fill="#fff" opacity={0.03 + 0.02 * light} /><circle cx={0} cy={23} r={3} fill="#fff" opacity={0.035 * light} /></pattern>
      </defs>
      <rect x={0} y={0} width={w} height={fy} fill={`url(#${id}w)`} /><rect x={0} y={0} width={w} height={fy} fill={`url(#${id}p)`} />
      <rect x={0} y={fy - 150} width={w} height={150} fill={L('#3d281b')} />
      {Array.from({length: Math.ceil(w / 160)}, (_, i) => <rect key={i} x={i * 160 + 16} y={fy - 132} width={128} height={104} rx={4} fill="none" stroke={L('#2a1a10')} strokeWidth={4} />)}
      <rect x={0} y={fy - 156} width={w} height={10} fill={L('#6b4a33')} /><rect x={0} y={fy - 20} width={w} height={20} fill={L('#24170f')} />
      <rect x={0} y={fy} width={w} height={h - fy} fill={`url(#${id}f)`} />
      {Array.from({length: 26}, (_, i) => { const a = (i - 12.5) * 90, b = (i - 12.5) * 150; return <path key={i} d={`M${cx + a},${fy} L${cx + b},${h}`} stroke="#140c07" strokeOpacity={0.4} strokeWidth={2.5} />; })}
      <rect x={0} y={fy} width={w} height={22} fill="#000" opacity={0.25} />
    </g>
  );
};
/** Layout of the street side, in ShopFront-local units: (0,0) is the pavement line at the facade's left edge. */
export const FRONT = {w: 1600, h: 840, win: {x: 80, y: -650, w: 960, h: 540}, door: {x: 1290, y: 0}, pole: {x: 1520, y: -250}, sign: {x: 1290, y: -DOOR_H + 46}};
/** The shop from the street: painted facade, fascia, awning, a big window (inside is drawn through it, clipped, in
    ShopFront-local units), the door with its sign, a barber's pole, the pavement. (x, y) is the pavement line at
    the facade's left edge. light: 0 night .. 1 day. glow: the window lit from within. */
export const ShopFront: React.FC<{x: number; y: number; s?: number; light?: number; glow?: number; inside?: React.ReactNode; open?: number; sign?: Partial<SignProps> | null; pole?: number; awning?: boolean; fascia?: string; glass?: number; o?: number; children?: React.ReactNode}> = ({x, y, s = 1, light = 1, glow = 0, inside, open = 0, sign = {}, pole = 0, awning = true, fascia, glass = 1, o = 1, children}) => {
  const id = useUid();
  const L = (c: string) => shopMix('#07080b', c, 0.18 + 0.82 * light);
  const {w: W, h: Hh, win} = FRONT;
  const paint = L('#1f3b4a'), trim = L('#d9cba8');
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <defs>
        <clipPath id={id + 'w'}><rect x={win.x} y={win.y} width={win.w} height={win.h} /></clipPath>
        <clipPath id={id + 'p'}><rect x={-22} y={-170} width={44} height={260} rx={22} /></clipPath>
        <radialGradient id={id + 'g'} cx="0.5" cy="0.55" r="0.7"><stop offset="0" stopColor="#ffcf8a" stopOpacity={0.35} /><stop offset="1" stopColor="#ffcf8a" stopOpacity={0} /></radialGradient>
        <linearGradient id={id + 'c'} x1="0" x2="1"><stop offset="0" stopColor="#000" stopOpacity={0.45} /><stop offset="0.35" stopColor="#fff" stopOpacity={0.35} /><stop offset="0.6" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.5} /></linearGradient>
      </defs>
      {/* pavement */}
      <rect x={-400} y={0} width={W + 800} height={150} fill={L('#4a4d55')} /><rect x={-400} y={0} width={W + 800} height={10} fill={L('#6a6e78')} />
      {Array.from({length: 16}, (_, i) => <path key={i} d={`M${-400 + i * 170},10 L${-430 + i * 175},150`} stroke="#000" strokeOpacity={0.25} strokeWidth={3} />)}
      <rect x={-400} y={120} width={W + 800} height={30} fill={L('#2c2f36')} />
      {/* facade */}
      <rect x={0} y={-Hh} width={W} height={Hh} fill={paint} />
      <rect x={0} y={-Hh} width={W} height={120} fill={dk(paint, 0.2)} /><rect x={0} y={-Hh + 120} width={W} height={10} fill={trim} /><rect x={0} y={-Hh} width={W} height={8} fill={trim} />
      {fascia ? <text x={win.x + win.w / 2} y={-Hh + 80} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={54} letterSpacing={14} fill={shopMix(trim, BRASS, 0.6)}>{fascia}</text> : null}
      {[0, W - 36].map(px => <rect key={px} x={px} y={-Hh + 130} width={36} height={Hh - 130} fill={dk(paint, 0.15)} />)}
      {/* window: sill, frame, the inside, the glass */}
      <rect x={win.x - 24} y={win.y - 24} width={win.w + 48} height={win.h + 48} fill={dk(paint, 0.3)} />
      <rect x={win.x} y={win.y} width={win.w} height={win.h} fill="#0b0c10" />
      <g clipPath={`url(#${id}w)`}>{inside}{glow > 0 ? <rect x={win.x} y={win.y} width={win.w} height={win.h} fill={`url(#${id}g)`} opacity={glow} /> : null}</g>
      <g opacity={0.6 * glass}>
        <path d={`M${win.x + 80},${win.y + win.h} L${win.x + 300},${win.y} L${win.x + 380},${win.y} L${win.x + 160},${win.y + win.h} Z`} fill="#fff" opacity={0.05 + 0.04 * light} />
        <path d={`M${win.x + 420},${win.y + win.h} L${win.x + 640},${win.y} L${win.x + 668},${win.y} L${win.x + 448},${win.y + win.h} Z`} fill="#fff" opacity={0.05 + 0.04 * light} />
      </g>
      <rect x={win.x} y={win.y} width={win.w} height={win.h} fill="none" stroke={trim} strokeWidth={10} />
      <rect x={win.x - 36} y={win.y + win.h + 10} width={win.w + 72} height={22} fill={trim} /><rect x={win.x - 36} y={win.y + win.h + 32} width={win.w + 72} height={8} fill="#000" opacity={0.3} />
      <rect x={win.x - 20} y={win.y + win.h + 40} width={win.w + 40} height={-win.y - win.h - 40} fill={dk(paint, 0.12)} />
      {[0, 1, 2].map(i => <rect key={i} x={win.x + i * (win.w / 3) + 18} y={win.y + win.h + 62} width={win.w / 3 - 36} height={-win.y - win.h - 84} rx={4} fill="none" stroke={dk(paint, 0.35)} strokeWidth={5} />)}
      {/* awning over the window */}
      {awning ? <g>
        {Array.from({length: 12}, (_, i) => <path key={i} d={`M${win.x - 30 + i * ((win.w + 60) / 12)},${win.y - 96} h${(win.w + 60) / 12} l6,70 a${(win.w + 60) / 24 + 3},18 0 0 1 ${-((win.w + 60) / 12) - 12},0 Z`} fill={i % 2 ? L('#e8dcc2') : L('#8e3a32')} />)}
        <rect x={win.x - 40} y={win.y - 104} width={win.w + 80} height={12} rx={6} fill={L('#3a3d45')} />
        <rect x={win.x - 30} y={win.y - 92} width={win.w + 60} height={30} fill="#000" opacity={0.18} />
      </g> : null}
      {/* the door */}
      <Door x={FRONT.door.x} y={0} light={light} open={open} sign={sign} beyond={shopMix('#0d0e12', '#5a4630', glow * 0.6)} />
      {/* barber's pole */}
      <g transform={`translate(${FRONT.pole.x},${FRONT.pole.y})`}>
        <rect x={-34} y={-80} width={18} height={14} fill={L('#7a808c')} /><rect x={-60} y={-76} width={34} height={6} fill={L('#7a808c')} />
        <rect x={-24} y={-196} width={48} height={26} rx={10} fill={L(BRASS)} /><circle cx={0} cy={-206} r={16} fill={L(BRASS)} />
        <g clipPath={`url(#${id}p)`}>
          <rect x={-22} y={-170} width={44} height={260} fill={L('#f1ebdf')} />
          {Array.from({length: 9}, (_, i) => <path key={i} d={`M-30,${-190 + i * 44 + (pole % 1) * 44} l60,-36 v18 l-60,36 Z`} fill={i % 2 ? L('#b03a30') : L('#2b4f8f')} />)}
          <rect x={-22} y={-170} width={44} height={260} fill={`url(#${id}c)`} />
        </g>
        <rect x={-24} y={86} width={48} height={26} rx={10} fill={L(BRASS)} />
      </g>
      {children}
    </g>
  );
};

// ------------------------------------------------------------------------------------------ 3g. the whole room
export type ShopProps = {
  x: number; y: number; s?: number; o?: number;
  w?: number;                 // room width (local units); the room is 900 tall, its floor line at y (local 0)
  light?: number;             // the room's light, 0 dark .. 1 lit
  chairs?: number;            // how many stations, 1..4
  lamps?: number[];           // each station's lamp, 0..1
  ghost?: (number | undefined)[]; // per station: sketched in outline (0..1 drawn) instead of solid
  sitters?: React.ReactNode[];    // per station: what sits in its chair (chair-local units, see CHAIR_SIT)
  hood?: (number | undefined)[]; dial?: number[];
  door?: boolean; open?: number; sign?: Partial<SignProps> | null;
  bench?: boolean; benchItems?: React.ReactNode;   // drawn on the bench (bench-local units: benchSeats(), BELL_SPOT)
  bell?: boolean;             // the bell standing on the bench
  hooks?: boolean; aprons?: number[];            // apron i hung, 0..1
  layout?: Partial<ShopLayout>;
  children?: React.ReactNode; // drawn last, in room-local units
};
export type ShopLayout = {door: number; bench: number; hooks: Pt; stations: number[]; floor: number};
/** Where things stand in a Shop (room-local units: x from the room's left edge, y from the floor line where
    people and furniture stand; the wall meets the floor 110 above it). */
export const shopLayout = (n = 4, over: Partial<ShopLayout> = {}): ShopLayout => ({
  door: 175, bench: 540, hooks: [540, -560], floor: 0,
  stations: Array.from({length: n}, (_, i) => 900 + i * 250),
  ...over,
});
/** A whole room of the shop, drawn from its parts. (x, y) is the left end of the floor line. */
export const Shop: React.FC<ShopProps> = ({x, y, s = 1, o = 1, w = 1860, light = 1, chairs = 1, lamps = [], ghost = [], sitters = [], hood = [], dial = [], door = true, open = 0, sign = {}, bench = true, benchItems, bell = false, hooks = false, aprons = [], layout, children}) => {
  const Ly = shopLayout(chairs, layout);
  const base = -110, night = 0.8 * (1 - cl01(light));
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <Interior x={0} y={-780} w={w} h={900} base={base} light={light} />
      {door ? <Door x={Ly.door} y={base} light={light} open={open} sign={sign} /> : null}
      {hooks ? <Hooks x={Ly.hooks[0]} y={Ly.hooks[1]} gap={120} hung={aprons} dark={night * 0.7} /> : null}
      {Ly.stations.map((sx, i) => <Station key={i} x={sx} y={0} lamp={lamps[i] ?? 0} dark={night * (1 - (lamps[i] ?? 0))} ghost={ghost[i]} wall={-base + 120} ceil={780} hood={hood[i]} dial={dial[i]}>{sitters[i] ?? null}</Station>)}
      {bench ? <Bench x={Ly.bench} y={0} dark={night}>{bell ? <Bell x={BELL_SPOT[0] + 150} y={BELL_SPOT[1]} /> : null}{benchItems}</Bench> : null}
      {children}
    </g>
  );
};
