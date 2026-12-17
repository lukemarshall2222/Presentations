// Scenes for section 6: What ghost code can do
import React from 'react';
import {C, M, FONT, MONO, In, H, Svg, Arrow, rgba, useS} from '../kit';
import {CodeCard, Mark, Z3, Padlock, paintRust} from '../verus';
import {Ill, Lbl, lerp, clamp01, LineGlow, lineTop, ColBox} from '../motifs';

const chip = (c: string, extra: React.CSSProperties = {}): React.CSSProperties => ({borderRadius: 10, border: `2px solid ${c}`, background: rgba(c, 0.14), padding: '4px 14px', fontFamily: MONO, fontSize: 24, color: C.text, whiteSpace: 'nowrap', ...extra});
const errLine = (t: string) => <div style={{fontFamily: MONO, fontSize: 24, color: C.text}}><span style={{color: M.bad, fontWeight: 700}}>error</span>: {t}</div>;

// ---------------------------------------------------------------- F28 Same answer twice? and recommends
export const F28: React.FC = () => {
  const S = useS();
  const PX = 1100, PY = 640, PW = 640, PH = 330;
  const gx = (v: number) => PX + (v / 20) * PW, gy = (v: number) => PY - (v / 22) * PH;
  const sLine = S.ease('4.6s', 18) * (1 - S.lin('13.9s', 10));
  const band = S.ease('16.1s', 14), full = S.ease('19.3s', 16);
  const walk = S.ease('31.2s', 30);
  return (
    <>
      <H color={C.violet}>Same answer twice? and recommends</H>
      <CodeCard x={100} y={250} w={880} s={24} gut lines={[
        {t: '// m1:  pub closed spec fn s(i: int) -> int { i + 1 }'}, {t: '//      pub proof fn p(i: int) -> int { i + 1 }'},
        {t: 'let s1 = s(10); let s2 = s(10);', m: 'p'}, {t: 'assert(s1 == s2); // succeeds', m: 'p'},
        {t: 'let p1 = p(10); let p2 = p(10);', m: 'p'}, {t: 'assert(p1 == p2); // assertion failed', m: 'p'},
      ]} hl={[{at: 's1', a: 3, b: 4, c: M.sp, until: 's2'}, {at: 's2', a: 5, b: 6, c: M.pf, until: 's3'}]} />
      {/* the plot (illustration) */}
      {S.on('s1') ? (
        <Svg style={{opacity: S.lin('s1', 10)}}>
          <line x1={PX} y1={PY} x2={PX + PW} y2={PY} stroke={C.dim} strokeWidth={3} />
          <line x1={PX} y1={PY} x2={PX} y2={PY - PH} stroke={C.dim} strokeWidth={3} />
          <text x={PX + PW} y={PY + 36} fill={C.dim} fontFamily={FONT} fontSize={24} textAnchor="end">input</text>
          <text x={PX - 12} y={PY - PH + 10} fill={C.dim} fontFamily={FONT} fontSize={24} textAnchor="end">output</text>
          <line x1={gx(10)} y1={PY - 6} x2={gx(10)} y2={PY + 6} stroke={C.dim} strokeWidth={3} />
          <text x={gx(10)} y={PY + 36} fill={C.dim} fontFamily={MONO} fontSize={24} textAnchor="middle">10</text>
          {sLine > 0 ? <line x1={gx(0)} y1={gy(1)} x2={gx(0) + (gx(20) - gx(0)) * sLine} y2={gy(1) + (gy(21) - gy(1)) * sLine} stroke={M.sp} strokeWidth={5} /> : null}
          {S.on('7.6s') && !S.on('13.9s') ? <><circle cx={gx(10)} cy={gy(11)} r={14} fill={M.sp} /><circle cx={gx(10)} cy={gy(11)} r={22} fill="none" stroke={M.sp} strokeWidth={3} /><text x={gx(10) + 30} y={gy(11) + 8} fill={M.sp} fontFamily={MONO} fontSize={26}>11</text></> : null}
          {S.on('16.1s') ? <rect x={gx(10) - 22} y={lerp(gy(14), PY - PH, full)} width={44} height={lerp(gy(8) - gy(14), PH, full) * band} fill={rgba(M.pf, 0.3)} stroke={M.pf} strokeWidth={3} /> : null}
          {S.on('22.2s') ? <><circle cx={gx(10)} cy={PY - PH * 0.8} r={13} fill={M.pf} /><circle cx={gx(10)} cy={PY - PH * 0.25} r={13} fill={M.pf} /></> : null}
        </Svg>
      ) : null}
      <Lbl x={PX + 20} y={250} s={26} c={M.sp} w={700} at="4.6s" out="13.9s">s: a mathematical function</Lbl>
      <Lbl x={PX + 20} y={250} s={26} c={M.pf} w={700} at="13.9s">p: judged only by its contract</Lbl>
      <In at="10.6s" out="13.9s" x={PX + 40} y={PY + 60} w={300}><div style={{display: 'flex', alignItems: 'center', gap: 10, fontFamily: MONO, fontSize: 30, color: C.text}}>s1 = s2</div></In>
      <Mark at="10.6s" out="13.9s" x={PX + 180} y={PY + 56} s={44} />
      <Lbl x={gx(10) + 40} y={PY - PH * 0.55} s={24} c={M.pf} at="19.3s" out="s3">no ensures: no limit</Lbl>
      <In at="22.2s" out="s3" x={PX + 40} y={PY + 60} w={300}><div style={{fontFamily: MONO, fontSize: 30, color: C.text}}>p1 = ?</div></In>
      <Mark at="22.2s" out="s3" x={PX + 180} y={PY + 56} s={44} kind="bad" />
      <Ill x={PX + PW - 160} y={PY + 50} at="s1" out="s3" />
      {/* recommends */}
      <CodeCard at="s3" x={100} y={560} w={640} s={24} gut lines={[{t: 'spec fn f(i: nat) -> nat', m: 's'}, {t: '    recommends i > 0,', m: 's'}, {t: '{', m: 's'}, {t: '    (i - 1) as nat', m: 's'}, {t: '}', m: 's'}]} />
      {S.on('s3') ? (
        <Svg style={{opacity: S.lin('s3', 10)}}>
          <line x1={790} y1={560} x2={790} y2={790} stroke={M.sp} strokeWidth={5} strokeDasharray="4 12" strokeLinecap="round" />
        </Svg>
      ) : null}
      <Lbl x={480} y={800} s={24} c={M.sp} mono at="s3" width={310} style={{textAlign: 'right'}}>recommends i &gt; 0</Lbl>
      {S.on('31.2s') ? <div style={{position: 'absolute', left: lerp(900, 640, walk), top: 512, ...chip(C.amber, {fontSize: 28})}}>f(0)</div> : null}
      <Lbl x={100} y={850} s={26} c={C.dim} at="31.8s">not an error on its own</Lbl>
      <CodeCard at="34.7s" x={1000} y={720} w={600} s={24} gut lines={[{t: 'assert(f(0) <= f(1));', m: 'p'}]} />
      <Mark at="34.7s" x={1540} y={726} s={42} kind="bad" />
      <In at="34.7s" x={1000} y={810} w={820}>
        <div style={{borderRadius: 12, background: '#0b0c10', border: `2px solid ${rgba(M.bad, 0.6)}`, padding: '10px 16px', fontFamily: MONO, fontSize: 24, lineHeight: 1.45}}>
          {S.on('36.3s') ? <div style={{color: C.dim, opacity: S.lin('36.3s', 8)}}>note: recommendation not met</div> : null}
          <div style={{color: C.text}}><span style={{color: M.bad, fontWeight: 700}}>error</span>: assertion failed</div>
        </div>
      </In>
      {S.on('36.3s') ? <Svg><Arrow at="36.3s" x1={996} y1={834} x2={750} y2={lineTop(560, 24, 2) + 16} color={C.dim} w={3} bend={-40} /></Svg> : null}
      <Lbl x={1000} y={930} s={30} c={M.sp} w={700} at="40.6s">a hint, not a rule</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- F29 What ghost code can do
export const F29: React.FC = () => {
  const S = useS();
  const split = S.ease('14.9s', 16);
  const drift = S.ease('28.4s', 40);
  const evap = S.lin('31.4s', 14);
  const mem = S.ease('38.2s', 14);
  const slot = S.ease('3.4s', 20);
  return (
    <>
      <H color={C.teal}>What ghost code can do</H>
      <div style={{position: 'absolute', left: 100, top: 240, width: 1720, height: 370, borderRadius: 22, border: `3px solid ${M.pf}`, background: rgba(M.pf, 0.05)}} />
      <div style={{position: 'absolute', left: 100, top: 660, width: 1720, height: 340, borderRadius: 22, border: `3px solid ${M.ex}`, background: rgba(M.ex, 0.05)}} />
      <div style={{position: 'absolute', left: 120, top: 250, fontFamily: FONT, fontSize: 26, fontWeight: 800, color: M.pf}}>ghost: talks about values</div>
      <div style={{position: 'absolute', left: 120, top: 670, fontFamily: FONT, fontSize: 26, fontWeight: 800, color: M.ex}}>exec: manipulates them</div>
      <div style={{position: 'absolute', left: 100, top: 630, width: 1720, height: 6, borderRadius: 3, background: rgba(C.text, 0.25 + 0.6 * mem), boxShadow: mem > 0 ? `0 0 ${20 * mem}px ${C.text}` : undefined}} />
      <Lbl x={1480} y={674} s={24} c={C.text} w={700} at="38.2s">values flow up only ↑</Lbl>
      <Ill x={1680} y={256} at={0} />
      {/* talks about / manipulates */}
      <In at="0.7s" x={130} y={310} w={300}><div style={{display: 'flex', alignItems: 'center', gap: 14}}><span style={chip(M.pf, {fontSize: 28})}>7</span><span style={{fontFamily: FONT, fontSize: 24, color: C.dim}}>← "is 7"</span></div></In>
      {S.on('3.4s') ? (
        <div style={{position: 'absolute', left: 140, top: 730, display: 'flex', gap: 120, opacity: S.lin('3.4s', 8)}}>
          {[0, 1].map(i => <div key={i} style={{width: 90, height: 60, borderRadius: 10, border: `2px dashed ${M.ex}`}} />)}
        </div>
      ) : null}
      {S.on('3.4s') ? <div style={{position: 'absolute', left: lerp(150, 360, slot), top: 738, ...chip(M.ex, {fontSize: 28})}}>7</div> : null}
      {/* int, x / 0 */}
      {S.on('8.9s') ? (
        <Svg>
          <line x1={140} y1={420} x2={140 + 700 * S.ease('8.9s', 16)} y2={420} stroke={M.sp} strokeWidth={5} />
          <polygon points={`${150 + 700 * S.ease('8.9s', 16)},420 ${134 + 700 * S.ease('8.9s', 16)},410 ${134 + 700 * S.ease('8.9s', 16)},430`} fill={M.sp} />
          <text x={140} y={404} fill={M.sp} fontFamily={MONO} fontWeight={700} fontSize={26}>int, nat</text>
        </Svg>
      ) : null}
      <In at="11.5s" x={560} y={300} w={360}><span style={chip(M.sp)}>x / 0</span><span style={{fontFamily: FONT, fontSize: 24, color: C.dim, marginLeft: 12}}>some integer</span></In>
      {/* S: copy and conjure */}
      {S.on('s3') ? (
        <>
          {[0, 1].map(i => (
            <div key={i} style={{position: 'absolute', left: 1000 + split * i * 190 + (i === 1 ? 0 : 0), top: 290 + (i === 1 && S.on('28.4s') ? drift * 420 : 0), opacity: (i === 1 && S.on('31.4s') ? 1 - evap : 1) * S.lin('s3', 8), width: 170, height: 100, boxSizing: 'border-box', borderRadius: 12, border: `3px ${split > 0.5 ? 'dashed' : 'solid'} ${M.pf}`, background: rgba(M.pf, 0.1), padding: 10}}>
              <div style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.text}}>S</div>
              <div style={{position: 'relative', fontFamily: MONO, fontSize: 22, color: C.dim, paddingLeft: 30}}><Padlock x={0} y={0} s={22} />private</div>
            </div>
          ))}
          {S.on('18.8s') ? <div style={{position: 'absolute', left: 1420, top: 290, width: 170, height: 100, boxSizing: 'border-box', borderRadius: 12, border: `3px dashed ${M.sp}`, background: rgba(M.sp, 0.1), padding: 10, opacity: S.lin('18.8s', 16)}}>
            <div style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.text}}>S</div>
            <div style={{fontFamily: MONO, fontSize: 22, color: M.sp}}>make_S()</div>
          </div> : null}
        </>
      ) : null}
      <Lbl x={1000} y={405} s={24} c={M.pf} at="14.9s" out="28.4s">copied, though not Copy</Lbl>
      <CodeCard at="17.8s" x={140} y={450} w={1180} s={22} gut lines={[
        {t: 'pub struct S { private_field: u8 }   // in another module; not Copy'},
        {t: 'uninterp spec fn make_S() -> S;', m: 's'},
        {t: 'spec fn duplicate_S(s: S) -> (S, S) { (s, s) }', m: 's'},
      ]} hl={[{at: '22.2s', a: 3, b: 3, c: M.sp}]} />
      {/* the leak that is refused */}
      <CodeCard at="28.4s" x={600} y={740} w={800} s={24} gut lines={[{t: 'fn test(s: S) { let pair = duplicate_S(s); }', m: 'e'}]} marks={[{at: '31.4s', line: 1, a: 27, b: 41}]} />
      <In at="32.6s" x={600} y={820} w={1200}>{errLine('cannot call function `…duplicate_S` with mode spec')}</In>
      {S.on('31.4s') && evap < 1 ? <div style={{position: 'absolute', left: 1190 - 40 * evap, top: 610 - 40 * evap, width: 80 + 80 * evap, height: 40 + 80 * evap, borderRadius: 60, background: `radial-gradient(${rgba(M.pf, 0.5 * (1 - evap))}, transparent 70%)`}} /> : null}
      <Lbl x={140} y={900} s={28} c={C.text} w={700} width={1600} at="35.3s">Ghost code can talk about anything; it never hands anything to the code that runs.</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- F30 Constants have modes
export const F30: React.FC = () => {
  const S = useS();
  const m1 = S.ease('3.6s', 10), m2 = S.ease('4.4s', 10, 18);
  const asFn = m1 * (1 - m2);
  const mainO = 1 - S.lin('s4', 12);
  const ts = S.ease('14.0s', 14), tz = S.ease('17.4s', 18);
  const row = S.ease('40.7s', 14);
  const twoTone = (x: number, y: number, h: number) => <div style={{position: 'absolute', left: x, top: y, width: 6, height: h, borderRadius: 3, background: `linear-gradient(180deg, ${M.sp} 50%, ${M.ex} 50%)`}} />;
  return (
    <>
      <H color={C.teal}>Constants have modes</H>
      {mainO > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: mainO}}>
          <div style={{position: 'absolute', left: 100, top: 250, height: 60, fontFamily: MONO, fontSize: 36, color: C.text}}>
            <span style={{position: 'absolute', whiteSpace: 'pre', opacity: 1 - asFn}}>{paintRust('const C: u64 = 7', 'a')}</span>
            <span style={{position: 'absolute', whiteSpace: 'pre', opacity: asFn}}>{paintRust('fn C', 'b')}<span style={{background: S.on('4.4s') ? rgba(C.amber, 0.4) : undefined, borderRadius: 6}}>()</span>{paintRust(' -> u64 { 7 }', 'c')}</span>
          </div>
          <Lbl x={720} y={258} s={26} c={C.dim} at="3.6s" out="s1">a function with no arguments</Lbl>
          <CodeCard at="s1" x={100} y={330} w={800} s={24} gut lines={[{t: 'spec const SPEC_ONE: int = 1;', m: 's'}]} />
          <CodeCard at="9.1s" x={940} y={330} w={420} s={24} gut lines={[{t: 'let x = SPEC_ONE;', m: 'e'}]} marks={[{at: '9.1s', line: 1, a: 8, b: 16, d: 0} as any]} />
          <In at="9.4s" x={1380} y={336} w={470}><span style={chip(M.bad, {fontSize: 22})}>cannot read const with mode spec</span></In>
          <CodeCard at="s2" x={100} y={420} w={800} s={24} gut lines={[{t: 'exec const C: u64 ensures C == 7 { 7 }', m: 'e'}]} />
          {S.on('14.0s') ? <div style={{position: 'absolute', left: lerp(440, 1480 + 40, tz), top: lerp(486, 455, tz), ...chip(M.sp, {fontSize: 24}), opacity: ts * (tz > 0.98 ? 0 : 1), transform: `scale(${lerp(1, 0.6, tz)})`}}>C == 7</div> : null}
          {S.on('14.0s') ? <div style={{position: 'absolute', left: 440, top: 486, ...chip(M.sp, {fontSize: 24}), opacity: ts}}>C == 7</div> : null}
          <Z3 at="14.0s" x={1500} y={420} s={0.5} />
          <Lbl x={1660} y={470} s={24} c={C.dim} at="17.4s">knows C == 7</Lbl>
          <CodeCard at="s3" x={100} y={560} w={860} s={22} gut lines={[
            {t: 'const ONE: u8 = 1;'}, {t: ''}, {t: 'fn add_one(x: u8) -> (ret: u8)', m: 'e'}, {t: '    requires x < 0xff,', m: 's'},
            {t: '    ensures ret == x + ONE,  // ONE as spec', m: 's'}, {t: '{', m: 'e'}, {t: '    x + ONE                  // ONE as exec', m: 'e'}, {t: '}', m: 'e'},
          ]} />
          {S.on('s3') ? twoTone(100 + 2 + 22 * 0.35, lineTop(560, 22, 1) + 4, 24) : null}
          <ColBox x={100} y={560} s={22} line={1} a={0} b={18} at="24.9s" out="26.9s" gut c={M.sp} />
          <ColBox x={100} y={560} s={22} line={5} a={23} b={26} at="24.9s" gut c={M.sp} />
          <ColBox x={100} y={560} s={22} line={1} a={0} b={18} at="26.9s" gut c={M.ex} />
          <ColBox x={100} y={560} s={22} line={7} a={8} b={11} at="26.9s" gut c={M.ex} />
          <In at="29.9s" x={1000} y={580} w={820}>
            <div style={{display: 'flex', gap: 16}}><span style={chip(M.ex, {fontFamily: FONT, fontSize: 26})}>a type that compiles</span><span style={chip(M.ex, {fontFamily: FONT, fontSize: 26})}>no exec calls</span></div>
          </In>
          <CodeCard at="33.0s" x={1000} y={680} w={560} s={24} gut lines={[{t: 'const C: u64 = foo();'}]} marks={[{at: '33.0s', line: 1, a: 15, b: 20}]} />
          <In at="33.0s" d={6} x={1000} y={760} w={820}>{errLine('cannot call function `…foo` with mode exec')}</In>
        </div>
      ) : null}
      <Lbl x={960} y={330} s={40} c={C.text} w={700} center width={1600} at="35.8s">A const is a function with no arguments, and it has a mode.</Lbl>
      {S.on('s4') ? (
        <div style={{position: 'absolute', left: 0, top: 520, width: 1920, display: 'flex', justifyContent: 'center', gap: 60, opacity: S.lin('s4', 12, 10)}}>
          {[['SPEC_ONE', M.sp, 'spec'], ['C', M.ex, 'exec'], ['ONE', '', 'both']].map(([n, c, m], i) => (
            <div key={n} style={{transform: `translateY(${(1 - row) * (i - 1) * 60}px)`, textAlign: 'center'}}>
              <div style={{width: 300, height: 12, borderRadius: 6, background: c || `linear-gradient(90deg, ${M.sp} 50%, ${M.ex} 50%)`, marginBottom: 16, opacity: 0.3 + 0.7 * row}} />
              <div style={chip(c || C.text, {fontSize: 34, display: 'inline-block'})}>{n}</div>
              <div style={{fontFamily: FONT, fontSize: 26, color: c || C.text, marginTop: 10, opacity: row}}>{m}</div>
            </div>
          ))}
        </div>
      ) : null}
    </>
  );
};
