// "cargo fix": a warning with one clear fix; fixed, after a save.
import React from 'react';
import {whiteNoise} from '@remotion/effects/white-noise';
import {C, FONT, H, Svg, useS, rgba} from '../kit';
import {CompilerMessage, TerminalCard, paintRustc, msgGeom} from '../rustkit';
import {R} from '../palette';
import {Fx, Illus, Lab} from '../motifs';
import {Code, codeX, codeY, SavePoint, wrap, mono, lerp, cl01, smooth} from '../world';
import {FIX_SRC, FIX_WARN, FIX_SUMMARY, FIX_REFUSE, FIX_DIRTY, FIX_FIXED, COMPILING_FIX, FIN_TRIM} from '../code';

// ------------------------------------------------------------------ S0201 A warning with one clear fix
const LS = 24, LW = 1150, NW = FIX_WARN.split('\n').length;
const SUM = [FIX_SUMMARY.slice(0, FIX_SUMMARY.indexOf(' (run')), FIX_SUMMARY.slice(FIX_SUMMARY.indexOf('(run'))];
const LH_ = LS * 1.5, LOGH = 44 + (NW + 1 + SUM.length) * LH_;
/** One build's log: the warning as rustc prints it, then cargo's summary line (wrapped to fit). */
const Log: React.FC<{x: number; y: number; at?: string | number; day: string; sumOut?: number; sumHide?: boolean; dim?: number}> = ({x, y, at = 0, day, sumOut = 0, sumHide, dim = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, width: LW, height: LOGH}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: R.term, border: `2px solid ${rgba(R.warn, 0.45)}`, borderLeft: `6px solid ${R.warn}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)'}} />
    <CompilerMessage text={FIX_WARN} x={0} y={0} s={LS} at={at} stagger={2} card={false} />
    {SUM.map((l, i) => <div key={i} style={{position: 'absolute', left: 32, top: 22 + (NW + 1 + i) * LH_, height: LH_, lineHeight: `${LH_}px`, fontFamily: mono, fontSize: LS, whiteSpace: 'pre', opacity: sumHide ? 0 : 1 - sumOut, transform: `translate(${-sumOut * 80}px, ${sumOut * 60}px)`}}>{paintRustc(i === 0 ? l : l, 'warning')}</div>)}
    <div style={{position: 'absolute', right: 18, top: 12, fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.dim}}>{day}</div>
    {dim > 0 ? <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: rgba('#0b0c10', dim)}} /> : null}
  </div>
);
export const S0201: React.FC = () => {
  const S = useS();
  const FX0 = 600, FY0 = 250, fx = 680, fy = 400;
  const backIn = S.sp('next', 0, {damping: 18});
  const help = S.ease('remove', 12);
  const g = msgGeom(fx, fy, LS);
  const out = smooth(S.lin('last', 20));
  const lift = smooth(S.lin('fix', 26));
  // where "cargo fix" sits in the wrapped summary's second line, and where the fresh prompt puts it
  const sumRow = 1, sumCol = SUM[1].indexOf('cargo fix');
  const sx = fx + 32 + sumCol * LS * 0.6 - out * 80, sy = fy + 22 + (NW + 1 + sumRow) * LH_ + out * 60;
  const px = 100 + 32 + 2 * 30 * 0.6, py = 790 + 46 + 22;
  return (<>
    <H at="next">A warning with one clear fix</H>
    {/* two older builds' logs, behind, under noise: the warning nobody reads any more */}
    <div style={{position: 'absolute', inset: 0, opacity: cl01(backIn * 1.5), transform: `translateY(${(1 - backIn) * 30}px)`}}>
      <Fx x={FX0} y={FY0 - 40} w={1260} h={LOGH + 130} effects={[whiteNoise({amount: 0.25, seed: Math.floor(S.f / 2)})]}>
        <Log x={100} y={0} day="Monday" dim={0.45} />
        <Log x={60} y={40} day="Tuesday" dim={0.3} />
      </Fx>
    </div>
    <Code code={FIX_SRC} x={100} y={280} s={30} title="src/main.rs" border={C.violet} o={S.ease('mut', 14)} tok={(i, t) => i === 1 && t.t === 'mut' && S.on('mut') ? {background: rgba(R.warn, 0.25 * S.ease('mut', 12, 10)), borderRadius: 4} : undefined} />
    {S.on('build') ? <Log x={fx} y={fy} at="build" day="today" sumOut={out} sumHide={false} /> : null}
    {S.on('warns') ? <div style={{position: 'absolute', left: fx + 14, top: g.lineTop(0), width: 46 * LS * 0.6 + 30, height: LH_, background: rgba(R.warn, 0.14 * S.ease('warns', 10)), borderRadius: 6}} /> : null}
    {help > 0 ? <>
      <div style={{position: 'absolute', left: g.colX(12) - 2, top: g.lineTop(4), width: 4 * LS * 0.6 + 4, height: LH_, fontFamily: mono, fontSize: LS, lineHeight: `${LH_}px`, color: C.orange, fontWeight: 700, background: R.term, opacity: help, textShadow: `0 0 12px ${C.orange}`}}>----</div>
      <div style={{position: 'absolute', left: g.colX(12) - 6, top: g.lineTop(6) - 2, width: 23 * LS * 0.6 + 12, height: LH_ + 4, borderRadius: 8, border: `3px solid ${rgba(C.green, help)}`, boxShadow: `0 0 18px ${rgba(C.green, 0.5 * help)}`}} />
    </> : null}
    <Illus x={fx + LW - 190} y={fy + LOGH + 10} t="output trimmed" o={S.ease('build', 10, 20)} />
    {/* the fresh terminal, waiting */}
    <TerminalCard x={100} y={790} w={440} s={30} at="fix" d={-4} cmd="" lines={[]} rows={1} />
    {S.on('last') && lift < 1 ? <div style={{position: 'absolute', left: lerp(sx, px, lift), top: lerp(sy, py, lift) - lift * 0, height: LH_, lineHeight: `${LH_}px`, fontFamily: mono, fontSize: lerp(LS, 30, lift), color: C.text, fontWeight: 700, background: rgba(C.gold, 0.18), borderRadius: 6, padding: '0 4px'}}>cargo fix</div> : null}
    {lift >= 1 ? <div style={{position: 'absolute', left: 132, top: py, height: 45, lineHeight: '45px', fontFamily: mono, fontSize: 30, whiteSpace: 'pre', color: R.termText}}><span style={{color: C.green}}>$ </span>cargo fix<span style={{background: rgba(C.text, 0.8 * (Math.floor(S.f / 15) % 2))}}> </span></div> : null}
  </>);
};

// ------------------------------------------------------------------ S0202 Fixed, after a save
const REF = [...wrap(FIX_REFUSE, 66).split('\n'), '', ...FIX_DIRTY.split('\n')].join('\n');
export const S0202: React.FC = () => {
  const S = useS();
  const s = 34, cx = 120, cy = 250;
  const lift = smooth(S.lin('fixed', 22, 6));
  const carbon = S.ease('see', 20);
  const vc = S.sp('new', 0, {damping: 16});
  const run = S.ease('refuse', 16, -16);
  const commit = S.on('commit') ? Math.sin(cl01(S.lin('commit', 30)) * Math.PI) : 0;
  const unc = S.on('unc') ? cl01(S.lin('unc', 24)) : 0;
  const mutX = codeX(cx, s, [], 1, 8), mutY = codeY(cy, s, 1, 'src/main.rs');
  return (<>
    <H at="tool">Fixed, after a save</H>
    {/* the carbon: a copy laid down behind the file, so the change can be compared */}
    {carbon > 0 ? <Code code={FIX_SRC} x={cx + 30 * carbon} y={cy + 34 * carbon} w={540} s={s} title="src/main.rs (copy)" border={C.slate} o={0.4 * carbon} bg="#1d2533" /> : null}
    <Code code={FIX_SRC} x={cx} y={cy} w={540} s={s} title="src/main.rs" border={C.violet} ins={[{line: 1, col: 8, len: 4, p: 1 - lift, show: lift > 0 ? 0 : 1}]} />
    {lift > 0 && lift < 1 ? <div style={{position: 'absolute', left: mutX, top: mutY - lift * 90, opacity: 1 - lift, fontFamily: mono, fontSize: s, lineHeight: `${s * 1.5}px`, whiteSpace: 'pre', color: R.kw, textShadow: `0 0 14px ${C.violet}`}}>mut </div> : null}
    <Lab x={cx + 588} y={cy + 214} s={26} c={C.dim} o={carbon * (1 - S.lin('fixed', 10))}>{'←'} a copy,<br />to compare</Lab>
    {/* version control: a row of save points; the newest work isn't saved yet */}
    <div style={{position: 'absolute', inset: 0, opacity: cl01(vc * 1.5), transform: `translateX(${(1 - vc) * 40}px)`}}>
      <Lab x={900} y={236} s={26} c={C.dim}>version control</Lab>
      <Svg>
        <path d="M920,330 H1390" stroke={C.line} strokeWidth={6} />
        {[0, 1, 2].map(i => <SavePoint key={i} x={940 + i * 130} y={330} />)}
        <SavePoint x={1340} y={330} hollow c={C.gold} pulse={unc > 0 && unc < 1 ? unc : commit} />
      </Svg>
      <Lab x={1240} y={366} w={200} center s={24} c={C.gold}>uncommitted</Lab>
      {S.on('commit') ? <Lab x={1420} y={312} s={26} c={C.green} o={S.ease('commit', 12) * (1 - 0.5 * S.lin('dirty', 10))}>commit first…</Lab> : null}
    </div>
    {/* cargo fix runs up to the file and stops short */}
    <Svg>
      {run > 0 ? <><path d={`M380,${lerp(640, 566, run)} V640`} stroke={C.red} strokeWidth={5} strokeDasharray="12 9" opacity={1 - S.lin('dirty', 10)} />
        {run >= 1 ? <path d="M350,566 H410" stroke={C.red} strokeWidth={7} strokeLinecap="round" opacity={1 - S.lin('dirty', 10)} /> : null}</> : null}
    </Svg>
    <TerminalCard x={cx} y={650} w={720} s={28} at="tool" d={4} cmd="cargo fix" lines={[]} rows={2} />
    {S.on('dirty') ? <TerminalCard x={cx} y={650} w={720} s={28} at="dirty" cmdAt="dirty" cmd="cargo fix --allow-dirty" lines={[{t: FIX_FIXED, at: 'fixed'}]} /> : null}
    <CompilerMessage text={REF} x={900} y={430} s={22} at="refuse" d={10} stagger={2} style={{opacity: (1 - 0.6 * S.lin('dirty', 12)) * (1 - S.lin('clean', 12))}} />
    {S.on('refuse', 10) ? <Illus x={1660} y={394} t="output trimmed" o={S.ease('refuse', 10, 14) * (1 - S.lin('clean', 12))} /> : null}
    <TerminalCard x={900} y={790} w={940} s={24} at="clean" d={-6} cmdAt="clean" cmd="cargo build" lines={[{t: COMPILING_FIX, at: 'clean', d: 30}, {t: FIN_TRIM, at: 'clean', d: 40}]} />
    {S.on('clean') ? <Lab x={900} y={720} s={30} c={C.green} o={S.ease('clean', 12, 40)}>built: no warning</Lab> : null}
  </>);
};
