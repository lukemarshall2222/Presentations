// Scenes for section 3: One description, two sides
import React from 'react';
import {flannel} from '@remotion/effects/flannel';
import {C, FONT, MONO, rgba, useS, In, H, Svg, Arrow, Chip} from '../kit';
import {Fx, Illus} from '../fx';
import {Cap, Lbl, Sheet, Coin, flipDeg, CheckRing, txt, lerp, clamp01, mix, smooth} from '../motifs';

// ---------------------------------------------------------------- F10 · Capability
export const F10: React.FC = () => {
  const S = useS();
  const part = S.on('s1') ? S.ease('s1', 16) : 0;
  const pR = S.on('10.56s') ? S.ease('10.56s', 22) : 0;
  const pL = S.on('18.56s') ? S.ease('18.56s', 22) : 0;
  const press = S.on('42.00s') ? smooth(S.lin('42.00s', 18)) : 0;
  const coinIn = S.on('42.00s', 12) ? S.sp('42.00s', 12) : 0;
  const CY = 470, CH = 380, CW = 600;
  const LXc = lerp(180, 660, press), RXc = lerp(1140, 660, press);
  const rows = [{k: '35.68s', t: 'detail'}, {k: '36.92s', t: 'uncertainty'}, {k: '38.24s', t: 'constraints'}, {k: '39.68s', t: 'measures'}];
  const col = S.on('33.60s') ? S.ease('33.60s', 16) : 0;
  const rot = S.on('45.20s') ? flipDeg(S, '45.20s', 18, true, 10) : 0;
  const cardO = 1 - press;
  return (
    <>
      <In at="2.88s" x={0} y={110} w={1920} from="pop"><div style={{textAlign: 'center', ...txt(110, 800, C.gold)}}>capability</div></In>
      {/* the definition, split in two */}
      {S.on('4.68s') && press < 1 ? (
        <div style={{position: 'absolute', inset: 0, opacity: S.lin('4.68s', 12) * cardO}}>
          <div style={{position: 'absolute', left: lerp(580 - 40 * part, 1440 - 210, pR), top: lerp(290, 380, clamp01(pR * 2)), ...txt(46, 600, mix(C.text, C.blue, pR)), fontStyle: 'italic'}}>the power or ability</div>
          <div style={{position: 'absolute', left: lerp(1014 + 40 * part, 480 - 165, pL), top: lerp(290, 380, clamp01(pL * 2)), ...txt(46, 600, mix(C.text, C.violet, pL)), fontStyle: 'italic'}}>to do something</div>
        </div>
      ) : null}
      {/* the two cards */}
      {S.on('13.40s') ? (
        <div style={{position: 'absolute', left: RXc, top: CY, width: CW, height: CH, opacity: S.lin('13.40s', 10) * cardO, transform: `scale(${lerp(1, 0.6, press)})`, boxSizing: 'border-box', borderRadius: 18, background: rgba(C.blue, 0.12), border: `3px solid ${C.blue}`, padding: '24px 30px'}}>
          <div style={{...txt(38, 700, C.text)}}>a behavior, ready to run</div>
        </div>
      ) : null}
      {S.on('21.44s') ? (
        <div style={{position: 'absolute', left: LXc, top: CY, width: CW, height: CH, opacity: S.lin('21.44s', 10) * cardO, transform: `scale(${lerp(1, 0.6, press)})`, boxSizing: 'border-box', borderRadius: 18, background: rgba(C.violet, 0.12), border: `3px solid ${C.violet}`, padding: '24px 30px'}}>
          <div style={{...txt(38, 700, C.text)}}>a task: a change in the world</div>
        </div>
      ) : null}
      <Lbl at="16.40s" x={1440} y={CY + CH + 20} s={34} c={C.blue} anchor="c" o={cardO}>provided capability</Lbl>
      <Lbl at="24.96s" x={480} y={CY + CH + 20} s={34} c={C.violet} anchor="c" o={cardO}>desired capability</Lbl>
      {/* the ruled column: same information on both sides */}
      {col > 0 && cardO > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: cardO}}>
          <div style={{position: 'absolute', left: 800, top: CY + 90, width: 320, height: 280 * col, overflow: 'hidden', borderLeft: `2px solid ${C.line}`, borderRight: `2px solid ${C.line}`}}>
            {rows.map((r, i) => (
              <div key={i} style={{height: 70, display: 'flex', alignItems: 'center', justifyContent: 'center', borderBottom: `1.5px solid ${rgba(C.line, 0.9)}`, ...txt(32, 700, S.on(r.k) ? C.gold : rgba(C.dim, 0.5))}}>{r.t}</div>
            ))}
          </div>
          <Svg>
            {rows.map((r, i) => S.on(r.k) ? (
              <g key={i} opacity={S.lin(r.k, 6)}>
                <path d={`M${180 + CW - 70},${CY + 125 + i * 70} l10,12 l22,-26`} fill="none" stroke={C.gold} strokeWidth={6} strokeLinecap="round" />
                <path d={`M${1140 + 40},${CY + 125 + i * 70} l10,12 l22,-26`} fill="none" stroke={C.gold} strokeWidth={6} strokeLinecap="round" />
                <line x1={180 + CW - 20} y1={CY + 125 + i * 70} x2={800} y2={CY + 125 + i * 70} stroke={rgba(C.gold, 0.4)} strokeWidth={2} strokeDasharray="4 6" />
                <line x1={1120} y1={CY + 125 + i * 70} x2={1170} y2={CY + 125 + i * 70} stroke={rgba(C.gold, 0.4)} strokeWidth={2} strokeDasharray="4 6" />
              </g>
            ) : null)}
          </Svg>
          <Lbl at="33.60s" x={960} y={CY + 30} s={28} c={C.gold} anchor="c">the same</Lbl>
        </div>
      ) : null}
      {coinIn > 0 ? <Coin x={960} y={650} r={170} name={S.on('49.04s') ? 'task / behavior' : 'capability'} rot={rot} o={Math.min(1, coinIn * 1.6)} scale={0.7 + 0.3 * coinIn} /> : null}
      <Lbl at="42.00s" d={16} x={960} y={850} s={34} c={C.text} anchor="c">two faces of one thing</Lbl>
      <Cap at="49.04s" y={920} s={40} c={C.gold} italic={false}>the task-behavior duality</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F11 · grasp cup
const Cup: React.FC<{x: number; y: number; handle?: number; s?: number}> = ({x, y, handle = 0, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-40,-50 L40,-50 L32,50 L-32,50 Z" fill={rgba(C.slate, 0.18)} stroke={C.slate} strokeWidth={4} strokeLinejoin="round" />
    {handle > 0 ? <path d="M38,-30 C78,-30 78,30 34,30" fill="none" stroke={C.slate} strokeWidth={6} opacity={handle} /> : null}
  </g>
);
const Gripper: React.FC<{x: number; y: number; open: number}> = ({x, y, open}) => (
  <g transform={`translate(${x},${y})`}>
    <rect x={-14} y={-150} width={28} height={70} fill={C.slate} />
    <rect x={-70} y={-84} width={140} height={22} rx={6} fill={C.slate} />
    <rect x={-70 - 20 * open} y={-64} width={16} height={86} rx={5} fill={C.slate} />
    <rect x={54 + 20 * open} y={-64} width={16} height={86} rx={5} fill={C.slate} />
  </g>
);
export const F11: React.FC = () => {
  const S = useS();
  const handle = S.on('27.44s') ? S.lin('27.44s', 12) : 0;
  const crack = S.on('29.04s') ? S.ease('29.04s', 14) : 0;
  const rot = S.on('23.20s') ? flipDeg(S, '23.20s', 18) : 0;
  const AX = [{a: 0, l: 'x'}, {a: 90, l: 'y'}, {a: 35, l: 'z'}];
  const EX = 1360, EY = 590; // end picture: cup centre
  const close = S.on('7.80s') ? S.ease('7.80s', 14) : 0;
  const ax = S.on('7.80s') ? S.ease('7.80s', 16, 8) : 0;
  const capStraight = (i: number) => S.on('10.08s', i * 6) ? S.lin('10.08s', 6, i * 6) : 0;
  const capTurn = (i: number) => S.on('11.20s', i * 6) ? S.lin('11.20s', 6, i * 6) : 0;
  const fold = S.on('16.64s') ? S.ease('16.64s', 16) : 0;
  const newCoin = S.on('30.88s') ? S.sp('30.88s') : 0;
  const both = S.on('35.92s') ? S.lin('35.92s', 10) : 0;
  return (
    <>
      <Coin x={260} y={250} r={100} name="grasp cup" rot={rot} o={S.on('1.52s') ? S.lin('1.52s', 10) : 0} crack={crack} />
      {newCoin > 0 ? <Coin x={560} y={250} r={100} name="grasp cup-with-handle" o={Math.min(1, newCoin * 1.6)} scale={0.6 + 0.4 * newCoin} lit={both} faceT={<svg width={110} height={90}><Cup x={50} y={46} handle={1} s={0.7} /></svg>} /> : null}
      {both > 0 ? (
        <div style={{position: 'absolute', left: 690, top: 200, display: 'flex', flexDirection: 'column', gap: 10, opacity: both}}>
          <Chip color={C.violet} size={28} solid>task</Chip><Chip color={C.blue} size={28} solid>behavior</Chip>
        </div>
      ) : null}
      <Lbl at="30.88s" d={6} x={560} y={364} s={26} c={C.gold} anchor="c">a new capability</Lbl>
      {/* start picture */}
      {S.on('4.80s') ? (
        <div style={{position: 'absolute', inset: 0, opacity: S.lin('4.80s', 10)}}>
          <Svg>
            <Gripper x={480} y={560} open={1} />
            <Cup x={480} y={720} handle={handle} />
            <line x1={340} y1={772} x2={620} y2={772} stroke={C.line} strokeWidth={4} />
          </Svg>
          <Lbl x={480} y={800} s={32} c={C.violet} anchor="c">start: not touching</Lbl>
        </div>
      ) : null}
      {/* end picture: held on every axis */}
      {S.on('7.80s') ? (
        <div style={{position: 'absolute', inset: 0, opacity: S.lin('7.80s', 8)}}>
          <Svg>
            {AX.map((a, i) => {
              const r = (a.a * Math.PI) / 180, L = 190 * ax;
              const dx = Math.cos(r) * L, dy = -Math.sin(r) * L;
              return <line key={i} x1={EX - dx} y1={EY - dy} x2={EX + dx} y2={EY + dy} stroke={rgba(C.dim, 0.7)} strokeWidth={3} strokeDasharray="8 6" />;
            })}
            <Cup x={EX} y={EY} handle={handle} />
            <Gripper x={EX} y={EY - 10} open={-0.4 * close} />
            {AX.map((a, i) => {
              const r = (a.a * Math.PI) / 180;
              const ux = Math.cos(r), uy = -Math.sin(r);
              const p = capStraight(i), q = capTurn(i);
              const bx = EX + ux * 150, by = EY + uy * 150, ex = EX + ux * 200, ey = EY + uy * 200;
              const nx = -uy, ny = ux;
              const tx = EX - ux * 170, ty = EY - uy * 170;
              return (
                <g key={i}>
                  {p > 0 ? <g opacity={p}>
                    <line x1={bx} y1={by} x2={ex} y2={ey} stroke={C.violet} strokeWidth={5} />
                    <line x1={ex + nx * 14} y1={ey + ny * 14} x2={ex - nx * 14} y2={ey - ny * 14} stroke={C.violet} strokeWidth={6} />
                  </g> : null}
                  {q > 0 ? <g opacity={q}>
                    <path d={`M${tx + nx * 26},${ty + ny * 26} A26,26 0 1,1 ${tx - nx * 26 + ux * 4},${ty - ny * 26 + uy * 4}`} fill="none" stroke={C.violet} strokeWidth={5} />
                    <line x1={tx - nx * 26 - ux * 10} y1={ty - ny * 26 - uy * 10} x2={tx - nx * 26 + ux * 14} y2={ty - ny * 26 + uy * 14} stroke={C.violet} strokeWidth={6} />
                  </g> : null}
                  <text x={EX + ux * 230} y={EY + uy * 230 + 10} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={26} opacity={ax}>{a.l}</text>
                </g>
              );
            })}
          </Svg>
          <Lbl at="10.08s" x={EX + 260} y={EY - 40} s={28} c={C.violet} w={600}>can't slide</Lbl>
          <Lbl at="11.20s" x={EX + 260} y={EY + 10} s={28} c={C.violet} w={600}>can't turn</Lbl>
          <Lbl at="12.40s" x={EX} y={800} s={32} c={C.violet} anchor="c">end: held on every axis</Lbl>
          <Illus x={EX + 220} y={420} at="7.80s" />
        </div>
      ) : null}
      {/* the behavior: actions, or rules that generate them */}
      {S.on('15.12s') ? (
        <div style={{position: 'absolute', left: 0, top: 900, width: 1920, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 16, opacity: S.lin('15.12s', 10)}}>
          {fold < 1 ? ['approach', 'open', 'close'].map((t, i) => <React.Fragment key={i}>
            <div style={{opacity: 1 - fold, transform: `translateX(${(1 - i) * 160 * fold}px)`, padding: '8px 22px', borderRadius: 10, background: rgba(C.blue, 0.16), border: `2px solid ${C.blue}`, ...txt(30, 700, C.text, true)}}>{t}</div>
            {i < 2 ? <span style={{...txt(30, 700, C.blue), opacity: 1 - fold}}>→</span> : null}
          </React.Fragment>) : null}
          {fold > 0 ? <div style={{position: 'absolute', left: 960, transform: 'translateX(-50%)', opacity: fold, padding: '10px 28px', borderRadius: 12, background: rgba(C.blue, 0.2), border: `3px ${handle > 0 ? 'dashed' : 'solid'} ${C.blue}`, ...txt(32, 700, C.text)}}>rules that generate them{handle > 0 ? <span style={{color: C.blue, opacity: handle}}> · changed</span> : null}</div> : null}
        </div>
      ) : null}
      {S.on('15.12s') ? <Illus x={1300} y={900} t="for example" at="15.12s" /> : null}
      <Lbl at="15.12s" x={960} y={828} s={28} c={C.blue} anchor="c">the behavior: start ⇒ end</Lbl>
      <Lbl at="23.20s" x={960} y={250} s={34} c={C.text} anchor="c" w={700} out="27.44s">same information, two readings</Lbl>
      <Lbl at="35.92s" x={1200} y={230} s={34} c={C.text} w={700}>change either side:<br />a different capability</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- F12 · Correct, and adequate
export const F12: React.FC = () => {
  const S = useS();
  const nudge = S.on('11.36s') ? S.ease('11.36s', 30) : 0;
  const open = S.on('6.72s') ? S.ease('6.72s', 20) : 0;
  const P1 = {x: 620, y: 520}, P2 = {x: lerp(1300, 1060, nudge), y: 520};
  const mid = (P1.x + P2.x) / 2;
  const span = lerp(40, P2.x - P1.x, open);
  const hx = mid, hy = 300;
  const a = {x: hx - span / 2, y: lerp(470, 520, open)}, b = {x: hx + span / 2, y: lerp(470, 520, open)};
  const dv = S.on('s1') ? S.lin('s1', 12) : 0;
  const scale = S.on('33.32s') ? S.ease('33.32s', 14) : 0;
  const lit = S.on('31.00s') ? S.lin('31.00s', 10) : 0;
  const op = S.on('36.24s') ? S.lin('36.24s', 10) : 0;
  return (
    <>
      <H color={C.teal} at={0}>Correct, and adequate</H>
      {S.on('3.20s') ? <Sheet x={300} y={240} w={1320} h={480} o={S.lin('3.20s', 10)} /> : null}
      {S.on('3.20s') ? <Coin x={P1.x} y={P1.y} r={110} name="grasp cup" o={S.lin('3.20s', 10)} /> : null}
      {S.on('3.20s') ? <Coin x={P2.x} y={P2.y} r={110} name="grasp cup-with-handle" rot={180} o={S.lin('3.20s', 10, 4)} /> : null}
      {dv > 0 ? (
        <Svg>
          <g opacity={dv}>
            <line x1={hx} y1={hy} x2={a.x} y2={a.y - 116} stroke={C.slate} strokeWidth={9} strokeLinecap="round" />
            <line x1={hx} y1={hy} x2={b.x} y2={b.y - 116} stroke={C.slate} strokeWidth={9} strokeLinecap="round" />
            <path d={`M${a.x - 6},${a.y - 120} L${a.x},${a.y - 100} L${a.x + 6},${a.y - 120}`} fill={C.slate} />
            <path d={`M${b.x - 6},${b.y - 120} L${b.x},${b.y - 100} L${b.x + 6},${b.y - 120}`} fill={C.slate} />
            <circle cx={hx} cy={hy} r={16} fill={C.panel2} stroke={C.slate} strokeWidth={6} />
            <line x1={hx} y1={hy - 16} x2={hx} y2={hy - 50} stroke={C.slate} strokeWidth={8} strokeLinecap="round" />
          </g>
          {scale > 0 ? (
            <g opacity={scale}>
              <rect x={P1.x + 40} y={660} width={P2.x - P1.x - 80} height={36} rx={6} fill={C.panel} stroke={C.slate} strokeWidth={3} />
              {Array.from({length: 13}, (_, i) => <line key={i} x1={P1.x + 60 + i * (P2.x - P1.x - 120) / 12} y1={660} x2={P1.x + 60 + i * (P2.x - P1.x - 120) / 12} y2={i % 3 ? 672 : 684} stroke={C.slate} strokeWidth={2.5} />)}
            </g>
          ) : null}
        </Svg>
      ) : null}
      {S.on('s1') ? <Illus x={1450} y={256} at="s1" /> : null}
      <Lbl at="11.36s" d={16} x={1260} y={430} s={32} c={C.blue} italic w={600} out="33.32s">design shrinks this</Lbl>
      <Lbl at="33.32s" d={6} x={P2.x + 60} y={660} s={30} c={C.amber} italic w={600}>no reading</Lbl>
      {/* the two questions */}
      <In at="19.04s" x={180} y={780} w={760} h={180}>
        <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 16, padding: '20px 28px', background: rgba(C.teal, 0.08 + 0.18 * lit), border: `3px solid ${C.teal}`, boxShadow: lit ? `0 0 ${30 * lit}px ${rgba(C.teal, 0.4)}` : undefined}}>
          <div style={{...txt(40, 800, C.teal)}}>correct?</div>
          <div style={{...txt(30, 500, C.text), marginTop: 6}}>does it take the right actions?</div>
        </div>
      </In>
      <In at="23.80s" x={980} y={780} w={760} h={180}>
        <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 16, padding: '20px 28px', background: rgba(C.teal, 0.06), border: `3px ${op > 0.5 ? 'dashed' : 'solid'} ${mix(C.teal, C.amber, op)}`}}>
          <div style={{...txt(40, 800, mix(C.teal, C.amber, op))}}>adequate?</div>
          <div style={{...txt(30, 500, C.text), marginTop: 6}}>close enough for its performance needs?</div>
        </div>
      </In>
      <Lbl at="31.00s" x={760} y={796} s={28} c={C.teal} anchor="c" italic style={{background: C.bg, padding: '0 10px'}}>this approach</Lbl>
      <Lbl at="36.24s" x={1560} y={796} s={28} c={C.amber} anchor="c" italic style={{background: C.bg, padding: '0 10px'}}>still open</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- F13 · What a task needs, what a behavior needs
const TASK = [
  {k: '7.60s', t: 'the command that starts it'}, {k: '9.20s', t: "how it's done"}, {k: '10.96s', t: "the result, and how it's judged"},
  {k: '13.68s', t: 'constraints'}, {k: '15.16s', t: 'resources'},
];
const SUBS = [{k: '16.00s', t: 'environment'}, {k: '17.04s', t: 'platform'}, {k: '17.92s', t: 'objects'}, {k: '19.68s', t: 'used up'}];
const BEH = [
  {k: '23.36s', t: 'start state (system + world)'}, {k: '26.64s', t: 'how it works'}, {k: '27.92s', t: 'what it can do'},
  {k: '28.84s', t: 'how it decides'}, {k: '29.92s', t: 'what it senses'}, {k: '31.12s', t: 'end state'},
];
// threads: task item → behavior items (the video's reading of "the same things")
const THREADS: [number, number][] = [[0, 0], [1, 1], [1, 3], [2, 5], [4, 4], [4, 2]];
export const F13: React.FC = () => {
  const S = useS();
  const slide = S.on('33.28s') ? smooth(S.lin('33.28s', 22)) : 0;
  const LX = lerp(170, 236, slide), RX = lerp(1070, 984, slide), SW = 700, SY = 250, SH = 690;
  const IY = (i: number) => SY + 110 + i * 82;
  const thr = S.on('35.40s') ? S.ease('35.40s', 24) : 0;
  const clothOn = S.on('36.88s') && !S.on('39.52s', 12);
  const cloth = S.on('36.88s') ? S.lin('36.88s', 10) : 0;
  const fadeTo = S.on('39.52s') ? S.lin('39.52s', 12) : 0;
  const amt = clamp01(0.85 * cloth * (1 - fadeTo));
  const BKX = 196, BKY = 220, BKW = 1528, BKH = 750;
  const sheet = (x: number, col: string, tab: string, items: {k: string; t: string}[], subs?: boolean) => (
    <div style={{position: 'absolute', left: x, top: SY, width: SW, height: SH}}>
      <Sheet x={0} y={0} w={SW} h={SH} c={col}>
        <div style={{position: 'absolute', left: 0, top: -2, right: 0, height: 74, borderRadius: '10px 10px 0 0', background: rgba(col, 0.22), borderBottom: `2px solid ${col}`, display: 'flex', alignItems: 'center', paddingLeft: 30, ...txt(30, 800, C.text)}}><span style={{fontFamily: MONO, color: col, marginRight: 12}}>{tab.split(' · ')[0]}</span>· {tab.split(' · ')[1]}</div>
        {items.map((it, i) => S.on(it.k) ? (
          <div key={i} style={{position: 'absolute', left: 36, top: IY(i) - SY - 24, opacity: S.lin(it.k, 8), ...txt(34, 600, C.text)}}><span style={{color: col}}>• </span>{it.t}</div>
        ) : null)}
        {subs ? (
          <div style={{position: 'absolute', left: 76, top: IY(5) - SY - 14 + 0, display: 'flex', gap: 10, flexWrap: 'wrap', width: SW - 100}}>
            {SUBS.map((s, i) => S.on(s.k) ? <span key={i} style={{opacity: S.lin(s.k, 8), padding: '4px 14px', borderRadius: 8, background: rgba(col, 0.14), border: `1.5px solid ${rgba(col, 0.6)}`, ...txt(28, 600, C.text)}}>{s.t}</span> : null)}
          </div>
        ) : null}
      </Sheet>
    </div>
  );
  return (
    <>
      <H color={C.gold} at={0}>What each side needs</H>
      {/* the cloth backing (flannel 36.88–39.52 s, then a plain gold border) */}
      {S.on('36.88s') ? (
        <div style={{position: 'absolute', inset: 0, opacity: cloth}}>
          <Fx x={BKX} y={BKY} w={BKW} h={BKH} effects={clothOn && amt > 0.001 ? [flannel({amount: amt, size: 72, softness: 0.2, baseColor: '#8a6a24', stripeColor: '#2a2246'})] : []}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: mix('#5a4a2a', C.bg, fadeTo)}} />
          </Fx>
          {fadeTo > 0 ? <div style={{position: 'absolute', left: BKX, top: BKY, width: BKW, height: BKH, borderRadius: 18, border: `5px solid ${C.gold}`, opacity: fadeTo, boxSizing: 'border-box'}} /> : null}
        </div>
      ) : null}
      {S.on('0.48s') ? <div style={{opacity: S.lin('0.48s', 10)}}>{sheet(LX, C.violet, 'IEEE P1872.1 · a task', TASK, true)}</div> : null}
      {S.on('0.48s') ? <div style={{opacity: S.lin('0.48s', 10, 4)}}>{sheet(RX, C.blue, 'IEEE P1872.2 · an autonomous behavior', BEH)}</div> : null}
      {thr > 0 ? (
        <Svg>
          {THREADS.map(([a, b], i) => {
            const y1 = IY(a), y2 = IY(b), x1 = LX + SW - 30, x2 = RX + 30;
            return (
              <g key={i} opacity={thr}>
                <path d={`M${x1},${y1} C${x1 + 40},${y1} ${x2 - 40},${y2} ${x2},${y2}`} fill="none" stroke={C.gold} strokeWidth={3.5} pathLength={1} strokeDasharray={`${thr} 1`} />
                <circle cx={x1} cy={y1} r={6} fill={C.gold} /><circle cx={x2} cy={y2} r={6} fill={C.gold} opacity={thr > 0.95 ? 1 : 0} />
              </g>
            );
          })}
        </Svg>
      ) : null}
      {S.on('39.52s') ? <Coin x={960} y={890} r={60} name="capability" o={S.lin('39.52s', 10)} scale={0.7 + 0.3 * S.sp('39.52s')} /> : null}
      <Lbl at="39.52s" d={4} x={1060} y={980} s={30} c={C.gold} italic>the shared core</Lbl>
      {S.on('35.40s') ? <Illus x={BKX + BKW - 220} y={BKY - 44} at="35.40s" /> : null}
    </>
  );
};
