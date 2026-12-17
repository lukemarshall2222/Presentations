// Pause and Encode's recurring elements (outline header R1–R9) and shared helpers.
//   QCard / QScene  R1 question card (tag "Problem k of 6 · card j of m"), printed as it is read; + R2 ring (kit Ring)
//   QStrip          R3 the question shrunk to a strip along the top of a work frame
//   Answer, Wrong   R4 the green answer box; a red ✗ with its one-line reason
//   Banner          R5 the takeaway banner ("in plain words")
//   Toolkit         R6 a Toolkit card whose rows print one per phrase (the scene draws the device beside it)
//   Timecard        R7 the four-step strip, laid out as a timecard (intro; called back in the outro)
//   Pane            R8 the SML prompt pane: "- " input, "val it = … : …" replies, grey printed output, grey rejections
//   paintCode       R9 inks on code: 'a amber, 'b teal (and int literals blue, string literals green)
//   Listing         a code card that types in line by line, with an optional highlight bar
import React from 'react';
import {interpolate, Easing} from 'remotion';
import {C, FONT, MONO, rgba, useS, Ring, CL} from './kit';

export type K = string | number;
type SS = ReturnType<typeof useS>;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
/** eased progress 0..1 from a cue (0 before it) */
export const ez = (S: SS, k: K, dur = 18, d = 0) => (S.on(k, d) ? S.ease(k, dur, d) : 0);
export const lin = (S: SS, k: K, dur = 15, d = 0) => (S.on(k, d) ? S.lin(k, dur, d) : 0);
export const sp = (S: SS, k: K, d = 0, cfg?: {damping?: number; stiffness?: number; mass?: number}) => (S.on(k, d) ? S.sp(k, d, cfg) : 0);
/** 0 before k, 1 from k, back to 0 after j */
export const win = (S: SS, k: K, j: K, fade = 10, dk = 0, dj = 0) => lin(S, k, fade, dk) * (1 - lin(S, j, fade, dj));
/** characters of a string shown by a typewriter running from frame f0 to f1 */
export const typedN = (S: SS, len: number, f0: number, f1: number) => Math.round(len * clamp01((S.f - f0) / Math.max(1, f1 - f0)));

export const L = {
  left: 100, right: 1820, width: 1720,
  stripY: 112, stripH: 66,
  workTop: 206,
  bannerY: 948,
  ring: {x: 1752, y: 214},
};

// ================================================================ text helpers
export const Lab: React.FC<{x: number; y: number; c?: string; s?: number; w?: number; center?: boolean; right?: boolean; o?: number; mono?: boolean; wt?: number; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, c = C.text, s = 28, w, center, right, o = 1, mono, wt = 600, style, children}) => (
    o <= 0 ? null :
    <div style={{position: 'absolute', left: center && w === undefined ? x - 400 : right && w === undefined ? x - 800 : x, top: y, width: w ?? (center || right ? 800 : undefined), textAlign: center ? 'center' : right ? 'right' : undefined,
      fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: wt, color: c, whiteSpace: w ? undefined : 'pre', lineHeight: 1.25, opacity: o, ...style}}>{children}</div>
  );
/** inline mono run */
export const M: React.FC<{c?: string; children?: React.ReactNode}> = ({c = C.gold, children}) => <span style={{fontFamily: MONO, fontSize: '0.92em', color: c, fontWeight: 600}}>{children}</span>;
/** a tag marking an invented picture */
export const Illus: React.FC<{x: number; y: number; t?: string; o?: number}> = ({x, y, t = 'illustration', o = 1}) => (
  o <= 0 ? null :
  <div style={{position: 'absolute', left: x, top: y, opacity: o, fontFamily: FONT, fontSize: 18, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: C.dim, border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '2px 9px', whiteSpace: 'nowrap'}}>{t}</div>
);

// ================================================================ R9: code inks
export type Lang = 'sml' | 'c' | 'plain' | 'type';
const KW: Record<string, RegExp> = {
  sml: /^(val|fun|fn|let|in|end|datatype|type|of|if|then|else|case|and|andalso|orelse|raise|exception|handle|op|structure|signature|struct|sig|functor|where|as|not)$/,
  c: /^(int|char|void|return|struct|typedef|if|else|while|for|sizeof|const)$/,
};
/** Colours one line: keywords violet, 'a amber, 'b teal, int literals blue, string literals green, comments grey. */
export const paintCode = (ln: string, lang: Lang): React.ReactNode[] => {
  if (lang === 'plain') return [ln];
  const out: React.ReactNode[] = [];
  const re = lang === 'c'
    ? /(\/\*.*?\*\/|"[^"]*"|\d+|[A-Za-z_]\w*|\s+|.)/g
    : /(\(\*.*?\*\)|"[^"]*"|'[a-z]\w*|\d+|[A-Za-z_][\w']*|=>|->|:>|::|\s+|.)/g;
  let m: RegExpExecArray | null; let k = 0;
  const push = (t: string, c?: string, w?: number, it?: boolean) => out.push(<span key={k++} style={{color: c, fontWeight: w, fontStyle: it ? 'italic' : undefined}}>{t}</span>);
  while ((m = re.exec(ln))) {
    const t = m[0];
    if (/^(\(\*|\/\*)/.test(t)) push(t, C.dim, 500, true);
    else if (/^"/.test(t)) push(t, C.str);
    else if (/^\d/.test(t)) push(t, C.int);
    else if (t === "'a") push(t, C.tA, 700);
    else if (t === "'b") push(t, C.tB, 700);
    else if (lang === 'type' && t === 'int') push(t, C.int, 700);
    else if (lang === 'type' && t === 'string') push(t, C.str, 700);
    else if (lang !== 'type' && KW[lang] && KW[lang].test(t)) push(t, C.violet, 700);
    else if (/^(=>|->|:>)$/.test(t)) push(t, C.violet);
    else push(t);
  }
  return out;
};
export const cw = (s: number) => s * 0.6;              // JetBrains Mono advance
export const codeY = (y: number, s: number, i: number) => y + s * 0.55 + 2 + (i + 0.5) * s * 1.42;   // middle of line i (0-based)
export const codeX = (x: number, s: number, c: number) => x + 2 + s * 0.9 + c * s * 0.6;
/** show(i) for a Listing whose text types in from frame f0 to f1, in proportion to each line's length. */
export const typeIn = (S: SS, code: string, f0: number, f1: number) => {
  const lines = code.split('\n');
  const tot = lines.reduce((a, l) => a + Math.max(1, l.length), 0);
  const n = tot * clamp01((S.f - f0) / Math.max(1, f1 - f0));
  let acc = 0;
  const starts = lines.map(l => { const a = acc; acc += Math.max(1, l.length); return a; });
  return (i: number) => clamp01((n - starts[i]) / Math.max(1, lines[i].length));
};
export type LHL = {at: K; a: number; b: number; c?: string; until?: K};
/** A code card. show(i) (0-based) gives the fraction of line i typed; hl lights lines a..b (1-based) from a cue. scroll shifts lines up. */
export const Listing: React.FC<{x: number; y: number; w: number; h?: number; s?: number; code: string; lang?: Lang; hl?: LHL[]; o?: number; color?: string; show?: (i: number) => number; scroll?: number; title?: string; style?: React.CSSProperties}> =
  ({x, y, w, h, s = 26, code, lang = 'sml', hl = [], o = 1, color = C.steel, show, scroll = 0, title, style}) => {
    const S = useS();
    const lines = code.split('\n');
    let cur: LHL | null = null;
    hl.forEach(hh => { if (S.on(hh.at) && !(hh.until !== undefined && S.on(hh.until))) cur = hh; });
    const ch = cur as LHL | null;
    const p = ch ? S.lin(ch.at, 8) : 0;
    if (o <= 0) return null;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, boxSizing: 'border-box', borderRadius: 14, background: '#0b1626', border: `2px solid ${rgba(color, 0.4)}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)', overflow: 'hidden', ...style}}>
        {title ? <div style={{fontFamily: FONT, fontSize: 18, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: C.dim, padding: '6px 18px', borderBottom: `1px solid ${rgba(C.line, 0.9)}`, background: rgba(C.panel2, 0.9)}}>{title}</div> : null}
        <div style={{padding: `${s * 0.55}px 0`, transform: `translateY(${-scroll * s * 1.42}px)`}}>
          {lines.map((ln, i) => {
            const inHL = ch && i + 1 >= ch.a && i + 1 <= ch.b;
            const hc = (ch && ch.c) || C.gold;
            const frac = show ? clamp01(show(i)) : 1;
            const t = frac >= 1 ? ln : ln.slice(0, Math.round(ln.length * frac));
            return (
              <div key={i} style={{fontFamily: MONO, fontSize: s, lineHeight: 1.42, whiteSpace: 'pre', color: C.text, opacity: (frac > 0 ? (ch ? (inHL ? 1 : 1 - 0.5 * p) : 1) : 0) * clamp01(1 - (scroll - i)), padding: `0 ${s * 0.9}px`, borderLeft: `6px solid ${inHL ? rgba(hc, p) : 'transparent'}`, marginLeft: -4, background: inHL ? rgba(hc, 0.12 * p) : undefined}}>
                {paintCode(t || ' ', lang)}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

// ================================================================ R8: the SML prompt pane
export type PL = {t: string; at?: K; d?: number; kind?: 'in' | 'out' | 'rej' | 'reply' | 'shell'; dur?: number};
/** Splits "- expr;    val it = v : t" into the typed input and the reply (also "uncaught exception …"). */
const splitReply = (t: string): [string, string] => {
  const m = /^(.*?;)(\s+)(val .*)$/.exec(t);
  return m ? [m[1] + m[2], m[3]] : [t, ''];
};
/** R8: SML/NJ-style pane. Input after "- " types in from its cue; the reply prints whole when the input is done.
    kind 'out' = printed output (grey), 'rej' = a rejected program as a grey comment, 'reply' = a reply on its own line. */
export const Pane: React.FC<{x: number; y: number; w: number; h?: number; s?: number; lines: PL[]; o?: number; title?: string; c?: boolean}> =
  ({x, y, w, h, s = 24, lines, o = 1, title = 'SML', c}) => {
    const S = useS();
    if (o <= 0) return null;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, boxSizing: 'border-box', borderRadius: 14, background: '#060c16', border: `2px solid ${rgba(C.steelD, 0.7)}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)', overflow: 'hidden'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 8, padding: '6px 14px', borderBottom: `1px solid ${rgba(C.line, 0.9)}`, background: rgba(C.panel2, 0.8)}}>
          {[C.red, C.gold, C.green].map((k, i) => <div key={i} style={{width: 11, height: 11, borderRadius: 6, background: rgba(k, 0.7)}} />)}
          <div style={{marginLeft: 8, fontFamily: FONT, fontSize: 17, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: C.dim}}>{title}</div>
        </div>
        <div style={{padding: `${s * 0.45}px 0`}}>
          {lines.map((l, i) => {
            const f0 = l.at === undefined ? -999 : S.at(l.at, l.d || 0);
            const st: React.CSSProperties = {fontFamily: MONO, fontSize: s, lineHeight: 1.42, whiteSpace: 'pre', padding: `0 ${s * 0.75}px`};
            if (S.f < f0) return <div key={i} style={st}>{' '}</div>;
            const kind = l.kind || (l.t.startsWith('- ') ? 'in' : l.t.startsWith('$ ') ? 'shell' : 'out');
            if (kind === 'out' || kind === 'rej' || kind === 'reply') {
              const pp = l.at === undefined ? 1 : S.lin(l.at, 6, l.d || 0);
              return <div key={i} style={{...st, opacity: pp, color: kind === 'reply' ? C.steelL : C.dim, fontStyle: kind === 'rej' ? 'italic' : undefined, fontWeight: kind === 'reply' ? 600 : 500}}>{kind === 'reply' ? paintCode(l.t, 'type') : l.t}</div>;
            }
            const [inp, rep] = splitReply(l.t);
            const dur = l.dur ?? Math.min(26, 6 + inp.length * 0.7);
            const n = l.at === undefined ? inp.length : typedN(S, inp.length, f0, f0 + dur);
            const shown = inp.slice(0, n);
            const done = l.at === undefined || S.f >= f0 + dur + 3;
            const pm = kind === 'shell' ? '$ ' : '- ';
            return (
              <div key={i} style={st}>
                <span style={{color: C.dim}}>{shown.slice(0, 2)}</span>
                <span style={{color: kind === 'shell' ? '#cfe3d4' : C.text}}>{kind === 'shell' ? shown.slice(2) : paintCode(shown.slice(2), c ? 'c' : 'sml')}</span>
                {rep && done ? <span style={{color: C.steelL, fontWeight: 600}}>{paintCode(rep, 'type')}</span> : null}
                {void pm}
              </div>
            );
          })}
        </div>
      </div>
    );
  };
/** Pane lines from a listing in check/listings.txt, each arriving on its own cue (undefined = there from the start). */
export const paneLines = (text: string, at: (K | undefined)[], d: number[] = []): PL[] =>
  text.split('\n').map((t, i) => ({t, at: at[i] ?? at[at.length - 1], d: d[i] ?? 0, kind: /^\s*\(\*/.test(t) ? 'rej' : t.startsWith('- ') ? 'in' : t.startsWith('$ ') ? 'shell' : /^val /.test(t) ? 'reply' : 'out'}));

// ================================================================ R1, R2: the question
export type Seg = string | {t: string; c?: string; mono?: boolean; b?: boolean};
const segLen = (s: Seg) => typeof s === 'string' ? s.length : s.t.length;
export const SegText: React.FC<{segs: Seg[]; n?: number}> = ({segs, n = 1e9}) => {
  let left = n;
  return <>{segs.map((sg, i) => {
    const o = typeof sg === 'string' ? {t: sg} as {t: string; c?: string; mono?: boolean; b?: boolean} : sg;
    const shown = o.t.slice(0, Math.max(0, left)); left -= o.t.length;
    const rest = o.t.slice(shown.length);
    const st: React.CSSProperties = {fontFamily: o.mono ? MONO : undefined, fontSize: o.mono ? '0.88em' : undefined, color: o.c ?? (o.mono ? C.gold : undefined), fontWeight: o.b ? 800 : undefined};
    return <React.Fragment key={i}><span style={st}>{shown}</span><span style={{...st, opacity: 0}}>{rest}</span></React.Fragment>;
  })}</>;
};
export type QProps = {k: number; card?: number; cards?: number; text: Seg[]; end?: K; s?: number; w?: number; y?: number; code?: string; lang?: Lang; codeS?: number; after?: Seg[]; code2?: string; children?: React.ReactNode};
export const tagText = (k: number, card?: number, cards?: number) => `Problem ${k} of 6` + (card ? ` · card ${card} of ${cards}` : '');
/** R1: deals in, prints its text (then its code, then any text after the code) from frame 8 to the {try} cue, then is still. */
export const QCard: React.FC<QProps> = ({k, card, cards, text, end = 'try', s = 42, w = 1440, y = 150, code, lang = 'sml', codeS = 26, after, code2, children}) => {
  const S = useS();
  const deal = S.sp(0, 0, {damping: 15, stiffness: 110});
  const codeLines = code ? code.split('\n') : [];
  const code2Lines = code2 ? code2.split('\n') : [];
  const lt = text.reduce((a, b) => a + segLen(b), 0);
  const lc = codeLines.join('').length * 0.35;     // code prints faster than prose
  const la = (after || []).reduce((a, b) => a + segLen(b), 0);
  const lc2 = code2Lines.join('').length * 0.35;
  const tot = lt + lc + la + lc2;
  const f0 = 10, f1 = Math.max(f0 + 10, S.at(end, -6));
  const n = tot * clamp01((S.f - f0) / (f1 - f0));
  const nt = Math.min(lt, n), nc = clamp01((n - lt) / Math.max(1, lc)), na = Math.max(0, n - lt - lc), nc2 = clamp01((n - lt - lc - la) / Math.max(1, lc2));
  const x = 100;
  const codeBox = (lines: string[], frac: number, lng: Lang) => (
    <div style={{marginTop: 20, fontFamily: MONO, fontSize: codeS, lineHeight: 1.42, whiteSpace: 'pre', color: C.text, padding: '14px 22px', borderRadius: 12, background: '#0b1626', border: `1.5px solid ${rgba(C.line, 0.9)}`}}>
      {lines.map((ln, i) => {
        const tot2 = lines.join('').length; let acc = 0; for (let j = 0; j < i; j++) acc += lines[j].length;
        const nn = frac * tot2 - acc; const t = ln.slice(0, Math.max(0, Math.round(nn)));
        return <div key={i} style={{opacity: nn > 0 || ln === '' ? 1 : 0}}>{paintCode(t || ' ', lng)}</div>;
      })}
    </div>
  );
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: clamp01(deal * 1.6), transform: `translate(${(1 - deal) * -200}px, ${(1 - deal) * 30}px) rotate(${(1 - deal) * -3}deg)`, transformOrigin: '0 0'}}>
      <div style={{boxSizing: 'border-box', width: '100%', borderRadius: 22, padding: '28px 46px 34px', background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(C.gold, 0.4)}`, borderTop: `8px solid ${C.gold}`, boxShadow: '0 30px 70px rgba(0,0,0,0.5)'}}>
        <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 800, letterSpacing: 2.5, textTransform: 'uppercase', color: C.gold, marginBottom: 16}}>
          {`Problem ${k} of 6`}{card ? <span style={{color: C.dim}}>{` · card ${card} of ${cards}`}</span> : null}
        </div>
        <div style={{fontFamily: FONT, fontSize: s, fontWeight: 600, lineHeight: 1.32, color: C.text}}><SegText segs={text} n={nt} /></div>
        {code ? codeBox(codeLines, nc, lang) : null}
        {after ? <div style={{marginTop: 18, fontFamily: FONT, fontSize: s, fontWeight: 600, lineHeight: 1.32, color: C.text}}><SegText segs={after} n={na} /></div> : null}
        {code2 ? codeBox(code2Lines, nc2, 'sml') : null}
        {children}
      </div>
    </div>
  );
};
export const QScene: React.FC<QProps> = props => (
  <>
    <QCard {...props} />
    <Ring x={L.ring.x} y={L.ring.y} r={64} />
  </>
);

// ================================================================ R3: the question strip
export const QStrip: React.FC<{k: number; card?: number; cards?: number; text: React.ReactNode; shrink?: boolean}> = ({k, card, cards, text, shrink}) => {
  const S = useS();
  const p = shrink ? interpolate(S.f, [2, 22], [0, 1], {...CL, easing: Easing.bezier(0.3, 0.6, 0.2, 1)}) : 1;
  const top = lerp(150, L.stripY, p), left = lerp(100, L.left, p), w = lerp(1440, L.width, p), h = lerp(360, L.stripH, p);
  return (
    <div style={{position: 'absolute', left, top, width: w, height: h, boxSizing: 'border-box', borderRadius: lerp(22, 14, p), background: rgba(C.panel2, lerp(1, 0.92, p)), border: `2px solid ${rgba(C.gold, 0.4)}`, borderLeft: `${lerp(2, 8, p)}px solid ${C.gold}`, borderTop: `${lerp(8, 2, p)}px solid ${p < 0.5 ? C.gold : rgba(C.gold, 0.4)}`, display: 'flex', alignItems: 'center', gap: 22, padding: '0 24px', overflow: 'hidden'}}>
      <div style={{fontFamily: FONT, fontSize: 19, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: C.gold, whiteSpace: 'nowrap', opacity: p}}>{`P${k}` + (card ? ` · ${card}/${cards}` : '')}</div>
      <div style={{fontFamily: FONT, fontSize: lerp(36, 26, p), fontWeight: 600, color: C.text, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', opacity: 0.35 + 0.65 * p}}>{text}</div>
    </div>
  );
};

// ================================================================ R4
export const Answer: React.FC<{x: number; y: number; w: number; at: K; d?: number; s?: number; k?: string; children?: React.ReactNode}> = ({x, y, w, at, d = 0, s = 28, k = 'Answer', children}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const q = S.sp(at, d, {damping: 11, stiffness: 160, mass: 0.8});
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, transform: `translateY(${(1 - q) * -60}px) scale(${0.92 + 0.08 * q})`, opacity: clamp01(q * 2), boxSizing: 'border-box', borderRadius: 16, padding: '12px 22px 14px', background: `linear-gradient(180deg, ${rgba(C.green, 0.2)}, ${rgba(C.panel, 0.96)})`, border: `3px solid ${C.green}`, boxShadow: `0 16px 40px rgba(0,0,0,0.5), 0 0 0 ${6 * (1 - S.lin(at, 18, d + 6))}px ${rgba(C.green, 0.25)}`}}>
      <div style={{fontFamily: FONT, fontSize: 18, fontWeight: 800, letterSpacing: 2.5, textTransform: 'uppercase', color: C.green, marginBottom: 3}}>{k}</div>
      <div style={{fontFamily: FONT, fontSize: s, fontWeight: 700, color: C.text, lineHeight: 1.28}}>{children}</div>
    </div>
  );
};
export const Wrong: React.FC<{x: number; y: number; at: K; d?: number; s?: number; reason?: React.ReactNode; size?: number}> = ({x, y, at, d = 0, s = 26, reason, size = 64}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const q = S.sp(at, d, {damping: 10, stiffness: 200});
  return (
    <div style={{position: 'absolute', left: x, top: y, display: 'flex', alignItems: 'center', gap: 14}}>
      <div style={{fontFamily: FONT, fontSize: size, fontWeight: 900, color: C.red, lineHeight: 1, transform: `scale(${0.4 + 0.6 * q}) rotate(${(1 - q) * -30}deg)`, opacity: clamp01(q * 2)}}>✗</div>
      {reason ? <div style={{fontFamily: FONT, fontSize: s, fontWeight: 700, color: C.red, opacity: S.lin(at, 10, d + 6), whiteSpace: 'nowrap'}}>{reason}</div> : null}
    </div>
  );
};

// ================================================================ R5
export const Banner: React.FC<{at: K; d?: number; s?: number; children?: React.ReactNode}> = ({at, d = 0, s = 30, children}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = ez(S, at, 20, d);
  return (
    <div style={{position: 'absolute', left: L.left, top: L.bannerY, width: L.width, height: 72, overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, transform: `translateY(${(1 - p) * 80}px)`, boxSizing: 'border-box', borderRadius: 14, background: `linear-gradient(90deg, ${rgba(C.green, 0.22)}, ${rgba(C.panel, 0.96)} 70%)`, borderLeft: `8px solid ${C.green}`, display: 'flex', alignItems: 'center', gap: 20, padding: '0 26px'}}>
        <div style={{fontFamily: FONT, fontSize: 18, fontWeight: 800, letterSpacing: 2.5, textTransform: 'uppercase', color: C.green, whiteSpace: 'nowrap'}}>In plain words</div>
        <div style={{fontFamily: FONT, fontSize: s, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>{children}</div>
      </div>
    </div>
  );
};

// ================================================================ R6
export type TRow = {at: K; d?: number; k: React.ReactNode; t: React.ReactNode};
export const Toolkit: React.FC<{title: string; rows: TRow[]; x?: number; y?: number; w?: number; s?: number; children?: React.ReactNode}> = ({title, rows, x = L.left, y = 130, w = 1000, s = 29, children}) => {
  const S = useS();
  const q = S.sp(0, 0);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: clamp01(q * 1.6), transform: `translateX(${(1 - q) * -50}px)`}}>
      <div style={{boxSizing: 'border-box', width: '100%', borderRadius: 20, padding: '22px 34px 26px', background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(C.steel, 0.35)}`, borderLeft: `10px solid ${C.steel}`, boxShadow: '0 24px 60px rgba(0,0,0,0.45)'}}>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 16, marginBottom: 4}}>
          <div style={{fontFamily: FONT, fontSize: 20, fontWeight: 800, letterSpacing: 3, textTransform: 'uppercase', color: C.steel}}>Toolkit</div>
          <div style={{fontFamily: FONT, fontSize: 40, fontWeight: 800, color: C.text}}>{title}</div>
        </div>
        {rows.map((r, i) => {
          const on = S.on(r.at, r.d || 0);
          const p = on ? ez(S, r.at, 16, r.d || 0) : 0;
          return (
            <div key={i} style={{display: 'flex', gap: 16, alignItems: 'baseline', marginTop: 14, opacity: on ? 0.25 + 0.75 * p : 0, transform: `translateX(${(1 - p) * 26}px)`}}>
              <div style={{flex: '0 0 auto', width: 10, height: 10, borderRadius: 2, background: C.gold, transform: 'translateY(-5px) rotate(45deg)'}} />
              <div style={{flex: 1, minWidth: 0, fontFamily: FONT, fontSize: s, lineHeight: 1.3, color: C.text, clipPath: `inset(-10px ${(1 - p) * 100}% -10px -10px)`}}>
                <span style={{fontWeight: 800, color: C.steelL}}>{r.k} </span>{r.t}
              </div>
            </div>
          );
        })}
        {children}
      </div>
    </div>
  );
};

// ================================================================ R7: the timecard
const SLOTS = ['Question', '4 s', 'Answer', 'In plain words'];
/** The four-step strip as a buff timecard above a time clock's slot. drop 0..1 lowers it into the clock;
    punch[i] 0..1 punches slot i (a short downward stroke, then a printed tick; "4 s" gets a ring mark);
    extra adds an "out" column, punched by out (outro callback). */
export const Timecard: React.FC<{x: number; y: number; o?: number; drop?: number; punch?: number[]; out?: number; extra?: boolean; scale?: number}> = ({x, y, o = 1, drop = 0, punch = [0, 0, 0, 0], out = 0, extra, scale = 1}) => {
  if (o <= 0) return null;
  const sw = 250, W = 40 + sw * 4 + (extra ? 170 : 0), H = 230;
  const dy = drop * 30;
  const cols = [...SLOTS, ...(extra ? ['out'] : [])];
  return (
    <div style={{position: 'absolute', left: x, top: y, width: W, height: H + 120, opacity: o, transform: `scale(${scale})`, transformOrigin: '0 0'}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H + 40, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, top: 10 + dy, width: W, height: H, borderRadius: 10, background: C.paper, boxShadow: '0 12px 30px rgba(0,0,0,0.45)'}}>
          {cols.map((t, i) => {
            const pv = i < 4 ? punch[i] : out;
            const w = i < 4 ? sw : 170;
            const sx = 20 + i * sw;
            return (
              <div key={i} style={{position: 'absolute', left: sx, top: 16, width: w - 10, height: H - 32, borderLeft: i ? `2px solid ${rgba(C.ink, 0.35)}` : undefined}}>
                <div style={{position: 'absolute', left: 14, top: 2, right: 4, fontFamily: FONT, fontSize: 30, fontWeight: 800, color: i === 1 ? '#a35a00' : C.ink, whiteSpace: 'nowrap'}}>{t}</div>
                {[0, 1, 2].map(r => <div key={r} style={{position: 'absolute', left: 14, right: 14, top: 62 + r * 44, height: 2, background: rgba(C.ink, 0.22)}} />)}
                {pv > 0 ? <>
                  <div style={{position: 'absolute', left: 30, top: 54, width: 5, height: 56 * Math.min(1, pv * 1.6), background: rgba(C.ink, 0.6), borderRadius: 2}} />
                  {i === 1 ? <svg style={{position: 'absolute', left: 64, top: 58}} width={52} height={52}><circle cx={26} cy={26} r={17} fill="none" stroke="#a35a00" strokeWidth={6} opacity={clamp01(pv * 2 - 0.6)} /></svg>
                    : <div style={{position: 'absolute', left: 64, top: 50, fontFamily: FONT, fontSize: 52, fontWeight: 900, color: '#1f6b3a', opacity: clamp01(pv * 2 - 0.6)}}>✓</div>}
                </> : null}
              </div>
            );
          })}
        </div>
      </div>
      {/* the clock's housing and slot, in front of the card */}
      <div style={{position: 'absolute', left: -50, top: H - 6, width: W + 100, height: 110, borderRadius: 16, background: `linear-gradient(180deg, #4a596c, #2a3442)`, border: `2px solid ${rgba(C.steel, 0.55)}`, boxShadow: '0 14px 34px rgba(0,0,0,0.5)'}}>
        <div style={{position: 'absolute', left: 40, right: 40, top: 12, height: 14, borderRadius: 7, background: '#04070c'}} />
        <div style={{position: 'absolute', left: 52, top: 50, fontFamily: FONT, fontSize: 20, fontWeight: 800, letterSpacing: 4, color: C.steelL, textTransform: 'uppercase'}}>time clock</div>
        <div style={{position: 'absolute', right: 56, top: 44, width: 40, height: 40, borderRadius: 20, border: `3px solid ${C.steelL}`}}>
          <div style={{position: 'absolute', left: 17, top: 6, width: 3, height: 14, background: C.steelL}} />
          <div style={{position: 'absolute', left: 17, top: 17, width: 12, height: 3, background: C.steelL}} />
        </div>
      </div>
    </div>
  );
};

// ================================================================ small shared pictures
/** A binary tree [l, v, r] | null laid out by in-order index (x) and depth (y). Returns node positions. */
export type Tree = null | [Tree, number | string, Tree];
export type TNode = {v: number | string; x: number; y: number; depth: number; path: string; parent?: TNode};
export const layoutTree = (t: Tree, x0: number, y0: number, dx: number, dy: number): TNode[] => {
  const out: TNode[] = []; let i = 0;
  const go = (u: Tree, d: number, path: string, parent?: TNode): TNode | undefined => {
    if (!u) return undefined;
    const me: TNode = {v: u[1], x: 0, y: y0 + d * dy, depth: d, path, parent};
    go(u[0], d + 1, path + 'L', me);
    me.x = x0 + (i++) * dx; out.push(me);
    go(u[2], d + 1, path + 'R', me);
    return me;
  };
  go(t, 0, '');
  return out;
};

// ================================================================ working notes and question helpers
/** Short lines of "why", each arriving on its cue. */
export type WL = {at: K; d?: number; t: React.ReactNode; c?: string};
export const Why: React.FC<{x: number; y: number; w: number; lines: WL[]; s?: number; gap?: number}> = ({x, y, w, lines, s = 25, gap = 10}) => {
  const S = useS();
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w}}>
      {lines.map((l, i) => {
        const on = S.on(l.at, l.d || 0);
        const p = on ? ez(S, l.at, 14, l.d || 0) : 0;
        return (
          <div key={i} style={{display: 'flex', gap: 12, alignItems: 'baseline', marginBottom: gap, opacity: p, transform: `translateY(${(1 - p) * 14}px)`}}>
            <div style={{flex: '0 0 auto', width: 8, height: 8, borderRadius: 2, background: l.c || C.steel, transform: 'translateY(-4px) rotate(45deg)'}} />
            <div style={{fontFamily: FONT, fontSize: s, fontWeight: 600, color: C.text, lineHeight: 1.3}}>{l.t}</div>
          </div>
        );
      })}
    </div>
  );
};
/** Splits "text with `code` runs" into question-card segments. */
export const q = (s: string): Seg[] => s.split('`').map((t, i) => (i % 2 ? {t, mono: true} : t)).filter(x => (typeof x === 'string' ? x : x.t).length > 0);
/** The same, as React nodes for prose (strips, rows). */
export const md = (s: string, c: string = C.gold): React.ReactNode => <>{s.split('`').map((t, i) => (i % 2 ? <M key={i} c={c}>{t}</M> : <React.Fragment key={i}>{t}</React.Fragment>))}</>;
