// Chapters 6 and 7: the rules of type invariants, and the close.
import React from 'react';
import {turbulentDisplace} from '@remotion/effects/turbulent-displace';
import {C, FONT, MONO, H, Svg, rgba, useS} from '../kit';
import {Code, GoalChip, Fx, W} from '../series';
import {Txt, Prov, ProgCard, Toolkit, lerp, clamp01, ROSE, lineY} from '../p3';
import {TRACE} from '../model';
import {PROGS} from './a';

// ---------------------------------------------------------------- S0601 Broken in the middle (turbulentDisplace: the invariant ripples)
const TYPE_T = `type t = { mutable a: int; b: bool }
  invariant { b = true -> a >= 0 }

let f (x: t) = x.a <- x.a - 1; x.a <- 0`;
const fmt = (a: number) => (a < 0 ? `−${-a}` : String(a));
export const S0601: React.FC = () => {
  const S = useS();
  const broken = S.on('sub') && !S.on('zero', 30);
  const amp = S.ease('sub', 14) * (1 - S.ease('zero', 40));
  const a = S.on('zero') ? 0 : S.on('sub') ? -1 : 0;
  const hl = S.on('zero') ? [4] : S.on('sub') ? [4] : S.on('rec') ? [1, 2] : [];
  const col = broken ? ROSE : W.proved;
  return (
    <>
      <H color={C.violet}>Broken in the middle</H>
      <div style={{position: 'absolute', left: 100, top: 260}}><Code code={TYPE_T} size={28} w={920} hl={hl} hlColor={S.on('sub') ? C.amber : W.proved} /></div>
      <Txt x={100} y={480} s={28} c={C.dim} at="temp" width={920}>a function may break it in the middle, if it's restored before exit</Txt>
      {S.on('ok') ? <div style={{position: 'absolute', left: 100, top: 570, opacity: S.lin('ok', 10), color: C.text}}><GoalChip name="f'vc" status="proved" from="pending" at={S.at('ok', 6)} size={30} /></div> : null}
      {/* the function's span: entry on the left, exit on the right */}
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('rec', 12)}}>
        <path d="M1110,300 L1090,300 L1090,720 L1110,720" fill="none" stroke={C.dim} strokeWidth={4} />
        <path d="M1790,300 L1810,300 L1810,720 L1790,720" fill="none" stroke={C.dim} strokeWidth={4} />
        <text x={1090} y={760} textAnchor="middle" fill={C.dim} fontFamily={FONT} fontWeight={600} fontSize={26}>entry</text>
        <text x={1810} y={760} textAnchor="middle" fill={C.dim} fontFamily={FONT} fontWeight={600} fontSize={26}>exit</text>
      </svg>
      <Fx x={1140} y={320} w={640} h={130} style={{opacity: S.lin('rec', 12)}}
        effects={S.on('sub') && amp > 0.002 ? [turbulentDisplace({displacement: 'turbulent', amount: 26 * amp, size: 46, complexity: 2, evolution: S.f * 9, seed: 7, pinning: 'all'})] : []}>
        <div style={{position: 'absolute', left: 20, top: 20, width: 600, height: 90, boxSizing: 'border-box', borderRadius: 16, border: `3px solid ${col}`, background: rgba(col, 0.14),
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 40, fontWeight: 700, color: C.text}}>b = true -&gt; a &gt;= 0</div>
      </Fx>
      {S.on('rec') ? <div style={{position: 'absolute', left: 1260, top: 500, width: 380, height: 160, boxSizing: 'border-box', borderRadius: 18, border: `3px solid ${C.slate}`, background: C.panel2,
        display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingLeft: 40, fontFamily: MONO, fontSize: 40, fontWeight: 700, color: C.text, opacity: S.lin('rec', 12, 8)}}>
        <div style={{color: a < 0 ? ROSE : C.text}}>{`a = ${fmt(a)}`}</div><div>b = true</div>
      </div> : null}
      {/* the trace */}
      <div style={{position: 'absolute', left: 100, top: 840, display: 'flex', gap: 20, alignItems: 'center', fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.text}}>
        {TRACE.map((t, i) => {
          const cue = ['rec', 'sub', 'zero'][i];
          if (!S.on(cue, i ? 6 : 10)) return null;
          return <React.Fragment key={i}>
            {i ? <span style={{color: C.dim}}>→</span> : null}
            <span style={{opacity: S.lin(cue, 8, i ? 6 : 10)}}>{i === 0 ? 'a = 0, b = true ' : `a = ${fmt(t.a)} `}<span style={{color: t.ok ? W.proved : ROSE}}>{t.ok ? '✓' : '✗'}</span></span>
          </React.Fragment>;
        })}
      </div>
      <Prov x={100} y={900} at="rec" d={10} />
    </>
  );
};

// ---------------------------------------------------------------- S0602 Where it must hold again (timelines with a broken band)
const F1F2 = `let f1 (x: t) = x.a <- x.a - 1; f x; x.a <- 0

predicate p (x: t) = x.b
let f2 (x: t) = x.a <- x.a - 1; assert { p x }; x.a <- 0

let f2 (x: t) = x.a <- x.a - 1; assert { x.a < old x.a }; x.a <- 0`;
const ROWS = [
  {name: 'f1', mid: 'f x', cue: 'f1', ok: false, kind: 'hand', tag: 'another function'},
  {name: 'f2', mid: 'assert { p x }', cue: 'logic', ok: false, kind: 'hand', tag: 'logic'},
  {name: 'f2, again', mid: 'assert { x.a < old x.a }', cue: 'read', ok: true, kind: 'look', tag: 'reads a field'},
];
const Hand: React.FC<{x: number; y: number; c: string}> = ({x, y, c}) => (
  <g transform={`translate(${x},${y})`}>
    <rect x={-14} y={10} width={28} height={70} rx={10} fill={c} />
    <rect x={-24} y={-22} width={48} height={40} rx={14} fill={c} />
    {[-18, -6, 6, 18].map(dx => <rect key={dx} x={dx - 4} y={-46} width={8} height={30} rx={4} fill={c} />)}
  </g>
);
export const S0602: React.FC = () => {
  const S = useS();
  const hl = S.on('read') ? [6] : S.on('logic') ? [3, 4] : S.on('f1') ? [1] : [];
  const x0 = 360, x1 = 1300, t1 = 430, t2 = 800, t3 = 1170;
  return (
    <>
      <H color={C.violet}>Where it must hold again</H>
      <div style={{position: 'absolute', left: 100, top: 250}}><Code code={F1F2} size={25} w={1250} hl={hl} hlColor={S.on('read') ? W.proved : ROSE} /></div>
      <Prov x={1380} y={lineY(250, 25, 6) - 2} t="a second version of f2" at="read" />
      <Txt x={1380} y={290} s={26} c={C.dim} at="mid" width={440}>shaded: the stretch where the invariant may be broken</Txt>
      {ROWS.map((r, i) => {
        const y = 590 + i * 128;
        const on = S.on(r.cue);
        const reach = S.ease(r.cue, 18);
        const y0 = y;
        return (
          <React.Fragment key={i}>
            <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('mid', 12, i * 6)}}>
              <rect x={t1} y={y - 30} width={t3 - t1} height={60} rx={10} fill={rgba(C.amber, 0.16)} />
              <line x1={x0} y1={y} x2={x1} y2={y} stroke={C.slate} strokeWidth={4} />
              {[t1, t2, t3].map(t => <line key={t} x1={t} y1={y - 16} x2={t} y2={y + 16} stroke={C.text} strokeWidth={4} />)}
              <text x={x0 - 24} y={y + 10} textAnchor="end" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={28}>{r.name}</text>
              <text x={t1} y={y + 48} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={24}>a - 1</text>
              <text x={t3} y={y + 48} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={24}>{'a <- 0'}</text>
              {on && r.kind === 'hand' ? <g opacity={reach}>
                <g transform={`translate(${t2},${lerp(y0 + 70, y0 + 34, reach)}) scale(0.62)`}><Hand x={0} y={0} c={C.slate} /></g>
                <circle cx={t2} cy={y} r={14} fill={ROSE} opacity={S.lin(r.cue, 8, 18)} />
              </g> : null}
              {on && r.kind === 'look' ? <g opacity={reach} transform={`translate(${lerp(t2 - 190, t2 - 78, reach)},${y - 58})`}>
                <circle cx={0} cy={0} r={24} fill={rgba(C.teal, 0.15)} stroke={C.teal} strokeWidth={5} />
                <line x1={17} y1={17} x2={40} y2={40} stroke={C.teal} strokeWidth={7} strokeLinecap="round" />
              </g> : null}
            </svg>
            {on ? <Txt x={t2 + 40} y={y - 66} s={24} mono c={r.ok ? C.teal : ROSE} o={reach}>{r.mid}</Txt> : null}
            {S.on('mid') ? <div style={{position: 'absolute', left: 1360, top: y - 24, opacity: S.lin('mid', 12, i * 6), color: C.text}}>
              <GoalChip name={r.name} status={r.ok ? 'proved' : 'invalid'} from="pending" at={S.at(r.cue, 24)} size={26} />
            </div> : null}
            {on ? <Txt x={1620} y={y - 16} s={24} c={C.dim} o={S.lin(r.cue, 10, 24)}>{r.tag}</Txt> : null}
          </React.Fragment>
        );
      })}
      <Txt x={100} y={950} s={28} c={C.text} at="build">a record built with braces in a program: the invariant is checked right there</Txt>
    </>
  );
};

// ---------------------------------------------------------------- S0603 In the logic, always (program half, logic half)
/** A variable of the exists formula with the witness value that drops onto it. */
const Slot: React.FC<{t: string; d: number}> = ({t, d}) => {
  const S = useS();
  const v = t === '42' ? 'a' : 'b';
  const p = S.on('wit') ? S.ease('wit', 18, d) : 0;
  return (
    <span style={{position: 'relative', display: 'inline-block', color: p > 0.95 ? W.proved : C.text}}>{v}
      {S.on('wit', d) ? <span style={{position: 'absolute', left: '50%', top: lerp(-110, 44, p), transform: 'translateX(-50%)', padding: '2px 10px', borderRadius: 10, border: `3px solid ${W.proved}`,
        background: rgba(W.proved, 0.2), fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.text, opacity: S.lin('wit', 8, d), whiteSpace: 'nowrap'}}>{t}</span> : null}
    </span>
  );
};
export const S0603: React.FC = () => {
  const S = useS();
  const slide = S.ease('braces', 26);
  const stuck = S.on('braces', 26);
  const drop = (d: number) => S.ease('wit', 18, d);
  const fx = 1020, fy = 700, cw = 28 * 0.6;
  return (
    <>
      <H color={C.violet}>In the logic, always</H>
      <div style={{position: 'absolute', left: 100, top: 270, width: 820, height: 640, borderRadius: 24, border: `2px solid ${C.line}`, background: rgba(C.blue, 0.05), opacity: S.lin('logic', 12)}} />
      <div style={{position: 'absolute', left: 1000, top: 270, width: 820, height: 640, borderRadius: 24, border: `2px solid ${C.line}`, background: rgba(C.violet, 0.07), opacity: S.lin('logic', 12)}} />
      <Txt x={130} y={290} s={30} w={800} c={C.blue} at="logic">program</Txt>
      <Txt x={1030} y={290} s={30} w={800} c={C.violet} at="logic">logic</Txt>
      <Txt x={130} y={350} s={26} c={C.dim} at="logic" width={760}>built with braces; the invariant is checked on the spot</Txt>
      <Txt x={1030} y={350} s={26} c={C.dim} at="logic" width={760}>an invariant simply always holds: no braces here</Txt>
      {/* the wall between the halves */}
      <div style={{position: 'absolute', left: 955, top: 300, width: 10, height: 580, borderRadius: 5, background: rgba(C.slate, 0.4 + 0.4 * (stuck ? S.lin('braces', 8, 26) : 0)), opacity: S.lin('logic', 12)}} />
      {S.on('braces') ? <div style={{position: 'absolute', left: lerp(160, 560, slide), top: 470, padding: '12px 22px', borderRadius: 14, border: `3px solid ${stuck ? C.dim : C.blue}`,
        background: stuck ? rgba(C.dim, 0.12) : rgba(C.blue, 0.16), fontFamily: MONO, fontSize: 34, fontWeight: 700, color: stuck ? C.dim : C.text, opacity: S.lin('braces', 8)}}>{'{ a = …; b = … }'}</div> : null}
      <Txt x={560} y={560} s={26} c={C.dim} at="braces" d={30}>stops at the wall</Txt>
      {S.on('named') ? <div style={{position: 'absolute', left: fx, top: 560, opacity: S.lin('named', 10), color: C.text}}>
        <GoalChip name="t'vc" status="proved" from="unknown" at={S.at('wit', 30)} size={32} />
      </div> : null}
      {S.on('named', 6) ? <div style={{position: 'absolute', left: fx, top: fy, fontFamily: MONO, fontSize: 28, fontWeight: 600, color: C.text, whiteSpace: 'pre', opacity: S.lin('named', 10, 6)}}>
        {'exists '}<Slot t="42" d={0} />{':int, '}<Slot t="true" d={8} />{':bool. b = true -> a >= 0'}
      </div> : null}
      <Txt x={fx} y={830} s={28} mono c={W.proved} at="wit" d={26}>{'by { a = 42; b = true }'}</Txt>
    </>
  );
};

// ---------------------------------------------------------------- S0701 Three keys (callbacks: the cards, then the Toolkit card)
export const S0701: React.FC = () => {
  const S = useS();
  const cues = ['v', 'e', 't'];
  const al = S.at('along');
  const rows = [
    {code: 'variant { … }', note: 'decreases at every call or pass', at: al},
    {code: 'exception E   raise E', note: 'leave early', at: al + 10},
    {code: 'try … with', note: 'catch it', at: al + 20},
    {code: 'raises { E -> … }', note: 'what holds when it leaves', at: al + 30},
    {code: 'invariant { … } by { … }', note: 'a type invariant, with a witness', at: al + 40},
    {code: 'absurd', note: 'code that can never run', at: al + 50},
    {code: 'assert { … }', note: 'a cut: proved, then assumed', at: al + 60},
    {code: 'old x', note: 'the value at the call', at: al + 70},
    {code: 'function …', note: 'logic function: specifications only', c: C.violet, at: al + 80},
  ];
  const up = S.sp('along', 0, {damping: 18});
  return (
    <>
      <H color={C.violet}>Stops, Leaves Early, Keeps Its Shape</H>
      {PROGS.map((p, i) => {
        const g = S.on(cues[i]) ? 0.4 + 0.6 * Math.max(0, 1 - Math.abs(S.f - S.at(cues[i], 12)) / 40) : 0.4;
        return <ProgCard key={i} x={150 + i * 560} y={250} w={500} h={290} name={p.name} q={p.q} label={p.label} drop={1} turn={1} glow={g} o={S.lin('three', 12, i * 6)} s={36} />;
      })}
      {S.on('along') ? <div style={{position: 'absolute', left: 0, top: 0, transform: `translateY(${(1 - up) * 500}px)`}}>
        <Toolkit x={120} y={580} w={1680} rows={rows} s={30} cols={2} rowH={70} title="Toolkit, extended" />
      </div> : null}
    </>
  );
};
