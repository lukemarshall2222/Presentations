// A shared environment, part one: an env card handed down a tree; the briefing chart (contour lines); bind by following the types.
import React from 'react';
import {contourLines} from '@remotion/effects/contour-lines';
import {C, FONT, MONO, H, Svg, useS, rgba, interpolate, CL} from '../kit';
import {LeanCard, leanGeom, paintLean, fixW} from '../lean';
import {Fx, Illus, Lab, Badge} from '../motifs';
import {TreeNode, TreeEdge, TNode, Chip, SheetPaper, TaskOverlay, lerp, smooth, cl01, mix} from '../world';
import {READER_RULES, READER, READ, R_PURE, R_BIND, HOLE1, HOLE2_BODY, HOLE3_BODY, HOLE4_BODY, MSG_HEAD, MSG1, MSG2, MSG3_A, MSG3_R, MSG4_R, BIND_PRIME, MAX_EXPR} from '../code';

/** Typed text: the first n characters of t, n growing one per frame from k (+d). */
const useTyped = () => {
  const S = useS();
  return (t: string, k: string, d = 0, per = 1) => (S.on(k, d) ? t.slice(0, Math.floor((S.f - S.at(k, d)) / per) + 1) : '');
};

// ------------------------------------------------------------------ S0401 Operators by name
// max (5 + 4) (3 * 2), with a grey socket on top of each node waiting for an environment.
export const TREE: TNode[] = [
  {id: 'max', x: 470, y: 400, t: 'max', kind: 'op'},
  {id: 'p', x: 270, y: 600, t: '+', kind: 'op'}, {id: 't', x: 670, y: 600, t: '*', kind: 'op'},
  {id: '5', x: 170, y: 800, t: '5', kind: 'num'}, {id: '4', x: 370, y: 800, t: '4', kind: 'num'},
  {id: '3', x: 570, y: 800, t: '3', kind: 'num'}, {id: '2', x: 770, y: 800, t: '2', kind: 'num'},
];
export const TREE_E = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]];
const nr = (n: TNode) => (n.kind === 'op' ? 46 : 34);
const sock = (n: TNode): [number, number] => [n.x, n.y - nr(n) - 22];
const EnvTag: React.FC<{x: number; y: number; o?: number; s?: number}> = ({x, y, o = 1, s = 1}) => (
  <div style={{position: 'absolute', left: x - 36 * s, top: y - 16 * s, width: 72 * s, height: 32 * s, opacity: o, borderRadius: 8, background: '#3a3f4b', border: `2px solid ${C.slate}`,
    boxShadow: '0 6px 14px rgba(0,0,0,0.45)', fontFamily: MONO, fontSize: 22 * s, fontWeight: 700, color: C.text, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>env</div>
);
export const S0401: React.FC = () => {
  const S = useS();
  const ENV: [number, number] = [720, 250];
  // the hand-offs: card -> root, root -> children, children -> leaves
  const legs: {a: [number, number]; b: [number, number]; d: number}[] = [{a: [ENV[0], ENV[1] + 50], b: sock(TREE[0]), d: 0}];
  TREE_E.forEach(([i, j]) => legs.push({a: sock(TREE[i]), b: sock(TREE[j]), d: i === 0 ? 16 : 32}));
  const fade = S.on('monad') ? 1 - S.ease('monad', 16) : 1;
  const ring = (n: TNode) => {
    if (S.on('custom') && n.id === 'max') return C.gold;
    if (S.on('op') && !S.on('custom') && (n.id === 'p' || n.id === 't')) return C.gold;
    if (S.on('const') && !S.on('op') && n.kind === 'num') return C.gold;
    if (S.on('rem') && !S.on('env') && n.id === 'max') return C.gold;
    return undefined;
  };
  const flash = S.on('every') ? interpolate(S.f, [S.at('every'), S.at('every', 6), S.at('every', 30)], [0, 1, 0], CL) : 0;
  const R = READER_RULES.split('\n');
  return (<>
    <H color={C.gold}>Operators by name</H>
    <Svg style={{opacity: S.ease('names', 14)}}>
      {TREE_E.map(([i, j]) => <TreeEdge key={i + '' + j} a={TREE[i]} b={TREE[j]} r={nr(TREE[j]) + 4} />)}
      {TREE.map(n => { const [sx, sy] = sock(n); return (
        <g key={n.id}>
          <rect x={sx - 28} y={sy - 9} width={56} height={18} rx={6} fill="#262a33" stroke={mix(C.slate, C.gold, flash)} strokeWidth={2.5} />
          <rect x={sx - 18} y={sy - 3} width={36} height={6} rx={3} fill="#0c0d10" />
          <TreeNode n={n} r={nr(n)} ring={ring(n)} />
        </g>); })}
    </Svg>
    <Lab x={130} y={900} s={30} c={C.text} mono o={S.ease('names', 14)}>{MAX_EXPR}</Lab>
    <Illus x={500} y={906} t="for example" o={S.ease('names', 14)} />
    {/* the environment: a grey card naming two operators */}
    {S.on('env') ? <div style={{position: 'absolute', left: ENV[0] - 110, top: ENV[1] - 56, width: 220, opacity: S.ease('env', 12), transform: `translateY(${(1 - S.sp('env')) * 20}px)`,
      borderRadius: 12, background: '#2e333d', border: `2.5px solid ${C.slate}`, padding: '8px 16px 10px', boxSizing: 'border-box', boxShadow: '0 10px 24px rgba(0,0,0,0.5)'}}>
      <div style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.text}}>env</div>
      <div style={{fontFamily: MONO, fontSize: 22, color: C.dim, lineHeight: 1.4}}>"max" ↦ max<br />"mod" ↦ mod</div>
    </div> : null}
    {/* passed down at each call: copies travel down every branch, by hand-off lines */}
    {S.on('passed') && fade > 0 ? <>
      <Svg style={{opacity: fade}}>{legs.map((L, i) => {
        const p = S.ease('passed', 14, L.d);
        if (p <= 0) return null;
        return <line key={i} x1={L.a[0]} y1={L.a[1]} x2={lerp(L.a[0], L.b[0], p)} y2={lerp(L.a[1], L.b[1], p)} stroke={C.slate} strokeWidth={3} strokeDasharray="8 8" />;
      })}</Svg>
      {legs.map((L, i) => {
        const p = S.ease('passed', 14, L.d);
        if (p <= 0) return null;
        return <EnvTag key={i} x={lerp(L.a[0], L.b[0], p)} y={lerp(L.a[1], L.b[1], p) - 26} o={fade} s={0.8} />;
      })}
    </> : null}
    <div style={{position: 'absolute', left: 940, top: 300, opacity: S.ease('monad', 12)}}><Badge t="the reader monad" s={30} /></div>
    <LeanCard x={940} y={400} s={27} w={890} plain lines={R.map((t, i) => ({t, at: i === 0 ? 'const' : i === 1 ? 'op' : 'custom'}))} at="const" />
    <Illus x={940} y={612} t="illustration" o={S.ease('custom', 12)} />
  </>);
};

// ------------------------------------------------------------------ S0402 Reader
const SH = {x: 1070, y: 330, w: 700, h: 470};
export const S0402: React.FC = () => {
  const S = useS();
  const CODE = [READER, '', READ, '', R_PURE];
  const w = Math.max(...CODE.map(l => l.length)) * 26 * 0.6 + 56;
  const lift = S.on('read') ? smooth(S.lin('read', 20)) : 0;
  // the swap: the sheet turns over (scaleX 1 -> 0 -> 1) and comes back as a different one
  const sw = S.on('whatever') ? S.lin('whatever', 24) : 0;
  const alt = sw >= 0.5;
  const sx = Math.abs(Math.cos(sw * Math.PI));
  const chart = S.ease('reader', 16, 6);
  return (<>
    <H color={C.gold}>Reader</H>
    <LeanCard x={90} y={236} s={26} w={w} at="reader"
      lines={[{t: CODE[0]}, {t: '', at: 'read'}, {t: CODE[2], at: 'read'}, {t: '', at: 'pure'}, {t: CODE[4], at: 'pure'}]}
      hl={[{at: 'read', a: 3, b: 3, c: C.teal, until: 'pure'}, {at: 'pure', a: 5, b: 5}]} />
    {S.on('greek') ? <>
      <Lab x={110} y={520} s={110} c={C.teal} mono o={S.ease('greek', 12)}>ρ</Lab>
      <Lab x={210} y={560} s={34} c={C.text} o={S.ease('greek', 12, 4)}>rho: the environment</Lab>
    </> : null}
    {/* the pile of briefing sheets, the same for every pilot */}
    <div style={{position: 'absolute', left: SH.x, top: SH.y, opacity: chart}}>
      {[3, 2, 1].map(k => <div key={k} style={{position: 'absolute', left: k * 12, top: k * 10}}><SheetPaper w={SH.w} h={SH.h} tint={mix('#efe7d2', '#c9bfa6', k * 0.12)} /></div>)}
      <div style={{position: 'absolute', left: 0, top: 0, width: SH.w, height: SH.h, transformOrigin: '50% 50%',
        transform: `translate(${-50 * lift}px, ${-70 * lift}px) rotate(${-2.5 * lift}deg) scale(${(1 + 0.04 * lift) * 1}, ${1 + 0.04 * lift}) scaleX(${sx})`,
        filter: lift > 0 ? `drop-shadow(0 ${30 * lift}px ${30 * lift}px rgba(0,0,0,0.55))` : undefined}}>
        <Fx w={SH.w} h={SH.h} effects={[contourLines({lineColor: '#7a5a2e', lineWidth: 1.7, spacing: 24, scale: 280, complexity: 0.55, smoothness: 0.6, seed: alt ? 41 : 17, opacity: 0.7, maskToSourceAlpha: true})]}>
          <SheetPaper w={SH.w} h={SH.h} tint={alt ? '#e3ead6' : '#efe7d2'} />
        </Fx>
        {/* the task, printed on its own layer over the hills */}
        <TaskOverlay w={SH.w} h={SH.h} alt={alt} />
        <div style={{position: 'absolute', left: 22, top: 16, fontFamily: FONT, fontSize: 24, fontWeight: 800, letterSpacing: 2, color: '#5a4a32'}}>{alt ? 'TASK · OTHER DAY' : 'TASK · TODAY'}</div>
      </div>
    </div>
    {S.on('read') ? <Lab x={SH.x - 40} y={SH.y - 140} s={34} c={C.teal} mono o={S.ease('read', 12, 10)}>read</Lab> : null}
    {S.on('read') ? <Lab x={SH.x + 70} y={SH.y - 132} s={26} c={C.dim} o={S.ease('read', 12, 14)}>the whole sheet</Lab> : null}
    {/* pure x: the same answer whatever the sheet */}
    {S.on('pure') ? <>
      <Chip x={900} y={560} t="x" s={44} glow={0.4} o={S.ease('pure', 12)} sc={0.8 + 0.2 * S.sp('pure')} />
      <Lab x={845} y={612} s={24} c={C.gold} o={S.ease('pure', 12, 6)}>the answer</Lab>
    </> : null}
    <Illus x={SH.x + SH.w - 160} y={SH.y + SH.h + 46} t="illustration" o={chart} />
  </>);
};

// ------------------------------------------------------------------ the message box (Lean's reply to a hole)
type Row = {t: string; c?: string; h?: number; o?: number; bg?: number; ul?: number};
const MsgBox: React.FC<{x: number; y: number; w: number; s?: number; rows: Row[]; o?: number; title?: string; c?: string}> = ({x, y, w, s = 24, rows, o = 1, title = 'Lean says', c = C.red}) => {
  const lh = s * 1.45;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, boxSizing: 'border-box', borderRadius: 14, background: rgba(c, 0.07), border: `2.5px solid ${rgba(c, 0.85)}`, padding: `${s * 0.4}px ${s * 0.7}px ${s * 0.5}px`}}>
      <div style={{fontFamily: FONT, fontSize: Math.max(22, s * 0.8), fontWeight: 800, color: c, marginBottom: s * 0.2}}>{title}</div>
      {rows.map((r, i) => {
        const h = r.h ?? 1;
        if (h <= 0.01) return null;
        return (
          <div key={i} style={{position: 'relative', height: lh * h, overflow: 'hidden', opacity: (r.o ?? 1) * Math.min(1, h * 1.4)}}>
            {r.bg ? <div style={{position: 'absolute', left: -8, right: -8, top: 2, bottom: 2, borderRadius: 6, background: rgba(C.teal, 0.22 * r.bg), borderLeft: `4px solid ${rgba(C.teal, r.bg)}`}} /> : null}
            <div style={{position: 'relative', fontFamily: MONO, fontSize: s, lineHeight: `${lh}px`, whiteSpace: 'pre', color: r.c || C.text}}>{fixW(r.t, i)}</div>
            {r.ul ? <div style={{position: 'absolute', left: 0, top: lh * 0.86, width: `${r.t.length * s * 0.6 * r.ul}px`, height: 3.5, borderRadius: 2, background: C.gold}} /> : null}
          </div>
        );
      })}
    </div>
  );
};

// ------------------------------------------------------------------ S0403 Follow the types
export const S0403: React.FC = () => {
  const S = useS();
  const typed = useTyped();
  const F = R_BIND.split('\n').slice(0, 3), U = HOLE1.split('\n');
  const fw = Math.max(...F.map(l => l.length)) * 26 * 0.6 + 56, uw = Math.max(...U.map(l => l.length)) * 26 * 0.6 + 56;
  const FY = 236, UY = 430;
  const gu = leanGeom(90, UY, 26);
  // segments of the two types, underlined in turn
  const seg = (line: string, s: string) => { const a = line.indexOf(s); return {a, b: a + s.length}; };
  const f2 = seg(F[1], '(result : Reader ρ α)'), f3a = seg(F[2], '(next : α → Reader ρ β)'), f3b = seg(F[2], ': Reader ρ β');
  const u1 = seg(U[1], '(result : ρ → α)'), u2 = seg(U[1], '(next : α → ρ → β)'), u3 = seg(U[1], ': ρ → β');
  const body = S.on('fun') ? '  ' + typed('fun env => ', 'fun', 0, 1) + '_' : U[2];
  const us = body.lastIndexOf('_');
  const blink = S.on('under') ? (S.f < S.at('under', 36) ? 0.35 + 0.35 * Math.cos((S.f - S.at('under')) * 0.45) : 0.35) : 0;
  const M1 = MSG1.split('\n'), M2 = MSG2.split('\n');
  const grow = S.on('fun') ? S.ease('fun', 14, 8) : 0;
  const goalSwap = S.on('fun') ? S.ease('fun', 10, 14) : 0;
  const wants = S.on('wants') ? S.ease('wants', 10) : 0;
  const rows: Row[] = [
    {t: MSG_HEAD, c: C.red},
    {t: M1[0], c: C.dim}, {t: M1[1]}, {t: M1[2]}, {t: M1[3]},
    {t: M2[4], h: grow, ul: S.on('now') ? S.ease('now', 12) : 0},
    {t: goalSwap < 0.5 ? M1[4] : M2[5], c: C.teal, bg: wants, o: goalSwap < 0.5 ? 1 - goalSwap * 2 : goalSwap * 2 - 1, ul: S.on('now') ? S.ease('now', 12, 8) : 0},
  ];
  return (<>
    <H color={C.gold}>Follow the types</H>
    <LeanCard x={90} y={FY} s={26} w={fw} lines={F} at="trick"
      marks={[{at: 'unfold', line: 2, ...f2, c: C.teal, out: 'alpha'}, {at: 'alpha', line: 3, ...f3a, c: C.teal, out: 'gives'}, {at: 'gives', line: 3, ...f3b, c: C.teal, out: 'help'}]} />
    <LeanCard x={90} y={UY} s={26} w={uw} lines={[{t: U[0]}, {t: U[1]}, {t: body, at: 'under'}]} at="unfold"
      marks={[{at: 'unfold', line: 2, ...u1, c: C.teal, out: 'alpha'}, {at: 'alpha', line: 2, ...u2, c: C.teal, out: 'gives'}, {at: 'gives', line: 2, ...u3, c: C.teal, out: 'help'}]} />
    {S.on('unfold') ? <Lab x={90 + fw + 30} y={FY + 60} s={26} c={C.teal} o={S.ease('unfold', 12, 6)}>Reader ρ α  =  ρ → α</Lab> : null}
    {blink > 0 ? <div style={{position: 'absolute', left: gu.col(us) - 3, top: gu.line(3) + 4, width: gu.cw + 6, height: gu.lh - 8, borderRadius: 4, background: rgba(C.gold, blink), border: `2px solid ${rgba(C.gold, 0.8)}`}} /> : null}
    {S.on('scope') ? <MsgBox x={980} y={UY} w={800} s={24} rows={rows} o={S.ease('scope', 12)} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0404 Fill the holes
const GoalTag: React.FC<{x: number; y: number; t: string; o?: number; top: number; hx: number}> = ({x, y, t, o = 1, top, hx}) => (
  <>
    <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: o}} width={1} height={1}><line x1={hx} y1={top} x2={x} y2={y - 2} stroke={rgba(C.teal, 0.8)} strokeWidth={2.5} /></svg>
    <div style={{position: 'absolute', left: x - 44, top: y, width: 88, opacity: o, textAlign: 'center', borderRadius: 10, background: rgba(C.teal, 0.14), border: `2.5px solid ${rgba(C.teal, 0.85)}`,
      fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.teal, lineHeight: '42px'}}>{t}</div>
  </>
);
export const S0404: React.FC = () => {
  const S = useS();
  const typed = useTyped();
  const U = HOLE1.split('\n');
  const BX = 90, BY = 340, s = 30;
  const g = leanGeom(BX, BY, s);
  const w = Math.max(...U.map(l => l.length)) * s * 0.6 + 60;
  // the body, step by step
  const H2 = HOLE2_BODY, H3 = HOLE3_BODY, H4 = HOLE4_BODY, H5 = BIND_PRIME.split('\n')[2];
  const pre = '  fun env => ';
  let body = H2;
  if (S.on('two')) body = pre + typed('next _ _', 'two', 0, 2);
  if (S.on('res')) { const m = typed('(result _)', 'res', 0, 2); body = pre + 'next ' + (m.length ? m : '') + ' _'; if (!m.length) body = H3; }
  const landed = S.on('envr', 22);
  if (landed) body = H5;
  const folded = S.on('fold') ? S.ease('fold', 16) : 0;
  // hole columns (0-based) and the goal tags
  const hcols = S.on('res') ? [H4.indexOf('_'), H4.lastIndexOf('_')] : [H3.indexOf('_'), H3.lastIndexOf('_')];
  const tagY = g.line(3) + g.lh + 60, tagTop = g.line(3) + g.lh * 0.92;
  const resP = S.on('res') ? S.ease('res', 14, 16) : 0;
  const tagO = S.on('says') ? S.ease('says', 12) * (landed ? 1 - S.ease('envr', 10, 22) : 1) : 0;
  const t1 = resP > 0.5 ? MSG4_R : MSG3_A;
  const both = S.on('both') ? interpolate(S.f, [S.at('both'), S.at('both', 8), S.at('both', 28)], [1, 1.12, 1], CL) : 1;
  // the context, with env : ρ in it
  const CX = 1080, CY = 340, cs = 28, clh = cs * 1.45;
  const ctx = MSG2.split('\n').slice(1, 5);
  const envRow: [number, number] = [CX + 22 + 2.5 * cs * 0.6, CY + 18 + 30 + 3.5 * clh];
  const fly = (k: number) => {
    const p = S.on('envr', 4 + k * 6) ? smooth(S.lin('envr', 16, 4 + k * 6)) : 0;
    const col = k === 0 ? H4.indexOf('_') : H4.lastIndexOf('_');
    const tx = g.col(col) + s * 0.3, ty = g.mid(3);
    return {p, x: lerp(envRow[0], tx + s * 0.6, p), y: lerp(envRow[1], ty, p) + Math.sin(p * Math.PI) * 150};
  };
  const ctxO = S.on('only') ? S.ease('only', 12) * (1 - folded) : 0;
  const nextHl = S.on('only') && !S.on('two', 10);
  const RB = R_BIND.split('\n');
  const rw = Math.max(...RB.map(l => l.length)) * s * 0.6 + 60;
  const e1 = H5.indexOf('env)'), e2 = H5.lastIndexOf('env');
  return (<>
    <H color={C.gold}>Fill the holes</H>
    <div style={{opacity: 1 - folded}}>
      <LeanCard x={BX} y={BY} s={s} w={w} lines={[U[0], U[1], body]}
        hl={[{at: 'so', a: 3, b: 3, until: 'fold'}]}
        marks={landed && !S.on('so') ? [{at: S.at('envr', 22), line: 3, a: e1, b: e1 + 3, c: C.gold}, {at: S.at('envr', 22), line: 3, a: e2, b: e2 + 3, c: C.gold}] : []} />
    </div>
    {folded > 0 ? <div style={{opacity: folded}}><LeanCard x={BX} y={BY} s={s} w={rw} lines={RB} hl={[{at: 'fold', a: 2, b: 3, c: C.teal}]} /></div> : null}
    {tagO > 0 ? hcols.map((c, i) => <div key={i} style={{transform: `scale(${both})`, transformOrigin: `${g.col(c) + s * 0.3 + (i === 0 ? -70 : 70)}px ${tagY + 20}px`}}>
      <GoalTag x={g.col(c) + s * 0.3 + (i === 0 ? -70 : 70)} hx={g.col(c) + s * 0.3} y={tagY} top={tagTop} t={i === 0 ? t1 : MSG3_R} o={tagO} />
    </div>) : null}
    {ctxO > 0 ? <div style={{position: 'absolute', left: CX, top: CY, width: 560, opacity: ctxO, boxSizing: 'border-box', borderRadius: 14, background: rgba(C.red, 0.06), border: `2.5px solid ${rgba(C.red, 0.7)}`, padding: '12px 22px 14px'}}>
      <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 800, color: C.red, height: 30}}>context</div>
      {ctx.map((t, i) => <div key={i} style={{fontFamily: MONO, fontSize: cs, lineHeight: `${clh}px`, whiteSpace: 'pre', color: C.text, background: i === 2 && nextHl ? rgba(C.gold, 0.16) : i === 3 && S.on('envr') && !S.on('so') ? rgba(C.gold, 0.16) : undefined, borderRadius: 6}}>{paintLean(t, i)}</div>)}
    </div> : null}
    {ctxO > 0 ? <Illus x={CX} y={CY + 236} t="output trimmed" o={ctxO} /> : null}
    {S.on('envr', 4) && !S.on('envr', 30) ? [0, 1].map(k => { const F = fly(k); return F.p > 0 && F.p < 1 ? <Chip key={k} x={F.x} y={F.y} t="env" s={26} c={C.teal} /> : null; }) : null}
  </>);
};
