// "Listening": a listener on the port, attempts that become streams, and a second copy that cannot bind.
import React from 'react';
import {dotGrid} from '@remotion/effects/dot-grid';
import {C, FONT, H, Svg, useS, rgba, Ring} from '../kit';
import {RustCard, TerminalCard, rustGeom, termGeom} from '../rustkit';
import {Fx, Illus, Lab, Question, useGapDim} from '../motifs';
import {Door} from '../shop';
import {mono, lerp, cl01, smooth, Mark, dk} from '../world';
import {LISTEN, LISTEN_OUT, CURL_RESET, PANIC} from '../code';
import {CURL} from '../world';

const Laptop: React.FC<{x: number; y: number; s?: number; o?: number; lit?: number}> = ({x, y, s = 1, o = 1, lit = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <rect x={-70} y={-96} width={140} height={92} rx={8} fill="#2c323d" stroke="#4a5262" strokeWidth={3} />
    <rect x={-60} y={-86} width={120} height={72} rx={3} fill={lerp(0, 1, lit) > 0 ? '#e9eef7' : '#dfe6f2'} />
    <rect x={-50} y={-76} width={56} height={8} rx={3} fill="#9aa6ba" /><rect x={-50} y={-60} width={90} height={6} rx={3} fill="#b9c3d3" /><rect x={-50} y={-48} width={76} height={6} rx={3} fill="#b9c3d3" />
    <path d="M-90,0 L-76,-8 H76 L90,0 Z" fill="#4a5262" /><rect x={-92} y={0} width={184} height={8} rx={4} fill="#3a404d" />
  </g>
);

// ------------------------------------------------------------------ S0201 A listener on the port
const CS = 26, CX = 70, CY = 236;
const PORTS = [7876, 7877, 7878, 7879, 7880], DS = 0.42, DY = 650, DX0 = 1290, DGAP = 124;
const doorX = (i: number) => DX0 + i * DGAP;
export const S0201: React.FC = () => {
  const S = useS();
  const open = S.ease('binding', 26, 4);
  const pipe = S.ease('one', 20) * (1 - S.ease('closed', 18, 10));
  const pinch = S.ease('closed', 14);
  const P = {x: doorX(2), y0: 905, y1: 560};
  const pulse = (k: string, up: boolean) => { const t = S.lin(k, 26); if (t <= 0 || t >= 1) return null; const y = up ? lerp(P.y0 - 10, P.y1 + 10, smooth(t)) : lerp(P.y1 + 10, P.y0 - 10, smooth(t)); return <circle cx={P.x} cy={y} r={14} fill={up ? C.blue : C.teal} opacity={Math.sin(Math.PI * t)} style={{filter: `drop-shadow(0 0 10px ${up ? C.blue : C.teal})`}} />; };
  const step = S.on('closed') ? 'closed' : S.on('answers') ? 'answers' : S.on('connects') ? 'connects' : '';
  const stepO = S.on('connects') ? 1 - S.ease('closed', 16, 24) : 0;
  const resLine = S.on('unwrap') ? 'unwrap: if it fails, the program stops' : 'bind returns a Result: it can fail';
  return (<>
    <H at="new" color={C.blue}>A listener on the port</H>
    <RustCard code={LISTEN} x={CX} y={CY} s={CS} at="new" type="new" typeDur={70} title="src/main.rs" hl={[
      {line: 3, at: 'bind', from: 19, to: 53, out: 'binding'},
      {line: 3, at: 'at', from: 37, to: 53, color: C.gold, out: 'result'},
      {line: 3, at: 'binding', from: 19, to: 37, color: C.teal, out: 'result'},
      {line: 3, at: 'result', from: 19, to: 54, color: C.violet, out: 'unwrap'},
      {line: 3, at: 'unwrap', from: 54, to: 63, color: C.red, out: 'incoming'},
      {line: 5, at: 'incoming', from: 18, to: 37, color: C.teal, out: 'one'},
      {line: 5, at: 'one', color: C.blue, out: 'whole'},
    ]} />
    {S.on('result') ? <Lab x={CX + 10} y={CY + 560} s={30} c={S.on('unwrap') ? C.red : C.violet} o={S.ease('result', 14) * (1 - S.ease('incoming', 14))}>{resLine}</Lab> : null}
    {/* a wall of numbered doors: this computer's ports */}
    <Svg>
      <g opacity={S.ease('new', 20, 10)}>
        <rect x={1214} y={300} width={642} height={DY - 300} rx={10} fill="#2a2f38" stroke="#3a404d" strokeWidth={3} />
        {Array.from({length: 8}, (_, r) => <path key={r} d={`M1222,${330 + r * 40} H1858`} stroke="#000" strokeOpacity={0.18} strokeWidth={2} />)}
        <rect x={1210} y={DY} width={660} height={12} rx={4} fill="#4a5262" />
        {PORTS.map((p, i) => {
          const me = p === 7878;
          return <g key={p}>
            <Door x={doorX(i)} y={DY} s={DS} open={me ? open : 0} sign={null} light={me ? 1 : 0.6} beyond={me ? lerp(0, 1, open) > 0 ? '#3d3020' : '#0d0e12' : '#0d0e12'} />
            {me && open > 0 ? <path d={`M${doorX(i) - 48},${DY} L${doorX(i) + 48},${DY} L${doorX(i) + 80},${DY + 70} L${doorX(i) - 80},${DY + 70} Z`} fill={C.gold} opacity={0.12 * open} /> : null}
            <rect x={doorX(i) - 44} y={DY - 300} width={88} height={34} rx={6} fill={me ? C.gold : '#3a404d'} />
            <text x={doorX(i)} y={DY - 275} textAnchor="middle" fontFamily={mono} fontSize={24} fontWeight={700} fill={me ? C.bg : C.dim}>{p}</text>
          </g>;
        })}
      </g>
      {/* the client and its pipe to the open door */}
      <Laptop x={P.x} y={985} s={0.8} o={S.ease('one', 16) * (1 - S.ease('closed', 18, 16))} />
      {pipe > 0 ? <g opacity={pipe}>
        <path d={`M${P.x},${P.y0} V${lerp(P.y0, P.y1, cl01(S.ease('one', 20) * 1.1))}`} stroke="#8fb7d4" strokeOpacity={0.55} strokeWidth={lerp(26, 0, pinch)} strokeLinecap="round" />
        <path d={`M${P.x},${P.y0} V${lerp(P.y0, P.y1, cl01(S.ease('one', 20) * 1.1))}`} stroke="#0f1a24" strokeOpacity={0.6} strokeWidth={lerp(16, 0, pinch)} strokeLinecap="round" />
        {pulse('connects', true)}{pulse('answers', false)}
      </g> : null}
    </Svg>
    {S.on('binding') ? <Lab x={doorX(2) - 160} w={320} center y={262} s={26} c={C.teal} o={S.ease('binding', 14, 10)}>listening</Lab> : null}
    {S.on('open') ? <Lab x={1190} y={780} w={300} s={28} c={C.blue} o={S.ease('open', 14) * (1 - S.ease('closed', 18, 10))} style={{textAlign: 'right'}}>a stream: one open connection</Lab> : null}
    {step ? <Lab x={P.x + 110} y={850} s={30} c={step === 'connects' ? C.blue : step === 'answers' ? C.teal : C.dim} o={stepO}>{step === 'connects' ? 'connects' : step === 'answers' ? 'answers' : 'closed'}</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0202 Attempts, not connections
const C2 = 22, C2X = 70, C2Y = 226;
const F = {x: 1120, y: 300, cols: 21, rows: 9, g: 32};
const cell = (i: number, j: number) => ({x: F.x + i * F.g + F.g / 2, y: F.y + j * F.g + F.g / 2});
// the connections already open (other programs'), lit one after another; then ours, and the browser's extras
const LIT: [number, number][] = [[2, 1], [7, 3], [12, 0], [4, 6], [16, 4], [9, 7], [18, 2], [1, 4], [14, 8], [6, 1], [11, 5], [17, 7]];
const OURS: [number, number] = [8, 4];
const EXTRA: [number, number][] = [[13, 3], [3, 8], [19, 6]];
export const S0202: React.FC = () => {
  const S = useS();
  const g2 = rustGeom(C2X, C2Y, C2, 'x');
  const fieldO = S.ease('attempts', 16, -10);
  const litN = (k: number) => S.on('attempts', 6 + k * 5);
  const edge = S.ease('limits', 26);
  const red = S.sp('limits', 22);
  const ours = S.ease('est', 10) * (1 - S.ease('dropped', 14, 4));
  const ex = (k: number, cue: string) => S.ease(cue, 10) * (1 - S.ease(cue, 14, 34));
  const brace = S.on('dropped') ? S.ease('dropped', 10) * (1 - S.ease('several', 12)) : 0;
  const TX2 = 830, TY2 = 700;
  const extraCues = ['icon', 'spare', 'retries'];
  const why = ['← the tab\'s icon', '← a spare connection', '← a retry'];
  return (<>
    <H at="each" color={C.blue}>Attempts, not connections</H>
    <RustCard code={LISTEN} x={C2X} y={C2Y} s={C2} at="each" title="src/main.rs" hl={[
      {line: 6, at: 'each', from: 21, to: 36, color: C.violet, out: 'limits'},
    ]} />
    {/* the operating system's table of open connections */}
    {fieldO > 0 ? <>
      <Lab x={F.x} y={F.y - 50} s={26} c={C.dim} o={fieldO}>the system's open connections</Lab>
      {/* dotGrid centres its grid on the layer, so an odd number of cells each way puts a dot in the middle of every cell */}
      <Fx x={F.x} y={F.y} w={F.cols * F.g} h={F.rows * F.g} style={{opacity: fieldO}} effects={[dotGrid({dotSize: 12, gridSize: F.g, invert: false})]}>
        <div style={{position: 'absolute', inset: 0, background: rgba(C.slate, 0.42)}} />
        {LIT.map(([i, j], k) => litN(k) ? <div key={k} style={{position: 'absolute', left: i * F.g, top: j * F.g, width: F.g, height: F.g, background: C.gold, opacity: S.ease('attempts', 8, 6 + k * 5)}} /> : null)}
        {ours > 0 ? <div style={{position: 'absolute', left: OURS[0] * F.g, top: OURS[1] * F.g, width: F.g, height: F.g, background: C.teal, opacity: ours}} /> : null}
        {EXTRA.map(([i, j], k) => { const v = S.on(extraCues[k]) ? ex(k, extraCues[k]) : 0; return v > 0 ? <div key={k} style={{position: 'absolute', left: i * F.g, top: j * F.g, width: F.g, height: F.g, background: C.teal, opacity: v}} /> : null; })}
      </Fx>
    </> : null}
    <Svg>
      {edge > 0 ? <rect x={F.x - 10} y={F.y - 10} width={F.cols * F.g + 20} height={F.rows * F.g + 20} rx={14} fill="none" stroke={C.text} strokeOpacity={0.8} strokeWidth={3} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - edge} /> : null}
      {S.on('limits', 22) ? <circle cx={lerp(1900, F.x + F.cols * F.g + 32, red)} cy={cell(0, 6).y} r={11} fill={C.red} style={{filter: `drop-shadow(0 0 8px ${C.red})`}} /> : null}
      {/* the newest connection: ours, lit on "connection established", dark once dropped */}
      {S.on('dropped') ? <circle cx={cell(...OURS).x} cy={cell(...OURS).y} r={17} fill="none" stroke={C.teal} strokeWidth={3} opacity={S.ease('dropped', 12, 4)} /> : null}
    </Svg>
    {S.on('limits', 22) ? <Lab x={F.x + F.cols * F.g - 120} y={F.y + F.rows * F.g + 22} s={24} c={C.red} o={S.ease('limits', 14, 30)}>over the limit</Lab> : null}
    {S.on('dropped') ? <Lab x={cell(...OURS).x - 90} y={F.y + F.rows * F.g + 22} s={24} c={C.teal} o={S.ease('dropped', 12, 8)}>ours, dropped</Lab> : null}
    {/* the two terminals */}
    <TerminalCard x={C2X} y={TY2} w={TX2 - C2X - 40} s={22} at="run" cmdAt="run" title="server" rows={5} lines={[
      {t: LISTEN_OUT, at: 'est'},
      {t: LISTEN_OUT, at: 'icon', c: rgba('#e6e2d8', 0.8)}, {t: LISTEN_OUT, at: 'spare', c: rgba('#e6e2d8', 0.8)}, {t: LISTEN_OUT, at: 'retries', c: rgba('#e6e2d8', 0.8)},
    ]}>
      {extraCues.map((k, i) => S.on(k) ? <div key={k} style={{position: 'absolute', left: 32 + 25 * 13.2, top: 46 + 22 + (i + 2) * 33, height: 33, lineHeight: '33px', fontFamily: FONT, fontSize: 22, fontWeight: 600, color: C.dim, opacity: S.ease(k, 12)}}>{why[i]}</div> : null)}
    </TerminalCard>
    {S.on('run', 20) ? <Illus x={C2X} y={TY2 + 266} t="output trimmed" o={S.ease('run', 12, 20)} /> : null}
    {S.on('icon') ? <Illus x={C2X + 250} y={TY2 + 266} t="a browser, for example" o={S.ease('icon', 12)} /> : null}
    <TerminalCard x={TX2} y={TY2} w={1850 - TX2} s={22} at="curl" cmdAt="curl" cmd={CURL('/')} title="curl" rows={2} lines={[{t: CURL_RESET, at: 'reset', c: C.red}]} />
    {brace > 0 ? <Mark x={g2.colX(4) - 8} y={g2.lineTop(9) - 2} w={2 * 13.2 + 16} h={g2.lh + 4} p={brace} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0203 Twice on one port (pause beat)
const TS3 = 23, CW3 = TS3 * 0.6, LH3 = TS3 * 1.5;
const LT = {x: 70, y: 290, w: 500}, RT = {x: 610, y: 290, w: 1250};
const COLS = Math.floor((RT.w - 64) / CW3);
const wrap = (s: string) => s.split('\n').flatMap(l => { const out: string[] = []; for (let i = 0; i < l.length; i += COLS) out.push(l.slice(i, i + COLS)); return out.length ? out : ['']; });
const PANIC_ROWS = wrap(PANIC);
export const S0203: React.FC = () => {
  const S = useS();
  const dim = useGapDim();
  const tg = termGeom(RT.x, RT.y, TS3);
  // where AddrInUse and "code: 48" fall on the wrapped rows
  const find = (needle: string) => { for (let r = 0; r < PANIC_ROWS.length; r++) { const c = PANIC_ROWS[r].indexOf(needle); if (c >= 0) return {r, c}; } return {r: 0, c: 0}; };
  const aiu = find('AddrInUse'), c48 = find('code: 48'), aai = find('Address already in use');
  const ctrl = S.on('ctrlc');
  const blink = ctrl ? 0 : 1;
  return (<>
    <div style={{opacity: dim}}><H at="sup" color={C.blue}>Twice on one port</H></div>
    {/* the server, running */}
    <TerminalCard x={LT.x} y={LT.y} w={LT.w} s={TS3} at="sup" cmdAt="sup" title="server" rows={5} lines={ctrl ? [{t: '^C', at: 'ctrlc'}, {t: '$', at: 'ctrlc', d: 10, c: C.green}] : []}>
      {blink ? <div style={{position: 'absolute', left: 32, top: 46 + 22 + LH3 + 6, width: 13, height: 23, background: rgba(C.text, 0.8)}} /> : null}
    </TerminalCard>
    {S.on('sup', 30) ? <Lab x={LT.x} y={LT.y + 46 + 44 + 5 * LH3 + 14} s={26} c={ctrl ? C.dim : C.green} o={S.ease('sup', 14, 30)}>{ctrl ? 'stopped' : 'running, on 7878'}</Lab> : null}
    {/* the second copy */}
    <TerminalCard x={RT.x} y={RT.y} w={RT.w} s={TS3} at="second" cmdAt="second" title="second copy" rows={5} lines={PANIC_ROWS.map((t, i) => ({t, at: 'stops', d: i * 3}))}>
      {S.on('inuse') ? <Mark x={32 + aai.c * CW3 - 4} y={46 + 22 + (aai.r + 1) * LH3 - 2} w={22 * CW3 + 8} h={LH3 + 4} p={S.ease('inuse', 12)} c={C.gold} /> : null}
      {S.on('stops', 14) ? <Mark x={32 + aiu.c * CW3 - 4} y={46 + 22 + (aiu.r + 1) * LH3 - 2} w={9 * CW3 + 8} h={LH3 + 4} p={S.ease('stops', 12, 14)} c={C.red} /> : null}
    </TerminalCard>
    {S.on('stops', 10) ? <Lab x={RT.x + 32 + find('(8').c * CW3} y={RT.y - 36} s={22} c={C.dim} o={S.ease('stops', 12, 10) * dim}>↓ a thread id: yours will differ</Lab> : null}
    {S.on('stops', 30) ? <Lab x={RT.x + 32 + c48.c * CW3} y={RT.y + 46 + 44 + 5 * LH3 + 14} s={26} c={C.dim} o={S.ease('stops', 14, 30)}>↑ 48: this machine's code for it</Lab> : null}
    {S.on('panic') ? <Lab x={RT.x} y={640} s={30} c={C.red} o={S.ease('panic', 14)}>the unwrap turns the error into a panic</Lab> : null}
    {S.on('only') ? <Lab x={RT.x} y={700} s={30} c={C.text} o={S.ease('only', 14)}>one program per port: stop the old one with Ctrl-C</Lab> : null}
    <Question at="q">What happens to the second one?</Question>
    <Ring x={1680} y={840} />
  </>);
};
