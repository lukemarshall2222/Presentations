// Chapters 3–4: 5-1 (the diver), 5-2 (trusted to end), 6-1 (the recursion graph).
import React from 'react';
import {contourLines} from '@remotion/effects/contour-lines';
import {emboss} from '@remotion/effects/emboss';
import {C, FONT, MONO, rgba, useS, In, T, Svg, Arrow} from '../kit';
import {Fx} from '../fx';
import {Src, Title, Cap, Note, Tag} from '../pat';
import {Throw, Hand, BoomGlyph, Dots, clamp01, mix} from '../ecc';

// ---------------------------------------------------------------- 5-1 · the diver
const BANDS = 6, BH = 78, TOP = 250;
const SAND = TOP + BANDS * BH;            // y of the sandy bottom (value 0)
const COLW = 400;
/** A small diver glyph. */
const Diver: React.FC<{x: number; y: number; c?: string}> = ({x, y, c = C.gold}) => (
  <g transform={`translate(${x},${y})`}>
    <circle cx={0} cy={-18} r={13} fill={rgba(c, 0.3)} stroke={c} strokeWidth={4} />
    <rect x={-10} y={-4} width={20} height={30} rx={8} fill={c} />
    <path d="M -10 22 L -22 36 M 10 22 L 22 36" stroke={c} strokeWidth={5} strokeLinecap="round" />
  </g>
);
/** A water column with contour bands; ext extends greyed bands below the sand. */
const Column: React.FC<{x: number; title: string; ext?: number; at: any; label?: (k: number) => string; extOn?: number}> = ({x, title, ext = 0, at, label, extOn = 0}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const o = S.lin(at, 12);
  const H = BANDS * BH;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
      <Fx x={x} y={TOP} w={COLW} h={H} effects={[contourLines({lineColor: rgba('#9fd8ff', 0.75), lineWidth: 1.6, spacing: 22, scale: 340, complexity: 0.45, seed: 5, offsetX: S.f * 0.8, opacity: 0.55} as any)]}>
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, #1d4566, #0f2236)', borderRadius: 12}} />
      </Fx>
      <div style={{position: 'absolute', left: x, top: SAND, width: COLW, height: 26, background: 'linear-gradient(180deg, #c9a46a, #9c7a46)', borderRadius: 6}} />
      {ext > 0 ? (
        <div style={{position: 'absolute', left: x, top: SAND + 26, width: COLW, height: ext * 46, opacity: extOn, background: `repeating-linear-gradient(180deg, ${rgba(C.slate, 0.18)} 0 44px, transparent 44px 46px)`, borderRadius: 8, border: `2px dashed ${rgba(C.slate, 0.5)}`}} />
      ) : null}
      {label ? Array.from({length: BANDS + 1}, (_, k) => (
        <div key={k} style={{position: 'absolute', left: x - 70, top: TOP + k * BH - 14, width: 60, textAlign: 'right', fontFamily: MONO, fontSize: 22, color: C.dim}}>{label(BANDS - k)}</div>
      )) : null}
      <div style={{position: 'absolute', left: x, top: TOP - 50, width: COLW, textAlign: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text}}>{title}</div>
    </div>
  );
};
export const S0301: React.FC = () => {
  const S = useS();
  const XA = 190, XB = 760, XC = 1330;
  // the u32 diver: one band per call from 3 down to 0, then stops
  const step = (k: any, n: number, per = 18) => Math.min(n, Math.floor(Math.max(0, S.f - S.at(k)) / per));
  const du = step('uint', 3);
  const di = step('int', 3);
  const pairs = ['(2, 1)', '(2, 0)', '(1, 3)', '(1, 2)', '(1, 1)', '(1, 0)', '(0, 3)'];
  const dp = step('pair', pairs.length - 1, 14);
  return (
    <>
      <Title at="water">What can shrink</Title>
      <Column x={XA} title="x: u32" at="uint" label={k => (k <= 3 ? String(k) : '')} />
      <Column x={XB} title="n: Int" at="int" ext={3} extOn={S.lin('int', 14, 50)} label={k => (k <= 3 ? String(k) : '')} />
      <Svg>
        {S.on('uint') ? <Diver x={XA + COLW / 2} y={SAND - (3 - du) * BH - 40} /> : null}
        {S.on('int') ? <Diver x={XB + COLW / 2} y={SAND - (3 - di) * BH - 40} c={C.violet} /> : null}
      </Svg>
      {S.on('uint', 60) ? <In at="uint" d={60} x={XA} y={SAND + 40} w={COLW} from="fade"><T s={24} w={700} c={C.green} center>at 0, nowhere left to go</T></In> : null}
      {S.on('int', 50) ? <In at="int" d={50} x={XB} y={SAND + 26 + 3 * 46 + 10} w={COLW} from="fade"><T s={24} w={700} c={C.dim} center>below 0: doesn't count</T></In> : null}
      {S.on('pair') ? (
        <In at="pair" x={XC} y={TOP - 50} w={COLW} from="fade">
          <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text, textAlign: 'center'}}>(a, b)</div>
          <div style={{position: 'relative', marginTop: 22}}>
            {pairs.map((p, i) => (
              <div key={i} style={{display: 'flex', alignItems: 'center', gap: 14, height: 62, opacity: i <= dp ? 1 : 0.25}}>
                <div style={{width: 26, height: 26, borderRadius: 99, background: i === dp ? C.gold : 'transparent', border: `3px solid ${i <= dp ? C.gold : C.line}`}} />
                <div style={{fontFamily: MONO, fontSize: 30, color: i === dp ? C.gold : C.text}}>{p}</div>
                <div style={{fontFamily: FONT, fontSize: 20, color: C.dim}}>{i === 2 || i === 6 ? 'a drops, b refills' : i === 0 ? '' : 'b drops'}</div>
              </div>
            ))}
          </div>
        </In>
      ) : null}
      <Cap at="pair" d={60} y={962} s={28} c={C.dim}>smaller: the first part drops, or it stays and the second drops</Cap>
    </>
  );
};

// ---------------------------------------------------------------- 5-2 · trusted to end
export const S0302: React.FC = () => {
  const S = useS();
  return (
    <>
      <Title at="tag">Trusted to end</Title>
      <Src x={100} y={230} w={780} s={28} title="for example" at="tag"
        lines={[{t: '#[trusted(terminates)]', c: C.orange}, {t: 'fn wait_for_ack() {'}, {t: '    // ends for reasons Creusot can’t follow'}, {t: '}'}]} />
      <Svg>
        {S.on('tag', 10) ? (
          <g opacity={S.lin('tag', 12, 10)}>
            <Hand x={1080} y={360} c={C.orange} label="wait_for_ack()" />
            <BoomGlyph x={1260} y={320} rot={-15} s={1.1} />
          </g>
        ) : null}
      </Svg>
      <In at="tag" d={18} x={1180} y={410} w={640} from="fade"><T s={28} w={700} c={C.orange}>assumed to return, not checked</T></In>
      <Src x={100} y={560} w={780} s={28} title="for example" at="call"
        lines={[{t: '#[check(terminates)]', c: C.teal}, {t: 'fn handshake() {'}, {t: '    wait_for_ack();'}, {t: '}'}]} hl={[{at: 'call', a: 3, b: 3, c: C.green}]} />
      <In at="call" d={20} x={960} y={640} w={860} from="fade"><T s={28} w={700} c={C.green}>no error: terminating code may call it</T></In>
      <Cap at="call" d={40} y={880} s={28} c={C.dim}>like every trusted annotation, a promise you keep</Cap>
    </>
  );
};

// ---------------------------------------------------------------- 6-1 · the recursion graph
const FN = [{id: 'f', x: 330, y: 380, label: 'f'}, {id: 'g', x: 520, y: 300, label: 'g'}, {id: 'h', x: 540, y: 500, label: 'h'}];
const TY = [{id: 'A', x: 1300, y: 330, label: 'struct A'}, {id: 'B', x: 1500, y: 470, label: 'struct B'}];
const FLAT = [{id: 'p', x: 860, y: 300, label: 'main'}, {id: 'q', x: 860, y: 520, label: 'helper'}, {id: 'r', x: 1060, y: 420, label: 'enum E'}];
export const S0401: React.FC = () => {
  const S = useS();
  const up = S.ease('raise', 30);
  const arrows = (
    <>
      <Arrow x1={350} y1={366} x2={500} y2={308} at="dots" d={10} color={C.slate} w={4} bend={-20} />
      <Arrow x1={524} y1={322} x2={540} y2={478} at="dots" d={14} color={C.slate} w={4} bend={-30} />
      <Arrow x1={520} y1={500} x2={344} y2={396} at="dots" d={18} color={C.slate} w={4} bend={-20} />
      <Arrow x1={1318} y1={346} x2={1480} y2={458} at="dots" d={12} color={C.slate} w={4} bend={-30} />
      <Arrow x1={1484} y1={452} x2={1320} y2={340} at="dots" d={16} color={C.slate} w={4} bend={-30} />
    </>
  );
  const groupBg = (x: number, y: number, w: number, h: number) => (
    <rect x={x} y={y} width={w} height={h} rx={40} fill={rgba(C.gold, 0.12 * up)} stroke={rgba(C.gold, 0.7 * up)} strokeWidth={3} />
  );
  return (
    <>
      <Title at="dots">Every definition a dot</Title>
      <In at="dots" x={0} y={0} from="fade">
        <Fx x={0} y={0} w={1920} h={760} effects={up > 0.01 ? [emboss({amount: clamp01(0.8 * up), size: 16, lineWidth: 4, depth: clamp01(0.85 * up), lightAngle: 135} as any)] : []}>
          <Svg>
            {groupBg(250, 230, 380, 340)}
            {groupBg(1220, 260, 380, 290)}
            {arrows}
            <Dots nodes={FN} c={C.violet} />
            <Dots nodes={TY} c={C.blue} />
          </Svg>
        </Fx>
      </In>
      <Svg>
        <Dots nodes={FLAT} c={C.slate} o={S.lin('flat', 12)} />
        {S.on('flat') ? <>
          <Arrow x1={878} y1={310} x2={1040} y2={410} at="flat" d={6} color={C.slate} w={3} />
          <Arrow x1={878} y1={510} x2={1040} y2={430} at="flat" d={10} color={C.slate} w={3} />
        </> : null}
      </Svg>
      <In at="flat" d={12} x={760} y={600} w={400} from="fade"><T s={24} w={600} c={C.dim} center>no loop: fine if what it points to is fine</T></In>
      <In at="labels" x={250} y={640} w={400} from="up"><T s={28} w={700} c={C.violet} center>functions: variants needed</T></In>
      <In at="labels" d={8} x={1220} y={640} w={400} from="up"><T s={28} w={700} c={C.blue} center>types: the positivity test</T></In>
      <Cap at="raise" d={20} y={850} s={30} c={C.gold}>a loop of arrows is a recursive group</Cap>
    </>
  );
};
