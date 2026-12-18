// "Many senders" and the close.
import React from 'react';
import {C, FONT, H, Svg, Ring, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, rustGeom, paintRust} from '../rustkit';
import {Lab, Illus, Question, useGapDim, useAfterGap} from '../motifs';
import {R} from '../palette';
import {TH} from '../marks';
import {Crew, Flag, InkMap, Land, Log, LogEnd, Mill, NearBank, Stream, Water, MP, HEAD, MAPW, MAPH, Tx, mono, mix, lerp, seg, smooth, cl01, dk, INK, PAPER, FARY, NEARY, MILL, WOOD, BARK, BARKD, BURN, PLANK, PLANKD} from '../world';
import {TWO_TRIM, TWO_A, TWO_B, TWO_C, KEPT_TRIM, KEPT_DROP} from '../code';

const MOUTH = MILL.x - 70;
const back = (t: React.ReactNode) => <span style={{background: 'rgba(16,18,22,.8)', padding: '2px 12px', borderRadius: 8}}>{t}</span>;

// ------------------------------------------------------------------ points along the map's rivers
type P = [number, number];
const cub = (a: P, b: P, c: P, d: P, t: number): P => { const u = 1 - t; return [u * u * u * a[0] + 3 * u * u * t * b[0] + 3 * u * t * t * c[0] + t * t * t * d[0], u * u * u * a[1] + 3 * u * u * t * b[1] + 3 * u * t * t * c[1] + t * t * t * d[1]]; };
/** 'M a C b c d S e g' -> a point at t in 0..1 (each cubic half of t), and the heading there. */
const along = (d: string, t: number): {p: P; ang: number} => {
  const n = (d.match(/-?\d+(\.\d+)?/g) ?? []).map(Number);
  const a: P = [n[0], n[1]], b: P = [n[2], n[3]], c: P = [n[4], n[5]], e: P = [n[6], n[7]], c2: P = [n[8], n[9]], g: P = [n[10], n[11]];
  const b2: P = [2 * e[0] - c[0], 2 * e[1] - c[1]];
  const tt = Math.max(0, Math.min(1, t));
  const seg2 = tt < 0.5 ? [a, b, c, e] : [e, b2, c2, g], k = tt < 0.5 ? tt * 2 : tt * 2 - 1;
  const p = cub(seg2[0], seg2[1], seg2[2], seg2[3], k), q = cub(seg2[0], seg2[1], seg2[2], seg2[3], Math.min(1, k + 0.01));
  const p0 = k >= 0.99 ? cub(seg2[0], seg2[1], seg2[2], seg2[3], k - 0.01) : p;
  return {p, ang: Math.atan2(q[1] - p0[1], q[0] - p0[0]) * 180 / Math.PI};
};
/** A small log on the map (map units), lying along the stream. */
const MapLog: React.FC<{d: string; t: number; c: string; o?: number}> = ({d, t, c, o = 1}) => {
  const {p, ang} = along(d, t);
  return <g transform={`translate(${p[0]},${p[1]}) rotate(${ang})`} opacity={o}><rect x={-26} y={-9} width={52} height={18} rx={9} fill={BARK} stroke={INK} strokeWidth={2.5} /><rect x={-14} y={-9} width={7} height={18} fill={c} /><rect x={8} y={-9} width={7} height={18} fill={c} /></g>;
};
/** A gate across a stream on the map, at t along it. down 0..1. */
const MapGate: React.FC<{d: string; t: number; down: number; o?: number}> = ({d, t, down, o = 1}) => {
  const {p, ang} = along(d, t);
  return <g transform={`translate(${p[0]},${p[1]}) rotate(${ang + 90})`} opacity={o}>
    <rect x={-30} y={-7 - (1 - down) * 40} width={60} height={14} fill={mix(PAPER, '#8d6a48', 0.7)} stroke={INK} strokeWidth={2.5} opacity={0.35 + 0.65 * down} />
    {[-36, 36].map(k => <circle key={k} cx={k} cy={0} r={9} fill={mix(PAPER, '#5f4630', 0.8)} stroke={INK} strokeWidth={2.5} />)}
  </g>;
};

// ------------------------------------------------------------------ S0801 Clone the transmitter
export const S0801: React.FC = () => {
  const S = useS(), f = S.f, MX = 60, MY = 280, k = 0.8;
  const inkA = S.ease('clone', 30, 6), tx1 = S.sp('clone', 24);
  const walk = seg(f, S.at('takes'), S.at('takes', 70));
  const blue = S.ease('orig', 16), recolor = S.ease('orig', 10, 10);
  const run = S.on('same') ? (f - S.at('same')) * 0.5 : undefined;
  const words1 = ['"hi"', '"from"', '"the"', '"thread"'], words2 = ['"more"', '"messages"', '"for"', '"you"'];
  const cx = lerp(HEAD.main[0] - 46, HEAD.a[0] - 46, walk), cy = lerp(HEAD.main[1] + 6, HEAD.a[1] + 6, walk);
  return (<>
    <H at="now" color={C.teal}>Clone the transmitter</H>
    <Svg>
      <InkMap x={MX} y={MY} s={k} spin={run === undefined ? 0 : run * 4} under={<>
        {['b', 'c'].map(n => <Stream key={n} d={(MP as any)[n]} dash ink={0} sketch={0.5} />)}
        <Stream d={MP.a} dash={inkA < 1} ink={inkA} sketch={1 - inkA} run={run} />
        <Stream d={MP.main} ink={1} run={run} />
      </>}>
        <Flag x={HEAD.main[0]} y={HEAD.main[1]} t="tx" c={mix(TH.one, TH.two, recolor)} ink={INK} h={110} s={30} />
        <Flag x={1004} y={300} t="rx" c={TH.main} ink={INK} h={110} s={30} flip />
        {tx1 > 0 ? <Flag x={HEAD.a[0]} y={HEAD.a[1]} t="tx1" c={TH.one} up={tx1} ink={INK} h={110} s={30} /> : null}
        <Crew x={cx} y={cy} s={0.3} color={TH.one} walk={walk > 0 && walk < 1 ? f * 0.4 : undefined} flip={false} />
        {blue > 0 ? <Crew x={lerp(60, HEAD.main[0] - 46, blue)} y={HEAD.main[1] + 6} s={0.3} color={TH.two} o={blue} walk={blue < 1 ? f * 0.4 : undefined} /> : null}
        {run !== undefined ? [0, 1, 2].map(i => <g key={i}><MapLog d={MP.a} t={((run / 60 + i / 3) % 1)} c={TH.one} /><MapLog d={MP.main} t={((run / 80 + i / 3 + 0.15) % 1) * 0.9} c={TH.two} /></g>) : null}
      </InkMap>
      {/* each crew's four logs, lined up on its bank */}
      {S.on('words') ? [words1, words2].map((ws, r) => ws.map((w, i) => { const p = S.sp('words', r * 20 + i * 6); return p > 0 ? <g key={r + w} opacity={Math.min(1, p * 1.5)}><Log x={300 + i * 200} y={870 + r * 86 - (1 - p) * 20} L={184} r={28} t={w} ts={w.length > 7 ? 21 : 24} band={r ? TH.two : TH.one} seed={'w' + r + i} /></g> : null; })) : null}
    </Svg>
    {S.on('words') ? <>
      <Lab x={60} y={852} s={30} mono c={TH.one} o={S.ease('words', 12)}>tx1</Lab>
      <Lab x={60} y={938} s={30} mono c={TH.two} o={S.ease('words', 12, 20)}>tx</Lab>
    </> : null}
    <RustCard x={1110} y={196} s={24} code={TWO_TRIM} lineAt={['clone', 'takes', 'takes', 'takes', 'takes', 'orig', 'orig', 'orig', 'orig', 'orig']} hl={[{line: 0, at: 'clone', d: 10, from: 4, to: 7, color: TH.one}, {line: 3, at: 'takes', d: 10, from: 4, to: 7, color: TH.one}, {line: 8, at: 'orig', d: 10, from: 4, to: 6, color: TH.two}]} />
    {S.on('takes') ? <Illus x={1110} y={590} t="trimmed" o={S.ease('takes', 12)} /> : null}
    {S.on('takes') ? <Lab x={1110} y={650} s={30} c={TH.one} o={S.ease('takes', 12, 20)}><span style={{fontFamily: mono}}>tx1</span>: the clone, for one thread</Lab> : null}
    {S.on('orig') ? <Lab x={1110} y={710} s={30} c={TH.two} o={S.ease('orig', 12, 20)}><span style={{fontFamily: mono}}>tx</span>: the original, for the other</Lab> : null}
    {S.on('same') ? <Lab x={1110} y={770} s={30} c={TH.main} o={S.ease('same', 12)}>both send to the same <span style={{fontFamily: mono}}>rx</span></Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0802 Which comes first?
const ORANGE = ['hi', 'from', 'the', 'thread'];
const words = (t: string) => t.split('\n').map(l => l.replace('Got: ', ''));
export const S0802: React.FC = () => {
  const S = useS(), f = S.f;
  const M: P = [720, 430], L0: P = [40, 250], R0: P = [1880, 250], LC: P = [420, 230], RC: P = [1240, 220], T1: P = [720, 528];
  const q = (a: P, c: P, b: P, t: number): P => [(1 - t) * (1 - t) * a[0] + 2 * (1 - t) * t * c[0] + t * t * b[0], (1 - t) * (1 - t) * a[1] + 2 * (1 - t) * t * c[1] + t * t * b[1]];
  const dir = (a: P, c: P, b: P, t: number) => { const dx = 2 * (1 - t) * (c[0] - a[0]) + 2 * t * (b[0] - c[0]), dy = 2 * (1 - t) * (c[1] - a[1]) + 2 * t * (b[1] - c[1]); return Math.atan2(dy, dx) * 180 / Math.PI; };
  const pens = [TWO_A, TWO_B, TWO_C].map(words), PX = [120, 540, 960], PW = 360, PY = 566, RH = 46;
  const fadeBlue = interpolate(f, [S.at('right', 6), S.at('right', 16), S.at('right', 46), S.at('right', 54)], [0, 1, 1, 0], CL);
  const fadeOrange = interpolate(f, [S.at('right', 56), S.at('right', 66), S.at('right', 92), S.at('right', 100)], [0, 1, 1, 0], CL);
  const diff = S.ease('differ', 14);
  const flow = f * 0.004;
  const tvLog = (x: number, y: number, w: number, c: string, o = 1, key?: string) => <g key={key} opacity={o}><rect x={x - w / 2} y={y - 16} width={w} height={32} rx={16} fill={BARK} stroke={BARKD} strokeWidth={2} /><rect x={x - w / 2 + 14} y={y - 16} width={8} height={32} fill={c} /><rect x={x + w / 2 - 22} y={y - 16} width={8} height={32} fill={c} /></g>;
  return (<>
    <Svg>
      {/* the meeting of the two streams, from above */}
      <defs><clipPath id="meet802"><rect x={60} y={180} width={1800} height={360} rx={18} /></clipPath></defs>
      <g clipPath="url(#meet802)">
      <rect x={60} y={180} width={1800} height={360} rx={18} fill="#2b4535" />
      {Array.from({length: 60}, (_, i) => { const x = 80 + ((i * 131) % 1760), y = 196 + ((i * 71) % 330); return <path key={i} d={`M${x},${y} l4,-10 l3,10`} stroke="#3b5b46" strokeWidth={2.4} fill="none" />; })}
      {[[L0, LC, M], [R0, RC, M]].map(([a, c, b], i) => <path key={i} d={`M${a[0]},${a[1]} Q${c[0]},${c[1]} ${b[0]},${b[1]}`} stroke="#1f4a61" strokeWidth={78} fill="none" strokeLinecap="round" />)}
      <path d={`M${M[0]},${M[1]} L${T1[0]},${T1[1] + 20}`} stroke="#1f4a61" strokeWidth={96} />
      {[[L0, LC, M], [R0, RC, M]].map(([a, c, b], i) => <path key={i} d={`M${a[0]},${a[1]} Q${c[0]},${c[1]} ${b[0]},${b[1]}`} stroke="#2a5f7a" strokeWidth={60} fill="none" strokeLinecap="round" />)}
      <path d={`M${M[0]},${M[1]} L${T1[0]},${T1[1] + 20}`} stroke="#2a5f7a" strokeWidth={78} />
      {Array.from({length: 4}, (_, i) => { const t = ((flow + i / 4) % 1); const pL = q(L0, LC, M, t), pR = q(R0, RC, M, (t + 0.125) % 1); return <g key={i}>
        <g transform={`translate(${pL[0]},${pL[1]}) rotate(${dir(L0, LC, M, t)})`}>{tvLog(0, 0, 96, TH.one)}</g>
        <g transform={`translate(${pR[0]},${pR[1]}) rotate(${dir(R0, RC, M, (t + 0.125) % 1)})`}>{tvLog(0, 0, 96, TH.two)}</g></g>; })}
      </g>
      <Tx x={300} y={330} s={28} c={TH.one}>tx1</Tx><Tx x={1600} y={330} s={28} c={TH.two}>tx</Tx>
      {/* three pens */}
      {pens.map((ws, p) => <g key={p}>
        <rect x={PX[p]} y={PY} width={PW} height={RH * 8 + 64} rx={14} fill="#1d3b4c" stroke={PLANK} strokeWidth={10} />
        <Tx x={PX[p] + PW / 2} y={PY + 40} s={26} c={C.dim}>{`run ${p + 1}`}</Tx>
        {ws.map((w, i) => {
          const t0 = 16 + p * 14 + i * 12, pin = seg(f, t0, t0 + 10);
          if (pin <= 0) return null;
          const isO = ORANGE.includes(w), c = isO ? TH.one : TH.two;
          const o = (isO ? 1 - 0.8 * fadeOrange : 1 - 0.8 * fadeBlue) * pin;
          const y = PY + 76 + i * RH - (1 - pin) * 30;
          const differs = p > 0 && w !== pens[0][i];
          return <g key={i} opacity={o}>
            <rect x={PX[p] + 24} y={y - 18} width={PW - 48} height={38} rx={19} fill={WOOD} stroke={differs && diff > 0 ? mix(BARKD, C.gold, diff) : BARKD} strokeWidth={differs && diff > 0 ? 2 + 3 * diff : 2} />
            <rect x={PX[p] + 40} y={y - 18} width={10} height={38} fill={c} /><rect x={PX[p] + PW - 50} y={y - 18} width={10} height={38} fill={c} />
            <text x={PX[p] + PW / 2} y={y + 9} fontFamily={mono} fontSize={26} fontWeight={700} fill={BURN} textAnchor="middle">{w}</text>
          </g>;
        })}
      </g>)}
    </Svg>
    <H at="run" color={C.teal}>Which comes first?</H>
    <Illus x={1380} y={572} t="three runs; yours will differ" />
    {S.on('right') ? <Lab x={1380} y={640} s={28} c={C.text} w={470} o={S.ease('right', 12)}>each sender’s words: <span style={{color: C.gold}}>always in order</span></Lab> : null}
    {S.on('differ') ? <Lab x={1380} y={730} s={28} c={C.text} w={470} o={S.ease('differ', 12)}>how the two mix: <span style={{color: C.gold}}>different from run to run</span></Lab> : null}
    {S.on('sleeps') ? <Lab x={1380} y={820} s={28} c={C.dim} w={470} o={S.ease('sleeps', 12)}>change the sleeps, and there are more ways still</Lab> : null}
    {S.on('hard') ? <Lab x={1380} y={910} s={30} c={C.gold} w={470} o={S.ease('hard', 12)}>interesting, and hard</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0803 One transmitter too many (pause)
export const S0803: React.FC = () => {
  const S = useS(), f = S.f, MX = 60, MY = 250, k = 0.88;
  const dim = useGapDim(0.13), aft = useAfterGap();
  const g = S.gaps[0], g0 = g ? Math.round((g.at + 0.2) * S.fps) : 1e9, g1 = g ? g0 + Math.round(g.d * S.fps) : 1e9;
  const tf = f < g0 ? f : f < g1 ? g0 : f - (g1 - g0); // the world stands still during the countdown
  const ink = S.ease('twice', 26), crews = S.ease('twice', 16, 14), keeps = S.sp('keeps');
  const sits = S.at('sits'), pack = seg(f, sits, sits + 40), gAB = seg(f, sits + 10, sits + 40);
  const d0 = S.at('drop', 24), gMain = seg(f, d0, d0 + 24), e = S.at('end');
  const tau = 14, sp = (t: number) => t < e ? t * 4 : e * 4 + 4 * tau * (1 - Math.exp(-(t - e) / tau));
  const spin = sp(tf);
  const logs0 = S.at('twice', 30), logs1 = S.at('q', -10); // eight messages, sent and received before the question
  const runAB = Math.min(tf, sits + 20) * 0.5, runMain = Math.min(tf, d0 + 10) * 0.5;
  const s = 22, cx = 1210, cy = 196, G = rustGeom(cx, cy, s);
  const typed = Math.floor(KEPT_DROP.length * seg(f, S.at('drop'), S.at('drop', 20)));
  const still = S.ease('still', 14);
  return (<>
    <H at="small" color={C.red}>One transmitter too many</H>
    <Svg>
      <InkMap x={MX} y={MY} s={k} spin={spin} under={<>
        <Stream d={MP.c} dash ink={0} sketch={0.4} />
        <Stream d={MP.a} dash={ink < 1} ink={ink} run={runAB} water={1 - 0.8 * gAB} />
        <Stream d={MP.b} dash={ink < 1} ink={ink} run={runAB} water={1 - 0.8 * gAB} />
        <Stream d={MP.main} ink={1} run={runMain} water={1 - 0.8 * gMain} />
      </>}>
        <Flag x={1004} y={300} t="rx" c={TH.main} ink={INK} h={110} s={30} flip />
        {ink > 0 ? <><Flag x={HEAD.a[0]} y={HEAD.a[1]} t="tx1" c={TH.one} up={ink} ink={INK} h={110} s={30} /><Flag x={HEAD.b[0]} y={HEAD.b[1]} t="tx2" c={TH.two} up={ink} ink={INK} h={110} s={30} /></> : null}
        {keeps > 0 ? <Flag x={HEAD.main[0]} y={HEAD.main[1]} t="tx" c={TH.main} up={keeps} ink={INK} h={110} s={30} /> : null}
        {crews > 0 && pack < 1 ? <><Crew x={HEAD.a[0] - 46} y={HEAD.a[1] + 6} s={0.3} color={TH.one} o={crews * (1 - pack)} /><Crew x={HEAD.b[0] - 46} y={HEAD.b[1] + 6} s={0.3} color={TH.two} o={crews * (1 - pack)} /></> : null}
        {still > 0 ? <ellipse cx={HEAD.main[0] - 40} cy={HEAD.main[1] - 10} rx={70} ry={56} fill="none" stroke={C.red} strokeWidth={4} strokeDasharray="8 8" opacity={still} /> : null}
        {/* the gates */}
        {ink > 0 ? <><MapGate d={MP.a} t={0.16} down={gAB} o={ink} /><MapGate d={MP.b} t={0.16} down={gAB} o={ink} /></> : null}
        {keeps > 0 ? <MapGate d={MP.main} t={0.14} down={gMain} o={keeps} /> : null}
        {/* eight logs come down and reach the mill */}
        {Array.from({length: 8}, (_, i) => { const a = i % 2 === 0, t0 = logs0 + i * 12, p = seg(tf, t0, t0 + (logs1 - logs0) - 84); return p > 0 && p < 1 ? <MapLog key={i} d={p < 0.6 ? (a ? MP.a : MP.b) : MP.main} t={p < 0.6 ? p / 0.6 : 0.52 + (p - 0.6) / 0.4 * 0.46} c={a ? TH.one : TH.two} /> : null; })}
      </InkMap>
    </Svg>
    <div style={{opacity: dim}}>
      <RustCard x={cx} y={cy} s={s} code={KEPT_TRIM} hl={[{line: 2, at: 'twice', from: 4, to: 7, color: TH.one}, {line: 7, at: 'twice', d: 10, from: 4, to: 7, color: TH.two}, {line: 0, at: 'keeps', from: 5, to: 7, color: C.text}]} />
      {typed > 0 ? <div style={{position: 'absolute', left: G.colX(0), top: G.lineTop(11), height: G.lh, lineHeight: `${G.lh}px`, fontFamily: mono, fontSize: s, whiteSpace: 'pre', color: R.ident}}>{paintRust(KEPT_DROP.slice(0, typed))}</div> : null}
      {S.on('drop') ? <div style={{position: 'absolute', left: G.colX(0) - 8, top: G.lineTop(11), width: 10 * G.cw + 16, height: G.lh, border: `2px solid ${C.green}`, borderRadius: 6, opacity: S.ease('drop', 10, 20)}} /> : null}
      <Illus x={cx} y={cy + 16 * G.lh + 64} t="for example, trimmed" />
    </div>
    <Question at="q" x={60} y={850} w={1080}>All eight arrive. Does the program end?</Question>
    <Ring x={1530} y={900} r={58} />
    {aft > 0 && S.on('no') ? <Lab x={60} y={850} s={44} c={C.red} o={aft}>No.</Lab> : null}
    {S.on('sits') ? <Lab x={200} y={862} s={30} c={C.text} o={S.ease('sits', 12)}>{back('it prints all eight, then just sits there')}</Lab> : null}
    {S.on('still') ? <Lab x={200} y={918} s={30} c={C.red} o={still}>{back(<>one transmitter left: <span style={{fontFamily: mono}}>tx</span>, in main, unused</>)}</Lab> : null}
    {S.on('only') ? <Lab x={1210} y={cy + 16 * G.lh + 120} s={28} c={TH.main} w={640} o={S.ease('only', 12) * (1 - S.ease('drop', 12))}>main waits for a message only main could send</Lab> : null}
    {S.on('end') ? <Lab x={1210} y={cy + 16 * G.lh + 120} s={30} c={C.green} o={S.ease('end', 12)}>drop it first, and the program ends</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0901 Own it, then let it go
const Chip: React.FC<{x: number; y: number; t: string; o: number; to: P[]}> = ({x, y, t, o, to}) => o > 0 ? (
  <g opacity={o}>
    {to.map((p, i) => <path key={i} d={`M${x},${y + 30} Q${x},${(y + p[1]) / 2 + 30} ${p[0]},${p[1]}`} stroke={C.gold} strokeOpacity={0.8} strokeWidth={3} strokeDasharray="6 7" fill="none" />)}
    {to.map((p, i) => <circle key={'c' + i} cx={p[0]} cy={p[1]} r={8} fill={C.gold} />)}
    <rect x={x - t.length * 14 - 26} y={y - 30} width={t.length * 28 + 52} height={60} rx={14} fill="rgba(20,16,14,.88)" stroke={C.gold} strokeWidth={3} />
    <circle cx={x} cy={y} r={60} fill={C.gold} opacity={0.08 * o} />
    <text x={x} y={y + 12} fontFamily={mono} fontSize={34} fontWeight={700} fill={C.gold} textAnchor="middle">{t}</text>
  </g>) : null;
export const S0901: React.FC = () => {
  const S = useS(), f = S.f;
  const eve = 1;
  const launch = (i: number) => S.at('chan', 20) + i * 34;
  const pile = Math.floor(6 * seg(f, S.at('pieces'), S.at('pieces', 80)));
  const t0 = S.at('sent'), tl = Math.min(MOUTH - 280, -320 + Math.max(0, f - t0) * 13);
  return (<>
    <Svg>
      <Land eve={eve} /><Water flow={f * 2.5} eve={eve} />
      <Mill part="back" spin={f * 5} lit={1} />
      {Array.from({length: 6}, (_, i) => { const a = i % 2 === 0, l0 = launch(i), x0 = a ? 300 : 700, x = Math.min(MOUTH - 110, x0 + Math.max(0, f - l0) * 7); const into = seg(f, l0 + (MOUTH - 110 - x0) / 7, l0 + (MOUTH - 110 - x0) / 7 + 12); return f >= l0 && into < 1 ? <Log key={i} x={x} y={FARY + 70} L={180} r={26} band={a ? TH.one : TH.two} float={1} seed={'c' + i} o={1 - into} /> : null; })}
      {f >= t0 ? <Log x={tl} y={FARY + 84} L={520} r={46} t="Sent and Gone" ts={40} float={1} seed="ttl9" /> : null}
      <Mill part="front" lit={1}>{null}</Mill>
      {/* the one who waits, at the mill's door */}
      <Crew x={MILL.x + 130} y={MILL.floor} s={0.5} color={TH.main} folded />
      {/* crews and their tool chest */}
      <g><rect x={50} y={FARY - 60} width={90} height={56} rx={6} fill={PLANK} stroke={PLANKD} strokeWidth={4} /><rect x={50} y={FARY - 66} width={90} height={14} rx={4} fill={dk(PLANK, 0.2)} /><rect x={88} y={FARY - 46} width={14} height={12} fill="#c9a14a" /></g>
      <Crew x={230} y={FARY - 4} s={0.6} color={TH.one} />
      <Crew x={640} y={FARY - 4} s={0.6} color={TH.two} />
      <NearBank eve={eve} />
      {/* the pile: pieces collected in one place */}
      {Array.from({length: pile}, (_, i) => { const row = i < 3 ? 0 : i < 5 ? 1 : 2, col = i < 3 ? i : i < 5 ? i - 3 : 0; return <g key={i}><LogEnd x={1150 + col * 60 + row * 30} y={930 - row * 52} r={30} seed={'p' + i} rings={4} /><circle cx={1150 + col * 60 + row * 30} cy={930 - row * 52} r={30} fill="none" stroke={i % 2 ? TH.two : TH.one} strokeWidth={5} /></g>; })}
      <Chip x={420} y={250} t="spawn" o={S.ease('new', 14, 20)} to={[[230, 380], [640, 380]]} />
      <Chip x={1720} y={880} t="join" o={S.ease('join', 14)} to={[[MILL.x + 150, MILL.floor - 150]]} />
      <Chip x={130} y={340} t="move" o={S.ease('move', 14)} to={[[95, FARY - 70]]} />
      <Chip x={860} y={300} t="send" o={S.ease('chan', 14, 20)} to={[[760, FARY + 40]]} />
      <Chip x={1180} y={240} t="recv" o={S.ease('recv', 14)} to={[[MILL.x - 40, FARY + 110]]} />
    </Svg>
  </>);
};
void rgba; void FONT; void smooth; void cl01; void MAPW; void MAPH; void NEARY; void lerp; void TWO_TRIM; void WOOD; void Water;
