// Part 1, which tool: slides 6-3-1, 6-4-1, 6-4-2, 6-5-1 and 6-6-1.
import React from 'react';
import {zigzag} from '@remotion/effects/zigzag';
import {C, FONT, MONO, rgba, useS, In, T, Svg, Arrow, Card, rnd} from '../kit';
import {CodeCard, Term, CBMC, Stamp, TimeChip, Mark} from '../kani';
import {Fx} from '../fx';
import {Cap, mix, bell, interpolate, CL} from '../motifs';

// ---------------------------------------------------------------- 6-3-1 · When to reach for Kani
export const S0101: React.FC = () => {
  const S = useS();
  const LX = 1120, LW = 600;
  const rungs = [{y: 820, t: 'unit tests', c: C.blue}, {y: 600, t: 'property tests · fuzzing', c: C.violet}, {y: 380, t: 'proof (Kani)', c: C.teal}];
  const ks = ['k1', 'k2', 'k3'];
  const opened = ks.filter(k => S.on(k, 14)).length;
  const lit = S.ease('k3', 16, 16);
  return (
    <>
      <In at="ladder" x={100} y={150} from="left"><T s={56} w={800}>When is the top rung worth it?</T></In>
      {/* the ladder: two rails and three rungs */}
      <Svg>
        {S.on('ladder') ? <>
          <line x1={LX} y1={300} x2={LX} y2={920} stroke={C.slate} strokeWidth={10} strokeLinecap="round" opacity={S.lin('ladder', 12)} />
          <line x1={LX + LW} y1={300} x2={LX + LW} y2={920} stroke={C.slate} strokeWidth={10} strokeLinecap="round" opacity={S.lin('ladder', 12)} />
        </> : null}
      </Svg>
      {rungs.map((r, i) => {
        const top = i === 2;
        const on = top ? lit : 1;
        return (
          <In key={i} at="ladder" d={6 + (2 - i) * 6} x={LX - 20} y={r.y - 40} w={LW + 40} h={80} from="fade">
            <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 16, background: rgba(r.c, 0.08 + 0.2 * on), border: `3px solid ${rgba(r.c, 0.35 + 0.6 * on)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 34, fontWeight: 800, color: top ? (on > 0.5 ? C.text : C.dim) : C.text}}>{r.t}</div>
          </In>
        );
      })}
      {/* three bolts hold the top rung shut; each ticked condition slides one out */}
      {S.on('ladder', 18) ? [0, 1, 2].map(i => {
        const out = S.ease(ks[i], 16, 8);
        return <div key={i} style={{position: 'absolute', left: LX + 120 + i * 180 + out * 40, top: 366 - out * 90, width: 64, height: 28, borderRadius: 8, background: C.slate, border: `3px solid ${C.bg}`, opacity: 1 - out, boxShadow: '0 4px 12px rgba(0,0,0,0.5)'}} />;
      }) : null}
      {/* the checklist */}
      {[['k1', 'An important project, in Rust'], ['k2', 'Already invested heavily in testing'], ['k3', 'Wants much higher assurance']].map(([k, t], i) => (
        <In key={k} at={k} x={110} y={330 + i * 130} w={880} from="left">
          <div style={{display: 'flex', alignItems: 'center', gap: 24}}>
            <div style={{width: 58, height: 58, borderRadius: 12, border: `4px solid ${C.teal}`, position: 'relative', flexShrink: 0}}>
              <Mark x={-1} y={-1} s={56} kind="ok" at={k} d={6} />
            </div>
            <T s={38} w={700}>{t}</T>
          </div>
        </In>
      ))}
      <In at="mid" x={110} y={760} w={900} from="up">
        <div style={{background: rgba(C.gold, 0.14), border: `3px solid ${C.gold}`, borderRadius: 14, padding: '14px 22px', fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.gold}}>middle rung not tried yet? start there: it's cheap, and it finds a lot</div>
      </In>
      {opened ? null : null}
    </>
  );
};

// ---------------------------------------------------------------- 6-4-1 · Three ways to check a property
const Square: React.FC<{x: number; y: number; s: number; kind: 0 | 1 | 2; at: string}> = ({x, y, s, kind, at}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const p = S.lin(at, 60);
  const dots: {x: number; y: number}[] = [];
  if (kind === 0) {
    // unguided: anywhere; a dot that finds a new branch spawns neighbours
    for (let i = 0; i < 26; i++) {
      const dx = rnd('f' + i), dy = rnd('g' + i);
      dots.push({x: dx, y: dy});
      if (i % 5 === 0) for (let j = 0; j < 3; j++) dots.push({x: Math.min(0.98, dx + (rnd(`h${i}${j}`) - 0.5) * 0.12), y: Math.min(0.98, dy + (rnd(`k${i}${j}`) - 0.5) * 0.12)});
    }
  } else if (kind === 1) {
    // guided: clusters on edges and corners
    const cs = [[0.04, 0.04], [0.96, 0.96], [0.04, 0.96], [0.5, 0.04], [0.96, 0.4], [0.45, 0.55]];
    cs.forEach((c, ci) => { for (let j = 0; j < 7; j++) dots.push({x: Math.max(0.02, Math.min(0.98, c[0] + (rnd(`c${ci}${j}`) - 0.5) * 0.16)), y: Math.max(0.02, Math.min(0.98, c[1] + (rnd(`d${ci}${j}`) - 0.5) * 0.16))}); });
  }
  const bound = 0.8;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: s, height: s, opacity: Math.min(1, p * 4)}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 10, border: `2px solid ${C.line}`, backgroundImage: `linear-gradient(${rgba(C.slate, 0.12)} 1px, transparent 1px), linear-gradient(90deg, ${rgba(C.slate, 0.12)} 1px, transparent 1px)`, backgroundSize: `${s / 12}px ${s / 12}px`}} />
      {kind < 2 ? dots.map((d, i) => {
        const t = interpolate(p, [i / dots.length * 0.8, i / dots.length * 0.8 + 0.1], [0, 1], CL);
        return <div key={i} style={{position: 'absolute', left: d.x * s - 6, top: d.y * s - 6, width: 12, height: 12, borderRadius: 6, background: C.violet, opacity: t, transform: `scale(${t})`}} />;
      }) : (
        <>
          <div style={{position: 'absolute', left: 0, top: 0, width: s * bound * Math.min(1, p * 1.6), height: s, borderRadius: '10px 0 0 10px', background: rgba(C.violet, 0.55)}} />
          <div style={{position: 'absolute', left: s * bound - 2, top: -10, height: s + 20, borderLeft: `4px dashed ${C.gold}`, opacity: Math.min(1, p * 3)}} />
          <div style={{position: 'absolute', left: s * bound + 8, top: s / 2 - 16, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.gold, opacity: Math.min(1, p * 3)}}>bound</div>
        </>
      )}
    </div>
  );
};
export const S0102: React.FC = () => {
  const COLS = [{x: 470, t: 'Fuzzing', at: 'sq1'}, {x: 950, t: 'Property testing', at: 'sq2'}, {x: 1430, t: 'Model checking (Kani)', at: 'sq3'}];
  const W = 420, SQ = 230;
  const rows: {k: string; cells: [string, string, string]; at: [string, string, string]; d?: number}[] = [
    {k: 'Inputs', cells: ['random bytes, unguided', 'random values from a strategy', 'every value, symbolically (up to a bound)'], at: ['sq1', 'sq2', 'sq3']},
    {k: 'Property', cells: ['generic: no crash, no UB', 'stated: for all inputs of this kind…', 'stated, and checked for all'], at: ['sq1', 'sq2', 'sq3'], d: 20},
    {k: 'Result', cells: ['bugs found', 'bugs found, from a sample', 'a proof, or a counterexample'], at: ['rows', 'rows', 'result']},
    {k: 'Best at', cells: ['security boundaries', 'broad, cheap coverage', 'assurance on a bounded problem'], at: ['result', 'result', 'result'], d: 22},
  ];
  return (
    <>
      {COLS.map((c, i) => (
        <React.Fragment key={i}>
          <In at={c.at} x={c.x} y={150} w={W} from="fade"><T s={34} w={800} c={i === 2 ? C.teal : C.text} center>{c.t}</T></In>
          <Square x={c.x + (W - SQ) / 2} y={205} s={SQ} kind={i as 0 | 1 | 2} at={c.at} />
        </React.Fragment>
      ))}
      {rows.map((r, ri) => (
        <React.Fragment key={ri}>
          <In at={r.at[0]} d={r.d || 0} x={110} y={480 + ri * 118} w={320} from="left"><T s={28} w={800} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase', paddingTop: 22}}>{r.k}</T></In>
          {r.cells.map((cell, ci) => (
            <In key={ci} at={r.at[ci]} d={(r.d || 0) + 4} x={COLS[ci].x} y={480 + ri * 118} w={W} h={100} from="up">
              <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 14, background: rgba(ci === 2 ? C.teal : C.slate, 0.1), border: `2px solid ${rgba(ci === 2 ? C.teal : C.slate, 0.45)}`, display: 'flex', alignItems: 'center', padding: '0 20px', gap: 14}}>
                {ri === 2 && ci === 2 ? <div style={{position: 'relative', width: 44, height: 44, flexShrink: 0}}><Mark x={0} y={0} s={44} kind="ok" at="result" d={8} /></div> : null}
                <T s={27} w={600} lh={1.2}>{cell}</T>
              </div>
            </In>
          ))}
        </React.Fragment>
      ))}
    </>
  );
};

// ---------------------------------------------------------------- 6-4-2 · Not every input: one formula
const SRC = [
  {t: 'let len = any_where(|n| *n <= 8);', c: C.teal}, {t: 'let buf = &bytes[..len];', c: C.teal}, {t: 'if buf.len() < 4 { return None; }', c: C.blue},
  {t: 'let version = buf[0];', c: C.blue}, {t: 'let body = &buf[4..4 + body_len];', c: C.blue},
];
const CLAUSE = ['len ≤ 8', 'buf = bytes[0..len]', 'len ≥ 4', 'v = buf[0]', '4 + L ≤ len ?'];
export const S0103: React.FC = () => {
  const S = useS();
  const p = S.ease('fold', 40);
  return (
    <>
      <In at={0} x={100} y={150} from="left"><T s={50} w={800}>How can it cover every input?</T></In>
      {SRC.map((l, i) => {
        if (!S.on(0, 6 + i * 4)) return null;
        const e = S.ease(0, 14, 6 + i * 4);
        // each line slides from its row in the code into its place on the ribbon
        const x0 = 110, y0 = 260 + i * 58;
        const x1 = 110 + [0, 210, 580, 840, 1110][i], y1 = 640;
        const x = mix(x0, x1, p), y = mix(y0, y1, p);
        return (
          <div key={i} style={{position: 'absolute', left: x, top: y, opacity: e, fontFamily: MONO, whiteSpace: 'nowrap'}}>
            <div style={{fontSize: 26, color: C.text, opacity: 1 - p, borderLeft: `6px solid ${l.c}`, paddingLeft: 14, position: 'absolute'}}>{l.t}</div>
            <div style={{fontSize: 26, fontWeight: 700, color: C.text, opacity: p, background: rgba(l.c, 0.16), border: `2px solid ${rgba(l.c, 0.7)}`, borderRadius: 10, padding: '6px 14px', position: 'absolute'}}>{CLAUSE[i]}</div>
            {i < 4 ? <div style={{position: 'absolute', left: [150, 340, 210, 220][i], top: 8, fontSize: 30, color: C.gold, fontWeight: 700, opacity: p}}>∧</div> : null}
          </div>
        );
      })}
      <In at="fold" d={30} x={110} y={600} from="fade"><T s={22} w={700} c={C.dim}>one formula (simplified)</T></In>
      <Svg><Arrow x1={1600} y1={660} x2={1600} y2={560} at="solve" color={C.slate} w={6} /></Svg>
      <CBMC x={1470} y={240} s={1} at="solve" sat={<span>SAT</span>} busy={['solve', 'np']} verdict={{at: 'np', kind: 'ok', label: ''}} />
      <In at="solve" d={10} x={1180} y={280} w={280} from="fade"><T s={26} w={700} c={C.dim}>any input that breaks a check?</T></In>
      <In at="np" x={110} y={760} w={900} from="up"><T s={32} w={700}>NP-complete in general</T><T s={30} w={600} c={C.green} style={{marginTop: 6}}>usually milliseconds to seconds</T></In>
      {/* the exception: a one-way box */}
      <In at="hash" x={1060} y={760} w={760} h={170} from="up">
        <div style={{position: 'relative', width: '100%', height: '100%'}}>
          <div style={{position: 'absolute', left: 250, top: 30, width: 260, height: 110, borderRadius: 16, background: rgba(C.slate, 0.16), border: `3px solid ${C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.text}}>cryptographic<br />hash</div>
          <svg width={760} height={170} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
            <path d="M20 62 H240" stroke={C.green} strokeWidth={6} /><polygon points="240,52 258,62 240,72" fill={C.green} />
            <path d="M520 62 H740" stroke={C.green} strokeWidth={6} /><polygon points="740,52 758,62 740,72" fill={C.green} />
            {S.on('hash', 18) ? <><path d={`M740 112 H${mix(740, 528, S.ease('hash', 18, 18))}`} stroke={C.red} strokeWidth={6} /><text x={600} y={160} fill={C.red} fontFamily={FONT} fontWeight={700} fontSize={24} textAnchor="middle">find the input?</text></> : null}
          </svg>
        </div>
      </In>
      <Cap at="hash" d={40} y={950} s={30}>built so that no solver can run it backwards</Cap>
    </>
  );
};

// ---------------------------------------------------------------- 6-5-1 · The price: debugging the proof
const commutes = (ty: string, swapAt?: number) => [
  '#[kani::proof]',
  'fn multiplication_commutes() {',
  `    let x: ${ty} = kani::any();`,
  `    let y: ${ty} = kani::any();`,
  '    assert!(x.wrapping_mul(y) == y.wrapping_mul(x));',
  '}',
].map(t => ({t, m: 'h' as const}));
export const S0104: React.FC = () => {
  const S = useS();
  const sw = S.on('swap', 10);
  const lines = commutes(sw ? 'u16' : 'u8');
  const tw = S.at('wait');
  const tag = S.on('wait', 60) ? (S.on('wait', 110) ? 'still running' : 'two minutes') : 'a minute';
  return (
    <>
      <CodeCard x={100} y={190} w={830} s={22} gut title="left: 8-bit" lines={commutes('u8')} at="left" />
      <TimeChip x={110} y={430} t="about a second" at="left" d={20} />
      <Stamp x={110} y={500} ok at="left" d={30} s={28} />
      <In at="left" d={36} x={110} y={600} w={800} from="fade"><T s={34} w={800} c={C.green}>as fast as a test suite</T></In>
      <CodeCard x={990} y={190} w={830} s={22} gut title="right: one word changed" lines={lines} at="left" d={6}
        marks={sw ? [{at: S.at('swap') + 10, line: 3, a: 11, b: 14, c: C.gold}, {at: S.at('swap') + 10, line: 4, a: 11, b: 14, c: C.gold}] : []} />
      {S.on('wait') ? <TimeChip x={1000} y={430} t={tag} at="wait" pending /> : null}
      <In at="tag" x={1000} y={510} w={820} from="up">
        <div style={{background: rgba(C.red, 0.12), border: `3px solid ${C.red}`, borderRadius: 14, padding: '14px 20px', fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.text}}>the proof has a bug: it asks too much</div>
      </In>
      <In at="tag" d={24} x={100} y={760} w={1720} from="up">
        <div style={{textAlign: 'center'}}><span style={{fontFamily: FONT, fontSize: 64, fontWeight: 800, color: C.text, borderBottom: `6px solid ${C.gold}`, paddingBottom: 6}}>debugging the proof</span></div>
      </In>
      {tw ? null : null}
    </>
  );
};

// ---------------------------------------------------------------- 6-6-1 · Concurrent code
export const S0105: React.FC = () => {
  const S = useS();
  const flat = S.ease('flat', 34);
  const amp = 46 * (1 - flat);
  const W = 1500, H = 150, X = 210, Y = 250;
  return (
    <>
      <In at="threads" x={X} y={Y - 60} from="fade"><T s={28} w={700} c={C.dim}>thread A <span style={{color: C.blue}}>■</span>   thread B <span style={{color: C.slate}}>■</span>   {flat > 0.5 ? <span style={{color: C.text}}>→ as Kani checks it: one thread</span> : 'either can go next'}</T></In>
      {S.on('threads') ? (
        <Fx x={X} y={Y} w={W} h={H} effects={[zigzag({colors: [C.blue, '#16181d', C.slate, '#16181d'], thickness: 18, gap: 0, amplitude: amp, wavelength: 150, angle: 0, offset: 0, maskToSourceAlpha: true} as any)]}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 30, background: '#fff', opacity: S.lin('threads', 12)}} />
        </Fx>
      ) : null}
      <Term x={210} y={450} w={1500} s={24} at="warn" title="cargo kani" rows={[
        {t: 'warning: Kani currently does not support concurrency. The following constructs', c: C.amber},
        {t: '         will be treated as sequential operations:', c: C.amber},
        {t: '             - atomic_load (3)', c: C.amber},
        {t: '             - atomic_xadd (5)', c: C.amber},
      ]} />
      {[{at: 'loom', x: 210, t: 'Loom', sub: 'every interleaving', tag: 'sound, like Kani', c: C.teal, n: 9},
        {at: 'shuttle', x: 980, t: 'Shuttle', sub: 'interleavings picked at random', tag: 'scales, like property testing', c: C.violet, n: 3}].map((k, i) => (
        <In key={i} at={k.at} x={k.x} y={660} w={730} h={270} from="up">
          <Card color={k.c} pad="20px 26px">
            <div style={{display: 'flex', justifyContent: 'space-between'}}>
              <div><T s={44} w={800}>{k.t}</T><T s={28} w={600} c={C.dim}>{k.sub}</T></div>
              <svg width={260} height={130}>
                {Array.from({length: k.n}, (_, j) => {
                  const pts = Array.from({length: 7}, (_, q) => `${q * 40 + 10},${20 + (i === 0 ? ((j >> (q % 3)) & 1) : Math.round(rnd(`s${j}${q}`))) * 70 + j * 3}`).join(' ');
                  return <polyline key={j} points={pts} fill="none" stroke={k.c} strokeWidth={3} opacity={0.75} />;
                })}
              </svg>
            </div>
            <div style={{marginTop: 10}}><span style={{fontFamily: FONT, fontSize: 26, fontWeight: 800, color: k.c, background: rgba(k.c, 0.14), border: `2px solid ${k.c}`, borderRadius: 999, padding: '4px 16px'}}>{k.tag}</span></div>
          </Card>
        </In>
      ))}
    </>
  );
};
