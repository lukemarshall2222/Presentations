// Scenes for section 7: Steps 5 and 6: prove, then build
import React from 'react';
import {xyTranslate} from '@remotion/effects/translate';
import {longShadows} from '@remotion/effects/long-shadows';
import {C, FONT, MONO, H, Svg, rgba, useS, interpolate, CL} from '../kit';
import {Fx, Illus} from '../fx';
import {P, monoStack} from '../palette';
import {paintLean} from '../lean';
import {GoalView} from '../GoalView';
import {Route, LangCard, Lab, Paper, Term, clamp01, lerp} from '../motifs';
import {SPEC} from './s6';

const ROUTE5 = [{i: 0, at: 0}, {i: 1, at: 0}, {i: 2, at: 0}, {i: 3, at: 0}];

// ================================================================ F23 Step 5: the interpreter's booth, live captions
const STATES = ['⊢ add_overflow a b ⦃ … ⦄', '⊢ (a + b) ⦃ … ⦄', 'No goals'];
const CAP_W = 380;
const Caption: React.FC<{i: number}> = ({i}) => (
  <div style={{position: 'absolute', left: i * CAP_W, top: 0, width: CAP_W, height: 64, display: 'flex', alignItems: 'center', paddingLeft: 18, boxSizing: 'border-box', borderRight: `2px solid ${rgba(C.slate, 0.25)}`,
    fontFamily: monoStack(MONO), fontSize: 24, fontWeight: 700, whiteSpace: 'pre', color: i % 3 === 2 ? P.ok : P.goal}}>
    {i % 3 === 2 ? STATES[2] : paintLean(STATES[i % 3], P.goal)}
  </div>
);
export const F23: React.FC = () => {
  const S = useS();
  const EX = 100, EY = 250, es = 22;
  const lines = SPEC.split('\n');
  const t1 = '  unfold add_overflow', t2 = '  step';
  const ty = S.lin('8.24s', 30);
  const n = Math.ceil((t1.length + t2.length) * ty);
  const code = [...lines, t1.slice(0, Math.min(n, t1.length)), t2.slice(0, Math.max(0, n - t1.length))].join('\n');
  // the caption strip: one long strip, moved sideways by xyTranslate while it runs
  const f0 = S.at('9.60s'), f1 = S.at('12.92s');
  const run = S.f >= f0 && S.f < f1;
  const D = 1520 * clamp01((S.f - f0) / (f1 - f0));
  const idx = Math.floor((D + CAP_W * 0.5) / CAP_W) % 3;
  const BX = 100, BY = 470, BW = 760, BH = 250;
  const booth = S.on('s1') ? S.sp('s1') : 0;
  const b2 = S.on('14.32s') ? S.sp('14.32s') : 0;
  const pills: [string, string, string][] = [['18.48s', 'lean_goal', 'the goal'], ['20.60s', 'lean_diagnostic_messages', 'the errors'], ['23.60s', 'lean_multi_attempt', 'several tactics at once']];
  const env = S.on('28.92s') ? S.sp('28.92s') : 0;
  const hand = S.on('31.76s') ? S.ease('31.76s', 30) : 0;
  const blank = S.on('33.44s') ? S.lin('33.44s', 8) : 0;
  const goalNow = S.f < f0 ? 0 : idx;
  return (
    <>
      <H at={0}>Step 5: prove with fast feedback</H>
      <Route lit={[...ROUTE5, {i: 4, at: '0.48s'}]} />
      {S.on('s1') ? (
        <div style={{position: 'absolute', left: EX, top: EY, opacity: Math.min(1, booth * 1.5)}}>
          <LangCard x={0} y={0} w={1000} lang="lean" code={code} s={es} file="the editor" />
          {S.on('8.24s') && ty < 1 ? <div style={{position: 'absolute', left: 8 + 0.9 * es + (n <= t1.length ? n : n - t1.length) * 0.6 * es, top: 2 + 0.45 * es + (n <= t1.length ? 3 : 4) * 1.4 * es + 3, width: 3, height: es * 1.2, background: C.teal}} /> : null}
        </div>
      ) : null}
      {/* booth 1: the goal behind glass, a headset hook above */}
      {booth > 0 ? (
        <div style={{position: 'absolute', left: BX, top: BY, width: BW, height: BH, opacity: Math.min(1, booth * 1.5), transform: `translateY(${(1 - booth) * 30}px)`}}>
          <svg width={BW} height={60} style={{position: 'absolute', left: 0, top: -46, overflow: 'visible'}}>
            <path d={`M${BW / 2 - 40},46 L${BW / 2 - 40},26 Q${BW / 2},-6 ${BW / 2 + 40},26 L${BW / 2 + 40},46`} fill="none" stroke={C.slate} strokeWidth={5} strokeLinecap="round" />
            <rect x={BW / 2 - 52} y={30} width={20} height={26} rx={6} fill={C.slate} /><rect x={BW / 2 + 32} y={30} width={20} height={26} rx={6} fill={C.slate} />
          </svg>
          <div style={{position: 'absolute', inset: 0, borderRadius: 18, border: `5px solid ${C.panel2}`, background: '#0b1124', boxShadow: `inset 0 0 0 2px ${rgba(C.slate, 0.3)}`}} />
          <GoalView x={24} y={20} w={BW - 48} s={22} count={false} noGoals={false} title="goal"
            hyps={[{t: 'a b : U32'}, {t: 'h : a.val + b.val ≤ U32.max'}]}>
            <div style={{fontFamily: monoStack(MONO), fontSize: 22, fontWeight: 700, whiteSpace: 'pre', color: goalNow === 2 ? P.ok : P.goal}}>
              {goalNow === 2 ? 'No goals' : paintLean(STATES[goalNow], P.goal)}
            </div>
          </GoalView>
          {/* the pane of glass */}
          <div style={{position: 'absolute', inset: 5, borderRadius: 14, background: `linear-gradient(120deg, ${rgba('#ffffff', 0.07)} 0%, transparent 35%, ${rgba('#ffffff', 0.04)} 60%, transparent 75%)`, pointerEvents: 'none'}} />
        </div>
      ) : null}
      {booth > 0 ? <Illus x={BX + BW - 170} y={BY - 44} t="illustration" /> : null}
      {/* the live caption strip */}
      {booth > 0 ? (
        <div style={{position: 'absolute', left: BX, top: BY + BH + 14, width: BW, height: 64, overflow: 'hidden', borderRadius: 10, background: '#05080f', border: `2px solid ${rgba(C.teal, 0.5)}`, opacity: Math.min(1, booth * 1.5)}}>
          <Fx x={0} y={0} w={CAP_W * 6} h={64} effects={run ? [xyTranslate({x: -D, y: 0})] : []} style={{transform: run ? undefined : `translateX(${-D}px)`}}>
            {[0, 1, 2, 3, 4, 5].map(i => <Caption key={i} i={i} />)}
          </Fx>
        </div>
      ) : null}
      <Lab x={BX + BW + 20} y={BY + BH + 32} at="12.92s" s={26} c={C.teal}>in well under a second</Lab>
      {/* booth 2: an AI agent, through lean-lsp-mcp */}
      {b2 > 0 ? (
        <div style={{position: 'absolute', left: 1190, top: 470, width: 630, height: 330, opacity: Math.min(1, b2 * 1.5), transform: `translateX(${(1 - b2) * 40}px)`, boxSizing: 'border-box', borderRadius: 18, border: `5px solid ${C.panel2}`, background: '#0b1124', padding: '18px 26px'}}>
          <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.text}}>an AI agent, through <span style={{fontFamily: MONO, color: C.teal}}>lean-lsp-mcp</span></div>
          {pills.map(([k, t, cap]) => S.on(k) ? (
            <div key={t} style={{marginTop: 16, display: 'flex', alignItems: 'center', gap: 16, opacity: S.lin(k, 8), transform: `translateX(${(1 - S.ease(k, 10)) * 20}px)`}}>
              <span style={{fontFamily: monoStack(MONO), fontSize: 26, fontWeight: 700, color: C.teal, background: rgba(C.teal, 0.12), border: `2px solid ${rgba(C.teal, 0.7)}`, borderRadius: 999, padding: '3px 16px', whiteSpace: 'nowrap'}}>{t}</span>
              <span style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim, whiteSpace: 'nowrap'}}>{cap}</span>
            </div>
          ) : null)}
        </div>
      ) : null}
      {/* the slow batch envelope: a full build after every change */}
      {env > 0 ? (
        <div style={{position: 'absolute', left: 100, top: 826, width: 1720, height: 96, opacity: Math.min(1, env * 1.5), transform: `translateY(${(1 - env) * -30}px)`}}>
          <svg width={1720} height={96} style={{position: 'absolute', left: 0, top: 0}}>
            <rect x={2} y={2} width={1716} height={92} rx={10} fill={C.panel2} stroke={rgba('#d8ccb4', 0.5)} strokeWidth={2.5} />
            <path d="M2,6 L120,48 L2,90" fill="none" stroke={rgba('#d8ccb4', 0.35)} strokeWidth={2} />
          </svg>
          <div style={{position: 'absolute', left: 150, top: 26, fontFamily: monoStack(MONO), fontSize: 32, fontWeight: 700, color: C.blue}}>lake build</div>
          <div style={{position: 'absolute', left: 380, top: 30, fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.text}}>a full build after every change</div>
          {/* the clock */}
          <svg width={70} height={70} style={{position: 'absolute', left: 880, top: 13}}>
            <circle cx={35} cy={35} r={30} fill={P.panel} stroke={C.slate} strokeWidth={3} />
            <line x1={35} y1={35} x2={35 + 22 * Math.sin(hand * Math.PI * 1.6)} y2={35 - 22 * Math.cos(hand * Math.PI * 1.6)} stroke={C.amber} strokeWidth={4} strokeLinecap="round" />
            <circle cx={35} cy={35} r={4} fill={C.amber} />
          </svg>
          {hand > 0 ? <div style={{position: 'absolute', left: 966, top: 30, fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.amber, opacity: Math.min(1, hand * 3)}}>minutes</div> : null}
          {/* its window: blank */}
          <div style={{position: 'absolute', left: 1160, top: 14, width: 260, height: 66, borderRadius: 8, background: '#05080f', border: `2px solid ${rgba(C.slate, 0.5)}`}} />
          {blank > 0 ? <>
            <div style={{position: 'absolute', left: 1440, top: 30, fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.red, opacity: blank}}>no goal shown</div>
            <div style={{position: 'absolute', left: 1160, top: 86, width: 260 * blank, height: 4, background: C.red}} />
          </> : null}
        </div>
      ) : null}
      {env > 0 ? <Illus x={1660} y={790} t="illustration" /> : null}
    </>
  );
};

// ================================================================ F24 Done means zero and zero: an unfilled stub's long shadow
const Counter: React.FC<{x: number; y: number; label: string; at: string; grey?: number}> = ({x, y, label, at, grey = 0}) => {
  const S = useS();
  const p = S.on(at) ? S.ease(at, 16) : 0;
  const col = grey > 0 ? `rgb(${Math.round(lerp(95, 150, grey))},${Math.round(lerp(224, 160, grey))},${Math.round(lerp(138, 175, grey))})` : C.green;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 300, height: 170, boxSizing: 'border-box', borderRadius: 18, background: P.panel, border: `2.5px solid ${p >= 1 ? col : rgba(C.slate, 0.5)}`, overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 24, top: 14, fontFamily: label === 'sorry' ? MONO : FONT, fontSize: 30, fontWeight: 700, color: C.dim}}>{label}</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 58, height: 100, overflow: 'hidden'}}>
        {p > 0 ? <div style={{transform: `translateY(${-(1 - p) * 300}px)`}}>
          {['0', '1', '2', '3'].map((d, i) => <div key={i} style={{height: 100, textAlign: 'center', fontFamily: MONO, fontSize: 84, fontWeight: 700, lineHeight: '100px', color: i === 0 ? col : C.dim}}>{d}</div>).reverse().reverse()}
        </div> : <div style={{textAlign: 'center', fontFamily: MONO, fontSize: 84, fontWeight: 700, lineHeight: '100px', color: rgba(C.slate, 0.3)}}>–</div>}
      </div>
    </div>
  );
};
export const F24: React.FC = () => {
  const S = useS();
  const CY = 560, CH = 210, cards = [{x: 100, n: 'FunsExternal.lean', c: C.gold}, {x: 600, n: 'Funs.lean', c: C.blue}, {x: 1100, n: 'Properties/Basic.lean', c: C.gold}];
  const CW = 440;
  const chain = S.on('10.64s') ? S.ease('10.64s', 18) : 0;
  const GX = 100 + 160, GY = CY + 112, GW = 150, GH = 56; // the stub's gap, in frame coordinates
  const FXX = 100, FXY = CY - 10;
  const s0 = S.at('14.64s'), s1 = s0 + 60;
  const sOn = S.f >= s0 && S.f < S.at('16.90s');
  const len = 1000 * interpolate(S.f, [s0, s1], [0, 1], {...CL});
  const after = S.f >= S.at('16.90s');
  const clean = S.on('16.88s') ? S.lin('16.88s', 10) : 0;
  return (
    <>
      <H at={0}>Done means zero and zero</H>
      <Route lit={[...ROUTE5, {i: 4, at: 0}, {i: 5, at: '18.88s'}]} />
      {S.on('1.36s') ? <div style={{opacity: S.lin('1.36s', 10)}}>
        <Counter x={100} y={250} label="errors" at="3.04s" />
        <Counter x={440} y={250} label="sorry" at="4.56s" grey={clean} />
      </div> : null}
      <Lab x={440} y={436} at="7.44s" s={28} c={C.dim}><span style={{fontFamily: MONO, color: C.text}}>sorry</span>: a proof not written yet</Lab>
      {clean > 0 ? <div style={{position: 'absolute', left: 760, top: 330, opacity: clean, fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.slate}}>← counts this too</div> : null}
      {/* the chain your proof relies on */}
      {chain > 0 ? (
        <>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: chain}}>
            <line x1={100 + CW - 50} y1={CY + CH / 2} x2={600} y2={CY + CH / 2} stroke={C.slate} strokeWidth={3} />
            <line x1={600 + CW - 50} y1={CY + CH / 2} x2={1100} y2={CY + CH / 2} stroke={C.slate} strokeWidth={3} />
          </svg>
          {cards.map((c, i) => (
            <div key={c.n} style={{position: 'absolute', left: c.x, top: CY, width: CW - 50, height: CH, opacity: clamp01(chain * 3 - i), boxSizing: 'border-box', borderRadius: 14, background: P.panel, border: `2.5px solid ${rgba(c.c, 0.6)}`, padding: '14px 22px'}}>
              <div style={{fontFamily: monoStack(MONO), fontSize: 26, fontWeight: 700, color: c.c, whiteSpace: 'nowrap'}}>{c.n}</div>
              {[0.8, 0.5, 0.65].map((w, k) => (i === 0 && k === 1) ? <div key={k} style={{height: 56}} /> : <div key={k} style={{width: (CW - 100) * w, height: 12, borderRadius: 6, background: rgba(C.slate, 0.3), margin: '22px 0'}} />)}
            </div>
          ))}
        </>
      ) : null}
      {/* the stub's gap, and its long shadow over everything that relies on it */}
      {S.on('13.36s') ? (
        <>
          {after ? <div style={{position: 'absolute', left: GX + GW, top: GY, width: 1000, height: GH, background: 'rgba(0,0,0,0.62)', borderRadius: '0 10px 10px 0'}} /> : null}
          <Fx x={FXX} y={FXY} w={1720} h={CH + 20} effects={sOn ? [longShadows({length: Math.max(0, Math.min(1000, len)), angle: 0, color: '#000000', opacity: 0.62})] : []}>
            <div style={{position: 'absolute', left: GX - FXX, top: GY - FXY, width: GW, height: GH, boxSizing: 'border-box', borderRadius: 10, background: '#2a2418', border: `2.5px dashed ${C.gold}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: monoStack(MONO), fontSize: 28, fontWeight: 700, color: C.gold, opacity: S.lin('13.36s', 8)}}>[ … ]</div>
          </Fx>
        </>
      ) : null}
      <Lab x={100} y={CY + CH + 14} at="13.36s" d={4} s={28} c={C.gold}>a stub never filled in</Lab>
      {clean > 0 ? <div style={{position: 'absolute', left: 1100, top: CY + CH + 14, opacity: clean, fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.green}}>clean in itself, <span style={{color: C.slate}}>still in the shadow</span></div> : null}
      {S.on('18.88s') ? <Term x={1000} y={250} w={820} s={28} o={S.lin('18.88s', 10)} lines={[
        {p: '~/my_crate $', t: 'cd proofs && lake build', at: '20.24s', dur: 16},
        {t: '✓ the whole project builds', at: '23.44s', c: C.green, instant: true},
      ]} /> : null}
      {chain > 0 ? <Illus x={1700 - 170} y={CY - 44} t="illustration" /> : null}
    </>
  );
};

// ================================================================ F25 The checklist: a certificate of accuracy
const LINES: [string, React.ReactNode][] = [
  ['2.80s', <><code>charon cargo --preset=aeneas</code> writes <code>my_crate.llbc</code>, no errors</>],
  ['6.80s', <><code>aeneas -backend lean</code> writes <code>Types.lean</code> and <code>Funs.lean</code></>],
  ['10.28s', <>the <code>_Template</code> files copied and filled in</>],
  ['11.84s', <><code>lean-toolchain</code> matches Aeneas</>],
  ['14.00s', <><code>lakefile.lean</code> has <code>require aeneas from …</code></>],
  ['16.08s', <><code>lake build</code> succeeds</>],
  ['19.12s', <>the first <code>@[step]</code> theorem checks</>],
  ['20.96s', <>for agents: the <code>lean-lsp-mcp</code> tools can open and query your files</>],
];
export const F25: React.FC = () => {
  const S = useS();
  const FX = 160, FY = 230, FW = 1600, FH = 760;
  return (
    <>
      <H at={0}>The checklist</H>
      {S.on('1.60s') ? (
        <Paper x={FX} y={FY} w={FW} h={FH} o={Math.min(1, S.sp('1.60s') * 1.5)} style={{padding: '24px 48px'}}>
          <style>{`.cert code{font-family:${MONO};color:${C.blue};font-size:0.9em;font-weight:600}`}</style>
          <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 800, color: C.dim, letterSpacing: 4, textTransform: 'uppercase', textAlign: 'center'}}>certificate of accuracy</div>
          <div className="cert" style={{marginTop: 14}}>
            {LINES.map(([k, t], i) => {
              const p = S.on(k) ? S.ease(k, 14) : 0;
              const ini = S.on(k, 10) ? S.ease(k, 12, 10) : 0;
              return (
                <div key={i} style={{position: 'relative', height: 82, borderBottom: `1.5px solid ${rgba('#d8ccb4', 0.3)}`, display: 'flex', alignItems: 'center'}}>
                  <span style={{width: 50, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.dim}}>{i + 1}</span>
                  <span style={{fontFamily: FONT, fontSize: 31, fontWeight: 600, color: C.text, opacity: p, transform: `translateX(${(1 - p) * 14}px)`, whiteSpace: 'nowrap'}}>{t}</span>
                  {i === 7 && p > 0 ? <span style={{marginLeft: 18, fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.dim, border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '2px 10px', opacity: p}}>agents only</span> : null}
                  <div style={{position: 'absolute', right: 0, top: 12, width: 100, height: 58, borderRadius: 8, border: `2px solid ${rgba('#d8ccb4', 0.4)}`}}>
                    {ini > 0 ? <svg width={100} height={58}><path d="M18,36 C26,14 32,44 40,26 S56,22 60,34 L84,14" fill="none" stroke={C.green} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${ini} 1`} /></svg> : null}
                  </div>
                </div>
              );
            })}
          </div>
        </Paper>
      ) : null}
      <Illus x={FX + FW - 190} y={FY - 46} t="illustration" at="1.60s" />
    </>
  );
};
