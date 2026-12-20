// Functions for any monad: mapM; State as a monad; the running sum (D3 arc ring, pause); a log as a monad (club printer).
import React from 'react';
// @ts-ignore d3 ships no types here
import * as d3 from 'd3';
import {C, H, Svg, useS, rgba, Ring} from '../kit';
import {LeanCard, leanGeom, Info, paintLean} from '../lean';
import {Illus, Lab, Question, useGapDim} from '../motifs';
import {Ctor, Dial} from '../coupling';
import {Printer, SpanBox, ValChip, lerp, smooth, cl01, eo, mix, mono} from '../world';
import {MAPM, EVAL_DIV125, EVAL_DIV105, R_DIV125, INST_STATE, INCREMENT, EVAL_INC, R_INC, CHECK_MAPM_INC, R_CHECK_MAPM_INC, EVAL_MAPM_INC, R_MAPM_INC, INST_LOG, SAVE_IF_EVEN, EVAL_SAVE, R_SAVE} from '../code';

const ease3 = (t: number) => { const u = cl01(t); return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; };
const wOf = (L: string[], s: number) => Math.round(Math.max(...L.map(l => l.length)) * s * 0.6 + 2 * s * 0.8 + 8);
const typedAt = (L: string[], from: number, per = 5) => L.map((t, i) => ({t, at: from + i * per}));
const TagChip: React.FC<{t: string; s?: number; style?: React.CSSProperties}> = ({t, s = 24, style}) => (
  <span style={{fontFamily: mono, fontWeight: 700, fontSize: s, color: C.teal, background: '#13201f', border: `2.5px solid ${rgba(C.teal, 0.85)}`, borderRadius: 9, padding: '2px 10px', whiteSpace: 'pre', ...style}}>{t}</span>
);

// ------------------------------------------------------------------ S0301 mapM
const MP = {x: 100, y: 290, s: 30};
const ML = MAPM.split('\n');
const MG = leanGeom(MP.x, MP.y, MP.s);
const MW = wOf(ML, MP.s);
const MF = ML[0].indexOf('m β'), MR = ML[0].indexOf('m (List');
const FN = 'fun (x : Nat) => if x == 0 then none else some (10 / x)';
const MACH = {x: 420, y: 660, w: FN.length * 22 * 0.6 + 60, h: 84};
const OUTX = [1300, 1470, 1640];
export const S0301: React.FC = () => {
  const S = useS();
  const t0 = S.at('many');
  const hl = [{at: 'map', a: 1, b: 1, c: C.blue, until: 'bind'}, {at: 'bind', a: 4, b: 6, c: C.blue, until: 'ret'}];
  const th = S.on('ret') ? S.ease('ret', 22) : 0;
  const who = S.on('who') ? S.ease('who', 14) : 0;
  const tagName = S.on('var') ? 'State Int' : S.on('log') ? 'WithLog Int' : S.on('fail') ? 'Option' : 'm';
  // the arc above line 1 joining the two m's, with the tag at its top
  const x1 = MG.col(MF) + MG.cw / 2, x2 = MG.col(MR) + MG.cw / 2, y0 = MG.line(1) + 4, top = MP.y - 46;
  const arcLen = (x2 - x1) + 2 * (y0 - top);
  const arc = `M${x1},${y0} C${x1},${top} ${x2},${top} ${x2},${y0}`;
  const run1 = S.on('fail'), run2 = S.on('whole');
  const A = run2 ? S.at('whole') : run1 ? S.at('fail') : 0;
  const ins = run2 ? ['1', '0', '5'] : ['1', '2', '5'];
  const outs = run2 ? [{k: 'some', v: '10'}, {k: 'none'}] : [{k: 'some', v: '10'}, {k: 'some', v: '5'}, {k: 'some', v: '2'}];
  const per = 18;
  const machLit = run1 ? Math.max(...ins.map((_, i) => { const t = S.f - A - i * per - 12; return t > 0 && t < 14 && i < outs.length ? Math.sin(Math.PI * t / 14) : 0; })) : 0;
  const collect = !run2 && run1 ? ease3((S.f - A - 3 * per - 34) / 20) : 0;
  const stop = run2 ? ease3((S.f - A - 2 * per - 30) / 14) : 0;
  return (<>
    <H at="many">One function, every monad</H>
    <LeanCard x={MP.x} y={MP.y} s={MP.s} w={MW} lines={typedAt(ML, t0, 5)} hl={hl}
      marks={[{at: 'who', line: 1, a: ML[0].indexOf('f : α → m β'), b: ML[0].indexOf('f : α → m β') + 11, c: C.gold}]} />
    <Svg>
      {th > 0 ? <>
        <SpanBox g={MG} n={1} a={MF} b={MF + 1} c={C.teal} o={th} />
        <SpanBox g={MG} n={1} a={MR} b={MR + 1} c={C.teal} o={th} />
        <path d={arc} fill="none" stroke={C.teal} strokeWidth={3.5} strokeDasharray={`${arcLen} ${arcLen}`} strokeDashoffset={arcLen * (1 - th)} />
      </> : null}
    </Svg>
    {th >= 0.9 ? <div style={{position: 'absolute', left: (x1 + x2) / 2, top: top + 12, transform: 'translate(-50%, -100%)'}}><TagChip t={tagName} /></div> : null}
    {who > 0 ? <Lab x={MP.x + MW + 30} y={MG.line(1) + 2} s={26} c={C.gold} o={who} wt={600}>its type decides</Lab> : null}
    {/* the example: chips through f into frames, then collected */}
    {run1 ? (<>
      <div style={{position: 'absolute', left: MACH.x, top: MACH.y - MACH.h / 2, width: MACH.w, height: MACH.h, borderRadius: 18, boxSizing: 'border-box',
        background: `linear-gradient(180deg, ${rgba(C.blue, 0.2 + 0.15 * machLit)}, ${rgba(C.blue, 0.06)})`, border: `3px solid ${rgba(C.blue, 0.6 + 0.4 * machLit)}`,
        boxShadow: `0 14px 30px rgba(0,0,0,0.45)${machLit > 0 ? `, 0 0 ${26 * machLit}px ${rgba(C.blue, 0.6 * machLit)}` : ''}`, display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: mono, fontSize: 22}}><span style={{whiteSpace: 'pre'}}>{paintLean(FN, 'fn')}</span></div>
      <Lab x={MACH.x} y={MACH.y - MACH.h / 2 - 40} s={24} mono c={C.blue}>f</Lab>
      <Illus x={MACH.x + MACH.w - 150} y={MACH.y - MACH.h / 2 - 40} t="for example" />
      {ins.map((v, i) => {
        const t = (S.f - A - i * per) / 26;
        const stopped = run2 && i === 2;
        const into = stopped ? 0 : ease3(t);
        if (into >= 1) return null;
        const x = lerp(200 + i * 70, MACH.x + 30, into);
        return <ValChip key={i + ins.join()} x={x} y={MACH.y} t={v} s={30} o={(1 - smooth((into - 0.8) / 0.2)) * (stopped ? 1 - 0.6 * stop : 1)} />;
      })}
      {outs.map((o, i) => {
        const t = (S.f - A - i * per - 20) / 22;
        if (t <= 0) return null;
        const p = ease3(t);
        const x = lerp(MACH.x + MACH.w - 40, OUTX[i], p);
        const gone = collect;
        return <div key={i + o.k} style={{position: 'absolute', left: lerp(x, 1470, gone), top: lerp(MACH.y, 860, gone), transform: 'translate(-50%, -50%)', opacity: (1 - smooth((gone - 0.7) / 0.3)) * Math.min(1, p * 3)}}>
          <Ctor k={o.k} v={o.v} s={30} open={!run2 ? cl01(collect * 2) : 0} lit={o.k === 'none' ? stop : 0} />
        </div>;
      })}
      {collect > 0 ? <div style={{position: 'absolute', left: 1470, top: 860, transform: `translate(-50%, -50%) scale(${0.8 + 0.2 * eo(collect)})`, opacity: smooth((collect - 0.5) / 0.5)}}><Ctor k="some" v="[10, 5, 2]" s={32} /></div> : null}
      {run2 && stop > 0 ? <Lab x={200 + 2 * 70 - 60} y={MACH.y + 40} s={22} c={C.dim} o={stop} wt={600}>never looked at</Lab> : null}
    </>) : null}
    <Info x={MP.x} y={790} w={1080} s={22} at={S.at('fail', 3 * per + 50)} lines={[EVAL_DIV125, R_DIV125, {t: EVAL_DIV105, at: S.at('whole', 2 * per + 40)}, {t: 'none', at: S.at('whole', 2 * per + 40)}]} />
  </>);
};

// ------------------------------------------------------------------ S0302 State as a monad
const SP = {x: 100, y: 250, s: 28};
const SL = [...INST_STATE.split('\n'), '', ...INCREMENT.split('\n')];
const SG = leanGeom(SP.x, SP.y, SP.s);
const SW = wOf(SL, SP.s);
const ST = SL[0].indexOf('State σ');
export const S0302: React.FC = () => {
  const S = useS();
  const lines = SL.map((t, i) => ({t, at: i < 6 ? S.at('inst') + i * 5 : S.at('inc') + (i - 7) * 5}));
  const one = S.on('one') ? S.ease('one', 12) : 0;
  const tag = S.on('param') ? S.ease('param', 18) : 0;
  const cant = S.on('cant') ? S.lin('cant', 60) : 0;
  const hl = [{at: 'get', a: 9, b: 9, c: C.gold, until: 'set'}, {at: 'set', a: 10, b: 10, c: C.gold, until: 'ret'}, {at: 'ret', a: 11, b: 11, c: C.gold}];
  const dialIn = S.on('inc', 20) ? S.ease('inc', 16, 20) : 0;
  const v = S.on('set', 10) ? '15' : '10';
  const read = S.on('get') ? S.ease('get', 14) : 0;
  const ret = S.on('ret') ? ease3(S.lin('ret', 26)) : 0;
  const DX = 1180, DY = 720;
  // two consecutive steps, offered a Nat state and then a String state
  const st1 = ease3(cant / 0.3), st2 = ease3((cant - 0.35) / 0.3), off = ease3((cant - 0.7) / 0.3);
  const STEP = [{x: 1120, y: 470}, {x: 1460, y: 470}];
  return (<>
    <H at="inst">State, as a monad</H>
    <LeanCard x={SP.x} y={SP.y} s={SP.s} w={SW} lines={lines} hl={hl} />
    <Svg>{one > 0 ? <SpanBox g={SG} n={1} a={ST + 6} b={ST + 7} c={C.teal} o={one} /> : null}{one > 0 ? <SpanBox g={SG} n={1} a={ST} b={ST + 5} c={C.teal} o={one} /> : null}</Svg>
    {/* State σ as a teal tag with σ filled, one socket left open */}
    {tag > 0 ? (
      <div style={{position: 'absolute', left: 1120, top: 280, opacity: tag, transform: `translateY(${(1 - tag) * 20}px)`, display: 'flex', alignItems: 'center', gap: 12,
        fontFamily: mono, fontWeight: 700, fontSize: 34, color: C.teal, background: '#13201f', border: `3px solid ${C.teal}`, borderRadius: 14, padding: '8px 18px'}}>
        State
        <span style={{display: 'inline-block', padding: '0 12px', borderRadius: 8, background: rgba(C.teal, 0.25), border: `2.5px solid ${C.teal}`}}>σ</span>
        <span style={{display: 'inline-block', width: 44, height: 44, borderRadius: 8, border: `2.5px dashed ${C.teal}`, background: '#0b1110'}} />
      </div>
    ) : null}
    {tag > 0 ? <Lab x={1120} y={364} s={24} c={C.dim} o={tag} wt={600}>one socket left: the shape the class asks for</Lab> : null}
    {cant > 0 ? (<>
      {STEP.map((p, i) => (
        <div key={i} style={{position: 'absolute', left: p.x, top: p.y, width: 280, height: 110, borderRadius: 16, border: `2.5px solid ${C.line}`, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, opacity: Math.min(1, cant * 5)}}>
          <div style={{position: 'absolute', left: 18, top: 12, fontFamily: mono, fontSize: 26, color: C.blue, fontWeight: 700}}>{i ? 'set' : 'get'}</div>
          <div style={{position: 'absolute', right: 16, top: 30, width: 120, height: 56, borderRadius: 10, border: `2.5px dashed ${rgba(C.teal, 0.8)}`}} />
        </div>
      ))}
      <div style={{position: 'absolute', left: 1400, top: 504, fontFamily: mono, fontSize: 30, color: C.dim, opacity: Math.min(1, cant * 5)}}>→</div>
      <div style={{position: 'absolute', left: lerp(1060, STEP[0].x + 148, st1), top: lerp(640, STEP[0].y + 32, st1)}}><TagChip t="σ = Nat" s={22} /></div>
      {st2 > 0 ? <div style={{position: 'absolute', left: lerp(1400, STEP[1].x + 148, st2) + off * 120, top: lerp(640, STEP[1].y + 32, st2) + off * off * 260, opacity: 1 - off,
        transform: `rotate(${off * 30}deg)`}}><TagChip t="σ = String" s={22} style={{color: C.red, borderColor: C.red, background: rgba(C.red, 0.1)}} /></div> : null}
    </>) : null}
    {/* increment 5, from 10 */}
    {dialIn > 0 ? (<div style={{opacity: dialIn * (S.on('inc') ? 1 : 0)}}>
      <Dial x={DX} y={DY} r={64} v={v} lit={S.on('set', 4) ? Math.sin(Math.PI * cl01(S.lin('set', 20, 4))) : 0} />
      <Lab x={DX - 80} y={DY + 80} w={160} center s={24} c={C.dim}>the state</Lab>
      <Lab x={DX + 110} y={DY - 92} s={24} mono c={C.blue}>increment 5</Lab>
      {read > 0 ? <ValChip x={DX + 200} y={DY - (1 - read) * 0 } t="i = 10" s={28} o={read * (1 - ret)} /> : null}
      {S.on('set', 4) ? <Lab x={DX + 110} y={DY + 40} s={24} mono c={C.gold} o={S.ease('set', 12, 4)}>set 15</Lab> : null}
      {ret > 0 ? <ValChip x={lerp(DX + 200, 1600, ret)} y={lerp(DY, DY + 10, ret)} t="10" s={30} lit={ret} /> : null}
      {ret > 0 ? <Lab x={1520} y={DY + 50} s={22} c={C.gold} o={ret} wt={600}>handed back</Lab> : null}
    </div>) : null}
    <Info x={1120} y={850} w={560} s={26} at={S.at('ret', 30)} lines={[EVAL_INC, R_INC]} />
  </>);
};

// ------------------------------------------------------------------ S0303 A running sum (pause): D3 arc ring
const RC = {x: 1390, y: 500, r0: 150, r1: 215};
const ADDS = [1, 2, 3, 4, 5];
const STARTS = ADDS.map((_, i) => ADDS.slice(0, i).reduce((a, b) => a + b, 0)); // [0, 1, 3, 6, 10], computed
const TOTAL = ADDS.reduce((a, b) => a + b, 0);
const ang = (v: number) => (v / TOTAL) * Math.PI * 2;
const UNF = 'List Int → Int → (Int × List Int)';
export const S0303: React.FC = () => {
  const S = useS();
  const dim = useGapDim();
  const ringIn = S.on('q') ? S.ease('q', 18) : 0;
  const keys = ['l0', 'l1', 'l2', 'l3', 'l4'];
  const grow = (i: number) => {
    if (!S.on(keys[i])) return 0;
    if (i < 4) return ease3(S.lin(keys[i], 16));
    return ease3((S.f - S.at('l4')) / Math.max(12, S.at('total', 8) - S.at('l4')));
  };
  const arcGen = d3.arc().innerRadius(RC.r0).outerRadius(RC.r1).cornerRadius(6).padAngle(0.012);
  const total = S.on('total') ? S.ease('total', 14) : 0;
  const each = S.on('each') ? Math.sin(Math.PI * cl01(S.lin('each', 40))) : 0;
  const listY = RC.y + RC.r1 + 90;
  const CY = 300;
  const cardLines = [R_CHECK_MAPM_INC, '', EVAL_MAPM_INC];
  return (<>
    <div style={{opacity: dim}}>
      <H at="type">A running sum</H>
      <div style={{position: 'absolute', left: 100, top: CY, fontFamily: mono, fontSize: 28, whiteSpace: 'pre', opacity: S.on('type') ? S.ease('type', 14) : 0}}>{paintLean(cardLines[0], 'c0')}</div>
      {S.on('unfold') ? <div style={{position: 'absolute', left: 100, top: CY + 60, fontFamily: mono, fontSize: 28, whiteSpace: 'pre', opacity: S.ease('unfold', 14)}}>
        <span style={{color: C.dim, fontFamily: 'Figtree', fontWeight: 600}}>that is,  </span>{paintLean(UNF, 'c1')}</div> : null}
      {S.on('unfold') ? <Illus x={100} y={CY + 116} t="unfolded by hand" o={S.ease('unfold', 14)} /> : null}
    </div>
    {S.on('q') ? <LeanCard x={100} y={CY + 190} s={28} w={wOf([EVAL_MAPM_INC], 28)} lines={[EVAL_MAPM_INC]} at="q" /> : null}
    <Info x={100} y={CY + 310} w={560} s={28} at="ans" lines={[R_MAPM_INC]} />
    {/* the ring: its full circle is 15 */}
    {ringIn > 0 ? (
      <Svg style={{opacity: ringIn}}>
        <g transform={`translate(${RC.x},${RC.y})`}>
          <path d={arcGen({startAngle: 0, endAngle: Math.PI * 2 - 0.0001}) as string} fill={rgba(C.slate, 0.1)} stroke={rgba(C.slate, 0.45)} strokeWidth={2} strokeDasharray="6 7" />
          {ADDS.map((a, i) => {
            const g = grow(i);
            if (g <= 0) return null;
            const s0 = ang(STARTS[i]), s1 = s0 + ang(a) * g;
            const mid = (s0 + s1) / 2, rm = (RC.r0 + RC.r1) / 2;
            return <g key={i}>
              <path d={arcGen({startAngle: s0, endAngle: s1}) as string} fill={mix('#ffbf5e', '#e08a5b', i / 5)} fillOpacity={0.85} stroke="#16181d" strokeWidth={2} />
              {g > 0.6 ? <text x={Math.sin(mid) * rm} y={-Math.cos(mid) * rm + 10} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={26} fill="#2a1d08" opacity={(g - 0.6) / 0.4}>+{a}</text> : null}
            </g>;
          })}
          {/* the start angle's label at each arc's root */}
          {STARTS.map((v, i) => {
            const g = grow(i);
            if (g <= 0) return null;
            const a0 = ang(v), rr = RC.r1 + 36 + 10 * each;
            const tickIn = Math.sin(a0) * (RC.r0 - 8), tickInY = -Math.cos(a0) * (RC.r0 - 8);
            return <g key={'s' + i} opacity={Math.min(1, g * 3)}>
              <line x1={tickIn} y1={tickInY} x2={Math.sin(a0) * (RC.r1 + 12)} y2={-Math.cos(a0) * (RC.r1 + 12)} stroke={C.text} strokeWidth={3} />
              <text x={Math.sin(a0) * rr} y={-Math.cos(a0) * rr + 11} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={32} fill={i === 0 && total > 0 ? C.text : C.text}>{v}</text>
            </g>;
          })}
          {total > 0 ? <text x={0} y={22} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={70} fill={C.gold} opacity={total}>{TOTAL}</text> : null}
          {total > 0 ? <text x={0} y={62} textAnchor="middle" fontFamily="Figtree" fontWeight={600} fontSize={24} fill={C.dim} opacity={total}>the state at the end</text> : null}
        </g>
      </Svg>
    ) : null}
    {/* the list, each entry copied from a root label as its arc begins */}
    {S.on('l0') ? (
      <div style={{position: 'absolute', left: RC.x - 230, top: listY, width: 460, display: 'flex', justifyContent: 'center', fontFamily: mono, fontSize: 36, fontWeight: 700, color: C.text, whiteSpace: 'pre'}}>
        <span>[</span>
        {STARTS.map((v, i) => {
          const g = grow(i);
          return <span key={i} style={{color: C.gold, opacity: cl01(g * 2), display: 'inline-block', transform: `translateY(${(1 - eo(g)) * -60}px)`, background: each > 0 ? rgba(C.gold, 0.18 * each) : undefined, borderRadius: 6}}>{v}{i < 4 ? <span style={{color: C.text}}>, </span> : null}</span>;
        })}
        <span>]</span>
      </div>
    ) : null}
    {S.on('behind') ? <Lab x={RC.x - 260} w={520} center y={listY + 62} s={24} c={C.dim} o={S.ease('behind', 14)} wt={600}>each entry: the state before its step</Lab> : null}
    <Question at="q" x={100} y={850} w={1060}>What pair does <span style={{fontFamily: mono}}>mapM increment [1, 2, 3, 4, 5] 0</span> give?</Question>
    <Ring x={1750} y={210} />
  </>);
};

// ------------------------------------------------------------------ S0304 A log as a monad: the club printer
const LP = {x: 100, y: 250, s: 24};
const LL = [...INST_LOG.split('\n'), '', ...SAVE_IF_EVEN.split('\n')];
const LW = wOf(LL, LP.s);
const PR = {x: 1600, y: 780};
const HEAD = {x: 1350, y: 620};
export const S0304: React.FC = () => {
  const S = useS();
  const lines = LL.map((t, i) => ({t, at: i < 6 ? S.at('inst') + i * 4 : S.at('save') + (i - 7) * 4}));
  const hl = [{at: 'save', a: 8, b: 12, c: C.blue, until: 'map'}];
  const A = S.at('logs');
  const per = 22;
  const run = S.on('logs');
  const printed = [2, 4].filter(v => S.f >= A + (v - 1) * per + 24);
  const lastV = printed.length ? printed[printed.length - 1] : 0;
  const feed = lastV ? cl01((S.f - (A + (lastV - 1) * per + 24)) / 12) : 1;
  const busy = [2, 4].reduce((m, v) => Math.max(m, Math.sin(Math.PI * cl01((S.f - (A + (v - 1) * per + 20)) / 16))), 0);
  const logHL = S.on('log') ? Math.sin(Math.PI * cl01(S.lin('log', 40))) : 0;
  const valHL = S.on('val') ? Math.sin(Math.PI * cl01(S.lin('val', 40))) : 0;
  const prIn = S.on('save') ? S.ease('save', 18) : 0;
  return (<>
    <H at="inst">A log, as a monad</H>
    <LeanCard x={LP.x} y={LP.y} s={LP.s} w={LW} lines={lines} hl={hl} />
    <div style={{opacity: prIn, transform: `translateY(${(1 - prIn) * 40}px)`}}>
      <Printer x={PR.x} y={PR.y} lines={printed.map(String)} feed={feed} busy={busy} />
      <Illus x={PR.x - 150} y={PR.y + 190} t="illustration" />
    </div>
    {logHL > 0 ? <div style={{position: 'absolute', left: PR.x - 100, top: PR.y - 170, width: 200, height: 160, borderRadius: 12, boxShadow: `0 0 ${30 * logHL}px ${rgba(C.gold, 0.7 * logHL)}`, border: `3px solid ${rgba(C.gold, logHL)}`}} /> : null}
    {/* the read head beside the printer, and the five chips */}
    {prIn > 0 ? <>
      <Lab x={1160} y={240} s={24} c={C.dim} o={prIn}>one to five</Lab>
      <Lab x={1000} y={958} s={24} c={C.dim} o={prIn}>the value list</Lab>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: prIn * 0.6}}>
        <path d={`M1300,330 L${HEAD.x},${HEAD.y} L1150,895`} fill="none" stroke={C.line} strokeWidth={3} strokeDasharray="8 8" />
      </svg>
    </> : null}
    {[1, 2, 3, 4, 5].map((v, i) => {
      if (!S.on('save')) return null;
      const t = run ? (S.f - A - i * per) / 30 : 0;
      const sx = 1168 + i * 66, sy = 300, ex = 1018 + i * 66, ey = 920;
      let x = sx, y = sy;
      const u = cl01(t);
      if (u > 0) {
        if (u < 0.5) { const k = ease3(u / 0.5); x = lerp(sx, HEAD.x, k); y = lerp(sy, HEAD.y, k); }
        else { const k = ease3((u - 0.5) / 0.5); x = lerp(HEAD.x, ex, k); y = lerp(HEAD.y, ey, k); }
      }
      const atHead = Math.sin(Math.PI * cl01((t - 0.35) / 0.3));
      return <ValChip key={v} x={x} y={y} t={String(v)} s={32} o={prIn} lit={Math.max(atHead * (v % 2 === 0 ? 1 : 0.2), u >= 1 ? valHL : 0)} />;
    })}
    <Info x={LP.x} y={LP.y + 2 + LP.s + LL.length * LP.s * 1.45 + 30} w={LW} s={24} at="map" lines={[EVAL_SAVE, R_SAVE]} />
  </>);
};
