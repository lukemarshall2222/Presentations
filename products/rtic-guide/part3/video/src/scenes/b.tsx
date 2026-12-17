// Chapter 2: Borrowed interrupts.
import React from 'react';
import {linearGradientTint} from '@remotion/effects/linear-gradient-tint';
import {pixelate} from '@remotion/effects/pixelate';
import {C, FONT, MONO, rgba, useS, Ring} from '../kit';
import {SER, Fx, Illus, Listing, Facts, QCard, Refusal, M, D, ez, ln, clamp01, lerp} from '../rtic';
import {Y, YardView, Ground, Bays, BayLabels, Office, Lanes, Van, LaneSign, PaintArrow, keys, pullIn, bayX, bayCx, laneCx, slotX, bayFill, toScreen, Cam} from '../yard';
import {V} from '../values';

type View = {x: number; y: number; w: number; h: number; cam: Cam};
const mix = (a: string, b: string, t: number) => {
  const p = (h: string) => [1, 3, 5].map(k => parseInt(h.slice(k, k + 2), 16));
  const A = p(a), B = p(b);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join('');
};
/** the flat fill a bay keeps once tinted: its priority colour at 34% over the tarmac */
const flat = (i: number) => mix(Y.tarmac, SER.prio[i], 0.34);
/** a three-stop ramp across bays 1–3: bay 1's colour at its centre, bay 2's, bay 3's */
const ramp = (u: number) => {
  const st = [[1 / 6, flat(1)], [1 / 2, flat(2)], [5 / 6, flat(3)]] as [number, string][];
  if (u <= st[0][0]) return st[0][1];
  for (let k = 1; k < st.length; k++) if (u <= st[k][0]) return mix(st[k - 1][1], st[k][1], (u - st[k - 1][0]) / (st[k][0] - st[k - 1][0]));
  return st[2][1];
};
const bayRect = (v: View, i: number) => {
  const [x0, y0] = toScreen(v, bayX(i) + 4, Y.bayTop);
  const [x1, y1] = toScreen(v, bayX(i) + Y.bayW - 4, Y.bayBot);
  return {x: x0, y: y0, w: x1 - x0, h: y1 - y0};
};
export const FLAT_FILLS = [bayFill(0), bayFill(1), bayFill(2), bayFill(3)];

// ---------------------------------------------------------------- S0201
const V21: View = {x: 50, y: 230, w: 1080, h: 720, cam: {cx: 500, cy: 395, s: 0.92}};
export const S0201: React.FC = () => {
  const S = useS();
  const f = S.f;
  const names = V.example.dispatchers;
  const signAt = (k: number) => S.at('choose', 14 + k * 16);
  const arrowAt = (k: number) => S.at('each', k * 24);
  const tintAmt = (k: number) => 0.85 * ez(S, 'each', 18, k * 24 + 20);
  const signs = V.lanes.map(n => {
    const k = names.indexOf(n);
    if (k < 0) return null;
    const p = clamp01((f - signAt(k)) / 10);
    return {k, p, spin: clamp01((f - signAt(k) - 4) / 14)};
  });
  return (
    <>
      <YardView {...V21}>
        <Ground />
        <Bays labels={4} />
        <Office />
        <Lanes names={V.lanes} />
        {V.lanes.map((n, i) => signs[i] ? <LaneSign key={n} i={i} sign={{text: `bay ${signs[i]!.k + 1}`, p: signs[i]!.p, spin: signs[i]!.spin}} /> : null)}
        {names.map((n, k) => {
          const li = V.lanes.indexOf(n);
          return <PaintArrow key={n} id={`a21${k}`} x1={laneCx(li)} y1={Y.laneTop - 10} x2={bayCx(k + 1)} y2={Y.bayBot + 14} bend={-30} p={ez(S, 'each', 22, k * 24)} />;
        })}
      </YardView>
      {/* each bay takes its colour as its arrow arrives: cool on the left to warm on the right */}
      {[1, 2, 3].map(i => {
        const r = bayRect(V21, i);
        const amt = tintAmt(i - 1);
        const u0 = (i - 1) / 3, u1 = i / 3;
        const amtSrc = 0.08;
        return f >= arrowAt(i - 1) ? (
          <Fx key={i} x={r.x} y={r.y} w={r.w} h={r.h} effects={[linearGradientTint({start: [0, 0.5], end: [1, 0.5], startColor: ramp(u0), endColor: ramp(u1), amount: amt})]}>
            <YardView x={0} y={0} w={r.w} h={r.h} cam={{cx: bayCx(i), cy: (Y.bayTop + Y.bayBot) / 2, s: V21.cam.s}}>
              <rect x={bayX(i) - 10} y={0} width={Y.bayW + 20} height={Y.bayBot + 10} fill={mix(Y.tarmac, '#c9d1d9', amtSrc)} />
            </YardView>
          </Fx>
        ) : null;
      })}
      <YardView {...V21}><BayLabels only={[1, 2, 3]} /></YardView>
      {S.on('choose') ? (
        <div style={{position: 'absolute', left: V21.x, top: 150, width: V21.w, textAlign: 'center', opacity: ez(S, 'choose', 12)}}>
          <span style={{fontFamily: MONO, fontSize: 32, fontWeight: 600, color: SER.text, background: SER.panel, border: `1.5px solid ${SER.border}`, borderRadius: 10, padding: '6px 20px'}}>
            dispatchers = [{names.map((n, k) => <React.Fragment key={n}><span style={{color: f >= signAt(k) ? Y.mint : SER.text}}>{n}</span>{k < names.length - 1 ? ', ' : ''}</React.Fragment>)}]
          </span>
          <span style={{marginLeft: 16, fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.dim}}>an example list</span>
        </div>
      ) : null}
      <Illus x={66} y={955} />
      <Listing at="list" x={1170} y={250} w={690} s={18} code={V.listings.dispatchers} />
      <Facts x={1170} y={360} w={690} s={28} gap={16} items={[
        {at: 'disp', t: <D t="dispatcher">an interrupt a priority level borrows; it runs that level's software tasks</D>},
        {at: 'each', t: <D t="one per level" c={C.gold} />, c: C.gold},
      ]} />
    </>
  );
};

// ---------------------------------------------------------------- S0202
const V22: View = {x: 40, y: 330, w: 1100, h: 640, cam: {cx: 520, cy: 405, s: 0.83}};
export const S0202: React.FC = () => {
  const S = useS();
  const f = S.f;
  const prios = V.pause.prios;           // 1, 1, 2, 3
  const lanesFor = V.example.dispatchers; // GPIOA for level 1, GPIOB for 2, GPIOC for 3
  const t3 = S.at('three');
  const counts: Record<number, number> = {};
  const vans = prios.map((p, k) => {
    const n = prios.filter(q => q === p).length;
    const slot = (counts[p] = (counts[p] ?? -1) + 1);
    const li = V.lanes.indexOf(lanesFor[p - 1]);
    const lx = laneCx(li);
    const x0 = -180, t0 = t3 + 4 + k * 9;
    const bx = slotX(p, slot, n), by = Y.dockY;
    const ks = [{f: t0, x: x0, y: Y.fence + 40, r: -90}, {f: t0 + 14, x: lx - 80, y: Y.fence + 40, r: -90}, {f: t0 + 22, x: lx, y: Y.fence - 30, r: 0}, {f: t0 + 44, x: bx, y: by, r: 0}];
    const pos = keys(f, ks);
    const rev = f > t0 + 22 && f < t0 + 44;
    return {p, pos, rev, slot, t0};
  });
  // arrows: one per occupied level, painted as its first van arrives
  const levels = [...new Set(prios)];
  const arrowP = (lv: number) => ez(S, 'three', 18, 4 + prios.indexOf(lv) * 9 + 30);
  const painted = levels.filter(lv => arrowP(lv) > 0.95).length;
  const sh = S.at('share');
  const alt = (k: number) => {
    // the two bay-1 vans open their doors alternately, twice
    const ph = Math.floor((f - sh) / 22);
    if (f < sh || ph >= 4) return 0;
    return ph % 2 === k ? clamp01(((f - sh) % 22) / 6) * (1 - clamp01((((f - sh) % 22) - 16) / 6)) : 0;
  };
  const z = keys(f, pullIn(S.at('zero', 6), slotX(0), Y.dockY, -1, 36));
  return (
    <>
      <QCard x={60} y={130} w={1060} s={34}>Software tasks at priorities {prios.join(', ').replace(/, (\d)$/, ' and $1')}. How many dispatchers must the list name?</QCard>
      <YardView {...V22}>
        <Ground />
        <Bays fills={FLAT_FILLS} labels={4} />
        <Office />
        <Lanes names={V.lanes} />
        {levels.map(lv => <PaintArrow key={lv} id={`a22${lv}`} x1={laneCx(V.lanes.indexOf(lanesFor[lv - 1]))} y1={Y.laneTop - 10} x2={bayCx(lv)} y2={Y.bayBot + 14} bend={-30} p={arrowP(lv)} />)}
        {vans.map((v, k) => (
          <g key={k}>
            {v.rev ? [0, 1].map(j => <path key={j} d={`M${v.pos.x - 26},${v.pos.y - Y.vanL / 2 - 14 - j * 14} q26,-14 52,0`} fill="none" stroke={rgba(Y.paint, 0.7 - j * 0.3)} strokeWidth={4} strokeLinecap="round" />) : null}
            <Van x={v.pos.x} y={v.pos.y} r={v.pos.r} kind="sw" name="task" prio={v.p} doors={v.p === 1 ? alt(v.slot) : 0} light={SER.prio[v.p]} />
          </g>
        ))}
        {S.on('zero', 6) ? <Van x={z.x} y={z.y} r={z.r} kind="sw" name="task" prio={0} /> : null}
        {S.on('three') ? (
          <g transform={`translate(1000 ${Y.laneTop - 70})`} opacity={ez(S, 'three', 10, 30)}>
            <rect x={-110} y={-44} width={150} height={88} rx={12} fill="#0d1117" stroke={C.gold} strokeWidth={3} />
            <text x={-35} y={-14} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={19} fill={C.dim}>dispatchers</text>
            <text x={-35} y={34} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={44} fill={C.gold}>{painted}</text>
          </g>
        ) : null}
      </YardView>
      <Ring x={1560} y={560} r={80} />
      {S.on('three') ? (
        <div style={{position: 'absolute', left: 1220, top: 360, width: 620, opacity: ez(S, 'three', 12, 50)}}>
          <div style={{fontFamily: FONT, fontSize: 64, fontWeight: 900, color: C.gold}}>{V.pause.need}</div>
          <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.text, lineHeight: 1.3}}>one per priority level that has software tasks, not one per task</div>
        </div>
      ) : null}
      {S.on('zero') ? <div style={{position: 'absolute', left: 1220, top: 600, width: 620, fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.dim, opacity: ez(S, 'zero', 12, 30)}}>priority 0: none needed (<M c={C.gold}>{V.pause.zero_need}</M>)</div> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0203
const MINI = (x: number): View => ({x, y: 290, w: 800, h: 560, cam: {cx: 500, cy: 392, s: 0.71}});
const Blocks: React.FC<{w: number; h: number; p: number; seed: number}> = ({w, h, p, seed}) => {
  // the plan assembles from blocks; a few at the edge stay missing (mid-assembly)
  const n = 10, m = 7, bw = w / n, bh = h / m;
  const cells: React.ReactNode[] = [];
  for (let r = 0; r < m; r++) for (let c = 0; c < n; c++) {
    const k = (r * 7 + c * 13 + seed) % 23 / 23;
    const missing = (r === 0 && c >= n - 2) || (r === 1 && c === n - 1);
    const shown = !missing && p > k * 0.8 + 0.05;
    if (shown) continue;
    cells.push(<rect key={r * n + c} x={c * bw} y={r * bh} width={bw + 0.5} height={bh + 0.5} fill={C.bg} stroke={missing ? rgba(C.dim, 0.35) : 'none'} strokeDasharray="6 6" strokeWidth={2} />);
  }
  return <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0}}>{cells}</svg>;
};
export const S0203: React.FC = () => {
  const S = useS();
  const f = S.f;
  const build = clamp01(f / 40);
  const bs = S.on('err') ? lerp(1, 48, clamp01((f - S.at('err')) / 24)) : 1;
  const fx = (S.on('err') ? [pixelate({blockSize: Math.round(bs)})] : []);
  const L = MINI(90), Rv = MINI(1030);
  const few = V.too_few;
  const clash = V.clash.interrupt;
  const ci = V.lanes.indexOf(clash);
  const spark = S.on('clash', 16) ? (Math.floor((f - S.at('clash')) / 3) % 2) : 0;
  return (
    <>
      <Fx x={L.x} y={L.y} w={L.w} h={L.h} effects={fx}>
        <YardView x={0} y={0} w={L.w} h={L.h} cam={L.cam}>
          <Ground />
          <Bays fills={FLAT_FILLS} labels={4} />
          <Lanes names={few.dispatchers} xs={few.dispatchers.map(n => laneCx(V.lanes.indexOf(n)))} />
          {few.dispatchers.map((n, k) => <LaneSign key={n} i={V.lanes.indexOf(n)} sign={{text: `bay ${k + 1}`, p: 1}} />)}
          {few.dispatchers.map((n, k) => <PaintArrow key={n} id={`a23${k}`} x1={laneCx(V.lanes.indexOf(n))} y1={Y.laneTop - 10} x2={bayCx(k + 1)} y2={Y.bayBot + 14} bend={-30} p={1} />)}
          {/* bay 3's arrow runs back toward the road and stops dead at the kerb */}
          <PaintArrow id="a23x" x1={bayCx(3)} y1={Y.bayBot + 14} x2={920} y2={Y.fence - 16} bend={20} p={ez(S, 'few', 26, 6)} c={SER.err} head={false} />
          {S.on('few', 32) ? <g transform={`translate(920 ${Y.fence - 16})`} opacity={ez(S, 'few', 8, 32)}><circle r={22} fill="#0d1117" stroke={SER.err} strokeWidth={4} /><path d="M-9,-9 L9,9 M9,-9 L-9,9" stroke={SER.err} strokeWidth={5} strokeLinecap="round" /></g> : null}
        </YardView>
        <Blocks w={L.w} h={L.h} p={build} seed={3} />
      </Fx>
      <Fx x={Rv.x} y={Rv.y} w={Rv.w} h={Rv.h} effects={fx}>
        <YardView x={0} y={0} w={Rv.w} h={Rv.h} cam={Rv.cam}>
          <Ground />
          <Bays fills={FLAT_FILLS} labels={4} />
          <Lanes names={V.lanes} />
          <LaneSign i={ci} sign={{text: 'hardware task', p: ez(S, 'clash', 10), color: Y.orange, w: 170, dy: -6}} />
          <LaneSign i={ci} sign={{text: 'dispatcher', p: ez(S, 'clash', 10, 10), color: Y.mint, w: 140, dx: 14, dy: 14}} />
          {spark ? <path d={`M${laneCx(ci) + 60},${Y.laneTop - 56} l-14,12 l12,4 l-16,14`} fill="none" stroke={SER.err} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /> : null}
        </YardView>
        <Blocks w={Rv.w} h={Rv.h} p={build} seed={11} />
      </Fx>
      <Illus x={100} y={926} />
      {S.on('few') ? <div style={{position: 'absolute', left: L.x, top: 200, width: L.w, textAlign: 'center', fontFamily: FONT, fontSize: 32, fontWeight: 700, opacity: ez(S, 'few', 12)}}>too few dispatchers: <span style={{color: SER.err}}>compile error</span></div> : null}
      {S.on('clash') ? <div style={{position: 'absolute', left: Rv.x - 40, top: 200, width: Rv.w + 80, textAlign: 'center', fontFamily: FONT, fontSize: 32, fontWeight: 700, opacity: ez(S, 'clash', 12)}}>a dispatcher also bound to a hardware task: <span style={{color: SER.err}}>compile error</span></div> : null}
      <Refusal x={L.x + 100} y={872} w={L.w - 200} p={ez(S, 'err', 14, 20)} reason={<>{few.dispatchers.length} named for {few.need} levels</>} />
      <Refusal x={Rv.x + 100} y={872} w={Rv.w - 200} p={ez(S, 'err', 14, 26)} reason={<><M>{clash}</M> is already a handler</>} />
    </>
  );
};
