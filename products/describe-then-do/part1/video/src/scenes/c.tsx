// A pure language in a changing world: the puzzle, the café, who's who.
import React from 'react';
import {blur} from '@remotion/effects/blur';
import {paper} from '@remotion/effects/paper';
import {C, FONT, H, Svg, useS, rgba, interpolate, CL} from '../kit';
import {Fx, Illus, Lab} from '../motifs';
import {lerp, smooth, cl01, mono, mix, Tx, Kitchen, Dining, Slip, CAFE, PAPER, INK, path, LINE} from '../world';
import {READ_NOTES, DAVID_NL} from '../code';

// ------------------------------------------------------------------ S0301 The puzzle
const FileIcon: React.FC<{x: number; y: number; w?: number; h?: number; o?: number; children?: React.ReactNode}> = ({x, y, w = 170, h = 210, o = 1, children}) => (
  <g opacity={o}>
    <path d={`M${x + 6},${y + 8} l${w - 40},0 l40,40 l0,${h - 40} l${-w},0 Z`} fill="#000" opacity={0.3} />
    <path d={`M${x},${y} l${w - 40},0 l40,40 l0,${h - 40} l${-w},0 Z`} fill={PAPER} stroke="#a59a80" strokeWidth={2.5} />
    <path d={`M${x + w - 40},${y} l0,40 l40,0`} fill="#d8ceb6" stroke="#a59a80" strokeWidth={2.5} />
    {children}
  </g>
);
const NoIcon: React.FC<{x: number; y: number; kind: 'ask' | 'file' | 'net'; label: string; o: number}> = ({x, y, kind, label, o}) => (
  <g opacity={o}>
    <circle cx={x} cy={y} r={54} fill={rgba(C.slate, 0.08)} stroke={rgba(C.slate, 0.55)} strokeWidth={3} />
    {kind === 'ask' ? <path d={`M${x - 26},${y - 18} h52 a8,8 0 0 1 8,8 v26 a8,8 0 0 1 -8,8 h-30 l-14,14 v-14 h-8 a8,8 0 0 1 -8,-8 v-26 a8,8 0 0 1 8,-8 Z`} fill="none" stroke={C.slate} strokeWidth={3} /> : null}
    {kind === 'file' ? <path d={`M${x - 18},${y - 26} h24 l14,14 v38 h-38 Z M${x + 6},${y - 26} v14 h14 M${x - 8},${y + 4} h18 M${x},${y - 5} v18`} fill="none" stroke={C.slate} strokeWidth={3} /> : null}
    {kind === 'net' ? <g fill="none" stroke={C.slate} strokeWidth={3}><circle cx={x} cy={y} r={26} /><ellipse cx={x} cy={y} rx={11} ry={26} /><line x1={x - 26} y1={y} x2={x + 26} y2={y} /></g> : null}
    <line x1={x - 40} y1={y + 40} x2={x + 40} y2={y - 40} stroke={C.red} strokeWidth={4} strokeLinecap="round" />
    <text x={x} y={y + 92} textAnchor="middle" fontFamily={FONT} fontSize={24} fontWeight={600} fill={C.dim}>{label}</text>
  </g>
);
export const S0301: React.FC = () => {
  const S = useS();
  const card = {x: 560, y: 400, w: 400, h: 110};
  const A = {x: card.x + card.w, y: card.y + card.h / 2};
  const V1 = {x: 1260, y: 330}, V2 = {x: 1260, y: 500};
  const one = S.on('same') ? S.ease('same', 18) : 0;
  const split = S.on('file', 40) ? S.ease('file', 22, 40) : 0;
  const tue = S.on('file', 26) ? S.ease('file', 14, 26) : 0;
  const qm = S.on('file', 56) ? S.sp('file', 56) : 0;
  const dash = S.on('think') ? S.ease('think', 16) : 0;
  const P = {x: 1080, y: A.y};
  const val = (x: number, y: number, t: string, o: number) => (
    <g opacity={o}><rect x={x} y={y} width={330} height={74} rx={14} fill={rgba(C.gold, 0.1)} stroke={rgba(C.gold, 0.7)} strokeWidth={2.5} />
      <text x={x + 165} y={y + 48} textAnchor="middle" fontFamily={mono} fontSize={32} fontWeight={700} fill={C.gold}>{t}</text></g>
  );
  return (<>
    <H at="puzzle">The puzzle</H>
    {S.on('again') ? <Lab x={560} y={270} s={34} c={C.text} wt={700} o={S.ease('again', 14)} style={S.on('how') && !S.on('file') ? {textShadow: `0 0 ${18 * S.ease('how', 12)}px ${rgba(C.blue, 0.9)}`, color: C.blue} : undefined}>same expression <span style={{color: C.blue}}>⇒</span> same value</Lab> : null}
    <Svg>
      {S.on('puzzle') ? <g opacity={S.ease('puzzle', 14)}>
        <rect x={card.x} y={card.y} width={card.w} height={card.h} rx={16} fill={C.panel2} stroke={C.line} strokeWidth={2.5} />
        <text x={card.x + card.w / 2} y={card.y + 68} textAnchor="middle" fontFamily={mono} fontSize={36} fill={C.text}>{READ_NOTES}</text>
      </g> : null}
      {/* one arrow, then two */}
      {one > 0 ? <path d={`M${A.x + 10},${A.y} L${lerp(A.x + 10, P.x, 1)},${A.y}`} stroke={C.teal} strokeWidth={5} strokeDasharray="600" strokeDashoffset={600 * (1 - one)} fill="none" /> : null}
      {one > 0 ? <path d={`M${P.x},${A.y} C${P.x + 80},${A.y} ${V1.x - 90},${lerp(A.y, V1.y + 37, split)} ${V1.x - 12},${lerp(A.y, V1.y + 37, split)}`} stroke={C.teal} strokeWidth={5} fill="none" opacity={one} /> : null}
      {split > 0 ? <path d={`M${P.x},${A.y} C${P.x + 80},${A.y} ${V2.x - 90},${V2.y + 37} ${V2.x - 12},${lerp(A.y, V2.y + 37, split)}`} stroke={C.teal} strokeWidth={5} fill="none" opacity={split} /> : null}
      {one > 0.8 ? val(V1.x, lerp(A.y - 37, V1.y, split), '"buy milk"', 1) : null}
      {split > 0 ? val(V2.x, lerp(A.y - 37, V2.y, split), '"call Ada"', split) : null}
      {qm > 0 ? <g transform={`translate(${P.x},${A.y - 58}) scale(${Math.min(1.2, qm)})`}>
        <circle cx={0} cy={0} r={34} fill={rgba(C.red, 0.14 * (1 - dash))} stroke={C.red} strokeWidth={3} strokeDasharray={dash > 0 ? `${8 * dash + 0.1} ${6 * dash}` : undefined} />
        <text x={0} y={14} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={42} fill={C.red} opacity={1 - 0.6 * dash}>?</text>
      </g> : null}
      {/* the file whose contents change */}
      {S.on('file') ? <FileIcon x={190} y={360} o={S.ease('file', 14)}>
        <text x={275} y={410} textAnchor="middle" fontFamily={FONT} fontSize={22} fontWeight={800} fill="#8a6a3a">{tue > 0.5 ? 'Tue' : 'Mon'}</text>
        <text x={275} y={470} textAnchor="middle" fontFamily={mono} fontSize={24} fill={INK} opacity={1 - tue}>buy milk</text>
        <text x={275} y={470} textAnchor="middle" fontFamily={mono} fontSize={24} fill={INK} opacity={tue}>call Ada</text>
        <text x={275} y={530} textAnchor="middle" fontFamily={FONT} fontSize={20} fill="#7a7060">notes.txt</text>
      </FileIcon> : null}
      {S.on('file') ? <path d={`M370,${A.y} L${card.x - 12},${A.y}`} stroke={C.line} strokeWidth={3} strokeDasharray="8 8" opacity={S.ease('file', 14)} /> : null}
      {/* what a program with no input or output can't do */}
      <NoIcon x={330} y={740} kind="ask" label="ask for data" o={S.on('noio') ? S.ease('noio', 12) : 0} />
      <NoIcon x={530} y={740} kind="file" label="create a file" o={S.on('noio', 10) ? S.ease('noio', 12, 10) : 0} />
      <NoIcon x={730} y={740} kind="net" label="open a connection" o={S.on('noio', 20) ? S.ease('noio', 12, 20) : 0} />
    </Svg>
    {S.on('compiler') ? <div style={{position: 'absolute', left: 980, top: 700, width: 820, opacity: S.ease('compiler', 14), fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.text, lineHeight: 1.35}}>
      Lean's own compiler is written in Lean, <span style={{color: C.gold, opacity: S.on('reads') ? S.ease('reads', 12) : 0}}>and it reads and writes files</span>
    </div> : null}
    {S.on('two') ? <div style={{position: 'absolute', left: 980, top: 850, display: 'flex', alignItems: 'center', gap: 18, opacity: S.ease('two', 12)}}>
      <span style={{fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.dim}}>two good ways:</span>
      {[1, 2].map(n => <span key={n} style={{width: 52, height: 52, borderRadius: 26, border: `3px solid ${C.teal}`, color: C.teal, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 28}}>{n}</span>)}
    </div> : null}
    {S.on('puzzle') ? <Illus x={card.x} y={card.y + card.h + 14} o={S.ease('puzzle', 12)} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0302 The café
// the café is seen through the content area only, so the camera's push never reaches the headline or the progress bar
const VIEW = 'inset(196px 56px 76px 56px round 18px)';
const cafeCam = (z: number, cx: number, cy: number) => `translate(960,600) scale(${z}) translate(${-cx},${-cy})`;
export const S0302: React.FC = () => {
  const S = useS();
  const draw = S.on('picture') ? S.ease('picture', 30) : 0;
  // behind the cook from "nocontact", front view again after "note"
  const inP = S.on('nocontact') ? S.ease('nocontact', 30) : 0;
  const outP = S.on('note', 26) ? S.ease('note', 30, 26) : 0;
  const k = inP * (1 - outP);
  const z = lerp(1, 1.5, k), cx = lerp(960, 700, k), cy = lerp(600, 590, k);
  const cam = cafeCam(z, cx, cy);
  const bl = k;
  // the cook turns to the machine when the order comes in, back to the hatch to send the note
  const cookTurn = S.on('passes', 22) && !S.on('note') ? 1 : 0;
  const cups = S.on('same') ? (S.on('same', 22) ? 2 : 1) : 0;
  const workerTurn = S.on('asks') ? 1 : 0;
  const wave = S.on('friendly') && !S.on('passes') ? 1 : 0;
  // slips
  const order = S.on('passes') ? S.ease('passes', 24) : 0;
  const pin = S.on('passes', 30) ? S.ease('passes', 20, 30) : 0;
  const note = S.on('note') ? S.ease('note', 24) : 0;
  const reply = S.on('back') ? S.ease('back', 24) : 0;
  const ox = pin > 0 ? lerp(820, 600, pin) : lerp(960, 820, order), oy = pin > 0 ? lerp(688, 400, pin) : lerp(640, 688, order) - Math.sin(Math.PI * order) * 40;
  const nx = lerp(700, 1120, note), ny = lerp(640, 680, note) - Math.sin(Math.PI * note) * 50;
  const rx = lerp(1000, 812, reply), ry = lerp(640, 688, reply) - Math.sin(Math.PI * reply) * 40;
  const labels = 1 - k;
  return (<>
    <H at="picture">The café</H>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, clipPath: VIEW}}>
      <g transform={cam} opacity={Math.min(1, draw * 1.4)}>
        <Kitchen cookTurn={cookTurn} cups={cups} steam={cups ? 1 : 0} />
        {order > 0 ? <Slip x={ox} y={oy} tilt={pin > 0 ? lerp(-8, 6, pin) : -8} /> : null}
        {note > 0 && note < 0.35 ? <Slip x={nx} y={ny} tilt={6} /> : null}
        {reply > 0.62 ? <Slip x={rx} y={ry} tilt={-4} /> : null}
      </g>
    </svg>
    {/* the dining room: blurred while we look out from the kitchen */}
    <Fx x={0} y={0} w={1920} h={1080} style={{clipPath: VIEW}} effects={bl > 0.01 ? [blur({radius: Math.round(14 * bl)})] : []}>
      <svg width={1920} height={1080}>
        <g transform={cam} opacity={Math.min(1, draw * 1.4)}>
          <Dining workerTurn={workerTurn} wave={wave} chatter={S.on('talk') ? S.ease('talk', 14) : 0} />
          {order > 0 && order < 0.4 ? <Slip x={ox} y={oy} tilt={-8} /> : null}
          {note >= 0.35 ? <Slip x={nx} y={ny} tilt={6} /> : null}
          {reply > 0 && reply <= 0.62 ? <Slip x={rx} y={ry} tilt={-4} /> : null}
        </g>
      </svg>
    </Fx>
    {S.on('cook') ? <Lab x={CAFE.cookX + 48} y={590} s={28} c={C.text} o={S.ease('cook', 12) * labels}>cook</Lab> : null}
    {S.on('counter') ? <Lab x={CAFE.workerX - 30} y={520} s={28} c={C.text} o={S.ease('counter', 12) * labels}>counter worker</Lab> : null}
    {S.on('nocontact', 20) ? <Lab x={90} y={930} s={26} c={C.text} o={S.ease('nocontact', 12, 20) * k} style={{background: rgba(C.bg, 0.88), padding: '6px 16px', borderRadius: 10}}>the cook's side: sharp · the world outside: a haze</Lab> : null}
    <Illus x={1700} y={940} o={draw} />
  </>);
};

// ------------------------------------------------------------------ S0303 Who's who
export const S0303: React.FC = () => {
  const S = useS();
  const lift = S.on('notes') ? S.ease('notes', 28) : 0;
  const lift2 = S.on('values') ? S.ease('values', 28) : 0;
  const dim = 1 - 0.72 * Math.max(lift, 0);
  // big slips: from their places in the café to the front
  const FXR = {x: 300, y: 330, w: 1320, h: 420};
  const big = (p: number, fromX: number, fromY: number, toX: number, toY: number) => ({x: lerp(fromX, toX, smooth(p)), y: lerp(fromY, toY, smooth(p)) - Math.sin(Math.PI * p) * 40, s: lerp(0.08, 1, smooth(p)), rot: lerp(6, -1.5, smooth(p))});
  const a = big(lift, 1120 - FXR.x, 680 - FXR.y, 380, 200), b = big(lift2, 812 - FXR.x, 688 - FXR.y, 940, 205);
  const W = 520, Hs = 250;
  const slipBody = (st: {x: number; y: number; s: number; rot: number}, text: string, col: string, key: string) => (
    <g key={key} transform={`translate(${st.x},${st.y}) rotate(${st.rot}) scale(${st.s})`}>
      <rect x={-W / 2 + 10} y={-Hs / 2 + 14} width={W} height={Hs} rx={6} fill="#000" opacity={0.35} />
      <rect x={-W / 2} y={-Hs / 2} width={W} height={Hs} rx={6} fill={PAPER} />
      <line x1={0} y1={-Hs / 2} x2={0} y2={Hs / 2} stroke="#c9bda2" strokeWidth={2} opacity={0.6} />
      <text x={0} y={14} textAnchor="middle" fontFamily={mono} fontSize={46} fontWeight={700} fill={col}>{text}</text>
    </g>
  );
  return (<>
    <H at="this">Who's who</H>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: dim}}>
      <Kitchen cookTurn={0} />
      <Dining workerTurn={0} />
      {lift <= 0 ? <Slip x={1120} y={680} tilt={6} /> : null}
      {lift2 <= 0 ? <Slip x={812} y={688} tilt={-4} /> : null}
    </svg>
    {S.on('lean') ? <div style={{position: 'absolute', left: 560, top: 330, opacity: S.ease('lean', 12) * dim}}><span style={{fontFamily: FONT, fontSize: 32, fontWeight: 800, color: C.teal, padding: '6px 18px', border: `2.5px solid ${C.teal}`, borderRadius: 12, background: rgba(C.teal, 0.12)}}>Lean</span></div> : null}
    {S.on('order') ? <Lab x={540} y={392} s={26} c={C.teal} o={S.ease('order', 12) * (1 - (S.on('rts') ? S.ease('rts', 12) : 0))} style={{background: rgba(C.bg, 0.85), padding: '4px 12px', borderRadius: 10}}>same order, same result, every time</Lab> : null}
    {S.on('rts') ? <div style={{position: 'absolute', left: 930, top: 330, opacity: S.ease('rts', 12) * dim}}><span style={{fontFamily: FONT, fontSize: 32, fontWeight: 800, color: C.slate, padding: '6px 18px', border: `2.5px solid ${C.slate}`, borderRadius: 12, background: rgba(C.slate, 0.12)}}>run-time system</span></div> : null}
    {/* the slips, lifted out and turned to face us: paper */}
    {lift > 0 ? <Fx x={FXR.x} y={FXR.y} w={FXR.w} h={FXR.h} effects={[paper({amount: 0.85, colorFront: '#e4dccb', colorBack: '#f7f2e6', contrast: 0.35, roughness: 0.35, fiber: 0.35, fiberSize: 0.22, crumples: 0.3, crumpleSize: 0.4, folds: 0.55, foldCount: 3, drops: 0.1, seed: 11, scale: 0.7})]}>
      <svg width={FXR.w} height={FXR.h}>
        {slipBody(a, 'stdin.getLine', INK, 'a')}
        {lift2 > 0 ? slipBody(b, DAVID_NL, '#a26a00', 'b') : null}
      </svg>
    </Fx> : null}
    {lift > 0.6 ? <Lab x={FXR.x + 380 - 160} y={FXR.y + FXR.h + 6} w={320} center s={28} c={C.teal} o={cl01(lift * 3 - 2)} style={{background: rgba(C.bg, 0.85), padding: '4px 12px', borderRadius: 10}}>an IO action: a note</Lab> : null}
    {lift2 > 0.6 ? <Lab x={FXR.x + 940 - 190} y={FXR.y + FXR.h + 6} w={380} center s={28} c={C.gold} o={cl01(lift2 * 3 - 2)} style={{background: rgba(C.bg, 0.85), padding: '4px 12px', borderRadius: 10}}>a value that comes back</Lab> : null}
    {S.on('keep') ? <div style={{position: 'absolute', left: 270, top: 820, width: 1100, height: 130, borderRadius: 16, background: rgba(C.bg, 0.9), opacity: S.ease('keep', 12)}} /> : null}
    {S.on('keep') ? <Lab x={300} y={840} s={30} c={C.text} o={S.ease('keep', 12)}>no customers in the kitchen <span style={{color: C.dim}}>·</span> no side effects in Lean</Lab> : null}
    {S.on('proofs') ? <Lab x={300} y={890} s={28} c={C.green} o={S.ease('proofs', 12)}>usable in proofs</Lab> : null}
    {S.on('each') ? <Lab x={600} y={890} s={28} c={C.green} o={S.ease('each', 12)}>each part understood on its own</Lab> : null}
    {lift > 0 ? <Illus x={1700} y={940} o={cl01(lift * 2)} /> : null}
  </>);
};
