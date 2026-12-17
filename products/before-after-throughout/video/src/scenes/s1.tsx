// Scenes for section 1: Ground rules (S1-1 two builds, with pixel-dissolve; S1-2 the two doors)
import React from 'react';
import {pixelDissolve} from '@remotion/effects/pixel-dissolve';
import {C, FONT, MONO, rgba, useS, In, H, Chip, Svg, Arrow} from '../kit';
import {CodeCard, paintRust, MODE} from '../creusot';
import {Fx, Illus} from '../fx';
import {Report, ProverBox, txt, lerp, clamp01, bell, Cap, mo, Lab} from '../motifs';

const TWICE: {t: string; m: 'c' | 'h' | 'k'; g?: 'L' | 'R' | 'P'}[] = [
  {t: '#[logic]', m: 'h', g: 'L'},
  {t: 'fn double(x: Int) -> Int { x + x }', m: 'h', g: 'L'},
  {t: '', m: 'c', g: 'L'},
  {t: '#[requires(x < 100u32)]', m: 'k', g: 'R'},
  {t: '#[ensures(result@ == double(x@))]', m: 'k', g: 'R'},
  {t: 'fn twice(x: u32) -> u32 {', m: 'c'},
  {t: '    let y = x * 2;', m: 'c'},
  {t: '    proof_assert!(y@ == x@ + x@);', m: 'h', g: 'P'},
  {t: '    y', m: 'c'},
  {t: '}', m: 'c'},
];

export const F03: React.FC = () => {
  const S = useS();
  const s = 28, lh = s * 1.45, pad = s * 0.5;
  // dissolve windows (frames), one per group
  const win = {R: [S.at('12.64s'), 45], P: [S.at('15.04s'), 40], L: [S.at('17.28s'), 45]} as Record<string, [number, number]>;
  const prog = (g: string) => clamp01((S.f - win[g][0]) / win[g][1]);
  const close = S.ease('20.20s', 22);
  const two = S.ease('s2', 24);
  // plain panel: starts at top-left, drops to the bottom-left on s2
  const PX = 100, PY = lerp(310, 760, two), PW = 720;
  const gutLit = (m: string, g?: string) => g === 'P' ? S.on('2.88s') : m === 'c' ? true : S.on('2.36s');
  const survivors = [5, 6, 7, 8, 9];
  const rowOf = (i: number) => {
    const k = survivors.indexOf(i);
    return k < 0 ? i : lerp(i, k, close);
  };
  const rowsShown = lerp(10, 5, close);
  const curly = S.on('15.04s') ? clamp01((S.f - win.P[0] - 20) / 14) : 0;
  const buildLit = S.on('s1') && !S.on('s2');
  const crLit = S.on('s2');
  return (
    <>
      <H color={C.violet}>Two builds</H>
      <Illus x={lerp(PX + PW + 24, PX + PW - 170, two)} y={lerp(314, 262, two)} t="for example" />
      {/* the two chips */}
      <In at="5.68s" x={lerp(PX, PX + PW + 30, two)} y={lerp(236, 780, two)} from="down">
        <Chip mono color={C.blue} size={28} solid={buildLit}>$ cargo build</Chip>
      </In>
      <In at="5.68s" d={5} x={lerp(440, PX, two)} y={236} from="down">
        <Chip mono color={C.teal} size={28} solid={crLit}>$ cargo creusot</Chip>
      </In>
      {/* the panel, built line by line so each group can dissolve */}
      <In at={0} x={PX} y={PY} w={PW} from="up">
        <div style={{position: 'relative', width: PW, height: rowsShown * lh + 2 * pad + 4, borderRadius: 16, background: '#111318', border: `2px solid ${C.line}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)', overflow: 'hidden', opacity: lerp(1, 0.85, two)}}>
          {TWICE.map((ln, i) => {
            const top = pad + rowOf(i) * lh;
            const g = ln.g;
            const p = g ? prog(g) : 0;
            const lit = gutLit(ln.m, g);
            const line = (
              <div style={{position: 'relative', width: PW - 4, height: lh}}>
                <div style={{position: 'absolute', left: s * 0.35, top: lh * 0.12, width: s * 0.22, height: lh * 0.76, borderRadius: 3, background: lit ? MODE[ln.m] : rgba(C.dim, 0.3)}} />
                <div style={{position: 'absolute', left: s * 1.1, top: 0, fontFamily: MONO, fontSize: s, lineHeight: `${lh}px`, whiteSpace: 'pre', color: C.text}}>{paintRust(ln.t || ' ', 'tw' + i)}</div>
              </div>
            );
            if (g && p >= 1) {
              if (g === 'P') return <div key={i} style={{position: 'absolute', left: 0, top, height: lh, opacity: curly, fontFamily: MONO, fontSize: s, lineHeight: `${lh}px`, whiteSpace: 'pre', color: C.dim, paddingLeft: s * 1.1}}>{'    {}'}</div>;
              return null;
            }
            return (
              <div key={i} style={{position: 'absolute', left: 0, top: top + p * 26}}>
                <Fx w={PW - 4} h={lh} effects={p > 0 && p < 1 ? [pixelDissolve({progress: p, columns: 48, rows: 3, seed: i + 3, feather: 0.1})] : []}>{line}</Fx>
              </div>
            );
          })}
        </div>
      </In>
      {/* captions for the ordinary build */}
      <Cap at="15.04s" x={900} y={420} w={900} s={34} out="s2"><span style={{fontStyle: 'normal'}}>{mo('proof_assert!(…)  ⇒  {}', C.text)}</span></Cap>
      <Cap at="17.28s" x={900} y={490} w={900} s={34} out="s2">a logic function: gone completely</Cap>
      <Cap at="20.20s" x={900} y={580} w={900} s={40} c={C.blue} out="s2">runs as if never written</Cap>
      {S.on('12.64s') && !S.on('s2') ? <Cap at="12.64s" x={900} y={350} w={900} s={34}>requires and ensures: vanish</Cap> : null}
      {/* cargo creusot keeps everything */}
      <CodeCard x={PX} y={300} w={PW} s={s} gut at="s2" lines={TWICE.map(l => ({t: l.t, m: (l.m === 'c' || S.on('24.24s')) ? l.m : ''}))} />
      {S.on('s2') ? (
        <Svg>
          {[[3, 0], [7, 1], [4, 2]].map(([li, r], k) => (
            <Arrow key={k} x1={PX + PW - 20} y1={300 + 2 + pad + li * lh + lh / 2} x2={960} y2={420 + r * 70} at="25.32s" d={k * 5} out="27.12s" color={rgba(C.text, 0.6)} w={3} bend={-20} dur={10} />
          ))}
        </Svg>
      ) : null}
      <div style={{position: 'absolute', left: 0, top: 0, transform: `translateX(${40 * S.ease('27.12s', 18)}px)`}}>
        <Report x={980} y={300} w={600} fn="twice" at="25.32s" s={26} rows={[
          {t: 'x * 2', sub: 'does not overflow (from the requires)', at: '25.32s'},
          {t: 'y@ == x@ + x@', at: '25.32s', },
          {t: 'result@ == double(x@)', at: '25.32s'},
        ].map((r, i) => ({...r, at: S.at('25.32s') + i * 5}))} />
      </div>
      <ProverBox x={1630} y={360} w={200} h={180} at="s2" d={8} glow={bell(S.lin('27.12s', 20))} />
    </>
  );
};

// ---------------------------------------------------------------- S1-2
export const F04: React.FC = () => {
  const S = useS();
  const pan = S.ease('s1', 26);
  const lit = S.on('7.04s') && !S.on('11.04s');
  const dim = S.lin('11.04s', 14);
  const glowItem = S.on('7.04s') ? S.lin('7.04s', 12) * (1 - dim) : 0;
  // turnstile state
  const passIn = S.on('14.80s') ? S.ease('14.80s', 16) : 0;
  const lift = S.ease('19.12s', 18);
  const back = S.ease('27.08s', 22);
  const passY = lerp(lerp(260, 405, passIn), 260, lift * (1 - back));
  const passO = passIn * (1 - 0.65 * lift * (1 - back));
  const arm = S.ease('27.08s', 18, 22);
  const prelGlow = S.on('17.80s') ? bell(S.lin('17.80s', 30)) : 0;
  const EX = 800, EY = 400, ES = 24, ELH = ES * 1.45;
  return (
    <>
      <H color={C.teal}>cfg(creusot) and the prelude</H>
      {/* ---- the side door (pans away on s1) */}
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `translateX(${-1920 * pan}px)`}}>
        {/* doorway */}
        <In at={0} x={500} y={300} w={920} h={360} from="fade">
          <div style={{position: 'absolute', left: 0, top: 0, width: 920, height: 360, borderLeft: `16px solid ${rgba(C.text, 0.5)}`, borderRight: `16px solid ${rgba(C.text, 0.5)}`, borderTop: `16px solid ${rgba(C.text, 0.5)}`, borderRadius: '10px 10px 0 0', boxSizing: 'border-box', background: rgba(C.teal, 0.08 * glowItem)}} />
        </In>
        <CodeCard x={560} y={430} w={800} s={28} gut lines={[
          {t: '#[cfg(creusot)]', m: 'k', at: '3.20s'},
          {t: 'fn only_for_proofs() { /* … */ }', m: 'h'},
        ]} style={{opacity: 1 - 0.6 * dim, boxShadow: glowItem > 0 ? `0 0 ${40 * glowItem}px ${rgba(C.teal, 0.7)}` : undefined}} />
        <Illus x={1220} y={392} t="for example" />
        {/* brass door plate */}
        <In at="3.20s" x={810} y={252} w={300} from="down">
          <div style={{textAlign: 'center', padding: '6px 0', borderRadius: 6, background: 'linear-gradient(180deg, #d9b968, #a9873c)', border: '2px solid #7a6026', boxShadow: '0 6px 16px rgba(0,0,0,0.5)'}}>
            <div style={{...txt(24, 700, '#2a2110', true)}}>#[cfg(creusot)]</div>
            <div style={{...txt(22, 800, '#2a2110'), letterSpacing: 2, textTransform: 'uppercase'}}>staff only</div>
          </div>
        </In>
        <Svg>
          {/* teal route in through the door */}
          <Arrow x1={140} y1={860} x2={960} y2={640} at="7.04s" color={C.teal} w={7} bend={-160} dur={22} />
          {/* blue dashed route passing the closed door */}
          {S.on('11.04s') ? <path d={`M140,760 L${lerp(140, 1800, S.ease('11.04s', 26))},760`} stroke={C.blue} strokeWidth={6} strokeDasharray="16 14" fill="none" strokeLinecap="round" /> : null}
        </Svg>
        <In at="7.04s" d={8} x={150} y={890} from="fade"><Chip mono color={C.teal} size={28}>cargo creusot</Chip></In>
        <Cap at="9.16s" x={1460} y={460} w={420} s={36} c={C.teal}>compiled here</Cap>
        <In at="11.04s" d={10} x={1500} y={700} from="fade"><Chip mono color={C.blue} size={28}>cargo build</Chip></In>
        <Cap at="11.04s" d={14} x={1440} y={790} w={440} s={30} c={C.blue}>passes by: skipped</Cap>
      </div>
      {/* ---- the main entrance */}
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `translateX(${1920 * (1 - pan)}px)`, opacity: S.on('s1') ? 1 : 0}}>
        {/* turnstile: pedestal with a pass slot, and its bar */}
        <div style={{position: 'absolute', left: 260, top: 480, width: 170, height: 380, borderRadius: 14, background: 'linear-gradient(180deg, #4a5160, #2c313b)', border: `3px solid ${rgba(C.text, 0.5)}`}} />
        <div style={{position: 'absolute', left: 300, top: 472, width: 90, height: 16, borderRadius: 4, background: '#0b0c10', border: `2px solid ${C.gold}`}} />
        <div style={{position: 'absolute', left: 430, top: 640, width: 320, height: 22, borderRadius: 11, background: S.on('27.08s') && arm > 0.5 ? C.green : C.red, transformOrigin: '0 50%', transform: `rotate(${80 * arm}deg)`, boxShadow: '0 6px 16px rgba(0,0,0,0.5)'}} />
        <div style={{position: 'absolute', left: 412, top: 632, width: 38, height: 38, borderRadius: 19, background: C.slate}} />
        <Lab x={260} y={880} s={26} c={C.dim}>main entrance</Lab>
        {/* the pass */}
        {S.on('14.80s') ? (
          <div style={{position: 'absolute', left: 80, top: passY, width: 530, opacity: passO, padding: '16px 0', textAlign: 'center', borderRadius: 10, border: `4px ${lift > 0.5 && back < 0.5 ? 'dashed' : 'solid'} ${C.gold}`, background: rgba(C.gold, 0.1), boxShadow: prelGlow > 0 ? `0 0 ${40 * prelGlow}px ${rgba(C.gold, 0.6)}` : undefined}}>
            <span style={{...txt(28, 600, C.text, true), opacity: S.on('27.08s') && back < 1 ? 0 : 1}}>
              <span style={{color: '#d6a8e8'}}>use</span> creusot_std::<span style={{color: prelGlow > 0.05 || S.on('17.80s') ? C.gold : C.text, textShadow: prelGlow > 0 ? `0 0 ${18 * prelGlow}px ${C.gold}` : undefined, fontWeight: 800}}>prelude</span>::*;
            </span>
          </div>
        ) : null}
        {/* the error */}
        <In at="21.76s" x={EX} y={EY} w={1020} from="up">
          <div style={{boxSizing: 'border-box', width: '100%', borderRadius: 12, background: '#0b0c10', border: `2px solid ${rgba(C.red, 0.7)}`, padding: '18px 22px', boxShadow: '0 14px 36px rgba(0,0,0,0.5)'}}>
            <div style={{position: 'relative', fontFamily: MONO, fontSize: ES, lineHeight: `${ELH}px`, whiteSpace: 'pre', color: C.text}}>
              <span style={{color: C.red, fontWeight: 700}}>error</span><span style={{fontWeight: 700}}>{': The `creusot_std` crate is not loaded. You will not be able'}</span>
              {S.on('24.56s') ? <div style={{position: 'absolute', left: 34 * ES * 0.6, top: ELH - 4, width: 10 * ES * 0.6 * S.ease('24.56s', 10), height: 4, background: C.red}} /> : null}
            </div>
            <div style={{fontFamily: MONO, fontSize: ES, lineHeight: `${ELH}px`, whiteSpace: 'pre', color: C.text, fontWeight: 700}}>{'to verify any code using Creusot until you do so.'}</div>
            {S.on('25.52s') ? (
              <div style={{opacity: S.lin('25.52s', 10), marginTop: 8}}>
                <div style={{fontFamily: MONO, fontSize: ES, lineHeight: `${ELH}px`, whiteSpace: 'pre', color: '#c9ced8'}}><span style={{color: C.blue}}>{'  = '}</span><span style={{fontWeight: 700}}>note</span>{": Don't forget to actually use creusot_std:"}</div>
                <div style={{fontFamily: MONO, fontSize: ES, lineHeight: `${ELH}px`, whiteSpace: 'pre', color: '#c9ced8'}}>{'    '}<span style={{color: S.on('27.08s') ? C.gold : '#c9ced8', opacity: S.on('27.08s') ? 0.45 : 1}}>{'`use creusot_std::prelude::*;`'}</span></div>
              </div>
            ) : null}
          </div>
        </In>
        {/* the quoted line lifts out of the note and drops into the slot */}
        {S.on('27.08s') && back < 1 ? (
          <div style={{position: 'absolute', left: lerp(EX + 22 + 5 * ES * 0.6, 80 + 18, back), top: lerp(EY + 18 + 8 + 3 * ELH, 405 + 16, back) - 40 * bell(back), ...txt(lerp(ES, 28, back), 700, C.gold, true)}}>use creusot_std::prelude::*;</div>
        ) : null}
        <Cap at="25.52s" x={EX} y={EY + 290} w={1000} s={32} c={C.dim}>the note gives exactly the missing line</Cap>
      </div>
    </>
  );
};
