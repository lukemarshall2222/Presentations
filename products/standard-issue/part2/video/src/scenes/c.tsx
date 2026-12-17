// Chapters 3 (rest) and 4 (start): append (S0302), What does r compute? (S0303), static scope (S0401), currying (S0402).
import React from 'react';
import {irisWipe} from '@remotion/effects/iris-wipe';
import {C, FONT, MONO, In, H, rgba, useS, interpolate, CL, Ring} from '../kit';
import {Session, ex, val0, Exchange, exReplyAt, Tower, PlateD, Fx, Mono, Cap, Question, lerp, VALC, TYC, ERRC, CONC, KWC, paintML, TypeChip} from '../motifs';
import {evalV, VChip, Toks, must} from './common';

const CW = (s: number) => s * 0.6;
const APPEND = 'fun append(nil, l) = l | append(hd::tl, l) = hd :: append(tl, l);';

// ---------------------------------------------------------------- S0302 append
const s0302 = new Session();
const R_APP = ex(s0302, APPEND);
const EXS = [ex(s0302, 'append([], [1,2,3]);'), ex(s0302, 'append([1,2,3], [4,5,6]);'), ex(s0302, 'append(["Bowl","of"], ["soup"]);')];
const RES123 = val0(ex(s0302, 'append([1,2],[3]);')).value;
const R_F = ex(new Session(), 'fun f(x) = f(x);');
/** The by-hand unwinding of append(xs, ys), one rewrite per line, as the two clauses dictate. */
const unwind = (xs: number[], ys: number[]) => {
  const lst = (a: number[]) => `[${a.join(',')}]`;
  const out: string[] = [];
  for (let i = 0; i <= xs.length; i++) out.push(xs.slice(0, i).map(n => `${n} :: `).join('') + `append(${lst(xs.slice(i))},${lst(ys)})`);
  out.push(xs.map(n => `${n} :: `).join('') + lst(ys));
  out.push(lst([...xs, ...ys]));
  return out;
};
const STEPS = unwind([1, 2], [3]);
must(STEPS[STEPS.length - 1], RES123, 'S0302 unwind');
export const S0302: React.FC = () => {
  const S = useS();
  const s = 26;
  const stepAt = [S.at('hand'), S.at('hand', 50), S.at('deeper'), S.at('back'), S.at('back', 40)];
  const gen = S.lin('general', 12);
  const TY = 500, TX = 300, ts = 54;
  const ty = val0(R_APP).type;
  const aIdx: number[] = []; for (let i = ty.indexOf("'a"); i >= 0; i = ty.indexOf("'a", i + 1)) aIdx.push(i);
  // where the forcing code sits in the definition line (y 250, after "- ")
  const codeX = (sub: string, nth = 0) => { let i = -1; for (let k = 0; k <= nth; k++) i = APPEND.indexOf(sub, i + 1); return 110 + CW(s) * (2 + i); };
  const lineY = 250 + s * 1.42;
  const tie = (i: number, x2: number, at: string, d = 0) => {
    const p = S.ease(at, 24, d);
    if (p <= 0) return null;
    const x1 = TX + CW(ts) * (aIdx[i] + 1), y1 = TY - 6;
    const y2 = lineY + 4;
    const mx = lerp(x1, x2, p), my = lerp(y1, y2, p);
    return <path key={`${i}-${x2}`} d={`M ${x1} ${y1} Q ${(x1 + mx) / 2} ${(y1 + my) / 2 - 90} ${mx} ${my}`} fill="none" stroke={C.amber} strokeWidth={3} opacity={0.9} />;
  };
  return (
    <>
      <H>append</H>
      <Exchange x={110} y={250} e={R_APP} at="def" s={s} />
      {/* by hand */}
      <div style={{opacity: 1 - gen}}>
        {S.on('hand') ? <Cap x={110} y={360} s={24} o={S.lin('hand', 8)}>by hand:</Cap> : null}
        {STEPS.map((ln, i) => {
          if (S.f < stepAt[i] - (i === 0 ? 0 : 0)) return null;
          const p = S.sp(stepAt[i]);
          const waiting = ln.match(/^((\d+ :: )*)/)![1];
          const rest = ln.slice(waiting.length);
          return (
            <div key={i} style={{position: 'absolute', left: 110, top: 400 + i * 52, opacity: Math.min(1, p * 1.5) * (i < STEPS.length - 1 && S.f > (stepAt[i + 1] ?? 1e9) ? 0.5 : 1), transform: `translateX(${(1 - p) * 30}px)`, fontFamily: MONO, fontSize: 32, fontWeight: 700, whiteSpace: 'pre'}}>
              <span style={{color: C.dim}}>{i ? '= ' : '  '}</span><span style={{color: C.amber}}>{waiting}</span><span style={{color: i === STEPS.length - 1 ? VALC : C.text}}>{rest}</span>
            </div>
          );
        })}
        {S.on('hand') ? <Cap x={720} y={406} w={280} s={22} c={C.amber} o={S.lin('hand', 10, 40) * (1 - S.lin('back', 10, 40))}>peeled off, waiting</Cap> : null}
        {EXS.map((e, i) => <Exchange key={i} x={1000} y={400 + i * 94} e={e} at="examples" d={i * 36} s={s} />)}
      </div>
      {/* the most general type, each 'a tied to the code that forced it */}
      {S.on('general') ? (
        <>
          <Cap x={TX + CW(ts) * (ty.length + 1)} y={TY + 16} s={26} c={C.text} wt={700} o={gen}>most general type</Cap>
          <div style={{position: 'absolute', left: TX, top: TY, opacity: gen, transform: `scale(${0.9 + 0.1 * gen})`, transformOrigin: '0 50%'}}><TypeChip t={ty} s={ts} style={{padding: 0, border: 'none', background: 'none'}} /></div>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            {tie(0, codeX('nil') + CW(s) * 1.5, 'first')}
            {tie(0, codeX('hd::tl') + CW(s) * 3, 'first', 8)}
            {tie(1, codeX('hd :: append') + CW(s) * 2, 'second')}
            {tie(2, codeX('hd :: append') + CW(s) * 5, 'second', 10)}
          </svg>
          {S.on('first') ? <Cap x={TX} y={TY + 90} w={1200} s={26} o={S.lin('first', 10)}>first argument: matched against <span style={{fontFamily: MONO, color: CONC}}>nil</span> and <span style={{fontFamily: MONO, color: CONC}}>::</span>, so some <span style={{fontFamily: MONO, color: TYC}}>'a list</span></Cap> : null}
          {S.on('second') ? <Cap x={TX} y={TY + 130} w={1200} s={26} o={S.lin('second', 10)}>second argument and result: consed onto its elements, so <span style={{fontFamily: MONO, color: TYC}}>'a list</span> too</Cap> : null}
        </>
      ) : null}
      {S.on('f') ? (
        <div style={{position: 'absolute', left: TX, top: 760, opacity: S.lin('f', 10), fontFamily: MONO, fontSize: 32, fontWeight: 700, whiteSpace: 'pre'}}>
          <span style={{color: C.text}}>fun f(x) = f(x)</span><span style={{color: C.dim}}>   : </span><TypeChip t={val0(R_F).type} s={30} /><span style={{fontFamily: FONT, fontSize: 24, color: C.dim}}>   commits to nothing</span>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0303 What does r compute? (pause 2)
const s0303 = new Session();
s0303.run(APPEND);
const R_R = ex(s0303, 'fun r [] = [] | r(h::t) = append(r(t), [h]);');
const R_R123 = ex(s0303, 'r [1,2,3];');
const R_REV = ex(s0303, 'fun reverse l = let fun rev(nil, y) = y | rev(hd::tl, y) = rev(tl, hd::y) in rev(l, nil) end;');
const R_REV123 = ex(s0303, 'reverse [1,2,3];');
/** r [1,2,3] as the appends it makes: each append(r t, [h]) walks r t (its length in steps), then puts h at the end. */
const R_TRACE = (() => {
  const out: {acc: number[]; h: number; steps: number}[] = [];
  const go = (l: number[]): number[] => { if (!l.length) return []; const rt = go(l.slice(1)); out.push({acc: rt, h: l[0], steps: rt.length}); return [...rt, l[0]]; };
  const res = go([1, 2, 3]);
  must(`[${res.join(',')}]`, val0(R_R123).value, 'S0303 r');
  return out;
})();
/** reverse's rev: one move per element, from the front of the input to the front of y. */
const REV_TRACE = (() => {
  const out: {inp: number[]; y: number[]}[] = []; let inp = [1, 2, 3], y: number[] = [];
  out.push({inp, y});
  while (inp.length) { y = [inp[0], ...y]; inp = inp.slice(1); out.push({inp, y}); }
  must(`[${y.join(',')}]`, val0(R_REV123).value, 'S0303 reverse');
  return out;
})();
const Cell: React.FC<{v: number | string; x: number; y: number; c?: string; o?: number; w?: number}> = ({v, x, y, c = VALC, o = 1, w = 64}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: 64, boxSizing: 'border-box', borderRadius: 10, border: `3px solid ${rgba(c, 0.85)}`, background: rgba(C.bg, 0.9), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 32, fontWeight: 700, color: c, opacity: o}}>{v}</div>
);
export const S0303: React.FC = () => {
  const S = useS();
  const A = S.at('answer');
  const CX = 560, CY = 300, CS = 76;
  // three appends, each phase 70 frames from the answer
  const ph = (k: number) => A + 30 + k * 70;
  const costP = S.on('cost') ? 1 : 0;
  const FX = 560, FY = 780;
  const runAt = (k: number) => S.at('run', 10 + k * 30);
  let revK = 0; for (let k = 1; k < REV_TRACE.length; k++) if (S.f >= runAt(k)) revK = k;
  const st = REV_TRACE[revK];
  return (
    <>
      <H>What does r compute?</H>
      {S.f < A + 10 ? (
        <div style={{opacity: S.lin('question', 10) * (1 - S.lin(A, 10))}}>
          <Question x={110} y={300} w={1300}>
            <div style={{fontFamily: MONO, fontSize: 38, fontWeight: 700, color: C.text, whiteSpace: 'pre'}}>{'fun r [] = []\n  | r(h::t) = append(r(t), [h])'}</div>
            <div style={{fontFamily: FONT, fontSize: 34, fontWeight: 700, color: C.text, marginTop: 14}}>What does <span style={{fontFamily: MONO, color: VALC}}>r</span> compute?</div>
          </Question>
        </div>
      ) : null}
      <Ring x={1660} y={340} />
      {S.on('answer') ? (
        <div style={{opacity: S.lin('answer', 10)}}>
          <Exchange x={110} y={250} e={R_R123} at={A} typed reply={A + 6} s={34} />
          <Cap x={110} y={360} s={26} c={C.text} wt={700}>It reverses a list.</Cap>
          {R_TRACE.map((t, k) => {
            if (S.f < ph(k)) return null;
            const p = S.lin(ph(k), 40);
            const walk = Math.min(t.steps, Math.floor(p * (t.steps + 1)));
            const y = CY + 160 + k * 0;
            const placed = p >= 1;
            const vis = k === R_TRACE.length - 1 || S.f < ph(k + 1);
            if (!vis) return null;
            return (
              <div key={k}>
                <Mono x={CX} y={y - 130} s={26} c={C.dim}>{`append([${t.acc.join(',')}], [${t.h}])`}</Mono>
                {t.acc.map((v, i) => <Cell key={i} v={v} x={CX + i * CS} y={y} />)}
                <Cell v={t.h} x={CX + t.acc.length * CS} y={placed ? y : y - 82} c={C.amber} />
                {t.steps > 0 ? <div style={{position: 'absolute', left: CX + walk * CS + 22, top: y + 70, fontFamily: FONT, fontSize: 34, color: C.amber}}>▲</div> : null}
                <div style={{position: 'absolute', left: CX + 420, top: y + 6, fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.amber, whiteSpace: 'nowrap'}}>steps to the end: {walk}</div>
              </div>
            );
          })}
          {costP ? <Cap x={CX} y={CY + 282} w={900} s={26} o={S.lin('cost', 10)}>each append walks the whole growing list: 0, then 1, then 2 steps</Cap> : null}
        </div>
      ) : null}
      {S.on('fast') ? (
        <div style={{opacity: S.lin('fast', 10)}}>
          <Exchange x={110} y={640} e={R_REV} at="fast" s={24} rate={3} />
          {S.on('run') ? (
            <>
              <Cap x={FX - 200} y={FY + 18} s={26} wt={700} c={C.text}>input</Cap>
              <Cap x={FX - 200} y={FY + 108} s={26} wt={700} c={C.text}>y</Cap>
              {st.inp.map((v, i) => <Cell key={'i' + v} v={v} x={FX + i * CS} y={FY} />)}
              {st.y.map((v, i) => <Cell key={'y' + v} v={v} x={FX + i * CS} y={FY + 90} c={C.green} />)}
              <div style={{position: 'absolute', left: FX + 420, top: FY + 50, fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.green}}>steps: {revK}</div>
              {revK === REV_TRACE.length - 1 ? <Exchange x={FX + 640} y={FY + 40} e={R_REV123} at={runAt(revK) + 10} typed replyOnly reply={runAt(revK) + 10} s={30} /> : null}
            </>
          ) : null}
          {S.on('local') ? <Cap x={110} y={972} w={900} s={26} c={C.text} wt={600} o={S.lin('local', 10)}><span style={{fontFamily: MONO, color: C.text}}>rev</span> exists only inside the <span style={{fontFamily: MONO, color: KWC}}>let</span></Cap> : null}
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0401 Non-local references and static scope
const s0401 = new Session();
s0401.run('fun map f nil = nil | map f (hd::tl) = f(hd) :: map f tl;'); // map, as ML provides it
const PW_LINES = ['fun pairwith(x, l) =', '  let fun p y = (x, y)', '  in map p l end;'];
const R_PW = ex(s0401, PW_LINES.join('\n'));
const R_L = ex(s0401, 'val l = [1,2,3];');
const R_PWA = ex(s0401, 'pairwith("a", l);');
must(val0(R_PWA).value, '[("a",1),("a",2),("a",3)]', 'S0401');
export const S0401: React.FC = () => {
  const S = useS();
  const s = 48, lh = s * 1.5, X0 = 160, Y0 = 290;
  const BW = 1000, BH = lh * 3 + 20;
  const col = (ln: number, sub: string) => 2 + PW_LINES[ln].indexOf(sub);
  const use = {x: X0 + CW(s) * (col(1, '(x') + 1.5), y: Y0 + lh * 1.5};
  const def = {x: X0 + CW(s) * (col(0, '(x') + 1.5), y: Y0 + lh * 0.5};
  const R = Math.hypot(use.x - def.x, use.y - def.y) + 70;
  const irisP = S.ease('iris', 40, 10);
  const lit = S.lin('iris', 10, 54);
  const code = (bright: boolean) => (
    <div style={{position: 'absolute', left: 0, top: 10, fontFamily: MONO, fontSize: s, fontWeight: 700, lineHeight: `${lh}px`, whiteSpace: 'pre', opacity: bright ? 1 : 0.32}}>
      {PW_LINES.map((ln, i) => <div key={i}><span style={{color: C.dim}}>{i ? '  ' : '- '}</span>{paintML(ln)}</div>)}
    </div>
  );
  return (
    <>
      <H>Static scope</H>
      <In at="def" x={X0} y={Y0 - 10} from="fade">
        <div style={{position: 'relative', width: BW, height: BH}}>{code(!S.on('iris'))}</div>
      </In>
      {S.on('iris') ? (
        <Fx x={X0} y={Y0 - 10} w={BW} h={BH} effects={[irisWipe({center: [(use.x - X0) / BW, (use.y - Y0 + 10) / BH], points: 64, outerRadius: Math.max(1, irisP * R), feather: 6})]}>
          {code(true)}
        </Fx>
      ) : null}
      {S.on('iris') ? (
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          <circle cx={use.x} cy={use.y} r={Math.max(1, irisP * R)} fill="none" stroke={C.amber} strokeWidth={3} opacity={0.85} />
          {lit > 0 ? <>
            <rect x={use.x - CW(s) * 0.8} y={use.y - lh * 0.42} width={CW(s) * 1.6} height={lh * 0.84} rx={8} fill="none" stroke={C.amber} strokeWidth={4} opacity={lit} />
            <rect x={def.x - CW(s) * 0.8} y={def.y - lh * 0.42} width={CW(s) * 1.6} height={lh * 0.84} rx={8} fill="none" stroke={C.amber} strokeWidth={4} opacity={lit} />
          </> : null}
        </svg>
      ) : null}
      {S.on('iris') ? <Cap x={1240} y={330} w={600} s={30} c={C.text} wt={700} o={lit}>The nearest enclosing binding, found by reading outward through the text</Cap> : null}
      {S.on('iris') ? <Cap x={1240} y={460} w={600} s={26} o={S.lin('iris', 10, 120)}>static scope: as in Pascal; unlike most Lisps of the time</Cap> : null}
      {S.on('def') ? <Exchange x={X0} y={640} e={R_PW} at="def" d={20} typed replyOnly s={30} /> : null}
      {S.on('run') ? <Exchange x={X0} y={740} e={R_L} at="run" s={32} /> : null}
      {S.on('run') ? <Exchange x={X0} y={850} e={R_PWA} at="run" d={30} s={32} /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0402 Functions that return functions: currying
const s0402 = new Session();
const R_TIMES = ex(s0402, 'fun times (x:int) (y:int) = x*y;');
const R_TW = ex(s0402, 'val twice = times 2;');
const R_T4 = ex(s0402, 'twice 4;');
const R_T34 = ex(s0402, 'times 3 4;');
/** A function card with argument slots in a row; filled slots show a value. */
const FnCard: React.FC<{x: number; y: number; name: string; slots: {label: string; v?: string; p?: number; pair?: boolean}[]; o?: number; out?: string; outP?: number; sub?: string}> = ({x, y, name, slots, o = 1, out, outP = 0, sub}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, display: 'flex', alignItems: 'center', gap: 18}}>
    <div style={{padding: '16px 22px', borderRadius: 18, border: `3px solid ${C.blue}`, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, display: 'flex', alignItems: 'center', gap: 16, boxShadow: '0 12px 30px rgba(0,0,0,0.45)'}}>
      <div>
        <div style={{fontFamily: MONO, fontSize: 32, fontWeight: 800, color: C.text}}>{name}</div>
        {sub ? <div style={{fontFamily: MONO, fontSize: 20, color: C.dim}}>{sub}</div> : null}
      </div>
      {slots.map((sl, i) => (
        <div key={i} style={{position: 'relative', minWidth: sl.pair ? 230 : 130, height: 70, borderRadius: sl.pair ? 35 : 12, border: `3px dashed ${C.dim}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 24, color: C.dim}}>
          {(sl.p ?? 0) > 0 ? <span style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: sl.p, transform: `translateY(${(1 - (sl.p ?? 0)) * -40}px)`}}><VChip v={sl.v || ''} ty="int" s={32} /></span> : sl.label}
        </div>
      ))}
    </div>
    {out !== undefined && outP > 0 ? <div style={{display: 'flex', alignItems: 'center', gap: 14, opacity: outP}}><span style={{fontFamily: MONO, fontSize: 40, color: C.dim}}>⇒</span><VChip v={out} ty="int" s={36} /></div> : null}
  </div>
);
export const S0402: React.FC = () => {
  const S = useS();
  const P = S.at('partial'), F = S.at('four'), B = S.at('both');
  const slot = (at: number) => S.ease(at, 14);
  const resetP = S.f >= P + 80 && S.f < B ? 1 : 0; // the times card is a template: after twice is printed off it, its slot empties again
  const timesSlots = S.f < B
    ? [{label: 'x:int', v: '2', p: resetP ? 0 : slot(P + 10)}, {label: 'y:int'}]
    : [{label: 'x:int', v: '3', p: slot(B + 6)}, {label: 'y:int', v: '4', p: slot(B + 26)}];
  const twiceP = S.sp(P + 40);
  const twiceV = val0(R_TW);
  const pairP = S.on('pair') ? S.lin('pair', 12) : 0;
  return (
    <>
      <H>Functions that return functions</H>
      <Exchange x={110} y={250} e={R_TIMES} at="card" s={30} />
      <Exchange x={110} y={350} e={R_TW} at="partial" s={30} />
      <Exchange x={110} y={450} e={R_T4} at="four" s={30} />
      <Exchange x={110} y={550} e={R_T34} at="both" s={30} />
      {S.on('hof') ? <Cap x={110} y={250} w={1200} s={30} c={C.text} wt={700} o={1 - S.lin('card', 8)}>Higher-order: functions as arguments, and as results</Cap> : null}
      {S.on('card') ? <FnCard x={760} y={670} name="times" slots={timesSlots} o={S.lin('card', 10)} out={val0(R_T34).value} outP={S.lin(B + 46, 8)} /> : null}
      {S.f >= P + 40 ? (
        <FnCard x={760} y={lerp(670, 820, twiceP)} name="twice" sub="x = 2 inside" slots={[{label: 'y:int', v: '4', p: slot(F + 6)}]} o={Math.min(1, twiceP * 1.4) * (1 - 0.6 * S.lin('both', 8))} out={val0(R_T4).value} outP={S.lin(F + 24, 8)} />
      ) : null}
      <Tower plates={[{id: 'tw', name: 'twice', value: twiceV.value, type: twiceV.type, at: P + 70} as PlateD]} at="partial" label="environment" base={1000} />
      {S.on('both') ? <Cap x={760} y={620} w={900} s={24} o={S.lin(B + 50, 10) * (1 - pairP)}><span style={{fontFamily: MONO, color: C.text}}>f e1 e2</span> means <span style={{fontFamily: MONO, color: C.text}}>(f e1) e2</span>: one argument at a time</Cap> : null}
      {pairP > 0 ? (
        <div style={{opacity: pairP}}>
          <div style={{position: 'absolute', left: 110, top: 690, fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.text}}>not the same as</div>
          <FnCard x={110} y={760} name="f" slots={[{label: '(e1, e2)', pair: true}]} />
          <div style={{position: 'absolute', left: 184, top: lerp(660, 786, S.ease(S.at('pair', 30), 18)), opacity: S.lin(S.at('pair', 26), 6), padding: '4px 22px', borderRadius: 30, border: `3px solid ${VALC}`, background: rgba(C.bg, 0.92), fontFamily: MONO, fontSize: 32, fontWeight: 700, color: VALC}}>(e1, e2)</div>
          <Cap x={110} y={880} w={600} s={24}>one argument, a pair, all at once</Cap>
          <Cap x={760} y={620} w={900} s={26} c={C.text} wt={700}>curried: arguments one at a time</Cap>
        </div>
      ) : null}
    </>
  );
};
