// Chapters 5 and 6: function declarations; close.
import React from 'react';
import {C, FONT, MONO, In, H, Svg, rgba, useS, interpolate, CL, Ring} from '../kit';
import {Illus, Code, W, Lb, Note, ChipAt, GoalChip, lerp, clamp01, MiniComb, Building, BLD, FLOOR, Chandelier, chandelier,
  CombSvg, LIGHT, HALF, miniTf, type Cell, type CellState} from './_shared';
import {TABLE, USED, MISSING} from '../model';

const Card: React.FC<{t: string; c?: string; outline?: boolean; s?: number}> = ({t, c = C.blue, outline, s = 26}) => (
  <div style={{display: 'inline-block', fontFamily: MONO, fontWeight: 700, fontSize: s, color: outline ? c : C.bg, background: outline ? '#0d1328' : c, border: `3px ${outline ? 'dashed' : 'solid'} ${c}`,
    borderRadius: 10, padding: '6px 14px', whiteSpace: 'nowrap'}}>{t}</div>
);

// ---------------------------------------------------------------- S0501 let and val
const GROUND = 880;
export const S0501: React.FC = () => {
  const S = useS();
  const house = S.ease('let', 24, 6);
  const str = S.ease('val', 30, 8);
  const hx0 = 170, hx1 = 630, vx0 = 830, vx1 = 1290;
  const lbl = (x: number, y: number, t: string, c: string, o: number) => <text x={x} y={y} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} fill={c} opacity={o}>{t}</text>;
  return (
    <>
      <H color={C.blue}>let and val</H>
      <MiniComb />
      <In at="let" x={100} y={250}><Code code={`let incr (x: ref int) ensures { !x = old !x + 1 } = x := !x + 1`} size={24} /></In>
      <Illus x={1120} y={264} at="let" d={4} t="illustration: all three" />
      <In at="val" x={760} y={350}><Code code={`val incr (x: ref int) : unit\n  ensures { !x = old !x + 1 }`} size={24} /></In>
      <In at="global" x={1440} y={350}><Code code={`val counter : ref int`} size={24} /></In>
      <Svg>
        <line x1={100} y1={GROUND} x2={1820} y2={GROUND} stroke={C.slate} strokeWidth={4} opacity={S.lin('let', 10)} />
        {/* the let plot: a finished house */}
        <g opacity={house}>
          <rect x={hx0 - 20} y={GROUND - 50} width={hx1 - hx0 + 40} height={50} fill="#5d6884" stroke="#3a425a" strokeWidth={3} />
          <rect x={hx0} y={GROUND - 50 - 250 * house} width={hx1 - hx0} height={250 * house} fill="#3d5a8f" stroke="#244070" strokeWidth={4} />
          {house > 0.95 ? <>
            <polygon points={`${hx0 - 30},${GROUND - 300} ${(hx0 + hx1) / 2},${GROUND - 410} ${hx1 + 30},${GROUND - 300}`} fill="#2a3d66" stroke="#1a2a4a" strokeWidth={4} />
            <line x1={(hx0 + hx1) / 2} y1={GROUND - 290} x2={(hx0 + hx1) / 2} y2={GROUND - 60} stroke="#7d9bd0" strokeWidth={4} />
            <line x1={hx0 + 10} y1={GROUND - 175} x2={hx1 - 10} y2={GROUND - 175} stroke="#7d9bd0" strokeWidth={4} />
            {lbl((hx0 + hx1) / 2, GROUND - 330, 'contract', C.violet, 1)}
            {lbl(hx0 + 115, GROUND - 220, 'body', C.text, 1)}
            {lbl(hx1 - 115, GROUND - 105, 'body', C.text, 1)}
          </> : null}
          {lbl((hx0 + hx1) / 2, GROUND - 16, 'prototype', C.text, 1)}
        </g>
        {/* the val plot: a builder's string line */}
        <g opacity={S.lin('val', 10)}>
          {[[vx0, GROUND - 300], [vx1, GROUND - 300], [vx0, GROUND], [vx1, GROUND]].map(([x, y], i) => <rect key={i} x={x - 5} y={y - 30} width={10} height={i < 2 ? 60 : 40} fill="#a07a44" />)}
          <path d={`M${vx0},${GROUND - 10} H ${vx1} V ${GROUND - 300} H ${vx0} Z`} fill="none" stroke={C.gold} strokeWidth={3} strokeDasharray={`${2000 * str} 2000`} />
          <path d={`M${vx0},${GROUND - 300} L ${(vx0 + vx1) / 2},${GROUND - 410} L ${vx1},${GROUND - 300}`} fill="none" stroke={C.gold} strokeWidth={3} strokeDasharray={`${600 * str} 600`} />
          {lbl((vx0 + vx1) / 2, GROUND - 26, 'prototype', C.text, str)}
          {lbl((vx0 + vx1) / 2, GROUND - 320, 'contract', C.violet, str)}
          <rect x={vx1 - 20} y={GROUND - 210} width={200} height={60} rx={6} fill="#e8dcc0" opacity={S.lin('val', 10, 24)} />
          <text x={vx1 + 80} y={GROUND - 172} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={24} fill="#2a2118" opacity={S.lin('val', 10, 24)}>what it promises</text>
        </g>
        {/* the tiny global plot */}
        <g opacity={S.lin('global', 10)}>
          <rect x={1600} y={GROUND - 200} width={12} height={200} fill="#a07a44" />
          <rect x={1520} y={GROUND - 230} width={260} height={60} rx={6} fill="#e8dcc0" />
          <text x={1650} y={GROUND - 190} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={24} fill="#2a2118">a global variable</text>
        </g>
      </Svg>
      <Lb at="let" d={20} x={100} y={GROUND + 20} s={28} c={C.blue} mono wt={700}>let</Lb>
      <Lb at="val" d={20} x={760} y={GROUND + 20} s={28} c={C.blue} mono wt={700}>val: nothing about how</Lb>
      <Lb at="global" d={10} x={1440} y={GROUND + 20} s={28} c={C.blue} mono wt={700}>val with a type</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S0502 Pure functions that specifications can use
const WELL_X = BLD.well.x0 + 12;
export const S0502: React.FC = () => {
  const S = useS();
  const step = (k: string, d: number) => S.ease(k, 30, d);
  const cards = [
    {t: 'let function', y: 300, k: 'building', d: 30, outline: false},
    {t: 'let predicate', y: 370, k: 'building', d: 40, outline: false},
    {t: 'val function', y: 470, k: 'valfn', d: 0, outline: true},
    {t: 'val predicate', y: 540, k: 'valfn', d: 10, outline: true},
  ];
  const doors = {prog: S.ease('everywhere', 16, 6), ghost: S.ease('everywhere', 16, 22), logic: S.ease('everywhere', 16, 38)};
  return (
    <>
      <H color={C.blue}>Pure functions that specifications can use</H>
      <MiniComb />
      <div style={{opacity: S.lin('building', 14)}}><Building doors={doors} /></div>
      {cards.map(c => {
        if (!S.on(c.k, c.d - 20)) return null;
        const p = step(c.k, c.d);
        return <div key={c.t} style={{position: 'absolute', left: lerp(120, WELL_X, p), top: c.y, opacity: S.lin(c.k, 10, c.d - 20)}}><Card t={c.t} outline={c.outline} s={24} /></div>;
      })}
      <Illus x={120} y={236} at="building" d={10} />
      <Lb at="building" d={14} x={120} y={640} w={560} s={26} c={C.dim} it wt={500}>pure: no side effects</Lb>
      <Lb at="spec" d={4} x={780} y={330} w={380} s={26} c={FLOOR.logic} wt={700}>specifications can mention them</Lb>
      <Lb at="valfn" d={20} x={120} y={700} w={560} s={26} c={C.dim} it wt={500}>val forms: the same, without a body</Lb>
      {(['prog', 'ghost', 'logic'] as const).map((k, i) => {
        const f = BLD.floors.find(x => x.k === k)!;
        return <Lb key={k} at="everywhere" d={14 + i * 16} x={1560} y={f.y1 - 70} s={30} c={W.proved} wt={800}>✓</Lb>;
      })}
    </>
  );
};

// ---------------------------------------------------------------- S0503 Logic symbols in ghost code
export const S0503: React.FC = () => {
  const S = useS();
  const sp = S.ease('ghost', 34);
  const n = 60;
  const cx = 1320, y0 = 380, y1 = 600;
  const pts = Array.from({length: Math.max(2, Math.round(n * sp))}, (_, i) => {
    const t = i / n;
    return {x: cx + 70 * Math.sin(t * Math.PI * 4), y: y0 + (y1 - y0) * t, z: Math.cos(t * Math.PI * 4)};
  });
  const door = S.ease('ghost', 14, 36);
  return (
    <>
      <H color={FLOOR.logic}>Logic symbols in ghost code</H>
      <MiniComb />
      <Building well={0} doors={{}} />
      <Illus x={100} y={236} at="card" d={10} />
      <In at="card" x={800} y={314} from="pop"><Card t="function" c={FLOOR.logic} /></In>
      <In at="card" d={8} x={800} y={380} from="pop"><Card t="predicate" c={FLOOR.logic} /></In>
      <Lb at="card" d={14} x={1440} y={320} w={360} s={26} c={FLOOR.logic} wt={700}>specifications use it</Lb>
      <Svg>
        {sp > 0 ? (
          <g>
            <line x1={990} y1={y0 - 8} x2={lerp(990, cx, clamp01(sp * 4))} y2={y0 - 8} stroke={C.gold} strokeWidth={6} />
            <polyline points={pts.map(p => `${p.x},${p.y}`).join(' ')} fill="none" stroke={C.gold} strokeWidth={6} strokeLinejoin="round" />
            {pts.filter((_, i) => i % 3 === 0).map((p, i) => <line key={i} x1={p.x - 18} y1={p.y} x2={p.x + 18} y2={p.y} stroke={rgba(C.gold, 0.4 + 0.5 * (p.z + 1) / 2)} strokeWidth={4} />)}
            <line x1={cx} y1={y0 - 40} x2={cx} y2={y1 + 10} stroke={rgba(C.gold, 0.5)} strokeWidth={3} opacity={sp} />
          </g>
        ) : null}
        {door > 0 ? (
          <g>
            <polygon points={`1420,${520} ${1420 + 220 * door},500 ${1420 + 220 * door},658 1420,644`} fill={rgba('#fff2c0', 0.2 * door)} />
            <rect x={1420} y={520} width={Math.max(6, 60 * (1 - door))} height={124} fill="#3a4568" stroke={C.slate} strokeWidth={2.5} />
          </g>
        ) : null}
        {/* solid floor between ghost and programs, under the stair */}
        {S.on('noprog') ? <rect x={cx - 100} y={646} width={200} height={14} fill={W.invalid} opacity={S.lin('noprog', 10)} /> : null}
      </Svg>
      <Lb at="ghost" d={36} x={1450} y={560} s={26} c={FLOOR.ghost} wt={700}>ghost code may call it</Lb>
      <ChipAt at="noprog" d={6} x={cx - 140} y={690} name="ordinary code can't" status="invalid" size={26} />
    </>
  );
};

// ---------------------------------------------------------------- S0504 Lemma functions
const LEMMA = `let rec lemma sum_nonneg (n: int)
  requires { n >= 0 }
  ensures  { sum n >= 0 }
  variant  { n }
= if n > 0 then sum_nonneg (n - 1)`;
const Lantern: React.FC<{x: number; y: number; w?: number; lines: string[]; glow: number}> = ({x, y, w = 286, lines, glow}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: 150, color: C.text}}>
    <svg width={w} height={150} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      <ellipse cx={w / 2} cy={80} rx={w * 0.55} ry={90} fill={rgba('#ffcf5c', 0.15 * glow)} />
      <polygon points={`${w * 0.06},8 ${w * 0.94},8 ${w},142 0,142`} fill={`rgba(255,236,190,${0.55 + 0.35 * glow})`} stroke="#c9a85a" strokeWidth={3} />
      {[0.3, 0.5, 0.7].map(f => <line key={f} x1={w * (0.1 + 0.8 * f)} y1={8} x2={w * f} y2={142} stroke="#c9a85a" strokeWidth={1.5} opacity={0.6} />)}
    </svg>
    <div style={{position: 'absolute', left: 0, right: 0, top: 38, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 24, lineHeight: 1.3, color: '#5a2a0a', opacity: glow}}>{lines.map(l => <div key={l} style={{color: '#5a2a0a'}}>{l}</div>)}</div>
  </div>
);
export const S0504: React.FC = () => {
  const S = useS();
  const form = S.ease('never', 18);
  const flame = S.lin('never', 14, 14);
  const rise = S.ease('never', 44, 50);
  const lx = lerp(960, 1232, rise), ly = lerp(488, 280, rise);
  const loop = S.ease('induction', 24);
  return (
    <>
      <H color={FLOOR.logic}>Lemma functions</H>
      <MiniComb />
      <Building well={0} doors={{}} />
      <In at="card" x={100} y={480} from="left"><div style={{opacity: 1}}><Code code={LEMMA} size={24} w={620} hl={S.on('induction') ? [5] : S.on('never') ? [2, 3] : []} hlColor={C.gold} dimOthers={S.on('never') && !S.on('induction')} /></div></In>
      <Illus x={100} y={432} at="card" d={6} />
      <Svg>
        <line x1={1226} y1={436} x2={1814} y2={440} stroke={C.slate} strokeWidth={8} opacity={S.lin('never', 10, 60)} />
        {loop > 0 ? (
          <g opacity={loop}>
            <path d="M 628,649 C 712,649 712,516 636,516" fill="none" stroke={C.gold} strokeWidth={4} strokeDasharray={`${500 * loop} 500`} />
            <polygon points="612,516 638,504 638,528" fill={C.gold} />
          </g>
        ) : null}
      </Svg>
      {form > 0 ? <div style={{position: 'absolute', left: 0, top: 0, opacity: form, transform: `scale(${0.7 + 0.3 * form})`, transformOrigin: `${lx + 135}px ${ly + 75}px`}}>
        <Lantern x={lx} y={ly} lines={['forall n. n >= 0', '-> sum n >= 0']} glow={flame} />
      </div> : null}
      <Lb at="never" d={8} out="result" x={1290} y={550} s={24} c={FLOOR.ghost} it wt={600}>never meant to run</Lb>
      {S.on('result') ? <div style={{opacity: S.lin('result', 12)}}><Lantern x={1526} y={280} lines={['forall n. pre ->', 'exists r. post']} glow={S.lin('result', 12, 8)} /></div> : null}
      <Lb at="joins" x={790} y={380} w={420} s={28} c={C.gold} wt={700}>facts provers can use</Lb>
      <Lb at="induction" d={14} x={100} y={330} w={620} s={26} c={C.gold} wt={700}>variant n: the induction; the recursive body is the proof</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S0505 ghost and partial
export const S0505: React.FC = () => {
  const S = useS();
  const belt = S.on('compiled') ? (S.f - S.at('compiled')) * 3 : 0;
  const hatch = S.ease('cant', 20);
  const dripT = S.on('partial') ? S.f - S.at('partial') : -1;
  const drops = dripT >= 0 ? [0, 1, 2].map(k => ((dripT + k * 14) % 42) / 42) : [];
  return (
    <>
      <H color={FLOOR.ghost}>ghost and partial</H>
      <MiniComb />
      <Building well={0} doors={{}} />
      <Illus x={100} y={236} at="ghost" d={10} />
      <In at="ghost" x={880} y={540} from="pop"><Card t="let ghost" c={FLOOR.ghost} /></In>
      <Svg>
        {/* velvet rope */}
        <g opacity={S.lin('ghost', 12, 8)}>
          {[840, 1160].map(x => <g key={x}><rect x={x - 6} y={560} width={12} height={84} fill="#c9a85a" /><circle cx={x} cy={556} r={11} fill="#e0c070" /></g>)}
          <path d="M 846,580 Q 1000,640 1154,580" fill="none" stroke="#a0203a" strokeWidth={10} />
        </g>
        {/* compiler conveyor on the ground floor */}
        {S.on('compiled') ? (
          <g opacity={S.lin('compiled', 10)}>
            <rect x={790} y={800} width={560} height={26} rx={13} fill="#262c40" stroke="#4a5272" strokeWidth={3} />
            {Array.from({length: 8}, (_, i) => <circle key={i} cx={810 + ((i * 70 + belt) % 520)} cy={813} r={8} fill="#4a5272" />)}
            {[0, 1].map(i => <rect key={i} x={800 + ((i * 260 + belt) % 500)} y={762} width={50} height={38} rx={6} fill={C.blue} />)}
          </g>
        ) : null}
        {/* the hatch in the mezzanine floor above the partial card */}
        <rect x={1430} y={644} width={300} height={10} fill="#0a0f1f" />
        <rect x={1430 + 300 * (1 - hatch)} y={641} width={300 * hatch} height={16} fill={FLOOR.ghost} />
        {/* the dripping tap */}
        <g opacity={S.lin('partial', 10)}>
          <rect x={1654} y={712} width={50} height={18} rx={4} fill="#9aa6c2" />
          <rect x={1690} y={728} width={14} height={20} fill="#9aa6c2" />
          {drops.map((t, i) => <ellipse key={i} cx={1697} cy={756 + t * 84} rx={7} ry={10} fill="#7fc8ff" opacity={1 - t * 0.6} />)}
        </g>
      </Svg>
      <Lb at="compiled" d={8} x={790} y={860} s={24} c={C.dim} it wt={500}>compiled: the ghost card stays behind</Lb>
      <Lb at="ghost" d={20} x={1200} y={540} s={26} c={FLOOR.ghost} wt={600}>only for the proof</Lb>
      <In at="partial" x={1440} y={700} from="pop"><Card t="let partial" c={C.blue} /></In>
      <Lb at="partial" d={14} x={1380} y={870} s={24} c={C.dim} it wt={500}>effects its contract doesn't mention</Lb>
      <Lb at="cant" d={14} x={1440} y={600} s={24} c={W.invalid} wt={700}>closed to ghost code</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S0506 The table
const COLS = [{k: 'p', t: 'programs', c: FLOOR.prog, x: 760}, {k: 'g', t: 'ghost code', c: FLOOR.ghost, x: 1120}, {k: 'l', t: 'logic', c: FLOOR.logic, x: 1480}] as const;
const COLW = 340, TOPY = 270, ROWY = 350, ROWH = 80;
const Columns: React.FC<{flat: number; head?: number}> = ({flat, head = 1}) => (
  <>
    {COLS.map(c => {
      const f = BLD.floors.find(x => x.k === (c.k === 'p' ? 'prog' : c.k === 'g' ? 'ghost' : 'logic'))!;
      const x = lerp(BLD.x0, c.x, flat), y = lerp(f.y0, TOPY, flat), w = lerp(BLD.x1 - BLD.x0, COLW, flat), h = lerp(f.y1 - f.y0, 660, flat);
      return (
        <div key={c.k} style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', background: rgba(c.c, 0.1), border: `3px solid ${rgba(c.c, 0.75)}`, color: C.text}}>
          <div style={{position: 'absolute', left: 20, top: 14, fontFamily: FONT, fontWeight: 800, fontSize: 28, color: c.c, opacity: head}}>{c.t}</div>
        </div>
      );
    })}
  </>
);
const Check: React.FC<{x: number; y: number; o: number}> = ({x, y, o}) => (
  <div style={{position: 'absolute', left: x + COLW / 2 - 22, top: y + 10, fontFamily: FONT, fontWeight: 800, fontSize: 44, color: W.proved, opacity: o, transform: `scale(${0.6 + 0.4 * o})`}}>✓</div>
);
const CUES = ['r1', 'r2', 'r3', 'r4', 'r5', 'r6', 'r7'];
export const S0506: React.FC = () => {
  const S = useS();
  const flat = S.ease('flat', 30);
  return (
    <>
      <H color={C.blue}>The table</H>
      <MiniComb />
      <Columns flat={flat} />
      {TABLE.map((r, i) => {
        const k = CUES[i];
        if (!S.on(k)) return null;
        const y = ROWY + i * ROWH;
        const o = S.lin(k, 10);
        return (
          <React.Fragment key={r.d}>
            <div style={{position: 'absolute', left: 100, top: y, width: 1720, height: ROWH - 8, borderRadius: 10, background: rgba(C.panel2, 0.6 * o), border: `2px solid ${rgba(C.line, o)}`}} />
            <div style={{position: 'absolute', left: 120, top: y + 18, fontFamily: MONO, fontWeight: 700, fontSize: 26, color: C.text, opacity: o}}>{r.d}</div>
            {r.p ? <Check x={COLS[0].x} y={y} o={S.lin(k, 10, 6)} /> : null}
            {r.g ? <Check x={COLS[1].x} y={y} o={S.lin(k, 10, 10)} /> : null}
            {r.l ? <Check x={COLS[2].x} y={y} o={S.lin(k, 10, 14)} /> : null}
          </React.Fragment>
        );
      })}
      <Note at="r7" d={20} y={950}>the val forms follow their let twins</Note>
    </>
  );
};

// ---------------------------------------------------------------- S0507 Pause: where may it go?
export const S0507: React.FC = () => (
  <>
    <H color={C.amber}>Your turn: where may it go?</H>
    <MiniComb />
    <Columns flat={1} />
    {['function', 'let partial'].map((t, i) => (
      <In key={t} at="q" d={8 + i * 6} x={120} y={ROWY + 40 + i * 140} from="left"><Card t={t} c={i ? C.blue : FLOOR.logic} s={30} /></In>
    ))}
    {[0, 1].map(i => COLS.map(c => <div key={`${i}${c.k}`} style={{position: 'absolute', left: c.x + COLW / 2 - 32, top: ROWY + 34 + i * 140, width: 64, height: 64, borderRadius: 32, border: `3px dashed ${C.line}`, boxSizing: 'border-box'}} />))}
    <Ring x={360} y={790} />
  </>
);

// ---------------------------------------------------------------- S0508 Answer, and the combinations that never appear
const O = {x: 1130, y: 880}, AX = {p: [400, 0], g: [0, -340], l: [230, -160]};
const corner = (p: number, g: number, l: number) => ({x: O.x + p * AX.p[0] + g * AX.g[0] + l * AX.l[0], y: O.y + p * AX.p[1] + g * AX.g[1] + l * AX.l[1]});
const name = (p: number, g: number, l: number) => `${p ? 'P' : ''}${g ? 'G' : ''}${l ? 'L' : ''}`;
export const S0508: React.FC = () => {
  const S = useS();
  const cube = S.sp('cube', 0, {damping: 20});
  const corners: [number, number, number][] = [];
  for (const p of [0, 1]) for (const g of [0, 1]) for (const l of [0, 1]) corners.push([p, g, l]);
  const edges: [number[], number[]][] = [];
  corners.forEach(a => corners.forEach(b => { const d = a.reduce((s, v, i) => s + Math.abs(v - b[i]), 0); if (d === 1 && a < b) edges.push([a, b]); }));
  const miniCols = [{t: 'programs', x: 440}, {t: 'ghost', x: 600}, {t: 'logic', x: 760}];
  const rowsA = [{t: 'function', k: 'fn', v: [0, 1, 1]}, {t: 'let partial', k: 'partial', v: [1, 0, 0]}];
  return (
    <>
      <H color={C.amber}>Answer, and two that never appear</H>
      <MiniComb />
      {miniCols.map(c => <Lb key={c.t} at={0} x={c.x} y={250} s={24} c={C.dim} wt={700}>{c.t}</Lb>)}
      {rowsA.map((r, i) => (
        <React.Fragment key={r.t}>
          <In at={0} x={100} y={300 + i * 90} from="fade"><Card t={r.t} c={i ? C.blue : FLOOR.logic} s={26} /></In>
          {r.v.map((v, k) => v ? <ChipAt key={k} at={r.k} d={8 + k * 6} x={miniCols[k].x + 20} y={300 + i * 90} status="proved" size={28} /> : null)}
        </React.Fragment>
      ))}
      <Svg>
        <g opacity={Math.min(1, cube * 1.4)} transform={`translate(${O.x + 300} ${O.y - 250}) scale(${0.75 + 0.25 * cube}) rotate(${(1 - cube) * -12}) translate(${-(O.x + 300)} ${-(O.y - 250)})`}>
          {edges.map(([a, b], i) => { const A = corner(a[0], a[1], a[2]), B = corner(b[0], b[1], b[2]); return <line key={i} x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={rgba(C.slate, 0.6)} strokeWidth={3} />; })}
          {S.on('rule') ? (() => { const A = corner(0, 0, 1), B = corner(0, 1, 1); return <g opacity={S.lin('rule', 10)}><line x1={A.x - 24} y1={A.y - 10} x2={B.x - 24} y2={B.y + 30} stroke={C.gold} strokeWidth={6} /><polygon points={`${B.x - 24},${B.y + 14} ${B.x - 36},${B.y + 40} ${B.x - 12},${B.y + 40}`} fill={C.gold} /></g>; })() : null}
          {corners.map(([p, g, l]) => {
            const P = corner(p, g, l), nm = name(p, g, l);
            const used = USED.includes(nm), miss = MISSING.includes(nm);
            const lit = used ? S.lin('cube', 10, 16 + USED.indexOf(nm) * 6) : 0;
            const red = nm === 'L' ? S.lin('lo', 10) : nm === 'PL' ? S.lin('pl', 10) : 0;
            const col = used ? W.proved : miss ? W.invalid : C.slate;
            const o = used ? lit : miss ? red : S.lin('cube', 10, 50) * 0.6;
            return (
              <g key={nm || 'none'}>
                <circle cx={P.x} cy={P.y} r={22} fill={o > 0 ? rgba(col, 0.25 + 0.6 * o) : '#141b34'} stroke={o > 0 ? col : C.line} strokeWidth={3} />
                {miss && red > 0 ? <text x={P.x} y={P.y + 9} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={26} fill={C.bg}>✗</text> : null}
                {used && lit > 0 ? <text x={P.x} y={P.y + 9} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={26} fill={C.bg}>✓</text> : null}
                <text x={P.x + (p || nm === 'L' ? 30 : -30)} y={P.y + (g && nm !== 'PG' ? -26 : 44)} textAnchor={p || nm === 'L' ? 'start' : 'end'} fontFamily={MONO} fontWeight={700} fontSize={26} fill={o > 0 ? col : C.dim}>{nm || 'nowhere'}</text>
              </g>
            );
          })}
        </g>
      </Svg>
      <Lb at="rule" d={6} x={1142} y={600} s={26} c={C.gold} wt={800}>logic ⇒ ghost</Lb>
      <Lb at="cube" d={10} x={100} y={520} w={560} s={26} c={C.dim} wt={500}>P programs · G ghost code · L logic</Lb>
      <Lb at="cube" d={50} x={100} y={570} w={560} s={26} c={C.dim} wt={500}>green: the five kinds the table uses</Lb>
      <Lb at="lo" d={6} x={100} y={640} w={560} s={26} c={W.invalid} wt={700}>never: logic only</Lb>
      <Lb at="pl" d={6} x={100} y={690} w={560} s={26} c={W.invalid} wt={700}>never: programs and logic, without ghost</Lb>
      <Lb at="pl" d={20} x={100} y={740} w={560} s={24} c={C.dim} it wt={500}>nowhere: possible, but useless</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S0509 Recursion needs let rec
const SIZE = `let rec size_tree (t: tree) : int =
  variant { t }
  match t with
  | Node _ f -> 1 + size_forest f
  end
with size_forest (f: forest) : int =
  variant { f }
  match f with
  | Empty    -> 0
  | Cons t f -> size_tree t + size_forest f
  end`;
const CHX = 1420, CHY = 330;
export const S0509: React.FC = () => {
  const S = useS();
  const NEST = [
    {x: CHX - 250, y: CHY + 60, w: 530, h: 560},
    {x: CHX - 235, y: CHY + 185, w: 505, h: 430},
    {x: CHX - 220, y: CHY + 250, w: 190, h: 360},
    {x: CHX - 215, y: CHY + 365, w: 180, h: 240},
    {x: CHX - 205, y: CHY + 432, w: 120, h: 165},
    {x: CHX - 125, y: CHY + 548, w: 46, h: 46},
  ];
  const stepN = S.on('variant') ? Math.min(NEST.length, Math.floor((S.f - S.at('variant')) / 14) + 1) : 0;
  const glowOff = S.on('stops') ? S.lin('stops', 12) : 0;
  const ORDER = ['root', 'a', 'c', 'b'];
  const counted = (i: number) => S.on('stops', 14 + i * 12);
  const label: Record<string, React.ReactNode> = {};
  const glow: Record<string, number> = {};
  ORDER.forEach((k, i) => { if (counted(i)) { label[k] = i + 1; glow[k] = 1; } });
  const hl = S.on('variant') ? [2, 7] : S.on('size') ? [4, 10] : S.on('with') ? [6] : [];
  return (
    <>
      <H color={C.blue}>Recursion needs let rec</H>
      <MiniComb />
      <In at="code" x={100} y={250}><Code code={SIZE} size={24} hl={hl} hlColor={C.gold} tag="copied from the source" /></In>
      <Svg>
        <Chandelier hx={CHX} hy={CHY} glow={glow} label={label} show={S.lin('code', 12, 8)} />
        {NEST.slice(0, stepN).map((r, i) => {
          const cur = i === stepN - 1;
          return <rect key={i} x={r.x} y={r.y} width={r.w} height={r.h} rx={i === NEST.length - 1 ? 23 : 26} fill={rgba(C.gold, cur ? 0.1 : 0.03)} stroke={C.gold} strokeWidth={cur ? 5 : 2.5}
            opacity={(cur ? 1 : 0.45) * (1 - glowOff * 0.85)} />;
        })}
      </Svg>
      <Lb at="variant" d={10} out="stops" x={CHX - 230} y={CHY + 640} s={26} c={C.gold} wt={700}>variant: each call on a smaller piece</Lb>
      <Lb at="four" d={20} x={CHX - 230} y={CHY + 640} s={26} c={C.dim} it wt={500}>numbered in the order the calls reach them</Lb>
      <ChipAt at="four" d={4} x={CHX + 110} y={CHY - 90} name="size_tree = 4" status="proved" size={30} />
      <Illus x={CHX - 250} y={CHY - 76} at="code" d={10} />
    </>
  );
};

// ---------------------------------------------------------------- S0601 Every cell lit
const GROUPS: Record<string, string[]> = {
  rec: ['type', 'record', 'abstract'], alg: ['algebraic'], num: ['range', 'float'],
  fun: ['let', 'val', 'letrec', 'ghost', 'partial', 'function', 'predicate', 'lemma'],
};
export const S0601: React.FC = () => {
  const S = useS();
  const grow = S.ease('rec', 30, -20);
  const half = S.lin('fun', 20, 40);
  const st = (c: Cell): CellState => {
    if (c.fam === 'mods') return {l: 0, out: 1};
    const gk = Object.keys(GROUPS).find(k => GROUPS[k].includes(c.k));
    if (gk) {
      const t = S.on(gk) ? clamp01((S.f - S.at(gk)) / 26) : 0;
      return {l: 1, pulse: t > 0 && t < 1 ? t : 0};
    }
    if (HALF.includes(c.k)) return {l: 0.5 * half};
    return {l: LIGHT[c.k] ? 1 : 0};
  };
  return (
    <>
      <Svg>
        <g transform={miniTf(1 - grow)}>
          <CombSvg st={st} labels={grow} famLabels={{types: grow, logic: grow, progs: grow, mods: grow}} />
        </g>
      </Svg>
      {[['rec', 'alg', 'records that change, keep an invariant, or stay private'], ['alg', 'num', 'types built from shapes'], ['num', 'fun', 'numbers that carry their bounds'], ['fun', 'close', 'functions that say where they run, and who may call or mention them']].map(([k, o, t]) => (
        <Lb key={k} at={k} d={4} out={o} x={60} y={260} w={1800} center s={34} c={C.teal} wt={700}>{t}</Lb>
      ))}
      <Lb at="close" d={4} x={60} y={880} w={1800} center s={40} c={C.text} wt={700}>Every declaration is a promise about where things come from and where they may go.</Lb>
      <Lb at="close" d={30} x={60} y={945} w={1800} center s={30} c={W.proved} wt={700}>Why3 holds you to it.</Lb>
      <Note at="fun" d={50} y={830}>half lit: named here, not covered</Note>
    </>
  );
};
