// Chapter 2: Basic types (S0201–S0204).
import React from 'react';
import {C, FONT, MONO, In, H, rgba, useS, interpolate, CL} from '../kit';
import {Session, ex, Exchange, exReplyAt, TypeChip, Mono, Cap, wordAt, clamp01, lerp, ERRC, TYC, VALC, tyColor, val0, reply, Ex} from '../motifs';

/** A column of prompt exchanges, each on its own cue, spaced by its height. */
const Column: React.FC<{x: number; y: number; items: {e: Ex; at: string | number; d?: number}[]; s?: number; gap?: number; o?: number}> = ({x, y, items, s = 30, gap = 14, o = 1}) => {
  let cy = y;
  return (
    <>
      {items.map((it, i) => {
        const lines = it.e.phrase.split('\n').length + it.e.lines.reduce((a, l) => a + (l.k === 'tyerr' && l.want ? 3 : 1), 0);
        const top = cy; cy += lines * s * 1.42 + gap;
        return <Exchange key={i} x={x} y={top} e={it.e} at={it.at} d={it.d} s={s} o={o} />;
      })}
    </>
  );
};
const num = (v: string) => +v.replace('~', '-');

// ---------------------------------------------------------------- S0201 Types are collections of values
const E_beam = val0(ex(new Session(), '3+2;'));
const INTS = ['~1', '0', '1', '2', '3', '5'];
export const S0201: React.FC = () => {
  const S = useS();
  const pairs = S.ease('pairs', 34);
  const regionsIn = (k: number) => S.sp('regions', k * 8);
  const R = [
    {x: 420, y: 430, rx: 270, ry: 150, t: 'int', vals: INTS},
    {x: 1000, y: 430, rx: 240, ry: 140, t: 'string', vals: ['"a"', '"Walrus"', '""']},
    {x: 1530, y: 430, rx: 190, ry: 120, t: 'bool', vals: ['true', 'false']},
  ];
  // sample values sit in a loose ring inside their region
  const spot = (r: typeof R[0], i: number) => {
    const n = r.vals.length, a = -Math.PI / 2 + (i / n) * Math.PI * 2 + 0.4;
    return {x: r.x + Math.cos(a) * r.rx * 0.55, y: r.y + Math.sin(a) * r.ry * 0.5 + 10};
  };
  // the pair grid: int values along x, bool along y
  const GX0 = 760, GY = 930, GXS = 150, BX = 660, BY = [700, 820];
  const gridInts = ['~1', '0', '1', '2'];
  const beam = S.ease('beam', 18);
  const five = spot(R[0], INTS.indexOf('5'));
  return (
    <>
      <H>A type is a collection of values</H>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        {R.map((r, k) => {
          const p = regionsIn(k);
          if (p <= 0) return null;
          const col = tyColor(r.t);
          return <ellipse key={k} cx={r.x} cy={r.y} rx={r.rx * (0.7 + 0.3 * p)} ry={r.ry * (0.7 + 0.3 * p)} fill={rgba(col, 0.08)} stroke={col} strokeWidth={4} opacity={Math.min(1, p) * (k === 1 ? 1 - 0.55 * pairs : 1)} />;
        })}
        {/* the beam from an expression to its value */}
        {beam > 0 ? <line x1={170} y1={682} x2={lerp(170, five.x, beam)} y2={lerp(682, five.y + 18, beam)} stroke={VALC} strokeWidth={4} strokeDasharray="2 0" opacity={0.9} /> : null}
      </svg>
      {R.map((r, k) => (
        <React.Fragment key={k}>
          <In at="regions" d={k * 8 + 4} x={r.x - 60} y={r.y - r.ry - 26} w={120} from="fade"><div style={{textAlign: 'center'}}><TypeChip t={r.t} s={34} c={tyColor(r.t)} /></div></In>
          {r.vals.map((v, i) => {
            const p0 = spot(r, i);
            return <In key={i} at="regions" d={k * 8 + 8 + i * 2} x={p0.x - 70} y={p0.y - 20} w={140} from="pop"><div style={{textAlign: 'center', fontFamily: MONO, fontSize: 32, fontWeight: 700, color: VALC, opacity: k === 1 ? 1 - 0.55 * pairs : 1}}>{v}</div></In>;
          })}
          {k === 0 ? <In at="regions" d={20} x={r.x + r.rx * 0.72} y={r.y + 40} from="fade"><Mono x={0} y={0} s={32} c={C.dim}>…</Mono></In> : null}
        </React.Fragment>
      ))}
      {/* pairs: copies of the int and bool values swing out to two axes; their product fills the rectangle */}
      {pairs > 0 ? (
        <>
          {gridInts.map((v, i) => {
            const from = spot(R[0], INTS.indexOf(v)), to = {x: GX0 + i * GXS, y: GY + 40};
            return <Mono key={'i' + i} x={lerp(from.x, to.x, pairs) - 40} y={lerp(from.y, to.y, pairs) - 20} w={80} s={30} c={VALC} center o={clamp01(pairs * 2)}>{v}</Mono>;
          })}
          {['true', 'false'].map((v, j) => {
            const from = spot(R[2], j), to = {x: BX - 70, y: BY[j]};
            return <Mono key={'b' + j} x={lerp(from.x, to.x, pairs) - 50} y={lerp(from.y, to.y, pairs) - 20} w={100} s={30} c={VALC} center o={clamp01(pairs * 2)}>{v}</Mono>;
          })}
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: clamp01(pairs * 1.5 - 0.3)}}>
            <line x1={BX} y1={GY} x2={GX0 + 3.6 * GXS} y2={GY} stroke={tyColor('int')} strokeWidth={4} />
            <line x1={BX} y1={GY} x2={BX} y2={BY[0] - 50} stroke={tyColor('bool')} strokeWidth={4} />
          </svg>
          {gridInts.map((v, i) => [0, 1].map(j => {
            const p = S.sp('pairs', 26 + i * 3 + j * 2);
            const b = j === 0 ? 'true' : 'false';
            return (
              <div key={`${i}${j}`} style={{position: 'absolute', left: GX0 + i * GXS - 60, top: BY[j] - 18, width: 120, textAlign: 'center', opacity: Math.min(1, p * 1.5), transform: `scale(${0.6 + 0.4 * p})`}}>
                <div style={{width: 14, height: 14, borderRadius: 7, background: VALC, margin: '0 auto 4px'}} />
                <div style={{fontFamily: MONO, fontSize: 20, color: C.text}}>({v},{b})</div>
              </div>
            );
          }))}
          <In at="pairs" d={36} x={GX0 + 3.75 * GXS} y={740} from="left"><TypeChip t="int * bool" s={38} /></In>
          <In at="pairs" d={46} x={GX0 + 3.75 * GXS} y={810} from="fade"><Cap x={0} y={0} w={330} s={26}>and the functions from σ to τ, written <span style={{fontFamily: MONO, whiteSpace: 'nowrap'}}>σ -&gt; τ</span>, form a type too</Cap></In>
        </>
      ) : null}
      {/* an expression and the value it denotes */}
      <In at="beam" x={120} y={680} from="left">
        <div style={{fontFamily: MONO, fontSize: 40, fontWeight: 700, color: C.text}}>3+2 <span style={{fontSize: 30, color: C.dim}}>:</span> <TypeChip t={E_beam.type} s={32} /></div>
      </In>
      {beam >= 1 ? <div style={{position: 'absolute', left: five.x - 34, top: five.y - 26, width: 68, height: 68, borderRadius: 34, border: `4px solid ${VALC}`, opacity: S.lin(S.at('beam') + 18, 8)}} /> : null}
      <In at="beam" d={22} x={120} y={750} from="fade"><Cap x={0} y={0} w={480} s={26}>its value, <span style={{color: VALC, fontFamily: MONO, fontWeight: 700}}>{E_beam.value}</span>, is an <span style={{color: TYC}}>int</span></Cap></In>
      {/* unit: one value */}
      {S.on('unit') ? (
        <div style={{position: 'absolute', left: 1650, top: 640, opacity: S.lin('unit', 10), transform: `scale(${0.7 + 0.3 * S.sp('unit')})`}}>
          <div style={{width: 150, height: 110, borderRadius: 60, border: `4px solid ${tyColor('unit')}`, background: rgba(tyColor('unit'), 0.08), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 34, fontWeight: 700, color: VALC}}>()</div>
          <div style={{textAlign: 'center', marginTop: 8}}><TypeChip t="unit" s={30} c={tyColor('unit')} /></div>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0202 Booleans, and if as an expression
const s0202 = new Session();
const BOOL_EX = ['not true;', 'false andalso true;', 'false orelse true;', 'if false then false else true;', 'if true then false else true;'].map(p => ex(s0202, p));
const IF_BAD = reply('if true then true else ();');
export const S0202: React.FC = () => {
  const S = useS();
  if (IF_BAD[0].k !== 'tyerr') throw new Error('S0202: if with unit branch should be rejected');
  const J = {x: 1420, y: 640}; // the joint
  const A = {x: 1160, y: 400}, B = {x: 1680, y: 400}, OUT = {x: 1420, y: 900};
  const joint = S.ease('joint', 24);
  const stub = S.ease('stub', 18);
  const seam = S.ease('seam', 18);
  const elseLift = stub * (1 - seam);           // the else pipe lifts away, then comes back for the last point
  const pipe = (P: {x: number; y: number}, col: string, o = 1, dy = 0) => (
    <path d={`M ${P.x} ${P.y + dy} C ${P.x} ${J.y - 120 + dy}, ${J.x} ${J.y - 140 + dy}, ${J.x} ${J.y + dy * 0.2}`} fill="none" stroke={col} strokeWidth={22} strokeLinecap="round" opacity={o} />
  );
  const PIPE = '#56648f';
  const thenC = seam > 0 ? tyColor('bool') : PIPE, elseC = seam > 0 ? tyColor('unit') : PIPE;
  return (
    <>
      <H>Booleans, and if as an expression</H>
      <Column x={110} y={260} s={36} gap={22} items={BOOL_EX.map((e, i) => ({e, at: 'ops', d: i * 22}))} />
      {S.on('joint') ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: joint}}>
          <Mono x={1060} y={250} s={34} c={C.text}>if e then e1 else e2</Mono>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            {pipe(A, thenC)}
            {pipe(B, elseC, 1 - 0.85 * elseLift, -160 * elseLift)}
            <line x1={J.x} y1={J.y} x2={OUT.x} y2={OUT.y} stroke={PIPE} strokeWidth={22} strokeLinecap="round" />
            {seam > 0 ? <polyline points={`${J.x - 46},${J.y - 4} ${J.x - 30},${J.y - 16} ${J.x - 14},${J.y + 4} ${J.x},${J.y - 16} ${J.x + 14},${J.y + 4} ${J.x + 30},${J.y - 16} ${J.x + 46},${J.y - 4}`} fill="none" stroke={ERRC} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round" opacity={seam} /> : null}
          </svg>
          <Mono x={A.x - 60} y={A.y - 60} w={120} s={32} c={C.text} center>{seam > 0 ? 'true' : 'e1'}</Mono>
          <Mono x={B.x - 60} y={B.y - 60 - 160 * elseLift} w={120} s={32} c={C.text} center o={1 - 0.85 * elseLift}>{seam > 0 ? '()' : 'e2'}</Mono>
          <Cap x={A.x - 160} y={A.y + 90} s={24} c={C.dim}>then</Cap>
          <Cap x={B.x + 50} y={B.y + 90} s={24} c={C.dim}>else</Cap>
          {/* the outlet carries one type */}
          <div style={{position: 'absolute', left: OUT.x + 30, top: OUT.y - 40, opacity: 1 - seam}}><TypeChip t="one type" s={30} /></div>
          {seam > 0 ? <div style={{position: 'absolute', left: OUT.x + 30, top: OUT.y - 40, opacity: seam, width: 70, height: 46, border: `3px dashed ${C.dim}`, borderRadius: 12}} /> : null}
          {seam > 0 ? <>
            <div style={{position: 'absolute', left: A.x - 190, top: A.y + 130, opacity: seam}}><TypeChip t="bool" s={30} c={tyColor('bool')} /></div>
            <div style={{position: 'absolute', left: B.x + 60, top: B.y + 130, opacity: seam}}><TypeChip t="unit" s={30} c={tyColor('unit')} /></div>
          </> : null}
        </div>
      ) : null}
      {/* no else: a false test with nowhere to send its value */}
      {stub > 0 && seam < 1 ? (
        <div style={{position: 'absolute', left: J.x + 40, top: J.y - 120, opacity: stub * (1 - seam), padding: '6px 14px', border: `3px dashed ${C.amber}`, borderRadius: 12, fontFamily: MONO, fontSize: 30, color: C.amber}}>false → ?</div>
      ) : null}
      {S.on('seam') ? <Mono x={1020} y={980} s={30} c={ERRC} o={seam}>if true then true else ()   ill-typed</Mono> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0203 Integers and strings
const s0203 = new Session();
const INT_EX = ['75;', '~24;', '(3+2) div 2;', '(3+2) mod 2;', '3<2;', '3*2 >= 12 div 6;', 'if 4*5 mod 3 = 1 then 17 else 51;'].map(p => ex(s0203, p));
const STR1 = val0(ex(s0203, '"Fish knuckles";')).value;   // "Fish knuckles"
const STR2 = val0(ex(s0203, '"\\"";')).value;               // "\""
const JOINED = val0(ex(s0203, '"Rhinoceros " ^ "Party";'));
const E_SIZE = ex(s0203, 'size "Walrus whistle";');
const unq = (v: string) => JSON.parse(v);                   // the characters of a printed string
const CELL = 44;
const Cells: React.FC<{x: number; y: number; chars: string[]; o?: number; hi?: (i: number) => number; c?: string}> = ({x, y, chars, o = 1, hi, c = tyColor('string')}) => (
  <>
    {chars.map((ch, i) => {
      const h = hi ? hi(i) : 0;
      return (
        <div key={i} style={{position: 'absolute', left: x + i * CELL, top: y, width: CELL - 4, height: 56, boxSizing: 'border-box', borderRadius: 8, border: `2.5px solid ${rgba(c, 0.8)}`, background: h > 0 ? rgba(VALC, 0.25 * h + 0.05) : rgba(c, 0.08), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: ch === ' ' ? C.dim : C.text, opacity: o}}>{ch === ' ' ? '·' : ch}</div>
      );
    })}
  </>
);
export const S0203: React.FC = () => {
  const S = useS();
  const tilde = S.ease('tilde', 10);
  const join = S.ease('join', 26, 10);
  const sizeT0 = S.at('size') + 6;
  const counted = Math.min(unq(`"Walrus whistle"`).length, Math.max(0, Math.floor((S.f - sizeT0) / 2.4)));
  const sizeLine = val0(E_SIZE);
  const r1 = unq(STR1).split(''), r2 = unq(STR2).split('');
  const rh = unq('"Rhinoceros "').split(''), pa = unq('"Party"').split('');
  const joined = unq(JOINED.value).split('');
  const ww = unq('"Walrus whistle"').split('');
  if (ww.length !== +sizeLine.value) throw new Error('S0203: size mismatch');
  const SX = 980;
  return (
    <>
      <H>Integers and strings</H>
      <Column x={110} y={250} s={30} gap={10} items={INT_EX.map((e, i) => ({e, at: 'ints', d: i * 16}))} />
      {/* the tilde of ~24, in red */}
      {tilde > 0 ? <div style={{position: 'absolute', left: 110 + 2 * 30 * 0.6 - 7, top: 250 + 2 * 30 * 1.42 + 10 - 3, width: 32, height: 42, borderRadius: 10, border: `3px solid ${ERRC}`, opacity: tilde}} /> : null}
      {tilde > 0 ? <Cap x={110 + 170} y={250 + 2 * 30 * 1.42 + 8} s={24} c={ERRC} wt={700} o={tilde}>tilde: minus</Cap> : null}
      {/* strings as rows of character cells */}
      <In at="cells" x={0} y={0} from="fade">
        <Mono x={SX} y={250} s={26} c={C.dim}>"Fish knuckles"   {r1.length} characters</Mono>
        <Cells x={SX} y={290} chars={r1} />
        <Mono x={SX} y={380} s={26} c={C.dim}>{'"\\""   one character, a quote'}</Mono>
        <Cells x={SX} y={420} chars={r2} />
      </In>
      {S.on('join') ? (
        <>
          <Mono x={SX} y={520} s={26} c={C.dim} o={S.lin('join', 10)}>{join < 1 ? '"Rhinoceros " ^ "Party"' : JOINED.value}</Mono>
          <Cells x={SX} y={560} chars={join < 1 ? rh : joined} o={S.lin('join', 10)} />
          {join < 1 ? <div style={{position: 'absolute', left: lerp(SX + 2 * CELL * 0 + 400, SX + rh.length * CELL, join), top: 0}}><Cells x={0} y={560 + (1 - join) * 90} chars={pa} o={S.lin('join', 10)} /></div> : null}
          {join >= 1 ? <div style={{position: 'absolute', left: SX + rh.length * CELL - 3, top: 552, width: 6, height: 72, background: VALC, opacity: 1 - S.lin(S.at('join') + 36, 14)}} /> : null}
        </>
      ) : null}
      {S.on('size') ? (
        <>
          <Mono x={SX} y={680} s={26} c={C.dim} o={S.lin('size', 10)}>size "Walrus whistle"</Mono>
          <Cells x={SX} y={720} chars={ww} o={S.lin('size', 10)} hi={i => (i < counted ? 1 : 0)} />
          <Mono x={SX + ww.length * CELL + 20} y={724} s={40} c={VALC}>{counted > 0 ? counted : ''}</Mono>
          <Exchange x={SX} y={810} e={E_SIZE} at={sizeT0} typed replyOnly reply={sizeT0 + ww.length * 2.4 + 6} s={32} />
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0204 Reals, and no mixing
const s0204 = new Session();
const REAL_EX = {
  add: ex(s0204, '3.0+2.0;'), real: ex(s0204, 'real(3+2);'), f1: ex(s0204, 'floor 3.2;'), f2: ex(s0204, 'floor ~3.2;'),
  cos0: ex(s0204, 'cos 0.0;'), cosI: ex(s0204, 'cos 0;'),
};
const LIT = [ex(s0204, '3.14159;'), ex(s0204, '3E2;')];
export const S0204: React.FC = () => {
  const S = useS();
  const X0 = 1000, X1 = 1820, V0 = -5, V1 = 6;
  const sx = (v: number) => X0 + ((v - V0) / (V1 - V0)) * (X1 - X0);
  const RY = 520, IY = 760;           // the real ruler above, the int rail below
  const rise = S.ease('real', 30, 8);
  const flr = S.ease('floor', 34, 8);
  const offer = interpolate(S.f, [S.at('mix') + 6, S.at('mix') + 22, S.at('mix') + 40], [0, 1, 0], {...CL, easing: (t: number) => t * (2 - t)});
  const five = num(val0(REAL_EX.real).value);
  const f1 = num(val0(REAL_EX.f1).value), f2 = num(val0(REAL_EX.f2).value);
  const cosBad = REAL_EX.cosI.lines[0];
  if (cosBad.k !== 'tyerr') throw new Error('S0204: cos 0 should be rejected');
  const ticks = Array.from({length: V1 - V0 + 1}, (_, i) => V0 + i);
  const showN = (n: number) => (n < 0 ? '~' + -n : String(n));
  return (
    <>
      <H>Reals, and no mixing</H>
      <Column x={110} y={250} s={28} gap={10} items={[
        {e: LIT[0], at: 'scales'}, {e: LIT[1], at: 'scales', d: 18}, {e: REAL_EX.add, at: 'scales', d: 70},
        {e: REAL_EX.real, at: 'real'}, {e: REAL_EX.f1, at: 'floor'}, {e: REAL_EX.f2, at: 'floor', d: 20}, {e: REAL_EX.cosI, at: 'mix'},
      ]} />
      <In at="scales" x={0} y={0} from="fade">
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          <rect x={X0 - 10} y={RY - 10} width={X1 - X0 + 20} height={20} rx={10} fill={rgba(tyColor('real'), 0.25)} stroke={tyColor('real')} strokeWidth={3} />
          {Array.from({length: (V1 - V0) * 5 + 1}, (_, i) => V0 + i / 5).map((v, i) => <line key={i} x1={sx(v)} y1={RY - (i % 5 ? 8 : 16)} x2={sx(v)} y2={RY + (i % 5 ? 8 : 16)} stroke={tyColor('real')} strokeWidth={i % 5 ? 1.5 : 3} />)}
          <line x1={X0 - 10} y1={IY} x2={X1 + 10} y2={IY} stroke={rgba(tyColor('int'), 0.5)} strokeWidth={3} strokeDasharray="4 10" />
          {ticks.map(v => <circle key={v} cx={sx(v)} cy={IY} r={9} fill={tyColor('int')} />)}
        </svg>
        {ticks.filter(v => v % 1 === 0).map(v => <Mono key={v} x={sx(v) - 30} y={IY + 18} w={60} s={22} c={C.dim} center>{showN(v)}</Mono>)}
        <div style={{position: 'absolute', left: X0 - 200, top: RY - 24}}><TypeChip t="real" s={30} c={tyColor('real')} /></div>
        <Cap x={X0 - 200} y={RY + 22} s={22} style={{whiteSpace: 'nowrap'}}>continuous</Cap>
        <div style={{position: 'absolute', left: X0 - 200, top: IY - 24}}><TypeChip t="int" s={30} c={tyColor('int')} /></div>
        <Cap x={X0 - 200} y={IY + 22} s={22} style={{whiteSpace: 'nowrap'}}>whole numbers</Cap>
      </In>
      {/* real: the tick 5 rises onto the ruler as 5.0 */}
      {S.on('real') ? (
        <div style={{position: 'absolute', left: sx(five) - 40, top: lerp(IY, RY, rise) - 64, width: 80, textAlign: 'center', opacity: S.lin('real', 6)}}>
          <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 800, color: VALC}}>{rise < 1 ? '5' : val0(REAL_EX.real).value}</div>
          <div style={{width: 18, height: 18, borderRadius: 9, background: VALC, margin: '4px auto 0'}} />
        </div>
      ) : null}
      {/* floor: 3.2 and ~3.2 drop down and to the left onto the nearest tick at or below */}
      {S.on('floor') ? [{v: 3.2, to: f1, lab: '3.2'}, {v: -3.2, to: f2, lab: '~3.2'}].map((m, i) => (
        <React.Fragment key={i}>
          <div style={{position: 'absolute', left: sx(m.v) - 3, top: RY - 70, width: 6, height: 54, background: C.text, opacity: S.lin('floor', 8)}} />
          <Mono x={sx(m.v) - 50} y={RY - 112} w={100} s={26} c={C.text} center o={S.lin('floor', 8)}>{m.lab}</Mono>
          <div style={{position: 'absolute', left: lerp(sx(m.v), sx(m.to), flr) - 12, top: lerp(RY, IY, flr) - 12, width: 24, height: 24, borderRadius: 12, background: VALC, boxShadow: `0 0 18px ${rgba(VALC, 0.8)}`, opacity: S.lin('floor', 8, 6)}} />
          {flr >= 1 ? <Mono x={sx(m.to) - 40} y={IY + 52} w={80} s={30} c={VALC} center>{showN(m.to)}</Mono> : null}
        </React.Fragment>
      )) : null}
      {/* no mixing: cos wants a real; the int 0 is offered up and stays on its rail */}
      {S.on('mix') ? (
        <>
          <div style={{position: 'absolute', left: sx(0) - 160, top: RY - 210, width: 320, whiteSpace: 'nowrap', padding: '8px 0', textAlign: 'center', borderRadius: 14, border: `3px solid ${tyColor('real')}`, background: rgba(C.bg, 0.9), fontFamily: MONO, fontSize: 26, color: C.text, opacity: S.lin('mix', 8)}}>cos : real -&gt; real</div>
          <div style={{position: 'absolute', left: sx(0) - 14, top: lerp(IY, RY + 40, offer) - 14, width: 28, height: 28, borderRadius: 14, background: tyColor('int'), border: `3px solid ${S.f > S.at('mix') + 22 ? ERRC : tyColor('int')}`}} />
        </>
      ) : null}
    </>
  );
};
