// Scenes for section 1: Narrow job, tight limits (S1-1, S1-2)
import React from 'react';
import {C, rgba, useS, In, H, Svg} from '../kit';
import {Illus} from '../fx';
import {Lb, Tx, Mcu, Battery, Coin, Periph, Hex, HEXW, Bee, SatI, Whale, Scope, Mark, Draw, poly, lerp, clamp01, mix, bump, txt, HONEY} from '../motifs';

// S1-1: a parts catalogue where a chip comes whole
const CAT = [['timer', 'ADC'], ['timer', 'ADC', 'GPIO'], ['timer', 'serial', 'GPIO']];
export const F03: React.FC = () => {
  const S = useS();
  const BX = 200, BY = 350, BW = 520, BH = 420;
  const tight = S.ease('3.52s', 20);
  const big = S.ease('4.80s', 18) * (1 - 0.75 * S.ease('8.16s', 20));
  const wind = S.ease('11.04s', 24);
  const shortM = S.ease('13.76s', 18);
  const catIn = S.ease('17.68s', 24);
  const need = S.ease('19.20s', 16);
  const pick = S.ease('21.92s', 26);
  const lit = S.ease('21.92s', 8);
  const greyG = S.ease('23.44s', 12);
  const gap = S.ease('24.48s', 10);
  const CX = 1080 + (1 - catIn) * 300, CY = 330;
  const cellXY = (r: number, c: number) => ({x: CX + 150 + c * 330, y: CY + 70 + r * 150});
  // the picked cell: slower, timer · ADC · GPIO
  const pc = cellXY(1, 0);
  const tgt = {x: BX + 40, y: BY + 250};
  const ox = lerp(pc.x + 16, tgt.x, pick), oy = lerp(pc.y + 30, tgt.y, pick);
  const ang = -120 + 0 - 70 * wind;
  return (
    <>
      <H color={C.slate} at="0.30s">The hardware is cut to fit</H>
      <Svg>
        {/* the general-purpose outline, then the job's tight outline */}
        {big > 0 ? <rect x={110} y={250} width={900} height={760} rx={30} fill="none" stroke={rgba(C.dim, 0.7)} strokeWidth={3} strokeDasharray="10 10" opacity={big} /> : null}
        {tight > 0 ? <rect x={lerp(120, BX - 40, tight)} y={lerp(260, BY - 44, tight)} width={lerp(880, BW + 80, tight)} height={lerp(740, BH + 88, tight)} rx={26} fill="none" stroke={C.gold} strokeWidth={4} opacity={tight} /> : null}
        {S.on('0.72s') ? (
          <g opacity={S.lin('0.72s', 10)}>
            <Mcu x={BX} y={BY} w={BW} h={BH} pins={9} label="microcontroller" ls={26} />
            {/* clock dial */}
            <circle cx={BX + 90} cy={BY + 100} r={52} fill={rgba(C.gold, 0.06)} stroke={C.gold} strokeWidth={3} />
            {Array.from({length: 9}, (_, i) => { const a = (-210 + i * 30) * Math.PI / 180; return <line key={i} x1={BX + 90 + 40 * Math.cos(a)} y1={BY + 100 + 40 * Math.sin(a)} x2={BX + 90 + 50 * Math.cos(a)} y2={BY + 100 + 50 * Math.sin(a)} stroke={C.gold} strokeWidth={3} />; })}
            <line x1={BX + 90} y1={BY + 100} x2={BX + 90 + 40 * Math.cos(ang * Math.PI / 180 + Math.PI)} y2={BY + 100 + 40 * Math.sin(ang * Math.PI / 180 + Math.PI)} stroke={C.gold} strokeWidth={5} strokeLinecap="round" />
            <Tx x={BX + 90} y={BY + 190} s={24} c={C.dim} w={600}>clock</Tx>
            {/* memory strip */}
            <rect x={BX + 190} y={BY + 72} width={lerp(290, 130, shortM)} height={50} rx={6} fill={rgba(C.violet, 0.12)} stroke={C.violet} strokeWidth={3} />
            {Array.from({length: 10}, (_, i) => i * 29 + 8 < lerp(290, 130, shortM) - 10 ? <line key={i} x1={BX + 190 + (i + 1) * 29} y1={BY + 78} x2={BX + 190 + (i + 1) * 29} y2={BY + 116} stroke={rgba(C.violet, 0.5)} strokeWidth={2} /> : null)}
            <Tx x={BX + 190} y={BY + 156} s={24} c={C.dim} a="start" w={600}>memory</Tx>
            <Tx x={BX + 40} y={BY + 236} s={24} c={C.dim} a="start" w={600}>peripherals</Tx>
          </g>
        ) : null}
        {S.on('15.60s') ? <g opacity={S.lin('15.60s', 8)}><Coin x={BX + 255} y={BY + 60 - 6 * S.sp('15.60s')} s={0.9} /></g> : null}
        {/* battery */}
        {S.on('11.04s') ? <g opacity={S.lin('11.04s', 10)}><Battery x={880} y={420} s={1.1} level={lerp(0.5, 0.75, S.ease('12.00s', 14))} /><Tx x={880} y={480} s={24} c={C.dim} w={600}>battery</Tx></g> : null}
        {/* a column of coins, one per unit built */}
        {S.on('16.16s') ? Array.from({length: 9}, (_, i) => S.on('16.16s', i * 2) ? <Coin key={i} x={880} y={880 - i * 16} s={0.9} o={S.lin('16.16s', 5, i * 2)} /> : null) : null}
        {S.on('16.16s') ? <Tx x={880} y={930} s={24} c={C.dim} w={600} o={S.lin('16.16s', 10)}>one per unit</Tx> : null}
        {/* the catalogue */}
        {catIn > 0 ? (
          <g opacity={catIn}>
            <Tx x={CX + 315} y={CY + 26} s={28} c={C.gold} w={700}>slower</Tx>
            <Tx x={CX + 645} y={CY + 26} s={28} c={C.gold} w={700}>faster</Tx>
            {CAT.map((set, r) => [0, 1].map(c => {
              const {x, y} = cellXY(r, c);
              const isPick = r === 1 && c === 0;
              return (
                <g key={`${r}${c}`}>
                  <rect x={x} y={y} width={320} height={130} rx={14} fill={isPick ? rgba(C.gold, 0.1 * lit) : rgba(C.panel2, 0.6)} stroke={isPick ? mix(C.line, C.gold, lit) : C.line} strokeWidth={3} />
                  {!(isPick && pick > 0) ? set.map((b, k) => <Periph key={b} x={x + 16 + k * 100} y={y + 30} w={92} label={b} />) : null}
                </g>
              );
            }))}
          </g>
        ) : null}
        {/* the job's needs: matches no single cell */}
        {need > 0 ? (
          <g opacity={need * (1 - 0.6 * pick)}>
            <rect x={CX + 330} y={860} width={400} height={110} rx={14} fill="none" stroke={C.gold} strokeWidth={3} strokeDasharray="10 8" />
            {['timer', 'ADC', 'serial'].map((b, k) => <Periph key={b} x={CX + 350 + k * 124} y={882} w={110} label={b} c={C.gold} />)}
          </g>
        ) : null}
        {/* the picked chip's blocks, sliding into the board */}
        {pick > 0 ? (
          <g>
            {CAT[1].map((b, k) => <Periph key={b} x={ox + k * 100} y={oy} w={92} label={b} grey={b === 'GPIO' ? greyG : 0} />)}
            {gap > 0 ? <Periph x={tgt.x + 300} y={tgt.y} w={110} label="serial" dash o={gap} /> : null}
          </g>
        ) : null}
      </Svg>
      <Lb at="3.52s" x={BX - 40} y={BY - 92} s={28} c={C.gold} out="8.16s">the job</Lb>
      <Lb at="4.80s" x={600} y={262} s={26} c={C.dim} wt={600} out="8.16s">general-purpose computer</Lb>
      <Lb at="8.16s" x={150} y={880} s={30} c={C.dim} wt={600} out="17.68s">less support for anything outside the job</Lb>
      <Lb at="19.20s" x={1100} y={896} s={28} c={C.gold}>the job needs</Lb>
      <Lb at="24.48s" x={150} y={880} s={34} c={C.text}>live with what it leaves out</Lb>
      <Illus x={1660} y={250} t="illustration" at="15.60s" />
    </>
  );
};

// S1-2: three runs on one line, a shrinking time bar, the comb working round a dead patch, a banner
const LY = (i: number) => 240 + i * 185;
const LH = 170;
const LANES: [string, string, string][] = [['deterministic', 'exactly the same, every time', '3.32s'], ['real-time', 'always fast enough', '7.28s'], ['fault-tolerant', 'degrading gracefully', '11.60s'], ['fail loudly', 'stop, and say so', '21.28s']];
const COMB: [number, number][] = [];
for (let r = 0; r < 3; r++) for (let c = 0; c < 7; c++) COMB.push([r, c]);
const DEAD = [9, 10, 16];
export const F04: React.FC = () => {
  const S = useS();
  const comp = S.ease('32.08s', 30);
  const sc = lerp(1, 0.76, comp);
  const strip = S.ease('35.28s', 22);
  const widen = S.ease('36.48s', 18);
  // lane 1 run shape
  const run = (y: number) => poly([[520, y + 120], [600, y + 120], [600, y + 50], [760, y + 50], [760, y + 120], [880, y + 120], [880, y + 70], [1040, y + 70], [1040, y + 120], [1200, y + 120], [1200, y + 50], [1300, y + 50], [1300, y + 120], [1400, y + 120]]);
  // lane 2: event and deadline bar
  const barP = S.on('9.96s') ? Math.min(S.lin('9.96s', 50), S.lin('9.96s', 50) * 0 + clamp01((Math.min(S.f, S.at('10.32s', 10)) - S.at('9.96s')) / 50)) : 0;
  const resp = S.ease('10.32s', 10, 6);
  // lane 3: comb
  const fail = S.ease('17.68s', 12);
  const route = S.ease('18.72s', 30);
  const shade = S.ease('19.68s', 18);
  const y3 = LY(2);
  const cell = (r: number, c: number) => ({x: 980 + c * HEXW(24) + (r % 2) * HEXW(24) / 2, y: y3 + 40 + r * 36});
  // bees: three on a short path over the comb, routing round the dead cells after "keeps"
  const beeAt = (k: number) => {
    const t = (S.f / 30) * 0.5 + k * 0.33;
    const ph = t - Math.floor(t);
    const live = [[0, 0], [0, 3], [1, 1], [2, 0], [2, 4], [0, 6], [1, 6], [2, 6]];
    const path = route > 0.5 ? [[0, 0], [0, 6], [2, 6], [2, 0]] : [[0, 1], [1, 3], [2, 2], [1, 5]];
    void live;
    const i = Math.floor(ph * path.length), f = ph * path.length - i;
    const a = cell(path[i][0], path[i][1]), b = cell(path[(i + 1) % path.length][0], path[(i + 1) % path.length][1]);
    return {x: lerp(a.x, b.x, f), y: lerp(a.y, b.y, f) - 6};
  };
  const beesOn = S.on('13.84s') && !S.on('21.28s');
  const y4 = LY(3);
  const frozen = S.on('22.48s');
  const tr = S.f / 30;
  const ecg = (x0: number, w: number, y: number, ph: number, flat: boolean) => {
    const pts: [number, number][] = [];
    for (let x = 0; x <= w; x += 6) {
      const u = ((x / w) * 3 + ph) % 1;
      let v = 0;
      if (!flat) { if (u > 0.4 && u < 0.45) v = -36; else if (u > 0.45 && u < 0.5) v = 26; else if (u > 0.5 && u < 0.54) v = -8; }
      pts.push([x0 + x, y + v]);
    }
    return poly(pts);
  };
  const ecgPh = frozen ? S.at('22.48s') / 30 * 0.6 : tr * 0.6;
  return (
    <>
      <H color={C.blue} at="0.30s">The software has limits too</H>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `scale(${sc})`, transformOrigin: '960px 240px'}}>
        <Svg>
          {[0, 1, 2, 3].map(i => {
            if (!S.on('0.96s', i * 3)) return null;
            const y = LY(i);
            const o = S.lin('0.96s', 10, i * 3);
            return (
              <g key={i} opacity={o}>
                {i < 2 ? <Scope x={480} y={y} w={1340} h={LH} /> : <rect x={480} y={y} width={1340} height={LH} rx={18} fill={rgba(C.panel, 0.6)} stroke={C.line} strokeWidth={3} />}
              </g>
            );
          })}
          {/* lane 1: three runs, one line */}
          <Draw d={run(LY(0))} p={S.ease('3.32s', 30)} c={C.gold} w={6} />
          <Draw d={run(LY(0))} p={S.ease('5.44s', 24)} c="#ffe2a8" w={3} />
          <Draw d={run(LY(0))} p={S.ease('6.40s', 20)} c="#fff4dc" w={1.5} />
          {/* lane 2: the event, the time allowed, the response */}
          {S.on('9.96s') ? (
            <g>
              <line x1={640} y1={LY(1) + 30} x2={640} y2={LY(1) + 140} stroke={C.rose} strokeWidth={5} opacity={S.lin('9.96s', 6)} />
              <circle cx={640} cy={LY(1) + 30 - 20 * (1 - S.sp('9.96s'))} r={11} fill={C.rose} />
              <rect x={660} y={LY(1) + 70} width={Math.max(0, 600 * (1 - barP))} height={34} rx={8} fill={rgba(C.gold, 0.75)} />
              <rect x={660} y={LY(1) + 70} width={600} height={34} rx={8} fill="none" stroke={rgba(C.gold, 0.5)} strokeWidth={2} />
            </g>
          ) : null}
          {resp > 0 ? <g opacity={resp}><line x1={760} y1={LY(1) + 40} x2={760} y2={LY(1) + 140} stroke={C.green} strokeWidth={5} /><Mark x={760} y={LY(1) + 22} ok s={0.8} /></g> : null}
          {/* lane 3: the comb works round a dead patch */}
          {S.on('13.84s') ? <g opacity={S.lin('13.84s', 10)}><SatI x={600} y={y3 + 70} s={0.9} /></g> : null}
          {S.on('14.72s') ? <g opacity={S.lin('14.72s', 10)}><Whale x={780} y={y3 + 74} s={0.9} /></g> : null}
          {S.on('13.84s') ? COMB.map(([r, c], i) => {
            const {x, y} = cell(r, c);
            const dead = DEAD.includes(i);
            const col = dead ? mix(HONEY, '#2a2d33', fail) : mix(HONEY, '#8a6a2c', shade);
            return <Hex key={i} x={x} y={y} r={24} fill={col} fo={dead ? 0.9 : 0.7} sw={2.5} o={S.lin('13.84s', 10, i)} />;
          }) : null}
          {fail > 0 ? DEAD.map(i => { const {x, y} = cell(COMB[i][0], COMB[i][1]); return <Mark key={i} x={x} y={y} s={0.6} o={fail} />; }) : null}
          {beesOn ? [0, 1, 2].map(k => { const b = beeAt(k); return <Bee key={k} x={b.x} y={b.y} s={0.7} fold={0.6} />; }) : null}
          {/* lane 4: a banner, not a silence */}
          {S.on('21.28s') ? (
            <g opacity={S.lin('21.28s', 10)}>
              <rect x={540} y={y4 + 18} width={460} height={134} rx={14} fill={rgba(C.slate, 0.1)} stroke={C.slate} strokeWidth={4} />
              <rect x={556} y={y4 + 32} width={428} height={106} rx={8} fill="#0d1016" />
              <path d={ecg(566, 408, y4 + 92, ecgPh, false)} fill="none" stroke={C.green} strokeWidth={3} />
              {S.on('25.28s') ? <g opacity={S.lin('25.28s', 8)}><rect x={556} y={y4 + 32} width={428} height={106} rx={8} fill={C.red} /><Tx x={770} y={y4 + 96} s={28} c="#fff" w={800}>STOPPED: CHECK THE LEADS</Tx></g> : null}
            </g>
          ) : null}
          {S.on('28.16s') ? (
            <g opacity={S.lin('28.16s', 10)}>
              <rect x={1080} y={y4 + 18} width={300} height={134} rx={14} fill={rgba(C.slate, 0.05)} stroke={rgba(C.slate, 0.5)} strokeWidth={3} />
              <rect x={1094} y={y4 + 32} width={272} height={106} rx={8} fill="#0d1016" />
              <path d={`M1104,${y4 + 92} L1356,${y4 + 92}`} stroke={rgba(C.green, 0.4)} strokeWidth={3} />
              <line x1={1070} y1={y4 + 160} x2={1390} y2={y4 + 10} stroke={C.dim} strokeWidth={6} strokeLinecap="round" opacity={S.ease('28.16s', 10, 6)} />
            </g>
          ) : null}
        </Svg>
        {LANES.map(([t, sub, k], i) => (
          <In key={t} at={k} x={100} y={LY(i) + 34} w={370} from="left">
            <div style={txt(38, 800, C.text)}>{t}</div>
            <div style={{...txt(32, 500, C.dim), marginTop: 6, whiteSpace: 'normal'}}>{sub}</div>
          </In>
        ))}
        <Lb at="6.40s" x={1460} y={LY(0) + 60} s={32} c={C.gold}>three runs, one line</Lb>
        <Lb at="10.32s" x={1300} y={LY(1) + 64} s={32} c={C.green}>fast enough</Lb>
        <Lb at="15.84s" x={520} y={y3 + 118} s={32} c={C.dim} wt={600}>no one can reach it</Lb>
        <Lb at="19.68s" x={1460} y={y3 + 62} s={32} c={HONEY}>degrading gracefully</Lb>
        <Lb at="28.16s" x={1420} y={y4 + 62} s={32} c={C.text}>never fail quietly</Lb>
        <Illus x={1620} y={y3 + 12} t="illustration" at="13.84s" />
      </div>
      {/* the piece between */}
      <Svg>
        {strip > 0 ? (
          <g opacity={strip}>
            <rect x={100} y={830} width={lerp(780, 740, widen)} height={110} rx={16} fill={rgba(C.slate, 0.18)} stroke={C.slate} strokeWidth={4} />
            <rect x={lerp(1040, 1080, widen)} y={830} width={1820 - lerp(1040, 1080, widen)} height={110} rx={16} fill={rgba(C.blue, 0.16)} stroke={C.blue} strokeWidth={4} />
            <rect x={lerp(880, 840, widen) + 14} y={830} width={lerp(1040, 1080, widen) - lerp(880, 840, widen) - 28} height={110} rx={10} fill={rgba(C.gold, 0.06)} stroke={C.gold} strokeWidth={4} />
            <Tx x={140} y={898} s={36} c={C.slate} a="start" w={800}>hardware</Tx>
            <Tx x={1780} y={898} s={36} c={C.blue} a="end" w={800}>application</Tx>
          </g>
        ) : null}
      </Svg>
      <Lb at="36.48s" x={760} y={960} w={400} center s={30} c={C.gold}>the piece between</Lb>
    </>
  );
};
