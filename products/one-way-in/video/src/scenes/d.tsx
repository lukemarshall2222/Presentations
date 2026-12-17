// Chapters 6 and 7: breaking out; programming with invariants.
import React from 'react';
import {halftone} from '@remotion/effects/halftone';
import {C, FONT, MONO, In, T, H, rgba, useS} from '../kit';
import {Foot} from '../lib';
import {P, Code, codeY, kw, nm, as_, Token, Fx, Illus, Who, lerp, clamp01, Diamond, FBox, Dot, FPath, along, CLine} from '../motifs';

// ---------------------------------------------------------------- S0601 Special cases in loops
export const S0601: React.FC = () => {
  const S = useS();
  const cx = 600, cy = 560, r = 210;
  const ang = (a: number) => ({x: cx + r * Math.cos(a), y: cy + r * Math.sin(a)});
  const lap = S.on('track') ? ((S.f - S.at('track')) % 90) / 90 : 0;
  const brk = S.on('break') && !S.on('cont');
  const cont = S.on('cont') && !S.on('indent');
  const bp = S.lin('break', 40, 20), cp = S.lin('cont', 40, 20);
  const exitA = -Math.PI / 6, chordA = Math.PI * 0.75;
  let tok = ang(Math.PI + lap * 2 * Math.PI);
  if (brk) {
    const pre = clamp01(bp * 2), post = clamp01(bp * 2 - 1);
    const a0 = Math.PI, a1 = 2 * Math.PI + exitA;
    tok = post <= 0 ? ang(lerp(a0, a1, pre)) : {x: lerp(ang(exitA).x, cx + 470, post), y: lerp(ang(exitA).y, cy - 150, post)};
  } else if (cont) {
    const pre = clamp01(cp * 2), post = clamp01(cp * 2 - 1);
    tok = post <= 0 ? ang(lerp(Math.PI, Math.PI + (2 * Math.PI - (Math.PI - chordA)), pre)) : {x: lerp(ang(chordA).x, ang(Math.PI).x, post), y: lerp(ang(chordA).y, ang(Math.PI).y, post)};
  }
  const A: CLine[] = [
    {t: <>{kw('while')} condition {kw('do')}</>}, {t: <>{kw('if')} normal case {kw('then')}</>, ind: 1}, {t: <>handle the normal case;</>, ind: 2},
    {t: <>{kw('else')}</>, ind: 1}, {t: <>take care of the special cases;</>, ind: 2}, {t: <>{kw('end if')};</>, ind: 1}, {t: <>{kw('end while')}</>},
  ];
  const B: CLine[] = [
    {t: <>{kw('while')} condition {kw('do')}</>}, {t: <>{kw('if')} normal case {kw('then')}</>, ind: 1}, {t: <>handle the normal case;</>, ind: 2},
    {t: <><b style={{color: C.green}}>continue</b>;</>, ind: 2}, {t: <>{kw('end if')};</>, ind: 1}, {t: <>take care of the special cases;</>, ind: 1}, {t: <>{kw('end while')}</>},
  ];
  const ind = S.on('indent');
  return (
    <>
      <H color={P.ctl}>Special cases in loops</H>
      <In at="track" x={0} y={0} w={1920} h={1080} from="fade" out="indent">
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          <circle cx={cx} cy={cy} r={r} fill="none" stroke={rgba(C.slate, 0.55)} strokeWidth={14} />
          <line x1={cx - r - 26} y1={cy} x2={cx - r + 26} y2={cy} stroke={C.text} strokeWidth={6} />
          {S.on('break') ? <path d={`M${ang(exitA).x},${ang(exitA).y} L${cx + 470},${cy - 150}`} stroke={rgba(C.red, 0.85)} strokeWidth={12} strokeLinecap="round" opacity={S.lin('break', 12)} /> : null}
          {S.on('cont') ? <path d={`M${ang(chordA).x},${ang(chordA).y} L${ang(Math.PI).x + 8},${ang(Math.PI).y - 8}`} stroke={rgba(C.green, 0.85)} strokeWidth={12} strokeLinecap="round" opacity={S.lin('cont', 12)} /> : null}
        </svg>
        <T s={24} w={700} c={C.dim} style={{position: 'absolute', left: cx - r - 120, top: cy + 20}}>start</T>
        <T s={30} w={800} c={C.text} center style={{position: 'absolute', left: cx - 120, top: cy - 20, width: 240}}>loop body</T>
        {S.on('break') ? <T s={30} w={800} c={C.red} style={{position: 'absolute', left: cx + 260, top: cy - 110}}>break: out of the loop</T> : null}
        {S.on('cont') ? <T s={30} w={800} c={C.green} style={{position: 'absolute', left: cx - r - 200, top: cy - r - 70}}>continue: back to the start</T> : null}
        <Token x={tok.x} y={tok.y} s={1.3} />
        <div style={{position: 'absolute', left: 1220, top: 300, width: 600}}>
          {S.on('break') ? <T s={28} w={600} lh={1.4}>Handle a short special case, then <b style={{color: C.red}}>break</b>: the rest of the body sees only normal cases.</T> : null}
          {S.on('cont') ? <T s={28} w={600} lh={1.4} style={{marginTop: 24}}>Handle the normal case, then <b style={{color: C.green}}>continue</b>, once the loop's invariant holds again.</T> : null}
        </div>
      </In>
      {ind ? (
        <In at="indent" x={0} y={0} w={1920} h={1080} from="fade">
          <Code x={120} y={300} w={820} lines={A} lh={48} s={26} title="without continue" />
          <Code x={1000} y={300} w={820} lines={B} lh={48} s={26} title="with continue" color={C.green} />
          {[{x: 120, d: 2}, {x: 1000, d: 1}].map((m, i) => (
            <div key={i} style={{position: 'absolute', left: m.x, top: 740, display: 'flex', alignItems: 'center', gap: 16}}>
              <T s={24} w={700} c={C.dim}>special cases nested</T>
              <div style={{width: 80 * m.d * S.ease('indent', 20, 20), height: 26, borderRadius: 8, background: i ? C.green : C.red}} />
              <T s={24} w={800} c={i ? C.green : C.red}>{m.d === 2 ? 'two levels deep' : 'one level'}</T>
            </div>
          ))}
        </In>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0602 Two ways to one exit
const F = {en: [960, 250], e1: [960, 350], e2: [760, 470], s2: [600, 600], s1: [920, 600], ex: [1220, 780]};
const PA = `M960,250 L960,350 L1220,350 L1220,780`;
const PB = `M960,250 L960,350 L760,350 L760,470 L920,470 L920,600 L920,700 L1220,700 L1220,780`;
export const S0602: React.FC = () => {
  const S = useS();
  const u = S.lin('race', 80, 10);
  const a = along(PA, u), b = along(PB, u);
  return (
    <>
      <H color={P.ctl}>Two ways to one exit</H>
      <In at="diagram" x={140} y={250} w={360}>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 28, color: C.text, whiteSpace: 'pre', lineHeight: 1.5}}>
          {'while ( E₁ ) {\n  if ( E₂ ) {\n    S₁\n    '}<span style={{color: C.red}}>break;</span>{'\n  }\n  S₂\n}'}
        </div>
      </In>
      <In at="diagram" x={0} y={0} w={1920} h={1080} from="fade">
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          <FPath d="M960,250 L960,294" />
          <FPath d="M904,350 L760,350 L760,414" />
          <FPath d="M1016,350 L1220,350 L1220,772" />
          <FPath d="M704,470 L600,470 L600,568" />
          <FPath d="M816,470 L920,470 L920,568" />
          <FPath d="M600,632 L600,690 L470,690 L470,300 L952,300" />
          <FPath d="M920,632 L920,700 L1212,700" c={rgba(C.red, 0.85)} />
          <text x={780} y={338} fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={22}>true</text>
          <text x={1040} y={338} fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={22}>false</text>
          <text x={620} y={458} fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={22}>false</text>
          <text x={830} y={458} fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={22}>true</text>
          <text x={960} y={690} fill={C.red} fontFamily={MONO} fontWeight={700} fontSize={24}>break</text>
        </svg>
        <Dot x={960} y={250} /><Dot x={1220} y={780} />
        <Diamond x={960} y={350} t="E₁" /><Diamond x={760} y={470} t="E₂" />
        <FBox x={600} y={600} t="S₂" /><FBox x={920} y={600} t="S₁" />
        <T s={24} w={800} c={C.green} style={{position: 'absolute', left: 1240, top: 790}}>the one exit</T>
      </In>
      {S.on('race') ? <><Token x={a.x} y={a.y} s={1.2} /><Token x={b.x} y={b.y} s={1.2} c={C.amber} /></> : null}
      {S.on('race', 90) ? <T s={34} w={800} c={C.text} style={{position: 'absolute', left: 1320, top: 600}}>2 paths, 1 exit</T> : null}
      <In at="plank" x={140} y={820} w={760}>
        <div style={{padding: '14px 20px', borderRadius: 14, background: rgba(C.gold, 0.08), border: `2px solid ${rgba(C.gold, 0.5)}`}}>
          <T s={26} w={700}>Break and continue were already in the Plankalkül, a 1940s design.</T>
          <T s={22} w={600} c={C.dim} style={{fontStyle: 'italic', marginTop: 4}}>— Konrad Zuse; forgotten until the 1970s</T>
        </div>
      </In>
      {[['break adds real power', 'Kosaraju, 1974'], ['if + while + true/false flags can express any flow diagram', 'Böhm & Jacopini, 1966']].map(([t, w], i) => (
        <In key={w} at="badges" d={i * 30} x={1320} y={250 + i * 160} w={540}>
          <div style={{padding: '14px 20px', borderRadius: 16, background: rgba(C.teal, 0.1), border: `2.5px solid ${C.teal}`}}>
            <T s={28} w={800}>{t}</T>
            <T s={22} w={600} c={C.dim} style={{fontStyle: 'italic', marginTop: 4}}>— {w}</T>
          </div>
        </In>
      ))}
    </>
  );
};

// ---------------------------------------------------------------- S0603 Return and goto
const ARR = [5, 8, 2, 8, 4];
export const S0603: React.FC = () => {
  const S = useS();
  const scan = (start: string, x: number) => {
    const t = S.f - S.at(start, 10);
    if (t < 0) return null;
    let i = 5 - Math.floor(t / 14);
    const hit = ARR.findLastIndex(v => v === x) + 1;
    if (hit > 0 && i <= hit) return {i: hit, done: true, ret: hit, t};
    if (i < 1) return {i: 0, done: true, ret: 0, t};
    return {i, done: false, ret: -1, t};
  };
  const z = S.on('zero');
  const r = z ? scan('zero', 7) : scan('ret', 8);
  const shoot = r && r.done ? clamp01((r.t - (5 - Math.max(r.i, 1) + 1) * 14) / 18) : 0;
  const gl = S.on('goto') ? S.f - S.at('goto') : 0;
  return (
    <>
      <H color={P.ctl}>Return and goto</H>
      <In at="ret" x={0} y={0} w={1920} h={1080} from="fade" out="goto">
        <div style={{position: 'absolute', left: 140, top: 290, width: 880, height: 400, borderRadius: 20, border: `3px solid ${C.slate}`}}>
          <T s={22} w={800} c={C.dim} style={{position: 'absolute', left: 18, top: 10, letterSpacing: 2, textTransform: 'uppercase'}}>procedure find(x)</T>
        </div>
        <Code x={170} y={340} w={820} lines={[
          {t: <>{kw('for')} i := n {kw('downto')} 1 {kw('do')}</>}, {t: <>{kw('if')} x = A[i] {kw('then return')} i;</>, ind: 1}, {t: <>{kw('return')} 0</>},
        ]} lh={52} s={30} active={r ? (r.done ? (r.ret === 0 ? 2 : 1) : 1) : -1} />
        {ARR.map((v, i) => (
          <div key={i} style={{position: 'absolute', left: 200 + i * 120, top: 560, width: 100, height: 84, borderRadius: 12, border: `3px solid ${r && r.i === i + 1 ? P.ctl : P.val}`, background: rgba(P.val, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 40, color: C.text}}>{v}</div>
        ))}
        <T s={28} w={800} c={C.blue} style={{position: 'absolute', left: 820, top: 580}}>x = {z ? 7 : 8}</T>
        <Illus x={200} y={656} />
        {r && r.done && shoot > 0 ? <div style={{position: 'absolute', left: lerp(r.ret === 0 ? 200 : 200 + (r.i - 1) * 120 + 30, 1200, shoot), top: lerp(560, 300, shoot), fontFamily: MONO, fontWeight: 800, fontSize: 56, color: r.ret === 0 ? C.red : C.green}}>{r.ret}</div> : null}
        {r && r.done && shoot >= 1 ? <T s={34} w={800} c={r.ret === 0 ? C.red : C.green} style={{position: 'absolute', left: 1280, top: 320}}>{r.ret === 0 ? 'returned 0: not found' : `returned ${r.ret}`}</T> : null}
      </In>
      {S.on('goto') ? (
        <In at="goto" x={0} y={0} w={1920} h={1080} from="fade">
          <div style={{position: 'absolute', left: 300, top: 280, width: 700, height: 600, overflow: 'hidden', borderRadius: 16, border: `2px solid ${C.line}`, background: '#0d1328'}}>
            <div style={{position: 'absolute', left: 24, top: -Math.min(1400, gl * 18), fontFamily: MONO, fontSize: 26, color: C.dim, lineHeight: '38px', whiteSpace: 'pre'}}>
              {Array.from({length: 54}, (_, i) => i === 1 ? <div key={i} style={{color: C.red, fontWeight: 800}}>goto L;</div> : i === 50 ? <div key={i} style={{color: C.red, fontWeight: 800}}>L: statement</div> : <div key={i}>{['x := x + 1;', 'if a > b then c := a;', 'writeln(c);', 'read(y);'][i % 4]}</div>)}
            </div>
          </div>
          <T s={30} w={800} c={C.red} style={{position: 'absolute', left: 1060, top: 340}}>goto L → somewhere below?</T>
          <T s={30} w={800} c={C.red} style={{position: 'absolute', left: 1060, top: 400, opacity: S.lin('goto', 10, 60)}}>L: ← reached from where?</T>
          <T s={26} w={600} c={C.dim} style={{position: 'absolute', left: 1060, top: 470, opacity: S.lin('goto', 10, 80), width: 760}}>neither the go-to nor the label says where the other one is</T>
        </In>
      ) : null}
      <In at="gen" x={1060} y={600} w={760}>
        <div style={{display: 'flex', gap: 20, alignItems: 'flex-start'}}>
          <div style={{padding: '14px 18px', borderRadius: 14, border: `3px solid ${C.violet}`, background: rgba(C.violet, 0.12), fontFamily: FONT, fontWeight: 800, fontSize: 26, color: C.text}}>code generator</div>
          <div style={{fontFamily: MONO, fontSize: 24, color: C.text, lineHeight: 1.5}}>
            {['L7: t1 := a < b', 'if not t1 goto L9', 'goto L7', 'L9: …'].map((l, i) => <div key={i} style={{opacity: S.lin('gen', 6, 10 + i * 8)}}>{l}</div>)}
          </div>
        </div>
        <T s={26} w={700} c={C.violet} style={{marginTop: 12}}>programs are not always written by people</T>
        <Illus x={0} y={210} t="illustration" />
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0701 Ten percent
export const S0701: React.FC = () => {
  const S = useS();
  const ten = S.lin('ten', 20);
  const off = S.ease('roles', 26);
  return (
    <>
      <H color={P.inv}>Ten percent</H>
      {off < 1 ? (
        <div style={{position: 'absolute', left: lerp(360, -1300, off), top: 250}}>
          <In at="page" x={0} y={0} w={1200} h={640} from="fade">
            <div style={{position: 'absolute', inset: 0, background: '#efe9da', borderRadius: 8, boxShadow: '0 20px 50px rgba(0,0,0,0.5)'}} />
            <div style={{position: 'absolute', left: 40, top: 26, fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 38, color: '#2a2a2a'}}>Can you write binary search?</div>
            <Fx w={1200} h={640} effects={[halftone({dotSize: 6, dotSpacing: 7, rotation: 15, shape: 'circle', colorMode: 'source'} as any)]}>
              <div style={{position: 'absolute', left: 40, top: 92, display: 'grid', gridTemplateColumns: 'repeat(20, 52px)', gap: 4}}>
                {Array.from({length: 100}, (_, i) => {
                  const ok = [3, 17, 24, 38, 45, 59, 66, 72, 88, 97].includes(i);
                  return <svg key={i} width={52} height={96}><circle cx={26} cy={20} r={14} fill={ok && ten > 0 ? '#2e9e57' : '#555'} opacity={ok || ten === 0 ? 1 : 1 - 0.7 * ten} /><rect x={10} y={38} width={32} height={46} rx={12} fill={ok && ten > 0 ? '#2e9e57' : '#555'} opacity={ok || ten === 0 ? 1 : 1 - 0.7 * ten} /></svg>;
                })}
              </div>
            </Fx>
          </In>
          {S.on('ten') ? <T s={40} w={800} c={C.green} style={{position: 'absolute', left: 1240, top: 230, opacity: ten, width: 300}}>about 10 percent got it right</T> : null}
          <Who x={0} y={660} at="page">Jon Bentley, 1986 · more than a hundred professional programmers</Who>
          <Illus x={0} y={700} t="picture of about 10%, not data" />
        </div>
      ) : null}
      {S.on('roles') ? (
        <div style={{opacity: off}}>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            <FPath d="M960,280 L960,394" />
            <FPath d="M1016,450 L1200,450 L1200,840" />
            <FPath d="M960,506 L960,600" />
            <FPath d="M960,664 L960,720 L760,720 L760,330 L952,330" />
          </svg>
          <Diamond x={960} y={450} t="E" /><FBox x={960} y={632} t="S" />
          <text />
          {[
            {x: 980, y: 300, t: 'precondition: when it can run', c: C.blue},
            {x: 1000, y: 560, t: 'invariant: when it can stay', c: P.inv},
            {x: 1220, y: 840, t: 'postcondition: what holds on leaving', c: C.green},
          ].map((f, i) => S.on('roles', 20 + i * 25) ? (
            <div key={i} style={{position: 'absolute', left: f.x, top: f.y - 22, padding: '6px 14px', borderRadius: 10, background: rgba(f.c, 0.18), border: `2.5px solid ${f.c}`, fontFamily: FONT, fontWeight: 800, fontSize: 26, color: C.text, transform: `scale(${Math.min(1, S.sp('roles', 20 + i * 25))})`, transformOrigin: '0 50%'}}>{f.t}</div>
          ) : null)}
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0702 Every time
const XY: CLine[] = [
  {t: as_('x ≥ 0 and y > 0')},
  {t: <>{kw('while')} x ≥ y {kw('do')}</>},
  {t: as_('y > 0 and x ≥ y'), ind: 1},
  {t: <>x := x − y</>, ind: 1},
  {t: as_('x ≥ 0 and y > 0'), ind: 1},
];
export const S0702: React.FC = () => {
  const S = useS();
  // steps: line 1 (test), 2 (check), 3 (assign), 4 (check), ×3, then line 1 (test fails)
  const per = 13;
  const seq = [1, 2, 3, 4, 1, 2, 3, 4, 1, 2, 3, 4, 1];
  const k = S.on('stamp') ? Math.min(seq.length - 1, Math.floor((S.f - S.at('stamp')) / per)) : -1;
  const line = k >= 0 ? seq[k] : -1;
  const xs = [17, 17, 17, 12, 12, 12, 12, 7, 7, 7, 7, 2, 2];
  const x = k >= 0 ? xs[k] : 17;
  const passes = seq.slice(0, k + 1).filter(l => l === 3).length;
  const done = k === seq.length - 1;
  return (
    <>
      <H color={P.inv}>Every time</H>
      <In at="loop" x={0} y={0} w={1920} h={1080} from="fade">
        <Code x={160} y={290} w={720} lines={XY} lh={60} s={32} active={line} dimTo={S.on('inv') ? undefined : 3} />
        <div style={{position: 'absolute', left: 980, top: 290, display: 'flex', gap: 30}}>
          <div style={{width: 140, textAlign: 'center'}}><T s={24} w={700} c={C.dim}>x</T><div style={{marginTop: 4, height: 84, borderRadius: 14, border: `3px solid ${P.val}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 46, color: C.text}}>{x}</div></div>
          <div style={{width: 140, textAlign: 'center'}}><T s={24} w={700} c={C.dim}>y</T><div style={{marginTop: 4, height: 84, borderRadius: 14, border: `3px solid ${P.val}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 46, color: C.text}}>5</div></div>
          <Illus x={0} y={140} />
        </div>
      </In>
      {line >= 0 ? <Token x={134} y={codeY(290, line, 60)} /> : null}
      <div style={{position: 'absolute', left: 1360, top: 300}}>
        {Array.from({length: passes}, (_, i) => (
          <div key={i} style={{marginBottom: 14, padding: '8px 18px', borderRadius: 12, border: `3px solid ${C.green}`, background: rgba(C.green, 0.14), fontFamily: MONO, fontWeight: 800, fontSize: 30, color: C.text, transform: `rotate(${(i % 2 ? 1 : -1) * 2}deg)`}}>x ≥ y ✓ <span style={{fontFamily: FONT, fontSize: 24, color: C.green}}>{['1st', '2nd', '3rd'][i]} time</span></div>
        ))}
      </div>
      {done ? <T s={30} w={800} c={C.red} style={{position: 'absolute', left: 160, top: 720}}>x = 2: the test fails, ¬(x ≥ y), and control leaves</T> : null}
      <In at="after" x={160} y={640} w={1600}><T s={28} w={600} lh={1.4}>After <span style={{fontFamily: MONO}}>x := x − y</span>, x ≥ 0 still holds, because the old x was at least y.</T></In>
      <Foot at="exit" y={900} s={32}>The invariant holds for the next pass, every pass. On the way out, the test has failed.</Foot>
    </>
  );
};

// ---------------------------------------------------------------- S0703 / S0704 the table
const TBL = [7, 3, 9, 3, 5];
const CW = 104, TX = 960, TY = 600;
const Table: React.FC<{n?: number; limit?: number; vals?: (number | string)[]; hi?: number; zero?: React.ReactNode; gates?: number; tested?: number}> = ({n = 5, limit = 8, vals = TBL, hi = -1, zero, gates = 0, tested = -1}) => (
  <div style={{position: 'absolute', left: TX, top: TY}}>
    {Array.from({length: limit + 1}, (_, i) => {
      const used = i >= 1 && i <= n, spare = i === 0;
      return (
        <div key={i} style={{position: 'absolute', left: i * (CW - 12) - 360, top: 0, width: CW - 20, height: 84, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 38, color: C.text,
          border: `3px ${spare ? 'dashed' : 'solid'} ${i === hi ? P.ctl : spare ? C.teal : used ? P.val : rgba(C.slate, 0.35)}`, background: used ? rgba(P.val, 0.14) : 'transparent', opacity: !used && !spare ? 0.4 : 1}}>
          {spare ? zero ?? '' : used ? vals[i - 1] : ''}
          {gates && used && i >= tested && tested >= 0 ? (
            <div style={{position: 'absolute', top: -46, display: 'flex', gap: 6}}>
              {Array.from({length: gates}, (_, g) => <div key={g} style={{width: 22, height: 30, borderRadius: 6, background: C.gold}} />)}
            </div>
          ) : null}
        </div>
      );
    })}
    {[[0, '0'], [1, '1'], [n, 'n'], [limit, 'limit']].map(([i, l]) => <T key={String(l)} s={22} w={700} c={C.dim} center style={{position: 'absolute', left: (i as number) * (CW - 12) - 360, top: 92, width: CW - 20}}>{l}</T>)}
  </div>
);
export const S0703: React.FC = () => {
  const S = useS();
  const t = S.on('two') ? Math.floor((S.f - S.at('two', 20)) / 14) : -1;
  const at = t >= 0 ? Math.max(0, 5 - t) : -1;
  const tests = t < 0 ? 0 : Math.min(11, 2 * Math.min(5, t + 1) + (t >= 5 ? 1 : 0));
  return (
    <>
      <H color={P.inv}>A table with a spare slot</H>
      <In at="table" x={0} y={0} w={1920} h={1080} from="fade">
        <Table hi={at >= 1 ? at : -1} gates={2} tested={at >= 1 ? at : t >= 5 ? 1 : -1} />
        <T s={24} w={700} c={C.teal} style={{position: 'absolute', left: TX - 380, top: TY + 130}}>spare</T>
        <T s={24} w={700} c={C.dim} style={{position: 'absolute', left: TX + 220, top: TY + 130}}>used: A[1..n]</T>
        <T s={24} w={700} c={C.dim} style={{position: 'absolute', left: TX + 500, top: TY + 130}}>free</T>
        <Illus x={TX - 360} y={TY + 180} />
      </In>
      <In at="table" x={160} y={260} w={1600}><T s={30} w={600} lh={1.4}>find(x): the position where x was most recently inserted, or 0 if it isn't there.</T></In>
      <In at="two" x={160} y={360} w={760}>
        <div style={{fontFamily: MONO, fontSize: 26, color: C.text, lineHeight: 1.55, whiteSpace: 'pre'}}>
          {'start with the last inserted element\n'}{kw('while')}{' elements remain '}{kw('do')}{'\n  '}{kw('if')}{' this element is x '}{kw('then return')}{' its position\n  '}{kw('else')}{' consider the element to its left\nnot found, so return 0'}
        </div>
      </In>
      {S.on('two') ? (
        <div style={{position: 'absolute', left: 1200, top: 380}}>
          <T s={26} w={700} c={C.dim}>find(4): two tests per element</T>
          <T s={64} w={800} c={C.gold} mono>{tests}</T>
          <T s={24} w={700} c={C.dim}>tests so far</T>
        </div>
      ) : null}
    </>
  );
};
const SK: Record<string, CLine[]> = {
  a: [{t: <>initialization;</>}, {t: <>do the search;</>}, {t: as_('x not in the table, or the most recent x is A[i]')}, {t: <>{kw('if')} x is not in the table {kw('then return')} 0</>}, {t: <>{kw('else return')} i</>}],
  c: [{t: <span style={{color: C.green}}>A[0] := x;</span>}, {t: <>further initialization;</>}, {t: as_('x = A[i] and x not in A[i+1..n]')}, {t: <>{kw('while')} not yet time to stop {kw('do')} i := i − 1;</>}, {t: <>{kw('return')} i</>}],
  d: [{t: <>A[0] := x;</>}, {t: <>i := n;</>}, {t: <>{kw('while')} x ≠ A[i] {kw('do')} i := i − 1;</>}, {t: <>{kw('return')} i</>}],
};
export const S0704: React.FC = () => {
  const S = useS();
  const stage = S.on('final') ? 'd' : S.on('sentinel') ? 'c' : 'a';
  const sw = (cue: string) => S.lin(cue, 12);
  const o = stage === 'd' ? sw('final') : stage === 'c' ? sw('sentinel') : 1;
  // the three finds, one after another
  const finds: [number, number][] = [[3, 4], [9, 3], [4, 0]];
  const ft = S.on('trace') ? S.f - S.at('trace') : -1;
  const fi = ft < 0 ? -1 : Math.min(2, Math.floor(ft / 70));
  const local = ft < 0 ? -1 : ft - fi * 70;
  const [fx, fr] = fi >= 0 ? finds[fi] : [3, 4];
  const i = local < 0 ? -1 : Math.max(fr, 5 - Math.floor(local / 9));
  const drop = S.ease('sentinel', 22, 30);
  const zero = S.on('sentinel', 30) ? <span style={{color: C.green, transform: `translateY(${(1 - drop) * -120}px)`, display: 'inline-block'}}>{fi >= 0 ? fx : 'x'}</span> : null;
  return (
    <>
      <H color={P.inv}>Design by invariant</H>
      <In at="sketch" x={0} y={0} w={1920} h={1080} from="fade">
        <div style={{opacity: o}}>
          <Code x={120} y={270} w={960} lines={SK[stage]} lh={54} s={28} title={stage === 'a' ? '(a) initial sketch' : stage === 'c' ? '(c) the sentinel made explicit' : '(d) the final fragment'} color={stage === 'd' ? C.green : C.slate} active={stage === 'd' && i >= 0 ? 2 : -1} />
        </div>
        <Table hi={i} zero={zero} gates={S.on('half') ? 1 : 2} tested={S.on('half') ? 1 : -1} />
      </In>
      {fi >= 0 ? (
        <div style={{position: 'absolute', left: 1180, top: 290}}>
          {finds.slice(0, fi + 1).map(([x, r], k) => (
            <T key={k} s={32} w={800} mono c={k < fi || i === fr ? C.green : C.text} style={{marginBottom: 8}}>find({x}) → {k < fi || i === fr ? r : '…'}</T>
          ))}
          <Illus x={0} y={170} />
        </div>
      ) : null}
      <In at="half" x={160} y={880} w={1600}><T s={34} w={800} c={C.green} center>One test per element instead of two.</T></In>
    </>
  );
};
void nm; void Who;
