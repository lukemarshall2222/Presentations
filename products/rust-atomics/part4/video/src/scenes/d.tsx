// S4 a guard, S5 recap
import React, {useMemo} from 'react';
import {colorKey} from '@remotion/effects/color-key';
import {duotone} from '@remotion/effects/duotone';
import {C, FONT, MONO, HAND, rgba, useS, TH, ST, mix, seg, cl01, Sv, Tx, Studio, OnAir, Figure} from '../world';
import {Note, Illus, Fx} from '../series';
import {RustCard, TerminalCard, CompilerMessage, rustGeom, paintRust} from '../rustkit';
import {Ring, rnd} from '../kit';
import {R} from '../palette';
import {bakeTokens, type Tok} from '../bakes';
import {Corridor, RFig} from './a';
import * as code from '../code';

const pick = (t: string, idx: number[]) => { const L = t.split('\n'); return idx.map(i => L[i]).join('\n'); };
const Cap: React.FC<{x: number; y: number; w?: number; at: string | number; d?: number; s?: number; c?: string; out?: string | number; children?: React.ReactNode}> = ({x, y, w, at, d = 0, s = 32, c = C.text, out, children}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  return <div style={{position: 'absolute', left: x, top: y, width: w, fontFamily: FONT, fontSize: s, fontWeight: 700, color: c, opacity: S.lin(at, 12, d) * (out === undefined ? 1 : 1 - S.lin(out, 10))}}>{children}</div>;
};

// ------------------------------------------------------------------ S0401 brackets in the gutter
export const S0401: React.FC = () => {
  const S = useS();
  const OX = 1060, OY = 140, os = 26, g = rustGeom(OX, OY, os);
  const named = S.at('named');
  const fixAt = S.at('never', 54);
  const gold = S.ease(named, 20, 30), green = S.ease(named, 20, 46);
  const over = S.on('never') ? S.ease('never', 10) : 0;
  const back = S.ease(fixAt, 18);
  const gEnd = mix(g.lineTop(6) - 6, g.lineTop(4) + os * 0.75, back);
  const bracket = (x: number, y0: number, y1: number, c: string, p: number) => p <= 0 ? null : <path d={`M${x + 14},${y0} L${x},${y0} L${x},${mix(y0, y1, p)} L${x + 14},${mix(y0, y1, p)}`} stroke={c} strokeWidth={8} fill="none" strokeLinejoin="round" />;
  const goldEnd = g.lineTop(5) - 6;
  return <>
    <Studio lx={50} ly={10} dim={0.1} />
    {/* a reference with an end: the &mut T, wrapped in a type of our own */}
    {S.on('ends') ? <div style={{position: 'absolute', left: 90, top: 150, opacity: S.lin('ends', 12) * (1 - 0.5 * S.lin('guard', 10))}}>
      <div style={{position: 'relative', display: 'inline-block', padding: S.on('type') ? '14px 24px 14px 24px' : 0, border: S.on('type') ? `4px solid ${ST.acq}` : '4px solid transparent', borderRadius: 18}}>
        <span style={{fontFamily: MONO, fontSize: 34, color: C.gold, background: C.panel, borderRadius: 10, padding: '6px 14px'}}>&amp;mut T</span>
        {S.on('type') ? <span style={{marginLeft: 22, fontFamily: FONT, fontSize: 28, color: C.text, opacity: S.lin('type', 12)}}>acts like a reference · does something when dropped</span> : null}
      </div>
      {S.on('guard') ? <div style={{marginTop: 8, fontFamily: FONT, fontSize: 30, fontWeight: 800, color: ST.acq, opacity: S.lin('guard', 12)}}>a guard</div> : null}
    </div> : null}
    {!S.on(named, 40) ? <RustCard code={code.GUARD_NOLIFE} x={90} y={290} s={30} at="guard" hl={[{line: 1, at: named, from: 10, to: 11, color: C.red}]} />
      : <RustCard code={code.GUARD_STRUCT} x={90} y={290} s={30} at={0} hl={[{line: 0, at: S.at(named, 40), from: 17, to: 19, color: C.gold}, {line: 1, at: S.at(named, 40), from: 10, to: 12, color: C.gold}]} />}
    <CompilerMessage text={pick(code.E0106, [0, 3, 4, 6, 8, 9])} x={90} y={510} s={26} at={named} out="never" />
    <Illus x={90} y={800} t="output trimmed" at={named} out="never" />
    <RustCard code={code.OUTLIVES} x={OX} y={OY} s={os} at={named} d={10} />
    <Sv>
      {bracket(OX - 76, g.lineTop(2) + 6, goldEnd, C.gold, gold)}
      {bracket(OX - 40, g.lineTop(3) + 6, green >= 1 ? gEnd : g.lineTop(6) - 6, ST.acq, green)}
      {over > 0 && back < 1 ? <path d={`M${OX - 40},${goldEnd} L${OX - 40},${gEnd} L${OX - 26},${gEnd}`} stroke={C.red} strokeWidth={10} fill="none" opacity={over * (1 - back)} /> : null}
      {gold > 0.9 ? <Tx x={OX - 86} y={g.lineTop(2) + 26} s={28} a="end" f={MONO} c={C.gold} w={700} o={cl01((gold - 0.9) * 10)}>x</Tx> : null}
      {green > 0.9 ? <Tx x={OX - 50} y={g.lineTop(3) + 26} s={28} a="end" f={MONO} c={ST.acq} w={700} o={cl01((green - 0.9) * 10)}>g</Tx> : null}
    </Sv>
    {S.on('never') ? <div style={{position: 'absolute', left: 920, top: 500, opacity: (1 - 0.7 * back), transform: `translateX(${(1 - S.ease('never', 16, 4)) * 60}px)`}}>
      <CompilerMessage text={pick(code.E0597, [0, 3, 4, 5, 6, 7, 8])} x={0} y={0} s={26} at="never" d={4} />
    </div> : null}
    <Cap x={1060} y={850} w={800} at={fixAt} d={10} s={34}>a guard can never outlive its lock</Cap>
  </>;
};

// ------------------------------------------------------------------ S0402 only from inside
export const S0402: React.FC = () => {
  const S = useS();
  const YX = 1000, YY = 150, YW = 860, YH = 380, GATE = [1150, 1270];
  const lit = S.on('returns', 16) ? 1 : 0;
  const halves = S.ease('returns', 20, 24);
  const out = S.ease('only', 50, 6);
  // the guard: assembled at the lock, then walks out through the gate
  const path = (p: number) => p < 0.5 ? [mix(1330, GATE[0] + 60, p * 2), mix(390, 470, p * 2)] : [mix(GATE[0] + 60, 1210, (p - 0.5) * 2), mix(470, 640, (p - 0.5) * 2)];
  const [gx, gy] = path(out);
  const plug = S.ease('only', 30, 70);
  const plugY = mix(700, YY + YH + 26, plug);
  const sock = [1650, YY + YH - 40];
  return <>
    <Studio lx={70} ly={20} />
    <RustCard code={code.GUARD_LOCK} x={90} y={140} s={28} at={0} hl={[{line: 1, at: 'returns', color: ST.acq, from: 4, to: 42}, {line: 4, at: 'private', color: ST.acq}]} />
    <Sv>
      {/* the module's yard: thick walls, one gate at the bottom */}
      <path d={`M${GATE[0]},${YY + YH} L${YX},${YY + YH} L${YX},${YY} L${YX + YW},${YY} L${YX + YW},${YY + YH} L${GATE[1]},${YY + YH}`} stroke="#6b625a" strokeWidth={26} fill={rgba('#000', 0.15)} strokeLinejoin="round" />
      <path d={`M${GATE[0]},${YY + YH} L${YX},${YY + YH} L${YX},${YY} L${YX + YW},${YY} L${YX + YW},${YY + YH} L${GATE[1]},${YY + YH}`} stroke="#8a8077" strokeWidth={26} strokeDasharray="2 34" fill="none" />
      <Tx x={YX + 30} y={YY + 52} s={30} f={MONO} c={C.violet} w={700} a="start">mod spin</Tx>
      <OnAir x={1330} y={250} w={200} lit={lit} glow={0.3} />
      <rect x={1270} y={330} width={120} height={64} rx={10} fill={ST.metalK} stroke={ST.metal} strokeWidth={3} />
      <Tx x={1330} y={372} s={26} f={MONO} c={C.text} w={700}>lock</Tx>
      {/* the guard's private field: a cable back to the lock */}
      {halves > 0 ? <path d={`M1330,394 C1330,440 ${gx},${gy - 70} ${gx},${gy - 30}`} stroke={ST.acq} strokeWidth={5} fill="none" opacity={halves} />
        : null}
      {halves > 0 ? <g transform={`translate(${gx},${gy})`}>
        <rect x={-70 - 60 * (1 - halves)} y={-30} width={70} height={60} rx={10} fill={rgba(ST.acq, 0.2)} stroke={ST.acq} strokeWidth={4} />
        <rect x={60 * (1 - halves)} y={-30} width={70} height={60} rx={10} fill={rgba(ST.acq, 0.2)} stroke={ST.acq} strokeWidth={4} />
        {halves >= 1 ? <Tx x={0} y={10} s={28} f={MONO} c={ST.acq} w={800}>Guard</Tx> : null}
      </g> : null}
      {/* the socket for `lock`, inside the far wall, and an outside plug that can't reach it */}
      <circle cx={sock[0]} cy={sock[1]} r={20} fill={ST.metalK} stroke={ST.metal} strokeWidth={4} />
      <Tx x={sock[0]} y={sock[1] - 32} s={24} f={MONO} c={C.dim} w={700}>lock</Tx>
      {S.on('only', 60) ? <g opacity={S.lin('only', 10, 60)}>
        <Figure x={1820} y={830} s={0.55} c={TH.C} arm={[1760, plugY + 70]} />
        <path d={`M1760,${plugY + 70} L${sock[0]},${plugY + 70} L${sock[0]},${plugY + 14}`} stroke={C.dim} strokeWidth={5} fill="none" />
        <rect x={sock[0] - 14} y={plugY - 10} width={28} height={26} rx={4} fill={ST.metal} />
        {plug >= 1 ? <path d={`M${sock[0] - 18},${plugY - 22} l12,10 l-8,4 l14,12`} stroke={C.red} strokeWidth={4} fill="none" /> : null}
      </g> : null}
    </Sv>
    {S.on('only', 100) ? <div style={{position: 'absolute', left: 960, top: 845, opacity: S.lin('only', 12, 100)}}>
      <CompilerMessage text={pick(code.E0451, [0, 3, 4])} x={0} y={0} s={26} at="only" d={100} />
    </div> : null}
    <Cap x={90} y={470} w={860} at="only" d={30} s={34}>if a guard exists, the lock is held</Cap>
    {S.on('mark') ? <CompilerMessage text={code.W_PRINTED + '\n' + code.W_HELP} x={90} y={560} s={26} at="mark" /> : null}
    <Note x={90} y={810} w={860} at="mark" d={10}>today's compiler asks for the placeholder: output trimmed</Note>
  </>;
};

// ------------------------------------------------------------------ S0403 see-through (colorKey)
export const S0403: React.FC = () => {
  const S = useS();
  const key = S.ease('deref', 30, 6);
  const push = S.ease('unsafe', 30);
  const cells = push >= 1 ? ['1', '2', '2'] : ['1', '2'];
  const CX = 1150, CY = 330, CW = 700, CH = 360;
  return <>
    <Studio lx={70} ly={30} />
    <RustCard code={code.DEREF} x={90} y={130} s={26} at={0} hl={[{line: 5, at: 'unsafe', color: C.red, from: 8, to: 14}, {line: 3, at: 'existence', color: ST.acq}, {line: 4, at: 'existence', color: ST.acq}]} />
    <RustCard code={code.DEREF_MUT} x={90} y={510} s={26} at={0} d={10} hl={[{line: 4, at: 'unsafe', color: C.red, from: 8, to: 14}]} />
    {/* the data behind the guard */}
    <Sv>
      <Tx x={1500} y={440} s={28} c={C.dim} w={700}>the data</Tx>
      {cells.map((c, i) => <g key={i} opacity={i === 2 ? cl01((push - 0.8) * 5) : 1}>
        <rect x={1300 + i * 110} y={470} width={96} height={96} rx={12} fill={rgba(C.gold, 0.18)} stroke={C.gold} strokeWidth={4} />
        <Tx x={1348 + i * 110} y={534} s={48} f={MONO} c={C.gold} w={700}>{c}</Tx></g>)}
      <Tx x={1440} y={620} s={26} f={MONO} c={C.gold} w={700}>Vec</Tx>
    </Sv>
    <Fx x={CX} y={CY} w={CW} h={CH} effects={key > 0.02 ? [colorKey({keyColor: '#00ff00', similarity: 0.42 * key, smoothness: 0.08, spillSuppression: 0.4})] : []}>
      <div style={{position: 'absolute', inset: 0, background: '#00ff00', border: `22px solid ${ST.metalK}`, borderRadius: 18, boxSizing: 'border-box'}} />
      <div style={{position: 'absolute', left: 40, top: -2, fontFamily: MONO, fontSize: 28, fontWeight: 800, color: ST.acq, background: ST.metalK, padding: '0 12px'}}>Guard</div>
    </Fx>
    {S.on('unsafe') ? <Sv>
      <path d={`M1020,${CY + CH + 70} L${mix(1040, 1520, push)},${CY + CH + 70} L${mix(1040, 1520, push)},${mix(CY + CH + 70, 580, push)}`} stroke={C.blue} strokeWidth={6} fill="none" strokeLinejoin="round" />
      <Tx x={1030} y={CY + CH + 60} s={30} f={MONO} c={C.blue} w={700} a="start">g.push(2)</Tx>
    </Sv> : null}
    <Cap x={1100} y={860} w={800} at="existence" s={32}>the guard's existence means the lock is held</Cap>
    <Illus x={1700} y={280} at="act" />
  </>;
};

// ------------------------------------------------------------------ S0404 up and off (Matter.js, reverse gravity)
const CH = 20.4, BX = 1000;
const tok = (t: string, col: number, y: number, guard = false): Tok => ({t, x: BX + (col + t.length / 2) * CH, y, w: t.length * CH + 14, guard});
const TOKS: Tok[] = [tok('let', 0, 620), tok('mut', 4, 620), tok('g', 8, 620, true), tok('=', 10, 620), tok('x.lock();', 12, 620), tok('g.push(2);', 0, 700), tok('g.push(2);', 0, 780), tok('}', 0, 860)];
export const S0404: React.FC = () => {
  const S = useS();
  const go = S.at('end', 6);
  const SW: [number, number] = [TOKS[2].x, 440];
  const B = useMemo(() => bakeTokens(TOKS, go + 120, go, SW[0], SW[1]), [go]);
  const k = Math.max(0, Math.min(B.snap.length - 1, S.f));
  const snap = B.snap[k];
  const off = B.hit >= 0 && S.f >= B.hit;
  return <>
    <Studio lx={70} ly={20} />
    <RustCard code={code.DROP_IMPL} x={90} y={130} s={28} at={0} hl={[{line: 2, at: 'stores', color: ST.rel}]} />
    <RustCard code={code.UNLOCK_SIG} x={90} y={430} s={28} at="gone">
      <div style={{position: 'absolute', left: 20, right: 20, top: 44, height: 6, background: C.red, transformOrigin: 'left', transform: `scaleX(${S.ease('gone', 16, 8)})`}} />
    </RustCard>
    <Cap x={90} y={560} w={820} at="gone" d={20} s={32}>the lock is released whenever the guard goes</Cap>
    <div style={{position: 'absolute', left: 960, top: 560, width: 880, height: 360, borderRadius: 18, background: R.code, border: `2px solid ${rgba(C.violet, 0.45)}`, borderTop: `5px solid ${C.violet}`}} />
    <div style={{position: 'absolute', left: 990, top: 520, fontFamily: MONO, fontSize: 24, color: C.dim}}>the second thread's block</div>
    <Sv>
      <OnAir x={1520} y={300} w={240} lit={off ? 0 : 1} glow={0.3} />
      <path d={`M${SW[0]},${SW[1] - 40} L${SW[0]},300 L1400,300`} stroke={ST.metalD} strokeWidth={4} fill="none" />
      <rect x={SW[0] - 26} y={SW[1] - 40} width={52} height={80} rx={8} fill={ST.metalK} stroke={ST.metal} strokeWidth={3} />
      <rect x={SW[0] - 8} y={SW[1] + (off ? -30 : 4)} width={16} height={26} rx={4} fill={ST.metal} />
      {TOKS.map((t, i) => { const p = snap[i]; const g = !!t.guard;
        return <g key={i} transform={`translate(${p.x},${p.y}) rotate(${p.a * 180 / Math.PI})`}>
          <rect x={-t.w / 2} y={-25} width={t.w} height={50} rx={8} fill={g ? rgba(ST.acq, 0.22) : rgba('#ffffff', 0.05)} stroke={g ? ST.acq : (i === 7 && S.on('end') ? C.gold : rgba('#ffffff', 0.12))} strokeWidth={g ? 4 : 2} />
          <text x={0} y={12} textAnchor="middle" fontFamily={MONO} fontSize={34} fontWeight={g ? 800 : 500} fill={g ? ST.acq : R.ident} style={{whiteSpace: 'pre'}}>{t.t}</text>
        </g>; })}
    </Sv>
    {off ? <div style={{position: 'absolute', left: 1300, top: 860, fontFamily: FONT, fontSize: 34, fontWeight: 800, color: C.text, opacity: S.lin(B.hit, 12, 16)}}>Nobody wrote an unlock.</div> : null}
    <Illus x={1700} y={940} at="end" />
  </>;
};

// ------------------------------------------------------------------ S0405 lit bands
const POUR = (() => {
  const order = Array.from({length: 2000}, (_, i) => ({i, r: rnd('pour' + i)})).sort((a, b) => a.r - b.r);
  let a = 0, b = 0;
  return order.map(({i}) => { const toB = i < 76; const n = toB ? b++ : a++; return {toB, n, i}; });
})();
export const S0405: React.FC = () => {
  const S = useS();
  const X0 = 830, X1 = 1560;
  const set = (y: number, first: 'A' | 'B', at: number, label: string) => {
    const pA = S.ease(at, 24, first === 'A' ? 0 : 40), pB = S.ease(at, 30, first === 'A' ? 34 : 0);
    const spanA = first === 'A' ? [0.04, 0.34] : [0.6, 0.9], spanB = first === 'A' ? [0.42, 0.92] : [0.04, 0.54];
    const px = (t: number) => mix(X0, X1, t);
    const band = (row: number, sp: number[], p: number, tiles: string[], c: string) => p <= 0 ? null : <g>
      <rect x={px(sp[0])} y={y + row * 90 - 28} width={(px(sp[1]) - px(sp[0])) * p} height={56} rx={10} fill={rgba(ST.lamp, 0.85)} />
      {p >= 1 ? tiles.map((t, i) => <g key={i}><rect x={px(sp[0]) + 16 + i * 62} y={y + row * 90 - 22} width={50} height={44} rx={8} fill={C.panel} stroke={c} strokeWidth={3} />
        <Tx x={px(sp[0]) + 41 + i * 62} y={y + row * 90 + 11} s={30} f={MONO} c={c} w={700}>{t}</Tx></g>) : null}
    </g>;
    const vec = first === 'A' ? [...(pA >= 1 ? ['1'] : []), ...(pB >= 1 ? ['2', '2'] : [])] : [...(pB >= 1 ? ['2', '2'] : []), ...(pA >= 1 ? ['1'] : [])];
    return <g opacity={S.lin(at, 10)}>
      <Tx x={X0} y={y - 50} s={26} c={C.dim} w={700} a="start">{label}</Tx>
      {[0, 1].map(r => <line key={r} x1={X0} y1={y + r * 90} x2={X1} y2={y + r * 90} stroke={C.line} strokeWidth={4} />)}
      <circle cx={X0 - 20} cy={y} r={10} fill={TH.A} /><circle cx={X0 - 20} cy={y + 90} r={10} fill={TH.B} />
      {band(0, spanA, pA, ['1'], TH.A)}{band(1, spanB, pB, ['2', '2'], TH.B)}
      <rect x={1610} y={y + 10} width={250} height={70} rx={12} fill={rgba(C.panel, 0.8)} stroke={C.line} strokeWidth={3} />
      <Tx x={1735} y={y + 57} s={32} f={MONO} c={C.gold} w={700}>[{vec.join(', ')}]</Tx>
    </g>;
  };
  const r0 = S.at('ran', 30);
  return <>
    <Studio lx={50} ly={10} dim={0.1} />
    <RustCard code={code.EXAMPLE} x={90} y={130} s={26} at={0} hl={[{line: 2, at: 'pushes', color: TH.A}, {line: 4, at: 'two', color: TH.B}, {line: 5, at: 'two', color: TH.B}, {line: 6, at: 'two', color: TH.B}]} />
    <Sv>
      {set(230, 'A', S.at('pushes'), 'one order')}
      {S.on('never') ? set(470, 'B', S.at('never'), 'or the other') : null}
      {S.on('ran') ? POUR.map((p, j) => { const t = seg(S.f, r0 + j * 0.03, r0 + j * 0.03 + 10); if (t <= 0) return null;
        const cols = 64, x = (p.toB ? 1440 : 870) + (p.n % cols) * 6, y = 960 - Math.floor(p.n / cols) * 6;
        return <rect key={j} x={x} y={mix(700, y, t * t)} width={5} height={5} fill={p.toB ? TH.B : TH.A} />; }) : null}
      {S.on('ran') ? <g opacity={S.lin(r0, 12, 70)}>
        <Tx x={1062} y={740} s={28} f={MONO} c={TH.A} w={700}>[1, 2, 2]: 1,924</Tx>
        <Tx x={1632} y={900} s={28} f={MONO} c={TH.B} w={700}>[2, 2, 1]: 76</Tx></g> : null}
    </Sv>
    <Cap x={830} y={690} w={760} at="never" d={60} s={30} out="ran">never mixed: the bands never overlap</Cap>
    <TerminalCard x={90} y={600} s={26} at="ran" cmd="" title="2,000 runs" lines={[{t: code.EX_OUT, at: 'ran', d: 4}, {t: code.EX_COUNTS, at: 'ran', d: 10}]} />
    <Note x={90} y={790} w={700} at="ran" d={20}>measured on one ARM64 laptop; four runs of 2,000: 29 to 86 came out as [2, 2, 1]</Note>
    <Cap x={90} y={900} w={700} at="usually" s={30}>the thread spawned first usually won</Cap>
  </>;
};

// ------------------------------------------------------------------ S0406 after the drop (duotone)
export const S0406: React.FC = () => {
  const S = useS();
  const X = 300, Y = 330, s = 40, g = rustGeom(X, Y, s);
  const L = code.DROP_EARLY.split('\n');
  const dark = S.on('doesnt');
  const tone = S.ease('doesnt', 18, 10);
  const W = 21 * s * 0.6 + 72;
  return <>
    <Studio lx={30} ly={20} />
    <Sv><OnAir x={X + W / 2} y={240} w={300} lit={dark ? 0 : 1} glow={0.3} /></Sv>
    <RustCard code={code.DROP_EARLY} x={X} y={Y} s={s} at={0} hl={[{line: 2, at: 'doesnt', color: C.dim}]} />
    {tone > 0 ? <Fx x={X + 2} y={g.lineTop(3)} w={W - 4} h={s * 1.5} effects={[duotone({darkColor: '#1d2026', lightColor: mixHex(R.ident, '#6b7180', tone), threshold: 0.25})]}>
      <div style={{position: 'absolute', inset: 0, background: R.code}} />
      <div style={{position: 'absolute', left: 30, top: 0, height: s * 1.5, lineHeight: `${s * 1.5}px`, fontFamily: MONO, fontSize: s, whiteSpace: 'pre', color: R.ident}}>{paintRust(L[3])}</div>
    </Fx> : null}
    {S.on('moved') ? <Sv><line x1={X + 30} y1={g.lineTop(4) - 6} x2={X + 30 + S.ease('moved', 14) * 10 * s * 0.6} y2={g.lineTop(4) - 6} stroke={C.red} strokeWidth={5} /></Sv> : null}
    <CompilerMessage text={pick(code.E0382, [0, 7, 8, 9, 10])} x={X} y={g.lineTop(4) + 30} s={26} at="moved" d={6} />
    <Illus x={X} y={g.lineTop(4) + 290} t="output trimmed" at="moved" d={6} />
    <Cap x={1060} y={360} w={800} at="what" s={52} out="doesnt">What happens?</Cap>
    <Ring x={1480} y={560} />
    <Cap x={1060} y={360} w={800} at="doesnt" s={40}>It doesn't compile.</Cap>
    <Cap x={1060} y={440} w={800} at="gone" s={32}><span style={{fontFamily: MONO, color: C.blue}}>drop</span> takes the guard by value: it's gone</Cap>
    <Cap x={1060} y={500} w={800} at="moved" s={32} c={C.dim}>the second push uses a moved value</Cap>
    <Cap x={1060} y={580} w={800} at="runs" s={34}>You find out before the program ever runs.</Cap>
  </>;
};
const mixHex = (a: string, b: string, p: number) => {
  const h = (s: string) => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16));
  const [x, y] = [h(a), h(b)];
  return '#' + x.map((v, i) => Math.round(mix(v, y[i], cl01(p))).toString(16).padStart(2, '0')).join('');
};

// ------------------------------------------------------------------ S0501 the corridor again
export const S0501: React.FC = () => {
  const S = useS();
  const u = S.at('unlocks');
  const ph = (a: number, b: number) => seg(S.f, u + a, u + b);
  // the presenter inside walks out; the door shuts and the lamp goes off by itself; the waiter stops boiling and steps in
  const open = Math.max(0.85 * ph(0, 12) * (1 - ph(40, 55)), 0.85 * ph(62, 74) * (1 - ph(96, 110)));
  const lit = S.f < u + 55 ? 1 : S.f < u + 110 ? 0 : 1;
  const outP = ph(10, 50);
  const stepIn = ph(66, 94);
  const rows = [
    {at: 'one', h: 'the lock', c: C.violet, chips: ['AtomicBool', 'swap(true, Acquire)', 'store(false, Release)', 'spin_loop()']},
    {at: 'interface', h: 'inside', c: C.teal, chips: ['UnsafeCell<T>', 'unsafe impl<T> Sync … where T: Send']},
    {at: 'guard', h: 'outside', c: ST.acq, chips: ['Guard', 'Deref', 'DerefMut', 'Drop']},
  ];
  return <>
    <Studio lx={30} ly={30} />
    <Corridor f={S.f} left={false} lit={[0, lit]} open={[0, open]} boil={S.f < u + 55} inside={[false, stepIn >= 1]} waiter={{dx: -215 * stepIn, o: 1 - seg(stepIn, 0.6, 1)}}>
      {outP > 0 && outP < 1 ? <RFig x={mix(760, 330, outP)} y={860} seed={5 + Math.floor(S.f / 6) % 2} c={rgba(C.text, 0.6)} /> : null}
      {outP >= 1 ? <RFig x={330} y={860} seed={5} c={rgba(C.text, 0.6)} /> : null}
    </Corridor>
    <div style={{position: 'absolute', left: 1220, top: 150, width: 660}}>
      {rows.map((r, i) => S.on(r.at) ? <React.Fragment key={i}>{i === 1 && S.on('burn') ? <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.gold, opacity: S.lin('burn', 12), marginBottom: 30}}>spin or sleep: measure</div> : null}<div style={{marginBottom: 34, opacity: S.lin(r.at, 12), transform: `translateY(${(1 - S.ease(r.at, 16)) * 20}px)`}}>
        <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, color: r.c, marginBottom: 10}}>{r.h}</div>
        <div style={{display: 'flex', flexWrap: 'wrap', gap: 12}}>{r.chips.map((c, j) => <span key={j} style={{fontFamily: MONO, fontSize: 27, color: C.text, background: C.panel, border: `2px solid ${rgba(r.c, 0.6)}`, borderRadius: 10, padding: '4px 12px', whiteSpace: 'pre'}}>{c}</span>)}</div>
      </div></React.Fragment> : i === 1 && S.on('burn') ? <div key="m" style={{fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.gold, opacity: S.lin('burn', 12), marginBottom: 30}}>spin or sleep: measure</div> : null)}
    </div>
    {S.on('unlocks') ? <div style={{position: 'absolute', left: 1220, top: 900, fontFamily: FONT, fontSize: 36, fontWeight: 800, color: C.text, opacity: S.lin('unlocks', 12)}}>The compiler checks the rest.</div> : null}
  </>;
};
