// Scenes for section 4: Profiles and recap (S4-1 … S4-4)
import React from 'react';
import {zoomBlur} from '@remotion/effects/zoom-blur';
import {blur} from '@remotion/effects/blur';
import {C, FONT, rgba, useS, H, Svg, Ring} from '../kit';
import {TerminalCard, termGeom} from '../rustkit';
import {Fx, Illus} from '../fx';
import {Lab, Panel, Tick, Shell, KitList, kitH, Peg, Icon, FKind, kindC, txt, lerp, clamp01, MS, mo} from '../motifs';

const Node: React.FC<{x: number; y: number; k: FKind; n: string; o?: number; s?: number}> = ({x, y, k, n, o = 1, s = 30}) => (
  <div style={{position: 'absolute', left: x - 200, top: y - 26, width: 400, display: 'flex', justifyContent: 'center', opacity: o}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 10, padding: '6px 16px', borderRadius: 12, background: C.bg, border: `2px solid ${rgba(kindC(k), 0.5)}`}}>
      <Icon k={k} s={s} /><span style={txt(s, 700, kindC(k), true)}>{n}</span>
    </div>
  </div>
);

// ---------------------------------------------------------------- S4-1 Two profiles
export const F21: React.FC = () => {
  const S = useS();
  const e = (k: string, n = 14, d = 0) => (S.on(k, d) ? S.ease(k, n, d) : 0);
  const X = 100, Y = 250, s = 26;
  const g = termGeom(X, Y, s);
  const T = {x: 1530, y: 300}, D = {x: 1340, y: 430}, Rl = {x: 1720, y: 430};
  const show = e('9.20s', 12), rel = e('11.04s', 16), dDim = S.on('13.04s') ? 1 - 0.6 * S.lin('13.04s', 12) : 1;
  // zoom blur on "faster to run", 26.84–28.20 s, clearing to nothing
  const z0 = S.at('26.84s'), z1 = S.at('28.20s');
  const zOn = S.f >= z0 && S.f < z1;
  const zAmt = Math.max(0, 90 * (1 - clamp01((S.f - z0) / Math.max(1, z1 - z0))));
  return (
    <>
      <H color={C.gold} at="0.00s">Two profiles</H>
      <Shell x={X} y={Y} w={1060} s={s} at="1.36s" rows={[
        {t: 'cargo build --release', at: '1.36s', cmd: true, dur: 20},
        {t: '   Compiling hello_cargo v0.1.0 (/…/hello_cargo)', at: '5.36s'},
        {t: '    Finished `release` profile [optimized] target(s) in 0.22s', at: '7.84s'},
      ]} />
      <Svg>
        {S.on('3.68s') ? <rect x={g.colX(14) - 4} y={g.lineTop(0) + 2} width={g.colX(23) - g.colX(14) + 8} height={g.lh - 4} rx={6} fill={rgba(C.green, 0.15)} stroke={C.green} strokeWidth={3} opacity={e('3.68s', 8)} /> : null}
        {S.on('7.84s') ? <rect x={g.colX(13) - 4} y={g.lineTop(2) + 2} width={g.colX(22) - g.colX(13) + 8} height={g.lh - 4} rx={6} fill="none" stroke={C.green} strokeWidth={3} opacity={e('7.84s', 8, 4)} /> : null}
        {/* target/ forking in two */}
        {show > 0 ? <g opacity={show}>
          <path d={`M${T.x},${T.y + 26} C${T.x},${T.y + 80} ${D.x},${D.y - 80} ${D.x},${D.y - 26}`} fill="none" stroke={C.slate} strokeWidth={4} opacity={dDim} />
          <line x1={D.x} y1={D.y + 26} x2={D.x} y2={D.y + 74} stroke={C.slate} strokeWidth={4} opacity={dDim} />
        </g> : null}
        {rel > 0 ? <>
          <path d={`M${T.x},${T.y + 26} C${T.x},${T.y + 80} ${Rl.x},${Rl.y - 80} ${Rl.x},${Rl.y - 26}`} fill="none" stroke={C.green} strokeWidth={4} strokeDasharray="400" strokeDashoffset={400 * (1 - rel)} />
          <line x1={Rl.x} y1={Rl.y + 26} x2={Rl.x} y2={Rl.y + 74} stroke={C.green} strokeWidth={4} opacity={rel} />
        </> : null}
      </Svg>
      {show > 0 ? <>
        <Node x={T.x} y={T.y} k="dir" n="target/" o={show} />
        <Node x={D.x} y={D.y} k="dir" n="debug/" o={show * dDim} />
        <Node x={D.x} y={D.y + 100} k="exe" n="hello_cargo" o={show * dDim} s={26} />
      </> : null}
      {rel > 0 ? <Node x={Rl.x} y={Rl.y} k="dir" n="release/" o={rel} /> : null}
      {S.on('11.04s', 12) ? <div style={{position: 'absolute', left: 0, top: (1 - S.sp('11.04s', 12)) * -60}}><Node x={Rl.x} y={Rl.y + 100} k="exe" n="hello_cargo" o={S.lin('11.04s', 6, 12)} s={26} /></div> : null}
      {/* two columns */}
      <Lab at="16.60s" x={100} y={650} s={38} c={C.blue} wt={700}>{mo('dev', C.blue)} <span style={{color: C.dim}}>→</span> {mo('target/debug', C.slate)}</Lab>
      <Lab at="19.28s" x={100} y={725} s={34} c={C.text}>quick to compile</Lab>
      <Lab at="20.80s" x={100} y={782} s={34} c={C.dim}>you rebuild often</Lab>
      <Lab at="21.96s" x={1000} y={650} s={38} c={C.green} wt={700}>{mo('release', C.green)} <span style={{color: C.dim}}>→</span> {mo('target/release', C.slate)}</Lab>
      <Lab at="25.36s" x={1000} y={725} s={34} c={C.text}>slower to compile</Lab>
      {S.on('26.84s') ? (
        <Fx x={960} y={740} w={880} h={200} effects={zOn ? [zoomBlur({amount: zAmt, center: [0.2, 0.5], samples: 32})] : []}>
          <div style={{position: 'absolute', left: 40, top: 70, ...txt(42, 800, C.green)}}>faster to run</div>
        </Fx>
      ) : null}
      <div style={{position: 'absolute', left: 950, top: 640, width: 3, height: 300, background: rgba(C.slate, 0.3), opacity: e('21.96s', 10)}} />
    </>
  );
};

// ---------------------------------------------------------------- S4-2 Pause: which build do you time?
const Stopwatch: React.FC<{r?: number; c?: string}> = ({r = 105, c = C.text}) => (
  <svg width={2 * r + 40} height={2 * r + 70} style={{position: 'absolute', left: 0, top: 0}}>
    <g transform={`translate(${r + 20},${r + 50})`}>
      <rect x={-16} y={-r - 40} width={32} height={22} rx={6} fill={c} />
      <line x1={0} y1={-r - 18} x2={0} y2={-r} stroke={c} strokeWidth={8} />
      <circle r={r} fill={rgba(C.panel, 0.9)} stroke={c} strokeWidth={8} />
      {Array.from({length: 12}, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return <line key={i} x1={Math.sin(a) * (r - 14)} y1={-Math.cos(a) * (r - 14)} x2={Math.sin(a) * (r - 30)} y2={-Math.cos(a) * (r - 30)} stroke={c} strokeWidth={i % 3 === 0 ? 6 : 3} strokeLinecap="round" />;
      })}
      <line x1={0} y1={0} x2={r * 0.45} y2={-r * 0.5} stroke={c} strokeWidth={6} strokeLinecap="round" />
      <circle r={9} fill={c} />
    </g>
  </svg>
);
export const F22: React.FC = () => {
  const S = useS();
  const e = (k: string, n = 14, d = 0) => (S.on(k, d) ? S.ease(k, n, d) : 0);
  const DC = 520, RC = 1260, CY = 760, SWY = 430, r = 105;
  const relOn = e('10.77s', 10);
  const dDim = S.on('18.05s') ? 1 - 0.55 * S.lin('18.05s', 10) : 1;
  const bOn = S.on('20.61s');
  const rad = bOn ? Math.max(0.5, 11 * S.ease('20.61s', 14)) : 0;
  const lit = e('16.45s', 10);
  const chip = (t: React.ReactNode, c: string, o = 1, x: number) => (
    <div style={{position: 'absolute', left: x - 300, top: CY, width: 600, display: 'flex', justifyContent: 'center', opacity: o}}>
      <div style={{padding: '10px 22px', borderRadius: 14, border: `2.5px solid ${c}`, background: rgba(c, 0.12), ...txt(30, 700, c, true), display: 'flex', alignItems: 'center', gap: 14}}>{t}</div>
    </div>
  );
  return (
    <>
      <H color={C.gold} at="0.00s">Your turn: which build do you time?</H>
      <Panel at="0.40s" x={100} y={240} w={1300} h={170} c={C.gold}>
        <Lab at="1.84s" x={28} y={22} s={36} c={C.text}>You want to measure how fast your program runs.</Lab>
        <Lab at="6.12s" x={28} y={86} s={46} c={C.gold} wt={800}>Which executable do you time?</Lab>
      </Panel>
      <Ring x={1760} y={190} />
      {S.on('4.56s') ? <>
        {chip('target/debug/hello_cargo', C.slate, e('4.56s', 10) * dDim, DC)}
        {chip(<><span><span style={{background: rgba(C.green, 0.3 * lit), borderRadius: 6}}>target/release</span>/hello_cargo</span>{relOn > 0 ? <span style={{fontFamily: FONT, fontWeight: 900, opacity: relOn}}>✓</span> : null}</>, relOn > 0.5 ? C.green : C.slate, e('4.56s', 10, 4), RC)}
      </> : null}
      {S.on('10.77s') ? <div style={{position: 'absolute', left: RC - r - 20, top: SWY, opacity: relOn, transform: `translateY(${(1 - relOn) * 20}px)`}}><Stopwatch r={r} c={C.green} /></div> : null}
      {S.on('17.37s') ? (
        <Fx x={DC - r - 40} y={SWY - 20} w={2 * r + 80} h={2 * r + 110} effects={bOn ? [blur({radius: rad})] : []} style={{opacity: e('17.37s', 10)}}>
          <div style={{position: 'absolute', left: 20, top: 20}}><Stopwatch r={r} c={C.slate} /></div>
        </Fx>
      ) : null}
      <Lab at="13.97s" x={RC - 300} y={CY + 80} w={600} center s={30} c={C.text} mono>cargo build --release</Lab>
      <Lab at="18.05s" x={DC - 300} y={CY + 80} w={600} center s={30} c={C.dim}>unoptimized</Lab>
      <Lab at="21.09s" x={DC - 300} y={CY + 130} w={600} center s={32} c={C.text} wt={700}>its speed tells you little</Lab>
      <Illus at="10.77s" d={8} x={RC + 150} y={SWY + 20} />
    </>
  );
};

// ---------------------------------------------------------------- S4-3 Same commands, any machine
export const F23: React.FC = () => {
  const S = useS();
  const e = (k: string, n = 14, d = 0) => (S.on(k, d) ? S.ease(k, n, d) : 0);
  const CW = 440, CH = 310, CY = 250, X0 = 740;
  const cards = [{to: 160, at: '4.24s', os: 'Linux'}, {to: 740, at: '4.88s', os: 'macOS'}, {to: 1320, at: '5.84s', os: 'Windows'}];
  const reg = e('3.84s', 10) * (1 - e('4.24s', 10));
  const cmds = ['cargo new', 'cargo build', 'cargo run', 'cargo check'];
  return (
    <>
      <H color={C.gold} at="0.00s">Same commands, any machine</H>
      {S.on('0.52s') ? cards.map((c, i) => {
        const p = e(c.at, 18);
        const x = lerp(X0, c.to, p);
        return (
          <div key={i} style={{position: 'absolute', left: x, top: CY, width: CW, height: CH, borderRadius: 20, boxSizing: 'border-box', background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2.5px solid ${rgba(C.slate, 0.7)}`, boxShadow: '0 16px 40px rgba(0,0,0,0.45)', opacity: e('0.52s', 10)}}>
            {S.on(c.at) ? <div style={{position: 'absolute', left: 28, top: 18, ...txt(30, 800, C.slate), letterSpacing: 2, opacity: S.lin(c.at, 8)}}>{c.os}</div> : null}
            {cmds.map((t, k) => S.on('2.32s', k * 4) ? <div key={k} style={{position: 'absolute', left: 28, top: 78 + k * 54, opacity: S.lin('2.32s', 8, k * 4), ...txt(34, 700, C.green, true)}}>{t}</div> : null)}
          </div>
        );
      }) : null}
      <Svg>
        {reg > 0 ? [[X0, CY], [X0 + CW, CY], [X0, CY + CH], [X0 + CW, CY + CH]].map(([x, y], i) => (
          <g key={i} opacity={reg} stroke={C.gold} strokeWidth={3}>
            <line x1={x - 30} y1={y} x2={x + 30} y2={y} /><line x1={x} y1={y - 30} x2={x} y2={y + 30} /><circle cx={x} cy={y} r={12} fill="none" />
          </g>
        )) : null}
      </Svg>
      <Shell x={560} y={640} w={800} s={30} at="7.92s" rows={[
        {t: 'git clone example.org/someproject', at: '10.76s', cmd: true, dur: 26},
        {t: 'cd someproject', at: '11.92s', cmd: true, dur: 16},
        {t: 'cargo build', at: '13.76s', cmd: true, dur: 14},
      ]} />
      <Illus at="10.76s" d={20} x={1380} y={725} t="for example" />
      <Lab at="16.52s" x={0} y={895} w={1920} center s={36} c={C.text} wt={700}>almost any Rust project</Lab>
    </>
  );
};

// ---------------------------------------------------------------- S4-4 One command away
export const F24: React.FC = () => {
  const S = useS();
  const e = (k: string, n = 14, d = 0) => (S.on(k, d) ? S.ease(k, n, d) : 0);
  const ks = 30, KW = 1000, KX = 460, KY = 190;
  const KHh = kitH(7, ks);
  const aside = e('19.60s', 18);
  const sans = (t: string) => <span style={{fontFamily: FONT, fontWeight: 700}}>{t}</span>;
  const FX = 160, FY = 420, FW = 440, FH = 300;
  const L0 = {x: FX, y: FY + FH}, L1 = {x: 1760, y: 700};
  const draw = e('21.04s', 18);
  const merge = e('22.88s', 18);
  const pegT = [0.3, 0.55, 0.8].map(t => lerp(t, 0.55, merge));
  return (
    <>
      {S.on('1.28s') && aside < 1 ? (
        <div style={{position: 'absolute', left: KX, top: KY, width: KW, height: KHh, opacity: e('1.28s', 12) * (1 - aside), transform: `translateX(${-900 * aside}px) scale(${1 - 0.3 * aside})`}}>
          <KitList w={KW} s={ks} head="the whole toolkit" rows={[
            {a: 'rustup', b: 'installs, keeps current', at: '2.40s'},
            {a: 'rustc main.rs', b: 'one file', at: '5.68s'},
            {a: 'cargo', at: '8.88s', head: true, ac: '#1f7a4c'},
            {a: 'cargo new', b: 'start', at: '11.44s', ind: true},
            {a: 'cargo check', b: 'while you write', at: '13.12s', ind: true},
            {a: 'cargo run', b: 'try it', at: '14.88s', ind: true},
            {a: 'cargo build --release', b: "when it's done", at: '16.80s', ind: true},
          ]} />
        </div>
      ) : null}
      {S.on('1.28s') && aside < 1 ? <div style={{opacity: 1 - aside}}><Illus at="1.28s" d={10} x={KX + KW + 20} y={KY + 10} /></div> : null}
      {S.on('20.08s') ? (
        <div style={{position: 'absolute', left: FX, top: FY, width: FW, height: FH, borderRadius: 20, border: `3px dashed ${rgba(C.slate, 0.8)}`, background: rgba(C.slate, 0.05), opacity: e('20.08s', 12), boxSizing: 'border-box'}}>
          <div style={{position: 'absolute', left: 24, top: -22, background: C.bg, padding: '0 12px', ...txt(32, 700, C.slate, true)}}>~/projects/</div>
          <div style={{position: 'absolute', left: 0, right: 0, top: FH / 2 - 24, textAlign: 'center', ...txt(34, 500, C.dim), fontStyle: 'italic'}}>(empty)</div>
        </div>
      ) : null}
      <TerminalCard x={1300} y={520} s={40} at="21.04s" cmd="" lines={[{t: 'Hello, world!', c: C.green}]} />
      <Svg>
        {draw > 0 ? <line x1={L0.x} y1={L0.y} x2={lerp(L0.x, L1.x, draw)} y2={lerp(L0.y, L1.y, draw)} stroke={C.slate} strokeWidth={4} strokeLinecap="round" /> : null}
        {draw > 0 ? pegT.map((t, i) => <g key={i} opacity={draw}><Peg x={lerp(L0.x, L1.x, t)} y={lerp(L0.y, L1.y, t)} p={1} c={C.blue} /></g>) : null}
      </Svg>
      <Lab at="23.72s" x={0} y={220} w={1920} center s={104} c={C.text} wt={800}>One Command Away</Lab>
    </>
  );
};
