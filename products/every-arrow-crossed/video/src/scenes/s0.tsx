// Scenes for section 0: Cold open (S0-1, S0-2)
import React from 'react';
import {C, FONT, MONO, rgba, useS, Svg} from '../kit';
import {Illus} from '../fx';
import {useP, txt, lerp, clamp01, mix, Lab, Cap, Tick, Q, Rover, DoubleV, TAGS, tagPos, XTag, ChipD, Panel, colPos} from '../motifs';

// ---------------------------------------------------------------- S0-1 · Old problems: the station check board, the bay door
export const F01: React.FC = () => {
  const {S, e, l} = useP();
  const BX = 100, BY = 150, BW = 905, BH = 790;
  const dimRows = 1 - 0.6 * l('34.84s', 18);
  const hdr = l('26.80s', 12);
  const RY = (i: number) => BY + 110 + i * 168;
  const row = (i: number, k: string, label: string) => {
    if (!S.on(k)) return null;
    const p = S.sp(k);
    return (
      <div style={{position: 'absolute', left: BX + 36, top: RY(i), opacity: Math.min(1, p * 1.6) * dimRows, transform: `translateX(${(1 - p) * -24}px)`, ...txt(36, 800, C.text)}}>
        <span style={{...txt(26, 700, C.slate, true), marginRight: 16}}>{i + 1}</span>{label}
      </div>
    );
  };
  const plates = e('10.56s', 22);
  const bar = S.on('15.28s') ? clamp01((S.f - S.at('15.28s')) / (S.at('21.20s') - S.at('15.28s'))) : 0;
  const shift = e('25.68s', 26);
  const door = e('30.28s', 40);
  const CX = 340 + BX; // content column inside board
  return (
    <>
      {S.on('1.92s') ? (
        <Panel x={BX} y={BY} w={BW} h={BH} c={C.slate} o={l('1.92s', 12)} />
      ) : null}
      {S.on('1.92s') ? (
        <div style={{position: 'absolute', left: BX + 36, top: BY + 28, opacity: l('1.92s', 12), width: BW - 72}}>
          <div style={{...txt(34, 700, C.slate), opacity: 1 - hdr, position: 'absolute'}}>every system</div>
          <div style={{...txt(34, 800, C.text), opacity: hdr, position: 'absolute'}}>none of this is special to autonomy</div>
          <div style={{position: 'absolute', top: 58, left: 0, width: BW - 72, height: 3, background: rgba(C.slate, 0.5)}} />
        </div>
      ) : null}
      {row(0, 's1', 'requirements')}
      {row(1, 's2', 'structure')}
      {row(2, 's3', 'evidence')}
      {row(3, 's4', 'upkeep')}
      <div style={{position: 'absolute', left: 0, top: 0, opacity: dimRows}}>
        {(["4.36s", "5.04s", "5.92s"] as const).map((k, j) => (
          <Lab key={k} x={CX + j * 190} y={RY(0) + 4} at={k} s={28} c={C.text}>
            <span style={{display: 'inline-block', width: 30, height: 30, border: `3px solid ${C.teal}`, borderRadius: 6, marginRight: 10, verticalAlign: -6, position: 'relative'}}>
              <svg width={30} height={30} style={{position: 'absolute', left: -3, top: -3}}><Tick x={16} y={16} s={26} /></svg>
            </span>
            {['adequate', 'simple', 'testable'][j]}
          </Lab>
        ))}
        <Lab x={CX} y={RY(0) + 64} at="8.40s" s={28} c={C.dim} italic>from real users</Lab>
        {S.on('s2') ? (
          <Svg>
            <g opacity={l('s2', 10)}>
              <rect x={CX + lerp(0, 60, plates)} y={RY(1) + 2} width={150} height={56} rx={6} fill={rgba(C.slate, 0.2)} stroke={C.slate} strokeWidth={3} />
              <rect x={CX + lerp(330, 210, plates)} y={RY(1) + 2} width={150} height={56} rx={6} fill={rgba(C.slate, 0.2)} stroke={C.slate} strokeWidth={3} />
            </g>
          </Svg>
        ) : null}
        <Lab x={CX} y={RY(1) + 74} at="10.56s" d={20} s={28} c={C.dim} italic>one coherent design</Lab>
        {S.on('s3') ? (
          <Svg>
            <rect x={CX} y={RY(2) + 10} width={400} height={34} rx={17} fill={C.panel} stroke={C.line} strokeWidth={3} opacity={l('s3', 10)} />
            <rect x={CX + 3} y={RY(2) + 13} width={394 * bar} height={28} rx={14} fill={C.teal} opacity={0.85} />
          </Svg>
        ) : null}
        <Lab x={CX} y={RY(2) + 64} at="19.44s" s={28} c={C.dim} italic>slow · expensive</Lab>
        {S.on('22.32s') ? (
          <div style={{position: 'absolute', left: CX + shift * 70, top: RY(3) + 6, opacity: l('22.32s', 10), ...txt(26, 700, C.violet), border: `3px solid ${C.violet}`, background: rgba(C.violet, 0.14), borderRadius: 8, padding: '6px 20px'}}>spec</div>
        ) : null}
        {S.on('23.52s') ? (
          <div style={{position: 'absolute', left: CX + 170 + shift * 70, top: RY(3) + 6, opacity: l('23.52s', 10), ...txt(26, 700, C.slate), border: `3px solid ${C.slate}`, background: rgba(C.slate, 0.12), borderRadius: 8, padding: '6px 20px'}}>design</div>
        ) : null}
        <Lab x={CX} y={RY(3) + 72} at="25.68s" s={28} c={C.dim} italic>kept in step</Lab>
      </div>
      {S.on('1.92s') ? <Illus x={BX} y={BY + BH + 14} at="1.92s" /> : null}
      {/* the bay door */}
      {S.on('s5') ? (
        <Svg>
          <g opacity={l('s5', 12)}>
            <path d="M1060,420 L1060,940 M1780,420 L1780,940 M1040,420 L1420,250 L1800,420 Z" fill="none" stroke={C.slate} strokeWidth={4} strokeLinejoin="round" />
            <rect x={1110} y={470} width={620} height={470} fill="#0d1328" stroke={C.slate} strokeWidth={4} />
            <text x={1420} y={385} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={34} fill={C.slate}>BAY 1</text>
            {/* behind the door */}
            <g opacity={clamp01(door * 3)}>
              <Rover x={1420} y={930} s={2} />
              <g transform={`translate(0 ${Math.sin(S.f / 9) * 4})`}><Q x={1420} y={600} s={110} /></g>
            </g>
            {/* the roller door: slats that roll up into a drum */}
            <clipPath id="bay"><rect x={1110} y={470} width={620} height={470 * (1 - door)} /></clipPath>
            <g clipPath="url(#bay)">
              <rect x={1110} y={470} width={620} height={470} fill="#2a3150" />
              {Array.from({length: 16}, (_, k) => <line key={k} x1={1110} y1={470 + (k + 1) * 29.4 - door * 470 * 0} x2={1730} y2={470 + (k + 1) * 29.4} stroke={rgba(C.slate, 0.45)} strokeWidth={3} />)}
              <rect x={1110} y={470 + 470 * (1 - door) - 16} width={620} height={16} fill={C.slate} opacity={0.7} />
            </g>
            <rect x={1100} y={448} width={640} height={26} rx={13} fill={C.panel2} stroke={C.slate} strokeWidth={3} />
          </g>
        </Svg>
      ) : null}
      {S.on('s5') ? <Illus x={1110} y={955} at="s5" /> : null}
      <Lab x={1420} y={200} a="c" at="30.28s" d={20} s={34} c={C.blue} w={700}>autonomous</Lab>
    </>
  );
};

// ---------------------------------------------------------------- S0-2 · A diagram, crossed out: the damage becomes the map
const ALLT: {n: number; t: string}[] = (() => {
  const seen = new Set<string>();
  const out: {n: number; t: string}[] = [];
  for (let n = 1; n <= 8; n++) for (const t of TAGS[n]) if (!seen.has(t)) { seen.add(t); out.push({n, t}); }
  out.push({n: 5, t: 'tR2'});
  return out; // 27
})();
// a pleasing order for the rain: spread over the diagram
const ORDER = [5, 0, 16, 9, 22, 2, 13, 25, 7, 19, 11, 3, 24, 15, 1, 20, 8, 26, 12, 4, 18, 10, 23, 6, 14, 21, 17];

export const F02: React.FC = () => {
  const {S, e, l} = useP();
  const move = e('s2', 26);
  const vx = lerp(240, 50, move), vy = lerp(250, 330, move), vs = lerp(0.82, 0.52, move);
  const draw = e('1.92s', 30);
  const tabs = e('2.72s', 16);
  const lift = e('16.28s', 18);
  const fly = e('17.12s', 30);
  const settle = S.on('17.92s');
  const dropAt = (r: number) => r === 0 ? S.at('6.48s') : r <= 8 ? S.at('8.60s') + (r - 1) * 12 : S.at('12.00s') + (r - 9) * 3;
  const CX0 = 1000, CW = 210, CY0 = 350, PI = 70;
  const rules = e('20.52s', 18);
  return (
    <>
      <Svg>
        <DoubleV x={vx} y={vy} s={vs} o={0.75 * clamp01(draw * 2)} outline={0} strokeL={draw} strokeR={draw} colL={0.35} colR={0.35} labels={false}
          boxL={draw} boxR={draw} tabL={tabs} tabR={tabs} cross={draw} />
        {ALLT.map((g, i) => {
          const r = ORDER.indexOf(i);
          const t0 = dropAt(r);
          if (S.f < t0) return null;
          const p = S.sp(t0, 0, {damping: 12, stiffness: 170});
          const lp = tagPos(g.n, g.t);
          const from = {x: vx + lp.x * vs, y: vy + lp.y * vs};
          const to = colPos(i + 1, CX0, CW, CY0, PI);
          // travel in an arc
          const fx = lerp(from.x, to.x, fly), fy = lerp(from.y - 60 * lift, to.y, fly) - Math.sin(fly * Math.PI) * 120;
          return (
            <g key={i}>
              {fly < 1 ? <XTag x={fx} y={fy} n={g.n} p={p} side={lp.side} s={vs * (1 + 0.2 * lift)} o={1 - clamp01(fly * 1.4)} /> : null}
              {fly > 0 ? <ChipD x={fx} y={fy} n={i + 1} r={lerp(14, 28, fly)} o={clamp01(fly * 1.6)} /> : null}
            </g>
          );
        })}
        {rules > 0 ? [1, 2, 3].map(k => (
          <line key={k} x1={CX0 + k * CW} y1={CY0 - 50} x2={CX0 + k * CW} y2={CY0 - 50 + 520 * rules} stroke={C.dim} strokeWidth={2.5} opacity={0.7} />
        )) : null}
      </Svg>
      <Cap x={vx + 890 * vs} y={vy + 720 * vs} a="c" at="7.28s" out="s2" s={32}>8 broken assumptions</Cap>
      {settle ? (
        <div style={{position: 'absolute', left: CX0 + 2 * CW, top: 196, transform: 'translateX(-50%)', opacity: l('17.92s', 12), ...txt(44, 800, C.gold), whiteSpace: 'nowrap'}}>
          <span style={{fontFamily: MONO}}>27</span> open questions
        </div>
      ) : null}
    </>
  );
};
