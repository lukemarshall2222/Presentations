// Scenes for section 2: Four ways to sort them (S2-1 word size, S2-2 one road or two, S2-3 many small steps or fewer big ones)
import React from 'react';
import {C, MONO, rgba, useS, In, H, Svg, interpolate, CL} from '../kit';
import {Illus} from '../fx';
import {City, Lamps, R, Tx, txt, lerp, clamp01, bump, mix, Pill, Cap, Barrier, Vehicle, Signal, along, cityPt} from '../motifs';

// ================================================================ S2-1 Word size: how many lamps
export const F06: React.FC = () => {
  const S = useS();
  const e = (k: string, dur = 14, d = 0) => (S.on(k, d) ? S.ease(k, dur, d) : 0);
  const Y = 470;
  const u16 = e('s2', 22), u32 = e('s3', 22);
  const step = lerp(lerp(150, 100, u16), 52, u32);
  const r = lerp(lerp(52, 36, u16), 21, u32);
  const xr = lerp(lerp(1485, 1710, u16), 1766, u32);
  const xb = (b: number) => xr - b * step;
  const hinge16 = xr - 7.5 * step, hinge32 = xr - 15.5 * step;
  const posX = (b: number) => b < 8 ? xb(b) : b < 16 ? hinge16 - (hinge16 - xb(b)) * u16 : hinge32 - (hinge32 - xb(b)) * u32;
  const vis = (b: number) => b < 8 ? e('5.72s', 10) : b < 16 ? u16 : u32;
  const f = S.f;
  const lit = (b: number) => {
    const i = 7 - b;
    let l = 0;
    if (b < 8) {
      const fl = S.at('7.68s') + i * 3;
      if (f >= fl && f < fl + 5) l = 1;
      if (b === 2 && S.on('12.88s')) l = 1;
      if (b === 0 && S.on('13.76s')) l = 1;
      if (S.on('16.36s', b * 2)) l = 1;
      if (S.on('19.68s') && !S.on('19.68s', 12)) l = 0;
      l *= 1 - u16;
    }
    if (S.on('36.40s')) l = Math.max(l, bump(S.lin('36.40s', 14)));
    return l;
  };
  const n = u32 > 0 ? 32 : u16 > 0 ? 16 : 8;
  const places = [128, 64, 32, 16, 8, 4, 2, 1];
  const valO = (i: number) => (S.on('9.84s', (7 - i) * 3) ? S.lin('9.84s', 8, (7 - i) * 3) : 0) * (1 - u16);
  const zeroBeat = S.on('19.68s') && !S.on('19.68s', 12);
  return (
    <>
      <H at="0.28s" color={C.blue}>Word size: how many bits at once</H>
      <Svg>
        {Array.from({length: n}, (_, b) => {
          const o = vis(b);
          if (o <= 0) return null;
          return <Lamps key={b} x0={posX(b)} y={Y} step={0} r={r} n={1} lit={() => lit(b)} o={o} />;
        })}
        {places.map((v, i) => valO(i) > 0 ? <Tx key={i} x={posX(7 - i)} y={Y + 104} s={34} c={(v === 4 && S.on('12.88s')) || (v === 1 && S.on('13.76s')) || S.on('16.36s') ? '#cfe3ff' : C.dim} mono o={valO(i)}>{v}</Tx> : null)}
        {/* brackets under 8, 16 and 32 lamps */}
        {[['38.16s', 8, 560], ['41.08s', 16, 670], ['44.56s', 32, 780]].map(([at, k, y], j) => {
          if (!S.on(at as string)) return null;
          const p = S.ease(at as string, 14);
          const x1 = posX((k as number) - 1) - r, x2 = xr + r;
          const yy = (y as number);
          return (
            <g key={j} opacity={p}>
              <path d={`M${x1},${yy - 40 * p} V${yy} H${x2} V${yy - 40 * p}`} fill="none" stroke={j === 2 && S.on('49.00s') ? C.green : C.slate} strokeWidth={4} />
            </g>
          );
        })}
      </Svg>
      {/* sums */}
      <In at="14.88s" x={0} y={630} w={1920} from="up" out="17.52s">
        <div style={{textAlign: 'center', ...txt(56, 700, C.text, true)}}>4 + 1 = <span style={{color: C.blue}}>5</span></div>
      </In>
      {S.on('17.52s') && !S.on('s2') ? (
        <div style={{position: 'absolute', left: 0, width: 1920, top: 630, textAlign: 'center', opacity: S.lin('17.52s', 10) * (1 - S.lin('s2', 10, -10)), ...txt(48, 700, C.text, true)}}>
          {zeroBeat ? <span>00000000 = <span style={{color: C.blue}}>0</span></span> : <span>128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 = <span style={{color: C.blue}}>255</span></span>}
        </div>
      ) : null}
      <In at="20.72s" x={0} y={730} w={1920} from="up" out="s2">
        <div style={{textAlign: 'center', ...txt(50, 800, C.green)}}>256 patterns: 0 to 255</div>
      </In>
      <In at="25.92s" x={0} y={630} w={1920} from="up" out="s4">
        <div style={{textAlign: 'center', ...txt(46, 700, C.text)}}>16 bits: <span style={{color: C.blue}}>65,536 patterns</span></div>
      </In>
      <In at="30.80s" x={0} y={710} w={1920} from="up" out="s4">
        <div style={{textAlign: 'center', ...txt(46, 700, C.text)}}>32 bits: <span style={{color: C.blue}}>about 4.3 billion</span></div>
      </In>
      {/* chip cards hanging from each bracket */}
      {[['38.16s', 8, 480, '8051', '8-bit'], ['41.08s', 16, 590, '68HC12', '16-bit'], ['44.56s', 32, 700, 'ARM Cortex-M', '32-bit']].map(([at, k, y, nm, bits], j) => (
        <In key={j} at={at as string} x={posX((k as number) - 1) - r} y={(y as number) + 14} from="down">
          <div style={{padding: '8px 22px', borderRadius: 12, background: C.panel2, border: `3px solid ${j === 2 && S.on('49.00s') ? C.green : C.blue}`, ...txt(34, 800, C.text)}}>
            {nm} <span style={{color: C.dim, fontWeight: 600}}>·</span> <span style={{color: C.blue}}>{bits}</span>
          </div>
        </In>
      ))}
    </>
  );
};

// ================================================================ S2-2 One road or two
export const F07: React.FC = () => {
  const S = useS();
  const e = (k: string, dur = 14, d = 0) => (S.on(k, d) ? S.ease(k, dur, d) : 0);
  const split = e('14.72s', 18);
  const shrink = e('28.92s', 26);
  const scene = 1 - shrink;
  const roadLit = e('19.32s', 10);
  // von Neumann: one road, one barrier, vans take turns
  const lift1 = S.on('10.08s') ? clamp01(S.lin('10.08s', 6)) * (1 - clamp01(S.lin('10.08s', 6, 26))) : 0;
  const lift2 = S.on('12.16s') ? clamp01(S.lin('12.16s', 6)) * (1 - clamp01(S.lin('12.16s', 6, 26))) : 0;
  const lift = Math.max(lift1, lift2);
  const blueX = S.on('10.08s') ? lerp(1170, 1430, S.ease('10.08s', 22, 4)) : 1170;
  const greyX = S.on('12.16s') ? lerp(1170, 1560, S.ease('12.16s', 22, 4)) : S.on('10.08s') ? lerp(960, 1170, S.ease('10.08s', 20, 10)) : 960;
  const greyY = S.on('12.16s') ? lerp(520, 655, S.ease('12.16s', 22, 14)) : 520;
  const blueY = S.on('10.08s') ? lerp(520, 530, S.ease('10.08s', 22, 14)) : 520;
  // Harvard: both at once
  const both = S.on('20.24s') ? interpolate(S.f, [S.at('20.24s', 4), S.at('23.68s')], [0, 1], {...CL, easing: (t: number) => t * t * (3 - 2 * t)}) : 0;
  const liftH = S.on('20.24s') ? S.lin('20.24s', 6) : 0;
  const roadA: [number, number][] = [[440, 480], [860, 480], [860, 380], [1280, 380]];
  const roadB: [number, number][] = [[440, 560], [860, 560], [860, 660], [1280, 660]];
  const vA = along([[1130, 380], [1460, 380]], both), vB = along([[1130, 660], [1460, 660]], both);
  const roadCol = mix(R.road, '#3c5478', roadLit);
  // the city of the third way
  const CX = 680, CY = 290, CZ = 540;
  const arch = cityPt(CX, CY, CZ, 195, 195);
  const sep = e('36.48s', 14);
  return (
    <>
      {scene > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: scene, transformOrigin: '960px 560px', transform: `scale(${lerp(1, 0.3, shrink)})`}}>
          <Svg>
            {/* downtown */}
            {S.on('2.56s') ? (
              <g opacity={S.lin('2.56s', 12)}>
                <rect x={160} y={390} width={280} height={260} rx={16} fill={rgba(C.blue, 0.2)} stroke={C.blue} strokeWidth={5} />
                {[0, 1, 2, 3].map(i => <rect key={i} x={186 + i * 62} y={412} width={46} height={[70, 96, 62, 84][i]} rx={5} fill={rgba(C.blue, 0.45)} />)}
                <Tx x={300} y={622} s={42} c="#dbe9ff" w={800}>CPU</Tx>
              </g>
            ) : null}
            {/* the memory district: one, then split in two */}
            {S.on('2.56s') ? (
              <g opacity={S.lin('2.56s', 12, 6)}>
                <rect x={1280} y={lerp(300, 270, split)} width={420} height={lerp(440, 220, split)} rx={16} fill="#232833" stroke={R.grey} strokeWidth={4} />
                {split > 0 ? <rect x={1280} y={550} width={420} height={220} rx={16} fill="#232833" stroke={R.grey} strokeWidth={4} opacity={split} /> : null}
              </g>
            ) : null}
            {/* one road */}
            {S.on('4.96s') && split < 1 ? <rect x={440} y={490} width={840 * S.ease('4.96s', 18)} height={60} fill={R.road} opacity={1 - split} /> : null}
            {/* two roads */}
            {split > 0 ? [roadA, roadB].map((rd, i) => (
              <polyline key={i} points={rd.map(p => p.join(',')).join(' ')} fill="none" stroke={roadCol} strokeWidth={60} strokeLinejoin="round" opacity={split} />
            )) : null}
            {/* barriers */}
            {S.on('9.04s') && split < 1 ? <g transform="rotate(90 1255 486)" opacity={(1 - split) * S.lin('9.04s', 8)}><Barrier x={1255} y={486} len={90} up={lift} /></g> : null}
            {split > 0 ? [346, 626].map((y, i) => <g key={i} transform={`rotate(90 1255 ${y})`} opacity={split}><Barrier x={1255} y={y} len={90} up={liftH} /></g>) : null}
            {/* vans, von Neumann */}
            {S.on('9.04s') && split < 1 ? (
              <g opacity={(1 - split) * S.lin('9.04s', 10)}>
                <Vehicle x={greyX} y={greyY} w={200} h={58} c="#9aa3b5" label="data" ls={28} />
                <Vehicle x={blueX} y={blueY} w={200} h={58} c={C.blue} label="instruction" ls={26} />
              </g>
            ) : null}
            {/* vans, Harvard */}
            {split > 0 ? (
              <g opacity={split}>
                <Vehicle x={vA.x} y={vA.y} w={200} h={58} c={C.blue} label="instruction" ls={26} />
                <Vehicle x={vB.x} y={vB.y} w={200} h={58} c="#9aa3b5" label="data" ls={28} />
              </g>
            ) : null}
          </Svg>
          <In at="4.96s" x={1280} y={316} w={420} from="fade" out="14.72s">
            <div style={{textAlign: 'center', ...txt(34, 800, C.text)}}>instructions + data</div>
          </In>
          <In at="14.72s" x={1280} y={286} w={420} from="fade" d={8}>
            <div style={{textAlign: 'center', ...txt(34, 800, '#9cc8ff')}}>instructions</div>
          </In>
          <In at="14.72s" x={1280} y={706} w={420} from="fade" d={8}>
            <div style={{textAlign: 'center', ...txt(34, 800, C.text)}}>data</div>
          </In>
          <Cap at="13.44s" y={800} out="14.56s">one at a time</Cap>
          <Cap at="24.88s" y={820} c={C.green} it={false}>both at once: faster</Cap>
          <Cap at="26.16s" y={880} c={C.dim} s={32}>most microcontrollers</Cap>
          {S.on('2.56s') ? <Illus x={1560} y={800} at="2.56s" /> : null}
        </div>
      ) : null}
      {shrink > 0 ? (
        <Svg>
          <City x={CX} y={CY} size={CZ} o={shrink} lit={{flash: e('32.72s', 12), cpu: 0.5}} lab={{flash: 0}} wall={0.4} />
          {sep > 0 ? (
            <g opacity={sep}>
              <rect x={CX + CZ + 70} y={arch.y - 75} width={150} height={150} rx={10} fill="none" stroke={C.teal} strokeWidth={4} strokeDasharray="12 10" />
              {[0, 1, 2, 3].map(i => <rect key={i} x={CX + CZ + 90} y={arch.y - 58 + i * 30} width={110} height={18} rx={4} fill="none" stroke={rgba(C.teal, 0.7)} strokeWidth={2} strokeDasharray="6 5" />)}
              <line x1={CX + CZ + 70} y1={arch.y} x2={CX + CZ - 4} y2={arch.y} stroke={C.teal} strokeWidth={3} strokeDasharray="8 8" />
            </g>
          ) : null}
        </Svg>
      ) : null}
      <In at="32.72s" x={150} y={arch.y - 50} w={500} from="right">
        <div style={{textAlign: 'right', ...txt(36, 800, '#bff3ea'), whiteSpace: 'normal'}}>on the chip: <span style={{color: C.text}}>almost all today</span></div>
      </In>
      <In at="36.48s" x={CX + CZ + 70} y={arch.y + 90} w={420} from="left">
        <div style={{...txt(34, 700, C.dim)}}>or a separate chip</div>
      </In>
      {shrink > 0 ? <Illus x={CX} y={CY + CZ + 20} at="28.92s" /> : null}
    </>
  );
};

// ================================================================ S2-3 Many small steps or fewer big ones
export const F08: React.FC = () => {
  const S = useS();
  const e = (k: string, dur = 14, d = 0) => (S.on(k, d) ? S.ease(k, dur, d) : 0);
  const RD = 620, DT = {x: 680, y: 500, w: 240, h: 240}, STX = 1560;
  const HOUSE = [{n: 'a', y: 500}, {n: 'b', y: 640}, {n: 'c', y: 780}];
  const junction = e('8.56s', 18);
  // the CISC truck: one long crossing, six cycles of the signal
  const t0 = S.at('16.36s'), t1 = S.at('18.68s');
  const cyc = (t1 - t0) / 6;
  const inTruck = S.f >= t0 && S.f < t1;
  const truckTicks = S.f < t0 ? 0 : Math.min(6, Math.floor((S.f - t0) / cyc + 0.0001) + (S.f >= t1 ? 0 : 0));
  const truckDone = S.f >= t1 ? 6 : truckTicks;
  const tp = inTruck ? (S.f - t0) / (t1 - t0) : S.f >= t1 ? 1 : 0;
  const truckX = S.on('14.00s') ? (tp <= 0 ? lerp(560, 1000, S.ease('14.00s', 18)) : tp < 0.5 ? lerp(1000, 1450, tp * 2) : lerp(1450, 1000, (tp - 0.5) * 2)) : 560;
  const truckO = S.on('14.00s') ? S.lin('14.00s', 8) * (1 - (S.on('18.68s') ? S.lin('18.68s', 10) : 0)) : 0;
  // RISC cars: one green each
  const cars = [
    {t: 'LOAD r1, a', at: '27.04s', to: 0, mem: true},
    {t: 'LOAD r2, b', at: '28.28s', to: 1, mem: true},
    {t: 'MUL r3, r1, r2', at: '29.40s', to: -1, mem: false},
    {t: 'STORE c, r3', at: '30.20s', to: 2, mem: true},
  ];
  const carDur = 20;
  const riscTicks = cars.filter(c => S.on(c.at, carDur)).length;
  const signalState = () => {
    if (inTruck) { const ph = ((S.f - t0) % cyc) / cyc; return ph < 0.6 ? 2 : ph < 0.8 ? 1 : 0; }
    for (const c of cars) { if (S.on(c.at) && !S.on(c.at, carDur)) { const ph = (S.f - S.at(c.at)) / carDur; return ph < 0.65 ? 2 : ph < 0.85 ? 1 : 0; } }
    return 0;
  };
  const tracks = e('34.24s', 16);
  const tally = (n: number, x: number, y: number, c: string) => Array.from({length: n}, (_, i) => <line key={i} x1={x + i * 18} y1={y} x2={x + i * 18} y2={y + 34} stroke={c} strokeWidth={5} strokeLinecap="round" />);
  const carPath = (to: number): [number, number][] => to < 0 ? [[800, 560], [800, 650]] : [[900, RD], [STX + 30, RD], [STX + 30, HOUSE[to].y]];
  return (
    <>
      <H at="3.40s" color={C.blue}>the instruction set: the chip's vocabulary</H>
      <In at="6.08s" x={1230} y={240} w={590} from="left">
        <div style={{padding: '12px 26px', borderRadius: 16, background: C.panel2, border: `2px solid ${C.line}`}}>
          <div style={{...txt(46, 700, C.text, true)}}>c = a × b</div>
          <div style={{...txt(28, 600, C.dim)}}>with a, b, c in memory</div>
        </div>
      </In>
      {/* cards */}
      <In at="10.16s" x={100} y={270} w={540} from="left">
        <div style={{boxSizing: 'border-box', height: 220, padding: '18px 26px', borderRadius: 18, background: C.panel2, border: `3px solid ${C.orange}`}}>
          <div style={{...txt(44, 800, C.orange)}}>CISC</div>
          <div style={{...txt(28, 600, C.dim), marginTop: 6}}>clock ticks</div>
          <div style={{...txt(32, 700, C.text), marginTop: 50, opacity: e('19.92s', 10)}}>1 instruction · 6 ticks</div>
        </div>
      </In>
      <In at="21.84s" x={100} y={520} w={540} from="left">
        <div style={{boxSizing: 'border-box', height: 220, padding: '18px 26px', borderRadius: 18, background: C.panel2, border: `3px solid ${C.blue}`, position: 'relative'}}>
          <div style={{...txt(44, 800, C.blue)}}>RISC</div>
          <div style={{...txt(28, 600, C.dim), marginTop: 6}}>clock ticks</div>
          <div style={{...txt(32, 700, C.text), marginTop: 50, opacity: e('30.96s', 10)}}>4 instructions · about 4 ticks</div>
          {S.on('45.44s') ? <div style={{position: 'absolute', left: 0, top: 232, padding: '6px 16px', borderRadius: 999, background: C.green, ...txt(24, 800, C.bg), transform: `scale(${S.sp('45.44s')})`}}>most modern microcontrollers</div> : null}
        </div>
      </In>
      <Svg>
        {S.on('10.16s') ? <g opacity={S.lin('10.16s', 8)}>{tally(truckDone, 330, 330, C.orange)}</g> : null}
        {S.on('21.84s') ? <g opacity={S.lin('21.84s', 8)}>{tally(riscTicks, 330, 580, C.blue)}</g> : null}
        {/* the junction */}
        {junction > 0 ? (
          <g opacity={junction}>
            <rect x={STX} y={420} width={60} height={560} fill={R.road} />
            <rect x={DT.x + DT.w} y={RD - 30} width={STX - DT.x - DT.w} height={60} fill={R.road} />
            <rect x={DT.x} y={DT.y} width={DT.w} height={DT.h} rx={14} fill={rgba(C.blue, 0.2)} stroke={C.blue} strokeWidth={5} />
            <Tx x={DT.x + DT.w / 2} y={DT.y + DT.h - 18} s={34} c="#dbe9ff" w={800}>CPU</Tx>
            {HOUSE.map(h => (
              <g key={h.n}>
                <rect x={STX + 80} y={h.y - 45} width={120} height={90} rx={8} fill="#2a303b" stroke={R.grey} strokeWidth={3} />
                <Tx x={STX + 140} y={h.y + 13} s={38} c={C.text} mono>{h.n}</Tx>
              </g>
            ))}
            <Tx x={STX + 140} y={430} s={26} c={C.dim} w={700}>memory</Tx>
            <Signal x={1470} y={520} state={signalState()} s={0.75} />
            <Tx x={1428} y={530} s={28} c={C.dim} a="end" w={700}>clock</Tx>
          </g>
        ) : null}
        {/* tracks */}
        {tracks > 0 ? cars.map((c, i) => {
          const pts = carPath(c.to);
          return <polyline key={i} points={pts.map(p => p.join(',')).join(' ')} fill="none" stroke={c.mem ? C.green : C.slate} strokeWidth={c.mem ? 6 : 4} strokeDasharray={c.mem ? undefined : '8 8'} opacity={tracks * (c.mem ? 0.9 : 0.8)} transform={`translate(0,${c.mem ? (i - 1) * 8 : 0})`} />;
        }) : null}
        {/* the truck */}
        {truckO > 0 ? (
          <g opacity={truckO}>
            <rect x={truckX - 150} y={RD - 26} width={230} height={52} rx={8} fill={rgba(C.orange, 0.85)} stroke="#ffd2b5" strokeWidth={3} />
            <rect x={truckX + 86} y={RD - 22} width={56} height={44} rx={10} fill={rgba(C.orange, 0.95)} stroke="#ffd2b5" strokeWidth={3} />
            <Tx x={truckX - 35} y={RD + 9} s={24} c={C.bg} mono w={800}>MUL c, a, b</Tx>
          </g>
        ) : null}
        {/* the cars */}
        {cars.map((c, i) => {
          if (!S.on(c.at)) return null;
          const p = S.ease(c.at, carDur);
          const pts = carPath(c.to);
          const q = along(pts, p);
          const done = S.on(c.at, carDur + 6);
          const o = S.lin(c.at, 5) * (done ? 1 - S.lin(c.at, 10, carDur + 6) : 1);
          if (o <= 0) return null;
          return <Vehicle key={i} x={q.x} y={q.y} w={c.to < 0 ? 230 : 190} h={44} c={c.mem ? C.blue : '#9aa3b5'} label={c.t} ls={24} mono o={o} />;
        })}
      </Svg>
      <In at="36.40s" x={900} y={820} w={620} from="up">
        <div style={{textAlign: 'center', ...txt(32, 700, C.green)}}>only loads and stores touch memory</div>
      </In>
      {S.on('14.00s') ? <Illus x={1640} y={930} t="sketch" at="14.00s" /> : null}
      {S.on('19.92s') ? <Illus x={448} y={446} t="for example" at="19.92s" /> : null}
      <Cap at="37.60s" y={860} x={100} w={1720} left it={false} s={34} c={C.orange}>CISC: fewer instructions per program</Cap>
      <Cap at="40.56s" y={914} x={100} w={1720} left it={false} s={34} c={C.blue}>RISC: fewer clock ticks per instruction</Cap>
    </>
  );
};
