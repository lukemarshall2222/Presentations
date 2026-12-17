// Scenes for section 2: Evaluation: programs are expressions (S2-1 … S2-9)
import React from 'react';
import {fractalNoise} from '@remotion/effects/fractal-noise';
import {liquidContours} from '@remotion/effects/liquid-contours';
import {C, FONT, MONO, rgba, useS, In, H, Svg, Arrow, Card, Ring} from '../kit';
import {Fx, Illus} from '../fx';
import {paintLean} from '../lean';
import {Editor, NopeM, Cap, Banner, Mono, Recipe, typed, lerp, clamp01, txt, Tick, Icon, Pan, Plate, Burner, INK, mix, geo} from '../motifs';

const Chip2: React.FC<{t: React.ReactNode; c: string; s?: number; mono?: boolean; style?: React.CSSProperties}> = ({t, c, s = 30, mono = true, style}) => (
  <div style={{display: 'inline-block', ...txt(s, 700, c, mono), background: mix(C.bg, c, 0.16), border: `2.5px solid ${c}`, borderRadius: 10, padding: `2px ${s * 0.45}px`, ...style}}>{t}</div>
);

// ---------------------------------------------------------------- S2-1 · Evaluation is arithmetic (fractalNoise: steam off the pan)
export const F08: React.FC = () => {
  const S = useS();
  const a = S.at('9.92s'), b = S.at('16.64s', 26);
  const steamOn = S.f >= a && S.f < b;
  const inten = clamp01((S.f - a) / 18) * (1 - clamp01((S.f - S.at('16.64s')) / 26));
  const t = S.f - a;
  const s = 64, cw = s * 0.6;
  return (
    <>
      <H color={C.gold}>Evaluation is arithmetic</H>
      {S.on('5.12s') ? (
        <>
          {steamOn && inten > 0.001 ? (
            <Fx x={190} y={200} w={640} h={290} style={{opacity: 0.85 * inten}} effects={[fractalNoise({fractalType: 'turbulent-smooth', scale: 90, complexity: 5, evolution: t * 7, offsetY: t * 4, offsetX: Math.sin(t / 20) * 30, contrast: 1.5, brightness: 0.12, amount: 1, seed: 11})]}>
              <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 42% 60% at 50% 78%, rgba(255,255,255,0.75), rgba(255,255,255,0) 100%)'}} />
            </Fx>
          ) : null}
          <In at="5.12s" x={0} y={0} from="fade"><Svg><Pan x={170} y={570} w={680} h={80} /></Svg></In>
        </>
      ) : null}
      <Mono x={230} y={474} s={s} t="2 × (3 + 1)" at="5.12s" glow={[{a: 4, b: 11, at: '6.64s', until: '11.44s'}]} sink={{a: 4, b: 11, at: '11.44s'}} />
      <Mono x={230} y={690} s={s} t="2 × 4" at="11.44s" arrow glow={[{a: 0, b: 5, at: '12.96s', until: '14.24s'}]} sink={{a: 0, b: 5, at: '14.24s'}} />
      <Mono x={230} y={800} s={s} t="8" at="14.24s" arrow c={C.gold} w8={700} />
      <In at="17.80s" x={230 + cw + 30} y={814} from="left"><Chip2 t="value" c={C.gold} mono={false} s={30} /></In>
      <Cap at="16.64s" x={230 + cw + 180} y={818} s={30} c={C.dim}>nothing left to reduce</Cap>
      {/* s3: a cold pan, x + 1 */}
      <In at="20.80s" x={0} y={0} from="fade"><Svg><Pan x={1080} y={570} w={620} h={80} c={C.slate} /></Svg></In>
      <Mono x={1220} y={474} s={s} t="x + 1" at="20.80s" />
      {S.on('22.08s') ? <Svg><line x1={1220 + cw / 2} y1={474 + s * 1.3} x2={1220 + cw / 2} y2={700} stroke={C.slate} strokeWidth={2.5} strokeDasharray="5 6" opacity={S.lin('22.08s', 10)} /></Svg> : null}
      <In at="22.08s" x={1220 - 40} y={700} from="down"><Chip2 t="x = ?" c={C.slate} s={36} /></In>
      <Cap at="24.80s" x={1080} y={790} w={700} s={34} c={C.dim}>can't finish until x has a value</Cap>
      <Banner at="27.56s" y={910} c={C.gold}>running a program means evaluating it</Banner>
      {S.on('5.12s') ? <Illus x={170} y={420} at="5.12s" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S2-2 · Names are labels, not boxes (liquidContours: a jug emptied and refilled)
export const F09: React.FC = () => {
  const S = useS();
  const JX = 470, JW = 230, JT = 360, JB = 760; // jug interior
  const M1 = 640, M2 = 500; // fill marks
  const f1 = S.on('8.08s') ? S.ease('8.08s', 22) : 0;
  const t0 = S.at('9.92s'), t1 = S.at('12.08s');
  const tip = S.f < t0 ? 0 : S.f < t0 + 14 ? (S.f - t0) / 14 : S.f < t0 + 28 ? 1 - (S.f - t0 - 14) / 14 : 0;
  const empty = clamp01((S.f - t0) / 14);
  const refill = clamp01((S.f - t0 - 26) / Math.max(1, t1 - t0 - 26));
  const level = S.f < t0 ? lerp(JB, M1, f1) : S.f < t0 + 26 ? lerp(M1, JB, empty) : lerp(JB, M2, refill);
  const fxOn = S.f >= t0 && S.f < t1;
  const ang = -38 * Math.sin(Math.PI / 2 * tip);
  const drip = S.on('13.76s') ? S.ease('13.76s', 24) : 0;
  const drift = S.on('23.84s') ? S.ease('23.84s', 30) : 0;
  const tag = S.on('32.56s') ? S.sp('32.56s') : 0;
  return (
    <>
      <H color={C.slate}>Names are labels, not boxes</H>
      <In at="0.24s" x={100} y={240} w={830} h={640} from="fade">
        <Card color={C.slate} soft pad="22px 34px">
          <div style={{...txt(30, 700, C.slate), letterSpacing: 1}}>most languages</div>
          {['x = 1', 'x = 2', 'save(x)'].map((l, i) => <div key={i} style={{...txt(44, 500, C.slate, true), marginTop: i ? 14 : 30}}>{l}</div>)}
        </Card>
      </In>
      {S.on('0.24s') ? <Illus x={110} y={892} t="sketch" at="0.24s" /> : null}
      {S.on('6.24s') ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transformOrigin: `${JX + JW}px ${JT}px`, transform: `rotate(${ang}deg)`, opacity: S.lin('6.24s', 12)}}>
          {/* the liquid */}
          <div style={{position: 'absolute', left: JX, top: level, width: JW, height: Math.max(0, JB - level), background: rgba(C.blue, 0.45), borderRadius: '0 0 18px 18px'}} />
          {fxOn && JB - level > 1 ? (
            <Fx x={JX} y={JT} w={JW} h={JB - JT} style={{clipPath: `inset(${Math.max(0, level - JT)}px 0 0 0 round 0 0 18px 18px)`}}
              effects={[liquidContours({firstColor: '#6aa9ff', secondColor: '#1d3a66', spacing: 34, scale: 160, complexity: 0.35, smoothness: 0.8, seed: 5, offsetX: (S.f - t0) * 3, offsetY: (S.f - t0) * 1.5, phase: (S.f - t0) * 0.06})]}>
              <div style={{position: 'absolute', inset: 0, background: C.blue}} />
            </Fx>
          ) : null}
          <Svg>
            <path d={`M${JX - 6},${JT - 20} L${JX - 6},${JB - 10} Q${JX - 6},${JB + 8} ${JX + 14},${JB + 8} L${JX + JW - 14},${JB + 8} Q${JX + JW + 6},${JB + 8} ${JX + JW + 6},${JB - 10} L${JX + JW + 6},${JT - 4} L${JX + JW + 40},${JT - 30}`} fill="none" stroke={INK} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round" />
            <path d={`M${JX - 6},${JT + 30} Q${JX - 90},${JT + 50} ${JX - 70},${JT + 150} Q${JX - 60},${JT + 220} ${JX - 6},${JT + 230}`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
            {[[M1, '1'], [M2, '2']].map(([y, l]) => <g key={l as string}><line x1={JX + JW - 50} x2={JX + JW + 4} y1={y as number} y2={y as number} stroke={INK} strokeWidth={3} /><text x={JX + JW - 62} y={(y as number) + 10} textAnchor="end" fill={C.text} fontFamily={MONO} fontSize={30}>{l}</text></g>)}
            <text x={JX + 50} y={JB - 60} fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={64}>x</text>
          </Svg>
        </div>
      ) : null}
      {S.on('6.24s') ? <Cap at="6.24s" x={JX - 90} y={JB + 30} w={400} center s={26} c={C.dim}>a box in memory</Cap> : null}
      {S.on('13.76s') ? (
        <Svg>
          <path d={`M${JX + JW + 40},${JT - 30} Q${JX + JW + 130},${JT - 40} ${JX + JW + 120},${JT + 240}`} fill="none" stroke={C.red} strokeWidth={4} strokeDasharray="10 10" opacity={drip} />
          <circle cx={JX + JW + 120} cy={lerp(JT - 30, JT + 240, drip)} r={9} fill={C.red} opacity={drip < 1 ? 1 : 0} />
          <Icon k="file" x={JX + JW + 120} y={JT + 330} s={100} c={C.red} o={drip} />
        </Svg>
      ) : null}
      <Cap at="17.52s" x={JX + JW + 20} y={JT + 400} w={200} center s={34} c={C.red} plain w8={700}>side effect</Cap>
      {/* s2: Lean */}
      <In at="s2" x={990} y={240} w={830} h={640} from="fade">
        <Card color={C.blue} soft pad="22px 34px"><div style={{...txt(30, 700, C.blue), letterSpacing: 1}}>Lean</div></Card>
      </In>
      <Editor x={1030} y={320} w={480} s={38} at="20.16s" lines={['def x : Nat := 1']} />
      <In at="22.88s" x={1220} y={590} from="pop"><div style={{...txt(84, 800, C.gold, true), border: `4px solid ${C.gold}`, borderRadius: 16, padding: '6px 34px', background: mix(C.bg, C.gold, 0.15)}}>1</div></In>
      {S.on('23.84s') ? <div style={{position: 'absolute', left: lerp(1720, 1430, drift), top: 600, ...txt(70, 700, C.slate, true), border: `3px dashed ${C.slate}`, borderRadius: 14, padding: '2px 26px', opacity: Math.sin(Math.PI * drift) * 0.9}}>2</div> : null}
      <Cap at="27.44s" x={1030} y={780} w={760} s={34} c={C.green} plain w8={700}>never reassigned · no side effects</Cap>
      {tag > 0 ? (
        <>
          <Svg><path d={`M1222,612 Q1190,640 1150,640`} fill="none" stroke={INK} strokeWidth={2.5} opacity={tag} /></Svg>
          <div style={{position: 'absolute', left: 1030, top: 610, transform: `rotate(${-10 * tag}deg) scale(${0.6 + 0.4 * tag})`, opacity: Math.min(1, tag * 1.5), ...txt(40, 700, '#2b2a26', true), background: '#efe6d2', borderRadius: '6px 18px 18px 6px', padding: '2px 22px 2px 30px', boxShadow: '0 4px 12px rgba(0,0,0,0.4)'}}>
            <span style={{position: 'absolute', left: 9, top: '42%', width: 10, height: 10, borderRadius: 5, background: '#16181d'}} />x
          </div>
        </>
      ) : null}
      <Banner at="33.84s" y={910} c={C.text}>names are labels, not boxes</Banner>
    </>
  );
};

// ---------------------------------------------------------------- S2-3 · Swap equals for equals (three bowls on a kitchen scale, one reading)
const ScaleSvg: React.FC<{x: number; y: number; reading: string}> = ({x, y, reading}) => (
  <g>
    <ellipse cx={x + 230} cy={y} rx={200} ry={26} fill="#1b1e24" stroke={INK} strokeWidth={3.5} />
    <rect x={x + 215} y={y + 26} width={30} height={40} fill="#1b1e24" stroke={INK} strokeWidth={3} />
    <path d={`M${x + 40},${y + 66} L${x + 420},${y + 66} L${x + 460},${y + 250} L${x},${y + 250} Z`} fill="#1d2027" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
    <rect x={x + 140} y={y + 110} width={180} height={96} rx={10} fill="#0d1a14" stroke={rgba(C.green, 0.6)} strokeWidth={3} />
    <text x={x + 230} y={y + 182} textAnchor="middle" fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={64}>{reading}</text>
  </g>
);
export const F10: React.FC = () => {
  const S = useS();
  const s = 56, cw = s * 0.6, X = 140;
  const rows: {t: string; at: string; y: number}[] = [{t: '10 - (2 + 2)', at: '3.20s', y: 320}, {t: '10 - (3 + 1)', at: '12.64s', y: 440}, {t: '10 - 4', at: '14.20s', y: 560}];
  const bowls = [{t: '(2 + 2)', at: 's1'}, {t: '(3 + 1)', at: '7.96s'}, {t: '4', at: '9.60s'}];
  let cur = -1; bowls.forEach((b, i) => { if (S.on(b.at)) cur = i; });
  const row3 = S.on('10.88s');
  const green = S.on('16.96s') ? S.lin('16.96s', 12) : 0;
  const SX = 1200, SY = 400;
  return (
    <>
      <H color={C.gold}>Swap equals for equals</H>
      {rows.map((r, i) => (
        <React.Fragment key={i}>
          <Mono x={X} y={r.y} s={s} t={r.t} at={r.at} from={i ? 'right' : 'up'}
            box={i === 1 ? [{a: 0, b: 2, at: '30.72s'}, {a: 5, b: 12, at: S.at('30.72s', 8)}, {a: 6, b: 7, at: S.at('30.72s', 16), c: C.gold}, {a: 10, b: 11, at: S.at('30.72s', 22), c: C.gold}] : []} />
          <Mono x={X + 16 * cw} y={r.y} s={s} t="6" arrow at={i ? r.at : '5.76s'} d={i ? 6 : 0} c={mix(C.gold, C.green, green)} w8={700} />
        </React.Fragment>
      ))}
      {S.on('s1') ? (
        <>
          <In at="s1" x={0} y={0} from="fade"><Svg><ScaleSvg x={SX} y={SY} reading={cur >= 0 && !row3 ? '4' : row3 ? '4' : ''} /></Svg></In>
          {!row3 && cur >= 0 ? (
            <div key={cur} style={{position: 'absolute', left: SX + 230 - 150, top: SY - 110 - (1 - S.sp(bowls[cur].at)) * 120, width: 300, textAlign: 'center', opacity: Math.min(1, S.sp(bowls[cur].at) * 2)}}>
              <div style={{...txt(40, 700, C.text, true)}}>{bowls[cur].t}</div>
              <svg width={300} height={70} style={{display: 'block'}}><path d="M40,6 A110,60 0 0 0 260,6 Z" fill="#1b1e24" stroke={INK} strokeWidth={3} /></svg>
            </div>
          ) : null}
          {row3 ? bowls.map((b, i) => (
            <In key={i} at="10.88s" d={i * 4} x={SX - 60 + i * 210} y={SY + 300} w={200} from="up">
              <div style={{textAlign: 'center'}}>
                <svg width={200} height={60} style={{display: 'block'}}><path d="M20,6 A80,50 0 0 0 180,6 Z" fill="#1b1e24" stroke={INK} strokeWidth={3} /></svg>
                <div style={{...txt(32, 600, C.text, true), marginTop: 6}}>{b.t}</div>
                <div style={{...txt(40, 800, C.gold, true)}}>4</div>
              </div>
            </In>
          )) : null}
          <Illus x={SX + 300} y={SY - 160} at="s1" />
        </>
      ) : null}
      <Cap at="28.08s" x={X} y={700} s={34} c={C.dim}>nothing else going on</Cap>
      <Cap at="30.72s" x={X} y={760} s={34} c={C.dim}>each piece can be understood on its own</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S2-4 · #eval, and the order of operations (the tighter operator pulls its numbers close)
export const F11: React.FC = () => {
  const S = useS();
  const line = typed(S, '#eval', '5.36s') + typed(S, ' 1 + 2 * 5', '6.72s');
  const s = 64, cw = s * 0.6, X = 200, Y1 = 560;
  const tight = S.on('14.16s') ? S.ease('14.16s', 16) : 0;
  const sink = S.on('17.76s') ? S.ease('17.76s', 18) : 0;
  const drop = S.on('s2') ? S.sp('s2') : 0;
  const br = S.on('24.48s') ? S.ease('24.48s', 18) : 0;
  const g = (t: string, c: string) => <span style={{color: c}}>{t}</span>;
  return (
    <>
      <H color={C.blue}>#eval, and the order of operations</H>
      <Editor x={100} y={250} w={560} s={44} at="2.56s" lines={[line || ' ']} info={{w: 260, at: 's1', reps: [{line: 1, at: '10.40s', t: '11'}]}} />
      {S.on('s2') ? (
        <div style={{position: 'absolute', left: X, top: Y1 - (1 - drop) * 120, opacity: Math.min(1, drop * 1.5) * (S.on('17.76s', 22) ? 1 - 0.55 * S.lin('17.76s', 8, 22) : 1), height: s * 1.4, display: 'flex', alignItems: 'center', fontFamily: MONO, fontSize: s, color: C.text, whiteSpace: 'pre'}}>
          {g('1', C.gold)}{' + '}
          <span style={{display: 'inline-flex', alignItems: 'center', border: `3px solid ${rgba(C.gold, tight)}`, borderRadius: 12, background: rgba(C.gold, 0.14 * tight), padding: `0 ${6 * tight}px`, transform: `translateY(${sink < 1 ? sink * s * 0.6 : 0}px)`, opacity: sink < 1 ? 1 - sink : 1}}>
            {g('2', C.gold)}<span style={{display: 'inline-block', width: cw * (1 - tight * 0.75)}} />*<span style={{display: 'inline-block', width: cw * (1 - tight * 0.75)}} />{g('5', C.gold)}
          </span>
        </div>
      ) : null}
      <Mono x={X} y={Y1 + 110} s={s} t="1 + 10" at="17.76s" arrow glow={[{a: 0, b: 6, at: '19.20s', until: '20.04s'}]} />
      <Mono x={X} y={Y1 + 220} s={s} t="11" at="20.04s" arrow c={C.gold} w8={700} />
      {S.on('21.20s') ? (
        <div style={{position: 'absolute', left: X + 3 * cw + 40, top: Y1 + 220, height: s * 1.4, display: 'flex', alignItems: 'center', opacity: S.lin('21.20s', 8)}}>
          <span style={{position: 'relative', ...txt(s, 500, C.slate, true)}}>15
            <span style={{position: 'absolute', left: -6, top: '50%', height: 5, width: (2 * cw + 12) * S.ease('21.20s', 10, 6), background: C.red, borderRadius: 3}} /></span>
        </div>
      ) : null}
      {/* s3: a caption line (arithmetic, not Lean): brackets make the + pull tight */}
      {S.on('24.48s') ? (
        <div style={{position: 'absolute', left: 1000, top: 600, fontFamily: MONO, fontSize: 56, whiteSpace: 'pre', color: C.text, display: 'flex', alignItems: 'center', opacity: S.lin('24.48s', 8)}}>
          <span style={{display: 'inline-block', transform: `translateX(${(1 - br) * -50}px)`, opacity: br, color: C.violet}}>(</span>
          <span style={{display: 'inline-flex', border: `3px solid ${rgba(C.gold, br)}`, borderRadius: 12, padding: `0 ${6 * br}px`}}>
            {g('1', C.gold)}<span style={{display: 'inline-block', width: 33.6 * (1 - br * 0.75)}} />+<span style={{display: 'inline-block', width: 33.6 * (1 - br * 0.75)}} />{g('2', C.gold)}
          </span>
          <span style={{display: 'inline-block', transform: `translateX(${(1 - br) * 50}px)`, opacity: br, color: C.violet}}>)</span>
          {' * '}{g('5', C.gold)}{' ⇒ '}{g('15', C.gold)}
        </div>
      ) : null}
      {S.on('24.48s') ? <Illus x={1000} y={556} t="arithmetic, on paper" at="24.48s" /> : null}
      <Cap at="26.40s" x={1000} y={700} s={34} c={C.dim}>brackets first, when you want them</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S2-5 · A space means "apply" (a bench scraper sweeps the brackets off the board)
export const F12: React.FC = () => {
  const S = useS();
  const s = 110, cw = s * 0.6, X = 240, Y = 300;
  const chars = ['f', '(', 'x', ',', ' ', 'y', ')'];
  const junk = [1, 3, 6];
  const sIn = S.on('12.08s') ? S.ease('12.08s', 14) : 0;
  const sw = S.on('13.04s') ? S.ease('13.04s', 22) : 0;
  const scrX = S.on('13.04s') ? lerp(X - 70, X + 8 * cw + 40, sw) : lerp(-120, X - 70, sIn);
  const close = S.on('13.04s') ? S.ease('13.04s', 16, 12) : 0;
  const brL = S.on('8.40s') ? S.lin('8.40s', 10) : 0, coL = S.on('9.92s') ? S.lin('9.92s', 10) : 0;
  const BX1 = X + 8 * cw + 30;
  return (
    <>
      <H color={C.blue}>A space means "apply"</H>
      {S.on('5.52s') ? (
        <>
          <Svg><rect x={X - 60} y={Y + s * 1.3} width={BX1 - X + 60} height={26} rx={8} fill="#2a2620" stroke={rgba(INK, 0.7)} strokeWidth={3} opacity={S.lin('5.52s', 12)} /></Svg>
          {chars.map((ch, i) => {
            const isJ = junk.includes(i);
            let x = X + i * cw, y = Y, rot = 0, o = S.lin('5.52s', 12);
            let col = C.slate;
            if (isJ && (i === 3 ? coL : brL) > 0) col = mix(C.slate, C.gold, i === 3 ? coL : brL);
            if (isJ && S.on('13.04s')) {
              const hit = clamp01((scrX - (X + i * cw)) / 40);
              const fall = clamp01((S.f - S.at('13.04s') - 4 - i * 1.5) / 22);
              x = Math.max(x, scrX + 10) + (hit > 0 ? fall * 80 : 0);
              if (x > BX1 - 10 || fall > 0.4) { y = Y + fall * fall * 500; rot = fall * 160; }
              o *= 1 - clamp01((fall - 0.5) * 2);
            }
            if (!isJ && i === 5) x = lerp(X + 5 * cw, X + 4 * cw, close);
            if (ch === ' ') return null;
            return <div key={i} style={{position: 'absolute', left: x, top: y, ...txt(s, 500, isJ ? col : mix(C.slate, C.text, close), true), lineHeight: `${s * 1.3}px`, opacity: o, transform: `rotate(${rot}deg)`}}>{ch}</div>;
          })}
          {!S.on('13.04s') ? <><Cap at="5.52s" x={X + 8 * cw + 80} y={Y + 50} s={32} c={C.slate}>most languages</Cap><Illus x={X + 8 * cw + 80} y={Y + 110} t="sketch" at="5.52s" /></> : null}
        </>
      ) : null}
      {sIn > 0 && sw < 1 ? (
        <div style={{position: 'absolute', left: scrX, top: Y - 40, width: 40, height: 200, opacity: sIn * (1 - clamp01((sw - 0.85) * 7))}}>
          <div style={{position: 'absolute', left: 6, top: 0, width: 28, height: 60, borderRadius: 8, background: '#5b4a3a', border: `2px solid ${INK}`}} />
          <div style={{position: 'absolute', left: 14, top: 58, width: 12, height: 142, background: 'linear-gradient(90deg, #8d96a6, #e3e7ee, #8d96a6)', border: `1.5px solid ${INK}`, borderRadius: 2}} />
        </div>
      ) : null}
      <Cap at="14.08s" x={X + 6 * cw} y={Y + 46} s={42} c={C.blue} plain w8={700}>Lean: a space means apply</Cap>
      {S.on('12.08s') ? <Illus x={X - 60} y={Y + s * 1.3 + 40} at="12.08s" /> : null}
      {/* s2 */}
      <Mono x={140} y={580} s={40} t={'String.append("Hello, ", "Lean!")'} c={C.slate} at="17.76s" strike={[{a: 0, b: 34, at: '21.28s'}]} />
      <In at="17.76s" x={140 + 35 * 24 + 30} y={590} from="fade"><Chip2 t="not Lean" c={C.slate} mono={false} s={26} /></In>
      <Editor x={100} y={700} w={960} s={40} at="22.80s" lines={['#eval String.append "Hello, " "Lean!"']}
        marks={[{at: '24.48s', line: 1, a: 20, b: 29, c: C.gold}, {at: '25.68s', line: 1, a: 30, b: 37, c: C.gold}]}
        info={{w: 420, at: '28.96s', reps: [{line: 1, at: '30.00s', t: '"Hello, Lean!"'}]}} />
    </>
  );
};

// ---------------------------------------------------------------- S2-6 · Calls inside calls (a bowl inside a bowl)
export const F13: React.FC = () => {
  const S = useS();
  const s = 34, cw = s * 0.6, X = 140, LY = 540;
  const R1 = {x: 820, y: 330}, R2 = {x: 1180, y: 330};
  const T1 = 'String.append "great " String.append "oak " "tree"';
  const T2 = 'String.append "great " (String.append "oak " "tree")';
  const items = [{t: '"great "', a: 14}, {t: 'String.append', a: 23}, {t: '"oak "', a: 37}, {t: '"tree"', a: 44}];
  const fly = S.on('10.16s') ? S.lin('10.16s', 34) : 0;
  const sw = S.on('13.20s');
  const bowlDrop = S.on('14.96s') ? S.sp('14.96s') : 0;
  const redex = S.on('17.60s') ? S.lin('17.60s', 10) : 0;
  return (
    <>
      <H color={C.blue}>Calls inside calls</H>
      <Mono x={X} y={290} s={48} t="String.append" at="1.60s" />
      <Cap at="1.60s" d={6} x={X} y={366} s={30} c={C.dim}>takes two arguments</Cap>
      {S.on('1.60s') ? (
        <Svg>
          {[R1, R2].map((r, i) => <ellipse key={i} cx={r.x} cy={r.y} rx={160} ry={52} fill="none" stroke={rgba(INK, 0.7)} strokeWidth={3} strokeDasharray="12 9" opacity={S.lin('1.60s', 12, i * 4)} />)}
        </Svg>
      ) : null}
      {/* s1: no brackets */}
      {S.on('s1') && !S.on('13.20s', 10) ? (
        <div style={{opacity: 1 - (sw ? S.lin('13.20s', 10) : 0)}}>
          <In at="s1" x={X - 16} y={LY - 8} w={T1.length * cw + 32} h={s * 1.4 + 16} from="fade"><div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 10, border: `2.5px solid ${C.red}`, background: rgba(C.red, 0.06)}} /></In>
          <Mono x={X} y={LY} s={s} t={T1} at="s1" glow={[{a: 23, b: 36, at: '6.16s', c: C.red}]} />
          {fly > 0 ? items.map((it, i) => {
            const land = i < 2;
            const x0 = X + it.a * cw, y0 = LY + 90;
            const tgt = i === 0 ? R1 : R2;
            const p = clamp01(fly * 1.4 - i * 0.12);
            let x = lerp(x0, tgt.x - 80, p), y = lerp(y0, tgt.y - 22, p) - Math.sin(Math.PI * p) * 80;
            let o = 1, rot = 0, c = C.text;
            if (!land) {
              const q = clamp01((fly * 1.4 - i * 0.12 - 1) / 0.6);
              x += q * 200 + (i - 2) * 30; y += q * q * 340; rot = q * 140; o = 1 - q; c = C.red;
              if (p >= 1) c = C.red;
            }
            return <div key={i} style={{position: 'absolute', left: x, top: y, transform: `rotate(${rot}deg)`, opacity: o, display: 'flex', gap: 8, alignItems: 'center'}}>
              <span style={{...txt(22, 800, C.bg), background: land ? C.text : C.red, borderRadius: 999, width: 30, height: 30, display: 'inline-flex', alignItems: 'center', justifyContent: 'center'}}>{i + 1}</span>
              <span style={{...txt(26, 600, c, true), border: `2px solid ${rgba(c, 0.7)}`, borderRadius: 8, padding: '0 8px', background: '#1b1e24'}}>{paintLean(it.t, i)}</span>
            </div>;
          }) : null}
          <Cap at="11.92s" x={R1.x - 160} y={420} w={520} center s={34} c={C.red} plain w8={700}>four arguments? it takes two</Cap>
        </div>
      ) : null}
      {/* s2: brackets */}
      {sw ? (
        <>
          <Mono x={X} y={LY} s={s} t={T2} at="13.20s" from="fade"
            glow={[{a: 23, b: 52, at: '17.60s', until: '18.36s'}]} sink={{a: 23, b: 52, at: '18.36s'}} />
          <In at="13.20s" x={X + 23 * cw - 10} y={LY + 18} w={29 * cw + 20} h={s * 1.4} from="fade">
            <div style={{width: '100%', height: '100%', border: `3px solid ${INK}`, borderTop: 'none', borderRadius: '0 0 50% 50% / 0 0 70% 70%', opacity: S.on('18.36s') ? 1 - S.lin('18.36s', 12) : 0.85}} />
          </In>
          <In at="13.20s" x={R1.x - 70} y={R1.y - 24} from="pop"><div style={{...txt(30, 600, C.gold, true)}}>"great "</div></In>
          {S.on('14.96s') ? (
            <div style={{position: 'absolute', left: R2.x - 60, top: R2.y - 40 - (1 - bowlDrop) * 140, opacity: Math.min(1, bowlDrop * 2) * (S.on('18.36s') ? 1 - S.lin('18.36s', 10) : 1), textAlign: 'center', width: 120}}>
              <div style={{...txt(26, 700, redex > 0 ? C.gold : C.text, true)}}>( … )</div>
              <svg width={120} height={36} style={{display: 'block'}}><path d="M10,4 A50,30 0 0 0 110,4 Z" fill={rgba(C.gold, 0.25 * redex)} stroke={redex > 0 ? C.gold : INK} strokeWidth={3} /></svg>
            </div>
          ) : null}
          {S.on('18.36s') ? <In at="18.36s" x={R2.x - 80} y={R2.y - 24} from="pop"><div style={{...txt(30, 600, C.gold, true)}}>"oak tree"</div></In> : null}
          <Cap at="14.96s" x={R2.x - 160} y={420} w={320} center s={28} c={C.dim}>one argument</Cap>
          {S.on('13.20s') ? <Illus x={X + 23 * cw} y={LY + 80} at="13.20s" /> : null}
        </>
      ) : null}
      <Mono x={X} y={LY + 130} s={s} t={'String.append "great " "oak tree"'} at="18.36s" arrow glow={[{a: 0, b: 33, at: '20.48s', until: '21.20s'}]} />
      <Mono x={X} y={LY + 230} s={s} t={'"great oak tree"'} at="21.20s" arrow />
      <Cap at="24.24s" x={X} y={LY + 340} s={32} c={C.dim}>like (1 + 2) * 5: brackets first</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S2-7 · "if" is an expression (two pans on two burners)
export const F14: React.FC = () => {
  const S = useS();
  const s = 32, X = 140, RY = 610, step = 92;
  const off = S.on('26.08s') ? S.ease('26.08s', 16) : 0;
  const tipP = S.on('28.84s') ? S.ease('28.84s', 14) : 0;
  const flyP = S.on('28.84s') ? S.ease('28.84s', 22, 8) : 0;
  const pans = S.on('21.80s') ? S.ease('21.80s', 16) : 0;
  const SLX = X, SLY = 478;
  const P1 = {x: 1200, y: 470}, P2 = {x: 1560, y: 470};
  return (
    <>
      <H color={C.violet}>"if" is an expression</H>
      <Cap at="3.20s" x={X} y={246} s={24} c={C.slate} plain w8={700} out={S.at('12.40s', 14)}>STATEMENT</Cap>
      <Mono x={X} y={280} s={34} t="if (c) { … } else { … }" c={C.slate} at="3.20s" strike={[{a: 0, b: 23, at: '12.40s'}]} out={S.at('12.40s', 14)} />
      <Cap at="7.04s" x={1000} y={246} s={24} c={C.slate} plain w8={700} out="20.08s">EXPRESSION</Cap>
      <Mono x={1000} y={280} s={34} t="c ? a : b" c={C.slate} at="7.04s" out="20.08s" />
      <In at="10.72s" x={X + 23 * 20.4 + 24} y={286} out={S.at('12.40s', 14)} from="pop"><Chip2 t="C" c={C.slate} s={24} mono={false} /></In>
      <In at="10.72s" x={1000 + 9 * 20.4 + 24} y={286} out="20.08s" from="pop"><Chip2 t="C" c={C.slate} s={24} mono={false} /></In>
      {S.on('3.20s') && !S.on('20.08s') ? <Illus x={1400} y={246} t="sketch" at="3.20s" /> : null}
      <Mono x={X} y={370} s={44} t="if c then a else b" at="13.76s" />
      <In at="17.52s" x={SLX} y={SLY} w={420} h={64} from="fade">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', border: `3px dashed ${C.gold}`, borderRadius: 12, background: rgba(C.gold, 0.06), display: 'flex', alignItems: 'center', paddingLeft: 18}}>
          {!S.on('28.84s', 26) ? <span style={txt(28, 600, rgba(C.gold, 0.8))}>one value</span> : null}
        </div>
      </In>
      {S.on('28.84s', 22) ? <div style={{position: 'absolute', left: SLX + 150, top: SLY + 6, ...txt(36, 700, C.gold, true)}}>"no"</div> : null}
      {/* the two pans */}
      {pans > 0 ? (
        <div style={{opacity: pans}}>
          <Svg>
            <Burner cx={P1.x} cy={P1.y + 60} r={120} lit={1 - off} />
            <Burner cx={P2.x} cy={P2.y + 60} r={120} lit={1} />
            <g transform={`translate(0 ${-26 * off})`} opacity={1 - 0.6 * off}><Pan x={P1.x - 130} y={P1.y} w={260} h={44} handle={false} /></g>
            <g transform={`rotate(${-40 * tipP} ${P2.x - 130} ${P2.y})`}><Pan x={P2.x - 130} y={P2.y} w={260} h={44} handle={false} /></g>
            <text x={P1.x} y={P1.y - 70 - 26 * off} textAnchor="middle" fill={C.violet} fontFamily={MONO} fontWeight={700} fontSize={32} opacity={1 - 0.6 * off}>then</text>
            <text x={P2.x + 40} y={P2.y - 120} textAnchor="middle" fill={C.violet} fontFamily={MONO} fontWeight={700} fontSize={32}>else</text>
          </Svg>
          <div style={{position: 'absolute', left: P1.x - 60, top: P1.y - 50 - 26 * off, width: 120, textAlign: 'center', ...txt(34, 700, C.gold, true), opacity: 1 - 0.6 * off}}>"yes"</div>
          {!S.on('28.84s', 22) ? <div style={{position: 'absolute', left: lerp(P2.x - 60, SLX + 150, flyP), top: lerp(P2.y - 50, SLY + 6, flyP) - Math.sin(Math.PI * flyP) * 120, width: 120, textAlign: flyP > 0 ? 'left' : 'center', ...txt(34, 700, C.gold, true)}}>"no"</div> : null}
          <Illus x={P2.x + 40} y={P2.y + 110} at="21.80s" />
        </div>
      ) : null}
      <Mono x={X} y={RY} s={s} t={'String.append "it is " (if 1 > 2 then "yes" else "no")'} at="20.08s" glow={[{a: 27, b: 32, at: '21.80s', until: '24.80s'}]} />
      <Mono x={X} y={RY + step} s={s} t={'String.append "it is " (if false then "yes" else "no")'} at="24.80s" arrow glow={[{a: 23, b: 54, at: '26.08s', until: '30.48s'}]} />
      <Mono x={X} y={RY + 2 * step} s={s} t={'String.append "it is " "no"'} at="30.48s" arrow />
      <Mono x={X} y={RY + 3 * step} s={s} t={'"it is no"'} at="32.00s" arrow />
    </>
  );
};

// ---------------------------------------------------------------- S2-8 · Lean says no: a missing argument (an empty plate at the pass)
export const F15: React.FC = () => {
  const S = useS();
  const s = 34, EX = 100, EY = 270;
  const G = geo(EX, EY, s);
  const line = typed(S, '#eval String.append "it is "', '2.08s');
  const cursorOn = S.on('2.08s', 26) && !S.on('s2') && (S.f % 30) < 16;
  const plate = S.on('23.04s') ? S.ease('23.04s', 22) : 0;
  return (
    <>
      <H color={C.red}>Lean says no: a missing argument</H>
      <Editor x={EX} y={EY} w={720} s={s} at="0.80s" lines={[line || ' ']} />
      {cursorOn ? <div style={{position: 'absolute', left: G.col(28) + 2, top: G.row(0) + 8, width: 3, height: G.lh - 16, background: C.text}} /> : null}
      <NopeM x={840} y={EY} w={980} s={26} at="6.24s"
        msg={['Could not synthesize a `ToExpr`, `Repr`, or `ToString`', 'instance for type', '  String → String']}
        marks={[{line: 3, a: 2, b: 17, at: '10.40s', c: C.red}]} plain="Lean can't print a function" plainAt={S.at('10.40s', 14)} />
      <Recipe x={EX} y={560} w={720} s={34} name="String.append" at="14.28s"
        rows={[{k: 'needs', t: '"it is "', at: '14.28s'}, {k: 'needs', blank: true, at: '19.44s', pulse: ['24.56s']}, {k: 'makes', t: 'String', at: '19.44s'}]} />
      {plate > 0 ? (
        <>
          <Svg>
            <line x1={1000} y1={800} x2={1820} y2={800} stroke={rgba(INK, 0.7)} strokeWidth={6} strokeLinecap="round" />
            <g transform={`translate(${(1 - plate) * 500} 0)`} opacity={Math.min(1, plate * 1.5)}><Plate cx={1350} cy={770} r={170} /></g>
          </Svg>
          <Cap at="23.04s" x={1000} y={830} w={820} center s={32} c={C.dim}>a value can be served; a recipe still waiting can't</Cap>
          <Illus x={1000} y={640} at="23.04s" />
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S2-9 · Your turn: two ways to nest (pause beat 1)
export const F16: React.FC = () => {
  const S = useS();
  const s = 40, cw = s * 0.6, X = 140, Y1 = 420, Y2 = 540;
  const st1 = S.on('14.98s'), st2 = S.on('14.98s', 22);
  const merge = S.on('17.18s') ? S.ease('17.18s', 20) : 0;
  const tileY = (y: number) => lerp(y, (Y1 + Y2) / 2, merge);
  const L = [
    {y: Y1, t0: 'String.append "A" (String.append "B" "C")', t1: 'String.append "A" "BC"', ring: [18, 41] as [number, number], r1: [14, 22] as [number, number]},
    {y: Y2, t0: 'String.append (String.append "A" "B") "C"', t1: 'String.append "AB" "C"', ring: [14, 37] as [number, number], r1: [14, 22] as [number, number]},
  ];
  const third = S.on('26.74s') ? 'if false then "equal" else "not equal"' : 'if 3 == 4 then "equal" else "not equal"';
  return (
    <>
      <H color={C.gold}>Your turn: two ways to nest</H>
      <Ring x={1760} y={190} />
      <Cap at="7.76s" x={X} y={300} s={46} c={C.gold} plain w8={700}>What does each one evaluate to?</Cap>
      {L.map((l, i) => {
        if (!st2) return (
          <React.Fragment key={i}>
            <Mono x={X} y={l.y} s={s} t={st1 ? l.t1 : l.t0} at="2.48s" d={i * 4} box={st1 ? [] : [{a: l.ring[0], b: l.ring[1], at: '3.60s', c: C.gold}]}
              glow={st1 ? [{a: l.r1[0], b: l.r1[1], at: '14.98s', c: C.gold}] : []} />
          </React.Fragment>
        );
        const hide = i === 1 && merge >= 1;
        return hide ? null : (
          <div key={i} style={{position: 'absolute', left: X, top: tileY(l.y), display: 'flex', alignItems: 'center', gap: 20, opacity: i === 1 ? 1 - 0.0 * merge : 1}}>
            <div style={{...txt(52, 800, C.gold, true), border: `3px solid ${C.gold}`, borderRadius: 14, padding: '2px 26px', background: mix(C.bg, C.gold, 0.15), transform: `scale(${0.7 + 0.3 * S.ease('14.98s', 12, 22)})`}}>"ABC"</div>
            {merge < 1 ? <div style={{...txt(44, 800, C.green), opacity: 1 - merge}}>✓</div> : null}
          </div>
        );
      })}
      <Cap at="18.90s" x={X + 330} y={(Y1 + Y2) / 2 + 10} s={40} c={C.green} plain w8={700}>the grouping changed; the value didn't</Cap>
      <Mono x={X} y={740} s={s} t={third} at="21.70s" glow={S.on('26.74s') ? [{a: 3, b: 8, at: '26.74s', until: '28.82s', c: C.gold}, {a: 27, b: 38, at: '28.82s', c: C.gold}] : []} />
      <Mono x={X} y={840} s={s} t={'"not equal"'} at="29.94s" arrow c={C.green} w8={700} />
    </>
  );
};
void FONT; void Arrow; void Tick;
