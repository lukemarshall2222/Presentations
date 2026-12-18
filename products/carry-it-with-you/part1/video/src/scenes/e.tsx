// "How many times?".
import React from 'react';
import {C, FONT, H, In, Svg, Ring, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom} from '../rustkit';
import {Lab, Fx, Badge, Question, useGapDim} from '../motifs';
import {W, Sea, Diver, ListTray, Hose, Clip, Bubbles, Kelp, Rock, Tx, Tile, TankArt, Lamp, lerp, smooth, mono, Tag, HL, diverPt, TANK, clamp01, dk, lt, mix} from '../world';
import {Flare, Lens, Hand, Panel} from '../props';
import {ONCE, E0382B, ONCE_NOTE, PRESS, SHOW, ADD, TWICE, TWICE_OUT} from '../code';
import {exposure} from '@remotion/effects/exposure';
import {linearGradientTint} from '@remotion/effects/linear-gradient-tint';

const ROWS = ['gives it away', 'changes it', 'only looks', 'holds nothing'];
const Tick: React.FC<{x: number; y: number; p: number; c?: string}> = ({x, y, p, c = C.green}) => p <= 0 ? null : (
  <path d={`M${x - 14},${y} l10,11 l20,-24`} fill="none" stroke={c} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${p} 1`} />
);

// ------------------------------------------------------------------ S0501 What the body does with it
/** The bulkhead between "how it got in" and "what the body does": a steel wall with an open oval door. */
const Bulkhead: React.FC<{x: number; p: number; glow: number}> = ({x, p, glow}) => {
  const top = 190, bot = 1000, h = (bot - top) * p;
  return <g>
    <defs><clipPath id="bhc"><rect x={x - 60} y={top} width={120} height={h} /></clipPath></defs>
    <g clipPath="url(#bhc)">
      <rect x={x - 34} y={top} width={68} height={bot - top} fill={W.steelD} /><rect x={x - 34} y={top} width={12} height={bot - top} fill={W.steelL} opacity={0.35} />
      <rect x={x - 40} y={380} width={80} height={440} rx={40} fill="#0d1218" stroke={W.steel} strokeWidth={9} />
      <rect x={x - 40} y={380} width={80} height={440} rx={40} fill="none" stroke={C.gold} strokeWidth={4} opacity={glow} />
      {Array.from({length: 13}, (_, i) => <circle key={i} cx={x + (i % 2 ? 22 : -22)} cy={top + 20 + i * 62} r={4} fill={W.steelL} opacity={i * 62 + 20 > 180 && i * 62 + 20 < 640 ? 0 : 0.8} />)}
      <path d={`M${x + 40},400 L${x + 96},430 L${x + 96},770 L${x + 40},800 Z`} fill={W.steel} /><rect x={x + 58} y={590} width={26} height={12} rx={5} fill={W.steelL} />
    </g>
  </g>;
};
export const S0501: React.FC = () => {
  const S = useS();
  const door = S.ease('in', 30), body = S.ease('body', 18), often = S.ease('often', 20);
  const RY = [330, 480, 630, 780], CX = 1040, CW = 220, CH = 116;
  const cues = ['give', 'chg', 'look', 'noth'];
  const tiles = (xs: number[], dy = 0, o = 1) => xs.map((x, i) => <Tile key={i} x={x} y={84 + dy} t={['1', '2', '3', '7'][i]} s={0.62} o={o} />);
  const cell = (i: number) => {
    const k = cues[i]; if (!S.on(k)) return null;
    const p = S.ease(k, 14);
    let inner: React.ReactNode = null;
    if (i === 0) inner = tiles([76, 110, 144], 130 * smooth(S.lin(k, 34, 16)));
    if (i === 1) { const g = S.ease(k, 16, 16); inner = <>{tiles([76 - 17 * g, 110 - 17 * g, 144 - 17 * g])}{g > 0 ? <g transform={`translate(${161},0)`}><Tile x={0} y={84 - 40 * (1 - g)} t="7" s={0.62} o={g} /></g> : null}</>; }
    if (i === 2) { const l = S.lin(k, 46, 12); inner = <>{tiles([76, 110, 144])}<Lens x={lerp(-40, 260, l)} y={60} r={30} /></>; }
    if (i === 3) inner = <path d="M92,28 l-16,0 l0,66 l16,0 M128,28 l16,0 l0,66 l-16,0" fill="none" stroke={C.dim} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />;
    return <React.Fragment key={k}>
      <div style={{opacity: p}}><Panel x={CX} y={RY[i] - 58} w={CW} h={CH} c={rgba(C.gold, 0.5)}>{inner}</Panel></div>
      <Lab x={CX + CW + 36 + 30 * (1 - S.ease(k, 16, 4))} y={RY[i] - 24} s={38} wt={700} c={C.text} o={S.ease(k, 12, 4)}>{ROWS[i]}</Lab>
    </React.Fragment>;
  };
  return (<>
    <H at="in" color={C.blue}>Getting in, then what?</H>
    <Svg>
      <Bulkhead x={960} p={door} glow={body * (1 - often)} />
      <g opacity={0.5 * door}>
        <ListTray x={300} y={400} s={0.62} label="" /><Hose a={[358, 330]} b={[110, 300]} slack={40} w={10} /><Clip x={358} y={334} s={0.7} />
        <g transform="translate(300,650) scale(0.55)"><Hand x={0} y={-30} /></g><ListTray x={300} y={616} s={0.62} label="" />
        <g transform="translate(300,820) scale(0.85)"><TankArt t="1 2 3" /></g>
      </g>
    </Svg>
    <Lab x={110} y={206} s={30} c={C.dim} o={door}>how it got in</Lab>
    {[['&list', 'borrowed to read', 360, C.blue], ['&mut list', 'borrowed to change', 570, C.gold], ['list', 'owned', 790, C.orange]].map(([a, b, y, c]) =>
      <Lab key={a as string} x={520} y={(y as number) - 30} s={28} c={c as string} mono o={0.6 * door}>{a}<br /><span style={{fontFamily: 'inherit', fontSize: 22, color: C.dim}}>{b}</span></Lab>)}
    <Lab x={CX} y={206} s={30} wt={700} c={C.text} o={body}>what the body does when it's called</Lab>
    {[0, 1, 2, 3].map(cell)}
    {often > 0 ? <>
      <Lab x={1700} y={262} s={30} wt={700} c={C.gold} o={often}>calls</Lab>
      <Svg>{RY.map((y, i) => { const p = S.ease('often', 16, 8 + i * 6); return <line key={i} x1={1690} x2={1690 + 160 * p} y1={y + 20} y2={y + 20} stroke={C.gold} strokeWidth={4} strokeLinecap="round" />; })}
        <line x1={1666} x2={1666} y1={300} y2={300 + 560 * often} stroke={C.line} strokeWidth={3} /></Svg>
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S0502 FnOnce
export const S0502: React.FC = () => {
  const S = useS();
  const X = 60, Y = 190, s = 24;
  const h0 = S.at('hand');
  const burn = S.on('hand') ? S.ease('hand', 8) * (1 - S.ease('gone', 30)) : 0, used = S.ease('gone', 40);
  const flash = S.on('hand') ? interpolate(S.f, [h0, h0 + 4, h0 + 18], [0, 1, 0], CL) : 0;
  const tug = S.on('twice') ? Math.sin(S.lin('twice', 36) * Math.PI * 4) * (1 - S.lin('twice', 36)) : 0;
  const d = {x: 1650, y: 450 + 5 * Math.sin(S.f / 16), s: 0.82, rot: -90, flip: true};
  const fx = 1462 + 10 * tug, fy = 402 - 8 * Math.abs(tug);
  const scene = <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
    <Sea y={-200} f={S.f} bed={1010} /><Kelp x={1880} y={1010} f={S.f} h={200} /><Rock x={1120} y={1012} s={0.6} />
    <Diver {...d} kick={S.f / 9} hr={[fx + 4, fy - 10]} hl={[fx + 60, fy + 70]} />
    <Flare x={fx} y={fy} s={0.82} rot={-6 + 8 * tug} burn={burn} used={used} label="value" f={S.f} />
    <Bubbles x={d.x - 130} y={d.y - 150} f={S.f} n={6} top={190} s={0.8} />
  </svg>;
  const every = S.ease('every', 14);
  return (<>
    {flash > 0.001 ? <Fx x={0} y={0} w={1920} h={1080} effects={[exposure({stops: 1.9 * flash})]}>{scene}</Fx> : scene}
    <H at="push" color={C.red}>Called once: <span style={{fontFamily: mono}}>FnOnce</span></H>
    <RustCard x={X} y={Y} s={s} code={ONCE} at="push" d={4} hl={[HL(ONCE, 4, 'push', C.gold, 'hand', 8), HL(ONCE, 6, 'hand', C.green), HL(ONCE, 7, 'twice', C.red)]} />
    {S.on('twice') ? <Lab x={1150} y={250} s={28} c={C.text} o={S.ease('twice', 12, 20)}>nothing lights</Lab> : null}
    <CompilerMessage text={E0382B} x={60} y={604} s={20} at="try" stagger={2} />
    <CompilerMessage text={ONCE_NOTE.split('\n')[0]} x={60} y={900} s={20} at="try" d={22} />
    <Tag x={64} y={570} t="output trimmed" o={S.ease('try', 12, 26)} />
    {S.on('once') ? <In at="once" x={1150} y={610} from="right"><Badge t="FnOnce" color={C.red} s={34} /><span style={{marginLeft: 18, fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.text}}>call me once</span></In> : null}
    {S.on('once') ? <>
      <Lab x={1560} y={694} s={26} wt={700} c={C.gold} o={S.ease('once', 12, 20)}>once</Lab>
      {ROWS.map((r, i) => <Lab key={r} x={1150} y={736 + i * 50} s={28} c={C.text} o={S.ease('once', 12, 20 + i * 3)}>{r}</Lab>)}
      <Svg>{ROWS.map((r, i) => <Tick key={r} x={1592} y={758 + i * 50} p={i === 0 ? S.ease('once', 14, 34) : S.ease('every', 12, i * 8)} />)}</Svg>
    </> : null}
    {every > 0 ? <Lab x={1150} y={940} s={24} c={C.dim} o={every}>every closure: at least once</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0503 FnMut and Fn
/** A big push button; p: 0 up, 1 pressed. */
const Button: React.FC<{x: number; y: number; p: number; c?: string; label?: string}> = ({x, y, p, c = C.red, label = 'call'}) => (
  <g transform={`translate(${x},${y})`}>
    <ellipse cx={0} cy={26} rx={64} ry={22} fill="#0d1117" /><rect x={-64} y={0} width={128} height={26} fill={W.steelD} /><ellipse cx={0} cy={0} rx={64} ry={22} fill={W.steel} />
    <g transform={`translate(0,${-26 + 18 * p})`}><rect x={-46} y={0} width={92} height={26 - 18 * p} fill={dk(c, 0.3)} /><ellipse cx={0} cy={26 - 18 * p} rx={46} ry={16} fill={dk(c, 0.3)} /><ellipse cx={0} cy={0} rx={46} ry={16} fill={c} /><ellipse cx={-12} cy={-4} rx={18} ry={5} fill="#fff" opacity={0.35} /></g>
    <Tx x={0} y={76} s={24} m c={C.dim}>{label}</Tx>
  </g>
);
/** Presses at a cue: k presses, `gap` frames apart. Returns [presses so far, button depth]. */
const presses = (S: ReturnType<typeof useS>, cue: string, k: number, gap: number, d = 6): [number, number] => {
  if (!S.on(cue)) return [0, 0];
  const t = S.f - S.at(cue, d); let n = 0, depth = 0;
  for (let i = 0; i < k; i++) { const u = t - i * gap; if (u >= 4) n++; if (u >= 0 && u < 10) depth = Math.sin(Math.PI * u / 10); }
  return [n, depth];
};
export const S0503: React.FC = () => {
  const S = useS();
  const [nA, dA] = presses(S, 'again', 4, 15), [nB, dB] = presses(S, 'press', 4, 15);
  const gP = rustGeom(100, 232, 28), gS = rustGeom(1000, 232, 28), gA = rustGeom(1000, 330, 24);
  const iP = PRESS.indexOf('count +='), iS = SHOW.indexOf('println!'), iA = ADD.indexOf('x + 1');
  const und = (g: ReturnType<typeof rustGeom>, a: number, b: number, c: string, p: number, key: string) => p <= 0 ? null :
    <div key={key} style={{position: 'absolute', left: g.colX(a), top: g.lineTop(0) + g.lh - 3, width: (b - a) * g.cw * p, height: 5, borderRadius: 3, background: c, boxShadow: `0 0 ${10 * S.ease('gives', 10) * (1 - S.ease('gives', 20, 24)) + 1}px ${c}`}} />;
  const trait = (t: string, g: ReturnType<typeof rustGeom>, a: number, b: number, x: number, y: number, c: string, cue: string, d = 0) => {
    if (!S.on(cue)) return null; const p = S.ease(cue, 22, d + 10);
    const x0 = (g.colX(a) + g.colX(b)) / 2 - 50, y0 = g.lineTop(0) + g.lh;
    return <div style={{position: 'absolute', left: lerp(x0, x, p), top: lerp(y0, y, p), transform: `scale(${0.3 + 0.7 * p})`, transformOrigin: '0 0', opacity: Math.min(1, p * 3)}}><Badge t={t} color={c} s={30} /></div>;
  };
  const fill = (i: number) => S.ease('gives', 12, 10 + i * 7);
  const CALLS = ['once', 'many, one at a time', 'many', 'many'], TR = ['FnOnce', 'FnMut', 'Fn', 'Fn'], TC = [C.red, C.gold, C.teal, C.teal];
  const fnO = S.ease('fn', 14);
  return (<>
    <H at="mut" color={C.gold}><span style={{fontFamily: mono}}>FnMut</span> and <span style={{fontFamily: mono}}>Fn</span></H>
    <div style={{position: 'absolute', left: 60, top: 196, width: 880, height: 410, borderRadius: 20, background: rgba(C.panel2, 0.6), border: `2px solid ${C.line}`, opacity: S.ease('mut', 14)}} />
    <div style={{position: 'absolute', left: 960, top: 196, width: 900, height: 410, borderRadius: 20, background: rgba(C.panel2, 0.6), border: `2px solid ${C.line}`, opacity: fnO}} />
    <RustCard x={100} y={232} s={28} code={PRESS} at="mut" d={4} />
    {S.on('fn') ? <RustCard x={1000} y={232} s={28} code={SHOW} at="fn" d={4} /> : null}
    {S.on('fn') ? <RustCard x={1000} y={330} s={24} code={ADD} at="fn" d={40} /> : null}
    {und(gP, iP, iP + 10, C.gold, S.ease('name', 14), 'a')}
    {und(gS, iS, iS + 18, C.teal, S.ease('its', 14), 'b')}
    {und(gA, iA, iA + 5, C.teal, S.ease('its', 14, 8), 'c')}
    {trait('FnMut', gP, iP, iP + 10, 700, 320, C.gold, 'name')}
    {trait('Fn', gS, iS, iS + 18, 1700, 234, C.teal, 'its')}
    {trait('Fn', gA, iA, iA + 5, 1700, 332, C.teal, 'its', 8)}
    <Svg>
      <g opacity={S.ease('mut', 14)}><Button x={210} y={470} p={dA} /></g>
      {fnO > 0 ? <g opacity={fnO}><Button x={1110} y={470} p={dB} c={C.teal} /></g> : null}
    </Svg>
    <Lab x={350} y={420} s={24} c={C.dim} o={S.ease('mut', 14)} mono>count</Lab>
    <div style={{position: 'absolute', left: 350, top: 456, opacity: S.ease('mut', 14)}}><Badge t={String(nA)} color={C.gold} s={44} /></div>
    {nA > 0 ? <Lab x={460} y={470} s={26} c={C.dim} o={1}>{nA === 1 ? 'pressed once' : `pressed ${nA} times`}</Lab> : null}
    {fnO > 0 ? <>
      <Lab x={1250} y={420} s={24} c={C.dim} o={fnO} mono>name</Lab>
      <div style={{position: 'absolute', left: 1250, top: 456, opacity: fnO}}><Badge t="Ada" color={C.teal} s={44} /></div>
      <div style={{position: 'absolute', left: 1480, top: 420, width: 340, height: 160, borderRadius: 12, background: R_TERM, border: `2px solid ${C.line}`, opacity: fnO, padding: '10px 18px', boxSizing: 'border-box'}}>
        {Array.from({length: nB}, (_, i) => <span key={i} style={{fontFamily: mono, fontSize: 26, color: '#e6e2d8', marginRight: 16, lineHeight: '44px'}}>Ada</span>)}
      </div>
    </> : null}
    {S.on('never') ? <Lab x={100} y={612} s={26} c={C.dim} o={S.ease('never', 12)}>None of these is written in the code: the compiler reads each body.</Lab> : null}
    {/* the table from before, its blanks now filled */}
    <div style={{opacity: S.ease('mut', 14, 10)}}>
      {['what the body does', 'calls', 'trait'].map((t, j) => <Lab key={t} x={[300, 820, 1380][j]} y={668} s={26} wt={700} c={C.dim}>{t}</Lab>)}
      {ROWS.map((r, i) => <React.Fragment key={r}>
        <Lab x={300} y={714 + i * 66} s={32} c={C.text}>{r}</Lab>
        <Lab x={820} y={714 + i * 66} s={32} wt={700} c={C.gold} o={i === 0 ? 1 : fill(i)}>{CALLS[i]}</Lab>
        <Lab x={1380} y={714 + i * 66} s={32} wt={700} c={TC[i]} mono o={i === 0 ? 1 : fill(i)}>{TR[i]}</Lab>
      </React.Fragment>)}
      <Svg>{ROWS.map((r, i) => i === 0 || fill(i) >= 1 ? null : <line key={r} x1={820} x2={980} y1={752 + i * 66} y2={752 + i * 66} stroke={C.gold} strokeWidth={4} opacity={1 - fill(i)} />)}</Svg>
    </div>
  </>);
};
const R_TERM = '#0f1217';

// ------------------------------------------------------------------ S0504 Owned, then called twice (pause)
export const S0504: React.FC = () => {
  const S = useS();
  const dim = useGapDim(0), X = 60, Y = 200, s = 26, g = rustGeom(X, Y, s);
  const L3 = TWICE.split('\n')[3], im = L3.indexOf('move'), ip = L3.indexOf('println!');
  const pulse = (cue: string, d = 0) => S.on(cue) ? Math.sin(Math.PI * clamp01(S.lin(cue, 30, d))) : 0;
  const turn = 1 - Math.max(pulse('yes', 6), pulse('two', 4));
  const d = {x: 1330, y: 560 + 5 * Math.sin(S.f / 15), s: 0.9, rot: -6};
  const tk = diverPt(d, TANK);
  const crossed = S.ease('giv', 16), lit = S.ease('only', 16);
  return (<>
    <div style={{opacity: dim}}><H at="move" color={C.gold}>Owned, then called twice</H></div>
    <RustCard x={X} y={Y} s={s} code={TWICE} at="move" d={4} hl={[{line: 3, at: 'owns', from: im, to: im + 4, color: C.gold}, {line: 3, at: 'prints', from: ip, to: L3.length - 1, color: C.teal}, HL(TWICE, 5, 'yes', C.green, undefined, 6), HL(TWICE, 6, 'two', C.green, undefined, 4)]} />
    <Svg style={{opacity: dim}}>
      <g opacity={S.ease('owns', 16)}>
        <Diver {...d} kick={S.f / 7} tank="1 2 3" turn={turn} />
        <rect x={tk[0] - 40} y={tk[1] - 92} width={80} height={36} rx={7} fill="#f1e8d3" /><Tx x={tk[0]} y={tk[1] - 64} s={26} m c="#23272f">list</Tx>
        <Bubbles x={d.x + 160} y={d.y - 40} f={S.f} n={6} top={200} s={0.8} />
      </g>
    </Svg>
    <Question at="q" y={720} w={1000} x={80}>It owns the list, and prints it.<br />Can you call it twice?</Question>
    <Ring x={1500} y={300} />
    <TerminalCard x={60} y={620} s={26} w={560} at="yes" d={8} cmd="" rows={2} lines={[]}>
      {TWICE_OUT.split('\n').map((l, i) => { const f0 = S.at(i ? 'two' : 'yes', i ? 6 : 8); return S.f < f0 ? null : <div key={i} style={{position: 'absolute', left: 32, top: 46 + 22 + i * 39, fontFamily: mono, fontSize: 26, lineHeight: '39px', color: '#e6e2d8', opacity: interpolate(S.f, [f0, f0 + 6], [0, 1], CL)}}>{l}</div>; })}
    </TerminalCard>
    {S.on('how') ? <>
      <Lab x={1010} y={780} s={40} wt={700} c={C.blue} o={S.ease('how', 12) * (1 - 0.45 * crossed)}>in<span style={{marginLeft: 18, fontSize: 26, fontWeight: 400, color: C.text}}>how it gets in: <span style={{fontFamily: mono, color: C.gold}}>move</span></span></Lab>
      <Lab x={1010} y={880} s={40} wt={700} c={mix(C.dim, C.gold, lit)} o={S.ease('giv', 12)}>out<span style={{marginLeft: 18, fontSize: 26, fontWeight: 400, color: C.text}}>what goes out when called</span></Lab>
      <Svg>
        <line x1={1002} x2={1002 + 50 * crossed} y1={808} y2={808} stroke={C.red} strokeWidth={6} strokeLinecap="round" />
        <path d="M1450,806 C1560,806 1580,850 1640,856" fill="none" stroke={C.dim} strokeWidth={4} strokeDasharray="8 10" opacity={S.ease('how', 12) * (1 - crossed)} />
        {lit > 0 ? <path d="M1470,906 C1560,906 1580,866 1640,862" fill="none" stroke={C.gold} strokeWidth={5} strokeLinecap="round" pathLength={1} strokeDasharray={`${lit} 1`} /> : null}
      </Svg>
      <Lab x={1654} y={838} s={28} wt={700} c={C.text} o={S.ease('how', 12, 8)}>how many calls</Lab>
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S0505 Each one includes the next
export const S0505: React.FC = () => {
  const S = useS();
  const T = 300, L1 = 560, L2 = 780, B = 990;
  const basin = S.ease('stack', 30);
  const levels: [string, number, string, string][] = [['FnOnce', 330, 'all closures', C.red], ['FnMut', L1 + 30, '', C.gold], ['Fn', L2 + 30, '', C.teal]];
  // the lamps sink to their depths; then (on "also") the deepest rises through the other two levels and settles back
  const sinkY = (i: number, y: number) => lerp(150, y, S.ease('stack', 40, 8 + i * 12));
  const rise = S.on('also') ? (S.f < S.at('cert') ? smooth(interpolate(S.f, [S.at('also'), S.at('once') + 16], [0, 1], CL)) : 1 - smooth(S.lin('cert', 40))) : 0;
  const fnY = lerp(sinkY(1, 900), 400, rise);
  const lightLv = (i: number) => i === 2 ? S.ease('fn', 12) : i === 1 ? clamp01((L2 - fnY) / 40) * (S.on('also') ? 1 : 0) : Math.max(clamp01((L1 - fnY) / 40) * (S.on('also') ? 1 : 0), S.ease('least', 14));
  const lamps: [number, number, string, string][] = [[520, 460, C.red, 'log.push(value)'], [960, 0, C.teal, 'println!("{name}")'], [1400, 680, C.gold, 'count += 1']];
  const pit = `M60,${T} L1860,${T} L1860,${L1} L1520,${L1} L1500,${L2} L1240,${L2} L1220,${B} L700,${B} L680,${L2} L420,${L2} L400,${L1} L60,${L1} Z`;
  return (<>
    <Fx x={0} y={0} w={1920} h={1080} style={{opacity: basin}} effects={[linearGradientTint({start: [0.5, 0.26], end: [0.5, 0.94], startColor: '#d4f3f7', endColor: '#0a2a78', amount: 0.62})]}>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <defs><clipPath id="pit"><path d={pit} /></clipPath></defs>
        <path d={pit} fill={W.sea1} />
        <g clipPath="url(#pit)"><Sea y={-200} f={S.f} /></g>
        <path d={`M40,${T - 4} L40,${L1 + 22} L380,${L1 + 22} L400,${L2 + 22} L660,${L2 + 22} L680,${B + 10} L1240,${B + 10} L1260,${L2 + 22} L1520,${L2 + 22} L1540,${L1 + 22} L1880,${L1 + 22} L1880,${T - 4}`} fill="none" stroke={W.sand} strokeWidth={24} strokeLinejoin="round" />
      </svg>
    </Fx>
    <H at="stack" color={C.teal}>Each one includes the next</H>
    <Svg style={{opacity: basin}}>
      {[[60, L1, 1860], [400, L2, 1520]].map(([a, y, b], i) => <line key={i} x1={a} x2={b} y1={y} y2={y} stroke="#e6f6fa" strokeWidth={2.5} strokeDasharray="10 12" opacity={0.45} />)}
      <path d={`M60,${T} L1860,${T}`} stroke={W.foam} strokeWidth={4} opacity={0.8} />
      {lamps.map(([x, y, c], i) => { const yy = i === 1 ? fnY : sinkY(i, y); return <g key={i} opacity={S.ease('stack', 12, 8 + i * 12)}><Lamp x={x} y={yy} s={0.8} c={c} on={i === 1 ? Math.max(0.5, S.ease('fn', 12)) : 0.7} /></g>; })}
    </Svg>
    {levels.map(([t, y, sub, c], i) => { const l = lightLv(i); return <Lab key={t} x={[90, 430, 720][i]} y={y} s={34} wt={700} mono c={mix(C.dim, c, Math.max(0.35, l))} o={basin} style={{background: 'rgba(14,18,25,.82)', borderRadius: 10, padding: '4px 14px', boxShadow: l > 0.5 ? `0 0 18px ${rgba(c, 0.7 * l)}` : undefined}}>{t}{sub && S.on('all') ? <span style={{fontFamily: 'inherit', fontSize: 24, fontWeight: 400, color: C.text, opacity: S.ease('all', 14)}}>  {sub}</span> : null}</Lab>; })}
    {lamps.map(([x, y, c, code], i) => { const yy = i === 1 ? fnY : sinkY(i, y); return <Lab key={i} x={x + 56} y={yy - 20} s={24} mono c={C.text} o={S.ease('stack', 14, 40 + i * 12)} style={{background: 'rgba(14,18,25,.72)', borderRadius: 8, padding: '2px 10px'}}>{code}</Lab>; })}
    {S.on('cert') ? <Lab x={1240} y={210} w={600} s={28} c={C.text} o={S.ease('cert', 12) * (1 - S.ease('least', 12))}>call it any number of times, so certainly once</Lab> : null}
  </>);
};
