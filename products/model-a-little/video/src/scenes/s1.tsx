// Scenes for section 1: Words first (S1-1 … S1-5)
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, H, Svg, Arrow} from '../kit';
import {Illus} from '../fx';
import {txt, lerp, clamp01, mix, useP, useClock, Badge, Tx, TickG, CrossG, Tunnel, Smoke, Sting, PlaneS, Plane, MiniCard, Cap, Lbl, Probe} from '../motifs';

// ---------------------------------------------------------------- S1-1 Three kinds of system
export const F03: React.FC = () => {
  const S = useS();
  const P = useP();
  const COL = [100, 690, 1280], CW = 540, CY = 330, CHh = 500;
  const colIn = P.s('2.00s');
  const ghost = 1 - 0.72 * P.e('30.32s', 16);
  // left: tether
  const pulse = P.l('8.96s', 20);
  const vMove = P.e('8.96s', 30, 10);
  // middle: arm and program card
  const rowLit = (i: number) => P.l('17.68s', 8, i * 7) * (1 - P.l('17.68s', 8, i * 7 + 10));
  const boxes = P.s('21.52s');
  // right: rover adapts
  const shift = P.e('26.24s', 30);
  const solid = P.e('28.56s', 14);
  const tl = P.e('31.48s', 20);
  const tl2 = P.e('37.52s', 16);
  return (
    <>
      <H color={C.blue}>Three kinds of system</H>
      <Svg>
        {COL.map((x, i) => (
          <g key={i} opacity={colIn * (i === 2 ? ghost : 1)}>
            <rect x={x} y={CY} width={CW} height={CHh} rx={22} fill={rgba(C.panel, 0.8)} stroke={i === 2 && solid > 0 ? mix(C.line, C.blue, solid) : C.line} strokeWidth={i === 2 ? 2.5 + 2 * solid : 2.5} />
          </g>
        ))}
        {/* left: console, tether, vehicle */}
        {S.on('6.28s') ? (() => {
          const o = P.l('6.28s', 10);
          const vx = 520 + 30 * Math.sin(vMove * Math.PI);
          const tx = 260 + (vx - 60 - 260) * pulse;
          return (
            <g opacity={o}>
              <rect x={170} y={520} width={100} height={70} rx={10} fill={rgba(C.slate, 0.2)} stroke={C.slate} strokeWidth={3.5} />
              <rect x={186} y={534} width={68} height={30} rx={4} fill={rgba(C.slate, 0.35)} />
              <Badge x={220} y={448} r={20} />
              <path d={`M270,560 C360,560 ${vx - 150},560 ${vx - 62},560`} stroke={C.slate} strokeWidth={12} fill="none" strokeLinecap="round" />
              {pulse > 0 && pulse < 1 ? <circle cx={tx} cy={560} r={12} fill={C.text} /> : null}
              <g transform={`translate(${vx},560)`}>
                <rect x={-60} y={-30} width={120} height={50} rx={12} fill={rgba(C.blue, 0.25)} stroke={C.blue} strokeWidth={4} />
                <circle cx={-34} cy={26} r={13} fill={C.bg} stroke={C.blue} strokeWidth={4} /><circle cx={34} cy={26} r={13} fill={C.bg} stroke={C.blue} strokeWidth={4} />
              </g>
            </g>
          );
        })() : null}
        {/* middle: industrial arm, program card, fixed marks */}
        {S.on('13.84s') ? (() => {
          const o = P.l('13.84s', 10);
          return (
            <g opacity={o}>
              <rect x={930} y={700} width={100} height={26} rx={6} fill={rgba(C.blue, 0.25)} stroke={C.blue} strokeWidth={4} />
              <path d="M980,700 L980,600 L1070,520 L1130,560" fill="none" stroke={C.blue} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
              {[[980, 600], [1070, 520]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={13} fill={C.bg} stroke={C.blue} strokeWidth={4} />)}
              <path d="M1130,560 l18,-14 M1130,560 l20,8" stroke={C.blue} strokeWidth={6} strokeLinecap="round" />
              {/* thin dotted tether to the program card */}
              <path d="M980,650 C900,650 860,560 840,520" fill="none" stroke={C.slate} strokeWidth={3} strokeDasharray="3 8" strokeLinecap="round" />
              <rect x={740} y={410} width={150} height={110} rx={8} fill={rgba(C.slate, 0.14)} stroke={C.slate} strokeWidth={3} />
              {[0, 1, 2, 3].map(r => (
                <g key={r}>
                  {[0, 1, 2, 3, 4, 5].map(c => <rect key={c} x={756 + c * 21} y={424 + r * 23} width={12} height={10} rx={2} fill={(r * 3 + c * 5) % 4 === 0 ? rgba(C.bg, 0.9) : mix(rgba(C.slate, 0.35), C.text, rowLit(r))} />)}
                </g>
              ))}
              {boxes > 0 ? [[780, 640], [800, 740], [1130, 660], [1150, 760]].map(([x, y], i) => (
                <g key={i} opacity={clamp01(boxes * 1.5 - i * 0.15)}>
                  <rect x={x - 32} y={y + 30} width={64} height={6} fill={C.dim} />
                  <rect x={x - 26} y={y - 22} width={52} height={50} rx={4} fill={rgba(C.slate, 0.15)} stroke={C.slate} strokeWidth={3} />
                </g>
              )) : null}
            </g>
          );
        })() : null}
        {/* right: rover, no tether */}
        {S.on('s3') ? (() => {
          const o = P.l('s3', 10);
          const rx = lerp(1360, 1700, P.e('s3', 60, 10));
          const pathD = `M1340,720 C1460,720 ${1540 - 10 * shift},${720 - 130 * shift} 1700,${720 - 20 * shift}`;
          return (
            <g opacity={o * ghost}>
              <path d={`M1300,${700 + 30 * shift} C1420,${640 - 40 * shift} 1600,${760 + 20 * shift} 1800,${690 + 30 * shift}`} fill="none" stroke={C.amber} strokeWidth={3} opacity={0.8} />
              {shift > 0 ? <circle cx={lerp(1830, 1560, shift)} cy={700} r={34} fill={rgba(C.slate, 0.2)} stroke={C.slate} strokeWidth={3} /> : null}
              <path d={pathD} fill="none" stroke={rgba(C.blue, 0.6)} strokeWidth={3} strokeDasharray="8 8" />
              <g transform={`translate(${shift > 0 ? 1440 : rx > 1440 ? 1440 : rx},640)`}>
                <rect x={-50} y={-28} width={100} height={42} rx={10} fill={rgba(C.blue, 0.25)} stroke={C.blue} strokeWidth={4} />
                <line x1={20} y1={-28} x2={30} y2={-56} stroke={C.blue} strokeWidth={4} /><circle cx={30} cy={-60} r={7} fill={C.blue} />
                {[-32, 0, 32].map(o2 => <circle key={o2} cx={o2} cy={22} r={11} fill={C.bg} stroke={C.blue} strokeWidth={4} />)}
              </g>
            </g>
          );
        })() : null}
        {/* the forecast time line */}
        {tl > 0 ? <g>
          <line x1={300} y1={950} x2={lerp(300, 1300, tl)} y2={950} stroke={C.dim} strokeWidth={4} strokeLinecap="round" />
          <line x1={300} y1={934} x2={300} y2={966} stroke={C.dim} strokeWidth={4} />
          <Tx x={280} y={961} s={32} c={C.text} w={700} a="end" o={tl}>2019</Tx>
          {tl2 > 0 ? <g opacity={tl2}>
            <line x1={1300} y1={950} x2={1300 + 420 * tl2} y2={950} stroke={C.dim} strokeWidth={4} strokeDasharray="12 10" />
            <path d={`M1300,930 L1300,920 L1720,920 L1720,930`} fill="none" stroke={C.amber} strokeWidth={4} />
          </g> : null}
        </g> : null}
      </Svg>
      <In at="4.64s" x={0} y={250} w={1920} from="fade"><div style={{textAlign: 'center', ...txt(40, 700, C.dim), fontStyle: 'italic', opacity: 1 - solid}}>autonomous?</div></In>
      <In at="28.56s" x={1280} y={250} w={540} from="pop"><div style={{textAlign: 'center', ...txt(44, 800, C.blue), opacity: ghost < 0.9 ? 0.6 : 1}}>autonomous</div></In>
      <Lbl at="6.28s" x={100} y={350} w={540} a="center" s={36} wt={800} c={C.blue}>tele-operated</Lbl>
      <Lbl at="13.84s" x={690} y={350} w={540} a="center" s={36} wt={800} c={C.blue}>automated</Lbl>
      <Lbl at="10.20s" x={100} y={660} w={540} a="center" s={30} c={C.dim} it>a surgical robot</Lbl>
      <Lbl at="11.60s" x={100} y={706} w={540} a="center" s={30} c={C.dim} it>a remote-controlled vehicle</Lbl>
      <Lbl at="21.52s" x={690} y={786} w={540} a="center" s={28} c={C.dim} it>controlled surroundings</Lbl>
      <Lbl at="26.24s" x={1280} y={386} w={540} a="center" s={30} c={C.dim} it dim="30.32s">adapts when conditions change</Lbl>
      <Lbl at="31.48s" d={8} x={330} y={890} s={30} c={C.dim} it>Rand Corporation forecast</Lbl>
      <Lbl at="37.52s" d={6} x={1300} y={872} w={420} a="center" s={30} c={C.amber} wt={700} it>a decade or more away</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S1-2 Hands on the wheel
export const F04: React.FC = () => {
  const S = useS();
  const P = useP();
  const t = useClock();
  const RY = 300, RH = 240; // road strip
  const roadIn = P.e('1.92s', 16);
  const fade = 1 - 0.9 * P.e('s4', 18);
  const carX = 460, carY = RY + RH * 0.72;
  const guides = P.e('7.36s', 12);
  const gap = P.e('8.64s', 14);
  const glare = P.e('11.56s', 22);
  const hid = P.e('14.00s', 14);
  const wheel = P.e('17.68s', 12);
  // attention trace
  const TX0 = 180, TX1 = 1500, TY = 700;
  const tr = P.l('20.80s', Math.round((29.6 - 20.8) * 30));
  const dip = P.e('29.36s', 14);
  const watchY = TY + 120;
  const att = (u: number) => TY + 30 + 70 * u + 6 * Math.sin(u * 40) + (u > 0.93 ? 80 * dip * (u - 0.93) / 0.07 : 0);
  const n = 80;
  const pts = Array.from({length: Math.max(2, Math.round(n * tr))}, (_, k) => { const u = (k / n); return `${k ? 'L' : 'M'}${TX0 + (TX1 - TX0) * u},${att(u)}`; });
  const cam = P.e('26.96s', 12);
  const off = P.e('29.36s', 10);
  return (
    <>
      <H color={C.blue}>Hands on the wheel</H>
      <Svg>
        <g opacity={fade}>
          {roadIn > 0 ? <g opacity={roadIn}>
            <rect x={100} y={RY} width={1720} height={RH} rx={18} fill={rgba(C.slate, 0.08)} />
            <line x1={100} y1={RY + RH / 2 - 6} x2={1820} y2={RY + RH / 2 - 6} stroke={C.dim} strokeWidth={4} strokeDasharray="40 30" />
            {[RY + RH / 2 + 8, RY + RH - 10].map((y, i) => <line key={i} x1={100} y1={y} x2={1820} y2={y} stroke={mix(C.slate, C.blue, guides)} strokeWidth={4 + 4 * guides} opacity={0.6 + 0.4 * guides} />)}
            {guides > 0 ? [RY + RH / 2 + 8, RY + RH - 10].map((y, i) => <line key={i} x1={100} y1={y} x2={1820} y2={y} stroke={C.blue} strokeWidth={16} opacity={0.18 * guides} />) : null}
            {/* car ahead */}
            {gap > 0 ? <g opacity={gap}>
              <rect x={900} y={carY - 26} width={110} height={52} rx={14} fill={rgba(C.slate, 0.2)} stroke={C.slate} strokeWidth={3.5} />
              <path d={`M${carX + 60},${carY - 44} L${carX + 60},${carY - 54} L900,${carY - 54} L900,${carY - 44}`} fill="none" stroke={C.blue} strokeWidth={3.5} />
            </g> : null}
            {/* sensor cone */}
            <path d={`M${carX + 58},${carY} L${carX + 900},${carY - 90} L${carX + 900},${carY + 90} Z`} fill={rgba(C.blue, 0.08 * (1 - glare * 0.6))} />
            {/* the box on the road ahead */}
            {S.on('s2') ? <rect x={1300} y={carY - 30} width={60} height={60} rx={6} fill={hid > 0 ? 'none' : rgba(C.slate, 0.25)} stroke={C.slate} strokeWidth={3.5} strokeDasharray={hid > 0.5 ? '8 8' : undefined} opacity={P.l('s2', 10)} /> : null}
            {/* glare from a low sun */}
            {glare > 0 ? <>
              <defs><radialGradient id="sun" cx="1" cy="0.5" r="0.9"><stop offset="0" stopColor={C.amber} stopOpacity={0.75} /><stop offset="0.5" stopColor={C.amber} stopOpacity={0.25} /><stop offset="1" stopColor={C.amber} stopOpacity={0} /></radialGradient></defs>
              <rect x={1820 - 1000 * glare} y={RY - 30} width={1000 * glare} height={RH + 60} fill="url(#sun)" />
              <circle cx={1820} cy={RY + 40} r={40} fill={C.amber} opacity={glare} />
            </> : null}
            {/* our car */}
            <g transform={`translate(${carX},${carY})`}>
              <rect x={-60} y={-28} width={120} height={56} rx={16} fill={rgba(C.blue, 0.28)} stroke={C.blue} strokeWidth={4} />
              <rect x={10} y={-20} width={26} height={40} rx={6} fill={rgba(C.blue, 0.35)} />
            </g>
            {/* steering wheel and switch */}
            {wheel > 0 ? <g opacity={wheel} transform={`translate(${carX - 170},${carY - 6})`}>
              <circle r={26} fill="none" stroke={C.slate} strokeWidth={6} /><circle r={6} fill={C.slate} />
              <line x1={-24} y1={0} x2={24} y2={0} stroke={C.slate} strokeWidth={5} />
            </g> : null}
            {off > 0 ? <g opacity={off} transform={`translate(${carX - 170},${carY - 82})`}>
              <rect x={-36} y={-16} width={72} height={32} rx={16} fill={rgba(C.red, 0.15)} stroke={C.red} strokeWidth={3} />
              <circle cx={lerp(18, -18, off)} cy={0} r={11} fill={C.red} />
            </g> : null}
          </g> : null}
          {/* attention trace */}
          {tr > 0 ? <g>
            <line x1={TX0} y1={watchY} x2={TX1} y2={watchY} stroke={C.dim} strokeWidth={3} strokeDasharray="12 10" />
            <path d={pts.join(' ')} fill="none" stroke={C.slate} strokeWidth={5} strokeLinejoin="round" />
          </g> : null}
          {cam > 0 ? <g opacity={cam}>
            <g transform="translate(1660,620)">
              <rect x={-36} y={-22} width={60} height={44} rx={8} fill={rgba(C.slate, 0.2)} stroke={C.slate} strokeWidth={3.5} />
              <path d="M24,-10 L44,-20 L44,20 L24,10 Z" fill={rgba(C.slate, 0.2)} stroke={C.slate} strokeWidth={3} />
            </g>
            <line x1={1630} y1={646} x2={TX1 + 10} y2={att(0.93)} stroke={C.slate} strokeWidth={2.5} strokeDasharray="5 7" />
          </g> : null}
        </g>
        {/* s4: an airliner with a flight bar */}
        {S.on('37.28s') ? <g opacity={P.l('37.28s', 12)}>
          <Plane x={960} y={640} L={340} sp={0.95} c={C.blue} fw={0.06} />
          <rect x={560} y={860} width={800} height={34} rx={17} fill={rgba(C.slate, 0.15)} stroke={C.slate} strokeWidth={2.5} />
          <rect x={620} y={864} width={680 * P.e('37.28s', 24, 6)} height={26} rx={13} fill={rgba(C.blue, 0.6)} />
        </g> : null}
      </Svg>
      <Illus x={1620} y={RY - 52} at="1.92s" />
      <Lbl at="14.00s" x={1150} y={RY + RH + 14} w={420} a="center" s={30} c={C.amber} wt={700} it out="s4">hidden from the sensors</Lbl>
      <Lbl at="17.68s" x={120} y={RY + RH + 14} w={540} s={30} c={C.slate} wt={700} it out="s4">the driver must take over</Lbl>
      <Lbl at="20.80s" x={TX0} y={TY - 44} s={28} c={C.dim} it out="s4">driver attention (illustration)</Lbl>
      <Lbl at="20.80s" d={6} x={TX1 + 20} y={watchY - 20} s={28} c={C.dim} it out="s4">watching</Lbl>
      <Lbl at="22.16s" x={760} y={TY - 44} s={30} c={C.red} wt={700} out="s4">fatal crashes have happened</Lbl>
      <Lbl at="29.36s" x={carX - 110} y={RY + 10} s={28} c={C.red} wt={800} out="s4">off</Lbl>
      <In at="32.20s" x={360} y={260} w={1200} from="pop">
        <MiniCard c={C.blue} pad="22px 34px"><div style={{...txt(40, 700, C.text), whiteSpace: 'normal', textAlign: 'center'}}><span style={{color: C.blue}}>autonomous, from here on:</span> does its job largely without people</div></MiniCard>
      </In>
      <Lbl at="37.28s" d={12} x={560} y={904} w={800} a="center" s={30} c={C.blue} wt={700} it>runs itself for most of the flight</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S1-3 Critical, required, assured
const foil = (cx: number, cy: number, ch: number, k = 1, th = 0.16, bend = 0) => {
  const N = 40, up: string[] = [], lo: string[] = [];
  for (let i = 0; i <= N; i++) {
    const x = 1 - Math.cos((i / N) * Math.PI / 2 * 2) ; // 0..2 -> mapped below
    const u = (1 - Math.cos((i / N) * Math.PI)) / 2;
    void x;
    const t = 5 * th * (0.2969 * Math.sqrt(u) - 0.126 * u - 0.3516 * u * u + 0.2843 * u ** 3 - 0.1036 * u ** 4);
    const yc = 0.05 * 4 * u * (1 - u) + bend * Math.sin(u * Math.PI * 2) * 0.06;
    const X = cx + (u - 0.5) * ch * k;
    up.push(`${X.toFixed(1)},${(cy - (yc + t * k) * ch).toFixed(1)}`);
    lo.push(`${X.toFixed(1)},${(cy - (yc - t * k) * ch).toFixed(1)}`);
  }
  return `M${up.join(' L')} L${lo.reverse().join(' L')} Z`;
};
export const F05: React.FC = () => {
  const S = useS();
  const P = useP();
  const GX = 960, GY = 500, CH = 1000;
  const gIn = P.e('14.96s', 16);
  // band half-width (as a scale factor about 1): first 0.16, narrowed 0.05, loosened 0.3
  const bw = 0.16 - 0.11 * P.e('19.76s', 14) + 0.25 * P.e('23.36s', 14) - 0.14 * P.e('26.20s', 14);
  const pass = (k: string, d: number, dur = 20) => (S.on(k, d) ? S.lin(k, dur, d) : -1);
  const prof = [{k: '16.96s', d: 0, th: 0.15}, {k: '16.96s', d: 20, th: 0.175}, {k: '16.96s', d: 40, th: 0.16}];
  const goodP = S.on('21.52s') ? S.ease('21.52s', 14) : -1; // slides in and catches
  const badP = pass('25.20s', 0, 26);
  const caught = S.on('21.52s', 12);
  const offX = (q: number) => (q - 0.5) * 1500;
  const traces = P.e('29.44s', 30);
  const needle = P.e('33.36s', 20);
  return (
    <>
      <H color={C.violet}>Critical, required, assured</H>
      {/* s1: the robot card and the payroll card */}
      <In at="2.76s" out="14.60s" x={300} y={320} w={620} h={420} from="left">
        <MiniCard c={C.blue} h="100%" pad="24px 30px">
          <div style={txt(36, 800, C.blue)}>robot</div>
          <svg width={560} height={300} style={{position: 'absolute', left: 30, top: 80}}>
            <rect x={40} y={70} width={150} height={110} rx={14} fill={rgba(C.blue, 0.2)} stroke={C.blue} strokeWidth={4} />
            <path d="M190,110 L270,70 L320,100" fill="none" stroke={C.blue} strokeWidth={10} strokeLinecap="round" />
            <circle cx={80} cy={200} r={18} fill={C.bg} stroke={C.blue} strokeWidth={4} /><circle cx={150} cy={200} r={18} fill={C.bg} stroke={C.blue} strokeWidth={4} />
            <path d="M440,40 L500,150 L380,150 Z" fill={rgba(C.red, 0.15)} stroke={C.red} strokeWidth={5} strokeLinejoin="round" />
            <text x={440} y={135} textAnchor="middle" fill={C.red} fontFamily={FONT} fontWeight={800} fontSize={60}>!</text>
          </svg>
          <div style={{position: 'absolute', left: 30, top: 300, width: 560, ...txt(28, 700, C.red), whiteSpace: 'normal', opacity: P.l('7.60s', 10)}}>injure, kill, or destroy costly equipment</div>
        </MiniCard>
      </In>
      <In at="9.76s" out="14.60s" x={330} y={760} from="pop"><span style={{...txt(36, 800, C.green)}}>✓ critical</span></In>
      <In at="11.56s" out="14.60s" dim="12.40s" x={1000} y={320} w={620} h={420} from="right">
        <MiniCard c={C.slate} h="100%" pad="24px 30px">
          <div style={txt(36, 800, C.slate)}>payroll program</div>
          <div style={{marginTop: 24}}>{[0, 1, 2, 3, 4].map(i => <div key={i} style={{height: 18, width: `${90 - i * 9}%`, background: rgba(C.slate, 0.25), borderRadius: 6, margin: '18px 0'}} />)}</div>
        </MiniCard>
      </In>
      <In at="12.00s" out="14.60s" x={1000} y={760} from="fade"><span style={{...txt(36, 700, C.dim)}}>not critical</span></In>
      <Svg>
        {gIn > 0 ? <g opacity={gIn}>
          <path d={foil(GX, GY, CH, 1)} fill="none" stroke={caught && !S.on('23.36s') ? C.red : C.violet} strokeWidth={bw * 220 + 8} strokeLinejoin="round" />
          <path d={foil(GX, GY, CH, 1)} fill="none" stroke={mix(C.bg, C.violet, 0.2)} strokeWidth={bw * 220} strokeLinejoin="round" />
        </g> : null}
        {/* three acceptable profiles pass through */}
        {prof.map((p, i) => {
          const q = pass(p.k, p.d, 22);
          if (q < 0 || q >= 1) return null;
          return <g key={i} transform={`translate(${offX(q)},0)`} opacity={Math.sin(Math.PI * q)}><path d={foil(GX, GY, CH, 1, p.th)} fill={rgba(C.blue, 0.15)} stroke={C.blue} strokeWidth={4} /></g>;
        })}
        {/* the good one that catches */}
        {goodP >= 0 && !S.on('23.36s') ? <g transform={`translate(${offX(goodP * 0.5) + 14 * goodP},0)`}><path d={foil(GX, GY, CH, 1, 0.2)} fill={rgba(C.blue, 0.15)} stroke={C.blue} strokeWidth={4} /></g> : null}
        {/* the bent one let in */}
        {badP >= 0 && badP < 1 ? <g transform={`translate(${offX(badP)},0)`} opacity={Math.min(1, Math.sin(Math.PI * badP) * 2)}><path d={foil(GX, GY, CH, 1.0, 0.16, 0.9)} fill={rgba(C.red, 0.15)} stroke={C.red} strokeWidth={4} /></g> : null}
        {/* s4: property line and run traces */}
        {S.on('26.80s') ? <g opacity={P.l('26.80s', 10)}>
          <line x1={200} y1={930} x2={1260} y2={930} stroke={C.violet} strokeWidth={5} />
          {[0, 1, 2, 3, 4].map(i => {
            const pts = Array.from({length: 41}, (_, k) => `${k ? 'L' : 'M'}${200 + k * 26.5 * traces},${912 - 20 * i - 7 * Math.abs(Math.sin(k * 0.6 + i * 1.3))}`).join(' ');
            return traces > 0 ? <path key={i} d={pts} fill="none" stroke={rgba(C.blue, 0.8)} strokeWidth={3} /> : null;
          })}
        </g> : null}
        {S.on('31.00s') ? <g opacity={P.l('31.00s', 10)} transform="translate(1560,920)">
          <path d="M-150,0 A150,150 0 0 1 150,0" fill="none" stroke={C.line} strokeWidth={18} strokeLinecap="round" />
          <path d="M-150,0 A150,150 0 0 1 150,0" fill="none" stroke={C.green} strokeWidth={18} strokeLinecap="round" strokeDasharray={`${471 * needle * 0.85} 471`} />
          <line x1={0} y1={0} x2={-130 * Math.cos(Math.PI * 0.85 * needle)} y2={-130 * Math.sin(Math.PI * 0.85 * needle)} stroke={C.text} strokeWidth={6} strokeLinecap="round" />
          <circle r={12} fill={C.text} />
        </g> : null}
      </Svg>
      <Illus x={GX + CH / 2 - 120} y={GY - 196} at="14.96s" />
      <Lbl at="14.96s" d={4} x={GX - 500} y={GY - 200} s={34} wt={800} c={C.violet}>requirements</Lbl>
      <Lbl at="16.96s" out="19.76s" x={0} y={GY + 130} w={1920} a="center" s={34} c={C.blue} wt={700} it>acceptable implementations</Lbl>
      <Lbl at="19.76s" out="21.52s" x={0} y={GY + 130} w={1920} a="center" s={34} c={C.violet} wt={700} it>overspecified: the band narrows</Lbl>
      <Lbl at="21.52s" d={10} out="23.36s" x={0} y={GY + 130} w={1920} a="center" s={34} c={C.red} wt={700} it>a good one ruled out</Lbl>
      <Lbl at="23.36s" out="25.20s" x={0} y={GY + 130} w={1920} a="center" s={34} c={C.violet} wt={700} it>underspecified: the band loosens</Lbl>
      <Lbl at="25.20s" x={0} y={GY + 130} w={1920} a="center" s={34} c={C.red} wt={700} it>a bad one let in</Lbl>
      <Lbl at="26.80s" x={200} y={950} s={30} c={C.violet} wt={700}>property: holds on every run</Lbl>
      <Lbl at="31.00s" x={1410} y={950} w={300} a="center" s={30} c={C.green} wt={700}>confidence</Lbl>
      <Lbl at="33.36s" d={10} x={1410} y={694} w={300} a="center" s={30} c={C.green} wt={700} it>requirements met</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S1-4 Verify, and validate
export const F06: React.FC = () => {
  const S = useS();
  const P = useP();
  const t = useClock();
  const TX = 110, TY = 300, TW = 760, TH = 330;
  const tun = P.e('5.68s', 20);
  const sharp = P.e('6.80s', 14);
  const away = P.e('s3', 48);
  const top = 1 - away;
  const fullIn = P.e('15.84s', 18);
  const lift = P.e('19.20s', 30);
  const part = P.e('22.52s', 14);
  const MX = TX + 300, MY = TY + 150, ML = 220;
  const FX = 1390, FY = 530, FL = 760;
  const mx = lerp(MX, FX, lift), my = lerp(MY, FY, lift), ml = lerp(ML, FL, lift);
  // the case strip
  const strip = P.e('26.16s', 20);
  const SX = 200, SY = 800, SW = 1520;
  const segs = [0, 0.14, 0.27, 0.41, 0.55, 0.69, 0.83, 1];
  const gapF = P.l('28.56s', 8) * (1 - 0.6 * P.l('29.4s', 10));
  const ov = P.e('31.44s', 14);
  return (
    <>
      <H color={C.violet} sub="mathematics-based description and reasoning">Formal methods</H>
      <Svg>
        <g opacity={top}>
          <Tunnel x={TX} y={TY} w={TW} h={TH} p={tun} label />
          {tun > 0.9 ? <Smoke x0={TX + 20} x1={TX + TW - 20} ys={[TY + 60, TY + 110, TY + 160, TY + 210, TY + 260]} body={{x: MX, y: MY, w: 180, h: 30}} t={t} o={0.6} /> : null}
          {tun > 0.9 ? <Sting x={MX - 10} y1={TY + TH} y2={MY + 16} /> : null}
          {lift < 1 && tun > 0.9 ? <g opacity={1 - lift * 0.2}>
            {sharp < 1 ? <PlaneS x={MX} y={MY} L={ML} c={C.violet} sw={14} fill={0.05} o={0.25 * (1 - sharp)} /> : null}
            <PlaneS x={MX} y={MY} L={ML} c={C.violet} sw={4} o={0.4 + 0.6 * sharp} />
          </g> : null}
          {[['12.96s', 'consistent'], ['14.00s', 'complete'], ['14.72s', 'safe']].map(([k, w], i) => S.on(k) ? (
            <g key={i}><TickG x={TX + TW - 230} y={TY + 70 + i * 50} p={P.e(k, 10)} c={C.violet} s={0.8} /><Tx x={TX + TW - 200} y={TY + 82 + i * 50} s={30} c={C.violet} w={700}>{w}</Tx></g>
          ) : null)}
          {S.on('9.84s') ? <path d={`M${TX},${TY + TH + 24} L${TX},${TY + TH + 40} L${TX + TW},${TY + TH + 40} L${TX + TW},${TY + TH + 24}`} fill="none" stroke={C.violet} strokeWidth={4} opacity={P.l('9.84s', 10)} /> : null}
          {/* full-size aircraft */}
          {fullIn > 0 ? <PlaneS x={FX} y={FY} L={FL} c={C.slate} o={fullIn} fill={0.08} /> : null}
          {lift > 0 ? <g>
            <g transform={`rotate(${-3 * part} ${mx + ml / 2} ${my})`}><PlaneS x={mx} y={my} L={ml} c={C.violet} sw={4} fill={0.06} /></g>
            {part > 0 ? <g opacity={part}>
              <rect x={FX - FL * 0.56} y={FY - FL * 0.34} width={FL * 0.12} height={FL * 0.14} fill="none" stroke={C.red} strokeWidth={4} rx={8} />
            </g> : null}
          </g> : null}
          {S.on('21.44s') ? <Badge x={FX + 120} y={FY + 130} r={24} o={P.l('21.44s', 10)} /> : null}
        </g>
        {/* the case strip */}
        {strip > 0 ? <g opacity={strip}>
          {segs.slice(0, -1).map((a, i) => {
            const b = segs[i + 1];
            let x0 = SX + SW * a + 4, x1 = SX + SW * b - 4;
            if (i === 1) x1 -= 60 * gapF; // the gap: a missing case
            if (i === 4) x1 += 90 * ov;   // the overlap
            const red = (i === 4 && ov > 0.5);
            return <rect key={i} x={x0} y={SY} width={x1 - x0} height={56} rx={10} fill={rgba(C.violet, 0.22)} stroke={red ? C.red : C.violet} strokeWidth={3} opacity={i === 4 ? 0.85 : 1} />;
          })}
          {gapF > 0 ? <rect x={SX + SW * segs[2] - 64} y={SY - 6} width={64} height={68} rx={6} fill={rgba(C.red, 0.35 * gapF + 0.15)} stroke={C.red} strokeWidth={3} strokeDasharray="6 6" /> : null}
          {ov > 0.5 ? <rect x={SX + SW * segs[5]} y={SY - 6} width={86} height={68} rx={6} fill={rgba(C.red, 0.35)} stroke={C.red} strokeWidth={3} /> : null}
        </g> : null}
      </Svg>
      <Illus x={TX + TW - 200} y={TY - 48} at="5.68s" />
      <Lbl at="5.68s" out="s3" x={TX + 30} y={TY + TH - 70} s={28} c={C.violet} wt={700} it>a formal model</Lbl>
      <Lbl at="9.84s" out="s3" x={TX} y={TY + TH + 54} w={TW} a="center" s={30} c={C.violet} wt={700} it>verification: does the model have the right properties?</Lbl>
      <Lbl at="21.44s" out="s3" x={FX + 170} y={FY + 130} w={300} s={28} c={C.slate} it>customer</Lbl>
      <Lbl at="22.52s" out="s3" x={1060} y={790} w={760} a="center" s={32} c={C.red} wt={700} it>validation: is it the right model?</Lbl>
      <Lbl at="26.16s" x={SX} y={SY - 120} s={36} wt={800} c={C.violet}>consistency checker</Lbl>
      <Lbl at="28.56s" x={SX + SW * segs[2] - 150} y={SY + 74} w={200} a="center" s={30} c={C.red} wt={700}>missing case</Lbl>
      <Lbl at="28.56s" d={4} x={SX + 640} y={SY - 112} s={28} c={C.dim} it>coverage: no missing cases</Lbl>
      <Lbl at="31.44s" x={SX + 1080} y={SY - 112} s={28} c={C.dim} it>disjointness: no case with two answers</Lbl>
      <Lbl at="33.76s" x={SX + SW * segs[5] - 60} y={SY + 74} w={200} a="center" s={30} c={C.red} wt={700}>two answers</Lbl>
      <In at="36.00s" x={300} y={470} from="up"><span style={{...txt(36, 700, C.violet), padding: '10px 26px', borderRadius: 999, border: `2px solid ${C.violet}`, background: rgba(C.violet, 0.12)}}>model checkers</span></In>
      <In at="37.20s" x={790} y={470} from="up"><span style={{...txt(36, 700, C.violet), padding: '10px 26px', borderRadius: 999, border: `2px solid ${C.violet}`, background: rgba(C.violet, 0.12)}}>theorem provers</span></In>
      <In at="38.48s" x={1290} y={470} from="up"><span style={{...txt(36, 700, C.violet), padding: '10px 26px', borderRadius: 999, border: `2px solid ${C.violet}`, background: rgba(C.violet, 0.12)}}>SMT solvers</span></In>
    </>
  );
};

// ---------------------------------------------------------------- S1-5 It lives in the software
export const F07: React.FC = () => {
  const S = useS();
  const P = useP();
  const BX = 960, BY = 430;
  const vIn = P.e('2.16s', 16);
  const thick = P.e('8.40s', 10);
  const bar = P.e('s2', 16);
  const hw = P.e('12.40s', 24);
  const stub = P.e('14.96s', 12);
  const tip = P.e('15.92s', 14);
  const rays = P.e('17.84s', 28);
  const ring = P.e('18.80s', 12);
  const leads: [string, number, number][] = [['3.84s', 1330, 300], ['4.64s', 640, 470], ['5.68s', 760, 250]];
  return (
    <>
      <H color={C.blue}>It lives in the software</H>
      <Svg>
        {vIn > 0 ? <g opacity={vIn}>
          <path d="M520,560 L520,360 Q520,300 580,300 L1180,300 Q1260,300 1300,360 L1400,440 Q1420,460 1420,490 L1420,560 Z" fill={rgba(C.blue, 0.06)} stroke={C.blue} strokeWidth={4} strokeDasharray="14 8" />
          {[640, 1290].map(x => <circle key={x} cx={x} cy={570} r={48} fill={C.bg} stroke={C.blue} strokeWidth={5} />)}
          {/* sensor pod, processor, antenna */}
          <rect x={1306} y={330} width={50} height={34} rx={8} fill={rgba(C.blue, 0.2)} stroke={C.blue} strokeWidth={3} />
          <rect x={590} y={440} width={100} height={64} rx={6} fill={rgba(C.blue, 0.2)} stroke={C.blue} strokeWidth={3} />
          {[0, 1, 2].map(i => <line key={i} x1={600 + i * 40} y1={432} x2={600 + i * 40} y2={512} stroke={C.blue} strokeWidth={2} opacity={0.6} />)}
          <line x1={760} y1={300} x2={760} y2={240} stroke={C.blue} strokeWidth={4} /><path d="M740,236 Q760,214 780,236" fill="none" stroke={C.blue} strokeWidth={3} />
          <rect x={BX - 90} y={BY - 44} width={180} height={88} rx={12} fill={rgba(C.blue, 0.25)} stroke={C.blue} strokeWidth={4 + 5 * thick} />
        </g> : null}
        {leads.map(([k, x, y], i) => <Arrow key={i} x1={x} y1={y} x2={BX + (x > BX ? 92 : -92)} y2={BY + (i - 1) * 18} at={k} color={C.blue} w={4} bend={i === 2 ? -40 : 30} />)}
        <Arrow x1={BX + 40} y1={BY + 46} x2={1270} y2={540} at="8.40s" color={C.blue} w={6} bend={-30} />
        {/* the program time bar */}
        {bar > 0 ? <g>
          <line x1={200} y1={840} x2={200 + 1520 * bar} y2={840} stroke={C.line} strokeWidth={6} strokeLinecap="round" />
          <rect x={200} y={790} width={1260 * hw} height={64} rx={10} fill={rgba(C.slate, 0.3)} stroke={C.slate} strokeWidth={3} />
          {stub > 0 ? <g transform={`rotate(${8 * tip} 1470 854)`} opacity={stub}><rect x={1470} y={790} width={160 * stub} height={64} rx={10} fill={rgba(C.blue, 0.35)} stroke={C.blue} strokeWidth={3} /></g> : null}
        </g> : null}
        {rays > 0 ? [0, 45, 90, 135, 180, 225, 270, 315].map(a => {
          const r0 = lerp(1100, 170, rays), r1 = lerp(900, 145, rays), th = a * Math.PI / 180;
          return <line key={a} x1={BX + r0 * Math.cos(th)} y1={BY + r0 * Math.sin(th) * 0.6} x2={BX + r1 * Math.cos(th)} y2={BY + r1 * Math.sin(th) * 0.6} stroke={C.green} strokeWidth={5} opacity={0.8 * (1 - ring)} strokeLinecap="round" />;
        }) : null}
        {ring > 0 ? <ellipse cx={BX} cy={BY} rx={140} ry={90} fill="none" stroke={C.green} strokeWidth={6} opacity={ring} /> : null}
      </Svg>
      <Illus x={1460} y={260} at="2.16s" />
      <Lbl at="2.16s" d={6} x={BX - 90} y={BY - 22} w={180} a="center" s={30} wt={800} c={C.text}>software</Lbl>
      <Lbl at="3.84s" x={1370} y={250} s={26} c={C.dim}>sensors</Lbl>
      <Lbl at="4.64s" x={560} y={392} w={160} a="center" s={26} c={C.dim}>processing</Lbl>
      <Lbl at="5.68s" x={790} y={210} s={26} c={C.dim}>communications</Lbl>
      <Lbl at="8.40s" x={1000} y={640} w={600} s={30} c={C.blue} wt={700} it>makes the critical decisions</Lbl>
      <Lbl at="s2" x={200} y={730} s={28} c={C.dim} wt={700}>UNMANNED PROGRAMS, TRADITIONALLY</Lbl>
      <Lbl at="12.40s" d={6} x={220} y={802} s={32} c={C.text} wt={700}>hardware</Lbl>
      <Lbl at="14.96s" d={4} x={1380} y={880} w={340} a="center" s={30} c={C.blue} wt={700}>autonomy software</Lbl>
      <Lbl at="15.92s" d={8} x={1380} y={924} w={340} a="center" s={28} c={C.dim} it>added late, as an afterthought</Lbl>
    </>
  );
};
