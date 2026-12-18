// Cold open: the ring on the leg becomes the struct; the title punched into a ring band.
import React from 'react';
import {shine} from '@remotion/effects/shine';
import {sphere} from '@remotion/effects/sphere';
import {C, FONT, H, Chip, Svg, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom, paintRust} from '../rustkit';
import {Fx, Illus, Lab, Badge} from '../motifs';
import {RobinInHand, RingBand, Socket, SocketShape, Tile, Board, Form, Tx, Ln, LEGX, LEGY, TC, ALU, ALU2, ALU3, CHALK, INK, mono, lerp, cl01, smooth, path, mix, dk, NEVER} from '../world';
import {RING_ALL, RING, DERIVE_PEQ, EQ_BY_HAND, EQ_BY_HAND_OUT, DISPLAY_DERIVE, DISPLAY_ERR, DISPLAY_IMPL, DISPLAY_OUT, DEBUG_CATCH_OUT, PRINT_DISPLAY} from '../code';

// ------------------------------------------------------------------ S0001 One line above a struct
const CARD = {x: 330, y: 404, s: 26};
const SOCKETS: {k: string; shape: SocketShape; verb: string; trait: string; x: number; y: number}[] = [
  {k: 'print', shape: 'bubble', verb: 'print', trait: 'Debug', x: 520, y: 292},
  {k: 'cmp', shape: 'bars', verb: 'compare', trait: 'PartialEq', x: 960, y: 292},
  {k: 'sort', shape: 'stairs', verb: 'sort', trait: 'Ord', x: 1400, y: 292},
  {k: 'keys', shape: 'keyhole', verb: 'hash map key', trait: 'Hash', x: 740, y: 772},
  {k: 'copy', shape: 'double', verb: 'copy', trait: 'Copy', x: 1180, y: 772},
];
export const S0001: React.FC = () => {
  const S = useS();
  const g = rustGeom(CARD.x, CARD.y, CARD.s);
  const L = RING_ALL.split('\n');
  const W = Math.round(Math.max(...L.map(l => l.length)) * CARD.s * 0.6 + 72), Hc = 44 + L.length * CARD.s * 1.5;
  const enter = S.sp('bird', 0, {damping: 16});
  const ring = S.on('band') ? S.ease('band', 18) : 0, click = interpolate(S.f, [S.at('band', 16), S.at('band', 19), S.at('band', 34)], [0, 1, 0], CL);
  const turn = S.on('caught') ? S.ease('caught', 26) : 0;
  // the ring's outline lifts off the leg and grows into the card's border
  const lift = S.on('card') ? smooth(S.lin('card', 30)) : 0, away = smooth(S.lin('card', 26, 4));
  const BX = 560, BY = 440, BS = 1.25;
  const rx = BX + LEGX * BS, ry = BY + LEGY * BS;
  const fr = {x: lerp(rx - 64, CARD.x, lift), y: lerp(ry - 44, CARD.y, lift), w: lerp(128, W, lift), h: lerp(88, Hc, lift)};
  const cardIn = S.on('card', 28) ? S.ease('card', 10, 28) : 0;
  // the engraving's two parts fly to the field lines
  const eng = (t: string, dx: number, line: number, col: number) => {
    const p = smooth(S.lin('card', 26, 6));
    if (!S.on('card') || cardIn >= 1) return null;
    const x = lerp(rx + dx * 1.25, g.colX(col), p), y = lerp(ry + 9, g.lineY(line) + 9, p);
    return <Tx x={x} y={y} s={lerp(26, CARD.s, p)} c={mix('#3b4049', C.gold, p)} m a="start" o={1 - cardIn}>{t}</Tx>;
  };
  const typed = S.on('line') ? Math.floor(L[0].length * S.lin('line', 40)) : 0;
  const fill = S.on('line', 36) ? S.ease('line', 18, 36) : 0;
  const tn = S.ease('what', 14);
  return (<>
    {/* the bird in the hand */}
    {away < 1 ? <Svg style={{opacity: Math.min(1, enter * 1.4) * (1 - away), transform: `translate(${-away * 260}px, ${(1 - enter) * 160 + away * 80}px)`}}>
      <RobinInHand x={BX} y={BY} s={BS} ring={ring} turn={turn} click={click} band={lift <= 0} />
      {click > 0 ? <circle cx={rx} cy={ry} r={50 + 40 * (1 - click)} fill="none" stroke={ALU3} strokeWidth={4} opacity={click * 0.8} /> : null}
    </Svg> : null}
    {S.on('band', 20) && !S.on('card') ? <Lab x={rx - 330} y={ry - 22} s={28} c={C.dim} o={S.ease('band', 12, 20)}>the ring</Lab> : null}
    {/* the outline in flight, then the card */}
    {lift > 0 && cardIn < 1 ? <Svg><rect x={fr.x} y={fr.y} width={fr.w} height={fr.h} rx={lerp(30, 18, lift)} fill={rgba('#1b1e25', lift * 0.9)} stroke={mix(ALU, C.violet, lift)} strokeWidth={lerp(8, 4, lift)} />{eng("'K'", -40, 2, 12)}{eng('40211', 4, 3, 12)}</Svg> : null}
    {cardIn > 0 ? <RustCard x={CARD.x} y={CARD.y} s={CARD.s} code={RING_ALL} w={W} at="card" d={28} lineAt={[NEVER]} /> : null}
    {cardIn > 0 && typed > 0 ? <div style={{position: 'absolute', left: g.colX(0), top: g.lineTop(0), height: g.lh, lineHeight: `${g.lh}px`, fontFamily: mono, fontSize: CARD.s, whiteSpace: 'pre'}}>{paintRust(L[0].slice(0, typed))}{typed < L[0].length ? <span style={{background: rgba(C.text, 0.8)}}> </span> : null}</div> : null}
    {cardIn > 0 ? <Illus x={CARD.x + W - 170} y={CARD.y + Hc + 14} t="for example" o={cardIn} /> : null}
    {/* five sockets, one per verb */}
    <Svg>
      {SOCKETS.map(k => { if (!S.on(k.k)) return null; const p = S.sp(k.k); return (
        <g key={k.k} opacity={Math.min(1, p * 1.5)}>
          <Socket x={k.x} y={k.y + (1 - p) * 30} shape={k.shape} fill={fill} c={TC[k.trait]} s={0.86 + 0.14 * p} />
          {S.on('need') && fill < 1 ? <Tx x={k.x} y={k.y + 14} s={40} c={C.dim} o={S.ease('need', 10) * (1 - fill)}>?</Tx> : null}
          <Tx x={k.x} y={k.y < 500 ? k.y - 62 : k.y + 92} s={26} c={C.dim} w={600}>{k.verb}</Tx>
          {tn > 0 ? <Tx x={k.x + 92} y={k.y + 12} s={28} c={TC[k.trait]} m a="start" o={tn}>{k.trait}</Tx> : null}
        </g>); })}
    </Svg>
  </>);
};

// ------------------------------------------------------------------ S0002 Title
const TITLE = 'Field by Field';
export const S0002: React.FC = () => {
  const S = useS();
  const strip = S.sp('strip', 0, {damping: 17});
  const X0 = 170, X1 = 1750, Y = 400, Hs = 210;
  const fs = 136, adv = fs * 0.6, tx0 = 960 - (TITLE.length * adv) / 2;
  const per = 4, t0 = S.at('title');
  const n = Math.max(0, Math.min(TITLE.length, Math.floor((S.f - t0) / per) + 1));
  const ci = Math.min(TITLE.length - 1, Math.max(0, Math.floor((S.f - t0) / per)));
  const ph = ((S.f - t0) % per) / per;
  const punching = S.f >= t0 - 12 && S.f < t0 + TITLE.length * per + 6;
  const px = S.f < t0 ? tx0 + adv / 2 : tx0 + (ci + 0.5) * adv;
  const dip = S.f < t0 ? 0 : Math.sin(Math.min(1, ph) * Math.PI);
  const sub = S.ease('sub', 26);
  return (<>
    <Svg style={{opacity: Math.min(1, strip * 1.4), transform: `translateY(${(1 - strip) * 80}px)`}}>
      <defs>
        <linearGradient id="t2band" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={ALU3} /><stop offset="0.25" stopColor={ALU} /><stop offset="0.7" stopColor="#aeb4be" /><stop offset="1" stopColor={ALU2} /></linearGradient>
        <linearGradient id="t2sheen" x1="0" x2="1"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="0.5" stopColor="#fff" stopOpacity="0.28" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
      </defs>
      <rect x={X0 + 10} y={Y + 24} width={X1 - X0} height={Hs} rx={18} fill="#000" opacity={0.4} />
      {/* the band, unrolled; its right end still keeps a little of the curl */}
      <path d={`M${X0},${Y + 18} Q${X0},${Y} ${X0 + 18},${Y} L${X1 - 40},${Y} C${X1 + 10},${Y} ${X1 + 30},${Y + 40} ${X1 + 30},${Y + Hs / 2} C${X1 + 30},${Y + Hs - 40} ${X1 + 10},${Y + Hs} ${X1 - 40},${Y + Hs} L${X0 + 18},${Y + Hs} Q${X0},${Y + Hs} ${X0},${Y + Hs - 18} Z`} fill="url(#t2band)" stroke="#6e747e" strokeWidth={3} />
      <rect x={X0 + 30} y={Y + 10} width={X1 - X0 - 120} height={8} rx={4} fill="#ffffff" opacity={0.5} />
      <clipPath id="t2clip"><rect x={X0} y={Y} width={X1 - X0} height={Hs} rx={18} /></clipPath>
      <rect x={X0 + lerp(-200, X1 - X0, cl01((S.f - 10) / 80))} y={Y} width={240} height={Hs} fill="url(#t2sheen)" clipPath="url(#t2clip)" />
      <Tx x={X0 + 40} y={Y + Hs - 22} s={24} c="#5b616b" m a="start" w={700} ls={3}>K 40211</Tx>
      {/* the punched letters: an impression (dark) with a lit lower lip */}
      {TITLE.split('').map((ch, i) => {
        if (i >= n || ch === ' ') return null;
        const age = S.f - (t0 + i * per);
        const sq = interpolate(age, [0, 2, 6], [1.25, 0.92, 1], CL);
        const x = tx0 + (i + 0.5) * adv, y = Y + Hs / 2 + fs * 0.36;
        return (
          <g key={i} transform={`translate(${x},${y - fs * 0.36}) scale(${sq}) translate(${-x},${-(y - fs * 0.36)})`}>
            <Tx x={x} y={y + 2.5} s={fs} c="#ffffff" m o={0.55}>{ch}</Tx>
            <Tx x={x} y={y} s={fs} c="#3a3f48" m>{ch}</Tx>
          </g>
        );
      })}
      {/* the punch: a steel rod that strikes each letter in turn */}
      {punching ? <g transform={`translate(${px},${Y - 30 + 22 * dip})`} opacity={interpolate(S.f, [t0 - 12, t0 - 4, t0 + TITLE.length * per, t0 + TITLE.length * per + 6], [0, 1, 1, 0], CL)}>
        <rect x={-24} y={-200} width={48} height={170} rx={6} fill="#8d949f" /><rect x={-24} y={-200} width={14} height={170} fill={ALU3} opacity={0.6} />
        <path d="M-24,-30 L24,-30 L14,0 L-14,0 Z" fill="#6d737d" />
        <rect x={-30} y={-210} width={60} height={22} rx={6} fill="#5d636c" />
      </g> : null}
    </Svg>
    <Lab x={0} w={1920} center y={680} s={46} wt={600} c={C.text} o={sub} style={{transform: `translateY(${(1 - sub) * 16}px)`}}>what derive writes for you, and what it asks of every field</Lab>
  </>);
};

// ------------------------------------------------------------------ S0101 Writing the impl block for you
const RC = {x: 110, y: 300, s: 32};
const IC = {x: 620, y: 300, s: 28};
export const S0101: React.FC = () => {
  const S = useS();
  const rl = [DERIVE_PEQ, ...RING.split('\n')];
  const rg = rustGeom(RC.x, RC.y, RC.s), ig = rustGeom(IC.x, IC.y, IC.s);
  const il = EQ_BY_HAND.split('\n');
  const RW = Math.round(Math.max(...rl.map(l => l.length)) * RC.s * 0.6 + 72), RH = 44 + rl.length * RC.s * 1.5;
  const IW = Math.round(Math.max(...il.map(l => l.length)) * IC.s * 0.6 + 72), IH = 44 + il.length * IC.s * 1.5;
  const FX = {x: 80, y: 276, w: 1760, h: 330};
  // one band of light: across the derive line, then on across the blank card
  const prog = S.on('derive') ? interpolate(S.f, [S.at('derive', 14), S.at('derive', 96)], [0, 1], {...CL, easing: (t: number) => t}) : 0;
  const bandX = FX.x + prog * FX.w;
  const typed = S.on('derive') ? Math.floor(rl[0].length * S.lin('derive', 14)) : 0;
  const shining = S.on('derive', 14) && prog < 1;
  const hand = S.ease('hand', 16);
  const dimDerive = 1 - 0.6 * hand;
  const impl = S.on('impl') ? S.sp('impl') : 0;
  const hlP = S.ease('put', 10) * (1 - S.lin('names', 8)), hlN = S.ease('names', 10) * (1 - S.lin('hand', 8));
  const cmp = (k: string, d: number, c0: number, c1: number) => S.on(k, d) ? <div style={{position: 'absolute', left: ig.colX(c0) - 6 - FX.x, top: ig.lineTop(2) - FX.y, width: (c1 - c0) * IC.s * 0.6 + 12, height: ig.lh, borderRadius: 6, background: rgba(C.gold, 0.18), border: `2px solid ${rgba(C.gold, 0.8)}`, opacity: S.ease(k, 8, d) * (1 - S.lin('put', 10))}} /> : null;
  const cards = (
    <div style={{position: 'absolute', inset: 0}}>
      {/* the Ring card, with its empty line on top */}
      <div style={{position: 'absolute', left: RC.x - FX.x, top: RC.y - FX.y, width: RW, height: RH, borderRadius: 18, background: '#1b1e25', border: `2px solid ${rgba(C.violet, 0.45)}`, borderTop: `5px solid ${C.violet}`, boxSizing: 'border-box'}} />
      {hlP > 0 ? <div style={{position: 'absolute', left: rg.colX(0) - 8 - FX.x, top: rg.lineTop(0) - FX.y, width: rl[0].length * RC.s * 0.6 + 16, height: rg.lh, borderRadius: 6, background: rgba(C.gold, 0.16 * hlP), border: `2px solid ${rgba(C.gold, 0.7 * hlP)}`}} /> : null}
      {hlN > 0 ? <div style={{position: 'absolute', left: rg.colX(9) - 4 - FX.x, top: rg.lineTop(0) - FX.y, width: 9 * RC.s * 0.6 + 8, height: rg.lh, borderRadius: 6, background: rgba(C.teal, 0.18 * hlN), border: `2px solid ${rgba(C.teal, 0.8 * hlN)}`}} /> : null}
      {rl.map((l, i) => (i === 0 && typed === 0) ? null : (
        <div key={i} style={{position: 'absolute', left: rg.colX(0) - FX.x, top: rg.lineTop(i) - FX.y, height: rg.lh, lineHeight: `${rg.lh}px`, fontFamily: mono, fontSize: RC.s, whiteSpace: 'pre', color: C.text, opacity: i === 0 ? dimDerive : 1}}>{paintRust(i === 0 ? l.slice(0, typed) : l)}</div>))}
      {/* the impl card: blank (dotted) until the light writes it */}
      {impl > 0 ? <div style={{position: 'absolute', left: IC.x - FX.x, top: IC.y - FX.y, width: IW, height: IH, borderRadius: 18, background: '#1b1e25', border: `3px ${hand > 0.5 ? 'solid' : 'dashed'} ${rgba(hand > 0.5 ? C.blue : C.slate, 0.5 + 0.4 * hand)}`, borderTop: hand > 0.5 ? `5px solid ${C.blue}` : undefined, boxSizing: 'border-box', opacity: Math.min(1, impl * 1.5)}} /> : null}
      {impl > 0 ? <div style={{position: 'absolute', left: IC.x - FX.x, top: IC.y - FX.y, width: Math.max(0, Math.min(IW, bandX - IC.x)), height: IH, overflow: 'hidden'}}>
        {il.map((l, i) => <div key={i} style={{position: 'absolute', left: ig.colX(0) - IC.x, top: ig.lineTop(i) - IC.y, height: ig.lh, lineHeight: `${ig.lh}px`, fontFamily: mono, fontSize: IC.s, whiteSpace: 'pre', color: C.text}}>{paintRust(l)}</div>)}
      </div> : null}
      {cmp('fields', 0, 8, 35)}{cmp('fields', 14, 39, 66)}
    </div>
  );
  return (<>
    <H at="trait" color={C.violet}>Writing the impl block for you</H>
    {shining ? <Fx x={FX.x} y={FX.y} w={FX.w} h={FX.h} effects={[shine({progress: cl01(lerp(-0.05, 1.05, prog)), angle: 0, haloSigma: 150, coreSigma: 40, haloIntensity: 0.32, coreIntensity: 0.4})]}>{cards}</Fx>
      : <div style={{position: 'absolute', left: FX.x, top: FX.y, width: FX.w, height: FX.h}}>{cards}</div>}
    <Lab x={RC.x} y={RC.y - 46} s={26} c={C.dim} o={S.ease('trait', 12, 8)}>a type</Lab>
    {S.on('pr') ? <div style={{position: 'absolute', left: RC.x, top: RC.y + RH + 26, display: 'flex', gap: 14, opacity: S.ease('pr', 12) * (1 - 0.6 * S.lin('derive', 10))}}>
      <Chip color={TC.Debug} size={26}>printable</Chip><Chip color={TC.PartialEq} size={26}>comparable</Chip></div> : null}
    {impl > 0 ? <Lab x={IC.x} y={IC.y - 46} s={26} c={hand > 0.5 ? C.blue : C.dim} o={Math.min(1, impl * 1.5)}>{hand > 0.5 ? 'an impl block, written by hand' : S.on('std') ? 'an impl block, with a standard behaviour' : 'an impl block'}</Lab> : null}
    {S.on('derive', 30) ? <Illus x={IC.x + IW - 330} y={IC.y + IH + 14} t="roughly what derive writes" o={S.ease('derive', 10, 30)} /> : null}
    {S.on('put') ? <Lab x={RC.x} y={RC.y + RH + 90} s={26} c={C.gold} w={480} o={S.ease('put', 12) * (1 - S.lin('hand', 10))}>{S.on('names') ? 'the traits’ names, in brackets' : 'derive, above the struct'}</Lab> : null}
    <TerminalCard x={IC.x} y={IC.y + IH + 70} s={28} at="hand" d={10} cmd="cargo run -q" cmdAt={S.at('hand', -30)} lines={[{t: EQ_BY_HAND_OUT, at: 'hand', d: 22, c: C.green}]} />
  </>);
};

// ------------------------------------------------------------------ S0102 Nine traits
const SLOT = (i: number) => 110 + i * 255;
const TW = 200, TH = 96, BASE = 640, UP = BASE - TH - 20;
const NINE: {n: string; k: string; slot: number; top?: boolean}[] = [
  {n: 'Debug', k: 'debug', slot: 0}, {n: 'PartialEq', k: 'peq', slot: 1}, {n: 'Eq', k: 'eq', slot: 1, top: true},
  {n: 'PartialOrd', k: 'pord', slot: 2}, {n: 'Ord', k: 'ord', slot: 2, top: true}, {n: 'Clone', k: 'clone', slot: 3}, {n: 'Copy', k: 'copy', slot: 3, top: true},
  {n: 'Hash', k: 'hash', slot: 4}, {n: 'Default', k: 'def', slot: 5},
];
export const S0102: React.FC = () => {
  const S = useS();
  const lit = S.ease('those', 14);
  return (<>
    <H at="nine" color={C.gold}>Nine traits you can derive</H>
    <Svg>
      {/* the shelf they stand on */}
      <rect x={80} y={BASE + TH + 6} width={1780} height={16} rx={6} fill="#3a3027" opacity={S.ease('nine', 16)} />
      <rect x={80} y={BASE + TH + 6} width={1780} height={4} rx={2} fill="#6b5640" opacity={S.ease('nine', 16)} />
      {NINE.map(t => {
        if (!S.on(t.k)) return null;
        const arrive = S.sp(t.k, 0, {damping: 14});
        // a second tile arrives in the next slot, then lifts and settles on the first
        const lift = t.top ? smooth(S.lin(t.k, 16, 12)) : 0;
        const x0 = SLOT(t.top ? t.slot + 1 : t.slot), x1 = SLOT(t.slot);
        const x = lerp(x0, x1, lift), y = t.top ? lerp(BASE, UP, lift) - 90 * Math.sin(lift * Math.PI) : BASE;
        const dim = S.on('other') && !S.on('those') ? 0.55 : 1;
        return <g key={t.n} transform={`translate(0,${(1 - arrive) * 60})`} opacity={Math.min(1, arrive * 1.6) * (dim + (1 - dim) * lit)}><Tile x={x} y={y} w={TW} h={TH} name={t.n} ts={29} /></g>;
      })}
      {/* Ord's second leg, reaching across to Eq */}
      {S.on('ord', 26) ? <g opacity={S.ease('ord', 10, 26)}>
        <path d={`M${SLOT(2) + 10},${UP + 30} L${SLOT(1) + TW - 26},${UP + 30}`} stroke={TC.Ord} strokeWidth={9} strokeLinecap="round" />
        <circle cx={SLOT(1) + TW - 26} cy={UP + 30} r={10} fill={TC.Ord} stroke="#14161b" strokeWidth={3} />
        <circle cx={SLOT(2) + 10} cy={UP + 30} r={8} fill={dk(TC.Ord, 0.3)} />
      </g> : null}
      {S.on('other') ? <g opacity={S.ease('other', 12) * (1 - 0.6 * lit)}><Tile x={SLOT(6)} y={BASE} w={TW} h={TH} name="" dash /><Tx x={SLOT(6) + TW / 2} y={BASE + TH / 2 + 14} s={40} c={C.dim}>+</Tx></g> : null}
    </Svg>
    {S.on('other') ? <Lab x={SLOT(6) - 10} y={BASE + TH + 44} w={TW + 20} center s={24} c={C.dim} wt={600} o={S.ease('other', 12, 6) * (1 - 0.5 * lit)}>derives that libraries define</Lab> : null}
    {S.on('macro') ? <Lab x={SLOT(5) + 60} y={430} w={400} center s={26} c={C.dim} wt={600} o={S.ease('macro', 12) * (1 - 0.6 * lit)}>a procedural macro: code that writes code</Lab> : null}
    {S.on('one') ? <Lab x={SLOT(0)} y={400} w={SLOT(4) + TW - SLOT(0)} center s={32} c={C.text} wt={600} o={S.ease('one', 14)}>one standard behaviour each, for almost any type</Lab> : null}
    {S.on('those') ? <Lab x={SLOT(0)} y={BASE + TH + 44} w={SLOT(5) + TW - SLOT(0)} center s={28} c={C.gold} o={lit}>from the standard library: these nine</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0103 The one that isn't there
const GW = 1800, GH = 870;
const FACTS: {t: string; m?: boolean}[][] = [
  [{t: 'K 40211', m: true}, {t: 'robin'}, {t: '72.5 mm', m: true}],
  [{t: 'robin'}, {t: 'caught at the east net'}, {t: 'juvenile'}],
  [{t: '72.5 mm', m: true}, {t: 'juvenile'}, {t: 'wing moulting'}],
  [{t: 'K 40211', m: true}, {t: 'caught at the east net'}, {t: 'wing moulting'}],
];
const Globe: React.FC = () => (
  <div style={{position: 'absolute', inset: 0, background: '#1d4250', overflow: 'hidden'}}>
    {Array.from({length: 12}, (_, i) => <div key={i} style={{position: 'absolute', left: 0, width: GW, top: i * 72, height: 2, background: '#5b8a95', opacity: 0.35}} />)}
    {Array.from({length: 16}, (_, i) => <div key={i} style={{position: 'absolute', left: i * GW / 16, top: 0, width: 2, height: GH, background: '#5b8a95', opacity: 0.3}} />)}
    {FACTS.map((set, p) => (
      <div key={p} style={{position: 'absolute', left: p * GW / 4, width: GW / 4, top: GH * 0.335, height: GH * 0.33, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between'}}>
        {set.map((f, i) => <div key={i} style={{fontFamily: f.m ? mono : FONT, fontSize: 36, fontWeight: 700, color: '#20262b', background: '#efe7d4', borderRadius: 10, padding: '6px 18px', whiteSpace: 'nowrap', boxShadow: '0 4px 0 #b9ad92'}}>{f.t}</div>)}
      </div>))}
  </div>
);
export const S0103: React.FC = () => {
  const S = useS();
  const a = S.sp('disp', 0, {damping: 16});
  // which face is in front: a slow drift, then a face per beat, then a stop between faces
  const q = path(S.f, [[0, -0.3], [S.at('which', -2), -0.05], [S.at('which', 20), 1], [S.at('which', 44), 1], [S.at('which', 64), 2], [S.at('which', 88), 2], [S.at('which', 108), 3], [S.at('guess', -10), 3], [S.at('guess', 18), 3.5]]);
  const rot = -(q + 0.5) * 90 + 180;
  const gone = smooth(S.lin('self', 22));
  const R0 = 300 * (0.6 + 0.4 * a) * (1 - 0.4 * gone);
  const board = S.on('visitor') ? S.ease('visitor', 16) : 0;
  const chalk = S.on('visitor', 8) ? Math.floor(DISPLAY_OUT.length * S.lin('visitor', 40, 8)) : 0;
  const form = S.on('debug') ? S.ease('debug', 14) : 0;
  const ink = S.on('debug', 6) ? Math.floor(DEBUG_CATCH_OUT.length * S.lin('debug', 36, 6)) : 0;
  return (<>
    <H at="disp" color={C.teal}>The one that isn't there</H>
    {gone < 1 ? <div style={{position: 'absolute', inset: 0, opacity: 1 - gone, transform: `translateY(${-gone * 60}px) scale(${1 - 0.15 * gone})`, transformOrigin: '960px 560px'}}>
      {/* the globe steps back when the compiler answers, so the error sits clearly in front */}
      <div style={{position: 'absolute', inset: 0, opacity: 1 - 0.72 * (S.on('err') ? S.ease('err', 12) : 0)}}>
      <div style={{position: 'absolute', left: 760, top: 900, width: 400, height: 40, borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(0,0,0,.55), transparent)', opacity: a}} />
      <Fx x={60} y={160} w={GW} h={GH} effects={[sphere({radius: R0, rotationY: rot, rotationX: -8, position: [0.5, 0.46], render: 'front', shading: 0.55})]}><Globe /></Fx>
      <div style={{position: 'absolute', left: 960 - R0, top: 560 - R0, width: 2 * R0, height: 2 * R0, borderRadius: '50%', background: 'radial-gradient(circle at 34% 28%, rgba(255,255,255,.2), transparent 45%)', opacity: a}} />
      </div>
      <Illus x={1300} y={860} t="illustration" />
      {S.on('curly') ? <div style={{position: 'absolute', left: 1330, top: 260, opacity: S.ease('curly', 12)}}><Badge t="Display" color={C.teal} s={30} /><div style={{marginTop: 14}}><Ln x={0} y={0} t={PRINT_DISPLAY} s={26} style={{position: 'relative'}} /></div></div> : null}
      {S.on('people') ? <Lab x={1330} y={400} w={480} s={26} c={C.dim} wt={600} o={S.ease('people', 12)}>for the people who use your program</Lab> : null}
      {S.on('which') ? <Lab x={110} y={420} w={420} s={30} c={C.text} wt={700} o={S.ease('which', 12)}>Which parts? In what form?</Lab> : null}
      {S.on('err') ? <div style={{position: 'absolute', left: 0, top: 0, opacity: S.ease('err', 10)}}>
        <Ln x={960 - DISPLAY_DERIVE.length * 30 * 0.3 - 18} y={430} t={DISPLAY_DERIVE} s={30} bg />
        <CompilerMessage text={DISPLAY_ERR} x={960 - (DISPLAY_ERR.length * 26 * 0.6 + 72) / 2} y={528} s={26} at="err" d={6} />
        <Illus x={960 + (DISPLAY_ERR.length * 26 * 0.6 + 72) / 2 - 180} y={620} t="output trimmed" />
      </div> : null}
    </div> : null}
    {/* written by hand, and what a visitor is told */}
    <RustCard x={100} y={236} s={25} code={DISPLAY_IMPL} at="self" d={12} border={C.teal} />
    {board > 0 ? <Svg style={{opacity: board, transform: `translateY(${(1 - board) * 40}px)`}}>
      <Board x={100} y={520} w={860} h={220}>
        <Tx x={150} y={648} s={42} c={CHALK} a="start" w={600} i>{DISPLAY_OUT.slice(0, chalk)}</Tx>
      </Board>
    </Svg> : null}
    {board > 0 ? <Lab x={120} y={480} s={24} c={C.dim} o={board}>the visitors' board</Lab> : null}
    {S.on('left') ? <Svg style={{opacity: S.ease('left', 12)}}>
      <RingBand x={1130} y={630} w={150} h={84} text="K 40211" ts={27} />
      <path d={`M1036,672 L1224,588`} stroke={C.red} strokeWidth={7} strokeLinecap="round" opacity={S.ease('left', 10, 10)} />
      <Tx x={1130} y={740} s={26} c={C.dim} w={600}>left out, on purpose</Tx>
    </Svg> : null}
    {form > 0 ? <Svg style={{opacity: form}}>
      <Form x={100} y={846} w={1340} h={124} title="RINGER'S RECORD · DEBUG">
        <Tx x={124} y={936} s={24} c={INK} m a="start" w={600}>{DEBUG_CATCH_OUT.slice(0, ink)}</Tx>
      </Form>
    </Svg> : null}
  </>);
};
