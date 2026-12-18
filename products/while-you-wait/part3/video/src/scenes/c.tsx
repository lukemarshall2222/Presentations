// Asking, part two: not a loop, the call boy, nobody to call.
import React from 'react';
import {blur} from '@remotion/effects/blur';
import {C, FONT, Svg, useS, rgba, Ring} from '../kit';
import {RustCard, TerminalCard, termGeom} from '../rustkit';
import {Lab, Illus, Fx, useGapDim, Question} from '../motifs';
import {Backstage, Door, Manager, CallBoy, Fig, ArmOut, Panel, Slate, Bulb, Reminder, TraitCard, Tx, track, costume, knock, mono, lerp, smooth, clamp01, mix, dk, PAPER, WOOD, WOOD2, WOODD, CHALK} from '../world';
import {BUSY_LOOP, FORGETFUL, NO_WAKE_R, text} from '../code';

const fmt = (n: number) => Math.round(n).toLocaleString('en-US');

// ------------------------------------------------------------------ S0105 Not a loop
export const S0105: React.FC = () => {
  const S = useS();
  const P = {x: 820, y: 190, w: 1040, h: 810}, FL = 930, BX = 1600, MX = 1420, ms = 0.8;
  const t0 = S.at('loop', 20), tT = S.at('take'), tC = S.at('count'), tB = S.at('busier');
  // knocks: slow, then quicker, then a blur of knocks
  const gapF = S.f < tT ? 12 : S.f < tC ? lerp(12, 3, clamp01((S.f - tT) / (tC - tT))) : 2;
  let n = 0, ph = 0;
  if (S.f >= t0) {
    // integrate the rate so the phase stays continuous
    const a = Math.min(S.f, tT) - t0, b = clamp01((Math.min(S.f, tC) - tT) / Math.max(1, tC - tT)), c = Math.max(0, Math.min(S.f, tB) - tC);
    ph = a / 12 + (S.f > tT ? (tC - tT) * (b / 7.5) * (1 - b * 0.0) : 0) + c / 2;
    n = Math.floor(ph);
  }
  void gapF;
  const fast = S.f >= tC && S.f < tB + 6;
  const rap = S.f >= t0 && S.f < tB ? Math.sin((ph % 1) * Math.PI) : 0;
  const u = clamp01((S.f - tT) / (tB - tT));
  const kk = 11;
  const count = S.f < t0 ? 0 : S.f < tT ? n : S.f >= tB ? 33349660 : 20 + (33349660 - 20) * ((Math.exp(kk * u) - 1) / (Math.exp(kk) - 1));
  const look = smooth(S.lin('else', 20));
  const bar = clamp01((S.f - tT) / (tB - tT));
  const smear = fast ? 1 : 0;
  return (<>
    <RustCard code={BUSY_LOOP} x={100} y={190} s={28} at="loop" />
    <Illus x={100} y={498} t="simplified" o={S.ease('loop', 12)} />
    {S.on('loop', 20) ? <>
      <Lab x={100} y={580} s={28} c={C.dim} wt={600}>{S.on('busier') ? 'polls in one second' : 'polls so far'}</Lab>
      <div style={{position: 'absolute', left: 96, top: 616, fontFamily: mono, fontSize: 92, fontWeight: 700, color: C.gold, lineHeight: 1,
        textShadow: smear && !S.on('busier') ? `0 -10px 0 ${rgba(C.gold, 0.35)}, 0 10px 0 ${rgba(C.gold, 0.35)}, 0 -20px 0 ${rgba(C.gold, 0.15)}` : undefined}}>{fmt(count)}</div>
      <Illus x={100} y={730} t="measured on one laptop" o={S.ease('count', 12)} />
    </> : null}
    {S.on('take') ? <>
      <Lab x={100} y={800} s={26} wt={600} c={C.dim} o={S.ease('take', 12)}>the thread, over that one second</Lab>
      <Svg>
        <rect x={100} y={846} width={640} height={44} rx={8} fill="none" stroke={C.line} strokeWidth={3} opacity={S.ease('take', 12)} />
        <rect x={102} y={848} width={636 * bar} height={40} rx={7} fill={C.slate} />
        <Tx x={100} y={924} s={22} a="start" c={C.dim} w={600} o={S.ease('take', 12)}>0 s</Tx><Tx x={740} y={924} s={22} a="end" c={C.dim} w={600} o={S.ease('take', 12)}>1 s</Tx>
      </Svg>
      <Lab x={100} y={946} s={26} wt={700} c={C.text} o={S.ease('else', 14)}>busy the whole time, asking</Lab>
    </> : null}
    <Reminder />
    <Svg>
      <Panel {...P} o={S.ease('loop', 16)}>
        <Backstage x0={P.x} x1={P.x + P.w} top={P.y} floor={FL} />
        {[[960, C.orange, 'rx_fut', '#5b4a7a'], [1220, C.slate, 'tx_fut', '#3f5b4f']].map(([x, c, nm], i) => (
          <Door key={i} x={x as number} y={FL} color={c as string} name={nm as string} cardM nameS={22} bulb={0.8} lit={0.5} bulbSpill={0.5} open={look * 0.62}
            room={look > 0 ? <Fig x={54} y={0} s={0.72} color={costume(c as string)} ruff turn={1} lean={-6 * look} /> : null} />
        ))}
        <Door x={BX} y={FL} color={C.blue} name="tx1_fut" cardM nameS={22} bulb={0.8} lit={0.4} bulbSpill={0.5} open={S.f >= t0 && S.f < tB && !fast ? 0.04 * rap : 0} worn={u} />
        <Manager x={MX} y={FL} s={ms} turn={1} hr={fast ? [126, -232] : [126 - (1 - rap) * 26, -232]} />
        {/* the knocking hand, become a grey shape */}
        {smear > 0 ? <g opacity={0.55}><ellipse cx={MX + 126 * ms - 8} cy={FL - 232 * ms} rx={30} ry={20} fill="#9aa0ab" /><ellipse cx={MX + 126 * ms - 24} cy={FL - 232 * ms} rx={26} ry={16} fill="#9aa0ab" opacity={0.6} /></g> : null}
        {/* each answer, a small Pending flicked out of the gap */}
        {S.f >= t0 && !fast && S.f < tB ? <Tx x={BX + 120} y={FL - 250 - (ph % 1) * 30} s={26} m c={C.gold} o={1 - (ph % 1)}>Pending</Tx> : null}
      </Panel>
    </Svg>
  </>);
};

// ------------------------------------------------------------------ S0106 The call boy
export const S0106: React.FC = () => {
  const S = useS();
  const P = {x: 60, y: 420, w: 1800, h: 580}, FL = 960, ds = 0.9, BX = 560, ms = 0.74;
  const k1 = S.at('really', 16), tC = S.at('call'), tT = S.at('timer', 20), tB = S.at('back');
  const m = track(S.f, [[0, 400], [S.at('else'), 400], [S.at('else', 50), 990], [tC + 10, 990], [tC + 56, 400]]);
  const facingLeft = S.f > tC + 10 && S.f < tC + 56;
  const k2 = tB - 10;
  const rap = Math.max(knock(S.f, k1, 2, 7), knock(S.f, k2, 2, 7));
  const gap = clamp01(S.lin(k1, 10, 14)) * (1 - S.lin('else', 10, -14));
  const arm = S.lin(k1, 14, 20) * (1 - S.lin('else', 10, -16));
  const writeP = S.lin('pending', 16, 18);
  const writing = writeP > 0 && writeP < 1;
  const fuzz = S.ease('else', 22, 8) * (1 - S.ease('call', 16, 12));
  const boy = track(S.f, [[0, 210], [tT, 210], [tT + 34, 880], [tC + 24, 880], [tC + 54, 990]]);
  const boyRap = knock(S.f, tT + 36, 3, 6);
  const wide = smooth(S.lin(k2, 16, 14));
  const ready = S.lin(k2, 14, 22);
  // the stopwatch: from the first answer to one second
  const sw0 = S.at('pending'), sw1 = tT;
  const sec = clamp01((S.f - sw0) / (sw1 - sw0));
  const swOn = S.ease('pending', 14);
  const cmp = S.ease('twice', 16);
  const door = (blurred: boolean) => (
    <Door x={BX} y={FL} s={ds} color={C.blue} name="tx1_fut" cardM nameS={22} bulb={0.85} lit={0.45} bulbSpill={blurred ? 0 : 0.5} open={Math.max(gap * 0.16, wide)}
      out={arm > 0 ? <ArmOut x={70} y={-185} p={arm} t="Pending" c={C.gold} sleeve={costume(C.blue)} w={170} /> : ready > 0 ? <ArmOut x={70} y={-185} p={ready} t="Ready" c={C.green} sleeve={costume(C.blue)} w={150} /> : null} />
  );
  const FXR = {x: BX - 130, y: 440, w: 560, h: 540};
  return (<>
    <Reminder />
    <TraitCard x={100} y={190} s={22} dimSelf={1} dimCx={1 - S.ease('cx', 14)} litCx={S.ease('cx', 14, 6)} />
    <Lab x={100} y={374} s={26} wt={600} c={C.text} o={S.ease('waker', 14)}><span style={{fontFamily: mono, color: C.text}}>cx</span> carries a <span style={{color: C.gold}}>waker</span>: a way to say <i>poll me now</i></Lab>
    <Svg>
      {/* stopwatch */}
      <g opacity={swOn} transform="translate(1370,292)">
        <rect x={-14} y={-112} width={28} height={20} rx={4} fill="#8b92a3" /><circle r={92} fill="#262b35" stroke="#8b92a3" strokeWidth={8} /><circle r={80} fill={PAPER} />
        <path d={`M0,0 L0,-80 A80,80 0 ${sec > 0.5 ? 1 : 0},1 ${80 * Math.sin(sec * 2 * Math.PI)},${-80 * Math.cos(sec * 2 * Math.PI)} Z`} fill={C.gold} opacity={0.35} />
        {Array.from({length: 10}, (_, i) => <path key={i} d={`M0,-80 v12`} stroke={dk(PAPER, 0.6)} strokeWidth={3} transform={`rotate(${i * 36})`} />)}
        <path d="M0,10 L0,-70" stroke="#b8483f" strokeWidth={5} strokeLinecap="round" transform={`rotate(${sec * 360})`} /><circle r={7} fill="#2a2620" />
        <Tx x={0} y={44} s={22} c="#2a2620" w={800}>{sec >= 1 ? '1 s' : (sec).toFixed(1) + ' s'}</Tx>
      </g>
      {/* two polls against the loop's solid bar */}
      <g opacity={cmp}>
        <Tx x={1500} y={222} s={24} a="start" c={C.dim} w={600}>in that one second</Tx>
        <Tx x={1500} y={272} s={22} a="start" c={C.dim} w={600}>loop</Tx>
        <rect x={1590} y={252} width={240} height={26} rx={5} fill={C.slate} opacity={0.35} />
        <Tx x={1500} y={336} s={22} a="start" c={C.text} w={700}>runtime</Tx>
        <path d="M1590,328 H1830" stroke={C.line} strokeWidth={3} />
        {[1590, 1830].map((x, i) => <rect key={i} x={x - 4} y={306} width={8} height={42} rx={3} fill={C.gold} opacity={clamp01(cmp * 2 - i)} />)}
        <Tx x={1710} y={380} s={24} c={C.gold} w={800}>2 polls</Tx>
      </g>
    </Svg>
    <Svg>
      <Panel {...P} o={S.ease('really', 14)}>
        <Backstage x0={P.x} x1={P.x + P.w} top={P.y} floor={FL} />
        {fuzz <= 0.001 ? door(false) : null}
        <Door x={1140} y={FL} s={ds} color={C.orange} name="rx_fut" cardM nameS={22} bulb={0.85} lit={0.45} bulbSpill={0.5} />
        <Door x={1620} y={FL} s={ds} color={C.slate} name="tx_fut" cardM nameS={22} bulb={0.85} lit={0.45} bulbSpill={0.5} />
      </Panel>
    </Svg>
    {fuzz > 0.001 ? <Fx {...FXR} effects={[blur({radius: 14 * fuzz})]}>
      <svg width={FXR.w} height={FXR.h} viewBox={`${FXR.x} ${FXR.y} ${FXR.w} ${FXR.h}`}>{door(true)}</svg>
    </Fx> : null}
    <Svg>
      <CallBoy x={boy.x} y={FL} s={0.6} turn={1} walk={boy.moving ? S.f * 0.6 : undefined} run={boy.moving}
        hr={boyRap > 0 || (S.f > tT + 34 && S.f < tC + 24) ? [70, -250 + boyRap * 14] : [40, -190]} hl={boy.moving ? undefined : [30, -190]}
        inHandL={boy.moving || S.f > tT + 34 ? undefined : <Slate x={40} y={0} s={0.9}>{writeP > 0 ? <g opacity={writeP}><circle cx={-18} cy={2} r={20 * writeP} fill={C.blue} opacity={0.85} /><text x={14} y={12} fontFamily={FONT} fontWeight={800} fontSize={30} fill={CHALK}>1</text></g> : null}</Slate>} />
      <Manager x={m.x} y={FL} s={ms} turn={facingLeft ? -1 : writing ? -0.6 : 1} flip={facingLeft} walk={m.moving ? S.f * 0.4 : undefined}
        hr={writing ? [-60 + Math.sin(S.f * 1.3) * 8, -200] : m.x < 420 && !facingLeft ? [126 - rap * 16, -222] : undefined} />
    </Svg>
    <Lab x={410} y={442} w={300} center s={24} wt={600} c={C.dim} o={S.ease('else', 12, 30) * (1 - S.ease('call', 10))}>asleep: costs nothing</Lab>
  </>);
};

// ------------------------------------------------------------------ S0107 Nobody to call (pause)
const Hamper: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x},${y})`}>
    <rect x={-70} y={-86} width={140} height={86} rx={8} fill="#000" opacity={0.3} transform="translate(6,4)" />
    <rect x={-70} y={-86} width={140} height={86} rx={8} fill="#8a6a42" />
    {Array.from({length: 7}, (_, i) => <path key={i} d={`M${-62 + i * 20},-80 v74`} stroke="#6a4f2e" strokeWidth={5} />)}
    {[-60, -36, -12].map(y => <path key={y} d={`M-70,${y} H70`} stroke="#a07c50" strokeWidth={4} />)}
    <rect x={-76} y={-96} width={152} height={18} rx={6} fill="#6a4f2e" /><rect x={-14} y={-90} width={28} height={10} rx={3} fill="#c9a45c" />
  </g>
);
const Chair: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x},${y})`}>
    <path d="M-40,0 V-100 M40,0 V-100 M-46,-100 H46" stroke={WOODD} strokeWidth={9} />
    <rect x={-50} y={-110} width={100} height={16} rx={4} fill={WOOD} /><path d="M38,-104 V-230" stroke={WOODD} strokeWidth={10} /><rect x={30} y={-232} width={18} height={130} rx={4} fill={WOOD} />
  </g>
);
export const S0107: React.FC = () => {
  const S = useS();
  const dimG = useGapDim();
  const P = {x: 1220, y: 446, w: 640, h: 554}, FL = 950, BX = 1490, ds = 0.92, ms = 0.7;
  const k = S.at('once', -14);
  const m = track(S.f, [[0, 1390], [S.at('wait', 6), 1390], [S.at('wait', 56), 1740]]);
  const sitM = S.lin('wait', 16, 58);
  const rap = knock(S.f, k, 2, 7);
  const gap = clamp01(S.lin(k, 8, 12));
  const arm = S.lin(k, 12, 16) * (1 - S.lin('wait', 10));
  const sitB = S.lin('nobody', 18);
  const off = (i: number) => 1 - S.lin('nobody', 10, 30 + i * 26);
  const g = termGeom(1220, 190, 26);
  const cur = S.on('once', 26) && Math.floor(S.f / 15) % 2 === 0;
  const legs = Math.sin(S.f * 0.18) * 12 * sitB;
  const l3 = FORGETFUL.split('\n')[3], cxc = l3.indexOf('_cx');
  return (<>
    <div style={{opacity: 1}}>
      <RustCard code={FORGETFUL} x={100} y={190} s={22} at="broken"
        hl={[{line: 9, at: 'pending', color: C.gold, from: 12, to: 59}, {line: 3, at: 'never', color: C.red, from: cxc, to: cxc + 3}, {line: 14, at: 'run', color: C.blue, from: 4, to: 32}]} />
      <Illus x={100} y={808} t="for example" o={S.ease('broken', 12)} />
    </div>
    <TerminalCard x={1220} y={190} s={26} w={640} at="once" d={14} cmdAt="once" cmd="cargo run" rows={3} lines={[{t: text(NO_WAKE_R)[0], at: 'once', d: 24}]} />
    {cur ? <div style={{position: 'absolute', left: g.colX(0), top: g.lineTop(2) + 6, width: 15, height: g.lh - 12, background: rgba(C.text, 0.75)}} /> : null}
    {S.on('once') ? <Lab x={1240} y={404} s={24} wt={600} c={C.dim} o={S.ease('wait', 12)}>…and nothing more: it never ends</Lab> : null}
    <Svg>
      <g opacity={dimG}>
        <Panel {...P} o={S.ease('broken', 16)}>
          <Backstage x0={P.x} x1={P.x + P.w} top={P.y} floor={FL} />
          {[1290, 1790].map((x, i) => <Bulb key={x} x={x} y={560} on={off(i)} s={0.8} />)}
          <rect x={P.x} y={P.y} width={P.w} height={P.h} fill="#05060a" opacity={0.45 * S.lin('nobody', 30, 60)} />
          {/* light under the door, and the actor's shadow in it */}
          <Door x={BX} y={FL} s={ds} color={C.blue} name="Forgetful" nameS={20} cardM bulb={0.9} lit={0.5} bulbSpill={0.6} open={gap * 0.16 * (1 - S.lin('wait', 8))}
            out={arm > 0 ? <ArmOut x={70} y={-185} p={arm} t="Pending" c={C.gold} sleeve={costume(C.blue)} w={170} /> : null} />
          {S.on('nobody', 40) ? <g opacity={S.lin('nobody', 30, 40)}>
            <rect x={BX - 80} y={FL - 4} width={160} height={6} fill="#ffcf8a" opacity={0.8} />
            <rect x={BX - 30} y={FL - 4} width={20} height={6} fill="#000" /><rect x={BX + 8} y={FL - 4} width={20} height={6} fill="#000" />
          </g> : null}
          <Chair x={1760} y={FL} />
          <Hamper x={1300} y={FL} />
          <CallBoy x={lerp(1340, 1300, sitB)} y={FL} s={0.55} turn={1} sit={sitB} swing={legs} hl={sitB > 0 ? [20, -150] : [30, -190]} hr={sitB > 0 ? [80, -150] : [60, -190]}
            inHandL={<Slate x={30} y={sitB * 10} s={0.9} />} />
          <Manager x={m.x} y={FL} s={ms} turn={m.moving ? 1 : 1} walk={m.moving ? S.f * 0.4 : undefined} sit={sitM}
            hr={m.x < 1400 && S.f < S.at('wait') ? [120 - rap * 16, -222] : undefined} />
        </Panel>
      </g>
    </Svg>
    <Question at="run" x={1220} y={190} w={640}>Pending once, and its waker is never used. What happens?</Question>
    <Ring x={1540} y={790} />
    <Reminder o={dimG} />
  </>);
};
void [mix, WOOD2, Fig];
