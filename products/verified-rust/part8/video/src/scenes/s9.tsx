// Scenes for section 9: cargo verus
import React from 'react';
import {evolvePath} from '@remotion/paths';
import {barrelDistortion} from '@remotion/effects/barrel-distortion';
import {C, M, In, H, rgba, useS} from '../kit';
import {CodeCard} from '../verus';
import {Fx, Illus} from '../fx';
import {CornerMap, TBox, Typed, RLine, Lbl, Band, lerp, clamp01, mix, lineY, colX, txt, mono} from '../motifs';

// ---------------------------------------------------------------- F26 A new project
const TOML = [
  {t: '[dependencies]'}, {t: 'vstd = { … }'}, {t: ''},
  {t: '[package.metadata.verus]'}, {t: 'verify = true'}, {t: ''},
  {t: '[lints.rust]'}, {t: 'unexpected_cfgs = { level = "warn", check-cfg = ['}, {t: "  'cfg(verus_only)',"}, {t: '] }'},
];

/** S9-1: the file tree sprouts from the command; Cargo.toml opens out of its leaf and its three parts light;
    the main.rs card; cargo verus verify grows a green leaf; the assert breaks and the leaf wilts red. */
export const F26: React.FC = () => {
  const S = useS();
  const stem = S.ease('4.6s', 30);
  const SX = 150, SY0 = 360, SY1 = 600;
  const BR = [
    {at: '4.6s', t: 'my_project/', y: 390, c: C.text},
    {at: '7.2s', t: 'Cargo.toml', y: 450, c: C.green},
    {at: '8.3s', t: 'src/main.rs', y: 510, c: C.green},
    {at: '9.9s', t: '.gitignore', y: 570, c: C.dim},
  ];
  const leafOn = S.on('29.9s');
  const leafP = S.sp('29.9s');
  const wilt = S.ease('39.0s', 14);
  const TX = 900, TY = 236, ts = 24;
  const hlC = S.on('25.0s') ? C.slate : S.on('19.4s') ? C.gold : C.blue;
  const main = [
    {t: 'use vstd::prelude::*;'}, {t: ''}, {t: 'verus! {'}, {t: ''},
    {t: 'fn main() {', m: 'e'},
    {t: '    assert(1 == 0 + 1);', m: 'p', out: '33.9s'},
    {t: '    assert(1 == 0 + 2);', m: 'p', at: '33.9s'},
    {t: '}', m: 'e'}, {t: ''}, {t: '} // verus!'},
  ];
  return (
    <>
      <H color={C.green}>A new project</H>
      <CornerMap stage={8} />
      <TBox x={100} y={236} w={720} h={112} at={0}>
        <Typed x={18} y={10} t="cargo verus new --bin my_project" at="1.8s" cmd s={22} rate={0.35} />
        <Typed x={18} y={44} t="Created new Verus project at my_project" at="4.0s" s={22} c={C.green} w={600} />
      </TBox>
      {/* the stem */}
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
        {stem > 0 ? <line x1={SX} y1={SY0} x2={SX} y2={lerp(SY0, SY1 - 30, stem)} stroke={C.green} strokeWidth={4} strokeLinecap="round" /> : null}
        {BR.map((b, i) => {
          if (!S.on(b.at)) return null;
          const p = S.ease(b.at, 12);
          return (
            <g key={i}>
              <line x1={SX} y1={b.y} x2={SX + 40 * p} y2={b.y} stroke={C.green} strokeWidth={3} />
              <path d={`M${SX + 40},${b.y} q14,-16 30,0 q-16,16 -30,0 Z`} fill={rgba(C.green, 0.5 * p)} stroke={C.green} strokeWidth={2} opacity={p} />
            </g>
          );
        })}
        {leafOn ? (
          <g transform={`translate(${SX + 290} ${BR[0].y}) rotate(${wilt * 70}) scale(${leafP})`}>
            <path d="M0,0 q20,-24 46,-6 q-20,22 -46,6 Z" fill={mix(wilt, C.green, C.red)} stroke={mix(wilt, C.green, C.red)} strokeWidth={2} />
          </g>
        ) : null}
      </svg>
      {BR.map((b, i) => (
        <In key={i} at={b.at} x={SX + 84} y={b.y - 16} w={300}><span style={mono(24, b.c, 700)}>{b.t}</span></In>
      ))}
      {/* Cargo.toml */}
      <CodeCard x={TX} y={TY} w={900} s={ts} at="s1" from="left" title="Cargo.toml" lines={TOML}
        hl={[{at: '14.1s', a: 1, b: 2, c: C.blue, until: '19.4s'}, {at: '19.4s', a: 4, b: 5, c: C.gold, until: '25.0s'}, {at: '25.0s', a: 7, b: 10, c: C.slate, until: '26.3s'}]} />
      <In at="21.6s" x={TX + 300} y={TY + 33 + lineY(0, ts, 5) - 2} w={300}><span style={txt(26, 800, C.gold)}>← the opt-in</span></In>
      <In at="25.0s" x={TX + 430} y={TY + 33 + lineY(0, ts, 9) - 2} w={400}><span style={txt(26, 700, C.slate)}>← for cfg(verus_only)</span></In>
      <In at="14.1s" x={TX + 300} y={TY + 33 + lineY(0, ts, 2) - 2} w={400}><span style={txt(26, 700, hlC === C.blue ? C.blue : C.dim)}>← the dependency</span></In>
      {/* main.rs */}
      <CodeCard x={100} y={640} w={540} s={22} gut at="s2" title="src/main.rs" lines={main}
        marks={[{at: '35.4s', line: 7, a: 4, b: 23, c: C.red}]} />
      <TBox x={680} y={690} w={900} h={146} at="28.4s" out="33.9s">
        <Typed x={18} y={10} t="cargo verus verify" at="28.4s" cmd s={22} rate={0.3} />
        <Typed x={18} y={42} t="    Checking my_project v0.1.0" at="29.5s" s={22} />
        <RLine x={18} y={74} v={1} e={0} at="29.9s" s={22} />
      </TBox>
      <TBox x={680} y={690} w={900} h={232} at="33.9s">
        <Typed x={18} y={10} t="cargo verus verify" at="33.9s" cmd s={22} rate={0.3} />
        <Typed x={18} y={40} t="error: assertion failed" at="35.4s" s={22} c={C.red} w={600} />
        <Typed x={18} y={70} t=" 6 |     assert(1 == 0 + 2);" at="35.6s" s={22} />
        <RLine x={18} y={100} v={0} e={1} at="36.2s" s={22} />
        <Typed x={18} y={130} t='error: could not compile `my_project` (bin "my_project")' at="39.0s" s={22} c={C.red} w={600} />
        <Typed x={18} y={158} t="       due to 1 previous error" at="39.1s" s={22} c={C.red} w={600} />
      </TBox>
    </>
  );
};

// ---------------------------------------------------------------- F27 Opting in an existing crate
/** S9-2: three ticks draw as named; the third un-draws; WARNING, Finished, and the dashed gold outline
    where the results line should be; the output bulges (barrel-distortion) as a replay; a fresh-edit dot. */
export const F27: React.FC = () => {
  const S = useS();
  const ROWS = [
    {a: 'add vstd as a dependency', b: 'cargo add vstd', at: '2.6s'},
    {a: 'import the prelude in each root module', b: 'use vstd::prelude::*;', at: '6.2s'},
    {a: 'opt in', b: '[package.metadata.verus] verify = true', at: '9.1s'},
  ];
  const tickD = (x: number, y: number) => `M${x + 8},${y + 24} l10,12 l22,-30`;
  const B = {x: 100, y: 560, w: 1460, h: 300};
  const bOn = S.on('26.7s') && !S.on('30.3s', 16);
  const amt = 0.42 * S.ease('26.7s', 18) * (1 - S.ease('30.3s', 14));
  const term = (
    <TBox x={0} y={0} w={B.w} h={B.h} at="13.0s" title="terminal">
      <Typed x={18} y={10} t="cargo verus verify" at="13.0s" cmd s={22} rate={0.3} />
      <Typed x={18} y={42} t="WARNING: You asked for verification, but cargo did not find any crates that opted into verification." at="16.1s" s={22} c={C.gold} w={600} rate={0.12} />
      <Typed x={18} y={74} t="    Checking existing v0.1.0" at="17.2s" s={22} />
      <Typed x={18} y={154} t="    Finished `dev` profile …" at="19.1s" s={22} c={C.green} w={600} />
      {S.on('21.2s') ? (
        <div style={{position: 'absolute', left: 14, top: 108, width: 760, height: 38, borderRadius: 8, border: `3px dashed ${C.gold}`, opacity: S.lin('21.2s', 10), display: 'flex', alignItems: 'center', paddingLeft: 14, boxSizing: 'border-box', ...mono(22, rgba(C.gold, 0.7), 600)}}>verification results:: …  (no results line)</div>
      ) : null}
    </TBox>
  );
  return (
    <>
      <H color={C.green}>Opting in an existing crate</H>
      <CornerMap stage={8} />
      {ROWS.map((r, i) => {
        const y = 250 + i * 80;
        const draw = S.lin(r.at, 14);
        const undraw = i === 2 ? S.lin('12.6s', 16) : 0;
        const p = clamp01(draw - undraw);
        return (
          <React.Fragment key={i}>
            <In at={0} x={100} y={y} w={1500}>
              <div style={{position: 'absolute', left: 0, top: 0, width: 48, height: 48, borderRadius: 8, border: `3px solid ${C.dim}`, boxSizing: 'border-box'}} />
              <div style={{position: 'absolute', left: 74, top: 4, ...txt(32, 700, C.text), whiteSpace: 'nowrap'}}>{i + 1}. {r.a}</div>
              <div style={{position: 'absolute', left: 74 + (r.a.length + 3) * 16.4 + 20, top: 8, ...mono(26, i === 2 ? C.gold : C.dim, 600)}}>{r.b}</div>
            </In>
            {p > 0 ? (
              <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
                {(() => { const d = tickD(100, y - 6); const ev = evolvePath(p, d); return <path d={d} fill="none" stroke={C.green} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={ev.strokeDasharray} strokeDashoffset={ev.strokeDashoffset} />; })()}
              </svg>
            ) : null}
          </React.Fragment>
        );
      })}
      <In at="12.6s" d={14} x={100} y={490} w={1400}><span style={mono(24, C.dim, 600)}>src/main.rs: assert(1 == 0 + 2);   no verify = true</span></In>
      {bOn ? (
        <Fx x={B.x} y={B.y} w={B.w} h={B.h} effects={amt > 0.001 ? [barrelDistortion({amount: amt})] : []}>{term}</Fx>
      ) : <div style={{position: 'absolute', left: B.x, top: B.y, width: B.w, height: B.h}}>{term}</div>}
      <In at="26.7s" out="30.3s" x={B.x + B.w - 150} y={B.y + 46} w={130}>
        <div style={{padding: '4px 14px', borderRadius: 8, background: rgba(C.gold, 0.18), border: `2px solid ${C.gold}`, ...txt(24, 800, C.gold)}}>replay</div>
      </In>
      {/* a freshly edited file */}
      <In at="30.3s" x={1620} y={560} w={160} h={200}>
        <svg width={160} height={150} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <path d="M30,10 H96 L126,40 V140 H30 Z" fill={C.panel} stroke={C.dim} strokeWidth={3} />
          <path d="M96,10 V40 H126" fill="none" stroke={C.dim} strokeWidth={3} />
          {[60, 80, 100, 120].map(y => <line key={y} x1={44} y1={y} x2={110} y2={y} stroke={C.line} strokeWidth={4} />)}
          <circle cx={124} cy={20} r={12 * S.sp('30.7s')} fill={C.gold} />
        </svg>
        <div style={{position: 'absolute', left: 10, top: 156, ...mono(24, C.text, 600)}}>main.rs</div>
      </In>
      <Band at="30.3s" y={900} w={1440} s={28} c={C.gold}>Change a file, or run cargo clean, before you trust the result.</Band>
    </>
  );
};

// ---------------------------------------------------------------- F28 Three subcommands
/** S9-3: digits → app; a green token rides the dependency arrow for verify, hops digits for focus, and
    drops a binary into the empty slot for build. */
export const F28: React.FC = () => {
  const S = useS();
  const DG = {x: 200, y: 360, w: 400, h: 110}, AP = {x: 960, y: 360, w: 400, h: 110};
  const cy = DG.y + DG.h / 2;
  const dgC = DG.x + DG.w / 2, apC = AP.x + AP.w / 2;
  const run = S.on('s3') ? 3 : S.on('s2') ? 2 : S.on('s1') ? 1 : 0;
  // token
  let tx = -1, ty = cy - 80;
  if (run === 1) {
    const a = S.ease('11.9s', 14), b = S.ease('12.9s', 18);
    tx = lerp(lerp(120, dgC, a), apC, b);
  } else if (run === 2) {
    const a = S.ease('18.2s', 30);
    tx = lerp(120, apC, a); ty = cy - 80 - Math.sin(a * Math.PI) * 60;
  } else if (run === 3) {
    const a = S.ease('29.0s', 16), b = S.ease('29.6s', 16), c = S.ease('30.4s', 14);
    tx = lerp(lerp(120, dgC, a), apC, b); ty = lerp(cy - 80, 590, c);
  }
  const res1 = (at: string, x: number) => <In at={at} x={x} y={DG.y + DG.h + 16} w={400}><span style={mono(24, C.green, 700)}>1 verified, 0 errors</span></In>;
  const cmd = run === 3 ? 'cargo verus build --release' : run === 2 ? 'cargo verus focus -p app' : 'cargo verus verify';
  const cmdAt = run === 3 ? 's3' : run === 2 ? 's2' : 's1';
  const grey = run === 2 ? S.ease('20.6s', 12) : 0;
  const bin = S.on('30.8s');
  return (
    <>
      <H color={C.green}>Three subcommands</H>
      <CornerMap stage={9} addAt="1.2s" />
      <In at="4.3s" x={100} y={236} w={1500}><span style={txt(26, 700, C.dim)}>digits (lib): </span><span style={mono(24, C.teal, 600)}>pub fn last_digit(n: u64) -&gt; (d: u64)  ensures d &lt; 10, d == n % 10</span></In>
      <In at="8.6s" x={100} y={284} w={1500}><span style={txt(26, 700, C.dim)}>app (bin): </span><span style={mono(24, C.teal, 600)}>assert(last_digit(1234) == 4);</span></In>
      {[{b: DG, t: 'digits', at: '4.3s'}, {b: AP, t: 'app', at: '8.6s'}].map((k, i) => (
        <In key={i} at={k.at} x={k.b.x} y={k.b.y} w={k.b.w} h={k.b.h}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 14, border: `4px ${i === 0 && grey > 0 ? 'dashed' : 'solid'} ${i === 0 ? mix(grey, C.green, C.slate) : C.green}`, background: rgba(i === 0 ? mix(grey, C.green, C.slate) : C.green, 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', ...mono(34, C.text, 700)}}>{k.t}</div>
        </In>
      ))}
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
        {S.on('9.1s') ? (
          <g opacity={S.lin('9.1s', 10)}>
            <line x1={DG.x + DG.w + 8} y1={cy} x2={AP.x - 16} y2={cy} stroke={C.dim} strokeWidth={4} />
            <polygon points={`${AP.x - 6},${cy} ${AP.x - 24},${cy - 10} ${AP.x - 24},${cy + 10}`} fill={C.dim} />
          </g>
        ) : null}
        {tx >= 0 ? (bin && run === 3 ? null : <circle cx={tx} cy={ty} r={16} fill={C.green} stroke="#0b0c10" strokeWidth={3} />) : null}
      </svg>
      <In at="9.1s" x={(DG.x + DG.w + AP.x) / 2 - 60} y={cy - 50} w={160}><span style={txt(24, 600, C.dim)}>uses</span></In>
      {/* statuses */}
      {run === 1 ? <>{res1('12.2s', DG.x + 40)}{res1('13.3s', AP.x + 40)}</> : null}
      {run === 2 ? <><In at="20.6s" x={DG.x + 40} y={DG.y + DG.h + 16} w={400}><span style={txt(26, 700, C.slate)}>built, not verified</span></In>{res1('19.4s', AP.x + 40)}</> : null}
      {run === 3 ? <>{res1('29.4s', DG.x + 40)}{res1('30.0s', AP.x + 40)}</> : null}
      {/* the output slot */}
      {S.on('16.3s') ? (
        <div style={{position: 'absolute', left: apC - 110, top: 560, width: 220, height: 90, borderRadius: 12, border: `3px dashed ${C.dim}`, opacity: S.lin('16.3s', 10), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(24, 700, C.dim)}}>
          {bin ? (
            <div style={{display: 'flex', alignItems: 'center', gap: 12, transform: `scale(${S.sp('30.8s')})`}}>
              <svg width={44} height={52}><rect x={2} y={2} width={40} height={48} rx={6} fill={rgba(C.green, 0.25)} stroke={C.green} strokeWidth={3} /><text x={22} y={33} textAnchor="middle" fill={C.text} fontFamily="JetBrains Mono" fontSize={16} fontWeight={700}>01</text></svg>
              <span style={mono(24, C.text, 700)}>app</span>
            </div>
          ) : 'no binary'}
        </div>
      ) : null}
      <In at="27.1s" x={AP.x + AP.w - 30} y={AP.y - 46} w={260}>
        <div style={{padding: '4px 14px', borderRadius: 8, background: rgba(C.gold, 0.16), border: `2px solid ${C.gold}`, transform: 'rotate(6deg)', ...txt(24, 800, C.gold), whiteSpace: 'nowrap'}}>full verify first</div>
      </In>
      {run > 0 ? (
        <div key={run} style={{position: 'absolute', left: 100, top: 700}}>
          <Typed x={0} y={0} t={cmd} at={cmdAt} cmd s={34} rate={0.3} w={700} />
        </div>
      ) : null}
      <In at="22.9s" out="s3" x={100} y={760} w={1400}><span style={txt(26, 600, C.dim)}>fast while you work on one crate; run a full verify before you commit</span></In>
      <TBox x={1400} y={540} w={380} h={112} at="33.4s">
        <Typed x={18} y={10} t="./target/release/app" at="33.4s" cmd s={22} rate={0.25} />
        <Typed x={18} y={44} t="4" at="34.2s" s={24} c={C.text} w={700} />
      </TBox>
      <Band at="35.0s" y={900} w={1440} s={30} c={C.slate}>Plain cargo build still just compiles.</Band>
    </>
  );
};

// ---------------------------------------------------------------- F29 Arguments, and no-cheating as a habit
const CARS = [
  {t: 'cargo verus verify', g: 0}, {t: '-p my_crate', g: 0}, {t: '--release', g: 0},
  {t: '--', g: 1}, {t: '--rlimit 60', g: 2}, {t: '--expand-errors', g: 2},
];
/** S9-4: the command as a train; it uncouples at --; cargo cars roll left, Verus cars roll right through a
    switch to three crate stations; --no-cheating bounces off vstd; roots only passes; the io yard lifts. */
export const F29: React.FC = () => {
  const S = useS();
  const s = 24, TY = 380;
  const left = S.ease('4.1s', 24), right = S.ease('9.4s', 24);
  let x = 100;
  const cars = CARS.map(c => {
    const w = c.t.length * s * 0.6 + 28;
    const cx = x; x += w + 12;
    return {...c, x: cx, w};
  });
  const open = S.ease('3.0s', 10);
  const SW = {x: 1350, y: TY};
  const ST = [{t: 'vstd', y: 290}, {t: 'digits', y: TY}, {t: 'app', y: 470}];
  const STX = 1640;
  const fan = S.ease('s1', 18);
  const setting = S.on('29.0s') ? 'roots' : S.on('22.6s') ? 'all' : S.on('21.6s') ? 'deps' : S.on('19.3s') ? 'roots' : S.on('17.5s') ? 'all' : '';
  const lit = (i: number) => setting === 'all' ? true : setting === 'roots' ? i > 0 : setting === 'deps' ? i === 0 : false;
  // the --no-cheating car(s)
  const nc1 = S.ease('23.0s', 40);
  const bounce = S.ease('27.0s', 20);
  const nc2 = S.ease('29.0s', 30);
  const ncCar = (i: number, p: number, back = 0, red = false) => {
    const q = clamp01(p - back * 0.85);
    const qq = 0.5 + 0.5 * q;
    const xx = lerp(SW.x + 100, STX - 100, qq);
    const yy = lerp(TY, ST[i].y, qq);
    return (
      <div key={`${i}-${red}`} style={{position: 'absolute', left: xx - 93, top: yy - 19, width: 186, height: 38, borderRadius: 6, background: rgba(red ? C.red : C.gold, 0.2), border: `2px solid ${red ? C.red : C.gold}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...mono(22, C.text, 700), whiteSpace: 'nowrap'}}>--no-cheating</div>
    );
  };
  const yardUp = S.ease('32.9s', 24);
  return (
    <>
      <H color={C.teal}>Arguments, and no-cheating as a habit</H>
      <CornerMap stage={9} />
      {/* rails */}
      <div style={{position: 'absolute', left: 100, top: TY + 30, width: 1250, height: 6, borderRadius: 3, background: C.line}} />
      {cars.map((c, i) => {
        const dx = c.g === 0 ? 0 : c.g === 2 ? 40 * right : 0;
        const o = c.g === 1 ? 1 - 0.6 * open : 1;
        const col = c.g === 0 ? (left > 0 ? C.blue : C.text) : c.g === 2 ? (right > 0 ? C.teal : C.text) : C.dim;
        return (
          <div key={i} style={{position: 'absolute', left: c.x + dx + (c.g === 1 ? 0 : 0), top: TY - 26 - (c.g === 1 ? open * 20 : 0), width: c.w, height: 52, borderRadius: 8, background: rgba(col, 0.12), border: `2px solid ${col}`, opacity: o, display: 'flex', alignItems: 'center', justifyContent: 'center', ...mono(s, C.text, 700), whiteSpace: 'nowrap'}}>{c.t}</div>
        );
      })}
      <In at="4.1s" x={100} y={TY - 96} w={760}><span style={txt(26, 700, C.blue)}>← to cargo: which crate, release mode</span></In>
      <In at="9.4s" x={cars[4].x + 50} y={TY - 96} w={600}><span style={txt(26, 700, C.teal)}>to every Verus run →</span></In>
      {/* switch and stations */}
      {fan > 0 ? (
        <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080} opacity={fan}>
          {ST.map((st, i) => (
            <path key={i} d={`M${SW.x - 40},${TY} L${SW.x},${TY} L${STX - 10},${st.y}`} fill="none" stroke={lit(i) ? C.teal : C.line} strokeWidth={lit(i) ? 6 : 4} />
          ))}
          <circle cx={SW.x} cy={TY} r={10} fill={C.gold} />
        </svg>
      ) : null}
      {ST.map((st, i) => (
        <In key={i} at="s1" d={i * 3} x={STX} y={st.y - 28} w={200} h={56}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 10, border: `3px solid ${lit(i) ? C.teal : C.line}`, background: rgba(lit(i) ? C.teal : C.slate, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', ...mono(26, C.text, 700)}}>{st.t}</div>
        </In>
      ))}
      <In at="s1" x={SW.x - 340} y={TY + 56} w={420}><span style={mono(24, C.gold, 700)}>--fwd-verus-args-to {setting || '…'}</span></In>
      {/* yard callback on app */}
      {S.on('31.6s') ? (
        <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080} opacity={S.lin('31.6s', 8) * (1 - yardUp)}>
          <g transform={`translate(0 ${-yardUp * 50})`}>
            <rect x={STX - 14} y={ST[2].y - 42} width={228} height={84} rx={6} fill="none" stroke={M.tr} strokeWidth={3} strokeDasharray="7 5" />
            {[0, 1, 2, 3, 4, 5].map(i => <rect key={i} x={STX - 18 + i * 45} y={ST[2].y - 50} width={8} height={16} fill={M.tr} />)}
          </g>
        </svg>
      ) : null}
      <In at="31.6s" out="32.9s" x={STX - 120} y={ST[2].y + 50} w={300}><span style={mono(22, M.tr, 700)}>io: #[verus::trusted]</span></In>
      {S.on('22.6s') && !S.on('29.0s') ? <>{[0, 1, 2].map(i => ncCar(i, nc1, i === 0 ? bounce : 0, i === 0 && S.on('27.0s')))}</> : null}
      {S.on('29.0s') && !S.on('31.6s') ? <>{[1, 2].map(i => ncCar(i, nc2))}</> : null}
      {/* terminals */}
      <TBox x={100} y={580} w={1440} h={142} at="22.6s" out="29.0s">
        <Typed x={18} y={10} t="cargo verus verify -- --no-cheating" at="22.6s" cmd s={22} rate={0.25} />
        <Typed x={18} y={42} t="    Checking vstd …" at="25.0s" s={22} />
        <Typed x={18} y={72} t="error: `--is-vstd` is not allowed with `--no-cheating`" at="27.0s" s={22} c={C.red} w={600} />
      </TBox>
      <TBox x={100} y={580} w={1440} h={200} at="29.0s" out="35.7s">
        <Typed x={18} y={10} t="cargo verus verify --fwd-verus-args-to roots -- --no-cheating" at="29.0s" cmd s={22} rate={0.15} />
        <Typed x={18} y={40} t="    Checking digits v0.1.0" at="30.0s" s={22} />
        <RLine x={18} y={68} v={1} e={0} at="30.6s" s={22} />
        <Typed x={18} y={98} t="    Checking app v0.1.0" at="30.8s" s={22} />
        <RLine x={18} y={126} v={1} e={0} at="31.0s" s={22} />
      </TBox>
      <TBox x={100} y={580} w={1440} h={200} at="35.7s">
        <Typed x={18} y={10} t="cargo verus verify --fwd-verus-args-to roots -- --no-cheating" at="35.7s" cmd s={22} rate={0.15} />
        <Typed x={18} y={40} t="error: `external_body`/`assume_specification` not allowed with `--no-cheating`" at="36.0s" s={22} c={C.red} w={600} />
        <Typed x={18} y={70} t="  --> app/src/main.rs:9" at="36.3s" s={22} />
        <Typed x={18} y={100} t='error: could not compile `app` (bin "app") …' at="36.6s" s={22} c={C.red} w={600} />
      </TBox>
      <Band at="39.4s" y={900} w={1440} s={30} c={C.teal}>No-cheating as a habit: one flag in the command you run before every commit.</Band>
    </>
  );
};
