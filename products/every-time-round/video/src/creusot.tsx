// Creusot copy of model-checked-rust/part6/video/src/kani.tsx (made by creusot-setup.mjs): contract attributes lilac,
// #[trusted] orange, ghost/proof macros teal; the checker box defaults to "Why3" (also exported as Prover).
// Kani pieces for Model-Checked Rust, adapted from the Verified Rust kit: the code card (Rust/Kani
// highlighting, the role gutter: c code under test, h harness, k contract), the terminal, the CBMC machine,
// verdict marks, the verification stamp, the padlock and the time chip. Positions are in the 1920×1080 frame.
import React from 'react';
import {interpolate} from 'remotion';
import {C, M, FONT, MONO, rgba, useS, CL, In} from './kit';

type K = string | number;
export type Mode = 'c' | 'h' | 'k' | 't' | '';
export const MODE: Record<string, string> = {c: C.blue, h: C.teal, k: C.violet, t: C.orange};

// ---------------------------------------------------------------- highlighting
const KW_RUST = new Set(['fn', 'let', 'mut', 'if', 'else', 'while', 'for', 'in', 'loop', 'break', 'continue', 'return', 'struct', 'enum', 'impl', 'trait', 'pub', 'use', 'mod', 'match', 'const', 'static', 'type', 'where', 'self', 'Self', 'as', 'unsafe', 'move', 'ref', 'true', 'false', 'crate', 'super', 'dyn']);
const LILAC = new Set(['any', 'any_where', 'bounded_any', 'Arbitrary']);
const TYPES = /^(i8|i16|i32|i64|i128|isize|u8|u16|u32|u64|u128|usize|bool|char|str|String|Vec|Option|Some|None|Result|Ok|Err|Box|Header|AtomicU32|Mutex)$/;

/** Colours one line of Rust with Kani's roles: kani::any and friends lilac, attributes and kani:: calls teal,
    kani::assume gold, macros (assert!) bold. `plain` gives uncoloured code. */
export const paintRust = (ln: string, key: React.Key, plain?: boolean): React.ReactNode[] => {
  if (plain) return [ln];
  const out: React.ReactNode[] = [];
  const ci = ln.indexOf('//');
  const code = ci >= 0 ? ln.slice(0, ci) : ln, com = ci >= 0 ? ln.slice(ci) : '';
  const re = /("[^"]*"|#!?\[[^\]]*\]|kani::[A-Za-z_]+|[A-Za-z_][A-Za-z0-9_]*!?|0x[0-9A-Fa-f]+|\d[\d_]*(?:u8|u16|u32|u64|usize)?|[^\sA-Za-z0-9_"#]+|\s+)/g;
  let m: RegExpExecArray | null, n = 0;
  while ((m = re.exec(code))) {
    const t = m[0];
    let c: string | undefined, w: number | undefined;
    if (t.startsWith('"')) c = '#b5d99c';
    else if (t.startsWith('#')) { const tr = /trusted/.test(t), ct = /requires|ensures|invariant|variant|logic|predicate|law|check|DeepModel|open|bitwise|erasure|maintains|terminates/.test(t); c = tr ? C.orange : ct ? C.violet : C.dim; w = tr || ct ? 700 : undefined; }
    else if (t.startsWith('kani::')) { const f = t.slice(6); c = LILAC.has(f) ? C.violet : f === 'assume' ? C.gold : C.teal; w = 700; }
    else if (/^\d|^0x/.test(t)) c = '#f2c38b';
    else if (/^(snapshot|proof_assert|ghost|pearlite|seq|ghost_let)!$/.test(t)) c = C.teal, w = 800;
    else if (t.endsWith('!')) c = C.text, w = 800;
    else if (KW_RUST.has(t)) c = '#d6a8e8';
    else if (TYPES.test(t)) c = '#e6c07b';
    out.push(c ? <span key={`${key}-${n++}`} style={{color: c, fontWeight: w}}>{t}</span> : t);
  }
  if (com) out.push(<span key={`${key}-c`} style={{color: rgba(C.dim, 0.85), fontStyle: 'italic'}}>{com}</span>);
  return out;
};

// ---------------------------------------------------------------- code card
export type Ln = string | {t: string; m?: Mode; at?: K; out?: K; c?: string; dim?: K};
export type CHL = {at: K; a: number; b: number; c?: string; until?: K};
export type CMark = {at: K; line: number; a: number; b: number; c?: string; wave?: boolean; out?: K};

/**
 * A code card. lines: strings or {t, m (mode for the gutter bar), at (appears), out (fades and closes up),
 * c (whole-line colour), dim (dims)}. hl lights lines a..b (1-based) from `at` until the next hl or `until`.
 * marks underline columns a..b (0-based, end exclusive) of a line (1-based). erase: every spec/proof line
 * (m 's' or 'p') fades and closes up from that key: ghost erasure. gut shows the mode gutter.
 */
export const CodeCard: React.FC<{
  x: number; y: number; w: number; s?: number; title?: React.ReactNode; lines: Ln[]; gut?: boolean; plain?: boolean;
  at?: K; d?: number; out?: K; hl?: CHL[]; marks?: CMark[]; erase?: K; border?: string; style?: React.CSSProperties; from?: any;
}> = ({x, y, w, s = 26, title, lines, gut, plain, at = 0, d = 0, out, hl = [], marks = [], erase, border = C.line, style, from = 'up'}) => {
  const S = useS();
  const L = lines.map(l => (typeof l === 'string' ? {t: l} : l)) as Exclude<Ln, string>[];
  const lh = s * 1.45;
  let cur: CHL | null = null;
  hl.forEach(h => { if (S.on(h.at) && (h.until === undefined || !S.on(h.until))) cur = h; });
  const H = cur as CHL | null;
  const hp = H ? S.lin(H.at, 8) : 0;
  const er = erase === undefined ? 0 : S.ease(erase, 22);
  const cw = s * 0.6; // JetBrains Mono advance
  const padL = gut ? s * 1.1 : s * 0.8;
  return (
    <In at={at} d={d} out={out} x={x} y={y} w={w} from={from}>
      <div style={{boxSizing: 'border-box', width: '100%', borderRadius: 16, background: '#111318', border: `2px solid ${border}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)', overflow: 'hidden', ...style}}>
        {title ? <div style={{fontFamily: MONO, fontSize: s * 0.72, fontWeight: 700, color: C.dim, padding: `${s * 0.34}px ${s * 0.8}px`, borderBottom: `1px solid ${C.line}`, background: C.panel}}>{title}</div> : null}
        <div style={{padding: `${s * 0.5}px 0`, position: 'relative'}}>
          {L.map((ln, i) => {
            const show = ln.at === undefined ? 1 : S.ease(ln.at, 12);
            const gone = Math.max(ln.out === undefined ? 0 : S.ease(ln.out, 16), ln.m === 'k' ? er : 0);
            const vis = show * (1 - gone);
            const hgt = lh * (ln.at === undefined ? 1 : show) * (1 - gone);
            if (hgt < 0.5) return null;
            const inH = H && i + 1 >= H.a && i + 1 <= H.b;
            const hc = (H && H.c) || C.gold;
            const dm = ln.dim === undefined ? 1 : 1 - 0.6 * S.lin(ln.dim, 10);
            const op = (H ? (inH ? 1 : 1 - 0.55 * hp) : 1) * vis * dm;
            const mk = marks.filter(mm => mm.line === i + 1 && S.on(mm.at) && (mm.out === undefined || !S.on(mm.out)));
            return (
              <div key={i} style={{position: 'relative', height: hgt, overflow: 'hidden', opacity: op, background: inH ? rgba(hc, 0.12 * hp) : undefined}}>
                {gut && ln.m ? <div style={{position: 'absolute', left: s * 0.35, top: lh * 0.12, width: s * 0.22, height: lh * 0.76, borderRadius: 3, background: MODE[ln.m]}} /> : null}
                {inH ? <div style={{position: 'absolute', left: 0, top: 0, width: 5, height: '100%', background: rgba(hc, hp)}} /> : null}
                <div style={{fontFamily: MONO, fontSize: s, lineHeight: `${lh}px`, whiteSpace: 'pre', color: ln.c || C.text, paddingLeft: padL}}>
                  {ln.c ? ln.t || ' ' : paintRust(ln.t || ' ', i, plain)}
                </div>
                {mk.map((mm, j) => {
                  const p = S.ease(mm.at, 10);
                  const x0 = padL + mm.a * cw, ww = (mm.b - mm.a) * cw * p;
                  const col = mm.c || M.bad;
                  return mm.wave
                    ? <svg key={j} style={{position: 'absolute', left: x0, top: lh * 0.82, overflow: 'visible'}} width={Math.max(1, ww)} height={8}><path d={`M0,4 ${Array.from({length: Math.ceil(ww / 8)}, (_, q) => `Q${q * 8 + 2},${q % 2 ? 8 : 0} ${q * 8 + 4},4 T${q * 8 + 8},4`).join(' ')}`} fill="none" stroke={col} strokeWidth={2.5} /></svg>
                    : <div key={j} style={{position: 'absolute', left: x0, top: lh * 0.86, width: ww, height: 3.5, borderRadius: 2, background: col}} />;
                })}
              </div>
            );
          })}
        </div>
      </div>
    </In>
  );
};

// ---------------------------------------------------------------- terminal
export type TRow = {t: string; c?: string; at?: K; cmd?: boolean; out?: K};
/** A terminal. Command rows (cmd) type themselves in after their key; other rows appear whole. */
export const Term: React.FC<{x: number; y: number; w: number; s?: number; rows: TRow[]; at?: K; d?: number; out?: K; title?: string}> = ({x, y, w, s = 24, rows, at = 0, d = 0, out, title = 'terminal'}) => {
  const S = useS();
  return (
    <In at={at} d={d} out={out} x={x} y={y} w={w}>
      <div style={{boxSizing: 'border-box', width: '100%', borderRadius: 14, background: '#0b0c10', border: `2px solid ${C.line}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)', overflow: 'hidden'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 8, padding: `${s * 0.3}px ${s * 0.6}px`, background: C.panel, borderBottom: `1px solid ${C.line}`}}>
          {[C.red, C.amber, C.green].map((c, i) => <div key={i} style={{width: s * 0.45, height: s * 0.45, borderRadius: 99, background: rgba(c, 0.7)}} />)}
          <div style={{fontFamily: MONO, fontSize: s * 0.65, color: C.dim, marginLeft: 8}}>{title}</div>
        </div>
        <div style={{padding: `${s * 0.5}px ${s * 0.7}px`}}>
          {rows.map((r, i) => {
            if (r.at !== undefined && !S.on(r.at)) return null;
            if (r.out !== undefined && S.on(r.out)) return null;
            const typed = r.cmd ? Math.round(r.t.length * (r.at === undefined ? 1 : S.lin(r.at, Math.max(8, r.t.length * 1.2)))) : r.t.length;
            return (
              <div key={i} style={{fontFamily: MONO, fontSize: s, lineHeight: 1.45, whiteSpace: 'pre', color: r.c || (r.cmd ? C.text : '#c9ced8')}}>
                {r.cmd ? <span style={{color: C.green}}>$ </span> : null}{r.t.slice(0, typed)}
              </div>
            );
          })}
        </div>
      </div>
    </In>
  );
};

// ---------------------------------------------------------------- results line and error block
/** Kani's summary: ` ** N of M failed` then the verification line, coloured by outcome. */
export const Results: React.FC<{n: number; of: number; extra?: string; s?: number}> = ({n, of, extra, s = 24}) => (
  <span style={{fontFamily: MONO, fontSize: s, whiteSpace: 'pre'}}>
    <span style={{color: n ? M.bad : M.ok, fontWeight: 700}}>{` ** ${n} of ${of} failed${extra ? ' ' + extra : ''}`}</span>
  </span>
);

/** A compiler message cut to its key lines: `error: msg`, the source line, the caret line with an
    optional label, and optionally the results line. caret = [column, length] in the source line. */
export const ErrBlock: React.FC<{x: number; y: number; w: number; s?: number; msg: string; src?: string; caret?: [number, number]; label?: string; kind?: 'error' | 'warning' | 'note'; results?: [number, number]; at?: K; d?: number; out?: K; extra?: {t: string; c?: string}[]}> =
  ({x, y, w, s = 22, msg, src, caret, label, kind = 'error', results, at = 0, d = 0, out, extra = []}) => {
    const col = kind === 'error' ? M.bad : kind === 'warning' ? C.amber : C.dim;
    const row = (k: string, c: React.ReactNode) => <div key={k} style={{fontFamily: MONO, fontSize: s, lineHeight: 1.45, whiteSpace: 'pre', color: '#c9ced8'}}>{c}</div>;
    return (
      <In at={at} d={d} out={out} x={x} y={y} w={w}>
        <div style={{boxSizing: 'border-box', width: '100%', borderRadius: 12, background: '#0b0c10', border: `2px solid ${rgba(col, 0.6)}`, padding: `${s * 0.6}px ${s * 0.8}px`, boxShadow: '0 14px 36px rgba(0,0,0,0.5)'}}>
          {row('m', <><span style={{color: col, fontWeight: 700}}>{kind}</span><span style={{color: C.text, fontWeight: 700}}>: {msg}</span></>)}
          {src !== undefined ? row('s', <><span style={{color: C.blue}}>{'   | '}</span>{src}</>) : null}
          {caret ? row('c', <><span style={{color: C.blue}}>{'   | '}</span>{' '.repeat(caret[0])}<span style={{color: col, fontWeight: 700}}>{'^'.repeat(Math.max(1, caret[1]))}{label ? ' ' + label : ''}</span></>) : null}
          {extra.map((e, i) => row('x' + i, <span style={{color: e.c || '#c9ced8'}}>{e.t}</span>))}
          {results ? <div style={{marginTop: s * 0.4}}><Results n={results[0]} of={results[1]} s={s} /></div> : null}
        </div>
      </In>
    );
  };

// ---------------------------------------------------------------- verdict marks, padlock, mode chip
/** A small verdict mark: a check (ok), a cross (bad) or a question mark (q), drawn on a key. */
export const Mark: React.FC<{x: number; y: number; kind?: 'ok' | 'bad' | 'q'; s?: number; at?: K; d?: number; out?: K; label?: React.ReactNode}> = ({x, y, kind = 'ok', s = 54, at = 0, d = 0, out, label}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  if (out !== undefined && S.on(out)) return null;
  const p = S.ease(at, 12, d), sp = S.sp(at, d);
  const col = kind === 'ok' ? M.ok : kind === 'bad' ? M.bad : M.q;
  const path = kind === 'ok' ? `M${s * 0.22},${s * 0.52} L${s * 0.43},${s * 0.72} L${s * 0.8},${s * 0.3}` : kind === 'bad' ? `M${s * 0.28},${s * 0.28} L${s * 0.72},${s * 0.72} M${s * 0.72},${s * 0.28} L${s * 0.28},${s * 0.72}` : '';
  return (
    <div style={{position: 'absolute', left: x, top: y, display: 'flex', alignItems: 'center', gap: 12, transform: `scale(${0.7 + 0.3 * sp})`, transformOrigin: 'left center'}}>
      <svg width={s} height={s}>
        <circle cx={s / 2} cy={s / 2} r={s / 2 - 3} fill={rgba(col, 0.15)} stroke={col} strokeWidth={3} />
        {kind === 'q' ? <text x={s / 2} y={s * 0.7} textAnchor="middle" fill={col} fontFamily={FONT} fontWeight={800} fontSize={s * 0.6}>?</text>
          : <path d={path} fill="none" stroke={col} strokeWidth={s * 0.1} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="100" strokeDashoffset={100 * (1 - p)} />}
      </svg>
      {label ? <span style={{fontFamily: FONT, fontSize: s * 0.5, fontWeight: 700, color: col, opacity: p, whiteSpace: 'nowrap'}}>{label}</span> : null}
    </div>
  );
};

/** The orange padlock that marks trusted, assumed or unverified things. */
export const Padlock: React.FC<{x: number; y: number; s?: number; open?: number; c?: string}> = ({x, y, s = 40, open = 0, c = M.tr}) => (
  <svg style={{position: 'absolute', left: x, top: y, overflow: 'visible'}} width={s} height={s * 1.2}>
    <path d={`M${s * 0.25},${s * 0.55} V${s * 0.35} A${s * 0.25},${s * 0.25} 0 0 1 ${s * 0.75},${s * 0.35} V${s * 0.55}`} fill="none" stroke={c} strokeWidth={s * 0.11} transform={`translate(0 ${-open * s * 0.2})`} />
    <rect x={s * 0.1} y={s * 0.52} width={s * 0.8} height={s * 0.6} rx={s * 0.1} fill={c} />
    <circle cx={s / 2} cy={s * 0.8} r={s * 0.08} fill={C.bg} />
  </svg>
);

// ---------------------------------------------------------------- the CBMC machine
/**
 * The checker: a slate-grey machine labelled CBMC with an intake slot on top and an output tray, and a small
 * SAT box inside when the video needs to say "solver". busy: [from, to] keys while its lamps run; verdict: the mark it puts out, on a key.
 */
export const CBMC: React.FC<{x: number; y: number; s?: number; at?: K; d?: number; out?: K; busy?: [K, K]; verdict?: {at: K; kind: 'ok' | 'bad' | 'q'; label?: string}; label?: string; sat?: React.ReactNode}> =
  ({x, y, s = 1, at = 0, d = 0, out, busy, verdict, label = 'Why3', sat}) => {
    const S = useS();
    const W = 260 * s, Hh = 200 * s;
    const running = busy ? S.on(busy[0]) && !S.on(busy[1]) : false;
    const blink = running ? (Math.floor(S.f / 5) % 3) : -1;
    return (
      <In at={at} d={d} out={out} x={x} y={y} w={W} h={Hh + 70 * s} from="pop">
        <div style={{position: 'absolute', left: W * 0.3, top: 0, width: W * 0.4, height: 16 * s, borderRadius: `${8 * s}px ${8 * s}px 0 0`, background: '#0b0c10', border: `2px solid ${M.z}`}} />
        <div style={{position: 'absolute', left: 0, top: 14 * s, width: W, height: Hh, borderRadius: 22 * s, background: 'linear-gradient(180deg, #4a5160, #353b47)', border: `3px solid ${M.z}`, boxShadow: '0 20px 50px rgba(0,0,0,0.55)'}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: sat ? Hh * 0.08 : Hh * 0.2, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: (sat ? 44 : 64) * s, color: '#e9ecf2', letterSpacing: 4}}>{label}</div>
          {sat ? <div style={{position: 'absolute', left: W * 0.22, width: W * 0.56, top: Hh * 0.36, height: Hh * 0.34, borderRadius: 10 * s, background: '#23272f', border: `2px solid ${rgba(C.slate, 0.8)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 26 * s, color: C.text}}>{sat}</div> : null}
          <div style={{position: 'absolute', left: 0, right: 0, bottom: Hh * 0.14, display: 'flex', justifyContent: 'center', gap: 16 * s}}>
            {[0, 1, 2].map(i => <div key={i} style={{width: 18 * s, height: 18 * s, borderRadius: 99, background: blink === i ? C.amber : '#262a33', boxShadow: blink === i ? `0 0 ${14 * s}px ${C.amber}` : undefined}} />)}
          </div>
        </div>
        {verdict && S.on(verdict.at) ? <Mark x={W / 2 - 30 * s} y={Hh + 26 * s} s={60 * s} kind={verdict.kind} at={verdict.at} label={verdict.label} /> : null}
      </In>
    );
  };

// ---------------------------------------------------------------- the contract card
export type CRow = {t: string; at?: K; c?: string; hl?: K};
/** The contract card: the signature on top, requires rows above a divider, ensures rows below. */
export const Contract: React.FC<{x: number; y: number; w: number; s?: number; sig?: string; req?: CRow[]; ens?: CRow[]; at?: K; d?: number; out?: K; topLabel?: React.ReactNode; botLabel?: React.ReactNode; litTop?: K; litBot?: K}> =
  ({x, y, w, s = 24, sig, req = [], ens = [], at = 0, d = 0, out, topLabel, botLabel, litTop, litBot}) => {
    const S = useS();
    const row = (r: CRow, i: number, k: string) => {
      if (r.at !== undefined && !S.on(r.at)) return null;
      const lit = r.hl !== undefined && S.on(r.hl);
      return <div key={k + i} style={{fontFamily: MONO, fontSize: s, lineHeight: 1.5, whiteSpace: 'pre', padding: `0 ${s * 0.6}px`, color: r.c || C.text, background: lit ? rgba(C.gold, 0.16) : undefined, opacity: r.at === undefined ? 1 : S.lin(r.at, 10)}}>{paintRust(r.t, k + i)}</div>;
    };
    const lt = litTop === undefined ? 0 : S.lin(litTop, 10), lb = litBot === undefined ? 0 : S.lin(litBot, 10);
    return (
      <In at={at} d={d} out={out} x={x} y={y} w={w}>
        <div style={{boxSizing: 'border-box', width: '100%', borderRadius: 14, background: '#f3efe6', overflow: 'hidden', boxShadow: '0 16px 40px rgba(0,0,0,0.5)', border: `3px solid ${C.violet}`}}>
          {sig ? <div style={{fontFamily: MONO, fontSize: s * 0.85, fontWeight: 700, color: '#2a2d35', padding: `${s * 0.35}px ${s * 0.6}px`, borderBottom: '2px solid #c9c2b2'}}>{sig}</div> : null}
          <div style={{background: rgba(C.gold, 0.35 * lt), padding: `${s * 0.25}px 0`}}>
            {topLabel ? <div style={{fontFamily: FONT, fontSize: s * 0.6, fontWeight: 800, letterSpacing: 1.5, textTransform: 'uppercase', color: '#6b5f45', padding: `0 ${s * 0.6}px`}}>{topLabel}</div> : null}
            <div style={{background: '#16181d', margin: `0 ${s * 0.3}px`, borderRadius: 8, padding: `${s * 0.2}px 0`}}>{req.length ? req.map((r, i) => row(r, i, 'r')) : <div style={{fontFamily: MONO, fontSize: s, color: C.dim, padding: `0 ${s * 0.6}px`}}>requires —</div>}</div>
          </div>
          <div style={{height: 3, background: '#c9c2b2'}} />
          <div style={{background: rgba(C.gold, 0.35 * lb), padding: `${s * 0.25}px 0`}}>
            {botLabel ? <div style={{fontFamily: FONT, fontSize: s * 0.6, fontWeight: 800, letterSpacing: 1.5, textTransform: 'uppercase', color: '#6b5f45', padding: `0 ${s * 0.6}px`}}>{botLabel}</div> : null}
            <div style={{background: '#16181d', margin: `0 ${s * 0.3}px`, borderRadius: 8, padding: `${s * 0.2}px 0`}}>{ens.length ? ens.map((r, i) => row(r, i, 'e')) : <div style={{fontFamily: MONO, fontSize: s, color: C.dim, padding: `0 ${s * 0.6}px`}}>ensures —</div>}</div>
          </div>
        </div>
      </In>
    );
  };

/** Fades a value in on a key, for inline use: <span style={{opacity: fadeIn(S, 's2')}}>. */
export const fadeIn = (S: ReturnType<typeof useS>, k: K, dur = 12) => S.lin(k, dur);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export {interpolate, CL};

// ---------------------------------------------------------------- stamp and time chip
/** The verdict stamp: `VERIFICATION:- SUCCESSFUL` / `FAILED`, with an optional summary line above. */
export const Stamp: React.FC<{x: number; y: number; ok: boolean; at?: K; d?: number; out?: K; s?: number; sum?: string; rot?: number}> = ({x, y, ok, at = 0, d = 0, out, s = 30, sum, rot = -3}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  if (out !== undefined && S.on(out)) return null;
  const p = S.sp(at, d, {damping: 11, stiffness: 190});
  const col = ok ? M.ok : M.bad;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `rotate(${rot}deg) scale(${1.5 - 0.5 * p})`, transformOrigin: 'left center', opacity: Math.min(1, p * 1.8)}}>
      <div style={{display: 'inline-block', border: `4px solid ${col}`, borderRadius: 12, padding: `${s * 0.3}px ${s * 0.6}px`, background: rgba(col, 0.1), fontFamily: MONO}}>
        {sum ? <div style={{fontSize: s * 0.7, color: col, whiteSpace: 'pre'}}>{sum}</div> : null}
        <div style={{fontSize: s, fontWeight: 700, color: col, whiteSpace: 'pre'}}>{`VERIFICATION:- ${ok ? 'SUCCESSFUL' : 'FAILED'}`}</div>
      </div>
    </div>
  );
};

/** The time chip: how long a run took, in rough words. pending shows a running clock face. */
export const TimeChip: React.FC<{x: number; y: number; t: React.ReactNode; at?: K; d?: number; out?: K; c?: string; s?: number; pending?: boolean}> = ({x, y, t, at = 0, d = 0, out, c = C.slate, s = 24, pending}) => {
  const S = useS();
  const ang = pending ? (S.f * 9) % 360 : 300;
  return (
    <In at={at} d={d} out={out} x={x} y={y} from="pop">
      <div style={{display: 'inline-flex', alignItems: 'center', gap: s * 0.4, padding: `${s * 0.2}px ${s * 0.6}px ${s * 0.2}px ${s * 0.3}px`, borderRadius: 999, background: rgba(c, 0.14), border: `2px solid ${rgba(c, 0.75)}`, whiteSpace: 'nowrap'}}>
        <svg width={s * 1.1} height={s * 1.1}><circle cx={s * 0.55} cy={s * 0.55} r={s * 0.45} fill="none" stroke={c} strokeWidth={2.5} /><line x1={s * 0.55} y1={s * 0.55} x2={s * 0.55 + Math.sin(ang * Math.PI / 180) * s * 0.32} y2={s * 0.55 - Math.cos(ang * Math.PI / 180) * s * 0.32} stroke={c} strokeWidth={2.5} strokeLinecap="round" /></svg>
        <span style={{fontFamily: FONT, fontSize: s, fontWeight: 700, color: c}}>{t}</span>
      </div>
    </In>
  );
};

export const Prover = CBMC;
