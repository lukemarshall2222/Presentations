// Scenes for section 8: Scopes and analyzers (S8-1, S8-2)
import React from 'react';
import {C, rgba, useS, Svg, H, rnd, MONO, FONT} from '../kit';
import {Illus} from '../fx';
import {Scope, tracePath, sq, Tx, Mark, Pill, Lb, IconLaptop, IconTag, IconUsbPlug, STRING, lerp, clamp01, mix} from '../motifs';

// S8-1: one screen, re-laned three times
export const F24: React.FC = () => {
  const S = useS();
  const W = 1100, Hh = 520, X = 382, Y = 205, pad = 28;
  const BW = W + 2 * pad;
  const panel = S.ease('0.48s', 14);
  const osc = S.ease('5.44s', 12) * (1 - S.ease('16.96s', 12));
  const la = S.ease('18.72s', 12) * (1 - S.ease('25.92s', 12));
  const mso = S.ease('25.92s', 12);
  const slot = S.on('25.92s') ? 2 : S.on('16.96s') ? 1 : S.on('5.44s') ? 0 : -1;
  const ph = S.on('32.48s') ? (S.f - S.at('32.48s')) * 0.004 : 0;
  // oscilloscope view: upper analog curve, lower square wave that sags when stuck
  const upY = Hh * 0.27, loY = Hh * 0.73, amp = Hh * 0.16;
  const curve = (u: number) => upY - amp * (0.75 * Math.sin(u * Math.PI * 4.2) + 0.25 * Math.sin(u * Math.PI * 11 + 1));
  const stuck = S.ease('13.20s', 14);
  const sqF = (u: number) => {
    const v = sq(u, 6, 0.5);
    const base = loY + amp * (v ? -1 : 1);
    if (u > 0.58 && u < 0.76) return lerp(base, loY + amp * 0.05, stuck);
    return base;
  };
  const curveP = S.ease('6.64s', 26), sqP = S.ease('9.84s', 22);
  // logic analyzer: thin lanes
  const n = S.on('22.64s') ? 64 : S.on('21.72s') ? 32 : S.on('21.00s') ? 16 : 8;
  const lanes = (count: number, y0: number, y1: number, key: string) => Array.from({length: count}, (_, i) => {
    const lh = (y1 - y0) / count, top = y0 + i * lh;
    const per = 3 + Math.floor(rnd(key + i) * 12), duty = 0.3 + 0.4 * rnd(key + 'd' + i), p0 = rnd(key + 'p' + i);
    const d = tracePath(W, u => top + lh * (sq(u + ph, per, duty, p0) ? 0.2 : 0.8), 360);
    return <path key={key + i} d={d} fill="none" stroke={C.teal} strokeWidth={count > 32 ? 1.2 : count > 16 ? 1.6 : 2.5} />;
  });
  const chip = S.on('30.96s') ? '8 or 16 digital' : S.on('25.92s') ? '' : S.on('21.00s') ? `${n} channels` : S.on('8.88s') && !S.on('16.96s') ? '2 or 4 channels' : '';
  const chipO = S.on('25.92s') && !S.on('30.96s') ? 0 : 1;
  const names = ['oscilloscope', 'logic analyzer', 'mixed-signal oscilloscope'];
  return (
    <>
      <H color={C.gold} at="0.30s">Three ways to see a signal</H>
      <Scope x={X} y={Y} W={W} H={Hh} o={panel} grid={0.6}>
        {/* time arrow */}
        <g opacity={S.ease('1.60s', 12)}>
          <line x1={20} y1={Hh - 16} x2={W - 30} y2={Hh - 16} stroke={rgba(C.text, 0.35)} strokeWidth={2} />
          <path d={`M${W - 30},${Hh - 24} L${W - 14},${Hh - 16} L${W - 30},${Hh - 8} Z`} fill={rgba(C.text, 0.35)} />
          <text x={W - 40} y={Hh - 28} fill={rgba(C.text, 0.5)} fontFamily={FONT} fontWeight={700} fontSize={24} textAnchor="end">time</text>
        </g>
        {osc > 0 ? <g opacity={osc}>
          <path d={tracePath(W, curve, 300, 0, Math.max(0.001, curveP))} fill="none" stroke={C.gold} strokeWidth={4} />
          {sqP > 0 ? <path d={tracePath(W, sqF, 600, 0, Math.max(0.001, sqP))} fill="none" stroke={C.teal} strokeWidth={4} /> : null}
          {S.on('15.60s') ? <g opacity={S.ease('15.60s', 10)}>
            <path d={`M${0.58 * W},${loY - amp - 16} L${0.58 * W},${loY - amp - 26} L${0.76 * W},${loY - amp - 26} L${0.76 * W},${loY - amp - 16}`} fill="none" stroke={C.gold} strokeWidth={3} />
            <line x1={0.6 * W} y1={loY - amp} x2={0.6 * W} y2={loY + amp} stroke={C.gold} strokeWidth={2} strokeDasharray="6 6" />
          </g> : null}
        </g> : null}
        {la > 0 ? <g opacity={la}>{lanes(n, 20, Hh - 40, 'la' + n)}</g> : null}
        {mso > 0 ? <g opacity={mso}>
          {S.on('29.04s') ? <g opacity={S.ease('29.04s', 12)}>
            <path d={tracePath(W, u => Hh * 0.12 - Hh * 0.07 * Math.sin((u + ph) * Math.PI * 5), 300)} fill="none" stroke={C.gold} strokeWidth={3.5} />
            <path d={tracePath(W, u => Hh * 0.32 - Hh * 0.07 * Math.sin((u + ph) * Math.PI * 9 + 2) * (0.6 + 0.4 * Math.cos((u + ph) * 7)), 300)} fill="none" stroke={C.gold} strokeWidth={3.5} />
          </g> : <g>{lanes(4, 20, Hh - 40, 'mx')}</g>}
          {S.on('30.32s') ? <g opacity={S.ease('30.32s', 10)}>{lanes(8, Hh * 0.44, Hh - 40, 'md')}</g> : null}
        </g> : null}
      </Scope>
      <Svg>
        {/* stuck label leader */}
        {S.on('15.60s') && !S.on('16.96s') ? <line x1={X + pad + 0.76 * W} y1={Y + pad + loY - amp - 26} x2={1560} y2={Y + pad + loY - amp - 60} stroke={C.gold} strokeWidth={2} opacity={osc * S.ease('15.60s', 10)} /> : null}
        {/* laptop linked to the panel */}
        {S.on('24.84s') ? <g opacity={S.ease('24.84s', 12) * (1 - S.ease('25.92s', 12))}>
          <line x1={X + BW} y1={Y + 380} x2={1660} y2={Y + 430} stroke={C.slate} strokeWidth={4} />
          <IconLaptop x={1730} y={Y + 440} s={1.1} />
        </g> : null}
        {/* name slots */}
        {names.map((nm, i) => {
          const o = S.ease('3.96s', 10, i * 3);
          const l = slot === i ? 1 : 0;
          const w = [300, 300, 480][i], x0 = [382, 712, 1042][i];
          return o > 0 ? (
            <g key={nm} opacity={o * (slot >= 0 && !l ? 0.55 : 1)}>
              <rect x={x0} y={912} width={w} height={68} rx={14} fill={l ? rgba(C.gold, 0.16) : 'none'} stroke={l ? C.gold : C.slate} strokeWidth={l ? 4 : 2.5} />
              {slot >= i ? <Tx x={x0 + w / 2} y={956} s={30} c={l ? C.gold : C.dim} a="middle">{nm}</Tx> : <Tx x={x0 + w / 2} y={956} s={30} c={C.dim} a="middle">{String(i + 1)}</Tx>}
            </g>
          ) : null;
        })}
      </Svg>
      {chip ? <div style={{position: 'absolute', left: 1560, top: Y + 40, opacity: chipO}}><Pill c={C.teal} s={28}>{chip}</Pill></div> : null}
      <Lb at="15.60s" x={1560} y={Y + loY - amp - 120} w={330} s={28} c={C.gold} wrap out="16.96s">stuck between high and low</Lb>
      {S.on('13.20s') && !S.on('16.96s') ? <Illus x={X + pad + 0.58 * W} y={Y + pad + Hh - 90} t="sketch" at="13.20s" /> : null}
      <Lb at="32.48s" x={1560} y={Y + 200} w={330} s={28} c={C.text} wrap>analog and digital, side by side</Lb>
    </>
  );
};

// S8-2: bits dropped from the data line at each clock edge, eight to a byte
const BYTES = [0x48, 0x69, 0x21];
const BITS = BYTES.flatMap(b => Array.from({length: 8}, (_, i) => (b >> (7 - i)) & 1));
export const F25: React.FC = () => {
  const S = useS();
  const W = 1100, Hh = 480, X = 160, Y = 345, pad = 28;
  const L0 = 150, CW = (W - L0 - 20) / 24;
  const cx = (i: number) => L0 + (i + 0.5) * CW; // rising edge of bit i
  const gx = (i: number) => { const j = i % 8; return L0 + (Math.floor(i / 8) * 8 + 4) * CW + (j - 3.5) * CW * 0.82 + (j >= 4 ? 8 : -8); }; // bit position in the strip, nibble gap
  const byteC = (k: number) => L0 + (k * 8 + 4) * CW;
  const strip = S.ease('2.16s', 12);
  const laneY = {clk: 200, data: 300, sel: 400};
  const a = 34;
  const x0 = L0 - 10, x1 = L0 + 24 * CW + 10;
  const clkF = (u: number) => { const x = u * W; if (x < x0 + 10 || x > x1 - 10) return laneY.clk + a; const c = (x - L0) / CW; return laneY.clk + ((((c % 1) + 1) % 1) >= 0.5 ? -a : a); };
  const dataF = (u: number) => { const x = u * W; const i = Math.floor((x - L0) / CW); if (i < 0 || i > 23) return laneY.data + a; return laneY.data + (BITS[i] ? -a : a); };
  const selF = (u: number) => { const x = u * W; return laneY.sel + (x > x0 && x < x1 ? a : -a); };
  const lane = (k: 'clk' | 'data' | 'sel', at: string, f: (u: number) => number, label: string) => {
    const p = S.ease(at, 16);
    return p > 0 ? <g key={k} opacity={p}>
      <text x={14} y={laneY[k] + 9} fill={C.teal} fontFamily={MONO} fontWeight={700} fontSize={24}>{label}</text>
      <path d={tracePath(W, f, 900, L0 / W, lerp(L0 / W, 1, p))} fill="none" stroke={C.teal} strokeWidth={3} />
    </g> : null;
  };
  const cur = S.ease('10.16s', 10);
  const meant = S.ease('18.64s', 16);
  const card = S.ease('16.76s', 14);
  const panelO = S.ease('0.40s', 14);
  const vals = ['0x48', '0x69', '0x21'];
  return (
    <>
      <H color={C.gold} at="0.20s">A protocol analyzer reads the bytes</H>
      <Scope x={X} y={Y} W={W} H={Hh} o={panelO} grid={0.35}>
        {/* decode strip */}
        {strip > 0 ? <g opacity={strip}>
          <rect x={L0 - 14} y={8} width={(W - L0) * strip + 4} height={112} rx={10} fill={rgba(C.violet, 0.08)} stroke={rgba(C.violet, 0.5)} strokeWidth={2} />
          <text x={14} y={70} fill={C.violet} fontFamily={MONO} fontWeight={700} fontSize={22}>decode</text>
        </g> : null}
        {lane('clk', '4.24s', clkF, 'CLK')}
        {lane('data', '5.04s', dataF, 'DATA')}
        {lane('sel', '6.16s', selF, 'SELECT')}
        {/* cursors at rising edges */}
        {cur > 0 ? Array.from({length: 24}, (_, i) => <line key={i} x1={cx(i)} y1={140} x2={cx(i)} y2={laneY.data + a + 10} stroke={C.gold} strokeWidth={1.5} opacity={0.55 * cur} />) : null}
        {/* falling bits */}
        {BITS.map((b, i) => {
          const st = S.at('10.64s') + i;
          if (S.f < st) return null;
          const p = clamp01((S.f - st) / 8);
          const grouped = S.ease('11.60s', 10);
          const x = lerp(cx(i), gx(i), grouped);
          const y = lerp(laneY.data, 48, 1 - (1 - p) * (1 - p));
          return <text key={i} x={x} y={y} fill={C.violet} fontFamily={MONO} fontWeight={700} fontSize={24} textAnchor="middle">{b}</text>;
        })}
        {/* byte boxes */}
        {BYTES.map((v, k) => {
          const at = ['12.80s', '13.92s', '15.20s'][k];
          if (!S.on(at)) return null;
          const p = S.ease(at, 10);
          const lift = -6 * meant;
          return <g key={k} opacity={p} transform={`translate(0,${lift})`}>
            <rect x={byteC(k) - 4 * CW + 4} y={20} width={8 * CW - 8} height={92} rx={8} fill="none" stroke={mix(C.violet, C.green, meant)} strokeWidth={3} />
            <text x={byteC(k)} y={100} fill={C.violet} fontFamily={MONO} fontWeight={700} fontSize={28} textAnchor="middle">{'⇒ ' + vals[k]}</text>
          </g>;
        })}
      </Scope>
      <Svg>
        {/* code card above the panel: values spread to sit over their byte boxes */}
        {card > 0 ? <g opacity={card} transform={`translate(0,${(1 - card) * -30})`}>
          <rect x={X} y={200} width={W + 56} height={80} rx={16} fill={rgba(C.blue, 0.12)} stroke={C.blue} strokeWidth={3} />
          <Tx x={X + 30} y={251} s={30} c={C.blue} mono>send</Tx>
          {vals.map((v, k) => {
            const tight = X + 140 + k * 100, wide = X + pad + byteC(k) - 36;
            return <Tx key={v} x={lerp(tight, wide, meant)} y={251} s={30} c={C.text} mono>{v}</Tx>;
          })}
          {meant > 0 ? vals.map((v, k) => <line key={v} x1={X + pad + byteC(k)} y1={284} x2={X + pad + byteC(k)} y2={Y + pad + 14} stroke={C.green} strokeWidth={2} strokeDasharray="5 6" opacity={meant} />) : null}
        </g> : null}
        {S.on('18.64s') ? <Mark x={X + W + 56 - 46} y={240} ok s={42} o={S.ease('18.64s', 10, 8)} /> : null}
        {/* price tag and sign-out card */}
        {S.on('20.40s') ? <g opacity={S.ease('20.40s', 10)}>
          <line x1={X + W + 40} y1={Y + 20} x2={1420} y2={Y + 30} stroke={C.dim} strokeWidth={2} />
          <IconTag x={1430} y={Y + 30} s={1.2} h={100} />
          <Tx x={1430} y={Y + 128} s={36} c={C.slate} a="middle">$</Tx>
        </g> : null}
        {S.on('21.84s') ? <g opacity={S.ease('21.84s', 10)} transform={`translate(${(1 - S.ease('21.84s', 12)) * 30},0)`}>
          <rect x={1540} y={Y + 10} width={300} height={190} rx={10} fill={rgba(STRING, 0.1)} stroke={STRING} strokeWidth={3} />
          <rect x={1660} y={Y} width={60} height={18} rx={4} fill={C.slate} />
          <Tx x={1690} y={Y + 58} s={24} c={STRING} a="middle">sign-out</Tx>
          {[0, 1, 2].map(i => <line key={i} x1={1566} y1={Y + 100 + i * 36} x2={1814} y2={Y + 100 + i * 36} stroke={rgba(STRING, 0.6)} strokeWidth={2} />)}
        </g> : null}
        {/* the cheap plug-in analyzer */}
        {S.on('22.80s') ? <g opacity={S.ease('22.80s', 12)}>
          <rect x={1480} y={590} width={220} height={130} rx={14} fill="#2a2f39" stroke={C.slate} strokeWidth={3} />
          {[0, 1, 2, 3].map(i => {
            const g = i >= 2 ? S.ease('25.04s', 10) : 0;
            return <path key={i} d={tracePath(180, u => 610 + i * 26 + (sq(u, 4 + i * 2, 0.5) ? 0 : 14), 120)} transform="translate(1500,0)" fill="none" stroke={mix(C.teal, '#555a63', g)} strokeWidth={2.5} opacity={1 - 0.4 * g} />;
          })}
          <IconUsbPlug x={1790} y={655} s={0.9} />
        </g> : null}
        {/* time saved vs price */}
        {S.on('28.80s') ? <g opacity={S.ease('28.80s', 8)}>
          <rect x={1460} y={830} width={150} height={34} rx={6} fill={rgba(C.slate, 0.5)} stroke={C.slate} strokeWidth={2} />
          <Tx x={1460} y={820} s={24} c={C.dim}>price</Tx>
          <rect x={1460} y={918} width={360 * S.ease('28.80s', 24)} height={34} rx={6} fill={rgba(C.gold, 0.6)} stroke={C.gold} strokeWidth={2} />
          <Tx x={1460} y={908} s={24} c={C.gold}>time saved</Tx>
        </g> : null}
        {S.on('29.84s') ? <Mark x={1856} y={935} ok s={40} o={S.ease('29.84s', 8)} /> : null}
      </Svg>
      <div style={{position: 'absolute', left: 1380, top: 196, opacity: S.ease('8.08s', 10) * (1 - S.ease('16.76s', 8))}}><Pill c={C.teal} s={28}>a bus like SPI</Pill></div>
      <Lb at="25.04s" x={1480} y={734} w={420} s={26} c={C.dim} wrap>limits you may not see</Lb>
      <Illus x={X} y={Y - 36} t="for example" at="16.76s" />
    </>
  );
};
