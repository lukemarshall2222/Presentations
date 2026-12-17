// Chapter 2, recursion: slides 4-1 (a definition that never ends, pause), 4-2 (bunting), 4-3 (bellows).
import React from 'react';
import {zoomBlur} from '@remotion/effects/zoom-blur';
import {C, FONT, MONO, rgba, useS, In, T, Svg, Ring} from '../kit';
import {Fx} from '../fx';
import {Src, Pane, Txt, Title, Cap, Note, paint, mix, clamp01, bell} from '../pat';

// ---------------------------------------------------------------- 4-1 · a definition that never ends
const FALSO = [{t: '#[logic]'}, {t: '#[ensures(false)]', spec: true}, {t: '#[allow(unconditional_recursion)]'}, {t: 'pub fn falso() {'}, {t: '    falso()'}, {t: '}'}];
export const S0201: React.FC = () => {
  const S = useS();
  // the rush runs from {tunnel} until the question; then it freezes
  const run = S.on('tunnel') ? Math.min(S.f, S.at('q')) - S.at('tunnel') : -1;
  const phase = run > 0 ? (run / 22) % 1 : 0;
  const blur = run > 0 && !S.on('q') ? 26 * clamp01(run / 12) : 0;
  const TX = 900, TY = 200, TW = 920, TH = 560;
  const err = S.sp('err', 0, {damping: 13, stiffness: 120});
  return (
    <>
      <Title at="card">When recursion ends</Title>
      <Src x={100} y={220} w={720} s={26} wash title="falso" at="card" lines={FALSO} />
      <Note x={100} y={530} at="card" d={8}>tests/should_fail/bug/1966.rs</Note>
      {S.on('tunnel') ? (
        <Fx x={TX} y={TY} w={TW} h={TH} effects={blur > 0.5 ? [zoomBlur({amount: blur, center: [0.5, 0.5], samples: 24})] : []} style={{opacity: S.lin('tunnel', 10) * (1 - 0.6 * err)}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: TW, height: TH, borderRadius: 24, overflow: 'hidden', background: '#0d0e12'}}>
            {Array.from({length: 7}).map((_, k) => {
              const z = Math.pow(1.6, k - phase) * 0.06;
              if (z > 1.25) return null;
              const w = TW * z, h = TH * z;
              return (
                <div key={k} style={{position: 'absolute', left: (TW - w) / 2, top: (TH - h) / 2, width: w, height: h, borderRadius: 18 * z + 2, border: `${Math.max(1, 4 * z)}px solid ${rgba(C.violet, 0.75)}`, background: `linear-gradient(100deg, ${rgba(C.violet, 0.16)}, ${rgba(C.violet, 0.04)})`}}>
                  <div style={{position: 'absolute', left: 0, right: 0, top: 8 * z, textAlign: 'center', fontFamily: MONO, fontSize: Math.max(6, 64 * z), fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>{paint('falso()', k)}</div>
                </div>
              );
            })}
            <div style={{position: 'absolute', left: TW / 2 - 60, top: TH / 2 - 22, width: 120, textAlign: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 800, color: C.red}}>false</div>
          </div>
        </Fx>
      ) : null}
      <In at="q" x={100} y={600} w={760} from="fade"><T s={40} w={800}>Does Creusot accept it?</T></In>
      <Ring x={1660} y={860} />
      {S.on('err') ? (
        <div style={{position: 'absolute', left: 960, top: mix(150, 380, err), width: 820, opacity: Math.min(1, err * 1.4)}}>
          <div style={{padding: '22px 28px', borderRadius: 16, background: '#0b0c10', border: `3px solid ${C.red}`, boxShadow: '0 24px 60px rgba(0,0,0,0.6)'}}>
            <Txt s={26} lines={[{t: 'error: Recursive logic function without a', c: C.red, w: 700}, {t: '`#[variant]` clause or a structurally', c: C.red, w: 700}, {t: 'decreasing argument', c: C.red, w: 700}]} />
          </div>
        </div>
      ) : null}
      <Cap at="err" d={14} y={680} x={100} w={760} c={C.dim} s={28}>rejected before any prover sees it</Cap>
    </>
  );
};

// ---------------------------------------------------------------- 4-2 · bunting
const LENGTH = [{t: 'enum List { Nil, Cons(Box<Self>) }'}, {t: ''}, {t: '#[logic]'}, {t: 'fn length(l: List) -> Int {'}, {t: '    match l {'}, {t: '        List::Nil => 0,'}, {t: '        List::Cons(tail) => 1 + length(*tail),'}, {t: '    }'}, {t: '}'}];
export const S0202: React.FC = () => {
  const S = useS();
  const N = 4, BX = 1000, BY = 340, STEP = 180;
  const gone = Array.from({length: N}).map((_, k) => S.ease('calls', 14, k * 20));
  const nil = S.on('nil');
  const terms = gone.filter(g => g > 0.5).length;
  const sum = ['1', '1', '1', '1'].slice(0, terms).join(' + ') + (nil ? ' + 0 = 4' : terms ? ' + …' : '');
  return (
    <>
      <Title at="list">The structural way</Title>
      <Src x={100} y={210} w={800} s={24} wash title="length" at="list" lines={LENGTH} />
      <Svg>
        {S.on('list') ? (
          <g opacity={S.lin('list', 12, 6)}>
            <path d={`M${BX - 20},${BY} Q${BX + 2 * STEP},${BY + 40} ${BX + N * STEP + 40},${BY}`} fill="none" stroke={rgba(C.text, 0.7)} strokeWidth={3} />
            {Array.from({length: N}).map((_, k) => {
              const x = BX + k * STEP + 40, y = BY + 14 * Math.sin((k + 0.5) / N * Math.PI);
              const gk = gone[k];
              const fall = gk * 260;
              return (
                <g key={k} transform={`translate(${x + gk * 30},${y + fall}) rotate(${gk * 40})`} opacity={1 - gk}>
                  <polygon points="0,0 120,0 60,110" fill={rgba(k % 2 ? C.amber : C.violet, 0.55)} stroke={k % 2 ? C.amber : C.violet} strokeWidth={3} />
                  <text x={60} y={40} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={24} fontWeight={700}>Cons</text>
                </g>
              );
            })}
            <circle cx={BX + N * STEP + 50} cy={BY + 4} r={14} fill="#8a6a4a" />
            <text x={BX + N * STEP + 50} y={BY + 60} textAnchor="middle" fill={nil ? C.green : C.dim} fontFamily={MONO} fontSize={28} fontWeight={700}>Nil</text>
          </g>
        ) : null}
      </Svg>
      {terms > 0 ? <div style={{position: 'absolute', left: 1000, top: 560, fontFamily: MONO, fontSize: 44, fontWeight: 700, color: nil ? C.green : C.text, whiteSpace: 'nowrap'}}>{sum}</div> : null}
      <In at="calls" x={1000} y={640} from="fade"><T s={26} w={600} c={C.dim}>each call: peel one Cons, pass the rest on</T></In>
      <Cap at="nil" d={16} y={820} c={C.text}>a strict part of the same argument, every time</Cap>
    </>
  );
};

// ---------------------------------------------------------------- 4-3 · bellows
const VARIANT_INT = [{t: '#[logic]'}, {t: '#[variant(x)]', spec: true}, {t: '#[requires(x >= 0)]', spec: true}, {t: '#[ensures(result == x)]', spec: true}, {t: 'pub fn variant_int(x: Int) -> Int {'}, {t: '    if x == 0 { 0 } else { 1 + variant_int(x - 1) }'}, {t: '}'}];
const NUM_OF_POS = [{t: '#[logic]'}, {t: '#[variant(j-i)]', spec: true}, {t: 'fn num_of_pos(i: Int, j: Int, t: Seq<i32>) -> Int {'}, {t: '    pearlite! {'}, {t: '        if i >= j { 0 } else {'}, {t: '            if t[j-1]@ > 0 {'}, {t: '                num_of_pos(i,j-1,t) + 1'}, {t: '            } else {'}, {t: '                num_of_pos(i,j-1,t)'}, {t: '            }'}, {t: '        }'}, {t: '    }'}, {t: '}'}];

const Bellows: React.FC<{x: number; y: number; open: number; label: string}> = ({x, y, open, label}) => {
  // open: 1 (full) .. 0 (shut); folds compress horizontally
  const W = 120 + 380 * open, H = 220, folds = 6;
  return (
    <g transform={`translate(${x},${y})`}>
      <rect x={-50} y={10} width={50} height={H - 20} rx={8} fill="#6b4a32" />
      <rect x={W} y={10} width={50} height={H - 20} rx={8} fill="#6b4a32" />
      <path d={Array.from({length: folds}).map((_, k) => {
        const x0 = (W / folds) * k, x1 = (W / folds) * (k + 0.5), x2 = (W / folds) * (k + 1);
        return `M${x0},0 L${x1},28 L${x2},0 M${x0},${H} L${x1},${H - 28} L${x2},${H}`;
      }).join(' ')} fill="none" stroke={rgba(C.amber, 0.9)} strokeWidth={4} />
      <rect x={0} y={0} width={W} height={H} fill={rgba(C.amber, 0.12)} stroke="none" />
      {Array.from({length: folds + 1}).map((_, k) => <line key={k} x1={(W / folds) * k} y1={0} x2={(W / folds) * k} y2={H} stroke={rgba(C.amber, 0.35)} strokeWidth={2} />)}
      <text x={W / 2} y={H / 2 + 14} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={40} fontWeight={700}>{label}</text>
    </g>
  );
};

export const S0203: React.FC = () => {
  const S = useS();
  // three presses: x = 3 -> 2 -> 1 -> 0
  const presses = [0, 1, 2].map(k => S.ease('press', 12, k * 22));
  const xv = 3 - presses.reduce((a, b) => a + b, 0);
  const shut = S.on('shut');
  const relabelEarly = S.on('pos', 10);
  const open = relabelEarly ? 0.7 : shut ? 0 : xv / 3;
  const relabel = S.on('pos', 10);
  return (
    <>
      <Title at="fn">With a variant</Title>
      <Src x={100} y={200} w={800} s={22} wash title="variant_int" at="fn" lines={VARIANT_INT} />
      <Note x={100} y={492} at="fn" d={8}>tests/should_succeed/termination/recursion_logic.rs</Note>
      <Svg>{S.on('fn') ? <g opacity={S.lin('fn', 12, 8)}><Bellows x={1110} y={250} open={open} label={relabel ? 'j - i' : `x = ${Math.round(xv)}`} /></g> : null}</Svg>
      <Cap at="shut" d={6} y={520} x={1000} w={820} c={C.text} s={30}>a variant can't decrease forever</Cap>
      <Src x={100} y={560} w={760} s={16} wash title="num_of_pos" at="pos" lines={NUM_OF_POS} />
      <Note x={100} y={940} at="pos" d={8}>tests/should_succeed/filter_positive.rs</Note>
      <In at="pos" d={14} x={1000} y={620} w={820} from="fade"><T s={28} w={600} c={C.dim}>counts the positive elements of t between i and j; the variant j - i shrinks toward 0</T></In>
    </>
  );
};
