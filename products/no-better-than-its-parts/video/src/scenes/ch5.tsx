import React from 'react';
import {C, FONT, MONO, In, Card, Chip, T, H, Svg, Arrow, Node, Bar, Num, rgba, useS, Fill} from '../kit';
import {Formula, sub} from './parts';

const Mini: React.FC<{x: number; y: number; n: number; skew?: boolean; label: string}> = ({x, y, n, skew, label}) => (
  <>
    <In x={x} y={y} w={520} h={230} from="pop"><Card color={C.blue} soft pad={0} /></In>
    <In d={4} x={x + 20} y={y - 44}><T s={34} w={800}>{label}</T></In>
    {Array.from({length: n}, (_, i) => <In key={i} d={6 + i * 3} x={x + 34 + i * (452 / n)} y={y + 70 + (skew && i % 2 ? 46 : 0)} w={452 / n - 26} h={76} from="pop"><Node color={C.blue} s={24}>{''}</Node></In>)}
  </>
);

// ---------- S18: three parts ----------
export const S18: React.FC = () => (
  <Fill>
    <H color={C.violet}>How far apart are two systems?</H>
    <Mini x={150} y={350} n={4} label="System 1" />
    <Mini x={1250} y={350} n={3} skew label="System 2" />
    <Svg>
      <Arrow x1={960} y1={465} x2={690} y2={465} at={0} d={16} color={C.violet} w={7} />
      <Arrow x1={960} y1={465} x2={1230} y2={465} at={0} d={16} color={C.violet} w={7} />
    </Svg>
    <In d={22} x={760} y={376} w={400} from="pop"><Formula s={50} c={C.violet} style={{textAlign: 'center'}}>d(S₁, S₂)</Formula></In>
    <In at="three" x={0} y={640} w={1920}><T s={30} w={700} c={C.dim} center style={{letterSpacing: 2, textTransform: 'uppercase'}}>three parts</T></In>
    {[['a', 'Capabilities', 'which ones each has'], ['b', 'Connectedness', 'how well they link'], ['c', 'Performance', 'how well they do']].map(([cue, a, b], i) => (
      <In key={cue} at={cue} x={150 + i * 560} y={710} w={500} h={220}>
        <Card color={C.violet} pad="24px 30px"><T s={34} w={700} mono c={C.violet}>{i + 1}</T><T s={46} w={800}>{a}</T><T s={30} w={500} c={C.dim}>{b}</T></Card>
      </In>
    ))}
  </Fill>
);

// ---------- S19: capabilities ----------
export const S19: React.FC = () => {
  const S = useS();
  const dot = (x: number, y: number, c: string, d: number) => { const s = S.sp('sets', d); return S.on('sets', d) ? <circle cx={x} cy={y} r={24 * s} fill={c} /> : null; };
  return (
    <Fill>
      <H color={C.violet} sub="which capabilities does each system have?">Part 1: capabilities</H>
      <Svg>
        <circle cx={420} cy={620} r={250} fill={rgba(C.blue, 0.1)} stroke={C.blue} strokeWidth={5} />
        <circle cx={700} cy={620} r={250} fill={rgba(C.violet, 0.1)} stroke={C.violet} strokeWidth={5} />
        {dot(290, 620, C.blue, 12)}{dot(830, 620, C.violet, 16)}
        {dot(560, 520, C.green, 0)}{dot(560, 620, C.green, 4)}{dot(560, 720, C.green, 8)}
      </Svg>
      <In x={220} y={318}><T s={34} w={800} c={C.blue}>System 1</T></In>
      <In x={760} y={318}><T s={34} w={800} c={C.violet}>System 2</T></In>
      <In at="sets" d={20} x={460} y={890} w={200}><T s={30} w={700} c={C.green} center>shared: 3</T></In>
      <In at="sets" d={30} x={130} y={940} w={860}><T s={30} w={600} c={C.dim} center>in either: 5</T></In>
      <In at="formula" x={1080} y={340} w={740} h={210} from="right">
        <Card color={C.violet} pad="26px 34px">
          <div style={{display: 'flex', alignItems: 'center', gap: 20, fontFamily: MONO, fontSize: 50, color: C.text}}>
            <span style={{color: C.violet}}>d{sub('C')}</span> = 1 −
            <span style={{display: 'inline-flex', flexDirection: 'column', alignItems: 'center', fontSize: 38}}>
              <span style={{color: C.green}}>shared</span><span style={{width: '100%', height: 4, background: C.text, margin: '6px 0'}} /><span style={{color: C.dim}}>in either</span>
            </span>
          </div>
        </Card>
      </In>
      <In at="ex" x={1080} y={590} w={740} h={150} from="right">
        <Card color={C.gold} soft pad="24px 34px"><Formula s={58}>1 − 3/5 = <span style={{color: C.gold, fontWeight: 700}}><Num at="ex" d={8} to={0.4} dp={1} /></span></Formula></Card>
      </In>
      <In at="ends" x={1080} y={790} w={355} h={130}><Card color={C.slate} soft pad="16px 22px"><T s={30} w={600} c={C.dim}>identical sets</T><Formula s={40}>→ 0</Formula></Card></In>
      <In at="ends2" x={1465} y={790} w={355} h={130}><Card color={C.slate} soft pad="16px 22px"><T s={30} w={600} c={C.dim}>nothing in common</T><Formula s={40}>→ 1</Formula></Card></In>
    </Fill>
  );
};

// ---------- S20: connectedness ----------
export const S20: React.FC = () => {
  const S = useS();
  const scores = [1.0, 0.8, 1.0];
  return (
    <Fill>
      <H color={C.violet} sub="does each output fit the next input?">Part 2: connectedness</H>
      {['C₁', 'C₂', 'C₃', 'C₄'].map((n, i) => <In key={n} d={i * 4} x={150 + i * 440} y={330} w={220} h={120} from="pop"><Node color={C.blue} s={42}>{n}</Node></In>)}
      <Svg>
        {[0, 1, 2].map(i => <Arrow key={i} x1={374 + i * 440} y1={390} x2={586 + i * 440} y2={390} at="pipe" d={i * 5} color={scores[i] < 1 ? C.amber : C.teal} />)}
        <Bar x={150} y={640} w={640} min={0} max={10} lo={2} hi={8} at="pipe" d={12} color={C.teal} label="what C₂ sends" ticks={[]} />
        <Bar x={150} y={640} w={640} min={0} max={10} lo={2} hi={9.5} at="pipe" d={20} color={C.blue} label="what C₃ needs" below ticks={[]} />
      </Svg>
      {scores.map((v, i) => <In key={i} at="pipe" d={26 + i * 5} x={410 + i * 440} y={318} w={140}><T s={32} w={700} mono c={v < 1 ? C.amber : C.teal} center>{v.toFixed(1)}</T></In>)}
      <In at="pipe" d={30} x={150} y={740} w={640}><Formula s={36} c={C.amber}>overlap / union = 0.8</Formula></In>
      <In at="avg" x={900} y={540} w={920} h={130} from="right">
        <Card color={C.violet} pad="0 30px" style={{display: 'flex', alignItems: 'center'}}><Formula s={44}><span style={{color: C.violet}}>β</span> = (1.0 + 0.8 + 1.0) / 3 = <span style={{color: C.violet, fontWeight: 700}}><Num at="avg" d={8} to={0.93} /></span></Formula></Card>
      </In>
      <In at="diff" x={900} y={700} w={920} h={130} from="right">
        <Card color={C.violet} soft pad="0 30px" style={{display: 'flex', alignItems: 'center'}}><Formula s={44}><span style={{color: C.violet}}>d{sub('β')}</span> = | β(S₁) − β(S₂) |</Formula></Card>
      </In>
      <In at="bonus" x={150} y={870} w={1670} h={110}>
        <Card color={C.amber} soft pad="0 30px" style={{display: 'flex', alignItems: 'center'}}><T s={34} w={700}><span style={{color: C.amber, fontFamily: MONO}}>β &lt; 1</span> &nbsp;is a design warning: a missing input, or an output nobody uses.</T></Card>
      </In>
    </Fill>
  );
};

// ---------- S21: performance, the sum, the caution ----------
export const S21: React.FC = () => {
  const S = useS();
  const sx = (v: number) => 150 + ((v - 0.4) / 0.5) * 800;
  return (
    <Fill>
      <H color={C.violet} sub="one capability, in one environment, in two systems">Part 3: performance</H>
      <Svg>
        <Bar x={150} y={520} w={800} min={0.4} max={0.9} lo={0.5} hi={0.6} ticks={[0.4, 0.5, 0.6, 0.7, 0.8, 0.9]} dp={1} at="interval" color={C.blue} label="in System 1" h={30} />
        <Bar x={150} y={590} w={800} min={0.4} max={0.9} lo={0.55} hi={0.75} axis={false} at="interval" d={10} color={C.violet} label="in System 2" below h={30} />
        {S.on('haus') ? (
          <g opacity={S.lin('haus', 10)}>
            <line x1={sx(0.5)} y1={710} x2={sx(0.55)} y2={710} stroke={C.dim} strokeWidth={6} />
            <text x={sx(0.525)} y={750} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={28}>0.05</text>
          </g>
        ) : null}
        {S.on('haus', 18) ? (
          <g opacity={S.lin('haus', 10, 18)}>
            <line x1={sx(0.6)} y1={710} x2={sx(0.75)} y2={710} stroke={C.gold} strokeWidth={8} />
            <text x={sx(0.675)} y={752} textAnchor="middle" fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={34}>0.15</text>
          </g>
        ) : null}
      </Svg>
      <In at="interval" d={16} x={150} y={330} w={800}><T s={30} w={600} c={C.dim}>performance interval: worst to best</T></In>
      <In at="haus" d={30} x={150} y={772} w={900}><T s={28} w={600}>the larger end-gap is the distance; <span style={{color: C.dim}}>add over shared capabilities</span></T></In>
      <In at="sum" x={1040} y={330} w={780} h={300} from="right">
        <Card color={C.violet} pad="26px 30px">
          <T s={26} w={700} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase'}}>The distance</T>
          <Formula s={40} style={{marginTop: 16}}><span style={{color: C.violet, fontWeight: 700}}>d</span> = κ{sub('C')}·d{sub('C')} + κ{sub('β')}·d{sub('β')} + κ{sub('p')}·d{sub('p')}</Formula>
          <T s={30} w={500} c={C.dim} style={{marginTop: 20}}>weights between 0 and 1</T>
          <T s={34} w={800} c={C.green} style={{marginTop: 6}}>a true metric</T>
        </Card>
      </In>
      <In at="caveat" x={150} y={830} w={1670} h={140}>
        <Card color={C.amber} pad="0 34px" style={{display: 'flex', alignItems: 'center'}}>
          <T s={36} w={700} lh={1.3}>One fixed environment. <span style={{color: C.amber}}>No carrying performance over to an untested one.</span></T>
        </Card>
      </In>
    </Fill>
  );
};
