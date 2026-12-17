// Chapters 0–1: the intro (S0) and the two Toolkit cards (A, B).
import React from 'react';
import {paper} from '@remotion/effects/paper';
import {C, FONT, MONO, rgba, useS, interpolate, CL} from '../kit';
import {Fx, Illus} from '../fx';
import {Toolkit, SvgBox, ez, lin, clamp01, lerp, since} from '../motifs';
import {V} from '../values';

// ================================================================ S0001 S0: title and the four-leaf clover (R7)
const LEAF = 'M0,0 C -70,-22 -120,-96 -70,-150 C -36,-184 0,-160 0,-128 C 0,-160 36,-184 70,-150 C 120,-96 70,-22 0,0 Z';
const STEPS = [
  {t: 'Question', rot: -45, at: 'quiet', d: 0},
  {t: '4 s', rot: 45, at: 'quiet', d: 14},
  {t: 'Answer', rot: 135, at: 'work', d: 0},
  {t: 'In plain words', rot: -135, at: 'together', d: 0},
];
export const S0001: React.FC = () => {
  const S = useS();
  const title = 'Pause and Backtrack';
  const n = Math.floor(clamp01((S.f - 4) / 34) * title.length);
  const cx = 960, cy = 700;
  return (
    <>
      <div style={{position: 'absolute', left: 0, width: 1920, top: 200, textAlign: 'center', fontFamily: FONT, fontSize: 124, fontWeight: 900, color: C.text, letterSpacing: -1}}>
        {title.slice(0, n)}<span style={{opacity: 0}}>{title.slice(n)}</span>
      </div>
      <div style={{position: 'absolute', left: 0, width: 1920, top: 356, textAlign: 'center', fontFamily: FONT, fontSize: 38, fontWeight: 600, color: C.dim, opacity: lin(S, 30, 14)}}>Four worked Prolog problems</div>
      <SvgBox>
        {/* the stem */}
        <path d={`M${cx},${cy} C ${cx + 30},${cy + 90} ${cx + 90},${cy + 150} ${cx + 160},${cy + 190}`} stroke={rgba(C.green, 0.8)} strokeWidth={12} fill="none" strokeLinecap="round" opacity={lin(S, 36, 12)} />
        {STEPS.map((st, i) => {
          const p = S.on(st.at, st.d) ? S.sp(st.at, st.d, {damping: 13, stiffness: 110}) : 0;
          if (p <= 0) return null;
          const col = [C.green, '#8cc95e', '#79b851', '#9fd46c'][i];
          return (
            <g key={i} transform={`translate(${cx},${cy}) rotate(${st.rot + (1 - p) * 60}) scale(${1.62 * p})`}>
              <path d={LEAF} fill={rgba(col, 0.9)} stroke={rgba('#0b110d', 0.6)} strokeWidth={3} />
              <path d="M0,-6 L0,-122" stroke={rgba('#0b110d', 0.35)} strokeWidth={3} />
            </g>
          );
        })}
        <circle cx={cx} cy={cy} r={12} fill="#5f8d3c" opacity={lin(S, 36, 12)} />
      </SvgBox>
      {STEPS.map((st, i) => {
        const p = S.on(st.at, st.d) ? ez(S, st.at, 16, st.d + 6) : 0;
        if (p <= 0) return null;
        const a = (st.rot - 90) * Math.PI / 180, r = 140;
        const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
        return (
          <div key={i} style={{position: 'absolute', left: x - 120, top: y - 40, width: 240, height: 80, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', opacity: p}}>
            {i === 1 ? (
              <svg width={44} height={44} style={{marginBottom: 2}}>
                <circle cx={22} cy={22} r={16} fill="none" stroke={rgba('#0b110d', 0.35)} strokeWidth={5} />
                <circle cx={22} cy={22} r={16} fill="none" stroke={C.amber} strokeWidth={5} />
              </svg>
            ) : null}
            <div style={{fontFamily: FONT, fontSize: i === 3 ? 30 : 36, fontWeight: 800, color: '#0e1a10', textAlign: 'center', lineHeight: 1.05, width: i === 3 ? 150 : undefined}}>{st.t}</div>
          </div>
        );
      })}
      <Illus x={1300} y={930} />
    </>
  );
};

// ================================================================ S0101 A: how Prolog answers a query (squirrel and acorns)
// The tree (illustration): trunk up to fork F1; F1's first branch ends in a bare twig, its second leads on to F2 and F3.
const TR = {root: [1450, 880], f1: [1450, 650], twig: [1250, 400], b2: [1610, 500], f3a: [1700, 330], f3b: [1530, 300], f2: [1610, 500]};
type P = number[];
const along = (pts: P[], t: number): P => {
  // position at fraction t along a polyline
  const seg = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  const L = seg.reduce((a, b) => a + b, 0); let d = clamp01(t) * L;
  for (let i = 0; i < seg.length; i++) { if (d <= seg[i] || i === seg.length - 1) { const u = seg[i] ? d / seg[i] : 0; return [lerp(pts[i][0], pts[i + 1][0], clamp01(u)), lerp(pts[i][1], pts[i + 1][1], clamp01(u))]; } d -= seg[i]; }
  return pts[pts.length - 1];
};
const Squirrel: React.FC<{x: number; y: number; s?: number; flip?: boolean}> = ({x, y, s = 1, flip}) => (
  <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`}>
    <path d="M-10,0 C-60,-6 -70,-60 -40,-86 C-20,-104 6,-92 -6,-72 C-20,-60 -34,-40 -10,-20 Z" fill={C.orange} stroke="#5b3a22" strokeWidth={2.5} />
    <ellipse cx={8} cy={-16} rx={22} ry={18} fill="#c47a41" stroke="#5b3a22" strokeWidth={2.5} />
    <circle cx={28} cy={-34} r={13} fill="#c47a41" stroke="#5b3a22" strokeWidth={2.5} />
    <path d="M24,-44 L28,-58 L34,-44 Z" fill="#c47a41" stroke="#5b3a22" strokeWidth={2} />
    <circle cx={33} cy={-36} r={2.6} fill="#1a120b" />
  </g>
);
const Acorn: React.FC<{x: number; y: number; r?: number; glow?: number; o?: number}> = ({x, y, r = 22, glow = 0, o = 1}) => (
  <g transform={`translate(${x},${y})`} opacity={o}>
    {glow > 0 ? <circle r={r * 1.9} fill={rgba(C.gold, 0.25 * glow)} /> : null}
    <ellipse cx={0} cy={r * 0.25} rx={r * 0.78} ry={r} fill={glow > 0 ? '#e7b765' : '#c99a55'} stroke="#5b3a22" strokeWidth={2.5} />
    <path d={`M${-r * 0.95},${-r * 0.3} Q0,${-r * 1.25} ${r * 0.95},${-r * 0.3} Z`} fill="#6b4a2c" stroke="#3e2a18" strokeWidth={2.5} />
    <line x1={0} y1={-r * 0.85} x2={r * 0.2} y2={-r * 1.25} stroke="#3e2a18" strokeWidth={3} strokeLinecap="round" />
  </g>
);
export const S0101: React.FC = () => {
  const S = useS();
  const {root, f1, twig, b2, f3a, f3b} = TR;
  // squirrel path: root → f1 → twig (first branch), back to f1, then the second branch to b2
  const up = ez(S, 'climb', 40), toTwig = ez(S, 'fail', 26), back = ez(S, 'back', 30), next = ez(S, 'next', 34);
  let pos: P = root;
  if (up > 0) pos = along([root, f1, [1350, 520]], up);
  if (toTwig > 0) pos = along([[1350, 520], twig], toTwig);
  if (back > 0) pos = along([twig, [1350, 520], f1], back);
  if (next > 0) pos = along([f1, b2], next);
  const flip = back > 0 && next <= 0;
  // acorns: the goal list
  const left = ez(S, 'left', 12);
  const split = ez(S, 'body', 18) * (1 - ez(S, 'undo', 18));
  const AX = 1300, AY = 960, gap = 78;
  const branch = (a: P, b: P, w = 14, col = '#6b4a2c', o = 1) => <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={col} strokeWidth={w} strokeLinecap="round" opacity={o} />;
  return (
    <>
      <Toolkit label="Toolkit A" title="How Prolog answers a query" w={1000} s={28} rows={[
        {at: 'r1', k: 'A query is a list of goals,', t: <>all of which must hold: <span style={{fontFamily: MONO, color: C.gold, fontSize: '0.9em'}}>?- X = [1,2,3], member(a, X).</span></>},
        {at: 'climb', k: 'Leftmost goal first.', t: <>For it, try the program's clauses <b>from the top</b>. A clause applies if its head <b>unifies</b> with the goal; its body's goals replace the goal, at the front of the list.</>},
        {at: 'r3', k: 'Each use of a clause gets fresh variables,', t: <>written <span style={{fontFamily: MONO, color: C.gold}}>_1</span>, <span style={{fontFamily: MONO, color: C.gold}}>_2</span>, ….</>},
        {at: 'fail', k: 'Backtracking:', t: <>when a goal fails, go back to the most recent choice that still has an untried clause, undo the bindings made since, and try that clause.</>},
        {at: 'r5', k: <span style={{fontFamily: MONO}}>;</span>, t: <>asks for another answer (it backtracks too). <span style={{fontFamily: MONO, color: C.slate}}>false.</span> means there are no more.</>},
      ]} />
      <SvgBox>
        {/* ground */}
        <ellipse cx={1450} cy={895} rx={280} ry={22} fill={rgba(C.soil, 0.9)} />
        {/* trunk and branches */}
        {branch(root, f1, 30, '#5b3d27')}
        {branch(f1, [1350, 520], 18)}{branch([1350, 520], twig, 9, '#7a5a3c')}
        {branch(f1, b2, 18)}{branch(b2, f3a, 11)}{branch(b2, f3b, 11)}
        {branch([1350, 520], [1290, 560], 7, '#7a5a3c')}
        {/* leaves on the live twigs, none on the bare one */}
        {[f3a, f3b, [1290, 560]].map((p, i) => <ellipse key={i} cx={p[0]} cy={p[1] - 6} rx={42} ry={26} fill={rgba(C.green, 0.5)} />)}
        {/* forks marked */}
        {[f1, [1350, 520], b2].map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={9} fill={C.gold} opacity={0.85} />)}
        {S.on('fail') ? <text x={twig[0] - 10} y={twig[1] - 22} fill={C.red} fontFamily={FONT} fontWeight={700} fontSize={26} textAnchor="middle" opacity={lin(S, 'fail', 10, 20)}>bare twig: fail</text> : null}
        {S.on('back') ? <text x={f1[0] + 30} y={f1[1] + 34} fill={C.gold} fontFamily={FONT} fontWeight={700} fontSize={24} opacity={lin(S, 'back', 10, 24)}>last choice</text> : null}
        <Squirrel x={pos[0]} y={pos[1]} s={0.9} flip={flip} />
        {/* the goal list: acorns */}
        <text x={AX - 50} y={AY + 8} fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={22} textAnchor="end">goals</text>
        {split > 0 ? (
          <>
            <Acorn x={AX - 18 * split} y={AY} r={22 - 6 * split} glow={left} />
            <Acorn x={AX + 30 * split} y={AY} r={22 - 6 * split} glow={left} o={split} />
          </>
        ) : <Acorn x={AX} y={AY} glow={left} />}
        <Acorn x={AX + gap + 20 * split} y={AY} />
        <Acorn x={AX + 2 * gap + 20 * split} y={AY} />
      </SvgBox>
      <Illus x={1640} y={940} />
    </>
  );
};

// ================================================================ S0102 B: drawing a search tree (a field guide's key, on paper)
const PG = {x: 1130, y: 170, w: 700, h: 740};
export const S0102: React.FC = () => {
  const S = useS();
  const q = V.trees.w1.q;                                 // Problem 3's query: the key's first entry
  const sub = V.trees.w1.nodes[1].edge;                   // {X → [1,2,3]}
  const node = ez(S, 'node', 14), br = ez(S, 'branch', 18), sb = ez(S, 'subst', 12), leaf = ez(S, 'leaf', 14);
  // pencil: depth first, left to right (left leader, back up, right leader), then the ticks, then false.
  const tr = ez(S, 'dfs', 50), tick = (k: number) => ez(S, 'done', 10, k * 10), fal = ez(S, 'done', 14, 26);
  const E = {x: 350, y: 150}, Lf = {x: 170, y: 380}, Rt = {x: 530, y: 380};
  const pen = tr <= 0 ? null : tr < 0.45 ? [lerp(E.x, Lf.x, tr / 0.45), lerp(E.y + 28, Lf.y, tr / 0.45)] : tr < 0.55 ? [lerp(Lf.x, E.x, (tr - 0.45) / 0.1), lerp(Lf.y, E.y + 28, (tr - 0.45) / 0.1)] : [lerp(E.x, Rt.x, (tr - 0.55) / 0.45), lerp(E.y + 28, Rt.y, (tr - 0.55) / 0.45)];
  const ink = '#2b2418';
  const page = (
    <div style={{position: 'absolute', inset: 0, background: '#e9e2cc', borderRadius: 6}}>
      <div style={{position: 'absolute', left: 40, top: 26, fontFamily: FONT, fontSize: 22, fontWeight: 800, letterSpacing: 3, textTransform: 'uppercase', color: '#6b5a3c'}}>Key · the search tree</div>
      <div style={{position: 'absolute', left: 40, right: 40, top: 62, height: 2, background: '#b9ab86'}} />
      <svg width={PG.w} height={PG.h} style={{position: 'absolute', left: 0, top: 0}}>
        {node > 0 ? <text x={E.x} y={E.y} fill={ink} fontFamily={MONO} fontSize={25} fontWeight={700} textAnchor="middle" opacity={node}>{q}</text> : null}
        {node > 0 ? <text x={E.x} y={E.y - 40} fill="#7b6a4a" fontFamily={FONT} fontSize={20} fontWeight={700} textAnchor="middle" opacity={node}>1. the root: the query</text> : null}
        {br > 0 ? <>
          <line x1={E.x} y1={E.y + 22} x2={lerp(E.x, Lf.x, br)} y2={lerp(E.y + 22, Lf.y - 20, br)} stroke={ink} strokeWidth={3} />
          <line x1={E.x} y1={E.y + 22} x2={lerp(E.x, Rt.x, br)} y2={lerp(E.y + 22, Rt.y - 20, br)} stroke={ink} strokeWidth={3} />
        </> : null}
        {sb > 0 ? <>
          <text x={(E.x + Lf.x) / 2 - 56} y={(E.y + Lf.y) / 2 + 4} fill={ink} fontFamily={FONT} fontSize={26} fontWeight={700} textAnchor="end" opacity={sb}>rule 1</text>
          <text x={(E.x + Lf.x) / 2 - 56} y={(E.y + Lf.y) / 2 + 32} fill="#7b6a4a" fontFamily={FONT} fontSize={19} fontWeight={600} textAnchor="end" opacity={sb}>the clause</text>
          <text x={(E.x + Rt.x) / 2 + 40} y={(E.y + Rt.y) / 2 + 4} fill={ink} fontFamily={MONO} fontSize={24} fontWeight={700} opacity={sb}>{sub}</text>
          <text x={(E.x + Rt.x) / 2 + 40} y={(E.y + Rt.y) / 2 + 32} fill="#7b6a4a" fontFamily={FONT} fontSize={19} fontWeight={600} opacity={sb}>the substitution</text>
        </> : null}
        {/* the key's three kinds of ending */}
        {leaf > 0 ? <g opacity={leaf}>
          <line x1={40} y1={520} x2={PG.w - 40} y2={520} stroke="#b9ab86" strokeWidth={2} />
          <text x={40} y={556} fill="#7b6a4a" fontFamily={FONT} fontSize={20} fontWeight={700}>Endings</text>
          <text x={150} y={620} fill="#3f6b25" fontFamily={MONO} fontSize={34} fontWeight={700} textAnchor="middle">yes</text>
          <rect x={290} y={598} width={110} height={26} rx={5} fill="#8f897a" />
          <text x={345} y={662} fill="#6b6455" fontFamily={FONT} fontSize={22} fontWeight={700} textAnchor="middle">fail</text>
          <text x={540} y={620} fill={ink} fontFamily={MONO} fontSize={38} fontWeight={700} textAnchor="middle">…</text>
          <text x={150} y={662} fill="#7b6a4a" fontFamily={FONT} fontSize={18} textAnchor="middle">nothing left</text>
          <text x={540} y={662} fill="#7b6a4a" fontFamily={FONT} fontSize={18} textAnchor="middle">goes on</text>
        </g> : null}
        {/* the pencil's trace and ticks */}
        {tr > 0 ? <>
          <line x1={E.x} y1={E.y + 28} x2={pen && tr < 0.45 ? pen[0] : Lf.x} y2={pen && tr < 0.45 ? pen[1] : Lf.y} stroke="#b0442f" strokeWidth={4} strokeDasharray="8 7" opacity={0.85} />
          {tr > 0.55 ? <line x1={E.x} y1={E.y + 28} x2={pen![0]} y2={pen![1]} stroke="#b0442f" strokeWidth={4} strokeDasharray="8 7" opacity={0.85} /> : null}
          <text x={Lf.x - 40} y={Lf.y + 34} fill="#b0442f" fontFamily={FONT} fontSize={20} fontWeight={800} opacity={clamp01(tr * 5)}>1st</text>
          {tr > 0.55 ? <text x={Rt.x + 10} y={Rt.y + 34} fill="#b0442f" fontFamily={FONT} fontSize={20} fontWeight={800}>2nd</text> : null}
        </> : null}
        {[Lf, Rt].map((p, k) => tick(k) > 0 ? <path key={k} d={`M${p.x - 14},${p.y + 2} l10,12 l20,-26`} stroke="#3f6b25" strokeWidth={5} fill="none" strokeLinecap="round" strokeDasharray="60" strokeDashoffset={60 * (1 - tick(k))} /> : null)}
        {fal > 0 ? <text x={PG.w - 60} y={PG.h - 34} fill="#b0442f" fontFamily={MONO} fontSize={34} fontWeight={700} textAnchor="end" opacity={fal}>{'false.'.slice(0, Math.ceil(fal * 6))}</text> : null}
        {pen && tr < 1 ? <g transform={`translate(${pen[0]},${pen[1]}) rotate(35)`}><rect x={-6} y={-70} width={12} height={62} fill="#e2b04a" stroke={ink} strokeWidth={2} /><path d="M-6,-8 L0,6 L6,-8 Z" fill="#3b2f20" /></g> : null}
      </svg>
    </div>
  );
  return (
    <>
      <Toolkit label="Toolkit B" title="Drawing a search tree" w={940} s={29} rows={[
        {at: 'node', k: 'Each node holds the whole goal list', t: 'still to prove. The root is the query.'},
        {at: 'branch', k: 'One branch per clause tried', t: <>for the leftmost goal, in clause order, left to right. On the branch: the clause, and the <b>substitution</b>, e.g. <span style={{fontFamily: MONO, color: C.gold, fontSize: '0.9em'}}>{sub}</span>.</>},
        {at: 'leaf', k: 'Leaves:', t: <><span style={{fontFamily: MONO, color: C.green}}>yes</span> (nothing left to prove), a <b>failure</b> (no clause applies), or <span style={{fontFamily: MONO}}>…</span> (the branch goes on).</>},
        {at: 'dfs', k: 'Prolog explores it depth first, left to right.', t: <>Backtracking is moving to the next untried branch. An answer is a <span style={{fontFamily: MONO, color: C.green}}>yes</span> leaf; the answer <span style={{fontFamily: MONO, color: C.slate}}>false.</span> comes only once every branch is finished.</>},
      ]} />
      <div style={{position: 'absolute', left: PG.x, top: PG.y, width: PG.w, height: PG.h, boxShadow: '0 30px 70px rgba(0,0,0,0.55)', borderRadius: 6, transform: `translateX(${(1 - ez(S, 0, 16)) * 60}px)`}}>
        <Fx w={PG.w} h={PG.h} effects={[paper({amount: 0.75, colorFront: '#d9cfb2', colorBack: '#f4eedb', contrast: 0.3, roughness: 0.45, fiber: 0.5, fiberSize: 0.25, crumples: 0.12, folds: 0.2, foldCount: 2, drops: 0.08, seed: 11, scale: 0.7})]}>{page}</Fx>
      </div>
      <Illus x={PG.x + PG.w - 190} y={PG.y + PG.h + 14} />
    </>
  );
};
