// Chapters 6 to 8: the role of verification; industrial strength; close.
import React from 'react';
import {lightning} from '@remotion/effects/lightning';
import {random} from 'remotion';
import {C, FONT, MONO, In, H, rgba, useS, Ring} from '../kit';
import {Pseudo, psLineY, PROGRAM, ANNOTATED, Printout, Fx, Illus, Lab, Question, lerp, clamp01, coffee, i32, bits32, PRIMES, ASSERT, ROPE, paintPs} from '../motifs';
import {ez} from './util';

// ================================================================ S0601 A language for understanding
// The illustrative run: the step L:=M+1 mis-typed as L:=M+2, searching the ten primes for 13. After one pass the
// state breaks MustBe(L,U) (13 is at 6, the range is 7..10), so the assert at the top of the loop fires.
// (L:=M, the bug from the halting question, keeps MustBe true: it fails by never stopping, so it can't trip this assert.)
const RUN601 = (() => {
  const X = PRIMES, N = 10, T = 13;
  const mustBe = (L: number, U: number) => { const at = X.findIndex((v, i) => i >= 1 && v === T); return at < 0 || (at >= L && at <= U); };
  let L = 1, U = N; const rows: {L: number; U: number; M: number; xm: number; ok: boolean}[] = [];
  for (let k = 0; k < 10; k++) {
    if (!mustBe(L, U)) return {rows, fail: {L, U}};
    if (L > U) break;
    const M = Math.floor((L + U) / 2), xm = X[M];
    rows.push({L, U, M, xm, ok: true});
    if (xm < T) L = M + 2; else if (xm === T) break; else U = M - 1;
  }
  return {rows, fail: null as null | {L: number; U: number}};
})();
const BUGGY = PROGRAM.map((l, i) => (i === 7 ? '        X[M] < T:  L:=M+2' : l));
export const S0601: React.FC = () => {
  const S = useS();
  const det = S.ease('assert', 18);
  const fire = S.on('fire', 30);
  const off = S.ease('off', 10, 6);
  const bugOn = S.on('fire');
  const lamp = off > 0.5 ? '#3a3f52' : fire ? C.red : C.green;
  const PX = 100, PY = 330, PW = 760, PS = 28;
  const r = RUN601.rows[0];
  return (
    <>
      <H color={C.teal}>A language for understanding</H>
      <Pseudo x={PX} y={PY} w={PW} s={PS} lines={bugOn ? BUGGY : PROGRAM} hl={i => (i === 2 ? (fire && off < 0.5 ? 1 : 0) : i === 7 && bugOn ? 0.6 : 0)} hc={C.red} show={i => (i === 2 ? 1 - 0.75 * det : 1)} />
      {/* the smoke detector on the panel's top edge */}
      <div style={{position: 'absolute', left: PX + PW / 2 - 110, top: PY - 70, width: 220, height: 84, opacity: det, transform: `translateY(${(1 - det) * 30}px)`}}>
        <div style={{position: 'absolute', left: 0, top: 10, width: 220, height: 64, borderRadius: '50% 50% 40% 40% / 40% 40% 60% 60%', background: 'linear-gradient(180deg,#f2f2ee,#c9cbd2)', border: '2px solid #8b8f9c'}} />
        {[0, 1, 2, 3, 4].map(k => <div key={k} style={{position: 'absolute', left: 50 + k * 26, top: 24, width: 14, height: 4, borderRadius: 2, background: '#9aa0ad'}} />)}
        <div style={{position: 'absolute', left: 64, top: 36, fontFamily: MONO, fontWeight: 800, fontSize: 24, color: '#2c3140', letterSpacing: 2}}>assert</div>
        <div style={{position: 'absolute', left: 178, top: 30, width: 18, height: 18, borderRadius: 9, background: lamp, boxShadow: fire && off < 0.5 ? `0 0 22px ${C.red}` : undefined}} />
        {/* the off switch */}
        <div style={{position: 'absolute', left: 226, top: 26, width: 46, height: 26, borderRadius: 13, background: off > 0.5 ? '#3a3f52' : rgba(C.green, 0.5), border: '2px solid #8b8f9c'}}>
          <div style={{position: 'absolute', top: 2, left: lerp(22, 2, off), width: 18, height: 18, borderRadius: 9, background: '#f2f2ee'}} />
        </div>
      </div>
      {/* the run */}
      <In at="fire" x={980} y={300} from="fade">
        <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 26, color: C.dim, display: 'flex', alignItems: 'center', gap: 14}}>a run with a typo: <span style={{fontFamily: MONO, color: C.red}}>L:=M+2</span>, T = 13</div>
      </In>
      <Illus x={980} y={350} t="illustration" o={S.ease('fire', 10)} />
      <In at="fire" d={8} x={980} y={410} from="fade">
        <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text, lineHeight: 1.6}}>
          <div>L = {r.L}, U = {r.U}, M = {r.M}: X[{r.M}] = {r.xm} &lt; 13</div>
          <div>L := {r.M} + 2 = <span style={{color: C.red}}>{RUN601.fail?.L}</span></div>
          <div style={{color: C.dim}}>but 13 is X[6], outside {RUN601.fail?.L}..{RUN601.fail?.U}</div>
        </div>
      </In>
      {fire ? <div style={{position: 'absolute', left: 980, top: 590, fontFamily: MONO, fontWeight: 800, fontSize: 34, color: C.red, background: rgba(C.red, 0.12), border: `2px solid ${C.red}`, borderRadius: 12, padding: '8px 18px', opacity: 1 - 0.6 * off}}>assertion failed: line 3 · run stopped</div> : null}
      <In at="off" x={980} y={680} from="fade"><div style={{fontFamily: FONT, fontWeight: 700, fontSize: 28, color: C.dim}}>switched off when it costs too much</div></In>
      <In at="debug" x={100} y={840} from="up"><div style={{fontFamily: FONT, fontWeight: 700, fontSize: 30, color: C.text}}>Debugging: a violated assertion points at the bug</div></In>
      <In at="maint" x={100} y={900} from="up"><div style={{fontFamily: FONT, fontWeight: 700, fontSize: 30, color: C.text}}>Maintenance: it says what the state must be, years later</div></In>
    </>
  );
};

// ================================================================ S0602 The easy parts
const ROAD: [number, number][] = [[80, 840], [380, 840], [560, 600], [720, 420], [860, 380], [1000, 420], [1160, 600], [1320, 800], [1900, 800]];
const PH = [1480, 1700];
const segLen = ROAD.slice(1).map((p, i) => Math.hypot(p[0] - ROAD[i][0], p[1] - ROAD[i][1]));
const roadLen = segLen.reduce((a, b) => a + b, 0);
const roadAt = (d: number): [number, number, number] => {
  let r = Math.max(0, d);
  for (let i = 0; i < segLen.length; i++) {
    if (r <= segLen[i] || i === segLen.length - 1) { const t = Math.min(1, r / segLen[i]); const a = ROAD[i], b = ROAD[i + 1]; return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), Math.atan2(b[1] - a[1], b[0] - a[0])]; }
    r -= segLen[i];
  }
  return [ROAD[ROAD.length - 1][0], ROAD[ROAD.length - 1][1], 0];
};
const distToX = (x: number) => { let d = 0; for (let i = 0; i < segLen.length; i++) { const a = ROAD[i], b = ROAD[i + 1]; if (x <= b[0]) return d + segLen[i] * (x - a[0]) / (b[0] - a[0]); d += segLen[i]; } return roadLen; };
export const S0602: React.FC = () => {
  const S = useS();
  const show = S.ease('road', 18);
  const dEnd = distToX(PH[0]);
  const drive = ez(S, S.at('car'), Math.max(30, S.at('pothole') - S.at('car') + 10));
  const d = lerp(distToX(140), dEnd, drive);
  const [cx, cy, ang] = roadAt(d);
  const drop = S.ease('pothole', 10, 12);
  const pathD = 'M' + ROAD.map(p => p.join(',')).join(' L');
  return (
    <>
      <H color={C.amber}>The easy parts</H>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: show}}>
        <path d={`M300,880 L860,330 L1420,880 Z`} fill="#1c2645" />
        <path d={pathD} fill="none" stroke="#454d66" strokeWidth={46} strokeLinejoin="round" />
        <path d={pathD} fill="none" stroke="#e8e2c8" strokeWidth={3} strokeDasharray="22 22" strokeLinejoin="round" />
        {/* guardrails on the climb and descent */}
        {Array.from({length: 18}, (_, k) => { const [x, y] = roadAt(distToX(400) + k * ((distToX(1300) - distToX(400)) / 17)); return <g key={k}><line x1={x} y1={y - 26} x2={x} y2={y - 52} stroke="#c9ced9" strokeWidth={4} /></g>; })}
        <path d={'M' + Array.from({length: 18}, (_, k) => { const [x, y] = roadAt(distToX(400) + k * ((distToX(1300) - distToX(400)) / 17)); return `${x},${y - 48}`; }).join(' L')} fill="none" stroke="#c9ced9" strokeWidth={5} />
        {PH.map((x, k) => <ellipse key={k} cx={x} cy={803} rx={52} ry={14} fill="#0a0d18" stroke="#2a2f40" strokeWidth={3} />)}
      </svg>
      <Lab x={110} y={560} s={30} c={C.green} o={show}>hard part:<br />careful techniques</Lab>
      {PH.map((x, k) => <Lab key={k} x={x - 70} y={850} s={26} c={C.red} o={show}>easy part</Lab>)}
      <Illus x={100} y={900} t="illustration" o={show} />
      {S.on('car') ? (
        <div style={{position: 'absolute', left: cx - 50, top: cy - 52 + drop * 26, width: 100, height: 46, transform: `rotate(${ang * (1 - drop) + drop * 0.25}rad)`, transformOrigin: '50% 100%'}}>
          <div style={{position: 'absolute', left: 0, top: 10, width: 100, height: 26, borderRadius: 8, background: C.blue}} />
          <div style={{position: 'absolute', left: 22, top: 0, width: 52, height: 18, borderRadius: '10px 10px 0 0', background: '#8fb8ff'}} />
          <div style={{position: 'absolute', left: 12, top: 30, width: 20, height: 20, borderRadius: 10, background: '#111'}} />
          <div style={{position: 'absolute', left: 68, top: 30, width: 20, height: 20, borderRadius: 10, background: '#111'}} />
        </div>
      ) : null}
      <In at="pothole" d={20} x={1300} y={560} from="fade"><div style={{fontFamily: FONT, fontWeight: 800, fontSize: 34, color: C.text, width: 560}}>the bugs are in the easy parts</div></In>
    </>
  );
};

// ================================================================ S0701 At scale
export const S0701: React.FC = () => {
  const S = useS();
  const fill = ez(S, S.at('tray'), Math.max(40, S.at('ontime') - S.at('tray')));
  const staff = S.ease('staff', 26);
  const green = S.ease('ontime', 12);
  const TX = 300, TY = 520, TW = 1000, TH = 260;
  const nCards = Math.round(150 * fill);
  return (
    <>
      <H color={C.blue}>At scale</H>
      <In at="informal" x={100} y={230} from="fade"><div style={{fontFamily: FONT, fontWeight: 600, fontSize: 30, color: C.dim}}>specify every module · develop from the spec · verify</div></In>
      <In at="mills" x={100} y={300} from="fade"><div style={{fontFamily: FONT, fontWeight: 700, fontSize: 32, color: C.text}}>Harlan Mills, IBM Federal Systems Division, 1980</div></In>
      {/* the tray */}
      <div style={{position: 'absolute', left: TX, top: TY, width: TW, height: TH, opacity: S.ease('tray', 12)}}>
        <div style={{position: 'absolute', left: 0, bottom: 0, width: TW, height: TH, border: '6px solid #8b7a5a', borderTop: 'none', borderRadius: '0 0 16px 16px', background: rgba('#000000', 0.2), boxSizing: 'border-box'}} />
        {Array.from({length: nCards}, (_, k) => <div key={k} style={{position: 'absolute', left: 10 + k * 6.4, bottom: 6, width: 5, height: TH - 40 + random('c' + k) * 6, background: k % 2 ? '#e9dfc2' : '#f3ead0', borderRadius: '2px 2px 0 0', boxShadow: '1px 0 0 rgba(0,0,0,0.25)'}} />)}
        {/* the due-date tag */}
        <div style={{position: 'absolute', left: TW - 20, top: -30, padding: '8px 18px', borderRadius: 10, background: green > 0 ? C.green : C.amber, color: C.bg, fontFamily: FONT, fontWeight: 800, fontSize: 28, transform: 'rotate(6deg)'}}>{green > 0.5 ? 'on time' : 'due date'}</div>
      </div>
      <Illus x={TX} y={TY + TH + 14} t="illustration" o={S.ease('tray', 12)} />
      <In at="tray" x={TX} y={TY - 120} from="fade"><div style={{fontFamily: MONO, fontWeight: 800, fontSize: 58, color: C.text}}>{Math.round(3000000 * fill).toLocaleString('en-US')} <span style={{fontFamily: FONT, fontSize: 30, color: C.dim}}>words of code and data</span></div></In>
      <In at="staff" x={TX} y={TY + TH + 70} from="fade"><div style={{fontFamily: MONO, fontWeight: 800, fontSize: 48, color: C.gold}}>{Math.round(200 * staff)} <span style={{fontFamily: FONT, fontSize: 30, color: C.dim}}>staff-years</span></div></In>
      <In at="ontime" x={1380} y={760} from="fade"><div style={{fontFamily: FONT, fontWeight: 800, fontSize: 34, color: C.green}}>on time, under budget</div></In>
    </>
  );
};

// ================================================================ S0702 Machine-checked
export const S0702: React.FC = () => {
  const S = useS();
  const grow = S.ease('bars', 30, 20);
  const base = 880, k = 0.13;
  const B = [{x: 250, v: 556, t: 'message flow modulator', note: 'proved fully correct: the small one only', cue: 'f1'}, {x: 560, v: 4211, t: 'network interface', note: '2–4 lines per programmer per day', cue: 'f2'}];
  return (
    <>
      <H color={C.violet}>Machine-checked</H>
      <In at="bars" x={100} y={230} from="fade"><div style={{fontFamily: FONT, fontWeight: 700, fontSize: 30, color: C.text}}>Gypsy · Don Good · University of Texas at Austin</div></In>
      {B.map((b, i) => {
        const h = b.v * k * grow;
        return (
          <div key={i}>
            <div style={{position: 'absolute', left: b.x, top: base - h, width: 160, height: h, borderRadius: '10px 10px 0 0', background: `linear-gradient(180deg, ${C.violet}, ${rgba(C.blue, 0.5)})`}} />
            <div style={{position: 'absolute', left: b.x, width: 160, top: base - h - 56, textAlign: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 38, color: C.text, opacity: grow}}>{Math.round(b.v * grow)}<span style={{color: C.gold, fontSize: 34}}>*</span></div>
            <div style={{position: 'absolute', left: b.x - 40, width: 240, top: base + 12, textAlign: 'center', fontFamily: FONT, fontWeight: 600, fontSize: 24, color: C.dim, opacity: grow}}>{b.t}<br />lines</div>
          </div>
        );
      })}
      <In at="zero" x={900} y={330} from="pop"><div style={{fontFamily: MONO, fontWeight: 800, fontSize: 48, color: C.green}}>bugs found in testing: 0</div></In>
      {/* footnote strips unfurl downward */}
      {B.map((b, i) => {
        const p = S.ease(b.cue, 22);
        return (
          <div key={'n' + i} style={{position: 'absolute', left: 900, top: 450 + i * 130, width: 820, height: 100 * p, overflow: 'hidden', opacity: S.on(b.cue) ? 1 : 0}}>
            <div style={{boxSizing: 'border-box', height: 100, padding: '14px 22px', borderRadius: 10, background: '#efe8d2', color: '#1d2433', fontFamily: FONT, fontWeight: 700, fontSize: 32, display: 'flex', alignItems: 'center', gap: 14}}><span style={{color: '#9a6a00', fontSize: 40}}>*</span>{b.note}</div>
          </div>
        );
      })}
      <In at="names" x={900} y={760} from="fade">
        <div style={{fontFamily: FONT, fontWeight: 600, fontSize: 28, color: C.dim, lineHeight: 1.6}}>
          <div><span style={{color: C.text, fontWeight: 800}}>Edsger Dijkstra</span>: program and proof together, early 1970s</div>
          <div><span style={{color: C.text, fontWeight: 800}}>David Gries</span>: <i>The Science of Programming</i>, 1981</div>
        </div>
      </In>
    </>
  );
};

// ================================================================ S0801 The coffee can (pause beat 3)
const CAN = {x: 340, y: 420, w: 420, h: 470};
// bean slots in the can, stable and seeded
const SLOTS = Array.from({length: 12}, (_, k) => ({x: CAN.x + 70 + (k % 4) * 90 + random('bx' + k) * 20, y: CAN.y + CAN.h - 80 - Math.floor(k / 4) * 74 + random('by' + k) * 14}));
export const S0801: React.FC = () => {
  const S = useS();
  const sim = coffee(3, 5, 1983);
  const r0 = S.at('run') + 6, r1 = S.at('any') - 8;
  const per = (r1 - r0) / sim.steps.length;
  const done = S.on('run') ? Math.max(0, Math.min(sim.steps.length, Math.floor((S.f - r0) / per))) : 0;
  const cur = S.on('run') && done < sim.steps.length ? sim.steps[done] : null;
  const curP = cur ? clamp01((S.f - r0 - done * per) / per) : 0;
  const state = done === 0 ? {w: 3, b: 5} : sim.steps[done - 1].after;
  const beans: ('w' | 'b')[] = [...Array(state.w).fill('w'), ...Array(state.b).fill('b')];
  const rule = S.ease('rule', 14);
  return (
    <>
      <H color={C.gold}>The coffee can</H>
      {/* the can */}
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: S.ease('can', 14)}}>
        <rect x={CAN.x} y={CAN.y} width={CAN.w} height={CAN.h} rx={20} fill="#3b4566" stroke="#8b95b6" strokeWidth={4} />
        <ellipse cx={CAN.x + CAN.w / 2} cy={CAN.y} rx={CAN.w / 2} ry={34} fill="#2b3350" stroke="#8b95b6" strokeWidth={4} />
        {[0.25, 0.5, 0.75].map(t => <line key={t} x1={CAN.x} y1={CAN.y + CAN.h * t} x2={CAN.x + CAN.w} y2={CAN.y + CAN.h * t} stroke="#4c5780" strokeWidth={3} />)}
      </svg>
      {beans.map((b, k) => <div key={k} style={{position: 'absolute', left: SLOTS[k].x, top: SLOTS[k].y, width: 52, height: 36, borderRadius: '50%', background: b === 'w' ? '#f4f1e6' : '#1a1a1a', border: `3px solid ${b === 'w' ? '#c9c2aa' : '#555'}`, opacity: S.ease('can', 14)}} />)}
      {/* the pilot light: white count odd */}
      <div style={{position: 'absolute', left: CAN.x + CAN.w / 2 - 150, top: CAN.y - 110, width: 300, display: 'flex', alignItems: 'center', gap: 14, opacity: S.ease('can', 14)}}>
        <div style={{width: 30, height: 30, borderRadius: 15, background: state.w % 2 ? C.green : '#3a3f52', boxShadow: state.w % 2 ? `0 0 22px ${C.green}` : undefined}} />
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, color: C.text}}>white count: odd</div>
      </div>
      <Lab x={CAN.x} y={CAN.y + CAN.h + 20} s={30} mono c={C.text} o={S.ease('can', 14)}>{`white ${state.w} · black ${state.b}`}</Lab>
      {/* the rule card */}
      <div style={{position: 'absolute', left: 900, top: 240, width: 860, opacity: rule, boxSizing: 'border-box', padding: '18px 26px', borderRadius: 16, background: '#efe8d2', color: '#1d2433', fontFamily: FONT, fontSize: 30, fontWeight: 600, lineHeight: 1.45}}>
        <div><b>same colour:</b> throw both out, put in a black</div>
        <div><b>different:</b> white back in, black out</div>
      </div>
      <Question x={900} y={440} w={760} o={S.ease('q', 12)}>Start with 3 white and 5 black. What colour is the last bean?</Question>
      <Ring x={1720} y={510} />
      {/* the draw in progress: two beans above the can */}
      {cur ? (
        <div style={{position: 'absolute', left: CAN.x + CAN.w + 60, top: 640, opacity: Math.min(1, curP * 4) * (1 - clamp01((curP - 0.85) / 0.15))}}>
          <div style={{display: 'flex', gap: 14}}>
            {cur.pick.map((b, k) => <div key={k} style={{width: 52, height: 36, borderRadius: '50%', background: b === 'w' ? '#f4f1e6' : '#1a1a1a', border: `3px solid ${b === 'w' ? '#c9c2aa' : '#555'}`}} />)}
          </div>
          <div style={{fontFamily: MONO, fontSize: 24, color: C.dim, marginTop: 8}}>draw {done + 1}: whites {cur.w} → {cur.after.w}</div>
        </div>
      ) : null}
      {done === sim.steps.length ? <Lab x={CAN.x + CAN.w + 60} y={650} s={40} c={C.text} weight={800}>{`last bean: ${sim.last}`}</Lab> : null}
      <In at="any" x={900} y={800} from="up"><div style={{fontFamily: MONO, fontWeight: 800, fontSize: 36, color: C.green}}>last bean white ⇔ whites at start odd</div></In>
    </>
  );
};

// ================================================================ S0802 Still unfinished
const RG = {x: 300, cw: 30, gap: 3};
const Reg: React.FC<{y: number; v: number; o?: number; shown?: (k: number) => number; signC?: string; red?: number}> = ({y, v, o = 1, shown = () => 1, signC = C.amber, red = 0}) => (
  <div style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
    {bits32(v).map((b, k) => (
      <div key={k} style={{position: 'absolute', left: RG.x + k * (RG.cw + RG.gap), top: y, width: RG.cw, height: 40, boxSizing: 'border-box', borderRadius: 5, border: `2px solid ${k === 0 ? signC : C.line}`, background: k === 0 && red ? rgba(C.red, 0.5 * red) : rgba(C.blue, b ? 0.35 : 0.06), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 20, color: b ? C.text : C.dim, opacity: shown(k)}}>{b}</div>
    ))}
  </div>
);
export const S0802: React.FC = () => {
  const S = useS();
  const L = 2 ** 30, U = 2 ** 30 + 2, sum = i32(L + U);
  const regs = S.ease('billion', 14);
  // the sum's bits appear right to left, the carry running into the sign bit last
  const c0 = S.at('flip') + 4, step = 2.2;
  const sumShown = (k: number) => clamp01((S.f - c0 - (31 - k) * step) / 3);
  const tSign = c0 + 31 * step + 3;
  const strike = S.f >= tSign && S.f < tSign + 18;
  const after = S.f >= tSign;
  const fix = S.ease('fix', 18);
  const pr = S.ease('line', 14);
  return (
    <>
      <H color={C.red}>Still unfinished</H>
      <Printout x={300} y={214} w={900} s={24} lines={[ANNOTATED[10], ANNOTATED[11]]} first={11} o={pr} hl={i => (i === 1 ? 0.6 : 0)} />
      <Lab x={1260} y={250} s={28} c={C.dim} o={pr}>runtime errors, word overflow: not covered</Lab>
      <Fx x={180} y={360} w={1240} h={330} effects={strike ? [lightning({lightningType: 'strike', origin: [0.108, 0], direction: [0.11, 0.83], conductivityState: 3 + Math.floor((S.f - tSign) / 4), coreColor: '#ffffff', glowColor: '#9fd0ff', glowRadius: 40, glowOpacity: 0.8, seed: 31})] : []}>
        <div style={{position: 'absolute', left: -180, top: -360}}>
          <Lab x={190} y={414} s={30} mono c={C.text} o={regs}>L</Lab>
          <Reg y={410} v={L} o={regs} />
          <Lab x={190} y={474} s={30} mono c={C.text} o={regs}>U</Lab>
          <Reg y={470} v={U} o={regs} />
          <div style={{position: 'absolute', left: RG.x, top: 528, width: 32 * (RG.cw + RG.gap), height: 3, background: C.slate, opacity: regs}} />
          <Lab x={190} y={554} s={30} mono c={C.text} o={S.on('flip') ? 1 : 0}>L+U</Lab>
          <Reg y={550} v={sum} o={S.on('flip') ? 1 : 0} shown={sumShown} red={after ? 1 : 0} />
          <Lab x={RG.x - 6} y={378} s={18} c={C.amber} o={regs}>sign</Lab>
        </div>
      </Fx>
      <Lab x={1440} y={412} s={28} mono c={C.dim} o={regs}>{L.toLocaleString('en-US')}</Lab>
      <Lab x={1440} y={472} s={28} mono c={C.dim} o={regs}>{U.toLocaleString('en-US')}</Lab>
      <Lab x={1440} y={552} s={34} mono c={C.red} o={after ? 1 : 0} weight={800}>{sum.toLocaleString('en-US')}</Lab>
      <Lab x={1440} y={612} s={22} c={C.dim} o={after ? 1 : 0}>past 2³¹ − 1: negative</Lab>
      <div style={{position: 'absolute', left: 300, top: 760, opacity: fix, transform: `translateY(${(1 - fix) * 30}px)`}}>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 38, color: C.text}}>{paintPs('M := L + (U-L) div 2')}</div>
        <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 32, color: C.green, marginTop: 12}}>= {(L + Math.floor((U - L) / 2)).toLocaleString('en-US')} = 2³⁰ + 1, inside L..U</div>
      </div>
      <In at="billion" x={1260} y={300} from="fade"><div style={{fontFamily: FONT, fontWeight: 600, fontSize: 24, color: C.dim}}>Joshua Bloch, 2006 · arrays of ~2³⁰ elements</div></In>
    </>
  );
};

// ================================================================ S0803 The QWERTY programmer
const KEYS = ['Q', 'W', 'E', 'R', 'T', 'Y'];
const SHUF = [3, 5, 0, 4, 1, 2]; // where each key goes while shuffling
export const S0803: React.FC = () => {
  const S = useS();
  const lift = S.ease('shuffle', 12);
  const mix = S.ease('shuffle', 26, 8);
  const back = S.ease('back', 14);
  const clear = S.ease('into', 18);
  const prog = S.ease('into', 16, 8);
  const rope = S.ease('rope', 30);
  const KX = 520, KY = 420, KW = 130;
  const PX = 560, PY = 230, PS = 32, PW = 800;
  const ly = psLineY(PY, PS, 2);
  return (
    <>
      <H color={C.teal}>The QWERTY programmer</H>
      <div style={{opacity: 1 - clear}}>
        {KEYS.map((k, i) => {
          const pos = lerp(i, lerp(SHUF[i], i, back), mix);
          const up = (lift * (1 - back)) * 40 + Math.sin(Math.PI * mix) * (1 - back) * 20 * (i % 2 ? 1 : -1);
          return (
            <div key={k} style={{position: 'absolute', left: KX + pos * (KW + 20), top: KY - up, width: KW, height: KW, borderRadius: 18, background: 'linear-gradient(180deg,#eceef3,#c4c8d2)', border: '3px solid #8d93a3', boxShadow: '0 10px 0 #7a8090, 0 16px 30px rgba(0,0,0,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 62, color: '#2a2f3d'}}>{k}</div>
          );
        })}
        <In at="keys" x={KX} y={KY + 200} from="fade"><div style={{fontFamily: FONT, fontWeight: 600, fontSize: 30, color: C.dim, width: 900}}>Gries's story: a layout fixed in the 1870s, and never replaced</div></In>
        <In at="back" d={10} x={KX} y={KY + 260} from="fade"><div style={{fontFamily: FONT, fontWeight: 700, fontSize: 30, color: C.text, width: 900}}>the QWERTY programmer: the mental tools of the 1940s and 50s</div></In>
      </div>
      <div style={{opacity: prog}}>
        <Pseudo x={PX} y={PY} w={PW} s={PS} lines={PROGRAM} />
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          <rect x={PX + PS * 2.8} y={ly - 2} width={PS * 9.8} height={PS * 1.42 + 4} rx={22} fill="none" stroke={ROPE} strokeWidth={7} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - rope} />
        </svg>
      </div>
      <In at="into" d={30} x={100} y={800} from="fade"><div style={{fontFamily: FONT, fontWeight: 700, fontSize: 32, color: C.dim, width: 1720, textAlign: 'center'}}>one programs <i>into</i> a language, not in it</div></In>
      <In at="rope" d={20} x={100} y={880} from="up"><div style={{fontFamily: FONT, fontWeight: 800, fontSize: 46, color: C.teal, width: 1720, textAlign: 'center'}}>Write down what must stay true, and let it choose each line.</div></In>
    </>
  );
};
void Fx; void ez; void ASSERT;
