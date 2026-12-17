// Scenes for section 8: The chess robot (S8-1, S8-2, S8-3)
import React from 'react';
import {C, MONO, rgba, useS, In, H, Svg, Ring} from '../kit';
import {Illus} from '../fx';
import {Lb, Pill, Arm, Fig, Hand, lerp, clamp01, mix, txt, Draw} from '../motifs';

/** A chess-playing arm seen from above: base at (bx,by), reaching to (tx,ty) by p; grip 0..1. */
const TopArm: React.FC<{bx: number; by: number; tx: number; ty: number; p: number; grip?: number; c?: string; o?: number}> = ({bx, by, tx, ty, p, grip = 0, c = C.blue, o = 1}) => {
  const ex = lerp(bx, tx, p), ey = lerp(by + 40, ty, p);
  const mx = (bx + ex) / 2 + 70, my = (by + ey) / 2;
  const g = 16 - 10 * grip;
  return (
    <g opacity={o}>
      <circle cx={bx} cy={by} r={36} fill={rgba(c, 0.2)} stroke={c} strokeWidth={4} />
      <line x1={bx} y1={by} x2={mx} y2={my} stroke={c} strokeWidth={14} strokeLinecap="round" />
      <line x1={mx} y1={my} x2={ex} y2={ey} stroke={c} strokeWidth={11} strokeLinecap="round" />
      <circle cx={mx} cy={my} r={10} fill={C.bg} stroke={c} strokeWidth={4} />
      <line x1={ex - g} y1={ey - 6} x2={ex - g} y2={ey + 22} stroke={c} strokeWidth={6} strokeLinecap="round" />
      <line x1={ex + g} y1={ey - 6} x2={ex + g} y2={ey + 22} stroke={c} strokeWidth={6} strokeLinecap="round" />
    </g>
  );
};

// S8-1: a planned path lying exactly over what happened (pause ring)
export const F24: React.FC = () => {
  const S = useS();
  const BX = 430, BY = 350, SQ = 68; // board 8×8, top-left (520, 360)
  const tgt = {x: BX + 5.5 * SQ, y: BY + 5.5 * SQ};
  const reach = S.ease('3.92s', 24);
  const grab = S.ease('5.24s', 12);
  const plan = S.ease('8.48s', 26);
  const AB = {x: BX + 4 * SQ, y: BY - 70};
  return (
    <>
      <H color={C.red} at="0.30s">The chess robot</H>
      <Svg>
        <g opacity={S.ease('1.84s', 14)}>
          {Array.from({length: 64}, (_, k) => {
            const i = k % 8, j = Math.floor(k / 8);
            return <rect key={k} x={BX + i * SQ} y={BY + j * SQ} width={SQ} height={SQ} fill={(i + j) % 2 ? rgba(C.slate, 0.22) : rgba(C.slate, 0.06)} />;
          })}
          <rect x={BX} y={BY} width={8 * SQ} height={8 * SQ} fill="none" stroke={C.slate} strokeWidth={3} />
          <circle cx={tgt.x} cy={tgt.y} r={18} fill={rgba(C.text, 0.15)} stroke={C.text} strokeWidth={3} />
          {[[1.5, 1.5], [3.5, 0.5], [6.5, 1.5], [2.5, 6.5], [4.5, 7.5]].map(([i, j], k) => <circle key={k} cx={BX + i * SQ} cy={BY + j * SQ} r={16} fill={rgba(C.text, 0.12)} stroke={C.dim} strokeWidth={2.5} />)}
        </g>
        {/* the child's hand, reaching across from the near side */}
        {S.on('3.92s') ? <g opacity={S.ease('3.92s', 10)} transform={`translate(${tgt.x + 10},${lerp(BY + 8 * SQ + 160, tgt.y + 70, reach)}) rotate(-90)`}><Hand x={0} y={0} s={1.1} ext={10} /></g> : null}
        <g opacity={S.ease('1.84s', 14)}>
          <TopArm bx={AB.x} by={AB.y} tx={tgt.x} ty={tgt.y - 10} p={lerp(0.25, 1, grab)} grip={grab} />
        </g>
        {plan > 0 ? <Draw d={`M${AB.x},${AB.y} L${(AB.x + tgt.x) / 2 + 70},${(AB.y + tgt.y) / 2} L${tgt.x},${tgt.y - 10}`} p={plan} c={C.blue} w={3} len={900} /> : null}
        {plan > 0 ? <rect x={tgt.x - 34} y={tgt.y - 30} width={68} height={60} rx={8} fill="none" stroke={C.blue} strokeWidth={3} strokeDasharray="6 6" opacity={plan} /> : null}
      </Svg>
      <In at="6.00s" x={BX + 8 * SQ + 40} y={tgt.y - 30} from="pop"><Pill c={C.red} s={32}>finger broken · <span style={{fontFamily: MONO}}>2022</span></Pill></In>
      <Lb at="3.92s" x={BX - 330} y={BY + 8 * SQ - 10} w={300} s={28} c={C.slate} wt={600} right>seven-year-old opponent</Lb>
      <Lb at="8.48s" x={BX + 8 * SQ + 40} y={tgt.y + 60} s={30} c={C.blue}>it did what it was built to do</Lb>
      <Lb at="10.52s" x={1060} y={380} w={560} s={44} wt={800} c={C.text} wrap>Which assumption behind it was wrong?</Lb>
      <In at="19.71s" x={AB.x + 60} y={AB.y - 34} from="down"><Pill c={C.gold} s={32}>factory assumptions</Pill></In>
      <Ring x={1760} y={190} />
    </>
  );
};

// S8-2: a force gauge with a lift mark and a break mark
export const F25: React.FC = () => {
  const S = useS();
  const move = S.ease('14.36s', 26);
  const fence = S.ease('16.00s', 20);
  const AX = lerp(960, 680, move), AY = lerp(520, 520, move);
  const hand = S.ease('19.52s', 16);
  const turnN = S.on('21.40s', 20) ? (S.on('21.40s', 40) ? 3 : 2) : S.on('21.40s') ? 1 : 0;
  const g0 = 300, g1 = 1620, GY = 930;
  const swing = S.on('23.92s') && !S.on('32.64s') ? 0.45 + 0.4 * Math.sin((S.f - S.at('23.92s')) / 7) : 0.45;
  const settle = S.ease('32.64s', 20);
  const needle = lerp(swing, 0.06, settle);
  const leftDim = S.ease('s1', 16);
  return (
    <>
      <H color={C.gold} at="0.30s">Factory assumptions, living-room task</H>
      {/* the two columns */}
      <Lb at="0.32s" x={100} y={250} s={40} wt={800} c={C.gold}>factory</Lb>
      <Lb at="6.88s" x={1240} y={250} s={40} wt={800} c={C.text}>home</Lb>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - 0.65 * leftDim}}>
        <Svg>
          <g opacity={S.ease('0.32s', 12)}>
            <rect x={140} y={330} width={220} height={200} rx={10} fill="none" stroke={C.slate} strokeWidth={4} strokeDasharray="4 10" strokeLinecap="round" />
            <Arm x={250} y={490} s={1.3} />
            <Fig x={lerp(400, 470, S.ease('2.08s', 18))} y={460} s={1.1} />
          </g>
        </Svg>
        <Lb at="2.08s" x={100} y={570} s={30} c={C.text} wt={600}>people get out of the way</Lb>
        <Lb at="5.36s" x={100} y={620} s={30} c={C.text} wt={600}>must be precise</Lb>
      </div>
      <Svg>
        <g opacity={S.ease('6.88s', 12)}>
          <Arm x={1400} y={490} s={1.3} />
          <Fig x={1530} y={460} s={1.1} />
        </g>
      </Svg>
      <Lb at="8.24s" x={1240} y={570} s={30} c={C.text} wt={600} out="9.52s">people keep interacting</Lb>
      {['people get out of the way', 'must be precise'].map((t, i) => <Lb key={i} at="8.24s" d={4 + i * 4} x={1240} y={620 + i * 50} s={28} c={C.dim} wt={600} out="9.52s"><span style={{textDecoration: 'line-through'}}>{t}</span></Lb>)}
      <Lb at="9.52s" x={1240} y={570} s={30} c={C.text} wt={600}>few assumptions hold</Lb>
      {/* the chess arm, carried into the factory column */}
      <Svg>
        {S.on('s1') ? (
          <g opacity={S.ease('s1', 12)}>
            <Arm x={AX} y={AY} s={1.6} a1={-40} a2={60} />
            <rect x={AX - 60} y={AY + 36} width={120} height={40} fill={rgba(C.slate, 0.12)} stroke={C.slate} strokeWidth={2} />
          </g>
        ) : null}
        {fence > 0 ? <rect x={AX - 170} y={AY - 200} width={340} height={300} rx={12} fill="none" stroke={C.slate} strokeWidth={4} strokeDasharray="4 10" strokeLinecap="round" opacity={fence} /> : null}
        {hand > 0 ? <g opacity={hand}><Hand x={lerp(AX + 330, AX + 200, hand)} y={AY - 20} s={1} r={180} ext={8} /></g> : null}
      </Svg>
      {S.on('14.36s') ? <div style={{position: 'absolute', left: lerp(860, AX - 160, move), top: AY - 270, opacity: S.ease('14.36s', 8)}}><Pill c={C.gold} s={28}>factory assumptions</Pill></div> : null}
      <Lb at="16.00s" x={AX - 160} y={AY + 112} s={26} c={C.slate} wt={600}>separation</Lb>
      <In at="17.88s" x={1240} y={720} from="right"><div style={{borderRadius: 12, border: `3px solid ${C.gold}`, background: rgba(C.gold, 0.1), padding: '10px 20px', ...txt(32, 700, C.gold)}}>task: chess with a child</div></In>
      {turnN > 0 ? <div style={{position: 'absolute', left: AX + 190, top: AY + 60, ...txt(30, 700, C.slate)}}>turn {[1, 2, 3].slice(0, turnN).join(', ')}</div> : null}
      {/* the force gauge */}
      {S.on('23.92s') ? (
        <>
          <Svg>
            <g opacity={S.ease('23.92s', 12)}>
              <line x1={g0} y1={GY} x2={g1} y2={GY} stroke={C.line} strokeWidth={10} strokeLinecap="round" />
              {S.on('27.52s') ? <line x1={g0 + 0.06 * (g1 - g0)} y1={GY - 30} x2={g0 + 0.06 * (g1 - g0)} y2={GY + 30} stroke={C.teal} strokeWidth={6} opacity={S.ease('27.52s', 10)} /> : null}
              {S.on('30.48s') ? <line x1={g0 + 0.85 * (g1 - g0)} y1={GY - 30} x2={g0 + 0.85 * (g1 - g0)} y2={GY + 30} stroke={C.red} strokeWidth={6} opacity={S.ease('30.48s', 10)} /> : null}
              <path d={`M${g0 + needle * (g1 - g0)},${GY - 14} l-14,-28 l28,0 Z`} fill={settle > 0.5 ? C.teal : C.red} />
            </g>
          </Svg>
          <Lb at="23.92s" x={100} y={GY - 20} s={28} c={C.text} wt={600}>force</Lb>
          <Lb at="27.52s" x={g0 - 20} y={GY + 30} s={28} c={C.teal}>lift a chess piece</Lb>
          <Lb at="30.48s" x={g0 + 0.85 * (g1 - g0) - 120} y={GY + 30} s={28} c={C.red}>break a finger</Lb>
          <Lb at="23.92s" x={1240} y={GY - 110} s={28} c={C.red} out="32.64s">imprecise</Lb>
          <Lb at="32.64s" x={g0 + 260} y={GY - 100} s={28} c={C.teal}>a precise robot</Lb>
        </>
      ) : null}
    </>
  );
};

// S8-3: four balance beams of function and safety
const BEAMS: {t: string; k: string}[] = [{t: 'entertainment', k: 's1'}, {t: 'delivery', k: 's2'}, {t: 'military', k: 's3'}, {t: 'farms and factories', k: 's4'}];
export const F26: React.FC = () => {
  const S = useS();
  const PX = 1000, L = 280;
  const ang = [
    16 * S.ease('4.08s', 18),
    0,
    -12 * S.ease('12.48s', 18) + 9 * Math.sin(Math.PI * S.ease('15.52s', 30)),
    -10 * S.ease('23.00s', 18),
  ];
  const full = S.ease('10.12s', 16);
  const lit = S.ease('6.36s', 12);
  const wt = [0, 0, Math.sin(Math.PI * S.ease('15.52s', 30)), 1 - S.ease('23.00s', 20)];
  return (
    <>
      <H color={C.teal} at="0.30s">What each domain prizes</H>
      {BEAMS.map((b, i) => {
        const y = 330 + i * 170;
        const a = ang[i] * Math.PI / 180;
        const lx = PX - L * Math.cos(a), ly = y - L * Math.sin(a), rx = PX + L * Math.cos(a), ry = y + L * Math.sin(a);
        const o = S.ease('1.84s', 14, i * 3);
        const on = S.on(b.k);
        const fillP = i === 1 ? full : 0;
        return (
          <React.Fragment key={i}>
            <Svg>
              <g opacity={o * (on ? 1 : 0.55)}>
                <path d={`M${PX - 24},${y + 70} L${PX},${y} L${PX + 24},${y + 70} Z`} fill={rgba(C.slate, 0.15)} stroke={C.slate} strokeWidth={3} />
                <line x1={lx} y1={ly} x2={rx} y2={ry} stroke={i === 1 ? mix(C.slate, C.text, lit) : C.slate} strokeWidth={6} strokeLinecap="round" />
                {[[lx, ly, C.blue], [rx, ry, C.teal]].map(([x, yy, c], j) => (
                  <g key={j}>
                    <line x1={x as number} y1={yy as number} x2={x as number} y2={(yy as number) + 30} stroke={c as string} strokeWidth={3} />
                    <path d={`M${(x as number) - 80},${(yy as number) + 30} L${(x as number) + 80},${(yy as number) + 30} Q${x},${(yy as number) + 80} ${(x as number) - 80},${(yy as number) + 30} Z`} fill={rgba(c as string, 0.15 + 0.4 * fillP)} stroke={c as string} strokeWidth={3} />
                  </g>
                ))}
                {wt[i] > 0 ? <rect x={rx - 22} y={ry + 6 - 30 * (1 - wt[i])} width={44} height={26} rx={4} fill={rgba(C.slate, 0.4)} stroke={C.slate} strokeWidth={2} opacity={wt[i]} /> : null}
              </g>
            </Svg>
            <Lb at="1.84s" d={i * 3} x={100} y={y + 10} s={34} c={on ? C.text : C.dim}>{b.t}</Lb>
            <div style={{position: 'absolute', left: lx - 300, top: ly + 30, width: 200, textAlign: 'right', opacity: o, ...txt(26, 700, C.blue)}}>{i === 3 && S.on('19.28s') ? 'precision' : 'function'}</div>
            <div style={{position: 'absolute', left: rx + 96, top: ry + 30, width: 160, opacity: o, ...txt(26, 700, C.teal)}}>safety</div>
          </React.Fragment>
        );
      })}
      <Lb at="4.08s" x={1500} y={300} s={30} c={C.teal}>safety: paramount</Lb>
      <Lb at="10.12s" x={1500} y={470} s={30} c={C.text}>both essential</Lb>
      <Lb at="12.48s" x={1500} y={630} s={30} c={C.blue}>function: critical</Lb>
      <Lb at="15.52s" x={1500} y={672} s={26} c={C.dim} wt={600}>safety depends on the situation</Lb>
      {/* the weight becomes a fence round a field */}
      <Svg>
        {S.on('23.00s') ? (
          <g opacity={S.ease('23.00s', 16)}>
            <rect x={1500} y={800} width={320} height={120} fill={rgba(C.green, 0.06)} />
            <rect x={1500} y={800} width={320} height={120} fill="none" stroke={C.slate} strokeWidth={4} strokeDasharray="4 10" strokeLinecap="round" />
          </g>
        ) : null}
      </Svg>
      <Lb at="23.00s" x={1500} y={930} s={28} c={C.text} wt={600}>managed by the environment</Lb>
    </>
  );
};
