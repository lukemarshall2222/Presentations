// Chapters 10 to 12: templates; how objects are implemented; close.
import React from 'react';
import {tint} from '@remotion/effects/tint';
import {shadowsHighlights} from '@remotion/effects/shadows-highlights';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, Arrow, interpolate, CL} from '../kit';
import {Listing, lineY, Illus, Fx, Quote, ModuleBox, SpindleDesk, Graft, DecisionCard, DECISIONS, shade, lerp, clamp01, PUB, PRIV, DATA, CALL, CLS} from '../motifs';

const mono = (t: React.ReactNode, c: string = C.text, s?: number): React.ReactNode => <span style={{fontFamily: MONO, color: c, fontSize: s}}>{t}</span>;
const KWS = /(\b(?:class|template|struct|int|char|void|public|private|return|new|delete|if)\b)/;
/** Light C++ painting for custom-rendered lines: keywords violet, and `mark` (a regex) handled by fn. */
const paintWith = (ln: string, mark: RegExp | null, fn: (m: string, k: number) => React.ReactNode) => {
  const parts: React.ReactNode[] = [];
  const re = mark ? new RegExp(`(${mark.source})|${KWS.source}`, 'g') : new RegExp(KWS.source, 'g');
  let last = 0, m: RegExpExecArray | null, k = 0;
  while ((m = re.exec(ln))) {
    parts.push(ln.slice(last, m.index));
    if (mark && m[1] !== undefined) parts.push(<React.Fragment key={k++}>{fn(m[0], k)}</React.Fragment>);
    else parts.push(<span key={k++} style={{color: C.violet}}>{m[0]}</span>);
    last = m.index + m[0].length;
  }
  parts.push(ln.slice(last));
  return <>{parts}</>;
};

// ---------------------------------------------------------------- S1001 Containers
const TPL = `template<class T>
class Stack {
  int top;
  int size;
  T* elements;
public:
  Stack(int n) { size = n; elements = new T[size]; top = 0; }
  ~Stack() { delete[] elements; }
  void push(T a) { top++; elements[top] = a; }
  T pop() { top--; return elements[top+1]; }
};`;
const Slot: React.FC<{t: string; c?: string; filled?: string; tw?: number}> = ({t, c = C.gold, filled}) => (
  filled ? <span style={{color: c, fontWeight: 700}}>{filled}</span>
    : <span style={{display: 'inline-block', padding: '0 6px', border: `2px dashed ${c}`, borderRadius: 6, color: c, fontWeight: 700, lineHeight: 1.05}}>{t}</span>
);
const CRATE_LABELS = ['int', 'char', 'Complex'];
export const S1001: React.FC = () => {
  const S = useS();
  const c0 = S.at('crates'), c1 = S.at('slots');
  const phase = Math.min(2, Math.max(0, Math.floor((S.f - c0 - 40) / Math.max(1, (c1 - c0 - 40) / 3))));
  const lab = CRATE_LABELS[phase];
  // one push and one pop per phase: the top crate drops in, then lifts out
  const per = Math.max(30, (c1 - c0 - 40) / 3);
  const tp = ((S.f - c0 - 40) % per) / per;
  const topY = S.f < c0 + 40 ? -260 : tp < 0.4 ? lerp(-260, 0, Math.min(1, tp / 0.3)) : tp < 0.6 ? 0 : lerp(0, -260, Math.min(1, (tp - 0.6) / 0.3));
  const slots = S.on('slots', 12);
  const tl = S.lin('slots', 12);
  const X = 200, Y = 360;
  const crate = (y: number, k: number, o = 1) => (
    <div key={k} style={{position: 'absolute', left: X, top: y, width: 380, height: 110, opacity: o, boxSizing: 'border-box', borderRadius: 10, border: '3px solid #a07c4a', background: 'repeating-linear-gradient(90deg, #6b5133 0 46px, #5d462c 46px 50px)', boxShadow: '0 6px 0 rgba(0,0,0,0.4)'}}>
      <div style={{position: 'absolute', left: 150, top: -16, width: 80, height: 22, borderRadius: 11, border: '4px solid #c9a477', borderBottom: 'none'}} />
      <div style={{position: 'absolute', left: 100, top: 32, width: 180, height: 44, borderRadius: 6, background: '#f4ecd6', color: '#2a2418', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 700}}>{lab}</div>
    </div>
  );
  return (
    <>
      <H color={C.amber}>Containers</H>
      <In at="crates" x={0} y={0}>
        <div style={{position: 'absolute', left: X - 30, top: Y + 100, width: 440, height: 520, borderRadius: '0 0 18px 18px', border: `4px solid ${rgba(C.slate, 0.7)}`, borderTop: 'none'}} />
        {crate(Y + 480, 0)}{crate(Y + 360, 1)}{crate(Y + 240, 2)}
      </In>
      {S.on('crates', 40) && !slots ? <div style={{position: 'absolute', left: 0, top: 0, clipPath: `inset(${Y - 30}px 0 0 0)`, width: 1920, height: 1080}}>{crate(Y + 120 + topY, 3, clamp01(1 + topY / 260))}</div> : null}
      <In at="crates" d={30} x={150} y={280} w={560}><T s={28} w={700} c={C.dim}>{mono('push', C.teal)} and {mono('pop', C.teal)} never open a crate</T></In>
      <In at="crates" d={14} x={0} y={0}>
        <Listing x={760} y={300} w={1060} s={24} code={TPL} render={(ln, i) => {
          if (i === 0) return <span style={{opacity: tl}}>{paintWith(ln, /\bT\b/, () => <Slot t="T" />)}</span>;
          return paintWith(ln, /\bT\b/, () => <Slot t="T" filled={slots ? undefined : 'char'} />);
        }} />
      </In>
      <In at="slots" d={20} x={760} y={760} w={1060}><T s={28} w={700} c={C.gold}>the element type becomes a parameter, {mono('T', C.gold)}</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S1002 Supplying the type
const TPL_SHORT = `class Stack {
  int top, size;
  T* elements;
public:
  Stack(int n) { … elements = new T[size]; … }
  void push(T a) { … }
  T pop() { … }
};`;
export const S1002: React.FC = () => {
  const S = useS();
  const copy = (k: 'int' | 'char', x: number, color: string, decl: string) => {
    const fill = S.on(k, 18);
    const tOn = S.on(k, 22);
    const amt = 0.32 * S.lin(k, 18, 22);
    const body = (
      <div style={{position: 'absolute', inset: 0}}>
        <Listing x={0} y={0} w={840} s={23} code={TPL_SHORT} render={ln => paintWith(ln, /\bT\b/, () => <Slot t="T" c={color} filled={fill ? k : undefined} />)} />
      </div>
    );
    return (
      <In at={k} x={0} y={0}>
        <div style={{position: 'absolute', left: x, top: 270, fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>{decl}</div>
        {/* the copy takes a tint once its type is in (effect off until then) */}
        <Fx x={x} y={330} w={840} h={320} effects={tOn ? [tint({color, amount: amt})] : []}>{body}</Fx>
      </In>
    );
  };
  const XS = 'template<class X> void Stack<X>::push(X a) { top++; elements[top] = a; }';
  const ren = S.lin('rename', 16, 8);
  return (
    <>
      <H color={C.amber}>Supplying the type</H>
      {copy('int', 100, C.blue, 'Stack<int> s(99);')}
      {copy('char', 980, C.amber, 'Stack<char> t(80);')}
      <In at="outside" x={100} y={730} w={1720}>
        <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 600, whiteSpace: 'pre', padding: '22px 26px', borderRadius: 16, background: '#0d1328', border: `2px solid ${rgba(C.slate, 0.45)}`}}>
          {paintWith(XS, /\bX\b/, (_m, k) => (
            <span key={k} style={{position: 'relative', display: 'inline-block', color: C.violet, fontWeight: 800, background: rgba(C.violet, 0.22), borderRadius: 4}}>
              <span style={{opacity: 1 - ren}}>X</span><span style={{position: 'absolute', left: 0, top: 0, opacity: ren}}>T</span>
            </span>
          ))}
        </div>
      </In>
      <In at="outside" d={30} x={100} y={860} w={1720}><T s={26} w={700} c={C.dim}>every use is coloured like its binder, {mono('class X', C.violet)}</T></In>
      <In at="rename" d={20} x={100} y={906} w={1720}><T s={28} w={800} c={C.violet}>a bound name: {mono('X', C.violet)} or {mono('T', C.violet)}, the same meaning</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S1101 Objects are records
const CPP = `struct Stack {
  int top;
  char elements[101];
  char pop();
  void push(char);
  Stack() { top = 0; }
};`;
const CFNS = `void StackStack(struct Stacklay* p) { p->top = 0; }
char Stackpop(struct Stacklay* p) {
  char c = p->elements[p->top];
  p->top = p->top - 1;
  return c;
}
void Stackpush(struct Stacklay* p, char c) {
  p->top = p->top + 1;
  p->elements[p->top] = c;
}`;
export const S1101: React.FC = () => {
  const S = useS();
  const fall = S.ease('apart', 24, 30);
  const pin = S.lin('fns', 16, 20);
  const call = S.ease('calls', 18, 20);
  return (
    <>
      <H color={C.green}>Objects are records</H>
      <In at="apart" x={0} y={0}><Listing x={100} y={270} w={700} s={24} title="C++" code={CPP} hl={[{at: 'apart', a: 2, b: 3, c: DATA}, {at: 'fns', a: 4, b: 6, c: CALL}, {at: 'calls', a: 0, b: 0}]} /></In>
      {/* data members fall into a plain struct */}
      {S.on('apart', 30) ? (
        <div style={{position: 'absolute', left: lerp(320, 900, fall), top: lerp(330, 270, fall), opacity: clamp01(fall * 1.5)}}>
          <Listing x={0} y={0} w={560} s={24} title="C" code={`struct Stacklay {\n  int top;\n  char elements[101];\n};`} />
        </div>
      ) : null}
      {/* member functions become top-level C functions taking p */}
      <In at="fns" x={0} y={0}>
        <Listing x={900} y={500} w={920} s={23} code={CFNS} render={ln => paintWith(ln, /p->|struct Stacklay\* p/, m => <span style={{color: m === 'p->' ? C.gold : C.teal, fontWeight: 700, opacity: m === 'p->' ? pin : 1}}>{m}</span>)} />
      </In>
      <In at="fns" d={30} x={900} y={880} w={920}><T s={24} w={700} c={C.dim}>{mono('p', C.teal)} does the job of {mono('this', C.violet)}: {mono('top', C.text)} becomes {mono('p->top', C.gold)}</T></In>
      {/* calls */}
      <In at="calls" x={100} y={610} w={720}>
        <div style={{position: 'relative', height: 110, fontFamily: MONO, fontSize: 32, fontWeight: 700}}>
          <div style={{position: 'absolute', left: 0, top: 0, opacity: 1 - 0.55 * call}}>s.push('!');</div>
          <div style={{position: 'absolute', left: 0, top: 54, opacity: call, transform: `translateX(${(1 - call) * 40}px)`}}><span style={{color: C.teal}}>Stackpush</span>(<span style={{color: C.gold}}>&amp;s</span>, '!');</div>
        </div>
      </In>
      {/* callback: the spindle desk */}
      <In at="spindle" x={0} y={0}>
        <SpindleDesk x={90} y={724} scale={0.62} slots={false} stacks={[{name: 's', notes: ['10']}]} />
      </In>
      <In at="spindle" d={10} x={590} y={770} w={290}><T s={26} w={700}>{mono('push(10, s)', C.teal)}<br /><span style={{color: C.dim, fontSize: 24}}>the same idea: the stack passed explicitly</span></T></In>
    </>
  );
};

// ---------------------------------------------------------------- S1102 In-line expansion
export const S1102: React.FC = () => {
  const S = useS();
  const sq1 = S.ease('squeeze', 18, 6), sq2 = S.ease('squeeze', 18, 30);
  const X0 = 420, Y1 = 480, Y2 = 640, BH = 92;
  const blk = (x: number, y: number, w: number, t: React.ReactNode, c: string, o = 1) => (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: BH, boxSizing: 'border-box', overflow: 'hidden', whiteSpace: 'nowrap', borderRadius: 12, border: `3px solid ${c}`, background: rgba(c, 0.18), opacity: o, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.text}}>{t}</div>
  );
  const wCall = 280 * (1 - sq1), wRet = 280 * (1 - sq2), wCmp = 380;
  const done = S.on('squeeze', 50);
  return (
    <>
      <H color={C.green}>In-line expansion</H>
      <Illus x={1600} y={150} />
      <In at="tl" x={100} y={290} w={1720}>
        <T s={32} w={600}>{mono('if (s.isempty())', C.text)}<span style={{color: C.dim, fontSize: 26}}>  where  </span>{mono('int isempty() { return top == 0; }', C.text)}</T>
        <T s={24} w={600} c={C.dim} style={{marginTop: 8}}>machine steps, left to right</T>
      </In>
      <In at="tl" d={14} x={100} y={Y1 + 26}><T s={28} w={800} c={C.dim}>as a call</T></In>
      <In at="tl" d={24} x={100} y={Y2 + 26}><T s={28} w={800} c={C.dim}>in line</T></In>
      {S.on('tl', 14) ? (
        <>
          {wCall > 2 ? blk(X0, Y1, wCall, 'call', CALL) : null}
          {blk(X0 + (wCall > 2 ? wCall + 8 : 0), Y1, wCmp, 'top == 0', C.gold)}
          {wRet > 2 ? blk(X0 + wCall + wCmp + 16, Y1, wRet, 'return', CALL) : null}
        </>
      ) : null}
      {S.on('tl', 24) ? blk(X0, Y2, wCmp, 'top == 0', C.gold) : null}
      {done ? <div style={{position: 'absolute', left: X0 + wCmp + 30, top: Y1 - 10, width: 4, height: Y2 - Y1 + BH + 20, background: C.green, opacity: S.lin('squeeze', 10, 50)}} /> : null}
      <In at="squeeze" d={50} x={X0 + wCmp + 56} y={Y1 + 100}><T s={30} w={800} c={C.green}>as if written {mono('s.top == 0', C.green)}</T></In>
      {[
        {d: 0, t: <>small functions, and private data behind them, cost nothing at run time</>},
        {d: 70, t: <>defined inside the class: may be expanded in line</>},
        {d: 140, t: <>defined outside: {mono('inline', C.violet)} is a hint</>},
      ].map((b, i) => (
        <In key={i} at="free" d={b.d} x={100} y={800 + i * 56} w={1720}><T s={28} w={600}><span style={{color: C.green}}>▸ </span>{b.t}</T></In>
      ))}
    </>
  );
};

// ---------------------------------------------------------------- S1103 Why private data shows
export const S1103: React.FC = () => {
  const S = useS();
  const lift = S.ease('lift', 40, 20);
  const on = S.on('lift', 20);
  const LX = 100, LY = 290, LS = 28;
  const DECL = `class Stack {
  int top;
  char elements[101];
public:
  int isempty() { return top == 0; }
  char pop();
  void push(char);
  Stack() { top = 0; }
};`;
  const files = S.on('files');
  const OX = 1060, OY = 440;
  return (
    <>
      <H color={C.green}>Why private data shows</H>
      <In at="lift" x={0} y={0}>
        <Fx x={LX - 20} y={LY - 20} w={900} h={460} effects={on ? [shadowsHighlights({shadows: lift, highlights: 0}), shadowsHighlights({shadows: lift, highlights: 0}), shadowsHighlights({shadows: lift, highlights: 0})] : []}>
          <Listing x={20} y={20} w={840} s={LS} code={DECL} render={(ln, i) => i === 1 || i === 2 ? <span style={{position: 'relative', display: 'inline-block', width: 790, marginLeft: -8, paddingLeft: 8, borderLeft: `6px solid ${PRIV}`}}>{paintWith(ln, null, () => null)}<span style={{position: 'absolute', inset: 0, background: `${shade(0.5)}, rgba(2,4,10,${0.9 - 0.62 * lift})`}} /></span> : paintWith(ln, null, () => null)} />
        </Fx>
      </In>
      <In at="lift" d={40} x={LX + 470} y={LY - 56}><T s={24} w={800} c={PRIV}>private · visible to a reader</T></In>
      <In at="lift" d={90} x={LX} y={770} w={860}>
        <T s={30} w={700}>{mono('s.top = 5;', C.text)} <span style={{color: C.red, fontFamily: FONT, fontWeight: 900}}>✗</span> <span style={{color: C.dim, fontSize: 24}}>code outside still can't touch it</span></T>
      </In>
      {/* separate compilation: two sheets */}
      <In at="files" x={1000} y={280} w={420} h={560}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 8, background: '#e9e4d6', boxShadow: '0 18px 40px rgba(0,0,0,0.5)'}} />
        <div style={{position: 'absolute', left: 24, top: 18, fontFamily: FONT, fontSize: 22, fontWeight: 800, color: '#5b5240', letterSpacing: 2, textTransform: 'uppercase'}}>a file that uses it</div>
        <div style={{position: 'absolute', left: 24, top: 64, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: '#1d2236'}}>Stack s;</div>
      </In>
      <In at="files" d={10} x={1460} y={300} w={360} h={400}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 8, background: '#d8d3c5', boxShadow: '0 18px 40px rgba(0,0,0,0.5)', opacity: 0.6}} />
        <div style={{position: 'absolute', left: 22, top: 18, fontFamily: FONT, fontSize: 22, fontWeight: 800, color: '#5b5240', letterSpacing: 2, textTransform: 'uppercase'}}>compiled elsewhere</div>
        <div style={{position: 'absolute', left: 22, top: 64, fontFamily: MONO, fontSize: 22, color: '#1d2236', lineHeight: 1.5}}>char Stack::pop() {'{'}…{'}'}<br />void Stack::push(char c)<br />{'  {'}…{'}'}</div>
      </In>
      {/* the object's outline, traced member by member */}
      {files ? (
        <>
          {[{t: 'top', h: 60, d: 16}, {t: 'elements[101]', h: 150, d: 40}].map((r, i) => (
            <div key={i} style={{position: 'absolute', left: OX, top: OY + (i ? 64 : 0), width: 300, height: r.h, boxSizing: 'border-box', border: '3px dashed #1d2236', borderRadius: 6, opacity: S.lin('files', 10, r.d), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 700, color: '#1d2236'}}>{r.t}</div>
          ))}
          <div style={{position: 'absolute', left: OX, top: OY + 230, width: 330, fontFamily: FONT, fontSize: 22, fontWeight: 700, color: '#5b5240', opacity: S.lin('files', 10, 64), lineHeight: 1.3}}>size and layout of {mono('s', '#1d2236')}<br />{mono('isempty', '#1d2236')}: expand in line ✓</div>
          <Svg>
            <Arrow x1={LX + 450} y1={lineY(LY, LS, 2)} x2={OX - 6} y2={OY + 30} at="files" d={16} color={C.gold} w={4} bend={-30} />
            <Arrow x1={LX + 450} y1={lineY(LY, LS, 3)} x2={OX - 6} y2={OY + 140} at="files" d={40} color={C.gold} w={4} bend={-20} />
          </Svg>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S1201 Where the ideas came from
const STREAMS = [
  {t: 'AED', sub: 'Ross & Rodriguez · 1963', yr: 1963, y: 300, c: C.teal},
  {t: 'Simula 67', sub: 'classes · 1967', yr: 1967, y: 400, c: C.green},
  {t: 'Parnas', sub: 'criteria for modules · 1972', yr: 1972, y: 500, c: C.gold},
  {t: 'Mesa · CLU · Modula-2', sub: 'modules · the 1970s', yr: 1976, y: 600, c: C.amber},
];
export const S1201: React.FC = () => {
  const S = useS();
  const tx = (yr: number) => 120 + (yr - 1960) * 46;
  const JX = 1500, JY = 450;
  const dim = 1 - 0.45 * S.lin('wirth', 14);
  const decl = S.ease('wirth', 26, 40);
  return (
    <>
      <H color={C.blue}>Where the ideas came from</H>
      <div style={{position: 'absolute', inset: 0, opacity: dim}}>
        {S.on('streams') ? (
          <Svg>
            <line x1={tx(1960)} y1={680} x2={tx(1980)} y2={680} stroke={C.dim} strokeWidth={3} opacity={S.lin('streams', 10)} />
            {[1960, 1965, 1970, 1975, 1980].map(y => <text key={y} x={tx(y)} y={716} fill={C.dim} fontFamily={MONO} fontSize={22} textAnchor="middle" opacity={S.lin('streams', 10)}>{y}</text>)}
            {STREAMS.map((s, i) => {
              const d0 = 10 + i * 90;
              const p = S.ease('streams', 60, d0);
              const x0 = tx(s.yr), path = `M${x0},${s.y + 28} C${x0 + 300},${s.y + 28} ${JX - 320},${JY} ${JX},${JY}`;
              return (
                <g key={i}>
                  <path d={path} fill="none" stroke={s.c} strokeWidth={10} strokeLinecap="round" strokeDasharray="1600" strokeDashoffset={1600 * (1 - p)} opacity={0.85} />
                  <circle cx={x0} cy={s.y + 28} r={10} fill={s.c} opacity={S.lin('streams', 8, d0)} />
                </g>
              );
            })}
          </Svg>
        ) : null}
        {STREAMS.map((s, i) => (
          <In key={i} at="streams" d={10 + i * 90} x={i === 3 ? tx(s.yr) - 580 : tx(s.yr) - 12} y={i === 3 ? s.y + 10 : s.y - 34} w={i === 3 ? 550 : undefined}><T s={26} w={800} c={s.c} style={{whiteSpace: 'nowrap', textAlign: i === 3 ? 'right' : undefined}}>{s.t} <span style={{color: C.dim, fontWeight: 600, fontSize: 22}}>{s.sub}</span></T></In>
        ))}
        <In at="streams" d={390} x={JX + 20} y={JY - 34} from="pop"><T s={54} w={800} c={C.text}>classes</T></In>
      </div>
      {/* Wirth: a bracket around declarations */}
      <In at="wirth" x={0} y={0}>
        <Quote x={100} y={770} w={760} who="N. Wirth" year="1979" s={28}>a bracket around a group of declarations establishing a scope of identifiers</Quote>
      </In>
      {S.on('wirth', 40) ? (
        <div style={{position: 'absolute', left: 890, top: 790}}>
          <div style={{position: 'absolute', left: lerp(-30, 0, decl), top: -10, fontFamily: MONO, fontSize: 150, lineHeight: 1, color: C.gold, opacity: decl}}>[</div>
          <div style={{position: 'absolute', left: 56, top: 6, fontFamily: MONO, fontSize: 24, lineHeight: 1.5, color: C.text, whiteSpace: 'nowrap'}}>var top: integer;<br />procedure push;<br />procedure pop;</div>
          <div style={{position: 'absolute', left: lerp(340, 310, decl), top: -10, fontFamily: MONO, fontSize: 150, lineHeight: 1, color: C.gold, opacity: decl}}>]</div>
        </div>
      ) : null}
      {/* Stroustrup, beside the grafted stem */}
      <In at="strou" x={1300} y={760} w={520} h={220}>
        <div style={{height: '100%', boxSizing: 'border-box', padding: '20px 24px', borderRadius: 18, background: rgba(C.green, 0.08), borderLeft: `8px solid ${C.green}`}}>
          <T s={26} w={600}>C kept as a subset; the class concept “borrowed from” Simula 67</T>
          <T s={22} w={800} c={C.green} style={{marginTop: 12}}>B. Stroustrup <span style={{color: C.dim, fontWeight: 600}}>· 1991</span></T>
        </div>
      </In>
      <In at="strou" d={10} x={0} y={0}><Graft x={1560} y={482} g={1} scale={0.7} /></In>
    </>
  );
};

// ---------------------------------------------------------------- S1202 The thread
export const S1202: React.FC = () => {
  const S = useS();
  const STEPS = [
    {k: 'proc', t: 'Procedures', sub: 'name actions', c: CALL},
    {k: 'mod', t: 'Modules', sub: 'group data with its actions, behind an interface', c: PUB},
    {k: 'cls', t: 'Classes', sub: 'make the grouping a type', c: CLS},
  ];
  const out = S.lin('title', 18);
  const ti = S.sp('title', 10);
  const SX = (i: number) => 100 + i * 590, SY = 430, SW = 540, SH = 470;
  return (
    <>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - out}}>
        <H color={C.blue}>The thread</H>
        {STEPS.map((st, i) => (
          <In key={i} at={st.k} x={SX(i)} y={SY} w={SW} h={SH}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: rgba(st.c, 0.08), border: `3px solid ${rgba(st.c, 0.7)}`}} />
            <div style={{position: 'absolute', left: 26, top: 20}}><T s={36} w={800} c={st.c}>{st.t}</T><T s={24} w={600} c={C.dim} style={{marginTop: 4, width: SW - 52}}>{st.sub}</T></div>
            {/* the shaded half each decision goes behind */}
            <div style={{position: 'absolute', left: 0, bottom: 0, width: '100%', height: 190, borderRadius: '0 0 16px 16px', background: `${shade(1.6)}, #0c1226`, borderTop: `2px dashed ${rgba(st.c, 0.7)}`, zIndex: 3}} />
            <div style={{position: 'absolute', right: 16, bottom: 160, fontFamily: FONT, fontSize: 17, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: PRIV, zIndex: 4}}>hidden</div>
          </In>
        ))}
        {/* small emblem in each step */}
        <In at="proc" d={8} x={SX(0) + 40} y={SY + 150}><T s={28} w={700}>{mono('procedure scan;', C.text)}</T></In>
        <In at="mod" d={8} x={SX(1) + 40} y={SY + 150}><T s={28} w={700}>{mono('unit Scanner;', C.text)}</T></In>
        <In at="cls" d={8} x={SX(2) + 40} y={SY + 150}>
          <div style={{display: 'flex', gap: 14, alignItems: 'center'}}>{mono('class Stack', C.text, 28)}{['s', 't', 'u'].map((n, j) => <span key={n} style={{display: 'inline-block', width: 40, height: 40, borderRadius: 10, border: `2px solid ${C.gold}`, textAlign: 'center', lineHeight: '38px', fontFamily: MONO, fontSize: 22, color: C.gold, opacity: S.lin('cls', 8, 30 + j * 12), transform: `translateX(${(1 - S.ease('cls', 14, 30 + j * 12)) * -40}px)`}}>{n}</span>)}</div>
        </In>
        {/* the decision cards: shown, then each slides behind a step's shaded half */}
        {DECISIONS.map((d, i) => {
          const k = STEPS[i].k;
          const p = S.ease(k, 30, 20);
          const x = lerp(160 + i * 590, SX(i) + 105, p), y = lerp(270, SY + SH - 110, p);
          const vis = interpolate(p, [0.55, 1], [1, 0], CL);
          return S.on('cards') ? <DecisionCard key={i} x={x} y={y} t={d} w={330} o={S.lin('cards', 10, i * 4) * (0.15 + 0.85 * vis)} rot={(1 - p) * (i - 1) * 3} /> : null;
        })}
      </div>
      {S.on('title', 10) ? (
        <div style={{position: 'absolute', left: 0, top: 380, width: 1920, textAlign: 'center', opacity: Math.min(1, ti * 1.4), transform: `translateY(${(1 - ti) * 30}px)`}}>
          <div style={{fontFamily: FONT, fontSize: 120, fontWeight: 800, color: C.text, lineHeight: 1}}>Hide What <span style={{color: C.teal}}>Will Change</span></div>
          <div style={{marginTop: 30, fontFamily: FONT, fontSize: 36, fontWeight: 600, color: C.dim}}>procedures · modules · classes</div>
        </div>
      ) : null}
    </>
  );
};
