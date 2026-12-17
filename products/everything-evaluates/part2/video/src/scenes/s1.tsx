// Scenes for section 1: A quick refresher (S1-1, S1-2)
import React from 'react';
import {C, FONT, MONO, rgba, useS, H, Svg, In} from '../kit';
import {Illus} from '../fx';
import {paintLean} from '../lean';
import {WOOD, hatch, txt, lerp, clamp01, mix, At} from '../motifs';

type K = string | number;

/** A card hung on the French cleat: drops on its key with a small settle; a bevelled strip on its back. */
const Hung: React.FC<{x: number; w: number; at: K; title: string; c?: string; children?: React.ReactNode}> = ({x, w, at, title, c = C.blue, children}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const s = S.sp(at, 0, {damping: 9, stiffness: 170, mass: 0.6});
  const y = 340 - (1 - s) * 70;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: 520, opacity: Math.min(1, S.lin(at, 6))}}>
      <svg width={w} height={30} style={{position: 'absolute', left: 0, top: -2}}>
        <polygon points={`30,0 ${w - 30},0 ${w - 50},22 50,22`} fill={rgba(WOOD, 0.25)} stroke={rgba(WOOD, 0.6)} strokeWidth={2} />
      </svg>
      <div style={{position: 'absolute', left: 0, top: 20, width: w, height: 500, boxSizing: 'border-box', borderRadius: 18, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(c, 0.5)}`, borderTop: `6px solid ${c}`, boxShadow: '0 20px 50px rgba(0,0,0,0.45)'}}>
        <div style={{position: 'absolute', left: 24, top: 20, ...txt(34, 800, c)}}>{title}</div>
        {children}
      </div>
    </div>
  );
};
const mono = (s: number, c: string = C.text): React.CSSProperties => ({fontFamily: MONO, fontSize: s, color: c, whiteSpace: 'pre', lineHeight: 1.45});
const Reply: React.FC<{x: number; y: number; w: number; at: K; children: React.ReactNode}> = ({x, y, w, at, children}) => {
  const S = useS();
  if (!S.on(at)) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y + (1 - S.ease(at, 12)) * 16, width: w, opacity: S.lin(at, 10), boxSizing: 'border-box', borderRadius: 12, border: `2px solid ${rgba(C.teal, 0.8)}`, background: rgba(C.teal, 0.07), padding: '8px 18px 12px'}}>
      <div style={{...txt(22, 700, C.teal)}}>Lean says</div>
      <div style={{...mono(52, C.gold), fontWeight: 700}}>{children}</div>
    </div>
  );
};

export const F02: React.FC = () => {
  const S = useS();
  const cleat = S.ease('1.04s', 24);
  // card geometry
  const c1 = {x: 100, w: 250}, c2 = {x: 380, w: 490}, c3 = {x: 900, w: 570}, c4 = {x: 1500, w: 320};
  const evalGlow = S.on('8.08s') ? S.lin('8.08s', 8) : 0;
  const ticks = S.on('16.00s') ? S.ease('16.00s', 10) : 0;
  const und = S.on('20.80s') ? S.ease('20.80s', 12) : 0;
  // card 4: the function block and its tags
  const inT = S.on('28.08s') ? S.sp('28.08s') : 0, outT = S.on('29.04s') ? S.sp('29.04s') : 0;
  const close = S.on('31.52s') ? S.ease('31.52s', 14) : 0;
  const cw24 = 26 * 0.6, cw26 = 28 * 0.6;
  return (
    <>
      <H color={C.blue} at="0.10s">A quick refresher</H>
      <Svg>
        {cleat > 0 ? (
          <g>
            <polygon points={`100,308 ${100 + 1720 * cleat},308 ${100 + 1720 * cleat - 22},336 122,336`} fill={rgba(WOOD, 0.16)} stroke={rgba(WOOD, 0.55)} strokeWidth={2.5} />
            <line x1={110} y1={316} x2={100 + 1720 * cleat - 10} y2={316} stroke={rgba(WOOD, 0.25)} strokeWidth={2} />
          </g>
        ) : null}
      </Svg>
      {S.on('1.04s') ? <Illus x={1640} y={262} at="1.04s" /> : null}
      {/* 1: an expression, evaluated */}
      <Hung x={c1.x} w={c1.w} at="4.08s" title="evaluate">
        <div style={{position: 'absolute', left: 24, top: 120, ...mono(28)}}>
          <span style={{position: 'absolute', left: -6, top: -2, width: 5 * cw26 + 12, height: 44, borderRadius: 8, background: rgba(C.blue, 0.25 * evalGlow), boxShadow: `0 0 18px ${rgba(C.blue, 0.6 * evalGlow)}`}} />
          <span style={{position: 'relative'}}>{paintLean('#eval 1 + 2', 'e')}</span>
        </div>
        <Reply x={24} y={240} w={c1.w - 48} at="10.96s">3</Reply>
      </Hung>
      {/* 2: application by spaces */}
      <Hung x={c2.x} w={c2.w} at="12.72s" title="apply">
        <div style={{position: 'absolute', left: 24, top: 120, ...mono(26)}}>
          {paintLean('String.append "great " "oak"', 'a')}
          {[13, 22].map(c => (
            <div key={c} style={{position: 'absolute', left: c * cw24 + cw24 / 2 - 3, top: 44, width: 6, height: 22 * ticks, borderRadius: 3, background: C.blue, opacity: ticks}} />
          ))}
        </div>
        {S.on('16.00s') ? <div style={{position: 'absolute', left: 24, top: 200, opacity: ticks, ...txt(28, 600, C.blue)}}>spaces, no ( , )</div> : null}
        {S.on('17.24s') ? (
          <div style={{position: 'absolute', left: 24, top: 280 + (1 - S.ease('17.24s', 12)) * 14, opacity: S.lin('17.24s', 10), ...mono(40)}}>
            <span style={{color: C.dim, fontWeight: 700}}>⇒ </span>{paintLean('"great oak"', 'r')}
          </div>
        ) : null}
      </Hung>
      {/* 3: def names a value or a function */}
      <Hung x={c3.x} w={c3.w} at="19.36s" title="def: a name" c={C.violet}>
        <div style={{position: 'absolute', left: 24, top: 120, ...mono(26)}}>
          {paintLean('def add1 (n : Nat) : Nat := n + 1', 'd')}
          <div style={{position: 'absolute', left: 4 * cw24, top: 40, width: 4 * cw24 * und, height: 4, borderRadius: 2, background: C.blue}} />
        </div>
        {S.on('22.40s') ? <div style={{position: 'absolute', left: 24, top: 200, opacity: S.lin('22.40s', 10), ...mono(26)}}>{paintLean('#eval add1 7', 'v')}</div> : null}
        <Reply x={24} y={270} w={220} at="22.40s">8</Reply>
      </Hung>
      {/* 4: every expression has a type */}
      <Hung x={c4.x} w={c4.w} at="24.88s" title="a type" c={C.teal}>
        <svg width={c4.w} height={400} style={{position: 'absolute', left: 15, top: 100}}>
          <line x1={20} y1={90} x2={95} y2={90} stroke={C.dim} strokeWidth={4} />
          <line x1={215} y1={90} x2={275} y2={90} stroke={C.dim} strokeWidth={4} />
          <polygon points="275,90 261,82 261,98" fill={C.dim} />
          <rect x={75} y={45} width={140} height={90} rx={16} fill={rgba(C.blue, 0.18)} stroke={C.blue} strokeWidth={3.5} />
          <text x={145} y={101} textAnchor="middle" fill={C.blue} fontFamily={MONO} fontSize={32} fontWeight={700}>add1</text>
        </svg>
        {/* the input and output tags, then one type tag */}
        {inT > 0 ? <div style={{position: 'absolute', left: lerp(25, 75, close), top: 240 + lerp(0, 80, close), opacity: inT * (1 - close), ...txt(30, 700, C.teal, true), padding: '4px 12px', borderRadius: 8, border: `2px solid ${C.teal}`, background: rgba(C.teal, 0.12)}}>Nat</div> : null}
        {outT > 0 ? <div style={{position: 'absolute', left: lerp(211, 165, close), top: 240 + lerp(0, 80, close), opacity: outT * (1 - close), ...txt(30, 700, C.teal, true), padding: '4px 12px', borderRadius: 8, border: `2px solid ${C.teal}`, background: rgba(C.teal, 0.12)}}>Nat</div> : null}
        {close > 0 ? <div style={{position: 'absolute', left: 0, width: c4.w, top: 330, textAlign: 'center', opacity: close}}>
          <span style={{...txt(26, 700, C.teal, true), padding: '6px 12px', borderRadius: 10, border: `2.5px solid ${C.teal}`, background: rgba(C.teal, 0.14)}}>{paintLean('add1 : Nat → Nat', 't')}</span>
        </div> : null}
      </Hung>
    </>
  );
};

// ---------------------------------------------------------------- S1-2: the plan as a cutting list
const Pencil: React.FC<{x: number; y: number; at: K; t: string; c?: string; s?: number; w8?: number; dur?: number}> = ({x, y, at, t, c = C.text, s = 34, w8 = 600, dur = 20}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const p = S.lin(at, dur);
  return (
    <div style={{position: 'absolute', left: x, top: y, ...txt(s, w8, c), clipPath: `inset(-10px ${100 - p * 100}% -10px -10px)`}}>{t}</div>
  );
};

export const F03: React.FC = () => {
  const S = useS();
  const tIn = S.on('0.60s') ? S.sp('0.60s') : 0;
  const lift = S.ease('s1', 22);
  const sheet = S.on('s1') ? S.ease('s1', 18) : 0;
  const SX = 250, SY = 330, SW = 1420, RH = 140;
  const cols = [SX + 30, SX + 150, SX + 640];
  const rowY = (i: number) => SY + 86 + i * RH;
  const sq = S.on('13.48s') ? S.ease('13.48s', 16) : 0;
  return (
    <>
      {/* the title, set large and centred, then lifted to the top */}
      {tIn > 0 ? (
        <div style={{position: 'absolute', left: 0, width: 1920, top: lerp(440, 120, lift), textAlign: 'center', opacity: Math.min(1, tIn * 1.5), transform: `scale(${lerp(1, 0.62, lift) * (0.9 + 0.1 * tIn)})`, transformOrigin: '50% 0'}}>
          <div style={{...txt(110, 800, C.text), whiteSpace: 'nowrap'}}>Build It, Take It Apart</div>
        </div>
      ) : null}
      {sheet > 0 ? (
        <div style={{position: 'absolute', left: SX, top: SY + (1 - sheet) * 60, width: SW, height: 86 + 4 * RH + 30, opacity: sheet, borderRadius: 10, background: `${hatch(0.05)}, linear-gradient(180deg, #23262d, #1d2026)`, border: `2px solid ${rgba(WOOD, 0.45)}`, boxShadow: '0 20px 50px rgba(0,0,0,0.45)'}}>
          {[['No.', 30], ['Part', 150], ['Note', 640]].map(([t, x]) => <div key={t as string} style={{position: 'absolute', left: x as number, top: 22, ...txt(26, 700, C.dim), letterSpacing: 3, textTransform: 'uppercase'}}>{t}</div>)}
          <div style={{position: 'absolute', left: 0, right: 0, top: 70, height: 2, background: rgba(WOOD, 0.45)}} />
          {[1, 2, 3, 4].map(i => <div key={i} style={{position: 'absolute', left: 0, right: 0, top: 86 + i * RH - 8, height: 1.5, background: rgba(C.dim, 0.25)}} />)}
          <div style={{position: 'absolute', left: 120, top: 0, bottom: 0, width: 1.5, background: rgba(C.dim, 0.25)}} />
          <div style={{position: 'absolute', left: 610, top: 0, bottom: 0, width: 1.5, background: rgba(C.dim, 0.25)}} />
        </div>
      ) : null}
      {S.on('s1') ? <Illus x={SX + SW - 190} y={SY + 86 + 4 * RH + 46} at="s1" /> : null}
      {/* row 1 */}
      <Pencil x={cols[0]} y={rowY(0) + 34} at="1.92s" t="1" c={C.dim} />
      <Pencil x={cols[1]} y={rowY(0) + 30} at="1.92s" t="structures" c={C.violet} s={40} w8={700} />
      <Pencil x={cols[2]} y={rowY(0) + 34} at="3.36s" t="several values → one new type" dur={28} />
      {/* row 2 */}
      <Pencil x={cols[0]} y={rowY(1) + 34} at="7.04s" t="2" c={C.dim} />
      <Pencil x={cols[1]} y={rowY(1) + 30} at="7.04s" t="inductive types" c={C.violet} s={40} w8={700} />
      <Pencil x={cols[2]} y={rowY(1) + 34} at="9.84s" t="one of several shapes" dur={24} />
      {sq > 0 ? (
        <svg width={120} height={110} style={{position: 'absolute', left: SX + SW - 150, top: rowY(1) + 6, opacity: sq}}>
          <rect x={10} y={10} width={90} height={90} rx={6} fill="none" stroke={C.violet} strokeWidth={4} />
          <rect x={35} y={35} width={40 * sq} height={40 * sq} rx={4} fill={rgba(C.violet, 0.25)} stroke={C.violet} strokeWidth={3.5} />
        </svg>
      ) : null}
      {/* row 3 */}
      <Pencil x={cols[0]} y={rowY(2) + 34} at="15.04s" t="3" c={C.dim} />
      <Pencil x={cols[1]} y={rowY(2) + 30} at="15.04s" t="pattern matching" c={C.blue} s={40} w8={700} />
      <Pencil x={cols[2]} y={rowY(2) + 34} at="18.08s" t="taking them apart" dur={22} />
      {/* row 4 */}
      <Pencil x={cols[0]} y={rowY(3) + 34} at="19.84s" t="4" c={C.dim} />
      <Pencil x={cols[1]} y={rowY(3) + 30} at="19.84s" t="recursion" c={C.blue} s={40} w8={700} />
      <Pencil x={cols[2]} y={rowY(3) + 34} at="21.76s" t="follows the shape of the data" dur={28} />
      <Pencil x={cols[2] + 520} y={rowY(3) + 34} at="25.44s" t="and stops" c={C.red} w8={800} dur={12} />
    </>
  );
};
