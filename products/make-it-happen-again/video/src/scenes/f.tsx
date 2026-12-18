// Memory that isn't yours (S0501 to S0504).
import React, {useMemo} from 'react';
import {C, FONT, MONO, HAND, H, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {V, CODE} from '../values';
import {mkProj, Floor, BackWall, Layer, Proj, V3, sqXZ} from '../world';
import {Drone, TentTag, Label, Crate, PtrString, Beacon} from '../props';
import {Code, Pane, ez, li, since, along, lerp} from '../motifs';
import {bakeShaft, geom, nA} from '../shaft.mjs';

// ================================================================ S0501 The bay that gets reused
// The stack region of the RAM bay, drawn at a finer scale: one small square = one int.
export const BAY = {x0: 21, z0: -6.4, n: 10, s: 0.3};
export const bayXZ = (k: number): [number, number] => [BAY.x0 + ((k % 10) + 0.5) * BAY.s, BAY.z0 + (Math.floor(k / 10) + 0.5) * BAY.s];
export const PK = 37; // the square whose address is handed back
export const ARROW = {x: 22.5, z0: -3.3, z1: -2.35};
export const CALLER_TAGS: [number, number][] = [[21.6, -0.95], [22.5, -0.95], [23.4, -0.95]];
/** The painted return arrow ("the way back"), pointing to the caller; scuff 0..1 rubs it out. */
export const ReturnArrow: React.FC<{scuff?: number; o?: number; words?: boolean}> = ({scuff = 0, o = 1, words = true}) => {
  const {x, z0, z1} = ARROW;
  return <g opacity={o}>
    <path d={`M ${x - 0.12} ${z0} L ${x + 0.12} ${z0} L ${x + 0.12} ${z1 - 0.32} L ${x + 0.32} ${z1 - 0.32} L ${x} ${z1} L ${x - 0.32} ${z1 - 0.32} L ${x - 0.12} ${z1 - 0.32} Z`} fill={C.chalk} opacity={0.85} />
    {words ? <text x={x + 0.45} y={(z0 + z1) / 2 + 0.08} fontFamily={FONT} fontWeight={800} fontSize={0.22} fill={C.chalk} opacity={0.8}>way back</text> : null}
    {scuff > 0 ? <g opacity={scuff}>
      {Array.from({length: 9}, (_, i) => <path key={i} d={`M ${x - 0.4 + i * 0.09} ${z0 + 0.05} l ${0.18} ${z1 - z0 - 0.1}`} stroke="#3a4148" strokeWidth={0.09} />)}
      <ellipse cx={x} cy={(z0 + z1) / 2} rx={0.45} ry={0.3} fill="#2c3238" opacity={0.6} />
    </g> : null}
  </g>;
};
/** The function's bay: chalk outline and name (chalk 0..1), a hundred squares each with a small flat tag (tags 0..1). */
export const FnBay: React.FC<{chalk: number; tags: number; hot?: number; words?: boolean}> = ({chalk, tags, hot = -1, words = true}) => <g>
  {Array.from({length: 100}, (_, k) => { const [x, z] = bayXZ(k); return <g key={k}>
    <rect x={x - BAY.s / 2 + 0.015} y={z - BAY.s / 2 + 0.015} width={BAY.s - 0.03} height={BAY.s - 0.03} fill="#53606b" stroke="#6d7a85" strokeWidth={0.012} />
    {tags > 0 ? <rect x={x - 0.08} y={z - 0.05} width={0.16} height={0.1} rx={0.015} fill={k === hot ? C.yellow : '#c9a640'} opacity={tags} /> : null}
  </g>; })}
  <rect x={BAY.x0} y={BAY.z0} width={BAY.n * BAY.s} height={BAY.n * BAY.s} fill="none" stroke={C.chalk} strokeWidth={0.05} strokeDasharray="0.2 0.1" opacity={chalk} />
  {words ? <text x={BAY.x0 + 1.5} y={BAY.z0 - 0.18} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={0.27} fill={C.chalk} opacity={chalk}>dont_return_stack_memory</text> : null}
</g>;
const STACKDIAG: [string, boolean][] = [["main's locals", false], ['the way back to main', true], ["the caller's locals", false], ['the way back to the caller', true]];
export const S0501: React.FC = () => {
  const S = useS();
  const pr = mkProj({tx: 22.6, tz: -3.4, dist: 8.2, pitch: 52, fov: 44, cx: 1300, cy: 610});
  const chalk = S.on('ret', 20) ? 1 - li(S, 'ret', 24, 20) : ez(S, 'arr', 30);
  const tags = S.on('ret', 20) ? 1 - li(S, 'ret', 24, 20) : ez(S, 'arr', 30, 20);
  const strP = ez(S, 'hand', 40);
  // the next call's crates roll in from behind on rollers; the third runs on onto the arrow
  const roll = (d: number) => ez(S, 'over', 46, d);
  const ca = roll(0), cb = roll(10), cc = S.on('wreck') ? ez(S, 'wreck', 40) : 0;
  const ccZ = S.on('wreck') ? lerp(-4.2, -2.85, cc) : lerp(-10.5, -4.2, roll(22));
  const scuff = S.on('wreck', 30) ? li(S, 'wreck', 20, 30) : 0;
  const [px, pz] = bayXZ(PK);
  return <>
    <BackWall pr={pr} />
    <Floor pr={pr} ppu={120} x0={14} x1={28} z0={-14} z1={2} plates={false} stencils={false} regions regionLabels={false} nothing={false}>
      {/* rollers behind the bay */}
      {S.on('over', -20) ? <g opacity={li(S, 'over', 16, -20)}>{Array.from({length: 14}, (_, i) => <rect key={i} x={21.2} y={-10.6 + i * 0.27} width={2.6} height={0.08} rx={0.04} fill="#7d8995" />)}</g> : null}
      <FnBay chalk={chalk} tags={tags} hot={PK} />
      <ReturnArrow scuff={scuff} />
      {/* the caller's bay */}
      <rect x={21} y={-2.15} width={3} height={1.9} fill="none" stroke={C.chalk} strokeWidth={0.05} strokeDasharray="0.2 0.1" opacity={0.8} />
      <text x={21.1} y={-1.9} fontFamily={HAND} fontWeight={700} fontSize={0.26} fill={C.chalk} opacity={0.8}>caller</text>
    </Floor>
    <Layer>
      {CALLER_TAGS.map(([x, z], i) => { const p = pr.p(x, 0, z); return <TentTag key={i} x={p[0]} y={p[1]} h={Math.max(30, 0.36 * p[2])} t="" w={Math.max(30, 0.36 * p[2]) * 1.3} />; })}
      <PtrString pr={pr} a={[CALLER_TAGS[0][0], 0.3, CALLER_TAGS[0][1]]} b={[px, 0, pz]} p={strP} w={0.035} />
      <Crate pr={pr} x={21.75} z={lerp(-11, -5.6, ca)} w={1.3} h={0.55} d={1.3} o={S.on('over') ? 1 : 0} />
      <Crate pr={pr} x={23.25} z={lerp(-11, -5.6, cb)} w={1.3} h={0.55} d={1.3} o={S.on('over', 10) ? 1 : 0} />
      <Crate pr={pr} x={22.5} z={ccZ} w={1.5} h={0.5} d={0.75} o={S.on('over', 22) ? 1 : 0} />
    </Layer>
    {S.on('hand', 40) ? (() => { const p = pr.p(CALLER_TAGS[0][0], 0, CALLER_TAGS[0][1]); return <Label x={p[0] - 50} y={p[1] - 70} anchor="end" s={24} c={C.text} o={li(S, 'hand', 10, 40)}>the address handed back</Label>; })() : null}
    {S.on('arr', 30) ? <Label x={1840} y={985} anchor="end" s={20} c={C.dim}>here, one small square = one int</Label> : null}
    <Code x={70} y={215} text={CODE.stackmem} s={28} hl={S.on('hand') ? [2] : S.on('arr') ? [1] : []} />
    {/* the stack, toward lower addresses */}
    {S.on('frame') ? <div style={{position: 'absolute', left: 70, top: 430, width: 640, opacity: li(S, 'frame', 14)}}>
      <div style={{display: 'inline-block', fontFamily: FONT, fontWeight: 800, fontSize: 24, color: C.dim, letterSpacing: 1.5, marginBottom: 8, textTransform: 'uppercase', background: 'rgba(12,14,17,0.84)', borderRadius: 6, padding: '2px 10px'}}>the stack</div>
      {STACKDIAG.map(([t, back], i) => <div key={i} style={{opacity: li(S, 'frame', 10, 8 + i * 8), marginBottom: 8, borderRadius: 8, padding: '6px 16px', fontFamily: FONT, fontWeight: 600, fontSize: 26, whiteSpace: 'nowrap',
        background: back ? '#3a4047' : 'rgba(12,14,17,0.84)', border: `1.5px solid ${back ? rgba(C.chalk, 0.6) : rgba(C.dim, 0.3)}`, color: C.text}}>{back ? '↓ ' : ''}{t}</div>)}
      <div style={{opacity: li(S, 'frame', 10, 40), borderRadius: 8, padding: '8px 16px', background: 'rgba(12,14,17,0.84)', border: `2px solid ${rgba(C.yellow, 0.6)}`}}>
        <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 26, color: C.text, marginBottom: 4}}>this function's locals:</div>
        {['uint8_t localArray[256];', 'uint16_t *heapPtr;', 'uint8_t *heapPtr2;'].map(l => <div key={l} style={{fontFamily: MONO, fontSize: 26, color: '#dde3e8', whiteSpace: 'pre'}}>{l}</div>)}
      </div>
      <div style={{position: 'absolute', right: -64, top: 44, bottom: 0, width: 40, opacity: li(S, 'frame', 10, 48)}}>
        <svg width={40} height={380} style={{overflow: 'visible'}}><line x1={20} y1={0} x2={20} y2={340} stroke={C.dim} strokeWidth={4} /><polygon points="8,330 32,330 20,356" fill={C.dim} /></svg>
      </div>
    </div> : null}
    {S.on('frame') ? <div style={{position: 'absolute', left: 784, top: 560, transform: 'rotate(90deg)', transformOrigin: 'left top', fontFamily: FONT, fontWeight: 700, fontSize: 22, color: C.dim, whiteSpace: 'nowrap', opacity: li(S, 'frame', 10, 48), background: 'rgba(12,14,17,0.84)', borderRadius: 6, padding: '1px 8px'}}>toward lower addresses</div> : null}
    <Illus x={1640} y={210} t="illustration" />
    <H>A pointer into the stack</H>
  </>;
};

// ================================================================ S0502 Two tags on one hook
const HOOK = sqXZ(19, 9) as [number, number]; // a square in the heap
export const S0502: React.FC = () => {
  const S = useS();
  const pr = mkProj({tx: HOOK[0] - 0.4, tz: HOOK[1] + 0.6, dist: 6.4, pitch: 18, fov: 44, cx: 1250, cy: 700});
  const [T1, T2] = V.map.heapTags as number[];
  const post = pr.p(HOOK[0], 0, HOOK[1]), top = pr.p(HOOK[0], 1.7, HOOK[1]), s = top[2];
  const hookAt: [number, number] = [top[0] + 0.32 * s, top[1] + 0.1 * s];
  // tag 1 hung on {heap}, taken off on {give}; the string (the returned pointer) arrives on {ret}; tag 2 on {later}
  const t1 = S.on('give') ? 1 - li(S, 'give', 14) : ez(S, 'heap', 20, 20);
  const t1Up = S.on('give') ? ez(S, 'give', 20) * 0.6 * s : (1 - ez(S, 'heap', 20, 20)) * 0.4 * s;
  const t1Back = S.on('two') ? ez(S, 'two', 16) : 0; // the first owner still writes there: its tag is back on the hook
  const t2 = S.on('later') ? ez(S, 'later', 20) : 0;
  // swinging into each other, damped after {alarm}
  const sw = S.on('two', 10) ? since(S, 'two', 10) : 0;
  const amp = S.on('two', 10) ? Math.min(1, sw / 12) * (S.on('alarm', 40) ? Math.exp(-since(S, 'alarm', 40) / 20) : 1) : 0;
  // at rest the two cords hang 30 degrees out; the swing brings the tags together in the middle
  const sway = amp * 14 * Math.abs(Math.sin(sw / 9)); // 0..14
  const a1 = 30 - sway * 1.8, a2 = -30 + sway * 1.8;
  const bump = amp > 0.2 && Math.abs(Math.sin(sw / 9)) > 0.97;
  // the numbers turn: each knock writes the other's value
  const knocks = S.on('two', 10) ? Math.floor(sw / (9 * Math.PI) + 0.5) : 0;
  const v1 = knocks % 2 ? T2 : T1, v2 = knocks % 2 ? T1 : T2;
  const H_ = 0.55 * s;
  const tagG = (val: number, ang: number, dx: number, o: number, up = 0) => <g opacity={o} transform={`rotate(${ang} ${hookAt[0]} ${hookAt[1]})`}>
    <line x1={hookAt[0]} y1={hookAt[1]} x2={hookAt[0] + dx} y2={hookAt[1] + 0.45 * s - up} stroke="#e8dcc0" strokeWidth={2} />
    <TentTag x={hookAt[0] + dx} y={hookAt[1] + 0.45 * s + H_ - up} h={H_} t={String(val)} />
  </g>;
  const strP = ez(S, 'ret', 30);
  return <>
    <BackWall pr={pr} />
    <Floor pr={pr} ppu={110} x0={12} x1={26} z0={-16} z1={2} plates={false} stencils={false} regions regionLabels={false} />
    {/* the fault beacon in the roof: dark throughout */}
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      <line x1={1260} y1={110} x2={1840} y2={110} stroke="#2d343c" strokeWidth={14} />
      <line x1={1560} y1={110} x2={1560} y2={160} stroke="#30373f" strokeWidth={4} />
      <Beacon x={1560} y={176} s={80} on={0} />
    </svg>
    {S.on('alarm') ? <Label x={1560} y={210} anchor="middle" s={24} c={C.dim} o={li(S, 'alarm', 12)}>fault beacon: dark</Label> : null}
    <Layer>
      <PtrString pr={pr} a={[HOOK[0] - 7, 0, HOOK[1] + 7]} b={[HOOK[0], 0, HOOK[1] + 0.05]} p={strP} w={0.03} />
      <line x1={post[0]} y1={post[1]} x2={top[0]} y2={top[1]} stroke="#56616c" strokeWidth={0.08 * s} strokeLinecap="round" />
      <ellipse cx={post[0]} cy={post[1]} rx={0.25 * s} ry={0.07 * s} fill="#3d454e" />
      <path d={`M ${top[0]} ${top[1]} L ${hookAt[0]} ${top[1]} q ${0.06 * s} ${0.02 * s} 0 ${0.1 * s}`} fill="none" stroke="#c9d2da" strokeWidth={0.04 * s} strokeLinecap="round" />
      {t1 > 0 && !S.on('two') ? tagG(T1, 0, -0.05 * s, t1, t1Up) : null}
      {t2 > 0 ? tagG(v2, S.on('two') ? a2 : 0, 0, t2) : null}
      {t1Back > 0 ? tagG(v1, a1, 0, t1Back) : null}
      {bump ? <circle cx={hookAt[0]} cy={hookAt[1] + 0.9 * s} r={0.18 * s} fill="none" stroke={C.yellow} strokeWidth={3} opacity={0.6} /> : null}
    </Layer>
    {S.on('heap') ? <Label x={pr.p(HOOK[0], 0, HOOK[1])[0] - 260} y={pr.p(HOOK[0], 0, HOOK[1])[1] + 30} anchor="end" s={24} c={C.text} o={li(S, 'heap', 12)}>heap</Label> : null}
    <Label x={1840} y={985} anchor="end" s={20} c={C.dim}>tag values: for example</Label>
    <Code x={70} y={215} text={CODE.freed} s={28} hl={S.on('ret') ? [3] : S.on('give') ? [2] : S.on('heap') ? [1] : []} />
    <Pane at="watch" x={70} y={470} w={620} s={30}><b>no fault, ever</b></Pane>
    <Pane at="two" x={70} y={560} w={620} s={30}><b>two owners, one place</b></Pane>
    <Illus x={1640} y={120} t="illustration" />
    <H>Freed isn't safe either</H>
  </>;
};

// ================================================================ the name strip (S0503, S0504): here one square is one byte
export const SX0 = 2, SZ = 6.2;
const NLEN = V.name.len as number, NT = V.name.typed as number;
const TILES = (V.name.tiles as string).slice(0, NLEN).split('');
export const STRIPCAM = {tx: 12, tz: 6.4, dist: 27.5, pitch: 46, fov: 40, cx: 1328, cy: 620};
/** The strip: the 16-square name and, past the chalk line, the painted return arrow. laid(i): tile i's drop 0..1 (i from 0). */
const Strip: React.FC<{pr: Proj; laid: (i: number) => number; newArrow?: number; children?: React.ReactNode}> = ({pr, laid, newArrow = 0, children}) => (
  <Floor pr={pr} ppu={70} x0={-4} x1={26} z0={0} z1={12} plates={false} stencils={false} pools={[0, 0, 0, 1, 1]} nothing={false}>
    {Array.from({length: NT}, (_, i) => <rect key={i} x={SX0 + i + 0.04} y={SZ - 0.46} width={0.92} height={0.92} fill="#454c54" stroke="#6d7a85" strokeWidth={0.03} />)}
    <rect x={SX0} y={SZ - 0.55} width={NLEN} height={1.1} fill="none" stroke={C.chalk} strokeWidth={0.06} strokeDasharray="0.25 0.12" />
    <line x1={SX0 + NLEN} x2={SX0 + NLEN} y1={SZ - 0.8} y2={SZ + 0.8} stroke={C.chalk} strokeWidth={0.1} />
    <text x={SX0 + 0.1} y={SZ - 0.75} fontFamily={HAND} fontWeight={700} fontSize={0.62} fill={C.chalk}>name</text>
    {/* the painted return arrow over the next four squares */}
    <path d={`M ${SX0 + NLEN + 0.2} ${SZ - 0.14} L ${SX0 + NT - 1.0} ${SZ - 0.14} L ${SX0 + NT - 1.0} ${SZ - 0.36} L ${SX0 + NT - 0.2} ${SZ} L ${SX0 + NT - 1.0} ${SZ + 0.36} L ${SX0 + NT - 1.0} ${SZ + 0.14} L ${SX0 + NLEN + 0.2} ${SZ + 0.14} Z`} fill={C.chalk} opacity={0.85} />
    <text x={SX0 + NLEN + 2} y={SZ + 1.05} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={0.42} fill={C.chalk} opacity={0.85}>return here</text>
    {/* the tiles */}
    {Array.from({length: NT}, (_, i) => { const k = laid(i); if (k <= 0) return null; const x = SX0 + i + 0.5, lit = i >= NLEN && newArrow > 0;
      return <g key={i} opacity={Math.min(1, k * 2)} transform={`translate(${x},${SZ}) scale(${1.25 - 0.25 * k}) translate(${-x},${-SZ})`}>
        <rect x={x - 0.42} y={SZ - 0.42} width={0.84} height={0.84} rx={0.08} fill={lit ? '#f6e7b0' : '#e9e2cf'} stroke="#9a8a62" strokeWidth={0.04} />
        {i < NLEN ? <text x={x} y={SZ + 0.2} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={0.56} fill="#20262c">{TILES[i]}</text>
          : /* tiles 17 to 20 carry pieces of a new arrow, pointing back into the name */
          i === NLEN ? <path d={`M ${x - 0.36} ${SZ} L ${x + 0.1} ${SZ - 0.36} L ${x + 0.1} ${SZ - 0.13} L ${x + 0.42} ${SZ - 0.13} L ${x + 0.42} ${SZ + 0.13} L ${x + 0.1} ${SZ + 0.13} L ${x + 0.1} ${SZ + 0.36} Z`} fill={lit ? C.red : '#8a7f6a'} />
          : <rect x={x - 0.42} y={SZ - 0.13} width={0.84} height={0.26} fill={lit ? C.red : '#8a7f6a'} />}
      </g>; })}
    {children}
  </Floor>
);

// ================================================================ S0503 Tiles past the line
export const S0503: React.FC = () => {
  const S = useS();
  const pr = mkProj(STRIPCAM);
  const tAt = (i: number) => i < NLEN ? S.at('loop', 20 + i * 10) : S.at('past', 10 + (i - NLEN) * 30);
  const laid = (i: number) => (S.f >= tAt(i) ? ez(S, tAt(i), 8) : 0);
  const newArrow = S.on('hack') ? li(S, 'hack', 12) : 0;
  // the drone follows the new arrow into the name strip
  const go = ez(S, 'goes', 70);
  const d0: V3 = [SX0 + NT - 4, 2.4, SZ + 1.2], d1: V3 = [SX0 + 5, 2.0, SZ + 0.6];
  const dp = S.on('goes') ? along([d0, [SX0 + NLEN - 2, 2.6, SZ + 1.0], d1], go) : d0;
  const lineHl = S.on('goes') ? [17] : S.on('ret') ? [11, 13] : S.on('past') ? [6] : S.on('long') ? [13] : S.on('loop') ? [5, 6, 7, 8] : [14];
  const cl = pr.p(SX0 + NLEN, 0, SZ + 1.6); // below the strip: the drone rests above its far end
  return <>
    <BackWall pr={pr} />
    <Strip pr={pr} laid={laid} newArrow={newArrow} />
    <Layer><Drone pr={pr} x={dp[0]} y={dp[1]} z={dp[2]} k={2.6} spot={[dp[0], SZ]} /></Layer>
    {S.on('past', 10) && !S.on('ret') ? <Label x={cl[0]} y={cl[1]} anchor="middle" s={24} c={C.text} o={li(S, 'past', 10, 10)}>tile 17 crosses the line</Label> : null}
    <Label x={1840} y={985} anchor="end" s={20} c={C.dim}>here, one square = one byte</Label>
    <Code x={56} y={200} text={CODE.name} s={26} lh={1.34} hl={lineHl} />
    <Pane at="long" x={800} y={215} w={1040} s={28}>for example: <span style={{fontFamily: MONO, color: C.yellow}}>name</span> is {NLEN} bytes, and the saved return address sits right after it</Pane>
    <Pane at="ret" x={800} y={315} w={1040} s={28}>a {NT}-character name covers it with characters {V.name.ret[0]} to {V.name.ret[V.name.ret.length - 1]}</Pane>
    <Illus x={760} y={975} t="illustration" />
    <H>A name too long</H>
  </>;
};

// ================================================================ S0504 Canaries and deep stacks
const SHAFT = {x: 1040, y: 360, k: 1.12};
export const S0504: React.FC = () => {
  const S = useS();
  const part2 = S.on('so');
  const fade2 = li(S, 'so', 16);
  // part 1: the strip again, with a toy canary between the name and the arrow
  const pr = mkProj({...STRIPCAM, cx: 1180}); // a little left of S0503, so the drone beyond the arrow stays in frame
  const tAt = (i: number) => i < NLEN ? -100 : S.at('check', (i - NLEN) * 8);
  const laid = (i: number) => (i < NLEN ? 1 : S.f >= tAt(i) ? ez(S, tAt(i), 6) : 0);
  const perch = pr.p(SX0 + NLEN, 0.5, SZ);
  const knock = S.on('check', 4) ? since(S, 'check', 4) : -1;
  const cx = perch[0] + (knock > 0 ? knock * 4 : 0), cy = perch[1] + (knock > 0 ? -10 * knock + 0.9 * knock * knock : 0), ca = knock > 0 ? knock * 14 : 0;
  const canaryIn = S.on('canary') ? ez(S, 'canary', 16) : 0;
  const barrier = S.on('fail') ? S.sp('fail', 14, {damping: 12, stiffness: 180}) : 0;
  const dGo = S.on('fail') ? ez(S, 'fail', 40) : 0;
  const dp: V3 = [lerp(SX0 + NT - 0.2, SX0 + NT - 1.2, dGo), 2.6, SZ - 0.4];
  const bTop = pr.p(SX0 + NLEN + 2, 1.3, SZ), bBot = pr.p(SX0 + NLEN + 2, 0, SZ);
  // part 2: the shaft, baked with Matter.js
  const snaps = useMemo(() => bakeShaft(V.task), []);
  const G = useMemo(() => geom(V.task), []), NA = nA(G);
  const k = Math.max(0, Math.min(snaps.length - 1, S.f - S.at('deep', -10)));
  const snap = snaps[Math.floor(k)];
  const X = (x: number) => SHAFT.x + x * SHAFT.k, Y = (y: number) => SHAFT.y + y * SHAFT.k;
  const calls = snap.slice(0, NA).filter(Boolean).length;
  return <>
    {!part2 || fade2 < 1 ? <div style={{position: 'absolute', inset: 0, opacity: 1 - fade2}}>
      <BackWall pr={pr} />
      <Strip pr={pr} laid={laid} newArrow={S.on('check', 30) ? 1 : 0} />
      <Layer>
        {/* the perch, and the canary on it (knocked off by tile 17) */}
        <line x1={perch[0]} y1={perch[1]} x2={pr.p(SX0 + NLEN, 0, SZ)[0]} y2={pr.p(SX0 + NLEN, 0, SZ)[1]} stroke="#8a96a2" strokeWidth={4} opacity={canaryIn} />
        {canaryIn > 0 && cy < 1200 ? <g transform={`translate(${cx},${cy}) rotate(${ca}) scale(${0.8 * canaryIn})`}>
          <ellipse cx={0} cy={-22} rx={30} ry={20} fill="#f6d33a" stroke="#b8961c" strokeWidth={2} />
          <circle cx={22} cy={-44} r={15} fill="#f6d33a" stroke="#b8961c" strokeWidth={2} />
          <polygon points="35,-46 48,-42 35,-38" fill="#ef8a2b" />
          <circle cx={26} cy={-47} r={3} fill="#1b1d20" />
          <path d="M -28 -26 L -46 -36 L -40 -18 Z" fill="#e2bd2a" />
          <line x1={-4} y1={-3} x2={-6} y2={6} stroke="#ef8a2b" strokeWidth={3} /><line x1={6} y1={-3} x2={8} y2={6} stroke="#ef8a2b" strokeWidth={3} />
        </g> : null}
        {/* the red barrier drops across the arrow */}
        {barrier > 0 ? <g>
          <line x1={bBot[0] - 0.9 * bBot[2]} y1={bBot[1]} x2={bTop[0] - 0.9 * bTop[2]} y2={bTop[1]} stroke="#56616c" strokeWidth={6} />
          <g transform={`rotate(${lerp(-80, 0, barrier)} ${bTop[0] - 0.9 * bTop[2]} ${bTop[1]})`}>
            <rect x={bTop[0] - 0.9 * bTop[2]} y={bTop[1] - 9} width={2.6 * bTop[2]} height={18} rx={6} fill={C.red} />
            {[0.4, 1.1, 1.8].map(u => <rect key={u} x={bTop[0] + (u - 0.9) * bTop[2]} y={bTop[1] - 9} width={0.3 * bTop[2]} height={18} fill="#f3f3f3" />)}
          </g>
        </g> : null}
        <Drone pr={pr} x={dp[0]} y={dp[1]} z={dp[2]} k={2.6} spot={[dp[0] - 0.5, SZ]} />
      </Layer>
      {canaryIn > 0 && knock < 0 ? <Label x={perch[0]} y={perch[1] - 140} anchor="middle" s={24} c={C.text} o={canaryIn}>canary</Label> : null}
      <Pane at="canary" x={90} y={215} w={1040} s={28}>stack-smashing protection: a guard value (a canary) beside the return address, checked before returning</Pane>
      <Label x={1840} y={985} anchor="end" s={20} c={C.dim}>here, one square = one byte</Label>
    </div> : null}
    {part2 ? <div style={{position: 'absolute', inset: 0, opacity: fade2}}>
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        {/* the floor, cut away: concrete above, two shafts below */}
        <rect x={X(-260)} y={Y(-22)} width={(G.bX1 + 520) * SHAFT.k} height={22 * SHAFT.k} fill="#3a3f45" />
        <rect x={X(-260)} y={Y(0)} width={(G.bX1 + 520) * SHAFT.k} height={(G.depth + 40) * SHAFT.k} fill="#2a2f34" />
        <rect x={X(G.aX0)} y={Y(0)} width={(G.aX1 - G.aX0) * SHAFT.k} height={G.depth * SHAFT.k} fill="#14181c" />
        <rect x={X(G.bX0)} y={Y(0)} width={(G.bX1 - G.bX0) * SHAFT.k} height={G.depth * SHAFT.k} fill="#14181c" />
        <line x1={X(-260)} x2={X(G.bX1 + 260)} y1={Y(0)} y2={Y(0)} stroke={C.yellow} strokeWidth={3} opacity={0.6} />
        {/* the shaft's depth, marked */}
        <line x1={X(-40)} x2={X(-40)} y1={Y(0)} y2={Y(G.depth)} stroke={C.dim} strokeWidth={3} />
        <line x1={X(-52)} x2={X(-28)} y1={Y(0)} y2={Y(0)} stroke={C.dim} strokeWidth={3} /><line x1={X(-52)} x2={X(-28)} y1={Y(G.depth)} y2={Y(G.depth)} stroke={C.dim} strokeWidth={3} />
        {snap.map((c, i) => { if (!c) return null; const isB = i >= NA; const w = (isB ? G.bW(i - NA) : G.cw) * SHAFT.k, h = G.ch * SHAFT.k;
          return <g key={i} transform={`translate(${X(c.x)},${Y(c.y)}) rotate(${c.a * 180 / Math.PI})`}>
            <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={4} fill={isB ? '#6a7f95' : i === NA - 1 ? '#c98a4f' : '#9a7a4f'} stroke={isB ? '#3d4a57' : '#4a3822'} strokeWidth={2} />
            {!isB ? <text x={0} y={8} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={22} fill="#1b1d20">{G.ch} B</text> : null}
          </g>; })}
      </svg>
      <div style={{position: 'absolute', left: X(-62), top: Y(G.depth / 2), transform: 'translate(-100%,-50%)', textAlign: 'right'}}>
        <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 28, color: C.text, whiteSpace: 'nowrap'}}>task stack, {G.depth} B</div>
        <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 20, color: C.dim, whiteSpace: 'nowrap'}}>for example</div>
      </div>
      <Label x={X(G.bX1) + 30} y={Y(-22) - 60} s={24} c={C.dim}>next task's stack</Label>
      {S.on('deep', -10) ? <Label x={X(G.aX0) - 30} y={Y(-22) - 60} anchor="end" mono s={26} c={C.yellow}>calls: {calls}</Label> : null}
      <Pane at="deep" x={90} y={250} w={560} s={30}>stack overflow: too many calls, too deep</Pane>
      <Pane at="rec" d={-40} x={90} y={370} w={560} s={28}>for example: {G.ch} B a call, a {G.depth} B task stack: {V.task.fit} calls fit, the {V.task.fit + 1}th doesn't</Pane>
    </div> : null}
    <Illus x={90} y={975} t="illustration" />
    <H>Canaries and deep stacks</H>
  </>;
};
