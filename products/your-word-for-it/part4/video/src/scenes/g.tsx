// "Two more kinds" and the close.
import React from 'react';
import {linearGradientTint} from '@remotion/effects/linear-gradient-tint';
import {C, FONT, H, Svg, useS, rgba} from '../kit';
import {Illus, Lab, Fx, Tick} from '../motifs';
import {RustCard, rustGeom, TerminalCard, CompilerMessage, ADV} from '../rustkit';
import {R} from '../palette';
import {BenchTop, Plate, Raised, Cut, Clamp, Pantograph, Chips, mono, lerp, smooth, cl01, useUid, stylusAt, BRASS, BRASS_D, BRASS_L, NICKEL, NICKEL_D, NICKEL_L, PAPER, PAPER_D, INK, IN_C, Pt} from '../world';
import {ROUTE_USE, ROUTE_DEF, ROUTE_ATTR, ROUTE_ITEM, ROUTE_HOME, E0774, DERIVE_DEBUG, SQL_CALL, SQL_DEF, SQL_OUT, SQL_BAD_CALL, SQL_BAD_ERR} from '../code';

const M: React.FC<{c?: string; children: React.ReactNode}> = ({c, children}) => <span style={{fontFamily: mono, fontSize: '0.92em', color: c}}>{children}</span>;

// ------------------------------------------------------------------ S0501 Attribute-like (linearGradientTint)
const UX = 100, UY = 210, US = 28;
const DX = 880, DY = 226, DS = 22;
const KINDS = ['struct', 'enum', 'union', 'fn', 'mod', 'impl', 'trait'];
const KS = 34, KPAD = 24, KGAP = 18, KX0 = 10;
const kw = (t: string) => t.length * KS * ADV + 2 * KPAD;
const KX = KINDS.map((_, i) => KX0 + KINDS.slice(0, i).reduce((a, t) => a + kw(t) + KGAP, 0));
const STRIP = {x: 90, y: 776, w: 1060, h: 84};
export const S0501: React.FC = () => {
  const S = useS();
  const u = rustGeom(UX, UY, US), dg = rustGeom(DX, DY, DS);
  const L = ROUTE_USE.split('\n'), DL = ROUTE_DEF.split('\n');
  const aA = L[0].indexOf('GET'), aB = L[0].indexOf(')]');
  const pA = DL[1].indexOf('attr:'), pB = DL[1].indexOf(', item'), qA = DL[1].indexOf('item:'), qB = DL[1].indexOf(') ->');
  // the brackets are drawn round their parts as they're named
  const b1 = S.ease('first', 20), b2 = S.ease('second', 24);
  const r1 = {x: u.colX(aA) - 5, y: u.lineTop(0) + 3, w: (aB - aA) * u.cw + 8, h: u.lh - 6};
  const r2 = {x: u.colX(0) - 12, y: u.lineTop(1) + 3, w: 30 * u.cw + 24, h: 3 * u.lh - 6};
  const per = (r: {w: number; h: number}) => 2 * (r.w + r.h);
  // the tint's edge: over the first three kinds for a derive, then on to the end for an attribute
  const e3 = (STRIP.x + KX[3] - KGAP / 2 - STRIP.x) / STRIP.w;
  const edge = lerp(0, e3, smooth(S.lin('derive', 26, 6))) + (1.04 - e3) * smooth(S.lin('attr', 44, 6));
  // a derive offered to a function: it slides in, touches, and is refused
  const t = S.f - S.at('refuse');
  const fnX = STRIP.x + KX[3] + kw('fn') / 2;
  const tagW = DERIVE_DEBUG.length * 22 * ADV + 28;
  const tx = t < 0 ? 1400 : lerp(1400, fnX, smooth(t / 18));
  const ty = t < 18 ? 770 : t < 24 ? lerp(770, STRIP.y + 9, (t - 18) / 6) : lerp(STRIP.y + 9, 764, smooth((t - 24) / 12));
  const red = cl01((t - 22) / 4), rot = -7 * smooth((t - 24) / 12);
  return (<>
    <H at={0} color={C.blue}>Attribute-like</H>
    {S.on('make') && !S.on('route', 16) ? (() => { const m = S.sp('make'), k = smooth(S.lin('route', 16)); return (
      <div style={{position: 'absolute', left: lerp(UX + 60, u.colX(0), k), top: lerp(300, u.lineTop(0), k), opacity: Math.min(1, m * 1.5) * (1 - k), fontFamily: mono, fontSize: lerp(96, US, k), fontWeight: 700, color: C.gold, lineHeight: 1.5, padding: `0 ${lerp(30, 0, k)}px`, borderRadius: 18, border: `${3 * (1 - k)}px dashed ${rgba(C.gold, 0.7)}`, transform: `scale(${0.85 + 0.15 * m})`, transformOrigin: 'left top'}}>#[…]</div>); })() : null}
    <Lab x={UX + 60} y={470} s={34} c={C.text} o={S.ease('make', 14, 40) * (1 - S.lin('route', 8))}>an attribute of your own</Lab>
    <RustCard code={ROUTE_USE} x={UX} y={UY} s={US} w={640} at="route" border={C.blue} />
    <Svg>
      {b1 > 0 ? <rect x={r1.x} y={r1.y} width={r1.w} height={r1.h} rx={9} fill={rgba(C.teal, 0.1 * b1)} stroke={C.teal} strokeWidth={3.5} strokeDasharray={per(r1)} strokeDashoffset={per(r1) * (1 - b1)} /> : null}
      {b2 > 0 ? <rect x={r2.x} y={r2.y} width={r2.w} height={r2.h} rx={10} fill={rgba(C.violet, 0.07 * b2)} stroke={C.violet} strokeWidth={3.5} strokeDasharray={per(r2)} strokeDashoffset={per(r2) * (1 - b2)} /> : null}
    </Svg>
    {/* the toy route prints both inputs while compiling */}
    <TerminalCard x={UX} y={452} w={820} s={DS} at="first" d={6} cmd="cargo run -q" rows={4}
      lines={[{t: ROUTE_ATTR, at: 'first', d: 34, c: C.teal}, {t: ROUTE_ITEM, at: 'second', d: 28, c: C.violet}, {t: ROUTE_HOME, at: 'second', d: 40}]} />
    {S.on('second', 40) ? <Illus x={UX} y={686} t="output trimmed" o={S.ease('second', 12, 40)} /> : null}
    {/* the definition: two token streams */}
    <RustCard code={ROUTE_DEF} x={DX} y={DY} s={DS} at="two" border={C.violet}
      hl={[{line: 1, at: 'first', color: C.teal, from: pA, to: pB}, {line: 1, at: 'second', color: C.violet, from: qA, to: qB}]} />
    {S.on('two') ? <Illus x={DX + 760} y={186} t="for example" o={S.ease('two', 12)} /> : null}
    <Lab x={DX} y={372} s={28} c={C.teal} o={S.ease('first', 14, 10)}><M c={C.text}>attr</M>: what's inside the attribute</Lab>
    <Lab x={DX} y={416} s={28} c={C.violet} o={S.ease('second', 14, 10)}><M c={C.text}>item</M>: the item it's attached to</Lab>
    {/* the kinds of item, tinted where each macro may go */}
    {S.on('derive') ? <>
      <Fx x={STRIP.x} y={STRIP.y} w={STRIP.w} h={STRIP.h} effects={[linearGradientTint({start: [edge - 0.004, 0.5], end: [edge + 0.004, 0.5], startColor: C.teal, endColor: 'rgba(94,196,182,0)', amount: 0.52})]}>
        {KINDS.map((k, i) => { const p = S.ease('derive', 10, i * 2); return (
          <div key={k} style={{position: 'absolute', left: KX[i], top: 10 + (1 - p) * 14, width: kw(k), height: STRIP.h - 20, opacity: p, borderRadius: 10, background: `linear-gradient(180deg, ${NICKEL_L}, ${NICKEL} 55%, ${NICKEL_D})`, boxShadow: `inset 0 -3px 0 ${rgba('#000000', 0.25)}, 0 6px 12px rgba(0,0,0,0.45)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontSize: KS, fontWeight: 700, color: '#1d1a16'}}>{k}</div>); })}
      </Fx>
      <Lab x={STRIP.x + KX[0]} y={STRIP.y + STRIP.h + 6} s={28} c={C.teal} o={S.ease('derive', 14, 20)}>derive: these three</Lab>
      <Lab x={STRIP.x + KX[3]} y={STRIP.y + STRIP.h + 6} s={28} c={C.teal} o={S.ease('attr', 14, 30)}>attribute: other items too</Lab>
    </> : null}
    {/* a derive on a function: refused */}
    {t >= 0 ? <>
      <div style={{position: 'absolute', left: tx - tagW / 2, top: ty - 40, width: tagW, height: 40, transform: `rotate(${rot}deg)`, borderRadius: 8, background: red > 0 ? `linear-gradient(180deg, ${rgba(C.red, 0.25 * red)}, ${rgba(C.red, 0.12 * red)}), ${PAPER}` : PAPER, border: `2px solid ${red > 0 ? C.red : PAPER_D}`, boxShadow: '0 6px 12px rgba(0,0,0,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontSize: 22, fontWeight: 700, color: INK, opacity: smooth(t / 6)}}>{DERIVE_DEBUG}</div>
      <Tick x={fnX + tagW / 2 + 14} y={686} at="refuse" d={24} cross s={40} />
    </> : null}
    <CompilerMessage text={E0774} x={UX} y={912} s={DS} at="refuse" d={30} />
    {S.on('refuse', 30) ? <Illus x={UX + 1135} y={934} t="output trimmed" o={S.ease('refuse', 12, 36)} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0502 Function-like: the gauge
const QX = 100, QY = 210, QS = 30;
const TOKS = ['SELECT', '*', 'FROM', 'posts', 'WHERE', 'id', '=', '1'];
const TCOL = (() => { const s = SQL_CALL; let at = s.indexOf('(') + 1; return TOKS.map(t => { const c = s.indexOf(t, at); at = c + t.length; return c; }); })();
const TS = 26, TPAD = 10, TGAP = 10, ROWX = 132, ROWY = 352;
const tw = (t: string, s = TS) => t.length * s * ADV + 2 * TPAD * s / TS;
const ROW = TOKS.map((_, i) => ROWX + TOKS.slice(0, i).reduce((a, t) => a + tw(t) + TGAP, 0));
const GX = 1240, GY = 360, GW = 520, GH = 200;
const SLOT = {x: GX + 110, y: GY + 64, w: 300, h: 84};
const GS = 48; // the size of the word in the slot
const Tile: React.FC<{x: number; y: number; t: string; s?: number; o?: number; c?: string; bad?: number; rot?: number; glow?: number}> = ({x, y, t, s = TS, o = 1, c = IN_C, bad = 0, rot = 0, glow = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, height: s * 1.5, padding: `0 ${TPAD * s / TS}px`, opacity: o, transform: `rotate(${rot}deg)`, borderRadius: 8 * s / TS, background: `linear-gradient(180deg, ${rgba(c, 0.32)}, ${rgba(c, 0.2)})`, border: `2px solid ${bad > 0 ? C.red : glow > 0 ? C.green : c}`, boxShadow: glow > 0 ? `0 0 ${18 * glow}px ${rgba(C.green, 0.7 * glow)}` : '0 6px 12px rgba(0,0,0,0.4)', fontFamily: mono, fontSize: s, lineHeight: `${s * 1.5 - 4}px`, fontWeight: 700, color: C.text, whiteSpace: 'pre'}}>
    {bad > 0 && t === 'SELEKT' ? <>SELE<span style={{color: C.red}}>K</span>T</> : t}
  </div>
);
export const S0502: React.FC = () => {
  const S = useS();
  const g = rustGeom(QX, QY, QS), dg = rustGeom(QX, 640, 24);
  // the call: typed in; later retyped with SELEKT
  const tb = S.f - S.at('bad');
  const code = tb < 0 ? SQL_CALL : tb < 6 ? SQL_CALL.replace('SELECT', 'SELE' + 'CT'.slice(0, 2 - Math.floor(tb / 3))) : tb < 12 ? SQL_CALL.replace('SELECT', 'SELE' + 'KT'.slice(0, 1 + Math.floor((tb - 6) / 6))) : SQL_BAD_CALL;
  // tokens lifted out of the brackets into a row
  const lift = (i: number) => smooth(S.lin('work', 18, i * 3));
  // the first token held up to the gauge, then put back
  const toG = smooth(S.lin('check', 26, 14)) * (1 - smooth(S.lin('one', 20)));
  const fits = S.ease('check', 10, 40) * (1 - S.lin('bad', 8));
  // one stream: gaps close, the bar drops above the definition
  const close = smooth(S.lin('one', 20, 20)), drop = smooth(S.lin('one', 24, 40));
  const barY = lerp(ROWY, 584, drop);
  const slotX = SLOT.x + (SLOT.w - tw('SELECT', GS)) / 2, slotY = SLOT.y + (SLOT.h - GS * 1.5) / 2;
  // SELEKT: from the call to the gauge; it stops short and bumps
  const bk = smooth(cl01((tb - 12) / 22)), bump = tb > 34 && tb < 46 ? Math.sin((tb - 34) / 12 * Math.PI) * -16 : 0;
  const badX = lerp(g.colX(TCOL[0]) - TPAD, SLOT.x - tw('SELEKT', GS) - 8, bk) - bump, badY = lerp(g.lineTop(0), slotY, bk);
  const badS = lerp(QS, GS, bk);
  const prog = cl01((tb - 30) / 20) * 0.42;
  return (<>
    <H at={0} color={C.blue}>Function-like</H>
    <RustCard code={code} x={QX} y={QY} s={QS} w={980} at="look" type="look" typeDur={36} border={C.blue} />
    <Lab x={1120} y={214} s={28} c={C.text} o={S.ease('look', 14, 30) * (1 - S.lin('check', 10))}>looks like a function call</Lab>
    <Lab x={1120} y={258} s={28} c={C.text} o={S.ease('any', 14) * (1 - S.lin('check', 10))}>any number of arguments</Lab>
    <Lab x={1120} y={214} s={28} c={C.gold} o={S.ease('check', 14, 10)}>checked while the program compiles</Lab>
    <Lab x={1120} y={258} s={28} c={C.gold} o={S.ease('far', 14)}>far more than a pattern can do</Lab>
    {/* the gauge */}
    {S.on('check') ? <div style={{position: 'absolute', inset: 0, opacity: S.ease('check', 12)}}>
      <Svg>
        <Plate x={GX} y={GY} w={GW} h={GH} tone="brass" bevel={12}>
          <rect x={SLOT.x - GX - 4} y={SLOT.y - GY - 4} width={SLOT.w + 8} height={SLOT.h + 8} rx={12} fill={BRASS_D} />
          <rect x={SLOT.x - GX} y={SLOT.y - GY} width={SLOT.w} height={SLOT.h} rx={10} fill="#3a2a10" />
          <rect x={SLOT.x - GX} y={SLOT.y - GY + SLOT.h - 6} width={SLOT.w} height={6} rx={3} fill={BRASS_L} opacity={0.35} />
          <Cut x={SLOT.x - GX + SLOT.w / 2} y={SLOT.y - GY + SLOT.h / 2 + GS * 0.36} s={GS} t="SELECT" m a="middle" c="#1a1206" />
          <Cut x={GW / 2} y={46} s={24} t="a query must start with" a="middle" c="#3a2608" w={700} />
        </Plate>
      </Svg>
    </div> : null}
    {/* the row of tokens, lifted out of the brackets */}
    {S.on('work') ? TOKS.map((t, i) => {
      const p = lift(i);
      const x0 = g.colX(TCOL[i]) - TPAD, y0 = g.lineTop(0);
      let x = lerp(x0, ROW[i], p) - close * (i * TGAP), y = lerp(y0, barY, p) - Math.sin(Math.PI * p) * 30;
      let s = TS;
      if (i === 0 && toG > 0) { x = lerp(x, slotX, toG); y = lerp(y, slotY, toG) - Math.sin(Math.PI * toG) * 60; s = lerp(TS, GS, toG); }
      return <Tile key={i} x={x} y={y} t={t} s={s} o={Math.min(1, p * 3)} glow={i === 0 ? fits * toG : 0} />;
    }) : null}
    {close > 0 ? <div style={{position: 'absolute', left: ROWX - 8, top: barY - 6, width: ROW[7] + tw('1') - ROWX - 7 * TGAP + 16, height: TS * 1.5 + 12, borderRadius: 12, border: `3px solid ${rgba(C.teal, close)}`}} /> : null}
    <Lab x={QX} y={426} s={28} c={C.text} o={S.ease('work', 14, 30) * (1 - S.lin('one', 10, 30))}>a token stream, worked on with ordinary Rust</Lab>
    {S.on('check', 42) && !S.on('bad') ? <Tick x={GX + GW - 70} y={GY + 64} at="check" d={42} s={48} /> : null}
    {/* the definition: one token stream */}
    <RustCard code={SQL_DEF} x={QX} y={640} s={24} at="one" border={C.violet} hl={[{line: 1, at: 'one', d: 56, color: C.teal, from: SQL_DEF.split('\n')[1].indexOf('input'), to: SQL_DEF.split('\n')[1].indexOf(') ->')}]} />
    {S.on('one') ? <Illus x={QX + 610} y={600} t="for example" o={S.ease('one', 12)} /> : null}
    <Lab x={QX} y={640 + 44 + 72 + 12} s={28} c={C.teal} o={S.ease('one', 14, 56) * (1 - S.lin('bad', 10))}>one token stream: what's inside the brackets</Lab>
    {/* it fits: the query prints */}
    <TerminalCard x={1000} y={640} w={820} s={22} at="sel" cmd="cargo run -q" rows={5} out="bad"
      lines={[{t: ROUTE_ATTR, at: 'sel', d: 26, c: C.dim}, {t: ROUTE_ITEM, at: 'sel', d: 29, c: C.dim}, {t: ROUTE_HOME, at: 'sel', d: 32, c: C.dim}, {t: SQL_OUT, at: 'sel', d: 38, c: C.green}]} />
    {/* SELEKT: doesn't fit; the build stops at the call */}
    {tb >= 12 ? <Tile x={badX} y={badY} t="SELEKT" s={badS} bad={cl01((tb - 34) / 4)} rot={tb > 34 ? -4 * smooth((tb - 34) / 12) : 0} /> : null}
    {tb >= 36 ? <Tick x={GX + GW - 70} y={GY + 64} at="bad" d={36} s={48} cross /> : null}
    {tb >= 30 ? <Svg>
      <rect x={QX} y={772} width={1720} height={8} rx={4} fill={rgba(C.slate, 0.25)} />
      <rect x={QX} y={772} width={1720 * prog} height={8} rx={4} fill={tb >= 50 ? C.red : C.green} />
      {tb >= 50 ? <circle cx={QX + 1720 * 0.42} cy={776} r={10} fill={C.red} /> : null}
    </Svg> : null}
    <CompilerMessage text={SQL_BAD_ERR} x={QX} y={790} s={22} at="bad" d={50} />
    {tb >= 50 ? <Illus x={QX + 860} y={952} t="output trimmed" o={S.ease('bad', 12, 56)} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0601 Close: the gang cutter
const NAMES = ['Pancakes', 'Waffle', 'Topping'];
const PIV: Pt = [1030, 1300], KK = 1.6;
const BL = {x: 820, y: 300, w: 320, h: 120, gap: 20};
const NS = 54, NX0 = BL.x + 36, NX1 = NX0 + 8 * NS * ADV, NY = BL.y + 78;
const GANG: Pt[] = NAMES.map((_, i) => [i * (BL.w + BL.gap), 0]);
export const S0601: React.FC = () => {
  const S = useS();
  const id = useUid();
  const light = S.ease('comp', 30);
  // the gang waits parked below the blanks, goes in on "a crate of its own", cuts all three at once, and parks again
  const cut = S.lin('crate', 104, 22);
  const pre = smooth(S.lin('crate', 20, 2));
  const park = smooth(S.lin('crate', 30, 128));
  const start: Pt = [NX0 - 10, NY - NS * 0.34];
  const rest: Pt = [NX1 + 20, BL.y + BL.h + 44];
  const C0: Pt = cut <= 0 ? [lerp(rest[0], start[0], pre), lerp(rest[1], start[1], pre)]
    : cut < 1 ? [lerp(NX0 - 10, NX1 + 10, cut), NY - NS * 0.34 + Math.sin(cut * Math.PI * 2 * 13) * NS * 0.33]
    : [lerp(NX1 + 10, rest[0], park), lerp(NY - NS * 0.34, rest[1], park)];
  const Sx = stylusAt(PIV, C0, KK);
  const m0 = stylusAt(PIV, [BL.x, BL.y], KK), mW = BL.w / KK, mH = BL.h / KK;
  const mt = stylusAt(PIV, [NX0, NY], KK);
  const live = cut > 0 && cut < 1 ? 1 : 0;
  const slot = S.ease('decl', 14) * (1 - 0.6 * S.lin('decl', 20, 60));
  // tokens in, tokens out: a pulse runs up the beam from the stylus to the gang
  const pulse = S.lin('proc', 34, 8);
  const pp: Pt = [lerp(Sx[0], C0[0], pulse), lerp(Sx[1], C0[1], pulse)];
  const sweep = S.lin('every', 40);
  return (<>
    <H at={0} color={C.blue}>Code that writes code</H>
    <Lab x={100} y={290} w={660} s={36} c={C.text} o={S.ease('decl', 16)} style={{lineHeight: 1.3}}><span style={{color: C.blue}}>declarative:</span><br />match the shape, write per match</Lab>
    <Lab x={100} y={450} w={660} s={36} c={C.text} o={S.ease('proc', 16)} style={{lineHeight: 1.3}}><span style={{color: C.violet}}>procedural:</span><br />tokens in, tokens out</Lab>
    <Lab x={100} y={630} w={660} s={36} c={C.gold} o={S.ease('when', 16)} style={{lineHeight: 1.3}}>when a function can't do it</Lab>
    <div style={{position: 'absolute', inset: 0, opacity: 0.3 + 0.7 * light}}>
      <Svg>
        <defs>
          <clipPath id={id + 'b'}><rect x={780} y={214} width={1080} height={786} rx={8} /></clipPath>
          <linearGradient id={id + 's'} x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor="#fff" stopOpacity={0} /><stop offset="0.5" stopColor="#fff" stopOpacity={0.55} /><stop offset="1" stopColor="#fff" stopOpacity={0} /></linearGradient>
        </defs>
        <g clipPath={`url(#${id}b)`}>
          <BenchTop x={780} y={214} w={1080} h={786} light={0.55 + 0.45 * light} />
          {/* the master: #name, raised, clamped */}
          <Plate x={m0[0] - 30} y={m0[1] - 10} w={mW + 60} h={mH + 20} tone="brass" bevel={9}>
            <rect x={mt[0] - (m0[0] - 30) - 8} y={mt[1] - (m0[1] - 10) - NS / KK * 0.95} width={(NX1 - NX0) / KK + 16} height={NS / KK * 1.3} rx={8} fill="none" stroke={C.gold} strokeWidth={3} strokeDasharray="8 6" opacity={0.35 + 0.65 * slot} />
            <Raised x={mt[0] - (m0[0] - 30)} y={mt[1] - (m0[1] - 10)} s={NS / KK} t="#name" m c="#8f6420" />
          </Plate>
          <Clamp x={m0[0] - 30} y={m0[1] + mH / 2} dir={1} s={0.5} />
          {/* the blanks, cut all at once */}
          {NAMES.map((n, i) => {
            const bx = BL.x + i * (BL.w + BL.gap), cx = C0[0] + GANG[i][0];
            return (
              <Plate key={n} x={bx} y={BL.y} w={BL.w} h={BL.h} tone="nickel" bevel={12}>
                <defs><clipPath id={id + 'c' + i}><rect x={-40} y={-40} width={Math.max(0, cx - bx + 40) + (cut >= 1 ? 2000 : 0)} height={BL.h + 80} /></clipPath></defs>
                {cut > 0 ? <g clipPath={`url(#${id}c${i})`}><Cut x={NX0 - BL.x} y={NY - BL.y} s={NS} t={n} m fresh={live * 0.6} /></g> : null}
                {sweep > 0 && sweep < 1 ? <rect x={-BL.w + (BL.w * 2 + 2 * (BL.w + BL.gap)) * sweep - i * (BL.w + BL.gap)} y={0} width={BL.w * 0.6} height={BL.h} fill={`url(#${id}s)`} transform={`skewX(-20)`} /> : null}
              </Plate>
            );
          })}
          {GANG.map(([ox], i) => <Chips key={i} x={C0[0] + ox} y={C0[1]} t={S.f} on={live} seed={'g' + i} />)}
          <Pantograph P={PIV} S={Sx} k={KK} glow={live} f={S.f} cutters={GANG} />
          {pulse > 0 && pulse < 1 ? <circle cx={pp[0]} cy={pp[1]} r={14} fill="#ffd27a" opacity={0.85 * Math.sin(Math.PI * pulse)} /> : null}
        </g>
        <rect x={780} y={214} width={1080} height={786} rx={8} fill="none" stroke="#000" strokeOpacity={0.5} strokeWidth={4} />
      </Svg>
    </div>
  </>);
};
