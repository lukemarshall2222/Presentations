// Scenes for section 6: Weakening
import React from 'react';
import {rainFall} from '@remotion/effects/rain-fall';
import {C, M, H, In, rgba, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {Ex, Badge, Cap, Layer, Rule, Bed, Sprout, Tree, TNode, treeW, Flags, FRow, lerp, clamp01, exW, txt, CW} from '../motifs';

// ---------------------------------------------------------------- F18 Weakening
const Plant: React.FC<{x: number; y: number; t: string; c: string; g: number; s?: number; glow?: number}> = ({x, y, t, c, g, s = 28, glow = 0}) => g > 0 ? (
  <>
    <Layer><Sprout x={x} y={y} h={90} g={g} c={c} leaves={4} /></Layer>
    <div style={{position: 'absolute', left: x - exW(t, s) / 2 - 16, top: y - 90 * g - s * 1.7, opacity: clamp01(g * 1.5), boxShadow: glow ? `0 0 ${30 * glow}px ${rgba(c, 0.6 * glow)}` : undefined, borderRadius: s}}><Badge t={t} s={s} c={c} fill={0.2} style={{background: rgba(C.bg, 0.92)}} /></div>
  </>
) : null;
export const F18: React.FC = () => {
  const S = useS();
  const BX = 860, BY = 640, BW = 900, BH = 230;
  const rainT = S.on('18s') ? (S.f - S.at('18s')) / 30 : 0;
  const rainOn = S.on('18s') && !S.on('21.5s');
  const rainO = S.on('18s') ? S.lin('18s', 8) * (1 - S.lin('21.1s', 10)) : 0;
  const drops = [{t: 'x : C', x: 1000, d: 0}, {t: 'y : D', x: 1380, d: 22}, {t: 'w : E', x: 1200, d: 44}];
  const junkP = S.ease('20.76s', 18);
  const still = S.on('14s') ? Math.sin(clamp01(S.lin('14s', 30)) * Math.PI) : 0;
  return (
    <>
      <H color={M.ctx}>Weakening</H>
      <Rule x={120} y={250} w={660} name="weak" c={M.ctx} prem={['Γ ⊢ A : B', 'Γ ⊢ C : s']} concl="Γ, x : C ⊢ A : B" side="x ∉ Γ" s={32} o={S.lin('1.36s', 12)} dial={0.5} />
      <Bed x={BX} y={BY} w={BW} h={BH} label="Γ" o={S.lin('2.88s', 12)} />
      <Plant x={BX + 200} y={BY + BH - 30} t="A : B" c={M.ok} g={S.ease('2.88s', 20)} glow={still} />
      <Plant x={BX + 470} y={BY + BH - 30} t="C : s" c={M.kd} g={S.ease('7.2s', 20)} s={26} />
      {/* the new tag goes in at the end */}
      {S.on('10.24s') ? (
        <div style={{position: 'absolute', left: lerp(BX + BW + 40, BX + BW - 170, S.ease('10.24s', 16)), top: BY + 40, padding: '2px 12px', borderRadius: '4px 14px 14px 4px', background: rgba(C.panel2, 0.95), border: `2px solid ${M.ctx}`,
          boxShadow: S.on('22.24s') ? `0 0 ${24 * Math.sin(clamp01(S.lin('22.24s', 24)) * Math.PI)}px ${rgba(M.ctx, 0.8)}` : undefined}}>
          <Ex t="x : C" s={28} />
        </div>
      ) : null}
      <Cap x={BX + BW - 170} y={BY + 100} at="10.24s" d={10} s={22}>at the end</Cap>
      <Cap x={BX + 120} y={BY + BH + 14} at="14s" s={24} c={M.ok}>A : B still stands</Cap>
      {/* rain of new assumptions */}
      {rainOn ? (
        <Fx x={BX} y={300} w={BW} h={BH + 340} style={{opacity: rainO}} effects={[rainFall({time: rainT, drops: 1600, size: 2.2, speed: 2600, opacity: 0.9, color: '#9fc4ff', appearance: 'soft-solid', seed: 7} as any)]}>
          <div style={{position: 'absolute', inset: 0}} />
        </Fx>
      ) : null}
      {S.on('18s') && !S.on('21.5s') ? drops.map((d, i) => {
        const t = ((S.f - S.at('18s') - d.d) % 50) / 50;
        if (S.f - S.at('18s') < d.d) return null;
        return <div key={i} style={{position: 'absolute', left: d.x, top: lerp(300, BY + 60, t), opacity: rainO * (t < 0.9 ? 1 : (1 - t) * 10), padding: '2px 10px', borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%', background: rgba('#9fc4ff', 0.2), border: '2px solid #9fc4ff'}}><Ex t={d.t} s={24} /></div>;
      }) : null}
      <Illus x={BX + BW - 180} y={300} t="for example" at="18s" />
      {/* the mesh catches the junk drop */}
      {S.on('18s') ? (
        <Layer o={S.lin('18s', 10)}>
          {Array.from({length: 46}).map((_, i) => <line key={i} x1={BX + i * 20} y1={BY - 46} x2={BX + i * 20} y2={BY - 30} stroke={rgba(C.text, 0.35)} strokeWidth={1.5} />)}
          <line x1={BX} y1={BY - 46} x2={BX + BW} y2={BY - 46} stroke={rgba(C.text, 0.5)} strokeWidth={2} />
          <line x1={BX} y1={BY - 30} x2={BX + BW} y2={BY - 30} stroke={rgba(C.text, 0.5)} strokeWidth={2} />
        </Layer>
      ) : null}
      {S.on('20.76s') ? (
        <div style={{position: 'absolute', left: BX + 180, top: lerp(300, BY - 100, junkP), padding: '2px 10px', borderRadius: 14, background: rgba(M.bad, 0.15), border: `2px solid ${M.bad}`}}>
          <Ex t="z : (λα : ∗. α → α)(λβ : ∗. β)" s={24} />
        </div>
      ) : null}
      <Cap x={BX + 180} y={BY - 160} at="20.76s" d={14} s={24} c={M.bad}>only well-formed assumptions</Cap>
      {/* thinning */}
      {S.on('24.8s') ? (
        <div style={{position: 'absolute', left: lerp(BX + BW - 170, BX + 320, S.ease('24.8s', 20)), top: BY + 130, padding: '2px 12px', borderRadius: '4px 14px 14px 4px', border: `2px dashed ${M.ctx}`, opacity: 0.85}}>
          <Ex t="x : C" s={26} />
        </div>
      ) : null}
      <Cap x={120} y={520} at="24.8s" d={10} s={28} c={M.ctx}>thinning: follows from weakening</Cap>
      <Cap x={120} y={460} at="keep" s={28} c={C.text}>what you know stays true when you assume more</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F19 The four puzzles, solved
const L1: TNode = {t: '∅ ⊢ ∗ : □', r: 'sort'};
const L2 = (o: number): TNode => ({t: 'α : ∗ ⊢ α : ∗', r: 'var', k: [{...L1, o}]});
const L5 = (o: number): TNode => ({t: 'α : ∗ ⊢ ∗ : □', r: 'weak', k: [{...L1, o}, {...L1, o}]});
export const F19: React.FC = () => {
  const S = useS();
  const full = S.lin('32.4s', 14);
  const PW = 850, PH = 370, TS = 22;
  const panels = [
    {n: '?1', x: 100, y: 240, key: 'p1', close: '12.6s', tree: {t: 'α : ∗, x : α ⊢ α : ∗', r: 'weak', k: [L2(full), L2(full)]} as TNode, rows: 3},
    {n: '?4', x: 970, y: 240, key: 'p4', close: '19.36s', tree: {t: 'α : ∗ ⊢ ∗ : □', r: 'weak', k: [L1, L1]} as TNode, rows: 2},
    {n: '?2', x: 100, y: 630, key: 'p2', close: '23.2s', tree: {t: 'α : ∗, β : ∗ ⊢ α : ∗', r: 'weak', k: [L2(full), L5(full)]} as TNode, rows: 3},
    {n: '?3', x: 970, y: 630, key: 'p3', close: '28.88s', tree: {t: 'α : ∗, β : ∗ ⊢ β : ∗', r: 'var', k: [L5(full)]} as TNode, rows: 3},
  ];
  // glints of line (1) over the full trees of (?1), (?2), (?3): seven copies
  const glintAt = (j: number) => S.at('35.52s') + j * 5;
  let count = 0;
  for (let j = 0; j < 7; j++) if (S.f >= glintAt(j)) count = j + 1;
  let gi = 0;
  const mark = (n: TNode, pi: number): TNode => {
    if (n.t === L1.t && pi !== 1 && (n.o ?? 1) > 0) {
      const j = gi++;
      const g = S.f >= glintAt(j) ? Math.max(0.35, 1 - (S.f - glintAt(j)) / 20) : 0;
      return {...n, hl: g};
    }
    return {...n, k: n.k ? n.k.map(k => mark(k, pi)) : undefined};
  };
  return (
    <>
      <H color={M.ok}>The four puzzles, solved</H>
      {panels.map((p, i) => {
        const solved = S.on(p.close);
        const on = S.on(p.key);
        const kidsO = i === 0 ? S.lin('12s', 10) : i === 1 ? S.lin('19.36s', 10) : S.lin(p.close, 12, -8);
        const tree = mark({...p.tree, k: p.tree.k!.map(k => ({...k, o: (k.o ?? 1) * kidsO}))}, i);
        const cx = p.x + PW / 2, cy = p.y + PH - 64;
        return (
          <div key={i} style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('2.24s', 12, i * 3)}}>
            <div style={{position: 'absolute', left: p.x, top: p.y, width: PW, height: PH, borderRadius: 18, boxSizing: 'border-box', border: `2px solid ${rgba(solved ? M.ok : on ? C.text : C.line, solved ? 0.8 : 0.6)}`, background: rgba(C.panel, 0.7)}} />
            <div style={{position: 'absolute', left: p.x + 20, top: p.y + 14, padding: '2px 12px', borderRadius: 10, background: rgba(solved ? M.ok : M.bad, 0.18), border: `2px solid ${solved ? M.ok : M.bad}`}}><Ex t={`(${p.n})`} s={24} c={solved ? M.ok : M.bad} /></div>
            {i === 1 && solved ? <Ex t="= (5)" s={24} c={C.dim} x={p.x + 120} y={p.y + 18} /> : null}
            <Tree cx={cx} y={cy} node={{...tree, r: kidsO > 0 ? tree.r : undefined, k: kidsO > 0 ? tree.k : []}} s={TS} />
          </div>
        );
      })}
      {/* dividing a clump: (?1) splits (2) into both premisses */}
      {(() => {
        const p = panels[0];
        const cx = p.x + PW / 2, py = p.y + PH - 64 - TS * 2.2;
        const kw = treeW(L2(0), TS), gap = TS * 1.4;
        const lx = cx - kw / 2 - gap / 2, rx = cx + kw / 2 + gap / 2;
        if (!S.on('8.68s') || S.on('12s', 10)) return null;
        const cut = S.ease('8.68s', 12, 14);
        const l = S.ease('10.8s', 16), r = S.ease('12s', 16);
        const half = (dx: number, tx: number, q: number, k: number) => (
          <div key={k} style={{position: 'absolute', left: lerp(cx + dx * cut * 20, tx, q) - 110, top: lerp(py - 90, py - 6, q), width: 220, display: 'flex', justifyContent: 'center'}}>
            <div style={{padding: '4px 10px', borderRadius: 30, background: rgba('#5a7a46', 0.85), border: '2px solid #8fb36f'}}><Ex t="α : ∗ ⊢ α : ∗" s={22} /></div>
          </div>
        );
        return (
          <>
            {half(-1, lx, l, 0)}
            {half(1, rx, r, 1)}
            {cut < 1 ? <Layer><line x1={cx} y1={py - 130 + cut * 30} x2={cx} y2={py - 40 + cut * 30} stroke="#c9ced6" strokeWidth={6} opacity={1 - cut * 0.6} /><rect x={cx - 16} y={py - 160 + cut * 30} width={32} height={30} rx={4} fill="#9aa3b5" opacity={1 - cut * 0.6} /></Layer> : null}
            <Cap x={lx - 110} y={py - 140} at="10.8s" s={22} c={C.text}>what we know</Cap>
            <Cap x={rx - 20} y={py - 140} at="12s" s={22} c={C.text}>α is well formed</Cap>
          </>
        );
      })()}
      {/* (?4): the first plant divided the same way, set into the bed α : ∗ */}
      {S.on('18.4s') && !S.on('19.36s', 12) ? (() => {
        const p = panels[1];
        const cx = p.x + PW / 2, py = p.y + PH - 64 - TS * 2.2;
        const q = S.ease('18.4s', 20);
        return [-1, 1].map(d => (
          <div key={d} style={{position: 'absolute', left: cx + d * 90 * q - 70, top: py - 70 + 60 * q, width: 140, display: 'flex', justifyContent: 'center'}}>
            <div style={{padding: '4px 10px', borderRadius: 30, background: rgba('#5a7a46', 0.85), border: '2px solid #8fb36f'}}><Ex t="∗ : □" s={22} /></div>
          </div>
        ));
      })() : null}
      {S.on('19.36s') ? <div style={{position: 'absolute', left: panels[1].x + 220, top: panels[1].y + PH - 22, width: 410, height: 14, borderRadius: 6, background: C.soil, border: `1.5px solid ${rgba(C.stem, 0.7)}`, opacity: S.lin('19.36s', 10)}} /> : null}
      {S.on('35.52s') ? (
        <div style={{position: 'absolute', left: 1640, top: 168, display: 'flex', alignItems: 'center', gap: 12}}>
          <Ex t="(1)" s={26} c={C.gold} /><span style={txt(26, 700, C.text)}>×</span><Ex t={String(count)} s={40} c={C.gold} />
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- F20 Trees vs flags
const ROWS: FRow[] = [
  {n: '1', t: '∗ : □', r: 'sort', d: 0},
  {f: true, t: 'α : ∗', d: 0},
  {n: '2', t: 'α : ∗', r: 'var', d: 1},
  {f: true, t: 'x : α', d: 1},
  {n: '3', t: 'x : α', r: 'var', d: 2},
  {n: '4', t: 'α : ∗', r: 'weak', d: 2},
  {n: '5', t: '∗ : □', r: 'weak', d: 1},
  {f: true, t: 'β : ∗', d: 1},
  {n: '6', t: 'α : ∗', r: 'weak', d: 2},
  {n: '7', t: 'β : ∗', r: 'var', d: 2},
];
export const F20: React.FC = () => {
  const S = useS();
  const FX = 100, FY = 250, LH = 62, s = 28;
  const ghost = 1 - 0.75 * S.lin('14.64s', 14);
  const bright = S.on('16.48s') ? 1 : 0.85;
  // pedigree: roots (4) (6) (7); middles; (1) copies
  const RY = 820, MY = 640, TY = 450;
  const roots = [{n: '4', x: 1130}, {n: '6', x: 1430}, {n: '7', x: 1700}];
  const mids = [{n: '2', x: 1040, r: 0}, {n: '2', x: 1220, r: 0}, {n: '2', x: 1360, r: 1}, {n: '5', x: 1500, r: 1}, {n: '5', x: 1700, r: 2}];
  const tops = [{m: 0, x: 1000}, {m: 1, x: 1180}, {m: 2, x: 1320}, {m: 3, x: 1460}, {m: 3, x: 1560}, {m: 4, x: 1660}, {m: 4, x: 1760}];
  const merge = S.ease('6.24s', 24);
  const ONEX = 1380, ONEY = 300;
  const ped = S.lin('4.4s', 14);
  const lineAt = (i: number) => FY + i * LH;
  const back = S.ease('13.28s', 20);
  return (
    <>
      <H color={M.ctx}>Trees vs flags</H>
      <div style={{opacity: bright * S.lin('1.76s', 12)}}>
        <Flags x={FX} y={FY} rows={ROWS} s={s} lh={LH} rx={FX + 480} />
      </div>
      {/* (2) used four times: by (3), twice by (4), by (6) */}
      {back > 0 ? (
        <Layer>
          {[{i: 4, dx: 0}, {i: 5, dx: 0}, {i: 5, dx: 14}, {i: 8, dx: 0}].map((u, k) => {
            const y1 = lineAt(u.i) + LH * 0.45, y2 = lineAt(2) + LH * 0.45;
            const x = FX + 640 + k * 26;
            const len = (y1 - y2) + 80;
            return <path key={k} d={`M${FX + 650},${y1} H${x} V${y2} H${FX + 300}`} fill="none" stroke={M.ctx} strokeWidth={3} strokeDasharray={`${len + 400} ${len + 400}`} strokeDashoffset={(len + 400) * (1 - back)} opacity={0.9} />;
          })}
        </Layer>
      ) : null}
      <Cap x={FX} y={FY + 10 * LH + 10} at="13.28s" s={26} c={M.ctx}>(2): written once, used four times</Cap>
      {/* pedigree collapse */}
      {ped > 0 ? (
        <div style={{opacity: ped * ghost}}>
          <Layer>
            {mids.map((m, i) => <line key={'m' + i} x1={m.x} y1={MY + 20} x2={roots[m.r].x} y2={RY - 20} stroke={C.stem} strokeWidth={2.5} />)}
            {tops.map((t, i) => {
              const m = mids[t.m];
              const tx = lerp(t.x, ONEX, merge), ty = lerp(TY, ONEY, merge);
              return <line key={'t' + i} x1={tx} y1={ty + 20} x2={m.x} y2={MY - 20} stroke={merge > 0.5 ? M.ctx : C.stem} strokeWidth={2.5} />;
            })}
          </Layer>
          {roots.map((r, i) => <div key={'r' + i} style={{position: 'absolute', left: r.x - 36, top: RY - 20, width: 72, textAlign: 'center', padding: '2px 0', borderRadius: 8, border: `2px solid ${C.stem}`, background: C.panel}}><Ex t={`(${r.n})`} s={24} /></div>)}
          {mids.map((m, i) => <div key={'mm' + i} style={{position: 'absolute', left: m.x - 36, top: MY - 20, width: 72, textAlign: 'center', padding: '2px 0', borderRadius: 8, border: `2px solid ${C.stem}`, background: C.panel}}><Ex t={`(${m.n})`} s={24} /></div>)}
          {tops.map((t, i) => {
            const tx = lerp(t.x, ONEX, merge), ty = lerp(TY, ONEY, merge);
            return <div key={'tt' + i} style={{position: 'absolute', left: tx - 36, top: ty - 20, width: 72, textAlign: 'center', padding: '2px 0', borderRadius: 8, border: `2px solid ${C.gold}`, background: C.panel, opacity: i === 0 || merge < 0.95 ? 1 : 0}}><Ex t="(1)" s={24} c={C.gold} /></div>;
          })}
          <Cap x={980} y={RY + 40} at="4.4s" s={22}>the trees, as one family tree</Cap>
        </div>
      ) : null}
      {S.on('9.68s') ? (
        <div style={{position: 'absolute', left: 1040, top: 920, opacity: S.lin('9.68s', 10), display: 'flex', gap: 14, alignItems: 'center'}}>
          <Ex t="(1)" s={28} c={C.gold} /><span style={txt(28, 700, C.text)}>7 in trees, 1 in flags</span>
        </div>
      ) : null}
    </>
  );
};
