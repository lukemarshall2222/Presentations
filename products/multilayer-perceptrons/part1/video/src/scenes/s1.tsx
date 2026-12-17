// Scenes for section 1: Why neurons
import React from 'react';
import {C, FONT, MONO, H, Svg, rgba, useS, rnd} from '../kit';
import {Lab, Tagl, fm, lerp, clamp01} from '../motifs';

// ---------------------------------------------------------------- F03 Why look at brains
const NP = Array.from({length: 60}, (_, i) => [150 + rnd('nx' + i) * 700, 260 + rnd('ny' + i) * 440] as [number, number]);
const LINKS: [number, number][] = (() => {
  const out: [number, number][] = [];
  NP.forEach((p, i) => {
    const near = NP.map((q, j) => [j, Math.hypot(q[0] - p[0], q[1] - p[1])] as [number, number]).filter(([j]) => j !== i).sort((a, b) => a[1] - b[1]).slice(0, 3);
    near.forEach(([j]) => { if (!out.some(([a, b]) => (a === j && b === i))) out.push([i, j]); });
  });
  return out;
})();
const HUB = NP.map((p, i) => [i, Math.hypot(p[0] - 500, p[1] - 480)] as [number, number]).sort((a, b) => a[1] - b[1])[0][0];
const FAN = NP.map((_, j) => j).filter(j => j !== HUB && rnd('fan' + j) < 0.32);

const Sparrow: React.FC<{x: number; y: number; o: number}> = ({x, y, o}) => (
  <g transform={`translate(${x},${y})`} opacity={o} fill="none" stroke={C.paper} strokeWidth={3.5} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-70,10 C-50,-20 10,-30 40,-12 C55,-4 58,12 44,22 C20,38 -30,36 -70,10 Z" />
    <circle cx={48} cy={-20} r={17} />
    <path d="M64,-22 L80,-16 L64,-12" />
    <path d="M-70,10 L-108,-4 L-100,20 Z" />
    <path d="M-20,0 C-10,-44 30,-58 46,-60 C20,-30 10,-8 0,6" />
    <path d="M10,34 L4,52 M24,32 L22,52" />
  </g>
);
const Plane: React.FC<{x: number; y: number; o: number}> = ({x, y, o}) => (
  <g transform={`translate(${x},${y})`} opacity={o} fill="none" stroke={C.paper} strokeWidth={3.5} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-120,4 C-100,-10 60,-12 100,-6 C120,-2 124,10 104,14 C60,20 -100,18 -120,4 Z" />
    <path d="M-110,-2 L-128,-44 L-100,-44 L-70,-8" />
    <path d="M-10,8 L-50,50 L-20,50 L30,12" />
    <path d="M-10,-6 L-30,-26 L-12,-26 L14,-8" />
    {[0, 1, 2, 3, 4].map(i => <circle key={i} cx={-30 + i * 22} cy={2} r={3} />)}
  </g>
);

export const F03: React.FC = () => {
  const S = useS();
  const aOut = 1 - S.lin('s1', 12);
  const pulse = Math.sin(Math.PI * S.lin('9.76s', 14));
  const fan = S.ease('7.76s', 16);
  const mem = S.ease('16.00s', 14);
  const BX = 160, BW = 1600, BY = [320, 500, 680], BH = 150;
  const bOut = 1 - S.lin('s2', 12);
  const bandT = ['computational theory: what, and why', 'representation and algorithm: how', 'hardware'];
  const bandAt = ['22.72s', '27.04s', '30.48s'];
  // two columns
  const cOn = S.on('s2'), cp = S.ease('s2', 16);
  const LX = 440, RX = 1140, CW = 620, RY = [350, 520, 690], RH = 140;
  const merge = S.ease('36.80s', 22);
  const midLit = S.ease('40.24s', 14);
  const feath = S.ease('43.52s', 14);
  const cell = (x: number, y: number, w: number, t: React.ReactNode, c: string, o = 1, lit = 0) => (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: RH, boxSizing: 'border-box', borderRadius: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', background: lit > 0 ? rgba(C.violet, 0.08 + 0.12 * lit) : rgba(C.panel2, 0.85), border: `2.5px solid ${lit > 0 ? rgba(C.violet, 0.4 + 0.6 * lit) : rgba(c, 0.5)}`, opacity: o, fontFamily: FONT, fontSize: 36, fontWeight: 600, color: C.text}}>{t}</div>
  );
  return (
    <>
      <H color={C.violet}>Why look at brains</H>
      {aOut > 0 ? <div style={{position: 'absolute', inset: 0, opacity: aOut}}>
        <Svg>
          {LINKS.map(([i, j], k) => <line key={k} x1={NP[i][0]} y1={NP[i][1]} x2={NP[j][0]} y2={NP[j][1]} stroke={rgba(C.slate, 0.35)} strokeWidth={2} opacity={S.lin(0, 10, 4 + (k % 20))} />)}
          {fan > 0 ? FAN.map(j => <line key={'f' + j} x1={NP[HUB][0]} y1={NP[HUB][1]} x2={lerp(NP[HUB][0], NP[j][0], fan)} y2={lerp(NP[HUB][1], NP[j][1], fan)} stroke={rgba(C.cyan, 0.75)} strokeWidth={2.5} />) : null}
          {mem > 0 ? LINKS.map(([i, j], k) => k % 2 ? null : <circle key={'m' + k} cx={(NP[i][0] + NP[j][0]) / 2} cy={(NP[i][1] + NP[j][1]) / 2} r={5 * mem} fill={C.gold} />) : null}
          {NP.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={(i === HUB && fan > 0 ? 11 : 8) * (1 + 0.7 * pulse)} fill={i === HUB && fan > 0 ? C.cyan : rgba(C.blue, 0.6 + 0.4 * pulse)} opacity={S.lin(0, 10, i % 15)} />)}
          {S.on('11.44s') ? <g opacity={S.lin('11.44s', 12)}>
            <rect x={1120} y={380} width={270} height={150} rx={16} fill={rgba(C.slate, 0.1)} stroke={C.slate} strokeWidth={3} />
            <rect x={1530} y={380} width={270} height={150} rx={16} fill={rgba(C.slate, 0.1)} stroke={C.slate} strokeWidth={3} />
            <line x1={1404} y1={455} x2={1516} y2={455} stroke={C.slate} strokeWidth={5} />
            <polygon points="1396,455 1414,444 1414,466" fill={C.slate} /><polygon points="1524,455 1506,444 1506,466" fill={C.slate} />
          </g> : null}
        </Svg>
        <Lab x={1255} y={455} a="c" s={32} c={C.text} at="11.44s">processor</Lab>
        <Lab x={1665} y={455} a="c" s={32} c={C.text} at="11.44s">memory</Lab>
        <Lab x={1120} y={330} s={30} c={C.dim} at="11.44s">a computer</Lab>
        <Tagl x={1120} y={560} at="11.44s" />
        <Tagl x={150} y={730} at={0} d={10} />
        <Lab x={150} y={800} s={32} c={C.blue} at="4.80s">about {fm('10^{11}')} neurons</Lab>
        <Lab x={150} y={852} s={32} c={C.cyan} at="7.76s">each linked to about {fm('10^4')} others</Lab>
        <Lab x={150} y={904} s={32} c={C.text} at="9.76s">all at once</Lab>
        <Lab x={150} y={956} s={32} c={C.gold} at="16.00s" bold={700}>memory in the connections</Lab>
      </div> : null}
      {S.on('s1') && bOut > 0 ? <div style={{position: 'absolute', inset: 0, opacity: bOut}}>
        {BY.map((y, i) => (
          <div key={i} style={{position: 'absolute', left: BX, top: y, width: BW, height: BH, boxSizing: 'border-box', borderRadius: 20, border: `2.5px solid ${rgba(C.slate, S.on(bandAt[i]) ? 0.6 : 0.25)}`, background: rgba(C.panel2, S.on(bandAt[i]) ? 0.8 : 0.25), opacity: S.lin('s1', 12, i * 4), display: 'flex', alignItems: 'center', paddingLeft: 40}}>
            <span style={{fontFamily: FONT, fontSize: 44, fontWeight: 700, color: C.text, opacity: S.ease(bandAt[i], 12)}}>{bandT[i]}</span>
          </div>
        ))}
      </div> : null}
      {cOn ? <div style={{position: 'absolute', inset: 0, opacity: cp}}>
        {['theory', 'representation', 'hardware'].map((t, i) => (
          <Lab key={i} x={100} y={RY[i] + RH / 2 - (i === 1 ? 22 * midLit : 0)} s={32} c={i === 1 && midLit > 0 ? C.violet : C.dim} bold={700}>{t}</Lab>
        ))}
        <Lab x={100} y={RY[1] + RH / 2 + 26} s={26} c={C.violet} w={320} at="40.24s" bold={700}>neural networks work here</Lab>
        {merge < 1 ? <>
          {cell(LX + (CW / 2 + 40) * merge, RY[0], CW, 'aerodynamics', C.slate, 1 - 0.3 * merge)}
          {cell(RX - (CW / 2 + 40) * merge, RY[0], CW, 'aerodynamics', C.slate, 1 - 0.3 * merge)}
        </> : null}
        {merge > 0 ? cell(LX, RY[0], RX + CW - LX, 'aerodynamics', C.cyan, merge) : null}
        {cell(LX, RY[1], CW, 'flapping wings', C.slate, 1, midLit)}
        {cell(RX, RY[1], CW, 'fixed wings, propellers', C.slate, 1, midLit)}
        {cell(LX, RY[2], CW, 'feathers, muscle', C.slate, 1 - 0.65 * feath)}
        {cell(RX, RY[2], CW, 'aluminium, engines', C.slate)}
        <Svg>
          <Sparrow x={LX + CW / 2} y={268} o={1} />
          <Plane x={RX + CW / 2} y={268} o={1} />
        </Svg>
        <Tagl x={LX + CW / 2 + 140} y={250} />
      </div> : null}
    </>
  );
};

// ---------------------------------------------------------------- F04 Built for parallel hardware
const G = {x: 160, y: 250, s: 140, g: 24};
const gx = (c: number) => G.x + c * (G.s + G.g), gy = (r: number) => G.y + r * (G.s + G.g);
const OPS = ['add', 'mul', 'sub', 'max', 'min', 'sort', 'load', 'swap', 'abs', 'neg', 'cmp', 'and', 'or', 'shift', 'jump', 'store'];
const WV = Array.from({length: 16}, (_, i) => Math.round((rnd('wv' + i) * 1.8 - 0.9) * 10) / 10);
const XV = [1, 0.5, -1, 2];
const RES = [0, 1, 2, 3].map(r => XV.reduce((a, x, c) => a + WV[r * 4 + c] * x, 0));
const f1 = (v: number) => (v < 0 ? '−' : '') + Math.abs(v).toFixed(1);
const MX = (c: number) => 1080 + c * 108, MY = (r: number) => 340 + r * 84;
export const F04: React.FC = () => {
  const S = useS();
  const p1Out = 1 - S.lin('s1', 12);
  const shrink = S.ease('22.08s', 20);
  const cellOpen = S.ease('26.76s', 12);
  const flow = S.ease('34.72s', 26);
  const drift = S.lin('31.52s', 34);
  const nums = Array.from({length: 16}, (_, i) => drift * 1.15 > (i % 4) / 4 + 0.1 * Math.floor(i / 4) / 4 + 0.05);
  const pile = S.ease('17.60s', 22);
  return (
    <>
      <H color={C.violet}>Built for parallel hardware</H>
      <Svg>
        {Array.from({length: 16}, (_, i) => {
          const r = Math.floor(i / 4), c = i % 4;
          const x = gx(c), y = gy(r), cx = x + G.s / 2, cy = y + G.s / 2;
          const ap = S.sp(0, 2 + i);
          const flash = [2, 7, 13].includes(i) && S.on('11.36s') && !S.on('15.32s') ? 1 : 0;
          const sz = G.s * (1 - shrink) + 116 * shrink;
          const rx = 14 + 44 * shrink;
          return (
            <g key={i} opacity={Math.min(1, ap * 1.5) * (S.on('34.72s') ? 1 - 0.5 * flow : 1)}>
              <rect x={cx - sz / 2} y={cy - sz / 2} width={sz} height={sz} rx={rx} fill={flash ? rgba(C.red, 0.22) : rgba(shrink > 0.5 ? C.violet : C.slate, 0.12)} stroke={flash ? C.red : shrink > 0.5 ? C.violet : C.slate} strokeWidth={3} />
              {cellOpen > 0 ? <rect x={cx - 44 * cellOpen} y={cy + 4} width={88 * cellOpen} height={38} rx={8} fill={rgba(C.gold, 0.14)} stroke={C.gold} strokeWidth={2.5} /> : null}
            </g>
          );
        })}
        {drift > 0 && drift < 1 ? [0, 1, 2, 3, 4].map(k => <circle key={k} cx={lerp(120, 840, drift) - k * 30} cy={gy(k % 4) + 30 + k * 24} r={10} fill={C.blue} opacity={0.9} />) : null}
      </Svg>
      {Array.from({length: 16}, (_, i) => {
        const r = Math.floor(i / 4), c = i % 4;
        const cx = gx(c) + G.s / 2, cy = gy(r) + G.s / 2;
        const own = S.on('15.32s');
        const out = S.on('s1') ? 0 : 1;
        // the card: slides out to the pile on "hard"
        const px = lerp(cx, 960, pile), py = lerp(cy - 30, 470 + i * 12, pile);
        return (
          <React.Fragment key={i}>
            {S.on('7.20s') && out ? <div style={{position: 'absolute', left: px, top: py, transform: 'translate(-50%,-50%)', opacity: p1Out * S.lin('7.20s', 6), fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.bg, background: own ? C.paper : C.slate, borderRadius: 8, padding: '2px 10px', whiteSpace: 'nowrap', boxShadow: pile > 0 ? '0 6px 14px rgba(0,0,0,0.5)' : undefined}}>{own ? OPS[i] : 'add'}</div> : null}
            {S.on('8.64s') && !S.on('17.60s') ? <Lab x={cx} y={cy + 28} a="c" s={28} mono c={C.blue} o={p1Out} at="8.64s">{(1 + ((i * 7) % 16) * 0.5).toFixed(1)}</Lab> : null}
            {shrink > 0.3 && !S.on('s2') ? <Lab x={cx} y={cy - 22} a="c" s={30} c={C.violet} bold={700} o={clamp01((shrink - 0.3) * 2)}>Σ</Lab> : null}
            {shrink > 0.3 && S.on('s2') ? <Lab x={cx} y={cy - 22} a="c" s={30} c={C.violet} bold={700} o={1 - 0.5 * flow}>Σ</Lab> : null}
            {S.on('28.88s') && flow < 1 ? (nums[i] ? null : <Lab x={cx} y={cy + 23} a="c" s={26} mono c={C.gold} bold={700}>?</Lab>) : null}
          </React.Fragment>
        );
      })}
      {Array.from({length: 16}, (_, i) => {
        if (!S.on('31.52s') || !nums[i]) return null;
        const r = Math.floor(i / 4), c = i % 4;
        const cx = gx(c) + G.s / 2, cy = gy(r) + G.s / 2;
        const x = lerp(cx, MX(c), flow), y = lerp(cy + 23, MY(r), flow);
        return <Lab key={'n' + i} x={x} y={y} a="c" s={lerp(24, 34, flow)} mono c={C.gold} bold={700}>{f1(WV[i])}</Lab>;
      })}
      <Tagl x={160} y={900} at={0} d={10} />
      {p1Out > 0 ? <div style={{position: 'absolute', inset: 0, opacity: p1Out}}>
        <Lab x={880} y={300} s={34} c={C.slate} at="8.64s">same instruction, different data</Lab>
        <Lab x={880} y={360} s={34} c={C.red} at="11.36s" bold={700}>rarely fits</Lab>
        <Lab x={1110} y={560} s={34} c={C.paper} at="17.60s" d={10} w={620}>one program each: hard to write</Lab>
      </div> : null}
      <Lab x={900} y={420} s={36} c={C.violet} at="32.60s" bold={700} out="s2">neural instruction, multiple data</Lab>
      {S.on('34.72s') ? <>
        <Svg>
          <g opacity={S.lin('34.72s', 12)} fill="none" stroke={C.violet} strokeWidth={4}>
            <path d={`M${MX(0) - 50},${MY(0) - 40} h-14 v${84 * 3 + 80} h14`} />
            <path d={`M${MX(3) + 50},${MY(0) - 40} h14 v${84 * 3 + 80} h-14`} />
          </g>
          <g opacity={S.lin('34.72s', 12, 8)} fill="none" stroke={C.blue} strokeWidth={4}>
            <path d={`M1556,${MY(0) - 40} h-14 v${84 * 3 + 80} h14`} />
            <path d={`M1624,${MY(0) - 40} h14 v${84 * 3 + 80} h-14`} />
          </g>
        </Svg>
        <Lab x={(MX(0) + MX(3)) / 2} y={MY(0) - 80} a="c" s={36} c={C.violet} bold={800} at="34.72s">W</Lab>
        <Lab x={1590} y={MY(0) - 80} a="c" s={36} c={C.blue} bold={800} at="34.72s" d={8}>x</Lab>
        {XV.map((v, r) => <Lab key={r} x={1590} y={MY(r)} a="c" s={32} mono c={C.blue} bold={700} at="34.72s" d={8}>{f1(v)}</Lab>)}
        <Lab x={1690} y={(MY(0) + MY(3)) / 2} a="c" s={40} mono c={C.text} at="38.12s">=</Lab>
        {RES.map((v, r) => <Lab key={'r' + r} x={1790} y={MY(r)} a="c" s={32} mono c={C.paper} bold={700} at="40.28s">{f1(v)}</Lab>)}
        <Lab x={(MX(0) + 1624) / 2} y={MY(3) + 110} a="c" s={44} mono c={C.violet} bold={800} at="38.12s">Wx</Lab>
        <Lab x={(MX(0) + 1624) / 2} y={MY(3) + 170} a="c" s={28} c={C.dim} at="38.12s" d={6}>a network's sums: one matrix product</Lab>
        <Tagl x={1500} y={MY(3) + 240} t="for example" at="34.72s" d={8} />
      </> : null}
    </>
  );
};
