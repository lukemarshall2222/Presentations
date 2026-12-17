// Scenes for section 1: The interrupt path (S1-1)
import React from 'react';
import {lut} from '@remotion/effects/lut';
import {C, MONO, rgba, useS, In, Svg} from '../kit';
import {Fx, Illus} from '../fx';
import {Lb, Pill, Draw, LoopRing, ringPt, Chicken, lerp, clamp01, mix, txt} from '../motifs';

// A 33³ LUT that sends every colour to near-black except one neutral grey (node 14 = rgb 112), which goes to rose.
const N = 33, TARGET = 14;
const CUBE = (() => {
  const out: string[] = ['TITLE "one row"', `LUT_3D_SIZE ${N}`, ''];
  for (let b = 0; b < N; b++) for (let g = 0; g < N; g++) for (let r = 0; r < N; r++) {
    out.push(r === TARGET && g === TARGET && b === TARGET ? '0.933 0.561 0.847' : '0.075 0.08 0.095');
  }
  return out.join('\n');
})();
const GREYS = [64, 80, 96, 112, 128, 143, 159, 175]; // one luminance step per row; row 3 (112) is the button's

// the track and the detour: an oval hanging from the track at the bookmark P, the token leaves and rejoins there
const CX = 760, CY = 290, RX = 560, RY = 140, AP = 0.5;
const [PX, PY] = ringPt(CX, CY, RX, RY, AP);
const LX = 760, LY = 680, LRX = 380, LRY = 250;
const tear = (t: number) => [LX - Math.sin(t * 2 * Math.PI) * LRX, LY - Math.cos(t * 2 * Math.PI) * LRY];
const TEAR = `M${LX},${LY - LRY} A${LRX},${LRY} 0 1 0 ${LX},${LY + LRY} A${LRX},${LRY} 0 1 0 ${LX},${LY - LRY}`;
const ST = [0.2, 0.4, 0.6, 0.8].map(tear); // stations 2..5

// S1-1: a detour off the main loop and back to a bookmark; the vector table graded through a lookup
export const F03: React.FC = () => {
  const S = useS();
  const T = (k: string) => S.at(k);
  // token: round the track until it halts at P ("processor."), then the side loop, then back on
  const fHalt = T('10.24s'), fBack = T('30.88s');
  const sp1 = 0.16 / 30;
  let onTrack = true, ang = AP, tt = 0;
  if (S.f < fHalt) ang = AP - sp1 * (fHalt - S.f);
  else if (S.f >= fBack + 14) ang = AP + 0.07 / 30 * (S.f - fBack - 14);
  else {
    onTrack = false;
    const legs: [number, number][] = [[T('s2'), 0.2], [T('s3'), 0.4], [T('18.40s'), 0.6], [T('25.36s'), 0.8], [fBack, 1]];
    tt = 0;
    let prevF = fHalt + 8, prevT = 0;
    for (const [f, v] of legs) {
      if (S.f >= f) { tt = v; prevF = f; prevT = v; continue; }
      tt = lerp(prevT, v, clamp01((S.f - Math.max(prevF, f - 24)) / 24));
      break;
    }
  }
  const [tx, ty] = onTrack ? ringPt(CX, CY, RX, RY, ang) : tear(Math.min(1, tt));
  const tokO = S.ease('4.04s', 10);
  const side = S.ease('10.24s', 20);
  const bm = S.on('10.24s') ? S.sp('10.24s') * (1 - S.ease('30.88s', 14, 4)) : 0;
  const bmLift = S.ease('30.88s', 14, 4) * -40;
  // context cells: lift off the token at "saves", stacked at station 2, back to the token at "restores"
  const cellsOut = S.ease('11.92s', 18), cellsBack = S.ease('25.36s', 18);
  const pileX = 150, pileY = ST[0][1] - 110;
  const lutOn = S.on('16.96s') && !S.on('16.96s', 45);
  const lutHold = S.on('16.96s', 45);
  const num = (k: string) => S.ease(k, 10);
  // station positions for numbering
  const nums: [number, number, string][] = [[PX + 48, PY + 34, '38.08s'], [ST[0][0] - 50, ST[0][1] + 4, '39.04s'], [ST[1][0] - 40, ST[1][1] + 34, '39.84s'], [ST[2][0] - 10, ST[2][1] + 46, '40.88s'], [ST[3][0] + 44, ST[3][1] - 34, '41.44s']];
  const BT = [270, 880]; // button
  const S0 = [280, 740];
  return (
    <>
      <Svg>
        {/* the main loop track */}
        <g opacity={S.ease('1.20s', 16)}>
          <LoopRing cx={CX} cy={CY} rx={RX} ry={RY} tokO={0} />
          <text x={CX} y={CY + 12} textAnchor="middle" fill={C.blue} fontFamily="inherit" fontWeight={700} fontSize={36} style={{fontFamily: 'Figtree'}}>main loop</text>
        </g>
        {/* the detour */}
        <Draw d={TEAR} p={side} c={rgba(C.rose, 0.85)} w={8} len={2600} />
        {ST.map(([x, y], i) => side > 0.3 + i * 0.15 ? <circle key={i} cx={x} cy={y} r={16} fill={C.bg} stroke={C.rose} strokeWidth={5} /> : null)}
        {/* the button and the request */}
        <g opacity={S.ease('s1', 12)}>
          <path d={`M${BT[0] - 50},${BT[1] - 10} L${BT[0] + 50},${BT[1] - 10} L${BT[0] + 50},${BT[1] + 30} L${BT[0] - 50},${BT[1] + 30} Z`} fill={mix(C.bg, C.slate, 0.25)} stroke={C.slate} strokeWidth={4} />
          <ellipse cx={BT[0]} cy={BT[1] - 14 + 8 * S.ease('5.20s', 6) * (1 - S.ease('5.20s', 10, 12))} rx={30} ry={14} fill={C.rose} />
          <Chicken x={BT[0] - 140} y={BT[1] - 20} s={1.1} peck={S.ease('5.20s', 6) * (1 - S.ease('5.20s', 10, 12))} />
        </g>
        <Draw d={`M${BT[0] + 10},${BT[1] - 40} L${BT[0] + 10},${520} Q${BT[0] + 10},${PY + 4} ${BT[0] + 90},${PY + 4} L${PX - 18},${PY + 2}`} p={S.ease('7.48s', 18)} c={C.rose} w={6} len={900} />
        {S.on('7.48s') ? <text x={272} y={660} textAnchor="end" fill={C.rose} fontFamily={MONO} fontWeight={700} fontSize={30} opacity={S.ease('7.48s', 12)}>IRQ</text> : null}
        {/* bookmark flag at P */}
        {bm > 0 ? (
          <g transform={`translate(${PX},${PY + bmLift})`} opacity={Math.min(1, bm * 1.5)}>
            <line x1={0} y1={0} x2={0} y2={-54} stroke={C.blue} strokeWidth={4} />
            <path d="M0,-54 L32,-44 L0,-34 Z" fill={C.blue} />
          </g>
        ) : null}
        {/* station 0 and the chord */}
        {S.on('44.56s') ? (
          <g opacity={S.ease('44.56s', 12)}>
            <circle cx={S0[0]} cy={S0[1]} r={22} fill="none" stroke={C.dim} strokeWidth={4} strokeDasharray="7 6" />
            <text x={S0[0]} y={S0[1] + 10} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontWeight={700} fontSize={26}>0</text>
          </g>
        ) : null}
        {(() => { const [ax, ay] = ringPt(CX, CY, RX, RY, 0.6), [bx, by] = ringPt(CX, CY, RX, RY, 0.4); return <Draw d={`M${ax},${ay} L${bx},${by}`} p={S.ease('46.56s', 16)} c={C.gold} w={6} dash="14 10" />; })()}
        {/* the token */}
        {tokO > 0 ? <circle cx={tx} cy={ty} r={17} fill={C.blue} stroke={C.text} strokeWidth={3} opacity={tokO} /> : null}
        {/* context cells */}
        {S.on('11.92s') ? [0, 1, 2, 3].map(k => {
          const sx = pileX, sy = pileY + 40 - k * 34;
          const fx = lerp(tx - 30 + k * 20, sx, cellsOut), fy = lerp(ty - 30, sy, cellsOut);
          const bx = lerp(sx, tx - 30 + k * 20, cellsBack), by = lerp(sy, ty - 30, cellsBack);
          const x = S.on('25.36s') ? bx : fx, y = S.on('25.36s') ? by : fy;
          const o = S.on('25.36s') ? 1 - S.ease('25.36s', 10, 12) : 1;
          return (
            <g key={k} opacity={o}>
              <rect x={x - 40} y={y - 15} width={80} height={30} rx={5} fill={rgba(C.lilac, 0.3)} stroke={C.lilac} strokeWidth={3} />
              {S.on('13.72s') ? <text x={x} y={y + 9} textAnchor="middle" fill={C.lilac} fontFamily={MONO} fontWeight={700} fontSize={22} opacity={S.ease('13.72s', 10)}>{`R${k}`}</text> : null}
            </g>
          );
        }) : null}
        {/* stations numbered */}
        {nums.map(([x, y, k], i) => S.on(k) ? (
          <g key={i} transform={`translate(${x},${y}) scale(${0.6 + 0.4 * num(k)})`}>
            <circle r={22} fill={C.gold} />
            <text y={9} textAnchor="middle" fill={C.bg} fontFamily={MONO} fontWeight={800} fontSize={26}>{i + 1}</text>
          </g>
        ) : null)}
      </Svg>
      {/* station 2: context saved */}
      <Lb at="11.92s" d={12} x={pileX - 100} y={pileY + 76} w={200} s={28} c={C.lilac} center>context saved</Lb>
      {!S.on('25.36s', 20) ? <Illus x={pileX - 70} y={pileY - 96} t="for example" at="13.72s" /> : null}
      {/* station 3: the vector table (lut window 16.96 s + 1.5 s) */}
      <In at="15.36s" x={1450} y={130} w={430} from="left">
        <div style={{...txt(26, 700, C.dim), marginBottom: 10}}>vector table</div>
        <div style={{position: 'relative', height: 8 * 52}}>
          {GREYS.map((_, i) => <div key={i} style={{position: 'absolute', left: -12, top: i * 52 + 10, width: 0, ...txt(24, 600, C.dim, true), textAlign: 'right', direction: 'rtl'}}>{i}</div>)}
          <Fx x={0} y={0} w={420} h={8 * 52} effects={lutOn ? [lut({content: CUBE})] : []}>
            {GREYS.map((g, i) => (
              <div key={i} style={{position: 'absolute', left: 0, top: i * 52, width: 420, height: 46, borderRadius: 6, background: `rgb(${g},${g},${g})`, display: 'flex', alignItems: 'center', paddingLeft: 16, boxSizing: 'border-box', ...txt(24, 700, '#0b0c0f')}}>{i === 3 ? "button's handler: address" : 'handler address'}</div>
            ))}
          </Fx>
          {lutHold ? <div style={{position: 'absolute', left: -4, top: 3 * 52 - 4, width: 428, height: 54, borderRadius: 8, border: `4px solid ${C.rose}`, opacity: S.ease('16.96s', 10, 45)}} /> : null}
        </div>
      </In>
      <Illus x={1690} y={132} t="for example" at="15.36s" />
      {/* station 4: the ISR card */}
      <In at="18.40s" x={ST[2][0] + 50} y={ST[2][1] - 70} w={360} from="up">
        <div style={{border: `3px solid ${C.rose}`, background: rgba(C.rose, 0.12), borderRadius: 14, padding: '10px 18px'}}>
          <div style={txt(24, 800, C.rose)}>ISR</div>
          <div style={{...txt(30, 700, C.text, true), minHeight: 37}}>{S.on('22.88s') ? 'flag = TRUE;'.slice(0, Math.round(12 * S.lin('22.88s', 10))) : ''}</div>
        </div>
      </In>
      {S.on('23.76s') ? (
        <div style={{position: 'absolute', left: ST[2][0] + 430, top: ST[2][1] - 100, transformOrigin: 'left bottom', transform: `scaleY(${S.ease('23.76s', 10)})`}}>
          <svg width={110} height={90}><line x1={6} y1={88} x2={6} y2={4} stroke={C.lilac} strokeWidth={4} /><path d="M6,6 L90,6 L76,24 L90,42 L6,42 Z" fill={rgba(C.lilac, 0.25)} stroke={C.lilac} strokeWidth={3} /><text x={16} y={32} fill={C.lilac} fontFamily={MONO} fontWeight={700} fontSize={20}>flag</text></svg>
        </div>
      ) : null}
      <Illus x={ST[2][0] + 56} y={ST[2][1] + 46} t="for example" at="22.88s" />
      {/* station 5: rti vs rts */}
      <In at="27.60s" x={ST[3][0] + 50} y={ST[3][1] + 20} w={520} from="left">
        <div style={{display: 'flex', alignItems: 'baseline', gap: 14}}><span style={txt(34, 800, C.rose, true)}>rti</span><span style={txt(28, 600, C.text)}>return from interrupt</span></div>
      </In>
      <In at="28.80s" x={ST[3][0] + 50} y={ST[3][1] + 74} w={520} from="left">
        <div style={{display: 'flex', alignItems: 'baseline', gap: 14, opacity: 0.75}}><span style={{...txt(34, 800, C.dim, true), textDecoration: 'line-through', textDecorationColor: C.red, textDecorationThickness: 4}}>rts</span><span style={{...txt(28, 600, C.dim), textDecoration: 'line-through', textDecorationColor: C.red, textDecorationThickness: 3}}>normal return</span></div>
      </In>
      {/* the compiler's bracket */}
      {S.on('33.52s') ? (
        <div style={{position: 'absolute', left: ST[2][0] + 36, top: ST[2][1] - 84, width: 388, height: 128, border: `3px solid ${C.teal}`, borderRadius: 18, opacity: S.ease('33.52s', 12)}}>
          <span style={{position: 'absolute', right: 12, bottom: 8, ...txt(26, 800, C.rose, true)}}>rti</span>
          <span style={{position: 'absolute', left: 196, top: -40, ...txt(26, 700, C.teal)}}>added for you</span>
        </div>
      ) : null}
      <Lb at="44.56s" x={S0[0] - 170} y={S0[1] - 20} s={28} c={C.dim}>set it up</Lb>
      <Lb at="46.56s" x={1110} y={PY - 20} s={30} c={C.gold}>skip the whole path</Lb>
    </>
  );
};
