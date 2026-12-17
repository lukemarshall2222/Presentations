// Scenes for section 5: Outro
import React from 'react';
import {C, FONT, H, Svg, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {D, Hat, mx, Lbl, Pl, PX, PY, Defs, Cloth, Pts, SizeTag, Draw, Jacket, pathXY, pathF, valAt, clamp01, FM} from '../motifs';
import {Ticket} from './s0';

const cold = D.sim.cold;
const XA = cold.x[0], XB = cold.x[cold.x.length - 1];
const FX: number[] = D.cold.fx;
const inData = (ys: number[]) => { const a: number[] = [], b: number[] = []; FX.forEach((x, i) => { if (x >= XA - 1e-9 && x <= XB + 1e-9) { a.push(x); b.push(ys[i]); } }); return [a, b]; };

export const F26: React.FC = () => {
  const S = useS();
  const p: Pl = {x: 150, y: 290, w: 960, h: 540, x0: 0, x1: 5, y0: -3.4, y1: 3.4};
  const [lx, ly] = inData(D.cold.line), [ex, ey] = inData(D.cold.p8), [tx, ty] = inData(D.cold.p3);
  const fade = 1 - 0.75 * S.lin('16.16s', 16);
  const jk = 1 - S.lin('s1', 10);
  const up = S.ease('s1', 22);
  const flip = S.lin('32.64s', 14);
  return (
    <>
      <H color={C.green}>Just wiggly enough</H>
      <Svg>
        <Defs />
        <Cloth p={p} xa={XA} xb={XB} o={S.lin('0.56s', 10)} />
        <Pts p={p} xs={cold.x} rs={cold.r} r={9} o={i => clamp01((S.f - S.at('0.56s', i * 2)) / 5)} />
        {S.on('16.16s') ? <Draw d={pathF(p, (x: number) => 2 * Math.sin(1.5 * x), XA, XB)} p={S.ease('16.16s', 20)} c={C.gold} w={4} dash="12 9" /> : null}
        {S.on('2.08s') ? <Draw d={pathXY(p, lx, ly)} p={S.ease('2.08s', 22)} c={C.blue} w={5} o={fade} /> : null}
        {S.on('5.92s') ? <Draw d={pathXY(p, ex, ey)} p={S.ease('5.92s', 30)} c={C.red} w={5} o={fade} /> : null}
        {S.on('9.6s') ? <Draw d={pathXY(p, tx, ty)} p={S.ease('9.6s', 26)} c={C.green} w={6} /> : null}
        {S.on('2.08s') ? <SizeTag ax={PX(p, 1.95)} ay={PY(p, valAt(lx, ly, 1.95))} tx={PX(p, 1.62)} ty={PY(p, -3.0)} t="order 1" o={S.lin('2.08s', 10, 14) * fade} /> : null}
        {S.on('5.92s') ? <SizeTag ax={PX(p, 1.0)} ay={PY(p, valAt(ex, ey, 1.0))} tx={PX(p, 1.12)} ty={PY(p, 2.95)} t="order 8" o={S.lin('5.92s', 10, 14) * fade} /> : null}
        {S.on('9.6s') ? <SizeTag ax={PX(p, 4.0)} ay={PY(p, valAt(tx, ty, 4.0))} tx={PX(p, 3.45)} ty={PY(p, -2.75)} t="order 3" back="just wiggly enough" w={flip > 0.5 ? 270 : 150} flip={flip} o={S.lin('9.6s', 10, 14)} /> : null}
        {jk > 0 && S.on('2.08s') ? <Jacket x={1300} y={300} s={0.75} kind="boxy" o={S.lin('2.08s', 12) * jk} /> : null}
        {jk > 0 && S.on('5.92s') ? <Jacket x={1620} y={300} s={0.75} kind="tight" o={S.lin('5.92s', 12) * jk} /> : null}
      </Svg>
      <Lbl at="2.08s" d={10} x={1300} y={480} s={28} c={C.blue} w={700} center width={300} out="s1">high bias</Lbl>
      <Lbl at="5.92s" d={10} x={1620} y={480} s={28} c={C.red} w={700} center width={300} out="s1">high variance</Lbl>
      <Illus x={1240} y={540} at="2.08s" d={10} />
      <Lbl at="9.6s" d={20} x={p.x} y={p.y + p.h + 18} s={26} c={C.green}>order 3: the elbow from the validation run</Lbl>
      <Illus x={p.x + p.w - 150} y={p.y - 46} t="one simulation" at="0.56s" d={10} />
      {S.on('19.04s') ? <div style={{position: 'absolute', left: 150, top: 930, display: 'flex', gap: 20, opacity: S.lin('19.04s', 10) * (1 - 0.4 * up)}}>
        <span style={{fontFamily: FONT, fontSize: 26, color: C.dim, alignSelf: 'center'}}>the same estimates:</span>
        <span style={{opacity: S.lin('21.32s', 10), padding: '6px 18px', borderRadius: 999, border: `2px solid ${C.violet}`, background: rgba(C.violet, 0.12), fontFamily: FM, fontSize: 26, color: C.violet}}>{mx('m_i, s_i^2, ')}<Hat>P</Hat>{mx('(C_i) per class')}</span>
        <span style={{opacity: S.lin('24.48s', 10), padding: '6px 18px', borderRadius: 999, border: `2px solid ${C.blue}`, background: rgba(C.blue, 0.12), fontFamily: FONT, fontSize: 26, color: C.blue}}>least squares = maximum likelihood under Gaussian noise</span>
      </div> : null}
      {S.on('s1') ? (
        <div style={{position: 'absolute', left: 0, top: (1 - up) * 700, opacity: Math.min(1, up * 2)}}>
          <Ticket x={1190} y={250} w={1000} s={0.64} reveal={[1, 1, 1, 1]} sub={1} stub={0} extra={{t: 'fit just enough to capture the function, not the noise', p: S.lin('s1', 40, 4)}} />
        </div>
      ) : null}
    </>
  );
};
