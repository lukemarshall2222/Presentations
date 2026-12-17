// Scenes for section 8: An I/O module (S8-1 … S8-3)
import React from 'react';
import {C, MONO, FONT, rgba, useS, In, H, Svg, Arrow} from '../kit';
import {Illus} from '../fx';
import {Lb, Pill, Draw, lerp, clamp01, mix, txt, Ok, No, CodeCard, Scope, sqWave, WOOD} from '../motifs';

// ---------------------------------------------------------------- S8-1: modules on their own windchests
const SCAT = [
  ['P1OUT |= BIT2;', 150, 250], ['P1DIR |= BIT2;', 1380, 236], ['GPIOA->ODR |= 1 << 2;', 560, 400],
  ['P1OUT &= ~BIT2;', 1260, 420], ['PORTB |= 0x4;', 230, 440],
];
/** A module box standing on a wood plinth (the windchest) with its own init line. Absolute, top-left x, y. */
const Module: React.FC<{x: number; y: number; w: number; name: string; init?: string; initO?: number; plinth?: boolean; o?: number; dy?: number; pdy?: number; ghost?: boolean}> =
  ({x, y, w, name, init, initO = 0, plinth = true, o = 1, dy = 0, pdy = 0, ghost}) => (
    <>
      <div style={{position: 'absolute', left: x, top: y - dy, width: w, height: 86, boxSizing: 'border-box', borderRadius: 12, opacity: o,
        border: `3px ${ghost ? 'dashed' : 'solid'} ${C.blue}`, background: rgba(C.blue, ghost ? 0.05 : 0.14), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(32, 800, C.blue)}}>{name}</div>
      {plinth ? (
        <div style={{position: 'absolute', left: x - 14, top: y + 96 - pdy, width: w + 28, height: 56, boxSizing: 'border-box', borderRadius: 8, opacity: o,
          border: `3px solid ${WOOD}`, background: rgba(WOOD, 0.22), display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <span style={{...txt(24, 700, C.teal, true), opacity: initO}}>{init}</span>
        </div>
      ) : null}
    </>
  );

export const F27: React.FC = () => {
  const S = useS();
  const gather = S.ease('4.00s', 20);
  const blk = S.lin('4.00s', 12, 12);
  const s3 = S.ease('s3', 24);
  // the I/O module block, centre top; it slides left at s3 to make room for the I/O map
  const BX = lerp(560, 140, s3), BW = 800, BY = 236;
  // main version (left): separate plinths
  const L = [160, 440, 720], MY = 600, MW = 220;
  const mainLift = S.ease('30.96s', 20) * 110, mainPl = S.ease('32.60s', 16) * 110;
  // ghost version (right): one shared plinth, init_all() beneath
  const G = [1080, 1320, 1560], GW = 200;
  const gIn = S.lin('21.84s', 14);
  const gLed = S.ease('26.96s', 20) * 110;
  const gDim = 1 - 0.55 * S.lin('s3', 16);
  const mDim = 1 - 0.45 * S.lin('s3', 16);
  const card = S.lin('35.12s', 12), bright = S.lin('41.52s', 10);
  return (
    <>
      <H color={C.teal} at="0.20s">Each module brings its own setup</H>
      {/* scattered register lines gather into one block */}
      {S.on('1.68s') && gather < 1 ? SCAT.map(([t, x, y]: any, k) => {
        const o = S.lin('1.68s', 10, k * 3) * (1 - gather);
        return (
          <div key={k} style={{position: 'absolute', left: lerp(x, BX + 200, gather), top: lerp(y, BY + 40, gather), opacity: o, display: 'flex', alignItems: 'center', gap: 12, padding: '6px 14px', borderRadius: 10, background: '#10141c', border: `2px solid ${rgba(C.slate, 0.4)}`}}>
            <div style={{width: 8, height: 34, borderRadius: 3, background: C.lilac}} />
            <span style={{...txt(26, 600, C.text, true)}}>{t}</span>
          </div>
        );
      }) : null}
      {S.on('4.00s', 12) ? (
        <div style={{position: 'absolute', left: BX, top: BY, width: BW, height: 160, boxSizing: 'border-box', opacity: blk * (1 - 0.3 * S.lin('s1', 16)), borderRadius: 16, border: `3px solid ${C.teal}`, background: rgba(C.teal, 0.12), padding: '14px 24px'}}>
          <div style={{...txt(34, 800, C.teal)}}>I/O module</div>
          <div style={{display: 'flex', gap: 18, marginTop: 18}}>
            {[['make output', '6.00s'], ['plain I/O', '7.00s'], ['set high / low', '10.00s']].map(([t, k]) => (
              <div key={t} style={{opacity: S.lin(k, 10), transform: `translateY(${(1 - S.ease(k, 14)) * 16}px)`}}><Pill c={C.teal} s={28}>{t}</Pill></div>
            ))}
          </div>
        </div>
      ) : null}
      {/* main version: each module on its own plinth */}
      {S.on('13.76s') ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: S.lin('13.76s', 12) * mDim}}>
          <Module x={L[0]} y={MY} w={MW} name="LED" init="init LED pin" initO={S.lin('16.72s', 10)} dy={mainLift} pdy={mainPl} />
          <Module x={L[1]} y={MY} w={MW} name="button" init="init button" initO={S.lin('20.64s', 10)} />
          <Module x={L[2]} y={MY} w={MW} name="display" o={0.4} ghost />
          {S.on('32.60s') ? <div style={{position: 'absolute', left: L[0] + MW + 22, top: MY - mainLift + 20, opacity: S.lin('32.60s', 8)}}><Ok s={44} /></div> : null}
        </div>
      ) : null}
      <Illus x={140} y={960} at="13.76s" t="illustration: each organ division stands on its own windchest" />
      {/* ghost version: one shared plinth, init_all() */}
      {S.on('21.84s') ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: gIn * gDim}}>
          {G.map((x, k) => <Module key={k} x={x} y={MY} w={GW} name={['LED', 'button', 'display'][k]} plinth={false} ghost dy={k === 0 ? gLed : 0} o={0.75} />)}
          <div style={{position: 'absolute', left: G[0] - 20, top: MY + 96, width: G[2] + GW - G[0] + 40, height: 40, boxSizing: 'border-box', borderRadius: 8, border: `3px dashed ${WOOD}`, background: rgba(WOOD, 0.12)}} />
          <div style={{position: 'absolute', left: 1290, top: MY + 196, width: 260, height: 56, boxSizing: 'border-box', borderRadius: 10, border: `3px solid ${C.teal}`, background: rgba(C.teal, 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(28, 700, C.teal, true)}}>init_all()</div>
          <Svg>
            {G.map((x, k) => {
              const cx = x + GW / 2;
              // the LED's wire dangles once its module has gone
              const top = k === 0 ? MY + 86 + 40 * clamp01(gLed / 110) : MY + 86;
              return <path key={k} d={`M1420,${MY + 196} L${cx},${top + 6}`} stroke={k === 0 && gLed > 0 ? rgba(C.red, 0.8) : C.teal} strokeWidth={4} fill="none" strokeDasharray={k === 0 && gLed > 0 ? '10 8' : undefined} />;
            })}
          </Svg>
          {S.on('29.92s') ? <div style={{position: 'absolute', left: 1566, top: MY + 198, opacity: S.lin('29.92s', 8)}}><No s={44} /></div> : null}
        </div>
      ) : null}
      <Lb at="21.84s" x={1060} y={MY - 70} s={26} c={C.dim} wt={700} out="26.96s">one big init</Lb>
      <In at="25.76s" x={1290} y={MY + 268} from="pop" out="29.92s"><Pill c={C.gold} s={26}>a few bytes saved</Pill></In>
      <Lb at="29.92s" d={8} x={1060} y={MY + 268} s={26} c={C.red} wt={700} out="s3">its setup stays behind</Lb>
      <Lb at="32.60s" x={160} y={MY + 170} s={26} c={C.green} wt={700} out="s3">setup comes along</Lb>
      {/* s3: the I/O map, laid out like a printed stop list */}
      {S.on('35.12s') ? (
        <div style={{position: 'absolute', left: 1080, top: 222 + (1 - S.ease('35.12s', 16)) * 30, width: 700, boxSizing: 'border-box', opacity: card, borderRadius: 14,
          background: mix('#141820', '#1d2230', bright), border: `${bright > 0 ? 3 : 2}px solid ${mix(rgba(C.teal, 0.6), C.gold, bright)}`, boxShadow: bright > 0 ? `0 0 40px ${rgba(C.gold, 0.35 * bright)}` : undefined, padding: '12px 26px'}}>
          <div style={{...txt(28, 800, C.teal), textAlign: 'center', letterSpacing: 3}}>I/O MAP</div>
          {[['LED', 'port 1 · pin 2'], ['button', 'port 1 · pin 3'], ['display', 'port 2 · pins 0–7']].map(([a, b]) => (
            <div key={a} style={{display: 'flex', alignItems: 'baseline', gap: 10, marginTop: 6}}>
              <span style={{...txt(26, 700, C.text)}}>{a}</span>
              <span style={{flex: 1, borderBottom: `2px dotted ${rgba(C.dim, 0.7)}`}} />
              <span style={{...txt(26, 600, C.lilac, true)}}>{b}</span>
            </div>
          ))}
        </div>
      ) : null}
      <Illus x={1080} y={186} at="35.12s" t="for example" />
      <In at="38.48s" x={1080} y={430} from="pop"><Pill c={C.teal} s={26}>all pins in one place, on purpose</Pill></In>
    </>
  );
};

// ---------------------------------------------------------------- S8-2: each call pushes its parameters
const COLS = [170, 1050], CW = 700, BAR_Y = 236;
const Gauge: React.FC<{x: number; y: number; name: string; v: number; lit: number; children?: React.ReactNode}> = ({x, y, name, v, lit, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 250, height: 220, boxSizing: 'border-box', borderRadius: 12, border: `${lit > 0 ? 3 : 2}px solid ${mix(C.slate, C.gold, lit)}`, background: rgba(C.slate, 0.1), boxShadow: lit > 0 ? `0 0 30px ${rgba(C.gold, 0.3 * lit)}` : undefined}}>
    <div style={{position: 'absolute', left: 18, top: 10, ...txt(30, 800, mix(C.slate, C.gold, lit))}}>{name}</div>
    {children}
    <div style={{position: 'absolute', left: 18, right: 18, bottom: 18, height: 30, borderRadius: 8, border: `2px solid ${rgba(C.slate, 0.7)}`, background: '#0e1218'}}>
      <div style={{width: `${100 * clamp01(v)}%`, height: '100%', borderRadius: 6, background: mix(C.slate, C.gold, lit)}} />
    </div>
  </div>
);
const Stack: React.FC<{x: number; yb: number; names: string[]; at: string}> = ({x, yb, names, at}) => {
  const S = useS();
  return (
    <>
      <div style={{position: 'absolute', left: x - 6, top: yb, width: 142, height: 6, borderRadius: 3, background: C.slate, opacity: S.lin(at, 10)}} />
      {names.map((n, k) => {
        const p = S.ease(at, 14, k * 7);
        if (p <= 0) return null;
        return (
          <div key={n} style={{position: 'absolute', left: x, top: yb - 52 * (k + 1) - (1 - p) * 120, width: 130, height: 46, boxSizing: 'border-box', opacity: Math.min(1, p * 2), borderRadius: 8, border: `2px solid ${C.blue}`, background: rgba(C.blue, 0.14), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(24, 700, C.blue, true)}}>{n}</div>
        );
      })}
      <div style={{position: 'absolute', left: x, top: yb + 12, width: 130, textAlign: 'center', opacity: S.lin(at, 10), ...txt(24, 700, C.dim)}}>stack</div>
    </>
  );
};

export const F28: React.FC = () => {
  const S = useS();
  const bars = S.lin('0.40s', 12);
  const lf = 0.3 * S.ease('8.08s', 20);
  const lr = 0.3 * S.ease('11.20s', 16) + 0.4 * S.ease('16.00s', 20);
  const rf = 0.62 * S.ease('23.76s', 20);
  const rr = 0.3 * S.ease('27.28s', 20);
  const flashLit = S.lin('32.08s', 8), ramLit = S.lin('33.04s', 8);
  const tog = S.ease('20.96s', 16);
  const beam = S.on('33.92s') ? 5 * (1 - S.ease('33.92s', 30)) : 0;
  const GY = 420;
  return (
    <>
      <H color={C.teal} at="0.20s">Two shapes for the interface</H>
      {COLS.map((x, k) => (
        <div key={k} style={{position: 'absolute', left: x, top: BAR_Y, width: CW, height: 130, boxSizing: 'border-box', opacity: bars, borderRadius: 16, border: `3px solid ${C.teal}`, background: rgba(C.teal, 0.1)}} />
      ))}
      {/* left: one function */}
      <Lb at="4.00s" x={COLS[0]} y={BAR_Y + 40} w={CW} s={32} c={C.teal} wt={700} mono center>IOWrite(port, pin, level)</Lb>
      {/* right: several functions, IOToggle drawn round the other two */}
      {S.on('20.96s') ? (
        <div style={{position: 'absolute', left: COLS[1] + 40, top: BAR_Y + 14, width: CW - 80, height: 102, boxSizing: 'border-box', opacity: tog, borderRadius: 14, border: `3px dashed ${C.teal}`}}>
          <div style={{position: 'absolute', left: 16, top: 30, ...txt(28, 700, C.teal, true)}}>IOToggle</div>
        </div>
      ) : null}
      <In at="18.64s" x={COLS[1] + 240} y={BAR_Y + 38} from="pop"><Pill c={C.teal} s={28} mono>IOSet</Pill></In>
      <In at="19.68s" x={COLS[1] + 420} y={BAR_Y + 38} from="pop"><Pill c={C.teal} s={28} mono>IOClear</Pill></In>
      {/* flash and RAM under each */}
      {S.on('0.40s') ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: bars}}>
          <Gauge x={COLS[0]} y={GY} name="flash" v={lf} lit={flashLit} />
          <Gauge x={COLS[0] + 280} y={GY} name="RAM" v={lr} lit={ramLit}>
            {S.on('14.80s') ? <div style={{position: 'absolute', left: 18, top: 70, opacity: S.lin('14.80s', 8), transform: `scale(${0.8 + 0.2 * S.ease('14.80s', 12)})`, transformOrigin: 'left center'}}><Pill c={C.blue} s={28} mono>state</Pill></div> : null}
          </Gauge>
          <Gauge x={COLS[1]} y={GY} name="flash" v={rf} lit={flashLit} />
          <Gauge x={COLS[1] + 280} y={GY} name="RAM" v={rr} lit={ramLit}>
            {S.on('26.16s') ? <div style={{position: 'absolute', left: 18, top: 72, opacity: S.lin('26.16s', 8), padding: '4px 14px', borderRadius: 10, border: `2px dashed ${rgba(C.dim, 0.8)}`, ...txt(26, 600, C.dim)}}>no state</div> : null}
          </Gauge>
        </div>
      ) : null}
      <Stack x={COLS[0] + 566} yb={GY + 214} names={['port', 'pin', 'level']} at="9.04s" />
      <Stack x={COLS[1] + 566} yb={GY + 214} names={['port', 'pin']} at="24.40s" />
      {/* a toggle and a set each cost the same cycles */}
      {[['IOToggle()', 0], ['IOSet()', 1]].map(([t, k]: any) => {
        const p = S.ease('29.44s', 22, k * 4);
        if (!S.on('29.44s')) return null;
        const y = 712 + k * 56;
        return (
          <div key={t} style={{position: 'absolute', left: COLS[1], top: y, opacity: S.lin('29.44s', 8), display: 'flex', alignItems: 'center', gap: 16}}>
            <span style={{width: 190, ...txt(26, 700, C.teal, true)}}>{t}</span>
            <div style={{width: 300 * p, height: 26, borderRadius: 6, background: C.gold}} />
          </div>
        );
      })}
      <Lb at="29.44s" x={COLS[1] + 530} y={738} s={26} c={C.gold} wt={700}>same cycles</Lb>
      {/* s4: the two sides level off */}
      {S.on('33.92s') ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: S.lin('33.92s', 10)}}>
          <Svg>
            <g transform={`rotate(${beam} 960 900)`}>
              <line x1={300} y1={900} x2={1620} y2={900} stroke={C.slate} strokeWidth={6} strokeLinecap="round" />
            </g>
            <path d="M960,904 L936,950 L984,950 Z" fill={rgba(C.slate, 0.3)} stroke={C.slate} strokeWidth={3} strokeLinejoin="round" />
          </Svg>
          <div style={{position: 'absolute', left: 300, top: 920, ...txt(28, 700, C.text)}}>less flash · more RAM</div>
          <div style={{position: 'absolute', right: 300, top: 920, ...txt(28, 700, C.text)}}>more flash · less RAM</div>
        </div>
      ) : null}
      {/* a hinge at the right bar's joint */}
      {S.on('42.56s') ? (
        <div style={{position: 'absolute', left: COLS[1] + CW - 26, top: BAR_Y + 44, opacity: S.lin('42.56s', 8)}}>
          <svg width={52} height={44}><rect x={6} y={4} width={40} height={36} rx={6} fill={C.bg} stroke={C.gold} strokeWidth={4} /><line x1={26} y1={4} x2={26} y2={40} stroke={C.gold} strokeWidth={4} /><circle cx={26} cy={22} r={5} fill={C.gold} /></svg>
        </div>
      ) : null}
      <Lb at="42.56s" x={COLS[1]} y={BAR_Y + 140} w={CW} s={26} c={C.gold} wt={700} right>room to optimize later</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S8-3: the gutter with no lilac left
export const LOOP = [
  {t: 'void main(void){', g: 'b'},
  {t: '    IOSetDir(LED_PORT, LED_PIN, OUTPUT);', g: 't'},
  {t: '    while (1) { // spin forever', g: 'b'},
  {t: '        IOToggle(LED_PORT, LED_PIN);', g: 't'},
  {t: '        DelayMs(DELAY_TIME);', g: 't'},
  {t: '    }', g: 'b'},
  {t: '}', g: 'b'},
] as const;
const GHOST = ['void main(void){', '    P1DIR |= BIT2;', '    while (1) {', '        P1OUT ^= BIT2;', '        DelayMs(DELAY_TIME);', '    }', '}'];
const LH = 28 * 1.45;

/** The architecture boxes, positioned by the caller. */
export const ABox: React.FC<{x: number; y: number; w: number; h: number; c: string; t: string; o?: number; s?: number; mono?: boolean; dash?: boolean}> = ({x, y, w, h, c, t, o = 1, s = 30, mono, dash}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', opacity: o, borderRadius: 12, border: `3px ${dash ? 'dashed' : 'solid'} ${c}`, background: mix(C.bg, c, 0.16),
    display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(s, 800, c, mono)}}>{t}</div>
);
/** The I/O mapping card with its V1 and V2 tabs. */
export const MapCard: React.FC<{x: number; y: number; o?: number}> = ({x, y, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 210, height: 120, opacity: o}}>
    <div style={{position: 'absolute', left: 14, top: 0, display: 'flex', gap: 8}}>
      {['V1', 'V2'].map(t => <div key={t} style={{padding: '0 12px', height: 34, borderRadius: '8px 8px 0 0', border: `2px solid ${C.teal}`, borderBottom: 'none', background: rgba(C.teal, 0.14), ...txt(24, 700, C.teal, true), lineHeight: '34px'}}>{t}</div>)}
    </div>
    <div style={{position: 'absolute', left: 0, top: 34, width: 210, height: 86, boxSizing: 'border-box', borderRadius: 10, border: `3px solid ${C.teal}`, background: mix(C.bg, C.teal, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', ...txt(26, 800, C.teal), lineHeight: 1.1}}>I/O<br />mapping</div>
  </div>
);

export const F29: React.FC = () => {
  const S = useS();
  const CX = 140, CY = 236, CWd = 780;
  const ly = (i: number) => CY + 2 + 16 + i * LH;
  const hl = (k: string, until?: string) => S.lin(k, 6) * (until ? 1 - S.lin(until, 8) : 1);
  const lines = LOOP.map((l, i) => ({...l, hl: i === 1 ? hl('4.28s', '7.20s') : i === 3 ? hl('7.20s', '8.40s') : i === 4 ? hl('8.40s', '10.64s') : 0}));
  const loopP = S.ease('10.64s', 20);
  // the register-level ghost
  const GX = 1000, GYy = 236;
  const gIn = S.lin('11.92s', 10), drop = S.ease('14.00s', 22), gOut = S.lin('14.00s', 14, 14);
  // architecture
  const AX = 1400;
  const lift = S.ease('26.96s', 20) * 150;
  const hand = S.ease('28.24s', 18);
  const map = S.ease('30.88s', 18);
  const feed = S.lin('33.52s', 14);
  const MAINY = 520 - lift;
  return (
    <>
      <H color={C.blue} at="0.20s">The main loop, and the architecture</H>
      <CodeCard x={CX} y={CY} w={CWd} s={28} at="0.80s" lines={lines as any} />
      <Svg>
        <Draw d={`M250,${ly(5) + LH / 2} L860,${ly(5) + LH / 2} Q884,${ly(5) + LH / 2} 884,${ly(5) + LH / 2 - 24} L884,${ly(2) + LH / 2 + 24} Q884,${ly(2) + LH / 2} 860,${ly(2) + LH / 2} L730,${ly(2) + LH / 2}`} p={loopP} c={C.gold} w={4} len={1600} />
        {loopP > 0.95 ? <path d={`M730,${ly(2) + LH / 2} l16,-10 l0,20 Z`} fill={C.gold} /> : null}
      </Svg>
      {/* the ghost of a register-level main, its lilac marks dropping out */}
      {S.on('11.92s') && gOut < 1 ? (
        <div style={{position: 'absolute', left: GX, top: GYy, width: 560, opacity: gIn * (1 - gOut) * 0.55, boxSizing: 'border-box', borderRadius: 16, border: `2px dashed ${rgba(C.slate, 0.6)}`, background: rgba('#10141c', 0.7), padding: '16px 0'}}>
          {GHOST.map((t, i) => (
            <div key={i} style={{display: 'flex', height: LH, alignItems: 'stretch'}}>
              <div style={{width: 8, marginLeft: 12, marginRight: 16.8, borderRadius: 3, background: i === 0 || i === 2 || i === 5 || i === 6 ? C.blue : i === 4 ? C.teal : 'transparent'}} />
              <div style={{...txt(28, 600, C.text, true), lineHeight: `${LH}px`, whiteSpace: 'pre'}}>{t}</div>
            </div>
          ))}
        </div>
      ) : null}
      {S.on('11.92s') ? [1, 3].map((i, k) => (
        <div key={i} style={{position: 'absolute', left: GX + 14, top: GYy + 2 + 16 + i * LH + drop * (420 + k * 40), width: 8, height: LH, borderRadius: 3, background: C.lilac, opacity: gIn * (1 - S.lin('14.00s', 10, 14 + k * 3))}} />
      )) : null}
      {gOut < 1 ? <div style={{opacity: 1 - gOut}}><Illus x={GX} y={GYy - 36} at="11.92s" t="for example" /></div> : null}
      <In at="16.40s" x={CX} y={CY + 340} from="pop"><Pill c={C.blue} s={28}>no registers in main</Pill></In>
      {/* s2: the scope */}
      <Scope x={CX} y={650} w={CWd} h={240} at="17.76s">
        {S.on('17.76s') ? <Draw d={sqWave(30, 750, 360, 70, 170)} p={S.lin('17.76s', 24)} c={C.gold} w={5} len={2400} /> : null}
        {S.on('18.80s') ? [0, 1, 2, 3].map(k => <text key={k} x={30 + 90 + k * 180} y={k % 2 ? 210 : 56} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={24} fontWeight={600} opacity={S.lin('18.80s', 8, k * 4)}>DELAY_TIME</text>) : null}
      </Scope>
      {/* s3: architecture (a), then s4: (b) */}
      {S.on('22.72s') ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: S.lin('22.72s', 12)}}>
          <ABox x={AX - 160} y={MAINY} w={320} h={90} c={C.blue} t="Main" />
          <ABox x={AX - 230} y={610} w={460} h={70} c={C.teal} t="Processor HAL" s={28} />
          <ABox x={AX - 230} y={690} w={460} h={100} c={C.slate} t="chip" s={28} />
        </div>
      ) : null}
      {S.on('28.24s') ? <ABox x={AX - 230 + (1 - hand) * 260} y={500} w={460} h={80} c={C.teal} t="I/O pin handler" s={28} o={hand} /> : null}
      <Svg>
        {hand > 0 ? <line x1={AX} y1={580} x2={AX} y2={610} stroke={C.teal} strokeWidth={5} opacity={hand} /> : null}
        {hand > 0 ? <line x1={AX} y1={MAINY + 90} x2={AX} y2={500} stroke={C.blue} strokeWidth={5} opacity={hand} /> : null}
        {feed > 0 ? <Draw d={`M1170,${MAINY + 62} L${AX - 160},${MAINY + 62}`} p={feed} c={C.teal} w={4} dash="4 9" /> : null}
      </Svg>
      {S.on('30.88s') ? <MapCard x={960 - (1 - map) * 80} y={MAINY - 6} o={map} /> : null}
      <Lb at="22.72s" x={AX - 160} y={466} w={320} s={30} c={C.dim} wt={800} center out="26.96s">(a)</Lb>
      <Lb at="26.96s" x={AX - 160} y={318} w={320} s={30} c={C.dim} wt={800} center>(b)</Lb>
      {/* s5: one-word jobs */}
      {[['logic', MAINY + 26, C.blue], ['pins', 520, C.teal], ['registers', 618, C.teal]].map(([t, y, c]: any, k) => (
        <Lb key={t} at="35.92s" d={k * 4} x={AX + 250} y={y} s={26} c={c} wt={700}>{t}</Lb>
      ))}
      <Lb at="35.92s" d={12} x={960} y={MAINY + 126} w={210} s={26} c={C.teal} wt={700} center>board</Lb>
      <Lb at="37.76s" x={1030} y={830} w={780} s={32} c={C.text} wt={700} center>more boxes, clearer jobs</Lb>
    </>
  );
};
