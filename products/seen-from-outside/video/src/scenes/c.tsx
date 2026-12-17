// Free views and anything goes: slides 4-1, 4-2, 5-1, 6-1.
import React from 'react';
import {venetianBlinds} from '@remotion/effects/venetian-blinds';
import {paper} from '@remotion/effects/paper';
import {C, FONT, MONO, rgba, useS, In, T, Ring, Svg} from '../kit';
import {Fx} from '../fx';
import {Src, Src0, Head, Cap, mix} from '../base';
import {Screen, ShadeRow, ShadeText, Lamp, Val, Lbl, VEC_PUSH, MAPPING, MAP_INCR} from '../motifs';

// ---------------------------------------------------------------- the chart: a Rust type card turns into its view card
type Row = {ty: string; view: string; at: string; deep?: string[]};
const CARD_W = 760, CARD_H = 96;
const Turn: React.FC<{row: Row; y: number; deepOn?: number}> = ({row, y, deepOn = 0}) => {
  const S = useS();
  if (!S.on(row.at)) return null;
  const close = S.ease(row.at, 16, 10);   // the type card's slats close
  const open = S.ease(row.at, 16, 28);    // the view card's slats open
  const typeCard = (
    <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: rgba('#e6c07b', 0.14), border: `3px solid #e6c07b`, display: 'flex', alignItems: 'center', paddingLeft: 30, fontFamily: MONO, fontSize: 34, fontWeight: 700, color: '#e6c07b'}}>{row.ty}</div>
  );
  const parts = row.deep ? row.view.split(/(K::DeepModelTy|T::DeepModelTy)/) : [row.view];
  const viewCard = (
    <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: rgba(C.violet, 0.16), border: `3px solid ${C.violet}`, display: 'flex', alignItems: 'center', paddingLeft: 30, fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.violet, whiteSpace: 'nowrap'}}>
      {parts.map((p, i) => /DeepModelTy/.test(p)
        ? <span key={i} style={{color: deepOn > 0 ? C.gold : C.violet, textDecoration: deepOn > 0 ? 'underline' : 'none', textDecorationThickness: 3, textUnderlineOffset: 8}}>{p}</span>
        : <span key={i}>{p}</span>)}
    </div>
  );
  return (
    <>
      <In at={row.at} x={120} y={y} w={760} h={CARD_H} from="left">
        <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>{row.ty}</div>
      </In>
      <div style={{position: 'absolute', left: 900, top: y + CARD_H / 2 - 4, width: 60, height: 8, borderRadius: 4, background: rgba(C.dim, 0.5 * S.lin(row.at, 10))}} />
      <div style={{position: 'absolute', left: 990, top: y, width: CARD_W, height: CARD_H}}>
        {open < 0.99 ? <Fx w={CARD_W} h={CARD_H} effects={[venetianBlinds({progress: 1 - close, direction: 'horizontal', slats: 8})]}>{typeCard}</Fx> : null}
        {open > 0.01 ? <div style={{position: 'absolute', inset: 0}}><Fx w={CARD_W} h={CARD_H} effects={open < 0.99 ? [venetianBlinds({progress: open, direction: 'horizontal', slats: 8})] : []}>{viewCard}</Fx></div> : null}
      </div>
    </>
  );
};
const ChartHead: React.FC = () => (
  <>
    <div style={{position: 'absolute', left: 120, top: 210, fontFamily: FONT, fontSize: 24, fontWeight: 800, letterSpacing: 2, color: C.dim, textTransform: 'uppercase', whiteSpace: 'nowrap'}}>Rust type</div>
    <div style={{position: 'absolute', left: 990, top: 210, fontFamily: FONT, fontSize: 24, fontWeight: 800, letterSpacing: 2, color: C.dim, textTransform: 'uppercase', whiteSpace: 'nowrap'}}>its view</div>
  </>
);

// ---------------------------------------------------------------- 4-1 · numbers and text (venetianBlinds)
const ROWS1: Row[] = [
  {ty: 'u8 … u128, i8 … i128, usize', view: 'Int', at: 'ints'},
  {ty: 'char', view: 'Int  (its code point)', at: 'char'},
  {ty: 'NonZero<T>', view: 'the view of T', at: 'nz'},
  {ty: 'String, str', view: 'Seq<char>', at: 'str'},
];
export const S0301: React.FC = () => (
  <>
    <Head at="intro">Views you get for free</Head>
    <In at="intro" x={0} y={0} from="fade"><ChartHead /></In>
    {ROWS1.map((r, i) => <Turn key={i} row={r} y={260 + i * 140} />)}
    <Cap at="ints" d={46} y={850} x={990} w={760} s={28} c={C.gold}>so x@ + 1 never overflows</Cap>
  </>
);

// ---------------------------------------------------------------- 4-2 · containers
const ROWS2: Row[] = [
  {ty: 'Vec<T>, [T], [T; N], VecDeque<T>', view: 'Seq<T>', at: 'seqs'},
  {ty: 'Box<T>', view: 'the view of T', at: 'box'},
  {ty: 'HashMap<K, V>', view: 'FMap<K::DeepModelTy, V>', at: 'map', deep: ['K::DeepModelTy']},
  {ty: 'HashSet<T>', view: 'FSet<T::DeepModelTy>', at: 'map', deep: ['T::DeepModelTy']},
];
export const S0302: React.FC = () => {
  const S = useS();
  const deepOn = S.on('deep') ? 1 : 0;
  return (
    <>
      <Head at="seqs">Views you get for free</Head>
      <In at="seqs" x={0} y={0} from="fade"><ChartHead /></In>
      {ROWS2.map((r, i) => <Turn key={i} row={i === 3 ? {...r, at: 'map'} : r} y={260 + i * 130} deepOn={r.deep ? deepOn : 0} />)}
      <In at="deep" d={8} x={990} y={790} w={760} from="fade"><T s={26} w={700} c={C.gold}>keys kept as their deep model: more on these soon</T></In>
      <In at="tray" x={120} y={850} w={1000} from="up">
        <div style={{borderRadius: 16, border: `2px dashed ${rgba(C.dim, 0.6)}`, background: rgba(C.dim, 0.06), padding: '16px 24px', display: 'flex', alignItems: 'center', gap: 24}}>
          <span style={{fontFamily: FONT, fontSize: 24, fontWeight: 800, color: C.dim, letterSpacing: 1, whiteSpace: 'nowrap'}}>already logical, no view:</span>
          <span style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: '#e6c07b', whiteSpace: 'nowrap'}}>bool · Option · tuples</span>
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- 5-1 · the lamp looks through (pause 2)
export const S0303: React.FC = () => {
  const S = useS();
  const rope = S.ease('rope', 18);
  const travel = S.ease('lamp', 26, 4);
  const on = S.lin('lamp', 12, 26);
  const ans = S.on('a');
  const fin = S.lin('fin', 14);
  // the rope: from v's badge to the vector
  const x0 = 430, y0 = 335, x1 = 560, y1 = 520;
  const pathD = `M${x0},${y0} C${x0 + 160},${y0 + 10} ${x1 - 160},${y1 - 120} ${x1},${y1}`;
  const t = travel;
  const bx = (1 - t) ** 3 * x0 + 3 * (1 - t) ** 2 * t * (x0 + 160) + 3 * (1 - t) * t * t * (x1 - 160) + t ** 3 * x1;
  const by = (1 - t) ** 3 * y0 + 3 * (1 - t) ** 2 * t * (y0 + 10) + 3 * (1 - t) * t * t * (y1 - 120) + t ** 3 * y1;
  return (
    <>
      <Head at="rope">Views through references</Head>
      <In at="rope" x={100} y={290} from="left">
        <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text, border: `2.5px solid ${C.violet}`, borderRadius: 12, padding: '8px 16px', background: rgba(C.violet, 0.1)}}>v: &amp;mut Vec&lt;u32&gt;</div>
      </In>
      <Svg>
        <path d={pathD} fill="none" stroke="#b08a5b" strokeWidth={6} strokeLinecap="round" strokeDasharray="600" strokeDashoffset={600 * (1 - rope)} />
        {travel > 0 && travel < 1 ? <circle cx={bx} cy={by} r={12} fill={C.gold} opacity={0.9} /> : null}
      </Svg>
      <In at="rope" d={8} x={560} y={490} from="fade">
        <Val x={0} y={0} v="3" s={74} />
        <Val x={88} y={0} v="1" s={74} />
        <Val x={176} y={0} v="4" s={74} />
      </In>
      <Lamp x={840} y={470} on={on} s={0.8} />
      <In at="lamp" d={30} x={100} y={420} w={420} from="fade"><T s={24} w={600} c={C.dim}>@ follows the reference, like any method call</T></In>
      <Screen x={1000} y={220} w={420} h={300} lit={on} label="v@">
        <div style={{opacity: on}}><ShadeRow x={45} y={100} n={3} s={90} gap={30} labels={['3', '1', '4']} /></div>
      </Screen>
      <Screen x={1480} y={220} w={340} h={300} lit={0.5 * fin} faint={1 - fin} label="(^v)@  when the borrow ends">
        <div style={{opacity: fin}}><ShadeRow x={22} y={110} n={4} s={66} gap={14} labels={['3', '1', '4', '7']} /></div>
      </Screen>
      <In at="q" x={100} y={680} w={820} from="fade"><T s={30} w={700} c={C.text}>What is <span style={{fontFamily: MONO, color: C.violet}}>v@</span>? And the vector when the borrow ends?</T></In>
      <Ring x={960} y={820} />
      <In at="a" x={100} y={760} w={820} from="fade"><T s={26} w={600} c={C.dim}><span style={{fontFamily: MONO, color: C.violet}}>v@</span>: the current contents, a <span style={{fontFamily: MONO}}>Seq&lt;u32&gt;</span></T></In>
      <In at="fin" x={100} y={810} w={820} from="fade"><T s={26} w={600} c={C.dim}><span style={{fontFamily: MONO, color: C.violet}}>(^v)@</span>: the contents at the end</T></In>
      <Src x={1000} y={640} w={820} s={22} title="creusot-std/src/std/vec.rs" lines={VEC_PUSH} at="push" hl={[{at: 'push', a: 1, b: 1, c: C.gold}]} />
      {ans ? null : null}
    </>
  );
};

// ---------------------------------------------------------------- 6-1 · a view on paper (paper)
const PX = 1060, PY = 220, PW = 740, PH = 520;
export const S0401: React.FC = () => {
  const S = useS();
  const sheet = S.ease('paper', 18);
  const draw = S.ease('paper', 46, 10);
  const ext = S.ease('incr', 24, 20);
  const a = S.on('incr', 12) ? 4 : 3;
  // graph: i from -2 to 6; value 1 on [0, a), 0 elsewhere
  const gx = (i: number) => 70 + (i + 2) * 74, g0 = 380, g1 = 200;
  const step = (lo: number, hi: number, p: number) => `M${gx(-2)},${g0} L${gx(lo)},${g0} L${gx(lo)},${g1} L${gx(lo + (hi - lo) * p)},${g1}`;
  const sheetBody = (
    <div style={{position: 'absolute', inset: 0, background: '#efe7d2', borderRadius: 4}}>
      <svg width={PW} height={PH} style={{position: 'absolute', left: 0, top: 0}}>
        <line x1={gx(-2)} y1={g0} x2={gx(6)} y2={g0} stroke="#7d7462" strokeWidth={2} />
        {[-2, -1, 0, 1, 2, 3, 4, 5, 6].map(i => <g key={i}><line x1={gx(i)} y1={g0 - 6} x2={gx(i)} y2={g0 + 6} stroke="#7d7462" strokeWidth={2} /><text x={gx(i)} y={g0 + 34} textAnchor="middle" fontFamily={MONO} fontSize={22} fill="#5d5546">{i}</text></g>)}
        <text x={gx(-2) - 30} y={g1 + 8} fontFamily={MONO} fontSize={22} fill="#5d5546">1</text>
        <text x={gx(-2) - 30} y={g0 + 8} fontFamily={MONO} fontSize={22} fill="#5d5546">0</text>
        <path d={step(0, 3, draw)} fill="none" stroke="#2b2722" strokeWidth={5} strokeLinejoin="round" />
        {draw > 0.98 ? <path d={`M${gx(3)},${g1} L${gx(3)},${g0} L${gx(6)},${g0}`} fill="none" stroke="#2b2722" strokeWidth={5} strokeLinejoin="round" opacity={1 - ext} /> : null}
        {ext > 0 ? <path d={`M${gx(3)},${g1} L${gx(3 + ext)},${g1} ${ext > 0.98 ? `L${gx(4)},${g0} L${gx(6)},${g0}` : ''}`} fill="none" stroke="#b5472f" strokeWidth={5} strokeLinejoin="round" /> : null}
        <text x={30} y={60} fontFamily={FONT} fontWeight={700} fontSize={28} fill="#3b352c">t@ : Mapping&lt;Int, Int&gt;</text>
        <text x={30} y={470} fontFamily={FONT} fontSize={22} fill="#5d5546">one for every i from 0 up to a, zero elsewhere</text>
      </svg>
    </div>
  );
  return (
    <>
      <Head at="t">A view can be anything</Head>
      <Src x={100} y={200} w={900} s={20} title="tests/should_succeed/mapping_test.rs" lines={MAPPING} at="t" hl={[{at: 'ribbon', a: 6, b: 10, c: C.orange}]} />
      <In at="t" d={16} x={100} y={720} from="fade">
        <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text, border: `2.5px solid ${C.blue}`, borderRadius: 12, padding: '8px 16px', background: rgba(C.blue, 0.12)}}>a = {a}</div>
      </In>
      <Src x={340} y={712} w={660} s={20} lines={MAP_INCR} at="incr" hl={[{at: 'incr', a: 1, b: 1, c: C.gold}]} />
      {sheet > 0.01 ? (
        <div style={{position: 'absolute', left: PX, top: PY, opacity: sheet, transform: `rotate(${-1.2 * sheet}deg)`}}>
          <Fx w={PW} h={PH} effects={[paper({colorFront: '#cdbb94', colorBack: '#f6edd6', amount: 0.55, contrast: 0.2, roughness: 0.2, fiber: 0.3, crumples: 0.06, folds: 0.18, foldCount: 2, drops: 0.05, seed: 31})]}>{sheetBody}</Fx>
        </div>
      ) : null}
      <In at="ribbon" x={PX + PW - 300} y={PY - 30} w={340} from="pop">
        <div style={{transform: 'rotate(4deg)', borderRadius: 8, background: C.orange, padding: '10px 16px', boxShadow: '0 10px 24px rgba(0,0,0,0.45)'}}>
          <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 800, color: '#1d1b18'}}>trusted</div>
          <div style={{fontFamily: FONT, fontSize: 19, fontWeight: 600, color: '#1d1b18'}}>declared by its ensures, not computed</div>
        </div>
      </In>
      <Cap at="incr" d={40} y={840} x={1040} w={780} s={26} c={C.dim}>choose the model that makes contracts simple</Cap>
    </>
  );
};
