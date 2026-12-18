// Asking, part one: recap, poll, Countdown, not after Ready.
import React from 'react';
import {C, FONT, Svg, useS, rgba} from '../kit';
import {RustCard, TerminalCard, rustGeom} from '../rustkit';
import {Lab, Illus} from '../motifs';
import {Backstage, Door, Manager, Fig, ArmOut, Panel, WallCard, Reminder, TraitCard, Tx, track, costume, knock, mono, lerp, smooth, clamp01, settle, mix, dk, lt, PAPER, INK, WOOD, WOOD2, WOODD, BRASS, SKIN} from '../world';
import {COUNTDOWN, POLL_AGAIN, POLL_ENUM, AWAIT_LINE, POLL_HAND_R, POLL_AGAIN_R, text} from '../code';

const NAMES: [string, string][] = [['tx1_fut', C.blue], ['rx_fut', C.orange], ['tx_fut', C.slate]];

// ------------------------------------------------------------------ S0101 What you need to know already
export const S0101: React.FC = () => {
  const S = useS();
  const FL = 800;
  const xs = [330, 640, 950];
  const inn = S.ease('recap', 20);
  const lit = (i: number) => S.ease('async', 14, i * 8);
  const mgr = track(S.f, [[S.at('runtime'), 2060], [S.at('runtime', 50), 1500]]);
  const lift = smooth(S.lin('under', 26, 6));
  // the line on the floorboards
  const cw = 24, px = 150, py = 872, ph = 68;
  const ai = AWAIT_LINE.indexOf('.await'), aEnd = ai + 6;
  const ax0 = px + 20 + ai * cw, ax1 = px + 20 + aEnd * cw;
  const paint = S.lin('await', 26);
  const shown = Math.floor(AWAIT_LINE.length * paint);
  const ang = -72 * lift;
  return (<>
    <Svg>
      <g opacity={inn}>
        <Backstage floor={FL} top={170} />
        {xs.map((x, i) => <Door key={i} x={x} y={FL} color={NAMES[i][1]} name={NAMES[i][0]} cardM nameS={22} bulb={lit(i) * 0.9} lit={0.25} bulbSpill={0.6} />)}
        <Manager x={mgr.x} y={FL} s={0.82} flip turn={1} walk={mgr.moving ? S.f * 0.35 : undefined} />
        {/* floorboards: the planks the line is painted on */}
        {Array.from({length: 6}, (_, k) => {
          const x0 = px + k * 190; if (x0 >= ax0 - 2 && x0 < ax1) return null;
          return <rect key={k} x={x0} y={py} width={188} height={ph} fill="#4a3526" stroke="#2a1d14" strokeWidth={2} />;
        })}
      </g>
      {/* the gap under the lifted plank, and what's written there */}
      {lift > 0 ? <rect x={ax0 - 4} y={py} width={ax1 - ax0 + 8} height={ph} fill="#140e0a" /> : null}
      <g opacity={smooth(S.lin('under', 16, 18))}><Tx x={(ax0 + ax1) / 2} y={py + 48} s={40} m c={C.gold} w={700}>poll</Tx></g>
      {/* the plank itself (the planks are cut round .await) */}
      <g opacity={inn}>
        <rect x={px} y={py} width={ax0 - px - 4} height={ph} fill="none" />
        <g transform={`rotate(${ang},${ax0 - 4},${py + ph})`}>
          {lift > 0 ? <rect x={ax0 - 4} y={py + ph - 4} width={ax1 - ax0 + 8} height={10} fill="#1d140e" /> : null}
          <rect x={ax0 - 4} y={py} width={ax1 - ax0 + 8} height={ph} fill={lift > 0 ? '#5a4130' : '#4a3526'} stroke="#2a1d14" strokeWidth={2} />
          {[0.25, 0.75].map(k => <circle key={k} cx={ax0 + (ax1 - ax0) * k} cy={py + 10} r={4} fill="#2a2018" />)}
          {shown > ai ? <Tx x={ax0 - 4 + 4} y={py + 46} s={40} m a="start" c={C.violet} w={500}>{AWAIT_LINE.slice(ai, Math.min(shown, aEnd))}</Tx> : null}
        </g>
        <text x={px + 20} y={py + 46} fontFamily={mono} fontSize={40} fill={C.text} style={{whiteSpace: 'pre'}}>
          {shown > 0 ? <tspan fill={C.violet}>{AWAIT_LINE.slice(0, Math.min(shown, 4))}</tspan> : null}
          {shown > 4 ? <tspan>{AWAIT_LINE.slice(4, Math.min(shown, ai))}</tspan> : null}
        </text>
        {shown > aEnd ? <Tx x={ax1 + 2} y={py + 46} s={40} m a="start" c={C.text} w={500}>;</Tx> : null}
      </g>
    </Svg>
    <Illus x={px} y={py + ph + 10} t="for example" o={paint} />
    {/* the three labels */}
    {S.on('async') ? <div style={{position: 'absolute', left: 120, top: 196, width: 1040, textAlign: 'center', fontFamily: FONT, fontSize: 34, fontWeight: 700, color: C.text, opacity: S.ease('async', 14)}}>
      <span style={{fontFamily: mono, color: C.violet}}>async</span><span style={{fontFamily: mono}}> {'{ … }'}</span><span style={{color: C.dim}}>  =  </span>a future
      <div style={{fontSize: 26, fontWeight: 600, color: C.dim, marginTop: 6, opacity: S.ease('nothing', 12)}}>and it does nothing by itself</div>
    </div> : null}
    {S.on('await') ? <Lab x={ax1 + 120} y={py + 12} s={32} c={C.text} o={S.ease('await', 14, 12)}><span style={{fontFamily: mono, color: C.violet}}>.await</span><span style={{color: C.dim}}>  =  </span>pause until it's ready</Lab> : null}
    {S.on('runtime') ? <>
      <Lab x={1300} y={FL - 470} w={420} center s={34} c={C.text} o={S.ease('runtime', 14, 40)}>the runtime</Lab>
      <Lab x={1260} y={FL - 420} w={500} center s={24} wt={600} o={S.ease('runtime', 14, 54)} style={{whiteSpace: 'normal'}}>here from <span style={{fontFamily: mono, color: C.text}}>trpl</span>: a small teaching crate with parts of futures and Tokio</Lab>
    </> : null}
    <Reminder />
  </>);
};

// ------------------------------------------------------------------ S0102 poll
export const S0102: React.FC = () => {
  const S = useS();
  const P = {x: 1000, y: 420, w: 860, h: 580}, FL = 940, DX = 1420;
  const k1 = S.at('knock'), k2 = S.at('ready', -22);
  // the manager: steps up, knocks, steps back; again for the second answer
  const m = track(S.f, [[0, 1170], [k1 - 26, 1170], [k1 - 6, 1292], [k1 + 14, 1292], [k1 + 32, 1170], [k2 - 24, 1170], [k2 - 6, 1292], [k2 + 14, 1292], [k2 + 32, 1170]]);
  const rap = Math.max(knock(S.f, k1, 2, 7), knock(S.f, k2, 2, 7));
  const near = m.x > 1260;
  const gap = clamp01(S.lin(k1, 10, 16)) * (1 - S.lin('ready', 10, -28));
  const arm = S.lin(k1, 14, 22) * (1 - S.lin('ready', 12, -40));
  const toWall = smooth(S.lin('ready', 22, -42));
  const wide = smooth(S.lin(k2, 16, 16));
  const step = smooth(S.lin(k2, 30, 26));
  const ax = lerp(DX, 1640, step);
  return (<>
    <Reminder />
    <TraitCard x={100} y={190} s={24} dimSelf={1} dimCx={1} o={S.ease('trait', 16)} />
    <Lab x={100 + 1238 + 24} y={240} s={24} wt={600} o={S.ease('one', 12)} style={{whiteSpace: 'normal', width: 380}}>one method: <span style={{fontFamily: mono, color: C.blue}}>poll</span>, the question <i>are you ready?</i></Lab>
    <RustCard code={POLL_ENUM} x={100} y={430} s={32} w={520} at="knock" d={-14} hl={[{line: 2, at: 'pending', color: C.gold}, {line: 1, at: 'ready', color: C.green}]} />
    <Illus x={452} y={446} t="simplified" o={S.ease('knock', 12, -10)} />
    {S.on('option') ? <div style={{position: 'absolute', left: 100, top: 712, width: 860, fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.dim, opacity: S.ease('option', 14)}}>
      <div>a bit like an <span style={{fontFamily: mono, color: C.teal}}>Option</span>, but not the same:</div>
      <div style={{marginTop: 18, opacity: S.ease('none', 12), color: C.text}}><span style={{fontFamily: mono, color: C.teal, display: 'inline-block', width: 330}}>Option::None</span>there's nothing</div>
      <div style={{marginTop: 10, opacity: S.ease('more', 12), color: C.text}}><span style={{fontFamily: mono, color: C.teal, display: 'inline-block', width: 330}}>Poll::Pending</span>there's more work to do</div>
    </div> : null}
    <Svg>
      <Panel {...P} o={S.ease('trait', 16, 8)}>
        <Backstage x0={P.x} x1={P.x + P.w} top={P.y} floor={FL} />
        <Door x={DX} y={FL} color={C.blue} name="tx1_fut" cardM nameS={22} open={Math.max(gap * 0.16, wide)} bulb={0.8} lit={0.5} bulbSpill={0.5}
          room={wide > 0 && step < 1 ? <Fig x={lerp(0, 120, step)} y={0} s={0.74} color={costume(C.blue)} ruff turn={1} /> : null}
          out={arm > 0 && toWall === 0 ? <ArmOut x={70} y={-185} p={arm} t="Pending" c={C.gold} sleeve={costume(C.blue)} w={170} /> : null} />
        {toWall > 0 ? <WallCard x={lerp(DX + 260, 1120, toWall)} y={lerp(FL - 220, 620, toWall)} t="Pending" rot={lerp(-6, -4, toWall)} /> : null}
        {step > 0 ? <Fig x={ax} y={FL} s={0.74} color={costume(C.blue)} ruff turn={-0.6} hl={[-60, -300]} hr={[96, -330]}
          inHandR={<g transform="translate(-170,-120)"><rect x={-4} y={-4} width={230} height={70} rx={8} fill="#000" opacity={0.3} /><rect x={-8} y={-8} width={230} height={70} rx={8} fill={PAPER} stroke={C.green} strokeWidth={5} /><text x={107} y={38} textAnchor="middle" fontFamily={mono} fontSize={32} fontWeight={700} fill={dk(C.green, 0.45)}>Ready(value)</text></g>} /> : null}
        <Manager x={m.x} y={FL} s={0.74} turn={1} walk={m.moving ? S.f * 0.4 : undefined} hr={near ? [110 - rap * 14, -222] : undefined} />
      </Panel>
    </Svg>
  </>);
};

// ------------------------------------------------------------------ S0103 One written by hand
const PEND = [3, 4, 6, 7, 8, 9], RDY = [3, 4, 5], STEP = 4;
const NumberWheel: React.FC<{x: number; y: number; v: number}> = ({x, y, v}) => {
  // v may be fractional while it turns: the digits roll upwards (2 -> 1 -> 0)
  const W = 200, H = 230;
  return (
    <g transform={`translate(${x},${y})`}>
      <rect x={-W / 2 - 34} y={-H / 2 - 30} width={W + 68} height={H + 60} rx={22} fill="#000" opacity={0.35} transform="translate(8,10)" />
      <rect x={-W / 2 - 34} y={-H / 2 - 30} width={W + 68} height={H + 60} rx={22} fill={WOODD} stroke={WOOD2} strokeWidth={4} />
      <clipPath id="nwc"><rect x={-W / 2} y={-H / 2} width={W} height={H} rx={10} /></clipPath>
      <g clipPath="url(#nwc)">
        <rect x={-W / 2} y={-H / 2} width={W} height={H} fill={PAPER} />
        {[3, 2, 1, 0].map(d => { const off = (v - d) * 190; return <text key={d} x={0} y={66 + off} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={190} fill={INK}>{d}</text>; })}
        <rect x={-W / 2} y={-H / 2} width={W} height={60} fill="#000" opacity={0.28} /><rect x={-W / 2} y={H / 2 - 60} width={W} height={60} fill="#000" opacity={0.28} />
      </g>
      <rect x={-W / 2 - 14} y={-8} width={12} height={16} fill={BRASS} /><rect x={W / 2 + 2} y={-8} width={12} height={16} fill={BRASS} />
      <circle cx={W / 2 + 22} cy={0} r={10} fill={BRASS} />
    </g>
  );
};
export const S0103: React.FC = () => {
  const S = useS();
  const s = 24, X = 100, Y = 190;
  const g = rustGeom(X, Y, s);
  const pk = ['p1', 'p2', 'p3'].map(k => S.at(k));
  // which line is the cursor on, if any
  let line = -1, wheel = 2;
  pk.forEach((p, k) => {
    const path = k < 2 ? PEND : RDY, t0 = p - path.length * STEP;
    if (S.f >= t0 && S.f < p + 10) line = path[Math.min(path.length - 1, Math.floor((S.f - t0) / STEP))];
    if (k < 2) { const tc = t0 + 3 * STEP; wheel -= clamp01((S.f - tc) / 6); }
  });
  const runs = text(POLL_HAND_R).slice(0, 3);
  return (<>
    <Reminder />
    <RustCard code={COUNTDOWN} x={X} y={Y} s={s} at="card" dimLines={[{lines: [8], at: 0}]}
      hl={[{line: 6, at: 'notzero', out: S.at('zero'), color: C.violet}, {line: 7, at: 'notzero', d: 4, out: S.at('zero'), color: C.violet}, {line: 9, at: 'notzero', d: 8, out: S.at('zero'), color: C.violet},
        {line: 4, at: 'zero', out: S.at('ask'), color: C.green}, {line: 5, at: 'zero', d: 4, out: S.at('ask'), color: C.green}]} />
    <Illus x={1236} y={204} t="for example" o={S.ease('card', 12)} />
    {line >= 0 ? <div style={{position: 'absolute', left: X + 8, top: g.lineTop(line), width: 1270, height: g.lh, background: rgba(C.gold, 0.14), borderLeft: `6px solid ${C.gold}`, borderRadius: 4}} /> : null}
    {line >= 0 ? <Svg><path d={`M${X - 6},${g.lineY(line)} l-32,-18 v36 Z`} fill={C.gold} /></Svg> : null}
    <Svg>
      <g opacity={S.ease('counts', 14)} transform={`translate(0,${(1 - S.ease('counts', 14)) * 30})`}>
        <NumberWheel x={1640} y={540} v={wheel} />
        <Tx x={1640} y={360} s={30} m c={C.text}>self.0</Tx>
      </g>
    </Svg>
    <TerminalCard x={X} y={742} s={26} w={620} at="ask" cmd="cargo run" lines={runs.map((t, i) => ({t, at: ['p1', 'p2', 'p3'][i], c: i === 2 ? C.green : undefined}))} />
    <Illus x={X + 640} y={760} t="output trimmed" o={S.ease('ask', 12, 10)} />
  </>);
};

// ------------------------------------------------------------------ S0104 Not after Ready
const Room: React.FC<{sway: number; light: number}> = ({sway, light}) => (
  <g>
    {/* a lit mirror on the back wall */}
    <rect x={-80} y={-258} width={96} height={124} rx={4} fill="#5b4a3a" />
    <rect x={-72} y={-250} width={80} height={108} fill={mix('#3a4350', '#9fb3c8', light * 0.7)} />
    <path d="M-66,-246 L-20,-246 L-66,-170 Z" fill="#fff" opacity={0.12 * light} />
    {[-76, -54, -32, -10, 12].map(x => <circle key={x} cx={x + 2} cy={-262} r={6} fill={mix('#5b5648', '#fff1c4', light)} />)}
    {[-246, -222, -198, -174, -150].map(y => <circle key={y} cx={20} cy={y} r={5} fill={mix('#5b5648', '#fff1c4', light)} />)}
    <rect x={-84} y={-134} width={104} height={14} fill={WOOD} />
    {/* an empty rail with one hanger */}
    <path d="M30,-292 H86" stroke="#9aa3b5" strokeWidth={5} /><path d="M34,-292 V-120 M84,-292 V-120" stroke="#6b7280" strokeWidth={4} />
    <g transform={`rotate(${sway},62,-292)`}><path d="M62,-292 q0,-12 8,-10 q6,4 -2,12 v6 L40,-264 H84 L62,-284" fill="none" stroke="#c9b48c" strokeWidth={4} strokeLinejoin="round" /></g>
  </g>
);
export const S0104: React.FC = () => {
  const S = useS();
  const P = {x: 960, y: 190, w: 900, h: 810}, FL = 930, DX = 1580, ds = 1.32;
  const ka = S.at('again', 4);
  const m = track(S.f, [[0, 1240], [ka - 20, 1240], [ka - 2, 1330], [ka + 20, 1330], [ka + 36, 1240]]);
  const rap = knock(S.f, ka, 2, 7);
  const close = smooth(S.lin('mistake', 20, 2));
  const cardOut = S.lin('mistake', 24, 22);
  const t = S.f - ka;
  const sway = t > 0 ? 18 * Math.exp(-t / 50) * Math.sin(t / 7) : 0;
  const light = S.ease('again', 14, 8);
  const out = text(POLL_AGAIN_R);
  return (<>
    <Reminder />
    <RustCard code={POLL_AGAIN} x={100} y={190} s={26} at="rule" />
    <Illus x={100} y={404} t="for example" o={S.ease('rule', 12)} />
    <TerminalCard x={100} y={470} s={26} w={720} at="rule" d={10} cmd="cargo run" lines={[{t: out[0], at: 'rule', d: 30}, {t: out[2], at: 'panic', c: C.red}]} />
    <Illus x={100} y={700} t="output trimmed" o={S.ease('panic', 12, 8)} />
    <Svg>
      <Panel {...P} o={S.ease('rule', 16)}>
        <Backstage x0={P.x} x1={P.x + P.w} top={P.y} floor={FL} />
        <Door x={DX} y={FL} s={ds} color={C.blue} name={cardOut >= 1 ? undefined : 'tx1_fut'} blank={cardOut >= 1} cardM nameS={22} cardOut={cardOut * 0.99} open={1 - close} bulb={0.85} lit={0.2 + 0.7 * light} bulbSpill={0.5}
          room={<Room sway={sway} light={light} />} />
        <Manager x={m.x} y={FL} s={0.8} turn={1} walk={m.moving ? S.f * 0.4 : undefined} hr={m.x > 1300 ? [120 - rap * 14, -232] : [70, -300]}
          inHandR={m.x > 1300 ? undefined : <g transform="translate(-10,-150)"><rect x={-4} y={-4} width={200} height={66} rx={8} fill="#000" opacity={0.3} /><rect x={-8} y={-8} width={200} height={66} rx={8} fill={PAPER} stroke={C.green} strokeWidth={5} /><text x={92} y={36} textAnchor="middle" fontFamily={mono} fontSize={32} fontWeight={700} fill={dk(C.green, 0.45)}>Ready(42)</text></g>} />
      </Panel>
    </Svg>
    <Lab x={980} y={210} s={26} wt={600} c={C.text} o={S.ease('nothing', 14)}>nothing left to hand over</Lab>
  </>);
};
