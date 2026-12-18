// Reading the wreckage (S0601 to S0604).
import React from 'react';
import {zoomBlur} from '@remotion/effects/zoom-blur';
import {C, FONT, MONO, H, rgba, useS} from '../kit';
import {Illus, Fx} from '../fx';
import {V, CODE} from '../values';
import {mkProj, camMix, Floor, BackWall, Layer, Cam, Proj, Racks, WallPatch, WALL_Z, sqXZ} from '../world';
import {TentTag, TagAt, Label, Bench, Beacon} from '../props';
import {WreckFloor, WreckTags} from '../wreck';
import {Code, Pane, Steps, clamp01, ez, li, since, smooth, lerp, colourSvg} from '../motifs';

// ================================================================ S0601 Cordon the site
const CORD = {x0: 16.3, x1: 23.7, z0: -14.6, z1: -0.4};
const POSTS: [number, number][] = (() => {
  const p: [number, number][] = [];
  for (let i = 0; i <= 4; i++) p.push([lerp(CORD.x0, CORD.x1, i / 4), CORD.z1]);
  for (let i = 1; i <= 4; i++) p.push([CORD.x1, lerp(CORD.z1, CORD.z0, i / 4)]);
  for (let i = 1; i <= 4; i++) p.push([lerp(CORD.x1, CORD.x0, i / 4), CORD.z0]);
  for (let i = 1; i <= 3; i++) p.push([CORD.x0, lerp(CORD.z0, CORD.z1, i / 4)]);
  return p;
})();
const STEPS6 = ['what does the processor say went wrong?', 'where was it? (the stack)', 'keep it somewhere that survives a reset'];
export const S0601: React.FC = () => {
  const S = useS();
  const pr = mkProj({tx: 20, tz: -6.5, dist: 21, pitch: 38, fov: 44, cx: 1240, cy: 560});
  const spin = S.on('t0', 6) && !S.on('s3', 90) ? since(S, 't0', 6) * 0.12 : 0;
  const beaconOn = S.on('s3', 90) ? 1 - li(S, 's3', 20, 90) : li(S, 't0', 10, 6);
  // the stanchions go up one after another, front row first, then the chain is hooked between them
  const postAt = (i: number) => S.at('where', 4 + i * 9);
  const tents = [[20.0, 0.2], [21.5, 0.2], [23.0, 0.2]] as [number, number][];
  const lit = (i: number) => S.on(['s1', 's2', 's3'][i]) ? li(S, ['s1', 's2', 's3'][i], 10) : 0;
  const posts = POSTS.map(([x, z], i) => ({x, z, k: S.f >= postAt(i) ? S.sp(postAt(i), 0, {damping: 12, stiffness: 200}) : 0, d: pr.dep(x, 0, z)}));
  return <>
    <BackWall pr={pr} />
    <Floor pr={pr} ppu={45} stencils={false}><WreckFloor /></Floor>
    <Racks pr={pr} />
    <WreckTags pr={pr} q="?" />
    <Layer>
      {/* the chain between neighbouring posts (drawn once both are up) */}
      {posts.map((p, i) => { const q = posts[(i + 1) % posts.length]; if (p.k < 0.9 || q.k < 0.9) return null;
        const a = pr.p(p.x, 0.95, p.z), b = pr.p(q.x, 0.95, q.z), m = pr.p((p.x + q.x) / 2, 0.7, (p.z + q.z) / 2);
        return <path key={'c' + i} d={`M ${a[0]} ${a[1]} Q ${m[0]} ${m[1] + 6} ${b[0]} ${b[1]}`} fill="none" stroke={C.yellow} strokeWidth={Math.max(2, 0.05 * m[2])} strokeDasharray={`${Math.max(4, 0.12 * m[2])} ${Math.max(2, 0.05 * m[2])}`} />; })}
      {posts.slice().sort((a, b) => b.d - a.d).map((p, i) => { if (p.k <= 0) return null; const b = pr.p(p.x, 0, p.z), t = pr.p(p.x, 1.0 * Math.min(1, p.k), p.z);
        return <g key={i}><ellipse cx={b[0]} cy={b[1]} rx={0.22 * b[2]} ry={0.07 * b[2]} fill="#2a3037" />
          <line x1={b[0]} y1={b[1]} x2={t[0]} y2={t[1]} stroke="#c9d2da" strokeWidth={Math.max(2, 0.07 * b[2])} strokeLinecap="round" />
          <circle cx={t[0]} cy={t[1]} r={Math.max(3, 0.07 * t[2])} fill="#e9eef2" /></g>; })}
      {/* the three numbered tents at the chain */}
      {tents.map(([x, z], i) => { const p = pr.p(x, 0, z); const k = S.on('manual', i * 8) ? S.sp('manual', i * 8) : 0; if (k <= 0) return null;
        return <g key={'t' + i}>
          {lit(i) > 0 ? <ellipse cx={p[0]} cy={p[1] - 0.3 * p[2]} rx={0.6 * p[2]} ry={0.45 * p[2]} fill={rgba(C.yellow, 0.25 * lit(i))} /> : null}
          <TentTag x={p[0]} y={p[1]} h={Math.max(40, 0.62 * p[2]) * Math.min(1, k)} t={String(i + 1)} tone={lit(i) > 0 ? 'value' : 'addr'} />
        </g>; })}
    </Layer>
    {/* the beacon in the roof, turning */}
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      <line x1={1000} y1={112} x2={1880} y2={112} stroke="#2d343c" strokeWidth={14} />
      <line x1={1440} y1={112} x2={1440} y2={150} stroke="#30373f" strokeWidth={4} />
      <Beacon x={1440} y={168} s={80} on={beaconOn} a={spin} />
    </svg>
    <Steps x={60} y={215} w={640} s={28} items={STEPS6} keys={['s1', 's2', 's3']} />
    <Pane at="manual" x={60} y={520} w={640} s={26}>the details depend on the processor: read its manual</Pane>
    <Illus x={1640} y={975} t="illustration" />
    <H>Three things to do</H>
  </>;
};

// ================================================================ S0602 The fork in the taxi line
const LR = V.lr as {code: string; nib: string; bit2: number; stack: string}[];
export const S0602: React.FC = () => {
  const S = useS();
  const pr = mkProj({tx: 10, tz: 3.0, dist: 12, pitch: 44, fov: 44, cx: 1420, cy: 640});
  const draw = ez(S, 'two', 40);
  const nib = S.on('set') ? LR[1].nib : LR[0].nib;
  const lampsIn = ez(S, 'lr', 20);
  const flip2 = S.on('set') ? li(S, 'set', 8) : 0;
  const mainOn = S.on('clear') && !S.on('set') ? 1 : 0, procOn = S.on('set', 6) ? 1 : 0;
  const chase = (k: string, i: number) => S.on(k) ? clamp01((since(S, k) - i * 4) / 6) : 0;
  const ring2 = S.on('bit') ? ez(S, 'bit', 14) : 0;
  // the taxi line: a stem from the front, forking left (main) and right (process)
  const FORK: [number, number] = [10, 2.6];
  const branch = (dir: -1 | 1, t: number): [number, number] => [FORK[0] + dir * 5.2 * t, FORK[1] - 5.4 * t + 1.2 * t * t];
  const TMAX = 0.62; // how far each branch is drawn
  // chevrons are drawn in screen space from projected points: thin strokes far off on the floor layer drop out when rasterized
  const chevs = (dir: -1 | 1, lit: number, key: string) => Array.from({length: 4}, (_, i) => { const t = 0.15 + i * 0.13; const [x, z] = branch(dir, t); const [x2, z2] = branch(dir, t + 0.02);
    const L = Math.hypot(x2 - x, z2 - z), ux = (x2 - x) / L, uz = (z2 - z) / L; const on = lit ? chase(key, i) : 0;
    const w = (a: number, b: number) => pr.p(x + ux * a - uz * b, 0, z + uz * a + ux * b);
    const P = [w(-0.3, -0.42), w(0.16, 0), w(-0.3, 0.42)];
    return <polyline key={i} points={P.map(q => q[0] + ',' + q[1]).join(' ')} fill="none" stroke={on > 0 ? C.yellow : '#7d8995'} strokeWidth={0.16 * P[1][2]} strokeLinecap="round" strokeLinejoin="round" opacity={on > 0 ? 0.5 + 0.5 * on : 0.55} />; });
  const lampX = (b: number) => FORK[0] + (1.5 - b) * 1.6; // bit 3 on the left, bit 0 on the right; the stem runs between bits 2 and 1
  const stemZ0 = 9.5;
  return <>
    <BackWall pr={pr} />
    <Floor pr={pr} ppu={56} x0={0} x1={20} z0={-4} z1={11} plates={false} stencils={false}>
      {draw > 0 ? <g opacity={draw}>
        <line x1={FORK[0]} y1={stemZ0} x2={FORK[0]} y2={lerp(stemZ0, FORK[1], clamp01(draw * 1.5))} stroke={C.yellow} strokeWidth={0.22} />
        {([-1, 1] as const).map(d => { const pts = Array.from({length: 21}, (_, i) => branch(d, (i / 20) * TMAX * clamp01(draw * 1.5 - 0.5))); return <polyline key={d} points={pts.map(p => p.join(',')).join(' ')} fill="none" stroke={C.yellow} strokeWidth={0.22} />; })}
      </g> : null}
      {lampsIn > 0 ? [3, 2, 1, 0].map(b => <text key={b} x={lampX(b)} y={FORK[1] + 1.75} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={0.34} fill={C.addr} opacity={lampsIn}>bit {b}</text>) : null}
    </Floor>
    <Layer>
      {draw >= 1 ? <>{chevs(-1, mainOn, 'clear')}{chevs(1, procOn, 'set')}</> : null}
      {/* four floor lamps: the low four bits of the return code */}
      {lampsIn > 0 ? [3, 2, 1, 0].map(b => { const bit = nib[3 - b] === '1' ? 1 : 0; const on = b === 2 ? (S.on('set') ? flip2 : 0) : bit;
        const p = pr.p(lampX(b), 0, FORK[1] + 1.0), t = pr.p(lampX(b), 0.16, FORK[1] + 1.0), s = p[2];
        return <g key={b} opacity={lampsIn}>
          {on > 0 ? <ellipse cx={p[0]} cy={p[1]} rx={0.5 * s} ry={0.2 * s} fill={rgba('#fff3c4', 0.3 * on)} /> : null}
          <path d={`M ${p[0] - 0.2 * s} ${p[1]} L ${t[0] - 0.16 * s} ${t[1]} A ${0.16 * s} ${0.07 * s} 0 0 1 ${t[0] + 0.16 * s} ${t[1]} L ${p[0] + 0.2 * s} ${p[1]} Z`} fill="#3d454e" />
          <ellipse cx={t[0]} cy={t[1]} rx={0.16 * s} ry={0.07 * s} fill={on > 0 ? '#fff3c4' : '#1b1f24'} stroke="#56616c" strokeWidth={1.5} />
          <text x={t[0]} y={t[1] - 0.3 * s} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={Math.max(26, 0.36 * s)} fill={on > 0.5 ? C.yellow : C.dim}>{b === 2 ? (on > 0.5 ? 1 : 0) : bit}</text>
          {b === 2 && ring2 > 0 ? <ellipse cx={t[0]} cy={t[1] - 0.25 * s} rx={0.42 * s} ry={0.42 * s} fill="none" stroke={C.teal} strokeWidth={3} opacity={ring2} /> : null}
        </g>; }) : null}
    </Layer>
    <Code x={56} y={200} text={CODE.asm} s={26} lang="asm" hl={S.on('c') ? [4] : S.on('test') ? [0, 1] : S.on('set') ? [3] : S.on('clear') ? [2] : []} />
    <Pane at="clear" x={60} y={450} w={760} s={28}><span style={{fontFamily: MONO}}>lr = {LR[0].code}</span>: bit 2 = {LR[0].bit2} → {LR[0].stack}</Pane>
    <Pane at="set" x={60} y={530} w={760} s={28}><span style={{fontFamily: MONO}}>lr = {LR[1].code}</span>: bit 2 = {LR[1].bit2} → {LR[1].stack}</Pane>
    {S.on('main') ? (() => { const [x, z] = branch(-1, TMAX); const q = pr.p(x, 0, z); return <Label x={q[0]} y={q[1] - 64} anchor="middle" s={30} c={C.text} o={li(S, 'main', 12)}>main stack</Label>; })() : null}
    {S.on('proc') ? (() => { const [x, z] = branch(1, TMAX); const q = pr.p(x, 0, z); return <Label x={q[0]} y={q[1] - 64} anchor="middle" s={30} c={C.text} o={li(S, 'proc', 12)}>process stack</Label>; })() : null}
    {S.on('lr') ? <Label x={pr.p(FORK[0], 0, FORK[1] + 2.4)[0]} y={pr.p(FORK[0], 0, FORK[1] + 2.4)[1] + 10} anchor="middle" s={24} c={C.dim} o={lampsIn}>low four bits of lr: <span style={{fontFamily: MONO, color: C.yellow}}>{nib}</span></Label> : null}
    <Illus x={1640} y={975} t="illustration" />
    <H>Which stack?</H>
  </>;
};

// ================================================================ S0603 Straight to the spot
const FRAME = V.frame as string[];
const SP = sqXZ(21, 6) as [number, number]; // the stack pointer's mark, in the stack region
const MON = {x0: 13.6, x1: 18.4, y0: 2.0, y1: 5.0};
const DIV0 = (CODE.div0 as string).split('\n');
const BAD = 3; // the line the program counter points at: int b = a/c;
const Monitor: React.FC<{pr: Proj; under: number}> = ({pr, under}) => (
  <WallPatch pr={pr} z={WALL_Z + 0.06} x0={MON.x0 - 0.2} x1={MON.x1 + 0.2} y0={MON.y0 - 0.2} y1={MON.y1 + 0.2} ppu={190}>
    <rect x={MON.x0 - 0.2} y={-MON.y1 - 0.2} width={MON.x1 - MON.x0 + 0.4} height={MON.y1 - MON.y0 + 0.4} rx={0.12} fill="#2a3037" />
    <rect x={MON.x0} y={-MON.y1} width={MON.x1 - MON.x0} height={MON.y1 - MON.y0} fill="#0d1013" />
    {DIV0.map((l, i) => <text key={i} x={MON.x0 + 0.25} y={-MON.y1 + 0.55 + i * 0.42} fontFamily={MONO} fontWeight={600} fontSize={0.26} style={{whiteSpace: 'pre'}}>{colourSvg(l)}</text>)}
    {under > 0 ? <g>
      <rect x={MON.x0 + 0.12} y={-MON.y1 + 0.27 + BAD * 0.42} width={(MON.x1 - MON.x0 - 0.24)} height={0.38} fill={rgba(C.yellow, 0.12)} opacity={under} />
      <line x1={MON.x0 + 0.25} x2={MON.x0 + 0.25 + (DIV0[BAD].length * 0.156) * under} y1={-MON.y1 + 0.63 + BAD * 0.42} y2={-MON.y1 + 0.63 + BAD * 0.42} stroke={C.red} strokeWidth={0.04} />
    </g> : null}
  </WallPatch>
);
export const S0603: React.FC = () => {
  const S = useS();
  const wide: Cam = {tx: 19, tz: -1.5, dist: 15, pitch: 30, fov: 44, cx: 1250, cy: 660};
  const near: Cam = {tx: 16, ty: (MON.y0 + MON.y1) / 2, tz: WALL_Z, dist: 6.8, pitch: 0, fov: 44, cx: 1240, cy: 505};
  const R0 = S.at('look', 4), RD = 26; // the rush
  const rt = clamp01((S.f - R0) / RD);
  const pr = mkProj(S.f < R0 ? wide : camMix(wide, near, smooth(rt) ** 1.4));
  const rushing = S.f >= R0 && rt < 1;
  const amount = rushing ? 70 * Math.sin(Math.PI * rt) : 0;
  const tagAt = (i: number): [number, number] => [SP[0] - 2.4 + i * 0.7, SP[1] + 1.1];
  const laid = (i: number) => S.on('regs', i * 9) ? 1 : 0;
  const pcLit = S.on('pc') ? li(S, 'pc', 10) : 0;
  const under = S.on('look', RD + 14) ? ez(S, 'look', 20, RD + 14) : 0;
  const spP = pr.p(SP[0], 0, SP[1]);
  const scene = <>
    <BackWall pr={pr} />
    <Floor pr={pr} ppu={40} regions regionLabels={false} stencils={false} nothing={false}>
      {/* the stack pointer's mark */}
      {S.on('push') ? <g opacity={li(S, 'push', 12)}>
        <circle cx={SP[0] - 2.4} cy={SP[1] + 1.1} r={0.32} fill="none" stroke={C.chalk} strokeWidth={0.07} />
        <text x={SP[0] - 2.4} y={SP[1] + 2.25} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={0.62} fill={C.chalk}>SP</text>
      </g> : null}
    </Floor>
    <Monitor pr={pr} under={under} />
    <Racks pr={pr} />
    <Layer>
      {FRAME.map((n, i) => { if (!laid(i)) return null; const [x, z] = tagAt(i); const k = S.sp('regs', i * 9);
        return <TagAt key={i} pr={pr} x={x} z={z} t={n} size={0.6} min={36} w={1.55} tone={i === V.pcIndex && pcLit > 0 ? 'found' : 'value'} o={Math.min(1, k * 1.5)} lift={(1 - Math.min(1, k)) * 30} />; })}
    </Layer>
  </>;
  return <>
    {rushing ? <Fx x={0} y={0} w={1920} h={1080} effects={[zoomBlur({amount, center: [0.62, 0.32], samples: 24})]}>{scene}</Fx> : scene}
    {S.on('push') && !S.on('look', 4) ? <Label x={spP[0] - 2.4 * spP[2]} y={spP[1] + 150} anchor="middle" s={22} c={C.dim}>one tag = one word (4 bytes), from the stack pointer up</Label> : null}
    {S.on('pc') && !S.on('look', 4) ? (() => { const [x, z] = tagAt(V.pcIndex); const p = pr.p(x, 0, z); return <Label x={p[0]} y={p[1] + 30} anchor="middle" s={24} c={C.teal} o={pcLit}>word 7: where you were</Label>; })() : null}
    <Pane at="push" x={60} y={215} w={720} s={28} out={S.at('look', 4)}>pushed on entry: <span style={{fontFamily: MONO}}>{FRAME.join(' ')}</span>, {FRAME.length} words, {V.frameBytes} bytes</Pane>
    <Pane at="pc" x={60} y={335} w={720} s={28} out={S.at('look', 4)}>word {V.pcIndex + 1}, <span style={{fontFamily: MONO}}>hardfault_args[{V.pcIndex}]</span>: the program counter, where you were</Pane>
    {/* the fault status registers: three fields of one register */}
    {S.on('fsr') ? <div style={{position: 'absolute', left: 240, top: 836, width: 1440, opacity: li(S, 'fsr', 14)}}>
      <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 28, color: C.text, marginBottom: 10, background: 'rgba(12,14,17,0.84)', display: 'inline-block', padding: '4px 16px', borderRadius: 10}}>fault status registers: memory · bus · usage</div>
      <div style={{display: 'flex', height: 64, border: `2px solid ${C.line}`, borderRadius: 10, overflow: 'hidden'}}>
        {(['usage', 'bus', 'memory'] as const).map((k, i) => { const [lo, n] = V.cfsr[k] as [number, number];
          return <div key={k} style={{flex: n, background: ['#5a2f2c', '#3e4a2f', '#2f3f52'][i], borderLeft: i ? `2px solid ${C.line}` : undefined, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 14px', opacity: li(S, 'fsr', 10, 10 + i * 10)}}>
            <span style={{fontFamily: MONO, fontSize: 22, color: C.addr}}>{lo + n - 1}</span>
            <span style={{fontFamily: FONT, fontWeight: 800, fontSize: 28, color: C.text}}>{k}</span>
            <span style={{fontFamily: MONO, fontSize: 22, color: C.addr}}>{lo}</span></div>; })}
      </div>
    </div> : null}
    {S.on('tedious') ? <Label x={960} y={968} anchor="middle" s={28} c={C.text} o={li(S, 'tedious', 12)}>tedious to decode: look anyway</Label> : null}
    <Illus x={1640} y={975} t="illustration" />
    <H>What the processor saved for you</H>
  </>;
};

// ================================================================ S0604 Bench and field
export const S0604: React.FC = () => {
  const S = useS();
  const L = {x: 60, y: 440, w: 880, h: 520}, R = {x: 980, y: 440, w: 880, h: 520};
  const leftIn = li(S, 'bkpt', 14), rightIn = li(S, 'spin', 14);
  // left: the drone's spot moves from tag to tag on the frozen board
  const TAGX = [340, 460, 580];
  const read = S.on('bkpt', 20) ? Math.min(2, (S.f - S.at('bkpt', 20)) / 40) : 0;
  const spotX = lerp(TAGX[Math.floor(read)], TAGX[Math.min(2, Math.floor(read) + 1)], smooth(read - Math.floor(read)));
  // right: blink, dark, blink again: a reset loop, every 52 frames while it is being talked about
  const cyc = S.on('spin', 10) ? (S.f - S.at('spin', 10)) % 52 : -1;
  const lampOn = cyc >= 0 && (cyc < 6 || (cyc >= 12 && cyc < 18));
  return <>
    <Code x={60} y={205} text={CODE.handler} s={26} hl={S.on('spin') ? [2] : S.on('bkpt') ? [1] : []} />
    <Pane at="bkpt" x={1010} y={205} w={850} s={27}><b>debugger attached</b>: stop and look</Pane>
    <Pane at="spin" x={1010} y={285} w={850} s={27}><b>none attached</b>: spin until the watchdog resets</Pane>
    {/* left: the bench under the floods */}
    <div style={{position: 'absolute', left: L.x, top: L.y, width: L.w, height: L.h, opacity: leftIn, borderRadius: 14, overflow: 'hidden', border: `2px solid ${C.line}`}}>
      <svg width={L.w} height={L.h}>
        <defs><radialGradient id="flood6" cx="0.5" cy="0.1" r="0.9"><stop offset="0" stopColor="#e9eef2" stopOpacity={0.22} /><stop offset="1" stopColor="#e9eef2" stopOpacity={0} /></radialGradient></defs>
        <rect width={L.w} height={L.h} fill="#20262c" />
        <rect y={L.h * 0.62} width={L.w} height={L.h * 0.38} fill="#3a3f45" />
        <ellipse cx={L.w / 2} cy={60} rx={L.w * 0.7} ry={L.h * 0.9} fill="url(#flood6)" />
        {[200, 440, 680].map(x => <g key={x}><rect x={x - 60} y={16} width={120} height={16} rx={4} fill="#353d46" /><ellipse cx={x} cy={34} rx={42} ry={8} fill="#f4f8fb" /></g>)}
        <Bench x={L.w / 2} y={L.h * 0.86} s={110} w={6.2}>
          <rect x={-1.6} y={-0.25} width={3.2} height={0.25} rx={0.03} fill={C.board} stroke="#1d4a32" strokeWidth={0.02} />
          <rect x={-0.3} y={-0.2} width={0.6} height={0.15} fill="#1b1f24" />
        </Bench>
        {TAGX.map((x, i) => <TentTag key={i} x={x} y={L.h * 0.86 - 1.75 * 110 + 8} h={40} t={['r0', 'lr', 'pc'][i]} />)}
        {/* the drone, hovering, its light on the tag it reads */}
        <polygon points={`${spotX - 12},150 ${spotX + 12},150 ${spotX + 60},${L.h * 0.86 - 1.75 * 110 + 14} ${spotX - 60},${L.h * 0.86 - 1.75 * 110 + 14}`} fill="#eef6ff" opacity={0.12} />
        <g transform={`translate(${spotX},130) scale(110)`}>
          <rect x={-0.36} y={-0.16} width={0.72} height={0.26} rx={0.1} fill="#3b434c" />
          <line x1={-0.66} y1={-0.06} x2={0.66} y2={-0.06} stroke="#2a3037" strokeWidth={0.08} />
          <ellipse cx={-0.66} cy={-0.12} rx={0.32} ry={0.06} fill={rgba('#cfd8e0', 0.3)} /><ellipse cx={0.66} cy={-0.12} rx={0.32} ry={0.06} fill={rgba('#cfd8e0', 0.3)} />
          <ellipse cx={0} cy={0.15} rx={0.07} ry={0.03} fill="#fff" />
        </g>
      </svg>
      <div style={{position: 'absolute', left: 18, top: L.h - 58, fontFamily: FONT, fontWeight: 800, fontSize: 26, color: C.text, background: 'rgba(12,14,17,0.8)', borderRadius: 8, padding: '4px 12px'}}>on the bench: frozen, and read</div>
    </div>
    {/* right: the same device on a post in a field at dusk */}
    <div style={{position: 'absolute', left: R.x, top: R.y, width: R.w, height: R.h, opacity: rightIn, borderRadius: 14, overflow: 'hidden', border: `2px solid ${C.line}`}}>
      <svg width={R.w} height={R.h}>
        <defs><linearGradient id="dusk6" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1c2440" /><stop offset="0.55" stopColor="#5a4a63" /><stop offset="0.7" stopColor="#c07a5a" /></linearGradient></defs>
        <rect width={R.w} height={R.h} fill="url(#dusk6)" />
        <path d={`M 0 ${R.h * 0.68} Q ${R.w * 0.3} ${R.h * 0.64} ${R.w * 0.6} ${R.h * 0.67} T ${R.w} ${R.h * 0.66} V ${R.h} H 0 Z`} fill="#1f2a22" />
        {Array.from({length: 40}, (_, i) => { const x = (i * 97) % R.w, h = 8 + (i * 37) % 14; return <line key={i} x1={x} y1={R.h * 0.7 + (i * 13) % 40} x2={x + 3} y2={R.h * 0.7 + (i * 13) % 40 - h} stroke="#2d3b30" strokeWidth={2} />; })}
        <rect x={R.w * 0.55 - 7} y={R.h * 0.4} width={14} height={R.h * 0.34} fill="#4a3c2c" />
        <rect x={R.w * 0.55 - 46} y={R.h * 0.33} width={92} height={62} rx={8} fill="#5d6b78" stroke="#2a3037" strokeWidth={3} />
        {lampOn ? <circle cx={R.w * 0.55 + 26} cy={R.h * 0.33 + 18} r={26} fill={rgba('#7cff9a', 0.3)} /> : null}
        <circle cx={R.w * 0.55 + 26} cy={R.h * 0.33 + 18} r={8} fill={lampOn ? '#7cff9a' : '#29402f'} />
      </svg>
      <div style={{position: 'absolute', left: 18, top: R.h - 58, fontFamily: FONT, fontWeight: 800, fontSize: 26, color: C.text, background: 'rgba(12,14,17,0.8)', borderRadius: 8, padding: '4px 12px'}}>in the field: nobody there</div>
    </div>
    {S.on('desk') ? <div style={{position: 'absolute', left: 960, top: 975, transform: 'translateX(-50%)', opacity: li(S, 'desk', 12), fontFamily: FONT, fontWeight: 700, fontSize: 28, color: C.text, background: 'rgba(12,14,17,0.84)', borderRadius: 10, padding: '4px 18px', whiteSpace: 'nowrap'}}>
      the desk is easy; <span style={{opacity: S.on('field') ? li(S, 'field', 12) : 0}}>the field is hard</span></div> : null}
    <Illus x={1640} y={130} t="illustration" />
    <H>Stop, or spin</H>
  </>;
};
