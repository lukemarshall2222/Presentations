// This video's own pieces: real code from Kani's tests and the run files, a fixed-geometry code panel
// (so effects and marks can sit on exact lines), the padlock legend, the pipeline strip, the t.rs panel,
// the blurred asm! block, and the report card on the back of the stamp.
import React from 'react';
import {blur} from '@remotion/effects/blur';
import {C, FONT, MONO, rgba, useS, In, T, CL, interpolate} from './kit';
import {paintRust, MODE, Padlock} from './kani';
import {Fx} from './fx';
type K = string | number;

// ---------------------------------------------------------------- real code
/** tests/expected/report/unsupported/reachable/test.rs, without its licence and feature lines. */
export const ASM_REACH = [
  {t: 'fn unsupp(x: &mut u8) {', m: 'c'}, {t: '    unsafe {', m: 'c'}, {t: '        std::arch::asm!("nop");', m: 'c'}, {t: '    }', m: 'c'}, {t: '}', m: 'c'},
  {t: ''},
  {t: '#[kani::proof]', m: 'h'}, {t: 'fn main() {', m: 'h'}, {t: '    let mut x = 0;', m: 'h'}, {t: '    unsupp(&mut x);', m: 'h'}, {t: '    assert!(x == 0);', m: 'h'}, {t: '}', m: 'h'},
] as PL[];
/** tests/expected/report/unsupported/unreachable/test.rs, same cut. */
export const ASM_UNREACH = [
  ...ASM_REACH.slice(0, 6),
  {t: '#[kani::proof]', m: 'h'}, {t: 'fn main() {', m: 'h'}, {t: '    let mut x = 0;', m: 'h'}, {t: '    let y = 5;', m: 'h'}, {t: '    if x + y == 6 {', m: 'h'}, {t: '        unsupp(&mut x);', m: 'h'}, {t: '    }', m: 'h'}, {t: '    assert!(x == 0);', m: 'h'}, {t: '}', m: 'h'},
] as PL[];
/** The example for "see what Kani sees" (check/part7/dbg/t.rs): invented, 14 lines. */
export const T_RS = [
  {t: 'fn first(o: Option<bool>) -> bool {', m: 'c'}, {t: '    match o {', m: 'c'}, {t: '        Some(b) => b,', m: 'c'}, {t: '        None => false,', m: 'c'}, {t: '    }', m: 'c'}, {t: '}', m: 'c'},
  {t: ''},
  {t: '#[kani::proof]', m: 'h'}, {t: 'fn check_first() {', m: 'h'}, {t: '    let o: Option<bool> = kani::any();', m: 'h'}, {t: '    if first(o) {', m: 'h'}, {t: '        assert!(o.is_some());', m: 'h'}, {t: '    }', m: 'h'}, {t: '}', m: 'h'},
] as PL[];
/** docs/src/tutorial/loops-unwinding/src/lib.rs, the function. */
export const LOOP_FN = [
  'fn initialize_prefix(length: usize, buffer: &mut [u8]) {', '    // Let\'s just ignore invalid calls', '    if length > buffer.len() {', '        return;', '    }', '', '    for i in 0..=length {', '        buffer[i] = 0;', '    }', '}',
].map(t => ({t, m: t ? 'c' : undefined})) as PL[];
/** ...and its harness. */
export const LOOP_H = [
  '#[cfg(kani)]', '#[kani::proof]', '#[kani::unwind(1)] // deliberately too low', 'fn check_initialize_prefix() {', '    const LIMIT: usize = 10;', '    let mut buffer: [u8; LIMIT] = [1; LIMIT];', '', '    let length = kani::any();', '    kani::assume(length <= LIMIT);', '', '    initialize_prefix(length, &mut buffer);', '}',
].map(t => ({t, m: t ? 'h' : undefined})) as PL[];
/** tests/expected/assert-eq/main.rs, the harness. */
export const ASSERT_EQ = [
  '#[kani::proof]', 'fn main() {', '    let x = 1;', '    let y = 2;', '    assert_eq!(x + 1, y);', '    assert_eq!(x, y); //Expected failure', '    assert_ne!(x, y);', '}',
].map(t => ({t, m: 'h'})) as PL[];

// ---------------------------------------------------------------- the code panel, fixed geometry
export type PL = {t: string; m?: 'c' | 'h' | 'k' | 't'; c?: string; at?: K};
export type PHL = {at: K; a: number; b: number; c?: string; until?: K};
/** Geometry: title bar th, padding top, line height. Line i (0-based) starts at ly(s, i, title) inside the panel. */
export const geo = (s: number, title?: boolean) => ({th: title ? Math.round(s * 1.5) : 0, pt: Math.round(s * 0.5), lh: s * 1.5, padL: s * 1.15, cw: s * 0.6});
export const ly = (s: number, i: number, title = true) => { const g = geo(s, title); return g.th + g.pt + i * g.lh; };
export const panelH = (s: number, n: number, title = true) => { const g = geo(s, title); return g.th + g.pt * 2 + n * g.lh; };

export const Src: React.FC<{x: number; y: number; w: number; s?: number; title?: string; lines: PL[]; at?: K; d?: number; out?: K; hl?: PHL[]; dimAll?: number; children?: React.ReactNode; from?: any; plain?: boolean}> =
  ({x, y, w, s = 24, title, lines, at = 0, d = 0, out, hl = [], dimAll = 0, children, from = 'up', plain}) => {
    const S = useS();
    const g = geo(s, !!title);
    let cur: PHL | null = null;
    hl.forEach(h => { if (S.on(h.at) && (h.until === undefined || !S.on(h.until))) cur = h; });
    const H = cur as PHL | null;
    const hp = H ? S.lin(H.at, 8) : 0;
    return (
      <In at={at} d={d} out={out} x={x} y={y} w={w} from={from}>
        <div style={{position: 'relative', boxSizing: 'border-box', width: w, height: panelH(s, lines.length, !!title), borderRadius: 14, background: '#111318', border: `2px solid ${C.line}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)', overflow: 'hidden'}}>
          {title ? <div style={{height: g.th, boxSizing: 'border-box', fontFamily: MONO, fontSize: s * 0.68, fontWeight: 700, color: C.dim, padding: `0 ${s * 0.8}px`, display: 'flex', alignItems: 'center', borderBottom: `1px solid ${C.line}`, background: C.panel, whiteSpace: 'nowrap', overflow: 'hidden'}}>{title}</div> : null}
          {lines.map((ln, i) => {
            const inH = H && i + 1 >= H.a && i + 1 <= H.b;
            const hc = (H && H.c) || C.gold;
            const show = ln.at === undefined ? 1 : S.lin(ln.at, 10);
            const op = (H ? (inH ? 1 : 1 - 0.55 * hp) : 1) * (1 - dimAll) * show;
            return (
              <div key={i} style={{position: 'absolute', left: 0, top: g.th + g.pt + i * g.lh, width: '100%', height: g.lh, opacity: op, background: inH ? rgba(hc, 0.13 * hp) : undefined}}>
                {ln.m ? <div style={{position: 'absolute', left: s * 0.35, top: g.lh * 0.14, width: s * 0.22, height: g.lh * 0.72, borderRadius: 3, background: MODE[ln.m]}} /> : null}
                {inH ? <div style={{position: 'absolute', left: 0, top: 0, width: 5, height: '100%', background: rgba(hc, hp)}} /> : null}
                <div style={{fontFamily: MONO, fontSize: s, lineHeight: `${g.lh}px`, whiteSpace: 'pre', color: ln.c || C.text, paddingLeft: g.padL}}>{ln.c || plain ? ln.t || ' ' : paintRust(ln.t || ' ', i)}</div>
              </div>
            );
          })}
          {children}
        </div>
      </In>
    );
  };

/** A plain block of output or C text at a fixed line height (no syntax colouring), with per-line colours. */
export const Txt: React.FC<{lines: (string | {t: string; c?: string; at?: K; w?: number})[]; s?: number; lh?: number; color?: string}> = ({lines, s = 22, lh = 1.45, color = '#c9ced8'}) => {
  const S = useS();
  return (
    <div>
      {lines.map((l, i) => {
        const L = typeof l === 'string' ? {t: l} : l;
        if (L.at !== undefined && !S.on(L.at)) return <div key={i} style={{height: s * lh}} />;
        return <div key={i} style={{fontFamily: MONO, fontSize: s, lineHeight: `${s * lh}px`, height: s * lh, whiteSpace: 'pre', color: L.c || color, fontWeight: L.w, opacity: L.at === undefined ? 1 : S.lin(L.at, 8)}}>{L.t || ' '}</div>;
      })}
    </div>
  );
};

/** A dark text panel with a title bar, for terminals and generated files. */
export const Pane: React.FC<{x: number; y: number; w: number; h?: number; title?: string; at?: K; d?: number; out?: K; s?: number; border?: string; children?: React.ReactNode; from?: any; term?: boolean}> =
  ({x, y, w, h, title, at = 0, d = 0, out, s = 22, border = C.line, children, from = 'up', term}) => (
    <In at={at} d={d} out={out} x={x} y={y} w={w} from={from}>
      <div style={{boxSizing: 'border-box', width: w, height: h, borderRadius: 14, background: term ? '#0b0c10' : '#111318', border: `2px solid ${border}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)', overflow: 'hidden', position: 'relative'}}>
        {title ? <div style={{display: 'flex', alignItems: 'center', gap: 8, height: Math.round(s * 1.5), boxSizing: 'border-box', padding: `0 ${s * 0.7}px`, background: C.panel, borderBottom: `1px solid ${C.line}`}}>
          {term ? [C.red, C.amber, C.green].map((c, i) => <div key={i} style={{width: s * 0.45, height: s * 0.45, borderRadius: 99, background: rgba(c, 0.7)}} />) : null}
          <div style={{fontFamily: MONO, fontSize: s * 0.68, fontWeight: 700, color: C.dim, marginLeft: term ? 6 : 0, whiteSpace: 'nowrap'}}>{title}</div>
        </div> : null}
        <div style={{padding: `${s * 0.45}px ${s * 0.7}px`, position: 'relative'}}>{children}</div>
      </div>
    </In>
  );

// ---------------------------------------------------------------- the padlock legend
export type LockKind = 'g' | 'o' | 's';
export const LOCK: Record<LockKind, {c: string; t: string; open: number}> = {
  g: {c: C.green, t: 'installed Kani', open: 1},
  o: {c: C.orange, t: '-Z unstable-options', open: 0},
  s: {c: C.slate, t: "Kani's source", open: 0},
};
/** A small padlock of one kind, inline. */
export const Lk: React.FC<{k: LockKind; s?: number; style?: React.CSSProperties}> = ({k, s = 26, style}) => (
  <span style={{display: 'inline-block', position: 'relative', width: s, height: s * 1.2, verticalAlign: 'middle', ...style}}>
    <Padlock x={0} y={0} s={s} open={LOCK[k].open} c={LOCK[k].c} />
  </span>
);
/** The docked legend, top right: three padlocks with their meanings. */
export const Legend: React.FC<{at?: K; lit?: LockKind[]}> = ({at = 0, lit}) => {
  const S = useS();
  if (!S.on(at)) return null;
  return (
    <div style={{position: 'absolute', left: 1560, top: 34, opacity: S.lin(at, 12), display: 'flex', flexDirection: 'column', gap: 2}}>
      {(['g', 'o', 's'] as LockKind[]).map(k => (
        <div key={k} style={{display: 'flex', alignItems: 'center', gap: 8, opacity: lit && !lit.includes(k) ? 0.35 : 1}}>
          <Lk k={k} s={17} />
          <span style={{fontFamily: k === 'o' ? MONO : FONT, fontSize: 17, fontWeight: 700, color: LOCK[k].c, whiteSpace: 'nowrap'}}>{LOCK[k].t}</span>
        </div>
      ))}
    </div>
  );
};
/** A command chip that wears its padlock. */
export const Cmd: React.FC<{k: LockKind; s?: number; children?: React.ReactNode; style?: React.CSSProperties}> = ({k, s = 24, children, style}) => (
  <span style={{display: 'inline-flex', alignItems: 'center', gap: s * 0.45, fontFamily: MONO, fontSize: s, color: C.text, background: '#0b0c10', border: `2px solid ${rgba(LOCK[k].c, 0.6)}`, borderRadius: 10, padding: `${s * 0.22}px ${s * 0.5}px`, whiteSpace: 'pre', ...style}}>
    <Lk k={k} s={s * 0.8} />{children}
  </span>
);

// ---------------------------------------------------------------- the pipeline strip
export const STATIONS = ['kani', "Kani's compiler", 'CBMC', 'report'];
const ST_C = [C.teal, C.teal, C.slate, C.green];
/** Four stations joined by arrows. Full size: 200 × 92 boxes, 30 apart (890 wide). lit: the station shown. */
export const Strip: React.FC<{x: number; y: number; scale?: number; lit?: number; o?: number; sub?: boolean}> = ({x, y, scale = 1, lit = -1, o = 1, sub = true}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `scale(${scale})`, transformOrigin: '0 0', opacity: o, width: 890, height: 92}}>
    {STATIONS.map((t, i) => (
      <React.Fragment key={i}>
        <div style={{position: 'absolute', left: i * 230, top: 0, width: 200, height: 92, boxSizing: 'border-box', borderRadius: 16, border: `3px solid ${rgba(ST_C[i], lit < 0 || lit === i ? 0.95 : 0.35)}`, background: rgba(ST_C[i], lit === i ? 0.3 : 0.1), display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: i === 0 || i === 2 ? MONO : FONT, fontSize: 28, fontWeight: 700, color: lit < 0 || lit === i ? C.text : C.dim, textAlign: 'center', lineHeight: 1.1}}>
          {t}{sub && i === 1 ? <span style={{fontFamily: FONT, fontSize: 18, fontWeight: 600, color: C.dim, marginTop: 4}}>built on rustc</span> : null}
        </div>
        {i < 3 ? <svg style={{position: 'absolute', left: i * 230 + 198, top: 30}} width={36} height={32}><path d="M2,16 H26 M18,7 L28,16 L18,25" fill="none" stroke={C.dim} strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" /></svg> : null}
      </React.Fragment>
    ))}
  </div>
);
/** The breadcrumb: the strip shrunk to the top edge. */
export const CRUMB = {x: 860, y: 40, scale: 0.5};
export const Crumb: React.FC<{lit: number}> = ({lit}) => <Strip x={CRUMB.x} y={CRUMB.y} scale={CRUMB.scale} lit={lit} sub={false} />;

// ---------------------------------------------------------------- the t.rs panel
export const TP = {x: 100, y: 190, w: 760, s: 24};
export const TPanel: React.FC<{at?: K; hl?: PHL[]; children?: React.ReactNode; dimAll?: number}> = ({at = 0, hl, children, dimAll}) => (
  <Src x={TP.x} y={TP.y} w={TP.w} s={TP.s} title="t.rs · for example" lines={T_RS} at={at} hl={hl} dimAll={dimAll}>{children}</Src>
);

// ---------------------------------------------------------------- the blurred asm! block
/** The cold open's harness, with lines 2–4 (the unsafe block) blurred by `amt` (0..1). */
export const AsmPanel: React.FC<{x: number; y: number; w: number; s?: number; amt: number; lines?: PL[]; title?: string; at?: K; blk?: [number, number]; children?: React.ReactNode}> =
  ({x, y, w, s = 26, amt, lines = ASM_REACH, title = 'tests/expected/report/unsupported/reachable/test.rs', at = 0, blk = [1, 3], children}) => {
    const g = geo(s, true);
    const top = ly(s, blk[0]), hh = (blk[1] - blk[0] + 1) * g.lh;
    const bw = w - 8;
    return (
      <Src x={x} y={y} w={w} s={s} title={title} lines={lines} at={at}>
        {amt > 0.01 ? (
          <Fx x={2} y={top} w={bw} h={hh} effects={[blur({radius: 10 * amt})]}>
            <div style={{position: 'absolute', inset: 0, background: '#111318'}}>
              {lines.slice(blk[0], blk[1] + 1).map((ln, i) => (
                <div key={i} style={{position: 'absolute', left: -2, top: i * g.lh, height: g.lh, width: '100%'}}>
                  {ln.m ? <div style={{position: 'absolute', left: s * 0.35, top: g.lh * 0.14, width: s * 0.22, height: g.lh * 0.72, borderRadius: 3, background: MODE[ln.m]}} /> : null}
                  <div style={{fontFamily: MONO, fontSize: s, lineHeight: `${g.lh}px`, whiteSpace: 'pre', color: C.text, paddingLeft: g.padL}}>{paintRust(ln.t, 'b' + i)}</div>
                </div>
              ))}
            </div>
          </Fx>
        ) : null}
        {children}
      </Src>
    );
  };

// ---------------------------------------------------------------- the back of the stamp
/** The report card on the back of the FAILED stamp: tested · measured · sound, plus an optional fourth line. */
export const BOXES = ['tested', 'measured', 'sound'];
export const ReportCard: React.FC<{w?: number; ticks?: number[]; seen?: number}> = ({w = 560, ticks = [0, 0, 0], seen = 0}) => (
  <div style={{width: w, boxSizing: 'border-box', borderRadius: 18, background: '#f3efe6', border: `5px solid ${C.red}`, padding: '26px 34px', boxShadow: '0 22px 54px rgba(0,0,0,0.55)'}}>
    <div style={{fontFamily: MONO, fontSize: 22, fontWeight: 700, color: '#7a6f5c', letterSpacing: 2, marginBottom: 14}}>REPORT · KANI</div>
    {BOXES.map((b, i) => <Row key={b} t={b} p={ticks[i]} />)}
    {seen > 0 ? <div style={{opacity: Math.min(1, seen * 2)}}><Row t="seen" p={Math.max(0, seen * 2 - 1)} small /></div> : null}
  </div>
);
const Row: React.FC<{t: string; p: number; small?: boolean}> = ({t, p, small}) => {
  const s = small ? 34 : 44;
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 18, margin: '8px 0'}}>
      <svg width={s} height={s}><rect x={3} y={3} width={s - 6} height={s - 6} rx={6} fill="none" stroke="#2a2d35" strokeWidth={3.5} />
        {p > 0 ? <path d={`M${s * 0.22},${s * 0.52} L${s * 0.43},${s * 0.74} L${s * 0.82},${s * 0.28}`} fill="none" stroke="#1f9d5b" strokeWidth={s * 0.12} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="100" strokeDashoffset={100 * (1 - p)} /> : null}
      </svg>
      <span style={{fontFamily: FONT, fontSize: small ? 30 : 40, fontWeight: 800, color: '#2a2d35'}}>{t}</span>
    </div>
  );
};

// ---------------------------------------------------------------- small helpers
export const Cap: React.FC<{at: K; d?: number; y?: number; x?: number; w?: number; c?: string; s?: number; out?: K; children?: React.ReactNode}> = ({at, d = 0, y = 930, x = 100, w = 1720, c = C.text, s = 34, out, children}) => (
  <In at={at} d={d} x={x} y={y} w={w} from="up" out={out}><T s={s} w={700} c={c} center>{children}</T></In>
);
export const bell = (p: number) => Math.max(0, Math.sin(Math.PI * Math.min(1, Math.max(0, p))));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export {CL, interpolate};
