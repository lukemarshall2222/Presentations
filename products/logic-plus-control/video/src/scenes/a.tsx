// Chapters 0 and 1: cold open; computing with relations.
import React from 'react';
import {lightLeak} from '@remotion/effects/light-leak';
import {scale} from '@remotion/effects/scale';
import {C, FONT, MONO, In, H, rgba, useS, interpolate, CL} from '../kit';
import {MusicBox, PlListing, Pl1, Fx, Illus, ask, solText, PROGS, paintPl, clamp01, lerp} from '../motifs';
import timingJson from '../timing.json';
import {LEAD} from '../timeline.mjs';

const TIMING = timingJson as Record<string, {words: {w: string; s: number}[]}>;
/** The frame (scene-local) of the nth word matching re in a scene's narration: follows the real audio once it exists. */
const wordF = (id: string, re: RegExp, nth = 0) => {
  let k = 0;
  for (const w of TIMING[id].words) if (re.test(w.w) && k++ === nth) return Math.round((w.s + LEAD) * 30) - 2;
  throw new Error(`${id}: no word ${re}`);
};
type SS = ReturnType<typeof useS>;
const ez = (S: SS, f0: number, dur = 18) => interpolate(S.f, [f0, f0 + dur], [0, 1], {...CL, easing: (t: number) => 1 - Math.pow(1 - t, 3)});
const Lab: React.FC<{x: number; y: number; c?: string; s?: number; w?: number; center?: boolean; o?: number; italic?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, c = C.dim, s = 26, w, center, o = 1, italic, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: center ? 'center' : undefined, fontFamily: FONT, fontSize: s, fontWeight: 700, fontStyle: italic ? 'italic' : undefined, color: c, whiteSpace: w ? undefined : 'nowrap', lineHeight: 1.25, opacity: o, ...style}}>{children}</div>
);
const Mono: React.FC<{x: number; y: number; c?: string; s?: number; o?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, c = C.text, s = 34, o = 1, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, fontFamily: MONO, fontSize: s, fontWeight: 700, color: c, whiteSpace: 'pre', opacity: o, ...style}}>{children}</div>
);
const SERIF = 'Georgia, "Times New Roman", serif';
const HAND = '"Bradley Hand","Segoe Print","Comic Sans MS",cursive';

// ================================================================ S0001 Born of French
const QUOTE = '“The programming language, Prolog, was born of a project aimed not at producing a programming language but at processing natural languages; in this case French. … It can be said that Prolog was the offspring of a successful marriage between natural language processing and automated theorem proving.”';
// "Tout chat est un animal." laid out word by word (Georgia 46 px, approximate advances), so arrows can leave each word
const FR = ['Tout', 'chat', 'est', 'un', 'animal.'];
const FR_X0 = 120, FR_Y = 680;
const frX = (() => { const xs: number[] = []; let x = FR_X0; for (const w of FR) { xs.push(x); x += w.length * 23 + 22; } return xs; })();
const RULE = 'animal(X) :- chat(X).';
const RX = 330, RY = 880, RS = 52, RW = RS * 0.6;
export const S0001: React.FC = () => {
  const S = useS();
  const id = 'S0001';
  // a gentle leak: early in its evolve phase, so it warms the card without washing it out
  const leak = interpolate(S.f, [0, S.dur], [0.06, 0.4], CL);
  const fr = S.ease('french', 18);
  const pr = S.ease('proof', 26);
  const mr = S.ease('marriage', 24);
  const mr2 = ez(S, S.at('marriage') + 26, 22);
  // the deduction sign slides in, then moves into the rule's ':-' slot
  const tx0 = 1900, tx1 = 1500, txR = RX + 10.5 * RW;
  const tX = lerp(lerp(tx0, tx1, pr), txR - 30, mr), tY = lerp(600, RY - 40, mr);
  const tScale = lerp(1, 0.55, mr);
  const notes = [
    {t: 'pattern matching', f: wordF(id, /^pattern$/)},
    {t: 'backtracking search', f: wordF(id, /^backtracking$/)},
    {t: 'incomplete information', f: wordF(id, /^incomplete$/)},
  ];
  // arrows from words to their place in the rule
  const arr = [
    {from: frX[4] + 70, to: RX + 3 * RW, c: C.blue, lab: 'head'},
    {from: frX[1] + 45, to: RX + 15 * RW, c: C.teal, lab: 'condition'},
    {from: frX[0] + 45, to: RX + 7.5 * RW, c: C.gold, lab: 'variable'},
  ];
  return (
    <>
      <H color={C.amber}>Born of French</H>
      <In at="quote" x={100} y={250} from="fade">
        <Fx w={1120} h={360} effects={[lightLeak({seed: 11, hueShift: 18, progress: leak})]}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: 'linear-gradient(180deg,#211b33,#17142a)', border: `2px solid ${rgba(C.amber, 0.5)}`}} />
        </Fx>
        <div style={{position: 'absolute', left: 44, top: 34, width: 1030, fontFamily: SERIF, fontSize: 30, lineHeight: 1.45, color: '#f6ead0', textShadow: '0 1px 6px rgba(0,0,0,0.55)'}}>{QUOTE}</div>
        <div style={{position: 'absolute', left: 44, top: 296, fontFamily: SERIF, fontSize: 25, fontStyle: 'italic', color: '#e6d5b2', whiteSpace: 'nowrap', textShadow: '0 1px 6px rgba(0,0,0,0.55)'}}>— Alain Colmerauer and Philippe Roussel, 1993, “The Birth of Prolog”</div>
      </In>
      {/* margin notes: what Prolog is good at */}
      <In at={wordF(id, /^Since$/)} x={1290} y={268} from="fade">
        <div style={{fontFamily: HAND, fontSize: 34, fontWeight: 700, color: C.gold, transform: 'rotate(-2deg)'}}>since 1972</div>
      </In>
      {notes.map((n, i) => (
        <In key={n.t} at={n.f} x={1300} y={328 + i * 56} from="left">
          <div style={{fontFamily: HAND, fontSize: 31, color: '#d7dbe8', transform: 'rotate(-2deg)'}}>– {n.t}</div>
        </In>
      ))}
      {/* the French sentence */}
      {S.on('french') ? (
        <>
          {FR.map((w, i) => {
            const role = i === 4 ? C.blue : i === 1 ? C.teal : i === 0 ? C.gold : '#f3e6c8';
            return <div key={i} style={{position: 'absolute', left: frX[i], top: FR_Y, fontFamily: SERIF, fontSize: 46, color: mr > 0 && i !== 2 && i !== 3 ? role : '#f3e6c8', opacity: fr, transform: `translateY(${(1 - fr) * 20}px)`}}>{w}</div>;
          })}
          <Lab x={FR_X0} y={FR_Y + 62} s={26} o={fr} italic>“Every cat is an animal.”</Lab>
          <div style={{opacity: fr}}><Illus x={FR_X0 + 470} y={FR_Y + 64} t="illustration" /></div>
          <Lab x={FR_X0} y={FR_Y - 40} s={22} c={C.dim} o={fr * (1 - mr)}>natural language</Lab>
        </>
      ) : null}
      {/* the deduction sign */}
      {S.on('proof') ? (
        <div style={{position: 'absolute', left: tX, top: tY, transform: `scale(${tScale})`, transformOrigin: '0 0', opacity: 1 - mr2}}>
          <div style={{fontFamily: SERIF, fontSize: 120, color: C.violet, lineHeight: 1}}>⊢</div>
          <Lab x={-30} y={128} s={22} o={1 - mr}>theorem proving</Lab>
        </div>
      ) : null}
      {/* the rule */}
      {S.on('marriage') ? (
        <>
          <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
            {arr.map((a, i) => {
              const p = ez(S, S.at('marriage') + i * 8, 20);
              const x1 = a.from, y1 = FR_Y + 104, x2 = a.to, y2 = RY - 8;
              return <g key={i} opacity={p}>
                <path d={`M${x1},${y1} C${x1},${y1 + 60} ${x2},${y2 - 60} ${lerp(x1, x2, p)},${lerp(y1, y2, p)}`} fill="none" stroke={a.c} strokeWidth={4} strokeDasharray="8 8" />
              </g>;
            })}
          </svg>
          <Pl1 x={RX} y={RY} t={RULE} s={RS} o={mr2} />
          <Lab x={RX + RULE.length * RW + 40} y={RY + 14} s={26} c={C.dim} o={mr2}>X is an animal if X is a cat</Lab>
        </>
      ) : null}
    </>
  );
};

// ================================================================ S0002 Algorithm = logic + control
const MB = {x: 250, y: 340, w: 1100};
const MB_H = MB.w * 0.36;
const PIVOT = {x: MB.x + MB.w * 1.04, y: MB.y + MB_H * 0.2 + MB_H * 0.21};
const MB_RULES = ['p :- q1, q2.', 'q1.', 'q2.'];
const MiniCrank: React.FC<{x: number; y: number; ang: number; len: number; c: string; o: number; label: string}> = ({x, y, ang, len, c, o, label}) => (
  <div style={{position: 'absolute', left: x - 60, top: y - 60, width: 120, height: 120, opacity: o}}>
    <svg width={120} height={120} style={{overflow: 'visible'}}>
      <circle cx={60} cy={60} r={30} fill="none" stroke={c} strokeWidth={4} strokeDasharray="6 5" />
      <g transform={`translate(60,60) rotate(${ang})`}>
        <rect x={-7} y={-7} width={14} height={len} rx={7} fill={c} />
        <circle cx={0} cy={len} r={13} fill={rgba(c, 0.6)} stroke={c} strokeWidth={3} />
      </g>
      <circle cx={60} cy={60} r={11} fill={c} />
    </svg>
    <Lab x={-10} y={-36} s={24} c={c}>{label}</Lab>
  </div>
);
export const S0002: React.FC = () => {
  const S = useS();
  const id = 'S0002';
  const fCrank = S.at('crank'), fDia = S.at('dialects'), fLoop = S.at('loop'), fApart = S.at('apart');
  const pins = interpolate(S.f, [S.at('pins'), S.at('pins') + 36], [0, MB_RULES.length], CL);
  const turning = S.f >= fCrank && S.f < fApart;
  const crank = S.f < fCrank ? 0 : (Math.min(S.f, fApart) - fCrank) * 9;
  const period = 150;
  let play: number | null = null;
  let loopCol: number | null = null;
  if (turning && S.f < fLoop) play = ((S.f - fCrank) % period) / period;
  else if (turning) { play = (1 + 0.5) / 3 + 0.02 * Math.sin((S.f - fLoop) / 3); loopCol = 1; }
  const turns = S.f >= fLoop ? Math.floor((Math.min(S.f, fApart) - fLoop) / 10) : 0;
  // the caption under the drum: which goal the comb is sounding
  const col = play === null ? -1 : Math.min(2, Math.floor(play * 3));
  const dia = S.ease('dialects', 16) * (1 - S.lin('loop', 12));
  const ap = S.ease('apart', 20);
  const ap2 = ez(S, wordF(id, /^Prolog,$/, 1), 20);
  const drumL = MB.x + MB.w * 0.08, drumR = drumL + MB.w * 0.74;
  return (
    <>
      <H color={C.gold} sub="Kowalski, 1979">Algorithm = logic + control</H>
      <In at="box" x={0} y={0} from="fade">
        <MusicBox x={MB.x} y={MB.y} w={MB.w} rules={MB_RULES} pins={pins} play={play} crank={crank} loopCol={loopCol} s={30} />
      </In>
      <In at="pins" x={MB.x + MB.w - 170} y={MB.y + MB_H + 70} from="fade"><Illus x={0} y={0} /></In>
      {/* what the comb is playing */}
      {S.on('crank') ? (
        <div style={{position: 'absolute', left: MB.x + 20, top: MB.y + MB_H + 76, fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.dim, opacity: S.lin('crank', 12) * (1 - S.lin('loop', 10))}}>
          to deduce <span style={{fontFamily: MONO, color: col === 0 ? C.teal : C.text}}>p</span>: deduce <span style={{fontFamily: MONO, color: col === 1 ? C.teal : C.text}}>q1</span>, then <span style={{fontFamily: MONO, color: col === 2 ? C.teal : C.text}}>q2</span>
          <span style={{marginLeft: 22, color: C.teal}}>left to right →</span>
        </div>
      ) : null}
      {/* other dialects' cranks */}
      {dia > 0 ? (
        <>
          <MiniCrank x={PIVOT.x + 150 + (1 - dia) * 160} y={PIVOT.y - 90} ang={-crank * 0.5 + 30} len={60} c={C.violet} o={0.75 * dia} label="control_D" />
          <MiniCrank x={PIVOT.x + 150 + (1 - dia) * 200} y={PIVOT.y + 110} ang={crank * 1.7} len={48} c={C.violet} o={0.6 * dia} label="control_D′" />
        </>
      ) : null}
      {/* stuck on one pin */}
      {S.on('loop') && !S.on('apart') ? (
        <div style={{position: 'absolute', left: MB.x + 20, top: MB.y + MB_H + 76, fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.red, opacity: S.lin('loop', 10)}}>
          stuck on one rule · turns: <span style={{fontFamily: MONO}}>{turns}</span>
        </div>
      ) : null}
      {/* the idea and the tool */}
      {ap > 0 ? (
        <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
          <path d={`M${drumL},${MB.y + MB_H + 92} v18 H${drumR} v-18`} fill="none" stroke={C.gold} strokeWidth={4} opacity={ap} />
          <path d={`M${MB.x},${MB.y + MB_H + 180} v18 H${PIVOT.x + 60} v-18`} fill="none" stroke={C.teal} strokeWidth={4} opacity={ap2} />
        </svg>
      ) : null}
      <Lab x={drumL} y={MB.y + MB_H + 120} w={drumR - drumL} center s={32} c={C.gold} o={ap}>logic programming: the idea</Lab>
      <Lab x={MB.x} y={MB.y + MB_H + 208} w={PIVOT.x + 60 - MB.x} center s={32} c={C.teal} o={ap2}>Prolog: the practical tool</Lab>
    </>
  );
};

// ================================================================ S0101 Relations, not functions
// the rows of append's table, computed: every split of each Z
const ROWS: [string, string, string][] = (() => {
  const out: [string, string, string][] = [];
  for (const z of ['[]', '[a]', '[a,b]', '[a,b,c]', '[a,b,c,d]']) {
    for (const s of ask(PROGS.append, `append(X, Y, ${z})`, 10).sols) out.push([s[0][1], s[1][1], z]);
  }
  return out;
})();
const T_IN = ask(PROGS.append, 'append([a],[b],[a,b])').sols.length > 0;
const T_OUT = ask(PROGS.append, 'append([a],[b],[])').sols.length > 0;
const HIT = ROWS.findIndex(r => r[0] === '[a]' && r[1] === '[b]' && r[2] === '[a,b]');
const TB = {x: 560, w: 900, cy: 625, ch: 1100, rowH: 54, headH: 74, vis: 640};
const COLW = 280;
export const S0101: React.FC = () => {
  const S = useS();
  const id = 'S0101';
  const fRows = S.at('rows') + 20, every = 27;
  const nF = interpolate(S.f, [fRows, fRows + every * ROWS.length], [0, ROWS.length], CL);
  const extra = interpolate(S.f, [fRows + every * ROWS.length, S.at('test')], [0, 110], CL);
  const contentH = TB.headH + nF * TB.rowH + TB.rowH;
  const sc = Math.min(1, TB.vis / (contentH + extra));
  const top = (TB.ch - contentH) / 2;
  const dirF = wordF(id, /^direction,$/);
  const arrowO = 1 - interpolate(S.f, [dirF, dirF + 14], [0, 1], CL);
  // where a row (in canvas coordinates) lands on screen after the vertical squeeze about the canvas centre
  const rowScreenY = (i: number) => TB.cy + (top + TB.headH + i * TB.rowH + TB.rowH / 2 - TB.ch / 2) * sc;
  const f1 = wordF(id, /^A,$/, 0), f2 = wordF(id, /^A,$/, 1);
  const c1 = ez(S, f1, 30), c2 = interpolate(S.f, [f2, f2 + 50], [0, 1], CL);
  const hitLit = S.f >= f1 + 30;
  const y1 = lerp(300, rowScreenY(HIT) - 26, c1);
  const y2 = lerp(300, 1010, c2);
  return (
    <>
      <H color={C.blue}>Relations, not functions</H>
      <In at="table" x={0} y={0} from="fade">
        <Fx x={TB.x} y={TB.cy - TB.ch / 2} w={TB.w} h={TB.ch} effects={[scale({scale: Math.max(0.1, sc), horizontal: false, vertical: true})]}>
          <div style={{position: 'absolute', left: 30, top, width: TB.w - 60, height: contentH, borderRadius: 16, background: rgba(C.panel2, 0.95), border: `2px solid ${rgba(C.blue, 0.55)}`, overflow: 'hidden'}}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: TB.headH, borderBottom: `3px solid ${C.blue}`, background: rgba(C.blue, 0.14)}}>
              {['X', 'Y', 'Z'].map((h, i) => (
                <div key={h} style={{position: 'absolute', left: i * COLW, width: COLW, top: 14, textAlign: 'center', fontFamily: MONO, fontSize: 38, fontWeight: 700, color: C.gold}}>{h}</div>
              ))}
              <div style={{position: 'absolute', left: 2 * COLW - 34, top: 12, fontFamily: MONO, fontSize: 40, fontWeight: 700, color: C.amber, opacity: arrowO}}>→</div>
            </div>
            {ROWS.map((r, i) => {
              const o = clamp01(nF - i);
              if (o <= 0) return null;
              const lit = i === HIT && hitLit;
              return (
                <div key={i} style={{position: 'absolute', left: 0, right: 0, top: TB.headH + i * TB.rowH, height: TB.rowH, opacity: o, transform: `translateY(${(1 - o) * 40}px)`, background: lit ? rgba(C.gold, 0.28) : i % 2 ? rgba('#ffffff', 0.03) : undefined}}>
                  {r.map((v, j) => <div key={j} style={{position: 'absolute', left: j * COLW, width: COLW, top: 8, textAlign: 'center', fontFamily: MONO, fontSize: 36, fontWeight: 700, color: C.text}}>{v}</div>)}
                </div>
              );
            })}
            <div style={{position: 'absolute', left: 0, right: 0, top: TB.headH + nF * TB.rowH, height: TB.rowH, textAlign: 'center', fontFamily: MONO, fontSize: 36, color: C.dim, opacity: S.on('rows') ? 1 : 0}}>⋮</div>
          </div>
        </Fx>
      </In>
      <Lab x={TB.x + 30} y={262} s={30} c={C.text} o={S.lin('table', 12)}><span style={{fontFamily: MONO, color: C.blue}}>append</span> <span style={{opacity: arrowO}}>as a function: X, Y → Z</span><span style={{opacity: 1 - arrowO, color: C.dim}}> · no direction</span></Lab>
      {/* the right column */}
      <In at="rows" x={1490} y={420} w={380} from="fade">
        <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.dim, lineHeight: 1.35}}>a fixed number of columns, <span style={{color: C.text}}>possibly infinitely many rows</span></div>
      </In>
      <In at="test" x={1490} y={640} w={380} from="fade">
        <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.dim, lineHeight: 1.35}}>a <span style={{color: C.text}}>predicate</span>: is this tuple in it?</div>
      </In>
      {/* the two tuples tested against the table */}
      {S.f >= f1 ? (
        <div style={{position: 'absolute', left: 120, top: y1, opacity: Math.min(1, c1 * 3)}}>
          <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, padding: '8px 16px', borderRadius: 12, border: `3px solid ${hitLit ? C.green : C.gold}`, background: rgba(hitLit ? C.green : C.gold, 0.15), color: C.text}}>([a],[b],[a,b])</div>
          {hitLit ? <Lab x={10} y={58} s={26} c={C.green}>{T_IN ? 'in append ✓' : 'not in append'}</Lab> : null}
        </div>
      ) : null}
      {S.f >= f2 ? (
        <div style={{position: 'absolute', left: 120, top: y2, opacity: Math.min(1, c2 * 4) * (1 - interpolate(c2, [0.85, 1], [0, 1], CL))}}>
          <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, padding: '8px 16px', borderRadius: 12, border: `3px solid ${C.red}`, background: rgba(C.red, 0.12), color: C.text}}>([a],[b],[])</div>
        </div>
      ) : null}
      <Lab x={120} y={940} s={28} c={C.red} o={interpolate(S.f, [f2 + 36, f2 + 48], [0, 1], CL)}>([a],[b],[]): {T_OUT ? 'in the relation' : 'not in the relation'}</Lab>
    </>
  );
};

// ================================================================ S0102 Facts and rules
const ZTOP = solText(ask(PROGS.append, 'append([a,b],[c,d],Z)').sols[0]).replace('Z = ', '');
const ZMID = solText(ask(PROGS.append, 'append([b],[c,d],Z)').sols[0]).replace('Z = ', '');
const ZBOT = solText(ask(PROGS.append, 'append([],[c,d],Z)').sols[0]).replace('Z = ', '');
const BIND = solText(ask('', 'append([H|X],Y,[H|Z]) = append([a,b],[c,d],[a,b,c,d])').sols[0]);
const SHAFT = {x: 120, w: 200};
const FLOORS = [
  {y: 420, t: `append [a,b] and [c,d] to get ${ZTOP}?`},
  {y: 640, t: `append [b] and [c,d] to get ${ZMID}?`},
  {y: 860, t: `append [ ] and [c,d] to get ${ZBOT}`},
];
const CAR_H = 150;
export const S0102: React.FC = () => {
  const S = useS();
  const id = 'S0102';
  const fSo = wordF(id, /^So$/), fMid = wordF(id, /^if$/, 2), fBot = wordF(id, /^if$/, 3);
  const fUp = S.at('up');
  // car position: floor index as a continuous value
  let fl = 0;
  if (S.f >= fMid) fl = ez(S, fMid, 26);
  if (S.f >= fBot) fl = 1 + ez(S, fBot, 26);
  if (S.f >= fUp) fl = 2 - 2 * interpolate(S.f, [fUp + 6, fUp + 80], [0, 1], {...CL, easing: (t: number) => t * t * (3 - 2 * t)});
  const floorY = (k: number) => lerp(FLOORS[Math.floor(Math.min(k, 1.999))].y, FLOORS[Math.min(2, Math.floor(Math.min(k, 1.999)) + 1)].y, k - Math.floor(Math.min(k, 1.999)));
  const carY = floorY(fl) - CAR_H;
  const carO = S.lin(fSo, 12);
  const goingUp = S.f >= fUp;
  const carried = goingUp ? (fl > 1.5 ? ['a', 'b'] : fl > 0.5 ? ['a'] : []) : (S.f >= fBot + 20 ? ['a', 'b'] : S.f >= fMid + 20 ? ['a'] : []);
  const zNow = goingUp ? (fl > 1.5 ? ZBOT : fl > 0.5 ? ZMID : ZTOP) : null;
  const floorO = (k: number) => k === 0 ? S.lin(fSo, 12) : k === 1 ? S.lin(fMid, 12) : S.lin(fBot, 12);
  const stamp = S.sp('fact', 0, {damping: 11, stiffness: 160});
  // the list notation at the top
  const gap = S.ease('lists', 20, 40);
  return (
    <>
      <H color={C.teal}>Facts and rules</H>
      <In at="lists" x={1100} y={250} from="fade">
        <div style={{fontFamily: MONO, fontSize: 40, fontWeight: 700}}>
          <div>{paintPl('[a,b,c]')}</div>
          <div style={{marginTop: 8, whiteSpace: 'pre'}}>
            <span style={{color: C.slate}}>[</span><span>a</span>
            <span style={{display: 'inline-block', width: 24 * gap + 4, textAlign: 'center', color: C.amber, transform: `translateY(${(1 - gap) * -30}px)`, opacity: gap}}>|</span>
            <span style={{color: C.slate}}>[</span>b,c<span style={{color: C.slate}}>]]</span>
          </div>
        </div>
        <Lab x={360} y={74} s={26}>head <span style={{color: C.amber}}>|</span> tail</Lab>
      </In>
      <In at="lift" x={1100} y={420} from="right">
        <PlListing x={0} y={0} w={760} s={25} title="append" code={PROGS.append} hl={[{at: wordF(id, /^Append's$/), a: 2, b: 2, c: C.teal, until: 'fact'}, {at: 'fact', a: 1, b: 1, c: C.green}]} />
      </In>
      <In at="lift" x={1100} y={590} w={760} from="fade">
        <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.dim, lineHeight: 1.35}}>
          <span style={{color: C.text}}>Horn clause</span>: P if Q₁ and … and Qₖ.<br />A <span style={{color: C.green}}>fact</span> has no conditions.
        </div>
      </In>
      {/* the shaft */}
      {S.f >= fSo ? (
        <>
          <div style={{position: 'absolute', left: SHAFT.x - 12, top: FLOORS[0].y - CAR_H - 30, width: SHAFT.w + 24, height: FLOORS[2].y - FLOORS[0].y + CAR_H + 36, borderLeft: `6px solid ${C.line}`, borderRight: `6px solid ${C.line}`, opacity: carO}} />
          {FLOORS.map((fl2, k) => (
            <React.Fragment key={k}>
              <div style={{position: 'absolute', left: SHAFT.x - 30, top: fl2.y, width: 940, height: 4, background: k === 2 ? C.green : C.line, opacity: floorO(k)}} />
              <div style={{position: 'absolute', left: SHAFT.x + SHAFT.w + 40, top: fl2.y - 62, fontFamily: FONT, fontSize: 29, fontStyle: 'italic', fontWeight: 500, color: C.text, opacity: floorO(k), whiteSpace: 'nowrap'}}>{fl2.t}</div>
            </React.Fragment>
          ))}
          {/* the fact stamp on the ground floor */}
          {S.on('fact') ? <div style={{position: 'absolute', left: SHAFT.x + SHAFT.w + 640, top: FLOORS[2].y - 74, transform: `rotate(-8deg) scale(${lerp(1.8, 1, stamp)})`, opacity: Math.min(1, stamp * 2), fontFamily: FONT, fontSize: 34, fontWeight: 800, letterSpacing: 3, color: C.green, border: `4px solid ${C.green}`, borderRadius: 10, padding: '2px 16px'}}>FACT</div> : null}
          {/* the car */}
          <div style={{position: 'absolute', left: SHAFT.x, top: carY, width: SHAFT.w, height: CAR_H - 6, boxSizing: 'border-box', borderRadius: 10, border: `4px solid ${C.gold}`, background: rgba(C.gold, 0.1), opacity: carO}}>
            <div style={{position: 'absolute', left: 10, top: 10, display: 'flex', gap: 8}}>
              {carried.map(h => <div key={h} style={{width: 46, height: 46, borderRadius: 10, background: rgba(C.blue, 0.3), border: `2px solid ${C.blue}`, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.text, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{h}</div>)}
            </div>
            {zNow ? <div style={{position: 'absolute', left: 10, bottom: 12, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.teal}}>{zNow}</div> : null}
            <Lab x={10} y={60} s={20} c={C.dim} o={carried.length && !zNow ? 1 : 0}>heads carried</Lab>
          </div>
        </>
      ) : null}
      <Lab x={SHAFT.x + SHAFT.w + 40} y={FLOORS[0].y + 14} s={26} c={C.teal} o={interpolate(S.f, [fUp + 70, fUp + 82], [0, 1], CL)} style={{fontFamily: MONO}}>{BIND}</Lab>
      <Lab x={SHAFT.x - 10} y={FLOORS[2].y + 22} s={22} c={C.dim} o={S.lin(fBot, 12) * (1 - S.lin(fUp, 10))}>b, then a, go back on the front</Lab>
    </>
  );
};

// ================================================================ S0103 Ask in any direction
type Face = {t: string; c: string};
const ANS = (q: string, v: string) => (ask(PROGS.append, q).sols[0] || []).find(([n]) => n === v)?.[1] ?? '?';
const Q0 = 'append([a,b], [c,d], [a,b,c,d])', QZ = 'append([a,b], [c,d], Z)', QX = 'append(X, [c,d], [a,b,c,d])', QY = 'append([a,b], Y, [a,b,c,d])', QJ = 'append(X, [d,c], [a,b,c,d])';
const Z_ = ANS(QZ, 'Z'), X_ = ANS(QX, 'X'), Y_ = ANS(QY, 'Y');
const R0 = ask(PROGS.append, Q0).sols.length ? 'yes' : 'no';
const RJ = ask(PROGS.append, QJ).sols.length ? 'yes' : 'no';
const PANELS = [{x: 410, w: 310}, {x: 790, w: 310}, {x: 1170, w: 430}];
const PANEL_Y = 380, PANEL_H = 160, SLATS = 6;
const val = (t: string): Face => ({t, c: C.text});
const ans = (t: string): Face => ({t, c: C.teal});
const vbl = (t: string): Face => ({t, c: C.gold});
/** One trivision panel: SLATS vertical slats; each turn swaps the face, slat by slat. */
const Trivision: React.FC<{x: number; w: number; changes: {f: number; face: Face; jam?: boolean}[]}> = ({x, w, changes}) => {
  const S = useS();
  const sw = w / SLATS;
  let i = 0;
  for (let k = 0; k < changes.length; k++) if (S.f >= changes[k].f) i = k;
  const cur = changes[i], prev = changes[Math.max(0, i - 1)];
  return (
    <div style={{position: 'absolute', left: x, top: PANEL_Y, width: w, height: PANEL_H}}>
      {Array.from({length: SLATS}).map((_, k) => {
        const t0 = cur.f + k * 3;
        let th = i === 0 ? 180 : interpolate(S.f, [t0, t0 + 14], [0, 180], CL);
        if (cur.jam) th = Math.min(th, 58);
        const face = th < 90 ? prev.face : cur.face;
        const sx = Math.max(0.04, Math.abs(Math.cos(th * Math.PI / 180)));
        const shade = 0.25 * (1 - sx);
        return (
          <div key={k} style={{position: 'absolute', left: k * sw, top: 0, width: sw, height: PANEL_H, overflow: 'hidden', transform: `scaleX(${sx})`, background: cur.jam && S.f >= cur.f + 10 ? '#3a1c27' : '#1d2547', borderLeft: `1px solid ${rgba('#000000', 0.22)}`}}>
            <div style={{position: 'absolute', left: -k * sw, top: 0, width: w, height: PANEL_H, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 52, fontWeight: 700, color: face.c}}>{face.t}</div>
            <div style={{position: 'absolute', inset: 0, background: `rgba(0,0,0,${shade})`}} />
          </div>
        );
      })}
    </div>
  );
};
export const S0103: React.FC = () => {
  const S = useS();
  const id = 'S0103';
  const fy = S.at('yes'), fz = S.at('z'), fx = S.at('x'), fyy = S.at('y'), fj = S.at('jam');
  const fzA = wordF(id, /^Z$/, 1), fxA = wordF(id, /^X$/, 2), fyA = wordF(id, /^Y$/, 2);
  const chX = [{f: fy, face: val('[a,b]')}, {f: fx, face: vbl('X')}, {f: fxA, face: ans(X_)}, {f: fyy, face: val('[a,b]')}, {f: fj, face: vbl('X'), jam: true}];
  const chY = [{f: fy, face: val('[c,d]')}, {f: fyy, face: vbl('Y')}, {f: fyA, face: ans(Y_)}, {f: fj, face: val('[d,c]')}];
  const chZ = [{f: fy, face: val('[a,b,c,d]')}, {f: fz, face: vbl('Z')}, {f: fzA, face: ans(Z_)}, {f: fx, face: val('[a,b,c,d]')}];
  // the current query and its computed reply
  const stage = S.f >= fj ? 4 : S.f >= fyy ? 3 : S.f >= fx ? 2 : S.f >= fz ? 1 : 0;
  const Q = [Q0, QZ, QX, QY, QJ][stage];
  const ansF = [fy + 30, fzA, fxA, fyA, fj + 30][stage];
  const reply = [R0, `Z = ${Z_}`, `X = ${X_}`, `Y = ${Y_}`, RJ][stage];
  const replyO = interpolate(S.f, [ansF + 10, ansF + 20], [0, 1], CL);
  const relabel = S.ease('fail', 16);
  const lampYes = (stage < 4) && replyO > 0;
  const lampNo = stage === 4 && replyO > 0;
  return (
    <>
      <H color={C.violet}>Ask in any direction</H>
      {/* the billboard frame */}
      <In at="yes" x={0} y={0} from="fade">
        <div style={{position: 'absolute', left: 170, top: PANEL_Y - 40, width: 1580, height: PANEL_H + 80, borderRadius: 22, background: '#0d1328', border: `4px solid ${C.line}`, boxShadow: '0 20px 50px rgba(0,0,0,0.5)'}} />
        <div style={{position: 'absolute', left: 200, top: PANEL_Y + 44, fontFamily: MONO, fontSize: 52, fontWeight: 700, color: C.blue}}>append(</div>
        <div style={{position: 'absolute', left: 735, top: PANEL_Y + 44, fontFamily: MONO, fontSize: 52, fontWeight: 700, color: C.slate}}>,</div>
        <div style={{position: 'absolute', left: 1115, top: PANEL_Y + 44, fontFamily: MONO, fontSize: 52, fontWeight: 700, color: C.slate}}>,</div>
        <div style={{position: 'absolute', left: 1615, top: PANEL_Y + 44, fontFamily: MONO, fontSize: 52, fontWeight: 700, color: C.blue}}>)</div>
        <Trivision x={PANELS[0].x} w={PANELS[0].w} changes={chX} />
        <Trivision x={PANELS[1].x} w={PANELS[1].w} changes={chY} />
        <Trivision x={PANELS[2].x} w={PANELS[2].w} changes={chZ} />
        {['X', 'Y', 'Z'].map((n, i) => <Lab key={n} x={PANELS[i].x} y={PANEL_Y + PANEL_H + 50} w={PANELS[i].w} center s={24}>{n}</Lab>)}
      </In>
      {/* the query line */}
      <In at="yes" x={170} y={700} from="fade">
        <div style={{fontFamily: MONO, fontSize: 36, fontWeight: 600}}>{paintPl(`?- ${Q}.`)}</div>
        <div style={{fontFamily: MONO, fontSize: 36, fontWeight: 700, fontStyle: 'italic', color: stage === 4 ? C.red : C.teal, marginTop: 10, marginLeft: 64, opacity: replyO}}>{reply}</div>
      </In>
      {/* the reply lamp */}
      <In at="yes" x={1290} y={690} from="fade">
        <div style={{display: 'flex', gap: 22}}>
          {[{t: 'yes', on: lampYes, c: C.green}, {t: relabel > 0.5 ? 'fail' : 'no', on: lampNo, c: C.red}].map(l => (
            <div key={l.t + l.c} style={{width: 200, height: 92, borderRadius: 18, border: `3px solid ${rgba(l.c, l.on ? 1 : 0.4)}`, background: rgba(l.c, l.on ? 0.3 : 0.06), boxShadow: l.on ? `0 0 30px ${rgba(l.c, 0.6)}` : undefined, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 40, fontWeight: 800, color: l.on ? C.text : rgba(C.text, 0.45)}}>{l.t}</div>
          ))}
        </div>
        <Lab x={0} y={108} s={26} c={C.dim} o={relabel}>fail: no <span style={{color: C.text}}>yes</span> could be deduced</Lab>
        <Lab x={0} y={146} s={24} c={C.dim} o={lampNo ? replyO : 0}>Prolog prints <span style={{fontFamily: MONO, color: C.red}}>no</span></Lab>
      </In>
    </>
  );
};

// ================================================================ S0104 New relations from old
const Z4 = ['a', 'b', 'c', 'd'];
const SPLITS = ask(PROGS.append, 'append(X, Y, [a,b,c,d])', 10).sols.map(s => [s[0][1], s[1][1]]);
const SUBLIST_OK = ask(PROGS.sublist, 'sublist([b,c], [a,b,c,d])', 1).sols.length > 0;
const SQ = 118, SG = 8;
const CHOC = '#5d3a22', CHOC2 = '#7a4c2d';
/** A chocolate bar of the letters, with snaps: pieces[k] is the square index where piece k starts; off[k] its x offset. */
const Bar: React.FC<{x: number; y: number; cut: number[]; off: number[]; rot?: number[]; o?: number[]; glow?: number[]; tint?: (i: number) => string | undefined}> = ({x, y, cut, off, rot = [], o = [], glow = [], tint}) => {
  const starts = [0, ...cut];
  return (
    <>
      {starts.map((s, k) => {
        const e = k + 1 < starts.length ? starts[k + 1] : Z4.length;
        return (
          <div key={k} style={{position: 'absolute', left: x + s * (SQ + SG) + (off[k] || 0), top: y, display: 'flex', gap: SG, opacity: o[k] ?? 1, transform: `rotate(${rot[k] || 0}deg)`, filter: glow[k] ? `drop-shadow(0 0 ${16 * glow[k]}px ${rgba(C.gold, 0.9)})` : undefined}}>
            {Z4.slice(s, e).map((l, j) => (
              <div key={j} style={{width: SQ, height: SQ, borderRadius: 8, background: `linear-gradient(145deg, ${CHOC2}, ${CHOC})`, border: `3px solid ${tint?.(s + j) || '#3c2414'}`, boxShadow: 'inset 0 0 0 6px rgba(255,255,255,0.06), 0 8px 18px rgba(0,0,0,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 50, fontWeight: 700, color: '#f2dcc0'}}>{l}</div>
            ))}
          </div>
        );
      })}
    </>
  );
};
export const S0104: React.FC = () => {
  const S = useS();
  const id = 'S0104';
  const BX = 130;
  const rows = [300, 540, 780];
  const p1 = S.ease('prefix', 16, 10), p2 = S.ease('suffix', 16, 10);
  const p3 = S.ease('sublist', 16, 10);
  const fSo = wordF(id, /^So$/);
  const p4 = ez(S, fSo, 18);
  const okO = interpolate(S.f, [fSo + 30, fSo + 40], [0, 1], CL);
  const [px, py] = SPLITS[2]; // X = [a,b], Y = [c,d]
  const [sx, sy] = SPLITS[1]; // X = [a], Y = [b,c,d]
  const RX0 = 830;
  return (
    <>
      <H color={C.amber}>New relations from old</H>
      <In at="bar" x={0} y={0} from="fade">
        <Bar x={BX} y={rows[0]} cut={[2]} off={[-30 * p1, 30 * p1]} rot={[-2 * p1, 2 * p1]} tint={i => (p1 > 0.5 && i < 2 ? C.gold : undefined)} />
        <Lab x={BX} y={rows[0] + SQ + 12} s={26} o={p1} c={C.gold} style={{fontFamily: MONO}}>prefix X = {px}</Lab>
        <Lab x={BX + 2 * (SQ + SG) + 40} y={rows[0] + SQ + 12} s={26} o={p1} style={{fontFamily: MONO}}>Y = {py}</Lab>
      </In>
      <Pl1 x={RX0} y={rows[0] + 36} t="prefix(X,Z) :- append(X,Y,Z)." s={34} o={p1} />
      {S.on('suffix') ? (
        <>
          <div style={{opacity: S.lin('suffix', 10)}}>
            <Bar x={BX} y={rows[1]} cut={[1]} off={[-30 * p2, 30 * p2]} rot={[-2 * p2, 2 * p2]} tint={i => (p2 > 0.5 && i >= 1 ? C.teal : undefined)} />
          </div>
          <Lab x={BX - 20} y={rows[1] + SQ + 12} s={26} o={p2} style={{fontFamily: MONO}}>X = {sx}</Lab>
          <Lab x={BX + (SQ + SG) + 40} y={rows[1] + SQ + 12} s={26} o={p2} c={C.teal} style={{fontFamily: MONO}}>suffix Y = {sy}</Lab>
          <Pl1 x={RX0} y={rows[1] + 36} t="suffix(Y,Z) :- append(X,Y,Z)." s={34} o={p2} />
        </>
      ) : null}
      {S.on('sublist') ? (
        <>
          <div style={{opacity: S.lin('sublist', 10)}}>
            <Bar x={BX} y={rows[2]} cut={[1, 3]} off={[-34 * p4, 0, 40 * p3]} rot={[-4 * p4, 0, 6 * p3]} o={[1 - 0.65 * p4, 1, 1 - 0.7 * p3]} glow={[0, okO, 0]} tint={i => (p4 > 0.5 && i >= 1 && i < 3 ? C.gold : undefined)} />
          </div>
          <Lab x={BX} y={rows[2] + SQ + 12} s={24} o={p3 * (1 - p4)} c={C.dim}>prefix [a,b,c], then …</Lab>
          <Lab x={BX + (SQ + SG) + 10} y={rows[2] + SQ + 12} s={26} o={p4} c={C.gold} style={{fontFamily: MONO}}>sublist [b,c]</Lab>
          <Pl1 x={RX0} y={rows[2] + 8} t="sublist(S,Z) :- prefix(X,Z), suffix(S,X)." s={30} o={p3} />
          <div style={{position: 'absolute', left: RX0, top: rows[2] + 64, opacity: okO}}>
            <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 600}}>{paintPl('?- sublist([b,c], [a,b,c,d]).')}</div>
            <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, fontStyle: 'italic', color: C.teal, marginLeft: 60, marginTop: 4}}>{SUBLIST_OK ? 'yes' : 'no'}</div>
          </div>
        </>
      ) : null}
    </>
  );
};
