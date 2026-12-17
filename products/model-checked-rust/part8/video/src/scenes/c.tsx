// Part 2, what gets modelled: slides 8-8-1, 8-9-1, 8-9-2, 8-10-1, 8-11-1 and 8-11-2.
import React from 'react';
import {contrast} from '@remotion/effects/contrast';
import {gridlines} from '@remotion/effects/gridlines';
import {C, FONT, MONO, rgba, useS, In, T, Svg, Ring} from '../kit';
import {Stamp} from '../kani';
import {Fx, Illus} from '../fx';
import {Src, Pane, Txt, Cap, geo, ly, mix, clamp01} from '../motifs';
import {SIN, TRACK, Dock} from '../motifs8';

// ---------------------------------------------------------------- 8-8-1 · The other conditions: a scroll
const CLAUSES = [
  ['the checker itself', 'CBMC: pinned to one version, regression-tested, still software'],
  ['the bound', 'trust SUCCESSFUL only if every unwinding assertion passed'],
  ['the object count', 'pointers can name 2^16 objects by default (--object-bits)'],
  ['function pointers', 'sound but noisy; the unstable precise mode can be unsound'],
  ['a few standard-library models', "Kani's own derived-Debug helpers, each an assumption"],
];
export const S0201: React.FC = () => {
  const S = useS();
  const keys = ['c1', 'c2', 'c3', 'c4', 'c5'];
  const open = S.ease('scroll', 40);
  const H = 700 * open;
  return (
    <>
      <In at="scroll" x={100} y={130} from="left"><T s={44} w={800}>A few more conditions</T></In>
      <div style={{position: 'absolute', left: 300, top: 210, width: 1240, height: H, background: 'linear-gradient(180deg, #efe6cf, #e6dbbd)', boxShadow: '0 20px 50px rgba(0,0,0,0.5)', overflow: 'hidden'}}>
        {CLAUSES.map(([t, sub], i) => S.on(keys[i]) ? (
          <div key={t} style={{position: 'absolute', left: 50, top: 40 + i * 130, width: 1140, opacity: S.lin(keys[i], 12)}}>
            <div style={{fontFamily: FONT, fontSize: 34, fontWeight: 800, color: '#2a2d35'}}><span style={{fontFamily: MONO, color: '#8a6a2a', marginRight: 18}}>{i + 1}.</span>{t}</div>
            <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 500, color: '#4a4232', marginTop: 4, marginLeft: 46}}>{sub}</div>
          </div>
        ) : null)}
        {S.on('c2', 20) ? (
          <div style={{position: 'absolute', left: 880, top: 160, width: 300, padding: 10, background: '#16181d', borderRadius: 8, opacity: S.lin('c2', 12, 20)}}>
            <div style={{height: 8, borderRadius: 2, background: C.red, marginBottom: 4}} />
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(17, 1fr)', gap: 3}}>{Array.from({length: 51}, (_, k) => <div key={k} style={{height: 6, borderRadius: 1, background: C.amber}} />)}</div>
            <div style={{fontFamily: MONO, fontSize: 15, color: C.dim, marginTop: 6}}>1 failed (51 undetermined)</div>
          </div>
        ) : null}
      </div>
      {/* the roller */}
      <div style={{position: 'absolute', left: 280, top: 196 + H, width: 1280, height: 30, borderRadius: 15, background: 'linear-gradient(180deg, #a68552, #6b4a2e)', boxShadow: '0 6px 14px rgba(0,0,0,0.5)'}} />
      <div style={{position: 'absolute', left: 280, top: 190, width: 1280, height: 26, borderRadius: 13, background: 'linear-gradient(180deg, #a68552, #6b4a2e)'}} />
      <Dock n={1} add="c2" d={40} />
    </>
  );
};

// ---------------------------------------------------------------- the number line for sin (8-9-1, 8-9-2)
const NX = 300, NW = 1200, NY = 640;
const nx = (v: number) => NX + ((v + 1) / 2) * NW;
const Axis: React.FC = () => (
  <Svg>
    <line x1={NX} y1={NY} x2={NX + NW} y2={NY} stroke={C.line} strokeWidth={5} />
    {[-1, -0.5, 0, 0.5, 1].map(v => <g key={v}><line x1={nx(v)} y1={NY - 12} x2={nx(v)} y2={NY + 12} stroke={C.dim} strokeWidth={3} /><text x={nx(v)} y={NY + 50} fill={C.dim} fontFamily={MONO} fontSize={26} textAnchor="middle">{v}</text></g>)}
    <line x1={nx(0.8)} y1={NY - 70} x2={nx(0.8)} y2={NY + 14} stroke={C.gold} strokeWidth={5} />
    <text x={nx(0.8) - 10} y={NY - 82} fill={C.gold} fontFamily={MONO} fontSize={26} textAnchor="end">0.8</text>
  </Svg>
);

// ---------------------------------------------------------------- 8-9-1 · Pause beat 2
export const S0202: React.FC = () => {
  const S = useS();
  return (
    <>
      <Src x={100} y={200} w={1100} s={26} title="sin1.rs · for example" lines={SIN} at="line" />
      <In at="line" d={20} x={0} y={0} from="fade"><Axis /></In>
      {S.on('run') ? <div style={{position: 'absolute', left: nx(0.8414709848) - 13, top: NY - 13, width: 26, height: 26, borderRadius: 99, background: C.text, opacity: S.lin('run', 10), boxShadow: `0 0 14px ${C.text}`}} /> : null}
      <In at="run" d={6} x={nx(0.84) - 240} y={NY + 80} w={480} from="up">
        <div style={{textAlign: 'center'}}><span style={{fontFamily: MONO, fontSize: 24, color: C.text, background: '#0b0c10', border: `2px solid ${C.line}`, borderRadius: 8, padding: '4px 12px'}}>0.8414709848078965</span></div>
        <T s={22} w={600} c={C.dim} center style={{marginTop: 8}}>run natively</T>
      </In>
      <In at="q" x={1230} y={210} w={440} from="fade"><T s={36} w={800} lh={1.2}>True when you run it.</T><T s={32} w={600} c={C.dim} style={{marginTop: 6}}>What does Kani say?</T></In>
      <Ring x={1760} y={250} />
      <Dock n={2} />
    </>
  );
};

// ---------------------------------------------------------------- 8-9-2 · Sound, but imprecise (contrast)
export const S0203: React.FC = () => {
  const S = useS();
  const sm = S.ease('smear', 30);
  const ct = mix(1, 0.3, S.ease('smear', 30, 10));
  const dot = S.sp('dot');
  // the magnified inset around 0.84
  const IX = 200, IW = 900, IY = 920, lo = 0.8395, hi = 0.8435;
  const ix = (v: number) => IX + ((v - lo) / (hi - lo)) * IW;
  const stub = S.ease('stub', 18);
  const trap = S.lin('trap', 12);
  return (
    <>
      <In at="smear" x={100} y={170} from="fade"><span style={{fontFamily: MONO, fontSize: 30, color: C.text}}>assert!(x.sin() &gt; 0.8);   <span style={{color: C.dim}}>// x = 1.0</span></span></In>
      <Stamp x={1180} y={180} ok={false} at="smear" d={6} s={30} sum=" ** 1 of 1 failed" />
      <Fx x={NX - 100} y={NY - 140} w={NW + 200} h={240} effects={[contrast({amount: ct})]}>
        <div style={{position: 'absolute', left: 100 + ((0.8414 + 1) / 2) * NW * (1 - sm), top: 120, width: Math.max(26, NW * sm), height: 40, borderRadius: 20, background: rgba(C.violet, 0.75), transform: 'translateY(-50%)'}} />
      </Fx>
      <Axis />
      <In at="smear" d={20} x={NX} y={NY + 74} w={NW} from="fade"><T s={24} w={700} c={C.violet} center>to Kani: sin(x) is any value in [-1, 1], except sin(0) = 0</T></In>
      {S.on('dot') ? <div style={{position: 'absolute', left: nx(0.5) - 16, top: NY - 16 - (1 - dot) * 80, width: 32, height: 32, borderRadius: 99, background: C.red, boxShadow: `0 0 16px ${C.red}`}} /> : null}
      <In at="dot" d={8} x={nx(0.5) - 200} y={NY - 110} w={240} from="fade"><T s={24} w={800} c={C.red} center>0.5: one of those</T></In>
      <In at="dot" d={30} x={100} y={770} w={800} from="up"><T s={28} w={800} c={C.green}>sound: the real answer is in the band</T></In>
      <In at="dot" d={50} x={960} y={770} w={800} from="up"><T s={28} w={800} c={C.amber}>imprecise: so are wrong ones</T></In>
      {/* the stub and its trap, magnified */}
      <In at="stub" x={IX} y={IY - 80} from="fade"><T s={22} w={700} c={C.dim}>magnified around 0.84 · platforms for example</T></In>
      {S.on('stub') ? <Svg>
        <line x1={IX} y1={IY} x2={IX + IW} y2={IY} stroke={C.line} strokeWidth={4} />
        <rect x={ix(0.8411)} y={IY - 16} width={(ix(0.8418) - ix(0.8411)) * stub} height={32} rx={6} fill={rgba(C.gold, 0.5)} stroke={C.gold} strokeWidth={3} />
        <text x={ix(0.8411)} y={IY + 48} fill={C.gold} fontFamily={FONT} fontWeight={800} fontSize={24}>stub</text>
        {trap > 0 ? [0.84141, 0.84152, 0.84205].map((v, i) => <line key={i} x1={ix(v)} y1={IY - 36} x2={ix(v)} y2={IY + 20} stroke={i === 2 ? C.red : C.text} strokeWidth={4} opacity={trap} />) : null}
        {trap > 0 ? <text x={ix(0.84205) + 14} y={IY - 18} fill={C.red} fontFamily={FONT} fontWeight={800} fontSize={24} opacity={trap}>too tight is unsound</text> : null}
      </Svg> : null}
      <In at="sqrt" x={1200} y={840} w={460} from="up"><T s={24} w={700} c={C.dim}><span style={{fontFamily: MONO, color: C.text}}>sqrt</span>: exact in 0.68 (2.0.sqrt() proved between 1.414 and 1.415)</T></In>
      <Dock n={2} add="sqrt" d={30} />
    </>
  );
};

// ---------------------------------------------------------------- 8-10-1 · How much of Rust Kani covers (gridlines)
const FEAT: [string, string][] = [["Macros By Example", "Y"], ["Procedural Macros", "Y"], ["Crates and source files", "Y"], ["Conditional compilation", "Y"], ["Modules", "Y"], ["Extern crates", "Y"], ["Use declarations", "Y"], ["Functions", "Y"], ["Type aliases", "Y"], ["Structs", "Y"], ["Enumerations", "Y"], ["Unions", "Y"], ["Constant items", "Y"], ["Static items", "Y"], ["Traits", "Y"], ["Implementations", "Y"], ["External blocks", "Y"], ["Generic parameters", "Y"], ["Associated Items", "Y"], ["Attributes", "Y"], ["Statements", "Y"], ["Literal expressions", "Y"], ["Path expressions", "Y"], ["Block expressions", "Y"], ["Operator expressions", "Y"], ["Grouped expressions", "Y"], ["Array and index", "Y"], ["Tuple and index", "Y"], ["Struct expressions", "Y"], ["Call expressions", "Y"], ["Method calls", "Y"], ["Field access", "Y"], ["Closure expressions", "Y"], ["Loop expressions", "Y"], ["Range expressions", "Y"], ["If and if let", "Y"], ["Match expressions", "Y"], ["Return expressions", "Y"], ["Await expressions", "N"], ["Patterns", "P"], ["Boolean type", "Y"], ["Numeric types", "Y"], ["Textual types", "Y"], ["Never type", "Y"], ["Tuple types", "Y"], ["Array types", "Y"], ["Slice types", "Y"], ["Struct types", "Y"], ["Enumerated types", "Y"], ["Union types", "Y"], ["Function item types", "Y"], ["Closure types", "P"], ["Pointer types", "P"], ["Function pointer types", "P"], ["Trait object types", "P"], ["Impl trait type", "P"], ["Type parameters", "P"], ["Inferred type", "P"], ["Dynamically sized types", "P"], ["Type layout", "Y"], ["Interior mutability", "Y"], ["Subtyping and variance", "Y"], ["Trait and lifetime bounds", "Y"], ["Type coercions", "P"], ["Destructors", "P"], ["Lifetime elision", "Y"], ["Special types and traits", "P"], ["Linkage", "Y"], ["Unsafe functions", "Y"], ["Unsafe blocks", "Y"], ["Behavior considered undefined", "P"]];
const UBROWS: [string, string, boolean][] = [['data races', 'N', false], ['dangling raw pointers', 'Y', false], ['unaligned raw pointers', 'N', true], ['pointer aliasing', 'N', false], ['mutating immutable data', 'N', false], ['UB via intrinsics', 'P', false], ['unsupported platform features', 'N', false], ['invalid values', 'N', true]];
const RC = (r: string) => (r === 'Y' ? C.green : r === 'P' ? C.amber : C.red);
export const S0204: React.FC = () => {
  const S = useS();
  const GX = 140, GY = 240, TW = 130, TH = 58, COLS = 12;
  const zoom = S.ease('amber', 30);
  const zx = GX + 8 * TW, zy = GY + 5 * (TH + 8);
  const fl = S.ease('ub', 20, 30);
  return (
    <>
      <Fx x={GX - 20} y={GY - 20} w={COLS * TW + 40} h={6 * (TH + 8) + 40} style={{opacity: S.lin('grid', 14)}} effects={[gridlines({gridSize: 33, lineWidth: 1.5, lineColor: rgba(C.slate, 0.35), backgroundColor: 'transparent'} as any)]}><div /></Fx>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${1 + 0.1 * zoom})`, transformOrigin: `${zx}px ${zy}px`}}>
        {FEAT.map(([t, r], i) => {
          const p = S.lin('tiles', 6, Math.floor(i * 0.9));
          const amberFocus = zoom > 0 && r !== 'P' ? 1 - 0.6 * zoom : 1;
          return (
            <div key={t} style={{position: 'absolute', left: GX + (i % COLS) * TW, top: GY + Math.floor(i / COLS) * (TH + 8), width: TW - 8, height: TH, boxSizing: 'border-box', borderRadius: 8, background: rgba(RC(r), 0.22), border: `2px solid ${rgba(RC(r), 0.85)}`, opacity: p * amberFocus, transform: `rotateX(${(1 - p) * 90}deg)`, fontFamily: FONT, fontSize: 13.5, fontWeight: 700, color: C.text, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', lineHeight: 1.1, padding: '0 4px'}}>{t}</div>
          );
        })}
      </div>
      <In at="grid" x={100} y={130} from="left"><T s={44} w={800}>How much of Rust Kani covers</T></In>
      <In at="tiles" d={70} x={GX} y={GY + 6 * (TH + 8) + 30} from="fade"><T s={26} w={700}><span style={{color: C.green}}>57 yes</span> · <span style={{color: C.amber}}>13 partly</span> · <span style={{color: C.red}}>1 no (await)</span></T></In>
      <In at="amber" d={20} x={1300} y={150} w={520} from="fade"><div style={{border: `3px solid ${C.amber}`, borderRadius: 12, padding: '8px 16px', fontFamily: FONT, fontSize: 26, fontWeight: 800, color: C.amber, background: rgba(C.bg, 0.9)}}>supported, with known gaps</div></In>
      {/* the UB rows */}
      {UBROWS.map(([t, r, fix], i) => {
        const p = S.lin('ub', 8, i * 3);
        const better = fix ? fl : 0;
        const col = better > 0.5 ? C.green : RC(r);
        return (
          <div key={t} style={{position: 'absolute', left: GX + (i % 4) * 380, top: 770 + Math.floor(i / 4) * 70, width: 360, height: 56, boxSizing: 'border-box', borderRadius: 8, opacity: p, transform: `rotateY(${better > 0 && better < 1 ? 180 * better : 0}deg)`, background: rgba(RC(r), 0.18), border: `${better > 0.5 ? 4 : 2}px solid ${col}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 14px', fontFamily: FONT, fontSize: 20, fontWeight: 700, color: C.text}}>
            <span>{t}</span>{better > 0.5 ? <span style={{fontSize: 16, color: C.green}}>0.68 does better</span> : null}
          </div>
        );
      })}
      <Dock n={3} />
    </>
  );
};

// ---------------------------------------------------------------- 8-11-1 · Pause beat 3
export const S0205: React.FC = () => {
  const S = useS();
  const s = 26, g = geo(s, true), X = 100, Y = 200;
  return (
    <>
      <Src x={X} y={Y} w={960} s={s} title="trackcaller.rs · for example" lines={TRACK} at="code" />
      <In at="code" d={30} x={X + g.padL + 31 * g.cw} y={Y + ly(s, 4) - 64} from="pop">
        <div style={{background: C.panel2, border: `3px solid ${C.blue}`, borderRadius: 18, padding: '8px 16px', fontFamily: FONT, fontSize: 26, fontWeight: 800, color: C.text}}>who called me?</div>
      </In>
      <Svg>{S.on('code', 40) ? <path d={`M${X + g.padL + 30 * g.cw},${Y + ly(s, 4) + g.lh / 2} C ${X + 960 + 80},${Y + ly(s, 6)} ${X + 960 + 60},${Y + ly(s, 9) + g.lh / 2} ${X + g.padL + 22 * g.cw},${Y + ly(s, 9) + g.lh / 2}`} fill="none" stroke={C.blue} strokeWidth={4} strokeDasharray="10 8" opacity={S.lin('code', 12, 40)} /> : null}</Svg>
      <In at="q" x={1180} y={420} w={520} from="fade"><T s={36} w={800} lh={1.2}>It just asks for a line number.</T><T s={34} w={600} c={C.dim} style={{marginTop: 8}}>Will it verify?</T></In>
      <Ring x={1760} y={250} />
      <Dock n={3} />
    </>
  );
};

// ---------------------------------------------------------------- 8-11-2 · Unsupported, but only if reached
export const S0206: React.FC = () => {
  const S = useS();
  const rows = ["Location::<'_>::caller.unsupported_construct.1", 'caller_location.assertion.1', ...[1, 2, 3, 4, 5, 6].map(k => `Location::<'_>::line.pointer_dereference.${k}`)];
  const wall = S.ease('rule', 20, 20);
  return (
    <>
      <In at="red" x={100} y={130} from="left"><T s={44} w={800}>Unsupported, but only if reached</T></In>
      <Pane x={100} y={220} w={900} title="kani trackcaller.rs · cut" term at="red" s={20}>
        {rows.map((t, i) => {
          const on = i === 0 ? S.lin('red', 10) : S.lin('stain', 8, (i - 1) * 4);
          const c = i === 0 ? C.red : C.amber;
          return <div key={i} style={{display: 'flex', alignItems: 'center', gap: 12, height: 34, opacity: i === 0 ? on : 0.3 + 0.7 * on}}>
            <div style={{width: 16, height: 16, borderRadius: 4, background: on > 0.5 ? c : '#3a404d'}} />
            <span style={{fontFamily: MONO, fontSize: 18, color: on > 0.5 ? c : C.dim}}>{i === 0 ? 'FAILURE  ' : on > 0.5 ? 'UNDETERMINED  ' : ''}{t}</span>
          </div>;
        })}
      </Pane>
      <In at="red" d={10} x={100} y={560} w={900} from="up"><span style={{fontFamily: MONO, fontSize: 18, color: C.red}}>"caller_location is not currently supported by Kani. …"</span></In>
      <In at="stain" d={34} x={100} y={600} from="up"><span style={{fontFamily: MONO, fontSize: 22, color: C.red, fontWeight: 700}}> ** 1 of 8 failed (7 undetermined) · VERIFICATION:- FAILED</span></In>
      {/* the rule: assert(false), then assume(false) as a wall */}
      <In at="rule" x={1080} y={240} w={740} from="up">
        <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.dim, marginBottom: 14}}>an unsupported line becomes</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
          <div style={{fontFamily: MONO, fontSize: 26, color: C.red, border: `3px solid ${C.red}`, borderRadius: 10, padding: '8px 14px'}}>assert(false)</div>
          <div style={{fontFamily: MONO, fontSize: 26, color: C.text, background: `repeating-linear-gradient(90deg, #5d6370 0 14px, #4b505b 14px 16px)`, borderRadius: 6, padding: '8px 14px', opacity: wall}}>assume(false)</div>
        </div>
      </In>
      <Svg>
        {S.on('rule', 20) ? <>
          <line x1={1090} y1={420} x2={mix(1090, 1600, wall)} y2={420} stroke={C.teal} strokeWidth={6} strokeLinecap="round" />
          <line x1={1610} y1={400} x2={1610} y2={440} stroke={C.text} strokeWidth={10} opacity={wall} />
          <line x1={1620} y1={420} x2={1800} y2={420} stroke={C.dim} strokeWidth={6} strokeDasharray="6 10" opacity={0.3 * wall} />
        </> : null}
        {S.on('side') ? <path d={`M1090,420 C 1200,520 1400,540 1780,540`} fill="none" stroke={C.green} strokeWidth={6} strokeDasharray="900" strokeDashoffset={900 * (1 - S.ease('side', 18))} /> : null}
      </Svg>
      <In at="rule" d={30} x={1090} y={450} from="fade"><T s={22} w={700} c={C.dim}>fails if reached; nothing after it is explored</T></In>
      <In at="side" d={10} x={1300} y={560} from="fade"><T s={22} w={700} c={C.green}>a path that never reaches it: unaffected</T></In>
      <Cap at="pillar" x={100} y={720} w={1500} s={30} c={C.amber}>report turned amber? look for "not currently supported" first</Cap>
      <Dock n={3} add="pillar" d={20} />
    </>
  );
};
