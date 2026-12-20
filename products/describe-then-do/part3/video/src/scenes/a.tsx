// Cold open and recap: the real cat in grey (S0001); the village well with the title (S0002); actions, do and Lake (S0101).
import React from 'react';
import {C, FONT, MONO, H, Svg, useS, rgba, interpolate, CL} from '../kit';
import {LeanCard, leanGeom, paintLean} from '../lean';
import {Term, termG} from '../term';
import {Illus, Lab} from '../motifs';
import {Well, Bucket, FileCard, WG, W, lerp, smooth} from '../world';
import {CAT_TWO_OUT, CAT_PURR_OUT, CAT_NOPE_ERR, RECAP_DO} from '../code';

// ------------------------------------------------------------------ S0001 cat
const grey = (t: string) => ({t, c: C.slate});
const ROWS = [
  {y: 190, cmd: 'cat test1.txt test2.txt', files: ['test1.txt', 'test2.txt']},
  {y: 391, cmd: 'echo "and purr" | cat test1.txt - test2.txt', files: ['test1.txt', '-', 'test2.txt']},
  {y: 625, cmd: 'cat test1.txt nope.txt test2.txt', files: ['test1.txt', 'nope.txt', 'test2.txt']},
];
const TX = 660, TS = 22;
export const S0001: React.FC = () => {
  const S = useS();
  const lean = S.on('lean') ? S.ease('lean', 14) : 0;
  const rowCue = ['files', 'dash', 'missing'];
  const t1 = {x: TX, y: ROWS[0].y, s: TS, w: 720, title: 'Terminal · the real cat', lines: [
    {t: ROWS[0].cmd, k: 'cmd' as const, at: 'grey', d: 14, c: C.slate},
    {...grey(CAT_TWO_OUT[0]), at: 'files', d: 16}, {...grey(CAT_TWO_OUT[1]), at: 'files', d: 30}]};
  const t2 = {x: TX, y: ROWS[1].y, s: TS, w: 720, title: 'Terminal · the real cat', lines: [
    {t: ROWS[1].cmd, k: 'cmd' as const, at: 'dash', c: C.slate, type: 34},
    {...grey(CAT_PURR_OUT[0]), at: 'dash', d: 40}, {...grey(CAT_PURR_OUT[1]), at: 'dash', d: 54}, {...grey(CAT_PURR_OUT[2]), at: 'dash', d: 68}]};
  const t3 = {x: TX, y: ROWS[2].y, s: TS, w: 720, title: 'Terminal · the real cat', lines: [
    {t: ROWS[2].cmd, k: 'cmd' as const, at: 'missing', c: C.slate, type: 28},
    {...grey(CAT_TWO_OUT[0]), at: 'missing', d: 34}, {...grey(CAT_TWO_OUT[1]), at: 'carries'},
    {t: CAT_NOPE_ERR[0], k: 'err' as const, at: 'says'}], exit: [{v: 1, at: 'exit'}]};
  const terms = [t1, t2, t3];
  // which file card glows while its line prints
  const glow = (row: number, k: number) => {
    const cue = rowCue[row];
    if (!S.on(cue)) return 0;
    const at = row === 0 ? [16, 30][k] : row === 1 ? [40, 54, 68][k] : row === 2 ? (k === 0 ? S.at('missing', 34) - S.at('missing') : k === 2 ? S.at('carries') - S.at('missing') : -1) : -1;
    if (at < 0) return 0;
    const f0 = S.at(cue) + at;
    return interpolate(S.f, [f0 - 4, f0, f0 + 14], [0, 1, 0], CL);
  };
  return (<>
    {ROWS.map((r, row) => {
      const cue = rowCue[row];
      const g = termG(terms[row]);
      return (
        <React.Fragment key={row}>
          {r.files.map((n, k) => {
            if (!S.on(cue, k * 6)) return null;
            const p = S.sp(cue, k * 6);
            const missing = n === 'nope.txt';
            const dash = n === '-';
            const x = 70 + k * 190, y = r.y + 50;
            const gl = glow(row, k);
            return (
              <div key={k} style={{position: 'absolute', left: 0, top: 0, opacity: Math.min(1, p * 1.5) * (1 - 0.5 * lean), transform: `translateX(${(1 - p) * -60}px)`}}>
                {dash ? <div style={{position: 'absolute', left: x + 35, top: y, width: 80, height: 92, borderRadius: 12, border: `2px solid ${rgba(C.slate, 0.8)}`, background: rgba(C.slate, 0.12 + gl * 0.25), fontFamily: MONO, fontSize: 44, fontWeight: 700, color: C.slate, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>-</div>
                  : <FileCard x={x} y={y} name={n} missing={missing} c={C.slate} s={22} />}
                {gl > 0 && !dash ? <div style={{position: 'absolute', left: x, top: y, width: 150, height: 92, borderRadius: 6, boxShadow: `0 0 ${24 * gl}px ${rgba(C.slate, 0.9 * gl)}`}} /> : null}
              </div>
            );
          })}
          {/* the pipe into the dash, from below */}
          {row === 1 && S.on('dash', 10) ? (() => {
            const p = S.ease('dash', 16, 10), x = 70 + 190 + 75;
            return <div style={{position: 'absolute', left: 0, top: 0, opacity: 1 - 0.5 * lean}}>
              <Svg><path d={`M${x},${r.y + 206} L${x},${r.y + 206 - 64 * p}`} stroke={rgba(C.slate, 0.8)} strokeWidth={8} strokeLinecap="round" /></Svg>
              <Lab x={x + 14} y={r.y + 168} s={22} c={C.slate} mono o={p}>"and purr"</Lab>
            </div>;
          })() : null}
          {S.on(cue, 8) ? <Svg style={{opacity: S.ease(cue, 10, 8) * (1 - 0.5 * lean)}}><path d={`M${70 + r.files.length * 190 - 20},${r.y + 96} L${TX - 18},${r.y + 96}`} stroke={rgba(C.slate, 0.6)} strokeWidth={3} strokeDasharray="6 6" /></Svg> : null}
          <div style={{opacity: 1 - 0.5 * lean}}><Term {...terms[row]} at={row === 0 ? 'grey' : cue} /></div>
          {void g}
        </React.Fragment>
      );
    })}
    {/* what a cat in Lean needs */}
    {lean > 0 ? <>
      <Lab x={1430} y={250} s={30} c={C.text} o={lean} wt={800}>A cat in Lean needs</Lab>
      {['a project', 'streams', 'files', 'command-line arguments', 'an exit code', 'a loop that may never end'].map((t, i) => {
        const at = i < 5 ? S.at('list', i * 9) : S.at('loop');
        if (S.f < at) return null;
        const p = S.sp(at);
        const last = i === 5;
        return <div key={i} style={{position: 'absolute', left: 1430, top: 320 + i * 82, opacity: Math.min(1, p * 1.5), transform: `translateX(${(1 - p) * 40}px)`,
          fontFamily: FONT, fontSize: 30, fontWeight: 700, color: last ? C.violet : C.text, background: rgba(last ? C.violet : C.slate, 0.12), border: `2px solid ${rgba(last ? C.violet : C.slate, 0.55)}`, borderRadius: 12, padding: '8px 18px', whiteSpace: 'nowrap'}}>{t}</div>;
      })}
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S0002 Title
export const S0002: React.FC = () => {
  const S = useS();
  const enter = S.sp('title', 0, {damping: 18});
  const sub = S.ease('sub', 26);
  const WX = 500, WY = 900, WS = 1.3;
  // the board hangs on the right post
  const bx = WX + (WG.postX + WG.postW / 2) * WS - 22, by = 330;
  return (<>
    <Svg style={{opacity: Math.min(1, enter * 1.4)}}>
      <Well x={WX} y={WY} s={WS} mode="front" ropeTo={[0, WG.hangY - 30]} trough>
        <Bucket x={0} y={WG.hangY} />
      </Well>
      {/* the board, fixed to the post with two iron straps */}
      <g transform={`translate(${bx},${by})`}>
        <rect x={-14} y={40} width={64} height={18} rx={4} fill={W.iron} />
        <rect x={-14} y={150} width={64} height={18} rx={4} fill={W.iron} />
        <rect x={30} y={0} width={1010} height={210} rx={14} fill={W.wood} stroke={W.woodD} strokeWidth={4} />
        {[46, 92, 138, 184].map(yy => <line key={yy} x1={40} y1={yy} x2={1030} y2={yy} stroke={W.woodD} strokeWidth={2} opacity={0.6} />)}
        <rect x={30} y={0} width={1010} height={18} rx={9} fill={W.woodL} opacity={0.6} />
        {[54, 1016].map(xx => <circle key={xx} cx={xx} cy={30} r={6} fill={W.iron} />)}
      </g>
    </Svg>
    <div style={{position: 'absolute', left: bx + 30, top: by + 46, width: 1010, textAlign: 'center', fontFamily: FONT, fontSize: 96, fontWeight: 800, color: '#2a180c', letterSpacing: 1,
      textShadow: `0 2px 0 ${rgba('#d9a873', 0.6)}`, opacity: Math.min(1, enter * 1.4), transform: `translateY(${(1 - enter) * 20}px)`}}>A Bucket at a Time</div>
    <div style={{position: 'absolute', left: bx - 20, top: by + 250, width: 1110, textAlign: 'center', fontFamily: FONT, fontSize: 36, fontWeight: 600, color: '#ece6da', opacity: 0.9 * sub,
      clipPath: `inset(0 ${(1 - sub) * 100}% 0 0)`}}>a cat of your own: streams, files, and a loop that may not end</div>
  </>);
};

// ------------------------------------------------------------------ S0101 Actions, do and Lake
const RC = {x: 110, y: 430, s: 32};
export const S0101: React.FC = () => {
  const S = useS();
  const g = leanGeom(RC.x, RC.y, RC.s, true);
  const step = S.on('order') ? Math.min(2, Math.floor((S.f - S.at('order')) / 14)) : -1;
  const hl = [
    ...(S.on('order') ? [{at: 'order', a: 1, b: 1}, {at: S.at('order', 14), a: 2, b: 2}, {at: S.at('order', 28), a: 3, b: 3, until: S.at('order', 44)}] : []),
    {at: 'arrow', a: 1, b: 1, c: C.blue, until: 'pure'},
    {at: 'pure', a: 3, b: 3, c: C.gold},
  ];
  void step;
  const W0 = 600;
  const notes = [
    {at: 'arrow', d: 0, y: 1, node: <><span style={{color: C.text}}>←</span> runs and names</>},
    {at: 'arrow', d: 22, y: 2, node: <>:= names</>},
    {at: 'pure', d: 0, y: 3, node: <>pure x returns x</>},
  ];
  // the gold value handed back by pure
  const give = S.on('pure', 6) ? S.ease('pure', 22, 6) : 0;
  const chips = [
    {cue: 'lake', t: 'lake new', icon: 'folder'},
    {cue: 'build', t: 'lake build', icon: 'hammer'},
    {cue: 'exe', t: 'lake exe', icon: 'play'},
  ];
  return (<>
    <H color={C.violet}>What you need</H>
    {/* the one-line definitions */}
    {S.on('action') ? <div style={{position: 'absolute', left: 110, top: 262, fontFamily: FONT, fontSize: 36, fontWeight: 600, color: C.text, opacity: S.ease('action', 14), whiteSpace: 'nowrap'}}>
      <span style={{color: C.teal, fontFamily: MONO, fontWeight: 700}}>IO</span> action: a description,{' '}
      <span style={{color: S.on('exec') ? C.gold : C.text, borderBottom: `4px solid ${rgba(C.gold, S.ease('exec', 12))}`}}>executed later</span>
      {S.on('main') ? <span style={{opacity: S.ease('main', 12)}}> · <span style={{fontFamily: MONO, color: C.text, fontWeight: 700}}>main</span>: where a program starts</span> : null}
    </div> : null}
    <LeanCard x={RC.x} y={RC.y} w={W0} s={RC.s} title="do block · for example" lines={RECAP_DO} at="first" d={10} hl={hl} />
    {notes.map((n, i) => S.on(n.at, n.d) ? (
      <div key={i} style={{position: 'absolute', left: RC.x + W0 + 50, top: g.mid(n.y) - 24, opacity: S.ease(n.at, 12, n.d), transform: `translateX(${(1 - S.ease(n.at, 14, n.d)) * 30}px)`,
        fontFamily: MONO, fontSize: 32, fontWeight: 700, color: i === 0 ? C.blue : i === 1 ? C.violet : C.gold, whiteSpace: 'nowrap'}}>{n.node}</div>
    ) : null)}
    {give > 0 ? <div style={{position: 'absolute', left: lerp(g.col(5), RC.x + W0 + 400, give), top: lerp(g.line(3), g.line(3) - 6, give), opacity: Math.min(1, give * 3),
      fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.gold, background: rgba(C.gold, 0.12), border: `2px solid ${rgba(C.gold, 0.7)}`, borderRadius: 10, padding: '2px 14px'}}>"David"</div> : null}
    {give > 0 ? <Illus x={RC.x + W0 + 400} y={g.line(3) + 58} t="a value, for example" o={give} /> : null}
    {/* Lake's three commands */}
    {chips.map((c, i) => S.on(c.cue) ? (() => {
      const p = S.sp(c.cue);
      const x = 110 + i * 420, y = 800;
      return (
        <div key={i} style={{position: 'absolute', left: x, top: y, width: 380, height: 110, opacity: Math.min(1, p * 1.5), transform: `translateY(${(1 - p) * 30}px)`}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: rgba(C.blue, 0.1), border: `2.5px solid ${rgba(C.blue, 0.7)}`}} />
          <svg width={110} height={110} style={{position: 'absolute', left: 6, top: 0}}><Icon k={c.icon} /></svg>
          <div style={{position: 'absolute', left: 118, top: 0, lineHeight: '110px', fontFamily: MONO, fontSize: 36, fontWeight: 700, color: C.blue}}>{c.t}</div>
        </div>
      );
    })() : null)}
    {S.on('build') ? <Svg style={{opacity: S.ease('build', 10)}}><path d="M498,855 L522,855" stroke={C.dim} strokeWidth={3} /><path d="M918,855 L942,855" stroke={C.dim} strokeWidth={3} opacity={S.on('exe') ? 1 : 0} /></Svg> : null}
  </>);
};

/** Small solid icons for the Lake chips: a folder, a hammer, a play mark. */
const Icon: React.FC<{k: string}> = ({k}) => {
  const id = React.useId().replace(/:/g, '');
  if (k === 'folder') return (<g transform="translate(18,26)">
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd88a" /><stop offset="1" stopColor="#d99a3a" /></linearGradient></defs>
    <path d="M0,8 Q0,2 6,2 L26,2 L34,10 L68,10 Q74,10 74,16 L74,56 Q74,62 68,62 L6,62 Q0,62 0,56 Z" fill="#b57b2a" />
    <path d="M0,22 Q0,16 6,16 L68,16 Q74,16 74,22 L74,56 Q74,62 68,62 L6,62 Q0,62 0,56 Z" fill={`url(#${id})`} />
    <rect x={6} y={20} width={62} height={4} rx={2} fill="#fff1cc" opacity={0.6} />
  </g>);
  if (k === 'hammer') return (<g transform="translate(55,55) rotate(-35)">
    <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8a5d37" /><stop offset="0.5" stopColor="#c48c58" /><stop offset="1" stopColor="#6b4527" /></linearGradient></defs>
    <rect x={-6} y={-10} width={12} height={46} rx={5} fill={`url(#${id})`} />
    <path d="M-26,-26 L20,-26 Q28,-26 28,-18 L28,-8 L-26,-8 Q-30,-17 -26,-26 Z" fill="#6b727c" />
    <rect x={-24} y={-25} width={50} height={5} rx={2} fill="#aab2bd" />
    <rect x={-6} y={-8} width={12} height={5} fill="#3f444c" />
  </g>);
  return (<g transform="translate(55,55)">
    <defs><radialGradient id={id} cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#9fd0ff" /><stop offset="1" stopColor="#3f7fd6" /></radialGradient></defs>
    <circle r={34} fill={`url(#${id})`} />
    <circle r={34} fill="none" stroke="#cfe6ff" strokeWidth={2} opacity={0.6} />
    <path d="M-10,-17 L19,0 L-10,17 Z" fill="#f3efe6" />
  </g>);
};
