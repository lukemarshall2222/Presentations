// Scenes for section 9: What it bought them
import React from 'react';
import {C, FONT, rgba, useS, In, H, Svg} from '../kit';
import {Illus} from '../fx';
import {Code, geo, Mark, Lab, Cap, Y22, Today, txt, clamp01, lerp, mix, bump, MONOF, PathDraw, Check, Cross, FWD, BACK, PAPER, INK} from '../motifs';

// ---------------------------------------------------------------- S9-1 · A verified hash table
const KEYS = [3, 8, 12, 17, 21, 26, 30];
export const F28: React.FC = () => {
  const S = useS();
  const RX = 100, RY = 380, RW = 780;
  const dbl = S.on('4.68s') ? S.ease('4.68s', 24) : 0;
  const n = dbl > 0 ? 10 : 5;
  const slotX = (b: number, nn: number) => RX + 20 + (b + 0.5) * ((RW - 40) / nn);
  const pos = (key: number) => {
    const b5 = key % 5, b10 = key % 10;
    const d5 = KEYS.filter(k => k % 5 === b5 && k < key).length, d10 = KEYS.filter(k => k % 10 === b10 && k < key).length;
    return {x: lerp(slotX(b5, 5), slotX(b10, 10), dbl), y: RY + 60 + lerp(d5, d10, dbl) * 52};
  };
  const clauses: [string, React.ReactNode, string?][] = [
    ['19.28s', <span><span style={{fontFamily: MONOF, color: C.red}}>Fail</span> only if the key is new and the size is already <span style={{fontFamily: MONOF}}>usize_max</span></span>, C.red],
    ['25.92s', 'otherwise, the invariant still holds'],
    ['28.00s', <span>key ↦ value{S.on('30.48s') ? <span style={{opacity: S.lin('30.48s', 10)}}>, every other key unchanged</span> : null}</span>],
    ['31.92s', 'size + 1 exactly when the key was new'],
  ];
  return (
    <>
      <H at="0.2s" color={C.gold}>A verified hash table</H>
      {S.on('3.12s') ? (
        <div style={{position: 'absolute', inset: 0, opacity: S.lin('3.12s', 10)}}>
          <div style={{position: 'absolute', left: RX, top: RY - 20, width: RW, height: 26, borderRadius: 8, background: 'linear-gradient(180deg, #59617d, #3a4160)'}} />
          {Array.from({length: n}, (_, b) => (
            <div key={b + '-' + n} style={{position: 'absolute', left: slotX(b, n) - 18, top: RY - 56, width: 36, textAlign: 'center', ...txt(24, 700, C.dim, true), opacity: dbl > 0 ? Math.min(1, dbl * 2) : 1}}>{b}</div>
          ))}
          {Array.from({length: n}, (_, b) => <div key={'p' + b + n} style={{position: 'absolute', left: slotX(b, n) - 3, top: RY + 6, width: 6, height: 40, background: '#8a93b0', borderRadius: 3}} />)}
          {KEYS.map(k => { const p = pos(k); return (
            <div key={k} style={{position: 'absolute', left: p.x - 32, top: p.y, width: 64, height: 44, borderRadius: 6, background: PAPER, border: '2px solid #c9b88f', display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(26, 800, '#b45410', true), boxShadow: '0 4px 10px rgba(0,0,0,0.35)'}}>{k}</div>
          ); })}
          <Illus x={RX} y={RY + 330} />
        </div>
      ) : null}
      <div style={{position: 'absolute', left: RX, top: 250, display: 'flex', gap: 14}}>
        {([['5.60s', 'insert'], ['6.48s', 'get'], ['7.24s', 'get_mut'], ['8.28s', 'remove']] as [string, string][]).map(([k, t]) => S.on(k) ? (
          <span key={k} style={{opacity: S.lin(k, 8), ...txt(28, 800, C.text, true), padding: '4px 16px', borderRadius: 999, border: `2px solid ${rgba(C.slate, 0.7)}`, background: rgba(C.slate, 0.12)}}>{t}</span>
        ) : null)}
      </div>
      <In at="11.76s" x={RX} y={790} from="fade"><span style={{...txt(30, 800, C.orange), padding: '6px 18px', borderRadius: 999, border: `2px solid ${C.orange}`, background: rgba(C.orange, 0.12)}}>201 lines of Rust</span></In>
      <Cap at="15.44s" x={RX} y={870} c={C.text} s={34}>behaves like a map</Cap>
      {/* s1: the insert lemma */}
      <In at="17.52s" x={980} y={260} w={840} from="right">
        <div style={{borderRadius: 20, background: '#151c36', border: `3px solid ${C.gold}`, padding: '22px 30px', boxSizing: 'border-box', height: 560}}>
          <div style={{...txt(34, 800, C.gold)}}><span style={{fontFamily: MONOF}}>insert</span>: the lemma</div>
          {clauses.map(([k, t, edge], i) => (
            <div key={i} style={{marginTop: 18, height: 100, boxSizing: 'border-box', borderRadius: 12, border: `2px ${S.on(k) ? 'solid' : 'dashed'} ${S.on(k) ? (edge ?? rgba(C.gold, 0.6)) : rgba(C.dim, 0.4)}`, padding: '10px 18px', display: 'flex', alignItems: 'center', background: S.on(k) && edge ? rgba(C.red, 0.08) : undefined}}>
              {S.on(k) ? <div style={{opacity: S.lin(k, 10), fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.text, lineHeight: 1.25}}>{t}</div> : null}
            </div>
          ))}
        </div>
      </In>
      <In at="37.92s" x={980} y={850} from="fade"><span style={{...txt(28, 700, C.gold), padding: '4px 16px', borderRadius: 999, border: `2px solid ${rgba(C.gold, 0.7)}`}}>resizing and overflow</span></In>
      <In at="39.04s" x={1330} y={850} from="fade"><span style={{...txt(28, 700, C.dim), padding: '4px 16px', borderRadius: 999, border: `2px solid ${rgba(C.dim, 0.5)}`}}>not memory</span></In>
    </>
  );
};

// ---------------------------------------------------------------- S9-2 · Four person-days
export const F29: React.FC = () => {
  const S = useS();
  const LX = 100, SX = 720, SQ = 60, GAP = 10, RY0 = 300, RH = 120;
  const rows: {k: string; n: number; c: string; label: React.ReactNode; off?: boolean}[] = [
    {k: '0.96s', n: 4, c: C.green, label: <span><b style={{color: C.green}}>Aeneas</b> · a resizing Rust table · <b>4 person-days</b></span>},
    {k: '14.08s', n: 3, c: '#7d86a3', label: <span><b>VST</b> · C · students · about three days</span>},
    {k: '20.72s', n: 5, c: '#7d86a3', label: <span><b>CFML</b> · OCaml · about a week</span>},
    {k: '28.88s', n: 20, c: '#7d86a3', label: <span><b>Low*</b> · association list · several weeks</span>, off: true},
  ];
  const br = S.on('34.88s') ? S.ease('34.88s', 16) : 0;
  return (
    <>
      <H at="0.2s" color={C.green}>Four person-days</H>
      {rows.map((r, i) => {
        const y = RY0 + i * RH;
        const open = i === 0 ? S.on(r.k) : S.on('10.80s');
        if (!open) return null;
        return (
          <div key={i} style={{opacity: S.lin(i === 0 ? r.k : '10.80s', 10, i * 2)}}>
            <div style={{position: 'absolute', left: SX - 8, top: y - 8, width: 1920 - SX, height: SQ + 16, borderTop: `1px solid ${rgba(C.line, 0.7)}`, borderBottom: `1px solid ${rgba(C.line, 0.7)}`}} />
            {S.on(r.k) ? <div style={{position: 'absolute', left: LX, top: y + 10, width: SX - LX - 30, ...txt(28, 600, C.text), whiteSpace: 'normal', opacity: S.lin(r.k, 10)}}>{r.label}</div> : null}
            {S.on(r.k) ? Array.from({length: r.n}, (_, d) => {
              const x = SX + d * (SQ + GAP);
              const o = S.lin(r.k, 6, d * (r.off ? 2 : 4)) * (r.off ? clamp01((1900 - x) / 500) : 1);
              return <div key={d} style={{position: 'absolute', left: x, top: y, width: SQ, height: SQ, borderRadius: 8, background: rgba(r.c, 0.55), border: `2px solid ${r.c}`, opacity: o}} />;
            }) : null}
          </div>
        );
      })}
      <In at="4.40s" x={SX + 4 * (SQ + GAP) + 30} y={RY0 + 8} from="left"><span style={{...txt(26, 700, C.green), padding: '4px 14px', borderRadius: 999, border: `2px solid ${rgba(C.green, 0.6)}`}}>first verified hash table in Rust</span></In>
      <In at="18.40s" x={SX + 3 * (SQ + GAP) + 30} y={RY0 + RH + 8} from="left"><span style={{...txt(26, 700, C.slate), padding: '4px 14px', borderRadius: 999, border: `2px solid ${rgba(C.slate, 0.6)}`}}>no resizing</span></In>
      <Cap at="31.52s" x={LX} y={820} c={C.text} s={32}>estimates, not a controlled study</Cap>
      {br > 0 ? <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
        <path d={`M${SX + 4 * (SQ + GAP) - GAP / 2},${RY0 + 3 * RH + SQ + 22} L${SX + 4 * (SQ + GAP) - GAP / 2},${RY0 + 3 * RH + SQ + 44} L${lerp(SX + 4 * (SQ + GAP) - GAP / 2, 1880, br)},${RY0 + 3 * RH + SQ + 44}${br > 0.98 ? ' L1880,' + (RY0 + 3 * RH + SQ + 22) : ''}`} fill="none" stroke={C.gold} strokeWidth={4} />
        <line x1={SX + 4 * (SQ + GAP) - GAP / 2} y1={RY0 - 8} x2={SX + 4 * (SQ + GAP) - GAP / 2} y2={RY0 + SQ + 8} stroke={C.gold} strokeWidth={4} opacity={br} />
      </svg> : null}
      {br > 0 ? <Lab x={SX + 4 * (SQ + GAP) + 20} y={RY0 + 3 * RH + SQ + 56} s={30} c={C.gold} o={br}>the gap is large</Lab> : null}
      <Lab x={SX} y={RY0 - 50} s={24} c={C.dim} o={S.lin('0.96s', 10)}>working days, approximate</Lab>
    </>
  );
};

// ---------------------------------------------------------------- S9-3 · Proofs from the outside; a borrow checker ahead of its time
const SUFFIX = [
  "fn get_suffix_at_x<'a>(ls: &'a mut List<u32>, x: u32) -> &'a mut List<u32> {",
  '    match ls {',
  '        Nil => { ls }',
  '        Cons(hd, tl) => {',
  '            if *hd == x { ls } else { get_suffix_at_x(tl, x) } } } }',
];
export const F30: React.FC = () => {
  const S = useS();
  const shrink = S.on('s1') ? S.ease('s1', 22) : 0;
  const k = lerp(1, 0.5, shrink);
  const split = S.on('13.84s') ? S.ease('13.84s', 18) : 0;
  const thread = S.on('9.84s') ? S.ease('9.84s', 24) : 0;
  const threadOut = S.on('9.84s', 40) ? S.lin('9.84s', 14, 40) : 0;
  const CX = 100, CY = 300, s = 24, KY = 430;
  const g = geo(CX, KY, s);
  const l5 = SUFFIX[4];
  const notThis = S.on('9.84s') ? S.lin('9.84s', 10, 10) * (1 - threadOut * 0.4) * (1 - shrink) : 0;
  return (
    <>
      <H at="0.2s" color={C.green}>Proofs from the outside</H>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `scale(${k})`, transformOrigin: '1820px 220px'}}>
        <In at="1.28s" x={CX} y={CY} w={520} from="fade">
          <div style={{borderRadius: 16, background: '#0d1328', border: `2px solid ${rgba(C.slate, 0.5)}`, padding: '20px 26px'}}>
            <div style={{...txt(26, 700, C.dim, true), marginBottom: 12}}>insert</div>
            {[0.9, 0.7, 0.8, 0.55].map((w, i) => <div key={i} style={{height: 20, width: `${w * 100}%`, borderRadius: 6, background: '#3a4260', marginBottom: 18}} />)}
          </div>
          <div style={{position: 'relative', marginTop: 10, height: 32}}><Illus x={0} y={0} /></div>
        </In>
        {S.on('9.84s') && threadOut < 1 ? <Svg><PathDraw d={`M${CX - 30},${CY + 80} C${CX + 120},${CY + 50} ${CX + 160},${CY + 130} ${CX + 260},${CY + 110} S${CX + 420},${CY + 150} ${CX + 380},${CY + 170} S${CX + 160},${CY + 190} ${CX + 200},${CY + 210} S${CX + 420},${CY + 250} ${CX + 500},${CY + 220}`} p={thread} c="#8a93b0" w={4} o={1 - threadOut} /></Svg> : null}
        {notThis > 0 ? <Lab x={CX} y={CY + 300} s={28} c={C.dim} o={notThis}>not this: assertions threaded through</Lab> : null}
        {S.on('8.24s') ? <>
          <svg style={{position: 'absolute', left: CX + 520, top: CY + 96, overflow: 'visible', opacity: S.lin('8.24s', 8)}} width={80} height={10}><line x1={0} y1={4} x2={80} y2={4} stroke={C.green} strokeWidth={3} /><circle cx={4} cy={4} r={7} fill={C.green} /></svg>
          {[0, 1].map(i => (
            <div key={i} style={{position: 'absolute', left: CX + 600, top: CY + 44 - split * 30 + (i ? split * 150 : 0), opacity: S.lin('8.24s', 10) * (i ? Math.min(1, split * 2) : 1), width: 480, boxSizing: 'border-box', borderRadius: 16, background: rgba(C.green, 0.1), border: `3px solid ${C.green}`, padding: '18px 24px'}}>
              <div style={{...txt(30, 800, C.green)}}>a lemma about insert</div>
              <div style={{...txt(28, 600, C.text), marginTop: 6}}>{split > 0.5 ? (i ? 'case: key absent' : 'case: key present') : 'proved from the outside'}</div>
            </div>
          ))}
        </> : null}
      </div>
      {/* s1: a borrow checker ahead of its time */}
      <Cap at="20.24s" x={100} y={300} c={C.text} s={34}>more general than the compiler</Cap>
      <In at="22.32s" x={0} y={0} from="fade">
        <Code x={CX} y={KY} w={1240} s={s} lang="rust" title="Rust" lines={SUFFIX} />
      </In>
      {S.on('23.36s') ? <>
        <Mark g={g} line={3} a={SUFFIX[2].indexOf('ls')} b={SUFFIX[2].indexOf('ls') + 2} c={C.orange} kind="fill" o={S.lin('23.36s', 8)} />
        <Mark g={g} line={5} a={l5.indexOf(' ls ') + 1} b={l5.indexOf(' ls ') + 3} c={C.orange} kind="fill" o={S.lin('23.36s', 8)} />
      </> : null}
      {S.on('25.36s') ? <Mark g={g} line={4} a={8} b={20} c={C.gold} kind="under" o={S.lin('25.36s', 8)} /> : null}
      {([['27.60s', <span style={{display: 'flex', alignItems: 'center', gap: 12}}>the borrow checker <Y22 s={24} /></span>, false], ['28.72s', 'Polonius · in progress', true], ['33.84s', 'Aeneas', true]] as [string, React.ReactNode, boolean][]).map(([kk, t, ok], i) => (
        <In key={kk} at={kk} x={100 + i * 0} y={700 + i * 92} from="left">
          <div style={{display: 'inline-flex', alignItems: 'center', gap: 16, padding: '10px 24px', borderRadius: 999, border: `2px solid ${ok ? C.green : C.red}`, background: rgba(ok ? C.green : C.red, 0.1), ...txt(30, 800, C.text)}}>
            <div style={{position: 'relative', width: 30, height: 30}}>{ok ? <Check x={0} y={0} s={30} p={S.lin(kk, 10)} /> : <Cross x={0} y={0} s={30} p={S.lin(kk, 10)} />}</div>
            {t}
          </div>
        </In>
      ))}
    </>
  );
};

// ---------------------------------------------------------------- S9-4 · Where Aeneas sat
const COLS = ['returns borrows', 'loops', 'closures, traits', 'extrinsic', 'executable'];
type Cell = '✓' | '–';
export const F31: React.FC = () => {
  const S = useS();
  const NX = 100, CX0 = 400, CW = 240, HY = 290, RH = 100;
  const TR = CX0 + 5 * CW; // the table's right edge, 1600
  const rowsY = {aeneas: HY + 56, el: HY + 56 + RH + 22, cr: HY + 56 + 2 * RH + 30, pr: HY + 56 + 3 * RH + 38};
  const filled = S.on('35.36s') ? S.ease('35.36s', 14) : 0;
  const cell = (v: Cell, c: number, y: number, lit = 0, extra?: React.ReactNode, fade = 0) => (
    <div key={c} style={{position: 'absolute', left: CX0 + c * CW, top: y, width: CW, height: RH}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: CW, height: 64, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', opacity: 1 - fade, ...txt(40, 800, v === '✓' ? mix('#3f8a5c', C.green, lit) : mix('#6b7392', C.text, lit))}}>{v}</div>
      {extra}
    </div>
  );
  const sub = (k: string, t: string, c: string, y: number) => S.on(k) ? <div style={{position: 'absolute', left: NX + 24, top: y + 56, opacity: S.lin(k, 8), ...txt(24, 700, c), border: `2px solid ${rgba(c, 0.6)}`, borderRadius: 999, padding: '0 12px'}}>{t}</div> : null;
  const row = (k: string, name: string, vals: Cell[], y: number, opt: {lit?: (c: number) => number; hi?: boolean; extra?: (c: number) => React.ReactNode; fade?: (c: number) => number} = {}) => S.on(k) ? (
    <div style={{opacity: S.lin(k, 10)}}>
      <div style={{position: 'absolute', left: NX, top: y, width: TR - NX, height: RH, boxSizing: 'border-box', borderRadius: 12, background: opt.hi ? rgba(C.violet, 0.12) : rgba(C.panel2, 0.6), border: opt.hi ? `2px solid ${C.violet}` : `1px solid ${rgba(C.line, 0.8)}`}} />
      <div style={{position: 'absolute', left: NX + 24, top: y + 12, ...txt(32, 800, opt.hi ? C.violet : C.text)}}>{name}</div>
      {vals.map((v, c) => cell(v, c, y, opt.lit ? opt.lit(c) : 0, opt.extra ? opt.extra(c) : null, opt.fade ? opt.fade(c) : 0))}
    </div>
  ) : null;
  const lit = (c: number) => (c === 3 && S.on('18.44s') ? S.lin('18.44s', 8) : 0) + (c === 4 && S.on('20.96s') ? S.lin('20.96s', 8) : 0);
  return (
    <>
      <H at="0.2s" color={C.violet}>Where Aeneas sat</H>
      <In at="2.00s" x={0} y={0} from="fade">
        <div style={{position: 'absolute', left: NX, top: HY - 2}}><Y22 s={24} /></div>
        {COLS.map((c, i) => <div key={i} style={{position: 'absolute', left: CX0 + i * CW, top: HY, width: CW, textAlign: 'center', ...txt(26, 700, C.dim)}}>{c}</div>)}
      </In>
      {row('3.92s', 'Electrolysis', ['–', '✓', '✓', '✓', '✓'], rowsY.el, {extra: c => c === 0 && S.on('12.56s') ? (
        <div style={{position: 'absolute', left: -20, width: CW + 40, top: 66, textAlign: 'center', opacity: S.lin('12.56s', 8), ...txt(24, 700, C.amber)}}>very restricted cases</div>) : null})}
      {sub('9.36s', 'to Lean', C.slate, rowsY.el)}
      {row('14.32s', 'Creusot', ['✓', '✓', '✓', '–', '–'], rowsY.cr, {lit})}
      {row('15.12s', 'Prusti', ['✓', '✓', '✓', '–', '–'], rowsY.pr, {lit})}
      {/* s1: the Aeneas row, on top */}
      {row('23.52s', 'Aeneas', ['✓', '–', '–', '✓', '✓'], rowsY.aeneas, {hi: true,
        lit: c => (c === 3 && S.on('26.00s') ? S.lin('26.00s', 8) : 0) + (c === 4 && S.on('27.68s') ? S.lin('27.68s', 8) : 0) + (c === 0 ? 1 : 0),
        fade: c => (c === 1 || c === 2) ? filled * 0.75 : 0,
        extra: c => (c === 1 || c === 2) ? <>
          {S.on('30.80s') ? <span style={{position: 'absolute', left: CW / 2 + 22, top: 18, opacity: S.lin('30.80s', 8) * (1 - filled * 0.6)}}><Y22 s={24} /></span> : null}
          {filled > 0 ? <span style={{position: 'absolute', left: 0, width: CW, top: 64, textAlign: 'center', opacity: filled, ...txt(26, 800, C.green)}}>since then ✓</span> : null}
        </> : null})}
      {sub('24.56s', 'safe Rust only', C.violet, rowsY.aeneas)}
      {/* s2: unsafe Rust: RustBelt, alongside */}
      <In at="38.16s" x={1660} y={rowsY.el} w={220} from="right">
        <div style={{borderRadius: 16, border: `2px solid ${C.slate}`, background: rgba(C.slate, 0.08), padding: '16px 20px', ...txt(28, 800, C.text), whiteSpace: 'normal'}}>unsafe Rust: <span style={{color: C.slate}}>RustBelt</span></div>
      </In>
      {S.on('39.36s') ? <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: S.lin('39.36s', 10)}} width={1920} height={1080}>
        <path d={`M${TR + 8},${rowsY.aeneas} L${TR + 30},${rowsY.aeneas} L${TR + 30},${rowsY.pr + RH} L${TR + 8},${rowsY.pr + RH}`} fill="none" stroke={C.slate} strokeWidth={3} />
        <line x1={TR + 30} y1={rowsY.el + 50} x2={1656} y2={rowsY.el + 50} stroke={C.slate} strokeWidth={3} />
      </svg> : null}
      <Cap at="39.36s" x={1000} y={rowsY.pr + RH + 40} w={880} c={C.text} s={32}><div style={{textAlign: 'right'}}>a complement, not a rival</div></Cap>
    </>
  );
};
