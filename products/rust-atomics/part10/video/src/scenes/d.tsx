// S3 a lock-free linked list: the chain of rings, lost together.
import React, {useMemo} from 'react';
import {C, FONT, MONO, rgba, useS, Sv, Lbl, L, LidoDefs, Water, Ex, Sky, Mark, mix, cl01, sm, monoStack} from '../world';
import {Illus} from '../series';
import {Arrow} from '../kit';
import {RustCard, TerminalCard} from '../rustkit';
import {bakeRings, RINGS, bakeFall} from '../bakes';
import * as code from '../code';

// ------------------------------------------------------------------ S0301 the chain of rings (Matter.js)
const Ring: React.FC<{x: number; y: number; a: number; c: string; r: number; o?: number}> = ({x, y, a, c, r, o = 1}) => (
  <g transform={`translate(${x},${y}) rotate(${(a * 180) / Math.PI})`} opacity={o}>
    <ellipse cx={6} cy={9} rx={r} ry={r} fill="rgba(0,40,50,0.35)" />
    <circle r={r - 13} fill="none" stroke={c} strokeWidth={26} />
    {[0, 1, 2, 3].map(k => <path key={k} d={`M${Math.cos(k * Math.PI / 2) * (r - 26)},${Math.sin(k * Math.PI / 2) * (r - 26)} L${Math.cos(k * Math.PI / 2) * r},${Math.sin(k * Math.PI / 2) * r}`} stroke="#f4f1ea" strokeWidth={14} />)}
    <circle r={r - 13} fill="none" stroke="#ffffff" strokeOpacity={0.35} strokeWidth={4} strokeDasharray="12 18" transform="translate(-3,-3)" />
    <circle r={r} fill="none" stroke="rgba(0,0,0,0.25)" strokeWidth={2} />
  </g>
);
export const S0301: React.FC = () => {
  const S = useS();
  const ev = useMemo(() => ({push: S.at('front', -10), point: S.at('point', 6), swing: S.at('swing', 6), remove: S.at('remove', 8), frames: S.dur}), [S.at('front'), S.at('point'), S.at('swing'), S.at('remove'), S.dur]);
  const bake = useMemo(() => bakeRings(ev), [ev]);
  const k = Math.max(0, Math.min(bake.S.length - 1, S.f));
  const bodies = bake.S[k], cords = bake.C[k];
  const {cleat, r} = RINGS;
  const pos = (i: number) => i < 0 ? {x: cleat.x, y: cleat.y} : bodies[i];
  const cols = [L.coral, L.coral, L.coral, C.gold];
  const looseFade = 1 - S.lin('remove', 30, 50);
  return <>
    <Sky glow={[40, 20]} />
    <Sv>
      <LidoDefs id="s301" />
      <rect x={0} y={122} width={150} height={356} fill="#5b574f" />
      <rect x={112} y={122} width={40} height={356} fill="#e9e3d6" />
      <Water id="s301" x={152} y={122} w={1000} h={356} t={S.f} horiz />
      <rect x={1152} y={122} width={768} height={356} fill="#3a3833" />
      {cords.map(([a, b], i) => { const p = pos(a), q = pos(b); return <line key={i} x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke="#e8d9b5" strokeWidth={7} strokeLinecap="round" />; })}
      {bake.loose >= 0 && S.on('remove', 8) ? (() => { const p = bodies[0], q = bodies[1]; return <line x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke="#e8d9b5" strokeWidth={5} strokeDasharray="10 10" opacity={looseFade * 0.8} />; })() : null}
      {bodies.map((b, i) => <Ring key={i} x={b.x} y={b.y} a={b.a} c={cols[i]} r={r} />)}
      <g>
        <rect x={cleat.x - 26} y={cleat.y - 12} width={52} height={24} rx={10} fill="#9aa7ad" stroke="#5f7c86" strokeWidth={3} />
        <circle cx={cleat.x} cy={cleat.y} r={7} fill="#5f7c86" />
      </g>
    </Sv>
    <Lbl x={20} y={250} w={90} center s={28} wt={800} c={C.text}>head</Lbl>
    <Lbl x={1180} y={136} w={640} s={32} wt={800} o={S.lin('atomic', 12)}>each element ties to the next</Lbl>
    <Lbl x={1180} y={180} w={640} s={27} c={C.dim} o={S.lin('point', 12, 6)}>1. tie the new ring to the first one</Lbl>
    <Lbl x={1180} y={214} w={640} s={27} c={C.dim} o={S.lin('swing', 12, 6)}>2. move the head's cord to it, in one move</Lbl>
    <Lbl x={1180} y={248} w={640} s={27} c={C.dim} o={S.lin('remove', 12, 8)}>remove: tie the one before past it</Lbl>
    <RustCard code={code.LIST_PUSH} x={90} y={490} s={26} title="push_front" at={0} d={4} border={C.violet}
      hl={[{line: 4, at: 'point', color: C.gold}, {line: 5, at: 'swing', color: C.green}]} />
    <Ex x={90 + 1476 - 170} y={496} at={0} d={10} />
    <TerminalCard x={1160} y={300} s={26} at="remove" d={40} lines={[code.LIST_PUSHED]} />
  </>;
};

// ------------------------------------------------------------------ S0302 lost together (M04 Tokens: Matter.js + HTML)
const TY = 340, TH = 84;
const TOK: Record<string, {x: number; w: number}> = {head: {x: 230, w: 170}, A: {x: 470, w: 90}, B: {x: 690, w: 90}, X: {x: 870, w: 90}, C: {x: 1060, w: 90}};
const Tok: React.FC<{t: string; x: number; y: number; a?: number; c?: string; o?: number}> = ({t, x, y, a = 0, c = C.text, o = 1}) => {
  const w = TOK[t].w;
  return <div style={{position: 'absolute', left: x - w / 2, top: y - TH / 2, width: w, height: TH, lineHeight: `${TH}px`, textAlign: 'center', borderRadius: 14, background: C.panel2, border: `3px solid ${rgba(c, 0.85)}`,
    fontFamily: monoStack(MONO), fontSize: 52, fontWeight: 800, color: c, transform: `rotate(${a}rad)`, opacity: o, boxShadow: '0 12px 30px rgba(0,0,0,0.45)'}}>{t}</div>;
};
export const S0302: React.FC = () => {
  const S = useS();
  const drop = S.at('lost', -6);
  const fall = useMemo(() => bakeFall({x: TOK.B.x, y: TY, w: TOK.B.w}, {x: TOK.X.x, y: TY, w: TOK.X.w}, 90), []);
  const fk = S.f - drop, falling = fk >= 0;
  const fs = falling ? fall[Math.min(fall.length - 1, fk)] : null;
  const B = fs ? fs[0] : {x: TOK.B.x, y: TY, a: 0}, X0 = fs ? fs[1] : null;
  const xIn = S.ease('remove', 24, 10);
  const X = X0 ?? {x: TOK.X.x, y: mix(TY + 190, TY, xIn), a: 0};
  const rm = S.ease('remove', 24, 10);
  const half = TH / 2, R = (t: string) => TOK[t].x + TOK[t].w / 2, Lx = (t: string) => TOK[t].x - TOK[t].w / 2;
  const ticks = S.ease('remove', 10, 40);
  const lineO = (k: number) => k;
  return <>
    <Sky glow={[50, 30]} />
    <Sv>
      <Arrow x1={R('head')} y1={TY} x2={Lx('A') - 4} y2={TY} at={0} color={C.dim} w={5} />
      {/* A -> B, swung over B to C on "remove" */}
      {rm < 0.02 ? <Arrow x1={R('A')} y1={TY} x2={Lx('B') - 4} y2={TY} at={0} color={C.dim} w={5} /> : null}
      {rm >= 0.02 ? <path d={`M${R('A')},${TY - 20} Q${TOK.B.x + (TOK.C.x - TOK.B.x) * 0.5 * rm},${TY - 40 - 190 * rm} ${mix(Lx('B'), Lx('C'), rm) - 6},${TY - 24}`} stroke={C.orange} strokeWidth={6} fill="none" strokeLinecap="round" /> : null}
      {rm >= 0.02 ? <polygon points="0,0 -20,-11 -20,11" fill={C.orange} transform={`translate(${mix(Lx('B'), Lx('C'), rm) - 6},${TY - 24}) rotate(${mix(40, 35, rm)})`} /> : null}
      {/* B -> C before; B -> X -> C after the insert */}
      {xIn < 0.5 && !falling ? <Arrow x1={R('B')} y1={TY} x2={Lx('C') - 4} y2={TY} at={0} color={C.dim} w={5} /> : null}
      {xIn >= 0.5 ? <g opacity={1 - S.lin('lost', 16, 10)}>
        <line x1={B.x + 45} y1={B.y} x2={X.x - 50} y2={X.y} stroke={C.blue} strokeWidth={6} strokeLinecap="round" />
        <line x1={X.x + 45} y1={X.y} x2={Lx('C') - 10} y2={TY} stroke={C.blue} strokeWidth={6} strokeLinecap="round" />
      </g> : null}
      <Mark x={TOK.B.x + 40} y={TY - 190} ok p={ticks * (1 - S.lin('lost', 10))} r={22} />
      <Mark x={TOK.X.x} y={TY + 100} ok p={ticks * (falling ? 0 : 1)} r={22} />
    </Sv>
    <Tok t="head" x={TOK.head.x} y={TY} c={C.slate} />
    <Tok t="A" x={TOK.A.x} y={TY} />
    <Tok t="C" x={TOK.C.x} y={TY} />
    <Tok t="B" x={B.x} y={B.y} a={B.a} />
    {S.on('remove') || falling ? <Tok t="X" x={X.x} y={X.y} a={X.a} c={C.blue} o={S.lin('remove', 10)} /> : null}
    <Lbl x={300} y={TY - 140} s={28} wt={700} c={C.orange} o={S.lin('remove', 12)}>one thread removes B</Lbl>
    <Lbl x={TOK.X.x - 60} y={TY + 140} s={28} wt={700} c={C.blue} o={S.lin('remove', 12, 6) * (falling ? 1 - S.lin('lost', 10) : 1)}>another inserts X after B</Lbl>
    <Lbl x={150} y={560} w={980} s={34} wt={800} c={L.coral} o={S.lin('lost', 12, 20)}>both succeed: X is lost with B</Lbl>
    <Lbl x={150} y={616} w={980} s={30} c={C.dim} o={S.lin('back', 12)}>remove two neighbours at once: one comes back</Lbl>
    <Lbl x={150} y={740} w={980} s={40} wt={800} o={S.lin('mutex', 12)}>writers: <span style={{color: C.violet}}>one mutex</span>. readers: <span style={{color: C.green}}>no lock</span>.</Lbl>
    <Lbl x={150} y={810} w={980} s={30} c={C.dim} o={S.lin('use', 12)}>and a removed element can still be in use: freeing it is the same problem as before</Lbl>
    <Illus x={1170} y={128} t="two threads' steps, replayed in order" at="lost" d={10} />
    <TerminalCard x={1170} y={180} s={26} at="lost" d={10} w={670} lines={[{t: code.LIST_R1, at: 'lost', d: 24}, {t: code.LIST_R1_NOW, at: 'lost', d: 30}, {t: code.LIST_R2, at: 'back', d: 0}, {t: code.LIST_R2_NOW, at: 'back', d: 6}]} />
    <Illus x={1170} y={478} t="example" at="lost" d={10} />
  </>;
};
