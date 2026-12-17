// Chapters 4 and 5: implementing and testing; principles of verification.
import React from 'react';
import {saturation} from '@remotion/effects/saturation';
import {C, FONT, MONO, In, H, rgba, useS} from '../kit';
import {Pseudo, psLineY, PROGRAM, BASIC, Fx, Illus, Lab, lerp, clamp01, testPlan, ASSERT} from '../motifs';
import {ez, wordF} from './util';

// ================================================================ S0401 Into a real language
const TX = 700, TY = 230, TW = 1130, TS = 23;
const tLineY = (i: number) => TY + 56 + i * TS * 1.45 + TS * 0.72;
export const S0401: React.FC = () => {
  const S = useS();
  const sh = S.ease('basic', 24);
  // the pseudocode starts centred and large, then shrinks into the left third
  const px = lerp(560, 90, sh), ps = lerp(32, 22, sh), pw = lerp(800, 560, sh);
  const t0 = S.at('basic') + 20, t1 = S.at('believe') - 10;
  const per = (t1 - t0) / BASIC.length;
  const typed = (i: number) => clamp01((S.f - t0 - i * per) / Math.max(4, per * 0.8));
  const tOn = S.ease('basic', 16);
  // brackets: PRE (line 2) and POST (lines 3-4) to the specification card, INVARIANT (lines 9-10) to { MustBe(L,U) }
  const SPEC = {x: 90, y: 690, w: 560, h: 150};
  const br = [
    {line: 2, to: [SPEC.x + SPEC.w, SPEC.y + 46], c: C.blue},
    {line: 3, to: [SPEC.x + SPEC.w, SPEC.y + 104], c: C.green},
    {line: 9, to: [px + pw - 120, psLineY(230, ps, 2) + ps * 0.7], c: ASSERT},
  ];
  return (
    <>
      <H color={C.green}>Into a real language</H>
      <Pseudo x={px} y={230} w={pw} s={ps} lines={PROGRAM} />
      <div style={{position: 'absolute', left: SPEC.x, top: SPEC.y, width: SPEC.w, opacity: sh, boxSizing: 'border-box', padding: '14px 22px', borderRadius: 16, background: rgba(C.blue, 0.1), border: `2px solid ${rgba(C.blue, 0.6)}`}}>
        <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 20, letterSpacing: 2, color: C.dim, textTransform: 'uppercase'}}>the specification</div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 24, color: C.text, marginTop: 8}}>X[1..N] sorted</div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 24, color: C.text, marginTop: 6}}>P = 0, or X[P] = T</div>
      </div>
      <div style={{position: 'absolute', left: TX, top: TY, width: TW, height: 56 + BASIC.length * TS * 1.45 + 30, opacity: tOn, borderRadius: 18, background: '#04100a', border: '3px solid #1f4a2e', boxShadow: '0 0 60px rgba(60,255,140,0.08) inset, 0 18px 44px rgba(0,0,0,0.5)'}}>
        <div style={{fontFamily: MONO, fontSize: 18, color: '#4fbf7a', padding: '14px 24px', borderBottom: '1px solid #1f4a2e'}}>BASIC</div>
        {BASIC.map((ln, i) => {
          const t = typed(i);
          const n = Math.round(ln.length * t);
          return <div key={i} style={{position: 'absolute', left: 24, top: 56 + i * TS * 1.45, fontFamily: MONO, fontSize: TS, whiteSpace: 'pre', color: '#8dffb4', textShadow: '0 0 8px rgba(120,255,170,0.55)'}}>{ln.slice(0, n)}{t > 0 && t < 1 ? '█' : ''}</div>;
        })}
      </div>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        {br.map((b, k) => {
          const p = clamp01((S.f - t0 - (b.line + 1) * per) / 16);
          if (p <= 0) return null;
          const x1 = TX + 10, y1 = tLineY(b.line), [x2, y2] = b.to;
          const d = `M${x1},${y1} C${x1 - 120},${y1} ${x2 + 120},${y2} ${x2},${y2}`;
          return <g key={k}><path d={d} fill="none" stroke={b.c} strokeWidth={4} strokeDasharray="1 1" pathLength={1} strokeDashoffset={1 - p} /><circle cx={x1} cy={y1} r={6} fill={b.c} opacity={p} /></g>;
        })}
      </svg>
    </>
  );
};

// ================================================================ S0402 Then test it anyway
const PLAN = testPlan();
const BAD = testPlan({bugL: true});
const TRI = {x: 140, y: 248, cw: 44, gap: 6, rh: 62};
const triX = (j: number) => TRI.x + j * (TRI.cw + TRI.gap);
const Triangle: React.FC<{plan: typeof PLAN; rowsShown: number; searchesShown: (N: number) => number; x0?: number; y0?: number; small?: number; badAt?: {N: number; T: number} | null}> = ({plan, rowsShown, searchesShown, x0 = 0, y0 = 0, small = 1, badAt}) => (
  <div style={{position: 'absolute', left: x0, top: y0, transform: `scale(${small})`, transformOrigin: '0 0'}}>
    {plan.map((row, N) => {
      if (N >= rowsShown) return null;
      const y = TRI.y + N * TRI.rh;
      const nS = searchesShown(N);
      return (
        <div key={N}>
          <div style={{position: 'absolute', left: TRI.x - 100, top: y + 6, fontFamily: MONO, fontSize: 22, color: C.dim, width: 84, textAlign: 'right'}}>N={N}</div>
          {Array.from({length: N + 2}, (_, j) => (
            <div key={j} style={{position: 'absolute', left: triX(j), top: y, width: TRI.cw, height: 40, boxSizing: 'border-box', borderRadius: 6, border: `2px solid ${j >= 1 && j <= N ? C.blue : C.line}`, background: j >= 1 && j <= N ? rgba(C.blue, 0.25) : rgba('#ffffff', 0.03), fontFamily: MONO, fontSize: 18, color: C.dim, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{j}</div>
          ))}
          {/* the search bracket 1..N */}
          {N > 0 ? <div style={{position: 'absolute', left: triX(1) - 3, top: y - 8, width: triX(N) + TRI.cw - triX(1) + 6, height: 4, background: C.teal, borderRadius: 2}} /> : null}
          {row.map((s, k) => {
            if (k >= nS) return null;
            const cx = s.kind === 'half' ? triX(Math.floor(s.T)) + TRI.cw + TRI.gap / 2 : triX(s.T) + TRI.cw / 2;
            const cy = s.kind === 'half' ? y + 46 : s.kind === 'end' ? y + 46 : y + 20;
            const bad = badAt && badAt.N === N && badAt.T === s.T;
            const col = bad ? C.red : s.kind === 'hit' ? C.green : s.kind === 'half' ? C.gold : C.violet;
            return <div key={k} style={{position: 'absolute', left: cx - (bad ? 9 : 6), top: cy - (bad ? 9 : 6), width: bad ? 18 : 12, height: bad ? 18 : 12, borderRadius: 9, background: col, boxShadow: bad ? `0 0 14px ${C.red}` : undefined}} />;
          })}
        </div>
      );
    })}
  </div>
);
export const S0402: React.FC = () => {
  const S = useS();
  const t0 = S.at('tri'), t1 = S.at('count') + 20;
  const perRow = (t1 - t0) / 11;
  const rowsShown = Math.max(0, Math.min(11, Math.floor((S.f - t0) / perRow) + 1));
  const searchesShown = (N: number) => Math.floor(clamp01((S.f - t0 - N * perRow) / (perRow * 0.8)) * (2 * N + 3));
  const passed = PLAN.reduce((a, row, N) => a + Math.min(row.length, searchesShown(N)), 0);
  const rowsPassed = PLAN.filter((row, N) => searchesShown(N) >= row.length).length;
  const sat = S.on('tri') ? lerp(0.08, 1, rowsPassed / 11) : 0.08;
  // the L := M version: rows until its first failure (computed), then it stalls
  const first = (() => { for (const r of BAD) for (const s of r) if (!s.ok) return s; return null; })()!;
  const b0 = S.at('bad');
  const badRows = BAD.slice(0, first.N + 1).map((row, N) => (N < first.N ? row : row.slice(0, row.findIndex(s => !s.ok) + 1)));
  const bShown = (N: number) => Math.floor(clamp01((S.f - b0 - N * 10) / 10) * badRows[N].length);
  const failOn = S.f >= b0 + first.N * 10 + 12;
  return (
    <>
      <H color={C.gold}>Then test it anyway</H>
      <Fx x={20} y={220} w={760} h={720} effects={[saturation({amount: sat})]}>
        <div style={{position: 'absolute', left: -20, top: -220}}>
          <Triangle plan={PLAN} rowsShown={S.on('tri') ? rowsShown : 0} searchesShown={searchesShown} />
        </div>
      </Fx>
      <In at="tri" x={860} y={250} from="fade">
        <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 84, color: rowsPassed === 11 ? C.green : C.text}}>{passed}<span style={{fontSize: 40, color: C.dim}}> searches</span></div>
        <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 30, color: C.green, marginTop: 4, opacity: rowsPassed === 11 ? 1 : 0}}>all pass</div>
      </In>
      <In at="dots" x={860} y={420} from="fade">
        <div style={{fontFamily: FONT, fontWeight: 600, fontSize: 26, color: C.dim, lineHeight: 1.6}}>
          <div><span style={{color: C.green}}>●</span> 1..N: must find it</div>
          <div><span style={{color: C.gold}}>●</span> 0.5, 1.5, …: must give 0</div>
          <div><span style={{color: C.violet}}>●</span> 0 and N+1: outside the bounds, 0</div>
          <div style={{color: C.text, fontFamily: MONO}}>2N + 3 per size</div>
        </div>
      </In>
      {S.on('bad') ? (
        <div style={{position: 'absolute', left: 0, top: 0, filter: 'grayscale(0.85)', opacity: 0.9}}>
          <Triangle plan={badRows} rowsShown={first.N + 1} searchesShown={bShown} x0={1330} y0={330} small={1} badAt={failOn ? first : null} />
        </div>
      ) : null}
      <In at="bad" x={1430} y={520} from="fade"><div style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, color: C.slate}}>with L:=M</div></In>
      {failOn ? <Lab x={1430} y={720} s={28} c={C.red}>{`N = ${first.N}, T = ${first.T}: never stops`}</Lab> : null}
      <In at="three" x={860} y={870} from="up">
        <div style={{display: 'flex', gap: 14}}>
          {['principles to derive it', 'analysis to verify it', 'a computer to test it'].map((t, i) => <div key={i} style={{fontFamily: FONT, fontWeight: 700, fontSize: 26, color: C.text, padding: '10px 16px', borderRadius: 12, border: `2px solid ${rgba(C.teal, 0.6)}`, background: rgba(C.teal, 0.1)}}>{t}</div>)}
        </div>
      </In>
    </>
  );
};

// ================================================================ S0501 What the exercise shows
const Brick: React.FC<{x: number; y: number; w: number; t: string; o?: number; lit?: number}> = ({x, y, w, t, o = 1, lit = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: 64, opacity: o, boxSizing: 'border-box', borderRadius: 6, background: `linear-gradient(180deg, ${lit ? '#b4563d' : '#8a3f2e'}, ${lit ? '#94412d' : '#6c3022'})`, border: `2px solid ${lit ? C.gold : '#4a2018'}`, boxShadow: lit ? `0 0 22px ${rgba(C.gold, 0.6 * lit)}` : 'inset 0 -4px 0 rgba(0,0,0,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 30, color: '#fff3e8'}}>{t}</div>
);
const Mortar: React.FC<{x: number; y: number; w: number; t: string; o?: number; lit?: number}> = ({x, y, w, t, o = 1, lit = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: 36, opacity: o, boxSizing: 'border-box', borderRadius: 4, background: lit ? rgba(ASSERT, 0.35) : '#c9c2b0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 24, color: lit ? C.text : '#0b5f57'}}>{t}</div>
);
export const S0501: React.FC = () => {
  const S = useS();
  const seq = S.ease('seq', 16);
  const each = S.at('each');
  // check each step on its own: brick k lit with the mortar above and below it
  const litK = S.f < each ? -1 : Math.min(2, Math.floor((S.f - each) / 22));
  const SEQ = [['{ X >= 0 }'], ['Y := X + 1'], ['{ Y >= 1 }'], ['Z := 2 * Y'], ['{ Z >= 2 }'], ['W := Z - 1'], ['{ W >= 1 }']];
  const sx = 160, sw = 560;
  let y = 330;
  const parts = SEQ.map(([t], i) => {
    const isB = i % 2 === 1, k = (i - 1) / 2;
    const yy = y; y += isB ? 66 : 38;
    const lit = litK >= 0 && (isB ? k === litK : i === 2 * litK || i === 2 * litK + 2) ? 1 : 0;
    const o = clamp01((S.f - S.at('seq') - i * 4) / 8);
    return isB ? <Brick key={i} x={sx} y={yy} w={sw} t={t} o={o} lit={lit} /> : <Mortar key={i} x={sx} y={yy} w={sw} t={t} o={o} lit={lit} />;
  });
  const sel = S.ease('sel', 20);
  const split = S.ease('sel', 22, 14);
  const rx = 1060, rw = 700;
  return (
    <>
      <H color={C.amber}>What the exercise shows</H>
      <In at="weak" x={160} y={232} from="fade"><div style={{fontFamily: FONT, fontWeight: 700, fontSize: 30, color: C.dim}}>assertions say the state precisely</div></In>
      <Lab x={sx} y={290} s={26} c={C.text} o={seq}>Sequence</Lab>
      {parts}
      <Illus x={sx} y={y + 14} t="illustration" o={seq} />
      {/* selection: the wall forks into two columns */}
      <div style={{opacity: sel}}>
        <Lab x={rx} y={290} s={26} c={C.text}>Selection</Lab>
        <Brick x={rx} y={330} w={rw} t="if I > J" />
        <Mortar x={lerp(rx + rw / 4, rx, split)} y={406} w={lerp(rw / 2, rw / 2 - 12, split)} t="{ I > J }" o={split} />
        <Mortar x={lerp(rx + rw / 4, rx + rw / 2 + 12, split)} y={406} w={rw / 2 - 12} t="{ I <= J }" o={split} />
        <Brick x={rx} y={452} w={rw / 2 - 12} t="M := I" o={split} />
        <Brick x={rx + rw / 2 + 12} y={452} w={rw / 2 - 12} t="M := J" o={split} />
        <Lab x={rx} y={540} s={26} c={C.dim} o={split}>each branch may use the fact it was chosen</Lab>
        <Illus x={rx} y={590} t="illustration" o={split} />
      </div>
    </>
  );
};

// ================================================================ S0502 Loops and subroutines
const Runner: React.FC<{x: number; y: number; n: number; on: number}> = ({x, y, n, on}) => (
  <div style={{position: 'absolute', left: x, top: y}}>
    <svg width={90} height={150} style={{overflow: 'visible'}}>
      <circle cx={45} cy={20} r={16} fill={on ? C.slate : C.line} />
      <path d="M45,38 L45,88 M45,52 L22,74 M45,52 L70,64 M45,88 L26,128 M45,88 L66,124" stroke={on ? C.slate : C.line} strokeWidth={8} strokeLinecap="round" fill="none" />
    </svg>
    <div style={{fontFamily: MONO, fontSize: 22, color: C.dim, textAlign: 'center', width: 90}}>pass {n}</div>
  </div>
);
const Torch: React.FC<{x: number; y: number}> = ({x, y}) => (
  <div style={{position: 'absolute', left: x, top: y}}>
    <div style={{position: 'absolute', left: -5, top: 0, width: 10, height: 50, background: '#8a6a3c', borderRadius: 3}} />
    <div style={{position: 'absolute', left: -14, top: -40, width: 28, height: 44, borderRadius: '50% 50% 45% 45% / 65% 65% 35% 35%', background: `radial-gradient(circle at 50% 70%, #fff7c2, ${C.gold} 45%, ${C.amber} 80%)`, boxShadow: `0 0 30px ${rgba(C.gold, 0.7)}`}} />
  </div>
);
export const S0502: React.FC = () => {
  const S = useS();
  const RX = [200, 440, 680, 920];
  const RY = 330;
  const t0 = S.at('torch'), t1 = S.at('pre') - 10;
  const legs = 3;
  const per = (t1 - S.at('pass')) / legs;
  // which runner holds the torch, and the hand-off in progress
  const prog = S.f < S.at('pass') ? 0 : clamp01((S.f - S.at('pass')) / (per * legs)) * legs;
  const leg = Math.min(legs - 1, Math.floor(prog)), lp = Math.min(1, prog - leg);
  const handT = clamp01((lp - 0.3) / 0.5);
  const holder = S.f < S.at('pass') ? 0 : prog >= legs ? legs : leg + (handT >= 1 ? 1 : 0);
  const tx = S.f < S.at('pass') ? RX[0] + 70 : lerp(RX[leg] + 70, RX[Math.min(3, leg + 1)] + 70, handT);
  const ty = RY + 50 - Math.sin(Math.PI * handT) * 40;
  const torchOn = S.f >= t0;
  // the track shortens with each hand-off once the shrinking quantity is mentioned
  const shrinkOn = S.ease('shrink', 14);
  const trackW = lerp(900, lerp(900, 120, Math.min(1, holder / legs)), shrinkOn);
  const box = S.ease('pre', 18);
  const paint = S.ease('paint', 40, 6);
  const BX = 520, BY = 640, BW = 880, BH = 300;
  return (
    <>
      <H color={C.violet}>Loops and subroutines</H>
      {[0, 1, 2, 3].map(i => <Runner key={i} x={RX[i]} y={RY} n={i + 1} on={holder === i ? 1 : 0} />)}
      <div style={{position: 'absolute', left: 1180, top: RY + 10, opacity: S.ease('loop', 12)}}>
        <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 32, color: C.text}}>Iteration</div>
        <div style={{fontFamily: FONT, fontWeight: 600, fontSize: 26, color: C.dim, marginTop: 8, lineHeight: 1.45}}>true at the start, true after every pass:<br />like induction</div>
      </div>
      {torchOn ? <Torch x={tx} y={ty} /> : null}
      {torchOn ? <div style={{position: 'absolute', left: tx - 70, top: ty - 86, width: 140, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 20, color: ASSERT}}>MustBe(L,U)</div> : null}
      {/* the track */}
      <div style={{position: 'absolute', left: 200, top: RY + 180, width: trackW, height: 14, borderRadius: 7, background: rgba(C.amber, 0.6), opacity: S.ease('loop', 12)}} />
      <Lab x={200} y={RY + 206} s={22} o={shrinkOn}>must shrink: U − L + 1</Lab>
      {/* the subroutine box */}
      <div style={{opacity: box}}>
        <div style={{position: 'absolute', left: BX, top: BY - 66, fontFamily: MONO, fontWeight: 700, fontSize: 26, color: C.blue}}>PRE: X[1..N] is sorted</div>
        <div style={{position: 'absolute', left: BX, top: BY, width: BW, height: BH, borderRadius: 16, border: `3px solid ${C.slate}`, overflow: 'hidden', background: '#0d1328'}}>
          <div style={{position: 'absolute', left: 30, top: 14}}><Pseudo x={0} y={0} w={BW - 60} s={17} lines={PROGRAM} bare /></div>
          <div style={{position: 'absolute', left: 0, top: 0, width: BW, height: BH * paint, background: `linear-gradient(180deg, #2a3a6a, #1e2b52)`, borderBottom: paint > 0 && paint < 1 ? `6px solid ${C.blue}` : undefined}} />
          <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 40px', opacity: clamp01(paint * 2 - 1), fontFamily: MONO, fontWeight: 700, fontSize: 28, color: C.text, lineHeight: 1.6}}>
            <div style={{color: C.blue}}>if PRE holds when called,</div>
            <div style={{color: C.green}}>POST holds on return</div>
          </div>
        </div>
        <div style={{position: 'absolute', left: BX, top: BY + BH + 16, fontFamily: MONO, fontWeight: 700, fontSize: 26, color: C.green}}>POST: P = 0, or X[P] = T</div>
      </div>
      <In at="pre" d={10} x={1440} y={BY + 40} from="fade"><div style={{fontFamily: FONT, fontWeight: 700, fontSize: 30, color: C.text, width: 380}}>a contract, not a statement of fact</div></In>
    </>
  );
};
void ez; void wordF; void psLineY;
