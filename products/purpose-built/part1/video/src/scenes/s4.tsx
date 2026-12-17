// Scenes for section 4: Five resources (S4-1, S4-2, S4-3)
import React from 'react';
import {C, rgba, useS, In, H, Svg, Arrow, Ring} from '../kit';
import {Illus} from '../fx';
import {Lb, Pill, Tx, Mcu, Hex, HEXW, WaxWall, Bee, Scope, Battery, Stopwatch, MiniChip, FileI, CodeGlyph, MiniRows, Draw, squareD, lerp, clamp01, mix, bump, txt, HONEY, WAX, RES} from '../motifs';

const RY = (i: number) => 300 + i * 140;
const CR = 40;
const CX = (i: number) => 800 + i * HEXW(CR);
const END = CX(4) + HEXW(CR) / 2 + 14; // where the wall stands once it closes in
const icon = (i: number, y: number, o = 1) => [
  <g key="0" opacity={o}><rect x={110} y={y - 18} width={70} height={36} rx={6} fill={rgba(C.violet, 0.15)} stroke={C.violet} strokeWidth={3} />{[1, 2, 3].map(k => <line key={k} x1={110 + k * 17.5} y1={y - 14} x2={110 + k * 17.5} y2={y + 14} stroke={rgba(C.violet, 0.6)} strokeWidth={2} />)}</g>,
  <FileI key="1" x={145} y={y} w={52} h={64} c={C.blue} o={o} />,
  <Stopwatch key="2" x={145} y={y + 4} s={0.75} o={o} />,
  <Battery key="3" x={145} y={y} s={0.8} level={0.75} o={o} />,
  <MiniChip key="4" x={145} y={y} s={1.1} o={o} />,
][i];

/** One resource row: cells built, which are filled, and how. */
const Row: React.FC<{i: number; built: number; fill: (k: number) => number; kind: 'honey' | 'code' | 'gold' | 'green' | 'periph'; grey?: (k: number) => number; o?: number; freed?: (k: number) => number}> = ({i, built, fill, kind, grey, o = 1, freed}) => (
  <g opacity={o}>
    {Array.from({length: 5}, (_, k) => {
      if (k >= built) return null;
      const f = fill(k);
      const g = grey ? grey(k) : 0;
      const fr = freed ? freed(k) : 0;
      const col = kind === 'code' ? C.blue : kind === 'gold' ? C.gold : kind === 'periph' ? C.copper : HONEY;
      return (
        <g key={k}>
          <Hex x={CX(k)} y={RY(i)} r={CR} fill={f > 0 ? mix(col, '#4a505c', g) : null} fo={0.2 + 0.55 * f} stroke={fr > 0 ? mix(WAX, C.green, fr) : WAX} />
          {kind === 'code' && f > 0 ? <CodeGlyph x={CX(k)} y={RY(i)} s={1.3} o={f} c={C.text} /> : null}
          {kind === 'periph' && f > 0 ? <g opacity={f}><rect x={CX(k) - 18} y={RY(i) - 14} width={36} height={24} rx={4} fill={rgba(C.slate, 0.4)} stroke={C.slate} strokeWidth={2} />{[-10, 0, 10].map(d => <rect key={d} x={CX(k) + d - 2} y={RY(i) + 10} width={4} height={7} fill={C.copper} />)}</g> : null}
        </g>
      );
    })}
  </g>
);

// S4-1: rows of comb built only as far as the job needs, against a wax wall that closes in
const NAMEK = ['9.68s', '13.20s', '16.72s', '21.04s', '23.28s'];
export const F13: React.FC = () => {
  const S = useS();
  const wallDraw = S.ease('2.72s', 24);
  const close = S.ease('28.32s', 24);
  const wx = lerp(1560, END, close);
  const built = (i: number) => Math.min(5, Math.floor(S.lin(NAMEK[i], 20) * 5 + (S.on(NAMEK[i]) ? 1 : 0)));
  const seq = (k: string, n: number, step = 5) => (j: number) => (j < n ? S.lin(k, 8, j * step) : 0);
  return (
    <>
      <H color={C.gold} at="0.30s">Five things you'll run short of</H>
      <Svg>
        {wallDraw > 0 ? <WaxWall x={wx} y0={RY(0) - 60} y1={RY(0) - 60 + (RY(4) - RY(0) + 120) * wallDraw} w={18} /> : null}
        {[0, 1, 2, 3, 4].map(i => S.on('5.60s', i * 3) ? <g key={i} opacity={S.lin('5.60s', 10, i * 3)}>{icon(i, RY(i))}<line x1={CX(0) - 50} y1={RY(i) + 52} x2={wx - 14} y2={RY(i) + 52} stroke={rgba(C.line, 0.7)} strokeWidth={2} strokeDasharray="4 8" /></g> : null)}
        <Row i={0} built={built(0)} fill={seq('10.56s', 3)} kind="honey" />
        <Row i={1} built={built(1)} fill={seq('15.12s', 4)} kind="code" />
        <Row i={2} built={built(2)} fill={seq('17.84s', 4, 8)} kind="gold" />
        <Row i={3} built={built(3)} fill={seq('21.04s', 4, 6)} kind="honey" />
        <Row i={4} built={built(4)} fill={seq('25.04s', 3)} kind="periph" />
      </Svg>
      {RES.map((t, i) => <Lb key={t} at={NAMEK[i]} x={210} y={RY(i) - 22} s={32} c={C.text}>{t}</Lb>)}
      <Lb at="10.56s" x={210} y={RY(0) + 18} s={24} c={C.dim} wt={600}>where your variables live</Lb>
      <Lb at="15.12s" x={210} y={RY(1) + 18} s={24} c={C.dim} wt={600}>holds your program</Lb>
      <Lb at="17.84s" x={210} y={RY(2) + 18} s={24} c={C.dim} wt={600}>how much work the chip can do</Lb>
      <Lb at="21.04s" x={210} y={RY(3) + 18} s={24} c={C.dim} wt={600}>on a battery: battery life</Lb>
      <Lb at="25.04s" x={210} y={RY(4) + 18} s={24} c={C.dim} wt={600}>timer · ADC · GPIO, built in</Lb>
      <Lb at="2.72s" x={1500} y={RY(0) - 110} s={26} c={WAX} out="28.32s">the hive's fixed space</Lb>
      <In at="29.52s" x={END + 40} y={RY(1) - 24} from="left"><Pill c={WAX} s={34}>cheaper</Pill></In>
      <In at="30.40s" x={END + 40} y={RY(2) - 24} from="left"><Pill c={WAX} s={34}>smaller</Pill></In>
      <In at="31.20s" x={END + 40} y={RY(3) - 24} from="left"><Pill c={WAX} s={34}>longer-lasting</Pill></In>
      <Lb at="28.32s" x={END + 40} y={RY(0) - 22} s={30} c={C.dim} wt={600}>each one chosen small</Lb>
      <Illus x={1640} y={960} t="no sizes given" at="5.60s" />
    </>
  );
};

// S4-2: cells handed from one row to another
export const F14: React.FC = () => {
  const S = useS();
  const bright = S.ease('1.52s', 14);
  const more = S.ease('2.88s', 12);
  const freed = S.ease('4.08s', 12);
  const slow = S.on('8.08s');
  const greyC = S.ease('8.08s', 14);
  const power = S.ease('9.12s', 20);
  // the cycles row lights run in a chase; half the pace once slowed
  const pace = slow ? 0.5 : 1;
  const tt = S.at('8.08s');
  const phase = S.f < tt ? S.f / 10 : tt / 10 + (S.f - tt) / 20;
  void pace;
  const chase = (k: number) => {
    if (k === 1 || k === 2) return freed > 0 ? 0 : 0.6 + 0.4 * bump((phase + k * 0.2) % 1);
    if (slow && k >= 3) return 0.6;
    return 0.6 + 0.4 * bump((phase + k * 0.2) % 1);
  };
  const pulse = 1 + 0.4 * bump(S.lin('14.80s', 16));
  const dimRow = 1 - 0.6 * bright;
  return (
    <>
      <H color={C.gold} at="0.30s">Pay for one with another</H>
      <Svg>
        <WaxWall x={END} y0={RY(0) - 60} y1={RY(4) + 60} w={18} />
        {[0, 1, 2, 3, 4].map(i => <g key={i}>{icon(i, RY(i), i === 0 || i === 4 ? dimRow : 1)}</g>)}
        <Row i={0} built={5} fill={k => (k < 3 ? 1 : 0)} kind="honey" o={dimRow} />
        <Row i={1} built={5} fill={k => (k < 3 ? 1 : k < 5 ? clamp01(more * 2 - (k - 3) * 0.6) : 0)} kind="code" />
        <Row i={2} built={5} fill={k => ((k === 1 || k === 2) ? (1 - freed) : 1) * chase(k)} kind="gold" freed={k => (k === 1 || k === 2 ? freed : 0)} grey={k => (k >= 3 ? greyC : 0)} />
        <Row i={3} built={5} fill={k => (k < 2 ? 1 : clamp01(power * 3 - (k - 2)))} kind="honey" />
        <Row i={4} built={5} fill={k => (k < 3 ? 1 : 0)} kind="periph" o={dimRow} />
        <g transform={`translate(0,0)`} strokeWidth={pulse}>
          <Arrow x1={END + 30} y1={RY(1)} x2={END + 30} y2={RY(2)} at="6.40s" color={C.gold} w={6 * pulse} bend={-70} />
          <Arrow x1={END + 30} y1={RY(2) + 10} x2={END + 30} y2={RY(3)} at="12.64s" color={C.gold} w={6 * pulse} bend={-70} />
        </g>
      </Svg>
      {RES.map((t, i) => <Lb key={t} at={0} x={210} y={RY(i) - 22} s={32} c={i === 0 || i === 4 ? C.dim : C.text} style={{opacity: i === 0 || i === 4 ? dimRow : 1}}>{t}</Lb>)}
      <Lb at="2.88s" x={210} y={RY(1) + 18} s={26} c={C.blue}>larger code</Lb>
      <Lb at="4.08s" x={210} y={RY(2) + 18} s={26} c={C.green}>cycles freed</Lb>
      <Lb at="8.08s" x={460} y={RY(2) + 18} s={26} c={C.dim}>· then slower</Lb>
      <Lb at="12.64s" x={210} y={RY(3) + 18} s={26} c={C.green}>lasts longer</Lb>
      <Lb at="6.40s" x={END + 130} y={RY(1) + 46} s={30} c={C.gold}>code space ⇒ speed</Lb>
      <Lb at="12.64s" x={END + 130} y={RY(2) + 46} s={30} c={C.gold}>speed ⇒ power</Lb>
      <Lb at="16.16s" x={0} y={968} w={1920} center s={36} c={C.text}>pay for one with another, to a point</Lb>
      <Illus x={1640} y={250} t="for example" at="2.88s" />
    </>
  );
};

// S4-3: a serial port made of borrowed pin and cycle cells (pause beat 2)
const BITS = [0, 1, 0, 0, 1, 1, 0, 1, 0, 1, 1, 0];
export const F15: React.FC = () => {
  const S = useS();
  const QX = 690;
  const PIN = (k: number) => ({x: 990 + k * HEXW(34), y: 560});
  const CYC = (k: number) => ({x: 990 + k * HEXW(34), y: 670});
  const after = S.ease('26.61s', 16);
  const hop0 = S.at('17.33s');
  const hopN = Math.max(0, Math.floor((S.f - hop0) / 9));
  const hopping = S.on('17.33s') && !S.on('22.37s');
  const hk = Math.min(hopN, 1000);
  const hf = clamp01(((S.f - hop0) % 9) / 9);
  const from = PIN(5 + (hk % 2)), to = PIN(5 + ((hk + 1) % 2));
  const beeP = hopping ? {x: lerp(from.x, to.x, hf), y: lerp(from.y, to.y, hf) - 34 - 30 * bump(hf)} : {x: PIN(5).x, y: PIN(5).y - 34};
  const wave = clamp01((S.f - S.at('20.05s')) / (BITS.length * 9));
  const sig = S.ease('22.37s', 14);
  const eats = S.ease('24.17s', 18);
  const pins = S.ease('14.45s', 10);
  const SCP = {x: QX, y: 760, w: 760, h: 220};
  return (
    <>
      <H color={C.copper} at="0.30s">No serial port</H>
      <Ring x={1760} y={190} />
      <Svg>
        {S.on('0.48s') ? (
          <g opacity={S.lin('0.48s', 12)}>
            <Mcu x={110} y={290} w={480} h={380} pins={7} label="microcontroller" ls={26} />
          </g>
        ) : null}
        {S.on('0.96s') ? <g opacity={S.lin('0.96s', 8)}><Hex x={220} y={420} r={58} fill={C.slate} fo={0.25} stroke={C.slate} /><Tx x={220} y={430} s={26} c={C.text}>timer</Tx></g> : null}
        {S.on('1.84s') ? <g opacity={S.lin('1.84s', 8)}><Hex x={350} y={420} r={58} fill={C.slate} fo={0.25} stroke={C.slate} /><Tx x={350} y={430} s={26} c={C.text}>ADC</Tx></g> : null}
        {S.on('5.36s') ? <g opacity={S.lin('5.36s', 8)}><Hex x={480} y={420} r={58} fill={sig > 0 ? C.blue : null} fo={0.35 * sig} stroke={mix(C.red, C.blue, sig)} dash={sig < 0.5} /><Tx x={480} y={430} s={24} c={mix(C.red, C.text, sig)}>{sig > 0.5 ? 'serial' : 'serial?'}</Tx></g> : null}
        {S.on('4.08s') ? [0, 1, 2, 3, 4, 5].map(k => <Hex key={k} x={180 + k * 60} y={560} r={30} fill={C.copper} fo={0.35} stroke={C.copper} sw={2.5} o={S.lin('4.08s', 6, k * 2)} />) : null}
        {/* the product that needs a serial port */}
        {S.on('7.20s') ? (
          <g opacity={S.lin('7.20s', 10)}>
            <rect x={1580} y={430} width={220} height={150} rx={18} fill={rgba(C.blue, 0.08)} stroke={C.blue} strokeWidth={4} />
            <Tx x={1690} y={515} s={30} c={C.text}>product</Tx>
            <path d="M1580,505 C1540,505 1530,560 1490,560" fill="none" stroke={C.copper} strokeWidth={6} />
            <rect x={1460} y={545} width={34} height={30} rx={4} fill={C.copper} />
          </g>
        ) : null}
        {/* pins and cycles rows */}
        {S.on('8.48s') ? (
          <g opacity={S.lin('8.48s', 12) * (1 - after)}>
            {Array.from({length: 7}, (_, k) => { const p = PIN(k); return <Hex key={k} x={p.x} y={p.y} r={34} fill={k >= 5 ? C.gold : C.copper} fo={k >= 5 ? 0.15 + 0.6 * pins : 0.2} stroke={k >= 5 ? mix(WAX, C.gold, pins) : WAX} sw={2.5} />; })}
            {Array.from({length: 7}, (_, k) => {
              const p = CYC(k);
              const filled = k < 3 || (k === 3 && S.on('15.09s')) || (k >= 4 && k <= 5 && eats > 0.5);
              return <Hex key={k} x={p.x} y={p.y} r={34} fill={filled ? C.gold : null} fo={0.6} sw={2.5} />;
            })}
            <WaxWall x={CYC(6).x + 44} y0={520} y1={712} w={14} />
          </g>
        ) : null}
        {S.on('8.48s') && !S.on('26.61s') ? <Bee x={beeP.x} y={beeP.y} s={0.9} fold={hopping ? 0 : 0.6} buzz={hopping ? 1 : 0} flap={S.f} o={S.lin('8.48s', 12)} /> : null}
        {/* the scope */}
        {S.on('8.48s') ? <g opacity={S.lin('8.48s', 12) * (1 - after)}>
          <Scope x={SCP.x} y={SCP.y} w={SCP.w} h={SCP.h} />
          {wave > 0 ? <Draw d={squareD(SCP.x + 40, SCP.x + SCP.w - 40, SCP.y + 170, 110, BITS)} p={wave} c={C.gold} w={5} len={4000} /> : null}
        </g> : null}
        {/* every supply is still limited */}
        {after > 0 ? <g opacity={after}><MiniRows x={QX + 330} y={600} s={1.5} labels={false} dark={S.ease('29.49s', 14)} wall={5} /></g> : null}
      </Svg>
      {/* the update-display tile, pushed out of the cycles row */}
      {S.on('8.48s') && !S.on('26.61s') ? (
        <div style={{position: 'absolute', left: CYC(4).x - 30 + 40 * eats, top: CYC(4).y - 22 + 56 * eats, padding: '4px 12px', borderRadius: 10, background: mix(C.blue, '#4a505c', eats), ...txt(24, 700, C.bg), opacity: S.lin('8.48s', 12) * (1 - 0.3 * eats)}}>update display</div>
      ) : null}
      <In at="8.48s" x={QX} y={262} w={860}>
        <div style={{...txt(34, 700, C.text), whiteSpace: 'normal', opacity: 1 - 0.5 * S.ease('14.45s', 14)}}>This chip has no serial port, and your product needs one. What can you spend to get it anyway?</div>
      </In>
      <Lb at="8.48s" x={QX} y={542} s={26} c={C.dim} wt={600} out="26.61s">I/O pins</Lb>
      <Lb at="8.48s" x={QX} y={652} s={26} c={C.dim} wt={600} out="26.61s">processor cycles</Lb>
      <Lb at="14.45s" x={1412} y={640} s={26} c={C.gold} out="17.33s">borrowed</Lb>
      <Lb at="22.37s" x={110} y={700} s={30} c={C.blue}>serial, in software</Lb>
      <Lb at="24.17s" x={110} y={760} s={28} c={C.dim} wt={600} out="26.61s">cycles meant for something else</Lb>
      {[0, 1, 2, 3, 4].map(i => <Lb key={i} at="26.61s" x={QX} y={588 + i * 78} s={26} c={C.dim} wt={600}>{RES[i]}</Lb>)}
      <Lb at="29.49s" x={QX + 330 + 1.5 * (20 + 4.5 * HEXW(22)) + 30} y={760} s={30} c={WAX}>still limited</Lb>
      <Lb at="32.45s" x={110} y={830} w={540} wrap s={34} c={C.text}>one of the most pressing challenges</Lb>
      <Illus x={1580} y={960} t="illustration" at="14.45s" />
    </>
  );
};
