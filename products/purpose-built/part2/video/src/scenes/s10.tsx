// Scenes for section 10: Adapters and stacked drivers (S10-1 .. S10-4)
import React from 'react';
import {cornerPin} from '@remotion/effects/corner-pin';
import {C, MONO, rgba, useS, Svg, In, Ring} from '../kit';
import {Fx, Illus} from '../fx';
import {Lb, Pill, Bx, ChipIcon, Chair, CALLS, txt, clamp01, lerp, mix} from '../motifs';

type Q = [number, number][]; // corners in UV: tl, tr, br, bl
const SKEW: Q[] = [[[0.06, 0.18], [0.94, 0.0], [1.0, 0.82], [0.0, 1.0]], [[0.0, 0.0], [0.86, 0.2], [0.96, 1.0], [0.1, 0.84]]];
const RECT: Q = [[0, 0], [1, 0], [1, 1], [0, 1]];
const lerpQ = (a: Q, b: Q, t: number): Q => a.map((p, i) => [lerp(p[0], b[i][0], t), lerp(p[1], b[i][1], t)]) as Q;
const bil = (q: Q, u: number, v: number): [number, number] => {
  const top = [lerp(q[0][0], q[1][0], u), lerp(q[0][1], q[1][1], u)], bot = [lerp(q[3][0], q[2][0], u), lerp(q[3][1], q[2][1], u)];
  return [lerp(top[0], bot[0], v), lerp(top[1], bot[1], v)];
};
const PANELS = [
  {x: 140, y: 200, w: 420, h: 240, sig: ['CS', 'SCK', 'MOSI', 'MISO'], t0: '12.32s', t1: '13.60s', name: 'SPI'},
  {x: 140, y: 580, w: 420, h: 240, sig: ['SDA', 'SCL'], t0: '15.28s', t1: '16.40s', name: 'I2C'},
];
/** The panel as an SVG drawn into a quad (plain, bilinear), for before and after the pin. */
const QuadPanel: React.FC<{p: typeof PANELS[0]; q: Q; o?: number}> = ({p, q, o = 1}) => {
  const P = (u: number, v: number) => { const [a, b] = bil(q, u, v); return [p.x + a * p.w, p.y + b * p.h]; };
  const corners = [P(0, 0), P(1, 0), P(1, 1), P(0, 1)];
  const n = p.sig.length;
  return (
    <g opacity={o}>
      <polygon points={corners.map(c => c.join(',')).join(' ')} fill="#2a2f39" stroke={C.slate} strokeWidth={4} strokeLinejoin="round" />
      {p.sig.map((s, i) => {
        const v = (i + 1) / (n + 1);
        const [x1, y1] = P(0.34, v), [x2, y2] = P(0.94, v), [tx, ty] = P(0.06, v);
        return <g key={s}><line x1={x1} y1={y1} x2={x2} y2={y2} stroke={C.copper} strokeWidth={5} /><text x={tx} y={ty + 8} fill={C.copper} fontFamily={MONO} fontSize={24} fontWeight={700}>{s}</text></g>;
      })}
    </g>
  );
};
/** The same panel as a plain rectangle (HTML), for the cornerPin layer. */
const RectPanel: React.FC<{p: typeof PANELS[0]}> = ({p}) => (
  <div style={{position: 'absolute', inset: 0, borderRadius: 4, background: '#2a2f39', border: `4px solid ${C.slate}`, boxSizing: 'border-box'}}>
    {p.sig.map((s, i) => {
      const v = (i + 1) / (p.sig.length + 1);
      return <React.Fragment key={s}>
        <div style={{position: 'absolute', left: p.w * 0.06, top: p.h * v - 16, ...txt(24, 700, C.copper, true)}}>{s}</div>
        <div style={{position: 'absolute', left: p.w * 0.34, width: p.w * 0.6, top: p.h * v - 2.5, height: 5, background: C.copper}} />
      </React.Fragment>;
    })}
  </div>
);

// S10-1: skewed hardware panels pinned square, the same staff on each adapter
export const F28: React.FC = () => {
  const S = useS();
  const client = S.ease('1.60s', 14);
  const frames = S.ease('11.84s', 12);
  const ugly = S.on('30.40s') ? Math.sin(clamp01((S.f - S.at('30.40s')) / 30) * Math.PI) : 0;
  const pulse = S.on('34.88s') ? Math.sin(clamp01((S.f - S.at('34.88s')) / 18) * Math.PI) : 0;
  const staffKeys = ['17.04s', '17.84s', '18.48s', '19.04s', '19.60s'];
  const SX = 590, SWd = 190;
  const toUp = S.ease('21.24s', 14), toLow = S.ease('22.24s', 14);
  return (
    <>
      {PANELS.map((p, k) => {
        if (!S.on(k === 0 ? '4.04s' : '4.04s', k * 6)) return null;
        const show = S.ease('4.04s', 14, k * 6);
        const f0 = S.at(p.t0), f1 = S.at(p.t1);
        const t = S.f <= f0 ? 0 : S.f >= f1 ? 1 : (S.f - f0) / (f1 - f0);
        const te = t * t * (3 - 2 * t);
        const inWin = S.f >= f0 && S.f <= f1;
        const q = lerpQ(SKEW[k], RECT, te);
        const fill = S.ease(k === 0 ? '5.36s' : '7.92s', 12);
        const frameRect = {x: p.x - 10, y: p.y - 10, w: p.w + 20, h: p.h + 20};
        return (
          <React.Fragment key={k}>
            {/* before the pin: the skewed quad (plain SVG); after: a rectangle; during: the cornerPin layer */}
            {!inWin && t < 1 ? <Svg><g opacity={show}><QuadPanel p={{...p, sig: fill > 0 ? p.sig : []}} q={SKEW[k]} /></g></Svg> : null}
            {inWin ? <Fx x={p.x} y={p.y} w={p.w} h={p.h} effects={[cornerPin({topLeft: q[0], topRight: q[1], bottomRight: q[2], bottomLeft: q[3]})]}><RectPanel p={p} /></Fx> : null}
            {t >= 1 ? (
              k === 0 && ugly > 0.02 ? <Svg><QuadPanel p={p} q={lerpQ(RECT, SKEW[0], ugly)} /></Svg>
                : <div style={{position: 'absolute', left: p.x, top: p.y, width: p.w, height: p.h}}><RectPanel p={p} /></div>
            ) : null}
            {frames > 0 ? <div style={{position: 'absolute', left: frameRect.x, top: frameRect.y, width: frameRect.w, height: frameRect.h, boxSizing: 'border-box', borderRadius: 10, border: `${4 + 3 * pulse}px solid ${C.teal}`, opacity: frames, boxShadow: pulse > 0 ? `0 0 ${30 * pulse}px ${rgba(C.teal, 0.8)}` : undefined}} /> : null}
            {frames > 0 ? <div style={{position: 'absolute', left: frameRect.x, top: frameRect.y - 44, opacity: frames, ...txt(26, 700, C.teal)}}>{S.on('25.12s') ? 'adapter (wrapper)' : 'driver'}</div> : null}
            <Svg>
              {staffKeys.map((sk, i) => {
                const pp = S.ease(sk, 10);
                const y = p.y + p.h - 30 - i * 44;
                return pp > 0 ? <g key={i}>
                  <line x1={SX} y1={y} x2={SX + SWd * pp} y2={y} stroke={(k === 0 ? toUp : toLow) > 0 ? mix(C.teal, C.gold, 0.4) : C.teal} strokeWidth={4} strokeLinecap="round" />
                  <text x={SX + SWd + 14} y={y + 9} fill={C.teal} fontFamily={MONO} fontSize={26} fontWeight={700} opacity={pp}>{CALLS[i]}</text>
                </g> : null;
              })}
            </Svg>
          </React.Fragment>
        );
      })}
      <Svg>
        {toUp > 0 ? <line x1={1500} y1={500} x2={lerp(1500, 900, toUp)} y2={lerp(500, 330, toUp)} stroke={C.blue} strokeWidth={5} /> : null}
        {toLow > 0 ? <line x1={1500} y1={540} x2={lerp(1500, 900, toLow)} y2={lerp(540, 710, toLow)} stroke={C.blue} strokeWidth={5} /> : null}
      </Svg>
      {client > 0 ? <Bx x={1500} y={460} w={300} h={110} c={C.blue} s={36} o={client}>client</Bx> : null}
      <Lb at="22.24s" x={1500} y={590} w={300} s={30} c={C.green} center>✓ can't tell them apart</Lb>
      <Lb at="10.32s" x={100} y={880} w={600} s={28} c={C.slate}>adaptee: what the hardware offers</Lb>
      <Lb at="19.60s" x={100} y={930} w={800} s={28} c={C.teal}>adapter: what your code sees</Lb>
      <Lb at="30.40s" x={560} y={140} s={26} c={C.dim} wt={600}>an ugly API, hidden</Lb>
      <Lb at="25.12s" x={1100} y={780} w={740} s={30} c={C.text} wrap>turns an interface into one that's easier to use</Lb>
      <Lb at="34.88s" x={1100} y={880} w={740} s={36} c={C.teal}>every driver is an adapter</Lb>
    </>
  );
};

// the driver stack, shared by S10-2 .. S10-4 (frame coordinates, x0 = left edge)
const LAYERS = [{t: 'Display', c: C.blue}, {t: 'Flash', c: C.teal}, {t: 'SPI', c: C.teal}];
const LY = [210, 420, 630], LH = 96, LW = 380, CHIPY = 880;
const joint = (i: number) => LY[i] + LH + 57; // staff bottom line under layer i
const Stack: React.FC<{x0: number; lit?: number[]; staffLit?: number[]; staffC?: string; thick?: number; names?: string[]; slide?: number[]; chipT?: string; chipGold?: number; outline?: string[]; o?: number; lineLit?: number[][]}> =
  ({x0, lit = [0, 0, 0], staffLit = [0, 0, 0], staffC = C.gold, thick = 0, names, slide = [0, 0, 0], chipT = 'flash chip', chipGold = 0, outline = [], o = 1, lineLit}) => (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Svg>
        {[0, 1, 2].map(j => {
          const yb = joint(j);
          return <g key={j}>{[0, 1, 2, 3, 4].map(i => <line key={i} x1={x0 + 40} y1={yb - i * 16} x2={x0 + LW - 40} y2={yb - i * 16} stroke={mix(C.teal, staffC, staffLit[j] || (lineLit?.[j]?.[i] ?? 0))} strokeWidth={3 + 2 * (staffLit[j] || (lineLit?.[j]?.[i] ?? 0))} />)}</g>;
        })}
        {[0, 1, 2, 3].map(i => <line key={i} x1={x0 + 110 + i * 54 + slide[2]} y1={LY[2] + LH + 76} x2={x0 + 110 + i * 54 + slide[2]} y2={CHIPY - 50} stroke={chipGold > 0 ? mix(C.copper, C.gold, chipGold) : C.copper} strokeWidth={5} />)}
        <g transform={`translate(${slide[2]},0)`}><ChipIcon x={x0 + LW / 2} y={CHIPY} w={260} h={80} pins={0} /></g>
      </Svg>
      {LAYERS.map((l, i) => <Bx key={i} x={x0 + slide[i]} y={LY[i] - thick * 12} w={LW} h={LH + thick * 12} c={l.c} s={34} lit={lit[i]} style={outline[i] ? {borderColor: outline[i], borderWidth: 6} : undefined}>{names?.[i] ?? l.t}</Bx>)}
      <div style={{position: 'absolute', left: x0 + slide[2], top: CHIPY - 18, width: LW, textAlign: 'center', ...txt(26, 700, C.text)}}>{chipT}</div>
    </div>
  );

// S10-2: staggered entries down the stack, staff to staff
export const F29: React.FC = () => {
  const S = useS();
  const X0 = 560;
  const lit = [S.ease('9.20s', 10), S.ease('13.44s', 10), S.ease('15.20s', 10)];
  const staffs = S.on('7.84s') ? 1 : 0;
  const plat = S.ease('20.80s', 18), back = S.ease('22.48s', 18);
  const off = -440 * plat * (1 - back);
  return (
    <>
      <Stack x0={X0} lit={lit} staffLit={[staffs ? Math.max(0.5 * (1 - S.ease('9.20s', 10)), lit[0]) : 0, staffs ? Math.max(0.5 * (1 - S.ease('9.20s', 10)), lit[1]) : 0, staffs ? Math.max(0.5 * (1 - S.ease('9.20s', 10)), lit[2]) : 0]} slide={[0, 0, off]} chipGold={S.ease('15.68s', 10)} names={['Display', 'Flash', back > 0.5 ? 'SPI' : 'SPI']} />
      {plat > 0 ? <Svg><rect x={X0 - 440 + 10} y={CHIPY + 60} width={LW - 20} height={22} rx={8} fill={rgba(C.slate, 0.3)} stroke={C.slate} strokeWidth={3} opacity={plat * (1 - back)} /></Svg> : null}
      {plat > 0 && back < 1 ? <div style={{position: 'absolute', left: X0 - 440, top: CHIPY + 90, width: LW, textAlign: 'center', opacity: plat * (1 - back), ...txt(28, 700, C.slate)}}>new platform</div> : null}
      <Illus x={X0 - 400} y={180} at="20.80s" />
      {[['display_open()', '9.20s', 0], ['flash_open()', '13.44s', 1], ['spi_open()', '15.20s', 2]].map(([t, k, j]) => S.on(k as string) ? (
        <div key={t as string} style={{position: 'absolute', left: X0 + LW + 30, top: joint(j as number) - 52, opacity: S.ease(k as string, 10), ...txt(30, 700, C.gold, true)}}>{t}</div>
      ) : null)}
      <In at="11.36s" x={1320} y={200} w={520}>
        <div style={{display: 'flex', gap: 12, flexWrap: 'wrap'}}>{['Rendering', 'Text and fonts', 'Images'].map((t, i) => <div key={t} style={{padding: '10px 16px', border: `3px dashed ${rgba(C.blue, 0.8)}`, borderRadius: 12, ...txt(26, 700, C.text), opacity: S.ease('11.36s', 10, i * 4)}}>{t}</div>)}</div>
        <div style={{...txt(26, 600, C.dim), marginTop: 10}}>its own pieces: <span style={{fontFamily: MONO}}>init</span></div>
      </In>
      <Lb at="0.64s" x={X0 - 330} y={120} w={300} s={26} c={C.dim} wt={600} right out="17.28s">each joint: the same five calls</Lb>
      {S.on('17.28s') ? <Svg><path d={`M${X0 - 30},${LY[0]} L${X0 - 50},${LY[0]} L${X0 - 50},${LY[2] + LH} L${X0 - 30},${LY[2] + LH}`} fill="none" stroke={C.gold} strokeWidth={4} opacity={S.ease('17.28s', 10)} /></Svg> : null}
      <Lb at="17.28s" x={X0 - 360} y={(LY[0] + LY[2] + LH) / 2 - 20} w={290} s={30} c={C.gold} right>three adapters deep</Lb>
      <Lb at="20.80s" x={1100} y={880} w={740} s={28} c={C.dim} wt={600} wrap>new platform: rework only the bottom</Lb>
    </>
  );
};

// S10-3: cost slivers on each layer; a change that stops at the first staff
export const F30: React.FC = () => {
  const S = useS();
  const shift = S.ease('0.80s', 20);
  const X0 = lerp(560, 200, shift);
  const thick = S.ease('3.28s', 14) * (1 - 0.6 * S.ease('14.96s', 14));
  const mem = S.ease('4.56s', 20);
  const delay = S.ease('5.68s', 14);
  const ticks = ['8.20s', '9.60s', '10.56s', '11.12s'];
  const tickWords = ['simpler', 'easier to maintain', 'easier to test', 'easier to move'];
  const bright = S.ease('14.96s', 12);
  const lvl = S.ease('17.76s', 14);
  const rip = S.on('19.92s') ? clamp01((S.f - S.at('19.92s')) / 26) : 0;
  const callT = S.on('0.80s') ? ((S.f - S.at('0.80s')) % 60) / 60 : 0;
  return (
    <>
      <Stack x0={X0} thick={thick} staffLit={[lvl, lvl, lvl]} staffC={C.teal} />
      <Svg>
        {/* the call travelling down, and its arrival on the time strip */}
        <line x1={160} y1={1000} x2={1760} y2={1000} stroke={rgba(C.gold, 0.5)} strokeWidth={4} />
        {shift > 0 ? <circle cx={X0 + LW + 30} cy={lerp(LY[0] + 40, CHIPY, callT)} r={10} fill={C.gold} opacity={shift} /> : null}
        <line x1={1000 + 70 * delay} y1={980} x2={1000 + 70 * delay} y2={1020} stroke={C.gold} strokeWidth={5} />
        {delay > 0 ? [0, 1, 2].map(i => <rect key={i} x={1000 + i * 23.3} y={988} width={20} height={24} rx={3} fill={rgba(C.gold, 0.7 * (1 - 0.6 * bright))} opacity={delay} />) : null}
        {/* a change at the chip that stops at the first staff */}
        {rip > 0 ? <g>
          <circle cx={X0 + LW / 2} cy={CHIPY} r={30 + 120 * rip} fill="none" stroke={C.red} strokeWidth={5} opacity={1 - rip} />
          <rect x={X0 - 6} y={lerp(CHIPY, joint(1) + 10, rip)} width={LW + 12} height={CHIPY - lerp(CHIPY, joint(1) + 10, rip)} rx={14} fill={rgba(C.red, 0.12)} stroke={C.red} strokeWidth={3} />
        </g> : null}
      </Svg>
      <Lb at="1.84s" x={100} y={130} s={34} c={C.text}>layers aren't free</Lb>
      <Lb at="3.28s" x={X0 + LW + 60} y={LY[1] + 20} s={28} c={C.dim} wt={600}>more code</Lb>
      {/* memory bar */}
      {mem > 0 ? <div style={{position: 'absolute', left: 1180, top: 250, opacity: mem}}>
        <div style={{...txt(28, 700, C.lilac), marginBottom: 8}}>memory</div>
        <div style={{display: 'flex', gap: 4}}>
          <div style={{width: 260, height: 44, borderRadius: 8, background: rgba(C.lilac, 0.35), border: `2px solid ${C.lilac}`}} />
          {[0, 1, 2].map(i => <div key={i} style={{width: 44, height: 44, borderRadius: 8, background: rgba(C.lilac, 0.7 * (1 - 0.5 * bright)), border: `2px solid ${C.lilac}`, opacity: clamp01(mem * 3 - i)}} />)}
        </div>
      </div> : null}
      <Illus x={1600} y={250} at="4.56s" />
      <Lb at="5.68s" x={1000} y={930} s={26} c={C.gold} wt={600}>a little delay</Lb>
      {ticks.map((k, i) => <Lb key={k} at={k} x={1180} y={420 + i * 64} s={34} c={bright > 0 ? C.green : rgba(C.green, 0.85)} style={{textShadow: bright > 0 ? `0 0 ${14 * bright}px ${rgba(C.green, 0.6)}` : undefined}}>✓ {tickWords[i]}</Lb>)}
      <Lb at="13.76s" x={1180} y={700} s={26} c={C.dim} wt={600}>unless you're very short on resources</Lb>
      <Lb at="17.76s" x={1180} y={770} w={640} s={30} c={C.teal} wrap>a consistent interface at each level</Lb>
      <Lb at="19.92s" x={1180} y={850} w={640} s={30} c={C.red} wrap>the code above: nearly immune to change</Lb>
    </>
  );
};

// S10-4: new players in the bottom two chairs, the same staff above (callback S7-2; pause 3)
export const F31: React.FC = () => {
  const S = useS();
  const X0 = 400;
  const chairs = S.ease('15.01s', 14);
  const spiOut = S.ease('16.37s', 16), i2cIn = S.ease('18.53s', 16);
  const flOut = S.ease('20.29s', 16), eeIn = S.ease('21.73s', 16);
  const disp = S.on('25.73s');
  const ll = [S.ease('26.77s', 8), S.ease('27.33s', 8), S.ease('28.21s', 8)];
  const pay = S.ease('33.81s', 12);
  const card = S.ease('3.04s', 14);
  return (
    <>
      <Stack x0={X0} o={S.ease('0.40s', 14)} slide={[0, 0, 0]} names={['Display', ' ', ' ']} chipT={S.on('21.73s') ? 'EEPROM chip' : 'flash chip'} outline={[disp ? C.green : '', '', '']} lineLit={[[ll[0], 0, ll[1], ll[2], 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0]]} staffC={C.gold} />
      {/* chairs, and the players in them */}
      <Svg>{chairs > 0 ? [1, 2].map(i => <Chair key={i} x={X0 - 90} y={LY[i] + 70} s={0.45} o={chairs} />) : null}</Svg>
      {[1, 2].map(i => {
        const out = i === 2 ? spiOut : flOut, inn = i === 2 ? i2cIn : eeIn;
        const old = i === 2 ? 'SPI' : 'Flash', nu = i === 2 ? 'I2C' : 'EEPROM';
        return (
          <React.Fragment key={i}>
            {out < 1 ? <Bx x={X0 + 6 - 700 * out * out} y={LY[i] + 3} w={LW - 12} h={LH - 6} c={C.teal} s={34} o={1 - out * 0.7} mono={i === 2}>
              <span style={{textDecoration: out > 0 ? 'line-through' : undefined}}>{old}</span>{out > 0 ? <span style={{color: C.red}}> ✗</span> : null}
            </Bx> : null}
            {inn > 0 ? <Bx x={X0 + 6 + 500 * (1 - inn)} y={LY[i] + 3} w={LW - 12} h={LH - 6} c={C.teal} s={34} o={inn} mono={i === 2}>{nu}{i === 1 ? <span style={{fontFamily: 'inherit', fontSize: 26, color: C.dim}}> driver</span> : null}</Bx> : null}
          </React.Fragment>
        );
      })}
      <Lb at="23.89s" x={X0 + LW + 30} y={joint(1) - 60} s={26} c={C.teal} wt={600}>same five lines</Lb>
      <Lb at="23.89s" x={X0 + LW + 30} y={joint(0) - 60} s={26} c={C.teal} wt={600}>unchanged</Lb>
      {pay > 0 ? <div style={{position: 'absolute', left: X0 + LW - 60, top: LY[0] + 18, opacity: pay, ...txt(48, 800, C.green)}}>✓</div> : null}
      {/* the card, the tags and the question, lower right */}
      {card > 0 ? <div style={{position: 'absolute', left: 1200, top: 500, width: 640, opacity: card, transform: `translateY(${(1 - card) * 30}px)`, background: rgba(C.panel2, 0.95), border: `2.5px solid ${rgba(C.dim, 0.6)}`, borderRadius: 16, padding: '18px 24px', boxSizing: 'border-box', ...txt(32, 700, C.text), whiteSpace: 'normal'}}>
        The <span style={{fontFamily: MONO}}>SPI</span> flash is replaced by an <span style={{fontFamily: MONO}}>I2C</span> EEPROM.
      </div> : null}
      <In at="6.80s" x={1200} y={630}><Pill c={C.dim} s={26}>different bus</Pill></In>
      <In at="7.92s" x={1440} y={630}><Pill c={C.dim} s={26}>different memory</Pill></In>
      <In at="8.88s" x={1200} y={720} w={640}>
        <div style={{background: rgba(C.amber, 0.08), border: `2.5px solid ${rgba(C.amber, 0.7)}`, borderRadius: 16, padding: '16px 22px', ...txt(36, 700, C.text)}}>Which layers have to change?</div>
      </In>
      <Lb at="15.01s" x={1200} y={850} w={640} s={30} c={C.teal} wrap>only the bottom two</Lb>
      <Lb at="32.05s" x={1200} y={900} w={640} s={26} c={C.dim} wt={600} wrap>at most: flash calls renamed to EEPROM calls</Lb>
      <Ring x={1760} y={190} />
    </>
  );
};
