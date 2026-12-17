// The recurring motifs of Never Twice: means icons, the ledger, the Bug Card and its fence,
// the Calendar, the Component Map with pins, the Fix Arrow, the Unrun Check, the Dial, tallies,
// and a wrapper for GPU effects.
import React from 'react';
import {HtmlInCanvas} from 'remotion';
import {C, FONT, MONO, In, T, Svg, Arrow, rgba, useS, interpolate, CL, rnd} from './kit';

type K = string | number;

// ---------------------------------------------------------------- the six means
export type Means = 'R' | 'A' | 'P' | 'J' | 'S' | 'U' | 'X';
export const MC: Record<Means, string> = {R: C.slate, A: '#e8eefc', P: '#8a9cff', J: '#c3a6ff', S: '#5fd3f3', U: '#d58fe0', X: '#7d89ad'};
export const MNAME: Record<Means, string> = {R: 'running it', A: 'reading it', P: 'a proof that would not go through', J: "the build's own checks", S: 'a search for one question', U: 'a second program', X: 'mixed'};

/** One icon per means: board, magnifier, gapped tick, gear, die, heart. Drawn in a 100×100 box. */
export const MeansIcon: React.FC<{k: Means; s?: number; c?: string}> = ({k, s = 64, c}) => {
  const col = c || MC[k];
  const st = {fill: 'none', stroke: col, strokeWidth: 7, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  return (
    <svg width={s} height={s} viewBox="0 0 100 100" style={{display: 'block'}}>
      {k === 'R' ? <g {...st}><rect x={18} y={24} width={64} height={52} rx={8} /><rect x={38} y={40} width={24} height={20} rx={3} fill={rgba(col, 0.35)} />{[30, 50, 70].map(x => <line key={x} x1={x} y1={10} x2={x} y2={24} />)}{[30, 50, 70].map(x => <line key={'b' + x} x1={x} y1={76} x2={x} y2={90} />)}</g> : null}
      {k === 'A' ? <g {...st}><circle cx={42} cy={42} r={24} /><line x1={60} y1={60} x2={84} y2={84} strokeWidth={10} /></g> : null}
      {k === 'P' ? <g {...st}><path d="M18 52 L40 74 L60 52" /><path d="M70 40 L84 24" /></g> : null}
      {k === 'J' ? <g {...st}><circle cx={50} cy={50} r={16} />{Array.from({length: 8}, (_, i) => { const a = i * Math.PI / 4; return <line key={i} x1={50 + 26 * Math.cos(a)} y1={50 + 26 * Math.sin(a)} x2={50 + 38 * Math.cos(a)} y2={50 + 38 * Math.sin(a)} strokeWidth={10} />; })}</g> : null}
      {k === 'S' ? <g {...st}><rect x={18} y={18} width={64} height={64} rx={12} />{[[36, 36], [64, 64], [50, 50], [64, 36], [36, 64]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={5} fill={col} stroke="none" />)}</g> : null}
      {k === 'U' ? <g {...st}><path d="M50 82 C 20 60 14 44 22 32 C 30 20 44 22 50 34 C 56 22 70 20 78 32 C 86 44 80 60 50 82 Z" fill={rgba(col, 0.25)} /></g> : null}
      {k === 'X' ? <g {...st}><circle cx={50} cy={50} r={30} strokeDasharray="10 9" /></g> : null}
    </svg>
  );
};

// ---------------------------------------------------------------- the ledger (Appendix F)
// id, date (MM-DD, first found), means (draft classification), area on the Component Map
const RAW = `K-1 10-23 R K|K-2 10-23 R K|K-3 10-23 J K|K-4 10-29 R K|K-5 10-29 R K|K-6 11-01 R K|K-7 11-02 R K|K-8 11-02 R K|K-9 11-02 R K|K-10 11-02 R K|K-11 11-02 R K|K-12 11-05 R K|K-13 11-05 R K|K-14 11-06 R K|K-15 11-13 A K|K-16 11-13 A K|K-17 11-13 A K|K-18 11-13 A K|K-19 11-13 A K|K-20 11-13 A K|K-21 11-13 A K|K-22 11-17 P K|K-23 11-14 P K|K-24 11-13 P K|K-25 11-16 P K|K-26 11-26 P K|K-27 11-29 A K|K-28 11-29 A K|K-29 11-29 A K|K-30 11-29 A K|K-31 11-29 A K|K-32 11-29 A K|K-33 11-29 A K|HM-1 11-02 R HM|HM-2 11-02 A HM|HM-3 11-06 P HM|HM-4 10-29 R HM|HM-5 12-03 A HM|HM-6 11-30 S HM|API-1 11-02 J API|API-2 11-23 U API|API-3 12-03 A API|API-4 12-03 A API|API-5 12-05 A API|GEN-1 11-08 A GEN|GEN-2 11-08 J GEN|GEN-3 11-29 A GEN|CC-1 10-23 J CHK|CC-2 11-13 P CHK|CC-3 11-16 X CHK|CC-4 11-29 A CHK|LK-1 10-23 J CHK|LK-2 10-23 R CHK|LK-3 11-02 R CHK|LK-4 11-26 P CHK|LK-5 11-27 P CHK|LK-6 11-26 X CHK|AN-1 11-14 P AN|AN-2 12-01 P AN|AN-3 11-21 A AN|AN-4 10-26 A AN|PC-1 11-08 S PC|PC-2 11-09 A PC|LT-1 11-22 A CHK|LT-2 12-05 A CHK|PF-1 11-13 A PF|PF-2 11-13 A PF|PF-3 11-08 S PF|PF-4 11-19 P PF|PF-5 11-20 P PF|PF-6 12-02 P PF|PF-7 11-29 P PF|PF-8 12-04 P PF|PF-9 12-03 A PF|PF-10 11-13 X PF|VJ-1 12-03 A VJ|VJ-2 12-03 A VJ|VJ-3 11-15 P VJ|VJ-4 11-15 J VJ|VJ-5 12-03 A VJ|VJ-6 11-08 J VJ|VJ-7 10-24 J VJ|RG-1 11-01 R RG|RG-2 11-01 R RG|RG-3 11-05 R RG|RG-4 11-05 R RG|RG-5 11-02 R RG|RG-6 11-21 R RG|RG-7 11-16 R RG|RG-8 11-16 R RG|RG-9 12-05 R RG|RG-10 12-04 R RG|RG-11 12-03 A RG|RG-12 12-03 R RG|RG-13 12-06 R RG|PM-1 11-22 R PM|PM-2 11-23 S PM|PM-3 11-24 R PM|PM-4 11-25 R PM|PM-5 11-25 R PM|PM-6 11-25 R PM|PM-7 11-25 A PM|PM-8 12-03 A PM|PM-9 12-03 A PM|PM-10 12-04 P PM|PM-11 12-04 S PM|PM-12 11-22 J PM|PM-13 11-22 J PM|PM-14 11-25 J PM|PM-15 11-22 A PM|PM-16 11-27 J PM|PM-17 11-25 J PM|PM-18 11-24 R PM|PM-19 11-22 R PM|PM-20 11-25 R PM|PM-21 12-06 R PM`;
export type Entry = {id: string; day: number; means: Means; area: string; i: number};
const dayOf = (md: string) => { const [m, d] = md.split('-').map(Number); return m === 10 ? d - 8 : m === 11 ? 23 + d : 53 + d; }; // 8 Oct = 0
export const LEDGER: Entry[] = RAW.split('|').map((r, i) => { const [id, md, means, area] = r.split(' '); return {id, day: dayOf(md), means: means as Means, area, i}; });
export const DAYS = 61; // 8 Oct to 8 Dec

// ---------------------------------------------------------------- the bug icon and the fence
export const Bug: React.FC<{s?: number; c?: string}> = ({s = 60, c = C.red}) => (
  <svg width={s} height={s} viewBox="0 0 100 100" style={{display: 'block'}}>
    <g stroke={c} strokeWidth={6} strokeLinecap="round" fill="none">
      {[-1, 1].map(sd => [30, 50, 70].map(y => <line key={sd + '' + y} x1={50 + sd * 18} y1={y} x2={50 + sd * 36} y2={y + (y - 50) * 0.4} />))}
      <line x1={42} y1={22} x2={34} y2={10} /><line x1={58} y1={22} x2={66} y2={10} />
    </g>
    <ellipse cx={50} cy={55} rx={20} ry={28} fill={c} /><circle cx={50} cy={26} r={11} fill={c} />
  </svg>
);

/** A green fence drawn round a rectangle: posts spring up one after another, then the rails draw. */
export const Fence: React.FC<{x: number; y: number; w: number; h: number; at?: K; d?: number; c?: string; gap?: boolean; post?: number}> = ({x, y, w, h, at = 0, d = 0, c = C.green, gap, post = 46}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const per = 2 * (w + h), n = Math.max(8, Math.round(per / post));
  const pts = Array.from({length: n}, (_, i) => {
    let t = (i / n) * per;
    if (t < w) return [x + t, y]; t -= w;
    if (t < h) return [x + w, y + t]; t -= h;
    if (t < w) return [x + w - t, y + h]; t -= w;
    return [x, y + h - t];
  });
  const rail = S.ease(at, 16, d + n * 1.2);
  const skip = gap ? [Math.floor(n * 0.12), Math.floor(n * 0.12) + 1] : [];
  return (
    <Svg>
      {pts.map(([px, py], i) => {
        if (skip.includes(i)) return null;
        const p = S.sp(at, d + i * 1.2, {damping: 12, stiffness: 160});
        return <line key={i} x1={px} y1={py + 10} x2={px} y2={py + 10 - 26 * p} stroke={c} strokeWidth={6} strokeLinecap="round" opacity={Math.min(1, p * 2)} />;
      })}
      {[-6, 4].map(o => <rect key={o} x={x} y={y + o} width={w} height={h} fill="none" stroke={c} strokeWidth={3} strokeDasharray={gap ? `${per * 0.1} ${per * 0.035} ${per}` : `${per} ${per}`} strokeDashoffset={gap ? 0 : per * (1 - rail)} opacity={gap ? rail : 1} rx={6} />)}
    </Svg>
  );
};

/** The Bug Card: four rows on cues; the fence closes round the bug when its row lands. */
export const BugCard: React.FC<{x: number; y: number; w: number; h?: number; id: string; date: string; means: Means; t?: React.ReactNode;
  rows: {found?: React.ReactNode; what?: React.ReactNode; fixed?: React.ReactNode; fence?: React.ReactNode}; at: {card?: K; found?: K; what?: K; fixed?: K; fence?: K}; tag?: string; s?: number}> =
  ({x, y, w, h, id, date, means, t, rows, at, tag, s = 27}) => {
    const S = useS();
    const ROWS: [keyof typeof rows, string][] = [['found', 'Found by'], ['what', 'What'], ['fixed', 'Corrected'], ['fence', 'Fence']];
    const fenced = at.fence !== undefined && S.on(at.fence);
    return (
      <In at={at.card ?? 0} x={x} y={y} w={w} h={h} from="pop">
        <div style={{position: 'relative', boxSizing: 'border-box', width: '100%', height: h ? '100%' : undefined, borderRadius: 22, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(C.red, 0.45)}`, borderLeft: `10px solid ${C.red}`, padding: '20px 26px 16px 26px', boxShadow: '0 20px 50px rgba(0,0,0,0.45)', fontFamily: FONT, color: C.text}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 18, marginBottom: 6}}>
            <div style={{position: 'relative', width: 64, height: 64}}>
              <Bug s={64} c={fenced ? rgba(C.red, 0.7) : C.red} />
              {fenced ? <div style={{position: 'absolute', inset: -9, border: `5px solid ${C.green}`, borderRadius: 14, opacity: S.lin(at.fence!, 10)}} /> : null}
            </div>
            <T s={s * 1.15} w={800} style={{flex: 1}}>{t}</T>
            <div style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6}}>
              <span style={{fontFamily: MONO, fontSize: 20, color: C.dim}}>{id}</span>
              <span style={{fontFamily: MONO, fontSize: 20, color: C.bg, background: C.dim, borderRadius: 6, padding: '1px 8px'}}>{date}</span>
            </div>
          </div>
          {ROWS.map(([k, label]) => rows[k] === undefined || at[k] === undefined || !S.on(at[k]!) ? null : (
            <div key={k} style={{display: 'flex', gap: 18, marginTop: 12, opacity: S.lin(at[k]!, 10), transform: `translateY(${(1 - S.ease(at[k]!, 14)) * 16}px)`}}>
              <div style={{width: 150, flexShrink: 0, fontSize: 19, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: k === 'fence' ? C.green : C.dim, paddingTop: 5, display: 'flex', alignItems: 'flex-start', gap: 8}}>
                {k === 'found' ? <MeansIcon k={means} s={26} /> : null}{label}
              </div>
              <T s={s} w={500} lh={1.28} c={k === 'fence' ? C.green : C.text}>{rows[k]}</T>
            </div>
          ))}
          {tag && fenced ? <div style={{position: 'absolute', right: 18, bottom: 14, fontFamily: FONT, fontSize: 19, fontWeight: 800, color: C.bg, background: C.amber, borderRadius: 8, padding: '3px 10px', opacity: S.lin(at.fence!, 10, 8)}}>{tag}</div> : null}
        </div>
      </In>
    );
  };

/** A compact ledger card: id, a title, one line, and a small fence tick. */
export const Strip: React.FC<{x: number; y: number; w: number; h: number; id: string; t: React.ReactNode; line?: React.ReactNode; at?: K; d?: number; c?: string; tag?: string; children?: React.ReactNode}> =
  ({x, y, w, h, id, t, line, at = 0, d = 0, c = C.red, tag, children}) => (
    <In at={at} d={d} x={x} y={y} w={w} h={h} from="up">
      <div style={{position: 'relative', boxSizing: 'border-box', width: '100%', height: '100%', borderRadius: 18, background: rgba(C.panel2, 0.95), border: `2px solid ${rgba(C.line, 0.9)}`, borderTop: `5px solid ${c}`, padding: '14px 18px', fontFamily: FONT, color: C.text, overflow: 'hidden'}}>
        <div style={{position: 'absolute', right: 12, top: 8, fontFamily: MONO, fontSize: 17, color: C.dim}}>{id}</div>
        <T s={25} w={800} lh={1.15} style={{paddingRight: 60}}>{t}</T>
        {line ? <T s={20} w={500} c={C.dim} lh={1.25} style={{marginTop: 6}}>{line}</T> : null}
        {children}
        {tag ? <div style={{position: 'absolute', right: 12, bottom: 10, fontSize: 16, fontWeight: 800, color: C.bg, background: C.amber, borderRadius: 6, padding: '2px 8px'}}>{tag}</div> : null}
      </div>
    </In>
  );

// ---------------------------------------------------------------- the Calendar
const MONTH = [{d: 0, t: '8 Oct'}, {d: 24, t: '1 Nov'}, {d: 54, t: '1 Dec'}, {d: 61, t: '8 Dec'}];
/** Dots on a date axis, coloured by means. upTo limits to entries before a day; sort piles each week by colour. */
export const Calendar: React.FC<{x?: number; y?: number; w?: number; at?: K; dots?: K; dur?: number; sort?: K; open?: K; only?: (e: Entry) => boolean; r?: number; axis?: boolean}> =
  ({x = 140, y = 820, w = 1640, at = 0, dots, dur = 50, sort, open, only, r = 9, axis = true}) => {
    const S = useS();
    const ax = S.ease(at, 22);
    const px = (day: number) => x + (day / DAYS) * w;
    const es = LEDGER.filter(e => !only || only(e));
    // stacking: by day (unsorted) or by week and means (sorted)
    const order: Means[] = ['R', 'J', 'U', 'S', 'P', 'X', 'A'];
    const byDay: Record<number, number> = {}, byWeek: Record<string, number> = {};
    const sorted = [...es].sort((a, b) => order.indexOf(a.means) - order.indexOf(b.means));
    const wk: Record<string, number> = {};
    sorted.forEach(e => { const k = String(Math.floor(e.day / 7)); wk[e.id] = byWeek[k] = (byWeek[k] ?? -1) + 1; });
    const sp = sort === undefined ? 0 : S.ease(sort, 40);
    return (
      <Svg>
        {axis ? <g opacity={ax}>
          <line x1={x} y1={y} x2={x + w * ax} y2={y} stroke={C.line} strokeWidth={4} strokeLinecap="round" />
          {MONTH.map(m => <g key={m.t}><line x1={px(m.d)} y1={y - 8} x2={px(m.d)} y2={y + 8} stroke={C.dim} strokeWidth={3} /><text x={px(m.d)} y={y + 40} fill={C.dim} fontFamily={MONO} fontSize={24} textAnchor="middle">{m.t}</text></g>)}
        </g> : null}
        {dots === undefined ? null : es.map((e, k) => {
          const n = byDay[e.day] = (byDay[e.day] ?? -1) + 1;
          const delay = (k / es.length) * dur;
          if (!S.on(dots, delay)) return null;
          const p = S.sp(dots, delay, {damping: 13, stiffness: 140});
          const jx = (rnd('jx' + e.id) - 0.5) * 6;
          const x0 = px(e.day) + jx, y0 = y - 14 - n * (2 * r + 2);
          const wkI = Math.floor(e.day / 7);
          const x1 = px(wkI * 7 + 3.5), y1 = y - 14 - wk[e.id] * (2 * r + 1);
          const cx = x0 + (x1 - x0) * sp, cy = y0 + (y1 - y0) * sp;
          const col = sort === undefined ? C.red : interpolate(sp, [0, 1], [0, 1]) > 0.02 ? MC[e.means] : C.red;
          return <circle key={e.id} cx={cx} cy={cy - (1 - p) * 120} r={r} fill={col} opacity={Math.min(1, p * 1.5)} />;
        })}
        {open === undefined ? null : Array.from({length: 11}, (_, i) => {
          if (!S.on(open, i * 3)) return null;
          const p = S.sp(open, i * 3);
          return <circle key={'o' + i} cx={x + w + 30 + (i % 2) * 22} cy={y - 14 - Math.floor(i / 2) * 20 - (1 - p) * 120} r={r} fill={C.amber} opacity={Math.min(1, p * 1.5)} />;
        })}
      </Svg>
    );
  };

// ---------------------------------------------------------------- the Component Map
export const AREAS: Record<string, {x: number; y: number; w: number; h: number; t: string; c: string}> = {
  K: {x: 100, y: 300, w: 620, h: 300, t: 'Kernel: logic, entries, stubs', c: C.amber},
  HM: {x: 100, y: 630, w: 300, h: 160, t: 'Hardware model', c: C.slate},
  API: {x: 420, y: 630, w: 300, h: 160, t: 'Partition API', c: C.violet},
  GEN: {x: 760, y: 300, w: 300, h: 150, t: 'Generator', c: C.gold},
  CHK: {x: 1080, y: 300, w: 340, h: 150, t: 'Checkers and lint', c: '#c3a6ff'},
  AN: {x: 1440, y: 300, w: 380, h: 150, t: 'Analyzer', c: C.gold},
  PC: {x: 760, y: 470, w: 300, h: 130, t: 'Protocols', c: C.teal},
  PF: {x: 1080, y: 470, w: 340, h: 130, t: 'Proofs', c: '#8a9cff'},
  VJ: {x: 1440, y: 470, w: 380, h: 130, t: 'Verification job', c: '#c3a6ff'},
  RG: {x: 760, y: 630, w: 520, h: 160, t: 'The rig', c: C.slate},
  PM: {x: 1300, y: 630, w: 520, h: 160, t: 'Pacemaker application', c: '#d58fe0'},
};
const pinXY = (e: Entry) => { const a = AREAS[e.area]; return [a.x + 24 + rnd('px' + e.id) * (a.w - 48), a.y + 58 + rnd('py' + e.id) * (a.h - 78)]; };
/** The map's boxes; pins for the entries that pass a filter, dropping on a cue; fenced (green ring) on another. */
export const MapPins: React.FC<{at?: K; pins?: K; only?: (e: Entry) => boolean; fenced?: K; dur?: number; boxes?: boolean; colourBy?: boolean; dimAreas?: string[]}> =
  ({at = 0, pins, only, fenced, dur = 40, boxes = true, colourBy, dimAreas = []}) => {
    const S = useS();
    const es = LEDGER.filter(e => !only || only(e));
    return (
      <>
        {boxes ? Object.entries(AREAS).map(([k, a], i) => (
          <In key={k} at={at} d={i * 2} x={a.x} y={a.y} w={a.w} h={a.h} from="fade">
            <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 18, border: `2.5px solid ${rgba(a.c, 0.55)}`, background: rgba(a.c, 0.07), padding: '10px 16px', opacity: dimAreas.includes(k) ? 0.3 : 1}}>
              <T s={24} w={800} c={a.c}>{a.t}</T>
            </div>
          </In>
        )) : null}
        {pins === undefined ? null : <Svg>{es.map((e, k) => {
          const delay = (k / es.length) * dur;
          if (!S.on(pins, delay)) return null;
          const p = S.sp(pins, delay, {damping: 12, stiffness: 150});
          const [px, py] = pinXY(e);
          const fp = fenced === undefined ? 0 : S.lin(fenced, 12, (k / es.length) * 20);
          const col = colourBy ? MC[e.means] : C.red;
          return (
            <g key={e.id} transform={`translate(${px},${py - (1 - p) * 40})`} opacity={Math.min(1, p * 1.6)}>
              <circle r={9} fill={col} />
              <circle r={15} fill="none" stroke={C.green} strokeWidth={4} opacity={fp} />
            </g>
          );
        })}</Svg>}
      </>
    );
  };

// ---------------------------------------------------------------- the Fix Arrow and the Unrun Check
/** A red curved arrow from one small labelled card to another. */
export const FixArrow: React.FC<{x1: number; y1: number; x2: number; y2: number; a: string; b: string; at?: K; d?: number; bend?: number; label?: string}> = ({x1, y1, x2, y2, a, b, at = 0, d = 0, bend = -120, label}) => {
  const lab = (x: number, y: number, t: string, dd: number) => (
    <In at={at} d={dd} x={x - 90} y={y - 30} w={180} h={60} from="pop">
      <div style={{width: '100%', height: '100%', borderRadius: 14, background: C.panel2, border: `2.5px solid ${C.red}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 26, color: C.red}}>{t}</div>
    </In>
  );
  return (
    <>
      <Svg><Arrow x1={x1 + 95} y1={y1} x2={x2 - 100} y2={y2} at={at} d={d + 8} color={C.red} w={6} bend={bend} dur={20} /></Svg>
      {lab(x1, y1, a, d)}{lab(x2, y2, b, d + 22)}
      {label ? <In at={at} d={d + 26} x={(x1 + x2) / 2 - 300} y={Math.min(y1, y2) - 70 + bend * 0.5} w={600} from="fade"><T s={24} w={700} c={C.red} center>{label}</T></In> : null}
    </>
  );
};

/** A check that existed but did not run: a grey tick with a stopped clock. On `run`, the clock moves and it turns green. */
export const Unrun: React.FC<{x: number; y: number; s?: number; at?: K; run?: K; label?: string}> = ({x, y, s = 120, at = 0, run, label}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const going = run !== undefined && S.on(run);
  const hand = going ? (S.f - S.at(run!)) * 12 : 0;
  const col = going ? C.green : '#6f7896';
  const p = S.sp(at);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: s * 2.1, opacity: Math.min(1, p * 1.5), transform: `scale(${0.8 + 0.2 * p})`, transformOrigin: 'left center'}}>
      <svg width={s * 2.1} height={s} viewBox="0 0 210 100">
        <path d="M14 52 L38 76 L86 22" fill="none" stroke={col} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={150} cy={50} r={38} fill={rgba(col, 0.12)} stroke={col} strokeWidth={7} />
        <line x1={150} y1={50} x2={150 + 26 * Math.sin(hand * Math.PI / 180)} y2={50 - 26 * Math.cos(hand * Math.PI / 180)} stroke={col} strokeWidth={7} strokeLinecap="round" />
        <line x1={150} y1={50} x2={168} y2={50} stroke={col} strokeWidth={6} strokeLinecap="round" />
      </svg>
      {label ? <T s={22} w={700} c={col} style={{marginTop: 4}}>{label}</T> : null}
    </div>
  );
};

// ---------------------------------------------------------------- the Dial
/** A round 32-bit counter with a sweeping hand. compare: angle (deg) of the compare marker; sweep: the hand's angle. */
export const Dial: React.FC<{cx: number; cy: number; r: number; hand: number; compare?: number; cmpColor?: string; label?: string}> = ({cx, cy, r, hand, compare, cmpColor = C.gold, label}) => {
  const pt = (a: number, rr: number) => [cx + rr * Math.sin(a * Math.PI / 180), cy - rr * Math.cos(a * Math.PI / 180)];
  const [hx, hy] = pt(hand, r * 0.86);
  return (
    <Svg>
      <circle cx={cx} cy={cy} r={r} fill={rgba(C.slate, 0.07)} stroke={C.line} strokeWidth={8} />
      {Array.from({length: 32}, (_, i) => { const [a1, b1] = pt(i * 11.25, r - 6), [a2, b2] = pt(i * 11.25, r - (i % 8 ? 22 : 40)); return <line key={i} x1={a1} y1={b1} x2={a2} y2={b2} stroke={C.dim} strokeWidth={i % 8 ? 3 : 5} />; })}
      {compare !== undefined ? (() => { const [a1, b1] = pt(compare, r + 14), [a2, b2] = pt(compare, r - 50); return <line x1={a1} y1={b1} x2={a2} y2={b2} stroke={cmpColor} strokeWidth={10} strokeLinecap="round" />; })() : null}
      <line x1={cx} y1={cy} x2={hx} y2={hy} stroke={C.text} strokeWidth={9} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={14} fill={C.text} />
      {label ? <text x={cx} y={cy + r + 56} fill={C.dim} fontFamily={MONO} fontSize={28} textAnchor="middle">{label}</text> : null}
    </Svg>
  );
};

// ---------------------------------------------------------------- tallies and count-ups
export const Count: React.FC<{at?: K; d?: number; to: number; from?: number; dur?: number; sep?: boolean}> = ({at = 0, d = 0, to, from = 0, dur = 24, sep = true}) => {
  const S = useS();
  const v = Math.round(from + (to - from) * S.ease(at, dur, d));
  return <>{sep ? v.toLocaleString('en-US') : String(v)}</>;
};

// ---------------------------------------------------------------- GPU effects on HTML
/** Renders its children into a canvas with GPU effects. Width and height are the area it covers. */
export const Fx: React.FC<{x?: number; y?: number; w: number; h: number; effects: any[]; children: React.ReactNode}> = ({x = 0, y = 0, w, h, effects, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h}}>
    <HtmlInCanvas width={w} height={h} effects={effects}>
      <div style={{position: 'relative', width: w, height: h}}>{children}</div>
    </HtmlInCanvas>
  </div>
);

/** A round zoom lens over part of the screen: shows its children (the same content) scaled up inside a circle. */
export const Lens: React.FC<{cx: number; cy: number; r?: number; z?: number; show?: number; children: React.ReactNode}> = ({cx, cy, r = 130, z = 1.8, show = 1, children}) => (
  <div style={{position: 'absolute', left: cx - r, top: cy - r, width: 2 * r, height: 2 * r, borderRadius: r, overflow: 'hidden', border: `6px solid ${C.gold}`, boxShadow: '0 20px 50px rgba(0,0,0,0.6)', opacity: show, transform: `scale(${0.6 + 0.4 * show})`}}>
    <div style={{position: 'absolute', left: -cx * z + r, top: -cy * z + r, width: 1920, height: 1080, transformOrigin: '0 0', transform: `scale(${z})`}}>{children}</div>
  </div>
);

export {CL};
