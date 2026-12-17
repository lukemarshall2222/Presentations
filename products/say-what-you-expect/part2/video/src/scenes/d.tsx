// Unit tests; Integration tests (1).
import React from 'react';
import {C, FONT, H, In, Svg, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom} from '../rustkit';
import {Lab, Illus, Fx, Tick} from '../motifs';
import {Verdict} from '../verdict';
import {R} from '../palette';
import {Defs, Person, Tx, Mic, Tree, TopPlayer, Seat, MONOF, PAPER, INK, mix} from '../world';
import {Cmd} from './a';
import {CFG_SRC, CFG_BUILD, CFG_ERR, PRIVATE_SRC, PRIVATE_OK, RUNNING_1, TREE, USE_ADD_TWO, USE_PRIVATE, E0603} from '../code';
import {rings} from '@remotion/effects/rings';
import {venetianBlinds} from '@remotion/effects/venetian-blinds';

// ------------------------------------------------------------------ S0501 Two kinds of test
export const S0501: React.FC = () => {
  const S = useS();
  const PX = 80, PY = 222, PW = 1180, PH = 770, cx = PX + PW / 2;
  const xs = [cx - 420, cx - 140, cx + 140, cx + 420];
  const unit = S.ease('unit', 16), integ = S.ease('integ', 16), all = S.ease('all', 18);
  const mic = S.on('unit') ? S.sp('unit', 4, {damping: 17, stiffness: 80}) : 0;
  const lit = [0, 1, 2, 3].map(i => Math.max(all, i === 1 ? unit * (1 - 0.75 * integ) : 0));
  const fail = S.on('know') ? interpolate(S.f, [S.at('know'), S.at('know', 10), S.at('know', 70), S.at('know', 84)], [0, 1, 1, 0], CL) : 0;
  const ringO = S.ease('all', 20, 6);
  const seatY = 742;
  const tag = (y: number, k: string, c: string, a: string, b: string, p: number) => p <= 0 ? null : (
    <div style={{position: 'absolute', left: 1330, top: y, width: 520, opacity: p, transform: `translateX(${(1 - p) * 40}px)`, borderLeft: `8px solid ${c}`, paddingLeft: 24}}>
      <div style={{fontFamily: FONT, fontSize: 48, fontWeight: 800, color: c}}>{k}</div><div style={{fontFamily: FONT, fontSize: 34, fontWeight: 600, color: C.text, lineHeight: 1.3}}>{a}<br />{b}</div>
    </div>);
  return (<>
    <H at="kinds">Two kinds of test</H>
    <div style={{opacity: S.ease('kinds', 14)}}>
      <Svg>
        <Defs />
        <clipPath id="hall"><rect x={PX} y={PY} width={PW} height={PH} rx={20} /></clipPath>
        <g clipPath="url(#hall)">
          <rect x={PX} y={PY} width={PW} height={PH} fill="#1c1a22" />
          {Array.from({length: 10}, (_, i) => <rect key={i} x={PX} y={PY + 250 + i * 56} width={PW} height={2} fill="#2b2733" />)}
          {/* the stage */}
          <path d={`M${PX},${PY} L${PX + PW},${PY} L${PX + PW},${PY + 216} Q${cx},${PY + 286} ${PX},${PY + 216} Z`} fill="#15110e" transform="translate(0,12)" opacity={0.7} />
          <path d={`M${PX},${PY} L${PX + PW},${PY} L${PX + PW},${PY + 216} Q${cx},${PY + 286} ${PX},${PY + 216} Z`} fill="#4a382b" stroke="#8a6d52" strokeWidth={6} />
          {Array.from({length: 17}, (_, i) => <rect key={i} x={PX + 30 + i * 68} y={PY} width={3} height={218} fill="#33261d" />)}
          {xs.map((x, i) => <TopPlayer key={i} x={x} y={PY + 100} c={[C.violet, C.teal, C.orange, C.blue][i]} kind={(['guitar', 'sing', 'drums', 'keys'] as const)[i]} lit={lit[i]} />)}
          {/* rows of seats */}
          {[0, 1, 2].map(r => Array.from({length: 11}, (_, i) => <Seat key={`${r}-${i}`} x={cx + (i - 5) * 92} y={seatY - 124 + r * 124} lit={r === 1 && i === 5 ? integ : 0} />))}
        </g>
      </Svg>
      {/* the whole band, heard from the hall */}
      {ringO > 0 ? <div style={{position: 'absolute', left: PX, top: PY, width: PW, height: PH, opacity: ringO, maskImage: 'linear-gradient(180deg, transparent 232px, #000 262px, #000 70%, rgba(0,0,0,0.15))', WebkitMaskImage: 'linear-gradient(180deg, transparent 232px, #000 262px, #000 70%, rgba(0,0,0,0.15))'}}>
        <Fx w={PW} h={PH} effects={[rings({colors: [rgba(C.gold, 0.62), rgba(C.gold, 0.34)], center: [0.5, 100 / PH], thickness: 9, gap: 74, offset: (S.f - S.at('all')) * 2.4})]}><div /></Fx>
      </div> : null}
      <Svg>
        {/* the close mic */}
        {mic > 0 ? <g transform={`translate(${mix(-260, 0, mic)},${mix(200, 0, mic)})`}>
          <path d={`M${xs[1] - 150},${PY + 214} L${xs[1] - 18},${PY + 160}`} stroke="#8b93a3" strokeWidth={8} strokeLinecap="round" /><circle cx={xs[1] - 150} cy={PY + 214} r={16} fill="#5c6372" stroke="#2a2e37" strokeWidth={5} />
          <Mic x={xs[1] - 2} y={PY + 150} r={58} s={0.62} />
        </g> : null}
        {/* the listener */}
        {integ > 0 ? <g transform={`translate(${cx},${seatY})`} opacity={integ}><circle r={90} fill="url(#w-pool)" opacity={0.9} /><ellipse cy={2} rx={34} ry={18} fill={C.gold} /><ellipse cy={2} rx={34} ry={18} fill="url(#w-shadeD)" /><circle cy={-2} r={18} fill="#4a2f20" /></g> : null}
        {fail > 0 ? <circle cx={xs[1]} cy={PY + 100} r={90 + 4 * Math.sin(S.f / 5)} fill="none" stroke={C.red} strokeWidth={7} opacity={fail} strokeDasharray="26 16" /> : null}
        {unit > 0 ? <path d={`M1322,300 L${mix(1322, xs[3] + 130, 1)},300`} stroke={C.teal} strokeWidth={0} /> : null}
      </Svg>
    </div>
    {tag(250, 'unit', C.teal, 'one piece,', 'from inside', unit)}
    {S.on('know') ? <Lab x={1362} y={440} s={30} c={C.red} o={S.ease('know', 12)}>it fails? look here</Lab> : null}
    {tag(620, 'integration', C.gold, 'the whole,', 'from outside', integ)}
    {S.on('both') ? <In at="both" x={1330} y={860} w={520}><div style={{fontFamily: FONT, fontSize: 32, fontWeight: 700, lineHeight: 1.3, color: C.text}}>Pieces that work alone can still fail together.</div></In> : null}
  </>);
};

// ------------------------------------------------------------------ S0502 #[cfg(test)]
export const S0502: React.FC = () => {
  const S = useS();
  const X = 80, Y = 216, s = 27, w = 780, g = rustGeom(X, Y, s, 'src/lib.rs');
  const top = Math.round(g.lineTop(4) - 8), bot = Math.round(g.lineTop(14) + 8);
  const L = CFG_SRC.split('\n');
  const shut = S.ease('skip', 24, 10) - S.ease('proof', 20) + S.ease('ok', 14, -4) - S.ease('finds', 14);
  const pass = (k: string, d: number, dur: number) => S.on(k, d) ? S.lin(k, dur, d) : 0;
  const scan1 = pass('skip', 6, 54), scan3 = pass('finds', 12, 40);
  const bar = (p: number, to: number, c: string) => p <= 0 || p >= 1 ? null : <div style={{position: 'absolute', left: X + 4, width: w - 8, top: mix(g.lineTop(0) - 20, to, p) - 26, height: 34, background: `linear-gradient(180deg, transparent, ${rgba(c, 0.42)})`, borderBottom: `4px solid ${c}`}} />;
  const bad = S.ease('proof', 12, 14), red = S.ease('finds', 10, 34);
  return (<>
    <H at="same">Only when testing</H>
    <RustCard x={X} y={Y} w={w} s={s} at="same" title="src/lib.rs" code={CFG_SRC} lineAt={L.map((_, i) => i < 4 ? undefined : i === 4 ? 'cfg' : 'mod')} hl={[{line: 4, at: 'cfg', d: 6, out: 'skip', from: 0, to: 12, color: C.orange}]} />
    <Illus x={X + 540} y={Y + 8} t="for example" o={S.ease('same', 10)} />
    {bad > 0 && shut < 0.95 ? <div style={{position: 'absolute', left: g.colX(26) - 6, top: g.lineTop(10), width: 6 * g.cw + 12, height: g.lh, borderRadius: 6, border: `3px solid ${red > 0.5 ? C.red : C.gold}`, background: rgba(red > 0.5 ? C.red : C.gold, 0.16), opacity: bad}} /> : null}
    {shut > 0.01 ? <Fx x={X + 4} y={top} w={w - 8} h={bot - top} effects={[venetianBlinds({progress: Math.min(1, shut), direction: 'horizontal', slats: 12})]}>
      <div style={{position: 'absolute', inset: 0, borderRadius: '0 0 14px 14px', background: `repeating-linear-gradient(180deg, #6d7585 0, #565e6d ${(bot - top) / 12 - 4}px, #2a2e37 ${(bot - top) / 12 - 3}px, #2a2e37 ${(bot - top) / 12}px)`}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: (bot - top) / 2 - 40, textAlign: 'center'}}><span style={{fontFamily: FONT, fontSize: 34, fontWeight: 800, color: C.text, background: '#1b1e25', borderRadius: 10, padding: '14px 28px'}}>not compiled</span></div>
    </Fx> : null}
    {bar(scan1, top, C.green)}{bar(scan3, bot, C.red)}
    {S.on('cfg') ? <div style={{position: 'absolute', left: 910, top: 236, width: 940, opacity: S.ease('cfg', 12, 34) * (1 - S.lin('skip', 8, -8)), fontFamily: FONT, fontSize: 40, fontWeight: 700, lineHeight: 1.35}}><span style={{fontFamily: MONOF, color: C.orange}}>cfg</span> = configuration<br /><span style={{color: C.dim, fontSize: 34, fontWeight: 600}}>compile this only when testing</span></div> : null}
    <TerminalCard x={890} y={216} w={970} s={21} at="skip" cmd="cargo build" lines={[{t: CFG_BUILD[0], at: 'skip', d: 30}, {t: CFG_BUILD[1], at: 'ok', d: 8}]} />
    <Tick x={1806} y={220} s={38} at="ok" d={16} />
    {S.on('save') ? <div style={{position: 'absolute', left: 890, top: 456, width: 940, opacity: S.ease('save', 12) * (1 - S.lin('finds', 8, -10)), fontFamily: FONT, fontSize: 36, fontWeight: 700, lineHeight: 1.6}}><div>less to compile</div><div style={{opacity: S.ease('save', 12, 46)}}>no tests in what you ship</div></div> : null}
    <TerminalCard x={890} y={440} w={970} s={21} at="finds" cmd="cargo test" lines={[]} />
    <CompilerMessage x={890} y={580} w={970} s={23} at="finds" d={34} text={CFG_ERR} stagger={2} />
  </>);
};

// ------------------------------------------------------------------ S0503 Private functions
export const S0503: React.FC = () => {
  const S = useS();
  const CX = 820, CY = 216, CW = 1040, CH = 500, fy = CY + CH - 90;
  const walk = S.on('yes') ? interpolate(S.f, [S.at('yes', 4), S.at('yes', 88)], [0, 1], {...CL, easing: (x: number) => x * x * (3 - 2 * x)}) : 0;
  const open = (S.on('use') ? S.sp('use', 2, {damping: 16, stiffness: 70}) : 0) - (S.on('make') ? S.sp('make', 4, {damping: 18, stiffness: 60}) : 0);
  const dx = 1500, dw = 220, dy = fy - 300;
  const px = mix(960, 1400, walk), reach = S.ease('use', 12, -10) * (1 - S.ease('make', 14));
  return (<>
    <H at="priv">Private functions</H>
    <RustCard x={60} y={216} w={720} s={22} at="priv" title="src/lib.rs" code={PRIVATE_SRC} hl={[{line: 4, at: 'priv', d: 14, from: 0, to: 47, color: C.red}, {line: 10, at: 'use', from: 4, to: 17, color: C.gold}, {line: 14, at: 'use', d: 40, from: 21, to: 41, color: C.green}]} />
    <Svg>
      <Defs />
      <clipPath id="cor"><rect x={CX} y={CY} width={CW} height={CH} rx={18} /></clipPath>
      <g clipPath="url(#cor)" opacity={S.ease('priv', 14)}>
        <rect x={CX} y={CY} width={CW} height={CH} fill="#4b4a58" /><rect x={CX} y={fy - 150} width={CW} height={150} fill="#34485a" /><rect x={CX} y={fy - 156} width={CW} height={8} fill="#232733" />
        {Array.from({length: 7}, (_, r) => Array.from({length: 13}, (_, i) => <rect key={`${r}-${i}`} x={CX - 30 + i * 90 + (r % 2) * 45} y={CY + r * 37} width={87} height={34} fill="#fff" opacity={0.025 + 0.02 * ((r * 7 + i * 3) % 4)} />))}
        <rect x={CX} y={CY} width={CW} height={30} fill="#22232c" /><rect x={CX} y={CY + 46} width={CW} height={14} rx={7} fill="url(#w-steel)" /><rect x={CX} y={CY + 68} width={CW} height={8} rx={4} fill="#a5643c" />
        {[1020, 1600].map(x => <g key={x}><rect x={x - 90} y={CY + 24} width={180} height={14} rx={6} fill="#fff6dc" /><polygon points={`${x - 90},${CY + 38} ${x + 90},${CY + 38} ${x + 240},${fy} ${x - 240},${fy}`} fill="#fff1cf" opacity={0.07} /></g>)}
        <rect x={CX} y={fy} width={CW} height={90} fill="#2b2c36" /><rect x={CX} y={fy} width={CW} height={10} fill="#191a21" />
        {[0, 1, 2, 3, 4, 5, 6, 7].map(i => <path key={i} d={`M${CX + 40 + i * 140},${fy + 10} L${CX - 60 + i * 170},${fy + 90}`} stroke="#1f2029" strokeWidth={3} />)}
        {/* the room behind the door */}
        <rect x={dx - 14} y={dy - 14} width={dw + 28} height={fy - dy + 14} fill="#1b1e25" /><rect x={dx} y={dy} width={dw} height={fy - dy} fill="url(#w-warm)" />
        <rect x={dx + 18} y={dy + 150} width={dw - 50} height={110} rx={8} fill="#3d434f" /><rect x={dx + 18} y={dy + 150} width={dw - 50} height={110} rx={8} fill="url(#w-shadeD)" />{[0, 1, 2].map(i => <circle key={i} cx={dx + 52 + i * 48} cy={dy + 190} r={13} fill="#14161b" stroke="#c6ccd8" strokeWidth={3} />)}
        <Tx x={dx + 94} y={dy + 96} s={21} mono c="#3a2414">internal_adder</Tx>
        {/* light from the room on the floor */}
        <polygon points={`${dx},${fy} ${dx + dw},${fy} ${dx + dw - 40},${fy + 90} ${dx - 120},${fy + 90}`} fill="#ffd88a" opacity={0.4 * Math.max(0, open)} />
        {/* the door, hinged on the right */}
        <g transform={`translate(${dx + dw},${dy}) scale(${mix(1, 0.12, Math.max(0, open))},1) skewY(${-7 * Math.max(0, open)})`}>
          <rect x={-dw} y={0} width={dw} height={fy - dy} fill="#6b3436" /><rect x={-dw} y={0} width={dw} height={fy - dy} fill="url(#w-shadeR)" />
          <rect x={-dw + 22} y={24} width={dw - 44} height={110} rx={4} fill="none" stroke="#4c2325" strokeWidth={6} /><rect x={-dw + 22} y={156} width={dw - 44} height={120} rx={4} fill="none" stroke="#4c2325" strokeWidth={6} />
          <circle cx={-dw + 26} cy={150} r={11} fill="#d9b25f" />
        </g>
        <Person x={px} y={fy + 40} s={0.8} c={C.orange} hair="#14100e" skin="#8a5a3c" walk={walk > 0 && walk < 1 ? S.f / 4.2 : 0} rh={[mix(72, 112, reach), mix(-180, -232, reach)]} rb={mix(-1, 1, reach)} />
        <rect x={px - 78} y={fy + 48} width={156} height={34} rx={6} fill="#101216" stroke={C.orange} strokeWidth={2} /><Tx x={px} y={fy + 72} s={22} mono c={C.orange}>mod tests</Tx>
      </g>
      <rect x={CX} y={CY} width={CW} height={CH} rx={18} fill="none" stroke={C.gold} strokeWidth={4} strokeDasharray="16 12" opacity={S.ease('inside', 14)} />
    </Svg>
    <Lab x={CX + CW - 330} y={CY - 40} w={330} s={26} c={C.gold} o={S.ease('inside', 12)} style={{textAlign: 'right'}}>all one file: <span style={{fontFamily: MONOF}}>src/lib.rs</span></Lab>
    <TerminalCard x={820} y={748} w={500} s={25} at="use" d={30} cmd="cargo test" lines={[{t: RUNNING_1, at: 'use', d: 66}, {t: PRIVATE_OK, at: 'use', d: 72, c: C.green}]} />
    <Illus x={1094} y={756} t="output trimmed" o={S.ease('use', 10, 66)} />
    <Verdict x={1320} y={910} v="ok" at="use" d={80} s={0.62} />
    {S.on('should') ? <div style={{position: 'absolute', left: 1410, top: 790, width: 460, opacity: S.ease('should', 14), fontFamily: FONT, fontSize: 30, fontWeight: 700, lineHeight: 1.35}}><span style={{color: C.dim}}>Should you? An old argument.</span><br /><span style={{opacity: S.ease('lets', 10)}}>Rust lets you. </span><span style={{opacity: S.ease('make', 10)}}>You don't have to.</span></div> : null}
  </>);
};

// ------------------------------------------------------------------ S0601 The tests directory
export const S0601: React.FC = () => {
  const S = useS();
  const TX = 80, TY = 226, ts = 34, row = (i: number) => TY + i * ts * 1.5;
  const WX = 960, WY = 216, WW = 900, WH = 490;
  const D0 = S.at('dir');
  const from = [800, 620], slot = [1345, 560];
  // a paper's trip: out to the slot, then back to its resting place
  const trip = (k: string, d0: number, d1: number, rest: number[], o = from) => {
    const a = S.lin(k, 22, d0), b = S.on(k, d1) ? S.ease(k, 22, d1) : 0;
    const e = a * a * (3 - 2 * a);
    return {on: S.on(k, d0), x: b > 0 ? mix(slot[0], rest[0], b) : mix(o[0], slot[0], e), y: (b > 0 ? mix(slot[1], rest[1], b) : mix(o[1], slot[1], e)) - 60 * Math.sin((b > 0 ? b : e) * Math.PI), back: b, hide: a >= 1 && b <= 0};
  };
  const t1 = trip('use', 20, 66, [1090, 600]), t2 = trip('ask', 6, 46, [1090, 420], [860, 400]);
  const paper = (t: typeof t1, text: string, kind: 'req' | 'ticket' | 'no') => !t.on || t.hide ? null : (
    <div style={{position: 'absolute', left: t.x - 112, top: t.y - 30, width: 224, height: 60, transform: `rotate(${kind === 'req' ? -4 : kind === 'no' ? -3 : 3}deg)`}}>
      <div style={{position: 'absolute', inset: 0, background: kind === 'ticket' ? '#8fd9a8' : PAPER, borderRadius: 5, boxShadow: '0 8px 18px rgba(0,0,0,0.45)', border: kind === 'ticket' ? '3px dashed #2f7a4c' : kind === 'no' ? `4px solid ${C.red}` : undefined, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONOF, fontSize: 23, fontWeight: 700, color: INK}}>{text}</div>
      {kind === 'no' ? <svg width={224} height={60} style={{position: 'absolute'}}><path d="M14,48 L210,12" stroke={C.red} strokeWidth={6} strokeLinecap="round" opacity={0.85} /></svg> : null}
    </div>);
  const frame = (i0: number, i1: number, c: string, k: string, d: number, label: string, w: number, col: number) => {
    const L0 = TX + col * ts * 0.6 - 14;
    const p = S.ease(k, 18, d);
    return p <= 0 ? null : <><div style={{position: 'absolute', left: L0, top: row(i0) + 1, width: w, height: (i1 - i0 + 1) * ts * 1.5 - 2, borderRadius: 12, border: `4px solid ${c}`, opacity: p, transform: `scale(${1.12 - 0.12 * p})`, boxSizing: 'border-box'}} /><Lab x={L0 + w + 16} y={row((i0 + i1) / 2) + 6} s={26} c={c} o={p}>{label}</Lab></>;
  };
  return (<>
    <H at="dir">The <span style={{fontFamily: MONOF}}>tests</span> directory</H>
    <Tree t={TREE} x={TX} y={TY} s={ts} p={i => interpolate(S.f, [D0 + 4 + i * 7, D0 + 14 + i * 7], [0, 1], CL)} color={(n) => n === 'tests' ? C.gold : n === 'src' && S.on('next') ? C.blue : n === 'adder' ? C.dim : undefined} />
    {frame(2, 3, C.blue, 'crate', 0, 'the library', 250, 4)}{frame(5, 5, C.gold, 'crate', 16, 'its own crate', 412, 8)}
    {S.on('cargo') ? <div style={{opacity: 1 - S.lin('crate', 10)}}>
      <In at="cargo" x={960} y={268} from="right"><Cmd x={0} y={0} w={420} s={38} t="cargo build" /><Lab x={450} y={16} s={34} o={1}>compiles <span style={{fontFamily: MONOF, color: C.blue}}>src</span></Lab></In>
      <In at="cargo" d={44} x={960} y={408} from="right"><Cmd x={0} y={0} w={420} s={38} t="cargo test" hot={1} /><Lab x={450} y={16} s={34} c={C.text}>compiles <span style={{fontFamily: MONOF, color: C.blue}}>src</span> and <span style={{fontFamily: MONOF, color: C.gold}}>tests</span></Lab></In>
      <Lab x={960} y={548} s={34} c={C.dim} o={S.ease('cargo', 12, 100)}>so no <span style={{fontFamily: MONOF, color: R.attr, textDecoration: 'line-through'}}>#[cfg(test)]</span> here</Lab>
    </div> : null}
    {/* the box office */}
    <div style={{opacity: S.ease('crate', 16, 24)}}>
      <Svg>
        <Defs />
        <clipPath id="box"><rect x={WX} y={WY} width={WW} height={WH} rx={18} /></clipPath><clipPath id="boxwin"><path d="M1240,560 L1240,372 Q1240,296 1410,296 Q1580,296 1580,372 L1580,560 Z" /></clipPath>
        <g clipPath="url(#box)">
          <rect x={WX} y={WY} width={WW} height={WH} fill="#2f4d48" /><rect x={WX} y={WY} width={WW} height={WH} fill="url(#w-shadeD)" opacity={0.6} />
          {Array.from({length: 12}, (_, i) => <rect key={i} x={WX + i * 78} y={WY} width={3} height={WH} fill="#203632" />)}
          <rect x={WX} y={630} width={WW} height={80} fill="#24393a" /><rect x={WX} y={624} width={WW} height={8} fill="#48706a" />
          <path d="M1222,574 L1222,368 Q1222,276 1410,276 Q1598,276 1598,368 L1598,574 Z" fill="#c9a35c" /><path d="M1222,574 L1222,368 Q1222,276 1410,276 Q1598,276 1598,368 L1598,574 Z" fill="url(#w-shadeD)" opacity={0.5} />
          <g clipPath="url(#boxwin)">
            <rect x={1230} y={290} width={360} height={280} fill="#4a3524" /><circle cx={1410} cy={330} r={190} fill="#ffc873" opacity={0.35} />
            <Person x={1420} y={742} s={0.98} half c="#7a3b40" skin="#dcb08c" hair="#3a2a20" lh={[-58, -214]} rh={[60, -214]} nod={-5} />
            <path d="M1240,296 L1330,296 L1240,500 Z" fill="#fff" opacity={0.07} />
          </g>
          {Array.from({length: 7}, (_, i) => <rect key={i} x={1264 + i * 48} y={290} width={4} height={180} fill="#c9a35c" opacity={0.75} clipPath="url(#boxwin)" />)}
          <path d="M1370,560 Q1410,520 1450,560 Z" fill="#1b1410" />
          <rect x={1196} y={560} width={428} height={26} rx={5} fill="#d9b978" /><rect x={1196} y={582} width={428} height={10} fill="#7d6234" />
          <rect x={1268} y={230} width={284} height={46} rx={8} fill="#1b1e25" stroke="#c9a35c" strokeWidth={4} /><Tx x={1410} y={263} s={30} c="#f5e7c3" w={800}>BOX OFFICE</Tx>
          {/* what it gives out */}
          <g transform="rotate(2 1735 420)"><rect x={1640} y={320} width={196} height={200} fill="#000" opacity={0.3} transform="translate(5,8)" /><rect x={1640} y={320} width={196} height={200} fill={PAPER} /><circle cx={1738} cy={332} r={7} fill={C.red} /><Tx x={1738} y={374} s={26} c={INK} w={800}>we give out</Tx><rect x={1660} y={386} width={156} height={3} fill={INK} /><g opacity={S.ease('pub', 10)}><rect x={1650} y={404} width={176} height={42} rx={5} fill="#8fd9a8" opacity={0.8} /></g><Tx x={1738} y={433} s={20} mono c={INK}>pub fn add_two</Tx></g>
        </g>
        <rect x={WX} y={WY} width={WW} height={WH} rx={18} fill="none" stroke={rgba(C.slate, 0.3)} strokeWidth={2} />
      </Svg>
    </div>
    {paper(t1, 'add_two', t1.back > 0 ? 'ticket' : 'req')}{paper(t2, 'internal_adder', t2.back > 0 ? 'no' : 'req')}
    <RustCard x={64} y={560} w={620} s={30} at="use" title="tests/integration_test.rs" code={USE_ADD_TWO} />
    <Tick x={630} y={628} s={40} at="use" d={72} />
    <RustCard x={64} y={722} w={620} s={30} at="ask" title="ask for a private one" code={USE_PRIVATE} border={C.red} /><Tick x={630} y={790} s={40} at="no" cross />
    <CompilerMessage x={960} y={738} w={900} s={25} at="no" text={E0603} stagger={2}><Illus x={646} y={62} t="output trimmed" /></CompilerMessage>
  </>);
};
