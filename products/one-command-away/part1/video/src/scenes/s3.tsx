// Scenes for section 3: Cargo (S3-1 … S3-8)
import React from 'react';
import {C, FONT, rgba, useS, H, Svg, Ring, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, termGeom, rustGeom} from '../rustkit';
import {R} from '../palette';
import {Illus} from '../fx';
import {Lab, Panel, Tick, Shell, TomlCard, FolderView, Icon, FKind, kindC, txt, lerp, clamp01, MS, mo} from '../motifs';

const HELLO = `fn main() {\n    println!("Hello, world!");\n}`;
const COMPILING = '   Compiling hello_cargo v0.1.0 (/…/hello_cargo)';
const statusLine = (t: string) => {
  const m = /^(\s*)(\w+)(.*)$/.exec(t)!;
  return <>{m[1]}<span style={{color: C.green, fontWeight: 700}}>{m[2]}</span>{m[3]}</>;
};
const Row: React.FC<{x: number; y: number; k: FKind; n: React.ReactNode; s?: number; o?: number; tag?: React.ReactNode; style?: React.CSSProperties}> = ({x, y, k, n, s = 30, o = 1, tag, style}) => (
  <div style={{position: 'absolute', left: x, top: y, display: 'flex', alignItems: 'center', gap: 12, opacity: o, ...style}}>
    <Icon k={k} s={s} /><span style={txt(s, k === 'dim' ? 500 : 700, k === 'dim' ? C.dim : kindC(k), true)}>{n}</span>{tag}
  </div>
);

// ---------------------------------------------------------------- S3-1 A build system and a package manager
export const F13: React.FC = () => {
  const S = useS();
  const e = (k: string, n = 14, d = 0) => (S.on(k, d) ? S.ease(k, n, d) : 0);
  const aside = e('9.44s', 20);
  const PV = {x: 1060, y: 460};
  const blades = [
    {a: -30, at: '13.48s', t: 'builds your code'},
    {a: 0, at: '14.56s', t: 'downloads your dependencies'},
    {a: 30, at: '18.76s', t: 'builds those too'},
  ];
  const extra = [
    {x: 330, y: 260, at: '4.24s', k: 'file'}, {x: 420, y: 360, at: '4.24s', k: 'file'}, {x: 120, y: 470, at: '4.24s', k: 'file'},
    {x: 300, y: 520, at: '5.52s', k: 'file'}, {x: 470, y: 470, at: '5.52s', k: 'file'}, {x: 210, y: 250, at: '5.52s', k: 'file'},
  ];
  const libs = [{x: 560, y: 300}, {x: 590, y: 420}, {x: 150, y: 580}, {x: 420, y: 600}];
  return (
    <>
      <H color={C.green} at="0.00s">A build system and a package manager</H>
      {/* the growing pile, slid aside when cargo arrives */}
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transformOrigin: '100px 640px', transform: `scale(${1 - 0.35 * aside}) translateX(${-40 * aside}px)`, opacity: 1 - 0.55 * aside}}>
        <Lab at="0.00s" x={140} y={380} s={36} c={C.blue} mono wt={700}><span style={{padding: '6px 18px', borderRadius: 999, border: `2.5px solid ${rgba(C.blue, 0.7)}`, background: rgba(C.blue, 0.12)}}>rustc</span></Lab>
        <Lab at="0.00s" d={4} x={300} y={385} s={34} c={C.orange} mono wt={700}>main.rs</Lab>
        {extra.map((f, i) => S.on(f.at) ? <div key={i} style={{position: 'absolute', left: f.x, top: f.y + (1 - S.sp(f.at, i * 2)) * -40, opacity: S.lin(f.at, 8, i * 2) * 0.8}}><Icon k="file" s={54} /></div> : null)}
        {libs.map((l, i) => S.on('6.24s', i * 3) ? <div key={i} style={{position: 'absolute', left: l.x, top: l.y, width: 120, height: 64, borderRadius: 10, border: `2.5px solid ${rgba(C.slate, 0.7)}`, background: rgba(C.slate, 0.1), opacity: S.lin('6.24s', 8, i * 3), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(24, 700, C.dim)}}>library</div> : null)}
      </div>
      {/* the multi-tool */}
      {S.on('9.44s') ? (
        <>
          <Svg>
            {blades.map((b, i) => {
              const p = e(b.at, 16);
              const ang = lerp(180, b.a, p) * Math.PI / 180;
              const L = 300;
              const tx = PV.x + Math.cos(ang) * L, ty = PV.y + Math.sin(ang) * L;
              const nx = -Math.sin(ang) * 14, ny = Math.cos(ang) * 14;
              return <path key={i} d={`M${PV.x + nx},${PV.y + ny} L${tx},${ty} L${PV.x - nx},${PV.y - ny} Z`} fill={rgba(C.slate, 0.35)} stroke={p > 0 ? C.green : C.slate} strokeWidth={3} strokeLinejoin="round" opacity={e('9.44s', 10)} />;
            })}
          </Svg>
          <div style={{position: 'absolute', left: 700, top: 420, width: 380, height: 80, borderRadius: 40, background: '#1d3a2d', border: `3px solid ${C.green}`, display: 'flex', alignItems: 'center', paddingLeft: 40, boxSizing: 'border-box', opacity: e('9.44s', 10), transform: `scale(${0.8 + 0.2 * e('9.44s', 12)})`, ...txt(40, 700, C.green, true)}}>cargo
            <div style={{position: 'absolute', right: 20, top: 26, width: 28, height: 28, borderRadius: 14, background: C.bg, border: `3px solid ${C.green}`}} />
          </div>
        </>
      ) : null}
      {blades.map((b, i) => {
        const ang = b.a * Math.PI / 180;
        return <Lab key={i} at={b.at} d={8} x={PV.x + Math.cos(ang) * 320 + 16} y={PV.y + Math.sin(ang) * 320 - 22} s={34} c={C.text} wt={700}>{b.t}</Lab>;
      })}
      <Lab at="17.36s" x={PV.x + 336} y={PV.y + 26} s={26} c={C.dim}>dependencies: libraries your code needs</Lab>
      <Lab at="10.88s" x={700} y={530} s={34} c={C.green} wt={700}>build system</Lab>
      <Lab at="11.84s" x={700} y={576} s={34} c={C.green} wt={700}>and package manager</Lab>
      <Illus at="9.44s" d={8} x={700} y={370} />
      <TerminalCard x={560} y={760} s={30} at="23.28s" cmdAt="25.52s" cmd="cargo --version" lines={[{t: 'cargo 1.98.1 (797e8a9bc 2026-08-05)', at: '27.20s'}]} />
      <Lab at="27.20s" d={6} x={1310} y={870} s={28} c={C.dim} style={{fontStyle: 'italic'}}>yours will differ</Lab>
    </>
  );
};

// ---------------------------------------------------------------- S3-2 cargo new
export const F14: React.FC = () => {
  const S = useS();
  const e = (k: string, n = 14, d = 0) => (S.on(k, d) ? S.ease(k, n, d) : 0);
  const FX = 1030, FY = 250, FW = 810, FH = 720;
  const cx = 1350, base = 900, rx = 310, ry = 450;
  const drop = e('6.80s', 12);
  const pop = S.on('7.52s') ? S.sp('7.52s', 0, {damping: 9, stiffness: 170}) : 0;
  const items: {k: FKind; n: string; at: string; dep?: number}[] = [
    {k: 'toml', n: 'Cargo.toml', at: '11.32s'},
    {k: 'dir', n: 'src/', at: '12.88s'},
    {k: 'file', n: 'main.rs', at: '14.08s', dep: 1},
    {k: 'dim', n: '.git/', at: '17.20s'},
    {k: 'dim', n: '.gitignore', at: '18.56s'},
  ];
  const bar = e('22.40s', 12);
  return (
    <>
      <H color={C.green} at="0.00s"><span style={{fontFamily: MS}}>cargo new</span></H>
      <TerminalCard x={100} y={250} s={24} at="3.20s" cmd="cargo new hello_cargo" lines={[
        {t: '    Creating binary (application) `hello_cargo` package', at: '5.20s'},
        {t: 'note: see more `Cargo.toml` keys and their definitions at …', at: '5.20s', d: 6, c: C.dim},
      ]} />
      {S.on('6.80s') ? (
        <div style={{position: 'absolute', left: FX, top: FY, width: FW, height: FH, borderRadius: 18, border: `2.5px solid ${rgba(C.slate, 0.6)}`, background: rgba(C.slate, 0.05), opacity: e('6.80s', 8)}}>
          <div style={{position: 'absolute', left: 24, top: 16, ...txt(26, 700, C.slate, true)}}>~/projects/</div>
        </div>
      ) : null}
      <Svg>
        {/* the pop-up tent in its bag, dropping in, then springing open */}
        {S.on('6.80s') && pop < 0.2 ? <ellipse cx={cx} cy={lerp(300, base - 20, drop)} rx={90} ry={26} fill={rgba(C.green, 0.15)} stroke={C.green} strokeWidth={4} opacity={1 - pop * 5} /> : null}
        {pop > 0 ? <g transform={`translate(${cx},${base}) scale(${Math.max(0.01, pop)}) translate(${-cx},${-base})`}>
          <path d={`M${cx - rx},${base} A${rx},${ry} 0 0 1 ${cx + rx},${base} Z`} fill={rgba(C.green, 0.06)} stroke={C.green} strokeWidth={4} />
          <path d={`M${cx - rx * 0.55},${base} Q${cx - rx * 0.1},${base - ry * 1.2} ${cx + rx * 0.55},${base} M${cx},${base - ry} V${base}`} fill="none" stroke={rgba(C.green, 0.3)} strokeWidth={3} />
          {/* door, on the right */}
          <path d={`M${cx + rx * 0.68},${base} Q${cx + rx * 0.76},${base - 120} ${cx + rx * 0.95},${base - 90}`} fill="none" stroke={C.green} strokeWidth={3} strokeDasharray="8 6" />
        </g> : null}
        {/* target/ barred outside the door */}
        {bar > 0 ? <line x1={cx + rx + 12} y1={base - 92} x2={cx + rx + 12} y2={base - 12} stroke={C.red} strokeWidth={6} strokeLinecap="round" opacity={bar} /> : null}
      </Svg>
      {pop > 0.6 ? <Lab at="7.52s" d={6} x={cx - 200} y={base - ry - 60} w={400} center s={34} c={C.slate} mono wt={700}>hello_cargo/</Lab> : null}
      {items.map((it, i) => S.on(it.at) ? <Row key={i} x={1160 + (it.dep ?? 0) * 40} y={545 + i * 54} k={it.k} n={it.n} s={30} o={S.ease(it.at, 10)}
        tag={it.n === '.gitignore' && S.on('21.36s') ? <span style={{...txt(26, 700, C.text, true), marginLeft: 10, padding: '2px 10px', borderRadius: 8, background: rgba(C.slate, 0.2), opacity: S.lin('21.36s', 8)}}>/target</span> : undefined} /> : null)}
      {S.on('22.40s') ? <div style={{position: 'absolute', left: cx + rx + 24, top: base - 96, width: 150, height: 84, borderRadius: 12, border: `3px dashed ${rgba(C.slate, 0.8)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: S.ease('22.40s', 10), ...txt(30, 700, C.slate, true)}}>target/</div> : null}
      <Lab at="22.40s" d={6} x={1440} y={base + 8} w={390} right s={26} c={C.dim}>kept out of version control</Lab>
      <Illus at="6.80s" d={6} x={FX + FW - 190} y={FY + 14} />
      <Panel at="26.08s" x={100} y={500} w={860} h={360} c={C.slate} head="already inside a Git repository?">
        <Lab at="28.24s" x={28} y={70} s={34} c={C.text}>no second repository</Lab>
        <Lab at="30.24s" x={28} y={150} s={36} c={C.green} mono wt={700}>--vcs</Lab>
        <Lab at="31.96s" x={190} y={154} s={34} c={C.text}>another system</Lab>
        <Lab at="33.84s" x={190} y={210} s={34} c={C.text}>or none</Lab>
      </Panel>
    </>
  );
};

// ---------------------------------------------------------------- S3-3 Cargo.toml
const TOML = `[package]\nname = "hello_cargo"\nversion = "0.1.0"\nedition = "2024"\n\n[dependencies]`;
export const F15: React.FC = () => {
  const S = useS();
  const X = 300, Y = 400, s = 40, W = 640;
  const g = rustGeom(X, Y, s, 'Cargo.toml');
  const words = [{l: 'T', r: "om's", at: '6.08s'}, {l: 'O', r: 'bvious,', at: '6.56s'}, {l: 'M', r: 'inimal', at: '7.20s'}, {l: 'L', r: 'anguage', at: '7.60s'}];
  const fold = S.on('9.04s') ? S.ease('9.04s', 14) : 0;
  const br1 = S.on('14.40s') ? S.ease('14.40s', 10) : 0;
  const br1x = S.on('15.76s') ? S.ease('15.76s', 18) : 0;
  const br2 = S.on('27.60s') ? S.ease('27.60s', 12, 6) : 0;
  const pulse = S.on('24.92s') ? Math.sin(Math.PI * S.lin('24.92s', 16)) : 0;
  const BX = X - 36;
  return (
    <>
      <H color={C.teal} at="0.40s"><span style={{fontFamily: MS, color: C.teal}}>Cargo.toml</span></H>
      <TomlCard x={X} y={Y} w={W} s={s} at="0.40s" title="Cargo.toml" code={TOML} extra={1} hl={[
        {line: 0, at: '12.00s', color: C.teal},
        {line: 1, at: '21.04s', color: C.gold}, {line: 2, at: '21.76s', color: C.gold}, {line: 3, at: '22.92s', color: C.gold},
        {line: 5, at: '27.60s', color: C.green},
      ]}>
        {S.on('27.60s', 6) ? <div style={{position: 'absolute', left: 24, top: 46 + 22 + 6 * s * 1.5 + 6, width: W - 48, height: s * 1.5 - 12, border: `3px dashed ${rgba(C.green, 0.7)}`, borderRadius: 10, opacity: br2, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          {S.on('36.24s') ? <span style={{...txt(30, 600, C.dim), fontStyle: 'italic', opacity: S.lin('36.24s', 8)}}>none yet</span> : null}
        </div> : null}
      </TomlCard>
      <Lab at="2.80s" x={X + W + 24} y={Y + 8} s={28} c={C.dim} style={{fontStyle: 'italic'}}>as generated</Lab>
      {/* TOML unpacking into its words */}
      {S.on('4.64s') ? (
        <div style={{position: 'absolute', left: X, top: 236, display: 'flex', gap: 0, opacity: S.ease('4.64s', 10), ...txt(64, 800, C.teal)}}>
          {words.map((w, i) => {
            const open = S.on(w.at) ? S.ease(w.at, 10) * (1 - fold) : 0;
            return <span key={i} style={{display: 'inline-flex'}}>
              <span style={{color: C.teal}}>{w.l}</span>
              <span style={{display: 'inline-block', maxWidth: open * 320, overflow: 'hidden', color: C.text, fontWeight: 600}}>{w.r}</span>
              <span style={{display: 'inline-block', width: 18 * open}} />
            </span>;
          })}
        </div>
      ) : null}
      <Lab at="9.04s" d={6} x={X + 230} y={262} s={34} c={C.dim}>Cargo's configuration format</Lab>
      <Svg>
        {br1 > 0 ? <path d={`M${X - 8},${g.lineY(0)} H${BX} V${lerp(g.lineY(0), g.lineTop(4) - 6, br1x) + 0.01} H${X - 8}`} fill="none" stroke={C.teal} strokeWidth={5} strokeLinejoin="round" opacity={br1} /> : null}
        {br2 > 0 ? <path d={`M${X - 8},${g.lineY(5)} H${BX} V${g.lineY(5) + (g.lineY(6) - g.lineY(5)) * br2} H${X - 8}`} fill="none" stroke={C.green} strokeWidth={5} strokeLinejoin="round" opacity={br2} /> : null}
        {pulse > 0 ? <rect x={g.colX(10) - 6} y={g.lineTop(3) + 2} width={g.colX(16) - g.colX(10) + 12} height={g.lh - 4} rx={10} fill="none" stroke={C.gold} strokeWidth={4} opacity={pulse} transform={`translate(${g.colX(13)},${g.lineY(3)}) scale(${1 + 0.15 * pulse}) translate(${-g.colX(13)},${-g.lineY(3)})`} /> : null}
      </Svg>
      <Lab at="14.40s" d={4} x={X + W + 40} y={g.lineTop(0) + 6} s={32} c={C.teal} wt={700}>a section heading</Lab>
      <Lab at="15.76s" x={X + W + 40} y={g.lineTop(0) + 52} s={30} c={C.dim}>configures this package</Lab>
      <Lab at="19.92s" x={X + W + 40} y={g.lineTop(2) + 20} s={32} c={C.gold} wt={700}>what Cargo needs to compile it</Lab>
      <Lab at="34.24s" x={X + W + 40} y={g.lineTop(5) + 6} s={32} c={C.green} wt={700}>packages of code: crates</Lab>
    </>
  );
};

// ---------------------------------------------------------------- S3-4 Everything in its place
export const F16: React.FC = () => {
  const S = useS();
  const e = (k: string, n = 14, d = 0) => (S.on(k, d) ? S.ease(k, n, d) : 0);
  const div = e('7.92s', 18);
  const flash = (k: string) => (S.on(k) ? Math.sin(Math.PI * S.lin(k, 18)) : 0);
  const inF = flash('19.36s'), poF = S.on('19.36s', 10) ? Math.sin(Math.PI * S.lin('19.36s', 18, 10)) : 0;
  const mv = e('11.44s', 22);
  const IX = 940, IY = 300, IW = 400, IH = 400;
  const porch = `M${IX + IW},${IY} H1690 L1810,${IY + IH / 2} L1690,${IY + IH} H${IX + IW} Z`;
  const mvIn = e('25.32s', 16);
  return (
    <>
      <H color={C.green} at="0.00s">Everything in its place</H>
      <RustCard x={100} y={250} s={34} at="0.32s" title="src/main.rs" border={C.orange} code={HELLO} lineAt={['4.04s', '4.04s', '4.04s']} />
      <Lab at="4.96s" x={100} y={505} s={28} c={C.dim} style={{fontStyle: 'italic'}}>written by {mo('cargo new', C.green)}</Lab>
      {S.on('6.16s') ? (
        <Svg>
          <g opacity={e('6.16s', 12)}>
            <rect x={IX} y={IY} width={IW} height={IH} rx={22} fill={rgba(C.orange, 0.05 + 0.15 * inF)} stroke={C.green} strokeWidth={4 + 3 * inF} />
            <path d={porch} fill={rgba(C.slate, 0.04 + 0.15 * poF)} stroke={C.green} strokeWidth={4 + 3 * poF} strokeLinejoin="round" strokeDasharray={div > 0 ? undefined : '0'} opacity={1} />
            {div > 0 ? <line x1={IX + IW} y1={IY} x2={IX + IW} y2={IY + IH * div} stroke={C.green} strokeWidth={5} /> : null}
          </g>
        </Svg>
      ) : null}
      <Lab at="6.16s" x={IX} y={IY - 54} s={30} c={C.slate} mono wt={700}>hello_cargo/ <span style={{...txt(24, 600, C.dim), marginLeft: 8}}>seen from above</span></Lab>
      <Illus at="7.92s" x={1640} y={IY - 54} />
      <Lab at="9.76s" x={IX + 30} y={IY + 24} s={36} c={C.slate} mono wt={700}>src/</Lab>
      {S.on('11.44s') ? <Row x={lerp(140, IX + 80, mv)} y={lerp(310, IY + 170, mv)} k="file" n="main.rs" s={34} o={mv} /> : null}
      <Lab at="11.44s" d={18} x={IX + 80} y={IY + 240} s={30} c={C.dim}>the code</Lab>
      <Lab at="12.52s" x={IX + IW + 34} y={IY + 20} s={32} c={C.slate} mono wt={700}>hello_cargo/</Lab>
      <Lab at="12.52s" d={4} x={IX + IW + 34} y={IY + 62} s={26} c={C.dim}>top level</Lab>
      <Lab at="14.60s" x={IX + IW + 50} y={IY + 120} s={32} c={C.text}>read-me</Lab>
      <Lab at="15.60s" x={IX + IW + 50} y={IY + 175} s={32} c={C.text}>license</Lab>
      {S.on('17.16s') ? <Row x={IX + IW + 50} y={IY + 232} k="toml" n="Cargo.toml" s={30} o={e('17.16s', 10)} /> : null}
      <Lab at="17.16s" d={4} x={IX + IW + 96} y={IY + 280} s={26} c={C.dim}>configuration</Lab>
      <Panel at="21.76s" x={100} y={580} w={760} h={400} c={C.slate} head="a project without Cargo?">
        {S.on('23.16s') ? <>
          <Row x={28} y={70} k="dir" n="hello_world/" s={30} o={e('23.16s', 10)} />
          {S.on('25.32s') ? <Row x={68} y={126} k="dir" n="src/" s={30} o={e('25.32s', 10)} /> : null}
          <Row x={lerp(68, 108, mvIn)} y={lerp(126, 182, mvIn)} k="file" n="main.rs" s={30} o={e('23.16s', 10)} />
          {S.on('30.48s') ? <Row x={68} y={238} k="toml" n="Cargo.toml" s={30} o={e('30.48s', 10)} /> : null}
        </> : null}
      </Panel>
      <TerminalCard x={480} y={660} s={28} at="28.24s" cmd="cargo init" lines={[]} />
    </>
  );
};

// ---------------------------------------------------------------- S3-5 cargo build
const LOCK = `# This file is automatically @generated by Cargo.\n# It is not intended for manual editing.\nversion = 4\n\n[[package]]\nname = "hello_cargo"\nversion = "0.1.0"`;
export const F17: React.FC = () => {
  const S = useS();
  const X = 100, Y = 250, s = 24;
  const g = termGeom(X, Y, s);
  const t0 = S.at('17.20s'), dur = 40;
  const seg = (chars: number) => t0 + Math.round((chars / 26) * dur);
  const LX = 100, LY = 600, ls = 22;
  const lg = rustGeom(LX, LY, ls, 'Cargo.lock');
  const LW = 49 * ls * 0.6 + 72;
  const edge = S.on('30.28s') ? S.ease('30.28s', 14) : 0;
  return (
    <>
      <H color={C.green} at="0.00s"><span style={{fontFamily: MS}}>cargo build</span></H>
      <Shell x={X} y={Y} w={1120} s={s} at="1.76s" rows={[
        {t: 'cargo build', at: '1.76s', cmd: true, dur: 14},
        {t: COMPILING, at: '3.20s'},
        {t: '    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.22s', at: '4.92s'},
        {t: './target/debug/hello_cargo', at: '17.20s', cmd: true, dur},
        {t: 'Hello, world!', at: '19.12s', c: C.green},
      ]} />
      <Svg>
        {S.on('5.92s') ? <rect x={g.colX(14) - 4} y={g.lineTop(2) + 2} width={g.colX(17) - g.colX(14) + 8} height={g.lh - 4} rx={6} fill="none" stroke={C.blue} strokeWidth={3} opacity={S.ease('5.92s', 8)} /> : null}
        {S.on('7.20s') ? <line x1={g.colX(27)} y1={g.lineTop(3) - 2} x2={lerp(g.colX(27), g.colX(51), S.ease('7.20s', 14))} y2={g.lineTop(3) - 2} stroke={C.blue} strokeWidth={4} strokeLinecap="round" /> : null}
      </Svg>
      <Lab at="5.92s" d={6} x={X} y={532} s={28} c={C.blue} wt={700}>the {mo('dev', C.blue)} profile: unoptimized, with debugging information</Lab>
      <FolderView x={1260} y={250} w={580} h={560} s={28} at="10.00s" title="~/projects/" items={[
        {n: 'hello_cargo/', k: 'dir'},
        {n: 'Cargo.toml', k: 'toml', dep: 1},
        {n: 'Cargo.lock', k: 'toml', dep: 1, at: '21.92s', hl: '21.92s', hlOut: '25.04s'},
        {n: 'src/', k: 'dir', dep: 1},
        {n: 'main.rs', k: 'file', dep: 2},
        {n: '', k: 'dim', dep: 2, at: '11.52s', out: '14.08s', name: <span style={{display: 'inline-flex', alignItems: 'center', gap: 12}}><span style={{display: 'inline-block', width: 150, height: 34, border: `2.5px dashed ${C.dim}`, borderRadius: 6, background: `linear-gradient(to top right, transparent 47%, ${C.red} 48%, ${C.red} 52%, transparent 53%)`}} /><span style={{...txt(24, 600, C.dim), fontStyle: 'italic'}}>not here</span></span>},
        {n: 'target/', k: 'dir', dep: 1, at: '14.08s', hl: seg(9), hlOut: '20.72s'},
        {n: 'debug/', k: 'dir', dep: 2, at: '14.80s', hl: seg(15), hlOut: '20.72s'},
        {n: 'hello_cargo', k: 'exe', dep: 3, at: '15.64s', hl: seg(26), hlOut: '20.72s'},
      ]} />
      <TomlCard x={LX} y={LY} s={ls} at="25.04s" title="Cargo.lock" code={LOCK} hl={[{line: 4, at: '26.64s', color: C.teal}]} />
      <Svg>
        {edge > 0 ? <line x1={LX} y1={lg.lineTop(7) + 20} x2={LX + LW * edge} y2={lg.lineTop(7) + 20} stroke={C.teal} strokeWidth={5} strokeLinecap="round" /> : null}
      </Svg>
      <Lab at="30.28s" d={8} x={LX + LW + 20} y={lg.lineTop(7) - 6} s={28} c={C.teal} wt={700}>the whole file</Lab>
      <Lab at="31.20s" x={1260} y={850} s={30} c={C.dim}>never edited by hand</Lab>
      <Lab at="33.08s" x={1260} y={900} s={30} c={C.text}>Cargo keeps it up to date</Lab>
    </>
  );
};

// ---------------------------------------------------------------- S3-6 Pause: will it compile again?
export const F18: React.FC = () => {
  const S = useS();
  const e = (k: string, n = 14, d = 0) => (S.on(k, d) ? S.ease(k, n, d) : 0);
  const BY = 820, BH = 90, A = {x: 380, w: 340}, B = {x: 980, w: 340};
  const done = e('19.71s', 10);
  const jump = e('21.15s', 22);
  const scan = S.on('14.03s') ? S.lin('14.03s', 20) : 0;
  return (
    <>
      <H color={C.gold} at="0.00s">Your turn: will it compile again?</H>
      <Panel at="0.40s" x={100} y={240} w={1100} h={330} c={C.gold}>
        <Lab at="1.92s" x={28} y={22} s={36} c={C.text}>You just ran {mo('cargo build', C.green)}.</Lab>
        <Lab at="3.28s" x={28} y={82} s={36} c={C.text}>Nothing changes.</Lab>
        <Lab at="5.68s" x={28} y={142} s={36} c={C.text}>You run {mo('cargo run', C.green)}.</Lab>
        <Lab at="7.60s" x={28} y={214} s={46} c={C.gold} wt={800}>Does Cargo compile again?</Lab>
      </Panel>
      <Ring x={1760} y={190} />
      <Panel at="12.75s" x={100} y={610} w={240} h={96} c={C.green} pad="0">
        <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(48, 800, C.green)}}>No</div>
      </Panel>
      {S.on('12.75s') ? (
        <>
          <Svg>
            <g opacity={e('12.75s', 10, 6) * (1 - 0.75 * jump)}>
              <line x1={120} y1={BY + BH / 2} x2={A.x - 8} y2={BY + BH / 2} stroke={C.teal} strokeWidth={5} />
              <line x1={A.x + A.w + 8} y1={BY + BH / 2} x2={B.x - 12} y2={BY + BH / 2} stroke={C.teal} strokeWidth={5} />
              <polygon points={`${B.x - 4},${BY + BH / 2} ${B.x - 26},${BY + BH / 2 - 12} ${B.x - 26},${BY + BH / 2 + 12}`} fill={C.teal} />
            </g>
            {jump > 0 ? <path d={`M120,${BY + BH / 2} C${A.x},${BY - 130} ${A.x + A.w},${BY - 130} ${B.x - 8},${BY + BH / 2 - 10}`} fill="none" stroke={C.green} strokeWidth={6} strokeLinecap="round" strokeDasharray="1400" strokeDashoffset={1400 * (1 - jump)} /> : null}
          </Svg>
          {[{...A, t: 'Compiling'}, {...B, t: 'Running'}].map((b, i) => (
            <div key={i} style={{position: 'absolute', left: b.x, top: BY, width: b.w, height: BH, borderRadius: 16, boxSizing: 'border-box', border: `3px solid ${i === 0 ? rgba(C.green, 1 - 0.6 * done) : C.green}`, background: rgba(C.green, i === 0 ? 0.1 * (1 - done) : 0.1 + 0.15 * jump), display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: e('12.75s', 10, 6 + i * 3) * (i === 0 ? 1 - 0.55 * done : 1), ...txt(40, 700, C.green, true)}}>{b.t}</div>
          ))}
        </>
      ) : null}
      <Tick at="19.71s" x={A.x + 40} y={BY + BH + 12} s={38} label="up to date" />
      <Illus at="12.75s" d={10} x={B.x + B.w + 30} y={BY + 28} t="sketch" />
      {S.on('14.03s') ? (
        <div style={{position: 'absolute', left: 1420, top: 620, opacity: e('14.03s', 10)}}>
          <div style={{position: 'relative', padding: '10px 22px', borderRadius: 12, border: `2.5px solid ${rgba(C.orange, 0.7)}`, background: rgba(C.orange, 0.1), overflow: 'hidden', ...txt(34, 700, C.orange, true)}}>
            src/main.rs
            {scan > 0 && scan < 1 ? <div style={{position: 'absolute', top: 0, bottom: 0, left: `${scan * 100}%`, width: 4, background: C.teal, boxShadow: `0 0 12px ${C.teal}`}} /> : null}
          </div>
        </div>
      ) : null}
      <Lab at="15.79s" x={1420} y={700} w={420} wrap s={28} c={C.dim}>unchanged since the last build</Lab>
    </>
  );
};

// ---------------------------------------------------------------- S3-7 cargo run
const FIN = (t: string) => `    Finished \`dev\` profile [unoptimized + debuginfo] target(s) in ${t}`;
const RUN = '     Running `target/debug/hello_cargo`';
export const F19: React.FC = () => {
  const S = useS();
  const s = 26, X = 100, Y1 = 250, Y2 = 600, W = 1210;
  const g1 = termGeom(X, Y1, s), g2 = termGeom(X, Y2, s);
  const fold = S.on('7.04s') ? S.ease('7.04s', 16) : 0;
  const rise = S.on('18.80s') ? S.ease('18.80s', 16) : 0;
  return (
    <>
      <H color={C.green} at="0.00s"><span style={{fontFamily: MS}}>cargo run</span></H>
      <Shell x={X} y={Y1} w={W} s={s} at="0.88s" title="nothing changed" rows={[
        {t: 'cargo run', at: '0.88s', cmd: true, dur: 12},
        {t: '', at: '11.20s'},
        {t: FIN('0.00s'), at: '12.88s'},
        {t: RUN, at: '13.72s'},
        {t: 'Hello, world!', at: '14.48s', c: C.green},
      ]}>
        {S.on('11.20s') ? <div style={{position: 'absolute', left: 24, top: 46 + 22 + s * 1.5 + 3, width: COMPILING.length * s * 0.6 + 16, height: s * 1.5 - 6, border: `2.5px dashed ${rgba(C.slate, 0.8)}`, borderRadius: 8, opacity: S.ease('11.20s', 8) * (1 - 0.5 * rise)}} /> : null}
      </Shell>
      {S.on('6.48s') && fold < 1 ? <div style={{position: 'absolute', left: lerp(1340, g1.colX(2), fold), top: lerp(g1.lineTop(0), g1.lineTop(0), fold), height: g1.lh, lineHeight: `${g1.lh}px`, opacity: S.lin('6.48s', 8) * (1 - fold) * 0.75, transform: `scale(${1 - 0.5 * fold})`, transformOrigin: '0 50%', ...txt(s, 500, C.dim, true)}}>./target/debug/hello_cargo</div> : null}
      <Lab at="7.04s" d={10} x={1340} y={g1.lineTop(0) + 2} s={30} c={C.dim}>no path to type</Lab>
      <Shell x={X} y={Y2} w={W} s={s} at="15.52s" title="after an edit" rows={[
        {t: 'cargo run', at: '16.80s', cmd: true, dur: 12},
        {t: COMPILING, at: '18.80s', d: 16},
        {t: FIN('0.11s'), at: '19.84s'},
        {t: RUN, at: '19.84s', d: 4},
        {t: 'Hello, world!', at: '19.84s', d: 8, c: C.green},
      ]} />
      {rise > 0 && rise < 1 ? <div style={{position: 'absolute', left: g1.colX(0), top: lerp(g1.lineTop(1), g2.lineTop(1), rise), height: s * 1.5, lineHeight: `${s * 1.5}px`, ...txt(s, 500, R.termText, true), whiteSpace: 'pre', textShadow: `0 0 18px ${rgba(C.green, 0.6)}`}}>{statusLine(COMPILING)}</div> : null}
      {S.on('15.52s') ? (
        <div style={{position: 'absolute', left: 1340, top: Y2 + 50, display: 'flex', alignItems: 'center', gap: 14, opacity: S.ease('15.52s', 10)}}>
          <span style={{padding: '8px 18px', borderRadius: 12, border: `2.5px solid ${rgba(C.orange, 0.7)}`, background: rgba(C.orange, 0.1), ...txt(32, 700, C.orange, true)}}>src/main.rs</span>
          <svg width={60} height={60} viewBox="0 0 60 60"><path d="M10 50 L14 36 L40 10 L50 20 L24 46 Z" fill={rgba(C.gold, 0.2)} stroke={C.gold} strokeWidth={3} strokeLinejoin="round" /><path d="M10 50 L14 36 L24 46 Z" fill={C.gold} /></svg>
          <span style={txt(26, 600, C.dim)}>edited</span>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S3-8 cargo check
export const F20: React.FC = () => {
  const S = useS();
  const e = (k: string, n = 14, d = 0) => (S.on(k, d) ? S.ease(k, n, d) : 0);
  const BX = 420, S1 = 500, S2 = 500, BH = 70, YC = 520, YB = 640;
  const snip = S.on('6.48s') ? S.lin('6.48s', 22) : 0;
  const top = e('14.72s', 16), back = e('17.24s', 16);
  const side = e('19.04s', 14);
  const LC = {x: 620, y: 900}, RX = 230, RY = 66;
  const seg = (x: number, y: number, w: number, c: string, t: string, o = 1, style: React.CSSProperties = {}) => (
    <div style={{position: 'absolute', left: x, top: y, width: w - 6, height: BH, borderRadius: 12, background: rgba(c, 0.22), border: `3px solid ${c}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: o, ...txt(30, 700, C.text), ...style}}>{t}</div>
  );
  return (
    <>
      <H color={C.green} at="0.00s"><span style={{fontFamily: MS}}>cargo check</span></H>
      <TerminalCard x={100} y={250} s={26} at="2.40s" cmd="cargo check" lines={[
        '    Checking hello_cargo v0.1.0 (/…/hello_cargo)',
        FIN('0.04s'),
      ]} />
      {/* build bar, and the check copy with its last stage snipped off */}
      <Lab at="4.56s" x={100} y={YB + 14} s={34} c={C.green} mono wt={700}>cargo build</Lab>
      {S.on('4.56s') ? <>{seg(BX, YB, S1, C.green, 'check the code', e('4.56s', 10))}{seg(BX + S1, YB, S2, C.green, 'write the executable', e('4.56s', 10, 4))}</> : null}
      <Lab at="5.72s" x={100} y={YC + 14} s={34} c={C.blue} mono wt={700}>cargo check</Lab>
      {S.on('5.72s') ? <>
        {seg(BX, YC, S1, C.blue, 'check the code', e('5.72s', 10))}
        {snip < 1 ? seg(BX + S1, YC, S2, C.blue, 'write the executable', e('5.72s', 10, 4) * (1 - snip), {transform: `translate(${snip * 60}px, ${snip * snip * 260}px) rotate(${snip * 18}deg)`, transformOrigin: '0 0'}) : null}
      </> : null}
      <Svg>
        {S.on('6.48s') && snip < 1 ? <line x1={BX + S1 - 3} y1={YC - 14} x2={BX + S1 - 3} y2={YC + BH + 14} stroke={C.text} strokeWidth={3} strokeDasharray="6 5" opacity={1 - snip} /> : null}
        {S.on('9.44s') ? <line x1={BX + S1 - 3} y1={YC + BH + 6} x2={BX + S1 - 3} y2={YB - 6} stroke={C.gold} strokeWidth={4} opacity={e('9.44s', 10)} /> : null}
      </Svg>
      <Lab at="9.44s" x={BX + S1 + 24} y={YC + 14} s={34} c={C.gold} wt={700}>faster</Lab>
      <Lab at="10.72s" x={BX + S1 + 170} y={YC + 18} s={28} c={C.dim}>often much faster on a real project</Lab>
      <Illus at="4.56s" d={8} x={BX + S1 + S2 + 20} y={YB + 20} t="sketch" />
      {/* the write–check loop */}
      <Svg>
        {S.on('13.72s') ? <ellipse cx={LC.x} cy={LC.y} rx={RX} ry={RY} fill="none" stroke={rgba(C.slate, 0.5)} strokeWidth={3} strokeDasharray="8 8" opacity={e('13.72s', 10)} /> : null}
        {top > 0 ? <path d={`M${LC.x - RX},${LC.y} A${RX},${RY} 0 0 1 ${LC.x + RX},${LC.y}`} fill="none" stroke={C.blue} strokeWidth={5} strokeDasharray={800} strokeDashoffset={800 - 560 * top} /> : null}
        {back > 0 ? <path d={`M${LC.x + RX},${LC.y} A${RX},${RY} 0 0 1 ${LC.x - RX},${LC.y}`} fill="none" stroke={C.blue} strokeWidth={5} strokeDasharray={800} strokeDashoffset={800 - 560 * back} /> : null}
        {side > 0 ? <line x1={LC.x + RX + 70} y1={LC.y} x2={lerp(LC.x + RX + 70, 1180, side)} y2={LC.y} stroke={C.green} strokeWidth={5} strokeLinecap="round" /> : null}
        {side >= 1 ? <polygon points={`1196,${LC.y} 1174,${LC.y - 12} 1174,${LC.y + 12}`} fill={C.green} /> : null}
      </Svg>
      {S.on('13.72s') ? <div style={{position: 'absolute', left: LC.x - RX - 70, top: LC.y - 26, width: 140, textAlign: 'center', padding: '4px 0', borderRadius: 999, background: C.bg, border: `2.5px solid ${S.on('14.72s') ? C.text : rgba(C.slate, 0.6)}`, opacity: e('13.72s', 10), ...txt(30, 700, S.on('14.72s') ? C.text : C.dim)}}>write</div> : null}
      {S.on('13.72s') ? <div style={{position: 'absolute', left: LC.x + RX - 110, top: LC.y - 26, width: 220, textAlign: 'center', padding: '4px 0', borderRadius: 999, background: C.bg, border: `2.5px solid ${S.on('16.40s') ? C.blue : rgba(C.slate, 0.6)}`, opacity: e('13.72s', 10), ...txt(28, 700, S.on('16.40s') ? C.blue : C.dim, true)}}>cargo check</div> : null}
      {S.on('17.24s') ? <div style={{position: 'absolute', left: LC.x - RX - 70, top: LC.y - 26, width: 140, height: 52, borderRadius: 999, boxShadow: `0 0 ${24 * Math.sin(Math.PI * S.lin('17.24s', 16))}px ${C.text}`}} /> : null}
      <Lab at="19.04s" d={10} x={1210} y={LC.y - 24} s={34} c={C.green} mono wt={700}>cargo run</Lab>
      <Lab at="20.84s" x={1210} y={LC.y + 26} s={28} c={C.dim}>when you want the program</Lab>
    </>
  );
};
