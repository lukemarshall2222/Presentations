// Scenes for section 2: Recursive definitions must end
import React from 'react';
import {C, MONO, FONT, rgba, useS, H, Svg} from '../kit';
import {CodeCard, Z3} from '../verus';
import {Illus} from '../fx';
import {Strip, Abs, txt, mono, lerp, cl01, stairPts, ringPts, mix, poly, colX, lineY, MBox} from '../motifs';
import {TRI_LINES} from './s0';

/** Animation S2-1: bogus stopped at a barrier; a balance that stays level for 0 == 1, then for anything. */
export const F04: React.FC = () => {
  const S = useS();
  const slide = S.ease('s1', 16);
  const cardX = lerp(100, 560, slide);
  const bar = S.ease('8.8s', 10);
  const panel = S.lin('s2', 12) * (1 - S.lin('s4', 12));
  const settle = S.ease('17.5s', 20);
  const lift = S.ease('21.3s', 18);
  const drop = S.ease('26.8s', 12);
  const a = lerp(9, 0, settle) * (S.on('s2') ? 1 : 0);
  const PX = 700, PY = 580, L = 300;
  const rad = a * Math.PI / 180;
  const end = (sgn: number) => [PX + sgn * L * Math.cos(rad), PY + sgn * L * Math.sin(rad)];
  const [lx, ly] = end(-1), [rx, ry] = end(1);
  const pan = (x: number, y: number) => (
    <g>
      <line x1={x} y1={y} x2={x - 100} y2={y + 150} stroke={C.slate} strokeWidth={3} />
      <line x1={x} y1={y} x2={x + 100} y2={y + 150} stroke={C.slate} strokeWidth={3} />
      <path d={`M${x - 120},${y + 150} Q${x},${y + 190} ${x + 120},${y + 150} Z`} fill="#2a2f3a" stroke={C.slate} strokeWidth={3} />
    </g>
  );
  const wt = (x: number, y: number, t: string, w: number, o = 1, dy = 0, c = C.violet) => o <= 0.01 ? null : (
    <g opacity={o} transform={`translate(0 ${dy})`}>
      <rect x={x - w / 2} y={y} width={w} height={46} rx={8} fill={rgba(c, 0.25)} stroke={c} strokeWidth={2.5} />
      <text x={x} y={y + 32} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={26} fontWeight={700}>{t}</text>
    </g>
  );
  const ban = S.ease('29.8s', 14);
  const slot = S.ease('31.4s', 12);
  return (
    <>
      <H color={C.violet}>A definition that never ends</H>
      <CodeCard x={cardX} y={250} w={720} s={28} gut lines={[{t: 'spec fn bogus(i: int) -> int {', m: 's'}, {t: '    bogus(i) + 1', m: 's'}, {t: '}', m: 's'}]} />
      <div style={{position: 'absolute', left: 0, top: 0, opacity: S.on('s1') ? lerp(1, 0.45, bar) : 1}}>
        <Z3 x={1440} y={230} s={0.9} />
      </div>
      {S.on('8.8s') ? (
        <>
          <div style={{position: 'absolute', left: 1310, top: lerp(60, 220, bar), width: 22, height: 300, borderRadius: 6, opacity: bar, background: `repeating-linear-gradient(180deg, ${C.red} 0 30px, #f3efe6 30px 60px)`}} />
          <Abs x={1450} y={490} w={240} o={S.lin('9.6s', 10)} style={{textAlign: 'center'}}><span style={txt(26, 700, C.dim)}>never asked</span></Abs>
        </>
      ) : null}
      {panel > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: panel}}>
          <div style={{position: 'absolute', left: 100, top: 440, width: 1200, height: 410, borderRadius: 20, border: `3px dashed ${rgba(C.slate, 0.6)}`, background: rgba(C.slate, 0.04)}} />
          <div style={{position: 'absolute', left: 124, top: 424, padding: '0 12px', background: C.bg, ...txt(26, 700, C.slate)}}>if Verus had accepted it</div>
          <Illus x={1130} y={806} t="illustration" />
          <Svg>
            <line x1={PX} y1={PY} x2={PX} y2={830} stroke={C.slate} strokeWidth={8} />
            <path d={`M${PX - 80},840 L${PX + 80},840 L${PX},800 Z`} fill={C.slate} />
            <line x1={lx} y1={ly} x2={rx} y2={ry} stroke={C.slate} strokeWidth={10} strokeLinecap="round" />
            <circle cx={PX} cy={PY} r={12} fill={C.gold} />
            {pan(lx, ly)}{pan(rx, ry)}
            {wt(lx, ly + 104, 'bogus(3)', 170, 1 - lift, -lift * 70)}
            {wt(rx - 52, ry + 104, 'bogus(3)', 170, 1 - lift, -lift * 70)}
            {wt(rx + 70, ry + 104, '+ 1', 70, 1, -lift * 0, C.gold)}
            {lift > 0.5 ? wt(lx, ly + 104, '0', 70, cl01(lift * 2 - 1), 0, C.gold) : null}
            {drop > 0 ? (
              <g>
                <g transform={`translate(${lx - 80} ${lerp(300, ly + 92, drop)})`} opacity={drop}>
                  <path d="M0,10 Q30,-14 70,4 Q34,22 0,10 Z" fill="#e8e4da" />
                  <line x1={-6} y1={12} x2={74} y2={2} stroke={C.slate} strokeWidth={2} />
                </g>
                <g transform={`translate(${rx - 70} ${lerp(300, ry + 58, drop)})`} opacity={drop}>
                  <path d="M0,0 L80,0 L80,14 L60,24 L60,38 L74,46 L6,46 L20,38 L20,24 L-20,14 L-20,4 Z" fill="#59606e" stroke={C.slate} strokeWidth={2} />
                </g>
              </g>
            ) : null}
          </Svg>
          {S.on('22.5s') ? <Abs x={480} y={452} o={S.lin('22.5s', 10)}><span style={mono(48, C.red, 700)}>0 == 1</span></Abs> : null}
          {S.on('24.5s') ? <Abs x={700} y={466} w={560} o={S.lin('24.5s', 10)}><span style={txt(28, 700, C.text)}>false: from it, anything follows</span></Abs> : null}
        </div>
      ) : null}
      {ban > 0 ? (
        <Abs x={100} y={540} w={1200} o={ban} tr={`scaleX(${0.9 + 0.1 * ban})`} style={{padding: '22px 30px', borderRadius: 16, background: rgba(C.violet, 0.14), border: `3px solid ${C.violet}`, boxSizing: 'border-box', textAlign: 'center'}}>
          <span style={txt(44, 800, C.text)}>Every recursive spec function must end.</span>
        </Abs>
      ) : null}
      {slot > 0 ? <MBox x={cardX + 60} y={420} o={slot} c={C.teal} dashed tr={`scaleY(${slot})`} t={<><span style={{color: C.teal, fontWeight: 700}}>decreases</span> ___</>} s={28} /> : null}
      <Strip w={900} items={[{at: '8.8s', err: 'recursive function must have a `decreases` clause', src: 'spec fn bogus(i: int) -> int {', caret: [5, 23]}]} />
    </>
  );
};

/** Animation S2-2: a staircase of calls down to a floor; broken, it bends into a ring at height 4. */
export const F05: React.FC = () => {
  const S = useS();
  const X0 = 1130, Y0 = 380, TW = 110, RH = 84;
  const stair = stairPts(X0, Y0, 5, TW, RH);
  const ring = ringPts(X0 + 2.5 * TW, Y0 - 10, 290, 70, stair.length);
  const morph = S.ease('30.8s', 24);
  const pts = mix(stair, ring, morph);
  const draw = S.ease('s1', 30);
  const stepK = ['9.3s', '10.2s', '11.1s', '11.8s'].reduce((a, k) => a + S.ease(k, 10), 0);
  const measure = S.lin('14.0s', 10);
  const least = S.lin('18.8s', 10), floor = S.ease('20.5s', 12);
  const puckIn = S.lin('6.4s', 10);
  const on3 = S.on('30.8s');
  // puck: on the stair, at tread stepK; after the morph, running round the ring
  let px = X0 + stepK * TW + TW / 2, py = Y0 + stepK * RH - 26;
  if (S.on('24.7s')) { px = lerp(px, X0 + TW / 2, S.ease('24.7s', 18)); py = lerp(py, Y0 - 26, S.ease('24.7s', 18)); }
  if (on3) {
    const t = (S.f - S.at('30.8s')) / 60;
    const ang = -Math.PI / 2 - Math.PI * 0.75 + t * Math.PI * 1.4;
    const rx = X0 + 2.5 * TW + 290 * Math.cos(ang), ry = Y0 - 10 + 70 * Math.sin(ang) - 26;
    px = lerp(px, rx, morph); py = lerp(py, ry, morph);
  }
  const back = S.on('24.7s') ? 0 : Math.round(stepK);
  const lab = `triangle(${S.on('24.7s') ? 'n' : 4 - back})`;
  const L4 = TRI_LINES[3];
  const bad = '    if n == 0 { 0 } else { n + triangle(n) }';
  const bc = bad.indexOf('triangle(n)');
  return (
    <>
      <H color={C.violet}>decreases: a countdown</H>
      <CodeCard x={100} y={270} w={980} s={26} gut
        lines={[{t: TRI_LINES[0], m: 's'}, {t: TRI_LINES[1], m: 's'}, {t: '{', m: 's'}, {t: L4, m: 's', out: '27.4s'}, {t: bad, m: 's', at: '27.4s'}, {t: '}', m: 's'}]}
        marks={[{at: '3.4s', line: 2, a: 4, b: 16, c: C.teal}, {at: '27.4s', line: 5, a: bc, b: bc + 11, c: C.red}]} />
      {S.on('27.4s') ? <Abs x={colX(100, 26, bc) - 4} y={lineY(270, 26, 4) + 2} w={11 * 15.6 + 8} h={34} o={S.lin('27.4s', 12, 10) * 0.9} style={{background: rgba(C.red, 0.18), borderRadius: 6}} /> : null}
      <Svg>
        {S.on('s1') ? (
          <g>
            <path d={poly(pts, morph > 0.5)} fill="none" stroke={on3 ? C.red : C.slate} strokeWidth={6} strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - draw} />
            {stair.filter((_, i) => i % 2 === 0).map((p, i) => {
              const o = measure * (1 - morph);
              return o > 0.01 ? <text key={i} x={p[0] - 16} y={p[1] + 40} textAnchor="end" fill={C.gold} fontFamily={MONO} fontSize={34} fontWeight={700} opacity={o}>{4 - i}</text> : null;
            })}
            {least > 0 ? stair.filter((_, i) => i % 2 === 1 && i < 8).map((p, i) => (
              <g key={i} opacity={least * (1 - morph)}>
                <path d={`M${p[0] + 10},${p[1] + 4} l8,0 l0,${RH - 8} l-8,0`} fill="none" stroke={C.teal} strokeWidth={3} />
                <text x={p[0] + 26} y={p[1] + RH / 2 + 10} fill={C.teal} fontFamily={MONO} fontSize={24} fontWeight={700}>≥ 1</text>
              </g>
            )) : null}
            {floor > 0 ? (
              <g opacity={floor * (1 - morph)} transform={`translate(0 ${(1 - floor) * -40})`}>
                <rect x={X0 + 4 * TW - 30} y={Y0 + 4 * RH + 6} width={TW + 150} height={34} rx={6} fill="#3a404d" stroke={C.slate} strokeWidth={3} />
                <text x={X0 + 4 * TW + 50} y={Y0 + 4 * RH + 76} textAnchor="middle" fill={C.text} fontFamily={FONT} fontSize={28} fontWeight={700}>floor: 0</text>
              </g>
            ) : null}
            {puckIn > 0 ? (
              <g opacity={puckIn}>
                <ellipse cx={px} cy={py + 12} rx={30} ry={14} fill={C.violet} />
                <text x={px} y={py - 14} textAnchor="middle" fill={C.violet} fontFamily={MONO} fontSize={26} fontWeight={700}>{lab}</text>
              </g>
            ) : null}
            {on3 ? <text x={X0 + 2.5 * TW} y={Y0 + 130} textAnchor="middle" fill={C.gold} fontFamily={MONO} fontSize={34} fontWeight={700} opacity={morph}>measure: 4, 4, 4, …</text> : null}
          </g>
        ) : null}
      </Svg>
      <Illus x={1560} y={900} t="staircase: illustration" at="s1" />
      <Strip w={980} items={[{at: '33.3s', err: 'could not prove termination', src: bad, caret: [bc, 11], results: [1, 1]}]} />
    </>
  );
};
void mono;
