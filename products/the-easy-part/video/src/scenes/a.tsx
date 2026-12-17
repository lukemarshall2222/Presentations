// Chapters 0 and 1: cold open; describing a language.
import React from 'react';
import {pageTurn} from '@remotion/effects/page-turn';
import {C, FONT, MONO, In, T, H, Svg, Arrow, rgba, useS} from '../kit';
import {Foot} from '../lib';
import {P, DateSlots, CalPage, Divider, Fx, Illus, Who, lerp, TNode, Tok} from '../motifs';

// ---------------------------------------------------------------- S0001 One date, two meanings
/** The rows of field names under the date: which digits are month and which are day. */
const Fields: React.FC<{x: number; y: number; c: string; f: string[]; o: number}> = ({x, y, c, f, o}) => {
  const w = [150, 38, 150, 38, 300];
  let cx = x;
  return (
    <div style={{position: 'absolute', left: 0, top: y, opacity: o}}>
      {f.map((t, i) => {
        const left = cx; cx += w[i] + 10;
        if (!t) return null;
        return <div key={i} style={{position: 'absolute', left, width: w[i], textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 26, color: c, borderTop: `3px solid ${c}`, paddingTop: 4}}>{t}</div>;
      })}
    </div>
  );
};
export const S0001: React.FC = () => {
  const S = useS();
  const fill = Math.floor(S.lin('fill', 34) * 10 + 0.001);
  const ok = S.lin('ok', 12);
  const split = S.ease('split', 24);
  return (
    <>
      <In at="rule" x={110} y={290} w={800}><T s={30} w={700} c={C.dim}>a rule for dates: <span style={{fontFamily: MONO, color: C.text}}>D D / D D / D D D D</span></T></In>
      <In at="rule" x={0} y={0} from="fade"><DateSlots x={110} y={380} fill={fill} ok={ok} /></In>
      <In at="ok" x={110} y={500} w={760}><T s={34} w={800} c={P.val}>a date ✓</T></In>
      <Fields x={110} y={600} c={P.cy} f={['month', '', 'day', '', 'year']} o={S.lin('us', 14)} />
      <Fields x={110} y={670} c={P.mg} f={['day', '', 'month', '', 'year']} o={S.lin('else', 14)} />
      {S.on('cal') ? (
        <>
          <CalPage x={1080} y={300} c={P.cy} month="JANUARY" day="2" place="United States" rise={S.sp('cal')} o={S.on('us') ? 1 : 0.35} />
          <CalPage x={1460} y={300} c={P.mg} month="FEBRUARY" day="1" place="many other places" rise={S.sp('cal', 6)} o={S.on('else') ? 1 : 0.35} />
          {!S.on('us') ? <T s={90} w={800} c={C.dim} style={{position: 'absolute', left: 1395, top: 380}}>?</T> : null}
        </>
      ) : null}
      {split > 0 ? <Divider x={990} y0={260} y1={840} p={split} /> : null}
      <Foot at="split" d={20} y={930} c={C.text}>Same form, two meanings: <span style={{color: P.tok}}>syntax</span> is how it is built, <span style={{color: P.val}}>semantics</span> is what it means.</Foot>
    </>
  );
};

// ---------------------------------------------------------------- S0002 The easy part
export const S0002: React.FC = () => {
  const S = useS();
  const row = (y: number, t: string, cue: string, done: boolean) => (
    <In at="hope" d={cue === 'legal' ? 0 : 6} x={300} y={y} w={1320} h={96}>
      <div style={{display: 'flex', alignItems: 'center', gap: 26, height: '100%', padding: '0 30px', borderRadius: 18, background: rgba(C.panel2, 0.9), border: `2px solid ${C.line}`}}>
        <div style={{width: 54, height: 54, borderRadius: 10, border: `4px solid ${done ? P.val : C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 44, fontWeight: 800, color: P.val, fontFamily: FONT}}>{done && S.on(cue) ? '✓' : ''}</div>
        <T s={40} w={700}>{t}</T>
        {!done && S.on('mean') ? <span style={{marginLeft: 'auto', fontFamily: FONT, fontWeight: 800, fontSize: 26, color: C.bg, background: C.slate, borderRadius: 8, padding: '4px 14px', opacity: S.lin('mean', 10)}}>later</span> : null}
      </div>
    </In>
  );
  const st = S.ease('state', 20);
  const ul = S.ease('easy', 22);
  return (
    <>
      <H color={C.blue}>One hope, half kept</H>
      <In at="hope" x={300} y={300} w={1320}><T s={30} w={600} c={C.dim}>In 1960, introducing grammars, a designer had hoped to describe a new language's</T></In>
      {row(370, 'legal programs', 'legal', true)}
      {row(490, 'their meanings', 'mean', false)}
      <Who x={300} y={604} at="hope" d={10}>John Backus, 1960, on Algol 58</Who>
      {S.on('state') ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: 690, textAlign: 'center', opacity: st, transform: `translateY(${(1 - st) * 20}px)`}}>
          <span style={{position: 'relative', fontFamily: MONO, fontWeight: 700, fontSize: 64, color: P.tok}}>
            formal syntax,
            <span style={{position: 'absolute', left: 0, bottom: -12, height: 7, borderRadius: 4, width: `${ul * 100}%`, background: P.val}} />
          </span>
          <span style={{fontFamily: FONT, fontStyle: 'italic', fontWeight: 400, fontSize: 64, color: C.slate, marginLeft: 30}}>informal semantics</span>
        </div>
      ) : null}
      <In at="easy" d={10} x={460} y={830} w={600}><T s={34} w={800} c={P.val}>the easy part</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S0101 Who reads a description
const Person: React.FC<{x: number; y: number; t: string; at: string; d: number}> = ({x, y, t, at, d}) => (
  <In at={at} d={d} x={x} y={y} w={220} from="pop">
    <svg width={220} height={110}>
      <circle cx={110} cy={36} r={26} fill={rgba(C.blue, 0.25)} stroke={C.blue} strokeWidth={4} />
      <path d="M62,108 Q62,70 110,70 Q158,70 158,108" fill={rgba(C.blue, 0.25)} stroke={C.blue} strokeWidth={4} />
    </svg>
    <T s={28} w={700} center>{t}</T>
  </In>
);
export const S0101: React.FC = () => {
  const S = useS();
  const cover = S.ease('a60', 26);
  const lines = [0.9, 0.7, 0.82, 0.55, 0.76, 0.64, 0.88, 0.5];
  return (
    <>
      <H color={C.blue}>Who reads a description</H>
      <In at="readers" x={330} y={430} w={240} h={300} from="pop">
        <div style={{width: '100%', height: '100%', borderRadius: 14, background: '#eef1f8', boxShadow: '0 20px 50px rgba(0,0,0,0.5)', padding: 24, boxSizing: 'border-box'}}>
          {[0.8, 0.6, 0.9, 0.5, 0.7, 0.85].map((w, i) => <div key={i} style={{height: 12, width: `${w * 100}%`, background: '#9aa3bd', borderRadius: 6, marginBottom: 22}} />)}
        </div>
      </In>
      <Person x={90} y={290} t="programmers" at="readers" d={8} />
      <Person x={560} y={290} t="implementers" at="readers" d={14} />
      <Person x={330} y={760} t="designers" at="readers" d={20} />
      {/* Algol 58 card */}
      <In at="a58" x={1000} y={300} w={640} h={560} from="right">
        <div style={{width: '100%', height: '100%', borderRadius: 18, background: '#e9ecf4', boxShadow: '0 20px 50px rgba(0,0,0,0.5)', padding: '28px 36px', boxSizing: 'border-box', position: 'relative'}}>
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 40, color: '#1a2140'}}>Algol 58</div>
          <div style={{fontFamily: FONT, fontWeight: 600, fontSize: 24, color: '#59607a', marginBottom: 20}}>its syntax, written as a grammar</div>
          {lines.map((w, i) => (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 14, marginBottom: 20}}>
              <div style={{height: 14, width: `${w * 85}%`, background: rgba(P.nt, 0.6), borderRadius: 7}} />
              {S.on('marks', i * 5) && [1, 3, 4, 6].includes(i) ? <span style={{fontFamily: FONT, fontWeight: 800, fontSize: 34, color: '#8a90a6', transform: `scale(${S.sp('marks', i * 5)})`}}>?</span> : null}
            </div>
          ))}
        </div>
      </In>
      {S.on('marks') ? <Illus x={1000} y={870} t="stylized" /> : null}
      {S.on('a60') ? (
        <div style={{position: 'absolute', left: lerp(1700, 1040, cover), top: 330, width: 640, height: 520, opacity: Math.min(1, cover * 2)}}>
          <div style={{width: '100%', height: '100%', borderRadius: 18, background: '#f7f8fc', boxShadow: '0 30px 60px rgba(0,0,0,0.6)', padding: '28px 36px', boxSizing: 'border-box', borderTop: `8px solid ${P.val}`}}>
            <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 40, color: '#1a2140'}}>Report on Algol 60</div>
            <div style={{fontFamily: FONT, fontStyle: 'italic', fontWeight: 500, fontSize: 27, color: '#3a4160', marginTop: 26, lineHeight: 1.4}}>“…the formulation of a clear and complete description was more important than any particular characteristic of the language.”</div>
            <div style={{fontFamily: FONT, fontWeight: 600, fontSize: 22, color: '#59607a', marginTop: 18}}>— Peter Naur, 1981, recalling Algol 58</div>
          </div>
          <div style={{position: 'absolute', right: -24, top: -28, transform: `rotate(8deg) scale(${S.sp('a60', 30)})`, fontFamily: FONT, fontWeight: 800, fontSize: 30, color: C.bg, background: P.val, borderRadius: 10, padding: '6px 18px', letterSpacing: 2}}>EDITOR</div>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0102 Three styles
const Page: React.FC<{k: string; c: string; children: React.ReactNode}> = ({k, c, children}) => (
  <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: '#f4f6fb', padding: '30px 40px', boxSizing: 'border-box', borderLeft: `12px solid ${c}`}}>
    <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 26, color: c, letterSpacing: 3, textTransform: 'uppercase'}}>{k}</div>
    {children}
  </div>
);
const PW = 760, PH = 560;
export const S0102: React.FC = () => {
  const S = useS();
  // fold travels from beyond the bottom-right corner to beyond the top-left
  const sm = (x: number) => x * x * (3 - 2 * x);
  const t1 = sm(S.lin('ref', 46)), t2 = sm(S.lin('formal', 46));
  const fold = (t: number): [number, number] => [lerp(1.25, -0.45, t), lerp(1.25, -0.45, t)];
  const ink = {fontFamily: FONT, color: '#1a2140'};
  const shut = S.ease('shut', 20);
  return (
    <>
      <H color={C.blue}>Three styles of description</H>
      <In at="tut" x={160} y={290} w={PW} h={PH} from="fade">
        <div style={{position: 'absolute', inset: 0, borderRadius: 16, boxShadow: '0 24px 60px rgba(0,0,0,0.55)'}} />
        <Page k="formal definition" c={P.nt}>
          <div style={{fontFamily: MONO, fontSize: 30, color: '#1a2140', marginTop: 34, lineHeight: 1.7}}>⟦E₁ + E₂⟧ρ = ⟦E₁⟧ρ ⊕ ⟦E₂⟧ρ<br />⟨S, σ⟩ → σ′  ⊢ {'{'}P{'}'} S {'{'}Q{'}'}</div>
          <div style={{position: 'absolute', right: 36, bottom: 30, transform: `rotate(-6deg) scale(${S.sp('formal', 26)})`, fontFamily: FONT, fontWeight: 800, fontSize: 28, color: P.val, border: `4px solid ${P.val}`, borderRadius: 10, padding: '6px 14px', opacity: S.on('formal', 26) ? 1 : 0}}>machine-checked ✓</div>
        </Page>
        {t2 < 1 ? (
          <Fx w={PW} h={PH} effects={t2 > 0 ? [pageTurn({foldPosition: fold(t2), foldRadius: 70, backPageOpacity: 0.2, paperColor: '#dde2ee'})] : []}>
            <Page k="reference manual" c={C.blue}>
              <div style={{fontFamily: MONO, fontSize: 30, color: '#1a2140', marginTop: 30}}>&lt;while-stmt&gt; ::= while &lt;expr&gt; do &lt;stmt&gt;</div>
              <div style={{...ink, fontSize: 26, marginTop: 22, lineHeight: 1.45}}>The statement is executed repeatedly as long as the expression is true.</div>
              <div style={{fontFamily: MONO, fontSize: 26, color: '#59607a', marginTop: 18}}>Example: while i &gt; 0 do i := i - 1</div>
            </Page>
          </Fx>
        ) : null}
        {t1 < 1 ? (
          <Fx w={PW} h={PH} effects={t1 > 0 ? [pageTurn({foldPosition: fold(t1), foldRadius: 70, backPageOpacity: 0.2, paperColor: '#dde2ee'})] : []}>
            <Page k="tutorial" c={P.val}>
              <div style={{...ink, fontSize: 30, fontWeight: 700, marginTop: 26}}>Try this first:</div>
              <div style={{fontFamily: MONO, fontSize: 30, color: '#1a2140', background: '#e2e7f2', borderRadius: 10, padding: '14px 20px', marginTop: 14, lineHeight: 1.5}}>sum := 0;<br />for i := 1 to 10 do<br />  sum := sum + i</div>
              <div style={{...ink, fontSize: 28, fontStyle: 'italic', color: '#3a4160', marginTop: 22}}>Now change it, and imitate.</div>
            </Page>
          </Fx>
        ) : null}
      </In>
      {S.on('tut') ? <Illus x={160} y={860} t="page contents: for example" /> : null}
      {S.on('drawers') ? <Divider x={1030} y0={280} y1={850} p={S.ease('drawers', 20)} left="form" right="meaning" /> : null}
      {['operational', 'denotational', 'axiomatic', 'attribute grammars'].map((t, i) => {
        const pp = S.sp('drawers', 10 + i * 6);
        if (!S.on('drawers', 10 + i * 6)) return null;
        const out = (1 - shut) * 46;
        return (
          <div key={t} style={{position: 'absolute', left: 1120 + out, top: 300 + i * 130, width: 600, height: 110, opacity: Math.min(1, pp * 1.5), borderRadius: 12, background: `linear-gradient(180deg, #3a4462, #2a3250)`, border: `3px solid ${rgba(C.slate, 0.6)}`, boxShadow: `${out / 3}px 10px 24px rgba(0,0,0,0.5)`, display: 'flex', alignItems: 'center', padding: '0 30px', boxSizing: 'border-box', gap: 20}}>
            <div style={{width: 70, height: 14, borderRadius: 7, background: C.slate}} />
            <T s={32} w={700} c={C.slate}>{t}</T>
          </div>
        );
      })}
      <In at="shut" d={14} x={1120} y={830} w={600}><T s={32} w={800} c={C.slate} center>the hard part</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S0103 Layers of syntax
const CW = 44 * 0.6;
type Piece = {t: string; i: number; to?: 'op' | 'a' | 'b'};
const ROWS: Piece[][] = [
  [{t: 'a', i: 0, to: 'a'}, {t: '+', i: 2, to: 'op'}, {t: 'b', i: 4, to: 'b'}],
  [{t: '(', i: 0}, {t: '+', i: 1, to: 'op'}, {t: 'a', i: 3, to: 'a'}, {t: 'b', i: 5, to: 'b'}, {t: ')', i: 6}],
  [{t: 'ADD', i: 0, to: 'op'}, {t: 'a', i: 4, to: 'a'}, {t: 'TO', i: 6}, {t: 'b', i: 9, to: 'b'}],
];
const TGT = {op: {x: 1400, y: 360}, a: {x: 1290, y: 520}, b: {x: 1510, y: 520}};
export const S0103: React.FC = () => {
  const S = useS();
  return (
    <>
      <H color={C.blue}>One intent, three spellings</H>
      {ROWS.map((row, r) => {
        const p = S.ease('merge', 34, r * 8);
        const y0 = 320 + r * 110;
        return (
          <React.Fragment key={r}>
            {row.map((pc, k) => {
              if (!S.on('three', r * 8)) return null;
              const x0 = 200 + pc.i * CW;
              const tgt = pc.to ? TGT[pc.to] : null;
              const a0 = S.lin('three', 10, r * 8);
              const orig = <div key={k} style={{position: 'absolute', left: x0, top: y0, fontFamily: MONO, fontWeight: 700, fontSize: 44, color: pc.to ? C.text : C.slate, opacity: a0 * (1 - 0.55 * p), whiteSpace: 'pre'}}>{pc.t}</div>;
              if (!tgt || p <= 0 || p >= 1) return orig;
              const x = lerp(x0, tgt.x - (pc.t.length * CW) / 2, p), y = lerp(y0, tgt.y - 30, p);
              return (
                <React.Fragment key={k}>
                  {orig}
                  <div style={{position: 'absolute', left: x, top: y, fontFamily: MONO, fontWeight: 700, fontSize: 44, color: P.ast, opacity: 1 - p * p, whiteSpace: 'pre'}}>{pc.t}</div>
                </React.Fragment>
              );
            })}
          </React.Fragment>
        );
      })}
      {S.on('merge', 30) ? (
        <>
          <Svg>
            <line x1={TGT.op.x} y1={TGT.op.y} x2={TGT.a.x} y2={TGT.a.y} stroke={P.ast} strokeWidth={4} opacity={S.lin('merge', 10, 30)} />
            <line x1={TGT.op.x} y1={TGT.op.y} x2={TGT.b.x} y2={TGT.b.y} stroke={P.ast} strokeWidth={4} opacity={S.lin('merge', 10, 30)} />
          </Svg>
          <TNode x={TGT.op.x} y={TGT.op.y} kind="ast">+</TNode>
          <TNode x={TGT.a.x} y={TGT.a.y} kind="ast">a</TNode>
          <TNode x={TGT.b.x} y={TGT.b.y} kind="ast">b</TNode>
          <In at="merge" d={40} x={1150} y={600} w={500}><T s={32} w={800} c={P.ast} center>abstract syntax</T></In>
        </>
      ) : null}
      {/* two layers */}
      <In at="lex" x={160} y={700} w={1600} h={110} from="left">
        <div style={{display: 'flex', alignItems: 'center', gap: 22, height: '100%', padding: '0 26px', borderRadius: 16, background: rgba(P.tok, 0.07), border: `2px solid ${rgba(P.tok, 0.4)}`}}>
          <T s={26} w={800} c={P.tok} style={{width: 230, letterSpacing: 2, textTransform: 'uppercase'}}>lexical</T>
          <T s={28} w={600} c={C.dim} style={{width: 330}}>characters → units</T>
          <Tok s={36}>{'<'}</Tok><Tok s={36}>{'<='}</Tok><Tok s={36}>{'<>'}</Tok>
          <T s={26} w={600} c={C.dim} style={{marginLeft: 10}}>three units, one first character</T>
        </div>
      </In>
      <In at="gram" x={160} y={830} w={1600} h={100} from="left">
        <div style={{display: 'flex', alignItems: 'center', gap: 22, height: '100%', padding: '0 26px', borderRadius: 16, background: rgba(P.nt, 0.07), border: `2px solid ${rgba(P.nt, 0.4)}`}}>
          <T s={26} w={800} c={P.nt} style={{width: 230, letterSpacing: 2, textTransform: 'uppercase'}}>grammar</T>
          <T s={28} w={600} c={C.dim} style={{width: 330}}>units → phrases</T>
          <div style={{display: 'flex', gap: 10, padding: '6px 12px', borderRadius: 12, border: `2.5px dashed ${P.nt}`}}><Tok s={32}>a</Tok><Tok s={32}>{'<='}</Tok><Tok s={32}>b</Tok></div>
          <T s={26} w={600} c={C.dim} style={{marginLeft: 10}}>a comparison</T>
        </div>
      </In>
      <In at="expr" x={1060} y={180} w={760}><T s={28} w={700} c={C.green}>Expressions first: the hardest part to describe.</T></In>
    </>
  );
};
