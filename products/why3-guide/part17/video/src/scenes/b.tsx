// Chapter 2: calling a prover.
import React from 'react';
import {C, FONT, MONO, In, H, Svg, Ring, useS} from '../kit';
import {CARDS} from '../cards';
import {Illus, Code, GoalChip, W, CodeAt, Tok, colOf, Lb, Def, M, Output, ChipAt, Glyph, SigRow, SIGC, PAPER, INK, rgba, lerp, clamp01, FlapRow, BOARD, Spike, Slip, codeTop, CODE_PAD, interpolate, CL} from './_shared';
import {ANSWERS} from '../model';

// ================================================================ S0201 A crate of vinyl records
const RECS = [{n: 'Alt-Ergo', v: '2.5.4'}, {n: 'Alt-Ergo', v: '2.6.0'}, {n: 'CVC5', v: '1.2.0'}, {n: 'Z3', v: '4.13.0'}];
const RC = ['#c8553d', '#d98a2b', '#3f7f93', '#6d5aa8'];
const Disc: React.FC<{r: number}> = ({r}) => (
  <svg width={2 * r} height={2 * r} viewBox="-100 -100 200 200"><circle r={97} fill="#1d1f29" stroke="#6b7088" strokeWidth={4} />{[88, 76, 64, 52].map(q => <circle key={q} r={q} fill="none" stroke="#4a4e62" strokeWidth={2} />)}<circle r={32} fill="#d98a2b" /><circle r={5} fill="#0a0f1f" /></svg>
);
export const S0201: React.FC = () => {
  const S = useS();
  const pull = S.ease('max', 34);
  const flick = (i: number) => S.on('filt') ? Math.sin(Math.PI * clamp01((S.f - S.at('filt', i * 6)) / 14)) : 0;
  const sleeve = (i: number) => {
    const r = RECS[i], mine = i === 1;
    const dim = r.n !== 'Alt-Ergo' ? S.lin('filt', 12, 22) : i === 0 ? S.lin('max', 12) * 0.6 : 0;
    const x0 = 1350, y0 = 300 + i * 92;
    const left = mine ? lerp(x0, 760, pull) : x0, top = (mine ? lerp(y0, 706, pull) - Math.sin(Math.PI * pull) * 160 : y0) - flick(i) * 30;
    return (
      <div key={i} style={{position: 'absolute', left, top, width: 440, height: mine ? lerp(880 - y0, 250, pull) : 880 - y0, opacity: S.ease('conf', 16, i * 5), color: INK}}>
        {mine && pull > 0.5 ? <div style={{position: 'absolute', left: lerp(150, 290, pull * 2 - 1), top: 8}}><Disc r={116} /></div> : null}
        <div style={{position: 'absolute', inset: 0, background: RC[i], borderRadius: 6, border: `3px solid ${rgba('#000000', 0.35)}`, boxSizing: 'border-box', boxShadow: '0 -6px 14px rgba(0,0,0,0.35)'}}>
          <div style={{margin: 10, height: 58, background: PAPER, borderRadius: 4, fontFamily: MONO, fontWeight: 700, fontSize: 30, lineHeight: '58px', textAlign: 'center', color: INK}}>{r.n} · {r.v}</div>
          <div style={{position: 'absolute', inset: 0, background: `rgba(10,15,31,${0.74 * dim})`}} />
        </div>
      </div>
    );
  };
  return (
    <>
      <H color={SIGC[1]}>Find the prover in the configuration</H>
      <SigRow i={1} />
      <CodeAt x={100} y={225} s={24} code={CARDS.S0201[0]} tag="shortened" at="card" dur={110} hls={[{k: 'init', lines: [1, 2], until: 'lim'}, {k: 'lim', lines: [3, 4, 5, 6], until: 'rec'}, {k: 'rec', lines: [7], until: 'filt'}, {k: 'filt', lines: [8, 9], until: 'max'}, {k: 'max', lines: [11], until: 'exact'}, {k: 'exact', lines: [8]}]} />
      <Illus x={1600} y={930} at="conf" />
      {/* counter */}
      <Svg><g opacity={S.lin('max', 12)}><rect x={690} y={962} width={600} height={22} rx={6} fill="#96703f" /><rect x={730} y={984} width={22} height={30} fill="#6f5233" /><rect x={1230} y={984} width={22} height={30} fill="#6f5233" /></g></Svg>
      {[0, 2, 3].slice(0, 1).map(sleeve)}{pull < 0.5 ? sleeve(1) : null}{[2, 3].map(sleeve)}
      {/* crate front */}
      <div style={{position: 'absolute', left: 1316, top: 700, width: 508, height: 200, opacity: S.lin('conf', 10), color: C.text}}>
        {[0, 1, 2].map(k => <div key={k} style={{position: 'absolute', left: 0, right: 0, top: k * 68, height: 60, background: '#8c6437', border: '2px solid #5e4020', borderRadius: 4, boxSizing: 'border-box'}} />)}
        <div style={{position: 'absolute', left: 0, right: 0, top: 78, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 26, color: '#fff6df'}}>Whyconf.get_provers config</div>
      </div>
      {pull >= 0.5 ? sleeve(1) : null}
      <Def at="conf" x={100} y={690} w={560} word="configuration">the settings and provers <M>why3 config</M> recorded</Def>
      <Def at="rec" x={100} y={800} w={560} word="prover">a record: name · version · alternative (two setups of one prover)</Def>
      {S.on('exact') ? (
        <div style={{position: 'absolute', left: 690, top: 690, opacity: S.lin('exact', 8), color: INK}}>
          <Svg style={{left: -690, top: -690}}><path d="M792,730 q-30,16 -40,60" fill="none" stroke="#f4ecd2" strokeWidth={4} /></Svg>
          <div style={{position: 'absolute', left: -20, top: 96, width: 300, padding: '8px 0', textAlign: 'center', background: C.gold, color: INK, fontFamily: MONO, fontWeight: 700, fontSize: 27, borderRadius: 6, boxShadow: '0 8px 18px rgba(0,0,0,0.5)', transform: `rotate(${-6 + 14 * (1 - S.sp('exact', 0, {damping: 7}))}deg)`, transformOrigin: '80% 0'}}>"Alt-Ergo,2.6.0"</div>
        </div>
      ) : null}
      <Lb at="exact" d={10} x={100} y={930} w={560} s={27} c={C.gold} wt={700}>not found? fall back instead of failing</Lb>
    </>
  );
};

// ================================================================ S0202 A kitchen order spike
const c22 = CARDS.S0202[0];
export const S0202: React.FC = () => {
  const S = useS();
  const slipIn = S.ease('call', 20), lift = S.ease('wait', 22, 8);
  const notes = S.ease('trans', 26);
  return (
    <>
      <H color={SIGC[1]}>Load a driver, make the call</H>
      <CodeAt x={100} y={225} s={26} code={c22} tag="shortened" at="card" dur={100} hls={[{k: 'trans', lines: [2, 3], until: 'env'}, {k: 'env', lines: [1], until: 'prove'}, {k: 'prove', lines: [6, 7], until: 'call'}, {k: 'wait', lines: [5]}]} />
      {/* the sleeve, with the driver as its liner notes */}
      <div style={{position: 'absolute', left: 1190, top: 232, width: 620, height: 330, opacity: S.lin('card', 12), color: INK}}>
        <div style={{position: 'absolute', left: lerp(330, 250, notes), top: lerp(-30, 24, notes), width: 372, height: 250, background: PAPER, borderRadius: 4, boxShadow: '0 10px 22px rgba(0,0,0,0.4)', opacity: notes, boxSizing: 'border-box', padding: '22px 22px 0 72px', fontFamily: FONT, fontSize: 30, lineHeight: 1.35, color: INK}}>
          <b style={{fontSize: 34}}>driver</b><br />Why3 task<br />→ Alt-Ergo input
        </div>
        <div style={{position: 'absolute', left: 0, top: 0, width: 300, height: 300, background: '#d98a2b', border: `3px solid ${rgba('#000000', 0.35)}`, borderRadius: 6, boxSizing: 'border-box', boxShadow: '8px 8px 18px rgba(0,0,0,0.4)'}}>
          <div style={{margin: 12, height: 64, background: PAPER, borderRadius: 4, fontFamily: MONO, fontWeight: 700, fontSize: 27, lineHeight: '64px', textAlign: 'center', color: INK}}>Alt-Ergo · 2.6.0</div>
        </div>
      </div>
      <Illus x={1590} y={978} at="trans" />
      <Def at="trans" x={100} y={652} w={980} word="driver">translates a Why3 task into one prover's input language</Def>
      <Def at="env" x={100} y={734} w={980} word="environment">where theories are found: built from the configured load path</Def>
      {S.on('prove') ? (
        <div style={{opacity: S.lin('prove', 12), color: C.text}}>
          <Spike x={1330} y={640} slip={S.on('wait', 8) ? 1 - lift : slipIn} slipO={S.on('call') ? 1 : 0}>
            <Slip>{S.on('wait', 20) ? <><div>task1 → Alt-Ergo</div><div style={{color: '#1e7a46', marginTop: 4}}>Valid ✓</div></> : 'task1 → Alt-Ergo'}</Slip>
          </Spike>
        </div>
      ) : null}
      <Lb at="call" d={14} out="wait" x={1090} y={790} w={250} s={28} c={C.gold} wt={700}>the call is out: the prover is working</Lb>
      <Output at="wait" d={26} x={100} y={840} s={28} text={'On task 1, alt-ergo answers Valid (0.01s)'} w={980} />
    </>
  );
};

// ================================================================ S0203 A customs declaration form
const c23 = CARDS.S0203;
const BOXES: [string, string, string][] = [['pr_answer', 'Valid', 'f1'], ['pr_status', 'exited 0', 'f2'], ['pr_output', '(raw text)', 'f3'], ['pr_time', '0.01', 'f4'], ['pr_steps', '−1', 'f5'], ['pr_models', '[ ]', 'f6']];
export const S0203: React.FC = () => {
  const S = useS();
  const swap = [[6, 'result2', 0], [7, 'result2', 0], [7, 'result2', 1]] as const;
  return (
    <>
      <H color={SIGC[1]}>What comes back</H>
      <CodeAt x={100} y={225} s={26} w={430} code={c23[0]} at="lim" dur={40} hls={[{k: 'lim', lines: [2, 3, 4], until: 'more'}]} />
      {/* a copy of the limits, amended in pen */}
      <In at="more" x={100} y={456} w={430} from="up">
        <div style={{boxSizing: 'border-box', height: 108, padding: '10px 20px', background: PAPER, borderRadius: 6, color: INK, fontFamily: FONT, fontSize: 26, lineHeight: 1.35, boxShadow: '0 8px 18px rgba(0,0,0,0.4)'}}>
          <div style={{fontWeight: 700}}>limits, copied</div>
          <div style={{fontFamily: MONO, fontSize: 25}}>limit_time = <span style={{color: '#8b8676', textDecoration: S.on('more', 14) ? 'line-through' : undefined}}>default</span></div>
        </div>
        {S.on('more', 18) ? <div style={{position: 'absolute', left: 326, top: 22, fontFamily: FONT, fontStyle: 'italic', fontWeight: 800, fontSize: 50, color: '#1f4fc0', transform: 'rotate(-7deg)', opacity: S.lin('more', 10, 18)}}>10.</div> : null}
      </In>
      <CodeAt x={550} y={225} s={26} w={742} code={c23[1]} at="res" dur={40} hls={BOXES.map(([, , k], i) => ({k, lines: [i + 2], until: i < 5 ? BOXES[i + 1][2] : 'trap'}))} />
      <CodeAt x={100} y={596} s={24} code={c23[2]} tag="corrected" at="more" dur={50} hls={[{k: 'more', lines: [4], until: 'res'}, {k: 'trap', lines: [7, 8]}]}>
        {swap.map(([l, t, n], i) => (
          <Tok key={i} line={l} col={colOf(c23[2], l, t, n)} len={7} s={24} head at="trap" c={W.proved}>
            {!S.on('trap', 34) || S.lin('trap', 10, 34) < 1 ? <div style={{position: 'absolute', inset: 0, background: '#2c1a24', borderRadius: 4, fontFamily: MONO, fontSize: 24, lineHeight: '28px', textAlign: 'center', color: W.invalid, textDecoration: 'line-through', opacity: 1 - S.lin('trap', 10, 34)}}>result1</div> : null}
          </Tok>
        ))}
      </CodeAt>
      <Lb at="trap" d={4} x={100} y={948} s={28} w={1200} c={W.proved} wt={700}>print the result you just got, not the first one</Lb>
      {/* the customs form */}
      <In at="res" d={8} x={1350} y={225} w={470} from="right">
        <div style={{boxSizing: 'border-box', height: 706, background: PAPER, color: INK, borderRadius: 8, padding: '20px 24px', boxShadow: '0 16px 36px rgba(0,0,0,0.5)', borderTop: '14px solid #2d6a4f'}}>
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 32, marginBottom: 14}}>Result declaration</div>
          {BOXES.map(([n, v, k], i) => (
            <div key={n} style={{height: 88, marginBottom: 8, border: `2.5px solid ${S.on(k) && (i === 5 || !S.on(BOXES[Math.min(5, i + 1)][2])) ? '#2d6a4f' : '#9a9380'}`, borderRadius: 4, boxSizing: 'border-box', padding: '4px 12px', position: 'relative'}}>
              <div style={{fontFamily: MONO, fontSize: 24, fontWeight: 600, color: '#6a6452'}}>{n}</div>
              <div style={{fontFamily: FONT, fontStyle: 'italic', fontSize: 36, fontWeight: 800, color: '#1f4fc0', lineHeight: 1.05, opacity: S.lin(k, 10, 4)}}>{v}</div>
            </div>
          ))}
        </div>
      </In>
      <Illus x={1612} y={946} at="res" d={12} />
    </>
  );
};

// ================================================================ S0204 The split-flap board: eight answers
const c24 = CARDS.S0204[0];
const GLOSS: Record<string, string> = {
  Valid: 'the task holds, according to the prover', Invalid: "the task doesn't hold", Timeout: 'the time limit was hit', OutOfMemory: 'the memory limit was hit',
  StepLimitExceeded: 'the step limit was hit', Unknown: "the prover couldn't decide; the string says why", Failure: "the prover reported a failure: it couldn't read its input",
  HighFailure: "Why3 couldn't call the prover, or couldn't understand its output",
};
export const S0204: React.FC = () => {
  const S = useS();
  let cur = -1; ANSWERS.forEach((_, i) => { if (S.on(`a${i + 1}`)) cur = i; });
  const a = cur >= 0 ? ANSWERS[cur] : null, b = a ? BOARD[a] : null;
  const t = cur >= 0 ? S.f - S.at(`a${cur + 1}`) : -1;
  const hasStr = cur >= 5;
  const ln = cur + 1;
  return (
    <>
      <H color={SIGC[1]}>Eight answers</H>
      <CodeAt x={100} y={250} s={31} w={560} code={c24} at="q" dur={50} hls={ANSWERS.map((_, i) => ({k: `a${i + 1}`, lines: [i + 2], until: i < 7 ? `a${i + 2}` : undefined}))}>
        {hasStr ? <Tok line={ln} col={colOf(c24, ln, 'of string')} len={9} s={31} at={`a${cur + 1}`} d={6} /> : null}
      </CodeAt>
      <FlapRow x={720} y={290} n={20} cw={54} text={b?.t ?? ''} prev={cur > 0 ? BOARD[ANSWERS[cur - 1]].t : ''} t={t} />
      {b?.st ? <div style={{position: 'absolute', left: 734, top: 432, transform: `scale(${0.7 + 0.3 * S.sp(`a${cur + 1}`, 14)})`, transformOrigin: '0 50%', opacity: S.lin(`a${cur + 1}`, 6, 14)}}><Glyph status={b.st} size={46} /></div> : null}
      {a ? <div key={a} style={{position: 'absolute', left: b?.st ? 816 : 734, top: 438, opacity: S.lin(`a${cur + 1}`, 8, 10), fontFamily: FONT, fontSize: 34, fontWeight: 600, color: C.text, width: 1000}}>{GLOSS[a]}</div> : null}
      <Illus x={1610} y={236} at="q" d={8} />
      {/* the driver sheet with no matching pattern */}
      <In at="nopat" x={734} y={580} w={700} from="up">
        <div style={{boxSizing: 'border-box', height: 270, background: PAPER, color: INK, borderRadius: 6, padding: '22px 30px', boxShadow: '0 12px 28px rgba(0,0,0,0.45)', fontFamily: FONT, fontSize: 30}}>
          <b>driver: how to read the prover's output</b>
          <div style={{fontFamily: MONO, fontSize: 27, marginTop: 20, lineHeight: 1.7, color: '#4b4637'}}>
            {['pattern → Valid', 'pattern → Unknown', 'this output → ?'].map((l, i) => <div key={l} style={{position: 'relative', width: 'fit-content', color: i === 2 ? '#b3322c' : undefined, fontWeight: i === 2 ? 700 : 500}}>{l}
              {i === 2 ? <div style={{position: 'absolute', left: -6, top: '50%', height: 3, background: '#b3322c', width: `${S.ease('nopat', 18, 14) * 104}%`}} /> : null}</div>)}
          </div>
        </div>
      </In>
      <Lb at="nopat" d={12} x={734} y={872} s={28} c={C.dim} w={900}>no pattern in the driver matched</Lb>
      <Lb at="q" d={20} x={100} y={700} w={560} s={27} c={C.dim} wt={500}>a variant type, so your program matches on it</Lb>
    </>
  );
};

// ================================================================ S0205 Pause: which answer?
const SCEN = [["1", "the prover's executable is missing"], ['2', 'runs the full 10 s, then stopped'], ['3', 'reaches the step limit you set']];
const Scen: React.FC<{i: number}> = ({i}) => (
  <div style={{boxSizing: 'border-box', width: 560, height: 130, padding: '0 26px', borderRadius: 16, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(C.gold, 0.5)}`, display: 'flex', alignItems: 'center', gap: 24, color: C.text, fontFamily: FONT}}>
    <span style={{fontFamily: MONO, fontWeight: 700, fontSize: 44, color: C.gold}}>{SCEN[i][0]}</span><span style={{fontSize: 33, fontWeight: 600, lineHeight: 1.25}}>{SCEN[i][1]}</span>
  </div>
);
const SY = (i: number) => 270 + i * 190;
export const S0205: React.FC = () => (
  <>
    <H color={SIGC[1]}>Your turn: which answer?</H>
    {[0, 1, 2].map(i => <In key={i} at={`c${i + 1}`} x={100} y={SY(i)} from="left"><Scen i={i} /></In>)}
    {[0, 1, 2].map(i => <In key={i} at={0} d={i * 4} x={0} y={0} from="fade"><FlapRow x={690} y={SY(i) + 18} n={20} cw={42} text="" t={-1} /></In>)}
    <Illus x={690} y={840} />
    <Ring x={1705} y={500} />
  </>
);

// ================================================================ S0206 Answer, and a stopwatch on the spike
export const S0206: React.FC = () => {
  const S = useS();
  const k = lerp(1, 0.74, S.ease('without', 24));
  const ans = ['HighFailure', 'Timeout', 'StepLimitExceeded'];
  const swing = S.on('without') ? 26 * Math.exp(-(S.f - S.at('without', 10)) / 26) * Math.cos((S.f - S.at('without', 10)) / 7) : 0;
  const run = S.on('every') ? (S.f - S.at('every')) / 30 : 0;
  const sec = Math.min(10, run * 2.2);
  return (
    <>
      <H color={SIGC[1]}>Answers, and a time limit</H>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `scale(${k})`, transformOrigin: '100px 240px', color: C.text}}>
        {[0, 1, 2].map(i => <div key={i} style={{position: 'absolute', left: 100, top: SY(i)}}><Scen i={i} /></div>)}
        {ans.map((a, i) => <React.Fragment key={a}>
          <FlapRow x={690} y={SY(i) + 18} n={20} cw={42} text={BOARD[a].t} t={S.f - S.at(`a${i + 1}`)} />
          {BOARD[a].st ? <div style={{position: 'absolute', left: 1600, top: SY(i) + 36, opacity: S.lin(`a${i + 1}`, 8, 14)}}><Glyph status={BOARD[a].st!} size={46} /></div> : null}
        </React.Fragment>)}
      </div>
      {S.on('without') ? (
        <div style={{opacity: S.lin('without', 12), color: C.text}}>
          <Spike x={200} y={700} k={0.95} slip={1}><Slip>task → prover</Slip></Spike>
          <div style={{position: 'absolute', left: 760, top: 660, width: 0, height: 0, transform: `rotate(${swing}deg)`, transformOrigin: '0 0'}}>
            <svg width={300} height={360} viewBox="-150 0 300 360" style={{position: 'absolute', left: -150, top: 0}}>
              <line x1={0} y1={0} x2={0} y2={82} stroke="#c9b48a" strokeWidth={6} strokeDasharray="10 6" /><rect x={-14} y={80} width={28} height={26} rx={5} fill="#8d96aa" />
              <circle cx={0} cy={216} r={110} fill="#e9edf6" stroke="#8d96aa" strokeWidth={14} />
              {Array.from({length: 12}, (_, i) => <line key={i} x1={0} y1={128} x2={0} y2={i % 3 ? 138 : 146} stroke="#3a4157" strokeWidth={5} transform={`rotate(${i * 30} 0 216)`} />)}
              {sec > 0 ? <path d={`M0,216 L0,128 A88,88 0 ${sec > 5 ? 1 : 0} 1 ${88 * Math.sin(sec / 10 * Math.PI * 1.9999)},${216 - 88 * Math.cos(sec / 10 * Math.PI * 1.9999)} Z`} fill={rgba(W.proved, 0.5)} /> : null}
              <line x1={0} y1={216} x2={0} y2={136} stroke="#c0392b" strokeWidth={7} strokeLinecap="round" transform={`rotate(${sec * 36} 0 216)`} /><circle cx={0} cy={216} r={10} fill="#3a4157" />
            </svg>
          </div>
          <Illus x={1600} y={950} />
        </div>
      ) : null}
      <Lb at="without" d={8} out="every" x={980} y={770} w={800} s={34} c={C.amber} wt={700}>no time limit: the call may never return</Lb>
      <In at="every" x={940} y={740} from="right"><Code lang="ocaml" size={30} code={'Driver.prove_task ~limits ~config:main …'} /></In>
      {S.on('every') ? <div style={{position: 'absolute', left: 940 + CODE_PAD.x + 18 * 18 - 4, top: 740 + CODE_PAD.y - 2, width: 7 * 18 + 8, height: 46, border: `3px solid ${W.proved}`, borderRadius: 8, background: rgba(W.proved, 0.2), opacity: S.lin('every', 10, 6), boxSizing: 'border-box'}} /> : null}
      <Lb at="every" d={12} x={944} y={850} w={860} s={32} c={W.proved} wt={700}>the time limit always applies, so the call can't run forever</Lb>
    </>
  );
};
