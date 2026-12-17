// Scenes for section 0: Cold open
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, H, Svg, Arrow, rnd} from '../kit';
import {Illus} from '../fx';
import {Defs, Cap, Lbl, Sheet, RoverTop, CheckRing, GoldLine, rhatch, txt, lerp, clamp01, mix, smooth} from '../motifs';

// ---------------------------------------------------------------- F01 · Avoid obstacles
// sheet-local geometry (1600 × 640)
const SW = 1600, SH = 640;
const RV = {x: 150, y: 330};
const WALL = {x: 560, y: 150, w: 40, h: 410};
const weaveY = (x: number) => 250 + 55 * Math.sin((x - 760) / 120);
const ROUTE1 = (() => {
  let d = `M${RV.x + 40},${RV.y} L640,${RV.y} C700,${RV.y} 720,${weaveY(760)} 760,${weaveY(760)}`;
  for (let x = 770; x <= 1500; x += 10) d += ` L${x},${weaveY(x).toFixed(1)}`;
  return d;
})();
const ROUTE2 = `M${RV.x + 40},${RV.y} L380,${RV.y} C470,${RV.y} 470,95 560,95 L620,95 C720,95 700,250 780,250 L1500,250`;
const DROPS = (() => {
  const out: {x: number; y: number}[] = [];
  for (let i = 0; i < 90 && out.length < 24; i++) {
    const x = 790 + rnd('dx' + i) * 690, y = 90 + rnd('dy' + i) * 330;
    if (Math.abs(y - weaveY(x)) < 52) continue;
    if (out.some(p => Math.hypot(p.x - x, p.y - y) < 70)) continue;
    out.push({x, y});
  }
  return out;
})();
const Drop: React.FC<{x: number; y: number; red: number}> = ({x, y, red}) => (
  <g transform={`translate(${x},${y})`}>
    <path d="M0,-20 C8,-6 13,2 13,9 A13,13 0 1,1 -13,9 C-13,2 -8,-6 0,-20 Z" fill={red > 0 ? 'url(#wse-rhatch)' : rgba(C.blue, 0.35)} stroke={mix(rgba(C.slate, 0.8), C.red, red)} strokeWidth={red > 0 ? 3.5 : 2} />
  </g>
);
/** A dashed stroke drawn to fraction p of a path with pathLength 1000. */
const dashTo = (p: number) => {
  const L = 1000 * clamp01(p), out: number[] = [];
  let x = 0;
  while (x < L) { const d = Math.min(13, L - x); out.push(d, 9); x += 22; }
  out.push(0, 2000);
  return out.join(' ');
};
/** The survey sheet (SVG, sheet-local): rover, drywall, raindrops, one route. */
const AvoidSheet: React.FC<{sc: number; wallRed: number; dropRed: number; r1: number; r2: number; labels?: boolean}> = ({sc, wallRed, dropRed, r1, r2, labels = true}) => (
  <svg width={SW * sc} height={SH * sc} viewBox={`0 0 ${SW} ${SH}`} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
    <Defs />
    <rect x={WALL.x} y={WALL.y} width={WALL.w} height={WALL.h} rx={4} fill={wallRed > 0 ? 'url(#wse-rhatch)' : rgba(C.slate, 0.3)} stroke={mix(C.slate, C.red, wallRed)} strokeWidth={wallRed > 0 ? 4 : 2.5} />
    {labels ? <text x={WALL.x + WALL.w / 2} y={WALL.y + WALL.h + 40} textAnchor="middle" fill={C.dim} fontFamily={FONT} fontWeight={600} fontSize={28}>drywall</text> : null}
    {DROPS.map((p, i) => <Drop key={i} x={p.x} y={p.y} red={dropRed} />)}
    {labels ? <text x={1130} y={60} textAnchor="middle" fill={C.dim} fontFamily={FONT} fontWeight={600} fontSize={28}>rain</text> : null}
    {r1 > 0 ? <path d={ROUTE1} fill="none" stroke={C.blue} strokeWidth={7} pathLength={1000} strokeDasharray={dashTo(r1)} strokeLinecap="round" /> : null}
    {r2 > 0 ? <path d={ROUTE2} fill="none" stroke={C.blue} strokeWidth={7} pathLength={1000} strokeDasharray={dashTo(r2)} strokeLinecap="round" /> : null}
    <RoverTop x={RV.x} y={RV.y} s={1.5} />
    {labels ? <text x={RV.x} y={RV.y + 76} textAnchor="middle" fill={C.slate} fontFamily={FONT} fontWeight={600} fontSize={28}>rover</text> : null}
  </svg>
);
const LegendBox: React.FC<{x: number; y: number; w: number; text: React.ReactNode; pulse?: number; lit?: number; s?: number}> = ({x, y, w, text, pulse = 0, lit = 0, s = 30}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, boxSizing: 'border-box', padding: '16px 22px', borderRadius: 10, background: C.panel, border: `2.5px solid ${mix(C.line, C.violet, lit)}`, boxShadow: lit ? `0 0 ${30 * lit}px ${rgba(C.violet, 0.45 * lit)}` : '0 12px 30px rgba(0,0,0,0.4)'}}>
    <div style={{...txt(20, 800, C.dim), letterSpacing: 2, textTransform: 'uppercase', marginBottom: 8}}>legend</div>
    <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
      <div style={{width: 44, height: 34, borderRadius: 5, border: `3px solid ${C.red}`, flexShrink: 0, ...rhatch(1)}} />
      <div style={{...txt(s, 600, C.text), whiteSpace: 'normal'}}>
        <span style={{color: C.red, fontWeight: 800}}>obstacle</span> =<br /><span style={{display: 'inline-block', transform: `scale(${1 + 0.25 * pulse})`, transformOrigin: 'left center', color: lit ? mix(C.text, C.violet, lit) : C.text}}>{text}</span>
      </div>
    </div>
  </div>
);

export const F01: React.FC = () => {
  const S = useS();
  const split = S.on('28.56s') ? smooth(S.lin('28.56s', 26)) : 0;
  const sheetIn = S.sp('0.88s');
  // full-view sheet position → right copy
  const sx = lerp(160, 968, split), sy = lerp(340, 300, split), sc = lerp(1, 0.52, split);
  const dropRed1 = S.on('15.16s') ? S.lin('15.16s', 10) : 0;
  const swap = S.on('20.56s') ? S.lin('20.56s', 10) : 0;
  const pulse = S.on('6.44s') ? Math.sin(Math.PI * clamp01(S.lin('6.44s', 14))) : 0;
  const r1draw = S.on('16.00s') ? S.ease('16.00s', 48) : 0;
  const r1wipe = S.on('s3') ? S.ease('s3', 18) : 0;
  const r1 = r1draw * (1 - r1wipe);
  const r2a = S.on('23.12s') ? S.ease('23.12s', 34) : 0;
  const r2b = S.on('24.80s') ? S.ease('24.80s', 40) : 0;
  const r2 = r2b > 0 ? lerp(0.45, 1, r2b) : 0.45 * r2a;
  const entry = S.on('20.56s') ? 'anything the robot could damage' : S.on('10.24s') ? 'anything that could hurt the robot' : '…';
  const lit = S.on('31.68s') ? S.lin('31.68s', 12) : 0;
  const legIn = S.on('s1') ? S.sp('s1') : 0;
  const leftIn = S.on('28.56s') ? S.sp('28.56s', 8) : 0;
  return (
    <>
      <H color={C.violet} at="0.88s">A simple order</H>
      {S.on('0.88s') ? (
        <div style={{position: 'absolute', left: sx, top: sy + (1 - sheetIn) * 40, opacity: Math.min(1, sheetIn * 1.6)}}>
          <Sheet x={0} y={0} w={SW * sc} h={SH * sc}>
            <AvoidSheet sc={sc} wallRed={swap} dropRed={split > 0 ? 0 : dropRed1 * (1 - swap)} r1={split > 0 ? 0 : r1} r2={r2} labels={split < 0.5} />
          </Sheet>
        </div>
      ) : null}
      {leftIn > 0 ? (
        <div style={{position: 'absolute', left: 120, top: 300, opacity: Math.min(1, leftIn * 1.6), transform: `translateX(${(1 - leftIn) * -60}px)`}}>
          <Sheet x={0} y={0} w={SW * 0.52} h={SH * 0.52}>
            <AvoidSheet sc={0.52} wallRed={0} dropRed={1} r1={1} r2={0} labels={false} />
          </Sheet>
        </div>
      ) : null}
      {/* the order slip, pinned to the sheet's top edge */}
      <In at="2.48s" x={760} y={lerp(262, 224, split)} w={400} h={70} from="down">
        <div style={{height: '100%', borderRadius: 8, background: rgba(C.violet, 0.16), border: `3px solid ${C.violet}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(36, 800, C.text)}}>avoid obstacles</div>
        <div style={{position: 'absolute', left: 192, top: -10, width: 16, height: 16, borderRadius: 8, background: C.gold}} />
      </In>
      {split > 0 ? (
        <Svg>
          <line x1={780} y1={262} x2={536} y2={300} stroke={rgba(C.violet, 0.7)} strokeWidth={3} opacity={split} />
          <line x1={1140} y1={262} x2={1384} y2={300} stroke={rgba(C.violet, 0.7)} strokeWidth={3} opacity={split} />
        </Svg>
      ) : null}
      {/* legends: one in the sheet's lower-right corner; two below the copies after the split */}
      {legIn > 0 ? <div style={{opacity: Math.min(1, legIn * 1.6)}}><LegendBox x={lerp(1060, 1004, split)} y={lerp(818, 680, split)} w={lerp(660, 760, split)} text={entry} pulse={pulse} lit={lit} s={lerp(30, 32, split)} /></div> : null}
      {leftIn > 0 ? <div style={{opacity: Math.min(1, leftIn * 1.6)}}><LegendBox x={156} y={680} w={760} text="anything that could hurt the robot" lit={lit} s={32} /></div> : null}
      <Lbl at="28.56s" d={10} x={536} y={630} s={26} c={C.dim} anchor="c">dodges the rain, drives through the wall</Lbl>
      <Lbl at="28.56s" d={10} x={1384} y={630} s={26} c={C.dim} anchor="c">steers round the wall, ignores the rain</Lbl>
      <Cap at="31.68s" y={890} s={44} c={C.violet}>say which one</Cap>
      {S.on('0.88s') ? <Illus x={split > 0 ? 1640 : 1580} y={split > 0 ? 960 : 290} at="0.88s" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- F02 · No spec, no verification
export const F02: React.FC = () => {
  const S = useS();
  const up = S.on('s2') ? S.ease('s2', 22) : 0;
  const CX = [lerp(420, 490, up), 960, lerp(1500, 1430, up)], CY = lerp(420, 110, up), CW = 360, CH = lerp(130, 100, up);
  const empty = S.on('10.40s') ? S.lin('10.40s', 12) : 0;
  const dimAll = S.on('24.08s') ? S.lin('24.08s', 20) : 0;
  const fade = 1 - 0.88 * dimAll;
  // scale position: 0 coarse, 0.5 enough to check, 1 = 1:1
  const sl1 = S.on('15.84s') ? S.ease('15.84s', 24) * 0.45 : 0;
  const sl2 = S.on('18.56s') ? S.ease('18.56s', 24) * 0.55 : 0;
  const back = S.on('21.00s') ? S.ease('21.00s', 24) * 0.55 : 0;
  const pos = sl1 + sl2 - back;
  const blurN = Math.round(lerp(26, 0, clamp01(pos * 1.6)));
  const flood = clamp01((pos - 0.5) / 0.5);
  const design = S.on('19.36s') ? S.lin('19.36s', 14) * (1 - (S.on('21.00s') ? S.lin('21.00s', 16) : 0)) : 0;
  const routeP = S.on('19.36s') ? S.ease('19.36s', 36) : 0;
  const scaleLbl = S.on('19.36s') && !S.on('21.00s', 8) ? '1 : 1' : pos < 0.2 ? 'coarse' : 'enough to check';
  const PX = 360, PY = 330, PW = 1200, PH = 560;
  const feats = [{x: 300, y: 200, t: 'doorway'}, {x: 640, y: 330, t: 'obstacle'}, {x: 960, y: 160, t: 'goal'}];
  const fe = S.on('15.84s') ? S.lin('15.84s', 14) : 0;
  const lineP = S.on('28.48s') ? S.ease('28.48s', 26) : 0;
  const q = S.on('28.48s') ? S.lin('28.48s', 12, 14) : 0;
  const qs = S.on('32.56s') ? 1 + 0.35 * Math.sin(Math.PI * clamp01(S.lin('32.56s', 16))) : 1;
  const route = 'M120,470 L120,400 L300,400 L300,260 L520,260 L520,380 L760,380 L760,240 L960,240 L960,160';
  return (
    <>
      <div style={{position: 'absolute', inset: 0, opacity: fade}}>
        {['specify', 'design', 'verify'].map((t, i) => {
          const col = [C.violet, C.blue, C.teal][i];
          const k = ['s1', '5.44s', '7.36s'][i];
          const dash = i === 0 ? empty : 0;
          return (
            <In key={i} at="2.20s" d={i * 4} x={CX[i] - CW / 2} y={CY} w={CW} h={CH} from="down">
              <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 16, background: S.on(k) && dash < 1 ? rgba(col, 0.16 * (1 - dash)) : rgba(C.panel2, 0.8), border: `3px ${dash > 0.5 ? 'dashed' : 'solid'} ${S.on(k) ? col : C.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(44, 800, col)}}>
                <span style={{opacity: S.on(k) ? S.lin(k, 10) * (1 - dash) : 0}}>{t}</span>
              </div>
            </In>
          );
        })}
        <Svg>
          {[0, 1].map(i => <Arrow key={i} x1={CX[i] + CW / 2 + 8} y1={CY + CH / 2} x2={CX[i + 1] - CW / 2 - 8} y2={CY + CH / 2} at={['5.44s', '7.36s'][i]} color={C.dim} w={4} />)}
          <g opacity={1 - empty}><Arrow x1={CX[2]} y1={CY + CH + 10} x2={CX[0]} y2={CY + CH + 10} at="8.56s" color={C.teal} w={5} bend={-80} dur={20} /></g>
        </Svg>
        <Lbl at="10.40s" x={960} y={680} s={36} c={C.teal} italic anchor="c" out="s2">nothing to verify against</Lbl>
        {/* the survey sheet and its scale */}
        {S.on('s2') ? (
          <div style={{opacity: S.lin('s2', 12)}}>
            <Sheet x={PX} y={PY} w={PW} h={PH} bg={mix(C.panel2, '#16305e', design)}>
              <svg width={PW} height={PH} style={{position: 'absolute', left: 0, top: 0}}>
                <defs><filter id={`f02b-${blurN}`}><feGaussianBlur stdDeviation={blurN} /></filter></defs>
                <g filter={`url(#f02b-${blurN})`} opacity={0.9}>
                  {[[220, 300, 160], [560, 220, 130], [800, 360, 190], [1000, 200, 120], [400, 450, 120]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.6} fill={rgba(C.slate, 0.16)} />)}
                  <rect x={290} y={170} width={22} height={70} fill={rgba(C.slate, 0.5)} />
                  <rect x={620} y={310} width={44} height={44} rx={6} fill={rgba(C.slate, 0.5)} />
                </g>
                {/* flooding detail */}
                {flood > 0 ? Array.from({length: 120}, (_, i) => {
                  const x = 40 + rnd('fx' + i) * (PW - 80), y = 40 + rnd('fy' + i) * (PH - 80);
                  return rnd('fv' + i) < flood ? <rect key={i} x={x} y={y} width={6 + rnd('fw' + i) * 26} height={3} fill={rgba(C.slate, 0.55)} transform={`rotate(${rnd('fr' + i) * 180} ${x} ${y})`} /> : null;
                }) : null}
                {flood > 0 ? Array.from({length: 11}, (_, i) => <line key={i} x1={i * 110} y1={0} x2={i * 110} y2={PH} stroke={rgba(C.slate, 0.15 * flood)} strokeWidth={1.5} />) : null}
                {feats.map((f, i) => fe > 0 ? (
                  <g key={i} opacity={fe}>
                    <CheckRing x={f.x} y={f.y} r={34} p={fe} />
                    <text x={f.x} y={f.y + 66} textAnchor="middle" fill={C.teal} fontFamily={FONT} fontWeight={600} fontSize={26}>{f.t}</text>
                  </g>
                ) : null)}
                {design > 0 ? (
                  <g opacity={design}>
                    <path d={route} fill="none" stroke={C.blue} strokeWidth={7} strokeLinejoin="round" pathLength={1} strokeDasharray={`${routeP} 1`} />
                    {[[120, 400], [300, 400], [300, 260], [520, 260], [520, 380], [760, 380], [760, 240], [960, 240]].map(([x, y], i) => routeP > (i + 1) / 9 ? <g key={i}><circle cx={x} cy={y} r={15} fill={C.blue} /><text x={x} y={y + 6} textAnchor="middle" fill={C.bg} fontFamily={MONO} fontWeight={700} fontSize={18}>{i + 1}</text></g> : null)}
                  </g>
                ) : null}
              </svg>
              {/* scale bar */}
              <div style={{position: 'absolute', right: 34, bottom: 30, width: 380}}>
                <div style={{...txt(22, 700, C.dim), letterSpacing: 2, textTransform: 'uppercase', marginBottom: 8}}>scale</div>
                <div style={{position: 'relative', height: 14, borderRadius: 7, background: `linear-gradient(90deg, ${rgba(C.slate, 0.25)}, ${rgba(C.blue, 0.6)})`}}>
                  <div style={{position: 'absolute', left: `calc(${clamp01(pos) * 100}% - 14px)`, top: -8, width: 28, height: 28, borderRadius: 14, background: C.gold, border: `3px solid ${C.bg}`}} />
                </div>
                <div style={{...txt(28, 700, design > 0.5 ? C.blue : C.text, true), marginTop: 10}}>{scaleLbl}</div>
              </div>
            </Sheet>
          </div>
        ) : null}
        {S.on('s2') ? <Illus x={PX + 30} y={PY - 44} at="s2" /> : null}
        <Lbl at="16.96s" x={PX + PW + 30} y={PY + 120} s={30} c={C.teal} italic out="18.56s">enough<br />to check</Lbl>
        <Lbl at="19.36s" x={PX + PW + 30} y={PY + 200} s={30} c={C.blue} italic out="21.00s">the map is<br />the design</Lbl>
        <Lbl at="21.00s" d={10} x={PX + PW + 30} y={PY + 120} s={30} c={C.teal} italic>enough to<br />check, and<br />no more</Lbl>
      </div>
      {/* the question */}
      <Svg><GoldLine x={960} y1={380} y2={1000} p={lineP} labels={q} ly={540} ls={44} q={q} qs={qs} /></Svg>
      {S.on('31.04s') ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: 210, textAlign: 'center', opacity: S.lin('31.04s', 14), transform: `translateY(${(1 - S.sp('31.04s')) * 30}px)`, ...txt(104, 800, C.text)}}>Where the Spec Ends</div>
      ) : null}
    </>
  );
};
