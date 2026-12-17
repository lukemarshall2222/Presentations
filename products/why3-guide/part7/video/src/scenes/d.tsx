// Chapter 4: numbers with built-in bounds.
import React from 'react';
import {dotGrid} from '@remotion/effects/dot-grid';
import {liquidContours} from '@remotion/effects/liquid-contours';
import {C, FONT, MONO, In, H, Svg, rgba, useS, interpolate, CL, Ring} from '../kit';
import {Fx, Illus, Code, W, Lb, Note, ChipAt, lerp, clamp01, MiniComb, mix} from './_shared';
import {F32, FLOAT_TENTH_BELOW, FLOAT_TENTH_ABOVE, TENTH_BINARY} from '../model';

const CastCard: React.FC<{t: string; c?: string; s?: number}> = ({t, c = C.text, s = 32}) => (
  <div style={{display: 'inline-block', fontFamily: MONO, fontWeight: 700, fontSize: s, color: c, background: W.code, border: `3px solid ${c === C.text ? W.codeEdge : c}`, borderRadius: 14, padding: '8px 18px', whiteSpace: 'nowrap'}}>{t}</div>
);

// ---------------------------------------------------------------- S0401 Range types
const DG = {x: 160, y: 520, w: 1700, h: 200, g: 100};
const nx = (n: number) => DG.x + DG.w / 2 + (n - 5) * DG.g;    // screen x of integer n's dot
const ny = DG.y + DG.h / 2;
export const S0401: React.FC = () => {
  const S = useS();
  const size = lerp(0, 52, S.ease('decl', 24, 16));
  const band = S.ease('dots', 20);
  const drop7 = S.on('cast') ? S.ease('cast', 16, 10) : 0;
  const bounce = (d: number) => S.on('bad', d) ? interpolate(S.f - S.at('bad', d), [0, 12, 30], [0, 1, 0], CL) : 0;
  const ok7 = S.on('cast', 26);
  const glow7 = ok7 ? S.lin('cast', 10, 26) : 0;
  return (
    <>
      <H color={C.teal}>Range types</H>
      <MiniComb />
      <In at="decl" x={100} y={250}><Code code={`use int.Int\ntype digit = <range 0 9>`} size={30} /></In>
      <Illus x={100} y={204} at="decl" d={6} />
      {S.on('decl', 16) ? (
        <Fx x={DG.x} y={DG.y} w={DG.w} h={DG.h} effects={[dotGrid({dotSize: Math.max(0.5, size), gridSize: DG.g})]}>
          {Array.from({length: 16}, (_, i) => {
            const n = i - 3;
            const inB = n >= 0 && n <= 9;
            return <div key={i} style={{position: 'absolute', left: nx(n) - DG.x - DG.g / 2, top: DG.h / 2 - 36, width: DG.g, height: 72, background: inB ? mix('#7d87a6', C.teal, band) : '#59627e'}} />;
          })}
        </Fx>
      ) : null}
      <Svg>
        {glow7 > 0 ? <circle cx={nx(7)} cy={ny} r={34} fill="none" stroke={W.proved} strokeWidth={6} opacity={glow7} /> : null}
        {band > 0 ? <rect x={nx(0) - 46} y={ny - 46} width={nx(9) - nx(0) + 92} height={92} rx={46} fill="none" stroke={rgba(C.teal, 0.8)} strokeWidth={3} strokeDasharray="10 8" opacity={band} /> : null}
      </Svg>
      {Array.from({length: 16}, (_, i) => i - 3).map(n => (
        <div key={n} style={{position: 'absolute', left: nx(n) - 40, top: ny + 44, width: 80, textAlign: 'center', fontFamily: MONO, fontSize: 26, color: n >= 0 && n <= 9 && band > 0.5 ? C.teal : C.dim, opacity: S.lin('decl', 12, 24)}}>{n}</div>
      ))}
      <Lb at="dots" d={10} x={nx(0) - 40} y={ny + 96} s={26} c={C.teal} wt={700}>digit: 0 to 9</Lb>
      {/* the casts */}
      {S.on('cast') ? <div style={{position: 'absolute', left: nx(7) - 100, top: lerp(400, ny - 110, drop7), opacity: S.lin('cast', 8)}}><CastCard t="(7:digit)" c={ok7 ? W.proved : C.text} s={30} /></div> : null}
      <ChipAt at="cast" d={26} x={nx(7) - 90} y={ny + 150} name="accepted" status="proved" size={26} />
      {[{n: 10, t: '(10:digit)', d: 0}, {n: -1, t: '(-1:digit)', d: 24}].map(c => {
        if (!S.on('bad', c.d)) return null;
        const b = bounce(c.d);
        const red = S.on('bad', c.d + 12);
        return <div key={c.n} style={{position: 'absolute', left: nx(c.n) - 100, top: lerp(400, ny - 110, b), opacity: S.lin('bad', 8, c.d)}}><CastCard t={c.t} c={red ? W.invalid : C.text} s={30} /></div>;
      })}
      <ChipAt at="bad" d={14} x={nx(10) - 130} y={ny + 150} name="refused at typing" status="invalid" size={26} />
      <ChipAt at="bad" d={38} x={nx(-1) - 120} y={ny + 150} name="refused at typing" status="invalid" size={26} />
      <Note at="bad" d={50} y={900}>the literal is checked while the code is type-checked, before any proof</Note>
    </>
  );
};

// ---------------------------------------------------------------- S0402 What a range type brings
export const S0402: React.FC = () => {
  const S = useS();
  const open = S.ease('box', 18);
  const bag = S.ease('later', 18);
  const lit = S.ease('lit', 16, 18);
  return (
    <>
      <H color={C.teal}>What a range type brings</H>
      <MiniComb />
      <Svg>
        <g opacity={S.lin('box', 10)}>
          <rect x={100} y={300} width={430} height={170} rx={8} fill="#b08a5a" stroke="#7a5a32" strokeWidth={4} />
          <polygon points={`100,300 530,300 ${560 + 40 * open},${300 - 70 * open} ${130 - 40 * open},${300 - 70 * open}`} fill="#c9a26e" stroke="#7a5a32" strokeWidth={4} />
          <rect x={120} y={360} width={390} height={56} rx={6} fill="#f3ead6" />
          <text x={315} y={398} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={26} fill="#2a2118">type r = &lt;range a b&gt;</text>
        </g>
        <g opacity={bag}>
          <path d={`M100,${640} h 430 v 150 q 0,20 -20,20 h -390 q -20,0 -20,-20 z`} fill="#d8dde8" stroke="#8a93ad" strokeWidth={4} />
          <path d={`M100,640 l ${60 * bag},-40 M530,640 l ${-60 * bag},-40`} stroke="#8a93ad" strokeWidth={4} />
          <text x={315} y={735} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={28} fill="#1d2438">eliminate_literal</text>
        </g>
        {S.on('keep') ? (
          <g opacity={S.lin('keep', 10)} transform={`rotate(${-6 + 4 * Math.exp(-(S.f - S.at('keep')) / 12) * Math.sin((S.f - S.at('keep')) / 3)} 440 470)`}>
            <line x1={440} y1={470} x2={440} y2={510} stroke={C.slate} strokeWidth={3} />
            <rect x={300} y={510} width={290} height={52} rx={10} fill={C.gold} />
            <text x={445} y={545} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={24} fill={C.bg}>meta keep:literal</text>
          </g>
        ) : null}
      </Svg>
      <In at="int" x={620} y={250} from="left"><Code code={`function r'int r : int\nconstant r'maxInt : int\nconstant r'minInt : int`} size={26} tag="generated" /></In>
      <Lb at="int" d={14} x={1180} y={300} w={640} s={26} c={C.dim} it wt={500}>r'int: the integer value; the constants: the high and low bounds</Lb>
      <In at="eq" x={620} y={440} from="left"><Code code={`predicate r'eq (x y : r) = (r'int x = r'int y)\naxiom r'inj: forall x y : r. r'eq x y -> x = y`} size={26} /></In>
      <Lb at="eq" d={14} x={1440} y={580} s={26} c={C.dim} it wt={500}>r'int is one-to-one</Lb>
      <Lb at="keep" d={10} x={180} y={520} s={24} c={C.dim} it wt={500}>opt out:</Lb>
      <Illus x={1600} y={244} at="box" d={6} />
      <In at="later" d={8} x={620} y={630} from="left"><Code code={`axiom r'axiom : forall i:r. r'minInt <= r'int i <= r'maxInt`} size={24} /></In>
      <In at="lit" x={620} y={730} from="fade"><div style={{opacity: 1 - lit}}><CastCard t="(42:r)" s={28} /></div></In>
      <In at="lit" d={18} x={620} y={730} from="fade"><Code code={`constant rliteral7 : r\naxiom rliteral7_axiom : r'int rliteral7 = 42`} size={24} /></In>
      {['bv.BV8', 'bv.BV16', 'bv.BV32', 'bv.BV64'].map((t, i) => (
        <In key={t} at="bv" d={i * 5} x={620 + i * 230} y={880} from="pop">
          <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 28, color: C.bg, background: C.teal, borderRadius: 999, padding: '6px 20px', transform: `rotate(${[-4, 3, -2, 4][i]}deg)`}}>{t}</div>
        </In>
      ))}
      <Lb at="bv" d={4} x={100} y={890} s={26} c={C.dim} wt={600}>built this way:</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S0403 Float types
const ST = {x: 250, y: 520, c: 44, h: 64};
export const S0403: React.FC = () => {
  const S = useS();
  const fill = S.ease('strip', 40) * 32;
  const hid = S.ease('hidden', 16);
  const app = S.on('cast') ? S.ease('cast', 30) : 0;
  const nudge = S.on('round') ? interpolate(S.f - S.at('round'), [0, 10, 20], [0, 1, 0], CL) : 0;
  const strike = S.ease('round', 10, 22);
  const sigX = ST.x + 9 * ST.c;
  const cellC = (i: number) => i === 0 ? C.slate : i <= 8 ? C.teal : C.violet;
  const lx = lerp(1700, 1340, app), ly = 800;
  return (
    <>
      <H color={C.teal}>Float types</H>
      <MiniComb />
      <In at="decl" x={100} y={250}><Code code={`use real.Real\ntype f = <float 8 24>`} size={30} /></In>
      <Illus x={100} y={204} at="decl" d={6} />
      <Lb at="decl" d={10} x={560} y={268} w={1260} s={28} c={C.dim} wt={500}>IEEE floating-point format: exponent bits, then significand bits</Lb>
      <Svg>
        {Array.from({length: 32}, (_, i) => {
          const o = clamp01(fill - i);
          return <rect key={i} x={ST.x + i * ST.c + 2} y={ST.y} width={ST.c - 4} height={ST.h} rx={6} fill={rgba(cellC(i), 0.25 + 0.45 * o)} stroke={cellC(i)} strokeWidth={2.5} opacity={o > 0 ? 1 : 0.2} />;
        })}
        {hid > 0 ? (
          <g opacity={hid}>
            <rect x={sigX - ST.c + 2} y={ST.y - 100 + (1 - hid) * 30} width={ST.c - 4} height={ST.h} rx={6} fill="none" stroke={C.violet} strokeWidth={3} strokeDasharray="8 6" />
            <path d={`M${sigX - ST.c / 2},${ST.y - 34} L ${sigX + 4},${ST.y - 4}`} stroke={C.violet} strokeWidth={3} strokeDasharray="6 5" />
          </g>
        ) : null}
      </Svg>
      <Lb at="hidden" d={8} x={sigX + 30} y={ST.y - 96} s={26} c={C.violet} wt={700}>hidden bit: counted in sb = 24, never stored</Lb>
      <Lb at="strip" d={6} x={ST.x - 30} y={ST.y + 82} s={26} c={C.slate} wt={700}>sign</Lb>
      <Lb at="strip" d={16} x={ST.x + ST.c + 60} y={ST.y + 82} s={26} c={C.teal} wt={700}>exponent: eb = 8</Lb>
      <Lb at="strip" d={30} x={sigX + 360} y={ST.y + 82} s={26} c={C.violet} wt={700}>significand: 23 stored</Lb>
      <In at="sum" x={ST.x} y={680} from="up"><div style={{fontFamily: MONO, fontWeight: 700, fontSize: 48, color: C.text}}>{F32.stored.join(' + ')} = {F32.total} <span style={{fontFamily: FONT, fontSize: 30, color: C.dim, fontWeight: 600}}>stored bits: the usual 32-bit float</span></div></In>
      {S.on('cast') ? <div style={{position: 'absolute', left: lx, top: ly, opacity: S.lin('cast', 8)}}><CastCard t="(0.1:f)" c={S.on('round', 22) ? W.invalid : C.text} s={32} /></div> : null}
      {S.on('round') ? (
        <svg width={260} height={140} style={{position: 'absolute', left: lx - 250, top: ly - 70, overflow: 'visible'}}>
          <path d={`M 20,${110 - nudge * 10} Q 120,${10 - nudge * 10} 220,70`} fill="none" stroke={C.gold} strokeWidth={6} opacity={S.lin('round', 8)} />
          <polygon points="220,70 196,56 206,84" fill={C.gold} opacity={S.lin('round', 8)} />
          <line x1={40} y1={30} x2={210} y2={120} stroke={W.invalid} strokeWidth={8} strokeLinecap="round" strokeDasharray="300 300" strokeDashoffset={300 * (1 - strike)} />
        </svg>
      ) : null}
      <Lb at="round" d={4} x={lx - 260} y={ly + 80} s={24} c={C.gold} it wt={600}>round to nearest?</Lb>
      <ChipAt at="round" d={24} x={lx} y={ly + 80} name="cast refused" status="invalid" size={26} />
    </>
  );
};

// ---------------------------------------------------------------- S0404 Pause: which casts are accepted?
const CASTS = ['(0.5:f)', '(0.1:f)', '(3.0:f)'];
const CX = [300, 820, 1340];
export const S0404: React.FC = () => (
  <>
    <H color={C.amber}>Your turn: which casts are accepted?</H>
    <MiniComb />
    <In at="q" x={100} y={250}><Code code={`type f = <float 8 24>`} size={30} /></In>
    {CASTS.map((t, i) => (
      <React.Fragment key={t}>
        <In at="q" d={10 + i * 5} x={CX[i]} y={520} from="up"><CastCard t={t} s={44} /></In>
        <In at="q" d={14 + i * 5} x={CX[i] + 90} y={650} from="fade"><div style={{width: 70, height: 70, borderRadius: 35, border: `3px dashed ${C.line}`}} /></In>
      </React.Fragment>
    ))}
    <Ring x={1660} y={300} />
  </>
);

// ---------------------------------------------------------------- S0405 Answer: point one falls between
const LQ = {x: 100, y: 500, w: 1720, h: 260};
const vx = (v: number) => 200 + v * 500;
export const S0405: React.FC = () => {
  const S = useS();
  const t = S.f / 30;
  const drop = (k: string, d = 0) => S.on(k, d) ? S.ease(k, 16, d) : 0;
  const sink = S.on('tenth', 18) ? S.ease('tenth', 30, 18) : 0;
  const islands = Array.from({length: 13}, (_, i) => i / 4);
  const zoom = S.ease('between', 18);
  return (
    <>
      <H color={C.teal}>Answer: point one falls between</H>
      <MiniComb />
      <Fx x={LQ.x} y={LQ.y} w={LQ.w} h={LQ.h} effects={[liquidContours({firstColor: '#24477e', secondColor: '#0f1a33', spacing: 46, scale: 280, complexity: 0.25, smoothness: 1, seed: 7, offsetX: t * 26, offsetY: t * 6, phase: 3.23 + t * 0.4})]}>
        <div style={{position: 'absolute', inset: 0, background: '#ffffff', borderRadius: 40}} />
      </Fx>
      <Svg>
        {islands.map(v => <ellipse key={v} cx={vx(v)} cy={LQ.y + 110} rx={30} ry={15} fill="#c7d3e8" stroke="#ffffff" strokeWidth={3} />)}
        {[0, 1, 2, 3].map(v => <text key={v} x={vx(v)} y={LQ.y + LQ.h + 40} textAnchor="middle" fontFamily={MONO} fontSize={28} fill={C.dim}>{v}</text>)}
        {sink > 0 ? <ellipse cx={vx(0.1)} cy={LQ.y + 112} rx={20 + 50 * sink} ry={8 + 18 * sink} fill="none" stroke={W.invalid} strokeWidth={3} opacity={1 - 0.6 * sink} /> : null}
      </Svg>
      <Lb at={0} x={LQ.x} y={LQ.y + LQ.h + 70} s={24} c={C.dim} it wt={500}>the real numbers flow; the islands are representable floats</Lb>
      <Illus x={1560} y={LQ.y + LQ.h + 70} at={0} t="not to scale" />
      {/* the three cards */}
      {S.on('half') ? <div style={{position: 'absolute', left: vx(0.5) - 70, top: lerp(260, LQ.y + 40, drop('half'))}}><CastCard t="0.5" c={S.on('half', 16) ? W.proved : C.text} /></div> : null}
      <ChipAt at="half" d={16} x={vx(0.5) - 90} y={LQ.y - 70} name="1/2 = 2⁻¹" status="proved" size={26} />
      {S.on('three') ? <div style={{position: 'absolute', left: vx(3) - 70, top: lerp(260, LQ.y + 40, drop('three'))}}><CastCard t="3.0" c={S.on('three', 16) ? W.proved : C.text} /></div> : null}
      <ChipAt at="three" d={16} x={vx(3) - 280} y={LQ.y - 70} name="3/2 × 2¹" status="proved" size={26} />
      {S.on('tenth') ? <div style={{position: 'absolute', left: vx(0.1) - 40, top: lerp(260, LQ.y + 40, drop('tenth')) + sink * 70, opacity: 1 - 0.3 * sink}}><CastCard t="0.1" c={S.on('tenth', 18) ? W.invalid : C.text} /></div> : null}
      <ChipAt at="tenth" d={30} x={100} y={LQ.y - 150} name={`${TENTH_BINARY} repeats`} status="invalid" size={26} />
      {/* the close-up of the neighbourhood of 0.1 */}
      <In at="between" x={1060} y={250} from="pop">
        <div style={{width: 760, height: 160, boxSizing: 'border-box', borderRadius: 18, border: `3px solid ${C.slate}`, background: '#0f1730', position: 'relative', color: C.text, opacity: zoom}}>
          <div style={{position: 'absolute', left: 18, top: 8, fontFamily: FONT, fontSize: 24, color: C.dim}}>close-up near 0.1, in this format</div>
          <div style={{position: 'absolute', left: 60, top: 64, width: 60, height: 26, borderRadius: 13, background: '#c7d3e8'}} />
          <div style={{position: 'absolute', left: 640, top: 64, width: 60, height: 26, borderRadius: 13, background: '#c7d3e8'}} />
          <div style={{position: 'absolute', left: 340, top: 58, width: 80, height: 38, borderRadius: 19, border: `3px solid ${W.invalid}`}} />
          <div style={{position: 'absolute', left: 345, top: 102, fontFamily: MONO, fontSize: 26, color: W.invalid}}>0.1</div>
          <div style={{position: 'absolute', left: 14, top: 102, fontFamily: MONO, fontSize: 24, color: C.text}}>{FLOAT_TENTH_BELOW}</div>
          <div style={{position: 'absolute', left: 500, top: 102, fontFamily: MONO, fontSize: 24, color: C.text}}>{FLOAT_TENTH_ABOVE}</div>
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0406 Infinities, NaN, and what a float type brings
const BAR = {x0: 400, x1: 1440, y: 300};
export const S0406: React.FC = () => {
  const S = useS();
  const nanDrop = S.on('nan') ? S.sp('nan') : 0;
  return (
    <>
      <H color={C.teal}>Infinities, NaN, and what a float type brings</H>
      <MiniComb />
      <Svg>
        <g opacity={S.lin('bar', 12)}>
          <rect x={BAR.x0} y={BAR.y} width={BAR.x1 - BAR.x0} height={40} rx={8} fill={rgba(C.teal, 0.35)} stroke={C.teal} strokeWidth={3} />
          <rect x={BAR.x0 - 110} y={BAR.y - 6} width={96} height={52} rx={26} fill={rgba(C.amber, 0.25)} stroke={C.amber} strokeWidth={3} />
          <rect x={BAR.x1 + 14} y={BAR.y - 6} width={96} height={52} rx={26} fill={rgba(C.amber, 0.25)} stroke={C.amber} strokeWidth={3} />
          <text x={BAR.x0 - 62} y={BAR.y + 31} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={30} fill={C.amber}>−∞</text>
          <text x={BAR.x1 + 62} y={BAR.y + 31} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={30} fill={C.amber}>+∞</text>
          <text x={BAR.x0} y={BAR.y + 76} fontFamily={MONO} fontSize={26} fill={C.dim}>−max</text>
          <text x={BAR.x1} y={BAR.y + 76} textAnchor="end" fontFamily={MONO} fontSize={26} fill={C.dim}>+max</text>
          <text x={(BAR.x0 + BAR.x1) / 2} y={BAR.y + 76} textAnchor="middle" fontFamily={FONT} fontSize={24} fill={C.dim}>finite floats · max ≈ {F32.max} for 8 and 24</text>
        </g>
        {S.on('fin') ? (
          <g opacity={S.lin('fin', 10)}>
            <path d={`M${BAR.x0},${BAR.y - 14} v -16 H ${BAR.x1} v 16`} fill="none" stroke={W.proved} strokeWidth={4} />
          </g>
        ) : null}
        {S.on('real') ? (
          <g opacity={S.lin('real', 10)}>
            <line x1={BAR.x0} y1={BAR.y + 130} x2={BAR.x1} y2={BAR.y + 130} stroke={C.gold} strokeWidth={4} />
            {[0.14, 0.22, 0.78, 0.86].map(f => <line key={f} x1={lerp(BAR.x0, BAR.x1, f)} y1={BAR.y + 44} x2={lerp(BAR.x0, BAR.x1, f)} y2={BAR.y + 122} stroke={C.gold} strokeWidth={3} />)}
            <line x1={BAR.x1 + 62} y1={BAR.y + 50} x2={1620} y2={BAR.y + 140} stroke={C.slate} strokeWidth={3} strokeDasharray="8 6" />
            <line x1={1720} y1={BAR.y + 70} x2={1650} y2={BAR.y + 128} stroke={C.slate} strokeWidth={3} strokeDasharray="8 6" />
            <text x={1636} y={BAR.y + 172} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={36} fill={C.slate}>?</text>
          </g>
        ) : null}
      </Svg>
      <Lb at="fin" d={6} x={760} y={BAR.y - 74} s={26} c={W.proved} mono wt={700}>f'isFinite</Lb>
      <Lb at="real" d={8} x={BAR.x0} y={BAR.y + 140} s={24} c={C.gold} mono wt={700}>f'real: the value as a real</Lb>
      {S.on('nan') ? (
        <div style={{position: 'absolute', left: 1640, top: lerp(160, 290, nanDrop), width: 180, height: 62, borderRadius: 12, background: rgba(W.invalid, 0.2), border: `3px solid ${W.invalid}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 26, color: C.text}}>0/0 → NaN</div>
      ) : null}
      <In at="fin" d={4} x={100} y={520} from="left"><Code code={`predicate f'isFinite f\nfunction  f'real f : real\nconstant  f'eb : int\nconstant  f'sb : int`} size={26} hl={S.on('consts') ? [3, 4] : S.on('real') ? [2] : [1]} hlColor={C.teal} /></In>
      <In at="later" x={100} y={740} from="left"><Code code={`axiom f'axiom :\n  forall x:f. f'isFinite x -> -. max_real <=. f'real x <=. max_real`} size={24} /></In>
      <In at="lit" x={100} y={872} from="left"><Code code={`constant fliteral42 : f\naxiom fliteral42_axiom : f'real fliteral42 = 0.5 /\\ f'isFinite fliteral42`} size={24} /></In>
      <Lb at="later" d={10} x={1130} y={770} s={24} c={C.dim} it wt={500}>max_real: the largest finite float</Lb>
      {['ieee_float.Float32', 'ieee_float.Float64'].map((t, i) => (
        <In key={t} at="std" d={i * 6} x={1300 + i * 20} y={560 + i * 80} from="pop">
          <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 28, color: C.bg, background: C.teal, borderRadius: 999, padding: '6px 20px', transform: `rotate(${i ? 3 : -3}deg)`}}>{t}</div>
        </In>
      ))}
    </>
  );
};
