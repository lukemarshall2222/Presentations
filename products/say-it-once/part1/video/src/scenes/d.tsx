// Errors that say why: Except splits out of none, a lookup that explains itself, the same nesting (speckle) and andThen
// on the coupling tagged Except String, ok and fail beside the Option version, and the pause where the strip tears (tear).
import React from 'react';
import {speckle} from '@remotion/effects/speckle';
import {tear} from '@remotion/effects/tear';
import {C, FONT, MONO, H, Svg, useS, rgba, Ring} from '../kit';
import {LeanCard, Info, leanGeom, paintLean} from '../lean';
import {Fx, Illus, Lab, Question, useGapDim} from '../motifs';
import {Coupling, Ctor} from '../coupling';
import {codeW, codeH, VChip, Probe, Sketch, cl01, lerp, smooth} from '../world';
import {EXCEPT_DEF, SKETCH_TRY, SKETCH_JAVA, GET, PLANTS, GET_EVALS, GET_OUT, FTFS_EXC_MATCH, ANDTHEN_EXC, OK_FAIL, GET_OKFAIL,
  INFIX_DECL, FT_INFIX, FT_EXC, FT_EXC_OUT, FTFS_EXC, FTFS_EXC_EVAL, FTFS_EXC_OUT} from '../code';

/** A constructor frame centred on (x, y). */
const CtorAt: React.FC<{x: number; y: number; o?: number; sc?: number} & React.ComponentProps<typeof Ctor>> = ({x, y, o = 1, sc = 1, ...p}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: o}}><Ctor {...p} /></div>
);

// ------------------------------------------------------------------ S0301 Except
const QF = {x: 960, y: 640, s: 60};
export const S0301: React.FC = () => {
  const S = useS();
  const inF = S.sp('why', 6);
  const q = S.on('what') ? S.sp('what') : 0;                      // the grey question mark drops into the none frame
  const qOut = S.on('instead') ? S.ease('instead', 10) : 0;
  const notes = S.on('know') ? S.ease('know', 12) * (1 - S.lin('throw', 10)) : 0;
  const note2 = S.on('know', 40) ? S.ease('know', 12, 40) * (1 - S.lin('throw', 10)) : 0;
  const sk = S.on('throw') ? S.sp('throw') * (1 - S.lin('instead', 10)) : 0;
  const strike = S.on('fit') ? S.ease('fit', 14) : 0;
  const chain = (i: number) => (S.on('fit', 40 + i * 26) ? S.ease('fit', 12, 40 + i * 26) * (1 - S.lin('instead', 10)) : 0);
  const split = S.on('either') ? smooth(S.lin('either', 22)) : 0;
  const errLit = S.on('err') ? S.ease('err', 10) * (1 - S.lin('okc', 10)) : 0;
  const okLit = S.on('okc') ? S.ease('okc', 10) * (1 - S.lin('java', 10)) : 0;
  const java = S.on('java') ? S.sp('java') : 0;
  const link = S.on('java', 16) ? S.ease('java', 18, 16) : 0;
  const s = QF.s;
  const errX = lerp(QF.x, 690, split), okX = lerp(QF.x, 1230, split);
  return (<>
    <H at="why">Except</H>
    {/* the none frame, with a slate slot that a question mark drops into; it splits into error and ok */}
    {split < 1 ? <div style={{position: 'absolute', left: QF.x, top: QF.y, transform: `translate(-50%, -50%) scale(${(0.8 + 0.2 * inF) * (1 - 0.15 * split)})`, opacity: Math.min(1, inF * 1.5) * (1 - split),
      display: 'flex', alignItems: 'center', gap: s * 0.36, borderRadius: s * 0.42, border: `${s * 0.1}px solid ${C.violet}`, background: `linear-gradient(180deg, ${rgba(C.violet, 0.2)}, ${rgba(C.violet, 0.08)})`,
      padding: `${s * 0.18}px ${s * 0.3}px ${s * 0.18}px ${s * 0.45}px`, boxShadow: '0 8px 20px rgba(0,0,0,0.35)'}}>
      <div style={{fontFamily: MONO, fontWeight: 700, fontSize: s, color: C.violet, lineHeight: 1.15}}>none</div>
      <div style={{width: s * 1.2 * Math.min(1, q * 1.4) * (1 - qOut), height: s * 1.25, overflow: 'visible', borderRadius: s * 0.28, border: q > 0 && qOut < 1 ? `${s * 0.06}px dashed ${rgba(C.slate, 0.8 * (1 - qOut))}` : undefined,
        display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: s, color: C.slate}}>
        <span style={{opacity: Math.min(1, q * 2) * (1 - qOut), transform: `translateY(${(1 - q) * -90}px)`}}>?</span>
      </div>
    </div> : null}
    {/* what you would want to know */}
    {notes > 0 ? <>
      <Svg><path d={`M640,442 Q760,560 ${QF.x + 60},${QF.y - 40}`} stroke={rgba(C.slate, 0.6 * notes)} strokeWidth={2.5} strokeDasharray="8 8" fill="none" />
        {note2 > 0 ? <path d={`M1290,442 Q1160,560 ${QF.x + 90},${QF.y - 40}`} stroke={rgba(C.slate, 0.6 * note2)} strokeWidth={2.5} strokeDasharray="8 8" fill="none" /> : null}</Svg>
      <Lab x={400} y={390} w={480} center s={32} c={C.slate} o={notes}>how long was the list?</Lab>
      <Lab x={1060} y={390} w={480} center s={32} c={C.slate} o={note2}>which index failed?</Lab>
    </> : null}
    {/* most languages: throw and catch, struck out; Lean evaluates step by step */}
    {sk > 0 ? <div style={{position: 'absolute', left: 0, top: 0, opacity: Math.min(1, sk * 1.5), transform: `translateY(${(1 - sk) * 30}px)`}}>
      <Sketch x={560} y={240} w={800} head="most languages" lines={[SKETCH_TRY]} s={36} dim={1 - 0.5 * strike} />
      {strike > 0 ? <Svg><line x1={590} y1={350} x2={590 + 740 * strike} y2={300} stroke={C.red} strokeWidth={6} strokeLinecap="round" /></Svg> : null}
    </div> : null}
    {chain(0) > 0 ? <>
      {[['2 + 3 * 4', 700], ['2 + 12', 960], ['14', 1180]].map(([t, x], i) => <VChip key={i} x={x as number} y={470} t={t} s={30} c={C.text} o={chain(i)} />)}
      <Svg>{[0, 1].map(i => <path key={i} d={`M${[820, 1050][i]},470 h${[60, 70][i]}`} stroke={rgba(C.blue, chain(i + 1))} strokeWidth={4} markerEnd="" fill="none" />)}
        {[0, 1].map(i => <path key={`h${i}`} d={`M${[880, 1120][i] - 12},460 l12,10 l-12,10`} stroke={rgba(C.blue, chain(i + 1))} strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />)}</Svg>
      <Lab x={1290} y={452} s={26} c={C.blue} o={chain(2)}>step by step</Lab>
      <Illus x={420} y={452} o={chain(0)} />
    </> : null}
    {/* error and ok */}
    {split > 0 ? <>
      <CtorAt x={errX} y={QF.y} k="error" v="ε" s={s} o={split} lit={errLit} />
      <CtorAt x={okX} y={QF.y} k="ok" v="α" s={s} o={split} lit={okLit} />
    </> : null}
    <LeanCard x={(1920 - codeW(EXCEPT_DEF.split('\n'), 36)) / 2} y={230} w={codeW(EXCEPT_DEF.split('\n'), 36)} s={36} at="def" lines={EXCEPT_DEF.split('\n')}
      hl={[{at: 'err', a: 2, b: 2, c: C.red, until: 'okc'}, {at: 'okc', a: 3, b: 3, c: C.gold, until: 'java'}]} />
    {java > 0 ? <div style={{position: 'absolute', left: 0, top: 0, opacity: Math.min(1, java * 1.5), transform: `translateY(${(1 - java) * 30}px)`}}>
      <Sketch x={600} y={790} w={720} head="Java" lines={[SKETCH_JAVA]} s={30} />
    </div> : null}
    {link > 0 ? <Svg><path d={`M1105,838 C1060,760 860,760 ${errX + 112},${QF.y + 42}`} stroke={rgba(C.red, 0.55)} strokeWidth={3} strokeDasharray="7 7" fill="none" pathLength={1} strokeDashoffset={0} style={{opacity: link}} /></Svg> : null}
  </>);
};

// ------------------------------------------------------------------ S0302 A lookup that explains itself
const GL = GET.split('\n'), PL = [...PLANTS.split('\n'), '', ...GET_EVALS.split('\n')];
const GC = {x: 100, y: 200, s: 24}, PC2 = {x: 100, y: 390, s: 22};
const PLANT = ['ramsons', 'sea plantain', 'sea buckthorn', 'garden nasturtium'];
const CHIP_S = 28;
const chipW = (t: string) => t.length * CHIP_S * 0.6 + 2 * CHIP_S * 0.42 + 5;
const ROWX = (() => { const xs: number[] = []; let x = 300; PLANT.forEach(p => { xs.push(x + chipW(p) / 2); x += chipW(p) + 40; }); xs.push(x + 50); return xs; })();
const ROWY = 660, PRB = {x0: 200, y: 800};
const MSG = '"Index 4 not found (maximum is 3)"';
export const S0302: React.FC = () => {
  const S = useS();
  const line2 = GL[2];
  const iA = line2.indexOf('{i}'), lA = line2.indexOf('{xs.length - 1}');
  // the probe: out to index 2, back with a copy; out past the end to index 4, back empty
  const two = S.at('two'), four = S.at('four');
  const tip = S.f < four
    ? lerp(PRB.x0 + 40, ROWX[2], smooth(cl01((S.f - two) / 24))) + (ROWX[2] - PRB.x0 - 40) * -smooth(cl01((S.f - two - 36) / 22))
    : lerp(PRB.x0 + 40, ROWX[4], smooth(cl01((S.f - four) / 26))) + (ROWX[4] - PRB.x0 - 40) * -smooth(cl01((S.f - four - 32) / 22));
  const lift2 = S.on('two', 24) ? Math.sin(Math.PI * cl01((S.f - two - 24) / 24)) * 34 : 0;
  // a copy of the chip drops onto the probe's cradle, rides back with it, then settles into an ok frame
  const ride = S.on('two', 30) ? smooth(cl01((S.f - two - 30) / 6)) : 0;
  const fly = S.on('two', 58) ? smooth(cl01((S.f - two - 58) / 14)) : 0;
  const okIn = S.on('two', 70) ? S.sp('two', 70) : 0;
  const empty = S.on('four') ? S.ease('four', 10) : 0;
  const miss = S.on('four', 24) ? S.ease('four', 8, 24) : 0;
  const errIn = S.on('four', 40) ? S.sp('four', 40) : 0;
  const t0 = four + 52, per = 2;
  const typed = Math.max(0, Math.min(MSG.length, Math.floor((S.f - t0) / per)));
  const atI = t0 + 7 * per, atL = t0 + (MSG.indexOf('3)') + 1) * per;   // when the typing reaches the 4 and the 3
  const probeO = S.on('two', -12) ? S.ease('two', 10, -12) * (S.on('four', 60) ? 1 - S.ease('four', 12, 60) : 1) : 0;
  const okPos = {x: 420, y: 880}, errPos = {x: 1080, y: 880};
  return (<>
    <H at="get">A lookup that explains itself</H>
    <LeanCard x={GC.x} y={GC.y} w={codeW(GL, GC.s)} s={GC.s} at="get" lines={GL.map((t, i) => (i === 0 ? t : {t, at: S.at('get', 14 + i * 22)}))}
      marks={[{at: 'msg', line: 3, a: iA, b: iA + 3, c: C.gold, out: 'plants'}, {at: S.at('msg', 14), line: 3, a: lA, b: lA + 15, c: C.gold, out: 'plants'},
        {at: atI, line: 3, a: iA, b: iA + 3, c: C.red}, {at: atL, line: 3, a: lA, b: lA + 15, c: C.red}]} />
    <LeanCard x={PC2.x} y={PC2.y} w={codeW(PL, PC2.s)} s={PC2.s} at="plants" lines={PL.map((t, i) => (i === 3 ? {t, at: 'two'} : i === 4 ? {t, at: 'four'} : i === 2 ? {t, at: 'two'} : t))} />
    <Info x={1110} y={390} w={750} s={24} at="two" d={70} lines={[{t: GET_OUT.split('\n')[0], at: S.at('two', 70)}, {t: GET_OUT.split('\n')[1], at: S.at('four', 46)}]} />
    {/* the plants as chips, indices under them; an empty slot past the end */}
    {PLANT.map((p, i) => {
      const o = S.on('plants', 10 + i * 5) ? S.ease('plants', 10, 10 + i * 5) : 0;
      return <React.Fragment key={i}>
        <VChip x={ROWX[i]} y={ROWY} t={p} s={CHIP_S} o={o} lift={i === 2 ? lift2 : 0} glow={i === 2 ? lift2 / 34 : 0} />
        <Lab x={ROWX[i] - 30} w={60} center y={ROWY + 34} s={24} mono c={C.dim} o={o}>{i}</Lab>
      </React.Fragment>;
    })}
    {empty > 0 ? <>
      <div style={{position: 'absolute', left: ROWX[4] - 50, top: ROWY - 26, width: 100, height: 52, boxSizing: 'border-box', borderRadius: 10, border: `2.5px dashed ${miss > 0 ? rgba(C.red, 0.5 + 0.5 * miss) : rgba(C.slate, 0.7)}`, opacity: empty,
        background: miss > 0 ? rgba(C.red, 0.12 * miss) : undefined}} />
      <Lab x={ROWX[4] - 30} w={60} center y={ROWY + 34} s={24} mono c={miss > 0 ? C.red : C.dim} o={empty}>4</Lab>
    </> : null}
    {probeO > 0 ? <Probe x0={PRB.x0} y={PRB.y} tipX={tip} o={probeO} /> : null}
    {/* the copy of "sea buckthorn" rides back into an ok frame */}
    {ride > 0 && okIn < 0.9 ? <VChip x={fly > 0 ? lerp(PRB.x0 + 40, okPos.x + 58, fly) : S.f < two + 36 ? ROWX[2] : tip} y={fly > 0 ? lerp(PRB.y - 38, okPos.y, fly) : lerp(ROWY - 30, PRB.y - 38, ride)} t={`"${PLANT[2]}"`} s={28} /> : null}
    {okIn > 0 ? <CtorAt x={okPos.x} y={okPos.y} k="ok" v={<span>{`"${PLANT[2]}"`}</span>} s={30} o={Math.min(1, okIn * 1.5)} /> : null}
    {errIn > 0 ? <div style={{position: 'absolute', left: errPos.x - 330, top: errPos.y, transform: 'translateY(-50%)', opacity: Math.min(1, errIn * 1.5)}}>
      <Ctor k="error" s={30} v={<span style={{display: 'inline-block', minWidth: MSG.length * 18, textAlign: 'left'}}>{MSG.slice(0, typed)}<span style={{opacity: typed < MSG.length ? 1 : 0}}>▏</span></span>} />
    </div> : null}
  </>);
};

// ------------------------------------------------------------------ S0303 The same nesting (speckle)
const XL = FTFS_EXC_MATCH.split('\n');
const XS = {x: 100, y: 210, s: 26};
const XG = leanGeom(XS.x, XS.y, XS.s);
const xW = codeW(XL, XS.s), xH = codeH(XL.length, XS.s);
export const S0303: React.FC = () => {
  const S = useS();
  const back = S.at('back');
  const fade = S.on('fix') ? 1 - S.ease('fix', 12) : 1;
  const dust = S.on('nest') ? S.ease('nest', 24) : 0;
  const lineAt = (n: number) => (n === 1 ? back : n === XL.length ? back + 62 : back + 12 + Math.floor((n - 2) / 3) * 12);
  const armLit = (n: number) => {
    const k = Math.floor((n - 2) / 3), r = (n - 2) % 3;
    if (n < 2 || n > 13) return null;
    if (r === 1 && S.on('err', k * 10)) return {c: C.red, p: S.ease('err', 8, k * 10)};
    if (r === 2 && S.on('okarm', k * 10)) return {c: C.gold, p: S.ease('okarm', 8, k * 10)};
    return null;
  };
  const thumb = S.on('nest', 20) ? S.ease('nest', 14, 20) : 0;
  const cpIn = S.on('fix', 14) ? S.sp('fix', 14) : 0;
  const isOk = S.on('ok');
  const errP = S.on('e') ? S.lin('e', 46, 6) : 0;
  const okP = S.on('ok') ? S.lin('ok', 54, 4) : 0;
  const AL2 = ANDTHEN_EXC.split('\n');
  return (<>
    <H at="back">The same nesting</H>
    {fade > 0 ? <div style={{position: 'absolute', left: 0, top: 0, opacity: fade}}>
      <Fx x={XS.x - 20} y={XS.y - 20} w={xW + 40} h={xH + 40} effects={[speckle({density: 0.3 * dust, size: 6, randomness: 1, disabled: dust <= 0})]}>
        <div style={{position: 'absolute', left: 20, top: 20, width: xW, height: xH}}>
          {/* flat slab outlines, one per match, stepping down and to the right as in the Option stack */}
          {[0, 1, 2, 3].map(k => {
            const o = S.on(back + 12 + k * 12) ? S.ease(back + 12 + k * 12, 10) : 0;
            const y0 = XG.line(2 + 3 * k) - XS.y + 1, y1 = XG.line(5 + 3 * k) - XS.y - 1;
            const x0 = XG.col(2 + 2 * k) - XS.x - 12;
            const x1 = Math.max(...XL.slice(1 + 3 * k, 4 + 3 * k).map(l => l.length)) * XG.cw + XG.col(0) - XS.x + 14;
            return <div key={k} style={{position: 'absolute', left: x0, top: y0, width: x1 - x0, height: y1 - y0, boxSizing: 'border-box', borderRadius: 8, border: '2px solid #4d5668', background: '#1e222b', opacity: o}} />;
          })}
          {XL.map((t, i) => {
            const n = i + 1, o = S.on(lineAt(n)) ? S.ease(lineAt(n), 10) : 0;
            const lit = armLit(n);
            return <div key={i} style={{position: 'absolute', left: 0, top: XG.line(n) - XS.y, width: lit ? t.length * XG.cw + XG.col(0) - XS.x + 16 : xW, height: XG.lh, opacity: o, background: lit ? rgba(lit.c, 0.16 * lit.p) : undefined,
              boxShadow: lit ? `inset 5px 0 0 ${rgba(lit.c, lit.p)}` : undefined}}>
              <div style={{fontFamily: MONO, fontSize: XS.s, lineHeight: `${XG.lh}px`, whiteSpace: 'pre', paddingLeft: XG.col(0) - XS.x}}>{paintLean(t, `x${i}`)}</div>
            </div>;
          })}
        </div>
      </Fx>
      {/* the stack it copies: Option's, small, with none where Except.error msg now is */}
      {thumb > 0 ? <div style={{position: 'absolute', left: 0, top: 0, opacity: thumb}}>
        <Svg>{[0, 1, 2, 3].map(k => <g key={k}><rect x={1360 + k * 26} y={250 + k * 52} width={300} height={44} rx={6} fill="#1e222b" stroke="#4d5668" strokeWidth={2} />
          <text x={1376 + k * 26} y={279 + k * 52} fontFamily={MONO} fontSize={22} fill={C.violet}>| none =&gt; none</text></g>)}</Svg>
        <Lab x={1360} y={470} s={26} c={C.dim}>the Option stack, before</Lab>
        <Lab x={1360} y={540} w={480} s={30} c={C.text}>the same shape, with <span style={{fontFamily: MONO, color: C.red}}>Except.error msg</span> where <span style={{fontFamily: MONO, color: C.violet}}>none</span> was</Lab>
      </div> : null}
      {S.on('err', 10) ? <Lab x={1360} y={720} w={480} s={28} c={C.red} o={S.ease('err', 10, 10)}>four arms that pass the message on</Lab> : null}
      {S.on('okarm', 10) ? <Lab x={1360} y={800} w={480} s={28} c={C.gold} o={S.ease('okarm', 10, 10)}>four arms that carry on</Lab> : null}
    </div> : null}
    <LeanCard x={100} y={210} w={codeW(AL2, 28)} s={28} at={S.at('fix', 8)} lines={AL2}
      hl={[{at: 'e', a: 3, b: 3, c: C.red, until: 'ok'}, {at: 'ok', a: 4, b: 4, c: C.gold}]} />
    {cpIn > 0 ? <div style={{position: 'absolute', left: 0, top: 0, opacity: Math.min(1, cpIn * 1.5), transform: `translateY(${(1 - cpIn) * 40}px)`}}>
      <Coupling x={100} y={560} s={0.9} label="andThen" tag="Except String" left="get xs 0" right="fun first => get xs 2"
        kind={isOk ? 'pass' : 'drop'} p={isOk ? okP : errP} frame={isOk ? {k: 'ok', v: '"ramsons"'} : {k: 'error', v: 'msg'}} result={{k: 'ok', v: '"sea…"'}}
        payloadO={isOk ? S.ease('ok', 8) : 1} />
    </div> : null}
    {S.on('e', 30) ? <Lab x={1000} y={640} s={28} c={C.red} o={S.ease('e', 10, 30)}>error: passed on, the next step never runs</Lab> : null}
    {S.on('ok', 50) ? <Lab x={1000} y={700} s={28} c={C.gold} o={S.ease('ok', 10, 50)}>ok: opened, the value handed on</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0304 ok, fail, and the wavy arrow
const OKF = OK_FAIL.split('\n'), G1 = GET.split('\n'), G2 = GET_OKFAIL.split('\n');
const FTO = FT_INFIX.split('\n'), FTE = FT_EXC.split('\n');
const TB = {x: 100, y: 230, c0: 330, c1: 230, c2: 290, rh: 96};
export const S0304: React.FC = () => {
  const S = useS();
  const A = S.on('short') ? 1 - S.ease('short', 10) : 1;
  const row = (r: number, k: string, d = 0) => (S.on(k, d) ? S.ease(k, 10, d) : 0) * (r >= 0 ? 1 : 1);
  const r1 = row(1, 'share', 90), r1c = row(1, 'share', 130), r2 = row(2, 'succ'), r3 = row(3, 'fail');
  const okGlow = S.on('ok') ? S.ease('ok', 10) * (1 - S.lin('fail', 10)) : 0;
  const failGlow = S.on('fail') ? S.ease('fail', 10) * (1 - S.lin('plain', 10)) : 0;
  const morph = S.on('plain', 36) ? S.ease('plain', 14, 36) : 0;
  const lx = TB.x, x1 = TB.x + TB.c0, x2 = x1 + TB.c1;
  const ry = (r: number) => TB.y + 56 + (r - 1) * TB.rh;
  const sh = S.at('short');
  const wL = codeW(FTO, 24), wR = codeW(FTE, 24), Lx = 100, Rx = 100 + wL + 30, Cy = 330;
  const gL = leanGeom(Lx, Cy, 24, true), gR = leanGeom(Rx, Cy, 24, true);
  const colsLit = S.on(sh, 150) ? S.ease(sh, 12, 150) : 0;
  const cellBox = (x: number, w: number, r: number, c: string, glow: number) =>
    <div style={{position: 'absolute', left: x + 8, top: ry(r) + 6, width: w - 16, height: TB.rh - 12, borderRadius: 12, background: rgba(c, 0.06 + 0.12 * glow), border: `2px solid ${rgba(c, 0.25 + 0.6 * glow)}`}} />;
  return (<>
    <H at="share">ok, fail, and the wavy arrow</H>
    {A > 0 ? <div style={{position: 'absolute', left: 0, top: 0, opacity: A}}>
      {/* the two repeating parts, Option against Except */}
      <Lab x={x1} y={TB.y} w={TB.c1} center s={30} c={C.teal} o={S.ease('share', 12)}>Option</Lab>
      <Lab x={x2} y={TB.y} w={TB.c2} center s={30} c={C.teal} o={S.ease('share', 12, 6)}>Except</Lab>
      {r1 > 0 ? <>{cellBox(x1, TB.c1 + TB.c2, 1, C.blue, 0)}
        <Lab x={lx} y={ry(1) + 30} s={28} c={C.text} o={r1}>the check at each step</Lab>
        {r1c > 0 ? <>
          <div style={{position: 'absolute', left: x1 + TB.c1 / 2, top: ry(1) + TB.rh / 2, transform: 'translate(-50%, -50%)', opacity: r1c}}><span style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.blue}}>andThen</span></div>
          <div style={{position: 'absolute', left: x2 + TB.c2 / 2, top: ry(1) + TB.rh / 2, transform: 'translate(-50%, -50%)', opacity: r1c}}><span style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.blue}}>andThen</span></div>
        </> : null}</> : null}
      {r2 > 0 ? <>{cellBox(x1, TB.c1 + TB.c2, 2, C.gold, okGlow)}
        <Lab x={lx} y={ry(2) + 30} s={28} c={C.text} o={r2}>the final success</Lab>
        <CtorAt x={x1 + TB.c1 / 2} y={ry(2) + TB.rh / 2} k="some" v="x" s={28} o={r2} />
        <CtorAt x={x2 + TB.c2 / 2} y={ry(2) + TB.rh / 2} k="Except.ok" v="x" s={26} o={r2} />
      </> : null}
      {r3 > 0 ? <>{cellBox(x1, TB.c1 + TB.c2, 3, C.red, failGlow)}
        <Lab x={lx} y={ry(3) + 30} s={28} c={C.text} o={r3}>a failure</Lab>
        <CtorAt x={x1 + TB.c1 / 2} y={ry(3) + TB.rh / 2} k="none" s={28} o={r3} />
        <CtorAt x={x2 + TB.c2 / 2} y={ry(3) + TB.rh / 2} k="Except.error" v="e" s={26} o={r3} />
      </> : null}
      {/* names for them */}
      {okGlow > 0 || S.on('fail') ? <Svg>
        <path d={`M${x2 + TB.c2 + 4},${ry(2) + TB.rh / 2} C${x2 + TB.c2 + 60},${ry(2) + TB.rh / 2} 930,${leanGeom(1000, 230, 26).mid(1)} 996,${leanGeom(1000, 230, 26).mid(1)}`} stroke={rgba(C.gold, 0.8 * row(0, 'ok'))} strokeWidth={3} fill="none" />
        {S.on('fail') ? <path d={`M${x2 + TB.c2 + 4},${ry(3) + TB.rh / 2} C${x2 + TB.c2 + 60},${ry(3) + TB.rh / 2} 930,${leanGeom(1000, 230, 26).mid(3)} 996,${leanGeom(1000, 230, 26).mid(3)}`} stroke={rgba(C.red, 0.8 * row(0, 'fail'))} strokeWidth={3} fill="none" /> : null}
      </Svg> : null}
      <LeanCard x={1000} y={230} w={codeW(OKF, 26)} s={26} at="ok" lines={[OKF[0], {t: OKF[1], at: 'fail'}, {t: OKF[2], at: 'fail'}]}
        hl={[{at: 'ok', a: 1, b: 1, c: C.gold, until: 'fail'}, {at: 'fail', a: 3, b: 3, c: C.red, until: 'plain'}]} />
      {/* get, before and after: the long constructor names shrink into fail and ok in place */}
      {S.on('plain') ? <>
        <LeanCard x={100} y={600} w={codeW(G1, 26)} s={26} at="plain" lines={G1} style={{opacity: 1 - morph}} />
        {morph > 0 ? <LeanCard x={100} y={600} w={codeW(G1, 26)} s={26} at={S.at('plain', 36)} from="fade" lines={G2}
          marks={[{at: S.at('plain', 46), line: 3, a: G2[2].indexOf('fail'), b: G2[2].indexOf('fail') + 4, c: C.red}, {at: S.at('plain', 50), line: 4, a: G2[3].indexOf('ok'), b: G2[3].indexOf('ok') + 2, c: C.gold}]} /> : null}
      </> : null}
    </div> : null}
    {/* the two versions side by side, line for line */}
    <LeanCard x={100} y={230} w={codeW([INFIX_DECL], 24)} s={24} at={sh + 8} lines={[INFIX_DECL]} />
    <LeanCard x={Lx} y={Cy} w={wL} s={24} at={sh + 12} title="Option" lines={FTO}
      marks={[2, 3].map(n => ({at: sh + 150, line: n, a: 2, b: 8, c: C.violet})).concat([{at: sh + 262, line: 4, a: 2, b: 6, c: C.violet}])} />
    <LeanCard x={Rx} y={Cy} w={wR} s={24} at={sh + 18} title="Except" lines={[FTE[0], {t: FTE[1], at: sh + 112}, {t: FTE[2], at: sh + 190}, {t: FTE[3], at: sh + 262}]}
      marks={[2, 3].map(n => ({at: sh + 150 + (n - 2) * 40, line: n, a: 2, b: 10, c: C.violet})).concat([{at: sh + 266, line: 4, a: 2, b: 4, c: C.violet}])} />
    {colsLit > 0 ? <Svg>
      {[[gL, 9], [gR, 11]].map(([g, c], i) => { const G = g as ReturnType<typeof leanGeom>; return <rect key={i} x={G.col(c as number) - 5} y={G.line(2) + 2} width={G.cw * 3 + 10} height={G.lh * 2 - 4} rx={6}
        fill={rgba(C.blue, 0.14 * colsLit)} stroke={rgba(C.blue, 0.8 * colsLit)} strokeWidth={2} />; })}
    </Svg> : null}
    <Info x={Rx} y={Cy + codeH(4, 24) + 64} w={wR} s={24} at={sh + 276} lines={[FT_EXC_OUT]} />
  </>);
};

// ------------------------------------------------------------------ S0305 Where it stops (pause, tear)
const EL = [...FTFS_EXC.split('\n'), FTFS_EXC_EVAL];
const CARD = {x0: 160, y: 566, w: 240, h: 76, gap: 50};
const cardX = (i: number) => CARD.x0 + i * (CARD.w + CARD.gap);
const SEAM = cardX(3) - CARD.gap / 2;                 // the middle of the join between the third card and the fourth
const FXW = 1240, FXH = 520, FXX = SEAM - FXW / 2, FXY = CARD.y + CARD.h / 2 - FXH / 2;
const CARDS = ['get xs 0', 'get xs 2', 'get xs 4', 'get xs 6', 'ok (…)'];
const StripCard: React.FC<{i: number; ox?: number; oy?: number; c?: string; o?: number; lit?: number}> = ({i, ox = 0, oy = 0, c, o = 1, lit = 0}) => {
  const col = c ?? C.line;
  return <div style={{position: 'absolute', left: cardX(i) - ox, top: CARD.y - oy, width: CARD.w, height: CARD.h, boxSizing: 'border-box', borderRadius: 12, opacity: o,
    background: c ? `linear-gradient(180deg, ${rgba(c, 0.22)}, ${rgba(c, 0.1)})` : 'linear-gradient(180deg, #252a35, #1b1f27)', border: `2.5px solid ${c ? rgba(c, 0.9) : col}`,
    boxShadow: lit > 0 && c ? `0 0 ${22 * lit}px ${rgba(c, 0.55 * lit)}` : '0 10px 24px rgba(0,0,0,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontFamily: MONO, fontSize: 28, fontWeight: 700, whiteSpace: 'pre'}}>{paintLean(CARDS[i], `sc${i}`)}</div>;
};
const Join: React.FC<{i: number; ox?: number; oy?: number; o?: number; half?: 'l' | 'r'}> = ({i, ox = 0, oy = 0, o = 1, half}) => {
  const x = cardX(i) + CARD.w - ox, y = CARD.y + CARD.h / 2 - 17 - oy;
  return <div style={{position: 'absolute', left: x - 4, top: y, width: CARD.gap + 8, height: 34, opacity: o, overflow: 'hidden',
    clipPath: half === 'l' ? `inset(0 ${(CARD.gap + 8) / 2}px 0 0)` : half === 'r' ? `inset(0 0 0 ${(CARD.gap + 8) / 2}px)` : undefined}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 8, background: rgba(C.blue, 0.22), border: `2px solid ${rgba(C.blue, 0.8)}`, boxSizing: 'border-box',
      display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 20, fontWeight: 700, color: C.blue}}>~~&gt;</div>
  </div>;
};
export const S0305: React.FC = () => {
  const S = useS();
  const g = useGapDim();
  const cardO = (i: number) => (S.on('same', 110 + i * 7) ? S.ease('same', 10, 110 + i * 7) : 0);
  const green = (i: number) => (S.on('fine', i * 12) ? S.ease('fine', 10, i * 12) : 0);
  const rose = S.on('fail') ? S.ease('fail', 10) : 0;
  const msgIn = S.on('fail', 8) ? S.sp('fail', 8) : 0;
  const tp = S.on('fail', 14) ? (S.f < S.at('fail', 44) ? 1.05 * smooth(S.lin('fail', 30, 14)) : 1.05 + 2.5 * smooth(S.lin('fail', 46, 44))) : 0;
  const away = S.on('fail', 44) ? S.ease('fail', 46, 44) : 0;
  const rag = Math.min(1, tp);                            // how far down the rip has reached on the side that stays
  const zig = Array.from({length: 7}, (_, k) => { const y = (k / 6) * 34; return `${(k % 2 ? 6 : 0) + (CARD.gap + 8) / 2 - 3}px ${y}px`; });
  const plantO = S.on('same', 90) ? S.ease('same', 12, 90) : 0;
  return (<>
    <div style={{opacity: g}}><H at="same">Where it stops</H></div>
    <LeanCard x={100} y={200} w={codeW(EL, 22)} s={22} at="same" lines={EL.map((t, i) => (i === EL.length - 1 ? {t, at: S.at('same', 84)} : t))} />
    {/* the plants, with their indices */}
    {plantO > 0 ? <div style={{position: 'absolute', left: 0, top: 0, opacity: plantO}}>
      <Lab x={1300} y={196} s={24} c={C.dim} mono>ediblePlants</Lab>
      {['ramsons', 'sea plantain', 'sea buckthorn', 'garden nasturtium'].map((p, i) => {
        const gl = i === 0 ? green(0) : i === 2 ? green(1) : 0;
        return <React.Fragment key={i}>
          <Lab x={1300} y={242 + i * 56} s={24} mono c={C.dim}>{i}</Lab>
          <div style={{position: 'absolute', left: 1340, top: 236 + i * 56, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.gold, padding: '2px 12px', borderRadius: 8, whiteSpace: 'nowrap',
            border: `2px solid ${rgba(gl > 0 ? C.green : C.gold, 0.6 + 0.4 * gl)}`, background: rgba(gl > 0 ? C.green : C.gold, 0.1 + 0.1 * gl)}}>{p}</div>
        </React.Fragment>;
      })}
      <Lab x={1300} y={242 + 4 * 56} s={24} mono c={rose > 0 ? C.red : C.dim}>4</Lab>
      <div style={{position: 'absolute', left: 1340, top: 236 + 4 * 56, width: 120, height: 40, borderRadius: 8, border: `2px dashed ${rose > 0 ? rgba(C.red, 0.8) : rgba(C.slate, 0.6)}`}} />
    </div> : null}
    {/* the strip: cards 1 to 3 stay; the join between 3 and 4 is where it tears */}
    {[0, 1, 2].map(i => <StripCard key={i} i={i} o={cardO(i)} c={i < 2 && green(i) > 0 ? C.green : i === 2 && rose > 0 ? C.red : undefined} lit={i < 2 ? green(i) : rose} />)}
    {[0, 1].map(i => <Join key={i} i={i} o={cardO(i + 1)} />)}
    {tp <= 0 ? <Join i={2} o={cardO(3)} /> : <div style={{position: 'absolute', left: cardX(2) + CARD.w - 4, top: CARD.y + CARD.h / 2 - 17, width: CARD.gap + 8, height: 34,
      clipPath: `polygon(0 0, ${zig.map((z, k) => (k / 6 <= rag ? z : `${(CARD.gap + 8) / 2}px ${(k / 6) * 34}px`)).join(', ')}, 0 34px)`}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 8, background: rgba(C.blue, 0.22), border: `2px solid ${rgba(C.blue, 0.8)}`, boxSizing: 'border-box'}} /></div>}
    {/* the remainder, in one layer whose middle is the seam: it rips and sags away */}
    {cardO(3) > 0 ? <div style={{position: 'absolute', left: 0, top: 0, opacity: 1 - away}}>
      <Fx x={FXX} y={FXY} w={FXW} h={FXH} effects={[tear({progress: tp, angle: 0, rotation: 18, jaggedness: 9, disabled: tp <= 0})]}>
        <Join i={2} ox={FXX} oy={FXY} o={cardO(3)} half="r" />
        <StripCard i={3} ox={FXX} oy={FXY} o={cardO(3)} />
        <Join i={3} ox={FXX} oy={FXY} o={cardO(4)} />
        <StripCard i={4} ox={FXX} oy={FXY} o={cardO(4)} />
      </Fx>
    </div> : null}
    {msgIn > 0 ? <CtorAt x={cardX(2) + CARD.w / 2 + 60} y={CARD.y + CARD.h + 62} k="error" v={'"Index 4 not found (maximum is 3)"'} s={26} o={Math.min(1, msgIn * 1.5)} /> : null}
    {msgIn > 0 ? <Svg><line x1={cardX(2) + CARD.w / 2} y1={CARD.y + CARD.h + 2} x2={cardX(2) + CARD.w / 2} y2={CARD.y + CARD.h + 40} stroke={rgba(C.red, 0.8 * Math.min(1, msgIn))} strokeWidth={3} /></Svg> : null}
    <Question at="q" y={760}><span>There are four plants. What does <span style={{fontFamily: MONO, color: C.gold}}>firstThirdFifthSeventh ediblePlants</span> give back?</span></Question>
    <Ring x={1620} y={820} />
    <Info x={100} y={800} w={codeW([FTFS_EXC_OUT], 26) + 20} s={26} at="ans" d={18} lines={[FTFS_EXC_OUT]} />
    {S.on('fail', 60) ? <Lab x={1060} y={830} w={760} s={28} c={C.dim} o={S.ease('fail', 12, 60)}>the lookup of index 6 never runs</Lab> : null}
  </>);
};
void FONT; void Illus;
