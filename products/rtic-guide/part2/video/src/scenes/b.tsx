// Chapter 2: The app attribute (S0201, S0202, S0203, S0204).
import React from 'react';
import {C, FONT, MONO, PRIO, useS, Svg, rgba, rnd} from '../kit';
import {H, SERIF, Illus, Lab, Note, M, Sheet, CodePanel, HouseView, HG, HB, room, wirePts, BellBoard, winBox, boardW, boardH, Chair, Porter, Figure, clamp01, lerp} from '../motifs';
import {V, L} from '../values';

// ================================================================ S0201 One attribute on one module: gatepost and bricked-up side door
const PLATE_TXT = /device = \w+/.exec(L.app_attr)![0];
export const S0201: React.FC = () => {
  const S = useS();
  const typed = S.lin('plate', 30, 8);
  const pull = S.ease('module', 30);
  const fan = S.on('sheaf') ? Math.sin(Math.PI * clamp01((S.f - S.at('sheaf')) / 50)) : 0;
  const gate = S.ease('brick', 24, 30);
  const sc = lerp(1, 0.8, pull);
  // the frame grows from the listing's panel to enclose the whole house
  const fr = {x: lerp(120, 150, pull), y: lerp(150, 120, pull), w: lerp(860, 1620, pull), h: lerp(96, 840, pull)};
  return (
    <>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${sc}) translateY(${pull * 70}px)`, transformOrigin: '960px 640px'}}>
        <Sheet x={160} y={320} w={1600} h={620} o={S.lin('plate', 10)} />
        <Svg>
          <g opacity={S.lin('plate', 10)}>
            <line x1={180} y1={880} x2={1740} y2={880} stroke={H.ink} strokeWidth={2} />
            {/* gatepost (stone) and its cast-iron plate */}
            <rect x={300} y={480} width={110} height={400} fill="#5f5a52" stroke={H.ink} strokeWidth={2} />
            {[0, 1, 2, 3, 4, 5, 6].map(i => <line key={i} x1={300} y1={530 + i * 50} x2={410} y2={530 + i * 50} stroke="#4a463f" strokeWidth={2} />)}
            <rect x={286} y={462} width={138} height={24} fill="#6f6a62" stroke={H.ink} strokeWidth={2} />
            <rect x={690} y={560} width={60} height={320} fill="#5f5a52" stroke={H.ink} strokeWidth={2} />
            {/* the gate between the posts: two leaves of iron railings that swing open */}
            {[0, 1].map(side => {
              const x0 = side ? 690 : 410, wdt = 140;
              return <g key={side} transform={`translate(${x0},0) scale(${side ? -(1 - 0.75 * gate) : 1 - 0.75 * gate},1)`}>
                {Array.from({length: 7}, (_, i) => <line key={i} x1={10 + i * 20} y1={640} x2={10 + i * 20} y2={870} stroke="#a9b1ba" strokeWidth={5} />)}
                <line x1={0} y1={660} x2={wdt} y2={660} stroke="#a9b1ba" strokeWidth={6} /><line x1={0} y1={850} x2={wdt} y2={850} stroke="#a9b1ba" strokeWidth={6} />
              </g>;
            })}
            {/* the house front */}
            <rect x={840} y={470} width={800} height={410} fill="#3a271b" stroke={H.ink} strokeWidth={2.5} />
            <path d="M810,470 L1240,330 L1670,470 Z" fill="#2c1e15" stroke={H.ink} strokeWidth={2.5} />
            {[900, 1060, 1380, 1520].map((x, i) => <rect key={i} x={x} y={520} width={90} height={110} fill={rgba('#ffd98a', 0.22)} stroke={H.ink} strokeWidth={2} />)}
            <rect x={1190} y={720} width={100} height={160} fill="#24170f" stroke={H.ink} strokeWidth={2.5} />
            {/* the side door painted #[entry], bricked up course by course */}
            <rect x={1500} y={740} width={90} height={140} fill="#6b4a2e" stroke={H.ink} strokeWidth={2} />
            <text x={1545} y={800} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={17} fill={H.enamel}>#[entry]</text>
            {[0, 1, 2, 3].map(r => {
              const p = S.ease('brick', 8, r * 6);
              if (p <= 0) return null;
              const y = 880 - (r + 1) * 35;
              return <g key={r} opacity={p} transform={`translate(0,${(1 - p) * -14})`}>
                {[0, 1, 2].map(b => <rect key={b} x={1500 + (r % 2 ? -15 : 0) + b * 36} y={y} width={36} height={35} fill="#8a4a32" stroke="#4a2416" strokeWidth={2} />)}
                {r % 2 ? <rect x={1575} y={y} width={15} height={35} fill="#8a4a32" stroke="#4a2416" strokeWidth={2} /> : null}
              </g>;
            })}
            {/* register drawings fanning out of the plate and back */}
            {fan > 0 ? [0, 1, 2, 3].map(i => (
              <g key={i} transform={`translate(360,620) rotate(${(-40 + i * 22) * fan}) translate(0,${-150 * fan})`} opacity={fan}>
                <rect x={-80} y={-26} width={160} height={52} fill="#e8dec6" stroke="#6b5a44" strokeWidth={2} />
                {Array.from({length: 8}, (_, b) => <rect key={b} x={-74 + b * 18.5} y={-6} width={16} height={22} fill="none" stroke="#6b5a44" strokeWidth={1.5} />)}
                <rect x={-74} y={-20} width={70} height={8} fill="#6b5a44" opacity={0.6} />
              </g>)) : null}
          </g>
        </Svg>
        {/* the cast-iron plate on the gatepost */}
        <div style={{position: 'absolute', left: 190, top: 575, width: 340, height: 66, borderRadius: 6, background: 'linear-gradient(180deg, #2c3037, #1c1f24)', border: '3px solid #3c4249', boxShadow: '0 6px 14px rgba(0,0,0,0.6)', opacity: S.lin('plate', 10),
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 30, color: '#d8dde3', letterSpacing: 1}}>{PLATE_TXT.slice(0, Math.round(PLATE_TXT.length * typed))}</div>
        <Lab x={190} y={652} s={21} c={H.ink} serif w={340} o={S.lin('plate', 12, 30)} style={{textAlign: 'center', background: rgba(H.panel, 0.9), borderRadius: 6, padding: '4px 6px'}}>a peripheral access crate: one type per register</Lab>
        {S.on('module') ? <div style={{position: 'absolute', left: 1192, top: 680 - (1 - S.sp('module', 14)) * 40, opacity: S.lin('module', 10, 14), fontFamily: MONO, fontSize: 22, fontWeight: 700, color: H.enamelInk, background: `linear-gradient(180deg, ${H.brassL}, ${H.brass})`, borderRadius: 4, padding: '2px 12px'}}>#[app]</div> : null}
      </div>
      {/* the code panel; on "The module is the program" its frame grows round the house */}
      {S.on('module') ? <div style={{position: 'absolute', left: fr.x, top: fr.y, width: fr.w, height: fr.h, borderRadius: 12, border: `1.5px solid ${C.line}`}}>
        <div style={{position: 'absolute', inset: 8, borderRadius: 7, border: `1px solid ${rgba(H.brass, 0.55)}`}} />
      </div> : null}
      <CodePanel x={120} y={150} w={860} s={32} code={L.app_attr} o={S.lin('plate', 10) * (1 - 0 * pull)} mark={[{at: 'plate', line: 1, from: L.app_attr.indexOf('device'), len: PLATE_TXT.length}]} />
      <Note x={1040} y={142} at="plate" d={20} w={820} s={28}><M>device</M> = a peripheral access crate (PAC), generated by <M>svd2rust</M></Note>
      <Note x={1040} y={226} at="brick" w={820} s={28}>replaces <M>cortex_m_rt::entry</M></Note>
      <Illus at="plate" />
    </>
  );
};

// ================================================================ S0202 What the module declares: the elevation furnished
export const H2 = {ox: 330, oy: 300, k: 0.9};
const HW_ROOMS = [{f: 0, slot: 0}, {f: 1, slot: 0}];
const SW_ROOMS = [{f: 1, slot: 1}, {f: 1, slot: 2}];
const Chest: React.FC<{x: number; y: number; label: string; o: number}> = ({x, y, label, o}) => (
  <g transform={`translate(${x},${y})`} opacity={o}>
    <rect x={-30} y={-22} width={60} height={34} rx={4} fill="#6b4a2e" stroke={H.brass} strokeWidth={2.5} />
    <path d="M-30,-22 Q0,-40 30,-22" fill="#7d5835" stroke={H.brass} strokeWidth={2.5} />
    <text x={0} y={34} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={700} fill={H.brassL}>{label}</text>
  </g>
);
export const FurnishedHouse: React.FC<{lit: {init: number; hw: number; sw: number; idle: number}; draw?: number; prioO?: number; chest?: number; porter?: boolean; id: string; ox?: number; oy?: number; k?: number; under?: React.ReactNode; children?: React.ReactNode}> =
  ({lit, draw = 1, prioO = 1, chest = 1, porter, id, ox = H2.ox, oy = H2.oy, k = H2.k, under, children}) => {
    const mr = room(2, 0);
    const swLane = 2;
    const swRun = HG.floors[3] - 8 - swLane * 8;
    const s1 = room(1, 1);
    const chestPos = (to: {x: number; y: number; w: number; h: number}) => ({x: lerp(mr.x + mr.w / 2, to.x + to.w - 50, chest), y: lerp(mr.y + mr.h - 20, to.y + to.h - 42, chest) - Math.sin(Math.PI * chest) * 60});
    const c1 = chestPos(room(0, 0)), c2 = chestPos(room(1, 1));
    const cel = room(3, 0, 3);
    return (
      <HouseView ox={ox} oy={oy} k={k} draw={draw} prioO={prioO} id={id} under={under}
        rooms={[
          {f: 0, slot: 1}, {f: 0, slot: 2},
          {f: 2, slot: 0, label: 'init', mono: true, lit: lit.init, c: H.brass, labelO: lit.init},
          ...HW_ROOMS.map(r => ({...r, label: 'hardware', dx: r.f === 0 ? -34 : 0, lit: lit.hw, c: H.hw, labelO: lit.hw})),
          ...SW_ROOMS.map(r => ({...r, label: 'software', dx: r.slot === 1 ? -34 : 0, lit: lit.sw, c: H.sw, labelO: lit.sw})),
          {f: 3, slot: 0, span: 3, lit: lit.idle, c: H.idle},
        ]}
        wires={[
          ...HW_ROOMS.map((r, i) => ({pts: wirePts(r.f, r.slot, i, i), p: lit.hw})),
          {pts: wirePts(1, 2, 2, swLane), p: lit.sw, c: H.sw},
          {pts: [[s1.x + s1.w - 16, s1.y + s1.h], [s1.x + s1.w - 16, swRun]], p: lit.sw, c: H.sw},
        ]}
        board={{wins: [0, 1, 2].map(i => ({name: '', hideName: true, tint: i === 2 ? H.sw : i < 2 ? H.hw : undefined, tintP: i === 2 ? lit.sw : lit.hw}))}}>
        {lit.sw > 0 ? <text x={HG.w - 20} y={swRun - 10} textAnchor="end" fontFamily={SERIF} fontWeight={700} fontSize={24} fill={H.sw} opacity={lit.sw}>dispatcher</text> : null}
        {lit.init > 0 && chest > 0 ? <><Chest {...c1} label="local" o={lit.init} /><Chest {...c2} label="shared" o={lit.init} /></> : null}
        {lit.idle > 0 ? <g opacity={lit.idle}>
          <Chair x={cel.x + cel.w / 2} y={cel.y + cel.h - 30} k={0.42} />
          {porter ? <Porter x={cel.x + cel.w / 2} y={cel.y + cel.h - 30} k={0.42} headDrop={1} /> : null}
          <text x={cel.x + cel.w / 2 + 70} y={cel.y + 44} fontFamily={MONO} fontWeight={700} fontSize={26} fill="#f0ebe0">idle</text>
        </g> : null}
        {children}
      </HouseView>
    );
  };
export const S0202: React.FC = () => {
  const S = useS();
  void HB;
  return (
    <>
      <Sheet x={90} y={140} w={1220} h={800} o={S.lin('floors', 10)} />
      <Svg>
        <FurnishedHouse id="s22" draw={S.ease('floors', 40)} prioO={S.lin('floors', 14, 20)} chest={S.ease('init', 34, 16)}
          lit={{init: S.ease('init', 14), hw: S.ease('hw', 24), sw: S.ease('sw', 24), idle: S.ease('idle', 16)}} />
      </Svg>
      <Note x={1350} y={200} at="floors" d={10} w={520} s={28}>resources: <M>#[local]</M>, <M>#[shared]</M></Note>
      <Note x={1350} y={320} at="init" w={520} s={28}><M>init</M>: runs first, returns the resources</Note>
      <Note x={1350} y={440} at="hw" w={520} s={28}>hardware tasks: bound to interrupts</Note>
      <Note x={1350} y={560} at="sw" w={520} s={28}>software tasks: run by an async executor per priority</Note>
      <Note x={1350} y={680} at="idle" w={520} s={28}><M>idle</M>: lowest priority, background or sleep</Note>
      <Illus at="floors" />
    </>
  );
};

// ================================================================ S0203 What the build guarantees: engraved into the header rail
const RAIL = {x: 140, y: 160, w: 1640, h: 330};
const GUAR = [{cue: 'g1', t: 'no data races'}, {cue: 'g2', t: 'no deadlocks'}, {cue: 'g3', t: 'one shared stack'}];
export const S0203: React.FC = () => {
  const S = useS();
  const colH = S.ease('zero', 40);
  const lvl = S.lin('zero', 14, 40);
  return (
    <>
      <div style={{position: 'absolute', left: RAIL.x, top: RAIL.y, width: RAIL.w, height: RAIL.h, borderRadius: 14, opacity: S.lin('rail', 12),
        background: `linear-gradient(180deg, ${H.brassL} 0%, ${H.brass} 45%, #9c7a32 100%)`, border: '3px solid #7a5c22', boxShadow: '0 24px 50px rgba(0,0,0,0.6), inset 0 2px 0 rgba(255,255,255,0.4)'}}>
        {[24, RAIL.w - 44].map((x, i) => [24, RAIL.h - 44].map((y, j) => <div key={`${i}${j}`} style={{position: 'absolute', left: x, top: y, width: 20, height: 20, borderRadius: 10, background: '#7a5c22', boxShadow: 'inset 0 2px 2px rgba(0,0,0,0.5)'}} />))}
      </div>
      <div style={{position: 'absolute', left: RAIL.x, top: RAIL.y + RAIL.h, width: RAIL.w, height: 70, background: `linear-gradient(180deg, ${H.mahogany2}, ${H.mahogany})`, opacity: S.lin('rail', 12), borderRadius: '0 0 10px 10px'}} />
      {GUAR.map((g, i) => {
        const p = S.lin(g.cue, 26);
        const y = RAIL.y + 40 + i * 92;
        return (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: RAIL.x + 120, top: y, height: 86, width: 1400 * p, overflow: 'hidden', whiteSpace: 'nowrap', fontFamily: SERIF, fontSize: 68, fontWeight: 700, lineHeight: '86px',
              color: '#4a3510', textShadow: '0 2px 0 rgba(255,240,200,0.55), 0 -1px 0 rgba(0,0,0,0.35)'}}>{g.t}</div>
            <Svg>
              {S.on(g.cue) ? Array.from({length: 26}, (_, k) => {
                const t0 = S.at(g.cue) + (k / 26) * 26;
                const age = S.f - t0;
                if (age < 0 || age > 40) return null;
                const x0 = RAIL.x + 120 + (k / 26) * g.t.length * 34;
                return <circle key={k} cx={x0 + rnd(`${i}x${k}`) * 20 - 10 + age * (rnd(`${i}v${k}`) - 0.5) * 2} cy={y + 80 + age * age * 0.18} r={2 + rnd(`${i}r${k}`) * 2} fill={H.brassL} opacity={1 - age / 40} />;
              }) : null}
            </Svg>
          </React.Fragment>
        );
      })}
      <Note x={RAIL.x} y={620} at="sched" w={1120} s={30}>scheduling: hardware tasks by the interrupt controller, software tasks by generated executors</Note>
      {S.on('zero') ? <>
        <Svg>
          {[0, 1].map(i => <rect key={i} x={1400 + i * 200} y={920 - 260 * colH} width={120} height={260 * colH} rx={6} fill={i ? H.sw : H.hw} opacity={0.85} />)}
          {lvl > 0 ? <line x1={1380} y1={660} x2={1380 + 180 * 1.2 * lvl + 0.01} y2={660} stroke={H.brassL} strokeWidth={4} strokeDasharray="10 6" /> : null}
        </Svg>
        <Lab x={1460} y={930} s={24} c={C.dim} center w={0} style={{left: 1380, width: 160, textAlign: 'center'}}>written by hand</Lab>
        <Lab x={1660} y={930} s={24} c={C.dim} style={{left: 1580, width: 160, textAlign: 'center'}}>generated</Lab>
        <Lab x={1400} y={600} s={32} c={H.brassL} wt={800} o={lvl}>zero cost</Lab>
      </> : null}
      <Illus at="rail" />
    </>
  );
};

// ================================================================ S0204 Priority: the tray set down on the hall table
const BB = {x: 1080, y: 170, k: 0.8};
const wx = (i: number) => BB.x + winBox(i).cx * BB.k;
const FLOOR = 880, TABLE = 700;
export const S0204: React.FC = () => {
  const S = useS();
  const W0 = S.at('walk'), P = S.at('pre'), R = S.at('resume'), O = S.at('omit');
  const f = S.f;
  const seg = (a: number, b: number) => clamp01((f - a) / Math.max(1, b - a));
  // the servant's path: toward window 1, tray down at the table, hurry to window 2 and back, then on to window 1
  let x = lerp(110, TABLE - 60, seg(W0, P));
  const D = R - P;
  if (f >= P) x = lerp(TABLE - 60, wx(1) - 40, seg(P + 0.08 * D, P + 0.42 * D));
  if (f >= P + 0.55 * D) x = lerp(wx(1) - 40, TABLE - 60, seg(P + 0.55 * D, P + 0.95 * D));
  if (f >= R) x = lerp(TABLE - 60, wx(0) - 40, seg(R + 6, R + 0.8 * (O - R)));
  const moving = (f > W0 && f < P) || (f > P + 0.08 * D && f < P + 0.95 * D && !(f > P + 0.42 * D && f < P + 0.55 * D)) || (f > R + 6 && f < R + 0.8 * (O - R));
  const flip = f >= P + 0.42 * D && f < R;
  const trayDown = f >= P + 4 && f < R + 4;
  const fl2 = S.on('pre') ? clamp01((f - P) / 6) * (1 - seg(P + 0.42 * D, P + 0.48 * D)) : 0;
  const ring2 = S.on('pre') && f < P + 24 ? Math.sin((f - P) * 1.3) * 18 * (1 - (f - P) / 24) : 0;
  const fl1 = 1 - seg(R + 0.8 * (O - R), R + 0.8 * (O - R) + 6);
  const pinDrop = (d: number) => S.on('omit', d) ? -220 * (1 - S.sp('omit', d, {damping: 11})) : -1000;
  // the third pin: drops toward a hardware window, bounces out
  const bt = S.on('bounce') ? (f - S.at('bounce')) : -1;
  const bY = bt < 0 ? -1000 : bt < 10 ? lerp(-220, -10, bt / 10) : -10 - (bt - 10) * 9 + 0.6 * (bt - 10) ** 2;
  const bX = bt < 10 ? 0 : (bt - 10) * 5;
  const wins = [
    {name: '1', prio: 1, flag: fl1},
    {name: '2', prio: 2, flag: fl2, ring: ring2},
    {name: '', prio: V.priority.software, pinY: pinDrop(0), hidePin: !S.on('omit')},
    {name: '', prio: V.priority.hardware, pinY: pinDrop(10), hidePin: !S.on('omit', 10)},
    {name: '', prio: 0, pinY: bY, hidePin: bt < 0 || bt > 60, pinR: bt > 10 ? (bt - 10) * 9 : 0, pinColor: PRIO[0]},
  ];
  const bw = boardW(5) * BB.k;
  void bw;
  return (
    <>
      <Sheet x={60} y={130} w={1800} h={850} r={6} o={S.lin('walk', 10)} />
      <div style={{position: 'absolute', left: 60, top: FLOOR, width: 1800, height: 100, background: 'repeating-linear-gradient(90deg, #2c2118 0 120px, #261c14 120px 240px)', borderTop: `3px solid ${H.inkDim}`, opacity: S.lin('walk', 10)}} />
      <Svg>
        <g opacity={S.lin('walk', 10)}>
          <BellBoard x={BB.x} y={BB.y} k={BB.k} wins={wins} id="s24" />
          {/* hall table */}
          <rect x={TABLE - 70} y={FLOOR - 120} width={140} height={14} rx={3} fill="#7d5835" stroke="#3a2616" strokeWidth={2} />
          <rect x={TABLE - 60} y={FLOOR - 106} width={10} height={106} fill="#4a321e" /><rect x={TABLE + 50} y={FLOOR - 106} width={10} height={106} fill="#4a321e" />
          {trayDown ? <g transform={`translate(${TABLE - 62},${FLOOR - 122 + 118})`}>
            <ellipse cx={62} cy={-118} rx={34} ry={7} fill={H.brass} stroke="#7a5c22" strokeWidth={2} /><rect x={50} y={-140} width={14} height={20} rx={3} fill={H.enamel} /><rect x={68} y={-134} width={10} height={14} rx={2} fill={H.enamel} />
          </g> : null}
          <Figure x={x} y={FLOOR} k={1.15} c={H.hw} walk={moving ? (f - W0) / 16 : 0} tray={!trayDown} flip={flip} />
        </g>
      </Svg>
      {['software', 'hardware', 'hardware'].map((t, i) => <Lab key={i} x={wx(i + 2) - 70} y={BB.y + boardH * BB.k + 10} w={140} s={20} c={H.ink} serif o={S.lin('omit', 12, i * 10)} style={{textAlign: 'center'}}>{t}</Lab>)}
      {S.on('bounce', 10) ? <Lab x={wx(4) - 90} y={BB.y + boardH * BB.k + 44} w={180} s={24} c={C.red} wt={800} o={S.lin('bounce', 8, 14)} style={{textAlign: 'center'}}>build error</Lab> : null}
      <Note x={120} y={170} at="walk" d={10} w={880} s={30}><M>priority = N</M></Note>
      <Note x={120} y={235} at="walk" d={60} w={880} s={30}>higher number = more urgent</Note>
      <Note x={120} y={300} at="omit" w={880} s={30}>omitted: software task → {V.priority.software}, hardware task → {V.priority.hardware} ({V.priority.software} not allowed)</Note>
      <Note x={120} y={410} at="idle" w={880} s={30}><M>idle</M>: always {V.priority.idle}</Note>
      <Illus at="walk" />
    </>
  );
};
void FONT; void boardH;
