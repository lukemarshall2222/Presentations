// "Cold open" and "The job".
import React from 'react';
import {C, FONT, H, Svg, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, rustGeom} from '../rustkit';
import {Lab} from '../motifs';
import {Creature, Butterfly, Leaf, leafTop, Twig, Flower, Cage, cageGeo, RuleCard, HouseWindow, Visitor, Tx, CARD_IN, ST, POST_TEXT, lerp, smooth, span, pulse, curve, useUid, mono, mix} from '../world';
import {MAIN} from '../code';

// ------------------------------------------------------------------ the three pictures of the cold open (full-frame drawings)
const LW = 1300, LX = 300, LY = 650;
const Pic1: React.FC<{eat: number; f: number}> = ({eat, f}) => {
  const id = useUid();
  const t = lerp(0.16, 0.84, eat);
  const [hx, hy] = leafTop(LW, t + 0.02);
  const [ax, ay] = leafTop(LW, t - 0.03), [bx, by] = leafTop(LW, t + 0.05);
  const ang = Math.atan2(by - ay, bx - ax) * 180 / Math.PI;
  const s = 1.35;
  // the text runs along the eaten edge, a little inside it
  const pts = Array.from({length: 25}, (_, i) => { const q = leafTop(LW, 0.16 + 0.68 * i / 24); return [q[0], q[1] + 58] as [number, number]; });
  const n = Math.round(POST_TEXT.length * span(eat, 0.04, 0.98));
  const feed = 0.5 + 0.5 * Math.sin(f / 2.4);
  return (
    <g>
      <Leaf x={LX} y={LY} w={LW} bite={eat} biteFrom={0.14} />
      <g transform={`translate(${LX},${LY})`}>
        <defs><path id={id} d={curve(pts)} /></defs>
        <text fontFamily={FONT} fontSize={54} fontWeight={800} fill={C.gold} stroke="#2f2408" strokeWidth={5} paintOrder="stroke" letterSpacing={1}>
          <textPath href={`#${id}`} startOffset="2%">{POST_TEXT.slice(0, n)}</textPath>
        </text>
        <Creature x={hx - Math.cos(ang * Math.PI / 180) * 195 * s} y={hy + 44 - Math.sin(ang * Math.PI / 180) * 195 * s} rot={ang} s={s} p={0} crawl={f / 26} feed={eat > 0 && eat < 1 ? feed : 0} />
      </g>
    </g>
  );
};
const Pic2: React.FC = () => (<g><Twig x0={380} x1={1540} y={250} /><Creature x={960} y={250} s={1.9} p={1} text={0.5} /></g>);
const Pic3: React.FC<{flap?: number}> = ({flap = 1}) => (<g><Flower x={960} y={700} s={1.4} /><Butterfly x={960} y={480} s={2.2} open={flap} text={['I ate a salad', 'for lunch today']} /></g>);

const WX = [150, 750, 1350], WY = 300, WW = 420, WH = 560, PK = 0.22;
const inWin = (k: number) => `translate(${WX[k] - 1},${WY + WH / 2 - 540 * PK}) scale(${PK})`;

// ------------------------------------------------------------------ S0001 The half-written post
export const S0001: React.FC = () => {
  const S = useS();
  const cid = useUid();
  const eat = smooth(S.lin('leaf', 260, 8));
  const back = smooth(S.lin('never', 48));
  const v1 = S.lin('reader', 40, 10), paint1 = smooth(S.lin('reader', 20, 40));
  const m2 = S.ease('reviewed', 30), m3 = S.ease('approve', 30), clear3 = smooth(S.lin('show', 26));
  // the visitor walks from window to window
  const vx = S.f < S.at('reviewed') ? lerp(-140, WX[0] + 110, smooth(v1)) : S.f < S.at('approve') ? lerp(WX[0] + 110, WX[1] + 110, smooth(S.lin('reviewed', 40, 4))) : lerp(WX[1] + 110, WX[2] + 110, smooth(S.lin('approve', 40, 4)));
  const walking = (S.on('reader', 10) && !S.on('reader', 50)) || (S.on('reviewed', 4) && !S.on('reviewed', 44)) || (S.on('approve', 4) && !S.on('approve', 44));
  const bob = walking ? Math.abs(Math.sin(S.f / 4)) * 8 : 0;
  // the camera starts inside the first window, on the leaf, and pulls back to the wall
  const z = Math.exp(lerp(Math.log(1 / PK), 0, back));
  const fx = lerp(WX[0] - 1 + 960 * PK, 960, back), fy = lerp(WY + WH / 2, 540, back);
  const cam = `translate(960,540) scale(${z}) translate(${-fx},${-fy})`;
  const labels = [['draft', ST.draft, 'reader'], ['review', ST.review, 'reviewed'], ['published', ST.pub, 'approve']] as const;
  const trk = S.ease('every', 30), dot = smooth(S.lin('every', 70, 20)), bad = S.ease('how', 24);
  return (<>
    <Svg>
      <defs>{WX.map((x, k) => <clipPath key={k} id={cid + k}><path d={`M${x},${WY + WW / 2} A${WW / 2},${WW / 2} 0 0 1 ${x + WW},${WY + WW / 2} L${x + WW},${WY + WH} L${x},${WY + WH} Z`} /></clipPath>)}</defs>
      <g transform={cam}>
        {/* the wall of the house, with its three windows */}
        <g opacity={back}>
          <rect x={-200} y={WY - 80} width={2320} height={WH + 140} fill="#2b2f2a" opacity={0.6} />
          {[0, 1, 2].map(k => <rect key={k} x={WX[k]} y={WY} width={WW} height={WH} fill="#0f1512" />)}
        </g>
        {/* pictures: the leaf (first window), the chrysalis (second), the butterfly (third) */}
        <g clipPath={`url(#${cid}0)`} opacity={1 - m2}><g transform={inWin(0)}><g transform={`translate(${m2 * 300},0)`}><Pic1 eat={eat} f={S.f} /></g></g></g>
        {m2 > 0 ? <g clipPath={`url(#${cid}1)`} opacity={m2 * (1 - m3)}><g transform={inWin(1)}><g transform={`translate(${(1 - m2) * -300 + m3 * 300},0)`}><Pic2 /></g></g></g> : null}
        {m3 > 0 ? <g clipPath={`url(#${cid}2)`} opacity={m3}>
          {clear3 > 0 ? <rect x={WX[2]} y={WY} width={WW} height={WH} fill="#ffe9a8" opacity={0.22 * clear3} /> : null}
          <g transform={inWin(2)}><g transform={`translate(${(1 - m3) * -300},0)`}><Pic3 flap={lerp(0.25, 1, clear3) - 0.12 * clear3 * (0.5 + 0.5 * Math.sin(S.f / 7))} /></g></g>
        </g> : null}
        {back > 0 ? <g opacity={back}>
          <HouseWindow x={WX[0]} y={WY} w={WW} h={WH} paint={0.9 * paint1} />
          <HouseWindow x={WX[1]} y={WY} w={WW} h={WH} paint={0.9} />
          <HouseWindow x={WX[2]} y={WY} w={WW} h={WH} paint={0.9 * (1 - clear3)} light={clear3} />
        </g> : null}
      </g>
      {/* stage names above the windows, and how far along the post is */}
      {labels.map(([t, c, cue], k) => S.on(cue) ? <g key={k} opacity={S.ease(cue, 16)}>
        <Tx x={WX[k] + WW / 2} y={WY - 96} s={44} c={c} w={800}>{t}</Tx>
        {k > 0 ? <Tx x={WX[k] - 90} y={WY - 94} s={50} c={C.dim} w={700}>⇒</Tx> : null}
      </g> : null)}
      {trk > 0 ? <g opacity={trk}>
        <line x1={WX[0] + WW / 2} y1={WY - 46} x2={lerp(WX[0] + WW / 2, WX[2] + WW / 2, trk)} y2={WY - 46} stroke={C.line} strokeWidth={6} strokeLinecap="round" />
        {[0, 1, 2].map(k => <circle key={k} cx={WX[k] + WW / 2} cy={WY - 46} r={9} fill={[ST.draft, ST.review, ST.pub][k]} />)}
        <circle cx={lerp(WX[0] + WW / 2, WX[2] + WW / 2, dot)} cy={WY - 46} r={14} fill={C.text} stroke={C.bg} strokeWidth={3} />
      </g> : null}
      {bad > 0 ? <g opacity={bad}>
        <path d={`M${WX[0] + WW / 2},${WY - 150} Q${WX[1] + WW / 2},${WY - 330} ${lerp(WX[0] + WW / 2, WX[2] + WW / 2, bad)},${WY - 150}`} fill="none" stroke={C.red} strokeWidth={5} strokeDasharray="12 9" />
        <Tx x={WX[1] + WW / 2} y={WY - 220} s={50} c={C.red} w={900}>✗</Tx>
      </g> : null}
      {S.on('reader', 10) ? <Visitor x={vx} y={1006 - bob} s={0.86} arm={smooth(S.lin('show', 20, 10)) * 0.6} /> : null}
    </Svg>
  </>);
};

// ------------------------------------------------------------------ S0002 Title
const TITLE = "Not Until It's Ready";
export const S0002: React.FC = () => {
  const S = useS();
  const light = smooth(S.lin('title', 50, 0)), shell = 1 - 0.7 * smooth(S.lin('title', 60, 40));
  const NSTR = 32, SW = 1920 / NSTR, cx = 960, TY = 430;
  // each strip unfolds after the ones nearer the middle: slow, from the middle out to the tips
  const op = (k: number) => { const d = Math.abs((k + 0.5) * SW - cx) / cx; return smooth(S.lin('title', 46, 16 + d * 40)); };
  const f = Array.from({length: NSTR}, (_, k) => lerp(0.04, 1, op(k)));
  const xs: number[] = Array(NSTR).fill(0);
  let r = cx; for (let k = NSTR / 2; k < NSTR; k++) { xs[k] = r; r += SW * f[k]; }
  let l = cx; for (let k = NSTR / 2 - 1; k >= 0; k--) { l -= SW * f[k]; xs[k] = l; }
  return (<>
    <div style={{position: 'absolute', inset: 0, background: `radial-gradient(circle at 960px 470px, rgba(255,226,150,${0.42 * light}), rgba(150,220,170,${0.16 * light}) 22%, transparent 55%)`}} />
    <Svg><Twig x0={600} x1={1320} y={120} leaves={false} /><Creature x={960} y={120} s={2.4} p={1} text={0} o={shell} /></Svg>
    {Array.from({length: NSTR}, (_, k) => {
      const a = k * SW, fk = f[k], dark = 1 - op(k);
      return (
        <div key={k} style={{position: 'absolute', left: 0, top: TY - 110, width: 1920, height: 230, clipPath: `inset(0 ${1920 - a - SW - 0.6}px 0 ${a - 0.6}px)`, transformOrigin: `${a}px 50%`, transform: `translateX(${xs[k] - a}px) scaleX(${fk})`}}>
          <div style={{width: 1920, height: 230, lineHeight: '230px', textAlign: 'center', fontFamily: FONT, fontSize: 168, fontWeight: 800, letterSpacing: -3,
            color: mix(mix('#f6f0dc', '#1b2a1f', dark), (k % 2 ? '#000000' : '#ffffff'), 0.14 * dark)}}>{TITLE}</div>
        </div>
      );
    })}
    <Lab x={0} y={590} w={1920} center s={50} wt={600} c="#e6efe0" o={S.ease('sub', 26)}>Two ways to write a value that changes its behaviour</Lab>
  </>);
};

// ------------------------------------------------------------------ S0101 Four rules, walked as a garden path
const GC = [{x: 400, y: 660, c: ST.draft, t: 'draft', sub: 'starts here, empty'}, {x: 960, y: 660, c: ST.review, t: 'review', sub: 'asked for'}, {x: 1520, y: 660, c: ST.pub, t: 'published', sub: 'shows its text'}];
const Paving: React.FC<{x0: number; x1: number; y: number; p: number}> = ({x0, x1, y, p}) => {
  const L = (x1 - x0) * p;
  return p > 0 ? (
    <g>
      <rect x={x0} y={y - 46} width={L} height={92} fill="#1d2a1b" opacity={0.6} />
      <rect x={x0} y={y - 40} width={L} height={80} fill="#cbbd96" />
      {Array.from({length: Math.floor(L / 54)}, (_, i) => <line key={i} x1={x0 + 54 * (i + 1)} y1={y - 40} x2={x0 + 54 * (i + 1) + (i % 2 ? 4 : -4)} y2={y + 40} stroke="#a8996f" strokeWidth={3} />)}
      <line x1={x0} y1={y} x2={x0 + L} y2={y} stroke="#a8996f" strokeWidth={2} opacity={0.5} />
    </g>
  ) : null;
};
export const S0101: React.FC = () => {
  const S = useS();
  const pc = [S.sp('draft', 0, {damping: 12}), S.sp('review', 30, {damping: 12}), S.sp('pub', 30, {damping: 12})];
  const s1 = smooth(S.lin('review', 34)), s2 = smooth(S.lin('pub', 34));
  const lp = smooth(S.lin('else', 40));
  const loop = `M${GC[0].x - 70},${GC[0].y - 100} C${GC[0].x - 230},${GC[0].y - 380} ${GC[0].x + 230},${GC[0].y - 380} ${GC[0].x + 70},${GC[0].y - 100}`;
  // the walker tries approve from draft: round the loop and back in
  const wk = smooth(S.lin('skip', 90, 30));
  const bz = (t: number): [number, number] => { const P = [[GC[0].x - 70, GC[0].y - 100], [GC[0].x - 230, GC[0].y - 380], [GC[0].x + 230, GC[0].y - 380], [GC[0].x + 70, GC[0].y - 100]]; const u = 1 - t; return [0, 1].map(i => u ** 3 * P[0][i] + 3 * u * u * t * P[1][i] + 3 * u * t * t * P[2][i] + t ** 3 * P[3][i]) as [number, number]; };
  const [wx, wy] = S.on('skip', 30) ? bz(wk) : [GC[0].x, GC[0].y];
  const textIn = S.ease('only', 22);
  return (<>
    <H at="rules" color={C.green}>Four rules</H>
    <Svg>
      {/* lawn */}
      <rect x={60} y={220} width={1800} height={760} rx={30} fill="#1e3020" opacity={0.9} />
      <rect x={60} y={220} width={1800} height={760} rx={30} fill="none" stroke="#2f4a2f" strokeWidth={3} />
      {Array.from({length: 70}, (_, i) => { const x = 90 + (i * 263) % 1740, y = 260 + (i * 151) % 720; return <path key={i} d={`M${x},${y} l4,-14 M${x + 8},${y} l-2,-12 M${x + 14},${y} l5,-10`} stroke="#355a34" strokeWidth={2.4} />; })}
      {/* path stretches with their method names */}
      <Paving x0={GC[0].x + 110} x1={GC[1].x - 110} y={GC[0].y} p={s1} />
      <Paving x0={GC[1].x + 110} x1={GC[2].x - 110} y={GC[0].y} p={s2} />
      {s1 > 0.6 ? <Tx x={(GC[0].x + GC[1].x) / 2} y={GC[0].y + 10} s={28} c="#1c2a3e" m w={700} o={span(s1, 0.6, 1)}>request_review</Tx> : null}
      {s2 > 0.6 ? <Tx x={(GC[1].x + GC[2].x) / 2} y={GC[0].y + 10} s={28} c="#1c2a3e" m w={700} o={span(s2, 0.6, 1)}>approve</Tx> : null}
      {lp > 0 ? <g>
        <path d={loop} fill="none" stroke="#1d2a1b" strokeWidth={78} opacity={0.6 * lp} />
        <path d={loop} fill="none" stroke="#c4b48a" strokeWidth={64} strokeDasharray={`${700 * lp} 700`} />
        {lp > 0.7 ? <Tx x={GC[0].x} y={GC[0].y - 280} s={28} c="#1c2a3e" m w={700} o={span(lp, 0.7, 1)}>approve</Tx> : null}
      </g> : null}
      {/* the paved circles */}
      {GC.map((g, k) => pc[k] > 0.01 ? <g key={k} transform={`translate(${g.x},${g.y}) scale(${pc[k]})`}>
        <circle r={128} fill="#1d2a1b" opacity={0.6} />
        <circle r={118} fill="#d6c9a4" />
        {Array.from({length: 12}, (_, i) => <line key={i} x1={0} y1={0} x2={118 * Math.cos(i * Math.PI / 6)} y2={118 * Math.sin(i * Math.PI / 6)} stroke="#b4a57c" strokeWidth={3} />)}
        <circle r={62} fill="#d6c9a4" stroke="#b4a57c" strokeWidth={3} />
        <circle r={118} fill="none" stroke={g.c} strokeWidth={10} />
        <text x={0} y={12} textAnchor="middle" fontFamily={FONT} fontSize={k === 2 ? 34 : 40} fontWeight={800} fill="#1d1a12">{g.t}</text>
      </g> : null)}
      {GC.map((g, k) => pc[k] > 0.5 ? <Tx key={k} x={g.x} y={g.y + 176} s={28} c={g.c} w={700} o={span(pc[k], 0.5, 1)}>{g.sub}</Tx> : null)}
      {/* only published gives out its text */}
      {textIn > 0 ? <g opacity={textIn} transform={`translate(${GC[2].x},${GC[2].y - 196 + (1 - textIn) * 30})`}>
        <rect x={-210} y={-34} width={420} height={56} rx={10} fill="#f3ecd9" stroke={ST.pub} strokeWidth={3} />
        <text x={0} y={2} textAnchor="middle" fontFamily={FONT} fontSize={26} fontWeight={700} fill="#1d1a12">{POST_TEXT}</text>
      </g> : null}
      {/* the walker who tries approve on a draft */}
      {S.on('skip') ? <g transform={`translate(${wx},${wy})`} opacity={S.ease('skip', 10)}>
        <circle r={26} fill={ST.draft} stroke="#3a2c0a" strokeWidth={4} />
        <circle r={10} fill="#3a2c0a" opacity={0.5} />
      </g> : null}
      {S.on('skip', 120) ? <Tx x={GC[0].x + 250} y={GC[0].y - 250} s={30} c={ST.draft} w={700} a="start" o={S.ease('skip', 14, 120)}>still a draft</Tx> : null}
    </Svg>
  </>);
};

// ------------------------------------------------------------------ S0102 What we want to write
const CX2 = 1050, CY2 = 300, CS2 = 0.92;
export const S0102: React.FC = () => {
  const S = useS();
  const g = rustGeom(70, 250, 22);
  const at = (k: string, d = 0) => S.at(k, d);
  const pull = [pulse(S.f, at('add', 4)) + pulse(S.f, at('calls', 0)), pulse(S.f, at('req', 4)) + pulse(S.f, at('calls', 26)), pulse(S.f, at('appr', 4)) + pulse(S.f, at('calls', 52))];
  const win = S.on('txt') ? <div style={{fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.text, textAlign: 'center', lineHeight: 1.15, opacity: S.ease('txt', 12)}}>I ate a salad<br />for lunch today</div>
    : S.on('e2') ? <span style={{opacity: S.ease('e2', 10)}}>""</span> : S.on('e1') ? <span style={{opacity: S.ease('e1', 10)}}>""</span> : <span />;
  const band = S.lin('nothing', 54);
  const check = (cue: string, line: number) => S.on(cue) ? <div style={{position: 'absolute', left: g.colX(64) + 26, top: g.lineTop(line) - 4, fontFamily: FONT, fontSize: 30, fontWeight: 900, color: C.green, transform: `scale(${S.sp(cue, 4)})`}}>✓</div> : null;
  return (<>
    <H at="code" color={C.blue}>The code we'd like to write</H>
    <RustCard code={MAIN} x={70} y={250} s={22} at="code" lineAt={[undefined, undefined, undefined, 'make', undefined, 'add', 'e1', undefined, 'req', 'e2', undefined, 'appr', 'txt', undefined]}
      hl={[{line: 5, at: 'add', out: 'e1', color: C.blue}, {line: 8, at: 'req', out: 'e2', color: C.blue}, {line: 11, at: 'appr', out: 'txt', color: C.blue}]} />
    {check('e1', 6)}{check('e2', 9)}{check('txt', 12)}
    {band > 0 && band < 1 ? <div style={{position: 'absolute', left: 74, width: 930, top: lerp(250, 250 + 22 + 14 * 33, band), height: 46, background: `linear-gradient(180deg, transparent, ${rgba('#fff6d0', 0.28)}, transparent)`, borderTop: `2px solid ${rgba('#fff6d0', 0.5)}`}} /> : null}
    {S.on('nothing', 56) ? <Lab x={74} y={g.lineTop(14) + 30} s={28} c={C.dim} o={S.ease('nothing', 14, 56)}>nothing in it is called a state</Lab> : null}
    <Svg>
      {S.on('code', 20) ? <g opacity={S.ease('code', 20, 20)}>
        <Cage x={CX2} y={CY2 + (1 - S.ease('code', 26, 20)) * 40} s={CS2} pull={pull.map(v => Math.min(1, v))} winText={win} winDark={0.6} hideSlot={1} glow={S.ease('own', 20) * (1 - 0.6 * S.lin('own', 40, 40))} litLever={S.on('calls') && !S.on('calls', 80) ? Math.min(2, Math.floor((S.f - S.at('calls')) / 26)) : -1} />
      </g> : null}
    </Svg>
  </>);
};

// ------------------------------------------------------------------ S0103 The state pattern
const CX3 = 700, CY3 = 250, CS3 = 0.92;
export const S0103: React.FC = () => {
  const S = useS();
  const gq = cageGeo(CX3, CY3, CS3);
  const [cx, cy] = gq.card;
  const reveal = S.ease('slot', 20), drop = S.sp('slot', 18, {damping: 14});
  const rl = S.on('rules') ? Math.min(1, Math.floor((S.f - S.at('rules')) / 40)) : -1;
  const res = [S.sp('next', 0), S.sp('next', 12)];
  const askP = pulse(S.f, S.at('asks', 4), 9, 40, 14), rod = smooth(S.lin('asks', 16, 8)) * (1 - S.lin('change', 12));
  const [lx, ly] = gq.lever(2);
  // the green card goes out of frame and comes back reworded
  const away = S.ease('change', 26), back = S.ease('change', 30, 44);
  const gy = lerp(lerp(780, -200, away), 780, back), reword = S.on('change', 40);
  const alone = S.ease('alone', 20);
  return (<>
    <H at="pattern" color={C.violet}>The state pattern</H>
    <Svg>
      {/* cards in reserve, behind the cage */}
      {res[0] > 0.01 ? <RuleCard x={lerp(560, 420, res[0])} y={560} k="review" s={0.9} rot={-4} o={Math.min(1, res[0] * 1.5)} /> : null}
      {res[1] > 0.01 ? <RuleCard x={lerp(560, 420, res[1])} y={gy} k="pub" s={0.9} rot={3} o={Math.min(1, res[1] * 1.5)} lines={reword ? [['approve', 'stay'], ['content', 'text + date']] : undefined} lit={reword ? 1 : -1} litP={S.ease('change', 16, 50)} /> : null}
      <Cage x={CX3} y={CY3} s={CS3} pull={[0, 0, askP]} winDark={0.6} hideSlot={1 - reveal} glow={alone * (1 - 0.5 * S.lin('alone', 30, 30))}>
        {S.on('slot', 18) ? <g transform={`translate(0,${(1 - drop) * -260})`}><RuleCard x={(cx - CX3) / CS3} y={(cy - CY3) / CS3} k="draft" s={CARD_IN} lit={askP > 0.5 || rod > 0.5 ? 1 : rl} litP={1} /></g> : null}
      </Cage>
      {rod > 0 ? <g opacity={rod}>
        <path d={`M${lx},${ly} C${lx - 80},${ly - 40} ${cx + 220},${cy + 60} ${lerp(lx, cx + 150, rod)},${lerp(ly, cy + 26, rod)}`} fill="none" stroke="#e0b65a" strokeWidth={6} strokeDasharray="1 0" />
        <circle cx={lerp(lx, cx + 150, rod)} cy={lerp(ly, cy + 26, rod)} r={8} fill="#f0cf7c" />
      </g> : null}
      {alone > 0 ? <Tx x={CX3 + 240 * CS3} y={CY3 + 790 * CS3} s={28} c={C.gold} w={700} o={alone}>the cage hasn't changed</Tx> : null}
    </Svg>
    {S.on('asks') ? <div style={{position: 'absolute', left: 1500, top: 720, width: 360, fontFamily: FONT, fontSize: 40, fontWeight: 800, lineHeight: 1.2, color: C.text, opacity: S.ease('asks', 20, 30)}}>
      the post <span style={{color: C.blue}}>asks</span>;<br />the state <span style={{color: ST.draft}}>decides</span></div> : null}
  </>);
};
