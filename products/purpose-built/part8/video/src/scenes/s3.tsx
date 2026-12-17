// Scenes for section 3: Polling, or an interrupt (S3-1, S3-2, S3-3)
import React from 'react';
import {lightTrail} from '@remotion/effects/light-trail';
import {C, FONT, MONO, rgba, useS, In, H, Svg, Arrow} from '../kit';
import {Fx, Illus} from '../fx';
import {Lb, Pill, Tx, Draw, BoardPic, Ball, Flipper, Insert, CodeCard, PushBtn, Led, LED_C, CHROME, lerp, clamp01, mix, bump} from '../motifs';

const LOOP1 = ['main:', '  initialize LED', '  initialize button', '  loop:', '    if button pressed, turn LED off', '    else toggle LED', '    do nothing for a period of time', '  repeat'];
const LOOP2 = ['loop:', '  if button pressed, turn LED off', '  else', '    if enough time has passed,', '      toggle LED', '      clear how much time has passed', 'repeat'];
const LOOP3 = ['loop:', '  if button not pressed, toggle LED', '  do nothing for a period of time', 'repeat'];
const asLines = (a: string[]) => a.map(t => ({t}));

// ---------------------------------------------------------------- S3-1: poll once a lap
export const F07: React.FC = () => {
  const S = useS();
  const litKey = (i: number) => {
    const k = i === 4 ? '7.92s' : i === 5 ? '11.04s' : i === 6 ? '12.16s' : null;
    if (!k || !S.on(k)) return 0;
    const next = i === 4 ? '11.04s' : i === 5 ? '12.16s' : 's1';
    return 1 - S.lin(next, 8);
  };
  const anyLit = S.on('7.92s') && !S.on('s1', 8) ? 1 : 0;
  // the timeline
  const X0 = 250, LAP = 130, TY = 720, RH = 90;
  const lapX = (k: number) => X0 + k * LAP;
  const tl = S.ease('s1', 16);
  const checksLit = S.on('15.04s') ? S.ease('15.04s', 10) : 0;
  const pressX = lapX(2) + 22;
  const ledEnd = S.on('20.16s') ? lapX(5) + 20 : S.on('18.64s') ? lapX(3) : pressX;
  const ledSeg = (a: number, b: number, on: boolean) => {
    const e = Math.min(b, ledEnd);
    if (e <= a) return null;
    return on ? <rect key={a} x={a} y={TY + 2 * RH - 22} width={e - a} height={36} rx={6} fill={rgba(LED_C.red, 0.75)} /> : <line key={a} x1={a} y1={TY + 2 * RH + 10} x2={e} y2={TY + 2 * RH + 10} stroke={C.dim} strokeWidth={3} />;
  };
  // the flipper sketch
  const PVX = 1240, PVY = 770;
  const hit = {x: 1405, y: 760}, top = {x: 1600, y: 330};
  const swingAt = (k: string, d: number) => S.on(k, d) ? bump(clamp01((S.f - S.at(k, d)) / 24)) : 0;
  const sw = Math.max(swingAt('25.40s', 4), swingAt('28.30s', 8), swingAt('31.90s', 6));
  const fang = lerp(28, -24, Math.min(1, sw * 1.6));
  const seg = (a: number, b: number) => clamp01((S.f - a) / Math.max(1, b - a));
  // ball 1: rolls down from "lag", meets the flipper already up, flies back up by "snappy."
  const b1d = seg(S.at('23.44s'), S.at('25.40s', 12)), b1u = seg(S.at('25.40s', 12), S.at('26.80s'));
  const b1 = b1u > 0 ? {x: lerp(hit.x, 1200, b1u), y: lerp(hit.y, 300, b1u), o: 1 - seg(S.at('26.80s'), S.at('26.80s', 10))} : {x: lerp(top.x, hit.x, b1d), y: lerp(top.y, hit.y, b1d), o: b1d > 0 ? 1 : 0};
  // ball 2: caught on the tip, sputters up
  const b2d = seg(S.at('27.76s'), S.at('28.30s', 8)), b2u = seg(S.at('28.30s', 8), S.at('29.28s'));
  const b2 = b2u > 0 ? {x: lerp(hit.x + 20, 1470, b2u), y: lerp(hit.y, 560, Math.sin(b2u * Math.PI * 0.8)), o: 1 - seg(S.at('29.28s'), S.at('29.28s', 10))} : {x: lerp(top.x, hit.x + 20, b2d), y: lerp(top.y, hit.y, b2d), o: b2d > 0 ? 1 : 0};
  // ball 3: past the flipper before it swings, into the drain
  const b3d = seg(S.at('30.67s'), S.at('31.60s')), b3x = seg(S.at('31.60s'), S.at('33.12s'));
  const b3 = b3x > 0 ? {x: lerp(hit.x + 30, 1480, b3x), y: lerp(hit.y, 900, b3x), o: 1 - 0.6 * seg(S.at('33.12s'), S.at('33.12s', 10))} : {x: lerp(top.x, hit.x + 30, b3d), y: lerp(top.y, hit.y, b3d), o: b3d > 0 ? 1 : 0};
  const lag = S.on('30.67s') ? 250 : S.on('27.76s') ? 100 : 50;
  const SX0 = 1080, SX1 = 1740, SY = 960;
  const lx = (v: number) => SX0 + (v / 300) * (SX1 - SX0);
  const pf = S.ease('23.44s', 14);
  const btnDown = Math.max(swingAt('25.40s', 0), swingAt('28.30s', 4), swingAt('31.90s', 2));
  return (
    <>
      <H color={C.blue} at="0.30s">Poll once a lap</H>
      <Lb at="0.60s" x={100} y={226} s={30} c={C.dim} wt={600} it>while the button is held, stop blinking</Lb>
      <CodeCard at="5.52s" x={100} y={290} w={820} s={27} lines={asLines(LOOP1)} lit={litKey} focus={anyLit} />
      {/* the timeline */}
      {tl > 0 ? (
        <Svg>
          <g opacity={tl}>
            {['loop', 'button', 'LED'].map((t, i) => <text key={t} x={100} y={TY + i * RH + 10} fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={28}>{t}</text>)}
            {[0, 1, 2, 3, 4, 5].map(k => (
              <g key={k}>
                <line x1={lapX(k)} y1={TY - 24} x2={lapX(k)} y2={TY + 20} stroke={mix(C.dim, C.gold, checksLit)} strokeWidth={5} strokeLinecap="round" />
                {k < 5 ? <rect x={lapX(k) + 14} y={TY - 10} width={LAP - 28} height={18} rx={9} fill={rgba(C.gold, 0.45)} /> : null}
              </g>
            ))}
            <text x={lapX(0) + LAP / 2} y={TY - 34} fill={C.gold} fontFamily={FONT} fontWeight={600} fontSize={24} textAnchor="middle">wait</text>
            {/* button row */}
            <path d={`M${X0},${TY + RH - 10} L${S.on('16.32s') ? pressX : lapX(5)},${TY + RH - 10}${S.on('16.32s') ? ` L${pressX},${TY + RH + 18} L${lapX(5)},${TY + RH + 18}` : ''}`} fill="none" stroke={C.dim} strokeWidth={3} />
            {S.on('16.32s') ? <g opacity={S.ease('16.32s', 8)}><circle cx={pressX} cy={TY + RH + 4} r={12} fill={C.rose} /><text x={pressX + 20} y={TY + RH - 18} fill={C.rose} fontFamily={FONT} fontWeight={700} fontSize={24}>press</text></g> : null}
            {/* LED row */}
            {ledSeg(lapX(0), lapX(1), true)}{ledSeg(lapX(1), lapX(2), false)}{ledSeg(lapX(2), lapX(3), true)}
            {S.on('20.16s') ? ledSeg(lapX(3), lapX(5) + 20, false) : null}
            {S.on('20.16s') ? <text x={lapX(3) + 12} y={TY + 2 * RH - 4} fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={24}>off</text> : null}
            {S.on('22.08s') ? (
              <g opacity={S.ease('22.08s', 10)}>
                <path d={`M${pressX},${TY + 2 * RH + 40} L${pressX},${TY + 2 * RH + 54} L${lapX(3)},${TY + 2 * RH + 54} L${lapX(3)},${TY + 2 * RH + 40}`} fill="none" stroke={C.red} strokeWidth={4} />
              </g>
            ) : null}
          </g>
        </Svg>
      ) : null}
      <Lb at="22.08s" x={lapX(3) + 30} y={TY + 2 * RH + 30} s={26} c={C.red} wt={700}>lag: up to one whole delay</Lb>
      {/* the flipper sketch */}
      {pf > 0 ? (
        <Svg>
          <g opacity={pf}>
            <path d="M1000,250 L1820,250 L1820,640 L1540,860" fill="none" stroke={rgba(C.slate, 0.6)} strokeWidth={4} strokeLinejoin="round" />
            <path d="M1000,250 L1000,640 L1218,760" fill="none" stroke={rgba(C.slate, 0.6)} strokeWidth={4} strokeLinejoin="round" />
            <rect x={1440} y={880} width={110} height={20} rx={6} fill={rgba(C.red, 0.2)} stroke={rgba(C.red, 0.6)} strokeWidth={2} />
            <Tx x={1495} y={928} s={22} c={C.dim} w={600}>drain</Tx>
            <Flipper x={PVX} y={PVY} L={185} ang={fang} />
            <circle cx={1070} cy={840} r={22} fill={rgba(CHROME, 0.25 + 0.5 * btnDown)} stroke={CHROME} strokeWidth={3} />
            <Tx x={1070} y={892} s={22} c={C.dim} w={600}>button</Tx>
            {b1.o > 0 && !S.on('26.80s', 10) ? <Ball x={b1.x} y={b1.y} o={b1.o} r={20} /> : null}
            {b2.o > 0 && !S.on('29.28s', 10) ? <Ball x={b2.x} y={b2.y} o={b2.o} r={20} /> : null}
            {b3.o > 0 ? <Ball x={b3.x} y={b3.y} o={b3.o} r={20} /> : null}
            {/* lag scale */}
            <line x1={SX0} y1={SY} x2={SX1} y2={SY} stroke={C.gold} strokeWidth={3} />
            {[0, 50, 100, 150, 200, 250, 300].map(v => <g key={v}><line x1={lx(v)} y1={SY - 8} x2={lx(v)} y2={SY + 8} stroke={C.gold} strokeWidth={3} /><text x={lx(v)} y={SY + 36} fill={C.dim} fontFamily={MONO} fontSize={22} textAnchor="middle">{v}</text></g>)}
            <text x={SX1 + 20} y={SY + 8} fill={C.dim} fontFamily={MONO} fontSize={22}>ms</text>
            {S.on('25.40s') ? <path d={`M${lx(lag)},${SY - 12} L${lx(lag) - 12},${SY - 32} L${lx(lag) + 12},${SY - 32} Z`} fill={C.gold} /> : null}
          </g>
        </Svg>
      ) : null}
      <Illus x={1660} y={210} t="sketch" at="23.44s" />
      <Lb at="26.80s" x={1030} y={290} s={28} c={C.green}>✓ under 50 ms: snappy</Lb>
      <Lb at="29.28s" x={1030} y={345} s={28} c={C.gold}>100 ms: people notice</Lb>
      <Lb at="33.12s" x={1030} y={400} s={28} c={C.red}>✗ 250 ms: sluggish</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S3-2: poll all the time
export const F08: React.FC = () => {
  const S = useS();
  const lit = (i: number) => {
    if (S.on('19.48s')) { const p = S.lin('19.48s', 40) * 8; return clamp01(1 - Math.abs(p - i - 0.5) / 1.2); }
    if (S.on('6.60s') && !S.on('s1')) return i >= 2 && i <= 5 ? 1 : 0;
    if (S.on('3.76s') && !S.on('6.60s')) return i === 1 ? 1 : 0;
    return 0;
  };
  const focus = (S.on('3.76s') && !S.on('s1')) || (S.on('19.48s') && !S.on('19.48s', 48)) ? 1 : 0;
  // the orbit lane: passes over the switch (bottom) every P frames, quickening on "life"
  const OX = 1400, OY = 590, RX = 360, RY = 250;
  const P = 45, fYes = S.at('12.00s');
  const fq = S.at('21.84s');
  const run = S.on('8.96s');
  const lapsAt = (f: number) => {
    // laps counted from the pass at "next"; fractional
    if (f <= fq) return (f - fYes) / P;
    return (fq - fYes) / P + (f - fq) / 14;
  };
  const yesEnd = S.at('25.20s');
  const L = lapsAt(Math.min(S.f, yesEnd));
  const th = Math.PI / 2 + L * 2 * Math.PI;
  const bx = OX + RX * Math.cos(th), by = OY + RY * Math.sin(th);
  // passes so far (integer laps since the first pass after the lane appears)
  const firstK = Math.ceil(lapsAt(S.at('8.96s')));
  const nowK = Math.floor(L + 1e-6);
  const passes: number[] = [];
  if (run) for (let k = firstK; k <= nowK; k++) passes.push(k);
  const lastK = Math.floor(lapsAt(yesEnd) + 1e-6);
  const word = (k: number) => k === 0 || (S.on('25.20s') && k === lastK) ? 'yes' : 'no';
  const btnDown = S.on('10.72s') && !S.on('15.28s') ? S.ease('10.72s', 6) : 0;
  const ledOn = !S.on('14.24s');
  const lamp = run ? (((nowK % 3) + 3) % 3 === 0 && L - nowK < 0.4 ? 1 : 0) : 0;
  const lane = S.ease('8.96s', 18);
  // the log strip under the switch: newest at the right
  const LX1 = 1800, CW = 64;
  return (
    <>
      <H color={C.blue} at="0.30s">Poll all the time</H>
      <CodeCard at="1.76s" x={100} y={250} w={800} s={28} lines={asLines(LOOP2)} lit={lit} focus={focus} />
      <Svg>
        <PushBtn x={260} y={800} down={btnDown} />
        <Led x={600} y={790} c={LED_C.red} r={30} lit={ledOn ? (S.on('8.96s') ? (Math.floor((S.f - S.at('8.96s')) / 40) % 2 === 0 ? 1 : 0.1) : 0.8) : 0} />
        <Tx x={600} y={860} s={24} c={C.dim}>LED</Tx>
        {S.on('12.00s') ? (
          <g opacity={S.ease('14.24s', 10)}>
            <path d="M260,900 L260,914 L600,914 L600,900" fill="none" stroke={C.green} strokeWidth={4} />
          </g>
        ) : null}
        {lane > 0 ? (
          <g opacity={lane}>
            <ellipse cx={OX} cy={OY} rx={RX + 30} ry={RY + 30} fill="none" stroke={rgba(C.slate, 0.55)} strokeWidth={4} />
            <ellipse cx={OX} cy={OY} rx={RX - 30} ry={RY - 30} fill="none" stroke={rgba(C.slate, 0.55)} strokeWidth={4} />
            {/* rollover switch at the bottom */}
            <rect x={OX - 8} y={OY + RY - 30} width={16} height={60} rx={6} fill={rgba(CHROME, 0.4)} stroke={CHROME} strokeWidth={2} />
            <text x={OX} y={OY + RY - 46} fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={26} textAnchor="middle">button?</text>
            {/* the toggle lamp */}
            <Insert x={OX + RX + 70} y={OY} r={24} c={C.gold} lit={lamp} />
            <text x={OX + RX + 70} y={OY - 44} fill={C.gold} fontFamily={FONT} fontWeight={600} fontSize={22} textAnchor="middle">enough time</text>
            <Ball x={bx} y={by} r={20} />
          </g>
        ) : null}
      </Svg>
      <Illus x={OX - 60} y={OY - 24} t="illustration" at="8.96s" />
      {/* the log of answers */}
      <div style={{position: 'absolute', left: 1000, top: 900, width: LX1 - 1000, height: 50, overflow: 'hidden'}}>
        {passes.map(k => {
          const idx = nowK - k;
          const x = LX1 - 1000 - CW * (idx + 1);
          if (x < -CW) return null;
          const w = word(k);
          return <div key={k} style={{position: 'absolute', left: x, top: 4, width: CW, textAlign: 'center', fontFamily: MONO, fontSize: 28, fontWeight: 700, color: w === 'yes' ? C.rose : C.dim, opacity: idx > 9 ? 0.5 : 1}}>{w}</div>;
        })}
      </div>
      <Lb at="14.24s" x={300} y={926} s={26} c={C.green}>next check</Lb>
      <Lb at="17.28s" x={100} y={680} s={34} c={C.blue} wt={800}>polling: keep asking</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S3-3: let the button interrupt
export const F09: React.FC = () => {
  const S = useS();
  const BX = 90, BY = 560, BS = 0.95;
  const bp = (lx: number, ly: number) => ({x: BX + lx * BS, y: BY + ly * BS});
  const btn = bp(460, 270), led = bp(500, 100);
  const down = S.on('10.96s') && !S.on('20.00s', 10) ? S.ease('10.96s', 6) : 0;
  const ledOff = S.on('20.00s');
  // the current-line marker cycles lines 1..2 of the loop; it freezes on "pauses" and moves again on "once."
  const frozen = S.on('12.24s') && !S.on('20.00s');
  const ledLit = ledOff ? 0 : frozen ? 1 : (Math.floor(S.f / 36) % 2 === 0 ? 1 : 0.1);
  const fm = frozen ? S.at('12.24s') : S.f;
  const marker = 1 + (Math.floor(fm / 24) % 2);
  const shrink = S.ease('4.96s', 16);
  const ISR = {x: 960, y: 270, w: 330, h: 150};
  // the pulse: button → ISR → LED, 18.44 → 20.00 s
  const p0 = S.at('18.44s'), p1 = S.at('20.00s');
  const pm = (p0 + p1) / 2;
  const a = {x: btn.x, y: btn.y - 30}, b = {x: ISR.x + ISR.w / 2, y: ISR.y + ISR.h / 2}, c = {x: led.x, y: led.y};
  const first = S.f < pm;
  const q = first ? clamp01((S.f - p0) / (pm - p0)) : clamp01((S.f - pm) / (p1 - pm));
  const pe = q * q * (3 - 2 * q);
  const px = first ? lerp(a.x, b.x, pe) : lerp(b.x, c.x, pe), py = first ? lerp(a.y, b.y, pe) : lerp(b.y, c.y, pe);
  const ang = first ? Math.atan2(b.y - a.y, b.x - a.x) : Math.atan2(c.y - b.y, c.x - b.x);
  const vx = Math.cos(ang), vy = Math.sin(ang);
  // the effect's angles run counter-clockwise with y up: point the trail back along the travel
  const trailDir = ((Math.atan2(vy, -vx) * 180) / Math.PI + 360) % 360;
  const pulseOn = S.f >= p0 && S.f <= p1 + 4;
  // the small architecture
  const MX = 1430, MY = 650;
  const hidden = S.on('26.00s') ? S.ease('26.00s', 18) : 0;
  return (
    <>
      <H color={C.rose} at="0.30s">Let the button interrupt</H>
      {/* the code card: the second loop's lines fall away, leaving the third */}
      <CodeCard at="0.30s" x={100} y={250} w={800} s={28} lines={asLines(LOOP2)} out="4.96s" />
      {S.on('4.96s') ? (
        <In at="4.96s" d={6} x={100} y={250} w={800}>
          <div style={{position: 'relative'}}>
            <div style={{boxSizing: 'border-box', borderRadius: 18, background: '#11151c', border: `2px solid ${rgba(C.blue, 0.5)}`, padding: '12px 0', boxShadow: '0 18px 44px rgba(0,0,0,0.45)'}}>
              {LOOP3.map((t, i) => (
                <div key={i} style={{display: 'flex', alignItems: 'stretch', background: i === marker && shrink >= 1 ? rgba(frozen ? C.dim : C.blue, 0.14) : undefined}}>
                  <div style={{width: 8, background: rgba(C.blue, 0.6), marginRight: 20}} />
                  <div style={{width: 26, fontFamily: MONO, fontSize: 28, lineHeight: 1.45, color: frozen ? C.dim : C.blue}}>{i === marker && shrink >= 1 ? '▶' : ''}</div>
                  <div style={{fontFamily: MONO, fontSize: 28, lineHeight: 1.45, whiteSpace: 'pre', color: C.text}}>{t}</div>
                </div>
              ))}
            </div>
          </div>
        </In>
      ) : null}
      {frozen ? <In at="12.24s" x={700} y={210}><Pill c={C.dim} s={26}>paused</Pill></In> : null}
      {/* the ISR */}
      <In at="14.08s" x={ISR.x} y={ISR.y} w={ISR.w} h={ISR.h} from="pop">
        <div style={{boxSizing: 'border-box', height: '100%', borderRadius: 18, border: `3px solid ${C.rose}`, background: rgba(C.rose, 0.14), display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
          <div style={{fontFamily: MONO, fontSize: 44, fontWeight: 700, color: C.rose}}>ISR</div>
          <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.text, opacity: S.on('17.12s') ? S.ease('17.12s', 10) : 0}}>interrupt service routine</div>
          <div style={{fontFamily: MONO, fontSize: 22, color: C.dim, marginTop: 4, opacity: S.on('17.12s') ? S.ease('17.12s', 10, 6) : 0}}>turn LED off</div>
        </div>
      </In>
      <Svg>
        <BoardPic x={BX} y={BY} s={BS} ledLit={ledLit} down={down} />
        {/* IRQ line from the button into the chip */}
        <Draw d={`M${btn.x},${btn.y + 54} C${btn.x},${BY + 420} ${BX + 110 * BS},${BY + 420} ${BX + 110 * BS},${BY + 360 * BS}`} p={S.ease('2.40s', 20)} c={C.rose} w={5} />
        {S.on('2.40s') ? <g opacity={S.ease('2.40s', 10, 12)}><Tx x={BX + 290} y={BY + 440} s={26} c={C.rose} w={700} mono>IRQ</Tx></g> : null}
      </Svg>
      {pulseOn ? (
        <Fx x={0} y={0} w={1920} h={1080} effects={[lightTrail({direction: trailDir, distance: 170, intensity: 2.4, decay: 0.92, threshold: 0.4, samples: 48, color: '#ee8fd8'})]}>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            <circle cx={px} cy={py} r={20} fill="#ffe3f7" />
            <circle cx={px} cy={py} r={12} fill="#ffffff" />
          </svg>
        </Fx>
      ) : null}
      {/* the architecture, small, with the hidden link behind Main */}
      <Svg>
        {hidden > 0 ? <rect x={1290} y={MY + 84} width={360} height={36} rx={18} fill={rgba(C.gold, 0.35 * hidden)} /> : null}
        {S.on('23.76s') ? <Draw d={`M1660,${MY + 102} L1280,${MY + 102}`} p={S.ease('23.76s', 24)} c={C.rose} w={5} dash="14 10" /> : null}
        {S.on('23.76s') ? <path d={`M1300,${MY + 90} L1278,${MY + 102} L1300,${MY + 114}`} fill="none" stroke={C.rose} strokeWidth={5} opacity={S.ease('23.76s', 8, 20)} /> : null}
        <Arrow x1={MX} y1={MY + 40} x2={1282} y2={MY + 40} at="22.00s" color={C.blue} w={4} />
        <Arrow x1={MX + 200} y1={MY + 40} x2={1658} y2={MY + 40} at="22.00s" color={C.blue} w={4} />
        <Arrow x1={1180} y1={MY + 136} x2={1400} y2={MY + 214} at="22.00s" d={4} color={C.teal} w={4} />
        <Arrow x1={1740} y1={MY + 136} x2={1560} y2={MY + 214} at="22.00s" d={4} color={C.teal} w={4} />
      </Svg>
      {[
        {x: 1090, y: MY, w: 190, t: 'LED', c: C.blue},
        {x: MX, y: MY - 10, w: 200, t: 'Main', c: C.blue, h: 150},
        {x: 1660, y: MY, w: 200, t: 'Button', c: C.blue},
        {x: 1300, y: MY + 220, w: 360, t: 'I/O pin handler', c: C.teal, h: 100},
      ].map((n, i) => (
        <In key={i} at="22.00s" d={i * 2} x={n.x} y={n.y} w={n.w} h={n.h || 130} from="pop">
          <div style={{boxSizing: 'border-box', height: '100%', borderRadius: 16, border: `3px solid ${n.c}`, background: '#1b2130', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 30, color: C.text}}>{n.t}</div>
        </In>
      ))}
      <Lb at="26.00s" x={1100} y={MY - 70} s={28} c={C.rose} wt={700}>a new, hidden link</Lb>
      <Lb at="29.84s" x={960} y={480} s={30} c={C.text} wt={600} it>sometimes that's the price of being fast enough</Lb>
    </>
  );
};
