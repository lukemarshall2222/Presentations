import React from 'react';
import {C, FONT, MONO, In, Card, Chip, T, H, Svg, Arrow, Node, rgba, useS, Fill, interpolate, CL} from '../kit';
import {CapCard, Tick} from './parts';

// ---------- S06: the capability card ----------
export const S06: React.FC = () => (
  <Fill>
    <H sub="what a part of the system does, seen from outside">A capability</H>
    <CapCard x={110} y={400} scale={1.3} name="Capability" comp="Component" input="Data" output="Data" cons="Constraint"
      aCap="def" aIO="io" aComp="component" aCons="constraint" />
    <In at="component" d={12} x={980} y={412} w={520}><T s={30} w={600} c={C.slate}>hardware or software<br />many ↔ many with capabilities</T></In>
    <In at="constraint" d={10} x={1040} y={902} from="right"><Chip color={C.amber} size={30}>max temperature</Chip></In>
    <In at="constraint" d={16} x={1340} y={902} from="right"><Chip color={C.amber} size={30}>assumed underwater</Chip></In>
    <In at="constraint" d={6} x={1040} y={850}><T s={26} w={700} c={C.dim} style={{letterSpacing: 1.5, textTransform: 'uppercase'}}>assumptions it works under</T></In>
  </Fill>
);

// ---------- S07: the tatum ----------
export const S07: React.FC = () => {
  const S = useS();
  const row = (y: number, inW: number, outW: number, good: boolean, at: string, d: number) => (
    <>
      <In at={at} d={d} x={1010} y={y} w={300} h={64} from="left">
        <div style={{width: inW, height: 44, marginLeft: 300 - inW, marginTop: 10, borderRadius: 22, background: rgba(C.teal, 0.8)}} />
      </In>
      <In at={at} d={d + 3} x={1340} y={y - 8} w={150} h={80} from="pop"><Node color={C.blue} s={28}>{good ? 'better' : 'worse'}</Node></In>
      <In at={at} d={d + 6} x={1520} y={y} w={300} h={64} from="right">
        <div style={{width: outW, height: 44, marginTop: 10, borderRadius: 22, background: rgba(C.teal, 0.8)}} />
      </In>
      {good ? <Tick x={1466} y={y - 4} at={at} d={d + 12} size={40} /> : null}
    </>
  );
  return (
    <Fill>
      <H color={C.gold} sub="a characteristic of data that describes its quality">The tatum</H>
      <In x={150} y={380} w={300} h={130} from="left"><Node color={C.teal} s={40}>Data</Node></In>
      <Svg><Arrow x1={300} y1={512} x2={300} y2={588} at="tatum" color={C.gold} w={5} head={false} /></Svg>
      <In at="tatum" x={130} y={590} w={340} h={110} from="pop"><Node color={C.gold} s={40}>Tatum</Node></In>
      {['an accuracy', 'a range', 'an error bound'].map((t, i) => (
        <In key={t} at="ex" d={i * 9} x={540} y={540 + i * 82} from="left"><Chip color={C.gold} size={32}>{t}</Chip></In>
      ))}
      <In at="ex" d={34} x={130} y={810} w={760}><T s={30} w={500} c={C.dim}>the measure differs for each type of data,<br />so it gets one general name</T></In>
      <In at="perf" x={1010} y={330} w={810}><T s={30} w={700} c={C.dim} style={{letterSpacing: 1.5, textTransform: 'uppercase'}}>Performance, defined</T></In>
      <In at="perf" d={6} x={1010} y={392} w={300}><T s={28} w={600} c={C.teal} style={{textAlign: 'right'}}>data it needs</T></In>
      <In at="perf" d={6} x={1520} y={392} w={300}><T s={28} w={600} c={C.teal}>data it gives</T></In>
      {row(470, 280, 90, false, 'perf', 12)}
      {row(610, 90, 280, true, 'better', 0)}
      <In at="better" d={16} x={1010} y={740} w={810} h={170}>
        <Card color={C.green} soft pad="22px 28px"><T s={36} w={700} lh={1.3}>More and better data out,<br />from less and poorer data in.</T></Card>
      </In>
    </Fill>
  );
};

// ---------- S08: the sweep card ----------
export const S08: React.FC = () => {
  const S = useS();
  return (
    <Fill>
      <H sub="one capability, written on the card">Example: sweeping</H>
      <CapCard x={130} y={390} scale={1.12} ring="noinside" name="Sweep" comp="Sweeper" input="Floor" output="Soil removal"
        inTat={<>floor type:<br />low-pile carpet<br />medium-pile carpet<br />hardwood</>} outTat="% removed"
        aCap={0} aComp="comp" aIn="in" aInTat="in" aOut="out" aOutTat="out" />
      <In at="noinside" x={1320} y={400} w={500} h={420} from="right">
        <Card color={C.gold}>
          <T s={26} w={700} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase'}}>Interface only</T>
          <T s={40} w={800} style={{marginTop: 8}} lh={1.2}>Nothing says how the brush works.</T>
          <T s={32} w={500} c={C.dim} style={{marginTop: 22}} lh={1.3}>No algorithms, no code:<br />nobody's trade secrets are needed.</T>
        </Card>
      </In>
    </Fill>
  );
};

// ---------- S09: linking cards ----------
export const S09: React.FC = () => {
  const S = useS();
  const open = S.sp('hier');
  const nx = [330, 800, 1270];
  return (
    <Fill>
      <H>Cards link into a system</H>
      {S.on('cons') ? <div style={{position: 'absolute', left: 290, top: 330, width: 1290, height: 300, borderRadius: 30, border: `3px dashed ${rgba(C.slate, 0.6)}`, opacity: S.lin('cons', 12)}} /> : null}
      <In at="cons" x={320} y={310}><T s={26} w={700} c={C.slate} style={{background: C.bg, padding: '0 10px'}}>the system</T></In>
      {['A', 'B', 'C'].map((n, i) => <In key={n} d={i * 5} x={nx[i]} y={400} w={240} h={130} from="pop"><Node color={C.blue} s={46}>{n}</Node></In>)}
      <Svg>
        <Arrow x1={574} y1={465} x2={796} y2={465} at="link" />
        <Arrow x1={1044} y1={465} x2={1266} y2={465} at="link" d={8} />
        <Arrow x1={110} y1={465} x2={326} y2={465} at="rule" color={C.teal} />
        <Arrow x1={1514} y1={465} x2={1740} y2={465} at="rule" d={8} color={C.teal} />
        <Arrow x1={1100} y1={580} x2={1000} y2={534} at="cons" d={6} color={C.amber} w={4} dash />
      </Svg>
      <In at="link" d={6} x={590} y={412} w={200}><T s={24} w={600} c={C.teal} center>output = input</T></In>
      <In at="rule" x={70} y={400} w={210}><T s={24} w={700} c={C.teal} center>from outside</T></In>
      <In at="cons" d={4} x={1090} y={552}><Chip color={C.amber} size={24}>satisfied inside ✓</Chip></In>
      <In at="cons" d={14} x={1090} y={311}><Chip color={C.amber} size={24}>or a constraint on the whole system</Chip></In>
      {S.on('hier') ? (
        <>
          <Svg>
            <path d={`M800,534 L${800 - 240 * open},${760} M1040,534 L${1040 + 240 * open},${760}`} stroke={rgba(C.blue, 0.6)} strokeWidth={3} strokeDasharray="8 8" fill="none" opacity={open} />
            <Arrow x1={800 - 240 + 204} y1={835} x2={800 - 240 + 268} y2={835} at="hier" d={14} w={4} />
            <Arrow x1={800 + 204 - 2} y1={835} x2={800 + 268 - 2} y2={835} at="hier" d={18} w={4} />
          </Svg>
          {['B₁', 'B₂', 'B₃'].map((n, i) => <In key={n} at="hier" d={6 + i * 4} x={560 + i * 270} y={780} w={200} h={110} from="pop"><Node color={C.blue} s={36}>{n}</Node></In>)}
          <In at="hier" d={20} x={1400} y={790} w={420}><T s={28} w={600} c={C.dim}>open a card into smaller cards,<br />as deep as you can still test</T></In>
        </>
      ) : null}
      <In at="cut" x={0} y={940} w={1920}><T s={38} w={800} c={C.green} center>Cut where the interface can be verified.</T></In>
    </Fill>
  );
};
