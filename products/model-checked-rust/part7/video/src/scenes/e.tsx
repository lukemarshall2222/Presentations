// Part 4, fast and current: slides 7-16-1, 7-16-2, 7-17-1, 7-18-1, 7-19-1 and 7-19-2.
import React from 'react';
import {whiteNoise} from '@remotion/effects/white-noise';
import {vignette} from '@remotion/effects/vignette';
import {longShadows} from '@remotion/effects/long-shadows';
import {noiseDisplacement} from '@remotion/effects/noise-displacement';
import {C, FONT, MONO, rgba, useS, In, T, Svg} from '../kit';
import {Fx, Illus} from '../fx';
import {Pane, Txt, Legend, Cmd, Lk, Cap, mix, clamp01, interpolate, CL} from '../motifs';

// ---------------------------------------------------------------- 7-16-1 · benchcomp
const Sheet: React.FC<{t: string; c?: string}> = ({t, c = C.text}) => (
  <div style={{width: 200, height: 120, boxSizing: 'border-box', borderRadius: 8, background: '#f3efe6', padding: '10px 12px', boxShadow: '0 10px 26px rgba(0,0,0,0.5)'}}>
    <div style={{fontFamily: MONO, fontSize: 17, fontWeight: 700, color: '#2a2d35'}}>{t}</div>
    {[0, 1, 2, 3].map(i => <div key={i} style={{marginTop: 9, width: 60 + ((i * 47) % 100), height: 6, borderRadius: 3, background: '#c9c2b2'}} />)}
  </div>
);
export const S0401: React.FC = () => {
  const S = useS();
  const RY = 590, FY = [400, 780];
  const col = S.ease('collate', 22);
  return (
    <>
      <In at="q" x={100} y={130} from="left"><T s={44} w={800}>Did this change make Kani slower?</T></In>
      <In at="q" d={30} x={100} y={200} from="fade"><Cmd k="s" s={24}>benchcomp</Cmd></In>
      {/* the trunk and two worktrees */}
      <In at="trunk" x={100} y={RY - 50} w={220} h={100} from="fade">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 16, background: rgba(C.blue, 0.15), border: `3px solid ${C.blue}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 24, fontWeight: 800, color: C.text, textAlign: 'center'}}>Kani repository</div>
      </In>
      <Svg>
        {S.on('trunk') ? FY.map((y, i) => <path key={i} d={`M320,${RY} C 380,${RY} 380,${y} 440,${y}`} fill="none" stroke={C.blue} strokeWidth={5} strokeDasharray="400" strokeDashoffset={400 * (1 - S.ease('trunk', 18, 6))} />) : null}
      </Svg>
      {[['old', 'the last release tag'], ['new', 'HEAD: the change']].map(([n, sub], i) => (
        <In key={n} at="trunk" d={14 + i * 6} x={440} y={FY[i] - 80} w={330} h={170} from="left">
          <div style={{position: 'relative', width: '100%', height: '100%'}}>
            <div style={{position: 'absolute', left: 0, top: 0, width: 120, height: 30, borderRadius: '10px 10px 0 0', background: '#c9a24a'}} />
            <div style={{position: 'absolute', left: 0, top: 24, width: 330, height: 146, boxSizing: 'border-box', borderRadius: '0 12px 12px 12px', background: rgba('#c9a24a', 0.22), border: '3px solid #c9a24a', padding: '12px 16px', color: C.text}}>
              <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 700}}>{n}</div>
              <T s={21} w={600} c={C.dim}>{sub}</T>
              <T s={18} w={700} c={C.gold} style={{marginTop: 10}}>command · directory · env</T>
            </div>
          </div>
        </In>
      ))}
      {/* run: each worktree runs the suite and writes its results */}
      {FY.map((y, i) => {
        const p = S.ease('run', 18, i * 8);
        const x = mix(860, 1180, col), yy = mix(y - 60, RY - 60 + (i - 0.5) * 14, col);
        return S.on('run', i * 8) ? (
          <React.Fragment key={i}>
            <Svg><line x1={780} y1={y} x2={780 + 70 * p} y2={y} stroke={C.dim} strokeWidth={4} /></Svg>
            <div style={{position: 'absolute', left: 780, top: y - 104, opacity: p * (1 - col), fontFamily: MONO, fontSize: 17, color: C.dim}}>scripts/kani-perf.sh</div>
            <div style={{position: 'absolute', left: x, top: yy, opacity: p, transform: `rotate(${(i - 0.5) * 4 * (1 - col)}deg)`}}><Sheet t={`kani_${n2(i)}`} /></div>
          </React.Fragment>
        ) : null;
      })}
      {S.on('collate', 14) ? <div style={{position: 'absolute', left: 1180, top: RY - 60, opacity: S.lin('collate', 8, 14)}}><Sheet t="result.yaml" /></div> : null}
      <In at="collate" d={20} x={1180} y={RY + 76} from="fade"><T s={22} w={700} c={C.dim}>collate</T></In>
      {/* visualize: three outputs */}
      {[['dump_yaml', 'YAML'], ['dump_markdown_results_table', 'a table'], ['error_on_regression', 'exit code 1']].map(([t, sub], i) => (
        <React.Fragment key={t}>
          <Svg>{S.on('viz', i * 6) ? <path d={`M1380,${RY} C 1420,${RY} 1420,${400 + i * 190} 1460,${400 + i * 190}`} fill="none" stroke={C.teal} strokeWidth={4} strokeDasharray="300" strokeDashoffset={300 * (1 - S.ease('viz', 14, i * 6))} /> : null}</Svg>
          <In at="viz" d={8 + i * 6} x={1470} y={400 + i * 190 - 36} w={420} from="left">
            <div style={{fontFamily: MONO, fontSize: 21, color: C.text, background: '#0b0c10', border: `2px solid ${rgba(i === 2 ? C.red : C.teal, 0.7)}`, borderRadius: 10, padding: '6px 12px', whiteSpace: 'nowrap'}}>{t}</div>
            <T s={22} w={700} c={i === 2 ? C.red : C.dim} style={{marginTop: 4}}>{sub}</T>
          </In>
        </React.Fragment>
      ))}
      <Legend at={0} />
    </>
  );
};
const n2 = (i: number) => (i ? 'new' : 'old');

// ---------------------------------------------------------------- 7-16-2 · Measure the noise first
export const S0402: React.FC = () => {
  const S = useS();
  const AX = 200, AW = 1500, AY = 560, U = AW / 5;
  const xr = (r: number) => AX + r * U;
  const nz = S.on('noise') ? S.lin('noise', 16) * (1 - 0.5 * S.lin('lines', 20)) : 0;
  const t = S.on('noise') ? (S.f - S.at('noise')) : 0;
  const r = S.on('noise') ? 1.41 + 0.98 * Math.sin(t / 4.3) * Math.cos(t / 7.1) : 1;
  const band = S.lin('noise', 16, 26);
  const ex = S.ease('ex', 20);
  return (
    <>
      <In at="bar" x={100} y={130} from="left"><T s={44} w={800}>But what counts as slower?</T></In>
      <Svg>
        <line x1={AX} y1={AY} x2={AX + AW} y2={AY} stroke={C.line} strokeWidth={4} />
        {[0, 1, 2, 3, 4, 5].map(v => <g key={v}><line x1={xr(v)} y1={AY - 8} x2={xr(v)} y2={AY + 8} stroke={C.dim} strokeWidth={3} /><text x={xr(v)} y={AY + 42} fill={C.dim} fontFamily={MONO} fontSize={26} textAnchor="middle">{v}×</text></g>)}
        <text x={AX + AW} y={AY + 82} fill={C.dim} fontFamily={FONT} fontWeight={600} fontSize={22} textAnchor="end">new solver time ÷ old</text>
        {band > 0 ? <rect x={xr(0.41)} y={AY - 170} width={xr(2.41) - xr(0.41)} height={160} fill={rgba(C.slate, 0.12 * band)} stroke={rgba(C.slate, 0.5 * band)} strokeDasharray="6 6" /> : null}
      </Svg>
      {band > 0 ? <div style={{position: 'absolute', left: xr(0.41), top: AY - 352, width: xr(2.41) - xr(0.41), textAlign: 'center', opacity: band, fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.slate}}>same formula, run again: 0.41× to 2.41×</div> : null}
      {S.on('bar') ? (
        <Fx x={AX - 20} y={AY - 130} w={AW + 40} h={110} effects={nz > 0.02 ? [whiteNoise({amount: 0.7 * nz, seed: S.f % 60})] : []}>
          <div style={{position: 'absolute', left: 20, top: 30, width: (r * U) * S.ease('bar', 16), height: 54, borderRadius: 10, background: rgba(C.blue, 0.75)}} />
          <div style={{position: 'absolute', left: 30, top: 42, fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.bg}}>same formula</div>
        </Fx>
      ) : null}
      {/* the two thresholds */}
      {[[1.5, C.gold, 'slower if the formula changed: 1.5×'], [4, C.red, "slower if it didn't: 4×"]].map(([v, c, t], i) => S.on('lines', i * 10) ? (
        <React.Fragment key={i}>
          <div style={{position: 'absolute', left: xr(v as number) - 2, top: AY - 300 + 300 * (1 - S.ease('lines', 14, i * 10)), width: 4, height: 300 * S.ease('lines', 14, i * 10), background: c as string}} />
          <div style={{position: 'absolute', left: xr(v as number) + 12, top: AY - 300 + i * 0, opacity: S.lin('lines', 10, i * 10 + 8), fontFamily: FONT, fontSize: 24, fontWeight: 800, color: c as string, whiteSpace: 'nowrap'}}>{t}</div>
        </React.Fragment>
      ) : null)}
      {S.on('ex') ? <>
        <div style={{position: 'absolute', left: AX, top: AY + 110, width: 3 * U * ex, height: 50, borderRadius: 10, background: rgba(C.amber, 0.6), border: `3px solid ${C.amber}`, boxSizing: 'border-box'}} />
        <div style={{position: 'absolute', left: AX + 3 * U + 16, top: AY + 116, opacity: ex, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.amber, whiteSpace: 'nowrap'}}>3×, same formula: not called a slowdown</div>
      </> : null}
      <Cap at="ex" d={24} y={760} s={34}>measuring a solver means measuring its noise first</Cap>
      <In at="parser" x={1180} y={840} w={640} from="up">
        <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
          <T s={24} w={700} c={C.dim}>a parser prints YAML:</T>
          <div style={{fontFamily: MONO, fontSize: 22, color: C.text, background: '#111318', border: `2px solid ${C.line}`, borderRadius: 10, padding: '8px 14px', lineHeight: 1.4}}>metrics: …<br />benchmarks: …</div>
        </div>
      </In>
      <Legend at={0} />
    </>
  );
};

// ---------------------------------------------------------------- 7-17-1 · Where Kani's time goes: a flamegraph
type FB = [number, number, number, string, string];
const FLAME: FB[] = [
  [0, 0, 1, 'kani-compiler', C.slate],
  [1, 0, 0.17, 'MIR passes', C.teal], [1, 0.17, 0.4, 'reachability', C.teal], [1, 0.4, 1, 'codegen', C.orange],
  [2, 0.19, 0.36, 'collect items', C.teal], [2, 0.4, 0.74, 'codegen_function', C.orange], [2, 0.74, 0.9, 'codegen_ty', C.orange], [2, 0.9, 1, 'write', C.gold],
  [3, 0.42, 0.6, 'statement', C.gold], [3, 0.6, 0.72, 'rvalue', C.gold], [3, 0.76, 0.86, 'layout', C.gold],
  [4, 0.44, 0.56, 'place', C.gold],
];
export const S0403: React.FC = () => {
  const S = useS();
  const GX = 780, GY = 260, GW = 1040, GH = 440, BH = 62;
  const grow = (lvl: number) => S.ease('flame', 40, lvl * 10);
  const fv = S.on('focus') ? S.lin('focus', 16) : 0;
  const zoom = S.ease('focus', 26, 30);
  const sub0 = 0.4, sub1 = 1;
  const sx = mix(1, 1 / (sub1 - sub0), zoom), ox = mix(0, -sub0 * GW, zoom);
  return (
    <>
      <In at="recipe" x={100} y={130} from="left"><T s={44} w={800}>Where Kani's time goes</T></In>
      <Pane x={100} y={240} w={620} title="profiling · needs Kani's source" term at="recipe" s={20}>
        <Txt s={18} lines={['$ cargo build-dev --profile profiling', '$ cargo clean', '$ FLAMEGRAPH=compiler cargo kani', '$ samply load flamegraphs/….json.gz'].map(t => ({t, c: C.text}))} />
      </Pane>
      <In at="recipe" x={110} y={436} from="fade"><div style={{display: 'flex', alignItems: 'center', gap: 10}}><Lk k="s" s={24} /><T s={22} w={600} c={C.dim}>release speed, debug symbols kept</T></div></In>
      <Illus x={GX} y={GY - 50} t="for example" at="flame" />
      <In at="flame" x={GX + 180} y={GY - 50} from="fade"><T s={22} w={700} c={C.dim}>sampled 8000 times a second · width = share of time</T></In>
      {S.on('flame') ? (
        <Fx x={GX} y={GY} w={GW} h={GH} effects={fv > 0.01 ? [vignette({amount: 0.92 * fv, radius: mix(0.9, 0.42, fv), feather: 0.35, roundness: 0.6, center: [0.7, 0.62], color: '#05070f'} as any)] : []}>
          <div style={{position: 'absolute', inset: 0, transform: `translateX(${ox}px) scaleX(${sx})`, transformOrigin: '0 0'}}>
            {FLAME.map(([lvl, a, b, t, c], i) => {
              const g = grow(lvl);
              const w = (b - a) * GW * g;
              return (
                <div key={i} style={{position: 'absolute', left: a * GW, top: GH - (lvl + 1) * (BH + 4), width: Math.max(0, w - 3), height: BH, borderRadius: 6, background: rgba(c, 0.75), overflow: 'hidden', opacity: g > 0.01 ? 1 : 0}}>
                  <div style={{fontFamily: MONO, fontSize: 20, color: C.bg, fontWeight: 700, padding: '0 10px', lineHeight: `${BH}px`, whiteSpace: 'nowrap', transform: `scaleX(${1 / sx})`, transformOrigin: '0 0'}}>{t}</div>
                </div>
              );
            })}
            {/* sample dots landing */}
            {S.on('flame') && !S.on('focus') ? Array.from({length: 18}, (_, k) => {
              const ph = ((S.f - S.at('flame')) * 3 + k * 37) % 120;
              const x = ((k * 211) % 1000) / 1000 * GW;
              return <div key={k} style={{position: 'absolute', left: x, top: -20 + ph * 3, width: 8, height: 8, borderRadius: 99, background: C.text, opacity: ph < 100 ? 0.7 : 0}} />;
            }) : null}
          </div>
        </Fx>
      ) : null}
      <In at="focus" d={8} x={GX} y={GY + GH + 14} from="fade"><T s={24} w={700} c={C.gold}>focus on subtree only: codegen</T></In>
      {/* why two settings: two processes */}
      {S.on('lanes') ? (() => {
        const p = clamp01((S.f - S.at('lanes', 10)) / 40);
        const px = mix(130, 900, Math.min(1, p * 1.3));
        return <>
          <div style={{position: 'absolute', left: 100, top: 800, width: 1720, height: 64, borderRadius: 12, background: rgba(C.teal, 0.12), border: `2px solid ${C.teal}`, opacity: S.lin('lanes', 10)}}><div style={{fontFamily: MONO, fontSize: 24, color: C.teal, padding: '0 18px', lineHeight: '60px'}}>driver</div></div>
          <div style={{position: 'absolute', left: 960, top: 892, width: 860, height: 64, borderRadius: 12, background: rgba(C.orange, 0.12), border: `2px solid ${C.orange}`, opacity: S.lin('lanes', 10, 6)}}><div style={{fontFamily: MONO, fontSize: 24, color: C.orange, padding: '0 18px', lineHeight: '60px'}}>compiler (a separate process)</div></div>
          <Svg><path d="M940,864 V 924 H 958" fill="none" stroke={C.dim} strokeWidth={4} strokeDasharray="8 8" opacity={S.lin('lanes', 10, 6)} /></Svg>
          <div style={{position: 'absolute', left: px, top: 812, width: 40, height: 40, borderRadius: 99, background: C.gold, border: `3px solid ${C.bg}`, opacity: S.lin('lanes', 10, 10)}} />
          {p > 0.8 ? <div style={{position: 'absolute', left: 980, top: 822, opacity: S.lin('lanes', 10, 44), fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.gold}}>the profiler can't follow it across</div> : null}
        </>;
      })() : null}
      <Legend at={0} />
    </>
  );
};

// ---------------------------------------------------------------- 7-18-1 · Built on the Rust compiler: the long shadow
export const S0404: React.FC = () => {
  const S = useS();
  const sh = S.ease('shadow', 30);
  return (
    <>
      <In at="slab" x={100} y={130} from="left"><T s={44} w={800}>Built on the Rust compiler</T></In>
      {/* Kani's block sits beside the tower; the tower's shadow falls across it */}
      <In at="slab" d={14} x={940} y={560} w={260} h={120} from="up">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 14, background: rgba(C.teal, 0.3), border: `3px solid ${C.teal}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 34, fontWeight: 800, color: C.text}}>Kani</div>
      </In>
      <Svg>{S.on('slab', 20) ? <path d="M940,620 H 820" stroke={C.teal} strokeWidth={5} strokeDasharray="10 8" opacity={S.lin('slab', 10, 20)} /> : null}</Svg>
      <In at="slab" d={22} x={760} y={728} w={200} from="fade"><T s={20} w={700} c={C.teal} center>uses its crates</T></In>
      <Fx x={0} y={200} w={1920} h={520} effects={sh > 0.02 ? [longShadows({length: 640 * sh, angle: 8, color: '#04070f', opacity: 0.48 * sh})] : []}>
        {S.on('slab') ? <div style={{position: 'absolute', left: 300, top: 60, width: 500, height: 420, boxSizing: 'border-box', borderRadius: 18, background: '#4a5160', border: `4px solid ${C.slate}`, padding: 26, opacity: S.lin('slab', 12)}}>
          <T s={40} w={800}>the Rust compiler</T>
          <T s={24} w={600} c={'#d7dbe3'} style={{marginTop: 8}}>its own crates: rustc_middle, rustc_public, …</T>
          <T s={22} w={600} c={'#d7dbe3'} style={{marginTop: 8}}>not published on crates.io</T>
        </div> : null}
      </Fx>
      <In at="shadow" d={10} x={300} y={710} w={600} from="up">
        <div style={{display: 'inline-block', fontFamily: MONO, fontSize: 24, color: C.text, background: '#0b0c10', border: `2px solid ${C.gold}`, borderRadius: 10, padding: '8px 14px'}}>channel = "nightly-2026-11-23"</div>
        <T s={20} w={600} c={C.dim} style={{marginTop: 6}}>rust-toolchain.toml, at the commit read</T>
      </In>
      {[['t1', 'your editor needs pointing at it', 'rustc.source = "discover"\nrustc_private = true'], ['t2', 'a debugger has to attach', 'CodeLLDB: attach to the running Kani'], ['t3', 'sometimes, your own compiler', 'stage 2 build → rustup toolchain link\n→ rustup override set']].map(([k, t, sub], i) => (
        <In key={k} at={k} x={100 + i * 580} y={830} w={540} from="up">
          <div style={{boxSizing: 'border-box', width: 540, borderRadius: 16, background: C.panel, border: `2px solid ${C.slate}`, padding: '14px 18px', color: C.text}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 10}}><Lk k="s" s={22} /><T s={26} w={800}>{t}</T></div>
            <div style={{fontFamily: MONO, fontSize: 17, color: C.dim, marginTop: 6, whiteSpace: 'pre'}}>{sub}</div>
          </div>
        </In>
      ))}
      <Legend at={0} />
    </>
  );
};

// ---------------------------------------------------------------- 7-19-1 · StableMIR: a stable door
export const S0405: React.FC = () => {
  const S = useS();
  const WX = 820, WY = 220, WW = 1000, WH = 680;
  const D1 = {x: 900, y: 380, w: 360, h: 520}, D2 = {x: 1380, y: 380, w: 360, h: 520};
  const tick = Math.max(0, Math.floor((S.f - S.at('wall')) / 24));
  const last = Math.max(0, Math.floor((S.dur - S.at('wall')) / 24));
  // the date ticks forward and lands on the pinned nightly at the end of the scene
  const date = new Date(Date.UTC(2026, 10, 23 - last + tick)).toISOString().slice(0, 10);
  const wob = S.on('wall') ? 0.7 + 0.3 * Math.sin(S.f / 7) : 0;
  const wp = S.ease('wires', 22);
  const door = (d: typeof D1, t: string, c: string, labels: string[]) => (
    <div style={{position: 'absolute', left: 0, top: 0, width: d.w, height: d.h, boxSizing: 'border-box', borderRadius: '180px 180px 8px 8px', background: rgba(c, 0.16), border: `5px solid ${c}`, color: C.text, padding: '110px 26px 0'}}>
      <T s={30} w={800} center>{t}</T>
      {labels.map(l => <div key={l} style={{fontFamily: MONO, fontSize: 24, color: C.text, textAlign: 'center', marginTop: 18}}>{l}</div>)}
    </div>
  );
  return (
    <>
      <In at="wall" x={100} y={130} from="left"><T s={44} w={800}>Two doors into the compiler</T></In>
      <In at="wall" x={WX} y={WY} w={WW} h={WH} from="fade"><div style={{width: '100%', height: '100%', borderRadius: 20, background: `repeating-linear-gradient(0deg, #2b303a 0 58px, #262a33 58px 62px)`, border: `3px solid ${C.line}`}} /></In>
      <In at="wall" d={8} x={D1.x} y={D1.y - 80} w={D1.w} from="fade"><T s={24} w={700} c={C.amber} center mono>nightly-{date.slice(0, 4)}-{date.slice(5, 7)}-{date.slice(8)}</T></In>
      {S.on('wall', 6) ? (
        <Fx x={D1.x} y={D1.y} w={D1.w} h={D1.h} style={{opacity: S.lin('wall', 10, 6)}} effects={wob > 0.02 ? [noiseDisplacement({center: [0.5, 0.5], radius: 0.95, strength: 18 * wob, seed: tick, grainSize: 14, passes: 4})] : []}>
          {door(D1, 'internal API', C.slate, ['TyCtxt', 'DefId', 'instance_mir(…)'])}
        </Fx>
      ) : null}
      <In at="doors" x={D2.x} y={D2.y} w={D2.w} h={D2.h} from="pop">{door(D2, 'StableMIR', C.teal, ['rustc_public', 'Instance::body', 'FnDef · StaticDef'])}</In>
      <In at="doors" d={10} x={D2.x} y={D2.y - 80} w={D2.w} from="fade"><T s={24} w={700} c={C.teal} center>stable, public</T></In>
      <In at="wall" d={4} x={120} y={560} w={300} h={130} from="left">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 16, background: rgba(C.teal, 0.25), border: `3px solid ${C.teal}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 38, fontWeight: 800, color: C.text}}>Kani</div>
      </In>
      <Svg>
        {S.on('wires') ? <>
          <path d={`M420,610 C 620,610 700,${D1.y + 260} ${D1.x},${D1.y + 260}`} fill="none" stroke={C.slate} strokeWidth={6} strokeDasharray="800" strokeDashoffset={800 * (1 - wp)} />
          <path d={`M420,640 C 700,640 900,${D2.y + 470} ${D2.x},${D2.y + 380}`} fill="none" stroke={C.teal} strokeWidth={6} strokeDasharray="1300" strokeDashoffset={1300 * (1 - wp)} />
        </> : null}
      </Svg>
      <In at="wires" d={16} x={560} y={540} from="fade"><T s={24} w={800} c={C.slate}>48 files</T></In>
      <In at="wires" d={22} x={720} y={790} from="fade"><T s={24} w={800} c={C.teal}>62 files</T></In>
      <In at="wires" d={30} x={100} y={930} w={1720} from="up"><T s={24} w={600} c={C.dim}>source files in Kani's compiler that use each, at the commit read: both, side by side</T></In>
      <Legend at={0} />
    </>
  );
};

// ---------------------------------------------------------------- 7-19-2 · What changes
const morph = (a: string, b: string, p: number) => {
  const n = Math.round(b.length * p);
  return b.slice(0, n) + a.slice(Math.round(a.length * p));
};
export const S0406: React.FC = () => {
  const S = useS();
  const RX = 120, NX = 1000;
  const row = (y: number, k: string, label: string, child: React.ReactNode) => (
    <In at={k} x={RX} y={y} w={1700} from="left">
      <T s={22} w={700} c={C.dim}>{label}</T>
      <div style={{position: 'relative', height: 80, marginTop: 6}}>{child}</div>
    </In>
  );
  const p1 = S.ease('r1', 30, 10);
  const p3 = S.ease('r3', 20, 10), c3 = S.ease('r3', 18, 40);
  return (
    <>
      <In at={0} x={100} y={130} from="left"><T s={44} w={800}>What changes</T></In>
      {row(210, 'r1', 'methods live on the thing they describe', <>
        <div style={{position: 'absolute', left: 0, top: 0, fontFamily: MONO, fontSize: 38, color: C.text, whiteSpace: 'pre'}}>{morph('tcx.instance_mir(instance)', 'instance.body()', p1)}</div>
        <div style={{position: 'absolute', left: NX, top: 6, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.teal, opacity: p1}}>Instance::body: already monomorphised</div>
      </>)}
      {row(360, 'r2', 'one ID for everything becomes a type per kind', <>
        {['DefId', 'FnDef', 'StaticDef', '…'].map((t, i) => {
          const p = S.ease('r2', 20, 10 + i * 4);
          const x = i === 0 ? 0 : mix(0, (i - 1) * 260 + 300, p);
          return <div key={t} style={{position: 'absolute', left: x, top: 0, opacity: i === 0 ? 1 - 0.6 * S.lin('r2', 10, 10) : p, fontFamily: MONO, fontSize: 34, color: i === 0 ? C.slate : C.teal, border: `2px solid ${i === 0 ? C.slate : C.teal}`, borderRadius: 10, padding: '4px 14px', background: rgba(i === 0 ? C.slate : C.teal, 0.12)}}>{t}</div>;
        })}
      </>)}
      {row(510, 'r3', 'a type is an ID; ask for its details, and keep them', <>
        <div style={{position: 'absolute', left: 0, top: 4, fontFamily: MONO, fontSize: 34, color: C.text, border: `2px solid ${C.violet}`, borderRadius: 10, padding: '4px 14px'}}>Ty</div>
        <Svg style={{left: 0, top: 0}}><line x1={100} y1={36} x2={100 + 160 * p3} y2={36} stroke={C.violet} strokeWidth={4} /></Svg>
        <div style={{position: 'absolute', left: mix(140, 300, p3), top: mix(4, 4, c3) + 0, transform: `scale(${0.4 + 0.6 * p3})`, transformOrigin: 'left center', opacity: p3, fontFamily: MONO, fontSize: 24, color: C.text, background: C.panel2, border: `2px solid ${C.violet}`, borderRadius: 10, padding: '6px 14px', whiteSpace: 'nowrap'}}>Ty::kind() ⇒ TyKind {'{ … }'} <span style={{color: C.dim}}>· not cached</span></div>
        <div style={{position: 'absolute', left: NX, top: 0, opacity: S.lin('r3', 10, 36), width: 300, height: 70, boxSizing: 'border-box', borderRadius: 12, border: `3px dashed ${C.gold}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 24, fontWeight: 800, color: C.gold, background: rgba(C.gold, 0.12 * c3)}}>your cache: keep it</div>
      </>)}
      <In at="bridge" x={RX} y={680} w={1700} from="up">
        <div style={{display: 'flex', alignItems: 'center', gap: 22, fontFamily: MONO, fontSize: 26, color: C.text}}>
          <span>rustc_internal::internal()</span><span style={{color: C.gold, fontSize: 34}}>⇄</span><span>rustc_internal::stable()</span>
          <span style={{marginLeft: 50, display: 'inline-flex', alignItems: 'center', gap: 10, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.dim}}>
            <svg width={34} height={34}><path d="M6,28 L8,20 L24,4 L30,10 L14,26 Z" fill="none" stroke={C.dim} strokeWidth={3} /><line x1={2} y1={32} x2={32} y2={2} stroke={C.red} strokeWidth={3} /></svg>
            read-only
          </span>
        </div>
      </In>
      <In at="names" x={RX} y={790} w={1700} from="up">
        <div style={{fontFamily: MONO, fontSize: 25, color: C.text, lineHeight: 1.6, whiteSpace: 'pre'}}>
          <div><span style={{color: C.dim}}>codegen/typ.rs        </span>pub fn codegen_ty(&amp;mut self, ty: Ty&lt;'tcx&gt;) -&gt; Type</div>
          <div><span style={{color: C.dim}}>codegen/ty_stable.rs  </span>pub fn codegen_ty<span style={{color: C.teal, fontWeight: 700, background: rgba(C.teal, 0.2 * S.lin('names', 10, 14))}}>_stable</span>(&amp;mut self, ty: Ty) -&gt; Type</div>
        </div>
      </In>
      <Legend at={0} />
    </>
  );
};
