// Your own view: slides 3-1, 3-2, 3-3.
import React from 'react';
import {outline} from '@remotion/effects/outline';
import {C, FONT, MONO, rgba, useS, In, T, Ring} from '../kit';
import {Fx} from '../fx';
import {Src, Head, Cap, Mark} from '../base';
import {Screen, ShadeRow, ShadeText, Lbl, Audience, MYPAIR, STACK_VIEW, NEW_C, PUSH_C, VIEW_SIG, CLIENT} from '../motifs';

// ---------------------------------------------------------------- 3-1 · MyPair
export const S0201: React.FC = () => {
  const S = useS();
  const show = S.lin('ens', 16, 10);
  return (
    <>
      <Head at="pair">A view of your own</Head>
      <Src x={100} y={200} w={900} s={24} title="the pair example · corrected" lines={MYPAIR} at="pair"
        hl={[{at: 'ens', a: 12, b: 12, c: C.violet, until: 'fix'}, {at: 'fix', a: 14, b: 14, c: C.green}]} />
      <Screen x={1140} y={220} w={660} h={380} lit={show}>
        <div style={{opacity: show}}>
          <ShadeText x={0} y={130} w={660} s={96} mono center>(a, b)</ShadeText>
          <ShadeText x={0} y={260} w={660} s={28} center o={0.7}>the view: a plain pair</ShadeText>
        </div>
      </Screen>
      <In at="fix" x={1140} y={690} w={680} from="up">
        <div style={{fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.red, textDecoration: 'line-through', textDecorationThickness: 3}}>MyPair(a, b)</div>
        <div style={{fontFamily: FONT, fontSize: 24, color: C.dim, marginTop: 6}}>tuple syntax, for a struct with named fields</div>
      </In>
      <In at="fix" d={22} x={1140} y={810} w={680} from="up">
        <div style={{fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.green}}>MyPair {'{'} fst: a, snd: b {'}'}</div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- the module wall, shared by 3-2 and 3-3
const WX = 820;
const Contract: React.FC<{x: number; y: number; title: string; lines: any; lit?: number; at?: string | number; d?: number}> = ({x, y, title, lines, lit = 0, at = 0, d = 0}) => (
  <div style={{position: 'absolute', left: 0, top: 0}}>
    <Src x={x} y={y} w={520} s={19} title={title} lines={lines} at={at} d={d} border={lit > 0.05 ? rgba(C.gold, 0.4 + 0.6 * lit) : C.line} />
  </div>
);
const Wall: React.FC<{o?: number}> = ({o = 1}) => (
  <div style={{position: 'absolute', left: WX, top: 190, width: 40, height: 760, opacity: o, borderRadius: 6,
    background: 'repeating-linear-gradient(180deg, #4b4f5a 0 46px, #3b3f49 46px 50px)', boxShadow: '0 0 24px rgba(0,0,0,0.5)'}}>
    <div style={{position: 'absolute', left: -60, top: 770, width: 160, textAlign: 'center', fontFamily: FONT, fontSize: 20, fontWeight: 700, color: C.dim, letterSpacing: 1}}>module wall</div>
  </div>
);
/** The stack as clients see it: a box drawn with its fields, reduced to edges by the outline effect. */
const StackShape: React.FC<{edges: number}> = ({edges}) => {
  const body = (
    <div style={{position: 'absolute', left: 20, top: 20, width: 340, height: 150, borderRadius: 16, background: '#2d3a55', border: `3px solid ${C.blue}`}}>
      <div style={{position: 'absolute', left: 18, top: 12, fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.text}}>Stack&lt;T&gt;</div>
      {[0, 1, 2].map(i => <div key={i} style={{position: 'absolute', left: 22 + i * 104, top: 56, width: 88, height: 74, borderRadius: 10, background: rgba(C.blue, 0.35), border: `2px solid ${C.blue}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text}}>{['3', '1', '4'][i]}</div>)}
    </div>
  );
  // from outside, the body is all but invisible: only the outline effect's traced edge remains
  return edges > 0.01
    ? <Fx w={380} h={190} effects={[outline({width: 4, color: '#9fb8e8', opacity: 0.55, outlineOnly: true})]}>{body}</Fx>
    : <div style={{position: 'relative', width: 380, height: 190}}>{body}</div>;
};

// ---------------------------------------------------------------- 3-2 · Stack, from outside (outline)
const CX = 880, RX = 1440;
export const S0202: React.FC = () => {
  const S = useS();
  const edges = S.on('outline', 8) ? 1 : 0;
  const pushP = S.ease('push', 20, 16);
  const lit = (k: string, until?: string) => (S.on(k) && (until === undefined || !S.on(until)) ? S.lin(k, 10) : 0);
  return (
    <>
      <Head at="wall">From outside the module</Head>
      <Src x={100} y={210} w={700} s={21} title="stack.rs · for example" lines={STACK_VIEW} at="wall" />
      <In at="wall" d={10} x={100} y={445} w={690} from="fade"><T s={24} w={600} c={C.dim}>inside the module: the body can see <span style={{fontFamily: MONO, color: C.text}}>items</span></T></In>
      <In at="wall" d={14} x={0} y={0} from="fade"><Wall /></In>
      <Contract x={CX} y={210} title="view" lines={VIEW_SIG} at="outline" d={12} />
      <Contract x={CX} y={360} title="new" lines={NEW_C} at="new" lit={lit('new', 'push')} />
      <Contract x={CX} y={510} title="push" lines={PUSH_C} at="push" lit={lit('push')} />
      <In at="outline" x={RX} y={200} from="fade"><StackShape edges={edges} /></In>
      <In at="outline" d={6} x={RX} y={392} w={380} from="fade"><T s={22} w={600} c={C.dim} center>from outside: its outline, no fields</T></In>
      <Screen x={RX + 10} y={470} w={360} h={260} lit={0.7} label="its view" drop={S.ease('outline', 18)}>
        <div style={{opacity: S.lin('outline', 14, 14)}}>
          <ShadeRow x={30} y={80} n={S.on('push', 16) ? 3 : 2} s={80} gap={20} labels={['3', '1', '5']} last={S.on('push', 16) ? pushP : 1} />
        </div>
      </Screen>
      <Audience x={RX + 20} y={810} n={4} w={340} o={S.lin('outline', 14, 20)} />
      <In at="push" d={20} x={CX} y={680} w={520} from="up"><T s={26} w={700} c={C.gold}>snoc: one element added at the end</T></In>
    </>
  );
};

// ---------------------------------------------------------------- 3-3 · pause
export const S0203: React.FC = () => {
  const S = useS();
  const lit = (k: string, until?: string) => (S.on(k) && (until === undefined || !S.on(until)) ? S.lin(k, 10) : 0);
  const after = S.on('a2', 14);
  return (
    <>
      <Head at="q">Can a client prove it?</Head>
      <Src x={100} y={230} w={600} s={28} title="client.rs · for example" lines={CLIENT} at="q" />
      <In at="q" d={10} x={100} y={420} w={680} from="fade"><T s={40} w={800} mono><span style={{color: C.violet}}>s@.len() == 1</span> <span style={{color: C.text}}>?</span></T></In>
      <Mark x={560} y={414} at="a2" d={26} s={56} label="proved" />
      <Wall />
      <Contract x={CX} y={260} title="new" lines={NEW_C} lit={lit('a', 'a2')} />
      <Contract x={CX} y={430} title="push" lines={PUSH_C} lit={lit('a2')} />
      <Screen x={RX} y={230} w={380} h={300} lit={0.7} label="s@">
        {S.on('a', 10) && !after ? <ShadeText x={0} y={118} w={380} s={34} mono center o={0.7}>Seq::empty()</ShadeText> : null}
        {after ? <ShadeRow x={140} y={100} n={1} s={100} labels={['5']} last={S.ease('a2', 16, 14)} /> : null}
      </Screen>
      <Ring x={300} y={700} />
      <In at="a" d={6} x={100} y={640} w={700} from="fade"><T s={28} w={600} c={C.dim}>the wall never opens: no field needed</T></In>
    </>
  );
};
