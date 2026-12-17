// Scenes for section 2: How it's done today
import React from 'react';
import {lensBlur} from '@remotion/effects/lens-blur';
import {C, FONT, MONO, rgba, useS, In, H, Svg, Arrow, Chip} from '../kit';
import {Fx, Illus} from '../fx';
import {Cap, Lbl, Sheet, RoverTop, CheckRing, GoldLine, txt, lerp, clamp01, mix, smooth} from '../motifs';

// ---------------------------------------------------------------- F07 · Formal specification
export const F07: React.FC = () => {
  const S = useS();
  const SX = 200, SY = 330, SW = 900, SH = 610;
  const blue = S.on('30.80s') ? S.lin('30.80s', 12) : 0;
  const lines: {k: string; t: string; ind?: boolean; head?: boolean}[] = [
    {k: 's1', t: 'must be able to:', head: true},
    {k: '13.76s', t: 'stop', ind: true}, {k: '14.80s', t: 'turn left', ind: true}, {k: '15.52s', t: 'turn right', ind: true},
    {k: '16.16s', t: 'back up', ind: true}, {k: '17.40s', t: "move forward (when nothing's in the way)", ind: true},
    {k: '20.88s', t: 'must choose the motion based on the obstacle', head: true},
    {k: '24.08s', t: 'if … then …', ind: true}, {k: '24.08s', t: 'if … then …', ind: true}, {k: '24.08s', t: 'if … then …', ind: true},
  ];
  const slot = 'M900,880 L800,880 L760,840 L680,840 L640,880 L540,880';
  const tokIn = S.on('31.68s') ? S.ease('31.68s', 26) : 0;
  const fit = S.on('32.64s') ? S.ease('32.64s', 20) : 0;
  const lineP = S.on('34.72s') ? S.ease('34.72s', 14) : 0;
  const blurR = S.on('35.20s') ? 18 * smooth(clamp01((S.f - S.at('35.20s')) / (S.at('38.40s') - S.at('35.20s')))) : 0;
  const LX = 650;
  return (
    <>
      <H color={C.slate} at="4.08s">Formal specification</H>
      <In at="5.08s" x={100} y={232} w={1700} from="fade">
        <div style={{display: 'flex', gap: 14}}>
          {['set-based models', 'Event-B', 'FORMS'].map((t, i) => <Chip key={i} color={C.slate} size={28}>{t}</Chip>)}
          {S.on('6.24s') ? <Chip color={C.slate} size={28} style={{opacity: S.lin('6.24s', 8)}}>temporal logic</Chip> : null}
        </div>
      </In>
      {/* the line, behind the stencil (lensBlur from "marking", full by "line.") */}
      {lineP > 0 ? (
        <Fx x={LX - 360} y={300} w={720} h={740} effects={blurR > 0.05 ? [lensBlur({radius: Math.max(0, blurR), samples: 128})] : []}>
          <svg width={720} height={740} style={{position: 'absolute', left: 0, top: 0, opacity: lineP}}>
            <GoldLine x={360} y1={10} y2={720} labels={1} ly={690} ls={34} />
          </svg>
        </Fx>
      ) : null}
      {S.on('s1') ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('s1', 10)}}>
          <Sheet x={SX} y={SY} w={SW} h={SH} c={mix(C.violet, C.blue, blue)} bg={C.panel2}>
            <div style={{position: 'absolute', left: 36, top: 30}}>
              {lines.map((l, i) => S.on(l.k, l.k === '24.08s' ? (i - 7) * 6 : 0) ? (
                <div key={i} style={{...txt(l.head ? 32 : 30, l.head ? 800 : 500, l.head ? mix(C.violet, C.blue, blue) : C.text, !l.head), marginLeft: l.ind ? 36 : 0, marginTop: l.head && i ? 18 : 6, height: 40, opacity: S.lin(l.k, 8, l.k === '24.08s' ? (i - 7) * 6 : 0)}}>
                  {l.ind ? <span style={{color: mix(C.violet, C.blue, blue)}}>· </span> : null}{l.t}
                </div>
              ) : null)}
            </div>
          </Sheet>
        </div>
      ) : null}
      {S.on('s1') ? <Illus x={SX + SW - 120} y={SY - 44} t="sketch" at="s1" /> : null}
      {/* the stencil: one route-shaped cut-out; three candidate designs */}
      {blue > 0 ? (
        <Svg>
          <path d={slot} fill="none" stroke={C.bg} strokeWidth={44} strokeLinejoin="round" opacity={blue} />
          <path d={slot} fill="none" stroke={rgba(C.blue, 0.8)} strokeWidth={3} strokeDasharray="8 6" opacity={blue} transform="translate(0,-22)" />
          <path d={slot} fill="none" stroke={rgba(C.blue, 0.8)} strokeWidth={3} strokeDasharray="8 6" opacity={blue} transform="translate(0,22)" />
          {tokIn > 0 ? (
            <g>
              <g transform={`translate(${lerp(800, 230, tokIn) + (fit > 0 ? -230 * fit : 0)},0)`}>
                <path d={slot} fill="none" stroke={C.blue} strokeWidth={30} strokeLinejoin="round" strokeLinecap="round" />
              </g>
              <g transform={`translate(${lerp(1700, 1140, tokIn)},640)`}>
                <path d="M0,0 C60,-60 120,60 180,0 S300,-60 340,0" fill="none" stroke={S.on('32.64s') ? C.red : C.blue} strokeWidth={30} strokeLinecap="round" />
              </g>
              <g transform={`translate(${lerp(1700, 1140, tokIn)},760)`}>
                <path d="M0,0 L120,0 C200,0 200,-70 140,-70 C80,-70 90,0 200,0 L320,0" fill="none" stroke={S.on('32.64s') ? C.red : C.blue} strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" />
              </g>
            </g>
          ) : null}
        </Svg>
      ) : null}
      <Lbl at="31.68s" x={1500} y={540} s={26} c={C.dim}>candidate designs</Lbl>
      <Lbl at="32.64s" d={6} x={1520} y={680} s={30} c={C.red} italic>not acceptable</Lbl>
      <Lbl at="32.64s" d={6} x={1520} y={800} s={30} c={C.red} italic>not acceptable</Lbl>
      <Lbl at="30.80s" x={1150} y={330} s={34} c={C.blue} w={700} italic>that isn't just the goal:<br />it's a design</Lbl>
      {S.on('31.68s') ? <Illus x={1500} y={480} at="31.68s" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- F08 · Proofs, and their blind spot
export const F08: React.FC = () => {
  const S = useS();
  const s1o = S.on('17.28s') ? 1 - S.lin('17.28s', 12) : 1;
  const MX = 140, MY = 300, MW = 520, LH = 52;
  const gapOpen = S.on('5.52s') ? S.ease('5.52s', 14) : 0;
  const lineY = (i: number) => MY + 50 + i * LH + (i >= 4 ? 36 * gapOpen : 0);
  const comb = S.on('3.20s') ? S.ease('3.20s', 22) : 0;
  const clash = S.on('4.00s') ? S.lin('4.00s', 8) : 0;
  // strata and the neatline
  const strat = S.on('17.28s') ? S.sp('17.28s', 6) : 0;
  const cen = S.on('s3') ? smooth(S.lin('s3', 20)) : 0;
  const stX = lerp(140, 620, cen), stY = lerp(330, 360, cen), stW = 520;
  const neat = S.on('s3') ? S.ease('s3', 26, 12) : 0;
  const NX = 540, NY = 290, NW = 800, NH = 470;
  const sweep = S.on('29.92s') ? S.ease('29.92s', 36) : -1;
  const cone = S.on('32.48s') ? S.ease('32.48s', 16) : 0;
  const flick = S.on('36.08s') ? 0.35 + 0.65 * Math.abs(Math.sin((S.f - S.at('36.08s')) / 3)) * (S.on('36.08s', 30) ? 0 : 1) + (S.on('36.08s', 30) ? 0.5 : 0) : 1;
  return (
    <>
      <H color={C.slate} at={0}>Proofs, and their blind spot</H>
      {S.on('s1') && s1o > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: S.lin('s1', 10) * s1o}}>
          <Sheet x={MX} y={MY} w={MW} h={480} c={C.violet} />
          <Svg>
            {Array.from({length: 7}, (_, i) => {
              const red = (i === 1 || i === 2) ? clash : 0;
              return <rect key={i} x={MX + 40} y={lineY(i)} width={[380, 300, 340, 260, 360, 300, 220][i]} height={14} rx={7} fill={mix(rgba(C.violet, 0.6), C.red, red)} />;
            })}
            {gapOpen > 0 ? <text x={MX + 60} y={lineY(3) + 54} fill={C.gold} fontFamily={FONT} fontWeight={800} fontSize={40} opacity={gapOpen}>+</text> : null}
            {/* the comb */}
            {comb > 0 ? (
              <g opacity={comb}>
                <rect x={MX + MW + 20} y={MY + 20} width={16} height={430 * comb} rx={6} fill={C.teal} />
                {Array.from({length: 7}, (_, i) => lineY(i) < MY + 20 + 430 * comb ? <rect key={i} x={MX + MW - 110} y={lineY(i) + 2} width={130} height={8} rx={4} fill={rgba(C.teal, 0.85)} /> : null)}
              </g>
            ) : null}
            {S.on('9.36s') ? <path d={`M${MX - 20},${lineY(0)} L${MX - 40},${lineY(0)} L${MX - 40},${lineY(6) + 14} L${MX - 20},${lineY(6) + 14}`} fill="none" stroke={C.teal} strokeWidth={5} opacity={S.lin('9.36s', 10)} /> : null}
          </Svg>
          <In at="3.20s" x={MX + MW + 60} y={MY} from="left"><Chip color={C.teal} size={30}>SMT solvers</Chip></In>
          <Lbl at="4.00s" x={MX + MW + 60} y={MY + 90} s={32} c={C.red}>contradictions</Lbl>
          <Lbl at="5.52s" x={MX + MW + 60} y={MY + 160} s={32} c={C.gold}>missing requirements</Lbl>
          <Lbl at="9.36s" x={MX + MW + 60} y={MY + 230} s={32} c={C.teal}>coverage · consistency</Lbl>
          {S.on('12.16s') ? (
            <div style={{position: 'absolute', left: MX + MW + 60, top: MY + 300, display: 'flex', alignItems: 'center', gap: 18, opacity: S.lin('12.16s', 10)}}>
              <svg width={70} height={60}><circle cx={35} cy={30} r={20} fill="none" stroke={C.teal} strokeWidth={5} /><path d="M50,18 l8,-8 l2,14 z" fill={C.teal} /><line x1={8} y1={54} x2={62} y2={6} stroke={C.red} strokeWidth={6} /></svg>
              <span style={txt(32, 600, C.teal)}>no endless loops</span>
            </div>
          ) : null}
          <Illus x={MX} y={MY + 500} t="sketch" at="s1" />
        </div>
      ) : null}
      {/* strata */}
      {strat > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: Math.min(1, strat * 1.6)}}>
          <div style={{position: 'absolute', left: stX, top: stY, width: stW, height: 150, borderRadius: 10, background: rgba(C.blue, 0.16), border: `2.5px solid ${C.blue}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(36, 700, C.text)}}>path planner</div>
          <div style={{position: 'absolute', left: stX, top: stY + 200, width: stW, height: 150, borderRadius: 10, background: rgba(C.slate, 0.12), border: `2.5px solid ${C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(36, 700, C.text)}}>{S.on('20.80s') ? <span style={{opacity: S.lin('20.80s', 8)}}>obstacle avoidance</span> : ''}</div>
          <Svg>
            {S.on('22.32s') ? <Arrow x1={stX + stW - 80} y1={stY + 152} x2={stX + stW - 80} y2={stY + 196} at="22.32s" color={C.gold} w={5} dash /> : null}
          </Svg>
          <Lbl at="22.32s" x={stX + stW - 40} y={stY + 154} s={28} c={C.gold}>safety?</Lbl>
          <Lbl at="22.32s" d={8} x={stX} y={stY + 380} s={30} c={C.dim} italic out="s3">assumed, not shown</Lbl>
          {cen < 0.5 ? <Illus x={stX} y={stY - 46} at="17.28s" /> : null}
        </div>
      ) : null}
      {neat > 0 ? (
        <Svg>
          <rect x={NX} y={NY} width={NW} height={NH} fill="none" stroke={C.dim} strokeWidth={4} pathLength={1} strokeDasharray={`${neat} 1`} />
          <text x={NX + 16} y={NY - 14} fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={26} opacity={neat}>the model</text>
          {/* the crack, outside the neatline */}
          {S.on('25.00s') ? (
            <g opacity={S.lin('25.00s', 10)}>
              <path d="M1500,800 l30,30 l-20,22 l36,34 l-14,30 l28,26" fill="none" stroke={C.red} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray={`${S.ease('25.00s', 16)} 1`} />
            </g>
          ) : null}
          {sweep >= 0 && sweep < 1 ? (
            <g opacity={Math.sin(Math.PI * sweep)}>
              <rect x={NX + 30 + sweep * (NW - 80)} y={NY + 20} width={16} height={NH - 40} rx={6} fill={C.teal} />
            </g>
          ) : null}
          {cone > 0 ? (
            <g opacity={cone * flick}>
              <path d={`M1210,600 L${NX + NW},540 L${NX + NW},660 Z`} fill={rgba(C.amber, 0.25)} stroke={rgba(C.amber, 0.6)} strokeWidth={2} />
            </g>
          ) : null}
          {cone > 0 ? <RoverTop x={1180} y={600} s={0.9} o={cone} /> : null}
          {S.on('32.48s') ? (
            <g opacity={S.lin('32.48s', 10, 10)} transform={`translate(${NX + NW},${560 - 50 * S.ease('32.48s', 14, 10)})`}>
              <line x1={0} y1={0} x2={0} y2={-60} stroke={C.amber} strokeWidth={4} />
              <path d="M0,-60 L44,-48 L0,-36 Z" fill={C.amber} />
            </g>
          ) : null}
        </Svg>
      ) : null}
      <Lbl at="25.00s" x={1440} y={960} s={28} c={C.red}>a flaw in the environment</Lbl>
      {S.on('25.00s') ? <Illus x={1600} y={790} at="25.00s" /> : null}
      <Lbl at="32.48s" d={10} x={NX + NW + 60} y={400} s={30} c={C.amber} italic>the world isn't as assumed</Lbl>
      <Lbl at="36.08s" x={NX + NW + 60} y={640} s={30} c={C.amber} italic>only if it can tell</Lbl>
      {S.on('39.20s') ? (
        <div style={{position: 'absolute', left: 140, top: 800, opacity: S.lin('39.20s', 10), padding: '14px 24px', borderRadius: 10, border: `2px solid ${rgba(C.teal, 0.6)}`, background: rgba(C.teal, 0.08)}}>
          {['test', 'test', 'test'].map((t, i) => <div key={i} style={{...txt(28, 600, C.teal, true)}}>{t} {i + 1}{i === 2 ? <span style={{color: C.gold, fontFamily: FONT, fontWeight: 800}}>  ?</span> : ' ✓'}</div>)}
        </div>
      ) : null}
      <Lbl at="39.20s" d={6} x={420} y={860} s={30} c={C.teal} italic>the right tests?</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- F09 · Goals and policies
export const F09: React.FC = () => {
  const S = useS();
  const BX = 600, BY = 300, BW = 840, BH = 560;
  const goalO = [{k: '6.40s', t: 'goals'}, {k: '7.52s', t: 'how to compose them'}, {k: '8.80s', t: 'adaptation mechanisms'}, {k: '11.80s', t: 'which mechanisms exist'}];
  const stack = S.on('s2') ? smooth(S.lin('s2', 18)) : 0;
  const stack2 = S.on('s3') ? smooth(S.lin('s3', 18)) : 0;
  const wire = S.on('35.12s') ? S.ease('35.12s', 60) : 0;
  const reach = S.on('38.36s') ? S.ease('38.36s', 24) : 0;
  const relabel = S.on('40.40s') ? S.lin('40.40s', 10) : 0;
  const boxes = [[680, 420], [900, 380], [1120, 470], [1320, 400], [760, 640], [1000, 720], [1260, 680]];
  const wires = [[0, 1], [1, 2], [2, 3], [0, 4], [4, 5], [5, 6], [2, 5], [3, 6]];
  const pins = [{x: 760, y: 470, w: 120}, {x: 1060, y: 640, w: 70}, {x: 1220, y: 430, w: 150}];
  const overlay = (k: string, i: number, t: string, x0: number, y0: number, w0: number, h0: number, s: number) => {
    if (!S.on(k)) return null;
    const dr = S.sp(k, 0, {damping: 18});
    const x = lerp(x0, BX + 8 + i * 10, s), w = lerp(w0, 26, s);
    return (
      <div key={t} style={{position: 'absolute', left: x, top: y0 - (1 - dr) * 80, width: w, height: h0, opacity: Math.min(1, dr * 1.6), borderRadius: 8, background: rgba('#dfe6ff', 0.07), border: `2px solid ${rgba('#dfe6ff', 0.45)}`}} />
    );
  };
  return (
    <>
      <H color={C.violet} at={0}>Goals and policies</H>
      {S.on('s1') ? (
        <div style={{position: 'absolute', inset: 0, opacity: S.lin('s1', 10)}}>
          <Sheet x={BX} y={BY} w={BW} h={BH} c={C.violet} bg={rgba(C.violet, 0.1)} />
          <div style={{position: 'absolute', left: BX + 90, top: BY + 24, ...txt(34, 800, C.violet)}}>
            requirements{relabel > 0 ? <span style={{color: C.blue, opacity: relabel}}> + design</span> : null}
          </div>
          {/* design ink: wiring drawn on the base sheet itself (under the overlays) */}
          {wire > 0 ? (
            <Svg>
              {wires.map(([a, b], i) => {
                const p = clamp01(wire * wires.length - i);
                const [x1, y1] = boxes[a], [x2, y2] = boxes[b];
                return p > 0 ? <line key={i} x1={x1} y1={y1} x2={lerp(x1, x2, p)} y2={lerp(y1, y2, p)} stroke={C.blue} strokeWidth={4} /> : null;
              })}
              {boxes.map(([x, y], i) => wire * boxes.length > i ? <rect key={i} x={x - 32} y={y - 22} width={64} height={44} rx={8} fill={C.panel2} stroke={C.blue} strokeWidth={3.5} /> : null)}
              {reach > 0 ? <path d={`M${BX + 20},${BY + 520} L${BX + 20 + 790 * reach},${BY + 520}`} stroke={C.blue} strokeWidth={4} /> : null}
              {reach > 0 ? [0, 1, 2, 3].map(i => <line key={i} x1={BX + 18 + i * 10} y1={BY + 40} x2={BX + 18 + i * 10} y2={BY + 40 + 480 * reach} stroke={rgba(C.blue, 0.8)} strokeWidth={3} />) : null}
            </Svg>
          ) : null}
          {goalO.map((g, i) => overlay(g.k, i, g.t, BX + 40 + i * 22, BY + 90 + i * 22, BW - 120, BH - 140, stack))}
          {goalO.map((g, i) => <Lbl key={i} at={g.k} x={BX - 30} y={BY + 100 + i * 70} s={28} c={C.text} anchor="r" o={1 - stack}>{g.t}</Lbl>)}
          {/* policy overlay */}
          {overlay('14.40s', 4, 'policy', BX + 50, BY + 90, BW - 100, BH - 140, stack2)}
          {S.on('14.40s') && stack2 < 1 ? (
            <div style={{position: 'absolute', inset: 0, opacity: 1 - stack2}}>
              <Svg>
                {pins.map((p, i) => (
                  <g key={i} opacity={S.lin('14.40s', 10, 6 + i * 6)}>
                    <circle cx={p.x} cy={p.y} r={14} fill={C.violet} stroke={C.bg} strokeWidth={3} />
                    <text x={p.x + 26} y={p.y + 10} fill={C.text} fontFamily={FONT} fontWeight={700} fontSize={28}>rule</text>
                    {S.on('16.24s') ? <rect x={p.x + 26} y={p.y + 24} width={p.w * S.ease('16.24s', 14, i * 4)} height={12} rx={6} fill={C.teal} /> : null}
                  </g>
                ))}
              </Svg>
            </div>
          ) : null}
          {/* planning and control, apart */}
          {[{k: '25.20s', t: 'planning', x: BX + 90, y: BY + 110}, {k: '26.56s', t: 'control', x: BX + 470, y: BY + 300}].map(o => S.on(o.k) ? (
            <div key={o.t} style={{position: 'absolute', left: o.x, top: o.y - (1 - S.sp(o.k, 0, {damping: 18})) * 60, width: 320, height: 180, borderRadius: 8, background: rgba('#dfe6ff', 0.07), border: `2px solid ${rgba('#dfe6ff', 0.5)}`, opacity: S.lin(o.k, 8), display: 'flex', alignItems: 'flex-start', padding: 16, boxSizing: 'border-box', ...txt(32, 700, C.text)}}>{o.t}</div>
          ) : null)}
        </div>
      ) : null}
      {S.on('s1') ? <Illus x={BX + BW - 200} y={BY - 46} at="s1" /> : null}
      <In at="s1" x={BX} y={226} from="fade" out="s2"><Chip color={C.violet} size={28}>goal-based requirements engineering</Chip></In>
      <In at="s2" x={BX} y={226} from="fade" out="s3"><Chip color={C.violet} size={28}>policy-based (e.g. KnowLang)</Chip></In>
      <In at="s3" x={BX} y={226} from="fade"><Chip color={C.slate} size={28}>space missions</Chip></In>
      {/* the timeline */}
      {S.on('20.88s') ? (
        <Svg>
          <line x1={BX} y1={950} x2={BX + BW} y2={950} stroke={C.dim} strokeWidth={4} opacity={S.lin('20.88s', 10)} />
          <circle cx={BX} cy={950} r={10} fill={C.slate} />
          {S.on('23.28s') ? <circle cx={BX + BW} cy={950} r={10} fill={C.slate} /> : null}
          {S.on('30.56s') ? <path d={`M${BX + BW / 2 - 16},950 l10,12 l22,-26`} fill="none" stroke={C.teal} strokeWidth={6} strokeLinecap="round" opacity={S.lin('30.56s', 8)} /> : null}
        </Svg>
      ) : null}
      <Lbl at="20.88s" x={BX} y={968} s={28} c={C.slate} anchor="c">Remote Agent</Lbl>
      <Lbl at="23.28s" x={BX + BW} y={968} s={28} c={C.slate} anchor="c">Mars rovers</Lbl>
      <Lbl at="30.56s" x={BX + BW / 2} y={898} s={26} c={C.teal} anchor="c">tested in the field</Lbl>
      <Lbl at="35.12s" x={BX + BW + 30} y={480} s={30} w={600} c={C.blue} italic>how the behaviors<br />fit together</Lbl>
    </>
  );
};
