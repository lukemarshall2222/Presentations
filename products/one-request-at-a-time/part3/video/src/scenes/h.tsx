// The shop scenes of the first chapters: S0002 (title), S0101 (the pool in one picture) and S0301 (a Drop for the pool).
import React from 'react';
import {C, FONT, H, Svg, useS, rgba} from '../kit';
import {RustCard, LH} from '../rustkit';
import {Illus, Lab} from '../motifs';
import {RoomClip, WC, MAINC, lerp, cl01, smooth, wob, mono, dk} from '../world';
import {ShopFront, Shop, Sign, Bell, Person, BELL_SPOT, BELL_GRIP, shopLayout, CUSTOMER, MAIN_C, FRONT} from '../shop';
import {POOL_STRUCT, DROP_STUB, MAIN_TAKE2} from '../code';

type K = string | number;

// ------------------------------------------------------------------ S0002 Title
// The shop at dusk. The sign hanging in its window turns over on its string; its back carries the title.
export const S0002: React.FC = () => {
  const S = useS();
  const s = 0.82, fx = (1920 - FRONT.w * s) / 2, fy = 960;
  const turn = S.ease('title', 22);
  const swing = wob(S.f - S.at('title', 22), 46, 0.45) * 7;
  const subO = S.ease('sub', 14);
  const back = (
    <g>
      <text x={0} y={-6} textAnchor="middle" fontFamily={FONT} fontSize={84} fontWeight={800} fill="#2a2420">When to Let Go</text>
      <text x={0} y={56} textAnchor="middle" fontFamily={FONT} fontSize={34} fontWeight={600} fill="#6a5a46" opacity={subO}>shutting down a thread pool cleanly</text>
    </g>
  );
  return (<>
    <Svg>
      <defs>
        <clipPath id="titleframe"><rect x={60} y={180} width={1800} height={820} rx={20} /></clipPath>
        <linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1c2236" /><stop offset="0.7" stopColor="#3b3550" /><stop offset="1" stopColor="#5a4458" /></linearGradient>
      </defs>
      <g clipPath="url(#titleframe)">
        <rect x={60} y={180} width={1800} height={820} fill="url(#dusk)" />
        <ShopFront x={fx} y={fy} s={s} light={0.5} glow={0.75} sign={null} pole={S.f / 90}
          inside={<Shop x={80} y={-150} s={0.56} w={1800} chairs={4} lamps={[1, 1, 1, 1]} light={0.85} door={false} bell />}>
          <Sign x={FRONT.win.x + FRONT.win.w / 2} y={FRONT.win.y + 40} w={860} h={250} string={56} turn={turn} swing={swing} front="OPEN" back={back} />
        </ShopFront>
      </g>
      <rect x={60} y={180} width={1800} height={820} rx={20} fill="none" stroke={rgba(C.slate, 0.35)} strokeWidth={2} />
    </Svg>
  </>);
};

// ------------------------------------------------------------------ S0101 The pool in one picture
// The diagram builds left to right as it's named; under it, the shop. On "only one at a time" barber 0 picks
// up the bell and the other three wait; on "take a job, run it, take the next" each worker gains a circular arrow.
const BoxN: React.FC<{x: number; y: number; w: number; h?: number; t: React.ReactNode; c: string; o?: number; s?: number}> = ({x, y, w, h = 64, t, c, o = 1, s = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, transform: `scale(${s})`, transformOrigin: '0 50%', borderRadius: 14, background: '#1f232b', border: `2.5px solid ${rgba(c, 0.8)}`, boxShadow: '0 12px 30px rgba(0,0,0,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontSize: 24, fontWeight: 700, color: C.text, whiteSpace: 'pre'}}>{t}</div>
);
const SH = {x: 60, y: 934, s: 0.55, w: 1860};
const STN = [980, 1210, 1440, 1670];
const shp = (lx: number, ly: number): [number, number] => [SH.x + lx * SH.s, SH.y + ly * SH.s];
export const S0101: React.FC = () => {
  const S = useS();
  const L = shopLayout(4, {stations: STN});
  const ap = (k: K, d = 0) => ({o: cl01(S.sp(k, d) * 1.6), s: 0.85 + 0.15 * S.sp(k, d)});
  const ex = ap('exec'), sd = ap('send'), ar = ap('shared');
  // the job: boxed on "box", sent on "send", reaches the shared receiver on "shared"
  const jobO = S.ease('box', 10) * (1 - S.ease('arc', 10));
  const jx = S.f < S.at('send') ? lerp(470, 540, S.ease('box', 16)) : S.f < S.at('shared') ? lerp(540, 940, smooth(S.lin('send', 50, 10))) : lerp(940, 1000, S.ease('shared', 16));
  // the bell: on the bench until "one", then in barber 0's raised hand
  const pick = smooth(S.lin('one', 20, 4));
  const b0: [number, number] = [830, 0];
  const benchBell: [number, number] = [L.bench + BELL_SPOT[0] + 150, BELL_SPOT[1]];
  const handUp: [number, number] = [b0[0] - 70, -330];
  const bellAt: [number, number] = [lerp(benchBell[0], handUp[0], pick), lerp(benchBell[1], handUp[1] - BELL_GRIP[1], pick)];
  const loops = (i: number) => S.ease('take', 12, i * 6);
  const ARC = {x: 1020, y: 270, w: 452, h: 100};
  const WY = (i: number) => 206 + i * 60;
  const arcSpan = (from: number, to: number, c: string, k: K) => S.on(k) ? <div style={{position: 'absolute', left: ARC.x + 46 + from * 14.4 - 3, top: ARC.y + 30, width: (to - from) * 14.4 * S.ease(k, 10) + 6, height: 40, borderRadius: 6, background: rgba(c, 0.25)}} /> : null;
  return (<>
    <H at="here" color={C.blue}>The pool in one picture</H>
    {/* the struct, with dashed links to the diagram */}
    <RustCard x={1140} y={540} s={22} code={POOL_STRUCT} at="here" border={C.blue}
      hl={[{line: 2, at: 'send', d: 10, color: C.gold, from: 4, to: 30}, {line: 1, at: 'shared', d: 20, color: C.teal, from: 4, to: 24}]} />
    <Svg>
      {/* arrows between the nodes */}
      {S.on('exec') ? <path d="M196,322 L228,322" stroke={MAINC} strokeWidth={4} opacity={ex.o} markerEnd="" /> : null}
      {S.on('send') ? <path d="M534,322 L586,322" stroke="#8a93a6" strokeWidth={4} opacity={sd.o} /> : null}
      {/* the channel: a tube from the sender to the shared receiver */}
      {S.on('send', 8) ? <g opacity={S.ease('send', 12, 8)}>
        <rect x={812} y={302} width={210} height={40} rx={20} fill="#000" opacity={0.3} transform="translate(4,6)" />
        <rect x={812} y={302} width={210} height={40} rx={20} fill="#262b35" stroke="#59606f" strokeWidth={3} />
        <rect x={822} y={308} width={190} height={8} rx={4} fill="#fff" opacity={0.07} />
        <text x={917} y={384} textAnchor="middle" fontFamily={FONT} fontSize={22} fontWeight={700} fill={C.dim}>channel</text>
      </g> : null}
      {/* links: the Arc to each worker */}
      {S.on('shared', 12) ? [0, 1, 2, 3].map(i => <path key={i} d={`M${ARC.x + ARC.w},${ARC.y + ARC.h / 2} C${ARC.x + ARC.w + 30},${ARC.y + ARC.h / 2} 1488,${WY(i) + 24} 1518,${WY(i) + 24}`} fill="none" stroke={S.on('arc') ? C.gold : '#59606f'} strokeWidth={S.on('arc') ? 4 : 3} opacity={S.ease('shared', 12, 12 + i * 4)} />) : null}
      {/* struct links */}
      {S.on('send', 20) ? <path d="M1250,540 C1250,470 700,480 700,358" fill="none" stroke={C.gold} strokeWidth={3} strokeDasharray="8 8" opacity={0.7 * S.ease('send', 12, 20)} /> : null}
      {S.on('shared', 30) ? <path d={`M1560,540 C1560,490 1635,490 1635,${WY(3) + 52}`} fill="none" stroke={C.teal} strokeWidth={3} strokeDasharray="8 8" opacity={0.7 * S.ease('shared', 12, 30)} /> : null}
      {/* the shop */}
      <RoomClip x={SH.x} y={SH.y} s={SH.s} w={SH.w}>
        <Shop x={SH.x} y={SH.y} s={SH.s} w={SH.w} chairs={4} layout={{stations: STN}} lamps={[1, 1, 1, 1]} bell={false} hooks={false}
          benchItems={pick < 0.02 ? <Bell x={BELL_SPOT[0] + 150} y={BELL_SPOT[1]} /> : null}>
          {[1, 2, 3].map(i => <Person key={i} x={L.stations[i] + 115} y={0} c={WC[i]} view="side" flip hl={S.on('one', 10) ? [-60, -200] : undefined} hr={S.on('one', 10) ? [-40, -190] : undefined} />)}
          <Person x={b0[0]} y={0} c={WC[0]} view="side" flip hr={S.on('one') ? [bellAt[0] - b0[0], bellAt[1] + BELL_GRIP[1]] : undefined} />
          {pick >= 0.02 ? <Bell x={bellAt[0]} y={bellAt[1]} shine={0.3 * S.ease('one', 10, 10)} /> : null}
        </Shop>
      </RoomClip>
    </Svg>
    {/* the nodes */}
    {S.on('main') ? <div style={{position: 'absolute', left: 104, top: 276, width: 92, height: 92, borderRadius: 46, background: MAINC, opacity: S.ease('main', 12), transform: `scale(${0.8 + 0.2 * S.sp('main')})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontSize: 24, fontWeight: 800, color: '#14161b', boxShadow: '0 10px 24px rgba(0,0,0,0.45)'}}>main</div> : null}
    {S.on('exec') ? <BoxN x={232} y={290} w={300} t="pool.execute(…)" c={MAINC} o={ex.o} s={ex.s} /> : null}
    {S.on('send') ? <BoxN x={590} y={290} w={220} t="Sender<Job>" c={C.gold} o={sd.o} s={sd.s} /> : null}
    {S.on('shared') ? <>
      {arcSpan(0, 3, C.gold, 'arc')}
      {arcSpan(4, 9, C.red, 'one')}
      <BoxN x={ARC.x} y={ARC.y} w={ARC.w} h={ARC.h} t="Arc<Mutex<Receiver<Job>>>" c={C.teal} o={ar.o} s={ar.s} />
    </> : null}
    {[0, 1, 2, 3].map(i => S.on('shared', 10 + i * 5) ? <div key={i} style={{position: 'absolute', left: 1520, top: WY(i), width: 230, height: 48, opacity: S.ease('shared', 10, 10 + i * 5), borderRadius: 10, background: dk(WC[i], 0.55), border: `2px solid ${WC[i]}`, display: 'flex', alignItems: 'center', paddingLeft: 16, boxSizing: 'border-box', fontFamily: mono, fontSize: 24, fontWeight: 700, color: C.text}}>Worker {i}</div> : null)}
    <Svg>
      {[0, 1, 2, 3].map(i => loops(i) > 0 ? <g key={i} transform={`translate(1790,${WY(i) + 24}) rotate(${(S.f - S.at('take')) * 6 + i * 40})`} opacity={loops(i)}>
        <path d="M-15,-6 A16,16 0 1 1 -8,13" fill="none" stroke={WC[i]} strokeWidth={4} strokeLinecap="round" />
        <path d="M-8,13 l-9,-1 l5,-8 Z" fill={WC[i]} />
      </g> : null)}
      {/* the job, boxed and sent */}
      {jobO > 0 ? <g transform={`translate(${jx},322)`} opacity={jobO}>
        <rect x={-26} y={-18} width={52} height={36} rx={8} fill={C.gold} stroke={dk(C.gold, 0.45)} strokeWidth={3} />
        <text y={7} textAnchor="middle" fontFamily={mono} fontSize={18} fontWeight={800} fill="#2a1d05">Job</text>
      </g> : null}
    </Svg>
    {S.on('arc', 6) ? <Lab x={ARC.x} y={ARC.y + ARC.h + 14} s={22} c={C.gold} o={S.ease('arc', 10, 6) * (1 - S.ease('one', 8))}>Arc: all four can own it</Lab> : null}
    {S.on('one', 6) ? <Lab x={ARC.x} y={ARC.y + ARC.h + 14} s={22} c={C.red} o={S.ease('one', 10, 6)}>Mutex: one at a time</Lab> : null}
    {S.on('take', 10) ? <Lab x={ARC.x} y={ARC.y + ARC.h + 48} s={22} c={C.dim} o={S.ease('take', 12, 10)}>each worker: take a job, run it, take the next</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0301 A Drop for the pool
// The back room: four empty hooks, the owner with the list of four names; the pen rests on the first name.
// Two customers come in through the front, and a counter on the door clicks 1, 2 and locks.
const RX = 1000, RYf = 900, RS = 0.72, RW = 1180;
const rp = (lx: number, ly: number): [number, number] => [RX + lx * RS, RYf + ly * RS];
export const S0301: React.FC = () => {
  const S = useS();
  const L = shopLayout(1, {stations: []});
  const takeF = S.at('take');
  const walk = (i: number) => cl01((S.f - takeF - 4 - i * 34) / 40);
  const count = (walk(0) > 0.35 ? 1 : 0) + (walk(1) > 0.35 ? 1 : 0);
  const locked = S.on('stops');
  const openD = Math.max(...[0, 1].map(i => Math.sin(cl01((S.f - takeF - 4 - i * 34) / 26) * Math.PI))) * 0.75;
  const pen = S.ease('wait', 14);
  const [dpx, dpy] = rp(L.door, -110 - 520 - 70);
  const listX = 1612, listY = 592;
  const names = [0, 1, 2, 3];
  return (<>
    <H at="now" color={C.teal}>A Drop for the pool</H>
    <RustCard x={100} y={214} s={26} code={DROP_STUB} at="now" d={20} border={C.teal}
      hl={[{line: 0, at: 'drop', color: C.teal, from: 0, to: 25}]} />
    <Illus x={100} y={444} t="trimmed" o={S.ease('now', 10, 30)} />
    {S.on('join') ? <Lab x={600} y={236} s={26} c={MAINC} o={S.ease('join', 12)}>join waits for a thread to finish</Lab> : null}
    {S.on('itself') ? <Lab x={600} y={290} s={26} c={C.teal} o={S.ease('itself', 12)}>Drop runs by itself</Lab> : null}
    <RustCard x={100} y={520} s={22} code={MAIN_TAKE2} at="two" border={C.blue}
      hl={[{line: 0, at: 'take', color: C.gold, from: 32, to: 40}, {line: 0, at: 'stops', color: C.gold, from: 32, to: 40}, {line: 8, at: 'scope', color: C.blue, from: 0, to: 27}]} />
    {S.on('scope', 10) ? <Lab x={100} y={890} s={24} c={C.blue} o={S.ease('scope', 12, 10)}>end of main: the pool is dropped, and its drop runs</Lab> : null}
    <Svg>
      <RoomClip x={RX} y={RYf} s={RS} w={RW}>
        <Shop x={RX} y={RYf} s={RS} w={RW} chairs={1} layout={{stations: []}} lamps={[]} bench={false} hooks aprons={[0, 0, 0, 0]} open={openD} sign={{turn: 0}}>
          {/* the two customers, in through the front */}
          {[0, 1].map(i => { const w = walk(i); if (w <= 0) return null; return <Person key={i} x={lerp(L.door, L.door + 260 + i * 150, w)} y={-4} c={CUSTOMER} view="side" walk={w < 1 ? w * 14 : undefined} o={cl01(w * 4)} />; })}
          {/* the owner */}
          <Person x={820} y={0} c={MAIN_C} hl={[-46, -150]} hr={[40, -150]} />
        </Shop>
      </RoomClip>
      {/* the counter over the door */}
      {S.on('two') ? <g transform={`translate(${dpx},${dpy})`} opacity={S.ease('two', 12)}>
        <rect x={-58} y={-28} width={116} height={56} rx={10} fill="#000" opacity={0.35} transform="translate(4,6)" />
        <rect x={-58} y={-28} width={116} height={56} rx={10} fill="#14161b" stroke={locked ? C.red : '#59606f'} strokeWidth={3} />
        <text x={locked ? -16 : 0} y={14} textAnchor="middle" fontFamily={mono} fontSize={38} fontWeight={800} fill={C.gold}>{count}</text>
        {locked ? <g transform="translate(26,2)" opacity={S.ease('stops', 8)}><rect x={-12} y={-6} width={24} height={20} rx={3} fill={C.red} /><path d="M-7,-6 v-6 a7,7 0 0 1 14,0 v6" stroke={C.red} strokeWidth={4} fill="none" /></g> : null}
      </g> : null}
      {/* the list, held by the owner, and the pen */}
      <g transform={`translate(${listX},${listY}) rotate(-3)`} opacity={S.ease('now', 12, 20)}>
        <rect x={6} y={8} width={176} height={200} rx={6} fill="#000" opacity={0.35} />
        <rect x={0} y={0} width={176} height={200} rx={6} fill="#efe7d4" stroke="#8d8268" strokeWidth={3} />
        {names.map(i => <g key={i}>
          <circle cx={22} cy={38 + i * 44} r={8} fill={WC[i]} />
          <text x={38} y={46 + i * 44} fontFamily={mono} fontSize={24} fontWeight={700} fill={dk(WC[i], 0.5)}>worker {i}</text>
        </g>)}
        {pen > 0 ? <g transform={`translate(${180 - 14 * pen},${30})`} opacity={pen}>
          <path d="M0,0 L60,-46 L70,-36 L10,10 Z" fill="#2b3a55" stroke="#14161b" strokeWidth={2} />
          <path d="M0,0 L10,10 L-6,14 Z" fill={C.gold} />
        </g> : null}
      </g>
    </Svg>
    {S.on('wait', 10) ? <Lab x={listX + 30} y={listY + 212} s={22} c={MAINC} o={S.ease('wait', 12, 10)}>waiting on worker 0</Lab> : null}
    {S.on('told') ? <Lab x={rp(L.hooks[0], 0)[0]} y={rp(0, L.hooks[1] - 92)[1]} s={24} c={C.gold} center o={S.ease("told", 12)}>they must be told to stop</Lab> : null}
  </>);
};
