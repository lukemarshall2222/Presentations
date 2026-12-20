// A project with Lake: three run-frames; lake new and the folder card; modules pulled together by imports (D3 force graph);
// lake build with the Rough.js hachure progress bar; the lakefile's brackets, target flags and the default arrow.
import React, {useMemo} from 'react';
import rough from 'roughjs';
import {C, FONT, H, Svg, useS, rgba, interpolate, CL} from '../kit';
import {LeanCard, leanGeom, paintLean} from '../lean';
import {Term, termG} from '../term';
import {Illus, Lab} from '../motifs';
import {Folder, FileCard, mono, lerp, path, smooth, cl01} from '../world';
import {bakeGraph, GNode, GLink, nodeW} from '../graph';
import {LAKE_NEW, FILES, TOOLCHAIN, GITIGNORE, BASIC, GREETING_LEAN, MAIN_LEAN, LAKE_BUILD_RAW, BUILD_RAW, BIN_RUN_RAW, HELLO_WORLD, LAKE_EXE_RAW,
  LAKEFILE, LIB_BUILD_RAW, BUILD_LIB_DONE, LS_BIN_RAW, LS_ERR, LAKE_INIT_RAW, inDir} from '../code';

// ------------------------------------------------------------------ S0401 Beyond one file
const FR = [
  {x: 90, w: 380, h: 320, label: 'the editor', cmd: '#eval'},
  {x: 520, w: 460, h: 400, label: 'one file', cmd: 'lean --run'},
  {x: 1030, w: 800, h: 600, label: 'a project', cmd: 'lake'},
];
const BOT = 960;
export const S0401: React.FC = () => {
  const S = useS();
  const lit1 = S.ease('fine', 12) * (1 - S.ease('split', 12, 30));
  const lit2 = S.ease('split', 14, 30);
  const split = S.ease('split', 32);
  const card = (t: string, x: number, y: number, edge: string, o = 1, extra?: React.ReactNode) => (
    <div style={{position: 'absolute', left: x, top: y, width: 230, height: 64, opacity: o, borderRadius: 12, background: 'linear-gradient(180deg, #2b313b, #222730)', border: `2px solid ${rgba(edge, 0.6)}`, borderLeft: `8px solid ${edge}`,
      display: 'flex', alignItems: 'center', paddingLeft: 18, boxSizing: 'border-box', fontFamily: mono, fontSize: 24, fontWeight: 700, color: C.text, boxShadow: '0 10px 22px rgba(0,0,0,0.4)'}}>{t}{extra}</div>
  );
  // the one file splits into three that slide into the project frame
  const f2 = FR[1], f3 = FR[2];
  const fx0 = f2.x + (f2.w - 230) / 2, fy0 = BOT - f2.h + 190;
  const dest = [[f3.x + 70, BOT - f3.h + 250], [f3.x + 70, BOT - f3.h + 340], [f3.x + 70, BOT - f3.h + 430]];
  const names = ['Main.lean', 'Greeting.lean', 'Basic.lean'];
  const tomlDrop = S.ease('toml', 18);
  return (<>
    <H at="frames" color={C.violet}>Beyond one file</H>
    {FR.map((fr, i) => {
      const lit = i === 1 ? lit1 : i === 2 ? lit2 : 0;
      const p = S.sp('frames', i * 6);
      return (
        <div key={i} style={{position: 'absolute', left: fr.x, top: BOT - fr.h, width: fr.w, height: fr.h, borderRadius: 28, opacity: Math.min(1, p * 1.5), transform: `translateY(${(1 - p) * 30}px)`,
          border: `3px solid ${rgba(i === 2 ? C.violet : C.blue, 0.35 + 0.65 * lit)}`, background: rgba(i === 2 ? C.violet : C.blue, 0.04 + 0.08 * lit), boxShadow: lit > 0 ? `0 0 ${40 * lit}px ${rgba(i === 2 ? C.violet : C.blue, 0.35 * lit)}` : undefined}}>
          <div style={{position: 'absolute', left: 26, top: 20, fontFamily: FONT, fontSize: 32, fontWeight: 800, color: C.text}}>{fr.label}</div>
          <div style={{position: 'absolute', left: 26, top: 66, fontFamily: mono, fontSize: 28, fontWeight: 700, color: C.blue}}>{fr.cmd}</div>
        </div>
      );
    })}
    {/* the editor: one expression */}
    <div style={{position: 'absolute', left: FR[0].x + 30, top: BOT - FR[0].h + 150, fontFamily: mono, fontSize: 28, whiteSpace: 'pre', opacity: S.ease('frames', 12, 10)}}>{paintLean('#eval 1 + 2', 'e')}</div>
    {/* the one file, then three */}
    {split < 1 ? card('File.lean', fx0, fy0, C.slate, S.ease('frames', 12, 14) * (1 - smooth((split - 0.2) / 0.3))) : null}
    {split > 0 ? names.map((n, i) => {
      const spread = smooth(split / 0.35), move = smooth((split - 0.35) / 0.65);
      const x = lerp(fx0 + (i - 1) * 30 * spread, dest[i][0], move), y = lerp(fy0 + (i - 1) * 76 * spread, dest[i][1], move);
      return <React.Fragment key={i}>{card(n, x, y, i === 0 ? C.blue : C.gold, Math.min(1, split * 4))}</React.Fragment>;
    }) : null}
    {S.on('compile') ? <div style={{position: 'absolute', left: f3.x + 420, top: BOT - f3.h + 232, opacity: S.ease('compile', 12)}}>
      <div style={{width: 300, padding: '14px 20px', borderRadius: 14, background: rgba(C.green, 0.1), border: `2px solid ${rgba(C.green, 0.7)}`, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.green, lineHeight: 1.25}}>compiled ahead of time: an executable</div>
    </div> : null}
    {S.on('lake') ? <div style={{position: 'absolute', left: f3.x + 420, top: BOT - f3.h + 110, opacity: S.ease('lake', 12), fontFamily: FONT, fontSize: 56, fontWeight: 800, color: C.violet}}>Lake{S.on('make') ? <span style={{fontSize: 34, color: C.text, opacity: S.ease('make', 12)}}> = Lean Make</span> : null}</div> : null}
    {/* the lakefile drops in on top */}
    {tomlDrop > 0 ? <div style={{position: 'absolute', left: f3.x + 420, top: BOT - f3.h + 362 - (1 - tomlDrop) * 160, opacity: Math.min(1, tomlDrop * 2), width: 330, borderRadius: 12, background: 'linear-gradient(180deg, #2f3540, #252a33)', border: `2px solid ${rgba(C.gold, 0.7)}`, borderLeft: `8px solid ${C.gold}`, padding: '14px 18px', boxSizing: 'border-box', boxShadow: '0 14px 30px rgba(0,0,0,0.5)'}}>
      <div style={{fontFamily: mono, fontSize: 26, fontWeight: 700, color: C.text}}>lakefile.toml</div>
      {S.on('what') ? <div style={{fontFamily: FONT, fontSize: 23, fontWeight: 600, color: C.dim, marginTop: 8, opacity: S.ease('what', 12), lineHeight: 1.3}}>what to build,<br />what it depends on</div> : null}
    </div> : null}
    {S.on('inlean') ? <Lab x={f3.x + 420} y={BOT - 76} s={26} c={C.dim} o={S.ease('inlean', 12)}>or written in Lean itself</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0402 lake new
const FD = {x: 770, y: 200, w: 1080, h: 790};
const F = FILES.split('\n').map(l => l.replace(/^\.\//, ''));
export const S0402: React.FC = () => {
  const S = useS();
  // the files in the order they're named; each sets in on its phrase
  const order: {name: string; at: string; d?: number; edge: string; note?: string; dim?: boolean; back?: string}[] = [
    {name: 'Main.lean', at: 'main', edge: C.blue, note: 'main lives here'},
    {name: 'Greeting.lean', at: 'lib', edge: C.gold, note: 'library'},
    {name: 'Greeting/Basic.lean', at: 'lib', d: 12, edge: C.gold, note: 'library'},
    {name: 'lakefile.toml', at: 'toml', edge: C.violet, note: 'configuration'},
    {name: 'lean-toolchain', at: 'tool', edge: C.teal, back: TOOLCHAIN},
    {name: '.gitignore', at: 'ignore', edge: C.slate, back: GITIGNORE},
    {name: 'README.md', at: 'ignore', d: 24, edge: C.slate, dim: true, note: 'also made'},
    {name: '.github/workflows/lean_action_ci.yml', at: 'ignore', d: 30, edge: C.slate, dim: true, note: 'also made'},
  ];
  void F;
  const open = S.ease('files', 16);
  const grow = S.ease('logic', 16), shrink = S.ease('wrap', 16);
  const gitB = S.sp('git');
  return (<>
    <H at="cmd" color={C.violet}>lake new</H>
    <Term x={70} y={230} w={620} s={30} at="cmd" lines={[{t: LAKE_NEW, k: 'cmd', at: 'cmd', d: 8}]} rows={2} exit={0} exitAt={S.at('cmd', 46)} />
    {S.on('empty') ? <Lab x={70} y={470} w={620} s={26} c={C.dim} o={S.ease('empty', 12)} style={{lineHeight: 1.3}}>run where nothing called <span style={{fontFamily: mono, color: C.text}}>greeting</span> exists yet</Lab> : null}
    {S.on('init') ? <>
      <Term x={70} y={600} w={620} s={30} at="init" lines={[{t: LAKE_INIT_RAW.match(/lake init \w+/)![0], k: 'cmd', at: 'init', d: 8}]} rows={1} />
      <Lab x={70} y={770} w={620} s={26} c={C.dim} o={S.ease('init', 12, 10)} style={{lineHeight: 1.3}}>in a folder that already exists: the same set of files</Lab>
    </> : null}
    {open > 0 ? <Folder x={FD.x} y={FD.y + (1 - open) * 40} w={FD.w} h={FD.h} name="greeting" o={open}
      badge={S.on('git') ? <div style={{padding: '4px 14px', borderRadius: 10, background: rgba(C.orange, 0.2), border: `2px solid ${C.orange}`, fontFamily: mono, fontSize: 24, fontWeight: 700, color: C.orange, transform: `scale(${gitB})`}}>git</div> : null} /> : null}
    {order.map((o, i) => {
      const f0 = S.at(o.at, o.d ?? 0);
      if (S.f < f0) return null;
      const p = S.ease(o.at, 14, o.d ?? 0);
      const isLib = o.edge === C.gold, isMain = o.name === 'Main.lean';
      const sc = isLib ? 1 + 0.03 * grow : isMain ? 1 - 0.12 * shrink : 1;
      const flip = o.back ? S.ease(o.at, 16, (o.d ?? 0) + 26) : 0;
      return <FileCard key={i} x={FD.x + 30} y={FD.y + 80 + i * 86 + (1 - p) * 20} w={FD.w - 100} h={68} name={o.name} edge={o.edge} note={o.note} dim={o.dim} o={p} scale={sc} flip={flip}
        back={o.back ? <span style={{fontFamily: mono, fontSize: 28, fontWeight: 700, color: C.gold}}>{o.back}</span> : undefined} />;
    })}
  </>);
};

// ------------------------------------------------------------------ S0403 Who imports whom
const GB = {cx: 1460, cy: 560, w: 740, h: 520};
const CB = {x: 70, s: 22};
export const S0403: React.FC = () => {
  const S = useS();
  const basicL = BASIC.split('\n'), grL = GREETING_LEAN.split('\n'), mainL = MAIN_LEAN.split('\n');
  const y1 = 220, h1 = 42 + 22 + 32 * basicL.length, y2 = y1 + h1 + 22, h2 = 42 + 22 + 32 * grL.length, y3 = y2 + h2 + 22;
  const gm = leanGeom(CB.x, y3, CB.s, true);
  const I1 = S.at('imp1'), I2 = S.at('imp2');
  const frames = useMemo(() => bakeGraph({'Greeting.Basic': [-150, 120], Greeting: [60, -120], Main: [170, 140]}, [], [{f: I1, link: ['Greeting', 'Greeting.Basic']}, {f: I2, link: ['Main', 'Greeting']}], Math.max(I2 + 200, S.dur + 2)), [I1, I2, S.dur]);
  const fr = frames[Math.max(0, Math.min(frames.length - 1, S.f))];
  const P = (id: string) => ({x: GB.cx + fr[id].x, y: GB.cy + fr[id].y});
  const l1 = S.ease('imp1', 14), l2 = S.ease('imp2', 14);
  const dots = S.ease('dots', 14);
  // "world" travels Basic → Greeting → Main → the {hello} hole
  const U = S.at('use');
  const hole = {x: gm.col(mainL[3].indexOf('{hello}')), y: gm.line(4)};
  const t = S.f - U;
  const knots: [number, {x: number; y: number}][] = [[0, P('Greeting.Basic')], [14, P('Greeting')], [28, P('Main')], [48, {x: hole.x + 10, y: hole.y + 2}]];
  let wp: {x: number; y: number} | null = null;
  if (t >= 0 && t < 48) { for (let i = 0; i < 3; i++) if (t < knots[i + 1][0]) { const u = smooth((t - knots[i][0]) / (knots[i + 1][0] - knots[i][0])); wp = {x: lerp(knots[i][1].x, knots[i + 1][1].x, u), y: lerp(knots[i][1].y, knots[i + 1][1].y, u)}; break; } }
  const filled = S.f >= U + 48;
  const enter = S.ease('basic', 14);
  return (<>
    <H at="basic" color={C.blue}>Who imports whom</H>
    <LeanCard x={CB.x} y={y1} w={560} s={CB.s} title="Greeting/Basic.lean" at="basic" lines={basicL} hl={[{at: 'basic', a: 1, b: 1, c: C.gold, until: 'imp1'}]} />
    <LeanCard x={CB.x} y={y2} w={930} s={CB.s} title="Greeting.lean" at="basic" d={6} lines={grL} hl={[{at: 'imp1', a: 3, b: 3, c: C.blue, until: 'imp2'}]} />
    <LeanCard x={CB.x} y={y3} w={620} s={CB.s} title="Main.lean" at="basic" d={12} lines={mainL} hl={[{at: 'imp2', a: 1, b: 1, c: C.blue, until: 'use'}, {at: 'use', a: 4, b: 4, c: C.gold}]} />
    {filled ? <div style={{position: 'absolute', left: hole.x - 4, top: hole.y + 2, height: gm.lh - 4, padding: '0 6px', borderRadius: 6, background: '#111318', border: `2px solid ${C.gold}`, fontFamily: mono, fontSize: CB.s, lineHeight: `${gm.lh - 8}px`, color: C.gold, transform: `scale(${S.sp(U + 48)})`}}>world</div> : null}
    {S.on('prints') ? <div style={{position: 'absolute', left: CB.x, top: gm.line(5) + 30, opacity: S.ease('prints', 12), display: 'flex', gap: 16, alignItems: 'center'}}>
      <span style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.dim}}>prints</span>
      <span style={{fontFamily: mono, fontSize: 30, color: C.text, background: '#101216', border: `2px solid ${rgba(C.slate, 0.4)}`, borderRadius: 10, padding: '4px 16px'}}>{HELLO_WORLD}</span>
    </div> : null}
    {/* the graph */}
    <div style={{opacity: enter}}>
      <Svg>
        <GLink a={P('Greeting')} b={P('Greeting.Basic')} p={l1} color={C.gold} />
        <GLink a={P('Main')} b={P('Greeting')} p={l2} color={C.blue} />
      </Svg>
      <GNode {...P('Main')} w={nodeW('Main')} label="Main" color={C.blue} />
      <GNode {...P('Greeting')} w={nodeW('Greeting')} label="Greeting" color={C.gold} glow={S.ease('avail', 12) * (1 - S.ease('dots', 12))} />
      <GNode {...P('Greeting.Basic')} w={nodeW('Greeting.Basic') + 30 * dots} color={C.gold}
        label={<>Greeting<span style={{display: 'inline-block', width: 14 * dots}} /><span style={{color: dots > 0.5 ? C.gold : C.text}}>{dots > 0.5 ? '/' : '.'}</span><span style={{display: 'inline-block', width: 14 * dots}} />Basic</>} />
      {dots > 0 ? <div style={{position: 'absolute', left: P('Greeting.Basic').x - 160, top: P('Greeting.Basic').y + 46, width: 320, textAlign: 'center', fontFamily: mono, fontSize: 24, color: C.dim, opacity: dots}}>Greeting/Basic.lean</div> : null}
    </div>
    {S.on('avail') ? <Lab x={GB.cx - GB.w / 2} y={GB.cy + GB.h / 2 - 10} w={GB.w} center s={24} c={C.dim} o={S.ease('avail', 12)}>import Greeting: everything in Basic too</Lab> : null}
    {wp ? <div style={{position: 'absolute', left: wp.x - 50, top: wp.y - 22, padding: '4px 12px', borderRadius: 10, background: rgba(C.gold, 0.18), border: `2px solid ${C.gold}`, fontFamily: mono, fontSize: 26, fontWeight: 700, color: C.gold}}>"world"</div> : null}
  </>);
};

// ------------------------------------------------------------------ S0404 Build and run
const gen = rough.generator();
type RD = ReturnType<typeof gen.rectangle>;
const Rgh: React.FC<{d: RD; t?: number; ft?: number}> = ({d, t = 1, ft = t}) => {
  const ps = gen.toPaths(d);
  return <>{ps.map((p, i) => { const outline = i === ps.length - 1; const u = outline ? t : ft; return <path key={i} d={p.d} stroke={p.stroke} strokeWidth={p.strokeWidth} fill="none" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - u} strokeLinecap="round" opacity={u > 0 ? 1 : 0} />; })}</>;
};
const JOBS = BUILD_RAW.split('\n').filter(l => /^✔/.test(l)).map(l => { const m = /\[(\d+)\/(\d+)\] Built (\S+)/.exec(l)!; return {n: +m[1], of: +m[2], name: m[3], line: l.replace('(T)', '(…)')}; }).sort((a, b) => a.n - b.n);
const NJOBS = +/\((\d+) jobs\)/.exec(BUILD_RAW)![1]; // 11
export const S0404: React.FC = () => {
  const S = useS();
  const ST = S.at('steps');
  const lineAt = (i: number) => ST + 4 + i * 9;
  const doneAt = lineAt(JOBS.length);
  // each cell fills when its job prints; Lake's own steps fill in between
  const cellAt = (n: number) => {
    const j = JOBS.findIndex(x => x.n === n);
    if (j >= 0) return lineAt(j);
    const next = JOBS.findIndex(x => x.n > n);
    return next <= 0 ? ST : lineAt(next) - 5;
  };
  const summary = BUILD_RAW.split('\n').find(l => /^Build completed/.test(l))!;
  const lines = [
    {t: inDir(LAKE_BUILD_RAW), k: 'cmd' as const, at: 'build', d: 4},
    ...JOBS.map((j, i) => ({t: j.line, at: lineAt(i)})),
    {t: summary, at: doneAt},
    {t: inDir(BIN_RUN_RAW), k: 'cmd' as const, at: 'run', d: -30},
    {t: HELLO_WORLD, at: 'run', d: 10},
    {t: inDir(LAKE_EXE_RAW), k: 'cmd' as const, at: 'exe', d: -4},
    {t: HELLO_WORLD, at: 'exe', d: 26},
  ];
  const TG = {x: 70, y: 200, w: 900, s: 24};
  const BX = 70, BY = 830, BW = 1780, BH = 70, cw = BW / NJOBS;
  const cells = useMemo(() => Array.from({length: NJOBS}, (_, i) => gen.rectangle(BX + i * cw + 4, BY, cw - 8, BH, {seed: i + 3, roughness: 1.4, stroke: '#d9d4c7', strokeWidth: 2.5, fill: C.green, fillStyle: 'hachure', hachureGap: 9, fillWeight: 2.5})), []);
  const frameR = useMemo(() => gen.rectangle(BX - 10, BY - 10, BW + 20, BH + 20, {seed: 41, roughness: 1.2, stroke: C.green, strokeWidth: 5}), []);
  const bin = S.ease('bin', 14);
  return (<>
    <H at="build" color={C.green}>Build and run</H>
    <Term {...TG} at="build" lines={lines} rows={lines.length} />
    <Illus x={TG.x + TG.w - 220} y={TG.y + 8} t="output trimmed" o={S.ease('steps', 12)} />
    {S.on('steps') ? <Lab x={TG.x + TG.w + 40} y={TG.y + 60} w={820} s={24} c={C.dim} o={S.ease('steps', 12)}>build times shown as … ; the job lines arrive in a different order each run</Lab> : null}
    {/* the binary */}
    {bin > 0 ? <div style={{position: 'absolute', left: 1180, top: 330, opacity: bin, transform: `translateY(${(1 - bin) * 20}px)`, display: 'flex', alignItems: 'center', gap: 26}}>
      <svg width={96} height={120}><path d="M4,4 L64,4 L92,32 L92,116 L4,116 Z" fill="#2b313b" stroke={C.green} strokeWidth={4} /><path d="M64,4 L64,32 L92,32" fill="none" stroke={C.green} strokeWidth={4} />
        <text x={48} y={86} textAnchor="middle" fontFamily={mono} fontSize={26} fontWeight={700} fill={C.green}>01</text></svg>
      <div>
        <div style={{fontFamily: mono, fontSize: 30, color: C.dim}}>.lake/build/bin/</div>
        <div style={{fontFamily: mono, fontSize: 40, fontWeight: 700, color: C.text}}>greeting</div>
      </div>
    </div> : null}
    {S.on('exe') ? <Lab x={1180} y={540} w={640} s={26} c={C.dim} o={S.ease('exe', 12)} style={{lineHeight: 1.3}}><span style={{fontFamily: mono, color: C.blue}}>lake exe greeting</span>: builds if it needs to, then runs</Lab> : null}
    {/* the hachure progress bar: one cell per job */}
    <Svg>
      {cells.map((d, i) => { const f0 = cellAt(i + 1); return <Rgh key={i} d={d} t={S.on('build') ? S.ease('build', 14, 8 + i) : 0} ft={S.f < f0 ? 0 : interpolate(S.f, [f0, f0 + 10], [0, 1], CL)} />; })}
      <Rgh d={frameR} t={S.f < doneAt ? 0 : interpolate(S.f, [doneAt, doneAt + 18], [0, 1], CL)} ft={0} />
    </Svg>
    {Array.from({length: NJOBS}, (_, i) => {
      const j = JOBS.find(x => x.n === i + 1);
      const o = S.ease('build', 12, 12);
      const [a, b] = j ? (j.name.includes(':') ? [j.name.split(':')[0], ':' + j.name.split(':')[1]] : [j.name, '']) : ['', ''];
      return (
        <div key={i} style={{position: 'absolute', left: BX + i * cw, top: BY + BH + 10, width: cw, textAlign: 'center', opacity: o, fontFamily: FONT, fontSize: 21, fontWeight: 700, lineHeight: 1.15, color: j ? C.text : C.dim}}>
          {j ? <>{a}<br /><span style={{color: C.dim}}>{b}</span></> : <span style={{fontSize: 20}}>Lake</span>}
        </div>
      );
    })}
    {S.on('build') ? <Lab x={BX} y={BY - 46} s={24} c={C.dim} o={S.ease('build', 12, 10)}>{NJOBS} build jobs</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0405 The lakefile
const LK = {x: 110, y: 220, s: 34, w: 690};
export const S0405: React.FC = () => {
  const S = useS();
  const g = leanGeom(LK.x, LK.y, LK.s, true);
  const L = LAKEFILE.split('\n');
  const BRX = LK.x + LK.w + 30;
  const br = (a: number, b: number, label: string, k: number, color: string) => {
    const p = S.ease('three', 14, k * 8);
    if (p <= 0) return null;
    const ya = g.line(a) + 6, yb = g.line(b + 1) - 6;
    return (
      <g key={label} opacity={p}>
        <path d={`M${BRX},${ya} L${BRX + 18},${ya} L${BRX + 18},${yb} L${BRX},${yb}`} fill="none" stroke={color} strokeWidth={4} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} />
        <text x={BRX + 34} y={(ya + yb) / 2 + 10} fontFamily={FONT} fontSize={30} fontWeight={700} fill={color}>{label}</text>
      </g>
    );
  };
  // the target flags, and the arrow from defaultTargets
  const FLX = BRX + 222;
  const flagY = {lib: g.mid(5) + 18, exe: g.mid(8) + 34};
  const flag = (y: number, k: number) => {
    const p = S.sp('targets', k * 6);
    if (!S.on('targets', k * 6)) return null;
    return (
      <div style={{position: 'absolute', left: FLX, top: y - 30, opacity: Math.min(1, p * 1.5), transform: `scale(${p})`, transformOrigin: '0 100%'}}>
        <svg width={170} height={64}><line x1={6} y1={2} x2={6} y2={62} stroke={C.text} strokeWidth={4} /><path d="M8,4 L150,4 L132,22 L150,40 L8,40 Z" fill={rgba(C.green, 0.25)} stroke={C.green} strokeWidth={3} />
          <text x={22} y={31} fontFamily={FONT} fontSize={24} fontWeight={800} fill={C.green}>target</text></svg>
      </div>
    );
  };
  const swing = S.ease('named', 20);
  const ax1 = g.col(L[2].length) + 14, ay1 = g.mid(3);
  const toY = lerp(flagY.exe - 10, flagY.lib - 10, swing);
  const TT = {x: 1240, y: 600, w: 620, s: 20};
  const tl = [
    {t: inDir(LIB_BUILD_RAW), k: 'cmd' as const, at: 'named', d: 6},
    {t: BUILD_LIB_DONE, at: 'named', d: 30},
    {t: inDir(LS_BIN_RAW), k: 'cmd' as const, at: 'named', d: 38},
    {t: LS_ERR, at: 'named', d: 54},
  ];
  return (<>
    <H at="file" color={C.violet}>The lakefile</H>
    <LeanCard x={LK.x} y={LK.y} w={LK.w} s={LK.s} title="lakefile.toml" at="file" lines={L}
      marks={[{at: 'cap', line: 6, a: 8, b: 9, c: C.gold}, {at: 'lower', line: 9, a: 8, b: 9, c: C.gold}]}
      hl={[{at: 'cap', a: 6, b: 6, c: C.gold, until: 'lower'}, {at: 'lower', a: 9, b: 9, c: C.gold, until: 'conv'}, {at: 'default', a: 3, b: 3, c: C.blue}]} />
    {S.on('like') ? <Lab x={LK.x} y={g.line(11) + 40} s={28} c={C.dim} o={S.ease('like', 12)}>a package: like an npm package, or a Rust crate</Lab> : null}
    <Svg>
      {br(1, 3, 'package', 0, C.violet)}
      {br(5, 6, 'library', 1, C.gold)}
      {br(8, 10, 'executable', 2, C.blue)}
      {S.on('default') ? (() => {
        // along line 3, then down to the flag's pole: clear of the bracket labels
        const p = S.ease('default', 16), px = FLX - 18, y2 = toY - 22;
        const d = `M${ax1},${ay1} L${px - 40},${ay1} Q${px},${ay1} ${px},${ay1 + 40} L${px},${y2 - 20} Q${px},${y2} ${px + 18},${y2}`;
        return <g><path d={d} fill="none" stroke={C.blue} strokeWidth={4} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} />
          {p > 0.9 ? <polygon points={`${px + 10},${y2 - 10} ${px + 10},${y2 + 10} ${px + 24},${y2}`} fill={C.blue} /> : null}</g>;
      })() : null}
    </Svg>
    {flag(flagY.lib, 0)}{flag(flagY.exe, 1)}
    {S.on('conv') ? <Lab x={1080} y={230} w={760} s={28} c={C.text} wt={600} o={S.ease('conv', 12)} style={{lineHeight: 1.35}}>
      packages and executables: <span style={{fontFamily: mono, color: C.gold}}>g</span>reeting<br />libraries: <span style={{fontFamily: mono, color: C.gold}}>G</span>reeting
    </Lab> : null}
    {S.on('one') ? <Lab x={1080} y={360} w={760} s={26} c={C.dim} o={S.ease('one', 12)} style={{lineHeight: 1.35}}>exactly one package{S.on('many') ? <span style={{opacity: S.ease('many', 12)}}>; any number of libraries, executables, and dependencies (local or from Git)</span> : null}</Lab> : null}
    {S.on('named') ? <>
      <Term {...TT} at="named" lines={tl} exit={1} exitAt={S.at('named', 60)} />
      <Illus x={TT.x + TT.w - 200} y={TT.y + termG({...TT, lines: tl, exit: 1}).h + 12} t="output trimmed" o={S.ease('named', 12, 30)} />
    </> : null}
    {S.on('another') ? <Lab x={1240} y={560} s={24} c={C.dim} o={S.ease('another', 12) * (1 - S.ease('named', 10))}>name a target to build just that</Lab> : null}
  </>);
};
