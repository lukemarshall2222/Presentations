// Chapter 0 (opening) and the first half of chapter 1: S0001 to S0105.
import React from 'react';
import {tile} from '@remotion/effects/tile';
import {C, FONT, MONO, In, Svg, rgba, useS} from '../kit';
import {W, Fx, IllusNote, Lb, Txt, CodeBox, lineY, H, SYM, PaintCanvas, TileSq, PlainFloor, TILE, TILE_IN, FLOOR_C, tileAt, lerp, clamp01,
  EXP_HEAD, EXP_FN, EXP_ADD, EXP_MUL} from './_shared';
import {POW, TALLY} from '../model';

// ---------------------------------------------------------------- S0001 Two calculations, one algorithm
const PW = 560, PH = 560, PY = 250;
const Panel: React.FC<{x: number; title: string; sub: string; children?: React.ReactNode; o?: number; scale?: number; ox?: number; oy?: number}> = ({x, title, sub, children, o = 1, scale = 1, ox = 0, oy = 0}) => (
  <div style={{position: 'absolute', left: x, top: PY, width: PW, height: PH, opacity: o, transform: `scale(${scale})`, transformOrigin: `${ox}px ${oy}px`, boxSizing: 'border-box',
    borderRadius: 22, border: `2px solid ${C.line}`, background: rgba(C.panel, 0.88), padding: '22px 30px', color: C.text}}>
    <div style={{fontFamily: FONT, fontSize: 46, fontWeight: 800, color: C.text}}>{title}</div>
    <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim, marginTop: 2}}>{sub}</div>
    {children}
  </div>
);
const fmt = (n: number) => n.toLocaleString('en-US');
export const S0001: React.FC = () => {
  const S = useS();
  const slide = S.ease('same', 26);
  const fold = S.ease('same', 22, 70);
  const pulse = (k: number) => (S.on('same', 26 + k * 10) ? Math.max(0, 1 - (S.f - S.at('same', 26 + k * 10)) / 14) : 0);
  const panelO = 1 - fold;
  const lx = lerp(150, 400, slide), rx = lerp(1210, 960, slide);
  const fx = S.on('copies');
  const R = lerp(TILE * 0.62, 1500, S.ease('copies', 70, 4));
  const labelsO = (k: number) => S.lin('copies', 14, 80 + k * 10);
  const tiles: {i: number; j: number; a: string; b: string; ill?: boolean}[] = [
    {i: -3, j: -1, a: 'int, ×', b: ''}, {i: 2, j: -1, a: 'int, +', b: ''},
    {i: -2, j: 1, a: 'strings,', b: 'concatenation', ill: true}, {i: 3, j: 1, a: '2×2 matrices,', b: 'product', ill: true},
  ];
  return (
    <>
      {/* the two panels */}
      {panelO > 0 ? <>
        <Panel x={lx} title="3¹³" sub="by repeated squaring" o={panelO * S.lin('left', 10)} scale={1 - 0.75 * fold} ox={FLOOR_C.x - lx} oy={FLOOR_C.y - PY}>
          <div style={{marginTop: 14, fontFamily: FONT, fontSize: 26, color: C.dim}}>one at a time: <span style={{color: C.text, fontWeight: 700}}>12 multiplications</span></div>
          <div style={{marginTop: 16, display: 'grid', gridTemplateColumns: '210px 76px 1fr', rowGap: 8, fontFamily: MONO, fontSize: 32, color: C.text}}>
            {['p', 'q', 'r'].map(h => <div key={h} style={{color: C.slate, fontWeight: 700}}>{h}</div>)}
            {POW.map((s, k) => {
              const o = k === 0 ? S.lin('sq', 8) : S.lin('sq', 8, 14 + k * 18);
              const lit = pulse(k);
              return <React.Fragment key={k}>
                {[fmt(s.p), String(s.q), fmt(s.r)].map((v, c) => <div key={c} style={{opacity: o, color: lit > 0 ? C.gold : C.text, fontSize: 32}}>{v}</div>)}
              </React.Fragment>;
            })}
          </div>
          <div style={{marginTop: 12, fontFamily: FONT, fontSize: 26, color: W.proved, fontWeight: 700, opacity: S.lin('sq', 10, 100)}}>4 turns of a loop</div>
        </Panel>
        <Panel x={rx} title="7 × 13" sub="by halving and doubling" o={panelO * S.lin('right', 10)} scale={1 - 0.75 * fold} ox={FLOOR_C.x - rx} oy={FLOOR_C.y - PY}>
          <div style={{marginTop: 62, display: 'grid', gridTemplateColumns: '120px 40px 130px', rowGap: 8, fontFamily: MONO, fontSize: 34, color: C.text}}>
            <div style={{color: C.slate, fontWeight: 700}}>halve</div><div /><div style={{color: C.slate, fontWeight: 700}}>double</div>
            {TALLY.map((t, k) => {
              const o = S.lin('right', 8, 30 + k * 16);
              const lit = pulse(k);
              const struck = !t.keep && S.on('right', 110);
              return <React.Fragment key={k}>
                <div style={{opacity: o * (struck ? 0.45 : 1), color: lit > 0 ? C.gold : C.text}}>{t.h}</div>
                <div style={{opacity: o, color: C.dim}}>|</div>
                <div style={{opacity: o * (struck ? 0.45 : 1), color: lit > 0 ? C.gold : C.text, textDecoration: struck ? 'line-through' : undefined}}>{t.d}</div>
              </React.Fragment>;
            })}
          </div>
          <div style={{marginTop: 22, fontFamily: MONO, fontSize: 30, color: W.proved, fontWeight: 700, opacity: S.lin('right', 10, 130)}}>7 + 28 + 56 = 91</div>
        </Panel>
      </> : null}
      {S.on('same', 26) && !S.on('same', 72) ? <Lb at="same" d={26} x={510} y={850} w={900} s={30} c={C.gold} wt={700} center o={1 - S.lin('same', 10, 62)}>row by row, the same moves</Lb> : null}
      {/* the folded tile, then the floor */}
      {S.on('same', 70) && !fx ? <TileSq x={FLOOR_C.x} y={FLOOR_C.y} o={fold} /> : null}
      {fx ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, color: C.text,
          WebkitMaskImage: `radial-gradient(circle ${R}px at ${FLOOR_C.x}px ${FLOOR_C.y}px, black 82%, transparent 100%)`,
          maskImage: `radial-gradient(circle ${R}px at ${FLOOR_C.x}px ${FLOOR_C.y}px, black 82%, transparent 100%)`}}>
          <Fx x={20} y={130} w={1880} h={900} effects={[tile({horizontal: true, vertical: true})]}>
            {/* one tile with a near-transparent margin, so tile's bounds include the gap */}
            <div style={{position: 'absolute', left: FLOOR_C.x - 20 - TILE / 2, top: FLOOR_C.y - 130 - TILE / 2, width: TILE, height: TILE, background: 'rgba(10,15,31,0.016)'}} />
            <TileSq x={FLOOR_C.x - 20} y={FLOOR_C.y - 130} />
          </Fx>
        </div>
      ) : null}
      {tiles.map((t, k) => {
        const o = labelsO(k);
        if (o <= 0) return null;
        const c = tileAt(t.i, t.j);
        return <div key={k} style={{position: 'absolute', left: c.x - 150, top: c.y - 50, width: 300, opacity: o, display: 'flex', justifyContent: 'center', color: C.text}}>
          <div style={{background: rgba(C.bg, 0.92), border: `2px ${t.ill ? 'dashed' : 'solid'} ${t.ill ? C.dim : W.proved}`, borderRadius: 12, padding: '6px 14px', textAlign: 'center'}}>
            <div style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>{t.a}</div>
            {t.b ? <div style={{fontFamily: MONO, fontSize: 24, color: C.text, whiteSpace: 'nowrap'}}>{t.b}</div> : null}
            {t.ill ? <div style={{fontFamily: FONT, fontSize: 24, fontStyle: 'italic', color: C.dim}}>illustration</div> : null}
          </div>
        </div>;
      })}
    </>
  );
};

// ---------------------------------------------------------------- S0002 Toolkit card (pen plotter)
const TK_ROWS: {k: string; code: string; gloss: string}[] = [
  {k: 'mod', code: 'module M … end   use int.Int', gloss: 'bring a module in'},
  {k: 'con', code: 'requires { … }   ensures { … }', gloss: "the caller's duty, the function's promise"},
  {k: 'loop', code: 'invariant { … }   variant { … }', gloss: 'true every turn; shrinks, stays ≥ 0'},
  {k: 'lem', code: 'let rec lemma f … ensures { P }', gloss: 'the recursive call is the induction step'},
];
const TK = {x: 300, y: 250, w: 1320, h: 620, row: 128, top: 120};
export const S0002: React.FC = () => {
  const S = useS();
  const shrink = S.ease('lem', 26, 175);
  // carriage: which row and how far across
  let cy = TK.y + 70, px = TK.x + 40;
  TK_ROWS.forEach((r, i) => {
    if (S.on(r.k)) { cy = lerp(cy, TK.y + TK.top + i * TK.row + 106, S.ease(r.k, 10)); px = lerp(TK.x + 40, TK.x + TK.w - 60, S.lin(r.k, 34, 8)); }
  });
  const park = S.ease('lem', 18, 140);
  const carriageY = lerp(cy, TK.y + TK.h - 30, park);
  const penX = lerp(px, TK.x + TK.w - 40, park);
  return (
    <>
      <PlainFloor o={0.5 * (1 - S.lin(0, 24))} />
      <div style={{position: 'absolute', left: TK.x, top: TK.y, width: TK.w, height: TK.h, transform: `translate(${shrink * (1500 - TK.x - 0)}px, ${shrink * (60 - TK.y)}px) scale(${1 - 0.7 * shrink})`,
        transformOrigin: '0 0', color: C.text, opacity: S.lin(0, 14)}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 24, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(C.teal, 0.5)}`, borderTop: `6px solid ${C.teal}`, boxShadow: '0 20px 50px rgba(0,0,0,0.45)'}} />
        <div style={{position: 'absolute', left: 40, top: 30, fontFamily: FONT, fontSize: 44, fontWeight: 800, color: C.text}}>Toolkit</div>
        <div style={{position: 'absolute', left: 250, top: 42, fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim}}>four ideas this video leans on</div>
        {TK_ROWS.map((r, i) => {
          const rev = S.on(r.k) ? S.lin(r.k, 34, 8) : 0;
          return <div key={r.k} style={{position: 'absolute', left: 40, top: TK.top + i * TK.row, width: TK.w - 80, height: TK.row - 14, overflow: 'hidden', color: C.text}}>
            <div style={{width: `${rev * 100}%`, overflow: 'hidden', whiteSpace: 'nowrap'}}>
              <div style={{fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.teal, whiteSpace: 'pre'}}>{r.code}</div>
              <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.text, marginTop: 6}}>{r.gloss}</div>
            </div>
          </div>;
        })}
        {/* the plotter: a gantry across the card and a pen carriage */}
        {shrink < 0.5 ? <>
          <div style={{position: 'absolute', left: 10, top: carriageY - TK.y - 6, width: TK.w - 20, height: 12, borderRadius: 6, background: rgba(C.slate, 0.55), opacity: 1 - shrink * 2}} />
          <div style={{position: 'absolute', left: penX - TK.x - 22, top: carriageY - TK.y - 30, width: 44, height: 60, borderRadius: 8, background: C.slate, border: `3px solid ${C.text}`, opacity: 1 - shrink * 2}}>
            <div style={{position: 'absolute', left: 16, top: 56, width: 6, height: 18, background: C.teal, borderRadius: 3}} />
          </div>
        </> : null}
      </div>
    </>
  );
};

// ---------------------------------------------------------------- S0101 Three declared symbols
const S11 = {x: 80, y: 250, size: 26};
export const S0101: React.FC = () => {
  const S = useS();
  const steps: [string, number][] = [['mod', 3], ['t', 4], ['one', 5], ['mul', 6], ['neutral', 7], ['assoc', 8]];
  let shown = 0, cur = 0;
  for (const [k, n] of steps) if (S.on(k)) { shown = n; cur = n; }
  const hl = cur >= 4 ? [cur] : cur ? [1, 2, 3] : [];
  const split = S.ease('two', 18);
  return (
    <>
      <H color={SYM.t}>A module with holes</H>
      <CodeBox x={S11.x} y={S11.y} code={EXP_HEAD} size={S11.size} title="module Exp" tag="copied from the source" show={shown / 8} hl={hl} hlColor={cur === 4 ? SYM.t : cur === 5 ? SYM.one : cur === 6 ? SYM.mul : W.unknown} />
      <PaintCanvas x={1290} y={250} draw={{t: S.lin('t', 14), one: S.lin('one', 14), mul: S.lin('mul', 14)}} />
      <Lb at="t" d={10} x={1290} y={556} s={24} c={C.dim} it>declared, not defined: outlines only</Lb>
      {/* the colour key */}
      <In at="ax" x={1240} y={610} w={600} from="fade">
        <div style={{border: `2px solid ${C.line}`, borderRadius: 14, background: rgba(C.panel, 0.85), padding: '16px 20px', color: C.text, minHeight: 250}}>
          <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.dim, fontStyle: 'italic'}}>any colour may be used, provided:</div>
          <div style={{position: 'relative', height: 92, marginTop: 10, opacity: S.lin('neutral', 10)}}>
            <div style={{position: 'absolute', left: 0, top: 0, fontFamily: MONO, fontSize: 25, color: C.text, opacity: 1 - split}}>1. mul one x = x = mul x one</div>
            <div style={{position: 'absolute', left: 0, top: lerp(0, 0, split), fontFamily: MONO, fontSize: 25, color: C.text, opacity: split}}>1a. mul one x = x</div>
            <div style={{position: 'absolute', left: 0, top: lerp(0, 40, split), fontFamily: MONO, fontSize: 25, color: C.text, opacity: split}}>1b. x = mul x one</div>
          </div>
          <div style={{fontFamily: MONO, fontSize: 25, color: C.text, opacity: S.lin('assoc', 10), marginTop: 6}}>2. mul x (mul y z)<br />&nbsp;&nbsp;&nbsp;= mul (mul x y) z</div>
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0102 What the two laws allow (a mobile)
export const S0102: React.FC = () => {
  const S = useS();
  const g = S.ease('other', 34);
  // A: x (y z)   B: (x y) z.  Weights keep their order.
  const top = {x: 960, y: 330};
  const wx = [lerp(700, 740, g), lerp(1100, 1020, g), lerp(1280, 1250, g)];
  const sub = {x: lerp(1190, 880, g), y: 560};
  const leftEnd = lerp(700, 880, g), rightEnd = lerp(1190, 1250, g);
  const barY = 430;
  const hookO = S.lin('neutral', 12);
  const sway = S.on('other') && !S.on('other', 40) ? Math.sin((S.f - S.at('other')) / 5) * 3 * (1 - S.lin('other', 40)) : 0;
  const weight = (x: number, y: number, l: string) => (
    <g key={l}>
      <circle cx={x} cy={y} r={46} fill={rgba(SYM.t, 0.3)} stroke={SYM.t} strokeWidth={4} />
      <text x={x} y={y + 13} textAnchor="middle" fontFamily={MONO} fontSize={40} fontWeight={700} fill={C.text}>{l}</text>
    </g>
  );
  const subLeft = lerp(1100, 740, g), subRight = lerp(1280, 1020, g);
  return (
    <>
      <H color={SYM.mul}>What the two laws allow</H>
      <Svg>
        <g opacity={S.lin('assoc', 14)} transform={`rotate(${sway} ${top.x} ${top.y})`}>
          <line x1={top.x} y1={250} x2={top.x} y2={barY} stroke={C.slate} strokeWidth={3} />
          <circle cx={top.x} cy={250} r={8} fill={C.slate} />
          {/* top bar: from the single weight's string to the sub-mobile's string */}
          <line x1={Math.min(leftEnd, top.x - 80)} y1={barY} x2={Math.max(rightEnd, top.x + 80) + hookO * 120} y2={barY} stroke={SYM.mul} strokeWidth={9} strokeLinecap="round" />
          {/* single weight's string */}
          {g < 0.5 ? <line x1={leftEnd} y1={barY} x2={wx[0]} y2={680} stroke={C.slate} strokeWidth={3} opacity={1 - g * 2} /> : <line x1={rightEnd} y1={barY} x2={wx[2]} y2={680} stroke={C.slate} strokeWidth={3} opacity={g * 2 - 1} />}
          {/* sub-mobile */}
          <line x1={sub.x} y1={barY} x2={sub.x} y2={sub.y} stroke={C.slate} strokeWidth={3} />
          <line x1={subLeft} y1={sub.y} x2={subRight} y2={sub.y} stroke={SYM.mul} strokeWidth={7} strokeLinecap="round" />
          <line x1={subLeft} y1={sub.y} x2={subLeft} y2={720} stroke={C.slate} strokeWidth={3} />
          <line x1={subRight} y1={sub.y} x2={subRight} y2={720} stroke={C.slate} strokeWidth={3} />
          {weight(wx[0], lerp(726, 766, g), 'x')}
          {weight(wx[1], 766, 'y')}
          {weight(wx[2], lerp(766, 726, g), 'z')}
          {/* the empty hook: one */}
          {hookO > 0 ? <g opacity={hookO}>
            <line x1={Math.max(rightEnd, top.x + 80) + 120} y1={barY} x2={Math.max(rightEnd, top.x + 80) + 120} y2={520} stroke={C.slate} strokeWidth={3} />
            <path d={`M${Math.max(rightEnd, top.x + 80) + 120},520 q0,26 -16,26 q-14,0 -14,-14`} fill="none" stroke={SYM.one} strokeWidth={5} strokeLinecap="round" />
            <text x={Math.max(rightEnd, top.x + 80) + 150} y={560} fontFamily={MONO} fontSize={32} fontWeight={700} fill={SYM.one}>one</text>
          </g> : null}
        </g>
      </Svg>
      {/* the two groupings */}
      <Lb at="assoc" d={10} x={150} y={420} s={30} mono c={C.text} o={1 - 0.6 * g}>mul x (mul y z)</Lb>
      <Lb at="other" d={20} x={150} y={480} s={30} mono c={C.gold}>= mul (mul x y) z</Lb>
      <Lb at="other" d={34} x={150} y={540} s={26} c={C.dim} it>same order, same balance</Lb>
      <Lb at="neutral" d={12} x={150} y={620} s={26} c={SYM.one} it>an empty hook: the balance doesn't move</Lb>
      <Lb at="monoid" x={1420} y={250} s={56} wt={800} c={C.text}>a monoid</Lb>
      <Lb at="monoid" d={8} x={1420} y={326} w={440} s={26} c={C.dim}>an associative operation and a neutral element</Lb>
      <In at="mul" x={1380} y={830} from="down"><div style={{fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.text, border: `2px solid ${W.proved}`, borderRadius: 12, padding: '6px 18px', background: rgba(W.proved, 0.12)}}>int, ×, 1</div></In>
      <In at="add" x={1620} y={830} from="down"><div style={{fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.text, border: `2px solid ${W.proved}`, borderRadius: 12, padding: '6px 18px', background: rgba(W.proved, 0.12)}}>int, +, 0</div></In>
    </>
  );
};

// ---------------------------------------------------------------- S0103 exp, the slow definition (a paper fan)
const PIV = {x: 760, y: 930};
export const S0103: React.FC = () => {
  const S = useS();
  const blades = ['mul x (', 'mul x (', 'mul x (', 'mul x ', 'one'];
  const open = (k: number) => S.ease('step', 16, k * 16);
  const opened = blades.reduce((n, _, k) => n + (open(k) > 0.5 ? 1 : 0), 0);
  const hl = S.on('both') ? [1] : S.on('var') ? [3] : S.on('req') ? [2] : S.on('step') ? [4] : S.on('zero') ? [4] : [];
  const nNow = Math.max(0, 4 - Math.max(0, opened - 1));
  const expr = blades.slice(0, opened).join('') + (opened === 5 ? ')))' : '');
  return (
    <>
      <H color={SYM.one}>exp, the slow definition</H>
      <CodeBox x={100} y={240} code={EXP_FN} size={28} title="inside Exp" tag="copied from the source" hl={hl} hlColor={S.on('var') && !S.on('both') ? C.teal : W.unknown} o={S.lin('code', 10)} />
      <Lb at="zero" x={1240} y={500} s={30} mono c={C.dim}>exp x 0 = one</Lb>
      <Lb at="step" x={1240} y={560} s={30} mono c={C.text}>exp x 4 =</Lb>
      {S.on('step') ? <Txt x={1240} y={610} s={28} mono c={C.text}>{expr || ' '}</Txt> : null}
      <Svg>
        {S.on('step') ? <>
          {blades.map((b, k) => {
            const a = lerp(-90, -160 + k * 35, open(k));
            const rad = (a * Math.PI) / 180;
            const L = 330, tx = PIV.x + Math.cos(rad) * (L + 40 + 44 * Math.abs(Math.cos(rad))), ty = PIV.y + Math.sin(rad) * (L + 40);
            return <g key={k} opacity={S.lin('step', 8, k * 16)}>
              <g transform={`rotate(${a} ${PIV.x} ${PIV.y})`}>
                <path d={`M${PIV.x},${PIV.y - 10} L${PIV.x + L},${PIV.y - 34} L${PIV.x + L},${PIV.y + 34} L${PIV.x},${PIV.y + 10} Z`}
                  fill={k === 4 ? rgba(SYM.one, 0.55) : rgba(SYM.mul, 0.3)} stroke={k === 4 ? SYM.one : SYM.mul} strokeWidth={3} />
                {[0.35, 0.6, 0.85].map(f => <line key={f} x1={PIV.x + L * f} y1={PIV.y - 10 - 24 * f} x2={PIV.x + L * f} y2={PIV.y + 10 + 24 * f} stroke={rgba(C.text, 0.15)} strokeWidth={2} />)}
              </g>
              {open(k) > 0.6 ? <text x={tx} y={ty + 10} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={700} fill={k === 4 ? SYM.one : C.text} opacity={S.lin('step', 8, k * 16 + 10)}>{b.trim()}</text> : null}
            </g>;
          })}
          <circle cx={PIV.x} cy={PIV.y} r={34} fill={C.panel2} stroke={C.teal} strokeWidth={4 + 3 * (S.on('var') ? S.lin('var', 10) : 0)} />
          <text x={PIV.x} y={PIV.y + 11} textAnchor="middle" fontFamily={MONO} fontSize={30} fontWeight={700} fill={C.teal}>{nNow}</text>
          <text x={PIV.x + 30} y={PIV.y + 62} fontFamily={MONO} fontSize={26} fill={C.teal}>n</text>
          {opened === 5 ? <text x={PIV.x - 50} y={PIV.y + 62} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={700} fill={C.text}>)))</text> : null}
        </> : null}
      </Svg>
      <Lb at="var" d={6} x={1240} y={720} s={26} c={C.teal} it>the variant n counts down to 0: the recursion stops</Lb>
      <Lb at="both" d={6} x={1240} y={780} s={26} c={C.gold} it>let rec function: usable in code and in logic</Lb>
      <IllusNote x={1240} y={850} at="step" d={20}>n = 4</IllusNote>
    </>
  );
};

// ---------------------------------------------------------------- S0104 Lemma exp_add (a garland)
const CORD = {x0: 260, x1: 1660, y: 640};
export const S0104: React.FC = () => {
  const S = useS();
  const hl = S.on('var') ? [3] : S.on('call') ? [5] : S.on('first') ? [4] : [];
  const drops = [0, 1, 2].map(k => S.ease('step', 18, k * 28));
  const nLeft = 3 - drops.filter(d => d > 0.5).length;
  const gone = drops.reduce((a, b) => a + b, 0); // the garland re-hangs one place left per pennant gone
  const pitch = 150;
  const base = 520;
  const slot = (k: number) => k - drops.slice(0, Math.min(k, 3)).reduce((a, b) => a + b, 0);
  const knotX = base + (3 - gone) * pitch - pitch / 2;
  return (
    <>
      <H color={SYM.mul}>Lemma: exp_add</H>
      <CodeBox x={100} y={240} code={EXP_ADD} size={27} title="inside Exp" tag="copied from the source" hl={hl} o={S.lin('two', 10)} />
      <Lb at="two" d={8} x={1260} y={300} s={28} c={C.dim} it>both need induction ⇒ lemma functions</Lb>
      {S.on('first') ? <Svg>
        <g opacity={S.lin('first', 12)}>
          <path d={`M${CORD.x0},${CORD.y} Q960,${CORD.y + 40} ${CORD.x1},${CORD.y}`} fill="none" stroke={C.slate} strokeWidth={3} />
          {[0, 1, 2, 3, 4].map(k => {
            const drop = k < 3 ? drops[k] : 0;
            const x = base + slot(k) * pitch;
            const y = CORD.y + 18 + drop * 220;
            return <g key={k} opacity={1 - drop} transform={`rotate(${drop * 40} ${x} ${y})`}>
              <path d={`M${x - 52},${y} L${x + 52},${y} L${x},${y + 120} Z`} fill={rgba(SYM.t, 0.35)} stroke={SYM.t} strokeWidth={3} />
              <text x={x} y={y + 52} textAnchor="middle" fontFamily={MONO} fontSize={34} fontWeight={700} fill={C.text}>x</text>
            </g>;
          })}
          <circle cx={knotX} cy={CORD.y + 16} r={20} fill={SYM.mul} stroke={C.text} strokeWidth={2} />
          <text x={knotX} y={CORD.y - 26} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={700} fill={SYM.mul}>mul</text>
        </g>
      </Svg> : null}
      <Lb at="first" d={10} x={knotX - 290} y={800} s={28} mono c={C.text}>{`exp x n   (n = ${nLeft})`}</Lb>
      <Lb at="first" d={10} x={knotX + 24} y={800} s={28} mono c={C.text}>exp x m   (m = 2)</Lb>
      <Lb at="step" d={6} x={260} y={910} s={26} c={C.gold} it>{'one pennant off: the same fact for n − 1, the induction hypothesis'}</Lb>
      <Lb at="nothing" x={1180} y={960} s={26} c={C.dim} it>computes nothing · exists to be proved</Lb>
      <IllusNote x={1260} y={440} at="first" d={14}>n = 3, m = 2</IllusNote>
    </>
  );
};

// ---------------------------------------------------------------- S0105 Lemma exp_mul (a chocolate bar)
export const S0105: React.FC = () => {
  const S = useS();
  const snap = S.ease('power', 20);
  const off = S.ease('ind', 22);
  const sq = 78, gap = 6;
  const bx = 560, by = 560;
  const hl = S.on('ind') ? [3] : S.on('stmt') ? [4] : [];
  return (
    <>
      <H color={SYM.t}>Lemma: exp_mul</H>
      <CodeBox x={100} y={240} code={EXP_MUL} size={27} title="inside Exp" tag="copied from the source" hl={hl} />
      {S.on('stmt') ? <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: S.lin('stmt', 12), color: C.text}}>
        {[0, 1, 2].map(r => {
          const ry = by + r * (sq + gap) + snap * r * 30 + (r === 2 ? off * 0 : 0);
          const rx = bx + (r === 2 ? off * 620 : 0);
          return <div key={r} style={{position: 'absolute', left: rx, top: ry, display: 'flex', gap, opacity: r === 2 ? 1 - 0.5 * off : 1, transform: r === 2 ? `rotate(${off * -6}deg)` : undefined}}>
            {[0, 1, 2, 3].map(c => <div key={c} style={{width: sq, height: sq, borderRadius: 8, background: '#5a3a26', border: '3px solid #7a5238', boxShadow: 'inset 0 -6px 0 #4a2e1d',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 32, fontWeight: 700, color: SYM.t}}>x</div>)}
            {snap > 0.5 ? <div style={{position: 'absolute', left: 4 * (sq + gap) + 16, top: 18, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.gold, whiteSpace: 'nowrap', opacity: (snap - 0.5) * 2}}>exp x 4</div> : null}
          </div>;
        })}
        <div style={{position: 'absolute', left: 140, top: by + 90, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text, opacity: 1 - snap}}>exp x 12</div>
        <div style={{position: 'absolute', left: 140, top: by + 140, fontFamily: FONT, fontSize: 26, color: C.dim, opacity: 1 - snap, fontStyle: 'italic'}}>read square by square</div>
        {snap > 0 ? <div style={{position: 'absolute', left: 100, top: by + 80, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.gold, opacity: snap}}>exp (exp x 4) 3</div> : null}
        {snap > 0 ? <div style={{position: 'absolute', left: 100, top: by + 130, fontFamily: FONT, fontSize: 26, color: C.dim, opacity: snap, fontStyle: 'italic'}}>three pieces of four</div> : null}
        {off > 0 ? <div style={{position: 'absolute', left: bx + 620, top: by + 2 * (sq + gap) + 60 + 90, fontFamily: FONT, fontSize: 26, color: C.dim, opacity: off, fontStyle: 'italic'}}>one row set aside: the case m − 1 is left</div> : null}
      </div> : null}
      <Lb at="both" d={6} x={1180} y={420} s={26} c={W.proved} it>with both lemmas: no unfolding exp again and again</Lb>
      <IllusNote x={1180} y={500} at="stmt" d={10}>n = 4, m = 3</IllusNote>
    </>
  );
};
