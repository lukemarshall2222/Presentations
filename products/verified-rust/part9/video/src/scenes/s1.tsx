// Scenes for section 1: What to carry in
import React from 'react';
import {C, M, FONT, MONO, H, rgba, useS, interpolate, CL} from '../kit';
import {Contract, ModeChip} from '../verus';
import {Illus} from '../fx';
import {Corner, Tile, Lb, IntLine, Seg, Tick, Bead, lerp} from '../motifs';

// ---------------------------------------------------------------- F03 What to carry in
const TW = 840, TH = 300;
export const F03: React.FC = () => {
  const S = useS();
  // tile 1: the theatre
  const sight = S.ease('9.5s', 14), rail = S.ease('10.2s', 14);
  // tile 2: pills
  const pill = (k: string, m: 'e' | 's' | 'p', i: number, fade: boolean) => {
    const on = S.on(k);
    const lit = S.lin(k, 8);
    const f = fade ? S.lin('22.5s', 18) : 0;
    const col = m === 'e' ? M.ex : m === 's' ? M.sp : M.pf;
    return (
      <div key={m} style={{position: 'absolute', left: 60 + i * 250, top: 110, width: 210, height: 80, borderRadius: 999, border: `3px solid ${col}`, background: rgba(col, on ? 0.85 * lit * (1 - f) + 0.06 : 0.06), fontFamily: FONT, fontSize: 34, fontWeight: 800, textAlign: 'center', lineHeight: '74px', color: on && f < 0.5 ? C.bg : col}}>
        {m === 'e' ? 'exec' : m === 's' ? 'spec' : 'proof'}{f > 0.3 ? ' ✓' : ''}
      </div>
    );
  };
  // tile 3: the gold dot walks 3 → −2
  const x0 = 300, unit = 70; // x of 0 in tile coords
  const walk = interpolate(S.f, [S.at('28.3s'), S.at('31.4s')], [0, 5], CL);
  const stepped = Math.floor(walk) + Math.min(1, (walk % 1) * 1.6);
  const dotX = x0 + (3 - Math.min(5, stepped)) * unit;
  // tile 4: Vec → @ → Seq
  const vs = S.ease('38.6s', 18);
  const sweep = interpolate(S.f, [S.at('41.9s'), S.at('43.2s')], [0, 3], CL);
  return (
    <>
      <H color={C.teal}>What to carry in</H>
      <Tile x={100} y={240} w={TW} h={TH} c={C.teal} title="1 · contracts">
        {/* stalls, stage, pit */}
        <svg width={TW} height={TH} style={{position: 'absolute', left: 0, top: 0}}>
          <rect x={300} y={196} width={470} height={14} fill="#6b5f45" />
          <rect x={360} y={222} width={350} height={66} rx={8} fill={rgba(C.blue, 0.12)} stroke={rgba(C.blue, 0.6)} strokeWidth={2} />
          <rect x={300} y={lerp(240, 150, rail)} width={10} height={lerp(0, 60, rail) + 0} fill="#8a7d5f" opacity={rail} />
          <line x1={300} y1={lerp(240, 150, rail)} x2={300} y2={210} stroke="#8a7d5f" strokeWidth={6} opacity={rail} />
          <circle cx={90} cy={150} r={20} fill="none" stroke={C.text} strokeWidth={4} />
          <path d="M90,170 V220 M60,190 H120 M90,220 L70,262 M90,220 L110,262" stroke={C.text} strokeWidth={4} fill="none" />
          {sight > 0 ? <line x1={110} y1={146} x2={lerp(110, 340, sight)} y2={lerp(146, 120, sight)} stroke={C.gold} strokeWidth={3} strokeDasharray="8 8" /> : null}
        </svg>
        <div style={{position: 'absolute', left: 320, top: 40, width: 450}}>
          <Contract x={0} y={0} w={450} s={26} sig="fn double(x: u64) -> (r: u64)" req={[{t: 'x < 1000'}]} ens={[{t: 'r == 2 * x'}]} />
        </div>
        <Lb x={420} y={238} s={24} mono c={C.blue}>body {'{ … }'}</Lb>
        <Lb x={50} y={268} s={24} c={C.dim}>caller</Lb>
        {S.on('10.2s') ? <Lb x={120} y={60} s={24} c={C.gold} at="10.2s">sees only the card</Lb> : null}
        <Illus x={560} y={10} t="illustration" />
      </Tile>
      <Tile x={980} y={240} w={TW} h={TH} c={C.violet} title="2 · three modes" at="s1">
        {pill('14.3s', 's', 0, true)}{pill('16.4s', 'p', 1, true)}{pill('18.2s', 'e', 2, false)}
        <Lb x={60} y={215} s={26} c={C.dim} at="14.3s">what's true</Lb>
        <Lb x={310} y={215} s={26} c={C.dim} at="16.4s">why</Lb>
        <Lb x={560} y={215} s={26} c={C.dim} at="18.2s">does the work</Lb>
        <Lb x={60} y={250} s={26} c={C.teal} w={700} at="22.5s">ghost: checked, then erased</Lb>
      </Tile>
      <Tile x={100} y={560} w={TW} h={TH} c={C.gold} title="3 · spec arithmetic is mathematics" at="s2">
        <svg width={TW} height={TH} style={{position: 'absolute', left: 0, top: 0}}>
          <IntLine x0={40} x1={800} y={170} label />
          <Seg a={x0} b={790} y={170} c={C.blue} p={S.ease('s2', 16, 6)} />
          <text x={x0 + 300} y={140} fill={C.blue} fontFamily={MONO} fontSize={24} fontWeight={700}>u64</text>
          {[-2, 0, 3].map(v => <Tick key={v} x={x0 + v * unit} y={170} t={String(v)} />)}
          {S.on('26s') ? <Bead x={dotX} y={170} c={walk >= 5 ? C.violet : C.gold} /> : null}
        </svg>
        <Lb x={40} y={238} s={26} mono at="31.4s"><span style={{color: C.text}}>3 - 5 == -2</span><span style={{color: C.violet}}>   an int, off the u64 range</span></Lb>
      </Tile>
      <Tile x={980} y={560} w={TW} h={TH} c={C.blue} title="4 · views" at="s3">
        <div style={{position: 'absolute', left: 40, top: 80, width: 220, height: 80, borderRadius: 12, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.12), fontFamily: MONO, fontSize: 28, fontWeight: 700, lineHeight: '74px', textAlign: 'center', color: C.blue, opacity: 1 - 0.5 * vs}}>Vec&lt;u64&gt;</div>
        <div style={{position: 'absolute', left: 300, top: 88, fontFamily: MONO, fontSize: 44, fontWeight: 700, color: C.gold}}>@</div>
        <div style={{position: 'absolute', left: lerp(300, 380, vs), top: 80, opacity: vs, display: 'flex'}}>
          {[0, 1, 2].map(i => {
            const lit = sweep > i ? 1 : 0;
            return (
              <div key={i} style={{width: 90, height: 76, border: `3px solid ${C.violet}`, marginRight: -3, background: rgba(C.violet, lit ? 0.4 : 0.1), fontFamily: MONO, fontSize: 24, color: C.text, textAlign: 'center', position: 'relative'}}>
                <div style={{position: 'absolute', bottom: -36, width: '100%', fontSize: 24, color: lit ? C.gold : C.dim}}>{i}</div>
              </div>
            );
          })}
          <div style={{marginLeft: 16, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.violet, lineHeight: '76px'}}>Seq&lt;u64&gt;</div>
        </div>
        <Lb x={40} y={222} s={24} mono at="s3" d={20}><span>{'forall|i: int| 0 <= i < s.len() ==> …'}</span></Lb>
      </Tile>
      <Corner />
    </>
  );
};
