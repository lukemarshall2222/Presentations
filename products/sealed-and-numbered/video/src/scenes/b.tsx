// Three ways across the water (S0201 to S0205).
import React from 'react';
import {C, FONT, MONO, HAND, H, Svg, rgba, rnd, useS, In, Ring} from '../kit';
import {Illus} from '../fx';
import {V, n} from '../values';
import {Defs, Sky, Water, Harbour, Ship, ShipTop, Tug, Buoy, Lamp, Reflection, RelayRock, PaperLabel, worldT, lerp, clamp01, smooth, since} from '../world';
import {Paper, Pane, HarbourChart, Order} from '../motifs';
import {Pulses, blink} from './a';

const ez01 = (x: number) => smooth(clamp01(x));

// ================================================================ S0201 Straight to the harbour
const S1_SHIPS: [number, number, number][] = [[1520, 930, 1.15], [1220, 560, 0.42], [1560, 520, 0.32], [1800, 650, 0.55]];
/** A floating parcel with a number: a packet on the water. */
const Parcel: React.FC<{x: number; y: number; k: number; sink?: number}> = ({x, y, k, sink = 0}) => (
  <g transform={`translate(${x},${y + sink * 40}) rotate(${sink * 28}) scale(1.5)`} opacity={1 - sink}>
    <rect x={-26} y={-30} width={52} height={40} rx={5} fill="url(#wPaper)" stroke="#8d8574" strokeWidth={2} />
    <text x={0} y={-2} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={26} fill={C.ink}>{k}</text>
    <path d="M -34 12 q 34 -8 68 0" stroke="#5f8fb8" strokeWidth={3} fill="none" opacity={0.7} />
  </g>
);
const Receipt: React.FC<{x: number; y: number; k: number; o?: number}> = ({x, y, k, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(1.4)`} opacity={o}>
    <line x1={0} y1={0} x2={0} y2={-44} stroke="#9fb0bf" strokeWidth={3} />
    <path d="M 0 -44 L 44 -34 L 0 -22 Z" fill={C.green} stroke="#0b1118" strokeWidth={1.5} />
    <text x={14} y={-29} fontFamily={MONO} fontWeight={700} fontSize={20} fill="#06210f">{k}</text>
  </g>
);
const Bottle: React.FC<{x: number; y: number; a?: number; o?: number}> = ({x, y, a = 0, o = 1}) => (
  <g transform={`translate(${x},${y}) rotate(${a}) scale(1.5)`} opacity={o}>
    <path d="M -24 -9 L 10 -9 Q 16 -9 18 -5 L 28 -5 L 28 5 L 18 5 Q 16 9 10 9 L -24 9 Q -28 9 -28 0 Q -28 -9 -24 -9 Z" fill="#5a8f6a" stroke="#0b1118" strokeWidth={2} opacity={0.9} />
    <rect x={-18} y={-5} width={22} height={10} rx={2} fill={C.paper} />
    <rect x={28} y={-4} width={6} height={8} fill="#8a6a43" />
  </g>
);
export const S0201: React.FC = () => {
  const S = useS();
  const t = worldT(S);
  const HL: [number, number] = [760 - 214 * 1.15, 830 - 406 * 1.15];
  const lampOf = ([x, y, s]: [number, number, number]): [number, number] => [x - 6 * s, y - 218 * s];
  // the packet lane: from the near ship's side to the quay face
  const A: [number, number] = [1270, 940], B: [number, number] = [800, 868];
  const at = (u: number): [number, number] => [lerp(A[0], B[0], u), lerp(A[1], B[1], u) + Math.sin(u * 9 + t / 10) * 3];
  const TRAV = 56;
  const log = V.tcp.log as [number, string][];
  const starts = [S.at('tcp'), S.at('tcp', 24), S.at('tcp', 48), S.at('resend'), S.at('resend', 24)];
  // bottles: three tossed at {udp}; the second (V.udp.lost) drifts off the right edge
  const lostB = V.udp.lost as number[];
  const bottles = (V.udp.sent as number[]).map((k, i) => {
    const u = clamp01((S.f - S.at('udp', i * 16)) / 76);
    if (S.f < S.at('udp', i * 16)) return null;
    const lost = lostB.includes(k);
    const x = lost ? lerp(1300, 1990, u) : lerp(1300, 820, u), y = lost ? lerp(990, 1000, u) : lerp(990, 912, u);
    return <Bottle key={k} x={x} y={y + Math.sin(u * 12 + i) * 5} a={Math.sin(u * 10 + i) * 14} o={lost ? 1 - clamp01((u - 0.85) / 0.15) : 1} />;
  });
  const arrived = (V.udp.sent as number[]).filter((k, i) => !lostB.includes(k) && S.f >= S.at('udp', i * 16 + 76));
  return <>
    <Svg>
      <Defs />
      <Sky h={470} />
      <Water h={470} t={t} />
      <Harbour x={760} y={830} s={1.15} breakwater={false} />
      {S1_SHIPS.map((p, i) => <Ship key={i} x={p[0]} y={p[1]} s={p[2]} t={t} />)}
      {/* straight lines from the harbour to each ship */}
      {S1_SHIPS.map((p, i) => {
        const [lx, ly] = lampOf(p), q = S.ease('direct', 18, i * 6);
        return q > 0 ? <line key={i} x1={HL[0]} y1={HL[1]} x2={lerp(HL[0], lx, q)} y2={lerp(HL[1], ly, q)} stroke={rgba(C.teal, 0.9)} strokeWidth={4} strokeDasharray="2 0" /> : null;
      })}
      {/* TCP: numbered parcels go, a green receipt comes back for each; packet 3's first try sinks and is sent again */}
      {log.map(([k, r], i) => {
        const f0 = starts[i];
        if (S.f < f0) return null;
        const u = clamp01((S.f - f0) / TRAV);
        if (r === 'lost') {
          const sink = clamp01((u - 0.5) / 0.3);
          if (u > 0.82) return <g key={i}>{[0, 1, 2].map(b => <circle key={b} cx={at(0.5)[0] + b * 9 - 9} cy={at(0.5)[1] - (S.f - f0 - 46) * 0.8 - b * 10} r={4 - b} fill="none" stroke="#9fc4e0" strokeWidth={1.5} opacity={clamp01(1 - (S.f - f0 - 46) / 30)} />)}</g>;
          const [x, y] = at(Math.min(u, 0.5));
          return <Parcel key={i} x={x} y={y} k={k} sink={sink} />;
        }
        const [x, y] = at(u);
        const back = clamp01((S.f - f0 - TRAV) / 30);
        const rx = lerp(B[0] + 30, A[0] + 40 - (k - 1) * 0, back), ry = lerp(B[1] - 60, A[1] - 70, back) - Math.sin(back * Math.PI) * 60;
        return <g key={i}>
          {u < 1 ? <Parcel x={x} y={y} k={k} /> : null}
          {u >= 1 ? <Receipt x={back < 1 ? rx : A[0] + 40 + (k - 1) * 62} y={back < 1 ? ry : A[1] - 80} k={k} /> : null}
        </g>;
      })}
      {bottles}
      {arrived.map((k, i) => <Bottle key={'a' + k} x={820 + i * 16} y={912 - i * 12} a={-20} />)}
    </Svg>
    <Pane at="direct" d={6} x={1180} y={250} w={640} s={30}>directly: Ethernet or Wi-Fi</Pane>
    <Pane at="tcp" x={1180} y={320} w={640} s={30} border={S.on('reliable') ? C.green : undefined}><b style={{color: C.green}}>TCP</b>: every byte arrives, in order</Pane>
    <Pane at="udp" x={1180} y={390} w={640} s={30}><b style={{color: C.brass}}>UDP</b>: simpler, no promises</Pane>
    <H at="t0">Straight to the harbour</H>
    <Illus x={1600} y={40} at="t0" />
  </>;
};

// ================================================================ S0202 Radio is hard
const TREES = Array.from({length: 7}, (_, i) => ({x: 640 + i * 78 + rnd('tx' + i) * 30, h: 120 + rnd('th' + i) * 60, base: 600 + Math.sin(i / 6 * Math.PI) * -40}));
const Tree: React.FC<{x: number; y: number; h: number; cover: number; buds: number; seed: number}> = ({x, y, h, cover, buds, seed}) => {
  const tips: [number, number][] = [];
  const br = [[-0.6, 0.55], [0.5, 0.5], [-0.35, 0.8], [0.4, 0.82], [0, 1]];
  const lines = br.map(([dx, k], j) => { const ex = x + dx * h * 0.55, ey = y - h * k; tips.push([ex, ey]); return <line key={j} x1={x} y1={y - h * (k - 0.35)} x2={ex} y2={ey} stroke="#3b2e22" strokeWidth={4} strokeLinecap="round" />; });
  const leaves = Array.from({length: 34}, (_, k) => {
    const [tx, ty] = tips[k % tips.length];
    const lx = tx + (rnd(`lx${seed}-${k}`) - 0.5) * 70, ly = ty + (rnd(`ly${seed}-${k}`) - 0.5) * 60;
    const show = clamp01(cover * 34 - k);
    const bud = k < 10 ? clamp01(buds * 10 - k) : 0;
    if (show <= 0 && bud <= 0) return null;
    return show > 0 ? <ellipse key={k} cx={lx} cy={ly} rx={13 * show} ry={8 * show} fill={k % 3 ? '#3f8a4c' : '#5aa45c'} transform={`rotate(${rnd(`la${seed}-${k}`) * 180} ${lx} ${ly})`} />
      : <circle key={k} cx={lx} cy={ly} r={3.5 * bud} fill="#8fcf7a" />;
  });
  return <g><line x1={x} y1={y} x2={x} y2={y - h} stroke="#3b2e22" strokeWidth={8} strokeLinecap="round" />{lines}{leaves}</g>;
};
export const S0202: React.FC = () => {
  const S = useS();
  const t = worldT(S);
  const L = V.leaves;
  const prog = clamp01(since(S, 'nov') / (S.at('leaves') - S.at('nov')));
  const mi = Math.min(6, Math.floor(prog * 6.99));
  const mFrac = prog * 6 - Math.floor(prog * 6);
  const cover = lerp(L.cover[Math.max(0, mi)], L.cover[Math.min(6, mi + 1)], mi < 6 ? smooth(mFrac) : 0);
  const bars = L.bars[mi] as number;
  const beamO = clamp01(1 - cover * 1.05);
  const M: [number, number] = [214, 372], SH: [number, number] = [1500 - 6 * 0.8, 790 - 218 * 0.8];
  const HU = 130, HX = 380; // one 'how hard it looks', then ten of them, all inside the frame
  const hard = S.on('build') ? HU * (1 + (L.hard_x - 1) * S.ease('ten', 40)) : 0;
  return <>
    <Svg>
      <Defs />
      <Sky h={720} />
      <Water h={720} t={t} />
      {/* the coastal mast on its cliff */}
      <path d="M 0 720 L 0 520 Q 120 500 260 560 L 330 720 Z" fill="url(#wRock)" stroke="#0b1118" strokeWidth={3} />
      <path d="M 196 540 L 214 372 L 232 540" fill="none" stroke="#9fb0bf" strokeWidth={5} />
      {Array.from({length: 6}, (_, i) => <line key={i} x1={198 + i * 1.6} y1={520 - i * 28} x2={230 - i * 1.6} y2={496 - i * 28} stroke="#7d8d9b" strokeWidth={2} />)}
      <Lamp x={M[0]} y={M[1]} r={9} kind="lamp" glow={1.3} />
      {/* the beam to the ship, eaten by the leaves */}
      <path d={`M ${M[0]} ${M[1] - 6} L ${SH[0]} ${SH[1] - 30} L ${SH[0]} ${SH[1] + 30} L ${M[0]} ${M[1] + 6} Z`} fill={rgba(C.lamp, 0.14)} />
      <path d={`M ${M[0]} ${M[1] - 6} L 640 ${M[1] + (SH[1] - M[1]) * (640 - M[0]) / (SH[0] - M[0]) - 14} L 640 ${M[1] + (SH[1] - M[1]) * (640 - M[0]) / (SH[0] - M[0]) + 14} L ${M[0]} ${M[1] + 6} Z`} fill={rgba(C.lamp, 0.35)} />
      <path d={`M 1150 ${M[1] + (SH[1] - M[1]) * (1150 - M[0]) / (SH[0] - M[0]) - 22} L ${SH[0]} ${SH[1] - 30} L ${SH[0]} ${SH[1] + 30} L 1150 ${M[1] + (SH[1] - M[1]) * (1150 - M[0]) / (SH[0] - M[0]) + 22} Z`} fill={rgba(C.lamp, 0.4 * beamO)} />
      {/* the headland and its trees */}
      <path d="M 560 720 Q 600 640 700 610 Q 880 560 1060 612 Q 1160 640 1220 720 Z" fill="#26352c" stroke="#0b1118" strokeWidth={3} />
      {TREES.map((tr, i) => <Tree key={i} x={tr.x} y={tr.base + 20} h={tr.h} cover={cover} buds={clamp01(prog * 3.5 - 1)} seed={i} />)}
      <Ship x={1500} y={790} s={0.8} t={t} />
      {/* five signal bars beside the ship */}
      <g transform="translate(1680,600)">
        {Array.from({length: 5}, (_, i) => <rect key={i} x={i * 26} y={-i * 18} width={18} height={30 + i * 18} rx={3} fill={i < bars ? C.green : '#2a3846'} stroke="#0b1118" strokeWidth={1.5} />)}
      </g>
      {/* the tide calendar */}
      <g transform="translate(1610,270)">
        <rect x={0} y={0} width={190} height={150} rx={10} fill="url(#wPaper)" stroke="#8d8574" strokeWidth={2} />
        <rect x={0} y={0} width={190} height={40} rx={10} fill={C.red} />
        {[30, 160].map(rx => <circle key={rx} cx={rx} cy={6} r={7} fill="#3b2e22" />)}
        <text x={95} y={30} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={22} fill="#fff">TIDE TABLE</text>
        <text x={95} y={118} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={58} fill={C.ink}>{L.months[mi]}</text>
      </g>
      {/* how hard it looks, then ten times that */}
      {hard > 0 ? <g>
        <rect x={HX} y={880} width={hard} height={40} rx={8} fill="url(#wBrass)" stroke="#0b1118" strokeWidth={2} />
        {Array.from({length: Math.floor(hard / HU)}, (_, i) => <line key={i} x1={HX + (i + 1) * HU} y1={876} x2={HX + (i + 1) * HU} y2={924} stroke="#3b2c10" strokeWidth={2} />)}
        <text x={HX - 12} y={912} textAnchor="end" fontFamily={FONT} fontWeight={700} fontSize={28} fill={C.text}>how hard it looks</text>
        {S.on('ten', 30) ? <text x={HX + HU * L.hard_x + 20} y={913} fontFamily={MONO} fontWeight={700} fontSize={34} fill={C.brass} opacity={S.lin('ten', 10, 30)}>× {L.hard_x}</text> : null}
      </g> : null}
    </Svg>
    <Pane at="nov" x={100} y={250} s={30}>installed in November, failing by spring</Pane>
    <Pane at="leaves" x={100} y={320} s={30}>leaves absorb 2.4 GHz</Pane>
    <In at="buy" x={100} y={950} from="up">
      <div style={{display: 'flex', alignItems: 'center', gap: 16, background: 'rgba(8,16,26,0.9)', border: `2px solid ${C.green}`, borderRadius: 12, padding: '6px 18px', whiteSpace: 'nowrap'}}>
        <svg width={60} height={50}><rect x={4} y={10} width={44} height={34} rx={4} fill="#5d6c7a" stroke="#0b1118" strokeWidth={2} /><line x1={36} y1={10} x2={44} y2={0} stroke="#9fb0bf" strokeWidth={3} /><circle cx={44} cy={36} r={12} fill={C.green} /><path d="M 38 36 l 4 4 l 8 -8" stroke="#fff" strokeWidth={3} fill="none" /></svg>
        <span style={{fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.text}}>buy a certified radio module</span>
      </div>
    </In>
    <H at="t0">Radio is hard</H>
    <Illus x={1600} y={40} at="t0" />
  </>;
};

// ================================================================ S0203 Through a relay
const BOATS: [number, number, number][] = [[1190, 650, 0.48], [1340, 580, 0.42], [1470, 660, 0.5], [1620, 580, 0.44], [1770, 660, 0.48], [1300, 750, 0.55], [1560, 750, 0.55]];
export const S0203: React.FC = () => {
  const S = useS();
  const t = worldT(S);
  const RK: [number, number] = [960, 820];
  const hut: [number, number] = [RK[0] - 37, RK[1] - 111];
  const mast: [number, number] = [RK[0] + 50, RK[1] - 372];
  const HL: [number, number] = [520 - 214 * 0.8, 790 - 406 * 0.8];
  const cracked = S.ease('glue', 18);
  const out = S.on('glue', 20);
  const bLamp = ([x, y, s]: [number, number, number]): [number, number] => [x - 10 * s, y - 95 * s];
  // where a signal dies once the relay is out: on the water just short of the rock
  const stopAt = (b: [number, number, number]): [number, number] => { const [lx, ly] = bLamp(b); const dx = lx - hut[0], dy = ly - hut[1], d = Math.hypot(dx, dy); return [hut[0] + dx / d * 230, hut[1] + dy / d * 230]; };
  // each boat flashes to the rock, staggered; after the crack the flashes stop at the rock and nothing goes on
  const rounds = [S.at('ble'), S.at('glue', 26)];
  const gather = S.on('cloud') ? S.ease('cloud', 24) : 0;
  return <>
    <Svg>
      <Defs />
      <Sky h={440} />
      <Water h={440} t={t} />
      <Harbour x={520} y={790} s={0.8} breakwater={false} />
      <RelayRock x={RK[0]} y={RK[1]} s={1} lamp={out ? 'off' : 'lamp'} crack={cracked} hutLamp={out ? 'off' : 'lamp'} />
      {BOATS.map((b, i) => <Tug key={i} x={b[0]} y={b[1]} s={b[2]} flip />)}
      {rounds.map((f0, r) => BOATS.map((b, i) => {
        const [lx, ly] = bLamp(b);
        const [ex, ey] = r ? stopAt(b) : hut;
        return <Pulses key={`${r}-${i}`} x1={lx} y1={ly} x2={ex} y2={ey} f0={f0 + i * 5} f={S.f} pattern={[1, 1]} step={6} speed={22} w={4} color={C.teal} />;
      }))}
      {/* gathered into one bundle at the rock and sent on from the tall mast */}
      {S.on('cloud') && !out ? <g>
        <Order x={lerp(hut[0], mast[0] + 90, gather)} y={lerp(hut[1] - 40, mast[1] + 60, gather)} w={150} h={100} s={1} flap={false} cord o={clamp01(1 - (S.f - S.at('cloud', 60)) / 10)} />
        <Pulses x1={mast[0]} y1={mast[1]} x2={HL[0]} y2={HL[1]} f0={S.at('cloud', 26)} f={S.f} pattern={[1, 1, 0, 1, 1, 1]} step={8} speed={30} w={8} />
      </g> : null}
      {/* after the crack: each signal stops at the rock */}
      {out ? BOATS.map((b, i) => S.on('glue', 26 + i * 5 + 24) ? <g key={'x' + i} opacity={S.lin('glue', 10, 26 + i * 5 + 24)}>
        <path d={`M ${stopAt(b)[0] - 9} ${stopAt(b)[1] - 9} l 18 18 m 0 -18 l -18 18`} stroke={C.red} strokeWidth={5} strokeLinecap="round" />
      </g> : null) : null}
      <PaperLabel x={350} y={870} t="cloud" size={28} />
      <PaperLabel x={RK[0]} y={RK[1] + 56} t="gateway" size={28} o={S.lin('gw', 10)} />
      <PaperLabel x={1480} y={500} t="devices" size={28} />
      {out ? <PaperLabel x={RK[0] + 190} y={RK[1] - 380} t="glue failed" size={26} color="#fff" bg={C.red} o={S.lin('glue', 10, 20)} /> : null}
      <HarbourChart hi="relay" />
    </Svg>
    <Pane at="t0" d={6} x={100} y={250} s={30}>device → gateway → cloud</Pane>
    <Pane at="phone" x={100} y={320} s={30}>the gateway is often a phone, talking Bluetooth Low Energy</Pane>
    <Pane at="glue" x={100} y={390} s={30} border={rgba(C.red, 0.8)}>the gateway's software holds it together</Pane>
    <H at="t0">Through a relay</H>
    <Illus x={1600} y={40} at="t0" />
  </>;
};

// ================================================================ S0204 Ship to ship
const MX = 60, MY = 30;
const MS = V.mesh.ships as Record<string, [number, number]>;
const mp = (k: string): [number, number] => [MS[k][0] + MX, MS[k][1] + MY];
const MESH_IDS = Object.keys(MS);
const TRI: [number, number][] = [[1590, 975], [1770, 975], [1680, 885]];
export const S0204: React.FC = () => {
  const S = useS();
  const t = worldT(S);
  const edges = V.mesh.edges as [string, string][];
  const path = V.mesh.path_I as string[];
  const hopsN = path.length - 1;
  const hp = clamp01(since(S, 'hop', 4) / 120) * hopsN;
  const hi = Math.min(hopsN - 1, Math.floor(hp)), hf = smooth(hp - hi);
  const [ax, ay] = mp(path[hi]), [bx, by] = mp(path[Math.min(hopsN, hi + 1)]);
  const msg = S.on('hop', 4) ? [lerp(ax, bx, hf), lerp(ay, by, hf)] : null;
  const count = S.on('hop', 4) ? Math.min(hopsN, Math.floor(hp + 0.5)) : 0;
  // the flooding demo: no memory doubles each round (1, 2, 4, 8); with memory, three flashes and quiet
  const nm = V.flood.no_memory as number[];
  const roundLen = 22;
  const fr = since(S, 'forever', 6), r = Math.floor(fr / roundLen);
  const memOn = S.on('memory');
  const fm = since(S, 'memory', 20);
  const flashes = !S.on('forever', 6) ? 0 : !memOn ? (r < 4 ? nm[Math.max(0, r)] : nm[3]) : 0;
  const mr = Math.floor(fm / roundLen);
  return <>
    <Svg>
      <Defs />
      <clipPath id="s0204c"><rect x={0} y={232} width={1920} height={790} /></clipPath>
      <g clipPath="url(#s0204c)">
        {MESH_IDS.map(k => k === 'R' ? null : <circle key={k} cx={mp(k)[0]} cy={mp(k)[1]} r={V.mesh.range} fill={rgba(C.lamp, 0.025)} stroke={rgba(C.lamp, 0.18)} strokeWidth={1.5} opacity={S.ease('t0', 20, 8)} />)}
      </g>
      {edges.map(([a, b], i) => {
        const q = S.ease('mesh', 14, i * 3);
        const [x1, y1] = mp(a), [x2, y2] = mp(b);
        const onPath = path.some((p, j) => j < path.length - 1 && ((p === a && path[j + 1] === b) || (p === b && path[j + 1] === a)));
        return q > 0 ? <line key={i} x1={x1} y1={y1} x2={lerp(x1, x2, q)} y2={lerp(y1, y2, q)} stroke={onPath && S.on('hop', 4) ? rgba(C.brass, 0.9) : rgba('#cfe3ff', 0.55)} strokeWidth={onPath && S.on('hop', 4) ? 4 : 2.5} /> : null;
      })}
      {/* the relay rock, top view */}
      <g transform={`translate(${mp('R')[0]},${mp('R')[1]})`}>
        <path d="M -40 10 L -30 -26 L 4 -38 L 36 -20 L 42 18 L 8 36 L -26 30 Z" fill="url(#wRock)" stroke="#0b1118" strokeWidth={3} />
        <rect x={-12} y={-12} width={24} height={24} fill="#3c4856" stroke="#0b1118" strokeWidth={2} />
        <Lamp x={0} y={0} r={6} kind="lamp" />
      </g>
      {MESH_IDS.filter(k => k !== 'R').map((k, i) => <ShipTop key={k} x={mp(k)[0]} y={mp(k)[1]} s={2.2} a={-15 + rnd('ma' + k) * 30} lamp={msg && path[Math.min(hopsN, Math.round(hp))] === k ? 'lamp' : 'teal'} />)}
      {msg ? <g><circle cx={msg[0]} cy={msg[1]} r={26} fill="url(#wLamp)" /><circle cx={msg[0]} cy={msg[1]} r={10} fill={C.brass} stroke="#3b2c10" strokeWidth={2} /></g> : null}
      {S.on('hop', 4) ? <PaperLabel x={msg![0]} y={msg![1] - 40} t={String(count)} size={30} mono /> : null}
      <PaperLabel x={mp('R')[0]} y={mp('R')[1] + 70} t="relay" size={24} />
      {S.on('hop', 130) ? <PaperLabel x={mp('I')[0] - 10} y={mp('I')[1] + 72} t={`farthest ship: ${hopsN} hops`} size={26} o={S.lin('hop', 10, 130)} /> : null}
      {/* the corner: three ships in a triangle */}
      {S.on('forever') ? <g opacity={S.lin('forever', 10)}>
        <rect x={1440} y={770} width={440} height={252} rx={16} fill="rgba(8,16,26,0.94)" stroke={rgba(C.dim, 0.4)} strokeWidth={2} />
        {TRI.map(([x, y], i) => <line key={i} x1={x} y1={y} x2={TRI[(i + 1) % 3][0]} y2={TRI[(i + 1) % 3][1]} stroke={rgba('#cfe3ff', 0.4)} strokeWidth={2} />)}
        {TRI.map(([x, y], i) => <ShipTop key={i} x={x} y={y} s={1.6} lamp="teal" wake={false} />)}
        {/* flashes this round: rays on every edge, as many as were sent */}
        {flashes > 0 ? Array.from({length: flashes}, (_, k) => {
          const e = k % 3, [x1, y1] = TRI[e], [x2, y2] = TRI[(e + 1 + (k >> 2) % 2) % 3];
          const u = clamp01(((fr % roundLen) / roundLen) * 1.3 - (k / flashes) * 0.3);
          const off = ((k / 3) | 0) * 7 - 10;
          return <line key={k} x1={lerp(x1, x2, Math.max(0, u - 0.25)) + off} y1={lerp(y1, y2, Math.max(0, u - 0.25)) + off * 0.4} x2={lerp(x1, x2, u) + off} y2={lerp(y1, y2, u) + off * 0.4} stroke={C.lamp} strokeWidth={4} strokeLinecap="round" />;
        }) : null}
        {memOn && mr >= 0 && mr < 3 ? (() => { const e = mr, [x1, y1] = TRI[e], [x2, y2] = TRI[(e + 1) % 3]; const u = clamp01((fm % roundLen) / roundLen); return <line x1={lerp(x1, x2, Math.max(0, u - 0.3))} y1={lerp(y1, y2, Math.max(0, u - 0.3))} x2={lerp(x1, x2, u)} y2={lerp(y1, y2, u)} stroke={C.lamp} strokeWidth={5} strokeLinecap="round" />; })() : null}
        {memOn ? TRI.map(([x, y], i) => <g key={'c' + i} opacity={S.lin('memory', 10, i * 4)}><rect x={x + 16} y={y - 40} width={30} height={22} rx={3} fill={C.paper} stroke="#8d8574" /><path d={`M ${x + 22} ${y - 30} l 4 4 l 8 -8`} stroke={C.green} strokeWidth={3} fill="none" /></g>) : null}
        <text x={1464} y={812} fontFamily={MONO} fontWeight={700} fontSize={26} fill={C.lamp} opacity={memOn ? 0.45 : 1}>no memory: {nm.slice(0, Math.min(4, Math.max(1, r + 1))).join(', ')}{r >= 3 ? ', …' : ''}</text>
        {S.on('three') ? <text x={1464} y={850} fontFamily={MONO} fontWeight={700} fontSize={26} fill={C.green}>with memory: {V.flood.with_memory}</text> : null}
      </g> : null}
    </Svg>
    <Pane at="mesh" x={100} y={250} s={30}>mesh: the devices build the network themselves</Pane>
    {([['path', 'a good path in?'], ['lost', 'lost nodes?'], ['sleep', 'sleep, or relay?'], ['loops', 'no loops']] as [string, string][]).map(([k, txt], i) =>
      <Paper key={k} at={k} x={100 + [0, 300, 560, 860][i]} y={940} s={26}>{txt}</Paper>)}
    <H at="t0">Ship to ship</H>
    <Illus x={1600} y={40} at="t0" />
  </>;
};

// ================================================================ S0205 Further out: modems
const GRID_C = 40, GRID_R = 25;
export const S0205: React.FC = () => {
  const S = useS();
  const t = worldT(S);
  const M = V.modem;
  // the minute hand: still until "power", enters the lit arc at "window", leaves it a little later
  const ang = !S.on('power') ? -60 : S.f < S.at('window') ? lerp(-60, 0, clamp01(since(S, 'power') / (S.at('window') - S.at('power')))) : lerp(0, 75, clamp01(since(S, 'window') / 110));
  const inArc = ang >= 0 && ang <= 60;
  const tilt = inArc ? smooth(clamp01(since(S, 'window') / 14)) : ang > 60 ? 1 - smooth(clamp01((ang - 60) / 10)) : 0;
  const fw = since(S, 'window');
  const many = S.ease('thousands', 30);
  const card = clamp01(since(S, 'track', -10) / 60);
  const cellW = 32, cellH = 27, gx0 = 640, gy0 = 300;
  const cardIdx = Math.floor(card * 14);
  return <>
    <Svg>
      <Defs />
      <g opacity={1 - many}>
        {/* the harbour chart, and the buoy far past its edge */}
        <HarbourChart x={100} y={420} s={1.15} hi="harbour" buoyOut />
        <path d="M 560 470 Q 700 430 860 560" fill="none" stroke={C.dim} strokeWidth={3} strokeDasharray="8 8" />
        <Buoy x={930} y={880} s={1.5} tilt={tilt} lamp={inArc ? 'lamp' : 'off'} />
        {/* orders blink down, a reading blinks up */}
        {inArc ? [0, 1].map(k => { const u = clamp01((fw - 10 - k * 18) / 22); return u > 0 && u < 1 ? <Order key={k} x={lerp(1100, 940, u)} y={lerp(260, 560, u)} w={150} h={96} s={1} flap={false} /> : null; }) : null}
        {inArc ? (() => { const u = clamp01((fw - 56) / 24); return u > 0 && u < 1 ? <g transform={`translate(${lerp(940, 1100, u)},${lerp(560, 260, u)}) scale(1.4)`}><rect x={-34} y={-20} width={68} height={40} rx={6} fill={C.teal} stroke="#0b1118" strokeWidth={2} /><text x={0} y={9} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={22} fill="#fff">°C</text></g> : null; })() : null}
        {/* the brass clock with its one lit arc */}
        <g transform="translate(1420,620)">
          <circle r={190} fill="url(#wBrass)" stroke="#3b2c10" strokeWidth={5} />
          <circle r={168} fill={C.paper} stroke="#8d7b56" strokeWidth={2} />
          <path d={`M 0 0 L 0 -150 A 150 150 0 0 1 ${150 * Math.sin(Math.PI / 3)} ${-150 * Math.cos(Math.PI / 3)} Z`} fill={rgba(C.lamp, inArc ? 0.85 : 0.45)} />
          {Array.from({length: 60}, (_, i) => <line key={i} x1={0} y1={-160} x2={0} y2={i % 5 ? -152 : -142} stroke={C.ink} strokeWidth={i % 5 ? 2 : 4} transform={`rotate(${i * 6})`} />)}
          <line x1={0} y1={20} x2={0} y2={-140} stroke={C.ink} strokeWidth={8} strokeLinecap="round" transform={`rotate(${ang})`} />
          <circle r={12} fill={C.ink} />
        </g>
      </g>
      {/* a thousand numbered buoys, and one card passed along them */}
      {many > 0 ? <g opacity={many}>
        {Array.from({length: GRID_C * GRID_R}, (_, i) => {
          const c = i % GRID_C, r = Math.floor(i / GRID_C);
          const x = gx0 + c * cellW, y = gy0 + r * cellH;
          const show = clamp01(many * 1.6 - (r / GRID_R) * 0.6);
          return <g key={i} opacity={show}><circle cx={x} cy={y + 4} r={6} fill={C.brass} /><line x1={x} y1={y - 2} x2={x} y2={y - 12} stroke="#9fb0bf" strokeWidth={2} /></g>;
        })}
        {S.on('track', -10) ? (() => {
          const i = cardIdx * 3 + 1, c = i % GRID_C, r = Math.floor(i / GRID_C) + 2;
          const x = gx0 + c * cellW, y = gy0 + r * cellH;
          return <g>
            <circle cx={x} cy={y} r={20} fill="none" stroke={C.lamp} strokeWidth={3} />
            <g transform={`translate(${x + 344 > 1860 ? x - 344 : x + 24},${y - 70})`}><rect x={0} y={0} width={320} height={44} rx={8} fill={C.paper} stroke="#8d8574" strokeWidth={2} /><text x={160} y={31} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} fill={C.ink}>which modem is which?</text></g>
            <PaperLabel x={x} y={y + 48} t={`No. ${String(r * GRID_C + c + 1).padStart(4, '0')}`} size={22} mono />
          </g>;
        })() : null}
        <PaperLabel x={gx0 + GRID_C * cellW / 2} y={gy0 + GRID_R * cellH + 30} t={`${n(M.buoys)} buoys`} size={28} />
      </g> : null}
    </Svg>
    <Pane at="modem" x={100} y={250} s={30}>mobile network, satellite, sound</Pane>
    <Pane at="at" x={100} y={320} s={30}><b style={{fontFamily: MONO}}>AT</b> commands, since {M.since}</Pane>
    <In at="cost" x={100} y={952} from="up">
      <div style={{display: 'flex', gap: 14, alignItems: 'center', whiteSpace: 'nowrap', fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.dim}}>
        <span>the costs:</span>
        {([['cost', 'money'], ['power', 'power'], ['track', 'keeping track']] as [string, string][]).map(([k, w]) => <span key={k} style={{opacity: S.on(k) ? 1 : 0.15, color: C.ink, background: C.paper, borderRadius: 8, padding: '4px 14px'}}>{w}</span>)}
      </div>
    </In>
    <In at="window" out="thousands" x={1240} y={850} from="fade"><div style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.text, whiteSpace: 'nowrap', background: 'rgba(8,16,26,0.86)', borderRadius: 10, padding: '6px 16px'}}>listening window: {M.window_min} minutes</div></In>
    <Illus x={1600} y={40} at="t0" />
    {S.on('window') && !S.on('thousands', 20) ? <Illus x={1600} y={92} at="window" t="for example" /> : null}
    <H at="t0">Further out: modems</H>
  </>;
};
