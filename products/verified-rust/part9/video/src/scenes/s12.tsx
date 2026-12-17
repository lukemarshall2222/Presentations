// Scenes for section 12: One precise rule each
import React from 'react';
import {starburst} from '@remotion/effects/starburst';
import {C, M, FONT, MONO, H, rgba, useS} from '../kit';
import {Z3} from '../verus';
import {Fx, Illus} from '../fx';
import {Corner, Lb, Err, lerp, clamp01, PL, PCard} from '../motifs';

type K = string | number;

const Pane: React.FC<{from: K; to?: K; children: React.ReactNode}> = ({from, to, children}) => {
  const S = useS();
  if (!S.on(from) || (to !== undefined && S.on(to, 10))) return null;
  const o = S.lin(from, 10) * (to === undefined ? 1 : 1 - S.lin(to, 10));
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: o}}>{children}</div>;
};

const Chip: React.FC<{x: number; y: number; t: string; c?: string; o?: number}> = ({x, y, t, c = C.violet, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, fontFamily: MONO, fontSize: 24, whiteSpace: 'pre', color: C.text, border: `2px solid ${c}`, borderRadius: 10, padding: '4px 12px', background: '#111318'}}>{t}</div>
);

/** A map pin whose point sits at (x, y). */
const Pin: React.FC<{x: number; y: number; c: string}> = ({x, y, c}) => (
  <svg width={40} height={56} style={{position: 'absolute', left: x - 20, top: y - 54, overflow: 'visible'}}>
    <path d="M20,54 C14,40 4,32 4,20 A16,16 0 1 1 36,20 C36,32 26,40 20,54 Z" fill={c} stroke="#16181d" strokeWidth={2} />
    <circle cx={20} cy={20} r={6} fill="#16181d" />
  </svg>
);

// quadratic bezier point
const qb = (p0: number[], p1: number[], p2: number[], t: number) => [
  (1 - t) * (1 - t) * p0[0] + 2 * (1 - t) * t * p1[0] + t * t * p2[0],
  (1 - t) * (1 - t) * p0[1] + 2 * (1 - t) * t * p1[1] + t * t * p2[1],
];

// ---------------------------------------------------------------- F33 One precise rule each
export const F33: React.FC = () => {
  const S = useS();
  const rules = ['choose is a function', 'solvers start blind', 'type invariants', 'trigger groups'];
  const cur = S.on('s4') ? 3 : S.on('s3') ? 2 : S.on('s2') ? 1 : 0;
  // card 1
  const LY = 700, SPOT = 1000, SPOT2 = 560;
  const dropA = S.ease('6.6s', 40), dropB = S.ease('7.6s', 40);
  const dropC = S.ease('9.7s', 30), dropD = S.ease('10.2s', 30);
  // card 2
  const dark = S.lin('s2', 18);
  const red2 = S.on('16.9s') && !S.on('20.4s');
  const walk = S.ease('19.3s', 30);
  const ok2 = S.on('20.4s');
  // card 3
  const sl = S.ease('23.4s', 30);
  const bump = S.ease('25.8s', 20);
  const past = S.on('26.7s');
  // card 4
  const fuseL: number[][] = [[960, 596], [720, 640], [640, 840]];
  const fuseR: number[][] = [[960, 596], [1200, 640], [1280, 840]];
  const touch = S.ease('33.2s', 10);
  const runF = S.lin('33.2s', 12, 6);
  const bT = S.f - S.at('33.6s');
  const burstOn = bT >= 0 && bT < 60;
  const runG = S.lin('35.4s', 10);
  return (
    <>
      <H color={C.violet}>One precise rule each</H>
      <div style={{position: 'absolute', left: 120, top: 196, display: 'flex', gap: 18}}>
        {rules.map((n, i) => (
          <div key={n} style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, padding: '2px 14px', borderRadius: 10, color: i === cur ? '#16181d' : C.dim, background: i === cur ? C.violet : 'transparent', border: `2px solid ${i === cur ? C.violet : C.line}`}}>{n}</div>
        ))}
      </div>
      {/* 1: choose */}
      <Pane from="0.0s" to="s2">
        <PCard x={120} y={270} w={900} s={24} rows={[
          {t: 'spec fn big(x: int) -> bool { x > 5 }', m: 's'},
          {t: 'let a = choose|x: int| big(x);', m: 'p'},
          {t: 'let b = choose|x: int| big(x);', m: 'p'},
          {t: 'assert(a == b);', m: 'p'},
          {t: 'let d = choose|x: int| never(x);', m: 'p', at: '9.7s'},
          {t: 'assert(d == d);', m: 'p', at: '9.7s'},
        ]} />
        <Lb x={1060} y={300} s={24} c={C.dim} at="9.7s" mono>never(x) is x != x</Lb>
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          <line x1={240} y1={LY} x2={1700} y2={LY} stroke={C.violet} strokeWidth={3} />
          {Array.from({length: 15}, (_, i) => <line key={i} x1={260 + i * 100} y1={LY - 8} x2={260 + i * 100} y2={LY + 8} stroke={rgba(C.violet, 0.6)} strokeWidth={2} />)}
        </svg>
        <Lb x={1720} y={LY - 16} s={24} c={C.violet}>int</Lb>
        <Chip x={300} y={560} t="choose|x: int| big(x)" />
        <Chip x={1180} y={560} t="choose|x: int| big(x)" />
        {S.on('6.6s') ? <Pin x={lerp(480, SPOT, dropA)} y={lerp(610, LY, dropA)} c={C.gold} /> : null}
        {S.on('7.6s') ? <Pin x={lerp(1360, SPOT, dropB)} y={lerp(610, LY, dropB)} c={C.gold} /> : null}
        {S.on('8.8s') ? <Lb x={SPOT - 8} y={LY + 14} s={28} c={C.gold}>?</Lb> : null}
        {S.on('9.1s') ? <div style={{position: 'absolute', left: 850, top: 560, fontFamily: MONO, fontSize: 34, fontWeight: 800, color: C.green, transform: `scale(${S.sp('9.1s')})`}}>==</div> : null}
        {S.on('9.7s') ? (
          <>
            <Chip x={300} y={820} t="choose|x: int| never(x)" c={C.slate} />
            <Chip x={1100} y={820} t="choose|x: int| never(x)" c={C.slate} />
            <Pin x={lerp(480, SPOT2, dropC)} y={lerp(820, LY, dropC)} c={C.slate} />
            {S.on('10.2s') ? <Pin x={lerp(1300, SPOT2, dropD)} y={lerp(820, LY, dropD)} c={C.slate} /> : null}
            {S.on('11.0s') ? <Lb x={SPOT2 - 8} y={LY + 14} s={28} c={C.slate}>?</Lb> : null}
            <Lb x={300} y={900} s={26} c={C.text} at="11.0s">nothing satisfies it, and it still lands in one place</Lb>
          </>
        ) : null}
        <Illus x={1460} y={760} t="pins: illustration" at="6.6s" />
      </Pane>
      {/* 2: spotlight */}
      <Pane from="s2" to="s3">
        <div style={{position: 'absolute', left: 0, top: 240, width: 1920, height: 840, background: `rgba(5,6,8,${0.6 * dark})`}} />
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: dark}}>
          <defs>
            <linearGradient id="cone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff6dc" stopOpacity={0.05} /><stop offset="1" stopColor="#fff6dc" stopOpacity={0.16} /></linearGradient>
          </defs>
          <polygon points="900,240 1020,240 1300,760 620,760" fill="url(#cone)" />
          <ellipse cx={960} cy={760} rx={340} ry={46} fill="rgba(255,246,220,0.14)" />
        </svg>
        <Z3 x={856} y={520} s={0.8} label="Z3" busy={['14.0s', '16.9s']} />
        <div style={{position: 'absolute', left: 620, top: 370, width: 680, textAlign: 'center'}}>
          <div style={{display: 'inline-block', position: 'relative', fontFamily: MONO, fontSize: 24, whiteSpace: 'pre', color: C.text, padding: '6px 12px', borderRadius: 8, border: `2px solid ${ok2 ? C.green : red2 ? C.red : 'transparent'}`}}>
            assert(x * y &lt;= 100) by (nonlinear_arith)
          </div>
        </div>
        {red2 ? <Lb x={860} y={430} s={26} c={C.red}>✗ assertion failed</Lb> : null}
        {ok2 ? <Lb x={890} y={430} s={26} c={C.green}>✓ verifies</Lb> : null}
        <Lb x={816} y={692} s={24} mono c={C.text}>by (nonlinear_arith)</Lb>
        {/* the stalls */}
        <div style={{position: 'absolute', left: 240, top: 820, opacity: 0.45}}>
          <PL x={30} y={0} t="proof fn context_dropped(x: int, y: int)" m="p" />
          <PL x={30} y={36} t="    requires 0 <= x <= 10, 0 <= y <= 10," m="s" />
        </div>
        <Lb x={1060} y={860} s={24} c={C.dim} at="s2">the function's requires, in the dark</Lb>
        {S.on('19.3s') ? (() => {
          const x = lerp(240, 680, walk), y = lerp(780, 478, walk);
          return (
            <>
              <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
                <g transform={`translate(${x - 40},${y + 30})`} stroke={C.slate} strokeWidth={4} fill="none" strokeLinecap="round">
                  <circle cx={0} cy={-6} r={10} />
                  <line x1={0} y1={4} x2={0} y2={36} />
                  <line x1={0} y1={14} x2={34} y2={6} />
                  <line x1={0} y1={36} x2={-10 + 8 * Math.sin(S.f / 3)} y2={60} />
                  <line x1={0} y1={36} x2={10 - 8 * Math.sin(S.f / 3)} y2={60} />
                </g>
              </svg>
              <div style={{position: 'absolute', left: x, top: y, fontFamily: MONO, fontSize: 24, whiteSpace: 'pre', color: '#3a2f1a', background: '#efe3c4', borderRadius: 6, padding: '4px 12px', boxShadow: '0 6px 16px rgba(0,0,0,0.5)'}}>
                requires 0 &lt;= x &lt;= 10, 0 &lt;= y &lt;= 10,
              </div>
            </>
          );
        })() : null}
        <Illus x={1460} y={300} t="stage: illustration" at="s2" />
      </Pane>
      {/* 3: type invariant */}
      <Pane from="s3" to="s4">
        <PCard x={120} y={270} w={1000} s={24} rows={[
          {t: 'pub struct Range { lo: u8, hi: u8 }', m: 'e'},
          {t: '#[verifier::type_invariant]', m: 's'},
          {t: 'spec fn inv(self) -> bool { self.lo <= self.hi }', m: 's'},
          {t: 'fn shift_lo(&mut self) {', m: 'e'},
          {t: '    if self.lo < 255 { self.lo = self.lo + 1; }', m: 'e'},
          {t: '}', m: 'e'},
        ]} />
        {S.on('23.4s') ? (() => {
          const X0 = 1220, STEP = 60, sx = (v: number) => X0 + v * STEP;
          const lo = 5 + bump, hi = 5;
          const bad = past;
          return (
            <div style={{opacity: sl}}>
              <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
                <line x1={sx(0)} y1={330} x2={sx(10)} y2={330} stroke={C.slate} strokeWidth={4} strokeLinecap="round" />
                <line x1={sx(0)} y1={450} x2={sx(10)} y2={450} stroke={C.slate} strokeWidth={4} strokeLinecap="round" />
                <polygon points={`${sx(lo) - 6},330 ${sx(10)},330 ${sx(10)},450 ${sx(hi) + 6},450`} fill="none" />
                <polygon points={`${sx(lo)},330 ${sx(hi)},450 ${sx(hi) + 10},450 ${sx(lo) + 10},330`} fill={rgba(bad ? C.red : C.green, 0.4)} stroke={bad ? C.red : C.green} strokeWidth={2} />
                <circle cx={sx(lo)} cy={330} r={16} fill={C.blue} />
                <circle cx={sx(hi)} cy={450} r={16} fill={C.blue} />
              </svg>
              <Lb x={sx(0) - 60} y={314} s={26} mono c={C.text}>lo</Lb>
              <Lb x={sx(0) - 60} y={434} s={26} mono c={C.text}>hi</Lb>
              <Lb x={sx(0)} y={488} s={24} c={bad ? C.red : C.green}>{bad ? 'lo > hi: invariant broken' : 'band: lo <= hi'}</Lb>
              <Illus x={sx(0)} y={540} t="for example: lo == hi before the write" />
            </div>
          );
        })() : null}
        <Err x={120} y={640} s={24} msg="value may fail to meet its declared type invariant after assignment" at="26.7s" results={[2, 1]} rows={[
          {t: 'self.lo = self.lo + 1;'},
          {t: '^^^^', k: 'car'},
        ]} />
      </Pane>
      {/* 4: trigger groups */}
      <Pane from="s4">
        <PCard x={120} y={260} w={1200} s={24} rows={[
          {t: 'forall|x: int| #![trigger f(x)] #![trigger g(x)] f(x) && g(x) ==> x > 0', m: 's'},
        ]} />
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('29.7s', 12)}}>
          <path d={`M${fuseL[0][0]},${fuseL[0][1]} Q${fuseL[1][0]},${fuseL[1][1]} ${fuseL[2][0]},${fuseL[2][1]}`} stroke={C.gold} strokeWidth={4} fill="none" strokeDasharray="10 8" />
          <path d={`M${fuseR[0][0]},${fuseR[0][1]} Q${fuseR[1][0]},${fuseR[1][1]} ${fuseR[2][0]},${fuseR[2][1]}`} stroke={C.gold} strokeWidth={4} fill="none" strokeDasharray="10 8" />
          <circle cx={960} cy={560} r={36} fill="#3a2f1a" stroke={C.gold} strokeWidth={4} />
          {S.on('33.2s', 6) && runF < 1 ? (() => { const p = qb(fuseL[2], fuseL[1], fuseL[0], runF); return <circle cx={p[0]} cy={p[1]} r={10} fill="#fff1c9" />; })() : null}
          {S.on('35.4s') ? (() => {
            const p = qb(fuseR[2], fuseR[1], fuseR[0], runG);
            const sp = S.lin('35.4s', 10, 10);
            return (
              <>
                {runG < 1 ? <circle cx={p[0]} cy={p[1]} r={10} fill="#fff1c9" /> : null}
                {sp > 0 ? Array.from({length: 10}, (_, i) => {
                  const a = (i / 10) * Math.PI * 2;
                  return <line key={i} x1={960 + Math.cos(a) * 44} y1={560 + Math.sin(a) * 44} x2={960 + Math.cos(a) * (44 + 50 * sp)} y2={560 + Math.sin(a) * (44 + 50 * sp)} stroke={C.text} strokeWidth={4} strokeLinecap="round" />;
                }) : null}
              </>
            );
          })() : null}
        </svg>
        <Lb x={fuseL[2][0] - 40} y={852} s={26} mono c={C.gold} at="29.7s">f(x)</Lb>
        <Lb x={fuseR[2][0] - 40} y={852} s={26} mono c={C.gold} at="29.7s">g(x)</Lb>
        {S.on('33.2s') ? <Chip x={lerp(300, 560, touch)} y={900} t="f(3)" c={C.blue} /> : null}
        {S.on('33.2s') ? <Illus x={240} y={960} t="for example" /> : null}
        {burstOn ? (() => {
          const r = 210 * clamp01(bT / 16);
          const o = 1 - clamp01((bT - 36) / 24);
          return (
            <div style={{position: 'absolute', left: 960 - r, top: 560 - r, width: 2 * r + 1, height: 2 * r + 1, borderRadius: '50%', overflow: 'hidden', opacity: o}}>
              <Fx x={r - 210} y={r - 210} w={420} h={420} effects={[starburst({rays: 24, colors: ['#ffbf5e', '#16181d', '#ff6b6b', '#16181d'], rotation: (bT * 4) % 360, smoothness: 0.3, origin: [0.5, 0.5]})]}>
                <div style={{position: 'absolute', inset: 0, background: '#16181d'}} />
              </Fx>
            </div>
          );
        })() : null}
        <Lb x={1340} y={520} s={26} c={C.text} at="33.6s">one group matched: it fires</Lb>
        <Lb x={1340} y={570} s={26} c={C.text} at="35.4s">so does g, alone</Lb>
        <Illus x={1500} y={880} t="firework: illustration" at="29.7s" />
      </Pane>
      <Corner />
    </>
  );
};
