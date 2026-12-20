// Positive numbers: a type that starts at one; exact, but awkward.
import React from 'react';
import {C, FONT, MONO, useS, Svg, rgba, interpolate, CL, H} from '../kit';
import {LeanCard, Nope, leanGeom} from '../lean';
import {Illus, Lab} from '../motifs';
import {Course} from '../course';
import {Sketch, Rings, ringsSize, HiBox, Trimmed, nopeGeom, lerp, cl01, smooth, mix, LIL, TEAL, GOLD, ROSE, GREEN, SLATE} from '../world';
import {POS_DECL, SEVEN_BAD, SEVEN_OPS, MSG_OFNAT7, MSG_HADD, MSG_HMUL, SK_ASSERT, SK_POSITION} from '../code';
import {COURSE14} from './a';

// ------------------------------------------------------------------ S0101 A type that starts at one
const SMALL = COURSE14.map(c => ({x: Math.round(c.x * 0.46 + 4), y: Math.round(c.y * 0.46 - 6)}));
const TAGS = [{x: 150, y: 90, r: -6}, {x: 420, y: 70, r: 5}, {x: 250, y: 150, r: 3}, {x: 500, y: 170, r: -4}, {x: 120, y: 210, r: 4}, {x: 380, y: 230, r: -3}];
export const S0101: React.FC = () => {
  const S = useS();
  const ex = S.ease('make', 16);           // the three examples dim once the type arrives
  const exO = 1 - 0.45 * ex;
  const lineLit = S.ease('line', 12);
  const lenLit = S.ease('len', 12);
  const crs = S.ease('course', 12);
  const fnIn = S.ease('check', 12) * (1 - S.ease('make', 12, 16));
  const sweep = S.on('make') ? S.lin('make', 22) : 0;
  const DX = 120, DY = 620, DS = 32;
  const g = leanGeom(DX, DY, DS);
  const RY = 800;
  const xs = [1010, 1180, 1352, 1556];
  const v1 = S.sp('either', 0, {damping: 14});
  const n2 = S.on('succ') ? smooth(S.lin('succ', 14)) : 0;
  const n3 = S.on('succ', 6) ? 2 * smooth(S.lin('succ', 20, 6)) : 0;
  const slot = S.ease('notzero', 14);
  return (<>
    <H at="some" color={TEAL}>A type that starts at one</H>
    {/* three things that count from one */}
    <div style={{position: 'absolute', inset: 0, opacity: exO}}>
      <div style={{opacity: S.ease('line', 12)}}>
        <Sketch x={120} y={270} w={560} s={28} title="a compiler message" lines={[<span key="l">Main.java:<span style={{color: mix(SLATE, GOLD, lineLit), background: rgba(GOLD, 0.18 * lineLit), borderRadius: 6}}>1:1</span>: error</span>]} />
        <Lab x={120} y={430} s={24} c={C.dim}>line 1, column 1</Lab>
      </div>
      {S.on('len') ? <div style={{opacity: S.ease('len', 12)}}>
        <Svg>
          {[0, 1, 2, 3, 4].map(i => <g key={i}>
            <rect x={780 + i * 92} y={290} width={80} height={80} rx={12} fill={mix(C.panel2, GOLD, 0.08)} stroke={rgba(GOLD, 0.7)} strokeWidth={2.5} />
            <circle cx={820 + i * 92} cy={330} r={9} fill={GOLD} opacity={0.85} />
          </g>)}
          <path d={`M780,390 Q780,410 800,410 L${780 + 2 * 92 + 30},410 Q${780 + 2 * 92 + 40},410 ${780 + 2 * 92 + 40},424 Q${780 + 2 * 92 + 40},410 ${780 + 2 * 92 + 50},410 L${780 + 4 * 92 + 60},410 Q${780 + 4 * 92 + 80},410 ${780 + 4 * 92 + 80},390`} fill="none" stroke={rgba(C.dim, 0.8)} strokeWidth={2.5} />
        </Svg>
        <Lab x={780} y={436} w={448} center s={24} c={C.dim}>length <span style={{color: GOLD, fontFamily: MONO, fontSize: 30, background: rgba(GOLD, 0.16 * lenLit), borderRadius: 6, padding: '0 6px'}}>5</span>, never 0</Lab>
      </div> : null}
      {crs > 0 ? <div style={{opacity: crs}}>
        <Svg><Course x={1400} y={262} w={400} h={240} ctrls={SMALL} r={16} numS={24} lit={[1, 2, 3, 4]} litP={S.ease('course', 14, 10)} seed="cfo" /></Svg>
        <Lab x={1400} y={524} w={400} center s={24} c={C.dim}>controls from 1</Lab>
      </div> : null}
    </div>
    {/* a function full of checks, swept clean */}
    {fnIn > 0 ? <div style={{position: 'absolute', left: 120, top: 590, width: 720, height: 330, opacity: fnIn}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 16, border: `2px dashed ${rgba(SLATE, 0.55)}`, background: rgba(SLATE, 0.06)}} />
      <div style={{position: 'absolute', left: 24, top: 16, fontFamily: MONO, fontSize: 26, color: SLATE}}>area(n), scale(n), ...</div>
      {TAGS.map((t, i) => {
        const a = S.sp('check', 4 + i * 5, {damping: 13});
        if (a <= 0.01) return null;
        const out = cl01(sweep * 1.6 - i * 0.08);
        const x = lerp(t.x + 420, t.x, Math.min(1, a)) - out * 900, y = t.y + 40 - out * 60;
        return <div key={i} style={{position: 'absolute', left: x, top: y, transform: `rotate(${t.r - out * 30}deg)`, opacity: 1 - out, fontFamily: MONO, fontSize: 24, color: SLATE, background: rgba(SLATE, 0.14), border: `2px solid ${rgba(SLATE, 0.6)}`, borderRadius: 8, padding: '4px 12px', whiteSpace: 'nowrap'}}>{SK_ASSERT}</div>;
      })}
      <Illus x={560} y={16} t="sketch" />
      {sweep > 0 && sweep < 1 ? <Svg style={{left: -120, top: -590}}><path d={`M${120 + 760 - sweep * 900},600 q-40,160 0,320`} fill="none" stroke={rgba(C.text, 0.4 * (1 - sweep))} strokeWidth={10} strokeLinecap="round" /></Svg> : null}
    </div> : null}
    {/* Nat starts at zero; Pos starts at one */}
    {S.on('like') ? <Lab x={1010} y={630} s={30} c={C.dim} o={S.ease('like', 12)}>{S.on('start') ? <>like <span style={{color: TEAL}}>Nat</span>, but starting at <span style={{color: GOLD}}>one</span></> : <><span style={{color: TEAL}}>Nat</span> starts at <span style={{color: GOLD}}>zero</span></>}</Lab> : null}
    <LeanCard x={DX} y={DY} w={640} s={DS} at="start" lines={POS_DECL.split('\n').map((t, i) => ({t, at: S.at('start', i * 8)}))} hl={[{at: 'either', a: 2, b: 2, c: LIL, until: 'succ'}, {at: 'succ', a: 3, b: 3, c: LIL}]} />
    {/* the row of values: no zero, then one, then successors */}
    {slot > 0 ? <>
      <div style={{position: 'absolute', left: xs[0], top: RY - 23, width: 130, height: 46, borderRadius: 23, border: `3px dashed ${rgba(C.dim, 0.8 * slot)}`, boxSizing: 'border-box'}} />
      <Lab x={xs[0]} w={130} center y={RY + 70} s={30} c={C.dim} mono o={slot}>0</Lab>
      <Lab x={xs[0]} w={130} center y={RY + 108} s={22} c={C.dim} o={slot}>no Pos here</Lab>
    </> : null}
    {v1 > 0.01 ? <div style={{opacity: Math.min(1, v1 * 1.5), transform: `scale(${0.8 + 0.2 * Math.min(1, v1)})`, transformOrigin: `${xs[1] + 65}px ${RY}px`, position: 'absolute', inset: 0}}>
      <Rings x={xs[1]} y={RY} n={0} />
      <Lab x={xs[1]} w={ringsSize(0).w} center y={RY + 70} s={30} c={GOLD} mono>1</Lab>
    </div> : null}
    {n2 > 0 ? <><Rings x={xs[2]} y={RY} n={n2} /><Lab x={xs[2]} w={ringsSize(1).w} center y={RY + 70} s={30} c={GOLD} mono o={n2}>2</Lab></> : null}
    {n3 > 0 ? <><Rings x={xs[3]} y={RY} n={n3} /><Lab x={xs[3]} w={ringsSize(2).w} center y={RY + 70} s={30} c={GOLD} mono o={cl01(n3)}>3</Lab></> : null}
  </>);
};

// ------------------------------------------------------------------ S0102 Exact, but awkward
const OPS = SEVEN_OPS.split('\n');
const succCols = (() => { const out: number[] = []; let i = -1; while ((i = OPS[1].indexOf('Pos.succ', i + 1)) >= 0) out.push(i); return out; })();
export const S0102: React.FC = () => {
  const S = useS();
  const A = {x: 120, y: 250, s: 30}, M1 = {x: 1000, y: 236, s: 26, w: 760};
  const B = {x: 120, y: 450, s: 26};
  const gb = leanGeom(B.x, B.y, B.s);
  const ga = leanGeom(A.x, A.y, A.s);
  const M2 = {x: 120, y: 728, s: 26, w: 720}, M3 = {x: 870, y: 728, s: 26, w: 720};
  const n1 = nopeGeom(M1.x, M1.y, M1.s), n2 = nopeGeom(M2.x, M2.y, M2.s), n3 = nopeGeom(M3.x, M3.y, M3.s);
  const each = S.ease('each', 12);
  const names = [{t: 'OfNat', g: n1, d: 0}, {t: 'HAdd', g: n2, d: 8}, {t: 'HMul', g: n3, d: 16}];
  const COLX = 1650, COLY = 470;
  const fan = ['Nat', 'Int', 'Float', 'Pos'];
  return (<>
    <H at="exact" color={ROSE}>Exact, but awkward</H>
    <LeanCard x={A.x} y={A.y} w={820} s={A.s} at="seven" lines={[SEVEN_BAD]} marks={[{at: S.at('seven', 14), line: 1, a: 19, b: 20, wave: true}]} />
    {S.on('seven', 14) ? <div style={{position: 'absolute', left: ga.col(19) - 2, top: ga.line(1), width: ga.cw + 4, height: ga.lh, background: rgba(ROSE, 0.22 * S.ease('seven', 8, 14)), borderRadius: 4}} /> : null}
    <Nope x={M1.x} y={M1.y} w={M1.w} s={M1.s} at="msg" msg={MSG_OFNAT7} />
    <Trimmed x={M1.x + M1.w - 196} y={M1.y - 40} o={S.ease('msg', 12)} />
    {/* numerals stand for many types, but not this one */}
    {S.on('many') ? <div style={{position: 'absolute', left: 120, top: 350, display: 'flex', gap: 16, alignItems: 'center'}}>
      <span style={{fontFamily: MONO, fontSize: 28, color: GOLD, marginRight: 6, opacity: S.ease('many', 10)}}>7 :</span>
      {fan.map((t, i) => { const p = S.sp('many', 6 + i * 8); const bad = t === 'Pos'; return (
        <span key={t} style={{opacity: Math.min(1, p * 1.5), transform: `translateY(${(1 - Math.min(1, p)) * 16}px)`, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: bad ? ROSE : TEAL, border: `2px ${bad ? 'dashed' : 'solid'} ${rgba(bad ? ROSE : TEAL, 0.8)}`, background: rgba(bad ? ROSE : TEAL, 0.1), borderRadius: 10, padding: '4px 14px', display: 'inline-block'}}>{t} {bad ? '✗' : '✓'}</span>); })}
    </div> : null}
    {/* the long way round, and the operators */}
    <LeanCard x={B.x} y={B.y} w={1230} s={B.s} at="six" lines={[{t: OPS[0]}, {t: OPS[1]}, {t: OPS[2]}, {t: OPS[3], at: 'plus'}, {t: OPS[4], at: 'mul'}, {t: OPS[5], at: 'mul'}]} marks={[{at: S.at('plus', 18), line: 4, a: 22, b: 35, wave: true}, {at: S.at('mul', 18), line: 6, a: 23, b: 36, wave: true}]} />
    <Svg>
      {succCols.map((c, i) => {
        const p = S.sp('six', 14 + i * 5);
        if (p <= 0.01) return null;
        const x = gb.col(c) + 4 * gb.cw, y = gb.line(3) + 14;
        return <g key={i} transform={`translate(${x},${y}) scale(${Math.min(1.2, p)})`}><path d="M-16,-2 L-10,4 L-1,-8" fill="none" stroke={GOLD} strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" /><text x={4} y={4} fontFamily={MONO} fontWeight={700} fontSize={22} fill={GOLD}>{i + 1}</text></g>;
      })}
      {S.on('six', 50) ? <text x={gb.col(succCols[5]) + 4 * gb.cw + 40} y={gb.line(3) + 20} fontFamily={FONT} fontWeight={800} fontSize={26} fill={GOLD} opacity={S.ease('six', 10, 50)}>six</text> : null}
    </Svg>
    <Nope x={M2.x} y={M2.y} w={M2.w} s={M2.s} at={S.at('plus', 20)} msg={MSG_HADD} />
    <Nope x={M3.x} y={M3.y} w={M3.w} s={M3.s} at={S.at('mul', 20)} msg={MSG_HMUL} />
    <Trimmed x={M3.x + M3.w - 196} y={M3.y + n3.height(2) + 10} o={S.ease('mul', 12, 20)} />
    {/* every message starts the same way */}
    {each > 0 ? [n1, n2, n3].map((g, i) => <HiBox key={i} x={g.col(0) - 6} y={g.top(0) + 2} w={g.cw * 43 + 12} h={g.lh - 4} p={each} c={GOLD} r={6} />) : null}
    {S.on('means') ? <Lab x={120} y={930} s={30} c={C.text} o={S.ease('means', 12)}><span style={{color: GOLD}}>failed to synthesize</span>: an overloaded operation not implemented for this type</Lab> : null}
    {/* the class names lift out: the work still to do */}
    {S.on('names') ? <Lab x={COLX - 20} y={COLY - 74} w={200} s={22} c={C.dim} o={S.ease('names', 10)}>classes that need an instance</Lab> : null}
    {names.map((nm, i) => {
      const p = S.ease('names', 22, nm.d);
      if (p <= 0) return null;
      const x0 = nm.g.col(2), y0 = nm.g.top(1);
      const x = lerp(x0, COLX, p), y = lerp(y0, COLY + i * 76, p) - Math.sin(p * Math.PI) * 40;
      return <div key={i} style={{position: 'absolute', left: x, top: y, fontFamily: MONO, fontSize: lerp(26, 34, p), lineHeight: `${nm.g.lh}px`, fontWeight: 700, color: LIL, background: rgba(LIL, 0.14 * p), border: `2px solid ${rgba(LIL, 0.8 * p)}`, borderRadius: 10, padding: `0 ${10 * p}px`}}>{nm.t}</div>;
    })}
  </>);
};
