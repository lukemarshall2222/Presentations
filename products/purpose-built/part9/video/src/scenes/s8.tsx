// Scenes for section 8: Shipping the product (S8-1 … S8-4)
import React from 'react';
import {C, rgba, useS, In, H, Svg, Ring} from '../kit';
import {Illus} from '../fx';
import {Board, Lb, Tx, Draw, Pill, Header, Footnote, Mkt, Steelyard, History, Led, CodeCard, lerp, clamp01, mix, txt, usePulse, mo} from '../motifs';

// S8-1: two register dials turned to 1,000 and 250, then rolled back a notch (pause)
const Dial: React.FC<{x: number; y: number; v: string; frac: number; o?: number; glow?: number}> = ({x, y, v, frac, o = 1, glow = 0}) => {
  const a = -225 + 270 * frac;
  return (
    <g opacity={o}>
      <circle cx={x} cy={y} r={96} fill="#22262f" stroke={C.lilac} strokeWidth={4} />
      {Array.from({length: 28}, (_, i) => { const t = (-225 + i * 10) * Math.PI / 180; return <line key={i} x1={x + Math.cos(t) * 84} y1={y + Math.sin(t) * 84} x2={x + Math.cos(t) * (i % 9 === 0 ? 70 : 77)} y2={y + Math.sin(t) * (i % 9 === 0 ? 70 : 77)} stroke={rgba(C.lilac, 0.6)} strokeWidth={3} />; })}
      <line x1={x} y1={y} x2={x + Math.cos(a * Math.PI / 180) * 66} y2={y + Math.sin(a * Math.PI / 180) * 66} stroke={C.gold} strokeWidth={6} strokeLinecap="round" />
      <circle cx={x} cy={y} r={9} fill={C.gold} />
      <rect x={x - 70} y={y + 24} width={140} height={46} rx={8} fill="#121620" stroke={rgba(C.lilac, 0.6 + 0.4 * glow)} strokeWidth={2} />
      <text x={x} y={y + 58} fill={C.text} fontFamily="JetBrains Mono" fontSize={32} fontWeight={700} textAnchor="middle">{v}</text>
    </g>
  );
};
export const F26: React.FC = () => {
  const S = useS();
  const pulse = usePulse();
  const dials = S.ease('14.16s', 10);
  const pv = S.on('42.35s') ? '999' : S.on('29.47s') ? '1,000' : '';
  const cv = S.on('44.07s') ? '249' : S.on('30.35s') ? '250' : '';
  const pf = S.on('42.35s') ? 0.95 - 0.04 * S.ease('42.35s', 10) : S.on('29.47s') ? 0.95 * S.ease('29.47s', 14) : 0;
  const cf = S.on('44.07s') ? 0.95 - 0.04 * S.ease('44.07s', 10) : S.on('30.35s') ? 0.95 * S.ease('30.35s', 14) : 0;
  const D1 = {x: 820, y: 770}, D2 = {x: 1260, y: 770};
  return (
    <>
      <H color={C.gold} at="0.10s">Pause: the final blink rate</H>
      <Header bright={S.ease('12.00s', 10)} />
      <Ring x={1760} y={190} />
      <Mkt at="0.80s" x={100} y={240} w={520}>
        <div style={{display: 'flex', flexDirection: 'column', gap: 6}}>
          {S.on('2.00s') ? <div style={txt(32, 700, C.blue)}>blue LED</div> : null}
          {S.on('3.36s') ? <div style={txt(32, 700, C.gold, true)}>8 Hz {S.on('6.48s') ? <span style={{color: C.rose}}>?</span> : null}</div> : null}
          {S.on('4.32s') ? <div style={txt(32, 700, C.text, true)}>100%</div> : null}
          {S.on('8.08s') ? <div style={{display: 'flex', gap: 10, opacity: 0.45, marginTop: 6}}>{['6.5 Hz', '8.5 Hz', '10 Hz'].map(t => <Pill key={t} c={C.dim} s={22} mono>{t}</Pill>)}</div> : null}
        </div>
      </Mkt>
      <In at="10.08s" x={700} y={240} w={900}>
        <div style={{boxSizing: 'border-box', padding: '22px 30px', borderRadius: 22, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(C.gold, 0.6)}`, borderTop: `6px solid ${C.gold}`, ...txt(34, 600, C.text), whiteSpace: 'normal'}}>
          An 8 Hz blink, on our example chip. <span style={{color: C.gold}}>Find a prescaler and a compare.</span>
        </div>
      </In>
      <Lb at="18.91s" x={700} y={430} s={36} c={C.text} mono>8 Hz blink ⇒{S.on('21.15s') ? <span style={{color: C.gold}}> 16 Hz interrupt</span> : null}</Lb>
      <Lb at="24.03s" x={700} y={492} s={36} c={C.text} mono>4,000,000 / 16{S.on('24.99s') ? <span style={{color: C.gold}}> = 250,000</span> : null}</Lb>
      <In at="26.99s" x={1310} y={490} w={200} from="pop"><Pill c={C.green} s={28}>whole</Pill></In>
      <Lb at="28.15s" x={700} y={554} s={36} c={C.text} mono>250,000 = 1,000 × 250</Lb>
      <Svg>
        {dials > 0 ? <>
          <Dial x={D1.x} y={D1.y} v={pv} frac={pf} o={dials} glow={pulse('42.35s', 20)} />
          <Dial x={D2.x} y={D2.y} v={cv} frac={cf} o={dials} glow={pulse('44.07s', 20)} />
        </> : null}
      </Svg>
      <Lb at="14.16s" x={D1.x - 110} y={D1.y - 30} s={30} c={C.lilac} align="right" w={300}>prescaler</Lb>
      <Lb at="14.16s" x={D2.x + 110} y={D2.y - 30} s={30} c={C.lilac}>compare</Lb>
      <Lb at="32.87s" x={D1.x - 110} y={D1.y + 20} s={28} c={C.green} align="right" w={300} mono>✓ ≤ 1,023</Lb>
      <Lb at="35.51s" x={D2.x + 110} y={D2.y + 20} s={28} c={C.green} mono>✓ ≤ 255</Lb>
      <Lb at="37.15s" x={1560} y={600} s={40} c={C.gold} mono>16.000 Hz</Lb>
      <Lb at="39.31s" x={1560} y={656} s={34} c={C.green} mono>0% error</Lb>
      <Footnote glow={S.ease('40.59s', 12)} hi2={S.ease('40.59s', 12)} />
    </>
  );
};

// ---------------------------------------------------------------- modules
type Mod = {id: string; t: string; x: number; y: number; r: number; c?: string; tabs?: boolean};
const MODS: Mod[] = [
  {id: 'main', t: 'Main', x: 200, y: 290, r: -6},
  {id: 'init', t: 'Init', x: 520, y: 260, r: 5},
  {id: 'io', t: 'I/O mapping', x: 330, y: 430, r: 4, tabs: true},
  {id: 'led', t: 'LED', x: 660, y: 400, r: -7},
  {id: 'btn', t: 'Button', x: 140, y: 560, r: 6},
  {id: 'tmr', t: 'LED timer', x: 460, y: 560, r: -3},
  {id: 'pwm', t: 'LED PWM', x: 720, y: 560, r: 7},
  {id: 'pin', t: 'I/O pin handler', x: 230, y: 700, r: -4},
  {id: 'hal', t: 'Processor HAL', x: 600, y: 710, r: 3},
];
const TANGLE: [string, string][] = [['main', 'init'], ['main', 'tmr'], ['main', 'btn'], ['init', 'io'], ['init', 'pwm'], ['io', 'pin'], ['io', 'led'], ['led', 'pwm'], ['led', 'pin'], ['btn', 'tmr'], ['btn', 'pin'], ['tmr', 'pwm'], ['tmr', 'io'], ['pwm', 'hal'], ['pin', 'hal'], ['hal', 'main'], ['init', 'hal'], ['led', 'btn']];
const CLEAN: Record<string, {x: number; y: number}> = {main: {x: 1300, y: 290}, tmr: {x: 1300, y: 450}, io: {x: 1100, y: 620}, hal: {x: 1500, y: 620}};
const W = 230, Hh = 64;
const ModBox: React.FC<{m: Mod; x: number; y: number; r?: number; o?: number; n?: number; c?: string; lit?: number; s?: number}> = ({m, x, y, r = 0, o = 1, n, c, lit = 0, s = 1}) => {
  const col = c || C.blue;
  return (
    <div style={{position: 'absolute', left: x - W / 2, top: y - Hh / 2, width: W, height: Hh, transform: `rotate(${r}deg) scale(${s})`, opacity: o, boxSizing: 'border-box', borderRadius: 12, border: `3px solid ${col}`, background: mix('#1a2233', col, 0.18 + 0.3 * lit), boxShadow: lit > 0 ? `0 0 ${24 * lit}px ${rgba(C.gold, 0.6)}` : '0 10px 24px rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(m.t.length > 12 ? 24 : 28, 700, C.text)}}>
      {m.t}
      {m.tabs ? <div style={{position: 'absolute', top: -26, right: 12, display: 'flex', gap: 4}}>{['V1', 'V2'].map(v => <span key={v} style={{...txt(18, 700, C.bg, true), background: col, borderRadius: '6px 6px 0 0', padding: '1px 8px'}}>{v}</span>)}</div> : null}
      {n !== undefined ? <span style={{position: 'absolute', left: -14, top: -14, width: 30, height: 30, borderRadius: 15, background: C.gold, ...txt(20, 800, C.bg, true), display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{n}</span> : null}
    </div>
  );
};
const mp = (id: string) => MODS.find(m => m.id === id)!;

// S8-2: the prototype's tangle; five modules hung on a tagged commit on the history line
export const F27: React.FC = () => {
  const S = useS();
  const boxes = S.ease('5.00s', 16);
  const tight = S.ease('7.24s', 20);
  const hist = S.ease('8.64s', 20);
  const HY = 930, DOT = 1240;
  const liftK: Record<string, string> = {pwm: '10.72s', btn: '14.16s', pin: '15.36s', led: '15.36s', init: '16.40s'};
  const hold: Record<string, {x: number; y: number}> = {pwm: {x: 1150, y: 300}, btn: {x: 1150, y: 420}, pin: {x: 1150, y: 540}, led: {x: 1150, y: 660}, init: {x: 1150, y: 780}};
  const drop = S.ease('18.32s', 20);
  const straight = S.ease('23.12s', 24);
  const keepAt: Record<string, string> = {main: '24.56s', tmr: '25.92s', io: '27.68s', hal: '29.04s'};
  const pos = (m: Mod) => {
    let x = m.x, y = m.y, r = m.r * (1 - tight * 0.3), o = boxes, s = 1;
    if (liftK[m.id] && S.on(liftK[m.id])) {
      const p = S.ease(liftK[m.id], 18);
      x = lerp(x, hold[m.id].x, p); y = lerp(y, hold[m.id].y, p); r = lerp(r, 0, p);
      x = lerp(x, DOT, drop); y = lerp(y, HY, drop); s = lerp(1, 0.15, drop); o = boxes * (1 - drop * 0.9);
    }
    if (CLEAN[m.id]) { const p = S.ease(keepAt[m.id], 18); x = lerp(x, CLEAN[m.id].x, p); y = lerp(y, CLEAN[m.id].y, p); r = lerp(r, 0, p); }
    return {x, y, r, o, s};
  };
  const lifted = (id: string) => liftK[id] && S.on(liftK[id]);
  return (
    <>
      <H color={C.blue} at="0.10s">Untangle before you ship</H>
      <In at="0.64s" x={1560} y={150} w={260}><Pill c={C.slate} s={30}>⚑ ship</Pill></In>
      <Svg>
        {/* tangle lines */}
        {boxes > 0 ? TANGLE.map(([a, b], i) => {
          const A = pos(mp(a)), B = pos(mp(b));
          const gone = lifted(a) || lifted(b);
          const keep = CLEAN[a] && CLEAN[b];
          if (gone && drop > 0.5) return null;
          const bend = (1 - tight) * 60 * (i % 2 ? 1 : -1) + 30 * (1 - straight);
          const mx = (A.x + B.x) / 2 + bend, my = (A.y + B.y) / 2 - bend;
          const o = keep ? 0.7 : (gone ? 0.25 : 0.4 + 0.3 * tight) * (1 - straight);
          return <path key={i} d={`M${A.x},${A.y} Q${mx},${my} ${B.x},${B.y}`} fill="none" stroke={keep ? mix(C.blue, C.teal, straight) : C.blue} strokeWidth={2 + 1.5 * tight} opacity={o * boxes} />;
        }) : null}
        <History x={100} y={HY} w={1720} dots={[260, 520, 800, 1000]} p={hist} tagAt={DOT} tag={S.ease('19.60s', 12)} extra={0} />
        {drop > 0 ? <circle cx={DOT} cy={HY} r={14} fill={C.slate} opacity={drop} /> : null}
        {S.on('21.04s') ? <path d={`M${DOT + 160},${HY - 70} Q${DOT + 260},${HY - 200} ${DOT + 140},${HY - 300}`} fill="none" stroke={rgba(C.gold, 0.7)} strokeWidth={3} strokeDasharray="8 8" opacity={S.ease('21.04s', 12) * (1 - straight)} /> : null}
        {/* the clean tree's chip under Processor HAL */}
        {S.on('29.04s') ? <rect x={1500 - 110} y={700} width={220} height={70} rx={12} fill="#252a34" stroke={C.slate} strokeWidth={3} opacity={S.ease('29.04s', 12)} /> : null}
      </Svg>
      {MODS.map((m, i) => {
        const p = pos(m);
        const keep = CLEAN[m.id];
        const c = keep && (m.id === 'io' || m.id === 'hal') && S.on(keepAt[m.id]) ? C.teal : C.blue;
        return <ModBox key={m.id} m={m} x={p.x} y={p.y} r={p.r} o={p.o} s={p.s} c={c} n={S.on('6.08s') && !S.on('8.64s') && S.f >= S.at('6.08s') + i * 3 ? i + 1 : undefined} />;
      })}
      {/* reasons */}
      <div style={{position: 'absolute', inset: 0, opacity: 1 - drop}}>
        <Lb at="10.72s" d={10} x={1290} y={282} s={28} c={C.gold}>100% needs no PWM</Lb>
        <Lb at="14.16s" d={10} x={1290} y={402} s={28} c={C.gold}>no rate to pick</Lb>
        <Lb at="15.36s" d={10} x={1290} y={580} s={28} c={C.gold}>no LED to choose</Lb>
      </div>
      <Lb at="21.04s" out="23.12s" x={DOT + 220} y={HY - 330} s={28} c={C.gold}>findable</Lb>
      <Lb at="18.32s" x={100} y={HY - 50} s={26} c={C.slate}>version control</Lb>
      <Lb at="29.04s" x={1500} y={712} s={24} c={C.slate} align="center" w={200}>chip</Lb>
    </>
  );
};

// S8-3: commented-out lines cut away to history; a miller's steelyard that won't balance
export const F28: React.FC = () => {
  const S = useS();
  const pulse = usePulse();
  const cut = S.ease('8.56s', 16);
  const toHist = S.ease('10.24s', 22);
  const HY = 930;
  const plugIn = S.ease('14.36s', 14) * (1 - S.ease('31.84s', 14));
  const anyLed = S.on('18.64s') ? Math.floor((S.f - S.at('18.64s')) / 20) % 2 : -1;
  const yard = S.ease('20.56s', 16);
  const poise = S.on('28.32s') ? lerp(0.66, 1, S.ease('28.32s', 18)) : S.on('25.04s') ? lerp(0.33, 0.66, S.ease('25.04s', 18)) : S.on('23.52s') ? 0.33 * S.ease('23.52s', 18) : 0;
  const tilt = lerp(-14, -6, poise) + 1.5 * Math.sin(S.f / 9) * (S.on('28.32s') ? 1 : 0);
  const direct = S.ease('31.84s', 16);
  const TB = {x: 100, y: 600};
  return (
    <>
      <H color={C.blue} at="0.10s">Delete it, and the hard call</H>
      {/* the code card with a commented-out block (for example) */}
      <Illus x={100} y={212} t="for example" at="1.76s" />
      <In at="1.76s" x={100} y={250} w={640}>
        <div style={{boxSizing: 'border-box', borderRadius: 18, background: '#121725', border: `2px solid ${rgba(C.blue, 0.55)}`, borderTop: `6px solid ${C.blue}`, padding: '16px 0'}}>
          {[0, 1].map(k => <div key={k} style={{height: 12, width: [300, 360][k], margin: '14px 24px', borderRadius: 6, background: rgba(C.blue, 0.5)}} />)}
          <div style={{height: 150 * (1 - cut), overflow: 'hidden', opacity: 1 - cut}}>
            {[0, 1, 2, 3].map(k => <div key={k} style={{display: 'flex', alignItems: 'center', gap: 12, margin: '6px 24px', height: 26}}><span style={txt(24, 600, C.dim, true)}>//</span><div style={{height: 10, width: [260, 340, 220, 300][k], borderRadius: 5, background: rgba(C.dim, 0.4)}} /></div>)}
          </div>
          {[0].map(k => <div key={k} style={{height: 12, width: 240, margin: '14px 24px', borderRadius: 6, background: rgba(C.blue, 0.5)}} />)}
        </div>
      </In>
      <Lb at="5.04s" out="8.56s" x={760} y={330} s={54} c={C.slate} wt={800}>?</Lb>
      <In at="5.76s" out="8.56s" x={820} y={300} w={400}><Pill c={C.slate} s={26}>why is it here?</Pill></In>
      <In at="7.68s" out="8.56s" x={820} y={370} w={400}><Pill c={C.slate} s={26}>does it still work?</Pill></In>
      {/* the cut lines dropping to history */}
      {S.on('8.56s') && toHist < 1 ? <div style={{position: 'absolute', left: lerp(130, 1500, toHist), top: lerp(370, HY - 20, toHist), width: lerp(380, 30, toHist), height: lerp(110, 30, toHist), borderRadius: 8, border: `2px dashed ${C.dim}`, opacity: 1 - toHist * 0.5}} /> : null}
      <Svg>
        <History x={100} y={HY} w={1720} dots={[260, 520, 800, 1000, 1240]} tagAt={1240} tag={1} extra={toHist >= 1 ? 1 : 0} />
        {/* the LED timer, the injected handler plug and two LEDs */}
        {plugIn > 0 || S.on('12.56s') ? <g opacity={S.ease('12.56s', 12)}>
          <rect x={lerp(470, 400, S.ease('14.36s', 14)) - 0 + 0 * plugIn} y={612} width={180} height={56} rx={12} fill={rgba(C.teal, 0.18)} stroke={C.teal} strokeWidth={3} opacity={1 - direct} transform={`translate(${-direct * 40} ${direct * 60})`} />
        </g> : null}
        {S.on('18.64s') ? <g>
          <Led x={760} y={600} r={22} on={anyLed === 0 ? 1 : 0.1} c={C.blue} />
          <Led x={860} y={600} r={22} on={anyLed === 1 ? 1 : 0.1} c={C.green} />
          {direct <= 0 ? <path d={`M580,640 L${anyLed === 0 ? 760 : 860},640 L${anyLed === 0 ? 760 : 860},625`} stroke={C.teal} strokeWidth={4} fill="none" /> : null}
        </g> : null}
        {direct > 0 ? <path d="M340,640 L760,640 L760,625" stroke={C.copper} strokeWidth={5} fill="none" opacity={direct} /> : null}
        {/* the steelyard (illustration) */}
        {yard > 0 ? <Steelyard x={1240} y={360} p={poise} tilt={tilt} o={yard} L={560} /> : null}
      </Svg>
      <div style={{position: 'absolute', left: TB.x, top: TB.y, width: 240, height: 80, boxSizing: 'border-box', borderRadius: 12, border: `3px solid ${C.blue}`, background: mix('#1a2233', C.blue, 0.2), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(28, 700, C.text), opacity: S.ease('12.56s', 12)}}>LED timer</div>
      <Lb at="14.36s" out="31.84s" x={480} y={680} s={24} c={C.teal} w={400}>injected I/O handler</Lb>
      <Lb at="31.84s" x={360} y={680} s={28} c={C.copper} w={500}>readable files: the pin, directly</Lb>
      {yard > 0 ? <Illus x={1080} y={230} /> : null}
      <Lb at="20.56s" x={1126} y={500} s={26} c={C.text} align="center" w={260}>flexibility</Lb>
      <Lb at="20.56s" x={1500} y={250} s={26} c={C.dim}>cost →</Lb>
      <Lb at="23.52s" x={1100} y={600} s={28} c={C.text}>① a timer is tied to one pin</Lb>
      <Lb at="25.04s" x={1100} y={650} s={28} c={C.text}>② processor-specific anyway</Lb>
      <Lb at="28.32s" x={1100} y={700} s={28} c={C.text}>③ a configuration file for every case</Lb>
      <Lb at="28.32s" d={14} x={1100} y={760} s={28} c={C.red} it>still won't balance</Lb>
      <In at="34.80s" x={360} y={740} w={400}><Pill c={C.slate} s={26}>a few bugs at first</Pill></In>
      <Lb at="37.20s" x={960} y={850} s={30} c={C.dim} it align="center" w={1200}>either choice is respectable</Lb>
    </>
  );
};

// S8-4: the old board docked under the pin map's V1 tab; the clean tree as a path through the tangle
export const F29: React.FC = () => {
  const S = useS();
  const pulse = usePulse();
  const lift = S.ease('0.56s', 18);
  const header = S.ease('2.72s', 16);
  const board = S.ease('3.44s', 18);
  const tangle = S.ease('13.04s', 20);
  const lit4 = S.ease('21.32s', 16);
  const HY = 930;
  const T: Record<string, {x: number; y: number}> = {main: {x: 500, y: 300}, tmr: {x: 500, y: 450}, io: {x: 300, y: 610}, hal: {x: 700, y: 610}};
  const tm = (id: string) => MODS.find(m => m.id === id)!;
  const HX = 1100, HYp = 250;
  return (
    <>
      <H color={C.teal} at="0.10s">What stays</H>
      <Svg>
        {/* the tangle, faint, behind */}
        {tangle > 0 ? <g opacity={0.3 * tangle}>
          {TANGLE.map(([a, b], i) => { const A = mp(a), B = mp(b); return <path key={i} d={`M${A.x + 60},${A.y + 30} Q${(A.x + B.x) / 2 + 100 + (i % 2 ? 60 : -60)},${(A.y + B.y) / 2 + 40} ${B.x + 60},${B.y + 30}`} fill="none" stroke={C.blue} strokeWidth={2} />; })}
        </g> : null}
        {S.on('15.36s') ? <path d="M200,350 Q120,700 230,860" fill="none" stroke={C.gold} strokeWidth={4} opacity={S.ease('15.36s', 14)} /> : null}
        {S.on('17.16s') ? <path d="M760,330 Q920,640 860,860" fill="none" stroke={C.gold} strokeWidth={4} opacity={S.ease('17.16s', 14)} /> : null}
        {/* clean tree links */}
        <g opacity={S.ease('0.56s', 12)}>
          {[['main', 'tmr'], ['tmr', 'io'], ['tmr', 'hal']].map(([a, b], i) => { const E = b === 'io' ? {x: lerp(T.io.x, HX + S.ease('5.36s', 16) * 60, header), y: lerp(T.io.y, HYp + 150, header)} : T[b]; return <line key={i} x1={T[a].x} y1={T[a].y} x2={E.x} y2={E.y} stroke={mix(C.blue, C.gold, lit4)} strokeWidth={3 + 3 * lit4} />; })}
        </g>
        <History x={100} y={HY} w={1720} dots={[260, 520, 800, 1000, 1240, 1500]} tagAt={1240} tag={1} glint={pulse('25.84s', 20)} />
      </Svg>
      {Object.entries(T).map(([id, p]) => id === 'io' ? null : <ModBox key={id} m={tm(id)} x={p.x} y={p.y} c={id === 'hal' ? C.teal : C.blue} lit={lit4} o={S.ease('0.56s', 12)} />)}
      <ModBox m={tm('io')} x={lerp(T.io.x, HX + 160, header)} y={lerp(T.io.y, HYp + 40, header)} s={1 + 0.1 * lift * (1 - header)} c={C.teal} lit={lit4} o={S.ease('0.56s', 12) * (1 - header)} />
      {/* the header file */}
      {header > 0 ? <div style={{position: 'absolute', left: HX, top: HYp, width: 320, height: 300, opacity: header, transform: `translateX(${S.ease('5.36s', 16) * 60}px)`}}>
        <div style={{position: 'absolute', top: -30, left: 30, display: 'flex', gap: 6}}>{['V1', 'V2'].map((v, i) => <span key={v} style={{...txt(22, 700, C.bg, true), background: i === 0 ? mix(C.teal, C.gold, S.ease('3.44s', 10)) : C.teal, borderRadius: '8px 8px 0 0', padding: '3px 12px', boxShadow: i === 0 && S.on('3.44s') ? `0 0 18px ${rgba(C.gold, 0.7)}` : undefined}}>{v}</span>)}</div>
        <div style={{boxSizing: 'border-box', width: 320, height: 300, borderRadius: 12, background: '#16222a', border: `3px solid ${C.teal}`, padding: '18px 22px'}}>
          <div style={{...txt(26, 700, C.teal), marginBottom: 14}}>I/O mapping header</div>
          {[0, 1, 2, 3, 4, 5].map(k => <div key={k} style={{height: 12, width: [220, 260, 200, 240, 180, 230][k], borderRadius: 6, background: rgba(C.teal, k < 3 ? 0.6 : 0.3), marginBottom: 14}} />)}
        </div>
      </div> : null}
      {/* the old board, docked under it */}
      <Svg>
        {board > 0 ? <g opacity={board} transform={`translate(${S.ease('5.36s', 16) * 60} ${(1 - board) * 80})`}>
          <rect x={HX + 10} y={590} width={300} height={130} rx={14} fill="#2a2f3a" stroke={C.slate} strokeWidth={3} />
          {Array.from({length: 6}, (_, i) => <rect key={i} x={HX + 30 + i * 46} y={572} width={20} height={20} fill={C.copper} />)}
          {S.on('4.00s') ? Array.from({length: 3}, (_, i) => <line key={i} x1={HX + 40 + i * 46} y1={570} x2={HX + 40 + i * 46} y2={HYp + 300} stroke={rgba(C.copper, 0.6)} strokeWidth={2} strokeDasharray="4 4" />) : null}
        </g> : null}
        {/* cycle meter */}
        {S.on('7.20s') ? <g opacity={S.ease('7.20s', 12)}>
          <path d="M1580,420 A90,90 0 0 1 1760,420" fill="none" stroke={C.line} strokeWidth={14} />
          <line x1={1670} y1={420} x2={1590} y2={418} stroke={C.gold} strokeWidth={5} />
          <circle cx={1670} cy={420} r={8} fill={C.gold} />
        </g> : null}
      </Svg>
      <Lb at="7.20s" x={1670} y={436} s={36} c={C.gold} mono align="center" w={300}>0</Lb>
      <Lb at="7.20s" x={1670} y={484} s={26} c={C.text} align="center" w={300}>cycles at run time</Lb>
      <Lb at="5.36s" x={HX + 60} y={HYp - 74} s={26} c={C.dim}>a separate file</Lb>
      <In at="11.12s" x={HX + 70} y={735} w={300}><Pill c={C.slate} s={26}>old board</Pill></In>
      <Illus x={HX + 400} y={640} at="3.44s" />
      <In at="15.36s" x={100} y={840} w={300}><div style={{display: 'inline-block', padding: '6px 14px', borderRadius: 10, border: `2px solid ${C.slate}`, ...txt(22, 800, C.slate), letterSpacing: 2, textTransform: 'uppercase'}}>marketing</div></In>
      <In at="17.16s" x={760} y={840} w={300}><div style={{display: 'inline-block', padding: '6px 14px', borderRadius: 10, border: `2px solid ${C.lilac}`, ...txt(22, 700, C.lilac, true)}}>timer cabinet</div></In>
      <Lb at="15.36s" d={6} x={330} y={846} s={24} c={C.gold}>see the product</Lb>
      <Lb at="17.16s" d={6} x={980} y={846} s={24} c={C.gold}>how the timer works</Lb>
      <Lb at="21.32s" x={500} y={770} s={28} c={C.gold} align="center" w={700} it>why the final code is this small</Lb>
    </>
  );
};
