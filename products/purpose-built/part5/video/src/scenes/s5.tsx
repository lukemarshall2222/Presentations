// Scenes for section 5: Keep your board safe (S5-1, S5-2, S5-3)
import React from 'react';
import {lightning} from '@remotion/effects/lightning';
import {C, FONT, rgba, useS, Svg, H, rnd} from '../kit';
import {Fx, Illus} from '../fx';
import {Board, BD, bp, Tx, Draw, Mark, IconFleece, IconBag, IconBook, IconCup, IconExt, IconFlame, IconSmoke, IconLaptop, IconStrip, lerp, clamp01, mix, Lb, interpolate, CL} from '../motifs';

// S5-1: the static zap from a charged fleece; the safe desk built round the board
export const F17: React.FC = () => {
  const S = useS();
  const BX = 620, BS = 0.75;
  const raise = S.ease('16.08s', 16) * 28;
  const BY = 466 - raise;
  const board = S.ease('0.48s', 16);
  const desk = S.ease('1.36s', 14);
  const pin = bp(BX, BY, BS, BD.hdr(6));
  const marker = S.on('2.64s') && !S.on('s1') ? (S.on('3.52s') ? 1 : 0.5 + 0.5 * Math.sin((S.f - S.at('2.64s')) / 2)) : 0;
  const fleece = S.ease('4.96s', 14);
  const charge = interpolate(S.f, [S.at('5.60s'), S.at('7.36s')], [0, 1], CL) * (1 - S.ease('8.56s', 16));
  const z0 = S.at('8.56s'), z1 = S.at('9.84s');
  const zapOn = S.f >= z0 && S.f < z1;
  const zapA = interpolate(S.f, [z0, z0 + 3, z1 - 8, z1], [0, 1, 1, 0], CL);
  const scorch = S.ease('10.56s', 10) * (1 - S.ease('s3', 14));
  const safe = S.ease('14.40s', 14);
  const posts = S.ease('15.36s', 12);
  const bag = S.ease('17.84s', 14);
  const mat = S.ease('22.56s', 16);
  const strap = S.ease('26.72s', 12);
  const book = S.ease('28.20s', 14);
  const cup = S.ease('29.52s', 12);
  const spill = interpolate(S.f, [S.at('30.64s'), S.at('31.72s') + 6], [0, 1], CL);
  const FX = {x: 260, y: 280, w: 700, h: 280};
  const fl = {x: 330, y: 360};
  const W = BD.w * BS, Hh = BD.h * BS;
  const DESK = 840;
  return (
    <>
      <H color={C.rose} at="0.30s">The board is the only one you have</H>
      <Svg>
        {/* desk */}
        <line x1={100} y1={DESK} x2={1820} y2={DESK} stroke={C.slate} strokeWidth={4} opacity={board} />
        <rect x={100} y={DESK + 2} width={1720} height={26} fill={rgba('#8a7a66', 0.35 * desk)} />
        {/* mat */}
        {mat > 0 ? <g opacity={mat}><rect x={lerp(1900, BX - 120, mat)} y={DESK - 16} width={W + 240} height={16} rx={4} fill="#202a2a" stroke={C.slate} strokeWidth={2} /></g> : null}
        {/* spill (beneath the raised board) */}
        {spill > 0 ? <path d={`M1340,${DESK - 2} Q${lerp(1340, BX - 60, spill) + 120},${DESK - 30} ${lerp(1340, BX - 60, spill)},${DESK - 6} L${lerp(1340, BX - 60, spill)},${DESK} L1340,${DESK} Z`} fill={rgba('#a07a52', 0.85)} /> : null}
        {/* standoffs */}
        {posts > 0 ? [BX + 30, BX + W - 30].map(x => <rect key={x} x={x - 8} y={BY + Hh} width={16} height={DESK - 16 * mat - (BY + Hh)} fill={C.slate} opacity={posts} />) : null}
        {safe > 0 ? <rect x={BX - 16} y={BY - 16} width={W + 32} height={Hh + 32} rx={28} fill="none" stroke={rgba(C.green, 0.6)} strokeWidth={4} opacity={safe} /> : null}
        <g opacity={board}><Board x={BX} y={BY} s={BS} scorch={scorch} /></g>
        {marker > 0 ? <circle cx={pin.x} cy={pin.y} r={26} fill="none" stroke={C.rose} strokeWidth={5} opacity={marker} /> : null}
        {/* fleece and its charge */}
        <IconFleece x={fl.x} y={fl.y} s={1.6} o={fleece} />
        {charge > 0 ? Array.from({length: 14}, (_, i) => {
          const show = clamp01(charge * 14 - i);
          return show > 0 ? <Tx key={i} x={fl.x - 80 + rnd('px' + i) * 160} y={fl.y - 50 + rnd('py' + i) * 120} s={30} c={C.rose} a="middle" o={show}>+</Tx> : null;
        }) : null}
        {zapOn ? <circle cx={pin.x} cy={pin.y} r={18 + 10 * zapA} fill={rgba(C.rose, 0.5 * zapA)} stroke={C.rose} strokeWidth={4} opacity={zapA} /> : null}
        {S.on('11.08s') && !S.on('s3') ? <Mark x={pin.x + 60} y={pin.y - 70} ok={false} s={48} o={S.ease('11.08s', 8)} /> : null}
        {/* the bag, the strap, the book, the cup */}
        <IconBag x={1480} y={720} s={1.3} o={bag} />
        {strap > 0 ? <g opacity={strap}><ellipse cx={BX + W + 80} cy={DESK - 26} rx={26} ry={12} fill="none" stroke={C.slate} strokeWidth={5} /><path d={`M${BX + W + 106},${DESK - 26} Q${BX + W + 170},${DESK - 70} ${BX + W + 200},${DESK - 30}`} fill="none" stroke={C.slate} strokeWidth={4} /><circle cx={BX + W + 202} cy={DESK - 28} r={6} fill={C.slate} /></g> : null}
        <IconBook x={BX - 200} y={lerp(560, DESK - 14, S.ease('28.20s', 12))} s={1.2} r={lerp(-30, 0, S.ease('28.64s', 6))} o={book} />
        <IconCup x={1360} y={DESK - 30} s={1.1} r={lerp(0, -80, cup)} o={cup} />
      </Svg>
      {zapOn ? <Fx x={FX.x} y={FX.y} w={FX.w} h={FX.h} effects={[lightning({lightningType: 'strike', origin: [(fl.x + 40 - FX.x) / FX.w, (fl.y - FX.y) / FX.h], direction: [clamp01((pin.x - FX.x) / FX.w), clamp01((pin.y - FX.y) / FX.h)], conductivityState: 7, coreColor: '#ffffff', coreRadius: 3, glowColor: '#9fc4ff', glowRadius: 36, glowOpacity: clamp01(0.85 * zapA), coreOpacity: clamp01(0.9 * zapA), seed: 23, complexity: 7})]}>
        <div style={{position: 'absolute', inset: 0}} />
      </Fx> : null}
      <Lb at="10.56s" x={pin.x + 110} y={pin.y - 90} s={30} c={C.red} out="s3">static zap</Lb>
      <Lb at="16.08s" x={BX - 330} y={DESK - 140} s={30} c={C.green}>off the desk</Lb>
      <Lb at="19.40s" x={1400} y={570} s={30} c={C.text}>carry it in this</Lb>
      <Lb at="22.56s" x={BX + W / 2 - 140} y={DESK + 40} s={30} c={C.text}>hardware lives here</Lb>
      <Lb at="26.72s" x={BX + W + 50} y={DESK + 40} s={26} c={C.dim} wt={600}>wrist strap</Lb>
      <Lb at="31.72s" x={1380} y={DESK + 40} s={26} c={C.dim} wt={600}>runs under</Lb>
      {S.on('s3') ? <Illus x={100} y={940} at="s3" /> : null}
    </>
  );
};

// S5-2: one switch darkening all the hardware while the computer stays on
const SLOTS = ['glued and soldered', 'note the right way round', 'one switch stops everything', 'the fire extinguisher'];
export const F18: React.FC = () => {
  const S = useS();
  const BX = 640, BY = 220, BS = 0.66;
  const slotK = ['5.76s', '12.08s', '19.28s', '21.76s'];
  const wire = S.ease('3.36s', 14), glue = S.ease('4.48s', 10), solder = S.ease('5.76s', 10);
  const ghost = S.ease('6.72s', 14) * (1 - S.ease('7.84s', 12));
  const plug = S.ease('9.28s', 12), turn = S.ease('10.08s', 16);
  const photo = S.ease('10.92s', 12);
  const strips = S.ease('13.20s', 14);
  const swOn = S.ease('15.04s', 8);
  const off = S.on('18.80s') && !S.on('20.40s');
  const dark = S.on('19.28s') && !S.on('20.40s');
  const smoke = S.ease('25.92s', 20);
  const pledOut = S.on('27.68s');
  const a = bp(BX, BY, BS, {x: BD.hdr(2).x, y: BD.hdr(2).y + 14}), b = bp(BX, BY, BS, {x: 480, y: 210});
  const arc = `M${a.x},${a.y} Q${(a.x + b.x) / 2},${a.y - 90} ${b.x},${b.y}`;
  const h7 = bp(BX, BY, BS, BD.hdr(7));
  const c2 = bp(BX, BY, BS, {x: BD.chip2.x + BD.chip2.w / 2, y: BD.chip2.y});
  const lightOn = dark ? 0 : 1;
  return (
    <>
      <H color={C.red} at="0.30s">Wires, connectors, an off switch</H>
      <Svg>
        <g opacity={S.ease('0.48s', 14)}><Board x={BX} y={BY} s={BS} pwr={pledOut ? 0 : lightOn} led={lightOn * 0.8} /></g>
        {/* rework wire */}
        <Draw d={arc} p={wire} c={C.copper} w={4} len={500} />
        {glue > 0 ? [0.3, 0.5, 0.7].map(t => { const x = (1 - t) * (1 - t) * a.x + 2 * (1 - t) * t * (a.x + b.x) / 2 + t * t * b.x, y = (1 - t) * (1 - t) * a.y + 2 * (1 - t) * t * (a.y - 90) + t * t * b.y; return <ellipse key={t} cx={x} cy={y} rx={10} ry={7} fill={rgba('#eae6da', 0.75)} opacity={glue} />; }) : null}
        {solder > 0 ? [a, b].map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={8} fill="#c9ced6" opacity={solder} />) : null}
        {ghost > 0 ? <path d={`M${a.x},${a.y} Q${(a.x + b.x) / 2},${a.y - 150} ${b.x - 30},${b.y - 70 * ghost}`} fill="none" stroke={C.copper} strokeWidth={4} strokeDasharray="8 6" opacity={ghost * 0.7} /> : null}
        {/* the unkeyed plug */}
        {plug > 0 && !S.on('13.20s') ? <g opacity={plug * (1 - S.ease('12.60s', 10))} transform={`translate(${h7.x + 30},${h7.y - 6 - 20 * (1 - turn)}) rotate(${180 * turn})`}>
          <rect x={-80} y={-16} width={160} height={32} rx={6} fill={rgba(C.slate, 0.4)} stroke={C.slate} strokeWidth={3} />
          <rect x={-80} y={-16} width={22} height={32} rx={4} fill={C.teal} />
        </g> : null}
        {photo > 0 ? <g opacity={photo}>
          <rect x={390} y={240} width={190} height={150} rx={6} fill="#f1ede4" />
          <rect x={402} y={252} width={166} height={110} fill="#1d2a26" />
          <rect x={420} y={290} width={130} height={26} rx={4} fill={rgba(C.slate, 0.6)} /><rect x={420} y={290} width={18} height={26} rx={3} fill={C.teal} />
          <line x1={580} y1={300} x2={h7.x - 60} y2={h7.y} stroke={C.dim} strokeWidth={2} strokeDasharray="5 5" />
        </g> : null}
        {/* power strips and what they feed */}
        {strips > 0 ? <g opacity={strips}>
          <IconStrip x={520} y={940} s={1.2} on={off ? 0 : swOn} />
          <IconStrip x={1380} y={940} s={1.2} on={1} />
          {off ? <rect x={520 - 156} y={940 - 30} width={52} height={60} rx={8} fill="none" stroke={C.gold} strokeWidth={4} /> : null}
          {/* bench supply */}
          <rect x={230} y={700} width={170} height={110} rx={10} fill="#2a2f39" stroke={C.slate} strokeWidth={3} />
          <rect x={250} y={718} width={90} height={36} rx={4} fill="#0d0f0a" />
          <Tx x={330} y={746} s={26} mono c={C.gold} a="end" o={lightOn}>5.0</Tx>
          <Tx x={315} y={796} s={24} c={C.dim} a="middle" w={600}>supply</Tx>
          {/* scope */}
          <rect x={460} y={690} width={190} height={130} rx={10} fill="#2a2f39" stroke={C.slate} strokeWidth={3} />
          <rect x={475} y={705} width={160} height={78} rx={4} fill="#05070a" />
          {lightOn ? <path d="M485,760 L520,760 L520,730 L555,730 L555,760 L590,760 L590,730 L625,730" fill="none" stroke={C.gold} strokeWidth={3} /> : null}
          <Tx x={555} y={812} s={24} c={C.dim} a="middle" w={600}>scope</Tx>
          {[[315, 810], [555, 820], [BX + 120, BY + BD.h * BS]].map(([x, y], i) => <path key={i} d={`M${x},${y} L${x},${870} L${400 + i * 60},${870} L${400 + i * 60},918`} fill="none" stroke={C.slate} strokeWidth={4} />)}
          <IconLaptop x={1380} y={780} s={1.3} screen={1} />
          <path d="M1380,830 L1380,918" fill="none" stroke={C.slate} strokeWidth={4} />
        </g> : null}
        {/* smoke and flames */}
        <g opacity={S.ease('24.48s', 12)}><IconFlame x={260} y={420} s={0.9} />
          <line x1={210} y1={470} x2={310} y2={370} stroke={C.dim} strokeWidth={5} /></g>
        {smoke > 0 ? <IconSmoke x={c2.x} y={c2.y - 40 - 40 * smoke} s={1} o={smoke} /> : null}
      </Svg>
      {/* the habit slots */}
      {SLOTS.map((t, i) => {
        const on = S.on(slotK[i]);
        return (
          <div key={i} style={{position: 'absolute', left: 1180, top: 230 + i * 112, width: 640, height: 92, borderRadius: 14, boxSizing: 'border-box', border: on ? `2px solid ${rgba(C.text, 0.4)}` : `2px dashed ${C.line}`, background: on ? rgba(C.panel2, 0.9) : 'transparent', opacity: S.ease('1.60s', 12, i * 3), display: 'flex', alignItems: 'center', gap: 18, padding: '0 20px', fontFamily: FONT}}>
            <div style={{fontSize: 30, fontWeight: 800, color: C.bg, background: C.dim, borderRadius: 999, width: 46, height: 46, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i + 1}</div>
            <div style={{fontSize: 32, fontWeight: 700, color: C.text, opacity: on ? S.ease(slotK[i], 12) : 0}}>{t}</div>
          </div>
        );
      })}
      <Svg><IconExt x={1760} y={566} s={0.8} o={S.ease('21.76s', 12)} /></Svg>
      {S.on('13.20s') ? <Illus x={100} y={980} at="13.20s" /> : null}
      <Lb at="25.92s" x={BX + 200} y={BY + BD.h * BS + 18} s={28} c={C.dim}>a little puff of smoke</Lb>
    </>
  );
};

// S5-3: a balance beam that only tips when the third board lands
export const F19: React.FC = () => {
  const S = useS();
  const s0 = 0.4;
  const home = [{x: 200, y: 240}, {x: 780, y: 240}, {x: 1360, y: 240}];
  const appear = [S.ease('0.48s', 14), S.ease('0.64s', 14), S.ease('1.92s', 14)];
  // the beam
  const beam = S.ease('8.96s', 14) * (1 - S.ease('22.16s', 14));
  const PVX = 960, PVY = 760, HALF = 470;
  let tilt = 0;
  tilt = lerp(tilt, -9, S.ease('9.84s', 14));
  tilt = lerp(tilt, 0, S.ease('12.52s', 14));
  tilt = lerp(tilt, -9, S.ease('17.04s', 14));
  const rad = (tilt * Math.PI) / 180;
  const panL = {x: PVX - HALF * Math.cos(rad), y: PVY - HALF * Math.sin(rad) - 10};
  const panR = {x: PVX + HALF * Math.cos(rad), y: PVY + HALF * Math.sin(rad) - 10};
  const bs = 0.3, bw = BD.w * bs, bh = BD.h * bs;
  const onPan = (pan: {x: number; y: number}, dx: number) => ({x: pan.x - bw / 2 + dx, y: pan.y + 60 - bh});
  // board positions
  const pos = (i: number) => {
    let x = home[i].x, y = home[i].y, s = s0;
    const go = (k: string, t: {x: number; y: number}, ts: number, d = 14) => { const p = S.ease(k, d); x = lerp(x, t.x, p); y = lerp(y, t.y, p); s = lerp(s, ts, p); };
    if (i === 0) { go('9.84s', onPan(panL, -70), bs); go('17.04s', onPan(panL, -125), bs, 1); }
    if (i === 1) go('11.04s', onPan(panR, 0), bs);
    if (i === 2) { go('15.28s', {x: PVX - bw / 2, y: 420}, bs, 16); go('17.04s', onPan(panL, 110), bs); }
    // after the beam: back in a row under one test line
    if (S.on('22.16s')) { const p = S.ease('22.16s', 18); x = lerp(x, home[i].x, p); y = lerp(y, home[i].y + 220, p); s = lerp(s, s0, p); }
    if (i === 0) {
      go('26.80s', {x: 1520, y: 760}, 0.3, 16);
      const back = S.ease('28.56s', 16); x = lerp(x, home[0].x, back); y = lerp(y, home[0].y + 220, back); s = lerp(s, s0, back);
      const away = S.ease('30.96s', 16); x = lerp(x, 160, away); y = lerp(y, 780, away); s = lerp(s, 0.28, away);
    }
    if (i === 1) { const p = S.ease('30.96s', 16); x = lerp(x, home[0].x, p); y = lerp(y, home[0].y + 220, p); }
    if (i === 0) {
      // during the beam's life board 1 follows the left pan
      if (S.on('9.84s') && !S.on('22.16s')) { const t = onPan(panL, S.on('17.04s') ? -125 : -70); const p = S.ease('9.84s', 14); x = lerp(home[0].x, t.x, p); y = lerp(home[0].y, t.y, p); s = lerp(s0, bs, p); }
    }
    if (i === 1 && S.on('11.04s') && !S.on('22.16s')) { const t = onPan(panR, 0); const p = S.ease('11.04s', 14); x = lerp(home[1].x, t.x, p); y = lerp(home[1].y, t.y, p); s = lerp(s0, bs, p); }
    if (i === 2 && S.on('17.04s') && !S.on('22.16s')) { const t = onPan(panL, 110); const p = S.ease('17.04s', 14); x = lerp(PVX - bw / 2, t.x, p); y = lerp(420, t.y, p); s = bs; }
    return {x, y, s};
  };
  const marks: [number, string, boolean][] = [[0, '9.84s', false], [1, '12.52s', true], [2, '17.04s', false]];
  const ring = S.on('4.36s') ? S.ease('4.36s', 12) * (1 - S.ease('8.20s', 12)) : 0;
  const line = S.ease('22.16s', 18, 10) * (1 - S.ease('26.80s', 10) * 0);
  return (
    <>
      <H color={C.green} at="0.30s">Ask for a spare, or two</H>
      <Svg>
        {/* the beam */}
        {beam > 0 ? <g opacity={beam}>
          <path d={`M${PVX},${PVY} L${PVX - 50},${PVY + 140} L${PVX + 50},${PVY + 140} Z`} fill={rgba(C.slate, 0.2)} stroke={C.slate} strokeWidth={4} />
          <line x1={panL.x} y1={panL.y + 10} x2={panR.x} y2={panR.y + 10} stroke={C.slate} strokeWidth={10} strokeLinecap="round" />
          {[panL, panR].map((p, i) => <g key={i}><line x1={p.x} y1={p.y + 10} x2={p.x - 120} y2={p.y + 60} stroke={C.dim} strokeWidth={2} /><line x1={p.x} y1={p.y + 10} x2={p.x + 120} y2={p.y + 60} stroke={C.dim} strokeWidth={2} /><path d={`M${p.x - 150},${p.y + 60} L${p.x + 150},${p.y + 60} L${p.x + 120},${p.y + 76} L${p.x - 120},${p.y + 76} Z`} fill={rgba(C.slate, 0.3)} stroke={C.slate} strokeWidth={3} /></g>)}
          {S.on('13.92s') && !S.on('s3') ? <Tx x={PVX} y={PVY - 40} s={64} c={C.dim} a="middle" w={800} o={S.ease('13.92s', 10)}>?</Tx> : null}
        </g> : null}
        {/* demo stand */}
        {S.on('26.80s') ? <g opacity={S.ease('26.80s', 12) * (1 - S.ease('28.56s', 12))}><rect x={1490} y={830} width={280} height={18} rx={6} fill={C.slate} /><line x1={1630} y1={848} x2={1630} y2={940} stroke={C.slate} strokeWidth={8} /><line x1={1570} y1={940} x2={1690} y2={940} stroke={C.slate} strokeWidth={8} /></g> : null}
        {/* one test line */}
        {line > 0 && S.on('22.16s') ? <g opacity={line}><line x1={180} y1={405} x2={1740} y2={405} stroke={C.green} strokeWidth={4} strokeDasharray="14 10" /><Tx x={180} y={388} s={30} c={C.green}>one test, every board</Tx></g> : null}
        {/* boards */}
        {[0, 1, 2].map(i => {
          const p = pos(i);
          return <g key={i} opacity={appear[i]}>
            <Board x={p.x} y={p.y} s={p.s} />
            <Tx x={p.x + 20} y={p.y - 14} s={30} c={C.text}>{i + 1}</Tx>
            {marks.filter(m => m[0] === i).map(([, k, ok]) => S.on(k) && !S.on('22.16s') ? <Mark key={k} x={p.x + BD.w * p.s - 10} y={p.y - 6} ok={ok} s={40} o={S.ease(k, 8)} /> : null)}
            {i === 0 && S.on('30.44s') ? <Draw d={`M${p.x + BD.w * p.s - 60},${p.y + 4} L${p.x + BD.w * p.s - 40},${p.y + 30} L${p.x + BD.w * p.s - 52},${p.y + 44} L${p.x + BD.w * p.s - 30},${p.y + 70}`} p={S.ease('30.44s', 12)} c={C.dim} w={3} len={120} /> : null}
          </g>;
        })}
        {/* odd one out */}
        {S.on('18.96s') && !S.on('22.16s') ? (() => { const p = pos(1); return <ellipse cx={p.x + bw / 2} cy={p.y + bh / 2} rx={bw / 2 + 40} ry={bh / 2 + 40} fill="none" stroke={C.gold} strokeWidth={4} opacity={S.ease('18.96s', 10)} />; })() : null}
        {/* magnifier ring over board 1 */}
        {ring > 0 ? <g opacity={ring}>
          <line x1={home[0].x + 140} y1={home[0].y + 150} x2={330} y2={520} stroke={C.slate} strokeWidth={3} />
          <circle cx={330} cy={680} r={160} fill="#0d0f13" stroke={C.slate} strokeWidth={6} />
          {Array.from({length: 4}, (_, r) => Array.from({length: 7}, (_, c) => {
            const dull = r === 2 && c === 4 && S.on('6.24s');
            return <circle key={r + '-' + c} cx={210 + c * 40} cy={620 + r * 40} r={12} fill={dull ? '#6b6f76' : '#d7dbe2'} stroke={dull ? C.dim : '#ffffff'} strokeWidth={1.5} opacity={Math.hypot(210 + c * 40 - 330, 620 + r * 40 - 680) < 140 ? 1 : 0} />;
          }))}
          {S.on('7.20s') ? <Tx x={370} y={720} s={44} c={C.dim} a="middle" w={800}>?</Tx> : null}
        </g> : null}
      </Svg>
      {ring > 0 ? <div style={{position: 'absolute', inset: 0, opacity: ring}}><Lb at="7.20s" x={510} y={650} s={30} c={C.dim}>solder joints: hard to test</Lb></div> : null}
      <Lb at="18.96s" x={1330} y={486} s={32} c={C.gold} out="22.16s">the odd one out</Lb>
      <Lb at="26.80s" x={1500} y={960} s={30} c={C.text} out="28.56s">demo</Lb>
      <Lb at="30.96s" x={home[0].x} y={680} s={32} c={C.green}>the spare</Lb>
      {beam > 0 ? <div style={{position: 'absolute', inset: 0, opacity: beam}}><Illus x={1560} y={940} /></div> : null}
    </>
  );
};
