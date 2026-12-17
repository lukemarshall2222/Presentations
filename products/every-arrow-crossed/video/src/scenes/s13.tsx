// Scenes for section 13: Outro (S13-1, S13-2)
import React from 'react';
import {C, FONT, MONO, rgba, useS, Svg} from '../kit';
import {useP, txt, lerp, clamp01, Lab, ChipD, AREAS, colPos, ProbeField, DoubleV, TAGS, Tg} from '../motifs';

const allTags = (dim = 0): Tg[] => {
  const out: Tg[] = [];
  for (let n = 1; n <= 8; n++) for (const t of TAGS[n]) out.push({n, t, p: 1, dim});
  return out;
};

// ---------------------------------------------------------------- S13-1 · Recap: three tiles, three callbacks
const TILES = [{x: 40, w: 540, k: 's1'}, {x: 610, w: 700, k: 's2'}, {x: 1340, w: 540, k: 's3'}];
const TY = 220, TH = 600;
const HEADK = ['11.84s', '12.56s', '13.64s', '14.24s'];
export const F35: React.FC = () => {
  const {S, e, l} = useP();
  const tp = TILES.map(t => e(t.k, 20));
  const land = S.on('18.32s') ? clamp01((S.f - S.at('18.32s')) / 30) : 0;
  const gather = S.on('19.20s') ? clamp01((S.f - S.at('19.20s')) / 40) : 0;
  const edge = e('20.76s', 20);
  return (
    <>
      {TILES.map((t, i) => (tp[i] > 0 ? (
        <div key={i} style={{position: 'absolute', left: t.x, top: TY + (1 - tp[i]) * 30, width: t.w, height: TH, borderRadius: 20, opacity: tp[i], border: `2.5px solid ${C.line}`, background: rgba(C.panel, 0.6)}} />
      ) : null))}
      <Svg>
        {tp[0] > 0 ? (
          <g opacity={tp[0]} transform={`translate(0 ${(1 - tp[0]) * 30})`}>
            <DoubleV x={52} y={300} s={0.29} cross={1} tags={allTags()} labels={false} />
            {Array.from({length: 8}, (_, i) => {
              const lt = e('5.28s', 10, i * 3);
              return (
                <g key={i}>
                  <rect x={62 + i * 64} y={640} width={54} height={54} rx={9} fill={lt > 0 ? rgba(C.red, 0.25 * lt) : C.panel2} stroke={lt > 0 ? C.red : C.line} strokeWidth={2.5} />
                  <text x={89 + i * 64} y={676} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={26} fill={lt > 0.5 ? C.red : C.dim}>{i + 1}</text>
                </g>
              );
            })}
          </g>
        ) : null}
        {tp[1] > 0 ? (
          <g opacity={tp[1]} transform={`translate(0 ${(1 - tp[1]) * 30})`}>
            {AREAS.map((A, i) => {
              const h = e(HEADK[i], 12);
              return (
                <g key={i}>
                  <text x={610 + 175 * i + 87.5} y={290} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={27} fill={C.gold} opacity={0.45 + 0.55 * h}>{A.name}</text>
                  <line x1={610 + 175 * i + 30} y1={306} x2={610 + 175 * i + 30 + 115 * h} y2={306} stroke={C.gold} strokeWidth={4} opacity={h} />
                </g>
              );
            })}
            {Array.from({length: 27}, (_, k) => {
              const p = colPos(k + 1, 610, 175, 370, 64);
              return <ChipD key={k} x={p.x} y={p.y} n={k + 1} r={25} />;
            })}
          </g>
        ) : null}
        {tp[2] > 0 ? (
          <g opacity={tp[2]} transform={`translate(0 ${(1 - tp[2]) * 30})`}>
            <ProbeField x={1370} y={270} w={480} h={520} land={land} gather={gather} edge={edge} seed="f35" />
          </g>
        ) : null}
      </Svg>
      <Lab x={310} y={850} a="c" at="7.52s" s={34} w={700}><span style={{color: C.red, fontFamily: MONO}}>8</span> assumptions broken</Lab>
      <Lab x={960} y={850} a="c" at="9.44s" s={34} w={700}><span style={{color: C.gold, fontFamily: MONO}}>27</span> open challenges</Lab>
      <Lab x={1610} y={850} a="c" at="20.76s" s={34} w={700}>where the boundaries are</Lab>
    </>
  );
};

// ---------------------------------------------------------------- S13-2 · Title card: one new arrow, uncrossed
export const F36: React.FC = () => {
  const {S, e} = useP();
  const v = e('0.28s', 24);
  const title = e('2.32s', 22);
  const a0 = S.at('4.08s');
  const ar = S.on('4.08s') ? clamp01((S.f - a0) / Math.max(1, S.dur - 10 - a0)) : 0;
  const X = 930, Y0 = 892, Y1 = lerp(Y0, 610, Math.pow(ar, 0.8));
  return (
    <>
      <Svg>
        <DoubleV x={70} y={190} s={1} o={0.2 * v} cross={1} tags={allTags()} />
        {ar > 0 ? (
          <g>
            <line x1={X} y1={Y0} x2={X} y2={Y1 + 10} stroke={C.gold} strokeWidth={10} strokeLinecap="round" />
            <polygon points={`${X},${Y1 - 22} ${X - 20},${Y1 + 12} ${X + 20},${Y1 + 12}`} fill={C.gold} />
          </g>
        ) : null}
      </Svg>
      {title > 0 ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: 380, textAlign: 'center', opacity: title, transform: `translateY(${(1 - title) * 24}px)`, ...txt(104, 800, C.text), letterSpacing: -1}}>Every Arrow Crossed</div>
      ) : null}
    </>
  );
};
