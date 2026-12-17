// Scenes for section 4: Policy Model Creator (S4-1 … S4-7)
import React from 'react';
import {lensBlur} from '@remotion/effects/lens-blur';
import {mirror} from '@remotion/effects/mirror';
import {C, rgba, useS, Svg, H, MONO, Arrow} from '../kit';
import {Fx, Illus} from '../fx';
import {Lb, Tx, Draw, Grid, GRID7, Bridge, bridgeAt, swayOf, Solver, LLMChip, Hand, Mark, Sheet, Pill, txt, lerp, clamp01, mix, bump} from '../motifs';

// ---------------------------------------------------------------- S4-1
const NSPAN = 6, SPX = 100, SPY = 236, SPW = 1000, SPH = 122;
/** One span of the scroll: lines of small policy text (illustration). */
const SpanLines: React.FC<{i: number; w: number; h: number; lp?: number}> = ({i, w, h, lp = 1}) => (
  <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0}}>
    {[0, 1, 2, 3].map(r => {
      const L = (w - 70) * [0.94, 0.86, 0.9, 0.62][(r + i) % 4] * clamp01(lp * 4 - r);
      return L > 0 ? <line key={r} x1={34} y1={24 + r * 26} x2={34 + L} y2={24 + r * 26} stroke={rgba(C.paper, 0.6)} strokeWidth={9} strokeLinecap="round" /> : null;
    })}
  </svg>
);

// S4-1: a long scroll going out of focus, sharp again once cut into spans (lensBlur)
export const F12: React.FC = () => {
  const S = useS();
  const unroll = S.ease('4.16s', 40);
  // blur: 0 → 14 px over 6.72–8.03 s, held, then off again as the spans lift (gone by 11.7 s)
  const r = 14 * S.lin('6.72s', S.at('8.03s') - S.at('6.72s')) * (1 - S.lin('10.88s', S.at('11.70s') - S.at('10.88s')));
  const fxOn = S.on('6.72s') && !S.on('11.70s') && r > 0.05;
  const cut = S.ease('10.00s', 12);
  const lift = S.ease('10.88s', 22);
  const q = S.ease('11.84s', 30);
  const wander = S.on('6.72s') && !S.on('10.88s') ? Math.sin((S.f - S.at('6.72s')) / 5) * 40 : 0;
  const chipX = lerp(1300, 1120, q), chipY = lerp(520, 470, q);
  const BX1 = 1120, BY = 620, BX2 = 1840;
  const step = S.ease('13.52s', 16);
  // where span i sits: in the scroll, lifted, then queued at the bridge's foot
  const pos = (i: number) => {
    const x0 = SPX, y0 = SPY + i * SPH;
    const lx = x0 + 40 * lift * (i % 2 ? 1 : -0.4), ly = y0 + (i - 2.5) * 14 * lift;
    const qx = 640, qy = 560 + i * 72;
    const qi = clamp01(q * 1.6 - i * 0.12);
    let x = lerp(lx, qx, qi), y = lerp(ly, qy, qi), s = lerp(1, 0.42, qi);
    if (i === 0 && step > 0) { const b = bridgeAt(BX1, BY, BX2, BY, 0.12 * step, 0, 40); x = lerp(x, b.x - 60, step); y = lerp(y, b.y - 60, step); }
    return {x, y, s};
  };
  return (
    <>
      <H color={C.blue}>Divide and conquer</H>
      <Lb at="1.16s" x={1360} y={146} s={30} c={C.blue} wt={800}><Pill c={C.blue} s={30}>Policy Model Creator</Pill></Lb>
      {S.on('4.16s') ? (
        <Fx x={0} y={0} w={1920} h={1080} effects={fxOn ? [lensBlur({radius: Math.max(0, Math.min(14, r)), samples: 96, irisShape: 'hexagon'})] : []}>
          {Array.from({length: NSPAN}, (_, i) => {
            const vis = clamp01(unroll * NSPAN - i);
            if (vis <= 0) return null;
            const p = pos(i);
            return (
              <div key={i} style={{position: 'absolute', left: p.x, top: p.y, width: SPW, height: SPH, transform: `scale(${p.s})`, transformOrigin: 'top left', boxSizing: 'border-box',
                background: '#2a2e36', borderLeft: `3px solid ${C.paper}`, borderRight: `3px solid ${C.paper}`, borderTop: i === 0 || lift > 0 ? `3px solid ${C.paper}` : 'none', borderBottom: i === NSPAN - 1 || lift > 0 ? `3px solid ${C.paper}` : 'none', borderRadius: lift > 0 ? 6 : 0}}>
                <SpanLines i={i} w={SPW} h={SPH} lp={vis} />
              </div>
            );
          })}
        </Fx>
      ) : null}
      <Svg>
        {/* dashed cut lines between spans */}
        {cut > 0 && lift < 1 ? Array.from({length: NSPAN - 1}, (_, i) => <line key={i} x1={SPX - 30} y1={SPY + (i + 1) * SPH} x2={SPX - 30 + (SPW + 60) * cut} y2={SPY + (i + 1) * SPH} stroke={C.amber} strokeWidth={4} strokeDasharray="14 10" opacity={1 - lift} />) : null}
        {S.on('6.00s') ? <g opacity={S.lin('6.00s', 10)}>
          <LLMChip x={chipX} y={chipY} s={1.2} />
          {!S.on('10.88s') ? <line x1={chipX - 66} y1={chipY + wander} x2={SPX + SPW + 10} y2={chipY + wander * 1.4} stroke={C.violet} strokeWidth={3} strokeDasharray="8 8" /> : null}
        </g> : null}
        {S.on('11.84s') ? <Bridge x1={BX1} y1={BY} x2={BX2} y2={BY} p={S.ease('11.84s', 20)} sag={40} sway={swayOf(S, '13.52s', 30, 14)} /> : null}
      </Svg>
      {S.on('6.72s') && !S.on('10.88s') ? <Lb at="6.72s" x={1210} y={640} w={600} s={32} c={C.violet} wt={700} wrap>long, distracting context: where it reads worst</Lb> : null}
      <Lb at="10.88s" x={1240} y={760} w={560} s={32} c={C.paper} wt={700}>small spans, each on its own</Lb>
      <Illus x={SPX + SPW + 20} y={SPY} t="illustration" at="4.16s" />
    </>
  );
};

// ---------------------------------------------------------------- S4-2
const SPAN_T = 'The admission fee in the low season is 75% of the regular admission fee.';
// S4-2: a span crossing alone; an error chip sent back across the bridge
export const F13: React.FC = () => {
  const S = useS();
  const BX1 = 660, BX2 = 1320, BY = 330;
  const cross = S.ease('4.56s', 40);
  const sw = S.on('4.56s') && !S.on('5.52s') ? Math.sin((S.f - S.at('4.56s')) / 4) * 14 * (1 - cross) + 10 * Math.sin(cross * Math.PI) : swayOf(S, '24.60s', 30, 18);
  const tok = bridgeAt(BX1, BY, BX2, BY, cross, sw, 40);
  const open = S.ease('7.04s', 18);
  const back = S.ease('24.60s', 26);
  const fixed = S.on('26.08s');
  const FX0 = 100, FY0 = 470, FW = 1740;
  const row = (y: number, label: string, k: string) => S.on(k) ? <div style={{position: 'absolute', left: 30, top: y, ...txt(24, 800, rgba(C.violet, 0.9)), letterSpacing: 2, textTransform: 'uppercase', opacity: S.lin(k, 8)}}>{label}</div> : null;
  const mono = (y: number, k: string, t: React.ReactNode, c: string = C.text) => S.on(k) ? <div style={{position: 'absolute', left: 250, top: y, ...txt(30, 500, c, true), opacity: S.lin(k, 8)}}>{t}</div> : null;
  const desc = (y: number, t: string, d = 0) => S.on('17.60s') ? (
    <div style={{position: 'absolute', left: 720, top: y - 2, display: 'flex', alignItems: 'center', gap: 10, opacity: S.lin('17.60s', 10, d)}}>
      <span style={{...txt(26, 600, C.paper), padding: '3px 14px', borderRadius: 10, border: `2px solid ${rgba(C.paper, 0.5)}`, background: rgba(C.paper, 0.08)}}>{t}</span>
      {S.on('19.36s') ? <svg width={22} height={30} style={{opacity: S.lin('19.36s', 8, d)}}><path d="M2,2 h18 v26 l-9,-8 l-9,8 z" fill={C.you} /></svg> : null}
    </div>
  ) : null;
  // the error chip: from the bad line, up to the bridge's far end, back across to the LLM
  const chipPath = (p: number) => {
    const a = {x: FX0 + 1240, y: FY0 + 380}, b = {x: BX2, y: BY - 10};
    if (p < 0.35) { const t = p / 0.35; return {x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t)}; }
    const t = (p - 0.35) / 0.65; const q = bridgeAt(BX2, BY, BX1, BY, t, 0, 40); return {x: q.x, y: q.y - 40};
  };
  const cp = chipPath(back);
  return (
    <>
      <H color={C.violet}>A span becomes a policy unit</H>
      <Lb at="0.56s" x={100} y={230} w={440} s={28} c={'#1d2027'} wt={600} wrap style={{boxSizing: 'border-box', background: C.paper, borderRadius: 6, padding: '14px 18px', lineHeight: 1.3, opacity: cross > 0 ? 0.35 : 1}}>{SPAN_T}</Lb>
      <Svg>
        <Bridge x1={BX1} y1={BY} x2={BX2} y2={BY} sag={40} sway={sw} />
        <LLMChip x={590} y={252} s={0.9} />
        {cross > 0 && !S.on('7.04s') ? <g transform={`translate(${tok.x},${tok.y - 36})`}><rect x={-60} y={-24} width={120} height={48} rx={6} fill={C.paper} stroke={C.violet} strokeWidth={3} /><line x1={-44} y1={-6} x2={40} y2={-6} stroke="#555" strokeWidth={5} /><line x1={-44} y1={8} x2={20} y2={8} stroke="#555" strokeWidth={5} /></g> : null}
      </Svg>
      {/* the policy-unit form, translucent violet (unvetted) */}
      {S.on('7.04s') ? (
        <div style={{position: 'absolute', left: FX0, top: FY0, width: FW, height: 500 * open, boxSizing: 'border-box', borderRadius: 18, background: rgba(C.violet, 0.1), border: `2.5px dashed ${rgba(C.violet, 0.8)}`, overflow: 'hidden', transformOrigin: `${BX2 - FX0}px 0`}}>
          <div style={{position: 'absolute', left: 30, top: 18, ...txt(32, 800, C.violet)}}>policy unit</div>
          {S.on('13.68s') ? <div style={{position: 'absolute', right: 30, top: 16, opacity: S.lin('13.68s', 8)}}><Pill c={C.violet} s={26} mono>SMT-LIB</Pill></div> : null}
          {row(86, 'datatypes', '7.92s')}
          {mono(80, '7.92s', <>ageClass ∈ {'{'} CHILD, ADULT, SENIOR {'}'}</>)}
          {row(150, 'variables', '9.84s')}
          {mono(144, '9.84s', 'isLowSeason : Bool')}
          {mono(192, '9.84s', 'baseFee : Real')}
          {mono(240, '9.84s', 'admissionFee : Real')}
          {desc(146, 'Whether the admission day is in the low season')}
          {desc(194, 'plain-English description', 3)}
          {desc(242, 'plain-English description', 6)}
          {row(320, 'rules', '10.72s')}
          {mono(314, '10.72s', '(=> isLowSeason (= admissionFee (* 0.75 baseFee)))')}
          {mono(370, '22.24s', fixed ? '(= baseFee 50.0)' : '(= baseFee 50', fixed ? C.text : C.red)}
          {S.on('22.24s') && !fixed ? <div style={{position: 'absolute', left: 560, top: 366, opacity: S.lin('22.24s', 8) * (back > 0 ? 0.35 : 1)}}><Pill c={C.red} s={26}>error: missing )</Pill></div> : null}
          {fixed ? <div style={{position: 'absolute', left: 560, top: 370, ...txt(28, 700, C.green), opacity: S.lin('26.08s', 8)}}>✓ parses</div> : null}
          {S.on('7.92s') ? <div style={{position: 'absolute', right: 30, top: 86, opacity: S.lin('7.92s', 10, 10)}}><span style={{...txt(20, 700, C.dim), letterSpacing: 2, textTransform: 'uppercase', border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '3px 10px'}}>enum values illustrative</span></div> : null}
        </div>
      ) : null}
      {back > 0 && back < 1 ? <div style={{position: 'absolute', left: cp.x - 110, top: cp.y - 22}}><Pill c={C.red} s={24} solid>error: missing )</Pill></div> : null}
      <Lb at="26.08s" x={1360} y={232} w={480} s={28} c={C.violet} wt={600} wrap>still violet: nobody has vetted it yet</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S4-3
const UNITS = [
  {a: '(=> isLowSeason …)', b: '(=> isLowSeason …)'},
  {a: '(=> lowSeason …)', b: '(=> isLowSeason …)', dup: true},
  {a: '(=> offPeakDay …)', b: '(=> isLowSeason …)', dup: true},
  {a: '(= fee …)', b: '(= admissionFee …)'},
  {a: '(+ … fee)', b: '(+ … processingFee)'},
];
const NAMES = ['isLowSeason', 'lowSeason', 'offPeakDay', 'fee', 'fee'];
// S4-3: variables drifting on a meaning plane and snapping into shared grid squares
export const F14: React.FC = () => {
  const S = useS();
  const lift = S.ease('5.28s', 18);
  const drift = S.ease('6.24s', 60);
  const snap = S.ease('9.28s', 12);
  const meet = S.ease('11.24s', 20);
  const apart = S.ease('13.20s', 18);
  const lock = S.ease('19.68s', 18);
  const relet = S.on('14.76s');
  const PX = 200, PY = 430, PW = 1520, PH = 520;
  const start = (i: number) => ({x: 100 + i * 350 + 165, y: 520 + (i % 2) * 70});
  const clusterA = {x: 520, y: 640};
  const feeMeet = {x: 1240, y: 700};
  const feeA = {x: 980, y: 620}, feeB = {x: 1560, y: 820};
  const dot = (i: number) => {
    const s0 = start(i);
    if (i < 3) {
      const c = {x: clusterA.x + (i - 1) * 70, y: clusterA.y + (i === 1 ? -50 : 30)};
      return {x: lerp(lerp(s0.x, c.x, drift), clusterA.x, snap), y: lerp(lerp(s0.y, c.y, drift), clusterA.y, snap)};
    }
    const far = i === 3 ? {x: 1040, y: 600} : {x: 1460, y: 820};
    let x = lerp(s0.x, far.x, drift), y = lerp(s0.y, far.y, drift);
    x = lerp(x, feeMeet.x + (i === 3 ? -24 : 24), meet); y = lerp(y, feeMeet.y, meet);
    const t = i === 3 ? feeA : feeB; x = lerp(x, t.x, apart); y = lerp(y, t.y, apart);
    return {x, y};
  };
  // the three squares, then their places in the grid
  const GX = 800, GY = 500, Q = 46;
  const sqHome = [{x: clusterA.x, y: clusterA.y, g: [1, 1]}, {x: feeA.x, y: feeA.y, g: [3, 2]}, {x: feeB.x, y: feeB.y, g: [5, 4]}];
  return (
    <>
      <H color={C.violet}>Merging the units</H>
      {UNITS.map((u, i) => {
        const gone = u.dup ? S.ease('16.48s', 14, (i - 1) * 4) : 0;
        return (
          <Lb key={i} at="0.00s" d={i * 2} x={100 + i * 350} y={232 + gone * 60} w={330} s={24} c={C.text} wt={500}
            style={{boxSizing: 'border-box', height: 116, borderRadius: 14, padding: '12px 18px', background: rgba(C.violet, 0.1), border: `2px dashed ${rgba(C.violet, 0.7)}`, opacity: 1 - gone}}>
            <div style={{...txt(22, 700, C.violet)}}>unit {i + 1}</div>
            <div style={{...txt(26, 500, relet && u.a !== u.b ? C.amber : C.text, true), marginTop: 8}}>{relet ? u.b : u.a}</div>
          </Lb>
        );
      })}
      <Svg>
        {S.on('5.28s') ? <g opacity={S.lin('5.28s', 12) * (1 - lock * 0.7)}>
          <rect x={PX} y={PY} width={PW} height={PH} rx={30} fill={rgba(C.violet, 0.04)} stroke={rgba(C.violet, 0.3)} strokeWidth={2} strokeDasharray="6 10" />
          <Tx x={PX + 24} y={PY + 40} s={28} c={rgba(C.violet, 0.8)} w={700} a="start" it>meaning</Tx>
        </g> : null}
        {/* the dots, with their names */}
        {S.on('5.28s') && snap < 1 ? NAMES.map((n, i) => {
          const d = dot(i); const s0 = start(i);
          const y = lerp(s0.y - 130, d.y, lift);
          return <g key={i} opacity={1 - (i < 3 ? snap : 0)}>
            <circle cx={d.x} cy={y} r={12} fill={C.violet} />
            <Tx x={d.x + (i === 0 ? -18 : 18)} y={y + (i === 0 ? 8 : i === 1 ? -18 : i === 2 ? 34 : -14)} s={26} c={C.violet} w={600} a={i === 0 ? 'end' : 'start'} mono>{n}</Tx>
          </g>;
        }) : null}
        {/* the two fees: the same name, different meanings */}
        {snap >= 1 ? [3, 4].map(i => {
          const d = dot(i);
          const nm = apart > 0.5 ? (i === 3 ? 'admissionFee' : 'processingFee') : 'fee';
          return <g key={i}>{lock < 1 ? <><circle cx={d.x} cy={d.y} r={12} fill={C.violet} opacity={1 - lock} /><Tx x={d.x + (i === 3 ? -18 : 18)} y={d.y - 18} s={26} c={meet > 0.5 && apart < 0.5 ? C.amber : C.violet} w={700} a={i === 3 ? 'end' : 'start'} mono o={1 - lock}>{nm}</Tx></> : null}</g>;
        }) : null}
        {/* squares: one per merged name; they lock into the grid */}
        {S.on('9.28s') ? (() => {
          const showB = apart > 0;
          return sqHome.map((h, k) => {
            if (k > 0 && !showB) return null;
            const ap = k === 0 ? snap : apart;
            const tx = GX + h.g[1] * Q, ty = GY + h.g[0] * Q;
            const x = lerp(h.x - 40, tx, lock), y = lerp(h.y - 40, ty, lock), w = lerp(80, Q, lock);
            const name = ['isLowSeason', 'admissionFee', 'processingFee'][k];
            return <g key={k} opacity={clamp01(ap * 1.5)}>
              <rect x={x} y={y} width={w} height={w} fill={rgba(C.violet, 0.22)} stroke={C.violet} strokeWidth={3} />
              {lock < 1 ? <Tx x={x + w / 2} y={y + w + 34} s={26} c={C.text} w={700} mono o={1 - lock}>{name}</Tx> : null}
            </g>;
          });
        })() : null}
        {lock > 0 ? <Grid x={GX} y={GY} q={Q} color={C.violet} pencil ink={0.6} build={lock} o={lock} /> : null}
      </Svg>
      <Lb at="19.68s" d={8} x={GX - 200} y={GY + 7 * Q + 18} w={7 * Q + 400} center s={32} c={C.violet} wt={700}>one policy model, still violet</Lb>
      <Illus x={1580} y={PY + 14} t="for example" at="2.88s" />
    </>
  );
};

// ---------------------------------------------------------------- S4-4
const Tile: React.FC<{x: number; y: number; t: string; k: string; w?: number; c?: string}> = ({x, y, t, k, w = 90, c = C.blue}) => {
  const S = useS();
  if (!S.on(k)) return null;
  const p = S.sp(k);
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: 70, boxSizing: 'border-box', borderRadius: 10, border: `2.5px solid ${c}`, background: rgba(c, 0.14), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(34, 700, c, true), opacity: Math.min(1, p * 1.5), transform: `scale(${0.7 + 0.3 * p})`}}>{t}</div>;
};
// S4-4: an alphabet card that refuses ∀ and ∃
export const F15: React.FC = () => {
  const S = useS();
  const CX = 1300, CY = 230, CW = 540, CH = 560;
  // a quantifier tile flies at the card, bounces off its frame, settles struck through under it
  const fly = (k: string, settleX: number) => {
    const t = S.f - S.at(k);
    if (t < 0) return null;
    const p1 = clamp01(t / 14); // to the frame
    const p2 = clamp01((t - 14) / 18); // bounce and fall
    let x = lerp(160, CX - 100, Math.pow(p1, 1.2)), y = 440 - Math.sin(p1 * Math.PI) * 60;
    if (t >= 14) { x = lerp(CX - 100, settleX, p2 * p2); y = lerp(440, 830, 1 - (1 - p2) * (1 - p2)); }
    return {x, y, struck: p2 >= 1, hit: bump(clamp01((t - 12) / 6))};
  };
  const A = fly('13.12s', CX + 40), E = fly('14.48s', CX + 160);
  const hit = Math.max(A?.hit || 0, E?.hit || 0);
  const blink = bump(S.lin('21.12s', 10));
  return (
    <>
      <H color={C.blue}>The logic it's written in</H>
      <div style={{position: 'absolute', left: CX, top: CY, width: CW, height: CH, boxSizing: 'border-box', borderRadius: 20, background: C.panel, border: `${3 + hit * 4}px solid ${mix(C.blue, C.red, hit)}`, opacity: S.lin('0.16s', 10)}}>
        <div style={{position: 'absolute', left: 26, top: 18, ...txt(30, 800, C.text)}}>what may go in a square</div>
        {S.on('28.40s') ? <div style={{position: 'absolute', left: 26, top: 62, ...txt(28, 700, C.paper), opacity: S.lin('28.40s', 10)}}>program: English</div> : null}
      </div>
      <Tile x={CX + 26} y={CY + 110} t="Int" k="2.52s" w={110} />
      <Tile x={CX + 150} y={CY + 110} t="Real" k="3.44s" w={120} />
      <Tile x={CX + 284} y={CY + 110} t="Bool" k="4.40s" w={120} />
      <Tile x={CX + 418} y={CY + 110} t="enum" k="5.68s" w={100} />
      {['+', '−', '×', '÷'].map((t, i) => <Tile key={t} x={CX + 26 + i * 100} y={CY + 210} t={t} k="7.52s" />)}
      {['=', '<', '≤', '>', '≥'].map((t, i) => <Tile key={t} x={CX + 26 + i * 100} y={CY + 310} t={t} k="8.36s" />)}
      {[['∧', '9.24s'], ['∨', '9.68s'], ['¬', '10.32s'], ['⇒', '11.52s']].map(([t, k], i) => <Tile key={t} x={CX + 26 + i * 100} y={CY + 410} t={t} k={k} />)}
      {[A, E].map((q, i) => q ? (
        <div key={i} style={{position: 'absolute', left: q.x, top: q.y, width: 90, height: 80, boxSizing: 'border-box', borderRadius: 10, border: `3px solid ${C.red}`, background: rgba(C.red, 0.14), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(46, 700, C.red, true)}}>
          {i === 0 ? '∀' : '∃'}
          {q.struck ? <div style={{position: 'absolute', left: -6, right: -6, top: 36, height: 5, background: C.red, transform: 'rotate(-28deg)'}} /> : null}
        </div>
      ) : null)}
      <Lb at="15.12s" d={10} x={500} y={926} w={1340} right s={30} c={C.dim} wt={600}>quantifier-free, nonlinear integer and real arithmetic (QF_NIRA)</Lb>
      <Lb at="15.12s" d={6} x={700} y={846} w={620} right s={30} c={C.red} wt={700}>no “for all”, no “there exists”</Lb>
      <Svg>
        {S.on('16.00s') ? <Solver x={420} y={620} light={blink} o={S.lin('16.00s', 12)} /> : null}
      </Svg>
      <Lb at="21.12s" x={220} y={700} w={400} center s={32} c={C.green} wt={700}>fast and decisive</Lb>
      <Lb at="24.80s" x={700} y={300} w={540} s={30} c={C.dim} wt={700}>the same SMT territory</Lb>
      <Lb at="24.80s" d={4} x={700} y={352} s={30} c={C.slate}><Pill c={C.slate} s={30}>Verus</Pill></Lb>
      <Lb at="25.44s" x={880} y={352} s={30} c={C.slate}><Pill c={C.slate} s={30}>Creusot</Pill></Lb>
    </>
  );
};

// ---------------------------------------------------------------- S4-5
const RULE = '(=> isLowSeason (= admissionFee (* 0.75 baseFee)))';
// S4-5: grid faults a setter knows; a rule reflected in a mirror into templated English (mirror)
export const F16: React.FC = () => {
  const S = useS();
  const GX = 1000, GY = 236, Q = 50;
  const handP = S.ease('2.96s', 26);
  const mOn = S.on('16.16s') && !S.on('19.08s');
  const reveal = S.lin('16.16s', 20);
  const english = S.on('19.08s');
  const ML = 960, MY = 760;
  const hl: Record<string, string> = {};
  if (S.on('10.68s')) { const fl = 0.5 + 0.5 * Math.sin((S.f - S.at('10.68s')) / 3); hl['1,3'] = mix(C.red, '#ffb3b3', fl); }
  if (S.on('13.16s')) ['5,5', '5,6', '6,5', '6,6'].forEach(k => (hl[k] = C.slate));
  const rewrite = S.ease('26.72s', 14);
  return (
    <>
      <H color={C.violet}>Vetting: lint and inspect</H>
      <Svg>
        <Grid x={GX} y={GY} q={Q} color={C.violet} pencil ink={0.6} hl={hl} letters={rewrite > 0 ? {'1,6': {t: '✎', c: C.violet, o: rewrite}} : {}} />
        {/* the unused entry: three squares that cross nothing */}
        {S.on('0.4s') ? <g>
          {[0, 1, 2].map(i => <rect key={i} x={GX + 7 * Q + 30} y={GY + 4 * Q + i * Q} width={Q} height={Q} fill={rgba(C.violet, 0.15)} stroke={S.on('8.72s') ? C.amber : C.violet} strokeWidth={S.on('8.72s') ? 5 : 3} strokeDasharray={S.on('8.72s') ? undefined : '8 5'} />)}
        </g> : null}
        {/* the walled-off corner */}
        {S.on('13.16s') ? <path d={`M${GX + 5 * Q},${GY + 7 * Q} V${GY + 5 * Q} H${GX + 7 * Q}`} fill="none" stroke={C.bg} strokeWidth={12} opacity={S.lin('13.16s', 8)} /> : null}
        {/* leader lines from the margin list */}
        {S.on('8.72s') ? <line x1={920} y1={300} x2={GX + 7 * Q + 28} y2={GY + 5 * Q} stroke={rgba(C.amber, 0.6)} strokeWidth={2} /> : null}
        {S.on('10.68s') ? <line x1={920} y1={384} x2={GX + 3 * Q} y2={GY + 1.5 * Q} stroke={rgba(C.red, 0.6)} strokeWidth={2} /> : null}
        {S.on('13.16s') ? <line x1={920} y1={468} x2={GX + 5 * Q} y2={GY + 6 * Q} stroke={rgba(C.slate, 0.6)} strokeWidth={2} /> : null}
        {S.on('6.80s') ? <g opacity={S.lin('6.80s', 10)}><rect x={GX} y={GY - 44} width={150} height={38} rx={8} fill={rgba(C.you, 0.1)} stroke={C.you} strokeWidth={2.5} /><Tx x={GX + 75} y={GY - 16} s={26} c={C.you} w={700}>vetting</Tx></g> : null}
        {S.on('2.96s') ? <Hand x={lerp(1180, GX + 3.5 * Q, handP)} y={lerp(1000, GY + 3.2 * Q, handP) + (S.on('14.52s') ? 400 * S.ease('14.52s', 14) : 0)} s={1.1} o={S.lin('2.96s', 8) * (1 - S.lin('14.52s', 10)) + (S.on('24.48s') ? 0 : 0)} /> : null}
        {/* feedback: a violet LLM chip rewrites one entry */}
        {S.on('26.72s') ? <g opacity={S.lin('26.72s', 8)}><LLMChip x={1590} y={560} s={0.8} /><Arrow x1={1540} y1={530} x2={GX + 7 * Q - 6} y2={GY + 1.5 * Q} at="26.72s" color={C.violet} w={4} /></g> : null}
      </Svg>
      <Lb at="7.68s" x={100} y={232} s={22} c={C.dim} wt={700} style={{letterSpacing: 2, textTransform: 'uppercase'}}>illustrative warnings</Lb>
      <Lb at="8.72s" x={100} y={280} s={28} c={C.amber} wt={600}>⚠ unused variable: <span style={{fontFamily: MONO, color: C.amber}}>parkMapUrl</span></Lb>
      <Lb at="10.68s" x={100} y={344} w={820} s={28} c={C.red} wt={600} wrap>⚠ contradictory rules: R12 vs R31 (found by the solver)</Lb>
      <Lb at="13.16s" x={100} y={448} s={28} c={C.slate} wt={600}>⚠ disjoint rule set: parking fees</Lb>
      {/* feedback note, upper right */}
      <Lb at="24.48s" x={1440} y={236} w={420} s={30} c={C.you} wt={600} it wrap style={{borderLeft: `4px solid ${C.you}`, paddingLeft: 16}}>Apply the senior discount before the fee.</Lb>
      <Illus x={1440} y={330} t="example feedback, illustrative" at="24.48s" />
      {/* the mirror: the rule on the left, its reflection on the right */}
      {S.on('15.84s') ? (
        <Fx x={0} y={MY - 50} w={1920} h={100} effects={mOn ? [mirror({direction: 'horizontal', position: 0.5})] : []} style={{opacity: 1}}>
          <div style={{position: 'absolute', left: ML - 40 - 870, top: 30, width: 870, textAlign: 'right', ...txt(30, 500, C.blue, true), opacity: S.lin('15.84s', 8)}}>{RULE}</div>
        </Fx>
      ) : null}
      {/* the reflection forms: an overlay over the right half lifts as it appears */}
      {mOn ? <div style={{position: 'absolute', left: ML + 4, top: MY - 50, width: 960, height: 100, background: C.bg, opacity: 1 - reveal}} /> : null}
      <Svg>
        {S.on('15.84s') ? <line x1={ML} y1={MY - 90} x2={ML} y2={MY + 90} stroke={C.you} strokeWidth={4} opacity={S.lin('15.84s', 10)} /> : null}
      </Svg>
      <Lb at="15.84s" x={100} y={640} s={26} c={C.dim} wt={700}>logic, for experts</Lb>
      <Lb at="19.08s" x={1000} y={640} s={26} c={C.dim} wt={700}>if-then English</Lb>
      {english ? <div style={{position: 'absolute', left: ML + 40, top: MY - 46, width: 860, ...txt(32, 600, C.paper), whiteSpace: 'normal', lineHeight: 1.3, opacity: S.lin('19.08s', 10)}}>If the admission day is in the low season, then the fee is 0.75 × the regular fee.</div> : null}
      <Lb at="21.52s" x={1340} y={866} s={28} c={C.paper} wt={600}><Pill c={C.paper} s={26}>from templates, not an LLM</Pill></Lb>
      <Lb at="22.56s" x={ML - 300} y={870} w={600} center s={28} c={C.you} wt={700} it>a mirror shows only what's there</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S4-6
const HAND_T = [
  {q: 'senior, low season, $40: can I enter?', v: 'VALID'},
  {q: 'adult, low season, $30: can I enter?', v: 'INVALID'},
  {q: 'senior, low season, $30: can I enter?', v: 'INVALID'},
];
const SYM_T = [
  {q: 'SENIOR, lowSeason, fund 36', v: 'VALID'},
  {q: 'ADULT, ¬lowSeason, fund 40', v: 'INVALID'},
  {q: 'CHILD, lowSeason, fund 0', v: 'VALID', odd: true},
];
// S4-6: the solver walking the grid and writing its own tests; a failing test pointing into the grid
export const F17: React.FC = () => {
  const S = useS();
  const GX = 790, GY = 330, Q = 48;
  // the solver's point walks a path of open squares
  const path = [[0, 0], [0, 1], [1, 1], [1, 2], [1, 3], [1, 4], [2, 4], [2, 5], [3, 5], [4, 5], [5, 5], [5, 4], [5, 3], [6, 3]];
  const wp = S.lin('7.68s', 54) * (path.length - 1);
  const wi = Math.floor(wp), wf = wp - wi;
  const a = path[Math.min(wi, path.length - 1)], b = path[Math.min(wi + 1, path.length - 1)];
  const px = GX + (lerp(a[1], b[1], wf) + 0.5) * Q, py = GY + (lerp(a[0], b[0], wf) + 0.5) * Q;
  const ring = S.on('15.76s') ? {'4,2': C.red} : {};
  const row = (t: {q: string; v: string; odd?: boolean}, i: number, x: number, w: number, k: string, d: number, mono: boolean, res?: React.ReactNode) => (
    <Lb key={i} at={k} d={d} x={x} y={330 + i * 120} w={w} s={26} c={C.text} wt={500}
      style={{boxSizing: 'border-box', height: 100, borderRadius: 12, padding: '10px 18px', background: C.panel2, border: `2px solid ${t.odd && S.on('14.64s') ? C.amber : C.line}`}}>
      <div style={{...txt(mono ? 24 : 26, 500, C.text, mono)}}>{t.q}</div>
      <div style={{display: 'flex', gap: 14, alignItems: 'center', marginTop: 8}}>
        <span style={{...txt(24, 700, t.odd && S.on('14.64s') ? C.amber : C.dim, true)}}>→ {t.v}</span>
        {res}
      </div>
    </Lb>
  );
  return (
    <>
      <H color={C.blue}>Vetting: tests</H>
      <Lb at="0.72s" x={100} y={250} s={32} c={C.you} wt={800}>hand-written tests</Lb>
      {HAND_T.map((t, i) => row(t, i, 100, 620, '3.36s', i * 6, false, S.on('5.64s') ? <span style={{...txt(24, 700, C.green), opacity: S.lin('5.64s', 8, i * 3)}}>✓ ran</span> : null))}
      <Svg>
        <Grid x={GX} y={GY} q={Q} ink={0.7} hl={ring} sw={2.5} />
        {S.on('7.68s') ? <circle cx={px} cy={py} r={12} fill={C.green} opacity={S.lin('7.68s', 6) * (S.on('13.52s') ? 0.4 : 1)} /> : null}
        {S.on('15.76s') ? <Arrow x1={1240} y1={600 + 50} x2={GX + 2.5 * Q + 26} y2={GY + 4.5 * Q} at="15.76s" color={C.red} w={4} bend={-40} /> : null}
        {S.on('15.76s') ? <circle cx={GX + 2.5 * Q} cy={GY + 4.5 * Q} r={Q * 0.72} fill="none" stroke={C.red} strokeWidth={4} opacity={S.lin('15.76s', 8, 10)} /> : null}
      </Svg>
      <Lb at="9.52s" x={1230} y={250} s={32} c={C.green} wt={800}>symbolic tests (solver-generated)</Lb>
      {SYM_T.map((t, i) => row(t, i, 1230, 600, '9.52s', i * 6, true, S.on('12.24s') ? <span style={{...txt(24, 700, C.green), opacity: S.lin('12.24s', 8, i * 3)}}>proved</span> : null))}
      <Lb at="14.64s" x={1230} y={700} s={28} c={C.amber} wt={700}>not what you'd expect</Lb>
      <Lb at="15.76s" d={8} x={GX - 40} y={GY + 7 * Q + 24} w={7 * Q + 80} center s={30} c={C.red} wt={700}>the model is what's wrong</Lb>
      <Illus x={100} y={720} t="test cases illustrative" at="3.36s" />
    </>
  );
};

// ---------------------------------------------------------------- S4-7
// S4-7: a grid tiling outward until one checker is a speck
export const F18: React.FC = () => {
  const S = useS();
  const pour = S.ease('3.44s', 30);
  const zoom = lerp(3, 0.7, S.ease('3.44s', 60));
  const machine = S.ease('7.68s', 8);
  const VX = 560, VY = 232, VW = 860, VH = 740;
  const tiles: React.ReactNode[] = [];
  const TQ = 14, TW = 7 * TQ + 4;
  for (let r = 0; r < 8; r++) for (let c = 0; c < 9; c++) {
    const d = Math.max(r, c);
    const vis = clamp01(pour * 9 - d);
    if (vis <= 0) continue;
    tiles.push(<g key={`${r}-${c}`} opacity={vis}><Grid x={c * TW} y={r * TW} q={TQ} color={C.violet} nums={false} ink={0} sw={1} machine={machine} /></g>);
  }
  const check = S.on('8.56s');
  return (
    <>
      <H color={C.violet}>Scale</H>
      <Svg>
        <defs><clipPath id="sc18"><rect x={VX} y={VY} width={VW} height={VH} /></clipPath></defs>
        {/* the stack of pages */}
        {S.on('1.28s') ? <g opacity={S.lin('1.28s', 10) * (1 - 0.7 * pour)}>
          {Array.from({length: 9}, (_, i) => <Sheet key={i} x={140 + i * 6} y={330 - i * 8} w={300} h={400} lines={i === 8 ? 10 : 0} fold={i === 8} />)}
        </g> : null}
        <g clipPath="url(#sc18)">
          <g transform={`translate(${VX + 20},${VY + 20}) scale(${zoom})`}>
            {tiles}
            {check ? <rect x={0} y={0} width={TQ} height={TQ} fill={mix(rgba(C.violet, 0.3), C.blue, S.lin('8.56s', 10))} stroke={C.blue} strokeWidth={2 / zoom} /> : null}
          </g>
        </g>
        {check ? <Hand x={VX + 20 + TQ * zoom * 0.6} y={VY + 20 + TQ * zoom * 0.6} s={0.32} o={S.lin('8.56s', 8)} /> : null}
      </Svg>
      <Lb at="1.28s" x={140} y={770} w={340} center s={40} c={C.paper} wt={800}>274 pages</Lb>
      <div style={{position: 'absolute', left: 1480, top: 360}}>
        {[[600, 'datatypes'], [1968, 'variables'], [1467, 'rules']].map(([n, t], i) => {
          if (!S.on('3.44s')) return null;
          const v = Math.round((n as number) * S.ease('3.44s', S.at('5.36s') - S.at('3.44s')));
          return <div key={i} style={{...txt(44, 800, C.text), marginBottom: 22, opacity: S.lin('3.44s', 8)}}><span style={{fontFamily: MONO, color: C.blue}}>{v.toLocaleString('en-US')}</span> <span style={{color: C.text, fontWeight: 600}}>{t as string}</span></div>;
        })}
        {S.on('5.36s') ? <div style={{...txt(32, 600, C.dim), marginTop: -8, opacity: S.lin('5.36s', 8)}}>≈ 1,500 rules</div> : null}
      </div>
      <Lb at="7.68s" x={1480} y={660} s={32} c={C.violet} wt={700}>written down: automatic</Lb>
      <Lb at="9.64s" x={1430} y={740} w={460} s={40} c={C.you} wt={800} wrap>checking it is the expensive part</Lb>
    </>
  );
};
