import React from 'react';
import {C, FONT, MONO, In, Card, Chip, T, H, Svg, Arrow, Node, Num, Ring, rgba, useS, Fill} from '../kit';
import {Formula, sub, Tick, plot} from './parts';

// ---------- S22: the bound ----------
export const S22: React.FC = () => (
  <Fill>
    <H color={C.gold}>The parts bound the whole</H>
    <In at="assume" x={150} y={300} w={720} h={110} from="left"><Node color={C.blue} s={38}>the system works</Node></In>
    <In at="assume" d={6} x={150} y={600} w={720} h={110} from="left"><Node color={C.blue} s={38}>all its capabilities work</Node></In>
    <Svg>
      <Arrow x1={380} y1={416} x2={380} y2={594} at="assume" d={12} color={C.green} w={12} />
      <Arrow x1={640} y1={594} x2={640} y2={416} at="assume" d={20} color={C.dim} w={4} dash />
    </Svg>
    <In at="assume" d={14} x={120} y={460} w={200}><T s={28} w={700} c={C.green} style={{textAlign: 'right'}}>strong<br />evidence</T></In>
    <In at="assume" d={22} x={670} y={478} w={220}><T s={28} w={700} c={C.dim}>weaker<br />evidence</T></In>
    <In at="assume" d={30} x={150} y={750} w={720}><Formula s={32} c={C.dim} style={{textAlign: 'center'}}>p(C₁…Cₙ | S) ≥ p(S | C₁…Cₙ)</Formula></In>
    <In at="then" x={980} y={300} w={840} h={150} from="right">
      <Card color={C.blue} soft pad="0 34px" style={{display: 'flex', alignItems: 'center'}}><Formula s={52}>p(S) ≤ p(C₁, …, Cₙ)</Formula></Card>
    </In>
    <In at="prod" x={980} y={490} w={840} h={220} from="pop">
      <Card color={C.gold} pad="0 34px" style={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <Formula s={84} c={C.gold} style={{fontWeight: 700}}>p(S) ≤ ∏ p(C{sub('i')})</Formula>
      </Card>
    </In>
    <In at="prod" d={12} x={980} y={724} w={840}><T s={28} w={600} c={C.dim} center>for independently verified capabilities</T></In>
    <In at="equal" x={150} y={850} w={1670} h={120}>
      <Card color={C.amber} soft pad="0 34px" style={{display: 'flex', alignItems: 'center'}}><T s={34} w={700}>Equal only if integration adds no problems of its own: no mismatches, no delays.</T></Card>
    </In>
  </Fill>
);

// ---------- S23: pause 2 ----------
export const S23: React.FC = () => {
  const S = useS();
  return (
    <Fill>
      <H color={C.amber} sub="pause and work it out">Try it: the ceiling</H>
      {['0.9', '0.8', '0.7'].map((v, i) => <In key={v} at="q" d={i * 8} x={250 + i * 420} y={360} w={280} h={150} from="pop"><Node color={C.blue} s={64} style={{fontFamily: MONO}}>{v}</Node></In>)}
      <Svg>{[0, 1].map(i => <Arrow key={i} x1={536 + i * 420} y1={435} x2={664 + i * 420} y2={435} at="q" d={6 + i * 8} />)}</Svg>
      <In at="ask" x={250} y={590} w={1120}><Formula s={60}>p(system) ≤ <span style={{color: C.amber}}>{S.on('ans') ? '' : '?'}</span></Formula></In>
      <Ring x={1620} y={440} />
      <In at="ans" x={250} y={690} w={1420} h={160} from="pop">
        <Card color={C.green} pad="0 34px" style={{display: 'flex', alignItems: 'center'}}>
          <Formula s={70}>0.9 × 0.8 × 0.7 = <span style={{color: C.green, fontWeight: 700}}><Num at="ans" d={8} to={0.504} dp={3} /></span></Formula>
          <T s={36} w={600} c={C.dim} style={{marginLeft: 44}}>about half, at best</T>
        </Card>
      </In>
      <In at="moral" x={0} y={900} w={1920}><T s={40} w={800} center>Good parts can make a mediocre system. <span style={{color: C.green}}>You know before building it.</span></T></In>
    </Fill>
  );
};

// ---------- S24: close means similar, if continuous ----------
export const S24: React.FC = () => {
  const S = useS();
  const P = plot(190, 330, 900, 520, [-1, 1], [0, 1]);
  const f = (x: number) => 0.55 + 0.22 * Math.tanh(x * 1.2) + 0.06 * Math.sin(x * 3.2);
  const N = 80;
  const draw = S.ease('cont', 40);
  const pts = Array.from({length: Math.max(2, Math.round(N * draw))}, (_, i) => { const x = -1 + (2 * i) / (N - 1); return `${P.X(x)},${P.Y(f(x))}`; });
  const k = 0.42, t = 0.12, del = t / k;
  const cx = P.X(0), cy = P.Y(f(0));
  const cone = S.ease('lip', 20), band = S.ease('radius', 20);
  const nx = 0.17;
  return (
    <Fill>
      <H color={C.violet}>Does close mean similar?</H>
      <In at="notnec" x={1190} y={140} from="pop"><Chip color={C.red} size={34}>not necessarily</Chip></In>
      <Svg>
        <rect x={P.x} y={P.y} width={P.w} height={P.h} rx={14} fill={rgba('#000000', 0.25)} stroke={C.line} strokeWidth={2} />
        <text x={P.x + P.w / 2} y={P.y + P.h + 48} textAnchor="middle" fill={C.text} fontFamily={FONT} fontWeight={600} fontSize={28}>distance from our system →</text>
        <text transform={`translate(${P.x - 30},${P.y + P.h / 2}) rotate(-90)`} textAnchor="middle" fill={C.text} fontFamily={FONT} fontWeight={600} fontSize={28}>performance</text>
        {band > 0 ? <rect x={P.x} y={P.Y(f(0) + t)} width={P.w} height={P.Y(f(0) - t) - P.Y(f(0) + t)} fill={rgba(C.gold, 0.13)} opacity={band} /> : null}
        {band > 0 ? <rect x={P.X(-del * band)} y={P.y} width={P.X(del * band) - P.X(-del * band)} height={P.h} fill={rgba(C.green, 0.16)} stroke={C.green} strokeWidth={3} /> : null}
        {cone > 0 ? <path d={`M${P.X(-0.9 * cone)},${P.Y(f(0) + k * 0.9 * cone)} L${cx},${cy} L${P.X(0.9 * cone)},${P.Y(f(0) + k * 0.9 * cone)} M${P.X(-0.9 * cone)},${P.Y(f(0) - k * 0.9 * cone)} L${cx},${cy} L${P.X(0.9 * cone)},${P.Y(f(0) - k * 0.9 * cone)}`} fill="none" stroke={C.amber} strokeWidth={3} strokeDasharray="10 9" /> : null}
        {S.on('cont') ? <polyline points={pts.join(' ')} fill="none" stroke={C.violet} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" /> : null}
        <circle cx={cx} cy={cy} r={13} fill={C.text} />
        {S.on('use') ? <circle cx={P.X(nx)} cy={P.Y(f(nx))} r={13 * S.sp('use')} fill={C.green} stroke={C.bg} strokeWidth={3} /> : null}
        {band > 0.9 ? <text x={P.x + P.w - 12} y={P.Y(f(0) + t) + 30} textAnchor="end" fill={C.gold} fontFamily={MONO} fontSize={26}>± t</text> : null}
        {band > 0.9 ? <text x={cx} y={P.y + 34} textAnchor="middle" fill={C.green} fontFamily={MONO} fontSize={26}>t / k</text> : null}
        {cone > 0.9 ? <text x={P.X(0.9)} y={P.Y(f(0) + k * 0.9) - 10} textAnchor="end" fill={C.amber} fontFamily={MONO} fontSize={26}>slope ≤ k</text> : null}
      </Svg>
      <In x={cx - 110} y={cy + 20} w={220}><T s={24} w={700} center>our system</T></In>
      <In at="cont" x={1190} y={330} w={630} h={180} from="right"><Card color={C.violet} pad="20px 28px"><T s={38} w={800} c={C.violet}>Yes, if continuous</T><T s={30} w={500} lh={1.3}>small change in design,<br />small change in performance</T></Card></In>
      <In at="lip" x={1190} y={535} w={630} h={110} from="right"><Card color={C.amber} soft pad="0 28px" style={{display: 'flex', alignItems: 'center'}}><T s={30} w={600}>a bound <span style={{fontFamily: MONO, color: C.amber, fontWeight: 700}}>k</span> on how fast it changes</T></Card></In>
      <In at="radius" x={1190} y={670} w={630} h={150} from="pop"><Card color={C.green} pad="0 28px" style={{display: 'flex', alignItems: 'center', gap: 26}}><Formula s={58} c={C.green} style={{fontWeight: 700}}>δ ≤ t / k</Formula><T s={26} w={500} c={C.dim} lh={1.25}>the radius for<br />tolerance t</T></Card></In>
      <In at="use" x={1190} y={845} w={630}><T s={30} w={700} c={C.green}>cheaper part, inside the radius:<br />within tolerance, without building it</T></In>
      <In at="still" x={190} y={950} w={900}><T s={32} w={700} c={C.dim} center>Testing remains, on fewer candidates.</T></In>
    </Fill>
  );
};
