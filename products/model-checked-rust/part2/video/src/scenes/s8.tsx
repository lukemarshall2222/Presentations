// Scenes for section 8: What a bounded proof proves (S8-1, S8-2)
import React from 'react';
import {liquidContours} from '@remotion/effects/liquid-contours';
import {C, rgba, useS, In, H} from '../kit';
import {CodeCard} from '../kani';
import {Fx, Illus} from '../fx';
import {Cap, Cairn, txt, lerp, clamp01, mo, gridBg} from '../motifs';

// ---------------------------------------------------------------- S8-1 · The guarantee, drawn to scale
const SX = 100, SY = 380, SHH = 290;
/** ground height (0..1) at length u: rises to the right, steeper and steeper */
const hgt = (u: number) => clamp01(0.18 + 0.82 * Math.pow(u / 110, 1.6));
const SEGS = [{a: 0, b: 21, sp: 70}, {a: 21, b: 51, sp: 40}, {a: 51, b: 112, sp: 20}];

export const F26: React.FC = () => {
  const S = useS();
  // cell width: 66 px a length, zooming out to 15 px on "Raising", back on s2
  const zIn = S.ease('12.32s', 30), zBack = S.ease('s2', 24);
  const cw = lerp(lerp(66, 15, zIn), 66, zBack);
  const nCells = Math.floor(1720 / cw);
  // the bound, the fence after it
  const b0 = lerp(10, 20, S.ease('16.32s', 14));
  const b1 = lerp(b0, 50, S.ease('19.28s', 16));
  const b2 = lerp(b1, 100, S.ease('21.44s', 18));
  const bound = lerp(b2, 10, S.ease('s2', 24));
  const fx = SX + (bound + 1) * cw;
  const fenceIn = S.ease('4.96s', 12);
  const beyond = S.lin('6.64s', 14);
  const terr = S.lin('12.32s', 16) * (1 - S.lin('s2', 16));
  const fxOn = S.on('12.32s') && !S.on('23.80s');
  const fxO = S.lin('12.32s', 16) * (1 - S.lin('23.20s', 18));
  const flow = Math.min(S.f, S.at('23.20s')) - S.at('12.32s');
  const labelStep = cw > 40 ? 1 : 10;
  // terrain shape, clipped to the fence
  const top = (u: number) => SY + SHH - SHH * hgt(u);
  const poly = (() => {
    const pts: string[] = [`${SX}px ${SY + SHH}px`];
    for (let u = 0; u <= bound + 1.001; u += Math.max(0.5, (bound + 1) / 40)) pts.push(`${SX + u * cw}px ${top(u)}px`);
    pts.push(`${fx}px ${top(bound + 1)}px`, `${fx}px ${SY + SHH}px`);
    return `polygon(${pts.join(', ')})`;
  })();
  // static contour lines (shown when the effect is off)
  const lines: number[] = [];
  for (let k = 1; k < 40; k++) { const h = k * 0.05; for (let u = 0; u < 112; u += 0.25) if (hgt(u) >= h) { lines.push(u); break; } }
  const chars = 'GET /index.html HTTP';
  const nChars = S.on('31.76s') ? Math.min(20, 10 + Math.floor((S.f - S.at('31.76s')) / 2)) : S.on('29.52s') ? Math.min(10, Math.floor((S.f - S.at('29.52s')) / 2) + 1) : 0;
  const spot = (u: number, t: string, at: string) => S.on(at) && !S.on('s2') ? (
    <div key={t} style={{position: 'absolute', left: SX + (u + 1) * cw - 160, width: 144, top: top(u + 1) - 20, textAlign: 'right', opacity: S.lin(at, 8, 10) * (1 - S.lin('s2', 10)), ...txt(26, 800, C.text, true), textShadow: '0 0 6px #000, 0 0 3px #000'}}>{t}</div>
  ) : null;
  return (
    <>
      <H color={C.green}>The guarantee, drawn to scale</H>
      {/* the surveyed strip */}
      <In at="1.44s" x={0} y={0} from="fade">
        <div style={{position: 'absolute', left: SX, top: SY, width: 1720, height: SHH, borderRadius: 8, overflow: 'hidden', background: rgba('#e9e1cc', 0.08 + 0.5 * beyond * (1 - terr * 0)), border: `2px solid ${rgba('#b8ab8a', 0.3 + 0.5 * beyond)}`, ...gridBg(cw, SHH, rgba('#b8ab8a', 0.35 * beyond))}} />
        <div style={{position: 'absolute', left: SX, top: SY, width: Math.min(11, nCells) * cw, height: SHH, overflow: 'hidden', opacity: 1 - terr}}>
          {Array.from({length: 11}, (_, i) => <div key={i} style={{position: 'absolute', left: i * cw + 3, top: 3, width: cw - 6, height: SHH - 6, borderRadius: 6, background: rgba(C.green, 0.3), border: `2px solid ${C.green}`}} />)}
        </div>
        {Array.from({length: nCells + 1}, (_, i) => i % labelStep === 0 && (i <= 10 || beyond > 0) ? (
          <div key={i} style={{position: 'absolute', left: SX + i * cw + cw / 2 - 30, width: 60, top: SY + SHH + 10, textAlign: 'center', ...txt(24, 600, i <= bound ? C.text : C.dim, true), opacity: i <= 10 ? 1 : 0.6 * beyond}}>{i}</div>
        ) : null)}
      </In>
      <In at="6.64s" x={SX + 11 * 66 + 30} y={SY + SHH / 2 - 22} out="12.32s" from="fade"><div style={{...txt(32, 700, '#4a4130'), fontStyle: 'italic'}}>unmapped: says nothing</div></In>
      {/* the terrain */}
      {terr > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, clipPath: poly, opacity: terr}}>
          <div style={{position: 'absolute', left: SX, top: SY, width: 1720, height: SHH, background: `linear-gradient(90deg, #2f4a3a, #5a6a3a 50%, #7a5a32)`}} />
          <svg style={{position: 'absolute', left: 0, top: 0}} width={1920} height={1080}>
            {lines.map((u, k) => <path key={k} d={`M${SX + u * cw},${SY + SHH} q${-6},${-SHH / 2} ${4},${-SHH}`} stroke={rgba('#f3efe6', 0.55)} strokeWidth={2} fill="none" />)}
          </svg>
          {fxOn ? SEGS.map((sg, i) => (
            <div key={i} style={{position: 'absolute', left: 0, top: 0, opacity: fxO}}>
              <Fx x={SX + sg.a * cw} y={SY} w={(sg.b - sg.a) * cw} h={SHH} effects={[liquidContours({firstColor: '#2f4a3a', secondColor: '#9fd8a8', spacing: sg.sp, scale: 260, complexity: 0.35, smoothness: 0.8, seed: 4 + i, offsetX: 13.4 + i * 7, offsetY: 0, phase: 3.23 + flow * 0.03})]}>
                <div style={{width: '100%', height: '100%', background: '#2f4a3a'}} />
              </Fx>
            </div>
          )) : null}
        </div>
      ) : null}
      {/* the fence */}
      {fenceIn > 0 ? (
        <div style={{position: 'absolute', left: fx - 4, top: SY - 40 - (1 - fenceIn) * 30, opacity: fenceIn}}>
          <div style={{width: 8, height: SHH + 70, background: C.gold, borderRadius: 3, boxShadow: `0 0 14px ${rgba(C.gold, 0.6)}`}} />
          {[0, 1, 2].map(k => <div key={k} style={{position: 'absolute', left: -14, top: 20 + k * 60, width: 36, height: 8, borderRadius: 3, background: C.gold}} />)}
          <div style={{position: 'absolute', left: -60, width: 128, top: -34, textAlign: 'center', ...txt(24, 800, C.gold, true)}}>{Math.round(bound)}</div>
        </div>
      ) : null}
      {S.on('10.80s') ? <div style={{position: 'absolute', left: SX, top: SY - 80, ...txt(36, 800, C.green), opacity: S.lin('10.80s', 10) * (1 - S.lin('12.32s', 10)) + S.lin('s2', 10)}}>bounded proof</div> : null}
      {S.on('12.32s') && !S.on('s2') ? <div style={{position: 'absolute', left: SX + 1720 - 300, width: 300, textAlign: 'right', top: SY - 80, ...txt(30, 700, C.text), opacity: S.lin('12.32s', 10, 10) * (1 - S.lin('s2', 10))}}>height = solver time</div> : null}
      {spot(20, '≈ 0.14 s', '16.32s')}{spot(50, '≈ 0.55 s', '19.28s')}{spot(100, '≈ 1.42 s', '21.44s')}
      <div style={{position: 'absolute', left: SX, top: SY + SHH + 50, ...txt(26, 600, C.dim)}}>buffer length</div>
      <Cap at="12.32s" out="s2" y={790} x={100} w={1000} s={30} left c={C.dim}>{'fixed loop · '}{mo('LIMIT')}{' = N · '}{mo('#[kani::unwind(N + 1)]')}</Cap>
      {/* the steep inset */}
      {S.on('26.40s') && !S.on('s2') ? (
        <div style={{position: 'absolute', left: 1360, top: 770, width: 460, height: 230, borderRadius: 12, background: C.panel, border: `2px solid ${C.line}`, opacity: S.lin('26.40s', 8) * (1 - S.lin('s2', 8))}}>
          <svg width={460} height={180}>
            {Array.from({length: 9}, (_, k) => <ellipse key={k} cx={300} cy={150} rx={250 - k * 26 - k * k * 1.5} ry={120 - k * 12 - k * k * 0.5} fill={k === 0 ? '#2f4a3a' : 'none'} stroke={rgba('#9fd8a8', 0.85)} strokeWidth={2} />)}
            {[1, 2, 3, 4, 5].map(k => <text key={k} x={40 + k * 52} y={182} fill={C.dim} fontSize={20} fontFamily="monospace" textAnchor="middle">{k}</text>)}
          </svg>
          <div style={{position: 'absolute', left: 16, bottom: 12, ...txt(24, 700, C.text)}}>other loops: expensive at 5 passes</div>
        </div>
      ) : null}
      {/* s2: a long input */}
      {nChars > 0 ? Array.from({length: nChars}, (_, k) => (
        <div key={k} style={{position: 'absolute', left: SX + (k + 1) * cw + 6, top: SY + SHH / 2 - 40, width: cw - 12, height: 80, borderRadius: 6, background: k < 10 ? rgba(C.violet, 0.3) : rgba(C.violet, 0.12), border: `2px solid ${k < 10 ? C.violet : rgba(C.violet, 0.6)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(28, 700, k < 10 ? C.text : '#3a3550', true)}}>{chars[k] === ' ' ? '␣' : chars[k]}</div>
      )) : null}
      <In at="31.76s" x={SX + 12 * 66 + 20} y={SY - 70} from="fade"><div style={{...txt(28, 700, C.violet)}}>a parser's input: 20 characters</div></In>
      <Illus x={1640} y={SY - 70} at="29.52s" />
      <Illus x={100} y={950} t="illustration · spot heights measured" at="12.32s" />
      <Cap at="36.36s" y={800} x={100} w={1720} s={38} c={C.gold}>where bounded proofs get hard</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S8-2 · The recipe
export const F27: React.FC = () => {
  const S = useS();
  const MX = 1060, MY = 250, MW = 760, MH = 500;
  const cx = 1330, cy = 500;
  const fr = lerp(200, 110, S.ease('15.04s', 20));
  const cairnR = S.on('15.04s') ? fr : lerp(lerp(60, 130, S.ease('9.68s', 12)), 200, S.ease('9.68s', 12, 18));
  const cairnC = S.on('11.68s') ? C.green : S.on('7.68s') ? C.red : C.gold;
  const legs = [
    {at: 's1', y: 330, t: 'bound the problem'},
    {at: 's2', y: 560, t: 'raise the unwind until the unwinding assertion passes'},
    {at: 's3', y: 800, t: 'shrink the problem, not the unwind'},
  ];
  const ghostRed = S.on('19.56s');
  return (
    <>
      <H color={C.gold}>The recipe</H>
      {/* the route card */}
      <In at={0} x={100} y={240} w={900} h={740} from="left">
        <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: '#efe6d0', border: '3px solid #b8ab8a'}} />
        <div style={{position: 'absolute', left: 110, top: 22, ...txt(24, 800, '#6b5a3a')}}>ROUTE CARD</div>
        <svg style={{position: 'absolute', left: 0, top: 0}} width={900} height={740}>
          <path d="M70,40 L60,70 L80,70 Z" fill="none" stroke="#b03a3a" strokeWidth={3} />
          {legs.map((l, i) => S.on(l.at) ? <line key={i} x1={70} y1={i ? legs[i - 1].y - 240 + 26 : 70} x2={70} y2={lerp(i ? legs[i - 1].y - 240 + 26 : 70, l.y - 240 - 26, S.ease(l.at, 14))} stroke="#b03a3a" strokeWidth={3} strokeDasharray="4 8" /> : null)}
        </svg>
        {legs.map((l, i) => S.on(l.at) ? (
          <div key={i} style={{position: 'absolute', left: 44, top: l.y - 240 - 26, opacity: S.lin(l.at, 10, 6)}}>
            <div style={{width: 52, height: 52, borderRadius: 99, border: '3px solid #b03a3a', display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(28, 800, '#b03a3a')}}>{i + 1}</div>
            <div style={{position: 'absolute', left: 80, top: 6, width: 740, ...txt(32, 700, '#23262d'), whiteSpace: 'normal'}}>{l.t}</div>
          </div>
        ) : null)}
      </In>
      {S.on('4.56s') ? <CodeCard x={180} y={390} w={560} s={26} at="4.56s" lines={[{t: 'const LIMIT: usize = 10;', m: 'h'}]} hl={[{at: '4.56s', a: 1, b: 1, c: C.gold}]} /> : null}
      {/* the map */}
      <In at="s1" x={MX} y={MY} w={MW} h={MH} from="fade">
        <div style={{position: 'absolute', inset: 0, borderRadius: 12, background: '#e9e1cc', border: '2px solid #b8ab8a', ...gridBg(MW / 12, MH / 8, 'rgba(120,100,60,0.22)')}} />
      </In>
      {S.on('4.56s') ? <div style={{position: 'absolute', left: cx - fr, top: cy - fr, width: fr * 2, height: fr * 2, boxSizing: 'border-box', border: `5px solid ${C.gold}`, background: rgba(C.gold, 0.12), opacity: S.lin('4.56s', 10)}}>
        <div style={{position: 'absolute', left: 8, top: 6, ...txt(24, 800, '#7a5a10', true)}}>LIMIT</div>
      </div> : null}
      {S.on('7.68s') ? <Cairn x={cx + cairnR} y={cy + 30} c={cairnC} s={1.1} b={S.ease('7.68s', 14)} /> : null}
      {S.on('7.68s') ? <div style={{position: 'absolute', left: cx + cairnR - 50, width: 100, top: cy + 40, textAlign: 'center', ...txt(24, 800, cairnC === C.gold ? '#7a5a10' : cairnC === C.red ? '#a02a2a' : '#1d7a4a', true)}}>unwind</div> : null}
      {S.on('14.48s') ? <div style={{position: 'absolute', left: MX + MW - 190, top: MY + 16, padding: '4px 16px', borderRadius: 999, background: S.on('15.60s') ? rgba(C.green, 0.25) : rgba(C.red, 0.2), border: `2px solid ${S.on('15.60s') ? '#1d7a4a' : '#a02a2a'}`, ...txt(28, 800, S.on('15.60s') ? '#1d7a4a' : '#a02a2a'), opacity: S.lin('14.48s', 8)}}>{S.on('15.60s') ? '⏱ quick' : '⏱ slow'}</div> : null}
      {S.on('21.40s') ? <div style={{position: 'absolute', left: cx + fr + 40, top: cy - 20, ...txt(28, 800, '#1d7a4a'), opacity: S.lin('21.40s', 8)}}>Kani tells you</div> : null}
      {S.on('23.76s') ? <div style={{position: 'absolute', left: cx - fr, top: cy - fr - 44, ...txt(28, 800, '#7a5a10'), opacity: S.lin('23.76s', 8)}}>you choose</div> : null}
      {/* the other choice, ghosted */}
      {S.on('17.84s') ? (
        <div style={{position: 'absolute', left: MX, top: 780, width: MW, height: 200, borderRadius: 12, border: `2px dashed ${C.dim}`, opacity: S.lin('17.84s', 10)}}>
          <div style={{position: 'absolute', left: 20, top: 14, width: 260, ...txt(26, 700, C.dim), whiteSpace: 'normal'}}>or: keep the problem, lower the unwind</div>
          <div style={{position: 'absolute', left: 330, top: 20, width: 160, height: 160, border: `4px dashed ${rgba(C.gold, 0.5)}`}} />
          <Cairn x={330 + lerp(160, 70, S.ease('17.84s', 16, 8))} y={130} c={ghostRed ? C.red : C.dim} s={0.9} />
          {ghostRed ? <div style={{position: 'absolute', left: 530, top: 84, ...txt(26, 800, C.red), opacity: S.lin('19.56s', 8)}}>fails again</div> : null}
          {ghostRed ? <svg style={{position: 'absolute', left: 0, top: 0}} width={MW} height={200}><line x1={10} y1={190} x2={lerp(10, MW - 10, S.ease('19.56s', 12, 6))} y2={lerp(190, 10, S.ease('19.56s', 12, 6))} stroke={C.red} strokeWidth={5} /></svg> : null}
        </div>
      ) : null}
      <Illus x={MX + 20} y={MY + MH - 46} at="s1" />
    </>
  );
};
