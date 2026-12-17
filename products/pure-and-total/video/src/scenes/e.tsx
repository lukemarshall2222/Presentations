// Chapter 4, prophetic: slides 7-1 (the future won't hold still) and 7-2 (say so).
import React from 'react';
import {turbulentDisplace} from '@remotion/effects/turbulent-displace';
import {C, FONT, MONO, rgba, useS, In, T, Svg, Arrow} from '../kit';
import {Fx} from '../fx';
import {Src, Pane, Txt, Title, Cap, Note, Tag, paint, mix, clamp01} from '../pat';

const USES = [{t: '#[logic(prophetic)]'}, {t: 'fn uses_prophecies(x: &mut Int) -> Int {'}, {t: '    pearlite! { if ^x == 0 { 0 } else { 1 } }'}, {t: '}'}];

// ---------------------------------------------------------------- 7-1 · the future won't hold still
const Sextant: React.FC<{x: number; y: number; aim: number}> = ({x, y, aim}) => (
  <g transform={`translate(${x},${y}) rotate(${-8 * aim})`}>
    <path d="M0,0 L-70,120 A140,140 0 0 0 70,120 Z" fill={rgba(C.amber, 0.12)} stroke={C.amber} strokeWidth={4} />
    <line x1={0} y1={0} x2={40} y2={118} stroke={C.amber} strokeWidth={4} />
    <rect x={-14} y={-26} width={60} height={20} rx={6} fill="#c9ced8" />
    <circle cx={0} cy={0} r={7} fill={C.amber} />
  </g>
);

export const S0401: React.FC = () => {
  const S = useS();
  const TL0 = 260, TL1 = 1000, TY = 560;
  const aim = S.ease('sight', 20);
  const w = S.on('warp') ? S.lin('warp', 16) : 0;
  const evo = S.on('warp') ? (S.f - S.at('warp')) * 9 : 0;
  return (
    <>
      <Title at="two">Reading the future</Title>
      <Src x={100} y={200} w={980} s={24} wash title="uses_prophecies" at="two" lines={USES} />
      <Note x={100} y={416} at="two" d={8}>creusot-std's own example</Note>
      <Svg>
        {S.on('two') ? (
          <g opacity={S.lin('two', 12, 10)}>
            <line x1={TL0} y1={TY} x2={TL1} y2={TY} stroke={C.line} strokeWidth={5} strokeLinecap="round" />
            <line x1={TL0} y1={TY - 16} x2={TL0} y2={TY + 16} stroke={C.dim} strokeWidth={4} />
            <line x1={TL1} y1={TY - 16} x2={TL1} y2={TY + 16} stroke={C.dim} strokeWidth={4} />
            <text x={TL0} y={TY + 56} textAnchor="middle" fill={C.dim} fontFamily={FONT} fontSize={26} fontWeight={600}>now</text>
            <text x={TL1} y={TY + 56} textAnchor="middle" fill={C.dim} fontFamily={FONT} fontSize={26} fontWeight={600}>end of the borrow</text>
            <text x={TL0} y={TY - 34} textAnchor="middle" fill={C.blue} fontFamily={MONO} fontSize={34} fontWeight={700}>*x</text>
            <text x={TL1} y={TY - 34} textAnchor="middle" fill={C.violet} fontFamily={MONO} fontSize={34} fontWeight={700}>^x</text>
          </g>
        ) : null}
        {S.on('sight') ? (
          <g opacity={S.lin('sight', 10)}>
            <Sextant x={200} y={680} aim={aim} />
            <line x1={240} y1={690} x2={mix(240, TL1 - 10, aim)} y2={mix(690, TY + 4, aim)} stroke={rgba(C.amber, 0.8)} strokeWidth={3} strokeDasharray="10 8" />
          </g>
        ) : null}
      </Svg>
      <In at="sight" d={14} x={100} y={860} w={900} from="fade"><T s={30} w={700} c={C.amber}>a contract: the whole call, so it may read ^x</T></In>
      {/* the snapshot's viewfinder: the future won't hold still */}
      {S.on('warp') ? (
        <div style={{position: 'absolute', left: 1180, top: 440, width: 600, height: 380, opacity: S.lin('warp', 10)}}>
          <Fx x={0} y={0} w={600} h={380} effects={w > 0.01 ? [turbulentDisplace({displacement: 'turbulent', amount: 46 * w, size: 70, complexity: 2, evolution: evo, seed: 11, pinning: 'all'})] : []}>
            <div style={{position: 'absolute', left: 0, top: 0, width: 600, height: 380, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 120, fontWeight: 800, color: C.violet}}>^x</div>
          </Fx>
          {[[0, 0], [1, 0], [0, 1], [1, 1]].map(([a, b], i) => (
            <div key={i} style={{position: 'absolute', left: a ? 600 - 70 : 0, top: b ? 380 - 70 : 0, width: 70, height: 70, borderLeft: a ? undefined : `5px solid ${mix(0, 1, w) > 0.5 ? C.red : C.text}`, borderRight: a ? `5px solid ${w > 0.5 ? C.red : C.text}` : undefined, borderTop: b ? undefined : `5px solid ${w > 0.5 ? C.red : C.text}`, borderBottom: b ? `5px solid ${w > 0.5 ? C.red : C.text}` : undefined}} />
          ))}
          <div style={{position: 'absolute', left: 0, top: -54, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>{paint('snapshot!', 's')}</div>
        </div>
      ) : null}
      <Cap at="warp" d={18} y={860} x={1180} w={600} c={C.red} s={30}>a snapshot is now; ^x is later</Cap>
    </>
  );
};

// ---------------------------------------------------------------- 7-2 · say so
const G = (proph: boolean) => [{t: proph ? '#[logic(open(self), prophetic)]' : '#[logic(open(self))]'}, {t: 'pub fn g(x: &mut i32) -> Mapping<(), i32> {'}, {t: '    pearlite! { |_| ^x }'}, {t: '}'}];
export const S0402: React.FC = () => {
  const S = useS();
  const tagged = S.on('tag', 8);
  const errO = 1 - S.lin('tag', 12, 8);
  const who = [
    {t: 'a contract', ok: true}, {t: 'another prophetic function', ok: true},
    {t: 'a snapshot!', ok: false}, {t: 'a plain logic function', ok: false},
  ];
  return (
    <>
      <Title at="err">Say so</Title>
      <Src x={100} y={210} w={900} s={24} wash title="ghost_mapping.rs" at="err" lines={G(tagged)} />
      <Note x={100} y={426} at="err" d={8}>tests/should_fail/ghost_mapping.rs (functions f and g)</Note>
      <Tag label="prophetic" x={800} y={192} at="tag" s={22} />
      <div style={{position: 'absolute', left: 0, top: 0, opacity: S.on('err', 10) ? errO : 0}}>
        <Pane x={100} y={470} w={1720} at="err" d={10} term border={C.red} title="the compiler's error, without the modifier">
          <Txt s={24} lines={[{t: 'error: called prophetic logic function `<&mut T as creusot_std::logic::ops::Fin>::fin` in logic context', c: C.red, w: 700}]} />
        </Pane>
      </div>
      <In at="tag" d={14} x={100} y={480} w={900} from="fade"><T s={30} w={700} c={C.green}>with prophetic: it compiles</T></In>
      <In at="who" x={1100} y={220} w={720} from="fade"><T s={30} w={800}>who may call it</T></In>
      {who.map((w, i) => (
        <In key={i} at="who" d={8 + i * 10} x={1100} y={280 + i * 64} w={720} from="left">
          <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
            <div style={{width: 40, height: 40, borderRadius: 99, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, fontWeight: 800, color: C.bg, background: w.ok ? C.green : C.red, fontFamily: FONT}}>{w.ok ? '✓' : '✗'}</div>
            <T s={30} w={600}>{w.t}</T>
          </div>
        </In>
      ))}
    </>
  );
};
