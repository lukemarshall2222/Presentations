// Scenes for section 2: The rules
import React from 'react';
import {lines} from '@remotion/effects/lines';
import {C, FONT, MONO, H, Svg, useS, rgba, interpolate, CL} from '../kit';
import {monoStack} from '../palette';
import {rustGeom} from '../rustkit';
import {Lab, useFade, Illus, Fx, Code, Under, Hatch} from '../motifs';

// ------------------------------------------------------------------ F06 The three rules
const Write: React.FC<{at: string; x: number; y: number; w: number; n: string; c?: string; children: React.ReactNode}> = ({at, x, y, w, n, c = C.text, children}) => {
  const S = useS();
  const p = S.on(at) ? S.lin(at, 26) : 0;
  return (<>
    <div style={{position: 'absolute', left: x, top: y, fontFamily: FONT, fontSize: 40, fontWeight: 800, color: C.gold}}>{n}</div>
    <div style={{position: 'absolute', left: x + 64, top: y, width: w - 64, fontFamily: FONT, fontSize: 40, fontWeight: 600, color: c, lineHeight: 1.35, clipPath: `inset(-10px ${100 - p * 100}% -10px -10px)`}}>{children}</div>
  </>);
};
export const F06: React.FC = () => {
  const S = useS();
  const F = useFade();
  const DX = 360, DY = 150, DW = 1200, DH = 840;
  const d = S.sp('0.48s');
  const blank = (y: number, two?: boolean) => <>
    <div style={{position: 'absolute', left: DX + 150, top: y + 52, width: DW - 240, height: 2, background: rgba(C.slate, 0.35)}} />
    {two ? <div style={{position: 'absolute', left: DX + 150, top: y + 106, width: DW - 240, height: 2, background: rgba(C.slate, 0.35)}} /> : null}
  </>;
  const tP = S.ease('12.72s', 30);
  const rule = S.ease('15.92s', 12);
  const empty = S.ease('18.48s', 14);
  return (<>
    <div style={{position: 'absolute', left: DX, top: DY, width: DW, height: DH, opacity: Math.min(1, d * 1.6), transform: `scale(${0.94 + 0.06 * d})`, borderRadius: 10,
      background: '#22252c', border: `3px solid ${rgba(C.gold, 0.6)}`, boxShadow: '0 24px 60px rgba(0,0,0,0.5)'}}>
      <div style={{position: 'absolute', inset: 14, border: `1.5px solid ${rgba(C.gold, 0.35)}`, borderRadius: 6}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 46, textAlign: 'center', fontFamily: FONT, fontSize: 54, fontWeight: 800, color: C.text, letterSpacing: 1}}>The ownership rules</div>
      <div style={{position: 'absolute', left: DW / 2 - 120, width: 240, top: 122, height: 3, background: rgba(C.gold, 0.6)}} />
    </div>
    {d > 0.3 ? <>
      {blank(DY + 190)}{blank(DY + 310)}{blank(DY + 430, true)}
      <Write at="6s" x={DX + 86} y={DY + 190} w={DW - 160} n="1.">Each value has an owner.</Write>
      <Write at="11.6s" x={DX + 86} y={DY + 310} w={DW - 160} n="2.">There is one owner at a time.</Write>
      <Write at="13.84s" x={DX + 86} y={DY + 430} w={DW - 160} n="3.">When the owner goes out of scope, the value is dropped.</Write>
      {/* owner line */}
      <div style={{position: 'absolute', left: DX + 86, top: DY + 680, fontFamily: FONT, fontSize: 38, fontWeight: 700, color: C.dim}}>owner:</div>
      <div style={{position: 'absolute', left: DX + 240, top: DY + 730, width: 420, height: 3, background: rgba(C.text, 0.5)}} />
    </> : null}
    {S.on('8.64s') ? <div style={{position: 'absolute', left: DX + 270, top: DY + 664, opacity: F('8.64s'), fontFamily: monoStack(MONO), fontSize: 60, fontWeight: 700, color: C.gold}}>
      s
      {rule > 0 ? <div style={{position: 'absolute', left: -12, top: 38, width: 60 * rule, height: 6, borderRadius: 3, background: C.red}} /> : null}
    </div> : null}
    {S.on('8.64s') ? <div style={{position: 'absolute', left: DX + 360, top: DY + 674, width: 64, height: 54, opacity: F('8.64s'), borderRadius: 8,
      background: rgba(empty > 0.5 ? C.slate : C.blue, 0.35 * (1 - empty) + 0.05), border: `3px solid ${empty > 0.5 ? C.slate : C.blue}`}} /> : null}
    {S.on('12.72s') ? <div style={{position: 'absolute', left: interpolate(tP, [0, 1], [DX + DW + 60, DX + 720]), top: DY + 664, opacity: Math.min(1, tP * 3) * (0.9 - 0.4 * tP),
      fontFamily: monoStack(MONO), fontSize: 60, fontWeight: 700, color: C.slate}}>t</div> : null}
    {S.on('12.72s') ? <Lab x={DX + 700} y={DY + 750} s={26} c={C.dim} o={S.ease('12.72s', 12, 30)}>the line holds one name</Lab> : null}
    {S.on('8.64s') ? <Lab x={DX + 440} y={DY + 684} s={24} c={C.dim} o={F('8.64s')}>the value</Lab> : null}
    <Illus x={DX + DW + 24} y={DY + DH - 36} at="0.48s" />
  </>);
};

// ------------------------------------------------------------------ F07 Scope
const SCOPE = `{                  // s is not valid here
    let s = "hello"; // valid from here on
    // do stuff with s
}                  // the scope is over`;
export const F07: React.FC = () => {
  const S = useS();
  const F = useFade();
  const X = 140, Y = 340, s = 44;
  const g = rustGeom(X, Y, s);
  const W = Math.round(42 * s * 0.6 + 2 * 32 + 8), Hc = 2 * 22 + 4 * s * 1.5;
  const t0 = S.at('6.56s'), t1 = S.at('8.8s');
  const inFx = S.f >= t0 && S.f < t1;
  const ramp = inFx ? Math.min(interpolate(S.f, [t0, t0 + 12], [0, 1], CL), 1) : 0;
  const off = inFx ? (S.f - t0) * 0.6 : 0;
  const hatchCol = `rgba(154,163,181,${(0.55 * ramp).toFixed(3)})`;
  const lift = S.ease('10.08s', 62);
  const ret = S.ease('14.88s', 16);
  const top = g.lineTop(1), full = g.lineTop(4) - g.lineTop(1), braceH = g.lineTop(4) - g.lineTop(3);
  const clearBot = top + lift * full - ret * braceH;
  const showHatch = S.f >= t1;
  const bar = S.ease('10.08s', 62);
  const glow = S.on('20.64s') ? S.ease('20.64s', 12) : 0;
  const pulse = glow > 0 ? 0.75 + 0.25 * Math.sin((S.f - S.at('20.64s')) / 5) : 0;
  return (<>
    <H at="1.52s" color={C.green}>Scope</H>
    {S.on('5.44s') ? <Fx x={X} y={Y} w={W} h={Hc} effects={inFx ? [lines({colors: [hatchCol, hatchCol], thickness: 3, gap: 11, angle: 45, offset: off, maskToSourceAlpha: true})] : []}>
      <Code x={0} y={0} s={s} at="5.44s" code={SCOPE} hl={[{line: 3, at: '20.64s', from: 0, to: 1, color: C.gold}]} />
    </Fx> : null}
    {showHatch ? <>
      <Hatch id="h7a" x={X} y={Y} w={W} h={Math.max(0, top - Y)} />
      <Hatch id="h7b" x={X} y={clearBot} w={W} h={Y + Hc - clearBot} />
    </> : null}
    {glow > 0 ? <div style={{position: 'absolute', left: g.colX(0) - 8, top: g.lineTop(3) - 2, width: g.cw + 16, height: g.lh + 4, borderRadius: 8, border: `3px solid ${C.gold}`, boxShadow: `0 0 ${26 * pulse}px ${rgba(C.gold, 0.8 * glow)}`}} /> : null}
    <Under g={g} line={3} from={0} to={1} at="13.28s" c={C.red} w={5} />
    {/* the green validity bar */}
    {S.on('10.08s') ? <div style={{position: 'absolute', left: X - 30, top: top, width: 12, height: bar * (g.lineTop(3) - top), borderRadius: 6, background: C.green, opacity: 1 - 0.6 * S.lin('14.88s', 12)}} /> : null}
    {S.on('10.08s') ? <Svg>
      <line x1={X + W + 12} y1={g.lineTop(2)} x2={X + W + 50} y2={g.lineTop(2)} stroke={C.green} strokeWidth={3} opacity={F('10.08s', undefined, 14)} />
    </Svg> : null}
    <Lab x={X + W + 62} y={g.lineTop(2) - 24} s={36} c={C.green} wt={800} o={F('10.08s', undefined, 14)}>s is valid</Lab>
    {S.on('16.8s') ? <Svg><line x1={X + W + 12} y1={g.lineY(3)} x2={X + W + 50} y2={g.lineY(3)} stroke={C.red} strokeWidth={3} opacity={F('16.8s')} /></Svg> : null}
    <Lab x={X + W + 62} y={g.lineY(3) - 24} s={36} c={C.red} wt={800} o={F('16.8s')}>s is gone</Lab>
    <Lab x={X} y={Y + Hc + 70} s={34} c={C.dim} wt={600} o={F('19.8s')}>like most languages, so far</Lab>
    <Lab x={X} y={Y + Hc + 130} s={40} c={C.gold} wt={800} o={F('20.64s')}>what Rust does here is new</Lab>
  </>);
};
void MONO;
