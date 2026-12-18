// Impossible bugs (S0301 to S0305).
import React, {useMemo} from 'react';
import rough from 'roughjs';
import {invert} from '@remotion/effects/invert';
import {radialProgressiveBlur} from '@remotion/effects/radial-progressive-blur';
import {C, FONT, MONO, HAND, H, rgba, useS, In} from '../kit';
import {Illus, Fx} from '../fx';
import {V} from '../values';
import {mkProj, Floor, BackWall, Layer, Cam, Proj, V3, Box, MemoryFloor, Racks, RAM_X, BACK} from '../world';
import {Drone, TagAt, TentTag, Label, Rig, Bench, CaseBoard, Duck, Crate} from '../props';
import {PIECES, PieceArt} from '../wreck';
import {Pane, Steps, clamp01, ez, li, since, smooth, along, lerp} from '../motifs';

const gen = rough.generator();
const Rough: React.FC<{d: any; t?: number; o?: number}> = ({d, t = 1, o = 1}) => <g opacity={o}>{gen.toPaths(d).map((p, i) =>
  <path key={i} d={p.d} stroke={p.stroke} strokeWidth={p.strokeWidth} fill={p.fill && p.fill !== 'none' ? p.fill : 'none'} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - t} strokeLinecap="round" opacity={t > 0 ? 1 : 0} />)}</g>;

// the rig and the case board stand at the two ends of the front apron
const RIG: [number, number] = [3, 5.2], BOARD: [number, number] = [27, 5.2];
/** The rig seen from above-ish, as boxes. */
const RigTop: React.FC<{pr: Proj; x: number; z: number; lamp?: number}> = ({pr, x, z, lamp = 0}) => {
  const l = pr.p(x + 1.2, 3.1, z);
  return <g>
    <Box pr={pr} x={x} z={z} w={2.9} h={0.3} d={1.2} c="#4b5560" />
    <Box pr={pr} x={x - 1.2} y={0.3} z={z} w={0.2} h={2.0} d={0.2} c="#56616c" />
    <Box pr={pr} x={x + 1.2} y={0.3} z={z} w={0.2} h={2.0} d={0.2} c="#56616c" />
    <Box pr={pr} x={x} y={2.3} z={z} w={2.6} h={0.14} d={0.3} c="#4b5560" />
    <Box pr={pr} x={x} y={0.9} z={z} w={1.1} h={0.75} d={0.06} c={C.board} />
    <circle cx={l[0]} cy={l[1]} r={Math.max(6, 0.16 * l[2])} fill={lamp > 0 ? C.red : '#5a2a27'} />
  </g>;
};
const BoardTop: React.FC<{pr: Proj; x: number; z: number}> = ({pr, x, z}) => <g>
  <Box pr={pr} x={x - 0.7} z={z + 0.4} w={0.12} h={2.2} d={0.12} c="#5a4a36" />
  <Box pr={pr} x={x + 0.7} z={z + 0.4} w={0.12} h={2.2} d={0.12} c="#5a4a36" />
  <Box pr={pr} x={x} y={1.0} z={z} w={3.6} h={2.4} d={0.12} c="#26343a" />
  {[[-1.1, 2.6], [0, 2.8], [1.1, 2.5], [-0.6, 1.7], [0.7, 1.6]].map(([dx, y], i) => <Box key={i} pr={pr} x={x + dx} y={y} z={z + 0.08} w={0.7} h={0.45} d={0.02} c="#eef0ea" />)}
</g>;

// ================================================================ S0301 Two ends of the hangar
export const S0301: React.FC = () => {
  const S = useS();
  const pr = mkProj({tx: 15, tz: 3.4, dist: 24, pitch: 62, fov: 44, cx: 960, cy: 600});
  const cx = (RIG[0] + BOARD[0]) / 2, A = (BOARD[0] - RIG[0]) / 2 - 1.4, cz = RIG[1] + 1.0;
  const lem = (t: number): [number, number] => { const s = Math.sin(t), c = Math.cos(t), d = 1 + s * s; return [cx + A * c / d, cz + 2.2 * A * s * c / d * 0.3]; };
  // one figure of eight: from the middle out to the rig, round it, back through the middle to the board, round it, back
  const T0 = S.at('two'), T1 = S.at('both', 70);
  const u = S.on('two') ? clamp01((S.f - T0) / (T1 - T0)) : 0;
  const ang = (t: number) => Math.PI / 2 + t * 2 * Math.PI; // pi/2 is the middle; pi is the rig end
  const eased = u < 0.5 ? smooth(u * 2) / 2 : 0.5 + smooth((u - 0.5) * 2) / 2;
  const [dx, dz] = S.on('two') ? lem(ang(eased)) : [cx, cz];
  const trail = useMemo(() => Array.from({length: 241}, (_, i) => lem(ang(i / 240))), []);
  const n = Math.floor(eased * 240);
  return <>
    <BackWall pr={pr} />
    <Floor pr={pr} ppu={50} plates={false}>
      {n > 1 ? <polyline points={trail.slice(0, n + 1).map(p => p.join(',')).join(' ')} fill="none" stroke={C.yellow} strokeWidth={0.12} strokeLinecap="round" strokeLinejoin="round" opacity={0.85} /> : null}
    </Floor>
    <Racks pr={pr} />
    <Layer>
      <RigTop pr={pr} x={RIG[0]} z={RIG[1]} />
      <BoardTop pr={pr} x={BOARD[0]} z={BOARD[1]} />
      <Drone pr={pr} x={dx} y={2.4} z={dz} spot={[dx, dz]} k={1.6} />
    </Layer>
    {(() => { const r = pr.p(RIG[0], 0, RIG[1] + 1.2), b = pr.p(BOARD[0], 0, BOARD[1] + 1.2); return <>
      <Label x={r[0]} y={r[1] + 10} anchor="middle" c={C.text} o={li(S, 'rep', 12)}>1 · reproduce it</Label>
      <Label x={b[0]} y={b[1] + 10} anchor="middle" c={C.text} o={li(S, 'exp', 12)}>2 · explain it</Label></>; })()}
    {S.on('should') ? <div style={{position: 'absolute', left: 100, top: 230, fontFamily: HAND, fontSize: 64, color: C.text, opacity: li(S, 'should', 10), background: 'rgba(12,14,17,0.8)', borderRadius: 14, padding: '0 26px'}}>
      should<div style={{position: 'absolute', left: 14, right: 14, top: '52%', height: 6, background: C.red, transformOrigin: 'left', transform: `scaleX(${ez(S, 'should', 12, 10)})`}} /></div> : null}
    <Pane at="assume" x={420} y={250} s={34}><b>Assume it happens. Find how.</b></Pane>
    <Pane at="both" x={1240} y={250} s={30}>switch when stuck</Pane>
    <Illus x={1640} y={210} t="illustration" />
    <H>"Should" is a useless word</H>
  </>;
};

// ================================================================ S0302 The replay
const STEPS = ['power on', 'fan in the corner switched on', 'press the button', 'tilt the board', 'wait'];
export const S0302: React.FC = () => {
  const S = useS();
  const pr = mkProj({tx: 3.6, tz: 5.0, dist: 8.4, pitch: 18, fov: 44, cx: 820, cy: 560});
  // three runs; each step a beat apart; the third leaves the fan off
  const runs = [{at: S.at('t0', 12), gap: 15, fan: true}, {at: S.at('again', 0), gap: 10, fan: true}, {at: S.at('silly', 20), gap: 9, fan: false}];
  type Ln = {t: string; f: number; run: number; fault?: boolean; fan?: boolean};
  const lines: Ln[] = [];
  runs.forEach((r, ri) => {
    STEPS.forEach((st, i) => lines.push({t: i === 1 && !r.fan ? 'fan left off' : st, f: r.at + i * r.gap, run: ri, fan: i === 1}));
    lines.push({t: r.fan ? '→ fault' : '→ no fault', f: r.at + 5 * r.gap + 8, run: ri, fault: r.fan});
  });
  const shown = lines.filter(l => S.f >= l.f);
  const cur = runs.filter(r => S.f >= r.at).length - 1;
  const r = runs[Math.max(0, cur)];
  const step = cur < 0 ? -1 : Math.floor((S.f - r.at) / r.gap);
  const power = cur >= 0 && step >= 0 ? 1 : 0;
  const fanOn = cur >= 0 && r.fan && step >= 1;
  const press = cur >= 0 && step === 2 ? 1 : 0;
  const tilt = cur >= 0 && step >= 3 ? ez(S, r.at + 3 * r.gap, 8) : 0;
  const faultF = r.at + 5 * r.gap + 8;
  const lamp = cur >= 0 && r.fan && S.f >= faultF ? li(S, faultF, 4) : 0;
  const fanStart = cur >= 0 ? r.at + r.gap : 0;
  const fanA = fanOn ? (S.f - fanStart) * 38 : 0;
  const rigP = pr.p(3.0, 0, 5.2), rs = rigP[2];
  const fanP = pr.p(0.3, 0, 6.0), fs = fanP[2];
  // the strip printer: the last 13 lines
  const vis = shown.slice(-13);
  const tagLine = lines.findIndex(l => l.run === 1 && l.fan);
  return <>
    <BackWall pr={pr} />
    <Floor pr={pr} ppu={50} plates={false} stencils={false} />
    <Layer>
      <Rig x={rigP[0]} y={rigP[1]} s={rs} lamp={lamp} tilt={tilt} power={power}>
        {/* the button on the base */}
        <rect x={-0.7} y={-0.47 + press * 0.05} width={0.3} height={0.1} rx={0.03} fill={press ? '#9b2a25' : C.red} />
      </Rig>
      {/* the fan in the corner */}
      <g transform={`translate(${fanP[0]},${fanP[1]}) scale(${fs})`}>
        <ellipse cx={0} cy={0} rx={0.5} ry={0.1} fill="#000" opacity={0.35} />
        <rect x={-0.35} y={-0.08} width={0.7} height={0.08} rx={0.03} fill="#3d454e" />
        <rect x={-0.04} y={-1.2} width={0.08} height={1.12} fill="#56616c" />
        <circle cx={0} cy={-1.4} r={0.48} fill="none" stroke="#7d8995" strokeWidth={0.04} />
        {[0, 120, 240].map(a => <ellipse key={a} cx={0} cy={-1.65} rx={0.1} ry={0.26} fill={fanOn ? rgba('#c9d2da', 0.7) : '#9aa6b2'} transform={`rotate(${a + fanA} 0 -1.4)`} />)}
        <circle cx={0} cy={-1.4} r={0.07} fill="#3d454e" />
        {fanOn ? <circle cx={0} cy={-1.4} r={0.46} fill={rgba('#c9d2da', 0.12)} /> : null}
      </g>
    </Layer>
    {/* the strip printer */}
    <div style={{position: 'absolute', left: 1220, top: 200, width: 640, height: 700}}>
      <div style={{position: 'absolute', left: 30, right: 30, top: 0, bottom: 70, background: '#eef0ea', borderRadius: '6px 6px 0 0', boxShadow: '0 16px 40px rgba(0,0,0,0.5)', overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 10, padding: '0 22px'}}>
          {vis.map((l, i) => { const gi = lines.indexOf(l); const first = i > 0 && vis[i - 1].run !== l.run;
            return <div key={gi} style={{fontFamily: MONO, fontSize: 26, lineHeight: '38px', whiteSpace: 'nowrap', color: l.fault ? C.red : l.t === '→ no fault' ? '#1f7a6e' : '#20262c', fontWeight: l.fault || l.t === '→ no fault' ? 800 : 500,
              borderTop: first ? '2px dashed #9aa3ab' : undefined, position: 'relative'}}>{l.t}
              {gi === tagLine && S.on('matter') ? <svg width={l.t.length * 15.6 + 20} height={46} style={{position: 'absolute', left: -10, top: -4, overflow: 'visible'}}>
                <ellipse cx={(l.t.length * 15.6 + 20) / 2} cy={23} rx={(l.t.length * 15.6 + 20) / 2 - 2} ry={21} fill="none" stroke={C.red} strokeWidth={3.5} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - ez(S, 'matter', 16, 4)} /></svg> : null}
            </div>; })}
        </div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 80, background: 'linear-gradient(180deg,#56616c,#3d454e)', borderRadius: 12, border: '2px solid #2a3037'}} />
    </div>
    {S.on('silly') ? (() => { const idx = vis.findIndex(l => lines.indexOf(l) === tagLine); if (idx < 0) return null; const y = 200 + 630 - (vis.length - idx) * 38;
      return <div style={{position: 'absolute', left: 980, top: y - 8, opacity: li(S, 'silly', 10)}}><svg width={250} height={64} style={{overflow: 'visible'}}><TentTag x={120} y={54} h={46} w={230} t="shouldn't matter" mono={false} /></svg></div>; })() : null}
    <Pane at="write" x={100} y={900} s={30}>Reproduce it. Then again. Write down every step, even the silly ones.</Pane>
    <Illus x={100} y={975} t="illustration" />
    <Illus at="t0" d={20} x={340} y={975} t="steps: for example" />
    <H>Make it happen again</H>
  </>;
};

// ================================================================ S0303 Smaller, and on command
const LIST3 = ['reproduce it', 'with the least code', 'does the last good version still work? when did it start?', 'on command, or at boot', 'running the code you think?', 'really the least code?'];
export const S0303: React.FC = () => {
  const S = useS();
  // the wreck from straight above, turned so the RAM bay runs across the frame, centred on the bracket
  const br = PIECES.find(p => p.id === 'bracket')!;
  const W = 1300, Hh = 640, K = 82;
  const tr = `translate(${W / 2},${Hh / 2}) scale(${K}) rotate(90) translate(${-br.x},${-br.z})`;
  const blurT = clamp01(since(S, 'shrink', 6) / 120);
  // the blur ellipse, in UV units (1 = the whole block), shrinks from past the corners to just round the bracket
  const width = lerp(1.5, 0.2, smooth(blurT)), height = width * (W / Hh) * 0.8;
  // a piece is lifted off once the ellipse line has passed inside it (screen offset: rotate(90) maps (x, z) to (-z, x))
  const lifted = (p: {x: number; z: number}) => { const ox = -K * (p.z - br.z), oy = K * (p.x - br.x);
    const e = Math.hypot(ox / (width * W / 2), oy / (height * Hh / 2)); return clamp01((e - 0.8) / 0.35); };
  // the crates and the barrier
  const N = V.bisect.n, moves = V.bisect.moves as {mid: number; bad: boolean}[];
  const CX0 = 110, CW = 17, CY = 905;
  const mStart = S.at('hundred', 24), mEnd = S.at('seven', 6), mDur = (mEnd - mStart) / moves.length;
  const done = S.on('halve') ? Math.min(moves.length, Math.floor((S.f - mStart) / mDur) + 1) : 0;
  let lo = 0, hi = N + 1;
  for (let i = 0; i < done; i++) { if (moves[i].bad) hi = moves[i].mid; else lo = moves[i].mid; }
  const bx = (k: number) => CX0 + k * CW;
  const cx_ = (m: number) => bx(m - 1) + CW / 2; // the middle of crate m
  const cur = done ? cx_(moves[done - 1].mid) : cx_(N / 2);
  const prev = done > 1 ? cx_(moves[done - 2].mid) : cx_(N / 2);
  const slide = done ? ez(S, mStart + (done - 1) * mDur, Math.min(12, mDur * 0.8)) : 0;
  const barX0 = done ? lerp(prev, cur, slide) : cur;
  const final = done === moves.length && S.f > mEnd + 4;
  const barX = final ? lerp(barX0, bx(V.bisect.hi - 1) - 1, ez(S, mEnd + 4, 10)) : barX0;
  const listKeys = ['t0', 'shrink', 'last', 'cmd', 'code', 'least'];
  return <>
    <Fx x={60} y={200} w={W} h={Hh} effects={S.on('shrink', 6) && blurT < 1 ? [radialProgressiveBlur({center: [0.5, 0.5], width, height, start: 0.55, startBlur: 0, endBlur: 26})] : []}>
      <svg width={W} height={Hh} style={{position: 'absolute', inset: 0}}>
        <rect width={W} height={Hh} fill={C.concrete} />
        <g transform={tr}>
          <MemoryFloor />
          {PIECES.map(p => { const l = p.id === 'bracket' ? 0 : lifted(p); return l >= 1 ? null :
            <g key={p.id} opacity={1 - l} transform={`translate(${p.x},${p.z}) scale(${1 + 0.25 * l}) translate(${-p.x},${-p.z})`}><PieceArt id={p.id} x={p.x} z={p.z} /></g>; })}
        </g>
      </svg>
    </Fx>
    {blurT >= 1 ? <Label x={60 + W / 2} y={200 + Hh / 2 + 150} anchor="middle" c={C.text}>only what the bug needs</Label> : null}
    {/* 100 crates along the bottom; the barrier halves what's left */}
    {S.on('hundred') ? <svg width={1920} height={200} style={{position: 'absolute', left: 0, top: CY - 60, opacity: li(S, 'hundred', 12)}}>
      {Array.from({length: N}, (_, i) => { const k = i + 1; const good = done && k <= lo, bad = done && k >= hi;
        return <g key={i}><rect x={bx(i) + 1} y={60} width={CW - 3} height={22} rx={2} fill={good ? rgba(C.teal, 0.8) : bad ? rgba(C.red, 0.75) : '#8a6d45'} stroke="#4a3822" strokeWidth={1} />
          {k === 1 || k % 10 === 0 ? <text x={bx(i) + CW / 2} y={108} textAnchor="middle" fontFamily={MONO} fontSize={20} fill={C.dim}>{k}</text> : null}</g>; })}
      {done ? <g><rect x={barX - 3} y={44} width={6} height={54} rx={3} fill={C.yellow} /><polygon points={`${barX - 10},40 ${barX + 10},40 ${barX},52`} fill={C.yellow} /></g> : null}
      {final ? <g opacity={li(S, mEnd + 4, 10)}>
        <text x={barX - 12} y={30} textAnchor="end" fontFamily={FONT} fontWeight={800} fontSize={26} fill={C.teal}>good · {V.bisect.lo}</text>
        <text x={barX + 12} y={30} fontFamily={FONT} fontWeight={800} fontSize={26} fill={C.red}>{V.bisect.hi} · bad</text></g> : null}
    </svg> : null}
    {S.on('hundred', 24) ? <Label x={1840} y={CY - 70} anchor="end" mono c={C.yellow} s={26}>tries: {done}</Label> : null}
    <Steps x={1390} y={205} w={460} s={26} items={LIST3} keys={listKeys} gap={8} />
    <Pane at="hundred" x={1390} y={735} w={460} s={26}>for example: 100 versions, halve each time: 7 tries</Pane>
    <Illus x={80} y={210} t="illustration" />
    <H>Smaller, and on command</H>
  </>;
};

// ================================================================ S0304 Explain it, backwards
const THEORIES = ['timing', 'stack', 'uninitialized', 'power', 'cosmic ray'];
export const S0304: React.FC = () => {
  const S = useS();
  const BX = 100, BY = 205, BW = 1100, BH = 640; // the board, drawn big
  const cx = BW / 2, cy = BH / 2;
  const turnF = S.at('turn', 4), back = S.at('turn', 70);
  const inv = S.on('turn', 4) ? (S.f < back ? clamp01((S.f - turnF) / 4) : 1 - clamp01((S.f - back) / 5)) : 0; // the negative holds about two seconds; short ramps, since half-inverted is flat grey
  const outward = S.on('turn', 4) ? ez(S, 'turn', 30, 20) : 0;
  const symDraw = ez(S, 'sym', 26);
  const sym = useMemo(() => gen.rectangle(cx - 300, cy - 95, 600, 190, {seed: 3, roughness: 0, bowing: 0, stroke: C.text, strokeWidth: 4, disableMultiStroke: true}), []);
  // the ring of theory cards: three above the symptom, two below
  const SPOTS: [number, number][] = [[160, 110], [550, 92], [940, 110], [940, 530], [160, 530]];
  const ring = THEORIES.map((t, i) => ({t, x: SPOTS[i][0], y: SPOTS[i][1]}));
  const cards = useMemo(() => ring.map((r, i) => gen.rectangle(r.x - 125, r.y - 42, 250, 84, {seed: 11 + i * 7, roughness: 2.2, bowing: 2, stroke: '#e8dcc0', strokeWidth: 3.5})), []);
  const fillK = ['list', 'list', 'list', 'list', 'cosmic'];
  const fillD = [0, 14, 28, 42, 0];
  // arrows: from the edges in (the usual way), then from the symptom out to the ring
  // where a ray from (px, py) along (dx, dy) leaves a box of half sizes (hw, hh)
  const exitAt = (px: number, py: number, dx: number, dy: number, hw: number, hh: number): [number, number] => {
    const t = Math.min(hw / Math.max(1e-6, Math.abs(dx)), hh / Math.max(1e-6, Math.abs(dy))); return [px + dx * t, py + dy * t]; };
  const arrow = (i: number) => { const r = ring[i]; const L = Math.hypot(r.x - cx, r.y - cy), dx = (r.x - cx) / L, dy = (r.y - cy) / L;
    const inner = exitAt(cx, cy, dx, dy, 300 + 8, 95 + 8), outer = exitAt(r.x, r.y, -dx, -dy, 125 + 10, 42 + 10);
    const edge = exitAt(cx, cy, dx, dy, BW / 2 - 40, BH / 2 - 40);
    // before the turn: edge -> inner (pointing in); after: inner -> outer (pointing out)
    const a = outward > 0 ? inner : edge, b = outward > 0 ? outer : inner;
    return {a, b}; };
  const arrowsIn = li(S, 'not', 14);
  return <>
    <Fx x={BX} y={BY} w={BW} h={BH} effects={inv > 0 ? [invert({amount: inv})] : []}>
      <svg width={BW} height={BH} style={{position: 'absolute', inset: 0}}>
        <rect width={BW} height={BH} rx={10} fill="#4a3c2c" />
        <rect x={16} y={16} width={BW - 32} height={BH - 32} fill="#26343a" />
        {/* the symptom: the one fact, drawn clean */}
        <Rough d={sym} t={symDraw} />
        {symDraw > 0.6 ? <g opacity={clamp01((symDraw - 0.6) / 0.4)}>
          <text x={cx} y={cy - 40} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill={C.yellow} letterSpacing={2}>THE SYMPTOM</text>
          <text x={cx} y={cy + 4} textAnchor="middle" fontFamily={FONT} fontWeight={600} fontSize={27} fill={C.text}>resets about once a week, in the field</text>
          <text x={cx} y={cy + 42} textAnchor="middle" fontFamily={FONT} fontWeight={600} fontSize={27} fill={C.text}>never on the bench, never with a debugger</text>
        </g> : null}
        {THEORIES.map((_, i) => { const {a, b} = arrow(i); const o = outward > 0 ? outward : arrowsIn; if (o <= 0) return null;
          const ang = Math.atan2(b[1] - a[1], b[0] - a[0]); const L = Math.hypot(b[0] - a[0], b[1] - a[1]) * o; const ex = a[0] + Math.cos(ang) * L, ey = a[1] + Math.sin(ang) * L;
          return <g key={i}><line x1={a[0]} y1={a[1]} x2={ex} y2={ey} stroke={C.text} strokeWidth={4} opacity={0.85} />
            <polygon points="0,0 -18,-9 -18,9" fill={C.text} transform={`translate(${ex},${ey}) rotate(${ang * 180 / Math.PI})`} opacity={0.85} /></g>; })}
      </svg>
    </Fx>
    {/* the theory cards: sketched, because each is only a theory (drawn over the board, not inverted) */}
    <svg width={BW} height={BH} style={{position: 'absolute', left: BX, top: BY, overflow: 'visible'}}>
      {ring.map((r, i) => { const t = S.on('turn', 40) ? ez(S, 'turn', 18, 40 + i * 5) : 0; const f = S.on(fillK[i], fillD[i]) ? ez(S, fillK[i], 16, fillD[i]) : 0;
        return <g key={i}>
          {t > 0 ? <rect x={r.x - 123} y={r.y - 40} width={246} height={80} fill="rgba(12,14,17,0.7)" opacity={t} /> : null}
          <Rough d={cards[i]} t={t} />
          {f > 0 ? <text x={r.x} y={r.y + 12} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={34} fill="#f3e9cf" opacity={f}>{r.t}?</text> : null}
        </g>; })}
    </svg>
    <Pane at="sym" x={100} y={880} s={28}><b style={{color: C.yellow}}>1</b> describe the symptoms</Pane>
    <Pane at="list" x={510} y={880} s={28}><b style={{color: C.yellow}}>2</b> list every possible cause</Pane>
    <Pane at="not" x={1250} y={330} w={570} s={30}>Not "it doesn't work": what, how different, which version, which board?</Pane>
    <Pane at="cause" x={1250} y={560} w={570} s={30}><b>If you wanted to cause this, how would you?</b></Pane>
    <Illus x={1640} y={975} t="illustration" />
    <H>Explain it, backwards</H>
  </>;
};

// ================================================================ S0305 Tell the duck, then measure
const LIST5 = ['tell a duck', 'note what each change does', 'what changed since it last worked?', 'get a review'];
export const S0305: React.FC = () => {
  const S = useS();
  const pr = mkProj({tx: 10.5, tz: 5.2, dist: 13.5, pitch: 10, fov: 44, cx: 960, cy: 760});
  const benchP = pr.p(10, 0, 5.4), bs = benchP[2];
  const duckX = benchP[0] + 0.9 * bs, duckY = benchP[1] - 1.5 * bs;
  // the drone hovers in front of the duck, then flies back to the rig
  const hover: V3 = [8.4, 2.3, 5.6], rigAt: V3 = [3.2, 2.9, 5.6];
  const backT = ez(S, 'back', 50);
  const dpos = S.on('back') ? along([hover, [6.5, 3.6, 5.8], rigAt], backT) : hover;
  const dp = pr.p(dpos[0], dpos[1], dpos[2]);
  // the sound line: grows toward the duck and stops halfway
  const grow = S.on('duck') ? Math.min(0.5, ez(S, 'duck', 40) * 0.62) : 0;
  const blink = S.on('half', 6) && since(S, 'half', 6) < 8 ? 0 : 1;
  const sx0 = dp[0] + 0.5 * dp[2], sy0 = dp[1] + 0.05 * dp[2];
  const wave = (len: number) => { let d = `M ${sx0} ${sy0}`; for (let i = 1; i <= 40; i++) { const t = i / 40; const x = sx0 + (duckX - 40 - sx0) * len * t, y = sy0 + (duckY - 30 - sy0) * len * t + Math.sin(t * len * 30) * 10; d += ` L ${x} ${y}`; } return d; };
  const rigP = pr.p(RIG[0], 0, RIG[1]), boardP = pr.p(17.6, 0, 4.4);
  const pin = ez(S, 'theory', 14);
  return <>
    <BackWall pr={pr} />
    <Floor pr={pr} ppu={50} plates={false} stencils={false} />
    <Layer>
      <Rig x={rigP[0]} y={rigP[1]} s={rigP[2]} />
      <CaseBoard x={boardP[0]} y={boardP[1]} s={boardP[2]}>
        {[[0.3, 0.3], [1.35, 0.2], [2.4, 0.35], [0.6, 1.35], [1.9, 1.4]].map(([x, y], i) => <g key={i}><rect x={x} y={y} width={0.9} height={0.6} fill="#eef0ea" opacity={0.9} transform={`rotate(${(i % 2 ? 3 : -2)} ${x} ${y})`} />
          <line x1={x + 0.1} x2={x + 0.7} y1={y + 0.25} y2={y + 0.25} stroke="#56616c" strokeWidth={0.03} /><line x1={x + 0.1} x2={x + 0.55} y1={y + 0.4} y2={y + 0.4} stroke="#56616c" strokeWidth={0.03} /></g>)}
        {pin > 0 ? <g transform={`translate(1.8,1.38) scale(${0.6 + 0.4 * pin})`} opacity={pin}><circle r={0.1} fill={C.red} /><circle r={0.04} cx={-0.03} cy={-0.03} fill="#ffb3ad" /></g> : null}
      </CaseBoard>
      <Bench x={benchP[0]} y={benchP[1]} s={bs} w={5} />
      <Duck x={duckX} y={duckY} s={bs * 1.1} />
      {grow > 0 && !S.on('notes', 15) ? <path d={wave(grow)} fill="none" stroke={C.yellow} strokeWidth={4} strokeLinecap="round" opacity={0.9 * (1 - li(S, 'notes', 15))} /> : null}
      <g opacity={blink}><Drone pr={pr} x={dpos[0]} y={dpos[1]} z={dpos[2]} spot={[dpos[0] + 0.6, dpos[2] - 0.2]} /></g>
    </Layer>
    <Steps x={520} y={205} w={640} s={27} items={LIST5} keys={['duck', 'notes', 'changed', 'review']} start={3} />
    {S.on('theory') ? <Label x={boardP[0]} y={boardP[1] - 3.9 * boardP[2] - 50} anchor="middle" c={C.dim} o={li(S, 'theory', 10)}>theories</Label> : null}
    <Pane at="measure" x={960} y={900} s={34} style={{transform: 'translateX(-50%)'}}><b>You can't fix what you can't measure.</b></Pane>
    <Illus x={1640} y={975} t="illustration" />
    <H>Tell the duck, then measure</H>
  </>;
};
