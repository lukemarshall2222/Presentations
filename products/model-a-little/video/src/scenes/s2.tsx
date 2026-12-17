// Scenes for section 2: ① Writing down what it must do (S2-1 … S2-6)
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, H, Svg, Arrow, Ring, rnd} from '../kit';
import {Illus} from '../fx';
import {txt, lerp, clamp01, mix, useP, Badge, Tx, TickG, CrossG, Plane, MiniCard, Cap, Lbl, Quote, Words, ChalHead} from '../motifs';

// ---------------------------------------------------------------- S2-1 The hardest part
export const F08: React.FC = () => {
  const S = useS();
  const P = useP();
  const AY = 890;
  const axis = P.e('4.56s', 24);
  const yrs: [string, number, string][] = [['1987', 200, '4.56s'], ['2016', 1010, '20.00s'], ['2020', 1370, '25.60s'], ['2021', 1700, '31.08s']];
  const brooks = 'The hardest single part of building a software system is deciding';
  const bp = P.l('8.00s', 100);
  const und = P.e('11.72s', 14);
  const thr = [P.e('20.00s', 20), P.e('28.04s', 20), P.e('36.96s', 20)];
  const TY = 820;
  const cardX = [850, 1200, 1540];
  return (
    <>
      <ChalHead n={1} cap="writing down what the system must do" capAt="1.36s" />
      <Svg>
        {axis > 0 ? <g>
          <line x1={140} y1={AY} x2={lerp(140, 1800, axis)} y2={AY} stroke={C.dim} strokeWidth={4} strokeLinecap="round" />
          {axis > 0.5 ? <g opacity={(axis - 0.5) * 2}>
            <path d={`M${560},${AY - 16} l12,32 M${578},${AY - 16} l12,32`} stroke={C.dim} strokeWidth={3} />
            <rect x={568} y={AY - 6} width={14} height={12} fill={C.bg} />
          </g> : null}
          {yrs.map(([y, x, k], i) => S.on(k) ? (
            <g key={i} opacity={P.l(k, 10)}>
              <line x1={x} y1={AY - 14} x2={x} y2={AY + 14} stroke={C.dim} strokeWidth={4} />
              <Tx x={x} y={AY + 56} s={32} c={C.text} w={700} a="middle">{y}</Tx>
            </g>
          ) : null)}
        </g> : null}
        {/* the violet thread from the 1987 underline through the later cards */}
        {und > 0 ? <g>
          <path d={`M640,${TY - 40} L640,${TY}`} stroke={C.violet} strokeWidth={4} opacity={und} />
          {thr.map((p, i) => {
            if (p <= 0) return null;
            const xa = i === 0 ? 640 : cardX[i - 1] + 150, xb = cardX[i] + 150;
            return <g key={i}>
              <line x1={xa} y1={TY} x2={lerp(xa, xb, p)} y2={TY} stroke={C.violet} strokeWidth={4} />
              {p >= 1 ? <circle cx={xb} cy={TY} r={8} fill={C.violet} /> : null}
              {p >= 1 ? <line x1={xb} y1={TY - 34} x2={xb} y2={TY} stroke={C.violet} strokeWidth={4} /> : null}
            </g>;
          })}
          <circle cx={640} cy={TY} r={8} fill={C.violet} />
        </g> : null}
        {/* leaders from each card to its year */}
        {S.on('20.00s') ? <line x1={cardX[0] + 150} y1={TY + 8} x2={1010} y2={AY - 14} stroke={C.line} strokeWidth={3} strokeDasharray="5 6" /> : null}
        {S.on('25.60s') ? <line x1={cardX[1] + 150} y1={TY + 8} x2={1370} y2={AY - 14} stroke={C.line} strokeWidth={3} strokeDasharray="5 6" /> : null}
        {S.on('31.08s') ? <line x1={cardX[2] + 150} y1={TY + 8} x2={1700} y2={AY - 14} stroke={C.line} strokeWidth={3} strokeDasharray="5 6" /> : null}
        {S.on('6.08s') ? <line x1={200} y1={TY - 40} x2={200} y2={AY - 14} stroke={C.line} strokeWidth={3} strokeDasharray="5 6" /> : null}
      </Svg>
      <In at="6.08s" x={110} y={260} w={700} h={440} from="up">
        <MiniCard c={C.violet} h="100%" pad="30px 34px">
          <Quote s={48} q={<span>“<Words t={brooks} p={bp} /> <span style={{opacity: clamp01(bp * 12 - 11), borderBottom: `5px solid ${rgba(C.violet, und)}`}}>precisely what to build.”</span></span>} />
          <div style={{...txt(30, 700, C.dim), marginTop: 22}}>Fred Brooks, 1987</div>
        </MiniCard>
      </In>
      <Lbl at="14.36s" x={110} y={716} w={720} s={30} c={C.text} it>nothing cripples a system more, if done wrong</Lbl>
      {[
        {k: '20.00s', q: '23.65s', x: cardX[0], quote: '“the biggest bottleneck”', by: 'one researcher, on autonomy'},
        {k: '25.60s', q: '28.04s', x: cardX[1], quote: '“lack of actionable and unambiguous requirements”', by: 'a 2020 report'},
        {k: '31.08s', q: '36.96s', x: cardX[2], quote: '“get its requirements and systems right”', by: 'Admiral Michael Gilday, to Congress'},
      ].map((c, i) => (
        <In key={i} at={c.k} x={c.x} y={300} w={300} h={i === 2 ? 470 : 400} from="up">
          <MiniCard c={C.violet} h="100%" pad="22px 22px">
            <div style={{...txt(26, 700, C.dim), whiteSpace: 'normal'}}>{c.by}</div>
            <div style={{...txt(34, 700, C.text), whiteSpace: 'normal', marginTop: 14, opacity: P.l(c.q, 12)}}>{c.quote}</div>
            {i === 2 ? <div style={{...txt(26, 600, C.text), whiteSpace: 'normal', fontStyle: 'italic', marginTop: 14, opacity: P.l('38.92s', 10)}}>before investing big in unmanned vessels</div> : null}
          </MiniCard>
        </In>
      ))}
    </>
  );
};

// ---------------------------------------------------------------- S2-2 "Shall" statements
const CW = 19.2; // JetBrains Mono advance at 32 px
const ST = [
  ['The system shall not maneuver if its remaining battery power', 'is below an operator-specified threshold.'],
  ['The system shall not begin a maneuver unless a specified time', 'has passed since its last one.'],
];
export const F09: React.FC = () => {
  const S = useS();
  const P = useP();
  const X = 200, Y1 = [300, 344], Y2 = [490, 534];
  const typed = (k: string, dur: number) => P.l(k, dur);
  const t1 = typed('6.40s', 170), t2 = typed('12.72s', 150);
  const cut = (lines: string[], p: number) => {
    const n = Math.round((lines[0].length + lines[1].length) * p);
    return [lines[0].slice(0, n), lines[1].slice(0, Math.max(0, n - lines[0].length))];
  };
  const a = cut(ST[0], t1), b = cut(ST[1], t2);
  const bright = P.e('18.60s', 10);
  const f1 = P.e('21.60s', 14), f2 = P.e('22.84s', 14);
  const close1 = P.e('26.56s', 14);
  const tab = P.e('26.56s', 20), dia = P.e('28.40s', 20);
  const frame = P.e('30.08s', 14);
  const scan = P.l('37.44s', 24);
  const edgeLit = (i: number) => P.l('38.32s', 6, i * 6) * (1 - P.l('38.32s', 6, i * 6 + 8));
  const bx = X + 3 * CW, mx = X + 27 * CW;
  const lc = mix(C.dim, C.text, bright);
  return (
    <>
      <H color={C.violet}>"Shall" statements</H>
      <In at="4.88s" x={140} y={250} w={1640} h={340} from="up">
        <MiniCard c={C.violet} h="100%" style={{background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`}} />
      </In>
      <Svg>
        {[a, b].map((L, i) => L.map((t, j) => <Tx key={`${i}${j}`} x={X} y={(i ? Y2 : Y1)[j]} s={32} mono w={500} c={lc}>{t}</Tx>))}
        {/* fork under "below" */}
        {f1 > 0 ? <g opacity={f1}>
          <path d={`M${bx + 48},${Y1[1] + 10} L${bx + 48},${Y1[1] + 22} M${bx + 48},${Y1[1] + 22} L${bx + 48 - 50 * (1 - close1)},${Y1[1] + 46} M${bx + 48},${Y1[1] + 22} L${bx + 48 + 50 * (1 - close1)},${Y1[1] + 46}`} stroke={C.amber} strokeWidth={3} fill="none" />
          <Tx x={bx + 48 - 50 * (1 - close1)} y={Y1[1] + 80} s={32} mono c={C.amber} w={700} a="middle">{'<'}</Tx>
          <Tx x={bx + 48 + 50 * (1 - close1)} y={Y1[1] + 80} s={32} mono c={C.amber} w={700} a="middle" o={1 - close1}>≤</Tx>
        </g> : null}
        {/* fork above "a maneuver" */}
        {f2 > 0 ? <g opacity={f2}>
          <path d={`M${mx + 96},${Y2[0] - 30} L${mx + 96},${Y2[0] - 40} L${mx - 60},${Y2[0] - 60} M${mx + 96},${Y2[0] - 40} L${mx + 250},${Y2[0] - 60}`} stroke={C.amber} strokeWidth={3} fill="none" />
          <Tx x={mx - 70} y={Y2[0] - 70} s={28} c={C.amber} w={700} a="middle" it>any motion?</Tx>
          <Tx x={mx + 260} y={Y2[0] - 70} s={28} c={C.amber} w={700} a="middle" it>a planned turn?</Tx>
        </g> : null}
        {/* the table */}
        {tab > 0 ? <g opacity={tab} transform={`translate(0,${(1 - tab) * -120})`}>
          <rect x={140} y={650} width={720} height={250} rx={14} fill={C.panel} stroke={frame > 0 ? C.violet : rgba(C.violet, 0.5)} strokeWidth={2 + 3 * frame} strokeDasharray={frame > 0.5 ? undefined : '8 6'} />
          <line x1={140} y1={718} x2={860} y2={718} stroke={C.line} strokeWidth={3} />
          <line x1={500} y1={650} x2={500} y2={900} stroke={C.line} strokeWidth={3} />
          <line x1={140} y1={809} x2={860} y2={809} stroke={C.line} strokeWidth={2} />
          <Tx x={164} y={696} s={28} mono c={C.violet} w={700}>battery power</Tx>
          <Tx x={524} y={696} s={28} mono c={C.violet} w={700}>maneuver allowed?</Tx>
          <Tx x={164} y={776} s={28} mono c={C.text}>below threshold</Tx><Tx x={524} y={776} s={28} mono c={C.text}>no</Tx>
          <Tx x={164} y={866} s={28} mono c={C.text}>otherwise</Tx><Tx x={524} y={866} s={28} mono c={C.text}>yes</Tx>
          {scan > 0 && scan < 1 ? <line x1={146} y1={lerp(720, 896, scan)} x2={854} y2={lerp(720, 896, scan)} stroke={C.violet} strokeWidth={5} /> : null}
          {scan >= 1 ? <><TickG x={830} y={768} s={0.7} c={C.violet} /><TickG x={830} y={858} s={0.7} c={C.violet} /></> : null}
        </g> : null}
        {/* the diagram */}
        {dia > 0 ? <g opacity={dia} transform={`translate(${(1 - dia) * 60},${(1 - dia) * -140})`}>
          <rect x={1060} y={650} width={720} height={250} rx={14} fill={C.panel} stroke={frame > 0 ? C.violet : rgba(C.violet, 0.5)} strokeWidth={2 + 3 * frame} strokeDasharray={frame > 0.5 ? undefined : '8 6'} />
          {[[1210, 'ready'], [1630, 'waiting']].map(([x, l], i) => <g key={i}><ellipse cx={x as number} cy={775} rx={92} ry={48} fill={rgba(C.violet, 0.14)} stroke={C.violet} strokeWidth={3.5} /><Tx x={x as number} y={785} s={30} mono c={C.text} a="middle" w={700}>{l}</Tx></g>)}
          <path d="M1300,755 Q1420,700 1536,755" fill="none" stroke={mix(C.violet, C.green, edgeLit(0))} strokeWidth={3.5 + 3 * edgeLit(0)} />
          <polygon points="1538,756 1518,742 1516,760" fill={C.violet} />
          <path d="M1536,795 Q1420,850 1300,795" fill="none" stroke={mix(C.violet, C.green, edgeLit(1))} strokeWidth={3.5 + 3 * edgeLit(1)} />
          <polygon points="1298,794 1318,790 1314,808" fill={C.violet} />
          <Tx x={1420} y={708} s={24} mono c={C.dim} a="middle">maneuver</Tx>
          <Tx x={1420} y={868} s={24} mono c={C.dim} a="middle">timer</Tx>
        </g> : null}
        {S.on('41.52s') ? <Badge x={960} y={740} r={26} o={P.l('41.52s', 10)} /> : null}
      </Svg>
      {f1 > 0 ? <div style={{opacity: f1 * (1 - tab)}}><Illus x={1560} y={210} t="for example" /></div> : null}
      <Illus x={1600} y={612} t="for example" at="26.56s" />
      <Lbl at="30.08s" x={0} y={924} w={1920} a="center" s={34} c={C.violet} wt={800}>formal requirements models</Lbl>
      <Lbl at="37.44s" x={140} y={970} w={720} a="center" s={26} c={C.dim} it>every case covered</Lbl>
      <Lbl at="38.32s" x={1060} y={970} w={720} a="center" s={26} c={C.dim} it>one answer each</Lbl>
      <Lbl at="41.52s" x={880} y={820} w={160} a="center" s={26} c={C.slate} it>engineer</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S2-3 The A-7 tables
const MiniTable: React.FC<{x: number; y: number; w: number; h: number; rows?: number; c?: string; o?: number}> = ({x, y, w, h, rows = 4, c = C.violet, o = 1}) => (
  <g opacity={o}>
    <rect x={x} y={y} width={w} height={h} rx={6} fill={rgba(c, 0.08)} stroke={c} strokeWidth={2} />
    <line x1={x + w * 0.62} y1={y} x2={x + w * 0.62} y2={y + h} stroke={rgba(c, 0.6)} strokeWidth={1.5} />
    {Array.from({length: rows - 1}, (_, i) => <line key={i} x1={x} y1={y + (h * (i + 1)) / rows} x2={x + w} y2={y + (h * (i + 1)) / rows} stroke={rgba(c, 0.5)} strokeWidth={1.5} />)}
  </g>
);
export const F10: React.FC = () => {
  const S = useS();
  const P = useP();
  const CX = 780, CY = 280, CWd = 380, CH = 440;
  const open = P.e('8.96s', 16);
  const liftT = P.e('11.36s', 18);
  const dull = P.e('22.16s', 18);
  const tabs = [17.68, 18.5, 19.4, 20.3, 21.2, 24.8].map((t, i) => P.s(`${t.toFixed(2)}s`));
  const copy = P.e('28.96s', 30, 6);
  const study = P.e('37.04s', 18);
  const TX = 700, TY = 300, TW = 540, TH = 400;
  return (
    <>
      <H color={C.violet}>The A-7 tables</H>
      <Svg>
        {/* A-7 */}
        {S.on('4.16s') ? <Plane x={330} y={470} L={300} sp={0.8} c={C.slate} a={-90} o={P.l('4.16s', 12)} /> : null}
        {/* prose stack */}
        {S.on('7.76s') ? <g opacity={P.l('7.76s', 10) * (1 - 0.55 * dull)}>
          {[3, 2, 1, 0].map(i => <g key={i} transform={`translate(${1310 + i * 10},${350 + i * 10})`}>
            <rect width={170} height={220} rx={6} fill={mix(C.panel2, '#2a2f3e', dull)} stroke={mix(C.slate, C.line, dull)} strokeWidth={3} />
            {i === 0 ? [0, 1, 2, 3, 4, 5, 6].map(r => <line key={r} x1={18} y1={30 + r * 26} x2={150 - (r % 3) * 20} y2={30 + r * 26} stroke={rgba(C.slate, 0.5 * (1 - dull))} strokeWidth={4} />) : null}
          </g>)}
        </g> : null}
        {/* A-6 */}
        {S.on('28.96s') ? <Plane x={1700} y={500} L={280} sp={0.75} c={C.slate} a={-90} o={P.l('28.96s', 12)} /> : null}
        {copy > 0 ? <g transform={`translate(${lerp(CX + CWd / 2, 1700, copy)},${lerp(470, 290, copy)}) scale(${lerp(1, 0.5, copy)})`} opacity={clamp01(copy * 3)}>
          <rect x={-60} y={-80} width={120} height={160} rx={6} fill={C.panel2} stroke={C.violet} strokeWidth={3} />
          <MiniTable x={-46} y={-62} w={92} h={56} /><MiniTable x={-46} y={6} w={92} h={56} />
        </g> : null}
        {study > 0 ? <path d={`M400,520 Q840,${780} ${lerp(400, 1340, study)},${lerp(520, 590, study)}`} fill="none" stroke={C.slate} strokeWidth={3} strokeDasharray="8 8" /> : null}
        {S.on('38.40s') ? <Badge x={330} y={770} r={26} o={P.l('38.40s', 10)} /> : null}
      </Svg>
      {/* the requirements model card */}
      <In at="1.04s" x={CX} y={CY} w={CWd} h={CH} from="pop">
        <MiniCard c={C.violet} h="100%" pad="18px 22px">
          <div style={{...txt(30, 800, C.violet), textAlign: 'center'}}>requirements model</div>
          <svg width={336} height={360} style={{position: 'absolute', left: 22, top: 70, opacity: open}}>
            {[0, 1, 2].map(r => [0, 1].map(c => <MiniTable key={`${r}${c}`} x={10 + c * 166} y={10 + r * 112} w={140} h={92} />))}
          </svg>
        </MiniCard>
      </In>
      {/* one table lifted forward */}
      {liftT > 0 ? (
        <div style={{position: 'absolute', left: TX, top: TY, width: TW, height: TH, opacity: liftT, transform: `scale(${0.4 + 0.6 * liftT})`, transformOrigin: '30% 40%'}}>
          <MiniCard c={C.violet} h="100%" pad="20px 24px">
            <div style={{display: 'grid', gridTemplateColumns: '1fr 160px', rowGap: 10, columnGap: 10}}>
              <div style={txt(26, 700, C.dim)}>condition</div><div style={txt(26, 700, C.dim)}>value</div>
              {[0, 1, 2, 3, 4].map(r => <React.Fragment key={r}>
                <div style={{height: 34, borderRadius: 6, background: rgba(C.violet, 0.18), width: `${70 + ((r * 37) % 30)}%`}} />
                <div style={{height: 34, borderRadius: 6, background: rgba(C.violet, 0.35), width: 70}} />
              </React.Fragment>)}
            </div>
          </MiniCard>
          {/* tabs from daily use */}
          {tabs.map((p, i) => p > 0 ? <div key={i} style={{position: 'absolute', left: TW - 4, top: 40 + i * 56, width: 46 * p, height: 36, borderRadius: '0 8px 8px 0', background: [C.violet, C.teal, C.amber, C.violet, C.teal, C.amber][i], opacity: 0.85}} /> : null)}
        </div>
      ) : null}
      <Svg>
        <TickG x={TX + TW - 70} y={TY + 40} p={P.e('14.84s', 10)} c={C.violet} s={0.8} />
        <TickG x={TX + TW - 30} y={TY + 40} p={P.e('15.60s', 10)} c={C.violet} s={0.8} />
      </Svg>
      <Lbl at="4.16s" x={150} y={650} w={360} a="center" s={30} wt={800} c={C.slate}>A-7</Lbl>
      <Lbl at="5.68s" x={110} y={694} w={440} a="center" s={26} c={C.dim} it>U.S. Navy aircraft: the flight program</Lbl>
      <Illus x={260} y={260} at="4.16s" />
      <Lbl at="7.76s" x={1300} y={610} w={200} a="center" s={28} c={C.slate} wt={700}>prose</Lbl>
      <Lbl at="11.36s" x={TX} y={TY + TH + 16} w={TW} a="center" s={26} c={C.dim} it>illustration: the shape, not the content</Lbl>
      <Lbl at="17.68s" x={TX + TW + 60} y={TY - 40} w={340} s={28} c={C.text} it>in daily use</Lbl>
      <Lbl at="22.16s" x={1290} y={652} w={240} a="center" s={26} c={C.dim} it>untouched</Lbl>
      <Lbl at="28.96s" x={1580} y={660} w={240} a="center" s={30} wt={800} c={C.slate}>A-6</Lbl>
      <Lbl at="28.96s" d={4} x={1560} y={704} w={280} a="center" s={24} c={C.dim}>(illustration)</Lbl>
      <Cap at="31.20s" y={900} s={38} c={C.violet}>far easier when the system already exists</Cap>
      <Lbl at="38.40s" x={390} y={780} w={200} s={26} c={C.slate} it>maintainer</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S2-4 What the checker found (pause)
const pick = (n: number, seed: string, avoid: Set<number>) => {
  const out: number[] = [];
  let k = 0;
  while (out.length < n) { const i = Math.floor(rnd(seed + k++) * 288); if (!avoid.has(i)) { avoid.add(i); out.push(i); } }
  return out;
};
const AV = new Set<number>();
const HOLES = pick(17, 'h', AV), SPLITS = pick(57, 's', AV);
export const F11: React.FC = () => {
  const S = useS();
  const P = useP();
  const GX = 250, GY = 250, CS = 55, CHh = 40, NC = 24, NR = 12;
  const gIn = P.e('0.00s', 20);
  const sw1 = P.l('3.92s', 30), sw2 = P.l('3.92s', 30, 32);
  const ok1 = S.on('3.92s', 30), ok2 = S.on('3.92s', 62);
  const sm = P.e('14.16s', 20);
  const dock = P.e('16.64s', 12);
  const run = P.l('18.24s', Math.round((21.88 - 18.24) * 30));
  const barX = GX - 24 + run * (NC * CS + 34);
  const holes = P.e('27.64s', 16), splits = P.e('29.92s', 16);
  const merge = P.e('34.12s', 18);
  const fadeTick = P.e('38.52s', 12);
  const cells: React.ReactNode[] = [];
  for (let r = 0; r < NR; r++) for (let c = 0; c < NC; c++) {
    const i = r * NC + c, x = GX + c * CS, y = GY + r * CHh;
    const passed = run > 0 && x + CS / 2 < barX;
    const isH = HOLES.includes(i), isS = SPLITS.includes(i);
    cells.push(
      <g key={i}>
        <rect x={x + 3} y={y + 3} width={CS - 6} height={CHh - 6} rx={4} fill={isH && holes > 0 ? rgba(C.red, 0.1 * holes) : rgba(C.violet, passed ? 0.2 : 0.12)} stroke={isH && holes > 0 ? C.red : passed ? rgba(C.violet, 0.6) : rgba(C.violet, 0.3)} strokeWidth={isH && holes > 0 ? 3 : 1.5} />
        {isS && splits > 0 ? <>
          <path d={`M${x + 3},${y + CHh - 3} L${x + CS - 3},${y + 3} L${x + CS - 3},${y + CHh - 3} Z`} fill={rgba(C.red, 0.55 * splits)} />
          <line x1={x + 3} y1={y + CHh - 3} x2={x + CS - 3} y2={y + 3} stroke={C.red} strokeWidth={2.5} opacity={splits} />
        </> : null}
      </g>,
    );
  }
  const sweep = (p: number, row: number) => p > 0 && p < 1 ? <g transform={`translate(${GX + p * NC * CS},${GY + row * CHh})`}><circle r={30} fill={rgba(C.slate, 0.15)} stroke={C.slate} strokeWidth={4} /><line x1={21} y1={21} x2={44} y2={44} stroke={C.slate} strokeWidth={7} strokeLinecap="round" /></g> : null;
  return (
    <>
      <Svg>
        <g opacity={gIn}>{cells}</g>
        {sm > 0 ? <g opacity={sm * 0.8}>
          {Array.from({length: 26}, (_, k) => {
            const a = Math.floor(rnd('a' + k) * 288), b = Math.min(287, a + 1 + Math.floor(rnd('b' + k) * 30));
            const ax = GX + (a % NC) * CS + CS / 2, ay = GY + Math.floor(a / NC) * CHh + CHh / 2, bx = GX + (b % NC) * CS + CS / 2, by = GY + Math.floor(b / NC) * CHh + CHh / 2;
            return <path key={k} d={`M${ax},${ay} Q${(ax + bx) / 2},${Math.min(ay, by) - 30} ${bx},${by}`} fill="none" stroke={C.violet} strokeWidth={2} />;
          })}
        </g> : null}
        {sweep(sw1, 4)}
        {sweep(sw2, 8)}
        {dock > 0 ? <rect x={barX} y={GY - 10} width={22} height={NR * CHh + 20} rx={8} fill={C.violet} opacity={dock} /> : null}
        {/* reviewers */}
        {[0, 1].map(i => S.on('0.40s', i * 4) ? <g key={i} opacity={P.l('0.40s', 10, i * 4)}>
          <Badge x={120} y={290 + i * 140} r={24} />
          {(i ? ok2 : ok1) ? (fadeTick > 0.5 ? <path d={`M164,${300 + i * 140} l10,12 l22,-26`} fill="none" stroke={C.slate} strokeWidth={2} strokeDasharray="4 4" /> : <TickG x={180} y={300 + i * 140} s={0.8} c={C.slate} />) : null}
        </g> : null)}
      </Svg>
      <Lbl at="0.40s" x={40} y={540} w={170} a="center" s={26} c={C.slate} it>two review teams</Lbl>
      <Illus x={GX} y={GY + NR * CHh + 12} t="illustration: not the real table's layout" at="0.00s" d={10} />
      <Lbl at="7.04s" x={GX} y={790} w={1400} s={30} c={C.text} wt={700}><span style={{color: C.violet}}>1995</span> · researchers at the U.S. Naval Research Laboratory</Lbl>
      <Lbl at="14.16s" x={GX + 600} y={GY - 60} w={720} a="right" s={28} c={C.violet} it>a precise meaning, as a state machine</Lbl>
      <Lbl at="16.64s" x={GX - 30} y={GY - 60} s={28} c={C.violet} wt={700}>consistency checker</Lbl>
      <Lbl at="21.88s" out="27.64s" x={0} y={850} w={1920} a="center" s={44} wt={800} c={C.text}>How many defects did it find?</Lbl>
      <Lbl at="23.04s" out="27.64s" x={0} y={920} w={1920} a="center" s={34} wt={700} c={C.amber}>Your turn.</Lbl>
      {S.on('27.64s') ? (
        <div style={{position: 'absolute', left: 0, top: 850, width: 1920, textAlign: 'center', ...txt(46, 800, C.red)}}>
          <span style={{display: 'inline-block', transform: `translateX(${200 * merge}px)`, opacity: holes * (1 - merge)}}>17 missing cases</span>
          <span style={{display: 'inline-block', width: 80 * (1 - merge)}} />
          <span style={{display: 'inline-block', transform: `translateX(${-200 * merge}px)`, opacity: splits * (1 - merge)}}>57 with two answers</span>
        </div>
      ) : null}
      {merge > 0 ? <div style={{position: 'absolute', left: 0, top: 846, width: 1920, textAlign: 'center', opacity: merge, transform: `scale(${0.8 + 0.2 * merge})`, ...txt(60, 800, C.red)}}>74 defects</div> : null}
      <Lbl at="38.52s" x={0} y={930} w={1920} a="center" s={32} c={C.dim} it>in a document two teams had already reviewed</Lbl>
      <Ring x={1760} y={190} />
    </>
  );
};

// ---------------------------------------------------------------- S2-5 Properties, and a model
export const F12: React.FC = () => {
  const S = useS();
  const P = useP();
  const half = P.e('0.40s', 16);
  const NS = 5;
  const stripY = (i: number) => 330 + i * 80 + 24 * P.e('23.52s', 16) * i;
  const SM = [{x: 1180, y: 420, n: 'idle'}, {x: 1560, y: 420, n: 'move'}, {x: 1560, y: 700, n: 'hold'}, {x: 1180, y: 700, n: 'low'}];
  const E: [number, number, number][] = [[0, 1, 0], [1, 2, 0], [2, 3, 0], [3, 0, 0], [1, 3, 0], [2, 0, 0]];
  const machine = P.e('13.60s', 20);
  const compl = P.e('18.32s', 22);
  const dockT = (i: number) => P.e('27.60s', 12, i * 6);
  const tok = P.e('31.04s', 10);
  const steps = [P.e('34.48s', 10), P.e('34.48s', 10, 22), P.e('34.48s', 10, 44)];
  const tokAt = steps[2] > 0 ? lerp(2, 3, steps[2]) : steps[1] > 0 ? lerp(1, 2, steps[1]) : lerp(0, 1, steps[0]);
  const ti = Math.floor(tokAt), tf = tokAt - ti;
  const A = SM[ti % 4], B = SM[(ti + 1) % 4];
  const tx = lerp(A.x, B.x, tf), ty = lerp(A.y, B.y, tf);
  const lit = (k: number) => dockT(k) >= 1;
  return (
    <>
      <Svg>
        {half > 0 ? <line x1={960} y1={250} x2={960} y2={1000} stroke={C.line} strokeWidth={3} opacity={half} /> : null}
        {/* properties */}
        {Array.from({length: NS}, (_, i) => {
          if (!S.on('4.96s', i * 3)) return null;
          const d = dockT(i);
          const x = lerp(160, 1080 + i * 20, d), y = lerp(stripY(i), 260 + i * 8, d), w = lerp(700, 0, d);
          const o = P.l('4.96s', 8, i * 3) * (1 - d);
          return <g key={i} opacity={o}><rect x={x} y={y} width={Math.max(0, w)} height={58} rx={12} fill={rgba(C.violet, 0.14)} stroke={C.violet} strokeWidth={3} /></g>;
        })}
        {S.on('23.52s') ? <rect x={160} y={stripY(NS - 1) + 84} width={700} height={100} rx={12} fill="none" stroke={C.dim} strokeWidth={3} strokeDasharray="10 8" opacity={P.l('23.52s', 12) * (1 - dockT(0))} /> : null}
        {S.on('10.56s') ? <path d="M160,359 L130,359 L130,930 L150,930" fill="none" stroke={C.dim} strokeWidth={2.5} strokeDasharray="4 5" opacity={P.l('10.56s', 10) * (1 - P.l('18.32s', 10))} /> : null}
        {/* the state machine */}
        {machine > 0 ? <g opacity={machine}>
          {E.map(([a, b], k) => {
            const A2 = SM[a], B2 = SM[b];
            const gl = lit(k % NS) ? 1 : 0;
            const dx = B2.x - A2.x, dy = B2.y - A2.y, L = Math.hypot(dx, dy);
            const ux = dx / L, uy = dy / L;
            const x1 = A2.x + ux * 74, y1 = A2.y + uy * 50, x2 = B2.x - ux * 80, y2 = B2.y - uy * 56;
            return <g key={k}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={gl ? C.green : C.violet} strokeWidth={gl ? 5 : 3} />
              <polygon points="0,0 -16,-8 -16,8" fill={gl ? C.green : C.violet} transform={`translate(${x2},${y2}) rotate(${Math.atan2(dy, dx) * 180 / Math.PI})`} />
            </g>;
          })}
          {SM.map((s, i) => <g key={i}><ellipse cx={s.x} cy={s.y} rx={78} ry={50} fill={C.panel2} stroke={C.violet} strokeWidth={3.5} /><Tx x={s.x} y={s.y + 10} s={30} mono a="middle" c={C.text} w={700}>{s.n}</Tx></g>)}
          {compl > 0 ? <rect x={1060} y={330} width={620} height={460} rx={40} fill="none" stroke={C.violet} strokeWidth={4} strokeDasharray={`${2160 * compl} 2160`} /> : null}
          {compl > 0 ? SM.map((s, i) => <path key={i} d={`M${s.x - 40},${s.y - 46} q 40,-46 80,0`} fill="none" stroke={rgba(C.violet, 0.8)} strokeWidth={2.5} opacity={compl} />) : null}
        </g> : null}
        {tok > 0 ? <circle cx={tx} cy={ty - 60} r={16} fill={C.text} opacity={tok} /> : null}
        {/* buttons and the customer */}
        {S.on('32.48s') ? [0, 1, 2].map(i => {
          const pressed = steps[i] > 0 && steps[i] < 1;
          return <g key={i} opacity={P.l('32.48s', 10, i * 3)}><rect x={1210 + i * 130} y={870 + (pressed ? 4 : 0)} width={100} height={56} rx={12} fill={rgba(C.slate, pressed ? 0.4 : 0.15)} stroke={C.slate} strokeWidth={3} /><Tx x={1260 + i * 130} y={908} s={26} mono a="middle" c={C.slate}>{['go', 'stop', 'low'][i]}</Tx></g>;
        }) : null}
        {S.on('34.48s') ? <Badge x={1100} y={870} r={24} o={P.l('34.48s', 10)} /> : null}
        <TickG x={1160} y={866} p={P.e('37.36s', 10)} c={C.green} s={0.9} />
      </Svg>
      <Lbl at="0.40s" x={160} y={240} s={56} wt={800} c={C.violet} mono>P</Lbl>
      <Lbl at="0.40s" x={1060} y={240} s={56} wt={800} c={C.violet} mono>S</Lbl>
      <Lbl at="6.32s" out="27.60s" x={230} y={254} s={30} wt={700} c={C.violet}>a set of properties</Lbl>
      <Lbl at="14.24s" x={1130} y={254} s={30} wt={700} c={C.violet}>a requirements model</Lbl>
      {S.on('8.32s') ? <div style={{position: 'absolute', left: 186, top: stripY(0) + 10, opacity: P.l('8.32s', 10) * (1 - dockT(0)), ...txt(30, 700, C.text, true)}}>battery &lt; threshold ⇒ ¬maneuver</div> : null}
      {S.on('10.56s') ? <div style={{position: 'absolute', left: 160, top: 900, width: 780, opacity: 0.75 * P.l('10.56s', 10) * (1 - P.l('18.32s', 10)), ...txt(22, 500, C.dim, true), whiteSpace: 'normal'}}>The system shall not maneuver if its remaining battery power is below an operator-specified threshold.</div> : null}
      <Illus x={640} y={stripY(0) - 44} t="for example" at="8.32s" />
      <Lbl at="18.32s" x={1060} y={800} w={620} a="center" s={28} c={C.violet} it out="31.04s">can be checked complete</Lbl>
      <Lbl at="23.52s" out="27.60s" x={160} y={stripY(NS - 1) + 114} w={700} a="center" s={32} c={C.dim} wt={700} it>never complete</Lbl>
      <Lbl at="27.60s" x={160} y={540} w={700} a="center" s={40} c={C.green} wt={700}>the model satisfies every property</Lbl>
      <Lbl at="32.48s" x={1600} y={884} s={28} c={C.slate} it>simulator inputs</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S2-6 Getting the requirements
export const F13: React.FC = () => {
  const S = useS();
  const P = useP();
  const CX = 960, CY = 470;
  const card = P.e('1.48s', 16);
  const r1 = P.e('7.44s', 16);
  const turns = [P.e('12.16s', 20), P.e('15.28s', 20), P.e('16.16s', 20)];
  const blur = 14 - 4 * (turns[0] + turns[1]) - 6 * turns[2];
  const spin = (turns[0] + turns[1] + turns[2]) * 360;
  const draw = P.e('24.48s', 30);
  const rough = P.e('28.16s', 14);
  const fly = P.e('32.44s', 26);
  const close = P.e('35.28s', 14);
  const pts = [{x: 1440, y: 700}, {x: 1720, y: 700}, {x: 1580, y: 880}];
  const dX = (x: number) => lerp(x, CX + (x - 1580) * 0.5, fly), dY = (y: number) => lerp(y, CY + 20 + (y - 790) * 0.5, fly);
  const jit = (k: number) => (1 - fly) * 6 * Math.sin(k * 7.3);
  return (
    <>
      <H color={C.violet}>Getting the requirements</H>
      <Svg>
        {/* three routes */}
        {card > 0 ? <g opacity={card}>
          <path d={`M420,470 L${CX - 180},470`} stroke={r1 > 0 ? C.violet : C.line} strokeWidth={r1 > 0 ? 8 : 5} strokeDasharray={r1 > 0.5 ? undefined : '12 10'} fill="none" />
          <path d={`M520,760 Q700,760 ${CX - 120},${CY + 110}`} stroke={C.line} strokeWidth={5} strokeDasharray="12 10" fill="none" />
          <path d={`M1520,430 Q1340,470 ${CX + 180},470`} stroke={close > 0 ? C.violet : C.line} strokeWidth={close > 0 ? 8 : 5} strokeDasharray={close > 0.5 ? undefined : '12 10'} fill="none" />
          <rect x={CX - 170} y={CY - 110} width={340} height={220} rx={18} fill={C.panel} stroke={C.violet} strokeWidth={4} strokeDasharray={close > 0.5 ? undefined : '14 10'} />
        </g> : null}
        {S.on('3.68s') ? <Plane x={280} y={470} L={240} sp={0.8} c={C.slate} a={-90} o={P.l('3.68s', 12)} /> : null}
        {/* the implement · test loop */}
        {S.on('12.16s') ? <g transform={`translate(640,880) rotate(${spin})`} opacity={P.l('12.16s', 8)}>
          <path d="M-40,0 A40,40 0 1 1 0,40" fill="none" stroke={C.teal} strokeWidth={5} />
          <polygon points="0,40 16,30 14,50" fill={C.teal} transform="rotate(10)" />
        </g> : null}
        {/* experts and the pencil diagram */}
        {S.on('22.88s') ? [0, 1].map(i => <g key={i} opacity={P.l('22.88s', 10, i * 4)}>
          <Badge x={1560 + i * 180} y={330} r={24} />
          <path d={`M${1500 + i * 180},${260} q-10,-60 60,-60 h40 q60,0 50,50 q-5,20 -40,20 h-60 l-20,18 z`} fill={rgba(C.slate, 0.12)} stroke={C.slate} strokeWidth={2.5} transform={`translate(${-30},${-10})`} />
          <Tx x={1555 + i * 180} y={220} s={24} c={C.slate} a="middle" it>{i ? 'then…' : 'when…'}</Tx>
        </g>) : null}
        {draw > 0 ? <g opacity={fly < 1 ? 1 : 0}>
          {[[0, 1], [1, 2], [2, 0]].map(([a, b], k) => {
            const A = pts[a], B = pts[b];
            const p = clamp01(draw * 3 - k);
            return <line key={k} x1={dX(A.x) + jit(k)} y1={dY(A.y) - jit(k + 1)} x2={dX(lerp(A.x, B.x, p)) - jit(k + 2)} y2={dY(lerp(A.y, B.y, p)) + jit(k)} stroke={mix('#9aa0ad', C.violet, fly)} strokeWidth={3 + fly} strokeLinecap="round" />;
          })}
          {pts.map((q, k) => <ellipse key={k} cx={dX(q.x) + jit(k + 3)} cy={dY(q.y)} rx={lerp(70, 40, fly)} ry={lerp(40, 24, fly)} fill={C.panel} stroke={mix('#9aa0ad', C.violet, fly)} strokeWidth={3} opacity={clamp01(draw * 3 - k * 0.5)} />)}
        </g> : null}
        {fly >= 1 ? <g>
          {[[0, 1], [1, 2], [2, 0]].map(([a, b], k) => <line key={k} x1={dX(pts[a].x)} y1={dY(pts[a].y)} x2={dX(pts[b].x)} y2={dY(pts[b].y)} stroke={C.violet} strokeWidth={4} />)}
          {pts.map((q, k) => <ellipse key={k} cx={dX(q.x)} cy={dY(q.y)} rx={40} ry={24} fill={C.panel} stroke={C.violet} strokeWidth={3.5} />)}
        </g> : null}
        {S.on('30.80s') ? <g opacity={P.l('30.80s', 10)}><Badge x={1240} y={850} r={24} /><TickG x={1300} y={846} s={0.8} c={C.green} /></g> : null}
      </Svg>
      <Lbl at="1.48s" x={CX - 170} y={CY - 150} w={340} a="center" s={30} wt={800} c={C.violet}>requirements model</Lbl>
      <Lbl at="7.44s" x={100} y={644} w={360} a="center" s={28} c={C.violet} wt={700} it>from an existing system</Lbl>
      <Lbl at="3.68s" x={160} y={600} w={260} a="center" s={28} c={C.slate} wt={800}>A-7</Lbl>
      <In at="8.72s" x={150} y={700} w={360} h={250} from="up">
        <div style={{position: 'relative', width: 360, height: 250, borderRadius: 16, border: `3px solid ${C.slate}`, background: C.panel, overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 70, top: 60, width: 220, height: 120, filter: `blur(${Math.max(0, blur)}px)`}}>
            <svg width={220} height={120}><rect x={20} y={30} width={150} height={56} rx={14} fill={rgba(C.blue, 0.35)} stroke={C.blue} strokeWidth={5} /><circle cx={60} cy={96} r={16} fill={C.bg} stroke={C.blue} strokeWidth={5} /><circle cx={140} cy={96} r={16} fill={C.bg} stroke={C.blue} strokeWidth={5} /><line x1={120} y1={30} x2={150} y2={6} stroke={C.blue} strokeWidth={5} /></svg>
          </div>
        </div>
      </In>
      <Lbl at="8.72s" d={6} x={150} y={958} w={360} a="center" s={26} c={C.dim} it>the system, as pictured</Lbl>
      <Lbl at="12.16s" x={700} y={862} s={28} c={C.teal} wt={700}>implement · test</Lbl>
      <Lbl at="22.88s" x={1450} y={400} w={420} a="center" s={26} c={C.slate} it>experts</Lbl>
      <Lbl at="28.16s" out="32.44s" x={1380} y={960} w={400} a="center" s={26} c={C.dim} it>a rough finite state diagram</Lbl>
      <Lbl at="30.80s" x={1160} y={924} w={300} a="center" s={26} c={C.slate} it>engineer</Lbl>
    </>
  );
};
