// Part 0, cold open: slides 8-1-1, 8-1-2, 8-1-3 and 8-2-1.
import React from 'react';
import {shine} from '@remotion/effects/shine';
import {C, FONT, MONO, rgba, useS, In, T, Svg, Ring} from '../kit';
import {Stamp} from '../kani';
import {Fx, Illus} from '../fx';
import {Src, Pane, Txt, geo, ly, mix, clamp01} from '../motifs';
import {ALIAS, Plinth, Dock} from '../motifs8';

// the aliasing harness with its two arrows to one box (8-1-1, reused in 8-1-2)
const AX = 120, AY = 210, AW = 840, AS = 28;
const Alias: React.FC<{arrows: number[]; at?: any}> = ({arrows, at = 0}) => {
  const g = geo(AS, true);
  const BX = 1200, BY = 360;
  return (
    <>
      <Src x={AX} y={AY} w={AW} s={AS} title="alias.rs · for example" lines={ALIAS} at={at} />
      {arrows.some(a => a > 0) ? <div style={{position: 'absolute', left: BX, top: BY, width: 220, height: 120, boxSizing: 'border-box', borderRadius: 16, border: `3px solid ${C.text}`, background: C.panel, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 32, color: C.text, opacity: Math.max(...arrows)}}>x: u32</div> : null}
      <Svg>
        {[4, 5].map((line, i) => {
          const p = arrows[i];
          if (!p) return null;
          const y0 = AY + ly(AS, line) + g.lh / 2, x0 = AX + g.padL + 31 * g.cw + 10;
          const x1 = BX - 6, y1 = BY + 40 + i * 40;
          const len = 900;
          return <path key={i} d={`M${x0},${y0} C ${x0 + 160},${y0} ${x1 - 160},${y1} ${x1},${y1}`} fill="none" stroke={C.amber} strokeWidth={5} strokeDasharray={len} strokeDashoffset={len * (1 - p)} />;
        })}
      </Svg>
      {[0, 1].map(i => arrows[i] > 0.9 ? <div key={i} style={{position: 'absolute', left: AX + g.padL + 4 * g.cw - 4, top: AY + ly(AS, 4 + i), width: 5 * g.cw + 8, height: g.lh, borderRadius: 6, border: `2px solid ${C.amber}`}} /> : null)}
    </>
  );
};

// ---------------------------------------------------------------- 8-1-1 · Two mutable references
export const S0001: React.FC = () => {
  const S = useS();
  return (
    <>
      <Alias arrows={[S.ease('arrows', 18), S.ease('arrows', 18, 14)]} at="code" />
      <Illus x={AX} y={AY - 46} t="for example" at="code" />
      <In at="rule" x={1040} y={560} w={760} from="up">
        <div style={{background: rgba(C.amber, 0.12), border: `3px solid ${C.amber}`, borderRadius: 14, padding: '14px 22px', fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.text}}>two live <span style={{fontFamily: MONO, color: C.amber}}>&amp;mut</span> to one place = <span style={{color: C.amber}}>undefined behaviour</span></div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- 8-1-2 · Pause beat 1, then the answer (shine)
export const S0002: React.FC = () => {
  const S = useS();
  const sh = S.on('stamp') ? clamp01((S.f - S.at('stamp', 14)) / 34) : 0;
  return (
    <>
      <Alias arrows={[1, 1]} />
      <In at="q" x={1040} y={200} w={640} from="fade" out="run"><T s={44} w={800}>Does Kani flag it?</T></In>
      <Ring x={1760} y={250} />
      <Pane x={1040} y={560} w={780} title="kani alias.rs" term at="run" s={22}>
        <Txt s={22} lines={[{t: 'SUMMARY:', c: C.text}, {t: ' ** 0 of 35 failed', c: C.green}]} />
      </Pane>
      {S.on('stamp') ? (
        <Fx x={1030} y={740} w={700} h={130} effects={sh > 0 && sh < 1 ? [shine({progress: sh, angle: 22, coreIntensity: 0.8, haloIntensity: 0.5, coreSigma: 40, haloSigma: 140})] : []}>
          <Stamp x={14} y={22} ok at="stamp" s={36} />
        </Fx>
      ) : null}
      <In at="stamp" d={40} x={1040} y={890} w={780} from="up"><T s={28} w={600} c={C.dim}>the aliasing rule isn't one of the checks</T></In>
    </>
  );
};

// ---------------------------------------------------------------- 8-1-3 · Title: the plinth
export const S0003: React.FC = () => {
  const S = useS();
  const show = S.lin('lift', 14);
  const line = S.ease('lift', 24, 30);
  const dk = S.ease('title', 30, 6);
  const ttl = S.sp('title');
  return (
    <>
      <div style={{opacity: show}}>
        <Plinth x={mix(610, 1690, dk)} y={mix(400, 850, dk)} scale={mix(1, 0.3, dk)} grow={[]} labels={false} />
        {line > 0 && dk < 0.05 ? <div style={{position: 'absolute', left: 590, top: 400 + 330 + 10, width: 740 * line, height: 4, borderRadius: 2, background: C.gold}} /> : null}
        <In at="lift" d={40} x={610} y={770} w={700} from="fade" out="title"><T s={30} w={700} c={C.gold} center>every verdict stands on conditions</T></In>
      </div>
      {S.on('title') ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: 380, textAlign: 'center', opacity: Math.min(1, ttl * 1.6), transform: `translateY(${(1 - ttl) * 30}px)`}}>
          <T s={120} w={800} center lh={1}>On One Condition</T>
          <T s={40} w={600} c={C.dim} center style={{marginTop: 20}}>Model-Checked Rust · video 8</T>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- 8-2-1 · What to carry in: four Polaroids
const Photo: React.FC<{k: number}> = ({k}) => {
  if (k === 0) return <div style={{padding: 26, fontFamily: MONO, fontSize: 21, color: C.text, lineHeight: 1.6}}><span style={{color: C.teal, fontWeight: 700}}>#[kani::proof]</span><br />let x: u32 =<br />&nbsp;&nbsp;<span style={{color: C.violet, fontWeight: 700}}>kani::any()</span>;</div>;
  if (k === 1) return <div style={{padding: 22, display: 'flex', flexDirection: 'column', gap: 10}}>{[['SUCCESS', C.green], ['FAILURE', C.red], ['UNREACHABLE', C.amber], ['UNDETERMINED', C.amber]].map(([t, c]) => <div key={t} style={{fontFamily: MONO, fontSize: 20, fontWeight: 700, color: c, border: `2px solid ${c}`, borderRadius: 99, padding: '3px 12px', textAlign: 'center', background: rgba(c, 0.12)}}>{t}</div>)}</div>;
  if (k === 2) return <div style={{padding: 22, position: 'relative', height: '100%', boxSizing: 'border-box'}}>
    <svg width={270} height={170}><path d="M40,140 C 40,30 230,30 230,120" fill="none" stroke={C.gold} strokeWidth={6} /><polygon points="230,140 218,112 242,112" fill={C.gold} /><line x1={160} y1={30} x2={160} y2={80} stroke={C.red} strokeWidth={6} /></svg>
    <div style={{fontFamily: MONO, fontSize: 18, color: C.red, fontWeight: 700}}>unwinding assertion</div>
  </div>;
  return <div style={{padding: 26, fontFamily: MONO, fontSize: 21, color: C.amber, lineHeight: 1.5}}>&quot;… is not currently supported by Kani&quot;<div style={{marginTop: 18, color: C.dim, fontSize: 18}}>assert(false) if reached</div></div>;
};
export const S0004: React.FC = () => {
  const S = useS();
  const keys = ['p1', 'p2', 'p3', 'p4'];
  const caps = ['a harness, every input', 'checks, and four results', 'loops are bounded', 'unsupported lines'];
  return (
    <>
      <In at={0} x={100} y={130} from="left"><T s={44} w={800}>Four things to carry in</T></In>
      {keys.map((k, i) => {
        if (!S.on(k)) return null;
        const drop = S.sp(k);
        const dev = S.lin(k, 40, 8);
        return (
          <div key={k} style={{position: 'absolute', left: 130 + i * 420, top: 280 + (1 - drop) * -60, width: 360, height: 440, transform: `rotate(${[-3, 2, -2, 3][i]}deg)`, opacity: Math.min(1, drop * 1.5), background: '#f5f2ea', borderRadius: 6, boxShadow: '0 18px 40px rgba(0,0,0,0.55)'}}>
            <div style={{position: 'absolute', left: 20, top: 20, width: 320, height: 320, background: '#15171c', overflow: 'hidden'}}>
              <div style={{opacity: dev}}><Photo k={i} /></div>
              <div style={{position: 'absolute', inset: 0, background: '#8d8f94', opacity: 1 - dev}} />
            </div>
            <div style={{position: 'absolute', left: 20, right: 20, top: 362, textAlign: 'center', fontFamily: FONT, fontSize: 26, fontWeight: 700, color: '#2a2d35'}}>{caps[i]}</div>
          </div>
        );
      })}
      <Dock n={0} />
    </>
  );
};
