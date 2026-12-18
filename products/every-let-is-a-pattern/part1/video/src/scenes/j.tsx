// The gap (K01 Rough.js fills, its only use; a pause), and the close: what fits where; every let.
import React from 'react';
import rough from 'roughjs';
import {C, FONT, H, useS, rgba} from '../kit';
import {TerminalCard, CompilerMessage} from '../rustkit';
import {Illus, Lab, Question, useGapDim} from '../motifs';
import {Template, Tile, tplGeom, sockAt, seat, Part} from '../template';
import {lerp, cl01, smooth, mono, CodeCard, L, CL, Glove, PAPER, PAPER2, INK, INK2} from '../world';
import {FourLines} from './a';
import {U8_GAP, E0004_U8, U8_FULL_ARM, U8_FULL_OUT, MATCH_OPT, LET_X5} from '../code';

const gen = rough.generator();
type D = ReturnType<typeof gen.rectangle>;
/** A Rust code card highlight box (card coordinates). */
const CBox: React.FC<{s: number; line: number; c0: number; c1: number; c: string; o: number}> = ({s, line, c0, c1, c, o}) => o <= 0 ? null : (
  <div style={{position: 'absolute', left: 32 + c0 * s * 0.6 - 6, top: 22 + line * s * 1.5 + 3, width: (c1 - c0) * s * 0.6 + 12, height: s * 1.5 - 6, borderRadius: 6, border: `2.5px solid ${c}`, background: rgba(c, 0.14), opacity: o}} />
);
/** A Rough.js drawing; t 0..1 draws it on (outline strokes and hatching alike). */
const RP: React.FC<{d: D; t?: number}> = ({d, t = 1}) => t <= 0 ? null : <>{gen.toPaths(d).map((p, i) => (
  <path key={i} d={p.d} stroke={p.stroke} strokeWidth={p.strokeWidth} fill={p.fill && p.fill !== 'none' ? p.fill : 'none'} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - cl01(t)} strokeLinecap="round" />
))}</>;

// ------------------------------------------------------------------ S0407 the gap
const PX = 110, PY = 560, PW = 1700, PHt = 420;
const SX0 = 180, CW = 1560 / 256, SY = 740, SH = 54;
const cx = (c: number) => SX0 + c * CW;
const ZY0 = 640, ZH = 240, Z0 = ZH / SH, ZC = {x: 960, y: ZY0 + ZH / 2}, AN = {x: cx(100.5), y: SY + SH / 2};
const zx = (c: number) => ZC.x + (c - 100.5) * CW * Z0;
const BLUE = '#2f6fcc', GOLD = '#c98516', RED = '#c23a2c';
const fillO = {roughness: 0.6, maxRandomnessOffset: 1, stroke: 'none'};
// drawn once, seeded: the whole strip, and the stretch round the join as the camera sees it close up
const OV = {
  outline: gen.rectangle(SX0, SY, 256 * CW, SH, {seed: 3, roughness: 1.2, stroke: INK, strokeWidth: 3}),
  divs: Array.from({length: 25}, (_, k) => gen.line(cx(10 * (k + 1)), SY + 4, cx(10 * (k + 1)), SY + SH - 4, {seed: 20 + k, roughness: 0.7, stroke: INK2, strokeWidth: 2})),
  blue: gen.rectangle(cx(0) + 1.5, SY + 3, 100 * CW - 3, SH - 6, {...fillO, seed: 5, fill: BLUE, fillStyle: 'hachure', hachureGap: 6, fillWeight: 2}),
  gold: gen.rectangle(cx(101) + 1.5, SY + 3, 155 * CW - 3, SH - 6, {...fillO, seed: 6, fill: GOLD, fillStyle: 'cross-hatch', hachureGap: 7, fillWeight: 1.6}),
  fix: gen.rectangle(cx(100) + 0.8, SY + 3, CW - 1.6, SH - 6, {...fillO, seed: 7, fill: GOLD, fillStyle: 'cross-hatch', hachureGap: 3, fillWeight: 1.4}),
};
const ZC0 = 64, ZC1 = 137;
const ZV = {
  edges: [ZY0, ZY0 + ZH].map((y, i) => gen.line(zx(ZC0), y, zx(ZC1), y, {seed: 40 + i, roughness: 1, stroke: INK, strokeWidth: 3.5})),
  cells: Array.from({length: ZC1 - ZC0 + 1}, (_, i) => { const c = ZC0 + i; return gen.line(zx(c), ZY0 + 3, zx(c), ZY0 + ZH - 3, {seed: 100 + c, roughness: 0.8, stroke: c % 10 === 0 ? INK : '#4a4236', strokeWidth: c % 10 === 0 ? 3.5 : 2.4}); }),
  blue: gen.rectangle(zx(ZC0), ZY0 + 5, zx(100) - zx(ZC0) - 4, ZH - 10, {...fillO, seed: 9, fill: BLUE, fillStyle: 'hachure', hachureGap: 15, fillWeight: 3.2}),
  gold: gen.rectangle(zx(101) + 4, ZY0 + 5, zx(ZC1) - zx(101) - 4, ZH - 10, {...fillO, seed: 10, fill: GOLD, fillStyle: 'cross-hatch', hachureGap: 17, fillWeight: 2.8}),
  fix: gen.rectangle(zx(100) + 4, ZY0 + 5, CW * Z0 - 8, ZH - 10, {...fillO, seed: 11, fill: GOLD, fillStyle: 'cross-hatch', hachureGap: 8, fillWeight: 2.6}),
  ring: gen.ellipse(zx(100.5), ZY0 + ZH / 2, CW * Z0 * 3, ZH + 50, {seed: 12, roughness: 1.4, stroke: RED, strokeWidth: 4.5}),
};
export const S0407: React.FC = () => {
  const S = useS();
  const s = 30, A = L(U8_GAP);
  const sw = S.ease('start', 12, 4);
  const newArm = '    ' + U8_FULL_ARM;
  const lines: CL[] = A.map((t, i) => i === 4 ? {t: sw < 0.5 ? t : newArm, o: Math.abs(1 - 2 * sw)} : {t});
  // the sheet, the strip, its two fills
  const sheet = S.ease('u8', 18);
  const outT = S.lin('u8', 26, 8), divT = (k: number) => S.lin('u8', 10, 30 + k * 0.8), labO = S.ease('u8', 12, 40);
  const blueT = S.lin('zero', 40, 4), goldT = S.lin('hund', 52, 4);
  // the camera: in on the join after "It doesn't", out again once it compiles
  const e = S.ease('doesnt', 30) * (1 - S.ease('comp', 30, 4));
  const z = Math.pow(Z0, e), m = (z - 1) / (Z0 - 1);
  const c = {x: lerp(AN.x, ZC.x, m), y: lerp(AN.y, ZC.y, m)};
  const ovO = 1 - smooth((e - 0.45) / 0.4), zvO = smooth((e - 0.45) / 0.4);
  const fixT = S.lin('start', 30, 10);
  const ringT = S.lin('works', 24) * (1 - S.lin('start', 10));
  const red = S.ease('doesnt', 12, 26);
  const box3 = S.on('zero') ? C.blue : C.slate, box4 = S.on('hund') ? C.gold : C.slate;
  return (<>
    <H at="count">The gap</H>
    <CodeCard x={110} y={196} s={s} lines={lines} o={S.ease('count', 14)}>
      <CBox s={s} line={3} c0={4} c1={10} c={box3} o={S.ease('two', 10)} />
      <CBox s={s} line={4} c0={4} c1={13} c={box4} o={S.ease('two', 10, 8) * (1 - sw)} />
      <CBox s={s} line={4} c0={4} c1={13} c={C.gold} o={sw} />
      <CBox s={s} line={4} c0={4} c1={7} c={C.green} o={S.ease('start', 10, 18)} />
    </CodeCard>
    <Question at="q" x={870} y={290} w={940}>Two arms, and no <span style={{fontFamily: mono}}>_</span> arm. Does it compile?</Question>
    <CompilerMessage text={E0004_U8} x={870} y={196} s={24} at="doesnt" d={4} out="start" />
    {S.on('doesnt', 14) && !S.on('start', 10) ? <Illus x={870} y={432} t="output trimmed" o={S.lin('doesnt', 10, 14) * (1 - S.lin('start', 8))} /> : null}
    <TerminalCard x={870} y={260} s={28} w={320} at="comp" lines={[{t: U8_FULL_OUT, at: 'comp', d: 26}]} />
    {/* the paper, laid over the slide */}
    {sheet > 0 ? <div style={{position: 'absolute', inset: 0, opacity: sheet, transform: `translateY(${(1 - sheet) * 40}px) rotate(${-1.2 * (1 - sheet)}deg)`, transformOrigin: '960px 770px'}}>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <defs><clipPath id="s0407c"><rect x={PX} y={PY} width={PW} height={PHt} rx={12} /></clipPath></defs>
        <rect x={PX + 8} y={PY + 12} width={PW} height={PHt} rx={12} fill="#000" opacity={0.35} />
        <rect x={PX} y={PY} width={PW} height={PHt} rx={12} fill={PAPER} stroke={PAPER2} strokeWidth={3} />
        <text x={PX + 40} y={PY + 52} fontFamily={mono} fontSize={30} fontWeight={700} fill={INK}>u8<tspan fontFamily={FONT} fontWeight={600} fill={INK2} dx={16}>every value, 0 to 255, one cell each</tspan></text>
        <g clipPath="url(#s0407c)">
          {ovO > 0 ? <g opacity={ovO} transform={`translate(${c.x},${c.y}) scale(${z}) translate(${-AN.x},${-AN.y})`}>
            <RP d={OV.blue} t={blueT} />
            <RP d={OV.gold} t={goldT} />
            <RP d={OV.fix} t={S.on('comp') ? 1 : 0} />
            <RP d={OV.outline} t={outT} />
            {OV.divs.map((d, k) => <RP key={k} d={d} t={divT(k)} />)}
            {[0, 50, 100, 150, 200, 255].map(n => <text key={n} x={cx(n + 0.5)} y={SY + SH + 32} textAnchor="middle" fontFamily={mono} fontSize={22} fontWeight={700} fill={INK2} opacity={labO}>{n}</text>)}
          </g> : null}
          {zvO > 0 ? <g opacity={zvO} transform={`translate(${c.x},${c.y}) scale(${z / Z0}) translate(${-ZC.x},${-ZC.y})`}>
            <RP d={ZV.blue} />
            <RP d={ZV.gold} />
            <RP d={ZV.fix} t={fixT} />
            {ZV.cells.map((d, i) => <RP key={i} d={d} />)}
            {ZV.edges.map((d, i) => <RP key={'e' + i} d={d} />)}
            {[70, 80, 90, 100, 110, 120, 130].map(n => <text key={n} x={zx(n + 0.5)} y={ZY0 + ZH + 36} textAnchor="middle" fontFamily={mono} fontSize={28} fontWeight={700}
              fill={n === 100 ? (S.on('start', 20) ? GOLD : RED) : INK2} opacity={n === 100 ? Math.max(red, 0.0) : 1}>{n}</text>)}
            {red > 0 && !S.on('comp') ? <text x={zx(100.5) - 7.8} y={ZY0 + ZH + 76} fontFamily={mono} fontSize={26} fontWeight={700} fill={RED} opacity={red * (1 - S.lin('start', 10))} style={{whiteSpace: 'pre'}}>^ pattern `100_u8` not covered</text> : null}
            <RP d={ZV.ring} t={ringT} />
          </g> : null}
        </g>
      </svg>
    </div> : null}
  </>);
};

// ------------------------------------------------------------------ S0501 what fits where
const LIT3: Part[] = [{lit: '3'}], BAR12: Part[] = [{lit: '1'}, ' | ', {lit: '2'}], NAMEX: Part[] = [{name: 'x'}], WILD: Part[] = [{wild: true}];
const LS = 0.6, RX = 1320;
/** A black chip over a pattern in a code card: the same text, light on black. */
const BlackChip: React.FC<{s: number; line: number; c0: number; t: string; o: number}> = ({s, line, c0, t, o}) => o <= 0 ? null : (
  <div style={{position: 'absolute', left: 32 + c0 * s * 0.6 - 6, top: 22 + line * s * 1.5 + 3, width: t.length * s * 0.6 + 12, height: s * 1.5 - 6, borderRadius: 7, background: rgba('#0b0c0f', o), border: `2px solid ${rgba('#5b6372', o)}`,
    fontFamily: mono, fontSize: s, lineHeight: `${s * 1.5 - 10}px`, paddingLeft: 4, boxSizing: 'border-box', color: rgba('#f3efe6', o), whiteSpace: 'pre', fontWeight: 700}}>{t}</div>
);
export const S0501: React.FC = () => {
  const S = useS();
  const cues = ['every', 'forl', 'param'];
  const kwHi = (i: number) => i < 3 && S.on(cues[i]) ? S.ease(cues[i], 8) * (1 - S.lin(cues[i], 20, 36)) : 0;
  const fill = [0, 1, 2].map(i => S.ease('fit', 12, i * 8)).concat([S.ease('may', 12)]);
  const fillC = [C.text, C.text, C.text, '#0b0c0f'];
  const unfold = S.ease('says', 24, 6);
  const ms = 30, mH = 44 + 4 * ms * 1.5, mW = 27 * ms * 0.6 + 72, MY = 600;
  const g3 = tplGeom(NAMEX), [nx, ny] = sockAt(g3, RX, 524, LS, 0);
  const t7 = seat(S.f, S.at('name', 10), [nx, ny - 120], [nx, ny], 18, LS);
  return (<>
    <H at="so">What fits where</H>
    <FourLines x={110} y={206} s={38} dimP={0} lift={0} box={1} fill={fill} fillC={fillC} kwHi={kwHi} o={S.ease('so', 14)} />
    {/* Some(i) unfolds into its match, both arms showing */}
    {unfold > 0 ? <>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <path d={`M232,${528} V${lerp(528, MY - 6, unfold)}`} stroke={C.dim} strokeWidth={3} strokeDasharray="6 7" />
      </svg>
      <div style={{position: 'absolute', left: 110, top: MY, width: mW, height: mH * unfold, overflow: 'hidden'}}>
        <CodeCard x={0} y={0} s={ms} lines={L(MATCH_OPT).map(t => ({t}))}>
          <BlackChip s={ms} line={1} c0={4} t="None" o={S.ease('says', 12, 24)} />
          <BlackChip s={ms} line={2} c0={4} t="Some(i)" o={S.ease('says', 12, 14)} />
        </CodeCard>
      </div>
    </> : null}
    {S.on('says', 40) ? <>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: S.ease('says', 12, 40)}}>
        <path d={`M${110 + mW + 14},${MY + 22 + ms * 1.5 + 4} q14,0 14,14 V${MY + 22 + 2 * ms * 1.5 - 8} q0,8 10,8 q-10,0 -10,8 V${MY + 22 + 3 * ms * 1.5 - 18} q0,14 -14,14`} fill="none" stroke={C.teal} strokeWidth={3.5} strokeLinecap="round" />
      </svg>
      <Lab x={110 + mW + 54} y={MY + 22 + 2 * ms * 1.5 - 17} s={28} c={C.teal} o={S.ease('says', 12, 40)}>between them, every value</Lab>
    </> : null}
    {/* the summary */}
    {S.on('fit', 30) ? <Lab x={110} y={852} s={34} c={C.text} o={S.ease('fit', 12, 30)}><span style={{display: 'inline-block', width: 22, height: 22, borderRadius: 5, background: '#f1efe9', marginRight: 16}} />can't fail: <span style={{fontFamily: mono, color: C.violet}}>let</span> · <span style={{fontFamily: mono, color: C.violet}}>for</span> · parameters</Lab> : null}
    {S.on('iflet') ? <Lab x={110} y={912} s={34} c={C.text} o={S.ease('iflet', 12)}><span style={{display: 'inline-block', width: 22, height: 22, borderRadius: 5, background: '#0b0c0f', border: '2px solid #5b6372', marginRight: 16}} />may fail: <span style={{fontFamily: mono, color: C.violet}}>if let</span> · <span style={{fontFamily: mono, color: C.violet}}>while let</span> · <span style={{fontFamily: mono, color: C.violet}}>let...else</span> · <span style={{fontFamily: mono, color: C.violet}}>match</span> arms</Lab> : null}
    {/* which values fit: a literal, a bar, a range; a name; the rest */}
    {S.on('lits') ? <Template parts={LIT3} x={RX} y={214} s={LS} glow={{0: 0.6}} o={S.ease('lits', 12)} /> : null}
    {S.on('lits', 10) ? <Template parts={BAR12} x={RX} y={322} s={LS} glow={{0: 0.6, 1: 0.6}} o={S.ease('lits', 12, 10)} /> : null}
    {S.on('lits', 20) ? <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: S.ease('lits', 12, 20)}}>
      <defs><pattern id="s0501g" width={16} height={16} patternUnits="userSpaceOnUse" patternTransform="rotate(55)"><rect width={16} height={16} fill="#6b4a12" /><rect width={8} height={16} fill={C.gold} /></pattern></defs>
      <rect x={RX + 8} y={452} width={240 * S.ease('lits', 20, 20)} height={30} rx={15} fill="url(#s0501g)" />
      <text x={RX + 272} y={478} fontFamily={mono} fontSize={30} fontWeight={700} fill={C.gold}>1..=5</text>
    </svg> : null}
    {S.on('name') ? <Template parts={NAMEX} x={RX} y={524} s={LS} lit={{0: S.ease('name', 8, 28)}} o={S.ease('name', 12)} /> : null}
    {S.on('name', 10) ? <Tile x={t7.x} y={t7.y} v="7" s={LS} lift={t7.lift} sx={t7.sx} sy={t7.sy} o={S.lin('name', 6, 10)} /> : null}
    {S.on('acct') ? <>
      <Template parts={WILD} x={RX} y={690} s={LS} o={S.ease('acct', 12)} />
      <Lab x={RX + 124} y={714} s={30} c={C.slate} o={S.ease('acct', 12, 10)}>and all the rest</Lab>
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S0502 every let
/** Three stumps with their bails, the base of the middle stump at (x, y). */
const Stumps: React.FC<{x: number; y: number; h: number; o?: number; rise?: number}> = ({x, y, h, o = 1, rise = 1}) => {
  const hh = h * rise;
  return o <= 0 ? null : <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
    <defs><linearGradient id="s0502w" x1="0" x2="1"><stop offset="0" stopColor="#c9b98f" /><stop offset="0.4" stopColor="#f2e8cc" /><stop offset="1" stopColor="#b8a77c" /></linearGradient></defs>
    <ellipse cx={x} cy={y + 6} rx={120} ry={12} fill="#000" opacity={0.35} />
    {[-52, 0, 52].map(dx => <g key={dx}>
      <rect x={x + dx - 10} y={y - hh} width={20} height={hh} rx={6} fill="url(#s0502w)" stroke="#8f7f58" strokeWidth={2} />
      <path d={`M${x + dx - 10},${y - 40} h20`} stroke="#8f7f58" strokeWidth={2} opacity={rise} />
    </g>)}
    {rise > 0.98 ? [-26, 26].map(dx => <rect key={dx} x={x + dx - 28} y={y - hh - 10} width={56} height={10} rx={5} fill="#e9dcb7" stroke="#8f7f58" strokeWidth={2} />) : null}
  </svg>;
};
export const S0502: React.FC = () => {
  const S = useS();
  const s = 60, X = 150, Y = 230, cwd = s * 0.6;
  const up = S.ease('next', 24, 14);
  const GX = 560, GY = 650, GR = 150;
  // binding the whole value: the name and the value leave the line together and are caught as one
  const b0 = S.at('bind');
  const fly = smooth((S.f - b0) / 20);
  const ps = 0.8, g = tplGeom(NAMEX), pw = g.w * ps, ph = 148 * ps;
  const px = lerp(X + 32 + 4 * cwd - 20, GX - pw / 2, fly), py = lerp(Y + 22 + 4, GY - ph / 2, fly), pS = lerp(0.42, ps, fly);
  const [sx, sy] = sockAt(g, GX - pw / 2, GY - ph / 2, ps, 0);
  const t5 = seat(S.f, b0 + 16, [lerp(X + 32 + 8.5 * cwd, sx, 0.6), sy - 150], [sx, sy], 18, ps);
  const close = S.ease('bind', 22, 40);
  const caught = S.ease('bind', 10, 36);
  // the stumps, and None going by them untouched
  const SXs = 1420, SYs = 860, SHs = 330;
  const rise = S.ease('refut', 20);
  const v0 = S.at('value', 6);
  // it goes by just over the bails, touching nothing, and on out of the picture
  const vt = cl01((S.f - v0) / 80);
  const vx = lerp(820, 2000, vt), vy = 470 - 26 * Math.sin(Math.PI * vt);
  const nO = S.ease('value', 8, 6);
  return (<>
    <H at="next">Every let</H>
    <CodeCard x={X} y={Y} s={s} lines={[{t: LET_X5}]} o={S.ease('next', 12)}>
      {S.on('pat') ? <div style={{position: 'absolute', left: 32 + 4 * cwd - 6, top: 22 + 4, width: cwd + 12, height: s * 1.5 - 8, borderRadius: 8, background: rgba('#f1efe9', S.ease('pat', 12)), fontFamily: mono, fontSize: s, lineHeight: `${s * 1.5 - 8}px`, paddingLeft: 6, boxSizing: 'border-box', color: '#16181d', fontWeight: 700}}>x</div> : null}
    </CodeCard>
    {S.on('pat', 10) ? <Lab x={X + 32 + 11 * cwd + 64} y={Y + 44} s={30} c={C.dim} o={S.ease('pat', 12, 10)}>can't fail</Lab> : null}
    <Glove cx={GX} cy={GY} R={GR} up={up} close={close} />
    {S.on('bind') ? <Template parts={NAMEX} x={px} y={py} s={pS} lit={{0: caught}} o={S.lin('bind', 6)} /> : null}
    {S.on('bind', 16) ? <Tile x={t5.x} y={t5.y} v="5" s={ps} lift={t5.lift} sx={t5.sx} sy={t5.sy} o={S.lin('bind', 6, 16)} /> : null}
    <Glove cx={GX} cy={GY} R={GR} up={up} close={close} front />
    {S.on('bind', 44) ? <Lab x={GX + 220} y={GY - 40} s={30} c={C.gold} o={S.ease('bind', 12, 44)}>one catch: a name and its value</Lab> : null}
    <Stumps x={SXs} y={SYs} h={SHs} rise={rise} o={S.ease('refut', 10)} />
    {S.on('refut', 16) ? <Lab x={SXs - 200} w={400} center y={SYs + 26} s={30} c={C.dim} o={S.ease('refut', 12, 16)}>a refutable pattern</Lab> : null}
    {S.on('value', 6) ? <Tile x={vx} y={vy} v="None" s={0.8} o={nO} rot={vt * 30} /> : null}
    {S.on('haven') ? <Lab x={1580} y={400} s={30} c={C.red} o={S.ease('haven', 12)}>not handled →</Lab> : null}
    {S.on('haven', 30) ? <Lab x={0} w={1920} center y={940} s={44} c={C.text} o={S.ease('haven', 16, 30)}>Every let is a pattern.</Lab> : null}
  </>);
};
