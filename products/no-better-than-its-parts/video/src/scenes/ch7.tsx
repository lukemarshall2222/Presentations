import React from 'react';
import {C, FONT, MONO, In, Card, Chip, T, H, Svg, Arrow, Node, Num, rgba, useS, rnd, gauss, Fill, interpolate, CL} from '../kit';
import {Formula, sub, Tick, plot, Axes, lawnPath, Path, Bot} from './parts';

const G = {plan: [110, 520], trans: [540, 360], rot: [540, 680], sweep: [970, 520]} as const;
const NW = 300, NH = 130;

// ---------- S25: four capabilities ----------
export const S25: React.FC = () => {
  const pts = lawnPath(1400, 380, 400, 480, 6);
  return (
    <Fill>
      <H sub="deliberately simple: four capabilities">The sweeping robot</H>
      <In at="plan" x={G.plan[0]} y={G.plan[1]} w={NW} h={NH} from="pop"><Node color={C.blue} s={36} sub="room size, sweeper width → commands">Path planner</Node></In>
      <In at="trans" x={G.trans[0]} y={G.trans[1]} w={NW} h={NH} from="pop"><Node color={C.blue} s={36} sub="drive a commanded distance">Translation</Node></In>
      <In at="rot" x={G.rot[0]} y={G.rot[1]} w={NW} h={NH} from="pop"><Node color={C.blue} s={36} sub="turn a commanded angle">Rotation</Node></In>
      <In at="sweep" x={G.sweep[0]} y={G.sweep[1]} w={NW} h={NH} from="pop"><Node color={C.blue} s={36} sub="remove soil, by floor type">Sweeping</Node></In>
      <Svg>
        <Arrow x1={414} y1={560} x2={536} y2={440} at="trans" d={4} bend={-20} />
        <Arrow x1={414} y1={610} x2={536} y2={730} at="rot" d={4} bend={20} />
        <Arrow x1={844} y1={440} x2={966} y2={560} at="sweep" d={4} bend={-20} />
        <Arrow x1={844} y1={730} x2={966} y2={610} at="sweep" d={8} bend={20} />
        <Arrow x1={1274} y1={585} x2={1350} y2={585} at="sweep" d={12} />
        <rect x={1380} y={360} width={440} height={520} rx={16} fill={rgba(C.slate, 0.06)} stroke={C.slate} strokeWidth={4} />
        <Path pts={pts} at="plan" d={6} dur={110} color={rgba(C.teal, 0.75)} w={44} />
        <Path pts={pts} at="plan" d={6} dur={110} color={C.text} w={3} />
      </Svg>
      <In x={1380} y={900} w={440}><T s={28} w={600} c={C.dim} center>a rectangular room, no obstacles</T></In>
      <In at="plan" d={20} x={1380} y={310} w={440}><T s={28} w={700} c={C.teal} center>lawnmower pattern</T></In>
    </Fill>
  );
};

// ---------- S26: measured error models ----------
export const S26: React.FC = () => {
  const S = useS();
  const drv = S.ease('tex', 30);
  const turn = S.ease('r', 30);
  const ideal = lawnPath(1010, 760, 330, 230, 6), bent = lawnPath(1470, 760, 330, 230, 6, 0.93, 0.917);
  const arc = (deg: number, r: number) => { const a = (-deg * Math.PI) / 180; return `M${r},0 A${r},${r} 0 0 0 ${Math.cos(a) * r},${Math.sin(a) * r}`; };
  return (
    <Fill>
      <H sub="movement models from measurements of a real robot">Measured, not assumed</H>
      <In at="t" x={100} y={310} w={840} h={330} from="left">
        <Card color={C.blue} pad="22px 30px">
          <T s={26} w={700} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase'}}>Translation</T>
          <Formula s={40} style={{marginTop: 6}}>d = 0.9284·d{sub('d')} − 3.5583 cm</Formula>
        </Card>
      </In>
      <In at="r" x={980} y={310} w={840} h={330} from="right">
        <Card color={C.blue} pad="22px 30px">
          <T s={26} w={700} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase'}}>Rotation</T>
          <Formula s={40} style={{marginTop: 6}}>θ = 0.91689·θ{sub('d')}</Formula>
        </Card>
      </In>
      <Svg>
        {S.on('tex') ? (
          <g opacity={S.lin('tex', 8)}>
            <rect x={140} y={440} width={620} height={26} rx={13} fill={rgba(C.slate, 0.35)} />
            <rect x={140} y={492} width={620 * 0.8928 * drv} height={26} rx={13} fill={C.teal} />
            <text x={776} y={462} fill={C.dim} fontFamily={MONO} fontSize={28}>100 cm</text>
            <text x={140 + 620 * 0.8928 + 16} y={514} fill={C.teal} fontFamily={MONO} fontWeight={700} fontSize={28}>{(89.3 * drv).toFixed(1)} cm</text>
          </g>
        ) : null}
        {S.on('r') ? (
          <g transform="translate(1100,610)" opacity={S.lin('r', 8)}>
            <line x1={0} y1={0} x2={170} y2={0} stroke={C.dim} strokeWidth={4} />
            <line x1={0} y1={0} x2={0} y2={-170} stroke={rgba(C.slate, 0.6)} strokeWidth={4} strokeDasharray="8 8" />
            <path d={arc(90, 130)} fill="none" stroke={rgba(C.slate, 0.5)} strokeWidth={8} />
            <path d={arc(82.5 * turn, 100)} fill="none" stroke={C.teal} strokeWidth={10} strokeLinecap="round" />
            <line x1={0} y1={0} x2={Math.cos((-82.5 * turn * Math.PI) / 180) * 170} y2={Math.sin((-82.5 * turn * Math.PI) / 180) * 170} stroke={C.teal} strokeWidth={5} />
          </g>
        ) : null}
      </Svg>
      <In at="r" d={10} x={1330} y={470} w={460}><T s={30} w={600} c={C.dim}>asked for 90°</T><T s={40} w={700} mono c={C.teal}>got {(82.5 * turn).toFixed(1)}°</T></In>
      <In at="tat" x={130} y={566}><Chip color={C.gold} size={24} mono>tatum: ± (0.0028·d_d + 0.886) cm</Chip></In>
      <In at="tat" d={8} x={1330} y={580}><Chip color={C.gold} size={24} mono>tatum: ± 0.0034 rad</Chip></In>
      <In at="drift" x={100} y={700} w={840} h={290} from="left">
        <Card color={C.red} soft pad="26px 30px"><T s={40} w={800} lh={1.2}>Small errors add up.</T><T s={32} w={500} c={C.dim} style={{marginTop: 12}} lh={1.3}>Over a whole room they bend the path<br />and leave strips unswept.</T></Card>
      </In>
      {S.on('drift') ? (
        <Svg>
          <g opacity={S.lin('drift', 10)}>
            <rect x={1000} y={750} width={350} height={250} rx={12} fill={rgba(C.slate, 0.06)} stroke={C.slate} strokeWidth={3} />
            <rect x={1460} y={750} width={350} height={250} rx={12} fill={rgba(C.red, 0.12)} stroke={C.slate} strokeWidth={3} />
          </g>
          <Path pts={ideal} at="drift" d={6} dur={50} color={rgba(C.teal, 0.75)} w={40} />
          <clipPath id="room2"><rect x={1460} y={750} width={350} height={250} rx={12} /></clipPath>
          <g clipPath="url(#room2)"><Path pts={bent} at="drift" d={20} dur={60} color={rgba(C.teal, 0.75)} w={40} /></g>
          <text x={1175} y={736} textAnchor="middle" fill={C.dim} fontFamily={FONT} fontWeight={600} fontSize={26} opacity={S.lin('drift', 10)}>planned</text>
          <text x={1635} y={736} textAnchor="middle" fill={C.red} fontFamily={FONT} fontWeight={600} fontSize={26} opacity={S.lin('drift', 10, 20)}>driven</text>
        </Svg>
      ) : null}
    </Fill>
  );
};

// ---------- S27: compose the robot ----------
export const S27: React.FC = () => {
  const S = useS();
  const par = S.ease('par', 24), seq = S.ease('seq', 26);
  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
  const Y = 360;
  const nodes: {name: string; x: number; y: number; show: boolean; col: string}[] = [
    {name: 'Path planner', x: lerp(110, 520, seq), y: Y, show: seq < 0.98, col: C.blue},
    {name: par > 0.98 ? 'Move' : 'Translation', x: lerp(520, 520, seq), y: lerp(Y - 90, Y, par), show: seq < 0.98, col: par > 0.98 ? C.violet : C.blue},
    {name: 'Rotation', x: 520, y: lerp(Y + 90, Y, par), show: par < 0.98, col: C.blue},
    {name: 'Sweeping', x: lerp(930, 520, seq), y: Y, show: seq < 0.98, col: C.blue},
  ];
  return (
    <Fill>
      <H>Compose the robot</H>
      {nodes.map((n, i) => n.show ? <div key={i} style={{position: 'absolute', left: n.x, top: n.y, width: 300, height: 110}}><Node color={n.col} s={34}>{n.name}</Node></div> : null)}
      <Svg>
        <Arrow x1={414} y1={415} x2={516} y2={415} at={0} d={8} out="seq" />
        <Arrow x1={824} y1={415} x2={926} y2={415} at={0} d={12} out="seq" />
      </Svg>
      <In at="par" x={110} y={560} w={1100}><T s={30} w={600} c={C.violet}>in parallel: translation + rotation share no data → one <b>move</b></T></In>
      <In at="seq" x={110} y={612} w={1100}><T s={30} w={600} c={C.green}>in sequence: planner → move → sweep</T></In>
      {S.on('fn') ? <In at="fn" x={330} y={340} w={680} h={150} from="pop"><Node color={C.green} s={34} sub="one function for the whole system" style={{fontFamily: MONO}}>room, robot width → soil removed</Node></In> : null}
      <In at="alt" x={110} y={740} w={520} h={120} from="left"><Node color={C.violet} s={34} sub="planner + move">Cover the floor</Node></In>
      <In at="alt" d={8} x={760} y={740} w={300} h={120} from="left"><Node color={C.blue} s={34}>Sweeping</Node></In>
      <Svg>
        <Arrow x1={634} y1={800} x2={756} y2={800} at="alt" d={12} />
        <Arrow x1={1064} y1={800} x2={1290} y2={800} at="same" color={C.green} />
        <Arrow x1={1014} y1={415} x2={1290} y2={415} at="same" color={C.green} />
      </Svg>
      <In at="alt" x={110} y={690}><T s={26} w={700} c={C.dim} style={{letterSpacing: 1.5, textTransform: 'uppercase'}}>or group it another way</T></In>
      <In at="same" d={8} x={1300} y={330} w={520} h={560} from="right">
        <Card color={C.green} pad="34px 30px" style={{display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
          <T s={30} w={700} c={C.dim} center>both collapse to</T>
          <Formula s={84} c={C.green} style={{textAlign: 'center', fontWeight: 700, margin: '14px 0'}}>f</Formula>
          <T s={42} w={800} center>Two views,<br />one system.</T>
        </Card>
      </In>
    </Fill>
  );
};

// ---------- S28: one robot, many rooms ----------
const ROOM = Array.from({length: 520}, (_, i) => {
  const x = Math.pow(rnd('rx' + i), 1.5) * 0.98 + 0.01;
  if (x > 0.76 && x < 0.84) return null; // the room size that was never sampled
  const m = 0.32 + 0.2 * Math.exp(-3.2 * x), sd = 0.2 * Math.exp(-3.6 * x) + 0.012;
  const g = gauss('rg' + i);
  return {x, y: Math.max(0.21, m + sd * (g > 0 ? g * 1.3 : g * 0.6))};
}).filter(Boolean) as {x: number; y: number}[];
export const S28: React.FC = () => {
  const S = useS();
  const P = plot(230, 320, 1000, 560, [0, 1], [0.2, 1]);
  const sweep = S.lin('pts', 50);
  const band = S.ease('gap', 20);
  return (
    <Fill>
      <H sub="one fixed robot, simulated in rooms of many sizes">Test 1: many rooms</H>
      <Svg>
        <Axes p={P} xl="room area →" yl="system performance" yt={[0.2, 0.4, 0.6, 0.8, 1.0]} />
        {ROOM.map((d, i) => d.x <= sweep ? <circle key={i} cx={P.X(d.x)} cy={P.Y(d.y)} r={5} fill={C.blue} opacity={0.8} /> : null)}
        {band > 0 ? (
          <g>
            <rect x={P.X(0.76)} y={P.y} width={P.X(0.84) - P.X(0.76)} height={P.h} fill={rgba(C.gold, 0.1)} opacity={band} />
            <rect x={P.X(0.76)} y={P.Y(0.35)} width={(P.X(0.84) - P.X(0.76))} height={(P.Y(0.30) - P.Y(0.35))} fill={rgba(C.gold, 0.35)} stroke={C.gold} strokeWidth={3} opacity={band} />
          </g>
        ) : null}
        {S.on('hit') ? <rect x={-13} y={-13} width={26} height={26} fill={C.violet} stroke={C.text} strokeWidth={3} transform={`translate(${P.X(0.8)},${P.Y(0.326)}) rotate(45) scale(${S.sp('hit', 0, {damping: 9})})`} /> : null}
      </Svg>
      <In at="small" x={1300} y={340} w={520} h={200} from="right"><Card color={C.blue} soft pad="20px 26px"><T s={32} w={600} lh={1.35}>small rooms: <b>vary widely</b><br />large rooms: <b>predictable, and worse</b></T></Card></In>
      <In at="gap" x={1300} y={570} w={520} h={190} from="right"><Card color={C.gold} pad="20px 26px"><T s={28} w={600} c={C.dim}>a room size never sampled: neighbors suggest</T><Formula s={48} c={C.gold} style={{fontWeight: 700}}>0.30 – 0.35</Formula></Card></In>
      <In at="hit" x={1300} y={790} w={520} h={130} from="right"><Card color={C.violet} pad="0 26px" style={{display: 'flex', alignItems: 'center', gap: 16}}><T s={34} w={800}>Run it: inside the band</T></Card><Tick x={470} y={65} at="hit" d={10} size={50} /></In>
    </Fill>
  );
};

// ---------- S29: 1,024 systems ----------
const SYS = Array.from({length: 420}, (_, i) => {
  const x = 0.31 + rnd('sx' + i) * 0.2 * (0.6 + 0.4 * rnd('sx2' + i)) + rnd('sx3' + i) * 0.02;
  return {x, y: x - 0.004 - Math.abs(gauss('sg' + i)) * 0.006};
});
export const S29: React.FC = () => {
  const S = useS();
  const P = plot(1010, 330, 790, 520, [0.3, 0.55], [0.3, 0.55]);
  const show = S.lin('plot', 40);
  const line = S.ease('line', 24);
  return (
    <Fill>
      <H sub="vary the parts, simulate every combination">Test 2: many robots</H>
      {[['movement error', '2 × 4 values'], ['sweeping, 3 floor types', '3 × 4 values']].map(([a, b], i) => (
        <In key={i} at="grid" d={i * 8} x={100} y={310 + i * 96} w={560} h={80} from="left"><Node color={C.slate} soft s={25} style={{alignItems: 'flex-start', padding: '6px 22px'}}>{a} <span style={{color: C.dim, fontWeight: 500}}>· {b}</span></Node></In>
      ))}
      <In at="grid" d={20} x={670} y={320} w={260} from="pop"><Formula s={34} c={C.dim}>4⁵ =</Formula><T s={70} w={800} mono c={C.blue} lh={1}>{Math.round(1024 * S.ease('grid', 30, 20)).toLocaleString('en-US')}</T><T s={28} w={600} c={C.dim}>systems</T></In>
      {[['move', 'tiles visited / all tiles', C.violet], ['sweep', 'soil taken from a tile / soil on it', C.teal], ['system', 'soil removed overall / all soil', C.gold]].map(([n, d, c], i) => (
        <In key={i} at={`m${i + 1}`} x={100} y={540 + i * 100} w={830} h={84} from="left">
          <div style={{display: 'flex', alignItems: 'center', gap: 20, height: '100%'}}><Chip color={c} size={30} style={{minWidth: 110, textAlign: 'center'}}>{n}</Chip><T s={30} w={500}>{d}</T></div>
        </In>
      ))}
      <Svg>
        <Axes p={P} at="plot" xl="move × sweep" yl="system" xt={[0.3, 0.4, 0.5]} yt={[0.3, 0.4, 0.5]} />
        {line > 0 ? <line x1={P.X(0.3)} y1={P.Y(0.3)} x2={P.X(0.3 + 0.25 * line)} y2={P.Y(0.3 + 0.25 * line)} stroke={C.gold} strokeWidth={4} strokeDasharray="12 10" /> : null}
        {SYS.map((d, i) => (d.x - 0.3) / 0.25 <= show ? <circle key={i} cx={P.X(d.x)} cy={P.Y(d.y)} r={5} fill={C.blue} opacity={0.8} /> : null)}
      </Svg>
      <In at="line" d={14} x={1040} y={350} w={420}><T s={28} w={700} c={C.gold}>the product: an upper bound</T></In>
      <In at="ideal" x={100} y={860} w={830} h={130} from="left">
        <Card color={C.amber} soft pad="14px 24px"><T s={28} w={600} lh={1.3}>Ideal simulation: no integration faults, no latency.<br /><span style={{color: C.amber}}>The bound is general. The tight fit is not.</span></T></Card>
      </In>
    </Fill>
  );
};

// ---------- S30: which ones to test ----------
const CAND = Array.from({length: 460}, (_, i) => {
  const x = 0.012 + Math.pow(rnd('cx' + i), 0.8) * 0.15;
  // the cloud's ceiling rises with distance: nothing meets the target near it
  const top = -0.1 + (x - 0.01) * 3.6;
  const y = Math.min(0.12, top) - Math.abs(gauss('cg' + i)) * 0.11 - rnd('cy' + i) * 0.07;
  return {x, y: Math.max(-0.29, y)};
}).concat(Array.from({length: 14}, (_, i) => ({x: 0.002 + rnd('nx' + i) * 0.008, y: -0.07 - rnd('ny' + i) * 0.12})));
export const S30: React.FC = () => {
  const S = useS();
  const P = plot(260, 330, 1000, 560, [0, 0.18], [-0.3, 0.15]);
  const show = S.lin('scatter', 40);
  const win = S.ease('winnow', 30);
  const star = CAND.filter(c => c.y > 0).sort((a, b) => a.x - b.x)[0];
  const ruled = CAND.filter(c => c.y <= 0).length;
  return (
    <Fill>
      <H sub="back to the opening question">Which ones to test?</H>
      <Svg>
        <Axes p={P} at="scatter" xl="distance from the target →" yl="performance vs target" xt={[0, 0.04, 0.08, 0.12, 0.16]} xdp={2} yt={[-0.2, -0.1, 0, 0.1]} />
        {S.on('scatter') ? <line x1={P.x} y1={P.Y(0)} x2={P.x + P.w} y2={P.Y(0)} stroke={C.text} strokeWidth={3} opacity={0.7} /> : null}
        {S.on('near') ? <rect x={P.X(0)} y={P.y} width={P.X(0.01) - P.X(0)} height={P.h} fill={rgba(C.red, 0.18)} stroke={C.red} strokeWidth={3} opacity={S.lin('near', 10)} /> : null}
        {S.on('far') ? <line x1={P.X(0.04)} y1={P.y} x2={P.X(0.04)} y2={P.y + P.h} stroke={C.green} strokeWidth={4} strokeDasharray="12 10" opacity={S.lin('far', 10)} /> : null}
        {CAND.map((d, i) => d.x / 0.18 <= show ? <circle key={i} cx={P.X(d.x)} cy={P.Y(d.y)} r={5.5} fill={d.y > 0 ? C.green : C.blue} opacity={d.y > 0 ? 0.95 : 0.8 - 0.65 * win} /> : null)}
        {S.on('far') ? <circle cx={P.X(star.x)} cy={P.Y(star.y)} r={20 * S.sp('far', 6)} fill="none" stroke={C.gold} strokeWidth={5} /> : null}
      </Svg>
      <In at="scatter" d={10} x={1020} y={P.Y(0) + 8}><T s={24} w={700} c={C.text}>meets the target ↑</T></In>
      <In at="target" x={1340} y={320} w={480} h={250} from="right">
        <Card color={C.gold} pad="18px 26px">
          <T s={24} w={700} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase'}}>The target (not built)</T>
          <T s={30} w={600} lh={1.5} style={{marginTop: 6}}>sweep <span style={{fontFamily: MONO, color: C.gold}}>0.8</span><br />move <span style={{fontFamily: MONO, color: C.gold}}>[0.5, 0.6]</span><br />system ≈ <span style={{fontFamily: MONO, color: C.gold}}>0.45</span></T>
        </Card>
      </In>
      <In at="near" x={1340} y={596} w={480} h={110} from="right"><Card color={C.red} soft pad="12px 24px"><T s={28} w={600} lh={1.25}>within <span style={{fontFamily: MONO}}>0.01</span>:<br /><b>all fall short</b></T></Card></In>
      <In at="far" x={1340} y={724} w={480} h={110} from="right"><Card color={C.green} soft pad="12px 24px"><T s={28} w={600} lh={1.25}>from about <span style={{fontFamily: MONO}}>0.04</span>: better move<br />and better sweep <b>meet it</b></T></Card></In>
      <In at="winnow" x={1340} y={852} w={480} h={130} from="pop"><Card color={C.blue} pad="12px 24px"><T s={28} w={600} lh={1.25}>ruled out, with a reason,<br />before any integrated test</T></Card></In>
    </Fill>
  );
};
