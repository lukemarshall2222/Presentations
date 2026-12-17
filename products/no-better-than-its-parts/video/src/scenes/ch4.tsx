import React from 'react';
import {C, FONT, MONO, In, Card, Chip, T, H, Svg, Arrow, Node, Bar, Ring, rgba, useS, Fill, interpolate, CL} from '../kit';
import {Tick, Formula, sub, Bot} from './parts';

// ---------- S13: in sequence ----------
export const S13: React.FC = () => {
  const S = useS();
  const m = S.ease('induct', 26);
  return (
    <Fill>
      <H sub="the composition C = B ∘ A">In sequence: A, then B</H>
      <In at="seq" x={150} y={330} w={260} h={130} from="pop"><Node color={C.blue} s={50}>A</Node></In>
      <In at="seq" d={8} x={640} y={330} w={260} h={130} from="pop"><Node color={C.blue} s={50}>B</Node></In>
      <Svg>
        <Arrow x1={414} y1={395} x2={636} y2={395} at="seq" d={4} />
        <Bar x={150} y={640} w={750} min={0} max={10} lo={1} hi={6} ticks={[]} at="overlap" color={C.teal} label="range of A" />
        <Bar x={150} y={640} w={750} min={0} max={10} lo={4} hi={9} ticks={[]} at="overlap" d={8} color={C.blue} label="domain of B" below />
        {S.on('overlap', 18) ? <rect x={150 + 300} y={600} width={150} height={80} rx={12} fill={rgba(C.green, 0.18)} stroke={C.green} strokeWidth={4} opacity={S.lin('overlap', 8, 18)} /> : null}
      </Svg>
      <In at="overlap" x={150} y={500} w={750}><T s={30} w={700} c={C.dim} style={{letterSpacing: 1.5, textTransform: 'uppercase'}}>1 · They must overlap</T></In>
      <In at="overlap" d={20} x={150} y={740}><Formula s={38} c={C.green}>R{sub('A')} ∩ D{sub('B')} ≠ ∅</Formula></In>
      <In at="cons" x={150} y={840} w={750} h={130}>
        <Card color={C.amber} soft pad="16px 24px">
          <T s={26} w={700} c={C.dim} style={{letterSpacing: 1.5, textTransform: 'uppercase'}}>2 · Constraints hold together</T>
          <Formula s={36} c={C.amber}>N{sub('C')} = N{sub('A')} ∪ N{sub('B')}</Formula>
        </Card>
      </In>
      <In at="chain" x={1020} y={320} w={800}><T s={30} w={700} c={C.dim} style={{letterSpacing: 1.5, textTransform: 'uppercase'}}>When the contracts chain</T></In>
      {[['A assumes', C.teal], ['A guarantees', C.gold], ['B assumes', C.teal], ['B guarantees', C.gold]].map(([t, c], i) => (
        <In key={i} at="chain" d={6 + i * 7} x={1020 + (i % 2) * 400} y={390 + Math.floor(i / 2) * 150} w={360} h={84} from="pop"><Node color={c as string} soft s={32}>{t}</Node></In>
      ))}
      <Svg>
        <Arrow x1={1382} y1={432} x2={1418} y2={432} at="chain" d={12} color={C.gold} w={4} />
        <Arrow x1={1600} y1={478} x2={1200} y2={534} at="chain" d={18} color={C.green} w={5} />
        <Arrow x1={1382} y1={582} x2={1418} y2={582} at="chain" d={26} color={C.gold} w={4} />
      </Svg>
      <In at="chain" d={22} x={1250} y={486} w={300}><T s={24} w={700} c={C.green} center style={{background: C.bg, borderRadius: 8}}>is enough for</T></In>
      <In at="chain" d={30} x={1020} y={650} w={800}><T s={32} w={600} c={C.green}>meet A's assumptions → get B's guarantees</T></In>
      {[0, 1, 2, 3].map(i => {
        if (!S.on('induct')) return null;
        const x0 = 1020 + i * 205, x = x0 + (1327 - x0) * m;
        return <div key={i} style={{position: 'absolute', left: x, top: 770, width: 170 + m * 20, height: 110, opacity: S.lin('induct', 8) * (1 - m * m)}}><Node color={C.blue} s={36}>{`f${'₁₂₃₄'[i]}`}</Node></div>;
      })}
      {S.on('induct', 24) ? <In at="induct" d={24} x={1160} y={760} w={520} h={130} from="pop"><Node color={C.green} s={36} style={{fontFamily: MONO}}>f₄ ∘ f₃ ∘ f₂ ∘ f₁</Node></In> : null}
      <In at="induct" d={30} x={1020} y={910} w={800}><T s={30} w={600} c={C.dim} center>repeat the step: a whole chain becomes one function</T></In>
    </Fill>
  );
};

// ---------- S14: pause 1 ----------
export const S14: React.FC = () => {
  const S = useS();
  const sx = (v: number) => 260 + (v / 12) * 1400;
  return (
    <Fill>
      <H color={C.amber} sub="pause and decide">Try one: compose? chain?</H>
      <Svg>
        <Bar x={260} y={560} w={1400} min={0} max={12} lo={2} hi={6} ticks={[0, 2, 4, 6, 8, 10, 12]} at="q" color={C.gold} h={34} />
        <Bar x={260} y={518} w={1400} min={0} max={12} lo={4} hi={10} ticks={[]} axis={false} at="q2" color={C.teal} h={34} />
        {S.on('ans1') ? <rect x={sx(4)} y={468} width={sx(6) - sx(4)} height={100} rx={12} fill={rgba(C.green, 0.15)} stroke={C.green} strokeWidth={5} opacity={S.lin('ans1', 8)} /> : null}
        {S.on('ans2') ? (
          <g opacity={S.lin('ans2', 8)}>
            <circle cx={sx(3)} cy={539} r={15} fill={C.red} stroke={C.bg} strokeWidth={4} />
            <line x1={sx(3)} y1={520} x2={sx(3)} y2={450} stroke={C.red} strokeWidth={4} />
          </g>
        ) : null}
        {S.on('fix') ? <rect x={sx(4)} y={690} width={(sx(6) - sx(4)) * S.ease('fix', 18)} height={34} rx={17} fill={C.green} /> : null}
      </Svg>
      <In at="q" x={260} y={320} w={640}><T s={38} w={700} c={C.gold}>A guarantees: output in [2, 6]</T></In>
      <In at="q2" x={1020} y={320} w={640}><T s={38} w={700} c={C.teal} style={{textAlign: 'right'}}>B assumes: input in [4, 10]</T></In>
      <Ring x={1560} y={840} />
      <In at="ans2" x={sx(3) - 180} y={404} w={360}><T s={30} w={700} c={C.red} center>A may output 3</T></In>
      <In at="ans1" x={150} y={780} w={520} h={110} from="left"><Card color={C.green} pad="0 26px" style={{display: 'flex', alignItems: 'center'}}><T s={38} w={800}>They compose</T></Card><Tick x={470} y={55} at="ans1" d={8} size={52} /></In>
      <In at="ans2" x={700} y={780} w={640} h={110} from="left"><Card color={C.red} pad="0 26px" style={{display: 'flex', alignItems: 'center'}}><T s={38} w={800}>Contracts don't chain</T></Card><Tick x={590} y={55} at="ans2" d={8} size={52} bad /></In>
      <In at="fix" x={sx(6) + 24} y={684}><T s={32} w={700} c={C.green}>new, narrower tatum: [4, 6]</T></In>
      <In at="ans1" d={6} x={sx(4)} y={626} w={sx(6) - sx(4)}><T s={24} w={700} c={C.green} center>overlap</T></In>
    </Fill>
  );
};

// ---------- S15: in parallel ----------
export const S15: React.FC = () => {
  const S = useS();
  const snap = S.sp('snap');
  const vals = ['12', '0.4', 'on', '7', '3.1'];
  const loc = S.on('loc') && !S.on('con');
  return (
    <Fill>
      <H sub="capabilities that act at the same moment">In parallel</H>
      <In x={360} y={300} w={420} h={110} from="down"><Node color={C.blue} s={40}>C₁</Node></In>
      <In d={6} x={1140} y={300} w={420} h={110} from="down"><Node color={C.blue} s={40}>C₂</Node></In>
      {vals.map((v, i) => (
        <In key={i} at="shared" d={i * 4} x={335 + i * 260} y={520} w={210} h={110} from="pop">
          <Node color={C.teal} s={38} style={{fontFamily: MONO, boxShadow: loc && (i <= 2 || i >= 2) ? undefined : undefined}}>{S.on('snap', 4 + i * 2) ? v : ''}</Node>
        </In>
      ))}
      <Svg>
        {[0, 1, 2].map(i => <Arrow key={i} x1={440 + i * 260} y1={516} x2={500 + i * 70} y2={416} at="shared" d={10 + i * 3} w={4} color={S.on('loc') ? C.gold : C.teal} />)}
        {[2, 3, 4].map(i => <Arrow key={i} x1={440 + i * 260} y1={516} x2={1280 + (i - 2) * 70} y2={416} at="shared" d={14 + i * 3} w={4} color={S.on('loc') ? C.gold : C.teal} />)}
        {S.on('snap') ? <rect x={315} y={500} width={1290} height={150} rx={24} fill="none" stroke={C.text} strokeWidth={4} opacity={Math.min(1, snap * 1.5) * 0.8} transform={`translate(960,575) scale(${1.08 - 0.08 * snap}) translate(-960,-575)`} /> : null}
      </Svg>
      <In at="shared" d={20} x={315} y={662} w={640}><T s={28} w={600} c={C.dim}>one shared picture of the world</T></In>
      <In at="snap" x={955} y={662} w={650}><T s={28} w={700} c={C.text} style={{textAlign: 'right'}}>snapshot: one value for every data type</T></In>
      <In at="loc" x={100} y={740} w={840} h={170} from="left">
        <Card color={C.gold} pad="20px 30px"><T s={40} w={800} c={C.gold}>Locality</T><T s={30} w={500} lh={1.3}>cut down to what each capability sees,<br />the snapshot meets its requirements</T></Card>
      </In>
      <In at="con" x={980} y={740} w={840} h={170} from="right">
        <Card color={C.violet} pad="20px 30px"><T s={40} w={800} c={C.violet}>Consistency</T><T s={30} w={500} lh={1.3}>the pieces glue together one way only:<br />one input, one output</T></Card>
      </In>
      <In at="iff" x={100} y={930} w={840}><T s={28} w={600} c={C.red}>without it: no state of the world satisfies everyone</T></In>
      <In at="iff2" x={980} y={930} w={840}><T s={28} w={600} c={C.red}>without it: the result is not well defined</T></In>
      <In at="snap" d={20} x={1260} y={150} w={560}><T s={26} w={600} c={C.dim} style={{textAlign: 'right'}}>the formal tool: a <span style={{color: C.text}}>sheaf</span>,<br />local data glued into a global whole</T></In>
    </Fill>
  );
};

// ---------- S16: collapse and equivalence ----------
const GROUPS = ['sense', 'orient', 'plan', 'act'];
export const S16: React.FC = () => {
  const S = useS();
  const par = S.ease('par', 24), seq = S.ease('seq', 28), eq = S.sp('equiv');
  const gx = (g: number) => 160 + g * 250;
  const cx = 160 + 1.5 * 250;
  return (
    <Fill>
      <H>Collapse the graph</H>
      {GROUPS.map((g, gi) => {
        const x = gx(gi) + (cx - gx(gi)) * seq;
        return (
          <React.Fragment key={g}>
            <div style={{position: 'absolute', left: gx(gi) - 10, top: 300, width: 220, textAlign: 'center', fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.dim, letterSpacing: 1.5, textTransform: 'uppercase', opacity: 1 - seq}}>{g}</div>
            {[0, 1].map(k => {
              const y0 = 380 + k * 170, y = y0 + (465 - y0) * par;
              const hide = (k === 1 && par > 0.98) || seq > 0.98;
              if (hide) return null;
              return <div key={k} style={{position: 'absolute', left: x, top: y, width: 200, height: 120}}><Node color={par > 0.98 ? C.violet : C.blue} s={30}>{seq > 0.98 ? '' : par > 0.98 ? g : `${g[0]}${k + 1}`}</Node></div>;
            })}
          </React.Fragment>
        );
      })}
      <Svg>{[0, 1, 2].map(i => <Arrow key={i} x1={gx(i) + 204} y1={525} x2={gx(i + 1) - 4} y2={525} at={0} d={10 + i * 4} out="seq" w={4} />)}</Svg>
      {S.on('seq', 26) ? <In at="seq" d={26} x={cx - 110} y={440} w={420} h={170} from="pop"><Node color={C.green} s={38} sub="the whole system" style={{fontFamily: MONO}}>f : in → out</Node></In> : null}
      <In at="par" x={160} y={740} w={950}><T s={30} w={600} c={C.violet}>1 · merge the simultaneous ones in each group</T></In>
      <In at="seq" x={160} y={792} w={950}><T s={30} w={600} c={C.green}>2 · chain the groups into one function</T></In>
      <In at="equiv" x={1270} y={300} w={540} h={250} from="right">
        <Card color={C.slate} soft pad="18px 22px">
          <T s={24} w={700} c={C.dim} style={{letterSpacing: 1.5, textTransform: 'uppercase'}}>the same system, drawn differently</T>
          <div style={{display: 'flex', gap: 14, marginTop: 22, alignItems: 'center'}}>
            {['sense + orient', 'plan', 'act'].map((t, i) => <div key={i} style={{flex: i === 0 ? 1.6 : 1, height: 96}}><Node color={C.blue} s={24}>{t}</Node></div>)}
          </div>
        </Card>
      </In>
      <Svg><Arrow x1={1540} y1={556} x2={1540} y2={640} at="equiv" d={14} color={C.green} /></Svg>
      <In at="equiv" d={18} x={1330} y={650} w={420} h={150} from="pop"><Node color={C.green} s={38} sub="collapses to the same f" style={{fontFamily: MONO}}>f : in → out</Node></In>
      <In at="equiv" d={30} x={1130} y={870} w={700}><T s={36} w={800} c={C.green} style={{textAlign: 'right'}}>same function ⇒ equivalent graphs</T></In>
    </Fill>
  );
};

// ---------- S17: emergent behavior ----------
export const S17: React.FC = () => {
  const S = useS();
  const p = S.ease('steer', 90);
  // the cart curves from lower left up toward the lamp
  const a0 = -8, a1 = -62;
  const ang = a0 + (a1 - a0) * p;
  const bx = 260 + 430 * p + 60 * Math.sin(p * Math.PI), by = 860 - 330 * p * p - 40 * p;
  return (
    <Fill>
      <H color={C.violet} sub="behavior nobody wrote down">What about emergence?</H>
      <Svg>
        <g opacity={S.lin('brait', 10)}>
          <circle cx={900} cy={360} r={46} fill={C.gold} />
          {Array.from({length: 10}, (_, i) => {
            const a = (i / 10) * Math.PI * 2 + S.f / 90;
            return <line key={i} x1={900 + Math.cos(a) * 62} y1={360 + Math.sin(a) * 62} x2={900 + Math.cos(a) * 88} y2={360 + Math.sin(a) * 88} stroke={C.gold} strokeWidth={6} strokeLinecap="round" />;
          })}
        </g>
        {S.on('brait') ? (
          <g transform={`translate(${bx},${by}) rotate(${ang}) scale(${S.sp('brait')})`}>
            <rect x={-110} y={-70} width={220} height={140} rx={26} fill={rgba(C.blue, 0.25)} stroke={C.blue} strokeWidth={5} />
            <rect x={-104} y={-98} width={70} height={26} rx={8} fill={C.slate} /><rect x={-104} y={72} width={70} height={26} rx={8} fill={C.slate} />
            <circle cx={96} cy={-46} r={17} fill={C.gold} /><circle cx={96} cy={46} r={17} fill={C.gold} />
            <path d="M96,-46 C10,-46 10,85 -70,85" fill="none" stroke={C.teal} strokeWidth={5} />
            <path d="M96,46 C10,46 10,-85 -70,-85" fill="none" stroke={C.teal} strokeWidth={5} />
          </g>
        ) : null}
      </Svg>
      <In at="brait" d={10} x={100} y={960} w={900}><T s={28} w={600} c={C.dim}><span style={{color: C.gold}}>●</span> light sensors, cross-wired to the opposite <span style={{color: C.slate}}>■</span> wheels</T></In>
      <In at="steer" d={50} x={1000} y={330}><Chip color={C.gold} size={30}>it follows the light</Chip></In>
      <In at="noharm" x={1100} y={460} w={720} h={300} from="right">
        <Card color={C.green}>
          <T s={34} w={600} lh={1.3}>It appears while every capability stays within its verified performance.</T>
          <T s={40} w={800} c={C.green} style={{marginTop: 20}}>An addition. Guarantees still hold.</T>
        </Card>
      </In>
      <In at="scope" x={1100} y={790} w={720} h={110} from="right"><Card color={C.amber} soft pad="0 28px" style={{display: 'flex', alignItems: 'center'}}><T s={34} w={700}>But the framework does not predict it.</T></Card></In>
    </Fill>
  );
};
