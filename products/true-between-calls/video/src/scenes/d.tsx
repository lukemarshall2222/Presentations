// Chapters 4–6: 7-1 (inherited), 8-1 (pause: no guarantee in logic), 9-1 (outro).
import React from 'react';
import {checkerboard} from '@remotion/effects/checkerboard';
import {grayscale} from '@remotion/effects/grayscale';
import {C, FONT, MONO, rgba, useS, In, T, Ring, Svg, Arrow} from '../kit';
import {Fx} from '../fx';
import {Src, Title, Cap, Note} from '../pat';
import {TenBar, RoomShell, Verdict, Tick, IN_PROGRAM, IN_LOGIC, IN_LOGIC_FIXED, mix, clamp01} from '../tbc';

// ---------------------------------------------------------------- 7-1 · inherited
const Row: React.FC<{y: number; at: string; label: string; formula: string; src?: string; children?: React.ReactNode}> = ({y, at, label, formula, src, children}) => (
  <>
    <In at={at} x={100} y={y + 14} w={440} from="left"><div style={{fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>{label}</div></In>
    <In at={at} d={6} x={0} y={0} from="fade">{children}</In>
    <In at={at} d={14} x={1360} y={y + 14} w={520} from="fade">
      <div style={{fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.violet, whiteSpace: 'nowrap'}}>{formula}</div>
      {src ? <div style={{fontFamily: MONO, fontSize: 17, color: C.dim, marginTop: 6, whiteSpace: 'nowrap'}}>{src}</div> : null}
    </In>
  </>
);
const MiniTick: React.FC<{x: number; y: number}> = ({x, y}) => <div style={{position: 'absolute', left: x, top: y}}><Tick size={34} /></div>;

export const S0401: React.FC = () => {
  const S = useS();
  return (
    <>
      <Title at="tuple">Inherited from the parts</Title>
      <Row y={210} at="tuple" label="(SumTo10, SumTo10)" formula="inv(x.0) && inv(x.1)">
        <TenBar x={560} y={220} a={3} b={7} unit={22} h={36} />
        <MiniTick x={790} y={222} />
        <TenBar x={860} y={220} a={6} b={4} unit={22} h={36} />
        <MiniTick x={1090} y={222} />
      </Row>
      <Row y={350} at="vec" label="Vec<SumTo10>" formula="inv(self@)" src="creusot-std/src/std/vec.rs">
        {[[1, 9], [5, 5], [8, 2]].map(([a, b], i) => (
          <React.Fragment key={i}>
            <TenBar x={560 + i * 255} y={360} a={a} b={b} unit={18} h={36} />
            <MiniTick x={560 + i * 255 + 190} y={362} />
          </React.Fragment>
        ))}
      </Row>
      <Row y={490} at="mut" label="&mut SumTo10" formula="inv(*self) && inv(^self)" src="creusot-std/src/invariant.rs">
        <div style={{position: 'absolute', left: 560, top: 466, fontFamily: FONT, fontSize: 20, fontWeight: 700, color: C.dim}}>current</div>
        <TenBar x={560} y={500} a={3} b={7} unit={22} h={36} />
        <MiniTick x={790} y={502} />
        <div style={{position: 'absolute', left: 860, top: 466, fontFamily: FONT, fontSize: 20, fontWeight: 700, color: C.violet}}>final</div>
        <TenBar x={860} y={500} a={7} b={3} unit={22} h={36} />
        <MiniTick x={1090} y={502} />
      </Row>
      <Row y={640} at="raw" label="*const SumTo10" formula="true">
        <Svg><Arrow x1={560} y1={672} x2={700} y2={672} at="raw" d={6} color={C.slate} w={4} /></Svg>
        {S.on('raw', 8) ? (
          <Fx x={710} y={626} w={360} h={96} effects={[checkerboard({colors: ['#3a404d', '#5a6170'], cellSize: 16, maskToSourceAlpha: true})]}>
            <div style={{position: 'absolute', left: 0, top: 0, width: 360, height: 96, borderRadius: 14, background: '#ffffff'}} />
          </Fx>
        ) : null}
        <div style={{position: 'absolute', left: 1090, top: 650, width: 260, fontFamily: FONT, fontSize: 21, fontWeight: 700, color: C.dim, lineHeight: 1.25}}>the invariant doesn't follow it</div>
      </Row>
      <Row y={780} at="plain" label="i32" formula="true">
        <div style={{position: 'absolute', left: 560, top: 794, fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim, whiteSpace: "nowrap"}}>no rule, no parts with one: trivial</div>
      </Row>
    </>
  );
};

// ---------------------------------------------------------------- 8-1 · pause: no guarantee in logic
const BarsIn: React.FC<{pairs: [number, number][]; x: number; y: number}> = ({pairs, x, y}) => (
  <>
    {pairs.map(([a, b], i) => <TenBar key={i} x={x} y={y + i * 70} a={a} b={b} unit={24} h={36} nums />)}
  </>
);
export const S0501: React.FC = () => {
  const S = useS();
  const g = S.lin('grey', 20) * (1 - S.lin('fix', 16));
  const fixed = S.on('fix');
  return (
    <>
      <Title at="two">Not in logic</Title>
      {/* program panel */}
      <In at="two" x={100} y={200} w={820} from="up">
        <div style={{position: 'relative', width: 820, height: 540, boxSizing: 'border-box', borderRadius: 18, border: `2px solid ${C.line}`, background: rgba(C.panel, 0.6)}}>
          <div style={{position: 'absolute', left: 24, top: 14, fontFamily: FONT, fontSize: 26, fontWeight: 800, color: C.blue}}>program</div>
          <T s={20} w={600} c={C.dim} style={{position: 'absolute', left: 24, top: 52}}>only valid values come in</T>
          <Src x={24} y={96} w={770} s={22} title="inv_in_program" lines={IN_PROGRAM} static_ />
          <BarsIn pairs={[[3, 7], [6, 4], [9, 1]]} x={60} y={280} />
        </div>
      </In>
      {/* logic panel, washed grey: values of every kind come in */}
      <In at="two" d={8} x={0} y={0} from="fade">
        <Fx x={1000} y={200} w={820} h={540} effects={g > 0.01 ? [grayscale({amount: g})] : []}>
          <div style={{position: 'absolute', left: 0, top: 0, width: 820, height: 540, boxSizing: 'border-box', borderRadius: 18, border: `2px solid ${C.line}`, background: '#1b1e25'}}>
            <div style={{position: 'absolute', left: 24, top: 14, fontFamily: FONT, fontSize: 26, fontWeight: 800, color: C.violet}}>logic</div>
            <T s={20} w={600} c={C.dim} style={{position: 'absolute', left: 24, top: 52}}>{fixed ? 'only values that satisfy inv(x)' : 'any value of the type, valid or not'}</T>
            <Src x={24} y={96} w={770} s={22} title="no_inv_in_logic" lines={fixed ? IN_LOGIC_FIXED : IN_LOGIC} static_ />
            <BarsIn pairs={fixed ? [[3, 7], [6, 4], [9, 1]] : [[3, 7], [4, 9], [-2, 0]]} x={110} y={fixed ? 300 : 280} />
          </div>
        </Fx>
      </In>
      <In at="q" x={100} y={790} w={1300} from="fade"><T s={30} w={700}>The logic function promises <span style={{fontFamily: MONO, color: C.violet}}>a@ + b@ == 10</span>. Provable?</T></In>
      <Ring x={1660} y={830} />
      <In at="ans" x={460} y={660} w={440} from="pop"><Verdict ok text="provable" s={26} /></In>
      {S.on('ans') ? (
        <In at="ans" d={10} x={1460} y={660} w={340} from="pop"><Verdict ok={fixed} text={fixed ? 'provable' : 'not provable'} s={26} /></In>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- 9-1 · every door
const RECAP = [
  ['define', 'impl Invariant: one logic function, open to share it'],
  ['every call', 'assumed for arguments, proved for results'],
  ['inside', 'free to break, restored before anyone looks'],
  ['borrows', 'checked when they end, so ^r can be assumed'],
  ['structure', 'inherited from the parts'],
  ['logic functions', 'no invariants'],
];
export const S0601: React.FC = () => {
  const S = useS();
  // one ten-bar walks the corridor: valid at the airlocks, broken inside each room
  const t = clamp01((S.f - S.at('recap', 20)) / Math.max(1, S.at('line') - S.at('recap', 20)));
  const bx = mix(60, 1700, t);
  const rooms = [100, 690, 1280];
  const inside = rooms.some(rx => bx > rx + 120 && bx < rx + 420);
  const titleO = S.lin('title', 16);
  return (
    <>
      {RECAP.map(([k, v], i) => (
        <In key={k} at="recap" d={i * 14} x={100} y={150 + i * 50} w={1700} from="left">
          <div style={{display: 'flex', alignItems: 'baseline', gap: 20}}>
            <div style={{width: 260, fontFamily: FONT, fontSize: 28, fontWeight: 800, color: C.teal}}>{k}</div>
            <T s={28} w={600}>{v}</T>
          </div>
        </In>
      ))}
      <In at="recap" x={0} y={0} from="fade">
        {rooms.map((rx, i) => <RoomShell key={i} x={rx} y={540} w={540} h={180} name="" inLit={1} outLit={1} />)}
        <TenBar x={bx} y={600} a={inside ? 6 : 3} b={7} unit={10} h={34} nums={false} />
      </In>
      <Cap at="line" y={830} s={32}>a promise kept at every door</Cap>
      {S.on('title') ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, background: rgba(C.bg, 0.75 * titleO)}}>
          <div style={{position: 'absolute', left: 460, top: 380, width: 1000, opacity: titleO, padding: '30px 44px', boxSizing: 'border-box', borderRadius: 24, background: rgba(C.bg, 0.95), border: `3px solid ${rgba(C.teal, 0.85)}`, color: C.text, textAlign: 'center'}}>
            <T s={84} w={800} lh={1.02} center>True Between Calls</T>
            <T s={30} w={600} c={C.dim} center style={{marginTop: 12}}>Type invariants in Creusot</T>
          </div>
        </div>
      ) : null}
    </>
  );
};
