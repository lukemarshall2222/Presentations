// Scenes for section 1: Installing with rustup (S1-1 … S1-4)
import React from 'react';
import {paper} from '@remotion/effects/paper';
import {halftoneLinearGradient} from '@remotion/effects/halftone-linear-gradient';
import {tvSignalOff} from '@remotion/effects/tv-signal-off';
import {C, FONT, rgba, useS, H, Svg, rnd, interpolate, CL} from '../kit';
import {TerminalCard, termGeom} from '../rustkit';
import {R} from '../palette';
import {Fx, Illus} from '../fx';
import {Lab, Panel, Tick, KitList, kitH, txt, lerp, clamp01, MS, mo} from '../motifs';

const sans = (t: string) => <span style={{fontFamily: FONT, fontWeight: 700}}>{t}</span>;
export const KIT_ROWS = (a: (string | number)[]) => [
  {a: 'rustc', b: 'the compiler', at: a[0]},
  {a: 'cargo', b: 'build tool, package manager', at: a[1]},
  {a: 'rustfmt', b: 'code formatter', at: a[2]},
  {a: sans('the standard library + its docs'), at: a[3]},
];

// ---------------------------------------------------------------- S1-1 rustup installs the toolchain
export const F03: React.FC = () => {
  const S = useS();
  const KX = 100, KY = 500, KW = 1000, ks = 32;
  const KH = kitH(4, ks);
  // paper texture on the kit list, 18.48–24.88 s, easing in and out over ~0.3 s
  const pin = S.on('18.48s') ? S.ease('18.48s', 9) : 0;
  const pout = S.on('24.88s') ? S.ease('24.88s', 9) : 0;
  const amt = clamp01(pin * (1 - pout));
  const paperOn = S.on('18.48s') && !S.on('24.88s', 9) && amt > 0.001;
  const unroll = S.on('18.48s') ? S.ease('18.48s', 18) : 0;
  return (
    <>
      <H color={C.blue} at="1.28s"><span style={{fontFamily: MS, color: C.blue}}>rustup</span></H>
      <Lab at="3.84s" x={520} y={146} s={36} c={C.dim} wt={500}>manages Rust versions and their tools</Lab>
      <TerminalCard x={100} y={250} s={26} at="9.68s" title="Linux or macOS" cmd="curl --proto '=https' --tlsv1.2 https://sh.rustup.rs -sSf | sh" lines={[
        {t: '…', at: '10.72s'},
        {t: 'Rust is installed now. Great!', at: '14.64s', c: C.green},
      ]} />
      {unroll > 0 ? (
        <Fx x={KX} y={KY} w={KW} h={KH} effects={paperOn ? [paper({amount: amt, scale: 0.8, folds: 0.5, foldCount: 4, crumples: 0.35, seed: 11})] : []}>
          <KitList w={KW} s={ks} head="what you get" reveal={unroll} rows={KIT_ROWS(['19.60s', '21.60s', '23.44s', '26.08s'])} />
        </Fx>
      ) : null}
      <Illus at="18.48s" d={12} x={KX + KW - 190} y={KY + KH + 14} />
      <Panel at="30.00s" x={1180} y={KY} w={640} h={KH} c={C.slate} head="Windows">
        <Lab at="31.04s" x={28} y={70} s={32} c={C.text} wrap w={580}>the installer from {mo('rust-lang.org', C.blue)}</Lab>
        <Lab at="35.60s" x={28} y={170} s={32} c={C.dim} w={580}>it asks for Visual Studio:</Lab>
        <Lab at="37.44s" x={28} y={222} s={32} c={C.text} wrap w={580}>the linker and native libraries</Lab>
      </Panel>
    </>
  );
};

// ---------------------------------------------------------------- S1-2 The linker
export const F04: React.FC = () => {
  const S = useS();
  const BX = 850, BY = 250, BW = 220, BH = 130, PY = 315, PT = 64, SL = 230;
  const from = [100, 350, 600];
  const to = [1100, 1100 + SL, 1100 + 2 * SL];
  const j = (i: number) => (S.on('5.44s') ? S.ease('5.44s', 30, i * 6) : 0);
  const dimP = S.on('11.36s') ? 1 - 0.6 * S.lin('11.36s', 12) : 1;
  // halftone along the pole, 5.44–7.44 s: dots at the left grading to solid at the right, then solid everywhere
  const FX0 = 80, FW = 1760, FY0 = PY - 60, FH = 120, grid = 14;
  const prog = S.on('5.44s') ? clamp01((S.f - S.at('5.44s')) / Math.max(1, S.at('7.44s') - S.at('5.44s'))) : 0;
  const htOn = S.on('5.44s') && !S.on('7.44s');
  const first = Math.max(0, lerp(3, grid * 1.7, Math.pow(prog, 1.6)));
  const sections = (
    <svg width={FW} height={FH} style={{position: 'absolute', left: 0, top: 0}}>
      {from.map((fx, i) => {
        const p = j(i);
        const x = lerp(fx, to[i], p) - FX0;
        const c = interpolate(p, [0.8, 1], [0, 1], CL);
        return (
          <g key={i} opacity={S.on('3.92s') ? S.lin('3.92s', 10, i * 3) : 0}>
            <rect x={x + 2} y={FH / 2 - PT / 2} width={SL - 4} height={PT} rx={10} fill={c > 0.5 ? C.gold : '#8f97a8'} />
            <rect x={x + SL - 14} y={FH / 2 - 6} width={16} height={12} rx={3} fill={rgba(C.bg, 0.55)} />
          </g>
        );
      })}
    </svg>
  );
  return (
    <>
      <H color={C.violet} at="0.00s">The linker</H>
      <div style={{opacity: dimP}}>
        <Fx x={FX0} y={FY0} w={FW} h={FH} effects={htOn ? [halftoneLinearGradient({colorMode: 'source', gridSize: grid, firstStopDotSize: first, secondStopDotSize: grid * 1.7, firstStopPosition: [0.56, 0.5], secondStopPosition: [1, 0.5], maskToSourceAlpha: true})] : []}>
          {sections}
        </Fx>
        {/* shock cord, tightening on "joins" */}
        <Svg>
          {S.on('3.92s') && !S.on('5.44s', 30) ? <path d={`M${from[0] + 20},${PY} Q${from[0] + 380},${PY + 40 * (1 - j(0))} ${from[2] + SL - 20},${PY}`} fill="none" stroke={rgba(C.violet, 0.7)} strokeWidth={3} strokeDasharray="8 6" opacity={S.lin('3.92s', 10)} /> : null}
        </Svg>
        {S.on('1.32s') ? (
          <div style={{position: 'absolute', left: BX, top: BY, width: BW, height: BH, borderRadius: 18, background: '#2b2540', border: `3px solid ${C.violet}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: S.ease('1.32s', 12), ...txt(40, 700, C.violet, true)}}>linker</div>
        ) : null}
        {from.map((fx, i) => <Lab key={i} at="3.92s" d={i * 3} out="5.44s" x={fx} y={PY + 42} w={SL} center s={24} c={C.dim}>compiled piece</Lab>)}
        <Lab at="7.44s" x={1100} y={PY + 44} w={3 * SL} center s={32} c={C.gold} wt={700}>one executable</Lab>
        <Illus at="3.92s" d={8} x={100} y={BY - 10} />
        <Tick at="9.60s" x={1100} y={PY + 96} s={40} label="you likely have one" />
      </div>
      <Lab at="12.72s" x={100} y={470} s={38} c={C.text} wt={700}>a C compiler brings a linker</Lab>
      {[
        {at: '15.60s', os: 'macOS', y: 545},
        {at: '20.16s', os: 'Linux', y: 700},
        {at: '27.04s', os: 'Windows', y: 785},
      ].map((r, i) => <Lab key={i} at={r.at} x={100} y={r.y} s={34} c={C.slate} wt={800} mono>{r.os}</Lab>)}
      <TerminalCard x={330} y={520} s={28} at="15.60s" cmd="xcode-select --install" lines={[]} />
      <Lab at="20.16s" x={330} y={702} s={34} c={C.text}>GCC or Clang</Lab>
      <Lab at="24.52s" x={580} y={702} s={34} c={C.dim}>(Ubuntu: {mo('build-essential', C.text)})</Lab>
      <Lab at="27.04s" x={330} y={787} s={34} c={C.text}>comes with Visual Studio</Lab>
      <Lab at="31.80s" x={100} y={880} s={34} c={C.dim}>a C compiler helps anyway:</Lab>
      <Lab at="34.24s" x={540} y={880} s={34} c={C.text}>some Rust packages build C code</Lab>
    </>
  );
};

// ---------------------------------------------------------------- S1-3 Did it work?
export const F05: React.FC = () => {
  const S = useS();
  const X = 460, Y = 260, s = 40;
  const g = termGeom(X, Y, s);
  const lift = S.on('8.64s') ? S.ease('8.64s', 16) : 0;
  const ring = S.on('7.60s') ? S.ease('7.60s', 10) * (1 - (S.on('8.64s') ? S.lin('8.64s', 10) : 0)) : 0;
  const $x = lerp(g.colX(0), X - 60, lift), $y = g.lineTop(0) - Math.sin(Math.PI * lift) * 40;
  const by = Y + 46 + 44 + 2 * s * 1.5 + 18;
  const br = [
    {a: 6, b: 12, c: C.orange, t: 'version', at: '14.48s'},
    {a: 14, b: 23, c: C.violet, t: 'commit hash', at: '15.76s'},
    {a: 24, b: 34, c: C.teal, t: 'commit date', at: '18.96s'},
  ];
  return (
    <>
      <H color={C.blue} at="0.00s">Did it work?</H>
      <TerminalCard x={X} y={Y} s={s} at="0.96s" cmd="rustc --version" lines={[{t: 'rustc 1.98.1 (48a229cea 2026-09-01)', at: '3.92s'}]}>
        {S.on('8.64s') ? <div style={{position: 'absolute', left: 32 - 4, top: 46 + 22, width: s * 0.6 + 8, height: s * 1.5, background: R.term}} /> : null}
      </TerminalCard>
      {S.on('8.64s') ? <div style={{position: 'absolute', left: $x, top: $y, height: s * 1.5, lineHeight: `${s * 1.5}px`, ...txt(s, 500, lift >= 1 ? C.dim : C.green, true)}}>$</div> : null}
      <Svg>
        {ring > 0 ? <circle cx={g.colX(0) + s * 0.3} cy={g.lineY(0)} r={34} fill="none" stroke={C.amber} strokeWidth={5} opacity={ring} /> : null}
        {br.map((b, i) => {
          if (!S.on(b.at)) return null;
          const p = S.ease(b.at, 12);
          const x1 = g.colX(b.a), x2 = g.colX(b.b) - 4;
          return <path key={i} d={`M${x1},${by - 10} v14 h${(x2 - x1) * p} v${-14 * p}`} fill="none" stroke={b.c} strokeWidth={4} strokeLinejoin="round" />;
        })}
      </Svg>
      <Lab at="8.64s" d={10} x={100} y={g.lineTop(0) + 76} w={X - 40 - 100} right s={32} c={C.gold} wt={700}>the prompt</Lab>
      <Lab at="9.76s" x={100} y={g.lineTop(0) + 118} w={X - 40 - 100} right s={30} c={C.dim}>don't type it</Lab>
      <Lab at="12.80s" x={X + 940} y={g.lineTop(1) + 8} s={32} c={C.dim}>← output</Lab>
      {br.map((b, i) => <Lab key={i} at={b.at} d={4} x={(g.colX(b.a) + g.colX(b.b)) / 2 - 150} y={by + 14} w={300} center s={30} c={b.c} wt={700}>{b.t}</Lab>)}
      <Lab at="20.16s" x={X} y={by + 70} w={g.colX(35) - X} right s={28} c={C.dim} style={{fontStyle: 'italic'}}>yours will differ</Lab>
      <Panel at="25.28s" x={X} y={660} w={912} h={330} c={C.slate} head="command not found?">
        <Lab at="28.88s" x={28} y={66} s={34} c={C.text}>Rust's folder isn't on your PATH</Lab>
      </Panel>
      <TerminalCard x={X + 28} y={800} s={30} at="29.84s" cmd="echo $PATH" lines={[]} />
    </>
  );
};

// ---------------------------------------------------------------- S1-4 Keeping it current
const Shuffle: React.FC<{t: string; at: string; dur?: number; seed: string}> = ({t, at, dur = 22, seed}) => {
  const S = useS();
  const p = S.lin(at, dur);
  const abc = 'abcdefghijklmnopqrstuvwxyz';
  return <>{t.split('').map((ch, i) => {
    const done = p * (t.length + 6) - 6 >= i;
    if (done || ch === ' ') return ch;
    return abc[Math.floor(rnd(`${seed}${i}${Math.floor(S.f / 2)}`) * 26)];
  }).join('')}</>;
};
export const F06: React.FC = () => {
  const S = useS();
  const cards = [
    {x: 100, cmd: 'rustup update', at: '3.44s', cap: 'the newest stable release', capAt: '4.80s'},
    {x: 690, cmd: 'rustup doc', at: '7.28s', cap: 'reference pages, offline, in a browser', capAt: '14.68s'},
    {x: 1280, cmd: 'rustup self uninstall', at: '16.88s', cap: 'removes Rust and rustup', capAt: '19.60s'},
  ];
  const Y = 250, CW = 540, CH = 340;
  // the kit-list thumbnail switched off, 17.76–19.60 s
  const sig = S.on('17.76s') ? S.ease('17.76s', 15) : 0;
  const sy = S.on('17.76s', 15) ? S.ease('17.76s', 15, 15) : 0;
  const sx = S.on('17.76s', 31) ? S.ease('17.76s', 12, 31) : 0;
  const fade = S.on('17.76s', 44) ? S.lin('17.76s', 10, 44) : 0;
  const tvOn = S.on('17.76s') && !S.on('19.60s');
  const TW = 480, ts = 15, TH = kitH(4, ts);
  // release tiles under the code that compiles
  const ride = S.on('27.28s') ? S.ease('27.28s', 30) : 0;
  const ccx = lerp(160, 720, ride);
  const tiles = ['stable', 'newer', 'newer'];
  return (
    <>
      <H color={C.blue} at="0.00s">Keeping it current</H>
      {cards.map((c, i) => (
        <Panel key={i} at="0.00s" d={i * 3} x={c.x} y={Y} w={CW} h={CH} c={C.blue} pad="0">
          <Lab at={c.capAt} x={24} y={160} w={CW - 48} wrap s={32} c={C.text}>{c.cap}</Lab>
        </Panel>
      ))}
      {cards.map((c, i) => <TerminalCard key={i} x={c.x + 20} y={Y + 20} w={CW - 40} s={26} at="0.00s" d={i * 3 + 4} cmdAt={c.at} cmd={c.cmd} lines={[]} />)}
      {S.on('16.88s') && !S.on('19.60s') ? (
        <div style={{position: 'absolute', left: 1280 + 30, top: Y + 150, width: TW, height: TH, transformOrigin: '50% 50%', transform: `scale(${lerp(1, 0.02, sx)}, ${lerp(1, 0.015, sy)})`, opacity: S.lin('16.88s', 6) * (1 - fade)}}>
          <Fx w={TW} h={TH} effects={tvOn ? [tvSignalOff({amount: clamp01(sig)})] : []}>
            <KitList w={TW} s={ts} head="what you get" rows={KIT_ROWS([0, 0, 0, 0])} />
          </Fx>
          <div style={{position: 'absolute', inset: 0, background: '#ffffff', opacity: clamp01(sy * 1.2), borderRadius: 6}} />
        </div>
      ) : null}
      <Panel at="21.92s" x={100} y={640} w={1720} h={360} c={C.green} pad="0">
        <Illus x={1500} y={300} at="23.92s" />
      </Panel>
      {S.on('23.92s') ? (
        <>
          {tiles.map((t, i) => {
            const tx = 160 + i * 270;
            const lit = ride > 0 && ccx + 100 >= tx + 80 ? 1 : 0;
            const p = S.ease('23.92s', 16, 6 + i * 3);
            return <div key={i} style={{position: 'absolute', left: tx + (1 - p) * -40, top: 880, width: 230, height: 76, borderRadius: 14, opacity: p, boxSizing: 'border-box', border: `2.5px solid ${lit ? C.green : rgba(C.slate, 0.7)}`, background: lit ? rgba(C.green, 0.18) : rgba(C.slate, 0.08), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(32, 700, lit ? C.green : C.slate)}}>{t}</div>;
          })}
          <div style={{position: 'absolute', left: ccx, top: 680, width: 200, height: 170, borderRadius: 14, background: R.code, border: `2px solid ${rgba(C.violet, 0.45)}`, borderTop: `5px solid ${C.violet}`, opacity: S.ease('23.92s', 12)}}>
            {[110, 140, 80, 120].map((w, k) => <div key={k} style={{position: 'absolute', left: 22 + (k === 1 || k === 2 ? 22 : 0), top: 24 + k * 34, width: w, height: 14, borderRadius: 7, background: rgba(C.slate, 0.55)}} />)}
          </div>
        </>
      ) : null}
      <Lab at="28.32s" x={980} y={680} w={800} wrap s={38} c={C.text} wt={700}>code that compiles keeps compiling on newer stable Rust</Lab>
      {S.on('30.72s') ? <div style={{position: 'absolute', left: 980, top: 830, ...txt(32, 600, C.dim), opacity: S.lin('30.72s', 6)}}><Shuffle t="error messages and warnings may change" at="30.72s" seed="w" /></div> : null}
      <Lab at="34.16s" x={980} y={884} s={32} c={C.green}>usually for the better</Lab>
    </>
  );
};
