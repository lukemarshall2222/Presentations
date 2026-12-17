// Chapters 4 and 5: what a session remembers, the command line.
import React from 'react';
import {emboss} from '@remotion/effects/emboss';
import {venetianBlinds} from '@remotion/effects/venetian-blinds';
import {C, FONT, MONO, In, H, Svg, Arrow, Ring, rgba, useS} from '../kit';
import {
  W, Code, GoalChip, Fx, Badge, Lbl, Txt, CodeBox, lineY, colX, Term, KeyCap, HELLO, Win, WIN, PANE, Tree, rowTops, RH, Out, Daybook, lerp, clamp01, typed, type Row, type Status,
} from './_shared';

const HL = HELLO.split('\n');
const SRC = {x: PANE.src.x + 30, y: PANE.src.y + WIN.tabs + 22, s: 30};
const srcY = (i: number) => lineY(SRC.y, SRC.s, i, false);
const srcX = (c: number) => colX(SRC.x, SRC.s, c);

// ---------------------------------------------------------------- S0401 Edit the file, then pause
const TREE_AFTER: Row[] = [
  {k: 'f', label: 'hello_proof.why', lvl: 0, kind: 'file'},
  {k: 't', label: 'HelloProof', lvl: 1, kind: 'theory'},
  {k: 'g1', label: 'G1', lvl: 2, kind: 'goal', st: 'proved'},
  {k: 'g2', label: 'G2', lvl: 2, kind: 'goal', st: 'unknown'},
  {k: 'sv', label: 'split_vc', lvl: 3, kind: 'trans'},
  {k: 's0', label: '0', lvl: 4, kind: 'goal', st: 'unknown'},
  {k: 's0a', label: 'Alt-Ergo', lvl: 5, kind: 'attempt', st: 'unknown'},
  {k: 's0c', label: 'Coq', lvl: 5, kind: 'attempt', st: 'unknown'},
  {k: 's1', label: '1', lvl: 4, kind: 'goal', st: 'proved'},
  {k: 's1a', label: 'Alt-Ergo', lvl: 5, kind: 'attempt', st: 'proved'},
  {k: 'g3', label: 'G3', lvl: 2, kind: 'goal', st: 'proved'},
];
export const S0401: React.FC = () => {
  const S = useS();
  const c0 = HL[2].indexOf('(true') + 1;
  const pre = HL[2].slice(0, c0), suf = HL[2].slice(c0 + 4);
  const caret = S.ease('edit', 14);
  const out = S.ease('edit', 14, 14), inn = S.ease('edit', 16, 26);
  const shift = inn;
  const code = HL.map((l, i) => (i === 2 ? pre : l)).join('\n');
  const y2 = srcY(2);
  const tok = (t: string, x: number, y: number, o: number, c?: string) => (
    <div style={{position: 'absolute', left: x, top: y, opacity: o, fontFamily: MONO, fontSize: SRC.s, lineHeight: 1.38, fontWeight: 700, color: c ?? W.kw, whiteSpace: 'pre'}}>{t}</div>
  );
  return (
    <>
      <H color={C.amber}>Edit the file, then pause</H>
      <Win>
        <Tree rows={TREE_AFTER} />
        <div style={{position: 'absolute', left: SRC.x, top: SRC.y, color: C.text}}><Code code={code} size={SRC.s} style={{background: 'transparent', border: 'none'}} /></div>
        {/* the one-word splice */}
        {S.on('edit') ? <div style={{position: 'absolute', left: srcX(c0) - 3, top: y2 + 2 - 10 * (1 - caret), width: 4, height: SRC.s * 1.3, background: C.gold, opacity: caret * (1 - S.lin('edit', 8, 40))}} /> : null}
        {tok('true', srcX(c0), y2 - 50 * out, 1 - out)}
        {S.on('edit', 26) ? tok('false', srcX(c0), y2 - 40 * (1 - inn), inn, '#8ff5ea') : null}
        <div style={{position: 'absolute', left: srcX(c0 + 4 + shift), top: SRC.y + (y2 - SRC.y) - 18 - 2, color: C.text}}>
          <Code code={suf} size={SRC.s} style={{background: 'transparent', border: 'none', padding: '18px 0'}} />
        </div>
        <Lbl at="edit" d={40} x={srcX(0)} y={srcY(6) + 10} s={28} c={C.teal}>now: (false ⇒ false) ∧ (true ∨ false)</Lbl>
        <KeyCap x={PANE.msg.x + 30} y={PANE.msg.y + 56} label="Ctrl" at="ctrl" w={110} />
        <KeyCap x={PANE.msg.x + 160} y={PANE.msg.y + 56} label="R" at="ctrl" d={2} w={70} />
        <Lbl at="ctrl" d={6} x={PANE.msg.x + 260} y={PANE.msg.y + 70} s={28} c={C.text}>save and refresh</Lbl>
        <Lbl at="ctrl" d={40} x={PANE.msg.x + 560} y={PANE.msg.y + 52} s={28} c={C.amber} w={600}>Which attempts survive?</Lbl>
        <Lbl at="ctrl" d={40} x={PANE.msg.x + 560} y={PANE.msg.y + 92} s={28} c={C.amber} w={600}>Which can no longer be trusted?</Lbl>
        <Ring x={1660} y={700} r={70} />
      </Win>
    </>
  );
};

// ---------------------------------------------------------------- S0402 The session database
const PANEL = {x: 100, y: 236, w: 640, h: 770};
const BOOK = {x: 840, y: 250, w: 980, h: 600};
const ENTRIES = [
  {t: 'G1 · Alt-Ergo · proved', row: 3},
  {t: 'G3 · Alt-Ergo · proved', row: 12},
  {t: 'G2 · split_vc', row: -1},
  {t: 'G2.0 · Alt-Ergo · unknown', row: -1},
  {t: 'G2.0 · Coq · unproved', row: -1},
  {t: 'G2.1 · Alt-Ergo · proved', row: -1},
];
const TreePanel: React.FC<{title?: string; children?: React.ReactNode}> = ({title = 'tree', children}) => (
  <>
    <div style={{position: 'absolute', left: PANEL.x, top: PANEL.y, width: PANEL.w, height: PANEL.h, borderRadius: 18, border: `2px solid ${C.line}`, background: '#0d1328'}} />
    <Txt x={PANEL.x + 22} y={PANEL.y + 12} s={24} c={C.dim} w={600} style={{fontStyle: 'italic'}}>{title}</Txt>
    {children}
  </>
);
export const S0402: React.FC = () => {
  const S = useS();
  const open = S.ease('created', 24);
  const obs = (d: number) => S.ease('obs', 14, d);
  const rows: Row[] = [
    {k: 'f', label: 'hello_proof.why', lvl: 0, kind: 'file'},
    {k: 't', label: 'HelloProof', lvl: 1, kind: 'theory'},
    {k: 'g1', label: 'G1', lvl: 2, kind: 'goal', st: 'proved'},
    {k: 'g1a', label: 'Alt-Ergo', lvl: 3, kind: 'attempt', st: 'proved'},
    {k: 'g2', label: 'G2', lvl: 2, kind: 'goal', st: 'unknown'},
    {k: 'sv', label: 'split_vc', lvl: 3, kind: 'trans', obs: obs(0)},
    {k: 's0', label: '0', lvl: 4, kind: 'goal', st: 'unknown', obs: obs(5)},
    {k: 's0a', label: 'Alt-Ergo', lvl: 5, kind: 'attempt', st: 'unknown', obs: obs(10)},
    {k: 's0c', label: 'Coq', lvl: 5, kind: 'attempt', st: 'unknown', obs: obs(15)},
    {k: 's1', label: '1', lvl: 4, kind: 'goal', st: 'proved', obs: obs(20)},
    {k: 's1a', label: 'Alt-Ergo', lvl: 5, kind: 'attempt', st: 'proved', obs: obs(25)},
    {k: 'g3', label: 'G3', lvl: 2, kind: 'goal', st: 'proved'},
    {k: 'g3a', label: 'Alt-Ergo', lvl: 3, kind: 'attempt', st: 'proved'},
  ];
  const tops = rowTops(rows);
  // each entry writes in, and is pressed into the page while it writes
  const wAt = (i: number) => S.at('every') + i * 16;
  const pulse = S.on('retry') ? 0.5 + 0.5 * Math.sin(((S.f - S.at('retry')) / 30) * Math.PI * 2.4) : 0;
  return (
    <>
      <H color={C.gold}>The session database</H>
      <TreePanel title="tree, after refresh (schematic)">
        <Tree rows={rows} x={PANEL.x} />
      </TreePanel>
      {S.on('retry') ? <div style={{position: 'absolute', left: PANEL.x + 190, top: tops[4] + 6, padding: '2px 14px', borderRadius: 8, border: `2px solid ${C.blue}`, background: rgba(C.blue, 0.2 + 0.35 * pulse), transform: `scale(${1 + 0.06 * pulse})`,
        fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.text, opacity: S.lin('retry', 8)}}>▸ any prover</div> : null}
      <In at="created" x={0} y={0} from="fade">
        <Daybook x={BOOK.x} y={BOOK.y} w={BOOK.w} h={BOOK.h} open={open} label="session: an XML file beside your source">
          {ENTRIES.map((e, i) => {
            if (S.f < wAt(i)) return null;
            const t = S.f - wAt(i);
            // the press: relief rises while the record writes, then stays as a band in the page
            const a = t < 8 ? 0.95 * (t / 8) : t < 22 ? 0.95 : Math.max(0.4, 0.95 - (t - 22) / 20);
            return <React.Fragment key={i}>
              <Fx x={56} y={50 + i * 64} w={BOOK.w - 120} h={54} effects={[emboss({amount: a, size: 9, lineWidth: 2.5, depth: 0.9 * a, lightAngle: 135})]}>
                <div style={{position: 'absolute', inset: 0, borderRadius: 8, background: '#e2d6ba'}} />
              </Fx>
              <div style={{position: 'absolute', left: 74, top: 58 + i * 64, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: '#2a2418', whiteSpace: 'pre'}}>{typed(S, 'every', e.t, 40, i * 16)}</div>
            </React.Fragment>;
          })}
        </Daybook>
      </In>
      {/* the unchanged goals' records lift off the page and re-attach to the tree */}
      {S.on('same') ? ENTRIES.slice(0, 2).map((e, i) => {
        const p = S.ease('same', 26, i * 8);
        const back = S.lin('same', 10, 40 + i * 8);
        const x = lerp(BOOK.x + 70, PANEL.x + 360, p), y = lerp(BOOK.y + 58 + i * 64, tops[e.row] + 4, p);
        return <div key={i} style={{position: 'absolute', left: x, top: y, padding: '2px 12px', borderRadius: 8, background: rgba('#e9dfc8', 0.95), border: `2px solid ${W.proved}`,
          fontFamily: MONO, fontSize: 24, fontWeight: 700, color: '#2a2418', opacity: (1 - back) * Math.min(1, p * 4), transform: `scale(${lerp(1, 0.7, p)})`, transformOrigin: '0 0', whiteSpace: 'nowrap'}}>{e.t}</div>;
      }) : null}
      {S.on('same', 40) ? [3, 12].map(r => <div key={r} style={{position: 'absolute', left: PANEL.x + 6, top: tops[r] + 2, width: PANEL.w - 12, height: RH - 4, borderRadius: 8, border: `2px solid ${rgba(W.proved, 0.8 * (1 - S.lin('same', 30, 60)))}`}} />) : null}
      <Lbl at="same" d={20} x={BOOK.x} y={BOOK.y + BOOK.h + 60} s={28} c={W.proved}>unchanged goals: proofs restored</Lbl>
      <Lbl at="obs" d={10} x={BOOK.x} y={BOOK.y + BOOK.h + 104} s={28} c={W.unknown}>changed parts: kept, marked (obsolete)</Lbl>
      <Badge x={BOOK.x + BOOK.w - 180} y={BOOK.y - 46} t="illustration" at="created" />
    </>
  );
};

// ---------------------------------------------------------------- S0403 Replaying
const REPLAY = ` 2/3 (replay OK)
   +--file ../hello_proof.why: 2/3
      +--theory HelloProof: 2/3
         +--goal G2 not proved`;
const RP = {x: 100, y: 470, w: 1000, s: 32};
export const S0403: React.FC = () => {
  const S = useS();
  const rl = REPLAY.split('\n');
  const okC = rl[0].indexOf('OK'), fracC = rl[0].indexOf('2/3');
  const y0 = lineY(RP.y, RP.s, 0);
  return (
    <>
      <H color={C.teal}>Replaying</H>
      <In at="menu" x={100} y={250} from="down">
        <div style={{display: 'flex', alignItems: 'center', gap: 0, borderRadius: 10, border: `2px solid ${C.slate}`, background: '#1f2a52', overflow: 'hidden', color: C.text}}>
          <span style={{padding: '6px 20px', fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.text, background: rgba(C.blue, 0.4)}}>Tools</span>
          <span style={{padding: '6px 20px', fontFamily: FONT, fontSize: 28, color: C.text}}>▸ Replay valid obsolete proofs</span>
        </div>
      </In>
      <Term x={RP.x} y={370} w={RP.w} cmd="why3 replay hello_proof" at="batch" size={30} />
      {S.on('out') ? <Out x={RP.x} y={RP.y} w={RP.w} code={REPLAY} size={RP.s} show={S.lin('out', 30)} hl={S.on('still') ? [4] : []} hlColor={W.unknown} /> : null}
      {S.on('still') ? <div style={{position: 'absolute', left: RP.x + 4, top: lineY(RP.y, RP.s, 3) - 4, width: RP.w - 8, height: RP.s * 1.38 + 8, boxShadow: `0 0 ${30 * S.lin('still', 12)}px ${rgba(W.unknown, 0.7)}`, borderRadius: 6}} /> : null}
      {S.on('ok') ? <Svg>
        <rect x={colX(RP.x, RP.s, okC) - 6} y={y0 - 2} width={RP.s * 0.6 * 2 + 12} height={RP.s * 1.38 + 4} rx={8} fill="none" stroke={C.gold} strokeWidth={4} opacity={S.lin('ok', 10)} />
        <rect x={colX(RP.x, RP.s, fracC) - 6} y={y0 - 2} width={RP.s * 0.6 * 3 + 12} height={RP.s * 1.38 + 4} rx={8} fill="none" stroke={C.gold} strokeWidth={4} opacity={S.lin('ok', 10, 6)} />
        <path d={`M${colX(RP.x, RP.s, fracC) + 30},${y0 - 4} Q${colX(RP.x, RP.s, 10)},${y0 - 60} ${colX(RP.x, RP.s, okC) + 20},${y0 - 4}`} fill="none" stroke={C.gold} strokeWidth={3} strokeDasharray="8 6" opacity={S.lin('ok', 10, 10)} />
      </Svg> : null}
      <Lbl at="ok" d={12} x={RP.x} y={RP.y + 300} s={30} c={C.gold}>OK = no differences · 2/3 = proved so far</Lbl>
      {/* two ledgers compared line by line */}
      {S.on('same') ? (() => {
        const X = 1240, Y = 480;
        return <>
          {['recorded', 'this run'].map((h, j) => <Lbl key={h} at="same" x={X + j * 300} y={Y} s={28} c={C.dim}>{h}</Lbl>)}
          {(['proved', 'unknown', 'proved'] as Status[]).map((st, i) => {
            const o = S.lin('same', 10, 8 + i * 8);
            const eq = S.ease('same', 12, 16 + i * 8);
            return <React.Fragment key={i}>
              <div style={{position: 'absolute', left: X, top: Y + 60 + i * 90, opacity: o, color: C.text}}><GoalChip name={`G${i + 1}`} status={st} size={28} /></div>
              <div style={{position: 'absolute', left: X + 300, top: Y + 60 + i * 90, opacity: o, color: C.text}}><GoalChip name={`G${i + 1}`} status={st} size={28} /></div>
              <div style={{position: 'absolute', left: X + 150, top: Y + 80 + i * 90, width: 130 * eq, height: 4, background: C.slate}} />
              <div style={{position: 'absolute', left: X + 192, top: Y + 56 + i * 90, opacity: eq, fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.teal, background: C.bg, padding: '0 8px'}}>=</div>
            </React.Fragment>;
          })}
        </>;
      })() : null}
    </>
  );
};

// ---------------------------------------------------------------- S0404 Cleaning, and new prover versions
const ATTS = [
  {k: 'ae', n: 'Alt-Ergo', st: 'proved' as Status},
  {k: 'z3', n: 'Z3', st: 'unknown' as Status},
  {k: 'cvc', n: 'CVC5', st: 'unknown' as Status},
  {k: 'coq', n: 'Coq', st: 'unknown' as Status},
];
const BTN = [
  {k: 'keep', n: 'Keep', sub: 'old attempts stay, not replayed'},
  {k: 'remove', n: 'Remove', sub: 'old attempts deleted'},
  {k: 'upgrade', n: 'Upgrade', sub: 'moved to the new version'},
  {k: 'copy', n: 'Copy', sub: 'both kept'},
];
export const S0404: React.FC = () => {
  const S = useS();
  const clear = S.ease('up', 16);
  const del = S.ease('del', 14, 14);
  const blinds = S.on('clean', 10) ? 1 - S.ease('clean', 28, 10) : 1;
  const T = {x: 160, y: 330, w: 900};
  const rows: Row[] = [
    {k: 'g', label: 'G', lvl: 0, kind: 'goal', st: 'proved'},
    ...ATTS.map(a => ({k: a.k, label: a.n, lvl: 1, kind: 'attempt' as const, st: a.st, h: a.k === 'cvc' ? 1 - del : 1, hi: a.k === 'cvc' ? S.lin('del', 6) * (1 - del) : 0})),
  ];
  // rows laid out by hand inside the illustration panel
  const rowY = (i: number) => {
    let y = T.y + 70;
    for (let j = 0; j < i; j++) y += RH * 1.3 * (rows[j].h ?? 1);
    return y;
  };
  return (
    <>
      <H color={C.slate}>Cleaning, and new prover versions</H>
      {clear < 1 ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: 1 - clear}}>
          <div style={{position: 'absolute', left: T.x, top: T.y, width: T.w, height: 420, borderRadius: 18, border: `2px solid ${C.line}`, background: '#0d1328'}} />
          <Badge x={T.x + T.w - 190} y={T.y - 44} t="illustration" />
          {rows.map((r, i) => {
            const h = r.h ?? 1;
            if (h < 0.02) return null;
            const isBlind = r.k === 'z3' || r.k === 'coq';
            const glyph = r.kind === 'goal' ? <GoalChip name="G" status="proved" size={28} /> : (
              <div style={{display: 'flex', alignItems: 'center', gap: 14, height: 50, padding: '0 16px', borderRadius: 10, background: r.hi ? rgba(C.blue, 0.3 * r.hi) : '#141b38', border: `2px solid ${r.hi ? C.blue : C.line}`}}>
                <span style={{display: 'inline-flex', width: 34, height: 34, borderRadius: 17, background: r.st === 'proved' ? W.proved : W.unknown, color: C.bg, alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 24}}>{r.st === 'proved' ? '✓' : '?'}</span>
                <span style={{fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.text}}>{r.label}</span>
              </div>
            );
            const x = T.x + 40 + r.lvl * 60, y = rowY(i);
            if (isBlind && S.on('clean', 10)) {
              return <React.Fragment key={r.k}>
                {/* the slats that stay shut */}
                <div style={{position: 'absolute', left: x, top: y, width: 360, height: 50, borderRadius: 10, opacity: S.lin('clean', 10, 26),
                  background: `repeating-linear-gradient(0deg, ${rgba(C.slate, 0.35)} 0px, ${rgba(C.slate, 0.35)} 6px, ${rgba(C.bg, 0.4)} 6px, ${rgba(C.bg, 0.4)} 10px)`}} />
                {blinds > 0.01 ? <Fx x={x} y={y} w={360} h={50} effects={[venetianBlinds({progress: blinds, direction: 'horizontal', slats: 10})]}>
                  <div style={{position: 'absolute', left: 0, top: 0, color: C.text}}>{glyph}</div>
                </Fx> : null}
              </React.Fragment>;
            }
            return <div key={r.k} style={{position: 'absolute', left: x, top: y, height: RH * 1.3 * h, overflow: 'hidden', opacity: Math.min(1, h * 1.5), color: C.text}}>{glyph}</div>;
          })}
          <KeyCap x={1180} y={420} label="Delete" at="del" w={150} />
          <Lbl at="del" d={6} x={1360} y={432} s={28} c={C.text}>remove one attempt</Lbl>
          <KeyCap x={1180} y={540} label="C" at="clean" w={70} />
          <Lbl at="clean" d={6} x={1280} y={552} s={28} c={C.text}>clean: failures beside a success</Lbl>
          <Lbl at="undo" x={1180} y={660} s={32} c={W.invalid}>no undo</Lbl>
        </div>
      ) : null}
      {/* the prover-upgrade dialog */}
      {S.on('up') ? (
        <div style={{position: 'absolute', left: 260, top: 280, width: 1400, height: 520, opacity: S.lin('up', 12, 8), borderRadius: 20, background: '#141b38', border: `2px solid ${C.slate}`, boxShadow: '0 30px 80px rgba(0,0,0,0.6)', color: C.text}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: 1400, height: 60, borderRadius: '20px 20px 0 0', background: '#1f2a52', borderBottom: `2px solid ${C.line}`}} />
          <Txt x={30} y={12} s={28} w={700}>prover upgraded</Txt>
          <Txt x={1100} y={14} s={24} w={500} c={C.dim} style={{fontStyle: 'italic'}}>schematic</Txt>
          <Txt x={40} y={90} s={30} w={500} c={C.slate}>These proof attempts use an older version of the prover. What should Why3 do?</Txt>
          {BTN.map((b, i) => {
            const o = S.lin(b.k, 10);
            const tick = b.k === 'upgrade' ? S.sp('rem') * (S.on('rem') ? 1 : 0) : 0;
            return <div key={b.k} style={{position: 'absolute', left: 40 + i * 335, top: 170, width: 310, height: 300, opacity: o, transform: `translateY(${(1 - o) * 20}px)`}}>
              <div style={{width: 310, height: 84, boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${tick > 0.5 ? W.proved : C.blue}`, background: rgba(C.blue, 0.18), display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14,
                fontFamily: FONT, fontSize: 34, fontWeight: 800, color: C.text}}>
                {b.n}
                {tick > 0 ? <span style={{display: 'inline-flex', width: 40, height: 40, borderRadius: 20, background: W.proved, color: C.bg, alignItems: 'center', justifyContent: 'center', fontSize: 28, transform: `scale(${tick})`}}>✓</span> : null}
              </div>
              <div style={{marginTop: 14, fontFamily: FONT, fontSize: 26, color: C.dim, lineHeight: 1.25}}>{b.sub}</div>
              {b.k === 'upgrade' ? <div style={{marginTop: 12, display: 'flex', alignItems: 'center', gap: 12, padding: '8px 14px', borderRadius: 14, border: `3px solid ${W.unknown}`, background: rgba(W.unknown, 0.14)}}>
                <span style={{display: 'inline-flex', flexShrink: 0, width: 32, height: 32, borderRadius: 16, background: W.unknown, color: C.bg, alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 24}}>?</span>
                <span style={{fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.text, lineHeight: 1.2}}>becomes obsolete: replay required</span>
              </div> : null}
            </div>;
          })}
        </div>
      ) : null}
      {S.on('rem') ? <Svg><Arrow x1={1010} y1={720} x2={1380} y2={880} at="rem" d={10} bend={-60} color={W.proved} w={4} dur={18} /></Svg> : null}
      <In at="rem" d={22} x={1390} y={840} from="right">
        <div style={{width: 430, boxSizing: 'border-box', borderRadius: 14, background: '#f1ede2', border: '3px solid #b8a984', padding: '10px 22px', color: '#1d2440'}}>
          <div style={{fontFamily: MONO, fontSize: 28, fontWeight: 700, color: '#1d2440'}}>why3.conf</div>
          <div style={{fontFamily: FONT, fontSize: 26, color: '#2a3358'}}>choice saved, per prover</div>
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0501 One command, thirteen jobs
const CMDS = ['config', 'ide', 'prove', 'replay', 'execute', 'extract', 'doc', 'pp', 'wc', 'realize', 'session', 'show', 'bench'];
const GROUPS: {k: string; c: string; t: string; ids: string[]}[] = [
  {k: 'run', c: C.gold, t: 'run and compile', ids: ['execute', 'extract']},
  {k: 'docs', c: C.teal, t: 'document, print and measure', ids: ['doc', 'pp', 'wc']},
  {k: 'real', c: C.violet, t: 'interactive proofs, sessions and batch runs', ids: ['realize', 'session', 'show', 'bench']},
];
const JP = {x: 130, y: 470, cw: 232, rh: 172};
const sock = (i: number) => ({x: JP.x + (i % 5) * JP.cw + JP.cw / 2, y: JP.y + Math.floor(i / 5) * JP.rh + 50});
export const S0501: React.FC = () => {
  const S = useS();
  if (CMDS.length !== 13) throw new Error('13 commands');
  return (
    <>
      <H color={C.blue}>One command, thirteen jobs</H>
      <In at="cmd" x={100} y={250} from="fade"><Code code="why3 [general options…] <command> [specific options…]" lang="plain" size={32} /></In>
      <In at="thirteen" x={JP.x - 20} y={JP.y - 30} from="fade">
        <div style={{width: JP.cw * 5 + 40, height: JP.rh * 3 + 20, borderRadius: 22, background: 'linear-gradient(180deg, #1b2346, #121935)', border: `3px solid ${C.line}`}} />
      </In>
      {CMDS.map((c, i) => {
        const p = sock(i);
        const o = S.lin('thirteen', 8, i * 2);
        const lit = i < 4 && S.on('four', 14 + i * 6);
        const g = GROUPS.find(gr => gr.ids.includes(c));
        const ring = g ? S.lin(g.k, 10, g.ids.indexOf(c) * 4) : 0;
        return <React.Fragment key={c}>
          <div style={{position: 'absolute', left: p.x - 38, top: p.y - 38, width: 76, height: 76, borderRadius: 38, opacity: o, background: lit ? W.proved : '#070b17',
            border: `5px solid ${lit ? W.proved : g && ring > 0 ? g.c : C.slate}`, boxShadow: lit ? `0 0 26px ${rgba(W.proved, 0.7)}` : undefined, boxSizing: 'border-box'}}>
            <div style={{position: 'absolute', left: 20, top: 20, width: 26, height: 26, borderRadius: 13, background: lit ? '#0d3a22' : '#000'}} />
          </div>
          <div style={{position: 'absolute', left: p.x - 110, top: p.y + 48, width: 220, textAlign: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 700, opacity: o * (i < 4 || ring > 0 || !S.on('four') ? 1 : 0.55),
            color: lit ? W.proved : g && ring > 0 ? g.c : C.text}}>{c}</div>
        </React.Fragment>;
      })}
      {/* patch cords hang from above into the four sockets */}
      <Svg>
        {[0, 1, 2, 3].map(i => {
          const p = sock(i);
          const e = S.ease('four', 18, i * 6);
          if (e <= 0) return null;
          // each cord runs in its own lane above the panel, then drops into its socket
          const lane = 362 + i * 14, sx = 1960;
          const d = `M${sx},${lane} H${p.x + 40} Q${p.x},${lane} ${p.x},${lane + 40} V${p.y - 34}`;
          return <path key={i} d={d} fill="none" stroke={[C.gold, C.red, C.blue, C.teal][i]} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - e} />;
        })}
      </Svg>
      <Lbl at="four" d={30} x={1340} y={JP.y - 10} s={30} c={W.proved}>today: config · ide · prove · replay</Lbl>
      {GROUPS.map((g, j) => (
        <In key={g.k} at={g.k} x={1340} y={JP.y + 70 + j * 100} from="left">
          <div style={{display: 'flex', alignItems: 'flex-start', gap: 14, width: 520, color: C.text}}>
            <div style={{width: 22, height: 22, borderRadius: 11, background: g.c, marginTop: 8, flexShrink: 0}} />
            <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 600, color: g.c, lineHeight: 1.2}}>{g.t}</div>
          </div>
        </In>
      ))}
      <In at="help" x={JP.x + JP.cw * 5 - 160} y={JP.y + JP.rh * 3 - 2} from="down">
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', color: C.text}}>
          <div style={{width: 3, height: 30, background: C.slate}} />
          <div style={{padding: '4px 16px', borderRadius: 10, background: rgba(C.gold, 0.15), border: `2px solid ${C.gold}`, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.gold, transform: `rotate(${4 * Math.sin((S.f - (S.on('help') ? S.at('help') : 0)) / 9) * Math.exp(-(S.f - (S.on('help') ? S.at('help') : 0)) / 30)}deg)`}}>--help</div>
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0502 The config subcommands
const SUBS = [
  {k: 'detect', n: 'detect', w: true}, {k: 'add', n: 'add-prover', w: true}, {k: 'list', n: 'list-provers'}, {k: 'supp', n: 'list-supported-provers'}, {k: 'show', n: 'show'},
];
const ADD = 'why3 config add-prover CVC4 /usr/local/bin/cvc4-dev cvc4-dev';
const CF = {x: 1060, y: 250, w: 760};
const PART = ['[partial_prover]', 'version = "…"'];
const FULL = ['name = "…"', 'command = "…"', 'driver = "…"', 'editor = "…"'];
export const S0502: React.FC = () => {
  const S = useS();
  const unfold = S.ease('show', 24, 12) * (1 - S.ease('stored', 22, 6));
  const AY = 760, AS = 24;
  const args = ['CVC4', '/usr/local/bin/cvc4-dev', 'cvc4-dev'];
  const argLbl = ['known prover name', 'executable', 'shortcut'];
  let off = ('$ why3 config add-prover ').length;
  const spans = args.map(a => { const s = off; off += a.length + 1; return [s, a.length] as const; });
  return (
    <>
      <H color={C.gold}>The config subcommands</H>
      {SUBS.map((s, i) => {
        const lit = S.on(s.k);
        const o = 0.35 + 0.65 * S.lin(s.k, 10);
        return <div key={s.k} style={{position: 'absolute', left: 100, top: 260 + i * 86, display: 'flex', alignItems: 'center', gap: 18, opacity: o, color: C.text}}>
          <div style={{padding: '6px 20px', borderRadius: 12, border: `2px solid ${lit ? C.gold : C.line}`, background: lit ? rgba(C.gold, 0.12) : 'transparent', fontFamily: MONO, fontSize: 34, fontWeight: 700, color: lit ? C.text : C.dim}}>{s.n}</div>
          {s.w && S.on('write') ? <div style={{display: 'flex', alignItems: 'center', gap: 8, opacity: S.lin('write', 10, i * 6), fontFamily: FONT, fontSize: 26, color: C.gold}}>
            <svg width={40} height={40}><path d="M6,34 L10,22 L28,4 L36,12 L18,30 Z" fill={C.gold} /><path d="M6,34 L10,22 L18,30 Z" fill="#7a5a10" /></svg>writes the file</div> : null}
        </div>;
      })}
      <Term x={100} y={AY} w={940} cmd={ADD} at="eg" size={AS} cps={60} />
      {S.on('eg', 30) ? <Svg>
        {spans.map(([c, n], i) => {
          const x0 = colX(100, AS, c), x1 = colX(100, AS, c + n), y = lineY(AY, AS, 1, false) + 4;
          return <path key={i} d={`M${x0},${y} v14 H${x1} v-14`} fill="none" stroke={C.teal} strokeWidth={3} opacity={S.lin('eg', 10, 30 + i * 8)} />;
        })}
      </Svg> : null}
      {spans.map(([c, n], i) => <Lbl key={i} at="eg" d={30 + i * 8} x={(colX(100, AS, c) + colX(100, AS, c + n)) / 2} y={lineY(AY, AS, 1, false) + 26} s={24} c={C.teal} center>{argLbl[i]}</Lbl>)}
      {/* the configuration file, folded like an accordion */}
      <In at="show" x={CF.x} y={CF.y} from="right">
        <div style={{width: CF.w, boxSizing: 'border-box', borderRadius: 16, background: '#f1ede2', border: '3px solid #b8a984', padding: '14px 26px 20px', color: '#1d2440'}}>
          <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: '#1d2440', marginBottom: 8}}>why3.conf</div>
          {[0, 1].map(k => (
            <div key={k} style={{marginTop: 10, borderRadius: 10, border: '2px solid #c9b98f', background: '#e8e0cc', padding: '6px 16px', color: '#1d2440'}}>
              <div style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: '#6b4f20'}}>{unfold > 0.5 ? '[prover]' : PART[0]}</div>
              <div style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: '#1d2440'}}>{PART[1]}</div>
              <div style={{height: FULL.length * 34 * unfold, overflow: 'hidden', perspective: 600}}>
                {FULL.map((l, i) => <div key={i} style={{height: 34, fontFamily: MONO, fontSize: 24, color: '#4a5270', transformOrigin: i % 2 ? '50% 0' : '50% 100%', transform: `rotateX(${(i % 2 ? 1 : -1) * 70 * (1 - unfold)}deg)`, opacity: 0.4 + 0.6 * unfold}}>{l}</div>)}
              </div>
            </div>
          ))}
        </div>
      </In>
      <Badge x={CF.x + CF.w - 190} y={CF.y - 44} t="illustration" at="show" />
      <Lbl at="show" d={30} x={CF.x} y={CF.y + 616} s={26} c={C.dim} o={1 - S.lin('stored', 10)}>show: each section expanded, each time Why3 starts</Lbl>
      <Lbl at="stored" d={10} x={CF.x} y={CF.y + 330} s={28} c={C.gold}>stored: only the prover versions</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0503 why3 prove
const PROVE = `hello_proof.why HelloProof G1: Valid (0.00s, 1 steps)
hello_proof.why HelloProof G2: Unknown (other) (0.01s)
hello_proof.why HelloProof G3: Valid (0.00s, 1 steps)`;
const PROVE_TG = `hello_proof.why HelloProof G2 : Unknown: Unknown (0.01s)
hello_proof.why HelloProof G3 : Valid (0.01s)`;
const StatusDot: React.FC<{st: Status; o?: number}> = ({st, o = 1}) => (
  <span style={{display: 'inline-flex', width: 40, height: 40, borderRadius: 20, background: st === 'proved' ? W.proved : W.unknown, color: C.bg, alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 28, opacity: o, transform: `scale(${0.6 + 0.4 * o})`}}>{st === 'proved' ? '✓' : '?'}</span>
);
export const S0503: React.FC = () => {
  const S = useS();
  const PS = 28;
  const n = S.on('g3') ? 3 : S.on('g2') ? 2 : S.on('g1') ? 1 : 0;
  const book = S.ease('save', 14);
  const close = S.ease('save', 18, 34);
  const away = S.ease('save', 20, 56);
  const sts: Status[] = ['proved', 'unknown', 'proved'];
  return (
    <>
      <H color={C.blue}>why3 prove</H>
      <Term x={100} y={250} w={1180} cmd="why3 prove -P Alt-Ergo hello_proof.why" at="P" size={PS} />
      {n > 0 ? <Out x={100} y={350} w={1180} code={PROVE} size={PS} show={n / 3} /> : null}
      {sts.map((st, i) => S.on(['g1', 'g2', 'g3'][i]) ? <div key={i} style={{position: 'absolute', left: 1300, top: lineY(350, PS, i) - 2}}><StatusDot st={st} o={S.lin(['g1', 'g2', 'g3'][i], 8, 6)} /></div> : null)}
      {S.on('save') ? <div style={{position: 'absolute', left: 0, top: 0, opacity: book * (1 - away), transform: `translateX(${away * 400}px)`}}>
        <Daybook x={1420} y={300} w={400} h={300} open={1 - close} label="session">
          {['G1 · proved', 'G2 · unknown', 'G3 · proved'].map((t, i) => <div key={i} style={{position: 'absolute', left: 44, top: 66 + i * 64, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: '#2a2418'}}>{t}</div>)}
        </Daybook>
      </div> : null}
      <Lbl at="save" d={60} x={1420} y={420} s={32} c={C.amber}>no session written</Lbl>
      <Term x={100} y={630} w={1180} cmd="why3 prove -P Alt-Ergo hello_proof.why -T HelloProof -G G2 -G G3" at="T" size={PS} cps={55} />
      {S.on('T', 40) ? <Out x={100} y={730} w={1180} code={PROVE_TG} size={PS} show={S.lin('T', 20, 40)} /> : null}
      {S.on('T', 50) ? [1, 2].map((g, i) => <div key={g} style={{position: 'absolute', left: 1300, top: lineY(730, PS, i) - 2}}><StatusDot st={sts[g]} o={S.lin('T', 8, 50 + i * 6)} /></div>) : null}
      <Lbl at="T" d={60} x={1370} y={lineY(730, PS, 0) + 40} s={28} c={C.dim}>only G2 and G3</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0504 / S0505: goal selection
const SEL = 'why3 prove -P Alt-Ergo a.why -T A1 -G g1 b.why';
const SS = 34, SX = 100, SY = 320;
const FILES = [
  {f: 'a.why', x: 100, th: [{t: 'A1', g: ['g1', 'g2']}, {t: 'A2', g: ['h1']}]},
  {f: 'b.why', x: 780, th: [{t: 'B', g: ['k1', 'k2']}]},
];
const FileCard: React.FC<{f: typeof FILES[number]; y: number; st?: (g: string) => {s: Status; from?: Status; at?: string; strike?: number}}> = ({f, y, st}) => (
  <div style={{position: 'absolute', left: f.x, top: y, width: 600, boxSizing: 'border-box', borderRadius: 18, border: `2px solid ${C.line}`, background: C.panel, padding: '16px 24px', color: C.text}}>
    <div style={{fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.text, marginBottom: 10}}>{f.f}</div>
    {f.th.map(t => (
      <div key={t.t} style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 12}}>
        <span style={{fontFamily: FONT, fontSize: 26, color: C.dim, width: 110}}>theory</span>
        <span style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.gold, width: 70}}>{t.t}</span>
        {t.g.map(g => { const s = st ? st(g) : {s: 'pending' as Status}; return <span key={g} style={{position: 'relative', opacity: 1 - 0.55 * (s.strike ?? 0)}}>
          <GoalChip name={g} status={s.s} from={s.from} at={s.at} size={26} />
          {s.strike ? <span style={{position: 'absolute', left: -4, top: '50%', width: `${104 * s.strike}%`, height: 4, background: C.slate}} /> : null}
        </span>; })}
      </div>
    ))}
  </div>
);
const tokX = (s: string) => colX(SX, SS, ('$ ' + SEL).indexOf(s));
export const S0504: React.FC = () => {
  const S = useS();
  const ay = lineY(SY, SS, 0, false);
  return (
    <>
      <H color={C.amber}>Pause: which goals get checked?</H>
      <Term x={SX} y={SY} w={1020} cmd={SEL} at={0} size={SS} cps={400} />
      <Svg>
        <Arrow x1={tokX('-T') + 20} y1={SY - 8} x2={tokX('a.why') + 50} y2={SY - 8} at="T" bend={-60} color={C.teal} w={5} />
        <Arrow x1={tokX('-G') + 20} y1={SY - 8} x2={tokX('A1') + 20} y2={SY - 8} at="G" bend={-50} color={C.gold} w={5} />
        {S.on('T') ? <line x1={tokX('-T')} y1={ay + SS * 1.3} x2={tokX('-T') + SS * 0.6 * 5} y2={ay + SS * 1.3} stroke={C.teal} strokeWidth={4} opacity={S.lin('T', 8)} /> : null}
        {S.on('G') ? <line x1={tokX('-G')} y1={ay + SS * 1.3} x2={tokX('-G') + SS * 0.6 * 5} y2={ay + SS * 1.3} stroke={C.gold} strokeWidth={4} opacity={S.lin('G', 8)} /> : null}
      </Svg>
      <Lbl at="T" d={8} x={1180} y={SY - 20} s={28} c={C.teal}>-T: the file just before it</Lbl>
      <Lbl at="G" d={8} x={1180} y={SY + 26} s={28} c={C.gold}>-G: the theory just before it</Lbl>
      <Lbl at="G" d={40} x={1180} y={SY + 72} s={26} c={C.dim}>none named: all of them</Lbl>
      {FILES.map(f => <FileCard key={f.f} f={f} y={560} />)}
      <Badge x={100} y={900} t="illustration" />
      <Ring x={1620} y={680} r={80} />
    </>
  );
};
export const S0505: React.FC = () => {
  const S = useS();
  const gone = S.ease('show', 14);
  const scroll = S.ease('show', 70, 16);
  const toProve = S.ease('a', 12);
  const st = (g: string) => {
    if (g === 'g1') return {s: 'proved' as Status, from: 'pending' as Status, at: 'g1'};
    if (g === 'g2' || g === 'h1') return {s: 'pending' as Status, strike: S.ease('g1', 14, 20)};
    return {s: 'proved' as Status, from: 'pending' as Status, at: 'every'};
  };
  const LIST = `Known non-splitting transformations:
  compute_in_goal
  eliminate_algebraic
  eliminate_builtin
  eliminate_definition
  eliminate_if
  eliminate_inductive
  eliminate_let
  inline_all
  inline_goal
  inline_trivial
  introduce_premises
  simplify_formula
  simplify_trivial_quantification
  subst_all

Known splitting transformations:
  split_all
  split_all_full
  split_goal
  split_goal_full
  split_goal_right
  split_intro
  split_premise
  split_vc`;
  const LL = LIST.split('\n');
  const LS = 28, WIN_H = 560, lh = LS * 1.38;
  const target = LL.indexOf('  split_goal_right');
  const maxOff = Math.max(0, (target - 9) * lh);
  const SPLIT = 'hello_proof.why HelloProof G2: Unknown (other) (0.01s)\nhello_proof.why HelloProof G2: Valid (0.00s, 1 steps)';
  const OY = 360, OS = 28;
  return (
    <>
      <H color={W.proved}>The answer, and transformations by name</H>
      {gone < 1 ? <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: 1 - gone}}>
        <Term x={SX} y={SY} w={1020} cmd={SEL} at={0} size={SS} cps={400} />
        {FILES.map(f => <FileCard key={f.f} f={f} y={560} st={st} />)}
        <Lbl at="g1" d={10} x={1180} y={SY} s={28} c={W.proved}>a.why: only A1.g1</Lbl>
        <Lbl at="every" d={6} x={1180} y={SY + 50} s={28} c={W.proved}>b.why: every goal</Lbl>
        <Badge x={100} y={900} t="illustration" />
      </div> : null}
      {/* the index of transformations */}
      {S.on('show') && toProve < 1 ? <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: 1 - toProve}}>
        <Term x={100} y={250} w={760} cmd="why3 show transformations" at="show" size={28} />
        <div style={{position: 'absolute', left: 100, top: 350, width: 760, height: WIN_H + 70, overflow: 'hidden', opacity: S.lin('show', 10, 12)}}>
          <div style={{position: 'absolute', left: 0, top: -maxOff * scroll}}>
            <CodeBox x={0} y={0} w={760} code={LIST} lang="plain" size={LS} tag="example output, shortened" hl={scroll > 0.98 ? [target + 1] : []} hlColor={C.gold} />
          </div>
        </div>
        {scroll > 0.98 ? <Lbl at="show" d={86} x={900} y={350 + 46 + 20 + (target * lh - maxOff) + 2} s={28} c={C.gold}>← the name to pass to -a</Lbl> : null}
      </div> : null}
      <Term x={100} y={250} w={1720} cmd="why3 prove -P Alt-Ergo hello_proof.why -a split_goal_right -T HelloProof -G G2" at="a" size={OS} cps={70} />
      {S.on('a', 36) ? <Out x={100} y={OY} w={1240} code={SPLIT} size={OS} show={S.lin('a', 16, 36)} tag="copied from the source" title="example output" /> : null}
      {S.on('one') ? (['unknown', 'proved'] as Status[]).map((s, i) => <div key={i} style={{position: 'absolute', left: 1360, top: lineY(OY, OS, i) - 2}}><StatusDot st={s} o={S.lin('one', 8, i * 6)} /></div>) : null}
      {S.on('one') ? <Svg><path d={`M1420,${lineY(OY, OS, 0) + 18} h24 V${lineY(OY, OS, 1) + 18} h-24`} fill="none" stroke={C.teal} strokeWidth={4} opacity={S.lin('one', 10, 10)} /></Svg> : null}
      <Lbl at="one" d={14} x={1460} y={lineY(OY, OS, 0) + 22} s={28} c={C.teal}>one goal, split in two</Lbl>
    </>
  );
};
