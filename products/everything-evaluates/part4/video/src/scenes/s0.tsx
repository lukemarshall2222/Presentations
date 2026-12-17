// Scenes for section 0: Cold open and refresher (S0-1 … S0-4)
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, H, Svg} from '../kit';
import {LeanCard, Info} from '../lean';
import {Illus} from '../fx';
import {Glyphs, Bed, G, SortLine, sortLayout, Frisket, Press, Case, Cap, Lit, L, txt, lerp, clamp01, bump, useE, Mark} from '../motifs';

// ================================================================ S0-1 The same thing, in fewer words
export const F01: React.FC = () => {
  const S = useS();
  const e = useE();
  const BX = 100, BY = 270, s = 34, cw = s * 0.6, lh = s * 1.45, PX = BX + 24, PY = BY + 18;
  // the hellbox
  const HX = 700, HY = 640, HW = 560, HH = 230;
  const hb = e('s1', 18);
  const pos = (ln: number, col: number) => ({x: PX + col * cw, y: PY + ln * lh});
  // a piece lifting out and dropping into the hellbox at (tx, ty)
  const drop = (k: string, ln: number, col: number, tx: number, ty: number, dur = 18) => {
    const p = e(k, dur);
    const a = pos(ln, col);
    return {dx: (tx - a.x) * p, dy: (ty - a.y) * p - 70 * bump(p), scale: lerp(1, 0.72, p), p};
  };
  const shortB = e('19.52s', 14);
  const pieceDim = 1 - 0.55 * shortB;
  const d1 = drop('4.96s', 0, 11, HX + 30, HY + 12);
  const d2a = drop('5.80s', 0, 22, HX + 290, HY + 12);
  const d2b = drop('5.80s', 0, 34, HX + 420, HY + 12);
  const d3a = drop('6.72s', 0, 42, HX + 30, HY + 62);
  const d3b = drop('6.72s', 1, 2, HX + 120, HY + 62);
  const mv = e('5.80s', 18);
  const close = e('7.04s', 14);
  const g: G[] = [
    {t: 'def length', a: [0, 0]},
    {t: '{α : Type}', a: [0, 11], dx: d1.dx, dy: d1.dy, scale: d1.scale, o: d1.p > 0.95 ? pieceDim : 1},
    {t: '(xs : ', a: [0, 22], dx: d2a.dx, dy: d2a.dy, scale: d2a.scale, o: d2a.p > 0.95 ? pieceDim : 1},
    {t: ')', a: [0, 34], dx: d2b.dx, dy: d2b.dy, scale: d2b.scale, o: d2b.p > 0.95 ? pieceDim : 1},
    {t: 'List α', a: [0, 28], b: [0, 13], p: mv, glow: S.on('2.24s') && !S.on('s1') ? S.lin('2.24s', 8) : 0, gc: C.teal},
    {t: ':', a: [0, 36], b: [0, 11], p: mv},
    {t: '→', a: [0, 20], o: mv},
    {t: 'Nat', a: [0, 38], b: [0, 22], p: mv},
    {t: ':=', a: [0, 42], dx: d3a.dx, dy: d3a.dy, scale: d3a.scale, o: d3a.p > 0.95 ? pieceDim : 1},
    {t: 'match xs with', a: [1, 2], dx: d3b.dx, dy: d3b.dy, scale: d3b.scale, o: d3b.p > 0.95 ? pieceDim : 1},
    {t: '| [] => 0', a: [2, 2], b: [1, 2], p: close},
    {t: '| y :: ys => Nat.succ (length ys)', a: [3, 2], b: [2, 2], p: close},
  ];
  // fun x => x + 1, on the right
  const FX = 1180, FY = 330, fs = 64, fcw = fs * 0.6;
  const fpos = (col: number) => ({x: FX + col * fcw, y: FY});
  const fdrop = (col: number, tx: number, ty: number) => {
    const p = e('14.56s', 20);
    const a = fpos(col);
    return {dx: (tx - a.x) * p, dy: (ty - a.y) * p - 90 * bump(p), scale: lerp(1, 0.5, p), p};
  };
  const f1 = fdrop(0, HX + 30, HY + 108), f2 = fdrop(4, HX + 110, HY + 108), f3 = fdrop(6, HX + 160, HY + 108);
  const dot = e('15.20s', 10);
  const par = e('16.20s', 14);
  const shift = -8 * par;
  const fg: G[] = [
    {t: 'fun', a: [0, 0], dx: f1.dx, dy: f1.dy, scale: f1.scale, glow: S.on('12.20s') && !S.on('14.56s') ? S.lin('12.20s', 8) : 0, gc: C.violet, o: f1.p > 0.95 ? pieceDim : 1},
    {t: 'x', a: [0, 4], dx: f2.dx, dy: f2.dy, scale: f2.scale, glow: S.on('12.80s') && !S.on('14.56s') ? S.lin('12.80s', 8) : 0, o: f2.p > 0.95 ? pieceDim : 1},
    {t: '=>', a: [0, 6], dx: f3.dx, dy: f3.dy, scale: f3.scale, o: f3.p > 0.95 ? pieceDim : 1},
    {t: 'x', a: [0, 9 + shift], o: 1 - dot},
    {t: '·', a: [0, 9 + shift], o: dot, c: C.gold},
    {t: '+ 1', a: [0, 11 + shift]},
    {t: '(', a: [0, 8 + shift], o: par, dy: (1 - par) * -30},
    {t: ')', a: [0, 14 + shift], o: par, dy: (1 - par) * -30},
  ];
  const funIn = S.on('9.28s') ? S.sp('9.28s') : 0;
  // the line of sorts
  const sl = sortLayout(['t', 'e', 'x', 't'], 1480 + 20, 54, 6);
  const fr = e('28.16s', 18);
  return (
    <>
      <H color={C.blue} at="0.40s">The same thing, in fewer words</H>
      {S.on('0.40s') ? (
        <div style={{position: 'absolute', inset: 0, opacity: S.lin('0.40s', 10), transform: `translateY(${(1 - S.ease('0.40s', 14)) * 30}px)`}}>
          <Bed x={BX} y={BY} w={960} h={lerp(4, 3, close) * lh + 36} border={shortB > 0 ? rgba(C.green, 0.4 + 0.6 * shortB) : C.line} />
        </div>
      ) : null}
      {/* the hellbox, behind the pieces */}
      {hb > 0 ? (
        <div style={{position: 'absolute', left: HX, top: HY + (1 - hb) * 80, width: HW, height: HH, opacity: hb}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: '10px 10px 18px 18px', background: rgba(C.orange, 0.1), border: `3px solid ${rgba(C.orange, 0.75)}`, borderTop: `3px dashed ${rgba(C.orange, 0.5)}`}} />
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 52, borderRadius: '0 0 18px 18px', background: rgba(C.orange, 0.2), borderTop: `2px solid ${rgba(C.orange, 0.6)}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <span style={{...txt(30, 800, C.text), opacity: e('21.92s', 12)}}>left out</span>
          </div>
        </div>
      ) : null}
      {hb > 0 ? <Illus x={HX + HW + 20} y={HY + HH - 40} at="s1" /> : null}
      {S.on('0.40s') ? <div style={{position: 'absolute', inset: 0, opacity: S.lin('0.40s', 10), transform: `translateY(${(1 - S.ease('0.40s', 14)) * 30}px)`}}><Glyphs x={PX} y={PY} s={s} g={g} /></div> : null}
      {funIn > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: Math.min(1, funIn * 1.5)}}>
          <div style={{position: 'absolute', left: FX - 30, top: FY - 20, width: lerp(15, 7, par) * fcw + 60, height: fs * 1.45 + 40, borderRadius: 16, background: '#111318', border: `2px solid ${shortB > 0 ? rgba(C.green, 0.4 + 0.6 * shortB) : C.line}`, opacity: 1}} />
          <Glyphs x={FX} y={FY} s={fs} g={fg} />
        </div>
      ) : null}
      <In at="9.28s" x={FX} y={FY + 130} w={700} from="fade"><div style={txt(28, 600, C.dim)}>a function that adds one</div></In>
      <In at="0.40s" x={BX} y={BY + 4 * lh + 60} w={880} from="fade" out="s1"><div style={txt(28, 600, C.dim)}>counts the entries in a list</div></In>
      {/* text, and a frisket edge touching it */}
      {S.on('26.16s') ? (
        <div style={{position: 'absolute', inset: 0, opacity: S.lin('26.16s', 10)}}>
          <SortLine x={1480} y={890} chars={['t', 'e', 'x', 't']} sw={54} sh={74} />
          {fr > 0 ? <Frisket x0={1300} x1={1900} y={890} h={74} l={lerp(1360, sl[0].x - 4, fr)} r={1900} showR={0} mask={0} /> : null}
        </div>
      ) : null}
    </>
  );
};

// ================================================================ S0-2 Expressions and functions
export const F02: React.FC = () => {
  const S = useS();
  const e = useE();
  const CX = 100, CY = 290, s = 34;
  const def = 'def add1 (n : Nat) : Nat := n + 1';
  const typed = S.on('13.84s') ? Math.round(def.length * clamp01(S.lin('13.84s', 30))) : 0;
  const pr = e('24.64s', 20);
  const sheetIn = e('26.96s', 22);
  const closeP = S.on('26.96s') ? (S.f < S.at('28.32s') ? e('26.96s', 26, 8) : 1 - e('28.32s', 8)) : 0;
  return (
    <>
      <H color={C.blue} at="0.30s">A quick refresher: expressions and functions</H>
      <LeanCard x={CX} y={CY} w={900} s={s} at="4.88s" lines={[
        '#eval 1 + 2',
        {t: def.slice(0, typed), at: '13.84s'},
        {t: '#check (add1)', at: '22.64s'},
      ]} />
      <Lit x={CX} y={CY} s={s} n={1} a={6} b={11} at="6.88s" out="s1" c={C.gold} />
      <Lit x={CX} y={CY} s={s} n={2} a={9} b={18} at="17.04s" out="19.20s" c={C.teal} />
      <Lit x={CX} y={CY} s={s} n={2} a={19} b={24} at="19.20s" out="22.64s" c={C.teal} />
      <Info x={CX} y={CY + 250} w={560} s={34} at="11.36s" lines={[{t: '3', at: '11.36s'}, {t: 'add1 : Nat → Nat', at: '22.64s'}]} />
      <In at="4.88s" x={CX} y={CY + 470} w={900} from="fade" out="s1"><div style={txt(32, 600, C.dim)}>a program is an expression; running it is evaluating it</div></In>
      <In at="13.84s" x={CX} y={CY + 470} w={900} from="fade"><div style={txt(32, 600, C.dim)}>takes a <span style={{color: C.teal, fontFamily: MONO}}>Nat</span>, returns that number plus one</div></In>
      {pr > 0 ? (
        <Svg>
          <g opacity={pr} transform={`translate(0,${(1 - pr) * 40})`}>
            <Press x={1180} y={300} k={1.3} slot={e('25.68s', 10)} close={closeP} inV="7" inP={sheetIn} outV="8" outP={e('28.32s', 14)} />
          </g>
        </Svg>
      ) : null}
      {pr > 0 ? <Illus x={1220} y={820} at="24.64s" /> : null}
    </>
  );
};

// ================================================================ S0-3 Data
export const F03: React.FC = () => {
  const S = useS();
  const e = useE();
  const cellO = (k: string) => e(k, 10);
  return (
    <>
      <H color={C.violet} at="0.30s">A quick refresher: data</H>
      {/* constructors and match */}
      <In at="3.44s" x={0} y={0} out="15.64s">
        <Case x={120} y={380} w={560} h={230} card="Point.mk" s={48} cells={[{v: '4.3', tag: 'x', vo: cellO('6.48s')}, {v: '3.4', tag: 'y', vo: cellO('7.12s')}]} />
        <Illus x={120} y={640} />
      </In>
      <LeanCard x={780} y={330} w={760} s={40} at="9.60s" out="15.64s" lines={['match n with', '| Nat.zero => true', '| Nat.succ k => false']}
        hl={[{at: '11.48s', a: 3, b: 3, c: C.violet}]} marks={[{at: '12.88s', line: 3, a: 11, b: 12, c: C.gold}]} />
      <In at="11.48s" x={0} y={0} out="15.64s">
        <Case x={1420} y={660} w={320} h={170} card="Nat.succ" s={40} cells={[{v: 'k', tag: ''}]} glow={1} />
      </In>
      <In at="12.88s" x={780} y={600} w={600} from="fade" out="15.64s"><div style={txt(36, 600, C.dim)}><span style={{color: C.gold, fontFamily: MONO}}>k</span> names what's inside</div></In>
      {/* lists */}
      {[2, 3, 5, 7].map((v, i) => (
        <In key={i} at="15.64s" d={i * 4} x={0} y={0} out="25.20s">
          <Case x={120 + i * 320} y={400} w={280} h={190} card="::" s={46} lift={i === 0 ? 36 * e('21.32s', 14) : 0} cells={[{v: String(v)}, {v: <span style={txt(34, 700, C.dim)}>→</span>}]} />
        </In>
      ))}
      <In at="17.44s" x={0} y={0} out="25.20s"><Case x={1400} y={400} w={190} h={190} card="[]" s={46} cells={[{v: ''}]} /></In>
      <In at="15.64s" x={1640} y={420} out="25.20s"><Illus x={0} y={0} /></In>
      <In at="18.40s" x={120} y={680} w={1600} out="25.20s"><L t="[2, 3, 5, 7]" s={56} /><span style={txt(36, 600, C.dim)}>{'    '}writes the whole chain</span></In>
      <In at="21.32s" x={120} y={790} w={1600} out="25.20s"><L t="2 :: [3, 5, 7]" s={56} /><span style={txt(36, 600, C.dim)}>{'    '}adds one entry to the front</span></In>
      {/* implicit arguments */}
      <LeanCard x={120} y={420} w={1300} s={46} at="25.20s" out="36.32s" lines={['def length {α : Type} (xs : List α) : Nat']} />
      <Lit x={120} y={420} s={46} n={1} a={11} b={21} at="25.20s" out="36.32s" c={C.teal} />
      <In at="28.00s" x={120} y={600} w={1400} from="fade" out="36.32s">
        <div style={{display: 'inline-block', padding: '14px 28px', borderRadius: 14, border: `3px solid ${C.teal}`, background: rgba(C.teal, 0.12), ...txt(42, 700, C.teal)}}>implicit: Lean works <span style={{fontFamily: MONO}}>α</span> out</div>
      </In>
      {/* Option and pairs */}
      <In at="36.32s" x={0} y={0}>
        <Case x={120} y={420} w={300} h={220} card="some" s={48} cells={[{v: '2'}]} />
        <Case x={470} y={420} w={240} h={220} card="none" s={48} cells={[{v: ''}]} />
        <div style={{position: 'absolute', left: 120, top: 690, ...txt(36, 600, C.dim)}}>an <span style={{fontFamily: MONO, color: C.teal}}>Option</span>: some value, or none</div>
      </In>
      <In at="39.44s" x={0} y={0}>
        <Case x={960} y={420} w={600} h={220} card="Prod.mk" s={48} cells={[{v: '"five"'}, {v: '5'}]} />
        <div style={{position: 'absolute', left: 960, top: 680}}><L t="String × Int" s={44} /></div>
        <div style={{position: 'absolute', left: 960, top: 750, ...txt(36, 600, C.dim)}}>a pair: two values at once</div>
      </In>
      {S.on('36.32s') ? <Illus x={1610} y={440} at="36.32s" /> : null}
    </>
  );
};

// ================================================================ S0-4 Saying It Shorter
export const F04: React.FC = () => {
  const S = useS();
  const e = useE();
  const roll = e('0.88s', 34);
  const bx = lerp(-160, 2080, roll);
  const lines = [
    {t: 'Strings and slices', c: C.gold, at: '2.48s'},
    {t: 'Less to write', c: C.teal, at: '7.12s'},
    {t: 'Naming and matching', c: C.violet, at: '11.76s'},
    {t: 'Functions without names, and namespaces', c: C.blue, at: '17.28s'},
  ];
  const tk = e('20.40s', 12);
  const tkt = S.on('s1') ? S.sp('s1') : 0;
  return (
    <>
      {/* title revealed in the brayer's wake */}
      <div style={{position: 'absolute', left: 0, top: 120, width: 1920, height: 230, clipPath: `inset(0 ${1920 - clamp01((bx + 40) / 1920) * 1920}px 0 0)`}}>
        <div style={{textAlign: 'center', ...txt(120, 800, C.text), letterSpacing: -1}}>Saying It Shorter</div>
        <div style={{textAlign: 'center', ...txt(44, 500, C.dim), marginTop: 6}}>shorthand in Lean, and when to use it</div>
      </div>
      {roll > 0 && roll < 1 ? (
        <Svg>
          <g transform={`translate(${bx},200)`}>
            <line x1={0} y1={0} x2={0} y2={-120} stroke={C.slate} strokeWidth={8} strokeLinecap="round" />
            <rect x={-12} y={-150} width={24} height={50} rx={10} fill={C.orange} />
            <rect x={-40} y={-10} width={80} height={170} rx={30} fill="#1b1d22" stroke={C.slate} strokeWidth={4} />
          </g>
        </Svg>
      ) : null}
      {tkt > 0 ? (
        <div style={{position: 'absolute', left: 460, top: 410 + (1 - tkt) * 50, width: 1000, height: 480, opacity: Math.min(1, tkt * 1.5), borderRadius: 10, background: rgba(C.text, 0.07), border: `2px solid ${rgba(C.text, 0.35)}`, boxShadow: '0 18px 40px rgba(0,0,0,0.45)'}}>
          <div style={{position: 'absolute', left: '50%', top: -16, width: 26, height: 26, marginLeft: -13, borderRadius: 99, background: C.red, boxShadow: '0 3px 6px rgba(0,0,0,0.5)'}} />
          <div style={{position: 'absolute', left: 40, top: 26, ...txt(26, 800, C.dim), letterSpacing: 3, textTransform: 'uppercase'}}>Job ticket</div>
          {lines.map((l, i) => {
            const p = e(l.at, 14);
            return (
              <div key={i} style={{position: 'absolute', left: 40, right: 40, top: 90 + i * 92, height: 80, borderBottom: `2px solid ${rgba(C.text, 0.22)}`, display: 'flex', alignItems: 'center', gap: 22}}>
                <span style={txt(34, 700, C.dim, true)}>{i + 1}</span>
                <span style={{...txt(40, 700, l.c), opacity: p, transform: `translateX(${(1 - p) * -20}px)`}}>{l.t}</span>
                {i === 0 && tk > 0 ? <span style={{marginLeft: 'auto', ...txt(48, 800, C.gold), opacity: tk, transform: `scale(${0.6 + 0.4 * tk})`}}>✓</span> : null}
              </div>
            );
          })}
        </div>
      ) : null}
      {tkt > 0 ? <Illus x={1490} y={430} at="s1" /> : null}
    </>
  );
};
