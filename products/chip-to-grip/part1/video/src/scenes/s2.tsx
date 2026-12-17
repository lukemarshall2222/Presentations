// Scenes for section 2: Kinds, traits and where they live (S2-1 … S2-4)
import React from 'react';
import {venetianBlinds} from '@remotion/effects/venetian-blinds';
import {scale} from '@remotion/effects/scale';
import {C, FONT, MONO, rgba, useS, H, Svg} from '../kit';
import {Fx} from '../fx';
import {R, txt, lerp, clamp01, mix, Cap, Notes, Pill, Tx, ChipG, Loop, loopGeo, Arm, Rover, Cross, Tick} from '../motifs';

// ------------------------------------------------------------------ S2-1 · word size, and the venetian blind
const SW = 46; // one slat
const EX = '1011001001110101110010010110001110100110010111010001101101001110'; // example bits (for example)
const WORD = '01000001100110000000000000000000';
export const F09: React.FC = () => {
  const S = useS();
  const decX = (i: number) => 220 + i * 246; // 1960s … 2020s
  const mk = S.on('9.84s') ? lerp(decX(0), decX(1), S.ease('9.84s', 18)) : decX(0);
  const apollo = S.on('9.84s') ? 1 - S.lin('9.84s', 14) : 1;
  const cap = S.on('4.68s') ? S.ease('4.68s', S.at('6.00s') - S.at('4.68s')) : 0;
  // the blind: 4, 8, 16, 32 slats; then 64 (two rows); then back to 32
  const nOf = () => (S.on('16.16s') ? 32 : S.on('14.88s') ? 16 : S.on('14.00s') ? 8 : 4);
  const n = S.on('11.92s') ? nOf() : 0;
  const grow = (k: string) => S.ease(k, 10);
  const nEff = S.on('16.16s') ? lerp(16, 32, grow('16.16s')) : S.on('14.88s') ? lerp(8, 16, grow('14.88s')) : S.on('14.00s') ? lerp(4, 8, grow('14.00s')) : 4;
  const two = S.on('21.12s') ? S.ease('21.12s', 16) * (S.on('28.08s') ? 1 - S.ease('28.08s', 16) : 1) : 0; // the second row of 32
  const sh = two; // the blind shrinks aside for the phone
  const phone = S.on('22.32s') ? S.lin('22.32s', 10) * (S.on('28.08s') ? 1 - S.lin('28.08s', 10) : 1) : 0;
  const bitsO = S.on('12.24s') ? S.lin('12.24s', 10) * (S.on('28.08s') ? 1 - S.lin('28.08s', 10) : 1) : 0;
  const BW = nEff * SW, BX = 960 - BW / 2, BY = 350, BH = 380;
  const fxOn = S.on('28.96s') && !S.on('31.36s');
  const prog = S.on('28.96s') ? clamp01(S.lin('28.96s', S.at('31.36s') - S.at('28.96s'))) : 0;
  const lit = S.on('32.64s') ? S.lin('32.64s', 8) : 0;
  const rowH = lerp(BH, 180, two);
  const slat = (i: number, row: number, k: number) => {
    const drop = i < n ? (k === 0 ? 1 : 1) : 0;
    if (!drop) return null;
    const newIdx = i >= 16 ? '16.16s' : i >= 8 ? '14.88s' : i >= 4 ? '14.00s' : '11.92s';
    const dp = row === 1 ? two : S.ease(newIdx, 12);
    const x = BX + i * SW, y = BY + row * (rowH + 20);
    return (
      <g key={`${row}-${i}`} opacity={clamp01(dp * 1.5)}>
        <rect x={x + 2} y={y} width={SW - 4} height={rowH * dp} rx={4} fill={mix('#2b3039', '#3a404b', (i % 2) * 0.4)} stroke={rgba(R.paper, 0.6)} strokeWidth={2} />
        <line x1={x + SW / 2} y1={y} x2={x + SW / 2} y2={y + rowH * dp} stroke={rgba(R.paper, 0.15)} strokeWidth={2} />
        {bitsO > 0 && dp > 0.9 ? <text x={x + SW / 2} y={y + rowH / 2 + 12} textAnchor="middle" fill={R.decide} opacity={bitsO} fontFamily={MONO} fontWeight={700} fontSize={32}>{EX[(row * 32 + i) % 64]}</text> : null}
      </g>
    );
  };
  return (
    <>
      <H color={C.blue} at="0.10s">Word size grows</H>
      <Notes items={[{t: 'illustration', at: '4.68s'}, {t: 'for example', at: '12.24s'}]} />
      <Svg>
        {/* the year line: gone once the voice is done with the decades (on "Then 8") */}
        <g opacity={S.lin('1.76s', 12) * (S.on('13.76s') ? 1 - S.lin('13.76s', 12) : 1)}>
          <line x1={160} y1={975} x2={1760} y2={975} stroke={R.dim} strokeWidth={3} />
          {Array.from({length: 7}, (_, i) => <g key={i}><line x1={decX(i)} y1={965} x2={decX(i)} y2={985} stroke={R.dim} strokeWidth={3} /><text x={decX(i)} y={955} textAnchor="middle" fill={R.dim} fontFamily={FONT} fontWeight={600} fontSize={24}>{1960 + i * 10}s</text></g>)}
          <circle cx={mk} cy={975} r={12} fill={R.read} />
        </g>
        {/* Apollo: Earth to the Moon */}
        {apollo > 0 ? (
          <g opacity={apollo * S.lin('4.68s', 10)}>
            <circle cx={420} cy={600} r={90} fill={rgba(R.decide, 0.35)} stroke={R.decide} strokeWidth={4} />
            <path d="M380,560 q30,-20 50,10 q20,30 -20,50 q-30,10 -30,-60" fill={rgba(C.green, 0.5)} />
            <circle cx={1480} cy={420} r={60} fill={rgba(R.paper, 0.2)} stroke={R.paper} strokeWidth={4} />
            <path d="M500,540 Q960,180 1420,420" fill="none" stroke={R.dim} strokeWidth={3} strokeDasharray="10 10" />
            {(() => { const t = cap; const x = (1 - t) * (1 - t) * 500 + 2 * (1 - t) * t * 960 + t * t * 1420, y = (1 - t) * (1 - t) * 540 + 2 * (1 - t) * t * 180 + t * t * 420; return <path d={`M${x - 18},${y + 14} L${x + 18},${y + 14} L${x},${y - 20} Z`} fill={R.paper} />; })()}
            <text x={420} y={740} textAnchor="middle" fill={R.dim} fontFamily={FONT} fontWeight={600} fontSize={26}>Apollo, 1960s</text>
          </g>
        ) : null}
      </Svg>
      {/* the blind (and the phone beside it while 64 is shown) */}
      {n > 0 ? (
        <div style={{position: 'absolute', inset: 0, transform: `translate(${-380 * sh}px, ${-20 * sh}px) scale(${1 - 0.38 * sh})`, transformOrigin: '960px 540px'}}>
          <Svg>
            <rect x={BX - 14} y={BY - 26} width={BW + 28} height={18} rx={6} fill={R.paper} />
            {Array.from({length: 32}, (_, i) => slat(i, 0, 0))}
            {two > 0 ? Array.from({length: 32}, (_, i) => slat(i, 1, 0)) : null}
          </Svg>
        </div>
      ) : null}
      <Tx x={960} y={262} at="11.92s" out="21.12s" center s={36} w={800} c={C.text} width={900}>{n} bits at a time</Tx>
      <Tx x={960} y={262} at="21.12s" out="28.08s" center s={36} w={800} c={C.text} width={900}>64 bits</Tx>
      <Pill x={960} y={770} at="19.12s" out="21.12s" c={R.decide} s={32} solid>most controllers in robots today</Pill>
      {/* the phone: a whole system on one chip */}
      {phone > 0 ? (
        <Svg>
          <g opacity={phone}>
            <rect x={1330} y={290} width={330} height={540} rx={46} fill={rgba(R.paper, 0.06)} stroke={R.paper} strokeWidth={5} />
            <rect x={1440} y={312} width={110} height={14} rx={7} fill={rgba(R.paper, 0.5)} />
            {S.on('23.36s') ? <ChipG x={1495} y={560} w={190} h={190} pins={6} o={S.lin('23.36s', 8)} /> : null}
            {S.on('24.48s') ? [0, 1, 2, 3].map(i => <rect key={i} x={1420 + (i % 2) * 80} y={485 + Math.floor(i / 2) * 80} width={70} height={70} rx={8} fill={rgba(R.decide, 0.55)} stroke={C.text} strokeWidth={2} opacity={S.lin('24.48s', 6, i * 3)} />) : null}
            {S.on('24.48s') ? <text x={1495} y={710} textAnchor="middle" fill={C.text} fontFamily={FONT} fontWeight={600} fontSize={26} opacity={S.lin('24.48s', 8)}>four cores</text> : null}
          </g>
        </Svg>
      ) : null}
      <Pill x={1495} y={850} at="26.48s" out="28.08s" c={R.decide} s={32} solid>system on a chip</Pill>
      {/* behind the blind: one 32-bit word, revealed slat by slat, all at once */}
      {S.on('28.96s') ? (
        <Fx x={960 - 16 * SW} y={BY} w={32 * SW} h={BH} effects={fxOn ? [venetianBlinds({progress: prog, direction: 'vertical', slats: 32})] : []}>
          <div style={{position: 'absolute', inset: 0, background: '#0c111b', borderRadius: 4}} />
          {WORD.split('').map((b, i) => (
            <div key={i} style={{position: 'absolute', left: i * SW, top: 0, width: SW, height: BH, background: Math.floor(i / 4) % 2 ? rgba(R.decide, 0.1 + 0.25 * lit) : rgba(R.decide, 0.2 + 0.25 * lit), display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <span style={{...txt(40, 700, b === '1' ? mix(R.decide, C.green, lit) : mix(rgba(C.text, 0.75), C.text, lit), true)}}>{b}</span>
            </div>
          ))}
        </Fx>
      ) : null}
      <Tx x={960} y={262} at="28.96s" center s={36} w={800} c={C.text} width={1200}>the word size: how much the processor handles in one go</Tx>
      <Tx x={960} y={770} at="32.64s" center s={34} w={700} c={R.decide} mono width={1400}>0100 0001 1001 1000 0000 0000 0000 0000</Tx>
      <Cap at="32.64s" y={840} c={C.green} s={38}>one word, in one go</Cap>
    </>
  );
};

// ------------------------------------------------------------------ S2-2 · four measuring cups
const CUPX = [270, 600, 930, 1260];
const Cup: React.FC<{x: number; y: number; o?: number; rot?: number; k?: number; c?: string; children?: React.ReactNode}> = ({x, y, o = 1, rot = 0, k = 1, c = R.paper, children}) => (
  <g opacity={o} transform={`translate(${x},${y}) rotate(${rot}) scale(${k})`}>
    <path d="M-115,-250 L115,-250 L95,0 L-95,0 Z" fill={rgba(c, 0.07)} stroke={c} strokeWidth={4} strokeLinejoin="round" />
    <path d="M115,-220 q40,10 30,70 q-6,30 -40,40" fill="none" stroke={c} strokeWidth={6} />
    {[1, 2, 3].map(i => <line key={i} x1={-100 + i * 4} y1={-60 * i} x2={-70 + i * 4} y2={-60 * i} stroke={rgba(c, 0.6)} strokeWidth={3} />)}
    {children}
  </g>
);
export const F10: React.FC = () => {
  const S = useS();
  const up = S.on('28.56s') ? S.ease('28.56s', 18) : 0; // cups rise; the tin slides to the centre
  const pours = ['30.00s', '31.60s', '33.44s', '35.36s'];
  const set = S.on('36.16s') ? S.ease('36.16s', 12) : 0;
  const level = pours.reduce((a, k) => a + (S.on(k) ? S.lin(k, 16, 6) : 0), 0) / 4;
  const tinX = lerp(1620, 960, up), tinY = lerp(780, 820, up), tinK = lerp(1, 1.5, up);
  const cupPos = (i: number) => ({x: lerp(CUPX[i], [420, 760, 1160, 1500][i], up), y: lerp(780, 520, up), k: lerp(1, 0.7, up)});
  const tilt = (i: number) => (S.on(pours[i]) ? Math.sin(Math.PI * clamp01(S.lin(pours[i], 26))) * (i < 2 ? 70 : -70) : 0);
  const icon = (i: number) => {
    if (i === 0) return S.on('7.36s') ? <g opacity={S.lin('7.36s', 8)} transform="translate(0,-95)"><rect x={-50} y={-30} width={100} height={66} rx={10} fill="none" stroke={C.text} strokeWidth={4} /><circle cx={0} cy={3} r={20} fill="none" stroke={C.text} strokeWidth={4} /><rect x={-36} y={-42} width={26} height={12} rx={3} fill={C.text} /></g> : null;
    if (i === 1) return S.on('12.80s') ? <g opacity={S.lin('12.80s', 8)} transform="translate(0,-80)"><rect x={-46} y={-30} width={92} height={60} rx={6} fill={rgba(R.decide, 0.2)} stroke={R.decide} strokeWidth={3} />{[-30, 30].map(dx => [-22, 22].map(dy => <circle key={`${dx}${dy}`} cx={dx * 1.6} cy={dy * 1.3} r={10} fill="none" stroke={R.paper} strokeWidth={3} />))}</g> : null;
    if (i === 2) return S.on('20.72s') ? <g opacity={S.lin('20.72s', 8)} transform="translate(0,-90)"><path d="M-50,10 L0,-36 L50,10 L50,50 L-50,50 Z" fill="none" stroke={C.text} strokeWidth={4} /><rect x={22} y={-6} width={26} height={14} rx={3} fill={R.read} /></g> : null;
    return (
      <g>
        {S.on('24.00s') ? <g opacity={S.lin('24.00s', 8)} transform="translate(-36,-90)"><rect x={-18} y={-34} width={36} height={68} rx={6} fill="none" stroke={C.text} strokeWidth={4} /><rect x={-8} y={-42} width={16} height={8} fill={C.text} /><rect x={-12} y={-4} width={24} height={34} fill={C.green} /></g> : null}
        {S.on('25.04s') ? <g opacity={S.lin('25.04s', 8)} transform="translate(36,-90)"><rect x={-24} y={-44} width={48} height={88} rx={10} fill="none" stroke={C.text} strokeWidth={4} /><line x1={-8} y1={34} x2={8} y2={34} stroke={C.text} strokeWidth={3} /></g> : null}
      </g>
    );
  };
  const labels = [['4.08s', 'stand-alone'], ['8.48s', 'real-time'], ['17.36s', 'networked'], ['22.56s', 'mobile']];
  return (
    <>
      <H color={C.blue} at="0.10s">Four kinds</H>
      <Notes items={[{t: 'illustration', at: '1.60s'}]} />
      <Svg>
        <line x1={110} y1={782} x2={1810} y2={782} stroke={R.paper} strokeWidth={5} opacity={S.lin('1.60s', 12) * (1 - up)} />
        {[0, 1, 2, 3].map(i => {
          const p = cupPos(i);
          return (
            <Cup key={i} x={p.x} y={p.y} k={p.k} rot={tilt(i)} o={S.lin('1.60s', 12, i * 3) * (1 - 0.6 * (S.on(pours[i], 26) ? S.lin(pours[i], 10, 26) : 0))} c={S.on(labels[i][0]) ? C.text : R.paper}>
              {icon(i)}
              {i === 0 && S.on('5.68s') ? <g opacity={1 - S.lin('5.68s', 20, 10)}><path d={`M95,-120 q40,0 ${50},${30 + 120 * S.ease('5.68s', 20)}`} fill="none" stroke={R.dim} strokeWidth={5} /></g> : null}
              {i === 1 && S.on('11.44s') ? <line x1={-108} y1={-170} x2={lerp(-108, 108, S.ease('11.44s', 10))} y2={-170} stroke={R.bad} strokeWidth={4} strokeDasharray="12 8" /> : null}
              {i === 1 && S.on('14.88s') ? <g><circle cx={56} cy={lerp(-320, -150, S.ease('14.88s', 12))} r={18} fill={mix(R.read, R.bad, S.lin('14.88s', 8, 12))} /></g> : null}
              {i === 1 && S.on('15.76s') ? <Cross x={56} y={-210} s={38} o={S.lin('15.76s', 6)} /> : null}
              {i === 2 && S.on('19.60s') ? [0, 1, 2].map(j => <path key={j} d={`M${-30 - j * 18},${-260 - j * 20} q${30 + j * 18},${-26 - j * 10} ${60 + j * 36},0`} fill="none" stroke={R.read} strokeWidth={4} opacity={S.lin('19.60s', 8, j * 4) * (1 - up)} />) : null}
            </Cup>
          );
        })}
        {/* the rover-shaped tin, then the rover */}
        <g opacity={S.lin('1.60s', 12) * (1 - set)} transform={`translate(${tinX},${tinY}) scale(${tinK})`}>
          <path d="M-130,-90 L130,-90 L130,-10 L-130,-10 Z" fill={rgba(R.paper, 0.06)} stroke={R.paper} strokeWidth={4} />
          <rect x={-126} y={-10 - 76 * level} width={252} height={76 * level} fill={rgba(R.decide, 0.55)} />
          {[-80, 0, 80].map(x => <circle key={x} cx={x} cy={8} r={22} fill="none" stroke={R.paper} strokeWidth={4} />)}
          <text x={0} y={70} textAnchor="middle" fill={R.dim} fontFamily={FONT} fontWeight={600} fontSize={22}>rover-shaped tin</text>
        </g>
        {pours.map((k, i) => {
          if (!S.on(k) || S.on(k, 26)) return null;
          const p = cupPos(i);
          const lipX = p.x + (i < 2 ? 1 : -1) * 70;
          return <path key={k} d={`M${lipX},${p.y - 160} Q${lerp(lipX, tinX, 0.5)},${p.y - 100} ${tinX + (i - 1.5) * 40},${tinY - 140}`} fill="none" stroke={rgba(R.decide, 0.8)} strokeWidth={10} strokeLinecap="round" opacity={Math.sin(Math.PI * S.lin(k, 26))} />;
        })}
        {set > 0 ? <Rover x={960} y={820} k={1.6} o={set} marks={set} c={C.text} /> : null}
      </Svg>
      {labels.map(([k, t], i) => {
        const p = cupPos(i);
        return <Tx key={t} x={p.x} y={p.y - 330 * p.k} at={k} center s={lerp(34, 28, up)} w={800} c={C.text} width={360}>{t}</Tx>;
      })}
      <Tx x={CUPX[1]} y={800} at="14.88s" out="17.36s" center width={400} s={28} w={700} c={R.bad}>late = wrong</Tx>
      {['works on its own', 'reacts in time', 'talks to a network', 'carries its own power'].map((t, i) => {
        const p = cupPos(i);
        return <Tx key={t} x={p.x} y={p.y + 14} at={pours[i]} center s={24} w={600} c={R.dim} width={320}>{t}</Tx>;
      })}
      <Cap at="36.16s" y={940} c={C.green} s={38}>a robot: all four at once</Cap>
    </>
  );
};

// ------------------------------------------------------------------ S2-3 · four household gauges
const GP = [[130, 240], [640, 240], [130, 600], [640, 600]];
const GW = 480, GH = 330;
export const F11: React.FC = () => {
  const S = useS();
  const shrink = S.on('26.96s') ? S.ease('26.96s', 22) : 0;
  const cardO = S.on('26.96s') ? S.lin('26.96s', 12, 8) : 0;
  const lines = [
    {t: 'real time', at: '26.96s'}, {t: 'power', at: '26.96s'}, {t: 'size and weight', at: '26.96s'}, {t: 'reliability', at: '26.96s'},
    {t: 'specialised', at: '28.80s'}, {t: 'part of a larger system', at: '31.04s'}, {t: 'heat, cold, wind', at: '32.32s'},
  ];
  const CX = 640, CY = 250, LH = 86;
  const gauge = (i: number, title: string, k: string, body: React.ReactNode) => {
    const [x, y] = GP[i];
    const tx = CX + 40, ty = CY + 90 + i * LH;
    const gx = lerp(x, tx, shrink), gy = lerp(y, ty, shrink), sc = lerp(1, 0.08, shrink);
    return (
      <div key={i} style={{position: 'absolute', left: gx, top: gy, width: GW, height: GH, transform: `scale(${sc})`, transformOrigin: '0 0', opacity: (1 - shrink) * S.lin('0.00s', 12, i * 3)}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 22, background: rgba(R.paper, 0.05), border: `3px solid ${S.on(k) ? R.paper : rgba(R.paper, 0.4)}`}} />
        <div style={{position: 'absolute', left: 24, top: 14, opacity: S.on(k) ? 1 : 0, ...txt(32, 800, C.text)}}>{title}</div>
        <svg width={GW} height={GH} style={{position: 'absolute', left: 0, top: 0}}>{S.on(k) ? body : <circle cx={GW / 2} cy={GH / 2 + 10} r={100} fill="none" stroke={rgba(R.paper, 0.4)} strokeWidth={4} />}</svg>
      </div>
    );
  };
  // gauge 1: kitchen timer; pulses on the tick marks
  const beatN = S.on('7.60s') ? Math.min(6, 1 + Math.floor((S.f - S.at('7.60s')) / 7)) : 0;
  const g1 = (
    <g>
      <circle cx={110} cy={190} r={80} fill="none" stroke={R.paper} strokeWidth={4} />
      {Array.from({length: 12}, (_, j) => { const a = j * Math.PI / 6; return <line key={j} x1={110 + 66 * Math.sin(a)} y1={190 - 66 * Math.cos(a)} x2={110 + 78 * Math.sin(a)} y2={190 - 78 * Math.cos(a)} stroke={R.paper} strokeWidth={3} />; })}
      <line x1={110} y1={190} x2={110 + 56 * Math.sin(S.f / 10)} y2={190 - 56 * Math.cos(S.f / 10)} stroke={R.read} strokeWidth={4} />
      {S.on('6.04s') ? <g opacity={S.lin('6.04s', 8)}><rect x={208} y={84} width={44} height={40} rx={14} fill="none" stroke={R.act} strokeWidth={3} /><text x={262} y={112} fill={R.dim} fontFamily={FONT} fontWeight={600} fontSize={22}>pacemaker</text></g> : null}
      <line x1={220} y1={210} x2={450} y2={210} stroke={R.dim} strokeWidth={3} />
      {Array.from({length: 6}, (_, j) => <line key={j} x1={230 + j * 42} y1={200} x2={230 + j * 42} y2={220} stroke={R.dim} strokeWidth={3} />)}
      {Array.from({length: beatN}, (_, j) => <path key={j} d={`M${230 + j * 42},208 l0,-44`} stroke={R.act} strokeWidth={6} strokeLinecap="round" />)}
      {S.on('9.28s') ? <g opacity={S.lin('9.28s', 6)}>{[0, 1, 2, 3, 4, 5].map(j => <path key={j} d={`M${230 + j * 42 + [9, -12, 15, -6, 13, -10][j]},278 l0,-40`} stroke={R.bad} strokeWidth={5} opacity={0.6} />)}<line x1={220} y1={282} x2={450} y2={282} stroke={R.dim} strokeWidth={2} /></g> : null}
      {S.on('9.84s') ? <line x1={214} y1={258} x2={lerp(214, 456, S.ease('9.84s', 8))} y2={258} stroke={R.bad} strokeWidth={5} /> : null}
    </g>
  );
  // gauge 2: electricity meter, battery, years
  const yr = S.on('13.20s') ? Math.min(3, 1 + Math.floor((S.f - S.at('13.20s')) / 24)) : 0;
  const drain = S.on('13.20s') ? S.lin('13.20s', 90) : 0;
  const dig = S.on('16.24s') ? (7 + Math.floor((S.f - S.at('16.24s')) / 5)) % 10 : 7;
  const g2 = (
    <g>
      <rect x={40} y={110} width={260} height={80} rx={10} fill="#0b0d10" stroke={R.paper} strokeWidth={3} />
      {['0', '0', '4', String(dig)].map((d, j) => <g key={j}><rect x={56 + j * 60} y={122} width={50} height={56} rx={6} fill={j === 3 ? rgba(R.read, 0.25) : rgba(R.paper, 0.1)} /><text x={81 + j * 60} y={162} textAnchor="middle" fill={j === 3 ? R.read : C.text} fontFamily={MONO} fontWeight={700} fontSize={34}>{d}</text></g>)}
      <text x={40} y={230} fill={R.dim} fontFamily={FONT} fontWeight={600} fontSize={22}>electricity meter</text>
      <rect x={360} y={100} width={70} height={130} rx={10} fill="none" stroke={C.text} strokeWidth={4} />
      <rect x={380} y={88} width={30} height={12} fill={C.text} />
      <rect x={368} y={108 + 114 * drain * 0.6} width={54} height={114 * (1 - drain * 0.6)} rx={4} fill={mix(C.green, R.read, drain)} />
      {yr > 0 ? <text x={395} y={275} textAnchor="middle" fill={C.text} fontFamily={FONT} fontWeight={700} fontSize={26}>year {yr}</text> : null}
      {S.on('16.24s') ? [0, 1, 2].map(j => <circle key={j} cx={330} cy={150 + ((S.f / 2 + j * 10) % 30)} r={4} fill={R.read} />) : null}
    </g>
  );
  // gauge 3: kitchen scale; drone parts drop on; the needle climbs
  const parts = S.on('20.16s') ? Math.min(5, 1 + Math.floor((S.f - S.at('20.16s')) / 6)) : 0;
  const needle = -80 + parts * 26;
  const g3 = (
    <g>
      <path d="M90,250 A150,150 0 0 1 390,250" fill="none" stroke={R.paper} strokeWidth={4} />
      {Array.from({length: 9}, (_, j) => { const a = (-80 + j * 20) * Math.PI / 180; return <line key={j} x1={240 + 132 * Math.sin(a)} y1={250 - 132 * Math.cos(a)} x2={240 + 148 * Math.sin(a)} y2={250 - 148 * Math.cos(a)} stroke={R.paper} strokeWidth={3} />; })}
      {S.on('21.68s') ? <g opacity={S.lin('21.68s', 6)}><path d={`M${240 + 150 * Math.sin(60 * Math.PI / 180)},${250 - 150 * Math.cos(60 * Math.PI / 180)} L${240 + 118 * Math.sin(60 * Math.PI / 180)},${250 - 118 * Math.cos(60 * Math.PI / 180)}`} stroke={C.green} strokeWidth={10} /><text x={420} y={150} fill={C.green} fontFamily={FONT} fontWeight={700} fontSize={22} textAnchor="end">what it can lift</text></g> : null}
      <line x1={240} y1={250} x2={240 + 120 * Math.sin(needle * Math.PI / 180)} y2={250 - 120 * Math.cos(needle * Math.PI / 180)} stroke={R.read} strokeWidth={5} strokeLinecap="round" />
      <rect x={140} y={270} width={200} height={12} rx={6} fill={R.paper} />
      {parts > 0 ? <g transform="translate(240,262)">{[0, 1, 2, 3, 4].slice(0, parts).map(j => j === 0 ? <rect key={j} x={-24} y={-20} width={48} height={18} rx={6} fill={R.act} /> : <ellipse key={j} cx={[-60, 60, -36, 36][j - 1]} cy={[-14, -14, -34, -34][j - 1]} rx={22} ry={6} fill={R.act} opacity={0.85} />)}</g> : null}
    </g>
  );
  // gauge 4: drip counter; the pump never stops
  const drops = (o: number, stop: boolean, x: number) => Array.from({length: 3}, (_, j) => {
    const u = stop ? 0.2 + j * 0.25 : ((S.f / 18) + j / 3) % 1;
    return <ellipse key={j} cx={x} cy={130 + u * 120} rx={7} ry={10} fill={stop ? R.bad : R.decide} opacity={o * (stop ? 0.5 : 1)} />;
  });
  const g4 = (
    <g>
      <rect x={110} y={100} width={80} height={170} rx={20} fill="none" stroke={R.paper} strokeWidth={4} />
      {S.on('25.28s') ? drops(1, false, 150) : null}
      {S.on('25.28s') ? <g opacity={S.lin('25.28s', 8)}><rect x={30} y={180} width={60} height={70} rx={8} fill="none" stroke={C.text} strokeWidth={3} /><text x={60} y={292} textAnchor="middle" fill={R.dim} fontFamily={FONT} fontWeight={600} fontSize={22}>pump</text></g> : null}
      {S.on('25.84s') ? (
        <g opacity={S.lin('25.84s', 6)}>
          <rect x={290} y={100} width={80} height={170} rx={20} fill="none" stroke={rgba(R.bad, 0.7)} strokeWidth={3} strokeDasharray="8 6" />
          {drops(1, true, 330)}
          <Cross x={420} y={150} s={40} />
          <text x={330} y={300} textAnchor="middle" fill={R.bad} fontFamily={FONT} fontWeight={700} fontSize={24}>not allowed</text>
        </g>
      ) : null}
    </g>
  );
  return (
    <>
      <H color={C.blue} at="0.10s">Four traits that matter in a robot</H>
      <Notes items={[{t: 'illustration', at: '0.00s'}]} />
      {gauge(0, 'real time', '4.56s', g1)}
      {gauge(1, 'power', '10.96s', g2)}
      {gauge(2, 'size and weight', '18.00s', g3)}
      {gauge(3, 'reliability', '22.48s', g4)}
      <Tx x={790} y={316} at="13.20s" out="26.96s" s={1} c={C.text}>{''}</Tx>
      {S.on('16.64s') ? <Tx x={660} y={530} at="16.64s" out="26.96s" s={24} w={700} c={R.read}>every bit of current counts</Tx> : null}
      <Svg>
        <g opacity={S.lin('3.44s', 12) * (1 - (S.on('26.96s') ? S.lin('26.96s', 10) : 0))}>
          <Rover x={1460} y={820} k={1.1} wheel={S.on('3.44s') ? (1 - S.ease('3.44s', 24)) * -200 : 0} />
        </g>
      </Svg>
      {/* the designer's checklist */}
      {cardO > 0 ? (
        <div style={{position: 'absolute', left: CX, top: CY, width: 640, height: 690, opacity: cardO, borderRadius: 22, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(R.paper, 0.5)}`, borderTop: `6px solid ${R.paper}`}}>
          <div style={{position: 'absolute', left: 34, top: 22, opacity: S.on('35.44s') ? S.lin('35.44s', 10) : 0, ...txt(36, 800, C.text)}}>the designer's checklist</div>
          {lines.map((l, i) => S.on(l.at, i < 4 ? 14 + i * 3 : 0) ? (
            <div key={l.t} style={{position: 'absolute', left: 34, top: 90 + i * LH, display: 'flex', alignItems: 'center', gap: 18, opacity: S.lin(l.at, 10, i < 4 ? 14 + i * 3 : 0)}}>
              <div style={{width: 34, height: 34, borderRadius: 8, border: `3px solid ${i < 4 ? C.green : R.paper}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(24, 800, C.green)}}>{i < 4 ? '✓' : ''}</div>
              <div style={{...txt(34, i < 4 ? 700 : 500, i < 4 ? C.text : R.paper)}}>{l.t}</div>
            </div>
          ) : null)}
        </div>
      ) : null}
    </>
  );
};

// ------------------------------------------------------------------ S2-4 · a street of chips, scaled out
const STREET = [
  {k: '2.64s', t: 'home'}, {k: '3.44s', t: 'work'}, {k: '4.32s', t: 'sports watch'}, {k: '5.24s', t: 'hospital'},
  {k: '6.56s', t: 'car'}, {k: '6.96s', t: 'cash machine'}, {k: '8.20s', t: 'security camera'},
];
const SX = (i: number) => 230 + i * 243; // street item centres (Fx-local x = SX - 100)
const streetIcon = (i: number, x: number, base: number) => {
  const st = {fill: rgba(R.paper, 0.07), stroke: R.paper, strokeWidth: 4};
  switch (i) {
    case 0: return <g><path d={`M${x - 80},${base} L${x - 80},${base - 120} L${x},${base - 190} L${x + 80},${base - 120} L${x + 80},${base} Z`} {...st} /><rect x={x - 20} y={base - 70} width={40} height={70} {...st} /></g>;
    case 1: return <g><rect x={x - 70} y={base - 240} width={140} height={240} {...st} />{Array.from({length: 6}, (_, j) => <rect key={j} x={x - 50 + (j % 2) * 60} y={base - 220 + Math.floor(j / 2) * 64} width={40} height={40} fill={rgba(R.paper, 0.2)} />)}</g>;
    case 2: return <g><rect x={x - 44} y={base - 150} width={88} height={100} rx={22} {...st} /><rect x={x - 28} y={base - 190} width={56} height={40} {...st} /><rect x={x - 28} y={base - 50} width={56} height={40} {...st} /></g>;
    case 3: return <g><rect x={x - 90} y={base - 180} width={180} height={180} {...st} /><path d={`M${x - 14},${base - 150} h28 v24 h24 v28 h-24 v24 h-28 v-24 h-24 v-28 h24 Z`} fill={R.bad} /></g>;
    case 4: return <g><path d={`M${x - 100},${base - 30} L${x - 100},${base - 80} L${x - 60},${base - 80} L${x - 30},${base - 130} L${x + 50},${base - 130} L${x + 80},${base - 80} L${x + 100},${base - 80} L${x + 100},${base - 30} Z`} {...st} /><circle cx={x - 55} cy={base - 26} r={22} {...st} /><circle cx={x + 55} cy={base - 26} r={22} {...st} /></g>;
    case 5: return <g><rect x={x - 60} y={base - 200} width={120} height={200} rx={8} {...st} /><rect x={x - 40} y={base - 180} width={80} height={50} fill="#0b0d10" stroke={R.paper} strokeWidth={2} /><rect x={x - 30} y={base - 100} width={60} height={8} fill={R.paper} /></g>;
    default: return <g><line x1={x + 40} y1={base - 220} x2={x + 40} y2={base} stroke={R.paper} strokeWidth={5} /><path d={`M${x + 40},${base - 200} L${x - 60},${base - 170} L${x - 50},${base - 140} L${x + 40},${base - 160} Z`} {...st} /></g>;
  }
};
const chipDot = (i: number) => ({x: SX(i), y: [690, 640, 700, 660, 720, 660, 640][i]});
export const F12: React.FC = () => {
  const S = useS();
  const BASE = 880;
  // scale: the street is pulled out (effect 1 → 0.1), then plain motion takes it on to a speck among thousands
  const fFx0 = S.at('14.72s'), fFx1 = fFx0 + 56;
  const sc = S.f < fFx0 ? 1 : S.f < fFx1 ? Math.max(0.1, Math.pow(0.1, (S.f - fFx0) / 56)) : Math.max(0.022, 0.1 * Math.pow(0.22, Math.min(1, (S.f - fFx1) / 24)));
  const fxOn = S.f >= fFx0 && S.f < fFx1;
  const back = S.on('21.16s') ? S.ease('21.16s', 16) : 0; // the view comes back in to one house
  const streetO = 1 - back;
  const fieldO = S.f >= fFx0 + 30 ? clamp01((S.f - fFx0 - 30) / 20) * (1 - back) * (S.on('16.32s') ? 1 - 0.6 * S.lin('16.32s', 12) : 1) : 0;
  const clear = S.on('39.44s') ? 1 - S.lin('39.44s', 12) : 1;
  const houseO = back * (S.on('23.60s') ? 1 - S.lin('23.60s', 12) : 1);
  const tokY = S.on('21.16s', 8) ? lerp(380, 712, S.ease('21.16s', 14, 8)) : -1;
  // the street, drawn in the 1720 × 560 box at (100, 440)
  const street = (o: number) => (
    <svg width={1720} height={460} style={{position: 'absolute', left: 0, top: 0}}>
      <g transform="translate(-100,-540)" opacity={o}>
        <line x1={120} y1={BASE} x2={1800} y2={BASE} stroke={R.paper} strokeWidth={4} />
        {STREET.map((s, i) => S.on(s.k) || S.on('1.44s') ? <g key={i} opacity={S.lin('1.44s', 12)}>{streetIcon(i, SX(i), BASE)}</g> : null)}
        {S.on('13.52s') ? STREET.slice(0, -1).map((_, i) => <line key={i} x1={chipDot(i).x} y1={chipDot(i).y} x2={lerp(chipDot(i).x, chipDot(i + 1).x, S.ease('13.52s', 12))} y2={lerp(chipDot(i).y, chipDot(i + 1).y, S.ease('13.52s', 12))} stroke={R.decide} strokeWidth={3} />) : null}
        {STREET.map((s, i) => S.on(s.k) ? <circle key={i} cx={chipDot(i).x} cy={chipDot(i).y} r={14} fill={R.decide} stroke={C.bg} strokeWidth={3} opacity={S.lin(s.k, 6)} /> : null)}
        {STREET.map((s, i) => S.on(s.k) ? <text key={'t' + i} x={SX(i)} y={BASE + 40} textAnchor="middle" fill={R.dim} fontFamily={FONT} fontWeight={600} fontSize={24}>{s.t}</text> : null)}
      </g>
    </svg>
  );
  const W = 1720 * sc, Hh = 460 * sc;
  const grow = S.on('23.60s') ? S.ease('23.60s', 18) : 0;
  const SH = lerp(290, 640, grow);
  const slot = (i: number, k: string, title: string, body?: React.ReactNode, more?: React.ReactNode) => (
    <div key={i} style={{position: 'absolute', left: 110 + i * 575, top: 230, width: 545, height: SH, borderRadius: 20, border: `3px ${S.on(k) ? 'solid' : 'dashed'} ${S.on(k) ? R.decide : rgba(R.paper, 0.4)}`, background: S.on(k) ? rgba(R.decide, 0.08) : 'transparent', opacity: S.lin('9.68s', 10, i * 4) * clear}}>
      {S.on(k) ? <div style={{position: 'absolute', left: 22, top: 14, opacity: S.lin(k, 10), ...txt(32, 800, C.text)}}>{title}</div> : null}
      <div style={{position: 'absolute', left: 0, top: i ? 60 * grow : 0, width: 545, height: 290, transform: `scale(${i ? 1 + 0.15 * grow : 1})`, transformOrigin: '272px 0px'}}>{body}</div>
      {more && grow > 0 ? <div style={{position: 'absolute', left: 26, top: 420, width: 495, opacity: grow, ...txt(30, 600, C.text), whiteSpace: 'normal', lineHeight: 1.3}}>{more}</div> : null}
    </div>
  );
  return (
    <>
      <H color={C.blue} at="0.10s">Everywhere, and where next</H>
      <Notes items={[{t: 'illustration', at: '1.44s'}]} />
      {S.on('9.68s') ? (
        <>
          {slot(0, '12.40s', 'Internet of Things', S.on('12.40s') ? <div style={{position: 'absolute', left: 22, top: 70, width: 500, opacity: S.lin('12.40s', 10, 6), ...txt(30, 600, R.dim), whiteSpace: 'normal'}}>billions of sensors ⇒ big data ⇒ decisions on the device</div> : null, <span style={{opacity: 1}}>connects them: devices that talk to each other</span>)}
          {slot(1, '23.60s', 'Cyber-physical', S.on('23.60s') ? (
            <svg width={545} height={290} style={{position: 'absolute', left: 0, top: 0}}>
              <g opacity={S.lin('23.60s', 10, 6)}>
                <ChipG x={90} y={150} w={80} h={60} pins={3} lit={0.5} />
                <line x1={150} y1={144} x2={250} y2={144} stroke={R.decide} strokeWidth={4} /><line x1={150} y1={158} x2={250} y2={158} stroke={R.decide} strokeWidth={4} />
                <g transform="translate(300,150)" stroke={R.act} strokeWidth={6} fill="none" strokeLinecap="round"><path d="M-40,20 L0,0 L30,-30 M0,0 L36,-6 M0,0 L28,22" /><circle cx={-40} cy={20} r={8} fill={R.act} /></g>
                <text x={90} y={230} textAnchor="middle" fill={R.dim} fontFamily={FONT} fontWeight={600} fontSize={22}>computing</text>
                <text x={300} y={230} textAnchor="middle" fill={R.dim} fontFamily={FONT} fontWeight={600} fontSize={22}>physical world</text>
              </g>
              {S.on('28.80s') ? <g opacity={S.lin('28.80s', 8)} transform="translate(420,110)"><line x1={0} y1={0} x2={60} y2={60} stroke={C.text} strokeWidth={5} /><circle cx={-6} cy={-6} r={12} fill="none" stroke={C.text} strokeWidth={4} /><text x={30} y={110} textAnchor="middle" fill={R.dim} fontFamily={FONT} fontWeight={600} fontSize={22}>surgery</text></g> : null}
              {S.on('29.60s') ? <g opacity={S.lin('29.60s', 8)} transform="translate(470,60)"><rect x={-14} y={-10} width={28} height={20} fill="none" stroke={C.text} strokeWidth={3} /><line x1={-40} y1={0} x2={-14} y2={0} stroke={C.text} strokeWidth={3} /><line x1={14} y1={0} x2={40} y2={0} stroke={C.text} strokeWidth={3} /><text x={0} y={-20} textAnchor="middle" fill={R.dim} fontFamily={FONT} fontWeight={600} fontSize={22}>space</text></g> : null}
            </svg>
          ) : null, <span style={{opacity: S.lin('25.12s', 12)}}>computing tied tightly to the physical world</span>)}
          {slot(2, '31.52s', 'Context-aware', S.on('31.52s') ? (
            <svg width={545} height={290} style={{position: 'absolute', left: 0, top: 0}}>
              <g opacity={S.lin('31.52s', 10, 6)}>
                <line x1={120} y1={240} x2={420} y2={240} stroke={R.paper} strokeWidth={6} />
                <rect x={220} y={120} width={100} height={120} rx={30} fill={rgba(R.paper, 0.08)} stroke={R.paper} strokeWidth={4} />
                {(() => { const who = S.on('36.76s') ? (Math.floor((S.f - S.at('36.76s')) / 12) % 2) : -1; const rc = !S.on('33.52s') ? rgba(R.paper, 0.3) : who === 0 ? R.read : who === 1 ? R.act : R.decide; return Array.from({length: 6}, (_, j) => <circle key={j} cx={238 + j * 13} cy={134} r={5} fill={rc} />); })()}
                {S.on('36.76s') ? <g><path d="M60,150 q12,-20 24,0 t24,0 t24,0" fill="none" stroke={R.read} strokeWidth={4} opacity={Math.floor((S.f - S.at('36.76s')) / 12) % 2 === 0 ? 1 : 0.3} /><path d="M380,170 q6,-34 12,0 t12,0 t12,0 t12,0" fill="none" stroke={R.act} strokeWidth={4} opacity={Math.floor((S.f - S.at('36.76s')) / 12) % 2 === 1 ? 1 : 0.3} /></g> : null}
              </g>
            </svg>
          ) : null, S.on('33.52s') ? <span style={{opacity: S.lin('33.52s', 12)}}>senses its surroundings and adapts</span> : null)}
        </>
      ) : null}
      {/* the street, then the field of streets */}
      {streetO > 0 && !S.on('23.60s') ? (
        <div style={{position: 'absolute', left: 100, top: 540, width: 1720, height: 460, overflow: 'hidden'}}>
          {fieldO > 0 ? (
            <svg width={1720} height={460} style={{position: 'absolute', left: 0, top: 0, opacity: fieldO}}>
              <defs>
                <pattern id="street" patternUnits="userSpaceOnUse" width={W} height={Hh} x={860 - W / 2} y={230 - Hh / 2}>
                  <line x1={W * 0.02} y1={Hh * 0.78} x2={W * 0.98} y2={Hh * 0.78} stroke={R.paper} strokeWidth={Math.max(0.6, 4 * sc)} />
                  {Array.from({length: 7}, (_, i) => <rect key={i} x={W * (0.05 + i * 0.141)} y={Hh * 0.5} width={W * 0.09} height={Hh * 0.28} fill={rgba(R.paper, 0.3)} />)}
                  {Array.from({length: 7}, (_, i) => <circle key={'c' + i} cx={W * (0.075 + i * 0.141)} cy={Hh * 0.45} r={Math.max(0.8, 12 * sc)} fill={R.decide} />)}
                </pattern>
              </defs>
              <rect x={0} y={0} width={1720} height={460} fill="url(#street)" />
              {S.on('16.32s') ? Array.from({length: 40}, (_, i) => {
                const x0 = 60 + ((i * 397) % 1600), y0 = 120 + ((i * 211) % 400);
                const u = ((S.f - S.at('16.32s')) / 30 + i / 40) % 1;
                return <line key={i} x1={x0} y1={y0} x2={lerp(x0, 600, u)} y2={lerp(y0, -10, u)} stroke={R.decide} strokeWidth={1.5} opacity={0.6 * S.lin('16.32s', 10)} />;
              }) : null}
            </svg>
          ) : null}
          {S.f < fFx1 ? (
            <Fx x={0} y={0} w={1720} h={460} effects={fxOn ? [scale({scale: Math.max(0.1, Math.min(1, sc)), horizontal: true, vertical: true})] : []}>
              <div style={{position: 'absolute', inset: 0, background: S.f >= fFx0 ? C.bg : 'transparent'}} />
              {street(1)}
            </Fx>
          ) : null}
        </div>
      ) : null}
      {/* big data, through two gates */}
      {S.on('16.32s') && !S.on('23.60s') ? (
        <Svg>
          <g opacity={S.lin('16.32s', 10) * (1 - back)}>
            {Array.from({length: 30}, (_, i) => <rect key={i} x={640 + (i % 6) * 22} y={720 - Math.floor(i / 6) * 18} width={18} height={14} fill={rgba(R.decide, 0.6)} />)}
            <rect x={610} y={746} width={180} height={44} rx={10} fill={C.bg} /><text x={700} y={778} textAnchor="middle" fill={C.text} fontFamily={FONT} fontWeight={800} fontSize={30}>big data</text>
            {S.on('18.08s') ? <g opacity={S.lin('18.08s', 8)}><rect x={1000} y={620} width={16} height={130} fill={R.read} /><rect x={1060} y={620} width={16} height={130} fill={R.read} /><rect x={900} y={570} width={276} height={40} rx={10} fill={C.bg} /><text x={1038} y={600} textAnchor="middle" fill={C.text} fontFamily={FONT} fontWeight={700} fontSize={26}>better algorithms</text><line x1={790} y1={690} x2={990} y2={690} stroke={R.decide} strokeWidth={4} /></g> : null}
            {S.on('19.44s') ? <g opacity={S.lin('19.44s', 8)}><rect x={1340} y={620} width={16} height={130} fill={R.read} /><rect x={1400} y={620} width={16} height={130} fill={R.read} /><rect x={1270} y={570} width={216} height={40} rx={10} fill={C.bg} /><text x={1378} y={600} textAnchor="middle" fill={C.text} fontFamily={FONT} fontWeight={700} fontSize={26}>faster chips</text><line x1={1086} y1={690} x2={1330} y2={690} stroke={R.decide} strokeWidth={4} /></g> : null}
          </g>
        </Svg>
      ) : null}
      {/* back in to one house; the decision lands on its thermostat chip */}
      {houseO > 0 ? (
        <>
          <Svg>
            <g opacity={houseO} transform={`translate(960,${880}) scale(${lerp(0.4, 1.6, back)}) translate(-960,-880)`}>
              <path d="M840,880 L840,760 L960,670 L1080,760 L1080,880 Z" fill={rgba(R.paper, 0.07)} stroke={R.paper} strokeWidth={3} />
              <rect x={990} y={770} width={50} height={40} rx={6} fill="none" stroke={R.paper} strokeWidth={2.5} />
              <ChipG x={1015} y={790} w={24} h={18} pins={2} lit={S.on('21.92s') ? 1 : 0.3} />
            </g>
            {tokY > 0 ? <circle cx={1048} cy={tokY} r={16} fill={C.green} opacity={S.on('21.92s', 4) ? 1 - 0.3 * S.lin('21.92s', 10, 4) : 1} /> : null}
          </Svg>
          <Tx x={960} y={930} at="21.92s" center s={34} w={700} c={C.green} width={900} o={houseO}>decided on the device itself</Tx>
        </>
      ) : null}
      {/* the biggest step */}
      {S.on('40.88s') ? (
        <Svg>
          <g opacity={S.lin('40.88s', 10)} transform={`translate(${(1 - S.ease('40.88s', 16)) * -200},0)`}>
            <Loop cx={720} cy={640} k={0.9} />
            {S.on('41.84s') ? (() => {
              const g = loopGeo(720, 640, 0.9);
              const sw = S.on('42.40s') ? Math.sin(clamp01(S.lin('42.40s', 40)) * Math.PI * 2) : 0;
              return (
                <g opacity={S.lin('41.84s', 8)}>
                  <line x1={g.a.x + g.bw / 2} y1={g.a.y} x2={1330} y2={g.a.y} stroke={R.act} strokeWidth={5} />
                  <Arm bx={1380} by={g.a.y + 40} L1={210} L2={170} t1={70 + 25 * sw} t2={-60 - 20 * sw} k={0.9} />
                </g>
              );
            })() : null}
          </g>
        </Svg>
      ) : null}
      <Cap at="43.76s" y={940} c={C.green} s={40}>the loop, in a body that moves: a robot</Cap>
    </>
  );
};
void Tick;
