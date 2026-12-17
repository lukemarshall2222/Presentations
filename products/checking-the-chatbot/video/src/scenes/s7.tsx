// Scenes for section 7: What "99% sound" means (S7-1 … S7-4)
import React from 'react';
import {C, rgba, useS, Svg, H, MONO, Arrow} from '../kit';
import {Illus} from '../fx';
import {Lb, Tx, Draw, Courier, Hand, Pill, Sheet, txt, lerp, clamp01, mix, bump, wob} from '../motifs';

// ---------------------------------------------------------------- S7-1
// S7-1: the same red square inside two different frames
export const F30: React.FC = () => {
  const S = useS();
  const Z = 84, G = 14, X0 = 576, Y0 = 380;
  const sq = (r: number, c: number) => ({x: X0 + c * (Z + G), y: Y0 + r * (Z + G)});
  const valid = (r: number, c: number) => r < 2 && c < 5;
  const isRed = (r: number, c: number) => r === 1 && c === 2;
  const abst = (r: number, c: number) => (r === 1 && c >= 2 && c <= 4);
  const gOn = S.lin('7.60s', 10);
  const ab = S.lin('25.08s', 12);
  const pulse = S.on('15.60s') && !S.on('19.84s') ? bump(((S.f - S.at('15.60s')) % 24) / 24) : 0;
  const pf = S.ease('7.60s', 16, 8), sf = S.ease('11.28s', 18);
  const bright = S.lin('19.84s', 10);
  const sound = S.on('25.08s') ? lerp(97.5, 100, S.ease('25.08s', 20)) : 97.5;
  const rec = S.on('27.84s') ? 1 - 0.3 * S.ease('27.84s', 20) : 1;
  return (
    <>
      <H color={C.green}>Precision vs soundness</H>
      <Lb at="0.96s" x={0} y={230} w={1920} center s={56} c={C.text} wt={800}>99% sound?</Lb>
      <Svg>
        {S.on('0.96s') ? Array.from({length: 40}, (_, i) => {
          const r = Math.floor(i / 8), c = i % 8; const p = sq(r, c);
          let fill = rgba(C.slate, 0.25), st = C.slate;
          if (valid(r, c) && gOn > 0) { fill = rgba(isRed(r, c) ? C.red : C.green, 0.3 + 0.4 * gOn); st = isRed(r, c) ? C.red : C.green; }
          if (abst(r, c) && ab > 0) { fill = mix(fill as string, rgba(C.slate, 0.12), ab); st = mix(st, C.dim, ab); }
          const pl = isRed(r, c) ? pulse : 0;
          return <rect key={i} x={p.x - pl * 6} y={p.y - pl * 6} width={Z + pl * 12} height={Z + pl * 12} rx={10} fill={fill} stroke={st} strokeWidth={3 + pl * 3} opacity={S.lin('0.96s', 10, i * 0.4)} />;
        }) : null}
        {/* the precision frame round the ten */}
        {pf > 0 ? <rect x={X0 - 14} y={Y0 - 14} width={(5 * (Z + G) - G + 28) * pf} height={2 * (Z + G) - G + 28} rx={16} fill="none" stroke={C.amber} strokeWidth={5} /> : null}
        {/* the soundness frame round all forty */}
        {sf > 0 ? <rect x={X0 - 30} y={Y0 - 30} width={(8 * (Z + G) - G + 60) * sf} height={5 * (Z + G) - G + 60} rx={22} fill="none" stroke={mix(C.blue, '#b9d6ff', bright)} strokeWidth={5 + 3 * bright} /> : null}
        {gOn > 0 ? <Tx x={sq(1, 2).x + Z / 2} y={sq(1, 2).y + Z / 2 + 10} s={26} c={C.text} w={800} o={gOn * (1 - ab)}>wrong</Tx> : null}
      </Svg>
      {/* precision, left */}
      <Lb at="4.00s" x={100} y={380} w={430} s={40} c={C.amber} wt={800}>precision</Lb>
      <Lb at="7.60s" d={10} x={100} y={440} w={430} s={32} c={C.text} wt={600} mono>TP ÷ (TP + FP)</Lb>
      <Lb at="7.60s" d={14} x={100} y={494} w={430} s={26} c={C.dim} wt={600} wrap>when it says valid, how often is it right?</Lb>
      <Lb at="7.60s" d={18} x={100} y={580} w={430} s={24} c={C.dim} wt={600} wrap it>illustrative: 1 wrong out of 10 Valid verdicts</Lb>
      <Lb at="7.60s" d={8} x={X0} y={Y0 - 60} s={26} c={C.green} wt={700}>said Valid</Lb>
      {/* soundness, right */}
      <Lb at="4.00s" x={1400} y={380} w={460} s={40} c={C.blue} wt={800} wrap>soundness <span style={{...txt(28, 600, C.blue)}}>(as measured here)</span></Lb>
      <Lb at="11.28s" d={10} x={1400} y={494} w={460} s={32} c={C.text} wt={600} mono>1 − FP ÷ all decisions</Lb>
      <Lb at="11.28s" d={14} x={1400} y={548} w={460} s={26} c={C.dim} wt={600} wrap>how often does a wrong valid slip through?</Lb>
      <Lb at="11.28s" d={18} x={1400} y={634} w={460} s={24} c={C.dim} wt={600} wrap it>illustrative: 1 wrong Valid out of 40 requests</Lb>
      <Lb at="25.08s" x={100} y={680} w={430} s={26} c={C.dim} wt={700}>grey: abstains</Lb>
      <Lb at="0.96s" d={10} x={X0} y={Y0 + 5 * (Z + G) + 30} s={26} c={C.dim} wt={600}>requests (illustrative)</Lb>
      {S.on('25.08s') ? <div style={{position: 'absolute', left: 1400, top: 730, ...txt(32, 800, C.blue, true)}}>soundness {sound.toFixed(1)}% ↑</div> : null}
      {S.on('27.84s') ? <div style={{position: 'absolute', left: 1400, top: 784, display: 'flex', alignItems: 'center', gap: 14}}>
        <div style={{...txt(32, 800, C.amber)}}>recall ↓</div>
        <div style={{width: 200 * rec, height: 22, borderRadius: 6, background: rgba(C.amber, 0.6)}} />
      </div> : null}
      <Lb at="22.80s" x={0} y={940} w={1920} center s={34} c={C.text} wt={700}>a measured rate, not a logical guarantee</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S7-2
// S7-2: one answer edited three ways in pencil into three findings
export const F31: React.FC = () => {
  const S = useS();
  const lift = S.ease('8.88s', 20);
  const W = 1720, BX = 100, BY = 660, BH = 64;
  const sx = (n: number) => (n / 563) * W;
  const bar = S.ease('16.56s', 20);
  const triple = S.ease('20.80s', 18);
  const segs: [number, string, string][] = [[377, C.green, '377 Valid'], [112, C.red, ''], [56, C.amber, ''], [4, C.red, ''], [14, C.slate, '']];
  const Card: React.FC<{i: number; x: number; y: number}> = ({i, x, y}) => {
    const ed = i === 0 ? S.ease('11.80s', 12) : i === 1 ? S.ease('12.92s', 12) : S.ease('14.08s', 12);
    return (
      <div style={{position: 'absolute', left: x, top: y, width: 360, height: 230, boxSizing: 'border-box', borderRadius: 14, background: C.panel2, border: `2px solid ${rgba(C.paper, 0.5)}`, padding: '16px 20px'}}>
        <div style={{...txt(30, 700, C.paper)}}>{i === 1 && ed > 0 ? <><span style={{color: C.you, fontStyle: 'italic', opacity: ed}}>not </span>yes</> : 'yes'}</div>
        <div style={{position: 'relative', marginTop: 12, ...txt(26, 600, C.paper)}}>if <span style={{display: 'inline-block', width: 220, height: 10, borderRadius: 5, background: rgba(C.paper, 0.45), verticalAlign: 'middle'}} />
          {i === 0 && ed > 0 ? <div style={{position: 'absolute', left: 30, top: 14, width: 240 * ed, height: 4, background: C.you}} /> : null}
        </div>
        <div style={{marginTop: 14, width: 260, height: 10, borderRadius: 5, background: rgba(C.paper, 0.3)}} />
        {i === 2 && ed > 0 ? <div style={{marginTop: 14, ...txt(24, 600, C.you), fontStyle: 'italic', opacity: ed}}>+ a contradicting clause</div> : null}
      </div>
    );
  };
  const res: [string, string, string, string][] = [['drop a condition', 'SATISFIABLE', C.amber, '11.80s'], ['negate the claim', 'INVALID', C.red, '12.92s'], ['merge in a contradiction', 'IMPOSSIBLE', C.red, '14.08s']];
  return (
    <>
      <H color={C.blue}>The benchmark</H>
      <Svg>
        {S.on('4.40s') ? <g opacity={S.lin('4.40s', 10)}>{[0, 1, 2].map(i => <Sheet key={i} x={150 + i * 90} y={250 + i * 14} w={150} h={190} lines={5} />)}</g> : null}
      </Svg>
      {S.on('1.28s') ? [3, 2, 1, 0].map(i => <div key={i} style={{position: 'absolute', left: 120 + i * 10, top: 330 + i * 10, width: 380, height: 150, boxSizing: 'border-box', borderRadius: 12, background: C.panel2, border: `2px solid ${rgba(C.paper, 0.55)}`, opacity: S.lin('1.28s', 8, i * 2), padding: '14px 18px'}}>
        {i === 0 ? <><div style={{...txt(26, 700, C.paper)}}>Q: …</div><div style={{...txt(26, 700, C.paper), marginTop: 8}}>A: yes, if …</div></> : null}
      </div>) : null}
      <Lb at="1.28s" x={100} y={520} w={500} s={28} c={C.text} wt={700} wrap>ConditionalQA: 391 labelled Q&As over 59 documents</Lb>
      {/* three copies of one answer, each edited in pencil */}
      {lift > 0 ? [0, 1, 2].map(i => (
        <div key={i} style={{position: 'absolute', left: 0, top: 0, opacity: lift, transform: `translate(${lerp(0, 0, lift)}px, ${(1 - lift) * 30}px)`}}>
          <Card i={i} x={lerp(160, 640 + i * 420, lift)} y={250} />
        </div>
      )) : null}
      {res.map(([how, f, c, k], i) => (
        <React.Fragment key={i}>
          <Lb at={k} x={640 + i * 420} y={490} w={380} s={26} c={C.you} wt={600} it>{how}</Lb>
          <Lb at={k} d={8} x={640 + i * 420} y={528} w={380} s={30} c={c} wt={800} mono>→ {f}</Lb>
        </React.Fragment>
      ))}
      <Illus x={1450} y={206} t="illustration" at="8.88s" />
      {/* the benchmark bar */}
      <Lb at="16.56s" x={BX} y={BY - 52} s={32} c={C.text} wt={800}>ConditionalQA-logic: 563 examples</Lb>
      <Svg>
        {bar > 0 ? <>
          {triple > 0 ? [2, 1].map(k => <rect key={k} x={BX + k * 10 * triple} y={BY + k * 14 * triple} width={W * bar} height={BH} rx={8} fill={rgba(C.slate, 0.15)} stroke={rgba(C.slate, 0.5)} strokeWidth={2} />) : null}
          {(() => { let x = BX; return segs.map(([n, c], i) => { const w = sx(n) * bar; const el = <rect key={i} x={x} y={BY} width={w} height={BH} fill={rgba(c, 0.6)} stroke={C.bg} strokeWidth={2} />; x += w; return el; }); })()}
          <Tx x={BX + 20} y={BY + 43} s={30} c={C.bg} w={800} a="start" o={bar}>377 Valid</Tx>
          <Tx x={BX + sx(377) + 20} y={BY + 43} s={30} c={C.text} w={800} a="start" o={bar}>186 not</Tx>
        </> : null}
      </Svg>
      <Lb at="16.56s" d={12} x={BX + sx(377)} y={BY + BH + 40} w={W - sx(377)} s={26} c={C.dim} wt={600} wrap>112 Invalid · 56 Satisfiable · 4 Impossible · 14 No Translations</Lb>
      <Lb at="20.80s" x={BX} y={BY + BH + 40} s={32} c={C.text} wt={800}>× 3 runs = 1,689 decisions</Lb>
      <Lb at="25.04s" x={BX} y={900} s={28} c={C.slate}><Pill c={C.slate} s={28}>policy models auto-generated, not vetted</Pill></Lb>
      <Svg>
        {S.on('27.68s') ? <g opacity={S.lin('27.68s', 10)}>
          <Hand x={1190} y={862} s={1.0} ghost />
        </g> : null}
      </Svg>
      <Lb at="27.68s" x={1290} y={896} s={30} c={C.you} wt={700}>no human help</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S7-3 scoreboard
type Dot = {id: string; lab: string; s: number; r: number; c: string; hollow?: boolean; k: string; d?: number};
export const DOTS: Dot[] = [
  {id: 'j3', lab: '3 judges, all agree · 98.2% · 32.4%', s: 98.2, r: 32.4, c: C.violet, k: '9.92s'},
  {id: 'jx', lab: 'one judge, extended thinking · 97.1% · 55.0%', s: 97.1, r: 55.0, c: C.violet, k: '9.92s', d: 6},
  {id: 'sc', lab: 'SelfCheckGPT · 93.0% · 86.3%', s: 93.0, r: 86.3, c: C.slate, k: '12.80s'},
  {id: 'fg', lab: 'FACTS Grounding · 83.8% · 87.6%', s: 83.8, r: 87.6, c: C.slate, k: '12.80s', d: 6},
  {id: 'll', lab: 'Logic-LM · 98.0% · 18.6%', s: 98.0, r: 18.6, c: C.text, hollow: true, k: '19.12s'},
  {id: 'li', lab: 'LINC · 99.9% · 6.6%', s: 99.9, r: 6.6, c: C.text, hollow: true, k: '19.12s', d: 6},
  {id: 'a3', lab: 'ARc, 3 translations, 3/3 · 99.4% · 14.9%', s: 99.4, r: 14.9, c: C.green, k: '23.12s'},
  {id: 'a2', lab: 'ARc, 2/3 · 99.2% · 16.9%', s: 99.2, r: 16.9, c: C.green, k: '23.12s', d: 5},
  {id: 'a1', lab: 'ARc, 1 translation · 98.4% · 28.0%', s: 98.4, r: 28.0, c: C.green, k: '23.12s', d: 10},
];
const PX0 = 240, PW = 1300, PY1 = 260, PY0 = 900;
const px = (r: number) => PX0 + (r / 90) * PW;
const py = (s: number) => PY0 - ((s - 82) / 18) * (PY0 - PY1);
// the crowded dots get their labels in a staircase below them, leftmost lowest
const STAIR: Record<string, number> = {li: 5, a3: 4, a2: 3, ll: 2, a1: 1, j3: 0};
export const F32: React.FC = () => {
  const S = useS();
  const axV = S.ease('4.96s', 16), axH = S.ease('6.56s', 16);
  const dimUnder = S.lin('27.16s', 10);
  return (
    <>
      <H color={C.green}>The scoreboard</H>
      <Svg>
        {S.on('1.76s') ? <g>
          <Draw d={`M${PX0},${PY0} L${PX0},${PY1 - 20}`} p={axV} c={C.dim} w={3} len={700} />
          <Draw d={`M${PX0},${PY0} L${PX0 + PW},${PY0}`} p={axH} c={C.dim} w={3} len={1400} />
          {axV > 0 ? <g opacity={axV}>
            {[82, 86, 90, 94, 98, 100].map(v => <g key={v}><line x1={PX0 - 10} y1={py(v)} x2={PX0} y2={py(v)} stroke={C.dim} strokeWidth={2} /><Tx x={PX0 - 16} y={py(v) + 9} s={24} c={C.dim} w={600} a="end">{v}%</Tx></g>)}
            <g transform={`translate(130,${(PY0 + PY1) / 2}) rotate(-90)`}><Tx x={0} y={0} s={26} c={C.text} w={700}>soundness · up is safer</Tx></g>
          </g> : null}
          {axH > 0 ? <g opacity={axH}>
            {[0, 20, 40, 60, 80].map(v => <g key={v}><line x1={px(v)} y1={PY0} x2={px(v)} y2={PY0 + 10} stroke={C.dim} strokeWidth={2} /><Tx x={px(v)} y={PY0 + 38} s={24} c={C.dim} w={600}>{v}%</Tx></g>)}
            <Tx x={PX0 + PW} y={PY0 + 76} s={26} c={C.text} w={700} a="end">recall · approves more correct answers →</Tx>
          </g> : null}
          {axH > 0 ? <g opacity={axH}>
            <line x1={PX0} y1={py(99)} x2={PX0 + PW} y2={py(99)} stroke={mix(C.dim, C.text, S.lin('27.16s', 10))} strokeWidth={2 + S.lin('27.16s', 10) * 2} strokeDasharray="10 8" />
            <Tx x={PX0 + PW + 10} y={py(99) + 8} s={26} c={C.text} w={700} a="start">99%</Tx>
          </g> : null}
        </g> : null}
        {DOTS.map(d => {
          if (!S.on(d.k, d.d || 0)) return null;
          const fall = S.sp(d.k, d.d || 0, {damping: 13, stiffness: 120});
          const x = px(d.r), y = lerp(PY1 - 40, py(d.s), fall);
          const under = d.s < 99 ? 1 - 0.65 * dimUnder : 1;
          const st = STAIR[d.id];
          const ly = st !== undefined ? 430 + st * 52 : null;
          return <g key={d.id} opacity={under}>
            {ly !== null && fall > 0.95 ? <line x1={x} y1={py(d.s) + 12} x2={x} y2={ly - 26} stroke={rgba(d.c, 0.5)} strokeWidth={2} /> : null}
            <circle cx={x} cy={y} r={11} fill={d.hollow ? C.bg : d.c} stroke={d.c} strokeWidth={3.5} />
          </g>;
        })}
        {/* rings: decisions each would not make */}
        {S.on('27.84s') ? <circle cx={px(6.6)} cy={py(99.9)} r={10 + 40 * S.ease('27.84s', 20)} fill={rgba(C.text, 0.05)} stroke={C.text} strokeWidth={3} strokeDasharray="6 6" /> : null}
        {S.on('33.20s') ? <circle cx={px(14.9)} cy={py(99.4)} r={18} fill="none" stroke={C.green} strokeWidth={2} opacity={S.lin('33.20s', 8)} /> : null}
        {S.on('35.28s') ? <Draw d={`M${px(14.9)},${py(99.4) + 14} L${px(14.9)},${PY0}`} p={S.ease('35.28s', 16)} c={C.green} w={3} len={700} dash="6 6" /> : null}
        {S.on('17.76s') ? <g opacity={S.lin('17.76s', 10)}>
          <Tx x={px(86.3) + 22} y={py(93.0) + 48} s={26} c={C.red} w={800} a="start">118 false approvals</Tx>
          <Tx x={px(87.6) - 20} y={py(83.8) - 26} s={26} c={C.red} w={800} a="end">274 false approvals</Tx>
        </g> : null}
      </Svg>
      {/* labels */}
      {DOTS.map(d => {
        if (!S.on(d.k, (d.d || 0) + 8)) return null;
        const st = STAIR[d.id];
        const under = d.s < 99 ? 1 - 0.65 * dimUnder : 1;
        const o = S.lin(d.k, 8, (d.d || 0) + 8) * under;
        if (st !== undefined) return <div key={d.id} style={{position: 'absolute', left: px(d.r) - 8, top: 430 + st * 52 - 24, ...txt(26, 700, d.c === C.text ? C.paper : d.c), opacity: o}}>{d.lab}</div>;
        if (d.id === 'jx') return <div key={d.id} style={{position: 'absolute', left: px(d.r) + 20, top: py(d.s) + 10, ...txt(26, 700, d.c), opacity: o}}>{d.lab}</div>;
        if (d.id === 'sc') return <div key={d.id} style={{position: 'absolute', left: px(d.r) - 620, top: py(d.s) - 18, width: 600, textAlign: 'right', ...txt(26, 700, d.c), opacity: o}}>{d.lab}</div>;
        return <div key={d.id} style={{position: 'absolute', left: px(d.r) - 620, top: py(d.s) - 18, width: 600, textAlign: 'right', ...txt(26, 700, d.c), opacity: o}}>{d.lab}</div>;
      })}
      <Lb at="27.84s" d={10} x={px(6.6) - 84} y={430 + 5 * 52 + 12} w={190} wrap s={24} c={C.text} wt={700}>no verdict on 696 of 1,689</Lb>
      <Lb at="33.20s" x={px(14.9) + 30} y={py(99.4) - 30} s={24} c={C.green} wt={800}>ARc: 5</Lb>
      <Lb at="37.84s" x={px(14.9) + 16} y={PY0 - 110} s={30} c={C.green} wt={700}>about 1 correct answer in 7 approved</Lb>
      <Lb at="35.28s" x={px(14.9) + 16} y={PY0 - 60} s={26} c={C.green} wt={800}>recall 14.9%</Lb>
      <Lb at="42.88s" x={1000} y={630} w={560} s={32} c={C.text} wt={800} wrap>not valid = revise or escalate, not wrong</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S7-4
// S7-4: three couriers carrying the dot over the 99% line; the dial turned to 2/3 (callbacks S5-2, S5-3)
export const F33: React.FC = () => {
  const S = useS();
  const push = S.ease('0.00s', 30);
  const zx = (r: number) => 200 + (r / 40) * 1100;
  const zy = (s: number) => 900 - (s - 97) * 200;
  const lift = S.ease('9.36s', 36);
  const toTwo = S.ease('17.68s', 22);
  let dr = lerp(28.0, 14.9, lift), ds = lerp(98.4, 99.4, lift);
  dr = lerp(dr, 16.9, toTwo); ds = lerp(ds, 99.2, toTwo);
  const dx = zx(dr), dy = zy(ds);
  const bow = S.on('26.56s') ? bump(S.lin('26.56s', 14)) : 0;
  const lineUp = S.ease('24.99s', 14);
  const DX = 1620, DY = 760;
  const dialA = (k: number) => Math.PI * (1 - k / 3);
  const dialK = lerp(3, 2, toTwo);
  return (
    <>
      <H color={C.green}>What three couriers buy</H>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `scale(${lerp(0.7, 1, push)})`, transformOrigin: '600px 560px', opacity: Math.min(1, push * 2)}}>
        <Svg>
          <line x1={200} y1={900} x2={1300} y2={900} stroke={C.dim} strokeWidth={3} />
          <line x1={200} y1={900} x2={200} y2={290} stroke={C.dim} strokeWidth={3} />
          {[97, 98, 99, 100].map(v => <Tx key={v} x={186} y={zy(v) + 9} s={24} c={C.dim} w={600} a="end">{v}%</Tx>)}
          {[0, 10, 20, 30, 40].map(v => <Tx key={v} x={zx(v)} y={938} s={24} c={C.dim} w={600}>{v}%</Tx>)}
          <Tx x={1300} y={976} s={24} c={C.dim} w={600} a="end">recall</Tx>
          <line x1={200} y1={zy(99)} x2={1300} y2={zy(99)} stroke={C.text} strokeWidth={3} strokeDasharray="10 8" />
          <Tx x={1310} y={zy(99) + 8} s={26} c={C.text} w={700} a="start">99%</Tx>
          {/* other dots, dim */}
          <circle cx={zx(6.6)} cy={zy(99.9)} r={10} fill={C.bg} stroke={rgba(C.text, 0.35)} strokeWidth={3} />
          <circle cx={zx(18.6)} cy={zy(98.0)} r={10} fill={C.bg} stroke={rgba(C.text, 0.35)} strokeWidth={3} />
          {/* the three-judge dot */}
          {S.on('6.56s') ? <g opacity={S.lin('6.56s', 8)}><circle cx={zx(32.4)} cy={zy(98.2)} r={13} fill={C.violet} /><Tx x={zx(32.4) + 22} y={zy(98.2) + 40} s={28} c={C.violet} w={700} a="start">3 LLM judges · 98.2%</Tx></g> : null}
          {/* ARc's dot: one translation, then carried */}
          <circle cx={dx} cy={dy} r={14} fill={C.green} stroke={S.on('2.00s') ? C.text : C.green} strokeWidth={S.on('2.00s') && !S.on('9.36s') ? 4 : 0} />
          {S.on('9.36s') ? [0, 1, 2].map(i => {
            const run = S.ease('9.36s', 14);
            const x = lerp(1300, dx + (i - 1) * 46, run), y = dy + 46;
            const lx = lerp(x, dx - 110 + i * 60, lineUp), ly = lerp(y, dy + 60, lineUp);
            return <Courier key={i} x={lx} y={ly} s={0.9} slip={false} dip={bow} o={Math.min(1, run * 2)} />;
          }) : null}
        </Svg>
        <Lb at="2.00s" x={zx(28.0) + 24} y={zy(98.4) - 60} s={30} c={C.green} wt={800} out="9.36s">1 translation · 98.4%</Lb>
        <Lb at="6.56s" d={6} x={zx(28.0) + 24} y={zy(98.4) - 16} s={28} c={C.dim} wt={700} out="9.36s">about the same</Lb>
        {S.on('9.36s') ? <div style={{position: 'absolute', left: dx + 30, top: dy - 62, ...txt(30, 800, C.green), opacity: S.lin('9.36s', 8, 20)}}>{toTwo > 0.5 ? '2/3 · 99.2% · recall 16.9%' : '3/3 · 99.4%'}</div> : null}
      </div>
      {/* the counter */}
      <Lb at="12.16s" x={1400} y={250} s={34} c={C.text} wt={800}>false approvals <span style={{fontFamily: MONO, color: C.red}}>27 → 10</span></Lb>
      <Lb at="13.28s" x={1400} y={320} s={44} c={C.red} wt={800} mono>4.8%{S.on('15.36s') ? <span style={{color: C.green}}> → 1.8%</span> : ''}</Lb>
      <Lb at="13.28s" d={6} x={1400} y={386} w={480} s={26} c={C.dim} wt={600} wrap>false-positive rate, of not-Valid decisions</Lb>
      {/* the dial (callback S5-3) */}
      <Svg>
        {S.on('17.68s') ? <g opacity={S.lin('17.68s', 8)}>
          <path d={`M${DX - 110},${DY} A110,110 0 0 1 ${DX + 110},${DY}`} fill="none" stroke={C.line} strokeWidth={14} />
          {[0, 1, 2, 3].map(k => <line key={k} x1={DX + Math.cos(dialA(k)) * 92} y1={DY - Math.sin(dialA(k)) * 92} x2={DX + Math.cos(dialA(k)) * 126} y2={DY - Math.sin(dialA(k)) * 126} stroke={C.dim} strokeWidth={3} />)}
          <line x1={DX} y1={DY} x2={DX + Math.cos(dialA(dialK)) * 96} y2={DY - Math.sin(dialA(dialK)) * 96} stroke={C.text} strokeWidth={6} strokeLinecap="round" />
          <circle cx={DX} cy={DY} r={10} fill={C.text} />
          <Tx x={DX} y={DY + 48} s={30} c={C.text} w={800}>threshold {toTwo > 0.5 ? '2/3' : '3/3'}</Tx>
        </g> : null}
      </Svg>
      <Lb at="22.72s" x={DX - 220} y={DY + 76} w={440} center s={28} c={C.amber} wt={700}>the operator's choice</Lb>
    </>
  );
};
