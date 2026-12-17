// Scenes for section 4: t-SNE
import React from 'react';
import {sphere} from '@remotion/effects/sphere';
import {liquidContours} from '@remotion/effects/liquid-contours';
import {C, FONT, MONO, H, Svg, Ring, rgba, useS, rnd} from '../kit';
import {Fx, Illus} from '../fx';
import {DATA, lerp, clamp01, smooth, Lbl, Eq, range, Sb, Sp, xr, Frac, pcond, IRIS, IrisPts, Legend, SPC, gaussK, tK, V2, DB} from '../motifs';

// ---------------------------------------------------------------- F12 From distances to probabilities
const RX = 600, RY = 560, U = 72, SG = 1.6, BH = 250;
const DD = [-5.5, -4.2, -3.1, -2.2, -1.4, -0.7, 0.9, 1.6, 2.5, 3.6, 4.8, 6.0];
const HT = DD.map(d => gaussK(d, SG));
const PP = HT.map(h => h / HT.reduce((s, v) => s + v, 0));
const BAR = {x: 150, y: 700, w: 900, h: 26};
const BX = PP.map((_, k) => BAR.x + PP.slice(0, k).reduce((s, v) => s + v, 0) * BAR.w);
const SI = PP.indexOf(Math.max(...PP));
const DENSE = range(-6, 6).map(k => k * 22), SPARSE = range(-4, 4).map(k => k * 70);
const PAIRS = range(0, 19).map(k => 0.3 + rnd('pr' + k));
const PSUM = PAIRS.reduce((s, v) => s + v, 0);

const bumpPath = (cx: number, base: number, sig: number, h: number, x0: number, x1: number) => range(0, 120).map(k => { const x = lerp(x0, x1, k / 120); return `${k ? 'L' : 'M'}${x.toFixed(1)},${(base - h * Math.exp(-((x - cx) ** 2) / (2 * sig * sig))).toFixed(1)}`; }).join('');

export const F12: React.FC = () => {
  const S = useS();
  const bump = S.ease('6.72s', 20);
  const slip = (k: number) => S.ease('8.40s', 26, k * 2);
  const ptr = S.ease('12.64s', 18);
  const close = S.lin('14.64s', 10), far = S.lin('16.88s', 10);
  const aO = 1 - S.lin('s1', 12);
  const bO = S.on('s1') ? S.lin('s1', 12) * (1 - S.lin('s2', 12)) : 0;
  const cO = S.on('s2') ? S.lin('s2', 12) : 0;
  const nb = S.ease('23.60s', 18), wb = S.ease('25.28s', 18), same = S.lin('28.52s', 10);
  const a1 = S.ease('36.32s', 16), a2 = S.ease('38.48s', 16), merge = S.ease('38.48s', 20, 40);
  const one = S.ease('43.68s', 16);
  const R: V2 = [420, 600], Sx: V2 = [1000, 600];
  return (
    <>
      <H color={C.cyan}>From distances to probabilities</H>
      <Eq x={1150} y={262} at="9.68s" s={30}>
        {pcond('s', 'r')} = <Frac n={<>exp(−{DB}{xr('x', 'r')} − {xr('x', 's')}{DB}<Sp>2</Sp> / 2σ<Sb>r</Sb><Sp>2</Sp>)</>} d={<>Σ<Sb>k≠r</Sb> exp(−{DB}{xr('x', 'r')} − {xr('x', 'k')}{DB}<Sp>2</Sp> / 2σ<Sb>r</Sb><Sp>2</Sp>)</>} />
      </Eq>
      <Lbl x={1150} y={410} at="12.64s" out="s1" s={28} w={600} c={C.dim}>the chance that r picks s as its neighbour</Lbl>
      {aO > 0 ? <div style={{opacity: aO}}>
        <Svg>
          <line x1={120} y1={RY} x2={1080} y2={RY} stroke={C.line} strokeWidth={3} />
          {S.on('6.72s') ? <path d={bumpPath(RX, RY, SG * U, BH * bump, 120, 1080)} fill={rgba(C.cyan, 0.08)} stroke={C.cyan} strokeWidth={4} /> : null}
          {DD.map((d, k) => {
            const x = RX + d * U, h = HT[k] * BH * bump, p = S.on('8.40s') ? slip(k) : 0;
            const lit = Math.abs(d) < 1.8 ? close : 0, sliv = Math.abs(d) > 3.5 ? far : 0;
            const rx = lerp(x - 4, BX[k], p), ry = lerp(RY - h, BAR.y, p), rw = lerp(8, PP[k] * BAR.w, p), rh = lerp(h, BAR.h, p);
            return <g key={k}>
              {S.on('6.72s') && h > 1 ? <rect x={rx} y={ry} width={Math.max(1.5, rw)} height={rh} fill={rgba(C.amber, 0.35 + 0.5 * lit)} stroke={sliv ? C.text : C.amber} strokeWidth={sliv ? 2.5 : 1.5} /> : null}
              <circle cx={x} cy={RY} r={11} fill={C.blue} />
            </g>;
          })}
          <circle cx={RX} cy={RY} r={14} fill={C.text} />
          {S.on('8.40s') ? <g opacity={S.lin('8.40s', 10, 20)}>
            <rect x={BAR.x} y={BAR.y} width={BAR.w} height={BAR.h} fill="none" stroke={C.text} strokeWidth={2} />
            <text x={BAR.x + BAR.w + 14} y={BAR.y + 24} fill={C.text} fontFamily={MONO} fontSize={30}>1</text>
            <text x={BAR.x - 14} y={BAR.y + 24} textAnchor="end" fill={C.dim} fontFamily={MONO} fontSize={30}>0</text>
          </g> : null}
          {S.on('12.64s') ? (() => { const x = BX[SI] + PP[SI] * BAR.w * 0.5; return <path d={`M${x},${lerp(620, BAR.y - 4, ptr)} l-14,-26 l28,0 Z`} fill={C.text} />; })() : null}
          {S.on('12.64s') ? <circle cx={RX + DD[SI] * U} cy={RY} r={20} fill="none" stroke={C.text} strokeWidth={4} opacity={S.lin('12.64s', 10, 14)} /> : null}
        </Svg>
        <Lbl x={RX - 12} y={RY + 24} at={0} s={30} mono c={C.text}>r</Lbl>
        <Lbl x={RX + DD[SI] * U - 10} y={RY + 24} at="12.64s" d={14} s={30} mono c={C.text}>s</Lbl>
        <Lbl x={150} y={760} at="8.40s" d={20} s={28} w={600} c={C.dim}>each height, normalised: the slips fill exactly 1</Lbl>
        <Lbl x={150} y={810} at="14.64s" s={30} w={600} c={C.amber}>close: high probability</Lbl>
        <Lbl x={560} y={810} at="16.88s" s={30} w={600} c={C.text}>far: almost none</Lbl>
        <Illus x={150} y={300} t="illustration" />
      </div> : null}
      {bO > 0 ? <div style={{opacity: bO}}>
        <Svg>
          <line x1={200} y1={760} x2={640} y2={760} stroke={C.line} strokeWidth={3} />
          <line x1={950} y1={760} x2={1550} y2={760} stroke={C.line} strokeWidth={3} />
          {S.on('23.60s') ? <path d={bumpPath(420, 760, 40, 230 * nb, 220, 620)} fill={rgba(C.cyan, 0.08)} stroke={C.cyan} strokeWidth={4} /> : null}
          {S.on('25.28s') ? <path d={bumpPath(1250, 760, 140, 230 * wb, 950, 1550)} fill={rgba(C.cyan, 0.08)} stroke={C.cyan} strokeWidth={4} /> : null}
          {DENSE.map(d => <circle key={d} cx={420 + d} cy={760} r={9} fill={d === 0 ? C.text : Math.abs(d) <= 66 && same > 0 ? C.amber : C.blue} />)}
          {SPARSE.map(d => <circle key={d} cx={1250 + d} cy={760} r={9} fill={d === 0 ? C.text : Math.abs(d) <= 210 && same > 0 ? C.amber : C.blue} />)}
        </Svg>
        <Lbl x={420} y={800} center width={500} at="s1" s={28} w={600} c={C.text}>dense: a narrow σ<Sb>r</Sb></Lbl>
        <Lbl x={1250} y={800} center width={600} at="s1" s={28} w={600} c={C.text}>sparse: a wide σ<Sb>r</Sb></Lbl>
        <Lbl x={830} y={870} center width={900} at="28.52s" s={30} w={700} c={C.amber}>six neighbours under each bump</Lbl>
        <Lbl x={830} y={920} center width={1100} at="33.24s" s={32} c={C.cyan}>perplexity <span style={{color: C.dim, fontWeight: 500}}>(30 in the Iris runs that follow)</span></Lbl>
        <Illus x={200} y={480} t="illustration" />
      </div> : null}
      {cO > 0 ? <div style={{opacity: cO}}>
        <Svg>
          {S.on('36.32s') ? <g opacity={1 - merge}>
            <path d={`M${R[0] + 20},${R[1] - 20} Q${(R[0] + Sx[0]) / 2},${R[1] - 150} ${Sx[0] - 20},${Sx[1] - 20}`} fill="none" stroke={C.amber} strokeWidth={4} strokeDasharray={`${700 * a1} 700`} />
            <rect x={(R[0] + Sx[0]) / 2 - 110} y={R[1] - 112} width={220 * a1} height={18} fill={rgba(C.amber, 0.6)} />
          </g> : null}
          {S.on('38.48s') ? <g opacity={1 - merge}>
            <path d={`M${Sx[0] - 20},${Sx[1] + 20} Q${(R[0] + Sx[0]) / 2},${R[1] + 150} ${R[0] + 20},${R[1] + 20}`} fill="none" stroke={C.amber} strokeWidth={4} strokeDasharray={`${700 * a2} 700`} />
            <rect x={(R[0] + Sx[0]) / 2 - 60} y={R[1] + 94} width={120 * a2} height={18} fill={rgba(C.amber, 0.6)} />
          </g> : null}
          {merge > 0 ? <line x1={R[0]} y1={R[1]} x2={Sx[0]} y2={Sx[1]} stroke={C.amber} strokeWidth={6} opacity={merge} /> : null}
          <circle cx={R[0]} cy={R[1]} r={18} fill={C.blue} /><circle cx={Sx[0]} cy={Sx[1]} r={18} fill={C.blue} />
          {S.on('43.68s') ? PAIRS.map((v, k) => { const x0 = 160 + (PAIRS.slice(0, k).reduce((s, w) => s + w, 0) / PSUM) * 1100; return <rect key={k} x={x0} y={lerp(980, 900, one)} width={(v / PSUM) * 1100 - 2} height={24} fill={rgba(C.amber, 0.55)} stroke={C.amber} strokeWidth={1} opacity={one} />; }) : null}
        </Svg>
        <Lbl x={R[0] - 10} y={R[1] + 30} at="s2" s={32} mono c={C.text}>r</Lbl>
        <Lbl x={Sx[0] - 10} y={Sx[1] + 30} at="s2" s={32} mono c={C.text}>s</Lbl>
        <Lbl x={(R[0] + Sx[0]) / 2 - 30} y={R[1] - 70} at="38.48s" d={40} s={32} mono c={C.amber}>p<Sb>rs</Sb></Lbl>
        {S.on('36.32s') && !S.on('38.48s', 40) ? <Lbl x={(R[0] + Sx[0]) / 2 - 60} y={R[1] - 176} at="36.32s" s={32} mono c={C.amber}>{pcond('s', 'r')}</Lbl> : null}
        {S.on('38.48s') && !S.on('38.48s', 40) ? <Lbl x={(R[0] + Sx[0]) / 2 - 60} y={R[1] + 124} at="38.48s" s={32} mono c={C.amber}>{pcond('r', 's')}</Lbl> : null}
        <Eq x={1150} y={560} at="36.32s" s={34}>p<Sb>rs</Sb> = ({pcond('s', 'r')} + {pcond('r', 's')})</Eq>
        <Eq x={1500} y={560} at="41.08s" s={34} c={C.amber}>/ 2N</Eq>
        <Lbl x={1150} y={640} at="36.32s" d={10} s={28} w={600} c={C.dim}>average the two directions</Lbl>
        <Eq x={1290} y={890} at="43.68s" s={34} c={C.amber}>Σ p<Sb>rs</Sb> = 1</Eq>
      </div> : null}
    </>
  );
};

// ---------------------------------------------------------------- F13 A heavy tail in the map
const KP = {x: 150, y: 330, w: 640, h: 420, dmax: 5};
const kx = (d: number) => KP.x + (d / KP.dmax) * KP.w, ky = (v: number) => KP.y + KP.h - v * KP.h;
const kpath = (f: (d: number) => number, d0 = 0, d1 = KP.dmax) => range(0, 100).map(k => { const d = lerp(d0, d1, k / 100); return `${k ? 'L' : 'M'}${kx(d).toFixed(1)},${ky(f(d)).toFixed(1)}`; }).join('');
const BC: V2 = [1380, 610], BR = 240;
const NEAR = range(0, 7).map(k => ({a: (k / 8) * 2 * Math.PI + 0.3, r: 46 + (k % 3) * 14}));
const MID = range(0, 47).map(k => ({a: (k / 48) * 2 * Math.PI + rnd('ma' + k) * 0.12, r: 120 + rnd('mr' + k) * 40}));

const BallTexture: React.FC = () => (
  <div style={{position: 'relative', width: 840, height: 700}}>
    <div style={{position: 'absolute', left: 120, top: 70, width: 600, height: 560, background: rgba(C.paper, 0.18), border: `2px solid ${rgba(C.paper, 0.6)}`}}>
      {range(0, 9).map(r => range(0, 10).map(c => (r * 11 + c) % 3 === 2 ? null : <div key={r * 11 + c} style={{position: 'absolute', left: 22 + c * 56 + (r % 2) * 20, top: 24 + r * 54, width: 20, height: 20, borderRadius: 10, background: C.blue}} />))}
    </div>
  </div>
);

export const F13: React.FC = () => {
  const S = useS();
  const axes = S.lin('4.24s', 12);
  const tdraw = S.ease('5.20s', 24);
  const shade = S.lin('11.68s', 14);
  const mark = S.lin('14.08s', 10);
  const glint = S.on('31.92s') ? Math.sin(Math.PI * S.lin('31.92s', 24)) : 0;
  const sheetIn = S.lin('21.36s', 12);
  const effOn = S.on('22.32s') && !S.on('28.5s');
  const wrap = S.ease('22.32s', 24);
  const press = S.ease('27.76s', 20);
  const ballO = effOn ? 1 - press : 0;
  const discO = S.on('27.76s') ? press : 0;
  const out = S.ease('31.92s', S.at('35.28s') - S.at('31.92s'));
  const tog = S.ease('38.72s', S.at('40.32s') - S.at('38.72s'));
  const radii = S.lin('26.08s', 12) * (1 - S.lin('27.76s', 8));
  return (
    <>
      <H color={C.cyan}>A heavy tail in the map</H>
      <Svg>
        {S.on('4.24s') ? <g opacity={axes}>
          <line x1={KP.x} y1={KP.y + KP.h} x2={KP.x + KP.w + 20} y2={KP.y + KP.h} stroke={C.dim} strokeWidth={3} />
          <line x1={KP.x} y1={KP.y + KP.h} x2={KP.x} y2={KP.y - 20} stroke={C.dim} strokeWidth={3} />
          {[0, 1, 2, 3, 4, 5].map(d => <text key={d} x={kx(d)} y={KP.y + KP.h + 36} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={24}>{d}</text>)}
          <text x={KP.x + KP.w} y={KP.y + KP.h + 78} textAnchor="end" fill={C.dim} fontFamily={FONT} fontWeight={600} fontSize={26}>distance</text>
          <text x={KP.x + 14} y={KP.y - 30} fill={C.dim} fontFamily={FONT} fontWeight={600} fontSize={26}>similarity</text>
          {shade > 0 ? <path d={`${kpath(tK, 2, 5)} L${kx(5)},${ky(gaussK(5))} ${kpath(gaussK, 2, 5).replace('M', 'L').split('L').reverse().filter(Boolean).map(s => 'L' + s).join('')} Z`} fill={rgba(C.cyan, 0.22 * shade)} /> : null}
          <path d={kpath(gaussK)} fill="none" stroke={C.amber} strokeWidth={5} />
          {S.on('5.20s') ? <path d={kpath(tK)} fill="none" stroke={C.cyan} strokeWidth={5} strokeDasharray={`${1600 * tdraw} 1600`} /> : null}
          {glint > 0 ? <path d={kpath(tK, 2, 5)} fill="none" stroke="#ffffff" strokeWidth={5 + 5 * glint} opacity={glint} /> : null}
          {mark > 0 ? <g opacity={mark}>
            <line x1={kx(3)} y1={ky(0)} x2={kx(3)} y2={ky(0.16)} stroke={C.dim} strokeWidth={2} strokeDasharray="5 5" />
            <circle cx={kx(3)} cy={ky(tK(3))} r={9} fill={C.cyan} /><circle cx={kx(3)} cy={ky(gaussK(3))} r={9} fill={C.amber} />
          </g> : null}
        </g> : null}
        {/* the disc, crowded, then spread */}
        {discO > 0 ? <g opacity={discO}>
          <ellipse cx={BC[0]} cy={BC[1]} rx={lerp(BR, 290, out) * lerp(0.3, 1, press)} ry={lerp(BR, 290, out) * lerp(0.1, 1, press)} fill={rgba(C.paper, 0.12)} stroke={rgba(C.paper, 0.6)} strokeWidth={2} />
          {MID.map((p, k) => { const r = lerp(p.r, 245 + rnd('mo' + k) * 25, out); return <circle key={k} cx={BC[0] + Math.cos(p.a) * r * press} cy={BC[1] + Math.sin(p.a) * r * press} r={14} fill={C.blue} opacity={0.8} stroke={C.bg} strokeWidth={1.5} />; })}
          {NEAR.map((p, k) => { const r = lerp(p.r, 18 + (k % 3) * 6, tog); return <circle key={k} cx={BC[0] + Math.cos(p.a) * r * press} cy={BC[1] + Math.sin(p.a) * r * press} r={14} fill={C.amber} stroke={C.bg} strokeWidth={1.5} />; })}
          {tog > 0 ? <circle cx={BC[0]} cy={BC[1]} r={56} fill="none" stroke={C.green} strokeWidth={3} strokeDasharray="8 6" opacity={tog} /> : null}
        </g> : null}
        {radii > 0 ? range(0, 5).map(k => { const a = -Math.PI / 2 + (k - 2) * 0.62; return <line key={k} x1={BC[0]} y1={BC[1]} x2={BC[0] + Math.cos(a) * BR * radii} y2={BC[1] + Math.sin(a) * BR * radii} stroke={C.amber} strokeWidth={3} />; }) : null}
        {S.on('21.36s') && !S.on('28.5s') ? <circle cx={BC[0]} cy={BC[1]} r={14} fill={C.text} opacity={1 - press} /> : null}
      </Svg>
      {/* the sheet of neighbours, wrapped onto a ball */}
      {S.on('21.36s') && !S.on('28.5s') ? (
        <Fx x={BC[0] - 420} y={BC[1] - 350} w={840} h={700} style={{opacity: sheetIn * (effOn ? ballO : 1)}}
          effects={effOn ? [sphere({radius: Math.max(1, lerp(420, BR, wrap)), rotationY: (S.f - S.at('22.32s')) * 0.9, rotationX: -14, position: [0.5, 0.5], shading: 0.4, render: 'both'})] : []}>
          <BallTexture />
        </Fx>
      ) : null}
      {effOn && S.lin('22.32s', 10) < 1 ? <div style={{position: 'absolute', left: BC[0] - 420, top: BC[1] - 350, width: 840, height: 700, opacity: 1 - S.lin('22.32s', 10)}}><BallTexture /></div> : null}
      <Lbl x={430} y={330} at="4.24s" s={30} mono c={C.amber}>exp(−d<Sp>2</Sp>/2)</Lbl>
      <Lbl x={430} y={378} at="5.20s" d={10} s={30} mono c={C.cyan}>1/(1 + d<Sp>2</Sp>)</Lbl>
      <Lbl x={430} y={424} at="8.64s" s={26} w={700} c={C.cyan}>Student-t, one degree of freedom</Lbl>
      <Lbl x={kx(3.1)} y={ky(0.2)} at="11.68s" s={26} w={600} c={C.cyan}>a heavier tail</Lbl>
      <Lbl x={430} y={500} at="14.08s" s={26} w={600} c={C.dim}>at distance 3:</Lbl>
      <Lbl x={430} y={538} at="14.08s" s={30} mono c={C.amber}>0.011</Lbl>
      <Lbl x={570} y={538} at="14.08s" s={30} mono c={C.cyan}>0.100</Lbl>
      <Lbl x={960} y={250} at="21.36s" out="27.76s" s={30} w={600} c={C.text}>neighbours in many dimensions</Lbl>
      <Lbl x={960} y={930} at="26.08s" out="27.76s" s={30} w={600} c={C.amber}>all at the same moderate distance</Lbl>
      <Lbl x={960} y={250} at="27.76s" out="31.92s" s={30} w={600} c={C.text}>squeezed into two dimensions</Lbl>
      <Lbl x={960} y={930} at="29.80s" out="31.92s" s={32} c={C.red}>no room</Lbl>
      <Lbl x={960} y={250} at="31.92s" s={30} w={600} c={C.cyan}>the heavy tail: far ones sit further apart</Lbl>
      <Lbl x={960} y={930} at="38.72s" s={32} c={C.green}>a clear group</Lbl>
      {S.on('21.36s') ? <Illus x={1600} y={930} t="illustration" at="21.36s" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- F14 Matching the two
const P5 = [0.30, 0.22, 0.15, 0.08, 0.03], Q5 = [0.10, 0.30, 0.04, 0.20, 0.12];
const HOL: V2[] = [[560, 760], [1380, 470]];
const START: V2 = [940, 640];
const boatPath = (k: number, t: number): V2 => {
  const s: V2 = [START[0] + (k ? 30 : -30), START[1] + (k ? -20 : 20)], e = HOL[k];
  const c: V2 = k ? [1240, 700] : [700, 560];
  const u = 1 - t;
  return [u * u * s[0] + 2 * u * t * c[0] + t * t * e[0], u * u * s[1] + 2 * u * t * c[1] + t * t * e[1]];
};
const Boat: React.FC<{p: V2; a?: number}> = ({p, a = 0}) => (
  <g transform={`translate(${p[0]},${p[1]}) rotate(${a})`}>
    <path d="M-30,0 L30,0 L18,14 L-18,14 Z" fill={C.paper} stroke={C.bg} strokeWidth={2} />
    <path d="M0,-30 L0,0 L-20,0 Z" fill={rgba(C.paper, 0.85)} stroke={C.bg} strokeWidth={2} />
    <path d="M0,-30 L0,0 L18,0 Z" fill={rgba(C.paper, 0.6)} stroke={C.bg} strokeWidth={2} />
  </g>
);

export const F14: React.FC = () => {
  const S = useS();
  const qm = S.ease('0.32s', S.at('3.28s') - S.at('0.32s'));
  const aO = S.on('s1') ? 1 - S.lin('s1', 12) : 1;
  const fwd = S.ease('25.12s', 14);
  const swap = S.ease('29.08s', 24);
  const cloud = S.lin('33.28s', 12);
  const floorIn = S.lin('35.52s', 18);
  const stop = S.on('40.88s');
  const ph = (Math.min(S.f, S.at('40.88s')) - S.at('35.52s')) * 0.035;
  const floorO = floorIn * (stop ? 1 - S.lin('40.88s', 10, 8) : 1);
  const effOn = S.on('35.52s') && floorO > 0;
  const drift = S.ease('37.84s', S.at('40.88s') - S.at('37.84s'));
  return (
    <>
      <H color={C.cyan}>Matching the two</H>
      {aO > 0 ? <div style={{opacity: aO}}>
        <Svg>
          {P5.map((p, k) => { const x = 170 + k * 170, q = lerp(Q5[k], lerp(Q5[k], p, 0.85), qm); return <g key={k}>
            <rect x={x} y={520 - p * 700} width={44} height={p * 700} fill={C.amber} />
            <rect x={x + 52} y={520 - q * 700} width={44} height={q * 700} fill={C.cyan} />
            <text x={x + 22} y={556} textAnchor="middle" fill={C.amber} fontFamily={MONO} fontSize={26}>p</text>
            <text x={x + 74} y={556} textAnchor="middle" fill={C.cyan} fontFamily={MONO} fontSize={26}>q</text>
          </g>; })}
          <line x1={150} y1={520} x2={1000} y2={520} stroke={C.dim} strokeWidth={2} />
        </Svg>
        <Illus x={790} y={260} t="for example" />
        <Eq x={1060} y={300} at="5.72s" s={36}>KL(P{DB}Q) =</Eq>
        <Eq x={1300} y={300} at="7.96s" s={36}>Σ<Sb>rs</Sb> p<Sb>rs</Sb></Eq>
        <Eq x={1450} y={300} at="9.76s" s={36}>log(p<Sb>rs</Sb> / q<Sb>rs</Sb>)</Eq>
        <Lbl x={1060} y={370} at="5.72s" s={28} w={600} c={C.dim}>the Kullback–Leibler divergence</Lbl>
        {/* two cost cards */}
        {S.on('12.80s') ? <>
          <div style={{position: 'absolute', left: 140, top: 620, width: 420, height: 330, borderRadius: 12, background: rgba(C.paper, 0.08 + 0.06 * fwd), border: `${2 + fwd}px solid ${rgba(fwd > 0 ? C.red : C.paper, 0.5 + 0.3 * fwd)}`, transform: `scale(${1 + 0.05 * fwd})`, transformOrigin: '50% 50%', opacity: S.lin('12.80s', 10), boxShadow: fwd > 0 ? '0 20px 50px rgba(0,0,0,0.5)' : undefined}} />
          <div style={{position: 'absolute', left: 600, top: 620, width: 420, height: 330, borderRadius: 12, background: rgba(C.paper, 0.08), border: `2px solid ${rgba(C.paper, 0.5)}`, opacity: S.lin('12.80s', 10) * (1 - 0.4 * fwd)}} />
          <Illus x={140} y={580} t="for example · natural log" at="12.80s" />
        </> : null}
        <Lbl x={166} y={640} at="14.64s" s={30} c={C.text}>neighbours, far apart</Lbl>
        <Lbl x={166} y={688} at="14.64s" d={6} s={28} mono c={C.text}>p = 0.20, q = 0.01</Lbl>
        <Lbl x={166} y={736} at="14.64s" d={14} s={28} mono c={C.red}>0.20 · log 20 ≈ 0.60</Lbl>
        {S.on('14.64s') ? <div style={{position: 'absolute', left: 512, top: 930 - 140 * S.ease('14.64s', 20, 16), width: 34, height: 140 * S.ease('14.64s', 20, 16), background: C.red}} /> : null}
        <Lbl x={626} y={640} at="19.88s" s={30} c={C.text} o={1 - 0.4 * fwd}>strangers, close</Lbl>
        <Lbl x={626} y={688} at="19.88s" d={6} s={28} mono c={C.text} o={1 - 0.4 * fwd}>p = 0.01, q = 0.20</Lbl>
        <Lbl x={626} y={736} at="19.88s" d={14} s={28} mono c={C.amber} o={1 - 0.4 * fwd}>0.01 · log 0.05 ≈ −0.03</Lbl>
        {S.on('19.88s') ? <div style={{position: 'absolute', left: 972, top: 920, width: 34, height: 10 * S.ease('19.88s', 14, 16), background: C.amber, opacity: 1 - 0.4 * fwd}} /> : null}
        <Lbl x={166} y={880} at="25.12s" s={28} w={600} c={C.red}>works hardest here</Lbl>
        {/* the asymmetry */}
        {S.on('26.64s') ? (() => {
          const ya = 660, yb = 730, d = swap;
          const yP = lerp(ya, yb, d), yQ = lerp(yb, ya, d), xo = Math.sin(Math.PI * d) * 70;
          return <>
            <Lbl x={1100 + xo} y={yP} at="26.64s" s={34} mono c={C.amber}>P = (0.9, 0.1)</Lbl>
            <Lbl x={1100 - xo} y={yQ} at="26.64s" s={34} mono c={C.cyan}>Q = (0.5, 0.5)</Lbl>
          </>;
        })() : null}
        <Lbl x={1100} y={820} at="26.64s" d={10} s={34} mono c={C.text}>KL(P{DB}Q) ≈ 0.37</Lbl>
        <Lbl x={1100} y={876} at="30.40s" s={34} mono c={C.text}>KL(Q{DB}P) ≈ 0.51</Lbl>
        <Lbl x={1100} y={600} at="26.64s" s={28} w={600} c={C.dim}>a divergence, not a distance</Lbl>
        <Lbl x={1460} y={880} at="30.40s" d={6} s={30} c={C.red}>not symmetric</Lbl>
      </div> : null}
      {/* s1: a random start on a bumpy, flowing floor (illustration) */}
      {effOn ? (
        <Fx x={160} y={300} w={1600} h={700} style={{opacity: floorO}}
          effects={[liquidContours({firstColor: '#3c4352', secondColor: '#1d2027', spacing: 40, scale: 260, complexity: 0.35, smoothness: 0.7, seed: 11, offsetX: 13.4, offsetY: 0, phase: 3.23 + ph})]}>
          <div style={{width: 1600, height: 700, borderRadius: 24, background: '#2a2f3a'}} />
        </Fx>
      ) : null}
      {S.on('s1') ? <Svg>
        {S.on('35.52s') ? HOL.map((h, k) => <ellipse key={k} cx={h[0]} cy={h[1] + 12} rx={110} ry={56} fill={rgba('#000000', 0.3 * floorIn)} stroke={rgba(C.paper, 0.55)} strokeWidth={2} strokeDasharray="10 8" opacity={floorIn} />) : null}
        {S.on('33.28s') ? range(0, 39).map(k => <circle key={k} cx={START[0] + (rnd('cx' + k) - 0.5) * 70} cy={START[1] + (rnd('cy' + k) - 0.5) * 50} r={6} fill={C.blue} opacity={cloud * (S.on('37.84s') ? 1 - 0.6 * S.lin('37.84s', 12) : 1)} />) : null}
        {S.on('37.84s') ? [0, 1].map(k => <g key={k} opacity={S.lin('37.84s', 8)}>
          <path d={range(0, 30).map(i => { const q = boatPath(k, (i / 30) * drift); return `${i ? 'L' : 'M'}${q[0]},${q[1]}`; }).join('')} fill="none" stroke={C.paper} strokeWidth={3} strokeDasharray="6 6" />
          <Boat p={boatPath(k, drift)} a={Math.sin(S.f / 9 + k) * 6 * (1 - drift)} />
        </g>) : null}
      </Svg> : null}
      <Lbl x={160} y={240} at="33.28s" s={32} w={600} c={C.text}>random start, then gradient descent</Lbl>
      <Lbl x={1100} y={240} at="37.84s" s={30} w={600} c={C.red}>not convex: two starts, two hollows</Lbl>
      {S.on('35.52s') ? <Illus x={1380} y={940} t="illustration, not the real objective" at="35.52s" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- F15 Your turn: run it twice
const SH1 = {x: 140, y: 350, w: 720, h: 520}, SH2 = {x: 1000, y: 350, w: 720, h: 520};
const mapP = (sh: typeof SH1, f: number[], s = 1): V2 => [sh.x + sh.w / 2 + f[0] * 300 * s, sh.y + sh.h / 2 - f[1] * 210 * s];
const ST0: number[][] = DATA.tsneStart0, ST1: number[][] = DATA.tsneStart1;
const box = (pts: V2[], pad = 26) => { const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]); return {x: Math.min(...xs) - pad, y: Math.min(...ys) - pad, w: Math.max(...xs) - Math.min(...xs) + 2 * pad, h: Math.max(...ys) - Math.min(...ys) + 2 * pad}; };

export const F15: React.FC = () => {
  const S = useS();
  const sh = S.sp('2.00s');
  const cloud = S.lin('12.93s', 10);
  const mv = S.ease('16.61s', 40);
  const seto = S.lin('18.37s', 12);
  const over = S.ease('25.33s', 26) * (1 - S.ease('28.77s', 26));
  const inset = S.lin('26.85s', 12) * (1 - S.lin('28.77s', 12));
  const sp = (sh_: typeof SH1, start: number[][], end: number[][]) => (i: number): V2 => {
    const a: V2 = [sh_.x + sh_.w / 2 + start[i][0] * 40, sh_.y + sh_.h / 2 - start[i][1] * 40], b = mapP(sh_, end[i]);
    return [lerp(a[0], b[0], mv), lerp(a[1], b[1], mv)];
  };
  const p1 = sp(SH1, ST0, IRIS.t0), p2raw = sp(SH2, ST1, IRIS.t1);
  const dx = (SH1.x - SH2.x) * over;
  const p2 = (i: number): V2 => { const q = p2raw(i); return [q[0] + dx, q[1]]; };
  const setB1 = box(range(0, 49).map(i => mapP(SH1, IRIS.t0[i]))), setB2 = box(range(0, 49).map(i => mapP(SH2, IRIS.t1[i])));
  const grp = (pts: number[][]) => { const g = range(50, 99).map(i => pts[i]); const cx = g.reduce((s, f) => s + f[0], 0) / 50, cy = g.reduce((s, f) => s + f[1], 0) / 50; return g.map(f => [f[0] - cx, f[1] - cy]); };
  const G1 = grp(IRIS.t0), G2 = grp(IRIS.t1);
  return (
    <>
      <H color={C.cyan}>Your turn: run it twice</H>
      <Ring x={1760} y={160} />
      {S.on('2.00s') ? [SH1, SH2].map((s, k) => (
        <div key={k} style={{position: 'absolute', left: s.x + (k ? dx : 0), top: s.y, width: s.w, height: s.h, borderRadius: 8, background: rgba(C.paper, k && over > 0 ? 0.05 : 0.08), border: `2px solid ${rgba(C.paper, 0.45)}`, opacity: Math.min(1, sh * 1.5) * (k ? 1 - 0.35 * over : 1), boxShadow: '0 16px 40px rgba(0,0,0,0.35)', zIndex: k}} />
      )) : null}
      <Lbl x={SH1.x} y={SH1.y - 50} at="2.00s" s={32} c={C.text}>run 1</Lbl>
      <Lbl x={SH2.x} y={SH2.y - 50} at="2.00s" s={32} c={C.text} o={1 - over}>run 2</Lbl>
      <Lbl x={SH1.x} y={SH1.y + SH1.h + 16} at="4.24s" s={26} mono c={C.dim}>perplexity 30 · 1,000 steps</Lbl>
      <Lbl x={SH2.x} y={SH2.y + SH2.h + 16} at="4.24s" s={26} mono c={C.dim} o={1 - over}>perplexity 30 · 1,000 steps</Lbl>
      <Lbl x={SH1.x} y={940} at="5.92s" out="10.61s" s={34} w={700} c={C.amber}>Same flowers, same settings. Same picture?</Lbl>
      <Svg>
        {S.on('12.93s') ? <>
          <IrisPts pts={p1} r={7} o={cloud} />
          <IrisPts pts={p2} r={7} o={cloud * (1 - 0.45 * over)} />
        </> : null}
        {S.on('18.37s') ? <>
          <rect x={setB1.x} y={setB1.y} width={setB1.w} height={setB1.h} rx={30} fill="none" stroke={SPC[0]} strokeWidth={3} strokeDasharray="10 7" opacity={seto} />
          <rect x={setB2.x + dx} y={setB2.y} width={setB2.w} height={setB2.h} rx={30} fill="none" stroke={SPC[0]} strokeWidth={3} strokeDasharray="10 7" opacity={seto * (1 - 0.4 * over)} />
        </> : null}
        {inset > 0 ? <g opacity={inset}>
          <rect x={1080} y={420} width={300} height={300} rx={8} fill={rgba(C.paper, 0.08)} stroke={rgba(C.paper, 0.45)} strokeWidth={2} />
          <rect x={1420} y={420} width={300} height={300} rx={8} fill={rgba(C.paper, 0.08)} stroke={rgba(C.paper, 0.45)} strokeWidth={2} />
          {G1.map((f, k) => <circle key={'a' + k} cx={1230 + f[0] * 560} cy={570 - f[1] * 420} r={7} fill={SPC[1]} />)}
          {G2.map((f, k) => <circle key={'b' + k} cx={1570 + f[0] * 560} cy={570 - f[1] * 420} r={7} fill={SPC[1]} />)}
        </g> : null}
      </Svg>
      <Lbl x={SH1.x + 20} y={SH1.y + 14} at="16.61s" out="18.37s" s={24} w={600} c={C.dim}>straight moves, not the real descent path</Lbl>
      <Lbl x={SH1.x + SH1.w - 170} y={SH1.y + SH1.h - 50} at="22.05s" s={28} mono c={C.text}>KL 0.152</Lbl>
      <Lbl x={SH2.x + SH2.w - 170} y={SH2.y + SH2.h - 50} at="22.05s" s={28} mono c={C.text} o={1 - over}>KL 0.152</Lbl>
      <Lbl x={1080} y={360} at="26.85s" out="28.77s" s={26} w={600} c={C.text}>versicolor, run 1 and run 2</Lbl>
      <Lbl x={1080} y={740} at="26.85s" out="28.77s" s={26} w={600} c={C.dim}>same flowers, different shapes</Lbl>
      <Lbl x={SH1.x} y={940} at="25.33s" out="28.77s" s={30} w={700} c={C.text}>laid over each other: the groups don't line up</Lbl>
      <Lbl x={SH1.x} y={940} at="28.77s" s={30} w={700} c={C.text}>neither is more correct</Lbl>
      {S.on('12.93s') ? <Legend x={1060} y={940} o={cloud} s={24} /> : null}
      {S.on('12.93s') ? <Illus x={SH2.x + SH2.w - 270} y={SH2.y + 14} t="one simulation each" at="12.93s" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- F16 Reading the map
const MP = {x: 120, y: 250, w: 980, h: 680};
const mp = (f: number[]): V2 => [MP.x + MP.w / 2 + f[0] * 380, MP.y + MP.h / 2 - f[1] * 270];
const PICK = DATA.mapPick;
const ins = (f: number[]): V2 => [1500 + f[0] * 260, 450 - f[1] * 170];
const NEWF: V2 = [MP.x + MP.w - 50, MP.y + 80];

export const F16: React.FC = () => {
  const S = useS();
  const nIn = S.ease('3.44s', 18);
  const inset = S.lin('7.20s', 12) * (1 - S.lin('s1', 10));
  const bar = S.ease('8.96s', 14);
  const strike = S.ease('13.28s', 10);
  const stretch = S.ease('18.56s', 24);
  const shrink = S.ease('24.80s', 26);
  const sideO = S.lin('28.64s', 12);
  const pos = (i: number): V2 => { const q = mp(IRIS.t0[i]); if (IRIS.t0[i][2] === 0) q[0] += 50 * stretch; return q; };
  // the map sheet shrinks into the middle of three frames
  const F3 = [{x: 140, t: 'perplexity 5?'}, {x: 700, t: 'perplexity 30'}, {x: 1260, t: 'perplexity 50?'}];
  const fw = 520, fh = 380, fy = 420;
  const sc = lerp(1, fw / MP.w, shrink);
  const tx = lerp(0, F3[1].x - MP.x, shrink), ty = lerp(0, fy - MP.y + (fh - MP.h * fw / MP.w) / 2, shrink);
  const setPts = range(0, 49).map(pos), vPts = range(50, 149).map(pos);
  const bbox = (pts: V2[], pad: number) => { const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]); return {x: Math.min(...xs) - pad, y: Math.min(...ys) - pad, w: Math.max(...xs) - Math.min(...xs) + 2 * pad, h: Math.max(...ys) - Math.min(...ys) + 2 * pad}; };
  const sb = bbox(setPts, 24), vb = bbox(vPts, 24);
  const pk = pos(PICK.r);
  const bumps = [5, 70, 120];
  return (
    <>
      <H color={C.cyan}>Reading the map</H>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `translate(${tx}px,${ty}px) scale(${sc})`, transformOrigin: `${MP.x}px ${MP.y}px`}}>
        <div style={{position: 'absolute', left: MP.x, top: MP.y, width: MP.w, height: MP.h, background: rgba(C.paper, 0.08), border: `2px solid ${rgba(C.paper, 0.45)}`, borderRadius: 6}}>
          {[1, 2].map(k => <div key={k} style={{position: 'absolute', left: (k * MP.w) / 3, top: 0, bottom: 0, borderLeft: `2px dashed ${rgba(C.paper, 0.22)}`}} />)}
          <div style={{position: 'absolute', top: MP.h / 2, left: 0, right: 0, borderTop: `2px dashed ${rgba(C.paper, 0.22)}`}} />
        </div>
        <Svg>
          {S.on('3.44s') && !S.on('s1') ? PICK.nb.map((j: number) => { const q = pos(j); return <line key={j} x1={pk[0]} y1={pk[1]} x2={lerp(pk[0], q[0], nIn)} y2={lerp(pk[1], q[1], nIn)} stroke={C.text} strokeWidth={3} />; }) : null}
          <IrisPts pts={pos} r={8} cls={IRIS.t0.map(f => f[2])} />
          {S.on('3.44s') && !S.on('s1') ? <circle cx={pk[0]} cy={pk[1]} r={18} fill="none" stroke={C.text} strokeWidth={4} /> : null}
          {S.on('10.64s') && !S.on('s1') ? <rect x={sb.x} y={sb.y} width={sb.w} height={sb.h} rx={24} fill="none" stroke={C.text} strokeWidth={3} strokeDasharray="10 8" opacity={S.lin('10.64s', 10)} /> : null}
          {S.on('11.92s') && !S.on('s1') ? <g opacity={S.lin('11.92s', 10)}><line x1={vb.x + vb.w} y1={(sb.y + sb.h / 2)} x2={sb.x} y2={(sb.y + sb.h / 2)} stroke={C.text} strokeWidth={3} strokeDasharray="10 8" /></g> : null}
          {S.on('15.16s') && !S.on('s1') ? bumps.map((i, k) => { const q = pos(i), sg = [10, 22, 40][k]; return <path key={i} d={range(0, 40).map(t => { const x = q[0] - 3 * sg + (6 * sg * t) / 40; return `${t ? 'L' : 'M'}${x},${q[1] - 12 - 60 * Math.exp(-((x - q[0]) ** 2) / (2 * sg * sg))}`; }).join('')} fill="none" stroke={C.cyan} strokeWidth={3} opacity={S.lin('15.16s', 10, k * 4)} />; }) : null}
          {S.on('8.96s') && !S.on('s1') ? <g opacity={bar}>
            <line x1={MP.x + 40} y1={MP.y + MP.h - 40} x2={MP.x + 240} y2={MP.y + MP.h - 40} stroke={C.text} strokeWidth={5} />
            {[0, 100, 200].map(d => <line key={d} x1={MP.x + 40 + d} y1={MP.y + MP.h - 52} x2={MP.x + 40 + d} y2={MP.y + MP.h - 28} stroke={C.text} strokeWidth={3} />)}
            {strike > 0 ? <line x1={MP.x + 30} y1={MP.y + MP.h - 20} x2={MP.x + 30 + 220 * strike} y2={MP.y + MP.h - 62} stroke={C.red} strokeWidth={6} /> : null}
          </g> : null}
          {S.on('23.76s') && !S.on('s1') ? <g opacity={S.lin('23.76s', 10)}><circle cx={NEWF[0]} cy={NEWF[1]} r={11} fill={C.text} stroke={C.amber} strokeWidth={3} /></g> : null}
        </Svg>
      </div>
      {/* inset: the same five flowers in the original measurements (PCA view as a stand-in) */}
      {inset > 0 ? <>
        <div style={{position: 'absolute', left: 1200, top: 250, width: 600, height: 380, background: rgba(C.paper, 0.06), border: `2px solid ${rgba(C.paper, 0.4)}`, borderRadius: 6, opacity: inset}} />
        <Svg>
          <g opacity={inset}>
            <IrisPts pts={i => ins(IRIS.pca[i])} r={5} o={i => (i === PICK.r || PICK.nb.includes(i) ? 1 : 0.25)} />
            {PICK.nb.map((j: number) => { const a = ins(IRIS.pca[PICK.r]), b = ins(IRIS.pca[j]); return <line key={j} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={C.text} strokeWidth={2.5} />; })}
          </g>
        </Svg>
        <Lbl x={1220} y={262} at="7.20s" out="s1" s={24} w={600} c={C.dim}>original measurements (PCA view)</Lbl>
        <Lbl x={1220} y={640} at="7.20s" out="s1" s={24} w={600} c={C.dim}>a stand-in for four dimensions</Lbl>
      </> : null}
      <Lbl x={1200} y={700} at="7.20s" out="s1" s={30} w={600} c={C.text}>who is near whom: kept</Lbl>
      <Lbl x={1200} y={760} at="13.28s" out="s1" s={30} w={600} c={C.red}>sizes and gaps: not to scale</Lbl>
      <Lbl x={1200} y={820} at="18.56s" out="s1" s={28} w={600} c={C.cyan}>the tail stretches what's far</Lbl>
      <Lbl x={1200} y={876} at="23.76s" out="s1" s={28} w={600} c={C.amber}>a new flower: no place on it</Lbl>
      {S.on('23.76s') && !S.on('s1') ? <Lbl x={NEWF[0] - 40} y={NEWF[1] - 64} at="23.76s" s={30} mono c={C.amber}>?</Lbl> : null}
      {S.on('15.16s') && !S.on('s1') ? <Illus x={MP.x + 20} y={MP.y + 16} t="illustration" at="15.16s" /> : null}
      {S.on('24.80s') ? F3.map((f, k) => (
        <React.Fragment key={k}>
          {k !== 1 ? <div style={{position: 'absolute', left: f.x, top: fy, width: fw, height: fh, borderRadius: 6, background: rgba(C.paper, 0.05), border: `2px dashed ${rgba(C.paper, 0.45)}`, opacity: sideO}} /> : <div style={{position: 'absolute', left: f.x - 8, top: fy - 8, width: fw + 16, height: fh + 16, borderRadius: 8, border: `2px solid ${rgba(C.paper, 0.6)}`, opacity: shrink}} />}
          <Lbl x={f.x + fw / 2} y={fy + fh + 24} center width={fw} at={k === 1 ? '24.80s' : '28.64s'} d={k === 1 ? 16 : 0} s={30} mono c={k === 1 ? C.text : C.dim}>{f.t}</Lbl>
        </React.Fragment>
      )) : null}
      <Lbl x={960} y={880} center width={1400} at="29.68s" s={36} c={C.text}>try a few before believing one</Lbl>
      <Lbl x={MP.x} y={MP.y + MP.h + 20} at={0} out="24.80s" s={24} w={600} c={C.dim}>t-SNE, run 1 (one simulation)</Lbl>
      <Legend x={520} y={MP.y + MP.h + 18} o={1 - shrink} s={24} />
    </>
  );
};
