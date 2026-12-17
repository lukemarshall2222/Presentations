// Scenes for section 4: Outside types and traits
import React from 'react';
import {speckle} from '@remotion/effects/speckle';
import {C, M, In, H, Svg, Arrow, rgba, useS} from '../kit';
import {CodeCard, Padlock} from '../verus';
import {Fx, Illus} from '../fx';
import {CornerMap, TBox, Typed, RLine, LockBadge, Lbl, Band, lerp, clamp01, lineY, colX, cardH, txt, mono, GREY} from '../motifs';

// ---------------------------------------------------------------- F11 A visitor badge for a type
/** S4-1: Point as a foreign vessel held at the harbour mouth; a courtesy flag (ExPoint) lets it in; with
    external_body its open hatches grain over (speckle) and p.x is an error. */
export const F11: React.FC = () => {
  const S = useS();
  const WX = 600, Y0 = 250, Y1 = 640, M0 = 400, M1 = 540; // the harbour wall and its mouth
  const lightRed = S.on('9.6s') && !S.on('22.9s');
  const lightGreen = S.on('22.9s');
  const enter = S.ease('22.9s', 40);
  const vx = lerp(150, 650, enter), vy = lerp(420, 430, enter);
  const flag = S.ease('14.4s', 24);
  const flagGrey = S.on('20.6s');
  const open = S.ease('22.9s', 16, 30);
  const spOn = S.on('29.4s') && !S.on('29.4s', 75);
  const spP = S.lin('29.4s', 60);
  const opaque = S.on('29.4s', 75);
  const bob = Math.sin(S.f / 18) * 3 * (1 - enter) * 0;
  const hatch = (i: number) => (
    <div key={i} style={{position: 'absolute', left: 50 + i * 120, top: 6, width: 104, height: 46, borderRadius: 6, background: open > 0.5 ? '#0f1a12' : '#4a3a2a', border: `2px solid ${open > 0.5 ? C.green : '#7a6040'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...mono(22, open > 0.5 ? C.text : '#d8c7a8', 700)}}>{i ? 'y: u32' : 'x: u32'}</div>
  );
  return (
    <>
      <H color={M.tr}>A visitor badge for a type</H>
      <CornerMap stage={4} addAt="22.9s" />
      {/* the harbour */}
      <Svg>
        <rect x={100} y={Y0} width={WX - 100} height={Y1 - Y0} rx={18} fill="#132033" />
        <rect x={WX} y={Y0} width={1000 - WX} height={Y1 - Y0} rx={18} fill={rgba(C.green, 0.08)} />
        <rect x={880} y={Y0} width={120} height={Y1 - Y0} fill={GREY} />
        {[0, 1, 2, 3, 4, 5].map(i => <path key={i} d={`M${130 + i * 70},${300 + (i % 3) * 110} q12,-8 24,0 t24,0`} fill="none" stroke={rgba(C.blue, 0.25)} strokeWidth={2} />)}
        <line x1={WX} y1={Y0} x2={WX} y2={M0} stroke={C.green} strokeWidth={14} strokeLinecap="round" />
        <line x1={WX} y1={M1} x2={WX} y2={Y1} stroke={C.green} strokeWidth={14} strokeLinecap="round" />
        {/* the pier-head light */}
        <rect x={WX - 10} y={M0 - 44} width={20} height={36} rx={3} fill="#cfd5e0" />
        <circle cx={WX} cy={M0 - 52} r={13} fill={lightGreen ? C.green : lightRed ? C.red : '#555b66'} />
        {lightRed || lightGreen ? <circle cx={WX} cy={M0 - 52} r={26} fill={lightGreen ? rgba(C.green, 0.25) : rgba(C.red, 0.25)} /> : null}
      </Svg>
      <Lbl x={120} y={262} s={24} c="#8fb3e8">outside verus!: open sea</Lbl>
      <Lbl x={892} y={262} s={24} c={C.dim}>quay</Lbl>
      <div style={{position: 'absolute', left: 892, top: 300, padding: '6px 12px', borderRadius: 8, background: C.panel, border: `2px solid ${C.blue}`, ...mono(24, C.blue, 700)}}>get_x</div>
      {/* the vessel */}
      <div style={{position: 'absolute', left: vx, top: vy + bob, width: 330, height: 150}}>
        <svg width={330} height={150} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <path d="M10,60 H320 L290,120 H40 Z" fill="#39414f" stroke="#8a93a5" strokeWidth={3} />
          <path d="M22,100 H306" stroke={C.red} strokeWidth={5} />
          <line x1={40} y1={60} x2={40} y2={flag > 0 ? -90 : -60} stroke="#cfd5e0" strokeWidth={4} />
          {flag > 0 ? (
            <g transform={`translate(42 ${lerp(30, -88, flag)})`}>
              <path d="M0,0 H120 L108,16 L120,32 H0 Z" fill={flagGrey ? '#4a4f5a' : M.tr} />
              <text x={8} y={24} fill={flagGrey ? '#9aa1ad' : C.bg} fontFamily="JetBrains Mono" fontSize={22} fontWeight={700}>ExPoint</text>
            </g>
          ) : null}
        </svg>
        <div style={{position: 'absolute', left: 0, top: 0, width: 330, height: 60}}>
          {[0, 1].map(i => open > 0 ? <div key={'l' + i} style={{position: 'absolute', left: 50 + i * 120 + 70 * open, top: 6 - 26 * open, width: 104, height: 12, borderRadius: 4, background: '#7a6040', opacity: 1 - open}} /> : null)}
        </div>
        <div style={{position: 'absolute', left: 0, top: 0, width: 330, height: 60}}>{[0, 1].map(hatch)}</div>
        {S.on('29.4s') ? (
          <Fx x={0} y={0} w={330} h={60} effects={spOn ? [speckle({density: 1, size: lerp(9, 4, spP), randomness: 0.6})] : []}>
            {[0, 1].map(i => <div key={i} style={{position: 'absolute', left: 48 + i * 120, top: 4, width: 108, height: 50, borderRadius: 6, opacity: Math.min(1, spP * 1.15), background: 'repeating-linear-gradient(45deg, #5a6170 0 3px, #474d5a 3px 6px)', border: '2px solid #8a93a5', boxSizing: 'border-box'}} />)}
          </Fx>
        ) : null}
        <Lbl x={110} y={126} s={26} c={C.text} m w={700}>Point</Lbl>
      </div>
      {opaque ? <In at="29.4s" d={75} x={vx + 70} y={vy + 170} w={200} from="fade"><span style={txt(24, 700, C.dim)}>fields hidden</span></In> : null}
      <Illus x={100} y={Y1 + 10} t="illustration" />
      {/* the code */}
      <CodeCard x={1050} y={250} w={770} s={22} lines={['pub struct Point { pub x: u32, pub y: u32 }']} title="outside verus!" />
      <CodeCard x={1050} y={370} w={770} s={24} gut lines={[{t: 'fn get_x(p: &Point) -> (r: u32)', m: 'e'}, {t: '    ensures r == p.x,', m: 's'}, {t: '{', m: 'e'}, {t: '    p.x', m: 'e'}, {t: '}', m: 'e'}]}
        marks={[{at: '33.0s', line: 2, a: 17, b: 20}, {at: '33.0s', line: 4, a: 4, b: 7}]} />
      <TBox x={100} y={690} w={1460} h={214} at="s1" out="s2">
        <Typed x={18} y={12} t="error: cannot use type `Point` which is ignored because it is either declared outside the" at="9.6s" s={22} c={C.red} w={700} />
        <Typed x={18} y={44} t="       verus! macro or it is marked as `external`" at="9.6s" d={6} s={22} c={C.red} w={700} />
        <Typed x={18} y={76} t="  = help: …" at="9.6s" d={10} s={22} c={C.dim} />
        <Typed x={18} y={108} t="       #[verifier::external_type_specification] pub struct ExPoint(crate::Point);" at="9.6s" d={14} s={22} c={C.gold} />
      </TBox>
      <CodeCard x={100} y={690} w={760} s={24} at="s2" border={M.tr} lines={[{t: '#[verifier::external_type_specification]'}, {t: '#[verifier::external_body]', at: 's3', c: M.tr}, {t: 'pub struct ExPoint(Point);'}]}
        marks={[{at: '20.6s', line: 3, a: 11, b: 18, c: C.dim, out: 's3'}]} />
      <LockBadge x={100 + 760 - 54} y={700} s={36} at="s2" />
      <TBox x={900} y={690} w={660} h={112} at="24.6s" out="s3">
        <Typed x={18} y={10} t="verus point.rs" at="24.6s" cmd s={22} rate={0.5} />
        <RLine x={18} y={42} v={2} e={0} at="25.8s" s={22} />
      </TBox>
      <TBox x={900} y={690} w={660} h={144} at="33.0s">
        <Typed x={18} y={10} t="error: disallowed: field expression for an" at="33.0s" s={22} c={C.red} w={700} />
        <Typed x={18} y={42} t="       opaque datatype" at="33.0s" d={4} s={22} c={C.red} w={700} />
        <Typed x={18} y={74} t="12 |     ensures r == p.x," at="33.0s" d={8} s={22} />
      </TBox>
      <Band at="35.6s" c={M.tr} y={890} s={30}>Verus assumes no type’s destructor can panic; with an outside type, that’s on you.</Band>
    </>
  );
};

// ---------------------------------------------------------------- F12 A contract for an outside trait
const EX = ['#[verifier::external_trait_specification]', 'pub trait ExShape {', '    type ExternalTraitSpecificationFor: Shape;', '', '    fn sides(&self) -> (n: u32)', '        ensures n >= 3;', '}'];
/** A plug: an impl, with an orange "?" on its tip. */
const Plug: React.FC<{x: number; y: number; t: string; q?: number; o?: number}> = ({x, y, t, q = 0, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 360, height: 58, borderRadius: 10, background: '#2b2f37', border: '2px solid #6b7180', display: 'flex', alignItems: 'center', paddingLeft: 14, boxSizing: 'border-box', ...mono(22, C.text, 600)}}>{t}</div>
    <div style={{position: 'absolute', left: 360, top: 12, width: 40, height: 34, borderRadius: '0 8px 8px 0', background: '#4a505c'}} />
    {q > 0 ? <div style={{position: 'absolute', left: 402, top: 2, opacity: q, ...txt(40, 800, M.tr), lineHeight: 1}}>?</div> : null}
  </div>
);
/** S4-2: Shape as a socket in the grey land, blank inside; ExShape cuts a notch, n >= 3; plugs slide in,
    then more at the edge of the frame, each with an orange "?". */
export const F12: React.FC = () => {
  const S = useS();
  const WX = 900;
  const notch = S.ease('16.6s', 16);
  const p2 = S.ease('25.0s', 26);
  const more = S.lin('28.2s', 16);
  const keep = S.lin('29.7s', 14);
  const SX = 560, SY = 520; // socket
  return (
    <>
      <H color={M.tr}>A contract for an outside trait</H>
      <CornerMap stage={4} />
      <Svg>
        <rect x={100} y={250} width={WX - 100} height={560} rx={18} fill={GREY} opacity={0.75} />
        <rect x={WX} y={250} width={1820 - WX} height={480} rx={18} fill={rgba(C.green, 0.06)} />
        <line x1={WX} y1={250} x2={WX} y2={810} stroke={C.green} strokeWidth={12} strokeLinecap="round" />
        {/* the socket: an outline open on the left */}
        <path d={`M${SX},${SY} H${SX + 220} V${SY + 200} H${SX}`} fill="none" stroke="#c3c8d2" strokeWidth={6} />
        <path d={`M${SX},${SY} V${SY + 70} M${SX},${SY + 130} V${SY + 200}`} fill="none" stroke="#c3c8d2" strokeWidth={6} />
        {notch > 0 ? <path d={`M${SX + 80},${SY} l${30 * notch},${36 * notch} l${30 * notch},${-36 * notch}`} fill={rgba(M.tr, 0.3)} stroke={M.tr} strokeWidth={5} /> : null}
      </Svg>
      {S.on('8.8s') && !S.on('16.6s') ? <Lbl x={SX + 40} y={SY + 84} s={24} c={C.dim} o={S.lin('8.8s', 10)}>blank</Lbl> : null}
      {notch > 0 ? <Lbl x={SX + 150} y={SY - 50} s={26} m c={M.tr} o={notch}>n &gt;= 3</Lbl> : null}
      <Lbl x={SX} y={SY + 212} s={24} c="#c3c8d2">trait Shape</Lbl>
      <CodeCard x={340} y={270} w={520} s={24} lines={['pub trait Shape {', '    fn sides(&self) -> u32;', '}']} title="outside verus!" />
      <CodeCard x={960} y={270} w={820} s={24} gut lines={[{t: 'fn at_least_three<S: Shape>(s: &S) {', m: 'e'}, {t: '    let n = s.sides();', m: 'e'}, {t: '    assert(n >= 3);', m: 'p'}, {t: '}', m: 'e'}]}
        marks={[{at: '8.8s', line: 2, a: 12, b: 21, out: '20.6s'}]} />
      <CodeCard x={960} y={470} w={820} s={24} at="12.4s" border={M.tr} gut lines={EX.map((t, i) => ({t, m: (['', '', '', '', 'e', 's', ''][i]) as any, c: i === 5 && S.on('16.6s') ? undefined : undefined}))}
        hl={[{at: '16.6s', a: 6, b: 6, c: M.tr, until: '20.6s'}]} />
      <LockBadge x={960 + 820 - 54} y={482} s={36} at="12.4s" />
      <TBox x={100} y={830} w={1460} h={140} at="s1" out="12.4s">
        <Typed x={18} y={10} t="error: `Shape::sides` is not supported (note: you may be able to add a Verus specification to this" at="s1" s={22} c={C.red} w={700} />
        <Typed x={18} y={42} t="       function with `assume_specification`)" at="s1" d={6} s={22} c={C.red} w={700} />
        <Typed x={18} y={74} t="10 |     let n = s.sides();" at="s1" d={10} s={22} />
      </TBox>
      <TBox x={960} y={760} w={600} h={112} at="19.6s">
        <Typed x={18} y={10} t="verus shape.rs" at="19.6s" cmd s={22} rate={0.4} />
        <RLine x={18} y={42} v={2} e={0} at="20.6s" s={22} />
      </TBox>
      {/* the plugs */}
      {S.on('25.0s') ? (
        <>
          <Plug x={lerp(-420, 120, p2)} y={SY + 4} t="impl Shape for Triangle" q={1 - keep * 0.85} />
          <Plug x={lerp(-420, 110, S.ease('25.0s', 26, 6))} y={SY + 138} t="impl Shape for Square" q={1 - keep * 0.85} />
        </>
      ) : null}
      {S.on('28.2s') ? (
        <>
          <div style={{position: 'absolute', left: lerp(-200, 110, more), top: 446, transform: 'scale(0.75)', transformOrigin: '0 0'}}><Plug x={0} y={0} t="impl Shape for …" q={1} o={more * 0.8} /></div>
          <div style={{position: 'absolute', left: lerp(-200, 110, more), top: 740, transform: 'scale(0.75)', transformOrigin: '0 0'}}><Plug x={0} y={0} t="impl Shape for …" q={1 - keep * 0.85} o={more * 0.6 * (1 - keep * 0.4)} /></div>
        </>
      ) : null}
      <Illus x={120} y={SY + 84} t="for example" at="25.0s" d={20} />
      <Illus x={SX} y={SY + 256} t="illustration" />
    </>
  );
};
