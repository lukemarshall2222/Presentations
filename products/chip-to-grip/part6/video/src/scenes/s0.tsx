// Scenes for section 0: Cold open (S0-1, S0-2)
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, Svg, Arrow} from '../kit';
import {Illus} from '../fx';
import {PAPER, LIL, lerp, clamp01, mix, txt, Lbl, UpperArm, ProHand, Cup, Motor, Chip8, along, polyD, DrawLine, emgPath, burst, RoverSide, chain, ChainDraw, StopTags, STOPS} from '../motifs';

type P = [number, number];

// ---------------------------------------------------------------- S0-1 A hand you think closed
export const F01: React.FC = () => {
  const S = useS();
  const AX = 100, AY = 450, AL = 660, AT = 150;
  const E1: P = [420, 352], E2: P = [510, 349];
  const BOX: P = [1000, 280];
  const HX = 1290, HY = 450;
  const WRIST: P = [1238, 450];
  const wire1: P[] = [[465, 336], [465, 170], [BOX[0] - 90, 170], [BOX[0] - 90, BOX[1]], [BOX[0] - 62, BOX[1]]];
  const wire2: P[] = [[BOX[0] + 62, BOX[1]], [1170, BOX[1]], [1170, HY], [WRIST[0] - 30, HY]];
  const arm = S.sp('0.00s');
  const hand = S.lin('0.48s', 14);
  // the twitch that leads the move (illustration)
  const stripO = S.on('s1') ? S.lin('s1', 12) * (1 - S.lin('s3', 12)) : 0;
  const TX0 = 420, TX1 = 1200, RY1 = 660, RY2 = 790;
  const onE = 0.18, onM = 0.47; // onsets as fractions of the strip
  const pE = S.on('5.92s') ? S.ease('5.92s', 40) : 0;
  const pM = S.on('8.16s') ? S.ease('8.16s', 40) : 0;
  const elecD = emgPath(TX0, RY1, TX1 - TX0, 46, burst(onE, 0.62), 'f01', 220, lerp(onE, 1, pE) * (pE > 0 ? 1 : onE), 0.02);
  const mvY = (u: number) => RY2 + 30 - 70 * clamp01((u - onM) / 0.3) ** 1.2;
  const mvPts: P[] = Array.from({length: 60}, (_, i) => { const u = i / 59; return [TX0 + u * (TX1 - TX0), mvY(u)] as P; });
  const mvCut = pM > 0 ? lerp(onM, 1, pM) : (S.on('s1') ? onM : 0);
  // the pulse
  const p1 = S.on('s2') ? S.lin('s2', 10) : 0;
  const lit = S.on('s2', 10) ? 1 : 0;
  const tick = S.on('12.68s') ? S.ease('12.68s', 10) : 0;
  const p2 = S.on('14.60s') ? S.ease('14.60s', 18) : 0;
  const close = S.on('16.56s') ? S.ease('16.56s', Math.round((17.60 - 16.56) * 30)) : 0;
  const cupO = S.on('15.20s') ? S.lin('15.20s', 12) : 0;
  // the parts tray
  const tray = S.on('s3') ? S.sp('s3', 0, {damping: 18}) : 0;
  const TY = 820, TW = 340, TXs = [250, 620, 990, 1360];
  const fly = (k: string) => (S.on(k) ? S.ease(k, 20) : 0);
  const fE = fly('23.04s'), fB = fly('24.16s'), fM = fly('25.12s'), fF = fly('25.92s');
  const tipPts = chain([HX + 120 * 1.35, HY - 58 * 1.35], -4, [62 * 1.35, 50 * 1.35, 40 * 1.35], [0, 62, 58]).pts;
  const tip = tipPts[3];
  const fb: P[] = [[tip[0] + 10, tip[1] + 20], [tip[0] + 60, tip[1] + 20], [tip[0] + 60, BOX[1] + 90], [BOX[0] + 20, BOX[1] + 90], [BOX[0] + 20, BOX[1] + 52]];
  const fbP = S.on('25.92s') ? S.ease('25.92s', 14) : 0;
  const ghost = (f: number) => 1 - 0.55 * clamp01(f * 2);
  const slot = (i: number): P => [TXs[i] + TW / 2, TY + 52];
  const lerpP = (a: P, b: P, t: number): P => [lerp(a[0], b[0], t), lerp(a[1], b[1], t) - Math.sin(Math.PI * t) * 60];
  return (
    <>
      <Svg>
        {/* wire and box */}
        <g opacity={hand}>
          <path d={polyD(wire1)} fill="none" stroke={rgba(C.blue, 0.55)} strokeWidth={4} />
          <path d={polyD(wire2)} fill="none" stroke={rgba(C.blue, 0.55)} strokeWidth={4} />
          <g opacity={ghost(fB)}>
            <rect x={BOX[0] - 62} y={BOX[1] - 46} width={124} height={92} rx={14} fill={rgba(C.blue, 0.18 + 0.4 * lit)} stroke={C.blue} strokeWidth={4} />
            {tick > 0 ? <path d={`M${BOX[0] - 20},${BOX[1] + 2} l14,16 l28,-34`} fill="none" stroke={C.text} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" opacity={tick} /> : null}
          </g>
          <text x={BOX[0] - 50} y={BOX[1] - 62} textAnchor="start" fill={C.blue} stroke={C.bg} strokeWidth={8} paintOrder="stroke" fontFamily={FONT} fontWeight={700} fontSize={26} opacity={ghost(fB)}>a small computer</text>
        </g>
        {/* arm */}
        <g transform={`translate(${(1 - arm) * -260},0)`} opacity={Math.min(1, arm * 1.4)}>
          <UpperArm x={AX} y={AY} l={AL} t={AT} />
          <text x={AX + 20} y={AY + AT / 2 + 44} fill={C.dim} fontFamily={FONT} fontWeight={600} fontSize={26}>upper arm</text>
        </g>
        {S.on('10.32s') ? [E1, E2].map((e, i) => <circle key={i} cx={e[0]} cy={e[1]} r={14} fill={C.amber} opacity={S.lin('10.32s', 8, i * 3) * ghost(fE)} />) : null}
        {/* hand, motor, cup */}
        <g opacity={hand}>
          <Cup x={HX + 262} y={HY + 96} w={128} h={190} o={cupO} />
          <ProHand x={HX} y={HY} close={close} s={1.35} />
          <g opacity={ghost(fM)}><Motor x={WRIST[0]} y={WRIST[1]} s={0.9} spin={close * 400} /></g>
          <text x={HX + 10} y={HY + 160} fill={C.violet} fontFamily={FONT} fontWeight={600} fontSize={26}>artificial hand</text>
        </g>
        {/* the pulse */}
        {p1 > 0 && p1 < 1 ? (() => { const q = along([[E1[0] + 40, E1[1]], ...wire1.slice(1)], p1); return <circle cx={q[0]} cy={q[1]} r={13} fill={C.amber} />; })() : null}
        {p2 > 0 && p2 < 1 ? (() => { const q = along(wire2, p2); return <circle cx={q[0]} cy={q[1]} r={13} fill={C.blue} />; })() : null}
        {/* feedback arrow */}
        <g opacity={ghost(fF)}><DrawLine pts={fb} p={fbP} c={C.blue} w={5} />{fbP >= 1 ? <polygon points={`${BOX[0] + 20},${BOX[1] + 50} ${BOX[0] + 10},${BOX[1] + 66} ${BOX[0] + 30},${BOX[1] + 66}`} fill={C.blue} /> : null}</g>
        {/* the time strip */}
        {stripO > 0 ? (
          <g opacity={stripO}>
            <text x={140} y={RY1 + 10} fill={C.amber} fontFamily={FONT} fontWeight={700} fontSize={30}>electrical</text>
            <text x={140} y={RY2 + 10} fill={PAPER} fontFamily={FONT} fontWeight={700} fontSize={30}>movement</text>
            <line x1={TX0} y1={RY1} x2={TX1} y2={RY1} stroke={C.line} strokeWidth={2} />
            <line x1={TX0} y1={RY2 + 30} x2={TX1} y2={RY2 + 30} stroke={C.line} strokeWidth={2} />
            <path d={elecD} fill="none" stroke={C.amber} strokeWidth={3} />
            {mvCut > 0 ? <path d={polyD(mvPts.filter((_, i) => i / 59 <= mvCut))} fill="none" stroke={PAPER} strokeWidth={5} strokeLinecap="round" /> : null}
            {pM > 0.2 ? (
              <g opacity={clamp01((pM - 0.2) * 3)}>
                <line x1={TX0 + onE * (TX1 - TX0)} y1={RY1 - 70} x2={TX0 + onE * (TX1 - TX0)} y2={RY2 + 44} stroke={C.amber} strokeWidth={2} strokeDasharray="6 6" />
                <line x1={TX0 + onM * (TX1 - TX0)} y1={RY1 + 40} x2={TX0 + onM * (TX1 - TX0)} y2={RY2 + 44} stroke={PAPER} strokeWidth={2} strokeDasharray="6 6" />
                <path d={`M${TX0 + onE * (TX1 - TX0)},${RY2 + 70} l0,-12 L${TX0 + onM * (TX1 - TX0)},${RY2 + 58} l0,12`} fill="none" stroke={C.text} strokeWidth={3} />
                <text x={TX0 + (onE + onM) / 2 * (TX1 - TX0)} y={RY2 + 104} textAnchor="middle" fill={C.text} fontFamily={FONT} fontWeight={800} fontSize={32}>first</text>
              </g>
            ) : null}
          </g>
        ) : null}
        {/* the parts tray */}
        {tray > 0 ? (
          <g transform={`translate(0,${(1 - tray) * 260})`} opacity={Math.min(1, tray * 1.5)}>
            <rect x={TXs[0] - 30} y={TY - 20} width={TXs[3] + TW - TXs[0] + 60} height={210} rx={18} fill={rgba(C.slate, 0.1)} stroke={C.slate} strokeWidth={4} />
            {TXs.map((x, i) => <rect key={i} x={x} y={TY} width={TW} height={150} rx={12} fill="#14171c" stroke={rgba(C.slate, 0.6)} strokeWidth={3} />)}
          </g>
        ) : null}
        {fE > 0 ? (() => { const a = lerpP([465, 350], slot(0), fE); return <g><circle cx={a[0] - 26} cy={a[1]} r={16} fill={C.amber} /><circle cx={a[0] + 26} cy={a[1]} r={16} fill={C.amber} /></g>; })() : null}
        {fB > 0 ? (() => { const a = lerpP(BOX, slot(1), fB); return <rect x={a[0] - 52} y={a[1] - 38} width={104} height={76} rx={12} fill={rgba(C.blue, 0.4)} stroke={C.blue} strokeWidth={4} />; })() : null}
        {fM > 0 ? (() => { const a = lerpP(WRIST, slot(2), fM); return <Motor x={a[0] - 8} y={a[1]} s={1.1} />; })() : null}
        {fF > 0 ? (() => { const a = lerpP([tip[0] + 60, BOX[1] + 160], slot(3), fF); return <g transform={`translate(${a[0]},${a[1]})`}><path d="M40,-24 A36,36 0 1 1 -40,-10" fill="none" stroke={C.blue} strokeWidth={6} /><polygon points="-40,-32 -52,-6 -26,-8" fill={C.blue} /></g>; })() : null}
      </Svg>
      {[['sensing', C.amber, '23.04s'], ['a small computer', C.blue, '24.16s'], ['motors', C.violet, '25.12s'], ['feedback', C.blue, '25.92s']].map(([t, c, k], i) => (
        <Lbl key={i} at={k} d={14} x={TXs[i] + TW / 2} width={TW} center y={TY + 98} s={30} w={700} c={c}>{t}</Lbl>
      ))}
      <Lbl at="30.24s" x={960} width={900} center y={TY + 196} s={28} w={600} c={C.dim} it>taken apart, piece by piece</Lbl>
      {S.on('s1') ? <div style={{opacity: stripO}}><Illus x={1240} y={RY2 + 10} /></div> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0-2 Title and road map
const BAYC = [C.blue, C.amber, C.blue, C.violet, C.blue];
const bayIcon = (i: number, c: string, lit: number) => {
  const col = mix(C.slate, c, lit);
  if (i === 0) return <RoverSide x={0} y={20} s={0.95} c={mix(C.slate, LIL, lit)} sensors={[lit, lit, lit, lit]} chip={lit} radio={lit} />;
  if (i === 1) return (
    <g transform="translate(-260,-10) scale(0.62)">
      <UpperArm x={0} y={60} l={380} t={110} c={mix(C.slate, PAPER, lit)} />
      <ProHand x={470} y={60} close={0.2} c={mix(C.slate, LIL, lit)} />
      <circle cx={150} cy={-8} r={12} fill={col} /><circle cx={210} cy={-10} r={12} fill={col} />
    </g>
  );
  if (i === 2) {
    const f = chain([-150, -60], 20, [90, 70, 56], [0, 30, 30]).pts;
    return <g><ellipse cx={40} cy={60} rx={70} ry={92} fill={rgba(PAPER, 0.15 + 0.1 * lit)} stroke={mix(C.slate, PAPER, lit)} strokeWidth={4} /><ChainDraw pts={f} w={40} c={mix(C.slate, LIL, lit)} /><circle cx={f[3][0]} cy={f[3][1]} r={11} fill={col} /></g>;
  }
  if (i === 3) {
    const f = chain([-150, 30], 0, [110, 90, 70], [0, 18, 18]).pts;
    return <g><ChainDraw pts={f} w={42} c={mix(C.slate, LIL, lit)} />
      <path d={`M-210,62 L${f[1][0]},${f[1][1] + 26} L${f[2][0]},${f[2][1] + 26} L${f[3][0] - 6},${f[3][1] + 24}`} fill="none" stroke={col} strokeWidth={4} />
      <path d={`M-210,-2 L${f[1][0]},${f[1][1] - 26} L${f[2][0]},${f[2][1] - 26} L${f[3][0] - 10},${f[3][1] - 26}`} fill="none" stroke={col} strokeWidth={4} strokeDasharray="10 7" />
      <circle cx={-214} cy={62} r={18} fill="none" stroke={col} strokeWidth={4} /><circle cx={-214} cy={-2} r={18} fill="none" stroke={col} strokeWidth={4} /></g>;
  }
  return (
    <g>
      <rect x={-170} y={-70} width={340} height={200} rx={14} fill={rgba(C.slate, 0.15)} stroke={col} strokeWidth={4} />
      {[0, 1, 2].map(k => <g key={k}><rect x={-150} y={-52 + k * 62} width={300} height={50} rx={8} fill="none" stroke={col} strokeWidth={3} /><rect x={-30} y={-32 + k * 62} width={60} height={10} rx={5} fill={col} /></g>)}
      <path d="M-70,-70 L-70,-110 L70,-110 L70,-70" fill="none" stroke={col} strokeWidth={5} />
    </g>
  );
};

export const F02: React.FC = () => {
  const S = useS();
  const lift = S.on('2.48s') ? S.ease('2.48s', 22) : 0;
  const titleY = lerp(400, 110, lift), titleS = lerp(130, 84, lift);
  // the aisle: five bays in a world 3440 wide; camera centred on a bay
  const BW = 640, STEP = 700, WORLD = 5 * STEP - 60;
  const bc = (i: number) => BW / 2 + i * STEP;
  const stops: [string, number][] = [['s1', 0], ['s2', 1], ['s3', 2], ['s4', 3], ['s5', 4]];
  let cam = bc(0);
  stops.forEach(([k, i], j) => { if (j > 0 && S.on(k)) cam = lerp(bc(i - 1), bc(i), S.ease(k, 22)); });
  const back = S.on('20.72s') ? S.ease('20.72s', 30) : 0;
  const z = lerp(1, 1800 / WORLD, back);
  cam = lerp(cam, WORLD / 2, back);
  const aisle = S.on('s1') ? S.lin('s1', 14) : 0;
  const litT = ['4.48s', '8.56s', '12.08s', '14.88s', '19.04s'];
  const tagsGo = S.on('22.08s') ? S.ease('22.08s', 18) : 0;
  const WY = 300; // world top on screen
  return (
    <>
      <div style={{position: 'absolute', left: 0, right: 0, top: titleY, textAlign: 'center'}}>
        <In at="0.00s" from="pop" x={0} y={0} w={1920}><div style={{...txt(titleS, 800, C.text), textAlign: 'center'}}>Built for Real</div></In>
        <In at="1.20s" from="up" x={0} y={titleS * 1.25 + 6} w={1920}><div style={{...txt(lerp(44, 36, lift), 500, C.dim), textAlign: 'center'}}>student-built robots, taken apart</div></In>
      </div>
      {aisle > 0 ? (
        <div style={{position: 'absolute', left: 0, top: WY, width: 1920, height: 700, opacity: aisle, overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 960 - cam * z, top: 20 + back * 150, width: WORLD, height: 640, transform: `scale(${z})`, transformOrigin: '0 0'}}>
            <svg width={WORLD} height={640} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
              <line x1={-400} y1={560} x2={WORLD + 400} y2={560} stroke={C.line} strokeWidth={4} />
              <PitStripe w={WORLD} />
              {[0, 1, 2, 3, 4].map(i => {
                const lit = S.on(litT[i]) ? S.ease(litT[i], 14) : 0;
                const x = i * STEP;
                const c = BAYC[i];
                return (
                  <g key={i} transform={`translate(${x},0)`}>
                    <rect x={0} y={40} width={BW} height={520} fill={rgba(C.slate, 0.05 + 0.05 * lit)} />
                    <rect x={0} y={40} width={14} height={520} fill={C.slate} /><rect x={BW - 14} y={40} width={14} height={520} fill={C.slate} />
                    <rect x={-10} y={28} width={BW + 20} height={20} rx={4} fill={C.slate} />
                    <line x1={BW / 2 - 120} y1={48} x2={BW / 2 - 120} y2={84} stroke={C.slate} strokeWidth={3} />
                    <line x1={BW / 2 + 120} y1={48} x2={BW / 2 + 120} y2={84} stroke={C.slate} strokeWidth={3} />
                    <g opacity={1 - tagsGo}>
                      <rect x={BW / 2 - 270} y={84} width={540} height={72} rx={12} fill={lit > 0 ? rgba(c, 0.12 + 0.18 * lit) : '#1c1f26'} stroke={mix(C.line, c, lit)} strokeWidth={3} />
                      <text x={BW / 2} y={133} textAnchor="middle" fill={mix(C.dim, C.text, lit)} fontFamily={FONT} fontWeight={700} fontSize={34}><tspan fill={mix(C.dim, c, lit)} fontFamily={MONO}>{i + 1}</tspan>{'  ' + STOPS[i]}</text>
                    </g>
                    <g transform={`translate(${BW / 2},${380})`} opacity={0.45 + 0.55 * lit}>{bayIcon(i, c, lit)}</g>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      ) : null}
      {aisle > 0 ? <div style={{opacity: aisle * (1 - tagsGo)}}><Illus x={1600} y={960} /></div> : null}
      {tagsGo > 0 ? <StopTags o={tagsGo} /> : null}
    </>
  );
};

const PitStripe: React.FC<{w: number}> = ({w}) => (
  <g>{Array.from({length: Math.ceil(w / 60) + 14}, (_, k) => <rect key={k} x={-400 + k * 60} y={572} width={30} height={10} fill={rgba(C.amber, 0.4)} />)}</g>
);
