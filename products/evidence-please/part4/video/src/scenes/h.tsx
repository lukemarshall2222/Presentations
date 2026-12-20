// Coercing to types and to functions: a monoid as its set (longShadows); Booleans as propositions; a structure you can call.
import React from 'react';
import {longShadows} from '@remotion/effects/long-shadows';
import {C, FONT, MONO, H, Svg, useS, rgba, interpolate, CL} from '../kit';
import {LeanCard, Info, Nope, leanGeom, paintLean} from '../lean';
import {Illus, Lab, Tick, Fx} from '../motifs';
import {lerp, cl01, smooth, mix, mono, settle, dk, Adapter, ValCard, Slot, infoGeom, LILAC, LILAC3} from '../world';
import {MONOID, COESORT, FOLDMAP, FOLDMAP_CARRIER, EVAL_FOLD3, FOLD_OUT, COESORT_BOOL, CHECK_IF, CHECK_IF_OUT,
  ADDER, EVAL_ADD5, ADD5_ERR, COEFUN_CLASS, COEFUN_ADDER, EIGHT} from '../code';

const bumpX = (S: ReturnType<typeof useS>, at: string, x0: number, hit: number, d = 0) => {
  if (!S.on(at, d)) return x0;
  const t = (S.f - S.at(at, d)) / 30;
  if (t < 0.5) return lerp(x0, hit, smooth(t / 0.5));
  return lerp(hit, x0 + (hit - x0) * 0.55, settle((t - 0.5) / 0.9));
};

// ------------------------------------------------------------------ S0601 A monoid as its set
// the long form and the short form are the same listing with ".Carrier" in four places; check that before drawing it
if (FOLDMAP_CARRIER.split('.Carrier').join('') !== FOLDMAP) throw new Error('S0601: foldMap forms differ');
const MONO_CARDS = [
  {name: 'natAddMonoid', carrier: 'Nat', neutral: '0', op: '(· + ·)', steps: ['0', '+ 8', '+ 4', '+ 5'], res: '17'},
  {name: 'natMulMonoid', carrier: 'Nat', neutral: '1', op: '(· * ·)', steps: ['1', '× 8', '× 4', '× 5'], res: '160'},
  {name: 'stringMonoid', carrier: 'String', neutral: '""', op: 'String.append', steps: ['""', '"h"', '"d"', '"s"'], res: '"hds"'},
];
/** A card with the foldMap listing; each ".Carrier" shrinks away as p goes to 1. */
const CarrierCard: React.FC<{x: number; y: number; w: number; s: number; p: number; o: number}> = ({x, y, w, s, p, o}) => {
  const lh = s * 1.45, cw = s * 0.6;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, boxSizing: 'border-box', borderRadius: 16, background: '#111318', border: `2px solid ${C.line}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)', padding: `${s * 0.5}px 0`}}>
      {FOLDMAP_CARRIER.split('\n').map((ln, i) => {
        const parts = ln.split('.Carrier');
        return (
          <div key={i} style={{display: 'flex', height: lh, lineHeight: `${lh}px`, fontFamily: MONO, fontSize: s, whiteSpace: 'pre', paddingLeft: s * 0.8}}>
            {parts.map((t, j) => (
              <React.Fragment key={j}>
                <span>{paintLean(t, `${i}-${j}`)}</span>
                {j < parts.length - 1 && p < 0.98 ? <span style={{display: 'inline-block', flexShrink: 0, width: 8 * cw * (1 - p), overflow: 'hidden', opacity: 1 - p, color: C.gold, background: rgba(C.gold, 0.14 * (1 - p))}}>.Carrier</span> : null}
              </React.Fragment>
            ))}
          </div>
        );
      })}
    </div>
  );
};
export const S0601: React.FC = () => {
  const S = useS();
  const rowLit = (k: string) => (S.on(k) ? interpolate(S.f, [S.at(k), S.at(k, 8), S.at(k, 40), S.at(k, 52)], [0, 1, 1, 0.25], CL) : 0);
  const lab = S.on('struct') ? ['Carrier', 'neutral', 'op'] : ['set', 'neutral', 'operation'];
  const lits = [rowLit('math'), rowLit('neutral'), rowLit('op')];
  const runs = ['add', 'mul', 'first'].map(k => (S.on(k) ? Math.min(4, Math.floor((S.f - S.at(k)) / 5) + 1) : 0));
  const short = S.on('stand') ? smooth(S.lin('stand', 24)) : 0;
  const stand = S.on('carrier') ? S.sp('carrier', 0, {damping: 13}) : 0;
  const sh = S.on('carrier', 10) ? S.ease('carrier', 30, 10) : 0;
  return (<>
    <H color={C.violet}>A monoid as its set</H>
    {MONO_CARDS.map((m, i) => {
      const at = i === 0 ? 'math' : 'ex';
      if (!S.on(at, i * 6)) return null;
      const show = S.ease(at, 14, i * 6);
      const named = i > 0 || S.on('ex');
      return (
        <div key={i} style={{position: 'absolute', left: 90 + i * 315, top: 222, width: 300, opacity: show, transform: `translateY(${(1 - show) * 20}px)`, borderRadius: 14, background: C.panel, border: `2px solid ${i === 0 && S.on('carrier') ? C.gold : C.line}`, boxShadow: '0 12px 28px rgba(0,0,0,0.4)', overflow: 'hidden'}}>
          <div style={{padding: '6px 14px', background: C.panel2, fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.text, borderBottom: `1px solid ${C.line}`}}>{named ? m.name : 'a monoid'}</div>
          {[m.carrier, m.neutral, m.op].map((v, r) => (
            <div key={r} style={{display: 'flex', alignItems: 'center', height: 38, padding: '0 12px', background: rgba(C.violet, 0.22 * lits[r])}}>
              <div style={{width: 104, flexShrink: 0, fontFamily: FONT, fontSize: 21, fontWeight: 700, color: C.dim}}>{lab[r]}</div>
              <div style={{fontFamily: MONO, fontSize: 22, fontWeight: 700, color: r === 0 ? C.teal : r === 1 ? C.gold : C.text, opacity: named ? 1 : 0}}>{v}</div>
            </div>
          ))}
          <div style={{height: 40, padding: '0 14px', display: 'flex', alignItems: 'center', gap: 8, borderTop: `1px solid ${C.line}`, fontFamily: MONO, fontSize: 21, fontWeight: 700, color: C.gold, whiteSpace: 'pre', opacity: runs[i] > 0 ? 1 : 0}}>
            {m.steps.slice(0, runs[i]).join(' ')}{runs[i] >= 4 ? <span style={{color: C.green}}>{'  ' + m.res}</span> : null}
          </div>
        </div>
      );
    })}
    <LeanCard x={1040} y={222} w={800} s={22} at="struct" lines={MONOID.split('\n')} />
    <CarrierCard x={90} y={460} w={1010} s={22} p={short} o={S.on('fold') ? S.ease('fold', 14) : 0} />
    {S.on('fold') && short < 1 ? <Illus x={90} y={652} t="illustration: written with M.Carrier" o={S.ease('fold', 14) * (1 - short)} /> : null}
    {S.on('stand') ? <Lab x={600} y={652} s={24} c={C.gold} wt={700} o={S.ease('stand', 12, 20)}>M stands where a type is expected</Lab> : null}
    <LeanCard x={90} y={700} w={1050} s={22} at="pass" lines={EVAL_FOLD3.split('\n').map((t, i) => ({t, at: S.at(i === 0 ? 'add' : i === 1 ? 'mul' : 'first')}))} />
    <Info x={1156} y={690} w={170} s={24} at="add" d={12} lines={FOLD_OUT.split('\n').map((t, i) => ({t, at: S.at(i === 0 ? 'add' : i === 1 ? 'mul' : 'first', 14)}))} />
    <LeanCard x={1130} y={430} w={710} s={22} at="sort" lines={COESORT.split('\n')} />
    {S.on('target') ? <Lab x={1130} y={540} s={24} c={C.dim} wt={600} o={S.ease('target', 12)}>a sort: Type or Prop</Lab> : null}
    {/* M stands upright and casts its carrier */}
    {S.on('carrier') ? <>
      <div style={{position: 'absolute', left: 0, top: 0, opacity: Math.min(1, stand * 1.5)}}>
        <Fx x={1330} y={600} w={510} h={400} effects={[longShadows({length: 230 * sh, angle: 32, color: '#05060a', opacity: 0.75 * sh})]}>
          <div style={{position: 'absolute', left: 50, top: 40 + (1 - stand) * 60, width: 130, height: 150, borderRadius: 14, background: mix(C.panel2, C.gold, 0.18), border: `3px solid ${C.gold}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 88, fontWeight: 800, color: C.gold, transform: `perspective(600px) rotateX(${(1 - stand) * 70}deg)`, transformOrigin: '50% 100%'}}>M</div>
        </Fx>
      </div>
      <div style={{position: 'absolute', left: 1600, top: 880, fontFamily: MONO, fontSize: 64, fontWeight: 800, color: rgba(C.teal, 0.85 * sh), transform: 'skewX(-30deg) scaleY(0.8)', letterSpacing: 4}}>Nat</div>
      <Lab x={1340} y={800} s={22} c={C.dim} wt={600} o={sh}>its shadow: the carrier</Lab>
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S0602 Booleans as propositions
export const S0602: React.FC = () => {
  const S = useS();
  const SX = 1460, SY = 520;
  const ad = S.on('coerce') ? S.lin('coerce', 16) : 0;
  const morph = S.on('coerce', 18) ? smooth(S.lin('coerce', 14, 18)) : 0;
  const go = S.on('coerce', 32) ? smooth(S.lin('coerce', 20, 32)) : 0;
  const cx0 = bumpX(S, 'kinds', 1060, 1180);
  const cx = S.on('bools') ? lerp(S.on('kinds') ? cx0 : lerp(860, 1060, S.ease('bools', 18)), SX, go) : 860;
  const fit = S.on('coerce', 50) ? S.ease('coerce', 12, 50) : 0;
  const ig = infoGeom(90, 470, 28);
  const eq = CHECK_IF_OUT.indexOf('= true');
  const un = S.on('cond') ? S.ease('cond', 14) : 0;
  const W = lerp(150, 260, morph), c = mix(C.gold, C.teal, morph);
  return (<>
    <H color={C.violet}>Booleans as propositions</H>
    {S.on('bool') ? <Lab x={90} y={236} w={820} s={28} c={C.dim} wt={600} o={S.ease('bool', 12) * (1 - (S.on('coerce') ? S.ease('coerce', 12) : 0))}>Coe-Sort again: a Bool where a Prop is expected</Lab> : null}
    <LeanCard x={90} y={230} w={820} s={28} at="coerce" d={6} lines={COESORT_BOOL.split('\n')} />
    <LeanCard x={90} y={380} w={820} s={28} at="check" lines={[CHECK_IF]} />
    <Info x={90} y={470} w={820} s={28} at="cond" lines={[CHECK_IF_OUT]} />
    <Svg>
      {un > 0 ? <rect x={ig.col(eq)} y={ig.under(1)} width={6 * ig.cw * un} height={4} rx={2} fill={LILAC} /> : null}
      {S.on('dec') ? <g opacity={S.ease('dec', 12)}>
        {/* the if: its condition slot is shaped for a proposition */}
        <rect x={1100} y={SY - 130} width={740} height={260} rx={20} fill={C.panel} stroke={C.line} strokeWidth={2} />
        <text x={1140} y={SY + 14} fontFamily={mono} fontSize={40} fontWeight={700} fill={C.violet}>if</text>
        <Slot x={SX} y={SY} w={300} h={150} type="Prop" fs={30} c={C.teal} lit={fit} full={go} />
        <text x={1640} y={SY + 14} fontFamily={mono} fontSize={34} fontWeight={700} fill={C.violet}>then <tspan fill={C.gold}>1</tspan></text>
        <text x={1640} y={SY + 64} fontFamily={mono} fontSize={34} fontWeight={700} fill={C.violet}>else <tspan fill={C.gold}>2</tspan></text>
        <text x={SX} y={SY - 84} textAnchor="middle" fontFamily={FONT} fontSize={24} fontWeight={600} fill={C.dim}>a decidable proposition</text>
      </g> : null}
      {S.on('bools') ? <g opacity={S.ease('bools', 12)} transform={`translate(${cx},${SY})`}>
        <rect x={-W / 2 + 4} y={-34 + 7} width={W} height={68} rx={14} fill="#000" opacity={0.35} />
        <rect x={-W / 2} y={-34} width={W} height={68} rx={14} fill={mix(C.panel2, c, 0.16)} stroke={c} strokeWidth={2.5} />
        <text x={0} y={11} textAnchor="middle" fontFamily={mono} fontSize={32} fontWeight={700} fill={c}>{morph > 0.5 ? 'true = true' : 'true'}</text>
        <text x={0} y={66} textAnchor="middle" fontFamily={mono} fontSize={22} fontWeight={700} fill={c}>{morph > 0.5 ? 'Prop' : 'Bool'}</text>
      </g> : null}
      {S.on('bools') ? <Adapter x={cx} y={SY - 36} p={ad} s={1.1} /> : null}
    </Svg>
    {S.on('kinds') ? <Lab x={1100} y={700} w={740} s={26} c={C.dim} wt={600} o={S.ease('kinds', 12)}>one kind of if, not two: the Bool is coerced</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0603 A structure you can call
export const S0603: React.FC = () => {
  const S = useS();
  const CX = 1420, CY = 380;
  const fr = S.on('eight') ? S.ease('eight', 18) : 0;
  // the 3: pushed at add5 and bounced off; later it goes in through the frame and 8 comes out
  const t3 = S.on('apply') ? bumpX(S, 'apply', 1760, CX + 120) : 1760;
  const in3 = S.on('eight', 14) ? smooth(S.lin('eight', 18, 14)) : 0;
  const x3 = lerp(t3, CX + 10, in3);
  const out8 = S.on('eight', 32) ? smooth(S.lin('eight', 18, 32)) : 0;
  const mach = S.on('comp') ? S.ease('comp', 14) : 0;
  const thru = S.on('every') ? cl01((S.f - S.at('every')) / 40) : 0;
  const L2 = COEFUN_ADDER.split('\n')[0];
  const fa = L2.indexOf('(fun'), fb = L2.indexOf(') where') + 1;
  const cl1 = COEFUN_CLASS.split('\n')[0];
  const oa = cl1.indexOf('outParam'), ob = cl1.indexOf('))') + 1;
  return (<>
    <H color={C.violet}>A structure you can call</H>
    <LeanCard x={90} y={222} w={560} s={24} at="adder" lines={ADDER.split('\n')} />
    <LeanCard x={90} y={392} w={560} s={24} at="apply" lines={[EVAL_ADD5]} />
    <Info x={680} y={378} w={150} s={26} at="eight" d={40} lines={[EIGHT]} />
    <Nope x={90} y={478} w={560} s={22} at="apply" d={14} out="eight" msg={ADD5_ERR.split('\n')} />
    {S.on('apply', 14) && !S.on('eight', 8) ? <Illus x={670} y={488} t="output trimmed" o={S.ease('apply', 12, 14) * (1 - S.ease('eight', 8))} /> : null}
    <LeanCard x={90} y={710} w={1020} s={22} at="coefun" lines={COEFUN_CLASS.split('\n')} marks={[{at: 'out', line: 1, a: oa, b: ob, c: C.gold}]} />
    <LeanCard x={90} y={818} w={1020} s={22} at="comp" lines={COEFUN_ADDER.split('\n')} hl={[{at: 'comp', a: 1, b: 1, c: C.blue, until: 'eight'}]} marks={[{at: 'comp', line: 1, a: fa, b: fb, c: C.blue}]} />
    {S.on('out') ? <Lab x={680} y={668} s={24} c={C.gold} wt={700} o={S.ease('out', 12)}>an out-param: Lean works it out</Lab> : null}
    <Svg>
      {/* add5: a card holding 5; at the end a blue function frame grows round it */}
      {S.on('five') ? <g opacity={S.ease('five', 12)}>
        {fr > 0 ? <g opacity={fr}>
          <rect x={CX - 150 - 30 * fr} y={CY - 110 - 20 * fr} width={300 + 60 * fr} height={220 + 40 * fr} rx={26} fill="none" stroke={C.blue} strokeWidth={4} />
          <text x={CX} y={CY - 140} textAnchor="middle" fontFamily={mono} fontSize={24} fontWeight={700} fill={C.blue}>Nat → Nat</text>
        </g> : null}
        <rect x={CX - 120 + 5} y={CY - 80 + 8} width={240} height={160} rx={18} fill="#000" opacity={0.35} />
        <rect x={CX - 120} y={CY - 80} width={240} height={160} rx={18} fill={C.panel2} stroke={C.line} strokeWidth={2.5} />
        <text x={CX} y={CY - 44} textAnchor="middle" fontFamily={mono} fontSize={22} fontWeight={700} fill={C.dim}>add5 : Adder</text>
        <text x={CX} y={CY + 40} textAnchor="middle" fontFamily={mono} fontSize={64} fontWeight={800} fill={C.gold}>5</text>
      </g> : null}
      {S.on('apply') && in3 < 1 ? <ValCard x={x3} y={CY} t="3" s={40} w={84} o={1 - in3} /> : null}
      {out8 > 0 ? <ValCard x={lerp(CX - 100, CX - 300, out8)} y={CY} t="8" s={40} w={84} c={C.green} o={Math.min(1, out8 * 2)} /> : null}
      {/* the instance's function: an Adder goes in, Nat → Nat comes out, the input unused */}
      {mach > 0 ? <g opacity={mach * (1 - fr)}>
        <g opacity={cl01(1 - thru * 1.6)} transform={`translate(${lerp(1130, 1300, cl01(thru * 2))},605)`}>
          <rect x={-60} y={-22} width={120} height={44} rx={10} fill={mix(C.panel2, C.gold, 0.15)} stroke={C.gold} strokeWidth={2} />
          <text x={0} y={8} textAnchor="middle" fontFamily={mono} fontSize={22} fontWeight={700} fill={C.gold}>add5</text>
        </g>
        <rect x={1260} y={560} width={330} height={90} rx={16} fill={mix(C.panel, C.blue, 0.12)} stroke={C.blue} strokeWidth={2.5} />
        <text x={1425} y={614} textAnchor="middle" fontFamily={mono} fontSize={23} fontWeight={700} fill={C.blue}>fun _ =&gt; Nat → Nat</text>
        <g opacity={cl01(thru * 2 - 0.8)} transform={`translate(${lerp(1600, 1720, cl01(thru * 2 - 1))},605)`}>
          <text x={0} y={8} fontFamily={mono} fontSize={24} fontWeight={700} fill={C.teal}>Nat → Nat</text>
        </g>
        <text x={1425} y={690} textAnchor="middle" fontFamily={FONT} fontSize={22} fontWeight={600} fill={C.dim} opacity={cl01(thru * 2 - 1)}>the same type for every adder: the argument is ignored</text>
      </g> : null}
    </Svg>
  </>);
};
