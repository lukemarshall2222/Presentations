import React from 'react';
import {C, FONT, MONO, In, Card, Chip, T, H, Svg, Arrow, Node, rgba, useS, rnd, Fill, interpolate, CL} from '../kit';
import {Bot, Tick} from './parts';

// ---------- S01: the hook ----------
const N_DOTS = 420;
const dots = Array.from({length: N_DOTS}, (_, i) => ({
  x: 900 + rnd('hx' + i) * 900, y: 150 + rnd('hy' + i) * 780, r: 5 + rnd('hr' + i) * 4, order: rnd('ho' + i),
  keep: rnd('hk' + i) < 0.055,
}));
const keepers = dots.filter(d => d.keep);
export const S01: React.FC = () => {
  const S = useS();
  const fill = S.lin('many', 40);
  const rule = S.ease('predict', 45);
  const picking = S.on('budget') && !S.on('predict', 30);
  const hop = Math.floor(S.f / 9);
  return (
    <Fill>
      <Svg>
        {dots.map((d, i) => {
          if (d.order > fill) return null;
          const gone = !d.keep && (d.x - 900) / 900 < rule * 1.15;
          const pop = interpolate(fill * 1.1 - d.order, [0, 0.08], [0, 1], CL);
          return <circle key={i} cx={d.x} cy={d.y} r={d.r * pop * (d.keep && rule > 0.9 ? 1.5 : 1)} fill={d.keep && rule > 0.5 ? C.green : C.blue} opacity={gone ? 0.13 : 0.85} />;
        })}
        {S.on('budget') ? [0, 1, 2].map(k => {
          const tgt = picking ? dots[Math.floor(rnd(`p${k}-${hop}`) * N_DOTS)] : keepers[(k * 5 + 2) % keepers.length];
          const s = S.sp('budget', k * 4);
          return <circle key={k} cx={tgt.x} cy={tgt.y} r={24 * s} fill="none" stroke={C.gold} strokeWidth={6} />;
        }) : null}
      </Svg>
      <In x={100} y={190} from="left"><T s={50} w={600} c={C.dim}>A robot to sweep a floor.</T></In>
      <In at="many" x={100} y={300} from="left">
        <T s={150} w={800} mono c={C.blue} lh={1}>{Math.round(1000 * S.ease('many', 34)).toLocaleString('en-US')}</T>
        <T s={50} w={700}>candidate designs</T>
      </In>
      <In at="budget" x={100} y={560} from="left">
        <div style={{display: 'flex', alignItems: 'baseline', gap: 24}}>
          <T s={150} w={800} mono c={C.gold} lh={1}>3</T>
          <T s={50} w={700}>you can afford to test</T>
        </div>
      </In>
      <In at="which" out="answer" x={100} y={770} from="pop" style={{transformOrigin: 'left center'}}><T s={96} w={800}>Which three?</T></In>
      <In at="answer" x={100} y={760} from="up"><T s={56} w={800} c={C.green}>Verify the parts once.</T></In>
      <In at="predict" x={100} y={840} from="up"><T s={56} w={800} c={C.green}>Predict the whole.</T></In>
    </Fill>
  );
};

// ---------- S02: title ----------
export const S02: React.FC = () => {
  const S = useS();
  const words = ['No', 'Better', 'Than', 'Its', 'Parts'];
  return (
    <Fill>
      <Svg>
        <Arrow x1={770} y1={300} x2={850} y2={300} at="title" d={6} />
        <Arrow x1={1070} y1={300} x2={1150} y2={300} at="title" d={12} />
      </Svg>
      {[0, 1, 2].map(k => <In key={k} at="title" d={k * 6} x={550 + k * 300} y={245} w={220} h={110} from="pop"><Node color={C.blue} s={40} style={{fontFamily: MONO}}>{['0.9', '0.8', '0.7'][k]}</Node></In>)}
      <div style={{position: 'absolute', left: 0, right: 0, top: 430, textAlign: 'center', fontFamily: FONT, fontSize: 150, fontWeight: 800, color: C.text, lineHeight: 1.05}}>
        {words.map((w, i) => {
          const s = S.sp('title', 4 + i * 4, {damping: 12});
          return <span key={i} style={{display: 'inline-block', marginRight: 34, transform: `translateY(${(1 - s) * 70}px)`, opacity: Math.min(1, s * 1.4), color: i === 4 ? C.blue : C.text}}>{w}</span>;
        })}
      </div>
      <In at="sub" x={0} y={650} w={1920}><T s={50} w={500} c={C.dim} center>Verifying an autonomous system, one capability at a time</T></In>
    </Fill>
  );
};

// ---------- S03: out of the cage ----------
export const S03: React.FC = () => {
  const S = useS();
  const move = S.ease('open', 40);
  const bx = 290 + move * 760, by = 430 + Math.sin(move * Math.PI) * -40;
  const cells = Array.from({length: 26 * 6}, (_, i) => i);
  const grow = S.lin('explode', 45);
  return (
    <Fill>
      <H>Out of the cage</H>
      <Svg>
        <rect x={110} y={300} width={400} height={260} rx={18} fill={rgba(C.slate, 0.06)} stroke={C.slate} strokeWidth={4} strokeDasharray="14 12" />
        <text x={130} y={600} fill={C.dim} fontFamily={FONT} fontSize={28} fontWeight={600}>structured cell, rigid task</text>
        {S.on('open') ? (
          <g opacity={S.lin('open', 12)}>
            <rect x={640} y={300} width={1170} height={260} rx={18} fill={rgba(C.teal, 0.05)} stroke={rgba(C.teal, 0.5)} strokeWidth={3} />
            <text x={660} y={600} fill={C.dim} fontFamily={FONT} fontSize={28} fontWeight={600}>open, unstructured, alongside people</text>
            {[[820, 360], [930, 500], [1260, 350], [1420, 480], [1600, 380], [1710, 500]].map(([px, py], i) => (
              <g key={i} opacity={S.lin('open', 10, 6 + i * 3)}>
                <circle cx={px} cy={py - 22} r={13} fill={C.amber} /><rect x={px - 15} y={py - 6} width={30} height={40} rx={13} fill={C.amber} />
              </g>
            ))}
          </g>
        ) : null}
        <Bot x={bx} y={by} s={1.5} />
      </Svg>
      {['cars', 'weapons', 'finance'].map((w, i) => <In key={w} at="stakes" d={i * 5} x={660 + i * 200} y={612} from="pop"><Chip color={C.red} size={30}>{w}</Chip></In>)}
      <In at="stakes" d={16} x={1290} y={617}><T s={34} w={700} c={C.red}>$ millions · lives</T></In>
      <In at="mono" x={110} y={740} w={400} h={230} from="pop">
        <Node color={C.slate} s={38} sub="tested as one sealed box">the whole system</Node>
      </In>
      <Svg>
        {S.on('explode') ? cells.map(i => {
          const cx = i % 26, cy = Math.floor(i / 26);
          const show = (cx + cy * 0.6) / 30 < grow;
          if (!show) return null;
          const tested = [3, 31, 60, 88, 120].includes(i);
          return <rect key={i} x={640 + cx * 45} y={740 + cy * 39} width={37} height={31} rx={6} fill={tested ? C.teal : 'none'} stroke={tested ? C.teal : rgba('#ffffff', 0.22)} strokeWidth={2} />;
        }) : null}
      </Svg>
      <In at="explode" d={30} x={1290} y={985} w={520}><T s={30} w={600} c={C.dim} style={{textAlign: 'right'}}><span style={{color: C.teal}}>■</span> tested &nbsp; □ still possible</T></In>
      <In at="mono" d={10} x={640} y={692}><T s={30} w={600} c={C.dim}>complex behavior × random environment</T></In>
    </Fill>
  );
};

// ---------- S04: split it up ----------
export const S04: React.FC = () => {
  const S = useS();
  const split = S.sp('parts');
  const join = S.ease('compose', 26);
  const piece = (k: number) => {
    const gx = (k % 2) * 2 - 1, gy = Math.floor(k / 2) * 2 - 1;
    const spread = 26 * split * (1 - join);
    return {x: 250 + gx * (72 + spread), y: 440 + gy * (56 + spread)};
  };
  return (
    <Fill>
      <H>Split it up</H>
      {[0, 1, 2, 3].map(k => {
        const p = piece(k);
        return (
          <div key={k} style={{position: 'absolute', left: p.x - 68, top: p.y - 52, width: 136, height: 104}}>
            <Node color={S.on('parts', 10 + k * 5) ? C.green : C.slate} s={30}>{S.on('parts') ? 'part' : ''}</Node>
            <Tick x={120} y={8} at="parts" d={10 + k * 5} size={38} />
          </div>
        );
      })}
      <In at="parts" x={110} y={600}><T s={28} w={600} c={C.dim}>verify small pieces separately…</T></In>
      <In at="compose" x={110} y={644}><T s={28} w={600} c={C.green}>…then combine the results</T></In>
      {['compositional verification', 'assume–guarantee contracts', 'proofs on state-space models'].map((t, i) => (
        <In key={t} at="limited" d={i * 5} x={600} y={330 + i * 86} from="right"><Chip color={C.slate} size={30}>{t}</Chip></In>
      ))}
      <In at="limited" d={18} x={600} y={600}><T s={28} w={600} c={C.amber}>each tied to one technology, one scope</T></In>
      <In at="need" x={1120} y={300} w={700} h={370} from="right">
        <Card color={C.blue}>
          <T s={26} w={700} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase'}}>What is missing</T>
          <T s={46} w={800} style={{marginTop: 6}}>A general framework</T>
          <T s={34} w={500} style={{marginTop: 26}}>• ignores how each piece is built</T>
          <T s={34} w={500} style={{marginTop: 14}}>• says when two systems are <span style={{color: C.violet, fontWeight: 800}}>similar</span></T>
        </Card>
      </In>
      <In at="similar" x={110} y={760} w={520} h={170} from="left"><Node color={C.blue} s={40} sub="capabilities, links, performance">System A</Node></In>
      <In at="similar" d={6} x={1300} y={760} w={520} h={170} from="right"><Node color={C.blue} s={40} sub="capabilities, links, performance">System B</Node></In>
      <Svg>
        <Arrow x1={660} y1={845} x2={880} y2={845} at="similar" d={10} color={C.violet} w={6} head={false} dash />
        <Arrow x1={1270} y1={845} x2={1050} y2={845} at="similar" d={10} color={C.violet} w={6} head={false} dash />
      </Svg>
      <In at="similar" d={12} x={870} y={770} w={190} from="pop"><T s={36} w={700} c={C.violet} center>how<br />similar?</T></In>
      <In at="similar" d={30} x={0} y={955} w={1920}><T s={32} w={600} c={C.dim} center>no shared description → nothing to measure</T></In>
    </Fill>
  );
};

// ---------- S05: five weaknesses, five fixes ----------
const WEAK = ['Categories fixed in advance', 'Defined by the technique used', 'Needs protected code', 'Whole system at once', 'Subjective expert ratings'];
const FIXES = ['Structure, not content', 'Function, not implementation', 'Interfaces only', 'Part by part', 'Measured data'];
export const S05: React.FC = () => {
  const S = useS();
  return (
    <Fill>
      <H color={S.on('flip') ? C.green : C.red}>{S.on('flip') ? 'Five weaknesses, five fixes' : 'Five weaknesses'}</H>
      {WEAK.map((w, i) => (
        <In key={i} at={`w${i + 1}`} dim={`f${i + 1}`} x={100} y={300 + i * 134} w={800} h={112} from="left">
          <Card color={C.red} pad="0 30px" style={{display: 'flex', alignItems: 'center', gap: 22}}>
            <T s={40} w={800} mono c={C.red}>{i + 1}</T><T s={38} w={700}>{w}</T>
          </Card>
        </In>
      ))}
      <Svg>{FIXES.map((_, i) => <Arrow key={i} x1={915} y1={356 + i * 134} x2={1005} y2={356 + i * 134} at={`f${i + 1}`} color={C.green} w={6} />)}</Svg>
      {FIXES.map((w, i) => (
        <In key={i} at={`f${i + 1}`} d={4} x={1020} y={300 + i * 134} w={800} h={112} from="right">
          <Card color={C.green} pad="0 30px" style={{display: 'flex', alignItems: 'center', gap: 22}}>
            <T s={38} w={700}>{w}</T>
          </Card>
          <Tick x={760} y={56} at={`f${i + 1}`} d={10} />
        </In>
      ))}
    </Fill>
  );
};
