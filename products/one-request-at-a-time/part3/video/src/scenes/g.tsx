// "Close": S0601 (what compiled, and didn't work), S0602 (where to go from here, T18 terrain) and S0603 (when to let go).
import React, {useMemo} from 'react';
import {ThreeWebGPUCanvas} from '@remotion/three/webgpu';
import {TerrainGenerator} from 'three/addons/generators/TerrainGenerator.js';
import {C, FONT, H, Svg, useS, rgba} from '../kit';
import {TerminalCard} from '../rustkit';
import {Illus, Lab} from '../motifs';
import {Cam, Settle, project, V3} from '../gallery';
import {RoomClip, LoopTrack, HTag, WorkerCard, WC, MAINC, lerp, cl01, smooth, wob, mono, dk, lt} from '../world';
import {Shop, Bell, Person, BELL_SPOT, shopLayout, MAIN_C} from '../shop';
import {E0507_HEAD, FINISHED} from '../code';

// ------------------------------------------------------------------ S0601 What compiled, and didn't work
// Four small cards, each a miniature of its slide, dealt face up; each turns over to show what the build said.
const CW = 380, CH = 230;
const Mini: React.FC<{k: number}> = ({k}) => {
  // drawn in a CW x CH box
  if (k === 0) return (<g>
    <g transform="translate(70,40)"><WorkerCard x={0} y={0} id={0} w={200} h={110} s={0.9} /></g>
    <HTag ax={160} ay={140} tx={250} ty={168} t="JoinHandle" c={C.teal} s={18} rot={-8} />
    <path d="M40,40 L72,44" stroke="#8a93a6" strokeWidth={3} />
  </g>);
  if (k === 1) return (<g>
    {[0, 1, 2, 3, 4].map(i => <rect key={i} x={40} y={46 + i * 30} width={[260, 220, 0, 90, 30][i]} height={10} rx={5} fill={['#c792ea', '#82aaff', '#000', '#82aaff', '#a3a9b6'][i]} opacity={i === 2 ? 0 : 0.6} />)}
    <path d="M30,36 C120,30 220,34 330,38 C336,90 334,150 330,196 C220,200 120,198 30,194 C26,140 28,90 30,36 Z" fill={rgba(C.violet, 0.3)} stroke={C.violet} strokeWidth={3} />
    <text x={180} y={124} textAnchor="middle" fontFamily={mono} fontSize={20} fontWeight={700} fill={lt(C.violet, 0.5)}>MutexGuard</text>
  </g>);
  if (k === 2) return (<g transform="translate(-60,-40)"><g transform="translate(250,155) scale(0.42) translate(-250,-155)"><LoopTrack cx={250} cy={155} r={150} a={2.2} c={C.blue} /></g></g>);
  return (<g>
    <g transform="translate(190,190)"><Bell x={0} y={0} s={1.3} /></g>
    <path d="M176,80 L196,118 L182,140 L204,186 M214,100 L200,128" stroke="#2a1a08" strokeWidth={4} fill="none" strokeLinejoin="round" />
    {[[-70, -60, 20], [80, -40, -30], [-90, 10, 50], [90, 20, 15]].map(([dx, dy, r], i) => <path key={i} d="M0,0 L18,-6 L12,14 Z" fill="#d4a443" transform={`translate(${190 + dx},${130 + dy}) rotate(${r})`} />)}
  </g>);
};
const CardBack: React.FC<{err: boolean}> = ({err}) => (
  <div style={{position: 'absolute', inset: 0, padding: '22px 22px', boxSizing: 'border-box', display: 'flex', alignItems: 'center', fontFamily: mono, fontSize: 20, lineHeight: 1.35, color: C.text, whiteSpace: 'pre-wrap', wordBreak: 'break-word'}}>
    <div>{err ? <><span style={{color: C.red, fontWeight: 700}}>{E0507_HEAD.slice(0, 13)}</span><span style={{fontWeight: 700}}>{E0507_HEAD.slice(13)}</span></>
      : <><span style={{color: C.green, fontWeight: 700}}>Finished</span>{FINISHED.trim().slice(8)}</>}</div>
  </div>
);
export const S0601: React.FC = () => {
  const S = useS();
  const row = (i: number) => 100 + i * (CW + 40);
  const ROWY = 214;
  const flipAt = (i: number): [string, number] => i === 0 ? ['caught', 6] : ['rest', 10 + (i - 1) * 10];
  const dest = (i: number): [number, number] => i === 0 ? [100, 520] : [560 + (i - 1) * (CW + 40), 520];
  const glowAt: [string, number][] = [['makes', 0], ['lock', 0], ['join', 0], ['panic', 0]];
  const later: (string | null)[] = [null, 'cant', 'finish', null];
  const caps = ['join through &mut', 'while let: 5 s', 'drain alone: still running', 'recv().unwrap(): five panics'];
  const blinkOn = S.on('run', 20) && Math.floor((S.f - S.at('run', 20)) / 15) % 2 === 0;
  return (<>
    <H at="look" color={C.violet}>What compiled, and didn't work</H>
    {S.on('caught', 20) ? <Lab x={100} y={466} s={28} c={C.red} o={S.ease('caught', 12, 20)}>stopped by the compiler</Lab> : null}
    {S.on('rest', 40) ? <Lab x={560} y={466} s={28} c={C.green} o={S.ease('rest', 12, 40)}>compiled, and was wrong</Lab> : null}
    {[0, 1, 2, 3].map(i => {
      if (!S.on('look', i * 6)) return null;
      const deal = S.sp('look', i * 6);
      const [fk, fd] = flipAt(i);
      const ft = smooth(S.lin(fk, 14, fd));
      const mv = smooth(S.lin(fk, 20, fd + 16));
      const [dx, dy] = dest(i);
      const x = lerp(row(i), dx, mv), y = lerp(ROWY, dy, mv) + (1 - deal) * -60;
      const sx = Math.abs(Math.cos(ft * Math.PI));
      const back = ft > 0.5;
      const err = i === 0;
      const [gk, gd] = glowAt[i];
      const lk = later[i];
      const glow = (S.on(gk, gd) ? Math.max(0, 1 - S.lin(gk, 40, gd)) : 0) + (lk && S.on(lk) ? S.ease(lk, 10) * (1 - S.ease(lk, 14, 70)) : 0);
      const edge = back ? (err ? C.red : C.green) : '#4a5162';
      return <div key={i} style={{position: 'absolute', left: x, top: y, width: CW, height: CH, opacity: cl01(deal * 1.5), transform: `scaleX(${Math.max(0.02, sx)}) rotate(${(1 - deal) * (i % 2 ? 6 : -6)}deg)`}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: back ? '#1b1e25' : '#23272f', border: `3px solid ${rgba(edge, 0.8)}`, boxShadow: `0 16px 40px rgba(0,0,0,0.5)${glow > 0 ? `, 0 0 ${30 * glow}px ${rgba(edge, 0.8)}` : ''}`}} />
        {back ? <CardBack err={err} /> : <svg width={CW} height={CH} style={{position: 'absolute', left: 0, top: 0}}><Mini k={i} /></svg>}
      </div>;
    })}
    {[0, 1, 2, 3].map(i => { const [fk, fd] = flipAt(i); const [dx, dy] = dest(i); return S.on(fk, fd + 36) ? <Lab key={i} x={dx} y={dy + CH + 14} s={22} c={C.dim} mono o={S.ease(fk, 12, fd + 36)}>{caps[i]}</Lab> : null; })}
    {S.on('rest', 30) ? <Illus x={1640} y={470} t="illustration" o={S.ease('rest', 10, 30)} /> : null}
    {S.on('run') ? <TerminalCard x={560} y={830} s={22} w={1240} title="Terminal" cmd="cargo run" at="run" lines={[]} rows={1}>
      {blinkOn ? <div style={{position: 'absolute', left: 32 + 11 * 13.2, top: 46 + 22 + 3, width: 13, height: 27, background: rgba(C.text, 0.85)}} /> : null}
    </TerminalCard> : null}
  </>);
};

// ------------------------------------------------------------------ S0602 Where to go from here (T18 terrain)
// A window onto open country. The camera drifts toward the peaks; a flag is planted on a near ridge for each idea.
const WX = 60, WY = 206, WW = 1800, WH = 776;
const IDEAS: {k: string; t: string; c: string}[] = [
  {k: 'docs', t: 'docs', c: WC[0]}, {k: 'tests', t: 'tests', c: WC[1]}, {k: 'errors', t: 'errors', c: C.red},
  {k: 'other', t: 'other work', c: WC[2]}, {k: 'crate', t: 'a crate', c: WC[3]},
];
const Terrain: React.FC<{obj: any}> = ({obj}) => <primitive object={obj} />;
export const S0602: React.FC = () => {
  const S = useS();
  const gen = useMemo(() => { const g = new TerrainGenerator({seed: 3, size: 500, segments: 220} as any); const obj = g.build(); return {g, obj}; }, []);
  const t = cl01(S.f / Math.max(1, S.dur));
  const a = lerp(0.2, 0.62, t);
  const cam: V3 = [Math.sin(a) * 235, 92 - 10 * t, Math.cos(a) * 235];
  const look: V3 = [0, 22, 0];
  // flag spots: on ground between the camera and the peaks, chosen at the drift's middle, heights from the terrain
  const spots = useMemo(() => {
    const am = 0.5;
    return IDEAS.map((_, i) => {
      const ang = am + (i - 2) * 0.13, rad = 150 - (i % 2) * 18;
      const x = Math.sin(ang) * rad, z = Math.cos(ang) * rad;
      const y = (gen.g as any).sampleHeight(x, z);
      return [x, y, z] as V3;
    });
  }, [gen]);
  const fov = 40;
  return (<>
    <H at="whole" color={C.green}>Where to go from here</H>
    <div style={{position: 'absolute', left: WX, top: WY, width: WW, height: WH, borderRadius: 20, overflow: 'hidden', boxShadow: '0 20px 50px rgba(0,0,0,0.5)', border: `2px solid ${rgba(C.slate, 0.35)}`}}>
      <ThreeWebGPUCanvas width={WW} height={WH} camera={{fov, near: 1, far: 6000, position: cam}}>
        <color attach="background" args={['#b9cbe0']} />
        <fog attach="fog" args={['#b9cbe0', 260, 700]} />
        <Cam p={cam} look={look} fov={fov} />
        <hemisphereLight args={['#dce9ff', '#4a4a3a', 1.1]} />
        <directionalLight position={[500, 420, 200]} intensity={3} />
        <Terrain obj={gen.obj} />
        <Settle />
      </ThreeWebGPUCanvas>
      {/* the flags, as projected HTML */}
      {IDEAS.map((idea, i) => {
        if (!S.on(idea.k)) return null;
        const [px, py, pz] = project(spots[i], cam, look, fov, WW, WH);
        if (pz > 1) return null;
        const drop = S.sp(idea.k, 0, {damping: 12});
        const pole = 96;
        return <div key={i} style={{position: 'absolute', left: px, top: py - (1 - drop) * 140, opacity: cl01(drop * 2)}}>
          <div style={{position: 'absolute', left: -2, top: -pole, width: 5, height: pole, background: '#3a2f25', borderRadius: 2}} />
          <div style={{position: 'absolute', left: 3, top: -pole, padding: '6px 14px 6px 12px', background: idea.c, color: '#14161b', fontFamily: FONT, fontSize: 24, fontWeight: 800, whiteSpace: 'nowrap', borderRadius: '0 8px 8px 0', boxShadow: '0 4px 10px rgba(0,0,0,0.3)', transform: `skewY(${wob(S.f - S.at(idea.k), 40, 0.35) * 6}deg)`}}>{idea.t}</div>
          <div style={{position: 'absolute', left: -9, top: -6, width: 18, height: 8, borderRadius: '50%', background: 'rgba(0,0,0,0.35)'}} />
        </div>;
      })}
      {/* what was built, over the sky */}
      <div style={{position: 'absolute', left: 40, top: 28, fontFamily: FONT, fontSize: 32, fontWeight: 800, color: '#1d2433'}}>
        <span style={{opacity: S.ease('whole', 12, 30)}}>a web server</span>
        <span style={{opacity: S.ease('pool', 12)}}> · a thread pool</span>
        <span style={{opacity: S.ease('clean', 12)}}> · a clean shutdown</span>
      </div>
      {S.on('more') ? <div style={{position: 'absolute', left: 40, top: 78, fontFamily: FONT, fontSize: 28, fontWeight: 700, color: '#33405a', opacity: S.ease('more', 12)}}>plenty more you could do with it</div> : null}
      {S.on('build') ? <div style={{position: 'absolute', left: 40, top: 122, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: '#4b3d7a', opacity: S.ease('build', 12)}}>a crate: build the same server with it, and compare</div> : null}
    </div>
  </>);
};

// ------------------------------------------------------------------ S0603 When to let go
// The shop at night. The bell set down on the bench, the sign turned, four aprons hung, the light switched off.
const NX = 220, NY = 900, NS = 0.8, NW = 1860;
export const S0603: React.FC = () => {
  const S = useS();
  const L = shopLayout(4);
  const down = smooth(S.lin('lock', 24, 6));
  const bellY = BELL_SPOT[1] - (1 - down) * 150;
  const turn = S.ease('sender', 18, 6);
  const swing = wob(S.f - S.at('sender', 24), 40, 0.5) * 8;
  const aprons = [0, 1, 2, 3].map(i => S.ease('each', 18, 8 + i * 12));
  const off = S.ease('without', 14, 26);
  const light = lerp(0.55, 0.12, off);
  const lamps = [0, 1, 2, 3].map(() => 1 - off);
  const reachSw = S.ease('without', 14, 10) * (1 - S.ease('without', 14, 40));
  const lines: [string, string, string][] = [['lock', 'the lock:', 'at the semicolon'], ['sender', 'the sender:', 'before the joins'], ['each', 'the threads:', 'when their work is done']];
  return (<>
    <H at="most" color={C.gold}>When to let go</H>
    <div style={{position: 'absolute', left: 100, top: 196, display: 'flex', gap: 56}}>
      {lines.map(([k, a, b], i) => <div key={i} style={{opacity: S.ease(k, 12), transform: `translateY(${(1 - S.ease(k, 14)) * 16}px)`, fontFamily: FONT, fontSize: 30, fontWeight: 700, whiteSpace: 'nowrap'}}>
        <span style={{color: [C.gold, C.blue, C.green][i]}}>{a}</span> <span style={{color: C.text}}>{b}</span>
      </div>)}
    </div>
    <Svg>
      <RoomClip x={NX} y={NY} s={NS} w={NW}>
        <Shop x={NX} y={NY} s={NS} w={NW} chairs={4} light={light} lamps={lamps} hooks aprons={aprons} sign={{turn, swing}}
          bench benchItems={S.on('lock') ? <Bell x={BELL_SPOT[0] + 150} y={bellY} shine={down > 0.98 ? 0.35 * (1 - S.ease('lock', 20, 36)) : 0} /> : null}>
          {/* the owner, by the door, reaching for the switch at the end */}
          <rect x={L.door + 170} y={-420} width={26} height={40} rx={5} fill="#cfc3a6" stroke="#6a604f" strokeWidth={3} />
          <Person x={L.door + 230} y={0} c={MAIN_C} hl={reachSw > 0 ? [lerp(-60, -52, reachSw), lerp(-120, -402, reachSw)] : undefined} />
        </Shop>
      </RoomClip>
    </Svg>
  </>);
};
