// Scenes for section 11: kani list (S11-1, S11-2).
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, H, Chip} from '../kit';
import {Term, Padlock, Mark} from '../kani';
import {Illus} from '../fx';
import {Tx, Cap, Pegboard, Outline, HTag, lerp, mo} from '../motifs';

type K = string | number;
const INK = '#1f2a44';

// ---------------------------------------------------------------- the two tables (real output, crate column left out)
export const CONTRACT_ROWS = [
  {f: 'example::implementation::bar', h: 'example::verify::check_bar'},
  {f: 'example::implementation::foo', h: 'example::verify::check_foo_u32, example::verify::check_foo_u64'},
  {f: 'example::implementation::func', h: 'example::verify::check_func'},
  {f: 'example::prep::parse', h: 'NONE'},
];

/** A two-column (or one-column) table drawn row by row. rows[i].at: when it draws; lit: a row highlight. */
const Table: React.FC<{x: number; y: number; cols: number[]; head: string[]; rows: {c: string[]; at: K; lit?: number; litC?: string; total?: boolean}[]; s?: number; at?: K; title: string; o?: number}> =
  ({x, y, cols, head, rows, s = 22, at = 0, title, o = 1}) => {
    const S = useS();
    if (!S.on(at)) return null;
    const rh = Math.round(s * 1.75);
    const W = cols.reduce((a, b) => a + b, 0);
    const cell = (t: string, i: number, c: string, wt = 500) => (
      <div key={i} style={{width: cols[i], boxSizing: 'border-box', padding: '0 12px', fontFamily: MONO, fontSize: s, fontWeight: wt, color: c, whiteSpace: 'pre', lineHeight: `${rh}px`, borderLeft: i ? `1px solid ${C.line}` : undefined}}>{t}</div>
    );
    return (
      <div style={{position: 'absolute', left: x, top: y, width: W, opacity: S.lin(at, 8) * o}}>
        <div style={{fontFamily: MONO, fontSize: s, fontWeight: 700, color: C.text, marginBottom: 6, whiteSpace: 'nowrap'}}>{title}</div>
        <div style={{display: 'flex', background: C.panel2, borderRadius: '8px 8px 0 0', border: `1px solid ${C.line}`}}>{head.map((t, i) => cell(t, i, C.dim, 700))}</div>
        {rows.map((r, j) => S.on(r.at) ? (
          <div key={j} style={{display: 'flex', borderLeft: `1px solid ${C.line}`, borderRight: `1px solid ${C.line}`, borderBottom: `1px solid ${C.line}`, opacity: S.lin(r.at, 6),
            background: r.lit ? rgba(r.litC || C.teal, 0.22 * r.lit) : r.total ? rgba(C.slate, 0.12) : undefined}}>
            {r.c.map((t, i) => cell(t, i, t === 'NONE' ? C.amber : r.total ? C.text : '#c9ced8', t === 'NONE' || r.total ? 700 : 500))}
          </div>
        ) : null)}
      </div>
    );
  };

// ---------------------------------------------------------------- S11-1 · kani list: contracts
const BOARD = {x: 100, y: 690, w: 1720, h: 300};
const OUTS = [
  {name: 'bar', w: 340, tags: [{t: 'check_bar', k: '21.5s'}]},
  {name: 'foo', w: 480, tags: [{t: 'check_foo_u32', k: '24.8s'}, {t: 'check_foo_u64', k: '26.4s'}]},
  {name: 'func', w: 340, tags: [{t: 'check_func', k: '28.0s'}]},
  {name: 'parse', w: 340, tags: []},
];
export const F29: React.FC = () => {
  const S = useS();
  const lit = (a: K, b: K) => (S.on(a) && !S.on(b) ? 1 : 0) * S.lin(a, 6);
  const pulse = S.on('30.3s') ? (S.on('30.3s', 30) ? 0.35 + 0.15 * S.lin('36.8s', 12) : 0.5 + 0.5 * Math.sin((S.f - S.at('30.3s')) / 2.4)) : 0;
  let ox = BOARD.x + 50;
  const xs = OUTS.map(o => { const x = ox; ox += o.w + 40; return x; });
  return (
    <>
      <H color={C.slate} at={0}>kani list: contracts</H>
      <Term x={100} y={226} w={1040} s={24} at="3.0s" rows={[
        {t: 'cargo kani list -Z function-contracts', cmd: true, at: '3.0s'},
        {t: 'Kani Rust Verifier 0.68.0 (cargo plugin)', at: '7.2s'},
      ]} />
      {S.on('15.2s') ? <div style={{position: 'absolute', left: 1160, top: 262, opacity: S.lin('15.2s', 8), display: 'flex', alignItems: 'center', gap: 12}}>
        <div style={{position: 'relative', width: 34, height: 44}}><Padlock x={0} y={0} s={34} /></div>
        <span style={{fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.orange}}>-Z function-contracts</span>
      </div> : null}
      <Table x={100} y={378} at="16.6s" s={22} title="Contracts:" cols={[420, 860]} head={['Function', 'Contract Harnesses (#[kani::proof_for_contract])']} rows={[
        {c: [CONTRACT_ROWS[0].f, CONTRACT_ROWS[0].h], at: S.at('16.6s', 4), lit: lit('21.5s', '22.9s')},
        {c: [CONTRACT_ROWS[1].f, CONTRACT_ROWS[1].h], at: S.at('16.6s', 8), lit: lit('22.9s', '28.0s')},
        {c: [CONTRACT_ROWS[2].f, CONTRACT_ROWS[2].h], at: S.at('16.6s', 12), lit: lit('28.0s', '29.5s')},
        {c: [CONTRACT_ROWS[3].f, CONTRACT_ROWS[3].h], at: S.at('16.6s', 16), lit: pulse, litC: C.amber},
        {c: ['Total: 4', '4'], at: '31.3s', total: true},
      ]} />
      {/* the shadow board (illustration) */}
      <In at="16.6s" d={6} x={0} y={0} from="fade" w={1920} h={1080}>
        <Pegboard x={BOARD.x} y={BOARD.y} w={BOARD.w} h={BOARD.h} />
        {OUTS.map((o, i) => <Outline key={o.name} x={xs[i]} y={BOARD.y + 40} w={o.w} h={BOARD.h - 70} label={o.name} ls={26} glow={o.name === 'parse' ? pulse : 0} />)}
        {OUTS[1].tags.length ? [0.27, 0.73].map(f => <div key={f} style={{position: 'absolute', left: xs[1] + OUTS[1].w * f - 7, top: BOARD.y + 33, width: 14, height: 14, borderRadius: 7, background: C.slate, border: '3px solid #15171c'}} />) : null}
      </In>
      <Illus at="16.6s" x={1640} y={BOARD.y - 40} />
      {OUTS.map((o, i) => o.tags.map((t, j) => {
        const n = o.tags.length;
        const cx = xs[i] + o.w * (n === 1 ? 0.5 : j === 0 ? 0.27 : 0.73);
        const tw = t.t.length * 22 * 0.6 + 33;
        return S.on(t.k) ? <HTag key={t.t} x={cx - tw / 2} y={BOARD.y + 40} t={t.t} s={22} drop={S.ease(t.k, 12)} /> : null;
      }))}
      <Tx at="30.3s" x={xs[3] + 20} y={BOARD.y + 90} w={300} s={26} c={C.amber} wt={700}>no harness hangs here</Tx>
    </>
  );
};

// ---------------------------------------------------------------- S11-2 · kani list: harnesses and files
const PAD = {x: 100, y: 250, w: 780, h: 640};
const HARN = ['example::verify::check_bar', 'example::verify::check_foo_u32', 'example::verify::check_foo_u64', 'example::verify::check_func', 'example::verify::check_modify', 'example::verify::check_new'];
const JSON_TOT = ['"totals": {', '  "standard-harnesses": 2,', '  "contract-harnesses": 4,', '  "functions-under-contract": 4', '}'];
const MD_LINES = ['Contracts:', '| | Crate | Function | …', '| ----- | -------- | …', '', 'Standard Harnesses …', '| | Crate | Harness |', '| ----- | -------- | …'];

const Sheet: React.FC<{x: number; y: number; w: number; h: number; rot?: number; o?: number; children?: React.ReactNode}> = ({x, y, w, h, rot = 0, o = 1, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, transform: `rotate(${rot}deg)`, transformOrigin: 'top left', opacity: o, borderRadius: 6, background: '#f3efe4', boxShadow: '0 10px 30px rgba(0,0,0,0.45)', borderTop: '3px dashed #9a937f', overflow: 'hidden'}}>{children}</div>
);

export const F30: React.FC = () => {
  const S = useS();
  const shrink = S.ease('8.0s', 14);
  const tear1 = S.ease('9.5s', 18), tear2 = S.ease('11.9s', 18);
  const fan = S.ease('18.2s', 16);
  const vcol = S.lin('21.8s', 12);
  const fill = (i: number) => S.lin('29.0s', 6, i * 3);
  const sheets = [
    {k: '9.5s', p: tear1, x: 960, y: 250, w: 400, h: 300, name: 'kani-list.md', flag: '--format markdown', lines: MD_LINES},
    {k: '11.9s', p: tear2, x: 1400, y: 250, w: 480, h: 300, name: 'kani-list.json', flag: '--format json', lines: JSON_TOT},
  ];
  return (
    <>
      <H color={C.slate} at={0}>kani list: harnesses and files</H>
      {/* the two tables, before they shrink onto the pad */}
      {shrink < 1 ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: 1 - shrink, transform: `scale(${1 - 0.4 * shrink})`, transformOrigin: `${PAD.x}px ${PAD.y}px`}}>
          <Table x={100} y={230} at={0} s={22} title="Contracts:" cols={[420, 860]} head={['Function', 'Contract Harnesses (#[kani::proof_for_contract])']}
            rows={[...CONTRACT_ROWS.map(r => ({c: [r.f, r.h], at: 0 as K})), {c: ['Total: 4', '4'], at: 0, total: true}]} o={0.5} />
          <Table x={100} y={560} at="0.6s" s={22} title="Standard Harnesses (#[kani::proof]):" cols={[460]} head={['Harness']} rows={[
            {c: ['example::verify::check_modify'], at: '4.6s'}, {c: ['example::verify::check_new'], at: '5.9s'}, {c: ['Total: 2'], at: '7.0s', total: true},
          ]} />
        </div>
      ) : null}
      {/* the pad (illustration) */}
      {S.on('8.0s') ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: S.lin('8.0s', 12)}}>
          {[2, 1].map(k => <div key={k} style={{position: 'absolute', left: PAD.x + k * 5, top: PAD.y + k * 6, width: PAD.w, height: PAD.h, borderRadius: 6, background: k === 2 ? '#cfc9b8' : '#e2dccb'}} />)}
          <Sheet x={PAD.x} y={PAD.y} w={PAD.w} h={PAD.h}>
            <div style={{position: 'absolute', left: 0, top: 0, width: PAD.w, height: 34, background: '#4a5160'}} />
            <div style={{position: 'absolute', left: 28, top: 56, fontFamily: FONT, fontSize: 28, fontWeight: 800, color: INK}}>kani list</div>
            <div style={{position: 'absolute', left: 28, top: 104, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: '#3d7fe0'}}>harnesses</div>
            {HARN.map((h, i) => <div key={h} style={{position: 'absolute', left: 28, top: 150 + i * 54 + (i >= 4 ? 30 : 0), fontFamily: MONO, fontSize: 22, color: INK, whiteSpace: 'pre'}}>{h}</div>)}
            <div style={{position: 'absolute', left: 28, top: 150 + 4 * 54 - 4, width: 460, height: 2, background: '#b9b29d'}} />
            {/* the verdict column */}
            {vcol > 0 ? <>
              <div style={{position: 'absolute', left: 560, top: 96, width: 2, height: (150 + 6 * 54 + 30 - 96) * vcol, background: INK}} />
              <div style={{position: 'absolute', left: 580, top: 104, fontFamily: FONT, fontSize: 24, fontWeight: 800, fontStyle: 'italic', color: INK, opacity: vcol}}>verdict</div>
              {HARN.map((h, i) => (
                <div key={h} style={{position: 'absolute', left: 584, top: 144 + i * 54 + (i >= 4 ? 30 : 0), width: 150, height: 40, boxSizing: 'border-box', borderRadius: 6, border: `2px solid ${fill(i) > 0 ? '#2fa86a' : '#9a937f'}`, background: rgba('#2fa86a', 0.85 * fill(i)), opacity: vcol,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 24, fontWeight: 800, color: '#ffffff'}}>{fill(i) > 0.5 ? '✓' : ''}</div>
              ))}
            </> : null}
          </Sheet>
        </div>
      ) : null}
      <Illus at="8.0s" x={PAD.x + PAD.w - 170} y={PAD.y + PAD.h + 18} />
      {/* sheets torn off, with the runs behind them */}
      {sheets.map(sh => S.on(sh.k) ? (
        <React.Fragment key={sh.name}>
          {fan > 0 ? [2, 1].map(k => <Sheet key={k} x={sh.x + k * 16 * fan} y={sh.y - k * 8 * fan} w={sh.w} h={sh.h} rot={k * 3 * fan} o={0.55} />) : null}
          <Sheet x={lerp(PAD.x, sh.x, sh.p)} y={lerp(PAD.y, sh.y, sh.p)} w={lerp(PAD.w, sh.w, sh.p)} h={lerp(PAD.h, sh.h, sh.p)} rot={-2 * sh.p}>
            <div style={{position: 'absolute', left: 20, top: 18, fontFamily: MONO, fontSize: 26, fontWeight: 800, color: INK}}>{sh.name}</div>
            {sh.lines.map((l, i) => <div key={i} style={{position: 'absolute', left: 20, top: 66 + i * 32, fontFamily: MONO, fontSize: 22, color: '#3a4560', whiteSpace: 'pre'}}>{l}</div>)}
          </Sheet>
          <In at={sh.k} d={10} x={sh.x} y={sh.y + sh.h + 22}><Chip color={C.slate} mono size={24}>{sh.flag}</Chip></In>
        </React.Fragment>
      ) : null)}
      <Tx at="18.2s" x={1400 - 440} y={628} s={26} c={C.dim} wt={700}>one per run: keep it, check it in CI, track it</Tx>
      {/* list only reads the code */}
      <Cap at="23.3s" x={960} y={690} w={900} c={C.slate}>{mo('list')} reads the code; it doesn't verify anything</Cap>
      <Term x={920} y={770} w={960} s={22} at="26.8s" rows={[
        {t: 'cargo kani -Z function-contracts', cmd: true, at: '26.8s'},
        {t: 'Complete - 6 successfully verified harnesses, 0 failures, 6 total.', c: C.green, at: '29.0s'},
      ]} />
      <Mark x={PAD.x + PAD.w + 14} y={PAD.y + 140} s={44} kind="ok" at="29.4s" />
    </>
  );
};
