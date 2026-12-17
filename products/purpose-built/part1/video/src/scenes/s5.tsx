// Scenes for section 5: Factory, field, change (S5-1, S5-2)
import React from 'react';
import {C, rgba, useS, In, H, Svg} from '../kit';
import {Illus} from '../fx';
import {Lb, Pill, Tx, Mcu, Unit, House, Hospital, Plane, Volcano, Flowers, HiveBody, MiniRows, Mark, Draw, lerp, clamp01, mix, bump, txt, WAX, HONEY} from '../motifs';

// S5-1: a swarm of identical copies carrying the one bug into the field
const HOUSES = [170, 340, 510, 680, 850, 1020].map(x => ({x, y: 860}));
const SPECIAL = [{x: 1250, y: 840, k: '29.52s'}, {x: 1500, y: 400, k: '30.24s'}, {x: 1710, y: 860, k: '36.72s'}];
const CL9 = Array.from({length: 9}, (_, i) => ({x: 960 + ((i % 3) - 1) * 70, y: 480 + (Math.floor(i / 3) - 1) * 56}));
export const F16: React.FC = () => {
  const S = useS();
  const bench = 1 - S.ease('16.80s', 20);
  const toCentre = S.ease('16.80s', 24);
  const lift = S.ease('25.44s', 20);
  const homes = S.ease('25.44s', 80);
  const heat = S.ease('11.12s', 14);
  const next = S.ease('15.52s', 22);
  const BX = 180, BY = 330, BW = 380, BH = 300;
  // where a unit is: cluster, lifted cluster, then its target
  const unitPos = (i: number) => {
    const c = CL9[i];
    const peel = S.ease('20.24s', 14, i * 4);
    let x = lerp(960, c.x, peel), y = lerp(480, c.y, peel);
    y -= 120 * lift;
    x += Math.sin(S.f / 7 + i) * 6 * lift;
    let tgt: {x: number; y: number} | null = null, p = 0;
    if (i < 6) { tgt = HOUSES[i]; p = clamp01(homes * 1.2 - i * 0.04); }
    else { const s = SPECIAL[i - 6]; tgt = s; p = S.ease(s.k, 26); }
    if (tgt && p > 0) {
      const e = p;
      x = lerp(x, tgt.x, e) + Math.sin(e * Math.PI) * (i % 2 ? 60 : -60);
      y = lerp(y, tgt.y - 10, e) - Math.sin(e * Math.PI) * 80;
    }
    return {x, y, peel};
  };
  const bigX = S.ease('32.44s', 12);
  return (
    <>
      <H color={C.red} at="0.30s">Bench, factory, field</H>
      <Svg>
        {/* the bench */}
        {bench > 0 && S.on('3.76s') ? (
          <g opacity={bench * S.lin('3.76s', 12)}>
            <line x1={100} y1={720} x2={1160} y2={720} stroke={C.dim} strokeWidth={5} strokeLinecap="round" />
            <Mcu x={BX} y={BY} w={BW} h={BH} pins={6} label="board 1" ls={26} pinC={(side, i) => (side === 1 && i === 1 ? mix(C.copper, C.red, heat) : C.copper)} />
            {heat > 0 ? <circle cx={BX + BW + 12} cy={BY + 2 * BH / 7} r={26} fill={rgba(C.red, 0.25 * heat)} /> : null}
            <path d={`M${BX + BW + 22},${BY + 3 * BH / 7} L${BX + BW + 70},${BY + 3 * BH / 7} L${BX + BW + 70},700`} fill="none" stroke={C.copper} strokeWidth={6} />
            {/* the bug: pin side and code side */}
            {S.on('7.12s') ? <g opacity={S.lin('7.12s', 8)}>
              <path d={`M${BX + BW + 40},${BY + 3 * BH / 7 - 20} A20,20 0 0,0 ${BX + BW + 40},${BY + 3 * BH / 7 + 20} Z`} fill={mix(C.red, C.slate, S.ease('7.76s', 10))} />
              <path d={`M${BX + BW + 40},${BY + 3 * BH / 7 - 20} A20,20 0 0,1 ${BX + BW + 40},${BY + 3 * BH / 7 + 20} Z`} fill={mix(C.red, C.blue, S.ease('8.72s', 10))} />
              <circle cx={BX + BW + 40} cy={BY + 3 * BH / 7} r={20} fill="none" stroke={C.red} strokeWidth={3} />
            </g> : null}
            {/* the next board, and a notes card that won't carry over */}
            {next > 0 ? <g opacity={next} transform={`translate(${(1 - next) * 200},0)`}><Mcu x={860} y={360} w={260} h={300} pins={5} label="board 2" ls={26} /></g> : null}
          </g>
        ) : null}
        {/* the factory: copies peel off, each with the bug */}
        {S.on('16.80s') ? Array.from({length: 9}, (_, i) => {
          const u = unitPos(i);
          if (i > 0 && u.peel <= 0) return null;
          const special = i >= 6 && bigX > 0 && i < 8;
          return <Unit key={i} x={u.x} y={u.y} s={lerp(2.6, 1.3, toCentre)} bug={1} bigX={special ? bigX : 0} o={i === 0 ? toCentre : clamp01(u.peel * 2)} />;
        }) : null}
        {/* the field */}
        {S.on('25.44s') ? (
          <g opacity={S.lin('25.44s', 14)}>
            {HOUSES.map((h, i) => <House key={i} x={h.x} y={h.y + 6} s={1.3} />)}
          </g>
        ) : null}
        {S.on('29.52s') ? <g opacity={S.lin('29.52s', 10)}><Hospital x={1250} y={850} s={1.2} /></g> : null}
        {S.on('30.24s') ? <g opacity={S.lin('30.24s', 10)}><Plane x={1500} y={410} s={1.6} /></g> : null}
        {S.on('34.32s') ? Array.from({length: 7}, (_, i) => S.on('34.32s', i * 2) ? <rect key={i} x={1360} y={900 - i * 12} width={70} height={10} rx={2} fill={rgba(C.text, 0.85)} stroke={C.dim} strokeWidth={1.5} /> : null) : null}
        {S.on('36.72s') ? <g opacity={S.lin('36.72s', 10)}><Volcano x={1710} y={880} s={1.4} /></g> : null}
        {/* the way back, which stops short */}
        {S.on('38.96s') ? (
          <g>
            <Draw d="M1690,800 C1500,620 1100,600 820,640" p={S.ease('38.96s', 30)} c={C.dim} w={5} dash="14 12" />
            <g opacity={0.5 * S.lin('38.96s', 10)}><line x1={100} y1={700} x2={420} y2={700} stroke={C.dim} strokeWidth={4} /><Mcu x={180} y={600} w={120} h={90} pins={3} /></g>
          </g>
        ) : null}
      </Svg>
      <Lb at="8.72s" x={BX + BW + 110} y={BY + 3 * BH / 7 - 80} s={32} c={C.text} out="16.80s">which one?</Lb>
      <Lb at="7.76s" x={BX + BW + 110} y={BY + 3 * BH / 7 + 24} s={26} c={C.slate} wt={600} out="16.80s">hardware</Lb>
      <Lb at="8.72s" x={BX + BW + 110} y={BY + 3 * BH / 7 + 56} s={26} c={C.blue} wt={600} out="16.80s">or software?</Lb>
      <Lb at="11.12s" x={BX} y={740} s={30} c={C.red} out="16.80s">software can damage hardware</Lb>
      {/* notes about board 1, sliding off */}
      {S.on('3.76s') && !S.on('16.80s') ? (
        <div style={{position: 'absolute', left: 1280 - 500 * next, top: 360, width: 360, opacity: (1 - next) * S.lin('3.76s', 12), padding: '16px 20px', borderRadius: 14, border: `2.5px solid ${rgba(C.text, 0.6)}`, background: rgba(C.panel2, 0.8)}}>
          <div style={txt(26, 800, C.dim)}>notes: board 1</div>
          {[0, 1, 2].map(i => <div key={i} style={{height: 10, borderRadius: 5, background: rgba(C.text, 0.25), marginTop: 16, width: `${90 - i * 18}%`}} />)}
        </div>
      ) : null}
      <Lb at="15.52s" x={860} y={740} s={30} c={C.text} out="16.80s">may not carry over</Lb>
      <Lb at="20.24s" x={860} y={610} s={30} c={C.text} out="25.44s">made the same</Lb>
      <In at="24.28s" x={660} y={680} w={600} out="25.44s"><div style={{textAlign: 'center'}}><Pill c={C.blue} s={30}>supporting this is the software's job</Pill></div></In>
      <Lb at="28.32s" x={170} y={950} s={30} c={C.text}>millions of homes, the same bug in each</Lb>
      <Lb at="32.44s" x={1420} y={500} s={30} c={C.red}>catastrophic</Lb>
      <Lb at="34.32s" x={1300} y={950} s={26} c={C.dim} wt={600}>paperwork</Lb>
      <Lb at="38.96s" x={480} y={560} s={30} c={C.dim}>it may never come back</Lb>
      <Lb at="44.48s" x={0} y={244} w={1920} center s={36} c={C.text}>it ships inside an object, and the object goes somewhere</Lb>
      <Illus x={1660} y={250} t="illustration" at="25.44s" />
    </>
  );
};

// S5-2: forage that moves; layers added to the hive; an empty layer left for likely change
const PATCH = [{x: 900, y: 330}, {x: 1180, y: 300}, {x: 1470, y: 340}, {x: 1740, y: 300}, {x: 1040, y: 520}, {x: 1620, y: 520}];
const LAYERS: [string, string][] = [['logging', '15.92s'], ['tests', '16.80s'], ['update path', '17.84s']];
export const F17: React.FC = () => {
  const S = useS();
  const HX = 160, HW = 300, BASE = 960;
  const ly = (k: number) => 820 - (k + 1) * 70;
  // which patch is in bloom
  const steps: [string, number][] = [['2.08s', 0], ['4.08s', 2], ['7.44s', 4], ['29.44s', 3]];
  let cur = 0, prev = 0, at = '2.08s';
  steps.forEach(([k, i]) => { if (S.on(k)) { prev = cur; cur = i; at = k; } });
  const bt = S.ease(at, 18);
  const bloom = (i: number) => (i === cur ? bt : i === prev && at !== '2.08s' ? 1 - bt : 0) * S.lin('2.08s', 12);
  const narrow = S.ease('27.20s', 16);
  const likely = S.ease('32.64s', 18);
  const ent = {x: HX + HW, y: BASE - 46};
  const tgt = PATCH[cur], ptg = PATCH[prev];
  const fx = lerp(ptg.x, tgt.x, bt), fy = lerp(ptg.y, tgt.y, bt) + 20;
  const afford = S.on('24.68s');
  const empty = S.ease('35.12s', 16);
  return (
    <>
      <H color={C.gold} at="0.30s">The destination keeps moving</H>
      <Svg>
        {S.on('2.08s') ? <g opacity={S.lin('2.08s', 12)}>
          {PATCH.map((p, i) => <Flowers key={i} x={p.x} y={p.y} s={1.1} bloom={bloom(i)} glow={(i === 1 || i === 5) ? likely : 0} />)}
          <HiveBody x={HX} y={BASE} w={HW} h={140} />
          <path d={`M${ent.x + 6},${ent.y} Q${(ent.x + fx) / 2},${Math.min(ent.y, fy) - 140} ${fx},${fy}`} fill="none" stroke={WAX} strokeWidth={lerp(5, 2, narrow)} strokeDasharray={narrow > 0.5 ? '4 10' : '12 10'} opacity={0.8} />
        </g> : null}
        {/* hacked together: a rough lump of comb */}
        {S.on('9.36s') ? <path d={`M${HX + 40},${BASE - 30} C${HX + 30},${BASE - 90} ${HX + 90},${BASE - 120} ${HX + 130},${BASE - 96} C${HX + 160},${BASE - 130} ${HX + 220},${BASE - 100} ${HX + 200},${BASE - 60} C${HX + 230},${BASE - 40} ${HX + 190},${BASE - 20} ${HX + 150},${BASE - 26} C${HX + 110},${BASE - 10} ${HX + 60},${BASE - 14} ${HX + 40},${BASE - 30} Z`} fill={HONEY} fillOpacity={0.55} stroke={WAX} strokeWidth={3} opacity={S.lin('9.36s', 10)} /> : null}
        {/* neat layers */}
        {LAYERS.map(([t, k], i) => {
          if (!S.on(k)) return null;
          const p = S.sp(k);
          const dash = i === 2 && afford;
          return <rect key={t} x={HX - 6} y={ly(i) - 30 * (1 - p)} width={HW + 12} height={62} rx={8} fill={dash ? 'none' : rgba(WAX, 0.14)} stroke={WAX} strokeWidth={4} strokeDasharray={dash ? '12 8' : undefined} opacity={Math.min(1, p * 1.5)} />;
        })}
        {empty > 0 ? <rect x={HX - 6} y={ly(3)} width={HW + 12} height={62} rx={8} fill="none" stroke={C.blue} strokeWidth={4} strokeDasharray="12 8" opacity={empty} /> : null}
        {S.on('36.32s') ? [1, 5].map(i => <Draw key={i} d={`M${HX + HW / 2},${ly(3) - 4} Q${(HX + HW + PATCH[i].x) / 2},${ly(3) - 260} ${PATCH[i].x},${PATCH[i].y + 30}`} p={S.ease('36.32s', 20)} c={C.blue} w={3} dash="10 10" />) : null}
        {/* the comb rows: one more cell each */}
        {S.on('19.68s') ? <g opacity={S.lin('19.68s', 12)}>
          <MiniRows x={1240} y={780} s={1.4} rows={[0, 1, 2]} labels n={[S.on('21.00s') ? 5 : 4, S.on('21.56s') ? 5 : 4, S.on('22.40s') ? 4 : 3, 4, 3]} wall={6} />
        </g> : null}
      </Svg>
      <Lb at="2.08s" x={PATCH[0].x - 80} y={PATCH[0].y + 60} s={28} c={C.text} out="4.08s">product goals</Lb>
      <Lb at="4.08s" x={1180} y={620} s={28} c={C.dim} wt={600} out="27.20s">product goals keep moving</Lb>
      <Lb at="9.36s" x={HX + HW + 30} y={BASE - 84} s={28} c={HONEY}>hacked together</Lb>
      <Lb at="11.92s" x={HX + HW + 30} y={ly(3) - 20} s={26} c={C.dim} wt={600} out="35.12s">infrastructure</Lb>
      {LAYERS.map(([t, k], i) => <Lb key={t} at={k} x={HX + HW + 30} y={ly(i) + 12} s={28} c={i === 2 && afford ? C.gold : C.text}>{t}{i === 2 && afford ? ': can we afford it?' : ''}</Lb>)}
      <Lb at="19.68s" x={1240} y={700} s={30} c={C.text}>development time</Lb>
      <Lb at="31.44s" x={1180} y={620} s={32} c={C.text}>get out your crystal ball</Lb>
      <Lb at="32.64s" x={PATCH[5].x - 40} y={PATCH[5].y + 60} s={26} c={C.gold}>likely</Lb>
      <Lb at="32.64s" x={PATCH[1].x - 40} y={PATCH[1].y + 60} s={26} c={C.gold}>likely</Lb>
      <Lb at="35.12s" x={HX + HW + 30} y={ly(3) + 12} s={28} c={C.blue}>room left where change is likely</Lb>
      <Illus x={520} y={975} t="illustration" at="2.08s" />
    </>
  );
};
