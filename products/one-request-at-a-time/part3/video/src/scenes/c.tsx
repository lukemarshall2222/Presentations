// "Why not while let?": S0201 (the shorter loop, pause); S0202 (the guard lives too long) is in i.tsx.
import React from 'react';
import {C, FONT, H, Svg, useS, rgba, Ring} from '../kit';
import {RustCard, TerminalCard} from '../rustkit';
import {Illus, Lab, Question, useGapDim} from '../motifs';
import {Term, WC, lerp, cl01, smooth, mix} from '../world';
import {WHILE_LET, WHILE_OUT, CMD_SLEEP, CMD_ROOT} from '../code';

// ------------------------------------------------------------------ S0201 A shorter loop (pause)
/** A stopwatch counting to `sec`, at (x, y) (its face's centre). */
const Watch: React.FC<{x: number; y: number; sec: number; stop: number; r?: number}> = ({x, y, sec, stop, r = 46}) => {
  const a = (sec / 5) * 360 * 0.8;
  const P = (deg: number, rr: number) => [Math.sin(deg * Math.PI / 180) * rr, -Math.cos(deg * Math.PI / 180) * rr];
  const [hx, hy] = P(a, r * 0.78);
  const arc = (deg: number) => { if (deg <= 0) return ''; const [ex, ey] = P(deg, r * 0.86); return `M0,${-r * 0.86} A${r * 0.86},${r * 0.86} 0 ${deg > 180 ? 1 : 0} 1 ${ex},${ey}`; };
  return (
    <g transform={`translate(${x},${y})`}>
      <rect x={-9} y={-r - 22} width={18} height={14} rx={3} fill="#9aa2b2" /><rect x={-16} y={-r - 30} width={32} height={10} rx={4} fill="#c3c9d4" />
      <circle cx={4} cy={6} r={r + 7} fill="#000" opacity={0.35} />
      <circle r={r + 7} fill="#c3c9d4" /><circle r={r} fill="#f1ebdf" />
      <path d={arc(a)} stroke={C.gold} strokeWidth={r * 0.2} fill="none" opacity={0.75} />
      {Array.from({length: 10}, (_, i) => { const [x1, y1] = P(i * 36, r * 0.92), [x2, y2] = P(i * 36, r * (i % 2 ? 0.8 : 0.7)); return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#262321" strokeWidth={i % 2 ? 2 : 4} />; })}
      <line x1={0} y1={0} x2={hx} y2={hy} stroke={stop > 0 ? '#9b3b2e' : '#262321'} strokeWidth={5} strokeLinecap="round" /><circle r={6} fill="#262321" />
    </g>
  );
};
export const S0201: React.FC = () => {
  const S = useS();
  const dim = useGapDim(0.14);
  const sec = 5 * smooth(S.lin('five', 40, 2));
  const stop = S.on('five', 42) ? 1 : 0;
  return (<>
    <div style={{opacity: dim}}><H at="here" color={C.violet}>A shorter loop</H></div>
    <RustCard x={100} y={214} s={30} code={WHILE_LET} at="here" border={C.violet}
      hl={[{line: 0, at: 'as', out: 'comp', color: C.violet, from: 0, to: 19}, {line: 3, at: 'as', d: 30, out: 'comp', color: C.green, from: 4, to: 10}]} />
    {S.on('comp') ? <div style={{position: 'absolute', left: 1170, top: 250, opacity: S.ease('comp', 12) * dim, transform: `scale(${0.8 + 0.2 * S.sp('comp')})`, transformOrigin: '0 50%'}}>
      <div style={{fontFamily: FONT, fontSize: 34, fontWeight: 800, color: C.green, background: rgba(C.green, 0.12), border: `2.5px solid ${rgba(C.green, 0.7)}`, borderRadius: 14, padding: '10px 24px'}}>compiles · runs</div>
    </div> : null}
    {/* the usual test: /sleep, then / */}
    <TerminalCard x={100} y={530} s={26} w={620} cmd={CMD_SLEEP} at="sleep" cmdAt={S.at('sleep')} title="curl" lines={[]} rows={1} />
    <TerminalCard x={100} y={680} s={26} w={620} cmd={CMD_ROOT} at="then" cmdAt={S.at('then')} title="curl" lines={[]} rows={1} />
    <Illus x={100} y={826} t="for example" o={S.ease('then', 10, 10)} />
    {S.on('five') ? <Svg><g opacity={S.ease('five', 8)}><Watch x={822} y={752} sec={sec} stop={stop} r={52} /></g></Svg> : null}
    {S.on('five', 6) ? <Lab x={900} y={704} s={72} wt={800} c={C.gold} o={S.ease('five', 10, 6)}>{sec.toFixed(0)} s</Lab> : null}
    {S.on('five', 30) ? <Lab x={902} y={800} s={24} c={C.dim} o={S.ease('five', 12, 30)}>until / gets its page</Lab> : null}
    {/* the server's output, both lines from one worker */}
    {S.on('five', 20) ? <>
      <Term x={1180} y={530} s={26} w={640} title="server" at="five" d={20} rows={2}
        lines={[{t: WHILE_OUT[0], at: 'same', tab: WC[2]}, {t: WHILE_OUT[1], at: 'same', d: 10, tab: WC[2]}]} />
      <Illus x={1180} y={712} t="one run; yours will differ" o={S.ease('same', 10, 14)} />
    </> : null}
    {S.on('same', 18) ? <Lab x={1180} y={760} s={30} c={C.gold} o={S.ease('same', 12, 18)}>the same worker, twice</Lab> : null}
    <Question at="ask" x={640} y={880} w={960}>/sleep, then /. How long does / take?</Question>
    <Ring x={1740} y={850} />
  </>);
};
