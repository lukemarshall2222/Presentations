// Comparing values (S0501-S0505).
import React from 'react';
import {thermalVision} from '@remotion/effects/thermal-vision';
import {noiseDisplacement} from '@remotion/effects/noise-displacement';
import {C, FONT, MONO, H, Svg, useS, rgba, interpolate, CL, rnd} from '../kit';
import {RustCard, rustGeom, paintRust} from '../rustkit';
import {Lab, Illus, Fx, Tick} from '../motifs';
import {monoStack, R} from '../palette';
import {Hall, CarTopG, Out, W, mix} from '../world';
import {Verdict} from '../verdict';
import * as X from '../code';

// ------------------------------------------------------------------ S0501 assert_eq!
const WheelTop: React.FC<{x: number; y: number; rot: number; t: string; c: string; beam: number; o?: number}> = ({x, y, rot, t, c, beam}) => ( // a front wheel from above; it throws a line of light forward (up)
  <g transform={`translate(${x},${y}) rotate(${rot})`}>
    <path d={`M-26,-150 L26,-150 L${26},${-150 - beam} L${-26},${-150 - beam} Z`} fill={rgba(C.red, 0.10)} />
    <line x1={0} y1={-150} x2={0} y2={-150 - beam} stroke="#ff8a8a" strokeWidth={5} /><line x1={0} y1={-150} x2={0} y2={-150 - beam} stroke="#fff" strokeWidth={1.6} />
    <rect x={-62} y={-140} width={124} height={280} rx={30} fill="#000" opacity={0.45} transform="translate(6,12)" />
    <rect x={-62} y={-140} width={124} height={280} rx={30} fill={W.tyre} stroke="#3a404c" strokeWidth={3} />
    {[-44, -22, 22, 44].map(a => <rect key={a} x={a - 3} y={-132} width={6} height={264} rx={3} fill="#2b303a" />)}
    {Array.from({length: 12}, (_, i) => <path key={i} d={`M-60,${-120 + i * 22} L-46,${-114 + i * 22} M60,${-120 + i * 22} L46,${-114 + i * 22}`} stroke="#2b303a" strokeWidth={5} />)}
    <rect x={-20} y={-158} width={40} height={30} rx={5} fill="#79839a" stroke="#20242c" strokeWidth={2} /><circle cx={0} cy={-156} r={6} fill="#ffb3b3" />
    <rect x={-56} y={-32} width={112} height={64} rx={8} fill="#0e1116" stroke={c} strokeWidth={3} />
    <text x={0} y={11} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={t.length > 2 ? 28 : 42} fill={c}>{t}</text>
  </g>
);
export const S0501: React.FC = () => {
  const S = useS();
  const LX = 1130, RX = 1590, WY = 800, BY = 300, beam = WY - 150 - BY - 64;
  const rot = -13 * (1 - S.ease('eq', 40, 4)), on = S.ease('ask', 24, 12);
  const four = S.on('four') ? S.ease('four', 14, 20) : 0, mac = S.on('mac') ? S.ease('mac', 14) : 0;
  const py = 720, hitL = LX + Math.tan(rot * Math.PI / 180) * (WY - BY - 64);
  return (<>
    <Hall y={1060} lamps={[1360]} line={false} stripe={false} />
    <H>Is this equal to that?</H>
    <Svg>
      {/* the measuring board the lines fall on, and the axle */}
      <rect x={930} y={BY - 8} width={860} height={72} rx={8} fill="#dfe3ea" stroke="#79839a" strokeWidth={4} />
      {Array.from({length: 43}, (_, i) => <line key={i} x1={940 + i * 20} y1={BY + 64} x2={940 + i * 20} y2={BY + 64 - (i % 5 === 0 ? 26 : 14)} stroke="#4c5563" strokeWidth={2} />)}
      <rect x={LX} y={WY - 14} width={RX - LX} height={28} fill={W.steelD} /><rect x={LX} y={WY - 14} width={RX - LX} height={9} fill={W.steel} />
      <rect x={1300} y={WY - 62} width={120} height={170} rx={18} fill="#4a5364" stroke="#79839a" strokeWidth={3} /><circle cx={1360} cy={WY + 24} r={26} fill="#20242c" stroke="#79839a" strokeWidth={4} />
      <circle cx={hitL} cy={BY + 56} r={9} fill={C.red} opacity={on} /><circle cx={RX} cy={BY + 56} r={9} fill={C.red} opacity={on} />
      <WheelTop x={LX} y={WY} rot={rot} t="result" c={C.text} beam={beam * on} />
      <WheelTop x={RX} y={WY} rot={0} t="4" c={C.gold} beam={beam * on} />
    </Svg>
    {[[LX, 'left'], [RX, 'right']].map(([a, t]) => <Lab key={t} x={+a - 100} y={956} w={200} center s={36} mono c={C.dim} o={mac}>{t}</Lab>)}
    {four > 0 ? [LX, RX].map(a => <div key={a} style={{position: 'absolute', left: a - 50, top: BY - 92, width: 100, textAlign: 'center', fontFamily: monoStack(MONO), fontSize: 66, fontWeight: 700, color: C.gold, transform: `scale(${four})`}}>4</div>) : null}
    <RustCard x={100} y={230} s={30} at="ask" d={4} code={X.ADD_TWO} title="src/lib.rs" />
    {S.on('plain') && !S.on('mac', 8) ? <RustCard x={100} y={520} s={38} at="plain" out="mac" code={X.ASSERT_PLAIN} hl={[{line: 0, at: 'plain', d: 30, from: 15, to: 17}]} /> : null}
    {S.on('mac', 6) ? <>
      <RustCard x={100} y={520} s={34} at="mac" d={6} code={X.IT_ADDS_TWO} hl={[{line: 3, at: 'mac', d: 34, from: 4, to: 14, color: C.blue}, {line: 2, at: 'four', from: 17, to: 27}, {line: 3, at: 'four', d: 16, from: 15, to: 24}]} />
      <Verdict x={100 + 28 * 20.4 + 72} y={577} v="ok" at="ok" /></> : null}
  </>);
};

// ------------------------------------------------------------------ S0502 It shows you both
export const S0502: React.FC = () => {
  const S = useS();
  const w0 = S.at('why'), heat = interpolate(S.f, [w0, w0 + 14, w0 + 104, w0 + 120], [0, 1, 1, 0], CL);
  const LW = 1740, LH = 350, LX = 90, LY = 480, CW = 850;
  const warm = S.on('why', 104) ? S.lin('why', 14, 104) : 0;
  const cool = (hex: string, to: string) => heat > 0 ? `color-mix(in srgb, ${to} ${Math.round(heat * 100)}%, ${hex})` : hex;
  const tx = cool(R.termText, '#39414f'), hd = cool(C.dim, '#2c333f');
  const card = (x: number, title: string, L: string[]) => (
    <div style={{position: 'absolute', left: x, top: 10, width: CW, height: LH - 20, borderRadius: 16, background: heat > 0 ? '#10141c' : R.term, border: `2px solid ${cool('#4f5868', '#20242e')}`, boxSizing: 'border-box'}}>
      <div style={{position: 'absolute', left: 28, top: 20, fontFamily: monoStack(MONO), fontSize: 30, whiteSpace: 'pre', color: hd}}>{heat > 0.02 ? title : paintRust(title)}</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 78, height: 2, background: cool('#333a47', '#1b2029')}} />
      {L.map((l, i) => {
        const m = /^(\s*(?:left|right): )(\d)$/.exec(l);
        return <div key={i} style={{position: 'absolute', left: 28, top: 100 + i * 64, fontFamily: monoStack(MONO), fontSize: 38, lineHeight: '58px', whiteSpace: 'pre', color: tx}}>
          {m ? <>{m[1]}<span style={{position: 'relative', display: 'inline-block', color: heat > 0 ? `color-mix(in srgb, #ffffff ${Math.round(heat * 100)}%, ${R.termText})` : warm > 0 ? C.gold : R.termText, fontWeight: 700, transform: `scale(${1 + 0.35 * Math.max(heat, warm)})`}}>
            {heat > 0 ? <span style={{position: 'absolute', left: -40, top: -22, width: 104, height: 104, borderRadius: 52, background: `radial-gradient(circle, rgba(255,255,255,${0.85 * heat}) 0%, rgba(255,255,255,${0.55 * heat}) 35%, rgba(255,255,255,0) 70%)`}} /> : null}
            <span style={{position: 'relative', color: heat > 0.5 ? '#000' : undefined}}>{m[2]}</span></span></> : l}</div>;
      })}
    </div>);
  const layer = <>{card(10, X.ASSERT_PLAIN, X.MSG_PLAIN)}{card(LW - CW - 10, X.ASSERT_EQ, X.MSG_EQ)}</>;
  const inP = S.on('fail') ? S.ease('fail', 18) : 0;
  return (<>
    <H>What a failure tells you</H>
    <RustCard x={100} y={220} s={30} at="brk" code={X.ADD_TWO_BUG} title="src/lib.rs" hl={[{line: 1, at: 'brk', d: 24, from: 4, to: 9, color: C.red}]} />
    {inP > 0 ? <div style={{position: 'absolute', inset: 0, transform: heat > 0 ? undefined : `translateY(${(1 - inP) * 50}px)`, opacity: heat > 0 ? undefined : inP}}>
      {heat > 0 ? <Fx x={LX} y={LY} w={LW} h={LH} effects={[thermalVision({amount: heat})]}>{layer}</Fx>
        : <div style={{position: 'absolute', left: LX, top: LY, width: LW, height: LH}}>{layer}</div>}
    </div> : null}
    {/* the heat camera's frame */}
    {heat > 0 ? <Svg style={{opacity: heat}}>
      {[[LX - 14, LY - 14, 1, 1], [LX + LW + 14, LY - 14, -1, 1], [LX - 14, LY + LH + 14, 1, -1], [LX + LW + 14, LY + LH + 14, -1, -1]].map(([a, b, p, q], i) => <path key={i} d={`M${a},${b + q * 60} L${a},${b} L${a + p * 60},${b}`} fill="none" stroke="#dfe8ff" strokeWidth={6} />)}
      <defs><linearGradient id="hs502" x1="0" y1="0" x2="1" y2="0">{['#020617', '#1238ff', '#00a6ff', '#00c853', '#d6f542', '#ffb000', '#ff2f00', '#ffffff'].map((c, i) => <stop key={i} offset={i / 7} stopColor={c} />)}</linearGradient></defs>
      <rect x={1370} y={408} width={380} height={20} rx={4} fill="url(#hs502)" stroke="#dfe8ff" strokeWidth={2} />
      <text x={1350} y={427} textAnchor="end" fontFamily={FONT} fontSize={26} fontWeight={700} fill="#dfe8ff">cold</text><text x={1770} y={427} fontFamily={FONT} fontSize={26} fontWeight={700} fill="#dfe8ff">hot</text>
    </Svg> : null}
    {S.on('plain') ? <div style={{position: 'absolute', left: 92, top: LY + 2, width: CW + 16, height: LH - 4, border: `4px solid ${C.slate}`, borderRadius: 20, boxSizing: 'border-box', opacity: S.ease('plain', 12) * (1 - S.lin('knows', 10))}} /> : null}
    {S.on('knows') ? <Lab x={128} y={LY + LH + 26} s={38} c={C.text} wt={600} o={S.ease('knows', 14)}>the answer was no</Lab> : null}
    {S.on('dont') ? <Lab x={128} y={LY + LH + 80} s={38} c={C.dim} wt={600} o={S.ease('dont', 14)}>the two values: not kept</Lab> : null}
    {S.on('dont') ? <Lab x={LX + LW - CW + 18} y={LY + LH + 26} s={38} c={C.gold} wt={600} o={S.ease('dont', 14, 8)}>the answer was no, and here's why</Lab> : null}
    <Illus x={1652} y={LY - 46} t="for example" o={(S.on('fail') ? S.lin('fail', 10) : 0) * (1 - heat)} />
  </>);
};

// ------------------------------------------------------------------ S0503 Either way round
/** A car interior from behind the front seats, 760 x 420, centred on x. m: 0 left-hand drive, 1 right-hand drive. */
const Cabin: React.FC<{x: number; y: number; m: number; a: string; b: string}> = ({x, y, m, a, b}) => {
  const L = 200, Rr = 560, dx = mix(L, Rr, m), px = mix(Rr, L, m), sw = Math.sin(m * Math.PI);
  const seat = (cx: number, t: string, c: string, sc: number, dy: number) => (
    <g transform={`translate(${cx},${492 + dy}) scale(${sc})`}>
      <rect x={-26} y={-262} width={10} height={40} fill="#8b93a1" /><rect x={16} y={-262} width={10} height={40} fill="#8b93a1" />
      <rect x={-64} y={-316} width={128} height={70} rx={26} fill="#4b5568" stroke="#20242c" strokeWidth={3} /><rect x={-54} y={-310} width={108} height={14} rx={7} fill="#fff" opacity={0.13} />
      <path d="M-128,0 L-118,-168 C-114,-214 -92,-232 -56,-232 L56,-232 C92,-232 114,-214 118,-168 L128,0 Z" fill="#414a5b" stroke="#20242c" strokeWidth={3} />
      <path d="M-92,0 L-86,-160 C-84,-190 -72,-200 -50,-200 L50,-200 C72,-200 84,-190 86,-160 L92,0 Z" fill="#525d72" />
      <path d="M-92,0 L-86,-160 C-84,-190 -72,-200 -50,-200 L-30,-200 C-54,-190 -62,-180 -64,-156 L-68,0 Z" fill="#fff" opacity={0.07} />
      <rect x={-84} y={-172} width={168} height={72} rx={10} fill="#0e1116" stroke={c} strokeWidth={3} />
      <text x={0} y={-123} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={t.length > 2 ? 38 : 48} fill={c}>{t}</text>
    </g>);
  const first = seat(dx, a, C.text, 1 + 0.08 * sw, 0), second = seat(px, b, C.gold, 1 - 0.12 * sw, 0);
  return (
    <svg style={{position: 'absolute', left: x - 380, top: y, borderRadius: 34, overflow: 'hidden'}} width={760} height={420}>
      <rect width={760} height={420} fill="#232831" />
      {/* through the windscreen: the run-up and the barrier */}
      <path d="M70,40 C200,20 560,20 690,40 L720,214 L40,214 Z" fill="#8ea3bd" /><path d="M46,180 L714,180 L720,214 L40,214 Z" fill="#59636f" /><path d="M330,214 L366,150 L394,150 L430,214 Z" fill="#6d7683" />
      <rect x={320} y={96} width={120} height={58} fill="#9a9da4" stroke="#5c6474" strokeWidth={2} /><g transform="translate(380,125)"><circle r={20} fill="#f6c945" /><path d="M0,0 L0,-20 A20,20 0 0 1 20,0 Z M0,0 L0,20 A20,20 0 0 1 -20,0 Z" fill={W.ink} /></g>
      <path d="M70,40 C200,20 560,20 690,40 L694,62 C560,44 200,44 66,62 Z" fill="#000" opacity={0.18} />
      <path d="M0,0 L760,0 L760,420 L736,420 L706,40 C560,16 200,16 54,40 L24,420 L0,420 Z" fill="#171b22" />
      <rect x={322} y={24} width={116} height={34} rx={14} fill="#0e1116" stroke="#4b5568" strokeWidth={3} /><rect x={330} y={30} width={100} height={22} rx={9} fill="#7489a3" />
      {/* dash, dials in front of the driver, and the wheel */}
      <path d="M28,206 C200,190 560,190 732,206 L740,300 L20,300 Z" fill="#2d343f" /><path d="M28,206 C200,190 560,190 732,206 L733,216 C560,200 200,200 27,216 Z" fill="#fff" opacity={0.12} />
      <path d={`M${dx - 116},212 C${dx - 96},160 ${dx + 96},160 ${dx + 116},212 Z`} fill="#1a1f27" /><rect x={330} y={222} width={100} height={54} rx={8} fill="#14181f" stroke="#4b5568" strokeWidth={2} />
      <g transform={`translate(${dx},186)`}><circle r={92} fill="none" stroke="#0c0e12" strokeWidth={20} /><circle r={94} fill="none" stroke="#6d7890" strokeWidth={5} /><path d="M-86,0 L86,0 M0,0 L0,86" stroke="#0c0e12" strokeWidth={15} /><circle r={23} fill="#1a1f27" stroke="#5a6375" strokeWidth={3} /></g>
      {second}{first}
    </svg>);
};
export const S0503: React.FC = () => {
  const S = useS();
  const CY = 300, m = S.ease('swap', 30), half = S.on('same') ? S.ease('same', 28) : 0;
  const cx = mix(960, 1400, half), lx = 496;
  const unit = (x: number, mm: number, o: number, k: string, swapped: boolean) => (
    <div style={{position: 'absolute', inset: 0, opacity: o}} key={k}>
      <div style={{position: 'absolute', left: x - 300, top: 226, width: 600, textAlign: 'center', fontFamily: monoStack(MONO), fontSize: 38, fontWeight: 700, whiteSpace: 'pre', color: R.ident}}>{paintRust(swapped ? X.ASSERT_EQ_SWAP : X.ASSERT_EQ)}</div>
      <Cabin x={x} y={CY} m={mm} a="result" b="4" />
      {['left', 'right'].map((t, i) => <React.Fragment key={t}>
        {k === 'main' && S.on('some') && !S.on('lr', 8) ? <Lab x={x - 180 + i * 360 - 120} y={CY + 430} w={240} center s={32} mono c={C.slate} o={S.ease('some', 14, 40 + i * 24) * (1 - S.lin('lr', 8))}>{i ? 'actual' : 'expected'}</Lab> : null}
        {k !== 'main' || S.on('lr') ? <Lab x={x - 180 + i * 360 - 120} y={CY + 430} w={240} center s={34} mono c={C.blue} o={k === 'main' ? S.ease('lr', 12, 8 + i * 14) : 1}>{t}</Lab> : null}
      </React.Fragment>)}
      {k !== 'main' || S.on('lr') ? <Out x={x - 300} y={CY + 496} w={600} s={28} lines={swapped ? X.MSG_SWAP : X.MSG_EQ} o={k === 'main' ? S.ease('lr', 14, 26) : 1}
        hot={(i, l) => i ? <>{l.slice(0, 8)}<span style={{color: C.gold, fontWeight: 700}}>{l.slice(8)}</span></> : l} /> : null}
    </div>);
  return (<>
    <H>Either way round</H>
    {S.on('some') && !S.on('lr', 8) ? <Lab x={360} y={CY + 500} w={1200} center s={32} o={(S.on('mix') ? S.ease('mix', 14) : 0) * (1 - S.lin('lr', 8))}>some languages: swap them, and the message is wrong</Lab> : null}
    {half > 0 ? unit(lx, 0, half, 'first', false) : null}
    {unit(cx, m, 1, 'main', m > 0.5)}
    {S.on('same', 24) ? <><Verdict x={lx + 300} y={CY + 566} v="FAILED" at="same" d={26} s={0.82} /><Verdict x={cx + 300} y={CY + 566} v="FAILED" at="same" d={32} s={0.82} /></> : null}
  </>);
};

// ------------------------------------------------------------------ S0504 assert_ne!
export const S0504: React.FC = () => {
  const S = useS();
  const CX = 1400, CY = 590, RO = 392, FS = 800;
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  const rest = [[-250, -170, 24], [40, -285, -38], [260, -120, 70], [-295, 60, -62], [-120, 262, 14], [20, 20, 128], [105, 306, -20]];
  const SQ = [238, 148], step = 16, t0 = S.at('day', 4);
  const busy = interpolate(S.f, [t0, t0 + 10, t0 + 7 * step, t0 + 7 * step + 12], [0, 1, 1, 0], CL);
  const pad0 = S.ease('ne', 24, 6), sq = S.on('must') ? S.ease('must', 16) : 0, red = S.on('not') ? S.ease('not', 12) : 0;
  const cur = Math.max(0, Math.min(6, Math.floor((S.f - t0) / step)));
  // a car enters from the bottom-left of the pad and slides along its own curve to where it stops
  const path = (i: number) => { const [x, y] = rest[i], sx = -330, sy = 330, k = (rnd('k' + i) - 0.5) * 420, mx = (sx + x) / 2 + k, my = (sy + y) / 2 + k * 0.7 - 60; return {sx, sy, mx, my, x, y}; };
  const at = (i: number, p: number) => { const q = path(i), u = 1 - p; return [u * u * q.sx + 2 * u * p * q.mx + p * p * q.x, u * u * q.sy + 2 * u * p * q.my + p * p * q.y]; };
  const pad = (
    <svg width={FS} height={FS} viewBox={`${-FS / 2} ${-FS / 2} ${FS} ${FS}`} style={{position: 'absolute', left: 0, top: 0}}>
      <defs><radialGradient id="sp504" cx="0.42" cy="0.36" r="0.75"><stop offset="0" stopColor="#46536a" /><stop offset="0.6" stopColor="#2c3442" /><stop offset="1" stopColor="#20262f" /></radialGradient></defs>
      <circle r={RO} fill={W.hazard} opacity={0.9} /><circle r={RO - 9} fill="#15181e" /><circle r={RO - 15} fill="url(#sp504)" />
      {[0, 1, 2, 3, 4].map(i => <ellipse key={i} cx={-210 + i * 105} cy={-230 + ((i * 137) % 420)} rx={84 - i * 7} ry={20} fill="#9fb6d6" opacity={0.07} transform={`rotate(${-24 + i * 9})`} />)}
      <circle r={190} fill="none" stroke="#fff" strokeOpacity={0.12} strokeWidth={4} strokeDasharray="18 16" />
      {sq > 0 ? <g transform={`translate(${SQ[0]},${SQ[1]}) scale(${sq})`}><rect x={-62} y={-62} width={124} height={124} fill={rgba(C.gold, 0.14)} stroke={C.gold} strokeWidth={5} strokeDasharray={red > 0 ? undefined : '16 10'} /><text y={10} textAnchor="middle" fontFamily={MONO} fontSize={32} fontWeight={700} fill={C.gold}>input</text></g> : null}
      {days.map((d, i) => {
        const f0 = t0 + i * step; if (S.f < f0) return null;
        const p = interpolate(S.f, [f0, f0 + step + 8], [0, 1], {...CL, easing: e => 1 - Math.pow(1 - e, 2.4)}), [x, y] = at(i, p), q = path(i);
        const pts = Array.from({length: 22}, (_, k) => at(i, p * k / 21)), off = (n: number) => pts.map(([a, b], k) => `${k ? 'L' : 'M'}${a + n},${b - n * 0.4}`).join(' ');
        const rot = mix(-46, rest[i][2], p) + (1 - p) * 160 * (rnd('r' + i) - 0.5);
        return <g key={i}><path d={off(-9)} fill="none" stroke="#0b0d11" strokeWidth={6} opacity={0.5} /><path d={off(9)} fill="none" stroke="#0b0d11" strokeWidth={6} opacity={0.5} />
          {red > 0 ? <circle cx={x} cy={y} r={62} fill={rgba(C.green, 0.12 * red)} stroke={C.green} strokeWidth={5} opacity={red} /> : null}
          <CarTopG x={x} y={y} rot={rot} s={0.52} /><circle cx={x} cy={y} r={17} fill={W.ink} /><text x={x} y={y + 9} textAnchor="middle" fontFamily={MONO} fontSize={25} fontWeight={700} fill="#fff">{d}</text></g>;
      })}
    </svg>);
  const pos = at(cur, interpolate(S.f, [t0 + cur * step, t0 + cur * step + step + 8], [0, 1], CL));
  return (<>
    <Hall y={1120} lamps={[1400]} line={false} stripe={false} />
    <H><span style={{fontFamily: monoStack(MONO), color: C.blue}}>assert_ne!</span>: anything but this</H>
    <div style={{position: 'absolute', inset: 0, opacity: busy > 0 ? undefined : Math.min(1, pad0 * 1.4)}}>
      {busy > 0 ? <Fx x={CX - FS / 2} y={CY - FS / 2} w={FS} h={FS} effects={[noiseDisplacement({center: [(pos[0] + FS / 2) / FS, (pos[1] + FS / 2) / FS], radius: 0.34, strength: 46 * busy, seed: 3 + cur, grainSize: 46, passes: 4, feather: 0.7})]}>{pad}</Fx>
        : <div style={{position: 'absolute', left: CX - FS / 2, top: CY - FS / 2, width: FS, height: FS}}>{pad}</div>}
    </div>
    {red > 0 ? <Svg><circle cx={CX + SQ[0]} cy={CY + SQ[1]} r={104 - 8 * Math.sin(red * Math.PI)} fill="none" stroke={C.red} strokeWidth={9} strokeDasharray={654} strokeDashoffset={654 * (1 - red)} /></Svg> : null}
    <RustCard x={100} y={246} s={42} at="ne" code={X.ASSERT_NE} hl={[{line: 0, at: 'not', from: 19, to: 24, color: C.red}]} />
    <Illus x={104} y={366} t="for example" o={S.ease('ne', 12, 8)} />
    {S.on('when') ? <Lab x={100} y={470} s={38} c={C.dim} wt={600} o={S.ease('when', 14)}>what it will be: <span style={{color: C.text, fontWeight: 800}}>don't know</span></Lab> : null}
    {S.on('must') ? <Lab x={100} y={530} s={38} c={C.dim} wt={600} o={S.ease('must', 14)}>what it mustn't be: <span style={{color: C.gold, fontWeight: 800}}>the input</span></Lab> : null}
    {S.on('say') ? <Lab x={100} y={640} s={36} c={C.text} wt={600} w={780} o={S.ease('say', 14)}>A function that always changes its input,<br />and how it does depends on the day:</Lab> : null}
    {S.on('day') ? <div style={{position: 'absolute', left: 100, top: 752, display: 'flex', gap: 14}}>{days.map((d, i) => { const n = S.on('day', 4 + i * step) ? S.lin('day', 6, 4 + i * step) : 0; return <div key={i} style={{width: 66, height: 66, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: monoStack(MONO), fontSize: 34, fontWeight: 700, color: n > 0.5 ? W.ink : C.dim, background: n > 0.5 ? C.text : rgba(C.slate, 0.12), border: `2px solid ${rgba(C.slate, 0.5)}`, boxSizing: 'border-box'}}>{d}</div>; })}</div> : null}
    {S.on('not') ? <Lab x={100} y={866} s={40} c={C.green} o={S.ease('not', 14, 14)}>seven outputs, none of them the input</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0505 Your own types
const Gauge: React.FC<{x: number; y: number; p: number; t: string}> = ({x, y, p, t}) => ( // a foil strain gauge, pressed on from above
  <g transform={`translate(${x},${y - (1 - p) * 120}) scale(${1 + (1 - p) * 0.25})`} opacity={Math.min(1, p * 3)}>
    <rect x={-124} y={-52} width={248} height={104} rx={12} fill="#e9a94c" stroke="#7a4d12" strokeWidth={3} /><rect x={-118} y={-46} width={236} height={14} rx={7} fill="#fff" opacity={0.25} />
    <path d={`M-104,26 ${Array.from({length: 13}, (_, i) => `L${-104 + i * 16},${i % 2 ? 40 : 12} L${-88 + i * 16},${i % 2 ? 40 : 12}`).join(' ')}`} fill="none" stroke="#6b3f0c" strokeWidth={4} />
    <text y={-4} textAnchor="middle" fontFamily={MONO} fontSize={32} fontWeight={700} fill="#2a1a04">{t}</text>
  </g>
);
export const S0505: React.FC = () => {
  const S = useS();
  const PX = 1330, PY = 690, p1 = S.on('cmp') ? S.ease('cmp', 18) : 0, p2 = S.on('dbg') ? S.ease('dbg', 18) : 0;
  const cl1 = S.on('cmp', 14) ? S.ease('cmp', 16, 14) : 0, cl2 = S.on('dbg', 14) ? S.ease('dbg', 16, 14) : 0;
  const gx = 100, gy = 560, gs = 32, g = rustGeom(gx, gy, gs, 't');
  const done = S.on('dbg', 18);
  const tab = 1 - (S.on('err') ? S.lin('err', 8) : 0);
  const rows = [['numbers', '4', 1, 'num', 0], ['strings', '"Carol"', 1, 'num', 22], ['your struct', 'Point', 0, 'own', 0]] as const;
  const errLine = (t: string, k: string, d: number, y: number, clr: number) => S.on(k, d) && clr < 1 ? (
    <div style={{position: 'absolute', left: 420, top: y - (1 - S.sp(k, d)) * 60 - clr * 60, opacity: (1 - clr) * S.lin(k, 6, d)}}>
      {[260, 1070].map(a => <div key={a} style={{position: 'absolute', left: a, top: k === 'err' && d > 8 ? -34 : -300, width: 5, height: k === 'err' && d > 8 ? 34 : 300, background: 'repeating-linear-gradient(180deg,#79839a 0 10px,#3a404c 10px 14px)'}} />)}
      <div style={{position: 'relative', width: 1320, height: 72, boxSizing: 'border-box', background: R.term, border: `2px solid ${rgba(C.red, 0.5)}`, borderLeft: `7px solid ${C.red}`, borderRadius: 12, display: 'flex', alignItems: 'center', paddingLeft: 26, fontFamily: monoStack(MONO), fontSize: 28, whiteSpace: 'pre', color: C.text, boxShadow: '0 12px 26px rgba(0,0,0,0.5)'}}><span style={{color: C.red, fontWeight: 700}}>{t.slice(0, 12)}</span>{t.slice(12)}</div>
    </div>) : null;
  const own = S.on('own') ? S.ease('own', 22) : 0;
  return (<>
    <Hall y={880} line={false} stripe={false} />
    {errLine(X.E0369, 'err', 4, 226, cl1)}{errLine(X.E0277, 'err', 14, 330, cl2)}
    <H>{S.on('err') ? <span style={{opacity: 1 - 0}}>Your own types</span> : 'Your own types'}</H>
    {tab > 0 ? <div style={{position: 'absolute', left: 560, top: 226, opacity: tab}}>
      {['compare', 'print'].map((t, i) => <Lab key={t} x={620 + i * 260} y={0} w={200} center s={32} o={S.ease('need', 14, 20 + i * 24)}>{t}</Lab>)}
      {rows.map(([a, b, ok, k, d], i) => S.on(k, d) ? <React.Fragment key={a}>
        <Lab x={0} y={62 + i * 70} s={36} c={C.text} wt={600} o={S.ease(k, 12, d)}>{a}</Lab><Lab x={270} y={64 + i * 70} s={34} mono c={i === 2 ? C.teal : C.gold} o={S.ease(k, 12, d)}>{b}</Lab>
        <Tick x={698} y={58 + i * 70} at={k} d={d + 8} s={50} cross={!ok} /><Tick x={958} y={58 + i * 70} at={k} d={d + 14} s={50} cross={!ok} /></React.Fragment> : null)}
    </div> : null}
    {/* the bench and the bare part */}
    <div style={{position: 'absolute', left: 860, top: 838, width: 1000, height: 30, background: 'linear-gradient(180deg,#a4acbb,#667083)', borderRadius: 4, boxShadow: '0 14px 26px rgba(0,0,0,0.5)'}} />
    {[940, 1750].map(a => <div key={a} style={{position: 'absolute', left: a, top: 868, width: 34, height: 130, background: 'linear-gradient(90deg,#596273,#39414f)'}} />)}
    <Svg><defs><linearGradient id="pt505" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#cfd5df" /><stop offset="0.5" stopColor="#939caa" /><stop offset="1" stopColor="#656e7d" /></linearGradient></defs>
      <g opacity={own} transform={`translate(0,${(1 - own) * -160})`}>
        <ellipse cx={PX} cy={839} rx={360} ry={7} fill="#000" opacity={0.4} />
        <path d={`M${PX - 340},${PY - 70} L${PX - 290},${PY - 120} L${PX + 290},${PY - 120} L${PX + 340},${PY - 70} L${PX + 340},838 L${PX - 340},838 Z`} fill="url(#pt505)" stroke="#2b303a" strokeWidth={4} />
        <path d={`M${PX - 336},${PY - 70} L${PX - 288},${PY - 116} L${PX + 288},${PY - 116} L${PX + 336},${PY - 70}`} fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={4} />
        {[-1, 1].map(k => <g key={k}><circle cx={PX + k * 290} cy={PY + 100} r={20} fill="#20242c" /><circle cx={PX + k * 290} cy={PY + 103} r={20} fill="none" stroke="#e8ecf2" strokeWidth={3} opacity={0.4} /></g>)}
        <text x={PX} y={PY + 122} textAnchor="middle" fontFamily={MONO} fontSize={52} fontWeight={700} fill="#2b303a">Point</text><text x={PX} y={PY + 124} textAnchor="middle" fontFamily={MONO} fontSize={52} fontWeight={700} fill="#fff" opacity={0.18}>Point</text>
      </g>
      {p1 > 0 ? <Gauge x={PX - 150} y={PY - 20} p={p1} t="PartialEq" /> : null}{p2 > 0 ? <Gauge x={PX + 150} y={PY - 20} p={p2} t="Debug" /> : null}
    </Svg>
    {S.on('own') ? <><RustCard x={gx} y={gy} s={gs} w={640} at="own" code={'\n ' + '\n' + X.POINT_BARE} title="src/lib.rs" hl={[{line: 0, at: 'derive', color: C.orange}]} />
      {S.on('cmp', 10) ? <div style={{position: 'absolute', left: g.colX(0), top: g.lineTop(0), height: g.lh, lineHeight: `${g.lh}px`, fontFamily: monoStack(MONO), fontSize: gs, whiteSpace: 'pre', color: R.attr, opacity: S.lin('cmp', 8, 10)}}>{done ? X.POINT.split('\n')[0] : '#[derive(PartialEq'}</div> : null}
      <Illus x={gx + 4} y={gy + 46 + 44 + 5 * gs * 1.5 + 14} t="for example" o={S.ease('own', 12)} /></> : null}
    {S.on('run') ? <><Out x={560} y={226} w={1020} s={36} lines={X.POINT_MSG} o={S.ease('run', 14)} hot={(i, l) => i ? <>{l.slice(0, 8)}{paintRust(l.slice(8))}</> : l} />
      <Verdict x={1580} y={290} v="FAILED" at="run" d={12} /></> : null}
  </>);
};
