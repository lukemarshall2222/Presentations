// S4 queue-based locks (the high-board ladder) and S5 parking-lot locks (the lockers and the waiting terrace).
import React, {useMemo} from 'react';
import {C, FONT, MONO, rgba, useS, Sv, Tx, Lbl, L, CAP, LidoDefs, Water, Coping, Cap, CapTop, Sky, Draw, mix, cl01, sm, keys} from '../world';
import {Illus} from '../series';
import {HAND, rnd} from '../kit';
import {bakeWalk} from '../bakes';

const OFF = '#343a44';
const Lamp: React.FC<{x: number; y: number; on: number; c: string; r?: number}> = ({x, y, on, c, r = 12}) => <g>
  {on > 0 ? <circle cx={x} cy={y} r={r * 2.1} fill={rgba(c, 0.28 * on)} /> : null}
  <circle cx={x} cy={y} r={r} fill={on > 0.5 ? c : OFF} stroke="rgba(0,0,0,0.45)" strokeWidth={2} />
</g>;
const Arr: React.FC<{d: string; c: string; o?: number; w?: number; tip: [number, number, number]}> = ({d, c, o = 1, w = 4, tip}) => o <= 0 ? null : <g opacity={o}>
  <path d={d} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" />
  <polygon points="0,0 -16,-8 -16,8" fill={c} transform={`translate(${tip[0]},${tip[1]}) rotate(${tip[2]})`} />
</g>;

// ------------------------------------------------------------------ S0401 the high-board ladder (SVG)
const BOARD = {x0: 150, x1: 1000, y: 400};
const LAD = {a: 258, b: 298, top: 336, bot: 930};
const DS = 0.8;                         // divers' scale: 152 px from head to feet
const QX = 345, QH = [440, 610, 778];   // ladder divers: x, head y
const QC = [CAP.A, CAP.B, CAP.other];
const BX = 440, BY = BOARD.y - 152;      // the diver holding the lock
const ENT = {x: 1180, w: 420, h: 88, y: [420, 560, 700]};

export const S0401: React.FC = () => {
  const S = useS();
  const P = S.at('parking'), W = S.at('wake');
  // the diver on the board: tap, run, dive
  const run = sm(cl01((S.f - P - 14) / 14)), fly = cl01((S.f - P - 28) / 26);
  const bx = fly > 0 ? 930 + 70 * fly : mix(BX, 930, run);
  const by = fly > 0 ? BY + (-130 * fly + 840 * fly * fly) : BY;
  const brot = fly * 170;
  const gone = S.f >= P + 54;
  const splash = cl01((S.f - P - 54) / 24);
  // the first waiter climbs up
  const climb = cl01((S.f - W) / 24), step = sm(cl01((S.f - W - 24) / 12));
  const q0y = mix(QH[0], BY, sm(climb)), q0x = mix(QX, BX, step);
  const ptr = sm(cl01((S.f - W - 8) / 18));
  const ptrY = mix(QH[0], QH[1], ptr);
  const qlock = S.f >= W - 4 && S.f < W + 18 ? 1 : 0;
  const tap = cl01((S.f - P) / 10) * (1 - cl01((S.f - P - 22) / 8));
  const names = 1 - S.lin('queue', 15);
  const chain = S.lin('queue', 24, 10);
  const t = S.f;
  return <>
    <Sky glow={[30, 40]} />
    <Sv>
      <LidoDefs id="s401" />
      {/* deck and pool */}
      <rect x={80} y={930} width={1010} height={80} fill="url(#s401-conc)" />
      <Water id="s401" x={720} y={940} w={340} h={70} t={S.f} />
      <Coping x={690} y={926} w={30} h={18} /><Coping x={1060} y={926} w={30} h={18} />
      {splash > 0 && splash < 1 ? [0, 1, 2].map(i => <ellipse key={i} cx={1000} cy={944} rx={20 + 90 * cl01(splash * 1.2 - i * 0.15)} ry={8 + 14 * splash} fill="none" stroke="#ffffff" strokeWidth={4} opacity={(1 - splash) * 0.8} />) : null}
      {/* tower, board and rail */}
      <rect x={150} y={BOARD.y} width={100} height={530} fill="#8e897d" />
      <rect x={150} y={BOARD.y} width={20} height={530} fill="#a39e91" />
      <rect x={BOARD.x0} y={BOARD.y} width={BOARD.x1 - BOARD.x0} height={18} rx={4} fill="#e9e3d6" />
      <rect x={BOARD.x0} y={BOARD.y + 14} width={BOARD.x1 - BOARD.x0} height={4} fill="#b8b1a3" />
      {[170, 230].map(x => <rect key={x} x={x} y={300} width={8} height={BOARD.y - 300} fill={L.iron} />)}
      {/* the brass plate with its two lamps */}
      <rect x={88} y={192} width={236} height={112} rx={10} fill="#b8913e" stroke="#7d6125" strokeWidth={3} />
      <Lamp x={116} y={224} on={1} c={C.gold} />
      <Lamp x={116} y={274} on={qlock} c={C.teal} />
      <Tx x={138} y={233} s={24} w={700} a="start" c={L.ink}>locked</Tx>
      <Tx x={138} y={283} s={24} w={700} a="start" c={L.ink}>queue locked</Tx>
      {/* the ladder */}
      {[LAD.a, LAD.b].map(x => <rect key={x} x={x - 4} y={LAD.top} width={8} height={LAD.bot - LAD.top} fill="#c9d2d6" />)}
      {Array.from({length: 14}, (_, i) => LAD.bot - i * 42.5).filter(y => y > LAD.top + 10).map(y => <rect key={y} x={LAD.a} y={y - 3} width={LAD.b - LAD.a} height={6} fill="#c9d2d6" />)}
      {/* the plate's pointer to the first waiter */}
      <Arr o={S.lin('queue', 15)} c={C.gold} w={5} d={`M210,304 C210,${ptrY - 20} 240,${ptrY + 10} ${QX - 36},${ptrY + 10}`} tip={[QX - 36, ptrY + 10, 0]} />
      {/* lifeguard's chair and the empty clipboard */}
      <path d="M572,930 L592,700 M668,930 L648,700 M580,820 L660,820" stroke="#d9d2c2" strokeWidth={8} strokeLinecap="round" />
      <rect x={574} y={690} width={92} height={14} rx={5} fill="#d9d2c2" />
      <path d="M620,628 L620,690" stroke="#d9534f" strokeWidth={22} strokeLinecap="round" />
      <Cap x={620} y={604} c="#d9534f" s={0.9} body={false} />
      <rect x={540} y={742} width={160} height={120} rx={8} fill="#8a6a45" />
      <rect x={552} y={756} width={136} height={96} rx={3} fill="#f4f1ea" />
      <rect x={598} y={734} width={44} height={16} rx={4} fill="#9aa3b5" />
      {names > 0 ? QC.map((c, i) => <g key={i} opacity={names}><circle cx={572} cy={776 + i * 28} r={9} fill={c} /><line x1={590} x2={672} y1={776 + i * 28} y2={776 + i * 28} stroke="#8a8478" strokeWidth={4} /></g>) : null}
      <Tx x={716} y={812} s={28} w={700} f={HAND} a="start" c={C.dim}>operating system</Tx>
      {/* waiters on the ladder, each holding the shoulder of the one below */}
      {[0, 1].map(i => {
        const o = i === 0 ? 1 - cl01((S.f - W) / 8) : 1;
        const y0 = QH[i] + 26, y1 = QH[i + 1] + 22, m = (y0 + y1) / 2;
        return <g key={i} opacity={o}>
          <Draw d={`M${QX + 8},${y0} Q${QX + 64},${m} ${QX + 14},${y1}`} p={chain} c={QC[i]} w={8} />
          {chain > 0.95 ? <circle cx={QX + 14} cy={y1} r={7} fill={C.gold} /> : null}
          <Tx x={QX + 74} y={m + 8} s={26} w={700} f={HAND} c={C.gold} o={chain}>next</Tx>
        </g>;
      })}
      {QH.map((h, i) => i === 0 ? <Cap key={i} x={q0x} y={q0y} c={QC[0]} s={DS} flip={step < 0.5} arm={0.35} /> : <Cap key={i} x={QX} y={h} c={QC[i]} s={DS} flip arm={0.35} />)}
      {S.on('stacks') ? QH.map((h, i) => <rect key={i} x={LAD.a - 6} y={h + 152 - 6} width={LAD.b - LAD.a + 12} height={12} rx={6} fill="none" stroke={C.teal} strokeWidth={4} opacity={S.lin('stacks', 12, i * 6) * (i === 0 ? 1 - cl01((S.f - W) / 8) : 1)} />) : null}
      {/* the diver holding the lock */}
      {!gone ? <g transform={`rotate(${brot} ${bx} ${by + 76})`}><Cap x={bx} y={by} c={CAP.main} s={DS} arm={fly > 0 ? 1.4 : 0.2 - tap * 1.6} /></g> : null}
      {tap > 0 ? <path d={`M${BX - 20},${BY + 50} Q${QX - 60},${(BY + QH[0]) / 2} ${QX - 4},${QH[0] - 26}`} stroke={C.gold} strokeWidth={4} strokeDasharray="10 9" fill="none" opacity={tap} /> : null}
      {tap > 0 ? <circle cx={QX} cy={QH[0]} r={26 + 14 * tap} fill="none" stroke={C.gold} strokeWidth={4} opacity={tap} /> : null}
      <Tx x={BX + 60} y={BY + 30} a="start" s={28} w={700} f={HAND} c={C.dim} o={(1 - S.lin('parking', 10, 12)) * S.lin(0, 12, 10)}>holds the lock</Tx>
      <Tx x={QX + 150} y={QH[0] - 50} s={30} w={700} f={HAND} c={C.gold} o={S.lin('wake', 10, 6)}>unpark</Tx>
      <Tx x={QX + 120} y={330} s={26} w={700} f={HAND} c={C.teal} o={S.lin('stacks', 12) * (1 - S.lin('parking', 8))}>each on its own rung</Tx>

      {/* ---------------- the illustration: an AtomicPtr whose two low bits hold the state */}
      <g opacity={S.lin('queue', 15)}>
        <Tx x={1120} y={196} s={30} w={700} f={MONO} a="start" c={C.teal}>AtomicPtr</Tx>
        <rect x={1120} y={214} width={470} height={78} rx={8} fill={C.panel} stroke={C.line} strokeWidth={3} />
        <Tx x={1355} y={262} s={26} w={600} c={C.dim}>address of the first entry</Tx>
        {[0, 1].map(i => {
          const lit = S.lin('aligned', 12);
          const v = i === 0 ? (S.on('two') ? 1 : 0) : qlock;
          return <g key={i}>
            <rect x={1600 + i * 96} y={214} width={86} height={78} rx={8} fill={v ? rgba(i === 0 ? C.gold : C.teal, 0.3) : C.panel} stroke={lit > 0 ? C.gold : C.line} strokeWidth={3 + lit} />
            <Tx x={1643 + i * 96} y={268} s={40} w={800} f={MONO} c={v ? C.text : C.dim}>{v}</Tx>
          </g>;
        })}
        <g opacity={S.lin('two', 12)}>
          <path d="M1643,292 L1643,318 M1739,292 L1739,352" stroke={C.dim} strokeWidth={3} />
          <Tx x={1643} y={342} s={24} w={700} c={C.gold}>locked</Tx>
          <Tx x={1739} y={378} s={24} w={700} c={C.teal}>queue locked</Tx>
        </g>
        {S.on('aligned') && !S.on('two') ? <Tx x={1690} y={342} s={24} w={700} c={C.gold} o={S.lin('aligned', 12)}>always zero</Tx> : null}
      </g>
      {/* the entries */}
      {ENT.y.map((y, i) => {
        const o = S.lin('queue', 14, 16 + i * 8) * (i === 0 ? 1 - cl01((S.f - W - 4) / 12) : 1);
        const dx = i === 0 ? 60 * cl01((S.f - W - 4) / 12) : 0;
        if (o <= 0) return null;
        return <g key={i} opacity={o} transform={`translate(${dx},0)`}>
          <rect x={ENT.x} y={y} width={ENT.w} height={ENT.h} rx={10} fill={C.panel} stroke={QC[i]} strokeWidth={4} />
          <line x1={ENT.x + 160} x2={ENT.x + 160} y1={y} y2={y + ENT.h} stroke={C.line} strokeWidth={3} />
          <Tx x={ENT.x + 80} y={y + 56} s={30} w={700} f={MONO} c={C.violet}>next</Tx>
          <circle cx={ENT.x + 200} cy={y + ENT.h / 2} r={13} fill={QC[i]} />
          <Tx x={ENT.x + 228} y={y + 56} s={30} w={700} f={MONO} a="start" c={C.teal}>Thread</Tx>
          {i < 2 ? <Arr c={C.text} d={`M${ENT.x + 80},${y + ENT.h} L${ENT.x + 80},${y + 136}`} tip={[ENT.x + 80, y + 138, 90]} /> : null}
        </g>;
      })}
      {S.on('queue', 40) ? <Tx x={ENT.x + 80} y={ENT.y[2] + ENT.h + 44} s={26} w={600} f={MONO} c={C.dim} o={S.lin('queue', 12, 40)}>null</Tx> : null}
      {(() => {
        const ty = mix(ENT.y[0], ENT.y[1], ptr);
        return <Arr o={S.lin('queue', 14, 16)} c={C.gold} d={`M1240,292 L1240,${ty - 4}`} tip={[1240, ty - 2, 90]} />;
      })()}
      <g opacity={S.lin('stacks', 14)}>
        <path d={`M1624,${ENT.y[0]} L1640,${ENT.y[0]} L1640,${ENT.y[2] + ENT.h} L1624,${ENT.y[2] + ENT.h}`} stroke={C.teal} strokeWidth={3} fill="none" />
      </g>
    </Sv>
    <Lbl x={1656} y={540} w={200} s={26} c={C.teal} o={S.lin('stacks', 14)}>each one on its waiting thread's stack</Lbl>
    <Illus x={1460} y={130} at="queue" />
    <Lbl x={1120} y={878} w={720} s={24} wt={700} c={C.dim} o={S.lin('stacks', 12, 40)}>variations:</Lbl>
    <Lbl x={1120} y={910} w={720} s={24} c={C.dim} o={S.lin('stacks', 12, 50)}>a lock bit for the queue, or partly lock-free</Lbl>
    <Lbl x={1120} y={940} w={720} s={24} c={C.dim} o={S.lin('stacks', 12, 58)}>links both ways</Lbl>
    <Lbl x={1120} y={970} w={720} s={24} c={C.dim} o={S.lin('stacks', 12, 66)}>a pointer to the last entry, to append quickly</Lbl>
  </>;
};

// ------------------------------------------------------------------ S0501 the lockers and the waiting terrace (D3 force)
const LK = {x: 120, y: 150, w: 66, h: 110, dx: 72, dy: 116};
const ROWS = [[73, 74, 75, 76, 77, 78, 79, 80], [209, 210, 211, 212, 213, 214, 215, 216]];
const WK = 1150;                       // the walkway beside the pool
const SEAT = {A: [795, 770], B: [850, 770], X: [795, 870]} as const;
const benchX = (k: number) => k < 5 ? 110 + k * 112 : k === 5 ? 690 : k === 6 ? 920 : 1010;
const benchW = (k: number) => k === 5 ? 200 : 76;
const Locker: React.FC<{x: number; y: number; n: number; locked: number; queue: number; w?: number; h?: number; text?: boolean; hi?: boolean; to?: number}> = ({x, y, n, locked, queue, w = LK.w, h = LK.h, text = true, hi, to = 1}) => <g>
  <rect x={x} y={y} width={w} height={h} rx={w * 0.08} fill={hi ? '#4f6b75' : '#3f5560'} stroke={hi ? C.gold : '#2a3940'} strokeWidth={hi ? 4 : 2} />
  {text ? <>
    <rect x={x + w * 0.2} y={y + h * 0.42} width={w * 0.6} height={4} rx={2} fill="#2a3940" />
    {to > 0 ? <text x={x + w / 2} y={y + 30} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={24} fill={L.card} opacity={to}>{n}</text> : null}
  </> : null}
  <circle cx={x + w * 0.3} cy={y + h * 0.82} r={Math.max(3, w * 0.1)} fill={locked > 0.5 ? C.gold : OFF} />
  <circle cx={x + w * 0.7} cy={y + h * 0.82} r={Math.max(3, w * 0.1)} fill={queue > 0.5 ? C.teal : OFF} />
</g>;

export const S0501: React.FC = () => {
  const S = useS();
  const ad = S.at('address'), U = S.at('parked', 80);
  const walkers = useMemo(() => [
    {id: 'owner', x: 441, y: 418, legs: [{at: U, x: 160, y: 425}]},
    {id: 'A', x: 530, y: 425, legs: [{at: 20, x: WK, y: 428}, {at: 100, x: WK, y: 770}, {at: 140, x: SEAT.A[0], y: SEAT.A[1]}, {at: U + 12, x: WK, y: 700}, {at: U + 60, x: WK, y: 428}, {at: U + 100, x: 441, y: 418}]},
    {id: 'B', x: 600, y: 425, legs: [{at: 34, x: WK, y: 428}, {at: 116, x: WK, y: 770}, {at: 156, x: SEAT.B[0], y: SEAT.B[1]}]},
    {id: 'X', x: 300, y: 425, legs: [{at: ad, x: WK, y: 428}, {at: ad + 100, x: WK, y: 870}, {at: ad + 150, x: SEAT.X[0], y: SEAT.X[1]}]},
  ], [ad, U]);
  const bake = useMemo(() => bakeWalk(walkers as any, S.dur), [walkers, S.dur]);
  const k = Math.max(0, Math.min(bake.length - 1, S.f));
  const pos = bake[k];
  const arrive = (i: number, x: number, y: number, from: number) => { for (let j = from; j < bake.length; j++) if (Math.hypot(bake[j][i][0] - x, bake[j][i][1] - y) < 8) return j; return 1e9; };
  const tm = useMemo(() => ({A: arrive(1, SEAT.A[0], SEAT.A[1], 100), X: arrive(3, SEAT.X[0], SEAT.X[1], ad + 100), back: arrive(1, 441, 418, U + 60)}), [bake]);
  const locked = S.f < U || S.f >= tm.back ? 1 : 0;
  const queue = S.f >= tm.A ? 1 : 0;
  const pull = S.ease('little', 34);
  const zk = mix(1, 0.5, pull), tO = 1 - cl01(pull * 4);
  const grid = useMemo(() => { const g: {x: number; y: number; l: number; q: number}[] = []; let ri = 0; const r = () => rnd(`lockers-p10-${ri++}`);
    for (let row = 0; row < 9; row++) for (let col = 0; col < 32; col++) { const l = r() < 0.3 ? 1 : 0; g.push({x: 92 + col * 34.5, y: 132 + row * 47, l, q: l && r() < 0.25 ? 1 : 0}); } return g; }, []);
  const callO = S.f >= U && S.f < U + 50 ? Math.min(cl01((S.f - U) / 6), 1 - cl01((S.f - U - 40) / 10)) : 0;
  const capC = [CAP.main, CAP.A, CAP.B, CAP.other];
  const capO = [1 - cl01((S.f - U - 50) / 15), 1, 1, S.lin('address', 10)];
  return <>
    <Sky glow={[30, 30]} />
    <Sv>
      <LidoDefs id="s501" />
      <g transform={`translate(640,1010) scale(${zk}) translate(-640,-1010)`}>
        {/* the locker wall */}
        <rect x={100} y={134} width={600} height={256} rx={10} fill="#22303a" />
        {ROWS.map((row, r) => row.map((n, c) => <Locker key={n} x={LK.x + c * LK.dx} y={LK.y + r * LK.dy} n={n}
          locked={n === 213 ? locked : n === 76 || n === 211 ? 1 : 0} queue={n === 213 ? queue : 0} hi={n === 213 && S.on('table')} to={tO} />))}
        <g opacity={1 - pull}>
          <Lamp x={744} y={168} on={1} c={C.gold} r={9} /><Tx x={764} y={176} s={24} w={700} a="start" c={C.dim}>locked</Tx>
          <Lamp x={744} y={210} on={1} c={C.teal} r={9} /><Tx x={764} y={218} s={24} w={700} a="start" c={C.dim}>has queue</Tx>
        </g>
        {/* deck, pool, walkway, terrace */}
        <rect x={80} y={394} width={1130} height={616} fill="url(#s501-conc)" />
        <Coping x={80} y={452} w={1000} h={18} />
        <Water id="s501" x={80} y={470} w={1000} h={140} t={S.f} horiz />
        <rect x={80} y={610} width={1000} height={14} fill="#b8b1a3" />
        <rect x={80} y={660} width={1130} height={350} fill="#6e685d" opacity={0.55} />
        {Array.from({length: 8}, (_, b) => {
          const x = benchX(b), w = benchW(b), five = b === 5;
          return <g key={b}>
            <text x={x + w / 2} y={712} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={five ? 34 : 26} fill={five ? C.gold : C.dim} opacity={tO}>{b}</text>
            {(five ? [750, 850] : [750]).map(y => <rect key={y} x={x} y={y} width={w} height={40} rx={6} fill="#a07a4e" stroke="#6d5232" strokeWidth={3} />)}
          </g>;
        })}
        <text x={700} y={778} fontFamily={MONO} fontWeight={800} fontSize={26} fill={L.ink} opacity={S.lin('parked', 12) * tO}>213</text>
        <text x={700} y={878} fontFamily={MONO} fontWeight={800} fontSize={26} fill={L.ink} opacity={S.lin(tm.X, 12) * tO}>77</text>
        <text x={790} y={942} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={26} fill={C.dim} opacity={S.lin(tm.X, 12) * tO}>213 mod 8 = 5, 77 mod 8 = 5</text>
        {/* the terrace attendant */}
        <CapTop x={1000} y={900} c="#5ec4b6" r={20} />
        {callO > 0 ? <g opacity={callO}>
          <rect x={930} y={814} width={120} height={52} rx={14} fill={L.card} />
          <polygon points="990,864 1004,864 1000,880" fill={L.card} />
          <text x={990} y={850} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={32} fill={L.ink}>213!</text>
        </g> : null}
        {pos.map((p, i) => capO[i] > 0 ? <CapTop key={i} x={p[0]} y={p[1]} c={capC[i]} r={19} o={capO[i]} /> : null)}
      </g>
      {/* pulled back: hundreds of lockers, one terrace */}
      {pull > 0 ? <g opacity={pull}>
        <rect x={84} y={124} width={1118} height={430} rx={10} fill="#22303a" />
        {grid.map((g, i) => <Locker key={i} x={g.x} y={g.y} n={0} w={30} h={42} text={false} locked={g.l} queue={g.q} />)}
      </g> : null}
    </Sv>
    <Lbl x={940} y={890} w={260} s={32} wt={700} c={C.gold} o={S.lin('little', 12, 30)} style={{fontFamily: HAND}}>still one terrace</Lbl>

    {/* ---------------- the illustration: one table for every lock */}
    <Illus x={1260} y={130} at="table" />
    <Sv>
      <g opacity={S.lin('table', 14)}>
        <Tx x={1260} y={214} s={30} w={700} f={MONO} a="start" c={C.teal}>HashMap</Tx>
        <rect x={1260} y={232} width={590} height={300} rx={10} fill={C.panel} stroke={C.line} strokeWidth={3} />
        <Tx x={1340} y={272} s={26} w={700} f={MONO} c={C.violet}>&amp;Mutex</Tx>
        <Tx x={1640} y={272} s={24} w={600} c={C.dim}>queue of threads</Tx>
        <line x1={1260} x2={1850} y1={290} y2={290} stroke={C.line} strokeWidth={3} />
        <line x1={1430} x2={1430} y1={232} y2={532} stroke={C.line} strokeWidth={3} />
      </g>
      {[{n: '213', y: 300, caps: [CAP.A, CAP.B], at: tm.A as number, d: 0}, {n: '77', y: 380, caps: [CAP.other], at: tm.X, d: 0}].map((r, i) => {
        const o = S.lin(r.at, 12, r.d);
        if (o <= 0) return null;
        const left = i === 0 && S.f >= U + 12;
        return <g key={r.n} opacity={o}>
          <rect x={1272} y={r.y + 6} width={146} height={62} rx={8} fill={rgba(C.gold, 0.12)} stroke={rgba(C.gold, 0.5)} strokeWidth={2} />
          <Tx x={1345} y={r.y + 47} s={26} w={700} c={C.text}>{`locker ${r.n}`}</Tx>
          {r.caps.map((c, j) => {
            const oo = left && j === 0 ? 1 - cl01((S.f - U - 12) / 10) : S.lin(r.at, 10, j * 6);
            const sx = left && j === 1 ? -54 * cl01((S.f - U - 12) / 14) : 0;
            return <CapTop key={j} x={1470 + j * 54 + sx} y={r.y + 37} c={c} r={18} o={oo} />;
          })}
        </g>;
      })}
      <g opacity={S.lin('byte', 14)}>
        <Tx x={1260} y={608} s={30} w={700} f={MONO} a="start" c={C.teal}>AtomicU8</Tx>
        {Array.from({length: 8}, (_, i) => {
          const bit = 7 - i, v = bit === 0 ? locked : bit === 1 ? queue : 0, c = bit === 0 ? C.gold : C.teal;
          return <g key={i}>
            <rect x={1260 + i * 72} y={626} width={64} height={64} rx={8} fill={v && bit < 2 ? rgba(c, 0.3) : C.panel} stroke={bit < 2 ? c : C.line} strokeWidth={3} />
            <Tx x={1292 + i * 72} y={670} s={32} w={800} f={MONO} c={bit < 2 ? C.text : C.dim}>{v}</Tx>
          </g>;
        })}
        <path d="M1796,690 L1796,712 M1724,690 L1724,744" stroke={C.dim} strokeWidth={3} />
        <Tx x={1796} y={736} s={24} w={700} c={C.gold}>locked</Tx>
        <Tx x={1724} y={768} s={24} w={700} c={C.teal}>has queue</Tx>
      </g>
    </Sv>
    <Lbl x={1260} y={806} w={600} s={27} wt={700} o={S.lin('byte', 12, 20)}>mutex: 1 byte (or 2 spare bits of a pointer)</Lbl>
    <Lbl x={1260} y={890} w={600} s={27} wt={700} o={S.lin('little', 12, 10)}>the queues: one global table</Lbl>
    <Lbl x={1260} y={940} w={600} s={27} wt={700} c={C.green} o={S.lin('any', 12)}>any atomic: wait and wake, even where the system has none</Lbl>
  </>;
};
