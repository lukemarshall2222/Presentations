// Scenes for section 5: Outro
import React from 'react';
import {emboss} from '@remotion/effects/emboss';
import {C, FONT, MONO, H, Svg, rgba, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {MB, Pl, V2, toS, cells, polyD, nearest, Ctr, Cap, Mx, lerp, clamp01, GROUP, MF} from '../motifs';

const INK = '#2b1d0c', HI = '#f6d9a8';
const PX = 360, PY = 250, PW = 1200, PH = 560;

// the patches along the slice y = 0
const PLT: Pl = {cx: 960, cy: 454, k: 118};
const TBOX: [number, number, number, number] = [-7.2, -2.4, 7.2, 1.9];
const SPAN = (() => {
  const xs: number[] = [];
  for (let i = 0; i <= 2000; i++) xs.push(TBOX[0] + (TBOX[2] - TBOX[0]) * i / 2000);
  const own = xs.map(x => nearest(MB, [x, 0]));
  return [0, 1, 2].map(u => { const v = xs.filter((_, i) => own[i] === u); return [Math.min(...v), Math.max(...v)] as [number, number]; });
})();

export const F18: React.FC = () => {
  const S = useS();
  const press = S.ease('2.72s', 16);
  const e0 = S.at('2.72s'), e1 = e0 + 90;
  const fxOn = S.f >= e0 && S.f < e1;
  const amt = fxOn ? Math.sin(Math.PI * clamp01((S.f - e0) / 90)) : 0;
  const shrink = S.ease('24.48s', 26);
  const terrO = S.on('s1') ? S.lin('s1', 14) : 0;
  const etaLit = S.on('7.84s') && !S.on('12.8s');
  const bOn = S.on('18.96s');
  const swap = bOn && !S.on('18.96s', 40);
  const rule = (
    <div style={{position: 'absolute', left: 0, top: 50, width: PW, textAlign: 'center'}}>
      <Mx parts={['Δm_i = ', {t: 'η', c: etaLit ? '#fff3d6' : undefined, bg: etaLit ? rgba('#000000', 0.25) : undefined}, ' ', {t: swap ? 'e(l, i)' : 'b_i', c: bOn && !swap ? INK : bOn ? '#fff3d6' : undefined, bg: swap ? rgba('#000000', 0.25) : undefined}, ' (x − m_i)']} s={78} w={800} c={press > 0.5 ? INK : C.text} style={{textShadow: press > 0.5 ? `0 2px 0 ${rgba(HI, 0.55)}` : undefined}} />
    </div>
  );
  const amend: {at: string; t: React.ReactNode; extra?: React.ReactNode}[] = [
    {at: '7.84s', t: <>how big the step: <Mx parts="η" s={36} c={INK} w={800} /> shrinks · stable ⇄ adaptable</>},
    {at: '12.8s', t: <>who gets to exist: vigilance <Mx parts="ρ" s={36} c={INK} w={800} /></>, extra: (
      <span style={{display: 'inline-flex', alignItems: 'center', gap: 8, marginLeft: 22, padding: '2px 12px', borderRadius: 8, background: C.panel, border: `2px solid ${C.slate}`, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim}}>units <span style={{fontFamily: MF, color: C.gold, fontSize: 26}}>13</span></span>
    )},
    {at: '18.96s', t: <>who gets to move: neighbourhood <Mx parts="e(l, i)" s={36} c={INK} w={800} /></>},
  ];
  const plaque = (
    <div style={{position: 'absolute', left: 0, top: 0, width: PW, height: PH}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 26, opacity: press, background: 'linear-gradient(160deg, #c08a4a 0%, #a87538 40%, #8a5f2c 75%, #6f4b22 100%)', border: '6px solid #5a3c1a', boxShadow: `inset 0 3px 0 ${rgba(HI, 0.5)}, 0 24px 60px rgba(0,0,0,0.55)`}} />
      <div style={{position: 'absolute', left: 30, top: 30, right: 30, bottom: 30, borderRadius: 16, border: `2px solid ${rgba(INK, 0.45 * press)}`}} />
      {fxOn ? (
        <Fx x={0} y={0} w={PW} h={200} effects={[emboss({amount: Math.min(1, Math.max(0, amt)), size: 14, lineWidth: 4, depth: 1, angle: 0, lightAngle: 135})]}>
          {rule}
        </Fx>
      ) : rule}
      {amend.map((a, i) => S.on(a.at) ? (
        <div key={i} style={{position: 'absolute', left: 90, top: 220 + i * 92, opacity: S.lin(a.at, 12), fontFamily: FONT, fontSize: 36, fontWeight: 700, color: INK, textShadow: `0 1.5px 0 ${rgba(HI, 0.5)}`, display: 'flex', alignItems: 'center', whiteSpace: 'nowrap'}}>
          <span style={{fontFamily: MF, marginRight: 18}}>{i + 1}.</span><span>{a.t}</span>{a.extra}
        </div>
      ) : null)}
    </div>
  );
  // slice chart
  const band = {y0: 770, y1: 990, base: 960, h: 150};
  const sx = (x: number) => PLT.cx + PLT.k * x;
  const mineO = S.on('28.4s') ? S.lin('28.4s', 12) : 0;
  const bellO = S.on('30.72s') ? S.ease('30.72s', 24) : 0;
  const plateau = (u: number) => {
    const [a, b] = SPAN[u];
    return `M${sx(TBOX[0])},${band.base} H${sx(a)} V${band.base - band.h} H${sx(b)} V${band.base} H${sx(TBOX[2])}`;
  };
  const bellD = (u: number) => {
    const [a, b] = SPAN[u], m = (a + b) / 2, s = (b - a) / 4.5;
    let d = '';
    for (let i = 0; i <= 120; i++) { const x = lerp(Math.max(TBOX[0], a - (b - a) * 0.25), Math.min(TBOX[2], b + (b - a) * 0.25), i / 120); d += `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${(band.base - band.h * Math.exp(-((x - m) ** 2) / (2 * s * s))).toFixed(1)}`; }
    return d;
  };
  const outN: V2 = [1320, 690];
  return (
    <>
      <H color={C.green}>One rule, three changes</H>
      {/* the territories return */}
      {terrO > 0 ? (
        <Svg style={{opacity: terrO}}>
          {cells(MB, TBOX).map((p, i) => <path key={i} d={polyD(PLT, p)} fill={rgba(GROUP[i], 0.16)} stroke={rgba('#ffffff', 0.4)} strokeWidth={2.5} />)}
          {MB.map((m, i) => <Ctr key={i} p={toS(PLT, m)} n={i + 1} r={24} />)}
          {mineO > 0 ? <line x1={sx(TBOX[0])} y1={PLT.cy} x2={sx(TBOX[2])} y2={PLT.cy} stroke={C.text} strokeWidth={3} strokeDasharray="12 8" opacity={mineO} /> : null}
        </Svg>
      ) : null}
      {mineO > 0 ? (
        <Svg>
          <rect x={sx(TBOX[0])} y={band.y0} width={sx(TBOX[2]) - sx(TBOX[0])} height={band.y1 - band.y0} rx={16} fill={rgba(C.bg, 0.9)} stroke={C.line} strokeWidth={2} opacity={mineO} />
          {[0, 1, 2].map(u => <path key={'p' + u} d={plateau(u)} fill="none" stroke={GROUP[u]} strokeWidth={4} opacity={mineO * (1 - 0.85 * bellO)} />)}
          {bellO > 0 ? [0, 1, 2].map(u => <path key={'b' + u} d={bellD(u)} fill={rgba(GROUP[u], 0.15)} stroke={GROUP[u]} strokeWidth={4} opacity={bellO} />) : null}
          {S.on('33.28s') ? (() => { const o = S.lin('33.28s', 12); return <g opacity={o}>
            {[0, 1, 2].map(u => { const [a, b] = SPAN[u]; const m = sx((a + b) / 2); return <line key={u} x1={outN[0]} y1={outN[1] + 34} x2={lerp(outN[0], m, S.ease('33.28s', 16))} y2={lerp(outN[1] + 34, band.base - band.h - 6, S.ease('33.28s', 16))} stroke={C.green} strokeWidth={3.5} />; })}
            <circle cx={outN[0]} cy={outN[1]} r={34} fill={C.panel2} stroke={C.green} strokeWidth={5} />
          </g>; })() : null}
          <text x={sx(TBOX[0]) + 20} y={band.y0 + 38} fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={26} opacity={mineO}>{bellO > 0.5 ? 'a smooth bell per unit' : 'along the slice: this point is mine? 1 or 0'}</text>
        </Svg>
      ) : null}
      {S.on('33.28s') ? <Cap x={outN[0] + 50} y={outN[1] - 20} at="33.28s" s={30} w={700} c={C.green}>output</Cap> : null}
      {S.on('30.72s') ? <Illus x={sx(TBOX[2]) - 190} y={band.y0 + 16} at="30.72s" /> : null}
      {/* the plaque */}
      {S.on(0) ? (
        <div style={{position: 'absolute', left: lerp(PX, 1440, shrink), top: lerp(PY, 236, shrink), width: PW, height: PH, transform: `scale(${lerp(1, 0.3, shrink)})`, transformOrigin: '0 0', opacity: S.lin(0, 10)}}>
          {press < 1 ? <div style={{position: 'absolute', left: 230, top: 30, width: 740, height: 140, borderRadius: 18, border: `3px solid ${C.green}`, background: rgba(C.green, 0.1), opacity: 1 - press}} /> : null}
          {plaque}
        </div>
      ) : null}
      <Cap x={360} y={850} at="0.8s" out="s1" s={34} w={700} c={C.text} center={false}>competitive learning: the nearest center moves a little toward each point</Cap>
    </>
  );
};
