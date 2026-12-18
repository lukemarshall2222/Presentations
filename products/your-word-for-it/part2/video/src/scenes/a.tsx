// "Cold open": three ways to fly, and the title.
import React from 'react';
import {C, FONT, Svg, useS, rgba, interpolate, CL} from '../kit';
import {Lab} from '../motifs';
import {Bench, Cap, Frame, Ln, Mount, WizHat, Tx, mix, lerp, smooth, cl01, path, dk, lt, useUid, PILOT, WIZARD, HUMAN, WOOD, WOOD2, WOODD, BRASS, STEEL, PAPER, INK, INK2, WALNUT} from '../world';
import {FLY_CALL1} from '../code';

// ------------------------------------------------------------------ S0001 Three ways to fly
const DX = [1030, 1340, 1650], DW = 236, DH = 430, DB = 830; // door centres, width, height, bottom
const Door: React.FC<{cx: number; shut?: number; rattle?: number; lit?: number; plate?: number; c: string; tag?: string; tagP?: number}> = ({cx, shut = 0, rattle = 0, lit = 0, plate = 0, c, tag, tagP = 0}) => {
  const x = cx - DW / 2, y = DB - DH;
  return (
    <g>
      {/* architrave */}
      <rect x={x - 26} y={y - 30} width={DW + 52} height={DH + 30} fill={WOODD} />
      <rect x={x - 26} y={y - 30} width={DW + 52} height={8} fill="#fff" opacity={0.1} />
      <rect x={x - 6} y={y - 8} width={DW + 12} height={DH + 8} fill="#120d09" />
      <g transform={`translate(${rattle},0)`}>
        <rect x={x} y={y} width={DW} height={DH} fill={WOOD2} />
        <rect x={x} y={y} width={DW} height={DH} fill={c} opacity={0.1 + 0.12 * lit} />
        {[[22, 26, 192, 170], [22, 220, 192, 186]].map(([px, py, pw, ph], i) => (
          <g key={i}><rect x={x + px} y={y + py} width={pw} height={ph} fill={dk(WOOD2, 0.12)} /><path d={`M${x + px},${y + py + ph} V${y + py} H${x + px + pw}`} stroke="#000" strokeOpacity={0.35} strokeWidth={4} fill="none" /><path d={`M${x + px + pw},${y + py} V${y + py + ph} H${x + px}`} stroke="#fff" strokeOpacity={0.16} strokeWidth={3} fill="none" /></g>
        ))}
        <circle cx={x + DW - 30} cy={y + 236} r={12} fill={BRASS} /><circle cx={x + DW - 33} cy={y + 233} r={4} fill="#fff3c8" />
        {plate > 0 ? <g opacity={plate}><rect x={cx - 52} y={y + 196} width={104} height={40} rx={6} fill={BRASS} stroke="#7a5a1c" strokeWidth={2} /><text x={cx} y={y + 225} fontFamily="JetBrains Mono, Menlo, monospace" fontSize={26} fontWeight={700} fill="#2a1f0c" textAnchor="middle">fly</text></g> : null}
        {tag && tagP > 0 ? <g transform={`translate(${cx},${y + 96}) rotate(${(1 - tagP) * 25 - 3})`} opacity={cl01(tagP * 2)}><rect x={-96} y={-30} width={192} height={60} rx={4} fill="#000" opacity={0.3} transform="translate(4,5)" /><rect x={-96} y={-30} width={192} height={60} rx={4} fill={PAPER} /><circle cx={0} cy={-22} r={5} fill={dk(c, 0.2)} /><text x={0} y={14} fontFamily={FONT} fontSize={27} fontWeight={800} fill={dk(c, 0.45)} textAnchor="middle">{tag}</text></g> : null}
        {shut > 0 ? <g opacity={cl01(shut * 3)}>
          <rect x={x - 30 + (1 - shut) * 120} y={y + 300} width={DW + 60 - (1 - shut) * 120} height={28} rx={6} fill="#3c4250" stroke="#1a1d24" strokeWidth={3} />
          <rect x={x - 30 + (1 - shut) * 120} y={y + 300} width={DW + 60 - (1 - shut) * 120} height={6} rx={3} fill={STEEL} opacity={0.5} />
          {[x - 14, x + DW + 14].map((bx, i) => <rect key={i} x={bx - 12} y={y + 292} width={24} height={38} rx={4} fill="#2a2f3a" />)}
        </g> : null}
      </g>
      {lit > 0 ? <rect x={x - 32} y={y - 36} width={DW + 64} height={DH + 40} fill="none" stroke={c} strokeWidth={5} opacity={lit} /> : null}
    </g>
  );
};
export const S0001: React.FC = () => {
  const S = useS();
  const wall = S.ease('person', 18);
  const capIn = S.on('pilot') ? S.sp('pilot', 0, {damping: 11}) : 0, hatIn = S.on('wizard') ? S.sp('wizard', 0, {damping: 11}) : 0;
  const plates = S.ease('all', 14);
  const one = S.ease('one', 16);
  // the line from the call to the fork
  const L0 = S.ease('runs', 16);
  const FX = 1340, FY = 960;
  const tremble = S.on('runs', 14) ? Math.sin((S.f - S.at('runs')) / 2.6) * 0.9 + Math.sin((S.f - S.at('runs')) / 7.3) * 0.6 : 0;
  const dirs = DX.map(cx => Math.atan2(DB + 18 - FY, cx - FX));
  const ang = S.on('runs', 14) ? lerp(dirs[0], dirs[2], 0.5 + 0.5 * Math.max(-1, Math.min(1, tremble))) : dirs[1];
  const shut = [S.ease('how', 12), S.ease('how', 12, 6)];
  const rat = (k: number) => S.on('how', k * 6) && !S.on('how', k * 6 + 22) ? Math.sin((S.f - S.at('how', k * 6)) * 1.9) * 6 * (1 - S.lin('how', 22, k * 6)) : 0;
  const push = S.ease('others', 60);
  const cam = `scale(${1 - push * 0.035})`; // a slow pull-back on "a few others": the view widens
  const caps = ['as a pilot', 'as a wizard', 'on their own'], capCue = ['pilot', 'wizard', 'own'], cols = [PILOT, WIZARD, HUMAN];
  return (<>
    <div style={{position: 'absolute', inset: 0, transform: cam, transformOrigin: '1020px 590px'}}>
      <Svg>
        {/* the workshop wall and floor */}
        <g opacity={wall}>
          <rect x={860} y={250} width={1000} height={610} rx={8} fill="#231c17" />
          {Array.from({length: 15}, (_, i) => <rect key={i} x={866 + i * 66} y={256} width={60} height={598} fill={i % 2 ? '#2a211b' : '#271f19'} />)}
          <rect x={860} y={830} width={1000} height={30} fill={WOODD} />
          <path d="M860,860 H1860 L1880,1000 H840 Z" fill="#1c1612" opacity={0.9} />
          {DX.map((cx, i) => <Door key={i} cx={cx} c={cols[i]} tag={caps[i]} tagP={S.ease(capCue[i], 14)} plate={plates} shut={i < 2 ? shut[i] : 0} rattle={i < 2 ? rat(i) : 0} lit={i === 2 && S.on('own') ? S.ease('own', 10) * (1 - S.lin('one', 14)) : 0} />)}
          {/* hooks above the first two doors */}
          {[0, 1].map(i => <g key={i}><rect x={DX[i] - 6} y={DB - DH - 52} width={12} height={22} rx={4} fill={STEEL} /><circle cx={DX[i]} cy={DB - DH - 52} r={8} fill={STEEL} /></g>)}
        </g>
        {capIn > 0 ? <Cap x={DX[0]} y={lerp(200, DB - DH - 44, capIn)} s={0.9} rot={(1 - capIn) * -18} o={cl01(capIn * 3)} /> : null}
        {hatIn > 0 ? <WizHat x={DX[1]} y={lerp(220, DB - DH - 36, hatIn)} s={0.6} rot={(1 - hatIn) * 16} o={cl01(hatIn * 3)} /> : null}
        {/* one type: a brace over the three doors */}
        {one > 0 ? <g opacity={one}><path d={`M${DX[0] - 140},${246} v-10 q0,-14 14,-14 H${DX[2] + 126} q14,0 14,14 v10`} fill="none" stroke={HUMAN} strokeWidth={5} strokeDasharray={`${2400 * one} 2400`} /></g> : null}
        {/* the call's line, and the fork */}
        {L0 > 0 ? <g>
          <path d={`M${650},${600} C${850},${600} ${760},${FY} ${FX - 6},${FY}`} fill="none" stroke={C.text} strokeWidth={6} strokeDasharray={`${1000 * L0} 1200`} strokeLinecap="round" />
          {S.on('runs', 12) ? <g opacity={S.ease('runs', 10, 12)}>
            {DX.map((cx, i) => <path key={i} d={`M${FX},${FY} L${cx},${DB + 18}`} stroke={C.dim} strokeWidth={4} strokeDasharray="10 10" opacity={0.7} />)}
            <circle cx={FX} cy={FY} r={12} fill={C.text} />
            <g transform={`translate(${FX},${FY}) rotate(${ang * 180 / Math.PI})`}><path d="M18,-16 L52,0 L18,16 Z" fill={C.gold} /><rect x={0} y={-5} width={22} height={10} fill={C.gold} /></g>
          </g> : null}
        </g> : null}
        {S.on('which') ? <Tx x={FX + 74} y={FY + 34} s={60} w={800} c={C.gold} o={S.ease('which', 10)}>?</Tx> : null}
      </Svg>
      <Ln x={200} y={560} t={FLY_CALL1} s={48} bg o={S.ease('person', 14)} style={{boxShadow: S.on('write') ? `0 0 ${30 * S.ease('write', 12)}px ${rgba(C.blue, 0.6)}` : undefined, borderColor: S.on('write') ? mix('#3a404d', C.blue, S.ease('write', 12)) : undefined}} />
      <Lab x={202} y={500} s={28} c={C.dim} o={S.ease('person', 14, 6)}>one call</Lab>
      <Lab x={DX[0] - 140} w={DX[2] - DX[0] + 280} center y={180} s={26} c={HUMAN} o={one}>one type: Human</Lab>
    </div>
  </>);
};

// ------------------------------------------------------------------ S0002 Title
export const S0002: React.FC = () => {
  const S = useS();
  const on = interpolate(S.f, [0, 4, 7, 12], [0, 0.85, 0.55, 1], CL);
  const flip = smooth(S.lin('title', 16, -8)); // 0 face down .. 1 face up
  const go = smooth(S.lin('title', 22, 8));
  const sq = S.lin('title', 6, 28), click = interpolate(S.f, [S.at('title', 30), S.at('title', 33), S.at('title', 50)], [0, 1, 0], CL);
  const sub = S.ease('sub', 18);
  const FXc = 960, FYc = 520, FW = 1180, FH = 560;
  const px = lerp(420, FXc, go), py = lerp(820, FYc, go), ps = lerp(0.5, 1, go), pr = lerp(-9, 0, go);
  const sy = Math.cos(Math.PI * (1 - flip)); // -1 .. 1
  return (<>
    <Svg>
      <Bench y={300} h={800} light={0.35 + 0.65 * on} mat />
      {/* lamp pool */}
      <defs><radialGradient id="s2pool"><stop offset="0" stopColor="#ffe2a8" stopOpacity={0.34} /><stop offset="1" stopColor="#ffe2a8" stopOpacity={0} /></radialGradient></defs>
      <ellipse cx={960} cy={560} rx={900} ry={420} fill="url(#s2pool)" opacity={on} />
      {/* the pendant lamp */}
      <path d="M960,-20 V96" stroke="#15171b" strokeWidth={5} />
      <path d="M880,180 L912,96 H1008 L1040,180 Z" fill="#2f5d4c" /><path d="M880,180 L912,96 H936 L906,180 Z" fill="#fff" opacity={0.12} />
      <ellipse cx={960} cy={180} rx={80} ry={14} fill="#fff1c4" opacity={0.6 + 0.4 * on} />
      <path d="M884,184 L700,420 H1220 L1036,184 Z" fill="#ffe7b0" opacity={0.06 * on} />
      {/* a mitred corner sample and a rule */}
      <g transform="translate(1560,820) rotate(-12)"><path d="M0,0 H230 L200,30 H30 V200 L0,230 Z" fill={WALNUT} /><path d="M0,0 L30,30" stroke="#000" strokeOpacity={0.5} strokeWidth={2} /><path d="M0,0 H230 L222,8 H8 V222 L0,230 Z" fill="#fff" opacity={0.12} /></g>
      <g transform="translate(160,960) rotate(-3)">
        <rect x={0} y={0} width={900} height={46} rx={3} fill={STEEL} /><rect x={0} y={0} width={900} height={8} fill="#fff" opacity={0.5} />
        {Array.from({length: 91}, (_, i) => <line key={i} x1={20 + i * 9.5} x2={20 + i * 9.5} y1={0} y2={i % 10 === 0 ? 22 : i % 5 === 0 ? 15 : 9} stroke="#2a2f3a" strokeWidth={1.6} />)}
        {Array.from({length: 10}, (_, i) => <text key={i} x={20 + i * 95} y={40} fontSize={14} fontWeight={700} fill="#2a2f3a" textAnchor="middle" fontFamily={FONT}>{i * 10}</text>)}
      </g>
      {/* the empty frame, its sides standing a little apart until the print is in */}
      <Mount x={FXc - FW / 2 + 40} y={FYc - FH / 2 + 40} w={FW - 80} h={FH - 80} win={[70, 50, 960, 380]} back="#cfc4ab" shadow={false} />
      <Frame x={FXc - FW / 2} y={FYc - FH / 2} w={FW} h={FH} t={44} c={WALNUT} apart={(1 - sq) * 16} />
      {click > 0 ? <rect x={FXc - FW / 2 - 6} y={FYc - FH / 2 - 6} width={FW + 12} height={FH + 12} fill="none" stroke="#ffe8b8" strokeWidth={6} opacity={click * 0.8} /> : null}
      {/* the print: its back while face down */}
      <g transform={`translate(${px},${py}) rotate(${pr}) scale(${ps},${ps * sy})`}>
        <rect x={-460} y={-170} width={920} height={340} fill={sy < 0 ? '#e9e1cc' : PAPER} />
        {sy < 0 ? <g><path d="M-420,120 l60,-8" stroke={INK2} strokeWidth={3} /><text x={300} y={130} fontSize={30} fill={INK2} fontFamily={FONT} transform="scale(1,-1) translate(0,-260)">no. 2</text></g> : null}
        <rect x={-460} y={-170} width={920} height={340} fill="none" stroke="#000" strokeOpacity={0.15} strokeWidth={2} />
      </g>
    </Svg>
    {sy > 0 ? <div style={{position: 'absolute', left: px - 460 * ps, top: py - 170 * ps * sy, width: 920 * ps, height: 340 * ps * sy, transform: `rotate(${pr}deg)`, transformOrigin: 'center', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 118, color: INK, letterSpacing: -1, whiteSpace: 'nowrap', transform: `scale(${ps},${ps * sy})`}}>Say Which One</div>
    </div> : null}
    <Lab x={0} w={1920} center y={836} s={46} wt={600} c="#f3dfc0" o={sub} style={{textShadow: '0 4px 18px rgba(0,0,0,.7)'}}>traits beyond the basics</Lab>
  </>);
};
