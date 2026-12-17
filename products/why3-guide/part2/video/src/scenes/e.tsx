// Chapter 2, second half: the invariant, provers, the unused precondition, auto-dereference (S0206-S0210).
import React from 'react';
import {C, FONT, MONO, In, T, H, Svg, rgba, useS, interpolate, CL} from '../kit';
import {W, Code, Illus, GoalChip} from '../series';
import {Lbl, codeGeo, MonoAt, Cup, lerp, clamp01} from './_m';
import {MS_TRACE, NEG_A, NEG_TRACE, NEG_SUM, NEG_MAX} from '../model';

// ---------------------------------------------------------------- S0206 The invariant
const FULL_A = `module MaxAndSum
  use int.Int
  use ref.Ref
  use array.Array
  let max_sum (a: array int) (n: int) : (int, int)
    requires { n = length a }
    requires { forall i. 0 <= i < n -> a[i] >= 0 }
    returns  { sum, max -> sum <= n * max }
  = let sum = ref 0 in
    let max = ref 0 in
    for i = 0 to n - 1 do
      invariant { !sum <= i * !max }`;
const FULL_B = `      if !max < a[i] then max := a[i];
      sum := !sum + a[i]
    done;
    !sum, !max
end`;
const U2 = 30, CB = 860;
export const S0206: React.FC = () => {
  const S = useS();
  const e0 = S.at('each'), L = (S.at('reached') - e0) / 3;
  const r = [e0 + 4, e0 + L, e0 + 2 * L, S.at('reached')].filter(t => S.f >= t).length;
  const [, sum, max] = MS_TRACE[r];
  const page = S.ease('novariant', 18, 40);
  const hl = S.on('reached', 60) ? [11, 12] : [12];
  const fillE = (k: number) => S.ease(k === 3 ? 'reached' : 'each', 16, k === 3 ? 0 : 4 + k * L);
  return (
    <>
      <H color={C.blue}>The invariant</H>
      <div style={{position: 'absolute', left: 100, top: 250, opacity: 1 - page, transform: `translateY(${-page * 40}px)`}}>
        <Code code={FULL_A} size={24} hl={hl} hlColor={W.proved} w={830} />
      </div>
      {page > 0 ? (
        <div style={{position: 'absolute', left: 100, top: 250, opacity: page, transform: `translateY(${(1 - page) * 40}px)`}}>
          <Code code={FULL_B} size={24} w={830} tag="continued" />
        </div>
      ) : null}
      {S.on('fact') && page < 1 ? <div style={{position: 'absolute', left: 100 - 6, top: codeGeo(100, 250, 24).lineY(12) - 4, width: 842, height: 42, borderRadius: 8, boxShadow: `0 0 24px ${rgba(W.proved, 0.7)}`, opacity: Math.sin(Math.PI * S.lin('fact', 30)) * (1 - page)}} /> : null}
      <In at="novariant" x={100} y={720} w={830}>
        <div style={{display: 'flex', gap: 12, alignItems: 'center', fontFamily: FONT, fontSize: 28, color: C.text}}>
          <span style={{fontFamily: MONO, fontWeight: 700, color: W.kw}}>for</span> loops always end: no <span style={{fontFamily: MONO, color: W.spec, fontWeight: 700}}>variant</span> needed
        </div>
      </In>
      {/* the cups, called back */}
      {S.on('before') ? (
        <Svg>
          <line x1={1000} y1={CB} x2={1800} y2={CB} stroke={C.line} strokeWidth={4} />
          {[0, 1, 2, 3].map(k => {
            if (k >= r) return null;
            const filled = clamp01((sum - k * max) / max) * max * U2;
            return <g key={k} opacity={fillE(k)}><Cup x={1020 + k * 190} base={CB} w={150} h={max * U2} fill={filled} label={`${max}`} /></g>;
          })}
        </Svg>
      ) : null}
      <Lbl at="before" x={1000} y={300} w={820} s={40} c={C.text} wt={800}>{S.on('reached') ? 'sum ≤ n × max' : 'sum ≤ i × max'}</Lbl>
      {S.on('before') ? (
        <div style={{position: 'absolute', left: 1000, top: 370, fontFamily: MONO, fontSize: 30, color: C.dim, opacity: S.lin('before', 10)}}>
          {`i = ${r}: sum ${sum} ≤ ${r} × ${max} = ${r * max}`}
        </div>
      ) : null}
      <Lbl at="before" d={10} x={1000} y={920} w={820} s={26} c={C.dim}>{r === 0 ? 'before the loop: no cups, nothing to pour' : 'one cup per round, as tall as max so far'}</Lbl>
      <Illus x={1606} y={250} at="before" />
    </>
  );
};

// ---------------------------------------------------------------- S0207 One condition, two provers
const VC = `forall sum max i. 0 <= i < n ->
  sum <= i * max -> ...
  sum + a[i] <= (i + 1) * max1`;
const VG = codeGeo(100, 290, 32, true);
export const S0207: React.FC = () => {
  const S = useS();
  const pulse = S.on('nonlin') ? 1 + 0.12 * Math.sin(Math.PI * S.lin('nonlin', 16)) : 1;
  const widen = S.ease('all', 24);
  return (
    <>
      <H color={C.blue}>One condition, two provers</H>
      <Code code={VC} size={32} title="the one VC for max_sum, abridged" tag="illustration" w={1000} style={{position: 'absolute', left: 100, top: 290}} />
      {S.on('nonlin') ? (
        <div style={{position: 'absolute', left: VG.colX(9) - 6, top: VG.lineY(2), width: VG.cw * 7 + 12, height: VG.lh, borderRadius: 8, background: rgba(C.amber, 0.25), border: `3px solid ${C.amber}`,
          transform: `scale(${pulse})`, opacity: S.lin('nonlin', 10)}} />
      ) : null}
      <Lbl at="nonlin" d={8} x={VG.colX(9) - 6} y={VG.lineY(3) + 78} w={700} s={28} c={C.amber}>two unknowns multiplied: non-linear</Lbl>
      {S.on('fail') ? (
        <div style={{position: 'absolute', left: 1220, top: 310, display: 'flex', flexDirection: 'column', gap: 34, opacity: S.lin('fail', 10)}}>
          {[['prover A', 'unknown'], ['CVC4 (now cvc5)', 'proved']].map(([p, st], k) => (
            <div key={p}>
              <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.dim, marginBottom: 8}}>{p}</div>
              <GoalChip name="max_sum" status={st as any} from="pending" at={S.at('fail', 14 + k * 26)} size={34} word />
            </div>
          ))}
        </div>
      ) : null}
      {S.on('run') ? (
        <div style={{position: 'absolute', left: 100, top: 700, width: lerp(620, 1720, widen), height: 120, borderRadius: 18, border: `3px solid ${widen > 0 ? W.proved : C.teal}`, background: rgba(widen > 0 ? W.proved : C.teal, 0.1),
          opacity: S.lin('run', 10), display: 'flex', alignItems: 'center', padding: '0 28px', boxSizing: 'border-box', gap: 24, overflow: 'hidden'}}>
          <span style={{fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.text, whiteSpace: 'nowrap', opacity: 1 - widen}}>[3, 7, 2, 5] → (17, 7)</span>
          <span style={{fontFamily: FONT, fontSize: 40, color: C.teal, opacity: (1 - widen) * S.lin('run', 10, 14)}}>✓</span>
          <span style={{fontFamily: FONT, fontSize: 34, fontWeight: 800, color: W.proved, opacity: widen, whiteSpace: 'nowrap', marginLeft: -300 * (1 - widen)}}>every array: the proof</span>
        </div>
      ) : null}
      <Lbl at="run" d={20} x={100} y={840} w={620} s={26} c={C.dim} out="all">a test: one input</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0208 A precondition the proof never uses
const CONTRACT3 = `let max_sum (a: array int) (n: int) : (int, int)
  requires { n = length a }
  requires { forall i. 0 <= i < n -> a[i] >= 0 }
  returns  { sum, max -> sum <= n * max }`;
const PX = 1280, DATUM = 690, GU = 40;
const gy = (v: number) => DATUM - v * GU;
export const S0208: React.FC = () => {
  const S = useS();
  const t0 = S.at('max');
  const markIn = (k: number) => interpolate(S.f, [t0 + k * 24, t0 + k * 24 + 10], [0, 1], CL);
  // the collar follows max through the loop: it climbs when a mark passes it
  const collar = NEG_TRACE.slice(1).reduce((y, [, , m], k) => lerp(y, gy(m), S.ease('max', 14, k * 24 + 8)), gy(0));
  const lift = (k: number) => S.ease('ntimes', 16, k * 12);
  const CG = codeGeo(100, 290, 24);
  return (
    <>
      <H color={C.blue}>A precondition the proof never uses</H>
      <Code code={CONTRACT3} size={24} hl={S.on('second') ? [1, 2, 4] : []} hlColor={C.panel} dimOthers w={830} style={{position: 'absolute', left: 100, top: 290}} />
      {S.on('second') ? <div style={{position: 'absolute', left: 100 + 2 + 26 + 13 * 14.4, top: CG.lineY(3) + CG.lh / 2 - 1, width: 34 * 14.4, height: 3, background: C.dim, opacity: S.lin('second', 12)}} /> : null}
      <In at="second" d={6} x={100} y={CG.lineY(5) + 20} w={830}>
        <div style={{display: 'flex', gap: 14, alignItems: 'center'}}>
          <span style={{padding: '4px 14px', borderRadius: 999, background: rgba(C.amber, 0.15), border: `2px solid ${C.amber}`, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.amber}}>never used</span>
          <span style={{fontFamily: FONT, fontSize: 24, fontStyle: 'italic', color: C.dim}}>checked</span>
        </div>
      </In>
      <Lbl at="max" d={20} x={100} y={620} w={830} s={28} c={C.text}>max starts at 0 and only grows, so it ends ≥ every element</Lbl>
      <Svg>
        <g opacity={S.lin('second', 12, 10)}>
          <rect x={PX - 10} y={300} width={20} height={640} rx={6} fill={C.slate} />
          {[-6, -4, -2, 0, 2, 4, 6, 8].map(v => <g key={v}><line x1={PX - 26} y1={gy(v)} x2={PX - 10} y2={gy(v)} stroke={C.dim} strokeWidth={3} /><text x={PX - 36} y={gy(v) + 9} textAnchor="end" fill={C.dim} fontFamily={MONO} fontSize={24}>{v}</text></g>)}
          <line x1={PX - 120} y1={DATUM} x2={PX + 100} y2={DATUM} stroke={C.teal} strokeWidth={3} strokeDasharray="10 8" />
        </g>
        {NEG_A.map((v, k) => {
          const y = lerp(gy(v), collar, lift(k));
          return (
            <g key={k} opacity={markIn(k)}>
              <line x1={PX + 10} y1={y} x2={PX + 90} y2={y} stroke={v < 0 ? C.red : C.blue} strokeWidth={6} strokeLinecap="round" />
              <text x={PX + 110} y={gy(v) + 9} fill={C.text} opacity={1 - 0.55 * lift(k)} fontFamily={MONO} fontSize={26} fontWeight={700}>{`a[${k}] = ${v}`.replace('-', '−')}</text>
            </g>
          );
        })}
        {S.on('max') ? (
          <g opacity={S.lin('max', 10)}>
            <rect x={PX - 30} y={collar - 12} width={60} height={24} rx={8} fill={W.proved} />
            <text x={PX - 44} y={collar - 22} textAnchor="end" fill={W.proved} fontFamily={MONO} fontSize={28} fontWeight={700}>max</text>
          </g>
        ) : null}
      </Svg>
      <Lbl at="ntimes" d={50} x={1000} y={960} w={820} s={30} c={W.proved} wt={700}>{`sum = ${NEG_SUM} ≤ 4 × ${NEG_MAX} = ${4 * NEG_MAX}`}</Lbl>
      <Illus x={PX + 160} y={290} at="second" d={10} />
    </>
  );
};

// ---------------------------------------------------------------- S0209 Dropping the bangs
type Seg = {t: string; rm?: string; add?: string; d?: number; swap?: [string, string]; bang?: boolean};
const L = (...s: (string | Seg)[]) => s.map(x => (typeof x === 'string' ? {t: x} : x));
const bang = (d: number): Seg => ({t: '!', rm: 'nobang', d, bang: true});
const LINES: Seg[][] = [
  L('let max_sum (a: array int) (n: int) : (', {t: 'sum: ', add: 'named'}, 'int, ', {t: 'max: ', add: 'named', d: 6}, 'int)'),
  L('= let ', {t: 'ref ', add: 'letref'}, 'sum = ', {t: 'ref ', rm: 'letref'}, '0 in'),
  L('  let ', {t: 'ref ', add: 'letref', d: 8}, 'max = ', {t: 'ref ', rm: 'letref', d: 8}, '0 in'),
  L('  for i = 0 to n - 1 do'),
  L('    invariant { ', bang(0), 'sum <= i * ', bang(6), 'max }'),
  L('    if ', bang(12), 'max < a[i] then max ', {t: ':=', swap: [':=', '<-'], add: 'arrow'}, ' a[i];'),
  L('    sum ', {t: ':=', swap: [':=', '<-'], add: 'arrow', d: 8}, ' ', bang(18), 'sum + a[i]'),
  L('  done;'),
  L('  ', bang(24), 'sum, ', bang(30), 'max'),
];
const KW2 = new Set(['let', 'in', 'for', 'to', 'do', 'done', 'if', 'then', 'ref']);
const paint2 = (t: string) => t.split(/([A-Za-z_]+|\d+)/).map((w, i) => !w ? null : <span key={i} style={{color: w === 'invariant' ? W.spec : KW2.has(w) ? W.kw : /^\d/.test(w) ? W.num : C.text, fontWeight: KW2.has(w) || w === 'invariant' ? 700 : 400}}>{w}</span>);
const DS = 30, DX = 100, DY = 280;
const DG = codeGeo(DX, DY, DS);
export const S0209: React.FC = () => {
  const S = useS();
  const ZW = '​';
  return (
    <>
      <H color={C.blue}>Dropping the bangs</H>
      <Code code={Array(9).fill(ZW).join('\n')} size={DS} w={1240} style={{position: 'absolute', left: DX, top: DY}} />
      {LINES.map((segs, n) => {
        let col = 0;
        return (
          <React.Fragment key={n}>
            {segs.map((sg, k) => {
              const len = sg.t.length;
              let w = 1, o = 1, puff = 0;
              if (sg.rm) { const e = S.ease(sg.rm, 14, sg.d ?? 0); w = 1 - e; o = 1 - e; puff = sg.bang ? e : 0; }
              if (sg.add && !sg.swap) { const e = S.ease(sg.add, 14, sg.d ?? 0); w = e; o = e; }
              const x = DG.colX(col);
              col += len * w;
              if (sg.swap) {
                const e = S.ease(sg.add!, 14, sg.d ?? 0);
                return (
                  <React.Fragment key={k}>
                    <MonoAt x={x} y={DG.lineY(n + 1) - 10 * e} s={DS} o={1 - e} c={C.text}>{sg.swap[0]}</MonoAt>
                    <MonoAt x={x} y={DG.lineY(n + 1) + 10 * (1 - e)} s={DS} o={e} c={C.gold}>{sg.swap[1]}</MonoAt>
                  </React.Fragment>
                );
              }
              return (
                <React.Fragment key={k}>
                  {o > 0.01 ? <MonoAt x={x} y={DG.lineY(n + 1)} s={DS} o={o} c={sg.add ? C.gold : C.text}>{sg.bang ? <span style={{color: C.amber, fontWeight: 700}}>!</span> : sg.add ? <span style={{color: C.gold, fontWeight: 700}}>{sg.t}</span> : paint2(sg.t)}</MonoAt> : null}
                  {puff > 0 && puff < 1 ? <MonoAt x={x} y={DG.lineY(n + 1) - 70 * puff} s={DS * (1 + puff)} o={1 - puff} c={C.amber} style={{fontWeight: 700, filter: `blur(${puff * 3}px)`}}>!</MonoAt> : null}
                </React.Fragment>
              );
            })}
          </React.Fragment>
        );
      })}
      <In at="named" d={40} x={DX} y={DY + 9 * DS * 1.38 + 70} w={1240}>
        <div style={{display: 'inline-block', padding: '10px 20px', borderRadius: 14, border: `2px solid ${C.line}`, background: C.panel, fontFamily: FONT, fontSize: 28, color: C.text}}>
          <span>the contract, <span style={{fontFamily: MONO, color: W.spec, fontWeight: 700}}>requires</span> and <span style={{fontFamily: MONO, color: W.spec, fontWeight: 700}}>returns</span>, is unchanged</span>
        </div>
      </In>
      <Lbl at="letref" d={10} x={1400} y={DG.lineY(2) - 4} w={420} s={26} c={C.gold}>let ref sum = 0</Lbl>
      <Lbl at="letref" d={30} x={1400} y={DG.lineY(2) + 36} w={420} s={26} c={C.dim}>sum now stands for its value</Lbl>
      <Lbl at="arrow" d={10} x={1400} y={DG.lineY(6) - 4} w={420} s={26} c={C.gold}>{'<- replaces :='}</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0210 Only notation
const ROWS: [string, string, string, number][] = [
  ['let ref x = ...', 'let &x = ref ...', 'stands', 0],
  ['let &x = ... in', 'let (x: ref ...) = ... in', 'stands', 50],
  ['f x', 'f x.contents', 'use', 0],
  ['x <- ...', 'x.contents <- ...', 'gets', 0],
  ['match e with (x,&y) -> y end', 'match e with (x,(y: ref ...)) -> y.contents end', 'gets', 50],
  ['let incr (&x: ref int) = x <- x + 1', 'let incr (x: ref int) = x.contents <- x.contents + 1', 'param', 0],
  ['let incr (ref x: int) ...', 'let incr (&x: ref int) ...', 'param', 50],
  ['g &x (caller)', 'g x', 'caller', 0],
];
const RY = 300, RH = 54, LCX = 120, RCX = 860, RCW = 960;
export const S0210: React.FC = () => {
  const S = useS();
  const imp = S.ease('noimport', 16);
  return (
    <>
      <H color={C.blue}>Only notation</H>
      <div style={{position: 'absolute', left: LCX, top: RY - 46, fontFamily: FONT, fontSize: 24, fontWeight: 800, letterSpacing: 2, color: C.dim}}>AUTO-DEREFERENCE</div>
      <div style={{position: 'absolute', left: RCX, top: RY - 46, fontFamily: FONT, fontSize: 24, fontWeight: 800, letterSpacing: 2, color: C.dim}}>STANDS FOR</div>
      {ROWS.map(([l, r, k, d], n) => {
        const p = S.ease(k, 22, d);
        const on = S.on(k, d);
        const bar = RCX - 14 + p * (RCW + 10);
        const greyed = n < 4 ? imp : 0;
        return (
          <React.Fragment key={n}>
            <div style={{position: 'absolute', left: 100, top: RY + n * RH, width: 1720, height: RH - 6, borderRadius: 10, background: on ? rgba(C.blue, 0.08) : rgba(C.panel, 0.6), border: `2px solid ${on ? rgba(C.blue, 0.5) : C.line}`}} />
            <MonoAt x={LCX} y={RY + n * RH + 4} s={26} c={C.text} o={(on ? 1 : 0.5) * (1 - 0.6 * greyed)}>{l}</MonoAt>
            <div style={{position: 'absolute', left: RCX, top: RY + n * RH + 4, clipPath: `inset(0 ${(1 - p) * 100}% 0 0)`}}>
              <div style={{fontFamily: MONO, fontSize: 26, lineHeight: 1.38, whiteSpace: 'pre', color: C.teal}}>{r}</div>
            </div>
            {on && p < 1 ? <div style={{position: 'absolute', left: bar, top: RY + n * RH - 4, width: 8, height: RH + 2, borderRadius: 4, background: C.gold, boxShadow: `0 0 14px ${C.gold}`}} /> : null}
          </React.Fragment>
        );
      })}
      <In at="logic" x={100} y={760} w={960}>
        <div style={{padding: '14px 22px', borderRadius: 14, border: `2px solid ${C.line}`, background: C.panel, fontFamily: FONT, fontSize: 26, color: C.text, lineHeight: 1.35}}>
          Works in logic; can't be introduced inside a logical term; allowed at top level too.
          {S.on('caller') ? <div style={{marginTop: 6, color: C.gold, opacity: S.lin('caller', 10)}}><span style={{fontFamily: MONO}}>&amp;</span> at a call goes only on a variable.</div> : null}
          {S.on('param') ? <div style={{marginTop: 6, color: C.dim, fontSize: 24, opacity: S.lin('param', 10, 30)}}>Such parameters keep the argument from being dereferenced in logic; pure logical symbols can't take them.</div> : null}
        </div>
      </In>
      {S.on('noimport') ? (
        <div style={{position: 'absolute', left: 1100, top: 760, width: 720, opacity: S.lin('noimport', 10), color: C.text}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14}}>
            <span style={{flex: 'none', whiteSpace: 'nowrap', padding: '6px 14px', borderRadius: 10, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.dim, background: rgba(C.slate, 0.1), border: `2px dashed ${C.dim}`, textDecoration: 'line-through'}}>use ref.Ref</span>
            <span style={{fontFamily: FONT, fontSize: 26, color: C.dim}}>not needed for <span style={{fontFamily: MONO}}>let ref</span>, <span style={{fontFamily: MONO}}>&amp;x</span>, <span style={{fontFamily: MONO}}>{'<-'}</span></span>
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
            <span style={{flex: 'none', whiteSpace: 'nowrap', padding: '6px 14px', borderRadius: 10, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.bg, background: C.gold}}>use ref.Ref</span>
            <span style={{fontFamily: FONT, fontSize: 26, color: C.text}}>needed for <span style={{fontFamily: MONO}}>!</span>, <span style={{fontFamily: MONO, textDecoration: S.on('fully') ? 'line-through' : 'none', textDecorationColor: C.red, textDecorationThickness: 3}}>:=</span>{S.on('fully') ? <span style={{fontFamily: MONO, color: C.gold, opacity: S.lin('fully', 10)}}>{' → <-'}</span> : null}, the <span style={{fontFamily: MONO}}>ref</span> type, <span style={{fontFamily: MONO}}>contents</span></span>
          </div>
        </div>
      ) : null}
      <Illus x={1606} y={RY - 50} at="stands" />
    </>
  );
};
