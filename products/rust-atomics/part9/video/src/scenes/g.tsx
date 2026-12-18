// S7 a reader-writer lock, part one: the first version, and the writers' counter
import React, {useMemo} from 'react';
import {RoundedBox} from '@react-three/drei';
import {liquidContours} from '@remotion/effects/liquid-contours';
import {C, FONT, MONO, rgba, useS, Sv, Tx, Lbl, Cd, Arena, Ice, Skater, SkaterDefs, Booth, Panel, Resurfacer, Zz,
  RK, O, TH, mix, cl01, seg, smooth, fmt, MEAS} from '../world';
import {Fx, Illus, Note} from '../series';
import {RustCard, CompilerMessage} from '../rustkit';
import {rnd} from '../kit';
import {Stage3D, V3} from '../lib3d';
import * as code from '../code';

const MAX = 4294967295;
const SKC = [TH.A, TH.B, '#d9a3e8', '#e8c46b', '#7fd1c7', '#c98f7a', TH.C];

// ------------------------------------------------------------------ S0701 the public session (three.js)
export const S0701: React.FC = () => {
  const S = useS();
  const Rd = S.at('read'), Cn = S.at('counts'), Zr = S.at('zero'), Lk = S.at('locked');
  const enter = (i: number) => Rd + i * 30;
  const leave = (i: number) => Cn - 70 + i * 16;
  const GATE: V3 = [-2.6, 0.32, 2.15];
  const loopAt = (i: number, f: number): V3 => {
    const a = i * 2.4 + (f - enter(i)) * 0.028, R = 1 + 0.32 * (i % 3);
    return [Math.cos(a) * R * 2.1, 0.32, Math.sin(a) * R * 0.95 - 0.1];
  };
  const pos = (i: number): V3 | null => {
    const e = enter(i), l = leave(i);
    if (S.f < e || S.f >= l + 14) return null;
    const p = loopAt(i, S.f);
    if (S.f < e + 20) { const u = smooth((S.f - e) / 20), q = loopAt(i, e + 20); return [mix(GATE[0], q[0], u), 0.32, mix(GATE[2], q[2], u)]; }
    if (S.f >= l) { const u = smooth((S.f - l) / 14), q = loopAt(i, l); return [mix(q[0], GATE[0], u), 0.32, mix(q[2], GATE[2], u)]; }
    return p;
  };
  const count = SKC.filter((_, i) => S.f >= enter(i) + 10 && S.f < leave(i) + 8).length;
  const roll = smooth(seg(S.f, Lk - 40, Lk + 20));
  const res: V3 = [mix(3.6, 0.6, roll), 0.3, mix(2.6, 0.2, roll)];
  const locked = S.f >= Lk;
  const P: V3 = [0, 5.2, 7.2], L: V3 = [0, 0, 0.4];
  return <>
    <Arena light={[40, 35]} />
    <div style={{position: 'absolute', left: 100, top: 130, width: 1180, height: 620, borderRadius: 18, overflow: 'hidden', background: '#0e1014'}}>
      <Stage3D p={P} look={L} fov={40} w={1180} h={620}>
        <color attach="background" args={['#0e1014']} />
        <pointLight position={[0, 5, 2]} intensity={45} color="#f4f8ff" />
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}><planeGeometry args={[30, 20]} /><meshStandardMaterial color="#1a1d23" /></mesh>
        <RoundedBox args={[9, 0.1, 4.6]} radius={0.05} position={[0, 0.03, 0]}><meshStandardMaterial color="#d3e5f2" roughness={0.18} /></RoundedBox>
        {[[0, -2.35, 9.2, 0.14], [0, 2.35, 9.2, 0.14]].map(([x, z, w, d], i) => <mesh key={i} position={[x, 0.3, z]}><boxGeometry args={[w, 0.5, d]} /><meshStandardMaterial color="#3a4250" /></mesh>)}
        {[-4.6, 4.6].map(x => <mesh key={x} position={[x, 0.3, 0]}><boxGeometry args={[0.14, 0.5, 4.84]} /><meshStandardMaterial color="#3a4250" /></mesh>)}
        <mesh position={[-2.6, 0.32, 2.35]}><boxGeometry args={[0.7, 0.52, 0.2]} /><meshStandardMaterial color="#1a1d23" /></mesh>
        {SKC.map((c, i) => { const p = pos(i); return p ? <mesh key={i} position={p} castShadow><capsuleGeometry args={[0.16, 0.3, 6, 12]} /><meshStandardMaterial color={c} roughness={0.5} /></mesh> : null; })}
        <group position={res} rotation={[0, roll > 0 && roll < 1 ? 0.6 : 0, 0]}>
          <RoundedBox args={[1.1, 0.5, 0.7]} radius={0.12} position={[0, 0.1, 0]}><meshStandardMaterial color={RK.res} roughness={0.4} /></RoundedBox>
          <mesh position={[0.25, 0.48, 0]}><boxGeometry args={[0.4, 0.36, 0.56]} /><meshStandardMaterial color="#1d2b33" /></mesh>
          <mesh position={[-0.62, -0.02, 0]}><boxGeometry args={[0.16, 0.24, 0.74]} /><meshStandardMaterial color="#7f8a99" /></mesh>
        </group>
      </Stage3D>
      <Lbl x={24} y={18} w={600} s={26} wt={700} c={C.dim}>the rink, a public session</Lbl>
    </div>
    <Panel x={1360} y={150} w={440} s={60} label="state" v={locked ? fmt(MAX).replace(/,/g, '') : count} c={locked ? RK.res : RK.led} />
    <Lbl x={1330} y={340} w={490} s={28} wt={700} c={C.text} o={S.lin('write', 12)}>write lock: one at a time</Lbl>
    <Lbl x={1330} y={384} w={490} s={28} wt={700} c={C.text} o={S.lin(Rd, 12)}>read lock: any number at once</Lbl>
    <Lbl x={1330} y={440} w={490} s={26} wt={600} c={C.dim} o={S.lin(Rd, 12, 120)}><Cd c={C.dim}>&mut T</Cd> ↔ write lock; <Cd c={C.dim}>&T</Cd> ↔ read lock</Lbl>
    <Lbl x={1330} y={520} w={490} s={28} wt={700} c={C.gold} o={S.lin(Cn, 12)}>state: the number of readers</Lbl>
    <Lbl x={1330} y={564} w={490} s={28} wt={700} c={C.text} o={S.lin(Zr, 12)}>0: unlocked</Lbl>
    <Lbl x={1330} y={608} w={490} s={28} wt={700} c={RK.res} o={S.lin(Lk, 12)}><Cd c={RK.res}>u32::MAX</Cd>: write-locked</Lbl>
    <RustCard code={code.RW1_STRUCT} x={100} y={774} s={26} at="counts" d={-20} hl={[{line: 1, at: 'counts'}, {line: 2, at: 'counts'}]} />
  </>;
};

// ------------------------------------------------------------------ S0702 two skates (SVG)
const Boot: React.FC<{x: number; y: number; c: string; scraper?: boolean; o?: number}> = ({x, y, c, scraper, o = 1}) => <g transform={`translate(${x},${y})`} opacity={o}>
  <path d="M-46,-150 h52 q10,0 10,10 v78 q0,10 10,12 l40,8 q20,6 20,26 v14 h-132 z" fill={c} stroke="rgba(0,0,0,0.5)" strokeWidth={3} strokeLinejoin="round" />
  {[0, 1, 2, 3].map(k => <line key={k} x1={-36} y1={-130 + k * 18} x2={0} y2={-124 + k * 18} stroke="#f3efe6" strokeWidth={3} opacity={0.6} />)}
  <rect x={-50} y={0} width={140} height={10} rx={3} fill="#8d95a5" />
  <path d="M-58,22 h160 q10,0 14,-8" fill="none" stroke="#c9d1dc" strokeWidth={6} strokeLinecap="round" />
  {[-36, 70].map(k => <line key={k} x1={k} y1={10} x2={k} y2={20} stroke="#8d95a5" strokeWidth={5} />)}
  {scraper ? <g transform="translate(88,-60) rotate(-20)"><rect x={-8} y={-50} width={16} height={60} rx={4} fill="#7f8a99" /><rect x={-34} y={8} width={68} height={16} rx={3} fill={RK.res} stroke="#2c7c74" strokeWidth={2} /></g> : null}
</g>;
export const S0702: React.FC = () => {
  const S = useS();
  const Cl = S.at('cell'), Rf = S.at('refuses');
  const offer = smooth(seg(S.f, Cl, Cl + 30)), back = smooth(seg(S.f, Rf + 16, Rf + 50));
  const cx = mix(mix(180, 700, offer), 180, back), cy = mix(mix(470, 430, offer), 470, back);
  const BY = 540;
  return <>
    <Arena light={[50, 40]} />
    <RustCard code={code.RW1_SYNC} x={100} y={130} s={26} at={0} d={4} hl={[{line: 0, at: 'sync', color: C.gold, from: 43, to: 54}]} />
    <Sv>
      <rect x={300} y={BY} width={1500} height={22} rx={6} fill={RK.wood} stroke={RK.woodD} strokeWidth={2} />
      <Boot x={520} y={BY - 10} c="#3d6fa8" />
      <Boot x={860} y={BY - 10} c="#3d6fa8" />
      <Boot x={1440} y={BY - 10} c="#a8543d" scraper />
      {S.on(Cl) ? <g transform={`translate(${cx},${cy})`} opacity={S.lin(Cl, 10)}>
        <rect x={-62} y={-34} width={124} height={68} rx={10} fill="#2a2f39" stroke={C.gold} strokeWidth={3} />
        <text y={10} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={700} fill={C.gold}>Cell</text>
        {S.on(Rf) ? <path d="M-30,-30 L30,30 M30,-30 L-30,30" stroke={C.red} strokeWidth={6} strokeLinecap="round" opacity={S.lin(Rf, 8)} /> : null}
      </g> : null}
    </Sv>
    <Lbl x={430} y={BY + 34} w={560} s={26} wt={700} c={C.blue} center o={S.lin(0, 12, 20)}>read guards: they can only skate</Lbl>
    <Lbl x={1240} y={BY + 34} w={460} s={26} wt={700} c={TH.A} center o={S.lin(0, 12, 20)}>write guard: it can change the ice</Lbl>
    <CompilerMessage text={code.ERR_HEAD + '\n' + code.ERR_NOTE} x={420} y={236} s={26} at="refuses" />
    <Illus x={1560} y={250} t="output trimmed" at="refuses" d={6} />
    <RustCard code={code.RW1_RGUARD} x={100} y={630} s={26} at="guard" />
    <RustCard code={code.RW1_DEREF_R} x={100} y={805} s={26} at="guard" d={10} hl={[{line: 0, at: 'mutable', color: C.blue, from: 8, to: 13}]} />
    <Lbl x={100} y={906} w={700} s={26} wt={700} c={RK.coral} o={S.lin('derefmut', 10)}>no DerefMut: a shared reference only</Lbl>
    <RustCard code={code.RW1_WGUARD} x={960} y={630} s={26} at="guard" d={6} />
    <RustCard code={code.RW1_DEREF_W} x={960} y={805} s={26} at="guard" d={14} />
    <RustCard code={code.RW1_DEREFMUT_W} x={960} y={900} s={26} at="mutable" hl={[{line: 0, at: 'mutable', color: TH.A, from: 8, to: 16}]} />
  </>;
};

// ------------------------------------------------------------------ S0703 the number on the slip (SVG)
const ICE7 = {x: 1150, y: 330, w: 670, h: 270}, GX7 = 1480;
export const S0703: React.FC = () => {
  const S = useS();
  const Tw = S.at('thenw'), Wr = S.at('write'), Ex = S.at('exact'), Sw = S.at('saw');
  const ph2 = S.on(Wr);
  // phase 1: a reader comes to the gate while the panel says write-locked, and turns away to wait
  const up = smooth(seg(S.f, 20, 120)), away = smooth(seg(S.f, Tw, Tw + 40));
  const ry = mix(mix(940, 660, up), 900, away);
  // phase 2: three readers on the ice; the writer waits below the gate with its slip
  const readers = ph2 ? [0, 1, 2, ...(S.f >= Sw + 14 ? [3] : [])] : [];
  const rp = (i: number): [number, number] => { const a = i * 2.1 + S.f * 0.035; return [ICE7.x + ICE7.w / 2 + Math.cos(a) * (180 + 50 * (i % 2)), ICE7.y + ICE7.h / 2 + Math.sin(a) * 80]; };
  const v = !ph2 ? MAX : S.f >= Sw + 14 ? 4 : 3;
  const cab = S.f >= Sw + 22 ? 1 : 0;
  const slip = S.f >= Sw ? '3' : S.f >= Ex ? '?' : '';
  return <>
    <Arena light={[60, 35]} />
    <RustCard code={code.RW1_READ} x={100} y={130} s={26} at={0} d={4} out="write" hl={[{line: 5, at: 'read', d: 20, out: 'panics'}, {line: 6, at: 'read', d: 20, out: 'panics'}, {line: 4, at: 'panics', color: C.red}, {line: 13, at: 'thenw', out: 'panics'}]} />
    <RustCard code={code.RW1_WRITE} x={100} y={130} s={26} at="write" d={8} hl={[{line: 1, at: 'write', d: 8}, {line: 2, at: 'write', d: 8}, {line: 5, at: 'exact'}, {line: 5, at: 'saw', color: C.gold, from: 26, to: 27}]} />
    <Lbl x={100} y={890} w={1000} s={28} wt={700} c={C.red} o={S.lin('panics', 12) * (1 - S.lin(Wr, 8))}>too many readers: the count would reach the write-locked value</Lbl>
    <Lbl x={100} y={560} w={1000} s={28} wt={700} c={C.gold} o={S.lin(Sw, 12)}>pass wait the value compare-and-exchange just saw</Lbl>
    <Sv>
      <SkaterDefs />
      <Ice x={ICE7.x} y={ICE7.y} w={ICE7.w} h={ICE7.h} r={70} id="s703" />
      <rect x={GX7 - 40} y={ICE7.y + ICE7.h - 8} width={80} height={16} fill={RK.rubber} />
      <rect x={ICE7.x + 40} y={ICE7.y + ICE7.h + 20} width={ICE7.w - 80} height={400} rx={12} fill="#1a1d23" opacity={0.7} />
      {!ph2 ? <Resurfacer x={ICE7.x + ICE7.w / 2} y={ICE7.y + ICE7.h / 2} s={0.8} a={S.f * 0.6} o={1 - S.lin(Wr, 8)} /> : null}
      {!ph2 ? <Skater x={GX7} y={ry} c={TH.B} r={26} a={away > 0 ? 90 : -90} /> : null}
      {!ph2 && S.on(Tw) ? <Zz x={GX7 + 24} y={ry - 30} f={S.f} seed="s703" o={S.lin(Tw, 10, 40)} /> : null}
      {readers.map(i => { const p = rp(i); return <Skater key={i} x={p[0]} y={p[1]} c={SKC[i]} r={22} a={i * 120 + S.f * 2} o={i === 3 ? S.lin(Sw, 10, 14) : 1} />; })}
      {ph2 ? <g opacity={S.lin(Wr, 10, 6)}>
        <Resurfacer x={GX7} y={760} a={-90} s={0.9} cab={cab} />
        {slip ? <g transform={`translate(${GX7 + 70},${700})`}>
          <rect x={-30} y={-24} width={60} height={50} rx={6} fill="#f3efe6" stroke="#8d95a5" strokeWidth={2} />
          <text y={12} textAnchor="middle" fontFamily={MONO} fontSize={30} fontWeight={800} fill={slip === '?' ? C.red : '#1a1d24'}>{slip}</text>
        </g> : null}
      </g> : null}
    </Sv>
    <Panel x={1300} y={140} w={400} s={56} label="state" v={v} c={v === MAX ? RK.res : RK.led} />
    <Lbl x={1150} y={960} w={670} s={26} wt={700} c={C.blue} o={S.lin(Tw, 10, 20) * (1 - S.lin(Wr, 8))} center>write-locked: <Cd c={C.blue}>wait(&state, u32::MAX)</Cd></Lbl>
    <Lbl x={1150} y={900} w={670} s={26} wt={700} c={C.dim} o={S.lin(Ex, 10) * (1 - S.lin(Sw, 8))} center>wait needs the exact value it expects</Lbl>
    <Lbl x={1150} y={900} w={670} s={26} wt={700} c={C.green} o={S.lin(Sw, 10, 24)} center>slip 3, panel 4: wait returns</Lbl>
  </>;
};

// ------------------------------------------------------------------ S0704 the last one out (SVG)
const IC4 = {x: 1120, y: 270, w: 700, h: 290}, G4 = 1480;
export const S0704: React.FC = () => {
  const S = useS();
  const Tk = S.at('taking'), Ls = S.at('last'), St = S.at('storing'), Al = S.at('all'), Wk = S.at('works');
  const exits = [Tk, Tk + 32, Ls + 20];
  const BOOTH: [number, number] = [1740, 720];
  const lamp: [number, number] = [BOOTH[0], BOOTH[1] - 74 * 0.7];
  const rpos = (i: number): [number, number] | null => {
    const e = exits[i]; const a = i * 2.1 + S.f * 0.03;
    const p: [number, number] = [IC4.x + IC4.w / 2 + Math.cos(a) * (190 + 40 * i), IC4.y + IC4.h / 2 + Math.sin(a) * 85];
    if (S.f < e) return p;
    const u = smooth(seg(S.f, e, e + 18)); if (u >= 1) return null;
    return [mix(p[0], G4, u), mix(p[1], IC4.y + IC4.h + 20, u)];
  };
  const left = exits.filter(e => S.f >= e + 10).length;
  const lit1 = S.f >= exits[2] + 10 && S.f < exits[2] + 34;
  const line1 = S.lin(exits[2], 14, 12) * (1 - S.lin(exits[2], 10, 60));
  // the writer goes in, does a pass, and leaves, storing 0
  const inP = smooth(seg(S.f, exits[2] + 40, exits[2] + 80)), outP = smooth(seg(S.f, St, St + 40));
  const onIce = S.f >= exits[2] + 40 && outP < 1;
  const loopA = (S.f - (exits[2] + 80)) * 0.022;
  const rx = inP < 1 ? mix(G4, IC4.x + IC4.w / 2 + 200, inP) : outP > 0 ? mix(IC4.x + IC4.w / 2 + Math.cos(loopA) * 200, G4, outP) : IC4.x + IC4.w / 2 + Math.cos(loopA) * 200;
  const ry = inP < 1 ? mix(IC4.y + IC4.h + 30, IC4.y + IC4.h / 2, inP) : outP > 0 ? mix(IC4.y + IC4.h / 2 + Math.sin(loopA) * 80, IC4.y + IC4.h + 40, outP) : IC4.y + IC4.h / 2 + Math.sin(loopA) * 80;
  const v = S.f >= St + 4 ? 0 : S.f >= exits[2] + 60 ? MAX : 3 - left;
  // the waiters, gathered while it's write-locked
  const W: {x: number; y: number; res?: boolean; c?: string}[] = [{x: 1220, y: 780, res: true}, {x: 1220, y: 920, res: true}, {x: 1400, y: 720, c: TH.A}, {x: 1490, y: 760, c: TH.B}, {x: 1580, y: 720, c: '#d9a3e8'}, {x: 1440, y: 860, c: '#e8c46b'}];
  const wO = S.lin(St, 14, -80);
  const litAll = S.f >= Al && S.f < Al + 40;
  const lines = S.lin(Al, 16);
  return <>
    <Arena light={[65, 35]} />
    <RustCard code={code.RW1_RDROP} x={100} y={130} s={26} at={0} d={4} hl={[{line: 2, at: 'taking', out: 'storing'}, {line: 3, at: 'last', out: 'storing'}, {line: 4, at: 'last', out: 'storing'}]} />
    <RustCard code={code.RW1_WDROP} x={100} y={510} s={26} at="storing" d={-30} hl={[{line: 2, at: 'storing'}, {line: 3, at: 'all'}, {line: 4, at: 'all'}]} />
    <Lbl x={100} y={850} w={960} s={28} wt={700} c={C.text} o={S.lin(Ls, 12, 40)}>readers never wait on a read-locked lock: wake one is enough</Lbl>
    <Lbl x={100} y={900} w={960} s={28} wt={700} c={C.text} o={S.lin(Al, 12)}>a writer can't tell who is waiting, so it wakes them all</Lbl>
    <Lbl x={100} y={960} w={960} s={30} wt={800} c={C.green} o={S.lin(Wk, 12)}>a reader-writer lock that works</Lbl>
    <Sv>
      <SkaterDefs />
      <Ice x={IC4.x} y={IC4.y} w={IC4.w} h={IC4.h} r={70} id="s704" />
      <rect x={G4 - 40} y={IC4.y + IC4.h - 8} width={80} height={16} fill={RK.rubber} />
      <Booth x={BOOTH[0]} y={BOOTH[1]} s={0.7} lamp={lit1 || litAll ? 1 : 0} id="s704b" />
      {[0, 1, 2].map(i => { const p = rpos(i); return p ? <Skater key={i} x={p[0]} y={p[1]} c={SKC[i]} r={22} /> : null; })}
      {line1 > 0 ? <line x1={lamp[0]} y1={lamp[1]} x2={G4 + 10} y2={IC4.y + IC4.h + 60} stroke={RK.coral} strokeWidth={4} opacity={line1} /> : null}
      {S.f >= exits[2] + 20 && outP < 1 ? <Resurfacer x={rx} y={ry} s={0.7} a={inP < 1 ? -90 : outP > 0 ? 90 : (loopA * 180 / Math.PI + 90)} /> : null}
      {wO > 0 ? W.map((w, i) => <g key={i} opacity={wO}>
        {lines > 0 ? <line x1={lamp[0]} y1={lamp[1]} x2={mix(lamp[0], w.x, lines)} y2={mix(lamp[1], w.y, lines)} stroke={RK.coral} strokeWidth={3} opacity={0.85} /> : null}
        {w.res ? <Resurfacer x={w.x} y={w.y} s={0.55} a={-90} cab={lines >= 1 ? 1 : 0} /> : <Skater x={w.x} y={w.y} c={w.c} r={20} a={-90} />}
      </g>) : null}
      <Tx x={1430} y={IC4.y + IC4.h + 64} s={24} c={C.dim} a="end" o={line1}>the last one out: wake one writer</Tx>
    </Sv>
    <Panel x={1300} y={120} w={400} s={52} label="state" v={v} c={v === MAX ? RK.res : RK.led} />
  </>;
};

// ------------------------------------------------------------------ S0705 never the same twice (SVG, with liquidContours)
export const S0705: React.FC = () => {
  const S = useS();
  const Ch = S.at('changing'), Rd = S.at('round'), Ct = S.at('counter'), Sm = S.at('small');
  // the churning reader count: a new value every few frames, seeded
  const step = S.f < Rd ? 9 : 5;
  const tick = Math.floor(Math.max(0, S.f - Ch) / step);
  const churn = S.f < Ch ? 2 : 2 + Math.floor(rnd('s705' + tick) * 4);
  const fixed = S.on(Ct, 20);
  // the writer: reads the panel onto a slip; by the time it waits the panel has moved on; cab light, reprint
  const cyc = 24, k = Math.max(0, S.f - Ch);
  const slipV = fixed ? '7' : S.f < Ch ? '2' : String(2 + Math.floor(rnd('s705' + Math.floor((Math.floor(k / cyc) * cyc) / step)) * 4));
  const cab = !fixed && S.f >= Ch && (k % cyc) > cyc - 8 ? 1 : 0;
  const loops = fixed ? Math.floor((S.at(Ct, 20) - Ch) / cyc) : Math.floor(k / cyc);
  const phase = (S.f - Ch) / 30 * (S.f < Rd ? 1.2 : 2.4) * (fixed ? 0.4 : 1);
  return <>
    <Arena light={[60, 35]} />
    <Lbl x={100} y={140} w={1040} s={32} wt={800} c={C.text} o={S.lin(0, 12, 6) * (1 - S.lin(Ct, 10))}>many readers coming and going: the count never sits still</Lbl>
    <Lbl x={100} y={220} w={1040} s={28} wt={600} c={C.text} o={S.lin(Ch, 12, 60) * (1 - S.lin(Ct, 10))}>the writer sees 2; by the time it calls wait, it's 3</Lbl>
    <Lbl x={100} y={270} w={1040} s={28} wt={600} c={C.text} o={S.lin(Ch, 12, 160) * (1 - S.lin(Ct, 10))}>wait returns at once, and the writer goes round again</Lbl>
    <Lbl x={100} y={320} w={1040} s={28} wt={700} c={RK.coral} o={S.lin(Rd, 12) * (1 - S.lin(Ct, 10))}>looping instead of sleeping</Lbl>
    <RustCard code={code.RW2_STRUCT} x={100} y={130} s={26} at="counter" d={6} hl={[{line: 3, at: 'counter', d: 6, color: RK.rose}, {line: 4, at: 'counter', d: 6, color: RK.rose}]} />
    <RustCard code={code.RW2_WRITE} x={100} y={466} s={26} at="counter" d={70} hl={[{line: 4, at: 'counter', d: 110}, {line: 5, at: 'counter', d: 150}, {line: 8, at: 'counter', d: 190, color: RK.rose}]} />
    {/* the state panel, its surface running like water */}
    <div style={{position: 'absolute', left: 1240, top: 150, width: 520, height: 170, opacity: S.lin(0, 12)}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 12, background: '#060709', border: '5px solid #2b313c'}} />
      {S.f >= Ch ? <div style={{position: 'absolute', left: 6, top: 6, width: 508, height: 158, borderRadius: 8, overflow: 'hidden', opacity: 0.9}}>
        <Fx w={508} h={158} effects={[liquidContours({firstColor: '#1d3a56', secondColor: '#060709', spacing: 26, scale: 140, complexity: 0.35, smoothness: 0.6, seed: 9, offsetX: 0, offsetY: (S.f - Ch) * 0.4, phase})]}>
          <div style={{width: 508, height: 158, background: '#060709'}} />
        </Fx>
      </div> : null}
      <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 96, fontWeight: 700, color: RK.led, textShadow: '0 0 14px rgba(159,208,255,0.75)'}}>{churn}</div>
    </div>
    <Lbl x={1240} y={330} w={520} s={26} wt={700} c={C.dim} center mono>state</Lbl>
    <Panel x={1300} y={420} w={400} s={64} label="writer_wake_counter" v={7} c={RK.rose} o={S.lin(Ct, 12)} glow={0.5} />
    <Sv>
      <Resurfacer x={1500} y={720} s={1} a={-90} cab={cab} />
      <g transform="translate(1610,690)">
        <rect x={-34} y={-28} width={68} height={56} rx={6} fill="#f3efe6" stroke={fixed ? RK.rose : '#8d95a5'} strokeWidth={fixed ? 4 : 2} />
        <text y={13} textAnchor="middle" fontFamily={MONO} fontSize={34} fontWeight={800} fill={fixed ? '#b0446f' : '#1a1d24'}>{slipV}</text>
      </g>
    </Sv>
    <Lbl x={1200} y={810} w={620} s={26} wt={700} c={fixed ? C.green : RK.coral} center o={S.lin(Ch, 10, 30)}>{fixed ? 'its own counter: the cab stays dark' : `wait calls that returned at once: ${loops}`}</Lbl>
    <Note x={1200} y={870} w={620} at="small" s={24}>busy-looping writer, {MEAS}: 31–2,245 needless wait calls in up to 2 s (version 1), 34–2,157 (version 2): small and noisy here</Note>
    <Illus x={1240} y={1020 - 44} t="illustration" at="changing" out="small" />
  </>;
};
