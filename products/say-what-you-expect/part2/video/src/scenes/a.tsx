// Cold open; Two programs, one command; All at once (1).
import React from 'react';
import {C, FONT, H, In, Svg, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, TerminalCard} from '../rustkit';
import {Lab, Illus} from '../motifs';
import {Defs, StageFloor, Sheet, Under, Tx, MARK, MONOF, INK, dedent, mix, Socket, Plug, Cable, Strip, Tape} from '../world';
import {Street, SandwichBoard, paint} from '../venue';
import {ADD_TWO_TEST, NAMES, HELP_CARGO, HELP_TEST} from '../code';

/** Handwriting that appears from left to right. */
export const Write: React.FC<{x: number; y: number; w: number; s: number; p: number; c?: string; o?: number; id: string; children: string}> = ({x, y, w, s, p, c = INK, o = 1, id, children}) => p <= 0 ? null : (
  <g opacity={o}><clipPath id={id}><rect x={x - 10} y={y - s * 1.2} width={(w + 20) * p} height={s * 1.8} /></clipPath><g clipPath={`url(#${id})`}><Tx x={x} y={y} s={s} c={c} hand a="start">{children}</Tx></g></g>
);
/** A command on a dark terminal strip. */
export const Cmd: React.FC<{x: number; y: number; w?: number; s?: number; t: React.ReactNode; o?: number; hot?: number}> = ({x, y, w, s = 34, t, o = 1, hot = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: s * 2.1, boxSizing: 'border-box', display: 'flex', alignItems: 'center', padding: `0 ${s * 0.8}px`, borderRadius: 14, background: '#101216', border: `2px solid ${hot > 0 ? rgba(C.green, 0.35 + 0.5 * hot) : rgba(C.slate, 0.35)}`, boxShadow: '0 12px 30px rgba(0,0,0,0.5)', fontFamily: MONOF, fontSize: s, color: '#e6e2d8', whiteSpace: 'pre', opacity: o}}>
    <span><span style={{color: C.green}}>$ </span>{t}</span>
  </div>
);

// ------------------------------------------------------------------ S0001 Same tests, different runs
export const S0001: React.FC = () => {
  const S = useS();
  const runs = [{at: 'all', cmd: 'cargo test', n: 3, hit: [1, 1, 1]}, {at: 'add', cmd: 'cargo test add', n: 2, hit: [1, 1, 0]}, {at: 'one', cmd: 'cargo test one_hundred', n: 1, hit: [0, 0, 1]}];
  const cur = S.on('one') ? 2 : S.on('add') ? 1 : S.on('all') ? 0 : -1;
  const same = S.ease('same', 18);
  const PW = 700, PH = 700, slide = S.sp(0, 2, {damping: 18, stiffness: 90});
  return (<>
    <StageFloor lx={34} ly={48} />
    <Svg>
      <Defs />
      <g transform={`translate(${(1 - slide) * -300},${(1 - slide) * 80}) rotate(${(1 - slide) * -9} 480 560)`}>
        <Sheet x={130} y={200} w={PW} h={PH} head="SET LIST" tape={slide > 0.9}>
          {NAMES.map((n, i) => {
            const y = 190 + i * 112;
            let faint = 0;
            runs.forEach((r, k) => { const p = S.ease(r.at, 12); faint = mix(faint, r.hit[i] ? 0 : 1, p); });
            faint *= 1 - same;
            const w = n.length * 31.5;
            return <g key={n}>
              <Write id={`s1-${i}`} x={74} y={y} w={w + 20} s={66} p={i === 0 ? S.lin('what', 16, 70) : S.lin('list', 12, (i - 1) * 12)} o={1 - 0.78 * faint}>{n}</Write>
              {runs.map((r, k) => r.hit[i] && k === cur ? <Under key={k} x={74} y={y + 20} w={w - 10} p={S.lin(r.at, 9, 2 + i * 5)} o={1 - same} /> : null)}
            </g>;
          })}
          {cur >= 0 ? <g opacity={1 - same}>
            <Tx x={PW / 2} y={630} s={150} c="#1f9e63" mark>{String(runs[cur].n)}</Tx>
          </g> : null}
          <Write id="s1-same" x={210} y={580} w={330} s={60} p={S.lin('same', 18, 6)}>the same code</Write>
        </Sheet>
      </g>
    </Svg>
    <RustCard x={950} y={300} s={31} at="what" out="all" code={dedent(ADD_TWO_TEST)} title="src/lib.rs" hl={[{line: 0, at: 'what', d: 42, from: 0, to: 7, color: C.orange}, {line: 3, at: 'pass', d: 60, from: 4, to: 14, color: C.blue}]} />
    {runs.map((r, i) => S.on(r.at) ? (
      <In key={r.at} at={r.at} x={920} y={250 + i * 150} from="right">
        <div style={{position: 'relative', width: 900, height: 110}}>
          <Cmd x={0} y={18} w={640} s={35} t={r.cmd} hot={i === cur ? 1 - same : 0} />
          <div style={{position: 'absolute', left: 690, top: -12, fontFamily: MARK, fontSize: 100, color: C.green, lineHeight: 1.2, transform: `scale(${S.sp(r.at, 14)})`}}>{r.n}</div>
        </div>
      </In>
    ) : null)}
    {[['which', 'which tests run?'], ['how', 'how do they run?'], ['where', 'where should they live?']].map(([c, t], i) => S.on(c) ? (
      <In key={c} at={c} x={[920, 1240, 1560][i]} y={790} w={290} from="up">
        <div style={{borderTop: `5px solid ${C.gold}`, paddingTop: 14, fontFamily: FONT, fontSize: 34, fontWeight: 700, color: C.text, lineHeight: 1.2}}>{t}</div>
      </In>
    ) : null)}
  </>);
};

// ------------------------------------------------------------------ S0002 Title
export const S0002: React.FC = () => {
  const S = useS();
  const open = S.sp('title', -2, {damping: 16, stiffness: 60, mass: 1});
  return (<>
    <Street />
    <SandwichBoard x={980} y={965} w={940} h={720} open={open}
      front={<div style={{...paint, position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontSize: 138, lineHeight: 1.04, letterSpacing: -2}}><div>Which Tests,</div><div style={{color: C.gold}}>and Where</div></div>}
      sub={<span style={{...paint, fontSize: 44, fontWeight: 700}}>running and organising tests in Rust</span>} />
  </>);
};

// ------------------------------------------------------------------ S0101 The two dashes
export const S0101: React.FC = () => {
  const S = useS();
  const bx = 480, by = 510, bw = 960, bh = 250, mid = 960, sy = by + 135;
  const build = S.ease('build', 16), run = S.ease('run', 16);
  const unit = (x: number, on: number, name: string, sub: string, c: string, kind: 'build' | 'run') => (
    <g transform={`translate(${x},480)`}>
      <rect x={8} y={12} width={310} height={310} rx={18} fill="#000" opacity={0.35} />
      <rect width={310} height={310} rx={18} fill="url(#w-case)" stroke={mixCol(c, on)} strokeWidth={3} />
      <rect x={24} y={24} width={262} height={130} rx={10} fill="#0d0f13" stroke="#3a404d" strokeWidth={2} />
      {kind === 'build' ? <g opacity={0.3 + 0.7 * on}>
        {Array.from({length: 9}, (_, i) => <rect key={i} x={40 + i * 27} y={60} width={20} height={58} rx={4} fill={on * 9 > i ? c : '#262b34'} />)}
      </g> : <g opacity={0.3 + 0.7 * on}>
        {[0, 1, 2].map(i => { const p = S.sp('run', 8 + i * 8); return <g key={i}><rect x={44} y={42 + i * 34} width={150} height={16} rx={8} fill="#3a404d" /><circle cx={240} cy={50 + i * 34} r={11 * (S.on('run', 8 + i * 8) ? p : 0)} fill={C.green} /></g>; })}
      </g>}
      <Tx x={155} y={210} s={34} mono={kind === 'build'} w={800} c={C.text}>{name}</Tx>
      <Tx x={155} y={252} s={24} c={C.dim} w={600}>{sub}</Tx>
      <circle cx={kind === 'build' ? 310 : 0} cy={165} r={15} fill="#767e8e" stroke="#0d0f13" strokeWidth={5} />
    </g>
  );
  const help = S.ease('help', 12), help2 = S.ease('help2', 12);
  const drop = (k: string, d = 0) => S.sp(k, d, {damping: 16, stiffness: 110});
  const dl = S.on('before') ? drop('before') : 0, dr = S.on('after') ? drop('after') : 0;
  const px = [620, 1300], ptop = by + 90;
  const chip = (x: number, p: number, t: string, o: number, c: string) => o <= 0 ? null : (
    <div style={{position: 'absolute', left: x - 150, top: ptop - 178 - (1 - p) * 150, width: 300, display: 'flex', justifyContent: 'center', opacity: o * Math.min(1, p * 2)}}>
      <span style={{fontFamily: t.startsWith('--') ? MONOF : FONT, fontSize: 30, fontWeight: 700, color: c, background: '#1b1e25', border: `2.5px solid ${c}`, borderRadius: 10, padding: '6px 18px', whiteSpace: 'nowrap'}}>{t}</span>
    </div>);
  const L = 'cargo test ', cw = 46 * 0.6;
  const shown = S.ease('opts', 14);
  return (<>
    <H at="two">Two programs, one command</H>
    {/* the command line, its -- right above the box's divider */}
    <div style={{position: 'absolute', left: 120, width: 1680, top: 244, height: 100, borderRadius: 18, background: '#101216', border: `2px solid ${rgba(C.slate, 0.35)}`, boxShadow: '0 16px 40px rgba(0,0,0,0.5)', opacity: S.ease('two', 12)}}>
      <div style={{position: 'absolute', right: 1680 / 2 + cw + 14, top: 17, fontFamily: MONOF, fontSize: 46, whiteSpace: 'pre', color: '#e6e2d8'}}><span style={{color: C.green}}>$ </span>{L}<span style={{opacity: shown, color: C.blue, fontFamily: FONT, fontSize: 36, fontWeight: 600}}>[for cargo] </span></div>
      <div style={{position: 'absolute', left: 1680 / 2 - cw, top: 17, fontFamily: MONOF, fontSize: 46, fontWeight: 700, color: C.gold, opacity: shown}}>--</div>
      <div style={{position: 'absolute', left: 1680 / 2 + cw + 14, top: 17, height: 66, display: 'flex', alignItems: 'center', fontFamily: FONT, fontSize: 36, fontWeight: 600, color: C.teal, opacity: shown}}>[for the test program]</div>
    </div>
    <Svg>
      <Defs />
      {shown > 0 ? <path d={`M960,352 L960,${mix(352, by - 6, shown)}`} stroke={C.gold} strokeWidth={5} strokeDasharray="4 12" strokeLinecap="round" /> : null}
      <g opacity={S.ease('build', 10)} >{unit(96, build, 'cargo', 'builds the tests', C.blue, 'build')}</g>
      <g opacity={S.ease('run', 10)}>{unit(1514, run, 'test program', 'runs them', C.teal, 'run')}</g>
      {/* the stage box */}
      <g opacity={S.ease('opts', 10)} transform={`translate(0,${(1 - S.sp('opts', 0, {damping: 18})) * 60})`}>
        <rect x={bx + 10} y={by + 18} width={bw} height={bh} rx={20} fill="#000" opacity={0.4} />
        <rect x={bx} y={by} width={bw} height={bh} rx={20} fill="url(#w-steel)" /><rect x={bx + 14} y={by + 34} width={bw - 28} height={bh - 48} rx={12} fill="url(#w-plate)" />
        <rect x={bx + 14} y={by + 8} width={bw - 28} height={4} rx={2} fill="#fff" opacity={0.25} />
        {[500, 620, 740, 860].map((x, i) => i === 0 ? null : <Socket key={x} x={x - 0} y={sy} lit={i === 1 ? dl : 0} c={C.blue} />)}
        {[1060, 1180, 1300].map((x, i) => <Socket key={x} x={x} y={sy} lit={i === 2 ? dr : 0} c={C.teal} />)}
        {[[bx + 30, by + 22], [bx + bw - 30, by + 22], [bx + 30, by + bh - 8], [bx + bw - 30, by + bh - 8]].map(([a, b], i) => <circle key={i} cx={a} cy={b - 0} r={6} fill="#20242c" />)}
        {/* divider */}
        <rect x={mid - 9} y={by - 8} width={18} height={bh + 16} rx={6} fill={C.gold} /><rect x={mid - 9} y={by - 8} width={18} height={bh + 16} rx={6} fill="url(#w-shadeR)" />
        <rect x={mid - 22} y={by - 8} width={44} height={bh + 16} rx={14} fill={C.gold} opacity={0.12 + 0.12 * Math.max(dl, dr)} />
        <Tx x={(bx + mid) / 2} y={by + bh - 24} s={24} c={C.blue}>before the dashes</Tx><Tx x={(bx + bw + mid) / 2} y={by + bh - 24} s={24} c={C.teal}>after the dashes</Tx>
      </g>
      {/* inside the box, then out of its side to the program */}
      {[['before', 620, bx, 406, C.blue], ['after', 1300, bx + bw, 1514, C.teal]].map(([k, x, e, u, c]: any) => <g key={k} opacity={S.on('opts') ? S.ease('opts', 10) : 0}>
        <circle cx={e} cy={sy} r={17} fill="#767e8e" stroke="#0d0f13" strokeWidth={5} />
        <Cable d={`M${e},${sy} C${e + (u - e) * 0.2},${sy + 120} ${e + (u - e) * 0.8},${sy + 120} ${u},645`} len={210} c="#3f4653" lit={S.ease(k, 10, 26)} sc={c} />
        <path d={`M${x + Math.sign(e - x) * 46},${sy} L${e - Math.sign(e - x) * 20},${sy}`} stroke={c} strokeWidth={7} strokeLinecap="round" strokeDasharray="200 200" strokeDashoffset={200 * (1 - S.ease(k, 12, 14))} opacity={S.on(k, 14) ? 1 : 0} />
      </g>)}
      {S.on('before') ? <><path d={`M${px[0]},${ptop - 50 - (1 - dl) * 150} L${px[0]},${ptop - 122 - (1 - dl) * 150}`} stroke="#2d323d" strokeWidth={13} /><Plug x={px[0]} y={ptop + 62 - (1 - dl) * 150} c={C.blue} /></> : null}
      {S.on('after') ? <><path d={`M${px[1]},${ptop - 50 - (1 - dr) * 150} L${px[1]},${ptop - 122 - (1 - dr) * 150}`} stroke="#2d323d" strokeWidth={13} /><Plug x={px[1]} y={ptop + 62 - (1 - dr) * 150} c={C.teal} /></> : null}
    </Svg>
    {chip(px[0], dl, 'an option', 1 - help, C.blue)}{chip(px[1], dr, 'an option', 1 - help2, C.teal)}
    {chip(px[0], 1, '--help', help, C.blue)}{chip(px[1], 1, '--help', help2, C.teal)}
    <TerminalCard x={96} y={822} w={780} s={22} at="help" cmd="cargo test --help" lines={[HELP_CARGO.slice(0, 43), HELP_CARGO.slice(43)]} />
    <TerminalCard x={1044} y={822} w={780} s={22} at="help2" cmd="cargo test -- --help" lines={[HELP_TEST, '']} />
    <Illus x={1600} y={828} t="output trimmed" o={S.on('help2') ? S.ease('help2', 12) : 0} /><Illus x={652} y={828} t="output trimmed" o={S.on('help') ? S.ease('help', 12) : 0} />
  </>);
};
const mixCol = (c: string, p: number) => p > 0.5 ? c : '#3a404d';

// ------------------------------------------------------------------ S0201 In parallel
const SharedIcon: React.FC<{kind: 'file' | 'env' | 'dir'}> = ({kind}) => kind === 'file' ? (
  <g><path d="M-38,-50 L16,-50 L38,-28 L38,50 L-38,50 Z" fill={'#efe9da'} /><path d="M16,-50 L16,-28 L38,-28 Z" fill="#b9ad92" />{[-14, 4, 22].map(y => <rect key={y} x={-24} y={y} width={y === 22 ? 30 : 48} height={7} rx={3} fill="#8b8272" />)}</g>
) : kind === 'env' ? (
  <g><rect x={-62} y={-36} width={124} height={72} rx={14} fill="#20242c" stroke={C.gold} strokeWidth={5} /><Tx x={0} y={11} s={32} mono c={C.gold}>X=1</Tx></g>
) : (
  <g><path d="M-56,-40 L-14,-40 L-2,-26 L56,-26 L56,42 L-56,42 Z" fill="#b9832e" /><path d="M-56,-14 L56,-14 L56,42 L-56,42 Z" fill={C.gold} /><path d="M-56,-14 L56,-14 L56,42 L-56,42 Z" fill="url(#w-shadeD)" opacity={0.6} /></g>
);
export const S0201: React.FC = () => {
  const S = useS();
  const T0 = S.at('go'), D = 96;
  const lev = (d: number) => interpolate(S.f, [T0 + 2, T0 + 2 + d], [0, 1], CL);
  const durs = [0.86, 1, 0.94, 0.8].map(v => v * D);
  const ghostOut = 1 - S.lin('file', 12, -14);
  const g = (S.f - T0 - 2) / D; // how many tests the single strip has played
  const gi = Math.max(0, Math.min(3, Math.floor(g))), gl = Math.max(0, Math.min(1, g - gi));
  const things: [string, 'file' | 'env' | 'dir', string][] = [['file', 'file', 'a file'], ['env', 'env', 'an environment variable'], ['dir', 'dir', 'the current directory']];
  const flash = things.reduce((a, [k]) => Math.max(a, S.on(k, 8) ? interpolate(S.f, [S.at(k, 8), S.at(k, 13), S.at(k, 24), S.at(k, 34)], [0, 1, 1, 0], CL) : 0), 0);
  const X0 = 100, Y0 = 262, st = 1.12, busY = 946;
  return (<>
    <H at="four">All at once</H>
    <Svg>
      <Defs />
      {[0, 1, 2, 3].map(i => {
        const p = S.sp('four', 2 + i * 5);
        return <g key={i} transform={`translate(0,${(1 - p) * 90})`} opacity={S.on('four', 2 + i * 5) ? Math.min(1, p * 1.5) : 0}>
          <Strip x={X0 + i * 212} y={Y0} s={st} name={`test ${i + 1}`} seed={i} level={lev(durs[i])} done={S.f > T0 + 2 + durs[i]} flash={flash} />
        </g>;
      })}
      {S.on('go') && ghostOut > 0 ? <g opacity={S.ease('go', 12, 8) * ghostOut}>
        <g opacity={0.6}><Strip x={1140} y={Y0} s={st} name={`test ${gi + 1}`} seed={9} level={gl} /></g>
        {[0, 1, 2, 3].map(i => <g key={i} transform={`translate(1380,${330 + i * 100})`}>
          <rect width={330} height={64} rx={12} fill="#1f232b" stroke={i === gi ? C.slate : C.line} strokeWidth={3} />
          <rect x={8} y={8} width={314 * Math.max(0, Math.min(1, g - i))} height={48} rx={8} fill={C.green} opacity={0.4} />
          <Tx x={165} y={43} s={36} hand c={i <= gi ? C.text : C.dim}>{`test ${i + 1}`}</Tx>
        </g>)}
      </g> : null}
      {/* the shared bus under the strips */}
      {things.map(([k, kind], i) => {
        const y = 330 + i * 200, p = S.on(k) ? S.sp(k) : 0, l = S.on(k) ? S.ease(k, 12, 2) : 0;
        if (!p) return null;
        const fl = interpolate(S.f, [S.at(k, 4), S.at(k, 10), S.at(k, 26), S.at(k, 36)], [0, 1, 1, 0], CL);
        const d = `M1150,${y} L1060,${y} L1060,${busY} L170,${busY}`;
        const col = fl > 0.02 ? C.red : '#5c6372';
        return <g key={k}>
          <path d={d} fill="none" stroke={col} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round" strokeDasharray="1700 1700" strokeDashoffset={1700 * (1 - l)} />
          <g transform={`translate(1230,${y}) scale(${p})`}><circle r={92} fill="#1f232b" stroke={col} strokeWidth={5} /><SharedIcon kind={kind} /></g>
        </g>;
      })}
      {S.on('file') ? [0, 1, 2, 3].map(i => <path key={i} d={`M${X0 + i * 212 + 94},${busY} L${X0 + i * 212 + 94},${Y0 + 560 * st + 4}`} stroke={flash > 0.02 ? C.red : '#5c6372'} strokeWidth={7} strokeLinecap="round" opacity={S.ease('file', 8, 8)} />) : null}
    </Svg>
    {things.map(([k, , t], i) => <Lab key={k} x={1350} y={330 + i * 200 - 22} s={36} c={C.text} o={S.on(k) ? S.ease(k, 10, 4) : 0}>{t}</Lab>)}
    {S.on('go') ? <><Lab x={1142} y={216} s={26} c={C.dim} o={S.ease('go', 10, 8) * ghostOut}>one after another</Lab></> : null}
    <Lab x={100 + 470} y={216} s={26} c={C.green} o={S.ease('go', 10, 4)}>four threads, at the same time</Lab>
    {S.on('price') ? <In at="price" x={1380} y={770} out="file" from="fade"><div /></In> : null}
    <Illus x={1690} y={150} t="for example" o={S.ease('four', 10)} />
    <Lab x={1140} y={894} s={40} c={C.gold} o={S.ease('dir', 14, 22)}>So: no shared state</Lab>
  </>);
};
void Tape;
