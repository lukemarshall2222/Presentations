// Chapters 0–1: 1-1 (the ten-bar), 1-2 (title), 2-1 (writing the rule).
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, T} from '../kit';
import {Src, Title, Cap, Note} from '../pat';
import {TenBar, STRUCT, IMPL} from '../tbc';

// ---------------------------------------------------------------- 1-1 · the ten-bar
const PAIRS = ['3, 7', '4, 9', '-2, 0'];
export const S0001: React.FC = () => {
  const S = useS();
  return (
    <>
      <Title at="code">A rule the type can't state</Title>
      <Src x={100} y={210} w={520} s={30} title="SumTo10" lines={STRUCT} at="code" />
      <In at="tiles" x={760} y={200} from="fade"><T s={24} w={600} c={C.dim}>Rust's type: any two i32s</T></In>
      {PAIRS.map((p, i) => (
        <In key={p} at="tiles" d={i * 8} x={760 + i * 210} y={246} from="pop">
          <div style={{width: 180, padding: '12px 0', textAlign: 'center', borderRadius: 12, background: C.panel, border: `2px solid ${C.line}`, fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.text}}>{p}</div>
        </In>
      ))}
      <In at="bar" x={0} y={0} from="fade">
        <TenBar x={760} y={460} a={3} b={7} unit={60} label="a + b == 10" />
      </In>
      <In at="tries" x={0} y={0} from="fade">
        <TenBar x={760} y={640} a={4} b={9} unit={60} label="4 + 9 = 13" />
      </In>
      <In at="tries" d={14} x={0} y={0} from="fade">
        <TenBar x={760} y={820} a={-2} b={0} unit={60} label="-2 + 0 = -2" />
      </In>
      <In at="tries" d={30} x={100} y={470} w={560} from="fade"><T s={28} w={700} c={C.text}>Rust's type allows every pair.<br /><span style={{color: C.teal}}>The rule allows one line.</span></T></In>
    </>
  );
};

// ---------------------------------------------------------------- 1-2 · title
const STOPS = ['defining one', 'where it’s checked', 'what borrows change'];
export const S0002: React.FC = () => {
  const S = useS();
  return (
    <>
      <TenBar x={660} y={200} a={3} b={7} unit={60} />
      <In at="title" x={260} y={400} w={1400} from="up">
        <div style={{padding: '30px 44px', borderRadius: 24, background: rgba(C.bg, 0.9), border: `3px solid ${rgba(C.teal, 0.85)}`, color: C.text, textAlign: 'center'}}>
          <T s={104} w={800} lh={1.02} center>True Between Calls</T>
          <T s={34} w={600} c={C.dim} center style={{marginTop: 12}}>Type invariants in Creusot</T>
        </div>
      </In>
      {STOPS.map((t, i) => (
        <In key={t} at="stops" d={i * 6} x={360 + i * 420} y={720} w={360} from="up">
          <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10}}>
            <div style={{width: 0, height: 0, borderLeft: '16px solid transparent', borderRight: '16px solid transparent', borderTop: `24px solid ${C.teal}`}} />
            <T s={28} w={700} center>{t}</T>
          </div>
        </In>
      ))}
    </>
  );
};

// ---------------------------------------------------------------- 2-1 · writing the rule
export const S0101: React.FC = () => {
  const S = useS();
  const openP = S.ease('open', 18);
  return (
    <>
      <Title at="impl">Writing the rule</Title>
      {/* the module outline, drawn round the impl on "open" */}
      {S.on('open') ? (
        <div style={{position: 'absolute', left: 76, top: 186, width: 808, height: 426, boxSizing: 'border-box', border: `3px dashed ${rgba(C.slate, 0.8 * openP)}`, borderRadius: 22}}>
          <div style={{position: 'absolute', left: 18, top: -18, padding: '0 10px', background: C.bg, fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.slate, opacity: openP}}>module</div>
        </div>
      ) : null}
      <Src x={100} y={210} w={760} s={28} title="creusot-std/src/invariant.rs · doc example" lines={IMPL} at="impl"
        hl={[{at: 'pred', a: 5, b: 5, c: C.violet, until: 'open'}, {at: 'open', a: 2, b: 2, c: C.teal, until: 'inv'}]} />
      <In at="pred" x={0} y={0} from="fade">
        <TenBar x={1000} y={290} a={3} b={7} unit={60} label="self.a@ + self.b@ == 10" />
      </In>
      {/* what code outside the module sees */}
      <In at="open" d={10} x={1000} y={470} w={820} from="left">
        <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
          <div style={{padding: '6px 14px', borderRadius: 8, border: `2px solid ${C.teal}`, background: rgba(C.teal, 0.14), fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.teal}}>#[logic(open)]</div>
          <T s={24} w={600} c={C.dim}>outside sees</T>
          <div style={{fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.violet}}>self.a@ + self.b@ == 10</div>
        </div>
      </In>
      <In at="open" d={34} x={1000} y={548} w={820} from="left">
        <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
          <div style={{padding: '6px 14px', borderRadius: 8, border: `2px solid ${C.slate}`, background: rgba(C.slate, 0.1), fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.slate}}>#[logic]</div>
          <T s={24} w={600} c={C.dim}>outside sees</T>
          <div style={{fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.slate}}>inv(x), contents hidden</div>
        </div>
      </In>
      {/* inv on any type */}
      <In at="inv" x={100} y={680} w={1700} from="up">
        <div style={{display: 'flex', flexDirection: 'column', gap: 18}}>
          <div style={{display: 'flex', alignItems: 'baseline', gap: 22}}>
            <div style={{fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.violet, width: 360}}>inv(s)</div>
            <T s={28} w={600} c={C.dim}>s: SumTo10</T>
            <T s={28} w={700} c={C.text}>→ the rule above</T>
          </div>
          <div style={{display: 'flex', alignItems: 'baseline', gap: 22}}>
            <div style={{fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.violet, width: 360}}>inv(n)</div>
            <T s={28} w={600} c={C.dim}>n: i32, no rule of its own</T>
            <T s={28} w={700} c={C.text}>→ <span style={{fontFamily: MONO, color: C.green}}>true</span></T>
          </div>
        </div>
      </In>
      <Note x={100} y={820} at="inv" d={20}>inv works on any type</Note>
    </>
  );
};
