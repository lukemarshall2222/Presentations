// Scenes for section 1: An index
import React from 'react';
import {saturation} from '@remotion/effects/saturation';
import {fractalNoise} from '@remotion/effects/fractal-noise';
import {C, FONT, MONO, H, Svg, Arrow, useS, rgba, Ring} from '../kit';
import {Fx, Illus} from '../fx';
import {RustCard, TerminalCard, rustGeom} from '../rustkit';
import {monoStack} from '../palette';
import {Lab, Strip, sg, Pencil, Panel, Tick, span, lerp, mix, interpolate, CL, clamp01, Rs} from '../motifs';

const HW = 'hello world'.split('').map(c => (c === ' ' ? '␣' : c));

// ---------------------------------------------------------------- S1-1 First try: return an index
const FW_USIZE = `fn first_word(s: &String) -> usize {
    let bytes = s.as_bytes();

    for (i, &item) in bytes.iter().enumerate() {
        if item == b' ' {
            return i;
        }
    }

    s.len()
}`;
export const F03: React.FC = () => {
  const S = useS();
  const X = 80, Y = 262, s = 32;
  const code = FW_USIZE;
  const g = rustGeom(X, Y, s);
  const W = Math.round(48 * s * 0.6 + 2 * 32 + 8);
  const gs = sg(1128, 560, 11, 62, 96);
  const sIn = S.sp('6.40s', 0, {damping: 18});
  const cells = S.ease('11.28s', 18);
  const sp1 = S.on('28.64s') ? S.ease('28.64s', 12) : 0;
  const hs = [
    {...span(code, 0, 'usize'), at: '2.96s', out: 's1', color: C.gold},
    {...span(code, 1, 's.as_bytes()'), at: '9.76s', out: 's2', color: C.blue},
    {...span(code, 3, 'bytes.iter().enumerate()'), at: '13.12s', out: 's3', color: C.violet},
    {...span(code, 3, '(i, &item)'), at: '17.44s', out: 's3', color: C.text},
    {...span(code, 4, "b' '"), at: '26.64s', out: 's4', color: C.gold},
    {...span(code, 5, 'return i;'), at: '26.64s', out: 's4', color: C.gold},
    {...span(code, 9, 's.len()'), at: '32.68s', color: C.green},
  ];
  const amp = span(code, 3, '&item');
  const ampP = S.on('23.64s') ? Math.sin(Math.PI * S.lin('23.64s', 22)) : 0;
  // chips outside the card's right edge, on line 3
  const ly = g.lineY(3);
  const chI = S.sp('18.40s', 0, {damping: 13});
  const chT = S.sp('19.92s', 0, {damping: 13});
  const green = S.ease('35.04s', 22);
  return (
    <>
      <H at="0.30s" color={C.gold}>First try: return an index</H>
      <RustCard code={code} x={X} y={Y} s={s} at="2.96s" border={C.orange} hl={hs} />
      {S.on('6.40s') ? (
        <div style={{position: 'absolute', inset: 0, opacity: Math.min(1, sIn * 1.5), transform: `translateX(${(1 - sIn) * 60}px)`}}>
          <Svg>
            <Strip g={gs} s={34} railO={1 - 0.7 * cells} cellBox={cells * 2}
              cells={HW.map((t, i) => ({t, fill: i === 5 && sp1 > 0 ? rgba(C.gold, 0.12 + 0.3 * sp1) : rgba(C.blue, 0.12 + 0.1 * cells), stroke: i === 5 && sp1 > 0 ? C.gold : C.blue, c: i === 5 && sp1 > 0.5 ? C.gold : C.text}))}
              edge edgeP={i => S.lin('14.64s', 6, i * 2)} edgeC={() => C.text} />
          </Svg>
        </div>
      ) : null}
      <Lab x={1430} y={500} at="11.28s" c={C.blue} s={28}>the String as bytes</Lab>
      {/* the i and &item chips, with their threads */}
      {S.on('18.40s') ? (
        <>
          <Svg>
            <path d={`M${X + W + 8},${ly} L${X + W + 24},${ly}`} stroke={C.violet} strokeWidth={3} opacity={chI} />
            <Arrow x1={X + W + 46} y1={ly + 26} x2={gs.cx(0) - 18} y2={gs.edgeY - 10} bend={30} at="18.40s" d={4} color={C.violet} w={3.5} head={false} dur={16} />
            {S.on('19.92s') ? <Arrow x1={X + W + 128} y1={ly + 26} x2={gs.cx(0) + 4} y2={gs.top + 2} bend={-12} at="19.92s" d={4} color={C.violet} w={3.5} head={false} dur={14} /> : null}
            <circle cx={gs.cx(0)} cy={gs.edgeY - 9} r={22} fill="none" stroke={C.violet} strokeWidth={3} opacity={S.ease('18.40s', 10, 16)} />
          </Svg>
          <div style={{position: 'absolute', left: X + W + 24, top: ly - 24, transform: `scale(${chI})`, fontFamily: monoStack(MONO), fontSize: 32, fontWeight: 700, color: C.violet, background: rgba(C.violet, 0.14), border: `2.5px solid ${C.violet}`, borderRadius: 10, padding: '0 10px', lineHeight: '46px'}}>i</div>
          {S.on('19.92s') ? <div style={{position: 'absolute', left: X + W + 84, top: ly - 24, transform: `scale(${chT})`, fontFamily: monoStack(MONO), fontSize: 32, fontWeight: 700, color: C.violet, background: rgba(C.violet, 0.14), border: `2.5px solid ${C.violet}`, borderRadius: 10, padding: '0 10px', lineHeight: '46px'}}>&amp;item</div> : null}
          <Lab x={gs.fx(1) + 10} y={gs.edgeY + 18} at="18.40s" d={10} c={C.violet} s={26}>i: the index · item: the byte</Lab>
        </>
      ) : null}
      {ampP > 0.02 ? (
        <Svg><circle cx={g.colX(amp.from) + g.cw / 2} cy={ly} r={22 + 6 * ampP} fill="none" stroke={C.violet} strokeWidth={4} opacity={ampP} /></Svg>
      ) : null}
      {green > 0 ? (
        <>
          <Svg><Pencil x0={gs.fx(0) + 4} x1={gs.fx(11) - 4} y={gs.edgeY + 70} p={green} c={C.green} /></Svg>
          <Lab x={gs.x} w={gs.w} center y={gs.edgeY + 104} c={C.green} s={30} o={green}>no space: the whole length</Lab>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S1-2 Walking the bytes
export const F04: React.FC = () => {
  const S = useS();
  const FW = 110, N = 11, GX = 960;
  const x0 = (1920 - N * FW) / 2; // 355
  // which frame sits under the gate, over time
  const steps: [string, number][] = [['10.08s', 1], ['12.24s', 2], ['12.60s', 3], ['13.68s', 4], ['15.28s', 5]];
  let pos = 0;
  if (S.on('6.76s')) {
    pos = -1 + S.ease('6.76s', 18); // slide frame 0 under the gate
    for (const [k, n] of steps) if (S.on(k)) pos = n - 1 + S.ease(k, 9);
  }
  const shift = S.on('6.76s') ? (GX - FW / 2 - x0) * Math.min(1, S.ease('6.76s', 18)) - Math.max(0, pos) * FW : 0;
  const g = sg(x0 + shift, 440, N, FW, 110);
  const gFix = sg(x0, 440, N, FW, 110);
  const HX0 = 150, HX1 = 1770, HY0 = 410, HY1 = 660;
  const i = Math.max(0, Math.round(pos));
  const ticks: [number, string][] = [[0, '8.16s'], [1, '10.08s'], [2, '12.96s'], [3, '12.96s'], [4, '13.68s']];
  const gold = S.ease('16.64s', 10);
  const stop = S.on('17.68s');
  const edgeLit = (k: number) => S.lin('4.72s', 4, k * (S.at('5.36s') - S.at('4.72s')) / 10);
  const lastTick = ticks.filter(([, k]) => S.on(k)).map(([, k]) => S.at(k, 6)).pop();
  const nas = lastTick !== undefined && !S.on('s2') ? interpolate(S.f, [lastTick - 6, lastTick, lastTick + 24, lastTick + 34], [0, 1, 1, 0.35], CL) : 0;
  const bracket = S.ease('23.12s', 20);
  return (
    <>
      <H at="1.36s" color={C.blue}>Walking the bytes</H>
      <Lab x={1560} y={300} at="2.84s" c={C.gold} s={44} wt={800}>11 bytes</Lab>
      <Svg>
        <defs><clipPath id="house"><rect x={HX0} y={HY0} width={HX1 - HX0} height={HY1 - HY0} rx={18} /></clipPath></defs>
        {S.on('6.76s') ? <rect x={HX0} y={HY0} width={HX1 - HX0} height={HY1 - HY0} rx={18} fill={rgba(C.slate, 0.05)} stroke={rgba(C.slate, 0.45)} strokeWidth={2.5} opacity={S.ease('6.76s', 12)} /> : null}
        <g clipPath={S.on('6.76s') ? 'url(#house)' : undefined} opacity={S.ease('1.36s', 12)}>
          <Strip g={g} cells={HW.map((t, k) => ({t, stroke: k === 5 && gold > 0 ? C.gold : C.blue, c: k === 5 && gold > 0.5 ? C.gold : C.text}))} s={44}
            edge edgeP={k => (S.on('1.36s') ? 1 : 0)} edgeC={k => mix(C.dim, C.gold, edgeLit(k) * (1 - S.lin('6.24s', 10))) } edgeS={28} />
        </g>
        {/* ticks ride with the strip */}
        {ticks.map(([k, at]) => S.on(at) ? <text key={k} x={g.cx(k)} y={HY0 - 14} textAnchor="middle" fill={C.green} fontFamily={FONT} fontWeight={900} fontSize={40} opacity={S.ease(at, 8)}>✓</text> : null)}
        {/* the gate */}
        {S.on('6.76s') ? (
          <g opacity={S.ease('6.76s', 14)}>
            <rect x={GX - FW / 2 - 6} y={g.y - 12} width={FW + 12} height={g.fh + 2 * 24 + 24} rx={10} fill="none" stroke={mix(C.text, C.gold, gold)} strokeWidth={5 + 3 * gold} />
            {gold > 0 ? <rect x={GX - FW / 2 - 16} y={g.y - 22} width={FW + 32} height={g.fh + 2 * 24 + 44} rx={14} fill="none" stroke={C.gold} strokeWidth={3} opacity={0.5 * gold} /> : null}
          </g>
        ) : null}
        {bracket > 0 ? <Pencil x0={g.fx(0) + 4} x1={g.fx(5) - 4} y={HY1 + 16} p={bracket} c={C.gold} /> : null}
      </Svg>
      {S.on('6.76s') ? (
        <div style={{position: 'absolute', left: GX - 110, top: 296, width: 220, height: 62, borderRadius: 14, border: `3px solid ${stop ? C.gold : C.slate}`, background: stop ? rgba(C.gold, 0.16) : C.panel,
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: monoStack(MONO), fontSize: 40, fontWeight: 700, color: stop ? C.gold : C.text, opacity: S.ease('6.76s', 12)}}>
          <span style={{color: C.violet}}>i</span>&nbsp;=&nbsp;{i}
        </div>
      ) : null}
      {nas > 0 ? <Lab x={GX + 130} y={308} c={C.green} s={30} o={nas}>not a space</Lab> : null}
      {stop ? <Lab x={GX + 130} y={308} c={C.gold} s={30} at="17.68s">stops at the space</Lab> : null}
      {S.on('6.76s') ? <Illus x={HX0} y={HY1 + 14} at="6.76s" d={10} /> : null}
      <Lab x={g.fx(0)} w={5 * FW} center y={HY1 + 46} at="23.12s" d={6} c={C.gold} s={30}>the word: the bytes before position 5</Lab>
      {S.on('19.12s') ? (
        <div style={{position: 'absolute', left: 0, width: 1920, top: 810, display: 'flex', justifyContent: 'center', opacity: S.ease('19.12s', 14)}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 28}}>
            <Panel x={0} y={0} w={560} c={C.gold} style={{position: 'relative', fontFamily: monoStack(MONO), fontSize: 44, fontWeight: 700, textAlign: 'center', padding: '20px 30px'}}>
              <Rs t="first_word(&s)" /><span style={{color: C.text}}>  ⇒  </span><span style={{color: C.gold}}>5</span>
            </Panel>
            <div style={{width: 160, position: 'relative', height: 60}}>
              <Tick x={0} y={0} at="25.40s" s={56} />
              <Lab x={54} y={12} at="25.40s" c={C.green} s={32}>correct</Lab>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S1-3 The index goes stale
const MAIN_IDX = `fn main() {
    let mut s = String::from("hello world");

    let word = first_word(&s); // word is 5

    s.clear(); // s is now ""

    // word is still 5, but it means nothing now
}`;
const Slip: React.FC<{x: number; y: number; w: number; t: React.ReactNode; c?: string; grey?: number}> = ({x, y, w, t, c = C.gold, grey = 0}) => {
  const col = mix(c, C.slate, grey);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: 84, boxSizing: 'border-box', borderRadius: 6, background: mix('#3a2f1a', '#2a2d33', grey), border: `3px solid ${col}`,
      display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: monoStack(MONO), fontSize: 36, fontWeight: 700, color: col, whiteSpace: 'pre'}}>
      <div style={{position: 'absolute', left: w / 2 - 8, top: -10, width: 16, height: 16, borderRadius: 8, background: col}} />
      {t}
    </div>
  );
};
export const F05: React.FC = () => {
  const S = useS();
  const X = 80, Y = 240, s = 34;
  const code = MAIN_IDX;
  const gs = sg(1180, 290, 8, 78, 96);
  const cells = [...HW.slice(0, 7), '…'];
  const wind = S.ease('5.96s', 26);
  const SX = 1180, SY = 520, SW = 230;
  const satP = S.lin('10.36s', S.at('12.40s') - S.at('10.36s'));
  const satOn = S.on('10.36s') && !S.on('12.40s');
  const greyDone = S.on('12.40s') ? 1 : 0;
  const drop = S.ease('18.72s', 24);
  const slack = S.ease('5.96s', 30, 8);
  const fx5 = gs.cx(5), fy5 = gs.y1;
  const endX = lerp(fx5, fx5 - 40, slack), endY = lerp(fy5, SY - 10, slack);
  const twoDim = S.lin('29.92s', 14);
  const slip = (grey: number) => <Slip x={0} y={14} w={SW} grey={grey} t={<><span style={{color: mix(C.text, C.slate, grey)}}>word = </span>5</>} />;
  return (
    <>
      <H at="0.30s" color={C.red}>The index goes stale</H>
      <RustCard code={code} x={X} y={Y} s={s} at="0.72s" border={C.orange}
        hl={[{...span(code, 3, 'word'), at: '2.40s', color: C.gold}, {line: 5, at: '4.96s', color: C.red}]} />
      {S.on('24.96s') ? <RustCard code={'fn second_word(s: &String) -> (usize, usize) {'} x={X} y={Y + 44 + 9 * 51 + 34} s={s} at="24.96s" border={C.orange} /> : null}
      <Svg>
        {/* the strip winds away to the right, leaving an empty gate */}
        {S.on('0.72s') && wind < 1 ? (
          <g opacity={(1 - wind) * S.ease('0.72s', 12)} transform={`translate(${gs.x + gs.w} 0) scale(${1 - 0.92 * wind} 1) translate(${-(gs.x + gs.w)} 0)`}>
            <Strip g={gs} cells={cells} s={38} />
          </g>
        ) : null}
        {wind > 0.3 ? (
          <g opacity={clamp01((wind - 0.3) / 0.7)}>
            <rect x={gs.x} y={gs.y} width={300} height={gs.fh + 48} rx={8} fill="none" stroke={C.slate} strokeWidth={3} strokeDasharray="12 10" />
          </g>
        ) : null}
        {/* the slip's thread */}
        {S.on('3.28s') && drop < 1 ? (
          <path d={`M${SX + SW / 2},${SY + 6} Q${(SX + SW / 2 + endX) / 2},${lerp(SY - 30, SY + 40, slack)} ${endX},${endY + drop * 200}`} fill="none" stroke={C.gold} strokeWidth={3}
            strokeDasharray="600 600" strokeDashoffset={600 * (1 - S.ease('3.28s', 14))} opacity={(1 - drop) * (1 - 0.5 * slack)} />
        ) : null}
      </Svg>
      {wind > 0.3 ? <Lab x={gs.x + 24} y={gs.y + 54} c={C.slate} s={34} mono o={clamp01((wind - 0.3) / 0.7)}>s: empty</Lab> : null}
      {S.on('0.72s') ? <Illus x={gs.x} y={gs.y - 46} at="0.72s" /> : null}
      {/* the slip: saturation drains it to grey on "means", then it holds grey as plain DOM */}
      {S.on('3.28s') ? (
        satOn ? (
          <Fx x={SX} y={SY - 14} w={SW} h={110} effects={[saturation({amount: clamp01(1 - satP)})]}>{slip(0)}</Fx>
        ) : (
          <div style={{position: 'absolute', left: SX, top: SY - 14, width: SW, height: 110, opacity: S.ease('3.28s', 10)}}>{slip(greyDone)}</div>
        )
      ) : null}
      <Lab x={SX} y={650} at="10.36s" c={C.slate} s={30} dim="s2">a 5 that means nothing now</Lab>
      <Lab x={SX} y={710} at="14.12s" c={C.red} s={32} wt={700} dim="s2">compiles without complaint</Lab>
      <Lab x={SX} y={770} w={630} at="20.88s" c={C.dim} s={30} dim="s2">keeping them in sync is up to you</Lab>
      {S.on('27.52s') ? <div style={{position: 'absolute', left: 1430, top: SY - 14, width: 180, height: 110, opacity: S.ease('27.52s', 10) * (1 - 0.6 * twoDim), transform: `translateY(${(1 - S.sp('27.52s')) * -30}px)`}}><Slip x={0} y={14} w={180} t="start" grey={twoDim} /></div> : null}
      {S.on('28.24s') ? <div style={{position: 'absolute', left: 1630, top: SY - 14, width: 170, height: 110, opacity: S.ease('28.24s', 10) * (1 - 0.6 * twoDim), transform: `translateY(${(1 - S.sp('28.24s')) * -30}px)`}}><Slip x={0} y={14} w={170} t="end" grey={twoDim} /></div> : null}
      <Lab x={SX} y={880} w={630} at="29.92s" c={C.gold} s={32} wt={700}>two loose numbers to keep in sync</Lab>
    </>
  );
};

// ---------------------------------------------------------------- S1-4 Your turn: what happens? (pause)
export const F06: React.FC = () => {
  const S = useS();
  const g5 = S.on('11.60s') ? S.ease('11.60s', 10) : 0;
  const gE = S.on('13.20s') ? S.ease('13.20s', 10) : 0;
  const glow = (p: number) => (p > 0 ? {textShadow: `0 0 ${18 * p}px ${rgba(C.gold, 0.9)}`, background: rgba(C.gold, 0.18 * p), borderRadius: 8} : {});
  // the empty gate and the read
  const GX = 240, GY = 600;
  const bar = S.sp('31.23s', 0, {damping: 14});
  const nz0 = S.at('32.87s'), nz1 = S.at('34.30s');
  const nzOn = S.f >= nz0 && S.f <= nz1 + 10;
  const nzO = interpolate(S.f, [nz0, nz0 + 9, nz1 - 9, nz1 + 10], [0, 1, 1, 0], CL);
  const NX = GX + 30, NY = GY - 10, NW = 520, NH = 130;
  return (
    <>
      <H at="0.24s" color={C.gold}>Your turn</H>
      {S.on('0.24s') ? (
        <Panel x={120} y={250} w={1160} c={C.gold} o={S.ease('0.24s', 12)} style={{padding: '26px 36px'}}>
          <div style={{fontFamily: FONT, fontSize: 40, fontWeight: 800, color: C.gold}}>What happens?</div>
          <div style={{height: 64, marginTop: 14, fontFamily: monoStack(MONO), fontSize: 42, fontWeight: 600, color: C.text, opacity: S.ease('3.44s', 12), whiteSpace: 'pre'}}>
            <span style={{color: C.text}}>word == </span><span style={{color: C.gold, padding: '0 6px', ...glow(g5)}}>5</span><span>{'      '}</span>
            <span style={{color: C.text}}>s == </span><span style={{color: '#e8d48a', padding: '0 6px', ...glow(gE)}}>""</span>
          </div>
          <div style={{marginTop: 10, fontFamily: FONT, fontSize: 38, fontWeight: 600, color: C.text, opacity: S.ease('8.40s', 12)}}>
            What does <span style={{fontFamily: monoStack(MONO), fontSize: 38}}><Rs t="&s[0..word]" /></span> do?
          </div>
        </Panel>
      ) : null}
      <Ring x={1760} y={190} />
      {/* after the gap */}
      <Tick x={1340} y={262} at="19.47s" s={52} />
      <Lab x={1404} y={268} at="19.47s" c={C.green} s={38} wt={800}>compiles</Lab>
      <Lab x={1340} y={340} w={480} at="21.07s" c={C.dim} s={32}>nothing ties <span style={{fontFamily: monoStack(MONO), color: C.text}}>word</span> to <span style={{fontFamily: monoStack(MONO), color: C.text}}>s</span></Lab>
      {/* fractalNoise: the garbage a read could have found past the end, 32.87–34.30 s */}
      {nzOn ? (
        <Fx x={NX} y={NY} w={NW} h={NH} style={{opacity: nzO}}
          effects={[fractalNoise({fractalType: 'turbulent-basic', noiseType: 'block', scale: 26, complexity: 3, contrast: 1.3, brightness: -0.28, seed: 7, evolution: (S.f - nz0) * 9, amount: 1})]}>
          <div style={{position: 'absolute', inset: 0, background: '#1a1d23'}} />
        </Fx>
      ) : null}
      {S.on('23.75s') ? (
        <>
          <Svg>
            <g opacity={S.ease('23.75s', 12)}>
              {/* a strip of zero frames: just its head leader, and the gate's end */}
              <rect x={GX - 110} y={GY} width={110} height={110} rx={6} fill={rgba(C.slate, 0.13)} stroke={rgba(C.slate, 0.6)} strokeWidth={2} />
              {[0, 1, 2].map(k => <rect key={k} x={GX - 100 + k * 32} y={GY + 7} width={13} height={10} rx={2.5} fill={C.bg} stroke={rgba(C.slate, 0.55)} strokeWidth={1.5} />)}
              {[0, 1, 2].map(k => <rect key={'b' + k} x={GX - 100 + k * 32} y={GY + 93} width={13} height={10} rx={2.5} fill={C.bg} stroke={rgba(C.slate, 0.55)} strokeWidth={1.5} />)}
              <line x1={GX} y1={GY - 14} x2={GX} y2={GY + 124} stroke={C.slate} strokeWidth={4} strokeDasharray="8 7" />
            </g>
            <Arrow x1={GX - 100} y1={GY + 55} x2={GX + 520} y2={GY + 55} at="23.75s" d={8} color={C.gold} w={5} dur={20} />
            {S.on('31.23s') ? <rect x={GX + 6} y={lerp(GY - 140, GY - 20, bar)} width={16} height={150} rx={5} fill={C.red} opacity={Math.min(1, bar * 2)} /> : null}
          </Svg>
          <Lab x={GX - 110} y={GY + 124} c={C.slate} s={30} mono at="23.75s">s: ""</Lab>
          <Lab x={GX + 250} y={GY - 52} c={C.gold} s={32} mono wt={700} at="23.75s" d={10}>0..5</Lab>
          <Lab x={GX - 8} y={GY + 136} at="31.23s" d={4} c={C.red} s={30} wt={700}>it stops</Lab>
          <Illus x={GX + 220} y={GY + 140} at="23.75s" d={6} />
        </>
      ) : null}
      <TerminalCard x={850} y={570} s={26} at="24.83s" cmd="cargo run" title="cargo run"
        lines={[{t: "thread 'main' panicked at src/main.rs:14:15:", at: '24.83s', d: 18}, {t: 'end byte index 5 is out of bounds for string of length 0', at: '25.95s', c: C.red}]} />
      <Lab x={120} y={850} at="34.91s" c={C.dim} s={34}>found only when that line runs</Lab>
    </>
  );
};
