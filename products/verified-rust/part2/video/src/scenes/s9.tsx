// Scenes for section 9: Structs and enums
import React from 'react';
import {C, MONO, FONT, rgba, useS, H, Svg} from '../kit';
import {CodeCard, Ln} from '../verus';
import {Illus} from '../fx';
import {Strip, Abs, txt, mono, lerp, cl01, MBox, colX, lineY} from '../motifs';

/** Animation S9-1: a square on an arrow turns a quarter turn; i64::MIN falls off the line; the nudge. */
export const F26: React.FC = () => {
  const S = useS();
  const X = 100, Y = 250, s = 24;
  const L: Ln[] = [
    {t: 'struct Point { x: i64, y: i64 }', m: 'e'}, {t: '', m: ''}, {t: 'impl Point {', m: 'e'}, {t: '    spec fn len2(&self) -> int {', m: 's'}, {t: '        self.x * self.x + self.y * self.y', m: 's'}, {t: '    }', m: 's'}, {t: '}', m: 'e'}, {t: '', m: ''},
    {t: 'fn rotate_90(p: Point) -> (o: Point)', m: 'e'}, {t: '    requires p.y > i64::MIN,', m: 's'}, {t: '    ensures o.len2() == p.len2(),', m: 's'}, {t: '{', m: 'e'},
    {t: '    let o = Point { x: -p.y, y: p.x };', m: 'e'}, {t: '    assert((-p.y) * (-p.y) == p.y * p.y) by(nonlinear_arith);', m: 'p'}, {t: '    o', m: 'e'}, {t: '}', m: 'e'},
  ];
  const strike = (line: number, len: number, a: string, b: string, col = 4) => S.on(a) && !S.on(b) ? <div style={{position: 'absolute', left: colX(X, s, col), top: lineY(Y, s, line) + 17, width: len * s * 0.6, height: 3, background: C.red, opacity: S.lin(a, 8)}} /> : null;
  // geometry
  const OX = 1440, OY = 480, U = 52;
  const rot = S.ease('12.7s', 24);
  const sq = S.ease('8.1s', 16);
  const ghost = S.ease('15.6s', 18);
  const sqPath = (k: number) => `M0,0 L${3 * U * k},${-1 * U * k} L${(3 - 1) * U * k},${(-1 - 3) * U * k} L${-1 * U * k},${-3 * U * k} Z`;
  // number line
  const NL = S.on('s2') && !S.on('s3');
  const nlO = S.on('s2') ? S.lin('s2', 10) * (1 - S.lin('s3', 10)) : 0;
  const NX0 = 1080, NX1 = 1780, NY = 800;
  const flip = S.ease('17.9s', 40);
  const fall = S.ease('23.2s', 14);
  const mx = lerp(NX0, NX1 + 60, flip), my = NY - 20 - Math.sin(flip * Math.PI) * 90 + fall * 160;
  const nud = S.ease('29.7s', 14);
  return (
    <>
      <H color={C.blue}>Structs</H>
      <CodeCard x={X} y={Y} w={950} s={s} gut lines={L} hl={[{at: 's1', a: 9, b: 11, c: C.gold, until: 's2'}]} />
      {strike(10, 25, '16.5s', 's3')}{strike(14, 59, '24.5s', 's4')}
      <Svg>
        {/* grid */}
        {Array.from({length: 13}, (_, i) => i - 6).map(i => (
          <g key={i}>
            <line x1={OX + i * U} y1={OY - 5 * U} x2={OX + i * U} y2={OY + 5 * U} stroke={rgba(C.slate, i === 0 ? 0.6 : 0.15)} strokeWidth={i === 0 ? 2 : 1} />
            {Math.abs(i) <= 5 ? <line x1={OX - 6 * U} y1={OY + i * U} x2={OX + 6 * U} y2={OY + i * U} stroke={rgba(C.slate, i === 0 ? 0.6 : 0.15)} strokeWidth={i === 0 ? 2 : 1} /> : null}
          </g>
        ))}
        <g transform={`translate(${OX} ${OY})`}>
          {ghost < 1 && rot > 0 ? <path d={sqPath(1)} fill="none" stroke={C.violet} strokeWidth={2} strokeDasharray="8 6" opacity={0.6} transform={`rotate(${-90 * ghost})`} /> : null}
          <g transform={`rotate(${-90 * rot})`}>
            {sq > 0 ? <path d={sqPath(sq)} fill={rgba(C.violet, 0.25)} stroke={C.violet} strokeWidth={3} /> : null}
            <line x1={0} y1={0} x2={3 * U} y2={-U} stroke={C.blue} strokeWidth={6} strokeLinecap="round" />
            <circle cx={3 * U} cy={-U} r={9} fill={C.blue} />
          </g>
        </g>
        {nlO > 0 ? (
          <g opacity={nlO}>
            <line x1={NX0} y1={NY} x2={NX1} y2={NY} stroke={C.slate} strokeWidth={4} />
            {[NX0, (NX0 + NX1) / 2, NX1].map((x, i) => <line key={i} x1={x} y1={NY - 12} x2={x} y2={NY + 12} stroke={C.slate} strokeWidth={3} />)}
            <text x={NX0} y={NY + 44} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={24}>i64::MIN</text>
            <text x={(NX0 + NX1) / 2} y={NY + 44} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={24}>0</text>
            <text x={NX1} y={NY + 44} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={24}>i64::MAX</text>
            {S.on('17.9s') ? <circle cx={mx} cy={my} r={13} fill={C.red} opacity={1 - fall * 0.8} /> : null}
            {S.on('17.9s') ? <text x={mx} y={my - 22} textAnchor="middle" fill={C.red} fontFamily={MONO} fontSize={24} fontWeight={700} opacity={1 - fall}>-p.y</text> : null}
          </g>
        ) : null}
      </Svg>
      <Abs x={OX + 3 * U + 14} y={OY - U - 40} o={1 - rot}><span style={mono(26, C.blue, 700)}>p = (3, 1)</span></Abs>
      {rot > 0.9 ? <Abs x={OX - U - 210} y={OY - 3 * U - 50} o={cl01(rot * 10 - 9)}><span style={mono(26, C.blue, 700)}>o = (−1, 3)</span></Abs> : null}
      {sq > 0 ? <Abs x={OX + 60} y={OY - 5 * U - 44} o={sq}><span style={mono(26, C.violet, 700)}>len2 = 10</span></Abs> : null}
      {S.on('15.6s') ? <Abs x={OX - 6 * U} y={OY - 5 * U - 44} o={S.lin('15.6s', 10)}><span style={txt(26, 700, C.text)}>same size</span></Abs> : null}
      {S.on('22.2s') && NL ? <Abs x={NX0 - 20} y={NY + 70} o={S.lin('22.2s', 10)}><span style={txt(24, 600, C.dim)}>the most negative i64 has no positive twin</span></Abs> : null}
      {S.on('27.9s') && !S.on('s4') ? (
        <>
          <Abs x={1100} y={lerp(800, 820, nud) + 0} o={S.lin('27.9s', 10)} style={{padding: '6px 12px', borderRadius: 8, border: `2px solid ${C.teal}`}}><span style={mono(26, C.text, 600)}>(-p.y) * (-p.y)</span></Abs>
          <Abs x={1420} y={lerp(850, 820, nud)} o={S.lin('27.9s', 10)} style={{padding: '6px 12px', borderRadius: 8, border: `2px solid ${C.teal}`}}><span style={mono(26, C.text, 600)}>p.y * p.y</span></Abs>
          {nud > 0.5 ? <Abs x={1370} y={822} o={nud}><span style={mono(30, C.teal, 700)}>==</span></Abs> : null}
        </>
      ) : null}
      <Illus x={1640} y={112} t="for example" at={6} />
      <Strip w={950} items={[
        {at: '19.7s', until: '24.1s', err: 'possible arithmetic underflow/overflow', src: '    let o = Point { x: -p.y, y: p.x };', caret: [23, 4]},
        {at: '27.0s', until: '30.5s', err: 'postcondition not satisfied', src: '    ensures o.len2() == p.len2(),', caret: [12, 20], label: 'failed this postcondition'},
        {at: '31.9s', ok: 'verified'},
      ]} />
    </>
  );
};

const Cup: React.FC<{x: number; y: number; lift: number; label: string; c?: string}> = ({x, y, lift, label, c = C.slate}) => (
  <g transform={`translate(${x} ${y - lift * 120})`}>
    <path d="M-80,0 L80,0 L60,-150 L-60,-150 Z" fill="#3a404d" stroke={c} strokeWidth={4} />
    <rect x={-90} y={-8} width={180} height={14} rx={5} fill={c} />
    <text x={0} y={-66} textAnchor="middle" fill={C.text} fontFamily={FONT} fontSize={28} fontWeight={800}>{label}</text>
  </g>
);

/** Animation S9-2: a shell game: the variants are cups, the value is the ball under one of them. */
export const F27: React.FC = () => {
  const S = useS();
  const pB = S.on('s3') && !S.on('s4');
  const cupY = 600, CXs = [1080, 1350, 1620];
  const sh = S.on('1.8s') ? Math.sin(Math.PI * S.ease('1.8s', 26)) : 0;
  const pos = [CXs[0] + sh * 270, CXs[1] - sh * 270, CXs[2]];
  const tags = S.lin('5.5s', 10);
  const bev = [{l: 'Coffee', f: 'creamers: u8,\nsugar: bool'}, {l: 'Soda', f: 'flavor: u8'}, {l: 'Water', f: 'ice: bool'}];
  const life = [{l: 'Mammal', f: 'legs: int,\nhas_pocket: bool'}, {l: 'Arthropod', f: 'legs: int,\nwings: int'}, {l: 'Plant', f: 'leaves: int'}];
  const cups = pB ? life : bev;
  const liftA = pB ? 0 : (S.on('s4') ? S.ease('s4', 12) : S.ease('9.5s', 14) * (1 - S.ease('s3', 10)));
  const liftB = pB ? S.ease('18.4s', 14) : 0;
  const lift0 = pB ? liftB : liftA;
  const cream = S.on('31.0s') ? 1 : 0;
  return (
    <>
      <H color={C.blue}>Enums</H>
      <CodeCard x={100} y={250} w={760} s={24} gut lines={[
        {t: 'enum Beverage {', m: 'e'}, {t: '    Coffee { creamers: u8, sugar: bool },', m: 'e'}, {t: '    Soda { flavor: u8 },', m: 'e'}, {t: '    Water { ice: bool },', m: 'e'}, {t: '}', m: 'e'},
      ]} />
      {S.on('9.5s') ? <MBox x={100} y={500} o={S.lin('9.5s', 8)} c={C.violet} s={26} t={<>bev <b style={{color: C.teal}}>is</b> Coffee   <span style={{color: C.dim, fontSize: 22}}>(and !is)</span></>} /> : null}
      {S.on('14.0s') ? <MBox x={100} y={570} o={S.lin('14.0s', 8)} c={C.violet} s={26} t={<>bev<b style={{color: C.teal}}>-&gt;</b>creamers</>} /> : null}
      {S.on('17.2s') ? <MBox x={100} y={640} o={S.lin('17.2s', 8)} c={C.violet} s={24} t={<>l <b style={{color: C.teal}}>matches</b> Life::Mammal {'{ legs, .. }'} && legs == 4</>} /> : null}
      <CodeCard x={100} y={770} w={900} s={22} at="s4" gut lines={[
        {t: 'fn add_cream(bev: Beverage) -> (out: Beverage)', m: 'e'}, {t: '    requires bev is Coffee, bev->creamers < 255,', m: 's'}, {t: '    ensures out is Coffee, out->creamers == bev->creamers + 1,', m: 's'},
      ]} hl={[{at: '31.0s', a: 3, b: 3, c: C.gold}]} />
      {/* the table */}
      <div style={{position: 'absolute', left: 920, top: 610, width: 900, height: 40, borderRadius: 8, background: '#5a4632'}} />
      {pB && S.on('18.4s') ? <Abs x={1210} y={262} o={S.lin('18.4s', 10)}><span style={{...mono(26, '#e9e4d6', 600), fontStyle: 'italic'}}>Life::Mammal {'{ legs, .. }'}</span></Abs> : null}
      <Svg>
        {/* the ball or the kangaroo card under the first cup */}
        {!pB ? <circle cx={pos[0]} cy={cupY - 34} r={30} fill={C.gold} /> : null}
        {!pB ? <text x={pos[0]} y={cupY - 26} textAnchor="middle" fill={C.bg} fontFamily={MONO} fontSize={24} fontWeight={700}>bev</text> : null}
        {pB ? <g><rect x={CXs[0] - 70} y={cupY - 120} width={140} height={110} rx={10} fill="#f3efe6" /><text x={CXs[0]} y={cupY - 76} textAnchor="middle" fill="#2a2d35" fontFamily={FONT} fontSize={24} fontWeight={800}>kangaroo</text><text x={CXs[0]} y={cupY - 40} textAnchor="middle" fill="#2a2d35" fontFamily={MONO} fontSize={24}>legs: 2</text></g> : null}
        {cups.map((c, i) => <Cup key={c.l + i} x={pB ? CXs[i] : pos[i]} y={cupY} lift={i === 0 ? lift0 : 0} label={c.l} c={i === 0 && lift0 > 0.5 ? C.gold : C.slate} />)}
      </Svg>
      {cups.map((c, i) => (
        <Abs key={'t' + c.l} x={(pB ? CXs[i] : pos[i]) - 125} y={cupY + 60} w={250} o={pB ? 1 : tags} tr={`rotateX(${(1 - (pB ? 1 : tags)) * 80}deg)`} style={{textAlign: 'center', padding: '4px 6px', borderRadius: 8, background: rgba(C.slate, 0.12), border: `2px solid ${C.slate}`, boxSizing: 'border-box'}}>
          <span style={mono(22, C.text, 500)}>{i === 0 && !pB && S.on('31.0s') ? <>creamers: <span style={{color: C.gold}}>+1</span>,{'\n'}sugar: bool</> : c.f}</span>
        </Abs>
      ))}
      {!pB && S.on('9.5s') && !S.on('s4') ? <Abs x={CXs[0] - 120} y={cupY - 300} o={S.lin('9.5s', 10) * (1 - S.lin('s3', 8))}><span style={mono(26, C.green, 700)}>bev is Coffee ✓</span></Abs> : null}
      {!pB && S.on('14.0s') && !S.on('s3') ? <Abs x={CXs[0] + 80} y={cupY - 210} o={S.lin('14.0s', 10)}><span style={mono(26, C.gold, 700)}>↑ creamers</span></Abs> : null}
      {!pB && S.on('15.9s') ? <Abs x={1300} y={300} o={S.lin('15.9s', 10) * (1 - S.lin('s3', 8))}><span style={{...mono(26, C.dim, 600), textDecoration: 'line-through', textDecorationColor: C.red, textDecorationThickness: 3}}>match bev {'{ … }'}</span><span style={txt(24, 600, C.dim)}>  no need</span></Abs> : null}
      {pB && S.on('19.1s') ? <Abs x={CXs[0] + 80} y={cupY - 230} o={S.lin('19.1s', 10)}><span style={mono(28, C.gold, 700)}>legs = 2</span></Abs> : null}
      {pB && S.on('24.4s') ? <Abs x={960} y={790} o={S.lin('24.4s', 10)}><span style={mono(30, C.red, 700)}>legs == 4  ⇒  2 == 4: false</span><span style={txt(26, 700, C.dim)}>   not cuddly</span></Abs> : null}
      {S.on('s4') && S.on('31.0s') ? <Abs x={CXs[0] + 80} y={cupY - 230} o={S.lin('31.0s', 10)}><span style={mono(28, C.gold, 700)}>creamers + 1</span></Abs> : null}
      <Illus x={1560} y={900} t="shell game: illustration" at={6} />
      <Strip w={960} items={[{at: '32.0s', ok: 'verified'}]} />
      {void cream}
    </>
  );
};
void lerp;
