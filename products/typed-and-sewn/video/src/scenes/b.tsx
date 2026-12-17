// Chapters 3 to 5: functions as first-class values; implicit types; datatypes.
import React, {useContext} from 'react';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, Arrow, Ring, interpolate, CL, SceneCtx} from '../kit';
import {Listing, Illus, lerp, clamp01} from '../motifs';
import timingJson from '../timing.json';

type K = string | number;

// ---------------------------------------------------------------- helpers
/** Frame of the n-th occurrence of a spoken word in this scene (follows real audio once it exists). */
const useW = () => {
  const id = useContext(SceneCtx).id;
  const words: {w: string; s: number}[] = ((timingJson as any)[id]?.words) || [];
  const fr = (x: {s: number}) => Math.max(0, Math.round((x.s + 0.2) * 30) - 2);
  const norm = (w: string) => String(w).toLowerCase().replace(/[^a-z0-9'-]/g, '');
  const W = (w: string, n = 0, d = 0) => {
    let c = 0;
    for (const x of words) if (norm(x.w) === w) { if (c === n) return fr(x) + d; c++; }
    return d;
  };
  /** First occurrence of a word at or after frame f0. */
  const after = (w: string, f0: number, d = 0) => {
    for (const x of words) if (norm(x.w) === w && fr(x) >= f0) return fr(x) + d;
    return f0 + d;
  };
  return Object.assign(W, {after});
};
const ease = (t: number) => 1 - Math.pow(1 - clamp01(t), 3);

/** A row of list cells. vals may change per frame; hl lights indexes; o dims. */
const Cells: React.FC<{x: number; y: number; vals: React.ReactNode[]; cw?: number; h?: number; gap?: number; s?: number; color?: string; hl?: number[]; o?: number; dimText?: boolean; style?: (i: number) => React.CSSProperties}> =
  ({x, y, vals, cw = 110, h = 90, gap = 16, s = 40, color = C.blue, hl = [], o = 1, dimText, style}) => (
    <div style={{position: 'absolute', left: x, top: y, opacity: o}}>
      {vals.map((v, i) => (
        <div key={i} style={{position: 'absolute', left: i * (cw + gap), top: 0, width: cw, height: h, boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${rgba(hl.includes(i) ? C.gold : color, 0.85)}`, background: hl.includes(i) ? rgba(C.gold, 0.18) : '#101833', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: s, fontWeight: 700, color: dimText ? rgba(C.text, 0.25) : C.text, ...(style ? style(i) : {})}}>{v}</div>
      ))}
    </div>
  );
const cellX = (x0: number, i: number, cw = 110, gap = 16) => x0 + i * (cw + gap) + cw / 2;

/** A rolling pin: a wooden cylinder with two handles. cx is its centre; label on the barrel. */
const RollingPin: React.FC<{cx: number; y: number; label: React.ReactNode; w?: number; color?: string; o?: number; spin?: number}> = ({cx, y, label, w = 220, color = C.gold, o = 1, spin = 0}) => (
  <div style={{position: 'absolute', left: cx - w / 2 - 60, top: y, width: w + 120, height: 70, opacity: o}}>
    <div style={{position: 'absolute', left: 0, top: 26, width: 60, height: 18, borderRadius: 9, background: '#8a6a44'}} />
    <div style={{position: 'absolute', left: w + 60, top: 26, width: 60, height: 18, borderRadius: 9, background: '#8a6a44'}} />
    <div style={{position: 'absolute', left: 60, top: 0, width: w, height: 70, borderRadius: 16, background: `repeating-linear-gradient(90deg, #d8b98a 0 ${18}px, #c9a774 ${18}px ${36}px)`, backgroundPosition: `${spin}px 0`, boxShadow: '0 10px 24px rgba(0,0,0,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <span style={{fontFamily: MONO, fontSize: 28, fontWeight: 800, color: '#2a2418', background: rgba('#f4ecd6', 0.85), borderRadius: 8, padding: '0 10px', border: `2px solid ${color}`}}>{label}</span>
    </div>
  </div>
);

/** A roll of a pin over a row of cells: returns the pin's centre and how many cells it has passed. */
const roll = (S: ReturnType<typeof useS>, f0: number, f1: number, x0: number, n: number, cw = 110, gap = 16) => {
  const p = interpolate(S.f, [f0, f1], [0, 1], CL);
  const start = x0 - 140, end = x0 + n * (cw + gap) + 120;
  const cx = lerp(start, end, p);
  let passed = 0;
  for (let i = 0; i < n; i++) if (cx > cellX(x0, i, cw, gap)) passed = i + 1;
  return {cx, passed, p, on: S.f >= f0};
};

const Cap: React.FC<{x: number; y: number; w?: number; at: K; d?: number; c?: string; s?: number; mono?: boolean; out?: K; children?: React.ReactNode}> = ({x, y, w = 1720, at, d = 0, c = C.text, s = 30, mono, out, children}) => (
  <In at={at} d={d} x={x} y={y} w={w} from="fade" out={out}><T s={s} w={700} c={c} mono={mono}>{children}</T></In>
);

// ---------------------------------------------------------------- S0301 map
export const S0301: React.FC = () => {
  const S = useS();
  const W = useW();
  const X0 = 560, Y = 470;
  const sq = (v: number) => v * v;
  const base = [1, 2, 3, 4, 5];
  const r1 = roll(S, W('copy-square'), W('twenty-five'), X0, 5);
  const r2 = roll(S, W('map', 5), W('job'), X0, 5);
  const second = S.f >= W('map', 5);
  const r = second ? r2 : r1;
  const vals = base.map((v, i) => (S.on('pin') && i < r.passed ? sq(v) : v));
  const unscrew = S.ease('map', 20);
  const label = S.f < S.at('map') ? 'square' : second ? 'square' : 'any f';
  const introDim = S.lin('pin', 12);
  return (
    <>
      <H color={C.gold}>map</H>
      <div style={{opacity: 1 - 0.6 * introDim}}>
        <In at="higher" d={6} x={100} y={260} w={1720} from="left">
          <T s={32} w={700}>A <span style={{color: C.gold}}>higher-order</span> function takes functions as arguments, or returns them.</T>
        </In>
        <In at="higher" d={W('functions', 1) - S.at('higher')} x={100} y={312} w={1720} from="left">
          <T s={28} w={600} c={C.dim}><span style={{fontFamily: MONO, color: C.text}}>map</span> and <span style={{fontFamily: MONO, color: C.text}}>reduce</span> do the work of control structures, and they're defined, not built in.</T>
        </In>
      </div>
      {S.on('pin') ? (
        <>
          <Cap at="pin" x={100} y={Y + 20} w={420} c={C.dim} s={28}>{second ? <span style={{fontFamily: MONO, color: C.text}}>map square</span> : <span style={{fontFamily: MONO, color: C.text}}>copysq</span>}</Cap>
          <Cells x={X0} y={Y} vals={vals} hl={r.on && r.p < 1 && r.passed > 0 ? [r.passed - 1] : []} />
          <RollingPin cx={r.cx} y={Y - 92} label={S.on('map') && !second ? <span style={{opacity: 1}}>{unscrew < 0.5 ? 'square' : 'any f'}</span> : label} o={interpolate(S.f, [S.at('pin'), S.at('pin', 8)], [0, 1], CL)} spin={r.cx} />
          <In at={W('twenty-five')} d={6} x={X0} y={Y + 120} w={900} from="fade">
            <T s={30} w={700} mono>{'[1,2,3,4,5] → '}<span style={{color: C.gold}}>[1,4,9,16,25]</span></T>
          </In>
        </>
      ) : null}
      {S.on('map') ? (
        <>
          <In at="map" d={4} x={100} y={Y + 110} w={420} from="fade">
            <T s={24} w={700} c={C.gold}>the label comes off: the change function becomes a parameter</T>
          </In>
          <Listing x={X0} y={Y + 200} w={980} s={28} code={`fun map f [] = []\n  | map f (a::y) = (f a) :: (map f y)`} o={S.ease(W('map', 1) - 4, 14)} />
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0302 Combining map
const Pair: React.FC<{v: React.ReactNode}> = ({v}) => <span style={{fontSize: 30}}>{v}</span>;
export const S0302: React.FC = () => {
  const S = useS();
  const W = useW();
  const X0 = 480, Y = 430;
  const pairs = ['(1,"a")', '(2,"b")', '(3,"c")'];
  const cw = 180;
  // part 1: map first
  const r1 = roll(S, W('gives'), W('three', 1) + 10, X0, 3, cw);
  const part1 = S.f < S.at('q');
  // answer: first pin, then square pin
  const fSq = S.at('ans', 36);
  const ra = roll(S, S.at('ans', 2), S.at('ans', 32), X0, 3, cw);
  const rb = roll(S, fSq, fSq + 36, X0, 3, cw);
  const ansOn = S.on('ans') && S.f < S.at('matrix');
  let vals: React.ReactNode[] = pairs.map(p => <Pair key={p} v={p} />);
  if (part1) vals = pairs.map((p, i) => (i < r1.passed ? String(i + 1) : <Pair key={p} v={p} />));
  if (ansOn) {
    vals = pairs.map((p, i) => {
      const firstDone = i < ra.passed;
      const sqDone = S.f >= fSq && i < rb.passed;
      if (sqDone) return String((i + 1) * (i + 1));
      if (firstDone) return String(i + 1);
      return <Pair key={p} v={p} />;
    });
  }
  const pinA = ansOn && S.f < fSq;
  const qDim = S.lin('ans', 10);
  // matrix
  const M = [[11, 12, 13, 14], [21, 22, 23, 24], [31, 32, 33, 34]];
  const mOn = S.on('matrix');
  const fHd = W('head', 0), fMapHd = W('head', 1), fTl = W('tail');
  return (
    <>
      <H color={C.gold}>Combining map</H>
      {part1 ? (
        <>
          <Listing x={100} y={260} w={1200} s={28} code={`map first [(1,"a"),(2,"b"),(3,"c")];\n> val it = [1,2,3] : int list`} o={S.ease('first', 12)} />
          <Cells x={X0} y={Y + 80} vals={vals} cw={cw} />
          {r1.on ? <RollingPin cx={r1.cx} y={Y - 12} label="first" spin={r1.cx} /> : null}
        </>
      ) : null}
      {S.on('q') && !mOn ? (
        <>
          <In at="q" x={100} y={260} w={1300} from="up">
            <div style={{opacity: 1 - 0.5 * qDim, boxSizing: 'border-box', padding: '20px 28px', borderRadius: 18, background: rgba(C.amber, 0.1), border: `2px solid ${rgba(C.amber, 0.6)}`}}>
              <T s={22} w={800} c={C.amber} style={{letterSpacing: 2}}>TRY IT</T>
              <T s={34} w={700} mono style={{marginTop: 8}}>map square (map first [(1,"a"),(2,"b"),(3,"c")])</T>
              <T s={28} w={600} c={C.dim} style={{marginTop: 6}}>What is it?</T>
            </div>
          </In>
          <Ring x={1640} y={330} />
        </>
      ) : null}
      {ansOn ? (
        <>
          <Cells x={X0} y={Y + 140} vals={vals} cw={cw} />
          <RollingPin cx={pinA ? ra.cx : rb.cx} y={Y + 48} label={pinA ? 'first' : 'square'} spin={pinA ? ra.cx : rb.cx} />
          <In at="ans" d={4} x={X0} y={Y + 260} w={1100} from="fade">
            <T s={34} w={800} mono>{'= '}<span style={{color: C.gold}}>[1,4,9]</span></T>
          </In>
          <In at={W('inner')} x={X0} y={Y + 320} w={1100} from="fade">
            <T s={26} w={600} c={C.dim}>inner map: the first of each pair</T>
          </In>
          <In at={W('outer')} x={X0} y={Y + 360} w={1100} from="fade">
            <T s={26} w={600} c={C.dim}>outer map: squares them</T>
          </In>
        </>
      ) : null}
      {mOn ? (
        <EggCarton x={180} y={300} M={M} S={S} fHd={fHd} fMapHd={fMapHd} fTl={fTl} />
      ) : null}
    </>
  );
};

/** The matrix as an egg carton: three rows of four eggs. */
const EggCarton: React.FC<{x: number; y: number; M: number[][]; S: ReturnType<typeof useS>; fHd: number; fMapHd: number; fTl: number}> = ({x, y, M, S, fHd, fMapHd, fTl}) => {
  const ew = 120, eh = 100, gap = 20;
  const lift = interpolate(S.f, [fHd, fHd + 14], [0, 1], CL) * (1 - interpolate(S.f, [fMapHd - 10, fMapHd], [0, 1], CL));
  const col = interpolate(S.f, [fMapHd, fMapHd + 18], [0, 1], CL);
  const tl = interpolate(S.f, [fTl, fTl + 14], [0, 1], CL);
  const cartonW = 4 * ew + 5 * gap, cartonH = 3 * eh + 4 * gap;
  return (
    <>
      <In at="matrix" x={x - 10} y={y - 10} w={cartonW + 20} h={cartonH + 20} from="fade">
        <div style={{width: '100%', height: '100%', borderRadius: 22, background: 'repeating-linear-gradient(135deg, #8e7a5c 0 8px, #85714f 8px 16px)', boxShadow: '0 14px 30px rgba(0,0,0,0.45)'}} />
      </In>
      {S.on('matrix') ? M.map((row, i) => row.map((v, j) => {
        const isRow0 = i === 0, isCol0 = j === 0;
        let dx = 0, dy = 0, hl = false, dim = false;
        if (isRow0) dy = -lift * 60;
        if (isCol0) { dx = col * (cartonW + 100); hl = col > 0.5; }
        if (!isCol0 && tl > 0) hl = true;
        if (S.f >= fHd && S.f < fMapHd - 10 && isRow0) hl = true;
        if (isCol0 && tl > 0) dim = false;
        const cx = x + gap + j * (ew + gap) + dx, cy = y + gap + i * (eh + gap) + dy;
        return (
          <div key={i + '_' + j} style={{position: 'absolute', left: cx, top: cy, width: ew, height: eh, borderRadius: '50% 50% 46% 46% / 58% 58% 42% 42%', background: hl ? '#fff3c8' : '#f4ecd6', border: `3px solid ${hl ? C.gold : '#cbb995'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 34, fontWeight: 800, color: '#2a2418', opacity: dim ? 0.3 : 1, boxShadow: '0 6px 0 rgba(0,0,0,0.25)'}}>{v}</div>
        );
      })) : null}
      <In at={fHd} d={6} x={x + cartonW + 60} y={y - 30} w={900} from="fade" out={fMapHd - 10}>
        <T s={30} w={700} mono>hd M = <span style={{color: C.gold}}>[11,12,13,14]</span></T>
        <T s={24} w={600} c={C.dim}>the first row</T>
      </In>
      <In at={fMapHd} d={20} x={x + cartonW + 300} y={y + 40} w={700} from="fade">
        <T s={30} w={700} mono>map hd M = <span style={{color: C.gold}}>[11,21,31]</span></T>
        <T s={24} w={600} c={C.dim}>the first egg from each row: the first column</T>
      </In>
      <In at={fTl} d={10} x={x} y={y + cartonH + 40} w={1600} from="fade">
        <T s={30} w={700} mono>map tl M = <span style={{color: C.gold}}>[[12,13,14],[22,23,24],[32,33,34]]</span></T>
        <T s={24} w={600} c={C.dim}>the remaining columns stay in the carton</T>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0303 Anonymous functions and remove_if
export const S0303: React.FC = () => {
  const S = useS();
  const W = useW();
  const fMap = W('map'), fRes = W('two', 1);
  const slot = interpolate(S.f, [fMap, fMap + 20], [0, 1], {...CL, easing: ease});
  const part1 = S.f < S.at('whack');
  // whack-a-mole
  const run2 = W('remove-if', 2);
  const second = S.f >= run2;
  const vals = second ? [0, 7, 0, 4, 0] : [0, 1, 2, 3, 4, 5];
  const pred = (v: number) => (second ? v === 0 : v % 2 === 1);
  const p0 = second ? W('zero', 2) : W('remove-if', 1);
  const p1 = second ? W('leaves', 1) : W('leaves', 0);
  const n = vals.length;
  const X0 = 300, HY = 600, hw = 170, hg = 40;
  return (
    <>
      <H color={C.gold}>Anonymous functions and remove_if</H>
      {part1 ? (
        <>
          {/* the unlabelled tool card */}
          <div style={{position: 'absolute', left: lerp(160, 462, slot), top: lerp(300, 425, slot), opacity: S.sp('fn'), zIndex: 3}}>
            <div style={{boxSizing: 'border-box', width: 340, padding: '16px 22px', borderRadius: 16, background: '#f4ecd6', border: `3px solid ${C.gold}`, boxShadow: '0 12px 26px rgba(0,0,0,0.5)'}}>
              <div style={{height: 26, borderRadius: 6, border: '2px dashed #a08a62', marginBottom: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 20, fontWeight: 700, color: '#8a7650', letterSpacing: 2}}>NO NAME</div>
              <div style={{fontFamily: MONO, fontSize: 36, fontWeight: 800, color: '#2a2418', textAlign: 'center'}}>fn x =&gt; x*2</div>
            </div>
          </div>
          <In at="fn" d={W('expression') - S.at('fn')} x={160} y={490} w={560} from="fade" out={fMap}>
            <T s={26} w={600} c={C.dim}>an expression whose value is a doubling function</T>
          </In>
          <In at={fMap - 4} x={340} y={420} w={1400} from="fade">
            <div style={{display: 'flex', alignItems: 'center', gap: 20, fontFamily: MONO, fontSize: 40, fontWeight: 800}}>
              <span>map</span>
              <div style={{width: 380, height: 130, borderRadius: 16, border: `3px dashed ${rgba(C.gold, 0.6)}`}} />
              <span>[1,2,3,4,5]</span>
            </div>
          </In>
          <In at={fRes} d={4} x={340} y={620} w={1400} from="up">
            <T s={40} w={800} mono>{'= '}<span style={{color: C.gold}}>[2,4,6,8,10]</span></T>
          </In>
        </>
      ) : null}
      {S.on('whack') ? (
        <>
          <Listing x={100} y={260} w={1100} s={28} code={second ? `remove_if (fn x => x = 0) [0,7,0,4,0];\n> val it = [7,4] : int list` : `fun odd x = (x mod 2) = 1;\nremove_if odd [0,1,2,3,4,5];`} o={S.ease('whack', 12)} />
          <In at="whack" d={8} x={1260} y={270} w={560} from="fade">
            <T s={26} w={600} c={C.dim}>remove_if f copies a list, dropping each element on which f is true</T>
          </In>
          {/* the board */}
          <div style={{position: 'absolute', left: X0 - 40, top: HY - 10, width: n * (hw + hg) + 40, height: 230, borderRadius: 26, background: '#2f6b3a', border: '4px solid #1f4a27', opacity: S.ease('whack', 14)}} />
          {vals.map((v, i) => {
            const t0 = lerp(p0, p1 - 30, i / n);
            const up = interpolate(S.f, [t0, t0 + 8], [0, 1], CL);
            const hit = pred(v) ? interpolate(S.f, [t0 + 12, t0 + 18], [0, 1], CL) : 0;
            const h = up * (1 - hit);
            const x = X0 + i * (hw + hg);
            return (
              <React.Fragment key={(second ? 'b' : 'a') + i}>
                <div style={{position: 'absolute', left: x, top: HY + 120, width: hw, height: 60, borderRadius: '50%', background: '#140f08', opacity: S.ease('whack', 14)}} />
                {h > 0.05 ? <div style={{position: 'absolute', left: x + 20, top: HY + 130 - h * 110, width: hw - 40, height: h * 110, overflow: 'hidden', borderRadius: '60px 60px 10px 10px', background: pred(v) && hit > 0 ? '#c0705a' : '#b48a5a', border: h > 0.02 ? '3px solid #6b4f30' : 'none', display: 'flex', alignItems: 'flex-start', justifyContent: 'center', paddingTop: 16, boxSizing: 'border-box', fontFamily: MONO, fontSize: 40, fontWeight: 800, color: '#2a2418'}}>{v}</div> : null}
                {pred(v) && S.f >= t0 + 8 && S.f < t0 + 24 ? (
                  <div style={{position: 'absolute', left: x + hw / 2 - 30, top: HY - 30 + interpolate(S.f, [t0 + 8, t0 + 13], [-40, 20], CL), width: 60, height: 90, transform: 'rotate(-20deg)'}}>
                    <div style={{position: 'absolute', left: 0, top: 0, width: 60, height: 36, borderRadius: 10, background: C.red}} />
                    <div style={{position: 'absolute', left: 25, top: 30, width: 10, height: 60, background: '#8a6a44'}} />
                  </div>
                ) : null}
              </React.Fragment>
            );
          })}
          <In at={p1} d={4} x={X0} y={HY + 250} w={1400} from="up">
            <T s={38} w={800} mono>{'= '}<span style={{color: C.gold}}>{second ? '[7,4]' : '[0,2,4]'}</span></T>
          </In>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0304 reduce
export const S0304: React.FC = () => {
  const S = useS();
  const W = useW();
  const X0 = 300, Y = 620, cw = 120, gap = 20;
  const fAdd = W('reduce', 4), fAddEnd = W('fifteen');
  const fMul = W('reduce', 5), fMulEnd = W('twenty');
  const fOps = W('operators');
  const inTrap = S.on('trap');
  const fFix = W('put');
  const fRun = fFix + 6;
  const fixRun = S.f >= fFix;
  let run: {f0: number; f1: number; seq: number[]; v0: number; op: string} | null = null;
  if (!inTrap && S.f >= fMul) run = {f0: fMul, f1: fMulEnd, seq: [5, 20, 60, 120, 120], v0: 1, op: 'multiply'};
  else if (!inTrap && S.f >= fAdd) run = {f0: fAdd, f1: fAddEnd, seq: [5, 9, 12, 14, 15], v0: 0, op: 'add'};
  else if (fixRun) run = {f0: fRun, f1: fRun + 60, seq: [5, 20, 60, 120, 120], v0: 1, op: 'op *'};
  const p = run ? interpolate(S.f, [run.f0, run.f1], [0, 1], CL) : 0;
  const k = run ? Math.floor(p * 5 + 1e-6) : 0; // elements absorbed
  const ballVal = run ? (k === 0 ? run.v0 : run.seq[k - 1]) : null;
  const ballX = run ? lerp(X0 + 5 * (cw + gap) + 30, X0 - 120, p) : 0;
  const ballR = run ? 38 + 6 * k : 0;
  return (
    <>
      <H color={C.gold}>reduce</H>
      {!inTrap ? (
        <>
          <In at="snow" x={100} y={250} w={820} from="left" out={W('reduce', 0)}>
            <T s={28} w={700} mono>sum_all [] = 0 <span style={{color: C.dim}}>| … = a + sum_all(y)</span></T>
            <T s={28} w={700} mono style={{marginTop: 8}}>product_all [] = 1 <span style={{color: C.dim}}>| … = a * product_all(y)</span></T>
          </In>
          <Listing x={100} y={250} w={1300} s={28} code={`fun reduce f [] v = v\n  | reduce f (a::y) v = f(a, reduce f y v)`} o={S.ease(W('reduce', 0), 12)} />
          <In at={W('reduce', 0)} d={6} x={1440} y={262} w={400} from="fade">
            <T s={24} w={600} c={C.dim}>a binary operator f, a list, and an initial value v</T>
          </In>
          <Cells x={X0} y={Y} vals={[1, 2, 3, 4, 5]} cw={cw} gap={gap} hl={run && k > 0 && k <= 5 && p < 1 ? [5 - k] : []} o={S.ease(W('reduce', 4) - 10, 12)} />
          {run ? (
            <>
              <div style={{position: 'absolute', left: ballX - ballR, top: Y - 2 * ballR - 14, width: 2 * ballR, height: 2 * ballR, borderRadius: '50%', background: 'radial-gradient(circle at 35% 30%, #ffffff, #dfe8f5 55%, #a9b8d0)', boxShadow: '0 10px 22px rgba(0,0,0,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 30 + k * 2, fontWeight: 800, color: '#1c2540'}}>{ballVal}</div>
              <div style={{position: 'absolute', left: X0, top: Y + 120, fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.text}}>
                reduce {run.op} [1,2,3,4,5] {run.v0}
                {p >= 1 ? <span style={{color: C.gold}}>{`  = ${run.seq[4]}`}</span> : null}
              </div>
            </>
          ) : null}
          {S.f >= fAdd && S.f < fMul ? null : null}
          <In at={fOps} d={4} x={X0} y={Y + 190} w={1300} from="fade">
            <T s={30} w={700} mono>reduce op + [1,2,3,4,5] 0 <span style={{color: C.gold}}>= 15</span></T>
          </In>
        </>
      ) : (
        <>
          <Listing x={100} y={270} w={1100} s={32} code={`reduce (op *) [1,2,3,4,5] 1;`} />
          {/* the *) lit like a comment closer */}
          <div style={{position: 'absolute', left: 100 + 32 * 0.9 + 6 + 32 * 0.6 * 11, top: 270 + 2 + 16, width: 32 * 0.6 * 2, height: 46, borderRadius: 6, border: `3px solid ${C.red}`, background: rgba(C.red, 0.2), opacity: S.lin(W('star'), 8)}} />
          <In at={W('star')} d={4} x={820} y={350} w={900} from="fade">
            <T s={26} w={700} c={C.red}>*) closes a comment</T>
          </In>
          <In at={W('interpreter')} x={100} y={420} w={1300} from="fade">
            <T s={28} w={600} c={C.dim} mono style={{fontStyle: 'italic', paddingLeft: 60}}>Error: unmatched close comment</T>
          </In>
          <In at={fFix} x={100} y={500} w={1300} from="up">
            <Listing x={0} y={0} w={1100} s={32} code={`reduce (op * ) [1,2,3,4,5] 1;\n> val it = 120 : int`} />
          </In>
          <In at={fFix} d={4} x={1240} y={520} w={600} from="fade">
            <T s={26} w={700} c={C.green}>a space before the parenthesis</T>
          </In>
          <Cells x={X0} y={Y + 240} vals={[1, 2, 3, 4, 5]} cw={cw} gap={gap} o={S.ease(fFix, 12)} />
          {run ? (
            <div style={{position: 'absolute', left: ballX - ballR, top: Y + 240 - 2 * ballR - 14, width: 2 * ballR, height: 2 * ballR, borderRadius: '50%', background: 'radial-gradient(circle at 35% 30%, #ffffff, #dfe8f5 55%, #a9b8d0)', boxShadow: '0 10px 22px rgba(0,0,0,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 30 + k * 2, fontWeight: 800, color: '#1c2540'}}>{ballVal}</div>
          ) : null}
        </>
      )}
    </>
  );
};

// ---------------------------------------------------------------- S0401 Types without declarations
const Note: React.FC<{x: number; y: number; w?: number; c?: string; o?: number; children?: React.ReactNode}> = ({x, y, w = 260, c = '#f4ecd6', o = 1, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, boxSizing: 'border-box', padding: '12px 16px', borderRadius: 6, background: c, color: '#2a2418', fontFamily: MONO, fontSize: 28, fontWeight: 800, textAlign: 'center', boxShadow: '0 8px 18px rgba(0,0,0,0.45)'}}>
    <div style={{position: 'absolute', left: '50%', top: -9, width: 18, height: 18, marginLeft: -9, borderRadius: 9, background: C.red, boxShadow: '0 2px 4px rgba(0,0,0,0.5)'}} />
    {children}
  </div>
);
export const S0401: React.FC = () => {
  const S = useS();
  const W = useW();
  const BX = 740, BY = 250, BW = 1080, BH = 740;
  const fFun = W('fun'), fConc = W('succ', 1), fMust = W('must'), fBec = W('because', 1);
  const hint = S.on('hint');
  const fGive = W('give'), fBecomes = W('becomes'), fInt = W('picks');
  const str = (x1: number, y1: number, x2: number, y2: number, at: number) => {
    const p = interpolate(S.f, [at, at + 14], [0, 1], CL);
    return <line x1={x1} y1={y1} x2={lerp(x1, x2, p)} y2={lerp(y1, y2, p)} stroke={C.red} strokeWidth={4} opacity={p > 0 ? 1 : 0} />;
  };
  return (
    <>
      <H color={C.violet}>Types without declarations</H>
      <Listing x={100} y={260} w={600} s={28} code={`3*4;\n> val it = 12 : int`} o={S.ease(W('three'), 12)} />
      <In at="board" d={4} x={100} y={420} w={600} from="fade">
        <T s={26} w={600} c={C.dim}>checked strictly before running, yet almost no type declarations: ML infers them</T>
      </In>
      {/* the evidence board */}
      <div style={{position: 'absolute', left: BX, top: BY, width: BW, height: BH, borderRadius: 14, background: 'radial-gradient(#9b7b52 1.2px, transparent 1.6px) 0 0 / 14px 14px, #8a6a44', border: '10px solid #5b4228', boxSizing: 'border-box', opacity: S.ease(fFun - 6, 12)}} />
      {!hint ? (
        <>
          <Svg>
            {str(BX + 160, BY + 260, BX + 550, BY + 260, fMust)}
            {str(BX + 550, BY + 260, BX + 900, BY + 260, fMust + 14)}
          </Svg>
          <Note x={BX + 300} y={BY + 50} w={480} o={S.sp(fFun)}>fun succ n = n+1</Note>
          <Note x={BX + 60} y={BY + 250} w={200} o={S.sp(W('one', 0))}>1<div style={{fontSize: 22, color: C.blue}}>int</div></Note>
          <Note x={BX + 420} y={BY + 250} w={260} o={S.sp(W('one', 0), 6)}>+<div style={{fontSize: 22, color: '#6b4f30'}}>int*int or real*real</div></Note>
          <Note x={BX + 800} y={BY + 250} w={200} o={S.sp(fMust)}>n<div style={{fontSize: 22, color: C.blue, opacity: S.lin(fBec, 8)}}>int</div></Note>
          <Note x={BX + 320} y={BY + 480} w={440} c="#ffe9a8" o={S.sp(fConc)}>succ : int -&gt; int</Note>
        </>
      ) : (
        <>
          <Svg>
            {str(BX + 900, BY + 270, BX + 550, BY + 270, fGive + 10)}
            {str(BX + 550, BY + 290, BX + 550, BY + 470, fGive + 24)}
          </Svg>
          <Note x={BX + 230} y={BY + 50} w={620} o={S.sp('hint')}>fun add(x, y) : real = x + y</Note>
          <Note x={BX + 420} y={BY + 250} w={260} o={S.sp('hint', 6)}>+<div style={{fontSize: 22, color: '#6b4f30'}}>int*int or real*real</div></Note>
          <Note x={BX + 60} y={BY + 250} w={260} c="#d9e6ff" o={S.sp(fInt)}>default<div style={{fontSize: 22, color: C.blue}}>int</div></Note>
          <Note x={BX + 790} y={BY + 250} w={220} c="#ffd0c8" o={S.sp(fGive)}>result<div style={{fontSize: 22, color: C.red}}>real</div></Note>
          <Note x={BX + 300} y={BY + 480} w={480} c="#ffe9a8" o={S.sp(fBecomes)}>add : real * real -&gt; real</Note>
          <In at={fInt} d={4} x={BX + 60} y={BY + 370} w={300} from="fade" out={fGive}>
            <T s={22} w={700} c="#f4ecd6">without a hint: int * int -&gt; int</T>
          </In>
        </>
      )}
    </>
  );
};

// ---------------------------------------------------------------- S0402 Parametric polymorphism
export const S0402: React.FC = () => {
  const S = useS();
  const W = useW();
  const wheelOn = S.on('wheel');
  const r1a = W('hello'), r1b = W('two', 0), r2a = W('true', 0), r2b = W('true', 1) + 14;
  const second = S.f >= r2a;
  const X0 = 520, Y = 640, cw = 260, gap = 24;
  const vals = second ? ['true', 'true'] : ['"hello"', '"world"'];
  const f0 = second ? r2a : r1a, f1 = second ? r2b : r1b;
  const p = interpolate(S.f, [f0, f1], [0, 1], CL);
  const wx = lerp(X0 - 60, X0 + 2 * (cw + gap) + 10, p);
  let count = 0;
  for (let i = 0; i < 2; i++) if (wx > X0 + i * (cw + gap) + cw / 2) count = i + 1;
  return (
    <>
      <H color={C.violet}>Parametric polymorphism</H>
      <Listing x={100} y={260} w={800} s={30} code={`fun I(x) = x;\n> val I = fn : 'a -> 'a`} o={S.ease('identity', 12)} />
      <In at={W('alpha', 2)} x={930} y={300} w={300} from="left">
        <div style={{display: 'inline-block', padding: '6px 14px', borderRadius: 10, background: rgba(C.violet, 0.2), border: `2px solid ${C.violet}`, fontFamily: FONT, fontSize: 24, fontWeight: 800, color: C.violet}}>'a : any type</div>
      </In>
      {!wheelOn ? (
        <>
          {[['integers', 'I 3 = 3'], ['strings', 'I "hi" = "hi"'], ['functions', 'I succ = succ'], ['itself', 'I I = I']].map(([w, t], i) => (
            <In key={w} at={W(w)} x={100 + i * 430} y={470} w={400} from="up">
              <div style={{display: 'inline-block', padding: '10px 18px', borderRadius: 12, background: '#101833', border: `2px solid ${rgba(C.violet, 0.6)}`, fontFamily: MONO, fontSize: 28, fontWeight: 700}}>{t}</div>
            </In>
          ))}
          <In at={W('overloading')} x={100} y={620} w={1720} from="fade">
            <T s={30} w={700}>parametric polymorphism · <span style={{color: C.dim}}>ad hoc polymorphism = overloading</span></T>
          </In>
        </>
      ) : (
        <>
          <In at={W('length')} x={100} y={440} w={1720} from="fade">
            <T s={30} w={700} mono>length : <span style={{color: C.violet}}>'a list -&gt; int</span></T>
          </In>
          <Cells x={X0} y={Y} vals={vals} cw={cw} gap={gap} s={36} dimText={p > 0} />
          {/* surveyor's wheel */}
          <svg style={{position: 'absolute', left: wx - 70, top: Y - 150, overflow: 'visible'}} width={140} height={150}>
            <line x1={70} y1={75} x2={150} y2={-40} stroke="#c9a774" strokeWidth={8} strokeLinecap="round" />
            <g transform={`rotate(${p * 540} 70 75)`}>
              <circle cx={70} cy={75} r={62} fill="#101833" stroke={C.gold} strokeWidth={6} />
              {[0, 60, 120, 180, 240, 300].map(a => <line key={a} x1={70} y1={75} x2={70 + 56 * Math.cos(a * Math.PI / 180)} y2={75 + 56 * Math.sin(a * Math.PI / 180)} stroke={C.gold} strokeWidth={3} />)}
            </g>
            <circle cx={70} cy={75} r={8} fill={C.gold} />
          </svg>
          <div style={{position: 'absolute', left: wx + 60, top: Y - 230, padding: '4px 12px', borderRadius: 8, background: '#f4ecd6', fontFamily: MONO, fontSize: 22, fontWeight: 800, color: '#2a2418', whiteSpace: 'nowrap'}}>'a list -&gt; int</div>
          <div style={{position: 'absolute', left: X0 + 2 * (cw + gap) + 100, top: Y + 10, fontFamily: MONO, fontSize: 56, fontWeight: 800, color: C.gold}}>{count}</div>
          <In at={W('two', 0)} d={4} x={X0} y={Y + 120} w={1200} from="fade">
            <T s={26} w={600} c={C.dim}>it counts cells; it never looks inside them</T>
          </In>
          <In at="early" x={100} y={930} w={1720} from="fade">
            <T s={28} w={700} c={C.green}>ML was one of the earliest languages to let user-defined functions be polymorphic.</T>
          </In>
        </>
      )}
    </>
  );
};

// ---------------------------------------------------------------- bitree drawing (molecule kit)
type BT = 'leaf' | [BT, BT];
const TREES: BT[] = ['leaf', ['leaf', 'leaf'], [['leaf', 'leaf'], 'leaf'], ['leaf', ['leaf', 'leaf']], [['leaf', 'leaf'], ['leaf', 'leaf']]];
const EXPR = (t: BT): string => (t === 'leaf' ? 'leaf' : `nonleaf(${EXPR(t[0])}, ${EXPR(t[1])})`);
const leaves = (t: BT): number => (t === 'leaf' ? 1 : leaves(t[0]) + leaves(t[1]));
const depth = (t: BT): number => (t === 'leaf' ? 0 : 1 + Math.max(depth(t[0]), depth(t[1])));
type PN = {x: number; y: number; leaf: boolean; n: number; d: number; h: number; kids: number[]};
/** Lay a tree out: leaves at evenly spaced x, internal nodes above the midpoint of their children. */
const layoutTree = (t: BT, x0: number, y0: number, dx = 70, dy = 80): PN[] => {
  const out: PN[] = []; let lx = 0;
  const go = (s: BT, lvl: number): number => {
    if (s === 'leaf') { out.push({x: x0 + lx * dx, y: y0 + lvl * dy, leaf: true, n: 1, d: lvl, h: 0, kids: []}); lx++; return out.length - 1; }
    const a = go(s[0], lvl + 1), b = go(s[1], lvl + 1);
    out.push({x: (out[a].x + out[b].x) / 2, y: y0 + lvl * dy, leaf: false, n: out[a].n + out[b].n, d: lvl, h: 1 + Math.max(out[a].h, out[b].h), kids: [a, b]});
    return out.length - 1;
  };
  go(t, 0);
  return out;
};
const MolTree: React.FC<{t: BT; cx: number; y: number; p?: number; countP?: (h: number) => number; hl?: number; bad?: number}> = ({t, cx, y, p = 1, countP, hl = 0, bad = 0}) => {
  const nl = leaves(t);
  const dx = 70;
  const nodes = layoutTree(t, cx - ((nl - 1) * dx) / 2, y, dx, 80);
  return (
    <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
      {nodes.map((nd, i) => nd.kids.map(k => {
        const c = nodes[k];
        return <line key={i + '_' + k} x1={nd.x} y1={nd.y} x2={lerp(nd.x, c.x, p)} y2={lerp(nd.y, c.y, p)} stroke="#c9d3ea" strokeWidth={6} strokeLinecap="round" />;
      }))}
      {nodes.map((nd, i) => {
        const o = clamp01(p * 1.4);
        const showN = countP ? countP(nd.h) : 0;
        const isRoot = i === nodes.length - 1;
        return (
          <g key={i} opacity={o}>
            {isRoot && hl > 0 ? <circle cx={nd.x} cy={nd.y} r={34} fill="none" stroke={C.gold} strokeWidth={5} opacity={hl} /> : null}
            {isRoot && bad > 0 ? <circle cx={nd.x} cy={nd.y} r={34} fill={rgba(C.red, 0.3)} stroke={C.red} strokeWidth={5} opacity={bad} /> : null}
            {nd.leaf ? <circle cx={nd.x} cy={nd.y} r={22} fill="#0a0f1f" stroke={C.teal} strokeWidth={5} /> : <circle cx={nd.x} cy={nd.y} r={24} fill={C.violet} stroke="#e6dcff" strokeWidth={3} />}
            {showN > 0 ? <text x={nd.x} y={nd.y + 10} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={800} fill={nd.leaf ? C.teal : '#fff'} opacity={showN}>{nd.n}</text> : null}
          </g>
        );
      })}
    </svg>
  );
};

/** Molecule-kit icons: two atoms, a one-armed connector, a two-armed connector. */
const Ico: React.FC<{k: number}> = ({k}) => (
  <svg width={90} height={60} style={{verticalAlign: 'middle', marginRight: 14}}>
    {k === 0 ? (<><circle cx={24} cy={30} r={16} fill="#0a0f1f" stroke={C.teal} strokeWidth={5} /><circle cx={66} cy={30} r={16} fill="#0a0f1f" stroke={C.teal} strokeWidth={5} /></>) : null}
    {k === 1 ? (<><line x1={45} y1={16} x2={45} y2={54} stroke="#c9d3ea" strokeWidth={5} /><circle cx={45} cy={16} r={13} fill={C.gold} /></>) : null}
    {k === 2 ? (<><line x1={45} y1={16} x2={20} y2={54} stroke="#c9d3ea" strokeWidth={5} /><line x1={45} y1={16} x2={70} y2={54} stroke="#c9d3ea" strokeWidth={5} /><circle cx={45} cy={16} r={13} fill={C.violet} /></>) : null}
  </svg>
);

// ---------------------------------------------------------------- S0501 Value constructors
export const S0501: React.FC = () => {
  const S = useS();
  const W = useW();
  const kit = S.on('kit') && !S.on('quilt');
  const quilt = S.on('quilt');
  const fHere = W('here');
  const TX = [260, 560, 880, 1220, 1580];
  return (
    <>
      <H color={C.teal}>Value constructors</H>
      {!S.on('kit') ? (
        <>
          <In at="beads" x={100} y={250} w={1720} from="fade">
            <T s={30} w={600} c={C.dim}>a type name, and value constructors for making its values</T>
          </In>
          <Listing x={100} y={330} w={1100} s={32} code={`datatype direction = north | south | east | west`} o={S.ease(W('data'), 12)} />
          {['north', 'south', 'east', 'west'].map((b, i) => (
            <In key={b} at={W(b)} x={220 + i * 360} y={560} w={300} from="pop">
              <div style={{width: 160, height: 160, borderRadius: 80, margin: '0 auto', background: 'radial-gradient(circle at 35% 30%, #fff, #c9d3ea 60%, #7f8db0)', boxShadow: '0 10px 24px rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 800, color: '#1c2540'}}>{b}</div>
            </In>
          ))}
          <In at={W('enumeration')} x={100} y={800} w={1720} from="fade">
            <T s={28} w={600} c={C.dim}>constants with no components: like an enumeration</T>
          </In>
        </>
      ) : null}
      {kit ? (
        <>
          <Listing x={100} y={250} w={1150} s={30} code={`datatype bitree = leaf | nonleaf of bitree * bitree`} o={S.ease('kit', 12)} />
          {/* the kit legend */}
          <In at={W('leaf')} x={1300} y={246} w={540} from="fade">
            <div style={{display: 'flex', gap: 30, alignItems: 'center', fontFamily: FONT, fontSize: 24, fontWeight: 700}}>
              <svg width={50} height={50}><circle cx={25} cy={25} r={18} fill="#0a0f1f" stroke={C.teal} strokeWidth={5} /></svg>
              <span>leaf: an atom</span>
            </div>
            <div style={{display: 'flex', gap: 30, alignItems: 'center', fontFamily: FONT, fontSize: 24, fontWeight: 700, marginTop: 8, opacity: S.lin(W('non-leaf'), 8)}}>
              <svg width={50} height={50}><line x1={25} y1={20} x2={6} y2={46} stroke="#c9d3ea" strokeWidth={5} /><line x1={25} y1={20} x2={44} y2={46} stroke="#c9d3ea" strokeWidth={5} /><circle cx={25} cy={18} r={14} fill={C.violet} /></svg>
              <span>nonleaf: joins two parts</span>
            </div>
          </In>
          {TREES.map((t, i) => {
            const p = interpolate(S.f, [fHere + i * 12, fHere + i * 12 + 16], [0, 1], {...CL, easing: ease});
            return p > 0 ? <MolTree key={i} t={t} cx={TX[i]} y={430} p={p} /> : null;
          })}
          {TREES.map((t, i) => (
            <In key={'e' + i} at={W('expressions')} d={i * 8} x={100} y={700 + i * 50} w={1720} from="left">
              <T s={26} w={600} mono><span style={{color: C.gold}}>{i + 1}</span>{'  '}{EXPR(t)}</T>
            </In>
          ))}
          {TREES.map((_, i) => (
            <In key={'n' + i} at={fHere} d={i * 12 + 10} x={TX[i] - 20} y={380} w={40} from="fade">
              <T s={24} w={800} c={C.gold} center>{i + 1}</T>
            </In>
          ))}
        </>
      ) : null}
      {quilt ? (
        <>
          <Listing x={100} y={260} w={1150} s={32} code={`datatype quiltsyntax =\n    a\n  | b\n  | turn of quiltsyntax\n  | sew of quiltsyntax * quiltsyntax`} o={S.ease('quilt', 12)}
            hl={[{at: W.after('a', S.at('quilt', 100)), a: 2, b: 3, c: C.teal}, {at: W('turn'), a: 4, b: 4, c: C.gold}, {at: W('sew'), a: 5, b: 5, c: C.violet}]} />
          <In at={W.after('a', S.at('quilt', 100))} x={1320} y={330} w={500} from="left"><Ico k={0} /><T s={28} w={700} c={C.teal} style={{display: 'inline-block'}}>a, b: atoms</T></In>
          <In at={W('turn')} x={1320} y={430} w={500} from="left"><Ico k={1} /><T s={28} w={700} c={C.gold} style={{display: 'inline-block'}}>turn: a one-armed connector</T></In>
          <In at={W('sew')} x={1320} y={530} w={500} from="left"><Ico k={2} /><T s={28} w={700} c={C.violet} style={{display: 'inline-block'}}>sew: a two-armed connector</T></In>
          <In at="quilt" d={6} x={100} y={640} w={1720} from="fade">
            <T s={28} w={600} c={C.dim}>abstract syntax fits the same mould</T>
          </In>
        </>
      ) : null}
    </>
  );
};
// fix: word helper keys strip punctuation, so 'a,' must be looked up as 'a'

// ---------------------------------------------------------------- S0502 Patterns take values apart
export const S0502: React.FC = () => {
  const S = useS();
  const W = useW();
  const TX = [260, 560, 880, 1220, 1580];
  const fFive = W('five');
  const rootT = [W.after('one', fFive), W.after('two', fFive), W.after('three', fFive), 0, W.after('four', fFive)];
  rootT[3] = W.after('three', rootT[2] + 1);
  const exp = S.on('explicit');
  const fLeft2 = W('left', 1), fOnLeaf = W.after('leaf', W('on')), fRaise = W('raise');
  return (
    <>
      <H color={C.teal}>Patterns take values apart</H>
      <Listing x={100} y={260} w={1320} s={28} code={`fun leafcount(leaf) = 1\n  | leafcount(nonleaf(s,t)) = leafcount(s) + leafcount(t)`}
        o={S.ease('count', 12)} hl={[{at: W('leaf-count'), a: 1, b: 1, c: C.teal, until: W('leaf-count', 1)}, {at: W('leaf-count', 1), a: 2, b: 2, c: C.violet, until: 'explicit'}]} />
      {!exp ? (
        <>
          {TREES.map((t, i) => {
            const D = depth(t);
            const start = rootT[i] - 12 * D;
            return (
              <MolTree key={i} t={t} cx={TX[i]} y={520} p={S.ease(W('leaf-count') - 10 + i * 4, 14)}
                countP={h => S.lin(start + 12 * h, 6)} hl={S.lin(rootT[i], 6)} />
            );
          })}
          <In at={fFive} d={4} x={100} y={820} w={1720} from="fade">
            <T s={28} w={600} c={C.dim}>each leaf counts 1; each nonleaf adds its two parts</T>
          </In>
          {TREES.map((t, i) => (
            <In key={'r' + i} at={rootT[i]} x={TX[i] - 60} y={890} w={120} from="pop">
              <T s={44} w={800} c={C.gold} mono center>{leaves(t)}</T>
            </In>
          ))}
        </>
      ) : (
        <>
          <In at="explicit" x={100} y={420} w={900} h={300} from="left">
            <div style={{boxSizing: 'border-box', width: '100%', height: '100%', borderRadius: 18, padding: '20px 26px', background: '#101833', border: `2px solid ${rgba(C.slate, 0.6)}`}}>
              <T s={24} w={800} c={C.dim} style={{letterSpacing: 2}}>WITHOUT PATTERNS: THREE STEPS</T>
              {[['is-leaf', 'isleaf(t)', 'test'], ['left', 'left(t)', 'extract'], ['right', 'right(t)', 'extract']].map(([w, code, what], i) => (
                <div key={w} style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 22, opacity: S.ease(W(w), 10)}}>
                  <div style={{width: 46, height: 46, borderRadius: 23, background: rgba(C.slate, 0.4), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 24, fontWeight: 800}}>{i + 1}</div>
                  <span style={{fontFamily: MONO, fontSize: 32, fontWeight: 700}}>{code}</span>
                  <span style={{fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim}}>{what}</span>
                </div>
              ))}
            </div>
          </In>
          <In at={W('test')} x={1060} y={420} w={760} h={300} from="right">
            <div style={{boxSizing: 'border-box', width: '100%', height: '100%', borderRadius: 18, padding: '20px 26px', background: rgba(C.teal, 0.08), border: `2px solid ${rgba(C.teal, 0.6)}`}}>
              <T s={24} w={800} c={C.teal} style={{letterSpacing: 2}}>WITH A PATTERN: ONE STEP</T>
              <div style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 22}}>
                <div style={{width: 46, height: 46, borderRadius: 23, background: rgba(C.teal, 0.4), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 24, fontWeight: 800}}>1</div>
                <span style={{fontFamily: MONO, fontSize: 32, fontWeight: 700}}>nonleaf(s,t)</span>
              </div>
              <T s={24} w={600} c={C.dim} style={{marginTop: 18}}>matches, then names both parts</T>
            </div>
          </In>
          <In at={fLeft2} x={100} y={790} w={900} from="up">
            <T s={28} w={700}>left and right: <span style={{color: C.amber}}>defined only for nonleaves</span></T>
          </In>
          <In at={fOnLeaf} x={1060} y={780} w={760} from="pop">
            <div style={{display: 'inline-block', padding: '8px 18px', borderRadius: 12, fontFamily: MONO, fontSize: 32, fontWeight: 800, color: C.red,
              border: `3px solid ${C.red}`, background: rgba(C.red, 0.12 + 0.25 * (1 - S.lin(fOnLeaf, 12)))}}>left(leaf)</div>
            <span style={{marginLeft: 18, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.red, opacity: S.lin(fRaise, 8)}}>exception at run time</span>
          </In>
        </>
      )}
    </>
  );
};

// ---------------------------------------------------------------- generic labelled tree (expressions)
type GN = {l: string; name?: string; k?: GN[]; ph?: boolean};
type GP = {x: number; y: number; n: GN; path: string; parent?: string};
const layG = (t: GN, x0: number, y0: number, dx: number, dy: number): GP[] => {
  const out: GP[] = []; let lx = 0;
  const go = (n: GN, lvl: number, path: string, parent?: string): number => {
    if (!n.k || !n.k.length) { out.push({x: x0 + lx * dx, y: y0 + lvl * dy, n, path, parent}); lx++; return out[out.length - 1].x; }
    const xs = n.k.map((c, i) => go(c, lvl + 1, path + i, path));
    const me = {x: (xs[0] + xs[xs.length - 1]) / 2, y: y0 + lvl * dy, n, path, parent};
    out.push(me);
    return me.x;
  };
  go(t, 0, 'r');
  return out;
};
const nLeaves = (t: GN): number => (!t.k || !t.k.length ? 1 : t.k.reduce((a, c) => a + nLeaves(c), 0));
/** An expression tree: open circles for leaves, filled for nonleaves; constructor names above nonleaves. */
const GTree: React.FC<{t: GN; cx: number; y: number; dx?: number; dy?: number; r?: number; show?: (p: string) => number; ring?: (p: string) => number; ringC?: string; o?: number}> =
  ({t, cx, y, dx = 120, dy = 110, r = 30, show = () => 1, ring = () => 0, ringC = C.gold, o = 1}) => {
    const nl = nLeaves(t);
    const ps = layG(t, cx - ((nl - 1) * dx) / 2, y, dx, dy);
    const at = (p: string) => ps.find(q => q.path === p)!;
    return (
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: o}} width={1920} height={1080}>
        {ps.filter(q => q.parent).map(q => {
          const pa = at(q.parent!);
          const sh = show(q.path);
          return <line key={'e' + q.path} x1={pa.x} y1={pa.y} x2={lerp(pa.x, q.x, sh)} y2={lerp(pa.y, q.y, sh)} stroke="#8fa0c4" strokeWidth={4} opacity={sh > 0 ? 1 : 0} />;
        })}
        {ps.map(q => {
          const sh = show(q.path);
          if (sh <= 0) return null;
          const leaf = !q.n.k || !q.n.k.length;
          const rg = ring(q.path);
          return (
            <g key={q.path} opacity={clamp01(sh * 1.5)}>
              {rg > 0 ? <circle cx={q.x} cy={q.y} r={r + 12} fill="none" stroke={ringC} strokeWidth={5} opacity={rg} /> : null}
              {q.n.ph ? (
                <>
                  <rect x={q.x - Math.max(70, q.n.l.length * 8 + 16)} y={q.y - r} width={2 * Math.max(70, q.n.l.length * 8 + 16)} height={2 * r} rx={12} fill="#2a2414" stroke={C.amber} strokeWidth={3} strokeDasharray="8 6" />
                  <text x={q.x} y={q.y + 9} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={800} fill={C.amber}>{q.n.l}</text>
                </>
              ) : leaf ? (
                <>
                  <circle cx={q.x} cy={q.y} r={r} fill="#0a0f1f" stroke={C.teal} strokeWidth={4} />
                  <text x={q.x} y={q.y + 10} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={800} fill={C.text}>{q.n.l}</text>
                </>
              ) : (
                <>
                  <circle cx={q.x} cy={q.y} r={r} fill={C.violet} stroke="#e6dcff" strokeWidth={3} />
                  <text x={q.x} y={q.y + 11} textAnchor="middle" fontFamily={MONO} fontSize={32} fontWeight={800} fill="#fff">{q.n.l}</text>
                  {q.n.name ? <text x={q.path.endsWith('0') ? q.x - r - 8 : q.x + r + 8} y={q.y - r + 4} textAnchor={q.path.endsWith('0') ? 'end' : 'start'} fontFamily={MONO} fontSize={22} fontWeight={700} fill={C.dim}>{q.n.name}</text> : null}
                </>
              )}
            </g>
          );
        })}
      </svg>
    );
  };

// ---------------------------------------------------------------- S0503 Symbolic differentiation
const E_IN: GN = {l: '*', name: 'product', k: [{l: 'v'}, {l: '+', name: 'sum', k: [{l: 'u'}, {l: 'v'}]}]};
export const S0503: React.FC = () => {
  const S = useS();
  const W = useW();
  const panel = S.on('panel');
  const both = S.on('both');
  // the walk: each node of the input visits the rules panel
  const w0 = W('product', 2) + 10; // "a product gives …"
  const steps = [
    {f: w0, node: 'r', row: 4},
    {f: w0 + 60, node: 'r0', row: 1},
    {f: w0 + 110, node: 'r1', row: 3},
    {f: w0 + 150, node: 'r10', row: 2},
    {f: w0 + 185, node: 'r11', row: 1},
  ];
  let cur = -1;
  steps.forEach((st, i) => { if (S.f >= st.f) cur = i; });
  const stepP = (i: number) => (cur >= i ? S.lin(steps[i].f, 10) : 0);
  const visiting = cur >= 0 && S.f < steps[cur].f + 40 ? steps[cur] : null;
  // output tree evolves
  const dvv: GN = cur >= 1 ? {l: '1'} : {l: 'd v v', ph: true};
  const dvs: GN = cur >= 2 ? {l: '+', name: 'sum', k: [cur >= 3 ? {l: '0'} : {l: 'd v u', ph: true}, cur >= 4 ? {l: '1'} : {l: 'd v v', ph: true}]} : {l: 'd v (u+v)', ph: true};
  const OUT: GN = {l: '+', name: 'sum', k: [
    {l: '*', name: 'product', k: [dvv, {l: '+', name: 'sum', k: [{l: 'u'}, {l: 'v'}]}]},
    {l: '*', name: 'product', k: [{l: 'v'}, dvs]},
  ]};
  const rows: [string, string, string, number][] = [
    ['constant _', 'zero', 'constant', W('constant', 1)],
    ['variable x', 'one', 'variable', W('variable', 1)],
    ['other variable', 'zero', 'other', W('other')],
    ['sum(e1, e2)', 'sum(d x e1, d x e2)', 'sum', W('sum', 3)],
    ['product(e1, e2)', 'sum(product(d x e1, e2), product(e1, d x e2))', 'product', W('product', 2)],
  ];
  const shrink = S.ease('panel', 24);
  const tcx = lerp(1300, 300, shrink), ty = lerp(520, 330, shrink), tdx = lerp(150, 110, shrink), tdy = lerp(130, 100, shrink);
  const inShow = (p: string) => S.ease(W('product', 1) + (p.length - 1) * 10, 12);
  return (
    <>
      <H color={C.teal}>Symbolic differentiation</H>
      {!both ? (
        <>
          {!panel ? (
            <>
              <Listing x={100} y={260} w={760} s={28} code={`datatype expr =\n    constant of int\n  | variable of string\n  | sum of expr * expr\n  | product of expr * expr`}
                o={S.ease('tree', 12)} hl={[{at: W('constant'), a: 2, b: 2, c: C.teal}, {at: W('variable'), a: 3, b: 3, c: C.teal}, {at: W('sum'), a: 4, b: 4, c: C.violet}, {at: W('product'), a: 5, b: 5, c: C.violet, until: W('product', 1)}]} />
              <In at={W('product', 1)} x={940} y={270} w={880} from="fade">
                <T s={28} w={700} mono>product(variable "v",</T>
                <T s={28} w={700} mono>{'        sum(variable "u", variable "v"))'}</T>
              </In>
              <In at={W('stands')} x={1050} y={860} w={600} from="up">
                <T s={44} w={800} mono center c={C.gold}>v * (u + v)</T>
              </In>
            </>
          ) : null}
          <GTree t={E_IN} cx={tcx} y={ty} dx={tdx} dy={tdy} show={inShow} ring={p => (visiting && visiting.node === p ? S.lin(visiting.f, 6) : 0)} />
          {panel ? (
            <>
              <In at="panel" d={4} x={130} y={620} w={400} from="fade">
                <T s={26} w={700} c={C.dim}>d v (v * (u + v))</T>
              </In>
              <div style={{position: 'absolute', left: 620, top: 260, width: 1200, opacity: S.ease('panel', 12)}}>
                <T s={22} w={800} c={C.dim} style={{letterSpacing: 2, marginBottom: 8}}>THE RULES: d x e</T>
                {rows.map(([lhs, rhs, , f], i) => {
                  const lit = visiting && visiting.row === i ? S.lin(visiting.f, 6) : 0;
                  return (
                    <div key={i} style={{display: 'flex', alignItems: 'center', height: 54, marginBottom: 6, borderRadius: 10, padding: '0 16px', opacity: S.ease(f - 4, 10),
                      background: lit ? rgba(C.gold, 0.2 * lit) : '#101833', border: `2px solid ${lit ? rgba(C.gold, lit) : rgba(C.slate, 0.4)}`, fontFamily: MONO, fontSize: i === 4 ? 23 : 26, fontWeight: 700, whiteSpace: 'nowrap'}}>
                      <span style={{width: i === 4 ? 230 : 260, flexShrink: 0}}>{lhs}</span>
                      <span style={{color: C.dim, margin: '0 14px'}}>→</span>
                      <span style={{color: lit ? C.gold : C.text}}>{rhs}</span>
                    </div>
                  );
                })}
              </div>
              {cur >= 0 ? (
                <GTree t={OUT} cx={1080} y={680} dx={150} dy={100} r={28} show={p => stepP(0) * (p.length <= 3 ? 1 : 1)} />
              ) : null}
              <In at={w0} d={2} x={100} y={960} w={500} from="fade">
                <T s={24} w={700} c={C.dim}>with x = v</T>
              </In>
            </>
          ) : null}
        </>
      ) : (
        <>
          <In at="both" x={100} y={300} w={1720} from="fade">
            <div style={{fontFamily: MONO, fontSize: 40, fontWeight: 800, whiteSpace: 'nowrap', textAlign: 'center'}}>
              d x <span style={{padding: '2px 8px', borderRadius: 10, border: `3px solid ${rgba(C.teal, S.lin(W('left'), 8))}`, background: rgba(C.teal, 0.15 * S.lin(W('left'), 8))}}>(sum(e1, e2))</span>
              {'  =  '}
              <span style={{padding: '2px 8px', borderRadius: 10, border: `3px solid ${rgba(C.gold, S.lin(W('right'), 8))}`, background: rgba(C.gold, 0.15 * S.lin(W('right'), 8))}}>sum(d x e1, d x e2)</span>
            </div>
          </In>
          <In at={W('left')} x={140} y={460} w={760} from="left">
            <T s={30} w={800} c={C.teal}>on the left of =: takes an expression apart</T>
          </In>
          <GTree t={{l: '+', name: 'sum', k: [{l: 'e1'}, {l: 'e2'}]}} cx={480} y={600} dx={240} dy={150} r={36}
            show={p => (p === 'r' ? S.ease(W('left'), 10) : S.ease(W('apart'), 14))} />
          <In at={W('right')} x={1020} y={460} w={800} from="right">
            <T s={30} w={800} c={C.gold}>on the right: builds the result</T>
          </In>
          <GTree t={{l: '+', name: 'sum', k: [{l: "e1'"}, {l: "e2'"}]}} cx={1420} y={600} dx={240} dy={150} r={36}
            show={p => (p === 'r' ? S.ease(W('build'), 12) : S.ease(W('right'), 10))} />
          <In at={W('apart')} x={140} y={880} w={760} from="fade"><T s={24} w={600} c={C.dim}>a pattern: matches a sum and names e1, e2</T></In>
          <In at={W('build')} x={1020} y={880} w={800} from="fade"><T s={24} w={600} c={C.dim}>a constructor call: makes a new sum node</T></In>
        </>
      )}
    </>
  );
};

// ---------------------------------------------------------------- S0504 Polymorphic datatypes
/** A two-pocket pouch: a value pocket and a rest pocket. Empty (Nil) when pockets is false. */
const Pouch: React.FC<{x: number; y: number; w?: number; h?: number; empty?: boolean; label: string; valLab?: React.ReactNode; restLab?: React.ReactNode; val?: React.ReactNode; rest?: React.ReactNode; o?: number; glowV?: number; glowR?: number}> =
  ({x, y, w = 560, h = 260, empty, label, valLab, restLab, val, rest, o = 1, glowV = 0, glowR = 0}) => (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: '26px 26px 70px 70px', background: 'linear-gradient(180deg, #a5865c, #7d6140)', border: '4px solid #5b4228', boxShadow: '0 14px 30px rgba(0,0,0,0.45)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 10, textAlign: 'center', fontFamily: MONO, fontSize: 28, fontWeight: 800, color: '#f4ecd6'}}>{label}</div>
      {empty ? null : (
        <>
          <div style={{position: 'absolute', left: w * 0.06, top: 56, width: w * 0.34, height: h - 110, borderRadius: 18, border: `3px dashed ${glowV ? rgba(C.gold, 0.4 + 0.6 * glowV) : '#f4ecd6'}`, background: glowV ? rgba(C.gold, 0.2 * glowV) : 'rgba(0,0,0,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 48, fontWeight: 800, color: '#fff'}}>{val}</div>
          <div style={{position: 'absolute', left: w * 0.44, top: 56, width: w * 0.5, height: h - 110, borderRadius: 18, border: `3px dashed ${glowR ? rgba(C.gold, 0.4 + 0.6 * glowR) : '#f4ecd6'}`, background: glowR ? rgba(C.gold, 0.2 * glowR) : 'rgba(0,0,0,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{rest}</div>
          <div style={{position: 'absolute', left: w * 0.06, width: w * 0.34, top: h - 46, textAlign: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 800, color: '#f4ecd6'}}>{valLab}</div>
          <div style={{position: 'absolute', left: w * 0.44, width: w * 0.5, top: h - 46, textAlign: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 800, color: '#f4ecd6'}}>{restLab}</div>
        </>
      )}
    </div>
  );
export const S0504: React.FC = () => {
  const S = useS();
  const W = useW();
  const one = S.on('one');
  const fNil2 = W('nil', 1), fCons2 = W('cons', 1), fInt = W('int');
  const intSwap = S.lin(fInt, 10);
  return (
    <>
      <H color={C.teal}>Polymorphic datatypes</H>
      <Listing x={100} y={260} w={1100} s={30} code={`datatype 'a List = Nil | Cons of 'a * 'a List`} o={S.ease(W('data'), 12)}
        hl={[{at: W('nil'), a: 1, b: 1, c: C.teal}]} />
      {!one ? (
        <>
          <Pouch x={200} y={420} label="Cons" valLab="'a" restLab="'a List" o={S.ease(W('cons') - 4, 12)} glowV={S.lin(W('value'), 8)} glowR={S.lin(W('list', 4), 8)} />
          <In at={W('cons')} d={6} x={200} y={700} w={560} from="fade"><T s={26} w={600} c={C.dim} center>a value, and the rest of the list</T></In>
          <Pouch x={1000} y={480} w={300} h={200} empty label="Nil" o={S.ease(fNil2 - 4, 12)} />
          <In at={fNil2} d={4} x={1000} y={700} w={300} from="fade"><T s={26} w={700} mono center>Nil : 'a List</T></In>
          <In at={W('operator')} x={100} y={800} w={1720} from="fade">
            <T s={28} w={700}><span style={{fontFamily: MONO}}>List</span> is a type operator: <span style={{fontFamily: MONO, color: C.violet}}>int List</span>, <span style={{fontFamily: MONO, color: C.violet}}>string List</span>, …</T>
          </In>
          <In at={fCons2} x={1380} y={480} w={440} from="fade"><T s={26} w={600} c={C.dim}>Cons takes a value and a list</T></In>
        </>
      ) : (
        <>
          <Pouch x={560} y={400} w={800} h={340} label="Cons" val={<span style={{opacity: S.lin('one', 10, 14)}}>1</span>}
            valLab={<span style={{color: intSwap > 0.5 ? C.gold : '#f4ecd6'}}>{intSwap > 0.5 ? 'int' : "'a"}</span>} restLab="int List" o={S.ease('one', 10)}
            rest={<div style={{position: 'relative', width: 230, height: 150, opacity: S.lin(W('nil', 2), 10)}}><Pouch x={0} y={0} w={230} h={150} empty label="Nil" /></div>} />
          <Listing x={560} y={800} w={800} s={30} code={`Cons(1, Nil);\n> val it = Cons (1,Nil) : int List`} o={S.ease(W('replies'), 12)} />
        </>
      )}
    </>
  );
};
