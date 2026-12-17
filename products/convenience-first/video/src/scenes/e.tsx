// Chapters 7 and 8: bridging the gap; close.
import React from 'react';
import {Easing} from 'remotion';
import {thermalVision} from '@remotion/effects/thermal-vision';
import {C, FONT, MONO, In, T, H, Svg, rgba, useS, interpolate, CL, Ring} from '../kit';
import {Box, Foot} from '../lib';
import {Balance, Fx, Illus, P, lerp} from '../motifs';
import {PunchTape} from './a';

// ---------------------------------------------------------------- S0701 Down or up
const FLOORS = [{t: 'application level', y: 300}, {t: 'language level', y: 540}, {t: 'machine level', y: 800}];
export const S0701: React.FC = () => {
  const S = useS();
  const down = S.ease('down', 50);
  const up = S.ease('up', 50);
  const progCol = (p: number) => `rgb(${Math.round(lerp(91, 255, p))},${Math.round(lerp(157, 157, p))},${Math.round(lerp(255, 77, p))})`;
  return (
    <>
      <H color={C.blue}>Two ways to bridge the gap</H>
      <In at="gap" x={0} y={0} w={1920} h={1080} from="fade">
        {FLOORS.map(f => (
          <React.Fragment key={f.t}>
            <div style={{position: 'absolute', left: 120, top: f.y, width: 1680, height: 3, background: rgba(C.slate, 0.35)}} />
            <T s={26} w={700} c={C.dim} style={{position: 'absolute', left: 120, top: f.y - 40, fontStyle: 'italic'}}>{f.t}</T>
          </React.Fragment>
        ))}
        {/* shafts */}
        {[700, 1300].map(x => <div key={x} style={{position: 'absolute', left: x - 170, top: 260, width: 340, height: 560, border: `2px dashed ${rgba(C.slate, 0.3)}`, borderBottom: 'none'}} />)}
        <T s={30} w={800} c={C.amber} style={{position: 'absolute', left: 560, top: 230 - 0}}>{'(a) compile'}</T>
        <T s={30} w={800} c={C.teal} style={{position: 'absolute', left: 1160, top: 230}}>{'(b) interpret'}</T>
        {/* left: the program rides down and becomes target code */}
        <div style={{position: 'absolute', left: 560, top: lerp(450, 712, down), width: 280, height: 84, borderRadius: 14, background: rgba(down > 0.5 ? C.amber : C.blue, 0.22), border: `3px solid ${progCol(down)}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <T s={28} w={800}>{down > 0.5 ? 'target code' : 'source program'}</T>
        </div>
        <div style={{position: 'absolute', left: 560, top: 804, width: 280, height: 70, borderRadius: 10, background: rgba(C.slate, 0.2), border: `3px solid ${C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><T s={26} w={800}>machine</T></div>
        {/* right: the machine rises, carrying the interpreter */}
        <div style={{position: 'absolute', left: 1160, top: lerp(804, 548, up), width: 280}}>
          <div style={{position: 'absolute', left: 0, top: -170, width: 280, height: 84, borderRadius: 14, background: rgba(C.blue, 0.22), border: `3px solid ${C.blue}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 1}}><T s={28} w={800}>program</T></div>
          <div style={{position: 'absolute', left: 0, top: -82, width: 280, height: 78, borderRadius: 10, background: rgba(C.teal, 0.2), border: `3px solid ${C.teal}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: up > 0 ? 1 : 0.35}}><T s={26} w={800}>interpreter</T></div>
          <div style={{width: 280, height: 70, borderRadius: 10, background: rgba(C.slate, 0.2), border: `3px solid ${C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><T s={26} w={800}>machine</T></div>
        </div>
      </In>
      <In at="down" d={30} x={130} y={620} w={380}><T s={30} w={800} c={C.amber}>compiler: the language is brought down</T></In>
      <In at="up" d={30} x={1500} y={620} w={360}><T s={30} w={800} c={C.teal}>interpreter: the machine is brought up</T></In>
      <Foot at="shape" y={950} s={34} c={C.green}>Which bridge a language expects shapes how it is designed.</Foot>
    </>
  );
};

// ---------------------------------------------------------------- S0702 Compilation
const R8 = ['R1 := B', 'R1 := R1 * R1', 'R2 := 4.0', 'R3 := A', 'R2 := R2 * R3', 'R3 := C', 'R2 := R2 * R3', 'R1 := R1 - R2'];
// example values B = 3, A = 1, C = 2: register contents after each instruction
const REGS: [string, string, string][] = [['3', '', ''], ['9', '', ''], ['9', '4.0', ''], ['9', '4.0', '1'], ['9', '4.0', '1'], ['9', '4.0', '2'], ['9', '8.0', '2'], ['1.0', '8.0', '2']];
export const S0702: React.FC = () => {
  const S = useS();
  const press = S.ease('press', 30);
  const k = S.on('run') ? Math.min(7, Math.floor((S.f - S.at('run', 20)) / 14)) : -1;
  const grey = S.lin('grey', 14);
  return (
    <>
      <In at="line" x={0} y={0} w={1920} h={1080} from="fade">
        <div style={{position: 'absolute', left: 100, top: 560, width: 1720, borderTop: `3px dashed ${rgba(C.slate, 0.6)}`}} />
        <T s={26} w={800} c={C.dim} style={{position: 'absolute', left: 100, top: 140, letterSpacing: 2.5, textTransform: 'uppercase'}}>translation time</T>
        <T s={26} w={800} c={C.dim} style={{position: 'absolute', left: 100, top: 580, letterSpacing: 2.5, textTransform: 'uppercase'}}>run time</T>
        <div style={{position: 'absolute', left: 800, top: 300, width: 320, height: 150, borderRadius: 18, border: `4px solid ${C.amber}`, background: rgba(C.amber, 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center'}}><T s={40} w={800} c={C.amber}>compiler</T></div>
      </In>
      <In at="press" x={140} y={320} w={460}>
        <div style={{opacity: 1 - 0.65 * grey, filter: grey > 0 ? `grayscale(${grey})` : undefined, background: rgba(C.blue, 0.16), border: `3px solid ${C.blue}`, borderRadius: 16, padding: '22px 26px'}}>
          <T s={22} w={800} c={C.blue} style={{letterSpacing: 2, textTransform: 'uppercase'}}>Fortran source</T>
          <T s={44} w={700} mono>B**2 - 4.0*A*C</T>
        </div>
      </In>
      {press > 0 && press < 1 ? (
        <div style={{position: 'absolute', left: lerp(160, 830, press), top: 350, transform: `scaleX(${lerp(1, 0.2, press)})`, transformOrigin: 'right center', opacity: 1 - press * 0.6, fontFamily: MONO, fontSize: 44, fontWeight: 700, color: C.blue}}>B**2 - 4.0*A*C</div>
      ) : null}
      {R8.map((r, i) => {
        if (!S.on('out', i * 8)) return null;
        const p = S.ease('out', 16, i * 8);
        const running = k === i;
        return (
          <div key={i} style={{position: 'absolute', left: 840, top: lerp(450, 600 + i * 50, p), opacity: p, width: 300, fontFamily: MONO, fontSize: 30, color: C.text, background: running ? rgba(C.gold, 0.25) : 'transparent', borderLeft: `5px solid ${running ? C.gold : rgba(C.amber, 0.5)}`, padding: '2px 14px'}}>{r}</div>
        );
      })}
      <In at="out" d={70} x={1200} y={330} w={620}><T s={28} w={600} c={C.dim}>eight instructions of the form <span style={{fontFamily: MONO, color: C.text}}>a := b + c</span></T></In>
      <In at="run" x={1260} y={620} w={560}>
        <div style={{display: 'flex', gap: 14}}>
          {['R1', 'R2', 'R3'].map((r, j) => (
            <div key={r} style={{textAlign: 'center'}}>
              <div style={{fontFamily: MONO, fontSize: 24, color: C.dim}}>{r}</div>
              <div style={{width: 150, height: 80, borderRadius: 10, border: `3px solid ${j === 0 && k === 7 ? C.green : rgba(C.amber, 0.6)}`, background: rgba(C.amber, 0.08), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 38, fontWeight: 700, color: C.text}}>{k >= 0 ? REGS[k][j] : ''}</div>
            </div>
          ))}
        </div>
        <T s={24} w={600} c={C.dim} style={{marginTop: 14}}>for example: B = 3, A = 1, C = 2 → 9 − 8 = 1</T>
      </In>
      <In at="grey" x={140} y={470} w={560}><T s={28} w={800} c={C.amber}>what runs is the target code, not the Fortran text</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S0703 Interpretation
type TN = {id: string; t: string; x: number; y: number; v: number; kids?: string[]};
export const TREE: TN[] = [
  {id: 'p', t: '+', x: 1300, y: 330, v: 23, kids: ['a', 'm']}, {id: 'a', t: '3', x: 1080, y: 540, v: 3},
  {id: 'm', t: '*', x: 1520, y: 540, v: 20, kids: ['b', 'c']}, {id: 'b', t: '4', x: 1400, y: 750, v: 4}, {id: 'c', t: '5', x: 1640, y: 750, v: 5},
];
export const VISIT = ['p', 'a', 'm', 'b', 'c'];
const nodeOf = (id: string) => TREE.find(n => n.id === id)!;
export const Tree: React.FC<{lit?: string; vals?: Record<string, number>; sc?: number}> = ({lit, vals = {}}) => (
  <>
    <svg style={{position: 'absolute', left: 0, top: 0}} width={1920} height={1080}>
      {TREE.flatMap(n => (n.kids || []).map(k => { const c = nodeOf(k); return <line key={n.id + k} x1={n.x} y1={n.y} x2={c.x} y2={c.y} stroke={rgba(C.slate, 0.6)} strokeWidth={4} />; }))}
    </svg>
    {TREE.map(n => (
      <div key={n.id} style={{position: 'absolute', left: n.x - 55, top: n.y - 55, width: 110, height: 110, borderRadius: 55, background: lit === n.id ? rgba(C.gold, 0.35) : C.panel2, border: `4px solid ${lit === n.id ? C.gold : n.kids ? C.teal : C.blue}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 52, fontWeight: 700, color: C.text}}>{n.t}
        {vals[n.id] !== undefined ? <div style={{position: 'absolute', right: -90, top: -20, fontFamily: MONO, fontSize: 36, fontWeight: 700, color: C.bg, background: C.green, borderRadius: 10, padding: '2px 12px'}}>{vals[n.id]}</div> : null}
      </div>
    ))}
  </>
);
export const S0703: React.FC = () => {
  const S = useS();
  const dT = S.on('down') ? S.f - S.at('down') : -1;
  const lit = S.on('up') ? undefined : dT >= 0 ? VISIT[Math.min(4, Math.floor(dT / 18))] : S.on('tree') ? 'p' : undefined;
  const uT = S.on('up') ? S.f - S.at('up') : -1;
  const vals: Record<string, number> = {};
  if (uT >= 0) { vals.a = 3; vals.b = 4; vals.c = 5; }
  if (uT >= 30) vals.m = 20;
  if (uT >= 70) vals.p = 23;
  return (
    <>
      <H color={C.teal} sub="the program and its input, together">Interpretation</H>
      <In at="both" x={110} y={300} w={760}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
          <div style={{display: 'flex', flexDirection: 'column', gap: 10}}>
            {['program', 'input'].map(t => <div key={t} style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.text, border: `2px solid ${C.blue}`, borderRadius: 10, padding: '6px 14px', textAlign: 'center'}}>{t}</div>)}
          </div>
          <span style={{fontSize: 40, color: C.slate}}>→</span>
          <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.teal, border: `3px solid ${C.teal}`, borderRadius: 12, padding: '18px 18px'}}>interpreter</div>
          <span style={{fontSize: 40, color: C.slate}}>→</span>
          <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.green, border: `2px solid ${C.green}`, borderRadius: 10, padding: '6px 14px'}}>output</div>
        </div>
      </In>
      <In at="eval" x={110} y={480} w={800}>
        <div style={{background: '#0d1328', border: `2px solid ${rgba(C.teal, 0.5)}`, borderRadius: 16, padding: '18px 24px', fontFamily: MONO, fontSize: 26, color: C.text, lineHeight: 1.6}}>
          <div><b style={{color: C.violet}}>function</b> eval(E) =</div>
          <div>&nbsp;&nbsp;<b style={{color: C.violet}}>if</b> E is a constant i <b style={{color: C.violet}}>then</b> i</div>
          <div>&nbsp;&nbsp;<b style={{color: C.violet}}>else if</b> E is E₁ + E₂ <b style={{color: C.violet}}>then</b> eval(E₁) + eval(E₂)</div>
          <div>&nbsp;&nbsp;<b style={{color: C.violet}}>else if</b> E is E₁ * E₂ <b style={{color: C.violet}}>then</b> eval(E₁) * eval(E₂)</div>
        </div>
      </In>
      <In at="tree" x={0} y={0} w={1920} h={1080} from="fade"><Tree lit={lit} vals={vals} /></In>
      <In at="tree" x={1080} y={200} w={600}><T s={36} w={700} mono center>3 + 4*5</T></In>
      <Foot at="gen" y={930} s={32} c={C.green}>Evaluating a program by examining its structure generalizes well.</Foot>
    </>
  );
};

// ---------------------------------------------------------------- S0704 Count the calls (pause beat 3)
export const S0704: React.FC = () => {
  const S = useS();
  const a = S.on('a') ? S.f - S.at('a') : -1;
  const n1 = a < 0 ? 0 : Math.min(5, Math.floor(a / 14) + 1);
  const g = S.on('again') ? S.f - S.at('again') : -1;
  const n2 = g < 0 ? 0 : Math.min(5, Math.floor(g / 7) + 1);
  const lit = g >= 0 && n2 < 5 ? VISIT[n2 - 1 < 0 ? 0 : n2 - 1] : a >= 0 && n1 <= 5 && a < 5 * 14 ? VISIT[n1 - 1] : undefined;
  const Tally: React.FC<{n: number; x: number}> = ({n, x}) => (
    <svg style={{position: 'absolute', left: x, top: 300}} width={200} height={140}>
      {Array.from({length: Math.min(4, n)}, (_, i) => <line key={i} x1={30 + i * 34} y1={20} x2={30 + i * 34} y2={120} stroke={C.gold} strokeWidth={8} strokeLinecap="round" />)}
      {n >= 5 ? <line x1={10} y1={110} x2={150} y2={30} stroke={C.gold} strokeWidth={8} strokeLinecap="round" /> : null}
    </svg>
  );
  return (
    <>
      <H color={C.teal} sub="how many times is eval called, to work out 3 + 4*5?">Count the calls</H>
      <In at="q" x={-300} y={60} w={1920} h={1080} from="fade"><Tree lit={lit} /></In>
      <Ring x={1700} y={420} />
      <Tally n={n1} x={200} />
      <Tally n={n2} x={420} />
      <In at="a" d={70} x={200} y={470} w={600}><T s={34} w={800} c={C.gold}>five calls</T><T s={26} w={500} c={C.dim}>the sum, then 3 and 4*5, then 4 and 5</T></In>
      <In at="again" d={40} x={200} y={590} w={600}><T s={30} w={700} c={C.amber}>reach it again: five more</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S0705 Static and dynamic
export const S0705: React.FC = () => {
  const S = useS();
  const t = S.on('heat') ? (S.f - S.at('heat')) / S.fps : 0;
  // each re-read (every 1.2 s) warms the interpreted panel a little more, up to a cap
  const reads = S.on('heat') ? Math.floor(t / 1.2) + 1 : 0;
  const amt = S.on('heat') ? Math.min(0.85, 0.12 * reads + 0.1 * ((t % 1.2) / 1.2)) * (1 - S.lin('eff', 20)) : 0;
  const scan = (t % 1.2) / 1.2;
  return (
    <>
      <In at="st" x={100} y={140} w={1720}>
        <div style={{display: 'flex', gap: 40}}>
          <div style={{flex: 1, border: `2px solid ${rgba(C.amber, 0.6)}`, borderRadius: 16, padding: '12px 20px'}}><T s={30} w={800} c={C.amber}>static</T><T s={26} w={500}>evident from the program text</T></div>
          <div style={{flex: 1, border: `2px solid ${rgba(C.teal, 0.6)}`, borderRadius: 16, padding: '12px 20px'}}><T s={30} w={800} c={C.teal}>dynamic</T><T s={26} w={500}>evident only when the program runs</T></div>
        </div>
      </In>
      <In at="heat" x={0} y={0} w={1920} h={1080} from="fade" out="eff">
        <Fx x={140} y={340} w={780} h={330} effects={amt > 0.01 ? [thermalVision({amount: amt})] : []}>
          <div style={{position: 'absolute', inset: 0, background: '#141b33', borderRadius: 18, border: `3px solid ${C.teal}`}}>
            <T s={24} w={800} c={C.teal} style={{margin: '14px 22px', letterSpacing: 2, textTransform: 'uppercase'}}>interpreted · re-read {reads}×</T>
            <div style={{position: 'absolute', left: 60, top: 120, fontFamily: MONO, fontSize: 64, fontWeight: 700, color: C.text}}>3 + 4*5</div>
            <div style={{position: 'absolute', left: 60 + scan * 330, top: 112, width: 6, height: 90, background: C.gold}} />
          </div>
        </Fx>
        <div style={{position: 'absolute', left: 1000, top: 340, width: 780, height: 330, background: '#141b33', borderRadius: 18, border: `3px solid ${C.amber}`}}>
          <T s={24} w={800} c={C.amber} style={{margin: '14px 22px', letterSpacing: 2, textTransform: 'uppercase'}}>compiled · translated once</T>
          <div style={{position: 'absolute', left: 60, top: 90, fontFamily: MONO, fontSize: 26, color: C.text, lineHeight: 1.4}}>{['R1 := 4', 'R1 := R1 * 5', 'R1 := R1 + 3'].map((l, i) => <div key={i}>{l}</div>)}</div>
        </div>
        <Illus x={140} y={690} t="heat = repeated examination (illustration)" />
      </In>
      <In at="eff" x={140} y={350} w={780} h={420} from="left">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 18, border: `2px solid ${rgba(C.amber, 0.6)}`, borderTop: `8px solid ${C.amber}`, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, padding: '20px 26px'}}>
          <T s={38} w={800} c={C.amber}>Compilation: more efficient</T>
          <T s={28} w={600} style={{marginTop: 8}}>can be an order of magnitude faster</T>
          <T s={26} w={500} c={C.dim} style={{marginTop: 14}}>costs: time to compile; target code usually larger and slower than careful hand-written machine code</T>
        </div>
      </In>
      <In at="flex" x={1000} y={350} w={780} h={420} from="right">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 18, border: `2px solid ${rgba(C.teal, 0.6)}`, borderTop: `8px solid ${C.teal}`, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, padding: '20px 26px'}}>
          <T s={38} w={800} c={C.teal}>Interpretation: more flexible</T>
          <T s={28} w={600} style={{marginTop: 8}}>a program can be changed on the fly</T>
          <div style={{marginTop: 14, fontFamily: MONO, fontSize: 28, color: C.text}}>x := y <span style={{textDecoration: `underline wavy ${C.red}`, textUnderlineOffset: 8}}>/ z</span></div>
          <T s={26} w={500} c={C.dim} style={{marginTop: 10}}>an error can be pinpointed in the source text</T>
        </div>
      </In>
      <Foot at="mix" y={900} s={32} c={C.green}>In practice, an implementation can mix the two.</Foot>
    </>
  );
};

// ---------------------------------------------------------------- S0801 Recap
export const S0801: React.FC = () => {
  const S = useS();
  const loop = (S.f % 90) / 90;
  const cards = [
    {k: 'c1', h: 'Notation', t: 'readability belongs to programs', c: C.blue},
    {k: 'c2', h: 'Scale', t: 'one missing symbol; structure as the defence', c: C.red},
    {k: 'c3', h: 'Two bridges', t: 'compiled down for speed, interpreted up for flexibility', c: C.teal},
  ];
  return (
    <>
      {cards.map((c, i) => (
        <In key={c.k} at={c.k} x={110 + i * 580} y={150} w={540} h={470}>
          <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 22, border: `2px solid ${rgba(c.c, 0.6)}`, borderTop: `8px solid ${c.c}`, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, padding: '18px 24px', position: 'relative', overflow: 'hidden'}}>
            <T s={40} w={800} c={c.c}>{c.h}</T>
            <T s={26} w={550} style={{marginTop: 6}}>{c.t}</T>
            <div style={{position: 'absolute', left: 24, right: 24, bottom: 20, height: 230, borderRadius: 14, background: '#0d1328', overflow: 'hidden'}}>
              {i === 0 ? (
                <>
                  <div style={{position: 'absolute', left: 10, top: 14, transform: 'scale(0.5)', transformOrigin: '0 0', opacity: 1 - loop}}><PunchTape x={0} y={0} n={60} cw={40} s={30} /></div>
                  <div style={{position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.blue, opacity: loop}}>B**2 - 4.0*A*C</div>
                </>
              ) : i === 1 ? (
                <svg width={444} height={230}>
                  <polyline points={Array.from({length: 60}, (_, j) => { const u = j / 59; const a = u < 0.4 ? 0 : Math.pow((u - 0.4) / 0.6, 1.6) * 40; return `${20 + u * 400},${190 - u * 150 + (u < 0.4 ? 0 : Math.pow((u - 0.4) / 0.6, 2) * 60) + Math.sin(u * 40) * a}`; }).slice(0, Math.max(2, Math.floor(loop * 60))).join(' ')} fill="none" stroke={C.gold} strokeWidth={4} />
                  <text x={30} y={60} fill={C.text} fontFamily="Georgia, serif" fontStyle="italic" fontSize={60}>R</text>
                  <rect x={28} y={10} width={40} height={8} fill="none" stroke={C.red} strokeDasharray="5 4" strokeWidth={2} />
                </svg>
              ) : (
                <>
                  <div style={{position: 'absolute', left: 40, top: lerp(30, 150, loop), width: 150, height: 50, borderRadius: 10, border: `3px solid ${loop > 0.5 ? C.amber : C.blue}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 20, fontWeight: 700, color: C.text}}>program</div>
                  <div style={{position: 'absolute', left: 250, top: lerp(170, 70, loop), width: 150, height: 50, borderRadius: 10, border: `3px solid ${C.teal}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 20, fontWeight: 700, color: C.text}}>interpreter</div>
                </>
              )}
            </div>
          </div>
        </In>
      ))}
      <In at="hoare" x={110} y={680} w={1700}><T s={30} w={700} c={C.dim}>Five criteria for a good language <span style={{fontWeight: 500}}>· C. A. R. Hoare, 1973</span></T></In>
      <div style={{position: 'absolute', left: 110, top: 750, display: 'flex', gap: 18}}>
        {['simplicity', 'security', 'fast translation', 'efficient target code', 'readability'].map((t, i) => (
          <In key={t} at={`k${i + 1}`} x={0} y={0} style={{position: 'relative'}} from="pop">
            <span style={{fontFamily: FONT, fontSize: 32, fontWeight: 800, color: C.green, border: `3px solid ${C.green}`, borderRadius: 999, padding: '8px 22px', whiteSpace: 'nowrap'}}>✓ {t}</span>
          </In>
        ))}
      </div>
    </>
  );
};

// ---------------------------------------------------------------- S0802 Title card
export const S0802: React.FC = () => {
  const S = useS();
  const tilt = 4 + 5 * S.sp('title', 14, {damping: 7, stiffness: 70});
  const land = S.sp('title', 6, {damping: 12});
  const x = 960, y = 330, w = 760;
  const a = (tilt * Math.PI) / 180;
  const lx = x - Math.cos(a) * w / 2, ly = y + Math.sin(a) * w / 2 + 150;
  return (
    <>
      <Svg>
        <Balance x={x} y={y} w={w} tilt={S.on('bal') ? tilt * S.ease('bal', 20) : 0} p={S.ease('bal', 20)} lw={0.8} rw={0.8} left="people" right="machine" />
      </Svg>
      <In at="title" x={0} y={760} w={1920}>
        <T s={120} w={800} center>Convenience <span style={{color: C.green, opacity: 0}}>first</span></T>
      </In>
      {S.on('title') ? (
        <div style={{position: 'absolute', left: lerp(1260, lx - 60, land), top: lerp(790, ly - 160, land), fontFamily: FONT, fontSize: lerp(120, 64, land), fontWeight: 800, color: C.green}}>first</div>
      ) : null}
    </>
  );
};
