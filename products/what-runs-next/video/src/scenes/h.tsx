// Chapter 5, the rest: S0506 the town clock; S0507 shops with letter slots; S0508 inside one shop; S0509 six small streets.
import React from 'react';
import {C, FONT, MONO, rgba, useS, rnd} from '../kit';
import {Illus} from '../fx';
import {D, IRQ, MAIN, AMBER, FAULT, LIGHT} from '../palette';
import {V, PSE, lineOf, St} from '../values';
import {SvgL, Head, Panel, Arm, Code, ez, lin, win, pulse, lerp, clamp01, easeIO, steps, KK, SS} from '../motifs';
import {House, HOUSES, StreetBack, StreetGround, Night, Lantern, Stars, Fade, TopFade, Glow, Bowl, Gate, Tree, StreetLamp, lampHead, RingTown, RING_A, ringAng, ringPt, Bench, VioletWindow, useUid} from '../town';
import {Chip, B} from './a';
import {lane, Letter, LampOn, GroundTile, SG} from './g';

// ================================================================ S0506 The town clock
const TC: Record<string, string> = {A: MAIN, B: '#8fb0de', C: '#e79ac0'};
const SCH = V.sched, FACE = SCH.face;
export const S0506: React.FC = () => {
  const S = useS();
  const code = PSE('S5.6');
  const t = lane(S.f, [[S.at('tick'), 0], [S.at('due'), 100], [S.at('rtc'), 206], [S.at('rtc', 96), 262], [S.at('btb', -4), 400], [S.at('give', -8), 505.5]]);
  const cx = 474, cy = 640, R = 262;
  const ang = (ms: number) => (ms % FACE) / FACE * 360;
  const P = (ms: number, r: number) => ({x: cx + r * Math.sin(ang(ms) * Math.PI / 180), y: cy - r * Math.cos(ang(ms) * Math.PI / 180)});
  // each peg sits at its task's next time, and jumps when that task is called
  const next = (n: string) => { const p = SCH.tasks.find(q => q.name === n)!.period; const runs = SCH.runs.filter(r => r[0] === n && t >= r[1]); const last = runs[runs.length - 1]; const from = last ? last[3] : p, to = last ? last[3] + p : p; const j = last ? clamp01((t - last[1]) / 14) : 1; return last ? lerp(from, to, easeIO(j)) : from; };
  const running = SCH.runs.find(r => t >= r[1] && t < r[2]);
  // the rails: 1 px a ms, then pushed in on the last three runs
  const z = ez(S, 'btb', 26, -10), k = lerp(0.92, 3.5, z), T0 = lerp(60, 396, z), ry = 560, Y = (ms: number) => ry + (ms - T0) * k;
  const LX: Record<string, number> = {A: 1000, B: 1130, C: 1260};
  const id = useUid();
  const sum = SCH.tasks.map(q => q.ms), tot = sum.reduce((a, b) => a + b, 0);
  const lev = (d: number) => clamp01(1 - (t - 400) / d);
  const pre = ez(S, 'pre', 18);
  return <>
    <SvgL>
      <StreetBack horizon={760} px={-40} />
      <path d={`M 84 1100 V 330 H 120 V 296 H 828 V 330 H 864 V 1100 Z`} fill="#b3a48c" />{Array.from({length: 16}, (_, r) => Array.from({length: 8}, (_, c) => <rect key={r + '-' + c} x={96 + c * 96 + (r % 2 ? 0 : 24)} y={346 + r * 46} width={88} height={38} rx={4} fill={rnd('ck' + r + c) > 0.5 ? '#bfb098' : '#a89a83'} />))}
      <path d="M 60 340 H 888 L 864 296 H 84 Z" fill="#6a5a6e" />
      <Night lights={[{x: cx, y: cy, r: 620, ry: 540, a: 0.75, cool: true}]} /><Stars h={320} />
      <rect x={900} y={-60} width={1100} height={1220} fill={C.bg} opacity={0.9} />
      <Fade from={960} to={1060} /><TopFade h={170} />
      <Glow x={cx} y={cy} r={560} a={0.35} />
      <circle cx={cx} cy={cy} r={R + 24} fill="#3b4356" stroke="#1c2130" strokeWidth={6} /><circle cx={cx} cy={cy} r={R} fill="#f7efd8" />
      {Array.from({length: 40}, (_, i) => { const a = P(i * 10, R - 10), b = P(i * 10, R - (i % 10 === 0 ? 40 : 24)); return <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#3b4356" strokeWidth={i % 10 === 0 ? 9 : 4} />; })}
      {[0, 100, 200, 300].map(m => { const q = P(m, R - 92); return <text key={m} x={q.x} y={q.y + 13} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={36} fill="#2a2f3d">{m || FACE}</text>; })}
      <text x={cx} y={cy + 82} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} fill="#6b6453">ms</text>
      <g transform={`rotate(${t / FACE * 360} ${cx} ${cy})`}><path d={`M ${cx - 9} ${cy + 46} L ${cx - 5} ${cy - R + 26} L ${cx} ${cy - R + 8} L ${cx + 5} ${cy - R + 26} L ${cx + 9} ${cy + 46} Z`} fill="#b0473f" /></g><circle cx={cx} cy={cy} r={17} fill="#3b4356" />
      {/* one movable peg for each task, at its next time */}
      {SCH.tasks.map((q, i) => { const n = next(q.name), on = running && running[0] === q.name, r = R + 34 + i * 46; const a = P(n, R + 4), b = P(n, r); return <g key={q.name} opacity={ez(S, 'list', 12, i * 6)}>
        <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={TC[q.name]} strokeWidth={9} strokeLinecap="round" /><circle cx={b.x} cy={b.y} r={on ? 35 : 30} fill={TC[q.name]} stroke={on ? '#fff' : '#1c2130'} strokeWidth={5} /><text x={b.x} y={b.y + 12} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill="#0e1524">{q.name}</text></g>; })}
      {/* the rails */}
      {S.on('list') ? <g opacity={ez(S, 'list', 14)}>
        <defs><clipPath id={id}><rect x={900} y={ry - 4} width={460} height={430} /></clipPath></defs>
        {SCH.tasks.map(q => <g key={q.name}><text x={LX[q.name]} y={ry - 58} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill={TC[q.name]}>{q.name}</text><text x={LX[q.name]} y={ry - 24} textAnchor="middle" fontFamily={FONT} fontWeight={600} fontSize={24} fill={C.dim}>every {q.period}</text><path d={`M ${LX[q.name]} ${ry} V ${ry + 424}`} stroke={rgba(TC[q.name], 0.4)} strokeWidth={4} strokeDasharray="2 12" strokeLinecap="round" /></g>)}
        <g clipPath={`url(#${id})`}>
          {SCH.runs.map((r, i) => t <= r[1] ? null : <g key={i}><rect x={LX[r[0]] - 40} y={Y(r[1])} width={80} height={Math.max(3, (Math.min(t, r[2]) - r[1]) * k - 2)} rx={5} fill={TC[r[0]]} />{z > 0.9 && t >= r[2] ? <text x={LX[r[0]]} y={Y((r[1] + r[2]) / 2) + 12} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={34} fill="#0e1524">{r[2] - r[1]}</text> : null}</g>)}
          {/* an interrupt may break into a task; another task may not */}
          {t > 236 ? <g opacity={1 - z}><rect x={LX.B - 78} y={Y(236)} width={156} height={9} rx={4} fill={IRQ} /><text x={LX.B + 88} y={Y(236) + 14} fontFamily={FONT} fontWeight={800} fontSize={26} fill="#cbb8ff">interrupt</text></g> : null}
          <path d={`M 940 ${Y(t)} H 1330`} stroke="#fff" strokeWidth={3} opacity={0.6} />
        </g></g> : null}
      {/* two dogs' bowls against the worst case */}
      {S.on('btb') && pre < 1 ? <g opacity={ez(S, 'btb', 14) * (1 - pre)}>
        {SCH.dogs.map((d, i) => { const l = lev(d), bx = 1600, by = [770, 976][i], dead = l <= 0; return <g key={d}><Bowl x={bx - 70} y={by} s={1.15} level={l} /><text x={bx + 62} y={by - 48} fontFamily={MONO} fontWeight={700} fontSize={38} fill={C.text}>{d} ms</text><text x={bx + 62} y={by - 8} fontFamily={FONT} fontWeight={800} fontSize={30} fill={dead ? FAULT : MAIN}>{dead ? 'bites' : S.on('give') ? 'enough' : ''}</text>{i === 1 && S.on('give') ? <rect x={bx - 190} y={by - 118} width={400} height={146} rx={18} fill="none" stroke={MAIN} strokeWidth={5} opacity={ez(S, 'give', 12)} /> : null}</g>; })}
      </g> : null}
      {/* what a bigger system can do, and this one can't */}
      {pre > 0 ? <g opacity={pre}>
        <rect x={1392} y={470} width={428} height={526} rx={18} fill="#131b30" stroke={C.line} strokeWidth={3} />
        <text x={1606} y={524} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={36} fill={AMBER}>preemptive</text>
        {[[1510, 'less', C.dim], [1706, 'more', C.dim]].map(([x, w], i) => <g key={i}><text x={x as number} y={566} textAnchor="middle" fontFamily={FONT} fontWeight={600} fontSize={25} fill={C.dim}>{w as string}</text><text x={x as number} y={594} textAnchor="middle" fontFamily={FONT} fontWeight={600} fontSize={25} fill={C.dim}>important</text><path d={`M ${x} 612 V 930`} stroke={rgba('#9aa6bf', 0.4)} strokeWidth={4} strokeDasharray="2 12" strokeLinecap="round" /></g>)}
        {(() => { const q = lin(S, 'pre', 120, 24); const a = clamp01(q / 0.35), b = clamp01((q - 0.35) / 0.3), c = clamp01((q - 0.65) / 0.35); return <g><rect x={1466} y={620} width={88} height={108 * a} rx={6} fill={TC.C} /><rect x={1662} y={732} width={88} height={76 * b} rx={6} fill={MAIN} /><rect x={1466} y={812} width={88} height={108 * c} rx={6} fill={TC.C} />{b > 0 ? <path d="M 1560 730 H 1640" stroke={MAIN} strokeWidth={6} markerEnd="" /> : null}{b > 0 ? <polygon points="0,0 -18,-12 -18,12" fill={MAIN} transform="translate(1658,730)" /> : null}{c > 0 ? <g><path d="M 1656 810 H 1576" stroke={MAIN} strokeWidth={6} /><polygon points="0,0 18,-12 18,12" fill={MAIN} transform="translate(1558,810)" /></g> : null}</g>; })()}
        <text x={1606} y={970} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={27} fill={C.text} opacity={lin(S, 'pre', 14, 150)}>this one can’t, and is fine</text>
      </g> : null}
    </SvgL>
    <Head>A very small scheduler</Head>
    <Code x={930} y={184} w={500} rows={4} s={33} code={code} hl={[{at: 'list', a: 0}, {at: 'due', a: 1, b: 2}, {at: 'due', d: 54, a: 3}, {at: 'rtc', a: 2}, {at: 'btb', a: 0, b: 3, c: FAULT}, {at: 'pre', a: 2}]} />
    <Chip x={1462} y={184} c={MAIN} s={32} o={ez(S, 'rtc', 12)} t={<B c={MAIN}>run to completion</B>} />
    {S.on('btb') && pre < 1 ? <div style={{position: 'absolute', left: 1392, top: 500, width: 428, textAlign: 'center', opacity: ez(S, 'btb', 12, 6) * (1 - pre), fontFamily: MONO, fontWeight: 700, fontSize: 38, color: C.text, lineHeight: 1.35}}>{sum.join(' + ')}<br /><span style={{color: FAULT}}>= {tot} ms</span></div> : null}
    <Illus x={100} y={984} at={0} /><Illus x={940} y={990} t="for example" at="list" />
  </>;
};

// ================================================================ S0507 Shops with letter slots
const SX = [40, 640, 1290], SH = [0, 3, 5], SNAME = ['LED task', 'data task', 'output task'], SS1 = 1.28, SY = 790;
const slotAt = (i: number) => { const d = SX[i] + HOUSES[SH[i]].doorX * SS1; return {x: d, y: SY - 96}; };
const shopWin = (i: number) => [{x: SX[0] + 186 * SS1, y: SY - 172 * SS1, w: 70 * SS1, h: 92 * SS1}, {x: SX[1] + 196 * SS1, y: SY - 146 * SS1, w: 92 * SS1, h: 88 * SS1}, {x: SX[2] + 26 * SS1, y: SY - 158 * SS1, w: 168 * SS1, h: 112 * SS1}][i];
export const S0507: React.FC = () => {
  const S = useS();
  const rise = easeIO(lin(S, 'show', 44, -4));
  const A = (k: KK, d = 0) => S.at(k, d);
  // letters: [from, to, start, end]; from -1 is the interrupt's hand
  const at = [A('msg', 4), A('irq', 10), A('post', 4)];
  const worked: [number, number, number][] = [[0, A('msg', 26), A('msg', 62)], [1, A('handle'), A('post', 6)], [2, A('post', 34), A('post', 84)]];
  const lit = (i: number) => worked.some(([h, a, b]) => h === i && S.f >= a && S.f < b) ? 1 : 0;
  const queue = [win(S, 'msg', 'msg', 4, 18, 28), win(S, 'irq', 'handle', 4, 24, 0), win(S, 'post', 'post', 4, 28, 36)];
  const armP = (a: number) => clamp01((S.f - (a - 12)) / 16) * (1 - clamp01((S.f - (a + 14)) / 14));
  const fly = (i: number, a: number, dur: number, x0: number, y0: number) => { const q = slotAt(i), p = clamp01((S.f - a) / dur); return p > 0 && p < 1 ? <Letter x={lerp(x0, q.x, easeIO(p))} y={lerp(y0, q.y, easeIO(p)) - 190 * Math.sin(Math.PI * p)} s={1.1} rot={lerp(0, 360, p)} /> : null; };
  // the view from above: letters go from house to house by themselves
  const hop = (i: number) => { const p = ringAng(RING_A[i], 20, 0); return {x: p.x, y: p.y - 60}; };
  const routes = [[0, 1], [4, 3], [3, 5], [1, 2], [2, 4], [5, 0]];
  const step = S.on('show', 30) ? (S.f - S.at('show', 30)) / 34 : 0, ri = Math.floor(step) % routes.length, rp = step - Math.floor(step);
  const g0 = ringPt(0), call = win(S, 'call', 'call', 10, 0, 60);
  const flow = (t: string, x: number, y: number, parts: [string, string, number][], o: number) => <div key={t} style={{position: 'absolute', left: x, top: y, opacity: o, display: 'flex', alignItems: 'center', gap: 14, fontFamily: FONT, fontWeight: 700, fontSize: 30, color: C.text, whiteSpace: 'nowrap', background: 'rgba(14,21,36,0.92)', border: `2px solid ${C.line}`, borderRadius: 14, padding: '10px 20px'}}>{parts.map(([w, c, on], i) => <React.Fragment key={i}>{i ? <span style={{color: C.dim}}>→</span> : null}<span style={w === 'queue' ? {border: `2.5px solid ${on ? AMBER : C.dim}`, borderRadius: 8, padding: '2px 14px', color: on ? AMBER : C.dim, background: on ? rgba(AMBER, 0.15) : undefined} : {color: on ? c : C.text}}>{w}</span></React.Fragment>)}</div>;
  return <>
    <SvgL>
      {rise < 1 ? <g>
        <g transform={`translate(${960 * rise * 0.16},${560 * rise * 0.16}) scale(${1 - 0.16 * rise})`}>
          <StreetBack horizon={640} />
          {[[420, 220], [1060, 240], [1690, 230]].map(([x, w], k) => <g key={k}><rect x={x} y={SY - 170} width={w} height={170} fill="#a0704f" />{Array.from({length: 20}, (_, j) => <rect key={j} x={x + (j % 5) * w / 5 + 2} y={SY - 166 + Math.floor(j / 5) * 42} width={w / 5 - 5} height={36} rx={3} fill={(j + k) % 3 ? '#b27f5c' : '#96654a'} />)}<rect x={x} y={SY - 186} width={w} height={20} fill={D.stone} /></g>)}
          <Tree x={540} y={SY} s={1.5} /><Tree x={1180} y={SY} s={1.6} /><Tree x={1830} y={SY} s={1.6} />
          {SH.map((h, i) => <House key={i} i={h} x={SX[i]} y={SY} s={SS1} noSign />)}
          <StreetGround y={SY} />
        </g>
        <Night lights={[...SH.map((_, i) => ({x: shopWin(i).x + shopWin(i).w / 2, y: shopWin(i).y + shopWin(i).h / 2, r: 420, ry: 340, a: lit(i) * (1 - rise)})), {x: 960, y: 800, r: 1300, ry: 330, a: 0.55, cool: true}]} />
        <g opacity={1 - clamp01(rise * 2.4)}>
          {SH.map((_, i) => { const w = shopWin(i), q = slotAt(i), l = lit(i), own = ez(S, 'own', 14, i * 8); return <g key={i}>
            {l ? <rect x={w.x} y={w.y} width={w.w} height={w.h} fill="#ffdf95" /> : <rect x={w.x} y={w.y} width={w.w} height={w.h} fill="#22304c" />}
            {/* a lamp, and the shop's own locked box: its private data */}
            <path d={`M ${w.x + w.w / 2} ${w.y} v 14 l -16 16 h 32 l -16 -16`} stroke={D.iron} strokeWidth={5} fill={l ? '#fff3c9' : '#50607c'} />
            {own > 0 ? <g opacity={own} transform={`translate(${w.x + w.w / 2},${w.y + w.h - 6})`}><path d="M -24 0 V -30 Q -24 -44 0 -44 Q 24 -44 24 -30 V 0 Z" fill="#8a5a37" stroke="#3c2416" strokeWidth={4} /><path d="M -24 -26 H 24" stroke="#3c2416" strokeWidth={4} /><rect x={-6} y={-32} width={12} height={15} rx={2} fill={AMBER} /></g> : null}
            <path d={`M ${w.x} ${w.y} h ${w.w} v ${w.h} h ${-w.w} Z`} fill="none" stroke="#1c2130" strokeWidth={5} />
            <rect x={q.x - 62} y={q.y - 17} width={124} height={34} rx={8} fill="#d9b25c" stroke="#5d3b24" strokeWidth={4} /><rect x={q.x - 46} y={q.y - 5} width={92} height={10} rx={4} fill="#1c1410" />
            {queue[i] > 0 ? <Letter x={q.x} y={q.y - 12} s={0.95} o={queue[i]} rot={-4} /> : null}
            <rect x={q.x - 104} y={SY - 300} width={208} height={54} rx={10} fill="#4b2f1e" stroke="#c99a55" strokeWidth={4} /><text x={q.x} y={SY - 262} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill="#f6ecd2">{SNAME[i]}</text>
          </g>; })}
          {[0, 1].map(i => { const p = armP(at[i]), q = slotAt(i); return p > 0 ? <Arm key={i} x0={q.x + [840, 420][i]} y0={-60} x1={lerp(q.x + [760, 380][i], q.x + 34, p)} y1={lerp(-30, q.y - 26, p)} bend={-60} w={38} grip={S.f < at[i] + 12 ? <Letter x={44} y={0} s={1} rot={90} /> : null} /> : null; })}
          {fly(2, at[2], 28, slotAt(1).x, slotAt(1).y)}
        </g>
      </g> : null}
      {rise > 0.08 ? <g opacity={clamp01((rise - 0.08) / 0.4)}>
        <RingTown labels={['LED', 'data', 'sensor', 'output', 'clock', 'log']} signs={1}><Gate x={g0.x} y={g0.y + 46} s={0.86} /></RingTown>
        <Night lights={[...routes.slice(ri, ri + 1).flatMap(([a, b]) => [{x: hop(a).x, y: hop(a).y, r: 170, a: 1 - rp}, {x: hop(b).x, y: hop(b).y, r: 170, a: rp}]), {x: g0.x + 96, y: g0.y + 40, r: 230, ry: 190, a: 0.6}, {x: 960, y: 690, r: 900, ry: 330, a: 0.5, cool: true}, {x: 960, y: 520, r: 1000, ry: 210, a: 0.5, cool: true}]} />
        <Stars h={250} />
        {S.on('show', 30) ? (() => { const a = hop(routes[ri][0]), b = hop(routes[ri][1]); return <g><path d={`M ${a.x} ${a.y} Q ${(a.x + b.x) / 2} ${Math.min(a.y, b.y) - 60 + 260} ${b.x} ${b.y}`} stroke={AMBER} strokeWidth={4} strokeDasharray="4 12" fill="none" opacity={0.7} /><Letter x={(1 - rp) * (1 - rp) * a.x + 2 * rp * (1 - rp) * (a.x + b.x) / 2 + rp * rp * b.x} y={(1 - rp) * (1 - rp) * a.y + 2 * rp * (1 - rp) * (Math.min(a.y, b.y) + 200) + rp * rp * b.y} s={1} /></g>; })() : null}
        {/* the lantern waits by the gate, a plain idle light, until it's called */}
        <Lantern x={g0.x + 112} y={g0.y + 46} s={0.85} t={S.f} lit={lerp(0.45, 1, call)} halo={lerp(0.35, 1, call)} swing={call * 10 * Math.sin(S.f * 0.5)} />
      </g> : null}
      <Fade from={950} to={1040} /><TopFade h={lerp(270, 190, rise)} />
    </SvgL>
    <Head>Active objects</Head>
    {flow('a', 100, 190, [['timer', IRQ, armP(at[0])], ['queue', '', queue[0]], ['LED task', AMBER, lit(0)]], ez(S, 'msg', 12) * (1 - rise))}
    {flow('b', 100, 900, [['data', IRQ, armP(at[1])], ['queue', '', queue[1]], ['data task', AMBER, lit(1)], ['queue', '', queue[2]], ['output task', AMBER, lit(2)]], ez(S, 'irq', 12) * (1 - rise))}
    <Chip x={100} y={190} c={AMBER} s={34} o={ez(S, 'fw', 12)} t={<><B c={AMBER}>inversion of control:</B> the framework calls you</>} />
    <Illus x={100} y={984} at={0} />
  </>;
};

// ================================================================ S0508 Inside one shop
const HOLES = ['data', 'sent', 'timeout', 'error', 'button', '…'];
const hole = (i: number) => ({x: 640 + (i % 3) * 156, y: 300 + Math.floor(i / 3) * 116});
const Stool: React.FC<{x: number; y: number; o?: number}> = ({x, y, o = 1}) => o <= 0 ? null : <g transform={`translate(${x},${y})`} opacity={o}><ellipse cx={0} cy={4} rx={78} ry={10} fill="#00000040" /><path d="M -48 -92 L -58 0 M 48 -92 L 58 0 M -36 -92 L -24 0 M 36 -92 L 24 0" stroke="#5d3b24" strokeWidth={12} strokeLinecap="round" /><path d="M -54 -44 H 54" stroke="#5d3b24" strokeWidth={8} /><rect x={-66} y={-110} width={132} height={22} rx={9} fill="#a9764b" stroke="#5d3b24" strokeWidth={4} /></g>;
export const S0508: React.FC = () => {
  const S = useS();
  const code = PSE('S5.8');
  const A = (k: KK, d = 0) => S.at(k, d);
  const lift = easeIO(lin(S, 'pump', 34, -24));
  // three messages through the pump: [arrives, taken to the desk, filed, done, which hole]
  const msgs: [number, number, number, number, number][] = [[A('wait', 4), A('sw', -14), A('sw', 14), A('back', -14), 0], [A('only', 110), A('only', 138), A('only', 160), A('only', 206), 4], [A('only', 236), A('only', 264), A('only', 286), A('only', 332), 1], [A('contract', 60), A('contract', 92), A('contract', 116), A('contract', 164), 2], [A('actor', 30), A('actor', 54), A('actor', 74), A('actor', 110), 0]];
  const slot = {x: 178, y: 470}, chairX = 330, floor = 930, deskX = 796, deskY = 700;
  const cur = msgs.find(m => S.f >= m[1] - 8 && S.f < m[3] + 16);
  const atDesk = cur ? ez(S, cur[1] - 8, 16) * (1 - ez(S, cur[3], 16)) : 0;
  const lx = lerp(chairX, 590, atDesk), ly = lerp(floor - 166, deskY - 62, atDesk) - 30 * Math.sin(Math.PI * atDesk);
  const second = 1 - ez(S, 'only', 30, 18);
  const only = win(S, 'only', 'contract', 14);
  const contract = win(S, 'contract', 'actor', 14, 0, 0), smO = ez(S, 'sm', 16);
  const smStep = S.on('sm') ? Math.floor((S.f - A('sm')) / 22) % 3 : 0;
  return <>
    <SvgL>
      <rect x={-80} y={-60} width={2080} height={1220} fill="#141d33" />
      {/* the room, cut open */}
      <rect x={84} y={190} width={1180} height={780} fill="#c8a878" /><path d="M 84 780 H 1264 V 970 H 84 Z" fill="#8a5a37" />{Array.from({length: 9}, (_, k) => <path key={k} d={`M ${84 + k * 148} 780 L ${24 + k * 162} 970`} stroke="#6b4329" strokeWidth={4} />)}<rect x={84} y={766} width={1180} height={16} fill="#6b4329" />
      {Array.from({length: 60}, (_, k) => <circle key={k} cx={120 + (k % 15) * 78 + (Math.floor(k / 15) % 2) * 39} cy={250 + Math.floor(k / 15) * 132} r={7} fill="#b8966a" />)}
      <rect x={84} y={190} width={36} height={780} fill="#9b6a56" /><rect x={1228} y={190} width={36} height={780} fill="#9b6a56" /><rect x={64} y={176} width={1220} height={24} rx={4} fill="#6a5a6e" />
      {/* back of the room: the second chair by its delay sign */}
      <g opacity={1}><rect x={1080} y={560} width={124} height={54} rx={9} fill="#4b2f1e" stroke="#c99a55" strokeWidth={4} opacity={Math.min(1, second * 1.5)} /><text x={1142} y={598} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={32} fill="#f6ecd2" opacity={Math.min(1, second * 1.5)}>delay</text><Stool x={1142 + (1 - second) * 150} y={900 - 20 * Math.sin(Math.PI * second)} o={Math.min(1, second * 1.4)} /></g>
      {/* the rack is the switch */}
      <rect x={552} y={232} width={490} height={250} rx={12} fill="#7b5233" stroke="#4b2f1e" strokeWidth={6} />
      {HOLES.map((h, i) => { const q = hole(i); return <g key={h}><rect x={q.x - 70} y={q.y - 50} width={140} height={100} rx={6} fill="#33210f" stroke="#5a3820" strokeWidth={4} /></g>; })}
      <path d="M 560 720 H 1040 V 744 H 560 Z" fill="#a9764b" stroke="#5d3b24" strokeWidth={4} /><path d="M 586 744 V 930 M 1014 744 V 930" stroke="#5d3b24" strokeWidth={20} /><rect x={840} y={744} width={164} height={90} rx={6} fill="#8a5a37" stroke="#5d3b24" strokeWidth={4} /><circle cx={922} cy={790} r={8} fill={AMBER} />
      <Stool x={chairX} y={floor} />
      {/* slot and the short row of waiting letters */}
      <path d="M 120 520 L 470 596 V 612 L 120 536 Z" fill="#a9764b" stroke="#5d3b24" strokeWidth={4} /><rect x={72} y={slot.y - 20} width={64} height={40} rx={7} fill="#d9b25c" stroke="#5d3b24" strokeWidth={4} /><rect x={84} y={slot.y - 5} width={44} height={10} rx={4} fill="#1c1410" />
      <Night p={0.92} lights={[{x: lx, y: ly, r: 520, ry: 430}, {x: 796, y: 360, r: 420, ry: 260, a: 0.85, cool: true}, {x: chairX, y: 760, r: 280, a: only}, {x: 1142, y: 780, r: 250, a: 0.6 * second, cool: true}]} />
      {HOLES.map((h, i) => { const q = hole(i), on = cur && cur[4] === i && S.f >= cur[2] - 2 && S.f < cur[3]; return <g key={h}>{on ? <rect x={q.x - 72} y={q.y - 52} width={144} height={104} rx={8} fill={rgba(AMBER, 0.28)} stroke={AMBER} strokeWidth={6} /> : contract > 0 ? <rect x={q.x - 72} y={q.y - 52} width={144} height={104} rx={8} fill="none" stroke={MAIN} strokeWidth={4} opacity={contract} /> : null}<rect x={q.x - 64} y={q.y + 8} width={128} height={38} rx={5} fill="#f4ead4" /><text x={q.x} y={q.y + 36} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={27} fill="#2a2f3d">{h}</text></g>; })}
      {msgs.map((m, i) => { const [a, tk, fl, dn, h] = m; if (S.f < a || S.f > dn) return null; const q = hole(h);
        const p0 = ez(S, a, 14), p1 = ez(S, tk, 16), p2 = ez(S, fl, 14), out = lin(S, dn - 12, 12);
        const row = {x: lerp(96, 330, p0), y: lerp(slot.y, 536, p0)}, dk = {x: 800, y: 690};
        const x = lerp(lerp(row.x, dk.x, p1), q.x, p2), y = lerp(lerp(row.y, dk.y, p1) - 60 * Math.sin(Math.PI * p1), q.y - 18, p2);
        return <Letter key={i} x={x} y={y} s={1.1 - 0.3 * p2} rot={lerp(12, 0, p1)} o={1 - out} />; })}
      <Lantern x={lx} y={ly} s={1.05} t={S.f} swing={atDesk > 0 && atDesk < 1 ? 8 * Math.sin(S.f * 0.3) : 0} />
      {only > 0 ? <g opacity={only}><path d={`M 252 600 L 208 ${floor + 8} H 452 L 408 600 Z`} fill="#ffe3a0" opacity={0.16} /><ellipse cx={chairX} cy={floor + 6} rx={120} ry={20} fill="none" stroke={AMBER} strokeWidth={6} /></g> : null}
      {/* inside, usually a state machine */}
      {smO > 0 ? <g opacity={smO}><rect x={1066} y={560} width={150} height={140} rx={12} fill="#f4ead4" stroke="#8a744e" strokeWidth={4} />{[0, 1, 2].map(i => { const a = (-90 + i * 120) * Math.PI / 180, b = (-90 + (i + 1) * 120) * Math.PI / 180, c = [1141, 638], r = 42; const x0 = c[0] + r * Math.cos(a), y0 = c[1] + r * Math.sin(a), x1 = c[0] + r * Math.cos(b), y1 = c[1] + r * Math.sin(b); return <g key={i}><line x1={x0} y1={y0} x2={x1} y2={y1} stroke="#2a2f3d" strokeWidth={4} /><circle cx={x0} cy={y0} r={16} fill={smStep === i ? AMBER : '#fff'} stroke="#2a2f3d" strokeWidth={4} /></g>; })}</g> : null}
      {/* the front of the shop, lifting away */}
      {lift < 1 ? <g transform={`translate(0,${-lift * 900})`} opacity={1 - clamp01((lift - 0.6) * 2.5)}>
        <rect x={64} y={176} width={1220} height={800} fill="#4b3f3a" /><rect x={64} y={176} width={1220} height={70} fill="#6b4a3a" /><path d="M 64 246 H 1284 L 1320 330 H 28 Z" fill="#8f8168" />{Array.from({length: 7}, (_, k) => <path key={k} d={`M ${90 + k * 176} 246 h 84 l 8 84 h -102 Z`} fill="#4d4168" />)}
        <rect x={520} y={400} width={640} height={370} rx={6} fill="#2c3a55" stroke="#8f8168" strokeWidth={14} /><path d="M 840 400 V 770" stroke="#8f8168" strokeWidth={10} /><rect x={190} y={420} width={230} height={550} rx={8} fill="#31495c" stroke="#8f8168" strokeWidth={12} /><rect x={236} y={640} width={138} height={40} rx={8} fill="#b8933f" stroke="#2a1a10" strokeWidth={4} /><rect x={254} y={654} width={102} height={12} rx={5} fill="#120c08" />
        <rect x={700} y={262} width={300} height={62} rx={10} fill="#4b2f1e" stroke="#c99a55" strokeWidth={4} /><text x={850} y={306} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={40} fill="#f6ecd2">data task</text>
      </g> : null}
      <rect x={1290} y={-60} width={720} height={1220} fill="#141d33" /><rect x={-80} y={-60} width={2080} height={232} fill="#141d33" /><rect x={-80} y={978} width={2080} height={200} fill="#141d33" />
    </SvgL>
    <Head>The message pump</Head>
    <Code x={1330} y={190} w={490} rows={6} s={36} code={code} at={'t0'} hl={[{at: 'pump', a: 0, b: 5}, {at: 'wait', a: 1, c: MAIN}, {at: 'sw', a: 2, b: 4}, {at: 'back', a: 1, c: MAIN}, ...msgs.slice(1).flatMap(m => [{at: m[1], a: 2, b: 4}, {at: m[3], a: 1, c: MAIN}])]} />
    <Chip x={1330} y={560} c={MAIN} s={34} o={ez(S, 'only', 12)} t={<B c={MAIN}>one place to wait</B>} />
    <Chip x={1330} y={650} c={MAIN} s={34} o={ez(S, 'contract', 12)} t={<><B c={MAIN}>the messages</B> are a contract</>} />
    <Chip x={1330} y={740} c={AMBER} s={34} o={ez(S, 'actor', 12)} t={<>also called <B c={AMBER}>the actor pattern</B></>} />
    <Chip x={1330} y={830} c={AMBER} s={34} o={ez(S, 'sm', 12)} t={<>inside: <B c={AMBER}>a state machine</B></>} />
    <Illus x={100} y={990} at={0} />
  </>;
};

// ================================================================ S0509 Six small streets
const CW = 552, CH = 400, GX = [100, 684, 1268], GY = [188, 604];
const MiniHouse: React.FC<{i: number; x: number; y: number; s?: number; lit?: number}> = ({i, x, y, s = 0.34, lit = 0}) => <House i={i} x={x} y={y} s={s} noSign detail={0} lit={lit} />;
const MiniDial: React.FC<{x: number; y: number; r?: number; t: number}> = ({x, y, r = 20, t}) => <g transform={`translate(${x},${y})`}>{Array.from({length: 8}, (_, k) => <rect key={k} x={-r * 0.16} y={-r * 1.3} width={r * 0.32} height={r * 0.36} fill="#6c54b8" transform={`rotate(${k * 45 + t * 4})`} />)}<circle r={r} fill="#7c5fd0" stroke="#3a2f66" strokeWidth={3} /><circle r={r * 0.68} fill="#f3eeff" /><path d={`M 0 0 V ${-r * 0.55}`} stroke="#7c5fd0" strokeWidth={4} transform={`rotate(${t * 9})`} /></g>;
const TimerLamp: React.FC<{x: number; y: number; t: number; on: number}> = ({x, y, t, on}) => <g><StreetLamp x={x} y={y} s={0.42} on={on} />{on ? <LampOn x={x} y={y} s={0.42} a={1} /> : null}<MiniDial x={x} y={y - 46} r={17} t={t} /></g>;
const PorchHouse: React.FC<{i: number; x: number; y: number; on: number}> = ({i, x, y, on}) => <g><MiniHouse i={i} x={x} y={y} s={0.33} /><circle cx={x + 44} cy={y - 66} r={on ? 26 : 0} fill="#ffd27a" opacity={0.5} /><rect x={x + 37} y={y - 76} width={14} height={20} rx={3} fill={on ? '#fff0c0' : '#6b7a92'} stroke="#2a3040" strokeWidth={3} /></g>;
export const S0509: React.FC = () => {
  const S = useS();
  const step = (S.at('mix') - S.at('t0')) / 6;
  const show = (i: number) => S.at('t0') + i * step;
  const runAt = (i: number) => S.f >= show(i);
  const named = S.f < S.at('mix') ? Math.min(5, Math.floor((S.f - S.at('t0')) / step)) : S.on('real') ? 1 : S.on('simple') ? 0 : -1;
  const hot = (i: number) => i === named || (S.on('mix') && !S.on('simple') && (i === 4 || (i === 1 && !S.on('m2')) || (i === 3 && S.on('m2')))) ? 1 : 0;
  const clock = (i: number) => (hot(i) ? S.f : 0);
  const mv1 = easeIO(lin(S, 'm1', 46, 10)), mv2 = easeIO(lin(S, 'm2', 46, 8));
  const P = (i: number) => ({x: GX[i % 3], y: GY[Math.floor(i / 3)]});
  const base = 214; // ground line of a model inside its box
  const art = (i: number) => {
    const f = clock(i), bl = Math.floor(f / 16) % 2;
    if (i === 0) return <g><MiniHouse i={0} x={56} y={base} /><MiniHouse i={1} x={170} y={base} /><StreetLamp x={318} y={base + 12} s={0.42} on={bl} /><LampOn x={318} y={base + 12} s={0.42} a={bl} /><Bench x={430} y={base + 14} s={0.42} /><Lantern x={430} y={base - 28} s={0.42} t={f} halo={0.8} /></g>;
    if (i === 1) return <g><MiniHouse i={3} x={50} y={base} /><MiniHouse i={2} x={180} y={base} /><ellipse cx={240} cy={base + 24} rx={170} ry={13} fill="none" stroke={MAIN} strokeWidth={4} /><Lantern x={240 + 170 * Math.cos(f * 0.12 - 2)} y={base + 13 * Math.sin(f * 0.12 - 2) - 4} s={0.4} t={f} halo={0.8} /></g>;
    if (i === 2) return <g><rect x={60} y={base - 118} width={320} height={118} fill="#8d8aa0" />{[0, 1, 2].map(k => <g key={k} transform={`translate(${92 + k * 96},${base - 94}) scale(0.5)`}><VioletWindow x={0} y={0} w={124} h={130} flash={f && Math.floor(f / 9) % 5 === [0, 2, 3][k] ? 1 : 0} /></g>)}<Lantern x={452} y={base - 14} s={0.42} lit={0.5} halo={0.35} t={f} /></g>;
    if (i === 3) return <g>{[0, 1].map(k => <PorchHouse key={k} i={[1, 0][k]} x={50 + k * 120} y={base} on={f && Math.floor(f / 14) % 3 === k ? 1 : 0} />)}<Lantern x={80 + (f ? 160 + 160 * Math.sin(f * 0.09) : 300)} y={base + 6} s={0.4} t={f} halo={0.8} /></g>;
    if (i === 4) return <g transform={`translate(126,${base - 78})`}><circle r={70} fill="#3b4356" /><circle r={60} fill="#f7efd8" />{[0, 1, 2, 3].map(k => <line key={k} y1={-56} y2={-44} stroke="#3b4356" strokeWidth={5} transform={`rotate(${k * 90})`} />)}<path d="M 0 8 V -50" stroke="#b0473f" strokeWidth={6} strokeLinecap="round" transform={`rotate(${f * 3})`} />{['A', 'B', 'C'].map((n, k) => { const jump = n === 'C' ? lerp(200, f * 3 % 360 + 14, S.on('m2', 60) && hot(4) ? ez(S, 'm2', 12, 60) : 0) : [90, 0, 0][k] + 90 * Math.floor((f * 3 + (k ? 0 : 0)) / 90); return <circle key={n} r={12} cy={-72} fill={TC[n]} stroke="#1c2130" strokeWidth={3} transform={`rotate(${n === 'B' ? 180 * Math.ceil((f * 3 + 1) / 180) : jump})`} />; })}</g>;
    return <g>{[0, 1, 2].map(k => <g key={k}><MiniHouse i={[0, 3, 5][k]} x={42 + k * 168} y={base} lit={f && Math.floor(f / 24) % 3 === k ? 1 : 0} /><rect x={76 + k * 168} y={base - 46} width={44} height={13} rx={3} fill="#d9b25c" stroke="#5d3b24" strokeWidth={2.5} /></g>)}{f ? (() => { const q = (f % 24) / 24, a = Math.floor(f / 24) % 3, b = (a + 1) % 3; return <Letter x={lerp(98 + a * 168, 98 + b * 168, q)} y={base - 50 - 70 * Math.sin(Math.PI * q)} s={0.5} />; })() : null}</g>;
  };
  const lampHome = {x: P(1).x + 452, y: P(1).y + base + 10}, lampNew = {x: P(4).x + 268, y: P(4).y + base + 10};
  const porchHome = {x: P(3).x + 408, y: P(3).y + base}, porchNew = {x: P(4).x + 392, y: P(4).y + base};
  const lp = {x: lerp(lampHome.x, lampNew.x, mv1), y: lerp(lampHome.y, lampNew.y, mv1) - 60 * Math.sin(Math.PI * mv1)}, pp = {x: lerp(porchHome.x, porchNew.x, mv2), y: porchHome.y - 34 * Math.sin(Math.PI * mv2)};
  const onA = (i: number) => (S.f < S.at('mix') ? (runAt(i) ? 1 : 0.25) : S.on('simple') ? (hot(i) ? 1 : 0.5) : hot(i) ? 1 : 0.62);
  return <>
    <SvgL>
      <rect x={-80} y={-60} width={2080} height={1220} fill="#121a2e" />
      {V.loops.map((_, i) => { const p = P(i), o = onA(i); return <g key={i} transform={`translate(${p.x},${p.y})`}>
        {/* the open matchbox: a tray with its street standing in it */}
        <rect x={0} y={0} width={CW} height={CH} rx={16} fill="#18213a" stroke={hot(i) ? AMBER : C.line} strokeWidth={hot(i) ? 5 : 3} />
        <g opacity={o}>
          <rect x={14} y={14} width={CW - 28} height={248} rx={6} fill="#1d2a4a" /><rect x={14} y={base} width={CW - 28} height={48} fill="#5d5f70" /><rect x={14} y={base} width={CW - 28} height={8} fill="#8a8b98" />
          {Array.from({length: 14}, (_, k) => <circle key={k} cx={30 + rnd('mb' + i + k) * (CW - 60)} cy={26 + rnd('mc' + i + k) * 80} r={2} fill="#dfe8ff" opacity={0.6} />)}
          {art(i)}
          <path d={`M 14 14 V 262 H ${CW - 14} V 14`} fill="none" stroke="#c9a06a" strokeWidth={10} /><path d={`M 6 262 H ${CW - 6}`} stroke="#e0bd89" strokeWidth={12} />
        </g>
      </g>; })}
      <g opacity={Math.max(onA(1) * (1 - mv1), mv1 * onA(4), S.on('m1') && !S.on('simple') ? 1 : 0)}><TimerLamp x={lp.x} y={lp.y} t={hot(1) || (mv1 > 0 && hot(4)) ? S.f : 0} on={(hot(1) || (mv1 > 0 && hot(4))) && Math.floor(S.f / 13) % 2 ? 1 : 0} /></g>
      <g opacity={Math.max(onA(3) * (1 - mv2), mv2 * onA(4), S.on('m2') && !S.on('simple') ? 1 : 0)}><PorchHouse i={4} x={pp.x} y={pp.y} on={(hot(3) && mv2 === 0 && Math.floor(S.f / 14) % 3 === 2) || (S.on('m2', 58) && hot(4)) ? 1 : 0} /></g>
    </SvgL>
    {V.loops.map(([n, g, w], i) => { const p = P(i), o = S.f < S.at('mix') ? (runAt(i) ? lin(S, show(i), 8) : 0) : S.on('simple') ? (hot(i) ? 1 : 0.7) : hot(i) ? 1 : 0.8; return <div key={i} style={{position: 'absolute', left: p.x + 22, top: p.y + 276, width: CW - 40, opacity: o, fontFamily: FONT, color: C.text, whiteSpace: 'nowrap'}}>
      <div style={{fontSize: 33, fontWeight: 800, color: AMBER, lineHeight: 1.15}}>{n}</div>
      <div style={{fontSize: 26, fontWeight: 600, marginTop: 5, lineHeight: 1.2}}><span style={{color: MAIN, fontWeight: 800}}>+ </span>{g}</div>
      <div style={{fontSize: 26, fontWeight: 600, lineHeight: 1.2}}><span style={{color: FAULT, fontWeight: 800}}>! </span>{w}</div>
    </div>; })}
    <Head>Pick, and mix</Head>
    <Illus x={1655} y={128} at={0} />
  </>;
};
void GroundTile; void SG; void LIGHT; void lampHead; void pulse; void steps; void Panel; void lineOf;
export type {St, SS};
