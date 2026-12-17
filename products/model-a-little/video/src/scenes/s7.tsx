// Scenes for section 7: Outro (S7-1 … S7-3)
import React from 'react';
import {C, FONT, rgba, useS, In, Svg, Arrow} from '../kit';
import {Illus} from '../fx';
import {txt, lerp, clamp01, mix, useP, Lbl, Tx, Badge, ChipG, CH_C, Probe, ShieldG, Loop, LoopG, loopPt, ST_U, MiniCard, CrossG} from '../motifs';

// ---------------------------------------------------------------- S7-1 Two more challenges
const SockG: React.FC<{x: number; y: number; r?: number; fill?: number; label: string}> = ({x, y, r = 46, fill = 0, label}) => (
  <g>
    <circle cx={x} cy={y} r={r} fill="none" stroke={rgba(C.slate, 0.6)} strokeWidth={3} strokeDasharray="8 7" />
    {fill > 0 ? <g opacity={fill} transform={`translate(0,${(1 - fill) * -30})`}>
      <circle cx={x} cy={y} r={r} fill={mix(C.panel2, C.slate, 0.22)} stroke={C.slate} strokeWidth={4.6} />
      <text x={x} y={y + 9} textAnchor="middle" fill={C.text} fontFamily={FONT} fontWeight={800} fontSize={26}>{label}</text>
    </g> : null}
  </g>
);
export const F32: React.FC = () => {
  const S = useS();
  const P = useP();
  const CY = 260;
  const CX = [200, 350, 500, 650];
  const SX = [1000, 1500];
  const sock = P.e('1.84s', 12);
  const ppl = P.e('3.52s', 14);
  const sec = P.e('14.08s', 14);
  const ring = P.e('14.08s', 20, 6);
  const brk = P.e('27.08s', 20);
  const dashB = S.on('31.68s');
  // bouncing arrows: 0 → out to the ring → back
  const bounce = (k: string, d = 0) => { if (!S.on(k, d)) return -1; const q = S.lin(k, 26, d); return q >= 1 ? -1 : Math.sin(Math.PI * q); };
  const RX = SX[1], RY = 600, RR = 165;
  const marks = [[880, 650], [960, 650], [1040, 650], [1120, 650]];
  return (
    <>
      <Svg>
        {CX.map((x, i) => <ChipG key={i} x={x} y={CY} n={i + 1} r={52} o={P.l('0.00s', 10, i * 3)} />)}
        {sock > 0 ? <g opacity={sock}>
          <SockG x={SX[0]} y={CY} r={64} fill={ppl} label="people" />
          <SockG x={SX[1]} y={CY} r={64} fill={sec} label="security" />
        </g> : null}
        {/* people: a medical-device front panel */}
        {S.on('10.32s') ? <g opacity={P.l('10.32s', 12)}>
          <rect x={820} y={420} width={360} height={300} rx={20} fill={C.panel2} stroke={C.slate} strokeWidth={3.5} />
          <rect x={850} y={450} width={300} height={130} rx={10} fill={rgba(C.teal, 0.12)} stroke={C.teal} strokeWidth={2.5} />
          <path d="M865,520 L915,520 L930,480 L950,560 L970,500 L985,520 L1135,520" fill="none" stroke={C.teal} strokeWidth={3} />
          {marks.map(([x, y], i) => <rect key={i} x={x - 30} y={y - 22} width={60} height={44} rx={8} fill={rgba(C.slate, 0.25)} stroke={C.slate} strokeWidth={2.5} />)}
          {marks.map(([x, y], i) => { const f = P.e('10.80s', 16, i * 18); return <g key={'m' + i} opacity={1 - f} transform={`translate(0,${f * 120})`}><CrossG x={x} y={y - 2} s={0.55} /></g>; })}
        </g> : null}
        {/* security: a sealed boundary round a data store */}
        {sec > 0 ? <g>
          <circle cx={RX} cy={RY} r={RR} fill="none" stroke={C.slate} strokeWidth={6} strokeDasharray={`${2 * Math.PI * RR * ring} ${2 * Math.PI * RR}`} transform={`rotate(-90 ${RX} ${RY})`} />
          <g opacity={sec}>
            <ellipse cx={RX} cy={RY - 40} rx={60} ry={18} fill={rgba(C.slate, 0.25)} stroke={C.slate} strokeWidth={3} />
            <path d={`M${RX - 60},${RY - 40} V${RY + 40} A60,18 0 0 0 ${RX + 60},${RY + 40} V${RY - 40}`} fill={rgba(C.slate, 0.12)} stroke={C.slate} strokeWidth={3} />
            <path d={`M${RX - 60},${RY} A60,18 0 0 0 ${RX + 60},${RY}`} fill="none" stroke={C.slate} strokeWidth={2} />
          </g>
          {[-0.6, 0.1, 0.8].map((a, i) => { const b = bounce('20.80s', i * 4); if (b < 0) return null; const r0 = 70, r1 = r0 + (RR - 14 - r0) * b; return <line key={i} x1={RX + r0 * Math.cos(a)} y1={RY + r0 * Math.sin(a)} x2={RX + r1 * Math.cos(a)} y2={RY + r1 * Math.sin(a)} stroke={C.amber} strokeWidth={5} strokeLinecap="round" />; })}
          {(() => { const b = bounce('21.84s'); if (b < 0) return null; const a = -2.4, r0 = RR + 150, r1 = r0 - (r0 - RR - 14) * b; return <line x1={RX + r0 * Math.cos(a)} y1={RY + r0 * Math.sin(a)} x2={RX + r1 * Math.cos(a)} y2={RY + r1 * Math.sin(a)} stroke={C.red} strokeWidth={5} strokeLinecap="round" />; })()}
          {(() => { const b = bounce('23.28s'); if (b < 0) return null; const a = 0.3, r0 = RR + 150, r1 = r0 - (r0 - RR - 14) * b; return <line x1={RX + r0 * Math.cos(a)} y1={RY + r0 * Math.sin(a)} x2={RX + r1 * Math.cos(a)} y2={RY + r1 * Math.sin(a)} stroke={C.slate} strokeWidth={5} strokeLinecap="round" />; })()}
        </g> : null}
        {/* the bracket joining all six */}
        {brk > 0 ? <g opacity={brk}>
          <path d={`M${CX[0] - 40},${CY - 90} V${CY - 112} H${lerp(CX[0], SX[1] + 40, brk)}${brk > 0.98 ? ` V${CY - 90}` : ''}`} fill="none" stroke={C.text} strokeWidth={4} strokeDasharray={dashB ? '14 10' : undefined} />
        </g> : null}
      </Svg>
      <Lbl at="10.32s" x={820} y={736} w={360} a="center" s={24} c={C.dim} it>a medical device's controls</Lbl>
      <Illus x={1040} y={786} at="10.32s" />
      <Lbl at="10.80s" x={600} y={840} w={800} a="center" s={28} c={C.red} wt={700}>fewer interface defects</Lbl>
      <Lbl at="20.80s" x={RX + 180} y={RY - 130} w={240} s={26} c={C.amber} wt={700}>leaking</Lbl>
      <Lbl at="21.84s" x={RX - 490} y={RY - 272} w={240} a="right" s={26} c={C.red} wt={700}>changed</Lbl>
      <Lbl at="23.28s" x={RX + 190} y={RY + 90} w={240} s={26} c={C.slate} wt={700}>intruders</Lbl>
      <Lbl at="14.08s" x={RX - 200} y={RY + RR + 20} w={400} a="center" s={24} c={C.dim} it>sensitive data</Lbl>
      <Lbl at="33.44s" x={SX[0] - 200} y={CY - 162} w={600} a="center" s={30} c={C.text} wt={800}>open: new research</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S7-2 Recap
const G7: LoopG = {cx: 960, cy: 580, w: 1100, h: 520, r: 130};
export const F33: React.FC = () => {
  const S = useS();
  const P = useP();
  const st = ST_U.map(u => loopPt(G7, u)); // models (658,320) · code (1322,320) · testing (1322,840) · operation (598,840)
  const home = [
    {k: '1.20s', x: st[0].x, y: st[0].y},
    {k: '6.72s', x: st[3].x, y: st[3].y},
    {k: '12.64s', x: st[1].x, y: st[1].y},
    {k: '17.36s', x: G7.cx, y: G7.cy - 30},
  ];
  const glow = P.e('24.24s', 16);
  const pulse = P.l('11.60s', 22);
  const lines = P.e('29.36s', 14);
  return (
    <>
      <Svg>
        <Loop g={G7} p={1} o={P.l('0.24s', 14)} />
        {S.on('6.72s') ? <Probe x={470} y={730} s={0.9} o={P.l('6.72s', 10)} pulse={pulse < 1 ? pulse : 0} /> : null}
        {S.on('15.36s') ? <ShieldG x={1440} y={430} s={0.9} o={P.l('15.36s', 10)} /> : null}
        {S.on('5.60s') ? <g opacity={P.l('5.60s', 10)}>
          <rect x={920} y={150} width={120} height={76} rx={8} fill={rgba(C.teal, 0.1)} stroke={C.teal} strokeWidth={3} />
          <circle cx={952} cy={188} r={13} fill="none" stroke={C.teal} strokeWidth={2.5} /><rect x={976} y={178} width={50} height={18} rx={4} fill={rgba(C.teal, 0.4)} />
        </g> : null}
        {home.map((h, i) => {
          const p = P.e(h.k, 26);
          const x = lerp(140, h.x, p), y = lerp(330 + i * 120, h.y, p);
          return <ChipG key={i} x={x} y={y} n={i + 1} r={lerp(42, 50, p)} o={P.l('0.24s', 10, i * 3)} glow={glow} />;
        })}
        {lines > 0 ? <g>
          <line x1={210} y1={600} x2={210 + (G7.cx - G7.w / 2 - 230) * lines} y2={600} stroke={C.slate} strokeWidth={4} />
          <line x1={1710} y1={600} x2={1710 - (1710 - G7.cx - G7.w / 2 - 20) * lines} y2={600} stroke={C.slate} strokeWidth={4} />
        </g> : null}
        {S.on('27.28s') ? <g opacity={P.l('27.28s', 10)}><Badge x={160} y={600} r={30} /><Badge x={1760} y={600} r={30} /></g> : null}
      </Svg>
      <Lbl at="1.20s" d={14} x={st[0].x - 300} y={150} w={500} a="right" s={30} c={C.violet} wt={800}>checkable requirements models</Lbl>
      <Lbl at="6.72s" d={14} x={st[3].x - 250} y={900} w={500} a="center" s={30} c={C.green} wt={800}>a monitor at runtime</Lbl>
      <Lbl at="12.64s" d={14} x={st[1].x - 250} y={150} w={500} a="center" s={30} c={C.gold} wt={800}>verify learned parts</Lbl>
      <Lbl at="15.36s" x={1220} y={480} w={260} a="right" s={26} c={C.green} it>or shield them</Lbl>
      <Lbl at="17.36s" d={14} x={G7.cx - 360} y={G7.cy + 40} w={720} a="center" s={30} c={C.text} wt={800}>formal methods inside MBSE, with agile habits</Lbl>
      <Lbl at="27.28s" x={40} y={672} w={240} a="center" s={26} c={C.slate} wt={700}>researchers</Lbl>
      <Lbl at="27.28s" x={1640} y={672} w={240} a="center" s={26} c={C.slate} wt={700}>practitioners</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S7-3 Title card
export const F34: React.FC = () => {
  const S = useS();
  const P = useP();
  const fade = 1 - P.l('s1', 10);
  const title = P.e('s1', 16);
  const draw = P.l('s1', 20);
  const smooth = P.e('s1', 22);
  const pts = Array.from({length: 121}, (_, i) => {
    const u = i / 120, x = 360 + 1200 * u;
    const y = 690 + (1 - smooth) * (16 * Math.sin(u * 40) + 10 * Math.sin(u * 17 + 1));
    return `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ');
  const lines: [string, string, string][] = [['0.00s', 'Model a little.', C.violet], ['1.36s', 'Simulate a little.', C.teal], ['2.80s', 'Formally verify a little.', C.violet]];
  return (
    <>
      {lines.map(([k, l, c], i) => S.on(k) ? (
        <div key={i} style={{position: 'absolute', left: 0, top: 330 + i * 110, width: 1920, textAlign: 'center', opacity: P.l(k, 10) * fade, transform: `translateY(${(1 - P.e(k, 12)) * 20}px)`, ...txt(64, 800, c)}}>{l}</div>
      ) : null)}
      {title > 0 ? <div style={{position: 'absolute', left: 0, top: 470, width: 1920, textAlign: 'center', opacity: title, transform: `scale(${lerp(0.94, 1, title)})`, ...txt(120, 800, C.text)}}>Model a Little</div> : null}
      {draw > 0 ? <Svg>
        <path d={pts} fill="none" stroke={C.teal} strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray={`${draw} 1`} />
      </Svg> : null}
    </>
  );
};
