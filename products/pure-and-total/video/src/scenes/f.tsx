// Chapter 5, lemmas: slides 8-1 (the dovetail), 8-2 (calling it from code), 9-1 (the beanstalk), 10-1 (the kaleidoscope).
import React from 'react';
import {zigzag} from '@remotion/effects/zigzag';
import {C, FONT, MONO, rgba, useS, In, T, Svg} from '../kit';
import {Fx} from '../fx';
import {Src, Title, Cap, Note, Tag, geo, ly, panelH, paint, mix, clamp01} from '../pat';

// ---------------------------------------------------------------- 8-1 · the dovetail
const LEMMA0 = [{t: '#[logic]'}, {t: '#[requires(x + y > 0)]', spec: true}, {t: '#[ensures(x > 0 || y > 0)]', spec: true}, {t: 'fn add_gt_zero(x: Int, y: Int) {}'}];
const LEMMA1 = [{t: '#[logic]'}, {t: '#[requires(x + y > 0)]', spec: true}, {t: '#[ensures(x > 0 || y > 0)]', spec: true}, {t: 'fn add_gt_zero(x: Int, y: Int) {'}, {t: '    if x > 0 {} else {'}, {t: '        proof_assert!(y >= x + y);'}, {t: '    }'}, {t: '}'}];

/** A dovetail joint piece: a block whose two ends flare into tails. */
const Dovetail: React.FC<{x: number; y: number; w: number; h: number; label: string; mark?: number}> = ({x, y, w, h, label, mark = 0}) => (
  <g transform={`translate(${x},${y})`}>
    <path d={`M0,0 L${w},0 L${w + 34},${h * 0.2} L${w + 34},${h * 0.8} L${w},${h} L0,${h} L-34,${h * 0.8} L-34,${h * 0.2} Z`} fill={rgba(C.violet, 0.32)} stroke={C.violet} strokeWidth={4} />
    <text x={w / 2} y={h / 2 + 12} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={32} fontWeight={700}>{label}</text>
    {mark > 0 ? <text x={w / 2} y={h - 14} textAnchor="middle" fill={rgba('#d9cfa0', mark)} fontFamily={MONO} fontSize={18} fontStyle="italic">proof_assert!(y {'>='} x + y)</text> : null}
  </g>
);
const Board: React.FC<{x: number; y: number; w: number; h: number; label: string; sub: string; side: 'l' | 'r'}> = ({x, y, w, h, label, sub, side}) => {
  const notch = side === 'l' ? `M0,0 L${w},0 L${w - 34},${h * 0.2} L${w - 34},${h * 0.8} L${w},${h} L0,${h} Z` : `M0,0 L${w},0 L${w},${h} L0,${h} L34,${h * 0.8} L34,${h * 0.2} Z`;
  return (
    <g transform={`translate(${x},${y})`}>
      <path d={notch} fill="#6b4a32" stroke="#8a6a4a" strokeWidth={3} />
      {[0.25, 0.5, 0.75].map(k => <line key={k} x1={20} y1={h * k} x2={w - 40} y2={h * k + 6} stroke={rgba('#000', 0.18)} strokeWidth={2} />)}
      <text x={w / 2} y={h / 2 - 2} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={32} fontWeight={700}>{label}</text>
      <text x={w / 2} y={h / 2 + 36} textAnchor="middle" fill="#e8d9c4" fontFamily={FONT} fontSize={24} fontWeight={600}>{sub}</text>
    </g>
  );
};

export const S0501: React.FC = () => {
  const S = useS();
  const BY = 250, BH = 150, GX0 = 760, GX1 = 1160;
  const drop = S.sp('joint', 0, {damping: 14, stiffness: 110});
  return (
    <>
      <Title at="boards">Lemmas</Title>
      <Svg>
        {S.on('boards') ? (
          <g opacity={S.lin('boards', 12)}>
            <Board x={120} y={BY} w={GX0 - 120} h={BH} label="x + y > 0" sub="requires" side="l" />
            <Board x={GX1} y={BY} w={1800 - GX1} h={BH} label="x > 0 || y > 0" sub="ensures" side="r" />
          </g>
        ) : null}
        {S.on('joint') ? <Dovetail x={GX0} y={mix(-180, BY, drop)} w={GX1 - GX0} h={BH} label="add_gt_zero" mark={S.lin('hint', 14, 10)} /> : null}
      </Svg>
      <Src x={100} y={470} w={760} s={22} wash title="add_gt_zero" at="boards" d={10} lines={LEMMA0} />
      <In at="joint" d={20} x={100} y={470 + panelH(22, 4, true) + 14} w={760} from="fade"><T s={26} w={600} c={C.dim}>proved with an empty body</T></In>
      <Src x={1000} y={470} w={820} s={22} wash title="add_gt_zero · with a hint" at="hint" lines={LEMMA1} hl={[{at: 'hint', a: 5, b: 6, c: C.violet}]} />
    </>
  );
};

// ---------------------------------------------------------------- 8-2 · calling it from code
const LOOP = [
  {t: 'while i < t.len() {'}, {t: '    if t[i] > 0 {'}, {t: '        // the tricky assertions, that needs lemmas'},
  {t: '        snapshot! { lemma_num_of_pos_strictly_increasing(i@,t@) };'}, {t: '        proof_assert! { num_of_pos(0,i@,t@) < num_of_pos(0,i@+1,t@)};'},
  {t: '        snapshot! { lemma_num_of_pos_increasing(0,i@,t@.len(),t@) };'}, {t: '        proof_assert! { count@ < u@.len() };'},
  {t: '        u[count] = t[i];'}, {t: '        count += 1;'}, {t: '    }'}, {t: '    i += 1;'}, {t: '}'},
];
export const S0502: React.FC = () => {
  const S = useS();
  const s = 22, x = 100, y = 220, w = 1100;
  const g = geo(s, true);
  return (
    <>
      <Title at="loop">Calling a lemma from code</Title>
      <Src x={x} y={y} w={w} s={s} title="filter_positive.rs · the second loop" at="loop" lines={LOOP} hl={[{at: 'call', a: 4, b: 4, c: C.violet, until: 'assert'}, {at: 'assert', a: 5, b: 5, c: C.green}]} />
      <Note x={x} y={y + panelH(s, LOOP.length, true) + 10} at="loop" d={8}>tests/should_succeed/filter_positive.rs</Note>
      <Svg>
        {S.on('call') ? (
          <g opacity={S.lin('call', 10)} transform={`translate(${x + w + 50},${y + ly(s, 3) + 2})`}>
            <path d="M0,0 L120,0 L140,8 L140,26 L120,34 L0,34 L-20,26 L-20,8 Z" fill={rgba(C.violet, 0.32)} stroke={C.violet} strokeWidth={3} />
            <text x={60} y={24} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={18} fontWeight={700}>lemma</text>
          </g>
        ) : null}
        {S.on('assert') ? (
          <g opacity={S.lin('assert', 10)} transform={`translate(${x + w + 70},${y + ly(s, 4) + g.lh / 2})`}>
            <circle r={18} fill={C.green} />
            <text x={0} y={8} textAnchor="middle" fill={C.bg} fontFamily={FONT} fontSize={24} fontWeight={800}>✓</text>
          </g>
        ) : null}
      </Svg>
      <Cap at="call" d={20} y={780} c={C.violet} s={32}>inside snapshot!: costs nothing at run time</Cap>
      <Cap at="assert" d={10} y={840} c={C.green} s={30}>the next proof_assert! can use the lemma's ensures</Cap>
    </>
  );
};

// ---------------------------------------------------------------- 9-1 · the beanstalk
const INDUCT = [{t: '#[logic(opaque)]'}, {t: '#[requires(j <= k)]', spec: true}, {t: '#[ensures(num_of_pos(i,j,t) <= num_of_pos(i,k,t))]', spec: true}, {t: '#[variant(k-j)]', spec: true},
  {t: 'fn lemma_num_of_pos_increasing(i: Int, j: Int, k: Int, t: Seq<i32>) {'}, {t: '    pearlite! {'}, {t: '        if j < k {'}, {t: '            lemma_num_of_pos_increasing(i,j+1,k,t)'}, {t: '        }'}, {t: '    }'}, {t: '}'}];
export const S0503: React.FC = () => {
  const S = useS();
  const N = 3, BX = 1450, BOT = 900, TOP = 300;
  const steps = Array.from({length: N}).map((_, k) => S.ease('grow', 16, k * 22));
  const grown = steps.reduce((a, b) => a + b, 0) / N;
  const top = S.on('top');
  // facts flow back down: leaves turn green from the top
  const back = Array.from({length: N}).map((_, k) => S.ease('top', 10, 14 + (N - 1 - k) * 12));
  const hgt = (BOT - TOP) * grown;
  const kj = N - Math.round(grown * N);
  const s = 18;
  return (
    <>
      <Title at="card">Proof by induction</Title>
      <Src x={100} y={200} w={900} s={s} wash title="lemma_num_of_pos_increasing" at="card" lines={INDUCT} hl={[{at: 'grow', a: 8, b: 8, c: C.green}]} />
      <Tag label="opaque" x={820} y={182} at="card" d={8} s={20} />
      <Note x={100} y={200 + panelH(s, INDUCT.length, true) + 10} at="card" d={8}>tests/should_succeed/filter_positive.rs</Note>
      {/* the stem: zigzag stripes climbing a green stalk */}
      {hgt > 1 ? (
        <Fx x={BX - 24} y={BOT - hgt} w={48} h={hgt} effects={[zigzag({colors: ['#5fd99a', '#2f7a52'], direction: 'vertical', thickness: 10, gap: 0, amplitude: 9, wavelength: 34, angle: 0, offset: grown * 120, maskToSourceAlpha: true} as any)]}>
          <div style={{position: 'absolute', left: 8, top: 0, width: 32, height: hgt, borderRadius: 16, background: '#3a9a6a'}} />
        </Fx>
      ) : null}
      <Svg>
        {S.on('card') ? (
          <g opacity={S.lin('card', 12, 10)}>
            <ellipse cx={BX} cy={BOT + 14} rx={40} ry={14} fill="#6b4a32" />
            <text x={BX - 70} y={BOT + 22} textAnchor="end" fill={C.text} fontFamily={MONO} fontSize={30} fontWeight={700}>j</text>
            <g transform={`translate(${BX},${TOP - 40})`} opacity={0.95}>
              {[[-70, 10, 50], [-20, -12, 62], [40, 4, 54], [86, 18, 40]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill={top ? rgba(C.green, 0.25) : '#3a4050'} stroke={top ? C.green : '#5a6170'} strokeWidth={3} />)}
              <text x={10} y={18} textAnchor="middle" fill={top ? C.green : C.text} fontFamily={MONO} fontSize={32} fontWeight={700}>k</text>
            </g>
          </g>
        ) : null}
        {steps.map((p, k) => {
          if (p <= 0.05) return null;
          const ly2 = BOT - (BOT - TOP) * ((k + 1) / N) + 40;
          const side = k % 2 ? 1 : -1;
          const green = back[k] > 0.5;
          return (
            <g key={k} opacity={p}>
              <path d={`M${BX},${ly2} Q${BX + side * 60},${ly2 - 40} ${BX + side * 110},${ly2 - 10} Q${BX + side * 60},${ly2 + 10} ${BX},${ly2}`} fill={green ? rgba(C.green, 0.7) : rgba('#3a9a6a', 0.6)} stroke={green ? C.green : '#2f7a52'} strokeWidth={2} />
              <text x={BX + side * 130} y={ly2 - 4} textAnchor={side > 0 ? 'start' : 'end'} fill={green ? C.green : C.text} fontFamily={MONO} fontSize={26} fontWeight={700}>{`j+${k + 1}`}</text>
            </g>
          );
        })}
      </Svg>
      <In at="top" d={4} x={BX + 120} y={TOP - 120} from="pop"><T s={26} w={700} c={C.green} mono>j == k</T></In>
      {S.on('grow') ? <div style={{position: 'absolute', left: 1080, top: 640, fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.amber, whiteSpace: 'nowrap'}}>{`k - j = ${kj}`}</div> : null}
      <Cap at="variant" d={6} y={820} x={100} w={900} c={C.text} s={30}>the variant is what makes it a proof, not a loop</Cap>
      <In at="variant" d={20} x={100} y={880} w={900} from="fade"><T s={26} w={600} c={C.dim}>opaque: callers see only the ensures</T></In>
    </>
  );
};

// ---------------------------------------------------------------- 10-1 · the kaleidoscope
const TRAIT = [{t: 'trait Commutative: Sized {'}, {t: '    #[logic]'}, {t: '    fn op(self, other: Self) -> Self;'}, {t: ''}, {t: '    #[logic]'}, {t: '    #[ensures(self.op(other) == other.op(self))]', spec: true}, {t: '    fn commutative(self, other: Self);'}, {t: '}'}];
export const S0504: React.FC = () => {
  const S = useS();
  const turn = S.ease('turn', 40);
  const KX = 1440, KY = 470, KR = 210;
  const ribbons = [0, 1].map(k => S.lin('impls', 14, 30 + k * 16));
  return (
    <>
      <Title at="trait">Lemmas in traits</Title>
      <Src x={100} y={210} w={860} s={22} wash title="Commutative" at="trait" lines={TRAIT} />
      <Svg>
        {S.on('turn') ? (
          <g opacity={S.lin('turn', 10)} transform={`translate(${KX},${KY})`}>
            <circle r={KR + 14} fill="#2a2440" stroke={C.violet} strokeWidth={6} />
            <g transform={`rotate(${turn * 180})`}>
              {Array.from({length: 6}).map((_, k) => (
                <g key={k} transform={`rotate(${k * 60})`}>
                  <polygon points={`0,0 ${KR * 0.5},${-KR * 0.866} ${-KR * 0.5},${-KR * 0.866}`} fill={rgba(k % 2 ? C.amber : C.violet, 0.28)} stroke={rgba(C.text, 0.25)} strokeWidth={1.5} />
                  <circle cx={0} cy={-KR * 0.55} r={20} fill={rgba(C.teal, 0.6)} />
                  <polygon points={`-14,${-KR * 0.82} 14,${-KR * 0.82} 0,${-KR * 0.95}`} fill={rgba(C.green, 0.7)} />
                </g>
              ))}
            </g>
            <circle r={78} fill="#16181d" stroke={C.violet} strokeWidth={3} />
            <text x={0} y={12} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={32} fontWeight={700}>{turn < 0.5 ? 'op(a, b)' : 'op(b, a)'}</text>
          </g>
        ) : null}
      </Svg>
      <Cap at="turn" d={44} y={720} x={1060} w={760} c={C.violet} s={30}>half a turn, the same pattern</Cap>
      {[0, 1].map(k => (
        <In key={k} at="impls" d={k * 12} x={100 + k * 440} y={640} w={400} from="up">
          <div style={{padding: '16px 20px', borderRadius: 14, background: '#111318', border: `2px solid ${C.line}`, fontFamily: MONO, fontSize: 22, color: C.text, whiteSpace: 'nowrap'}}>{paint(`impl Commutative for ${k ? 'B' : 'A'}`, k)}</div>
          <div style={{marginTop: 10, display: 'inline-block', padding: '4px 14px', borderRadius: 8, fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.bg, background: ribbons[k] > 0.5 ? C.green : C.amber}}>{ribbons[k] > 0.5 ? 'commutative: proved' : 'proof owed: commutative'}</div>
        </In>
      ))}
      <Note x={100} y={790} at="impls" d={6}>A and B: for example</Note>
    </>
  );
};
