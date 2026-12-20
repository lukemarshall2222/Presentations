// Classes and instances: anatomy of a class; writing an instance; Plus Float (pause); the real plus sign.
import React from 'react';
import {dropShadow} from '@remotion/effects/drop-shadow';
import {C, FONT, MONO, useS, Svg, rgba, interpolate, CL, H, Ring} from '../kit';
import {LeanCard, Info, Nope, leanGeom} from '../lean';
import {Fx, Illus, Lab, Question, useGapDim, useAfterGap} from '../motifs';
import {InstanceTable, instGeom, IRow} from '../instances';
import {TypeCard, HiBox, Trimmed, Ln, lerp, cl01, smooth, mix, LIL, TEAL, GOLD, ROSE, GREEN, SLATE} from '../world';
import {PLUS_CLASS, CHECK_PLUS, PLUS_TYPE, PLUS_INSTANCES, EIGHT, PLUS_FLOAT, MSG_PLUS_FLOAT, ADD_POS, INST_HADD} from '../code';

// ------------------------------------------------------------------ S0201 Anatomy of a class
const Bracket: React.FC<{x1: number; x2: number; y: number; up?: boolean; p: number; c?: string; label: string; lx?: number}> = ({x1, x2, y, up = true, p, c = GOLD, label, lx}) => {
  if (p <= 0) return null;
  const d = up ? -1 : 1, h = 14;
  const m = (x1 + x2) / 2;
  return (
    <g opacity={Math.min(1, p * 1.5)}>
      <path d={`M${x1},${y} l0,${d * h} L${x2},${y + d * h} l0,${-d * h}`} fill="none" stroke={c} strokeWidth={3} strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} />
      <line x1={m} y1={y + d * h} x2={m} y2={y + d * (h + 16)} stroke={c} strokeWidth={3} />
      <text x={lx ?? m} y={y + d * (h + 30) + (up ? 0 : 18)} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={28} fill={c}>{label}</text>
    </g>
  );
};
export const S0201: React.FC = () => {
  const S = useS();
  const CX = 160, CY = 400, CS = 36;
  const lift = S.on('itself') ? smooth(S.lin('itself', 24)) : 0;
  const dy = -18 * lift;
  const g = leanGeom(CX, CY + dy, CS);
  const box = S.ease('doesnt', 14), gone = S.ease('noobj', 18);
  const FX = {x: 120, y: 330, w: 1680, h: 340};
  const sh = dropShadow({radius: 8 + 22 * lift, offsetX: 6 + 12 * lift, offsetY: 8 + 30 * lift, opacity: 0.95 * lift, color: '#000000'});
  const types = S.sp('itself', 10);
  const give = S.on('give') ? smooth(S.lin('give', 26)) : 0;
  return (<>
    <H at="anat" color={LIL}>Anatomy of a class</H>
    <Fx x={FX.x} y={FX.y} w={FX.w} h={FX.h} effects={lift > 0.01 ? [sh] : []}>
      <LeanCard x={CX - FX.x} y={CY - FX.y + dy} w={700} s={CS} lines={PLUS_CLASS.split('\n')} at="anat" style={{boxShadow: 'none'}}
        hl={[{at: 'param', a: 1, b: 1, c: TEAL, until: 'meth'}, {at: 'meth', a: 2, b: 2, c: C.blue, until: 'itself'}]} />
      {types > 0.01 ? <>
        <TypeCard x={940 - FX.x} y={CY - FX.y + dy + (1 - Math.min(1, types)) * 30} w={220} h={128} t="Nat" sub="a type" style={{opacity: Math.min(1, types * 1.5)}} />
        <TypeCard x={1200 - FX.x} y={CY - FX.y + dy + (1 - Math.min(1, types)) * 30} w={220} h={128} t="String" sub="a type" style={{opacity: Math.min(1, types * 1.5)}} />
      </> : null}
    </Fx>
    <Svg>
      <Bracket x1={g.col(6)} x2={g.col(10)} y={g.line(1) - 4} p={S.ease('name', 12)} label="name" />
      <Bracket x1={g.col(11)} x2={g.col(21)} y={g.line(1) - 4} p={S.ease('params', 12)} label="parameter" c={TEAL} />
      <Bracket x1={g.col(2)} x2={g.col(18)} y={g.line(2) + g.lh + 4} up={false} p={S.ease('meths', 12)} label="method" c={C.blue} />
    </Svg>
    {S.on('param') && !S.on('itself') ? <Lab x={CX + 730} y={g.line(1) + 6} s={26} c={TEAL} o={S.ease('param', 12) * (1 - S.ease('itself', 8))}>α: the type being overloaded</Lab> : null}
    {S.on('meth') && !S.on('itself') ? <Lab x={CX + 730} y={g.line(2) + 10} s={26} c={C.blue} o={S.ease('meth', 12) * (1 - S.ease('itself', 8))}>two α in, one α out</Lab> : null}
    {/* an object with private state: not what "method" means here */}
    {box > 0 && gone < 1 ? <div style={{position: 'absolute', left: 1340, top: 370, opacity: box * (1 - gone), transform: `translateY(${-gone * 30}px) scale(${1 - 0.15 * gone})`, filter: gone > 0 ? `blur(${gone * 6}px)` : undefined}}>
      <Svg style={{left: -1340, top: -370}}>
        <g transform="translate(1340,370)">
          <rect x={0} y={0} width={340} height={190} rx={14} fill={rgba(SLATE, 0.07)} stroke={SLATE} strokeWidth={2.5} strokeDasharray="8 6" />
          <text x={22} y={42} fontFamily={MONO} fontSize={26} fontWeight={700} fill={SLATE}>an object</text>
          <rect x={22} y={70} width={210} height={40} rx={8} fill={rgba(SLATE, 0.14)} />
          <rect x={22} y={122} width={210} height={40} rx={8} fill={rgba(SLATE, 0.14)} />
          <text x={36} y={98} fontFamily={MONO} fontSize={22} fill={SLATE}>private state</text>
          {/* the lock */}
          <rect x={262} y={104} width={50} height={42} rx={8} fill={SLATE} />
          <path d="M272,104 v-14 a15,15 0 0 1 30,0 v14" fill="none" stroke={SLATE} strokeWidth={6} />
          <circle cx={287} cy={122} r={6} fill={C.bg} />
        </g>
      </Svg>
      <Illus x={210} y={200} t="sketch" />
    </div> : null}
    {S.on('noobj', 10) && !S.on('itself') ? <Lab x={1340} y={440} s={30} c={C.text} o={S.ease('noobj', 12, 10) * (1 - S.ease('itself', 8))}>just an operation to overload</Lab> : null}
    {S.on('itself', 20) ? <Lab x={940} y={CY + 160} w={480} center s={26} c={C.dim} o={S.ease('itself', 12, 20)}>the same kind of thing</Lab> : null}
    {/* Plus : Type → Type */}
    <LeanCard x={160} y={740} w={420} s={30} at="arrow" lines={[CHECK_PLUS]} />
    <Info x={640} y={726} w={480} s={30} at={S.at('arrow', 8)} lines={[PLUS_TYPE]} />
    <Illus x={160} y={700} t="for example" o={S.ease('arrow', 10)} />
    {give > 0 ? <div style={{position: 'absolute', left: 1200, top: 720}}>
      <Svg style={{left: -1200, top: -720}}>
        <path d={`M1300,${776} C1340,${776} 1360,${776} 1400,${776}`} fill="none" stroke={TEAL} strokeWidth={4} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - cl01(give * 1.5)} />
      </Svg>
      <div style={{position: 'absolute', left: 0, top: 30, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: TEAL, border: `2.5px solid ${rgba(TEAL, 0.8)}`, borderRadius: 10, padding: '4px 14px', transform: `translateX(${(1 - cl01(give * 2)) * -40}px)`, opacity: cl01(give * 2)}}>Nat</div>
      <div style={{position: 'absolute', left: 214, top: 34, whiteSpace: 'nowrap', opacity: cl01(give * 1.5 - 0.5), fontFamily: MONO, fontSize: 32, fontWeight: 700}}><span style={{color: TEAL}}>Plus Nat</span></div>
      <div style={{position: 'absolute', left: 214, top: 92, width: 400, opacity: cl01(give * 1.5 - 0.6), fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim}}>the type of ways to overload plus for Nat</div>
    </div> : null}
  </>);
};

// ------------------------------------------------------------------ S0202 Writing an instance
const PI = PLUS_INSTANCES.split('\n');
const groups: [number, number, string][] = [[0, 1, 'write'], [2, 3, 'open'], [4, 5, 'eight'], [6, 9, 'pos'], [10, 12, 'addinst'], [13, 14, 'fourteen']];
export const plusRows = (natAt?: any, posAt?: any): IRow[] => [
  {id: 'pn', cls: 'Plus', args: ['Nat'], impl: 'Nat.add', at: natAt},
  {id: 'pp', cls: 'Plus', args: ['Pos'], impl: 'Pos.plus', at: posAt},
];
export const S0202: React.FC = () => {
  const S = useS();
  const CX = 120, CY = 230, CS = 26;
  const g = leanGeom(CX, CY, CS);
  const lines = PI.map((t, i) => { const gr = groups.find(([a, b]) => i >= a && i <= b)!; return {t, at: S.at(gr[2], (i - gr[0]) * 6)}; });
  const T = {x: 1240, y: 230, s: 26};
  const rows = plusRows(S.at('write', 16), S.at('addinst', 16));
  const short = S.ease('open', 16, 10);
  const colon = S.ease('colon', 10) * (1 - S.ease('each', 10));
  return (<>
    <H at={0} color={C.blue}>Writing an instance</H>
    <LeanCard x={CX} y={CY} w={760} s={CS} lines={lines}
      hl={[{at: 'each', a: 2, b: 2, c: C.blue, until: 'pp'}, {at: 'succ', a: 10, b: 10, c: LIL, until: 'addinst'}, {at: 'fourteen', a: 15, b: 15, c: GREEN}]}
      marks={[{at: 'natadd', line: 2, a: 10, b: 17, c: C.blue}]} />
    <InstanceTable x={T.x} y={T.y} s={T.s} w={560} rows={rows} at={S.at('write', 4)} />
    {/* the colon: Plus Nat is a type */}
    {colon > 0 ? <>
      <HiBox x={g.col(9) - 4} y={g.line(1) + 2} w={g.cw + 8} h={g.lh - 4} p={colon} />
      <Lab x={g.col(9) - 10} y={g.line(1) - 46} s={26} c={GOLD} o={colon}>Plus Nat is a type</Lab>
    </> : null}
    {/* the long name and the short one */}
    {S.on('pp') ? <div style={{position: 'absolute', left: 900, top: g.line(4) - 4, opacity: S.ease('pp', 12), display: 'flex', alignItems: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 600}}>
      <span style={{display: 'inline-block', overflow: 'hidden', whiteSpace: 'pre', width: `${(1 - short) * 5 * 18}px`, color: TEAL, opacity: 1 - short}}>Plus.</span>
      <span style={{color: C.text}}>plus 5 3</span>
      <span style={{marginLeft: 18, fontFamily: FONT, fontSize: 22, color: C.dim, opacity: 1 - 0.5 * short}}>{short > 0.5 ? 'after open' : 'its full name'}</span>
    </div> : null}
    <Info x={900} y={g.line(6) - 14} w={150} s={28} at={S.at('eight', 8)} lines={[EIGHT]} />
    {S.on('fourteen', 10) ? <div style={{position: 'absolute', left: g.col(39), top: g.line(15), fontFamily: FONT, fontSize: 30, fontWeight: 900, color: GREEN, transform: `scale(${S.sp('fourteen', 10)})`}}>✓</div> : null}
  </>);
};

// ------------------------------------------------------------------ S0203 Adding decimals (pause)
export const S0203: React.FC = () => {
  const S = useS();
  const dim = useGapDim();
  const T = {x: 1240, y: 250, s: 26};
  const rows: IRow[] = [...plusRows(), {id: 'pf', cls: 'Plus', args: ['Float'], miss: true, note: 'none found'}];
  return (<>
    <div style={{opacity: dim}}><H at={0} color={GOLD}>Adding decimals</H></div>
    <div style={{opacity: dim, position: 'absolute', inset: 0}}>
      <InstanceTable x={T.x} y={T.y} s={T.s} w={560} rows={rows} lookups={[{at: S.at('look', 4), to: 'pf', per: 9}]} />
    </div>
    <LeanCard x={120} y={300} w={820} s={32} lines={[PLUS_FLOAT]} at={0} />
    <Question at="q" x={120} y={440} w={900}>With instances for <span style={{color: TEAL}}>Nat</span> and <span style={{color: TEAL}}>Pos</span> only, what does this give?</Question>
    <Ring x={1300} y={560} />
    {S.on('err') ? <Lab x={120} y={470} s={40} c={ROSE} o={S.ease('err', 10)}>An error.</Lab> : null}
    <Nope x={120} y={560} w={820} s={28} at="msg" msg={MSG_PLUS_FLOAT} />
    <Trimmed x={744} y={560 + 160} o={S.ease('msg', 12)} />
    {S.on('found') ? <Lab x={T.x} y={560} w={560} s={28} c={C.text} o={S.ease('found', 12)}>looked in the table: nothing for <span style={{color: TEAL, fontFamily: MONO}}>Float</span></Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0204 The real plus sign
export const S0204: React.FC = () => {
  const S = useS();
  // x + y, with the plus opening like a lid onto HAdd.hAdd
  const lid = S.on('short') ? smooth(S.lin('short', 20)) : 0;
  const slide = S.on('means') ? smooth(S.lin('means', 22)) : 0;
  const BX = 160, BY = 270, FS = 84, cw = FS * 0.6;
  const hadd = 'HAdd.hAdd';
  const reveal = lid; // the name grows under the lid
  const xPos = lerp(BX, BX + (hadd.length + 1) * cw, slide);
  const plusX = BX + 2 * cw;
  const yPos = lerp(BX + 4 * cw, BX + (hadd.length + 3) * cw, slide);
  const arms = S.ease('diff', 22);
  const same = S.ease('same', 22);
  const T = {x: 1180, y: 250, s: 26};
  const rows: IRow[] = [
    {id: 'lib', cls: 'HAdd', args: ['α α α'], impl: 'instHAdd', faint: true, at: 'route'},
    ...plusRows(),
    {id: 'ap', cls: 'Add', args: ['Pos'], impl: 'Pos.plus', at: S.at('enough', 6)},
  ];
  return (<>
    <H at="real" color={C.blue}>The real plus sign</H>
    {/* the sum and its lid */}
    <div style={{position: 'absolute', left: 0, top: 0}}>
      <div style={{position: 'absolute', left: xPos, top: BY, fontFamily: MONO, fontSize: FS, fontWeight: 700, color: C.text}}>x</div>
      <div style={{position: 'absolute', left: yPos, top: BY, fontFamily: MONO, fontSize: FS, fontWeight: 700, color: C.text}}>y</div>
      {reveal > 0 ? <div style={{position: 'absolute', left: BX + (slide < 0.5 ? 1.5 * cw : 0) * (1 - slide * 2 > 0 ? 1 : 0), top: BY, fontFamily: MONO, fontSize: FS, fontWeight: 700, color: C.blue, opacity: reveal, whiteSpace: 'pre',
        transform: `translateX(${lerp(1.5 * cw, 0, slide)}px) scaleX(${lerp(0.25, 1, reveal)})`, transformOrigin: '0 50%', clipPath: `inset(0 ${(1 - reveal) * 100}% 0 0)`}}>{hadd}</div> : null}
      {/* the plus: a lid hinged on its left edge */}
      <div style={{position: 'absolute', left: plusX, top: BY, fontFamily: MONO, fontSize: FS, fontWeight: 700, color: GOLD, transformOrigin: '0% 10%', transform: `translateY(${-lid * 50}px) rotate(${-lid * 70}deg)`, opacity: 1 - slide}}>+</div>
    </div>
    {S.on('short') ? <Lab x={BX} y={BY + 120} s={28} c={C.dim} o={S.ease('short', 12, 10)}>the plus sign is shorthand for a class: <span style={{color: LIL}}>HAdd</span></Lab> : null}
    {/* heterogeneous: two arms of different types join into one */}
    {S.on('hetero') ? <Lab x={BX} y={470} s={30} c={C.text} o={S.ease('hetero', 12)}><span style={{color: LIL, fontFamily: MONO}}>HAdd</span>: the two sides may differ</Lab> : null}
    {arms > 0 ? <Svg>
      <path d="M200,560 C300,560 340,610 420,620" fill="none" stroke={TEAL} strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - arms} />
      <path d="M200,690 C300,690 340,640 420,630" fill="none" stroke={C.orange} strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - arms} />
      <path d="M420,625 L520,625" fill="none" stroke={C.orange} strokeWidth={8} strokeLinecap="round" opacity={cl01(arms * 2 - 1)} />
    </Svg> : null}
    {arms > 0 ? <>
      <div style={{position: 'absolute', left: 110, top: 538, opacity: arms}}><Ln t="Nat" s={28} c={TEAL} w={700} /></div>
      <div style={{position: 'absolute', left: 94, top: 668, opacity: arms}}><Ln t="Float" s={28} c={C.orange} w={700} /></div>
      <div style={{position: 'absolute', left: 536, top: 604, opacity: cl01(arms * 2 - 1)}}><Ln t="Float" s={28} c={C.orange} w={700} /></div>
    </> : null}
    {/* Add: both sides the same type */}
    {S.on('simple') ? <Lab x={700} y={470} s={30} c={C.text} o={S.ease('simple', 12)}><span style={{color: LIL, fontFamily: MONO}}>Add</span>: both sides the same</Lab> : null}
    {same > 0 ? <Svg>
      <path d="M780,560 C880,560 920,610 1000,620" fill="none" stroke={TEAL} strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - same} />
      <path d="M780,690 C880,690 920,640 1000,630" fill="none" stroke={TEAL} strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - same} />
      <path d="M1000,625 L1080,625" fill="none" stroke={TEAL} strokeWidth={8} strokeLinecap="round" opacity={cl01(same * 2 - 1)} />
    </Svg> : null}
    {same > 0 ? <>
      <div style={{position: 'absolute', left: 740, top: 538, opacity: same}}><Ln t="α" s={30} c={TEAL} w={700} /></div>
      <div style={{position: 'absolute', left: 740, top: 668, opacity: same}}><Ln t="α" s={30} c={TEAL} w={700} /></div>
      <div style={{position: 'absolute', left: 1094, top: 604, opacity: cl01(same * 2 - 1)}}><Ln t="α" s={30} c={TEAL} w={700} /></div>
    </> : null}
    {arms > 0 ? <Illus x={110} y={740} t="illustration" o={arms} /> : null}
    {/* the table: the library's same-type route, and Add Pos */}
    <InstanceTable x={T.x} y={T.y} s={T.s} w={620} rows={rows} needs={[{from: 'ap', to: 'lib', at: S.at('enough', 22), c: C.blue}]} />
    <Info x={1130} y={590} w={700} s={22} at={S.at('route', 10)} title="the library's instance, as Lean prints it" lines={[INST_HADD]} />
    <LeanCard x={120} y={800} w={820} s={28} at="enough" lines={ADD_POS.split('\n').map((t, i) => ({t, at: S.at('enough', i * 6)}))} hl={[{at: S.at('enough', 40), a: 4, b: 4, c: GREEN}]} />
    {S.on('enough', 44) ? <div style={{position: 'absolute', left: 120 + 22 + 38 * 16.8 + 30, top: leanGeom(120, 800, 28).line(4), fontFamily: FONT, fontSize: 34, fontWeight: 900, color: GREEN, transform: `scale(${S.sp('enough', 44)})`}}>✓</div> : null}
  </>);
};
