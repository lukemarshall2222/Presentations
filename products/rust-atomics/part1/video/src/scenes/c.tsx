import React from 'react';
import {C, FONT, MONO, H, T, In, Svg, rgba, useS, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, paintRust, rustGeom} from '../rustkit';
import {R, monoStack} from '../palette';
import {TH, Fx, Illus} from '../series';
import {turbulentDisplace} from '@remotion/effects/turbulent-displace';
import {radialProgressivePixelate} from '@remotion/effects/radial-progressive-pixelate';
import {H_, mix, seg, lerp, lp, Tx, Draw, Hand, Room, Cap, useUid} from '../world';
import * as K from '../code';

const Mn: React.FC<{c?: string; children: React.ReactNode}> = ({c = C.teal, children}) => <span style={{fontFamily: MONO, color: c, fontSize: '0.94em'}}>{children}</span>;
const EyeI: React.FC<{x: number; y: number; s?: number; c: string}> = ({x, y, s = 1, c}) => <g transform={`translate(${x},${y}) scale(${s})`}><path d="M-38,0 Q0,-36 38,0 Q0,36 -38,0 Z" fill="#f7f4ea" /><circle r={14} fill={c} /><circle r={6} fill="#15181f" /></g>;
const Pen: React.FC<{x: number; y: number; rot?: number; s?: number; c?: string}> = ({x, y, rot = -50, s = 1, c = '#2b2f3a'}) => <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}><path d="M0,0 L30,-10 V10 Z" fill="#d9dde3" /><path d="M0,0 L12,-4 V4 Z" fill={H_.ink} /><rect x={30} y={-13} width={130} height={26} rx={10} fill={c} /><rect x={34} y={-11} width={120} height={7} rx={3} fill="#fff" opacity={0.2} /><rect x={86} y={-14} width={10} height={28} fill={H_.brass} /></g>;

// ------------------------------------------------------------------ S0401: a list read while it's rewritten
export const S0401: React.FC = () => {
  const S = useS(); const X = 720, Y = 235, W = 1130, HH = 555, lx = X + 250, ly = Y + 66;
  const t = S.f - S.at('changing'), k = (a: number, b: number) => interpolate(t, [a, b], [0, 1], CL);
  const flour = k(16, 30), three = k(38, 48), lemons = k(74, 92), b1 = k(2, 16), b2 = k(50, 70), storm = Math.min(k(6, 20), 1 - k(84, 104));
  const on = S.on('race'), id = useUid('s41');
  const word = (a: string, b: string, p: number, x: number, y: number) => <><text x={x} y={y} fontFamily={FONT} fontWeight={600} fontSize={62} fill={H_.ink} opacity={1 - p}>{a}</text><text x={x} y={y} fontFamily={FONT} fontWeight={700} fontSize={62} fill="#a8502a" opacity={p}>{b}</text></>;
  const penP = t < 0 ? [lx + 60, ly + 330] : t < 34 ? [lx + lerp(40, 180, flour), ly + 170] : t < 62 ? [lx + lerp(40, 80, three), ly + 260] : [lx + lerp(110, 300, lemons), ly + 260];
  const bx = X + 690, by = Y + 120;
  return (
    <>
      <H>What a data race is</H>
      {[['shared', C.teal, <>many <Mn>&amp;T</Mn></>, 'any number may look'], ['mutable', C.red, <>one <Mn c={C.red}>&amp;mut T</Mn></>, 'one writer, nobody looking']].map(([at, c, t1, t2], i) => (
        <In key={i} at={at as string} x={100} y={250 + i * 210} w={560} h={180} from="left"><div style={{height: '100%', boxSizing: 'border-box', borderRadius: 20, background: rgba(c as string, 0.1), border: `3px solid ${rgba(c as string, 0.65)}`, padding: '26px 34px'}}><T s={54} w={800}>{t1}</T><T s={30} c={C.dim} style={{marginTop: 10}}>{t2}</T></div></In>))}
      <Svg>
        {S.on('shared') ? <g opacity={S.lin('shared', 10, 6)}>{[0, 1, 2].map(i => <EyeI key={i} x={460 + i * 66} y={300} s={0.75} c={[TH.main, TH.A, TH.B][i] === TH.main ? '#8a8272' : [TH.main, TH.A, TH.B][i]} />)}</g> : null}
        {S.on('mutable') ? <g opacity={S.lin('mutable', 10, 6)}><Pen x={500} y={530} rot={-28} s={0.9} c={TH.A} /></g> : null}
        {S.on('together') ? <g opacity={S.lin('together', 10)}><rect x={300} y={421} width={160} height={48} rx={24} fill={C.gold} /><Tx x={380} y={445} s={28} c={C.bg}>never both</Tx></g> : null}
        <Room id="s41" x={X} y={Y} w={W} h={HH} floor={0} lx={0.4} wall="#aebcc0" paper={false} lamp={0.4}>
          <path d={`M${X + 14},${Y + 20} v${HH - 40}`} stroke="#fff" strokeWidth={12} opacity={0.4} strokeLinecap="round" /><rect x={X + W - 60} y={Y + 60} width={22} height={300} rx={11} fill="#7f9299" />
        </Room>
      </Svg>
      <Fx x={lx - 20} y={ly - 20} w={430} h={400} effects={on && storm > 0.01 ? [turbulentDisplace({amount: 46 * storm, size: 62, evolution: t * 7, complexity: 2, pinning: 'none'})] : []}>
        <svg width={430} height={400} viewBox={`${lx - 20} ${ly - 20} 430 400`} style={{position: 'absolute', left: 0, top: 0}}>
          <rect x={lx} y={ly} width={390} height={350} rx={6} fill={H_.paper} /><rect x={lx} y={ly + 60} width={390} height={3} fill="#d98f86" /><Tx x={lx + 195} y={ly + 32} s={34} c="#8a8272">shopping</Tx>
          {word('milk', 'flour', flour, lx + 46, ly + 148)}{word('12', '3', three, lx + 46, ly + 240)}{word('eggs', '', lemons, lx + 132, ly + 240)}{word('', 'lemons', lemons, lx + 98, ly + 240)}
          <path d={`M${lx + 30},${ly + 166} h330 M${lx + 30},${ly + 258} h330`} stroke="#c9bfa8" strokeWidth={3} />
        </svg>
      </Fx>
      <Svg>
        <circle cx={lx + 36} cy={ly + 10} r={15} fill="#d9443e" /><circle cx={lx + 354} cy={ly + 10} r={15} fill="#4f8fd9" />
        {on ? <g opacity={S.lin('race', 12)}><clipPath id={id + 'p'}><rect x={X} y={Y} width={W} height={HH} rx={22} /></clipPath><g clipPath={`url(#${id}p)`}><Hand who="A" x={penP[0] - 26} y={penP[1] + 52} rot={-24} s={1.12} grip len={520} /></g><Pen x={penP[0]} y={penP[1]} rot={118} s={0.9} c={TH.A} />
          <g><rect x={bx} y={by} width={330} height={310} rx={8} fill="#dfe9f7" /><rect x={bx} y={by} width={330} height={44} rx={8} fill={TH.B} /><Tx x={bx + 165} y={by + 22} s={28} c={C.bg}>B's copy</Tx>
            <clipPath id={id + "b1"}><rect x={bx} y={by + 60} width={330 * b1} height={90} /></clipPath><clipPath id={id + "b2"}><rect x={bx} y={by + 150} width={330 * b2} height={110} /></clipPath>
            <text x={bx + 36} y={by + 128} fontFamily={FONT} fontWeight={600} fontSize={56} fill={H_.ink} clipPath={`url(#${id}b1)`}>milk</text><text x={bx + 36} y={by + 214} fontFamily={FONT} fontWeight={600} fontSize={56} fill={H_.ink} clipPath={`url(#${id}b2)`}>3 eggs</text><path d={`M${bx + 26},${by + 144} h278 M${bx + 26},${by + 230} h278`} stroke="#b6c5da" strokeWidth={3} /></g>
          <Pen x={bx + (t < 40 ? 40 + 130 * b1 : 40 + 180 * b2)} y={by + (t < 40 ? 132 : 218)} rot={-38} s={0.8} c={TH.B} /></g> : null}
        {S.on('odd') ? <g opacity={S.lin('odd', 10)}><rect x={bx + 12} y={by + 160} width={236} height={74} rx={14} fill="none" stroke={C.red} strokeWidth={6} /><Tx x={bx + 165} y={by + 274} s={28} c="#b3313b">nobody wrote this</Tx></g> : null}
      </Svg>
      <Illus x={1650} y={150} at="race" />
      <In at="race" x={100} y={825} w={1750}><T s={40} w={800}><span style={{color: C.red}}>data race</span> = one thread writes while another accesses</T></In>
      <In at="odd" d={10} x={100} y={900} w={1750}><T s={40} w={800} c={C.red}>not just an odd result: undefined behaviour</T></In>
    </>
  );
};

// ------------------------------------------------------------------ S0402: the papered-over doorway
export const S0402: React.FC = () => {
  const S = useS(); const X = 100, Y = 235, W = 960, HH = 770, cx0 = X + 110, cy0 = Y + 120, s = 38, lh = 62;
  const L = K.F_REFS.split('\n'), p1 = S.ease('compile', 40), p2 = S.ease('compile', 70, 26), done = S.on('gone'), id = useUid('s42');
  const ly = (i: number) => cy0 + i * lh;
  const patch = (y0: number, y1: number, p: number, k: string) => p > 0 ? <g key={k}><clipPath id={`${id}${k}`}><rect x={X} y={y0} width={W} height={(y1 - y0) * p} /></clipPath><g clipPath={`url(#${id}${k})`}><rect x={X} y={y0} width={W} height={y1 - y0} fill="#31525a" />{damask}</g>{p < 1 ? <><rect x={X} y={y0 + (y1 - y0) * p - 8} width={W} height={34} rx={17} fill={H_.paper} /><rect x={X} y={y0 + (y1 - y0) * p - 8} width={W} height={11} rx={5} fill="#fff" opacity={0.6} /><rect x={X} y={y0 + (y1 - y0) * p + 24} width={W} height={14} fill="#000" opacity={0.25} /></> : null}</g> : null;
  const damask = <g>{Array.from({length: 13 * 10}, (_, i) => { const c = i % 13, r = Math.floor(i / 13); return <path key={i} transform={`translate(${X + 37 + c * 74},${Y + 40 + r * 80 + (c % 2 ? 40 : 0)})`} d="M0,-26 C16,-12 16,12 0,26 C-16,12 -16,-12 0,-26 Z M0,-12 C6,-4 6,4 0,12 C-6,4 -6,-4 0,-12 Z" fill="#4f7c84" fillRule="evenodd" opacity={0.75} />; })}</g>;
  const asmY = 300, g = rustGeom(1150, asmY, 40, 'x');
  return (
    <>
      <H>What the compiler does with your promise</H>
      <Svg>
        <defs><clipPath id={`${id}c`}><rect x={X} y={Y} width={W} height={HH} rx={22} /></clipPath></defs>
        <g clipPath={`url(#${id}c)`}><rect x={X} y={Y} width={W} height={HH} fill="#31525a" />{damask}<rect x={X} y={Y + HH - 70} width={W} height={70} fill={H_.floor} /><rect x={X} y={Y + HH - 92} width={W} height={22} fill={H_.skirt} /></g>
        {/* the doorway the code stands in */}
        <g><rect x={X + 52} y={Y + 70} width={W - 104} height={HH - 140} fill={H_.cream} opacity={done ? 1 : 1} /><rect x={X + 72} y={Y + 90} width={W - 144} height={HH - 160} fill={R.code} /></g>
      </Svg>
      {L.map((l, i) => <div key={i} style={{position: 'absolute', left: cx0, top: ly(i), height: lh, lineHeight: `${lh}px`, fontFamily: monoStack(MONO), fontSize: s, whiteSpace: 'pre', color: R.ident, opacity: S.lin(0, 10, i * 2),
        background: (i === 0 && S.on('shared') && !S.on('change')) || (i === 2 && S.on('change') && !S.on('equal')) || ((i === 1 || i === 3) && S.on('equal') && !S.on('compile')) || (i === 5 && S.on('equal', 40) && !S.on('compile')) ? rgba(i === 5 ? C.red : C.gold, 0.2) : undefined, borderRadius: 8, padding: '0 8px', marginLeft: -8}}>{paintRust(l)}</div>)}
      <Svg>
        <g clipPath={`url(#${id}c)`}>
          {patch(ly(1) - 2, ly(2), p1, 'a')}{patch(ly(3), ly(7) , p2, 'b')}
          {p1 > 0 ? <g opacity={0}>{damask}</g> : null}
        </g>
        {S.on('compile') ? <Draw p={S.ease('compile', 20, 60)} c={C.gold} w={4} d={`M${cx0 + 330},${ly(2) + 31} C${X + W - 60},${ly(2) + 31} ${X + W - 10},${g.lineY(1)} ${1150 - 10},${g.lineY(1)}`} /> : null}
      </Svg>
      <TerminalCard title="ARM64, optimised" cmd="" x={1150} y={asmY} w={700} s={40} at="compile" stagger={10} lines={K.ASM_REFS} />
      <In at="shared" x={1150} y={300} w={700} out="compile"><T s={38} w={700}><Mn c={C.gold}>a</Mn> is shared, <Mn c={C.gold}>b</Mn> is mutable</T><T s={38} w={700} style={{marginTop: 16}}>so they can't be the same integer</T></In>
      <In at="equal" x={1150} y={470} w={700} out="compile"><T s={52} w={800} mono c={C.gold}>before == after</T><T s={34} c={C.dim} style={{marginTop: 8}}>always</T></In>
      <In at="gone" x={1150} y={680} w={700}><T s={44} w={800}>Four instructions.</T><T s={44} w={800} c={C.gold} style={{marginTop: 8}}>No comparison, no call.</T></In>
    </>
  );
};

// ------------------------------------------------------------------ S0403: undefined behaviour travels
export const S0403: React.FC = () => {
  const S = useS(); const X = 100, Y = 245, W = 1010, HH = 520, s = 42;
  const p = S.lin('three', 84, 10), pix = S.on('three', 10), rest = 1 - S.lin('call', 24, 30);
  const g = rustGeom(0, 0, s); const uy = g.lineY(6) / HH;
  // opens on the unsafe line, climbs first, then fills the card
  const cy = lerp(uy, 0.42, seg(p, 0.25, 1)), hh = lerp(0.08, 2.3, p ** 1.9), ww = lerp(0.5, 2.6, Math.sqrt(p));
  const arm = S.on('up');
  return (
    <>
      <H>Undefined behaviour travels</H>
      <Fx x={X} y={Y} w={W} h={HH} effects={pix && rest > 0.02 ? [radialProgressivePixelate({center: [0.42, cy], width: ww, height: hh, startBlockSize: 1 + 25 * Math.min(1, p * 6) * rest, endBlockSize: 1})] : []}>
        <RustCard code={K.UB} x={0} y={0} s={s} w={W} style={{height: HH}} at={0} hl={[{line: 6, at: 'unsafe', color: C.red}, {line: 0, at: 'assume', from: 6, to: 11, out: 'three'}, {line: 1, at: 'assume', from: 4, to: 5, out: 'three'}, {line: 2, at: 'assume', from: 4, to: 5, out: 'three'}, {line: 3, at: 'up', from: 4, to: 17, color: C.red}]} />
      </Fx>
      <Svg>
        {S.on('three') ? <g opacity={S.lin('three', 10)}><path d={`M1160,${Y + 20} V${Y + HH - 30}`} stroke={C.slate} strokeWidth={7} /><path d={`M1142,${Y + HH - 36} h36 l-18,34 z`} fill={C.slate} /><Tx x={1200} y={Y + 60} s={34} a="start" c={C.slate}>time</Tx>
          {(() => { const tip = lerp(Y + HH - 80, Y + 120, p); return <><path d={`M1290,${Y + HH - 70} V${tip}`} stroke={C.red} strokeWidth={9} strokeLinecap="round" /><path d={`M1268,${tip + 6} h44 l-22,-40 z`} fill={C.red} /></>; })()}<Tx x={1330} y={Y + 110} s={34} a="start" c={C.red} o={S.lin('three', 10, 70)}>the damage</Tx><Tx x={1330} y={Y + HH - 70} s={34} a="start" c={C.red}>index = 3</Tx></g> : null}
        {arm && !S.on('three') ? <g opacity={S.lin('up', 10)}><path d={`M1130,${Y + g.lineY(6)} C1200,${Y + g.lineY(6)} 1210,${Y + g.lineY(3)} 1140,${Y + g.lineY(3)}`} stroke={C.gold} strokeWidth={6} fill="none" /><path d={`M1148,${Y + g.lineY(3) - 18} l-26,18 l26,18 z`} fill={C.gold} /></g> : null}
      </Svg>
      <In at="unsafe" x={1240} y={265} w={620} out="reads"><T s={46} w={800}><Mn c={C.violet}>unsafe</Mn> doesn't mean wrong</T></In>
      <In at="must" x={1240} y={345} w={620} out="reads"><T s={36} c={C.dim}>the compiler isn't checking,<br />so you must</T></In>
      <In at="unsound" x={1240} y={480} w={620} out="reads"><T s={46} w={800} c={C.red}>unsound</T><T s={36} c={C.dim}>the rules are broken, and anything can happen</T></In>
      <In at="reads" x={1240} y={265} w={620} out="assume"><T s={44} w={800} lh={1.2}>no check on the index</T></In>
      <In at="assume" x={1240} y={265} w={620} out="three"><T s={44} w={800} lh={1.2}><Mn c={C.gold}>index</Mn> must be<br />0, 1 or 2</T></In>
      <In at="up" x={1240} y={400} w={620} out="three"><T s={40} w={800} c={C.gold} lh={1.25}>so this arm only ever sees a 2</T></In>
      <In at="up" d={10} x={100} y={795} w={1010}><T s={32} c={C.dim} style={{fontStyle: 'italic'}}>what the compiler may do, not what it always does</T></In>
      <In at="call" x={100} y={870} w={1750}><T s={42} w={800} c={C.green}>Before you call an unsafe function, read what it requires of you.</T></In>
    </>
  );
};
void TerminalCard; void lp; void Cap;
