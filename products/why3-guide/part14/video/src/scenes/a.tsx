// Chapters 0 and 1: proved here, run there; pointers, and a maximum in C.
import React from 'react';
import {gridlines} from '@remotion/effects/gridlines';
import {levels} from '@remotion/effects/levels';
import {C, FONT, MONO, In, H, Svg, Arrow, Ring, rgba, useS, interpolate, CL} from '../kit';
import {Fx, Illus, GoalChip, W, GEN, WAX, STEEL, CodeAt, cardH, tok, Mark, Lb, Note, Term, ChipAt, m, YN, Tx, Slab, Drip, DRIPS, C_LINES, J_LINES, lerp, clamp01, mix} from './_shared';
import {LM_HEAD, LM_SIG, LM_BODY, LM_C, LM_C2} from './_code';
import {BOXERS, HOLDERS, BLOCK, OFS, at as cellAt, FLEET, P_LEN, P_OFS, VALID_N, CALL_N, CALLS, INT32_MAX} from '../model';

const SRC = 'copied from the source';

// ================================================================ S0001 The lost-wax casting
const WAXL = ['let locate_max a n =', '  for j = 1 to n - 1 do', '    if … then idx <- j', '  done;', '  idx'];
const SP = [[-1, 360], [-1, 520], [1, 360], [1, 520]] as const; // side, y of each sprue
export const S0001: React.FC = () => {
  const S = useS();
  const shut = S.ease('mould', 26), p = S.ease('pour', 110, 10), op = S.ease('open', 24);
  const cav = 1 - S.lin('open', 10);
  const sprue = (k: number, col: string) => {
    const [sd, y] = SP[k]; const x0 = sd < 0 ? 712 : 1208;
    return <g key={k}><rect x={sd < 0 ? x0 - 190 : x0} y={y - 17} width={190} height={34} rx={14} fill={col} /></g>;
  };
  return (
    <>
      <H color={W.proved}>Proved here, run there</H>
      <Illus x={1620} y={140} />
      {/* the wax model, its contract as sprues */}
      <div style={{opacity: S.lin('wax', 12) * (S.on('mould', 24) ? 0 : 1)}}>
        <Svg>{SP.map((_, k) => sprue(k, WAX.c))}</Svg>
        <Slab x={710} y={290} lines={WAXL} s={27} />
        {SP.map(([sd, y], k) => <Lb key={k} x={sd < 0 ? 300 : 1410} y={y - 20} w={210} center={false} s={30} mono c={W.spec} style={{textAlign: sd < 0 ? 'right' : 'left'}}>{DRIPS[k]}</Lb>)}
      </div>
      <ChipAt x={790} y={620} name="locate_max" status="proved" size={34} out="mould" at="wax" d={10} />
      {/* the mould: two plaster halves, with the cavity drawn as a cutaway */}
      {S.on('mould') ? ([-1, 1] as const).map(sd => (
        <div key={sd} style={{position: 'absolute', left: sd < 0 ? 470 : 960, top: 240, width: 490, height: 450, transform: `translateX(${sd * (1 - shut) * 900 + sd * op * 900}px)`, opacity: 1 - op,
          background: 'linear-gradient(160deg,#dfe3ea,#b9bfcc)', borderRadius: sd < 0 ? '34px 0 0 34px' : '0 34px 34px 0', borderRight: sd < 0 ? '3px solid #8c93a3' : undefined, boxShadow: '0 20px 44px rgba(0,0,0,0.5)'}} />
      )) : null}
      {S.on('mould', 18) && cav > 0 ? (
        <Svg style={{opacity: S.lin('mould', 8, 18) * cav}}>
          <defs>
            <clipPath id="metal"><rect x={400} y={290} width={1120} height={Math.max(0, 300 * p)} /></clipPath>
            <linearGradient id="hot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff9a3c" /><stop offset="1" stopColor="#ffd36b" /></linearGradient>
          </defs>
          {[0, 1].map(k => (
            <g key={k} clipPath={k ? 'url(#metal)' : undefined}>
              {SP.map((_, i) => sprue(i, k ? '#b9bfcc' : WAX.c))}
              <rect x={710} y={290} width={500} height={300} rx={22} fill={k ? 'url(#hot)' : WAX.c} stroke="#8c93a3" strokeWidth={3} />
              {WAXL.map((l, i) => <Tx key={i} x={740} y={340 + i * 46} s={27} mono a="start" c={k ? '#8a3d05' : WAX.ink}>{l}</Tx>)}
            </g>
          ))}
          {/* funnel and spout */}
          <polygon points="890,236 1030,236 985,290 935,290" fill="#8c93a3" />
          <rect x={936} y={590} width={48} height={120} fill="#8c93a3" />
          {S.on('pour') && p < 0.98 ? <><rect x={948} y={130} width={24} height={150} fill="url(#hot)" opacity={S.lin('pour', 6)} /><path d="M1010,80 L1180,80 Q1190,150 1100,152 Q1010,150 968,132 Z" fill="#59637c" stroke="#8c93a3" strokeWidth={4} opacity={S.lin('pour', 6)} /></> : null}
          {S.on('pour') && p < 0.98 ? <rect x={950} y={700} width={20} height={60} rx={10} fill={WAX.c} /> : null}
        </Svg>
      ) : null}
      {/* the contract runs out with the wax and cools in a row */}
      {DRIPS.map((t, k) => {
        const q = S.ease('pour', 26, 22 + k * 24);
        return S.on('pour', 22 + k * 24) ? <Drip key={t} t={t} x={lerp(960, 600 + k * 240, q)} y={lerp(720, 850, Math.min(1, q * q * 1.02))} falling={q < 0.8} w={200} s={28} /> : null;
      })}
      <Lb at="open" d={10} x={560} y={930} w={800} center s={30} c={C.dim} it>all of this stays behind</Lb>
      {/* the castings */}
      {S.on('open', 6) ? <>
        <Slab steel letter="C" x={lerp(710, 220, S.ease('open', 24, 6))} y={270} w={540} lines={C_LINES.slice(0, 5)} o={S.lin('open', 8, 6)} s={26} />
        <Slab steel letter="Java" x={lerp(710, 1160, S.ease('open', 24, 6))} y={270} w={540} lines={J_LINES.slice(0, 5)} o={S.lin('open', 8, 6)} s={26} />
      </> : null}
      <Lb at="what" x={220} y={620} w={540} center s={44} wt={800} c={C.gold} from="up">What can be translated?</Lb>
      <Lb at="prom" x={1060} y={620} w={740} center s={44} wt={800} c={C.gold} from="up">What happens to the promises?</Lb>
      <Term at="mould" d={8} x={100} y={960} out="open" word="extraction">writing a proved WhyML program out as code in another language</Term>
    </>
  );
};

// ================================================================ S0002 Title: the diving bell
export const DivingBell: React.FC<{x: number; y: number; k?: number; lit?: number}> = ({x, y, k = 1, lit = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 360, height: 270, transform: `scale(${k})`, transformOrigin: '50% 0', color: C.text}}>
    <svg width={360} height={290} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      <path d="M50,250 L50,120 Q50,10 180,10 Q310,10 310,120 L310,250 Z" fill="#b5813f" stroke="#6d4a1e" strokeWidth={6} />
      <path d="M70,240 L70,122 Q70,32 160,26 L120,240 Z" fill="#dcae6a" opacity={0.55} />
      <rect x={34} y={240} width={292} height={30} rx={10} fill="#8a5f2a" stroke="#6d4a1e" strokeWidth={5} />
      {[64, 112, 160, 208, 256, 296].map(v => <circle key={v} cx={v} cy={255} r={6} fill="#f0cf94" />)}
      <circle cx={180} cy={8} r={14} fill="none" stroke="#d9dde8" strokeWidth={7} />
      <rect x={84} y={84} width={192} height={132} rx={30} fill={mix('#1a2240', '#fff0c4', 0.12 + 0.2 * lit)} stroke="#f0cf94" strokeWidth={9} />
    </svg>
    <div style={{position: 'absolute', left: 100, top: 104, width: 160, height: 92, borderRadius: 8, background: W.code, border: `2px solid ${W.codeEdge}`, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.text, textAlign: 'center', lineHeight: '42px'}}>
      <div style={{color: W.proved}}>WhyML</div><div style={{color: W.proved}}>✓</div></div>
  </div>
);
const Pane: React.FC<{x: number; y: number; w: number; at: string; children: React.ReactNode}> = ({x, y, w, at, children}) => {
  const S = useS(); const l = S.lin(at, 10);
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: 112, boxSizing: 'border-box', borderRadius: 56, border: `4px solid ${mix('#3a4c7a', '#f0cf94', l)}`, background: mix('#0d1a33', '#5a4a2a', l), display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontFamily: FONT, fontSize: 30, fontWeight: 700, lineHeight: 1.15, color: mix('#0d1a33', '#fff6dc', l), padding: '0 18px'}}>{children}</div>;
};
export const S0002: React.FC = () => {
  const S = useS();
  const y = 290 + 120 * S.ease('c', 36) + 270 * S.ease('java', 40) + 4 * Math.sin(S.f / 22);
  return (
    <>
      <div style={{position: 'absolute', left: 0, right: 0, top: 290, bottom: 0, background: 'linear-gradient(180deg, rgba(47,108,140,0.42), rgba(14,38,72,0.5) 45%, rgba(5,10,26,0.7))'}} />
      <Svg>
        <path d={`M0,290 ${Array.from({length: 25}, (_, i) => `Q${i * 80 + 20},${290 - 10 * Math.sin(S.f / 14 + i)} ${i * 80 + 40},290 T${i * 80 + 80},290`).join(' ')}`} fill="none" stroke="#8fd0e6" strokeWidth={5} opacity={0.8} />
        <line x1={330} y1={236} x2={330} y2={y} stroke="#c8cfdf" strokeWidth={6} />
        <rect x={190} y={228} width={280} height={14} rx={7} fill="#6b7591" /><circle cx={330} cy={235} r={22} fill="#8a94ad" stroke="#c8cfdf" strokeWidth={5} />
        {[['c', 'C', 490], ['java', 'Java', 770]].map(([k, t, yy]) => (
          <g key={k as string} opacity={S.lin(k as string, 12, 10)}>
            <line x1={560} y1={(yy as number) - 72} x2={1820} y2={(yy as number) - 72} stroke="#8fd0e6" strokeWidth={3} strokeDasharray="14 10" opacity={0.6} />
            <Tx x={560} y={(yy as number) - 88} s={54} w={800} a="start" c="#bfe8f5">{t as string}</Tx>
          </g>
        ))}
      </Svg>
      <In at={0} x={0} y={96} w={1920} from="down"><div style={{textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 108, lineHeight: 1, color: C.text}}>Down to C and Java</div></In>
      <DivingBell x={150} y={y} />
      {S.on('c', 8) ? <>
        <Pane x={560} y={450} w={250} at="c1">pointers</Pane><Pane x={830} y={450} w={300} at="c2">a maximum-finder</Pane>
        <Pane x={1150} y={450} w={280} at="c3">what is accepted</Pane><Pane x={1450} y={450} w={370} at="c4">records and aliasing</Pane>
      </> : null}
      {S.on('java', 8) ? <>
        <Pane x={560} y={730} w={320} at="j1">classes</Pane><Pane x={910} y={730} w={360} at="j2">attributes</Pane><Pane x={1300} y={730} w={520} at="j3">a vanished precondition</Pane>
      </> : null}
      <div style={{position: 'absolute', left: 100, top: 968, display: 'flex', gap: 22}}>
        {(['proved', 'unknown', 'invalid', 'timeout'] as const).map(s => <GoalChip key={s} name={s} status={s} size={24} />)}
      </div>
      <Illus x={1620} y={975} />
    </>
  );
};

// ================================================================ S0101 The running maximum: a title belt
const FLOOR = 955, BX = (i: number) => 190 + i * 190;
const bh = (v: number) => (84 + v * 32) / 100;
const Boxer: React.FC<{i: number; up: number; lit: boolean}> = ({i, up, lit}) => {
  const v = BOXERS[i], k = bh(v), c = ['#5b9dff', '#e07a8b', '#3fd6c6', '#b08cff', '#ff9d4d', '#8fa3d6'][i];
  return (
    <g transform={`translate(${BX(i)},${FLOOR - up * 16}) scale(${k})`} stroke="#0a0f1f" strokeWidth={2}>
      <ellipse cx={0} cy={2 + up * 10} rx={26} ry={5} fill="#000" opacity={0.35} stroke="none" />
      <rect x={-14} y={-30} width={11} height={30} rx={4} fill="#d9a77c" /><rect x={3} y={-30} width={11} height={30} rx={4} fill="#d9a77c" />
      <rect x={-17} y={-44} width={34} height={20} rx={5} fill={c} />
      <rect x={-17} y={-74} width={34} height={34} rx={9} fill="#e6b78d" />
      <circle cx={0} cy={-87} r={12} fill="#e6b78d" /><path d="M-12,-89 Q0,-108 12,-89 Z" fill="#3b2a20" />
      <circle cx={-22} cy={-66 - up * 8} r={9} fill={lit ? '#ffcf5c' : '#c9424a'} /><circle cx={22} cy={-66 - up * 8} r={9} fill={lit ? '#ffcf5c' : '#c9424a'} />
    </g>
  );
};
export const S0101: React.FC = () => {
  const S = useS();
  const step = 17;
  const slot = (j: number) => S.at('moves', (j - 1) * step);
  let pos = 0, from = 0, t = 1;
  HOLDERS.slice(1).forEach(h => { if (S.f >= slot(h) + 6) { from = pos; pos = h; t = clamp01((S.f - slot(h) - 6) / 9); } });
  const beltY = (i: number) => FLOOR - 47 * bh(BOXERS[i]);
  const bx = lerp(BX(from), BX(pos), t), by = lerp(beltY(from), beltY(pos), t) - Math.sin(Math.PI * t) * 50, bk = lerp(bh(BOXERS[from]), bh(BOXERS[pos]), t);
  const hl = S.on('types') ? [3, 4, 5] : S.on('belt') ? [] : S.on('ens') ? [10, 11] : S.on('req') ? [8, 9] : [];
  const X = 100, Y = 222;
  return (
    <>
      <H color={W.proved}>The function: locate_max</H>
      <CodeAt x={X} y={Y} code={LM_HEAD} title="locate_max.mlw" tag={SRC} at="card" kind="proved" hl={hl} hlColor={S.on('types') ? W.unknown : W.spec} />
      <Mark r={tok(X, Y, LM_HEAD, 'ptr int64')} at="types" d={4} /><Mark r={tok(X, Y, LM_HEAD, 'int32', {nth: 0})} at="types" d={14} /><Mark r={tok(X, Y, LM_HEAD, 'int32', {nth: 1})} at="types" d={14} />
      <Svg style={{opacity: S.lin('belt', 12)}}>
        <rect x={100} y={FLOOR} width={1130} height={10} rx={5} fill="#3a4872" />
        {BOXERS.map((v, i) => {
          const on = i > 0 && S.f >= slot(i) && S.f < slot(i) + step;
          const up = on ? Math.sin(Math.PI * clamp01((S.f - slot(i)) / step)) : 0;
          return <g key={i}><Boxer i={i} up={up} lit={on} /><Tx x={BX(i)} y={FLOOR + 44} s={28} mono c={pos === i && t >= 1 ? C.gold : C.text}>{`a[${i}] = ${v}`}</Tx></g>;
        })}
        <g transform={`translate(${bx},${by}) scale(${bk})`}>
          <rect x={-21} y={-6} width={42} height={12} rx={4} fill="#7a4a12" stroke="#f3d27a" strokeWidth={1.5} /><ellipse cx={0} cy={0} rx={12} ry={9} fill="#ffcf5c" stroke="#8a5d10" strokeWidth={1.5} /><circle cx={0} cy={0} r={3.5} fill="#fff3c8" />
        </g>
      </Svg>
      <Lb at="belt" d={8} x={1290} y={740} w={540} s={30} c={C.gold} wt={800}>the belt is {m('idx', C.gold)}: the best index so far</Lb>
      <Lb at="moves" d={10} x={1290} y={836} w={540} s={28} c={C.slate} wt={500}>a taller challenger takes it; an equal one doesn't</Lb>
      <Illus x={1290} y={940} at="belt" />
      <Term at="types" d={10} x={1360} y={230} w={470} c={W.unknown} word="ptr int64">a pointer to 64-bit integers, where ordinary WhyML would have an array</Term>
      <Term at="types" d={20} x={1360} y={390} w={470} c={W.unknown} word="int32">a 32-bit machine integer, where it would have the unbounded int</Term>
    </>
  );
};

// ================================================================ S0102 A pointer is a block and an offset (gridlines)
const G = 120, GX = 480, GY = 480;
export const S0102: React.FC = () => {
  const S = useS();
  const g = S.ease('grid', 26);
  const drop = S.sp('ofs', 4, {damping: 13});
  const ax = GX + (OFS + 0.5) * G;
  const step = S.on('ai') ? Math.min(2, Math.floor((S.f - S.at('ai', 8)) / 16)) : -1;
  return (
    <>
      <Fx w={1920} h={1080} effects={g > 0.01 ? [gridlines({gridSize: G, lineWidth: 2, lineColor: rgba('#7f93c8', 0.3 * g), offsetY: 60})] : []}><div style={{width: 1920, height: 1080}} /></Fx>
      <H color={C.teal}>A pointer is a block and an offset</H>
      <Lb at="grid" d={10} x={100} y={258} s={40} mono>ptr int64 <span style={{color: C.dim}}>⇔</span> int64_t *</Lb>
      {BLOCK.map((v, i) => {
        const on = S.on('block', i * 2), j = i - OFS, lit = S.on('ai') && j >= 0 && j <= step;
        return on ? <div key={i} style={{position: 'absolute', left: GX + i * G + 2, top: GY + 2, width: G - 4, height: G - 4, boxSizing: 'border-box', background: lit ? mix('#2f3c63', '#1c7f77', 1) : '#2f3c63', border: `3px solid ${lit ? C.teal : '#5a6b9a'}`, borderRadius: 8, opacity: S.lin('block', 8, i * 2), fontFamily: MONO, fontSize: 52, fontWeight: 700, color: C.text, textAlign: 'center', lineHeight: `${G - 12}px`}}>{v}</div> : null;
      })}
      <Svg>
        <g opacity={S.lin('block', 12, 20)} stroke={C.slate} strokeWidth={4} fill="none"><path d={`M${GX + 4},${GY + 196} v18 h${8 * G - 8} v-18`} /></g>
        <g opacity={S.lin('block', 12, 22)}><Tx x={GX + 4 * G} y={GY + 256} s={30} c={C.slate}>data: one block, from malloc</Tx></g>
        {S.on('ofs') ? <g transform={`translate(0,${-(1 - drop) * 160})`} opacity={Math.min(1, drop * 2)}>
          <line x1={ax} y1={340} x2={ax} y2={452} stroke={C.gold} strokeWidth={9} /><polygon points={`${ax},${GY - 6} ${ax - 20},${GY - 40} ${ax + 20},${GY - 40}`} fill={C.gold} />
          <Tx x={ax + 34} y={386} s={56} mono c={C.gold} a="start">a</Tx></g> : null}
        {[0, 1].map(i => S.on('ofs', 22 + i * 12) ? <g key={i} opacity={S.lin('ofs', 8, 22 + i * 12)}>
          <path d={`M${GX + i * G + 8},${GY - 12} Q${GX + (i + 0.5) * G},${GY - 56} ${GX + (i + 1) * G - 8},${GY - 12}`} fill="none" stroke={C.gold} strokeWidth={5} /><Tx x={GX + (i + 0.5) * G} y={GY - 48} s={30} mono c={C.gold}>{i + 1}</Tx></g> : null)}
        {step >= 0 ? <g>
          <line x1={ax} y1={GY + G + 60} x2={ax + step * G + 0.01} y2={GY + G + 60} stroke={C.teal} strokeWidth={4} />
          <polygon points={`${ax + step * G},${GY + G + 4} ${ax + step * G - 10},${GY + G + 22} ${ax + step * G + 10},${GY + G + 22}`} fill={C.teal} />
          <line x1={ax + step * G} y1={GY + G + 60} x2={ax + step * G} y2={GY + G + 20} stroke={C.teal} strokeWidth={4} />
        </g> : null}
      </Svg>
      <Lb at="ofs" d={46} x={GX - 270} y={GY + 34} s={40} mono c={C.gold} wt={800}>offset = {OFS}</Lb>
      <Term at="block" d={14} x={1010} y={244} w={810} c={C.slate} word="block">the memory a pointer points into, as malloc returned it</Term>
      <Term at="ofs" d={14} x={1010} y={324} w={810} word="offset">where the pointer sits in its block, counted in cells</Term>
      {S.on('ai', 8) ? [0, 1, 2].map(j => step >= j ? <Lb key={j} at="ai" d={8 + j * 16} x={420 + j * 380} y={780} s={38} mono c={C.text}>a[{j}] = <span style={{color: C.teal, fontWeight: 800}}>{cellAt(j)}</span></Lb> : null) : null}
      <CodeAt at="br" x={300} y={856} size={26} code={"function ([]) (a: ptr 'a) (i: int): 'a = Map.get a.data.Array.elts (a.offset + i)"} kind="plain" />
      <Lb at="br" d={10} x={300} y={944} s={26} c={C.dim} it wt={500}>{m('a[i]', C.text)} is the cell {m('a.data[a.offset + i]', C.text)}: a way of writing specifications, not code</Lb>
      <Illus x={1600} y={640} at="block" />
    </>
  );
};

// ================================================================ S0103 Reading, writing, valid: a pontoon
const PX0 = 160, PW = 200, PY = 420;
const Boat: React.FC<{x: number; y: number; v: string; c?: string; flag?: number}> = ({x, y, v, c = '#d9dde8', flag = 0}) => (
  <g transform={`translate(${x},${y})`}>
    <path d="M-70,30 L70,30 L50,78 L-50,78 Z" fill={c} stroke="#0a0f1f" strokeWidth={3} /><rect x={-32} y={-6} width={64} height={38} rx={8} fill="#22305a" stroke="#0a0f1f" strokeWidth={3} />
    <text x={0} y={23} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={30} fill={C.text}>{v}</text>
    {flag > 0 ? <g opacity={flag}><line x1={50} y1={30} x2={50} y2={30 - 34 * flag} stroke="#d9dde8" strokeWidth={4} /><polygon points={`50,${30 - 34 * flag} 84,${39 - 34 * flag} 50,${50 - 34 * flag}`} fill={C.teal} /></g> : null}
  </g>
);
export const S0103: React.FC = () => {
  const S = useS();
  const bx = (b: number) => PX0 + (b + 0.5) * PW, me = bx(OFS), j = 3;
  const gone = S.ease('set', 18), inn = S.ease('set', 22, 12), fl = S.ease('valid', 24, 8);
  const row = (k: string, y: number, a: string, b: string, d = 0) => (
    <In at={k} d={d} x={1010} y={y} w={810} from="left"><div style={{display: 'flex', fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.text, whiteSpace: 'pre'}}>
      <span style={{width: 330, color: C.text}}>{a}</span><span style={{width: 70, color: C.dim}}>⇔</span><span style={{color: C.teal}}>{b}</span></div></In>
  );
  const tag = (k: string, b: number, t: string) => S.on(k) ? (
    <g opacity={S.lin(k, 8)} transform={`rotate(${6 * Math.exp(-(S.f - S.at(k)) / 14) * Math.sin((S.f - S.at(k)) / 3)} ${bx(b)} ${PY + 34})`}>
      <line x1={bx(b)} y1={PY + 34} x2={bx(b)} y2={PY + 76} stroke="#c9b27a" strokeWidth={4} /><rect x={bx(b) - 92} y={PY + 76} width={184} height={54} rx={10} fill="#f4e9cc" stroke="#c9b27a" strokeWidth={3} />
      <Tx x={bx(b)} y={PY + 112} s={28} c="#3a2f16">{t}</Tx></g>) : null;
  return (
    <>
      <H color={C.teal}>Reading, writing, and valid</H>
      <div style={{position: 'absolute', left: 100, top: PY + 20, width: 1720, height: 180, background: 'linear-gradient(180deg, rgba(47,120,150,0.55), rgba(20,52,92,0.35))', borderRadius: '0 0 24px 24px'}} />
      <Svg>
        {/* boats under the pontoon */}
        {S.on('get') ? <g opacity={1 - gone}><Boat x={bx(OFS + j)} y={PY + 46 + gone * 70} v={String(BLOCK[OFS + j])} flag={S.ease('get', 14, 8) * (1 - gone)} /></g> : null}
        {S.on('set', 12) ? <Boat x={bx(OFS + j) + (1 - inn) * 420} y={PY + 46} v="v" c={C.teal} /> : null}
        {S.on('star') ? <Boat x={me} y={PY + 46} v={String(BLOCK[OFS])} c="#ffcf5c" flag={S.ease('star', 14)} /> : null}
        {S.on('valid', 8) ? [1, 2].map(k => <Boat key={k} x={bx(OFS + k) + (1 - fl) * 900} y={PY + 46} v={String(BLOCK[OFS + k])} />) : null}
        {/* the pontoon */}
        <rect x={PX0 - 20} y={PY - 14} width={8 * PW + 40} height={48} rx={10} fill="#8a6a42" stroke="#4d3820" strokeWidth={4} />
        {Array.from({length: 9}, (_, i) => <line key={i} x1={PX0 + i * PW} y1={PY - 12} x2={PX0 + i * PW} y2={PY + 32} stroke="#4d3820" strokeWidth={4} />)}
        {BLOCK.map((_, i) => <Tx key={i} x={bx(i)} y={PY + 20} s={26} mono c="#fff1d6">{i}</Tx>)}
        {/* dock-master */}
        <g transform={`translate(${me},${PY - 16})`}>
          <rect x={-13} y={-34} width={11} height={34} fill="#2a3768" /><rect x={2} y={-34} width={11} height={34} fill="#2a3768" /><rect x={-18} y={-76} width={36} height={46} rx={9} fill={C.gold} /><circle cx={0} cy={-92} r={15} fill="#e6b78d" /><rect x={-18} y={-110} width={36} height={12} rx={4} fill="#22305a" />
          <Tx x={30} y={-54} s={46} mono c={C.gold} a="start">a</Tx>
        </g>
        {S.on('get') ? <g opacity={S.lin('get', 10)}><path d={`M${me + 80},${PY - 30} Q${(me + bx(OFS + j)) / 2 + 30},${PY - 92} ${bx(OFS + j)},${PY - 22}`} fill="none" stroke={C.teal} strokeWidth={4} strokeDasharray="10 8" /><Tx x={(me + bx(OFS + j)) / 2 + 40} y={PY - 76} s={30} mono c={C.teal}>j</Tx></g> : null}
        {tag('t1', 0, 'allocated')}{tag('t2', 1, 'not freed')}{tag('t3', 7, 'long enough')}
        {S.on('valid') ? <g opacity={S.lin('valid', 12, 14)}><path d={`M${PX0 + OFS * PW + 6},${PY + 146} v16 h${FLEET * PW - 12} v-16`} fill="none" stroke={C.gold} strokeWidth={5} /><rect x={PX0 + (OFS + 2) * PW - 64} y={PY + 146} width={128} height={38} rx={8} fill="#173552" /><Tx x={PX0 + (OFS + 2) * PW} y={PY + 176} s={32} mono c={C.gold}>n = {FLEET}</Tx>
          <line x1={PX0 + (OFS + FLEET) * PW} y1={PY - 70} x2={PX0 + (OFS + FLEET) * PW} y2={PY + 160} stroke={C.gold} strokeWidth={5} strokeDasharray="12 8" /><Tx x={PX0 + (OFS + FLEET) * PW + 14} y={PY - 46} s={30} mono c={C.gold} a="start">a.offset + n</Tx></g> : null}
      </Svg>
      <Illus x={1610} y={240} />
      <Lb at={0} x={100} y={262} s={26} c={C.dim} it wt={500}>berths = cells of the block; the dock-master stands at the offset</Lb>
      {row('get', 660, 'get_ofs a j', 'a[j]')}
      {row('set', 712, 'set_ofs a j v', 'a[j] = v')}
      {row('star', 764, 'get a', '*a')}
      {row('star', 816, 'set a v', '*a = v', 8)}
      <In at="valid" d={18} x={1010} y={882} w={810} from="up">
        <div style={{boxSizing: 'border-box', padding: '12px 22px', borderRadius: 14, background: rgba(C.gold, 0.1), border: `2px solid ${rgba(C.gold, 0.6)}`, fontFamily: FONT, fontSize: 29, color: C.text, lineHeight: 1.35}}>
          {m('valid a n', C.gold)}: the block extends at least until {m('a.offset + n', C.gold)}</div></In>
      <CodeAt at="loop" x={100} y={655} w={875} code={LM_BODY} title="locate_max, the body" tag={SRC} kind="proved" hl={S.on('loop', 20) ? [5] : []} hlColor={C.teal} />
    </>
  );
};

// ================================================================ S0104 Pause: a harmonica of eight holes
const HW = 150;
const Harmonica: React.FC<{x: number; y: number; lit?: number[]; litP?: number; air?: number}> = ({x, y, lit = [], litP = 0, air = 0}) => (
  <g transform={`translate(${x},${y})`}>
    <rect x={-44} y={-26} width={8 * HW + 88} height={222} rx={42} fill="#8e98ae" stroke="#4e586f" strokeWidth={5} />
    <rect x={-44} y={-26} width={8 * HW + 88} height={60} rx={30} fill="#dfe5f0" opacity={0.75} />
    <rect x={-14} y={44} width={8 * HW + 28} height={100} rx={10} fill="#5c3b22" />
    {Array.from({length: P_LEN}, (_, i) => (
      <g key={i}><rect x={i * HW + 18} y={56} width={HW - 36} height={76} rx={8} fill={lit.includes(i) ? mix('#0b0d16', '#2fa36b', litP) : '#0b0d16'} stroke="#c9a06a" strokeWidth={3} /><Tx x={(i + 0.5) * HW} y={182} s={34} mono c="#1d2436">{i}</Tx></g>
    ))}
    {air > 0 ? [8, 9].map(i => <g key={i} opacity={air}><rect x={i * HW + 60} y={56} width={HW - 36} height={76} rx={8} fill="none" stroke={W.invalid} strokeWidth={4} strokeDasharray="10 8" /><Tx x={i * HW + 117} y={182} s={34} mono c={W.invalid}>{i}</Tx></g>) : null}
    <g transform={`translate(${(P_OFS + 0.5) * HW},${40})`}>
      <path d="M-74,0 Q-40,-38 0,-18 Q40,-38 74,0 Q36,-4 0,4 Q-36,-4 -74,0 Z" fill="#d65a6c" stroke="#8f2f41" strokeWidth={3} />
      <path d="M-74,0 Q-36,-4 0,4 Q36,-4 74,0" fill="none" stroke="#8f2f41" strokeWidth={4} />
      <line x1={0} y1={-104} x2={0} y2={-36} stroke={C.gold} strokeWidth={7} /><polygon points="0,-24 -14,-48 14,-48" fill={C.gold} /><Tx x={26} y={-68} s={50} mono c={C.gold} a="start">a</Tx>
    </g>
  </g>
);
export const S0104: React.FC = () => (
  <>
    <H color={C.amber}>Your turn: how far may it read?</H>
    <Svg><Harmonica x={160} y={380} /></Svg>
    <Illus x={160} y={244} />
    <Lb at="ask" x={120} y={650} s={42} wt={700}>For which n does {m('valid a n', C.gold)} hold?</Lb>
    <Lb at="ask" d={8} x={120} y={720} s={32} c={C.slate} mono>a.offset + n ≤ 8</Lb>
    <Lb at="ask" d={20} x={120} y={800} s={42} wt={700}>Which n may you pass to {m('locate_max', C.gold)}?</Lb>
    <Lb at="ask" d={28} x={120} y={870} s={32} c={C.slate}>it also requires {m('0 < n')}</Lb>
    <Ring x={1640} y={760} />
  </>
);

// ================================================================ S0105 Answer; a microscope's nosepiece picks the driver
const DRV = ['ocaml64', 'c', 'java'];
export const S0105: React.FC = () => {
  const S = useS();
  const out = 1 - S.lin('nose', 12);
  const turn = -58 * S.sp('click', 4, {damping: 12, stiffness: 120});
  const cx = 1440, cy = 450;
  return (
    <>
      <H color={C.teal}>{S.on('nose') ? 'Choosing the C driver' : 'Answer: 5 + n ≤ 8'}</H>
      {out > 0 ? <>
        <Svg style={{opacity: out}}><Harmonica x={160} y={380} lit={[5, 6, 7]} litP={S.lin('ans', 14, 6)} air={S.lin('ans', 14, 20)} /></Svg>
        <Lb at="ans" d={24} out="nose" x={1440} y={610} s={28} c={W.invalid}>no cells out here</Lb>
      </> : null}
      <In at="ans" d={10} x={100} y={lerp(680, 250, S.ease('nose', 20))} from="fade">
        <div style={{transform: `scale(${lerp(1, 0.72, S.ease('nose', 20))})`, transformOrigin: '0 0', color: C.text, fontFamily: FONT, fontSize: 46, fontWeight: 600, lineHeight: 1.6, whiteSpace: 'nowrap'}}>
          <div style={{color: C.text}}>{m('valid a n', C.gold)} holds for {m(`n = ${VALID_N.join(', ')}`, W.proved)}</div>
          <div style={{color: C.text, opacity: S.lin('pos', 10)}}>{m('locate_max', C.gold)} also needs {m('0 < n')}: so {m(CALL_N.join(', '), W.proved)}</div>
        </div></In>
      {S.on('nose') ? (
        <Svg style={{opacity: S.lin('nose', 14)}}>
          <path d={`M${cx - 40},230 L${cx + 60},230 L${cx + 60},${cy} L${cx - 40},${cy} Z`} fill="#39466f" stroke="#6b7ba8" strokeWidth={4} />
          <path d={`M${cx + 60},260 Q${cx + 330},300 ${cx + 320},640 L${cx + 320},900 L${cx + 220},900 L${cx + 220},640 Q${cx + 230},400 ${cx + 60},380 Z`} fill="#2c3860" stroke="#6b7ba8" strokeWidth={4} />
          <rect x={cx - 280} y={886} width={620} height={46} rx={16} fill="#39466f" stroke="#6b7ba8" strokeWidth={4} />
          <rect x={cx - 220} y={800} width={440} height={22} rx={6} fill="#4a5a8a" stroke="#6b7ba8" strokeWidth={3} />
          {S.on('click', 16) ? <polygon points={`${cx - 22},718 ${cx + 22},718 ${cx + 90},772 ${cx - 90},772`} fill={rgba(C.gold, 0.4 * S.lin('click', 8, 16))} /> : null}
          {DRV.map((t, i) => {
            const a = i * 58 + turn, on = t === 'c' && S.on('click', 14);
            return (
              <g key={t} transform={`rotate(${-a} ${cx} ${cy})`}>
                <rect x={cx - 42} y={cy + 60} width={84} height={44} rx={6} fill="#8f9bb8" /><rect x={cx - 48} y={cy + 100} width={96} height={130} rx={8} fill={on ? '#4a3a18' : '#1f294a'} stroke={on ? C.gold : '#8f9bb8'} strokeWidth={on ? 6 : 4} />
                <path d={`M${cx - 34},${cy + 230} L${cx + 34},${cy + 230} L${cx + 18},${cy + 266} L${cx - 18},${cy + 266} Z`} fill="#c8cfdf" />
                <g transform={`rotate(${t === 'java' ? 90 : t === 'c' ? 0 : -90} ${cx} ${cy + 165})`}><Tx x={cx} y={cy + 175} s={t === 'c' ? 44 : 28} mono c={on ? C.gold : C.text}>{t}</Tx></g>
              </g>);
          })}
          <circle cx={cx} cy={cy} r={84} fill="#55638f" stroke="#8f9bb8" strokeWidth={6} /><circle cx={cx} cy={cy} r={22} fill="#8f9bb8" />
          <rect x={cx - 170} y={772} width={340} height={28} rx={4} fill="#bfe3ee" opacity={0.9} /><Tx x={cx} y={795} s={24} mono c="#13203c">locate_max.mlw</Tx>
        </Svg>
      ) : null}
      <Illus x={1600} y={944} at="nose" />
      <Term at="nose" d={14} x={100} y={440} w={900} word="driver">the file that tells extraction how to write each construct in the target language</Term>
      <CodeAt at="cmd" x={100} y={580} w={900} lang="shell" size={34} code="$ why3 extract -D c locate_max.mlw" />
      {S.on('cmd', 10) ? <Mark r={{x: 100 + 28 + 15 * 20.4, y: 600, w: 4 * 20.4, h: 47}} at="cmd" d={10} c={C.gold} /> : null}
      <Lb at="not" x={100} y={730} s={36} wt={700}>Not every WhyML program can be extracted to C.</Lb>
      <Lb at="not" d={40} x={100} y={786} s={36} wt={700} c={W.proved}>This one can.</Lb>
    </>
  );
};

// ================================================================ S0106 What came out (levels: opening the shadows)
const L6 = {x: 100, y: 222, y2: 482}, R6 = {x: 1130, y: 222};
export const S0106: React.FC = () => {
  const S = useS();
  const lv = S.ease('max', 36, 4);
  const gone = S.lin('gone', 18);
  const lw = 875, rw = 692;
  const links: [string, any, any, string][] = [
    ['t1', tok(L6.x, L6.y, LM_SIG, 'ptr int64'), tok(R6.x, R6.y, LM_C, 'int64_t *'), C.gold],
    ['t2', tok(L6.x, L6.y, LM_SIG, 'int32', {nth: 0}), tok(R6.x, R6.y, LM_C, 'int32_t', {nth: 1}), C.teal],
    ['t3', tok(L6.x, L6.y2, LM_BODY, 'get_ofs a idx < get_ofs a j', {titled: false}), tok(R6.x, R6.y, LM_C, 'a[idx] < a[j]'), C.violet],
  ];
  const veil = (y: number, h: number, k: number) => <div key={k} style={{position: 'absolute', left: L6.x + 4, top: y, width: lw - 8, height: h, background: W.code, opacity: gone * 0.97}} />;
  const s1 = tok(L6.x, L6.y, LM_SIG, 'requires'), b1 = tok(L6.x, L6.y2, LM_BODY, 'invariant', {titled: false});
  const PW6 = 985, PH = 238, PY6 = 776;
  const nx = [90, 250, 410, 570];
  const dk = '#0b0e16', rd = '#180a0a';
  return (
    <>
      <H color={GEN}>What came out</H>
      <CodeAt at="side" x={L6.x} y={L6.y} w={lw} code={LM_SIG} title="WhyML" tag="proved" kind="proved" />
      <CodeAt at="side" x={L6.x} y={L6.y2} w={lw} code={LM_BODY} kind="plain" />
      <CodeAt at="side" d={6} x={R6.x} y={R6.y} w={rw} code={LM_C} lang="c" title="C" tag="generated" kind="generated" hl={S.on('safe') ? [12] : S.on('loop') ? [5, 6, 7, 8, 12] : []} hlColor={S.on('safe') ? W.proved : C.gold} dimOthers />
      <CodeAt at="side" d={6} x={R6.x} y={R6.y + cardH(LM_C) + 8} w={rw} code={LM_C2} lang="c" o={S.on('loop') ? lerp(1, 0.4, S.lin('loop', 10)) : 1} />
      {gone > 0 ? <>{veil(s1.y, s1.h * 4, 0)}{veil(b1.y, b1.h * 2, 1)}</> : null}
      <Lb at="gone" d={14} x={L6.x + 60} y={s1.y + 44} s={34} c={C.dim} it wt={600}>no line on the right for these</Lb>
      {links.map(([k, a, b, c]) => S.on(k) && !S.on('loop', 10) ? (
        <div key={k} style={{opacity: 1 - S.lin('loop', 10), color: C.text}}>
          <Mark r={a} at={k} c={c} /><Mark r={b} at={k} d={6} c={c} />
          <Svg><path d={`M${L6.x + lw + 4},${a.y + a.h / 2} C${L6.x + lw + 80},${a.y + a.h / 2} ${R6.x - 80},${b.y + b.h / 2} ${R6.x - 4},${b.y + b.h / 2}`} fill="none" stroke={c} strokeWidth={5} strokeDasharray="4 12" strokeLinecap="round" opacity={S.lin(k, 10, 4)} /></Svg>
        </div>) : null)}
      {/* the hidden hazard: drawn almost black, brought out by levels */}
      {S.on('naive') ? (
        <div style={{opacity: 1, color: C.text}}>
          <Fx x={100} y={PY6} w={PW6} h={PH} effects={[levels({blackPoint: 0, whitePoint: lerp(1, 0.1, lv), gamma: 1})]}>
            <div style={{position: 'absolute', inset: 0, background: '#020203', color: C.text}}>
              <div style={{position: 'absolute', left: 24, top: 14, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: '#5d6478', whiteSpace: 'pre'}}>for (j = 1; j &lt;= o; ++j)</div>
              <svg width={PW6} height={PH} style={{position: 'absolute', left: 0, top: 0}}>
                <line x1={24} y1={162} x2={nx[3] + 74} y2={162} stroke={dk} strokeWidth={6} />
                <path d={`M${nx[3] + 74},162 v60`} stroke={dk} strokeWidth={6} />
                {[INT32_MAX - 2, INT32_MAX - 1, INT32_MAX].map((v, i) => <g key={v}><line x1={nx[i + 1]} y1={150} x2={nx[i + 1]} y2={174} stroke={dk} strokeWidth={6} /><Tx x={nx[i + 1] - (i === 2 ? 14 : 0)} y={206} s={25} mono c={dk}>{i === 2 ? String(v) : `…${String(v).slice(-3)}`}</Tx></g>)}
                {[0, 1, 2].map(i => <path key={i} d={`M${nx[i]},146 Q${(nx[i] + nx[i + 1]) / 2},88 ${nx[i + 1]},146`} fill="none" stroke={dk} strokeWidth={5} />)}
                <path d={`M${nx[3]},146 Q${nx[3] + 96},70 ${nx[3] + 116},212`} fill="none" stroke={rd} strokeWidth={7} />
                <polygon points={`${nx[3] + 118},232 ${nx[3] + 103},206 ${nx[3] + 131},204`} fill={rd} />
                <Tx x={nx[3] + 84} y={84} s={28} mono c={rd} a="start">j + 1</Tx>
                <Tx x={nx[3] + 160} y={146} s={28} c={rd} a="start">overflow:</Tx><Tx x={nx[3] + 160} y={182} s={28} c={rd} a="start">undefined</Tx><Tx x={nx[3] + 160} y={218} s={28} c={rd} a="start">behaviour</Tx>
              </svg>
            </div>
          </Fx>
          <div style={{position: 'absolute', left: 100, top: PY6, width: PW6, height: PH, boxSizing: 'border-box', border: `2px solid ${rgba(C.slate, 0.35)}`, background: rgba('#0a0f1f', 1 - S.lin('naive', 10))}} />
          <Illus x={550} y={PY6 + 14} at="naive" d={8} t="illustration: a naive loop" />
        </div>
      ) : null}
      <Lb at="safe" d={8} x={R6.x} y={902} w={690} s={30} c={W.proved} wt={700}>{m('j', W.proved)} stops at {m('o', W.proved)}: it is never stepped past it</Lb>
    </>
  );
};

// ================================================================ S0107 The precondition is now the caller's: a metal detector
const CELL = 62, SLOTX = [110, 500, 960, 1340], SY = 430;
export const S0107: React.FC = () => {
  const S = useS();
  const x0 = S.at('sweep', 10), x1 = S.at('quiet', 60), x2 = S.at('more', 6), x3 = S.at('more', 40);
  const ends = CALLS.map((c, i) => SLOTX[i] + c.blk.length * CELL);
  const wand = interpolate(S.f, [x0, x1, x2, x3], [60, ends[2] + 60, SLOTX[3], ends[3] + CELL / 2], CL);
  const scr = S.f >= x3;
  const shake = scr ? 5 * Math.sin(S.f * 1.9) * Math.exp(-(S.f - x3) / 26) : 0;
  return (
    <>
      <H color={W.unknown}>The precondition is now the caller's</H>
      <Illus x={1610} y={146} />
      <div style={{position: 'absolute', left: 100, top: SY - 36, width: 1720, height: 170, borderRadius: 20, background: 'linear-gradient(180deg,#b79a63,#8a6f42)', boxShadow: 'inset 0 8px 18px rgba(255,240,200,0.35)'}} />
      {CALLS.map((c, i) => {
        const bad = !c.ok;
        const seen = bad ? scr : wand > ends[i] - 10;
        const shown = !bad || S.on('more');
        if (!shown) return null;
        return (
          <div key={i} style={{opacity: bad ? S.lin('more', 8) : 1, color: C.text}}>
            <div style={{position: 'absolute', left: SLOTX[i] - 6, top: SY + 146, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: bad ? W.invalid : C.text, whiteSpace: 'nowrap'}}>{c.call}</div>
            {c.blk.map((v, k) => {
              const inn = k >= c.ofs && k < c.ofs + c.n, best = seen && !bad && k === c.ofs + (c.ans ?? -9);
              return <div key={k} style={{position: 'absolute', left: SLOTX[i] + k * CELL, top: SY, width: CELL - 4, height: 76, boxSizing: 'border-box', borderRadius: 8, background: best ? '#1f6b47' : inn ? '#2f3c63' : '#1b2340', border: `3px solid ${best ? W.proved : inn ? '#8fa3d6' : '#4a5880'}`, fontFamily: MONO, fontWeight: 700, fontSize: v > 99 ? 28 : 34, textAlign: 'center', lineHeight: '70px', color: inn ? C.text : C.dim}}>{v}</div>;
            })}
            {bad && scr ? <div style={{position: 'absolute', left: ends[i], top: SY - 10, width: CELL - 4, height: 96, borderRadius: 8, background: rgba(W.invalid, 0.45), border: `4px solid ${W.invalid}`, boxSizing: 'border-box'}} /> : null}
            {seen ? <div style={{position: 'absolute', left: SLOTX[i] - 6, top: SY + 188, fontFamily: FONT, fontSize: 30, fontWeight: 700, color: bad ? W.invalid : W.proved, whiteSpace: 'nowrap'}}>{bad ? 'read past the block' : <>returns {m(String(c.ans), W.proved)}</>}</div> : null}
          </div>);
      })}
      {S.on('sweep') ? <Svg style={{opacity: S.lin('sweep', 10)}}>
        <g transform={`translate(${wand + shake},0)`}>
          <line x1={0} y1={SY - 34} x2={130} y2={236} stroke="#c8cfdf" strokeWidth={10} /><rect x={112} y={218} width={60} height={36} rx={10} fill="#55638f" />
          <ellipse cx={0} cy={SY - 26} rx={50} ry={15} fill="#22305a" stroke={scr ? W.invalid : '#c8cfdf'} strokeWidth={7} />
          {scr ? [1, 2, 3].map(k => <path key={k} d={`M${-50 - k * 16},${SY - 56 - k * 8} Q0,${SY - 100 - k * 24} ${50 + k * 16},${SY - 56 - k * 8}`} fill="none" stroke={W.invalid} strokeWidth={6} opacity={0.95 - k * 0.2} />) : null}
        </g></Svg> : null}
      {/* the contract becomes a note */}
      <CodeAt at="prove" x={100} y={740} w={640} size={30} code={'  requires { valid a n }'} title="WhyML" tag="every caller proved it" kind="proved" hl={[1]} hlColor={W.proved} />
      <ChipAt at="prove" d={10} x={100} y={880} name="valid a n" status="proved" size={30} />
      <Svg>{S.on('csure') ? <Arrow x1={760} y1={805} x2={1030} y2={805} at="csure" dash color={GEN} w={5} /> : null}</Svg>
      <CodeAt at="csure" d={8} x={1050} y={740} w={440} size={30} lang="c" code={'locate_max(p, n);'} title="C" tag="a call" kind="generated" />
      <In at="csure" d={18} x={1520} y={728} w={300} from="pop"><div style={{boxSizing: 'border-box', width: 300, height: 170, background: '#f7e08a', color: '#3a2f0a', fontFamily: FONT, fontSize: 32, fontWeight: 700, lineHeight: 1.25, padding: '22px 20px', transform: 'rotate(2.5deg)', boxShadow: '0 14px 26px rgba(0,0,0,0.45)'}}>caller: make sure the block is long enough</div></In>
    </>
  );
};
