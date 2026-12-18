// S1 the semaphore: the wristband basket, counted in tiles, the water slide, the lifeguard's tower.
import React, {useMemo} from 'react';
import rough from 'roughjs';
import {C, FONT, MONO, rgba, useS, Sv, Tx, Lbl, L, CAP, MEAS, LidoDefs, Water, Coping, Cap, CapSwim, Ex, Sky, Facts, Cd, mix, cl01, sm, calmF, keys, monoStack} from '../world';
import {Note, Illus} from '../series';
import {HAND, Ring} from '../kit';
import {RustCard, TerminalCard, rustGeom} from '../rustkit';
import {useBaked, once} from '../lib3d';
import {bakeBasket, BASKET, bakeTower, TOWER, bakeSlide, chuteAt} from '../bakes';
import * as code from '../code';

// ------------------------------------------------------------------ S0101 the wristband basket (Matter.js)
const BAND_C = ['#5ec4b6', '#ffbf5e', '#b39dff', '#ff8a7a', '#6aa9ff'];
const Band: React.FC<{x: number; y: number; a?: number; c: string; r?: number}> = ({x, y, a = 0, c, r = BASKET.r}) => (
  <g transform={`translate(${x},${y}) rotate(${(a * 180) / Math.PI})`}>
    <circle r={r - 7} fill="none" stroke="rgba(0,0,0,0.35)" strokeWidth={14} transform="translate(2,3)" />
    <circle r={r - 7} fill="none" stroke={c} strokeWidth={14} />
    <circle r={r - 7} fill="none" stroke="#ffffff" strokeOpacity={0.35} strokeWidth={3} strokeDasharray="10 30" />
  </g>
);
const Basket: React.FC<{n: number; front?: boolean}> = ({n, front}) => {
  const B = BASKET, x0 = B.left - 12, x1 = B.right + 12, top = B.rim - 4;
  if (front) return <g>
    {Array.from({length: 7}, (_, i) => <line key={i} x1={x0 + (i + 0.5) * ((x1 - x0) / 7)} y1={top} x2={x0 + 10 + (i + 0.5) * ((x1 - x0 - 20) / 7)} y2={B.bottom + 14} stroke="#c9d2d6" strokeWidth={3} opacity={0.75} />)}
    {[0, 1, 2, 3].map(i => <line key={'h' + i} x1={x0 + i * 2.5} y1={top + 8 + i * 26} x2={x1 - i * 2.5} y2={top + 8 + i * 26} stroke="#c9d2d6" strokeWidth={3} opacity={0.75} />)}
    <rect x={x0 - 4} y={top - 6} width={x1 - x0 + 8} height={12} rx={6} fill="#dfe6e9" />
    <rect x={B.cx - 44} y={B.bottom - 58} width={88} height={64} rx={10} fill={L.card} stroke="#9aa3b5" strokeWidth={3} />
    <text x={B.cx} y={B.bottom - 9} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={50} fill={L.ink}>{n}</text>
  </g>;
  return <g>
    <path d={`M${x0},${top} L${x0 + 10},${B.bottom + 14} L${x1 - 10},${B.bottom + 14} L${x1},${top}`} fill="rgba(20,26,32,0.85)" stroke="#9aa7ad" strokeWidth={4} />
    {[B.cx - 50, B.cx + 50].map(x => <line key={x} x1={x} y1={B.bottom + 14} x2={x + (x < B.cx ? -8 : 8)} y2={B.ground} stroke={L.iron} strokeWidth={8} />)}
  </g>;
};
/** The lido gate: two brick pillars, an open iron gate, a hedge. */
const Gate: React.FC<{x: number; ground: number}> = ({x, ground}) => <g>
  <rect x={x - 120} y={ground - 260} width={520} height={260} rx={30} fill="#1f3326" />
  {Array.from({length: 9}, (_, i) => <circle key={i} cx={x - 100 + i * 60} cy={ground - 250 + (i % 2) * 12} r={36} fill="#24402d" />)}
  {[x, x + 220].map(px => <g key={px}>
    <rect x={px} y={ground - 330} width={56} height={330} fill="#8a4b3a" />
    {Array.from({length: 11}, (_, i) => <line key={i} x1={px} x2={px + 56} y1={ground - 330 + i * 30} y2={ground - 330 + i * 30} stroke="#6d3a2c" strokeWidth={3} />)}
    <rect x={px - 8} y={ground - 346} width={72} height={20} rx={4} fill="#b9b2a4" />
  </g>)}
  <g transform={`translate(${x + 56},${ground - 300}) skewY(-18)`}>
    {Array.from({length: 6}, (_, i) => <line key={i} x1={i * 16} y1={0} x2={i * 16} y2={280} stroke={L.ironL} strokeWidth={5} />)}
    <line x1={0} x2={80} y1={20} y2={20} stroke={L.ironL} strokeWidth={6} /><line x1={0} x2={80} y1={260} y2={260} stroke={L.ironL} strokeWidth={6} />
  </g>
</g>;
type Pt = [number, number];
const walk = (f: number, k: [number, Pt][]): Pt => [keys(f, k.map(([t, p]) => [t, p[0]])), keys(f, k.map(([t, p]) => [t, p[1]]))];

export const S0101: React.FC = () => {
  const S = useS();
  const B = BASKET, G = B.ground;
  const w = S.at('wait'), z = S.at('zero'), cm = S.at('comes');
  const sp = Math.min(30, Math.max(18, (z - w - 24) / 3));
  const takes = [w + 14, w + 14 + sp, w + 14 + 2 * sp];
  const ev = useMemo(() => ({toss: S.at('maximum', -14), takes, drop: cm, take4: cm + 30, frames: S.dur}), [S.at('maximum'), w, z, cm, S.dur]);
  const bake = useMemo(() => bakeBasket(ev), [ev]);
  const k = Math.max(0, Math.min(bake.S.length - 1, S.f));
  const snapK = bake.S[k];
  const takenBy = (frame: number) => bake.taken.filter(t => t.frame <= frame).length;
  const nTaken = takenBy(S.f);
  const inBasket = snapK.filter((p, i) => p && i !== bake.tossed && p.x > B.left - 5 && p.x < B.right + 5 && p.y < B.bottom + 5).length;
  const Y = G - 190; // a standing cap's head
  const ax = 455; // where a cap stands to reach the basket
  // caps 1-3 queue by the gate, take a band each, and go on to the pool; cap 1 comes back with its band
  const s0 = S.at('semaphore');
  const capPath = (i: number): [number, Pt][] => {
    const q: Pt = [300 - i * 80, Y], t = takes[i];
    const base: [number, Pt][] = [[s0 + i * 8, [-80, Y]], [s0 + 40 + i * 8, q], [t - 12, q], [t - 2, [ax, Y]], [t + 8, [ax, Y]], [t + 34, [900, Y]], [t + 46, [985, Y + 40]]];
    if (i === 0) base.push([cm - 34, [985, Y + 40]], [cm - 22, [880, Y]], [cm - 4, [ax + 70, Y]], [cm + 10, [ax + 70, Y]], [cm + 40, [-120, Y]]);
    return base;
  };
  const cap4: [number, Pt][] = [[z - 40, [-80, Y]], [z, [ax, Y]], [cm + 26, [ax, Y]], [cm + 34, [ax, Y]], [cm + 60, [900, Y]], [cm + 72, [985, Y + 40]]];
  const handOf = (p: Pt): Pt => [p[0] + 36, p[1] + 64];
  const capCols = [CAP.A, CAP.B, CAP.other, CAP.other2];
  return <>
    <Sky glow={[30, 60]} />
    <Sv>
      <LidoDefs id="s101" />
      <g transform="translate(-20,-215) scale(1.25)">
      <rect x={0} y={G} width={940} height={198} fill="#4a463f" />
      <rect x={0} y={G} width={940} height={10} fill="#6d675c" />
      <Gate x={60} ground={G} />
      <rect x={940} y={G} width={90} height={160} fill={L.deep} />
      <Water id="s101" x={940} y={G + 16} w={90} h={144} t={S.f} />
      <Coping x={926} y={G - 8} w={24} h={20} />
      <Basket n={0} />
      {snapK.map((p, i) => p ? <Band key={i} x={p.x} y={p.y} a={p.a} c={BAND_C[i % 5]} /> : null)}
      <Basket n={inBasket} front />
      {[0, 1, 2].map(i => {
        const path = capPath(i);
        const p = walk(S.f, path);
        const tk = bake.taken.find(t => t.frame === takes[i]);
        const holding = S.f >= takes[i] && (i !== 0 || S.f < cm);
        const gone = S.f > path[6][0] && (i !== 0 || S.f < cm - 34 || S.f > cm + 40);
        if (gone && i !== 0) return null;
        if (i === 0 && S.f > path[6][0] && S.f < cm - 34) return null;
        const [hx, hy] = handOf(p);
        return <g key={i}>
          <Cap x={p[0]} y={p[1]} c={capCols[i]} arm={holding ? 0.6 : undefined} flip={i === 0 && S.f > cm - 40} />
          {holding && tk ? <Band x={i === 0 && S.f > cm - 40 ? p[0] - 36 : hx} y={hy - 20} c={BAND_C[tk.band % 5]} r={24} /> : null}
        </g>;
      })}
      {S.f >= z - 40 && S.f < cap4[5][0] ? (() => {
        const p = walk(S.f, cap4), waiting = S.f >= z + 4 && S.f < cm + 30;
        const t4 = bake.taken.find(t => t.frame === cm + 30);
        return <g>
          <Cap x={p[0]} y={p[1]} c={capCols[3]} arm={S.f >= cm + 30 ? 0.6 : undefined} />
          {S.f >= cm + 30 && t4 ? <Band x={p[0] + 36} y={p[1] + 44} c={BAND_C[t4.band % 5]} r={24} /> : null}
          {waiting ? <g opacity={S.lin(z, 10, 4)}>
            <rect x={p[0] - 70} y={p[1] - 92} width={140} height={50} rx={25} fill={rgba(C.red, 0.18)} stroke={C.red} strokeWidth={3} />
            <text x={p[0]} y={p[1] - 57} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={28} fill={C.red}>waits</text>
          </g> : null}
        </g>;
      })() : null}
      </g>
    </Sv>
    <Lbl x={110} y={140} s={34} wt={800} o={S.lin('semaphore', 12)}>the wristband basket at the gate</Lbl>
    <Lbl x={110} y={186} s={28} c={C.dim} o={S.lin('semaphore', 12, 8)}>the number painted on it: the count</Lbl>
    <Facts x={1300} y={200} w={540} s={32} rows={[
      {t: <><b style={{color: C.gold}}>signal</b>: add one, up to a maximum</>, at: 'signal', c: C.gold},
      {t: <><b style={{color: C.teal}}>wait</b>: take one; at zero, block until a signal</>, at: 'wait', c: C.teal},
    ]} />
    <NumberLine x0={1430} y={640} n={inBasket} at="semaphore" max={S.on('maximum')} blockedAt="zero" />
    <Lbl x={1300} y={800} w={540} s={30} c={C.dim} o={S.lin('other', 12)}>other synchronization tools can be built from it</Lbl>
  </>;
};
/** 0 1 2 3, the region left of 0 shaded *blocked*, a marker at the count. */
const NumberLine: React.FC<{x0: number; y: number; n: number; at: string; max: boolean; blockedAt: string}> = ({x0, y, n, at, max, blockedAt}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const st = 120, o = S.lin(at, 14);
  const glow = S.on(blockedAt) ? 0.5 + 0.5 * S.lin(blockedAt, 10) : 0.4;
  return <Sv style={{opacity: o}}>
    <defs><pattern id="s101-hatch" width={14} height={14} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width={14} height={14} fill={rgba(C.red, 0.12)} /><line x1={0} y1={0} x2={0} y2={14} stroke={rgba(C.red, 0.55)} strokeWidth={4} /></pattern></defs>
    <rect x={1300} y={y - 40} width={x0 - 1300 - 14} height={80} rx={10} fill="url(#s101-hatch)" opacity={glow} />
    <text x={(1300 + x0 - 14) / 2} y={y + 80} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} fill={C.red}>blocked</text>
    <line x1={x0 - 10} y1={y} x2={x0 + 3 * st + 40} y2={y} stroke={C.line} strokeWidth={5} strokeLinecap="round" />
    {[0, 1, 2, 3].map(i => <g key={i}>
      <line x1={x0 + i * st} y1={y - 14} x2={x0 + i * st} y2={y + 14} stroke={C.dim} strokeWidth={4} />
      <text x={x0 + i * st} y={y + 56} textAnchor="middle" fontFamily={MONO} fontSize={32} fontWeight={700} fill={C.dim}>{i}</text>
    </g>)}
    {max ? <text x={x0 + 3 * st} y={y - 70} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} fill={C.gold} opacity={S.lin('maximum', 10)}>maximum</text> : null}
    <g transform={`translate(${x0 + n * st},${y - 22})`}>
      <polygon points="0,0 -18,-30 18,-30" fill={C.teal} />
    </g>
  </Sv>;
};

// ------------------------------------------------------------------ S0102 counted in tiles (SVG)
const Padlock: React.FC<{x: number; y: number; open: number; c?: string}> = ({x, y, open, c = C.violet}) => <g transform={`translate(${x},${y})`}>
  <path d={`M-16,-4 V-22 A16,16 0 0 1 16,-22 V${-4 - open * 14}`} fill="none" stroke={c} strokeWidth={7} strokeLinecap="round" transform={`translate(${open * 18},${-open * 10})`} />
  <rect x={-24} y={-6} width={48} height={40} rx={8} fill={c} />
  <circle cx={0} cy={12} r={5} fill={C.bg} />
</g>;
export const S0102: React.FC = () => {
  const S = useS();
  const X = 110, Y = 150, s = 30, g = rustGeom(X, Y, s, 'x');
  // the marker's line over time
  const steps: [string | number, number, number][] = [['mutex', 1, 0], ['wait', 2, 0], ['wait', 3, 18], ['takes', 5, 0], ['signal', 9, 0], ['signal', 10, 22], ['wakes', 11, 0]];
  let row = -1, asleep = false;
  for (const [k, r, d] of steps) if (S.on(k, d)) { row = r; asleep = r === 3; }
  const done = S.on('eight');
  const locked = row === 1 || row === 2 || row === 5 || row === 9 || row === 10;
  const lockY = g.lineY(Math.max(1, row === -1 ? 1 : row));
  const tile = 54, gap = 6, tx0 = 1170, ty0 = 470;
  const nT = Math.floor(40 * S.lin('four', 40));
  const nA = Math.floor(4 * S.lin('four', 12, 44));
  const segOf = (i: number) => i < 16 ? 0 : i < 32 ? 1 : 2;
  const SEG = [{c: C.violet, t: 'Mutex<u32>', n: 16}, {c: C.teal, t: 'Condvar', n: 16}, {c: C.slate, t: 'max, padding', n: 8}];
  return <>
    <Sky glow={[70, 60]} />
    <RustCard code={code.SEM_WAIT_SIGNAL} x={X} y={Y} s={s} title="the semaphore: wait and signal" at={0} d={4} border={C.violet}
      hl={row >= 0 ? [{line: row, at: 0, color: C.gold}] : []} style={{opacity: 1}} />
    <Ex x={X + 972 - 170} y={Y + 6} at={0} d={10} />
    <Sv>
      {row >= 0 && !done ? <g transform={`translate(${X - 8},${g.lineY(row)})`} opacity={asleep ? 0.45 : 1}>
        <polygon points="0,0 -24,-16 -24,16" fill={C.gold} />
      </g> : null}
      {asleep ? <text x={X + 1110} y={g.lineY(3) + 50} fontFamily={FONT} fontWeight={800} fontSize={34} fill={C.dim} opacity={S.lin('wait', 10, 18)}>z z z</text> : null}
      {row >= 0 && !done ? <Padlock x={X + 1010} y={lockY - 6} open={locked ? 0 : 1} /> : null}
    </Sv>
    {row >= 0 && !done ? <Lbl x={X + 1050} y={lockY - 30} s={26} c={C.dim} o={1}>{locked ? 'lock held' : asleep ? 'asleep: lock let go' : 'lock let go'}</Lbl> : null}
    <TerminalCard x={1170} y={150} s={28} at="eight" lines={[code.SEM_THREE]} />
    <Note x={1170} y={330} w={660} at="eight" d={20}>the most inside at once: 3, in all 20 runs</Note>
    <Sv>
      {Array.from({length: 40}, (_, i) => {
        if (i >= nT) return null;
        const x = tx0 + (i % 10) * (tile + gap), y = ty0 + Math.floor(i / 10) * (tile + gap);
        const sg = SEG[segOf(i)];
        return <g key={i}>
          <rect x={x + 2} y={y + 4} width={tile} height={tile} rx={6} fill="rgba(0,0,0,0.35)" />
          <rect x={x} y={y} width={tile} height={tile} rx={6} fill={L.tile} stroke={L.grout} strokeWidth={2} />
          <rect x={x + 6} y={y + 6} width={tile - 12} height={tile - 12} rx={4} fill={rgba(sg.c, 0.55)} />
        </g>;
      })}
      {Array.from({length: 4}, (_, i) => {
        if (i >= nA) return null;
        const x = tx0 + i * (tile + gap), y = 818;
        return <g key={i}>
          <rect x={x + 2} y={y + 4} width={tile} height={tile} rx={6} fill="rgba(0,0,0,0.35)" />
          <rect x={x} y={y} width={tile} height={tile} rx={6} fill={L.tile} stroke={L.grout} strokeWidth={2} />
          <rect x={x + 6} y={y + 6} width={tile - 12} height={tile - 12} rx={4} fill={rgba(C.gold, 0.7)} />
        </g>;
      })}
    </Sv>
    {S.on('four') ? <>
      <div style={{position: 'absolute', left: tx0, top: ty0 + 4 * (tile + gap) + 6, display: 'flex', gap: 22, opacity: S.lin('four', 12, 30), fontFamily: FONT, fontSize: 25, fontWeight: 700}}>
        {SEG.map(sg => <span key={sg.t} style={{color: sg.c}}><span style={{fontFamily: monoStack(MONO)}}>{sg.t}</span> {sg.n}</span>)}
      </div>
      <Lbl x={tx0} y={ty0 - 52} s={30} wt={800} o={S.lin('four', 10)}>mutex and condition variable: <span style={{color: L.coral}}>40 bytes</span></Lbl>
      <Lbl x={tx0} y={770} s={30} wt={800} o={S.lin('four', 10, 44)}>one <Cd>AtomicU32</Cd>: <span style={{color: C.gold}}>4 bytes</span>, the whole thing</Lbl>
      <Note x={tx0 + 262} y={826} w={420} at="four" d={56} s={24}>{MEAS}</Note>
    </> : null}
    <TerminalCard x={1170} y={888} s={26} at="four" d={60} cmd="" lines={[code.SEM_ATOMIC_SIZE]} title="Terminal: one atomic integer" w={660} />
  </>;
};

// ------------------------------------------------------------------ S0103 the water slide (Rapier) + pause
const GROUND = 900;
const Tower: React.FC<{light: 'g' | 'r'; word: number}> = ({light, word}) => <g>
  {/* stairs */}
  <path d={`M70,${GROUND} L214,370`} stroke={L.iron} strokeWidth={14} />
  {Array.from({length: 13}, (_, i) => { const t = (i + 0.5) / 13; const x = 70 + (214 - 70) * t, y = GROUND + (370 - GROUND) * t; return <rect key={i} x={x - 6} y={y - 4} width={60} height={8} rx={3} fill="#9aa7ad" />; })}
  <path d={`M110,${GROUND} L254,370`} stroke={L.ironL} strokeWidth={8} />
  {/* frame */}
  {[230, 362].map(x => <rect key={x} x={x} y={352} width={14} height={GROUND - 352} fill={L.iron} />)}
  {[480, 620, 760].map(y => <line key={y} x1={236} y1={y} x2={368} y2={y + 60} stroke={L.iron} strokeWidth={6} />)}
  <rect x={204} y={344} width={180} height={18} rx={4} fill="#d4dadd" />
  <rect x={204} y={300} width={8} height={48} fill="#cfd6da" /><rect x={204} y={300} width={80} height={6} fill="#cfd6da" />
  {/* the light */}
  <rect x={286} y={176} width={10} height={170} fill={L.iron} />
  <rect x={256} y={130} width={70} height={92} rx={14} fill="#20262d" stroke="#59646b" strokeWidth={4} />
  <circle cx={291} cy={176} r={26} fill={light === 'g' ? C.green : C.red} />
  <circle cx={291} cy={176} r={42} fill={light === 'g' ? C.green : C.red} opacity={0.18} />
  {word > 0 ? <g opacity={word}>
    <rect x={118} y={560} width={150} height={56} rx={10} fill={L.card} stroke={C.green} strokeWidth={4} transform="rotate(-6 193 588)" />
    <text x={193} y={600} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={34} fill={L.ink} transform="rotate(-6 193 588)">mutex</text>
  </g> : null}
</g>;
const Chute: React.FC = () => {
  let d = '';
  for (let i = 0; i <= 40; i++) { const [x, y] = chuteAt(i / 40); d += `${i ? 'L' : 'M'}${x.toFixed(1)},${(y + 30).toFixed(1)}`; }
  return <g>
    {[0.25, 0.5, 0.75].map(t => { const [x, y] = chuteAt(t); return <rect key={t} x={x - 6} y={y + 30} width={12} height={GROUND - y - 30} fill={L.iron} />; })}
    <path d={d} stroke="#1d5f8a" strokeWidth={44} fill="none" strokeLinecap="round" />
    <path d={d} stroke="#3d93c9" strokeWidth={30} fill="none" strokeLinecap="round" />
    <path d={d} stroke="#9fd3f0" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.6} transform="translate(0,-10)" />
  </g>;
};
const Rider: React.FC<{x: number; y: number; c: string}> = ({x, y, c}) => <g>
  <path d={`M${x},${y} L${x - 40},${y + 4}`} stroke={rgba(c, 0.95)} strokeWidth={10} strokeLinecap="round" />
  <circle cx={x} cy={y - 4} r={20} fill={L.skin} />
  <path d={`M${x - 22},${y - 2} A22,23 0 0 1 ${x + 22},${y - 2} Q${x},${y - 8} ${x - 22},${y - 2}Z`} fill={c} />
</g>;
export const S0103: React.FC = () => {
  const S = useS();
  const ride = useBaked(() => once('slide-s0103', bakeSlide));
  const R = ride ? ride.length : 53;
  const g = S.gaps[0];
  const g0 = g ? Math.round((g.at + 0.2) * 30) : S.at('what', 40), g1 = g ? g0 + Math.round(g.d * 30) : g0;
  const cf = calmF(S);
  // phase A, before the pause: rider 1 rides, rider 2 climbs to the top and takes the green
  const tA = S.at('every');
  const kA = Math.min(1, Math.max(0.4, (g0 - 6 - tA) / (6 + R + 34)));
  const r1 = tA + 6, r1e = r1 + R * kA, up2 = r1e + 6 * kA, take2 = up2 + 22 * kA;
  // phase B, after the pause: rider 2 rides, rider 3 climbs; phase C, from "zero": one rider waits for the flag
  const r2 = g1 + 10, r2e = r2 + R, up3 = r2e + 6;
  const zf = S.at('zero'), gf = S.at('go'), r4 = gf + 14;
  const reset = S.on('zero');
  const pos = (start: number, k = 1): Pt | null => {
    if (!ride || S.f < start) return null;
    const i = (S.f - start) / k;
    if (i >= R - 1) return null;
    const a = ride[Math.floor(i)], b = ride[Math.min(R - 1, Math.floor(i) + 1)], t = i - Math.floor(i);
    return [mix(a[0], b[0], t), mix(a[1], b[1], t)];
  };
  const splash = (end: number) => {
    const dt = S.f - end;
    if (dt < 0 || dt > 26) return null;
    return <g>{Array.from({length: 12}, (_, i) => { const a = -Math.PI * (0.15 + 0.7 * (i / 11)), v = 9 + (i % 3) * 3; return <circle key={i} cx={1100 + Math.cos(a) * v * dt} cy={862 - Math.sin(-a) * v * dt + 0.5 * dt * dt * 0.9} r={6} fill="#cfefff" opacity={1 - dt / 26} />; })}</g>;
  };
  let light: 'g' | 'r' = 'g';
  if (!reset) { if (S.f >= tA && S.f < r1e + 4) light = 'r'; if (S.f >= take2) light = 'r'; if (S.f >= r2e + 4 && S.f < up3 + 22) light = 'g'; if (S.f >= up3 + 22) light = 'r'; }
  else light = S.f >= gf + 8 ? (S.f >= r4 + R + 4 ? 'g' : 'r') : 'r';
  if (reset && S.f >= gf + 8 && S.f < r4) light = 'g';
  const top: Pt = [318, 352 - 190], s1: Pt = [196, 520 - 190], s2: Pt = [150, 650 - 190], s3: Pt = [104, 780 - 190];
  const p1 = pos(r1, kA), p2 = pos(r2), p4 = pos(r4);
  const rA = !reset ? (S.f < tA ? top : null) : null;
  const rB: Pt | null = !reset ? (S.f < up2 ? s1 : S.f < r2 ? [mix(s1[0], top[0], sm((S.f - up2) / (16 * kA))), mix(s1[1], top[1], sm((S.f - up2) / (16 * kA)))] : null) : null;
  const rC: Pt | null = !reset ? (S.f < up2 ? s2 : S.f < up3 ? s1 : [mix(s1[0], top[0], sm((S.f - up3) / 16)), mix(s1[1], top[1], sm((S.f - up3) / 16))]) : null;
  const fade = reset ? S.lin('zero', 8) : 1 - S.lin('zero', 8, -8);
  const flag = reset ? S.ease('go', 10) : 0;
  return <>
    <Sky glow={[25, 30]} />
    <Sv>
      <LidoDefs id="s103" />
      <rect x={0} y={GROUND} width={860} height={120} fill="#4a463f" />
      <rect x={860} y={GROUND - 36} width={230} height={156} fill={L.deep} />
      <Water id="s103" x={860} y={GROUND - 36} w={230} h={156} t={cf} />
      <rect x={1090} y={GROUND} width={110} height={120} fill="#4a463f" />
      <Coping x={840} y={GROUND - 44} w={28} h={20} />
      <Chute />
      <Tower light={light} word={S.lin('mutex', 12)} />
      <g opacity={fade}>
        {rA ? <Cap x={rA[0]} y={rA[1]} c={CAP.A} /> : null}
        {rB ? <Cap x={rB[0]} y={rB[1]} c={CAP.B} /> : null}
        {rC ? <Cap x={rC[0]} y={rC[1]} c={CAP.other} /> : null}
        {!reset && !rC ? null : null}
        {!reset && S.f < s3[0] ? null : null}
        {!reset ? <Cap x={s3[0]} y={s3[1]} c={CAP.other2} o={S.f < up3 ? 1 : 1} /> : null}
        {p1 && !reset ? <Rider x={p1[0]} y={p1[1]} c={CAP.A} /> : null}
        {p2 && !reset ? <Rider x={p2[0]} y={p2[1]} c={CAP.B} /> : null}
        {!reset ? splash(r1e) : null}{!reset ? splash(r2e) : null}
      </g>
      {reset ? <g opacity={S.lin('zero', 8, 4)}>
        {S.f < r4 ? <Cap x={top[0]} y={top[1]} c={CAP.B} /> : null}
        {p4 ? <Rider x={p4[0]} y={p4[1]} c={CAP.B} /> : null}
        {splash(r4 + R - 1)}
        <Cap x={1140} y={GROUND - 190} c={CAP.main} arm={mix(-0.6, 1.25, flag)} flip />
        <g transform={`translate(${1140 - 26 - 22 * Math.cos(mix(-0.6, 1.25, flag))},${GROUND - 190 + 44 - 50 * Math.sin(mix(-0.6, 1.25, flag))})`}>
          <line x1={0} y1={0} x2={0} y2={-70} stroke="#cfd6da" strokeWidth={5} />
          <rect x={0} y={-70} width={54} height={36} fill={C.green} />
        </g>
        <text x={1140} y={GROUND - 300} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} fill={C.dim}>another thread</text>
      </g> : null}
    </Sv>
    <Lbl x={1230} y={150} w={620} s={36} wt={800} o={S.lin('one', 12)}>maximum <span style={{color: C.gold}}>1</span>, start at <span style={{color: C.gold}}>{reset ? 0 : 1}</span></Lbl>
    <Lbl x={1230} y={206} w={620} s={32} c={C.dim} o={S.lin('every', 12) * (1 - S.lin('zero', 8))}>every thread: wait … work … signal</Lbl>
    <Lbl x={1230} y={280} w={620} s={46} wt={800} c={C.gold} o={S.lin('what', 10) * (1 - S.lin('mutex', 8))}>what is it?</Lbl>
    <Lbl x={1230} y={280} w={620} s={38} wt={800} c={C.green} o={S.lin('mutex', 12) * (1 - S.lin('zero', 8))}>a mutex: one thread at a time</Lbl>
    <Lbl x={1230} y={206} w={620} s={32} c={C.dim} o={S.lin('zero', 12, 8)}>one thread waits until another says go</Lbl>
    <Lbl x={1230} y={280} w={620} s={38} wt={800} c={C.blue} o={S.lin('go', 12)}>a signal: parking and unparking</Lbl>
    <Ring x={1530} y={470} />
    <TerminalCard x={1230} y={600} s={28} at="mutex" d={6} lines={[{t: code.SEM_LOCK, at: 'mutex', d: 18}, {t: code.SEM_SIGNAL, at: 'go', d: 4}, {t: code.SEM_TWO, at: 'parking', d: 4}]} w={600} />
    <Note x={1230} y={884} w={600} at="parking" d={14}>two signals don't add up past the maximum, just as two unparks don't stack</Note>
  </>;
};

// ------------------------------------------------------------------ S0104 the lifeguard's tower (M06: Matter.js + Rough.js)
const TOWER_LABEL = ['Mutex', 'Semaphore', 'Mutex', 'Semaphore'];
export const S0104: React.FC = () => {
  const S = useS();
  const gen = useMemo(() => rough.generator(), []);
  const throwAt = S.at('both', 4);
  const bake = useMemo(() => bakeTower(throwAt, S.dur, 46, -2, -30), [throwAt, S.dur]);
  const snapK = bake[Math.max(0, Math.min(bake.length - 1, S.f))];
  const T = TOWER;
  const paths = useMemo(() => {
    const blk = [0, 1, 2, 3].map(i => gen.toPaths(gen.rectangle(-T.bw / 2, -T.bh / 2, T.bw, T.bh, {seed: 11 + i, roughness: 1.8, stroke: C.text, strokeWidth: 3, fill: i % 2 ? C.teal : C.violet, fillStyle: 'hachure', hachureGap: 10, fillWeight: 2.5})));
    const guard = [...gen.toPaths(gen.rectangle(-30, -20, 60, 74, {seed: 5, roughness: 1.5, stroke: C.text, strokeWidth: 3, fill: '#d9534f', fillStyle: 'cross-hatch', hachureGap: 8})),
      ...gen.toPaths(gen.circle(0, -42, 40, {seed: 6, roughness: 1.2, stroke: C.text, strokeWidth: 3, fill: L.skin, fillStyle: 'solid'})),
      ...gen.toPaths(gen.line(-30, 54, -36, 60, {seed: 7, stroke: C.text, strokeWidth: 3})),
      ...gen.toPaths(gen.arc(0, -46, 44, 34, Math.PI, 2 * Math.PI, true, {seed: 8, stroke: C.text, strokeWidth: 3, fill: C.gold, fillStyle: 'solid'}))];
    const ball = gen.toPaths(gen.circle(0, 0, 104, {seed: 99, roughness: 2, stroke: C.text, strokeWidth: 3, fill: '#5b6270', fillStyle: 'cross-hatch', hachureGap: 12}));
    const ground = gen.toPaths(gen.line(0, T.ground, 1920, T.ground, {seed: 3, roughness: 1.5, stroke: C.dim, strokeWidth: 4}));
    const pool = gen.toPaths(gen.rectangle(1500, T.ground + 8, 420, 52, {seed: 4, roughness: 1.6, stroke: L.shallow, strokeWidth: 3, fill: L.deep, fillStyle: 'hachure', hachureGap: 9}));
    return {blk, guard, ball, ground, pool};
  }, []);
  const P = (ps: any[]) => ps.map((p: any, j: number) => <path key={j} d={p.d} stroke={p.stroke} strokeWidth={p.strokeWidth} fill={p.fill ?? 'none'} />);
  const settled = S.on('twice', 10);
  const up = snapK[0];
  return <>
    <Sky glow={[60, 70]} />
    <Sv>
      {P(paths.ground)}{P(paths.pool)}
      {snapK.slice(0, 4).map((b, i) => <g key={i} transform={`translate(${b.x},${b.y}) rotate(${(b.a * 180) / Math.PI})`}>
        {P(paths.blk[i])}
        <text x={0} y={12} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={36} fill={C.text}>{TOWER_LABEL[i]}</text>
      </g>)}
      <g transform={`translate(${snapK[4].x},${snapK[4].y}) rotate(${(snapK[4].a * 180) / Math.PI})`}>{P(paths.guard)}</g>
      {S.f >= throwAt ? <g transform={`translate(${snapK[5].x},${snapK[5].y}) rotate(${(snapK[5].a * 180) / Math.PI})`}>
        {P(paths.ball)}
        <text x={0} y={9} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={26} fill={C.text}>wait()</text>
      </g> : <g transform={`translate(160,${T.ground - 100})`} opacity={S.lin('both', 10, -20)}>
        {P(paths.ball)}
        <text x={0} y={9} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={26} fill={C.text}>wait()</text>
      </g>}
      {settled ? <g opacity={S.lin('twice', 12, 10)}>
        <text x={up.x} y={up.y - 110} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={44} fill={C.gold}>one is enough</text>
        <path d={`M${up.x},${up.y - 96} L${up.x},${up.y - 70}`} stroke={C.gold} strokeWidth={4} />
      </g> : null}
    </Sv>
    <Facts x={110} y={170} w={900} s={36} gap={22} rows={[
      {t: <>semaphore from a mutex: <span style={{color: C.green}}>fine</span></>, at: 'sem', c: C.teal},
      {t: <>mutex from a semaphore: <span style={{color: C.green}}>fine</span></>, at: 'mut', c: C.violet},
      {t: <>both at once: <span style={{color: L.coral}}>a mutex inside a mutex</span></>, at: 'both', c: L.coral},
    ]} />
    <Lbl x={110} y={420} w={700} s={30} c={C.dim} o={S.lin('twice', 12)}>one call passes through every layer, and pays twice</Lbl>
    <Illus x={1630} y={140} t="illustration" at="sem" />
  </>;
};
