// Scenes for section 1: Four things to carry in
import React from 'react';
import {C, MONO, rgba, useS, H} from '../kit';
import {CodeCard, Contract} from '../verus';
import {Illus} from '../fx';
import {Abs, txt, mono, lerp, cl01} from '../motifs';

const PW = 410, PG = 20, PY = 300, PH = 660;

/** Animation S1-1: four posts rise under a tilted plank, each with one small motion of its own. */
export const F03: React.FC = () => {
  const S = useS();
  const cues = ['s1', 's2', 's3', 's4'];
  const n = cues.reduce((a, k) => a + S.ease(k, 20, 6), 0);
  const plankIn = S.ease('1.4s', 16);
  const ang = lerp(-7, 0, n / 4);
  const plankY = lerp(232, 262, n / 4);
  const post = (i: number, title: string, color: string, body: React.ReactNode) => {
    const k = cues[i];
    if (!S.on(k)) return null;
    const p = S.ease(k, 20);
    return (
      <div key={i} style={{position: 'absolute', left: 100 + i * (PW + PG), top: PY, width: PW, height: PH, transform: `translateY(${(1 - p) * 800}px)`}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(color, 0.5)}`, borderTop: `6px solid ${color}`}} />
        <div style={{position: 'absolute', left: 22, top: 16, ...txt(34, 800, color)}}>{title}</div>
        {body}
      </div>
    );
  };
  // post 1: the contract card slides over the body
  const cover = S.ease('11.5s', 18);
  // post 2: gutter bars light on the words; ghost bars go dashed
  const bars = [
    {k: '14.6s', c: C.violet, t: 'spec', d: 'says what is true'},
    {k: '16.6s', c: C.teal, t: 'proof', d: 'says why'},
    {k: '18.6s', c: C.blue, t: 'exec', d: 'does the work'},
  ];
  const ghost = S.lin('23.3s', 10);
  // post 3: the integer line
  const unb = S.ease('28.1s', 24);
  const xy = S.ease('31.5s', 30);
  // post 4: the fact lifts off and is pinned
  const lift = S.ease('36.8s', 14), pin = S.ease('40.4s', 16);
  return (
    <>
      <H color={C.blue}>Four things to carry in</H>
      {S.on('1.4s') ? (
        <div style={{position: 'absolute', left: 90, top: plankY, width: 1740, height: 30, opacity: plankIn, transform: `rotate(${ang}deg)`, transformOrigin: '50% 50%', borderRadius: 6, background: 'linear-gradient(180deg, #8f98aa, #6c7587)', border: `2px solid ${C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <span style={{...txt(24, 800, '#16181d'), letterSpacing: 3, textTransform: 'uppercase'}}>what follows</span>
        </div>
      ) : null}
      <Illus x={1580} y={968} t="plank: illustration" at="1.4s" />
      {post(0, 'Contracts', C.teal, (
        <>
          <div style={{position: 'absolute', left: 0, top: 0, width: PW, height: PH, opacity: 1 - cover}}>
            <CodeCard x={12} y={364} w={PW - 24} s={22} lines={[
              {t: '{', m: 'e'}, {t: '  if n == 0 { 0 }', m: 'e'}, {t: '  else {', m: 'e'}, {t: '    n + rec_triangle(n - 1)', m: 'e'}, {t: '  }', m: 'e'}, {t: '}', m: 'e'},
            ]} gut />
          </div>
          <div style={{position: 'absolute', left: 0, top: 0, width: PW, height: PH, transform: `translateY(${cover * 250}px)`}}>
            <Contract x={12} y={74} w={PW - 24} s={22} sig="fn rec_triangle(n: u32) -> (sum: u32)"
              req={[{t: 'triangle(n as nat)'}, {t: '    <= u32::MAX'}]} ens={[{t: 'sum == triangle(n as nat)'}]} />
          </div>
          <Abs x={22} y={298} w={PW - 44} o={S.lin('3.8s', 10) * (1 - cover)}><div style={txt(24, 600, C.dim)}><span style={{color: C.text}}>requires</span>: what callers promise. <span style={{color: C.text}}>ensures</span>: what comes back.</div></Abs>
          <Abs x={22} y={590} w={PW - 44} o={S.lin('9.8s', 10)}><div style={txt(26, 700, C.text)}>A caller sees the card, never the body.</div></Abs>
        </>
      ))}
      {post(1, 'Three modes', C.violet, (
        <>
          {bars.map((b, i) => {
            const on = S.lin(b.k, 8);
            const dash = i < 2 ? ghost : 0;
            return (
              <div key={i} style={{position: 'absolute', left: 30, top: 100 + i * 120, display: 'flex', alignItems: 'center', gap: 22}}>
                <div style={{boxSizing: 'border-box', width: 18, height: 84, borderRadius: 5, background: rgba(b.c, (0.25 + 0.75 * on) * (1 - dash)), border: `3px ${dash > 0.5 ? 'dashed' : 'solid'} ${rgba(b.c, 0.4 + 0.6 * on)}`, boxShadow: on > 0.5 && dash < 0.5 ? `0 0 16px ${rgba(b.c, 0.6)}` : undefined}} />
                <div>
                  <div style={{...mono(30, b.c, 700)}}>{b.t}</div>
                  <div style={txt(26, 600, on > 0.5 ? C.text : C.dim)}>{b.d}</div>
                </div>
              </div>
            );
          })}
          <Abs x={22} y={500} w={PW - 44} o={S.lin('20.6s', 10)}>
            <div style={txt(26, 700, C.text)}><span style={{color: C.violet}}>spec</span> and <span style={{color: C.teal}}>proof</span> are ghost:</div>
            <div style={txt(26, 600, C.dim)}>checked, then erased.</div>
          </Abs>
        </>
      ))}
      {post(2, 'Spec arithmetic', C.gold, (
        <>
          <svg width={PW} height={PH} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
            {/* int: stretches off both edges */}
            <line x1={PW / 2 - unb * 215} y1={170} x2={PW / 2 + unb * 215} y2={170} stroke={C.violet} strokeWidth={6} strokeLinecap="round" opacity={0.3 + 0.7 * unb} />
            <line x1={150} y1={270} x2={lerp(150, PW - 10, unb)} y2={270} stroke={C.violet} strokeWidth={6} strokeLinecap="round" opacity={0.3 + 0.7 * unb} />
            <circle cx={150} cy={270} r={7} fill={C.violet} />
            <text x={150} y={305} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={24}>0</text>
            <rect x={150} y={356} width={90} height={18} rx={9} fill={C.blue} opacity={0.3 + 0.7 * unb} />
            <text x={240} y={405} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={24}>MAX</text>
            {S.on('29.8s') ? (
              <g opacity={S.lin('29.8s', 8)}>
                <line x1={150} y1={365} x2={PW - 10} y2={365} stroke={rgba(C.violet, 0.5)} strokeWidth={3} strokeDasharray="6 8" />
                <circle cx={lerp(200, 330, xy)} cy={330} r={9} fill={C.gold} />
                <text x={lerp(200, 330, xy)} y={318} textAnchor="middle" fill={C.gold} fontFamily={MONO} fontSize={26} fontWeight={700}>x + y</text>
              </g>
            ) : null}
          </svg>
          <div style={{position: 'absolute', left: 22, top: 125, ...mono(26, C.violet, 700)}}>int</div>
          <div style={{position: 'absolute', left: 22, top: 252, ...mono(26, C.violet, 700)}}>nat</div>
          <div style={{position: 'absolute', left: 22, top: 345, ...mono(26, C.blue, 700)}}>u32</div>
          <Abs x={22} y={500} w={PW - 44} o={S.lin('28.1s', 10)}>
            <div style={txt(26, 700, C.text)}><span style={{fontFamily: MONO, color: C.violet}}>int</span>, <span style={{fontFamily: MONO, color: C.violet}}>nat</span>: unbounded.</div>
            <div style={txt(26, 600, C.dim)}>In a contract, <span style={{fontFamily: MONO, color: C.gold}}>x + y</span> never overflows.</div>
          </Abs>
        </>
      ))}
      {post(3, 'Lemmas', C.teal, (
        <>
          <CodeCard x={12} y={74} w={PW - 24} s={22} gut lines={[
            {t: 'proof fn', m: 'p'}, {t: '  triangle_is_monotonic(', m: 'p'}, {t: '    i: nat, j: nat)', m: 'p'}, {t: '  ensures', m: 'p'},
            {t: '    i <= j ==> triangle(i)', m: 'p', dim: '36.8s'}, {t: '      <= triangle(j),', m: 'p', dim: '36.8s'},
          ]} />
          <div style={{position: 'absolute', left: 22, top: 340, opacity: S.lin('38.5s', 10), ...mono(22, C.text, 500)}}>
            <span style={{color: C.teal, fontWeight: 700}}>assert</span>(…) <span style={{color: C.teal, fontWeight: 700}}>by</span> {'{ lemma(…); }'}
          </div>
          <div style={{position: 'absolute', left: 16, top: 430, width: PW - 32, height: 180, borderRadius: 12, background: '#6b5238', border: '3px solid #8a6c4a', opacity: S.lin('38.0s', 12)}}>
            <div style={{position: 'absolute', left: 14, top: 8, ...txt(24, 800, '#f3e2c4'), letterSpacing: 2, textTransform: 'uppercase'}}>known facts</div>
          </div>
          {lift > 0 ? (
            <div style={{position: 'absolute', left: lerp(40, 40, pin), top: lerp(lerp(208, 180, lift), 500, pin), transform: `rotate(${lerp(-3, 2, pin)}deg)`, padding: '8px 14px', borderRadius: 8, background: '#f3efe6', border: `3px solid ${C.teal}`, boxShadow: '0 10px 24px rgba(0,0,0,0.45)', opacity: lift}}>
              {pin > 0.6 ? <div style={{position: 'absolute', left: '50%', top: -10, width: 16, height: 16, borderRadius: 8, background: C.red, marginLeft: -8}} /> : null}
              <div style={{...mono(22, '#16181d', 700)}}>{'i <= j ==> triangle(i)'}</div>
              <div style={{...mono(22, '#16181d', 700)}}>{'      <= triangle(j)'}</div>
            </div>
          ) : null}
        </>
      ))}
      <Illus x={1240} y={968} t="cork board: illustration" at="38.0s" />
    </>
  );
};
void cl01;
