// Sleep (S0601 to S0603).
import React from 'react';
import {EffectComposer, Bloom} from '@react-three/postprocessing';
import {duotone} from '@remotion/effects/duotone';
import {speckle} from '@remotion/effects/speckle';
import {C, FONT, H, MONO, Svg, rgba, rnd, useS, In} from '../kit';
import {Fx, Illus} from '../fx';
import {V, n} from '../values';
import {Stage3D, Settle, project, V3} from '../lib3d';
import {Ground, CommandHut, Bell, Meter, DIAL} from '../station';
import {Pane, Sum, B, clamp01, ez, lerp, li, since, smooth, mix} from '../motifs';

// ================================================================ S0601 Lights across the dark
type G = 'core' | 'peripherals' | 'timers' | 'RAM' | 'registers' | 'wake pin';
const BLOCKS: {g: G; p: V3; s: V3}[] = [
  {g: 'core', p: [-3.0, 0.35, -1.4], s: [3.0, 0.7, 2.6]},
  {g: 'peripherals', p: [1.0, 0.22, -2.2], s: [1.6, 0.44, 1.1]}, {g: 'peripherals', p: [3.0, 0.22, -2.2], s: [1.6, 0.44, 1.1]},
  {g: 'peripherals', p: [1.0, 0.22, -0.7], s: [1.6, 0.44, 1.1]}, {g: 'peripherals', p: [3.0, 0.22, -0.7], s: [1.6, 0.44, 1.1]},
  {g: 'timers', p: [-3.9, 0.22, 1.5], s: [1.1, 0.44, 1.1]}, {g: 'timers', p: [-2.4, 0.22, 1.5], s: [1.1, 0.44, 1.1]},
  {g: 'RAM', p: [2.0, 0.28, 1.1], s: [3.8, 0.56, 1.3]},
  ...[0, 1, 2, 3, 4].map(i => ({g: 'registers' as G, p: [-0.9 + i * 0.62, 0.16, 2.75] as V3, s: [0.42, 0.32, 0.42] as V3})),
  {g: 'wake pin', p: [4.4, 0.16, 2.75], s: [0.46, 0.32, 0.46]},
];
const LABEL: Record<G, string> = {core: 'core', peripherals: 'peripherals', timers: 'timers', RAM: 'memory', registers: 'registers', 'wake pin': 'wake pin'};
const LABEL_AT: Record<G, V3> = {core: [-3.0, 0.8, -1.4], peripherals: [2.0, 0.5, -1.45], timers: [-3.15, 0.5, 1.5], RAM: [2.0, 0.6, 1.1], registers: [0.34, 0.4, 2.75], 'wake pin': [4.4, 0.4, 2.75]};
const RUNG_CUE = ['slow', 'idle', 'deep', 'hib', 'off'];
const WAKE = [0.06, 0.16, 0.36, 0.66, 1];          // time to wake, relative (drawn, not measured)
const CW3 = 1120, CH3 = 800, CX3 = 60, CY3 = 190;
const CAM: V3 = [0, 11.5, 8.6], LOOK: V3 = [0.2, 0, 0.5];
export const S0601: React.FC = () => {
  const S = useS();
  const rungs = V.rungs as string[], ladder = V.ladder as Record<string, string[]>;
  // which rung we are on, and how far each group's glow has faded
  let rung = -1;
  RUNG_CUE.forEach((c, i) => { if (S.on(c)) rung = i; });
  const glow = (g: G) => {
    const k = rungs.findIndex(r => !ladder[r].includes(g));
    return k < 0 ? 1 : 1 - li(S, RUNG_CUE[k], 22);
  };
  const slowed = 1 - 0.3 * li(S, 'slow', 20);
  const bar = (() => { let v = 0; RUNG_CUE.forEach((c, i) => { if (S.on(c)) v = lerp(i ? WAKE[i - 1] : 0, WAKE[i], ez(S, c, 20)); }); return v; })();
  return <>
    <div style={{position: 'absolute', left: CX3 - 8, top: CY3 - 8, width: CW3 + 16, height: CH3 + 16, borderRadius: 16, border: `2px solid ${rgba(C.dim, 0.3)}`}} />
    <Stage3D p={CAM} look={LOOK} fov={40} shadows={false} lights={false} w={CW3} h={CH3} style={{left: CX3, top: CY3}}>
      <color attach="background" args={['#070c16']} />
      <ambientLight intensity={0.35} color="#8fa3c4" />
      <directionalLight position={[3, 10, 6]} intensity={0.6} color="#b9c9da" />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0.4]}><planeGeometry args={[12, 8]} /><meshStandardMaterial color="#121b2b" roughness={0.95} /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 0.4]}><ringGeometry args={[5.9, 6.0, 4, 1, Math.PI / 4]} /><meshBasicMaterial color="#2c3b55" /></mesh>
      {BLOCKS.map((b, i) => { const gl = glow(b.g) * slowed; return <mesh key={i} position={b.p}>
        <boxGeometry args={b.s} />
        <meshStandardMaterial color={gl > 0.02 ? '#4a3a22' : '#1a2230'} emissive="#ff9a3c" emissiveIntensity={2.7 * gl} toneMapped={gl < 0.02} roughness={0.7} />
      </mesh>; })}
      <EffectComposer><Bloom luminanceThreshold={1} intensity={1.1} mipmapBlur radius={0.6} /></EffectComposer>
      <Settle />
    </Stage3D>
    {(Object.keys(LABEL) as G[]).map(g => { const [x, y] = project(LABEL_AT[g], CAM, LOOK, 40, CW3, CH3); const on = glow(g);
      return <div key={g} style={{position: 'absolute', left: CX3 + x, top: CY3 + y - 52, transform: 'translateX(-50%)', fontFamily: FONT, fontSize: 24, fontWeight: 800, color: mix(C.off, C.snow, on), background: 'rgba(6,12,22,0.8)', borderRadius: 8, padding: '2px 10px', whiteSpace: 'nowrap', opacity: li(S, 'ladder', 14)}}>{LABEL[g]}</div>; })}
    <H>How deep to sleep</H>
    {/* the ladder of rungs and the time-to-wake bar */}
    <div style={{position: 'absolute', left: 1240, top: 200, opacity: li(S, 'ladder', 12)}}>
      {['slow down', 'idle', 'deep sleep', 'deep hibernation', 'off'].map((r, i) => <div key={r} style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, lineHeight: '58px', whiteSpace: 'nowrap', color: i === rung ? C.amber : i < rung ? C.dim : C.text, opacity: S.on(RUNG_CUE[i]) || i === 0 ? 1 : 0.55}}>
        <span style={{display: 'inline-block', width: 34, color: C.amber}}>{i === rung ? '▸' : ''}</span>{i ? '→ ' : ''}{r}</div>)}
    </div>
    <div style={{position: 'absolute', left: 1240, top: 540, opacity: li(S, 'slow', 12)}}>
      <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.dim, marginBottom: 10}}>time to wake</div>
      <div style={{width: 480, height: 28, borderRadius: 8, background: '#1a2536', border: '2px solid #5b6f8c', position: 'relative'}}>
        <div style={{position: 'absolute', left: 3, top: 3, height: 18, width: 472 * bar, borderRadius: 6, background: C.ice}} />
      </div>
    </div>
    <Pane at="each" x={1240} y={680} s={28} w={480}>less power ↓ · longer to wake ↓</Pane>
    <Illus x={CX3 + 10} y={CY3 + CH3 - 46} t="illustration" at="ladder" />
  </>;
};

// ================================================================ S0602 Two colours for the night
type Box = {id: string; t: string; x: number; y: number; w: number; dia?: boolean};
const FL: Box[] = [
  {id: 'sleep', t: 'sleep', x: 1010, y: 210, w: 300},
  {id: 'int', t: 'interrupt', x: 1010, y: 318, w: 300},
  {id: 'handler', t: 'handler: note the cause, stay awake', x: 900, y: 426, w: 520},
  {id: 'c1', t: 'cause 1?', x: 1010, y: 544, w: 300, dia: true},
  {id: 'h1', t: 'handle, clear', x: 1400, y: 544, w: 270},
  {id: 'c2', t: 'cause 2?', x: 1010, y: 662, w: 300, dia: true},
  {id: 'h2', t: 'handle, clear', x: 1400, y: 662, w: 270},
  {id: 'left', t: 'anything left?', x: 1010, y: 780, w: 300, dia: true},
];
const HX6 = 400, HB6 = 900;
export const S0602: React.FC = () => {
  const S = useS();
  // the bell rings at the interrupt; colour floods back; at "nothing left" the duotone settles again
  const ring = clamp01((S.f - S.at('int')) / 36);
  const back = ez(S, 'int', 26, 8);                 // 0: all duotone, 1: duotone gone (wiped from the bottom up)
  const settle = ez(S, 'nothing', 30, 16);           // the duotone wipes back down over the hut
  const duo = S.on('int', 8) ? (S.on('nothing', 16) ? settle : 1 - back) : 1;
  const awake = S.on('int', 4) && !S.on('nothing', 14) ? li(S, 'int', 10, 4) : S.on('nothing', 14) ? 1 - li(S, 'nothing', 12, 14) : 0;
  const lit = (id: string) => {
    const at: Record<string, [string, number]> = {sleep: ['sleeps', 0], int: ['int', 0], handler: ['handler', 0], c1: ['loop', 10], h1: ['work', 0], c2: ['work', 26], h2: ['work', 40], left: ['nothing', 0]};
    const [k, d] = at[id];
    const on = li(S, k, 10, d);
    // the sleep box lights again when the loop goes back to sleep
    if (id === 'sleep') return S.on('int') && !S.on('nothing', 24) ? 0.25 : on;
    return S.on('nothing', 24) && id !== 'left' ? 0.25 : on;
  };
  const FXX = 150, FXY = 400, FXW = 520, FXH = 520;
  const hut = (key: string) => <CommandHut key={key} x={HX6} y={HB6} w={430} awake={awake} seed="c62" />;
  const wipeTop = lerp(FXH, 0, duo);                 // duotone covers from wipeTop to the bottom
  return <>
    <H>Sleep until the bell</H>
    <Svg>
      <Ground y0={HB6 - 20} seed="s62" />
      <Bell x={760} y={HB6} s={1.1} ring={S.on('int') ? ring : 0} lit={S.on('int') && ring < 1 ? 1 - ring : 0} />
      {hut('plain')}
      {/* the flow, drawn plainly */}
      {FL.map(b => { const o = lit(b.id); const col = mix('#3a4f6c', C.amber, o);
        return <g key={b.id}>
          {b.dia ? <polygon points={`${b.x + b.w / 2},${b.y - 6} ${b.x + b.w + 10},${b.y + 34} ${b.x + b.w / 2},${b.y + 74} ${b.x - 10},${b.y + 34}`} fill="#0b1422" stroke={col} strokeWidth={3} />
            : <rect x={b.x} y={b.y} width={b.w} height={68} rx={12} fill="#0b1422" stroke={col} strokeWidth={3} />}
          <text x={b.x + b.w / 2} y={b.y + 44} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={26} fill={mix(C.dim, C.snow, o)}>{b.t}</text>
        </g>; })}
      {/* arrows */}
      {[[1160, 278, 1160, 318], [1160, 386, 1160, 426], [1160, 494, 1160, 538], [1160, 618, 1160, 656], [1160, 736, 1160, 774], [1320, 578, 1400, 578], [1320, 696, 1400, 696]].map(([a, b, c, d], i) =>
        <g key={i}><line x1={a} y1={b} x2={c} y2={d} stroke="#5b6f8c" strokeWidth={3} /><polygon points={b === d ? `${c},${d} ${c - 11},${d - 7} ${c - 11},${d + 7}` : `${c},${d} ${c - 7},${d - 11} ${c + 7},${d - 11}`} fill="#5b6f8c" /></g>)}
      {/* "no": back to sleep, along the left */}
      <path d="M 1000 814 H 950 V 244 H 1004" fill="none" stroke={mix('#5b6f8c', C.amber, li(S, 'nothing', 10, 10))} strokeWidth={3} />
      <text x={936} y={800} textAnchor="end" fontFamily={FONT} fontWeight={800} fontSize={24} fill={mix(C.dim, C.amber, li(S, 'nothing', 10, 10))}>no</text>
      {/* "yes": round again, along the right */}
      <path d="M 1320 814 H 1730 V 512 H 1172 V 532" fill="none" stroke="#5b6f8c" strokeWidth={3} strokeDasharray="8 6" />
      <text x={1500} y={800} fontFamily={FONT} fontWeight={800} fontSize={24} fill={C.dim}>yes: check again</text>
    </Svg>
    {/* only the hut goes two-colour: ember and night blue */}
    {duo > 0.001 ? <Fx x={FXX} y={FXY} w={FXW} h={FXH} effects={[duotone({darkColor: '#0f1a2b', lightColor: C.ember, threshold: 0.5})]}>
      <svg width={FXW} height={FXH} style={{position: 'absolute', left: 0, top: 0}}>
        <clipPath id="duoclip"><rect x={0} y={wipeTop} width={FXW} height={FXH - wipeTop} /></clipPath>
        <g clipPath="url(#duoclip)"><g transform={`translate(${-FXX},${-FXY})`}>{hut('duo')}</g></g>
      </svg>
    </Fx> : null}
    <Pane at="signal" x={100} y={210} s={26} w={560}>an interrupt stops the processor and runs a short handler</Pane>
    <Pane at="aim" x={100} y={940} s={28} nowrap>spend as much of the time <B>asleep</B> as you can</Pane>
    <Illus x={820} y={HB6 + 40} t="illustration" />
  </>;
};

// ================================================================ S0603 Below the meter's floor
const M1 = {x: 300, y: 410}, M2 = {x: 1080, y: 410}, MS6 = 0.78;
export const S0603: React.FC = () => {
  const S = useS();
  const L = V.loop_board;
  // the lights blink twice a second, in step, on both boards
  const per = 30 / L.blink_hz;
  const blink = Math.floor((S.f - S.at('toggle')) / (per / 2)) % 2 === 0 && S.on('toggle');
  const two = S.on('sleep');
  // the asleep meter's own noise, then it dissolves (speckle) when it "shows nothing at all"
  const dis = clamp01((S.f - S.at('nothing')) / 75);
  const fxOn = S.on('nothing') && dis < 1;
  const noise = (() => { const k = Math.floor(S.f / 4); const v = Math.round((rnd('nz' + k) - 0.35) * 30) / 100; return (v < 0 ? '-' : '') + Math.abs(v).toFixed(2); })();
  const lcd = (m: {x: number; y: number}) => ({x: m.x + 34 * MS6, y: m.y + 34 * MS6, w: 292 * MS6, h: 112 * MS6});
  const L2 = lcd(M2);
  const light = (x: number, on: boolean, o: number) => <g opacity={o}>
    <rect x={x - 70} y={316} width={140} height={56} rx={10} fill="#1d4434" stroke="#3a6b55" strokeWidth={3} />
    {on ? <circle cx={x} cy={306} r={46} fill={C.amber} opacity={0.35} /> : null}
    <circle cx={x} cy={306} r={22} fill={on ? '#ffd27a' : '#4a3a22'} stroke="#20140c" strokeWidth={3} />
  </g>;
  const mx1 = M1.x + 144 * MS6, mx2 = M2.x + 144 * MS6;
  return <>
    <H>From three milliamps to under one microamp</H>
    <Svg>
      {light(mx1, blink, li(S, 'toggle', 10))}
      {light(mx2, blink, li(S, 'sleep', 10))}
      <Meter x={M1.x} y={M1.y} s={MS6} text={S.on('showed') ? String(L.mV_100) : '- - -'} unit={S.on('showed') ? 'mV' : ''} angle={DIAL.V} red="V" dim={0} />
      {two ? <g opacity={li(S, 'sleep', 12)}><Meter x={M2.x} y={M2.y} s={MS6} text="" angle={DIAL.V} red="V" lcd={<text x={316} y={118} textAnchor="end" fontFamily={FONT} fontWeight={700} fontSize={26} fill="#16202c">mV</text>} /></g> : null}
      <text x={mx1} y={240} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill={C.snow} opacity={li(S, 'loop', 12)}>waiting in a loop</text>
      <text x={mx2} y={240} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill={C.ice} opacity={li(S, 'sleep', 12)}>asleep between ticks</text>
    </Svg>
    {/* the asleep meter's digits: its own noise, dissolving into speckle */}
    {two && !S.on('nothing', 75) ? <div style={{position: 'absolute', left: L2.x, top: L2.y, width: L2.w, height: L2.h}}>
      {fxOn ? <Fx w={L2.w} h={L2.h} effects={[speckle({density: lerp(0.15, 1, dis), size: lerp(6, 22, dis), randomness: 1})]}>
        <div style={{position: 'absolute', right: 52, top: 14, fontFamily: MONO, fontWeight: 700, fontSize: 53, color: '#16202c'}}>{noise}</div>
      </Fx> : <div style={{position: 'absolute', right: 52, top: 14, fontFamily: MONO, fontWeight: 700, fontSize: 53, color: '#16202c', opacity: li(S, 'sleep', 12)}}>{noise}</div>}
    </div> : null}
    <Sum at="drew" x={100} y={880} s={26}>{L.mA} mA × {L.volts} V = {L.mW} mW</Sum>
    <Sum at="showed" x={100} y={944} s={26}>100 Ω shows <B>{L.mV_100} mV</B></Sum>
    <Sum at="datasheet" x={880} y={880} s={26}>{L.asleep_uA} µA × {L.volts} V = {L.asleep_uW} µW <span style={{color: C.dim}}>(datasheet)</span></Sum>
    <Sum at="datasheet" d={20} x={880} y={944} s={26}>100 Ω would show <B c={C.ice}>{L.uV_100} µV</B></Sum>
    <Pane at="same" x={636} y={440} s={26} w={400} center>the light blinks twice a second either way</Pane>
    <Pane at="times" x={680} y={620} s={30} nowrap><B>{n(L.ratio)} times</B> less</Pane>
    <Illus x={1460} y={224} t="one test board" at="drew" />
  </>;
};
