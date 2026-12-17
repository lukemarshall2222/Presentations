// Chapters 4 and 5: for and case; syntax matters.
import React from 'react';
import {venetianBlinds} from '@remotion/effects/venetian-blinds';
import {fisheye} from '@remotion/effects/fisheye';
import {tear} from '@remotion/effects/tear';
import {C, FONT, MONO, In, T, H, rgba, useS, Ring} from '../kit';
import {Foot} from '../lib';
import {P, Code, kw, Token, Fx, Illus, Who, lerp, clamp01, Diamond, FBox, Dot, FPath, along, n, layoutTree, TreeView, CLine} from '../motifs';

// ---------------------------------------------------------------- S0401 Definite iteration
const VALS0 = [7, 2, 9, 4, 1, 8];
const QS: [string, string][] = [
  ['step and limit computed', 'once'],
  ['limit tested', 'before each pass'],
  ['body may change the index?', 'no'],
  ['index defined after the loop?', 'no'],
];
export const S0401: React.FC = () => {
  const S = useS();
  const per = 16;
  const k = S.on('drum', 30) ? Math.min(6, 1 + Math.floor((S.f - S.at('drum', 30)) / per)) : 0;
  const roll = S.on('drum', 30) ? Math.min(5, (S.f - S.at('drum', 30)) / per) : 0;
  const DH = 96;
  return (
    <>
      <H color={P.ctl}>Definite iteration</H>
      <In at="drum" x={160} y={240} w={1600}><T s={40} w={700} mono>{kw('for')} i := 1 {kw('to')} limit {kw('do')} A[i] := 0</T></In>
      <In at="drum" x={0} y={0} w={1920} h={1080} from="fade">
        <T s={24} w={800} c={C.dim} style={{position: 'absolute', left: 200, top: 330, letterSpacing: 2, textTransform: 'uppercase'}}>index i</T>
        <div style={{position: 'absolute', left: 190, top: 372, width: 180, height: 200, borderRadius: 18, border: `3px solid ${P.ctl}`, overflow: 'hidden', background: '#0d1328'}}>
          <div style={{position: 'absolute', inset: 0, perspective: 500}}>
            <div style={{position: 'absolute', left: 0, top: 100, width: 180, height: 0, transformStyle: 'preserve-3d', transform: `translateZ(-120px) rotateX(${roll * 40}deg)`}}>
              {[1, 2, 3, 4, 5, 6].map((v, j) => (
                <div key={v} style={{position: 'absolute', left: 0, top: -DH / 2, width: 180, height: DH, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 72, color: C.text, backfaceVisibility: 'hidden', background: 'linear-gradient(180deg, #1b2444, #0d1328 50%, #1b2444)', transform: `rotateX(${-j * 40}deg) translateZ(120px)`}}>{v}</div>
              ))}
            </div>
          </div>
        </div>
        {VALS0.map((v, i) => (
          <div key={i} style={{position: 'absolute', left: 480 + i * 120, top: 420, width: 104, height: 96, borderRadius: 14, border: `3px solid ${i === k - 1 ? P.ctl : P.val}`, background: rgba(P.val, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 44, color: i < k ? C.blue : C.text}}>{i < k ? 0 : v}</div>
        ))}
        {[1, 2, 3, 4, 5, 6].map(i => <T key={i} s={22} w={600} c={C.dim} center style={{position: 'absolute', left: 480 + (i - 1) * 120, top: 524, width: 104}}>{i}</T>)}
        <T s={24} w={700} c={C.dim} style={{position: 'absolute', left: 1220, top: 450}}>limit = 6</T>
        <Illus x={1220} y={500} />
      </In>
      {QS.map(([q, a], i) => {
        const on = S.on('flip', 10 + i * 18);
        const p = S.ease('flip', 10, 10 + i * 18);
        return (
          <In key={q} at="qs" d={i * 8} x={190} y={620 + i * 76} w={1400}>
            <div style={{display: 'flex', alignItems: 'center', gap: 24}}>
              <div style={{position: 'relative', width: 84, height: 44, borderRadius: 44, background: on ? rgba(C.green, 0.4) : rgba(C.slate, 0.3), border: `3px solid ${on ? C.green : C.slate}`}}>
                <div style={{position: 'absolute', top: 4, left: lerp(4, 44, p), width: 30, height: 30, borderRadius: 30, background: on ? C.green : C.slate}} />
              </div>
              <T s={32} w={600} style={{width: 560}}>{q}</T>
              {on ? <T s={32} w={800} c={C.green} style={{opacity: p}}>{a}</T> : null}
            </div>
          </In>
        );
      })}
    </>
  );
};

// ---------------------------------------------------------------- S0402 Case
const ARMS: [string, string][] = [['1:', 'S₁'], ['3:', 'S₂'], ['4, 5:', 'S₃']];
export const S0402: React.FC = () => {
  const S = useS();
  const op = S.lin('open', 30, 14);
  const fold = S.ease('modula', 30, 50);
  const AX = 620, AY = 300, AH = 96;
  return (
    <>
      <H color={P.ctl}>Case</H>
      <In at="slats" x={160} y={300} w={400}>
        <T s={40} w={700} mono>{kw('case')} E {kw('of')}</T>
        {S.on('open') ? <T s={34} w={800} c={C.blue} mono style={{marginTop: 14}}>E = 3</T> : null}
        <Illus x={0} y={130} />
      </In>
      {ARMS.map(([c, st], i) => (
        <In key={c} at="slats" d={i * 6} x={AX} y={AY + i * (AH + 16)} w={720} h={AH}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 12, background: rgba(C.green, 0.12), border: `2px solid ${rgba(C.green, 0.6)}`, display: 'flex', alignItems: 'center', padding: '0 28px', fontFamily: MONO, fontWeight: 700, fontSize: 40, color: C.text, gap: 30}}><span style={{color: C.gold}}>{c}</span><span>{st}</span></div>
          <Fx w={720} h={AH} effects={i === 1 && op > 0 ? [venetianBlinds({progress: op, direction: 'horizontal', slats: 7})] : []}>
            {!(i === 1 && op >= 1) ? (
              <div style={{position: 'absolute', inset: 0, borderRadius: 12, background: 'repeating-linear-gradient(180deg, #39456b 0 12px, #2b3456 12px 14px)', display: 'flex', alignItems: 'center', padding: '0 28px', fontFamily: MONO, fontWeight: 700, fontSize: 40, color: C.gold}}>{c}</div>
            ) : null}
          </Fx>
        </In>
      ))}
      {S.on('modula') ? (
        <In at="modula" d={10} x={AX} y={AY + 3 * (AH + 16)} w={720} h={AH}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 12, background: rgba(P.mod, 0.16), border: `2px dashed ${P.mod}`, display: 'flex', alignItems: 'center', padding: '0 28px', fontFamily: MONO, fontWeight: 700, fontSize: 36, color: C.text, gap: 20}}><span style={{color: P.mod}}>default:</span><span>S₄</span><T s={22} w={700} c={P.mod} style={{marginLeft: 'auto'}}>Modula-2</T></div>
        </In>
      ) : null}
      <div style={{position: 'absolute', left: 1400, top: 300, width: 460}}>
        {['any order', 'gaps allowed', 'arms may share constants', 'no constant twice'].map((r, i) => S.on('rules', i * 16) ? (
          <div key={r} style={{display: 'flex', gap: 12, alignItems: 'center', marginBottom: 14, opacity: S.lin('rules', 10, i * 16)}}>
            <span style={{color: i === 3 ? C.red : C.green, fontWeight: 800, fontSize: 30, fontFamily: FONT}}>{i === 3 ? '✗' : '✓'}</span>
            <T s={30} w={600}>{r}</T>
          </div>
        ) : null)}
      </div>
      {S.on('modula', 40) ? (
        <div style={{position: 'absolute', left: 160, top: 800, display: 'flex', alignItems: 'center', gap: lerp(10, 0, fold), fontFamily: MONO, fontWeight: 700, fontSize: 34, color: C.text}}>
          {fold < 0.95 ? Array.from({length: 10}, (_, d) => <span key={d} style={{display: 'inline-block', width: lerp(80, 0, fold), overflow: 'hidden', opacity: 1 - fold}}>'{d}',</span>) : null}
          <span style={{marginLeft: 20, padding: '4px 14px', borderRadius: 10, border: `3px solid ${P.mod}`, background: rgba(P.mod, 0.18), opacity: fold}}>'0'..'9'</span>
          {fold > 0.9 ? <T s={26} w={700} c={P.mod} style={{marginLeft: 24}}>a range: one constant instead of ten</T> : null}
        </div>
      ) : null}
      <In at="hoare" x={1180} y={880} w={700}><T s={28} w={600} style={{fontStyle: 'italic'}}>“still most proud of”</T><Who x={0} y={40} at="hoare">C. A. R. Hoare, 1981, on the case statement</Who></In>
    </>
  );
};

// ---------------------------------------------------------------- S0403 What it costs
const LST: CLine[] = [
  {t: <><span style={{color: C.dim}}>L1:</span> evaluate E</>},
  {t: <><span style={{color: C.dim}}>L2:</span>{' '}{kw('if')} false {kw('goto')} L5</>},
  {t: <><span style={{color: C.dim}}>L3:</span> code for S</>},
  {t: <><span style={{color: C.dim}}>L4:</span>{' '}{kw('goto')} L1</>},
  {t: <><span style={{color: C.dim}}>L5:</span> …</>},
];
export const S0403: React.FC = () => {
  const S = useS();
  const used = [0, 10, 120];
  const gp = S.ease('gauge', 30);
  const tests = S.ease('tests', 24);
  const ly = (i: number) => 300 + 14 + 34 + i * 54 + 27;
  return (
    <>
      <H color={P.ctl}>What it costs</H>
      <In at="while" x={0} y={0} w={1920} h={1080} from="fade">
        <Code x={160} y={300} w={560} lines={LST} lh={54} s={30} title="while E do S, compiled" />
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          <FPath d={`M720,${ly(1)} C800,${ly(1)} 800,${ly(4)} 724,${ly(4)}`} c={C.red} p={S.ease('while', 24, 30)} />
          <FPath d={`M720,${ly(3)} C860,${ly(3)} 860,${ly(0)} 724,${ly(0)}`} c={C.green} p={S.ease('while', 24, 50)} />
          <text x={850} y={(ly(1) + ly(4)) / 2} fill={C.red} fontFamily={FONT} fontWeight={700} fontSize={22} opacity={S.lin('while', 10, 50)}>out if false</text>
          <text x={870} y={(ly(0) + ly(3)) / 2 - 30} fill={C.green} fontFamily={FONT} fontWeight={700} fontSize={22} opacity={S.lin('while', 10, 70)}>back to the top</text>
        </svg>
      </In>
      {S.on('table') ? (
        <div style={{position: 'absolute', left: 1080, top: 280, opacity: 1 - tests}}>
          <T s={24} w={800} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase', marginBottom: 10}}>jump table · case 1, 11, 121</T>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(11, 34px)', gap: 4}}>
            {Array.from({length: 121}, (_, i) => <div key={i} style={{width: 34, height: 24, borderRadius: 4, opacity: S.lin('table', 10, i * 0.25), background: used.includes(i) ? C.gold : rgba(C.slate, 0.25)}} />)}
          </div>
          {S.on('gauge') ? (
            <div style={{marginTop: 18, position: 'relative', width: 410, height: 30, borderRadius: 15, background: rgba(C.slate, 0.25)}}>
              <div style={{width: 410 * (3 / 121) * gp + 4, height: '100%', borderRadius: 15, background: C.gold}} />
              <div style={{position: 'absolute', left: 205, top: -10, width: 3, height: 50, background: C.green}} />
              <T s={22} w={800} c={C.green} style={{position: 'absolute', left: 212, top: 34}}>half</T>
              <T s={24} w={800} c={C.gold} style={{position: 'absolute', left: 0, top: 34}}>3 of 121 used</T>
            </div>
          ) : null}
        </div>
      ) : null}
      {tests > 0 ? (
        <div style={{position: 'absolute', left: 1080, top: 320, opacity: tests, fontFamily: MONO, fontWeight: 700, fontSize: 30, color: C.text, lineHeight: 1.7}}>
          <div>n := E;</div><div>{kw('if')} n = 1 {kw('then')} S₁</div><div>{kw('else if')} n = 11 {kw('then')} S₂</div><div>{kw('else if')} n = 121 {kw('then')} S₃</div>
          <T s={24} w={700} c={C.dim} style={{marginTop: 10}}>too sparse for a table: a chain of tests</T>
        </div>
      ) : null}
      {['few cases: tests', 'dense: a jump table', 'sparse and many: a hash table'].map((t, i) => (
        <In key={t} at="three" d={i * 10} x={160 + i * 560} y={800} w={520}>
          <div style={{padding: '16px 20px', borderRadius: 16, background: rgba(C.slate, 0.12), border: `2px solid ${C.line}`, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 30, color: C.text}}>{t}</div>
        </In>
      ))}
      <In at="table" x={160} y={720} w={900}><T s={22} w={600} c={C.dim} style={{fontStyle: 'italic'}}>one compiler of the time</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S0501 Details that change usability
export const S0501: React.FC = () => {
  const S = useS();
  const bulge = S.on('lens') ? Math.sin(Math.PI * Math.min(1, S.lin('lens', 120, 30))) : 0;
  return (
    <>
      <H color={P.cc}>Details that change usability</H>
      <In at="lens" x={160} y={260} w={1600}>
        <T s={34} w={500} lh={1.4} style={{fontStyle: 'italic'}}>“An accident of syntax contributed to the perceived complexity of the language.”</T>
        <Who x={0} y={110} at="lens">Dennis Ritchie, 1993, on C</Who>
      </In>
      <In at="lens" x={0} y={0} w={1920} h={1080} from="fade">
        <Fx x={560} y={440} w={800} h={260} effects={bulge > 0.02 ? [fisheye({center: [0.27, 0.5], radius: 0.2, zoom: 1 + 0.45 * bulge, fieldOfView: 1.6})] : []}>
          <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 96, color: P.cc}}>*p = *q;</div>
        </Fx>
        <Illus x={880} y={710} />
        <T s={26} w={700} c={C.dim} center style={{position: 'absolute', left: 560, width: 800, top: 760}}>the prefix * follows a pointer</T>
      </In>
      {['where the semicolons go', 'the else that dangles'].map((t, i) => (
        <In key={t} at="two" d={i * 12} x={360 + i * 640} y={860} w={560}>
          <div style={{padding: '14px 0', textAlign: 'center', borderRadius: 16, border: `2px solid ${C.line}`, background: rgba(C.slate, 0.1), fontFamily: FONT, fontWeight: 800, fontSize: 32, color: C.text}}>{t}</div>
        </In>
      ))}
    </>
  );
};

// ---------------------------------------------------------------- S0502 Separators, terminators, empty statements
const T37 = layoutTree(n('S', 'begin', n('SL', n('SL', n('SL', n('S', 'stmt₁')), ';', n('S', 'stmt₂')), ';', n('S', 'stmt₃')), 'end'), {x0: 200, x1: 1100, y0: 520, dy: 72});
const T39 = layoutTree(n('S', 'begin', n('SL', n('SL', n('SL', n('SL', n('S', 'stmt₁')), ';', n('S', 'stmt₂')), ';', n('S', 'stmt₃')), ';', n('S', '(empty)')), 'end'), {x0: 200, x1: 1300, y0: 520, dy: 64});
const Posts: React.FC<{y: number; term: boolean; label: string}> = ({y, term, label}) => (
  <div style={{position: 'absolute', left: 160, top: y, display: 'flex', alignItems: 'center', gap: 14}}>
    <T s={26} w={800} c={C.gold} style={{width: 190}}>{label}</T>
    {[1, 2, 3].map(i => (
      <React.Fragment key={i}>
        <div style={{padding: '10px 22px', borderRadius: 12, background: rgba(C.blue, 0.14), border: `2.5px solid ${C.blue}`, fontFamily: MONO, fontWeight: 700, fontSize: 28, color: C.text}}>stmt{'₁₂₃'[i - 1]}</div>
        {term || i < 3 ? <div style={{width: 12, height: 70, borderRadius: 4, background: C.gold, position: 'relative'}}><span style={{position: 'absolute', top: -34, left: -4, fontFamily: MONO, fontWeight: 800, fontSize: 30, color: C.gold}}>;</span></div> : null}
      </React.Fragment>
    ))}
  </div>
);
export const S0502: React.FC = () => {
  const S = useS();
  const ex = S.on('extra');
  return (
    <>
      <H color={P.pas}>Separators, terminators, empty statements</H>
      <In at="posts" x={0} y={0} w={1920} h={1080} from="fade" out="ghosts">
        <Posts y={270} term={false} label="separators" />
        <Posts y={380} term={true} label="terminators" />
        <T s={24} w={600} c={C.dim} style={{position: 'absolute', left: 1180, top: 395}}>believed to cause fewer errors</T>
      </In>
      {S.on('tree') ? (
        <div style={{opacity: S.on('ghosts') ? 1 - S.lin('ghosts', 12) : 1}}>
          {!ex ? <TreeView L={T37} kind="parse" at="tree" step={3} s={0.72} /> : <TreeView L={T39} kind="parse" at="extra" step={1} s={0.68} sty={id => (T39.byId[id].t === '(empty)' || id === 'r10' || id === 'r12' ? {ring: rgba(C.green, 0.9)} : undefined)} />}
          <T s={26} w={700} c={ex ? C.green : C.dim} style={{position: 'absolute', left: 1360, top: 600, width: 460}}>{ex ? 'begin stmt ; stmt ; stmt ; end — the last ; separates stmt₃ from an empty statement' : 'begin stmt ; stmt ; stmt end'}</T>
        </div>
      ) : null}
      {S.on('ghosts') ? (
        <div style={{position: 'absolute', left: 160, top: 420, display: 'flex', gap: 14, alignItems: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 40, color: C.text}}>
          {['begin', ';', '∅', 'stmt', ';', '∅', ';', 'stmt', ';', '∅', ';', '∅', ';', '∅', 'end'].map((t, i) => (
            <span key={i} style={{color: t === '∅' ? rgba(C.green, 0.8) : t === ';' ? C.gold : t === 'begin' || t === 'end' ? P.kw : C.text, opacity: t === '∅' ? S.lin('ghosts', 10, 20 + i * 2) : 1, fontSize: t === '∅' ? 30 : 40}}>{t}</span>
          ))}
        </div>
      ) : null}
      {S.on('ghosts') ? <T s={26} w={700} c={C.green} style={{position: 'absolute', left: 160, top: 500}}>∅ = an empty statement</T> : null}
      <Foot at="ghosts" d={40} y={900} s={32} c={C.text}>So semicolons become significant: one more can change what a program does.</Foot>
    </>
  );
};

// ---------------------------------------------------------------- S0503 One stray semicolon
const LINE = 'if expr then ; stmt';
export const S0503: React.FC = () => {
  const S = useS();
  const tp = S.lin('tear', 26);
  const torn = S.on('tear', 26);
  const drift = S.ease('tear', 30, 26);
  const ux = S.lin('token', 60);
  // small flow: entry → diamond → (true: empty box) / (false: bypass) → join → stmt
  const d = `M1280,560 L1280,620 L1460,620 L1460,800 L1280,800 L1280,840`;
  const tk = along(d, ux);
  return (
    <>
      <H color={C.amber}>One stray semicolon</H>
      <Ring x={1500} y={500} />
      <In at="q" x={0} y={0} w={1920} h={1080} from="fade">
        {!torn ? (
          <Fx x={160} y={300} w={1000} h={200} effects={tp > 0 ? [tear({progress: tp, angle: 90, rotation: 4, jaggedness: 0.6})] : []}>
            <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 64, color: C.text, whiteSpace: 'pre'}}>{kw('if')} expr {kw('then')}{' '}<span style={{color: C.gold}}>;</span> stmt</div>
          </Fx>
        ) : (
          <>
            <div style={{position: 'absolute', left: 200, top: 340, display: 'flex', alignItems: 'center', gap: 18, fontFamily: MONO, fontWeight: 800, fontSize: 56, color: C.text, whiteSpace: 'pre'}}>
              {kw('if')} expr {kw('then')}
              <div style={{width: 120, height: 70, borderRadius: 10, border: `3px dashed ${C.green}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, color: C.green}}>empty</div>
              <span style={{color: C.gold}}>;</span>
            </div>
            <div style={{position: 'absolute', left: lerp(860, 200, drift), top: lerp(340, 470, drift), fontFamily: MONO, fontWeight: 800, fontSize: 56, color: C.text}}>stmt</div>
          </>
        )}
        <div style={{position: 'absolute', left: 200, top: 560}}><span style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, padding: '4px 14px', borderRadius: 10, background: rgba(C.red, 0.2), border: `2px solid ${C.red}`, color: C.text}}>expr = false</span></div>
      </In>
      {S.on('tear', 40) ? <T s={34} w={800} c={C.green} style={{position: 'absolute', left: 200, top: 640}}>Yes, always: the if ends at the semicolon.</T> : null}
      {S.on('token') ? (
        <>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            <FPath d="M1280,560 L1280,620" /><FPath d="M1220,620 L1100,620 L1100,700" head={false} /><FPath d="M1100,740 L1100,800 L1276,800" />
            <FPath d="M1340,620 L1460,620 L1460,800 L1284,800" />
            <FPath d="M1280,800 L1280,836" />
            <text x={1120} y={608} fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={20}>true</text>
            <text x={1380} y={608} fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={20}>false</text>
          </svg>
          <Diamond x={1280} y={620} t="expr" r={60} />
          <FBox x={1100} y={720} t="∅" w={90} h={44} c={C.green} />
          <FBox x={1280} y={880} t="stmt" w={140} h={60} />
          <Token x={tk.x} y={tk.y} s={1.1} />
        </>
      ) : null}
      <In at="else" x={200} y={780} w={820}>
        <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 40, color: C.text, whiteSpace: 'pre'}}>{kw('if')} expr {kw('then')} S₁ <span style={{color: C.red}}>;</span>{' '}<span style={{textDecoration: `underline wavy ${C.red}`, textUnderlineOffset: 8}}>{kw('else')}</span> S₂</div>
        <T s={26} w={700} c={C.red} style={{marginTop: 14}}>syntax error: no statement starts with else</T>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0504 Closing keywords
export const S0504: React.FC = () => {
  const S = useS();
  const semis = [0, 1, 2].map(i => {
    const t = S.f - S.at('book', 30 + i * 10);
    if (t < 0) return null;
    const y = t < 16 ? lerp(180, 340, (t / 16) ** 2) : 340 - 30 * Math.abs(Math.sin((t - 16) / 4)) * Math.exp(-(t - 16) / 10);
    return {x: 760 + i * 90, y};
  });
  const sweep = S.ease('sweep', 30);
  const ends = [0, 1, 2].map(i => {
    const t = S.f - S.at('pile', 10 + i * 8);
    if (t < 0) return null;
    const y = Math.min(860 - i * 62, lerp(560, 860 - i * 62, (t / 18) ** 2));
    return {y, rot: (i - 1) * 8 * clamp01(t / 18)};
  });
  return (
    <>
      <H color={P.mod}>Closing keywords</H>
      <In at="book" x={0} y={0} w={1920} h={1080} from="fade" out="dangle">
        <div style={{position: 'absolute', left: 280, top: 300, padding: '18px 22px', borderRadius: '18px 4px 4px 18px', background: rgba(P.mod, 0.18), border: `3px solid ${P.mod}`, fontFamily: MONO, fontWeight: 800, fontSize: 40, color: C.text}}>{kw('if')} expr {kw('then')}</div>
        <div style={{position: 'absolute', left: 700, top: 330, width: 360, height: 60, borderBottom: `3px dashed ${rgba(C.slate, 0.5)}`}}><T s={22} w={700} c={C.dim} style={{position: 'absolute', top: 66}}>a statement list</T></div>
        <div style={{position: 'absolute', left: 1080, top: 300, padding: '18px 22px', borderRadius: '4px 18px 18px 4px', background: rgba(P.mod, 0.18), border: `3px solid ${P.mod}`, fontFamily: MONO, fontWeight: 800, fontSize: 40, color: P.kw}}>end</div>
        {semis.map((s, i) => s ? <div key={i} style={{position: 'absolute', left: s.x, top: s.y - 10, fontFamily: MONO, fontWeight: 800, fontSize: 48, color: C.gold}}>;</div> : null)}
        <T s={28} w={700} c={C.green} style={{position: 'absolute', left: 280, top: 460}}>stray semicolons between then and end are harmless</T>
      </In>
      {S.on('dangle') ? (
        <In at="dangle" x={0} y={0} w={1920} h={1080} from="fade" out="pile">
          <div style={{position: 'absolute', left: 160, top: 300, fontFamily: MONO, fontWeight: 800, fontSize: 40, color: C.text, whiteSpace: 'pre'}}><span style={{color: P.pas}}>Pascal</span>{'    '}{kw('if')} E {kw('then')}{' '}{kw('if')} E {kw('then')} S {kw('else')} S</div>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            <path d="M976,292 C900,196 500,196 424,292" fill="none" stroke={rgba(C.red, 0.7)} strokeWidth={4} strokeDasharray="10 8" />
            <path d="M976,292 C930,236 710,236 664,292" fill="none" stroke={C.green} strokeWidth={4} />
            <text x={760} y={232} fill={C.green} fontFamily={FONT} fontWeight={700} fontSize={22}>nearest if</text>
          </svg>
          <div style={{position: 'absolute', left: 160, top: 470, fontFamily: MONO, fontWeight: 800, fontSize: 36, color: C.text, whiteSpace: 'pre', opacity: S.lin('dangle', 12, 40)}}><span style={{color: P.mod}}>Modula-2</span>{'  '}{kw('if')} E {kw('then')}{' '}{kw('if')} E {kw('then')} S <span style={{color: P.mod, background: rgba(P.mod, 0.25), borderRadius: 6}}>end</span>{' '}{kw('else')} S {kw('end')}</div>
          <div style={{position: 'absolute', left: 160, top: 550, fontFamily: MONO, fontWeight: 800, fontSize: 36, color: C.text, whiteSpace: 'pre', opacity: S.lin('dangle', 12, 60)}}>{'          '}{kw('if')} E {kw('then')}{' '}{kw('if')} E {kw('then')} S {kw('else')} S <span style={{color: P.mod, background: rgba(P.mod, 0.25), borderRadius: 6}}>end</span>{' '}{kw('end')}</div>
          <T s={26} w={700} c={P.mod} style={{position: 'absolute', left: 160, top: 640, opacity: S.lin('dangle', 12, 70)}}>the ends say which if the else belongs to</T>
        </In>
      ) : null}
      {S.on('pile') ? (
        <>
          <Code x={160} y={300} w={760} lines={(sweep < 0.5 ? [
            {t: <>{kw('if')} e₁ {kw('then')} s₁</>}, {t: <>{kw('else if')} e₂ {kw('then')} s₂</>}, {t: <>{kw('else if')} e₃ {kw('then')} s₃</>}, {t: <>{kw('else')} s₄</>},
          ] : [
            {t: <>{kw('if')} e₁ {kw('then')} s₁</>}, {t: <><span style={{color: P.mod}}>elsif</span> e₂ {kw('then')} s₂</>}, {t: <><span style={{color: P.mod}}>elsif</span> e₃ {kw('then')} s₃</>}, {t: <>{kw('else')} s₄</>}, {t: <>{kw('end')}</>},
          ])} lh={54} s={32} title={sweep < 0.5 ? 'with closing ends' : 'with elsif'} color={sweep < 0.5 ? C.slate : P.mod} />
          {ends.map((e, i) => e ? (
            <div key={i} style={{position: 'absolute', left: lerp(1180 + i * 10, 1180, sweep), top: lerp(e.y, 620, sweep), transform: `rotate(${e.rot * (1 - sweep)}deg)`, opacity: i === 0 ? 1 : 1 - sweep, padding: '8px 30px', borderRadius: 10, background: rgba(P.kw, 0.2), border: `3px solid ${P.kw}`, fontFamily: MONO, fontWeight: 800, fontSize: 40, color: P.kw}}>end</div>
          ) : null)}
          {sweep > 0 ? <T s={28} w={700} c={P.mod} style={{position: 'absolute', left: 1180, top: 560, opacity: sweep}}>one end for the whole chain</T> : null}
        </>
      ) : null}
    </>
  );
};
void Dot; void clamp01;
