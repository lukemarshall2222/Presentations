// "A wrapper of your own": the orphan rule, a wrapper (flannel), gone by run time (T17 + halftoneLinearGradient), none of the methods.
import React from 'react';
import * as THREE from 'three';
import {flannel} from '@remotion/effects/flannel';
import {halftoneLinearGradient} from '@remotion/effects/halftone-linear-gradient';
import {C, FONT, Svg, useS, rgba} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom, paintRust} from '../rustkit';
import {Fx, Illus, Lab} from '../motifs';
import {Ortho} from '../gallery';
import {Tx, lerp, smooth, cl01, path, mono, dk, lt, MOUNT, BEVEL, INK, INK2, PAPER, BRASS, STEEL, GILT, Bench, Crate, Scissors, Frame, Mount} from '../world';
import {ORPHAN_IMPL, E0117, WRAPPER, WRAPPER_MAIN, WRAPPER_OUT, SIZE_OUT, WLEN, E0599_TRIM, DEREF_IMPL, DEREF_OUT} from '../code';

/** The vector: a tray holding two string tiles. Top left (x, y), 380 x 120. */
export const VecTray: React.FC<{x: number; y: number; o?: number; lit?: number}> = ({x, y, o = 1, lit = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 380, height: 120, opacity: o}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 12, background: 'linear-gradient(180deg,#3b4250,#2a2f3a)', boxShadow: `inset 0 3px 8px rgba(0,0,0,.5)${lit > 0 ? `, 0 0 0 ${4 * lit}px ${rgba(C.gold, 0.9)}` : ''}`}} />
    <div style={{position: 'absolute', left: 14, top: 6, fontFamily: mono, fontSize: 20, fontWeight: 700, color: '#aeb6c6'}}>Vec&lt;String&gt;</div>
    {['hello', 'world'].map((w, i) => <div key={w} style={{position: 'absolute', left: 22 + i * 176, top: 38, width: 160, height: 64, borderRadius: 8, background: PAPER, boxShadow: '0 4px 8px rgba(0,0,0,.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontSize: 30, fontWeight: 700, color: INK}}>{w}</div>)}
  </div>
);

// ------------------------------------------------------------------ S0501 The orphan rule
export const S0501: React.FC = () => {
  const S = useS();
  const D = {x: 100, y: 230, w: 380, h: 190}, V = {x: 560, y: 230, w: 380, h: 190}, Y = {x: 1100, y: 230, w: 440, h: 190};
  const plate = (cx: number, cy: number, t: string, c: string, lit: number) => (
    <g>
      <rect x={cx - 130} y={cy - 32} width={260} height={64} rx={8} fill={PAPER} stroke={lit > 0 ? C.gold : dk(PAPER, 0.3)} strokeWidth={lit > 0 ? 4 : 2} />
      <text x={cx} y={cy + 11} fontFamily={mono} fontSize={30} fontWeight={700} fill={c} textAnchor="middle">{t}</text>
    </g>
  );
  const thr = S.ease('only', 24, 10);
  const cut = S.on('says', 26);
  const fall = smooth(S.lin('says', 30, 26));
  const sc = path(S.f, [[S.at('says', -10), 0], [S.at('says', 10), 1]]);
  const snip = S.on('says', 18) ? cl01((S.f - S.at('says', 18)) / 8) : 0;
  const two = S.ease('two', 14) * (1 - S.lin('so', 12));
  const yours = S.ease('only', 12, 30) * (1 - S.lin('what', 10)) + S.ease('what', 12);
  const fr = S.on('what') ? S.sp('what', 4, {damping: 12}) : 0;
  const ty = 325, x0 = D.x + D.w / 2 + 130, x1 = V.x + V.w / 2 - 130, xm = (x0 + x1) / 2;
  const msgL = E0117.split('\n');
  const TRIM = [...msgL.slice(0, 7), '...', msgL[10]].join('\n');
  return (<>
    <Svg><Bench light={0.85} /></Svg>
    <Svg>
      <Crate x={D.x} y={D.y} w={D.w} h={D.h} label="std" lit={S.ease('both', 10) * (1 - S.lin('says', 10))} lc={C.gold} />
      <Crate x={V.x} y={V.y} w={V.w} h={V.h} label="std" lit={S.ease('both', 10) * (1 - S.lin('says', 10))} lc={C.gold} />
      <Crate x={Y.x} y={Y.y} w={Y.w} h={Y.h} label="your crate" lit={yours} lc={C.green} />
      {plate(D.x + D.w / 2, ty, 'Display', C.teal, 0)}
      {plate(V.x + V.w / 2, ty, 'Vec<String>', C.orange, 0)}
      {/* the line that tries to join them, then cut */}
      {thr > 0 && !cut ? <path d={`M${x0},${ty} Q${xm},${ty + 40} ${lerp(x0, x1, thr)},${ty}`} fill="none" stroke={C.gold} strokeWidth={5} strokeLinecap="round" /> : null}
      {cut && S.f < S.at('says', 80) ? <g opacity={1 - S.lin('says', 20, 60)}>
        <path d={`M${x0},${ty} Q${x0 + 20},${ty + 20 + fall * 60} ${xm - 4},${ty + 20 + fall * 120}`} fill="none" stroke={C.gold} strokeWidth={5} strokeLinecap="round" />
        <path d={`M${x1},${ty} Q${x1 - 20},${ty + 20 + fall * 60} ${xm + 4},${ty + 20 + fall * 120}`} fill="none" stroke={C.gold} strokeWidth={5} strokeLinecap="round" />
      </g> : null}
      {sc > 0 ? <Scissors x={xm - 60} y={ty + 20 - (1 - sc) * 80} s={0.9} open={0.9 - snip * 0.85} rot={-8} o={sc * (1 - S.lin('says', 12, 50))} /> : null}
      {/* two other crates, each with its own impl of the same pair: a clash */}
      {two > 0 ? <g opacity={two}>
        {[0, 1].map(i => <g key={i}><rect x={1600} y={470 + i * 90} width={220} height={60} rx={8} fill={lt('#7b5a3a', 0.1)} stroke="#4a3020" strokeWidth={2} /><Tx x={1710} y={510 + i * 90} s={24} c="#f4e9d2">{i ? 'crate B' : 'crate A'}</Tx>
          <path d={`M1600,${500 + i * 90} C1300,${500 + i * 90} ${xm + 120},${ty + 160} ${xm + 8},${ty + 40}`} fill="none" stroke={i ? C.blue : C.violet} strokeWidth={4} strokeDasharray="10 8" /></g>)}
        <g transform={`translate(${xm + 8},${ty + 40})`}><circle r={22} fill={C.red} /><path d="M-9,-9 L9,9 M9,-9 L-9,9" stroke="#fff" strokeWidth={5} strokeLinecap="round" /></g>
      </g> : null}
      {fr > 0 ? <g transform={`translate(0,${(1 - fr) * -120})`} opacity={cl01(fr * 2)}><Frame x={Y.x + 130} y={Y.y + 30} w={180} h={130} t={20} c={GILT} /></g> : null}
    </Svg>
    <Lab x={Y.x} y={Y.y + Y.h + 24} s={26} c={C.green} o={S.ease('only', 12, 30)} style={ONWOOD}>the trait or the type must be yours</Lab>
    <Lab x={D.x} y={D.y + D.h + 24} s={28} c={C.gold} o={S.ease('orphan', 12)} style={ONWOOD}>the orphan rule</Lab>
    <Lab x={1600} y={640} w={240} s={24} c={C.red} o={two} style={ONWOOD}>two clashing impls of one pair</Lab>
    {S.on('so') ? <RustCard x={60} y={500} s={26} code={ORPHAN_IMPL.split('\n')[0]} at="so" border={C.red} /> : null}
    <CompilerMessage x={60} y={610} s={20} at="says" stagger={4} text={TRIM}>
      {S.on('what') ? <div style={{position: 'absolute', left: 48, top: 22 + 8 * 30, width: 56 * 12 + 16, height: 30, borderRadius: 6, border: `3px solid ${C.green}`, opacity: S.ease('what', 10)}} /> : null}
    </CompilerMessage>
    <Illus x={60} y={934} t="output trimmed" o={S.ease('says', 10, 40)} />
    <Lab x={Y.x + 470} y={Y.y + 70} w={300} s={26} c={C.green} o={S.ease('what', 12, 14)} style={ONWOOD}>a new type of your own</Lab>
  </>);
};
const ONWOOD: React.CSSProperties = {background: 'rgba(22,24,29,0.82)', padding: '4px 12px', borderRadius: 8};

// ------------------------------------------------------------------ S0502 A wrapper of your own (flannel)
const MB = {x: 150, y: 300, w: 620, h: 300}; // the mount board round the vector
const WIN = {x: 120, y: 90, w: 380, h: 120}; // its window, relative to the board
export const S0502: React.FC = () => {
  const S = useS();
  const cutP = S.ease('wrap', 20);
  const slide = smooth(S.lin('wrap', 24, 20));
  const g = rustGeom(900, 210, 22);
  const ar = S.ease('self0', 16);
  const jn = S.ease('join', 20);
  return (<>
    <Svg><Bench light={0.85} /></Svg>
    {/* the cutting line, then the board slid round the vector */}
    {cutP > 0 && slide < 1 ? <Svg><rect x={MB.x} y={MB.y} width={MB.w} height={MB.h} fill="none" stroke={C.gold} strokeWidth={3} strokeDasharray="12 8" pathLength={1} opacity={1 - slide} /></Svg> : null}
    <VecTray x={MB.x + WIN.x} y={MB.y + WIN.y} lit={ar * (1 - S.lin('join', 10, 20))} />
    {slide > 0 ? <div style={{position: 'absolute', left: MB.x - (1 - slide) * 700, top: MB.y, opacity: cl01(slide * 2)}}>
      {/* flannel, its only use: a soft woven wrapping on the board, the window left clear */}
      <Fx x={0} y={0} w={MB.w + 20} h={MB.h + 24} effects={[flannel({amount: 0.42, size: 72, softness: 0.35, baseColor: '#c9b58f', stripeColor: '#6b5236'})]}>
        <svg width={MB.w + 20} height={MB.h + 24} style={{position: 'absolute', inset: 0}}>
          <path d={`M0,0 H${MB.w} V${MB.h} H0 Z M${WIN.x},${WIN.y} V${WIN.y + WIN.h} H${WIN.x + WIN.w} V${WIN.y} Z`} fill={MOUNT} fillRule="evenodd" />
        </svg>
      </Fx>
      <svg width={MB.w} height={MB.h} style={{position: 'absolute', inset: 0}}>
        <path d={`M${WIN.x - 8},${WIN.y - 8} H${WIN.x + WIN.w + 8} L${WIN.x + WIN.w},${WIN.y} H${WIN.x} V${WIN.y + WIN.h} L${WIN.x - 8},${WIN.y + WIN.h + 8} Z`} fill={BEVEL} opacity={0.9} />
        <path d={`M${WIN.x + WIN.w + 8},${WIN.y - 8} V${WIN.y + WIN.h + 8} H${WIN.x - 8} L${WIN.x},${WIN.y + WIN.h} H${WIN.x + WIN.w} V${WIN.y} Z`} fill="#9c8d70" opacity={0.9} />
        <rect x={MB.w / 2 - 90} y={MB.h - 62} width={180} height={40} rx={6} fill={BRASS} stroke={dk(BRASS, 0.35)} strokeWidth={2} />
        <text x={MB.w / 2} y={MB.h - 33} fontFamily={mono} fontSize={26} fontWeight={700} fill="#3a2a10" textAnchor="middle">Wrapper</text>
      </svg>
    </div> : null}
    <RustCard x={900} y={210} s={22} code={WRAPPER} at="make" hl={[{line: 0, at: 'wrap', out: 'disp', color: C.gold, from: 0, to: 28}, {line: 2, at: 'disp', out: 'self0', color: C.teal, from: 0, to: 30}, {line: 4, at: 'self0', color: C.gold, from: 26, to: 32}, {line: 4, at: 'join', color: C.blue, from: 32, to: 43}]} />
    {ar > 0 ? <Svg><path d={`M${g.colX(26) - 2},${g.lineY(4) + 18} C${g.colX(20)},${g.lineY(4) + 120} ${MB.x + WIN.x + WIN.w + 80},${MB.y + WIN.y + 60} ${MB.x + WIN.x + WIN.w + 6},${MB.y + WIN.y + 60}`} fill="none" stroke={C.gold} strokeWidth={4} pathLength={1} strokeDasharray={`${ar} 1`} />{ar > 0.95 ? <path d={`M${MB.x + WIN.x + WIN.w + 20},${MB.y + WIN.y + 50} L${MB.x + WIN.x + WIN.w + 6},${MB.y + WIN.y + 60} L${MB.x + WIN.x + WIN.w + 20},${MB.y + WIN.y + 70}`} fill="none" stroke={C.gold} strokeWidth={4} /> : null}</Svg> : null}
    <Lab x={MB.x} y={MB.y - 52} s={26} c={C.gold} o={S.ease('wrap', 12, 30) * (1 - S.lin('self0', 10))} style={ONWOOD}>a tuple struct, one field: the vector</Lab>
    <Lab x={MB.x} y={MB.y - 52} s={26} c={C.gold} o={S.ease('self0', 12, 10)} style={ONWOOD}>self.0: the vector inside</Lab>
    {jn > 0 ? <div style={{position: 'absolute', left: MB.x + 120, top: MB.y + MB.h + 40, padding: '10px 22px', borderRadius: 8, background: PAPER, boxShadow: '0 8px 16px rgba(0,0,0,.4)', fontFamily: mono, fontSize: 34, fontWeight: 700, color: INK, whiteSpace: 'pre', opacity: jn, transform: `translateY(${(1 - jn) * -40}px)`}}>{'[hello, world]'.slice(0, Math.round(14 * S.lin('join', 24, 6)))}</div> : null}
    <RustCard x={900} y={520} s={20} code={WRAPPER_MAIN} at="print" />
    <TerminalCard x={900} y={660} w={460} s={28} at="print" d={10} cmd="cargo run" lines={[{t: WRAPPER_OUT, at: 'exact'}]} />
    <Lab x={MB.x} y={800} w={680} s={28} c={C.text} o={S.ease('nt', 12)} style={ONWOOD}>the newtype pattern again</Lab>
    <Lab x={MB.x} y={860} w={700} s={26} c={C.dim} o={S.ease('thin', 12)} style={ONWOOD}>one thin wrapper, so the type is local to your crate</Lab>
  </>);
};

// ------------------------------------------------------------------ S0503 Gone by run time (T17 + halftoneLinearGradient)
const T3 = {x: 200, y: 220, w: 1000, h: 700}; // the 3D canvas
const MOUNT_SHAPE = (() => {
  const s = new THREE.Shape();
  s.moveTo(-380, -230); s.lineTo(380, -230); s.lineTo(380, 230); s.lineTo(-380, 230); s.lineTo(-380, -230);
  const h = new THREE.Path();
  h.moveTo(-215, -85); h.lineTo(-215, 85); h.lineTo(215, 85); h.lineTo(215, -85); h.lineTo(-215, -85);
  s.holes.push(h);
  return s;
})();
const MountMesh: React.FC<{ry: number; rx: number}> = ({ry, rx}) => (
  <group rotation={[rx, ry, 0]}>
    <mesh position={[0, 0, -20]}>
      <extrudeGeometry args={[MOUNT_SHAPE, {depth: 40, bevelEnabled: true, bevelThickness: 12, bevelSize: 12, bevelSegments: 4, curveSegments: 4}]} />
      <meshStandardMaterial color="#e6d9bd" roughness={0.75} metalness={0} />
    </mesh>
  </group>
);
export const S0503: React.FC = () => {
  const S = useS();
  const ry = Math.sin(S.f / 46) * 0.32, rx = -0.16 + Math.sin(S.f / 70) * 0.05;
  const go = smooth(S.lin('gone', 70));
  const a = lerp(0.35, -1.1, go), b = lerp(1.35, -0.05, go);
  return (<>
    {/* the vector's panel: kept outside the effect, so it stays as it is */}
    <Fx x={T3.x} y={T3.y} w={T3.w} h={T3.h} effects={[halftoneLinearGradient({colorMode: 'source', gridSize: 12, firstStopDotSize: 14, secondStopDotSize: 0, firstStopPosition: [a, 0.5], secondStopPosition: [b, 0.5]})]}>
      <Ortho x={0} y={0} w={T3.w} h={T3.h}><MountMesh ry={ry} rx={rx} /></Ortho>
    </Fx>
    <VecTray x={T3.x + T3.w / 2 - 190} y={T3.y + T3.h / 2 - 60} />
    <Lab x={T3.x + 120} y={188} s={28} c={C.gold} o={S.ease('exists', 12) * (1 - S.lin('gone', 10))}>the wrapper exists for the compiler</Lab>
    <Lab x={T3.x + 120} y={188} s={28} c={C.dim} o={S.ease('gone', 12, 30)}>and is gone from the program it builds</Lab>
    <TerminalCard x={1280} y={380} w={560} s={30} at="vec" d={-24} cmd="cargo run" lines={SIZE_OUT.split('\n').map((t, i) => ({t, at: i ? 'so' : 'vec', d: 4}))} />
    <Illus x={1280} y={600} t="for example: this machine" o={S.ease('vec', 10)} />
    <Lab x={1280} y={680} w={560} s={28} c={C.text} o={S.ease('name', 12)}>The name newtype comes from Haskell.</Lab>
  </>);
};

// ------------------------------------------------------------------ S0504 None of the methods
const M4 = {x: 1160, y: 250, w: 680, h: 520};
const W4 = {x: 90, y: 70, w: 500, h: 330}; // window, relative
const TAGS = ['len', 'push', 'iter', '...'];
export const S0504: React.FC = () => {
  const S = useS();
  const wx = M4.x + W4.x, wy = M4.y + W4.y;
  const tagX = (i: number) => wx + 40 + i * 116, tagY = wy + 230;
  // the call: from the code to the face of the mount; later through the open door to the rail
  const callIn = S.ease('len', 10);
  const toFace = smooth(S.lin('len', 28, 4));
  const through = smooth(S.lin('where', 30));
  const back = smooth(S.lin('leave', 20));
  const cx = lerp(lerp(520, M4.x - 70, toFace), tagX(0) + 20, through), cy = lerp(262, tagY - 46, through);
  const bump = S.on('nolen') && !S.on('nolen', 14) ? Math.sin((S.f - S.at('nolen')) * 1.2) * 6 : 0;
  const callO = callIn * (1 - S.lin('leave', 12));
  // the door: fitted on "or", opened for "where", shut again on "leave"
  const fitted = S.ease('or', 14, 20);
  const open = path(S.f, [[S.at('or', 36), 0], [S.at('or', 60), 1], [S.at('leave', 0), 1], [S.at('leave', 20), 0]]);
  const tagLit = (i: number) => (i === 0 ? S.ease('where', 10, 26) : 0) + S.ease('then', 10, i * 5);
  const tl = (i: number) => cl01(tagLit(i)) * (1 - S.lin('leave', 12));
  const handles = S.on('offer') ? [0, 1].map(i => S.sp('offer', i * 6, {damping: 15, stiffness: 180})) : [0, 0];
  const errOut = S.lin('or', 12);
  return (<>
    <Svg>
      <Mount x={M4.x} y={M4.y} w={M4.w} h={M4.h} win={[W4.x, W4.y, W4.w, W4.h]} back="#232831">
        {/* the vector inside, and its methods on a rail, out of reach */}
        <line x1={W4.x + 20} x2={W4.x + W4.w - 20} y1={W4.y + 196} y2={W4.y + 196} stroke={STEEL} strokeWidth={6} strokeLinecap="round" />
        {TAGS.map((t, i) => <g key={t} transform={`translate(${40 + W4.x + i * 116},${W4.y + 196})`}>
          <line x1={22} x2={22} y1={0} y2={22} stroke={STEEL} strokeWidth={2} />
          <rect x={-10} y={22} width={i === 3 ? 74 : 98} height={44} rx={6} fill={tl(i) > 0 ? mixc(PAPER, '#c9f2da', tl(i)) : PAPER} stroke={tl(i) > 0 ? C.green : dk(PAPER, 0.3)} strokeWidth={tl(i) > 0 ? 3 : 1.5} />
          <text x={i === 3 ? 27 : 39} y={52} fontFamily={mono} fontSize={24} fontWeight={700} fill={INK} textAnchor="middle">{t}</text>
        </g>)}
      </Mount>
    </Svg>
    <VecTray x={wx + 60} y={wy + 28} />
    {/* the glass: a fixed pane, then a hinged door */}
    <div style={{position: 'absolute', left: wx, top: wy, width: W4.w, height: W4.h, transformOrigin: '0 50%', transform: `perspective(1400px) rotateY(${-open * 120}deg)`, background: 'linear-gradient(120deg, rgba(220,235,255,.16), rgba(220,235,255,.05) 40%, rgba(220,235,255,.18) 60%, rgba(220,235,255,.04))', border: `${fitted > 0 ? 3 : 1}px solid rgba(220,235,255,${0.25 + 0.35 * fitted})`, boxSizing: 'border-box'}}>
      {fitted > 0 ? <div style={{position: 'absolute', right: 14, top: W4.h / 2 - 22, width: 14, height: 44, borderRadius: 7, background: BRASS, opacity: fitted}} /> : null}
    </div>
    {fitted > 0 ? [0.22, 0.78].map(k => <div key={k} style={{position: 'absolute', left: wx - 9, top: wy + W4.h * k - 16, width: 18, height: 32, borderRadius: 4, background: BRASS, opacity: fitted}} />) : null}
    {/* two handles of your own choosing, outside */}
    {handles.map((p, i) => p > 0 ? <div key={i} style={{position: 'absolute', left: M4.x + 150 + i * 230, top: M4.y + W4.y + W4.h + 46 + (1 - p) * -30, width: 76, height: 26, borderRadius: 13, opacity: cl01(p * 2), background: `linear-gradient(180deg, ${lt(BRASS, 0.2)}, ${dk(BRASS, 0.25)})`, boxShadow: '0 6px 12px rgba(0,0,0,.45)'}} /> : null)}
    {handles.map((p, i) => p > 0 ? <Lab key={'l' + i} x={M4.x + 240 + i * 230} y={M4.y + W4.y + W4.h + 40} s={26} mono c={INK} o={cl01(p * 2)}>{i ? 'first' : 'len'}</Lab> : null)}
    <Illus x={M4.x + M4.w - 200} y={M4.y + M4.h + 20} t="illustration" o={handles[0]} />
    {/* the call */}
    {callO > 0 ? <div style={{position: 'absolute', left: cx + bump, top: cy - 22, padding: '4px 14px', borderRadius: 22, background: S.on('nolen') && !S.on('or') ? rgba(C.red, 0.85) : rgba(C.blue, 0.9), fontFamily: mono, fontSize: 26, fontWeight: 700, color: '#0f1420', opacity: callO, boxShadow: '0 6px 14px rgba(0,0,0,.45)'}}>len()</div> : null}
    <RustCard x={60} y={200} s={24} code={WLEN} at="len" d={-6} />
    <div style={{opacity: 1 - errOut}}>
      <CompilerMessage x={60} y={300} s={20} at="nolen" text={E0599_TRIM} />
      {S.on('write') ? <div style={{position: 'absolute', left: 60 + 32 + 24 * 12 - 4, top: 300 + 22 + 4 * 30, width: 9 * 12 + 8, height: 30, borderRadius: 6, border: `3px solid ${C.green}`, opacity: S.ease('write', 10)}} /> : null}
      <Illus x={60} y={536} t="output trimmed" o={S.ease('nolen', 10, 20)} />
      <Lab x={60} y={584} w={1060} s={26} c={C.green} o={S.ease('write', 12, 8)}>write the ones you want: each passes the call on to self.0</Lab>
    </div>
    <RustCard x={60} y={300} s={22} code={DEREF_IMPL} at="or" d={14} border={C.teal} hl={[{line: 4, at: 'where', color: C.gold, from: 8, to: 15}]} />
    <Illus x={630} y={310} t="for example" o={S.ease('or', 10, 24)} />
    <TerminalCard x={60} y={620} w={720} s={24} at="then" d={-20} cmd="cargo run" lines={[{t: DEREF_OUT, at: 'then', d: 4}]} />
    <Lab x={M4.x} y={M4.y + M4.h + 20} s={26} c={C.dim} o={S.ease('none', 12) * (1 - S.lin('or', 10))}>the vector's methods: inside, out of reach</Lab>
    <Lab x={M4.x} y={M4.y + M4.h + 20} s={26} c={C.teal} o={S.ease('or', 12, 20) * (1 - S.lin('limit', 10))}>Deref: a door through to them</Lab>
    <Lab x={M4.x} y={M4.y + M4.h + 20} s={26} c={C.green} o={S.ease('limit', 12)}>or only the methods you choose</Lab>
  </>);
};
const mixc = (a: string, b: string, t: number) => {
  const p = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const A = p(a), B = p(b);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * cl01(t)).toString(16).padStart(2, '0')).join('');
};
