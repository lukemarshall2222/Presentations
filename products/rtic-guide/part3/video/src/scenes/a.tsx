// Chapters 0–1: Cold open; A task nobody wired.
import React from 'react';
import {C, FONT, MONO, rgba, useS} from '../kit';
import {SER, Illus, Listing, Facts, M, D, ez, ln, win, clamp01, lerp, colX, lineMid} from '../rtic';
import {Y, YardView, Ground, Bays, Office, Lanes, Cones, Van, keys, pullIn, pullOut, viaLane, outLane, bayCx, slotX, Chit} from '../yard';
import {V} from '../values';

type SS = ReturnType<typeof useS>;

/** A hardware van's visit: in by its lane, doors open, a parcel out, a tick, and gone. */
const visit = (S: SS, f0: number, lx: number, bx: number, inDur = 40) => {
  const f = S.f;
  const tIn = f0 + inDur, tOpen = tIn + 8, tParcel = tOpen + 10, tShut = tParcel + 16, tOut = tShut + 6;
  const ks = f < tOut ? viaLane(f0, lx, bx, Y.dockY, inDur) : outLane(tOut, lx, bx, Y.dockY, 30);
  const pos = keys(f, ks);
  const doors = clamp01((f - tIn) / 8) * (1 - clamp01((f - tShut) / 6));
  const parcel = clamp01((f - tOpen) / 10);
  const tick = clamp01((f - tParcel) / 6) * (1 - clamp01((f - tOut - 30) / 10));
  const gone = f > tOut + 30;
  return {pos, doors, parcel, tick, gone, active: f >= f0 && !gone};
};

// ---------------------------------------------------------------- S0001
const RUN = ['send request', 'wait for reply', 'check it', 'send next'];
export const S0001: React.FC = () => {
  const S = useS();
  const f = S.f;
  const lx = bayCx(1);
  const v1 = visit(S, S.at('byte'), lx, lx);
  const v2 = visit(S, S.at('s2', 4), lx, lx, 30);
  const v = v2.active ? v2 : v1;
  const vis = (v1.active || v2.active);
  // run sheet pointer
  const fill = S.on('s2') ? clamp01((f - S.at('s2')) / 75) : 0;
  const full = S.at('s2') + 75;
  const ptr = !S.on('s1') ? -1 : f < S.at('s2') ? 0 : f < full ? 1 : f < Math.max(S.at('s4'), full + 20) ? 2 : 3;
  const ptrY = (i: number) => 404 + i * 96;
  const pp = ez(S, 's1', 12);
  const titleP = S.sp('rtic', 4);
  const VIEW = {x: 90, y: 300, w: 800, h: 580, cam: {cx: 385, cy: 395, s: 0.78}};
  return (
    <>
      {/* left: one lane from the road to an empty bay */}
      <YardView {...VIEW}>
        <Ground />
        <Bays only={[1]} labels={0} />
        <Lanes names={['']} xs={[lx]} flash={{'': v1.active && f < S.at('byte') + 30 ? 1 : 0}} />
        {v.parcel > 0 && vis ? <g transform={`translate(${lx - 22} ${Y.dockY - Y.vanL / 2 - 14 - v.parcel * 50})`} opacity={1 - clamp01((f - S.at('byte') - 140) / 10)}><rect width={44} height={34} rx={4} fill="#c79a5b" stroke="#6b4a1e" strokeWidth={3} /><line x1={0} y1={17} x2={44} y2={17} stroke="#6b4a1e" strokeWidth={2} /></g> : null}
        {vis ? <Van x={v.pos.x} y={v.pos.y} r={v.pos.r} kind="hw" name="uart0" doors={v.doors} light={Y.orange} /> : null}
        {vis && v.tick > 0 ? <g transform={`translate(${lx + 70} ${Y.dockY - 40})`} opacity={v.tick}><circle r={24} fill={C.green} /><path d="M-11,0 L-3,9 L13,-9" fill="none" stroke="#0d1117" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /></g> : null}
      </YardView>
      <Illus x={100} y={890} />
      {/* right: the run sheet */}
      <div style={{position: 'absolute', left: 1050, top: 300, width: 700, height: 470, borderRadius: 14, background: '#ece6d6', boxShadow: '0 20px 50px rgba(0,0,0,0.5)', opacity: clamp01(f / 10)}}>
        <div style={{position: 'absolute', left: 270, top: -22, width: 160, height: 44, borderRadius: 10, background: '#8b949e', border: '3px solid #4a5160'}} />
        <div style={{position: 'absolute', left: 40, top: 36, fontFamily: FONT, fontSize: 22, fontWeight: 800, letterSpacing: 3, color: '#5b5547'}}>RUN SHEET</div>
        {RUN.map((t, i) => {
          const isWait = i === 1;
          const active = ptr === i;
          return (
            <div key={i} style={{position: 'absolute', left: 90, top: ptrY(i) - 300 - 34, width: 570, height: 80, display: 'flex', alignItems: 'center', borderBottom: '2px solid #cfc6b0'}}>
              <span style={{fontFamily: MONO, fontSize: 28, fontWeight: 700, color: '#8a8272', width: 46}}>{i + 1}</span>
              <span style={{fontFamily: FONT, fontSize: 34, fontWeight: active ? 800 : 600, color: active ? '#1d2a24' : '#4a4639', opacity: isWait && fill > 0 ? 0.35 : 1}}>{t}</span>
              {isWait && S.on('s2') ? (
                <div style={{position: 'absolute', left: 46, right: 20, top: 62, height: 12, borderRadius: 6, border: '2px dotted #3a8a74'}}>
                  <div style={{width: `${fill * 100}%`, height: '100%', background: rgba(Y.mint, 0.9), borderRadius: 6}} />
                </div>
              ) : null}
            </div>
          );
        })}
        {ptr >= 0 ? <svg width={40} height={40} style={{position: 'absolute', left: 36, top: ptrY(ptr) - 300 - 20, opacity: pp}}><polygon points="4,4 34,20 4,36" fill={Y.mint} stroke="#1d4d40" strokeWidth={2} /></svg> : null}
      </div>
      {/* labels and the title */}
      {S.on('rtic') ? (
        <div style={{position: 'absolute', left: 90, top: 196, width: 800, textAlign: 'center', opacity: ez(S, 'rtic', 14)}}>
          <span style={{fontFamily: FONT, fontSize: 40, fontWeight: 800, color: Y.orange}}>hardware task</span>
          <div style={{fontFamily: FONT, fontSize: 25, fontWeight: 600, color: C.dim}}>a reaction, bound to an interrupt</div>
        </div>
      ) : null}
      {S.on('sw') ? (
        <div style={{position: 'absolute', left: 1050, top: 196, width: 700, textAlign: 'center', opacity: ez(S, 'sw', 14)}}>
          <span style={{fontFamily: FONT, fontSize: 40, fontWeight: 800, color: Y.mint}}>software task</span>
          <div style={{fontFamily: FONT, fontSize: 25, fontWeight: 600, color: C.dim}}>a sequence that can wait</div>
        </div>
      ) : null}
      {S.on('rtic') ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: 70, textAlign: 'center', opacity: Math.min(1, titleP * 1.5), transform: `scale(${lerp(0.9, 1, titleP)})`}}>
          <span style={{fontFamily: FONT, fontSize: 76, fontWeight: 900, color: C.text, letterSpacing: -1}}>Spawn and Await</span>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0002
const FULL = {x: 70, y: 160, w: 1000, h: 760, cam: {cx: 500, cy: 380, s: 1}};
export const S0002: React.FC = () => {
  const S = useS();
  const f = S.f;
  const draw = ez(S, 'mod', 40);
  const bays = ez(S, 'mod', 34, 20);
  const labels = 4 * ez(S, 'prio', 30);
  // two vans in bays 1 and 2: the higher number wins
  const vA = keys(f, S.on('init') ? pullOut(S.at('init'), slotX(1), Y.dockY, -1, 30) : pullIn(S.at('prio', 8), slotX(1), Y.dockY, -1, 34));
  const vB = keys(f, S.on('init') ? pullOut(S.at('init', 4), slotX(2), Y.dockY, 1, 30) : pullIn(S.at('prio', 14), slotX(2), Y.dockY, 1, 34));
  const sw = S.at('swap'), back = sw + 54;
  const bOpen = clamp01((f - sw) / 8) * (1 - clamp01((f - back) / 8));
  const aOpen = clamp01((f - S.at('prio', 44)) / 8) * (1 - bOpen) * (1 - ln(S, 'init', 6));
  const lanes = ez(S, 'init', 24);
  const cones = ez(S, 'init', 18, 18);
  const lift = ez(S, 'idle', 16);
  const initO = ln(S, 'init', 10, 12) * (1 - ln(S, 'idle', 10, 6));
  const idleK = pullIn(S.at('idle', 14), slotX(0), Y.dockY, -1, 34);
  const ip = keys(f, idleK);
  return (
    <>
      <YardView {...FULL}>
        <Ground draw={draw} />
        <Bays draw={bays} labels={labels} />
        <Office o={ez(S, 'mod', 16, 36)} initO={initO} tick={ez(S, 'setup', 10)} />
        <Lanes names={V.lanes} draw={lanes} />
        <Cones names={V.lanes} p={cones} lift={lift} />
        {S.on('prio', 8) ? <Van x={vA.x} y={vA.y} r={vA.r} kind="sw" name="task" prio={1} doors={aOpen} light={SER.prio[1]} /> : null}
        {S.on('prio', 14) ? <Van x={vB.x} y={vB.y} r={vB.r} kind="sw" name="task" prio={2} doors={bOpen} light={SER.prio[2]} /> : null}
        {S.on('idle', 14) ? <Van x={ip.x} y={ip.y} r={ip.r} kind="idle" name="idle" prio={0} doors={ez(S, 'idle', 8, 48)} light={SER.prio[0]} spin={(f - S.at('idle')) * 4} /> : null}
      </YardView>
      {S.on('mod') ? <Illus x={86} y={930} o={ln(S, 'mod', 12)} /> : null}
      <Facts x={1130} y={230} w={700} s={30} gap={18} items={[
        {at: 'mod', t: 'one module declares every task'},
        {at: 'prio', t: 'higher priority number interrupts lower', c: SER.prio[2]},
        {at: 'init', t: 'init runs first, interrupts off', c: Y.steel},
        {at: 'idle', t: 'idle runs last, at priority 0, and never returns', c: Y.grey},
      ]} />
    </>
  );
};

// ---------------------------------------------------------------- S0101
const LEFT = {x: 80, y: 330, w: 820, h: 590, cam: {cx: 385, cy: 395, s: 0.74}};
const RIGHT = {x: 1010, y: 330, w: 820, h: 590, cam: {cx: 615, cy: 395, s: 0.74}};
export const S0101: React.FC = () => {
  const S = useS();
  const f = S.f;
  const lx = bayCx(1);
  const hw = S.at('hw'), out = S.at('nothing', 22);
  const hk = f < out ? viaLane(hw, lx, lx, Y.dockY, 40) : outLane(out, lx, lx, Y.dockY, 34);
  const hp = f < hw ? {x: lx - 120, y: Y.fence + 40, r: -90} : keys(f, hk);
  const hDoors = clamp01((f - hw - 40) / 8) * (1 - clamp01((f - out + 6) / 6));
  const mDoors = clamp01((f - out - 30) / 8);
  const hwL = V.listings.hw_attr, swL = V.listings.sw_attr;
  const l1 = hwL.split('\n')[0];
  const c0 = l1.indexOf('binds = UART0');
  // ghost of "binds = UART0" travelling from the first listing to the second
  const g = S.on('leave') ? clamp01((f - S.at('leave')) / 28) : 0;
  const gx = lerp(colX(80, 24, c0), colX(1010, 24, 10), g), gy = lerp(lineMid(150, 24, 0), lineMid(150, 24, 0), g) - 16;
  return (
    <>
      <Listing x={80} y={150} w={820} s={24} code={hwL} hl={[{at: 'binds', a: 1, b: 1, c: Y.orange, until: 'leave'}]} unders={[{at: 'binds', line: 1, sub: 'binds = UART0', c: Y.orange}]} />
      <Listing x={1010} y={150} w={820} s={24} code={swL} />
      {S.on('spawn') ? <div style={{position: 'absolute', left: 1030, top: 262, opacity: ez(S, 'spawn', 10)}}><span style={{fontFamily: MONO, fontSize: 26, color: SER.text, background: SER.panel, border: `1.5px solid ${SER.border}`, borderRadius: 8, padding: '4px 14px'}}><span style={{color: SER.text}}>foo::</span><span style={{color: SER.fn}}>spawn</span>()</span></div> : null}
      {g > 0 && g < 1 ? <div style={{position: 'absolute', left: gx, top: gy, fontFamily: MONO, fontSize: 24, color: Y.orange, opacity: 1 - g * 0.9, whiteSpace: 'pre'}}>binds = UART0</div> : null}
      <YardView {...LEFT}>
        <Ground />
        <Bays only={[1]} labels={0} />
        <Lanes names={[V.clash.interrupt]} xs={[lx]} flash={{[V.clash.interrupt]: win(S, 'hw', 'hw', 4, 0, 24)}} />
        {f < out + 40 ? <Van x={hp.x} y={hp.y} r={hp.r} kind="hw" name="uart0" doors={hDoors} light={Y.orange} /> : null}
      </YardView>
      <YardView {...RIGHT}>
        <Ground />
        <Bays only={[2]} labels={0} />
        <Van x={bayCx(2)} y={Y.dockY} kind="sw" name="foo" doors={mDoors} light={Y.mint} chit={S.on('spawn', 6) ? 'spawn()' : null}
          puff={S.on('spawn', 10) ? ((f - S.at('spawn', 10)) % 40) / 40 * (f < S.at('spawn', 90) ? 1 : 0) : 0} waiting={win(S, 'nothing', 'nothing', 8, 4, 50)} />
      </YardView>
      <Illus x={90} y={930} />
      {S.on('hw') ? <div style={{position: 'absolute', left: 80, top: 286, width: 820, textAlign: 'center', fontFamily: FONT, fontSize: 28, fontWeight: 600, opacity: ez(S, 'hw', 12)}}><D t="hardware task" c={Y.orange}>started by its interrupt</D></div> : null}
      {S.on('leave') ? <div style={{position: 'absolute', left: 1010, top: 286, width: 820, textAlign: 'right', fontFamily: FONT, fontSize: 28, fontWeight: 600, opacity: ez(S, 'leave', 12, 20)}}><D t="software task" c={Y.mint}>started by <M>spawn</M></D></div> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0102
const LS = 340, R = 112;
const P = 2 * LS + 2 * Math.PI * R;
const stad = (cx: number, cy: number, u: number) => {
  let d = ((u % 1) + 1) % 1 * P;
  if (d < LS) return [cx - LS / 2 + d, cy - R];
  d -= LS;
  if (d < Math.PI * R) { const a = -Math.PI / 2 + d / R; return [cx + LS / 2 + R * Math.cos(a), cy + R * Math.sin(a)]; }
  d -= Math.PI * R;
  if (d < LS) return [cx + LS / 2 - d, cy + R];
  d -= LS;
  const a = Math.PI / 2 + d / R; return [cx - LS / 2 + R * Math.cos(a), cy + R * Math.sin(a)];
};
const ULAY = (LS + Math.PI * R + LS / 2) / P;
const Track: React.FC<{cx: number; cy: number; o?: number; layby?: boolean; label: string; lc?: string}> = ({cx, cy, o = 1, layby, label, lc = C.dim}) => (
  <g opacity={o}>
    <rect x={cx - LS / 2 - R} y={cy - R} width={LS + 2 * R} height={2 * R} rx={R} fill="none" stroke="#3a4352" strokeWidth={46} />
    <rect x={cx - LS / 2 - R} y={cy - R} width={LS + 2 * R} height={2 * R} rx={R} fill="none" stroke={rgba(Y.paint, 0.35)} strokeWidth={2} strokeDasharray="14 12" />
    {layby ? (
      <g>
        <path d={`M${cx - 70},${cy + R + 6} Q${cx - 40},${cy + R + 62} ${cx},${cy + R + 62} Q${cx + 40},${cy + R + 62} ${cx + 70},${cy + R + 6}`} fill="none" stroke="#3a4352" strokeWidth={40} strokeLinecap="round" />
        <text x={cx} y={cy + R + 118} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={26} fill={Y.mint}>.await</text>
      </g>
    ) : null}
    <text x={cx} y={cy - R - 46} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={28} fill={lc}>{label}</text>
  </g>
);
const Dot: React.FC<{x: number; y: number; c: string; o?: number}> = ({x, y, c, o = 1}) => <g opacity={o}><circle cx={x} cy={y} r={17} fill={c} stroke="#0d1117" strokeWidth={3} /></g>;
export const S0102: React.FC = () => {
  const S = useS();
  const f = S.f;
  const A = {cx: 500, cy: 400}, B = {cx: 1400, cy: 400};
  const as = S.at('aside');
  // the mint marker reaches the lay-by exactly at {aside}
  let mx: number, my: number;
  const [lxp, lyp] = stad(A.cx, A.cy, ULAY);
  const park = [A.cx, A.cy + R + 60];
  if (f < as) [mx, my] = stad(A.cx, A.cy, ULAY + (f - as) / 90);
  else if (f < as + 12) { const t = (f - as) / 12; mx = lerp(lxp, park[0], t); my = lerp(lyp, park[1], t); }
  else if (f < as + 66) [mx, my] = park;
  else if (f < as + 76) { const t = (f - as - 66) / 10; mx = lerp(park[0], lxp, t); my = lerp(park[1], lyp, t); }
  else [mx, my] = stad(A.cx, A.cy, ULAY + (f - as - 76) / 90);
  const oT = (f - as - 12) / 44;
  const [ox, oy] = stad(A.cx, A.cy, ULAY - 0.02 + clamp01(oT));
  const oO = oT > 0 && oT < 1.25 ? 1 - clamp01((oT - 1) * 4) : 0;
  const bo = ez(S, 'every', 18);
  const [bx, by] = stad(B.cx, B.cy, (f - S.at('every')) / 40);
  const bar = ez(S, 'never', 14);
  const spur = {x1: B.cx - LS / 2 - R - 150, x2: B.cx - LS / 2 - R, y: B.cy};
  return (
    <>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <Track cx={A.cx} cy={A.cy} layby label="a task that runs forever" />
        {oO > 0 ? <Dot x={ox - (oT > 1 ? (oT - 1) * 200 : 0)} y={oy + (oT > 1 ? (oT - 1) * 120 : 0)} c={Y.orange} o={oO} /> : null}
        <Dot x={mx} y={my} c={Y.mint} />
        {bo > 0 ? (
          <g opacity={bo}>
            <line x1={spur.x1} y1={spur.y} x2={spur.x2} y2={spur.y} stroke="#3a4352" strokeWidth={40} strokeLinecap="round" />
            <Track cx={B.cx} cy={B.cy} label="the same loop, no await" />
            <Dot x={spur.x1 + 20} y={spur.y} c={Y.mint} o={0.85} />
            <Dot x={spur.x1 + 62} y={spur.y} c={Y.mint} o={0.85} />
            <Dot x={bx} y={by} c={Y.mint} />
            {/* the barrier: a red arm swinging down across the entrance */}
            <g transform={`translate(${spur.x2 - 40} ${spur.y - 34}) rotate(${lerp(-90, 0, bar)})`} opacity={S.on('never') ? 1 : 0}>
              <rect x={-6} y={-8} width={86} height={16} rx={6} fill={SER.err} stroke="#0d1117" strokeWidth={2} />
              <rect x={18} y={-8} width={14} height={16} fill="#f4f1e8" />
              <rect x={50} y={-8} width={14} height={16} fill="#f4f1e8" />
            </g>
            {S.on('never') ? <circle cx={spur.x2 - 40} cy={spur.y - 34} r={8} fill="#5b6270" /> : null}
          </g>
        ) : null}
      </svg>
      {S.on('never') ? <div style={{position: 'absolute', left: spur.x1 - 60, top: spur.y + 140, width: 520, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: SER.err, opacity: ez(S, 'never', 12, 8)}}>nothing else at this level gets in</div> : null}
      <Illus x={100} y={150} />
      <Facts x={170} y={690} w={1580} s={29} gap={14} items={[
        {at: 'aside', t: <><D t="async">may wait at an <M>await</M>; other work runs meanwhile</D></>},
        {at: 'contract', t: <D t="hardware task" c={Y.orange}>must run to completion and return</D>, c: Y.orange},
        {at: 'forever', t: <D t="software task" c={Y.mint}>may run forever, if every loop passes an <M>await</M></D>},
      ]} />
    </>
  );
};
