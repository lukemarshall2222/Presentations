// Chapter 1 (second half): operator groups, the first pause, prefix and tight operators, attributes and locations.
import React from 'react';
import {lightning} from '@remotion/effects/lightning';
import {C, FONT, MONO, In, T, H, Svg, rgba, useS, Ring} from '../kit';
import {Lbl, Txt, Illus, ChipAt, Ok, Fx, GROUPS, GROUP_COLOR, groupOf, BUMP, W, lerp} from './_shared';

// ---------------------------------------------------------------- the type case (S0105, S0106, S0107)
const DR = {y: 690, w: 400, h: 250, xs: [130, 565, 1000, 1435]};
const TILE = 58, TG = 8, PER = 5;
const chars = GROUPS.map(g => g.split(' '));
const tilePos = (c: string) => {
  const g = chars.findIndex(cs => cs.includes(c)), i = chars[g].indexOf(c);
  return {g, x: DR.xs[g] + 22 + (i % PER) * (TILE + TG), y: DR.y + 72 + Math.floor(i / PER) * (TILE + TG)};
};
const Tile: React.FC<{c: string; g: number; s?: number; lit?: number}> = ({c, g, s = TILE, lit = 0}) => (
  <div style={{width: s, height: s, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: s * 0.62, fontWeight: 700,
    color: C.text, background: rgba(GROUP_COLOR[g], 0.22 + 0.3 * lit), border: `2.5px solid ${GROUP_COLOR[g]}`, boxSizing: 'border-box'}}>{c}</div>
);
const TypeCase: React.FC<{lit?: (g: number) => number; o?: number}> = ({lit, o = 1}) => (
  <>
    {chars.map((cs, g) => {
      const l = lit ? lit(g) : 0;
      return (
        <div key={g} style={{position: 'absolute', left: DR.xs[g], top: DR.y, width: DR.w, height: DR.h, borderRadius: 18, opacity: o, color: C.text, boxSizing: 'border-box',
          background: rgba(GROUP_COLOR[g], 0.06 + 0.1 * l), border: `3px solid ${rgba(GROUP_COLOR[g], 0.45 + 0.55 * l)}`, boxShadow: l > 0 ? `0 0 ${30 * l}px ${rgba(GROUP_COLOR[g], 0.5)}` : undefined}}>
          <div style={{position: 'absolute', left: 20, top: 14, display: 'flex', alignItems: 'center', gap: 12}}>
            <div style={{width: 42, height: 42, borderRadius: 21, background: GROUP_COLOR[g], color: C.bg, fontFamily: MONO, fontWeight: 800, fontSize: 28, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{g + 1}</div>
            <div style={{fontFamily: FONT, fontSize: 26, color: C.dim, fontWeight: 600}}>{['comparison', 'plus, minus', 'times, divide', 'the rest'][g]}</div>
          </div>
          {cs.map((c, i) => (
            <div key={i} style={{position: 'absolute', left: 22 + (i % PER) * (TILE + TG), top: 72 + Math.floor(i / PER) * (TILE + TG)}}><Tile c={c} g={g} /></div>
          ))}
        </div>
      );
    })}
  </>
);
/** Group badge with a strength bar (longer = binds tighter). */
const Badge: React.FC<{x: number; y: number; g: number | null; p?: number}> = ({x, y, g, p = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, color: C.text}}>
    <div style={{width: 74, height: 74, borderRadius: 37, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 40, fontWeight: 800,
      background: g ? GROUP_COLOR[g - 1] : rgba(C.line, 0.6), color: g ? C.bg : C.dim, transform: `scale(${0.8 + 0.2 * p})`}}>{g ?? '?'}</div>
    {g ? <div style={{marginTop: 10, width: 200, height: 14, borderRadius: 7, background: rgba('#ffffff', 0.1)}}>
      <div style={{width: `${(g / 4) * 100 * p}%`, height: '100%', borderRadius: 7, background: GROUP_COLOR[g - 1]}} />
    </div> : null}
    {g ? <div style={{fontFamily: FONT, fontSize: 24, color: C.dim, marginTop: 4}}>strength</div> : null}
  </div>
);
/** An operator composed from tiles that fly out of the type case. */
const Composed: React.FC<{op: string; x: number; y: number; at: string; d?: number}> = ({op, x, y, at, d = 0}) => {
  const S = useS();
  return (
    <>
      {op.split('').map((c, i) => {
        if (!S.on(at, d + i * 8)) return null;
        const p = S.ease(at, 22, d + i * 8);
        const src = c === "'" ? {g: 3, x: x + i * 84, y: y - 160} : tilePos(c);
        const g = c === "'" ? groupOf(op[0]) - 1 : src.g;
        return <div key={i} style={{position: 'absolute', left: lerp(src.x, x + i * 84, p), top: lerp(src.y, y, p), transform: `scale(${lerp(1, 1.3, p)})`, transformOrigin: '0 0'}}>
          {c === "'" ? <div style={{width: TILE, height: TILE, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 40, fontWeight: 700, color: C.text,
            borderRadius: 10, border: `2.5px dashed ${C.slate}`, boxSizing: 'border-box'}}>'</div> : <Tile c={c} g={g} />}
        </div>;
      })}
    </>
  );
};

// ---------------------------------------------------------------- S0105 Operators get their strength from their characters
export const S0105: React.FC = () => {
  const S = useS();
  const lit = (g: number) => S.lin(['g1', 'g2', 'g3', 'g4'][g], 8) * (1 - S.lin(['g2', 'g3', 'g4', 'low'][g], 8));
  return (
    <>
      <H color={C.teal}>Operators get their strength from their characters</H>
      <In at="case" x={0} y={0} from="fade"><TypeCase lit={lit} /></In>
      <Lbl at="low" x={130} y={250} s={32} w={600} c={C.text}>group = the <span style={{color: C.gold}}>lowest</span> drawer among its characters · a higher group binds tighter</Lbl>
      <Composed op=".*." x={220} y={390} at="build" />
      {S.on('build', 20) ? <Badge x={520} y={380} g={S.on('dsd') ? groupOf('.*.') : null} p={S.ease('dsd', 14)} /> : null}
      <Composed op="->-" x={860} y={390} at="arr" />
      {S.on('arr', 20) ? <Badge x={1160} y={380} g={S.on('arr', 30) ? groupOf('->-') : null} p={S.ease('arr', 14, 30)} /> : null}
      <Lbl at="arr" d={34} x={860} y={520} s={26} c={GROUP_COLOR[0]}>the &gt; pulls it down to 1</Lbl>
      <Composed op="+'" x={1480} y={390} at="prime" />
      {S.on('prime', 10) ? <Badge x={1680} y={380} g={S.on('prime', 20) ? groupOf("+'") : null} p={S.ease('prime', 14, 20)} /> : null}
      <Lbl at="prime" d={24} x={1480} y={520} s={26} c={C.dim}>a prime may end it</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0106 / S0107 pause and answer
const QOPS = ['**', '+.', '<+>', '@@'];
const EXPR = 'a <+> b +. c ** d';
const EFS = 68, ECW = EFS * 0.6, EX = 960 - (EXPR.length * ECW) / 2, EY = 520;
const Legend: React.FC = () => (
  <div style={{position: 'absolute', left: 130, top: 800, display: 'flex', gap: 22, color: C.text}}>
    {GROUPS.map((g, i) => (
      <div key={i} style={{display: 'flex', alignItems: 'center', gap: 12, padding: '8px 18px', borderRadius: 14, border: `2.5px solid ${GROUP_COLOR[i]}`, background: rgba(GROUP_COLOR[i], 0.1)}}>
        <span style={{fontFamily: MONO, fontWeight: 800, fontSize: 30, color: GROUP_COLOR[i]}}>{i + 1}</span>
        <span style={{fontFamily: MONO, fontSize: 30, color: C.text, whiteSpace: 'pre'}}>{g}</span>
      </div>
    ))}
  </div>
);
const OpRow: React.FC<{fill?: (i: number) => number}> = ({fill}) => (
  <>
    {QOPS.map((o, i) => {
      const p = fill ? fill(i) : 0;
      const g = groupOf(o);
      return (
        <div key={i} style={{position: 'absolute', left: 250 + i * 380, top: 270, width: 300, display: 'flex', alignItems: 'center', gap: 20, color: C.text}}>
          <div style={{fontFamily: MONO, fontSize: 56, fontWeight: 700, minWidth: 120, textAlign: 'right'}}>{o}</div>
          <div style={{width: 74, height: 74, borderRadius: 37, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 40, fontWeight: 800,
            background: p > 0.5 ? GROUP_COLOR[g - 1] : rgba(C.line, 0.6), color: p > 0.5 ? C.bg : C.dim, transform: `scale(${1 + 0.2 * Math.sin(Math.PI * p)})`}}>{p > 0.5 ? g : '?'}</div>
          {p > 0.5 ? <span style={{fontFamily: FONT, fontSize: 36, fontWeight: 800, color: W.proved}}>✓</span> : null}
        </div>
      );
    })}
  </>
);
const Expr: React.FC = () => (
  <div style={{position: 'absolute', left: EX, top: EY, fontFamily: MONO, fontSize: EFS, color: C.text, whiteSpace: 'pre'}}>{EXPR}</div>
);
export const S0106: React.FC = () => (
  <>
    <H color={C.amber}>Your turn: four new operators</H>
    <In at="q" from="fade" x={0} y={0}><OpRow /><Expr /><Legend /></In>
    <Lbl at="q" d={10} x={960} y={420} center s={30} c={C.dim}>which group is each in, and how does this group?</Lbl>
    <Ring x={1720} y={560} />
  </>
);
export const S0107: React.FC = () => {
  const S = useS();
  const ring = (i0: number, i1: number, pad: number, k: string, col: string) => {
    const p = S.ease(k, 18);
    if (p <= 0) return null;
    const pp = pad * (0.4 + 0.6 * p);
    const x = EX + i0 * ECW - pp, w = (i1 - i0 + 1) * ECW + 2 * pp, y = EY + 6 - pp, h = EFS * 1.15 + 2 * pp;
    return <rect x={x} y={y} width={w} height={h} rx={20 + pad / 2} fill="none" stroke={col} strokeWidth={5} opacity={0.4 + 0.6 * p} />;
  };
  return (
    <>
      <H color={C.amber}>Answer: tightest first</H>
      <OpRow fill={i => S.ease(['b1', 'b2', 'b3', 'b4'][i], 12)} />
      <Expr />
      <Legend />
      <Svg>
        {ring(11, 16, 14, 'r1', GROUP_COLOR[2])}
        {ring(6, 16, 40, 'r2', GROUP_COLOR[1])}
        {ring(0, 16, 68, 'r3', GROUP_COLOR[0])}
      </Svg>
      <Lbl at="r3" d={30} x={960} y={690} center s={44} mono c={C.gold}>{'a <+> (b +. (c ** d))'}</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0108 Prefix and tight operators
const FX = {x: 160, y: 310, w: 1600, h: 680};
const TOP = {fs: 84, y: 150}, TCW = TOP.fs * 0.6, TX0 = 800 - 3 * TCW;
const BOT = {fs: 72, y: 380}, BCW = BOT.fs * 0.6, LX0 = 170, RX0 = 1030;
const Outline: React.FC<{x: number; y: number; w: number; h: number; p: number; c?: string; r?: number}> = ({x, y, w, h, p, c = '#ffffff', r = 16}) =>
  p > 0 ? <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: r, border: `4px solid ${c}`, opacity: p, boxShadow: `0 0 ${18 * p}px ${rgba(c, 0.5)}`}} /> : null;
export const S0108: React.FC = () => {
  const S = useS();
  const s1 = S.on('tight') && !S.on('tight', 24), s2 = S.on('bang') && !S.on('bang', 24);
  const k1 = S.ease('tight', 10, 14), k2 = S.ease('pair', 12, 4), k3 = S.ease('pair', 12, 30), k4 = S.ease('bang', 10, 14), k5 = S.ease('bang', 12, 40);
  const fx = s1
    ? [lightning({lightningType: 'strike', origin: [(TX0 + 4.5 * TCW) / FX.w, 0], direction: [(TX0 + 5 * TCW) / FX.w, (TOP.y + TOP.fs * 0.6) / FX.h], conductivityState: 4 + Math.floor((S.f - S.at('tight')) / 3),
        coreColor: '#ffffff', coreRadius: 5, glowColor: '#9fd0ff', glowRadius: 48, glowOpacity: 0.9, seed: 7} as any)]
    : s2
      ? [lightning({lightningType: 'strike', origin: [(RX0 + 0.5 * BCW) / FX.w, 0], direction: [(RX0 + 1.4 * BCW) / FX.w, (BOT.y + BOT.fs * 0.6) / FX.h], conductivityState: 9 + Math.floor((S.f - S.at('bang')) / 3),
          coreColor: '#ffffff', coreRadius: 5, glowColor: '#9fd0ff', glowRadius: 48, glowOpacity: 0.9, seed: 21} as any)]
      : [];
  return (
    <>
      <H color={C.teal}>Prefix and tight operators</H>
      <Lbl at="pre" x={160} y={226} s={30} w={600}><span style={{color: C.gold}}>prefix</span> operators (in front of a term) bind tighter than every <span style={{color: C.gold}}>infix</span> one</Lbl>
      <Lbl at="tight" x={160} y={270} s={30} w={600}><span style={{color: C.gold}}>tight</span> operators (start with <span style={{fontFamily: MONO}}>!</span> or <span style={{fontFamily: MONO}}>?</span>) bind tighter even than function application</Lbl>
      <Fx x={FX.x} y={FX.y} w={FX.w} h={FX.h} effects={fx}>
        <div style={{position: 'absolute', left: TX0, top: TOP.y, fontFamily: MONO, fontSize: TOP.fs, color: C.text, whiteSpace: 'pre'}}>inv !x</div>
        <Outline x={TX0 + 4 * TCW - 8} y={TOP.y - 2} w={2 * TCW + 16} h={TOP.fs * 1.3} p={k1} />
        <div style={{position: 'absolute', left: TX0 - 40, top: TOP.y + 112, width: 6 * TCW + 80, textAlign: 'center', fontFamily: MONO, fontSize: 40, color: C.gold, opacity: S.lin('tight', 12, 24)}}>inv (!x)</div>
        {S.on('pair') ? <>
          <div style={{position: 'absolute', left: LX0, top: BOT.y, fontFamily: MONO, fontSize: BOT.fs, color: C.text, whiteSpace: 'pre', opacity: S.lin('pair', 10)}}>- p.x</div>
          <Outline x={LX0 + 2 * BCW - 8} y={BOT.y - 2} w={3 * BCW + 16} h={BOT.fs * 1.3} p={k2} c={C.teal} />
          <Outline x={LX0 - 22} y={BOT.y - 16} w={5 * BCW + 44} h={BOT.fs * 1.3 + 28} p={k3} c={C.slate} r={22} />
          <div style={{position: 'absolute', left: LX0 - 60, top: BOT.y + 130, width: 520, fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.teal, opacity: S.lin('pair', 10, 30), textAlign: 'center'}}>negate the field<div style={{fontFamily: MONO, color: C.gold, marginTop: 6}}>-(p.x)</div></div>
        </> : null}
        {S.on('bang') ? <>
          <div style={{position: 'absolute', left: RX0, top: BOT.y, fontFamily: MONO, fontSize: BOT.fs, color: C.text, whiteSpace: 'pre', opacity: S.lin('bang', 6)}}>!p.x</div>
          <Outline x={RX0 - 8} y={BOT.y - 2} w={2 * BCW + 16} h={BOT.fs * 1.3} p={k4} />
          <Outline x={RX0 - 22} y={BOT.y - 16} w={4 * BCW + 44} h={BOT.fs * 1.3 + 28} p={k5} c={C.slate} r={22} />
          <div style={{position: 'absolute', left: RX0 - 160, top: BOT.y + 130, width: 520, fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.teal, opacity: S.lin('bang', 10, 40), textAlign: 'center'}}>field of the record p holds<div style={{fontFamily: MONO, color: C.gold, marginTop: 6}}>(!p).x</div></div>
        </> : null}
      </Fx>
    </>
  );
};

// ---------------------------------------------------------------- S0109 Attributes and locations
const LST = {x: 200, y: 640, fs: 30, lh: 48};
const LCW = LST.fs * 0.6;
export const S0109: React.FC = () => {
  const S = useS();
  const sway = S.on('tag') ? Math.sin((S.f - S.at('tag')) / 9) * 6 * (1 - S.ease('tag', 60, 10)) : 0;
  const pin = S.sp('loc', 8);
  const span = S.ease('loc', 24, 18);
  const bal = S.lin('same', 12);
  const tilt = 8 * (1 - S.ease('same', 30, 12));
  return (
    <>
      <H color={C.teal}>Attributes and locations</H>
      <In at={0} d={6} x={200} y={300} from="fade"><T mono s={64}>x + y</T></In>
      {S.on('tag') ? <>
        <Svg><path d={`M${398},${352} Q${430},${360} ${452 + sway},${412}`} fill="none" stroke={C.slate} strokeWidth={3} opacity={S.lin('tag', 10)} /></Svg>
        <div style={{position: 'absolute', left: 440 + sway, top: 396, transform: `rotate(${sway * 0.6 - 3}deg)`, transformOrigin: '30px 0', opacity: S.lin('tag', 10),
          padding: '10px 20px 10px 34px', background: '#efe6cf', color: '#2a2418', fontFamily: MONO, fontSize: 34, fontWeight: 700, borderRadius: '6px 14px 14px 6px', boxShadow: '0 10px 24px rgba(0,0,0,0.4)'}}>
          <div style={{position: 'absolute', left: 12, top: '50%', width: 10, height: 10, marginTop: -5, borderRadius: 5, background: '#8b7d5c'}} />[@my note]</div>
      </> : null}
      <Lbl at="tag" d={20} x={200} y={500} s={26} c={C.dim}>free text after [@ … ] · one line · outer spaces trimmed</Lbl>
      {/* the location: a pin on a line of a listing */}
      <In at="loc" x={LST.x} y={LST.y - 70} from="fade"><T mono s={34} c={W.ghost}>{'[# "bump.mlw" 4 13 42]'}</T></In>
      {S.on('loc') ? (
        <div style={{position: 'absolute', left: LST.x, top: LST.y, opacity: S.lin('loc', 10), color: C.text}}>
          <div style={{position: 'absolute', left: -20, top: -12, width: 44 * LCW + 120, height: 5 * LST.lh + 24, borderRadius: 14, background: W.code, border: `2px solid ${W.codeEdge}`}} />
          {BUMP.slice(0, 5).map((ln, i) => (
            <div key={i} style={{position: 'absolute', left: 0, top: i * LST.lh, fontFamily: MONO, fontSize: LST.fs, whiteSpace: 'pre', color: C.text}}>
              <span style={{color: C.dim, display: 'inline-block', width: 60}}>{i + 1}</span>{i === 4 ? ln.slice(0, 42) + ' …' : ln}
            </div>
          ))}
          <div style={{position: 'absolute', left: 60 + 13 * LCW, top: 3 * LST.lh - 2, width: 29 * LCW * span, height: LST.lh - 6, borderRadius: 6, background: rgba(C.gold, 0.25), border: `2px solid ${rgba(C.gold, span)}`}} />
          <svg width={60} height={80} style={{position: 'absolute', left: -60, top: 3 * LST.lh - 40 - (1 - pin) * 60, opacity: Math.min(1, pin * 1.5), overflow: 'visible'}}>
            <path d="M30,4 C14,4 6,16 6,28 C6,46 30,70 30,70 C30,70 54,46 54,28 C54,16 46,4 30,4 Z" fill={C.red} stroke="#fff" strokeWidth={3} />
            <circle cx={30} cy={28} r={9} fill="#fff" />
          </svg>
        </div>
      ) : null}
      <Lbl at="loc" d={30} x={LST.x + 44 * LCW + 140} y={LST.y + 2.6 * LST.lh} s={28} c={C.gold}>file, line,</Lbl>
      <Lbl at="loc" d={30} x={LST.x + 44 * LCW + 140} y={LST.y + 3.4 * LST.lh} s={28} c={C.gold}>first char, last char</Lbl>
      <Illus x={1560} y={LST.y + 5 * LST.lh + 30} at="loc" />
      {/* the balance: same meaning with or without the tag */}
      {S.on('same') ? (() => {
        const r = (tilt * Math.PI) / 180, dy = 260 * Math.sin(r);
        return (
          <div style={{position: 'absolute', left: 1010, top: 240, width: 760, height: 330, opacity: bal, color: C.text}}>
            <svg width={760} height={330} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
              <path d="M380,70 L380,230" stroke={C.slate} strokeWidth={8} />
              <path d="M300,232 L460,232" stroke={C.slate} strokeWidth={8} strokeLinecap="round" />
              <line x1={120} y1={70 - dy} x2={640} y2={70 + dy} stroke={C.slate} strokeWidth={8} strokeLinecap="round" />
              <line x1={120} y1={70 - dy} x2={120} y2={130 - dy} stroke={C.dim} strokeWidth={3} />
              <line x1={640} y1={70 + dy} x2={640} y2={130 + dy} stroke={C.dim} strokeWidth={3} />
              <circle cx={380} cy={70} r={10} fill={C.slate} />
            </svg>
            <div style={{position: 'absolute', left: 10, top: 130 - dy, width: 220, textAlign: 'center', fontFamily: MONO, fontSize: 34, padding: '8px 0', borderRadius: 12, background: rgba(C.panel2, 0.95), border: `2px solid ${C.line}`, color: C.text}}>x + y</div>
            <div style={{position: 'absolute', left: 470, top: 130 + dy, width: 340, textAlign: 'center', fontFamily: MONO, fontSize: 30, padding: '10px 0', borderRadius: 12, background: rgba(C.panel2, 0.95), border: `2px solid ${C.line}`, color: C.text}}>
              <span style={{color: W.ghost}}>[@my note]</span> x + y</div>
            <div style={{position: 'absolute', left: 0, top: 250, width: 760, textAlign: 'center', fontFamily: FONT, fontSize: 32, fontWeight: 700, color: W.proved, opacity: S.lin('same', 10, 40)}}>same meaning</div>
          </div>
        );
      })() : null}
      <Lbl at="same" d={60} x={1130} y={580} s={26} c={C.dim}>notes for the tools: how to split, where errors point</Lbl>
    </>
  );
};
