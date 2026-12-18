// S2 a mutex that sleeps
import React, {useMemo} from 'react';
import {RoundedBox} from '@react-three/drei';
import {C, FONT, MONO, rgba, useS, Sv, Tx, Lbl, Arena, Ice, Skater, SkaterDefs, Booth, Tally, Panel, DressRoom, BenchTop, Sleeper, Zz,
  RK, O, TH, mix, cl01, seg, smooth, monoStack} from '../world';
import {Illus, Note} from '../series';
import {RustCard, rustGeom} from '../rustkit';
import {Stage3D, useFontsReady, textTexture, project, THREE, V3} from '../lib3d';
import * as code from '../code';

// ------------------------------------------------------------------ S0201 one lamp becomes thirty-two (three.js)
const fib = (n: number, r: number, c: V3): V3[] => Array.from({length: n}, (_, i) => {
  const y = 1 - (i + 0.5) * 2 / n, rr = Math.sqrt(1 - y * y), th = i * 2.39996;
  return [c[0] + Math.cos(th) * rr * r, c[1] + y * r, c[2] + Math.sin(th) * rr * r];
});
const LAMP: V3 = [0, 0.75, 0];
export const S0201: React.FC = () => {
  const S = useS();
  const P: V3 = [0, 0.2, 6.2], L: V3 = [0, 0, 0];
  const start = useMemo(() => fib(32, 0.75, LAMP), []);
  const split = S.ease('bits', 30), fold = S.ease('bits', 30, 34);
  const val = S.on('one') ? 1 : 0;
  const rowFade = 1 - S.lin('one', 20, 70);
  const lit = !S.on('bits') && Math.floor(S.f / 40) % 2 === 0;
  const rowY = mix(-0.35, -0.55, fold);
  const cubes = start.map((s, i) => {
    const row: V3 = [(i - 15.5) * 0.165, rowY, 0];
    return [mix(s[0], row[0], split), mix(s[1], row[1], split), mix(s[2], row[2], split)] as V3;
  });
  const panelO = fold;
  const [px, py] = project([0, 0.95, 0], P, L, 40, 800, 560);
  const [rx, ry] = project([-2.6, rowY, 0], P, L, 40, 800, 560);
  return <>
    <Arena light={[70, 30]} />
    <RustCard code={code.MX_STRUCT} x={100} y={130} s={28} at={0} hl={[{line: 3, at: 'bits'}, {line: 1, at: 'zero', out: 'one'}, {line: 2, at: 'one', out: 'safe'}, {line: 7, at: 'safe', out: 'guard'}, {line: 9, at: 'guard'}, {line: 10, at: 'guard'}, {line: 11, at: 'guard'}]} />
    <Lbl x={100} y={690} s={26} wt={700} c={C.dim} o={S.lin('guard', 12)}>as for the spin lock:</Lbl>
    <RustCard code={code.MX_DEREF} x={100} y={732} s={26} at="guard" d={6} style={{opacity: 0.55}} border={C.slate} />
    <RustCard code={code.MX_DEREFMUT} x={880} y={732} s={26} at="guard" d={10} style={{opacity: 0.55}} border={C.slate} />
    <div style={{position: 'absolute', left: 1020, top: 130, width: 800, height: 560, borderRadius: 18, overflow: 'hidden', background: '#0e1014'}}>
      <Stage3D p={P} look={L} fov={40} w={800} h={560}>
        <color attach="background" args={['#0e1014']} />
        <pointLight position={[0, 2.5, 3]} intensity={18} color="#fff1dc" />
        <mesh position={[0, -1.6, -1]} receiveShadow><boxGeometry args={[9, 0.5, 0.3]} /><meshStandardMaterial color="#5a6375" roughness={0.7} /></mesh>
        <mesh position={[0, -1.33, -0.84]}><boxGeometry args={[9, 0.06, 0.08]} /><meshStandardMaterial color={RK.rail} /></mesh>
        <mesh position={[0, 2.2, 0]}><cylinderGeometry args={[0.02, 0.02, 2.2 * (1 - split) + 0.01]} /><meshStandardMaterial color="#8d95a5" /></mesh>
        {split < 0.98 ? <mesh position={LAMP} scale={1 - split}><sphereGeometry args={[0.75, 48, 32]} /><meshStandardMaterial color={lit ? C.gold : '#3a3530'} emissive={C.gold} emissiveIntensity={lit ? 1.1 : 0} roughness={0.35} toneMapped={!lit} /></mesh> : null}
        {split > 0 ? cubes.map((c, i) => { const on = fold >= 1 && ((val >> (31 - i)) & 1) === 1; return <mesh key={i} position={c} rotation={[split * Math.PI * 0.5 * (1 - fold), 0, 0]} castShadow>
          <boxGeometry args={[0.13, 0.13, 0.13]} /><meshStandardMaterial color={on ? C.gold : '#8a93a6'} emissive={C.gold} emissiveIntensity={on ? 1.2 : 0} toneMapped={!on} transparent opacity={fold >= 1 ? rowFade : 1} /></mesh>; }) : null}
      </Stage3D>
      <Lbl x={0} y={470} w={800} s={28} wt={700} c={C.dim} center o={1 - S.lin('bits', 10)}>the spin lock's state: one bool</Lbl>
    </div>
    <Panel x={1020 + px - 110} y={130 + py - 60} w={220} label="state" v={val} o={panelO} />
    {fold > 0 ? <Lbl x={1020 + rx - 20} y={130 + ry + 22} w={600} s={26} wt={700} c={C.gold} o={fold * rowFade}>32 bits: an AtomicU32</Lbl> : null}
    <Lbl x={1060} y={606} w={360} s={30} wt={700} c={C.text} o={S.lin('zero', 12)}>0: unlocked</Lbl>
    <Lbl x={1440} y={606} w={360} s={30} wt={700} c={C.text} o={S.lin('one', 12)}>1: locked</Lbl>
  </>;
};

// ------------------------------------------------------------------ S0202 a door that reads the board (SVG)
const FL = 880, GX = 1220, DX = 1640;
/** The dressing-room door, side on: hinged at its left edge, swing 0 shut .. 1 open; a round window near the top. */
const Door: React.FC<{swing: number; latched: number; look: number; panel: [number, number]}> = ({swing, latched, look, panel}) => {
  const w = 150 * (1 - 0.8 * swing), h = 330, x = DX, y = FL - h;
  return <g>
    <rect x={DX - 14} y={y - 14} width={178} height={h + 14} fill="none" stroke={RK.wall} strokeWidth={14} />
    <rect x={DX} y={y} width={150} height={h} fill="#0b0d11" />
    <g>
      <rect x={x} y={y} width={w} height={h} fill={RK.wood} stroke={RK.woodD} strokeWidth={3} />
      <rect x={x + w * 0.12} y={y + 130} width={w * 0.76} height={170} fill="none" stroke={RK.woodD} strokeWidth={2} opacity={0.6} />
      <ellipse cx={x + w / 2} cy={y + 64} rx={w * 0.26} ry={34} fill="#1d2633" stroke="#8d95a5" strokeWidth={4} />
      <ellipse cx={x + w / 2 - 6} cy={y + 56} rx={w * 0.08} ry={10} fill="#fff" opacity={0.25} />
      <circle cx={x + w * 0.86} cy={y + 180} r={7} fill="#c9d1dc" />
      {latched > 0 ? <rect x={x + w - 4} y={y + 168} width={22 * latched} height={14} rx={3} fill="#c9d1dc" /> : null}
    </g>
    {look > 0 ? <line x1={x + w / 2} y1={y + 64} x2={panel[0]} y2={panel[1]} stroke={C.gold} strokeWidth={3} strokeDasharray="9 8" opacity={look} /> : null}
  </g>;
};
export const S0202: React.FC = () => {
  const S = useS();
  const A1 = S.at('already'), M1 = S.at('moment'), R1 = S.at('released');
  // first run: walk gate -> door (already..moment), door shuts and latches (moment..+30)
  const walk1 = smooth(seg(S.f, A1, M1));
  const shut1 = smooth(seg(S.f, M1, M1 + 18));
  const look1 = S.f >= M1 && S.f < R1 ? Math.sin(Math.PI * seg(S.f, M1 + 10, M1 + 40)) : 0;
  const latch1 = S.f >= R1 ? 0 : seg(S.f, M1 + 28, M1 + 36);
  // second run: reset to the gate; walking, the panel flips to 0; the door, glancing as it shuts, bounces open; the skater turns
  const run2 = S.f >= R1;
  const walk2 = smooth(seg(S.f, R1 + 4, R1 + 46));
  const flip = S.f >= R1 + 24;
  const close2 = seg(S.f, R1 + 40, R1 + 54), bounce = seg(S.f, R1 + 58, R1 + 72);
  const look2 = run2 ? Math.sin(Math.PI * seg(S.f, R1 + 44, R1 + 70)) : 0;
  const back = smooth(seg(S.f, R1 + 74, R1 + 120));
  let sx: number, asleep = 0;
  if (!run2) { sx = mix(GX + 60, DX - 30, walk1) + (shut1 > 0 ? mix(0, 110, smooth(seg(S.f, M1, M1 + 14))) : 0); asleep = seg(S.f, M1 + 36, M1 + 50); }
  else sx = mix(mix(GX + 60, DX - 60, walk2), GX + 60, back);
  const hidden = !run2 && shut1 > 0.6;
  const swing = !run2 ? (S.f < A1 ? 0.1 : S.f < M1 ? 1 : 1 - shut1) : (S.f < R1 + 40 ? 1 : bounce > 0 ? smooth(bounce) : 1 - smooth(close2) * 0.85);
  const panelV = run2 ? (flip ? 0 : 1) : 1;
  const panel: [number, number] = [1460, 250];
  const chip = (t: string, c: string, o: number, x: number) => o > 0 ? <g opacity={o}><rect x={x - 110} y={FL - 150} width={220} height={46} rx={10} fill={C.panel} stroke={c} strokeWidth={2} /><Tx x={x} y={FL - 117} s={26} f={MONO} w={700} c={c}>{t}</Tx></g> : null;
  const caps: [string, string, string][] = [['already', 'old value 1: call wait(&state, 1)', C.text], ['moment', 'wait looks again as it sleeps: still 1, so sleep', C.text], ['released', 'now 0: wait returns straight away', C.gold], ['slip', 'no wake-up can slip through the gap', C.green]];
  return <>
    <Arena light={[70, 40]} />
    <RustCard code={code.MX_LOCK} x={100} y={150} s={30} at={0} hl={[{line: 2, at: 'swap', color: O.acq, out: 'already'}, {line: 5, at: 'already'}]} />
    <Sv>
      <SkaterDefs />
      <rect x={1150} y={FL} width={700} height={20} fill={RK.rubber} />
      <rect x={1150} y={FL + 20} width={700} height={40} fill="#191c22" />
      {/* the gate in the boards, side on */}
      <rect x={GX - 70} y={FL - 120} width={60} height={120} fill={RK.board} />
      <rect x={GX - 70} y={FL - 128} width={60} height={10} fill={RK.rail} />
      <rect x={GX - 10} y={FL - 120} width={10} height={120} fill={RK.boardD} />
      <rect x={1150} y={FL - 120} width={GX - 1220} height={120} fill={RK.board} />
      <Door swing={swing} latched={latch1} look={Math.max(look1, look2)} panel={[panel[0] + 80, panel[1] + 90]} />
      {!hidden ? <Sleeper x={sx} y={FL - 34} r={34} c={TH.B} asleep={0} /> : null}
      {chip('swap(1) → 1', O.acq, S.lin('swap', 10) * (1 - S.lin('already', 10, 30)), GX + 60)}
      {chip('sees 0: back', C.gold, run2 ? seg(S.f, R1 + 70, R1 + 80) : 0, sx)}
      {hidden ? <Zz x={DX + 60} y={FL - 360} f={S.f} o={asleep} seed="s202" /> : null}
      {hidden && asleep > 0 ? <Tx x={DX + 75} y={FL + 52} s={26} w={700} c={C.dim} o={asleep}>asleep behind the door</Tx> : null}
    </Sv>
    <Panel x={panel[0]} y={panel[1]} w={160} label="state" v={panelV} s={64} />
    <div style={{position: 'absolute', left: 100, top: 660, width: 1000}}>
      {caps.map(([k, t, c], i) => <div key={i} style={{fontFamily: FONT, fontSize: 32, fontWeight: 700, color: c, marginBottom: 18, opacity: S.lin(k, 12)}}>{t}</div>)}
    </div>
  </>;
};

// ------------------------------------------------------------------ S0203 a tap on one shoulder (SVG)
const ICE2 = {x: 1210, y: 140, w: 600, h: 330};
const GATE2: [number, number] = [1510, 470], DOOR2: [number, number] = [1510, 640], ON: [number, number] = [1510, 300];
const SEAT = [760, 960, 1160, 1360].map(x => [x, 945] as [number, number]);
const path = (pts: [number, number][], t: number): [number, number] => {
  const n = pts.length - 1, k = Math.min(n - 1, Math.floor(t * n)), u = smooth(t * n - k);
  return [mix(pts[k][0], pts[k + 1][0], u), mix(pts[k][1], pts[k + 1][1], u)];
};
export const S0203: React.FC = () => {
  const S = useS();
  const wake = S.at('wake'), grab = S.at('grab');
  const E1 = Math.max(S.at('next'), wake + 90), E3 = Math.max(grab, E1 + 160), E2 = Math.round((E1 + E3) / 2);
  const E = [wake, E1, E2, E3];
  const st = S.f >= S.at('store');
  // the orange skater who holds the lock at the start leaves on "store"
  const leave0 = smooth(seg(S.f, S.at('store'), S.at('store', 40)));
  const o0 = path([ON, GATE2, [1700, 560]], leave0);
  const skaters: React.ReactNode[] = [];
  let panel = st ? 0 : 1;
  let tapTo = -1, tapP = 0;
  const lampOn = E.some(e => S.f >= e && S.f < e + 14) ? 1 : 0;
  E.forEach((e, i) => { if (S.f >= e && S.f < e + 26) { tapTo = i; tapP = seg(S.f, e, e + 12); } });
  let tally = E.filter(e => S.f >= e).length;
  const sleeperNodes = SEAT.map((s, i) => {
    const e = E[i], k = S.f - e;
    if (k < (i === 3 ? 8 : 15)) return <g key={i}><Skater x={s[0]} y={s[1]} c={[TH.B, TH.C, TH.B, TH.D][i]} a={-90} dim={0.6} r={30} />
      <circle cx={s[0] + 22} cy={s[1] - 18} r={9} fill={k >= 12 ? RK.coral : '#4a4f5c'} stroke="#1a1d24" strokeWidth={2} />
      <Zz x={s[0] + 20} y={s[1] - 34} f={S.f} seed={'s203' + i} /></g>;
    const c = [TH.B, TH.C, TH.B, TH.D][i];
    if (i < 3) {
      const nxt = E[i + 1];
      const walk = seg(S.f, e + 15, e + 75);
      let p = path([s, [s[0], 760], [DOOR2[0], 760], DOOR2, GATE2, ON], walk);
      if (S.f >= nxt) p = path([ON, GATE2, [1720, 560]], smooth(seg(S.f, nxt, nxt + 40)));
      if (S.f >= nxt + 40) return null;
      if (walk >= 0.93 && S.f < nxt) panel = 1;
      return <Skater key={i} x={p[0]} y={p[1]} c={c} a={-90} r={24} />;
    }
    // the last one: woken, it reaches the gate to find the panel at 1 and turns back
    const walk = seg(S.f, e + 8, e + 40), back = seg(S.f, e + 48, e + 80);
    const p = back > 0 ? path([GATE2, DOOR2, [DOOR2[0], 760], [s[0], 760], s], back) : path([s, [s[0], 760], [DOOR2[0], 760], DOOR2, [GATE2[0], GATE2[1] + 22]], walk);
    return <Skater key={i} x={p[0]} y={p[1]} c={c} a={back > 0 ? 90 : -90} r={24} dim={back >= 1 ? 0.5 : 0} />;
  });
  // the slate skater who was never asleep: waits in the corridor, then steps on just before the woken one arrives
  const sl = smooth(seg(S.f, E3 - 4, E3 + 24));
  const slP = path([[1650, 560], GATE2, ON], sl);
  if (S.f >= E3 + 22) panel = 1;
  skaters.push(<Skater key="sl" x={slP[0]} y={slP[1]} c={TH.C} a={-120} r={24} o={S.lin('grab', 10, -70)} ring={C.slate} />);
  const finalLook = S.f >= E3 + 38 ? 1 : 0;
  return <>
    <Arena light={[60, 50]} />
    <RustCard code={code.MX_DROP} x={100} y={150} s={30} at={0} hl={[{line: 3, at: 'store', color: O.rel, out: 'wake'}, {line: 5, at: 'wake'}]} />
    <Sv>
      <SkaterDefs />
      <rect x={GATE2[0] - 45} y={GATE2[1]} width={90} height={DOOR2[1] - GATE2[1]} fill={RK.rubber} />
      <rect x={GATE2[0] + 45} y={530} width={250} height={60} fill={RK.rubber} />
      <Ice x={ICE2.x} y={ICE2.y} w={ICE2.w} h={ICE2.h} r={90} id="s203" />
      <rect x={GATE2[0] - 36} y={GATE2[1] - 8} width={72} height={16} fill={RK.rubber} />
      <DressRoom x={600} y={DOOR2[1]} w={1000} h={350} doorX={DOOR2[0] - 40} dw={80} door={0.6} id="s203r" label={false} />
      <Booth x={320} y={720} s={1.1} lamp={lampOn} id="s203b" />
      {S.on('store') && leave0 < 1 ? <Skater x={o0[0]} y={o0[1]} c={TH.A} a={90} r={24} /> : !S.on('store') ? <Skater x={ON[0]} y={ON[1]} c={TH.A} a={0} r={24} /> : null}
      {sleeperNodes}
      {skaters}
      {tapTo >= 0 ? (() => { const s = SEAT[tapTo], x0 = 330, y0 = 640, x1 = s[0] + 22, y1 = s[1] - 18; const cx = (x0 + x1) / 2, cy = Math.min(y0, y1) - 140;
        const bx = (1 - tapP) ** 2 * x0 + 2 * (1 - tapP) * tapP * cx + tapP ** 2 * x1, by = (1 - tapP) ** 2 * y0 + 2 * (1 - tapP) * tapP * cy + tapP ** 2 * y1;
        return <g><path d={`M${x0},${y0} Q${cx},${cy} ${x1},${y1}`} fill="none" stroke={RK.coral} strokeWidth={3} strokeDasharray="6 8" opacity={0.7} /><circle cx={bx} cy={by} r={10} fill={RK.coral} /></g>; })() : null}
      {finalLook > 0 ? <Tx x={1000} y={720} s={28} w={700} c={C.gold} o={finalLook} a="start">panel says 1: back to the bench</Tx> : null}
    </Sv>
    <Panel x={1240} y={170} w={150} s={52} label="state" v={panel} />
    <Tally x={210} y={850} w={240} s={34} v={tally} label="wake calls" />
    <Lbl x={100} y={580} w={1000} s={30} wt={700} c={C.text} o={S.lin('only', 12)}>one wake per unlock: only one can take the lock</Lbl>
  </>;
};

// ------------------------------------------------------------------ S0204 clear ice (T04 Glass, three.js)
const BARS = [RK.board, RK.rail, RK.rose, RK.blue, RK.board, RK.res, RK.rail, RK.line, RK.board, RK.blue, RK.rail];
const Tag: React.FC<{tex: THREE.Texture; pos: V3; rot: V3; o: number}> = ({tex, pos, rot, o}) => o <= 0 ? null : (
  <mesh position={pos} rotation={rot}><planeGeometry args={[1.0, 0.42]} /><meshBasicMaterial map={tex} transparent opacity={o} toneMapped={false} side={THREE.DoubleSide} /></mesh>
);
export const S0204: React.FC = () => {
  const S = useS();
  const ready = useFontsReady();
  const tex = useMemo(() => ready ? ['wait', 'wake'].map(t => textTexture([t], {color: '#2a3340', bg: '#f2f6fa', size: 120, font: 'mono', w: 360, h: 150, x: 180, y0: 78, align: 'center', weight: 700})) : null, [ready]);
  const clear = S.ease('delete', 36);
  const peel = (d: number) => seg(S.f, S.at('delete', 8 + d), S.at('delete', 60 + d));
  const blink = Math.floor(S.f / 20) % 2 === 0;
  const P: V3 = [0, 1.4, 7.6], L: V3 = [0, 0.4, 0];
  const strike = (k: string) => S.ease(k, 16);
  const gl = rustGeom(100, 150, 28), gd = rustGeom(100, 440, 28);
  return <>
    <Arena light={[70, 40]} />
    <RustCard code={code.MX_LOCK_LOOP} x={100} y={150} s={28} at={0} dimLines={[{lines: [3], at: 'delete'}]} />
    <RustCard code={code.MX_DROP_BODY} x={100} y={440} s={28} at={0} d={6} dimLines={[{lines: [3], at: 'delete'}]} />
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      {strike('delete') > 0 ? <><line x1={gl.colX(4) - 6} y1={gl.lineY(3)} x2={gl.colX(4) + (gl.colX(25) - gl.colX(4)) * strike('delete') + 6} y2={gl.lineY(3)} stroke={C.slate} strokeWidth={5} strokeLinecap="round" />
      <line x1={gd.colX(0) - 6} y1={gd.lineY(3)} x2={gd.colX(0) + (gd.colX(28) - gd.colX(0)) * strike('delete') + 6} y2={gd.lineY(3)} stroke={C.slate} strokeWidth={5} strokeLinecap="round" /></> : null}
    </svg>
    <Lbl x={100} y={694} s={26} wt={700} c={C.dim} o={S.lin('spin', 12)}>the spin lock, for comparison</Lbl>
    <RustCard code={code.SPIN_LOOP} x={100} y={736} s={28} at="spin" border={C.slate} />
    <div style={{position: 'absolute', left: 1010, top: 130, width: 810, height: 760, borderRadius: 18, overflow: 'hidden'}}>
      {tex ? <Stage3D p={P} look={L} fov={38} w={810} h={760}>
        <color attach="background" args={['#14171d']} />
        <directionalLight position={[-6, 4, 6]} intensity={1.4} />
        {BARS.map((c, i) => <mesh key={i} position={[(i - 5) * 0.72, 1.2, -3.4]}><boxGeometry args={[0.38, 6.5, 0.2]} /><meshStandardMaterial color={c} roughness={0.6} /></mesh>)}
        <mesh position={[0, -1.45, 0]} receiveShadow><boxGeometry args={[9, 0.28, 2.6]} /><meshStandardMaterial color={RK.rail} roughness={0.5} /></mesh>
        <mesh position={[0, -1.85, 0]}><boxGeometry args={[9, 0.6, 2.4]} /><meshStandardMaterial color={RK.board} /></mesh>
        <mesh position={[0, 0.3, 0]}><sphereGeometry args={[0.62, 40, 28]} /><meshStandardMaterial color={blink ? C.gold : '#3a3530'} emissive={C.gold} emissiveIntensity={blink ? 1.3 : 0} toneMapped={!blink} /></mesh>
        <RoundedBox args={[3.0, 3.0, 3.0]} radius={0.28} smoothness={6} position={[0, 0.2, 0]} rotation={[0.12, -0.38, 0]}>
          <meshPhysicalMaterial transmission={clear > 0 ? 1 : 0.6} thickness={1.3} roughness={mix(0.55, 0.03, clear)} ior={1.31} color="#e6f1ff" />
        </RoundedBox>
        <Tag tex={tex[0]} pos={[-0.55 - peel(0) * 1.6, 1.1 + peel(0) * 2.4, 1.62 + peel(0) * 0.8]} rot={[peel(0) * 0.9, peel(0) * 1.4, 0.12 + peel(0) * 0.8]} o={1 - seg(peel(0), 0.6, 1)} />
        <Tag tex={tex[1]} pos={[0.6 + peel(10) * 1.7, -0.55 + peel(10) * 2.8, 1.62 + peel(10) * 0.8]} rot={[-peel(10) * 0.7, -peel(10) * 1.2, -0.1 - peel(10) * 0.9]} o={1 - seg(peel(10), 0.6, 1)} />
      </Stage3D> : null}
    </div>
    <Lbl x={1010} y={906} w={810} s={30} wt={700} c={C.gold} center o={S.lin('spin', 12) * (1 - S.lin('state', 8))}>inside, still working: the spin lock</Lbl>
    <Lbl x={1010} y={906} w={810} s={30} wt={700} c={C.text} center o={S.lin('state', 12) * (1 - S.lin('opt', 8))}>the state does all the real work</Lbl>
    <Lbl x={1010} y={906} w={810} s={30} wt={700} c={RK.coral} center o={S.lin('opt', 12)}>wait and wake: an optimization</Lbl>
    <Illus x={1010} y={968} t="illustration" />
  </>;
};
