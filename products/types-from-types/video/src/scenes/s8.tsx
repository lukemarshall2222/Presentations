// Scenes for section 8: Shortened derivations
import React from 'react';
import {curves} from '@remotion/effects/curves';
import {C, M, H, In, rgba, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {Ex, Badge, Cap, Layer, Flags, FRow, Pill, RULE_COL, lerp, clamp01, exW, txt, CW} from '../motifs';

// ---------------------------------------------------------------- F24 Most of it is bookkeeping
type RN = {id: string; x: number; y: number; p?: string; r: string; t: string};
const ROOTS: RN[] = [
  {id: '6', x: 720, y: 560, p: '8', r: 'weak', t: 'α : ∗, β : ∗ ⊢ α : ∗'},
  {id: '7', x: 1200, y: 560, p: '8', r: 'var', t: 'α : ∗, β : ∗ ⊢ β : ∗'},
  {id: '2', x: 560, y: 700, p: '6', r: 'var', t: 'α : ∗ ⊢ α : ∗'},
  {id: '5a', x: 880, y: 700, p: '6', r: 'weak', t: 'α : ∗ ⊢ ∗ : □'},
  {id: '5b', x: 1200, y: 700, p: '7', r: 'weak', t: 'α : ∗ ⊢ ∗ : □'},
  {id: '1a', x: 560, y: 850, p: '2', r: 'sort', t: '∅ ⊢ ∗ : □'},
  {id: '1b', x: 800, y: 850, p: '5a', r: 'sort', t: '∅ ⊢ ∗ : □'},
  {id: '1c', x: 960, y: 850, p: '5a', r: 'sort', t: '∅ ⊢ ∗ : □'},
  {id: '1d', x: 1120, y: 850, p: '5b', r: 'sort', t: '∅ ⊢ ∗ : □'},
  {id: '1e', x: 1280, y: 850, p: '5b', r: 'sort', t: '∅ ⊢ ∗ : □'},
];
const CHIP_AT: Record<string, string> = {sort: '13.76s', var: '14.68s', weak: '15.2s', form: '16.76s'};
export const F24: React.FC = () => {
  const S = useS();
  const GY = 430, PX = 960;
  const grow = S.ease('3.8s', 40);
  const pale = S.lin('10s', 14);
  const pos = (id: string) => (id === '8' ? {x: PX, y: GY} : ROOTS.find(r => r.id === id)!);
  return (
    <>
      <H color={M.ty}>Most of it is bookkeeping</H>
      {/* the plant (8) above the ground */}
      <Layer o={S.lin('2.08s', 12)}>
        <line x1={160} y1={GY} x2={1760} y2={GY} stroke="#6b5a45" strokeWidth={5} />
        <rect x={160} y={GY} width={1600} height={540} fill={rgba('#2a2723', 0.55)} />
        <path d={`M${PX},${GY} q-6,-60 0,-110`} stroke={M.ok} strokeWidth={5} fill="none" />
        <path d={`M${PX},${GY - 50} q-40,-10 -46,-40 q36,2 46,30`} fill={rgba(M.ok, 0.8)} />
        <path d={`M${PX},${GY - 80} q40,-10 46,-40 q-36,2 -46,30`} fill={rgba(M.ok, 0.8)} />
      </Layer>
      <In at="2.08s" x={PX - 200} y={GY - 186} w={400}><div style={{display: 'flex', justifyContent: 'center', gap: 10, alignItems: 'center'}}><Ex t="(8)" s={24} c={C.dim} /><Badge t="α → β : ∗" s={32} c={M.ok} /></div></In>
      {/* roots: the full tree, growing downward */}
      <Layer>
        {ROOTS.map((r, i) => {
          const q = clamp01(grow * 3 - (r.y - 560) / 150);
          if (q <= 0) return null;
          const pp = pos(r.p!);
          const col = interpolateRoot(pale, S.on(CHIP_AT[r.r] || '99s') ? RULE_COL[r.r] : null);
          return <path key={i} d={`M${pp.x},${pp.y + 4} Q${(pp.x + r.x) / 2 + 20},${(pp.y + r.y) / 2} ${lerp(pp.x, r.x, q)},${lerp(pp.y, r.y - 20, q)}`} fill="none" stroke={col} strokeWidth={5} strokeLinecap="round" />;
        })}
      </Layer>
      {ROOTS.map((r, i) => {
        const q = clamp01(grow * 3 - (r.y - 560) / 150 - 0.6);
        if (q <= 0) return null;
        const lab = r.id.replace(/[a-e]$/, '');
        const show = S.on('7.52s');
        const rc = S.on(CHIP_AT[r.r] || '99s') ? RULE_COL[r.r] : null;
        return (
          <div key={i} style={{position: 'absolute', left: r.x - 40, top: r.y - 20, width: 80, textAlign: 'center', opacity: q, padding: '2px 0', borderRadius: 10, background: C.panel, border: `2.5px solid ${rc || rgba(C.text, lerp(0.7, 0.35, pale))}`}}>
            <Ex t={show ? `(${lab})` : '·'} s={24} c={rc || (pale > 0 ? rgba(C.text, lerp(1, 0.5, pale)) : C.text)} />
          </div>
        );
      })}
      <Cap x={1340} y={560} at="7.52s" s={26}>five other judgements</Cap>
      <Cap x={1340} y={600} at="10s" s={26} c={C.dim}>every one obvious</Cap>
      {/* what kind of root each is */}
      <div style={{position: 'absolute', left: 1460, top: 660, display: 'flex', flexDirection: 'column', gap: 12}}>
        {[{r: 'sort', at: '13.76s'}, {r: 'var', at: '14.68s'}, {r: 'weak', at: '15.2s'}, {r: 'form', at: '16.76s'}, {r: 'abst', at: '18s', t: '(abst), second premiss'}].map((c, i) => S.on(c.at) ? (
          <div key={i} style={{opacity: S.lin(c.at, 10)}}><Pill t={c.t || `(${c.r})`} c={RULE_COL[c.r]} s={24} mono /></div>
        ) : null)}
      </div>
      <In at="16.76s" x={PX + 70} y={GY - 90}><Pill t="(form)" c={M.ty} s={22} mono /></In>
      <Cap x={180} y={GY + 14} at="22.24s" s={28} c={C.text} wt={700}>below here: checks that something is well formed</Cap>
    </>
  );
};
const interpolateRoot = (pale: number, rc: string | null) => rc ? rc : pale > 0 ? rgba('#c8b79a', lerp(0.9, 0.45, pale)) : '#c8b79a';

// ---------------------------------------------------------------- F25 Skip the obvious
const MID = '#5c6068';
export const F25: React.FC = () => {
  const S = useS();
  const crush = S.ease('short', 75);
  const fxOn = S.on('short') && crush < 1;
  const ghost = S.on('19.28s') ? 0.22 * S.lin('19.28s', 16) : 0;
  const fillAt = (j: number) => S.at('26.24s') + j * 8;
  const restored = (j: number) => S.f >= fillAt(j) ? clamp01((S.f - fillAt(j)) / 8) : 0;
  const glowK = (k: string) => S.on(k) ? Math.sin(clamp01(S.lin(k, 24)) * Math.PI) : 0;
  const routineO = (j: number) => {
    if (!S.on('short')) return 1;
    if (fxOn) return 1; // the curve does the sinking
    return Math.max(ghost, restored(j));
  };
  const interesting = (k: string) => S.on(k) ? 1 : 0;
  const shortCite = S.on('17.12s');
  const rows = (useMid: boolean): FRow[] => [
    {f: true, t: 'β : ∗', d: 0},
    {n: '10', t: '∗ : □', r: 'weak', d: 1, c: useMid ? MID : undefined, o: routineO(0), rc: useMid ? MID : undefined},
    {f: true, t: 'α : ∗', d: 1},
    {n: '11', t: 'α : ∗', r: 'var', d: 2, c: useMid ? MID : undefined, o: routineO(1), rc: useMid ? MID : undefined},
    {n: '12', t: 'α → α : ∗', r: 'form', d: 2, glow: glowK('8.4s') + glowK('28.8s')},
    {n: '13', t: '∗ → ∗ : □', r: 'form', d: 2, c: useMid ? MID : undefined, o: routineO(2), rc: useMid ? MID : undefined},
    {n: '14', t: 'λα : ∗. α → α : ∗ → ∗', r: shortCite ? 'abst on (12)' : 'abst on (12), (13)', d: 1, glow: glowK('10.64s') + glowK('28.8s')},
    {n: '15', t: 'β : ∗', r: 'var', d: 1, c: useMid ? MID : undefined, o: routineO(3), rc: useMid ? MID : undefined},
    {n: '16', t: '(λα : ∗. α → α) β : ∗', r: 'appl on (14), (15)', d: 1, glow: glowK('13.48s') + glowK('28.8s')},
  ];
  void interesting;
  const DX = 80, DY = 250, DW = 1100, DH = 520;
  const deriv = (useMid: boolean) => <Flags x={20} y={20} rows={rows(useMid)} s={28} lh={54} rx={600} />;
  return (
    <>
      <H color={M.ty}>Skip the obvious</H>
      <div style={{opacity: S.lin('2.28s', 12)}}>
        {fxOn ? (
          <Fx x={DX} y={DY} w={DW} h={DH} effects={[curves({points: [[0, 0], [0.12, 0.1], [0.45, 0.1], [0.58, 0.45], [0.66, 0.66], [1, 1]], interpolation: 'linear', amount: crush})]}>
            <div style={{position: 'absolute', inset: 0, background: C.bg, borderRadius: 16}} />
            {deriv(true)}
          </Fx>
        ) : (
          <div style={{position: 'absolute', left: DX, top: DY, width: DW, height: DH}}><div style={{position: 'absolute', inset: 0, background: C.bg, borderRadius: 16}} />{deriv(S.on('short'))}</div>
        )}
      </div>
      <Cap x={DX} y={DY + DH + 10} at="7.2s" s={28} c={C.text} wt={700}>two flags and three lines</Cap>
      <Cap x={DX + 460} y={DY + DH + 10} at="19.28s" s={26} c={C.dim}>less precise</Cap>
      {/* long boring stretches, and a slip */}
      {S.on('22.56s') ? (
        <div style={{position: 'absolute', left: 1280, top: 640, width: 520, opacity: S.lin('22.56s', 12)}}>
          <svg width={520} height={200}>
            {Array.from({length: 6}).map((_, i) => <path key={i} d={`M10,${20 + i * 30} q60,-8 120,0 t120,0 t120,0 t${80 + (i % 3) * 30},0`} fill="none" stroke={rgba(C.text, 0.45)} strokeWidth={3} />)}
            <path d="M330,98 l28,28 M358,98 l-28,28" stroke={M.bad} strokeWidth={5} opacity={S.lin('22.56s', 8, 10)} />
          </svg>
        </div>
      ) : null}
      <Illus x={1280} y={850} t="illustration" at="22.56s" />
      <In at="26.24s" x={1300} y={330} w={420}>
        <div style={{padding: '18px 24px', borderRadius: 14, border: `2.5px solid ${C.slate}`, background: rgba(C.slate, 0.1), display: 'flex', alignItems: 'center', gap: 18}}>
          <svg width={70} height={56}><rect x={4} y={4} width={62} height={38} rx={6} fill="none" stroke={C.slate} strokeWidth={3} /><rect x={22} y={44} width={26} height={8} fill={C.slate} /></svg>
          <span style={txt(30, 700, C.text)}>a computer</span>
          {S.on('30.88s') ? <span style={{...txt(40, 800, M.ok), opacity: S.lin('30.88s', 8)}}>✓</span> : null}
        </div>
      </In>
      {S.on('26.24s') ? <Cap x={1300} y={440} at="26.24s" d={6} s={24}>fills in every skipped step</Cap> : null}
    </>
  );
};
