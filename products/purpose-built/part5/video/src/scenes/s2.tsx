// Scenes for section 2: Find the big boxes (S2-1, S2-2, S2-3)
import React from 'react';
import {thermalVision} from '@remotion/effects/thermal-vision';
import {C, MONO, rgba, useS, Svg, H} from '../kit';
import {Fx, Illus} from '../fx';
import {SitePage, PROC, R1X, FindTag, Tx, Draw, IconLunch, Tray, trayCell, SOIL, STRING, lerp, clamp01, mix, Lb, interpolate, CL} from '../motifs';

// S2-1: a geophysical survey of the page, boxes glowing by wire count
export const F04: React.FC = () => {
  const S = useS();
  const PX0 = 200, PY0 = 150, PS0 = 0.95;
  const push = S.ease('36.80s', 30);
  const PS = lerp(PS0, 1.35, push), PX = lerp(PX0, 700 - 750 * 1.35, push), PY = lerp(PY0, 590 - 440 * 1.35, push);
  const appear = S.ease('2.48s', 18);
  const corners = S.ease('5.36s', 12) * (1 - S.ease('s2', 12));
  const sharp = S.ease('10.08s', 14);
  // the survey
  const t0 = S.at('21.76s'), t1 = S.at('24.88s'), t2 = S.at('27.04s');
  const amt = interpolate(S.f, [t0, t0 + 12, t1, t1 + 10, t2 - 15, t2], [0, 0.85, 0.85, 1, 1, 0], CL);
  const fxOn = amt > 0.001;
  const halos = S.ease('27.04s', 12) * (1 - S.ease('29.44s', 14));
  const procHalo = S.ease('27.04s', 12) * (1 - S.ease('36.80s', 16));
  const dim = S.ease('31.60s', 14);
  const paths = S.ease('34.00s', 16) * (1 - S.ease('36.80s', 14));
  const fp = (lx: number, ly: number) => ({x: PX + lx * PS, y: PY + ly * PS});
  const pc = fp(PROC.x, PROC.y);
  const page = (ox: number, oy: number) => (
    <SitePage x={PX - ox} y={PY - oy} s={PS} grid={(1 - push) * (S.on('s2') && !S.on('27.04s') ? 0.3 : 1)} sq={{A1: corners, F1: corners, A4: corners, F4: corners}} textSharp={sharp} heat={amt} dim={dim} lit={{proc: 1, ledw: paths, serw: paths, jtag: paths, leds: paths, ser: paths, j1: paths}} />
  );
  const halo = (b: {x: number; y: number; w: number; h: number}, o: number, k: number) => {
    const a = fp(b.x + b.w / 2, b.y + b.h / 2);
    return <ellipse key={k} cx={a.x} cy={a.y} rx={(b.w / 2) * PS + 34} ry={(b.h / 2) * PS + 34} fill={rgba(C.gold, 0.06 * o)} stroke={C.gold} strokeWidth={4} opacity={o} strokeDasharray={k ? '12 8' : undefined} />;
  };
  return (
    <>
      <div style={{position: 'absolute', inset: 0, opacity: appear}}>
        {fxOn ? (
          <Fx x={186} y={136} w={1548} h={866} effects={[thermalVision({amount: clamp01(amt)})]}>
            <svg width={1548} height={866} style={{position: 'absolute', left: 0, top: 0}}>{page(186, 136)}</svg>
          </Fx>
        ) : <Svg>{page(0, 0)}</Svg>}
      </div>
      <Svg>
        {/* comment brackets and the lunch bag */}
        {S.on('12.44s') && !S.on('s2') ? <g opacity={S.ease('12.44s', 12) * (1 - S.ease('s2', 10))}>
          <Tx x={fp(30, 22).x} y={fp(30, 22).y} s={44} mono c={C.blue}>/*</Tx>
          <Tx x={fp(214, 232).x} y={fp(214, 232).y} s={44} mono c={C.blue}>*/</Tx>
        </g> : null}
        <IconLunch x={fp(340, 120).x} y={fp(340, 120).y} s={1} o={S.ease('18.72s', 12) * (1 - S.ease('s2', 10))} />
        {/* survey halos */}
        {halos > 0 ? [halo({x: 250, y: 280, w: 90, h: 360}, halos, 1), halo({x: 1130, y: 40, w: 130, h: 130}, halos, 2)] : null}
        {procHalo > 0 ? (S.on('29.44s')
          ? <rect x={pc.x - 14} y={pc.y - 14} width={PROC.w * PS + 28} height={PROC.h * PS + 28} rx={14} fill="none" stroke={C.gold} strokeWidth={5} opacity={procHalo} />
          : halo(PROC, procHalo, 0)) : null}
        {/* U1, the part numbers */}
        {S.on('36.80s') ? <Tx x={pc.x + (PROC.w * PS) / 2} y={pc.y - 22} s={52} mono c={C.text} a="middle" o={S.ease('36.80s', 14, 14)}>U1</Tx> : null}
        {S.on('42.40s') ? (() => {
          const cx = pc.x + (PROC.w * PS) / 2, y = pc.y + 250;
          const full = 'AT91R40008-66AI';
          const n = Math.round(full.length * S.ease('42.40s', 24));
          const slide = S.ease('45.92s', 20);
          const base = full.slice(0, 10), suf = full.slice(10);
          return (
            <g>
              {!S.on('45.92s') ? <Tx x={cx - 171} y={y} s={38} mono c={C.text}>{full.slice(0, n)}</Tx> : <>
                <Tx x={cx - 171} y={y} s={38} mono c={C.text}>{base}</Tx>
                <Tx x={cx - 171 + 10 * 22.8 + slide * 260} y={y} s={38} mono c={mix(C.text, C.dim, slide)}>{suf}</Tx>
              </>}
              {S.on('45.04s') ? <g opacity={S.ease('45.04s', 12)}>
                <Tx x={cx - 171} y={y + 80} s={38} mono c={C.blue}>AT91R40008</Tx>
                <Tx x={cx - 171} y={y + 122} s={26} c={C.dim} w={600}>in the manual</Tx>
              </g> : null}
            </g>
          );
        })() : null}
        <FindTag x={pc.x + PROC.w * PS + 60} y={pc.y + 290} tx={pc.x + PROC.w * PS + 120} ty={pc.y + 262} p={S.ease('47.60s', 14)} s={30}>how it's packaged and attached</FindTag>
        {/* inset: U1 printed on a board */}
        {S.on('40.24s') ? <g opacity={S.ease('40.24s', 14)}>
          <rect x={1330} y={200} width={460} height={300} rx={20} fill="#1d2a26" stroke={C.slate} strokeWidth={4} />
          <rect x={1480} y={270} width={170} height={170} rx={8} fill="#2b3039" stroke={C.slate} strokeWidth={4} />
          {Array.from({length: 7}, (_, i) => <g key={i} stroke={C.copper} strokeWidth={4}><line x1={1468} y1={288 + i * 22} x2={1480} y2={288 + i * 22} /><line x1={1650} y1={288 + i * 22} x2={1662} y2={288 + i * 22} /></g>)}
          <Tx x={1420} y={370} s={40} mono c={C.text} a="middle">U1</Tx>
          <rect x={1384} y={330} width={72} height={56} rx={4} fill="none" stroke={rgba(C.text, 0.5)} strokeWidth={2} />
          <Tx x={1560} y={540} s={28} c={C.dim} a="middle" w={600}>printed on the board</Tx>
        </g> : null}
      </Svg>
      {S.on('27.04s') && !S.on('29.44s') ? <div style={{position: 'absolute', inset: 0, opacity: halos}}><Illus x={1500} y={960} t="survey: illustration" /></div> : null}
      {S.on('40.24s') ? <Illus x={1330} y={150} at="40.24s" /> : null}
    </>
  );
};

// S2-2: the soil stain of a vanished memory chip; connectors tagged into the finds tray
const TRX = 160, TRY = 868, TRW = 1600, TRH = 136;
export const F05: React.FC = () => {
  const S = useS();
  const PX = 220, PY = 140, PS = 0.8;
  const fp = (lx: number, ly: number) => ({x: PX + lx * PS, y: PY + ly * PS});
  const pinsLit = S.ease('1.44s', 12) * (1 - S.ease('26.56s', 12));
  const busLit = S.ease('4.16s', 14) * (1 - S.ease('26.56s', 12));
  const stain = S.ease('12.24s', 18) * (1 - S.ease('22.00s', 18));
  const runIn = S.ease('16.96s', 16);
  const big = S.ease('18.72s', 14);
  const mem = S.ease('22.00s', 16);
  const out = interpolate(S.f, [S.at('24.08s'), S.at('24.08s') + 10, S.at('24.48s'), S.at('24.48s') + 20], [0, 0.25, 0.25, 1], CL);
  const dimP = S.ease('26.56s', 14);
  const tray = S.ease('26.56s', 18);
  const L = (k: string) => S.ease(k, 12);
  // stain geometry (page local)
  const SX = 1650, SY = 240, SW = 250, SH = 420;
  const cntD = Math.min(15, Math.max(1, Math.round(1 + 14 * S.ease('10.96s', 16))));
  const finds = [
    {id: 'J1', b: {x: 250, y: 280, w: 90, h: 360}, k: '29.84s', cell: 0},
    {id: 'J3', b: {x: 50, y: 718, w: 40, h: 52}, k: '32.24s', cell: 1},
    {id: 'J4', b: {x: 50, y: 798, w: 40, h: 52}, k: '33.04s', cell: 2},
    {id: 'J5', b: {x: 1370, y: 20, w: 70, h: 200}, k: '38.40s', cell: 3},
  ];
  const settle = S.on('51.68s') ? 0.5 + 0.5 * Math.cos((S.f - S.at('51.68s')) / 3) : 0;
  return (
    <>
      <Svg>
        <SitePage x={PX} y={PY} s={PS} busOut={out} labels={tray} nets={S.ease('50.32s', 14)} dim={dimP}
          lit={{proc: pinsLit, bus: busLit, j1: dimP, j3: dimP, j4: dimP, j5: dimP, power: Math.max(dimP * 0.6, L('34.96s')), serial: L('40.00s'), ser: L('40.00s')}}>
          {/* soil stain where a memory chip once sat */}
          {stain > 0 ? <g opacity={stain}>
            {(() => { const k = lerp(0.86, 1, big); const w = SW * k, h = SH * k, x = SX + (SW - w) / 2, y = SY + (SH - h) / 2;
              return <g>
                <path d={`M${x},${y + 8} Q${x + w / 2},${y - 10} ${x + w},${y + 6} Q${x + w + 12},${y + h / 2} ${x + w - 4},${y + h - 6} Q${x + w / 2},${y + h + 12} ${x + 4},${y + h - 2} Q${x - 12},${y + h / 2} ${x},${y + 8} Z`} fill={SOIL} opacity={0.82} />
                {Array.from({length: 9}, (_, i) => <g key={i}><circle cx={x + 18} cy={y + 30 + i * ((h - 60) / 8)} r={7} fill={mix(SOIL, '#000', 0.45)} /><circle cx={x + w - 18} cy={y + 30 + i * ((h - 60) / 8)} r={7} fill={mix(SOIL, '#000', 0.45)} /></g>)}
              </g>; })()}
            {runIn > 0 ? [0, 1, 2, 3, 4].map(k => <g key={k}>
              <Draw d={`M1560,${318 + 9 * k} L${SX + 18},${SY + 30 + k * 26}`} p={runIn} c={C.gold} w={3} len={200} />
              <Draw d={`M1560,${552 + 9 * k} L${SX + 18},${SY + 240 + k * 26}`} p={runIn} c={C.gold} w={3} len={300} />
            </g>) : null}
            {big > 0 ? <rect x={SX + SW / 2 - 150} y={SY + SH / 2 - 220} width={300} height={440} rx={8} fill="none" stroke={C.slate} strokeWidth={3} strokeDasharray="10 8" opacity={big} /> : null}
          </g> : null}
          {/* memory now inside the processor */}
          {mem > 0 ? <g opacity={mem * (1 - 0.8 * dimP)} transform={`translate(${(1 - mem) * 300},0)`}>
            <rect x={640} y={520} width={220} height={100} rx={8} fill={rgba(C.slate, 0.3)} stroke={C.slate} strokeWidth={3} />
            <Tx x={750} y={582} s={34} c={C.text} a="middle">memory</Tx>
          </g> : null}
          {/* RXD / TXD lit one by one */}
          {S.on('41.84s') ? <rect x={1274} y={88} width={82} height={32} rx={6} fill="none" stroke={C.gold} strokeWidth={4} opacity={L('41.84s')} /> : null}
          {S.on('43.04s') ? <rect x={1274} y={48} width={82} height={32} rx={6} fill="none" stroke={C.gold} strokeWidth={4} opacity={L('43.04s')} /> : null}
        </SitePage>
        {/* bus labels */}
        <g opacity={1 - dimP}>
          <Tx x={fp(1040, 300).x} y={fp(1040, 300).y - 6} s={30} c={C.text} o={L('5.32s')}>address bus</Tx>
          {[['A0', '6.48s'], ['A1', '7.28s'], ['…', '7.92s']].map(([t, k], i) => <Tx key={t} x={fp(1040, 300).x + 200 + i * 70} y={fp(1040, 300).y - 6} s={30} mono c={C.copper} o={L(k)}>{t}</Tx>)}
          <Tx x={fp(1040, 640).x} y={fp(1040, 640).y + 8} s={30} c={C.text} o={L('8.88s')}>data bus</Tx>
          <Tx x={fp(1040, 640).x + 160} y={fp(1040, 640).y + 8} s={30} mono c={C.copper} o={L('10.16s')}>D0</Tx>
          {S.on('10.96s') ? <Tx x={fp(1040, 640).x + 220} y={fp(1040, 640).y + 8} s={30} mono c={C.copper} o={L('10.96s')}>{`– D${cntD}`}</Tx> : null}
          {S.on('10.96s') ? <Tx x={fp(1040, 640).x + 160} y={fp(1040, 640).y + 50} s={28} c={C.dim} w={600} o={S.ease('10.96s', 12, 16)}>sixteen lines</Tx> : null}
        </g>
        {/* tray and finds */}
        <g transform={`translate(0,${(1 - tray) * 200})`}>
          <Tray x={TRX} y={TRY} w={TRW} h={TRH} n={4} o={tray} />
          {finds.map(f => {
            if (!S.on(f.k)) return null;
            const p = S.ease(f.k, 20);
            const a = fp(f.b.x + f.b.w / 2, f.b.y + f.b.h / 2);
            const cell = trayCell(TRX, TRY, TRW, TRH, 4, f.cell);
            const tx = cell.x - 130, ty = cell.y;
            const x = lerp(a.x, tx, p), y = lerp(a.y - (1 - tray) * 200, ty, p) - Math.sin(p * Math.PI) * 60;
            return <g key={f.id}>
              <rect x={x - 44} y={y - 30} width={88} height={60} rx={8} fill={rgba(C.slate, 0.3)} stroke={mix(C.slate, C.gold, settle)} strokeWidth={3} />
              <Tx x={x} y={y + 11} s={30} mono c={C.text} a="middle">{f.id}</Tx>
            </g>;
          })}
          <FindTag x={trayCell(TRX, TRY, TRW, TRH, 4, 0).x - 70} y={TRY + 46} p={S.ease('30.80s', 12)} s={28}>debug</FindTag>
          <FindTag x={trayCell(TRX, TRY, TRW, TRH, 4, 2).x - 70} y={TRY + 46} tx={trayCell(TRX, TRY, TRW, TRH, 4, 1).x - 86} ty={TRY + 98} p={S.ease('37.20s', 12)} s={26}>power and ground</FindTag>
          <FindTag x={trayCell(TRX, TRY, TRW, TRH, 4, 3).x - 70} y={TRY + 46} p={S.ease('44.32s', 12)} s={28}>serial port</FindTag>
        </g>
      </Svg>
      {stain > 0 ? <div style={{position: 'absolute', inset: 0, opacity: stain}}><Illus x={1540} y={fp(0, SY + SH + 20).y + 96} t="illustration" /></div> : null}
      <Lb at="18.72s" x={fp(SX, 0).x} y={fp(0, SY + SH + 20).y} s={30} c={C.slate} out="22.00s" wrap w={330}>nearly the processor's size</Lb>
    </>
  );
};

// S2-3: the finds tray emptied onto a plan, which becomes the block diagram
const PL = {x: 1020, y: 220, w: 800, h: 720};
export const F06: React.FC = () => {
  const S = useS();
  const tIn = S.ease('0.88s', 18);
  const tOut = S.ease('14.08s', 18);
  const TX = lerp(-900, 100, tIn) - tOut * 1100, TY = 420, TW = 840, THh = 180;
  const plan = S.ease('1.84s', 22);
  const settle = S.ease('15.44s', 18);
  const cells = ['proc', 'J1', 'J3 J4', 'J5'];
  const caps = ['processor', 'debug', 'power and ground', 'serial port'];
  const leaveK = ['2.72s', '5.60s', '4.32s', '7.12s'];
  const B = {
    proc: {x: 1300, y: 520, w: 240, h: 140, t: 'processor', k: '3.52s'},
    pw: {x: 1060, y: 320, w: 210, h: 100, t: 'power in', k: '4.32s'},
    dbg: {x: 1570, y: 320, w: 210, h: 100, t: 'debug', k: '5.60s'},
    ser: {x: 1570, y: 700, w: 210, h: 100, t: 'serial port', k: '7.12s'},
  } as const;
  const dest = [B.proc, B.dbg, B.pw, B.ser];
  const page = S.ease('17.84s', 18);
  const names = S.ease('19.60s', 14);
  const joins = S.ease('10.76s', 18);
  return (
    <>
      <H color={C.slate} at="0.30s">From the schematic to a block diagram</H>
      <Svg>
        {/* the plan */}
        {plan > 0 ? <g opacity={plan}>
          <rect x={PL.x} y={PL.y} width={PL.w} height={PL.h * plan} rx={10} fill={rgba('#0d0f13', 0.9)} stroke={mix(rgba(STRING, 0.5), C.slate, settle)} strokeWidth={2 + 2 * settle} />
          {Array.from({length: 7}, (_, i) => <line key={i} x1={PL.x + (i + 1) * 100} y1={PL.y} x2={PL.x + (i + 1) * 100} y2={PL.y + PL.h * plan} stroke={rgba(STRING, 0.1)} strokeWidth={1.5} />)}
          {Array.from({length: 6}, (_, i) => (i + 1) * 100 < PL.h * plan ? <line key={'h' + i} x1={PL.x} y1={PL.y + (i + 1) * 100} x2={PL.x + PL.w} y2={PL.y + (i + 1) * 100} stroke={rgba(STRING, 0.1)} strokeWidth={1.5} /> : null)}
          {/* faint copy of the site page beneath */}
          <SitePage x={PL.x + 10} y={PL.y + 150} s={0.48} o={0.3 * S.ease('12.44s', 10) * (1 - S.ease('14.08s', 14))} />
          <Tx x={PL.x + 30} y={PL.y + 56} s={34} c={C.text} o={S.ease('10.76s', 14)}>hardware block diagram</Tx>
          {/* joins */}
          {[`M1165,420 L1165,590 L1300,590`, `M1675,420 L1675,590 L1540,590`, `M1570,750 L1510,750 L1510,660`].map((d, i) => <Draw key={i} d={d} p={joins} c={C.copper} w={5} len={600} o={0.9} />)}
          {/* buses off the edge */}
          {[1380, 1460].map((x, i) => <g key={i}>
            <Draw d={`M${x},${B.proc.y + B.proc.h} L${x},${PL.y + PL.h + 30}`} p={S.ease('8.24s', 16, i * 3)} c={C.copper} w={6} len={400} />
            {S.on('9.28s') ? <path d={`M${x - 12},${PL.y + PL.h + 14} L${x},${PL.y + PL.h + 34} L${x + 12},${PL.y + PL.h + 14}`} fill="none" stroke={C.copper} strokeWidth={5} opacity={S.ease('9.28s', 10)} /> : null}
          </g>)}
          {S.on('9.28s') ? <Tx x={1490} y={900} s={30} c={C.copper} o={S.ease('9.28s', 10)}>buses</Tx> : null}
          {/* boxes drawn as their finds land */}
          {dest.map((b, i) => {
            const p = S.ease(leaveK[i], 18, 10);
            if (p <= 0) return null;
            return <g key={i} opacity={p}>
              <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={12} fill={rgba(C.slate, 0.16)} stroke={C.slate} strokeWidth={4} />
              <Tx x={b.x + b.w / 2} y={b.y + b.h / 2 + 12} s={32} c={C.text} a="middle" o={S.ease(b.k, 12)}>{b.t}</Tx>
            </g>;
          })}
        </g> : null}
        {/* the tray and its finds */}
        <Tray x={TX} y={TY} w={TW} h={THh} n={4} o={tIn} />
        {cells.map((c, i) => {
          const cell = trayCell(TX, TY, TW, THh, 4, i);
          const lv = S.ease(leaveK[i], 18);
          const d = dest[i];
          const x = lerp(cell.x, d.x + d.w / 2, lv), y = lerp(cell.y - 20, d.y + d.h / 2, lv) - Math.sin(lv * Math.PI) * 80;
          return <g key={i} opacity={tIn * (1 - clamp01(lv * 1.3 - 0.3))}>
            <rect x={x - 50} y={y - 34} width={100} height={68} rx={8} fill={rgba(C.slate, 0.3)} stroke={C.slate} strokeWidth={3} />
            <Tx x={x} y={y + 10} s={i === 0 ? 24 : 28} mono c={C.text} a="middle">{c === 'proc' ? 'U1' : c}</Tx>
            {lv < 0.05 ? <Tx x={cell.x} y={TY + THh - 18} s={i === 2 ? 22 : 24} c={C.dim} a="middle" w={600}>{caps[i]}</Tx> : null}
          </g>;
        })}
        {/* the page again, two unread boxes */}
        {page > 0 ? <g opacity={page}>
          <SitePage x={100} y={400} s={0.5}>
            {[[1090, 'SENSOR', '21.36s'], [1330, 'ADC', '22.48s']].map(([x, t, k]) => (
              <g key={t as string}>
                <rect x={x as number} y={392} width={210} height={124} rx={8} fill={rgba(C.dim, 0.18)} stroke={mix(C.dim, C.gold, S.ease(k as string, 10))} strokeWidth={5} />
                <Tx x={(x as number) + 105} y={470} s={44} mono c={mix(C.dim, C.text, S.ease(k as string, 10))} a="middle" o={lerp(0.15, 1, names)}>{t}</Tx>
              </g>
            ))}
          </SitePage>
          <FindTag x={430} y={870} tx={100 + 1195 * 0.5} ty={400 + 520 * 0.5} p={S.ease('24.32s', 12)} s={28}>sensing</FindTag>
          <FindTag x={680} y={870} tx={100 + 1435 * 0.5} ty={400 + 520 * 0.5} p={S.ease('24.32s', 12, 4)} s={28}>analog in</FindTag>
        </g> : null}
      </Svg>
      {S.on('19.60s') ? <Illus x={100} y={350} t="for example" at="19.60s" /> : null}
    </>
  );
};
