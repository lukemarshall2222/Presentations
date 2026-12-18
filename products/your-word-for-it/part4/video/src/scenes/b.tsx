// "Macros and functions".
import React from 'react';
import {speckle} from '@remotion/effects/speckle';
import {C, FONT, H, Svg, useS, rgba, interpolate, CL, Arrow, Ring} from '../kit';
import {Illus, Lab, Fx, Question, useGapDim, Tick} from '../motifs';
import {RustCard, rustGeom, TerminalCard, CompilerMessage, paintRust, ADV} from '../rustkit';
import {R} from '../palette';
import {Plate, Raised, Cut, mono, lerp, smooth, cl01, BRASS, BRASS_D, BRASS_L, STEEL, STEEL_D, STEEL_L} from '../world';
import {FOLD_MAIN, FOLD_LINES, PATTERN_LINE, SIG_F, VEC_BODY, MACRO_ORDER, FN_ORDER, FN_ORDER_OUT, MACRO_ORDER_ERR, IMPL_CHIP} from '../code';

/** A chip with a coloured border, centred on (x, y). */
const Chip2: React.FC<{x: number; y: number; c: string; s?: number; o?: number; k?: number; lift?: number; left?: boolean; children: React.ReactNode}> = ({x, y, c, s = 28, o = 1, k = 1, lift = 0, left, children}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(${left ? 0 : -50}%,-50%) scale(${k})`, transformOrigin: left ? '0 50%' : '50% 50%', opacity: o, whiteSpace: 'nowrap', fontFamily: FONT, fontSize: s, fontWeight: 700, color: C.text,
    background: C.panel, border: `2.5px solid ${rgba(c, 0.8)}`, borderRadius: 12, padding: '6px 18px', boxShadow: `0 ${6 + 18 * lift}px ${16 + 30 * lift}px rgba(0,0,0,${0.4 + 0.2 * lift})`}}>{children}</div>
);
const M: React.FC<{c?: string; children: React.ReactNode}> = ({c, children}) => <span style={{fontFamily: mono, fontSize: '0.92em', color: c}}>{children}</span>;

// ------------------------------------------------------------------ S0101 Code that writes code
const PL = {x: 110, y: 240, w: 480, h: 300};
const BACK = ['macro_rules!', '#[derive]', 'attribute-like', 'function-like'];
const DECL_C = C.teal, PROC_C = C.violet;
const LEAF: {cue: string; x: number; y: number; c: string; node: React.ReactNode; sub?: string; subAt?: [string, number]}[] = [
  {cue: 'decl', x: 887, y: 486, c: DECL_C, node: <M c={R.fn}>macro_rules!</M>},
  {cue: 'cd', x: 1480, y: 486, c: PROC_C, node: <>custom <M c={R.attr}>#[derive]</M></>, sub: 'adds code to structs, enums, unions', subAt: ['on', 0]},
  {cue: 'attr', x: 1480, y: 626, c: PROC_C, node: <>attribute-like</>, sub: 'new attributes, for any item', subAt: ['attr', 30]},
  {cue: 'fnl', x: 1480, y: 766, c: PROC_C, node: <>function-like</>, sub: 'looks like a call, works on code', subAt: ['work', 0]},
];
const FS = 24, FLH = FS * 1.5, FX = 110, FY = 610, FW = 740;
export const S0101: React.FC = () => {
  const S = useS();
  // the master plate turns on its spindle: front (the title) to back (four engraved names)
  const flip = smooth(S.lin('meta', 26));
  const sx = Math.max(0.02, Math.abs(Math.cos(Math.PI * flip))), back = flip >= 0.5;
  const cx = PL.x + PL.w / 2;
  // the tree
  const root = S.ease('two', 16), dh = S.ease('decl', 14, -2), ph = S.ease('proc', 14);
  const draw = (p: number) => ({strokeDasharray: '600 600', strokeDashoffset: 600 * (1 - p)});
  // the fold-out
  const cardIn = S.ease('work', 18, 24), callHi = S.ease('exp', 10), open = smooth(S.lin('repl', 32));
  const g = rustGeom(FX, FY, FS), cw = FS * ADV;
  const extra = FOLD_LINES.length * FLH * open + 16 * open;
  const callCol = FOLD_MAIN[1].indexOf('vec!'), callLen = 'vec![1, 2, 3]'.length;
  return (<>
    <H at={0} color={C.blue}>Code that writes code</H>
    <Svg>
      {/* spindle stubs above and below the plate */}
      <rect x={cx - 9} y={PL.y - 34} width={18} height={36} rx={4} fill={STEEL} /><rect x={cx - 9} y={PL.y - 34} width={6} height={36} rx={3} fill={STEEL_L} opacity={0.6} />
      <rect x={cx - 9} y={PL.y + PL.h - 2} width={18} height={36} rx={4} fill={STEEL} /><rect x={cx - 9} y={PL.y + PL.h - 2} width={6} height={36} rx={3} fill={STEEL_L} opacity={0.6} />
      <rect x={cx - 40} y={PL.y + PL.h + 30} width={80} height={16} rx={5} fill={STEEL_D} />
      <g transform={`translate(${cx},0) scale(${sx},1) translate(${-cx},0)`}>
        {!back ? <Plate x={PL.x} y={PL.y} w={PL.w} h={PL.h} tone="brass">
          <Raised x={PL.w / 2} y={132} s={54} t="Code That" a="middle" />
          <Raised x={PL.w / 2} y={206} s={54} t="Writes Code" a="middle" />
        </Plate> : <Plate x={PL.x} y={PL.y} w={PL.w} h={PL.h} tone="nickel">
          {BACK.map((t, i) => {
            const gone = S.on(LEAF[i].cue, -2);
            return <Cut key={i} x={48} y={82 + i * 58} s={32} t={t} m={i < 2} o={gone ? 0.3 : 1} />;
          })}
        </Plate>}
      </g>
      {/* tree lines */}
      <g stroke={C.line} strokeWidth={4} fill="none" strokeLinecap="round">
        <path d="M1265,272 C1265,320 1000,316 1000,352" style={draw(dh)} stroke={rgba(DECL_C, 0.7)} />
        <path d="M1265,272 C1265,320 1530,316 1530,352" style={draw(ph)} stroke={rgba(PROC_C, 0.7)} />
        <path d="M1000,404 V460" style={draw(S.ease('decl', 12, 14))} stroke={rgba(DECL_C, 0.7)} />
        {LEAF.slice(1).map((l, i) => <path key={i} d={`M1450,404 V${l.y} H${l.x - 6}`} style={draw(S.ease(l.cue, 14, 6))} stroke={rgba(PROC_C, 0.7)} />)}
      </g>
    </Svg>
    {root > 0 ? <Chip2 x={1265} y={250} c={C.gold} s={32} o={root} k={0.9 + 0.1 * root}>Rust macros</Chip2> : null}
    {dh > 0 ? <Chip2 x={1000} y={378} c={DECL_C} o={dh} k={0.9 + 0.1 * dh}>declarative</Chip2> : null}
    {ph > 0 ? <Chip2 x={1530} y={378} c={PROC_C} o={ph} k={0.9 + 0.1 * ph}>procedural</Chip2> : null}
    {/* the names lift off the plate's back and fly to their places */}
    {LEAF.map((l, i) => {
      if (!S.on(l.cue, -2)) return null;
      const p = smooth(S.lin(l.cue, 26, -2)), up = Math.sin(Math.PI * p);
      const x0 = PL.x + 30, y0 = PL.y + 72 + i * 58;
      return <React.Fragment key={i}>
        <Chip2 left x={lerp(x0, l.x, p)} y={lerp(y0, l.y, p) + (i > 0 ? 160 : -40) * up} c={l.c} s={28} k={1 + 0.18 * up} lift={up}>{l.node}</Chip2>
        {l.sub && l.subAt ? <Lab x={l.x + 10} y={l.y + 30} s={22} c={C.dim} wt={600} o={S.ease(l.subAt[0], 14, l.subAt[1])}>{l.sub}</Lab> : null}
      </React.Fragment>;
    })}
    {/* a call that opens into the code it stands for */}
    {cardIn > 0 ? <div style={{position: 'absolute', left: FX, top: FY + (1 - cardIn) * 24, width: FW, height: 44 + FOLD_MAIN.length * FLH + extra, opacity: cardIn,
      borderRadius: 18, background: R.code, border: `2px solid ${rgba(C.blue, 0.45)}`, borderTop: `5px solid ${C.blue}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)'}}>
      {callHi > 0 ? <div style={{position: 'absolute', left: 32 + callCol * cw - 6, top: 22 + FLH, width: (callLen * cw + 12) * callHi, height: FLH, background: rgba(C.gold, 0.18), border: `2px solid ${rgba(C.gold, 0.7 * callHi)}`, borderRadius: 6, boxSizing: 'border-box'}} /> : null}
      {FOLD_MAIN.map((l, i) => (
        <div key={i} style={{position: 'absolute', left: 32, top: 22 + i * FLH + (i >= 2 ? extra : 0), height: FLH, lineHeight: `${FLH}px`, fontFamily: mono, fontSize: FS, whiteSpace: 'pre', color: R.ident}}>
          {i === 1 ? <>{paintRust(l.slice(0, callCol))}<span style={{opacity: 1 - 0.55 * open, textDecoration: open > 0.4 ? `line-through ${rgba(C.gold, 0.8)}` : undefined}}>{paintRust(l.slice(callCol, callCol + callLen))}</span>{paintRust(l.slice(callCol + callLen))}</> : paintRust(l)}
        </div>
      ))}
      {/* the fold-out panel, hinged under the call */}
      {open > 0 ? <div style={{position: 'absolute', left: 32 + 4 * cw, top: 22 + 2 * FLH + 4, width: FW - 32 - 4 * cw - 24, height: extra - 8, borderLeft: `4px solid ${C.gold}`, background: rgba(C.gold, 0.06), borderRadius: 6, perspective: 700}}>
        {FOLD_LINES.map((l, i) => {
          const p = smooth(S.lin('repl', 12, 4 + i * 5));
          return <div key={i} style={{position: 'absolute', left: 18, top: 4 + i * FLH, height: FLH, lineHeight: `${FLH}px`, fontFamily: mono, fontSize: FS, whiteSpace: 'pre', color: R.ident,
            transformOrigin: '50% 0', transform: `rotateX(${-90 * (1 - p)}deg)`, opacity: p}}>{paintRust(l)}</div>;
        })}
      </div> : null}
    </div> : null}
    {cardIn > 0 ? <Illus x={FX + FW - 168} y={FY - 46} o={cardIn} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0102 What a function can't do
const TL_Y = 780, TX = [230, 590, 960, 1330, 1690], WALL = 1170;
const STAGES = ['your source', 'macros expand', 'types and traits checked', 'program built', 'program runs'];
const ImplChip: React.FC<{x: number; y: number; c: string; o?: number; k?: number; bad?: number}> = ({x, y, c, o = 1, k = 1, bad = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${k})`, opacity: o, whiteSpace: 'pre', fontFamily: mono, fontSize: 26, fontWeight: 700,
    background: R.code, border: `3px solid ${bad > 0 ? C.red : c}`, borderRadius: 10, padding: '8px 16px', boxShadow: '0 10px 24px rgba(0,0,0,0.45)'}}>{paintRust(IMPL_CHIP)}</div>
);
export const S0102: React.FC = () => {
  const S = useS();
  const rule = S.ease('two', 34);
  const ruleX = lerp(150, 1770, rule);
  const mac = S.on('exp') ? S.sp('exp') : 0, fn = S.on('exp', 14) ? S.sp('exp', 14) : 0;
  const checked = S.ease('works', 14);
  // the macro's impl goes forward, in time
  const mp = smooth(S.lin('impl', 32)), mUp = Math.sin(Math.PI * Math.min(1, mp * 1.4));
  const mx = lerp(TX[1], TX[2], mp), my = lerp(640, 520, Math.min(1, mp * 2));
  // the function's impl reaches back and hits the wall
  const fp = S.lin('cant', 22, 6), hit = S.on('cant', 28);
  const bounce = hit ? 26 * Math.exp(-(S.f - S.at('cant', 28)) / 6) * Math.sin((S.f - S.at('cant', 28)) / 3) : 0;
  const stopX = WALL + 30 + 150;
  const fx = (hit ? stopX + Math.abs(bounce) : lerp(TX[4], stopX, smooth(fp))), fy = lerp(640, 520, Math.min(1, fp * 2));
  const wall = S.ease('cant', 10, 4);
  const seal = S.ease('every', 20);
  return (<>
    <H at={0} color={C.blue}>What a function can't do</H>
    <Lab x={150} y={210} s={40} c={C.text} o={S.ease('any', 14)}><span style={{color: C.gold}}>1.</span> any number of arguments</Lab>
    <Lab x={150} y={282} s={40} c={C.text} o={S.ease('exp', 14)}><span style={{color: C.gold}}>2.</span> runs before the code's meaning is worked out ⇒ can write an <M c={R.kw}>impl</M></Lab>
    <Svg>
      {/* the sealed past: everything up to the trait check is done before the program runs */}
      {seal > 0 ? <rect x={150} y={TL_Y - 14} width={(WALL - 150) * seal} height={28} rx={8} fill={rgba(C.gold, 0.14)} /> : null}
      {/* the rule */}
      <line x1={150} y1={TL_Y + 4} x2={ruleX} y2={TL_Y + 4} stroke="#000" strokeOpacity={0.4} strokeWidth={10} strokeLinecap="round" />
      <line x1={150} y1={TL_Y} x2={ruleX} y2={TL_Y} stroke={BRASS} strokeWidth={9} strokeLinecap="round" />
      <line x1={150} y1={TL_Y - 2} x2={ruleX} y2={TL_Y - 2} stroke={BRASS_L} strokeWidth={2.5} strokeOpacity={0.7} strokeLinecap="round" />
      {TX.map((x, i) => {
        const p = interpolate(ruleX, [x - 40, x + 10], [0, 1], CL);
        const glow = i === 2 ? checked : 0;
        return <g key={i} opacity={p}>
          {glow > 0 ? <circle cx={x} cy={TL_Y} r={22 + 6 * glow} fill={rgba(C.gold, 0.18 * glow)} stroke={rgba(C.gold, 0.8 * glow)} strokeWidth={3} /> : null}
          <circle cx={x} cy={TL_Y} r={12 * p} fill={BRASS_D} /><circle cx={x - 2} cy={TL_Y - 2} r={7 * p} fill={BRASS_L} />
        </g>;
      })}
      {/* the wall the function's impl runs into */}
      {wall > 0 ? <g opacity={wall} transform={`translate(${WALL},0)`}>
        <rect x={-10} y={TL_Y - 330 * wall} width={20} height={330 * wall} fill={STEEL} /><rect x={-10} y={TL_Y - 330 * wall} width={6} height={330 * wall} fill={STEEL_L} opacity={0.5} />
        {Array.from({length: 11}, (_, i) => <line key={i} x1={-10} x2={10} y1={TL_Y - i * 30 - 4} y2={TL_Y - i * 30 - 18} stroke={STEEL_D} strokeWidth={3} opacity={TL_Y - i * 30 - 18 > TL_Y - 330 * wall ? 1 : 0} />)}
      </g> : null}
      {/* a padlock on the wall: every trait settled before the program runs */}
      {seal > 0 ? <g transform={`translate(${WALL},${TL_Y - 372}) scale(${0.6 + 0.4 * seal})`} opacity={seal}>
        <path d="M-15,0 V-14 A15,15 0 0 1 15,-14 V0" stroke={BRASS_D} strokeWidth={7} fill="none" />
        <rect x={-24} y={-2} width={48} height={40} rx={7} fill={BRASS} stroke={BRASS_D} strokeWidth={3} /><circle cx={0} cy={15} r={5} fill={BRASS_D} /><rect x={-2} y={16} width={4} height={12} fill={BRASS_D} />
      </g> : null}
      {/* markers: pins on the rule */}
      {[{x: TX[1], p: mac, c: C.blue}, {x: TX[4], p: fn, c: C.slate}].map((m, i) => m.p > 0 ? <g key={i} opacity={Math.min(1, m.p * 1.5)} transform={`translate(0,${-(1 - m.p) * 50})`}>
        <line x1={m.x} y1={TL_Y - 64} x2={m.x} y2={TL_Y - 10} stroke={m.c} strokeWidth={5} />
        <circle cx={m.x} cy={TL_Y - 70} r={15} fill={m.c} /><circle cx={m.x - 5} cy={TL_Y - 75} r={5} fill="#fff" opacity={0.5} />
      </g> : null)}
    </Svg>
    {mac > 0 ? <Chip2 x={TX[1]} y={TL_Y - 118} c={C.blue} s={28} o={Math.min(1, mac * 1.5)}>macro</Chip2> : null}
    {fn > 0 ? <Chip2 x={TX[4]} y={TL_Y - 118} c={C.slate} s={28} o={Math.min(1, fn * 1.5)} k={1 + 0.08 * Math.sin(Math.PI * S.lin('runs', 16))}>function</Chip2> : null}
    {TX.map((x, i) => <Lab key={i} x={x - 150} y={TL_Y + 30} w={300} center s={26} c={i === 2 ? C.text : C.dim} o={interpolate(ruleX, [x - 40, x + 10], [0, 1], CL)}>{STAGES[i]}</Lab>)}
    {S.on('impl') ? <ImplChip x={mx} y={my - 20 * mUp} c={C.blue} k={1 + 0.06 * mUp} /> : null}
    {S.on('impl', 30) ? <Tick x={TX[2] - 22} y={430} at="impl" d={30} s={44} /> : null}
    {S.on('cant', 6) ? <ImplChip x={fx} y={fy} c={C.slate} bad={hit ? 1 : 0} /> : null}
    {hit ? <Lab x={stopX - 70} y={440} s={28} c={C.red} o={S.ease('cant', 10, 30)}>too late</Lab> : null}
    <Illus x={1690} y={196} o={S.ease('impl', 14)} />
  </>);
};

// ------------------------------------------------------------------ S0103 What it costs
const CS = 40, CPAD = 40;
const cardW = (t: string) => Math.round(t.length * CS * ADV + 2 * 32 + 8);
const LX = 170, RX = 1010, CY3 = 420, CH3 = 2 * 22 + CS * 1.5;
export const S0103: React.FC = () => {
  const S = useS();
  const rw = cardW(PATTERN_LINE);
  // grit: the right card's specks grow on "harder", clear on "level"
  const density = 0.34 * smooth(S.lin('harder', 70)) * (1 - smooth(S.lin('level', 22)));
  const behind = S.ease('level', 18, 16);
  const g = rustGeom(RX, CY3, CS);
  return (<>
    <H at={0} color={C.blue}>What it costs</H>
    <Lab x={LX} y={CY3 - 56} s={30} c={C.slate} o={S.ease(0, 14)}>a function</Lab>
    <Lab x={RX} y={CY3 - 56} s={30} c={C.blue} o={S.ease(0, 14, 8)}>a macro's pattern</Lab>
    <RustCard code={SIG_F} x={LX} y={CY3} s={CS} border={C.slate} />
    {/* sand under the right card: the holes the speckle cuts read as grit */}
    <div style={{position: 'absolute', left: RX, top: CY3, width: rw, height: CH3, borderRadius: 18, background: '#cdbb8e', opacity: density > 0 ? 1 : 0}} />
    <Fx x={RX - CPAD} y={CY3 - CPAD} w={rw + 2 * CPAD} h={CH3 + 2 * CPAD} effects={[speckle({density, size: 7, randomness: 1, disabled: density <= 0.001})]}>
      <RustCard code={PATTERN_LINE} x={CPAD} y={CPAD} s={CS} border={C.blue} style={{position: 'absolute'}} />
    </Fx>
    <Lab x={0} y={270} w={1920} center s={32} c={C.text} o={S.ease('you', 16)}>Rust code that writes Rust code</Lab>
    {/* one level down: the code the pattern stands for */}
    <Svg>{behind > 0 ? <line x1={RX + 120} y1={CY3 + CH3 + 6} x2={RX + 120} y2={CY3 + CH3 + 6 + (684 - CY3 - CH3 - 6) * behind} stroke={rgba(C.gold, 0.85)} strokeWidth={3} strokeDasharray="8 8" /> : null}</Svg>
    {behind > 0 ? <Lab x={RX + 146} y={584} s={26} c={C.gold} o={behind}>the code it writes</Lab> : null}
    {behind > 0 ? <RustCard code={VEC_BODY} x={RX + 60} y={696} s={22} at="level" d={16} border={C.gold} style={{opacity: 0.92 * behind}} /> : null}
    <Illus x={LX} y={CY3 + CH3 + 18} t="for example" />
  </>);
};

// ------------------------------------------------------------------ S0104 Defined below (pause)
const MS = 26, MX = 200, NX = 1100, TOPY = 196, CW4 = 520;
export const S0104: React.FC = () => {
  const S = useS();
  const dim = useGapDim();
  const gm = rustGeom(MX, TOPY, MS), gf = rustGeom(NX, TOPY, MS);
  // reading lines, after the answer
  const r0 = S.at('only');
  const track = (keys: [number, number][]) => { // [frame offset, line]
    const t = S.f - r0;
    if (t < keys[0][0]) return keys[0][1];
    for (let i = 1; i < keys.length; i++) if (t <= keys[i][0]) { const [a, la] = keys[i - 1], [b, lb] = keys[i]; return lerp(la, lb, smooth((t - a) / (b - a))); }
    return keys[keys.length - 1][1];
  };
  const fnLine = track([[0, 0], [12, 1], [20, 1], [34, 4], [46, 5], [58, 6], [66, 6], [80, 1]]);
  const mLine = track([[0, 0], [12, 1]]);
  const reading = S.on('only') ? S.ease('only', 8) : 0;
  const stopped = S.on('only', 14);
  const bar = (g: ReturnType<typeof rustGeom>, x: number, line: number, c: string) => (
    <div style={{position: 'absolute', left: x + 8, top: g.lineTop(0) + line * g.lh, width: CW4 - 16, height: g.lh, background: rgba(c, 0.2), borderLeft: `5px solid ${c}`, borderRadius: 6, opacity: reading}} />
  );
  return (<>
    <div style={{position: 'absolute', inset: 0, opacity: dim}}><H at={0} color={C.blue}>Defined below</H></div>
    <RustCard code={MACRO_ORDER} x={MX} y={TOPY} w={CW4} s={MS} at="mac" border={C.blue} dimLines={[{lines: [4, 5, 6, 7, 8], at: S.at('only', 26)}]} />
    <RustCard code={FN_ORDER} x={NX} y={TOPY} w={CW4} s={MS} at="fn" border={C.slate} />
    {S.on('only') ? <>
      {bar(gm, MX, mLine, stopped ? C.red : C.gold)}
      {bar(gf, NX, fnLine, C.gold)}
    </> : null}
    <Svg>
      {/* the function's call jumps to the definition and comes back */}
      <Arrow x1={NX + CW4 - 40} y1={gf.lineY(1)} x2={NX + CW4 - 40} y2={gf.lineY(4)} at="only" d={18} bend={-70} color={C.gold} w={4} dur={14} />
      <Arrow x1={NX + CW4 - 70} y1={gf.lineY(6)} x2={NX + CW4 - 70} y2={gf.lineY(1) + 10} at="only" d={64} bend={50} color={rgba(C.gold, 0.7)} w={3} dur={14} dash />
      {/* the fix rustc suggests: move the definition above the call */}
      <Arrow x1={MX - 22} y1={gm.lineY(4)} x2={MX - 22} y2={gm.lineY(0)} at="before" bend={-34} color={C.blue} w={4} dur={18} dash />
    </Svg>
    {stopped ? <Lab x={MX + CW4 + 24} y={gm.lineY(6) - 18} s={26} c={C.red} o={S.ease('only', 12, 26)}>not read yet</Lab> : null}
    {S.on('only', 14) ? <Tick x={MX + CW4 - 52} y={gm.lineTop(1) - 1} at="only" d={14} s={36} cross /> : null}
    {S.on('only', 84) ? <Tick x={NX + CW4 + 18} y={TOPY + 8} at="only" d={84} s={44} /> : null}
    <TerminalCard x={1300} y={600} s={MS} at="only" d={80} lines={[{t: FN_ORDER_OUT, c: C.green}]} cmd="cargo run" />
    <CompilerMessage text={MACRO_ORDER_ERR} x={100} y={640} s={22} at="note" stagger={2} />
    {S.on('note') ? <Illus x={100} y={640 + 44 + 7 * 22 * 1.5 + 12} t="output trimmed" o={S.ease('note', 12)} /> : null}
    <div style={{position: 'absolute', inset: 0, opacity: dim}}><Illus x={NX + CW4 - 160} y={TOPY + 7 * MS * 1.5 + 44 + 14} t="for example" o={S.ease('fn', 12)} /></div>
    <Question at="q">Which of the two compiles?</Question>
    <Ring x={1660} y={850} />
  </>);
};
