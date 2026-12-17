// Chapters 7–8: approaches to evaluation; lexical scope.
import React from 'react';
import {linearGradientTint} from '@remotion/effects/linear-gradient-tint';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, Ring, interpolate, CL} from '../kit';
import {Arches, Listing, Fx, Illus, charW, lerp, clamp01, VAL, TYP, ARCS, BANDS} from '../motifs';

type S_ = ReturnType<typeof useS>;
/** A frame a fraction of the way from cue a to cue b ('END' = end of scene). */
const at = (S: S_, k: string) => (k === 'END' ? S.dur - 12 : S.at(k));
const btw = (S: S_, a: string, b: string, f: number) => at(S, a) + (at(S, b) - at(S, a)) * f;
const fadeIn = (S: S_, f0: number, d = 10) => interpolate(S.f, [f0, f0 + d], [0, 1], CL);
const fadeOut = (S: S_, f0: number, d = 10) => interpolate(S.f, [f0, f0 + d], [1, 0], CL);
/** All indexes of ch in str at or after `from`. */
const idxs = (str: string, ch: string, from = 0) => { const r: number[] = []; for (let i = from; i < str.length; i++) if (str[i] === ch) r.push(i); return r; };

const Mono: React.FC<{x: number; y: number; s?: number; c?: string; o?: number; w?: number; center?: boolean; children?: React.ReactNode}> = ({x, y, s = 30, c = C.text, o = 1, w, center, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, fontFamily: MONO, fontSize: s, fontWeight: 600, color: c, whiteSpace: 'pre', textAlign: center ? 'center' : undefined}}>{children}</div>
);
const Panel: React.FC<{x: number; y: number; w: number; h: number; c?: string; o?: number; children?: React.ReactNode}> = ({x, y, w, h, c = C.slate, o = 1, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, boxSizing: 'border-box', borderRadius: 18, background: '#0d1328', border: `2px solid ${rgba(c, 0.45)}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)'}}>{children}</div>
);
const QCard: React.FC<{x: number; y: number; w: number; children?: React.ReactNode}> = ({x, y, w, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, boxSizing: 'border-box', padding: '22px 30px', borderRadius: 18, background: rgba(C.amber, 0.08), border: `2px solid ${rgba(C.amber, 0.6)}`}}>
    <T s={22} w={800} c={C.amber} style={{letterSpacing: 2, textTransform: 'uppercase', marginBottom: 10}}>Try it</T>
    {children}
  </div>
);

// ---------------------------------------------------------------- S0701 Innermost: call-by-value
const STEPS701 = ['Evaluate the argument: 2+3 → 5', 'Substitute 5 for n in the body n + 1', 'Evaluate 5 + 1', 'Return 6'];
export const S0701: React.FC = () => {
  const S = useS();
  const reveal = btw(S, 'scratch', 'body', 0.72);
  const scr = interpolate(S.f, [reveal - 24, reveal], [0, 1], CL); // scratching progress
  const carry = S.ease('body', 24, 8);
  const eval1 = S.on('body', 110), ret = S.on('body', 200);
  const stepAt = [reveal, S.at('body', 8), S.at('body', 110), S.at('body', 200)];
  const acts = S.on('body', 110) ? 1 : 0;
  const cbvP = S.ease('cbv', 20);
  // the scratch-off card
  const CX = 560, CY = 330;
  const fiveX = lerp(CX + 404, 848, carry), fiveY = lerp(CY + 4, 548, carry);
  return (
    <>
      <H color={VAL}>Innermost: call-by-value</H>
      <Mono x={CX} y={CY} s={56}>{'successor(     )'}</Mono>
      {/* card over the argument */}
      <div style={{position: 'absolute', left: CX + 341, top: CY - 6, width: 158, height: 80, borderRadius: 10, overflow: 'hidden', border: `2px solid ${rgba(C.gold, 0.7)}`, background: '#101833'}}>
        <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 52, fontWeight: 700, color: C.gold, opacity: carry > 0.05 ? 0.25 : 1}}>5</div>
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(135deg,#b7bfcf,#e4e8f0,#9aa3b5)', clipPath: `inset(0 0 0 ${scr * 100}%)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 46, fontWeight: 700, color: '#2b3142'}}>2+3</div>
      </div>
      <In at="scratch" d={30} x={CX + 341} y={CY + 84} w={200}><T s={22} w={700} c={C.dim}>scratch-off card</T></In>
      {/* body */}
      <In at="body" x={700} y={520} w={600} h={110}>
        <Panel x={0} y={0} w={600} h={110} c={VAL}>
          <Mono x={30} y={14} s={24} c={C.dim}>body</Mono>
          <Mono x={150} y={30} s={48}>{eval1 ? (ret ? '6' : '5 + 1') : (carry > 0.95 ? '5 + 1' : 'n + 1')}</Mono>
        </Panel>
      </In>
      {S.on('body') && carry <= 0.95 ? <Mono x={fiveX} y={fiveY} s={52} c={C.gold}>5</Mono> : null}
      {/* numbered steps */}
      {STEPS701.map((t, i) => S.f >= stepAt[i] ? (
        <div key={i} style={{position: 'absolute', left: 1320, top: 300 + i * 70, width: 520, display: 'flex', gap: 14, alignItems: 'center', opacity: fadeIn(S, stepAt[i])}}>
          <div style={{width: 40, height: 40, borderRadius: 20, background: rgba(C.green, 0.2), border: `2px solid ${C.green}`, color: C.green, fontFamily: FONT, fontWeight: 800, fontSize: 22, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{i + 1}</div>
          <T s={25} w={600}>{t}</T>
        </div>
      ) : null)}
      {S.on('body', 110) ? (
        <div style={{position: 'absolute', left: 1320, top: 600, fontFamily: FONT, fontSize: 26, fontWeight: 800, color: C.gold, opacity: fadeIn(S, S.at('body', 110))}}>activations: {acts + (S.on('cbv', 60) ? 0 : 0)}</div>
      ) : null}
      {/* replay with plus, during the call-by-value part */}
      {S.on('cbv') ? (
        <div style={{position: 'absolute', left: 120, top: 700, width: 1680, opacity: cbvP}}>
          <Mono x={0} y={0} s={34}>{'successor(plus(2, 3))'}</Mono>
          <div style={{position: 'absolute', left: 520, top: -2, display: 'flex', gap: 18, alignItems: 'center'}}>
            {[{t: 'plus(2, 3) → 5', d: 30, c: C.teal}, {t: 'successor 5 → 6', d: 80, c: VAL}].map((a, i) => (
              <div key={i} style={{padding: '6px 16px', borderRadius: 10, border: `2px solid ${a.c}`, background: rgba(a.c, 0.15), fontFamily: MONO, fontSize: 26, fontWeight: 700, opacity: fadeIn(S, S.at('cbv', a.d)), whiteSpace: 'nowrap'}}>{i + 1}. activate {a.t}</div>
            ))}
            <T s={24} w={700} c={C.dim} style={{opacity: fadeIn(S, S.at('cbv', 130))}}>inside out</T>
          </div>
          <T s={30} w={700} c={C.text} style={{position: 'absolute', top: 90, opacity: fadeIn(S, S.at('cbv', 150))}}>
            <span style={{color: VAL}}>call-by-value</span> · efficient, widely used, Standard ML · <span style={{color: C.amber}}>every argument evaluated, needed or not</span>
          </T>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0702 Selective evaluation and recursion
const LEN702 = ['len ["hello","world"]', '= 1 + len ["world"]', '= 1 + 1 + len []', '= 1 + 1 + 0', '= 2'];
export const S0702: React.FC = () => {
  const S = useS();
  const lower = S.ease('bridges', 30, 75);
  const cross = S.ease('bridges', 40, 115);
  const lenOn = S.on('len');
  const dim = lenOn ? 0.35 : 1;
  const MX = 160, MY = 430;
  // a bascule bridge seen from the side: two halves that lift from the middle. up = 1 raised, 0 lowered.
  const bridge = (y: number, label: string, up: number, c: string) => (
    <div style={{position: 'absolute', left: MX + 260, top: y, width: 300, height: 20}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 150, height: 20, borderRadius: 4, background: c, transformOrigin: '0% 50%', transform: `rotate(${-40 * up}deg)`}} />
      <div style={{position: 'absolute', left: 150, top: 0, width: 150, height: 20, borderRadius: 4, background: c, transformOrigin: '100% 50%', transform: `rotate(${40 * up}deg)`}} />
      <div style={{position: 'absolute', left: 330, top: -12, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>{label}</div>
    </div>
  );
  return (
    <>
      <H color={VAL}>Selective evaluation</H>
      <div style={{opacity: dim}}>
        <In at="bridges" x={MX} y={300} w={900}><Mono x={0} y={0} s={36}>{'if c then E1 else E2'}</Mono></In>
        {/* moat */}
        <In at="bridges" d={10} x={0} y={0} from="fade">
          <div style={{position: 'absolute', left: MX + 240, top: MY - 30, width: 340, height: 260, borderRadius: 18, background: `linear-gradient(90deg, ${rgba(C.blue, 0.25)}, ${rgba(C.blue, 0.12)})`, border: `2px solid ${rgba(C.blue, 0.4)}`}} />
          <div style={{position: 'absolute', left: MX, top: MY + 70, width: 230, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.gold, textAlign: 'center'}}>c = true</div>
          <div style={{position: 'absolute', left: MX + 40, top: MY + 112}}><Illus x={0} y={0} /></div>
          {bridge(MY + 30, 'E1', 1 - lower, '#a07a4c')}
          {bridge(MY + 170, 'E2', 1, '#6a5a44')}
          <div style={{position: 'absolute', left: lerp(MX + 200, MX + 500, cross), top: MY + 22, width: 36, height: 36, borderRadius: 18, background: C.gold, opacity: S.on('bridges', 40 + 75) ? 1 : 0}} />
          <div style={{position: 'absolute', left: MX + 240, top: MY + 250, width: 500, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, opacity: fadeIn(S, S.at('bridges', 140))}}>only one branch is evaluated</div>
        </In>
      </div>
      {LEN702.map((ln, i) => {
        const t0 = btw(S, 'len', 'END', 0.05 + i * 0.16);
        return lenOn && S.f >= t0 ? <Mono key={i} x={1100} y={300 + i * 76} s={34} c={i === 4 ? C.green : C.text} o={fadeIn(S, t0)}>{ln}</Mono> : null;
      })}
    </>
  );
};

// ---------------------------------------------------------------- S0703 Outermost evaluation
const INNER = ['f(100)', '= f(f(100+11))', '= f(f(111))', '= f(101)', '= 91'];
export const S0703: React.FC = () => {
  const S = useS();
  const nin = S.on('ninety');
  const cp = S.on('copies');
  const tIn = (i: number) => btw(S, 'ninety', 'copies', 0.3 + i * 0.15);
  // outermost column timing
  const o = (f: number) => btw(S, 'copies', 'END', f);
  const hl = S.f >= o(0.12) && S.f < o(0.55);
  const testDone = S.f >= o(0.35);
  const ditto = S.f >= o(0.55);
  const occ = (k: number) => {
    // k: 0 = test copy, 1 and 2 = later copies
    if (k === 0 && testDone) return <span style={{color: C.green, fontWeight: 800}}>101</span>;
    if (k > 0 && ditto) return <span style={{color: C.green, fontWeight: 800}}>{'  〃  '}</span>;
    return <span style={{color: hl ? C.gold : C.text, background: hl ? rgba(C.gold, 0.15) : undefined}}>f(100+11)</span>;
  };
  return (
    <>
      <H color={VAL}>Outermost evaluation</H>
      {/* the rule, before the function appears */}
      <In at="outer" x={120} y={270} w={1680} out={nin ? 'ninety' : undefined}>
        <T s={32} w={700}>Substitute the actual <span style={{color: C.amber}}>unevaluated</span>; evaluate it only when it's needed.</T>
        <T s={28} w={600} c={C.dim} style={{marginTop: 12}}>When both methods finish, they give the same result.</T>
      </In>
      {nin ? (
        <>
          <In at="ninety" x={120} y={250} w={1680}><Mono x={0} y={0} s={30} c={C.gold}>{'fun f(x) = if x > 100 then x - 10 else f(f(x+11))'}</Mono><T s={22} w={700} c={C.dim} style={{position: 'absolute', top: 44}}>McCarthy's 91-function, applied to 100</T></In>
          <In at="ninety" d={10} x={120} y={350} w={760}><T s={24} w={800} c={VAL} style={{letterSpacing: 2, textTransform: 'uppercase'}}>innermost</T></In>
          {INNER.map((ln, i) => S.f >= tIn(i) ? <Mono key={i} x={120} y={400 + i * 64} s={30} c={i === 4 ? C.green : C.text} o={fadeIn(S, tIn(i))}>{ln}</Mono> : null)}
        </>
      ) : null}
      {cp ? (
        <>
          <In at="copies" x={900} y={350} w={900}><T s={24} w={800} c={C.amber} style={{letterSpacing: 2, textTransform: 'uppercase'}}>outermost</T></In>
          <div style={{position: 'absolute', left: 900, top: 400, fontFamily: MONO, fontSize: 26, fontWeight: 600, color: C.text, whiteSpace: 'pre', lineHeight: '54px', opacity: fadeIn(S, S.at('copies', 8))}}>
            <div>{'f(100)'}</div>
            <div>{'= f(f(100+11))'}</div>
            <div style={{opacity: fadeIn(S, o(0.08))}}>{'= if '}{occ(0)}{' > 100'}</div>
            <div style={{opacity: fadeIn(S, o(0.08))}}>{'     then '}{occ(1)}{' - 10'}</div>
            <div style={{opacity: fadeIn(S, o(0.08))}}>{'     else f(f('}{occ(2)}{'+11))'}</div>
            <div style={{opacity: fadeIn(S, o(0.7))}}>{'= 101 - 10'}</div>
            <div style={{opacity: fadeIn(S, o(0.8)), color: C.green}}>{'= 91'}</div>
          </div>
          {ditto ? (
            <div style={{position: 'absolute', left: 1440, top: 500, width: 400, opacity: fadeIn(S, o(0.55))}}>
              <T s={26} w={800} c={C.green}>〃 = 101</T>
              <T s={23} w={600} c={C.dim} style={{marginTop: 6}}>a clever implementation remembers the copy's value</T>
            </div>
          ) : hl ? (
            <div style={{position: 'absolute', left: 1440, top: 500, width: 400, opacity: fadeIn(S, o(0.12))}}>
              <T s={24} w={700} c={C.gold}>three copies of f(100+11)</T>
            </div>
          ) : null}
          {S.f >= o(0.85) ? <div style={{position: 'absolute', left: 120, top: 900, width: 1680, textAlign: 'center', opacity: fadeIn(S, o(0.85))}}><T s={32} w={800} c={C.green}>Both columns: 91</T></div> : null}
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0704 Short circuits (pause)
/** A small knitting machine with a scarf coming out of it to the right. len (px) is the scarf's length. */
const Knitter: React.FC<{x: number; y: number; len: number; s?: number; spin?: number}> = ({x, y, len, s = 1, spin = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `scale(${s})`, transformOrigin: '0 0'}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 180, height: 120, borderRadius: 16, background: 'linear-gradient(180deg,#5a6684,#3a4460)', border: `3px solid ${C.slate}`}} />
    <div style={{position: 'absolute', left: 20, top: -26, width: 140, height: 30, borderRadius: 8, background: '#2c3550', border: `2px solid ${C.slate}`, display: 'flex', gap: 6, padding: '4px 8px', boxSizing: 'border-box'}}>
      {Array.from({length: 9}, (_, i) => <div key={i} style={{width: 4, height: 18, background: C.dim, transform: `translateY(${Math.sin(spin + i) * 3}px)`}} />)}
    </div>
    <div style={{position: 'absolute', left: 30, top: 40, fontFamily: MONO, fontSize: 40, fontWeight: 800, color: C.text}}>F</div>
    <div style={{position: 'absolute', left: 180, top: 30, width: len, height: 60, background: `repeating-linear-gradient(90deg, ${rgba(C.red, 0.85)} 0 14px, ${rgba(C.amber, 0.85)} 14px 28px)`, borderTop: `4px dashed ${rgba('#ffffff', 0.4)}`, borderBottom: `4px dashed ${rgba('#ffffff', 0.4)}`, boxSizing: 'border-box'}} />
  </div>
);
export const S0704: React.FC = () => {
  const S = useS();
  const qf = S.at('q');
  const pre = fadeOut(S, qf, 12); // everything before the question
  const knitLen = interpolate(S.f, [S.at('knit', 20), qf], [0, 1400], CL);
  const tintOn = S.on('knit', 20);
  const ans = S.on('ans');
  const a = (d: number) => fadeIn(S, S.at('ans', d));
  return (
    <>
      <H color={VAL}>Short circuits</H>
      {S.f < qf + 12 ? (
        <div style={{position: 'absolute', inset: 0, opacity: pre}}>
          <In at="knit" x={120} y={270} w={1000}><Mono x={0} y={0} s={36}>{'true orelse F'}</Mono><Mono x={360} y={0} s={36} c={C.green}>{'= true'}</Mono></In>
          <In at="knit" d={20} x={120} y={330} w={1100}><T s={26} w={600} c={C.dim}>andalso and orelse evaluate the right operand only if they must</T></In>
          <div style={{position: 'absolute', left: 0, top: 420, width: 760, height: 260, overflow: 'hidden'}}>
            <Knitter x={140} y={60} len={knitLen} spin={S.f / 3} />
          </div>
          {/* the near part fades into the tinted colour, so the seam with the effect region is soft */}
          {tintOn ? <div style={{position: 'absolute', left: 520, top: 510, width: 240, height: 60, background: `linear-gradient(90deg, rgba(184,100,63,0), rgba(184,100,63,0.8))`, opacity: interpolate(knitLen, [200, 440], [0, 1], CL)}} /> : null}
          {/* the far end of the scarf, darkening into the distance */}
          <Fx x={760} y={420} w={1160} h={260} effects={tintOn ? [linearGradientTint({start: [0, 0.5], end: [0.9, 0.5], startColor: '#b8643f', endColor: '#05070f', amount: 0.8})] : []}>
            <div style={{position: 'absolute', left: -760, top: 0}}><Knitter x={140} y={60} len={knitLen} spin={S.f / 3} /></div>
          </Fx>
          <In at="knit" d={60} x={140} y={690} w={600}><T s={26} w={700} c={C.amber}>F never finishes</T></In>
          {S.f >= btw(S, 'knit', 'q', 0.62) ? (
            <div style={{position: 'absolute', left: 120, top: 790, opacity: fadeIn(S, btw(S, 'knit', 'q', 0.62))}}>
              <Mono x={0} y={0} s={34}>{'fun or(x, y) = if x then true else y'}</Mono>
            </div>
          ) : null}
        </div>
      ) : null}
      {/* the question: static from q until ans */}
      {S.on('q') ? (
        <div style={{opacity: fadeIn(S, qf, 12)}}>
          <QCard x={120} y={270} w={1200}>
            <div style={{fontFamily: MONO, fontSize: 34, fontWeight: 600, color: C.text}}>or(true, F)</div>
            <T s={28} w={600} style={{marginTop: 10}}>F never finishes. Under innermost evaluation? Under outermost?</T>
          </QCard>
        </div>
      ) : null}
      <Ring x={1600} y={380} />
      {ans ? (
        <>
          {/* innermost lane */}
          <div style={{position: 'absolute', left: 120, top: 520, width: 820, opacity: a(0)}}>
            <T s={24} w={800} c={VAL} style={{letterSpacing: 2, textTransform: 'uppercase'}}>innermost</T>
            <T s={26} w={600} style={{marginTop: 10}}>evaluates F first … and waits</T>
          </div>
          <div style={{position: 'absolute', left: 120, top: 640, width: 840, height: 220, opacity: a(10)}}>
            <Knitter x={360} y={40} len={280} s={0.9} spin={S.f / 3} />
            <div style={{position: 'absolute', left: lerp(0, 290, S.ease('ans', 40, 10)), top: 80, width: 36, height: 36, borderRadius: 18, background: VAL}} />
            {/* a spinning clock */}
            <svg width={90} height={90} style={{position: 'absolute', left: 120, top: 0}}>
              <circle cx={45} cy={45} r={38} fill="none" stroke={C.dim} strokeWidth={4} />
              <line x1={45} y1={45} x2={45 + 30 * Math.cos(S.f / 8)} y2={45 + 30 * Math.sin(S.f / 8)} stroke={C.amber} strokeWidth={4} strokeLinecap="round" />
            </svg>
            <T s={26} w={800} c={C.red} style={{position: 'absolute', left: 0, top: 170, opacity: a(50)}}>never finishes</T>
          </div>
          {/* outermost lane */}
          <div style={{position: 'absolute', left: 1000, top: 520, width: 820, opacity: a(70)}}>
            <T s={24} w={800} c={C.amber} style={{letterSpacing: 2, textTransform: 'uppercase'}}>outermost</T>
            <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 600, color: C.text, lineHeight: '52px', marginTop: 10, whiteSpace: 'pre'}}>
              <div>or(true, F)</div>
              <div style={{opacity: a(100)}}>= if true then true else F</div>
              <div style={{opacity: a(140), color: C.green}}>= true</div>
            </div>
            <T s={24} w={600} c={C.dim} style={{marginTop: 8, opacity: a(150)}}>F is never touched</T>
          </div>
          {S.on('builtin') ? <div style={{position: 'absolute', left: 120, top: 920, width: 1680, textAlign: 'center', opacity: fadeIn(S, S.at('builtin'))}}><T s={32} w={800} c={C.gold}>So in call-by-value ML, <span style={{fontFamily: MONO}}>orelse</span> has to be built in.</T></div> : null}
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0801 Renaming changes nothing
export const S0801: React.FC = () => {
  const S = useS();
  const inkF = S.at('ink');
  // lenticular flip: cycles while the first idea is on
  const ph = Math.max(0, S.f - S.at('lent', 30));
  const cyc = (ph / 50) % 2; // 0..2
  const tilt = S.f < inkF ? Math.sin(cyc * Math.PI) * 22 : 0;
  const showN = S.f >= S.at('lent', 30) && cyc > 1;
  const lentO = S.f < inkF ? 1 : 1 - 0.6 * S.lin('ink', 12);
  const ink = S.ease('ink', 120, 50);
  const found = S.on('ink', 170);
  const PX = 1000, PY = 300;
  // y's position inside the panel text
  const yX = PX + 40 + charW(32) * 'fun addy(x) = x + '.length + charW(32) / 2, yY = PY + 40 + 3 * 54 + 20;
  return (
    <>
      <H color={TYP}>Renaming changes nothing</H>
      <div style={{position: 'absolute', left: 120, top: 300, width: 760, height: 300, opacity: lentO}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 20, background: `repeating-linear-gradient(90deg, ${rgba('#ffffff', 0.05)} 0 6px, ${rgba('#ffffff', 0.0)} 6px 12px), #141c38`, border: `2px solid ${rgba(C.slate, 0.5)}`, transform: `perspective(900px) rotateY(${tilt}deg)`}}>
          <div style={{position: 'absolute', left: 40, top: 60, fontFamily: MONO, fontSize: 38, fontWeight: 700, color: C.text}}>
            {showN ? <>fun successor(<span style={{color: C.gold}}>n</span>) = <span style={{color: C.gold}}>n</span> + 1</> : <>fun successor(<span style={{color: C.teal}}>x</span>) = <span style={{color: C.teal}}>x</span> + 1</>}
          </div>
          <div style={{position: 'absolute', left: 40, top: 180, fontFamily: MONO, fontSize: 38, fontWeight: 700, color: C.green}}>successor(5) = 6</div>
        </div>
        <div style={{position: 'absolute', left: 0, top: 320, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim}}>tilt the card: the name changes, the value doesn't</div>
      </div>
      {S.on('ink') ? (
        <div style={{position: 'absolute', left: PX, top: PY, width: 800, height: 460, opacity: fadeIn(S, inkF)}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: '#0d1328', border: `2px solid ${rgba(C.slate, 0.45)}`, overflow: 'hidden'}}>
            <div style={{position: 'absolute', left: yX - PX - 400 * ink, top: yY - PY - 400 * ink, width: 800 * ink, height: 800 * ink, borderRadius: '50%', background: `radial-gradient(circle, ${rgba(C.violet, 0.45)} 0%, ${rgba(C.violet, 0.25)} 55%, transparent 72%)`}} />
            <div style={{position: 'absolute', left: 40, top: 40, fontFamily: MONO, fontSize: 32, fontWeight: 600, color: C.text, lineHeight: '54px', whiteSpace: 'pre'}}>
              <div style={{color: found ? C.gold : C.text, fontWeight: found ? 800 : 600}}>val y = 10</div>
              <div style={{color: C.dim}}>…</div>
              <div style={{color: C.dim}}>(* the text around it *)</div>
              <div>fun addy(x) = x + <span style={{color: C.violet, fontWeight: 800}}>y</span></div>
            </div>
          </div>
          <div style={{position: 'absolute', left: yX - PX + 26, top: yY - PY - 26, fontFamily: FONT, fontSize: 34, fontWeight: 800, color: C.violet}}>?</div>
          <div style={{position: 'absolute', left: 560, top: 470}}><Illus x={0} y={0} /></div>
          {found ? <div style={{position: 'absolute', left: 0, top: 520, width: 800, opacity: fadeIn(S, S.at('ink', 170))}}><T s={28} w={800} c={C.gold}>lexical scope: the program text decides</T></div> : null}
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0802 Val bindings
const L1 = 'let val x = 2 in x + x end';
const L2 = 'let val z = 2 in z + z end';
const L3 = 'let val x = 3 in let val y = 4 in x*x + y*y end end';
const usesAfter = (s: string, ch: string, bind: number) => idxs(s, ch, bind + 1);
export const S0802: React.FC = () => {
  const S = useS();
  const p1 = S.ease('arches', 30, 40);
  const p2 = S.ease('same', 30, 20);
  const p3 = S.ease('two', 30, 30);
  const xBind3 = L3.indexOf('x'), yBind3 = L3.indexOf('y');
  const xUses3 = idxs(L3, 'x', L3.indexOf('x*x')), yUses3 = idxs(L3, 'y', L3.indexOf('y*y'));
  const twoOn = S.on('two');
  const dimTop = twoOn ? 0.35 : 1;
  return (
    <>
      <H color={TYP}>Val bindings</H>
      {/* the schematic rule */}
      <In at="arches" x={120} y={260} w={1680} dim={twoOn ? 'two' : undefined}>
        <div style={{fontFamily: MONO, fontSize: 32, fontWeight: 600, color: C.text, whiteSpace: 'pre'}}>
          let val <span style={{color: C.teal, fontWeight: 800}}>x</span> = <span style={{background: rgba(C.red, 0.15), borderBottom: `3px solid ${C.red}`}}>E1</span> in <span style={{background: rgba(C.teal, 0.15), borderBottom: `3px solid ${C.teal}`}}>E2</span> end
        </div>
        <div style={{display: 'flex', gap: 40, marginTop: 10, fontFamily: FONT, fontSize: 23, fontWeight: 700}}>
          <span style={{color: C.teal}}>x after val: the binding</span>
          <span style={{color: C.red}}>x's in E1: not in its scope (no arch)</span>
          <span style={{color: C.teal}}>x's in E2: bound</span>
        </div>
      </In>
      <div style={{opacity: dimTop}}>
        {S.on('arches', 40) ? <Arches x={160} y={520} text={L1} s={34} arches={[{from: L1.indexOf('x'), to: usesAfter(L1, 'x', L1.indexOf('in')), p: p1}]} colorAt={i => (L1[i] === 'x' ? C.teal : undefined)} /> : null}
        {S.on('arches', 80) ? <Mono x={160 + charW(34) * (L1.length + 2)} y={520} s={34} c={C.green} o={fadeIn(S, S.at('arches', 80))}>= 4</Mono> : null}
        {S.on('same') ? <Arches x={160} y={660} text={L2} s={34} arches={[{from: L2.indexOf('z'), to: usesAfter(L2, 'z', L2.indexOf('in')), p: p2}]} colorAt={i => (L2[i] === 'z' ? C.teal : undefined)} /> : null}
        {S.on('same', 40) ? <Mono x={160 + charW(34) * (L2.length + 2)} y={660} s={34} c={C.green} o={fadeIn(S, S.at('same', 40))}>= 4</Mono> : null}
      </div>
      {twoOn ? (
        <>
          <Arches x={160} y={880} text={L3} s={34} arches={[{from: xBind3, to: xUses3, p: p3, c: C.teal}, {from: yBind3, to: yUses3, p: S.ease('two', 30, 60), c: C.gold}]} colorAt={i => (L3[i] === 'x' ? C.teal : L3[i] === 'y' ? C.gold : undefined)} />
          {S.on('two', 110) ? <Mono x={160 + charW(34) * (L3.length + 2)} y={880} s={34} c={C.green} o={fadeIn(S, S.at('two', 110))}>= 25</Mono> : null}
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0803 Nested bindings (pause)
const N0 = 'let val x = 2 in let val x = x + 1 in x * x end end';
export const S0803: React.FC = () => {
  const S = useS();
  const qf = S.at('q');
  const ans = S.on('ans');
  const outer = N0.indexOf('x');
  const inner = N0.indexOf('x', N0.indexOf('let val', 4) + 7);
  const inX1 = N0.indexOf('x', inner + 1); // the x in x + 1
  const uses = idxs(N0, 'x', N0.indexOf('x * x'));
  const ren = S.lin('ans', 20, 20); // renaming moment
  const renamed = ren > 0.5;
  const text = renamed ? N0.split('').map((c, i) => (i === inner || uses.includes(i) ? 'y' : c)).join('') : N0;
  const colorAt = (i: number) => (i === inner || uses.includes(i) ? (renamed ? C.gold : C.text) : i === outer || i === inX1 ? C.teal : undefined);
  const pa = S.ease('ans', 30, 50), pb = S.ease('ans', 30, 70);
  const v = (d: number) => fadeIn(S, S.at('ans', d));
  return (
    <>
      <H color={TYP}>Nested bindings of one name</H>
      <In at="rule" x={120} y={270} w={1680} out={'q'}>
        <T s={34} w={700}>When one name is bound twice, <span style={{color: C.gold}}>rename the inner binding first</span>, and the scopes become clear.</T>
      </In>
      {S.on('q') && !ans ? (
        <div style={{opacity: fadeIn(S, qf, 12)}}>
          <QCard x={120} y={330} w={1300}>
            <div style={{fontFamily: MONO, fontSize: 34, fontWeight: 600, color: C.text, whiteSpace: 'pre'}}>{N0}</div>
            <T s={28} w={600} style={{marginTop: 12}}>What is its value?</T>
          </QCard>
        </div>
      ) : null}
      <Ring x={1640} y={420} />
      {ans ? (
        <>
          <Arches x={140} y={520} text={text} s={36} colorAt={colorAt} arches={[{from: outer, to: [inX1], p: pa, c: C.teal}, {from: inner, to: uses, p: renamed ? pb : 0, c: C.gold}]} />
          <T s={24} w={700} c={C.dim} style={{position: 'absolute', left: 140, top: 600, opacity: v(30)}}>the inner <span style={{fontFamily: MONO, color: C.gold}}>x</span>, renamed <span style={{fontFamily: MONO, color: C.gold}}>y</span>, with its two uses</T>
          <div style={{position: 'absolute', left: 140, top: 700, display: 'flex', gap: 60, fontFamily: MONO, fontSize: 44, fontWeight: 700}}>
            <span style={{color: C.teal, opacity: v(90)}}>x = 2</span>
            <span style={{color: C.gold, opacity: v(120)}}>y = x + 1 = 3</span>
            <span style={{color: C.green, opacity: v(160)}}>y * y = 9</span>
          </div>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0804 Fun bindings
const F0 = 'let fun f(x) = E1 in E2 end';
const EV = 'let fun even(x) = x = 0 orelse even(x - 2) in even(8) end';
export const S0804: React.FC = () => {
  const S = useS();
  const cw = charW(32);
  const e1 = F0.indexOf('E1'), e2 = F0.indexOf('E2');
  const washF = S.ease('wash', 30, 30), washX = S.ease('wash', 30, 90);
  const hopOn = S.on('hop'), thOn = S.on('thimble');
  // hopscotch: 8 6 4 2 0
  const H5 = [8, 6, 4, 2, 0];
  const hopT = (i: number) => btw(S, 'hop', 'thimble', 0.22 + i * 0.12);
  let hopI = -1; H5.forEach((_, i) => { if (S.f >= hopT(i)) hopI = i; });
  const hopFrac = hopI >= 0 && hopI < 4 ? clamp01((S.f - hopT(hopI)) / 10) : 1;
  // thimble: 24 passes from 24 to 0
  const tStart = btw(S, 'thimble', 'END', 0.42), tEnd = btw(S, 'thimble', 'END', 0.82);
  const k = Math.floor(interpolate(S.f, [tStart, tEnd], [0, 24], CL)); // passes done
  const n = 24 - k;
  const side = k % 2; // 0 = even holds it (for even(24)); 1 = odd
  const topDim = hopOn ? 0.3 : 1;
  const midDim = thOn ? 0.3 : 1;
  return (
    <>
      <H color={TYP}>Fun bindings</H>
      {/* scope washes */}
      <div style={{position: 'absolute', left: 120, top: 270, opacity: topDim}}>
        <div style={{position: 'absolute', left: cw * F0.indexOf('f('), top: -4, width: cw * (F0.length - F0.indexOf('f(') - 3), height: 52, borderRadius: 8, background: rgba(C.violet, 0.22), opacity: washF}} />
        <div style={{position: 'absolute', left: cw * e1, top: 6, width: cw * 2, height: 34, borderRadius: 6, background: rgba(C.teal, 0.35), opacity: washX}} />
        <div style={{fontFamily: MONO, fontSize: 32, fontWeight: 600, color: C.text, whiteSpace: 'pre', position: 'relative'}}>{F0}</div>
        <div style={{display: 'flex', gap: 40, marginTop: 14, fontFamily: FONT, fontSize: 23, fontWeight: 700}}>
          <span style={{color: C.violet, opacity: washF}}>f: visible in E1 and E2 (recursion)</span>
          <span style={{color: C.teal, opacity: washX}}>x: only in the body E1</span>
        </div>
      </div>
      {/* hopscotch */}
      {hopOn ? (
        <div style={{position: 'absolute', left: 120, top: 420, width: 1680, opacity: fadeIn(S, S.at('hop')) * midDim}}>
          <Mono x={0} y={0} s={30}>{EV}</Mono>
          {H5.map((v, i) => (
            <div key={i} style={{position: 'absolute', left: 60 + i * 190, top: 80, width: 150, height: 110, border: `3px dashed ${rgba('#ffffff', 0.6)}`, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 44, fontWeight: 700, color: i <= hopI ? C.gold : C.dim}}>{v}</div>
          ))}
          {hopI >= 0 ? (
            <div style={{position: 'absolute', left: 60 + lerp(hopI === 0 ? 0 : (hopI - 1) * 190, hopI * 190, hopI === 0 ? 1 : hopFrac) + 55, top: 80 - Math.sin(Math.PI * (hopI === 0 ? 1 : hopFrac)) * 50 - 10, width: 40, height: 40, borderRadius: 20, background: C.red}} />
          ) : null}
          {hopI === 4 ? <div style={{position: 'absolute', left: 1060, top: 110, fontFamily: MONO, fontSize: 40, fontWeight: 800, color: C.green, opacity: fadeIn(S, hopT(4), 12)}}>→ true</div> : null}
          <T s={23} w={600} c={C.dim} style={{position: 'absolute', left: 0, top: 210, opacity: fadeIn(S, hopT(4) + 20)}}>for odd or negative x it never stops</T>
        </div>
      ) : null}
      {/* two bindings of x, then even and odd */}
      {thOn ? (
        <div style={{position: 'absolute', left: 120, top: 700, width: 1680}}>
          <Mono x={0} y={0} s={28} o={fadeIn(S, S.at('thimble'))}>{'let val x = 2 in let fun f(x) = x + 1 in f(x) end end'}</Mono>
          <Mono x={charW(28) * 54} y={0} s={28} c={C.green} o={fadeIn(S, S.at('thimble', 40))}>= 3</Mono>
          {S.f >= btw(S, 'thimble', 'END', 0.32) ? (
            <div style={{opacity: fadeIn(S, btw(S, 'thimble', 'END', 0.32))}}>
              <Mono x={0} y={70} s={26} c={C.dim}>{'let fun even(x) = … odd(x-1)  and  odd(x) = … even(x-1)  in (even(24), odd(24)) end'}</Mono>
              {['even', 'odd'].map((nm, i) => (
                <div key={nm} style={{position: 'absolute', left: 200 + i * 500, top: 140, width: 220, height: 70, borderRadius: 14, border: `3px solid ${i ? C.amber : C.teal}`, background: rgba(i ? C.amber : C.teal, side === i && k < 24 ? 0.3 : 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.text}}>{nm}</div>
              ))}
              {/* the thimble */}
              <div style={{position: 'absolute', left: lerp(290, 790, side) + (S.f < tEnd ? Math.sin((S.f - tStart) / 2) * 0 : 0), top: 104, width: 40, height: 44, borderRadius: '50% 50% 8px 8px', background: 'linear-gradient(180deg,#d8dde8,#8e97aa)', border: '2px solid #6b7489', opacity: S.f >= tStart ? 1 : 0}} />
              <Mono x={500} y={150} s={30} c={C.gold}>{S.f >= tStart ? String(n) : '24'}</Mono>
              {S.f >= tEnd ? <Mono x={1000} y={155} s={34} c={C.green} o={fadeIn(S, tEnd)}>{'(true, false)'}</Mono> : null}
            </div>
          ) : null}
        </div>
      ) : null}
    </>
  );
};
