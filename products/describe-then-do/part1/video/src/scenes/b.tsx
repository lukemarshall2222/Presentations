// Running a program: lean --run, a type with no arrow, a description that isn't a deed.
import React from 'react';
import {scanlines} from '@remotion/effects/scanlines';
import {C, FONT, H, Svg, useS, rgba, interpolate, CL} from '../kit';
import {LeanCard, Info, paintLean, leanGeom} from '../lean';
import {Term, termG} from '../term';
import {Fx, Illus, Lab} from '../motifs';
import {lerp, smooth, cl01, mono, mix, Tx} from '../world';
import {useFontsReady} from '../gallery';
import {Letters3D} from '../letters3d';
import {HELLO, HELLO_CMD, HELLO_OUT, SUCC_TYPE, MAIN_TYPE, CHECK_UNIT, UNIT_TYPE, CHECK_MAIN, CHECK_PRINTLN, PRINTLN_TYPE, CHECK_PRINTLN_HELLO, PRINTLN_HELLO_TYPE} from '../code';

// ------------------------------------------------------------------ S0201 lean --run
const HC = {x: 110, y: 330, w: 1060, s: 34};
const T1 = {x: 900, y: 580, s: 34};
export const S0201: React.FC = () => {
  const S = useS();
  const g = leanGeom(HC.x, HC.y, HC.s, true);
  const lines = [{t: HELLO_CMD, k: 'cmd' as const, at: 'run', d: 10}, {t: HELLO_OUT, at: 'prints'}];
  const tg = termG({...T1, lines, exit: 0});
  const sweep = S.on('prints') ? interpolate(S.f, [S.at('prints'), S.at('prints', 34)], [0, 1], CL) : 0;
  const lineP = S.on('finds') ? S.ease('finds', 18, 6) : 0;
  // from the end of the typed command to `main` in the file
  const ax = T1.x - 16, ay = tg.lineY(0);
  const bx = g.col(6), by = g.under(1) + 8;
  return (<>
    <H at="simple">Running a program</H>
    {S.on('simple') ? <Lab x={110} y={250} s={30} c={C.dim} wt={500} o={S.ease('simple', 14, 6)}>from the command line</Lab> : null}
    <LeanCard x={HC.x} y={HC.y} w={HC.w} s={HC.s} at="file" title="Hello.lean" lines={[HELLO]} marks={[{at: 'finds', line: 1, a: 4, b: 8, c: C.blue}]} />
    {S.on('finds') ? <div style={{position: 'absolute', left: g.col(4) - 4, top: g.line(1) + 4, width: 4 * g.cw + 8, height: g.lh - 8, borderRadius: 8, background: rgba(C.blue, 0.22 * S.ease('finds', 10)), border: `2px solid ${rgba(C.blue, 0.8 * S.ease('finds', 10))}`}} /> : null}
    {sweep < 1 || !S.on('prints') ? <Term x={T1.x} y={T1.y} s={T1.s} at="run" lines={lines} exit={0} /> : null}
    {S.on('prints') ? (
      <>
        {/* the terminal again, inside the effect wrapper: one scanline band passes down it as the line arrives */}
        <Fx x={T1.x} y={T1.y} w={tg.w} h={tg.h} effects={[scanlines({amount: 0.55 * (1 - sweep * 0.0), spacing: 5, thickness: 2, offset: (S.f - S.at('prints')) * 1.5})]}
          style={sweep < 1 ? {clipPath: `inset(${Math.max(0, sweep * 130 - 40)}% 0 ${Math.max(0, 100 - sweep * 130)}% 0)`} : {opacity: 1, clipPath: 'inset(100% 0 0 0)'}}>
          <Term x={0} y={0} s={T1.s} at="run" lines={lines} exit={0} />
        </Fx>
        {sweep >= 1 ? <Term x={T1.x} y={T1.y} s={T1.s} at="run" lines={lines} exit={0} /> : null}
        {sweep > 0 && sweep < 1 ? <div style={{position: 'absolute', left: T1.x, top: T1.y + tg.h * cl01(sweep * 1.3 - 0.2), width: tg.w, height: 3, background: rgba(C.text, 0.35 * Math.sin(Math.PI * sweep))}} /> : null}
      </>
    ) : null}
    {lineP > 0 ? <Svg><path d={`M${ax},${ay} C${ax - 260},${ay} ${bx},${by + 200} ${bx},${by}`} fill="none" stroke={C.blue} strokeWidth={3.5} strokeDasharray="1400" strokeDashoffset={1400 * (1 - lineP)} />
      {lineP > 0.95 ? <circle cx={bx} cy={by} r={6} fill={C.blue} /> : null}</Svg> : null}
    {S.on('prints', 20) ? <Lab x={T1.x} y={T1.y + tg.h + 16} s={24} c={C.dim} wt={600} o={S.ease('prints', 12, 20)}>a real screen, outside Lean</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0202 No arrow
const Coin: React.FC<{x: number; y: number; r?: number; face: string; c?: string; sy?: number; o?: number}> = ({x, y, r = 62, face, c = C.gold, sy = 1, o = 1}) => {
  const ry = r * Math.max(0.06, Math.abs(sy));
  const back = sy < 0;
  const rim = mix(c, '#000000', 0.45);
  return (
    <g opacity={o}>
      <ellipse cx={x + 6} cy={y + r * 0.18 + 10} rx={r} ry={ry * 0.25 + 4} fill="#000" opacity={0.25} />
      <ellipse cx={x} cy={y + 7} rx={r} ry={ry} fill={rim} />
      <ellipse cx={x} cy={y} rx={r} ry={ry} fill={mix(c, back ? '#000000' : '#ffffff', back ? 0.18 : 0.05)} stroke={mix(c, '#000000', 0.25)} strokeWidth={4} />
      <ellipse cx={x} cy={y} rx={r * 0.8} ry={ry * 0.8} fill="none" stroke={mix(c, '#000000', 0.3)} strokeWidth={2.5} />
      <ellipse cx={x - r * 0.3} cy={y - ry * 0.35} rx={r * 0.35} ry={ry * 0.18} fill="#ffffff" opacity={0.25} />
      {Math.abs(sy) > 0.35 ? <g transform={`translate(${x},${y}) scale(1,${Math.abs(sy)})`}><text x={0} y={face === '()' ? 14 : 11} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={face === '()' ? 44 : 30} fill="#3a2a08">{face}</text></g> : null}
    </g>
  );
};
/** One toss: from a launch point up and down to a landing spot, spinning; returns the coin's state at frame t (0..1). */
const toss = (t: number, x0: number, x1: number, y: number, turns: number, endBack: boolean) => {
  const p = cl01(t);
  const x = lerp(x0, x1, p), yy = y - Math.sin(Math.PI * p) * 220;
  const ang = (turns + (endBack ? 0.5 : 0)) * 2 * Math.PI * smooth(p);
  return {x, y: yy, sy: Math.cos(ang)};
};
export const S0202: React.FC = () => {
  const S = useS();
  const fs = 44, cw = fs * 0.6;
  const RX = 160, R1 = 330, R2 = 430;
  // scanning bars
  const scan = S.on('noarrow') ? S.lin('noarrow', 40) : 0;
  const arrowCol = SUCC_TYPE.indexOf('→');
  const bar1 = Math.min(scan * 30, arrowCol + 0.5), bar2 = scan * (MAIN_TYPE.length + 3);
  const found = scan * 30 >= arrowCol + 0.5;
  const coinY = 870;
  const B = {x0: 560, l: [300, 520]}, U = {x0: 1440, l: [1180, 1400]};
  const tb = (k: number) => (S.f - S.at('bool', k * 34)) / 30;
  const tu = (k: number) => (S.f - S.at('none', k * 34)) / 30;
  return (<>
    <H at="look">No arrow</H>
    {/* two types, one above the other */}
    <div style={{position: 'absolute', left: RX - 30, top: R1 - 64, width: 980, height: 240, borderRadius: 14, background: rgba(C.teal, 0.06), border: `2px solid ${rgba(C.teal, 0.6)}`}} />
    <Lab x={RX - 6} y={R1 - 56} s={24} c={C.teal}>Lean says</Lab>
    <div style={{position: 'absolute', left: RX, top: R1 - fs * 0.2, fontFamily: mono, fontSize: fs, whiteSpace: 'pre', opacity: 0.85}}>{paintLean(SUCC_TYPE, 's')}</div>
    {S.on('look') ? <div style={{position: 'absolute', left: RX, top: R2 - fs * 0.2, fontFamily: mono, fontSize: fs, whiteSpace: 'pre', opacity: S.ease('look', 12)}}>{paintLean(MAIN_TYPE, 'm')}</div> : null}
    <Svg>
      {found ? <rect x={RX + arrowCol * cw - 4} y={R1 - 6} width={cw + 8} height={fs + 12} rx={8} fill={rgba(C.blue, 0.28)} stroke={C.blue} strokeWidth={2.5} /> : null}
      {scan > 0 ? <rect x={RX + bar1 * cw - 2} y={R1 - 10} width={4} height={fs + 20} fill={C.blue} opacity={found ? 0.6 : 1} /> : null}
      {scan > 0 && scan < 1 ? <rect x={RX + bar2 * cw - 2} y={R2 - 10} width={4} height={fs + 20} fill={C.slate} /> : null}
      {scan >= 1 ? <Tx x={RX + (MAIN_TYPE.length + 1) * cw} y={R2 + fs * 0.62} s={28} c={C.slate} a="start" w={600}>no arrow: not a function</Tx> : null}
    </Svg>
    {/* Unit's one value, and C's void */}
    <LeanCard x={1180} y={250} w={620} s={30} at="unit" lines={[CHECK_UNIT]} />
    <Info x={1180} y={340} w={620} s={30} at="paren" lines={[UNIT_TYPE]} />
    {S.on('void') ? <div style={{position: 'absolute', left: 1180, top: 480, display: 'flex', alignItems: 'center', gap: 18, opacity: S.ease('void', 12)}}>
      <div style={{fontFamily: mono, fontSize: 34, color: C.slate, padding: '6px 18px', border: `2px dashed ${rgba(C.slate, 0.7)}`, borderRadius: 10}}>void</div>
      <Lab x={0} y={0} s={24} c={C.slate} style={{position: 'relative'}}>C, sketch</Lab>
    </div> : null}
    {S.on('every') ? <Lab x={1180} y={556} w={660} s={26} c={C.text} o={S.ease('every', 12) * (1 - (S.on('bool') ? S.ease('bool', 12) : 0))}>Lean: every function takes an argument and returns a value</Lab> : null}
    {S.on('stands') ? <div style={{position: 'absolute', left: 1172, top: 332, width: 636, height: 122, borderRadius: 18, border: `3px solid ${rgba(C.gold, S.ease('stands', 12) * (1 - (S.on('bool') ? S.ease('bool', 12) : 0)))}`}} /> : null}
    {/* the coins */}
    {S.on('bool') ? <Lab x={300} y={coinY - 290} w={480} center s={30} c={C.text} o={S.ease('bool', 12)}>Bool: one bit</Lab> : null}
    {S.on('none') ? <Lab x={1180} y={coinY - 290} w={480} center s={30} c={C.text} o={S.ease('none', 12)}>Unit: nothing to find out</Lab> : null}
    <Svg>
      {S.on('bool') ? [0, 1].map(k => { if (tb(k) < 0) return null; const s = toss(tb(k), B.x0, B.l[k], coinY, 3, k === 1); return <Coin key={k} x={s.x} y={s.y} face={s.sy >= 0 ? 'true' : 'false'} sy={s.sy} c="#d9dde3" />; }) : null}
      {S.on('none') ? [0, 1].map(k => { if (tu(k) < 0) return null; const s = toss(tu(k), U.x0, U.l[k], coinY, 3, k === 1); return <Coin key={k} x={s.x} y={s.y} face="()" sy={s.sy} />; }) : null}
    </Svg>
    {S.on('bool', 70) ? <Lab x={300} y={coinY + 84} w={480} center s={26} c={C.dim} o={S.ease('bool', 12, 70)}>two possible outcomes</Lab> : null}
    {S.on('none', 70) ? <Lab x={1180} y={coinY + 84} w={480} center s={26} c={C.dim} o={S.ease('none', 12, 70)}>both landings the same</Lab> : null}
    {void CHECK_MAIN}
  </>);
};

// ------------------------------------------------------------------ S0203 A description, not a deed
const PC = {x: 110, y: 470, w: 730, s: 27};
const CV = {x: 870, y: 480, w: 990, h: 420};
export const S0203: React.FC = () => {
  const S = useS();
  const ready = useFontsReady();
  const evaluated = S.on('evaluate') ? S.ease('evaluate', 20, 6) : 0;
  const rise = S.on('only') ? S.f - S.at('only', 6) : -1;
  const back = S.on('returns') ? S.ease('returns', 26) : 0;
  const cam = {p: [0, 4.3, 6.3] as [number, number, number], look: [0, 0.15, 0] as [number, number, number], fov: 30};
  return (<>
    <H at="what">A description, not a deed</H>
    {S.on('def') ? <div style={{position: 'absolute', left: 110, top: 250, width: 1700, fontFamily: FONT, fontSize: 34, fontWeight: 600, color: C.text, lineHeight: 1.35, opacity: S.ease('def', 14)}}>
      <span style={{fontFamily: mono, color: C.teal}}>IO α</span>: when executed, <span style={{opacity: S.on('effects') ? S.ease('effects', 12) : 0, color: S.on('effects') && !S.on('throws') ? C.gold : C.text}}>may have side effects,</span> <span style={{opacity: S.on('throws') ? S.ease('throws', 12) : 0}}>then throws an exception or returns an <span style={{fontFamily: mono, color: C.teal}}>α</span></span>
    </div> : null}
    {S.on('actions') ? <div style={{position: 'absolute', left: 110, top: 312, opacity: S.ease('actions', 12)}}>
      <span style={{fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.teal, padding: '4px 16px', border: `2px solid ${rgba(C.teal, 0.7)}`, borderRadius: 999, background: rgba(C.teal, 0.1)}}>IO actions</span>
    </div> : null}
    {S.on('evalrule') ? <Lab x={420} y={318} s={28} c={C.text} wt={600} o={S.ease('evalrule', 12)}><span style={{color: C.blue}}>evaluate</span>: the mathematical rules, no side effects</Lab> : null}
    {S.on('exec') ? <Lab x={420} y={362} s={28} c={C.text} wt={600} o={S.ease('exec', 12)}><span style={{color: C.gold}}>execute</span>: something outside Lean acts on the world</Lab> : null}
    <LeanCard x={PC.x} y={PC.y} w={PC.w} s={PC.s} at="println" lines={[CHECK_PRINTLN, {t: CHECK_PRINTLN_HELLO, at: 'evaluate'}]} />
    <Info x={PC.x} y={PC.y + 130} w={PC.w} s={PC.s} at="println" d={10} lines={[PRINTLN_TYPE, {t: PRINTLN_HELLO_TYPE, at: 'evaluate', }]} />
    {S.on('println') ? <Lab x={PC.x} y={PC.y + 330} w={PC.w} s={26} c={C.dim} wt={500} o={S.ease('println', 12, 14)}>takes a string, gives back an action</Lab> : null}
    {/* the 3D table */}
    {ready && S.on('println') ? <div style={{position: 'absolute', left: CV.x, top: CV.y, width: CV.w, height: CV.h, opacity: S.ease('println', 16, 6)}}>
      <Letters3D evaluated={evaluated} rise={rise} back={back} w={CV.w} h={CV.h} cam={cam} />
    </div> : null}
    {S.on('nothing') ? <Lab x={CV.x + 40} y={CV.y + CV.h + 8} s={26} c={C.dim} wt={600} o={S.ease('nothing', 12) * (1 - S.lin('only', 10))}>nothing printed yet</Lab> : null}
    {S.on('only', 70) ? <Lab x={CV.x + 40} y={CV.y + CV.h + 8} s={26} c={C.gold} wt={600} o={S.ease('only', 12, 70)}>executed: written to standard output</Lab> : null}
    {S.on('returns', 20) ? <Lab x={CV.x + 560} y={CV.y + CV.h + 8} s={26} c={C.gold} wt={600} o={S.ease('returns', 12, 20)}>returns ()</Lab> : null}
    {S.on('println') ? <Illus x={CV.x + CV.w - 170} y={CV.y - 34} o={S.ease('println', 12)} /> : null}
  </>);
};
