// Scenes for section 0: Cold open (S0-1, S0-2)
import React from 'react';
import {C, FONT, rgba, useS, Svg} from '../kit';
import {TerminalCard} from '../rustkit';
import {Illus} from '../fx';
import {Lab, Peg, txt, lerp, MS} from '../motifs';

// ---------------------------------------------------------------- S0-1 An empty folder, then a running program
export const F01: React.FC = () => {
  const S = useS();
  // the folder (left) and the terminal (right)
  const FX = 110, FY = 300, FW = 480, FH = 340;
  const TX = 850, TY = 300;
  // guy line from the folder's bottom-left corner to the terminal's bottom-right corner
  const L0 = {x: FX, y: FY + FH}, L1 = {x: 1840, y: 700};
  const draw = S.ease('9.80s', 24);
  const pt = (t: number) => ({x: lerp(L0.x, L1.x, t), y: lerp(L0.y, L1.y, t)});
  const pegs = [
    {t: 0.3, at: '12.16s', a: 'rustup', b: 'installs Rust'},
    {t: 0.55, at: '14.64s', a: 'rustc', b: 'the compiler'},
    {t: 0.8, at: '17.04s', a: 'cargo', b: 'builds and runs projects'},
  ];
  const marks = S.on('10.80s') ? S.lin('10.80s', 10) : 0;
  const glowP = S.on('21.04s') ? Math.sin(Math.PI * S.lin('21.04s', 18)) : 0;
  return (
    <>
      {S.on('0.24s') ? (
        <div style={{position: 'absolute', left: FX, top: FY, width: FW, height: FH, borderRadius: 20, border: `3px dashed ${rgba(C.slate, 0.8)}`, background: rgba(C.slate, 0.05), opacity: S.ease('0.24s', 14), boxSizing: 'border-box'}}>
          <div style={{position: 'absolute', left: 24, top: -22, background: C.bg, padding: '0 12px', ...txt(32, 700, C.slate, true)}}>~/projects/</div>
        </div>
      ) : null}
      <Lab at="1.12s" x={FX} y={FY + FH / 2 - 22} w={FW} center s={36} c={C.dim} wt={500} style={{fontStyle: 'italic'}}>(empty)</Lab>
      <Lab at="0.24s" x={FX} y={FY - 80} s={26} c={C.dim} wt={700} style={{letterSpacing: 2.5, textTransform: 'uppercase'}}>before</Lab>
      <Lab at="2.80s" x={TX} y={TY - 70} s={26} c={C.dim} wt={700} style={{letterSpacing: 2.5, textTransform: 'uppercase'}}>a few minutes later</Lab>
      <TerminalCard x={TX} y={TY} s={32} at="2.80s" cmd="cargo run" lines={[
        {t: '   Compiling hello_cargo v0.1.0 (/…/hello_cargo)', at: '6.16s'},
        {t: '    Finished `dev` profile …', at: '6.16s', d: 5},
        {t: '     Running `target/debug/hello_cargo`', at: '7.00s'},
        {t: 'Hello, world!', at: '8.16s', c: C.green},
      ]} />
      <Svg>
        {draw > 0 ? <line x1={L0.x} y1={L0.y} x2={lerp(L0.x, L1.x, draw)} y2={lerp(L0.y, L1.y, draw)} stroke={C.slate} strokeWidth={4} strokeLinecap="round" /> : null}
        {draw > 0 ? <circle cx={L0.x} cy={L0.y} r={7} fill={C.slate} /> : null}
        {draw >= 1 ? <circle cx={L1.x} cy={L1.y} r={7} fill={C.slate} /> : null}
        {marks > 0 ? pegs.map((p, i) => {
          const q = pt(p.t);
          const dr = S.on(p.at) ? S.ease(p.at, 14) : 0;
          return <g key={i} opacity={marks}><Peg x={q.x} y={q.y} p={dr} c={dr > 0 ? C.blue : C.slate} glow={i === 0 ? glowP : 0} /></g>;
        }) : null}
      </Svg>
      {pegs.map((p, i) => {
        const q = pt(p.t);
        return (
          <Lab key={i} at={p.at} d={4} x={q.x - 220} y={q.y + 60} w={440} center s={42} c={C.blue} mono wt={700}>
            {p.a}
            <div style={{...txt(32, 600, C.dim), marginTop: 6, textAlign: 'center'}}>{p.b}</div>
          </Lab>
        );
      })}
      <Illus at="9.80s" d={10} x={1500} y={930} t="illustration: a guy line" />
    </>
  );
};

// ---------------------------------------------------------------- S0-2 Title
const Sack: React.FC<{x: number; y: number; n: number; cinch: number; tag: number; lift?: number; code: string; cap: string}> = ({x, y, n, cinch, tag, lift = 0, code, cap}) => {
  // a soft stuff sack: wide open mouth that draws tight as cinch goes 0 -> 1
  const W = 300, H = 300;
  const mouth = lerp(120, 34, cinch);
  const cx = W / 2;
  const topY = 40;
  const body = `M${cx - mouth},${topY} C${cx - mouth - 30},${topY + 60} ${cx - 140},${topY + 90} ${cx - 138},${topY + 170} C${cx - 136},${H - 20} ${cx - 100},${H} ${cx},${H} C${cx + 100},${H} ${cx + 136},${H - 20} ${cx + 138},${topY + 170} C${cx + 140},${topY + 90} ${cx + mouth + 30},${topY + 60} ${cx + mouth},${topY} Z`;
  const col = tag > 0 ? C.blue : C.slate;
  return (
    <div style={{position: 'absolute', left: x - W / 2, top: y - lift, width: W, height: H + 200}}>
      <svg width={W} height={H + 10} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        <path d={body} fill={rgba(C.slate, 0.1)} stroke={C.slate} strokeWidth={4} strokeLinejoin="round" />
        {/* open mouth ellipse, flattening as it cinches */}
        <ellipse cx={cx} cy={topY} rx={mouth} ry={lerp(22, 6, cinch)} fill={rgba(C.bg, 0.9)} stroke={C.slate} strokeWidth={4} />
        {/* drawstring and toggle */}
        <path d={`M${cx - mouth},${topY + 8} Q${cx},${topY + 22 - 10 * cinch} ${cx + mouth},${topY + 8}`} fill="none" stroke={col} strokeWidth={4} />
        <line x1={cx + mouth} y1={topY + 8} x2={cx + mouth + 18 + 20 * cinch} y2={topY + 50 + 30 * cinch} stroke={col} strokeWidth={4} strokeLinecap="round" />
        <rect x={cx + mouth + 10 + 20 * cinch} y={topY + 44 + 30 * cinch} width={18} height={26} rx={6} fill={col} />
        <text x={cx} y={topY + 190} textAnchor="middle" fill={rgba(C.slate, 0.9)} fontFamily={MS} fontWeight={700} fontSize={84}>{n}</text>
      </svg>
      {tag > 0 ? (
        <div style={{position: 'absolute', left: 0, top: H + 24, width: W, textAlign: 'center', opacity: tag, transform: `translateY(${(1 - tag) * 14}px)`}}>
          <div style={txt(40, 700, C.blue, true)}>{code}</div>
          <div style={{...txt(30, 600, C.dim), marginTop: 6}}>{cap}</div>
        </div>
      ) : null}
    </div>
  );
};
export const F02: React.FC = () => {
  const S = useS();
  const e = (k: string, n = 14) => (S.on(k) ? S.ease(k, n) : 0);
  const sacks = [
    {tag: '2.60s', cinch: '3.84s', code: 'rustup', cap: 'install'},
    {tag: '5.28s', cinch: '7.20s', code: 'rustc', cap: 'compile one file'},
    {tag: '11.04s', cinch: '13.12s', code: 'cargo', cap: 'build projects'},
  ];
  const row = e('1.92s', 16);
  return (
    <>
      <Lab at="0.00s" x={0} y={150} w={1920} center s={118} c={C.text} wt={800}>One Command Away</Lab>
      <Lab at="0.88s" x={0} y={305} w={1920} center s={44} c={C.dim} wt={500}>Rust, from install to {<span style={{fontFamily: MS, color: C.green}}>cargo run</span>}</Lab>
      {row > 0 ? sacks.map((s, i) => (
        <div key={i} style={{opacity: Math.min(1, row * 1.4)}}>
          <Sack x={480 + i * 480} y={420 + (1 - row) * 30} n={i + 1} tag={e(s.tag)} cinch={e(s.cinch, 12)} code={s.code} cap={s.cap} lift={i === 0 ? 26 * e('14.56s', 16) : 0} />
        </div>
      )) : null}
      <Illus at="1.92s" d={10} x={1560} y={960} />
    </>
  );
};
