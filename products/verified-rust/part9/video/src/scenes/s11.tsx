// Scenes for section 11: Attributes, and what isn't supported
import React from 'react';
import {C, M, FONT, MONO, H, In, Svg, Arrow, rgba, useS} from '../kit';
import {Padlock, Results} from '../verus';
import {Illus} from '../fx';
import {Corner, Lb, Err, StrikeBar, lerp, clamp01, PL, PCard} from '../motifs';

type K = string | number;

/** A panel shown between two keys, cross-faded. */
const Pane: React.FC<{from: K; to?: K; children: React.ReactNode}> = ({from, to, children}) => {
  const S = useS();
  if (!S.on(from) || (to !== undefined && S.on(to, 10))) return null;
  const o = S.lin(from, 10) * (to === undefined ? 1 : 1 - S.lin(to, 10));
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: o}}>{children}</div>;
};

// ---------------------------------------------------------------- F31 Four attributes worth knowing
export const F31: React.FC = () => {
  const S = useS();
  const names = ['custom_err', 'proof_note', 'global layout', 'truncate'];
  const cur = S.on('s4') ? 3 : S.on('s3') ? 2 : S.on('s2') ? 1 : S.on('s1') ? 0 : -1;
  // typewriter
  const msg = 'cannot withdraw more than the balance';
  const typed = Math.round(msg.length * S.lin('3.9s', 40));
  // proof_note tag string
  const taut = S.ease('11.7s', 18);
  // ruler flicker
  const lock = S.on('23.0s');
  const flick = lock ? 0 : (Math.floor(S.f / 9) % 2);
  const assertRed = S.on('21.2s') && !lock;
  const tape = S.ease('28.7s', 36);
  return (
    <>
      <H color={C.gold}>Four attributes worth knowing</H>
      <div style={{position: 'absolute', left: 120, top: 196, display: 'flex', gap: 18}}>
        {names.map((n, i) => (
          <div key={n} style={{fontFamily: MONO, fontSize: 24, fontWeight: 700, padding: '2px 14px', borderRadius: 10, color: i === cur ? '#16181d' : C.dim, background: i === cur ? C.gold : 'transparent', border: `2px solid ${i === cur ? C.gold : C.line}`}}>{n}</div>
        ))}
      </div>
      {/* custom_err */}
      <Pane from="0.0s" to="s2">
        <PCard x={120} y={270} w={1200} s={24} rows={[
          {t: 'fn withdraw(balance: u64, amount: u64) -> (r: u64)', m: 'e'},
          {t: '    requires', m: 'e'},
          {t: '        #![verifier::custom_err("cannot withdraw more than the balance")]', m: 's', at: 's1'},
          {t: '        amount <= balance,', m: 's'},
          {t: '{ balance - amount }', m: 'e'},
          {t: 'let r = withdraw(10, 20);', m: 'e'},
        ]} />
        <div style={{position: 'absolute', left: 120, top: 620, width: 1200, borderRadius: 12, background: '#0b0c10', border: `2px solid ${rgba(M.bad, 0.6)}`, padding: '14px 20px', boxSizing: 'border-box'}}>
          <div style={{position: 'relative', fontFamily: MONO, fontSize: 24, whiteSpace: 'pre', color: S.on('s1') ? C.dim : C.text}}>
            <span style={{color: S.on('s1') ? C.dim : M.bad, fontWeight: 700}}>error</span>: precondition not satisfied
            <StrikeBar x={0} y={16} w={520} p={S.ease('s1', 18)} />
          </div>
          {S.on('3.9s') ? <div style={{fontFamily: MONO, fontSize: 24, whiteSpace: 'pre', color: C.text, marginTop: 6}}><span style={{color: M.bad, fontWeight: 700}}>error</span>: {msg.slice(0, typed)}<span style={{color: C.gold, opacity: typed < msg.length ? 1 : 0}}>▌</span></div> : null}
          <div style={{fontFamily: MONO, fontSize: 24, whiteSpace: 'pre', color: '#c9ced8', marginTop: 6}}><span style={{color: C.blue}}>{'   | '}</span>let r = withdraw(10, 20);</div>
          <div style={{fontFamily: MONO, fontSize: 24, whiteSpace: 'pre', color: M.bad, fontWeight: 700}}><span style={{color: C.blue, fontWeight: 400}}>{'   | '}</span>{'        ^^^^^^^^^^^^^^^^'}</div>
          {S.on('5.4s') ? <div style={{marginTop: 8, opacity: S.lin('5.4s', 10)}}><Results v={1} e={1} /></div> : null}
        </div>
        <Lb x={1360} y={640} s={26} w={460} c={C.text} at="5.4s" style={{whiteSpace: 'normal', width: 460}}>the usual text is gone: the message is in your users' words</Lb>
        <Illus x={1360} y={860} t="typewriter: illustration" at="s1" />
      </Pane>
      {/* proof_note */}
      <Pane from="s2" to="s3">
        <PCard x={120} y={270} w={1200} s={24} rows={[
          {t: 'fn withdraw(balance: u64, amount: u64) -> (r: u64)', m: 'e'},
          {t: '    requires', m: 'e'},
          {t: '        #![verifier::proof_note("REQ-7: no overdrafts")]', m: 's'},
          {t: '        amount <= balance,', m: 's'},
          {t: '{ balance - amount }', m: 'e'},
          {t: 'let r = withdraw(10, 20);', m: 'e'},
        ]} />
        <Err x={120} y={620} w={1200} s={24} msg="precondition not satisfied" results={[1, 1]} rows={[
          {t: 'amount <= balance,'},
          {t: '-----------------', k: 'car'},
          {t: 'failed precondition', k: 'car'},
          {t: 'note: REQ-7: no overdrafts', at: '10.4s'},
        ]} />
        {S.on('10.4s') ? (() => {
          const tx = 1440, ty = 400, ax = 560, ay = 400;
          const sag = (1 - taut) * 120;
          return (
            <>
              <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
                <path d={`M${ax},${ay} Q${(ax + tx) / 2},${ay + sag} ${tx},${ty}`} stroke={C.text} strokeWidth={2.5} fill="none" strokeDasharray={1400} strokeDashoffset={1400 * (1 - S.ease('10.4s', 16))} />
                <circle cx={ax} cy={ay} r={6} fill={C.text} />
              </svg>
              <div style={{position: 'absolute', left: tx, top: ty - 34, transform: `rotate(${(1 - taut) * 8 - 3}deg) scale(${S.sp('10.4s', 6)})`, transformOrigin: 'left center', background: '#efe3c4', color: '#3a2f1a', fontFamily: MONO, fontSize: 24, fontWeight: 700, padding: '12px 22px 12px 34px', borderRadius: '6px 12px 12px 6px', boxShadow: '0 8px 20px rgba(0,0,0,0.5)'}}>
                <div style={{position: 'absolute', left: 10, top: '50%', marginTop: -6, width: 12, height: 12, borderRadius: 99, background: '#16181d'}} />
                REQ-7: no overdrafts
              </div>
              <Lb x={1440} y={480} s={26} c={C.text} at="11.7s">tied to a requirement</Lb>
            </>
          );
        })() : null}
        <Illus x={1440} y={860} t="tag: illustration" at="10.4s" />
      </Pane>
      {/* global layout */}
      <Pane from="s3" to="s4">
        <PCard x={120} y={270} w={900} s={24} rows={[
          {t: 'global layout usize is size == 4;', m: 'e', at: '23.0s'},
          {t: 'fn test(x: usize) {', m: 'e'},
          {t: '    assert(x <= 0xffffffff);', m: 'p'},
          {t: '}', m: 'e'},
        ]} />
        {(assertRed || lock) ? (
          <div style={{position: 'absolute', left: 1050, top: 330, fontFamily: FONT, fontSize: 30, fontWeight: 800, color: lock ? C.green : C.red, transform: `scale(${S.sp(lock ? '23.0s' : '21.2s')})`}}>{lock ? '✓ holds' : '✗ assertion failed'}</div>
        ) : null}
        {S.on('14.7s') ? (
          <div style={{opacity: S.lin('14.7s', 12)}}>
            <Lb x={160} y={520} s={26} mono c={C.blue}>usize</Lb>
            {Array.from({length: 8}, (_, i) => {
              const far = i >= 4;
              const o = far ? (lock ? 1 - S.lin('23.0s', 12) : (flick ? 1 : 0.15)) : 1;
              return <div key={i} style={{position: 'absolute', left: 280 + i * 84, top: 510, width: 78, height: 54, borderRadius: 6, border: `2px solid ${lock && !far ? C.green : C.blue}`, background: rgba(lock && !far ? C.green : C.blue, 0.14), opacity: o}} />;
            })}
            <Lb x={280} y={576} s={24} c={lock ? C.green : C.dim}>{lock ? '4 bytes: x is at most 0xffffffff' : (flick ? '8 bytes?' : '4 bytes?')}</Lb>
            {lock ? <div style={{position: 'absolute', left: 280 + 4 * 84 - 6, top: 500, width: 6, height: 74, borderRadius: 3, background: C.green}} /> : null}
          </div>
        ) : null}
        {lock ? <div style={{position: 'absolute', left: 160, top: 640, opacity: S.lin('23.0s', 10)}}><Results v={2} e={0} /></div> : null}
        {S.on('27.0s') ? (
          <>
            <div style={{position: 'absolute', left: 1080, top: 470, width: 760, height: 150, borderRadius: 14, border: `2px dashed ${C.slate}`, opacity: S.lin('27.0s', 10)}}>
              <div style={{position: 'absolute', left: 18, top: 10, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.slate}}>this machine: 64-bit</div>
              {Array.from({length: 8}, (_, i) => <div key={i} style={{position: 'absolute', left: 18 + i * 88, top: 60, width: 80, height: 54, borderRadius: 6, border: `2px solid ${C.slate}`, background: rgba(C.slate, 0.14)}} />)}
            </div>
            <Illus x={1080} y={430} t="illustration" />
            <Err x={160} y={720} s={22} head="error[E0080]" msg="evaluation panicked: does not have the expected size" at="27.4s" />
            <Lb x={160} y={810} s={26} c={C.text} at="27.4s">Verus also checks the claim against the machine.</Lb>
          </>
        ) : null}
      </Pane>
      {/* truncate */}
      <Pane from="s4">
        <PCard x={120} y={270} w={1100} s={24} rows={[
          {t: 'proof fn low_byte(x: u16) {', m: 'p'},
          {t: '    let b = #[verifier::truncate] (x as u8);', m: 'p'},
          {t: '    assert(b == x % 256);', m: 'p'},
          {t: '}', m: 'p'},
        ]} />
        <div style={{position: 'absolute', left: 120, top: 500, width: 1380, fontFamily: MONO, fontSize: 22, whiteSpace: 'pre', color: C.dim, padding: '10px 14px', borderRadius: 10, border: `1px solid ${C.line}`, background: '#0b0c10'}}>
          note: recommendation not met: value may be out of range of the target type
        </div>
        <div style={{position: 'absolute', left: 110, top: 494, width: 1400 * tape, height: 62, background: 'linear-gradient(180deg, #d9cfa8, #c8bd92)', opacity: 0.96, borderRadius: 3, boxShadow: '0 4px 10px rgba(0,0,0,0.4)'}} />
        <Err x={120} y={600} w={900} s={24} msg="assertion failed" results={[1, 1]} rows={[{t: 'assert(b == x % 256);'}, {t: '       ^^^^^^^^^^^^ assertion failed', k: 'car'}]} />
        {S.on('32.2s') ? <div style={{position: 'absolute', left: 1060, top: 630, fontFamily: FONT, fontSize: 64, fontWeight: 800, color: C.red, transform: `scale(${S.sp('32.2s')})`}}>✗</div> : null}
        <Lb x={1160} y={650} s={28} c={C.text} at="32.2s">silences the note; proves nothing</Lb>
        <Illus x={1560} y={506} t="tape: illustration" at="s4" />
      </Pane>
      {S.on('33.7s') ? (
        <div style={{position: 'absolute', left: 240, top: 950, opacity: S.lin('33.7s', 12), transform: `translateX(${(1 - S.ease('33.7s', 16)) * 200}px)`, fontFamily: MONO, fontSize: 24, color: C.dim, whiteSpace: 'pre'}}>
          {['prophetic', 'memoize', 'inline', 'rlimit(infinity)', 'all_triggers', 'allow_complex_invariants', 'assume_external_impl'].join(' · ')}
        </div>
      ) : null}
      <Corner />
    </>
  );
};

// ---------------------------------------------------------------- F32 Not yet
const SIGNS: {at: string; code: string; msg: string[]; y: number}[] = [
  {at: '14.2s', code: '(x, y) = (y, x);', msg: ['Verus does not currently support destructuring assignment'], y: 210},
  {at: '15.8s', code: 'f: fn(u64) -> u64', msg: ['Verus does not currently support function pointer types'], y: 330},
  {at: '17.2s', code: 'std::sync::Mutex::new(5u64)', msg: ['`std::sync::poison::mutex::Mutex` is not supported'], y: 450},
];

export const F32: React.FC = () => {
  const S = useS();
  const border = S.ease('1.0s', 24);
  const glow = S.ease('29.6s', 20);
  const fillG = S.lin('3.0s', 18);
  const marsh = S.lin('6.1s', 14);
  const landPath = 'M120,260 C180,200 420,190 620,210 C820,225 1010,230 1040,330 C1070,430 1030,560 980,640 C900,710 600,720 400,700 C220,690 110,640 100,520 C90,420 80,320 120,260 Z';
  const borderPath = 'M170,280 C260,240 480,240 640,250 C770,260 850,270 860,360 C870,450 860,560 820,620 C740,670 560,675 410,662 C260,650 160,620 150,520 C140,430 130,330 170,280 Z';
  const inside = ['structs', 'enums', 'match', 'while loops', 'traits', 'generics', '&mut', 'integers'];
  const partly: [string, string][] = [['for loops', '7.4s'], ['iterators', '8.2s'], ['trait objects', '9.1s'], ['floats', '10.1s'], ['raw pointers', '10.8s']];
  const uRead = S.ease('25.4s', 16);
  return (
    <>
      <H color={C.green}>Not yet</H>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <path d={landPath} fill="#22262e" stroke={C.line} strokeWidth={3} />
        <path d={borderPath} fill={rgba(C.green, 0.16 * fillG)} stroke="none" />
        {marsh > 0 ? <path d="M860,330 C880,450 870,560 830,630" stroke={rgba(C.amber, 0.35 * marsh)} strokeWidth={150} fill="none" strokeLinecap="round" /> : null}
        <path d={borderPath} fill="none" stroke={glow ? C.green : rgba(C.green, 0.8)} strokeWidth={4 + 4 * glow} strokeDasharray="2600" strokeDashoffset={2600 * (1 - border)} style={{filter: glow ? `drop-shadow(0 0 ${14 * glow}px ${C.green})` : undefined}} />
      </svg>
      <Lb x={200} y={300} s={24} c={C.green} at="3.0s">Verus</Lb>
      {inside.map((n, i) => <Lb key={n} x={220 + (i % 2) * 280} y={360 + Math.floor(i / 2) * 70} s={24} c={C.text} at="3.0s" d={i * 2}>{n}</Lb>)}
      {partly.map(([n, k], i) => (
        <div key={n} style={{position: 'absolute', left: 790, top: 300 + i * 66, fontFamily: FONT, fontSize: 24, fontWeight: 700, whiteSpace: 'nowrap', color: S.on(k) ? C.amber : rgba(C.amber, 0.35), opacity: marsh, textShadow: S.on(k) ? `0 0 ${12 * (1 - S.lin(k, 20))}px ${C.amber}` : undefined}}>{n}</div>
      ))}
      <Lb x={790} y={236} s={24} c={C.amber} at="6.1s">partly</Lb>
      <Lb x={1090} y={170} s={24} c={C.red} at="12.6s">not supported yet</Lb>
      {SIGNS.map((g, i) => (
        <In key={i} at={g.at} x={1090} y={g.y} w={780} from="left">
          <div style={{position: 'relative', boxSizing: 'border-box', width: 780, borderRadius: 10, background: '#0b0c10', border: `2px solid ${rgba(M.bad, 0.6)}`, padding: '8px 12px'}}>
            <div style={{position: 'absolute', left: -18, top: 18, width: 0, height: 0, borderTop: '12px solid transparent', borderBottom: '12px solid transparent', borderRight: `18px solid ${rgba(M.bad, 0.6)}`}} />
            <div style={{fontFamily: MONO, fontSize: 22, whiteSpace: 'pre', color: C.text}}>{g.code}</div>
            {g.msg.map((m, j) => <div key={j} style={{fontFamily: MONO, fontSize: 22, whiteSpace: 'pre', color: M.bad}}>{m}</div>)}
            {i === 2 && S.on('19.1s') ? (
              <>
                <div style={{fontFamily: MONO, fontSize: 22, whiteSpace: 'pre', color: C.teal}}>help: the following declaration may resolve this error:</div>
                <div style={{fontFamily: MONO, fontSize: 22, whiteSpace: 'pre', color: C.dim}}>  #[verifier::external_type_specification]</div>
              </>
            ) : null}
          </div>
        </In>
      ))}
      {S.on('21.0s') ? (
        <In at="21.0s" x={1090} y={640} w={780} from="left">
          <div style={{position: 'relative', height: 70}}>
            <div style={{position: 'absolute', left: 0, top: 10, fontFamily: MONO, fontSize: 24, color: C.text, whiteSpace: 'pre'}}>println!(…)</div>
            <svg width={300} height={70} style={{position: 'absolute', left: 170, top: 0}}><Arrow x1={10} y1={26} x2={200} y2={26} color={C.orange} w={4} /></svg>
            <div style={{position: 'absolute', left: 390, top: 0, width: 300, height: 56, borderRadius: '10px 10px 6px 6px', border: `3px solid ${C.orange}`, background: rgba(C.orange, 0.12), fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.orange, lineHeight: '50px', paddingLeft: 56, boxSizing: 'border-box'}}>trusted code</div>
            <Padlock x={402} y={8} s={34} />
          </div>
        </In>
      ) : null}
      {/* union */}
      {S.on('s3') ? (
        <>
          <In at="s3" x={240} y={740} w={760}>
            <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
              <div style={{fontFamily: MONO, fontSize: 24, color: C.text, whiteSpace: 'pre'}}>union U</div>
              {['x: u8', 'y: bool'].map((c, i) => (
                <div key={c} style={{position: 'relative', width: 170, height: 64, borderRadius: 8, border: `3px solid ${i === 1 && S.on('26.0s') ? C.red : C.slate}`, background: rgba(i === 0 ? C.gold : C.slate, 0.1), fontFamily: MONO, fontSize: 24, color: C.text, textAlign: 'center', lineHeight: '58px'}}>
                  {c}
                  {i === 0 ? <svg width={30} height={40} style={{position: 'absolute', left: 130, top: -30}}><line x1={4} y1={2} x2={4} y2={40} stroke={C.text} strokeWidth={3} /><path d="M5,2 L28,10 L5,18 Z" fill={C.gold} /></svg> : null}
                </div>
              ))}
            </div>
          </In>
          {S.on('25.4s') ? (
            <div style={{position: 'absolute', left: lerp(1000, 736, uRead) + (S.on('26.0s') ? 20 * S.ease('26.0s', 10) : 0), top: 752, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: S.on('26.0s') ? C.red : C.blue, whiteSpace: 'pre'}}>← u.y</div>
          ) : null}
          <Lb x={1180} y={754} s={24} mono c={C.dim} at="s3">built as U {'{'} x: 3 {'}'}</Lb>
          <Err x={240} y={826} s={22} msg="requirement not met: to access this field, the union must be in the correct variant" at="26.0s" rows={[{t: 'let k = u.y;'}, {t: '        ^^^', k: 'car'}]} results={[1, 1]} />
        </>
      ) : null}
      <Illus x={420} y={182} t="map: illustration" at="1.0s" />
      <Corner />
    </>
  );
};
