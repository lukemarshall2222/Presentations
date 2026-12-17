// Scenes for section 2: What nobody can write down (S2-1, S2-2)
import React from 'react';
import {C, FONT, MONO, rgba, useS, Svg, H} from '../kit';
import {Illus} from '../fx';
import {useP, txt, lerp, clamp01, Lab, Cap, Tick, Q, Rover, VBack, Out} from '../motifs';

// ---------------------------------------------------------------- S2-1 · Nobody can write the spec
const PROPS = ['dimensions', 'weight', 'hardness', 'electrical resistance', 'heat tolerance'];
const PK = ['5.84s', '6.88s', '7.52s', '8.40s', '9.72s'];
const THR = [0.62, 0.7, 0.55, 0.74, 0.66];
const RD = [0.4, 0.52, 0.33, 0.5, 0.44];

const Coupling: React.FC<{x: number; y: number; o?: number}> = ({x, y, o = 1}) => (
  <g transform={`translate(${x} ${y})`} opacity={o} stroke={C.slate} strokeWidth={4} fill="none" strokeLinejoin="round">
    <path d="M-110,-26 L-40,-26 L-40,26 L-110,26" fill={rgba(C.slate, 0.08)} />
    <rect x={-40} y={-44} width={64} height={88} rx={8} fill={rgba(C.slate, 0.14)} />
    <rect x={24} y={-36} width={56} height={72} rx={6} fill={rgba(C.slate, 0.1)} />
    <line x1={-8} y1={-44} x2={-8} y2={-66} /><circle cx={-8} cy={-72} r={7} />
    <line x1={-8} y1={44} x2={-8} y2={66} /><circle cx={-8} cy={72} r={7} />
    {[0, 1, 2, 3].map(k => <line key={k} x1={34 + k * 12} y1={-36} x2={34 + k * 12} y2={36} strokeWidth={2} opacity={0.6} />)}
  </g>
);

export const F07: React.FC = () => {
  const {S, e, l} = useP();
  const SX = 380, SY = 300, RH = 82;
  const thr = e('11.56s', 16), rd = e('12.24s', 18), ck = e('13.04s', 12);
  const q = e('15.84s', 14);
  const fan = e('23.76s', 30);
  const FAN = [[1110, 905], [1160, 770], [1300, 700], [1520, 700], [1660, 770], [1710, 905]];
  return (
    <>
      <H color={C.red} at="0.88s">1 · specification</H>
      <Out k="s4">
        {S.on('s1') ? (
          <Svg>
            <Coupling x={230} y={470} o={l('s1', 12)} />
          </Svg>
        ) : null}
        {S.on('s1') ? <Illus x={110} y={600} at="s1" /> : null}
        {S.on('s1') ? (
          <div style={{position: 'absolute', left: SX, top: SY, width: 580, height: 470, borderRadius: 16, border: `2.5px solid ${C.slate}`, background: C.panel, opacity: l('s1', 12)}}>
            <div style={{position: 'absolute', left: 20, top: 14, ...txt(26, 700, C.slate)}}>part</div>
            <div style={{position: 'absolute', left: 300, top: 14, ...txt(24, 600, C.dim)}}>threshold · reading</div>
          </div>
        ) : null}
        {PROPS.map((p, i) => (
          <Lab key={p} x={SX + 20} y={SY + 66 + i * RH} at={PK[i]} s={28} w={700}>{p}</Lab>
        ))}
        <Svg>
          {PROPS.map((_, i) => {
            if (!S.on(PK[i])) return null;
            const y = SY + 84 + i * RH, x0 = SX + 300, W = 200;
            return (
              <g key={i}>
                <line x1={x0} y1={y} x2={x0 + W} y2={y} stroke={C.line} strokeWidth={4} strokeLinecap="round" opacity={l(PK[i], 10)} />
                {thr > 0 ? <line x1={x0 + W * THR[i]} y1={y - 18} x2={x0 + W * THR[i]} y2={y + 18} stroke={C.slate} strokeWidth={4} opacity={thr} /> : null}
                {rd > 0 ? <circle cx={x0 + W * RD[i] * rd} cy={y} r={10} fill={C.teal} opacity={rd} /> : null}
                {ck > 0 ? <Tick x={x0 + W + 44} y={y} s={34} o={ck} /> : null}
              </g>
            );
          })}
        </Svg>
        {/* the behavior sheet */}
        {S.on('14.32s') ? (
          <div style={{position: 'absolute', left: 1040, top: SY, width: 760, height: 380, borderRadius: 16, border: `2.5px solid ${C.blue}`, background: C.panel, opacity: l('14.32s', 12), transform: `translateY(${(1 - S.sp('14.32s')) * 30}px)`}}>
            <div style={{position: 'absolute', left: 22, top: 14, ...txt(30, 800, C.blue)}}>behavior</div>
            <div style={{position: 'absolute', left: 300, top: 18, ...txt(24, 600, C.dim)}}>threshold · reading</div>
          </div>
        ) : null}
        {S.on('14.32s') ? (
          <Svg>
            <g opacity={l('14.32s', 12)}>
              {[0, 1, 2, 3, 4].map(i => {
                const y = SY + 90 + i * 60;
                return (
                  <g key={i}>
                    <line x1={1062} y1={y + 10} x2={1290} y2={y + 10} stroke={C.line} strokeWidth={3} strokeDasharray="8 10" />
                    <line x1={1340} y1={y + 10} x2={1520} y2={y + 10} stroke={C.line} strokeWidth={3} strokeDasharray="8 10" />
                    {q > 0 ? <Q x={1640} y={y + 4} s={40} o={clamp01(q * 5 - i)} /> : null}
                  </g>
                );
              })}
            </g>
            <Rover x={1410} y={985} s={1.05} o={l('14.32s', 12)} />
            {fan > 0 ? FAN.map(([fx, fy], k) => {
              const p = clamp01(fan * 6 - k);
              const x = lerp(1410, fx, p), y = lerp(925, fy, p);
              return <rect key={k} x={x - 62} y={y - 34} width={124} height={68} rx={14} fill="none" stroke={C.amber} strokeWidth={3} strokeDasharray="10 8" opacity={p} />;
            }) : null}
          </Svg>
        ) : null}
        {S.on('14.32s') ? <Illus x={1570} y={968} at="14.32s" /> : null}
        <Lab x={110} y={830} at="26.80s" s={34} w={600} maxW={860} c={C.text}>We use autonomy because we don't have enough information to write a clear specification.</Lab>
      </Out>
      <VBack n={1} at="s4" groups={[['37.28s', ['tL0', 'tL1', 'aL0', 'aL1']]]} fillAt="40.72s" hiL={[e('35.04s', 14), e('35.04s', 14, 4), 0, 0, 0]} />
    </>
  );
};

// ---------------------------------------------------------------- S2-2 · No tools for the parts: a hose lay with a gauge only at the pump
const LA = [700, 1420], LC = [520, 880, 1240, 1600], LU = [430, 610, 790, 970, 1150, 1330, 1510, 1690];
const YP = 350, YM = 410, YA = 480, YC = 620, YU = 760;
const Gauge: React.FC<{x: number; y: number; r?: number; o?: number; q?: number; needle?: number}> = ({x, y, r = 24, o = 1, q = 0, needle}) => (
  <g opacity={o}>
    <circle cx={x} cy={y} r={r} fill={C.panel2} stroke={C.slate} strokeWidth={3.5} />
    {needle !== undefined ? <line x1={x} y1={y} x2={x + Math.cos(needle) * r * 0.75} y2={y + Math.sin(needle) * r * 0.75} stroke={C.teal} strokeWidth={4} strokeLinecap="round" /> : null}
    {q > 0 ? <text x={x} y={y + r * 0.42} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={r * 1.2} fill={C.amber} opacity={q}>?</text> : null}
  </g>
);
export const F08: React.FC = () => {
  const {S, e, l} = useP();
  const lay = e('3.28s', 40);
  const gs = l('6.56s', 14);
  const qq = l('9.04s', 14);
  const as = e('10.80s', 20);
  const nq = l('22.44s', 14);
  // hose segments by depth: pump→manifold, manifold→A, A→C, C→U
  const seg = (x1: number, y1: number, x2: number, y2: number, a: number, b: number, k: string) => {
    const p = clamp01((lay - a) / (b - a));
    if (p <= 0) return null;
    const mx = x1, my = (y1 + y2) / 2;
    return <path key={k} d={`M${x1},${y1} C${mx},${my + 20} ${x2},${my - 20} ${x2},${y2}`} fill="none" stroke={C.slate} strokeWidth={9} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} opacity={0.9} />;
  };
  const dashA = (x1: number, y1: number, x2: number, y2: number, k: string) => {
    const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy);
    const ox = (-dy / L) * 22, oy = (dx / L) * 22;
    const sx = x1 + dx * 0.22 + ox, sy = y1 + dy * 0.22 + oy, ex = x1 + dx * 0.72 + ox, ey = y1 + dy * 0.72 + oy;
    const ang = Math.atan2(ey - sy, ex - sx) * 180 / Math.PI;
    return (
      <g key={k} opacity={as}>
        <line x1={sx} y1={sy} x2={lerp(sx, ex, as)} y2={lerp(sy, ey, as)} stroke={C.violet} strokeWidth={3} strokeDasharray="7 7" />
        <polygon points="0,0 -12,-6 -12,6" fill={C.violet} transform={`translate(${ex} ${ey}) rotate(${ang})`} />
      </g>
    );
  };
  return (
    <>
      <H color={C.red} at="0.96s">2 · analysis tools</H>
      <Out k="s3">
        <Svg>
          {S.on('s1') ? (
            <g opacity={l('s1', 12)}>
              <rect x={900} y={236} width={320} height={110} rx={14} fill={C.panel2} stroke={C.slate} strokeWidth={4} />
              <text x={930} y={300} fontFamily={FONT} fontWeight={700} fontSize={28} fill={C.slate}>pump</text>
              <Gauge x={1150} y={291} r={40} needle={-0.6} />
            </g>
          ) : null}
          {seg(1060, YP, 1060, YM, 0, 0.15, 'p')}
          {LA.map((x, i) => seg(1060, YM, x, YA, 0.15, 0.4, 'a' + i))}
          {LC.map((x, i) => seg(LA[i >> 1], YA, x, YC, 0.4, 0.7, 'c' + i))}
          {LU.map((x, i) => seg(LC[i >> 1], YC, x, YU, 0.7, 1, 'u' + i))}
          {lay > 0.12 ? <rect x={1030} y={YM - 14} width={60} height={28} rx={6} fill={C.panel2} stroke={C.slate} strokeWidth={3} /> : null}
          {LU.map((x, i) => lay >= 1 ? <path key={'n' + i} d={`M${x - 14},${YU + 24} L${x + 14},${YU + 24} L${x + 6},${YU + 56} L${x - 6},${YU + 56} Z`} fill={rgba(C.slate, 0.2)} stroke={C.slate} strokeWidth={3} /> : null)}
          {as > 0 ? [
            ...LA.map((x, i) => dashA(1060, YM, x, YA, 'da' + i)),
            ...LC.map((x, i) => dashA(LA[i >> 1], YA, x, YC, 'dc' + i)),
            ...LU.map((x, i) => dashA(LC[i >> 1], YC, x, YU, 'du' + i)),
          ] : null}
          {gs > 0 ? [...LA.map(x => [x, YA]), ...LC.map(x => [x, YC]), ...LU.map(x => [x, YU])].map(([x, y], k) => (
            <Gauge key={'g' + k} x={x} y={y} r={y === YU ? 20 : 24} o={clamp01(gs * 3 - k * 0.15)} q={qq} />
          )) : null}
          {nq > 0 ? LU.map((x, i) => <Q key={'q' + i} x={x} y={YU + 84} s={32} o={nq} />) : null}
        </Svg>
        {S.on('s1') ? <Illus x={900} y={186} at="s1" /> : null}
        <Lab x={1250} y={300} at="9.04s" s={32} c={C.text} w={700}>the whole</Lab>
        <Cap x={1470} y={396} at="10.80s" s={30} c={C.violet}>assumed from above</Cap>
        <Lab x={100} y={YA - 20} at="16.24s" s={32} w={700}>architecture</Lab>
        <Lab x={100} y={YC - 20} at="17.36s" s={32} w={700}>component</Lab>
        <Lab x={100} y={YU - 20} at="17.92s" s={32} w={700}>unit</Lab>
        {S.on('24.48s') ? (
          <div style={{position: 'absolute', left: 1600, top: 905, width: 240, height: 96, opacity: l('24.48s', 12), transform: `rotate(${1.5 * Math.sin(S.f / 14)}deg)`, transformOrigin: '160px -100px'}}>
            <svg width={300} height={140} style={{position: 'absolute', left: 0, top: -105, overflow: 'visible'}}><path d="M106,0 Q150,40 160,105" fill="none" stroke={C.slate} strokeWidth={2.5} /></svg>
            <div style={{position: 'absolute', inset: 0, borderRadius: 10, border: `2.5px solid ${C.violet}`, background: C.panel, padding: '8px 14px', boxSizing: 'border-box'}}>
              <div style={{...txt(24, 700, C.violet)}}>requirement</div>
              {[0, 1].map(k => <div key={k} style={{marginTop: 12, height: 0, borderTop: `2.5px dashed ${C.line}`}} />)}
            </div>
          </div>
        ) : null}
      </Out>
      <VBack n={2} at="s3" groups={[['28.48s', ['tL2', 'tL3', 'tL4']]]} fillAt={'28.48s'} />
    </>
  );
};
