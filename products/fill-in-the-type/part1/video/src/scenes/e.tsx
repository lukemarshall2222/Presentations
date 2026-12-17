// "What it costs" and the close: S0601–S0701.
import React from 'react';
import {C, FONT, MONO, H, Svg, Arrow, Ring, useS, rgba, interpolate, CL, rnd} from '../kit';
import {RustCard, rustGeom} from '../rustkit';
import {Lab, Illus, Badge, Fx, Question, useGapDim, Rs} from '../motifs';
import {monoStack} from '../palette';
import {V, Bottle, Plant, Trellis, RoseBush, Net, Leaf, Draw, Tx, Kind, mixHex} from '../world';
import {OPTION, SOMES, OPT_I32, OPT_F64, CALLS, COPIES, SIG_BOUND} from '../code';
import {pixelDissolve} from '@remotion/effects/pixel-dissolve';

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const mn = monoStack(MONO);

// ------------------------------------------------------------------ S0601 The compiler fills it in: pixelDissolve
export const S0601: React.FC = () => {
  const S = useS();
  const s = 40, GW = 16 * s * 0.6 + 80, GX = 960 - GW / 2, GY = 270, GH = 44 + 4 * 60;
  const CW = 17 * 34 * 0.6 + 80, LX = 90, RX = 1830 - CW, CY = 330, CH = 44 + 4 * 51;
  const dis = S.on('writes') ? S.lin('writes', 40) : 0;
  const up = S.on('some') ? S.ease('some', 26) : 0;
  const ls = 34, LW = 23 * ls * 0.6 + 76, lx = 960 - LW / 2, lY = lerp(606, 400, up), g = rustGeom(lx, lY, ls);
  const run = S.on('every') ? S.lin('every', 60, 6) : 0;
  const picked = [S.on('every') ? S.ease('every', 16, 24) : 0, S.on('every') ? S.ease('every', 16, 52) : 0];
  const born = S.on('writes') ? S.ease('writes', 20, 30) : 0;
  const cards: [number, string, string, string][] = [[LX, OPT_I32, 'i32', C.gold], [RX, OPT_F64, 'f64', C.blue]];
  const word = S.on('word') ? S.ease('word', 18) : 0;
  return (<>
    <H at="cost">What does it cost?</H>
    {S.on('no') ? <div style={{position: 'absolute', left: 720, top: 117, fontFamily: FONT, fontSize: 68, fontWeight: 800, color: C.green, opacity: S.ease('no', 10), transform: `scale(${0.8 + 0.2 * S.sp('no')})`, transformOrigin: '0 60%'}}>Nothing at run time.</div> : null}
    {S.on('cost') && dis < 1 ? <Fx x={Math.round(GX - 30)} y={GY - 20} w={GW + 60} h={GH + 60} effects={dis > 0 ? [pixelDissolve({progress: dis, columns: 34, rows: 22, seed: 6, feather: 0.12})] : []}>
      <RustCard x={30} y={20} s={s} at="cost" d={8} w={GW} code={OPTION} hl={[{line: 0, at: 'turns', d: 10, from: 11, to: 14, color: C.teal}, {line: 1, at: 'turns', d: 14, from: 9, to: 10, color: C.teal}]} />
    </Fx> : null}
    {/* its squares cross over and settle as two cards */}
    {S.on('writes') ? <Svg>{Array.from({length: 150}, (_, i) => {
      const t0 = S.at('writes', 2 + rnd('t' + i) * 24), p = interpolate(S.f, [t0, t0 + 22], [0, 1], {...CL, easing: (t: number) => t * t * (3 - 2 * t)});
      if (p <= 0 || born >= 1) return null;
      const side = i % 2, x0 = GX + rnd('x' + i) * GW, y0 = GY + rnd('y' + i) * GH, x1 = (side ? RX : LX) + 10 + rnd('u' + i) * (CW - 26), y1 = CY + 10 + rnd('v' + i) * (CH - 26);
      const x = lerp(x0, x1, p), y = lerp(y0, y1, p) - 60 * Math.sin(Math.PI * p);
      return <rect key={i} x={x} y={y} width={15} height={13} fill={i % 5 === 0 ? C.violet : i % 5 === 1 ? (side ? C.blue : C.gold) : '#2c313c'} stroke="#4a5160" strokeWidth={1} opacity={0.95 * (1 - born)} />;
    })}</Svg> : null}
    {S.on('turns') ? <RustCard x={lx} y={lY} s={ls} at="turns" d={10} w={LW} code={SOMES} hl={[{line: 0, at: 'every', d: 6, from: 14, to: 21, out: 'writes', color: C.gold}, {line: 1, at: 'every', d: 36, from: 12, to: 21, out: 'writes', color: C.blue}, {line: 0, at: 'kinds', d: 20, from: 14, to: 21, color: C.gold}, {line: 1, at: 'kinds', d: 34, from: 12, to: 21, color: C.blue}]} /> : null}
    {run > 0 && run < 1 ? <div style={{position: 'absolute', left: lx + 4, top: lerp(g.lineTop(0) - 20, g.lineTop(1) + 34, run), width: LW - 8, height: 20, background: `linear-gradient(180deg, transparent, ${rgba('#fff6d8', 0.5)}, transparent)`}} /> : null}
    {/* the two concrete types, lifted out, then pinned to their cards */}
    {cards.map(([x, code, t, c], i) => {
      const p = picked[i]; if (p <= 0) return null;
      const q = S.on('writes') ? S.ease('writes', 34) : 0;
      const x0 = lx + LW + 24 , y0 = lY + 22 + i * 56 - 6, x1 = x + CW / 2 - 50, y1 = CY - 76;
      return <React.Fragment key={t}>
        <div style={{position: 'absolute', left: lerp(lerp(x0 - 90, x0, p), x1, q), top: lerp(y0, y1, q), opacity: Math.min(1, p * 2)}}><Badge t={t} s={36} color={c} /></div>
        {born > 0 ? <div style={{opacity: born}}><RustCard x={x} y={CY} s={34} at={0} w={CW} code={code} border={c} hl={[{line: 1, at: 'like', from: 9, to: 12, color: c}, {line: 0, at: 'names', from: 5, to: 15, color: C.gold}]} /></div> : null}
      </React.Fragment>;
    })}
    {up > 0 ? <Svg>
      <Arrow x1={lx - 8} y1={g.lineY(0)} x2={LX + CW + 12} y2={CY + CH / 2} at="kinds" d={20} color={C.gold} w={5} />
      <Arrow x1={lx + LW + 8} y1={g.lineY(1)} x2={RX - 12} y2={CY + CH / 2} at="kinds" d={34} color={C.blue} w={5} />
    </Svg> : null}
    <Illus x={LX} y={CY + CH + 18} t="illustration of the result" o={born} /><Illus x={RX} y={CY + CH + 18} t="illustration of the result" o={born} />
    <Lab x={LX} y={CY + CH + 64} s={28} c={C.gold} o={S.on('names') ? S.ease('names', 12) : 0}>the real names are the compiler's own</Lab>
    <div style={{position: 'absolute', left: 0, top: 800, width: 1920, textAlign: 'center', fontFamily: FONT, fontSize: 84, fontWeight: 800, color: C.text, opacity: word, transform: `translateY(${(1 - word) * 24}px)`}}>mono<span style={{color: C.violet}}>morph</span>ization</div>
    <Lab x={0} y={916} w={1920} center s={36} o={S.on('rev') ? S.ease('rev', 14) : 0}>one generic definition in, one copy per concrete type out</Lab>
  </>);
};

// ------------------------------------------------------------------ S0602 How many copies? (pause): the cellar book
export const S0602: React.FC = () => {
  const S = useS();
  const dim = useGapDim(0.07);
  const X = 70, Y = 214, s = 27, BX = 80, BY = 428, BW = 940, BH = 540;
  const wr = (k: string, dur = 24, d = 2) => S.on(k, d) ? S.lin(k, dur, d) : 0;
  const l1 = wr('a'), l2 = wr('b'), tk1 = wr('a', 8, 30), tk2 = wr('share', 8, 6), tk3 = wr('b', 8, 30), cnt = wr('exact', 12);
  const ex = BX + 52, ey = [BY + 178, BY + 268];
  const open = S.on('two') ? S.ease('two', 16) : 0;
  // the pen: closed on the page, then uncapped and writing
  let pen: [number, number, number] = [BX + 600, BY + 262, 62];
  const to = (p: [number, number, number], q: [number, number, number], t: number): [number, number, number] => [lerp(p[0], q[0], t), lerp(p[1], q[1], t), lerp(p[2], q[2], t)];
  const rest: [number, number, number] = [BX + 600, BY + 262, 62];
  if (S.on('a')) pen = to([ex, ey[0] + 12, 24], [ex + 210, ey[0] + 12, 24], l1);
  if (S.on('a', 28)) pen = to([ex + 210, ey[0] + 12, 24], [ex + 292, ey[0] + 8, 24], wr('a', 8, 28));
  if (S.on('b')) pen = to([ex, ey[1] + 12, 24], [ex + 230, ey[1] + 12, 24], l2);
  if (S.on('b', 28)) pen = to([ex + 230, ey[1] + 12, 24], [ex + 292, ey[1] + 8, 24], wr('b', 8, 28));
  if (S.on('share')) pen = to([ex + 292, ey[1] + 8, 24], [ex + 344, ey[0] + 8, 24], S.ease('share', 12));
  if (S.on('once')) pen = to([ex + 344, ey[0] + 8, 24], rest, S.ease('once', 22));
  if (S.on('exact')) pen = to(rest, [BX + BW * 0.75 + 46, BY + 300, 24], S.ease('exact', 12));
  if (S.on('exact', 20)) pen = to([BX + BW * 0.75 + 46, BY + 300, 24], [BX + BW * 0.75 + 138, BY + 330, 14], S.ease('exact', 16, 20));
  const tick = (x: number, y: number, p: number, c = '#2d6b3c') => p > 0 ? <Draw d={`M${x - 14},${y} l10,13 l20,-30`} p={p} c={c} w={6} /> : null;
  const capOff = S.on('two') ? S.ease('two', 18) : 0;
  return (<>
    <H at="back">How many copies?</H>
    <RustCard x={X} y={Y} s={s} at="calls" code={CALLS} hl={[{line: 0, at: 'c1', from: 15, to: 47}, {line: 1, at: 'c1', d: 8, from: 15, to: 58}, {line: 2, at: 'c3', from: 15, to: 45, color: C.violet}]} />
    <Illus x={X + 1072} y={Y + 8} t="for example" o={S.on('calls') ? S.ease('calls', 12) : 0} />
    <Lab x={X + 1072} y={Y + 62} s={26} c={C.gold} o={S.on('c1') ? S.ease('c1', 12) : 0}>two lists of i32</Lab>
    <Lab x={X + 1072} y={Y + 104} s={26} c={C.violet} o={S.on('c3') ? S.ease('c3', 12) : 0}>one list of char</Lab>
    <div style={{position: 'absolute', inset: 0, opacity: dim * S.ease('back', 18, 6)}}>
      <Svg>
        <path d={`M${BX - 16},${BY + 14} H${BX + BW + 16} V${BY + BH + 12} Q${BX + BW * 0.75},${BY + BH - 6} ${BX + BW / 2},${BY + BH + 22} Q${BX + BW * 0.25},${BY + BH - 6} ${BX - 16},${BY + BH + 12} Z`} fill="#6b2f2a" stroke="#3f1a17" strokeWidth={5} strokeLinejoin="round" />
        {[6, 3, 0].map(k => <path key={k} d={`M${BX - k},${BY + k} Q${BX + BW * 0.25},${BY - 20 + k} ${BX + BW / 2},${BY + 12 + k} Q${BX + BW * 0.75},${BY - 20 + k} ${BX + BW + k},${BY + k} V${BY + BH - 14 + k} Q${BX + BW * 0.75},${BY + BH - 34 + k} ${BX + BW / 2},${BY + BH + k} Q${BX + BW * 0.25},${BY + BH - 34 + k} ${BX - k},${BY + BH - 14 + k} Z`} fill={k ? '#d8ceb4' : V.paper} stroke="#a99d7c" strokeWidth={2} />)}
        <path d={`M${BX + BW / 2 - 44},${BY + 4} L${BX + BW / 2},${BY + 12} V${BY + BH} L${BX + BW / 2 - 44},${BY + BH - 16} Z`} fill="#000" opacity={0.1} /><path d={`M${BX + BW / 2},${BY + 12} L${BX + BW / 2 + 44},${BY + 4} V${BY + BH - 16} L${BX + BW / 2},${BY + BH} Z`} fill="#000" opacity={0.14} />
        {[0, 1].flatMap(pg => [0, 1, 2, 3].map(i => <path key={`${pg}${i}`} d={`M${BX + 40 + pg * (BW / 2)},${BY + 200 + i * 90} h${BW / 2 - 84}`} stroke="#9db3c9" strokeWidth={2.5} />))}
        <path d={`M${BX + 370},${BY + 60} V${BY + BH - 50}`} stroke="#d58a86" strokeWidth={2.5} opacity={0} />
        <Tx x={BX + 46} y={BY + 72} a="start" s={30} c="#6b2f2a">Compiled versions</Tx><path d={`M${BX + 44},${BY + 102} h${BW / 2 - 92}`} stroke="#6b2f2a" strokeWidth={3} />
        <path d={`M${BX + BW / 2 + 8},${BY + BH - 4} l-3,48 l14,-10 l14,10 v-52 Z`} fill={V.rose} />
        {[[l1, 'largest, i32', 0], [l2, 'largest, char', 1]].map(([p, t, i]: any) => p > 0 ? <g key={t}><clipPath id={`w${i}`}><rect x={ex - 6} y={ey[i] - 40} width={290 * p} height={80} /></clipPath><g clipPath={`url(#w${i})`}><text x={ex} y={ey[i] + 14} fontFamily={mn} fontSize={34} fontWeight={700} fontStyle="italic" fill="#1d3f7a">{t}</text></g></g> : null)}
        {tick(ex + 304, ey[0] + 2, tk1)}{tick(ex + 350, ey[0] + 2, tk2)}{tick(ex + 304, ey[1] + 2, tk3)}
        {cnt > 0 ? <g opacity={cnt}><text x={BX + BW * 0.75} y={BY + 340} textAnchor="middle" fontFamily={FONT} fontSize={210} fontWeight={800} fill="#1d3f7a">2</text></g> : null}
        {cnt > 0 ? <g opacity={S.ease('exact', 14, 10)}><Tx x={BX + BW * 0.75 + 18} y={BY + 410} s={20} c="#2b261d" mono>{COPIES.replace('--- ', '')}</Tx><Tx x={BX + BW * 0.75 + 18} y={BY + 452} s={23} c="#6d6450">debug build</Tx></g> : null}
      </Svg>
    </div>
    <Svg>
      <g opacity={S.ease('back', 16, 12)} transform={`translate(${pen[0]},${pen[1]}) rotate(${pen[2]})`}>
        <path d="M0,0 L9,-34 L-9,-34 Z" fill="#d9b75a" stroke="#7a5e1c" strokeWidth={2} opacity={capOff} /><rect x={-12} y={-176} width={24} height={144} rx={8} fill="#20345e" stroke="#0f1a33" strokeWidth={3} /><rect x={-13} y={-42} width={26} height={9} fill="#d9b75a" /><rect x={-7} y={-168} width={5} height={118} rx={2} fill="#6d8bc9" opacity={0.6} />
        {/* the cap: on the nib while closed, then off and away */}
        <g transform={`translate(${60 * capOff},${30 * capOff})`} opacity={1 - capOff}><rect x={-15} y={-78} width={30} height={82} rx={11} fill="#16264a" stroke="#0f1a33" strokeWidth={3} /><rect x={-16} y={-80} width={32} height={8} fill="#d9b75a" /><rect x={9} y={-70} width={6} height={56} rx={3} fill="#d9b75a" /></g>
      </g>
    </Svg>
    <Question at="q" x={1090} y={440} w={770}>How many versions of <span style={{fontFamily: mn, color: C.blue}}>largest</span> does the compiler write?</Question>
    <Ring x={1475} y={720} r={84} />
    <div style={{position: 'absolute', left: 1100, top: 440, fontFamily: FONT, fontSize: 120, fontWeight: 800, color: C.green, lineHeight: 1, opacity: open, transform: `scale(${0.8 + 0.2 * open})`, transformOrigin: '0 50%'}}>Two.</div>
    <div style={{position: 'absolute', left: 1100, top: 600}}>
      {[['i32', 'a', 'one for'], ['char', 'b', 'one for']].map(([t, k, l], i) => S.on(k) ? <div key={t} style={{position: 'absolute', left: 0, top: i * 78, display: 'flex', gap: 18, alignItems: 'center', opacity: S.ease(k, 12), fontFamily: FONT, fontSize: 38, fontWeight: 700, whiteSpace: 'nowrap'}}>{l} <Badge t={t} s={34} /></div> : null)}</div>
    <Lab x={1100} y={780} w={740} s={36} c={C.text} o={S.on('once') ? S.ease('once', 14) : 0}>once for each <span style={{color: C.teal}}>type</span>,<br />not once for each <span style={{color: C.gold}}>call</span></Lab>
  </>);
};

// ------------------------------------------------------------------ S0603 No slower: the bottling line
export const S0603: React.FC = () => {
  const S = useS();
  const BXs = [560, 960], FL = 886, h = 470, w = 170, MARK = 0.72;
  const t0 = S.at('when', 18), t1 = S.at('hand', 8);
  const lv = interpolate(S.f, [t0, t1], [0, MARK], CL);
  const flow = interpolate(S.f, [t0 - 8, t0, t1, t1 + 8], [0, 1, 1, 0], CL);
  const join = S.on('hand') ? S.ease('hand', 20, 8) : 0;
  const markY = FL - h * MARK;
  const roll = S.ease('when', 16) ;
  return (<>
    <H at="when">No slower</H>
    <Svg>
      {/* the manifold */}
      <path d="M180,300 H1240" stroke="#3d424d" strokeWidth={54} strokeLinecap="round" /><path d="M180,296 H1240" stroke={V.iron} strokeWidth={42} strokeLinecap="round" /><path d="M190,284 H1230" stroke={V.ironL} strokeWidth={8} strokeLinecap="round" opacity={0.75} />
      {[300, 760, 1130].map(x => <g key={x}><rect x={x - 16} y={268} width={32} height={62} rx={6} fill="#4a505c" stroke="#2d323b" strokeWidth={4} /><circle cx={x} cy={282} r={4} fill={V.ironL} /><circle cx={x} cy={316} r={4} fill={V.ironL} /></g>)}
      <circle cx={640} cy={232} r={34} fill={V.paper} stroke="#2d323b" strokeWidth={7} /><path d={`M640,232 l${22 * Math.cos(-2.4 + 1.9 * flow)},${22 * Math.sin(-2.4 + 1.9 * flow)}`} stroke={C.red} strokeWidth={5} strokeLinecap="round" /><rect x={632} y={262} width={16} height={16} fill="#2d323b" />
      {BXs.map(x => <g key={x}><path d={`M${x - 30},318 H${x + 30} L${x + 17},372 H${x - 17} Z`} fill="#b8892f" stroke="#6f5720" strokeWidth={4} /><rect x={x - 10} y={370} width={20} height={34} fill="#d9b75a" stroke="#6f5720" strokeWidth={3} />
        {flow > 0 ? <rect x={x - 7} y={402} width={14} height={Math.max(0, FL - h * lv - 402) * flow} fill={V.wine} rx={5} /> : null}</g>)}
      {/* the belt */}
      <rect x={170} y={FL + 4} width={1080} height={44} rx={22} fill="#2b3038" stroke="#14171c" strokeWidth={5} />
      {Array.from({length: 17}, (_, i) => <path key={i} d={`M${206 + i * 63 + roll * 8},${FL + 10} l-12,32`} stroke="#4a505c" strokeWidth={5} />)}
      {[205, 1215].map(x => <g key={x}><circle cx={x} cy={FL + 26} r={16} fill={V.iron} stroke="#14171c" strokeWidth={4} /><circle cx={x} cy={FL + 26} r={5} fill="#14171c" /></g>)}
      {BXs.map((x, i) => <Bottle key={x} x={x + (1 - roll) * -60} y={FL} w={w} h={h} level={lv} liquid={V.wine} id={`bt${i}`} cork={false} ry={12} />)}
      {/* the mark each should reach */}
      {BXs.map(x => <path key={x} d={`M${x - w / 2 - 26},${markY} h22 M${x + w / 2 + 4},${markY} h22`} stroke={C.gold} strokeWidth={5} strokeLinecap="round" opacity={S.ease('when', 12, 10)} />)}
      {join > 0 ? <path d={`M${lerp(760, 420, join)},${markY} H${lerp(760, 1110, join)}`} stroke={C.green} strokeWidth={5} /> : null}
    </Svg>
    {[['generic', C.teal], ['written by hand', C.gold]].map(([t, c], i) => <div key={t} style={{position: 'absolute', left: BXs[i] - 180, top: FL + 62, width: 360, textAlign: 'center', fontFamily: FONT, fontSize: 38, fontWeight: 800, color: c, opacity: S.ease('when', 14, 8)}}>{t}</div>)}
    <Illus x={1330} y={226} o={S.ease('when', 14, 8)} />
    <Lab x={1330} y={280} w={500} s={42} c={C.text} o={S.ease('when', 14, 30)}>No generic code is left in the program.</Lab>
    <Lab x={1330} y={412} w={500} s={34} o={S.on('look') ? S.ease('look', 14) : 0}>Nothing to look up.<br />Nothing to decide.</Lab>
    <Lab x={1330} y={markY - 26} w={500} s={44} c={C.green} o={join}>The same level.</Lab>
  </>);
};

// ------------------------------------------------------------------ S0701 Write it once: the callbacks
export const S0701: React.FC = () => {
  const S = useS();
  const GR = 800, HH = 200;
  const m = S.on('declare') ? S.ease('declare', 38) : 0;
  const rose = S.on('declare') ? S.ease('declare', 40, 8) : 0;
  const net = S.on('able') ? S.ease('able', 40) : 0;
  const ver = S.on('version') ? S.ease('version', 44) : 0;
  const unripe = S.on('declare') ? S.ease('declare', 30, 6) : 0;
  // two short rows, then one
  const from = [300, 590, 1330, 1620], to = [640, 920, 1200, 1480];
  const kinds: Kind[] = ['pale', 'pale', 'dark', 'dark'];
  const use = S.on('use') ? S.ease('use', 14) : 0;
  const end = 'Write it once with a T.', end2 = ' The compiler fills in the type.';
  const ep = S.on('end') ? S.ease('end', 18) : 0, fp = S.on('fills') ? S.ease('fills', 18) : 0;
  const q = S.on('end') ? S.lin('end', 46, 4) : 0;
  const qq = (a: number, b: number) => interpolate(q, [a, b], [0, 1], CL);
  const same = S.on('same') ? S.ease('same', 14) : 0;
  return (<>
    {m < 1 ? <div style={{opacity: Math.max(0, 1 - m * 4)}}><H at="two">The same code, twice</H></div> : null}
    <RustCard x={264} y={182} s={40} at="declare" code={SIG_BOUND} lineAt={[undefined]}
      hl={[{line: 0, at: 'declare', d: 4, from: 10, to: 12, color: C.teal}, {line: 0, at: 'use', from: 44, to: 45, color: C.teal}, {line: 0, at: 'use', d: 6, from: 52, to: 53, color: C.teal}, {line: 0, at: 'able', from: 12, to: 34, color: C.green}]} />
    <Svg>
      <g opacity={S.ease('two', 16)}>
        {m < 1 ? <g opacity={1 - m}><Trellis x0={130} x1={780} ground={GR} h={HH} posts={[160, 445, 750]} /><Trellis x0={1150} x1={1800} ground={GR} h={HH} posts={[1180, 1475, 1770]} /></g> : null}
        <Trellis x0={lerp(700, 230, m)} x1={lerp(1200, 1690, m)} ground={GR} h={HH} posts={[500, 780, 1060, 1340, 1640]} o={m} />
        {from.map((x, i) => <Plant key={i} x={lerp(x, to[i], m)} ground={GR} h={HH} span={270} seed={'z' + i} s={0.6} kinds={unripe > 0 && S.on('declare', 26) ? (i % 2 ? ['dark', 'pale', 'dark'] : ['pale', 'dark', 'pale']) : [kinds[i]]}
          raw={unripe * (1 - ver)} grape={S.on('version') ? 0.6 + 0.4 * ver : 1 - 0.4 * unripe} leaf={S.on('use') ? 1 : 1 - 0.0 * use} />)}
        <RoseBush x={360} ground={GR + 4} p={rose} s={1.05} />
        <Net id="n701" x0={240} x1={1680} y={492} y1={GR - 30} p={net} />
      </g>
      {/* the tendril round the W */}
      <g transform="translate(-16,0)"><Draw d="M330,985 C344,1004 372,1002 392,976" p={qq(0.45, 0.58)} c={V.leafD} w={8} /></g>
    </Svg>
    {S.on('two') && m < 1 ? <div style={{opacity: Math.max(0, 1 - m * 3)}}><div style={{position: 'absolute', left: 130, top: 880, width: 650, textAlign: 'center', opacity: S.ease('two', 14, 8)}}><Badge t="largest_i32" s={40} color={V.pale} /></div><div style={{position: 'absolute', left: 1150, top: 880, width: 650, textAlign: 'center', opacity: S.ease('two', 14, 14)}}><Badge t="largest_char" s={40} color={V.darkL} /></div>
      <div style={{position: 'absolute', left: 780, top: 620, width: 370, textAlign: 'center', fontFamily: FONT, fontSize: 40, fontWeight: 800, color: C.gold, opacity: S.ease('two', 14, 24)}}>one body,<br />two copies</div></div> : null}
    {same > 0 ? <div style={{position: 'absolute', left: 0, top: 330, width: 1920, display: 'flex', justifyContent: 'center', gap: 30}}>
      {['fn', 'struct', 'enum', 'impl'].map((t, i) => <div key={t} style={{opacity: S.ease('same', 12, i * 8), transform: `translateY(${(1 - S.ease('same', 12, i * 8)) * 20}px)`}}><Badge t={t} s={36} color={C.violet} /></div>)}</div> : null}
    {S.on('version') ? [['i32', V.pale, -1], ['char', V.darkL, 1]].map(([t, c, d]: any) => <div key={t} style={{position: 'absolute', left: d < 0 ? 100 : 1700, top: 560, opacity: ver}}><Badge t={t} s={38} color={c} /></div>) : null}
    <Lab x={0} y={412} w={1920} center s={34} c={C.green} o={S.on('free') ? S.ease('free', 14) : 0}>no cost when the program runs</Lab>
    <div style={{position: 'absolute', left: 402, top: 898, fontFamily: FONT, fontSize: 57, fontWeight: 800, color: C.text, whiteSpace: 'nowrap', lineHeight: '76px'}}><span style={{opacity: ep}}>Write it once with a <span style={{fontFamily: mn, color: C.teal}}>T</span>.</span><span style={{opacity: fp}}> {end2.trim()}</span></div>
    <Svg><g transform="translate(-16,0)">
      <Draw d="M170,860 C210,900 196,960 250,976 C290,986 310,960 330,985" p={qq(0, 0.45)} c={V.leafD} w={13} /><Draw d="M170,860 C210,900 196,960 250,976 C290,986 310,960 330,985" p={qq(0, 0.45)} c={V.leaf} w={8} />
      <Draw d="M392,976 C410,946 372,930 348,934 C322,938 326,962 342,960 C354,958 354,946 346,944" p={qq(0.58, 1)} c={V.leafD} w={10} /><Draw d="M392,976 C410,946 372,930 348,934 C322,938 326,962 342,960 C354,958 354,946 346,944" p={qq(0.58, 1)} c={V.leafL} w={6} />
      <Leaf x={208} y={922} s={0.55 * qq(0.15, 0.4)} rot={70} c={V.leaf} /><Leaf x={262} y={978} s={0.5 * qq(0.3, 0.5)} rot={170} c={V.leafL} />
    </g></Svg>
  </>);
};
void Rs; void mixHex;
