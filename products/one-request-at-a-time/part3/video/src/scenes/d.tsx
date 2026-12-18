// "Cleaning up on drop": S0302 (join wants the handle) and S0303 (drain). S0301 is in shopscenes.tsx.
import React from 'react';
import {C, FONT, MONO, H, Svg, useS, rgba} from '../kit';
import {RustCard, CompilerMessage} from '../rustkit';
import {Illus, Lab} from '../motifs';
import {HTag, WorkerCard, WC, MAINC, lerp, cl01, smooth, wob, dk, lt, mono, Ln} from '../world';
import {DROP_REF, E0507, USE_FIELD, USE_NEW, USE_JOIN, DRAIN_LOOP} from '../code';

/** The main thread's hand, closed (a cream silhouette with a cuff), knuckles at (x, y), reaching from the right. */
export const MainHand: React.FC<{x: number; y: number; s?: number; rot?: number; o?: number; label?: string; arm?: number}> = ({x, y, s = 1, rot = 0, o = 1, label, arm = 260}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <path d={`M30,-34 L${arm},-46 L${arm},50 L30,38 Z`} fill="#3a3f4c" /><path d={`M30,-34 L${arm},-46 L${arm},-28 L30,-18 Z`} fill="#fff" opacity={0.08} />
    <rect x={22} y={-40} width={34} height={84} rx={8} fill={dk(MAINC, 0.25)} />
    {label ? <text x={140} y={12} fontFamily={mono} fontSize={26} fontWeight={700} fill={C.text} textAnchor="middle">{label}</text> : null}
    <path d="M24,-30 C4,-40 -22,-38 -36,-26 C-48,-14 -48,18 -36,30 C-22,42 4,42 24,34 Z" fill={MAINC} />
    <path d="M-36,-24 C-52,-20 -54,-4 -40,-2 M-38,-2 C-54,2 -54,18 -40,20 M-38,20 C-50,26 -46,40 -32,36" stroke={dk(MAINC, 0.35)} strokeWidth={3} fill="none" />
    <path d="M-6,-34 C-20,-52 -44,-48 -46,-30" stroke={dk(MAINC, 0.3)} strokeWidth={3} fill={lt(MAINC, 0.05)} />
  </g>
);

// ------------------------------------------------------------------ S0302 join wants the handle
export const S0302: React.FC = () => {
  const S = useS();
  const KX = 1290, KY = 236, KW = 300, KH = 160;
  // the pull: the hand arrives, pulls, the string stretches and holds; the card tilts on its clip
  const reachIn = S.ease('byval', 18, -2), pull = S.on('byval', 16) ? smooth(S.lin('byval', 16, 16)) : 0;
  const tug = S.on('byval', 32) ? wob(S.f - S.at('byval', 32), 40, 0.4) : 0;
  const tilt = 5 * pull + 2.2 * tug;
  const rad = tilt * Math.PI / 180;
  const rot = (px: number, py: number): [number, number] => [KX + (px - KX) * Math.cos(rad) - (py - KY) * Math.sin(rad), KY + (px - KX) * Math.sin(rad) + (py - KY) * Math.cos(rad)];
  const [ax, ay] = rot(KX + KW * 0.55, KY + KH);
  const rest: [number, number] = [ax + 4, ay + 48], pulled: [number, number] = [ax + 170, ay + 78];
  const tx = lerp(rest[0], pulled[0], pull) + 10 * tug, ty = lerp(rest[1], pulled[1], pull) + 8 * tug;
  const hx = tx + 124 + (1 - reachIn) * 420, hy = ty + 22 + (1 - reachIn) * 160;
  const clipLit = S.ease('borrow', 12);
  return (<>
    <H at="first" color={C.red}>join wants the handle</H>
    <RustCard x={100} y={214} s={28} code={DROP_REF} at="first" border={C.red}
      hl={[{line: 0, at: 'mut', out: 'print', color: C.gold, from: 14, to: 31}, {line: 1, at: 'print', out: 'joinit', color: C.teal, from: 4, to: 50}, {line: 3, at: 'joinit', out: 'byval', color: C.blue, from: 4, to: 34}, {line: 3, at: 'byval', color: C.blue, from: 17, to: 24}, {line: 0, at: 'borrow', color: C.gold, from: 14, to: 18}]} />
    <Svg>
      {/* the wire the clip hangs from, and the clip at the card's corner */}
      <path d={`M${KX - 70},198 L${KX + 2},${KY + 4}`} stroke="#8a93a6" strokeWidth={4} />
      <circle cx={KX - 70} cy={198} r={7} fill="#8a93a6" />
      <g transform={`rotate(${tilt},${KX},${KY})`}>
        <WorkerCard x={KX} y={KY} id={0} w={KW} h={KH} />
      </g>
      <g transform={`translate(${KX + 2},${KY + 4}) rotate(-38)`}>
        <path d="M-18,-6 L18,-6 L24,26 L-24,26 Z" fill="#20232a" stroke={clipLit > 0 ? C.gold : '#5b6272'} strokeWidth={3} />
        <path d="M-12,-6 C-14,-30 14,-30 12,-6" fill="none" stroke="#c3c9d4" strokeWidth={4} />
        <rect x={-24} y={22} width={48} height={6} rx={2} fill="#3a3f4c" />
      </g>
      <HTag ax={ax} ay={ay} tx={tx} ty={ty} t="JoinHandle" c={C.teal} s={22} rot={pull * -8 + tug * 6} />
      {reachIn > 0 ? <MainHand x={hx} y={hy} rot={-24} label="join()" o={cl01(reachIn * 2)} /> : null}
      {pull > 0.4 ? <path d={`M${ax},${ay} L${tx},${ty}`} stroke="#fff3cf" strokeWidth={2} opacity={0.5 * pull} strokeDasharray="6 6" /> : null}
    </Svg>
    {S.on('borrow') ? <div style={{position: 'absolute', left: KX - 196, top: 214, opacity: clipLit, transform: `scale(${0.8 + 0.2 * S.sp('borrow')})`, transformOrigin: '100% 50%'}}>
      <span style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.gold, background: rgba(C.gold, 0.12), border: `2.5px solid ${rgba(C.gold, 0.75)}`, borderRadius: 10, padding: '4px 14px'}}>&amp;mut</span>
    </div> : null}
    {S.on('borrow', 10) ? <Lab x={KX - 196} y={268} s={24} c={C.gold} o={S.ease('borrow', 12, 10)}>only borrowed</Lab> : null}
    {S.on('byval', 30) ? <Lab x={KX + KW + 30} y={KY + 40} s={24} c={C.blue} o={S.ease('byval', 12, 30)} w={240}>join takes it by value</Lab> : null}
    <CompilerMessage text={E0507} x={100} y={620} s={22} at="refuses" />
    <Illus x={100} y={972} t="output trimmed" o={S.ease('refuses', 10, 28)} />
  </>);
};

// ------------------------------------------------------------------ S0303 Drain
// The vector as a rack of four slots. "Option" wraps each JoinHandle tag in a dashed Some(…); on "leaving None"
// worker 0's handle is lifted out of its wrapper, which then reads None. "drain" lifts the cards out by value.
const SLOT0 = 360, SLOTW = 300, RY = 690, CS = 0.85, CW = 230 * CS, CH = 132 * CS, LIFT = 230;
export const S0303: React.FC = () => {
  const S = useS();
  const usesO = 1 - S.lin('drain', 12, -4);
  const ghost = (i: number) => {
    if (!S.on('opt', 8 + i * 4) || S.on('drain', -4)) return 0;
    const on = S.ease('opt', 10, 8 + i * 4) * (1 - S.lin('drain', 12, -16));
    const fl = 0.6 + 0.4 * Math.abs(Math.sin((S.f + i * 7) * 0.4)) * (S.f % 13 < 2 ? 0.5 : 1);
    return on * fl;
  };
  const lift = (i: number) => smooth(S.lin('drain', 18, 10 + i * 16));
  const cutAt = (i: number) => S.at('join', 4 + i * 9);
  const takeOut = smooth(S.lin('none', 16, 2));     // worker 0's handle taken out of its Some
  const rows = [{n: 52, t: USE_JOIN}, {n: 59, t: USE_FIELD}, {n: 74, t: USE_NEW}];
  return (<>
    <H at="opt" color={C.teal}>Drain</H>
    {/* the handle's uses in the file: lit on "every other moment", stamped Option on "deal with" */}
    {usesO > 0 ? <div style={{position: 'absolute', left: 100, top: 214, width: 860, height: 236, opacity: usesO * S.ease('opt', 12), borderRadius: 18, background: '#1b1e25', border: `2px solid ${rgba(C.teal, 0.45)}`, borderTop: `5px solid ${C.teal}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)'}}>
      <div style={{position: 'absolute', left: 24, top: 12, fontFamily: FONT, fontSize: 22, fontWeight: 600, color: C.dim}}>where the handle is used in src/lib.rs</div>
      {rows.map((r, i) => (
        <div key={r.n} style={{position: 'absolute', left: 14, top: 50 + i * 58, width: 832, height: 50, borderRadius: 10, background: rgba(C.teal, 0.14 * S.ease('every', 8, i * 10) * (1 - 0.6 * S.ease('deal', 10))), display: 'flex', alignItems: 'center', gap: 22, paddingLeft: 10, boxSizing: 'border-box'}}>
          <span style={{fontFamily: MONO, fontSize: 24, color: '#5b6272', width: 36, textAlign: 'right'}}>{r.n}</span>
          <Ln x={0} y={0} t={r.t} s={28} style={{position: 'relative'}} />
          {S.on('deal', i * 8) ? <span style={{fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.orange, border: `3px solid ${C.orange}`, borderRadius: 8, padding: '1px 10px', transform: `rotate(-5deg) scale(${1.6 - 0.6 * S.sp('deal', i * 8, {damping: 11})})`, opacity: S.ease('deal', 6, i * 8)}}>Option</span> : null}
        </div>))}
    </div> : null}
    {S.on('drain') ? <RustCard x={100} y={214} s={26} code={DRAIN_LOOP} at="drain" d={4} border={C.teal}
      hl={[{line: 0, at: 'drain', d: 8, color: C.teal, from: 26, to: 36}, {line: 3, at: 'also', color: C.red, from: 24, to: 33}]} /> : null}
    {/* the caution */}
    {S.on('caution') ? <div style={{position: 'absolute', left: 1120, top: 220, width: 700, opacity: S.ease('caution', 12), transform: `translateY(${(1 - S.ease('caution', 12)) * 20}px)`, background: rgba(C.gold, 0.08), border: `2.5px solid ${rgba(C.gold, 0.6)}`, borderRadius: 18, padding: '18px 24px', boxSizing: 'border-box', fontFamily: FONT, color: C.text}}>
      <div style={{fontSize: 28, fontWeight: 800, color: C.gold}}>drop can run during a panic</div>
      <div style={{fontSize: 26, fontWeight: 600, marginTop: 8, opacity: S.ease('also', 12), color: C.text}}>a second panic in it ends the program at once</div>
      <div style={{fontSize: 24, fontWeight: 600, marginTop: 8, opacity: S.ease('real', 12), color: C.dim}}>fine for an example; real code should avoid it</div>
    </div> : null}
    <Svg>
      {/* the vector: a rack of four slots, indexes on its front rail */}
      <rect x={SLOT0 - 36} y={RY - 30} width={4 * SLOTW + 52} height={290} rx={18} fill="#000" opacity={0.35} transform="translate(6,10)" />
      <rect x={SLOT0 - 36} y={RY - 30} width={4 * SLOTW + 52} height={290} rx={18} fill="#3b2a1f" />
      <rect x={SLOT0 - 36} y={RY - 30} width={4 * SLOTW + 52} height={10} rx={5} fill="#7a5a40" />
      {[0, 1, 2, 3].map(i => <g key={i}>
        <rect x={SLOT0 + i * SLOTW - 10} y={RY - 10} width={SLOTW - 20} height={240} rx={12} fill="#1a1310" stroke="#5b4130" strokeWidth={3} />
        <text x={SLOT0 + i * SLOTW + SLOTW / 2 - 20} y={RY + 252} fontFamily={mono} fontSize={20} fill="#a8957e" textAnchor="middle">[{i}]</text>
      </g>)}
      {[0, 1, 2, 3].map(i => {
        const l = lift(i), sx = SLOT0 + i * SLOTW + (SLOTW - 20 - CW) / 2 - 10, sy = RY + 20 - l * LIFT;
        const cut = S.f >= cutAt(i), ft = Math.max(0, S.f - cutAt(i));
        const ax = sx + CW / 2, ay = sy + CH, ty = ay + 12;
        const g = ghost(i);
        const gone = i === 0 ? takeOut : 0;
        return <g key={i}>
          <WorkerCard x={sx} y={sy} id={i} s={CS} rot={l > 0 && l < 1 ? Math.sin(l * Math.PI) * -3 : 0} />
          {g > 0 ? <g opacity={g}>
            <rect x={ax - 92} y={ty - 4} width={184} height={52} rx={12} fill={rgba(C.violet, 0.08)} stroke={C.violet} strokeWidth={3} strokeDasharray="10 8" />
            <text x={ax} y={ty + 72} fontFamily={mono} fontSize={20} fontWeight={700} fill={C.violet} textAnchor="middle">{gone > 0.5 ? 'None' : 'Some(…)'}</text>
          </g> : null}
          {/* worker 0's handle, taken out of its Some on "leaving None"; it comes back as the ghosts go */}
          <g opacity={1 - gone * (1 - S.lin('drain', 12, -16))} transform={`translate(${gone * 40 * (1 - S.lin('drain', 12, -16))},${-gone * 18 * (1 - S.lin('drain', 12, -16))})`}>
            <HTag ax={ax} ay={ay} tx={ax + (cut ? 10 * smooth(ft / 10) : 0)} ty={ty + (cut ? 12 * smooth(ft / 10) : 0)} t="JoinHandle" c={C.teal} s={20} cut={cut ? 1 : 0} rot={cut ? 18 * smooth(ft / 10) : 0} o={cut ? 1 - 0.45 * smooth(ft / 14) : 1} />
          </g>
          {cut && ft < 14 ? <g transform={`translate(${ax},${ay + 4})`} opacity={1 - ft / 14}>{[0, 1, 2, 3, 4, 5].map(k => <path key={k} d={`M0,-8 V${-18 - ft}`} stroke={MAINC} strokeWidth={3} strokeLinecap="round" transform={`rotate(${k * 60})`} />)}</g> : null}
        </g>;
      })}
    </Svg>
    <Lab x={96} y={RY + 40} s={24} c={C.dim} mono w={210}>self.workers: Vec&lt;Worker&gt;</Lab>
    {S.on('val') ? <Lab x={SLOT0 + 4 * SLOTW + 40} y={RY - 210} s={26} c={MAINC} o={S.ease('val', 12)} w={260}>each handle, given to join by value</Lab> : null}
  </>);
};
