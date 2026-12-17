// Peel, Split, Lift: this video's own pieces (the shared GoalView / lean / palette are copied unchanged from
// the sibling, and live in GoalView.tsx, lean.tsx, palette.ts).
//   ToolRack      five hooks (peel · solve · rewrite · lift · split) and a shelf; tools hung by scene and cue
//   Shores        the four worlds (Nat, Int, BitVec n, ZMod n) with ferry lines bvify / natify / zmodify
//   AreaModel     a rectangle grown to two sides, its area counting up
//   IndexRow      a row of cells with index marks, a pointer, and an optional second index row
//   BitFrame      a binary strip with a sliding n-cell frame
//   Question      a pause-beat question line
//   Fx, Illus, Lab, Mark
import React from 'react';
import {HtmlInCanvas} from 'remotion';
import {C, FONT, MONO, rgba, useS, interpolate, CL} from './kit';
import {P, monoStack} from './palette';
import {SCENES} from './script.mjs';

type K = string | number;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

// ================================================================ Fx and tags
export const Fx: React.FC<{x?: number; y?: number; w: number; h: number; effects: any[]; children: React.ReactNode}> = ({x = 0, y = 0, w: w0, h: h0, effects, children}) => {
  const w = Math.max(1, Math.ceil(w0)), h = Math.max(1, Math.ceil(h0));
  return <div style={{position: 'absolute', left: Math.round(x), top: Math.round(y), width: w, height: h}}>
    <HtmlInCanvas width={w} height={h} effects={effects}>
      <div style={{position: 'relative', width: w, height: h}}>{children}</div>
    </HtmlInCanvas>
  </div>;
};
export const Illus: React.FC<{x?: number; y?: number; t?: string; o?: number; rel?: boolean}> = ({x = 0, y = 0, t = 'for example', o = 1, rel}) => (
  <div style={{position: rel ? 'relative' : 'absolute', left: rel ? undefined : x, top: rel ? undefined : y, opacity: o, fontFamily: FONT, fontSize: 20, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: C.dim, border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '3px 10px', whiteSpace: 'nowrap', display: 'inline-block'}}>{t}</div>
);
export const Lab: React.FC<{x: number; y: number; c?: string; s?: number; w?: number; center?: boolean; o?: number; mono?: boolean; wt?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, c = C.dim, s = 26, w, center, o = 1, mono, wt = 700, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: center ? 'center' : undefined, fontFamily: mono ? monoStack(MONO) : FONT, fontSize: s, fontWeight: wt, color: c, whiteSpace: w ? undefined : 'nowrap', lineHeight: 1.25, opacity: o, ...style}}>{children}</div>
);
/** A tick or cross that pops in. */
export const Mark: React.FC<{x: number; y: number; ok?: boolean; s?: number; p: number}> = ({x, y, ok = true, s = 44, p}) => p <= 0 ? null : (
  <div style={{position: 'absolute', left: x, top: y, fontFamily: FONT, fontWeight: 900, fontSize: s, lineHeight: 1, color: ok ? P.ok : P.bad, opacity: Math.min(1, p * 1.4), transform: `scale(${0.6 + 0.4 * p})`}}>{ok ? '✓' : '✗'}</div>
);

// ================================================================ Tool rack
export type Hook = 'peel' | 'solve' | 'rewrite' | 'lift' | 'split' | 'shelf';
export const HOOKS: {k: Hook; c: string}[] = [
  {k: 'peel', c: C.teal}, {k: 'solve', c: C.blue}, {k: 'rewrite', c: C.gold}, {k: 'lift', c: C.violet}, {k: 'split', c: C.green},
];
export const hookColor = (k: Hook) => k === 'shelf' ? C.slate : HOOKS.find(h => h.k === k)!.c;
/** Every tool, in the order it is hung: scene id and cue in that scene. */
export type Tool = {t: string; hook: Hook; scene: string; cue: K; d?: number; kind?: 'map' | 'label' | 'crossed' | 'dim'; litFrom?: string};
export const TOOLS: Tool[] = [
  {t: 'step', hook: 'peel', scene: 'S0201', cue: 'tag'},
  {t: 'scalar_tac', hook: 'solve', scene: 'S0301', cue: 'close', d: 10},
  {t: 'simp_scalar', hook: 'rewrite', scene: 'S0302', cue: 'extra', d: 12},
  {t: 'simp_lists', hook: 'rewrite', scene: 'S0401', cue: 'rule', d: 20},
  {t: 'shores', hook: 'lift', scene: 'S0501', cue: 'hook', d: 14, kind: 'map'},
  {t: 'bvify', hook: 'lift', scene: 'S0502', cue: 'bvtac', d: 24},
  {t: 'bv_tac', hook: 'solve', scene: 'S0502', cue: 'bvtac', d: 30},
  {t: 'natify', hook: 'lift', scene: 'S0504', cue: 'zmod', d: -4},
  {t: 'zmodify', hook: 'lift', scene: 'S0504', cue: 'ring', d: 10},
  {t: 'split_conjs', hook: 'split', scene: 'S0601', cue: 'partner', d: 30},
  {t: 'simp_ifs', hook: 'rewrite', scene: 'S0602', cue: 'bool', d: 30},
  {t: 'fcongr', hook: 'split', scene: 'S0602', cue: 'bool', d: 36},
  {t: 'simp_bool_prop', hook: 'shelf', scene: 'S0602', cue: 'bool', d: 42, kind: 'label'},
  {t: 'grind', hook: 'shelf', scene: 'S0701', cue: 'grind', kind: 'dim'},
  {t: 'agrind', hook: 'solve', scene: 'S0701', cue: 'agrind', d: 16},
  {t: 'simp', hook: 'shelf', scene: 'S0702', cue: 'simpstar', d: 20},
  {t: 'tauto', hook: 'shelf', scene: 'S0702', cue: 'tauto', d: 20},
  {t: 'decide', hook: 'shelf', scene: 'S0702', cue: 'decide', d: 48},
  {t: 'omega', hook: 'shelf', scene: 'S0703', cue: 'tofu', d: 16, kind: 'crossed'},
];
const sceneIx = (id: string) => SCENES.findIndex((s: any) => s.id === id);

/** The wall rack. `scene` is the current scene id: tools from earlier scenes hang already; tools of this scene
    hang on their cue. `lit` lights one hook label; `labels` lights hook labels by cue (for the close). */
export const ToolRack: React.FC<{x: number; y: number; scale?: number; scene: string; o?: number; lit?: Hook | null; labelAt?: Partial<Record<Hook, K>>; draw?: K; showMap?: boolean}> =
  ({x, y, scale = 1, scene, o = 1, lit = null, labelAt = {}, draw, showMap = true}) => {
    const S = useS();
    const here0 = sceneIx(scene);
    const here = here0 < 0 ? 1e9 : here0;
    const W = 780, colW = 148, H = 470;
    const dp = draw === undefined ? 1 : S.ease(draw, 24);
    const items = (k: Hook) => TOOLS.filter(t => t.hook === k && (sceneIx(t.scene) < here || (t.scene === scene && S.on(t.cue, t.d ?? 0))));
    const pIn = (t: Tool) => t.scene === scene ? S.sp(t.cue, t.d ?? 0) : 1;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: W, height: H, transform: `scale(${scale})`, transformOrigin: '0 0', opacity: o * dp}}>
        {/* the board */}
        <div style={{position: 'absolute', left: 0, top: 0, width: W, height: 330, borderRadius: 22, background: `linear-gradient(180deg, ${rgba(C.panel2, 0.95)}, ${rgba(C.panel, 0.95)})`, border: `2px solid ${rgba(C.line, 0.9)}`, boxShadow: '0 18px 44px rgba(0,0,0,0.4)'}} />
        <div style={{position: 'absolute', left: 24, top: 62, width: W - 48, height: 8, borderRadius: 4, background: rgba(C.slate, 0.35)}} />
        {HOOKS.map((h, i) => {
          const cx = 24 + i * colW + colW / 2 - 6;
          const lab = labelAt[h.k];
          const lp = lit === h.k ? 1 : lab !== undefined ? S.lin(lab, 10) : 0;
          return (
            <React.Fragment key={h.k}>
              <div style={{position: 'absolute', left: cx - colW / 2 + 6, top: 16, width: colW - 12, textAlign: 'center', fontFamily: FONT, fontSize: 25, fontWeight: 800, letterSpacing: 1, color: lp > 0 ? h.c : rgba(h.c, 0.75), textShadow: lp > 0 ? `0 0 ${18 * lp}px ${rgba(h.c, 0.9)}` : undefined, transform: `scale(${1 + 0.12 * lp})`}}>{h.k}</div>
              <svg style={{position: 'absolute', left: cx - 14, top: 58, overflow: 'visible'}} width={28} height={36}>
                <path d="M14 4 L14 22 Q14 32 4 30" fill="none" stroke={rgba(h.c, 0.9)} strokeWidth={5} strokeLinecap="round" />
                <circle cx={14} cy={6} r={5} fill={rgba(h.c, 0.9)} />
              </svg>
              {items(h.k).map((t, j) => {
                const p = pIn(t);
                if (t.kind === 'map') {
                  return showMap ? (
                    <div key={t.t} style={{position: 'absolute', left: cx - 58, top: 96 + j * 46, width: 116, height: 60, opacity: Math.min(1, p * 1.5), transform: `translateY(${(1 - p) * -30}px)`}}>
                      <MiniShores w={116} h={60} />
                    </div>
                  ) : null;
                }
                const top = 96 + j * 46 + (items(h.k).some(u => u.kind === 'map' && items(h.k).indexOf(u) < j) ? 18 : 0);
                return (
                  <div key={t.t} style={{position: 'absolute', left: cx - 66, top, width: 132, textAlign: 'center', opacity: Math.min(1, p * 1.5), transform: `translateY(${(1 - p) * -30}px) rotate(${(1 - p) * -8}deg)`, transformOrigin: '50% 0'}}>
                    <span style={{display: 'inline-block', fontFamily: monoStack(MONO), fontSize: t.t.length > 11 ? 17 : 20, fontWeight: 700, color: h.c, background: rgba(h.c, 0.14), border: `2px solid ${rgba(h.c, 0.75)}`, borderRadius: 8, padding: '3px 8px', whiteSpace: 'nowrap'}}>{t.t}</span>
                  </div>
                );
              })}
            </React.Fragment>
          );
        })}
        {/* the shelf for Lean's own tools */}
        <div style={{position: 'absolute', left: 20, top: 420, width: W - 40, height: 14, borderRadius: 4, background: rgba(C.slate, 0.55), boxShadow: '0 8px 18px rgba(0,0,0,0.4)'}} />
        <div style={{position: 'absolute', left: 24, top: 440, fontFamily: FONT, fontSize: 20, fontWeight: 700, letterSpacing: 1.5, color: rgba(C.slate, lit === 'shelf' ? 1 : 0.7), textTransform: 'uppercase'}}>Lean's own</div>
        <div style={{position: 'absolute', left: 30, top: 366, width: W - 60, display: 'flex', gap: 12, alignItems: 'flex-end'}}>
          {items('shelf').map(t => {
            const p = pIn(t);
            const lab = t.kind === 'label';
            const crossed = t.kind === 'crossed';
            const dimmed = t.kind === 'dim' && (sceneIx('S0701') < here || (scene === 'S0701' && S.on('agrind', 14)));
            const c = lab ? C.dim : C.slate;
            return (
              <span key={t.t} style={{position: 'relative', display: 'inline-block', fontFamily: monoStack(MONO), fontSize: lab ? 16 : 20, fontWeight: 700, color: c, background: lab ? 'transparent' : rgba(c, 0.12), border: lab ? `1.5px dashed ${rgba(c, 0.6)}` : `2px solid ${rgba(c, 0.6)}`, borderRadius: 8, padding: '3px 9px', whiteSpace: 'nowrap', opacity: Math.min(1, p * 1.5) * (dimmed ? 0.35 : 1), transform: `translateY(${(1 - p) * -24}px)`}}>
                {t.t}
                {crossed ? <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width="100%" height="100%"><line x1="0%" y1="100%" x2="100%" y2="0%" stroke={C.red} strokeWidth={4} /></svg> : null}
              </span>
            );
          })}
        </div>
      </div>
    );
  };

// ================================================================ The four shores
export type Shore = 'Nat' | 'Int' | 'BitVec' | 'ZMod';
export const SHORE_C: Record<Shore, string> = {Nat: C.blue, Int: C.teal, BitVec: C.violet, ZMod: C.gold};
const SHORE_LABEL: Record<Shore, string> = {Nat: 'Nat', Int: 'Int', BitVec: 'BitVec n', ZMod: 'ZMod n'};
const SHORE_EASY: Record<Shore, string> = {Nat: 'bounds', Int: 'bounds', BitVec: 'bitwise identities', ZMod: 'congruences'};
/** Centres in a 1200 × 640 map box. */
export const SHORE_XY: Record<Shore, [number, number]> = {Nat: [230, 175], Int: [230, 470], BitVec: [970, 175], ZMod: [970, 470]};
const blob = (cx: number, cy: number, rx: number, ry: number, seed: number) => {
  const n = 14; const pts: [number, number][] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const k = 1 + 0.07 * Math.sin(a * 3 + seed) + 0.05 * Math.cos(a * 5 + seed * 1.7);
    pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]);
  }
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[i], p1 = pts[(i + 1) % n];
    const mx = (p0[0] + p1[0]) / 2, my = (p0[1] + p1[1]) / 2;
    d += ` Q${p0[0]},${p0[1]} ${mx},${my}`;
  }
  return d + 'Z';
};
export type Ferry = {id: string; a: Shore; b: Shore; label: string; at?: K; d?: number; bend?: number; closed?: K; c?: string};
export const FERRIES: Ferry[] = [
  {id: 'bvify', a: 'Nat', b: 'BitVec', label: 'bvify', bend: -60},
  {id: 'natify', a: 'BitVec', b: 'Nat', label: 'natify', bend: -60},
  {id: 'zmodify', a: 'Int', b: 'ZMod', label: 'zmodify', bend: 50},
];
const ferryGeo = (f: Ferry) => {
  const [ax, ay] = SHORE_XY[f.a], [bx, by] = SHORE_XY[f.b];
  const dx = bx - ax, dy = by - ay, L = Math.hypot(dx, dy) || 1;
  const x1 = ax + (dx / L) * 175, y1 = ay + (dy / L) * 60, x2 = bx - (dx / L) * 175, y2 = by - (dy / L) * 60;
  const bend = f.bend ?? 0;
  const cx = (x1 + x2) / 2 - (dy / L) * bend, cy = (y1 + y2) / 2 + (dx / L) * bend;
  return {x1, y1, x2, y2, cx, cy};
};
/** Point on a ferry line, t in 0..1. */
export const ferryPoint = (id: string, t: number): [number, number] => {
  const f = FERRIES.find(q => q.id === id)!; const g = ferryGeo(f);
  const u = 1 - t;
  return [u * u * g.x1 + 2 * u * t * g.cx + t * t * g.x2, u * u * g.y1 + 2 * u * t * g.cy + t * t * g.y2];
};
/** The map. shoresAt / ferriesAt give cues; closed marks a ferry "no sailing"; lit highlights a shore; easyAt shows each shore's easy goals. */
export const Shores: React.FC<{x: number; y: number; scale?: number; o?: number; shoresAt?: K; easyAt?: K; ferriesAt?: Partial<Record<string, K | [K, number]>>; closed?: Partial<Record<string, K>>; lit?: Shore | null; ghost?: boolean; only?: Shore[]}> =
  ({x, y, scale = 1, o = 1, shoresAt, easyAt, ferriesAt = {}, closed = {}, lit = null, ghost, only}) => {
    const S = useS();
    const shores: Shore[] = only ?? ['Nat', 'Int', 'BitVec', 'ZMod'];
    return (
      <div style={{position: 'absolute', left: x, top: y, width: 1200, height: 640, transform: `scale(${scale})`, transformOrigin: '0 0', opacity: o}}>
        <svg width={1200} height={640} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <defs>
            <pattern id="sea" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M0 14 Q7 9 14 14 T28 14" fill="none" stroke={rgba(C.blue, 0.13)} strokeWidth={2} /></pattern>
          </defs>
          <rect x={0} y={0} width={1200} height={640} rx={28} fill="url(#sea)" opacity={ghost ? 0.4 : 1} />
          {shores.map((s, i) => {
            const p = shoresAt === undefined ? 1 : S.sp(shoresAt, i * 4);
            const [cx, cy] = SHORE_XY[s];
            const hl = lit === s ? 1 : 0;
            return (
              <g key={s} opacity={Math.min(1, p * 1.4)} transform={`translate(${cx} ${cy}) scale(${0.85 + 0.15 * p}) translate(${-cx} ${-cy})`}>
                <path d={blob(cx, cy, 175, 105, i * 2.1)} fill={rgba(SHORE_C[s], 0.16 + 0.1 * hl)} stroke={rgba(SHORE_C[s], 0.75 + 0.25 * hl)} strokeWidth={3 + 2 * hl} />
                <text x={cx} y={cy - 12} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={42} fill={SHORE_C[s]}>{SHORE_LABEL[s]}</text>
                {easyAt !== undefined ? <text x={cx} y={cy + 34} textAnchor="middle" fontFamily={FONT} fontWeight={600} fontSize={26} fill={C.dim} opacity={S.lin(easyAt, 12, i * 6)}>{SHORE_EASY[s]}</text> : null}
              </g>
            );
          })}
          {FERRIES.map(f => {
            const at = ferriesAt[f.id];
            const p = at === undefined ? 0 : Array.isArray(at) ? S.ease(at[0], 18, at[1]) : S.ease(at, 18);
            if (p <= 0) return null;
            const g = ferryGeo(f);
            const cl = closed[f.id] !== undefined ? S.lin(closed[f.id]!, 10) : 0;
            const col = cl > 0 ? rgba(C.dim, 1 - 0.4 * cl) : C.text;
            const mx = 0.25 * g.x1 + 0.5 * g.cx + 0.25 * g.x2, my = 0.25 * g.y1 + 0.5 * g.cy + 0.25 * g.y2;
            const pts: string[] = [];
            for (let k = 0; k <= 40; k++) { const [px, py] = ferryPoint(f.id, (k / 40) * p); pts.push(`${px},${py}`); }
            return (
              <g key={f.id}>
                <polyline points={pts.join(' ')} fill="none" stroke={col} strokeWidth={4} strokeDasharray="10 12" opacity={0.85} />
                <rect x={mx - 74} y={my - 22} width={148} height={42} rx={21} fill={C.bg} stroke={cl > 0 ? C.dim : C.slate} strokeWidth={2} opacity={p} />
                <text x={mx} y={my + 9} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={24} fill={cl > 0 ? C.dim : P.tactic} opacity={p}>{f.label}</text>
                {p >= 1 ? <circle cx={g.x2} cy={g.y2} r={7} fill={col} /> : null}
                {cl > 0 ? (
                  <g opacity={cl} transform={`translate(${mx + 92} ${my - 2})`}>
                    <circle r={20} fill="none" stroke={C.red} strokeWidth={4} />
                    <line x1={-14} y1={14} x2={14} y2={-14} stroke={C.red} strokeWidth={4} />
                    <text x={30} y={8} fontFamily={FONT} fontWeight={700} fontSize={20} fill={C.red}>no sailing</text>
                  </g>
                ) : null}
              </g>
            );
          })}
        </svg>
      </div>
    );
  };
/** A tiny version of the map, for the lift hook. */
export const MiniShores: React.FC<{w: number; h: number}> = ({w, h}) => (
  <svg width={w} height={h} viewBox="0 0 1200 640" style={{overflow: 'visible'}}>
    {(['Nat', 'Int', 'BitVec', 'ZMod'] as Shore[]).map((s, i) => <path key={s} d={blob(SHORE_XY[s][0], SHORE_XY[s][1], 175, 105, i * 2.1)} fill={rgba(SHORE_C[s], 0.35)} stroke={SHORE_C[s]} strokeWidth={16} />)}
    {FERRIES.map(f => { const g = ferryGeo(f); return <path key={f.id} d={`M${g.x1},${g.y1} Q${g.cx},${g.cy} ${g.x2},${g.y2}`} fill="none" stroke={C.text} strokeWidth={12} strokeDasharray="30 30" />; })}
  </svg>
);

// ================================================================ Area model
export const AreaModel: React.FC<{x: number; y: number; side: number; at: K; a: number; b: number; maxPx?: number}> = ({x, y, side, at, a, b, maxPx = 360}) => {
  const S = useS();
  const p = S.ease(at, 36);
  const w = maxPx * (a / side) * p, h = maxPx * (b / side) * p;
  const area = Math.round(a * b * p * p);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: maxPx + 220, height: maxPx + 120}}>
      <div style={{position: 'absolute', left: 60, top: 40, width: w, height: h, background: rgba(C.gold, 0.18), border: `3px solid ${C.gold}`, borderRadius: 4, boxSizing: 'border-box'}} />
      <div style={{position: 'absolute', left: 60, top: 0, width: Math.max(w, 120), textAlign: 'center', fontFamily: monoStack(MONO), fontSize: 30, fontWeight: 700, color: C.blue}}>x = {Math.round(a * p)}</div>
      <div style={{position: 'absolute', left: -110, top: 40 + h / 2 - 18, width: 160, textAlign: 'right', fontFamily: monoStack(MONO), fontSize: 30, fontWeight: 700, color: C.teal, whiteSpace: 'nowrap'}}>y = {Math.round(b * p)}</div>
      <div style={{position: 'absolute', left: 60, top: 40 + h / 2 - 30, width: w, textAlign: 'center', fontFamily: monoStack(MONO), fontSize: 50, fontWeight: 800, color: C.gold, opacity: p}}>{area}</div>
    </div>
  );
};

// ================================================================ Index row
export const IndexRow: React.FC<{x: number; y: number; cells: string[]; cw?: number; s?: number; at?: K; colors?: (string | undefined)[]; idx?: boolean; ink?: (i: number) => {t: string; c: string; p: number} | null; split?: number; splitC?: string}> =
  ({x, y, cells, cw = 110, s = 40, at, colors = [], idx = true, ink, split, splitC = C.teal}) => {
    const S = useS();
    return (
      <div style={{position: 'absolute', left: x, top: y}}>
        {cells.map((c, i) => {
          const p = at === undefined ? 1 : S.sp(at, i * 3);
          const col = colors[i] ?? C.slate;
          const k = ink ? ink(i) : null;
          return (
            <React.Fragment key={i}>
              {idx ? <div style={{position: 'absolute', left: i * cw, top: -44, width: cw, textAlign: 'center', fontFamily: monoStack(MONO), fontSize: 26, fontWeight: 700, color: C.dim, opacity: p}}>{i}</div> : null}
              <div style={{position: 'absolute', left: i * cw + 4, top: 0, width: cw - 8, height: cw - 8, boxSizing: 'border-box', borderRadius: 12, border: `3px solid ${rgba(col, 0.8)}`, background: rgba(col, 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: monoStack(MONO), fontSize: s, fontWeight: 700, color: C.text, opacity: Math.min(1, p * 1.5), transform: `scale(${0.8 + 0.2 * p})`, overflow: 'hidden'}}>
                <span style={{opacity: k ? 1 - k.p : 1}}>'{c}'</span>
                {k ? <div style={{position: 'absolute', inset: 0, background: rgba(k.c, 0.75 * k.p), display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.bg, fontWeight: 800, transform: `scaleY(${k.p})`, transformOrigin: 'bottom'}}>{k.t}</div> : null}
              </div>
            </React.Fragment>
          );
        })}
        {split !== undefined ? <div style={{position: 'absolute', left: split * cw - 2, top: -14, width: 4, height: cw + 20, borderRadius: 2, background: splitC}} /> : null}
      </div>
    );
  };

// ================================================================ Bit frame
export const BitFrame: React.FC<{x: number; y: number; bits: string; n: number; at: K; frameAt: K; cw?: number}> = ({x, y, bits, n, at, frameAt, cw = 74}) => {
  const S = useS();
  const fp = S.ease(frameAt, 22);
  const L = bits.length;
  return (
    <div style={{position: 'absolute', left: x, top: y}}>
      {bits.split('').map((b, i) => {
        const p = S.sp(at, i * 2);
        const outside = i < L - n;
        return (
          <div key={i} style={{position: 'absolute', left: i * cw, top: 0, width: cw - 8, height: cw + 6, boxSizing: 'border-box', borderRadius: 10, border: `2px solid ${rgba(C.slate, 0.7)}`, background: rgba(C.panel2, 0.95), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: monoStack(MONO), fontSize: 44, fontWeight: 800, color: outside ? rgba(C.text, 1 - 0.7 * fp) : C.text, opacity: Math.min(1, p * 1.5)}}>{b}</div>
        );
      })}
      {fp > 0 ? (
        <div style={{position: 'absolute', left: (L - n) * cw - 8 + (1 - fp) * 260, top: -12, width: n * cw + 8, height: cw + 30, boxSizing: 'border-box', border: `5px solid ${C.violet}`, borderRadius: 16, opacity: fp, boxShadow: `0 0 24px ${rgba(C.violet, 0.5)}`}}>
          <div style={{position: 'absolute', right: 12, top: -40, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.violet}}>8 bits</div>
        </div>
      ) : null}
    </div>
  );
};

// ================================================================ Question line for a pause beat
export const Question: React.FC<{x: number; y: number; w?: number; at: K; children: React.ReactNode}> = ({x, y, w = 1100, at, children}) => {
  const S = useS();
  const p = S.sp(at);
  if (!S.on(at)) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, fontFamily: FONT, fontSize: 40, fontWeight: 800, color: C.amber, opacity: Math.min(1, p * 1.5), transform: `translateY(${(1 - p) * 20}px)`, lineHeight: 1.25}}>{children}</div>
  );
};

export {interpolate, CL};
