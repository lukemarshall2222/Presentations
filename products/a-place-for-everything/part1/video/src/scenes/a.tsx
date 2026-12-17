// Part 1, chapters 0–3: cold open, packages and crates, the rules card, the module tree.
import React from 'react';
import {interpolate, Easing} from 'remotion';
import {paper} from '@remotion/effects/paper';
import {gridlines} from '@remotion/effects/gridlines';
import {C, FONT, MONO, In, H, rgba, useS, Svg, Arrow, CL} from '../kit';
import {R} from '../palette';
import {RustCard, TerminalCard, paintRust, rustGeom} from '../rustkit';
import {Fx, Illus, Lab, Pop, FileTree, Susan, lerp, clamp01, monoStack} from '../ch7';
import {ModuleTree, RESTAURANT, treeLayout} from '../moduletree';
import {R7_1, BY_MAIN, BY_GARDEN, BY_VEG, OUT_BACKYARD, OUT_PKG_RUN} from '../code';

const ease = Easing.bezier(0.2, 0.7, 0.2, 1);

// ---------------------------------------------------------------- 0 Cold open
// illustrative one-file program: plausible Rust, never compiled, tagged illustration
const FILL = [
  'use std::io;', 'fn main() {', '    let input = read_input();', '    let rows = parse(&input);', '    print_report(&rows);', '}', '',
  'fn read_input() -> String {', '    let mut s = String::new();', '    io::stdin().read_line(&mut s).unwrap();', '    s', '}', '',
  'fn parse(text: &str) -> Vec<Row> {', '    text.lines().map(Row::from).collect()', '}', '',
  'struct Row { name: String, total: u32 }', 'impl Row {', '    fn from(line: &str) -> Row {', '        let mut it = line.split(\',\');', '        let name = it.next().unwrap().to_string();',
  '        let total = it.next().unwrap().parse().unwrap();', '        Row { name, total }', '    }', '}', '',
  'fn print_report(rows: &[Row]) {', '    for r in rows {', '        println!("{}: {}", r.name, r.total);', '    }', '}', '',
  'fn tax(total: u32) -> u32 { total / 5 }', 'fn round(x: u32) -> u32 { (x + 5) / 10 * 10 }', 'fn header() -> &\'static str { "Name: Total" }',
];
const LINES = [...FILL, ...FILL.map(l => l.replace(/fn (\w+)/, 'fn $1_v2')), ...FILL.map(l => l.replace(/fn (\w+)/, 'fn $1_v3'))];

export const S0001: React.FC = () => {
  const S = useS();
  const f0 = S.at('one'), f1 = S.at('find');
  const n = Math.round(interpolate(S.f, [f0, f1 - 4], [6, LINES.length], {...CL, easing: Easing.in(Easing.quad)}));
  const lh = 36, cardH = 60 + n * lh;
  const sc = Math.min(1, 900 / cardH);                       // the camera pulls back to keep the card in view
  const split = S.ease('find', 22);
  const hide = S.ease('hide', 16);
  const blocks = [{t: 'input', c: C.blue}, {t: 'parsing', c: C.teal}, {t: 'output', c: C.gold}];
  return (
    <>
      <div style={{position: 'absolute', left: 960, top: 90, transform: `translateX(-50%) scale(${sc})`, transformOrigin: '50% 0', opacity: 1 - split}}>
        <div style={{width: 880, height: cardH, borderRadius: 18, background: R.code, border: `2px solid ${rgba(C.violet, 0.45)}`, borderTop: `5px solid ${C.violet}`, position: 'relative', overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 30, top: 10, fontFamily: MONO, fontSize: 22, color: C.dim}}>src/main.rs</div>
          {LINES.slice(0, n).map((l, i) => (
            <div key={i} style={{position: 'absolute', left: 30, top: 50 + i * lh, fontFamily: monoStack(MONO), fontSize: 26, whiteSpace: 'pre', color: R.ident}}>{paintRust(l)}</div>
          ))}
        </div>
      </div>
      {blocks.map((b, i) => {
        const x = lerp(760, 220 + i * 520, split), y = lerp(380, 400, split);
        return (
          <div key={i} style={{position: 'absolute', left: x, top: y, width: 440, height: 330, opacity: split, borderRadius: 18, background: R.code, border: `2px solid ${rgba(b.c, 0.6)}`, borderTop: `6px solid ${b.c}`, boxSizing: 'border-box', padding: '18px 24px'}}>
            <div style={{fontFamily: FONT, fontSize: 40, fontWeight: 800, color: b.c}}>{b.t}</div>
            {[0, 1, 2, 3, 4].map(k => (
              <div key={k} style={{marginTop: 18, height: 14, width: `${88 - ((k * 37 + i * 13) % 40)}%`, borderRadius: 7, background: rgba(C.slate, lerp(0.35, 0.12, hide))}} />
            ))}
            {hide > 0 ? <div style={{position: 'absolute', left: 24, bottom: 18, fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim, opacity: hide}}>details hidden inside</div> : null}
          </div>
        );
      })}
      {split > 0 ? <Illus x={220} y={770} o={split} /> : null}
      <Pop at="answer" x={220} y={840}><div style={{fontFamily: FONT, fontSize: 48, fontWeight: 800, color: C.text}}>the <span style={{color: C.teal}}>module system</span></div></Pop>
      {S.f < f1 ? <Illus x={1500} y={150} o={1 - split} /> : null}
    </>
  );
};

// four cards on the lazy susan; reused by S0701 with icons
export const SUSAN_CARDS = [
  {t: 'package', c: C.gold, body: 'a Cargo feature that builds, tests and shares crates'},
  {t: 'crate', c: C.teal, body: 'a tree of modules that makes a library or a program'},
  {t: 'module', c: C.violet, body: 'with use: organisation, scope and privacy'},
  {t: 'path', c: C.blue, body: 'a way to name an item'},
];
export const S0002: React.FC = () => {
  const S = useS();
  const t = S.ease('title', 20);
  // a quarter turn on each word, so that card faces the camera
  const steps = ['package', 'crate', 'module', 'path'];
  let rot = 0;
  steps.forEach((k, i) => { if (i > 0) rot += S.ease(k, 18); });
  const show = S.ease('four', 18);
  return (
    <>
      <div style={{position: 'absolute', left: 0, right: 0, top: lerp(380, 120, show), textAlign: 'center', opacity: t, transform: `scale(${lerp(1, 0.7, show)})`}}>
        <div style={{fontFamily: FONT, fontSize: 120, fontWeight: 800, color: C.text, lineHeight: 1}}>Private by <span style={{color: C.violet}}>Default</span></div>
        <div style={{fontFamily: FONT, fontSize: 44, fontWeight: 600, color: C.dim, marginTop: 22}}>Packages, crates, modules and paths</div>
      </div>
      {show > 0 ? (
        <>
          <Susan cx={960} cy={720} r={430} rot={rot} cards={SUSAN_CARDS} o={show} />
          <Illus x={1560} y={930} o={show} />
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- 1 Packages and crates
export const S0101: React.FC = () => {
  const S = useS();
  const box = S.ease('rustc', 18, 20);
  const two = S.ease('files', 20);
  const root = S.sp('root');
  const bx = 980, by = 430, bw = lerp(330, 620, two), bh = 170;
  return (
    <>
      <H color={C.teal}>A crate is what the compiler sees</H>
      <TerminalCard x={120} y={360} w={720} at="crate" cmd="rustc main.rs" cmdAt="rustc" lines={[]} />
      <div style={{position: 'absolute', left: 1020, top: 480, display: 'flex', alignItems: 'center', gap: 12}}>
        <FileGlyph c={C.blue} /><span style={{fontFamily: MONO, fontSize: 30, fontWeight: 600, color: C.text}}>main.rs</span>
      </div>
      {two > 0 ? (
        <div style={{position: 'absolute', left: lerp(1400, 1320, two), top: 480, opacity: two, display: 'flex', alignItems: 'center', gap: 12}}>
          <FileGlyph c={C.slate} /><span style={{fontFamily: MONO, fontSize: 30, fontWeight: 600, color: C.text}}>garden.rs</span>
        </div>
      ) : null}
      {box > 0 ? (
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          <rect x={bx} y={by} width={bw} height={bh} rx={22} fill={rgba(C.teal, 0.06)} stroke={C.teal} strokeWidth={4}
            strokeDasharray={`${2 * (bw + bh)} ${2 * (bw + bh)}`} strokeDashoffset={2 * (bw + bh) * (1 - box)} />
          <text x={bx + 18} y={by - 16} fill={C.teal} fontFamily={MONO} fontWeight={700} fontSize={32} opacity={box}>crate</text>
        </svg>
      ) : null}
      {S.on('root') ? (
        <div style={{position: 'absolute', left: 1040, top: 560, opacity: Math.min(1, root * 1.5), transform: `translateY(${(1 - root) * 10}px)`, fontFamily: FONT, fontSize: 24, fontWeight: 800, color: C.bg, background: C.teal, borderRadius: 8, padding: '3px 12px'}}>crate root</div>
      ) : null}
      <Pop at="root" d={8} x={120} y={760}><Lab x={0} y={0} s={32} c={C.text} wt={600}>The crate root makes up the crate's <span style={{color: C.teal}}>root module</span>.</Lab></Pop>
    </>
  );
};
const FileGlyph: React.FC<{c: string; s?: number}> = ({c, s = 34}) => (
  <svg width={s * 1.0} height={s * 1.25} viewBox="0 0 26 32">
    <path d="M2,2 H17 L24,9 V30 H2 Z" fill={rgba(c, 0.2)} stroke={c} strokeWidth={2} strokeLinejoin="round" />
    <path d="M17,2 V9 H24" fill="none" stroke={c} strokeWidth={2} strokeLinejoin="round" />
  </svg>
);

export const S0102: React.FC = () => {
  const S = useS();
  const ding = S.at('binary', 18);
  const ring = interpolate(S.f, [ding, ding + 20], [0, 1], CL);
  const open = S.ease('library', 24);
  const share = S.ease('share', 16);
  return (
    <>
      <H color={C.teal}>Binary or library</H>
      <div style={{position: 'absolute', left: 959, top: 300, width: 3, height: 640, background: rgba(C.slate, 0.3)}} />
      <Lab x={120} y={290} s={30} c={C.blue} wt={800}>binary crate</Lab>
      <RustCard x={120} y={350} s={30} at="binary" code={'fn main() {\n    println!("Hello, world!");\n}'} hl={[{line: 0, at: 'main', from: 3, to: 7, color: C.blue}]} />
      {/* a service bell: a binary is something you ring up and serve */}
      <svg width={260} height={200} style={{position: 'absolute', left: 760, top: 300, overflow: 'visible'}}>
        {S.on('binary') ? (
          <g opacity={S.ease('binary', 10)}>
            <path d="M40,150 Q40,70 130,70 Q220,70 220,150 Z" fill={rgba(C.gold, 0.85)} stroke={C.gold} strokeWidth={3} />
            <rect x={30} y={150} width={200} height={14} rx={7} fill={C.slate} />
            <circle cx={130} cy={60} r={10} fill={C.gold} />
            {[0, 1].map(k => { const p = clamp01(ring * 1.4 - k * 0.4); return p > 0 && p < 1 ? <circle key={k} cx={130} cy={110} r={70 + 70 * p} fill="none" stroke={C.gold} strokeWidth={4} opacity={1 - p} /> : null; })}
          </g>
        ) : null}
      </svg>
      <Pop at="binary" d={26} x={120} y={560}>
        <div style={{fontFamily: monoStack(MONO), fontSize: 30, color: C.green, background: R.term, borderRadius: 12, padding: '10px 22px'}}>Hello, world!</div>
      </Pop>
      <Pop at="binary" d={30} x={120} y={640}><Illus t="for example" rel /></Pop>
      <Lab x={1020} y={290} s={30} c={C.teal} wt={800}>library crate</Lab>
      {/* a cookbook: a library is something others cook from */}
      {S.on('library') ? (
        <div style={{position: 'absolute', left: 1040, top: 360, width: 700, height: 360, perspective: 1400}}>
          <div style={{position: 'absolute', left: 350, top: 0, width: 350, height: 360, borderRadius: '6px 14px 14px 6px', background: '#2b2f38', border: `3px solid ${rgba(C.teal, 0.6)}`, boxSizing: 'border-box', padding: '28px 26px'}}>
            {['random', 'thread_rng', 'gen_range'].map((fn, k) => (
              <div key={fn} style={{fontFamily: MONO, fontSize: 30, fontWeight: 600, color: R.fn, marginBottom: 20, opacity: clamp01(open * 3 - 1 - k * 0.4)}}>{fn}</div>
            ))}
          </div>
          <div style={{position: 'absolute', left: 0, top: 0, width: 350, height: 360, transformOrigin: '100% 50%', transform: `rotateY(${lerp(180, 0, open)}deg)`, backfaceVisibility: 'hidden',
            borderRadius: '14px 6px 6px 14px', background: open > 0.5 ? '#2b2f38' : rgba(C.teal, 0.85), border: `3px solid ${rgba(C.teal, 0.6)}`, boxSizing: 'border-box', padding: 26}}>
            <div style={{fontFamily: MONO, fontSize: 40, fontWeight: 800, color: open > 0.5 ? C.teal : C.bg}}>rand</div>
          </div>
        </div>
      ) : null}
      <Svg>
        <Arrow x1={1180} y1={860} x2={1460} y2={720} at="share" color={C.teal} bend={-30} />
        <Arrow x1={1640} y1={860} x2={1580} y2={720} at="share" d={6} color={C.teal} bend={20} />
      </Svg>
      {share > 0 ? (
        <>
          <div style={{position: 'absolute', left: 1080, top: 860, opacity: share, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.text, background: C.panel2, border: `2px solid ${C.line}`, borderRadius: 10, padding: '8px 16px'}}>project A</div>
          <div style={{position: 'absolute', left: 1580, top: 860, opacity: share, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.text, background: C.panel2, border: `2px solid ${C.line}`, borderRadius: 10, padding: '8px 16px'}}>project B</div>
        </>
      ) : null}
      <Pop at="library" d={20} x={1580} y={300}><Illus t="illustration" rel /></Pop>
      <Pop at="usually" x={1020} y={950}><Lab x={0} y={0} s={28} c={C.dim} wt={600}>"crate" usually means a library</Lab></Pop>
    </>
  );
};

export const S0103: React.FC = () => {
  const S = useS();
  const sheet = S.ease('toml', 22);
  const search = S.lin('never', 34);
  const tag = S.sp('conv');
  const TX = 1060, TY = 300, TW = 720, TH = 430;
  const tomlLines = ['[package]', 'name = "my-project"', 'version = "0.1.0"', 'edition = "2024"', '', '[dependencies]'];
  return (
    <>
      <H color={C.gold}>A package is what Cargo builds</H>
      <TerminalCard x={100} y={300} w={900} s={24} at="package" cmd="cargo new my-project" cmdAt="new" lines={[
        {t: '    Creating binary (application) `my-project` package', at: 'new', d: 26},
        {t: 'note: see more `Cargo.toml` keys and their definitions at', at: 'new', d: 30},
        {t: 'https://doc.rust-lang.org/cargo/reference/manifest.html', at: 'new', d: 30, c: C.dim},
        {t: '$ ls my-project', at: 'new', d: 40},
        {t: 'Cargo.toml', at: 'new', d: 46},
        {t: 'src', at: 'new', d: 48},
        {t: '$ ls my-project/src', at: 'new', d: 56},
        {t: 'main.rs', at: 'new', d: 62, c: S.on('conv') ? C.teal : undefined},
      ]} />
      {/* Cargo.toml unfolding as a written sheet (paper): the package's written description */}
      {sheet > 0 ? (
        <div style={{position: 'absolute', left: TX, top: TY, width: TW, height: TH, transformOrigin: '50% 0', transform: `scaleY(${sheet})`, opacity: Math.min(1, sheet * 2)}}>
          <Fx w={TW} h={TH} effects={[paper({amount: 0.9, colorFront: '#e9e2d0', colorBack: '#f6f1e4', contrast: 0.35, roughness: 0.35, fiber: 0.35, crumples: 0.25, folds: 0.5, foldCount: 3, drops: 0.1, seed: 7, scale: 0.7})]}>
            <div style={{position: 'absolute', inset: 0, background: '#efe8d6', borderRadius: 10}} />
          </Fx>
          <div style={{position: 'absolute', left: 30, top: 18, fontFamily: FONT, fontSize: 22, fontWeight: 800, letterSpacing: 2, color: '#6b6250', textTransform: 'uppercase'}}>Cargo.toml</div>
          {tomlLines.map((l, i) => (
            <div key={i} style={{position: 'absolute', left: 30, top: 70 + i * 52, fontFamily: monoStack(MONO), fontSize: 32, fontWeight: 600, whiteSpace: 'pre',
              color: l.startsWith('[') ? '#5b3fa8' : '#2a2620'}}>{l.replace(/"([^"]*)"/, '"$1"')}</div>
          ))}
          {/* a dotted search line runs down the sheet and finds nothing */}
          {search > 0 && search < 1 ? <div style={{position: 'absolute', left: 16, right: 16, top: 60 + search * 330, height: 0, borderTop: `3px dashed ${rgba(C.red, 0.8)}`}} /> : null}
          {search >= 1 ? <div style={{position: 'absolute', right: 26, bottom: 18, fontFamily: FONT, fontSize: 26, fontWeight: 800, color: '#a3332f'}}>no src/main.rs here</div> : null}
        </div>
      ) : null}
      <Pop at="toml" d={10} x={1630} y={260}><Illus t="texture: illustration" rel /></Pop>
      {S.on('conv') ? (
        <div style={{position: 'absolute', left: 260, top: 300 + 46 + 22 + 8 * 36, opacity: Math.min(1, tag * 1.5), transform: `translateX(${(1 - tag) * 20}px)`, fontFamily: FONT, fontSize: 24, fontWeight: 800, color: C.bg, background: C.teal, borderRadius: 8, padding: '3px 12px'}}>binary crate root, by convention</div>
      ) : null}
      <Pop at="lib" x={1060} y={780}><Lab x={0} y={0} s={28} c={C.text} wt={600}><span style={{fontFamily: MONO, color: C.teal}}>src/lib.rs</span>, if present: a library crate, same name</Lab></Pop>
      <Pop at="hands" x={1060} y={840}><Lab x={0} y={0} s={28} c={C.dim} wt={600}>Cargo hands the crate roots to <span style={{fontFamily: MONO, color: C.text}}>rustc</span></Lab></Pop>
    </>
  );
};

export const S0104: React.FC = () => {
  const S = useS();
  const tiles = [{t: 'my-project', c: C.blue}, {t: 'second', c: C.blue}, {t: 'libmy_project.rlib', c: C.teal}];
  const bounce = S.at('three', 40);
  const bp = interpolate(S.f, [bounce, bounce + 12, bounce + 22, bounce + 34], [0, 1, 0.75, 0], CL);
  return (
    <>
      <H color={C.gold}>Many binaries, one library</H>
      <FileTree x={120} y={300} s={28} row={52} items={[
        {name: 'my-project', depth: 0, dir: true, at: 'rules'},
        {name: 'Cargo.toml', depth: 1, at: 'rules'},
        {name: 'src', depth: 1, dir: true, at: 'rules'},
        {name: 'lib.rs', depth: 2, at: 'rules', d: 4},
        {name: 'main.rs', depth: 2, at: 'rules', d: 8},
        {name: 'bin', depth: 2, dir: true, at: 'bin'},
        {name: 'second.rs', depth: 3, at: 'bin', d: 6},
      ]} />
      {/* the tray of build products */}
      <In at="three" x={640} y={300} w={560} h={330} from="fade">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 18, border: `3px solid ${rgba(C.slate, 0.5)}`, background: rgba(C.panel2, 0.6)}}>
          <div style={{fontFamily: MONO, fontSize: 24, color: C.dim, padding: '12px 20px'}}>target/debug</div>
        </div>
      </In>
      {tiles.map((tl, i) => {
        if (!S.on('three', i * 8)) return null;
        const p = S.sp('three', i * 8, {damping: 12});
        return (
          <div key={i} style={{position: 'absolute', left: 670, top: lerp(220, 360 + i * 82, p), width: 500, height: 64, boxSizing: 'border-box', borderRadius: 12, background: rgba(tl.c, 0.18), border: `2.5px solid ${tl.c}`, opacity: Math.min(1, p * 2),
            display: 'flex', alignItems: 'center', gap: 14, padding: '0 18px', fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.text}}>
            <span style={{fontFamily: FONT, fontSize: 18, fontWeight: 800, color: tl.c, letterSpacing: 1.5, textTransform: 'uppercase'}}>{i < 2 ? 'program' : 'library'}</span>{tl.t}
          </div>
        );
      })}
      {/* a second library tile tries the library slot and bounces off */}
      {bp > 0 ? (
        <div style={{position: 'absolute', left: 1220, top: lerp(360, 524, bp), width: 230, height: 60, opacity: bp, borderRadius: 12, border: `2.5px dashed ${C.red}`, background: rgba(C.red, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 24, color: C.red, transform: `rotate(${bp * 8}deg)`}}>lib.rs #2</div>
      ) : null}
      <Pop at="one" d={20} x={640} y={660}><Lab x={0} y={0} s={28} c={C.text} wt={700}>binaries: any number <span style={{color: C.dim}}>·</span> library: at most one <span style={{color: C.dim}}>·</span> at least one crate</Lab></Pop>
      <TerminalCard x={120} y={760} w={1700} s={18} at="refuse" cmd="cargo run" cmdAt="refuse" lines={OUT_PKG_RUN.split('\n').map((t, i) => ({t, at: 'refuse', d: 20 + i * 4, c: i === 0 ? C.red : undefined}))} />
      {S.on('ask') ? (
        <div style={{position: 'absolute', left: 120 + 32 + 11 * 18 * 0.6, top: 760 + 46 + 22, height: 27, lineHeight: '27px', fontFamily: monoStack(MONO), fontSize: 18, color: C.gold, whiteSpace: 'pre'}}>
          {' --bin second'.slice(0, Math.floor(13 * S.lin('ask', 20)))}
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- 2 The rules on one card
export const S0201: React.FC = () => {
  const S = useS();
  const card = S.ease('card', 18);
  const grid = S.ease('card', 30, 6);
  const shrink = S.ease('r5', 26, 70);
  const rows: {k: string; t: React.ReactNode}[] = [
    {k: 'r1', t: <>Start from the <b style={{color: C.teal}}>crate root</b>: <M>src/lib.rs</M> or <M>src/main.rs</M></>},
    {k: 'r2', t: <>Declare modules there: <M>mod garden;</M></>},
    {k: 'r3', t: <>Declare submodules in other files: <M>mod vegetables;</M> in <M>src/garden.rs</M></>},
    {k: 'r4', t: <>Reach items by path: <M>crate::garden::vegetables::Asparagus</M></>},
    {k: 'r5', t: <>Private to parents unless <M c={C.violet}>pub</M>; <M c={C.violet}>use</M> makes a shortcut</>},
  ];
  const CX = 220, CY = 270, CW = 1480, CH = 680, RH = 112;
  const cands = [{k: 'c1', t: 'inline { … }'}, {k: 'c2', t: 'src/garden.rs'}, {k: 'c3', t: 'src/garden/mod.rs'}];
  return (
    <div style={{position: 'absolute', inset: 0, transformOrigin: `${CX}px ${CY}px`, transform: `scale(${lerp(1, 0.42, shrink)}) translate(${lerp(0, -160, shrink)}px, ${lerp(0, -230, shrink)}px)`}}>
      <div style={{position: 'absolute', left: CX, top: CY, width: CW, height: CH, opacity: card, borderRadius: 22, background: C.panel, border: `2px solid ${rgba(C.slate, 0.4)}`, borderTop: `6px solid ${C.gold}`, overflow: 'hidden'}}>
        {/* the ruled grid behind the card (gridlines): the rules, laid out to look up */}
        <Fx w={CW} h={CH} effects={[gridlines({gridSize: RH / 2, lineWidth: 1.5, lineColor: rgba(C.slate, 0.55 * grid), backgroundColor: 'transparent'})]}>
          <div style={{position: 'absolute', inset: 0, background: `radial-gradient(circle at 50% 50%, ${rgba(C.panel2, 1)} ${grid * 120}%, transparent ${grid * 120 + 1}%)`}} />
        </Fx>
        <div style={{position: 'absolute', left: 36, top: 18, fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.gold, letterSpacing: 2, textTransform: 'uppercase'}}>Modules: the rules</div>
        {rows.map((r, i) => {
          if (!S.on(r.k)) return null;
          const p = S.ease(r.k, 16);
          return (
            <div key={r.k} style={{position: 'absolute', left: 36, top: 84 + i * RH, width: CW - 72, height: RH - 10, display: 'flex', alignItems: 'center', gap: 22, opacity: p, transform: `translateX(${(1 - p) * -20}px)`}}>
              <div style={{width: 54, height: 54, borderRadius: 27, background: rgba(C.gold, 0.2), border: `2px solid ${C.gold}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 28, fontWeight: 800, color: C.gold, flex: 'none'}}>{i + 1}</div>
              <div style={{fontFamily: FONT, fontSize: 34, fontWeight: 600, color: C.text}}>{r.t}</div>
            </div>
          );
        })}
        {/* rule 2's candidates, in the order the compiler tries them */}
        <div style={{position: 'absolute', left: 760, top: 84 + RH + 30, display: 'flex', gap: 12}}>
          {cands.map((c, i) => S.on(c.k) ? (
            <div key={c.k} style={{opacity: S.ease(c.k, 10), fontFamily: MONO, fontSize: 21, fontWeight: 700, color: C.teal, background: rgba(C.teal, 0.12), border: `2px solid ${rgba(C.teal, 0.6)}`, borderRadius: 8, padding: '4px 10px', whiteSpace: 'nowrap'}}>
              <span style={{color: C.dim, marginRight: 6}}>{i + 1}.</span>{c.t}
            </div>
          ) : null)}
        </div>
      </div>
    </div>
  );
};
const M: React.FC<{c?: string; children: React.ReactNode}> = ({c = C.teal, children}) => <span style={{fontFamily: monoStack(MONO), fontSize: '0.88em', color: c, fontWeight: 600}}>{children}</span>;

export const S0202: React.FC = () => {
  const S = useS();
  const lit1 = S.on('pubmod'), lit2 = S.on('garden');
  return (
    <>
      <H color={C.gold}>A small backyard</H>
      <FileTree x={110} y={300} s={28} row={54} items={[
        {name: 'backyard', depth: 0, dir: true, at: 'yard'},
        {name: 'Cargo.toml', depth: 1, at: 'yard', d: 3},
        {name: 'src', depth: 1, dir: true, at: 'yard', d: 6},
        {name: 'garden', depth: 2, dir: true, at: 'yard', d: 9},
        {name: 'vegetables.rs', depth: 3, at: 'yard', d: 12, glow: [{at: 'garden', c: C.green}]},
        {name: 'garden.rs', depth: 2, at: 'yard', d: 15, glow: [{at: 'pubmod', c: C.gold}]},
        {name: 'main.rs', depth: 2, at: 'yard', d: 18},
      ]} />
      <RustCard x={560} y={290} s={24} at="main" title="src/main.rs" code={BY_MAIN} hl={[{line: 2, at: 'pubmod', color: C.gold}]} />
      <RustCard x={1260} y={290} s={24} at="garden" title="src/garden.rs" code={BY_GARDEN} hl={[{line: 0, at: 'garden', color: C.green}]} />
      <RustCard x={1260} y={460} s={24} at="veg" title="src/garden/vegetables.rs" code={BY_VEG} />
      <TerminalCard x={560} y={700} w={1260} s={24} at="run" cmd="cargo run" cmdAt="run" lines={OUT_BACKYARD.split('\n').map((t, i) => ({t, at: 'run', d: 18 + i * 5}))} />
      {lit1 && !lit2 ? null : null}
    </>
  );
};

// ---------------------------------------------------------------- 3 Modules make a tree
// the cutlery tray: one compartment front_of_house, divided into hosting and serving
const TRAY = {x: 1080, y: 300, w: 700, h: 560};
export const S0301: React.FC = () => {
  const S = useS();
  const tray = S.ease('front', 18);
  const code = R7_1.split('\n');
  // lines of R7_1 that are fn lines, with the compartment they drop into
  const fns = [{t: 'add_to_waitlist', box: 0, line: 2, k: 'hosting'}, {t: 'seat_at_table', box: 0, line: 4, k: 'hosting'},
    {t: 'take_order', box: 1, line: 8, k: 'serving'}, {t: 'serve_order', box: 1, line: 10, k: 'serving'}, {t: 'take_payment', box: 1, line: 12, k: 'serving'}];
  const lineAt: (string | undefined)[] = code.map((_, i) => i <= 1 ? 'lib' : i <= 6 ? 'hosting' : i <= 14 ? 'serving' : 'serving');
  const comps = [{t: 'hosting', x: 30, w: 300, k: 'hosting'}, {t: 'serving', x: 360, w: 310, k: 'serving'}];
  return (
    <>
      <H color={C.teal}>A restaurant, in modules</H>
      <TerminalCard x={110} y={270} w={860} s={24} at="lib" cmd="cargo new restaurant --lib" lines={[]} />
      <RustCard x={110} y={400} s={22} at="lib" title="src/lib.rs" code={R7_1} lineAt={lineAt} />
      {tray > 0 ? (
        <div style={{position: 'absolute', left: TRAY.x, top: TRAY.y, width: TRAY.w, height: TRAY.h, opacity: tray, transform: `translateX(${(1 - tray) * 60}px)`}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 26, background: '#3b3226', border: '6px solid #5a4a36', boxShadow: '0 20px 50px rgba(0,0,0,0.5)'}} />
          <div style={{position: 'absolute', left: 24, top: 14, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: S.on('hosting') ? C.teal : '#c9b89a'}}>front_of_house</div>
          {comps.map(cp => (
            <div key={cp.t} style={{position: 'absolute', left: cp.x, top: 70, width: cp.w, height: 460, borderRadius: 16, background: '#2c251c', border: `4px solid ${S.on(cp.k) ? C.teal : '#5a4a36'}`}}>
              <div style={{position: 'absolute', left: 14, top: 10, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: S.on(cp.k) ? C.teal : '#c9b89a'}}>{cp.t}</div>
            </div>
          ))}
        </div>
      ) : null}
      {fns.map((fn, i) => {
        const k = fn.k;
        const idx = fns.filter(g => g.box === fn.box).indexOf(fn);
        if (!S.on(k, 8 + idx * 10)) return null;
        const p = S.sp(k, 8 + idx * 10, {damping: 13});
        const cp = comps[fn.box];
        return <Utensil key={i} x={TRAY.x + cp.x + 22} y={lerp(TRAY.y - 60, TRAY.y + 130 + idx * 120, p)} t={fn.t} o={Math.min(1, p * 2)} />;
      })}
      <Pop at="front" d={14} x={1080} y={880}><Illus rel /></Pop>
      <Pop at="group" x={650} y={945}><Lab x={0} y={0} s={30} c={C.text} wt={600}>Modules group related code and name the reason it belongs together.</Lab></Pop>
    </>
  );
};
/** A utensil-shaped tag: a function's name dropped into a compartment. */
const Utensil: React.FC<{x: number; y: number; t: string; o: number}> = ({x, y, t, o}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, display: 'flex', alignItems: 'center'}}>
    <svg width={44} height={40} viewBox="0 0 44 40"><ellipse cx={14} cy={20} rx={13} ry={15} fill="#c9ccd3" /><rect x={24} y={16} width={20} height={8} rx={4} fill="#c9ccd3" /></svg>
    <div style={{marginLeft: -4, fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.bg, background: '#c9ccd3', borderRadius: '0 10px 10px 0', padding: '6px 12px'}}>{t}</div>
  </div>
);

export const TREE_OPTS = {x: 170, y: 400, colW: 330, rowH: 78, s: 30};
export const S0302: React.FC = () => {
  const S = useS();
  const tree = S.ease('roots', 20);
  const dir = S.ease('dir', 18);
  const L = treeLayout(RESTAURANT, TREE_OPTS);
  const listing = ['/front_of_house/hosting/add_to_waitlist', '/front_of_house/hosting/seat_at_table', '/front_of_house/serving/take_order', '/front_of_house/serving/serve_order', '/front_of_house/serving/take_payment'];
  return (
    <>
      <H color={C.teal}>The module tree</H>
      {/* the tray lifts away as its compartments re-form as the tree */}
      {tree < 1 ? (
        <div style={{position: 'absolute', left: TRAY.x, top: TRAY.y, width: TRAY.w, height: TRAY.h, opacity: 1 - tree, transform: `translateY(${-tree * 120}px) rotate(${-tree * 12}deg)`, borderRadius: 26, background: '#3b3226', border: '6px solid #5a4a36'}} />
      ) : null}
      <div style={{position: 'absolute', inset: 0, opacity: tree, transform: `translateY(${(1 - tree) * 30}px)`}}>
        <ModuleTree nodes={RESTAURANT} opts={TREE_OPTS}
          pulse={[{ids: ['hosting', 'serving'], at: 'siblings'}]}
          litEdges={[{child: 'hosting', at: 'parent', c: C.gold}, {child: 'serving', at: 'parent', c: C.gold}]} />
      </div>
      <Pop at="roots" d={10} x={L.crate.x - 10} y={L.crate.y + 64}><Lab x={0} y={0} s={22} c={C.violet} wt={700}>root module</Lab></Pop>
      <Pop at="siblings" x={L.hosting.x + 180} y={L.hosting.y - 50}><Lab x={0} y={0} s={24} c={C.gold}>siblings</Lab></Pop>
      <Pop at="parent" x={L.front_of_house.x - 10} y={L.front_of_house.y - 48}><Lab x={0} y={0} s={24} c={C.gold}>parent</Lab></Pop>
      {dir > 0 ? (
        <div style={{position: 'absolute', left: 170, top: 820, opacity: dir * 0.85, transform: `translateY(${(1 - dir) * 20}px)`}}>
          {listing.map((l, i) => <div key={i} style={{fontFamily: MONO, fontSize: 24, color: C.dim, lineHeight: '34px'}}>{l}</div>)}
        </div>
      ) : null}
      <Pop at="name" x={1200} y={900}><Lab x={0} y={0} s={34} c={C.text} wt={700}>How do you <span style={{color: C.gold}}>name</span> something in it?</Lab></Pop>
    </>
  );
};
