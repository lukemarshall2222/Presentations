// Crashing on purpose, part 2 (S0406 to S0410).
import React from 'react';
import {C, FONT, MONO, H, rgba, useS, Ring} from '../kit';
import {Illus} from '../fx';
import {V, CODE} from '../values';
import {mkProj, Floor, BackWall, Layer, Proj, V3, Box, FloorPatch, sqXZ} from '../world';
import {Drone, TentTag, Label, Crate} from '../props';
import {Code, Pane, clamp01, ez, li, since, smooth, along, lerp} from '../motifs';

// ================================================================ S0406 A tripwire on one square
const WSQ = sqXZ(20, 12) as [number, number]; // the watched square, in the RAM bay
export const S0406: React.FC = () => {
  const S = useS();
  const pr = mkProj({tx: 20.5, tz: -3, dist: 9.5, pitch: 32, fov: 44, cx: 1180, cy: 620});
  const beamOn = S.on('wp') ? ez(S, 'wp', 20) * (S.on('sw') ? 1 - li(S, 'sw', 16) : 1) : 0;
  // hardware: a tag is thrown across the floor; the drone is flying; both freeze the moment the tag crosses the beam
  const T0 = S.at('hw', 8), TF = S.at('hw', 44); // throw starts, crosses the beam
  const frozen = S.f >= TF && !S.on('sw');
  const tt = S.on('hw', 8) ? clamp01((Math.min(S.f, TF) - T0) / (TF - T0)) : 0;
  const throwPath: V3[] = [[16.2, 0.4, 0.2], [18.4, 1.5, -1.6], [WSQ[0] - 0.05, 0.27, WSQ[1]]];
  const tp = along(throwPath, tt, false);
  const dT = S.on('hw') ? clamp01((Math.min(S.f, S.on('sw') ? S.at('sw') : TF) - S.at('hw')) / 80) : 0;
  let dp: number[] = [lerp(16.8, 23.8, dT), 2.1, -6.2];
  // software: no beam; the drone flies back to the square after every step, and a counter crawls
  const SW0 = S.at('sw', 24), TRIP = 40, SWEND = S.at('good', 30);
  const swF = S.on('sw', 24) ? Math.min(S.f, SWEND) - SW0 : -1;
  const steps = swF < 0 ? 0 : Math.floor(swF / TRIP) + 1;
  if (S.on('sw')) {
    const work: V3 = [21.6, 2.3, -6.4], look: V3 = [WSQ[0], 1.4, WSQ[1] + 0.6];
    if (swF < 0) dp = along([[23.8, 2.1, -6.2], work], ez(S, 'sw', 24), false);
    else { const ph = (swF % TRIP) / TRIP; dp = along([work, look, work], ph < 0.5 ? smooth(ph * 2) / 2 : 0.5 + smooth((ph - 0.5) * 2) / 2, false); }
  }
  const pA = pr.p(WSQ[0] - 0.5, 0.25, WSQ[1]), pB = pr.p(WSQ[0] + 0.5, 0.25, WSQ[1]);
  const flash = frozen ? Math.max(0, 1 - (S.f - TF) / 20) : 0;
  const tagP = pr.p(tp[0], tp[1], tp[2]);
  const showTag = S.on('hw', 8) && !S.on('sw', 10);
  return <>
    <BackWall pr={pr} />
    <Floor pr={pr} ppu={70} x0={10} x1={32} z0={-16} z1={4} plates={false} stencils={false} nothing={false}>
      <rect x={WSQ[0] - 0.5} y={WSQ[1] - 0.5} width={1} height={1} fill={rgba(C.teal, 0.25)} stroke={C.teal} strokeWidth={0.05} />
    </Floor>
    <Layer>
      {/* the two little posts and the beam, a hand's height above the square */}
      {beamOn > 0 ? <g opacity={beamOn}>
        {[[WSQ[0] - 0.5, WSQ[1]], [WSQ[0] + 0.5, WSQ[1]]].map(([x, z], i) => { const b = pr.p(x, 0, z), t = pr.p(x, 0.34, z); return <g key={i}>
          <line x1={b[0]} y1={b[1]} x2={t[0]} y2={t[1]} stroke="#3d454e" strokeWidth={0.06 * b[2]} strokeLinecap="round" />
          <circle cx={t[0]} cy={t[1] + 0.09 * t[2]} r={0.035 * t[2]} fill={C.red} /></g>; })}
        <line x1={pA[0]} y1={pA[1]} x2={pB[0]} y2={pB[1]} stroke={C.red} strokeWidth={3 + 6 * flash} opacity={0.9} />
        <line x1={pA[0]} y1={pA[1]} x2={pB[0]} y2={pB[1]} stroke="#ffd0cc" strokeWidth={1.5} />
        {flash > 0 ? <ellipse cx={(pA[0] + pB[0]) / 2} cy={pA[1]} rx={140 * flash + 20} ry={30 * flash + 6} fill={rgba('#ffffff', 0.35 * flash)} /> : null}
      </g> : null}
      <Drone pr={pr} x={dp[0]} y={dp[1]} z={dp[2]} k={1.3} />
      {showTag ? <TentTag x={tagP[0]} y={tagP[1]} h={Math.max(34, 0.4 * tagP[2])} t="10" rot={frozen ? -18 : -18 + tt * 300} /> : null}
      {S.on('hw', 8) && !frozen && !S.on('sw') ? (() => { const a = pr.p(...(along(throwPath, Math.max(0, tt - 0.12), false) as V3)); return <line x1={a[0]} y1={a[1]} x2={tagP[0]} y2={tagP[1] - 10} stroke={rgba(C.chalk, 0.35)} strokeWidth={3} strokeDasharray="6 8" />; })() : null}
    </Layer>
    {frozen ? <Label x={pB[0] + 30} y={pB[1] - 120} c={C.text} s={26} o={li(S, TF, 8)}>halted: the address was touched</Label> : null}
    {S.on('sw', 24) ? (() => { const q = pr.p(WSQ[0] + 0.6, 0, WSQ[1] + 0.6); return <Label x={q[0] + 20} y={q[1] + 20} mono c={C.yellow} s={28}>steps checked: {steps}</Label>; })() : null}
    <Pane at="bp" x={60} y={215} w={600} s={28}><b>breakpoint</b>: stop at a line</Pane>
    <Pane at="wp" x={60} y={300} w={600} s={28}><b>watchpoint</b>: stop when an address is touched</Pane>
    <Pane at="hw" x={60} y={430} w={600} s={28}>in hardware: instant, but only a few</Pane>
    <Pane at="sw" x={60} y={515} w={600} s={28}>in software: checked after every step, very slow</Pane>
    <Illus x={1640} y={975} t="illustration" />
    <H>Watchpoints</H>
  </>;
};

// ================================================================ S0407 The notched card
/** A punched card, landscape, w x h px; its leading (right) edge has one corner cut: notch 'top' or 'bottom'. */
const Card: React.FC<{x: number; y: number; w?: number; h?: number; notch: 'top' | 'bottom'; head: React.ReactNode; body: string; bit: number; ring?: number}> = ({x, y, w = 360, h = 200, notch, head, body, bit, ring = 0}) => {
  const n = 46;
  const pts = notch === 'top' ? `0,0 ${w - n},0 ${w},${n} ${w},${h} 0,${h}` : `0,0 ${w},0 ${w},${h - n} ${w - n},${h} 0,${h}`;
  return <g transform={`translate(${x},${y})`}>
    <polygon points={pts} fill="#eef0ea" stroke="#9aa3ab" strokeWidth={2} transform="translate(5,7)" opacity={0.25} />
    <polygon points={pts} fill="#eef0ea" stroke="#9aa3ab" strokeWidth={2} />
    {Array.from({length: 7}, (_, i) => <rect key={i} x={24 + i * 30} y={h - 46} width={10} height={20} rx={2} fill="#c9cfd4" />)}
    <text x={22} y={46} fontFamily={MONO} fontWeight={800} fontSize={30}>{head}</text>
    <text x={22} y={88} fontFamily={FONT} fontWeight={700} fontSize={26} fill="#20262c">{body}</text>
    <text x={w - 70} y={h - 22} textAnchor="end" fontFamily={MONO} fontWeight={700} fontSize={26} fill="#20262c">bit 0: {bit}</text>
    {ring > 0 ? <ellipse cx={w - 150} cy={h - 31} rx={92} ry={24} fill="none" stroke={C.red} strokeWidth={4} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - ring} /> : null}
  </g>;
};
export const S0407: React.FC = () => {
  const S = useS();
  const RX = 1180, RY = 600, RW = 560, RH = 360; // the reader
  const SLOT = {x: RX, y: RY + 110, h: 220}; // card path: y SLOT.y + 10 .. + 210 // slot on its left face; key notch at the top
  const CW = 360, CHt = 200;
  /** A card fed at frame f0: slides to the slot, hits, bounces back to rest. */
  const feed = (f0: number) => {
    const t = S.f - f0; if (t < 0) return null;
    const restX = 300, hitX = SLOT.x - CW + 8;
    if (t < 24) return lerp(restX, hitX, smooth(t / 24));
    const b = t - 24; return lerp(hitX, restX + 120, 1 - Math.exp(-b / 7) * Math.cos(b / 3.2));
  };
  const f1 = S.at('sp', 30), f2 = S.at('insn', 60);
  const x1 = feed(f1), x2 = feed(f2);
  const hit1 = f1 + 24, hit2 = f2 + 24;
  const lamp = (S.f >= hit1 && S.f < hit1 + 40 ? 1 - (S.f - hit1) / 40 : 0) + (S.f >= hit2 ? Math.max(0, 1 - (S.f - hit2) / 40) : 0) + (S.on('usage') ? li(S, 'usage', 8) : 0);
  const oddR = ez(S, 'odd', 20, 10);
  const shake = (h: number) => (S.f >= h && S.f < h + 10 ? Math.sin((S.f - h) * 2.4) * 6 * (1 - (S.f - h) / 10) : 0);
  const sh = shake(hit1) + shake(hit2);
  const card2Out = x2 !== null; // the first card is set aside when the second comes
  return <>
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      <defs><radialGradient id="lamp7" cx="0.5" cy="0.4" r="0.6"><stop offset="0" stopColor="#f4f7fa" stopOpacity={0.1} /><stop offset="1" stopColor="#f4f7fa" stopOpacity={0} /></radialGradient></defs>
      <ellipse cx={1250} cy={640} rx={720} ry={420} fill="url(#lamp7)" />
      {/* the reader */}
      <g transform={`translate(${sh},0)`}>
        <rect x={RX} y={RY} width={RW} height={RH} rx={18} fill="#3b434c" stroke="#56616c" strokeWidth={3} />
        <rect x={RX + 24} y={RY + 24} width={RW - 120} height={44} rx={8} fill="#2a3037" />
        <text x={RX + (RW - 96) / 2} y={RY + 56} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={26} letterSpacing={3} fill={C.dim}>CODE READER</text>
        {/* the slot, seen edge-on as a dark mouth with its key at the top */}
        <path d={`M ${SLOT.x} ${SLOT.y + 46} L ${SLOT.x + 34} ${SLOT.y} L ${SLOT.x + 60} ${SLOT.y} L ${SLOT.x + 60} ${SLOT.y + SLOT.h} L ${SLOT.x} ${SLOT.y + SLOT.h} Z`} fill="#101316" stroke={oddR > 0 ? C.teal : '#7d8995'} strokeWidth={3 + 2 * oddR} />
        <polygon points={`${SLOT.x},${SLOT.y} ${SLOT.x + 34},${SLOT.y} ${SLOT.x},${SLOT.y + 46}`} fill={oddR > 0 ? C.teal : '#7d8995'} />
        {/* the fault lamp */}
        {lamp > 0 ? <circle cx={RX + RW - 52} cy={RY + 46} r={54} fill={rgba(C.red, 0.25 * Math.min(1, lamp))} /> : null}
        <circle cx={RX + RW - 52} cy={RY + 46} r={20} fill={lamp > 0 ? C.red : '#5a2a27'} stroke="#2a1514" strokeWidth={3} />
      </g>
      {/* the cards: both have bit 0 = 0, so their cut corner is at the bottom: the wrong side */}
      {x1 !== null ? <g opacity={card2Out ? 1 - li(S, f2 - 12, 12) : 1}><Card x={x1} y={SLOT.y + 10} w={CW} h={CHt} notch="bottom" head={<tspan fill={C.addr}>address 0</tspan>} body={V.jumps[0].holds} bit={V.jumps[0].bit0} ring={card2Out ? 0 : oddR} /></g> : null}
      {x2 !== null ? <Card x={x2} y={SLOT.y + 10} w={CW} h={CHt} notch="bottom" head={<tspan fill="#9b7a12">{V.insn}</tspan>} body="copied from a variable" bit={V.jumps[1].bit0} ring={oddR} /> : null}
    </svg>
    {S.on('odd', 10) ? <Label x={RX + 90} y={RY + 96} c={C.teal} s={26} o={li(S, 'odd', 12, 10)}>key: bit 0 must be 1</Label> : null}
    {S.on('usage') ? <Label x={RX + RW / 2} y={RY + RH + 14} anchor="middle" c="#ff8a80" s={28} o={li(S, 'usage', 10)}>usage fault</Label> : null}
    <Code x={90} y={215} text={CODE.badjump} s={28} hl={S.on('insn') ? [3, 4] : S.on('fun') ? [0, 1] : []} />
    <Pane at="sp" x={90} y={470} w={800} s={28}>Cortex-M: address 0 holds the starting stack pointer, not code</Pane>
    <Pane at="odd" x={960} y={470} w={760} s={28}>a code address must be odd: both jumps fault at once</Pane>
    <Illus x={90} y={975} t="illustration" />
    <H>Code that can't be run</H>
  </>;
};

// ================================================================ the byte row on the apron (S0408 to S0410): here one square is one byte
const RX0 = 6, RZ = 5; // squares i = 0..7 at x RX0 + i .. RX0 + i + 1, z RZ - 0.5 .. RZ + 0.5
const sqX = (i: number) => RX0 + i + 0.5;
const ROWCAM = {tx: 10, tz: 5.4, dist: 9.4, pitch: 30, fov: 44, cx: 960, cy: 740};
const ByteRow: React.FC<{pr: Proj; hot?: number; children?: React.ReactNode}> = ({pr, hot = 0, children}) => (
  <Floor pr={pr} ppu={110} x0={2} x1={18} z0={-1} z1={9} plates={false} stencils={false} pools={[0, 0, 0, 1, 1]}>
    {Array.from({length: 8}, (_, i) => <g key={i}>
      <rect x={RX0 + i + 0.04} y={RZ - 0.46} width={0.92} height={0.92} fill="#454c54" stroke={C.chalk} strokeWidth={0.03} opacity={0.9} />
      <text x={sqX(i)} y={RZ + 0.86} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={0.26} fill={C.addr}>{i}</text>
    </g>)}
    {/* the word boundaries: a thick line at the start of every group of four */}
    {[0, 4, 8].map(i => <rect key={i} x={RX0 + i - 0.06} y={RZ - 0.62} width={0.12} height={1.24} fill={i === 4 && hot > 0 ? C.red : C.chalk} opacity={i === 4 && hot > 0 ? 0.6 + 0.4 * hot : 0.9} />)}
    <text x={RX0 - 0.3} y={RZ + 0.86} textAnchor="end" fontFamily={FONT} fontWeight={700} fontSize={0.26} fill={C.addr}>offset</text>
    {children}
  </Floor>
);
/** The forklift: body behind the row, forks pointing at the camera, centred on x, forks lifted by lift. */
const Forklift: React.FC<{pr: Proj; x: number; back?: number; lift?: number; light?: number}> = ({pr, x, back = 0, lift = 0, light = 0}) => {
  const z = RZ - 1.9 - back, fy = 0.08 + lift;
  const l = pr.p(x + 0.5, 1.95, z + 0.2), s = l[2];
  return <g>
    <Box pr={pr} x={x} y={0.15} z={z - 0.4} w={1.7} h={0.85} d={1.2} c="#6a7f95" />
    <Box pr={pr} x={x} y={1.0} z={z - 0.5} w={1.2} h={0.9} d={0.9} c="#3d4a57" />
    <Box pr={pr} x={x - 0.55} y={0} z={z + 0.35} w={0.1} h={1.9} d={0.1} c="#56616c" />
    <Box pr={pr} x={x + 0.55} y={0} z={z + 0.35} w={0.1} h={1.9} d={0.1} c="#56616c" />
    <Box pr={pr} x={x} y={fy} z={z + 0.45} w={4.0} h={0.1} d={0.08} c="#2a3037" />
    {[-1.5, -0.5, 0.5, 1.5].map(dx => <Box key={dx} pr={pr} x={x + dx} y={fy} z={z + 0.45 + 0.95} w={0.12} h={0.05} d={1.9} c="#8a96a2" />)}
    <circle cx={l[0]} cy={l[1]} r={Math.max(7, 0.09 * s)} fill={light > 0 ? C.red : '#5a2a27'} />
    {light > 0 ? <circle cx={l[0]} cy={l[1]} r={Math.max(20, 0.3 * s)} fill={rgba(C.red, 0.3 * light)} /> : null}
  </g>;
};
const BYTES = V.endian.bytes as string[];
const ByteCrates: React.FC<{pr: Proj; lift?: (i: number) => number; read?: (i: number) => number; rope?: number; tags?: boolean}> = ({pr, lift = () => 0, read = () => 0, rope = 0, tags = true}) => <>
  {BYTES.map((b, i) => <Crate key={i} pr={pr} x={sqX(i)} y={lift(i)} z={RZ} w={0.7} h={0.55} d={0.7} c={read(i) > 0 ? '#c9a66f' : '#9a7a4f'} />)}
  {rope > 0 ? (() => { const y = 0.3; const pts = [[sqX(1) - 0.4, RZ + 0.4], [sqX(4) + 0.4, RZ + 0.4]].map(([x, z]) => pr.p(x, y, z));
    return <line x1={pts[0][0]} y1={pts[0][1]} x2={pts[0][0] + (pts[1][0] - pts[0][0]) * rope} y2={pts[1][1]} stroke="#d9b77a" strokeWidth={7} strokeLinecap="round" />; })() : null}
  {tags ? BYTES.map((b, i) => { const p = pr.p(sqX(i), 0.55 + lift(i), RZ); return <TentTag key={i} x={p[0]} y={p[1] + 4} h={Math.max(40, 0.32 * p[2])} t={b} />; }) : null}
</>;

// ================================================================ S0408 Forks across the line
export const S0408: React.FC = () => {
  const S = useS();
  const pr = mkProj(ROWCAM);
  // 1: an aligned group, lifted cleanly
  const up = (k: string | number, d: number, dur = 16) => ez(S, k, dur, d);
  let fx = sqX(1.5), back = 0, lift = 0, light = 0;
  let lifted: (i: number) => number = () => 0;
  const a1 = up('t0', 30) - up('t0', 110);
  if (!S.on('mid')) { fx = sqX(1.5); back = 1 - up('t0', 0, 24); lift = 0.6 * a1; lifted = i => (i < 4 ? 0.6 * a1 : 0); }
  else {
    // 2: told to start at the second square: back off, shift one along, come in across the line
    const shift = up('mid', 10, 30), inn = up('bound', 0, 24);
    fx = lerp(sqX(1.5), sqX(2.5), shift); back = S.on('bound') ? 1 - inn : Math.max(up('mid', 0, 12) * 1, 0);
    if (S.on('slow') && !S.on('fault')) {
      // outcome 1: two trips, slowly
      const t1 = up('slow', 6, 20) - up('slow', 40, 20), t2 = up('slow', 66, 20) - up('slow', 96, 20);
      lift = 0.6 * Math.max(t1, t2); lifted = i => (i >= 1 && i <= 3 ? 0.6 * t1 : i === 4 ? 0.6 * t2 : 0);
    }
    if (S.on('fault') && !S.on('split')) light = li(S, 'fault', 6, 8);
  }
  const shake = S.on('fault', 8) && !S.on('fault', 20) ? Math.sin(since(S, 'fault', 8) * 2.2) * 0.04 : 0;
  const hot = S.on('bound') && !S.on('slow') ? 0.5 + 0.5 * Math.sin(since(S, 'bound') / 5) : S.on('bound') ? 1 : 0;
  const trip = S.on('slow', 6) && !S.on('fault') ? (S.f < S.at('slow', 60) ? 1 : 2) : 0;
  // outcome 3: a dotted route, already split into two loads
  const route = ez(S, 'split', 30);
  const loads = [[1, 3], [4, 4]];
  const ul = pr.p(sqX(2.5), 0, RZ - 1.8);
  return <>
    <BackWall pr={pr} />
    <ByteRow pr={pr} hot={hot}>
      {route > 0 ? loads.map(([a, b], k) => <rect key={k} x={RX0 + a + 0.08} y={RZ - 0.5 - k * 0.0} width={(b - a + 1) - 0.16} height={1} rx={0.12} fill="none" stroke={k ? C.teal : C.yellow} strokeWidth={0.06} strokeDasharray="0.16 0.12" opacity={route} />) : null}
      {route > 0 ? loads.map(([a, b], k) => { const cx = RX0 + (a + b + 1) / 2; return <path key={'r' + k} d={`M ${sqX(2.5) + (k ? 0.4 : -0.4)} ${RZ - 1.6} Q ${cx} ${RZ - 1.2} ${cx} ${RZ - 0.55}`} fill="none" stroke={k ? C.teal : C.yellow} strokeWidth={0.05} strokeDasharray="0.14 0.1" opacity={route} />; }) : null}
    </ByteRow>
    <Layer>
      <Forklift pr={pr} x={fx + shake} back={back} lift={lift} light={light} />
      <ByteCrates pr={pr} lift={lifted} />
    </Layer>
    {route > 0 ? loads.map(([a, b], k) => { const p = pr.p(RX0 + (a + b + 1) / 2, 0, RZ + 0.5); return <Label key={k} x={p[0]} y={p[1] + 56} anchor="middle" s={24} c={k ? C.teal : C.yellow} o={route}>load {k + 1}</Label>; }) : null}
    {trip ? <Label x={ul[0]} y={ul[1] - 150} anchor="middle" s={26} c={C.text}>trip {trip} of 2</Label> : null}
    <Label x={1840} y={985} anchor="end" s={20} c={C.dim}>here, one square = one byte</Label>
    <Code x={90} y={215} text={CODE.unaligned} s={28}
      extra={{0: S.on('trim') ? <span style={{fontFamily: MONO, color: C.dim, opacity: li(S, 'trim', 12)}}>  → <span style={{color: '#8fc3ec'}}>uint8_t</span>: <span style={{color: '#f0a868'}}>{V.endian.small}</span></span> : null,
        2: S.on('bound') ? <span style={{fontFamily: FONT, fontWeight: 600, color: C.text, opacity: li(S, 'bound', 12)}}>  : 4 bytes, starting 1 past a 4-byte boundary</span> : null}}
      hl={S.on('mid') ? [1, 2] : S.on('trim') ? [0] : []} style={{whiteSpace: 'nowrap'}} />
    <div style={{position: 'absolute', left: 1240, top: 420, display: 'flex', flexDirection: 'column', gap: 12}}>
      {[['slow', 'works slowly'], ['fault', 'faults'], ['split', 'or the compiler splits it']].map(([k, t]) => S.on(k) ?
        <div key={k} style={{opacity: li(S, k, 12), background: 'rgba(12,14,17,0.84)', border: `1.5px solid ${rgba(C.dim, 0.28)}`, borderRadius: 12, padding: '8px 20px', fontFamily: FONT, fontSize: 28, fontWeight: 600, color: k === 'fault' ? '#ff8a80' : C.text, whiteSpace: 'nowrap'}}>{t}</div> : null)}
    </div>
    <Illus x={90} y={975} t="illustration" />
    <H>Unaligned access</H>
  </>;
};

// ================================================================ the split-flap board (S0409, S0410)
/** Eight flaps; chars[i] is what flap i shows (' ' blank); flipT[i] 0..1 is its flip in progress from old[i]. */
const FlapBoard: React.FC<{x: number; y: number; chars: string[]; old?: string[]; flipT?: number[]; ends?: number}> = ({x, y, chars, old, flipT, ends = 0}) => {
  const FW = 84, FH = 118, G = 10;
  const W = 8 * FW + 7 * G + 8 + 70;
  return <div style={{position: 'absolute', left: x, top: y, width: W}}>
    {/* hangers */}
    <div style={{position: 'absolute', left: 60, top: -120, width: 3, height: 120, background: '#4b5560'}} />
    <div style={{position: 'absolute', right: 60, top: -120, width: 3, height: 120, background: '#4b5560'}} />
    <div style={{background: '#1d2227', border: '3px solid #4b5560', borderRadius: 14, padding: '18px 20px', display: 'flex', gap: G, alignItems: 'center', boxShadow: '0 18px 40px rgba(0,0,0,0.5)'}}>
      <span style={{fontFamily: MONO, fontSize: 40, fontWeight: 700, color: C.dim, marginRight: 4}}>0x</span>
      {chars.map((c, i) => {
        const t = flipT ? flipT[i] : 1, o = old ? old[i] : c;
        const showTop = t < 0.5 ? o : c, sy = t < 0.5 ? 1 - t * 2 : (t - 0.5) * 2;
        return <div key={i} style={{position: 'relative', width: FW, height: FH, background: '#0d1013', borderRadius: 8, overflow: 'hidden', marginLeft: i === 4 ? 10 : 0}}>
          <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 78, color: C.yellow, transform: `scaleY(${t >= 1 ? 1 : sy})`}}>{showTop.trim() ? showTop : ''}</div>
          <div style={{position: 'absolute', left: 0, right: 0, top: FH / 2 - 1, height: 2, background: '#000'}} />
        </div>;
      })}
    </div>
    {ends > 0 ? <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 10, opacity: ends, padding: '0 20px 0 90px'}}>
      {['high', 'low'].map(t => <span key={t} style={{fontFamily: FONT, fontWeight: 800, fontSize: 28, color: C.text, background: 'rgba(12,14,17,0.8)', borderRadius: 8, padding: '2px 12px'}}>{t}</span>)}
    </div> : null}
  </div>;
};

// ================================================================ S0409 Pause: which number?
export const S0409: React.FC = () => {
  const S = useS();
  const pr = mkProj(ROWCAM);
  return <>
    <BackWall pr={pr} />
    <ByteRow pr={pr} />
    <Layer><ByteCrates pr={pr} rope={ez(S, 'take', 24)} /></Layer>
    <FlapBoard x={560} y={260} chars={Array(8).fill(' ')} />
    <Pane at="le" x={90} y={440} w={1000} s={28}>little-endian: the first byte in memory is the lowest part of the number</Pane>
    <Pane at="take" x={1150} y={440} w={560} s={30}>4 bytes from offset {V.endian.offset} = <span style={{fontFamily: MONO, color: C.yellow}}>0x????????</span></Pane>
    <Ring x={1730} y={730} r={84} />
    <Label x={1840} y={985} anchor="end" s={20} c={C.dim}>here, one square = one byte</Label>
    <Illus x={90} y={975} t="illustration" />
    <H>Pause: which number?</H>
  </>;
};

// ================================================================ S0410 Answer: EE DD CC BB
export const S0410: React.FC = () => {
  const S = useS();
  const pr = mkProj(ROWCAM);
  const taken = V.endian.taken as string[]; // BB CC DD EE, in memory order
  // each crate is read in turn; its two characters land on the board from the right-hand (low) end
  const at = (k: number) => S.at('t0', 14 + k * 34);
  const chars = Array(8).fill(' '), flipT = Array(8).fill(1), old = Array(8).fill(' ');
  taken.forEach((b, k) => { const f = at(k) + 14; if (S.f >= f) { const p = 6 - 2 * k; chars[p] = b[0]; chars[p + 1] = b[1]; const t = clamp01((S.f - f) / 10); flipT[p] = t; flipT[p + 1] = clamp01((S.f - f - 3) / 10); } });
  const read = (i: number) => { const k = i - V.endian.offset; if (k < 0 || k > 3) return 0; return S.f >= at(k) && S.f < at(k) + 28 ? 1 : 0; };
  const lift = (i: number) => { const k = i - V.endian.offset; if (k < 0 || k > 3) return 0; const t = S.f - at(k); return t >= 0 && t < 28 ? 0.25 * Math.sin(Math.PI * t / 28) : 0; };
  return <>
    <BackWall pr={pr} />
    <ByteRow pr={pr} />
    <Layer><ByteCrates pr={pr} rope={1} read={read} lift={lift} /></Layer>
    <FlapBoard x={560} y={260} chars={chars} old={old} flipT={flipT} ends={li(S, 't0', 12)} />
    <Pane at="rev" x={90} y={505} w={760} s={28}>bytes <span style={{fontFamily: MONO, color: C.yellow}}>{taken.join(' ')}</span> → <span style={{fontFamily: MONO, color: C.yellow}}>{V.endian.le}</span></Pane>
    <Pane at="name" x={960} y={845} w={880} s={28}>the code calls it "{taken[0]} to {taken[3]}": that's the memory order, not the number</Pane>
    <Pane at="big" x={1150} y={505} w={680} s={28}>big-endian: <span style={{fontFamily: MONO, color: C.yellow}}>{V.endian.be}</span></Pane>
    <Label x={1840} y={985} anchor="end" s={20} c={C.dim}>here, one square = one byte</Label>
    <Illus x={90} y={975} t="illustration" />
    <H>Answer: EE DD CC BB</H>
  </>;
};
