// Part 4, close: slides 8-15-1, 8-16-1, 8-17-1, 8-17-2 and 8-18-1.
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, T, Svg} from '../kit';
import {Stamp} from '../kani';
import {Illus} from '../fx';
import {Src, Pane, Txt, Cap, geo, ly, mix, clamp01} from '../motifs';
import {ASSUME, RATING, PILLARS, PILLAR_C, Plinth, Dock} from '../motifs8';

// ---------------------------------------------------------------- 8-15-1 · Finding a soundness bug
export const S0401: React.FC = () => {
  const S = useS();
  const up = S.sp('card');
  return (
    <>
      <In at="card" x={100} y={130} from="left"><T s={44} w={800}>Finding a soundness bug</T></In>
      <div style={{position: 'absolute', left: 560, top: 240 + (1 - up) * 120, width: 800, height: 430, opacity: Math.min(1, up * 1.5), borderRadius: 18, background: C.panel, border: `2px solid ${C.line}`, boxShadow: '0 24px 60px rgba(0,0,0,0.5)', padding: 30, boxSizing: 'border-box', color: C.text}}>
        <T s={34} w={800}>Bug report</T>
        <div style={{marginTop: 14, display: 'inline-block', fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.bg, background: C.red, borderRadius: 999, padding: '4px 16px'}}>[F] Soundness</div>
        {['Kani said SUCCESSFUL', 'but the code has a bug: a false negative', 'steps to reproduce:'].map((t, i) => <T key={t} s={24} w={600} c={C.dim} style={{marginTop: 14}}>{t}</T>)}
      </div>
      <In at="card" d={30} x={1180} y={540} from="pop">
        <div style={{transform: 'rotate(5deg)', width: 300, borderRadius: 8, background: '#111318', border: `2px solid ${C.teal}`, padding: '10px 14px', fontFamily: MONO, fontSize: 17, color: C.text, boxShadow: '0 12px 30px rgba(0,0,0,0.5)'}}>
          <div style={{color: C.teal}}>#[kani::proof]</div><div>fn smallest() {'{ … }'}</div>
        </div>
        <T s={20} w={700} c={C.teal} style={{marginTop: 10, width: 320}}>the smallest harness that shows it</T>
      </In>
      <Cap at="card" d={50} y={760} s={34}>the one bug a verifier must not have</Cap>
      <Dock n={6} />
    </>
  );
};

// ---------------------------------------------------------------- 8-16-1 · Reading a verdict: the plinth, full size
const FROM = ['Not checked', 'A few more conditions', 'Sound, but imprecise', 'Unsupported, but only if reached', 'Where Kani stops instead', 'What Kani replaces'];
export const S0402: React.FC = () => {
  const S = useS();
  const g = S.ease('plinth', 30);
  const keys = ['p1', 'p2', 'p3', 'p4', 'p5', 'p6'];
  const lit = keys.map((k, i) => (S.on(k) ? i : -1)).filter(i => i >= 0);
  const glow = keys.map(k => (S.on(k) ? Math.max(0.15, 1 - S.lin(k, 30)) : 0));
  return (
    <>
      <In at="plinth" x={100} y={130} from="left"><T s={44} w={800}>What a verdict stands on</T></In>
      <Plinth x={mix(1690, 200, g)} y={mix(850, 280, g)} scale={mix(0.3, 1.15, g)} grow={[1, 1, 1, 1, 1, 1]} lit={lit} glow={glow} labels={g > 0.8} />
      {keys.map((k, i) => S.on(k) ? (
        <div key={k} style={{position: 'absolute', left: 1080, top: 260 + i * 100, width: 740, opacity: S.lin(k, 10), display: 'flex', alignItems: 'center', gap: 16}}>
          <div style={{width: 14, height: 60, borderRadius: 4, background: PILLAR_C[i]}} />
          <div>
            <T s={28} w={800} c={C.text}>{PILLARS[i]}</T>
            <T s={18} w={600} c={C.dim} style={{opacity: 1 - S.lin(k, 20, 60)}}>from: {FROM[i]}</T>
          </div>
        </div>
      ) : null)}
    </>
  );
};

// ---------------------------------------------------------------- 8-17-1 · Epilogue: assume(false)
export const S0403: React.FC = () => {
  const S = useS();
  const s = 26, g = geo(s, true), X = 100, Y = 240;
  const LX = 200, LW = 1400, LY = 700;
  const lx = (v: number) => LX + (v / 255) * LW;
  const grey = S.lin('grey', 14);
  return (
    <>
      <In at="label" x={100} y={130} from="left"><T s={44} w={800}>Two questions people ask <span style={{color: C.dim, fontWeight: 600}}>· 1</span></T></In>
      <Src x={X} y={Y} w={820} s={s} title="cover_assume.rs · for example" lines={ASSUME.map((l, i) => ({...l, c: i >= 2 && grey > 0.5 && !(i === 2 && S.on('cover')) ? C.dim : undefined}))} at="label" hl={[{at: 'ranges', a: 2, b: 2, until: 'grey'}, {at: 'cover', a: 3, b: 3, c: C.amber}]} />
      {grey > 0 ? [2, 3].map(i => (
        <div key={i} style={{position: 'absolute', left: X + 820 + 16, top: Y + ly(s, i) + 4, opacity: grey, fontFamily: MONO, fontSize: 20, fontWeight: 700, color: i === 2 && S.on('cover') ? C.amber : C.dim}}>UNREACHABLE</div>
      )) : null}
      {/* the two ranges on 0..255 never overlap */}
      <In at="ranges" x={0} y={0} from="fade">
        <Svg>
          <line x1={LX} y1={LY} x2={LX + LW} y2={LY} stroke={C.line} strokeWidth={5} />
          {[0, 100, 200, 255].map(v => <g key={v}><line x1={lx(v)} y1={LY - 10} x2={lx(v)} y2={LY + 10} stroke={C.dim} strokeWidth={3} /><text x={lx(v)} y={LY + 44} fill={C.dim} fontFamily={MONO} fontSize={24} textAnchor="middle">{v}</text></g>)}
          <rect x={lx(0)} y={LY - 70} width={lx(99) - lx(0)} height={26} rx={8} fill={rgba(C.blue, 0.6)} />
          <rect x={lx(201)} y={LY - 40} width={lx(255) - lx(201)} height={26} rx={8} fill={rgba(C.violet, 0.6)} />
          <text x={lx(0)} y={LY - 80} fill={C.blue} fontFamily={MONO} fontSize={24}>x &lt; 100</text>
          <text x={lx(201)} y={LY - 50} fill={C.violet} fontFamily={MONO} fontSize={24}>x &gt; 200</text>
        </Svg>
      </In>
      <In at="ranges" d={20} x={lx(120)} y={LY - 120} from="fade"><T s={26} w={800} c={C.red}>overlap: none</T></In>
      {/* the hollow stamp */}
      {S.on('grey') ? <div style={{position: 'absolute', left: 1130, top: 250, opacity: S.lin('grey', 12, 10), border: `4px solid ${C.green}`, borderRadius: 12, padding: '10px 20px', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: rgba(C.green, 0.55), transform: 'rotate(-3deg)'}}>VERIFICATION:- SUCCESSFUL</div> : null}
      <In at="grey" d={24} x={1130} y={340} w={600} from="up"><T s={26} w={700} c={C.dim}>successful, and checked nothing</T></In>
      <In at="cover" d={20} x={1130} y={420} w={640} from="up"><span style={{fontFamily: MONO, fontSize: 20, color: C.amber}}> ** 0 of 1 cover properties satisfied (1 unreachable)</span><T s={26} w={800} c={C.amber} style={{marginTop: 8}}>you've assumed too much</T></In>
      <Dock n={6} />
    </>
  );
};

// ---------------------------------------------------------------- 8-17-2 · Epilogue: the orphan rule (customs)
const Crate: React.FC<{x: number; t: string}> = ({x, t}) => (
  <div style={{position: 'absolute', left: x, top: 230, width: 360, height: 190, boxSizing: 'border-box', borderRadius: 8, background: `repeating-linear-gradient(0deg, #8a6a3e 0 44px, #6b4a2e 44px 48px)`, border: '6px solid #5a3d24', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 34, fontWeight: 700, color: '#f3e6c8', textShadow: '0 2px 0 rgba(0,0,0,0.5)'}}>{t}</div>
);
export const S0404: React.FC = () => {
  const S = useS();
  const push = S.ease('crates', 30, 30);
  const stop = Math.min(push, 0.62);
  const bar = S.lin('barrier', 10);
  return (
    <>
      <In at="crates" x={100} y={130} from="left"><T s={44} w={800}>Two questions people ask <span style={{color: C.dim, fontWeight: 600}}>· 2</span></T></In>
      <In at="crates" x={0} y={0} from="fade"><Crate x={140} t="your crate" /><Crate x={1220} t="std" /></In>
      <Svg>{S.on('crates') ? <line x1={900} y1={210} x2={900} y2={450} stroke={C.gold} strokeWidth={6} strokeDasharray="18 12" opacity={S.lin('crates', 10)} /> : null}</Svg>
      <In at="crates" d={4} x={840} y={176} w={120} from="fade"><T s={20} w={800} c={C.gold} center>customs</T></In>
      {S.on('crates', 20) ? <div style={{position: 'absolute', left: mix(320, 1000, stop), top: 286, transform: 'translateX(-50%)', fontFamily: MONO, fontSize: 20, color: C.text, background: C.panel2, border: `2px solid ${C.violet}`, borderRadius: 10, padding: '8px 12px', whiteSpace: 'nowrap', opacity: S.lin('crates', 10, 20)}}>impl kani::Arbitrary for Ipv4Addr</div> : null}
      {bar > 0 ? <div style={{position: 'absolute', left: 870, top: 240, width: 60, height: 190, opacity: bar, background: `repeating-linear-gradient(135deg, ${C.red} 0 14px, #f3efe6 14px 28px)`, borderRadius: 6}} /> : null}
      <In at="barrier" d={6} x={600} y={470} w={1260} from="up"><span style={{fontFamily: MONO, fontSize: 17, color: C.red, whiteSpace: 'nowrap'}}>error[E0117]: only traits defined in the current crate can be implemented for types defined outside of the crate</span></In>
      <In at="barrier" d={30} x={600} y={516} w={1000} from="up"><T s={24} w={700} c={C.dim}>Rust's orphan rule: not your trait, not your type</T></In>
      <Src x={100} y={500} w={460} s={18} title="the docs' Rating" lines={RATING} at="fn" />
      <In at="fn" d={10} x={600} y={600} w={700} from="up"><T s={26} w={800}>a plain function that builds the value</T></In>
      {['One', 'Two', 'Three'].map((v, i) => (
        <In key={v} at="covers" d={i * 10} x={600} y={680 + i * 56} from="left">
          <span style={{fontFamily: MONO, fontSize: 22, color: C.text}}>kani::cover!(matches!(r, Rating::{v}))</span>
          <span style={{fontFamily: MONO, fontSize: 22, color: C.green, fontWeight: 700, marginLeft: 20}}>SATISFIED</span>
        </In>
      ))}
      <Dock n={6} />
    </>
  );
};

// ---------------------------------------------------------------- 8-18-1 · Outro
export const S0405: React.FC = () => {
  const S = useS();
  const lines: [string, string, number[]][] = [['r1', 'checked: the default list, plus two opt-in checks; leaks only on request', [1, 0]], ['r2', "not checked: aliasing, races, the ABI; and undefined behaviour voids every verdict", [0, 4]], ['r3', 'modelled: approximated maths, unsupported lines that fail if reached, overrides, a few refusals', [2, 3, 5]]];
  const glow = PILLARS.map((_, i) => {
    let g = 0;
    lines.forEach(([k, , ps]) => { if (ps.includes(i) && S.on(k)) g = Math.max(g, 1 - S.lin(k, 40, 10)); });
    return g;
  });
  const ans = S.sp('answer');
  const mv = S.ease('answer', 26);
  return (
    <>
      {lines.map(([k, t], i) => (
        <In key={k} at={k} x={100} y={200 + i * 130} w={880} from="left" out="answer">
          <div style={{borderLeft: `6px solid ${[C.green, C.red, C.violet][i]}`, paddingLeft: 20}}><T s={30} w={600} lh={1.3}>{t}</T></div>
        </In>
      ))}
      <Plinth x={mix(1080, 610, mv)} y={mix(230, 200, mv)} scale={mix(1, 1, mv)} grow={[1, 1, 1, 1, 1, 1]} glow={glow} labels={false} />
      {S.on('answer') ? (
        <div style={{position: 'absolute', left: 180, top: 620, width: 1560, padding: '30px 50px', boxSizing: 'border-box', borderRadius: 30, background: rgba(C.bg, 0.95), border: `4px solid ${C.gold}`, textAlign: 'center', opacity: Math.min(1, ans * 1.6), transform: `scale(${0.92 + 0.08 * ans})`}}>
          <T s={40} w={800} center lh={1.25}>A Kani verdict is true on one condition: that nothing in your program lies outside what Kani models. Knowing that edge is part of using it.</T>
          <T s={28} w={600} c={C.dim} center style={{marginTop: 16}}>Model-Checked Rust · video 8</T>
        </div>
      ) : null}
    </>
  );
};
