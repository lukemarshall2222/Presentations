// Cold open and the dull questions (S0001, S0101, S0102).
import React from 'react';
import {C, FONT, MONO, HAND, H, rgba, useS, In} from '../kit';
import {Illus} from '../fx';
import {CODE} from '../values';
import {mkProj, camMix, Floor, BackWall, Roof, Racks, Night, Layer, BANKS, V3, FloorPatch, Cam, WALL_Z} from '../world';
import {Drone, Bench, Label, Crate, TentTag} from '../props';
import {WreckFloor, WreckTags, QSQ} from '../wreck';
import {Pane, clamp01, ez, li, since, smooth, along, lerp, colourSvg, SYN} from '../motifs';

/** A bank's level: off, a short flicker, then on, starting at frame k. */
export const bank = (f: number, k: number) => f < k ? 0 : f < k + 3 ? 0.7 : f < k + 6 ? 0.15 : Math.min(1, 0.6 + (f - k - 6) / 10);

// ================================================================ S0001 It can't be happening
export const S0001: React.FC = () => {
  const S = useS();
  const wide: Cam = {tx: 15, tz: -7, dist: 29, pitch: 21, fov: 44, cy: 600}, mid: Cam = {tx: 19.5, tz: -6, dist: 20, pitch: 30, fov: 42, cy: 600}, close: Cam = {tx: QSQ.x - 0.8, tz: QSQ.z - 1.2, dist: 11.5, pitch: 31, fov: 40, cy: 690};
  const cam: Cam = S.on('stop') ? camMix(mid, close, ez(S, 'stop', 50)) : camMix(wide, mid, ez(S, 'lift', 90));
  const pr = mkProj(cam);
  const on = [0, 1, 2, 3, 4].map(i => bank(S.f, S.at('t0', 8 + i * 22)));
  // the drone: on the bench, then lifts, sweeps the rows of the RAM bay, and stops over the lone tag
  const path = [[12, 1.75, 3.2], [13.5, 3.2, 1.5], [16.8, 3.1, -13.5], [23.2, 3.1, -13.5], [23.2, 3.0, -8.5], [16.8, 3.0, -8.5], [17.5, 2.8, -4.2], [QSQ.x - 0.4, 1.8, QSQ.z - 0.7]];
  const fly = clamp01(since(S, 'lift') / Math.max(30, S.at('stop') - S.at('lift')));
  const [dx, dy, dz] = S.on('lift') ? along(path, fly) : path[0];
  const lamp = S.on('lift') ? li(S, 'lift', 10) : 0;
  const spot: [number, number] = S.on('stop') ? [lerp(dx, QSQ.x, ez(S, 'stop', 20)), lerp(dz + 0.15, QSQ.z, ez(S, 'stop', 20))] : [dx, dz + 0.15];
  const pools = [...BANKS.map((b, i) => ({at: [b[0], 0, b[2] + 1.5] as V3, r: i < 3 ? 10 : 7, o: on[i]})), {at: [spot[0], 0, spot[1]] as V3, r: 1.6, o: lamp}];
  const allOn = Math.min(...on);
  const benchP = pr.p(12, 0, 3.6);
  const tOut = S.on('title') ? 1 - li(S, 'title', 12) : 1;
  return <>
    <BackWall pr={pr} lit={0.6 + 0.4 * allOn} />
    <Floor pr={pr} pools={on} ppu={S.on('stop') ? 70 : 40}><WreckFloor /></Floor>
    <Racks pr={pr} />
    <Layer><Bench x={benchP[0]} y={benchP[1]} s={benchP[2]} w={4} /></Layer>
    <WreckTags pr={pr} />
    <Layer><Drone pr={pr} x={dx} y={dy} z={dz} lamp={lamp} spot={spot} /></Layer>
    <Roof pr={pr} on={on} />
    <Night pr={pr} level={0.95 - 0.5 * allOn} pools={pools} />
    <div style={{opacity: tOut}}>
      <Pane at="week" x={100} y={110} s={32}>resets about once a week</Pane>
      <Illus at="week" d={6} x={530} y={120} t="for example" />
      <Pane at="desk" x={100} y={182} s={32}>never on the bench</Pane>
      <Pane at="dbg" x={100} y={254} s={32}>never with the debugger attached</Pane>
    </div>
    <Illus x={1600} y={975} t="illustration" />
    {S.on('title') ? <div style={{position: 'absolute', left: 960, top: 150, transform: `translateX(-50%) translateY(${(1 - ez(S, 'title', 30)) * -40}px)`, opacity: li(S, 'title', 24),
      fontFamily: FONT, fontWeight: 800, fontSize: 96, color: C.text, whiteSpace: 'nowrap', textShadow: '0 6px 28px rgba(0,0,0,0.85)', background: 'rgba(10,12,15,0.6)', borderRadius: 18, padding: '4px 34px'}}>Make It Happen Again</div> : null}
  </>;
};

// ================================================================ S0101 Before anything clever
const QS = ['Is it powered? Are you sure?', 'Is it running the code you think?', 'Can you test just that part?', 'Errata? The right part number?',
  'Comes and goes: timing? stack overflow?', 'Uninitialized variables?', 'Optimizations off?', 'A ground loop?'];
/** The checklist on a clipboard, hanging by the door (plain kit: lines light as they are asked). */
const Clipboard: React.FC<{x: number; y: number; lit: number[]; tick: number; extra: number}> = ({x, y, lit, tick, extra}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 760}}>
    <div style={{position: 'absolute', left: 250, top: -26, width: 260, height: 54, borderRadius: 12, background: 'linear-gradient(180deg,#c7ced5,#7f8a95)', border: '2px solid #4b545d', zIndex: 2}} />
    <div style={{background: '#6b5639', borderRadius: 18, padding: 18, boxShadow: '0 24px 50px rgba(0,0,0,0.55)'}}>
      <div style={{background: '#eef0ea', borderRadius: 6, padding: '40px 30px 26px', fontFamily: FONT, color: '#20262c'}}>
        <div style={{fontSize: 24, fontWeight: 800, letterSpacing: 3, color: '#56606b', borderBottom: '2px solid #c4cad0', paddingBottom: 8, marginBottom: 10}}>BEFORE ANYTHING CLEVER</div>
        {QS.map((q, i) => (
          <div key={i} style={{display: 'flex', alignItems: 'center', gap: 18, padding: '9px 8px', borderBottom: '1.5px solid #d5dade', background: lit[i] > 0 ? rgba(C.yellow, 0.3 * lit[i]) : undefined, opacity: 0.4 + 0.6 * Math.max(lit[i], i === 0 ? tick : 0)}}>
            <div style={{width: 34, height: 34, border: '3px solid #3a4148', borderRadius: 4, position: 'relative', flexShrink: 0}}>
              {i === 0 && tick > 0 ? <svg width={44} height={44} style={{position: 'absolute', left: -2, top: -10}}><path d="M 6 24 L 16 34 L 38 6" fill="none" stroke={C.teal} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="60" strokeDashoffset={60 * (1 - tick)} /></svg> : null}
            </div>
            <div style={{fontSize: 32, fontWeight: 600, whiteSpace: 'nowrap'}}>{q}</div>
          </div>
        ))}
        <div style={{display: 'flex', alignItems: 'center', gap: 18, padding: '7px 8px', opacity: extra}}>
          <div style={{width: 34, height: 34, border: '3px dashed #8a949e', borderRadius: 4}} />
          <div style={{fontFamily: HAND, fontSize: 32, color: '#56606b'}}>your own …</div>
        </div>
      </div>
    </div>
  </div>
);
export const S0101: React.FC = () => {
  const S = useS();
  const pr = mkProj({tx: 33.4, ty: 0.7, tz: -19.6, dist: 6.2, pitch: 13, yaw: 10, fov: 42, cx: 1400, cy: 640});
  const keys = ['q1', 'q2', 'q3', 'q4', 'q5', 'q6', 'q7'];
  const lit = QS.map((_, i) => i < 7 ? li(S, keys[i], 10) : li(S, 'q7', 10, 45));
  // the socket on the back wall, the device on the floor, its cord
  const sock: V3 = [32, 0.55, WALL_Z + 0.02], dev: V3 = [34.4, 0, -19.4];
  const home = ez(S, 'often', 14, 6);
  const plugOut = 0.32 * (1 - home);
  const path = [[38, 3.2, -12], [36.5, 2.2, -15.5], [33.6, 1.2, -19.2], [32.8, 0.95, -19.9]];
  const fly = clamp01(since(S, 'q1') / Math.max(30, S.at('often') - S.at('q1')));
  const [dx0, dy, dz0] = S.on('q1') ? along(path, fly) : path[0];
  const nudge = S.on('often') ? Math.sin(Math.PI * clamp01(since(S, 'often') / 20)) * 0.3 : 0;
  const dx = dx0 - nudge, dz = dz0;
  const ps = pr.p(...sock), s = ps[2];
  const plug = pr.p(sock[0] + 0.05, sock[1], sock[2] + 0.08 + plugOut), pd = pr.p(dev[0] - 0.3, 0.25, dev[2]);
  const devP = pr.p(dev[0], 0, dev[2]);
  return <>
    <BackWall pr={pr} />
    <Floor pr={pr} ppu={60} x0={20} x1={42} z0={WALL_Z} z1={-6} plates={false} stencils={false} />
    <Racks pr={pr} cols={[13, 16]} />
    <Layer>
      {/* the wall socket */}
      <rect x={ps[0] - 0.3 * s} y={ps[1] - 0.3 * s} width={0.6 * s} height={0.6 * s} rx={0.06 * s} fill="#d9dde1" stroke="#8a949e" strokeWidth={2} />
      <rect x={ps[0] - 0.12 * s} y={ps[1] - 0.14 * s} width={0.05 * s} height={0.14 * s} fill="#3a4148" /><rect x={ps[0] + 0.07 * s} y={ps[1] - 0.14 * s} width={0.05 * s} height={0.14 * s} fill="#3a4148" />
      {/* the cord from the device to the plug */}
      <path d={`M ${pd[0]} ${pd[1]} C ${pd[0] - 0.8 * s} ${pd[1] + 0.3 * s}, ${plug[0] + 1.2 * s} ${plug[1] + 0.8 * s}, ${plug[0] + 0.25 * s} ${plug[1] + 0.05 * s}`} fill="none" stroke="#1d2125" strokeWidth={0.07 * s} strokeLinecap="round" />
      {/* prongs show while the plug is out */}
      {plugOut > 0.02 ? <g><rect x={plug[0] - 0.13 * s} y={plug[1] - 0.12 * s} width={0.05 * s} height={0.16 * s} fill="#c9a640" /><rect x={plug[0] + 0.07 * s} y={plug[1] - 0.12 * s} width={0.05 * s} height={0.16 * s} fill="#c9a640" /></g> : null}
      <rect x={plug[0] - 0.24 * s} y={plug[1] - 0.2 * s} width={0.48 * s} height={0.34 * s} rx={0.07 * s} fill="#2a2f35" stroke="#111" strokeWidth={1.5} transform={`translate(0,${-plugOut * 0.3 * s})`} />
      {/* the device it powers */}
      <rect x={devP[0] - 0.55 * devP[2]} y={devP[1] - 0.5 * devP[2]} width={1.1 * devP[2]} height={0.5 * devP[2]} rx={0.08 * devP[2]} fill="#8f98a1" stroke="#4b545d" strokeWidth={2} />
      <circle cx={devP[0] + 0.3 * devP[2]} cy={devP[1] - 0.25 * devP[2]} r={0.06 * devP[2]} fill={home > 0.5 ? '#7cff9a' : '#29402f'} />
      <Drone pr={pr} x={dx} y={dy} z={dz} lamp={S.on('q1') ? 1 : 0} spot={[sock[0] + 0.6, sock[2] + 0.9]} />
    </Layer>
    {S.on('often', 8) ? <Label x={ps[0] - 120} y={ps[1] + 0.9 * s} c={C.teal} o={li(S, 'often', 10, 8)}>plug pushed home</Label> : null}
    <Clipboard x={100} y={240} lit={lit} tick={ez(S, 'often', 16, 22)} extra={li(S, 'own', 14)} />
    <Pane at="own" d={10} x={1000} y={900} s={30}>Keep your own list. It grows every time you're wrong.</Pane>
    <Illus x={1640} y={120} t="illustration" />
    <H>Before anything clever</H>
  </>;
};

// ================================================================ S0102 Warnings are a gift
const IFS = CODE.ifs.split('\n');
const FS = 0.42; // font size of the exhibit lines, world units
export const S0102: React.FC = () => {
  const S = useS();
  const pr = mkProj({tx: 4.6, tz: 4.9, dist: 9.4, pitch: 52, fov: 44, cx: 720, cy: 660});
  const lower = ez(S, 'one', 30, -20); // the lamp comes down
  const rake = ez(S, 'one', 26, 8);    // and its light rakes across
  const miss = li(S, 'one', 14, 40);   // the dashed missing stroke
  const X0 = 0.6, Z1 = 4.0, Z2 = 5.6, CW = FS * 0.6;
  const lampTop = pr.p(-1.6, 6, 4.8), lampP = pr.p(-1.6, lerp(5.2, 0.55, lower), 4.8);
  const shadowsOf = (t: string, z: number, key: string) => Array.from({length: 12}, (_, k) =>
    <text key={key + k} x={X0 + 0.014 * (k + 1)} y={z - 0.024 * (k + 1)} fontFamily={MONO} fontWeight={700} fontSize={FS} fill="#000" opacity={0.085 * rake} style={{whiteSpace: 'pre'}}>{t}</text>);
  // the crates of vendor code, behind; one opens
  const open = ez(S, 'mark', 24);
  const crates: [number, number][] = [[10.6, 6.6], [11.9, 5.6], [12.0, 7.3], [11.2, 4.4], [12.6, 4.6]];
  const opened = crates[0];
  const top = pr.p(opened[0], 0.75, opened[1]);
  const warnAt = pr.p(X0 + 7.5 * CW, 0, Z1 + 0.1);
  return <>
    <BackWall pr={pr} />
    <Floor pr={pr} ppu={160} x0={-3} x1={14} z0={-2} z1={9} plates={false} stencils={false}>
      {/* the raking light falls from the left */}
      <defs><radialGradient id="rake" cx="0" cy="0.5" r="1"><stop offset="0" stopColor="#fff6e0" stopOpacity={0.5} /><stop offset="1" stopColor="#fff6e0" stopOpacity={0} /></radialGradient></defs>
      <ellipse cx={-1.2} cy={4.8} rx={9.5} ry={2.6} fill="url(#rake)" opacity={rake} />
      {shadowsOf(IFS[0], Z1, 'a')}{shadowsOf(IFS[1], Z2, 'b')}
      <text x={X0} y={Z1} fontFamily={MONO} fontWeight={700} fontSize={FS} style={{whiteSpace: 'pre'}}>{colourSvg(IFS[0])}</text>
      <text x={X0} y={Z2} fontFamily={MONO} fontWeight={700} fontSize={FS} style={{whiteSpace: 'pre'}}>{colourSvg(IFS[1])}</text>
      {/* the missing stroke beside the single = */}
      {miss > 0 ? <text x={X0 + 7 * CW} y={Z1} fontFamily={MONO} fontWeight={700} fontSize={FS} fill="none" stroke={C.red} strokeWidth={0.018} strokeDasharray="0.04 0.03" opacity={miss}>=</text> : null}
      {/* exhibit plates under each line */}
      <rect x={X0 - 0.25} y={Z1 - 0.5} width={IFS[0].length * CW + 0.5} height={0.75} rx={0.06} fill="none" stroke={rgba(C.chalk, 0.3)} strokeWidth={0.03} />
      <rect x={X0 - 0.25} y={Z2 - 0.5} width={IFS[1].length * CW + 0.5} height={0.75} rx={0.06} fill="none" stroke={rgba(C.chalk, 0.3)} strokeWidth={0.03} />
    </Floor>
    <Layer>
      {crates.map(([x, z], i) => i === 0 ? null : <Crate key={i} pr={pr} x={x} z={z} w={1.0} h={0.75} d={0.9} c="#7d6544" />)}
      <Crate pr={pr} x={opened[0]} z={opened[1]} w={1.0} h={0.75} d={0.9} c="#7d6544" />
      {/* the lid swings up, and the changed part is taped top and bottom */}
      {open > 0 ? <g>
        <rect x={top[0] - 0.42 * top[2]} y={top[1] - (0.1 + 0.7 * open) * top[2]} width={0.84 * top[2]} height={0.7 * top[2] * open} fill="#eef0ea" stroke="#9aa3ab" strokeWidth={1.5} />
        {[0.2, 0.33, 0.46, 0.59].map((u, i) => <line key={i} x1={top[0] - 0.34 * top[2]} x2={top[0] + 0.3 * top[2]} y1={top[1] - (0.1 + u * open) * top[2]} y2={top[1] - (0.1 + u * open) * top[2]} stroke="#9aa3ab" strokeWidth={2} opacity={open} />)}
        <rect x={top[0] - 0.46 * top[2]} y={top[1] - (0.1 + 0.62 * open) * top[2]} width={0.92 * top[2]} height={0.06 * top[2]} fill={C.teal} opacity={li(S, 'mark', 10, 14)} />
        <rect x={top[0] - 0.46 * top[2]} y={top[1] - (0.1 + 0.16 * open) * top[2]} width={0.92 * top[2]} height={0.06 * top[2]} fill={C.teal} opacity={li(S, 'mark', 10, 20)} />
      </g> : null}
      {/* the inspection lamp, lowered on its cable */}
      <line x1={lampTop[0]} y1={lampTop[1]} x2={lampP[0]} y2={lampP[1]} stroke="#30373f" strokeWidth={3} />
      <path d={`M ${lampP[0] - 26} ${lampP[1]} L ${lampP[0] + 26} ${lampP[1]} L ${lampP[0] + 44} ${lampP[1] + 40} L ${lampP[0] - 44} ${lampP[1] + 40} Z`} fill="#3d454e" stroke="#22272d" strokeWidth={2} />
      <ellipse cx={lampP[0] + 6} cy={lampP[1] + 40} rx={40} ry={9} fill={rake > 0 ? '#fff6e0' : '#555'} opacity={0.4 + 0.6 * rake} />
    </Layer>
    {S.on('warn') ? <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      <path d={`M ${warnAt[0]} ${warnAt[1] - 30} L ${warnAt[0] - 60} ${warnAt[1] - 120}`} stroke="#c9d2da" strokeWidth={2.5} opacity={li(S, 'warn', 8)} />
    </svg> : null}
    {S.on('warn') ? <Label x={warnAt[0] - 60} y={warnAt[1] - 168} anchor="middle" c={C.red} o={li(S, 'warn', 10)} mono>warning: assignment in a condition</Label> : null}
    <Pane at="fix" x={100} y={900} s={32}><b>Turn them all on. Fix them all.</b></Pane>
    {S.on('mark') ? <>
      <Label x={top[0] - 0.6 * top[2]} y={top[1] - 0.82 * top[2] - 54} anchor="end" mono o={li(S, 'mark', 10, 14)} s={26} c={SYN.com}>{CODE.vendor.split('\n')[0]}</Label>
      <Label x={top[0] - 0.6 * top[2]} y={top[1] - 0.25 * top[2] + 22} anchor="end" mono o={li(S, 'mark', 10, 20)} s={26} c={SYN.com}>{CODE.vendor.split('\n')[2]}</Label>
    </> : null}
    <Pane at="mark" d={40} x={1300} y={900} s={28} c={C.dim}>or keep a patch</Pane>
    {S.on('vendor') ? <Label x={pr.p(11.3, 1.0, 3.3)[0]} y={pr.p(11.3, 1.0, 3.3)[1] - 60} c={C.dim} o={li(S, 'vendor', 10)} s={26} anchor="middle">vendor code, sealed</Label> : null}
    <Illus x={1640} y={120} t="illustration" />
    <H>Warnings are a gift</H>
  </>;
};
