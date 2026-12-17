// Chapters 5 and 6: lexical and dynamic scope; macros and call by name.
import React from 'react';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, Arrow, Ring} from '../kit';
import {Foot} from '../lib';
import {Fx, Illus, Who, lerp, clamp01, kw, Code, FC, LCard} from '../motifs';

// ---------------------------------------------------------------- S0501 Two rules
const NBox: React.FC<{x: number; y: number; w: number; h: number; t: string; c?: string; children?: React.ReactNode}> = ({x, y, w, h, t, c = C.slate, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 14, border: `2.5px solid ${rgba(c, 0.7)}`, background: rgba(c, 0.05)}}>
    <T s={24} w={800} c={c} mono style={{padding: '8px 14px'}}>{t}</T>
    {children}
  </div>
);
export const S0501: React.FC = () => {
  const S = useS();
  const mode = S.on('dyn') ? 1 : 0;
  const knob = S.on('dyn') ? S.ease('dyn', 12) : 0;
  const ray = mode === 0 ? S.ease('lex', 30, 10) : S.ease('dyn', 30, 14);
  return (
    <>
      <H color={FC.scope}>Two rules</H>
      <In at="prog" x={760} y={250}>
        <div style={{position: 'relative', width: 400, height: 56, borderRadius: 28, background: C.panel2, border: `2px solid ${C.line}`}}>
          <div style={{position: 'absolute', left: 4 + knob * 196, top: 4, width: 196, height: 44, borderRadius: 22, background: mode ? C.gold : C.teal}} />
          <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-around', fontFamily: FONT, fontWeight: 800, fontSize: 24}}>
            <span style={{color: mode ? C.dim : C.bg}}>lexical</span><span style={{color: mode ? C.bg : C.dim}}>dynamic</span>
          </div>
        </div>
      </In>
      <In at="prog" d={8} x={0} y={0} from="fade">
        <NBox x={160} y={350} w={760} h={520} t="program L   var n">
          <NBox x={40} y={80} w={320} h={150} t="procedure W"><T s={30} w={700} mono style={{padding: '10px 18px'}}>writeln(<span style={{color: C.text, fontWeight: 800, borderBottom: `3px solid ${mode ? C.gold : C.teal}`}}>n</span>)</T></NBox>
          <NBox x={400} y={80} w={320} h={150} t="procedure D   var n"><T s={26} w={600} mono c={C.dim} style={{padding: '10px 18px'}}>calls W</T></NBox>
        </NBox>
      </In>
      <In at="prog" d={14} x={1100} y={420}>
        <T s={24} w={800} c={C.dim} style={{marginBottom: 14}}>calls, newest first</T>
        {['W', 'D', 'L'].map((t, k) => (
          <div key={t} style={{display: 'flex', alignItems: 'center', gap: 18, marginBottom: 18}}>
            <div style={{width: 92, height: 92, borderRadius: 50, border: `3px solid ${C.gold}`, background: rgba(C.gold, mode && k === 1 && ray > 0.9 ? 0.4 : 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 34}}>{t}</div>
            <T s={22} w={600} c={C.dim}>{k === 1 ? 'has its own n' : k === 2 ? 'has n' : 'uses n'}</T>
          </div>
        ))}
      </In>
      <Svg>
        {mode === 0 && S.on('lex') ? <path d="M330,510 C300,470 260,420 340,375" stroke={C.teal} strokeWidth={6} fill="none" strokeDasharray="600" strokeDashoffset={600 * (1 - ray)} /> : null}
        {mode === 0 && ray > 0.95 ? <circle cx={345} cy={373} r={16} fill="none" stroke={C.teal} strokeWidth={4} /> : null}
        {mode === 1 ? <path d="M1146,520 C1110,560 1110,600 1146,630" stroke={C.gold} strokeWidth={6} fill="none" strokeDasharray="200" strokeDashoffset={200 * (1 - ray)} /> : null}
      </Svg>
      <In at="lex" d={20} x={160} y={890}><T s={26} w={700} c={C.teal}>{mode ? '' : 'lexical: the nearest declaration around it in the text'}</T></In>
      <In at="dyn" d={20} x={1100} y={790} w={700}><T s={26} w={700} c={C.gold}>dynamic: the newest active declaration</T></In>
      <In at="lisp" x={1100} y={880} w={700}><T s={24} w={700} c={C.dim}>most languages: lexical · early Lisp: dynamic</T></In>
    </>
  );
};

// ---------------------------------------------------------------- the teletype
const Teletype: React.FC<{x?: number; y?: number; lex: string; dyn: string; lexAt?: string; dynAt?: string; o?: number}> = ({x = 1040, y = 290, lex, dyn, lexAt, dynAt, o = 1}) => {
  const S = useS();
  const typed = (s: string, at?: string) => (at && S.on(at) ? s.slice(0, Math.min(s.length, 1 + Math.floor((S.f - S.at(at)) / 14))) : '');
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 680, height: 520, opacity: o, borderRadius: 14, background: '#efe9d8', boxShadow: '0 18px 40px rgba(0,0,0,0.5)', backgroundImage: 'repeating-linear-gradient(transparent 0 46px, rgba(0,0,0,0.06) 46px 48px)'}}>
      {[['lexical', typed(lex, lexAt), C.teal], ['dynamic', typed(dyn, dynAt), C.gold]].map(([t, v, c], i) => (
        <div key={i} style={{position: 'absolute', left: 40 + i * 330, top: 24}}>
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 26, color: '#2a3050', borderBottom: `4px solid ${c}`, paddingBottom: 4}}>{t}</div>
          {(v as string).split('').map((ch, k) => <div key={k} style={{fontFamily: MONO, fontWeight: 700, fontSize: 56, color: '#1a1f36', marginTop: 10}}>{ch}</div>)}
        </div>
      ))}
    </div>
  );
};

// ---------------------------------------------------------------- S0502 Which n? (pause)
export const S0502: React.FC = () => {
  const S = useS();
  const seq = [8, 3, 6, 3];
  const k = S.on('code', 40) ? Math.min(seq.length - 1, Math.floor((S.f - S.at('code', 40)) / 40)) : -1;
  return (
    <>
      <H color={FC.scope}>Which n?</H>
      <In at="code" x={0} y={0}><LCard active={S.on('lex') ? -1 : k >= 0 ? seq[k] : -1} /></In>
      <In at="code" d={10} x={0} y={0}><Teletype lex="LL" dyn="LD" lexAt="lex" dynAt="dyn" /></In>
      <Ring x={1380} y={900} />
    </>
  );
};

// ---------------------------------------------------------------- S0503 Renaming locals
export const S0503: React.FC = () => {
  const S = useS();
  const ren = S.on('rename', 10) ? S.lin('rename', 30, 10) : 0;
  return (
    <>
      <H color={FC.scope}>Renaming locals</H>
      <In at="quote" x={1040} y={150} w={760}><T s={30} w={600} style={{fontStyle: 'italic'}}>“… regarded this difficulty as just a bug.”</T></In>
      <Who x={1040} y={200} at="quote" d={8}>John McCarthy, on Lisp's dynamic scope, 1981</Who>
      <In at="quote" x={0} y={0}><LCard ren={ren} /></In>
      <In at="rename" x={180} y={850}>
        <div style={{display: 'flex', gap: 14, alignItems: 'center', padding: '10px 18px', borderRadius: 12, background: C.panel2, border: `2px solid ${C.teal}`}}>
          <T s={24} w={700} c={C.dim}>find</T><span style={{fontFamily: MONO, fontSize: 28, fontWeight: 800}}>n</span>
          <T s={24} w={700} c={C.dim}>replace</T><span style={{fontFamily: MONO, fontSize: 28, fontWeight: 800, color: C.teal}}>r</span>
          <T s={24} w={700} c={C.dim}>in D only</T>
        </div>
      </In>
      <In at="out" x={0} y={0}><Teletype y={300} lex="LL" dyn="LL" lexAt="out" dynAt="out" /></In>
      <Foot at="rule" d={10} y={950} s={28} c={C.text}>Renaming locals shouldn't change a program. That principle gives lexical scope.</Foot>
    </>
  );
};

// ---------------------------------------------------------------- S0601 Macro expansion
export const S0601: React.FC = () => {
  const S = useS();
  const rep = S.on('tile', 30);
  const body = S.ease('body', 26, 10);
  return (
    <>
      <H color={FC.byName}>Macro expansion</H>
      <In at="def" x={160} y={300}>
        <div style={{display: 'inline-block', padding: '26px 36px', borderRadius: 18, border: `4px solid ${C.violet}`, background: '#1a1640', fontFamily: MONO, fontWeight: 800, fontSize: 40, color: C.text}}>#define MAXBUF 4</div>
      </In>
      {[0, 1, 2].map(k => {
        if (!S.on('tile', k * 8)) return null;
        const p = S.ease('tile', 26, k * 8);
        const tx = [1300, 1210, 1400][k], ty = [318, 364, 456][k];
        return <div key={k} style={{position: 'absolute', left: lerp(300, tx, p), top: lerp(330, ty, p), transform: `scale(${lerp(1, 0.32, p)})`, transformOrigin: '0 0', opacity: p > 0.97 ? 0 : 1, padding: '20px 30px', borderRadius: 18, border: `4px solid ${C.violet}`, background: '#1a1640', fontFamily: MONO, fontWeight: 800, fontSize: 40, color: C.text}}>4</div>;
      })}
      <In at="tile" d={20} x={1060} y={280}>
        <Code x={0} y={0} w={700} s={28} lh={46} title="before compiling" lines={[
          {t: <>char buf[{rep ? <b style={{color: C.violet}}>4</b> : 'MAXBUF'}];</>},
          {t: <>{kw('if')} (n {'<'} {rep ? <b style={{color: C.violet}}>4</b> : 'MAXBUF'})</>},
          {t: <>  buf[n++] = c;</>},
          {t: <>{kw('else')} flush({rep ? <b style={{color: C.violet}}>4</b> : 'MAXBUF'});</>},
        ]} />
      </In>
      <In at="body" x={160} y={760} w={1600}>
        <div style={{display: 'flex', gap: 30, alignItems: 'center', fontFamily: MONO, fontSize: 32}}>
          <span style={{opacity: 1 - body, textDecoration: body > 0.3 ? 'line-through' : 'none'}}>… ; W ; …</span>
          <span style={{color: C.violet, opacity: body}}>… ; begin writeln(n) end ; …</span>
        </div>
        <T s={24} w={700} c={C.dim} style={{marginTop: 12}}>actuals' text for the formals, then the body's text for the call</T>
      </In>
      <Illus x={1060} y={530} />
    </>
  );
};

// ---------------------------------------------------------------- S0602 Captured
export const S0602: React.FC = () => {
  const S = useS();
  const swing = S.ease('magnet', 24, 10);
  const pulse = S.on('magnet') ? 1 + 0.08 * Math.sin(S.f / 3) : 1;
  return (
    <>
      <H color={FC.byName}>Captured</H>
      <In at="paste" x={160} y={250}><T s={26} w={800} c={C.dim}>program L's n, outside D</T>
        <div style={{marginTop: 8, display: 'inline-block', padding: '8px 18px', borderRadius: 10, border: `2.5px solid ${C.teal}`, fontFamily: MONO, fontSize: 30, fontWeight: 700}}>{kw('var')} n : char</div>
      </In>
      <In at="paste" d={6} x={160} y={420}>
        <Code x={0} y={0} w={620} s={28} lh={46} title="(a) call of W" lines={[{t: <>{kw('procedure')} D;</>}, {t: <>{kw('var')} n : char;</>, ind: 1}, {t: <>{kw('begin')}</>}, {t: <>n := 'D';</>, ind: 1}, {t: <>W</>, ind: 1}, {t: <>{kw('end')}</>}]} />
      </In>
      <In at="paste" d={20} x={900} y={420}>
        <Code x={0} y={0} w={620} s={28} lh={46} title="(b) after macro expansion" color={C.violet} lines={[{t: <>{kw('procedure')} D;</>}, {t: <><span style={{display: 'inline-block', transform: `scale(${pulse})`}}>{kw('var')} n</span> : char;</>, ind: 1}, {t: <>{kw('begin')}</>}, {t: <>n := 'D';</>, ind: 1}, {t: <><span style={{color: C.violet}}>{kw('begin')} writeln(<b style={{color: swing > 0.5 ? C.red : C.teal}}>n</b>) {kw('end')}</span></>, ind: 1}, {t: <>{kw('end')}</>}]} />
      </In>
      {S.on('magnet') ? (
        <svg width={90} height={90} style={{position: 'absolute', left: 1230, top: 470, transform: `rotate(-90deg) scale(${pulse})`}}>
          <path d="M20,10 L20,50 A25,25 0 0 0 70,50 L70,10" stroke={C.red} strokeWidth={18} fill="none" />
          <rect x={11} y={4} width={18} height={14} fill={C.slate} /><rect x={61} y={4} width={18} height={14} fill={C.slate} />
        </svg>
      ) : null}
      <Svg>
        {S.on('paste', 30) ? (() => {
          const x2 = lerp(300, 1050, swing), y2 = lerp(330, 520, swing);
          return <Arrow x1={1180} y1={668} x2={x2} y2={y2} at="paste" d={30} color={swing > 0.5 ? C.red : C.teal} bend={swing > 0.5 ? 40 : -120} />;
        })() : null}
      </Svg>
      <In at="out" x={1580} y={460}>
        <div style={{width: 160, padding: '16px 0', borderRadius: 12, background: '#efe9d8', textAlign: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 48, color: '#1a1f36'}}>L D</div>
      </In>
      <Foot at="out" d={20} y={940} s={30} c={C.text}>Naive copying gives dynamic scope.</Foot>
    </>
  );
};

// ---------------------------------------------------------------- S0603 Swap by text
export const S0603: React.FC = () => {
  const S = useS();
  const fill = S.ease('fill', 30, 10);
  const step = S.on('run') ? Math.min(3, 1 + Math.floor((S.f - S.at('run')) / 26)) : 0;
  const scroll = S.ease('miss', 40);
  const i = step >= 2 ? 99 : 2, z = step >= 1 ? 2 : '';
  const landed = S.on('miss', 40);
  const slot = (t: string, at: number) => (
    <span style={{display: 'inline-block', minWidth: 60, padding: '0 6px', margin: '0 4px', borderRadius: 6, border: `2px solid ${C.violet}`, color: fill > at ? C.violet : C.dim, textAlign: 'center'}}>{fill > at ? t : '▢'}</span>
  );
  const cells = [1, 2, 3, 4, '…', 97, 98, 99, 100];
  return (
    <>
      <H color={FC.byName}>Swap by text</H>
      <In at="fill" x={160} y={280}>
        <div style={{fontFamily: MONO, fontSize: 40, whiteSpace: 'pre', lineHeight: 1.6}}>
          z := {slot('i', 0.2)}; {slot('i', 0.4)} := {slot('A[i]', 0.6)}; {slot('A[i]', 0.8)} := z
        </div>
        <T s={24} w={700} c={C.dim}>x and y replaced by the actuals' text</T>
      </In>
      <In at="run" x={160} y={480}>
        <div style={{position: 'relative'}}>
          {[0, 1, 2].map(k => <T key={k} s={30} w={700} mono c={step - 1 === k ? C.gold : C.dim} style={{position: 'absolute', left: k * 320, top: 0, whiteSpace: 'nowrap'}}>{['z := i', 'i := A[i]', 'A[i] := z'][k]}</T>)}
        </div>
      </In>
      <In at="run" d={4} x={1320} y={440}><div style={{display: 'flex', gap: 20}}><VB2 name="i" v={i} /><VB2 name="z" v={z} /></div></In>
      <In at="run" d={8} x={0} y={0} from="fade">
        <div style={{position: 'absolute', left: 160, top: 640, width: 1600, height: 160, overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: -scroll * 520, top: 0, display: 'flex', gap: 10}}>
            {cells.map((c, k) => {
              const v = c === 2 ? 99 : c === 99 && landed ? 2 : '';
              const hit = c === 99 && landed;
              return (
                <div key={k} style={{width: 150}}>
                  <div style={{height: 80, borderRadius: 8, border: `3px solid ${hit ? C.red : C.blue}`, background: rgba(hit ? C.red : C.blue, 0.14), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 32, color: C.amber}}>{v}</div>
                  <T s={22} w={700} mono c={C.dim} center style={{marginTop: 6}}>{typeof c === 'number' ? `A[${c}]` : ''}</T>
                </div>
              );
            })}
          </div>
        </div>
      </In>
      {landed ? <T s={28} w={800} c={C.red} style={{position: 'absolute', left: 160, top: 840}}>A[99] got the 2 · A[2] still holds 99 ✗</T> : null}
    </>
  );
};
const VB2: React.FC<{name: string; v: React.ReactNode}> = ({name, v}) => (
  <div style={{width: 120}}>
    <T s={24} w={800} mono center>{name}</T>
    <div style={{marginTop: 6, height: 64, borderRadius: 10, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.14), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 34, color: C.amber}}>{v}</div>
  </div>
);

// ---------------------------------------------------------------- S0604 Call-by-name
const Sticky: React.FC<{t: string; on: boolean; children: React.ReactNode; clash?: boolean}> = ({t, on, children, clash}) => (
  <span style={{position: 'relative', display: 'inline-block', color: clash && !on ? C.red : C.text, textShadow: clash && !on ? `0 0 14px ${C.red}` : 'none'}}>
    {children}
    {on ? <span style={{position: 'absolute', left: -6, top: -4, right: -6, bottom: -4, background: '#f7d86a', color: '#2a2440', borderRadius: 4, transform: 'rotate(-4deg)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, boxShadow: '0 4px 8px rgba(0,0,0,0.4)'}}>{t}</span> : null}
  </span>
);
export const S0604: React.FC = () => {
  const S = useS();
  const c1 = S.on('clash', 20), r1 = S.on('clash', 60);
  const c2 = S.on('site', 10), r2 = S.on('site', 50);
  const L: React.CSSProperties = {fontFamily: MONO, fontSize: 32, whiteSpace: 'pre', lineHeight: 1.7};
  const vi = (k: string) => <Sticky key={k} t="j" on={r1} clash={c1}>i</Sticky>;
  return (
    <>
      <H color={FC.byName}>Call-by-name</H>
      <In at="clash" x={160} y={260}><T s={26} w={800} c={C.dim}>1. the actual A[i] replaces the formal x in the body</T>
        <div style={{...L, marginTop: 10}}>{kw('begin')} {kw('integer')} {vi('a')}; {vi('b')} := {vi('c')} + n; A[<Sticky t="" on={false} clash={c1 && !r1}>i</Sticky>] := A[<Sticky t="" on={false} clash={c1 && !r1}>i</Sticky>] + n {kw('end')}</div>
      </In>
      <In at="site" x={160} y={500}><T s={26} w={800} c={C.dim}>2. the body replaces the call P(A[i])</T>
        <div style={{...L, marginTop: 10}}>{kw('begin')} {kw('integer')} <Sticky t="m" on={r2} clash={c2}>n</Sticky>; <Sticky t="m" on={r2} clash={c2}>n</Sticky> := <Sticky t="m" on={r2} clash={c2}>n</Sticky> − 1;</div>
        <div style={{...L, paddingLeft: 60}}>{kw('begin')} {kw('integer')} <span style={{color: C.violet}}>j</span>; … A[i] := A[i] + <Sticky t="" on={false} clash={c2 && !r2}>n</Sticky>; … {kw('end')}</div>
        <div style={L}>{kw('end')}</div>
      </In>
      <In at="done" x={160} y={850}><T s={28} w={800} c={C.violet}>renamed: j for the body's i, m for the caller's n. Lexical scope kept.</T></In>
      <T s={22} w={700} c={C.dim} style={{position: 'absolute', left: 1500, top: 262}}>the Algol 60 rules</T>
    </>
  );
};
