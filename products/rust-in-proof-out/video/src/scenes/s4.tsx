// Scenes for section 4: Step 2: LLBC to Lean
import React from 'react';
import {C, FONT, MONO, H, Svg, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {P, monoStack} from '../palette';
import {CodeLine} from '../lean';
import {Route, Term, termX, termY, Lab, Paper, TokBox, LangCard, tok, colOf, clamp01, lerp} from '../motifs';
import {RUST_ADD} from './s0';

// ================================================================ F10 Step 2: aeneas, a translation order
const L0 = 'aeneas -backend lean my_crate.llbc \\';
const L1 = '    -dest proofs -subdir /MyCrate/Code \\';
const L2 = '    -split-files -namespace MyCrate';
export const F10: React.FC = () => {
  const S = useS();
  const TX = 100, TY = 260, s = 28, cw = 0.6 * s;
  const seg = (line: number, col: number, len: number) => ({x: TX + termX(s, col), y: TY + termY(s, line) - 2, w: len * cw, h: s * 1.45 + 4});
  const sBack = seg(0, 13 + L0.indexOf('-backend lean'), 13);
  const sDest = seg(1, L1.indexOf('-dest'), 34);
  const sSplit = seg(2, L2.indexOf('-split-files'), 12);
  const sNs = seg(2, L2.indexOf('-namespace'), 18);
  const cur = S.on('s4') ? 3 : S.on('s3') ? 2 : S.on('s2') ? 1 : S.on('s1') ? 0 : -1;
  const segs = [sBack, sDest, sSplit, sNs];
  // the order form
  const OX = 100, OY = 520, OW = 1720, OH = 390;
  const F = [[OX + 30, OY + 70], [OX + 880, OY + 70], [OX + 30, OY + 225], [OX + 880, OY + 225]];
  const FW = 810, FH = 140;
  const labels = ['Target language', 'Deliver to', 'Files', 'Names'];
  const fly = S.ease('8.56s', 18);
  const flyP = [lerp(sBack.x, F[0][0] + 24, fly), lerp(sBack.y, F[0][1] + 52, fly)];
  const dest = S.on('15.04s') ? 'proofs/MyCrate/Code/' : 'proofs/';
  const destN = S.on('15.04s') ? Math.ceil(7 + 13 * S.lin('15.04s', 12)) : Math.ceil(7 * S.lin('13.04s', 8));
  return (
    <>
      <H at={0}>Step 2: LLBC to Lean</H>
      <Route lit={[{i: 0, at: 0}, {i: 1, at: '0.40s'}]} />
      {S.on('5.68s') ? (
        <Term x={TX} y={TY} w={1000} s={s} o={Math.min(1, S.sp('5.68s') * 1.5)} lines={[
          {p: '~/my_crate $', t: L0, at: '5.68s', dur: 10},
          {t: L1, at: '5.68s', d: 10, dur: 9},
          {t: L2, at: '5.68s', d: 19, dur: 8},
        ]} />
      ) : null}
      {cur >= 0 ? <TokBox {...segs[cur]} c={C.blue} p={S.lin(['s1', 's2', 's3', 's4'][cur], 8)} fill={0.18} /> : null}
      {/* the translation order */}
      {S.on('5.68s') ? (
        <Paper x={OX} y={OY} w={OW} h={OH} o={Math.min(1, S.sp('5.68s', 6) * 1.5)}>
          <div style={{position: 'absolute', left: 30, top: 18, fontFamily: FONT, fontSize: 26, fontWeight: 800, color: C.dim, letterSpacing: 3, textTransform: 'uppercase'}}>translation order</div>
        </Paper>
      ) : null}
      <Illus x={OX + OW - 190} y={OY + 18} t="illustration" at="5.68s" d={10} />
      {S.on('5.68s') ? F.map(([x, y], i) => (
        <div key={i} style={{position: 'absolute', left: x, top: y, width: FW, height: FH, opacity: S.lin('5.68s', 10, 8 + i * 2), boxSizing: 'border-box', borderBottom: `2.5px solid ${rgba(C.slate, 0.5)}`, borderLeft: `2.5px solid ${rgba(C.slate, 0.25)}`, borderRadius: '0 0 0 8px'}}>
          <div style={{position: 'absolute', left: 18, top: 6, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, letterSpacing: 1.5, textTransform: 'uppercase'}}>{labels[i]}</div>
        </div>
      )) : null}
      {/* -backend lean lifts out of the terminal and drops into Target language */}
      {S.on('8.56s') ? (
        <div style={{position: 'absolute', left: flyP[0], top: flyP[1] - 30 * Math.sin(fly * Math.PI), fontFamily: monoStack(MONO), fontSize: fly < 1 ? 28 : 44, fontWeight: 700, color: fly < 1 ? C.blue : C.violet}}>
          {fly < 1 ? '-backend lean' : 'Lean'}
        </div>
      ) : null}
      {/* Deliver to */}
      {S.on('13.04s') ? <div style={{position: 'absolute', left: F[1][0] + 24, top: F[1][1] + 58, fontFamily: monoStack(MONO), fontSize: 40, fontWeight: 700, color: C.blue}}>{dest.slice(0, destN)}</div> : null}
      {/* Files: three pages, separately */}
      {S.on('19.68s') ? (
        <div style={{position: 'absolute', left: F[2][0] + 24, top: F[2][1] + 44, display: 'flex', gap: 22, alignItems: 'flex-end'}}>
          {['types', 'functions', 'templates'].map((t, i) => {
            const p = S.sp('19.68s', i * 5);
            return (
              <div key={t} style={{display: 'flex', alignItems: 'center', gap: 10, opacity: Math.min(1, p * 1.5), transform: `translateY(${(1 - p) * 20}px)`}}>
                <svg width={36} height={46}><path d="M3,3 L24,3 L33,12 L33,43 L3,43 Z" fill={P.panel} stroke={C.violet} strokeWidth={2.5} /><line x1={9} y1={20} x2={27} y2={20} stroke={C.slate} strokeWidth={2} /><line x1={9} y1={29} x2={23} y2={29} stroke={C.slate} strokeWidth={2} /></svg>
                <span style={{fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.text}}>{t}</span>
              </div>
            );
          })}
          <span style={{fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.dim, opacity: S.lin('19.68s', 10, 14)}}>separately</span>
        </div>
      ) : null}
      {/* Names */}
      {S.on('24.32s') ? (
        <div style={{position: 'absolute', left: F[3][0] + 24, top: F[3][1] + 52, display: 'flex', gap: 20, alignItems: 'baseline', opacity: S.lin('24.32s', 8)}}>
          <span style={{fontFamily: monoStack(MONO), fontSize: 34, fontWeight: 700}}><span style={{color: C.violet}}>MyCrate.</span><span style={{color: C.text}}>{S.on('26.08s') ? 'add_overflow' : '…'}</span></span>
          {S.on('26.08s') ? <span style={{opacity: S.lin('26.08s', 10)}}>
            <span style={{fontFamily: monoStack(MONO), fontSize: 34, fontWeight: 700, color: C.gold}}>add_overflow</span>
            <span style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim, marginLeft: 8}}>yours</span>
          </span> : null}
        </div>
      ) : null}
    </>
  );
};

// ================================================================ F11 What lands in Code/
const Gap: React.FC<{mark?: string; p?: number}> = ({mark, p = 0}) => (
  <span style={{position: 'relative', display: 'inline-block', fontFamily: monoStack(MONO), fontSize: 24, fontWeight: 700, color: C.gold, border: `2px dashed ${rgba(C.gold, 0.6)}`, borderRadius: 6, padding: '0 8px', margin: '0 8px'}}>
    [ … ]{mark && p > 0 ? <sup style={{position: 'absolute', right: -16, top: -10, fontFamily: FONT, fontSize: 22, color: C.gold, opacity: p}}>{mark}</sup> : null}
  </span>
);
export const F11: React.FC = () => {
  const S = useS();
  const PX = (i: number) => 100 + i * 440, PY = 320, PW = 400, PH = 410;
  const pages = [
    {n: 'Types.lean', at: '2.24s', cap: 'structs and enums, as Lean types', tmpl: false},
    {n: 'Funs.lean', at: '7.28s', cap: 'functions', tmpl: false},
    {n: 'TypesExternal_Template.lean', at: '12.00s', cap: '', tmpl: true},
    {n: 'FunsExternal_Template.lean', at: '12.00s', cap: '', tmpl: true},
  ];
  const fn = S.on('16.96s') ? S.lin('16.96s', 10) : 0;
  const ghost = S.ease('26.24s', 24);
  return (
    <>
      <H at={0}>What lands in Code/</H>
      <Lab x={100} y={236} at="1.20s" s={38} c={C.blue} mono>proofs/MyCrate/Code/</Lab>
      {pages.map((pg, i) => {
        if (!S.on(pg.at, i === 3 ? 4 : 0)) return null;
        const p = S.sp(pg.at, i === 3 ? 4 : 0);
        return (
          <div key={pg.n} style={{position: 'absolute', left: PX(i), top: PY, width: PW, height: PH, opacity: Math.min(1, p * 1.5), transform: `translateY(${(1 - p) * 30}px)`}}>
            <Paper x={0} y={0} w={PW} h={PH} dashed={pg.tmpl} style={{background: pg.tmpl ? rgba(C.panel, 0.7) : C.panel, borderColor: pg.tmpl ? rgba(C.gold, 0.5) : rgba(C.violet, 0.5)}}>
              <div style={{position: 'absolute', left: 18, top: 14, fontFamily: monoStack(MONO), fontSize: 23, fontWeight: 700, color: pg.tmpl ? C.gold : C.violet, whiteSpace: 'nowrap'}}>{pg.n}</div>
              {pg.cap ? <div style={{position: 'absolute', left: 18, top: 56, width: PW - 36, fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.text, lineHeight: 1.25}}>{pg.cap}</div> : null}
              {/* lines */}
              {!pg.tmpl ? [0.8, 0.55, 0.7, 0.45].map((w, k) => <div key={k} style={{position: 'absolute', left: 18, top: 160 + k * 34, width: (PW - 60) * w, height: 12, borderRadius: 6, background: rgba(C.slate, 0.3)}} />) : null}
              {i === 1 ? <div style={{position: 'absolute', left: 18, top: 310}}>
                {S.on('10.64s') ? <TokBox x={4 * 14.4} y={0} w={6 * 14.4} h={24 * 1.36} c={C.slate} p={S.lin('10.64s', 8)} fill={0.25} /> : null}
                <CodeLine x={0} y={0} t="… : Result U32" s={24} />
              </div> : null}
              {pg.tmpl ? <div style={{position: 'absolute', left: 18, top: 70, width: PW - 36}}>
                {[0, 1].map(k => (
                  <div key={k} style={{display: 'flex', alignItems: 'center', height: 52}}>
                    <div style={{width: 70 + k * 30, height: 12, borderRadius: 6, background: rgba(C.slate, 0.3)}} />
                    <Gap mark={String(k + 1)} p={fn} />
                    <div style={{width: 80, height: 12, borderRadius: 6, background: rgba(C.slate, 0.3)}} />
                  </div>
                ))}
                <div style={{display: 'flex', alignItems: 'center', height: 52}}><div style={{width: 230, height: 12, borderRadius: 6, background: rgba(C.slate, 0.3)}} /></div>
              </div> : null}
              {pg.tmpl && fn > 0 ? (
                <div style={{position: 'absolute', left: 18, right: 18, bottom: 18, borderTop: `1.5px solid ${rgba(PAPER2, 0.4)}`, paddingTop: 10, opacity: fn}}>
                  <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim, fontStyle: 'italic'}}>1 no translation</div>
                  {(i === 3 ? S.on('18.72s') : S.on('20.64s')) ? <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.gold, fontStyle: 'italic', opacity: S.lin(i === 3 ? '18.72s' : '20.64s', 10)}}>
                    2 {i === 3 ? 'a call into C' : 'standard-library internals'}</div> : null}
                </div>
              ) : null}
            </Paper>
            {pg.tmpl && S.on('22.08s') ? (() => {
              const q = S.sp('22.08s', i === 3 ? 4 : 0, {damping: 10});
              return <div style={{position: 'absolute', right: 16, top: -24, transform: `rotate(${4 - 4 * q}deg) translateY(${(1 - q) * -20}px)`, opacity: Math.min(1, q * 1.5), fontFamily: FONT, fontSize: 26, fontWeight: 800, color: C.bg, background: C.gold, borderRadius: 8, padding: '3px 14px'}}>yours to finish</div>;
            })() : null}
          </div>
        );
      })}
      <Illus x={PX(2)} y={PY + PH + 14} t="illustration" at="16.96s" />
      {/* without -split-files: one file */}
      {ghost > 0 ? (
        <>
          {[0, 1, 2, 3].map(i => (
            <div key={i} style={{position: 'absolute', left: lerp(PX(i) + 100, 800, ghost), top: lerp(PY + 100, 800, ghost), width: lerp(200, 150, ghost), height: lerp(200, 150, ghost), borderRadius: 10, border: `2px solid ${rgba(C.slate, 0.4)}`, background: rgba(C.slate, 0.08), opacity: 0.6}} />
          ))}
          <Lab x={980} y={836} at="26.24s" d={14} s={30} c={C.dim}>without <span style={{fontFamily: MONO, color: C.slate}}>-split-files</span>: one file</Lab>
        </>
      ) : null}
    </>
  );
};
const PAPER2 = '#d8ccb4';

// ================================================================ F12 The function, translated: alignment links
const LEAN_ADD = `def add_overflow (a : U32) (b : U32) : Result U32 :=
  a + b`;
export const F12: React.FC = () => {
  const S = useS();
  const s = 34, RX = 200, RY = 280, LX = 200, LY = 540;
  const R0 = RUST_ADD.split('\n')[0], N0 = LEAN_ADD.split('\n')[0];
  const rT = (col: number, len: number) => { const t = tok(s, 0, col, len); return {x: RX + t.x + t.w / 2, y: RY + t.y + t.h - 4}; };
  const lT = (col: number, len: number) => { const t = tok(s, 0, col, len); return {x: LX + t.x + t.w / 2, y: LY + t.y + 4}; };
  const links: {a: {x: number; y: number}; b: {x: number; y: number}; at: string; c: string; d?: number}[] = [
    {a: rT(colOf(R0, 'add_overflow'), 12), b: lT(colOf(N0, 'add_overflow'), 12), at: '6.32s', c: C.blue},
    {a: rT(colOf(R0, '(a') + 1, 1), b: lT(colOf(N0, '(a') + 1, 1), at: '7.52s', c: C.blue},
    {a: rT(colOf(R0, 'b:'), 1), b: lT(colOf(N0, '(b') + 1, 1), at: '7.52s', c: C.blue, d: 4},
    {a: rT(colOf(R0, 'u32', 0), 3), b: lT(colOf(N0, 'U32', 0), 3), at: '8.88s', c: C.slate},
    {a: rT(colOf(R0, 'u32', 1), 3), b: lT(colOf(N0, 'U32', 1), 3), at: '8.88s', c: C.slate, d: 4},
    {a: rT(colOf(R0, 'u32', 2), 3), b: lT(colOf(N0, 'U32', 2), 3), at: '12.28s', c: C.slate},
  ];
  const rb = tok(s, 1, 4, 5), lb = tok(s, 1, 2, 5);
  const res = tok(s, 0, colOf(N0, 'Result'), 6);
  const resP = S.on('14.56s') ? S.lin('14.56s', 10) : 0;
  return (
    <>
      <H at={0}>The function, translated</H>
      <div style={{position: 'absolute', left: RX, top: RY, opacity: Math.min(1, S.sp('0.56s') * 1.5), transform: `translateY(${(1 - S.sp('0.56s')) * -30}px)`}}>
        <LangCard x={0} y={0} w={1000} lang="rust" code={RUST_ADD} s={s} />
      </div>
      {S.on('2.00s') ? (
        <div style={{position: 'absolute', left: LX, top: LY, opacity: Math.min(1, S.sp('2.00s') * 1.5), transform: `translateY(${(1 - S.sp('2.00s')) * 30}px)`}}>
          <LangCard x={0} y={0} w={1180} lang="lean" code={LEAN_ADD} s={s}>
            <TokBox x={res.x} y={res.y + 2} w={res.w} h={res.h - 4} c={C.gold} p={resP} fill={0.2} />
          </LangCard>
        </div>
      ) : null}
      <Svg>
        {links.map((l, i) => {
          if (!S.on(l.at, l.d ?? 0)) return null;
          const p = S.ease(l.at, 14, l.d ?? 0);
          const len = Math.hypot(l.b.x - l.a.x, l.b.y - l.a.y);
          return <g key={i}>
            <circle cx={l.a.x} cy={l.a.y} r={4} fill={l.c} />
            <line x1={l.a.x} y1={l.a.y} x2={l.b.x} y2={l.b.y} stroke={l.c} strokeWidth={2.5} strokeDasharray={`${len * p} ${len}`} opacity={0.9} />
            {p > 0.95 ? <circle cx={l.b.x} cy={l.b.y} r={4} fill={l.c} /> : null}
          </g>;
        })}
        {S.on('7.52s') ? (() => {
          const a = {x: RX + rb.x - 6, y: RY + rb.y + rb.h / 2}, b = {x: LX + lb.x - 6, y: LY + lb.y + lb.h / 2};
          const p = S.ease('7.52s', 18, 8);
          return <path d={`M${a.x},${a.y} C${RX - 70},${a.y} ${LX - 70},${b.y} ${b.x},${b.y}`} fill="none" stroke={C.blue} strokeWidth={2.5} pathLength={1} strokeDasharray={`${p} 1`} opacity={0.9} />;
        })() : null}
        {resP > 0 ? <g opacity={resP}>
          <line x1={LX + 1180 + 16} y1={LY + res.y + res.h / 2} x2={LX + 1180 + 50} y2={LY + res.y + res.h / 2} stroke={C.gold} strokeWidth={3} />
          <circle cx={LX + 1180 + 16} cy={LY + res.y + res.h / 2} r={6} fill={C.gold} />
        </g> : null}
      </Svg>
      <Lab x={LX + 1180 + 62} y={LY + res.y + 4} at="14.56s" s={30} c={C.gold} weight={700}>added in translation</Lab>
      {S.on('19.12s') ? (
        <div style={{position: 'absolute', left: LX, top: 790, fontFamily: FONT, fontSize: 42, fontWeight: 700, color: C.dim, opacity: S.lin('19.12s', 10)}}>
          the Rust leaves this unsaid: {S.on('21.36s') ? <span style={{color: C.red, opacity: S.lin('21.36s', 8)}}>this addition might fail</span> : null}
        </div>
      ) : null}
    </>
  );
};
void clamp01;
