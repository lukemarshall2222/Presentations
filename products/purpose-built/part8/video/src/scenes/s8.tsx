// Scenes for section 8: Dependency injection (S8-1, S8-2, S8-3)
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, H, Svg, Arrow} from '../kit';
import {Illus} from '../fx';
import {Lb, Pill, Tx, Draw, BoardPic, Led, CodeCard, LED_C, lerp, clamp01, mix, bump} from '../motifs';

const COLS = [LED_C.blue, LED_C.red, LED_C.yellow];
const NAMES = ['blue', 'red', 'yellow'];

const Box: React.FC<{c: string; s?: number; dashed?: boolean; children?: React.ReactNode; style?: React.CSSProperties}> = ({c, s = 30, dashed, children, style}) => (
  <div style={{boxSizing: 'border-box', width: '100%', height: '100%', borderRadius: 16, border: `3px ${dashed ? 'dashed' : 'solid'} ${c}`, background: dashed ? 'transparent' : '#1b2130', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: s, fontWeight: 700, color: C.text, ...style}}>{children}</div>
);

// ---------------------------------------------------------------- S8-1: dependency injection
export const F23: React.FC = () => {
  const S = useS();
  const LM = {x: 100, y: 420, w: 420, h: 120};
  const SOCK = {x: 160, y: 548, w: 300, h: 110};
  const off = S.on('12.64s') ? S.ease('12.64s', 22) : 0;
  const CARD = (i: number) => ({x: 800 + i * 340, y: 340, w: 300, h: 110});
  // which card is in the socket, and its travel
  const seat = (i: number, k: string, out?: string) => {
    let p = S.on(k) ? S.ease(k, 20) : 0;
    if (out && S.on(out)) p = 1 - S.ease(out, 14);
    return p;
  };
  const pBlue = seat(0, '32.08s', '34.48s');
  const pRed = S.on('34.48s') ? S.ease('34.48s', 20, 12) : 0;
  const pos = (i: number, p: number) => ({x: lerp(CARD(i).x, SOCK.x, p), y: lerp(CARD(i).y, SOCK.y, p)});
  const BX = 1330, BY = 630, BS = 0.85;
  const ledP = (i: number) => ({x: BX + 360 * BS, y: BY + (70 + i * 70 - 4) * BS});
  const blink = (k: string) => S.on(k) ? (Math.floor((S.f - S.at(k)) / 14) % 2 === 0 ? 1 : 0.1) : 0;
  const ledLit = [pBlue >= 1 && !S.on('34.48s') ? 1 : 0, S.on('37.04s') ? blink('37.04s') : pRed >= 1 ? 1 : 0, 0];
  const tap = S.on('33.68s') ? bump(S.lin('33.68s', 10)) : 0;
  return (
    <>
      <H color={C.teal} at="0.72s">Dependency injection</H>
      {/* the LED module, its welded pin, then its socket */}
      <In at="5.00s" x={LM.x} y={LM.y} w={LM.w} h={LM.h}><Box c={C.blue} s={36}>LED</Box></In>
      {S.on('5.00s') ? (
        <div style={{position: 'absolute', left: SOCK.x + off * 40, top: SOCK.y + off * 300, width: SOCK.w, height: SOCK.h, opacity: (S.ease('5.00s', 12, 6)) * (1 - off), transform: `rotate(${off * 20}deg)`}}>
          <Box c={C.teal} s={32} style={{fontFamily: MONO}}>IO1_2</Box>
        </div>
      ) : null}
      <Svg>
        {S.on('5.00s') && !S.on('12.64s') ? <line x1={SOCK.x - 20} y1={SOCK.y - 4} x2={SOCK.x + SOCK.w + 20} y2={SOCK.y - 4} stroke={C.gold} strokeWidth={4} strokeDasharray="4 4" opacity={S.ease('5.00s', 10, 10)} /> : null}
        {S.on('18.03s') ? <Arrow x1={40} y1={SOCK.y + SOCK.h / 2} x2={SOCK.x - 10} y2={SOCK.y + SOCK.h / 2} at="18.03s" color={C.teal} w={4} /> : null}
        {S.on('28.76s') ? <Arrow x1={LM.x + LM.w - 60} y1={LM.y + LM.h - 10} x2={LM.x + LM.w - 60} y2={SOCK.y + 20} at="28.76s" color={C.blue} w={5} /> : null}
      </Svg>
      <Lb at="10.00s" out="12.64s" x={100} y={700} s={28} c={C.red}>change the pin ⇒ change or recompile this code</Lb>
      {S.on('15.04s') ? <In at="15.04s" x={SOCK.x} y={SOCK.y} w={SOCK.w} h={SOCK.h} from="fade"><Box c={C.teal} dashed s={26}><span style={{color: C.teal}}>I/O handler</span></Box></In> : null}
      <Lb at="18.03s" x={40} y={SOCK.y + SOCK.h + 14} s={24} c={C.teal} wt={600} it>given at init</Lb>
      <Lb at="28.76s" x={LM.x + LM.w - 20} y={LM.y + LM.h + 20} s={24} c={C.blue} wt={600} it>calls the one it was given</Lb>
      {/* the dependencies */}
      {S.on('20.88s') ? <In at="20.88s" x={770} y={270} w={1050} h={210} from="fade"><div style={{boxSizing: 'border-box', height: '100%', borderRadius: 20, border: `2px dashed ${rgba(C.teal, 0.6)}`}} /></In> : null}
      {[0, 1, 2].map(i => {
        const p = i === 0 ? pBlue : i === 1 ? pRed : 0;
        const q = pos(i, p);
        if (!S.on('20.88s', i * 4)) return null;
        return (
          <div key={i} style={{position: 'absolute', left: q.x, top: q.y, width: 300, height: 110, opacity: S.ease('20.88s', 10, i * 4), zIndex: p > 0 ? 5 : 1}}>
            <div style={{boxSizing: 'border-box', height: '100%', borderRadius: 14, border: `3px solid ${C.teal}`, background: '#16302d', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.text}}>
              <span><span style={{color: COLS[i]}}>{NAMES[i]}</span> pin handler</span>
              {S.on('24.04s') ? <span style={{fontFamily: FONT, fontSize: 22, color: C.dim, marginTop: 4, opacity: S.ease('24.04s', 10)}}>its pin → drive</span> : null}
            </div>
          </div>
        );
      })}
      {/* what the handlers stand on, and the board */}
      <In at="24.04s" d={6} x={800} y={600} w={220} h={70}><Box c={C.teal} s={26}>I/O mapping</Box></In>
      <In at="24.04s" d={8} x={1040} y={600} w={230} h={70}><Box c={C.teal} s={26}>Processor HAL</Box></In>
      <In at="24.04s" d={10} x={800} y={690} w={470} h={60}><Box c={C.slate} s={24} style={{background: rgba(C.slate, 0.15)}}>processor</Box></In>
      <Svg>
        <BoardPic x={BX} y={BY} s={BS} leds={COLS.map((c, i) => ({c, lit: ledLit[i]}))} show={[1, 1, 1]} down={tap} o={S.ease('20.88s', 12)} />
        {S.on('21.92s') ? [0, 1, 2].map(i => <path key={i} d={`M${CARD(i).x + 150},${CARD(i).y + 110} C${CARD(i).x + 150},${560} ${ledP(i).x - 60},${ledP(i).y} ${ledP(i).x - 22},${ledP(i).y}`} fill="none" stroke={rgba(COLS[i], 0.55)} strokeWidth={2.5} strokeDasharray="6 6" opacity={S.ease('21.92s', 10, i * 3) * (i === 0 ? 1 - pBlue : i === 1 ? 1 - pRed : 1)} />) : null}
        {S.on('32.08s') ? <path d={`M250,330 C320,300 700,300 ${CARD(0).x + 40},${CARD(0).y}`} fill="none" stroke={C.blue} strokeWidth={3} strokeDasharray="10 8" opacity={S.ease('32.08s', 8) * (1 - S.lin('32.08s', 10, 26))} /> : null}
        {S.on('34.48s') ? <path d={`M250,330 C340,250 900,250 ${CARD(1).x + 40},${CARD(1).y}`} fill="none" stroke={C.blue} strokeWidth={3} strokeDasharray="10 8" opacity={S.ease('34.48s', 8) * (1 - S.lin('34.48s', 10, 38))} /> : null}
      </Svg>
      <Lb at="20.88s" x={790} y={280} s={24} c={C.teal} wt={700} style={{background: C.bg, padding: '0 8px'}}>LED dependencies</Lb>
      <In at="30.56s" x={100} y={270} w={240} h={90} from="pop"><Box c={C.blue} s={32}>Main</Box></In>
      <Lb at="39.20s" x={100} y={900} s={36} c={C.teal} wt={800}>chosen at runtime</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S8-2: the car and the engine
export const F24: React.FC = () => {
  const S = useS();
  const drive = S.on('12.08s') ? S.ease('12.08s', 40) : 0;
  const CX = 760 + drive * 600, CY = 620;
  const bayPulse = S.on('1.44s') ? bump(S.lin('1.44s', 24)) : 0;
  const hoistIn = S.on('6.08s') ? S.ease('6.08s', 14) : 0;
  const HX = lerp(1900, 900, hoistIn);
  const lower = S.on('6.56s') ? S.ease('6.56s', 40) : 0;
  const installed = lower >= 1;
  const ghost = S.on('9.28s') ? S.ease('9.28s', 12) : 0;
  const both = S.on('11.04s') ? bump(S.lin('11.04s', 20)) : 0;
  const hoistOut = S.on('12.08s') ? S.ease('12.08s', 20) : 0;
  const bay = {x: CX - 250, y: CY - 70, w: 150, h: 90};
  const Engine: React.FC<{x: number; y: number; t: string; o?: number; dash?: boolean}> = ({x, y, t, o = 1, dash}) => (
    <g opacity={o}>
      <rect x={x} y={y} width={140} height={80} rx={10} fill={dash ? 'transparent' : rgba(C.teal, 0.25)} stroke={C.teal} strokeWidth={3} strokeDasharray={dash ? '8 6' : undefined} />
      <text x={x + 70} y={y + 50} fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={24} textAnchor="middle">{t}</text>
    </g>
  );
  const engX = lerp(HX - 70, bay.x + 5, clamp01(lower * 1.5)), engY = lerp(300, bay.y + 5, clamp01(lower * 1.5 - 0.5));
  return (
    <>
      <H color={C.blue} at="0.20s">The car and the engine</H>
      <Svg>
        {/* overhead rail and the hoist */}
        {hoistIn > 0 ? (
          <g opacity={hoistIn * (1 - hoistOut)}>
            <line x1={500} y1={250} x2={1820} y2={250} stroke={C.slate} strokeWidth={6} />
            <rect x={HX - 60} y={236} width={120} height={40} rx={6} fill={rgba(C.slate, 0.3)} stroke={C.slate} strokeWidth={3} />
            <line x1={HX} y1={276} x2={HX} y2={!installed ? engY : 290} stroke={C.slate} strokeWidth={3} />
            <rect x={HX + 120} y={290} width={180} height={190} rx={8} fill="none" stroke={rgba(C.slate, 0.6)} strokeWidth={3} />
            <line x1={HX + 120} y1={276} x2={HX + 210} y2={250} stroke={C.slate} strokeWidth={3} />
            <Engine x={HX + 140} y={380} t="20 hp" />
            {!S.on('6.56s') ? <Engine x={HX + 140} y={296} t="800 hp" /> : null}
          </g>
        ) : null}
        {S.on('6.56s') && !installed ? <Engine x={engX} y={engY} t="800 hp" /> : null}
        {/* speed lines */}
        {drive > 0 ? [0, 1, 2].map(i => <line key={i} x1={CX - 360 - i * 30} y1={CY - 40 + i * 40} x2={CX - 460 - i * 50} y2={CY - 40 + i * 40} stroke={C.dim} strokeWidth={4} strokeLinecap="round" opacity={bump(drive)} />) : null}
        {/* the car */}
        <g opacity={S.ease('0.56s', 12)}>
          <path d={`M${CX - 320},${CY + 60} L${CX - 320},${CY - 40} L${CX - 260},${CY - 90} L${CX - 60},${CY - 100} L${CX + 40},${CY - 180} L${CX + 220},${CY - 180} L${CX + 300},${CY - 90} L${CX + 340},${CY - 70} L${CX + 340},${CY + 60} Z`} fill={rgba(C.blue, 0.08)} stroke={C.blue} strokeWidth={5} strokeLinejoin="round" />
          <circle cx={CX - 190} cy={CY + 70} r={50} fill={C.bg} stroke={C.blue} strokeWidth={5} />
          <circle cx={CX + 210} cy={CY + 70} r={50} fill={C.bg} stroke={C.blue} strokeWidth={5} />
          <rect x={bay.x} y={bay.y} width={bay.w} height={bay.h} rx={10} fill={rgba(C.teal, 0.12 * bayPulse)} stroke={mix(C.dim, C.teal, bayPulse)} strokeWidth={3} strokeDasharray="10 8" />
        </g>
        {installed ? <Engine x={bay.x + 5} y={bay.y + 5} t="800 hp" o={1 - 0.8 * ghost * (S.on('11.04s') ? 1 - S.ease('11.04s', 10) : 1)} /> : null}
        {ghost > 0 && !S.on('12.08s') ? <Engine x={bay.x + 5 + 30 * (1 - ghost)} y={bay.y + 5} t="20 hp" o={0.55 * ghost * (S.on('11.04s') ? 1 - S.ease('11.04s', 10) : 1)} dash /> : null}
        {both > 0 ? <rect x={bay.x - 8} y={bay.y - 8} width={bay.w + 16} height={bay.h + 16} rx={14} fill="none" stroke={C.green} strokeWidth={4} opacity={both} /> : null}
      </Svg>
      <Illus x={100} y={260} t="illustration" at="0.56s" />
      <Lb at="4.64s" out="6.08s" x={CX - 320} y={CY + 140} s={26} c={C.dim} wt={600} it>needs an engine, doesn't choose one</Lb>
      <Lb at="11.04s" out="12.08s" x={bay.x - 30} y={bay.y - 60} s={26} c={C.green}>either fits</Lb>
      {/* the mapping */}
      <In at="15.04s" x={100} y={830}><Pill c={C.blue} s={30}>car = LED code</Pill></In>
      <In at="17.44s" x={520} y={830}><Pill c={C.teal} s={30}>engine = I/O pin handler</Pill></In>
      <In at="19.04s" x={1060} y={830}><Pill c={C.blue} s={30}>manufacturer = main</Pill></In>
      <Lb at="21.12s" x={100} y={920} s={30} c={C.text}>installed at runtime</Lb>
      <Lb at="23.20s" x={520} y={920} s={30} c={C.dim}>not hard-coded at compile time</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S8-3: what it costs
const SKETCH = ['typedef void (*IOHandler)(void);   // a pin handler', '', 'static IOHandler ledPin;   // set at init', 'void LEDInit(IOHandler handler) { ledPin = handler; }', 'void LEDBlink(void)             { ledPin(); }', '', '// in main, on each release:', 'LEDInit(ToggleRedPin);'];
export const F25: React.FC = () => {
  const S = useS();
  const lit = (i: number) => {
    const ks: [string, number][] = [['3.44s', 0], ['7.80s', 3], ['10.00s', 4], ['15.52s', 7], ['18.16s', -1]];
    let cur = -1;
    ks.forEach(([k, l]) => { if (S.on(k)) cur = l; });
    return cur === i ? 1 : 0;
  };
  const gutter = (i: number) => i === 0 ? C.teal : i === 2 ? C.lilac : C.blue;
  const CELL = {x: 1100, y: 290, w: 200, h: 84};
  const F1 = {x: 1440, y: 270, w: 300, h: 84}, F2 = {x: 1440, y: 430, w: 300, h: 84};
  const swing = S.on('15.52s') ? S.ease('15.52s', 16) : 0;
  const tx = lerp(F1.x - 6, F2.x - 6, swing), ty = lerp(F1.y + F1.h / 2, F2.y + F2.h / 2, swing);
  const pulse1 = S.on('10.00s') && !S.on('10.00s', 18) ? S.lin('10.00s', 18) : -1;
  const pulse2 = S.on('17.04s') && !S.on('17.04s', 18) ? S.lin('17.04s', 18) : -1;
  const sx = CELL.x + CELL.w + 6, sy = CELL.y + CELL.h / 2;
  const screen = S.on('12.08s') ? S.ease('12.08s', 16) : 0;
  const obj = S.on('21.28s') ? bump(S.lin('21.28s', 40)) : 0;
  const hop = S.on('31.40s') ? bump(S.lin('31.40s', 30)) : 0;
  return (
    <>
      <H color={C.teal} at="0.20s">What it costs</H>
      <CodeCard at="0.40s" x={60} y={240} w={1000} s={25} title={<>a minimal sketch in C <span style={{fontStyle: 'italic'}}>(not from a listing)</span></>} lines={SKETCH.map((t, i) => ({t, g: gutter(i)}))} lit={lit} hc={C.teal} />
      <In at="6.40s" x={CELL.x} y={CELL.y} w={CELL.w} h={CELL.h} from="pop">
        <div style={{boxSizing: 'border-box', height: '100%', borderRadius: 14, border: `3px solid ${C.lilac}`, background: rgba(C.lilac, 0.14), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text}}>ledPin</div>
      </In>
      <In at="6.40s" d={4} x={F1.x} y={F1.y} w={F1.w} h={F1.h} from="pop"><div style={{boxSizing: 'border-box', height: '100%', borderRadius: 14, border: `3px solid ${C.teal}`, background: '#16302d', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.text}}>ToggleBluePin</div></In>
      <In at="15.52s" x={F2.x} y={F2.y} w={F2.w} h={F2.h} from="pop"><div style={{boxSizing: 'border-box', height: '100%', borderRadius: 14, border: `3px solid ${C.teal}`, background: '#16302d', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.text}}>ToggleRedPin</div></In>
      <Svg>
        {S.on('6.40s') && obj < 0.5 ? (
          <g opacity={S.ease('6.40s', 10, 6) * (1 - obj * 2)}>
            <line x1={sx} y1={sy} x2={tx - 18} y2={ty} stroke={hop > 0 ? mix(C.teal, C.gold, hop) : C.teal} strokeWidth={5 + 4 * hop} />
            <polygon points={`0,0 -22,-11 -22,11`} fill={hop > 0 ? mix(C.teal, C.gold, hop) : C.teal} transform={`translate(${tx},${ty}) rotate(${Math.atan2(ty - sy, tx - sx) * 180 / Math.PI})`} />
            <circle cx={sx} cy={sy} r={8} fill={C.teal} />
          </g>
        ) : null}
        {pulse1 >= 0 ? <circle cx={lerp(sx, F1.x, pulse1)} cy={lerp(sy, F1.y + F1.h / 2, pulse1)} r={12} fill={C.text} /> : null}
        {pulse2 >= 0 ? <circle cx={lerp(sx, F2.x, pulse2)} cy={lerp(sy, F2.y + F2.h / 2, pulse2)} r={12} fill={C.text} /> : null}
        <g opacity={S.ease('6.40s', 10, 6)}>
          <Led x={1800} y={F1.y + 46} c={LED_C.blue} r={22} lit={S.on('10.00s', 16) && !S.on('15.52s') ? 1 : 0} />
          <Led x={1800} y={F2.y + 46} c={LED_C.red} r={22} lit={S.on('17.04s', 16) ? 1 : 0} />
        </g>
        {/* the LED code's view: a screen over the function boxes */}
        {screen > 0 && !S.on('15.52s', 10) ? <rect x={1400} y={250} width={(1840 - 1400) * screen} height={290} rx={12} fill="#2a2f3a" opacity={0.85 * (1 - S.lin('15.52s', 10))} /> : null}
      </Svg>
      {screen > 0 ? <Lb at="12.08s" out="15.52s" x={1100} y={560} s={24} c={C.dim} wt={600} it>the LED code sees only the arrow's tail</Lb> : null}
      {obj > 0 ? (
        <div style={{position: 'absolute', left: lerp(1440, CELL.x + CELL.w + 20, clamp01(obj * 2)), top: CELL.y + 10, opacity: clamp01(obj * 2)}}><Pill c={C.blue} s={24}>handler object</Pill></div>
      ) : null}
      <Lb at="18.60s" x={60} y={600} s={28} c={C.text} wt={600}>in an object-oriented language: a new handler object on each press</Lb>
      {/* the cost: RAM */}
      <Svg>
        {S.on('26.88s') ? (
          <g opacity={S.ease('26.88s', 10)}>
            <text x={60} y={720} fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={26}>RAM</text>
            {Array.from({length: 14}, (_, i) => <rect key={i} x={140 + i * 64} y={690} width={56} height={44} rx={6} fill={i < 5 ? rgba(C.slate, 0.25) : i < 7 ? rgba(C.lilac, 0.65) : i === 7 && S.on('33.44s') ? rgba(C.lilac, 0.65) : 'transparent'} stroke={i >= 5 && i < 8 ? C.lilac : C.line} strokeWidth={2} />)}
          </g>
        ) : null}
      </Svg>
      {S.on('25.84s') ? (
        <>
          <In at="25.84s" x={1100} y={640} w={220} h={70}><div style={{boxSizing: 'border-box', height: '100%', borderRadius: 12, border: `3px solid ${C.lilac}`, background: rgba(C.lilac, 0.14), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.text}}>ledPin</div></In>
          <In at="25.84s" d={4} x={1340} y={640} w={240} h={70}><div style={{boxSizing: 'border-box', height: '100%', borderRadius: 12, border: `3px solid ${C.lilac}`, background: rgba(C.lilac, 0.14), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.text}}>handler's pin</div></In>
          <Lb at="25.84s" d={8} x={1100} y={720} s={24} c={C.lilac} wt={600} it>set at init</Lb>
        </>
      ) : null}
      {S.on('33.44s') ? <In at="33.44s" x={1600} y={640} w={240} h={70}><div style={{boxSizing: 'border-box', height: '100%', borderRadius: 12, border: `3px solid ${C.lilac}`, background: rgba(C.lilac, 0.14), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.text}}>current LED</div></In> : null}
      <Lb at="27.84s" x={60} y={780} s={30} c={C.gold}>these are variables too: RAM, and a little clutter</Lb>
      <Lb at="31.40s" x={1100} y={780} s={26} c={C.gold} wt={600}>one extra hop: indirection</Lb>
      <Lb at="34.96s" x={60} y={880} s={38} c={C.text} wt={800}>the same trade, made on purpose</Lb>
    </>
  );
};
