// Close: effects, honestly (four lines and their small pictures); behind the do (the chart turned onto the hills).
import React from 'react';
import {C, FONT, MONO, Svg, H, rgba, useS, interpolate, CL} from '../kit';
import {LeanCard, leanGeom} from '../lean';
import {Lab} from '../motifs';
import {Mono, cardW, Token, Terrain, BriefingChart, smooth} from '../world';
import {Coupling} from '../coupling';
import {INCREMENT, INCREMENT_BINDS, MAPM_LONG} from '../code';

// ------------------------------------------------------------------ S0501 Effects, honestly
const LY = [240, 400, 560, 820];
const Line: React.FC<{y: number; o: number; children: React.ReactNode}> = ({y, o, children}) => (
  <div style={{position: 'absolute', left: 100, top: y, opacity: o, transform: `translateX(${(1 - o) * -30}px)`, fontFamily: FONT, fontSize: 42, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>{children}</div>
);
const code = (t: string, c: string = C.violet) => <span style={{fontFamily: MONO, color: c, fontSize: 38}}>{t}</span>;
export const S0501: React.FC = () => {
  const S = useS();
  const none = S.ease('lean', 14) * (1 - S.ease('enc', 14));
  const typ = S.ease('type', 14);
  const pulse = S.on('order', 6) ? interpolate(S.f, [S.at('order', 6), S.at('order', 14), S.at('order', 34)], [0, 1, 0], CL) : 0;
  const doL = INCREMENT.split('\n').slice(1).map(l => l.trim()), trL = INCREMENT_BINDS.split('\n').slice(1).map(l => l.trim());
  const DS = 26, TS = 22, DX = 1100, DY = 520;
  const g = leanGeom(DX, DY, DS);
  const dW = Math.max(cardW(doL, DS), cardW(trL, TS));
  const tr = S.ease('stmts', 16, 20);
  return (<>
    <H at="lean">Effects, honestly</H>
    {/* no built-in effects */}
    {none > 0 ? <div style={{position: 'absolute', left: 100, top: LY[0], display: 'flex', gap: 18, alignItems: 'center', opacity: none}}>
      <span style={{fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.dim}}>no built-in</span>
      {['mutable variables', 'logging', 'exceptions'].map((t, i) => <div key={i} style={{position: 'relative', fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.slate,
        border: `2.5px solid ${C.slate}`, borderRadius: 12, padding: '6px 16px', opacity: S.ease('lean', 10, 10 + i * 12)}}>{t}
        <div style={{position: 'absolute', left: 6, right: 6, top: '50%', height: 3, background: C.slate, transform: `scaleX(${S.ease('lean', 14, 70 + i * 8)})`, transformOrigin: '0 50%'}} /></div>)}
    </div> : null}
    <Line y={LY[0]} o={S.ease('enc', 14)}>effects are encoded, and <span style={{color: typ > 0 ? C.teal : C.text, borderBottom: `4px solid ${rgba(C.teal, typ)}`}}>shown in the type</span></Line>
    {/* the effect, in the type */}
    <div style={{position: 'absolute', left: DX, top: LY[0] - 4, display: 'flex', gap: 14}}>
      {['State Nat Nat', 'Except String Nat', 'IO Unit'].map((t, i) => <div key={i} style={{fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.teal, border: `2.5px solid ${C.teal}`,
        background: rgba(C.teal, 0.12), borderRadius: 10, padding: '4px 14px', opacity: S.ease('type', 12, 8 + i * 8), whiteSpace: 'nowrap'}}>{t}</div>)}
    </div>
    <Lab x={100} y={LY[0] + 66} s={28} c={C.dim} o={S.ease('honest', 14)} wt={600}>effects are allowed: you say which ones you use</Lab>
    <Line y={LY[1]} o={S.ease('cls', 14)}>{code('pure')} and {code('bind', C.blue)}: no effect, and order</Line>
    <Coupling x={DX} y={LY[1] - 50} s={0.42} label="bind" kind="plain" p={S.on('order') ? smooth(S.lin('order', 30, 4)) : 0} pulse={pulse} o={S.ease('order', 14)} />
    <Line y={LY[2]} o={S.ease('stmts', 14)}>{code('do')} works in every monad</Line>
    {/* a do block, its translation showing faintly through */}
    {S.on('stmts') ? <div style={{position: 'absolute', left: 0, top: 0, opacity: S.ease('stmts', 14)}}>
      <LeanCard x={DX} y={DY} s={DS} w={dW} lines={['', '', '', '', '', '']} at="stmts" />
      {doL.map((t, i) => <Mono key={i} x={g.col(0)} y={g.line(1 + 2 * i)} s={DS} t={t} />)}
      {trL.map((t, i) => <Mono key={'t' + i} x={g.col(0) + 2} y={g.line(2 + 2 * i) + 2} s={TS} t={t} o={0.38 * tr} />)}
    </div> : null}
    <Line y={LY[3]} o={S.ease('io', 14)}>{code('IO', C.teal)} = state + errors</Line>
    <Svg><Token x={DX + 40} y={LY[3] + 28} r={30} id="cw" o={S.ease('world', 14)} /></Svg>
    <Lab x={DX + 90} y={LY[3] + 8} s={30} c={C.teal} o={S.ease('world', 14, 6)}>the world, as its state</Lab>
  </>);
};

// ------------------------------------------------------------------ S0502 Behind the do
export const S0502: React.FC = () => {
  const S = useS();
  const turn = S.sp('next', 0, {damping: 20, stiffness: 40});
  const L = MAPM_LONG.split('\n').slice(3).map(l => l.trim());
  const s = 40, x = 960 - cardW(L, s) / 2, y = 360;
  const g = leanGeom(x, y, s);
  const blk = S.ease('arrow', 16);
  const arrows = [0, 1].map(i => S.ease('arrow', 10, 6 + i * 16));
  const names = [0, 1].map(i => S.ease('name', 10, i * 12));
  return (<>
    <Terrain />
    <BriefingChart off={1 - turn} />
    {S.on('arrow') ? <div style={{position: 'absolute', inset: 0, opacity: blk}}>
      <LeanCard x={x} y={y} s={s} w={cardW(L, s)} lines={L} at="arrow" />
      <Svg>
        {arrows.map((a, i) => a > 0 ? <rect key={i} x={g.col(7) - 4} y={g.line(i + 1) + 4} width={g.cw + 8} height={g.lh - 8} rx={8} fill={rgba(C.blue, 0.3 * a)} stroke={C.blue} strokeWidth={3} opacity={a} /> : null)}
        {names.map((a, i) => a > 0 ? <rect key={'n' + i} x={g.col(4) - 4} y={g.line(i + 1) + 4} width={2 * g.cw + 8} height={g.lh - 8} rx={8} fill={rgba(C.violet, 0.3 * a)} stroke={C.violet} strokeWidth={3} opacity={a} /> : null)}
      </Svg>
    </div> : null}
    {S.on('monad') ? <div style={{position: 'absolute', left: 0, right: 0, top: 690, display: 'flex', justifyContent: 'center', opacity: S.ease('monad', 16)}}>
      <div style={{fontFamily: FONT, fontSize: 64, fontWeight: 800, color: C.text, background: 'rgba(14,16,22,0.86)', borderRadius: 18, padding: '14px 40px', border: `2px solid ${C.line}`}}>
        Behind the <span style={{fontFamily: MONO, color: C.violet}}>do</span>: <span style={{fontFamily: MONO, color: C.blue}}>bind</span>.</div>
    </div> : null}
  </>);
};
