// "A new type, or a new name", continued: aliases.
import React from 'react';
import {contourLines} from '@remotion/effects/contour-lines';
import {colorCorrection} from '@remotion/effects/color-correction';
import {C, FONT, Svg, H, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, rustGeom} from '../rustkit';
import {R} from '../palette';
import {Fx, Illus, Lab, Tick, Question, useGapDim} from '../motifs';
import {Ring} from '../kit';
import {RollSide, ClothRun, Counter, PAPER, INK, INK2, BRASS, BRASS_D, MMC, CLOTH, mono, lerp, smooth, path, mix, dk, lt, wob, Pr, Tx, useUid} from '../world';
import {KM, KM_OUT, MILES, MILES_OUT, LONG_LET, LONG_TAKES, LONG_RET, THUNK_ALIAS, THUNK_LET, THUNK_TAKES, THUNK_RET, THUNK_OUT, WRITE_LONG, WRITE_SHORT, IO_ALIAS, IO_USE, IO_OUT} from '../code';

// ------------------------------------------------------------------ S0103 Another name for the same type
/** A small paper ticket pinned to the roll: a brass pin at its top centre. */
const PinTag: React.FC<{x: number; y: number; t: string; w?: number; c?: string; o?: number; rot?: number}> = ({x, y, t, w = 230, c = C.teal, o = 1, rot = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${rot})`} opacity={o}>
    <rect x={-w / 2 + 5} y={6} width={w} height={64} rx={6} fill="#000" opacity={0.3} />
    <rect x={-w / 2} y={0} width={w} height={64} rx={6} fill={PAPER} stroke={dk(PAPER, 0.3)} strokeWidth={2} />
    <rect x={-w / 2} y={0} width={10} height={64} rx={3} fill={c} />
    <Tx x={6} y={44} s={32} m c={dk(c, 0.45)} w={700}>{t}</Tx>
    <circle cx={0} cy={0} r={9} fill={BRASS} stroke={BRASS_D} strokeWidth={2} />
  </g>
);
const U = 60;            // px per unit of cloth
export const S0103: React.FC = () => {
  const S = useS();
  const RX0 = 1440, RX1 = 1820, RCY = 650, RR = 90, TOP = 742;
  const roll = S.sp('alias', 0, {damping: 16});
  const km = S.on('km') ? S.sp('km', 4, {damping: 11, stiffness: 120}) : 0;
  const glint = interpolate(S.f, [S.at('second'), S.at('second', 6), S.at('second', 24)], [0, 1, 0], CL);
  const ghost = S.on('not') ? S.ease('not', 12) * (1 - 0.6 * S.lin('not', 14, 40)) : 0;
  // two lengths of 5 drawn off the same roll, then laid end to end
  const a = S.on('five') ? smooth(S.lin('five', 22)) : 0;
  const aSlide = S.on('five', 24) ? smooth(S.lin('five', 18, 24)) : 0;
  const b = S.on('five', 30) ? smooth(S.lin('five', 22, 30)) : 0;
  const tenP = S.on('ten') ? S.ease('ten', 16) : 0;
  const aX1 = lerp(RX0, RX0 - 5 * U, aSlide), aX0 = aX1 - 5 * U * a;
  const bX0 = RX0 - 5 * U * b;
  const swap = S.on('either') ? smooth(S.lin('either', 20)) : 0;
  const y1 = lerp(RCY - 62, RCY + 8, swap), y2 = lerp(RCY + 8, RCY - 62, swap);
  return (<>
    <H at="alias" color={C.teal}>Another name for the same type</H>
    <RustCard code={KM} x={100} y={262} s={28} at="km" hl={[{line: 0, at: 'km', out: 'five', color: C.teal}, {line: 2, at: 'five', d: 0, out: 'ten', color: C.gold}, {line: 3, at: 'five', d: 30, out: 'ten', color: C.gold}, {line: 5, at: 'ten', color: C.green}]} />
    {S.on('ten') ? <TerminalCard x={100} y={620} lines={[{t: KM_OUT, at: 'ten', d: 6}]} at="ten" cmdAt={S.at('ten', -30)} /> : null}
    <div style={{position: 'absolute', inset: 0, opacity: Math.min(1, roll * 1.4), transform: `translateY(${(1 - roll) * 40}px)`}}>
      <Svg>
        <Counter x0={760} x1={1860} y={TOP} depth={110} apron={90} />
        {/* a ghost second roll, struck out: there is no second bolt */}
        {ghost > 0 ? <g opacity={ghost}>
          <rect x={RX0} y={RCY - 330} width={RX1 - RX0} height={2 * RR - 20} rx={60} fill="none" stroke={C.dim} strokeWidth={4} strokeDasharray="14 10" />
          <Tx x={(RX0 + RX1) / 2} y={RCY - 230} s={28} c={C.dim} w={700}>a second type?</Tx>
          <path d={`M${RX0 + 20},${RX0 - RX0 + RCY - 320} L${RX1 - 20},${RCY - 170}`} stroke={C.red} strokeWidth={6} strokeLinecap="round" />
          <path d={`M${RX1 - 20},${RCY - 320} L${RX0 + 20},${RCY - 170}`} stroke={C.red} strokeWidth={6} strokeLinecap="round" />
        </g> : null}
        {/* lengths of cloth on the counter, measured */}
        <ClothRun x0={aX0} x1={aX1} y={TOP + 20} h={56} c={CLOTH[4]} />
        <ClothRun x0={bX0} x1={RX0} y={TOP + 20} h={56} c={CLOTH[4]} />
        {aSlide > 0.98 ? <line x1={RX0 - 5 * U} y1={TOP + 18} x2={RX0 - 5 * U} y2={TOP + 78} stroke="#f3e6c8" strokeWidth={3} strokeDasharray="6 5" /> : null}
        <RollSide x0={RX0} x1={RX1} cy={RCY} r={RR} c={CLOTH[4]} />
        {/* the rule: 0 to 10 */}
        {tenP > 0 ? <g opacity={tenP}>
          <rect x={RX0 - 10 * U - 12} y={TOP + 112} width={10 * U + 24} height={40} rx={4} fill={BRASS} stroke={BRASS_D} strokeWidth={2} />
          {Array.from({length: 11}, (_, i) => <line key={i} x1={RX0 - 10 * U + i * U} y1={TOP + 112} x2={RX0 - 10 * U + i * U} y2={TOP + 112 + (i % 5 ? 12 : 22)} stroke="#4a3612" strokeWidth={3} />)}
          {[0, 5, 10].map(v => <Tx key={v} x={RX0 - 10 * U + v * U} y={TOP + 150} s={22} m c="#4a3612">{String(v)}</Tx>)}
        </g> : null}
        {/* the two tickets on the same roll */}
        <PinTag x={RX0 + 170} y={y1} t="i32" w={250} />
        {km > 0 ? <PinTag x={RX0 + 170} y={lerp(RCY - 260, y2, km)} rot={wob(S.f, S.at('km', 14), 9, 0.5, 0.12)} t="Kilometers" w={250} o={Math.min(1, km * 2)} /> : null}
        {glint > 0 ? <g opacity={glint}><circle cx={RX0 + 170} cy={y1} r={20} fill="none" stroke="#fff3c4" strokeWidth={4} /><circle cx={RX0 + 170} cy={y2} r={20} fill="none" stroke="#fff3c4" strokeWidth={4} /></g> : null}
      </Svg>
      {a > 0.6 ? <Lab x={aX0} y={TOP - 48} w={5 * U} center s={24} c={C.teal} o={smooth((a - 0.6) / 0.4)}><span style={{fontFamily: mono}}>x: i32</span> · 5</Lab> : null}
      {b > 0.6 ? <Lab x={bX0} y={TOP - 48} w={5 * U} center s={24} c={C.teal} o={smooth((b - 0.6) / 0.4)}><span style={{fontFamily: mono}}>y: Kilometers</span> · 5</Lab> : null}
      {tenP > 0 ? <Lab x={RX0 - 10 * U} y={TOP + 166} w={10 * U} center s={34} c={C.green} o={tenP}>10</Lab> : null}
      <Lab x={RX0} y={RCY + RR + 18} w={RX1 - RX0} center s={24} c={C.dim} o={roll}>one roll of cloth</Lab>
    </div>
  </>);
};

// ------------------------------------------------------------------ S0104 Miles for kilometres (pause)
const MAP_X = 760, MAP_Y = 200, MAP_W = 600, MAP_H = 460;
const SUM = {x: MAP_X + 438, y: MAP_Y + 262};      // the summit of this contour field (seed 7)
/** A survey flag on a pole: pennant to the right (or left), label on the pennant. */
export const Flag: React.FC<{x: number; y: number; top: [number, number]; t: string; c: string; left?: boolean; p?: number}> = ({x, y, top, t, c, left, p = 1}) => {
  if (p <= 0) return null;
  const [tx, ty] = top;
  const ex = lerp(x, tx, p), ey = lerp(y + 40, ty, p);
  const w = t.length * 17 + 40;
  return (
    <g>
      <ellipse cx={x} cy={y + 3} rx={16} ry={5} fill="#000" opacity={0.35 * p} />
      <line x1={x} y1={y} x2={ex} y2={ey} stroke="#5a3d25" strokeWidth={7} strokeLinecap="round" />
      <line x1={x} y1={y} x2={ex} y2={ey} stroke="#a07a52" strokeWidth={2.5} strokeLinecap="round" />
      {p > 0.85 ? <g transform={`translate(${ex},${ey + 4})`} opacity={(p - 0.85) / 0.15}>
        <path d={left ? `M0,0 L${-w},4 L${-w + 18},24 L${-w},44 L0,46 Z` : `M0,0 L${w},4 L${w - 18},24 L${w},44 L0,46 Z`} fill={c} stroke={dk(c, 0.4)} strokeWidth={2} />
        <Tx x={left ? -w / 2 - 6 : w / 2 - 6} y={32} s={26} m c={dk(c, 0.75)} w={800}>{t}</Tx>
      </g> : null}
    </g>
  );
};
export const S0104: React.FC = () => {
  const S = useS();
  const dim = useGapDim();
  const map = S.ease('fn', 16);
  const plant = (k: number) => S.on('both', k * 8) ? S.sp('both', k * 8, {damping: 12, stiffness: 160}) : 0;
  const sk = S.on('apart') ? S.lin('apart', 34) : 0;
  const skF = S.on('apart', 30) ? S.sp('apart', 30, {damping: 12, stiffness: 160}) : 0;
  const hx = 1665, hy = 480;
  const rings = [118, 92, 68, 46, 26];
  return (<>
    <div style={{opacity: dim}}><H at="fn" color={C.teal}>Miles for kilometres</H></div>
    <RustCard code={MILES} x={100} y={262} s={24} at="fn" hl={[{line: 3, at: 'fn', out: 'miles', color: C.teal}, {line: 1, at: 'miles', out: 'pass', color: C.teal}, {line: 8, at: 'pass', out: 'yes', color: C.gold}, {line: 9, at: 'pass', out: 'yes', color: C.gold}]} />
    <Illus x={100} y={222} t="for example" o={S.ease('fn', 10) * dim} />
    <div style={{position: 'absolute', inset: 0, opacity: map * dim}}>
      {/* the survey sheet */}
      <div style={{position: 'absolute', left: MAP_X - 16, top: MAP_Y - 16, width: MAP_W + 32, height: MAP_H + 32, background: '#e6d5b0', borderRadius: 6, boxShadow: '0 20px 40px rgba(0,0,0,0.5)'}} />
      <Fx x={MAP_X} y={MAP_Y} w={MAP_W} h={MAP_H} effects={[contourLines({lineColor: '#6b5233', lineWidth: 2.2, spacing: 20, scale: 380, complexity: 0.35, smoothness: 0.7, seed: 7, maskToSourceAlpha: true})]}>
        <div style={{position: 'absolute', inset: 0, background: '#efe2c4'}} />
      </Fx>
      <Lab x={MAP_X} y={MAP_Y + MAP_H + 24} w={MAP_W} center s={22} c={C.dim}>survey of one hill · illustration</Lab>
      <Svg>
        <Flag x={SUM.x} y={SUM.y} top={[SUM.x - 60, SUM.y - 150]} t="i32" c="#7fd3c7" left p={plant(0)} />
        <Flag x={SUM.x} y={SUM.y} top={[SUM.x - 24, SUM.y - 240]} t="Kilometers" c={C.teal} left p={plant(1)} />
        <Flag x={SUM.x} y={SUM.y} top={[SUM.x + 26, SUM.y - 196]} t="Miles" c="#3f9e92" p={plant(2)} />
        {S.on('both') ? <circle cx={SUM.x} cy={SUM.y} r={7} fill="#5a3d25" /> : null}
      </Svg>
      {/* a second hill, sketched on its own sheet */}
      {sk > 0 ? <div style={{position: 'absolute', left: 1440, top: 250, width: 380, height: 400, background: '#efe6d2', borderRadius: 6, transform: `rotate(2deg)`, boxShadow: '0 16px 30px rgba(0,0,0,0.45)', opacity: Math.min(1, sk * 4)}} /> : null}
      {sk > 0 ? <Svg>
        {rings.map((r, i) => { const L = 2 * Math.PI * r * 1.1, q = Math.min(1, Math.max(0, sk * 5 - i)); return (
          <ellipse key={i} cx={hx + i * 2} cy={hy + i * 3} rx={r * 1.15} ry={r} fill="none" stroke="#6b6a78" strokeWidth={2.4} strokeDasharray={`${L} ${L}`} strokeDashoffset={L * (1 - q)} transform={`rotate(${-8 + i * 3} ${hx} ${hy})`} />); })}
        <Flag x={hx + 8} y={hy + 12} top={[hx + 8, hy - 150]} t="Millimeters" c={MMC} left p={skF} />
      </Svg> : null}
    </div>
    <Question at="q" y={790} x={140} w={1300}>Kilometers and Miles are both aliases of i32. Pass a Miles to drive, which takes Kilometers. Does it compile?</Question>
    <Ring x={1660} y={860} />
    {S.on('yes') ? <TerminalCard x={100} y={730} lines={[{t: MILES_OUT, at: 'yes', d: 4}]} at="yes" cmdAt={S.at('yes', -40)} /> : null}
    {S.on('yes', 10) ? <Tick x={400} y={796} at="yes" d={10} s={44} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0105 A name for a long type
const LONG = "Box<dyn Fn() + Send + 'static>";
const LS = 28, LCW = LS * 0.6, LLH = LS * 1.5;
export const S0105: React.FC = () => {
  const S = useS();
  const longs = [LONG_LET, LONG_TAKES, LONG_RET], shorts = [THUNK_LET, THUNK_TAKES, THUNK_RET];
  const parts = longs.map((l, i) => { const k = l.indexOf(LONG); const p = [l.slice(0, k), l.slice(k + LONG.length)]; if (p[0] + 'Thunk' + p[1] !== shorts[i]) throw new Error('S0105: line ' + i); return p; });
  const col = (i: number) => S.on('reads', i * 9) ? smooth(S.lin('reads', 16, i * 9)) : 0;
  const lift = S.on('reads') ? smooth(S.lin('reads', 34, 4)) : 0;
  const cardW = 66 * LCW + 72, cardH = 3 * LLH * 1.35 + 44;
  const mark = S.on('long') ? S.ease('long', 10) : 0;
  const wrong = S.on('wrong') ? 0.5 + 0.5 * Math.sin((S.f - S.at('wrong')) / 4) : 0;
  return (<>
    <H at="good" color={C.teal}>A name for a long type</H>
    {S.on('name') ? <RustCard code={THUNK_ALIAS} x={100} y={262} s={28} at="name" type="name" typeDur={30} border={C.teal} /> : null}
    {S.on('word') ? <Lab x={960} y={278} s={30} c={C.dim} o={S.ease('word', 12)} wt={600}>thunk: code stored to run later</Lab> : null}
    <div style={{position: 'absolute', left: 0, top: 0, opacity: S.ease('good', 12), transform: `translateY(${(1 - S.ease('good', 12)) * 30}px)`}}>
      <Fx x={90} y={420} w={cardW + 20} h={cardH + 20} effects={[colorCorrection({exposure: lerp(-1.1, 0, lift), contrast: lerp(0.5, 1, lift), saturation: lerp(0.12, 1, lift)})]}>
        <div style={{position: 'absolute', left: 10, top: 10, width: cardW, height: cardH, borderRadius: 18, background: R.code, border: `2px solid ${rgba(C.violet, 0.45)}`, borderTop: `5px solid ${C.violet}`}} />
        {parts.map(([a, b], i) => {
          const c = col(i), y = 10 + 22 + i * LLH * 1.35;
          const wLong = LONG.length * LCW, wShort = 5 * LCW, w = lerp(wLong, wShort, c);
          return (
            <div key={i} style={{position: 'absolute', left: 10 + 32, top: y, height: LLH, lineHeight: `${LLH}px`, fontFamily: mono, fontSize: LS, whiteSpace: 'pre', color: R.ident, display: 'flex'}}>
              <span><Pr t={a} /></span>
              <span style={{position: 'relative', display: 'inline-block', width: w, height: LLH, overflow: 'hidden'}}>
                <span style={{position: 'absolute', left: 0, top: 0, opacity: 1 - c}}><Pr t={LONG} /></span>
                <span style={{position: 'absolute', left: 0, top: 0, opacity: c, color: C.teal}}>Thunk</span>
                {mark > 0 && c < 1 ? <span style={{position: 'absolute', inset: '4px 0', border: `3px solid ${mix(C.gold, C.red, wrong * 0.7)}`, borderRadius: 6, opacity: mark * (1 - c)}} /> : null}
              </span>
              <span><Pr t={b} /></span>
            </div>
          );
        })}
      </Fx>
    </div>
    {S.on('reads', 40) ? <TerminalCard x={100} y={720} lines={THUNK_OUT.split('\n')} at="reads" d={40} cmdAt={S.at('reads', 40)} /> : null}
    {S.on('reads', 40) ? <Illus x={100} y={680} t="for example" o={S.ease('reads', 10, 40)} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0106 One error type, filled in
export const S0106: React.FC = () => {
  const S = useS();
  const WS = 26, WCW = WS * 0.6, WLH = WS * 1.5;
  const longL = WRITE_LONG.split('\n'), shortL = WRITE_SHORT.split('\n');
  const seg = ', Error';
  const rows = longL.map((l, i) => { if (!l) return null; const k = l.indexOf(seg); const p = [l.slice(0, k), l.slice(k + seg.length)]; if (p[0] + p[1] !== shortL[i]) throw new Error('S0106: row ' + i); return p; });
  const WX = 100, WY = 420;
  const close = S.on('fill', 24) ? smooth(S.lin('fill', 16, 24)) : 0;
  const lift = S.on('fill', 8) ? smooth(S.lin('fill', 24, 8)) : 0;
  const errHl = S.on('err') ? S.ease('err', 10) : 0;
  const ag = rustGeom(100, 262, 26);
  const aErr = IO_ALIAS.indexOf('Error');
  const ug = rustGeom(100, 720, 26);
  const slide = S.on('still') ? smooth(S.lin('still', 24, 4)) : 0;
  const fits = S.on('still', 28);
  const cardW = 66 * WCW + 72, cardH = 5 * WLH + 44;
  return (<>
    <H at="std" color={C.teal}>One error type, filled in</H>
    {S.on('fill') ? <RustCard code={IO_ALIAS} x={100} y={262} s={26} at="fill" border={C.teal} hl={[{line: 0, at: 'fill', d: 30, out: 'write', from: aErr - 9, to: aErr + 5, color: C.orange}]} /> : null}
    <Lab x={100} y={WY - 40} s={24} c={C.dim} o={S.ease('many', 10)}>trait Write: four of its methods, with and without the alias · for example</Lab>
    <div style={{position: 'absolute', left: WX, top: WY, width: cardW, height: cardH, borderRadius: 18, background: R.code, border: `2px solid ${rgba(C.violet, 0.45)}`, borderTop: `5px solid ${C.violet}`, opacity: S.ease('many', 12), boxShadow: '0 18px 44px rgba(0,0,0,0.45)'}}>
      {rows.map((r, i) => {
        if (!r) return null;
        const segW = seg.length * WCW * (1 - close);
        return (
          <div key={i} style={{position: 'absolute', left: 32, top: 22 + i * WLH, height: WLH, lineHeight: `${WLH}px`, fontFamily: mono, fontSize: WS, whiteSpace: 'pre', color: R.ident, display: 'flex'}}>
            <span><Pr t={r[0]} /></span>
            <span style={{position: 'relative', display: 'inline-block', width: segW, height: WLH, overflow: 'hidden'}}>
              <span style={{position: 'absolute', left: 0, top: 0, opacity: 1 - lift}}><Pr t={seg} /></span>
              {errHl > 0 && lift < 1 ? <span style={{position: 'absolute', inset: '4px 0', background: rgba(C.orange, 0.22 * errHl), border: `2px solid ${rgba(C.orange, errHl)}`, borderRadius: 5}} /> : null}
            </span>
            <span><Pr t={r[1]} /></span>
          </div>
        );
      })}
    </div>
    {/* the four Errors lift together into the alias */}
    {lift > 0 && lift < 1 ? rows.map((r, i) => {
      if (!r) return null;
      const sx = WX + 32 + (r[0].length + 2) * WCW, sy = WY + 22 + i * WLH;
      const tx = ag.colX(aErr), ty = ag.lineTop(0);
      const x = lerp(sx, tx, lift), y = lerp(sy, ty, lift) - Math.sin(lift * Math.PI) * 60;
      return <div key={i} style={{position: 'absolute', left: x, top: y, height: WLH, lineHeight: `${WLH}px`, fontFamily: mono, fontSize: WS, color: C.teal, opacity: lift < 0.85 ? 1 : (1 - lift) / 0.15, textShadow: `0 0 12px ${rgba(C.orange, 0.8)}`}}>Error</div>;
    }) : null}
    {S.on('write') ? <RustCard code={IO_USE} x={100} y={720} s={26} at="write" hl={[{line: 1, at: 'still', from: 10, to: 31, color: C.teal}]} /> : null}
    {S.on('write') ? <Illus x={100} y={680} t="for example" o={S.ease('write', 10)} /> : null}
    {S.on('still') ? <div style={{position: 'absolute', left: lerp(ug.colX(4), ug.colX(34), slide) - 5, top: lerp(ug.lineTop(0), ug.lineTop(1), slide) - Math.sin(slide * Math.PI) * 30, width: ug.cw + 10, height: ug.lh, borderRadius: 6, border: `3px solid ${C.gold}`, background: rgba(C.gold, 0.12), opacity: S.ease('still', 8)}} /> : null}
    {fits ? <Tick x={ug.colX(37) + 20} y={ug.lineTop(1)} at="still" d={28} s={40} /> : null}
    {S.on('same') ? <TerminalCard x={1060} y={720} lines={IO_OUT.split('\n')} at="same" cmdAt={S.at('same', -10)} /> : null}
  </>);
};
