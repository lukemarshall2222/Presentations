// Chapters 0 and 1: cold open; from a name to a value.
import React from 'react';
import {filmBurn} from '@remotion/effects/film-burn';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, Arrow} from '../kit';
import {Foot} from '../lib';
import {Fx, Illus, Who, lerp, clamp01, FC} from '../motifs';

// ---------------------------------------------------------------- S0001 Pieces of coding
const Page: React.FC<{x: number; y: number; children?: React.ReactNode}> = ({x, y, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 520, height: 600, borderRadius: 10, background: '#efe6cf', boxShadow: '0 20px 40px rgba(0,0,0,0.5)', backgroundImage: 'repeating-linear-gradient(transparent 0 38px, rgba(90,110,160,0.35) 38px 40px)'}}>{children}</div>
);
const Scrawl: React.FC<{y: number; w: number; c?: string; o?: number}> = ({y, w, c = '#3a3550', o = 1}) => (
  <div style={{position: 'absolute', left: 40, top: y, width: w, height: 6, borderRadius: 4, background: c, opacity: o}} />
);
const BLOCK = [300, 220, 340, 260, 180];
export const S0001: React.FC = () => {
  const S = useS();
  const burn = S.on('cut', 30) ? 0 : 0.3 * (1 - S.ease('film', 80));
  const slide = S.ease('cut', 34);
  const bx = lerp(180, 900, slide), by = lerp(300, 420, slide);
  const press = (k: number) => S.on('press', k * 28);
  const lit = (k: number) => (S.on('press', k * 28) ? clamp01((S.f - S.at('press', k * 28)) / 14) : 0);
  const lastPress = [0, 1, 2].filter(k => press(k)).length;
  const sweep = lastPress ? lit(lastPress - 1) : 0;
  return (
    <>
      <Fx w={1920} h={1080} effects={[filmBurn({progress: burn, center: [0.35, 0.45], seed: 7})]}>
        <div style={{position: 'absolute', inset: 0, background: C.bg}} />
        <Page x={140} y={230}>
          <Scrawl y={34} w={380} /><Scrawl y={74} w={300} />
          {[0, 1, 2, 3, 4].map(i => <Scrawl key={i} y={114 + i * 40} w={BLOCK[i]} o={slide > 0 ? 0.25 : 1} />)}
          <Scrawl y={354} w={420} /><Scrawl y={394} w={260} />
        </Page>
        <Page x={860} y={230}>
          <Scrawl y={34} w={260} /><Scrawl y={74} w={400} /><Scrawl y={434} w={320} /><Scrawl y={474} w={380} />
        </Page>
        <T s={24} w={700} c={C.dim} style={{position: 'absolute', left: 140, top: 850}}>notebook A</T>
        <T s={24} w={700} c={C.dim} style={{position: 'absolute', left: 860, top: 850}}>notebook B</T>
      </Fx>
      {S.on('cut') ? (
        <div style={{position: 'absolute', left: bx, top: by, width: 440, height: 220, borderRadius: 10, border: `3px dashed ${C.blue}`, background: rgba('#efe6cf', 0.96), boxShadow: `0 ${20 * (1 - Math.abs(slide - 0.5) * 2)}px 30px rgba(0,0,0,0.5)`}}>
          {BLOCK.map((w, i) => <div key={i} style={{position: 'absolute', left: 30, top: 24 + i * 38, width: w, height: 6, borderRadius: 4, background: lastPress && (i / 5) < sweep ? C.blue : '#3a3550'}} />)}
        </div>
      ) : null}
      <In at="name" x={1420} y={420} from="left">
        <div style={{padding: '10px 22px', borderRadius: 12, background: C.gold, fontFamily: MONO, fontWeight: 800, fontSize: 34, color: C.bg}}>getch</div>
        <T s={24} w={600} c={C.dim} style={{marginTop: 8}}>a name for the piece</T>
      </In>
      <In at="press" d={-12} x={1440} y={560} from="pop">
        <div style={{width: 110, height: 110, borderRadius: 60, border: `4px solid ${C.green}`, background: rgba(C.green, press(0) && sweep < 1 ? 0.4 : 0.15), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 28, color: C.text}}>call</div>
      </In>
      {[0, 1, 2].map(k => press(k) ? (
        <T key={k} s={28} w={800} c={C.blue} style={{position: 'absolute', left: 1580, top: 560 + k * 44, opacity: S.lin('press', 10, k * 28)}}>activation {k + 1}</T>
      ) : null)}
      <Illus x={140} y={190} t="illustration" />
    </>
  );
};

// ---------------------------------------------------------------- S0002 An afterthought
export const S0002: React.FC = () => {
  const S = useS();
  const fan = S.ease('fan', 30);
  const pulse = 0.6 + 0.4 * Math.sin(S.f / 6);
  return (
    <>
      <In at="q1" x={120} y={250} w={820}>
        <T s={34} w={600} lh={1.35} style={{fontStyle: 'italic'}}>“We really did not understand the implications of recursion, or its value, at the ALGOL 60 meeting in Paris. McCarthy did, but the rest of us didn't.”</T>
      </In>
      <Who x={120} y={470} at="q1" d={10}>Alan Perlis, 1978</Who>
      <In at="q2" x={120} y={560} w={820}>
        <T s={30} w={600} lh={1.35} c={C.slate} style={{fontStyle: 'italic'}}>“… we had a clear plan for such a compiler, including block structure, including storage allocation even for recursive situations.”</T>
      </In>
      <Who x={120} y={720} at="q2" d={10}>F. L. Bauer, 1981</Who>
      {S.on('fan', -30) ? [2, 1, 0].map(k => {
        const off = k * 70 * fan;
        return (
          <div key={k} style={{position: 'absolute', left: 1120 + off, top: 300 + off, width: 520, opacity: k === 0 ? 1 : 0.55 * fan, borderRadius: 16, border: `3px solid ${C.blue}`, background: rgba('#0f1630', 0.92), padding: '18px 24px', boxShadow: '0 16px 36px rgba(0,0,0,0.5)'}}>
            <T s={28} w={800} c={C.blue} mono>procedure P</T>
            <div style={{display: 'flex', gap: 14, alignItems: 'center', marginTop: 14}}>
              <T s={28} w={700} mono>n :</T>
              <div style={{width: 90, height: 52, borderRadius: 8, border: `2.5px dashed ${C.amber}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 34, color: C.amber, opacity: S.on('fan', 20) ? pulse : 0.3}}>?</div>
            </div>
            <T s={22} w={600} c={C.dim} style={{marginTop: 10}}>{k === 0 ? 'running' : `also running (${k + 1})`}</T>
          </div>
        );
      }) : null}
      <Foot at="fan" d={45} y={930} s={34} c={C.text}>Where do its variables live?</Foot>
    </>
  );
};

// ---------------------------------------------------------------- S0101 Three questions
export const S0101: React.FC = () => {
  const S = useS();
  const v = S.on('val', 30) ? 42 : 41;
  const pick = S.ease('decl', 24);
  return (
    <>
      <H color={FC.scope}>Three questions</H>
      <In at="name" x={760} y={250}>
        <div style={{padding: '12px 26px', borderRadius: 12, background: '#0d1328', border: `2px solid ${rgba(C.slate, 0.5)}`, fontFamily: MONO, fontSize: 36, color: C.text, whiteSpace: 'pre'}}>
          <span style={{color: FC.scope, fontWeight: 800}}>x</span> := x + 1
        </div>
      </In>
      {[{x: 220, t: 'procedure draw', d: 'var x : real', s: 'a coordinate'}, {x: 1200, t: 'procedure parse', d: 'var x : symbol', s: 'a grammar symbol'}].map((p, i) => (
        <In key={i} at="decl" d={-8 + i * 4} x={p.x} y={440} w={500}>
          <div style={{borderRadius: 14, border: `2.5px solid ${i === 0 ? rgba(FC.scope, 0.4 + 0.6 * pick) : rgba(C.slate, 0.4)}`, background: '#0f1630', padding: '14px 22px', opacity: i === 1 ? 1 - 0.55 * pick : 1}}>
            <T s={24} w={700} c={C.dim} mono>{p.t}</T>
            <T s={32} w={800} mono style={{marginTop: 6}}>{p.d}</T>
            <T s={22} w={600} c={C.dim} style={{marginTop: 4}}>{p.s}</T>
          </div>
        </In>
      ))}
      <Svg>
        <Arrow x1={800} y1={318} x2={470} y2={436} at="decl" d={14} color={FC.scope} bend={-40} />
        <Arrow x1={470} y1={590} x2={560} y2={700} at="loc" color={FC.loc} bend={20} />
      </Svg>
      <In at="loc" d={8} x={520} y={700}>
        <div style={{width: 170, height: 90, borderRadius: 10, border: `3px solid ${FC.loc}`, background: rgba(FC.loc, 0.15), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 44, color: S.on('val') ? FC.val : C.dim}}>{S.on('val') ? v : ''}</div>
        <T s={22} w={700} mono c={C.blue} style={{marginTop: 6, opacity: S.on('val', 30) && !S.on('val', 60) ? 0.5 + 0.5 * Math.cos((S.f - S.at('val', 30)) / 3) : 1}}>address 1040</T>
      </In>
      <In at="val" x={760} y={720}><T s={28} w={700} c={FC.val}>the value changes; the location does not</T><Illus x={0} y={50} /></In>
      <In at="name" d={10} x={220} y={900} w={1500}>
        <div style={{display: 'flex', gap: 20, alignItems: 'center', fontFamily: FONT, fontSize: 30, fontWeight: 800}}>
          <span>name</span>
          {[['scope', FC.scope, 'decl'], ['activation', FC.loc, 'loc'], ['state', FC.val, 'val']].map(([t, c, k], i) => (
            <span key={i} style={{display: 'flex', gap: 20, alignItems: 'center', opacity: S.on(k as string) ? 1 : 0.15}}>
              <span style={{color: c as string}}>— {t} →</span><span>{['declaration', 'location', 'value'][i]}</span>
            </span>
          ))}
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0102 Three different times
const ZONES = [{t: 'compile time', c: FC.scope, a: 'name → declaration'}, {t: 'activation time', c: FC.loc, a: 'declaration → location'}, {t: 'run time', c: FC.val, a: 'location → value'}];
export const S0102: React.FC = () => {
  const S = useS();
  const fan = S.ease('fan', 30);
  return (
    <>
      <H color={FC.loc}>Three different times</H>
      {ZONES.map((z, i) => (
        <In key={i} at="zones" d={i * 6} x={160 + i * 540} y={270} w={520}>
          <div style={{height: 230, borderRadius: 16, border: `2px solid ${rgba(z.c, 0.5)}`, background: rgba(z.c, 0.06)}}>
            <T s={28} w={800} c={z.c} style={{padding: '14px 20px'}}>{z.t}</T>
          </div>
        </In>
      ))}
      {ZONES.map((z, i) => {
        if (!S.on('pins', i * 18)) return null;
        const p = S.sp('pins', i * 18);
        return (
          <div key={i} style={{position: 'absolute', left: 190 + i * 540, top: lerp(160, 380, p), padding: '10px 18px', borderRadius: 10, background: rgba(z.c, 0.2), border: `2.5px solid ${z.c}`, fontFamily: FONT, fontWeight: 800, fontSize: 28, color: C.text, opacity: Math.min(1, p * 1.5)}}>{z.a}</div>
        );
      })}
      <In at="fan" x={240} y={640}>
        <div style={{padding: '12px 22px', borderRadius: 12, border: `2.5px solid ${C.slate}`, background: '#0f1630', fontFamily: MONO, fontSize: 30, fontWeight: 700}}>{'var n'}</div>
        <T s={22} w={600} c={C.dim} style={{marginTop: 6}}>one declaration</T>
      </In>
      <Svg>
        {[0, 1, 2].map(k => <Arrow key={k} x1={420} y1={668} x2={860} y2={600 + k * 110} at="fan" d={10 + k * 8} color={FC.loc} bend={k === 1 ? 0 : (k - 1) * 30} />)}
      </Svg>
      {[0, 1, 2].map(k => S.on('fan', 18 + k * 8) ? (
        <div key={k} style={{position: 'absolute', left: 880, top: 568 + k * 110, display: 'flex', alignItems: 'center', gap: 20, opacity: S.lin('fan', 10, 18 + k * 8)}}>
          <div style={{width: 120, height: 66, borderRadius: 8, border: `3px solid ${FC.loc}`, background: rgba(FC.loc, 0.15), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 32, color: FC.val}}>{3 - k}</div>
          <T s={26} w={700} c={C.dim} mono>in the activation f({3 - k})</T>
        </div>
      ) : null)}
      <Foot at="fan" d={50} y={940} s={30} c={C.text}>One local variable, a different location in every live activation.</Foot>
      <div style={{position: 'absolute', opacity: fan * 0}} />
    </>
  );
};
