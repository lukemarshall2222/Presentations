// "Installing programs".
import React from 'react';
import {dropShadow} from '@remotion/effects/drop-shadow';
import {C, Svg, Ring, useS, rgba, interpolate, CL} from '../kit';
import {TerminalCard, CompilerMessage, termGeom} from '../rustkit';
import {Fx, Illus, Lab, Question, useGapDim} from '../motifs';
import {Bowl, Cupboards, Dough, Jar, Loaf, Oven, Parcel, Recipe, lerp, smooth, clamp01, mono, FLOUR, WOOD, WOOD2, STEEL} from '../world';
import {INSTALL_RAND_ERR, RG_DOWN, RG_COMPILE, RG_COMPILE_RG, RG_FINISHED, RG_INSTALLING, RG_INSTALLED, RG_WARN} from '../code';

/** A plain counter top, x0..x1, top at y. */
const CounterTop: React.FC<{x0: number; x1: number; y: number; fl?: number}> = ({x0, x1, y, fl = 1000}) => (
  <g>
    <ellipse cx={(x0 + x1) / 2} cy={fl + 2} rx={(x1 - x0) / 2} ry={12} fill="#000" opacity={0.3} />
    <rect x={x0 + 20} y={y + 22} width={x1 - x0 - 40} height={fl - y - 22} fill={WOOD2} />
    {Array.from({length: Math.floor((x1 - x0 - 40) / 220)}, (_, i) => <rect key={i} x={x0 + 40 + i * 220} y={y + 50} width={190} height={fl - y - 80} rx={4} fill="none" stroke="#47301c" strokeWidth={5} />)}
    <rect x={x0} y={y} width={x1 - x0} height={24} rx={4} fill={WOOD} />
    <rect x={x0} y={y} width={x1 - x0} height={6} rx={3} fill="#fff" opacity={0.18} />
  </g>
);

// ------------------------------------------------------------------ S0601 Only things that run (pause)
export const S0601: React.FC = () => {
  const S = useS();
  const dim = useGapDim(0.12);
  const TOP = 720;
  const push = interpolate(S.f, [S.at('refuses'), S.at('refuses', 14), S.at('refuses', 26), S.at('refuses', 42)], [0, 1, 1, 0], CL);
  const lift = S.ease('runs', 26);
  const spoon = smooth(S.lin('inside', 34, 4));
  const err = S.ease('refuses', 12, 4);
  const LX = 640, JX = 1100, BX = 1560;
  const ly = TOP - 70 * lift;
  return (<>
    <div style={{position: 'absolute', inset: 0, opacity: dim}}>
      <Svg>
        <CounterTop x0={300} x1={1800} y={TOP} />
        <Jar x={JX + 380 * push} y={TOP} s={0.95} label="rand" />
        {S.on('inside') ? <><Bowl x={BX} y={TOP} s={1.4} fill="#efe2c2" /><Dough x={BX} y={TOP - 64} w={130} h={26} /></> : null}
        {S.on('inside') && spoon < 1 ? <g transform={`translate(${lerp(JX, BX, spoon)},${TOP - 250 - Math.sin(spoon * Math.PI) * 120})`}>
          <rect x={-8} y={-110} width={14} height={110} rx={6} fill={STEEL} />
          <ellipse cx={0} cy={4} rx={26} ry={16} fill={STEEL} />
          <ellipse cx={0} cy={0} rx={20} ry={10} fill="#efe2c2" opacity={1 - smooth((spoon - 0.8) / 0.2)} />
        </g> : null}
      </Svg>
      {/* the loaf, which stands on its own: it is lifted clear, with its shadow left on the counter */}
      <Fx x={LX - 220} y={TOP - 260} w={440} h={300} effects={[dropShadow({radius: 6 + 18 * lift, offsetX: 0, offsetY: 6 + 60 * lift, opacity: 0.35 + 0.25 * lift, color: '#000000'})]}>
        <svg width={440} height={300} viewBox={`${LX - 220} ${TOP - 260} 440 300`}><Loaf x={LX} y={ly - 4} s={1.15} /></svg>
      </Fx>
      <Svg>{lift > 0 ? <ellipse cx={LX} cy={TOP - 120} rx={260} ry={200} fill="#ffd58a" opacity={0.08 * lift} /> : null}</Svg>
      {S.on('runs') ? <Lab x={LX - 200} y={450} w={400} center s={28} c={C.green} o={S.ease('runs', 12, 16)}>binary: runs</Lab> : null}
      {S.on('alone') ? <Lab x={JX - 230} y={450} w={460} center s={28} c={C.gold} o={S.ease('alone', 12)}>library: goes into something</Lab> : null}
      {S.on('fetch') ? <Lab x={100} y={220} s={32} c={C.text} o={S.ease('fetch', 12) * (1 - S.lin('q', 10))}><span style={{fontFamily: mono, color: C.blue}}>cargo install</span> <span style={{fontFamily: mono}}>NAME</span>: someone else's program, for you to run</Lab> : null}
      {S.on('tools') ? <Lab x={100} y={276} s={28} c={C.dim} o={S.ease('tools', 12) * (1 - S.lin('q', 10))}>tools Rust programmers pass around, not a system installer</Lab> : null}
    </div>
    {S.on('lib') ? <Svg><g opacity={1}><text x={JX} y={TOP - 280} fontFamily={mono} fontSize={30} fontWeight={700} fill={C.gold} textAnchor="middle" opacity={S.ease('lib', 12) * (1 - err)}>a library</text></g></Svg> : null}
    {err > 0 ? <div style={{opacity: err}}>
      <TerminalCard x={90} y={200} s={22} at={0} cmd="cargo install rand --version 0.8.5" cmdAt={0} lines={INSTALL_RAND_ERR.split('\n').map((t, i) => ({t, at: 0, c: i === 0 ? C.red : undefined}))} title="for example" />
    </div> : null}
    <Question at="q" x={100} y={220} w={1200}><span style={{fontFamily: mono, color: C.gold}}>rand</span> is a library. What does <span style={{fontFamily: mono, color: C.blue}}>cargo install rand</span> do?</Question>
    <Ring x={1640} y={300} />
  </>);
};

// ------------------------------------------------------------------ S0602 ripgrep
export const S0602: React.FC = () => {
  const S = useS();
  const s = 22, TX = 90, TY = 200, g = termGeom(TX, TY, s);
  const FL = 980;
  const arrive = S.ease('real', 26, 6);
  const open = S.lin('source', 20);
  const into = smooth(S.lin('compiles', 40, 10));
  const out = smooth(S.lin('rg', 26, -14));
  const PX = 1320, OX = 1660;
  const lit = S.ease('rg', 12);
  const comp = [...RG_COMPILE, RG_COMPILE_RG];
  const lines = [
    {t: RG_DOWN, at: 'watch', d: 20},
    ...comp.map((t, i) => ({t, at: 'compiles', d: 6 + i * 9})),
    {t: RG_FINISHED, at: 'release', d: 0},
    {t: RG_INSTALLING, at: 'last', d: 0},
    {t: RG_INSTALLED, at: 'last', d: 10},
  ];
  const heat = into > 0 && out < 1 ? 1 : 0;
  return (<>
    <TerminalCard x={TX} y={TY} s={s} at="real" cmd="cargo install ripgrep" cmdAt="real" lines={lines} title="~" />
    {S.on('watch') ? <Illus x={TX} y={TY + 424} t="output trimmed; versions and times: yours will differ" o={S.ease('watch', 12)} /> : null}
    {lit > 0 ? <div style={{position: 'absolute', left: g.colX(0) - 8, top: g.lineTop(9), width: RG_INSTALLED.length * s * 0.6 + 16, height: g.lh, borderRadius: 6, border: `3px solid ${rgba(C.gold, 0.9 * lit)}`, background: rgba(C.gold, 0.1 * lit)}} /> : null}
    {S.on('release') ? <Lab x={TX + 300} y={TY + 470} s={26} c={C.green} o={S.ease('release', 12)}>built with the release profile</Lab> : null}
    <Svg>
      <rect x={1000} y={FL} width={860} height={14} rx={7} fill="#2a2220" />
      <Oven x={OX} y={FL} s={0.7} fire={1} f={S.f} hot={0.4 * heat} />
      <g transform={`translate(${(1 - arrive) * 400},${-(1 - arrive) * 0})`} opacity={Math.min(1, arrive * 2)}>
        <Parcel x={PX} y={FL} s={0.9} label="ripgrep" open={open} />
      </g>
      {/* the recipe and the ingredients, out of the parcel, then into the oven */}
      {S.on('source', 10) && into < 1 ? <g opacity={1 - smooth((into - 0.8) / 0.2)}>
        <Recipe x={lerp(PX, OX - 40, into)} y={lerp(FL - 190, FL - 130, into) - 60 * smooth(S.lin('source', 14, 10)) * (1 - into)} s={lerp(0.9, 0.4, into)} rot={-4} lines={['source code', 'for ripgrep', '51 packages']} />
        <Bowl x={lerp(PX - 120, OX - 40, into)} y={lerp(FL - 170, FL - 110, into)} s={lerp(0.6, 0.3, into)} fill={FLOUR} />
        <Bowl x={lerp(PX + 120, OX + 30, into)} y={lerp(FL - 170, FL - 110, into)} s={lerp(0.6, 0.3, into)} fill="#cfe0e6" />
      </g> : null}
      {out > 0 ? <Loaf x={lerp(OX, 1120, out)} y={lerp(FL - 110, FL, out) - Math.sin(out * Math.PI) * 120} s={lerp(0.4, 0.95, out)} burnt="rg" ps={54} /> : null}
    </Svg>
    {S.on('source') ? <Lab x={PX - 150} y={FL - 430} w={400} center s={26} c={C.dim} o={S.ease('source', 12, 10) * (1 - S.lin('compiles', 10))}>no program inside: a recipe</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0603 Where it goes
export const S0603: React.FC = () => {
  const S = useS();
  const names = ['/usr/local/bin', '/usr/bin', '/bin', '~/.cargo/bin'];
  const CY = 290, CW = 330;
  // first search: three doors open in turn and close; second: four, and the last stays open
  const first = (i: number) => interpolate(S.f, [S.at('goes', 40 + i * 18), S.at('goes', 50 + i * 18), S.at('path', -12), S.at('path', -2)], [0, 1, 1, 0], CL);
  const second = (i: number) => {
    const a = S.at('path', 40 + i * 16);
    return i < 3 ? interpolate(S.f, [a, a + 8, a + 20, a + 28], [0, 1, 1, 0], CL) : interpolate(S.f, [a, a + 10], [0, 1], CL);
  };
  const doors = names.map((_, i) => Math.max(i < 3 ? first(i) : 0, second(i)));
  const hang = [1, 1, 1, smooth(S.lin('path', 24, 6))];
  const notFound = S.on('goes', 40 + 3 * 18) && !S.on('path') ? S.ease('goes', 10, 40 + 3 * 18) : 0;
  const found = S.ease('path', 12, 40 + 3 * 16 + 10);
  const pathStr = S.on('path', 20) ? '/usr/local/bin:/usr/bin:/bin:~/.cargo/bin' : '/usr/local/bin:/usr/bin:/bin';
  const inside = names.map((_, i) => i === 3 ? <g key={i}><Loaf x={240 + 3 * (CW + 40) + CW / 2} y={CY + 250 * 0.62} s={0.6} burnt="rg" ps={50} /></g> : <g key={i} />);
  return (<>
    <Svg>
      <Cupboards x={240} y={CY} w={CW} h={250} gap={40} names={names} doors={doors} hang={hang} inside={inside} lit={[0, 0, 0, found]} tags={['for example', 'for example', 'for example', undefined]} />
    </Svg>
    {S.on('goes') ? <Lab x={240} y={190} s={28} c={C.text} o={S.ease('goes', 12)}><span style={{fontFamily: mono, color: C.gold}}>~/.cargo/bin/rg</span>: where cargo install puts programs</Lab> : null}
    {S.on('find') ? <div style={{position: 'absolute', left: 240, top: 632, fontFamily: mono, fontSize: 26, color: C.dim, opacity: S.ease('find', 12)}}>
      <span style={{color: C.text, fontWeight: 700}}>PATH</span> = <span style={{color: S.on('path', 20) ? C.text : C.dim}}>{pathStr}</span>
    </div> : null}
    <TerminalCard x={240} y={690} s={26} at="goes" d={4} cmd="rg" cmdAt={S.at('goes', 14)} title="Terminal" lines={[]} w={560} />
    {notFound > 0 ? <Lab x={830} y={740} s={28} c={C.red} o={notFound}>✗ not in any of them</Lab> : null}
    {found > 0 ? <Lab x={830} y={740} s={28} c={C.green} o={found}>✓ found in the last one</Lab> : null}
    {S.on('usual') ? <Lab x={830} y={788} s={24} c={C.dim} o={S.ease('usual', 12)}>the usual Rust installer adds it for you</Lab> : null}
    {S.on('warns') ? <>
      <CompilerMessage text={RG_WARN} x={240} y={852} s={20} at="warns" />
      <Illus x={240} y={940} t="output trimmed" o={S.ease('warns', 12)} />
    </> : null}
    {S.on('type') ? <Lab x={380} y={756} s={26} c={C.green} o={S.ease('type', 12)}>✓ it runs</Lab> : null}
  </>);
};
