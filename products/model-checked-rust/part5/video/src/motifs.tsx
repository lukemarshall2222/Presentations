// This video's own recurring elements and world devices (a theatre): the revolve with its tape mark and
// pennant, the playbill slip, the ticket stub, the orange -Z tags, Kani output blocks, captions, clouds.
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, rnd, CL, interpolate} from './kit';
import {Padlock, paintRust} from './kani';
type K = string | number;

export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const bell = (p: number) => Math.max(0, Math.sin(Math.PI * Math.min(1, Math.max(0, p))));
export const cl01 = (v: number) => Math.min(1, Math.max(0, v));
export {CL, interpolate};

// ---------------------------------------------------------------- the countdown loop (real code)
export const LOOP_BODY = ['while x > 1 {', '    x = x - 1;', '}'];
export const SIMPLE_LOOP = [
  '#[kani::proof]',
  'fn simple_loop() {',
  '    let mut x: u64 = kani::any_where(|i| *i >= 1);',
  '',
  '    while x > 1 {',
  '        x = x - 1;',
  '    }',
  '',
  '    assert!(x == 1);',
  '}',
];

// ---------------------------------------------------------------- the revolve
/**
 * The revolve: the loop as a revolving stage seen from above at a tilt. Centre (x, y), radius r.
 * rot: degrees turned. body: the text on its edge. mark: tape laid 0..1; pen: pennant up 0..1; label on the
 * pennant. grey 0..1 (mark greyed, pennant drooping). lit 0..1 (pennant gold). ticks: lilac ticks by the pennant.
 * counter: text beside it (turn count). blur 0..1 (spinning blind).
 */
export const Revolve: React.FC<{x: number; y: number; r?: number; rot?: number; body?: string; mark?: number; pen?: number; label?: string; grey?: number; lit?: number; ticks?: number; counter?: React.ReactNode; blur?: number; o?: number; markC?: string; markW?: number; tapeAng?: number; bodyC?: string; scale?: number}> =
  ({x, y, r = 230, rot = 0, body = 'x = x - 1', mark = 0, pen = 0, label = 'x >= 1', grey = 0, lit = 0, ticks = 0, counter, blur = 0, o = 1, markC = C.violet, markW = 1, tapeAng = 28, bodyC = C.blue, scale = 1}) => {
    const ry = r * 0.42, th = 26;
    const W = 2 * r + 360, Hh = ry * 2 + 300;
    const cx = W / 2, cy = 200 + ry;
    const pt = (ang: number, k = 1) => [cx + r * k * Math.cos(ang * Math.PI / 180), cy + ry * k * Math.sin(ang * Math.PI / 180)];
    const tc = grey > 0 ? interpolateColor(markC, C.slate, grey) : markC;
    const penC = lit > 0 ? interpolateColor(tc, C.gold, lit) : tc;
    // the tape mark: a strip on the floor just outside the revolve's edge, front-right
    const A = tapeAng;
    const [t1x, t1y] = pt(A - 9 * markW, 1.06), [t2x, t2y] = pt(A + 9 * markW, 1.06);
    const tp = cl01(mark);
    const [tax, tay] = pt(A, 1.1);
    const poleH = 92 * pen;
    const droop = grey * 55;
    return (
      <div style={{position: 'absolute', left: x - cx * scale, top: y - cy * scale, width: W, height: Hh, opacity: o, transform: `scale(${scale})`, transformOrigin: '0 0'}}>
        <svg width={W} height={Hh} style={{overflow: 'visible'}}>
          <ellipse cx={cx} cy={cy + th + 10} rx={r * 1.18} ry={ry * 1.25} fill={rgba('#000000', 0.35)} />
          {/* the platform's side, then its top */}
          <path d={`M${cx - r},${cy} A${r},${ry} 0 0 0 ${cx + r},${cy} L${cx + r},${cy + th} A${r},${ry} 0 0 1 ${cx - r},${cy + th} Z`} fill="#2b303a" stroke={C.slate} strokeWidth={2} />
          <ellipse cx={cx} cy={cy} rx={r} ry={ry} fill={C.panel2} stroke={C.slate} strokeWidth={3} />
          <ellipse cx={cx} cy={cy} rx={r * 0.18} ry={ry * 0.18} fill={C.panel} stroke={rgba(C.slate, 0.6)} strokeWidth={2} />
          {Array.from({length: 8}, (_, i) => {
            const [ax, ay] = pt(rot + i * 45, 0.18), [bx, by] = pt(rot + i * 45, 0.98);
            return <line key={i} x1={ax} y1={ay} x2={bx} y2={by} stroke={rgba(C.slate, 0.35 * (1 - blur))} strokeWidth={2} />;
          })}
          {blur > 0 ? <ellipse cx={cx} cy={cy} rx={r * 0.7} ry={ry * 0.7} fill="none" stroke={rgba(C.text, 0.25 * blur)} strokeWidth={r * 0.45} strokeDasharray="6 10" /> : null}
          {/* the body on its edge: a small notch and the text, riding round with rot */}
          {(() => {
            const a = rot + 90, [bx, by] = pt(a, 0.7), front = (Math.sin(a * Math.PI / 180) + 1) / 2;
            return (
              <g opacity={(0.35 + 0.65 * front) * (1 - blur)}>
                <circle cx={pt(a, 0.96)[0]} cy={pt(a, 0.96)[1]} r={7} fill={C.text} />
                <text x={bx} y={by + 9} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={26 + 6 * front} fill={bodyC}>{body}</text>
              </g>
            );
          })()}
          {tp > 0 ? (
            <g>
              <polygon points={`${t1x},${t1y} ${mix(t1x, pt(A - 9 * markW, 1.2)[0], tp)},${mix(t1y, pt(A - 9 * markW, 1.2)[1], tp)} ${mix(t2x, pt(A + 9 * markW, 1.2)[0], tp)},${mix(t2y, pt(A + 9 * markW, 1.2)[1], tp)} ${t2x},${t2y}`} fill={rgba(tc, 0.85)} stroke={tc} strokeWidth={2} />
            </g>
          ) : null}
          {pen > 0 ? (
            <g transform={`rotate(${droop} ${tax} ${tay})`}>
              <line x1={tax} y1={tay} x2={tax} y2={tay - poleH} stroke={C.text} strokeWidth={4} strokeLinecap="round" />
              <g transform={`translate(${tax} ${tay - poleH}) scale(${pen})`}>
                <polygon points={`0,0 ${label.length * 16 + 40},0 ${label.length * 16 + 24},18 ${label.length * 16 + 40},36 0,36`} fill={penC} />
              </g>
            </g>
          ) : null}
        </svg>
        {pen > 0.5 ? (
          <div style={{position: 'absolute', left: tax + 8, top: tay - poleH + 2 + droop * 0.4, fontFamily: MONO, fontWeight: 700, fontSize: 26, color: C.bg, opacity: (pen - 0.5) * 2 * (1 - grey * 0.6), whiteSpace: 'pre', transform: `rotate(${droop}deg)`, transformOrigin: '-6px 0'}}>{label}</div>
        ) : null}
        {Array.from({length: ticks}, (_, i) => (
          <div key={i} style={{position: 'absolute', left: tax + 44 + i * 46, top: tay + 14, width: 40, height: 40, borderRadius: 20, border: `3px solid ${C.violet}`, background: rgba(C.violet, 0.18), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 26, color: C.violet}}>✓</div>
        ))}
        {counter !== undefined ? (
          <div style={{position: 'absolute', left: cx - r - 10, top: cy + ry + th + 30, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.dim, whiteSpace: 'nowrap'}}>{counter}</div>
        ) : null}
      </div>
    );
  };

/** Mixes two hex colours. */
export const interpolateColor = (a: string, b: string, t: number) => {
  const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
  const ch = (s: number) => Math.round(((pa >> s) & 255) * (1 - t) + ((pb >> s) & 255) * t);
  return `#${[16, 8, 0].map(s => ch(s).toString(16).padStart(2, '0')).join('')}`;
};

// ---------------------------------------------------------------- the playbill slip
/** The playbill slip: a cream insert headed *At this performance*; its frame and heading are illustration,
    the line in it is real output (or, with illus, illustration throughout). glow: a key that makes it glow. */
export const Slip: React.FC<{x: number; y: number; w: number; at: K; d?: number; out?: K; glow?: K; s?: number; children: React.ReactNode; rot?: number; from?: any; label?: string}> =
  ({x, y, w, at, d = 0, out, glow, s = 26, children, rot = -1.5, from = 'down', label = 'illustration'}) => {
    const S = useS();
    const g = glow === undefined ? 0 : bell(S.lin(glow, 40)) + (S.on(glow) ? 0.35 : 0);
    return (
      <In at={at} d={d} out={out} x={x} y={y} w={w} from={from}>
        <div style={{transform: `rotate(${rot}deg)`, background: '#f3ead6', borderRadius: 6, padding: '16px 26px 18px', border: '2px solid #c9b88f', boxShadow: `0 16px 40px rgba(0,0,0,0.5), 0 0 ${50 * g}px ${rgba(C.gold, 0.7 * Math.min(1, g))}`}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px double #8f7b52', paddingBottom: 6, marginBottom: 10}}>
            <div style={{fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: s * 0.95, color: '#5a4a2a'}}>At this performance</div>
            <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: '#8f7b52'}}>{label}</div>
          </div>
          <div style={{fontFamily: MONO, fontSize: s, color: '#2a2520', whiteSpace: 'pre', fontWeight: 700}}>{children}</div>
        </div>
      </In>
    );
  };

// ---------------------------------------------------------------- the ticket stub (receipt)
export const TicketStub: React.FC<{x: number; y: number; at: K; d?: number; s?: number; glint?: K; rot?: number}> = ({x, y, at, d = 0, s = 22, glint, rot = 6}) => {
  const S = useS();
  const g = glint === undefined ? 0 : bell(S.lin(glint, 24));
  return (
    <In at={at} d={d} x={x} y={y} from="pop">
      <div style={{transform: `rotate(${rot}deg)`, display: 'inline-block', background: '#e9d9a8', borderRadius: 6, padding: '8px 18px', border: '2px dashed #8f7b52', boxShadow: `0 10px 24px rgba(0,0,0,0.5), 0 0 ${40 * g}px ${rgba('#ffffff', 0.8 * g)}`}}>
        <div style={{fontFamily: FONT, fontSize: Math.max(24, s * 0.75), fontWeight: 800, letterSpacing: 2, color: '#6b5a33', textTransform: 'uppercase'}}>receipt</div>
        <div style={{fontFamily: MONO, fontSize: s, fontWeight: 700, color: '#2a2520', whiteSpace: 'nowrap'}}>proof_for_contract: check_gcd</div>
      </div>
    </In>
  );
};

// ---------------------------------------------------------------- -Z tags
/** An orange padlocked -Z tag. */
export const ZTag: React.FC<{x: number; y: number; t: string; at?: K; d?: number; out?: K; s?: number; dim?: number; from?: any}> = ({x, y, t, at = 0, d = 0, out, s = 28, dim = 0, from = 'pop'}) => (
  <In at={at} d={d} out={out} x={x} y={y} from={from}>
    <ZChip t={t} s={s} dim={dim} />
  </In>
);
export const ZChip: React.FC<{t: string; s?: number; dim?: number; c?: string}> = ({t, s = 28, dim = 0, c = C.orange}) => (
  <div style={{display: 'inline-flex', alignItems: 'center', gap: s * 0.35, padding: `${s * 0.22}px ${s * 0.6}px ${s * 0.22}px ${s * 0.4}px`, borderRadius: 12, background: rgba(c, 0.14), border: `2.5px solid ${rgba(c, 0.85)}`, opacity: 1 - 0.6 * dim, whiteSpace: 'nowrap'}}>
    <div style={{position: 'relative', width: s * 0.8, height: s}}><Padlock x={0} y={-s * 0.05} s={s * 0.8} c={c} /></div>
    <span style={{fontFamily: MONO, fontSize: s, fontWeight: 700, color: c}}>{t}</span>
  </div>
);

// ---------------------------------------------------------------- Kani output
export type ORow = {t: string; at?: K; c?: string; out?: K; hl?: K};
const autoC = (t: string) => /FAILURE|FAILED|error|failed \(|1 of/.test(t) && !/ 0 of/.test(t) ? C.red
  : /SUCCESS/.test(t) || / 0 of /.test(t) ? C.green : /^\s*- Description/.test(t) ? '#d9dce3' : /^Check/.test(t) ? C.text : /Stub/.test(t) ? C.orange : '#c9ced8';
/** A block of Kani's output, rows appearing on keys (fade), coloured by what they say. */
export const Out: React.FC<{x: number; y: number; w?: number; s?: number; rows: ORow[]; at?: K; d?: number; out?: K; title?: string; border?: string; pad?: number}> = ({x, y, w, s = 24, rows, at = 0, d = 0, out, title, border = C.line, pad}) => {
  const S = useS();
  return (
    <In at={at} d={d} out={out} x={x} y={y} w={w} from="fade">
      <div style={{boxSizing: 'border-box', width: w ? '100%' : undefined, display: w ? undefined : 'inline-block', borderRadius: 12, background: '#0b0c10', border: `2px solid ${border}`, padding: pad ?? `${s * 0.5}px ${s * 0.8}px`, boxShadow: '0 14px 36px rgba(0,0,0,0.5)'}}>
        {title ? <div style={{fontFamily: MONO, fontSize: s * 0.75, color: C.dim, marginBottom: s * 0.3}}>{title}</div> : null}
        {rows.map((r, i) => {
          if (r.at !== undefined && !S.on(r.at)) return null;
          if (r.out !== undefined && S.on(r.out)) return null;
          const o = r.at === undefined ? 1 : S.lin(r.at, 8);
          const h = r.hl !== undefined && S.on(r.hl) ? S.lin(r.hl, 8) : 0;
          return <div key={i} style={{fontFamily: MONO, fontSize: s, lineHeight: 1.42, whiteSpace: 'pre', color: r.c || autoC(r.t), opacity: o, background: h ? rgba(C.gold, 0.16 * h) : undefined, borderRadius: 4}}>{r.t || ' '}</div>;
        })}
      </div>
    </In>
  );
};

// ---------------------------------------------------------------- captions and labels
export const Cap: React.FC<{at: K; d?: number; y?: number; x?: number; w?: number; c?: string; s?: number; out?: K; left?: boolean; children?: React.ReactNode}> = ({at, d = 0, y = 930, x = 100, w = 1720, c = C.text, s = 34, out, left, children}) => (
  <In at={at} d={d} x={x} y={y} w={w} from="fade" out={out}>
    <div style={{textAlign: left ? 'left' : 'center', fontFamily: FONT, fontSize: s, fontStyle: 'italic', fontWeight: 600, color: c, lineHeight: 1.25}}>{children}</div>
  </In>
);
/** Inline mono. */
export const mm = (t: React.ReactNode, c: string = C.text) => <span style={{fontFamily: MONO, color: c, fontStyle: 'normal', fontSize: '0.92em'}}>{t}</span>;
/** A painted mono line (Rust colouring) inline. */
export const rs = (t: string, k = 'r') => <span style={{fontFamily: MONO, whiteSpace: 'pre', color: C.text}}>{paintRust(t, k)}</span>;

/** The pause question. */
export const Ask: React.FC<{at: K; out?: K; x?: number; y?: number; w?: number; s?: number; children: React.ReactNode}> = ({at, out, x = 100, y = 880, w = 1400, s = 44, children}) => (
  <In at={at} out={out} x={x} y={y} w={w} from="up">
    <div style={{fontFamily: FONT, fontSize: s, fontWeight: 800, color: C.amber, lineHeight: 1.2}}>{children}</div>
  </In>
);

/** A small grey label. */
export const Lbl: React.FC<{x: number; y: number; at?: K; d?: number; c?: string; s?: number; out?: K; w?: number; center?: boolean; children: React.ReactNode; it?: boolean; wt?: number}> = ({x, y, at = 0, d = 0, c = C.dim, s = 26, out, w, center, children, it, wt = 700}) => (
  <In at={at} d={d} x={x} y={y} w={w} from="fade" out={out}>
    <div style={{fontFamily: FONT, fontSize: s, fontWeight: wt, color: c, whiteSpace: w ? undefined : 'nowrap', textAlign: center ? 'center' : undefined, fontStyle: it ? 'italic' : undefined, lineHeight: 1.2}}>{children}</div>
  </In>
);

/** A lilac cloud of values: chips drifting inside a soft blob. pour 0..1 moves them toward (tx, ty). */
export const Cloud: React.FC<{x: number; y: number; w: number; h: number; items: string[]; at: K; out?: K; s?: number; seed?: string; pour?: number; tx?: number; ty?: number; label?: React.ReactNode; c?: string; hide?: (i: number) => number; o?: number}> =
  ({x, y, w, h, items, at, out, s = 24, seed = 'c', pour = 0, tx, ty, label, c = C.violet, hide, o = 1}) => {
    const S = useS();
    if (!S.on(at)) return null;
    const a = S.ease(at, 20) * (out === undefined ? 1 : 1 - S.lin(out, 10)) * o;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: a}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: '50%', background: `radial-gradient(ellipse at center, ${rgba(c, 0.22)}, ${rgba(c, 0.04)} 70%, transparent 72%)`}} />
        {items.map((it, i) => {
          const nR = items.length <= 8 ? 3 : items.length <= 13 ? 5 : 7;
          const SL: number[][] = [];
          for (let r = 0; r < nR; r++) { const nc = r % 2 === 0 ? 3 : 2; for (let c = 0; c < nc; c++) SL.push([nc === 3 ? 0.2 + c * 0.3 : 0.32 + c * 0.38, 0.2 + (0.6 * r) / (nR - 1)]); }
          const two = SL.map((q, j) => j).filter(j => SL[j][0] === 0.32 || SL[j][0] === 0.7);
          const li = items.reduce((m, t, j) => (t.length > items[m].length ? j : m), 0);
          const ord = SL.map((q, j) => j).filter(j => j !== two[0]);
          const sl = i === li ? SL[two[0]] : SL[ord[((i < li ? i : i - 1) + Math.floor(rnd(seed) * ord.length)) % ord.length]];
          const px = sl[0] + 0.04 * (rnd(seed + 'x' + i) - 0.5), py = sl[1] + 0.04 * (rnd(seed + 'y' + i) - 0.5);
          const dx = Math.sin(S.f / 23 + i) * 6, dy = Math.cos(S.f / 29 + i * 2) * 5;
          const k = cl01(pour * 1.6 - (i / items.length) * 0.6);
          const X0 = px * w + dx, Y0 = py * h + dy;
          const X1 = tx === undefined ? X0 : tx - x, Y1 = ty === undefined ? Y0 : ty - y;
          const hd = hide ? hide(i) : 0;
          return <div key={i} style={{position: 'absolute', left: mix(X0, X1, k), top: mix(Y0, Y1, k), transform: `translate(-50%, -50%) scale(${1 - 0.6 * k})`, opacity: (1 - k * 0.9) * (1 - hd), fontFamily: MONO, fontSize: s, fontWeight: 700, color: c, whiteSpace: 'nowrap'}}>{it}</div>;
        })}
        {label ? <div style={{position: 'absolute', left: 0, right: 0, top: h + 6, textAlign: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 700, color: c}}>{label}</div> : null}
      </div>
    );
  };

/** A lilac tick in a circle (for invariant checks) or a green one. */
export const Tick: React.FC<{x: number; y: number; at: K; d?: number; c?: string; s?: number; label?: React.ReactNode; out?: K}> = ({x, y, at, d = 0, c = C.violet, s = 44, label, out}) => (
  <In at={at} d={d} x={x} y={y} from="pop" out={out}>
    <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
      <div style={{width: s, height: s, borderRadius: s / 2, border: `3px solid ${c}`, background: rgba(c, 0.18), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 800, fontSize: s * 0.6, color: c}}>✓</div>
      {label ? <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: c, whiteSpace: 'nowrap'}}>{label}</div> : null}
    </div>
  </In>
);

/** A stage floor: a dark band with a slate front edge (the proscenium line). */
export const Floor: React.FC<{y: number; x?: number; w?: number; h?: number; at?: K; o?: number}> = ({y, x = 100, w = 1720, h = 120, at = 0, o = 1}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const p = S.ease(at, 18);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w * p, height: h, opacity: o, background: `linear-gradient(180deg, #23262e, #1a1c22)`, borderTop: `3px solid ${C.slate}`, borderRadius: 4}} />
  );
};
