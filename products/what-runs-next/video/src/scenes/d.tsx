// Chapter 3, the first four ways: S0301 a building with inside doors; S0302 a signpost in the yard;
// S0303 a quarter turn; S0304 three lamp-keepers' kits.
import React from 'react';
import {C, FONT, MONO, rgba, useS, rnd} from '../kit';
import {Illus} from '../fx';
import {D, MAIN, AMBER, LIGHT, FAULT} from '../palette';
import {V, St, LST, lineOf, nextOf} from '../values';
import {SvgL, Lab, Head, Code, PegBoard, Arm, Stoplight, Tag, ez, lin, win, pulse, lerp, clamp01, steps, easeIO} from '../motifs';
import {useUid, Glow} from '../town';
import {Chip, B} from './a';

const RM: St[] = ['Red', 'Yellow', 'Green'];
const TEAL = {c: MAIN, dk: '#23686c', hi: '#b9eef0'};
/** The state's marker: whichever room it stands in is the current state. */
const Token: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 24}) => <g transform={`translate(${x},${y})`}><ellipse cx={0} cy={r + 6} rx={r} ry={7} fill="#00000050" /><circle r={r} fill="#fff" stroke={AMBER} strokeWidth={8} /></g>;
/** Three rooms side by side, cut away: each has a pull-switch lamp and a clock. */
const Rooms: React.FC<{x: number; y: number; w: number; h: number; lit: Partial<Record<St, number>>; cur?: St | null; clock?: number; hole?: number; holeGlow?: number; brick?: number; door?: number; roof?: boolean; hy?: number; clockDx?: number}> = ({x, y, w, h, lit, cur, clock = 0, hole = 1, holeGlow = 0, brick = 0, door = 0, roof = true, hy = 0.42, clockDx = 0}) => {
  const id = useUid(), W = 3 * w;
  return <g transform={`translate(${x},${y})`}>
    {roof ? <g><path d={`M -46 4 L 70 -84 H ${W - 70} L ${W + 46} 4 Z`} fill="#5a4660" stroke="#2c2233" strokeWidth={5} />{[0, 1, 2].map(r => <path key={r} d={`M ${-20 + r * 30} ${-16 - r * 24} H ${W + 20 - r * 30}`} stroke="#463650" strokeWidth={4} strokeDasharray="26 8" />)}</g> : null}
    <rect x={-16} y={0} width={W + 32} height={h + 16} fill="#6d5c4c" stroke="#33281f" strokeWidth={5} />
    {RM.map((s, i) => { const l = lit[s] || 0, cx = i * w + w / 2; return <g key={s}>
      <defs><radialGradient id={id + i} cx="50%" cy="30%" r="75%"><stop offset="0" stopColor={LIGHT[s]} stopOpacity={0.6} /><stop offset="1" stopColor={LIGHT[s]} stopOpacity={0.05} /></radialGradient></defs>
      <rect x={i * w + 8} y={10} width={w - 16} height={h - 10} fill="#1f2842" />{[1, 2, 3].map(k => <path key={k} d={`M ${i * w + 8 + k * (w - 16) / 4} 10 V ${h}`} stroke="#263150" strokeWidth={4} />)}
      {l > 0 ? <rect x={i * w + 8} y={10} width={w - 16} height={h - 10} fill={`url(#${id}${i})`} opacity={l} /> : null}
      <rect x={i * w + 8} y={h - 16} width={w - 16} height={16} fill="#8a5a37" />
      {cur === s ? <rect x={i * w + 12} y={14} width={w - 24} height={h - 18} fill="none" stroke={AMBER} strokeWidth={5} /> : null}
      <path d={`M ${cx} 10 V ${h * 0.14}`} stroke="#0e1524" strokeWidth={6} />{l > 0 ? <circle cx={cx} cy={h * 0.14 + 40} r={66} fill={LIGHT[s]} opacity={0.25 * l} /> : null}<circle cx={cx} cy={h * 0.14 + 40} r={36} fill="#10172a" /><circle cx={cx} cy={h * 0.14 + 40} r={32} fill={LIGHT[s]} opacity={0.18 + 0.82 * l} /><path d={`M ${cx - 20} ${h * 0.14 + 12} H ${cx + 20} L ${cx + 14} ${h * 0.14 - 4} H ${cx - 14} Z`} fill="#8f9bb8" />
      <text x={cx} y={h - 34} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill={LIGHT[s]}>{s.toLowerCase()}</text>
      {s === 'Yellow' ? <g transform={`translate(${cx + clockDx},${h * 0.58})`}><circle r={46} fill="#f6f0df" stroke="#55648a" strokeWidth={6} />{Array.from({length: 12}, (_, k) => <line key={k} y1={-38} y2={-31} stroke="#3b4356" strokeWidth={3} transform={`rotate(${k * 30})`} />)}{clock > 0 ? <path d={`M 0 0 L 0 -34 A 34 34 0 ${clock * 300 > 180 ? 1 : 0} 1 ${34 * Math.sin(clock * 300 * Math.PI / 180)} ${-34 * Math.cos(clock * 300 * Math.PI / 180)} Z`} fill={AMBER} opacity={0.75} /> : null}<path d="M 0 0 V -30" stroke="#3b4356" strokeWidth={6} strokeLinecap="round" transform={`rotate(${clock * 300})`} /></g> : null}
      {door > 0 ? <g opacity={door}><rect x={cx - 36} y={h - 20 - 0} width={72} height={40} fill="#1f2842" /><path d={`M ${cx - 42} ${h + 18} V ${h - 12} H ${cx + 42} V ${h + 18}`} fill="none" stroke="#c9a06a" strokeWidth={8} /></g> : null}
    </g>; })}
    {[1, 2].map(i => <g key={i}><rect x={i * w - 12} y={6} width={24} height={h} fill="#6d5c4c" stroke="#33281f" strokeWidth={4} />
      {hole > 0 ? <g><ellipse cx={i * w} cy={h * hy} rx={24} ry={44} fill="#1f2842" stroke={holeGlow ? FAULT : '#33281f'} strokeWidth={5 + 4 * holeGlow} />{holeGlow > 0 ? <ellipse cx={i * w} cy={h * hy} rx={48} ry={68} fill={FAULT} opacity={0.35 * holeGlow} /> : null}</g> : null}
      {brick > 0 ? Array.from({length: 8}, (_, k) => { const p = clamp01(brick * 8 - k); return p <= 0 ? null : <rect key={k} x={i * w - 26 + (k % 2) * 27} y={h * hy + 34 - Math.floor(k / 2) * 25 - (1 - p) * 50} width={25} height={22} rx={3} fill={k % 3 ? '#b8705a' : '#cf8a72'} stroke="#5a3226" strokeWidth={2.5} opacity={p} />; }) : null}
    </g>)}
  </g>;
};

// ================================================================ S0301 A building with inside doors
export const S0301: React.FC = () => {
  const S = useS();
  const code = LST('S3.1');
  const L = (n: string, f = 0) => lineOf(code, n, f);
  const rx = 900, ry = 330, rw = 306, rh = 590;
  const ev = V.cells[2][1];
  const reachY = ez(S, 'yel', 16), reachC = ez(S, 'timer', 14, -2);
  const armO = S.on('yel') && !S.on('all') ? 1 : 0;
  const [gx, hx, hyy] = [rx + 2.5 * rw, rx + 2 * rw, ry + rh * 0.42];
  const lampX = rx + 1.5 * rw + 40, lampY = ry + rh * 0.14 + 48, clkX = rx + 1.5 * rw + 48, clkY = ry + rh * 0.58;
  const tx = lerp(lerp(gx + 60, lampX, reachY), clkX, reachC), ty = lerp(lerp(hyy + 60, lampY, reachY), clkY, reachC);
  const st = ez(S, 'set', 18);
  const cur: St = S.on('set', 9) ? ev : 'Green';
  return <>
    <Head>One: start from the state</Head>
    <Code x={100} y={330} w={720} rows={7} s={33} code={code} hl={[
      {at: 'sw', a: 0, c: AMBER}, {at: 'if', a: L('if (event'), c: AMBER}, {at: 'off', a: L('turn off green'), c: LIGHT.Green}, {at: 'yel', a: L('turn on yellow'), c: LIGHT.Yellow},
      {at: 'set', a: L('set state'), c: AMBER}, {at: 'timer', a: L('start timer'), c: LIGHT.Yellow}, {at: 'all', a: 0, b: code.split('\n').length - 1, c: AMBER},
    ]} />
    <SvgL>
      <Rooms x={rx} y={ry} w={rw} h={rh} lit={{Green: 1 - ez(S, 'off', 8), Yellow: ez(S, 'yel', 8, 12)}} cur={S.on('green') ? cur : null} clock={ez(S, 'timer', 18, 10)} holeGlow={ez(S, 'holes', 14) * (0.75 + 0.25 * Math.cos((S.f - S.at('holes')) * 0.2))} />
      {armO ? <Arm x0={gx + 40} y0={hyy + lerp(190, 60, reachC)} x1={tx} y1={ty} via={[lerp(gx - 40, hx, Math.max(reachY, reachC)), hyy + 4]} w={30} {...TEAL} /> : null}
      <Token x={lerp(gx, rx + 1.5 * rw, st)} y={ry + rh - 108 - 60 * Math.sin(Math.PI * st)} />
      {S.on('if') ? <Tag x={lerp(1960, gx - 24, ez(S, 'if', 14))} y={ry - 56 + 0} t="stop" s={34} rot={4} o={1 - lin(S, 'yel', 12)} /> : null}
    </SvgL>
    <Chip x={100} y={760} c={FAULT} s={32} o={ez(S, 'holes', 12)} t={<>each state knows about its <B c={FAULT}>neighbours</B></>} />
    <Illus x={100} y={968} at={0} />
  </>;
};

// ================================================================ S0302 A signpost in the yard
const PostArm: React.FC<{y: number; from: St; to: St; o?: number; glow?: number; flip?: boolean; rot?: number}> = ({y, from, to, o = 1, glow = 0, rot = 0}) => <g transform={`translate(0,${y}) rotate(${rot})`} opacity={o}>
  {glow > 0 ? <rect x={-188} y={-34} width={376} height={68} rx={16} fill={AMBER} opacity={0.35 * glow} /> : null}
  <path d="M -160 -24 H 140 L 172 0 L 140 24 H -160 Z" fill="#c9a06a" stroke="#5d3b24" strokeWidth={4} strokeLinejoin="round" /><circle cx={0} cy={0} r={0} fill="#5d3b24" />
  <text x={-90} y={10} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill="#1c1208">{from.toLowerCase()}</text><path d="M -26 0 H 14" stroke="#1c1208" strokeWidth={5} /><polygon points="26,0 8,-10 8,10" fill="#1c1208" /><text x={82} y={10} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill="#1c1208">{to.toLowerCase()}</text>
</g>;
export const S0302: React.FC = () => {
  const S = useS();
  const g = V.hidden.green, nx = V.hidden.next;
  const rx = 870, ry = 250, rw = 310, rh = 300, yard = ry + rh + 18;
  const cx = (i: number) => rx + (i + 0.5) * rw;
  const px = cx(1) + 0, py = 930;
  // token: green -> signpost -> yellow -> signpost -> red
  const stop = {x: px + 250, y: 800};
  const stop2 = {x: px - 250, y: 800};
  const k1 = ez(S, 'call', 22), k2 = ez(S, 'only', 22), k3 = ez(S, 'one', 20), k4 = ez(S, 'one', 20, 34);
  const pos = [[cx(2), ry + rh - 100], [stop.x, stop.y], [cx(1) + 0, ry + rh - 100], [stop2.x, stop2.y], [cx(0), ry + rh - 100]];
  const path = [k1, k2, k3, k4];
  let tx = pos[0][0], ty = pos[0][1];
  path.forEach((k, i) => { tx = lerp(tx, pos[i + 1][0], k); ty = lerp(ty, pos[i + 1][1], k); });
  const cur: St | null = k4 > 0.6 ? 'Red' : k3 > 0.3 ? null : k2 > 0.6 ? V.signpost.Green : k1 > 0.3 ? null : 'Green';
  const lit = {Green: 1 - ez(S, 'call', 8), Yellow: ez(S, 'only', 8, 16) * (1 - ez(S, 'one', 8)), Red: ez(S, 'one', 8, 48)};
  const dep = win(S, 'hide', 'hide', 10, 0, 54);
  const drop = S.on('hide', 44) ? S.lin('hide', 20, 44) : 0;
  return <>
    <Head>Two: hide the transitions</Head>
    <Code x={100} y={212} w={660} rows={6} s={27} code={g} hl={[{at: 'call', a: lineOf(g, 'call next'), c: AMBER, until: 'indep'}]} />
    <Code x={100} y={474} w={660} rows={12} s={25.5} at="next" code={nx} hl={[{at: 'next', a: lineOf(nx, 'case (green'), b: lineOf(nx, 'case (green') + 2, c: AMBER}, {at: 'one', a: lineOf(nx, 'case (yellow'), b: lineOf(nx, 'case (yellow') + 2, c: AMBER}, {at: 'indep', a: 0, b: 11, c: AMBER}]} />
    <SvgL>
      <path d={`M ${rx - 40} ${yard} H ${rx + 3 * rw + 20} L ${rx + 3 * rw + 60} 1010 H ${rx - 60} Z`} fill="#3a3f46" />{Array.from({length: 40}, (_, k) => <ellipse key={k} cx={rx - 20 + rnd('yd' + k) * 960} cy={yard + 20 + rnd('ye' + k) * 400} rx={24} ry={10} fill={k % 2 ? '#454b54' : '#31363d'} />)}
      <Glow x={px} y={760} r={420} a={0.28} />
      <Rooms x={rx} y={ry} w={rw} h={rh} lit={lit} cur={cur} hole={1} brick={ez(S, 'out', 30)} door={ez(S, 'out', 16, 22)} roof={false} hy={0.5} clockDx={-88} />
      {/* one signpost for everybody */}
      <g transform={`translate(${px},0)`} opacity={ez(S, 'out', 16, 30)}><ellipse cx={0} cy={py + 4} rx={70} ry={13} fill="#00000060" /><rect x={-12} y={640} width={24} height={py - 640} fill="#5d3b24" /><rect x={-12} y={640} width={8} height={py - 640} fill="#8a5a37" /><circle cx={0} cy={636} r={17} fill="#8a5a37" />
        {V.order.map((s, i) => <PostArm key={s} y={690 + i * 66} from={s} to={V.signpost[s]} glow={i === 0 ? win(S, 'next', 'only', 10) : i === 1 ? win(S, 'one', 'one', 10, 12, 36) : 0} />)}
        {dep > 0 ? <g transform={`translate(14,${300 * drop * drop}) rotate(${drop * 24} 318 690)`} opacity={dep}><path d="M 196 660 H 440 L 474 690 L 440 720 H 196 L 162 690 Z" fill="#8f86a8" stroke="#2c2740" strokeWidth={4} /><text x={318} y={701} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill="#141022">it depends…</text></g> : null}
      </g>
      <Token x={tx} y={ty} r={22} />
    </SvgL>
    <Illus x={1660} y={968} at={0} />
  </>;
};

// ================================================================ S0303 A quarter turn
export const S0303: React.FC = () => {
  const S = useS();
  const code = LST('S3.3');
  const turn = S.on('turn') ? easeIO(S.lin('turn', 40)) : 0;
  const bx = 1330, by = 560, u = 166, H = 1.66 * u;
  const sel: [number, number] | null = S.on('green') && !S.on('house') ? [2, 1] : null;
  const rowGlow = win(S, 'stop', 'house', 12);
  const slide = ez(S, 'row', 24), gap = ez(S, 'house', 14);
  return <>
    <Head>Three: start from the event</Head>
    <Code x={100} y={330} w={760} rows={6} s={36} code={code} hl={[{at: 'event', a: 0, c: AMBER}, {at: 'green', a: 1, b: 3, c: LIGHT.Green}, {at: 'else', a: lineOf(code, '// else'), c: C.dim}, {at: 'house', a: 0, b: 6, c: AMBER}]} />
    <SvgL>
      <PegBoard x={bx} y={by} u={u} turn={turn} fs={36} sel={sel} stayDim={rowGlow} />
      {turn >= 1 && rowGlow > 0 ? <rect x={bx - H + 4} y={by - u / 2} width={2 * H - 8} height={u} rx={16} fill={rgba(AMBER, 0.14)} stroke={AMBER} strokeWidth={5} opacity={rowGlow} /> : null}
      {/* housekeeping: a gap at the bottom edge, then a row of its own */}
      {gap > 0 ? <rect x={bx - H} y={by + H + 18} width={2 * H} height={122} rx={20} fill={rgba(AMBER, 0.06)} stroke={AMBER} strokeWidth={4} strokeDasharray="16 12" opacity={gap * (1 - slide)} /> : null}
      {slide > 0 ? <g transform={`translate(${(1 - slide) * 700},0)`} opacity={Math.min(1, slide * 2)}>
        <rect x={bx - H} y={by + H + 18} width={2 * H} height={122} rx={20} fill="#7b5233" stroke="#a9764b" strokeWidth={5} /><path d={`M ${bx - H + 16} ${by + H + 60} Q ${bx} ${by + H + 50} ${bx + H - 16} ${by + H + 64}`} stroke="#6a4429" strokeWidth={3} fill="none" />
        {[-1, 0, 1].map(k => <g key={k} transform={`translate(${bx + k * u},${by + H + 79})`}><circle r={u * 0.29 + 5} fill="#3f2716" stroke="#54341d" strokeWidth={4} /><circle r={u * 0.28} fill={AMBER} opacity={0.9} /><path d="M 0 0 V -26 M 0 0 L 16 10" stroke="#3a2a10" strokeWidth={6} strokeLinecap="round" /><circle r={33} fill="none" stroke="#3a2a10" strokeWidth={4} opacity={0.6} /></g>)}
        <text x={bx + H + 22} y={by + H + 92} fontFamily={MONO} fontWeight={700} fontSize={36} fill={AMBER}>tick</text>
      </g> : null}
    </SvgL>
    <Chip x={100} y={762} c={AMBER} s={32} o={ez(S, 'house', 12)} t={<><B c={AMBER}>housekeeping:</B> regular checks, like yellow’s timeout</>} />
    <Illus x={100} y={968} at={0} />
  </>;
};

// ================================================================ S0304 Three lamp-keepers' kits
const TOOLS = ['Enter', 'Exit', 'EventGo', 'EventStop', 'Housekeeping'];
const Tool: React.FC<{k: number; rot?: number; c: string}> = ({k, rot = 0, c}) => <g transform={`rotate(${rot})`} stroke="#1c2335" strokeWidth={3.5} strokeLinejoin="round">
  {k === 0 ? <g><rect x={-6} y={-4} width={12} height={34} rx={4} fill="#8a5a37" /><circle cx={0} cy={-14} r={18} fill={c} /><path d="M -7 -14 L -1 -6 L 9 -22" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" /></g>
    : k === 1 ? <g><rect x={-5} y={-32} width={10} height={40} rx={4} fill="#8a5a37" /><path d="M -22 30 L -12 4 H 12 L 22 30 Z" fill="#8f9bb8" /></g>
    : k === 2 ? <g><path d="M -26 -10 H 4 V -26 L 30 0 L 4 26 V 10 H -26 Z" fill="#cdd6e8" /></g>
    : k === 3 ? <g><path d="M -12 -28 H 12 L 28 -12 V 12 L 12 28 H -12 L -28 12 V -12 Z" fill="#cdd6e8" /><rect x={-16} y={-5} width={32} height={10} fill="#1c2335" stroke="none" /></g>
    : <g><rect x={-4} y={-34} width={8} height={40} rx={3} fill="#8a5a37" /><path d="M -18 4 H 18 L 24 32 H -24 Z" fill="#d9b15a" /><path d="M -10 10 V 30 M 0 10 V 30 M 10 10 V 30" /></g>}
</g>;
const BW = 420, BH = 560;
const ToolBox: React.FC<{x: number; y: number; s?: number; st: St; glow?: number[]; turn?: number[]; o?: number; open?: number}> = ({x, y, s = 1, st, glow = [], turn = [], o = 1, open = 1}) => o <= 0 ? null : <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
  <ellipse cx={0} cy={BH + 8} rx={BW / 2 + 10} ry={14} fill="#00000050" />
  <path d={`M -70 -6 V -46 Q -70 -66 -50 -66 H 50 Q 70 -66 70 -46 V -6`} fill="none" stroke="#aab6d2" strokeWidth={16} /><rect x={-BW / 2} y={-14} width={BW} height={BH + 14} rx={20} fill={LIGHT[st]} stroke="#141a2a" strokeWidth={5} /><rect x={-BW / 2 + 16} y={52} width={BW - 32} height={BH - 70} rx={10} fill="#1b2338" />
  <text x={0} y={34} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={40} fill="#141a2a">{st.toLowerCase()}</text>
  {TOOLS.map((t, k) => { const yy = 62 + k * 96, gl = glow[k] || 0; return <g key={t} transform={`translate(${-BW / 2 + 26},${yy})`}>
    <rect x={0} y={0} width={BW - 52} height={86} rx={10} fill={gl > 0 ? rgba(AMBER, 0.12 + 0.2 * gl) : '#253049'} stroke={gl > 0.1 ? AMBER : '#3a4769'} strokeWidth={gl > 0.1 ? 5 : 3} />
    <g transform="translate(52,43)"><Tool k={k} c={LIGHT[st]} rot={turn[k] || 0} /></g>
    <text x={106} y={54} fontFamily={MONO} fontWeight={700} fontSize={32} fill={C.text}>{t}</text></g>; })}
  {open < 1 ? <g transform={`translate(0,52) scale(1,${1 - open})`}><rect x={-BW / 2 + 12} y={-4} width={BW - 24} height={BH - 60} rx={10} fill={LIGHT[st]} stroke="#141a2a" strokeWidth={5} /><rect x={-34} y={40} width={68} height={50} rx={8} fill="#aab6d2" stroke="#141a2a" strokeWidth={4} /><path d={`M ${-BW / 2 + 40} 140 H ${BW / 2 - 40} M ${-BW / 2 + 40} 400 H ${BW / 2 - 40}`} stroke="#00000030" strokeWidth={8} /></g> : null}
</g>;
export const S0304: React.FC = () => {
  const S = useS();
  const keys = ['enter', 'exit', 'go', 'stop', 'house'];
  const ends = ['exit', 'go', 'stop', 'house', 'ctx'];
  const lit = keys.map((k, i) => win(S, k, ends[i], 8));
  const ctx = ez(S, 'ctx', 30), swap = S.on('pick') ? easeIO(S.lin('pick', 28)) : 0;
  const to = nextOf('Green', 'stop');
  const FR = {x: 1080, y: 320};
  const home: Record<St, [number, number, number]> = {Red: [330, 330, 1], Yellow: [960, 330, 1], Green: [1590, 330, 1]};
  const wait: Record<St, [number, number, number]> = {Red: [230, 520, 0.62], Yellow: [530, 520, 0.62], Green: [FR.x, FR.y + 24, 1]};
  const call = S.on('pass') ? easeIO(S.lin('pass', 26)) : 0;
  const landed = S.on('pass', 24), tGlow = landed ? 1 - lin(S, 'cexit', 8) : 0;
  const exT = S.on('cexit') ? S.ease('cexit', 22) : 0, enT = S.on('center') ? S.ease('center', 22) : 0;
  const lamp: Partial<Record<St, number>> = {Green: 1 - ez(S, 'cexit', 8, 10), Yellow: ez(S, 'center', 8, 10)};
  const place = (s: St): [number, number, number] => {
    const [a, b] = [home[s], wait[s]]; let p = [0, 1, 2].map(i => lerp(a[i], b[i], ctx)) as [number, number, number];
    if (s === 'Green') p = [lerp(p[0], wait.Yellow[0], swap), lerp(p[1], wait.Yellow[1], swap) - 60 * Math.sin(Math.PI * swap), lerp(p[2], 0.62, swap)];
    if (s === to) p = [lerp(p[0], wait.Green[0], swap), lerp(p[1], wait.Green[1], swap) + 40 * Math.sin(Math.PI * swap), lerp(p[2], 1, swap)];
    return p;
  };
  return <>
    <Head>Four: make each state an object</Head>
    <SvgL>
      {ctx > 0 ? <g opacity={ctx}><rect x={FR.x - 260} y={FR.y - 74} width={520} height={730} rx={26} fill={rgba(AMBER, 0.07)} stroke={AMBER} strokeWidth={7} /></g> : null}
      {(['Red', 'Yellow', 'Green'] as St[]).map(s => { const [x, y, k] = place(s);
        const isCur = swap < 0.5 ? s === 'Green' : s === to;
        const gl = ctx > 0.5 ? [isCur && s === to ? win(S, 'center', 'gone', 6) : 0, isCur && s === 'Green' ? win(S, 'cexit', 'pick', 6) : 0, 0, isCur && s === 'Green' ? tGlow : 0, 0] : lit;
        return <ToolBox key={s} x={x} y={y} s={k} st={s} glow={gl} turn={ctx > 0.5 ? [isCur && s === to ? 360 * enT : 0, isCur && s === 'Green' ? 360 * exT : 0, 0, 0, 0] : keys.map((q, i) => 14 * pulse(S, q, 20))} open={S.on('obj') ? easeIO(S.lin('obj', 16, ['Red', 'Yellow', 'Green'].indexOf(s) * 6)) : 0} />; })}
      {ctx > 0 ? <g opacity={ctx}><rect x={FR.x - 130} y={FR.y - 100} width={260} height={54} rx={12} fill={AMBER} /><text x={FR.x} y={FR.y - 62} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={36} fill="#141a2a">context</text>
        <Stoplight x={1630} y={330} s={1.35} lit={lamp} name={swap < 0.5 ? 'green' : to.toLowerCase()} /></g> : null}
      {call > 0 && !S.on('cexit', 10) ? <Tag x={FR.x + 60 + 60 * call} y={lerp(190, FR.y + 24 + 62 + 3 * 96 + 43, call)} t="stop" s={36} rot={4} o={1 - lin(S, 'cexit', 8)} /> : null}
    </SvgL>
    <Lab x={110} y={258} s={32} wt={600} w={640} o={ctx}>the <B c={AMBER}>context</B> holds the current state, and passes each call along</Lab>
    {S.on('gone') ? <div style={{position: 'absolute', left: 110, top: 392, fontFamily: MONO, fontSize: 40, fontWeight: 700, color: C.dim, opacity: ez(S, 'gone', 8) * 0.95}}>switch (state)<div style={{position: 'absolute', left: -8, top: 24, height: 6, borderRadius: 3, background: FAULT, width: `${108 * lin(S, 'gone', 10, 4)}%`}} /></div> : null}
    <Illus x={100} y={968} at={0} />
  </>;
};
