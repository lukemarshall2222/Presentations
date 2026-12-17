// Scenes for section 2: Experimental means -Z (S2-1, the patch bay).
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, T, Svg} from '../kit';
import {Illus} from '../fx';
import {Cap, Shell, Lamp, LockIcon, mix} from '../motifs';

const JACKS = [{x: 320, t: 'autoharness'}, {x: 600, t: 'coverage'}, {x: 880, t: 'concrete playback'}];
const JY = 430;

export const F04: React.FC = () => {
  const S = useS();
  // the cable: plug B fixed top right, plug A hangs loose, then springs into jack 1
  const plug = S.on('13.84s') ? S.sp('13.84s', 0, {damping: 13, stiffness: 120}) : 0;
  const Bx = 1150, By = 250;
  const Ax = mix(1180, JACKS[0].x, plug), Ay = mix(470, JY + 4, plug);
  const lamp1 = S.on('15.00s') ? S.lin('15.00s', 8) : 0;
  const refuse = S.on('6.80s') && !S.on('13.84s') ? (Math.floor((S.f - S.at('6.80s')) / 3) % 2 === 0 && S.f - S.at('6.80s') < 18 ? 1 : 0.7) : 0;
  const lit = (k: string) => S.on('34.16s', 12) ? S.lin('34.16s', 8, 12) : 0;
  const VALS = ['autoharness', 'concrete-playback', 'function-contracts', 'loop-contracts', 'quantifiers', 'source-coverage', 'stubbing', 'unstable-options'];
  const ours = ['autoharness', 'concrete-playback', 'source-coverage'];
  return (
    <>
      {/* the patch bay */}
      <In at={0} x={100} y={240} w={950} h={400} from="fade">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 22, background: 'linear-gradient(180deg, #2f343e, #24282f)', border: `3px solid ${rgba(C.slate, 0.6)}`}} />
      </In>
      <Illus x={100} y={190} at={0} d={6} />
      {JACKS.map((j, i) => (
        <React.Fragment key={i}>
          <In at={0} d={4 + i * 3} x={j.x - 150} y={262} w={300} from="fade"><T s={30} w={800} c={C.text} center>{j.t}</T></In>
          <Lamp x={j.x} y={335} r={14} on={i === 0 ? Math.max(lamp1, refuse) : 0} c={i === 0 && lamp1 > 0 ? C.green : C.red} />
          <div style={{position: 'absolute', left: j.x - 34, top: JY - 34, width: 68, height: 68, borderRadius: 99, background: '#0b0c10', border: `5px solid ${C.slate}`, boxSizing: 'border-box'}}>
            <div style={{position: 'absolute', left: 18, top: 18, width: 22, height: 22, borderRadius: 99, background: '#000'}} />
          </div>
          <div style={{position: 'absolute', left: j.x + 46, top: JY - 30, width: 40, height: 48}}><LockIcon s={40} open={i === 0 ? lamp1 : 0} /></div>
        </React.Fragment>
      ))}
      {/* the other two keys, unplugged */}
      {[{k: '17.84s', a: '--coverage', b: '-Z source-coverage', j: 1}, {k: '22.96s', a: '--concrete-playback=…', b: '-Z concrete-playback', j: 2}].map((o, i) => (
        <In key={i} at={o.k} x={JACKS[o.j].x - 150} y={492} w={300} from="up">
          <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8}}>
            <div style={{width: 4, height: 18, background: rgba(C.slate, 0.8), borderRadius: 2}} />
            <div style={{fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.text, padding: '3px 10px', borderRadius: 8, border: `2px dashed ${rgba(C.slate, 0.8)}`, whiteSpace: 'nowrap'}}>{o.a}</div>
            <div style={{fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.orange, padding: '3px 10px', borderRadius: 8, border: `2px dashed ${rgba(C.orange, 0.8)}`, whiteSpace: 'nowrap'}}>{o.b}</div>
          </div>
        </In>
      ))}

      {/* the patch cable */}
      {S.on('1.68s') ? (
        <Svg style={{opacity: S.lin('1.68s', 10)}}>
          <path d={`M${Bx},${By + 34} C${Bx + 10},${820} ${Ax},${820} ${Ax},${Ay + 64}`} fill="none" stroke="#c4c9d4" strokeWidth={9} strokeLinecap="round" />
          <rect x={Bx - 16} y={By - 10} width={32} height={46} rx={6} fill={C.slate} />
          <rect x={Ax - 18} y={Ay + 14} width={36} height={52} rx={6} fill={C.orange} />
          <rect x={Ax - 5} y={Ay} width={10} height={16} fill="#d9dde5" />
          {!S.on('31.68s') ? <text x={Ax + 30} y={Ay + 52} fill={C.orange} fontFamily={MONO} fontWeight={700} fontSize={28}>-Z</text> : null}
        </Svg>
      ) : null}
      {S.on('31.68s') ? (
        <>
          <div style={{position: 'absolute', left: 114, top: JY + 40, fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.orange, opacity: S.lin('31.68s', 10), whiteSpace: 'nowrap'}}>-Z &lt;feature&gt;</div>
          <div style={{position: 'absolute', left: Bx - 150, top: By - 52, width: 300, textAlign: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.orange, opacity: S.lin('31.68s', 10, 6), whiteSpace: 'nowrap'}}>--unstable &lt;feature&gt;</div>
        </>
      ) : null}

      {/* the command and its refusal */}
      <Shell x={100} y={760} w={1000} s={28} at="s1" parts={[{t: 'cargo kani autoharness', at: 's1'}, {t: ' -Z autoharness', at: '13.84s', c: C.orange, lock: '15.00s'}]} />
      <In at="6.80s" x={100} y={876} w={1060} from="fade" dim="s2">
        <div style={{fontFamily: MONO, fontSize: 23, whiteSpace: 'pre', color: C.red, fontWeight: 700}}>
          {'error: The `autoharness` subcommand is unstable and '}
          <span style={{textDecoration: S.on('12.16s') ? `underline ${C.red} 3px` : 'none', textUnderlineOffset: 6}}>requires -Z autoharness</span>
        </div>
      </In>

      {/* kani --help */}
      <In at="34.16s" x={1220} y={240} w={620} from="right">
        <div style={{boxSizing: 'border-box', borderRadius: 14, background: '#0b0c10', border: `2px solid ${C.line}`, padding: '16px 24px', boxShadow: '0 18px 44px rgba(0,0,0,0.5)'}}>
          <div style={{fontFamily: MONO, fontSize: 26, color: C.text}}><span style={{color: C.green}}>$ </span>kani --help</div>
          <div style={{fontFamily: MONO, fontSize: 24, color: '#c9ced8', marginTop: 10}}>{'-Z, --unstable <UNSTABLE_FEATURE>'}</div>
          {VALS.map((v, i) => {
            const isOurs = ours.includes(v);
            return <div key={v} style={{fontFamily: MONO, fontSize: 25, lineHeight: 1.5, paddingLeft: 30, color: isOurs ? C.orange : '#c9ced8', fontWeight: isOurs ? 700 : 500, background: isOurs ? rgba(C.orange, 0.14 * lit(v)) : undefined, borderRadius: 6}}>{v}</div>;
          })}
          <div style={{fontFamily: MONO, fontSize: 25, paddingLeft: 30, color: C.dim}}>…</div>
          <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.dim, marginTop: 6}}>18 in all (Kani 0.68.0)</div>
        </div>
      </In>
      <Cap at="41.88s" y={950} x={100} w={1060} c={C.dim} s={32}>options and output may change between versions</Cap>
    </>
  );
};
