// Chapters 13 to 15: inside the tool; where it stops; close.
import React from 'react';
import {fractalNoise} from '@remotion/effects/fractal-noise';
import {noiseDisplacement} from '@remotion/effects/noise-displacement';
import {linearProgressivePixelate} from '@remotion/effects/linear-progressive-pixelate';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, Arrow} from '../kit';
import {Foot} from '../lib';
import {Fx, Illus, Src, TutCard, Switch, Z3Box, lineY, lerp, clamp01, SPEC, SAFE, SW, ST, Z3C} from '../motifs';
import {LIB} from '../data';

// ---------------------------------------------------------------- S1301 One binary, two child processes
const Bx: React.FC<{x: number; y: number; w: number; h: number; c?: string; o?: number; dash?: boolean; children?: React.ReactNode}> = ({x, y, w, h, c = C.blue, o = 1, dash, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, borderRadius: 16, border: `3px ${dash ? 'dashed' : 'solid'} ${c}`, background: rgba(c, 0.1), display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box', textAlign: 'center'}}>{children}</div>
);
export const S1301: React.FC = () => {
  const S = useS();
  const exited = S.on('verus', 50);
  const ren = S.on('rename', 20);
  return (
    <>
      <H color={C.blue} sub="it links no Verus code">One binary, two child processes</H>
      <In at="box" x={0} y={0} w={1920} h={1080} from="fade"><Bx x={760} y={300} w={400} h={120} c={C.gold}><T s={34} w={800} mono>verus-cov</T><T s={20} w={600} c={C.dim}>one binary</T></Bx></In>
      <In at="verus" x={0} y={0} w={1920} h={1080} from="fade">
        <Bx x={560} y={560} w={340} h={110} c={C.slate} dash={exited}><T s={26} w={800}>patched Verus</T><T s={20} w={600} c={C.dim}>{exited ? 'ran once, exited' : 'child process'}</T></Bx>
        {['elements.json', 'queries-….json'].map((f, i) => <div key={f} style={{position: 'absolute', left: 560 + i * 175, top: 720, width: 160, height: 60, borderRadius: 8, border: `2px solid ${C.blue}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 17, opacity: S.lin('verus', 12, 24)}}>{f}</div>)}
      </In>
      <In at="src" x={0} y={0} w={1920} h={1080} from="fade"><Bx x={120} y={560} w={300} h={110} c={C.teal}><T s={26} w={800}>source files</T></Bx></In>
      <Svg>
        <Arrow x1={900} y1={420} x2={760} y2={555} at="verus" color={C.slate} w={4} />
        <Arrow x1={870} y1={715} x2={900} y2={425} at="verus" d={30} color={C.blue} w={3} dash />
        <Arrow x1={425} y1={600} x2={555} y2={600} at="src" color={C.teal} w={4} />
        <Arrow x1={300} y1={555} x2={760} y2={380} at="src" d={10} color={C.teal} w={4} bend={-60} />
        {[0, 1, 2, 3].map(i => <Arrow key={i} x1={1165} y1={360} x2={1380} y2={300 + i * 110} at="z3" d={i * 4} color={Z3C} w={4} />)}
      </Svg>
      <In at="src" d={20} x={150} y={420} w={400}><T s={20} w={600} c={C.teal}>read twice: by Verus, and by the tool's own parser</T></In>
      {[0, 1, 2, 3].map(i => <In key={i} at="z3" d={i * 4} x={1390} y={270 + i * 110} w={200} h={80} from="pop"><Bx x={0} y={0} w={200} h={80} c={Z3C}><T s={26} w={800} mono>z3</T></Bx></In>)}
      <In at="z3" d={20} x={1620} y={420} w={260}><T s={22} w={600} c={C.dim}>one per worker</T></In>
      <In at="rename" x={1100} y={720} w={760} h={110}>
        <div style={{height: '100%', borderRadius: 12, border: `2px solid ${ren ? C.green : C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: ren ? C.green : C.dim}}>
          {ren ? 'verus-cov-report.json ✓' : '.verus-cov-report.json.tmp'}
        </div>
      </In>
      <In at="rename" d={26} x={1100} y={850} w={760}><T s={22} w={600} c={C.dim} center>written aside, then renamed into place in one step</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S1302 Eight crates around one pure core
const CRATES = ['verus-cov-cli', 'verus-cov-verus', 'verus-cov-core', 'verus-cov-solver', 'verus-cov-trust', 'verus-cov-report', 'verus-cov-model', 'verus-cov-testkit'];
export const S1302: React.FC = () => {
  const S = useS();
  const cx = 960, cy = 620;
  const PORTS = [{t: 'Verus driver', a: -150, real: 'patched Verus', mock: 'scripted driver'}, {t: 'solver', a: -30, real: 'Z3', mock: 'scripted solver'}, {t: 'clock', a: 90, real: 'system clock', mock: 'simulated clock'}];
  const real = S.ease('real', 20) * (1 - S.ease('mock', 14));
  const mock = S.ease('mock', 20, 14);
  return (
    <>
      <H color={C.green} sub="the analysis knows Verus, Z3 and the clock only through interfaces">Eight crates, one core</H>
      <Svg>
        <circle cx={cx} cy={cy} r={260} fill="none" stroke={rgba(C.blue, 0.4)} strokeWidth={4} strokeDasharray="12 10" opacity={S.lin('rings', 12)} />
      </Svg>
      <In at="rings" x={cx - 150} y={cy - 150} w={300} h={300} from="pop">
        <div style={{width: '100%', height: '100%', borderRadius: '50%', background: rgba(C.green, 0.15), border: `4px solid ${C.green}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column'}}>
          <T s={32} w={800}>the analysis</T><T s={20} w={600} c={C.dim} mono>verus-cov-core</T>
        </div>
      </In>
      {PORTS.map((p, i) => {
        const r = (p.a * Math.PI) / 180;
        const px = cx + 260 * Math.cos(r), py = cy + 260 * Math.sin(r);
        const ox = cx + 470 * Math.cos(r), oy = cy + 400 * Math.sin(r);
        return (
          <React.Fragment key={i}>
            <In at="rings" d={10 + i * 5} x={px - 26} y={py - 26} w={52} h={52} from="pop"><div style={{width: 52, height: 52, borderRadius: 12, background: C.bg, border: `4px solid ${C.text}`}} /></In>
            <In at="rings" d={14 + i * 5} x={px + (cx - px) * 0.3 - 110} y={py + (cy - py) * 0.3 - 12} w={220}><T s={20} w={700} c={C.dim} center>{p.t}</T></In>
            {real > 0.01 ? <div style={{position: 'absolute', left: lerp(ox, px + (ox - px) * 0.62, real) - 120, top: lerp(oy, py + (oy - py) * 0.62, real) - 30, width: 240, height: 60, borderRadius: 12, background: rgba(C.blue, 0.2), border: `3px solid ${C.blue}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: real}}><T s={22} w={800}>{p.real}</T></div> : null}
            {mock > 0.01 ? <div style={{position: 'absolute', left: lerp(ox, px + (ox - px) * 0.62, mock) - 120, top: lerp(oy, py + (oy - py) * 0.62, mock) - 30, width: 240, height: 60, borderRadius: 12, background: rgba(C.amber, 0.2), border: `3px dashed ${C.amber}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: mock}}><T s={22} w={800}>{p.mock}</T></div> : null}
          </React.Fragment>
        );
      })}
      {S.on('props') ? CRATES.map((c, i) => (
        <T key={c} s={20} w={700} mono c={c === 'verus-cov-core' ? C.green : C.dim} style={{position: 'absolute', left: i < 4 ? 120 : 1560, top: 300 + (i % 4) * 60, opacity: S.lin('props', 10, i * 3)}}>{c}</T>
      )) : null}
      <In at="props" d={24} x={120} y={600} w={420}><T s={90} w={800} mono>51</T><T s={24} w={700} c={C.dim}>property-test files, e.g. "every unused is backed by an unsat check"</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S1303 Measured before it was built
export const S1303: React.FC = () => {
  const S = useS();
  const settle = S.ease('reset', 20);
  const jitter = (k: number) => ['127,917', '70,865', '104,939', '822'][(Math.floor(S.f / 9) + k) % 4];
  const Card: React.FC<{i: number; at: string; t: string; children?: React.ReactNode}> = ({i, at, t, children}) => (
    <In at={at} x={110 + i * 580} y={280} w={540} h={600} from="up">
      <div style={{height: '100%', borderRadius: 20, background: rgba(C.panel2, 0.92), border: `2px solid ${rgba(C.slate, 0.4)}`, padding: '20px 24px', boxSizing: 'border-box', position: 'relative', overflow: 'hidden'}}>
        <T s={22} w={800} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase'}}>{t}</T>
        {children}
      </div>
    </In>
  );
  return (
    <>
      <H color={C.violet} sub="seven small experiments, before the code">Measured before it was built</H>
      <Card i={0} at="c1" t="where labels come from">
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 8, marginTop: 22}}>
          {Array.from({length: 21}, (_, k) => {
            const flip = S.on('c1', 10 + k * 2);
            return <div key={k} style={{height: 46, borderRadius: 6, background: flip ? rgba(C.red, 0.18) : rgba(C.slate, 0.25), border: `2px solid ${flip ? C.red : C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 15, color: C.red}}>{flip ? 'no loc' : ''}</div>;
          })}
        </div>
        <T s={26} w={700} style={{marginTop: 24}}>0 of 21 log comments carry a source location</T>
        <T s={28} w={800} c={C.gold} style={{marginTop: 22, opacity: S.lin('c1', 12, 60)}}>→ patch Verus</T>
      </Card>
      <Card i={1} at="c2" t="how much effort to allow">
        <svg width={490} height={300} style={{marginTop: 20}}>
          {[30, 70, 95, 60, 34, 18, 9, 4, 2, 1].map((h, k) => <rect key={k} x={20 + k * 34} y={250 - h * 2.2} width={28} height={h * 2.2} fill={rgba(Z3C, 0.7)} />)}
          <line x1={20} y1={250} x2={470} y2={250} stroke={C.dim} strokeWidth={2} />
          <line x1={20 + 2.892 * 115} y1={30} x2={20 + 2.892 * 115} y2={250} stroke={C.amber} strokeWidth={3} strokeDasharray="5 5" />
          <line x1={20 + 3 * 115} y1={20} x2={20 + 3 * 115} y2={250} stroke={C.green} strokeWidth={4} opacity={S.lin('c2', 12, 40)} />
          {[0, 1, 2, 3].map(v => <text key={v} x={20 + v * 115} y={280} fill={C.dim} fontFamily={MONO} fontSize={18} textAnchor="middle">{v}×</text>)}
          <text x={20 + 2.892 * 115 - 6} y={24} fill={C.amber} fontFamily={MONO} fontSize={18} textAnchor="end">max 2.892</text>
        </svg>
        <T s={24} w={700}>unsat checks over 776 goals: cost ÷ baseline</T>
        <T s={28} w={800} c={C.green} style={{marginTop: 14, opacity: S.lin('c2', 12, 40)}}>→ multiplier 3</T>
        <div style={{position: 'absolute', left: 24, bottom: 24}}><Illus x={0} y={-30} t="bar shape: illustration" /></div>
      </Card>
      <Card i={2} at="c3" t="the same answer twice">
        <div style={{position: 'absolute', left: 0, top: 70, width: 540, height: 360, opacity: (1 - settle) * 0.55}}>
          <Fx w={540} h={360} effects={[fractalNoise({scale: 60, complexity: 4, evolution: S.f * 6, contrast: 1.4, seed: 3, amount: 1})]}>
            <div style={{position: 'absolute', inset: 0, background: '#888'}} />
          </Fx>
        </div>
        <div style={{position: 'relative', marginTop: 40}}>
          {[0, 1, 2].map(k => <T key={k} s={36} w={800} mono style={{marginTop: 14}} c={settle > 0.5 ? C.green : C.text}>{settle > 0.5 ? `run ${k + 1}: same count ✓` : jitter(k)}</T>)}
          <T s={22} w={700} c={C.dim} style={{marginTop: 18}}>{settle > 0.5 ? '(reset) before each check: 45 of 45 counts repeat' : 'checks sharing one session: the count depends on history'}</T>
        </div>
        <T s={28} w={800} c={C.green} style={{position: 'absolute', left: 24, bottom: 30, opacity: S.lin('reset', 12, 20)}}>→ a fresh context per check</T>
      </Card>
      <Src x={110} y={900}>the jittering counts are one query's values in a shared session, from the experiment's log</Src>
    </>
  );
};

// ---------------------------------------------------------------- S1304 What real crates taught
export const S1304: React.FC = () => {
  const S = useS();
  const n = Math.round(26 * S.ease('n1', 30, 70));
  const tear = S.ease('n2', 16, 20) * (1 - S.ease('fix', 16));
  const NOTE: React.FC<{i: number; at: string; rot: number; children?: React.ReactNode}> = ({i, at, rot, children}) => (
    <In at={at} x={110 + i * 570} y={270} w={530} h={420} from="down">
      <div style={{height: '100%', transform: `rotate(${rot}deg)`, borderRadius: 6, background: '#efe6cf', color: '#2a2540', padding: '30px 26px', boxSizing: 'border-box', boxShadow: '0 16px 30px rgba(0,0,0,0.45)', position: 'relative'}}>
        <div style={{position: 'absolute', left: 240, top: -12, width: 26, height: 26, borderRadius: 13, background: C.red}} />
        {children}
      </div>
    </In>
  );
  return (
    <>
      <H color={C.violet}>What real crates taught</H>
      <NOTE i={0} at="n1" rot={-2}>
        <T s={26} w={800} c="#2a2540">first real runs: nothing necessary</T>
        <T s={21} w={600} c="#4a4560" style={{marginTop: 10}}>every shrink check: unknown (incomplete quantifiers)</T>
        <T s={22} w={700} c="#2a2540" style={{marginTop: 18}}>now <span style={{fontFamily: MONO}}>incomplete</span> counts as necessary</T>
        <T s={64} w={800} mono c="#1f7a45" style={{marginTop: 18}}>{n}</T>
        <T s={20} w={600} c="#4a4560">necessary on one fixture (was 0)</T>
      </NOTE>
      <NOTE i={1} at="n2" rot={1.5}>
        <T s={26} w={800} c="#2a2540">every assert necessary for its own goal</T>
        <div style={{position: 'relative', marginTop: 30, display: 'flex', gap: 22, alignItems: 'center'}}>
          <div style={{position: 'relative', width: 60, height: 32}}><Switch x={0} y={2} on={S.on('n2', 10) && !S.on('fix') ? 0 : 1} /></div>
          <div style={{width: 260, height: 120, position: 'relative'}}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 10, background: rgba(SPEC, 0.25), border: `3px solid ${SPEC}`, clipPath: tear > 0.05 ? `polygon(0 0, ${100 - 30 * tear}% 0, 100% ${40 * tear}%, 100% 100%, 0 100%)` : undefined}} />
            <T s={22} w={800} mono c="#2a2540" style={{position: 'absolute', left: 16, top: 40}}>its goal</T>
          </div>
        </div>
        <T s={21} w={600} c="#4a4560" style={{marginTop: 18}}>switching it off also removed part of the goal: Verus's temporaries</T>
        <T s={22} w={700} c="#1f7a45" style={{marginTop: 10, opacity: S.lin('fix', 12)}}>now that part has no switch</T>
      </NOTE>
      <NOTE i={2} at="n3" rot={-1}>
        <T s={26} w={800} c="#2a2540">the labels changed a verdict</T>
        <T s={60} w={800} mono c="#2a2540" style={{marginTop: 24}}>229 vs 227</T>
        <T s={21} w={600} c="#4a4560" style={{marginTop: 8}}>queries proved: release vs with labels, on a kernel crate</T>
        <T s={22} w={700} c="#1f7a45" style={{marginTop: 16}}>so an unlabeled run decides</T>
      </NOTE>
      {S.on('spine') ? (
        <div style={{position: 'absolute', left: 110, top: 760, width: 1700}}>
          <div style={{display: 'flex', gap: 6}}>
            {Array.from({length: 28}, (_, i) => <div key={i} style={{width: 54, height: i >= 22 ? 64 : 44, borderRadius: '6px 6px 0 0', background: i >= 22 ? rgba(C.gold, 0.7) : rgba(C.blue, 0.55), opacity: S.lin('spine', 6, i * 2), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 16, fontWeight: 700, color: C.bg}}>{i + 1}</div>)}
          </div>
          <T s={22} w={600} c={C.dim} style={{marginTop: 12, opacity: S.lin('spine', 12, 50)}}>28 requirements; the last six added as features grew: editor, Cargo workspaces, parallel jobs, the fork helper, other crates' uses, replaceability</T>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S1401 Versions and edits
const HUNKS = [['vir/src/sst_to_air.rs', 5], ['vir/src/sst_to_air_func.rs', 5], ['air/src/var_to_const.rs', 3], ['air/src/context.rs', 1], ['rust_verify/src/verifier.rs', 1], ['vir/src/lib.rs', 1]] as const;
export const S1401: React.FC = () => {
  const S = useS();
  const wob = S.on('drift', 10) ? S.ease('drift', 30, 10) : 0;
  return (
    <>
      <H color={C.red}>Where it stops</H>
      {['Verus 0.2026.10.04.426d8b0', 'Verus 0.2026.12.05.6b7d896'].map((v, i) => (
        <In key={v} at="tags" d={i * 8} x={110 + i * 520} y={260} w={480} h={90} from="down">
          <div style={{height: '100%', borderRadius: 12, border: `2.5px solid ${C.blue}`, background: rgba(C.blue, 0.1), display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 20px'}}>
            <T s={24} w={800} mono>{v}</T><T s={20} w={600} c={C.dim}>Z3 4.16.0 · its own patch</T>
          </div>
        </In>
      ))}
      {HUNKS.map(([f, n], i) => (
        <In key={f} at="hunks" d={i * 5} x={110 + (i % 3) * 345} y={390 + Math.floor(i / 3) * 110} w={330} h={96} from="pop">
          <div style={{height: '100%', borderRadius: 10, background: rgba(C.panel2, 0.95), border: `2px solid ${rgba(C.line, 0.9)}`, padding: '10px 14px', boxSizing: 'border-box'}}>
            <T s={17} w={700} mono c={C.dim}>{f}</T>
            <div style={{display: 'flex', gap: 6, marginTop: 10}}>{Array.from({length: n}, (_, k) => <div key={k} style={{width: 22, height: 22, borderRadius: 4, background: C.red, opacity: S.lin('hunks', 6, i * 5 + k * 3)}} />)}</div>
          </div>
        </In>
      ))}
      <In at="hunks" d={40} x={110} y={620} w={1040}><T s={26} w={700}>two months upstream: <span style={{color: C.red}}>16 hunks</span> merged by hand, <span style={{color: C.amber}}>+4 fixes</span></T></In>
      {S.on('drift') ? (
        <div style={{position: 'absolute', left: 1220, top: 260, opacity: S.lin('drift', 10)}}>
          <Fx w={600} h={420} effects={[noiseDisplacement({center: [0.5, 0.5], radius: 0.9, strength: 26 * wob, seed: 4, grainSize: 10, feather: 0.3})]}>
            <div style={{position: 'absolute', inset: 0, color: C.text}}>
              <TutCard x={0} y={0} w={598} a={17} b={27} s={18} opts={{26: {bg: rgba(ST.unused, 0.35)}, 24: {bg: rgba(ST.necessary, 0.25)}, 21: {bg: rgba(ST.unused, 0.35)}}} />
            </div>
          </Fx>
          <T s={22} w={700} c={C.red} style={{marginTop: 430, width: 600}}>saved mid-run: the spans no longer fit the file</T>
        </div>
      ) : null}
      <In at="drift" d={30} x={110} y={760} w={1040}><T s={28} w={700}>Don't run it on a tree someone is editing: the whole report is wrong.</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S1402 What it can't see
export const S1402: React.FC = () => {
  const S = useS();
  const LANES = ['postcondition', 'assert', 'overflow', 'by (compute)', 'integer_ring', 'std #[derive] code'];
  const out = (i: number) => i >= 3;
  const p = S.ease('lanes', 30, 20);
  const j1 = S.ease('jars', 30), j2 = S.ease('jar2', 30);
  const Jar: React.FC<{x: number; t: string; n: number; fill: number; c: string; sub: string}> = ({x, t, n, fill, c, sub}) => (
    <div style={{position: 'absolute', left: x, top: 640, width: 300}}>
      <div style={{position: 'relative', width: 200, height: 220, margin: '0 auto', border: `4px solid ${C.slate}`, borderTop: 'none', borderRadius: '0 0 30px 30px', overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: `${fill * 90}%`, background: rgba(c, 0.7)}} />
        <T s={44} w={800} mono center style={{position: 'absolute', left: 0, right: 0, top: 80}}>{Math.round(n * fill)}</T>
      </div>
      <T s={22} w={800} c={c} center style={{marginTop: 10}}>{t}</T>
      <T s={18} w={600} c={C.dim} center>{sub}</T>
    </div>
  );
  return (
    <>
      <H color={C.red} sub="goals Verus proves without Z3 are not analyzed">What it can't see</H>
      <Fx w={1920} h={560} y={0} effects={[linearProgressivePixelate({start: [0.62, 0.5], end: [0.95, 0.5], startBlockSize: 1, endBlockSize: Math.max(1, 40 * p)})]}>
        <div style={{position: 'absolute', inset: 0, color: C.text}}>
          {LANES.map((l, i) => (
            <div key={l} style={{position: 'absolute', left: 110, top: 270 + i * 46, display: 'flex', alignItems: 'center', opacity: S.lin('lanes', 10, i * 3)}}>
              <T s={22} w={700} mono style={{width: 300}} c={out(i) ? C.amber : C.text}>{l}</T>
              <div style={{width: out(i) ? 1350 : 780, height: 16, borderRadius: 8, background: out(i) ? rgba(C.amber, 0.7) : rgba(Z3C, 0.7)}} />
            </div>
          ))}
        </div>
      </Fx>
      <In at="lanes" x={1210} y={260} w={220} h={160} from="pop"><Z3Box x={0} y={0} w={200} h={130} sub="verus-cov's view" /></In>
      {S.on('jars') ? <Jar x={300} t="no safety error" n={133} fill={j1} c={C.green} sub="133 deletions of safety-unused elements" /> : null}
      {S.on('jar2') ? <Jar x={800} t="safety error" n={22} fill={j2} c={C.red} sub="22 of 41 deletions of safety-necessary ones" /> : null}
      <In at="jars" d={10} x={1250} y={700} w={560}><T s={26} w={700}>where it answers, deleting the elements agrees with it</T><T s={20} w={600} c={C.dim} style={{marginTop: 8}}>one at a time, on a 20,000-line kernel crate and a 10,000-line crate of its logic</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S1501 Close
const SPEC_ST: Record<number, string> = {19: 'necessary', 21: 'unused', 24: 'necessary', 26: 'unused', 27: 'necessary'};
export const S1501: React.FC = () => {
  const S = useS();
  const s = 26, X = 560, Y = 220;
  const ls = [19, 21, 24, 26, 27];
  const opts: Record<number, any> = {};
  ls.forEach((l, i) => {
    const t0 = 20 + i * 26;
    const off = S.on('flip', t0);
    const back = S.on('flip', t0 + 14) && SPEC_ST[l] === 'necessary';
    opts[l] = {sw: off && !back ? 0 : 1, swMark: back ? ST.necessary : undefined, dim: off && !back ? 0.6 : 0};
  });
  return (
    <>
      <In at="back" x={0} y={0} w={1920} h={1080} from="fade"><TutCard x={X} y={Y} w={800} a={17} b={28} s={s} gutter opts={opts} /></In>
      <In at="title" x={0} y={850} w={1920}>
        <T s={88} w={800} center>Switch It Off</T>
        <T s={30} w={600} c={C.dim} center style={{marginTop: 6}}>switch it off · ask Z3 again · keep what it can't do without</T>
      </In>
    </>
  );
};
