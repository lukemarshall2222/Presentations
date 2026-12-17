// Chapters 0 and 1: Cold open; What goes wrong without classes (S0001–S0106).
import React from 'react';
import {duotone} from '@remotion/effects/duotone';
import {liquidContours} from '@remotion/effects/liquid-contours';
import {C, FONT, MONO, In, T, H, rgba, useS, Ring, Svg, Arrow, Chip, interpolate, CL} from '../kit';
import {DATA, TC, Star, DictCard, Slot, MiniCard, CopyGrid, HsLine, Hs, Ctx, Fx, Illus, Lab, Bool, lerp, clamp01, charW} from '../motifs';

type SS = ReturnType<typeof useS>;
const V = DATA.value;

// ================================================================ S0001 Two adjectives
/** One list drawn as cells, with an optional counter ring on cell k. */
const ListCells: React.FC<{x: number; y: number; items: string[]; k: number; color: string; cw?: number}> = ({x, y, items, k, color, cw = 96}) => (
  <>
    {items.map((it, i) => (
      <div key={i} style={{position: 'absolute', left: x + i * (cw + 12), top: y, width: cw, height: 70, boxSizing: 'border-box', borderRadius: 12, border: `3px solid ${i === k ? C.gold : rgba(color, 0.7)}`, background: i === k ? rgba(C.gold, 0.16) : rgba(color, 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.text, boxShadow: i === k ? `0 0 22px ${rgba(C.gold, 0.6)}` : undefined}}>{it}</div>
    ))}
  </>
);

export const S0001: React.FC = () => {
  const S = useS();
  const st = S.at('star');
  const th = interpolate(S.f, [st + 6, st + 30], [0.98, 0.5], CL);   // duotone: one glyph, then two tones
  const sIn = S.sp('star');
  const mach = S.ease('machine', 18);
  const par = S.at('param');
  // lockstep counter: one step every 16 frames, the same motion on both lists
  const step = S.f < par + 24 ? -1 : Math.floor((S.f - par - 24) / 16);
  const kL = step >= 0 && step < 3 ? step : -1, kR = step >= 0 && step < 2 ? step : -1;
  const doneL = step >= 3, doneR = step >= 2;
  const GW = 300, GX = 960 - GW / 2, GY = 200;
  return (
    <>
      <H color={C.gold} sub="Christopher Strachey, 1967">Two adjectives</H>
      <In at="star" x={100} y={300} from="left"><Chip color={C.gold} size={28}>ad hoc polymorphism</Chip></In>
      {/* the two expressions, each with its own small star */}
      <In at="star" d={4} x={180} y={410} from="left">
        <div style={{display: 'flex', alignItems: 'center', gap: 70, fontFamily: MONO, fontSize: 76, fontWeight: 700, color: C.blue}}><span>3</span><span style={{width: 40}} /><span>3</span></div>
      </In>
      {S.on('star', 4) ? <Star x={300} y={460} r={22} mono={C.blue} o={Math.min(1, S.sp('star', 4) * 1.5)} /> : null}
      <In at="star" d={8} x={1330} y={410} from="right">
        <div style={{display: 'flex', alignItems: 'center', gap: 70, fontFamily: MONO, fontSize: 76, fontWeight: 700, color: C.green}}><span>3.14</span><span style={{width: 40}} /><span>3.14</span></div>
      </In>
      {S.on('star', 8) ? <Star x={1594} y={460} r={22} mono={C.green} o={Math.min(1, S.sp('star', 8) * 1.5)} /> : null}
      {/* the big two-tone star under duotone */}
      {S.on('star') ? (
        <div style={{opacity: Math.min(1, sIn * 1.6), transform: `scale(${0.6 + 0.4 * sIn})`, transformOrigin: `960px ${GY + GW / 2}px`, position: 'absolute', inset: 0}}>
          <Fx x={GX} y={GY} w={GW} h={GW} effects={[duotone({darkColor: C.blue, lightColor: C.green, threshold: th})]}>
            <Star x={GW / 2 + 0} y={GW / 2} r={118} lc="#303030" rc="#dcdcdc" />
          </Fx>
          <Lab x={760} y={GY + GW + 4} w={400} center s={24} c={C.dim}>one name, two meanings</Lab>
        </div>
      ) : null}
      {/* threads to the instruction chips */}
      <Svg>
        <Arrow x1={925} y1={GY + GW / 2 + 70} x2={520} y2={640} at="machine" color={C.blue} w={4} dash head={false} />
        <Arrow x1={995} y1={GY + GW / 2 + 70} x2={1400} y2={640} at="machine" d={6} color={C.green} w={4} dash head={false} />
      </Svg>
      {mach > 0 ? (
        <>
          <div style={{position: 'absolute', left: 330, top: 640, width: 380, height: 76, opacity: mach, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.14), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.blue}}>integer multiply</div>
          <div style={{position: 'absolute', left: 1210, top: 640, width: 380, height: 76, opacity: S.ease('machine', 18, 6), border: `3px solid ${C.green}`, background: rgba(C.green, 0.14), borderRadius: 38, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.green}}>floating multiply</div>
          <Illus x={860} y={662} o={mach} />
        </>
      ) : null}
      {/* parametric: one counter, the same motion on both lists */}
      <In at="param" x={100} y={770} from="left"><Chip color={C.teal} size={28}>parametric polymorphism</Chip></In>
      <In at="param" d={6} x={100} y={850} w={1720} from="fade">
        <div style={{position: 'relative', height: 90}}>
          <Lab x={20} y={14} mono s={40} c={C.text}>length</Lab>
          <ListCells x={200} y={0} items={['1', '2', '3']} k={kL} color={C.blue} />
          <Lab x={560} y={10} mono s={44} c={C.teal} o={doneL ? 1 : 0}>= {V['length [1,2,3]']}</Lab>
          <Lab x={900} y={14} mono s={40} c={C.text}>length</Lab>
          <ListCells x={1080} y={0} items={['1.5', '2.5']} k={kR} color={C.green} />
          <Lab x={1340} y={10} mono s={44} c={C.teal} o={doneR ? 1 : 0}>= {V['length [1.5,2.5]']}</Lab>
        </div>
      </In>
    </>
  );
};

// ================================================================ S0002 One answered, one not
export const S0002: React.FC = () => {
  const S = useS();
  const X = 100, W = 1720, R1 = 290, R2 = 560, RH = 220;
  const split = S.f < S.at('none') ? 70 : 70 * (1 - S.ease('together', 26));
  const qOut = 1 - S.lin('classes', 10);
  const row = (y: number, label: string, c: string) => (
    <In at="ledger" x={X} y={y} w={W} h={RH} from="left">
      <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 20, background: rgba(C.panel2, 0.9), border: `2px solid ${rgba(c, 0.6)}`, borderLeft: `10px solid ${c}`}}>
        <div style={{position: 'absolute', left: 36, top: 30, fontFamily: FONT, fontSize: 40, fontWeight: 800, color: c}}>{label}</div>
      </div>
    </In>
  );
  return (
    <>
      <H color={C.gold}>One answered, one not</H>
      {row(R1, 'parametric', C.teal)}
      {row(R2, 'ad hoc', C.gold)}
      {/* parametric row */}
      <In at="hm" x={X + 380} y={R1 + 28} from="fade"><T s={40} w={800}>Hindley Milner</T></In>
      {['1969', '1978', '1982'].map((d, i) => (
        <In key={d} at="hm" d={10 + i * 8} x={X + 760 + i * 150} y={R1 + 30} from="pop"><Chip color={C.teal} size={28} mono>{d}</Chip></In>
      ))}
      <In at="hm" d={34} x={X + 380} y={R1 + 112} from="up">
        <div style={{display: 'flex', alignItems: 'center', gap: 30}}>
          <Ctx t={DATA.type.length} name="length" s={38} abs={false} />
          <Lab x={0} y={0} s={24} c={C.dim} style={{position: 'relative'}}>inferred, no types written</Lab>
        </div>
      </In>
      <In at="hm" d={20} x={X + 1270} y={R1 + 34} from="fade"><T s={26} c={C.dim} w={600}>Standard ML, Miranda</T></In>
      {/* ad hoc row: the question mark, the split star */}
      <div style={{position: 'absolute', left: X + 380, top: R2 + 40, opacity: (S.on('ledger', 8) ? 1 : 0) * qOut, fontFamily: FONT, fontSize: 120, fontWeight: 800, color: C.gold, lineHeight: 1}}>?</div>
      {S.on('none') ? <Star x={X + 1560} y={R2 + RH / 2} r={62} split={split} o={S.lin('none', 12)} /> : null}
      <In at="none" d={6} out="classes" x={X + 1080} y={R2 + RH / 2 - 16} from="fade"><Lab x={0} y={0} s={24} c={C.dim} style={{position: 'relative'}}>no accepted approach</Lab></In>
      <In at="classes" x={X + 380} y={R2 + 28} from="fade"><T s={40} w={800}>type classes</T></In>
      <In at="classes" d={10} x={X + 760} y={R2 + 30} from="pop"><Chip color={C.gold} size={28} mono>1989</Chip></In>
      <In at="classes" d={18} x={X + 380} y={R2 + 112} from="up"><T s={32} w={600} c={C.text}>Philip Wadler and Stephen Blott, Glasgow</T></In>
      <In at="together" d={20} x={X} y={R2 + RH + 40} w={W} from="fade"><T s={32} w={700} c={C.teal} center>one type system for both kinds</T></In>
    </>
  );
};

// ================================================================ S0101 Overload only the operators
export const S0101: React.FC = () => {
  const S = useS();
  const s = 64, cw = charW(s), X = 220, Y = 400;
  const fadeR = 1 - S.ease('fade', 20);
  const rej = S.ease('reject', 16);
  const okP = S.sp('ok');
  return (
    <>
      <H color={C.red}>Overload only the operators</H>
      <In at="ops" x={1260} y={270} from="right">
        <div style={{display: 'flex', flexDirection: 'column', gap: 10}}>
          {['3 * 3', '3.14 * 3.14'].map((t, i) => (
            <div key={t} style={{display: 'flex', gap: 16, alignItems: 'center'}}><HsLine abs={false} t={t} s={34} /><span style={{color: C.green, fontFamily: FONT, fontSize: 30, fontWeight: 800}}>✓</span></div>
          ))}
          <Lab x={0} y={0} s={22} c={C.dim} style={{position: 'relative'}}>the operator itself is overloaded</Lab>
        </div>
      </In>
      {/* the definition, with the two-tone star as its operator */}
      <In at="def" x={X} y={Y} from="fade">
        <div style={{fontFamily: MONO, fontSize: s, fontWeight: 700, whiteSpace: 'pre', color: C.text}}>square x = x   x</div>
      </In>
      {S.on('def') ? <Star x={X + cw * 13.5} y={Y + s * 0.64} r={30} fadeR={fadeR} o={S.lin('def', 12)} /> : null}
      <In at="fade" d={10} x={X} y={Y + 96} from="fade"><T s={26} c={C.dim} w={600}>once the definition is typed, its operator is one of the two</T></In>
      {/* two calls */}
      {S.on('ok') ? (
        <div style={{position: 'absolute', left: X, top: 620, opacity: Math.min(1, okP * 1.6), display: 'flex', gap: 24, alignItems: 'center'}}>
          <HsLine abs={false} t="square 3" s={48} />
          <span style={{color: C.blue, fontFamily: FONT, fontSize: 44, fontWeight: 800}}>✓</span>
          <Lab x={0} y={0} s={26} c={C.blue} style={{position: 'relative'}}>: {DATA.term['mono square 3'].type}</Lab>
        </div>
      ) : null}
      {S.on('reject') ? (
        <div style={{position: 'absolute', left: X, top: 740, opacity: Math.min(1, S.sp('reject') * 1.6)}}>
          <div style={{fontFamily: MONO, fontSize: 48, fontWeight: 700, whiteSpace: 'pre'}}>square <span style={{color: C.green}}>3.14</span></div>
          <div style={{height: 6, width: charW(48) * 11 * rej, background: C.red, borderRadius: 3, marginTop: 4}} />
          <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.red, marginTop: 10, opacity: rej}}>type error: {DATA.error['mono square 3.14']}</div>
        </div>
      ) : null}
      <In at="reject" d={4} x={1260} y={640} w={560} from="fade"><Chip color={C.slate} size={26}>Standard ML: square is fixed at int</Chip></In>
    </>
  );
};

// ================================================================ S0102 Overload the functions too (pause 1)
export const S0102: React.FC = () => {
  const S = useS();
  const q = S.at('question');
  const pre = 1 - S.lin('question', 10);
  const e8 = S.at('eight');
  const shown = (i: number) => (S.f < e8 + 6 + i * 6 ? 0 : S.sp(e8 + 6 + i * 6));
  const count = S.f < e8 + 6 ? 0 : Math.min(8, 1 + Math.floor((S.f - e8 - 6) / 6));
  const ghost = S.ease('exp', 20);
  const mir = S.ease('miranda', 26);
  const GX = 167, GY = 520, CW = 380, CH = 120, GAP = 22;
  const centre = {x: 960 - CW / 2, y: 600};
  const pos = (i: number) => {
    const col = i % 4, row = Math.floor(i / 4);
    const x0 = GX + col * (CW + GAP), y0 = GY + row * (CH + GAP);
    return {dx: (centre.x - x0) * mir, dy: (centre.y - y0) * mir, sc: 1};
  };
  const defS = 38;
  const tagX = (k: number) => 160 + charW(defS) * ([28, 38, 48][k] + 0.5);   // under x, y and z of "(square x, square y, square z)"
  return (
    <>
      <H color={C.red}>Overload the functions too</H>
      <div style={{opacity: pre}}>
        <In at="versions" x={1180} y={150} from="right">
          <div style={{display: 'flex', flexDirection: 'column', gap: 10}}>
            <Lab x={0} y={0} s={22} c={C.dim} style={{position: 'relative'}}>square stands for two versions</Lab>
            <HsLine abs={false} t="square :: Int -> Int" s={30} />
            <HsLine abs={false} t="square :: Float -> Float" s={30} />
          </div>
        </In>
      </div>
      <In at="squares" x={160} y={330} from="fade">
        <HsLine abs={false} t="squares (x, y, z) = (square x, square y, square z)" s={defS} />
      </In>
      {[0, 1, 2].map(k => (
        <In key={k} at="squares" d={10 + k * 4} x={tagX(k) - 45} y={392} from="up">
          {(() => {
            const filled = S.on(e8, 6);
            return <div style={{width: 90, height: 44, boxSizing: 'border-box', borderRadius: 8, border: `2px dashed ${rgba(C.dim, filled ? 0.25 : 0.8)}`, fontFamily: FONT, fontSize: 22, color: C.dim, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{filled ? '' : 'type?'}</div>;
          })()}
        </In>
      ))}
      {/* countdown: the question alone */}
      <In at="question" x={160} y={480} w={1100} from="fade">
        <div style={{opacity: 1 - S.lin('eight', 10)}}><T s={52} w={800} c={C.amber}>How many versions does squares need?</T></div>
      </In>
      <Ring x={1600} y={640} />
      {/* after the ring: the eight-copies grid */}
      {ghost > 0 && mir < 1 ? (
        <div style={{opacity: ghost * 0.32 * (1 - mir)}}>
          <CopyGrid x={GX + 16} y={GY + 16} cw={CW} ch={CH} gap={GAP} o={1} />
          <CopyGrid x={GX + 32} y={GY + 32} cw={CW} ch={CH} gap={GAP} o={1} />
        </div>
      ) : null}
      {mir < 1 ? <CopyGrid x={GX} y={GY} cw={CW} ch={CH} gap={GAP} shown={shown} pos={pos} o={1 - mir * 0.999} /> : null}
      {S.on(e8, 6) ? (
        <div style={{position: 'absolute', left: 1500, top: 830, opacity: 1 - mir}}>
          <T s={60} w={800} c={C.amber}>{count}<span style={{fontSize: 30, color: C.dim}}> versions</span></T>
          <T s={24} w={600} c={C.dim}>2 × 2 × 2</T>
        </div>
      ) : null}
      {ghost > 0 ? (
        <div style={{position: 'absolute', left: 167, top: 850, opacity: ghost * (1 - mir), display: 'flex', alignItems: 'center', gap: 20}}>
          <T s={30} w={700} c={C.dim}>a fourth argument: {DATA.versions4} versions</T>
          <Illus rel />
        </div>
      ) : null}
      {mir > 0 ? (
        <div style={{position: 'absolute', left: centre.x, top: centre.y, width: CW, height: CH, opacity: mir, boxSizing: 'border-box', borderRadius: 14, background: rgba(C.panel2, 0.95), border: `2px solid ${C.violet}`, padding: '10px 14px'}}>
          <div style={{fontFamily: MONO, fontSize: 22, fontWeight: 700}}>squares</div>
          <div style={{display: 'flex', gap: 8, marginTop: 10}}>{[0, 1, 2].map(k => <span key={k} style={{fontFamily: MONO, fontSize: 20, fontWeight: 700, color: C.violet, background: rgba(C.violet, 0.14), border: `2px solid ${rgba(C.violet, 0.7)}`, borderRadius: 8, padding: '2px 8px'}}>num</span>)}</div>
        </div>
      ) : null}
      <In at="miranda" d={16} x={160} y={780} w={1600} from="fade"><T s={32} w={700} c={C.violet} center>Miranda: one number type, num</T></In>
    </>
  );
};

// ================================================================ the type column (S0103–S0105)
type Node = {t: string; kids?: Node[]; bad?: boolean};
const TREES: Record<string, Node> = {
  'Int': {t: 'Int'}, 'Char': {t: 'Char'},
  '[Int]': {t: '[ ]', kids: [{t: 'Int'}]},
  '(Int,Char)': {t: '( , )', kids: [{t: 'Int'}, {t: 'Char'}]},
  'Int -> Int': {t: '->', bad: true, kids: [{t: 'Int'}, {t: 'Int'}]},
  'Set Int': {t: 'Set', bad: true, kids: [{t: 'Int'}]},
};
const COL = {x: 100, y: 300, h: 100};
/** The column of type chips. unfold(i) 0..1 opens each chip's type tree; strike(i) 0..1 strikes it. */
const TypeColumn: React.FC<{unfold?: (i: number) => number; strike?: (i: number) => number; o?: number; dimBad?: number}> = ({unfold = () => 0, strike = () => 0, o = 1, dimBad = 0}) => (
  <div style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
    {(DATA.admits as {t: string; ok: boolean}[]).map((ch, i) => {
      const y = COL.y + i * COL.h, u = unfold(i), st = strike(i);
      const tree = TREES[ch.t];
      const col = /Char/.test(ch.t) && !/Int/.test(ch.t) ? C.amber : C.blue;
      return (
        <div key={ch.t} style={{position: 'absolute', left: COL.x, top: y, opacity: !ch.ok ? 1 - dimBad * 0.6 : 1}}>
          <div style={{position: 'relative', display: 'inline-block', fontFamily: MONO, fontSize: 32, fontWeight: 700, color: col, background: rgba(col, 0.12), border: `2px solid ${rgba(col, 0.6)}`, borderRadius: 12, padding: '8px 18px', whiteSpace: 'nowrap', opacity: 1 - 0.55 * st}}>
            {ch.t}
            <div style={{position: 'absolute', left: -6, right: -6, top: '50%', height: 5, background: C.red, transform: `scaleX(${st})`, transformOrigin: 'left', borderRadius: 3}} />
          </div>
          {u > 0 ? (
            <div style={{position: 'absolute', left: 270, top: 2, display: 'flex', alignItems: 'center', gap: 10, opacity: u, transform: `translateX(${(1 - u) * -30}px)`}}>
              <span style={{fontFamily: MONO, fontSize: 26, fontWeight: 800, color: tree.bad ? C.red : C.slate, border: `2px solid ${tree.bad ? C.red : rgba(C.slate, 0.6)}`, background: tree.bad ? rgba(C.red, 0.15) : 'transparent', borderRadius: 10, padding: '4px 12px'}}>{tree.t}</span>
              {tree.kids ? <span style={{color: C.dim, fontFamily: MONO, fontSize: 24}}>→</span> : null}
              {(tree.kids || []).map((k, j) => <span key={j} style={{fontFamily: MONO, fontSize: 24, fontWeight: 700, color: TC[k.t] || C.text, border: `2px solid ${rgba(TC[k.t] || C.text, 0.5)}`, borderRadius: 10, padding: '4px 10px'}}>{k.t}</span>)}
            </div>
          ) : null}
        </div>
      );
    })}
  </div>
);

// ================================================================ S0103 Equality, take one: overloaded
export const S0103: React.FC = () => {
  const S = useS();
  const ch = S.at('chips');
  const unfold = (i: number) => S.ease(ch + 10 + i * 12, 14) * (1 - S.ease(ch + 10 + i * 12 + 46, 12));
  const strike = (i: number) => (DATA.admits[i].ok ? 0 : S.ease(ch + 10 + i * 12 + 22, 12));
  const mem = S.at('member');
  return (
    <>
      <H color={C.amber}>Equality, take one: overloaded</H>
      <In at="history" x={1100} y={150} from="right">
        <div style={{display: 'flex', gap: 12}}>
          {['overloaded', 'fully polymorphic', 'partly polymorphic'].map((t, i) => <Chip key={t} color={i === 0 ? C.amber : C.slate} size={22} style={{opacity: i === 0 ? 1 : 0.5}}>{t}</Chip>)}
        </div>
      </In>
      <In at="chips" x={100} y={250} from="fade"><Lab x={0} y={0} s={24} style={{position: 'relative'}}>monotypes that admit equality</Lab></In>
      {S.on('chips') ? <TypeColumn unfold={unfold} strike={strike} o={S.lin('chips', 10)} /> : null}
      {/* member, written twice, because there is no single type to give it */}
      {[0, 1].map(k => {
        const at = (DATA.memberAt as Record<string, string>)[k ? 'Char' : 'Int'];
        const call = k ? `member "Haskell" 'k'` : 'member [1,2,3] 2';
        return (
          <In key={k} at={mem} d={k * 10} x={900} y={300 + k * 330} w={920} from="right">
            <div style={{position: 'relative'}}>
              <Hs x={0} y={0} w={920} s={28} color={k ? C.amber : C.blue} title={`member :: ${at}`} code={`member [] y = False\nmember (x:xs) y = (x == y) \\/ member xs y`} />
              <div style={{position: 'absolute', left: 0, top: 214}}><HsLine abs={false} t={call} s={30} /></div>
            </div>
          </In>
        );
      })}
      <In at={mem} d={30} x={900} y={950} from="fade"><Lab x={0} y={0} s={22} c={C.dim} style={{position: 'relative'}}>"abc" is short for the list ['a','b','c']</Lab></In>
    </>
  );
};

// ================================================================ S0104 Equality, take two: fully polymorphic
export const S0104: React.FC = () => {
  const S = useS();
  const br = S.ease('all', 22);
  const fun = S.at('fun'), rep = S.at('rep');
  const lc = S.ease(rep + 10, 30);
  const seep = S.ease(rep + 40, 24);
  const phase = (S.f - rep) / 30 * 1.3;
  const tile = (x: number, built: string, repr: string) => (
    <div style={{position: 'absolute', left: x, top: 640, width: 360, height: 250}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: `linear-gradient(180deg, #2a3358, #1b2444)`, border: `3px solid ${C.slate}`, boxShadow: '0 14px 34px rgba(0,0,0,0.5)'}} />
      {lc > 0 ? (
        <div style={{position: 'absolute', left: 6, top: 6, width: 348, height: 238, opacity: lc * 0.85}}>
          <Fx w={348} h={238} effects={[liquidContours({firstColor: '#3b4a80', secondColor: '#1b2444', spacing: 34, scale: 160, complexity: 0.2, phase, offsetX: x * 0.1, seed: 7})]}>
            <div style={{width: 348, height: 238, background: '#1b2444'}} />
          </Fx>
        </div>
      ) : null}
      <div style={{position: 'absolute', left: 0, right: 0, top: 26, textAlign: 'center', fontFamily: MONO, fontSize: 44, fontWeight: 800, color: C.text}}>Set {'{1,2}'}</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 92, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 600, color: C.dim}}>{built}</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', fontFamily: MONO, fontSize: 46, fontWeight: 800, color: C.red, opacity: seep, filter: `blur(${(1 - seep) * 6}px)`}}>{repr}</div>
    </div>
  );
  return (
    <>
      <H color={C.amber}>Equality, take two: fully polymorphic</H>
      <TypeColumn />
      {/* one type variable covering the whole column */}
      <In at="all" x={100} y={235} from="fade"><Ctx name="(==)" t="a -> a -> Bool" s={34} abs={false} /></In>
      {br > 0 ? (
        <div style={{position: 'absolute', left: 560, top: COL.y, width: 30, height: COL.h * 6 - 30 * 1, opacity: br}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: 22, height: (COL.h * 6 - 40) * br, borderRight: `5px solid ${C.violet}`, borderTop: `5px solid ${C.violet}`, borderBottom: br > 0.98 ? `5px solid ${C.violet}` : undefined, borderRadius: '0 12px 12px 0'}} />
          <div style={{position: 'absolute', left: 40, top: (COL.h * 6 - 40) / 2 - 30, fontFamily: MONO, fontSize: 48, fontWeight: 800, color: C.violet}}>a</div>
        </div>
      ) : null}
      {/* functions: type-checks, fails only when run */}
      <In at="fun" x={760} y={300} w={1060} from="right">
        <div style={{display: 'flex', flexDirection: 'column', gap: 14}}>
          <div style={{display: 'flex', gap: 18, alignItems: 'center'}}><HsLine abs={false} t="(\x -> x+1) == (\x -> x+1)" s={32} /><span style={{color: C.green, fontFamily: FONT, fontSize: 26, fontWeight: 800}}>type-checks</span></div>
        </div>
      </In>
      {S.on(fun, 40) ? (
        <div style={{position: 'absolute', left: 760, top: 380, opacity: S.lin(fun, 10, 40), transform: `scale(${0.9 + 0.1 * S.sp(fun, 40)})`, transformOrigin: 'left center', display: 'flex', gap: 16, alignItems: 'center'}}>
          <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.text, background: C.red, borderRadius: 10, padding: '8px 22px'}}>run-time error</div>
          <Lab x={0} y={0} s={22} c={C.dim} style={{position: 'relative'}}>only when it runs</Lab>
          <Illus rel />
        </div>
      ) : null}
      {/* abstract type: the representation leaks */}
      <In at="rep" x={760} y={500} w={1060} from="fade"><T s={28} w={600} c={C.dim}>the same set, built two ways, compared on its representation</T></In>
      {S.on('rep') ? (
        <div style={{opacity: S.lin('rep', 12)}}>
          {tile(800, 'insert 1, then 2', '[1,2]')}
          <div style={{position: 'absolute', left: 1180, top: 730, fontFamily: MONO, fontSize: 56, fontWeight: 800, color: C.dim}}>==</div>
          {tile(1290, 'insert 2, then 1', '[2,1]')}
          <Illus x={1600} y={905} t="illustration" />
        </div>
      ) : null}
      {seep > 0.5 ? <Bool x={1090} y={905} v={V['rep [1,2] == [2,1]']} s={34} o={S.lin(rep + 52, 10)} /> : null}
    </>
  );
};

// ================================================================ S0105 Equality, take three: partly polymorphic
export const S0105: React.FC = () => {
  const S = useS();
  const br = S.ease('bracket', 22);
  const nOk = (DATA.admits as {ok: boolean}[]).filter(a => a.ok).length;
  const rt = S.at('runtime');
  const memO = 1 - S.lin(rt, 12);
  const mem = S.ease('runtime', 22);
  const refs = S.at('refs');
  const cells = ['3', "'k'", 'ref', '[1,2]', '7', 'ref', "'a'", '2.5'];
  return (
    <>
      <H color={C.amber}>Equality, take three: partly polymorphic</H>
      <div style={{opacity: 1 - 0.9 * mem}}><TypeColumn dimBad={br} /></div>
      <In at="eqtype" x={100} y={235} from="fade"><HsLine abs={false} t="(==) : ''a -> ''a -> bool" s={34} /></In>
      {br > 0 ? (
        <div style={{position: 'absolute', left: 560, top: COL.y, opacity: br * (1 - 0.9 * mem)}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: 22, height: (COL.h * nOk - 40) * br, borderRight: `5px solid ${C.gold}`, borderTop: `5px solid ${C.gold}`, borderBottom: br > 0.98 ? `5px solid ${C.gold}` : undefined, borderRadius: '0 12px 12px 0'}} />
          <div style={{position: 'absolute', left: 40, top: (COL.h * nOk - 40) / 2 - 34, fontFamily: MONO, fontSize: 52, fontWeight: 800, color: C.gold}}>''a</div>
          <div style={{position: 'absolute', left: 40, top: (COL.h * nOk - 40) / 2 + 30, fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.dim, whiteSpace: 'nowrap'}}>an eqtype variable</div>
        </div>
      ) : null}
      {/* member on a list of functions: outside the bracket */}
      <div style={{opacity: memO}}>
        <In at="reject" x={900} y={560} w={900} from="right">
          <div style={{display: 'flex', flexDirection: 'column', gap: 10}}>
            <div style={{fontFamily: MONO, fontSize: 32, fontWeight: 700, whiteSpace: 'pre'}}>member [f, g] f   <span style={{color: C.dim, fontSize: 26}}>with f, g : Int -&gt; Int</span></div>
            <div style={{display: 'flex', gap: 16, alignItems: 'center'}}>
              <span style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.red}}>type error at compile time</span>
              <span style={{fontFamily: FONT, fontSize: 24, color: C.dim}}>Int -&gt; Int is outside ''a</span>
            </div>
          </div>
        </In>
        <Svg>
          <Arrow x1={890} y1={600} x2={500} y2={COL.y + 4 * COL.h + 24} at="reject" d={8} color={C.red} w={4} dash bend={-60} />
        </Svg>
        <In at="reject" d={20} x={900} y={720} from="fade"><Chip color={C.slate} size={24}>Standard ML today</Chip></In>
      </div>
      {/* the run-time system: a strip of memory cells, then a tag bit on every one */}
      {mem > 0 ? (
        <div style={{position: 'absolute', left: 0, top: (1 - mem) * 120, opacity: mem}}>
          <Lab x={360} y={430} s={30} c={C.text}>memory</Lab>
          {cells.map((c, i) => {
            const tg = S.f < refs ? 0 : S.sp(refs, 6 + i * 4);
            const isRef = c === 'ref';
            return (
              <div key={i} style={{position: 'absolute', left: 360 + i * 175, top: 490, width: 160, height: 120}}>
                <div style={{position: 'absolute', left: 0, top: 30, width: 160, height: 90, boxSizing: 'border-box', borderRadius: 10, background: rgba(C.panel2, 1), border: `2px solid ${C.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: isRef ? C.amber : C.text}}>{isRef ? '→ cell' : c}</div>
                {tg > 0 ? <div style={{position: 'absolute', left: 8, top: 30 - 30 * tg, height: 30, padding: '0 10px', borderRadius: 8, background: isRef ? C.amber : C.slate, color: C.bg, fontFamily: MONO, fontSize: 18, fontWeight: 800, display: 'flex', alignItems: 'center', opacity: Math.min(1, tg * 1.5)}}>{isRef ? 'ref' : 'val'}</div> : null}
              </div>
            );
          })}
          <Illus x={360} y={650} t="illustration" />
          <In at="refs" d={44} x={360} y={720} w={1400} from="fade"><T s={34} w={700} c={C.amber}>so equality can tell references apart: a cost every value pays</T></In>
        </div>
      ) : null}
    </>
  );
};

// ================================================================ S0106 Objects carry dictionaries
export const S0106: React.FC = () => {
  const S = useS();
  const same = S.ease('same', 24), sep = S.ease('sep', 30);
  // objects travel from the left into the expression row; the shared card slides into the slot
  const OB = [{x0: 360, y0: 330}, {x0: 360, y0: 600}];
  const RowY = 640;
  const objPos = (i: number) => ({x: lerp(OB[i].x0, 1020 + i * 220, sep), y: lerp(OB[i].y0, RowY - 6, sep)});
  const cardA = {x: lerp(1000, 1000, same), y: lerp(300, 450, same)};
  const card = {x: lerp(cardA.x, 694, sep), y: lerp(cardA.y, RowY - 2, sep)};
  const arrO = 1 - S.lin('sep', 10);
  const eqSlot = DATA.method['==@Int'];
  return (
    <>
      <H color={C.teal}>Objects carry dictionaries</H>
      {/* the two cards: the second merges into the first on "the same dictionary" */}
      {S.on('objs') ? (
        <>
          <DictCard x={1000} y={lerp(570, 450, same)} name="dict" slots={[{k: '==', v: 'eqInt'}]} color={C.blue} w={300} o={(1 - same) * S.lin('objs', 12)} />
          {sep < 1 ? <DictCard x={card.x} y={card.y} name="dict" slots={[{k: '==', v: 'eqInt'}]} color={C.blue} w={lerp(300, 252, sep)} s={26} o={S.lin('objs', 12)} /> : null}
        </>
      ) : null}
      <Svg>
        {S.on('objs') && arrO > 0 ? [0, 1].map(i => {
          const o = objPos(i);
          const ty = i === 0 ? lerp(340, 490, same) : lerp(610, 490, same);
          return <g key={i} opacity={arrO}><Arrow x1={o.x + 170} y1={o.y + 55} x2={995} y2={ty} at="objs" d={8 + i * 6} color={C.slate} w={4} bend={i === 0 ? -20 : 20} /></g>;
        }) : null}
      </Svg>
      {[0, 1].map(i => {
        const o = objPos(i);
        return (
          <In key={i} at="objs" d={i * 6} x={o.x} y={o.y} w={170} h={110} from="pop">
            <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 16, background: rgba(C.blue, 0.15), border: `3px solid ${C.blue}`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14}}>
              <span style={{fontFamily: MONO, fontSize: 44, fontWeight: 800}}>{i ? 'y' : 'x'}</span>
              {arrO > 0.05 ? <span style={{width: 16, height: 16, borderRadius: 8, background: C.slate, opacity: arrO}} /> : null}
            </div>
          </In>
        );
      })}
      <In at="objs" d={20} out="sep" x={100} y={260} from="fade"><Lab x={0} y={0} s={24} style={{position: 'relative'}}>each object points to its methods</Lab></In>
      {/* the expression row: eq [card] x y */}
      {sep > 0 ? (
        <>
          <div style={{position: 'absolute', left: 560, top: RowY + 6, opacity: sep, fontFamily: MONO, fontSize: 56, fontWeight: 800}}>eq</div>
          <Slot x={672} y={RowY - 22} w={296} h={140} o={sep} lit={sep} label="extra argument" />
          {sep >= 1 ? <DictCard x={694} y={RowY - 2} name="dict" slots={[{k: '==', v: 'eqInt'}]} color={C.blue} w={252} s={26} /> : null}
        </>
      ) : null}
      <In at="intuition" x={100} y={860} w={1720} from="fade"><T s={30} w={700} c={C.teal} center>one dictionary, two objects without dictionaries: the idea behind type classes</T></In>
      {void eqSlot}
    </>
  );
};
