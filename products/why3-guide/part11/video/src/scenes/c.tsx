// Chapter 2: replay, when the session is saved, the pause, limits, smoke detection.
import React from 'react';
import {C, FONT, MONO, In, H, Svg, Arrow, Ring, rgba, useS} from '../kit';
import {curves} from '@remotion/effects/curves';
import {barrelDistortion} from '@remotion/effects/barrel-distortion';
import {Fx, Illus, Code, GoalChip, W, Lb, lerp, clamp01, mix, useType, MiniRings, RingIntro} from './_shared';
import {PAUSE_S23, TIMES, LIMIT10, LIMIT30, SMOKE} from '../model';

/** A floppy-disk glyph; fill 0..1 says whether the session has been written. */
export const Disk: React.FC<{x: number; y: number; s?: number; fill?: number}> = ({x, y, s = 1, fill = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-40,-40 L26,-40 L40,-26 L40,40 L-40,40 Z" fill={rgba(W.proved, 0.85 * fill)} stroke={fill > 0.5 ? W.proved : C.slate} strokeWidth={4} strokeLinejoin="round" />
    <rect x={-20} y={-40} width={36} height={24} fill={fill > 0.5 ? '#0d2a18' : 'none'} stroke={fill > 0.5 ? '#0d2a18' : C.slate} strokeWidth={3} />
    <rect x={-25} y={4} width={50} height={36} fill={fill > 0.5 ? '#d9f3e2' : 'none'} stroke={fill > 0.5 ? '#0d2a18' : C.slate} strokeWidth={3} />
  </g>
);

// ---------------------------------------------------------------- S0201 A regression test
export const S0201: React.FC = () => {
  const S = useS();
  const SX = 100, SY = 450, SW = 1180, SH = 300, MID = SY + 165;
  const spikeAt = 0.74;
  const pen = S.on('diff') ? lerp(spikeAt, 1, S.lin('diff', 90, 12)) : spikeAt * S.lin('cmd', S.at('diff') - S.at('cmd') - 16, 16);
  const px = SX + 20 + pen * (SW - 40), sx = SX + 20 + spikeAt * (SW - 40);
  const spike = S.ease('diff', 10, 2);
  const scan = S.lin('exit', 70, 10);
  const snapped = scan >= spikeAt;
  const snap = snapped ? S.ease('exit', 10, 10 + Math.ceil(70 * spikeAt)) : 0;
  const n = S.ease('nightly', 26);
  const cellX = 960, cellY = 602;            // where the drum ends up in the calendar
  return (
    <>
      <RingIntro />
      <H color={W.proved} at="cmd">A regression test</H>
      <In at="cmd" d={6} x={100} y={250}><Code code={`$ why3 replay [options] <project directory>`} lang="shell" size={36} /></In>
      {/* the calendar, behind the shrinking drum */}
      {n > 0 ? (
        <Svg><g opacity={n}>
          <rect x={300} y={400} width={1320} height={540} rx={18} fill="#141b33" stroke={C.line} strokeWidth={4} />
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((t, i) => <text key={t} x={432 + i * 264} y={448} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={32} fill={C.dim}>{t}</text>)}
          <line x1={300} y1={470} x2={1620} y2={470} stroke={C.line} strokeWidth={4} /><line x1={300} y1={705} x2={1620} y2={705} stroke={C.line} strokeWidth={3} />
          {[1, 2, 3, 4].map(i => <line key={i} x1={300 + i * 264} y1={470} x2={300 + i * 264} y2={940} stroke={C.line} strokeWidth={3} />)}
          {Array.from({length: 10}, (_, i) => i >= 1 && i <= 3 ? null : <text key={i} x={432 + (i % 5) * 264} y={i < 5 ? 684 : 918} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={32} fill={C.dim}>02:00</text>)}
          <rect x={700} y={482} width={520} height={290} rx={16} fill="#1d2747" stroke={C.gold} strokeWidth={6} />
          <text x={960} y={748} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={48} fill={C.gold}>02:00</text>
        </g></Svg>
      ) : null}
      {S.on('cmd', 10) ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: S.lin('cmd', 12, 10), color: C.text, transformOrigin: '0 0',
          transform: `translate(${n * (cellX - 940 * 0.27)}px, ${n * (cellY - 600 * 0.27)}px) scale(${1 - 0.73 * n})`}}>
          <Svg>
            <defs><linearGradient id="drum" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8d8571" /><stop offset="0.3" stopColor="#efe8d6" /><stop offset="0.7" stopColor="#e9e1cc" /><stop offset="1" stopColor="#7f7763" /></linearGradient></defs>
            <rect x={SX - 22} y={SY - 14} width={24} height={SH + 28} rx={8} fill="#59658a" /><rect x={SX + SW - 2} y={SY - 14} width={24} height={SH + 28} rx={8} fill="#59658a" />
            <rect x={SX} y={SY} width={SW} height={SH} fill="url(#drum)" />
            {Array.from({length: 40}, (_, i) => { const x = SX + ((i * 30 + pen * 240) % SW); return <line key={i} x1={x} y1={SY + 8} x2={x} y2={SY + 20} stroke="#6a624f" strokeWidth={3} />; })}
            {[0.33, 0.62].map(v => <line key={v} x1={SX + SW * v} y1={SY + 28} x2={SX + SW * v} y2={SY + SH - 14} stroke="#a89f88" strokeWidth={3} strokeDasharray="8 8" />)}
            {[0.16, 0.475, 0.81].map((v, i) => <text key={v} x={SX + SW * v} y={SY + SH - 24} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={30} fill="#4b4433">night {i + 1}</text>)}
            {/* the trace */}
            <path d={pen <= spikeAt || spike <= 0 ? `M${SX + 20},${MID} L${px},${MID}` : `M${SX + 20},${MID} L${sx - 16},${MID} L${sx},${MID - 108 * spike} L${sx + 14},${MID + 46 * spike} L${sx + 26},${MID} L${Math.max(px, sx + 26)},${MID}`} fill="none" stroke="#a3271f" strokeWidth={5} strokeLinejoin="round" />
            {S.on('exit', 10) && scan < 1 ? <line x1={SX + 20 + scan * (SW - 40)} y1={SY + 24} x2={SX + 20 + scan * (SW - 40)} y2={SY + SH - 10} stroke={C.blue} strokeWidth={5} /> : null}
            {/* the pen and its arm */}
            <line x1={px + 90} y1={SY - 46} x2={px + (spike > 0 && pen < spikeAt + 0.02 ? 0 : 4)} y2={MID - (pen < spikeAt + 0.02 ? 108 * spike : 0) - 2} stroke="#cfd6ea" strokeWidth={7} strokeLinecap="round" />
            <circle cx={px + 90} cy={SY - 46} r={13} fill="#59658a" stroke="#cfd6ea" strokeWidth={4} />
            {/* the dial */}
            {S.on('exit') ? (
              <g opacity={S.lin('exit', 12)}>
                <path d="M1430,690 A160,160 0 0 1 1750,690" fill="#141b33" stroke={C.slate} strokeWidth={6} />
                <line x1={1400} y1={690} x2={1780} y2={690} stroke={C.slate} strokeWidth={6} />
                <line x1={1590} y1={690} x2={1590 - Math.cos((45 + 90 * snap) * Math.PI / 180) * 125} y2={690 - Math.sin((45 + 90 * snap) * Math.PI / 180) * 125} stroke={snap > 0.5 ? W.unknown : W.proved} strokeWidth={11} strokeLinecap="round" />
                <circle cx={1590} cy={690} r={16} fill={C.slate} />
                <text x={1462} y={520} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={64} fill={snap < 0.5 ? W.proved : C.dim}>0</text>
                <text x={1718} y={520} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={64} fill={snap >= 0.5 ? W.unknown : C.dim}>1</text>
                <text x={1462} y={452} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={28} fill={snap < 0.5 ? W.proved : C.dim}>no difference</text>
                <text x={1718} y={452} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={28} fill={snap >= 0.5 ? W.unknown : C.dim}>difference</text>
                <text x={1590} y={745} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={30} fill={C.slate}>exit code</text>
                <text x={1590} y={792} textAnchor="middle" fontFamily={FONT} fontWeight={500} fontSize={27} fill={C.dim}>other: replay itself failed</text>
              </g>
            ) : null}
          </Svg>
          <Lb at="diff" d={8} x={sx - 358} y={SY + 30} s={28} mono c="#a3271f" wt={700}>G7: valid → timeout</Lb>
        </div>
      ) : null}
      {n < 0.3 ? <>
        <Illus x={100} y={372} at="cmd" d={16} />
        <Lb at="diff" d={50} out="nightly" x={100} y={800} s={32} c={C.text} wt={600}>unchanged, proved or not: nothing printed</Lb>
        <Lb at="sum" out="nightly" x={100} y={860} s={32} c={C.slate} wt={600}>end summary: fully proved files, theories and goals are hidden</Lb>
      </> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0202 When the session is saved
const KeySwitch: React.FC<{x: number; y: number; turn: number; n: string; t: string}> = ({x, y, turn, n, t}) => (
  <g>
    <circle cx={x} cy={y} r={62} fill="#242e52" stroke={mix(C.slate, W.proved, turn)} strokeWidth={6} />
    <g transform={`translate(${x} ${y}) rotate(${90 * turn})`}>
      <rect x={-9} y={-46} width={18} height={92} rx={6} fill="#d5b25a" /><circle cx={0} cy={-58} r={24} fill="none" stroke="#d5b25a" strokeWidth={12} />
    </g>
    <text x={x} y={y + 116} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill={C.gold}>{n}</text>
    <text x={x} y={y + 156} textAnchor="middle" fontFamily={FONT} fontWeight={600} fontSize={30} fill={C.text}>{t}</text>
  </g>
);
export const S0202: React.FC = () => {
  const S = useS();
  const reset = 1 - S.lin('force', 8, -10);
  const dont = S.ease('dont', 14);
  const k1 = S.on('dont') ? 1 - dont : S.on('force', -10) ? Math.max(reset, S.ease('force', 14, 44)) : S.ease('k1', 16);
  const k2 = S.on('dont') ? 1 - dont : S.on('force', -10) ? Math.max(reset, S.ease('force', 14, 6)) : S.ease('k2', 14);
  const lid = S.on('dont') ? 1 - dont : S.on('force', -10) ? Math.max(reset, S.ease('force', 14, 60)) : S.ease('k2', 14, 12);
  const press = S.on('dont') ? 0 : S.on('force', -10) ? Math.max(0, S.ease('force', 8, 78)) : S.ease('k2', 8, 28);
  const force = S.on('force') && !S.on('dont', 6);
  const opts: [string, string, string, number][] = [
    ['oo', '--obsolete-only', 'run only if something is obsolete', 0], ['mo', '--merging-only', 'merge only · exit 1 if obsolete or detached', 0],
    ['is', '--ignore-shapes', 'for near-identical goals, or old sessions', 0], ['pr', '--prover=<prover>', 'replay one prover only', 0], ['pr', '-q', 'quiet', 24],
  ];
  return (
    <>
      <H color={W.proved} sub="obsolete attempts are always replayed">When the session is saved</H>
      <MiniRings />
      <Svg>
        <g opacity={S.lin('console', 12)}>
          <rect x={100} y={290} width={900} height={600} rx={30} fill="#172040" stroke={C.line} strokeWidth={5} />
          <KeySwitch x={290} y={430} turn={k1} n="key 1" t="every result unchanged" />
          <KeySwitch x={770} y={430} turn={k2} n="key 2" t="every goal proved" />
          {/* the button, its cover, the disk */}
          <rect x={200} y={652} width={480} height={170} rx={16} fill="#0c1226" stroke={C.slate} strokeWidth={4} />
          <rect x={232} y={688 + press * 12} width={416} height={98} rx={18} fill={mix('#7a2f36', W.proved, press)} />
          <rect x={232} y={786} width={416} height={10} fill="#05080f" opacity={1 - press} />
          <text x={440} y={748 + press * 12} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={29} fill={C.text}>write why3session.xml</text>
          <g transform={`translate(0 ${652 - 14 * lid}) scale(1 ${1 - 0.9 * lid}) translate(0 -652)`}>
            <rect x={192} y={644} width={496} height={186} rx={18} fill={rgba('#9fc0ff', 0.2)} stroke="#9fc0ff" strokeWidth={4} />
          </g>
          <Disk x={830} y={738} s={1.35} fill={press} />
          <text x={830} y={838} textAnchor="middle" fontFamily={FONT} fontWeight={600} fontSize={28} fill={press > 0.5 ? W.proved : C.dim}>{press > 0.5 ? 'saved' : 'not saved'}</text>
          {S.on('dont') ? (
            <g transform={`translate(440 ${752 - (1 - dont) * 160})`} opacity={dont}>
              <path d="M-38,-30 L-38,-64 A38,38 0 0 1 38,-64 L38,-30" fill="none" stroke="#c9d0e2" strokeWidth={14} />
              <rect x={-60} y={-32} width={120} height={94} rx={12} fill="#d5b25a" stroke="#7a5f1c" strokeWidth={4} /><circle cx={0} cy={8} r={11} fill="#5a4514" /><rect x={-5} y={8} width={10} height={28} fill="#5a4514" />
            </g>
          ) : null}
        </g>
      </Svg>
      {force ? <In at="force" x={855} y={356} from="right"><div style={{fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.bg, background: C.gold, borderRadius: 10, padding: '6px 18px', transform: 'rotate(6deg)'}}>--force</div></In> : null}
      <Lb at="even" d={-14} out="dont" x={330} y={912} s={30} c={C.gold} wt={700}><span style={{fontFamily: MONO}}>--force</span> still needs: same results</Lb>
      <Lb at="dont" d={12} x={330} y={912} s={30} c={C.gold} wt={700}><span style={{fontFamily: MONO}}>--dont-save</span>: never saved</Lb>
      {opts.map(([k, o, t, d], i) => (
        <In key={o} at={k} d={d} x={1060} y={300 + i * 122} from="right">
          <div style={{width: 760, height: 108, boxSizing: 'border-box', borderRadius: 14, background: W.code, border: `2px solid ${W.codeEdge}`, padding: '12px 24px', color: C.text}}>
            <div style={{fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.gold}}>{o}</div>
            <div style={{fontFamily: FONT, fontSize: 28, color: C.slate}}>{t}</div>
          </div>
        </In>
      ))}
    </>
  );
};

// ---------------------------------------------------------------- S0203 / S0204 two ruled columns
const Cols: React.FC<{exit?: React.ReactNode; saved?: React.ReactNode; two?: boolean}> = ({exit, saved, two}) => {
  const S = useS();
  const col = (x: number, title: string, at: string | number, step: number) => (
    <In at={at} x={x} y={240} from="up">
      <div style={{width: 500, color: C.text, background: '#131a31', border: `2px solid ${C.line}`, borderRadius: 14, overflow: 'hidden'}}>
        <div style={{fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.gold, padding: '8px 24px', borderBottom: `3px solid ${C.line}`}}>{title}</div>
        {Array.from({length: 10}, (_, i) => {
          const ok = i < 9, c = ok ? W.proved : W.unknown;
          return <div key={i} style={{height: 54, boxSizing: 'border-box', borderBottom: i < 9 ? `1.5px solid ${rgba(C.line, 0.8)}` : undefined, display: 'flex', alignItems: 'center', padding: '0 24px', fontFamily: MONO, fontSize: 28, fontWeight: 600}}>
            <span style={{width: 130}}>G{i + 1}</span>
            <span style={{display: 'flex', alignItems: 'center', gap: 14, color: c, opacity: two ? S.lin(at, 6, 10 + i * step) : 1}}>
              <span style={{width: 36, height: 36, borderRadius: 18, background: c, color: C.bg, fontFamily: FONT, fontWeight: 800, fontSize: 25, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{ok ? '✓' : '?'}</span>{ok ? 'valid' : 'unknown'}</span></div>;
        })}
      </div>
    </In>
  );
  const blank = <span style={{display: 'inline-block', width: 120, borderBottom: `4px solid ${C.gold}`}}>&nbsp;</span>;
  return (
    <>
      {col(100, 'recorded', 0, 3)}
      {col(640, 'tonight', two ? 'tonight' : 0, 5)}
      <In at={two ? 'q' : 0} x={100} y={868} from="fade">
        <div style={{display: 'flex', gap: 70, fontFamily: FONT, fontSize: 40, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}><div>exit code: {exit ?? blank}</div><div>saved: {saved ?? blank}</div></div>
      </In>
    </>
  );
};
export const S0203: React.FC = () => (
  <>
    <H color={C.amber}>Ten goals, replayed</H>
    <MiniRings />
    <Illus x={1200} y={244} />
    <Cols two />
    <Ring x={1500} y={560} r={80} />
  </>
);

// ---------------------------------------------------------------- S0204 Answer, and limits for slower machines
const STEPS = [1, 212, 37];
export const S0204: React.FC = () => {
  const S = useS();
  const gone = S.lin('bars', 10);
  const X0 = 260, PX = 44;
  const ten = S.ease('ten', 30), slow = S.ease('slow', 30, 8), st = S.ease('steps', 24);
  return (
    <>
      <H color={W.proved}>{gone > 0.5 ? 'Limits on replay' : 'The answer'}</H>
      <MiniRings />
      {gone < 1 ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: 1 - gone, color: C.text}}>
          <Illus x={1200} y={244} />
          <Cols exit={S.on('exit', 4) ? <span style={{fontFamily: MONO, color: W.proved}}>{PAUSE_S23.exit}</span> : undefined}
            saved={S.on('saved', 4) ? <span><span style={{color: W.unknown}}>{PAUSE_S23.saved ? 'yes' : 'no'}</span> <span style={{fontSize: 32, color: C.slate, fontWeight: 600}}>(G10 unproved) · with </span><span style={{fontFamily: MONO, fontSize: 32, color: C.gold}}>--force</span><span style={{fontSize: 32, color: C.slate, fontWeight: 600}}>: {PAUSE_S23.forced ? 'yes' : 'no'}</span></span> : undefined} />
        </div>
      ) : null}
      {S.on('bars', 8) ? (
        <>
          <Illus x={1380} y={150} at="bars" d={10} />
          <div style={{position: 'absolute', left: 100, top: 240, opacity: ten * (1 - st), color: C.text}}><Code code="--time-factor=f" lang="plain" size={38} tag="default 10" /></div>
          <div style={{position: 'absolute', left: 100, top: 240, opacity: st, color: C.text}}><Code code="--use-steps" lang="plain" size={38} tag="instead of time" /></div>
          <Svg>
            <g opacity={S.lin('bars', 10, 10)}>
              {TIMES.map((t, i) => {
                const y = 440 + i * 150;
                const lim = lerp(LIMIT10[i], LIMIT30[i], slow);
                const ext = lerp(t, lim, ten) * PX * (1 - st);
                const solid = lerp(t * PX, STEPS[i] * 5, st);
                const lx = X0 + Math.max(solid, ext) + 22;
                return (
                  <g key={i}>
                    <text x={100} y={y + 52} fontFamily={MONO} fontWeight={700} fontSize={34} fill={C.slate}>goal {i + 1}</text>
                    <rect x={X0} y={y} width={Math.max(solid, ext)} height={72} rx={6} fill={rgba(C.gold, 0.2)} stroke={rgba(C.gold, 0.7)} strokeWidth={ten * (1 - st) > 0.05 ? 3 : 0} strokeDasharray="10 8" />
                    <rect x={X0} y={y} width={Math.max(5, solid)} height={72} rx={4} fill={st > 0.5 ? C.blue : W.proved} />
                    {st < 0.5 ? (ten > 0.5 ? <text x={Math.min(lx, 1700)} y={y + (lx > 1700 ? -14 : 50)} fontFamily={MONO} fontWeight={700} fontSize={34} fill={C.gold}>{slow > 0.5 ? LIMIT30[i] : LIMIT10[i]} s</text>
                      : <text x={X0 + t * PX + 22} y={y + 50} fontFamily={MONO} fontWeight={700} fontSize={34} fill={W.proved}>{t} s</text>)
                      : <text x={X0 + solid + 22} y={y + 50} fontFamily={MONO} fontWeight={700} fontSize={34} fill={C.blue}>{STEPS[i]} {STEPS[i] === 1 ? 'step' : 'steps'}</text>}
                    {ten > 0.5 && st < 0.5 ? <text x={X0} y={y + 106} fontFamily={MONO} fontWeight={600} fontSize={26} fill={W.proved}>took {t} s</text> : null}
                  </g>
                );
              })}
            </g>
            {S.on('slow') && st < 1 ? (
              <g opacity={S.lin('slow', 10) * (1 - st)} transform="translate(640 318)">
                <rect x={-50} y={-38} width={100} height={64} rx={8} fill="none" stroke={C.slate} strokeWidth={5} /><line x1={-66} y1={38} x2={66} y2={38} stroke={C.slate} strokeWidth={7} strokeLinecap="round" />
                <path d="M-12,-24 L12,-24 L-12,14 L12,14 Z" fill="none" stroke={C.gold} strokeWidth={4} strokeLinejoin="round" />
              </g>
            ) : null}
          </Svg>
          {st < 1 ? <div style={{opacity: 1 - st}}><Lb at="slow" d={8} x={740} y={294} s={34} c={C.gold} wt={700}>slower machine: <span style={{fontFamily: MONO}}>--time-factor=30</span></Lb></div> : null}
          <Lb at="bars" d={12} out="ten" x={100} y={900} s={30} c={C.slate} wt={600}>how long each proof took last time</Lb>
          <Lb at="ten" d={14} out="steps" x={100} y={900} s={30} c={C.slate} wt={600}>tonight's limit = factor × the time it took before</Lb>
          <Lb at="steps" d={26} x={560} y={300} s={32} c={C.slate} wt={600}>the step counts recorded last time</Lb>
          <In at="guar" d={-4} x={100} y={890} from="left">
            <div style={{display: 'flex', alignItems: 'center', gap: 20, fontFamily: FONT, fontSize: 34, fontWeight: 700, color: W.unknown}}>
              <svg width={56} height={50}><path d="M28,3 L53,47 L3,47 Z" fill={rgba(W.unknown, 0.2)} stroke={W.unknown} strokeWidth={4} strokeLinejoin="round" /><text x={28} y={41} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill={W.unknown}>!</text></svg>
              deterministic per step count? not guaranteed</div>
          </In>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0205 Smoke: proving the opposite
const FS = 36, CW = FS * 0.6;
export const S0205: React.FC = () => {
  const S = useS();
  const type = useType();
  const cap = S.ease('neg', 22, 12);
  const down = S.ease('neg', 18);
  const track = S.ease('same', 24);
  const smoke = S.ease('also', 44, 12);
  const ox = 40, oy = 100;
  const inner = SMOKE.goal.slice('Goal G : '.length);   // the source's example formula
  const CX = 620;
  const ink = (t: string, c: string = C.text) => <span style={{color: c, fontWeight: c === C.text ? 500 : 700}}>{t}</span>;
  const formula = <>{ink('forall', W.kw)}{ink(inner.slice(6))}</>;
  const card = (y: number, body: React.ReactNode, bd: string) => (
    <div style={{position: 'absolute', left: CX, top: y, width: 1200, height: 120, boxSizing: 'border-box', background: W.code, border: `3px solid ${bd}`, borderRadius: 16, color: C.text, fontFamily: MONO, fontSize: FS}}>{body}</div>
  );
  const eff = smoke > 0 ? [curves({points: [[0, 0], [0.5, lerp(0.5, 0.13, smoke)], [1, lerp(1, 0.56, smoke)]], channel: 'rgb'})] : [];
  return (
    <>
      <div style={{position: 'absolute', inset: -60, background: '#000', opacity: 0.6 * smoke}} />
      <MiniRings o={1 - 0.6 * smoke} />
      <Fx x={ox} y={oy} w={1840} h={760} effects={eff}>
        <div style={{position: 'absolute', left: -ox, top: -oy, width: 1920, height: 1080, color: C.text}}>
          <H color={W.proved} sub={<span><span style={{fontFamily: MONO}}>--smoke-detector=top</span> (default setting)</span>}>Smoke: prove the opposite</H>
          {/* the context column */}
          <In at="card" d={30} x={100} y={310} from="left">
            <div style={{width: 440, height: 500, boxSizing: 'border-box', background: '#1b2444', border: `2px solid ${C.line}`, borderRadius: 16, padding: '20px 26px', color: C.text, fontFamily: FONT}}>
              <div style={{fontSize: 30, fontWeight: 700, color: C.gold}}>the context</div>
              <div style={{fontFamily: MONO, fontSize: 32, lineHeight: 1.8, marginTop: 12}}><div>H1 : n &gt; 0</div><div>H2 : …</div><div>H3 : n &lt; 0</div></div>
              <div style={{fontSize: 28, color: W.invalid, fontWeight: 700, marginTop: 20, opacity: S.lin('card', 12, 110)}}>H1 and H3 clash,<br />so any goal follows</div>
              <div style={{fontSize: 24, fontStyle: 'italic', color: C.dim, marginTop: 26}}>illustration</div>
            </div>
          </In>
          <In at="card" x={0} y={0} from="fade">{card(340, <div style={{position: 'absolute', left: 30, top: 34}}>{ink('Goal G : ')}{formula}</div>, C.line)}</In>
          <In at="card" d={10} x={CX + 1200 - 250} y={474} from="pop"><GoalChip name="Alt-Ergo" status="proved" size={30} /></In>
          {/* the negated copy */}
          {S.on('neg') ? (
            <div style={{opacity: Math.min(1, down * 2), transform: `translateY(${(1 - down) * -250}px)`}}>
              {card(600, <>
                <div style={{position: 'absolute', left: 30, top: 34}}>{ink('Goal G : ')}</div>
                <div style={{position: 'absolute', left: 30 + 9 * CW + 3 * CW * cap, top: 34, whiteSpace: 'nowrap'}}>{formula}</div>
                <div style={{position: 'absolute', left: 30 + 9 * CW - (1 - cap) * 60, top: 34 - (1 - cap) * 70, opacity: cap, color: W.unknown, fontWeight: 700, whiteSpace: 'pre'}}>~ (</div>
                <div style={{position: 'absolute', left: 30 + (12 + inner.length) * CW + (1 - cap) * 60, top: 34 - (1 - cap) * 70, opacity: cap, color: W.unknown, fontWeight: 700}}>)</div>
              </>, W.unknown)}
            </div>
          ) : null}
          {S.on('same') ? (
            <>
              <Svg><line x1={CX + 1075} y1={532} x2={CX + 1075} y2={598} stroke={C.slate} strokeWidth={4} strokeDasharray="8 8" opacity={0.6 * track} /></Svg>
              <div style={{position: 'absolute', left: CX + 1200 - 250, top: lerp(474, 734, track), color: C.text}}><GoalChip name="Alt-Ergo" status={S.on('also', 4) ? 'proved' : 'pending'} size={30} /></div>
              <div style={{position: 'absolute', left: CX + 480, top: lerp(474, 734, track) + 8, fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.slate, opacity: track, whiteSpace: 'nowrap'}}>same prover · same time limit</div>
            </>
          ) : null}
        </div>
      </Fx>
      {S.on('out', -20) ? (
        <div style={{position: 'absolute', left: 100, top: 852, width: 1720, color: C.text}}>
          <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontSize: 32, fontWeight: 700, lineHeight: 1.45}}>
            <div><div style={{color: C.text, whiteSpace: 'pre'}}>{type("goal 'G', prover 'Alt-Ergo 0.93.1': Smoke detected!!!", 'out', 70, -20)}</div>
              <div style={{color: W.invalid, whiteSpace: 'pre'}}>{type('Smoke detected (exit code 1)', 'out', 70, 4)}</div></div>
            <div style={{fontFamily: FONT, fontSize: 26, fontStyle: 'italic', fontWeight: 500, color: C.slate, textAlign: 'right'}}>example output<br />otherwise: No smoke detected (exit code 0)</div>
          </div>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0206 Smoke, deep
const DS = 40, DW = DS * 0.6;
// the tokens below must spell the model's two forms
const pad = (parts: [string, number][]) => { const a: string[] = []; for (const [t, c] of parts) [...t].forEach((ch, i) => { if (ch !== ' ') a[c + i] = ch; }); return Array.from(a, x => x ?? ' ').join(''); };
if (pad([['Goal G : ', 0], ['~', 9], ['(', 11], ['forall x:int. q x -> ', 12], ['(p1 x \\/ p2 x)', 33], [')', 47]]) !== SMOKE.top) throw new Error('S0206: top form');
if (pad([['Goal G : ', 0], ['forall x:int. q x -> ', 9], ['~', 30], ['(p1 x \\/ p2 x)', 32]]) !== SMOKE.deep) throw new Error('S0206: deep form');
export const S0206: React.FC = () => {
  const S = useS();
  const come = S.ease('lens', 40, 20);
  const mv = S.ease('concl', 44);
  const leave = S.ease('concl', 30, 60);
  const bulge = 0.85 * come * (1 - leave);
  const FX = 260, FY = 270, FW = 1400, FH = 230;
  const tx = (c0: number, c1: number) => 100 + lerp(c0, c1, mv) * DW;
  const tok = (t: string, c0: number, c1: number, col: string = C.text, o = 1, lift = 0) => (
    <div style={{position: 'absolute', left: tx(c0, c1), top: 88 - lift, fontFamily: MONO, fontSize: DS, fontWeight: col === C.text ? 500 : 700, color: col, opacity: o, whiteSpace: 'pre'}}>{t}</div>
  );
  return (
    <>
      <H color={W.proved} sub={<span style={{fontFamily: MONO}}>--smoke-detector=deep</span>}>Smoke, deep</H>
      <MiniRings />
      <Fx x={FX} y={FY} w={FW} h={FH} effects={bulge > 0.004 ? [barrelDistortion({amount: bulge})] : []}>
        <div style={{position: 'absolute', left: 40, top: 30, width: FW - 80, height: FH - 60, boxSizing: 'border-box', background: W.code, border: `3px solid ${W.codeEdge}`, borderRadius: 16}} />
        {tok('Goal G : ', 0, 0)}
        {tok('(', 11, 9, W.unknown, 1 - clamp01(mv * 2.5))}
        {tok('forall', 12, 9, W.kw)}{tok(' x:int. q x -> ', 18, 15)}
        {tok('(p1 x \\/ p2 x)', 33, 32)}
        {tok(')', 47, 47, W.unknown, 1 - clamp01(mv * 2.5))}
        {tok('~', 9, 30, W.unknown, 1, 52 * Math.sin(Math.PI * mv))}
      </Fx>
      {come > 0 && leave < 1 ? (
        <Svg><g transform={`translate(${lerp(1900, FX + FW / 2, come) - leave * 900} ${FY + FH / 2 + leave * 300})`} opacity={1 - leave}>
          <circle r={185} fill={rgba('#bcd4ff', 0.06)} stroke="#c9d6f5" strokeWidth={14} /><path d="M-130,-85 A155,155 0 0 1 -40,-150" stroke="#ffffff" strokeOpacity={0.6} strokeWidth={8} fill="none" strokeLinecap="round" />
          <line x1={131} y1={131} x2={215} y2={215} stroke="#c9d6f5" strokeWidth={26} strokeLinecap="round" />
        </g></Svg>
      ) : null}
      <Lb at="concl" d={66} x={FX + 40} y={FY + FH - 8} s={27} c={C.dim} it wt={500}>illustration: the deep form, premises kept as assumptions</Lb>
      {/* a program fork with an infeasible path */}
      {S.on('path') ? (
        <Svg>
          <g opacity={S.lin('path', 12)}>
            <circle cx={420} cy={610} r={22} fill={C.slate} />
            <path d="M420,632 L240,760" stroke={W.proved} strokeWidth={7} /><circle cx={240} cy={776} r={20} fill={W.proved} />
            <path d="M420,632 L600,760" stroke={C.dim} strokeWidth={7} strokeDasharray="14 12" /><circle cx={600} cy={776} r={20} fill="none" stroke={C.dim} strokeWidth={5} strokeDasharray="8 6" />
            <text x={448} y={604} fontFamily={FONT} fontWeight={600} fontSize={28} fill={C.slate}>a program forks</text>
            <text x={240} y={836} textAnchor="middle" fontFamily={FONT} fontWeight={600} fontSize={30} fill={W.proved}>taken</text>
            <text x={600} y={836} textAnchor="middle" fontFamily={FONT} fontWeight={600} fontSize={30} fill={C.slate}>infeasible path</text>
          </g>
        </Svg>
      ) : null}
      <In at="path" d={20} x={640} y={690} from="left"><div style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text, border: `3px solid ${C.slate}`, borderRadius: 12, padding: '6px 18px', background: '#141b33'}}>premise: false</div></In>
      <In at="path" d={40} x={100} y={880} from="pop"><GoalChip name="deep smoke: not necessarily a bug" status="unknown" size={28} /></In>
      <Illus x={100} y={580} at="path" d={10} />
      <In at="stale" x={1060} y={600} from="right"><GoalChip name="obsolete session → no smoke test" status="unknown" size={28} /></In>
      <In at="never" x={1060} y={700} from="right">
        <div style={{display: 'flex', alignItems: 'center', gap: 22, fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.text}}>
          <svg width={50} height={60}><path d="M11,28 L11,18 A14,14 0 0 1 39,18 L39,28" fill="none" stroke={C.slate} strokeWidth={6} /><rect x={3} y={26} width={44} height={32} rx={5} fill={C.slate} /></svg>
          why3session.xml <span style={{fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.slate}}>never changed</span></div>
      </In>
      <In at="none" d={-4} x={1060} y={800} from="up"><Code code="--smoke-detector[=none|top|deep]" lang="plain" size={36} /></In>
    </>
  );
};
