// Scenes for section 3: The small symbols (S3-1 … S3-5)
import React from 'react';
import {speckle} from '@remotion/effects/speckle';
import {C, FONT, MONO, rgba, useS, Svg, H, Ring, rnd} from '../kit';
import {Fx, Illus} from '../fx';
import {SitePage, Sym, SymKind, FindTag, Tx, Draw, Mark, IconSieve, R1X, lerp, clamp01, mix, Lb, interpolate, CL} from '../motifs';

// S3-1: colour flooded into one wire spreads only through a dot
export const F07: React.FC = () => {
  const S = useS();
  const tiles = [160, 760, 1360];
  const TY = 290, TS = 400;
  const t3 = S.ease('15.68s', 14);
  const tile = (i: number) => S.ease('0.56s', 14, i * 4);
  // tile 1: crossing
  const w1 = S.ease('3.20s', 14), g1 = S.ease('3.20s', 34, 10);
  // tile 2: dot + T
  const dot2 = S.ease('5.76s', 10), w2 = S.ease('9.76s', 12), stem = S.ease('9.76s', 40, 6), arms = S.ease('11.52s', 18);
  const pulse = S.on('21.04s') ? 0.5 + 0.5 * Math.sin((S.f - S.at('21.04s')) / 3) * (1 - S.lin('21.04s', 30)) : 0;
  const w3 = S.ease('14.16s', 12);
  const lost = S.ease('16.08s', 12);
  return (
    <>
      <H color={C.copper} at="0.30s">Only a dot joins two wires</H>
      <Svg>
        {tiles.map((x, i) => {
          const sc = i === 2 ? lerp(1, 0.32, t3) : 1;
          const cx = x + TS / 2, cy = TY + TS / 2;
          return (
            <g key={i} opacity={tile(i)} transform={`translate(${cx},${cy}) scale(${sc}) translate(${-cx},${-cy})`}>
              <rect x={x} y={TY} width={TS} height={TS} rx={18} fill="#0d0f13" stroke={C.line} strokeWidth={3 / sc} />
              {i === 0 ? <g>
                <Draw d={`M${x + 40},${cy} L${x + TS - 40},${cy}`} p={w1} c={C.copper} w={8} len={400} />
                <Draw d={`M${cx},${TY + 40} L${cx},${TY + TS - 40}`} p={w1} c={C.copper} w={8} len={400} />
                <Draw d={`M${x + 40},${cy} L${x + TS - 40},${cy}`} p={g1} c={C.gold} w={10} len={320} />
              </g> : null}
              {i === 1 ? <g>
                <Draw d={`M${x + 40},${cy} L${x + TS - 40},${cy}`} p={w2} c={C.copper} w={8} len={400} />
                <Draw d={`M${cx},${TY + TS - 40} L${cx},${cy}`} p={w2} c={C.copper} w={8} len={200} />
                <Draw d={`M${cx},${TY + TS - 40} L${cx},${cy}`} p={stem} c={C.gold} w={10} len={160} />
                <Draw d={`M${cx},${cy} L${x + 40},${cy}`} p={arms} c={C.gold} w={10 + 6 * pulse} len={160} />
                <Draw d={`M${cx},${cy} L${x + TS - 40},${cy}`} p={arms} c={C.gold} w={10 + 6 * pulse} len={160} />
                <circle cx={cx} cy={cy} r={16 * dot2} fill={arms > 0.5 ? C.gold : C.copper} />
              </g> : null}
              {i === 2 ? <g>
                <Draw d={`M${x + 40},${cy} L${x + TS - 40},${cy}`} p={w3} c={C.copper} w={8 / Math.max(sc, 0.5) * 0.6 + 3} len={400} />
                <Draw d={`M${cx},${TY + 40} L${cx},${TY + TS - 40}`} p={w3} c={C.copper} w={8 / Math.max(sc, 0.5) * 0.6 + 3} len={400} />
                <circle cx={cx} cy={cy} r={16 * w3 * (1 - lost)} fill={C.copper} />
              </g> : null}
            </g>
          );
        })}
        {S.on('17.60s') ? <Mark x={1700} y={440} ok={false} s={56} o={S.ease('17.60s', 10)} /> : null}
        {S.on('11.52s') ? <Mark x={960 + 150} y={TY + 70} ok s={44} o={S.ease('11.52s', 10, 8)} /> : null}
      </Svg>
      <Lb at="4.24s" x={160} y={TY + TS + 30} w={TS} s={34} c={C.text} center>not connected</Lb>
      <Lb at="11.52s" x={760} y={TY + TS + 30} w={TS} s={34} c={C.gold} center>connected</Lb>
      <Lb at="17.60s" x={1300} y={TY + TS + 30} w={520} s={30} c={C.text} center wrap>rare: a dot here is easy to lose</Lb>
      <Lb at="20.24s" x={100} y={880} w={1720} s={56} c={C.gold} wt={800} center>Only a dot joins two wires</Lb>
    </>
  );
};

// S3-2: a sieve that keeps LEDs, buttons and pulls
const LEFT: [SymKind, string, string][] = [['cap', 'capacitor', '4.24s'], ['res', 'resistor', '5.12s'], ['ind', 'inductor', '6.04s'], ['inv', 'inverter', '6.96s'], ['opamp', 'op-amp', '8.08s'], ['diode', 'diode', '8.92s'], ['led', 'LED', '9.68s'], ['sw', 'switch', '10.56s'], ['btn', 'button', '11.28s']];
const RIGHT: [SymKind, string, string][] = [['pwr', 'power', '12.32s'], ['gnd', 'ground', '13.04s'], ['wires', 'connected wires', '13.92s'], ['pu', 'pull-up', '14.96s'], ['pd', 'pull-down', '15.68s'], ['tp', 'test point', '16.56s']];
const GATES: [SymKind, string][] = [['and', 'AND'], ['or', 'OR'], ['not', 'NOT'], ['nand', 'NAND'], ['nor', 'NOR']];
export const F08: React.FC = () => {
  const S = useS();
  const card = S.ease('0.80s', 16);
  const tip = S.ease('20.16s', 26);
  const shake = S.on('25.84s') && !S.on('27.20s') ? Math.sin((S.f - S.at('25.84s')) * 1.6) * 10 * (1 - S.lin('25.84s', 40)) : 0;
  const fall = S.ease('25.84s', 30, 8);
  const SVX = 1420, SVY = 560;
  type It = {k: SymKind; x: number; y: number; keep?: string; i: number};
  const items: It[] = [];
  LEFT.forEach(([k], i) => items.push({k, x: 160, y: 300 + i * 60, i: items.length, keep: k === 'led' ? '28.00s' : k === 'btn' ? '29.20s' : undefined}));
  RIGHT.forEach(([k], i) => items.push({k, x: 540, y: 300 + i * 60, i: items.length, keep: k === 'pu' ? '29.92s' : k === 'pd' ? '31.68s' : undefined}));
  GATES.forEach(([k], i) => items.push({k, x: 170 + i * 150, y: 900, i: items.length}));
  const resIdx = 1;
  const keepPos: Record<string, {x: number; y: number}> = {led: {x: 1180, y: 320}, btn: {x: 1370, y: 320}, pu: {x: 1560, y: 320}, pd: {x: 1740, y: 320}};
  return (
    <>
      <H color={C.copper} at="0.30s">The small symbols</H>
      <div style={{position: 'absolute', left: 100, top: 250, width: 820, height: 760, borderRadius: 20, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${C.line}`, opacity: card * (1 - 0.5 * tip)}} />
      <Svg>
        {/* the box, not these */}
        <g opacity={S.ease('3.28s', 12) * (1 - S.ease('20.16s', 12))}>
          <rect x={1000} y={260} width={120} height={150} rx={8} fill={rgba(C.dim, 0.1)} stroke={C.dim} strokeWidth={4} />
          {[0, 1, 2, 3].map(i => <g key={i}><line x1={984} y1={285 + i * 32} x2={1000} y2={285 + i * 32} stroke={C.dim} strokeWidth={3} /><line x1={1120} y1={285 + i * 32} x2={1136} y2={285 + i * 32} stroke={C.dim} strokeWidth={3} /></g>)}
          <Tx x={1170} y={350} s={34} c={C.dim}>not these</Tx>
        </g>
        {/* names */}
        <g opacity={1 - 0.6 * tip}>
          {LEFT.map(([, n, k], i) => <Tx key={n} x={220} y={310 + i * 60} s={30} c={C.text} w={600} o={S.ease(k, 10)}>{n}</Tx>)}
          {RIGHT.map(([, n, k], i) => <Tx key={n} x={600} y={310 + i * 60} s={30} c={C.text} w={600} o={S.ease(k, 10)}>{n}</Tx>)}
          {S.on('18.64s') ? <rect x={120} y={840} width={780} height={150} rx={14} fill="none" stroke={C.line} strokeWidth={2} opacity={S.ease('18.64s', 10)} /> : null}
          {GATES.map(([, n], i) => <Tx key={n} x={170 + i * 150} y={975} s={26} mono c={C.text} a="middle" o={S.ease('18.64s', 10, i * 2)}>{n}</Tx>)}
        </g>
        {/* the sieve */}
        <g opacity={tip} transform={`translate(${shake},0)`}><IconSieve x={SVX} y={SVY} w={640} /></g>
        {tip > 0 ? <g opacity={fall * (1 - 0.2)}>
          <ellipse cx={SVX} cy={980} rx={240 * fall} ry={22 * fall} fill={rgba(C.dim, 0.18)} />
        </g> : null}
        {items.map((it, j) => {
          const keyK = LEFT.concat(RIGHT)[j] ? LEFT.concat(RIGHT)[j][2] : '18.64s';
          const shown = S.ease(keyK, 10);
          if (shown <= 0) return null;
          const tp = clamp01(tip * 1.5 - (j / items.length) * 0.5);
          const mx = SVX + (rnd('sx' + j) - 0.5) * 460, my = SVY + (rnd('sy' + j) - 0.5) * 120;
          let x = lerp(it.x, mx, tp), y = lerp(it.y, my, tp) - Math.sin(tp * Math.PI) * 140;
          let o = shown, c = C.copper, b = C.slate, s = 0.82;
          x += shake;
          if (j === resIdx) {
            const drop = S.ease('23.64s', 16);
            y += drop * 380; o *= 1 - 0.6 * drop; if (drop > 0) { c = C.dim; b = C.dim; }
          } else if (it.keep) {
            const up = S.ease(it.keep, 18);
            const kp = keepPos[it.k];
            x = lerp(x, kp.x, up); y = lerp(y, kp.y, up); s = lerp(0.82, 1.6, up);
          } else if (fall > 0) {
            y += fall * (380 + rnd('fy' + j) * 40); x = lerp(x, SVX + (rnd('hx' + j) - 0.5) * 380, fall); c = mix(C.copper, C.dim, fall); b = mix(C.slate, C.dim, fall);
          }
          return <Sym key={j} k={it.k} x={x} y={y} s={s} o={o} c={c} b={b} />;
        })}
        <FindTag x={1500} y={700} tx={SVX + (rnd('sx1') - 0.5) * 460} ty={SVY + (rnd('sy1') - 0.5) * 120} p={S.ease('23.08s', 10) * (1 - S.ease('23.64s', 10, 6))} s={28}>what's this one for?</FindTag>
        {[['led', 'LEDs', '28.00s'], ['btn', 'buttons', '29.20s'], ['pu', 'pull-ups', '29.92s'], ['pd', 'pull-downs', '31.68s']].map(([k, n, t]) => (
          <Tx key={k} x={keepPos[k].x} y={keepPos[k].y + 74} s={28} c={C.gold} a="middle" o={S.ease(t, 12, 8)}>{n}</Tx>
        ))}
      </Svg>
      {tip > 0 ? <div style={{position: 'absolute', inset: 0, opacity: tip}}><Illus x={1700} y={680} /></div> : null}
    </>
  );
};

// S3-3: blanks in a code card filled with pin numbers from the schematic
export const F09: React.FC = () => {
  const S = useS();
  const CX = 260, CY = 330, CW = 300, CH = 470;
  const pinY = (n: number) => CY + 22 + (13 - n) * 38; // pins 13 (top) … 2 (bottom) on the right side
  const chip = S.ease('3.92s', 16);
  const ledY = pinY(13), btnY = pinY(2);
  const tLed = S.ease('6.64s', 14), tBtn = S.ease('8.32s', 14);
  const glow = S.ease('10.52s', 12);
  const lift = S.ease('11.28s', 14);
  const fly1 = S.ease('13.84s', 20), fly2 = S.ease('16.52s', 20);
  const wrong = S.on('19.04s') && !S.on('21.28s');
  const fix = S.ease('21.28s', 12);
  const ledOn = S.on('14.48s') ? 1 : 0;
  const btnPulse = S.on('17.04s') ? Math.sin(clamp01(S.lin('17.04s', 20)) * Math.PI) : 0;
  const settleGlow = S.on('21.28s') ? 1 : 0;
  // code card geometry
  const KX = 1040, KY = 470;
  const b1 = {x: KX + 52 + 26 * 18.0, y: KY + 92}, b2 = {x: KX + 52 + 28 * 18.0, y: KY + 172};
  const n13 = {x: CX + CW + 52, y: ledY + 10}, n2 = {x: CX + CW + 52, y: btnY + 10};
  return (
    <>
      <H color={C.blue} at="0.30s">The schematic tells you which pin</H>
      <Svg>
        <g opacity={chip}>
          <rect x={CX} y={CY} width={CW} height={CH} rx={12} fill="#2b3039" stroke={C.slate} strokeWidth={4} />
          {Array.from({length: 12}, (_, i) => { const n = 13 - i; const y = pinY(n); return <g key={i}>
            <line x1={CX + CW} y1={y} x2={CX + CW + 26} y2={y} stroke={C.copper} strokeWidth={5} />
            <line x1={CX - 26} y1={y} x2={CX} y2={y} stroke={C.copper} strokeWidth={5} />
            {(n === 13 || n === 2) && lift > 0 ? null : <Tx x={CX + CW - 14} y={y + 9} s={24} mono c={C.dim} a="end">{n}</Tx>}
          </g>; })}
          <Tx x={CX + CW / 2} y={CY + CH + 50} s={30} c={C.slate} a="middle">processor</Tx>
        </g>
        {/* LED and its trace */}
        <Draw d={`M${CX + CW + 26},${ledY} L${760},${ledY}`} p={tLed} c={glow > 0 ? mix(C.copper, C.gold, glow * (wrong ? 0.4 : 1) + settleGlow) : C.copper} w={glow > 0 ? 7 : 5} len={500} />
        {S.on('5.60s') ? <g opacity={S.ease('5.60s', 10)}>
          <Sym k="led" x={800} y={ledY + 40} s={1.4} c={C.copper} b={ledOn ? C.gold : C.slate} />
          <line x1={760} y1={ledY} x2={800} y2={ledY} stroke={C.copper} strokeWidth={5} />
          {ledOn ? <circle cx={800} cy={ledY + 38} r={46} fill={rgba(C.gold, 0.25 * S.ease('14.48s', 10))} /> : null}
          <Sym k="gnd" x={800} y={ledY + 104} c={C.copper} />
        </g> : null}
        {/* button and its trace */}
        <Draw d={`M${CX + CW + 26},${btnY} L${740},${btnY}`} p={tBtn} c={glow > 0 ? mix(C.copper, C.gold, Math.max(glow, btnPulse)) : C.copper} w={glow > 0 ? 7 + 4 * btnPulse : 5} len={500} />
        {S.on('7.68s') ? <g opacity={S.ease('7.68s', 10)}><Sym k="btn" x={770} y={btnY} s={1.4} /><Sym k="gnd" x={812} y={btnY + 30} /></g> : null}
      </Svg>
      {/* the code card */}
      <div style={{position: 'absolute', left: KX, top: KY, width: 780, height: 230, opacity: chip, borderRadius: 18, background: '#0d1328', border: `2px solid ${rgba(C.blue, 0.6)}`, borderTop: `6px solid ${C.blue}`, boxSizing: 'border-box', padding: '34px 40px', fontFamily: MONO, fontSize: 30, color: C.text, lineHeight: '80px'}}>
        <div style={{color: C.text, whiteSpace: 'pre'}}>{'light the LED → write pin '}<span style={{display: 'inline-block', width: 60, borderBottom: `3px solid ${C.blue}`}} /></div>
        <div style={{color: C.text, whiteSpace: 'pre'}}>{'read the button → read pin '}<span style={{display: 'inline-block', width: 60, borderBottom: `3px solid ${C.blue}`}} /></div>
      </div>
      <Lb at="3.92s" x={KX} y={KY - 52} s={28} c={C.blue}>your code</Lb>
      <Svg>
        {/* the numbers */}
        {lift > 0 ? <>
          <Tx x={lerp(n13.x - 66, b1.x, fly1)} y={lerp(n13.y - 30 * lift, b1.y, fly1)} s={lerp(30, 34, fly1)} mono c={wrong ? C.red : C.gold} w={800}>{wrong ? '12' : '13'}</Tx>
          <Tx x={lerp(n2.x - 52, b2.x, fly2)} y={lerp(n2.y - 30 * lift, b2.y, fly2)} s={lerp(30, 34, fly2)} mono c={C.gold} w={800}>2</Tx>
        </> : null}
        {S.on('21.28s') ? <g opacity={fix}>
          <Tx x={b1.x + 70} y={b1.y} s={34} mono c={C.red} w={800}>12</Tx>
          <line x1={b1.x + 64} y1={b1.y - 12} x2={b1.x + 116} y2={b1.y - 12} stroke={C.red} strokeWidth={4} />
        </g> : null}
      </Svg>
      <Illus x={KX} y={KY + 250} t="for example" at="11.28s" />
      <Lb at="21.28s" x={KX} y={KY + 310} s={32} c={C.text} wrap w={760}>the schematic settles it</Lb>
    </>
  );
};

// S3-4: the pin as a bead on a rail, tethered by a spring resistor; the floating readout in noise
const zig = (x: number, y0: number, y1: number, amp = 18, n = 8) => {
  let d = `M${x},${y0}`; const L = y1 - y0;
  for (let i = 1; i < n; i++) d += ` L${x + (i % 2 ? amp : -amp)},${y0 + (L * i) / n}`;
  return d + ` L${x},${y1}`;
};
export const F10: React.FC = () => {
  const S = useS();
  const RX = 700, TOP = 300, BOT = 800, MID = 550;
  const shiftL = S.ease('34.32s', 22);
  const ox = -shiftL * 200;
  const rail = S.ease('0.00s', 14);
  // bead level 0 (bottom) .. 1 (top)
  let lv = 0.5;
  lv = lerp(lv, 0.92, S.ease('5.52s', 16));
  lv = lerp(lv, 0.08, S.ease('10.48s', 18));
  lv = lerp(lv, 0.92, S.ease('14.68s', 14));
  lv = lerp(lv, 0.08, S.ease('22.00s', 22));
  const floating = S.on('26.48s');
  if (floating) lv = 0.5 + 0.28 * Math.sin((S.f - S.at('26.48s')) / 11) * Math.min(1, S.lin('26.48s', 20)) + 0.08 * Math.sin((S.f) / 4.3);
  const by = lerp(BOT - 30, TOP + 30, lv);
  const up = S.ease('2.72s', 12) * (1 - S.ease('20.92s', 10));
  const down = S.ease('20.92s', 14, 6) * (1 - S.ease('25.28s', 14));
  const thin = S.ease('7.00s', 12);
  const bar = S.ease('10.48s', 12) * (1 - S.ease('13.44s', 10));
  const built = S.ease('19.64s', 16) * (1 - S.ease('20.92s', 10));
  const readout = (): string => {
    if (S.on('33.04s')) return '?';
    if (S.on('24.16s')) return '0';
    if (S.on('14.96s')) return '1';
    if (S.on('11.28s')) return '0';
    if (S.on('5.84s')) return '1';
    return '';
  };
  const spk0 = S.at('26.48s'), spk1 = S.at('32.72s'), spk2 = S.at('33.04s') + 17;
  const dens = interpolate(S.f, [spk0, spk0 + 10, spk1, spk1 + 4, spk2], [0, 0.3, 0.75, 0.85, 0], CL);
  const fxOn = S.f >= spk0 && S.f <= spk2 && dens > 0.001;
  const flick = floating && !S.on('33.04s') ? (rnd('fl' + Math.floor(S.f / 3)) > 0.5 ? '1' : '0') : null;
  const roOut = S.ease('34.32s', 12);
  const sw = thin > 0 ? lerp(6, 2.5, thin) : 6;
  const P = {x: 1000, y: 360, s: 0.56};
  return (
    <>
      <H color={C.gold} at="0.30s">Pull-up, pull-down, floating</H>
      <Svg>
        <g transform={`translate(${ox},0)`} opacity={1 - 0.55 * shiftL}>
          <g opacity={rail}>
            <line x1={RX} y1={TOP} x2={RX} y2={BOT} stroke={C.line} strokeWidth={10} strokeLinecap="round" />
            <Tx x={RX} y={TOP - 34} s={30} c={C.gold} a="middle">power · high</Tx>
            <Tx x={RX} y={BOT + 56} s={30} c={C.dim} a="middle">ground · low</Tx>
          </g>
          {/* processor outline round the top of the rail (built in) */}
          {built > 0 ? <g opacity={built}><rect x={RX - 120} y={TOP - 10} width={240} height={(by - TOP) + 40} rx={14} fill={rgba(C.slate, 0.08)} stroke={C.slate} strokeWidth={4} strokeDasharray="12 8" /><Tx x={RX + 140} y={TOP + 60} s={30} c={C.slate}>built in</Tx></g> : null}
          {/* springs */}
          {up > 0 ? <path d={zig(RX + 60, TOP, by, 18 * (1 - built * 0.4), 10)} fill="none" stroke={C.copper} strokeWidth={sw} strokeLinejoin="round" opacity={up} /> : null}
          {up > 0 ? <line x1={RX + 60} y1={by} x2={RX + 14} y2={by} stroke={C.copper} strokeWidth={sw} opacity={up} /> : null}
          {down > 0 ? <path d={zig(RX + 60, by, BOT, 18, 10)} fill="none" stroke={C.copper} strokeWidth={sw} strokeLinejoin="round" opacity={down} /> : null}
          {down > 0 ? <line x1={RX + 60} y1={by} x2={RX + 14} y2={by} stroke={C.copper} strokeWidth={sw} opacity={down} /> : null}
          {/* the processor's drive */}
          {bar > 0 ? <g opacity={bar}>
            <rect x={RX - 330} y={by - 18} width={300 * bar} height={36} rx={10} fill={C.blue} />
            <Tx x={RX - 330} y={by - 34} s={28} c={C.blue}>processor drives low</Tx>
          </g> : null}
          <circle cx={RX} cy={by} r={26} fill={C.gold} stroke={C.bg} strokeWidth={4} opacity={rail} />
          {/* other names for floating */}
          {[['hi-Z', '28.00s'], ['high impedance', '29.12s'], ['tri-stated', '30.24s']].map(([t, k], i) => <Tx key={t} x={[RX - 360, RX - 140, RX + 230][i]} y={BOT + 130} s={32} c={C.text} o={S.ease(k, 10)}>{t}</Tx>)}
        </g>
        {/* site page with R1 */}
        {shiftL > 0 ? <g opacity={shiftL}>
          <SitePage x={P.x + (1 - shiftL) * 400} y={P.y} s={P.s} dim={0.6} lit={{r1: S.ease('35.92s', 10)}} />
          {S.on('39.44s') ? <circle cx={P.x + R1X * P.s} cy={P.y + 718 * P.s} r={22 + 6 * Math.sin(S.f / 4)} fill="none" stroke={C.gold} strokeWidth={3} opacity={S.ease('39.44s', 10)} /> : null}
        </g> : null}
      </Svg>
      {/* tags */}
      <Lb at="7.00s" x={RX + 110} y={TOP + 120} s={30} c={C.copper} out="13.44s">weak: a high resistance</Lb>
      <Lb at="17.52s" x={RX + 110} y={TOP + 180} s={30} c={C.gold} out="19.64s">default: high</Lb>
      <Lb at="24.16s" x={RX + 110} y={BOT - 120} s={30} c={C.gold} out="25.28s">default: low</Lb>
      <Lb at="20.92s" x={RX + 110} y={BOT - 60} s={30} c={C.copper} out="25.28s">pull-down</Lb>
      {/* readout window */}
      <div style={{position: 'absolute', left: 1220, top: 470, width: 240, height: 180, opacity: rail * (1 - roOut)}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: '#0d0f0a', border: `3px solid ${C.slate}`}} />
        <Fx x={10} y={10} w={220} h={160} effects={fxOn ? [speckle({density: clamp01(dens), size: 14, randomness: 1})] : []}>
          <div style={{position: 'absolute', inset: 0, background: floating && !S.on('33.04s') ? '#2a2d33' : '#0d0f0a', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 110, color: C.gold}}>{flick ?? readout()}</div>
        </Fx>
        <div style={{position: 'absolute', left: 0, top: 196, width: 240, textAlign: 'center', fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.dim}}>the pin reads</div>
      </div>
      {/* R1 callout */}
      <Lb at="35.92s" x={P.x + R1X * P.s - 170} y={P.y + 880 * P.s + 30} s={44} mono c={C.gold}>R1</Lb>
      <Lb at="37.04s" x={P.x + R1X * P.s - 90} y={P.y + 880 * P.s + 36} s={36} mono c={C.text}>100K</Lb>
      <Lb at="39.44s" x={P.x + R1X * P.s + 40} y={P.y + 880 * P.s + 40} s={30} c={C.dim}>to ground</Lb>
      <Svg><FindTag x={P.x + R1X * P.s + 60} y={P.y + 880 * P.s + 110} tx={P.x + R1X * P.s + 12} ty={P.y + 668 * P.s} p={S.ease('42.00s', 10)} s={30}>a pull-down</FindTag></Svg>
      {S.on('5.52s') && !S.on('34.32s') ? <Illus x={RX - 380} y={TOP - 50} at="5.52s" /> : null}
    </>
  );
};

// S3-5: the one current path, lit only when the button closes (pause beat)
export const F11: React.FC = () => {
  const S = useS();
  const NX = 760, NY = 560, PWR = 290, GND = 870;
  const pin = S.ease('1.20s', 12), pu = S.ease('2.88s', 14), btn = S.ease('4.32s', 14), gnd = S.ease('5.44s', 12);
  const closed = S.ease('18.67s', 10);
  const path = S.on('20.35s');
  const nodeHigh = S.ease('17.23s', 10) * (1 - S.ease('21.43s', 10));
  const dash = path ? -(S.f - S.at('20.35s')) * 3 : 0;
  const BY = 720; // button
  return (
    <>
      <H color={C.gold} at="0.30s">What does the button pin read?</H>
      <Ring x={1760} y={190} />
      <Svg>
        {/* processor edge with the pin */}
        <g opacity={pin}>
          <rect x={260} y={430} width={300} height={260} rx={14} fill="#2b3039" stroke={C.slate} strokeWidth={4} />
          <Tx x={410} y={575} s={30} c={C.slate} a="middle">processor</Tx>
          <line x1={560} y1={NY} x2={NX} y2={NY} stroke={C.copper} strokeWidth={6} />
          <Tx x={600} y={NY - 18} s={30} mono c={C.text}>BUTTON</Tx>
        </g>
        {/* pull-up to power */}
        {pu > 0 ? <g opacity={pu}>
          <path d={zig(NX, PWR + 40, NY, 22, 10)} fill="none" stroke={path ? C.gold : C.copper} strokeWidth={6} strokeLinejoin="round" />
          <Sym k="pwr" x={NX} y={PWR + 20} s={1.6} c={path ? C.gold : C.copper} />
          <Tx x={NX + 40} y={PWR + 10} s={28} c={C.dim}>power</Tx>
          <Tx x={NX + 50} y={(PWR + NY) / 2 + 10} s={28} c={C.copper}>pull-up</Tx>
        </g> : null}
        {/* button to ground */}
        {btn > 0 ? <g opacity={btn}>
          <line x1={NX} y1={NY} x2={NX} y2={BY - 40} stroke={S.on('14.83s') && !path ? '#3a3a3a' : path ? C.gold : C.copper} strokeWidth={6} />
          <circle cx={NX} cy={BY - 40} r={6} fill={C.copper} />
          <circle cx={NX} cy={BY + 40} r={6} fill={C.copper} />
          <line x1={NX} y1={BY - 40} x2={lerp(NX + 60, NX, closed)} y2={lerp(BY + 20, BY + 40, closed)} stroke={C.slate} strokeWidth={7} strokeLinecap="round" />
          <Draw d={`M${NX},${BY + 40} L${NX},${GND - 20}`} p={gnd} c={path ? C.gold : C.copper} w={6} len={200} />
          {gnd > 0 ? <Sym k="gnd" x={NX} y={GND} s={1.5} c={path ? C.gold : C.copper} o={gnd} /> : null}
          <Tx x={NX + 90} y={BY + 10} s={28} c={C.dim}>button</Tx>
        </g> : null}
        {/* moving dashes on the current path */}
        {path ? <path d={`M${NX},${PWR + 40} L${NX},${GND - 20}`} fill="none" stroke={C.bg} strokeWidth={3} strokeDasharray="10 22" strokeDashoffset={dash} opacity={0.8} /> : null}
        {/* the node */}
        {pin > 0 ? <circle cx={NX} cy={NY} r={16} fill={mix(C.copper, C.gold, nodeHigh)} stroke={C.bg} strokeWidth={3} opacity={S.on('21.43s') ? 1 - 0.7 * S.ease('21.43s', 10) : 1} /> : null}
        {S.on('21.43s') ? <circle cx={NX} cy={NY} r={16} fill="#3a3a3a" opacity={S.ease('21.43s', 10)} /> : null}
      </Svg>
      <Lb at="22.91s" x={NX + 50} y={(PWR + NY) / 2 + 30} s={30} c={C.red}>weak: loses</Lb>
      {/* question and slots */}
      <Lb at="6.48s" x={1060} y={430} s={38} c={C.text} wt={700} wrap w={760}>Button up: the pin reads?<br />Pressed?</Lb>
      {[['up', '17.71s', 'high', C.gold], ['pressed', '24.03s', 'low', C.text]].map(([l, k, v, c], i) => (
        <React.Fragment key={l}>
          <Lb at="6.48s" d={4 + i * 3} x={1060} y={590 + i * 100} s={34} c={C.dim}>{l}:</Lb>
          <div style={{position: 'absolute', left: 1260, top: 580 + i * 100, width: 220, height: 66, borderRadius: 12, border: `3px dashed ${rgba(C.dim, 0.7)}`, opacity: S.ease('6.48s', 12, 4 + i * 3)}} />
          <Lb at={k} x={1290} y={588 + i * 100} s={38} mono c={c} wt={800}>{v}</Lb>
        </React.Fragment>
      ))}
      {(() => {
        const sl = S.ease('28.99s', 18);
        return S.on('26.88s') ? <div style={{position: 'absolute', left: 1060 + sl * 20, top: 800 + sl * 40, opacity: S.ease('26.88s', 12)}}>
          {sl > 0 ? <div style={{position: 'absolute', left: -20, top: -50, width: 420, height: 140, borderRadius: 16, background: '#0d1328', border: `2px solid ${rgba(C.blue, 0.6)}`, borderTop: `6px solid ${C.blue}`, opacity: sl}}><div style={{position: 'absolute', left: 20, top: 12, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.blue}}>your code</div></div> : null}
          <div style={{position: 'relative', fontFamily: MONO, fontSize: 40, fontWeight: 800, color: C.blue, top: sl * 10}}>pressed = 0</div>
        </div> : null;
      })()}
    </>
  );
};
