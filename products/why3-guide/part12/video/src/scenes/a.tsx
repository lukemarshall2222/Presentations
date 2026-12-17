// Chapters 0 and 1: opening; asking for values.
import React from 'react';
import {regionBlur} from '@remotion/effects/region-blur';
import {C, FONT, MONO, In, T, H, Svg, Arrow, rgba, useS} from '../kit';
import {Fx, Illus, GoalChip, Code, W, B, Lb, ChipAt, Ladder, MiniLadder, Marked, why, useSwing, useBump, lerp, PAPER, INK} from './_shared';

export const TEST_CE = `let test_ce (ref x : int) (y:int)
    requires { 0 <= x <= 10 /\\ 3 <= y <= 17 }
    ensures  { 17 <= x <= 42 }
  = x <- x + y;`;

// ---------------------------------------------------------------- S0001 A returned test paper
const Hand: React.FC<{x: number; y: number; s?: number; c: string; r?: number; o?: number; children?: React.ReactNode}> = ({x, y, s = 46, c, r = -4, o = 1, children}) => (
  <B x={x} y={y} style={{fontSize: s, fontWeight: 700, fontStyle: 'italic', color: c, transform: `rotate(${r}deg)`, opacity: o, whiteSpace: 'nowrap', lineHeight: 1}}>{children}</B>
);
const Paper: React.FC<{q?: number[]; note?: number; chipAt?: string}> = ({q = [0, 0, 0], note = 0, chipAt}) => (
  <div style={{position: 'relative', width: 870, height: 600, background: PAPER, borderRadius: 6, boxShadow: '0 26px 60px rgba(0,0,0,0.55)', color: INK}}>
    {[0, 1, 2, 3, 4, 5].map(i => <div key={i} style={{position: 'absolute', left: 0, right: 0, top: 372 + i * 40, height: 2, background: rgba('#7d9cc9', 0.35)}} />)}
    <div style={{position: 'absolute', left: 742, top: 0, bottom: 0, width: 3, background: rgba('#d05a50', 0.6)}} />
    <div style={{position: 'absolute', left: 26, top: 24}}><GoalChip name="test_ce'vc" status="invalid" from={chipAt ? 'pending' : undefined} at={chipAt} size={30} style={{background: '#1a1220'}} /></div>
    <div style={{position: 'absolute', left: 22, top: 106}}><Code code={TEST_CE} size={25} w={708} style={{padding: '22px 16px'}} /></div>
    <Hand x={756} y={366} s={132} c="#cf3b34" r={-8}>✗</Hand>
    <Hand x={760} y={232} s={56} c="#6d6a60" o={q[0]} r={8}>?</Hand>
    <Hand x={812} y={178} s={56} c="#6d6a60" o={q[1]} r={-6}>?</Hand>
    <Hand x={822} y={482} s={56} c="#6d6a60" o={q[2]} r={5}>?</Hand>
    {note > 0 ? (
      <div style={{position: 'absolute', left: 44, top: 396, width: 690, clipPath: `inset(-20px ${(1 - note) * 100}% -20px 0)`, color: '#a65f00', fontFamily: MONO, fontWeight: 700, fontStyle: 'italic', fontSize: 42, lineHeight: 1.5}}>
        x = 0, y = 3<br />→ x = 3, not ≥ 17
      </div>
    ) : null}
  </div>
);
export const S0001: React.FC = () => {
  const S = useS();
  const mv = S.ease('ex', 24);
  const inn = S.sp('paper', 4, {damping: 18});
  const fade = 1 - 0.85 * S.lin('ex', 18);
  return (
    <>
      <H color={W.invalid}>A no with no reason</H>
      <div style={{position: 'absolute', left: lerp(525, 66, mv), top: 290 + (1 - inn) * 700, transform: `rotate(${-1.2}deg)`, color: C.text}}>
        <Paper chipAt="paper" q={['q1', 'q2', 'q3'].map(k => S.lin(k, 8) * fade)} />
      </div>
      {S.on('ex') ? <div style={{position: 'absolute', left: lerp(1960, 984, mv), top: 300, transform: 'rotate(1deg)', color: C.text}}><Paper note={S.ease('ex', 40, 24)} /></div> : null}
      <Illus x={1600} y={140} />
    </>
  );
};

// ---------------------------------------------------------------- S0002 Title: the rope ladder
export const S0002: React.FC = () => {
  const S = useS();
  const ks = ['r1', 'r2', 'r3', 'r4'];
  return (
    <>
      <In at={0} x={0} y={62} w={1920} from="fade"><T s={112} w={800} center lh={1}>When It Says No</T></In>
      <Ladder top={226} chip={S.lin('title', 12, 14)} drop={ks.map(k => S.sp(k, 0, {damping: 11}))} write={ks.map(k => S.lin(k, 26, 8))} lit={[0, 0, 0, 0]} />
      <B x={110} y={690} style={{display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'flex-start', opacity: S.lin('title', 14, 30)}}>
        <GoalChip name="proved" status="proved" size={26} /><GoalChip name="unknown, obsolete" status="unknown" size={26} />
        <GoalChip name="invalid" status="invalid" size={26} /><GoalChip name="timeout" status="timeout" size={26} />
      </B>
    </>
  );
};

// ---------------------------------------------------------------- S0101 The eight-ball
const ANS: {k: string; n: string; win: string[]; st: any; g: string}[] = [
  {k: 'valid', n: 'Valid', win: ['Valid'], st: 'proved', g: 'proved'},
  {k: 'invalid', n: 'Invalid', win: ['Invalid'], st: 'invalid', g: "known: can't be proved"},
  {k: 'unknown', n: 'Unknown', win: ['Unknown'], st: 'unknown', g: 'stopped searching'},
  {k: 'timeout', n: 'Timeout', win: ['Timeout'], st: 'timeout', g: 'hit the time limit'},
  {k: 'oom', n: 'OutOfMemory', win: ['OutOf', 'Memory'], st: 'unknown', g: 'hit the memory limit'},
  {k: 'step', n: 'StepLimitExceeded', win: ['StepLimit', 'Exceeded'], st: 'unknown', g: 'hit the step limit'},
  {k: 'failure', n: 'Failure', win: ['Failure'], st: 'unknown', g: 'the prover reported a failure'},
  {k: 'high', n: 'HighFailure', win: ['High', 'Failure'], st: 'unknown', g: 'the call failed, or output not understood'},
];
export const S0101: React.FC = () => {
  const S = useS(); const swing = useSwing();
  const keys = [...ANS.map(a => a.k), 'what'];
  const rot = keys.reduce((r, k) => r + swing(k, 7, 26), 0);
  let cur = -1; ANS.forEach((a, i) => { if (S.on(a.k)) cur = i; });
  const what = S.on('what');
  const words = what ? ['?'] : cur >= 0 ? ANS[cur].win : [];
  const wp = S.ease(what ? 'what' : cur >= 0 ? ANS[cur].k : 0, 12, 4);
  const cx = 830, cy = 590;
  return (
    <>
      <H color={C.blue}>Eight answers</H>
      <MiniLadder i={0} shrink />
      <Svg style={{opacity: S.lin('eight', 12, 18)}}>
        <ellipse cx={cx} cy={cy + 262} rx={210} ry={26} fill="rgba(0,0,0,0.5)" />
        <g transform={`rotate(${rot} ${cx} ${cy + 250})`}>
          <defs><radialGradient id="ball" cx="35%" cy="28%"><stop offset="0" stopColor="#5a6380" /><stop offset="0.35" stopColor="#1d2233" /><stop offset="1" stopColor="#05070d" /></radialGradient></defs>
          <circle cx={cx} cy={cy} r={250} fill="url(#ball)" stroke="#39435f" strokeWidth={3} />
          <circle cx={cx} cy={cy + 10} r={142} fill="#080b16" stroke="#4a5675" strokeWidth={6} />
          {words.length ? (
            <g opacity={wp} transform={`translate(0 ${(1 - wp) * 34})`}>
              <polygon points={`${cx - 128},${cy - 52} ${cx + 128},${cy - 52} ${cx},${cy + 148}`} fill="#2746a8" stroke="#86a4ff" strokeWidth={3} strokeLinejoin="round" />
              {words.map((w, i) => <text key={i} x={cx} y={what ? cy + 52 : cy + (words.length === 1 ? 10 : -4 + i * 34)} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={what ? 100 : 33} fill="#f4f7ff">{w}</text>)}
            </g>
          ) : null}
        </g>
      </Svg>
      <Illus x={cx - 88} y={900} at="eight" d={18} />
      {ANS.slice(0, 2).map((a, i) => (
        <In key={a.k} at={a.k} x={100} y={400 + i * 170} from="right">
          <GoalChip name={a.n} status={a.st} size={36} /><T s={27} c={C.dim} style={{marginTop: 8, marginLeft: 14}}>{a.g}</T>
        </In>
      ))}
      <Lb at="none" x={1290} y={238} s={32} c={C.slate} wt={800}>no verdict</Lb>
      <Svg><path d="M1262,262 h-22 v706 h22" fill="none" stroke={C.slate} strokeWidth={5} strokeLinejoin="round" opacity={S.lin('none', 14)} /></Svg>
      {ANS.slice(2).map((a, i) => (
        <In key={a.k} at={a.k} x={1284} y={294 + i * 115} from="left">
          <GoalChip name={a.n} status={a.st} size={30} style={a.k === 'unknown' && S.on('notfalse') && !S.on('what') ? {boxShadow: `0 0 0 6px ${rgba(W.unknown, 0.35)}`} : undefined} />
          <T s={25} c={C.dim} style={{marginTop: 4, marginLeft: 14}}>{a.g}</T>
        </In>
      ))}
      <Lb at="notfalse" x={100} y={750} w={420} s={34} c={W.unknown} wt={800}>Unknown is not false</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S0102 A lanyard with two badges
const Badge: React.FC<{w: number; h: number; children?: React.ReactNode; style?: React.CSSProperties}> = ({w, h, children, style}) => (
  <div style={{width: w, height: h, boxSizing: 'border-box', borderRadius: 18, background: 'linear-gradient(180deg,#f3f5fc,#cfd7ec)', border: '4px solid #8d9abf', color: '#172040', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, boxShadow: '0 16px 34px rgba(0,0,0,0.45)', ...style}}>{children}</div>
);
const FOUR = [['CVC4', '≥ 1.5'], ['CVC5', ''], ['Z3', '≥ 4.4.0'], ['Alt-Ergo', '≥ 2.6.0']];
export const S0102: React.FC = () => {
  const S = useS(); const swing = useSwing();
  const sec = S.sp('second', 0, {damping: 12});
  const flip = S.ease('second', 26, 44);          // the second badge turns to its back: the model
  const slip = 1 - S.ease('second', 18, 40);      // the model card tucks itself behind that badge
  const go = S.ease('source', 30, 4);
  const val = (i: number) => { // a value travels from the badge to its variable
    const x0 = 400, y0 = 628 + i * 46, x1 = 1262 + i * 156, y1 = 528;
    return {x: lerp(x0, x1, go), y: lerp(y0, y1, go) - 120 * Math.sin(Math.PI * go)};
  };
  return (
    <>
      <H color={C.teal}>Provers that answer with values</H>
      <div style={{position: 'absolute', inset: 0, transform: `rotate(${swing('badge', 2.5, 50) + swing('second', 2, 40)}deg)`, transformOrigin: '470px 200px', color: C.text}}>
        <Svg>
          <path d="M350,225 L470,345 L590,225" fill="none" stroke={C.violet} strokeWidth={16} strokeLinejoin="round" />
          <rect x={455} y={335} width={30} height={34} rx={6} fill="#aab4cf" />
          {sec > 0 && S.on('second') ? [390, 550].map(x => <rect key={x} x={x - 8} y={506} width={16} height={44} rx={8} fill="#aab4cf" />) : null}
        </Svg>
        <In at="badge" x={290} y={364} from="down"><Badge w={360} h={150}><div style={{fontSize: 26, fontWeight: 600, color: '#55608a'}}>prover</div><div style={{fontSize: 46, fontWeight: 800, color: '#172040'}}>CVC4 · 1.7</div></Badge></In>
        {S.on('second') ? (
          <div style={{position: 'absolute', left: 290, top: 540 + (1 - sec) * 160, opacity: Math.min(1, sec * 2), transform: `scaleX(${Math.abs(Math.cos(Math.PI * flip))})`, color: C.text}}>
            <div style={{height: 46, width: 300, margin: '0 auto', background: W.unknown, borderRadius: '14px 14px 0 0', color: INK, fontWeight: 800, fontSize: 28, textAlign: 'center', lineHeight: '46px', fontFamily: FONT}}>(counterexamples)</div>
            {flip < 0.5 ? <Badge w={360} h={160}><div style={{fontSize: 26, fontWeight: 600, color: '#55608a'}}>prover</div><div style={{fontSize: 46, fontWeight: 800, color: '#172040'}}>CVC4 · 1.7</div></Badge>
              : <Badge w={360} h={160} style={{background: 'linear-gradient(180deg,#fff6e2,#f0dcb4)', borderColor: '#b98e3e'}}><div style={{position: 'absolute', left: 24, top: 60, fontSize: 25, fontWeight: 700, color: '#85631f'}}>model</div><div style={{position: 'absolute', left: 124, top: 64, fontFamily: MONO, fontSize: 30, fontWeight: 700, lineHeight: '46px', color: rgba('#85631f', 0.4 * Math.min(1, go * 2))}}>x = 0<br />y = 3</div></Badge>}
          </div>
        ) : null}
      </div>
      {S.on('model') && slip > 0.01 ? (
        <In at="model" x={lerp(330, 700, slip)} y={lerp(590, 370, slip)} from="left" style={{opacity: Math.min(1, S.sp('model') * 1.6) * slip}}>
          <div style={{background: 'linear-gradient(180deg,#fff6e2,#f0dcb4)', border: '4px solid #b98e3e', borderRadius: 14, padding: '12px 24px', color: INK}}>
            <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 26, color: '#85631f'}}>model</div>
            <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 34, lineHeight: 1.3, color: INK}}>x = 0<br />y = 3</div>
          </div>
        </In>
      ) : null}
      {FOUR.map(([n, v], i) => {
        const x = 1000 + i * 206;
        return (
          <React.Fragment key={n}>
            <Svg style={{opacity: S.lin('four', 10, i * 14)}}><path d={`M${x + 55},232 L${x + 95},290 L${x + 135},232`} fill="none" stroke={C.slate} strokeWidth={8} strokeLinejoin="round" /></Svg>
            <In at="four" d={i * 14} x={x} y={284} from="down"><Badge w={190} h={116}><div style={{fontSize: 34, fontWeight: 800, color: '#172040'}}>{n}</div>{v ? <div style={{fontSize: 28, fontWeight: 600, color: '#3c487a', fontFamily: MONO}}>{v}</div> : null}</Badge></In>
          </React.Fragment>
        );
      })}
      <In at="source" x={1000} y={570} from="fade"><Code code={TEST_CE} size={26} w={820} style={{borderStyle: 'dashed'}} /></In>
      {flip > 0.5 ? ['x = 0', 'y = 3'].map((t, i) => { const p = val(i); return (
        <B key={t} x={p.x} y={p.y} style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, padding: '2px 10px', borderRadius: 8, color: go > 0.6 ? C.bg : INK, background: go > 0.02 ? W.unknown : 'transparent', whiteSpace: 'nowrap'}}>{t}</B>
      ); }) : null}
      <Lb at="pce" x={1000} y={778} w={820} center s={36} c={W.unknown} wt={800}>potential counterexample</Lb>
      <In at="second" d={20} x={100} y={872} from="up"><Code lang="shell" code={'$ why3 prove -P CVC4,1.7,counterexamples file.mlw'} size={28} tag="illustration" title="command" w={920} /></In>
      <Illus x={1600} y={140} />
    </>
  );
};

// ---------------------------------------------------------------- S0103 Three bell-pulls, one bell
const PULLS = [{k: 'click', x: 1140, t: 'click the status icon', mono: false}, {k: 'key', x: 1420, t: 'G', mono: true}, {k: 'cmd', x: 1700, t: 'get-ce', mono: true}];
export const S0103: React.FC = () => {
  const S = useS(); const swing = useSwing(), bump = useBump();
  const rot = PULLS.reduce((r, p) => r + swing(p.k, 20, 40, 5), 0) + swing('rerun', 14, 40);
  const req = S.on('req') && !S.on('ens'), ens = S.on('ens') && !S.on('run');
  return (
    <>
      <H color={C.teal}>Three ways to ask, one rerun</H>
      <In at="code" x={100} y={258} from="left"><Code code={'use int.Int\n\n' + TEST_CE} size={28} w={860} tag="copied from the source" hl={req ? [4] : ens ? [5] : []} hlColor={req ? W.proved : W.unknown} /></In>
      <In at="run" x={100} y={650} w={860} from="up">
        <div style={{background: rgba(C.panel2, 0.9), border: `2px solid ${C.line}`, borderRadius: 14, padding: '14px 22px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: C.text}}>
          <GoalChip name="test_ce'vc" status="unknown" size={28} /><span style={{fontFamily: MONO, fontSize: 28, color: C.slate}}>CVC4 1.7</span>
        </div>
      </In>
      <In at="click" d={14} x={160} y={746} w={800} from="up">
        <div style={{background: rgba(W.unknown, 0.1 + 0.25 * (bump('key', 24, 14) + bump('cmd', 24, 14) + bump('rerun', 40))), border: `2px solid ${W.unknown}`, borderRadius: 14, padding: '14px 22px', fontFamily: MONO, fontSize: 28, color: C.text}}>CVC4 1.7 (counterexamples)</div>
      </In>
      <Svg><path d="M124,718 V774 H154" fill="none" stroke={C.line} strokeWidth={4} opacity={S.lin('click', 8, 14)} /></Svg>
      <Illus x={100} y={862} t="example output" at="run" />
      {/* the bell, its lever and its three cords */}
      <Svg style={{opacity: S.lin('run', 14, 20)}}>
        <line x1={1100} y1={250} x2={1740} y2={250} stroke="#7b6136" strokeWidth={16} strokeLinecap="round" />
        {PULLS.map(p => {
          const d = 46 * bump(p.k, 22) + (S.on('rerun') ? 46 * bump('rerun', 22) : 0);
          const on = S.on(p.k);
          return (
            <g key={p.k}>
              <path d={`M${p.x},${p.k === 'key' ? 440 : 250} V${640 + d}`} stroke={on ? '#e0a84a' : '#8d7648'} strokeWidth={8} />
              <path d={`M${p.x - 24},${640 + d} h48 l-10,64 h-28 z`} fill={on ? '#e0a84a' : '#8d7648'} stroke="#5d4326" strokeWidth={4} />
            </g>
          );
        })}
        <g transform={`rotate(${rot} 1420 256)`}>
          <path d="M1420,256 V282" stroke="#b99a5a" strokeWidth={12} />
          <circle cx={1420} cy={432} r={18} fill="#8a6d33" />
          <path d="M1420,276 C1362,276 1372,370 1330,416 H1510 C1468,370 1478,276 1420,276 Z" fill="#d9b45c" stroke="#8a6d33" strokeWidth={5} />
        </g>
      </Svg>
      <Lb at="run" d={20} x={1180} y={476} w={480} center s={28} mono c="#e9cf8d" style={{background: rgba(C.bg, 0.85), borderRadius: 10}}>CVC4 1.7 (counterexamples)</Lb>
      {PULLS.map(p => (
        <In key={p.k} at={p.k} x={p.x - 140} y={766} w={280} from="up">
          <div style={{textAlign: 'center', color: C.text, fontFamily: FONT, fontSize: 32, fontWeight: 700, lineHeight: 1.2}}>
            {p.k === 'click' ? <>click the<br />status icon</> : p.k === 'key' ? <>press <span style={{fontFamily: MONO, border: `3px solid ${C.slate}`, borderRadius: 10, padding: '2px 16px'}}>G</span></> : <>type <span style={{fontFamily: MONO, color: W.unknown}}>get-ce</span></>}
          </div>
        </In>
      ))}
      <Illus x={1324} y={900} at="run" d={20} />
    </>
  );
};

// ---------------------------------------------------------------- S0104 Lyrics between the staves
const TASK = ['use int.Int', '', 'constant x : int', '', 'constant y : int', '', 'Requires : 0 <= x /\\ x <= 10', '', "Requires' : 3 <= y /\\ y <= 17", '', 'constant x1 : int', '', "H : x1 = (x + y)", '', "goal test_ce'vc :", '  17 <= x1 /\\ x1 <= 42', ''];
export const S0104: React.FC = () => {
  const S = useS();
  const CW = 640, CH = 640, lh = 40;
  const total = (TASK.length + 3) * lh + 60;
  const scroll = S.ease(0, 40, 8) * (total - CH);
  const bl = S.lin('task', 24, 4);
  const rows: {t: string; ce?: boolean}[] = [
    {t: 'let test_ce (ref x : int) (y:int)'}, {t: '(* x : int = 0; y : int = 3 *)', ce: true}, {t: '    requires { 0 <= x <= 10 /\\ 3 <= y <= 17 }'},
    {t: '    ensures  { 17 <= x <= 42 }'}, {t: '    (* x : int = 3; x : int = 3 *)', ce: true}, {t: '  = x <- x + y;'}, {t: '  (* x : int = 3 *)', ce: true},
  ];
  let y = 318;
  const pre = S.lin('start', 10, 40), fail = S.lin('fail', 10);
  const X = 830;
  return (
    <>
      <H color={C.teal}>Where the values appear</H>
      <B x={80} y={252} style={{fontFamily: MONO, fontSize: 28, fontWeight: 700, color: S.on('task') && !S.on('tab') ? W.unknown : C.slate}}>Task</B>
      <Illus x={480} y={250} />
      <Fx x={80} y={300} w={CW} h={CH} effects={S.on('task') ? [regionBlur({topLeft: [0, 0], bottomRight: [1, (CH - 3 * lh - 44) / CH], blurRadius: 1 + 11 * bl, feather: 14})] : []}>
        <div style={{position: 'absolute', inset: 0, background: W.code, border: `2px solid ${W.codeEdge}`, borderRadius: 16, overflow: 'hidden', boxSizing: 'border-box', color: C.text}}>
          <div style={{position: 'absolute', left: 26, top: 28 - scroll, fontFamily: MONO, fontSize: 28, lineHeight: `${lh}px`, whiteSpace: 'pre', color: C.slate}}>
            {TASK.map((t, i) => <div key={i} style={{height: lh, color: C.slate}}>{t || ' '}</div>)}
            {['x = 0', 'y = 3', 'x = 3'].map((t, i) => <div key={'v' + i} style={{height: lh, fontWeight: 700, color: S.on('task') ? W.unknown : C.slate}}>{t}</div>)}
          </div>
        </div>
      </Fx>
      <Lb at="task" d={14} x={320} y={846} s={26} c={C.dim} it>ordered by line</Lb>
      <B x={X} y={252} style={{fontFamily: MONO, fontSize: 28, fontWeight: 700, opacity: S.lin('tab', 10), color: W.unknown}}>Counterexample</B>
      <Illus x={1580} y={250} t="example output" at="tab" />
      {rows.map((r, i) => {
        const h = r.ce ? 66 : 82, top = y; y += h;
        if (!S.on('tab')) return null;
        const p = r.ce ? S.ease('tab', 26, 14 + i * 8) : S.lin('tab', 10, i * 3);
        const lit = r.ce ? (i === 1 ? S.on('start') : i === 6 ? S.on('after') : false) : false;
        return (
          <React.Fragment key={i}>
            {!r.ce ? <Svg style={{opacity: 0.55 * p}}>{[0, 1, 2, 3, 4].map(k => <line key={k} x1={X} y1={top + 8 + k * 14} x2={1840} y2={top + 8 + k * 14} stroke={C.line} strokeWidth={2} />)}</Svg> : null}
            <B x={X + 14} y={top} h={72} style={{display: 'flex', alignItems: 'center', fontFamily: MONO, whiteSpace: 'pre', fontSize: 30, opacity: r.ce ? 1 : p, color: C.text}}>
              {r.ce ? <span style={{color: W.unknown, fontStyle: 'italic', fontWeight: lit ? 700 : 500, clipPath: `inset(0 ${(1 - p) * 100}% 0 0)`, background: lit ? rgba(W.unknown, 0.2) : undefined, borderRadius: 8, padding: '4px 10px', marginLeft: -10}}>{r.t}</span>
                : <span style={{textShadow: `0 0 10px ${C.bg}, 0 0 10px ${C.bg}`}}><Marked t={r.t} base={why} marks={i === 2 ? [['0 <= x <= 10', W.proved, pre], ['3 <= y <= 17', W.proved, pre]] : i === 3 ? [['17 <= x', W.invalid, fail]] : []} /></span>}
            </B>
          </React.Fragment>
        );
      })}
      <Lb at="start" d={40} x={1758} y={483} s={44} c={W.proved} wt={800}>✓</Lb>
      <Lb at="fail" x={1440} y={566} s={34} mono c={W.invalid} wt={700} from="pop" style={{border: `3px solid ${W.invalid}`, borderRadius: 10, padding: '2px 16px', background: rgba(W.invalid, 0.16)}}>3 &lt; 17</Lb>
    </>
  );
};
