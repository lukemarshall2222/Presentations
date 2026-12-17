// Scenes for section 0: Cold open (S0-1, S0-2)
import React from 'react';
import {C, MONO, rgba, useS, In, Svg, Arrow} from '../kit';
import {Illus} from '../fx';
import {Lb, Pill, Draw, lerp, clamp01, mix, txt, Jamb, KnobCell, Board, BRD, CodeCard, StopRow, WOOD} from '../motifs';

// S0-1: a grand console in marketing's bubble, reduced to one stop whose shaft becomes the LED's trace
export const F01: React.FC = () => {
  const S = useS();
  // the bubble: big while the console builds, then narrows round the lone knob
  const rise = S.sp(0, 0, {damping: 18});
  const narrow = S.ease('8.20s', 24);
  const clear = S.ease('28.56s', 16);
  const BX = 70, BY = 220, BH = 640;
  const BW = lerp(1120, 620, narrow);
  // the console: a wide centre jamb with three big knobs, three narrow jambs either side
  const CX = 630;
  const side = [-3, -2, -1, 1, 2, 3];
  const appearAt = (dist: number) => [0.3, 1.6, 3.2, 4.8][dist];
  const jx = (k: number) => (k < 0 ? 480 + k * 126 : 780 + (k - 1) * 126 + 16);
  // slide home from the edges inward, then fold away
  const homeAt = (dist: number) => 7.2 + (3 - dist) * 0.22;
  const homeP = (dist: number) => S.ease(`${homeAt(dist).toFixed(2)}s`, 8);
  const foldP = (dist: number) => S.ease(`${(homeAt(dist) + 0.3).toFixed(2)}s`, 10);
  const words = [['smart', '2.88s'], ['connected', '3.60s'], ['everything', '5.68s']];
  // the lone knob: the centre jamb's middle knob, which stays
  const kx = lerp(CX - 60, 380, narrow), ky = 540;
  const out = S.ease('17.12s', 10);
  const ledOn = S.ease('17.12s', 14);
  const brd = S.ease('28.56s', 24);
  const shift = Math.sin(clamp01(S.lin('27.12s', 26)) * Math.PI) * 40;
  const bx = lerp(1300, 960, brd) + shift, by = lerp(430, 800, brd), bs = lerp(1.05, 0.56, brd);
  const boardIn = S.sp('10.84s');
  const ledIn = S.lin('13.12s', 12);
  const trace = S.ease('10.84s', 26);
  const junc = {x: 1300 + 200 * 1.05, y: 430 - 20 * 1.05};
  const tracePath = `M${kx + 46},${ky} L900,${ky} L900,226 L${junc.x},226 L${junc.x},${junc.y}`;
  return (
    <>
      {/* bubble */}
      <div style={{position: 'absolute', inset: 0, opacity: (1 - clear) * Math.min(1, rise * 1.5), transform: `translateY(${(1 - rise) * 120}px)`}}>
        <Svg>
          <path d={`M${BX + 24},${BY} H${BX + BW - 24} Q${BX + BW},${BY} ${BX + BW},${BY + 24} V${BY + BH - 24} Q${BX + BW},${BY + BH} ${BX + BW - 24},${BY + BH} H${BX + 190} L${BX + 40},${BY + BH + 110} L${BX + 110},${BY + BH} H${BX + 24} Q${BX},${BY + BH} ${BX},${BY + BH - 24} V${BY + 24} Q${BX},${BY} ${BX + 24},${BY} Z`}
            fill={rgba(C.panel, 0.9)} stroke={rgba(C.text, 0.55)} strokeWidth={3} />
          {/* side jambs unfold sideways, centre first */}
          {side.map(k => {
            const dist = Math.abs(k);
            const a = S.ease(`${appearAt(dist)}s`, 18);
            const f = foldP(dist);
            const sc = a * (1 - f);
            if (sc <= 0.01) return null;
            const x = jx(k);
            return (
              <g key={k} transform={`translate(${x + 55},0) scale(${sc},1) translate(${-x - 55},0)`}>
                <Jamb x={x} y={330} w={110} h={420} rows={8} cols={3} r={13} p={(r, c) => ((r * 7 + c * 3 + k * 5) % 5 < 2 ? 1 : 0) * (1 - homeP(dist))} />
              </g>
            );
          })}
          {/* centre jamb */}
          {(() => {
            const a = S.ease('0.30s', 18), f = S.ease('8.30s', 12);
            const sc = a;
            return (
              <g opacity={1}>
                <g transform={`translate(${CX},0) scale(${sc},1) translate(${-CX},0)`} opacity={1 - f}>
                  <rect x={480} y={330} width={300} height={420} rx={12} fill={rgba(WOOD, 0.18)} stroke={WOOD} strokeWidth={3} />
                </g>
                {words.map(([w, t], i) => {
                  if (i === 1) return null;
                  const lit = S.lin(t, 8) * (1 - S.ease('7.40s', 8));
                  const y = 430 + i * 110;
                  return (
                    <g key={w} opacity={a * (1 - f)}>
                      <KnobCell cx={CX - 60} cy={y} cs={86} p={lit} c={C.lilac} lit={lit} />
                      <text x={CX - 4} y={y + 11} fill={mix(C.dim, C.gold, lit)} fontFamily="Figtree, sans-serif" fontWeight={800} fontSize={30} opacity={lit > 0 ? 1 : 0.0}>{w}</text>
                    </g>
                  );
                })}
              </g>
            );
          })()}
        </Svg>
        {/* the middle knob, which stays: "connected", then LED */}
        <Svg>
          {(() => {
            const lit = S.lin('3.60s', 8) * (1 - S.ease('7.40s', 8));
            const p = Math.max(lit, out);
            return (
              <g>
                <KnobCell cx={kx} cy={ky} cs={92} p={p} lit={Math.max(lit, out)} />
                <text x={CX - 4} y={ky + 11} fill={C.gold} fontFamily="Figtree, sans-serif" fontWeight={800} fontSize={30} opacity={lit}>connected</text>
                {S.on('9.36s') ? <text x={kx - 3 * p} y={ky + 9 - 5 * p} textAnchor="middle" fill={p > 0.5 ? C.bg : C.lilac} fontFamily={MONO} fontWeight={800} fontSize={24} opacity={S.lin('9.36s', 10)}>LED</text> : null}
              </g>
            );
          })()}
        </Svg>
        <In at="0.10s" x={BX + 150} y={BY + BH + 50} from="fade"><Pill c={C.dim} s={28}>marketing</Pill></In>
        <div style={{position: 'absolute', left: BX + BW - 210, top: BY + 20, opacity: 1 - narrow}}><Illus x={0} y={0} at="0.30s" /></div>
        <div style={{position: 'absolute', left: BX + BW - 210, top: BY + 20, opacity: narrow}}><Illus x={0} y={0} at="8.20s" /></div>
      </div>
      {/* trace from the knob's shaft to the pin */}
      <Svg>
        <g opacity={1 - clear}>
          <Draw d={tracePath} p={trace} c={mix(C.copper, C.gold, ledOn)} w={6} len={2400} />
        </g>
        {S.on('10.84s') ? (
          <g opacity={Math.min(1, boardIn * 1.5)}>
            <Board x={bx} y={by} s={bs * (0.9 + 0.1 * boardIn)} led={ledOn} tr={ledOn} id="f01" noLed={ledIn <= 0} />
          </g>
        ) : null}
        {/* leaders from the code line */}
        <g opacity={1 - clear}>
          <Draw d="M1500,775 C1740,775 1740,412 1592,412" p={S.ease('23.12s', 14)} c={C.dim} w={3} len={900} />
          {S.on('23.12s', 12) ? <circle cx={1590} cy={412} r={7} fill={C.dim} /> : null}
          <Arrow x1={990} y1={812} x2={990} y2={880} at="24.20s" color={C.dim} w={3} />
          <Arrow x1={1210} y1={812} x2={1210} y2={880} at="25.04s" color={C.dim} w={3} />
        </g>
      </Svg>
      {S.on('13.12s') && ledIn < 1 ? <div style={{position: 'absolute', inset: 0, background: 'transparent'}} /> : null}
      <div style={{position: 'absolute', inset: 0, opacity: 1 - clear}}>
        <In at="17.12s" x={1640} y={360} from="pop"><Pill c={C.gold} s={26} mono>HIGH</Pill></In>
        <CodeCard at="15.76s" x={900} y={730} w={600} s={44} lines={[{t: 'P1OUT |= BIT2;', g: 'l'}]} />
        <Lb at="23.12s" x={1736} y={575} s={28} c={C.dim} wt={700}>which pin</Lb>
        <Lb at="24.20s" x={910} y={890} s={28} c={C.dim} wt={700}>which register</Lb>
        <Lb at="25.04s" x={1150} y={890} s={28} c={C.dim} wt={700}>which bit</Lb>
      </div>
      {/* title */}
      <Lb at="28.56s" x={0} y={210} w={1920} s={140} wt={800} center>Flip One Bit</Lb>
      {S.on('28.56s') ? (
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}} opacity={S.lin('28.56s', 14)}>
          <KnobCell cx={960} cy={460} cs={110} p={S.ease('30.00s', 10)} lit={S.ease('30.00s', 10) * 0.4} />
        </svg>
      ) : null}
    </>
  );
};

// S0-2: one memory column read in four passes
const ADDR = ['0x0070C0', '0x0070C1', '0x0070C2', '0x0070C3', '0x0070C4', '0x0070C5', '0x0070C6', '0x0070C7'];
const NAMES = ['P1DIR', 'P1OUT', 'P1IN', 'P1SEL', 'P2DIR', 'P2OUT', 'P2IN', 'P2SEL'];
export const F02: React.FC = () => {
  const S = useS();
  const SL = [
    {t: 'register', at: '2.00s', c: C.lilac},
    {t: 'memory-mapped', at: '10.32s', c: C.lilac},
    {t: 'HAL: hardware abstraction layer', at: '14.52s', c: C.teal},
    {t: 'adapter', at: '22.80s', c: C.teal},
  ];
  const close = S.ease('27.08s', 18);
  const restO = 1 - close;
  const colIn = S.ease('2.00s', 20);
  const RY = (k: number) => 330 + k * 72;
  const lit = S.lin('3.52s', 8);
  const open = S.ease('4.16s', 16);
  const wires = S.ease('5.36s', 22);
  const strike = S.lin('11.64s', 8);
  const arrive = S.lin('12.72s', 6);
  const flash = arrive * (1 - S.lin('12.72s', 30, 14));
  const BX = 1560, BYY = 600, BS = 0.8;
  const pinTip = {x: BX - 160 * BS, y: BYY - 20 * BS};
  // cell centres in the opened row
  const cx = (i: number) => 580 + (7 - i) * 64 + (7 - i >= 4 ? 14 : 0) + 28;
  return (
    <>
      {/* four word slots along the top, closing into one strip at the end */}
      {SL.map((s, i) => {
        const WS = [330, 400, 600, 300], X0 = [100, 460, 890, 1520], X1 = [200, 530, 930, 1530];
        const x0 = X0[i], w0 = WS[i];
        const x1 = X1[i], w1 = [330, 400, 600, 300][i];
        const x = lerp(x0, x1, close), w = lerp(w0, w1, close), y = lerp(126, 930, close);
        const f = S.ease(s.at, 14);
        return (
          <In key={i} at="0.40s" d={i * 3} x={x} y={y} w={w} h={84} from="fade">
            <div style={{boxSizing: 'border-box', width: '100%', height: '100%', borderRadius: close > 0.9 ? 0 : 16, border: `2.5px ${f > 0 ? 'solid' : 'dashed'} ${f > 0 ? rgba(s.c, 0.8) : C.line}`, background: rgba(s.c, 0.12 * f), display: 'flex', alignItems: 'center', gap: 16, padding: '0 18px'}}>
              <div style={{...txt(28, 800, f > 0 ? C.bg : C.dim, true), background: f > 0 ? s.c : C.line, borderRadius: 8, padding: '0 10px'}}>{i + 1}</div>
              <div style={{...txt(i === 2 ? 26 : 32, 700, s.c), opacity: f, whiteSpace: 'nowrap'}}>{s.t}</div>
            </div>
          </In>
        );
      })}
      <div style={{position: 'absolute', inset: 0, opacity: restO}}>
        {/* the memory column */}
        {S.on('2.00s') ? (
          <div style={{position: 'absolute', left: 220, top: 0, opacity: colIn, transform: `translateY(${(1 - colIn) * 60}px)`}}>
            {ADDR.map((a, k) => {
              const L = k === 0 ? lit : 0;
              const plate = S.ease('19.52s', 10, k * 4);
              return (
                <div key={k} style={{position: 'absolute', left: 0, top: RY(k), width: 300, height: 60, boxSizing: 'border-box', borderRadius: 10, border: `2px solid ${L > 0 ? mix(C.slate, C.lilac, L) : rgba(C.slate, 0.6)}`, background: L > 0 ? rgba(C.lilac, 0.18 * L) : rgba(C.slate, 0.08), overflow: 'hidden'}}>
                  <div style={{position: 'absolute', left: 0, width: '100%', top: 12, textAlign: 'center', ...txt(30, 600, L > 0 ? C.lilac : C.slate, true)}}>{a}</div>
                  {plate > 0 ? (
                    <div style={{position: 'absolute', top: 0, height: '100%', left: `${(1 - plate) * 100}%`, width: '100%', background: mix(C.bg, C.teal, 0.25), borderLeft: `3px solid ${C.teal}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(30, 800, C.teal, true)}}>{NAMES[k]}</div>
                  ) : null}
                </div>
              );
            })}
          </div>
        ) : null}
        <Lb at="2.10s" x={220} y={RY(8) - 4} s={24} c={C.dim} wt={600}>addresses, for example</Lb>
        <Lb at="19.52s" x={540} y={RY(7) + 12} s={24} c={C.teal} wt={600}>names, for example</Lb>
        {/* the manual beside the column, its index ticks on the rows */}
        <In at="7.52s" x={92} y={RY(0) - 10} w={110} h={RY(7) + 70 - RY(0) + 20} from="left">
          <div style={{position: 'relative', width: '100%', height: '100%', borderRadius: 10, background: rgba(C.slate, 0.12), border: `2.5px solid ${C.slate}`}}>
            <div style={{position: 'absolute', left: 12, top: 14, ...txt(24, 800, C.slate), writingMode: 'vertical-rl', transform: 'rotate(180deg)', height: 300}}>manual</div>
            {ADDR.map((_, k) => <div key={k} style={{position: 'absolute', right: -14, top: RY(k) - RY(0) + 10 + 30 - 3, width: 26, height: 6, borderRadius: 3, background: C.slate}} />)}
          </div>
        </In>
        <Svg>
          {/* the lit row opens into eight cells */}
          {open > 0 ? <path d={`M520,${RY(0) + 30} L${lerp(520, 572, open)},${RY(0) + 30}`} stroke={C.lilac} strokeWidth={3} /> : null}
          {/* wires from three cells: a pin, a clock, a mode switch */}
          <Draw d={`M${cx(2)},${RY(0) + 58} L${cx(2)},${pinTip.y} L${pinTip.x},${pinTip.y}`} p={wires} c={C.copper} w={4} len={1200} />
          <Draw d={`M${cx(1)},${RY(0)} L${cx(1)},270 L1252,270`} p={S.ease('5.36s', 22, 4)} c={C.copper} w={4} len={800} />
          <Draw d={`M1098,${RY(0) + 30} L1200,${RY(0) + 30} L1200,470 L1246,470`} p={S.ease('5.36s', 22, 8)} c={C.copper} w={4} len={800} />
          {/* clock and mode switch */}
          <g opacity={S.lin('5.36s', 10)}>
            <circle cx={1290} cy={270} r={34} fill={rgba(C.gold, 0.12)} stroke={C.gold} strokeWidth={4} />
            <path d="M1290,248 L1290,270 L1306,280" stroke={C.gold} strokeWidth={4} fill="none" strokeLinecap="round" />
            <rect x={1250} y={448} width={80} height={44} rx={22} fill={rgba(C.slate, 0.15)} stroke={C.slate} strokeWidth={4} />
            <circle cx={1308} cy={470} r={15} fill={C.slate} />
          </g>
          <Board x={BX} y={BYY} s={BS} id="f02" noLed o={S.lin('5.36s', 12)} />
          {/* the write: a strike on the row, arriving at the pin with no step between */}
          <Arrow x1={370} y1={232} x2={370} y2={RY(0) - 6} at="11.64s" color={C.blue} w={6} dur={8} />
          {strike > 0 ? <rect x={218} y={RY(0) - 2} width={304} height={64} rx={11} fill="none" stroke={C.blue} strokeWidth={5} opacity={1 - S.lin('11.64s', 30, 10)} /> : null}
          {flash > 0 ? <circle cx={pinTip.x} cy={pinTip.y} r={26 + 20 * arrive} fill="none" stroke={C.blue} strokeWidth={5} opacity={flash} /> : null}
          {/* adapter: round connectors above, square below, joined through a teal block whose lines cross */}
          {S.on('23.28s') ? (() => {
            const p = S.ease('23.28s', 30);
            const XS = [720, 860, 1000, 1140], perm = [2, 0, 3, 1];
            return (
              <g opacity={S.lin('23.28s', 8)}>
                {XS.map((x, i) => <circle key={'r' + i} cx={x} cy={700} r={22} fill={rgba(C.text, 0.06)} stroke={C.text} strokeWidth={3.5} />)}
                <rect x={660} y={750} width={540} height={110} rx={16} fill={rgba(C.teal, 0.12)} stroke={C.teal} strokeWidth={3.5} />
                {XS.map((x, i) => <Draw key={'l' + i} d={`M${x},722 L${x},750 L${XS[perm[i]]},860 L${XS[perm[i]]},888`} p={p} c={C.teal} w={4} len={400} />)}
                {XS.map((x, i) => <rect key={'s' + i} x={x - 22} y={888} width={44} height={44} rx={4} fill={rgba(C.text, 0.06)} stroke={C.text} strokeWidth={3.5} />)}
              </g>
            );
          })() : null}
        </Svg>
        {S.on('4.16s') ? <StopRow x={580} y={RY(0) + 2} n={8} cs={56} gap={8} ng={14} d={() => 0} o={open} /> : null}
        <Lb at="11.64s" x={400} y={244} s={26} c={C.blue}>write</Lb>
        <Lb at="5.36s" d={4} x={1340} y={250} s={26} c={C.gold} wt={600}>clock</Lb>
        <Lb at="5.36s" d={8} x={1250} y={500} s={26} c={C.slate} wt={600}>mode</Lb>
        <Lb at="5.36s" x={1330} y={pinTip.y + 10} s={26} c={C.copper} wt={600}>pin</Lb>
        <Lb at="23.28s" x={1220} y={782} s={28} c={C.teal}>translates</Lb>
      </div>
    </>
  );
};
