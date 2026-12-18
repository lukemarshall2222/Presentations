// "Who runs it?".
import React from 'react';
import {linearGradient} from '@remotion/effects/linear-gradient';
import {C, FONT, H, Svg, useS, rgba, Chip} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom, paintRust} from '../rustkit';
import {Lab, Illus, Fx, Val, Tick} from '../motifs';
import {R} from '../palette';
import {Floor, TableTop, PersonTop, Footprints, Clipboard, Fig, Tx, lerp, smooth, clamp01, mono, PLAYER, PLHAIR, OPPC, HAIRS, CodeStrips, stripGeom, Run, mix, dk, PAPER, INK} from '../world';
import {ASYNC_MAIN, E0752, MAIN, PT, HALL_CMD, HALL_R, TITLE_ENUM, TOKIO_MAIN, TOKIO_HAND, parse} from '../code';

/** The small hall: one table marked main, footprints where the player should be. Units: the floor is 600 x 420 at (0, 0). */
const SmallHall: React.FC<{player?: number; org?: number; seated?: number; tick?: number; walkF?: number}> = ({player = 0, org = 0, tick = 0, walkF = 0}) => {
  const fx = 300, fy = 252;
  const pe = smooth(player), oe = smooth(org);
  return (
    <g>
      <Floor x={0} y={0} w={600} h={420} door={[150, 280]} tint="#3d2e23" />
      <PersonTop x={300} y={118} rot={180} s={1} color={OPPC[0]} hair={HAIRS[0]} chair think={0.7} />
      <TableTop x={300} y={190} s={1} seed="main" pieces={undefined} />
      <Footprints x={fx} y={fy + 18} o={1 - pe} />
      {player > 0 ? <PersonTop x={lerp(660, fx, pe)} y={lerp(215, fy + 10, pe)} rot={lerp(-90, 0, smooth((player - 0.7) / 0.3))} color={PLAYER} hair={PLHAIR} walk={player < 1 ? walkF * 0.5 : undefined} /> : null}
      {org > 0 ? <PersonTop x={lerp(660, 470, oe)} y={lerp(215, 330, oe)} rot={lerp(-90, -40, oe)} s={1} color="#3e4a5e" hair="#8c7a64" walk={org < 1 ? walkF * 0.5 + 1 : undefined}><Clipboard tick={tick} /></PersonTop> : null}
    </g>
  );
};

// ------------------------------------------------------------------ S0501 main can't be async
export const S0501: React.FC = () => {
  const S = useS();
  const pull = smooth(S.lin('nobody', 40, -6)), hx = 1100, hy = 300, sc = lerp(1.15, 0.5, pull);
  const cx = hx + 300 * 1.15, cy = hy + 210 * 1.15;
  return (<>
    <H at={0}>main can't be async</H>
    <RustCard x={100} y={250} s={22} code={ASYNC_MAIN} at="main" d={-8} hl={[{line: 0, at: 'async', from: 0, to: 5, color: C.violet}]} />
    <Svg>
      {pull > 0 ? <g opacity={pull}>{Array.from({length: 26}, (_, i) => <line key={i} x1={1040 + i * 34} x2={1040 + i * 34} y1={190} y2={1000} stroke="#fff" strokeOpacity={0.035} strokeWidth={2} />)}<rect x={1040} y={190} width={840} height={810} fill="none" stroke={C.line} strokeWidth={2} strokeDasharray="8 10" /></g> : null}
      <g transform={`translate(${cx},${cy}) scale(${sc}) translate(-300,-210)`}>
        <SmallHall />
        <text x={150} y={200} textAnchor="middle" fontFamily={mono} fontSize={30} fontWeight={700} fill={C.blue}>main</text>
      </g>
    </Svg>
    {S.on('who') ? <Lab x={1120} y={232} w={720} center s={32} c={C.gold} o={S.ease('who', 12)}>a future: who would poll it?</Lab> : null}
    {S.on('nobody') ? <Lab x={1120} y={930} w={720} center s={32} c={C.text} o={S.ease('nobody', 12, 20)}>nobody outside</Lab> : null}
    <CompilerMessage text={E0752} x={100} y={640} s={24} at="no" stagger={5} style={{transform: `translateY(${(1 - S.ease('no', 18)) * 90}px)`}} />
    {S.on('no', 30) ? <Lab x={100} y={862} s={21} o={S.ease('no', 12, 30)}>output trimmed</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0502 A runtime
export const S0502: React.FC = () => {
  const S = useS();
  const big = smooth(S.lin('server', 34, 0)), small = smooth(S.lin('micro', 30, 0));
  // the small hall's walls slide out to a vast one
  const x0 = lerp(700, 100, big), y0 = lerp(390, 330, big), w = lerp(600, 1060, big), h = lerp(420, 600, big);
  const walkF = S.f;
  const pl = S.lin('runtime', 50, 10), org = S.lin('runtime', 44, -6), tick = Math.floor(4 * S.lin('executor', 50, 10));
  const lab = (cue: string, d: number, x: number, y: number, t: string, c: string) => S.on(cue, d) ? <g opacity={S.ease(cue, 12, d)}><rect x={x - t.length * 9.6 - 18} y={y - 26} width={t.length * 19.2 + 36} height={50} rx={12} fill="#16181d" stroke={c} strokeWidth={3} /><Tx x={x} y={y + 9} s={28} c={c}>{t}</Tx></g> : null;
  const s = 0.62, rows = 4, cols = 9;
  return (<>
    <H at={0}>A runtime</H>
    <div style={{position: 'absolute', left: 860, top: 140, width: 960, textAlign: 'right', fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.text, lineHeight: 1.4, opacity: S.ease('runtime', 12)}}>
      runtime: <span style={{color: C.dim}}>the crate that runs futures</span><br />{S.on('executor') ? <span style={{opacity: S.ease('executor', 12)}}>executor: <span style={{color: C.dim}}>the part that runs them</span></span> : null}
    </div>
    <Svg>
      {big <= 0 ? <g transform="translate(700,390)"><SmallHall player={pl} org={org} tick={tick} walkF={walkF} /></g> : <g>
        <Floor x={x0} y={y0} w={w} h={h} door={[y0 + h * 0.4, y0 + h * 0.4 + 110]} tint="#3d2e23" />
        {Array.from({length: rows * cols}, (_, i) => { const r = i % rows, c = Math.floor(i / rows), q = clamp01(big * 3 - c * 0.2 - 0.4); const x = x0 + 80 + c * 112, y = y0 + 90 + r * 140; return q > 0 ? <g key={i} opacity={q}><PersonTop x={x} y={y - 66 * s * 1.3} rot={180} s={s} color={OPPC[i % 12]} hair={HAIRS[(i * 5) % 12]} chair think={0.6} /><TableTop x={x} y={y} s={s} seed={'v' + i} /></g> : null; })}
        {[0, 1, 2, 3].map(k => { const t = (S.f / 30 * 0.11 + k * 0.27) % 1, x = x0 + 80 + t * 8 * 112, y = y0 + 90 + k * 140 + 58; return <PersonTop key={k} x={x} y={y} rot={90} s={0.68} color={PLAYER} hair={HAIRS[(k * 3 + 2) % 12]} walk={S.f * 0.5 + k} o={clamp01(big * 2 - 1)} />; })}
        <g opacity={clamp01(big * 2 - 1)}><PersonTop x={x0 + w - 70} y={y0 + h - 60} rot={-90} s={0.68} color="#3e4a5e" hair="#8c7a64"><Clipboard tick={4} /></PersonTop></g>
      </g>}
      {small > 0 ? <g opacity={small} transform={`translate(${lerp(1600, 1320, small)},0)`}>
        <Floor x={0} y={520} w={440} h={300} tint="#2f3238" />
        <rect x={55} y={598} width={330} height={110} rx={6} fill="#8b92a3" /><rect x={55} y={598} width={330} height={14} rx={6} fill="#c8ccd6" opacity={0.5} />
        {[0, 1, 2].map(k => <g key={k}><PersonTop x={115 + k * 105} y={555} rot={180} s={s} color={OPPC[k + 3]} hair={HAIRS[k + 4]} chair think={0.5} /><TableTop x={115 + k * 105} y={650} s={s} seed={'m' + k} /></g>)}
        <PersonTop x={115 + ((S.f / 30 * 0.5) % 3) * 105} y={745} s={0.68} color={PLAYER} hair={PLHAIR} walk={S.f * 0.5} rot={90} />
      </g> : null}
      {big <= 0 ? <>{lab('executor', 0, 1000, 690, 'executor', C.green)}{lab('executor', 10, 1180, 790, 'runtime: the list', C.gold)}</> : null}
      {big > 0.9 ? <>{lab('server', 34, 630, 960, 'a web server: many cores, plenty of memory', C.text)}</> : null}
      {small > 0.9 ? <>{lab('micro', 30, 1540, 870, 'a microcontroller', C.text)}<Tx x={1540} y={930} s={24} c={C.dim} o={S.ease('micro', 12, 36)}>one core, little memory, no heap</Tx></> : null}
    </Svg>
    {S.on('choose') ? <Lab x={1320} y={350} w={440} center s={40} c={C.gold} o={S.ease('choose', 12)}>you choose</Lab> : null}
    {S.on('tokio') ? <div style={{position: 'absolute', left: 1320, top: 420, width: 440, textAlign: 'center', opacity: S.ease('tokio', 12)}}><Chip color={C.teal} size={30}>Tokio: the one under trpl</Chip></div> : null}
  </>);
};

// ------------------------------------------------------------------ S0503 block_on
export const S0503: React.FC = () => {
  const S = useS();
  const s = 24, X = 100, Y = 240, g = rustGeom(X, Y, s), L = MAIN.split('\n'), W = 1200, Hh = 44 + L.length * s * 1.5;
  const bl = 2, border = g.lineTop(bl) + g.lh * 0.15 - Y; // the change falls on the block_on line
  const grad = S.ease('worlds', 30);
  // the cursor down the slate, then the trails inside
  const c0 = smooth(S.lin('hand', 26, 0)), split = smooth(S.lin('hand', 26, 28)), close = smooth(S.lin('gives', 20, 0)), val = smooth(S.lin('gives', 30, 14));
  const sit = smooth(S.lin('hand', 18, 22)) * (1 - smooth(S.lin('gives', 18, 40)));
  const BX = X + W + 150, BY = g.lineY(bl);
  const TX0 = X + W - 70; const trails = [0, 1, 2, 3, 4].map(k => { const y0 = g.lineY(bl) + 4, y1 = lerp(y0, g.lineY(7) + 6, split); const xs = TX0 + (k - 2) * 22 * split * (1 - close); return <path key={k} d={`M${TX0},${y0} C${xs},${y0 + 50} ${xs},${y1 - 50} ${TX0},${y1}`} stroke={k % 2 ? C.orange : C.blue} strokeWidth={4} fill="none" opacity={0.85} />; });
  const hall = parse(HALL_R);
  return (<>
    <H at={0}>block_on</H>
    <div style={{position: 'absolute', left: X, top: Y, width: W, height: Hh, borderRadius: 18, overflow: 'hidden', boxShadow: '0 18px 44px rgba(0,0,0,0.45)'}}>
      <div style={{position: 'absolute', inset: 0, background: R.code}} />
      {grad > 0 ? <div style={{position: 'absolute', inset: 0, opacity: grad}}>
        <Fx w={W} h={Hh} effects={[linearGradient({start: [0.5, (border - 4) / Hh], end: [0.5, (border + 14) / Hh], startColor: '#2c323e', endColor: '#352a5e'})]}><div style={{width: W, height: Hh, background: '#fff'}} /></Fx>
      </div> : null}
      <div style={{position: 'absolute', inset: 0, borderRadius: 18, border: `2px solid ${rgba(C.violet, 0.45)}`}} />
    </div>
    {L.map((l, i) => <div key={i} style={{position: 'absolute', left: g.colX(0), top: g.lineTop(i), lineHeight: `${g.lh}px`, fontFamily: mono, fontSize: s, whiteSpace: 'pre', color: C.text}}>{paintRust(l)}</div>)}
    <Svg>
      {grad > 0.5 ? <g opacity={S.ease('worlds', 12, 16)}><Tx x={X + W - 24} y={Y + 44} s={24} a="end" c={C.slate}>ordinary code</Tx><Tx x={X + W - 110} y={g.lineTop(6) + 30} s={24} a="end" c={C.violet}>async code</Tx></g> : null}
      {c0 > 0 ? <Run x={TX0 + 26} y={lerp(g.lineY(0), g.lineY(bl), c0)} s={0.8} /> : null}
      {split > 0 ? <g>{trails}</g> : null}
      {/* main, as a small figure that sits on a bench at the border while the block runs */}
      <path d={`M${X + W + 30},${BY} H1860`} stroke={C.violet} strokeWidth={3} strokeDasharray="6 8" opacity={grad} />
      <g opacity={S.ease('hand', 12, -6)}>
        <rect x={BX - 110} y={BY - 10} width={220} height={18} rx={4} fill="#8a6444" /><rect x={BX - 100} y={BY + 8} width={14} height={70} fill="#4a3222" /><rect x={BX + 86} y={BY + 8} width={14} height={70} fill="#4a3222" />
        {sit > 0.5 ? <Fig x={BX - 20} y={BY + 47} s={0.44} legs={false} hl={[-70, -120]} hr={[70, -120]} under={<g><path d="M-24,-128 L-38,-92 L-40,64 M24,-128 L38,-92 L40,64" stroke="#2b303d" strokeWidth={31} strokeLinejoin="round" fill="none" /><path d="M-64,74 q0,-18 24,-18 q20,0 20,18 Z M64,74 q0,-18 -24,-18 q-20,0 -20,18 Z" fill="#14151a" /></g>} turn={-0.6} /> : <Fig x={BX - 20} y={BY + 78} s={0.44} turn={-0.6} />}
        <Tx x={BX - 20} y={BY + 120} s={28} m c={C.blue}>main</Tx>
      </g>
      {val > 0 && val < 1 ? <g transform={`translate(${lerp(TX0, BX - 20, val)},${lerp(g.lineY(7), BY - 220, val) - Math.sin(val * Math.PI) * 60})`}><rect x={-60} y={-24} width={120} height={48} rx={12} fill="#3b2f17" stroke={C.gold} strokeWidth={3.5} /><Tx x={0} y={9} s={26} c={C.gold}>value</Tx></g> : null}
    </Svg>
    {S.on('blocks') ? <Lab x={BX - 200} y={BY + 160} w={400} center s={26} c={C.text} o={S.ease('blocks', 12)}>main waits here: the one place you choose to wait</Lab> : null}
    {S.on('inside') ? <Lab x={X + 560} y={g.lineTop(3) + 4} s={24} c={C.violet} o={S.ease('inside', 12)}>in here, nothing has to block</Lab> : null}
    <TerminalCard x={X} y={Y + Hh + 40} w={W} s={26} at="everything" cmd={HALL_CMD} lines={[hall[0].t]} />
    {S.on('everything', 40) ? <Lab x={X + W + 30} y={Y + Hh + 140} s={24} w={540} o={S.ease('everything', 12, 40)}>the address is a small local server</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0504 What it has to remember
const ENUM_L = TITLE_ENUM.split('\n');
export const S0504: React.FC = () => {
  const S = useS();
  const s = 26, X = 100, Y = 330, w = 880, cuts = [1, 2];
  const sep = smooth(S.lin('remember', 24, 0)), gaps = [sep * 104, sep * 104];
  const g = stripGeom(Y, s, 7, cuts, gaps);
  const EX = 1090, EY = 360, es = 24, eg = rustGeom(EX, EY, es);
  const cardO = S.ease('enum', 16);
  const cur = S.on('text') ? lerp(g.lineY(1), g.lineY(2), smooth(S.lin('text', 14, -8))) : S.on('get') ? lerp(g.lineY(0), g.lineY(1), smooth(S.lin('get', 14, -8))) : g.lineY(0);
  // trays: under the top (not started) and under each cut; each then slides into the enum
  const trayHome = [{x: X + 260, y: Y - 62}, {x: X + 260, y: g.gapTop(0) + 18}, {x: X + 260, y: g.gapTop(1) + 18}];
  const cues = ['initial', 'get', 'text'];
  const fill = cues.map(c => S.on(c) ? smooth(S.lin(c, 14, 0)) : 0), go = cues.map(c => smooth(S.lin(c, 28, 34)));
  const swap = smooth(S.lin('text', 14, 4));
  const tray = (k: number) => {
    if (fill[k] <= 0) return null;
    const hx = trayHome[k].x, hy = trayHome[k].y, tx = eg.colX(1) - 14, ty = eg.lineTop(k + 1) + 2;
    const x = lerp(hx, tx, go[k]), y = lerp(hy, ty, go[k]) - Math.sin(go[k] * Math.PI) * 50, wd = lerp(400, 700, go[k]), hh = lerp(62, eg.lh - 4, go[k]);
      const chip = (t: string, o: number, dx = 0) => <div style={{position: 'absolute', left: 150 + dx, top: 8, opacity: o, fontFamily: mono, fontSize: 24, fontWeight: 700, color: t === 'url' ? C.gold : C.teal, background: '#16181d', border: `2px solid ${t === 'url' ? C.gold : C.teal}`, borderRadius: 8, padding: '0 10px', lineHeight: '40px'}}>{t}</div>;
    return <div key={k} style={{position: 'absolute', left: x, top: y, width: wd, height: hh, opacity: fill[k] * (1 - go[k] * 0.0)}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 10, background: go[k] < 1 ? 'linear-gradient(180deg,#7a5a3c,#5b3f2b)' : rgba(C.gold, 0.08), border: `2px solid ${go[k] < 1 ? '#a87c54' : rgba(C.gold, 0.4)}`, boxShadow: go[k] < 1 ? '0 10px 18px rgba(0,0,0,0.45)' : undefined}} />
      {go[k] < 0.5 ? <>{k < 2 ? chip('url', 1 - go[k] * 2) : <>{chip('url', (1 - swap) * (1 - go[k] * 2), -swap * 80)}{chip('response', swap * (1 - go[k] * 2))}</>}<div style={{position: 'absolute', left: 14, top: 14, fontFamily: FONT, fontSize: 22, fontWeight: 700, color: '#f0dcc0'}}>keeps</div></> : null}
      {go[k] > 0 && go[k] < 1 ? <div style={{position: 'absolute', left: 14, top: 10, opacity: Math.sin(go[k] * Math.PI), fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.bg, background: C.gold, borderRadius: 6, padding: '2px 10px'}}>{['Initial', 'GetAwaitPoint', 'TextAwaitPoint'][k]}</div> : null}
    </div>;
  };
  return (<>
    <H at={0}>What it has to remember</H>
    <CodeStrips code={PT} x={X} y={Y} w={w} s={s} cuts={cuts} gaps={gaps} />
    <Svg>{S.on('remember', 6) ? <Run x={X - 10} y={cur} s={0.8} /> : null}</Svg>
    {cardO > 0 ? <div style={{opacity: cardO}}><RustCard x={EX} y={EY} s={es} code={TITLE_ENUM} w={720} at="enum" lineAt={[undefined, 'initial', 'get', 'text', undefined].map((c, i) => c ? (S.on(c) && go[i - 1] >= 0.98 ? undefined : 1e6) : undefined) as any} /></div> : null}
    {cardO > 0 ? <Illus x={EX} y={EY - 44} t="a simplified picture" o={cardO} /> : null}
    {[0, 1, 2].map(tray)}
    {S.on('state') ? <Lab x={EX} y={EY + 270} s={36} c={C.text} o={S.ease('state', 12)}>a state machine</Lab> : null}
    {S.on('checks') ? <><Tick x={EX + 420} y={EY + 272} at="checks" d={30} s={40} /><Lab x={EX} y={EY + 330} s={28} c={C.green} o={S.ease('checks', 12)}>borrowing checked across every pause</Lab></> : null}
    <Svg>{S.on('checks') ? <rect x={EX} y={eg.lineTop(1)} width={6} height={eg.lh * 3 * S.ease('checks', 30)} rx={3} fill={C.green} /> : null}
      {S.on('state') ? [0, 1].map(k => { const y0 = eg.lineY(k + 1), y1 = eg.lineY(k + 2), p = S.ease('state', 14, k * 10); return <g key={k} opacity={p}><path d={`M${EX - 14},${y0} C${EX - 60},${y0} ${EX - 60},${y1} ${EX - 22},${y1}`} fill="none" stroke={C.gold} strokeWidth={4} /><path d={`M${EX - 12},${y1} l-14,-8 v16 Z`} fill={C.gold} /></g>; }) : null}</Svg>
  </>);
};

// ------------------------------------------------------------------ S0505 And async fn main, sometimes
export const S0505: React.FC = () => {
  const S = useS();
  const s = 23, cw = s * 0.6, lh = s * 1.5;
  const H2 = TOKIO_HAND.split('\n');
  const panels: {t: string[]; lab: string; c: string}[] = [
    {t: TOKIO_MAIN.split('\n'), lab: 'what you write', c: C.orange},
    {t: [H2[0]], lab: 'an ordinary main', c: C.blue},
    {t: H2.slice(1, 5).map(l => l.trim()), lab: 'build a runtime', c: C.teal},
    {t: [H2[5].trim(), H2[6].replace(/^ {8}/, ''), H2[7].trim(), H2[8]], lab: 'block on one future', c: C.violet}];
  const W = panels.map(p => Math.max(...p.t.map(l => l.length)) * cw + 60), PH = 4 * lh + 60;
  const open = smooth(S.lin('rewrites', 34, 0)) * (1 - smooth(S.lin('blocks', 30, 30)));
  const ang = (k: number) => k === 0 ? 0 : lerp(86, 0, open) * (k % 2 ? 1 : -1);
  const total = W.reduce((a, b) => a + b, 0), X0 = 960 - total / 2 - lerp(0, 0, open) , Y0 = 380;
  const folded = 960 - W[0] / 2;
  const hl = ['extra', 'plain', 'builds', 'blocks'];
  const panel = (k: number, x: number, wd: number, ghost: boolean) => {
    const p = panels[k], a = ghost ? 0 : ang(k), sc = Math.cos(a * Math.PI / 180), shade = ghost ? 0 : (1 - sc) * 0.7, lit = !ghost && S.on(hl[k]) ? S.ease(hl[k], 10) : 0;
    return <div key={(ghost ? 'g' : 'p') + k} style={{position: 'absolute', left: x, top: Y0 + (ghost ? 330 : 0), width: wd, height: PH, transform: `scaleX(${Math.max(0.03, sc)}) skewY(${ghost ? 0 : (k % 2 ? 1 : -1) * (1 - sc) * 2.5}deg)`, transformOrigin: '0 50%', opacity: ghost ? 0.22 : 1}}>
      <div style={{position: 'absolute', inset: 0, background: mix('#1b1e25', '#262b35', k % 2 ? 0.2 : 0.6), borderTop: `5px solid ${p.c}`, borderLeft: k ? `1px dashed ${rgba(C.slate, 0.5)}` : `2px solid ${rgba(p.c, 0.5)}`, borderRight: k === 3 || (k === 0 && open < 0.02) ? `2px solid ${rgba(p.c, 0.5)}` : undefined, borderBottom: `2px solid ${rgba(p.c, 0.4)}`, borderRadius: k === 0 ? '16px 0 0 16px' : k === 3 ? '0 16px 16px 0' : 0, boxShadow: lit ? `inset 0 0 0 3px ${p.c}` : undefined}} />
      {p.t.map((l, i) => <div key={i} style={{position: 'absolute', left: 30, top: 30 + i * lh, lineHeight: `${lh}px`, fontFamily: mono, fontSize: s, whiteSpace: 'pre', color: C.text, background: k === 3 && i === 1 && !ghost ? rgba(C.gold, 0.15 * Math.max(lit, S.ease('rewrites', 10, 34))) : undefined}}>{paintRust(l)}</div>)}
      <div style={{position: 'absolute', inset: 0, background: '#000', opacity: shade}} />
      {!ghost && sc > 0.8 ? <div style={{position: 'absolute', left: 0, right: 0, top: -48, textAlign: 'center', fontFamily: FONT, fontSize: 25, fontWeight: 700, color: p.c, opacity: (sc - 0.8) * 5}}>{p.lab}</div> : null}
    </div>;
  };
  let x = lerp(folded, X0, open), xg = X0;
  const parts: React.ReactNode[] = [], ghosts: React.ReactNode[] = [];
  const ghostO = smooth(S.lin('blocks', 20, 46));
  panels.forEach((_, k) => { parts.push(panel(k, x, W[k], false)); x += W[k] * Math.max(0.03, Math.cos(ang(k) * Math.PI / 180)); if (ghostO > 0) ghosts.push(panel(k, xg, W[k], true)); xg += W[k]; });
  return (<>
    <H at={0}>And async fn main, sometimes</H>
    {ghostO > 0 ? <div style={{opacity: ghostO}}>{ghosts}</div> : null}
    {[...parts].reverse()}
    <Illus x={1660} y={236} t="for example" />
    {S.on('extra') ? <Lab x={folded} y={Y0 + PH + 24} s={28} c={C.orange} o={S.ease('extra', 12) * (1 - S.lin('rewrites', 8))}>a macro from the runtime</Lab> : null}
  </>);
};
