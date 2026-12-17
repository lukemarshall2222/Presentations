// Scenes for section 4: ③ Trusting what it learned (S4-1 … S4-8)
import React from 'react';
import {halftone} from '@remotion/effects/halftone';
import {outline} from '@remotion/effects/outline';
import {pixelate} from '@remotion/effects/pixelate';
import {C, FONT, MONO, rgba, useS, In, H, Svg, Arrow, Ring, rnd} from '../kit';
import {Fx, Illus} from '../fx';
import {txt, lerp, clamp01, mix, useP, useClock, Tx, TickG, CrossG, Plane, PlaneS, MiniCard, Lbl, Cap, Probe, ShieldG, ChalHead, Net, Tunnel, Smoke, Sting, Badge} from '../motifs';

// ---------------------------------------------------------------- S4-1 Three ways to learn
const EX = Array.from({length: 12}, (_, i) => {
  const g = i < 6 ? 0 : 1;
  const k = i % 6;
  return {g, x: (g ? 1130 : 230) + (k % 3) * 200 + (rnd('ex' + i) - 0.5) * 40, y: 650 + Math.floor(k / 3) * 190 + (rnd('ey' + i) - 0.5) * 30, w: 0.3 + 0.6 * rnd('w' + i), col: g ? '#ff9d4d' : '#5fe08a'};
});
export const F17: React.FC = () => {
  const S = useS();
  const P = useP();
  const stream = P.l('13.20s', 40);
  const spread = P.e('17.12s', 24);
  const bright = P.e('20.48s', 12);
  const bound = P.e('24.00s', 20);
  const peel = P.e('25.04s', 24);
  const clus = P.e('28.00s', 28);
  const clear = P.e('s3', 14);
  const agent = P.l('31.92s', 70);
  const pol = P.e('36.72s', 18);
  const best = P.e('39.92s', 20);
  const GX = 820, GY = 330, GC = 120;
  const route = [[0, 4], [1, 4], [1, 3], [2, 3], [2, 2], [3, 2], [3, 1], [4, 1], [4, 0]];
  const ai = Math.min(route.length - 1, Math.floor(agent * (route.length - 1)));
  const af = agent * (route.length - 1) - ai;
  const A = route[ai], B = route[Math.min(route.length - 1, ai + 1)];
  const ax = GX + (lerp(A[0], B[0], af) + 0.5) * GC, ay = GY + (lerp(A[1], B[1], af) + 0.5) * GC;
  const rich = new Set(route.map(([c, r]) => `${c},${r}`));
  const arrowAng = (c: number, r: number) => {
    const ri = route.findIndex(([a, b]) => a === c && b === r);
    const along = ri >= 0 && ri < route.length - 1 ? Math.atan2(route[ri + 1][1] - r, route[ri + 1][0] - c) : null;
    const base = Math.floor(rnd(`pa${c}${r}`) * 4) * Math.PI / 2;
    const tgt = along ?? Math.atan2(-1, 1) * (r + c > 3 ? 1 : 1);
    return lerp(base, rich.has(`${c},${r}`) ? tgt : base + (tgt - base) * 0.5, best) * 180 / Math.PI;
  };
  return (
    <>
      <ChalHead n={3} cap="machine learning" capAt="2.00s" />
      {[['5.28s', 'obstacle avoidance'], ['6.76s', 'navigation'], ['8.32s', 'recognizing images']].map(([k, l], i) => (
        <In key={i} at={k} x={220 + i * 330} y={236} from="up" out="s3">
          <span style={{...txt(28, 600, C.dim), padding: '6px 16px', borderRadius: 999, border: `2px solid ${C.line}`}}>{l}</span>
        </In>
      ))}
      <In at="11.92s" x={500} y={340} w={420} h={150} from="pop" out="s1">
        <MiniCard c={C.slate} dash h="100%"><div style={{...txt(32, 700, C.dim), textAlign: 'center', marginTop: 30}}>no algorithm to write</div></MiniCard>
      </In>
      <In at="13.20s" x={1080} y={340} w={340} h={150} from="pop" out="s3">
        <MiniCard c={C.gold} h="100%"><div style={{...txt(32, 800, C.gold), textAlign: 'center', marginTop: 30}}>a learned module</div></MiniCard>
      </In>
      <Svg>
        {/* example cards stream into the module, then spread out */}
        {stream > 0 && spread <= 0 ? [0, 1, 2, 3, 4].map(i => {
          const q = clamp01(stream * 2 - i * 0.25);
          return q > 0 && q < 1 ? <rect key={i} x={lerp(900, 1180, q)} y={lerp(560, 420, q)} width={70} height={46} rx={6} fill={rgba(C.gold, 0.25)} stroke={C.gold} strokeWidth={2.5} opacity={Math.sin(Math.PI * q)} /> : null;
        }) : null}
        {spread > 0 && clear < 1 ? EX.map((e, i) => {
          const cx = e.g ? 1430 : 430, cy = 745;
          const kx = clus > 0 ? lerp(e.x, cx + (e.x - cx) * 0.8, clus) : e.x;
          const ky = clus > 0 ? lerp(e.y, cy + (e.y - cy) * 0.8, clus) : e.y;
          const x = lerp(1250, kx, spread), y = lerp(420, ky, spread);
          return (
            <g key={i} opacity={clamp01(spread * 2) * (1 - clear)}>
              <rect x={x - 80} y={y - 50} width={160} height={92} rx={10} fill={C.panel2} stroke={C.gold} strokeWidth={2.5} />
              <Tx x={x - 66} y={y - 20} s={22} c={C.dim}>weight</Tx>
              <rect x={x - 66} y={y - 12} width={110 * e.w} height={10} rx={5} fill={C.gold} />
              <Tx x={x - 66} y={y + 24} s={22} c={C.dim}>colour</Tx>
              <circle cx={x + 50} cy={y + 18} r={13} fill={e.col} />
              {peel < 1 ? <g transform={`translate(0,${peel * 140}) rotate(${peel * 30} ${x} ${y + 60})`} opacity={1 - peel}>
                <rect x={x - 54} y={y + 46} width={108} height={34} rx={8} fill={rgba(e.g ? C.amber : C.green, 0.2 + 0.4 * bright)} stroke={e.g ? C.amber : C.green} strokeWidth={2} />
                <Tx x={x} y={y + 71} s={22} c={C.text} w={700} a="middle">{e.g ? 'object B' : 'object A'}</Tx>
              </g> : null}
            </g>
          );
        }) : null}
        {bound > 0 && peel < 1 ? <path d={`M940,560 C880,${660} 1000,820 930,1000`} fill="none" stroke={C.gold} strokeWidth={5} strokeDasharray={`${600 * bound} 600`} opacity={1 - peel} /> : null}
        {clus > 0.5 && clear < 1 ? [[430, 760], [1430, 760]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={330} ry={210} fill="none" stroke={rgba(C.gold, 0.6)} strokeWidth={2.5} strokeDasharray="8 8" opacity={(clus - 0.5) * 2 * (1 - clear)} />) : null}
        {/* reinforcement: a grid of states */}
        {clear > 0 ? <g opacity={clear}>
          {Array.from({length: 25}, (_, k) => {
            const c = k % 5, r = Math.floor(k / 5);
            return <rect key={k} x={GX + c * GC + 3} y={GY + r * GC + 3} width={GC - 6} height={GC - 6} rx={8} fill={rgba(C.gold, rich.has(`${c},${r}`) && best > 0 ? 0.16 * best : 0.05)} stroke={rgba(C.gold, 0.4)} strokeWidth={2} />;
          })}
          {pol > 0 ? Array.from({length: 25}, (_, k) => {
            const c = k % 5, r = Math.floor(k / 5);
            const x = GX + (c + 0.5) * GC, y = GY + (r + 0.5) * GC;
            return <g key={k} transform={`translate(${x},${y}) rotate(${arrowAng(c, r)})`} opacity={pol}><line x1={-30} y1={0} x2={24} y2={0} stroke={C.gold} strokeWidth={5} /><polygon points="34,0 18,-11 18,11" fill={C.gold} /></g>;
          }) : null}
          <circle cx={GX + 4.5 * GC} cy={GY + 0.5 * GC} r={34} fill="none" stroke={C.green} strokeWidth={3} strokeDasharray="5 5" />
          {S.on('31.92s') ? <circle cx={ax} cy={ay} r={26} fill={C.gold} stroke={C.bg} strokeWidth={3} /> : null}
        </g> : null}
        {S.on('34.48s') ? Array.from({length: 8}, (_, i) => S.on('34.48s', i * 5) ? <rect key={i} x={1500 + (i % 4) * 40} y={520 + Math.floor(i / 4) * 46} width={24} height={28} rx={5} fill={C.gold} opacity={0.85} /> : null) : null}
      </Svg>
      {!S.on('s3') ? <Illus x={1600} y={500} t="for example" at="17.12s" /> : null}
      <Lbl at="17.12s" out="25.04s" x={100} y={510} s={34} c={C.gold} wt={800}>supervised: every example comes with its answer</Lbl>
      <Lbl at="25.04s" out="s3" x={100} y={510} s={34} c={C.gold} wt={800}>unsupervised: no answers, it finds patterns</Lbl>
      <Lbl at="s3" x={100} y={GY + 160} w={660} s={34} c={C.gold} wt={800}>reinforcement: acts, collects rewards</Lbl>
      <Lbl at="34.48s" x={1500} y={466} s={28} c={C.gold} wt={700}>rewards</Lbl>
      <Lbl at="36.72s" x={100} y={GY + 230} w={660} s={32} c={C.text} it>a policy: states to actions</Lbl>
      <Lbl at="39.92s" x={100} y={GY + 286} w={660} s={30} c={C.dim} it>maximizing the total reward</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S4-2 Four phases
const COLX = [100, 540, 980, 1420], COLW = 400;
// the smoke-line picture, local to column 1 (380 × 300)
const SmokePic: React.FC = () => (
  <svg width={380} height={300}>
    <rect width={380} height={300} fill="#071016" />
    {[40, 80, 120, 180, 220, 260].map((y, i) => {
      const pts = Array.from({length: 40}, (_, k) => { const x = (k / 39) * 380; const dy = (y < 150 ? -1 : 1) * 40 * Math.exp(-Math.pow((x - 190) / 70, 2)) * Math.exp(-Math.abs(y - 150) / 80); return `${k ? 'L' : 'M'}${x},${y + dy}`; }).join(' ');
      return <path key={i} d={pts} fill="none" stroke="#7ff5ea" strokeWidth={10} />;
    })}
    <path d="M120,150 L150,138 L250,138 L270,150 L250,162 L150,162 Z" fill="#7ff5ea" />
    <rect x={186} y={160} width={8} height={140} fill="#7ff5ea" />
  </svg>
);
const DOTS = (() => {
  const out: {x: number; y: number; s: number; gap: boolean; tag: boolean; held: boolean}[] = [];
  for (let r = 0; r < 11; r++) for (let c = 0; c < 14; c++) {
    const x = 14 + c * 26.5, y = 16 + r * 26.5;
    // brightness of the picture near this point, roughly
    const lines = [40, 80, 120, 180, 220, 260];
    let b = 0;
    for (const ly of lines) { const dy = (ly < 150 ? -1 : 1) * 40 * Math.exp(-Math.pow((x - 190) / 70, 2)) * Math.exp(-Math.abs(ly - 150) / 80); b = Math.max(b, Math.exp(-Math.pow((y - ly - dy) / 9, 2))); }
    if (Math.abs(y - 150) < 14 && x > 120 && x < 270) b = 1;
    const k = r * 14 + c;
    out.push({x, y, s: 2 + 9 * b, gap: rnd('g' + k) < 0.12, tag: rnd('t' + k) < 0.06, held: rnd('hb' + k) < 0.06});
  }
  return out;
})();
export const F18: React.FC = () => {
  const S = useS();
  const P = useP();
  const t = useClock();
  const PX = COLX[0] + 10, PY = 330;
  const f0 = S.at('3.36s'), fH = S.at('5.60s');
  const hp = clamp01((S.f - f0) / Math.max(1, fH - f0));
  const htOn = S.on('3.36s') && !S.on('5.60s');
  const std = P.e('5.60s', 14);
  const fill = P.e('6.76s', 14);
  const tags = P.e('9.36s', 12);
  const held = P.e('9.36s', 20, 10);
  const net = P.e('14.48s', 16), wts = P.e('16.80s', 16), deep = P.e('19.12s', 22);
  const toEval = P.e('21.68s', 30);
  const deploy = P.e('29.44s', 30);
  const hold = S.on('32.32s') && !S.on('35.12s');
  const shiftT = hold ? 32.32 : S.on('35.12s') ? t - (35.12 - 32.32) - 0.2 : t;
  const NX = lerp(COLX[1] + 40, COLX[3] + 120, deploy), NY = lerp(360, 420, deploy), NW = lerp(320, 160, deploy), NH = lerp(260, 130, deploy);
  const layers = deep > 0.5 ? [3, 4, 4, 4, 4, 4, 2] : [3, 4, 2];
  return (
    <>
      {['1 collect and prepare', '2 train', '3 evaluate', '4 deploy'].map((h, i) => (
        <In key={i} at="1.92s" d={i * 4} x={COLX[i]} y={200} w={COLW} from="up">
          <div style={{...txt(34, 800, C.text), borderBottom: `3px solid ${C.line}`, paddingBottom: 10}}><span style={{color: C.gold}}>{h.slice(0, 1)}</span>{h.slice(1)}</div>
        </In>
      ))}
      {/* column 1: the picture, broken into dots by halftone, then plain dots */}
      {S.on('3.36s') && !S.on('5.60s') ? (
        <Fx x={PX} y={PY} w={380} h={300} effects={htOn ? [halftone({dotSize: Math.max(1, Math.round(lerp(2, 22, hp))), dotSpacing: Math.max(1, Math.round(lerp(3, 26, hp))), shape: 'circle', colorMode: 'solid', dotColor: '#3fd6c6', invert: false} as any)] : []}>
          <div style={{filter: 'invert(1)'}}><SmokePic /></div>
        </Fx>
      ) : null}
      {!S.on('3.36s') && S.on('s1') ? <div style={{position: 'absolute', left: PX, top: PY, opacity: P.l('s1', 6)}}><SmokePic /></div> : null}
      <Svg>
        {S.on('5.60s') ? DOTS.map((d, k) => {
          if (d.gap && fill <= 0) return null;
          const isHeld = d.held;
          let x = PX + d.x + (1 - std) * (rnd('jx' + k) - 0.5) * 8, y = PY + d.y + (1 - std) * (rnd('jy' + k) - 0.5) * 8;
          const r = d.gap ? 6 : lerp(d.s, 6 + d.s * 0.2, std);
          if (isHeld) {
            x = lerp(x, COLX[0] + 30 + (k % 8) * 40, held); y = lerp(y, 700 + (k % 2) * 34, held);
            x = lerp(x, COLX[2] + 40 + (k % 8) * 40, toEval); y = lerp(y, 720 + (k % 2) * 34, toEval);
          }
          return <circle key={k} cx={x} cy={y} r={r} fill={d.gap ? rgba(C.teal, 0.35 * fill) : C.teal} />;
        }) : null}
        {tags > 0 ? DOTS.map((d, k) => d.tag && !d.held ? <rect key={k} x={PX + d.x + 6} y={PY + d.y - 14} width={14} height={10} rx={2} fill={C.gold} opacity={tags} /> : null) : null}
        {/* column 2: the network, then into the aircraft */}
        {deploy > 0 ? <Plane x={COLX[3] + 200} y={480} L={380} sp={1} c={C.blue} a={-90} o={deploy} fill={0.08} /> : null}
        {net > 0 ? <Net x={NX} y={NY} w={NW} h={NH} layers={layers} nodeR={lerp(12, 7, deploy) * (deep > 0.5 ? 0.75 : 1)} widths={wts} shift={shiftT} o={net} ep={net} /> : null}
        {toEval > 0.3 ? <Arrow x1={COLX[2] + 20} y1={680} x2={COLX[2] + 360} y2={680} at="21.68s" d={10} color={C.teal} w={4} /> : null}
      </Svg>
      <Illus x={PX + 150} y={PY - 46} at="s1" />
      <Lbl at="5.60s" x={PX} y={PY + 310} s={26} c={C.dim} it out="9.36s">standardized, gaps filled</Lbl>
      <Lbl at="9.36s" x={PX} y={PY + 310} s={26} c={C.gold} it>labelled</Lbl>
      <Lbl at="9.36s" d={10} out="21.68s" x={COLX[0] + 30} y={780} s={26} c={C.teal} it>held back</Lbl>
      <Lbl at="14.48s" out="29.44s" x={COLX[1]} y={640} w={COLW} a="center" s={28} c={C.gold} wt={700}>{deep > 0.5 ? 'a deep network' : 'a neural network'}</Lbl>
      <Lbl at="16.80s" out="29.44s" x={COLX[1]} y={682} w={COLW} a="center" s={24} c={C.dim} it>nodes, weighted edges, layers</Lbl>
      <Lbl at="21.68s" d={20} x={COLX[2] + 20} y={800} s={26} c={C.dim} it>data it hasn't seen</Lbl>
      <In at="25.36s" x={COLX[2] + 20} y={360} from="pop"><span style={{...txt(32, 800, C.teal), padding: '6px 18px', borderRadius: 10, border: `2px solid ${C.teal}`, background: rgba(C.teal, 0.12)}}>tested</span></In>
      <In at="26.96s" x={COLX[2] + 20} y={430} from="pop"><span style={{...txt(24, 700, C.violet), padding: '4px 12px', borderRadius: 8, border: `2px solid ${C.violet}`, background: rgba(C.violet, 0.1)}}>rarely: formal verification</span></In>
      <Lbl at="32.32s" out="35.12s" x={COLX[3]} y={720} w={COLW} a="center" s={26} c={C.dim} it>learning stops before deployment</Lbl>
      <Lbl at="38.48s" x={COLX[3] - 60} y={720} w={COLW + 60} a="center" s={30} c={C.gold} wt={700} it>keeps changing in operation</Lbl>
      <Lbl at="29.44s" d={20} x={COLX[3]} y={860} w={COLW} a="center" s={24} c={C.dim}>(illustration)</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S4-3 Why it's hard to trust (pause)
export const F19: React.FC = () => {
  const S = useS();
  const P = useP();
  const t = useClock();
  const NX = 760, NY = 340, NW = 400, NH = 200;
  const knot = P.e('15.80s', 24) * (1 + 0.4 * P.e('20.60s', 14));
  const why = P.l('15.80s', 20), back = P.l('17.16s', 14);
  const shiftOn = S.on('36.88s');
  const sheet = P.e('25.20s', 18);
  const holes = P.e('26.76s', 10), clash = P.e('27.72s', 10), swap = P.e('29.04s', 12);
  const frames = P.e('31.24s', 16);
  const once = P.l('38.44s', 10) * (1 - P.l('38.44s', 30, 12));
  const cont = P.e('41.00s', 40);
  const ans = ['1 · nobody can see why it decides', '2 · bad data', '3 · a different world', '4 · still learning: assurance must continue'];
  const ansAt = ['17.16s', '29.04s', '31.24s', '41.00s'];
  return (
    <>
      <Lbl at="6.08s" x={0} y={160} w={1920} a="center" s={46} wt={800} c={C.text}>Why could it still fail once deployed?</Lbl>
      <Lbl at="10.16s" out="s3" x={0} y={230} w={1920} a="center" s={32} wt={700} c={C.amber}>Your turn.</Lbl>
      <Svg>
        {S.on('0.72s') ? <Net x={NX} y={NY} w={NW} h={NH} layers={[3, 4, 4, 4, 2]} nodeR={11} o={P.l('0.72s', 12)} knot={Math.min(1.4, knot)} shift={shiftOn ? t * 1.5 : 0} widths={1} /> : null}
        {/* the why? line */}
        {why > 0 && back < 1 ? <path d={`M${NX - 160},${NY + 100} L${lerp(NX - 160, NX + NW / 2, why)},${NY + 100}`} stroke={C.text} strokeWidth={3} strokeDasharray="6 6" opacity={1 - back} /> : null}
        {why > 0 && back < 1 ? <Tx x={NX - 210} y={NY + 110} s={30} c={C.text} w={700} a="middle" o={1 - back}>why?</Tx> : null}
        {back > 0 && back < 1 ? <path d={`M${NX + NW / 2},${NY + 130} L${lerp(NX + NW / 2, NX - 160, back)},${NY + 130}`} stroke={C.dim} strokeWidth={3} strokeDasharray="3 8" /> : null}
        {/* teal bar: every test passed */}
        {S.on('1.44s') ? <g><rect x={NX} y={NY + NH + 30} width={NW} height={22} rx={11} fill={rgba(C.teal, 0.15)} stroke={rgba(C.teal, 0.6)} strokeWidth={2} /><rect x={NX} y={NY + NH + 30} width={NW * P.e('1.44s', 30)} height={22} rx={11} fill={C.teal} /></g> : null}
        {/* the data sheet */}
        {sheet > 0 ? <g transform={`translate(${lerp(-300, 0, sheet)},0)`} opacity={sheet}>
          <rect x={180} y={NY} width={380} height={NH + 40} rx={12} fill={C.panel2} stroke={C.teal} strokeWidth={3} />
          {Array.from({length: 40}, (_, k) => {
            const c = k % 8, r = Math.floor(k / 8);
            const hole = [3, 12, 22, 29].includes(k) && holes > 0;
            const x = 210 + c * 44, y = NY + 30 + r * 42;
            return hole ? <circle key={k} cx={x} cy={y} r={10} fill="none" stroke={C.red} strokeWidth={2} strokeDasharray="3 3" /> : <circle key={k} cx={x} cy={y} r={9} fill={C.teal} />;
          })}
          {clash > 0 ? <g opacity={clash}><rect x={210 + 5 * 44 + 8} y={NY + 30 + 2 * 42 - 22} width={18} height={12} fill={C.gold} /><rect x={210 + 6 * 44 + 8} y={NY + 30 + 2 * 42 - 22} width={18} height={12} fill={C.red} /></g> : null}
          {swap > 0 ? <rect x={210 + 1 * 44 + 8} y={NY + 30 + 4 * 42 - 22} width={18} height={12} fill={mix(C.gold, C.red, swap)} /> : null}
        </g> : null}
        {/* trained in / works in */}
        {frames > 0 ? <g opacity={frames}>
          <rect x={1250} y={NY} width={260} height={180} rx={12} fill={rgba(C.teal, 0.06)} stroke={C.teal} strokeWidth={3} />
          <line x1={1250} y1={NY + 120} x2={1510} y2={NY + 120} stroke={C.teal} strokeWidth={3} />
          <rect x={1540} y={NY} width={260} height={180} rx={12} fill={rgba(C.amber, 0.06)} stroke={C.amber} strokeWidth={3} />
          <path d={`M1540,${NY + 70} Q1640,${NY + 40} 1800,${NY + 90}`} fill="none" stroke={C.amber} strokeWidth={3} />
        </g> : null}
        {once > 0 ? <TickG x={NX + NW + 40} y={NY + 40} c={C.violet} p={1} s={0.9} /> : null}
        {once > 0 ? <rect x={NX + NW + 10} y={NY + 10} width={60} height={60} fill={C.bg} opacity={1 - once} /> : null}
        {cont > 0 ? <line x1={100} y1={1000} x2={lerp(100, 1820, cont)} y2={1000} stroke={C.green} strokeWidth={6} strokeLinecap="round" /> : null}
        {/* answer lines */}
        {S.on('8.96s') ? [0, 1, 2, 3].map(i => <line key={i} x1={360} y1={720 + i * 72} x2={1560} y2={720 + i * 72} stroke={C.line} strokeWidth={3} opacity={P.l('8.96s', 8, i * 3)} />) : null}
      </Svg>
      <Lbl at="1.44s" x={NX - 200} y={NY + NH + 62} w={NW + 400} a="center" s={26} c={C.teal} it>unseen test data: every test passed</Lbl>
      <Lbl at="31.24s" x={1250} y={NY + 190} w={260} a="center" s={26} c={C.teal} wt={700}>trained in</Lbl>
      <Lbl at="31.24s" x={1540} y={NY + 190} w={260} a="center" s={26} c={C.amber} wt={700}>works in</Lbl>
      {ans.map((a, i) => <Lbl key={i} at={ansAt[i]} x={370} y={672 + i * 72} s={34} wt={700} c={i === 3 ? C.green : C.text}>{a}</Lbl>)}
      <Ring x={1760} y={190} />
    </>
  );
};

// ---------------------------------------------------------------- S4-4 Verifying a frozen network
const blob = (cx: number, cy: number, R: number, seed: string, jag = 0.3, n = 26) => 'M' + Array.from({length: n}, (_, i) => {
  const a = (i / n) * Math.PI * 2;
  const r = R * (1 + jag * (rnd(seed + i) - 0.5) + 0.25 * Math.sin(a * 2 + 1));
  return `${(cx + r * Math.cos(a) * 1.25).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
}).join(' L') + ' Z';
export const F20: React.FC = () => {
  const S = useS();
  const P = useP();
  const t = useClock();
  const frozen = S.on('7.44s');
  const frost = P.e('7.44s', 16);
  const coll = P.e('11.68s', 24);
  const exact = P.e('14.72s', 20);
  const hull = P.e('16.36s', 20);
  const shade = P.e('18.00s', 14);
  const unsafe = P.e('20.40s', 12);
  const br = P.e('21.80s', 12);
  const CX = 1330, CY = 560;
  return (
    <>
      <H color={C.violet}>Verifying a frozen network</H>
      <Svg>
        {S.on('1.04s') ? <Net x={220} y={400} w={360} h={240} layers={[3, 4, 4, 2]} nodeR={13} o={P.l('1.04s', 12) * (1 - 0.4 * coll)} shift={frozen ? 7.44 * 1.5 : t * 1.5} frost={frost} /> : null}
        {S.on('4.08s') ? <rect x={150} y={330} width={500} height={380} rx={24} fill="none" stroke={C.violet} strokeWidth={5} strokeDasharray={`${1760 * P.e('4.08s', 18)} 1760`} /> : null}
        {/* the output plane */}
        {coll > 0 ? <g opacity={coll}>
          <line x1={920} y1={880} x2={1780} y2={880} stroke={C.dim} strokeWidth={3} />
          <line x1={940} y1={900} x2={940} y2={260} stroke={C.dim} strokeWidth={3} />
          <path d={blob(CX, CY, 130 * coll, 'o', 0.5, 30)} fill={rgba(C.gold, 0.4)} />
          <path d="M650,520 C760,520 820,560 1000,560" fill="none" stroke={rgba(C.gold, 0.6)} strokeWidth={4} strokeDasharray="8 8" />
        </g> : null}
        {exact > 0 ? <path d={blob(CX, CY, 130, 'o', 0.5, 30)} fill="none" stroke={C.gold} strokeWidth={4} strokeDasharray={`${1300 * exact} 1300`} /> : null}
        {hull > 0 ? <>
          {shade > 0 ? <path d={`M1100,400 L1500,360 L1610,520 L1560,720 L1200,760 L1080,600 Z ${blob(CX, CY, 130, 'o', 0.5, 30)}`} fill={rgba(C.violet, 0.2 * shade)} fillRule="evenodd" /> : null}
          <path d="M1100,400 L1500,360 L1610,520 L1560,720 L1200,760 L1080,600 Z" fill="none" stroke={C.violet} strokeWidth={5} strokeDasharray={`${1700 * hull} 1700`} />
        </> : null}
        {unsafe > 0 ? <path d="M1700,300 L1780,300 L1780,860 L1690,860 Q1740,600 1700,300 Z" fill={rgba(C.red, 0.3)} stroke={C.red} strokeWidth={3} opacity={unsafe} /> : null}
        {br > 0 ? <g opacity={br}>
          <path d="M1612,500 L1612,480 L1702,480 L1702,500" fill="none" stroke={C.green} strokeWidth={4} />
          <TickG x={1657} y={440} c={C.green} s={1} p={P.e('21.80s', 12, 6)} />
        </g> : null}
      </Svg>
      <Lbl at="4.08s" x={150} y={720} w={500} a="center" s={30} c={C.violet} wt={700}>formal verification</Lbl>
      <Lbl at="7.44s" x={150} y={764} w={500} a="center" s={28} c={C.dim} it>learning stopped</Lbl>
      <Lbl at="11.68s" x={960} y={240} s={28} c={C.gold} wt={700}>all its outputs</Lbl>
      <Illus x={960} y={900} at="11.68s" />
      <Lbl at="14.72s" out="16.36s" x={1100} y={780} s={28} c={C.gold} it>exactly</Lbl>
      <Lbl at="16.36s" x={1080} y={780} w={600} s={28} c={C.violet} wt={700} it>an over-approximation</Lbl>
      <Lbl at="18.00s" x={1080} y={820} w={600} s={26} c={C.violet} it>covers everything it could do</Lbl>
      <Lbl at="20.40s" x={1560} y={240} w={260} a="right" s={28} c={C.red} wt={700}>unsafe outputs</Lbl>
      <Lbl at="21.80s" x={1300} y={300} w={400} a="right" s={28} c={C.green} wt={700}>the property holds</Lbl>
      {[['25.04s', 'SMT solvers'], ['26.40s', 'linear programming'], ['27.84s', 'abstract interpretation'], ['29.52s', 'reachability analysis']].map(([k, l], i) => (
        <In key={i} at={k} x={120 + i * 440} y={950} from="up"><span style={{...txt(28, 700, C.violet), padding: '6px 16px', borderRadius: 999, border: `2px solid ${rgba(C.violet, 0.7)}`, background: rgba(C.violet, 0.1)}}>{l}</span></In>
      ))}
      <Svg><Arrow x1={1480} y1={360} x2={560} y2={330} at="32.88s" color={C.green} w={4} bend={-120} dur={22} /></Svg>
      <Lbl at="32.88s" d={14} x={150} y={808} w={500} a="center" s={28} c={C.green} wt={700} it>results can guide retraining</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S4-5 Three tools
export const F21: React.FC = () => {
  const S = useS();
  const P = useP();
  const t = useClock();
  const PX = [100, 680, 1260], PW = 560, PY = 250, PH = 620;
  const morph = P.e('7.20s', 20);
  const env = P.e('10.24s', 14);
  const comb = P.e('11.76s', 14);
  const sim = P.l('14.16s', 60);
  const fail = S.on('16.24s');
  const clip = P.e('17.20s', 20);
  const gate = P.e('23.04s', 12);
  const dots = S.on('26.48s') ? (t - 26.68) : -1;
  const stop = S.on('30.16s');
  const copy = P.e('36.32s', 20);
  const LX = PX[2] + PW / 2, LY = PY + 300, LR = 150;
  return (
    <>
      <H color={C.gold}>Three tools</H>
      <Svg>
        {PX.map((x, i) => S.on('0.00s', i * 4) ? <g key={i} opacity={P.l('0.00s', 10, i * 4)}>
          <rect x={x} y={PY} width={PW} height={PH} rx={22} fill={rgba(C.panel, 0.8)} stroke={C.line} strokeWidth={2.5} />
          <circle cx={x + 40} cy={PY + 40} r={22} fill={C.panel2} stroke={C.dim} strokeWidth={2.5} />
          <Tx x={x + 40} y={PY + 50} s={26} c={C.text} w={800} a="middle">{i + 1}</Tx>
        </g> : null)}
        {/* panel 1 */}
        {S.on('4.40s') && morph < 1 ? <Net x={PX[0] + 90} y={PY + 170} w={220} h={160} layers={[2, 3, 2]} nodeR={11} o={P.l('4.40s', 10) * (1 - morph)} /> : null}
        {morph > 0 ? <g opacity={morph}>
          {[[PX[0] + 120, PY + 200, 'cruise'], [PX[0] + 280, PY + 320, 'brake']].map(([x, y, n], i) => <g key={i}><rect x={(x as number) - 70} y={(y as number) - 34} width={140} height={68} rx={20} fill={rgba(C.violet, 0.15)} stroke={C.violet} strokeWidth={3} /><Tx x={x as number} y={(y as number) - 4} s={22} mono c={C.text} a="middle">{n}</Tx><Tx x={x as number} y={(y as number) + 22} s={18} mono c={C.dim} a="middle">ẋ = f(x)</Tx></g>)}
          <path d={`M${PX[0] + 190},${PY + 210} Q${PX[0] + 280},${PY + 210} ${PX[0] + 280},${PY + 282}`} fill="none" stroke={C.violet} strokeWidth={3} />
          <path d={`M${PX[0] + 210},${PY + 320} Q${PX[0] + 120},${PY + 320} ${PX[0] + 120},${PY + 238}`} fill="none" stroke={C.violet} strokeWidth={3} />
        </g> : null}
        {env > 0 ? <g opacity={env} transform={`translate(${(1 - env) * 60},0)`}><rect x={PX[0] + 390} y={PY + 200} width={130} height={140} rx={14} fill={rgba(C.amber, 0.12)} stroke={C.amber} strokeWidth={3} /><line x1={PX[0] + 360} y1={PY + 270} x2={PX[0] + 390} y2={PY + 270} stroke={C.amber} strokeWidth={4} /></g> : null}
        {comb > 0 ? <rect x={PX[0] + 30} y={PY + 140} width={PW - 60} height={260} rx={18} fill="none" stroke={C.violet} strokeWidth={4} strokeDasharray={`${1500 * comb} 1500`} /> : null}
        <TickG x={PX[0] + PW - 50} y={PY + 130} p={P.e('11.76s', 10, 12)} c={C.violet} />
        {/* panel 2 */}
        {sim > 0 ? <g>
          <clipPath id="strip"><rect x={PX[1] + 30} y={PY + 170} width={PW - 60} height={120} /></clipPath>
          <g clipPath="url(#strip)">
            {Array.from({length: 7}, (_, i) => {
              const x = PX[1] + 40 + i * 130 - sim * 300 * (fail ? 0 : 1) - (fail ? 300 * clamp01((S.at('16.24s') - S.at('14.16s')) / 60) : 0);
              const isF = i === 3;
              if (isF && clip > 0) return null;
              return <g key={i}><rect x={x} y={PY + 180} width={110} height={100} rx={8} fill={isF && fail ? rgba(C.red, 0.25) : rgba(C.teal, 0.1)} stroke={isF && fail ? C.red : C.teal} strokeWidth={3} /><path d={`M${x + 10},${PY + 260} L${x + 50},${PY + 220} L${x + 100},${PY + 240}`} fill="none" stroke={isF && fail ? C.red : C.teal} strokeWidth={2} /></g>;
            })}
          </g>
        </g> : null}
        {clip > 0 ? (() => {
          const fx = PX[1] + 40 + 3 * 130 - 300 * clamp01((S.at('16.24s') - S.at('14.16s')) / 60);
          return <g transform={`translate(${lerp(fx, PX[1] + 225, clip)},${lerp(PY + 180, PY + 430, clip)})`}><rect width={110} height={100} rx={8} fill={rgba(C.red, 0.25)} stroke={C.red} strokeWidth={3} /></g>;
        })() : null}
        {S.on('17.20s') ? <path d={`M${PX[1] + 120},${PY + 410} L${PX[1] + 130},${PY + 560} L${PX[1] + 430},${PY + 560} L${PX[1] + 440},${PY + 410}`} fill={rgba(C.gold, 0.08)} stroke={C.gold} strokeWidth={3} opacity={P.l('17.20s', 10)} /> : null}
        {/* panel 3: the training loop with a gate */}
        {S.on('s3') ? <g opacity={P.l('s3', 10)}>
          <circle cx={LX} cy={LY} r={LR} fill="none" stroke={C.gold} strokeWidth={6} />
          <polygon points="0,0 -18,-10 -18,10" fill={C.gold} transform={`translate(${LX},${LY - LR}) rotate(0)`} />
        </g> : null}
        {gate > 0 ? <g opacity={gate}>
          <rect x={LX + LR - 22} y={LY - 40} width={44} height={80} rx={10} fill={rgba(C.green, 0.2)} stroke={C.green} strokeWidth={4} />
        </g> : null}
        {dots >= 0 ? Array.from({length: 4}, (_, i) => {
          let a = -Math.PI / 2 + ((dots * 1.6 + i * 1.57) % (Math.PI * 2));
          const red = i === 1 && stop;
          if (red) a = -0.32;
          return <circle key={i} cx={LX + LR * Math.cos(a)} cy={LY + LR * Math.sin(a)} r={13} fill={red ? C.red : C.gold} stroke={C.bg} strokeWidth={2} />;
        }) : null}
        {S.on('s3') ? <g opacity={P.l('s3', 10)}>
          <Arrow x1={LX} y1={LY + LR + 6} x2={LX} y2={LY + LR + 90} at="s3" color={S.on('31.96s') ? C.line : C.gold} w={5} />
        </g> : null}
        {copy > 0 ? <g opacity={copy}>
          <rect x={PX[2] + 330} y={PY + PH + 30} width={160} height={90} rx={14} fill={rgba(C.gold, 0.12)} stroke={C.gold} strokeWidth={3} />
          <rect x={PX[2] + 455} y={PY + PH + 50} width={24} height={50} rx={6} fill={rgba(C.green, 0.25)} stroke={C.green} strokeWidth={3} />
        </g> : null}
      </Svg>
      <Lbl at="2.40s" x={PX[0] + 80} y={PY + 22} s={36} wt={800} c={C.text}>Verisig</Lbl>
      <Lbl at="4.40s" out="7.20s" x={PX[0] + 40} y={PY + 420} w={480} s={28} c={C.gold} wt={700}>a trained network controller</Lbl>
      <Lbl at="7.20s" x={PX[0] + 40} y={PY + 420} w={480} s={28} c={C.violet} wt={700}>a hybrid automaton</Lbl>
      <Lbl at="10.24s" x={PX[0] + 40} y={PY + 464} w={480} s={28} c={C.amber} wt={700}>+ an environment model</Lbl>
      <Lbl at="11.76s" x={PX[0] + 40} y={PY + 508} w={480} s={28} c={C.text} it>checked together</Lbl>
      <Lbl at="13.12s" x={PX[1] + 80} y={PY + 22} s={36} wt={800} c={C.text}>VerifAI</Lbl>
      <Lbl at="14.16s" x={PX[1] + 40} y={PY + 110} s={28} c={C.teal} wt={700}>simulation</Lbl>
      <Lbl at="16.24s" x={PX[1] + 40} y={PY + 310} w={480} s={28} c={C.red} wt={700}>a property fails: a counterexample</Lbl>
      <Lbl at="17.20s" x={PX[1] + 120} y={PY + 570} w={320} a="center" s={28} c={C.gold} wt={700}>new training data</Lbl>
      <Lbl at="20.56s" x={PX[2] + 80} y={PY + 22} w={460} s={30} wt={800} c={C.text}>a safety shield in training</Lbl>
      <Lbl at="23.04s" x={LX + LR + 10} y={LY - 100} w={120} s={26} c={C.green} wt={800}>shield</Lbl>
      <Lbl at="s3" x={LX - 80} y={LY - 20} w={160} a="center" s={26} c={C.gold} wt={700}>training</Lbl>
      <Lbl at="30.16s" x={LX - 220} y={LY + LR + 100} w={440} a="center" s={26} c={C.dim} it>unsafe: the policy isn't updated</Lbl>
      <Lbl at="36.32s" x={PX[2]} y={PY + PH + 50} w={320} a="right" s={26} c={C.text} it>after deployment, too</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S4-6 A shield at runtime
const SAFE = 'M260,520 C300,400 620,390 820,430 C1020,470 1180,380 1420,420 C1640,460 1700,620 1620,760 C1520,920 1160,900 900,860 C640,820 360,900 280,780 C220,690 230,600 260,520 Z';
export const F22: React.FC = () => {
  const S = useS();
  const P = useP();
  const t = useClock();
  const space = P.e('8.96s', 16);
  const safeIn = P.e('10.32s', 10);
  const fO = S.at('10.32s'), f1 = S.at('11.80s');
  const ow = clamp01((S.f - fO) / Math.max(1, f1 - fO)) * 6;
  const olOn = S.on('10.32s') && !S.on('11.80s');
  const p0 = {x: 640, y: 640};
  const a1 = {x: 860, y: 600};
  const prop1 = P.e('14.00s', 12), fan1 = P.e('17.44s', 14), mv1 = P.e('19.20s', 14);
  const a2 = {x: 1140, y: 520};
  const prop2 = P.e('20.40s', 12), fan2 = P.e('21.20s', 16);
  const sh = P.e('25.20s', 14);
  const g2 = P.e('26.88s', 14);
  const a3 = {x: 1100, y: 690};
  const mv2 = P.e('30.72s', 18);
  const pt = mv2 > 0 ? {x: lerp(a1.x, a3.x, mv2), y: lerp(a1.y, a3.y, mv2)} : {x: lerp(p0.x, a1.x, mv1), y: lerp(p0.y, a1.y, mv1)};
  const fan = (from: {x: number; y: number}, p: number, spread: number, len: number, ang0: number, bad: number[]) => Array.from({length: 6}, (_, i) => {
    const a = ang0 + (i - 2.5) * spread;
    const ex = from.x + Math.cos(a) * len * p, ey = from.y + Math.sin(a) * len * p;
    const isBad = bad.includes(i) && p > 0.8;
    return <g key={i}><line x1={from.x} y1={from.y} x2={ex} y2={ey} stroke={isBad ? C.red : rgba(C.text, 0.7)} strokeWidth={2.5} strokeDasharray="6 6" />{isBad ? <circle cx={ex} cy={ey} r={7} fill={C.red} /> : null}</g>;
  });
  const learnShift = S.on('5.76s') ? t * 1.5 : 0;
  return (
    <>
      <Svg>
        {S.on('0.00s') ? <Net x={150} y={150} w={200} h={110} layers={[2, 3, 2]} nodeR={10} o={P.l('0.00s', 12)} shift={learnShift} /> : null}
        {S.on('0.00s') ? <Probe x={460} y={180} s={1.2} o={P.l('0.00s', 12) * (1 - sh)} /> : null}
        {space > 0 ? <rect x={100} y={330} width={1720} height={670} rx={24} fill={rgba(C.red, 0.1 * safeIn)} stroke={C.line} strokeWidth={3} opacity={space} /> : null}
      </Svg>
      {/* the safe area: traced by outline during its window, then a plain stroke */}
      {safeIn > 0 ? (
        <Fx x={0} y={0} w={1920} h={1080} effects={olOn ? [outline({width: Math.max(1, Math.min(100, ow)), color: '#5fe08a', opacity: 1, outlineOnly: false, edgeSimplification: 0} as any)] : []}>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            <path d={SAFE} fill={mix('#1a1c33', '#13362a', safeIn)} stroke={!olOn && S.on('11.80s') ? C.green : 'none'} strokeWidth={6} />
          </svg>
        </Fx>
      ) : null}
      <Svg>
        {/* first step: inside */}
        {prop1 > 0 && !S.on('20.40s') ? <>
          {fan1 > 0 ? fan(a1, fan1, 0.22, 150, -0.1, []) : null}
          <Arrow x1={p0.x} y1={p0.y} x2={a1.x} y2={a1.y} at="14.00s" color={C.gold} w={6} />
        </> : null}
        {/* second step: its futures reach the margin */}
        {prop2 > 0 ? <g opacity={1 - g2}>
          {fan2 > 0 ? fan(a2, fan2, 0.25, 260, -0.25, [0, 1, 2]) : null}
          <Arrow x1={a1.x} y1={a1.y} x2={a2.x} y2={a2.y} at="20.40s" color={C.gold} w={6} />
        </g> : null}
        {g2 > 0 ? <g opacity={g2}>
          {fan(a3, g2, 0.2, 140, 0.2, [])}
          <Arrow x1={a1.x} y1={a1.y} x2={a3.x} y2={a3.y} at="26.88s" color={C.green} w={6} />
        </g> : null}
        {S.on('s2') ? <circle cx={pt.x} cy={pt.y} r={16} fill={C.blue} stroke={C.bg} strokeWidth={3} opacity={P.l('s2', 8)} /> : null}
        {sh > 0 ? <ShieldG x={lerp(460, pt.x - 50, sh)} y={lerp(180, pt.y - 60, sh)} s={1.1} o={sh} /> : null}
      </Svg>
      <Lbl at="0.00s" x={530} y={160} s={30} c={C.text} wt={700}>a learned module, and a monitor</Lbl>
      <Illus x={1600} y={350} at="8.96s" />
      <Lbl at="8.96s" x={130} y={346} s={30} c={C.dim} wt={700}>the system's state space</Lbl>
      <Lbl at="10.32s" d={10} x={360} y={560} s={34} c={C.green} wt={800}>safe</Lbl>
      <Lbl at="10.32s" d={16} x={1640} y={930} s={30} c={C.red} wt={700}>unsafe</Lbl>
      <Lbl at="14.00s" out="20.40s" x={a1.x - 40} y={a1.y + 40} s={28} c={C.gold} wt={700} it>proposed step</Lbl>
      <Lbl at="17.44s" out="20.40s" x={a1.x + 160} y={a1.y - 50} s={26} c={C.dim} it>can always stay safe</Lbl>
      <Lbl at="21.20s" out="26.88s" x={900} y={930} w={600} s={28} c={C.red} wt={700} it>could lead into an unsafe area</Lbl>
      <Lbl at="25.20s" x={a1.x - 340} y={a1.y - 140} w={300} a="right" s={30} c={C.green} wt={800}>online shield</Lbl>
      <Lbl at="26.88s" x={a3.x + 60} y={a3.y + 30} w={560} s={28} c={C.green} wt={700} it>guaranteed to stay in the safe area</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S4-7 Simplex
export const F23: React.FC = () => {
  const S = useS();
  const P = useP();
  const sw1 = P.e('16.08s', 12);
  const lock = P.e('18.48s', 10) * (1 - P.e('26.32s', 8));
  const back = P.e('26.32s', 14, 6);
  const leverA = lerp(-28, 28, sw1) - 56 * back; // degrees: up = gold, down = green
  const flash = S.on('13.92s') ? 0.5 + 0.5 * Math.sin((S.f - S.at('13.92s')) / 2.5) : 0;
  // the error trace and the band
  const TX0 = 200, TX1 = 1500, TY = 870;
  const tr = P.l('29.76s', Math.round((34.4 - 29.76) * 30));
  const split = P.e('31.16s', 14);
  const clean = S.on('32.88s');
  const err = (x: number) => TY - 6 - 26 * Math.sin(x / 38) - 10 * Math.sin(x / 13);
  const hi = TY - 45 * split, lo = TY + 45 * split;
  // ghost lever: flickers on each crossing of the single threshold; once split, one clean switch
  const head = TX0 + (TX1 - TX0) * tr;
  const ghostUp = clean ? head > 1100 : err(head) < TY;
  const LVX = 960, LVY = 470;
  return (
    <>
      <H color={C.green} at="2.00s">Simplex</H>
      <In at="3.52s" x={200} y={290} w={420} h={170} from="left">
        <MiniCard c={C.gold} h="100%"><div style={txt(32, 800, C.gold)}>advanced module</div><div style={{...txt(26, 500, C.dim), marginTop: 6}}>say, a learned one</div>
          <svg width={360} height={40} style={{marginTop: 6}}>{Array.from({length: 12}, (_, i) => <circle key={i} cx={14 + i * 30} cy={18} r={8} fill={rgba(C.gold, 0.6)} />)}</svg>
        </MiniCard>
      </In>
      <In at="7.36s" x={200} y={520} w={420} h={150} from="left">
        <MiniCard c={C.green} h="100%"><div style={txt(32, 800, C.green)}>baseline module</div><div style={{...txt(26, 500, C.dim), marginTop: 6}}>simpler, guaranteed behavior</div></MiniCard>
      </In>
      <In at="3.52s" d={20} x={1380} y={380} w={340} h={180} from="right">
        <MiniCard c={C.blue} h="100%"><div style={{...txt(34, 800, C.blue), textAlign: 'center', marginTop: 40}}>the system</div></MiniCard>
      </In>
      <Svg>
        {S.on('3.52s') ? <path d="M620,375 L820,375 L900,440" fill="none" stroke={flash > 0 && !S.on('16.08s') ? mix(C.gold, C.red, flash) : C.gold} strokeWidth={5} opacity={P.l('3.52s', 10)} /> : null}
        {S.on('7.36s') ? <path d="M620,595 L820,595 L900,500" fill="none" stroke={C.green} strokeWidth={5} opacity={P.l('7.36s', 10)} /> : null}
        <TickG x={580} y={560} p={P.e('10.72s', 12)} c={C.green} s={0.9} />
        {S.on('10.72s') ? <g opacity={P.l('10.72s', 10, 6)}>
          <line x1={LVX} y1={LVY} x2={1380} y2={LVY} stroke={C.blue} strokeWidth={5} />
          <circle cx={LVX} cy={LVY} r={16} fill={C.panel2} stroke={C.text} strokeWidth={4} />
          <g transform={`rotate(${180 - leverA} ${LVX} ${LVY})`}><line x1={LVX} y1={LVY} x2={LVX + 80} y2={LVY} stroke={C.text} strokeWidth={8} strokeLinecap="round" /><circle cx={LVX + 84} cy={LVY} r={10} fill={C.text} /></g>
          {lock > 0 ? <g opacity={lock} transform={`translate(${LVX + 40},${LVY - 70})`}><rect x={-20} y={0} width={40} height={32} rx={6} fill={C.slate} /><path d={`M-12,0 L-12,${-12 + 8 * (1 - lock)} A12,12 0 0 1 12,-12 L12,0`} fill="none" stroke={C.slate} strokeWidth={5} /></g> : null}
        </g> : null}
        {/* the chattering threshold, split into a band */}
        {tr > 0 ? <g>
          {split < 1 ? <line x1={TX0} y1={TY} x2={TX1} y2={TY} stroke={C.dim} strokeWidth={3} strokeDasharray="12 10" opacity={1 - split} /> : null}
          {split > 0 ? <g opacity={split}>
            <rect x={TX0} y={hi} width={TX1 - TX0} height={lo - hi} fill={rgba(C.green, 0.08)} />
            <line x1={TX0} y1={hi} x2={TX1} y2={hi} stroke={C.green} strokeWidth={3} strokeDasharray="12 10" />
            <line x1={TX0} y1={lo} x2={TX1} y2={lo} stroke={C.green} strokeWidth={3} strokeDasharray="12 10" />
          </g> : null}
          <path d={Array.from({length: Math.max(2, Math.round(140 * tr))}, (_, k) => { const x = TX0 + k * ((TX1 - TX0) / 140); return `${k ? 'L' : 'M'}${x},${err(x) - (clean ? 0 : 0)}`; }).join(' ')} fill="none" stroke={C.gold} strokeWidth={4} />
          <g transform={`translate(1640,${TY})`} opacity={0.75}>
            <circle r={12} fill={C.panel2} stroke={C.dim} strokeWidth={3} />
            <line x1={0} y1={0} x2={-60 * Math.cos(ghostUp ? -0.5 : 0.5)} y2={-60 * Math.sin(ghostUp ? -0.5 : 0.5) * -1} stroke={C.dim} strokeWidth={6} strokeLinecap="round" />
          </g>
        </g> : null}
      </Svg>
      <Lbl at="13.92s" out="16.08s" x={640} y={300} s={28} c={C.red} wt={700}>violates the requirements</Lbl>
      <Lbl at="16.08s" out="18.10s" x={660} y={640} s={28} c={C.green} wt={700}>control switches to the baseline</Lbl>
      <Lbl at="18.48s" out="25.90s" x={660} y={640} w={700} s={28} c={C.slate} wt={700}>original Simplex: the baseline keeps control</Lbl>
      <Lbl at="26.32s" x={660} y={640} w={700} s={28} c={C.gold} wt={700}>hand control back</Lbl>
      <Lbl at="29.76s" x={TX0} y={TY - 140} s={28} c={C.gold} wt={700}>the advanced module's error</Lbl>
      <Lbl at="31.16s" x={TX0 + 520} y={TY - 140} w={780} s={26} c={C.green} it>switch out at the upper, back at the lower (one way to do it, illustration)</Lbl>
      <Lbl at="29.76s" x={1580} y={TY + 40} w={140} a="center" s={24} c={C.dim}>switch</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S4-8 A taxiing aircraft
export const F24: React.FC = () => {
  const S = useS();
  const P = useP();
  const t = useClock();
  const TW = {x: 100, y: 600, w: 1160, h: 380};
  const CLY = TW.y + TW.h / 2;
  const way = P.e('8.80s', 18);
  const pxF0 = S.at('34.52s'), pxF1 = S.at('36.50s');
  const pxP = clamp01((S.f - pxF0) / Math.max(1, pxF1 - pxF0));
  const pxOn = S.on('34.52s');
  const drift = P.e('34.52s', 50);
  const amberP = S.on('36.24s');
  const stop = P.e('38.72s', 20);
  const run = S.on('8.80s') ? Math.min(t - 9, 29.6) : 0;
  const ax = 300 + run * 14 * (1 - 0.5 * stop);
  const off = 46 * (1 - stop) * Math.sin(run / 5) * 0.6 + 30 * (1 - stop);
  const ay = CLY - off;
  const probesDown = P.e('15.76s', 22);
  const PRX = [600, 860, 1120];
  const pY = lerp(210, 520, probesDown);
  const hop = S.on('19.76s') ? Math.floor((S.f - S.at('19.76s')) / 18) % 3 : 0;
  const selI = S.on('20.88s') ? 1 : hop;
  const frm = P.e('29.92s', 14);
  const brY = ay + 40;
  const est = CLY + (drift > 0 ? 70 * drift : 0);
  return (
    <>
      <Svg>
        {/* the taxiway */}
        {way > 0 ? <g opacity={way}>
          <rect x={TW.x} y={TW.y} width={TW.w} height={TW.h} rx={16} fill={rgba(C.slate, 0.1)} stroke={C.line} strokeWidth={2.5} />
          <line x1={TW.x + 20} y1={CLY} x2={TW.x + TW.w - 20} y2={CLY} stroke={C.slate} strokeWidth={5} strokeDasharray="30 22" />
          <Plane x={ax} y={ay} L={220} sp={0.95} c={C.blue} fill={0.2} />
        </g> : null}
        {S.on('10.72s') ? <g opacity={P.l('10.72s', 10)}>
          <line x1={ax + 100} y1={ay} x2={ax + 100} y2={drift > 0 ? lerp(ay, est - off, drift) : CLY} stroke={C.gold} strokeWidth={4} />
          <line x1={ax + 86} y1={ay} x2={ax + 114} y2={ay} stroke={C.gold} strokeWidth={4} />
          <line x1={ax + 86} y1={drift > 0 ? lerp(ay, est - off, drift) : CLY} x2={ax + 114} y2={drift > 0 ? lerp(ay, est - off, drift) : CLY} stroke={C.gold} strokeWidth={4} />
        </g> : null}
        {/* the estimate line: from the network up and across */}
        {S.on('13.00s') ? <path d={`M1560,${880} L1560,560 L${ax + 100},560 L${ax + 100},${ay - 30}`} fill="none" stroke={rgba(C.gold, 0.7)} strokeWidth={3} strokeDasharray="8 6" opacity={P.l('13.00s', 12)} /> : null}
        {/* probes */}
        {S.on('2.32s') ? PRX.map((x, i) => {
          const sel = S.on('19.76s') && i === selI;
          return <g key={i}>
            {sel ? <rect x={x - 40} y={pY - 40} width={80} height={110} rx={14} fill={rgba(amberP ? C.amber : C.green, 0.15)} stroke={amberP ? C.amber : C.green} strokeWidth={3} /> : null}
            <Probe x={x} y={pY} s={1.1} o={P.l('2.32s', 10, i * 4)} c={sel && amberP ? C.amber : C.green} />
          </g>;
        }) : null}
        {/* selector and manager */}
        {S.on('17.20s') ? <g opacity={P.l('17.20s', 10)}>
          <rect x={700} y={250} width={320} height={110} rx={16} fill={C.panel2} stroke={frm > 0 ? C.violet : C.slate} strokeWidth={3 + 2 * frm} />
          {S.on('19.76s') ? <line x1={860} y1={360} x2={PRX[selI]} y2={pY - 40} stroke={C.green} strokeWidth={3} /> : null}
        </g> : null}
        {S.on('20.88s') ? <g opacity={P.l('20.88s', 10)}>
          <rect x={1180} y={250} width={400} height={110} rx={16} fill={C.panel2} stroke={frm > 0 ? C.violet : C.slate} strokeWidth={3 + 2 * frm} />
        </g> : null}
        <Arrow x1={PRX[1] + 40} y1={pY - 20} x2={1240} y2={364} at="24.56s" color={C.green} w={4} bend={20} />
        <Arrow x1={1380} y1={364} x2={ax + 150} y2={ay - 40} at="26.72s" color={S.on('38.72s') ? C.green : C.line} w={S.on('38.72s') ? 7 : 4} bend={-60} />
      </Svg>
      {/* the camera inset (pixelate applies here only) and the network */}
      {S.on('13.00s') ? (
        <div style={{position: 'absolute', left: 1340, top: 620, opacity: P.l('13.00s', 10)}}>
          <Fx w={440} h={240} effects={pxOn ? [pixelate({blockSize: Math.max(1, Math.round(lerp(1, 40, pxP)))})] : []}>
            <svg width={440} height={240}>
              <rect width={440} height={240} fill="#1a2238" />
              <rect y={0} width={440} height={70} fill="#2a3556" />
              <path d="M60,240 L205,70 L235,70 L380,240 Z" fill="#3b4561" />
              {[0, 1, 2, 3].map(i => <path key={i} d={`M${220 - 6 + i * 0},${240 - i * 50} l12,0 l-2,-28 l-8,0 z`} fill="#e9ecf4" transform={`translate(${(1 - i / 4) * 0},0) scale(1,1)`} />)}
              <line x1={220} y1={240} x2={220} y2={70} stroke="#e9ecf4" strokeWidth={6} strokeDasharray="30 22" />
            </svg>
          </Fx>
          <div style={{position: 'absolute', inset: 0, border: `3px solid ${C.slate}`, borderRadius: 4, pointerEvents: 'none'}} />
        </div>
      ) : null}
      <Svg>
        {S.on('13.00s') ? <g opacity={P.l('13.00s', 10)}>
          <rect x={1460} y={890} width={200} height={90} rx={14} fill={rgba(C.gold, 0.12)} stroke={C.gold} strokeWidth={3} />
          <Net x={1490} y={905} w={140} h={60} layers={[2, 3, 3, 2]} nodeR={6} />
          <line x1={1560} y1={862} x2={1560} y2={890} stroke={C.gold} strokeWidth={3} />
        </g> : null}
      </Svg>
      <Lbl at="2.32s" x={100} y={190} s={30} c={C.green} wt={800}>several runtime monitors</Lbl>
      <Illus x={TW.x + TW.w - 190} y={TW.y + 14} at="8.80s" />
      <Lbl at="10.72s" x={TW.x + 20} y={TW.y + TW.h - 50} w={760} s={28} c={C.gold} wt={700} it>distance, estimated by a deep network</Lbl>
      <Lbl at="13.00s" x={1340} y={578} w={440} s={24} c={C.dim} it>the nose camera's view (illustration)</Lbl>
      <Lbl at="17.20s" x={700} y={280} w={320} a="center" s={30} c={C.text} wt={800}>monitor selector</Lbl>
      <Lbl at="20.88s" x={1180} y={280} w={400} a="center" s={30} c={C.text} wt={800}>contingency manager</Lbl>
      <Lbl at="29.92s" x={700} y={200} w={880} a="center" s={28} c={C.violet} wt={700}>formally specified, verified, synthesized</Lbl>
      <Lbl at="36.24s" x={300} y={490} s={26} c={C.amber} wt={700} it>no longer reliable</Lbl>
    </>
  );
};
