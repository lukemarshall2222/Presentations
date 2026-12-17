// Chapters 4 and 5: regularization; close.
import React from 'react';
import {skew} from '@remotion/effects/skew';
import {pixelDissolve} from '@remotion/effects/pixel-dissolve';
import {C, FONT, MONO, In, T, H, Svg, Chip, Ring, rgba, useS} from '../kit';
import {Fx, Illus, Lbl, Txt, lerp, clamp01, WD0, WD_NEEDED, wdAt, DROP_MASKS} from './_shared';
import {Net, SevenGrid, Thumb, THUMBS} from './a';

// ---------------------------------------------------------------- S0401 Hints (skew)
const CELL = 6, SZ = 28 * CELL; // 168 px copies
const COPIES: {lbl: string; tf: (cx: number, cy: number) => string}[] = [
  {lbl: 'shifted', tf: () => 'translate(18 0)'},
  {lbl: 'shifted', tf: () => 'translate(0 16)'},
  {lbl: 'rotated +8°', tf: (cx, cy) => `rotate(8 ${cx} ${cy})`},
  {lbl: 'rotated −8°', tf: (cx, cy) => `rotate(-8 ${cx} ${cy})`},
  {lbl: 'scaled 0.8', tf: (cx, cy) => `translate(${cx} ${cy}) scale(0.8) translate(${-cx} ${-cy})`},
  {lbl: 'scaled 1.15', tf: (cx, cy) => `translate(${cx} ${cy}) scale(1.15) translate(${-cx} ${-cy})`},
];
const WAYS = ['more examples', 'preprocessing', 'structure', 'a penalty'];
export const S0401: React.FC = () => {
  const S = useS();
  const big = 1 - S.lin('copies', 14);
  const sk = S.ease('copies', 30, 200);
  const flip = S.ease('bq', 30, 20);
  const pos = (i: number) => ({x: 520 + (i % 4) * 300, y: 250 + Math.floor(i / 4) * 280});
  const Copy: React.FC<{i: number; x: number; y: number}> = ({i, x, y}) => (
    <div style={{position: 'absolute', left: x, top: y, width: SZ, height: SZ + 60}}>
      <svg width={SZ} height={SZ} style={{position: 'absolute', left: 0, top: 0, overflow: 'hidden'}}><g transform={i < COPIES.length ? COPIES[i].tf(SZ / 2, SZ / 2) : ''}><SevenGrid x={0} y={0} cell={CELL} /></g></svg>
      <div style={{position: 'absolute', left: SZ - 34, top: -14, padding: '2px 12px', borderRadius: 10, background: C.teal, color: C.bg, fontFamily: MONO, fontWeight: 700, fontSize: 24}}>7</div>
      <div style={{position: 'absolute', left: 0, top: SZ + 8, width: SZ, textAlign: 'center', fontFamily: FONT, fontSize: 20, color: C.dim}}>{i < COPIES.length ? COPIES[i].lbl : 'slanted'}</div>
    </div>
  );
  return (
    <>
      <H color={C.amber}>Hints</H>
      {big > 0 ? <div style={{opacity: big}}>
        <Svg><Net x={300} y={300} w={900} h={500} sizes={[8, 14, 14, 14, 14, 4]} r={11} lit={l => (l > 0 && l < 5 ? null : C.slate)} /></Svg>
        <In at="big" d={30} x={1300} y={420}><Chip color={C.amber} size={28}>deliberately too big</Chip></In>
        <In at="big" d={150} x={1300} y={500}><Chip color={C.teal} size={28}>big data helps most</Chip></In>
        <In at="big" d={260} x={1300} y={580}><Chip color={C.red} size={28}>still needs reining in</Chip></In>
      </div> : null}
      {S.on('copies') ? <>
        <In at="copies" x={140} y={330} from="fade"><div style={{position: 'relative', width: 280, height: 280}}><svg width={280} height={280} style={{position: 'absolute', left: 0, top: 0}}><SevenGrid x={0} y={0} cell={10} /></svg><div style={{position: 'absolute', left: 240, top: -16, padding: '2px 12px', borderRadius: 10, background: C.teal, color: C.bg, fontFamily: MONO, fontWeight: 700, fontSize: 28}}>7</div></div></In>
        <Lbl at="copies" d={4} x={140} y={630} c={C.dim} s={22}>the original</Lbl>
        {COPIES.map((_, i) => <In key={i} at="copies" d={20 + i * 18} from="pop"><Copy i={i} {...pos(i)} /></In>)}
        {S.on('copies', 140) ? <Fx x={pos(6).x - 40} y={pos(6).y - 30} w={SZ * 2 + 200} h={SZ + 110} effects={[skew({x: -16 * sk, y: 0, origin: [0.5, 0.5], disabled: sk < 0.01})]}>
          <div style={{position: 'absolute', inset: 0, opacity: S.lin('copies', 14, 140)}}>
            <Copy i={6} x={40} y={30} />
            <Copy i={7} x={340} y={30} />
          </div>
        </Fx> : null}
      </> : null}
      {S.on('bq') ? <div style={{position: 'absolute', left: 140, top: 760, width: 460, height: 230, borderRadius: 14, border: `2px solid ${C.red}`, background: rgba(C.red, 0.08), color: C.text, opacity: S.lin('bq', 12)}}>
        <div style={{position: 'absolute', left: 40, top: 20, width: 150, height: 150, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 140, color: C.text, transform: `rotate(${180 * flip}deg)`, lineHeight: 1}}>b</div>
        <div style={{position: 'absolute', left: 230, top: 60, padding: '4px 16px', borderRadius: 10, background: flip > 0.5 ? C.red : C.teal, color: C.bg, fontFamily: MONO, fontWeight: 700, fontSize: 34}}>{flip > 0.5 ? 'q' : 'b'}</div>
        <div style={{position: 'absolute', left: 230, top: 130, fontFamily: FONT, fontSize: 22, color: C.dim, width: 210}}>turned upside down</div>
        <div style={{position: 'absolute', left: 30, top: 186, fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.red}}>hints hold only up to a point</div>
      </div> : null}
      {WAYS.map((w, i) => (
        <In key={i} at="ways" d={30 + i * 75} x={660 + i * 300} y={800}>
          <div style={{width: 280, height: 190, borderRadius: 14, border: `2px solid ${C.violet}`, background: rgba(C.violet, 0.1), color: C.text, position: 'relative'}}>
            <div style={{position: 'absolute', left: 16, top: 12, fontFamily: FONT, fontWeight: 800, fontSize: 24, color: C.violet}}>{`${i + 1}. ${w}`}</div>
            <svg width={280} height={190} style={{position: 'absolute', left: 0, top: 0}}>
              {i === 0 ? [0, 1, 2].map(k => <rect key={k} x={40 + k * 26} y={70 + k * 10} width={90} height={90} rx={6} fill={C.panel2} stroke={C.teal} strokeWidth={2} />) : null}
              {i === 0 ? <text x={200} y={140} fill={C.teal} fontFamily={MONO} fontSize={40} fontWeight={700}>+</text> : null}
              {i === 1 ? <g><rect x={30} y={60} width={110} height={110} fill="none" stroke={C.dim} strokeWidth={2} strokeDasharray="6 5" /><path d="M60,80 L120,80 L90,150" fill="none" stroke={C.text} strokeWidth={6} /><path d="M150,115 L180,115" stroke={C.teal} strokeWidth={4} /><rect x={190} y={60} width={70} height={110} fill="none" stroke={C.teal} strokeWidth={2} /><path d="M205,85 L245,85 L225,150" fill="none" stroke={C.text} strokeWidth={5} /></g> : null}
              {i === 2 ? Array.from({length: 9}, (_, k) => <rect key={k} x={50 + (k % 3) * 60} y={52 + Math.floor(k / 3) * 36} width={50} height={28} rx={4} fill={rgba(C.gold, 0.25)} stroke={C.gold} strokeWidth={2} />) : null}
              {i === 2 ? <text x={140} y={180} textAnchor="middle" fill={C.dim} fontFamily={FONT} fontSize={18}>one filter, shared</text> : null}
            </svg>
            {i === 3 ? <div style={{position: 'absolute', left: 16, top: 90, fontFamily: MONO, fontSize: 22, color: C.text}}>E′ = E + λ_h·E_h</div> : null}
          </div>
        </In>
      ))}
    </>
  );
};

// ---------------------------------------------------------------- S0402 Weight decay
const WMAX = Math.max(...WD0.map(Math.abs), ...wdAt(60).map(Math.abs));
const BZ = 570, BS = 300 / WMAX, bxw = (i: number) => 170 + i * 50;
export const S0402: React.FC = () => {
  const S = useS();
  const k = S.on('pull', 20) ? Math.min(60, Math.floor((S.f - S.at('pull', 20)) / 5)) : 0;
  const w = wdAt(k);
  const share = S.ease('prior', 40, 170);
  const m = WD_NEEDED.reduce((a, n, i) => a + (n ? Math.abs(wdAt(60)[i]) : 0), 0) / WD_NEEDED.filter(Boolean).length;
  const centres = [-m, 0, m];
  const shown = w.map(v => { const c = centres.reduce((b, x) => (Math.abs(x - v) < Math.abs(b - v) ? x : b), 0); return lerp(v, lerp(v, c, 0.7), share); });
  const gauss = (u: number, mu: number, s: number) => Math.exp(-((u - mu) ** 2) / (2 * s * s));
  const prior = (u: number) => lerp(gauss(u, 0, 0.9), Math.max(gauss(u, -m, 0.3), gauss(u, 0, 0.3), gauss(u, m, 0.3)), share);
  const ex = (t: number) => 1320 + t * 48, ey = (e: number) => 560 - e * 260;
  const tr = Array.from({length: 11}, (_, t) => 0.9 * Math.exp(-t / 3) + 0.05);
  const va = Array.from({length: 11}, (_, t) => 0.9 * Math.exp(-t / 3) + 0.1 + 0.012 * t * t);
  const vd = Array.from({length: 11}, (_, t) => 0.9 * Math.exp(-t / 3) + 0.12 + 0.002 * t * t);
  return (
    <>
      <H color={C.amber}>Weight decay</H>
      <Svg>
        <line x1={150} y1={BZ} x2={1170} y2={BZ} stroke={C.dim} strokeWidth={2} />
        {shown.map((v, i) => <rect key={i} x={bxw(i)} y={v > 0 ? BZ - v * BS : BZ} width={36} height={Math.max(1, Math.abs(v) * BS)} rx={4} fill={S.on('pull', 20) && WD_NEEDED[i] ? C.gold : C.blue} opacity={S.lin('bars', 12, i * 2)} />)}
        {S.on('prior') ? <path d={Array.from({length: 121}, (_, j) => { const u = -WMAX + j * (WMAX / 60); return `${j ? 'L' : 'M'}${150 + prior(u) * 260},${BZ - u * BS}`; }).join('')} fill={rgba(C.violet, 0.12)} stroke={C.violet} strokeWidth={3} opacity={S.lin('prior', 16)} /> : null}
        {/* train / validation curves */}
        <line x1={1300} y1={560} x2={1820} y2={560} stroke={C.dim} strokeWidth={2} />
        <line x1={1300} y1={560} x2={1300} y2={260} stroke={C.dim} strokeWidth={2} />
        <path d={tr.map((e, t) => `${t ? 'L' : 'M'}${ex(t)},${ey(e)}`).join('')} fill="none" stroke={C.teal} strokeWidth={4} opacity={S.lin('bars', 14, 150)} />
        <path d={va.map((e, t) => `${t ? 'L' : 'M'}${ex(t)},${ey(e)}`).join('')} fill="none" stroke={C.red} strokeWidth={4} opacity={S.lin('bars', 14, 200)} />
        {S.on('pull', 60) ? <path d={vd.map((e, t) => `${t ? 'L' : 'M'}${ex(t)},${ey(e)}`).join('')} fill="none" stroke={C.gold} strokeWidth={4} strokeDasharray="10 7" opacity={S.lin('pull', 14, 60)} /> : null}
      </Svg>
      <Lbl at="bars" d={10} x={170} y={226} c={C.blue} s={22}>twenty weights of one layer</Lbl>
      <Lbl at="bars" d={150} x={1320} y={620} c={C.teal} s={20}>training error</Lbl>
      <Lbl at="bars" d={200} x={1320} y={648} c={C.red} s={20}>validation error</Lbl>
      <Lbl at="pull" d={60} x={1320} y={676} c={C.gold} s={20}>validation, with weight decay</Lbl>
      <Lbl at="bars" d={150} x={1320} y={576} c={C.dim} s={20}>training time →</Lbl>
      <Illus x={1680} y={576} />
      {S.on('pull', 20) ? <Txt x={170} y={900} c={C.dim} s={22} mono>{`step ${k}: each weight × 0.94, unless the error pushes back`}</Txt> : null}
      <In at="pull" d={160} x={1300} y={730}><T s={28} mono c={C.text}>E′ = E + λ·Σ w²   (L2)</T></In>
      <In at="pull" d={300} x={1300} y={776}><T s={28} mono c={C.dim}>L1: λ·Σ |w|, more exact zeros</T></In>
      <Lbl at="prior" d={20} x={1300} y={850} c={C.violet} s={24}>prior: a Gaussian centred on zero</Lbl>
      <Lbl at="prior" d={170} x={1300} y={890} c={C.violet} s={24}>soft weight sharing: a mixture, weights cluster</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0403 Dropout (pixelDissolve)
const DN = {x: 820, w: 900, y: 290, h: 560};
const DCOL = (l: number) => DN.x + (l * DN.w) / 5, DROW = (l: number, i: number, n: number) => DN.y + DN.h / 2 + (i - (n - 1) / 2) * 88;
const LAYERS = [6, 6, 6, 6, 6, 2];
const isHidden = (l: number) => l > 0 && l < 5;
const hid = (l: number, i: number) => (l - 1) * 6 + i;
const MiniImg: React.FC<{x: number; y: number; cls: number; k: number}> = ({x, y, cls, k}) => (
  <g>{Array.from({length: 36}, (_, j) => { const r = Math.floor(j / 6), c = j % 6; const patch = cls === 0 && r < 2 && c > 3; const v = patch ? 0.95 : 0.12 + 0.5 * ((j * 7 + k * 13 + cls * 5) % 9) / 9; return <rect key={j} x={x + c * 16} y={y + r * 16} width={15} height={15} fill={`rgba(240,244,255,${v})`} />; })}</g>
);
export const S0403: React.FC = () => {
  const S = useS();
  const t0 = S.at('drop', 30), per = 130;
  const b = S.on('drop', 30) ? Math.min(2, Math.floor((S.f - t0) / per)) : -1;
  const lf = b >= 0 ? S.f - t0 - b * per : 0;
  const mb = b >= 0 && !S.on('spread') ? b : -1;
  const prog = mb >= 0 ? Math.min(1, lf / 22) * (1 - clamp01((lf - per + 16) / 14)) : 0;
  const pulse = mb >= 0 ? clamp01((lf - 40) / 50) : 0;
  const dropped = (l: number, i: number) => mb >= 0 && isHidden(l) && DROP_MASKS[mb][hid(l, i)];
  const thin = S.ease('spread', 40);
  const unit = (l: number, i: number, c: string) => <circle key={`${l}_${i}`} cx={DCOL(l)} cy={DROW(l, i, LAYERS[l])} r={22} fill={rgba(c, 0.35)} stroke={c} strokeWidth={3} />;
  return (
    <>
      <H color={C.amber}>Dropout</H>
      {/* the suspicious shortcut */}
      <Svg>
        {[0, 1].map(cls => [0, 1, 2].map(k => <MiniImg key={`${cls}_${k}`} x={140 + k * 120} y={300 + cls * 200} cls={cls} k={k} />))}
        <rect x={140 + 2 * 120 + 62} y={298} width={36} height={36} fill="none" stroke={C.red} strokeWidth={3} opacity={S.lin('shortcut', 12, 60)} />
        <path d={`M${140 + 2 * 120 + 98},${316} C 900,190 1640,200 ${DCOL(5) - 8},${DROW(5, 0, 2) - 24}`} fill="none" stroke={C.red} strokeWidth={lerp(14, 3, thin)} opacity={S.lin('shortcut', 14, 90) * lerp(0.9, 0.45, thin)} />
        {/* the network: connections */}
        {LAYERS.slice(1).map((n, l) => Array.from({length: LAYERS[l]}, (_, i) => Array.from({length: n}, (_, j) => {
          const off = dropped(l, i) || dropped(l + 1, j);
          return <line key={`${l}_${i}_${j}`} x1={DCOL(l)} y1={DROW(l, i, LAYERS[l])} x2={DCOL(l + 1)} y2={DROW(l + 1, j, n)} stroke={pulse > 0 && !off && Math.abs((4 - pulse * 5) - l) < 0.8 ? C.red : rgba(C.slate, 0.3 + 0.25 * thin)} strokeWidth={lerp(1.5, 2.4, thin)} opacity={off ? 1 - prog : 1} />;
        })))}
        {LAYERS.map((n, l) => Array.from({length: n}, (_, i) => (dropped(l, i) ? null : unit(l, i, l === 0 ? C.slate : l === 5 ? C.teal : C.blue))))}
      </Svg>
      {/* dropped units dissolve */}
      {mb >= 0 ? <Fx x={DN.x - 40} y={DN.y - 40} w={DN.w + 80} h={DN.h + 80} effects={[pixelDissolve({progress: prog, columns: 96, rows: 64, seed: mb + 3, feather: 0.1})]}>
        <svg width={DN.w + 80} height={DN.h + 80} style={{position: 'absolute', left: 0, top: 0}}>
          {LAYERS.map((n, l) => Array.from({length: n}, (_, i) => (dropped(l, i) ? <circle key={`${l}_${i}`} cx={DCOL(l) - DN.x + 40} cy={DROW(l, i, n) - DN.y + 40} r={22} fill={rgba(C.blue, 0.35)} stroke={C.blue} strokeWidth={3} /> : null)))}
        </svg>
      </Fx> : null}
      <Lbl at="shortcut" d={10} x={140} y={260} c={C.dim} s={22}>class A</Lbl>
      <Lbl at="shortcut" d={10} x={140} y={460} c={C.dim} s={22}>class B</Lbl>
      <Lbl at="shortcut" d={60} x={140} y={640} c={C.red} s={22}>a bright background patch in every A</Lbl>
      <Lbl at="shortcut" d={60} x={DCOL(5) + 36} y={DROW(5, 0, 2) - 16} c={C.teal} s={22}>A</Lbl>
      <Lbl at="shortcut" d={60} x={DCOL(5) + 36} y={DROW(5, 1, 2) - 16} c={C.teal} s={22}>B</Lbl>
      <Illus x={140} y={690} />
      {mb >= 0 && lf < per ? <Txt x={DN.x} y={DN.y + DN.h + 20} c={C.text} s={26}>{`minibatch ${mb + 1}: ${DROP_MASKS[mb].filter(Boolean).length} of 24 hidden units dropped`}</Txt> : null}
      {mb >= 0 && pulse > 0 ? <Txt x={DN.x} y={DN.y + DN.h + 60} c={C.red} s={22}>backpropagation on what's left; survivors × 1/(1 − p)</Txt> : null}
      <In at="spread" d={20} x={140} y={800}><Chip color={C.teal} size={26}>no unit leans on a few others: weights spread</Chip></In>
      <In at="spread" d={60} x={140} y={880}><Chip color={C.slate} size={26}>test time: nothing dropped</Chip></In>
    </>
  );
};

// ---------------------------------------------------------------- S0404 Pause: make up the difference
const CROSS = [2, 5];
export const S0404: React.FC = () => {
  const S = useS();
  const drop = S.ease('a', 24, 10), div = S.ease('a', 24, 90);
  const total = lerp(lerp(8, 6, drop), 8, div);
  return (
    <>
      <H color={C.amber}>Pause: make up the difference</H>
      <Lbl at="q" x={140} y={250} c={C.text} s={30}>Eight units, each outputting 1. Dropout removes a quarter.</Lbl>
      <Lbl at="q" d={6} x={140} y={296} c={C.gold} s={30}>Divide the survivors by what, to keep the total?</Lbl>
      <Svg>
        {Array.from({length: 8}, (_, i) => { const x = 220 + i * 140, y = 520, gone = CROSS.includes(i); return <g key={i}>
          <circle cx={x} cy={y} r={46} fill={gone ? C.panel2 : rgba(C.blue, 0.35)} stroke={gone ? C.dim : C.blue} strokeWidth={3} />
          <text x={x} y={y + 12} textAnchor="middle" fill={gone ? C.dim : C.text} fontFamily={MONO} fontSize={34}>{gone ? '0' : div > 0.5 ? '1.33' : '1'}</text>
          {gone ? <path d={`M${x - 40},${y - 40} L${x + 40},${y + 40} M${x + 40},${y - 40} L${x - 40},${y + 40}`} stroke={C.red} strokeWidth={5} /> : null}
        </g>; })}
        <rect x={220} y={680} width={8 * 120} height={70} rx={10} fill={C.panel2} stroke={C.line} strokeWidth={2} />
        <rect x={220} y={680} width={total * 120} height={70} rx={10} fill={div > 0 ? C.teal : drop > 0 ? C.red : C.blue} />
      </Svg>
      <Txt x={1220} y={690} c={C.text} s={40} mono>{`total ${total.toFixed(total % 1 ? 1 : 0)}`}</Txt>
      <In at="a" d={80} x={220} y={790} from="right"><Chip color={C.gold} size={32} mono>÷ 0.75</Chip></In>
      <Lbl at="a" d={120} x={460} y={800} c={C.text} s={28}>6 ÷ 0.75 = 8. keep probability: 1 − p</Lbl>
      <Ring x={1740} y={300} />
    </>
  );
};

// ---------------------------------------------------------------- S0501 Close
const STACK = [6, 4, 4, 4, 4, 4, 2];
export const S0501: React.FC = () => {
  const S = useS();
  const nx = 460, nw = 1000, ny = 370, nh = 340;
  return (
    <>
      <H color={C.blue}>Long and thin, reined in</H>
      <Svg><Net x={nx} y={ny} w={nw} h={nh} sizes={STACK} r={16} lit={l => (S.on('slopes') && l > 0 && l < 6 ? C.teal : null)} lineO={S.on('steps') ? 0.55 : 0.25} />
        {S.on('rein') ? <rect x={nx - 60} y={ny - 40} width={nw + 120} height={nh + 80} rx={28} fill="none" stroke={C.gold} strokeWidth={4} strokeDasharray="14 10" opacity={S.lin('rein', 16)} /> : null}
      </Svg>
      {THUMBS.map((_, k) => <In key={k} at="tags" d={10 + k * 8} x={nx - 40 + k * 230} y={770}><div style={{position: 'relative', width: 90, height: 90, borderRadius: 8, overflow: 'hidden'}}><Thumb k={k} s={90} /></div></In>)}
      <Svg>
        {S.on('slopes') ? <line x1={360} y1={290} x2={nx + nw / 6} y2={ny + nh / 2 - 60} stroke={C.teal} strokeWidth={2.5} opacity={S.lin('slopes', 14, 6)} /> : null}
        {S.on('steps') ? <line x1={920} y1={290} x2={nx + nw / 2 - 80} y2={ny + nh / 2 - 30} stroke={C.violet} strokeWidth={2.5} opacity={S.lin('steps', 14, 6)} /> : null}
        {S.on('rein') ? <line x1={1480} y1={290} x2={1480} y2={ny - 40} stroke={C.gold} strokeWidth={2.5} opacity={S.lin('rein', 14, 6)} /> : null}
      </Svg>
      <In at="slopes" x={140} y={232}><Chip color={C.teal} size={24}>slopes alive: ReLU, initialization</Chip></In>
      <In at="steps" x={700} y={232}><Chip color={C.violet} size={24}>steps: momentum, Adam, batch norm</Chip></In>
      <In at="rein" x={1270} y={232}><Chip color={C.gold} size={24}>reined in: hints, decay, dropout</Chip></In>
      <In at="last" x={0} y={900} w={1920}><T s={38} w={700} center c={C.text}>Stack narrow layers, keep the slopes alive, and rein the network in.</T></In>
    </>
  );
};
