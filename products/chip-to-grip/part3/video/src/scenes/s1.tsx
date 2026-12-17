// Scenes for section 1: What a microcontroller is (S1-1 parts, S1-2 microprocessor or microcontroller, S1-3 three buses)
import React from 'react';
import {zigzag} from '@remotion/effects/zigzag';
import {lines} from '@remotion/effects/lines';
import {magnify} from '@remotion/effects/magnify';
import {C, MONO, rgba, useS, In, Svg, interpolate, CL, rnd} from '../kit';
import {Fx, Illus} from '../fx';
import {City, CityCrop, CityG, R, Tx, txt, lerp, clamp01, bump, mix, Pill, PowerSym, Laptop, Washer, Rover, Vehicle, cityPt, BLK, Dist} from '../motifs';

// ================================================================ S1-1 A whole computer on one chip
export const F03: React.FC = () => {
  const S = useS();
  const X = 560, Y = 150, Z = 780, k = Z / 1000;
  const P = (lx: number, ly: number) => cityPt(X, Y, Z, lx, ly);
  const e = (key: string, dur = 14) => (S.on(key) ? S.ease(key, dur) : 0);
  // the power cut
  const cutF0 = S.at('13.28s'), cutF1 = S.at('14.40s');
  const back = S.at('14.40s', 10);
  const out = S.f >= cutF0 && S.f < back;
  const offBlip = S.on('10.08s') ? bump(S.lin('10.08s', 14)) : 0;
  const power = out ? 0.08 : 1 - 0.85 * offBlip;
  const all = e('38.88s', 12);
  const lit: Partial<Record<Dist, number>> = {
    cpu: e('1.68s') * (out ? 0.55 : 1), flash: e('7.84s'), ram: e('12.40s') * (out ? 0.3 : 1), tim: e('15.36s'), adc: e('21.20s'), ser: e('33.64s'),
  };
  (Object.keys(BLK) as Dist[]).forEach(d => { lit[d] = Math.max(lit[d] ?? 0, all) + 0.35 * all; });
  const lab = {cpu: e('1.68s'), flash: e('7.84s'), ram: e('12.40s'), tim: e('15.36s'), adc: e('21.20s'), ser: e('33.64s')};
  // instruction tiles and the stepping marker
  const steps = [S.at('4.48s'), S.at('4.48s', 7), S.at('4.48s', 14), S.at('5.20s')].filter(t => S.on(t)).length;
  // the clock tower's ticks, one per half second while the narration is on the timers
  const tick0 = S.at('16.32s'), tickEnd = S.at('21.20s');
  const nTicks = S.f >= tick0 ? Math.floor((Math.min(S.f, tickEnd) - tick0) / 15) + 1 : 0;
  const hand = nTicks * 30;
  const exactTick = tick0 + Math.ceil((S.at('19.68s') - tick0) / 15) * 15;
  const gateSwing = S.f >= exactTick ? clamp01((S.f - exactTick) / 3) * (1 - clamp01((S.f - exactTick - 30) / 6)) : 0;
  // gates as pins
  const pinsOut = e('28.24s');
  const onHalf = e('31.76s', 8), offHalf = e('32.40s', 8);
  const gateIdx = (id: string) => parseInt(id.replace(/\D/g, '') || '0', 10) + (id.startsWith('wg') ? 1 : 0);
  const open = (id: string) => {
    if (id === 'n4') return Math.max(gateSwing, onHalf * (gateIdx(id) % 2 === 0 ? 1 : 0));
    const even = gateIdx(id) % 2 === 0;
    return even ? onHalf + 0.6 * all : 0.6 * all;
  };
  const gatesOutline = pinsOut * (1 - 0.0) ;
  // the RAM values (local coordinates), shaken to noise in the power cut
  const vO = (S.on('12.40s') ? S.lin('12.40s', 10) : 0) * (S.f < cutF0 ? 1 : 1 - clamp01((S.f - cutF0) / (cutF1 - cutF0)));
  const shake = S.f >= cutF0 && S.f < cutF1 ? clamp01((S.f - cutF0) / 10) : 0;
  const ramVals = vO > 0 ? (
    <g opacity={vO}>
      {[['17', 425, 132], ['250', 560, 132], ['0x3F', 500, 205]].map(([t, x, y], i) => (
        <g key={i} transform={`translate(${(rnd(`jx${i}${S.f}`) - 0.5) * 26 * shake},${(rnd(`jy${i}${S.f}`) - 0.5) * 20 * shake})`}>
          <rect x={(x as number) - 52} y={(y as number) - 40} width={104} height={56} rx={8} fill="#141820" stroke={rgba('#ffffff', 0.25)} strokeWidth={2} />
          <Tx x={x as number} y={y as number} s={36} c="#f1efe8" mono w={500}>{t}</Tx>
        </g>
      ))}
    </g>
  ) : null;
  const cityProps = {lit, lab, labS: 38, gates: gatesOutline, open, hand, wall: 0.25 * all + 0.4 * gatesOutline * 0};
  const fxOn = S.f >= cutF0 && S.f < cutF1 + 8;
  const thick = clamp01((S.f - cutF0) / 6) * (1 - clamp01((S.f - cutF1) / 8));
  const ramR = BLK.ram;
  // ADC: the cart and the ticket
  const cartP = e('21.20s', 30);
  const cartX = lerp(150, P(145, 500).x, cartP), cartY = P(0, 500).y;
  const ticket = S.on('24.80s') ? S.sp('24.80s', 0, {damping: 14}) : 0;
  // serial bits, one per beat
  const bits = '10110010'.split('');
  const lane0 = P(1000, 500);
  return (
    <>
      <Svg>
        {/* the power feed */}
        <line x1={300} y1={250} x2={P(20, 0).x} y2={250} stroke={mix('#4a5263', C.gold, power)} strokeWidth={5} />
        <PowerSym x={262} y={250} on={power} />
        <City x={X} y={Y} size={Z} {...cityProps}>
          {/* instruction tiles in downtown, with the marker */}
          {lab.cpu > 0 ? (
            <g opacity={lab.cpu}>
              {[0, 1, 2, 3, 4].map(i => <rect key={i} x={392 + i * 46} y={486} width={38} height={38} rx={5} fill={i < steps ? rgba(C.blue, 0.55) : rgba(C.blue, 0.2)} stroke={rgba('#cfe3ff', 0.6)} strokeWidth={2} />)}
              <rect x={387 + steps * 46} y={481} width={48} height={48} rx={7} fill="none" stroke="#ffffff" strokeWidth={5} />
            </g>
          ) : null}
          {ramVals}
        </City>
        {/* the cart with its wavy voltage */}
        {cartP > 0 ? (
          <g opacity={Math.min(1, cartP * 3)}>
            <Vehicle x={cartX} y={cartY} w={110} h={58} c={C.amber} />
            <path d={`M${cartX - 44},${cartY} ${Array.from({length: 9}, (_, i) => `L${cartX - 44 + i * 11},${cartY + (i % 2 ? -14 : 14) * Math.sin(i)}`).join(' ')}`} fill="none" stroke={C.bg} strokeWidth={4} strokeLinejoin="round" />
          </g>
        ) : null}
        {ticket > 0 ? (
          <g opacity={Math.min(1, ticket * 2)} transform={`translate(${P(250, 520).x},${P(250, 520).y + (1 - ticket) * 30})`}>
            <rect x={-46} y={-26} width={92} height={52} rx={6} fill={C.blue} />
            <Tx x={0} y={11} s={32} c={C.bg} mono w={700}>512</Tx>
          </g>
        ) : null}
        {/* the serial lane leaving the east wall */}
        {lab.ser > 0 ? <line x1={lane0.x} y1={lane0.y} x2={lerp(lane0.x, 1890, lab.ser)} y2={lane0.y} stroke={rgba(C.blue, 0.7)} strokeWidth={8} strokeDasharray="18 12" /> : null}
        {bits.map((b, i) => {
          const j = bits.length - 1 - i; // the last bit leaves first, so the line reads left to right
          const t0 = S.at('36.16s') + j * 5;
          if (S.f < t0) return null;
          const p = S.ease(t0, 18);
          const x = lerp(lane0.x - 10, 1858 - j * 54, p);
          return (
            <g key={i}>
              <rect x={x - 22} y={lane0.y - 22} width={44} height={44} rx={8} fill={b === '1' ? C.blue : '#1a1e26'} stroke="#cfe3ff" strokeWidth={2.5} />
              <Tx x={x} y={lane0.y + 11} s={30} c={b === '1' ? C.bg : '#cfe3ff'} mono>{b}</Tx>
            </g>
          );
        })}
        {pinsOut > 0 ? <line x1={500} y1={P(20, 830).y} x2={P(20, 830).x - 22} y2={P(20, 830).y} stroke={rgba(C.blue, 0.8 * pinsOut)} strokeWidth={4} /> : null}
      </Svg>
      {/* zigzag: the power going out of the market square only */}
      {fxOn ? (
        <Fx x={X + ramR[0] * k} y={Y + ramR[1] * k} w={ramR[2] * k} h={ramR[3] * k}
          effects={thick > 0 ? [zigzag({colors: ['#ff6b6b', '#16181d'], thickness: Math.max(0.1, 5 * thick), gap: 3, amplitude: Math.min(500, 6 + 30 * shake), wavelength: 34, offset: (S.f - cutF0) * 9, maskToSourceAlpha: true})] : []}>
          <CityCrop w={ramR[2] * k} h={ramR[3] * k} vb={ramR} {...cityProps}>{ramVals}</CityCrop>
        </Fx>
      ) : null}
      {pinsOut > 0 ? <div style={{position: 'absolute', left: 230, top: P(20, 830).y - 26, opacity: pinsOut, ...txt(36, 800, '#dbe9ff'), letterSpacing: 2}}>I/O PINS</div> : null}
      {S.on('12.40s') ? <Illus x={X + 370 * k} y={112} t="for example" at="12.40s" /> : null}
      {S.on('24.80s') ? <Illus x={P(60, 640).x} y={P(60, 640).y + 6} t="for example" at="24.80s" /> : null}
      <Pill at="39.96s" x={700} y={948} c={C.green}>cheap</Pill>
      <Pill at="40.60s" x={882} y={948} c={C.green}>small</Pill>
      <Pill at="42.32s" x={1062} y={948} c={C.green}>low power</Pill>
    </>
  );
};

// ================================================================ S1-2 Microprocessor or microcontroller
const SUB = [
  {t: 'memory', x: 480, y: 470, w: 240, h: 150, at: '7.44s', dx: 1},
  {t: 'I/O', x: 1440, y: 470, w: 240, h: 150, at: '8.80s', dx: -1},
  {t: 'timers', x: 960, y: 720, w: 240, h: 110, at: '9.60s', dx: 0},
];
export const F04: React.FC = () => {
  const S = useS();
  const e = (key: string, dur = 14, d = 0) => (S.on(key, d) ? S.ease(key, dur, d) : 0);
  const slide = e('18.24s', 30);
  const wallIn = e('19.68s', 16);
  const shrinkC = e('s3', 26);
  const ghost = wallIn * (1 - shrinkC);
  // board group placement: full size, then small on the left
  const bsc = lerp(1, 0.45, shrinkC), bcx = lerp(960, 470, shrinkC), bcy = lerp(505, 400, shrinkC);
  const bT = `translate(${bcx},${bcy}) scale(${bsc}) translate(-960,-505)`;
  const subPos = (s: typeof SUB[0], sl: number) => {
    const tx = s.dx === 1 ? 960 - 100 - s.w / 2 * 0.6 : s.dx === -1 ? 960 + 100 + s.w / 2 * 0.6 : 960;
    const ty = s.dx === 0 ? 470 + 100 + s.h / 2 * 0.6 : 470;
    return {x: lerp(s.x, tx, sl), y: lerp(s.y, ty, sl), k: lerp(1, 0.6, sl)};
  };
  const sl = slide * (1 - shrinkC);
  const hw = e('11.44s', 16);
  const hwLen = 1 - sl;
  const fxOn = S.on('12.00s') && !S.on('15.60s', 8);
  const bright = e('14.08s', 10);
  const settle = S.on('15.60s') ? S.lin('15.60s', 8) : 0;
  const lineFx = (dir: 'horizontal' | 'vertical') => fxOn && settle < 1 ? [lines({colors: bright > 0.5 ? ['#dcebff', '#9cc8ff'] : ['#6aa9ff', '#4f8fe0'], direction: dir, thickness: 2 + 0.6 * bright, gap: 4, offset: 0, maskToSourceAlpha: true})] : [];
  // city
  const cityO = wallIn;
  const cs = lerp(360, 300, shrinkC), ccx = lerp(960, 1440, shrinkC), ccy = lerp(480, 400, shrinkC);
  const boardO = 1 - 0.75 * ghost;
  const words = (i: number) => (i === 0 ? (S.on('0.68s', 10) ? 1 : 0.55) * (1 - 0.45 * e('s2', 10)) : 0.55 + 0.45 * e('s2', 10));
  const highways = (o: number) => (
    <g opacity={o}>
      <rect x={600} y={440} width={260 * hwLen * hw} height={60} fill={R.road} />
      <rect x={1060 + 260 * (1 - hwLen * hw)} y={440} width={260 * hwLen * hw} height={60} fill={R.road} />
      <rect x={930} y={570} width={60} height={95 * hwLen * hw} fill={R.road} />
    </g>
  );
  const flow = bright > 0 && !S.on('15.60s') ? (S.f - S.at('14.08s')) / 30 : -1;
  return (
    <>
      <In at="0.68s" x={0} y={118} w={1920} from="fade" out="s3">
        <div style={{display: 'flex', justifyContent: 'center', gap: 120}}>
          {['microprocessor', 'microcontroller'].map((w, i) => <div key={i} style={{...txt(46, 800, C.text), opacity: words(i)}}>{w}</div>)}
        </div>
      </In>
      <Svg>
        {S.on('6.24s') ? (
          <g transform={bT} opacity={boardO * S.lin('6.24s', 12)}>
            <rect x={260} y={210} width={1400} height={590} rx={26} fill="#1e232c" stroke="#4a5263" strokeWidth={4} />
            {highways(1)}
            {/* downtown */}
            <rect x={860} y={370} width={200} height={200} rx={14} fill={rgba(C.blue, 0.22)} stroke={C.blue} strokeWidth={5} />
            {[0, 1, 2].map(i => <rect key={i} x={884 + i * 54} y={392} width={42} height={[64, 84, 56][i]} rx={4} fill={rgba(C.blue, 0.45)} />)}
            <g opacity={1 - shrinkC}><Tx x={960} y={545} s={38} c="#dbe9ff" w={800}>CPU</Tx></g>
            {SUB.map((s, i) => {
              if (!S.on(s.at)) return null;
              const p = subPos(s, sl);
              const o = S.lin(s.at, 10) * (1 - 0.9 * wallIn * (1 - shrinkC));
              return (
                <g key={i} opacity={o} transform={`translate(${p.x},${p.y}) scale(${p.k})`}>
                  <rect x={-s.w / 2} y={-s.h / 2} width={s.w} height={s.h} rx={12} fill="#2a2f3a" stroke={R.grey} strokeWidth={4} />
                  {Array.from({length: 6}, (_, j) => <rect key={j} x={-s.w / 2 + 24 + j * ((s.w - 48) / 5) - 5} y={-s.h / 2 - 12} width={10} height={12} fill={R.grey} />)}
                  {Array.from({length: 6}, (_, j) => <rect key={'b' + j} x={-s.w / 2 + 24 + j * ((s.w - 48) / 5) - 5} y={s.h / 2} width={10} height={12} fill={R.grey} />)}
                  <g opacity={1 - shrinkC}><Tx x={0} y={13} s={38} c="#e7e9ee" w={700}>{s.t}</Tx></g>
                </g>
              );
            })}
          </g>
        ) : null}
        {cityO > 0 ? <City x={ccx - cs / 2} y={ccy - cs / 2} size={cs} o={cityO} lit={{cpu: 1, flash: 0.8, ram: 0.8, tim: 0.8, adc: 0.6, ser: 0.6}} wall={0.6} gates={0.5} /> : null}
        {/* the laptop: under the board, later under the small board */}
        {S.on('15.60s') ? <Laptop x={lerp(870, 380, shrinkC)} y={lerp(828, 600, shrinkC)} w={180} h={105} o={S.lin('15.60s', 10)} /> : null}
        {S.on('30.48s') ? <Washer x={1290} y={600} s={0.82} o={S.lin('30.48s', 10)} /> : null}
        {S.on('31.92s') ? <Rover x={1450} y={660} s={0.95} o={S.lin('31.92s', 10)} /> : null}
      </Svg>
      {/* lines: the dozens of parallel wires between separate chips, painted as lane lines */}
      {fxOn ? (
        <>
          <Fx x={600} y={440} w={720} h={60} effects={lineFx('horizontal')}>
            <svg width={720} height={60} viewBox="600 440 720 60" style={{position: 'absolute', left: 0, top: 0}}>
              <rect x={600} y={440} width={260} height={60} fill={R.road} /><rect x={1060} y={440} width={260} height={60} fill={R.road} />
            </svg>
          </Fx>
          <Fx x={930} y={570} w={60} h={95} effects={lineFx('vertical')}>
            <div style={{width: 60, height: 95, background: R.road}} />
          </Fx>
        </>
      ) : null}
      {flow >= 0 ? <Svg>
            {flow >= 0 ? [0, 1, 2, 3, 4, 5].map(i => {
              const u = ((flow * 0.9 + i / 6) % 1);
              return (
                <g key={i}>
                  <rect x={600 + 260 * u - 16} y={452 + (i % 3) * 14} width={32} height={6} rx={3} fill="#ffffff" />
                  <rect x={1320 - 260 * u - 16} y={458 + (i % 3) * 14} width={32} height={6} rx={3} fill="#ffffff" />
                  <rect x={946 + (i % 3) * 12} y={570 + 95 * u - 14} width={6} height={28} rx={3} fill="#ffffff" />
                </g>
              );
            }) : null}
      </Svg> : null}
      <In at="12.00s" x={1006} y={596} from="fade" out="15.60s">
        <div style={{...txt(28, 700, '#9cc8ff')}}>dozens of wires per road</div>
      </In>
      {S.on('6.24s') && !S.on('s3') ? <Illus x={1520} y={226} at="6.24s" /> : null}
      {cityO > 0 && shrinkC < 1 ? (
        <In at="19.68s" x={ccx - 120} y={ccy + cs / 2 + 14} w={240} from="fade" out="s3">
          <div style={{textAlign: 'center', ...txt(40, 800, '#dbe9ff')}}>MCU</div>
        </In>
      ) : null}
      {[['cheap', '22.48s'], ['small', '23.08s'], ['frugal', '23.52s'], ['one fixed job', '25.36s']].map(([t, at], i) => (
        <Pill key={i} at={at} x={1220} y={318 + i * 76} c={C.green} out="s3" from="left">{t}</Pill>
      ))}
      <In at="33.48s" x={170} y={830} w={600} from="up">
        <div style={{textAlign: 'center', ...txt(44, 800, C.text)}}>microprocessor</div>
      </In>
      <In at="33.48s" x={1140} y={830} w={600} from="up" d={4}>
        <div style={{textAlign: 'center', ...txt(44, 800, C.blue)}}>microcontroller</div>
      </In>
    </>
  );
};

// ================================================================ S1-3 Three buses
const ROWS = 44; // 00 … 57 drawn, then a gap, then FE FF
const ROW_H = 18, ST_Y = 140, SX = 1350, SW = 310;
const rowY = (r: number) => ST_Y + r * ROW_H;
const hex = (n: number) => n.toString(16).toUpperCase().padStart(2, '0');
/** The long street of numbered houses, evens on the left and odds on the right (local to its box). */
const Street: React.FC<{reveal: number; nums: number; hot: number}> = ({reveal, nums, hot}) => (
  <svg width={SW} height={880} viewBox={`${SX} 120 ${SW} 880`} style={{position: 'absolute', left: 0, top: 0}}>
    <rect x={SX + 130} y={120} width={50} height={880} fill={R.road} opacity={reveal > 0 ? 1 : 0} />
    {Array.from({length: ROWS + 1}, (_, r) => {
      const last = r === ROWS;
      const rr = last ? r + 1.4 : r;
      const o = clamp01(reveal * (ROWS + 6) - r);
      if (o <= 0) return null;
      const fade = rr > 34 ? clamp01(1 - (rr - 34) / 16) : 1;
      const nums2 = last ? [254, 255] : [r * 2, r * 2 + 1];
      return (
        <g key={r} opacity={o * (last ? 0.85 : fade)}>
          {nums2.map((n, j) => {
            const x = j === 0 ? SX + 20 : SX + 190;
            const isHot = n === 0x2a;
            return (
              <g key={j}>
                <rect x={x} y={rowY(rr) + 1} width={100} height={ROW_H - 3} rx={3} fill={isHot ? mix('#2a303b', '#3b5a85', hot) : '#2a303b'} stroke={isHot ? mix('#4a5263', C.blue, hot) : '#4a5263'} strokeWidth={isHot ? 2 + 2 * hot : 1.5} />
                <text x={x + 50} y={rowY(rr) + 13} fill={rgba('#e7ecf5', nums)} fontFamily={MONO} fontSize={12} fontWeight={700} textAnchor="middle">{hex(n)}</text>
              </g>
            );
          })}
        </g>
      );
    })}
    <text x={SX + 155} y={rowY(ROWS + 0.75)} fill="#8b93a3" fontFamily={MONO} fontSize={16} textAnchor="middle" opacity={clamp01(reveal * 2 - 1)}>⋮</text>
  </svg>
);

export const F05: React.FC = () => {
  const S = useS();
  const e = (key: string, dur = 14, d = 0) => (S.on(key, d) ? S.ease(key, dur, d) : 0);
  const RY = [450, 540, 630];
  const names = ['ADDRESS', 'CONTROL', 'DATA'];
  const roads = e('5.12s', 20);
  const CARD = {x: 1150, y: 400, w: 180, h: 280};
  const reveal = S.on('6.24s') ? S.lin('6.24s', 30) : 0;
  const nums = e('7.76s', 12);
  // the lens
  const lensOn = S.on('9.28s') && !S.on('s1');
  const lensIn = S.on('9.28s') ? S.lin('9.28s', 8) : 0;
  const lensOut = S.on('s1', -10) ? S.lin('s1', 8, -10) : 0;
  const lensO = clamp01(lensIn * (1 - lensOut));
  const ly = S.on('9.28s') ? interpolate(S.f, [S.at('9.28s'), S.at('11.68s')], [rowY(1), rowY(21) + 9], {...CL, easing: (t: number) => 1 - Math.pow(1 - t, 2)}) : rowY(1);
  const lx = SX + 70;
  const card = e('s1', 16);
  const hot = e('15.84s', 10);
  const door = e('21.12s', 12);
  const arrow = e('16.88s', 10);
  const readW = e('20.00s', 10);
  const pulse = (i: number) => (S.on('28.56s', i * 8) ? bump(S.lin('28.56s', 14, i * 8)) : 0);
  const rider = (t0: string, t1: string, fromX: number, toX: number) => {
    if (!S.on(t0)) return null;
    return interpolate(S.f, [S.at(t0), S.at(t1)], [fromX, toX], {...CL, easing: (t: number) => t * t * (3 - 2 * t)});
  };
  const aX = rider('14.40s', '15.84s', 470, CARD.x - 50);
  const dX = rider('22.40s', '24.56s', CARD.x - 50, 470);
  const capX = 890;
  return (
    <>
      <Svg>
        {/* downtown */}
        {S.on('1.36s') ? (
          <g opacity={S.lin('1.36s', 12)}>
            <rect x={150} y={360} width={300} height={360} rx={18} fill={rgba(C.blue, 0.2)} stroke={C.blue} strokeWidth={5} />
            {[0, 1, 2, 3].map(i => <rect key={i} x={176 + i * 66} y={386} width={50} height={[90, 120, 80, 104][i]} rx={5} fill={rgba(C.blue, 0.45)} />)}
            <Tx x={300} y={690} s={44} c="#dbe9ff" w={800}>CPU</Tx>
          </g>
        ) : null}
        {/* three roads */}
        {RY.map((y, i) => roads > 0 ? (
          <g key={i}>
            <rect x={450} y={y - 20} width={(CARD.x - 450) * roads} height={40} fill={mix(R.road, '#4d6c99', pulse(i))} />
            <Tx x={480} y={y + 9} s={24} c={mix('#9aa3b5', '#ffffff', pulse(i))} a="start" w={800} ls={3}>{names[i]}</Tx>
          </g>
        ) : null)}
        {/* the control road's turn arrow, and read */}
        {arrow > 0 ? (
          <g opacity={arrow}>
            <path d="M690,548 h56 v-14" fill="none" stroke="#ffffff" strokeWidth={6} strokeLinejoin="round" />
            <polygon points="736,536 756,536 746,522" fill="#ffffff" />
          </g>
        ) : null}
        {readW > 0 ? <Tx x={790} y={549} s={28} c="#ffffff" a="start" w={800} o={readW}>read</Tx> : null}
        {/* the house, pulled out of the street */}
        {card > 0 ? (
          <g opacity={card}>
            <line x1={CARD.x + CARD.w} y1={rowY(21) + 9} x2={SX + 20} y2={rowY(21) + 9} stroke={mix('#5a6274', C.blue, hot)} strokeWidth={3} strokeDasharray="6 6" />
            <path d={`M${CARD.x},${CARD.y + 70} L${CARD.x + CARD.w / 2},${CARD.y} L${CARD.x + CARD.w},${CARD.y + 70} V${CARD.y + CARD.h} H${CARD.x} Z`} fill="#2a303b" stroke={mix('#8a93a6', C.blue, hot)} strokeWidth={5 + 2 * hot} strokeLinejoin="round" />
            <Tx x={CARD.x + CARD.w / 2} y={CARD.y + 112} s={44} c={mix('#e7ecf5', '#9cc8ff', hot)} mono w={700}>2A</Tx>
            <rect x={CARD.x + 40} y={CARD.y + 140} width={100} height={130} rx={6} fill="#11141a" stroke="#8a93a6" strokeWidth={3} />
            {door > 0 ? <Tx x={CARD.x + 90} y={CARD.y + 218} s={40} c={C.gold} mono w={700} o={door}>3F</Tx> : null}
            <rect x={CARD.x + 40} y={CARD.y + 140} width={100 * (1 - 0.86 * door)} height={130} rx={6} fill="#3a4150" stroke="#8a93a6" strokeWidth={3} />
            {door < 0.6 ? <circle cx={CARD.x + 40 + 100 * (1 - 0.86 * door) - 16} cy={CARD.y + 205} r={6} fill="#c9ced8" /> : null}
          </g>
        ) : null}
        {/* riders */}
        {aX !== null && !S.on('15.84s', 12) ? (
          <g opacity={1 - (S.on('15.84s') ? S.lin('15.84s', 12) : 0)}>
            <rect x={aX - 42} y={RY[0] - 24} width={84} height={48} rx={10} fill={C.blue} />
            <Tx x={aX} y={RY[0] + 11} s={30} c={C.bg} mono w={800}>2A</Tx>
          </g>
        ) : null}
        {dX !== null ? (
          <g opacity={1 - (S.on('s4') ? S.lin('s4', 10) : 0)}>
            <rect x={dX - 42} y={RY[2] - 24} width={84} height={48} rx={10} fill={C.gold} />
            <Tx x={dX} y={RY[2] + 11} s={30} c={C.bg} mono w={800}>3F</Tx>
          </g>
        ) : null}
      </Svg>
      <Fx x={SX} y={120} w={SW} h={880} effects={lensOn && lensO > 0 ? [magnify({center: [clamp01((lx - SX) / SW), clamp01((ly - 120) / 880)], magnification: 270, size: 96, feather: 6, opacity: lensO, scaling: 'soft'})] : []}>
        <Street reveal={reveal} nums={0.35 + 0.65 * nums} hot={hot} />
      </Fx>
      {lensOn && lensO > 0 ? <div style={{position: 'absolute', left: lx - 100, top: ly - 100, width: 200, height: 200, borderRadius: 999, border: `5px solid ${rgba('#e7ecf5', lensO)}`, boxShadow: `0 0 24px ${rgba('#000', 0.5 * lensO)}`}} /> : null}
      {[['where', '25.36s'], ['what to do', '26.08s'], ['the value itself', '27.20s']].map(([t, at], i) => (
        <Pill key={i} at={at} x={capX} y={RY[i] - 23} c={C.gold} s={28} solid>{t}</Pill>
      ))}
      {S.on('6.24s') ? <Illus x={SX + 20} y={78} at="6.24s" /> : null}
    </>
  );
};
