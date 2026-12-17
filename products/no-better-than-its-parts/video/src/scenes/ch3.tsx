import React from 'react';
import {C, FONT, MONO, In, Card, Chip, T, H, Svg, Arrow, Node, Bar, rgba, useS, rnd, Fill} from '../kit';
import {Tick, Formula, sub} from './parts';

// ---------- S10: a capability is a function ----------
export const S10: React.FC = () => {
  const S = useS();
  const blob = (cx: number, col: string, at: string) => {
    const s = S.sp(at);
    if (!S.on(at)) return null;
    return (
      <g opacity={Math.min(1, s * 1.5)} transform={`translate(${cx},610) scale(${0.8 + 0.2 * s})`}>
        <ellipse rx={250} ry={190} fill={rgba(col, 0.1)} stroke={col} strokeWidth={4} />
        {Array.from({length: 9}, (_, i) => <circle key={i} cx={(rnd(at + 'x' + i) - 0.5) * 300} cy={(rnd(at + 'y' + i) - 0.5) * 220} r={9} fill={col} />)}
      </g>
    );
  };
  return (
    <Fill>
      <H sub="so that cards can be calculated with">A capability is a function</H>
      <In at="f" x={0} y={290} w={1920} from="pop">
        <Formula s={84} style={{textAlign: 'center'}}>
          <span style={{color: C.blue}}>f{sub('C')}</span>
          <span style={{opacity: S.lin('d', 8)}}> : <span style={{color: C.teal}}>D{sub('C')}</span></span>
          <span style={{opacity: S.lin('r', 8)}}> → <span style={{color: C.teal}}>R{sub('C')}</span></span>
        </Formula>
      </In>
      <Svg>
        {blob(520, C.teal, 'd')}
        {blob(1400, C.teal, 'r')}
        {[-70, 0, 70].map((dy, i) => <Arrow key={i} x1={760} y1={610 + dy} x2={1160} y2={610 + dy * 0.6} at="r" d={6 + i * 4} color={C.blue} w={5} bend={i === 1 ? 0 : dy > 0 ? 30 : -30} />)}
      </Svg>
      <In at="d" d={8} x={270} y={822} w={500}><T s={32} w={700} c={C.teal} center>domain</T><T s={28} w={500} c={C.dim} center>states of the world it works over</T></In>
      <In at="r" d={8} x={1150} y={822} w={500}><T s={32} w={700} c={C.teal} center>range</T><T s={28} w={500} c={C.dim} center>states it can produce</T></In>
      <In at="r" d={10} x={900} y={520} w={120} from="pop"><Formula s={54} c={C.blue} style={{textAlign: 'center'}}>f{sub('C')}</Formula></In>
      <In at="n" x={610} y={940} w={700} h={84}><Node color={C.amber} soft s={32}><span style={{fontFamily: MONO, fontWeight: 700}}>N{sub('C')}</span> &nbsp;constraints: conditions that must hold</Node></In>
    </Fill>
  );
};

// ---------- S11: a tatum makes it a contract ----------
export const S11: React.FC = () => {
  const S = useS();
  return (
    <Fill>
      <H color={C.gold} sub="example: the translation capability">A tatum makes it a contract</H>
      <In x={790} y={360} w={340} h={150} from="pop"><Node color={C.blue} s={44}>Translate</Node></In>
      <Svg>
        <Arrow x1={560} y1={435} x2={784} y2={435} at="assume" />
        <Arrow x1={1136} y1={435} x2={1360} y2={435} at="guar" />
        <Bar x={120} y={720} w={720} min={0} max={600} lo={50} hi={500} ticks={[0, 100, 200, 300, 400, 500, 600]} at="assume" d={8} color={C.teal} />
        <Bar x={1080} y={720} w={720} min={0} max={600} lo={43} hi={461} ticks={[0, 100, 200, 300, 400, 500, 600]} at="guar" d={8} color={C.gold} />
      </Svg>
      <In at="assume" x={120} y={390} w={430}><T s={26} w={700} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase'}}>Assumes</T><T s={36} w={700} c={C.teal}>commanded distance</T></In>
      <In at="assume" d={10} x={120} y={590}><Formula s={40} c={C.teal}>d{sub('d')} ∈ [50, 500] cm</Formula></In>
      <In at="guar" x={1370} y={390} w={430}><T s={26} w={700} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase'}}>Guarantees</T><T s={36} w={700} c={C.gold}>distance driven</T></In>
      <In at="guar" d={10} x={1080} y={590}><Formula s={40} c={C.gold}>d ∈ [43, 461] cm</Formula></In>
      <In at="simple" x={120} y={850} w={840} h={130}><Card color={C.gold} soft pad="18px 26px"><T s={34} w={700}>Simple case: a tatum is an interval of allowed values.</T></Card></In>
      <In at="real" x={1000} y={850} w={800} h={130}><Card color={C.slate} soft pad="18px 26px"><T s={32} w={600} c={C.dim}>Richer tatums for real data: still open work.</T></Card></In>
    </Fill>
  );
};

// ---------- S12: verified means four things ----------
const V = [
  ['Well defined', 'the same input gives the same expected result'],
  ['Tatums tested', 'and they hold in practice'],
  ['Behavior confirmed', 'by testing or by analysis'],
  ['Constraints accurate', 'they describe its real limits'],
];
export const S12: React.FC = () => (
  <Fill>
    <H color={C.green}>Verified means four things</H>
    {V.map(([a, b], i) => (
      <In key={i} at={`v${i + 1}`} x={100 + (i % 2) * 880} y={300 + Math.floor(i / 2) * 250} w={840} h={220} from={i % 2 ? 'right' : 'left'}>
        <Card color={C.green} pad="26px 34px">
          <T s={30} w={700} mono c={C.green}>{i + 1}</T>
          <T s={46} w={800}>{a}</T>
          <T s={32} w={500} c={C.dim} style={{marginTop: 6}}>{b}</T>
        </Card>
        <Tick x={770} y={62} at={`v${i + 1}`} d={10} size={56} />
      </In>
    ))}
    <In at="std" x={100} y={820} w={1720} h={150}>
      <Card color={C.blue} soft pad="22px 34px">
        <T s={34} w={600} lh={1.35}>How much evidence is enough? Each domain's experts decide.<br /><span style={{color: C.blue, fontWeight: 800}}>Stronger evidence for the parts → a stronger claim for the whole.</span></T>
      </Card>
    </In>
  </Fill>
);
