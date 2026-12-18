// S2 Averages: the log column of readings (R3) and what each averaging method makes of it.
import React, {useMemo} from 'react';
import * as d3 from 'd3';
import {C, FONT, HAND, MONO, SERIF, H, In, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {V} from '../values';
import {Sheet, Slate, Chalk, Panel, Shadow, BrassTag, Ink} from '../world';
import {LogColumn, Reckoning, Vernier, Code, Fm, Lbl, Note, ez, li, since, span, lerp, clamp01, smooth, fmt} from '../motifs';
import {bakeMatter, snapAt, Matter} from '../lib3d';

const SIG = V.signal as number[];
const ROLL = V.avg.roll as number[];          // t = 4 .. 49
const BAD = V.avg.badC as number[];
const one = (x: number) => x.toFixed(1);

/** The brass frame that lies over the log column: five rows tall, with a chalk tab on its right edge. */
const BrassFrame: React.FC<{x: number; y: number; w: number; h: number; val: string; rub?: number}> = ({x, y, w, h, val, rub = 0}) => (
  <g>
    <rect x={x + 6} y={y + 8} width={w} height={h} rx={8} fill="none" stroke="#000" strokeOpacity={0.45} strokeWidth={16} />
    <rect x={x} y={y} width={w} height={h} rx={8} fill={rgba(C.lamp, 0.07)} stroke="url(#w-brass)" strokeWidth={14} />
    {[[x, y], [x + w, y], [x, y + h], [x + w, y + h]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={8} fill="url(#w-brassR)" stroke="#6e5018" strokeWidth={1.5} />)}
    <rect x={x + w + 7} y={y + h / 2 - 54} width={150} height={108} rx={6} fill="url(#w-slate)" stroke="url(#w-brass)" strokeWidth={6} />
    <text x={x + w + 82} y={y + h / 2 - 22} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={20} fill={rgba(C.chalk, 0.7)}>average</text>
    <text x={x + w + 82} y={y + h / 2 + 34} textAnchor="middle" fontFamily={HAND} fontSize={52} fill={C.chalk} opacity={1 - rub}>{val}</text>
  </g>
);

// ================================================================ S0201 The brass frame
export const S0201: React.FC = () => {
  const S = useS();
  const W = V.window, t0 = W.t - 4;                     // first row in the frame (t = 5)
  const CX = 330, CY = 250, RH = 58, ROWS = 11, FIRST = 1;
  const rowY = (i: number) => CY + 60 + (i - FIRST) * RH;
  const fill = clamp01(since(S, 'noisy') / 40);           // readings inked down the page
  const slide = ez(S, 'fifth', 22);
  const fy = lerp(rowY(t0), rowY(t0 + 1), slide);
  const rub = ez(S, 'worked', 10), rewrite = ez(S, 'worked', 14, 14);
  return <>
    <H>Average the last five</H>
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      <Sheet x={150} y={CY - 20} w={520} h={ROWS * RH + 110} seed="log1" border={false}>
        <LogColumn x={CX - 150} y={20} w={240} rowH={RH} values={SIG} first={FIRST} rows={ROWS} ink={i => clamp01(fill * 14 - (i - FIRST))} s={44} />
      </Sheet>
      {S.on('last') ? <g opacity={ez(S, 'last', 14)}>
        <BrassFrame x={CX - 80} y={fy} w={260} h={5 * RH} val={rewrite > 0 ? one(W.next) : one(W.avg)} rub={rub > 0 && rewrite === 0 ? rub : 0} />
      </g> : null}
      {S.on('fifth', 14) ? <g opacity={li(S, 'fifth', 10, 14)}>
        <text x={CX + 205} y={rowY(t0 + 5) + RH * 0.72} textAnchor="start" fontFamily={HAND} fontWeight={700} fontSize={38} fill="#2f5a2c">+ ⅕</text>
        <text x={CX + 205} y={rowY(t0) + RH * 0.72} textAnchor="start" fontFamily={HAND} fontWeight={700} fontSize={38} fill={C.red}>− ⅕</text>
        <line x1={CX - 40} x2={CX + 150} y1={rowY(t0) + RH / 2} y2={rowY(t0) + RH / 2} stroke={C.red} strokeWidth={3} opacity={0.6} />
      </g> : null}
    </svg>
    <Illus x={760} y={940} t="readings: illustration" at="noisy" />
    <Code at="fifth" x={790} y={300} s={30} text={'newAverage = lastAverage + newest/5 − oldest/5'} />
    <In at="worked" x={790} y={440}>
      <div style={{fontFamily: SERIF, fontSize: 64, color: C.text, whiteSpace: 'nowrap'}}>{one(W.avg)} + <span style={{color: '#9fd39a'}}>{W.newest}⁄5</span> − <span style={{color: '#e88a7e'}}>{W.oldest}⁄5</span> = <b style={{color: C.brassL}}>{one(W.next)}</b></div>
    </In>
    <Lbl at="rolling" x={790} y={580} s={40} back={false}><span style={{fontFamily: SERIF, fontStyle: 'italic', color: C.brassL}}>a rolling average</span></Lbl>
    <Note at="buffer" x={790} y={680} s={32}>cost: keep five readings, divide every step</Note>
    {S.on('buffer') ? <Reckoning t={{div: 2, add: 2}} o={ez(S, 'buffer', 12)} /> : null}
  </>;
};

// ================================================================ S0202 Shavings (D3)
// The true rolling average in ink; the shortcut in red pencil, one step per reading. What each division throws away is shaved off and falls.
const GX0 = 200, GX1 = 1430, GY0 = 330, GY1 = 790;
const gx = d3.scaleLinear().domain([4, 49]).range([GX0, GX1]);
const gy = d3.scaleLinear().domain([0, 8]).range([GY1, GY0]);
const pts = (ys: number[], n = ys.length) => ys.slice(0, n).map((v, i) => [gx(i + 4), gy(v)] as [number, number]);
export const S0202: React.FC = () => {
  const S = useS();
  const SH = V.shave as number[];
  const f0 = S.at('vanish', 10), f1 = S.at('ends');
  const step = S.on('vanish', 10) ? Math.min(45, (S.f - f0) / ((f1 - f0) / 45)) : 0;
  const n = Math.floor(step);
  const ink = d3.line().curve(d3.curveLinear)(pts(ROLL)) || '';
  const red = d3.line().curve(d3.curveStepAfter)(pts(BAD, n + 1)) || '';
  const inkP = ez(S, 'save', 30);
  // shavings: each step's thrown-away fraction curls off the red line and falls to a pile under the sheet
  const curls = SH.map((v, k) => {
    const born = f0 + (k + 1) * ((f1 - f0) / 45);
    if (S.f < born || Math.abs(v) < 0.01) return null;
    const u = clamp01((S.f - born) / 16), sz = 10 + 22 * Math.abs(v);
    const sx0 = gx(k + 5), sy0 = gy(BAD[k + 1]);
    const px = 1600 + (k % 6) * 28 + (Math.floor(k / 6) % 2) * 14, py = 960 - Math.floor(k / 6) * 12;
    const x = lerp(sx0, px, smooth(u)), y = lerp(sy0, py, u * u) - 60 * Math.sin(Math.PI * u);
    return <g key={k} transform={`translate(${x},${y}) rotate(${k * 47 + u * 200})`}>
      <path d={`M 0 0 m ${-sz} 0 a ${sz} ${sz * 0.7} 0 1 1 ${sz * 1.4} ${sz * 0.3} a ${sz * 0.6} ${sz * 0.4} 0 1 1 ${-sz * 0.8} 0`} fill="none" stroke="#d9b27a" strokeWidth={5} strokeLinecap="round" />
      <path d={`M ${-sz} 0 a ${sz} ${sz * 0.7} 0 1 1 ${sz * 1.4} ${sz * 0.3}`} fill="none" stroke={C.red} strokeWidth={2} />
    </g>;
  });
  const worst = V.worst22;
  return <>
    <H>Five over four is one</H>
    <In at="four" x={110} y={232}>
      <div style={{fontFamily: SERIF, fontSize: 46, color: C.text, whiteSpace: 'nowrap', display: 'flex', gap: 36}}>
        {[4, 5, 6, 7].map(a => <span key={a}>{a} ÷ 4 = <b style={{color: C.brassL}}>{Math.floor(a / 4)}</b></span>)}
      </div>
    </In>
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      <Sheet x={110} y={300} w={1450} h={600} seed="g22" border>
        <g transform="translate(-110,-300)">
          {[0, 2, 4, 6, 8].map(v => <g key={v}><line x1={GX0} x2={GX1} y1={gy(v)} y2={gy(v)} stroke={rgba(C.blue, 0.22)} strokeWidth={1.5} /><text x={GX0 - 20} y={gy(v) + 10} textAnchor="end" fontFamily={SERIF} fontSize={30} fill={C.ink}>{v}</text></g>)}
          {[10, 20, 30, 40, 49].map(t => <text key={t} x={gx(t)} y={GY1 + 44} textAnchor="middle" fontFamily={SERIF} fontSize={28} fill={rgba(C.ink, 0.7)}>{t}</text>)}
          <text x={(GX0 + GX1) / 2} y={GY1 + 82} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={22} fill={rgba(C.ink, 0.6)} letterSpacing={2}>READING</text>
          {inkP > 0 ? <path d={ink} fill="none" stroke={C.ink} strokeWidth={4} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - inkP} /> : null}
          {n > 0 || S.on('vanish', 10) ? <path d={red} fill="none" stroke={C.red} strokeWidth={4.5} strokeLinejoin="round" /> : null}
          {S.on('ends') ? <g opacity={ez(S, 'ends', 12)}>
            <circle cx={gx(49)} cy={gy(BAD[45])} r={9} fill={C.red} /><circle cx={gx(49)} cy={gy(ROLL[45])} r={9} fill={C.ink} />
            <text x={gx(49) + 20} y={gy(BAD[45]) + 10} fontFamily={HAND} fontWeight={700} fontSize={40} fill={C.red}>{BAD[45]}</text>
            <text x={gx(49) + 20} y={gy(ROLL[45]) + 14} fontFamily={HAND} fontWeight={700} fontSize={40} fill={C.ink}>{one(ROLL[45])}</text>
          </g> : null}
          {S.on('junk') ? <g opacity={ez(S, 'junk', 12)}>
            <line x1={gx(worst.t)} x2={gx(worst.t)} y1={gy(BAD[worst.t - 4])} y2={gy(ROLL[worst.t - 4])} stroke={C.red} strokeWidth={3} strokeDasharray="6 6" />
            <text x={gx(worst.t) - 14} y={gy(BAD[worst.t - 4]) - 18} textAnchor="end" fontFamily={HAND} fontWeight={700} fontSize={34} fill={C.red} stroke={C.paper} strokeWidth={8} paintOrder="stroke">worst: {worst.err} off</text>
          </g> : null}
        </g>
      </Sheet>
      <g>{curls}</g>
    </svg>
    <Code at="save" x={1000} y={210} s={32} text={'avg += (newest − oldest) / 5'} />
    {S.on('over') ? <div style={{position: 'absolute', left: 160, top: 920, display: 'flex', gap: 40, fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.text, opacity: ez(S, 'over', 12)}}>
      <span><span style={{display: 'inline-block', width: 40, height: 5, background: C.text, verticalAlign: 'middle', marginRight: 10}} />true rolling average</span>
      <span style={{color: '#e88a7e'}}><span style={{display: 'inline-block', width: 40, height: 5, background: C.red, verticalAlign: 'middle', marginRight: 10}} />this</span>
    </div> : null}
    <Lbl at="vanish" d={30} x={1600} y={990} s={22} back={false} c={C.dim}>what ÷ 5 threw away</Lbl>
  </>;
};

// ================================================================ S0203 The foot of the column
// The running total is inked at the foot of the column and re-inked with each reading: never divided. A bell-pull swings; only then is it divided.
export const S0203: React.FC = () => {
  const S = useS();
  const SUMS = V.sums as number[];
  const f0 = S.at('sum'), f1 = S.at('asks');
  const T0 = 9, T1 = 14;                                   // the column steps from reading 9 to reading 16
  const per = (f1 - f0) / (T1 - T0 + 0.6);
  const st = S.on('sum') ? Math.min(T1 - T0, (S.f - f0) / per) : 0;
  const k = Math.floor(st), fr = st - k, t = T0 + k;
  const RH = 60, ROWS = 6, CX = 330, CY = 240;
  const first = t - 5;
  const sum = SUMS[t - 4];
  const reink = st >= T1 - T0 ? 1 : clamp01((st - k) * 3);
  const slip = ez(S, 'asks', 20, 18);
  const ring = S.on('asks') ? Math.exp(-since(S, 'asks') / 14) * Math.sin(since(S, 'asks') * 0.35) * 16 : 0;
  const trueAvg = ROLL[t - 4], intAvg = Math.floor(sum / 5);
  const vErr = S.on('error') ? lerp(1.6, trueAvg - intAvg, ez(S, 'error', 26)) : 1.6;
  return <>
    <H>Keep the sum</H>
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      <Sheet x={120} y={CY - 10} w={700} h={ROWS * RH + 330} seed="log3" border={false}>
        <LogColumn x={CX - 120} y={10} w={200} rowH={RH} values={SIG} first={first} rows={ROWS} lit={[t - 4, t + 1]} s={44} />
        {/* pencilled + and − beside the reading that arrives and the one that leaves */}
        {S.on('sum') && k >= 0 ? <g opacity={1 - clamp01((st - k - 0.7) * 3)}>
          <text x={CX + 100} y={70 + 5 * RH + RH * 0.72} fontFamily={HAND} fontWeight={700} fontSize={40} fill="#2f5a2c">+ {SIG[t]}</text>
          <text x={CX + 100} y={70 + RH * 0.72} fontFamily={HAND} fontWeight={700} fontSize={40} fill={C.red}>− {SIG[t - 5]}</text>
        </g> : null}
        {/* the slip slides out from under the total, only when asked */}
        {slip > 0 ? <g transform={`translate(${CX - 200 + 300 * slip},${70 + ROWS * RH + 40})`}>
          <rect x={4} y={6} width={260} height={100} rx={4} fill="#000" opacity={0.2} />
          <rect x={0} y={0} width={260} height={100} rx={4} fill="#f8f1dc" stroke={rgba(C.ink, 0.45)} strokeWidth={2} />
          <text x={22} y={66} fontFamily={HAND} fontWeight={700} fontSize={48} fill={C.ink}>÷ 5 = {intAvg}</text>
        </g> : null}
        {/* the running total at the foot */}
        <line x1={CX - 210} x2={CX + 60} y1={70 + ROWS * RH + 20} y2={70 + ROWS * RH + 20} stroke={C.ink} strokeWidth={2.5} />
        <line x1={CX - 210} x2={CX + 60} y1={70 + ROWS * RH + 27} y2={70 + ROWS * RH + 27} stroke={C.ink} strokeWidth={2.5} />
        <rect x={CX - 210} y={70 + ROWS * RH + 36} width={280} height={110} fill="#efe2bf" />
        <text x={CX - 200} y={70 + ROWS * RH + 100} fontFamily={SERIF} fontStyle="italic" fontSize={34} fill={rgba(C.ink, 0.7)}>sum</text>
        <text x={CX - 40} y={70 + ROWS * RH + 104} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={64} fill={C.ink} opacity={S.on('sum') ? 0.35 + 0.65 * reink : 1}>{sum}</text>
      </Sheet>
      {/* the bell-pull on the bulkhead */}
      <Panel x={870} y={230} w={220} h={600} />
      <rect x={940} y={244} width={80} height={24} rx={6} fill="url(#w-brass)" />
      <g transform={`rotate(${ring} 980 260)`}>
        <path d="M 980 268 L 980 660" stroke="#b99a6a" strokeWidth={10} />
        {Array.from({length: 19}, (_, i) => <line key={i} x1={975} x2={985} y1={276 + i * 20} y2={286 + i * 20} stroke="#7a6038" strokeWidth={3} />)}
        <path d="M 980 660 q -26 10 -24 50 l -8 70 h 64 l -8 -70 q 2 -40 -24 -50 Z" fill={C.red} stroke="#6e1f18" strokeWidth={3} />
        <rect x={952} y={656} width={56} height={14} rx={5} fill="url(#w-brass)" />
      </g>
      <text x={980} y={870} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} fill={C.dim}>the bell-pull</text>
    </svg>
    <Code at="sum" x={1140} y={250} s={34} text={'sum += newest − oldest'} tag="exact" />
    <Code at="asks" d={10} x={1140} y={380} s={34} text={'average = sum / 5'} tag="only when asked" />
    <Note at="error" x={1140} y={520} s={30} w={600}>never a whole unit off, and it doesn't grow</Note>
    <Note at="big" x={1140} y={650} s={30} w={600}>divide big numbers by small ones</Note>
    <Note at="scale" x={1140} y={730} s={30} w={600}>scale up first, and know your <b>range</b></Note>
    {S.on('error') ? <Vernier err={Math.abs(vErr)} budget={1} max={2} o={ez(S, 'error', 12)} x={1340} y={890} label="error" /> : null}
  </>;
};

// ================================================================ S0204 The traverse board (D3 step line behind)
export const S0204: React.FC = () => {
  const S = useS();
  const B = V.avg.blocks as number[];
  const f0 = S.at('add'), f1 = S.dur - 30;
  const r = S.on('add') ? Math.min(50, (S.f - f0) / ((f1 - f0) / 50)) : 0;
  const n = Math.floor(r);                                 // readings taken so far
  const blocksDone = Math.floor(n / 5);
  const inBlock = n % 5;
  const sinceEnd = (r - blocksDone * 5);                   // in readings since the last block closed
  const lastSum = blocksDone > 0 ? SIG.slice((blocksDone - 1) * 5, blocksDone * 5).reduce((a, b) => a + b, 0) : 0;
  const curSum = SIG.slice(blocksDone * 5, n).reduce((a, b) => a + b, 0);
  const pop = blocksDone > 0 && sinceEnd < 0.8 ? clamp01(sinceEnd / 0.8) : 1;
  // graph behind: the rolling average in ink, the block average's flat steps in brass
  const X0 = 140, X1 = 1680, Y0 = 520, Y1 = 900;
  const x = d3.scaleLinear().domain([0, 50]).range([X0, X1]), y = d3.scaleLinear().domain([0, 7]).range([Y1, Y0]);
  const ink = d3.line().curve(d3.curveLinear)(ROLL.map((v, i) => [x(i + 4 + 1), y(v)] as [number, number])) || '';
  const steps: [number, number][] = [];
  for (let b = 0; b < blocksDone; b++) { steps.push([x(b * 5 + 5), y(B[b])]); steps.push([x(Math.min(50, b * 5 + 10)), y(B[b])]); }
  const stepPath = blocksDone ? d3.line().curve(d3.curveLinear)(steps) || '' : '';
  const BX = 860, BY = 200;
  return <>
    <H>Only when asked</H>
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      <Sheet x={100} y={470} w={1640} h={500} seed="g24" border={false}>
        <g transform="translate(-100,-470)">
          {[0, 2, 4, 6].map(v => <g key={v}><line x1={X0} x2={X1} y1={y(v)} y2={y(v)} stroke={rgba(C.blue, 0.2)} strokeWidth={1.5} /><text x={X0 - 14} y={y(v) + 9} textAnchor="end" fontFamily={SERIF} fontSize={26} fill={C.ink}>{v}</text></g>)}
          {Array.from({length: 11}, (_, b) => <line key={b} x1={x(b * 5)} x2={x(b * 5)} y1={Y0} y2={Y1} stroke={rgba(C.ink, 0.12)} strokeWidth={1.5} />)}
          <path d={ink} fill="none" stroke={rgba(C.ink, 0.75)} strokeWidth={3.5} opacity={ez(S, 'block', 20)} />
          {stepPath ? <path d={stepPath} fill="none" stroke="#9a7424" strokeWidth={7} strokeLinecap="round" /> : null}
          {S.on('exact') ? Array.from({length: blocksDone}, (_, b) => <circle key={b} cx={x(b * 5 + 5)} cy={y(B[b])} r={9} fill="none" stroke={C.red} strokeWidth={3.5} opacity={ez(S, 'exact', 10)} />) : null}
          <text x={X1 - 10} y={Y0 - 14} textAnchor="end" fontFamily={FONT} fontWeight={700} fontSize={22} fill={rgba(C.ink, 0.6)}>— rolling average   ▬ block average</text>
        </g>
      </Sheet>
      {/* the traverse board */}
      <g transform={`translate(${BX},${BY})`}>
        <Shadow x={0} y={0} w={860} h={250} r={14} />
        <rect x={0} y={0} width={860} height={250} rx={16} fill="url(#w-mah)" stroke="#1d0d08" strokeWidth={3} />
        <rect x={14} y={14} width={832} height={222} rx={10} fill="none" stroke={rgba(C.brass, 0.4)} strokeWidth={2} />
        {[0, 1, 2, 3, 4].map(h => {
          const hx = 80 + h * 110, hy = 130, filled = h < inBlock || (blocksDone > 0 && inBlock === 0 && pop < 1);
          const lift = blocksDone > 0 && inBlock === 0 && pop < 1 ? -60 * pop : 0;
          return <g key={h}>
            <circle cx={hx} cy={hy} r={16} fill="#120805" stroke="#3e2115" strokeWidth={3} />
            {filled ? <g transform={`translate(${hx},${hy + lift})`} opacity={lift ? 1 - pop : 1}><rect x={-10} y={-56} width={20} height={58} rx={6} fill="url(#w-box)" stroke="#8d7440" strokeWidth={1.5} /><circle cx={0} cy={-58} r={15} fill="url(#w-box)" stroke="#8d7440" strokeWidth={1.5} /></g> : null}
          </g>;
        })}
        <rect x={590} y={28} width={240} height={194} rx={6} fill="url(#w-slate)" stroke="url(#w-brass)" strokeWidth={4} />
        <text x={710} y={92} textAnchor="middle" fontFamily={HAND} fontSize={48} fill={C.chalk}>Σ {inBlock ? curSum : lastSum}</text>
        {blocksDone > 0 && inBlock < 3 ? <text x={710} y={178} textAnchor="middle" fontFamily={HAND} fontSize={50} fill={C.chalk}>÷ 5 = {B[blocksDone - 1].toFixed(1)}</text> : null}
        <text x={300} y={214} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} fill={C.dim}>one peg a reading</text>
      </g>
    </svg>
    <Code at="add" x={110} y={250} s={34} text={'struct { sum; count; }'} tag="sketch" />
    <Lbl at="divide" x={110} y={360} s={28} c={C.dim} back={false}>add; at the end: sum ÷ count, then clear</Lbl>
    <Lbl at="nobuf" x={110} y={408} s={28} back={false}>memory: <b style={{color: C.brassL}}>two numbers</b>, not five readings</Lbl>
    <Lbl at="exact" d={10} x={100} y={985} s={26} back={false} c={C.text}>equal to the rolling average at each block's end <span style={{color: C.dim}}>·  {B.slice(0, 6).map(v => v.toFixed(1)).join(' · ')} …</span></Lbl>
  </>;
};

// ================================================================ S0205 The brass pin
export const S0205: React.FC = () => {
  const S = useS();
  const EMA = V.avg.ema as number[], EI = V.avg.emaInt as number[];
  const SX0 = 200, SX1 = 1640, SY = 640;
  const sx = (v: number) => SX0 + (v / 10) * (SX1 - SX0);
  // phase 1: the real-number average, readings 0..30 from {last} to {int}
  const a0 = S.at('last'), a1 = S.at('int', -10), N1 = 30;
  const p1 = S.on('last') ? Math.min(N1, (S.f - a0) / ((a1 - a0) / N1)) : 0;
  // phase 2: integers, readings 0..45 from {int} to {settles} + 40
  const b0 = S.at('int', 20), b1 = S.at('settles', 30), N2 = 45;
  const p2 = S.on('int', 20) ? Math.min(N2, (S.f - b0) / ((b1 - b0) / N2)) : -1;
  const phase2 = S.on('int');
  const p = phase2 ? Math.max(0, p2) : p1;
  const k = Math.floor(p), fr = smooth(clamp01((p - k) * 2.5));
  const arr = phase2 ? EI : EMA;
  const pinV = k + 1 < arr.length && k < (phase2 ? N2 : N1) ? lerp(arr[k], arr[k + 1], fr) : arr[Math.min(k, arr.length - 1)];
  const notches = ez(S, 'int', 16);
  const marks = Array.from({length: Math.min(k + 2, (phase2 ? N2 : N1) + 1)}, (_, i) => i).filter(i => i <= k + 1);
  return <>
    <H>One number to carry</H>
    <Code at="four" x={110} y={232} s={32} text={'average = (4 × average + reading) / 5'} />
    <In at="four" d={10} x={1000} y={236}>
      <div style={{fontFamily: SERIF, fontSize: 46, color: C.text, whiteSpace: 'nowrap'}}>4 × {V.emaLevel.step.old} + {V.emaLevel.step.new} = {V.emaLevel.step.sum} → <b style={{color: C.brassL}}>{V.emaLevel.step.out}</b></div>
    </In>
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      {/* the brass scale */}
      <Shadow x={SX0 - 40} y={SY} w={SX1 - SX0 + 80} h={70} r={8} />
      <rect x={SX0 - 40} y={SY} width={SX1 - SX0 + 80} height={70} rx={8} fill="url(#w-brass)" stroke="#6e5018" strokeWidth={2.5} />
      {Array.from({length: 51}, (_, i) => <line key={i} x1={sx(i / 5)} x2={sx(i / 5)} y1={SY + 4} y2={SY + (i % 5 ? 18 : 32)} stroke="#4a3610" strokeWidth={i % 5 ? 1.5 : 3} />)}
      {Array.from({length: 11}, (_, i) => <text key={i} x={sx(i)} y={SY + 60} textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize={26} fill="#3a2a0a">{i}</text>)}
      {/* coarse notches: in integers the pin can only rest at a whole number */}
      {notches > 0 ? Array.from({length: 11}, (_, i) => <path key={'n' + i} d={`M ${sx(i) - 16} ${SY} L ${sx(i)} ${SY + 22} L ${sx(i) + 16} ${SY} Z`} fill="#3a2a0a" opacity={notches} />) : null}
      {/* the faint line where the real level sits */}
      {phase2 ? <g opacity={ez(S, 'settles', 16)}>
        <line x1={sx(V.emaLevel.float)} x2={sx(V.emaLevel.float)} y1={SY - 330} y2={SY} stroke={rgba(C.text, 0.5)} strokeWidth={3} strokeDasharray="10 8" />
        <text x={sx(V.emaLevel.float) + 12} y={SY - 300} fontFamily={FONT} fontWeight={700} fontSize={26} fill={C.dim}>real level ≈ {V.emaLevel.float}</text>
      </g> : null}
      {/* readings pencilled on the scale, fading a fifth each step */}
      {S.on('last') ? marks.map(i => {
        const age = k + 1 - i, o = Math.pow(0.8, Math.max(0, age - 1)) * (i === k + 1 ? fr : 1);
        if (o < 0.05) return null;
        return <g key={i} opacity={o}>
          <line x1={sx(SIG[i])} x2={sx(SIG[i])} y1={SY - 90} y2={SY - 10} stroke={C.text} strokeWidth={3} />
          <text x={sx(SIG[i])} y={SY - 104} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={36} fill={C.text}>{SIG[i]}</text>
        </g>;
      }) : null}
      {/* the brass pin */}
      <g transform={`translate(${sx(pinV)},${SY})`}>
        <line x1={0} y1={0} x2={0} y2={-200} stroke="url(#w-brassH)" strokeWidth={8} />
        <circle cx={0} cy={-214} r={22} fill="url(#w-brassR)" stroke="#6e5018" strokeWidth={2} />
        <path d="M -8 0 L 0 14 L 8 0 Z" fill="#6e5018" />
      </g>
      <text x={sx(pinV)} y={SY - 260} textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize={42} fill={C.brassL}>{phase2 ? Math.round(pinV) : pinV.toFixed(2)}</text>
    </svg>
    <Lbl at="fade" x={110} y={780} s={30} back={false}>each old reading's weight shrinks by a fifth every step: <span style={{fontFamily: SERIF, fontStyle: 'italic', color: C.brassL}}>an exponential average</span></Lbl>
    <Note at="int" d={10} x={110} y={850} s={30} w={1500}>in integers: falls whenever the reading is lower, rises only if it's 5 higher → about {V.emaLevel.int}, where the real level is about {V.emaLevel.float}</Note>
    <Illus x={1490} y={300} t="readings: illustration" at="last" />
  </>;
};

// ================================================================ S0206 Weights in the rack (Matter.js)
// Five lead weights stamped with the readings drop into a sloping rack in sorted order (computed); the hook lifts the middle one.
const RACK = {x0: 360, x1: 1440, y0: 640, slope: 0.12};
const rackY = (x: number) => RACK.y0 + (x - RACK.x0) * RACK.slope;
export const S0206: React.FC = () => {
  const S = useS();
  const M = V.median5, win = M.win as number[], sorted = M.sorted as number[];
  const rad = (v: number) => 40 + 5.2 * v;
  // the computed order: each weight's slot along the rack, the heaviest against the bottom end
  const order = win.map((v, i) => ({v, i})).sort((a, b) => b.v - a.v || b.i - a.i);
  const slot: number[] = []; { let x = RACK.x1 - 8; order.forEach((o, j) => { const r = rad(o.v); x -= r; slot[o.i] = x; x -= r + 6; }); }
  const hoverX = (i: number) => 420 + i * 240, HY = 300;
  const T0 = S.at('sort', 26);
  const snaps = useMemo(() => bakeMatter(200, (e) => {
    e.gravity.y = 1.1;
    const ang = Math.atan(RACK.slope), len = RACK.x1 - RACK.x0 + 80;
    const floor = Matter.Bodies.rectangle((RACK.x0 + RACK.x1) / 2, rackY((RACK.x0 + RACK.x1) / 2) + 12, len, 24, {isStatic: true, angle: ang, friction: 0.02, frictionStatic: 0});
    const stop = Matter.Bodies.rectangle(RACK.x1 + 20, rackY(RACK.x1) - 70, 30, 200, {isStatic: true, angle: ang});
    const back = Matter.Bodies.rectangle(RACK.x0 - 40, rackY(RACK.x0) - 70, 30, 200, {isStatic: true, angle: ang});
    const bodies = win.map((v, i) => Matter.Bodies.circle(slot[i], HY, rad(v), {restitution: 0.15, friction: 0.02, frictionStatic: 0, frictionAir: 0.012, density: 0.002 + 0.0004 * v}));
    bodies.forEach(b => Matter.Body.setStatic(b, true));
    Matter.Composite.add(e.world, [floor, stop, back, ...bodies]);
    return {track: bodies, each: (k) => { order.forEach((o, j) => { if (k === 2 + j * 7) Matter.Body.setStatic(bodies[o.i], false); }); }};
  }), []);
  const glide = ez(S, 'sort', 24);
  const k = S.f - T0, snap = k < 0 ? null : snapAt(snaps, k);
  // the hook: lowers onto the middle weight and lifts it
  const midIdx = win.indexOf(M.median);
  const restMid = snapAt(snaps, 199)[midIdx];
  const down = ez(S, 'middle', 16), up = ez(S, 'middle', 22, 18);
  const hookY = lerp(120, restMid.y - rad(M.median) - 30, down) - up * 330;
  const lifted = S.on('middle', 18);
  return <>
    <H>The middle one</H>
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      {/* the rack */}
      <g>
        <path d={`M ${RACK.x0 - 60} ${rackY(RACK.x0 - 60)} L ${RACK.x1 + 40} ${rackY(RACK.x1 + 40)} L ${RACK.x1 + 40} ${rackY(RACK.x1 + 40) + 60} L ${RACK.x0 - 60} ${rackY(RACK.x0 - 60) + 60} Z`} fill="url(#w-mah)" stroke="#1d0d08" strokeWidth={3} />
        <path d={`M ${RACK.x1 + 5} ${rackY(RACK.x1 + 5) - 150} L ${RACK.x1 + 40} ${rackY(RACK.x1 + 40) - 150} L ${RACK.x1 + 40} ${rackY(RACK.x1 + 40) + 60} L ${RACK.x1 + 5} ${rackY(RACK.x1 + 5) + 60} Z`} fill="url(#w-mah)" stroke="#1d0d08" strokeWidth={3} />
        <path d={`M ${RACK.x0 - 75} ${rackY(RACK.x0 - 75) - 150} L ${RACK.x0 - 40} ${rackY(RACK.x0 - 40) - 150} L ${RACK.x0 - 40} ${rackY(RACK.x0 - 40) + 60} L ${RACK.x0 - 75} ${rackY(RACK.x0 - 75) + 60} Z`} fill="url(#w-mah)" stroke="#1d0d08" strokeWidth={3} />
        <text x={RACK.x1 - 20} y={rackY(RACK.x1) + 110} textAnchor="end" fontFamily={FONT} fontWeight={700} fontSize={24} fill={C.dim}>bottom end</text>
      </g>
      {/* the weights */}
      {S.on('glitch') ? win.map((v, i) => {
        let px = lerp(hoverX(i), slot[i], glide), py = HY - 60 * Math.sin(Math.PI * glide) * (i % 2 ? 1 : -0.6), a = 0;
        if (snap) { px = snap[i].x; py = snap[i].y; a = snap[i].a; }
        if (i === midIdx && lifted) { py = hookY + rad(v) + 30; px = restMid.x; a = snapAt(snaps, 199)[i].a; }
        const r = rad(v), glitch = v === Math.max(...win);
        return <g key={i} transform={`translate(${px},${py})`} opacity={ez(S, 'glitch', 12, i * 4)}>
          <circle cx={6} cy={10} r={r} fill="#000" opacity={0.4} />
          <circle cx={0} cy={0} r={r} fill="url(#w-lead)" stroke={glitch && S.on('ten') ? C.red : '#2d3034'} strokeWidth={glitch && S.on('ten') ? 6 : 3} />
          <g transform={`rotate(${(a * 180) / Math.PI})`}><circle cx={0} cy={0} r={r * 0.72} fill="none" stroke="#9aa0a6" strokeWidth={2} opacity={0.6} />
            <text x={0} y={r * 0.25} textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize={r * 0.75} fill="#1d1f22">{v}</text></g>
        </g>;
      }) : null}
      {/* the hook */}
      {S.on('middle') ? <g>
        <line x1={restMid.x} x2={restMid.x} y1={0} y2={hookY} stroke="#8d7440" strokeWidth={5} />
        <path d={`M ${restMid.x} ${hookY} l 0 14 q 0 26 -20 26 q -16 0 -18 -16`} fill="none" stroke="url(#w-brass)" strokeWidth={9} strokeLinecap="round" />
      </g> : null}
    </svg>
    <In at="sort" x={110} y={850}>
      <div style={{fontFamily: SERIF, fontSize: 48, color: C.text, whiteSpace: 'nowrap'}}>{win.join(' ')} <span style={{color: C.dim}}>→ sorted</span> {sorted.join(' ')}</div>
    </In>
    <Lbl at="middle" d={30} x={110} y={930} s={40} back={false}><span style={{fontFamily: SERIF}}>median <b style={{color: C.brassL}}>{M.median}</b></span></Lbl>
    <Lbl at="mean" x={420} y={938} s={34} back={false} c={C.dim}><span style={{fontFamily: SERIF}}>(mean {M.mean})</span></Lbl>
    <Note at="costs" x={1180} y={830} s={28}>sorting five: up to 10 comparisons</Note>
    <Note at="small" x={1180} y={910} s={28}>keep it small: 3 or 5 points</Note>
    <Illus x={1490} y={250} t="readings: illustration" at="glitch" />
  </>;
};
