// When an edition adds a keyword: a 2015 crate today (pause), opting in, cargo fix one edition at a time.
import React from 'react';
import {C, FONT, H, Ring, Svg, useS, rgba} from '../kit';
import {CompilerMessage, TerminalCard, msgGeom} from '../rustkit';
import {R} from '../palette';
import {Illus, Lab, Question, useAfterGap} from '../motifs';
import {Code, Toml, tomlY, codeX, codeY, Volume, Plank, Bookmark, bookmarkTop, Lamp, shelfGeom, shelfWidth, ED, mono, lerp, cl01, smooth, path, mix} from '../world';
import {ASYNC_SRC, ASYNC_FIXED, ASYNC_TOML_2015, OUT_42, ASYNC_ERR_1, ASYNC_ERR_END, MIG_15, FIXED_4, MIG_18, MIG_21, ED_2018, ED_2021, ED_2024} from '../code';

// the same layout in all three scenes: program top left, its Cargo.toml beside it, the shelf on the right
const CX = 100, CY = 200, CS = 24, TX = 640, TY = 200, TS = 24, EL = 3;
const SS = 0.8, SHX = 1190, SHY = 640, VOLS = shelfGeom(SHX, SHY, SS);
const LAMPY = 262, LAMP_DX = 246, LAMP_TILT = -23;
const TOML = ASYNC_TOML_2015.split('\n');
const tomlWith = (line: string) => TOML.map((l, i) => i === EL ? line : l);
const ASYNCS: [number, number][] = [[0, 3], [5, 8], [5, 16], [6, 19]];

/** The shelf, the bookmark (in volume `at`, between volumes while moving) and the lamp over it. */
const Shelf: React.FC<{cx: number; depth: number; year: number; lamp?: number; swing?: number; lampX?: number; hand?: number}> = ({cx, depth, year, lamp = 0, swing = 0, lampX, hand = 0}) => {
  const v = VOLS.reduce((a, b) => Math.abs(b.cx - cx) < Math.abs(a.cx - cx) ? b : a);
  const top = bookmarkTop({...v, cx}, depth, SS);
  return (
    <Svg>
      <Plank x={SHX} y={SHY} w={shelfWidth(SS)} s={SS} />
      <Bookmark cx={cx} top={top} s={SS} color={ED[year]} />
      {VOLS.map(vv => <Volume key={vv.year} x={vv.x} y={vv.y} w={vv.w} h={vv.h} year={vv.year} glow={lamp > 0 && Math.abs(vv.cx - (lampX ?? cx)) < 40 ? lamp * 0.8 : 0} />)}
      {/* the lamp hangs up and to the left of the bookmark, tilted so its cone falls on the volume; so the bookmark can lift out without touching it */}
      {lamp > 0 ? <g opacity={cl01(lamp * 3)}><Lamp x={(lampX ?? cx) - LAMP_DX} y={LAMPY} on={lamp} swing={LAMP_TILT + swing} cord={320} reach={330} spread={100} /></g> : null}
      {hand > 0 ? <Hand x={cx + 14} y={top + 50} o={hand} /> : null}
    </Svg>
  );
};
/** A hand reaching in from the right to pinch the bookmark's top. */
const Hand: React.FC<{x: number; y: number; o: number}> = ({x, y, o}) => (
  <g transform={`translate(${x},${y})`} opacity={o}>
    <path d="M40,-26 C70,-40 120,-44 170,-40 L176,4 C130,6 92,8 70,14 Z" fill="#3b4a66" stroke="#202838" strokeWidth={3} />
    <path d="M44,-24 C30,-30 14,-26 6,-16 C0,-8 2,2 10,4 C20,6 30,2 40,-2 C34,8 34,16 42,20 C56,24 70,16 72,6 L70,-20 Z" fill="#e6bf98" stroke="#8a6448" strokeWidth={2.5} strokeLinejoin="round" />
    <path d="M10,-2 C4,-4 0,-10 6,-16" fill="none" stroke="#8a6448" strokeWidth={2} />
  </g>
);
/** The bookmark's trip: knots of [frame, volume index] and lift-out/slide/insert in between. */
const trip = (f: number, hops: [number, number][]) => {
  // hops: [start frame, to volume index]; each hop: lift 12, slide 20, insert 12
  let cx = VOLS[0].cx, depth = 1, from = 0;
  for (const [s, to] of hops) {
    if (f < s) break;
    const t = f - s;
    const a = VOLS[from].cx, b = VOLS[to].cx;
    if (t < 12) { depth = 1 - smooth(t / 12); cx = a; }
    else if (t < 32) { depth = 0; cx = lerp(a, b, smooth((t - 12) / 20)); }
    else { depth = smooth((t - 32) / 12); cx = b; }
    from = to;
  }
  return {cx, depth};
};
const LIGHT = '#ffe2a6';

// ------------------------------------------------------------------ S0701 A 2015 crate today
export const S0701: React.FC = () => {
  const S = useS();
  const after = useAfterGap();
  const card = S.sp('back', 4), toml = S.sp('back', 16), shelf = S.sp('back', 28);
  // the lamp swings in from the right and settles; its leftward swings are kept short so the shade stays clear of the Cargo.toml card
  const swing = S.on('reads') ? Math.min(6, -20 * Math.exp(-(S.f - S.at('reads')) / 18) * Math.cos((S.f - S.at('reads')) / 6)) : 0;
  const lamp = S.ease('reads', 18);
  const box = (k: number) => k === 0 ? S.ease('fn', 10) : k === 1 ? S.ease('fn', 10, 26) : 0;
  return (<>
    <H at="back">A 2015 crate today</H>
    {/* the lamp's light, across the code */}
    {lamp > 0 ? <Svg><defs><linearGradient id="beam71" x1="1" x2="0" y1="0" y2="0"><stop offset="0" stopColor={LIGHT} stopOpacity={0.22 * lamp} /><stop offset="1" stopColor={LIGHT} stopOpacity={0.04 * lamp} /></linearGradient></defs>
      <path d={`M${VOLS[0].cx - 160},${LAMPY + 30} L${CX + 490},${CY} L${CX},${CY} L${CX},${CY + 378} L${CX + 490},${CY + 378} Z`} fill="url(#beam71)" /></Svg> : null}
    <div style={{opacity: cl01(shelf * 1.5)}}><Shelf cx={VOLS[0].cx} depth={1} year={2015} lamp={lamp} swing={swing} lampX={VOLS[0].cx} /></div>
    <Code code={ASYNC_SRC} x={CX} y={CY} s={CS} ed={2015} title="src/main.rs" border={ED[2015]} o={cl01(card * 1.5)}
      tok={(i, t) => { const k = ASYNCS.findIndex(([l, c]) => l === i && c === t.col); if (k < 0) return undefined; const b = box(k); return {background: b > 0 ? rgba(C.slate, 0.35 * b) : undefined, borderRadius: 4, textShadow: lamp > 0 ? `0 0 10px ${rgba(LIGHT, 0.5 * lamp)}` : undefined}; }}>
      {lamp > 0 ? <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: `radial-gradient(ellipse at 80% 30%, ${rgba(LIGHT, 0.16 * lamp)}, transparent 70%)`}} /> : null}
    </Code>
    <Toml lines={TOML} x={TX} y={TY} w={420} s={TS} o={cl01(toml * 1.5)} lineStyle={i => i === EL && S.on('says') ? {background: rgba(C.slate, 0.4 * S.ease('says', 10)), borderRadius: 4} : undefined} />
    <Lab x={CX} y={CY + 386} s={24} c={C.dim} o={S.ease('fn', 12, 30) * (1 - S.lin('ask', 10))}>in 2015, <span style={{fontFamily: mono}}>async</span> is not a keyword</Lab>
    <Question at="ask" x={CX} y={650} w={800}>Built with today's compiler, does it compile?</Question>
    <Ring x={1010} y={830} r={60} />
    {S.on('yes') ? <TerminalCard x={CX} y={650} w={490} s={26} at="yes" cmd="cargo run -q" lines={[{t: OUT_42, at: 'yes', d: 24}]} /> : null}
    <Lab x={TX} y={560} w={540} s={30} c={C.text} o={S.ease('opt', 12) * after}>editions are opt-in</Lab>
    <Lab x={TX} y={608} w={540} s={26} c={rgba(LIGHT, 1)} wt={600} o={S.ease('reads', 12, 30)}>read as 2015: <span style={{fontFamily: mono}}>async</span> is just a name</Lab>
    <Lab x={CX} y={850} s={28} c={C.green} o={S.ease('break', 12)}>{'✓'} upgrading the compiler doesn't break it</Lab>
  </>);
};

// ------------------------------------------------------------------ S0702 Opting in
const MSG = [ASYNC_ERR_1, ASYNC_ERR_END].join('\n');
const MX = CX, MY = 592, MS = 22;
export const S0702: React.FC = () => {
  const S = useS();
  const ch = S.at('change');
  const {cx, depth} = trip(S.f, [[ch + 6, 1]]);
  const cxl = trip(S.f - 4, [[ch + 6, 1]]).cx;
  const swing = Math.max(0, Math.min(12, (cx - cxl) * 0.8)); // the shade trails the move, away from the bookmark
  const rec = (k: number) => smooth(S.lin('change', 10, 52 + k * 12));
  const mark = (k: number) => S.sp('three', k * 6, {damping: 11});
  const g = msgGeom(MX, MY, MS);
  const esc = S.ease('escape', 12);
  const year = S.on('change', 18) ? 2018 : 2015;
  return (<>
    <H at="change">Opting in</H>
    <Shelf cx={cx} depth={depth} year={year} lamp={1} swing={swing} lampX={cxl} />
    <Code code={ASYNC_SRC} x={CX} y={CY} s={CS} ed={2015} title="src/main.rs" border={ED[year]}
      tok={(i, t) => { const k = ASYNCS.findIndex(([l, c]) => l === i && c === t.col); if (k < 0) return undefined; const p = rec(k); return {color: mix(t.c, R.kw, p), fontWeight: p > 0.5 ? 700 : undefined, textShadow: p > 0 && p < 1 ? `0 0 12px ${R.kw}` : undefined}; }}>
      {/* three red markers in the gutter: one at line 1, two at line 6 */}
      {[[0, 0], [5, 0], [5, 1]].map(([l, j], k) => { const p = mark(k); return S.on('three', k * 6) ? <div key={k} style={{position: 'absolute', left: 6 + j * 12, top: codeY(0, CS, l, 'x') + 10 - (1 - p) * 40, width: 10, height: 18, borderRadius: 3, background: C.red, opacity: cl01(p * 2)}} /> : null; })}
    </Code>
    <Toml lines={tomlWith(year === 2018 ? ED_2018 : TOML[EL])} x={TX} y={TY} w={420} s={TS} lineStyle={i => i === EL ? {background: rgba(ED[2018], 0.35 * (S.ease('change', 8) - S.lin('change', 30, 30) * 0.6)), borderRadius: 4} : undefined} />
    <CompilerMessage text={MSG} x={MX} y={MY} s={MS} at="exp" d={-8} stagger={2} />
    <Illus x={MX + 970 - 190} y={MY - 30} t="output trimmed" o={S.ease('exp', 10)} />
    {esc > 0 ? <>
      <div style={{position: 'absolute', left: g.colX(7) - 3, top: g.lineTop(9) - 1, width: 2 * MS * 0.6 + 6, height: MS * 1.5 + 2, borderRadius: 5, background: rgba(C.green, 0.3 * esc), boxShadow: `0 0 16px ${rgba(C.green, 0.8 * esc)}`}} />
      <div style={{position: 'absolute', left: g.colX(7) - 3, top: g.lineTop(8) - 1, width: 2 * MS * 0.6 + 6, height: MS * 1.5 + 2, borderRadius: 5, border: `2px solid ${rgba(C.green, esc)}`}} />
    </> : null}
    <Lab x={1182} y={770} w={640} s={28} c={C.red} o={S.ease('breaks', 12)}>an edition can break code that used to work</Lab>
    <Lab x={1182} y={850} w={640} s={28} c={C.green} o={S.ease('ask', 12)}>so you have to ask for one</Lab>
  </>);
};

// ------------------------------------------------------------------ S0703 cargo fix, one edition at a time
type TL = {t: string; at: number; cmd?: boolean};
const RS = 22, ROWS = 9, RLH = RS * 1.5;
/** A terminal that scrolls as lines arrive. */
const Scroll: React.FC<{x: number; y: number; w: number; lines: TL[]}> = ({x, y, w, lines}) => {
  const S = useS();
  const shown = lines.filter(l => S.f >= l.at);
  const off = lines.reduce((a, l, i) => a + (i >= ROWS ? smooth((S.f - l.at) / 8) : 0), 0);
  const H_ = 46 + 44 + ROWS * RLH;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: H_, opacity: S.ease(lines[0].at, 10, -6)}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: R.term, border: `2px solid ${rgba(C.slate, 0.35)}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)'}} />
      <div style={{position: 'absolute', left: 0, top: 0, right: 0, height: 46, borderBottom: `1px solid ${rgba(C.slate, 0.2)}`, display: 'flex', alignItems: 'center', gap: 10, paddingLeft: 18}}>
        {[C.red, C.gold, C.green].map((c, k) => <div key={k} style={{width: 14, height: 14, borderRadius: 7, background: rgba(c, 0.75)}} />)}
        <div style={{marginLeft: 14, fontFamily: FONT, fontSize: 20, fontWeight: 600, color: C.dim}}>Terminal</div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 46 + 22, height: ROWS * RLH + 10, overflow: 'hidden'}}>
        {shown.map((l, i) => {
          const m = /^(\s*)(Migrating|Fixed)(\b.*)$/.exec(l.t);
          return <div key={i} style={{position: 'absolute', left: 32, top: (i - off) * RLH, height: RLH, lineHeight: `${RLH}px`, fontFamily: mono, fontSize: RS, whiteSpace: 'pre', color: R.termText, opacity: S.ease(l.at, 6)}}>
            {l.cmd ? <><span style={{color: C.green}}>$ </span>{l.t}</> : m ? <>{m[1]}<span style={{color: C.green, fontWeight: 700}}>{m[2]}</span>{m[3]}</> : l.t}
          </div>;
        })}
      </div>
    </div>
  );
};
const FIX = 'cargo fix --edition --allow-no-vcs';
const R_AT: [number, number][] = [[0, 3], [5, 8], [5, 18], [6, 19]];
export const S0703: React.FC = () => {
  const S = useS();
  const at = (c: string, d = 0) => S.at(c, d);
  const hops: [number, number][] = [[at('you', 4), 1], [at('one', 50), 2], [at('step', 10), 3]];
  const {cx, depth} = trip(S.f, hops);
  const cxl = trip(S.f - 4, hops).cx;
  const swing = Math.max(0, Math.min(12, (cx - cxl) * 0.8)); // the shade trails the move, away from the bookmark
  const yr = cx < (VOLS[0].cx + VOLS[1].cx) / 2 ? 2015 : cx < (VOLS[1].cx + VOLS[2].cx) / 2 ? 2018 : cx < (VOLS[2].cx + VOLS[3].cx) / 2 ? 2021 : 2024;
  const fixAt = (k: number) => at('four', k * 10);
  const fixes = [0, 1, 2, 3].filter(k => S.f >= fixAt(k)).length;
  const ins = R_AT.map(([line, col], k) => ({line, col, len: 2, p: smooth(S.lin(fixAt(k), 8)), show: smooth(S.lin(fixAt(k), 8)), color: R.fn, glow: S.on(fixAt(k)) ? Math.max(0, 1 - S.lin(fixAt(k), 30, 8)) : 0}));
  const lines: TL[] = [
    {t: FIX, at: at('run'), cmd: true}, {t: MIG_15, at: at('run', 40)}, {t: FIXED_4, at: at('four', 34)},
    {t: 'cargo run -q', at: at('prints', -12), cmd: true}, {t: OUT_42, at: at('prints')},
    {t: FIX, at: at('one', 8), cmd: true}, {t: MIG_18, at: at('one', 34)},
    {t: FIX, at: at('step', -14), cmd: true}, {t: MIG_21, at: at('step', 4)},
    {t: 'cargo run -q', at: at('step', 30), cmd: true}, {t: OUT_42, at: at('step', 38)},
  ];
  const hand = S.on('you', -6) && !S.on('you', 52) ? Math.min(S.ease('you', 8, -6), 1 - S.lin('you', 8, 44)) : 0;
  const edLine = yr === 2015 ? TOML[EL] : yr === 2018 ? ED_2018 : yr === 2021 ? ED_2021 : ED_2024;
  const keyHi = S.ease('key', 10) * (1 - S.lin('you', 10, 10));
  const edFlash = S.on('you', 20) ? Math.max(0, 1 - S.lin(S.f >= hops[2][0] + 20 ? hops[2][0] + 20 : S.f >= hops[1][0] + 20 ? hops[1][0] + 20 : at('you', 20), 30)) : 0;
  return (<>
    <H at="hand">cargo fix, one edition at a time</H>
    <Shelf cx={cx} depth={depth} year={yr} lamp={1} swing={swing} lampX={cxl} hand={hand} />
    <Code code={ASYNC_FIXED} x={CX} y={CY} s={CS} ed={yr} title="src/main.rs" border={ED[yr]} ins={ins} />
    <Toml lines={tomlWith(edLine)} x={TX} y={TY} w={420} s={TS} lineStyle={i => i === EL ? {background: keyHi > 0 ? rgba(C.slate, 0.4 * keyHi) : rgba(ED[yr], 0.4 * edFlash), borderRadius: 4} : undefined} />
    <Lab x={TX + 300} y={tomlY(TY, TS, EL) + 4} s={22} c={C.dim} o={keyHi}>left alone</Lab>
    {S.f >= hops[1][0] + 22 ? <Illus x={TX + 420 - 190} y={TY + 314} t="for example" o={S.ease(hops[1][0] + 22, 10)} /> : null}
    <Scroll x={CX} y={606} w={720} lines={lines} />
    <Illus x={CX + 730} y={614} t="output trimmed" o={S.ease('run', 10, 40)} />
    {/* the fix counter */}
    <div style={{position: 'absolute', left: 840, top: 680, width: 220, opacity: S.ease('four', 10, -6)}}>
      <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.dim, textAlign: 'center'}}>fixes</div>
      <div style={{fontFamily: mono, fontSize: 96, fontWeight: 700, color: C.green, textAlign: 'center', lineHeight: 1.1, transform: `scale(${1 + 0.15 * Math.max(0, 1 - S.lin(fixAt(Math.max(0, fixes - 1)), 8))})`}}>{fixes}</div>
    </div>
    <Lab x={840} y={850} w={330} center s={24} c={C.text} o={S.ease('you', 10, 30) * (1 - S.lin('one', 10))}>you change the key</Lab>
    <Lab x={840} y={850} w={330} center s={24} c={C.text} o={S.ease('one', 10, 10)}>one edition at a time</Lab>
  </>);
};
void path;
