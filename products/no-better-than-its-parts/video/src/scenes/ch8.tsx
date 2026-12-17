import React from 'react';
import {C, FONT, MONO, In, Card, Chip, T, H, Svg, Arrow, Node, rgba, useS, rnd, gauss, Fill} from '../kit';
import {Tick} from './parts';

// ---------- S31: limits ----------
const LIM = [
  ['A simulation', 'with no integration problems'],
  ['Tatums are single intervals', 'real data needs more'],
  ['One environment', 'results hold where it was tested'],
  ['It trims the list', 'it does not replace testing'],
];
export const S31: React.FC = () => (
  <Fill>
    <H color={C.amber}>Keep the limits in view</H>
    {LIM.map(([a, b], i) => (
      <In key={i} at={`l${i + 1}`} x={100 + (i % 2) * 880} y={320 + Math.floor(i / 2) * 290} w={840} h={250} from={i % 2 ? 'right' : 'left'}>
        <Card color={C.amber} pad="30px 36px"><T s={34} w={700} mono c={C.amber}>{i + 1}</T><T s={48} w={800} lh={1.15}>{a}</T><T s={34} w={500} c={C.dim} style={{marginTop: 8}}>{b}</T></Card>
      </In>
    ))}
  </Fill>
);

// ---------- S32: proposed next ----------
const CL3 = [[220, 560, C.blue], [400, 660, C.violet], [250, 760, C.teal]] as const;
const CDOTS = Array.from({length: 45}, (_, i) => ({k: i % 3, sx: 130 + rnd('qx' + i) * 380, sy: 500 + rnd('qy' + i) * 330, dx: gauss('qa' + i) * 42, dy: gauss('qb' + i) * 36}));
export const S32: React.FC = () => {
  const S = useS();
  const cl = S.ease('cat', 50, 14);
  return (
    <Fill>
      <H sub="extensions that are proposed, not done">What is still open</H>
      {[['cat', 'A catalog, by clustering', C.blue], ['mod', 'A modularity measure', C.violet], ['cost', 'Cost', C.gold]].map(([cue, t, c], i) => (
        <In key={cue} at={cue} x={100 + i * 590} y={310} w={540} h={670}>
          <Card color={c} pad="24px 28px"><T s={38} w={800}>{t}</T></Card>
        </In>
      ))}
      <Svg>
        {S.on('cat') ? CDOTS.map((d, i) => {
          const tx = CL3[d.k][0] + d.dx, ty = CL3[d.k][1] + d.dy;
          return <circle key={i} cx={d.sx + (tx - d.sx) * cl} cy={d.sy + (ty - d.sy) * cl} r={9} fill={cl > 0.6 ? CL3[d.k][2] : C.slate} opacity={S.lin('cat', 10, 6)} />;
        }) : null}
        {S.on('mod') ? (
          <g opacity={S.lin('mod', 10, 6)}>
            {[0, 1, 2].map(i => <rect key={'c' + i} x={740} y={480 + i * 110} width={170} height={70} rx={14} fill={rgba(C.blue, 0.25)} stroke={C.blue} strokeWidth={3} />)}
            {[0, 1].map(i => <rect key={'k' + i} x={1020} y={535 + i * 110} width={170} height={70} rx={14} fill={rgba(C.slate, 0.2)} stroke={C.slate} strokeWidth={3} />)}
            {[[0, 0], [1, 0], [1, 1], [2, 1]].map(([a, b], i) => <line key={i} x1={910} y1={515 + a * 110} x2={1020} y2={570 + b * 110} stroke={C.teal} strokeWidth={4} />)}
            <text x={825} y={460} textAnchor="middle" fill={C.blue} fontFamily={FONT} fontWeight={700} fontSize={24}>capabilities</text>
            <text x={1105} y={515} textAnchor="middle" fill={C.slate} fontFamily={FONT} fontWeight={700} fontSize={24}>components</text>
          </g>
        ) : null}
        {S.on('cost') ? (
          <g opacity={S.lin('cost', 10, 6)}>
            {[150, 100, 50].map((r, i) => <circle key={i} cx={1550} cy={640} r={r * S.sp('cost', 6 + i * 5)} fill={rgba(C.gold, 0.06 + i * 0.05)} stroke={C.gold} strokeWidth={3} />)}
            <circle cx={1550} cy={640} r={12} fill={C.gold} />
            <circle cx={1640} cy={585} r={12} fill={C.green} stroke={C.bg} strokeWidth={3} />
          </g>
        ) : null}
      </Svg>
      <In at="cat" d={50} x={128} y={860} w={490}><T s={28} w={500} c={C.dim} lh={1.3}>sorted by this same distance;<br />people name the clusters afterward</T></In>
      <In at="mod" d={12} x={718} y={860} w={490}><T s={28} w={500} c={C.dim} lh={1.3}>from how capabilities map<br />onto components</T></In>
      <In at="cost" d={12} x={1308} y={860} w={490}><T s={28} w={500} c={C.dim} lh={1.3}>how close to the target<br />can you afford to get?</T></In>
    </Fill>
  );
};

// ---------- S33: recap ----------
const REC = [
  ['Describe', 'a system as capabilities, by their interfaces', C.blue],
  ['Verify', 'each one once: a function with a contract', C.gold],
  ['Compose', 'in sequence and in parallel, into one function', C.teal],
  ['Measure', 'distance: capabilities, connections, performance', C.violet],
  ['Bound', 'the whole by the product of its parts', C.green],
];
export const S33: React.FC = () => {
  const S = useS();
  const end = S.ease('end', 20);
  return (
    <Fill>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - 0.9 * end, transform: `scale(${1 - 0.04 * end})`}}>
        <H color={C.green}>Recap</H>
        {REC.map(([a, b, c], i) => (
          <In key={i} at={`r${i + 1}`} x={100} y={290 + i * 138} w={1720} h={116} from="left">
            <Card color={c} pad="0 34px" style={{display: 'flex', alignItems: 'center', gap: 30}}>
              <T s={44} w={800} mono c={c}>{i + 1}</T><T s={46} w={800} style={{minWidth: 250}}>{a}</T><T s={36} w={500} c={C.dim}>{b}</T>
            </Card>
          </In>
        ))}
      </div>
      <In at="end" x={0} y={400} w={1920} from="pop"><T s={104} w={800} center lh={1.1}>A system is no better<br />than its <span style={{color: C.blue}}>parts</span>.</T></In>
      <In at="end2" x={0} y={690} w={1920}><T s={46} w={600} c={C.dim} center>Verify those, and you know where to spend your tests.</T></In>
    </Fill>
  );
};
