// Chapter 1: Toolkit A, a line that sorts (S1-1).
import React from 'react';
import {C, FONT, MONO, rgba, useS, H, interpolate, CL} from '../kit';
import {Illus} from '../fx';
import {Lab, ez, lin, clamp01, lerp, Mono} from '../motifs';

const Row: React.FC<{y: number; o: number; k: string; children?: React.ReactNode}> = ({y, o, k, children}) => (
  <div style={{position: 'absolute', left: 100, top: y, width: 860, opacity: o, transform: `translateX(${(1 - o) * -30}px)`, boxSizing: 'border-box', padding: '20px 26px', borderRadius: 18, background: rgba(C.panel2, 0.85), border: `2px solid ${rgba(C.slate, 0.35)}`, borderLeft: `7px solid ${C.gold}`}}>
    <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 800, letterSpacing: 2.5, textTransform: 'uppercase', color: C.gold, marginBottom: 6}}>{k}</div>
    <div style={{fontFamily: FONT, fontSize: 32, fontWeight: 500, color: C.text, lineHeight: 1.35}}>{children}</div>
  </div>
);

/** One cell of the zipper. */
const Cell: React.FC<{x: number; y: number; v: string; c: string; o?: number; w?: number}> = ({x, y, v, c, o = 1, w = 84}) => (
  o <= 0 ? null :
  <div style={{position: 'absolute', left: x, top: y, width: w, height: 64, borderRadius: 12, border: `2.5px solid ${c}`, background: rgba(c, 0.14), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 36, fontWeight: 700, color: C.text, opacity: o}}>{v}</div>
);

export const S0101: React.FC = () => {
  const S = useS();
  // ---- zipper: w = (3, 2), x = (1, 4)
  const zx = 1090, zy = 220;
  const show = lin(S, 'mult', 12);
  const zip = ez(S, 'mult', 30, 14);        // columns slide together, teeth interlocking
  const merge = ez(S, 'times', 16);          // pairs merge into 3 and 8
  const add = ez(S, 'plus', 18);             // 3 and 8 slide into 11
  const wx = zx, xx = lerp(zx + 250, zx + 100, zip);
  const pairX = zx + 380;
  // ---- the small plane: a tilted gold line, the probe and w
  const L0 = [1440, 700], dir = [0.41, 0.912], n = [-0.912, 0.41];
  const slide = S.on('slides') ? Math.sin(clamp01(S.lin('slides', 70)) * Math.PI * 2) * 70 : 0;
  const lx = L0[0] + n[0] * slide, ly = L0[1] + n[1] * slide;
  const plane = lin(S, 'score', 14);
  // probe: score 2 → 0 from {score} to {line}, then 0 → −1
  const sc = !S.on('score', 8) ? 2 : !S.on('line') ? lerp(2, 0, interpolate(S.f, [S.at('score', 8), S.at('line')], [0, 1], CL)) : lerp(0, -1, S.ease('line', 34, 6));
  const K = 150 / 0.912;                       // px along the probe's path per unit of score
  const pyy = 640, lineXAt = L0[0] + (pyy - L0[1]) * (dir[0] / dir[1]);
  const px = lineXAt - sc * K;
  const tagC = sc > 0.04 ? C.blue : sc < -0.04 ? C.red : C.gold;
  const arrow = ez(S, 'across', 20);
  const clip = 'polygon(0 0, 100% 0, 100% 100%, 0 100%)';
  const seg = (k: number) => [lx + dir[0] * k, ly + dir[1] * k];
  const [ax, ay] = seg(-300), [bx, by] = seg(300);
  return (
    <>
      <H at={0} sub="Toolkit A">A score with a sign</H>
      <Row y={300} o={lin(S, 0, 14, 10)} k="Dot product">
        <Mono c={C.gold}>w·x = w₁x₁ + w₂x₂</Mono>: multiply matching coordinates and add.
      </Row>
      <Row y={520} o={lin(S, 'score', 14)} k="Score">
        <Mono c={C.gold}>f(x) = w·x + b</Mono>. Positive: <b style={{color: C.blue}}>class +1</b>. Negative: <b style={{color: C.red}}>class −1</b>. Zero: on the dividing line.
      </Row>
      <Row y={760} o={lin(S, 'across', 14)} k="Direction and shift">
        <Mono c={C.gold}>w</Mono> points across the line, toward class +1. <Mono c={C.gold}>b</Mono> slides the line without turning it.
      </Row>

      {/* zipper */}
      <Lab x={zx} y={zy - 54} s={24} c={C.dim} o={show}>for example</Lab>
      <Lab x={wx + 18} y={zy + 160} s={30} c={C.gold} mono o={show * (1 - merge)}>w</Lab>
      <Lab x={xx + 26} y={zy + 160} s={30} c={C.slate} mono o={show * (1 - merge)}>x</Lab>
      <Cell x={wx} y={zy} v="3" c={C.gold} o={show * (1 - merge)} />
      <Cell x={wx} y={zy + 80} v="2" c={C.gold} o={show * (1 - merge)} />
      <Cell x={xx} y={zy + 18 * (1 - zip)} v="1" c={C.slate} o={show * (1 - merge)} />
      <Cell x={xx} y={zy + 80 + 18 * (1 - zip)} v="4" c={C.slate} o={show * (1 - merge)} />
      {zip > 0.6 && merge < 1 ? <>
        <Lab x={zx + 192} y={zy + 12} s={30} c={C.dim} mono o={(zip - 0.6) * 2.5 * (1 - merge)}>×</Lab>
        <Lab x={zx + 192} y={zy + 92} s={30} c={C.dim} mono o={(zip - 0.6) * 2.5 * (1 - merge)}>×</Lab>
      </> : null}
      <Cell x={lerp(zx + 50, pairX, merge)} y={lerp(zy, zy + 40 * add, add)} v="3" c={C.teal} o={merge * (1 - add)} />
      <Cell x={lerp(zx + 50, pairX, merge)} y={lerp(zy + 80, zy + 40, add)} v="8" c={C.teal} o={merge * (1 - add)} />
      <Lab x={pairX + 18} y={zy + 160} s={24} c={C.dim} o={merge * (1 - add)}>3·1, 2·4</Lab>
      <Cell x={lerp(pairX, pairX + 180, add)} y={zy + 40} v="11" c={C.green} o={add} w={110} />
      <Lab x={pairX - 10} y={zy + 50} s={36} c={C.dim} mono o={add}>3 + 8 =</Lab>

      {/* the plane */}
      {plane > 0 ? <div style={{position: 'absolute', left: 1050, top: 440, width: 770, height: 470, opacity: plane, borderRadius: 18, border: `2px solid ${rgba(C.slate, 0.35)}`, background: rgba(C.panel, 0.6), overflow: 'hidden', clipPath: clip}}>
        <svg width={770} height={470} style={{position: 'absolute', left: 0, top: 0}}>
          <g transform="translate(-1050,-440)">
            <polygon points={`${ax},${ay} ${bx},${by} ${bx - 900},${by} ${ax - 900},${ay}`} fill={rgba(C.blue, 0.1)} />
            <polygon points={`${ax},${ay} ${bx},${by} ${bx + 900},${by} ${ax + 900},${ay}`} fill={rgba(C.red, 0.1)} />
            <line x1={ax} y1={ay} x2={bx} y2={by} stroke={C.gold} strokeWidth={6} strokeLinecap="round" />
            {arrow > 0 ? <>
              <line x1={lx} y1={ly} x2={lx + n[0] * 150 * arrow} y2={ly + n[1] * 150 * arrow} stroke={C.gold} strokeWidth={7} strokeLinecap="round" />
              <polygon points="0,0 -26,-14 -26,14" fill={C.gold} opacity={arrow} transform={`translate(${lx + n[0] * 158 * arrow},${ly + n[1] * 158 * arrow}) rotate(${Math.atan2(n[1], n[0]) * 180 / Math.PI})`} />
              <text x={lx + n[0] * 120 - 10} y={ly + n[1] * 120 + 52} fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={40} opacity={arrow}>w</text>
            </> : null}
            {/* probe */}
            <line x1={lineXAt - 2 * K} y1={pyy} x2={lineXAt + K} y2={pyy} stroke={rgba(C.dim, 0.35)} strokeWidth={2} strokeDasharray="6 8" />
            <circle cx={px} cy={pyy} r={13} fill={C.text} stroke={tagC} strokeWidth={4} />
          </g>
        </svg>
        <div style={{position: 'absolute', left: px - 1050 - 70, top: pyy - 440 - 86, width: 140, textAlign: 'center'}}>
          <span style={{display: 'inline-block', padding: '4px 14px', borderRadius: 10, background: rgba(tagC, 0.2), border: `2px solid ${tagC}`, fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.text}}>{(sc > 0.04 ? '+' : sc < -0.04 ? '−' : '') + Math.abs(sc).toFixed(1)}</span>
        </div>
        <div style={{position: 'absolute', left: 24, top: 18, fontFamily: FONT, fontSize: 28, fontWeight: 800, color: C.blue}}>class +1</div>
        <div style={{position: 'absolute', right: 24, bottom: 18, fontFamily: FONT, fontSize: 28, fontWeight: 800, color: C.red}}>class −1</div>
      </div> : null}
      {plane > 0 ? <Illus x={1050} y={925} at="score" /> : null}
    </>
  );
};
