// Chapters 8 and 9: classes in C++; objects on the heap.
import React from 'react';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, Arrow, Ring, interpolate, CL} from '../kit';
import {Foot} from '../lib';
import {Listing, lineY, Illus, ListRing, ringPos, shade, lerp, clamp01, PUB, PRIV, DATA, CALL, CLS} from '../motifs';

const mono = (t: React.ReactNode, c: string = C.text, s?: number): React.ReactNode => <span style={{fontFamily: MONO, color: c, fontSize: s}}>{t}</span>;

// ---------------------------------------------------------------- S0801 A structure with functions in it
const STRUCT = `struct Stack {
  int top;
  char elements[101];
  char pop();
  void push(char);
  Stack();
};`;
const Cube: React.FC<{c?: string}> = ({c = DATA}) => (
  <svg width={34} height={34} viewBox="0 0 34 34"><path d="M17 3 L30 10 L30 24 L17 31 L4 24 L4 10 Z" fill={rgba(c, 0.25)} stroke={c} strokeWidth={2.5} /><path d="M4 10 L17 17 L30 10 M17 17 L17 31" fill="none" stroke={c} strokeWidth={2} /></svg>
);
const Gear: React.FC<{c?: string; rot?: number}> = ({c = CALL, rot = 0}) => (
  <svg width={34} height={34} viewBox="-17 -17 34 34" style={{transform: `rotate(${rot}deg)`}}>
    {Array.from({length: 8}, (_, i) => <rect key={i} x={-3.5} y={-16} width={7} height={8} rx={1.5} fill={c} transform={`rotate(${i * 45})`} />)}
    <circle r={10.5} fill={rgba(c, 0.25)} stroke={c} strokeWidth={3} /><circle r={3.5} fill={c} />
  </svg>
);
export const S0801: React.FC = () => {
  const S = useS();
  const LX = 170, LY = 300, LS = 30;
  const kinds = ['d', 'd', 'f', 'f', 'f'];
  // pushes spread between {run} and {pops}; pops follow
  const r0 = S.at('run'), p0 = S.at('pops');
  const step = (p0 - r0) / 4;
  const pushAt = [r0 + step, r0 + step * 2, r0 + step * 3];
  const popAt = [p0 + 6, p0 + 26, p0 + 46];
  const chars = ['!', '@', '#'];
  const nIn = pushAt.filter(a => S.on(a)).length;
  const nOut = popAt.filter(a => S.on(a)).length;
  const top = nIn - nOut;
  const CX = 1040, CY = 520, CW = 120;
  const topX = CX + top * CW + CW / 2;
  return (
    <>
      <H color={CLS}>A structure with functions in it</H>
      <In at="decl" x={0} y={0}><Listing x={LX} y={LY} w={720} s={LS} code={STRUCT} /></In>
      {kinds.map((k, i) => (
        <In key={i} at="marks" d={i * 10} x={LX - 56} y={lineY(LY, LS, i + 2) - 17} from="pop">{k === 'd' ? <Cube /> : <Gear />}</In>
      ))}
      <In at="marks" d={56} x={LX} y={LY + 7 * LS * 1.42 + 56} w={720}>
        <T s={32} w={700}><span style={{color: DATA}}>2 data</span><span style={{color: C.dim}}> · </span><span style={{color: CALL}}>3 functions</span></T>
      </In>
      {/* the run, short form */}
      <In at="run" x={CX} y={300} w={760}><T s={28} w={600} c={C.dim}>{mono('int main()', C.violet)}{mono(' { Stack s; … }', C.text)}</T></In>
      {chars.map((ch, i) => (
        <In key={i} at={pushAt[i]} x={CX + i * 210} y={360} from="pop"><T s={28} w={700}>{mono(`s.push('${ch}')`, C.teal)}</T></In>
      ))}
      {S.on('run') ? (
        <>
          {[0, 1, 2, 3, 4].map(i => {
            const v = i >= 1 && i <= 3 && S.on(pushAt[i - 1]) && !S.on(popAt[3 - i]) ? chars[i - 1] : '';
            const pin = i >= 1 && i <= 3 ? S.sp(pushAt[i - 1]) : 0;
            return (
              <div key={i} style={{position: 'absolute', left: CX + i * CW, top: CY, width: CW, height: CW, boxSizing: 'border-box', border: `3px solid ${rgba(C.slate, 0.8)}`, background: i === 0 ? `${shade()}, #0c1226` : '#101833', opacity: i === 0 ? 0.55 : 1, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 56, fontWeight: 700, color: DATA}}>
                <span style={{transform: `translateY(${(1 - pin) * -40}px)`}}>{v}</span>
              </div>
            );
          })}
          <div style={{position: 'absolute', left: CX + 5 * CW + 14, top: CY + 36, fontFamily: MONO, fontSize: 34, color: C.dim}}>… [100]</div>
          {[0, 1, 2, 3, 4].map(i => <div key={i} style={{position: 'absolute', left: CX + i * CW, top: CY + CW + 8, width: CW, textAlign: 'center', fontFamily: MONO, fontSize: 24, color: C.dim}}>{i}</div>)}
          <div style={{position: 'absolute', left: CX - 20, top: CY + CW + 44, width: CW + 40, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 600, color: C.dim}}>never used</div>
          <div style={{position: 'absolute', left: topX - 60, top: CY - 74, width: 120, textAlign: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.violet}}>top<div style={{fontSize: 28, lineHeight: 1}}>▼</div></div>
        </>
      ) : null}
      {popAt.map((a, i) => {
        if (!S.on(a)) return null;
        const p = S.ease(a, 16);
        const fromX = CX + (3 - i) * CW + CW / 2, toX = CX + 360 + i * 110;
        return <div key={i} style={{position: 'absolute', left: lerp(fromX, toX, p) - 30, top: lerp(CY + 30, CY + 270, p), width: 60, textAlign: 'center', fontFamily: MONO, fontSize: 56, fontWeight: 700, color: DATA}}>{chars[2 - i]}</div>;
      })}
      <In at="pops" x={CX - 10} y={CY + 282} w={360}><T s={26} w={700} c={C.dim}>{mono('s.pop()', C.teal)} returns:</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S0802 Constructors, destructors, full names
const DECL2 = `struct Stack {
  int top;
  char elements[101];
  char pop();
  void push(char);
  Stack() { top = 0; }
};`;
export const S0802: React.FC = () => {
  const S = useS();
  const X0 = 240, X1 = 1680, Y = 360;
  const grow = S.ease('span', 40, 18);
  const live = S.on('span', 18) && !S.on('dtor', 10);
  const dark = S.lin('dtor', 18, 10);
  const pFill = S.on('dtor') ? 1 : interpolate(S.f, [S.at('span', 18), S.at('dtor')], [0, 0.94], CL);
  const fly = S.ease('dock', 34, 24);
  const LX = 640, LY = 560, LS = 26;
  const dockY = lineY(LY, LS, 4);
  const BX0 = 100, BY0 = 610, BS = 26;
  const bx = lerp(BX0, LX + 490, fly), by = lerp(BY0, dockY - 30, fly), sc = lerp(1, 0.86, fly);
  return (
    <>
      <H color={CLS}>Constructors, destructors, full names</H>
      {/* the lifetime span of a block */}
      <In at="span" x={0} y={0}>
        <div style={{position: 'absolute', left: X0 - 70, top: Y - 56, fontFamily: MONO, fontSize: 96, color: C.slate}}>{'{'}</div>
        <div style={{position: 'absolute', left: X1 + 18, top: Y - 56, fontFamily: MONO, fontSize: 96, color: C.slate}}>{'}'}</div>
        <div style={{position: 'absolute', left: X0, top: Y + 14, width: (X1 - X0) * grow, height: 6, borderRadius: 3, background: rgba(C.slate, 0.5)}} />
        <div style={{position: 'absolute', left: X0, top: Y + 10, width: (X1 - X0) * pFill, height: 14, borderRadius: 7, background: `linear-gradient(90deg, ${C.teal}, ${C.gold})`, opacity: 1 - 0.75 * dark}} />
        <div style={{position: 'absolute', left: X0, top: Y + 48, fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim, whiteSpace: 'nowrap'}}>the object's lifetime</div>
      </In>
      <In at="span" d={14} x={X0 - 40} y={Y - 112} from="pop"><T s={28} w={700}>{mono('Stack()', C.teal)} <span style={{color: C.dim}}>runs:</span> {mono('top = 0', DATA)}</T></In>
      <In at="span" d={24} x={820} y={Y - 112} from="pop">
        <div style={{padding: '10px 24px', borderRadius: 14, border: `3px solid ${live ? C.gold : rgba(C.slate, 0.5)}`, background: live ? rgba(C.gold, 0.14) : '#0c1226', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: live ? C.text : C.dim, opacity: 1 - 0.5 * dark}}>s · top = 0</div>
      </In>
      <In at="dtor" x={X1 - 440} y={Y - 112} from="pop"><T s={28} w={700}>{mono('~Stack()', C.red)} <span style={{color: C.dim}}>runs, just before the end</span></T></In>
      {/* full member names */}
      <In at="dock" x={0} y={0}><Listing x={LX} y={LY} w={470} s={LS} code={DECL2} hl={[{at: 'dock', a: 4, b: 4, c: C.gold}]} /></In>
      {S.on('dock') ? (
        <div style={{position: 'absolute', left: bx, top: by, transform: `scale(${sc})`, transformOrigin: '0 0', opacity: S.lin('dock', 10)}}>
          <Listing x={0} y={0} w={640} s={BS} code={`char Stack::pop() {\n  top = top - 1;\n  return elements[top+1];\n}`}
            render={(ln, i) => i === 0 ? <span>{mono('char ', C.violet)}<span style={{color: C.gold, fontWeight: 700, background: rgba(C.gold, 0.18), borderRadius: 6}}>Stack::</span>pop() {'{'}</span> : ln} />
        </div>
      ) : null}
      <In at="dock" d={8} out={S.at("dock", 30)} x={100} y={570}><T s={24} w={700} c={C.dim}>written outside the class</T></In>
      <In at="dock" d={60} x={100} y={900} w={1500}><T s={30} w={700}>{mono('::', C.gold)} <span style={{color: C.dim, fontWeight: 600}}>the name-resolution operator:</span> which class this {mono('pop', C.teal)} belongs to</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S0803 A class name is a type name
export const S0803: React.FC = () => {
  const S = useS();
  const gone = S.at('local') + Math.round((S.at('dot') - S.at('local')) * 0.72);
  const out = S.lin(gone, 14);
  const open = S.ease('dot', 14, 14);
  const choose = S.on('dot', 40);
  const lift = S.ease('struct', 20, 30);
  return (
    <>
      <H color={CLS}>A class name is a type name</H>
      {/* a local object lives and dies with its activation */}
      <In at="local" x={100} y={300} w={760} h={330}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 20, border: `3px ${out > 0.5 ? 'dashed' : 'solid'} ${rgba(C.blue, 0.8 - 0.5 * out)}`, background: rgba(C.blue, 0.08 * (1 - out))}} />
        <div style={{position: 'absolute', left: 26, top: 18, fontFamily: FONT, fontSize: 24, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: C.blue, opacity: 1 - 0.6 * out}}>{out > 0.5 ? 'activation ended' : 'activation of f'}</div>
        <div style={{position: 'absolute', left: 26, top: 64, opacity: 1 - out, whiteSpace: 'pre'}}><T s={30} w={600}>{mono('void f() {', C.text)}<br />{mono('  Stack s;', C.gold)}<br />{mono('  …', C.dim)}<br />{mono('}', C.text)}</T></div>
        <div style={{position: 'absolute', left: 430, top: 100, width: 260, height: 150, borderRadius: 16, border: `3px solid ${C.gold}`, background: rgba(C.gold, 0.14), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 36, fontWeight: 700, color: C.text, opacity: S.lin('local', 12, 16) * (1 - out), transform: `scale(${1 - 0.3 * out})`}}>s</div>
      </In>
      {/* member selection with a dot */}
      <In at="dot" x={1000} y={300} w={820}>
        <T s={52} w={700}>{mono('c = s', C.text)}<span style={{color: C.gold, fontFamily: MONO}}>.</span>{mono(choose ? 'pop()' : '', C.teal)}{mono(choose ? ';' : '', C.text)}</T>
      </In>
      {S.on('dot', 14) ? (
        <div style={{position: 'absolute', left: 1190, top: 384, width: 320, transformOrigin: 'top', transform: `scaleY(${open})`, borderRadius: 12, background: '#121a36', border: `2px solid ${rgba(C.slate, 0.6)}`, boxShadow: '0 14px 30px rgba(0,0,0,0.5)', overflow: 'hidden'}}>
          {['top', 'elements', 'pop()', 'push(char)'].map((t, i) => (
            <div key={t} style={{padding: '8px 18px', fontFamily: MONO, fontSize: 28, color: choose && i === 2 ? C.bg : C.text, background: choose && i === 2 ? C.teal : 'transparent'}}>{t}</div>
          ))}
        </div>
      ) : null}
      {/* struct keyword */}
      {(['C', 'C++'] as const).map((lang, i) => (
        <In key={lang} at="struct" d={i * 10} x={160 + i * 860} y={760} w={760}>
          <T s={24} w={800} c={C.dim} style={{letterSpacing: 2}}>{lang}</T>
          <div style={{position: 'relative', height: 70, marginTop: 8, fontFamily: MONO, fontSize: 48, fontWeight: 700}}>
            <span style={{position: 'absolute', left: 0, top: 0, color: C.violet, opacity: i ? 1 - lift : 1, transform: `translateY(${i ? -60 * lift : 0}px)`}}>struct</span>
            <span style={{position: 'absolute', left: i ? lerp(202, 0, lift) : 202, top: 0, color: C.text}}>Complex x;</span>
          </div>
        </In>
      ))}
    </>
  );
};

// ---------------------------------------------------------------- S0804 Constructors with parameters
const Lock: React.FC<{x: number; y: number; teeth: number; label: string; open: number; c?: string}> = ({x, y, teeth, label, open, c = CLS}) => {
  const col = open > 0.5 ? C.green : c;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 300, height: 330}}>
      <svg width={300} height={330} style={{position: 'absolute', left: 0, top: 0}}>
        <path d={`M90,${130 - open * 34} V80 a60,60 0 0 1 120,0 V${130 - (open > 0 ? 0 : 0)}`} fill="none" stroke={rgba(col, 0.9)} strokeWidth={22} strokeLinecap="round" transform={`translate(0,${-open * 30})`} />
        <rect x={30} y={120} width={240} height={200} rx={26} fill="#151c36" stroke={col} strokeWidth={4} />
        {/* keyhole: a vertical slot with one notch per parameter */}
        <rect x={140} y={170} width={20} height={110} rx={6} fill="#05070f" />
        {Array.from({length: teeth}, (_, i) => <rect key={i} x={158} y={190 + i * 34} width={22} height={16} rx={3} fill="#05070f" />)}
      </svg>
      <div style={{position: 'absolute', left: 30, top: 128, width: 240, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 800, color: col}}>{label}</div>
    </div>
  );
};
const Key: React.FC<{x: number; y: number; teeth: number; label: string}> = ({x, y, teeth, label}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 120, height: 240}}>
    <svg width={120} height={240} style={{position: 'absolute', left: 0, top: 0}}>
      <rect x={52} y={0} width={16} height={150} rx={4} fill={C.gold} />
      {Array.from({length: teeth}, (_, i) => <rect key={i} x={66} y={20 + i * 34} width={20} height={14} rx={3} fill={C.gold} />)}
      <circle cx={60} cy={190} r={46} fill={rgba(C.gold, 0.25)} stroke={C.gold} strokeWidth={6} />
    </svg>
    <div style={{position: 'absolute', left: 0, top: 172, width: 120, textAlign: 'center', fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.text}}>{label}</div>
  </div>
);
export const S0804: React.FC = () => {
  const S = useS();
  const k2 = S.ease('key2', 26, 8), k1 = S.ease('key1', 26, 8);
  const o2 = S.lin('key2', 10, 36), o1 = S.lin('key1', 10, 36);
  const PX = 1180, PY = 330, PW = 560, PH = 520; // complex plane box
  const ox = PX + 90, oy = PY + PH - 90, u = 160;
  return (
    <>
      <H color={CLS}>Constructors with parameters</H>
      <In at="locks" x={0} y={0}><Listing x={100} y={270} w={980} s={26} code={`Complex(float r, float i) { re = r; im = i; }\nComplex(float r)          { re = r; im = 0; }`} hl={[{at: 'key2', a: 1, b: 1, c: C.green}, {at: 'key1', a: 2, b: 2, c: C.green}]} /></In>
      <In at="locks" d={10} x={0} y={0}>
        <Lock x={170} y={420} teeth={2} label="two floats" open={o2} />
        <Lock x={630} y={420} teeth={1} label="one float" open={o1} />
      </In>
      {S.on('key2') ? <Key x={260} y={lerp(980, 590, k2)} teeth={2} label="(1,2)" /> : null}
      {S.on('key1') ? <Key x={720} y={lerp(980, 590, k1)} teeth={1} label="(1)" /> : null}
      <In at="key2" d={20} x={130} y={378}><T s={24} w={700} c={C.amber}>{mono('Complex x(1,2);', C.text)} <span style={{fontSize: 22}}>1, 2 → float</span></T></In>
      <In at="key1" d={20} x={600} y={378}><T s={24} w={700} c={C.amber}>{mono('Complex y(1);', C.text)} <span style={{fontSize: 22}}>1 → float</span></T></In>
      {/* the complex plane */}
      <In at="locks" d={20} x={PX} y={PY} w={PW} h={PH}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: '#0d1328', border: `2px solid ${rgba(C.slate, 0.4)}`}} />
      </In>
      {S.on('locks', 20) ? (
        <Svg>
          <line x1={ox - 40} y1={oy} x2={PX + PW - 40} y2={oy} stroke={C.dim} strokeWidth={3} />
          <line x1={ox} y1={oy + 40} x2={ox} y2={PY + 40} stroke={C.dim} strokeWidth={3} />
          {[1, 2].map(v => <g key={v}><line x1={ox + v * u} y1={oy - 8} x2={ox + v * u} y2={oy + 8} stroke={C.dim} strokeWidth={3} /><text x={ox + v * u} y={oy + 40} fill={C.dim} fontFamily={MONO} fontSize={24} textAnchor="middle">{v}</text>
            <line x1={ox - 8} y1={oy - v * u} x2={ox + 8} y2={oy - v * u} stroke={C.dim} strokeWidth={3} /><text x={ox - 22} y={oy - v * u + 8} fill={C.dim} fontFamily={MONO} fontSize={24} textAnchor="end">{v}</text></g>)}
          <text x={PX + PW - 40} y={oy - 16} fill={C.dim} fontFamily={MONO} fontSize={24} textAnchor="end">re</text>
          <text x={ox + 16} y={PY + 58} fill={C.dim} fontFamily={MONO} fontSize={24}>im</text>
          {o2 > 0 ? <g opacity={o2}><circle cx={ox + u} cy={oy - 2 * u} r={14} fill={C.gold} /><text x={ox + u + 26} y={oy - 2 * u + 9} fill={C.text} fontFamily={MONO} fontSize={28} fontWeight={700}>x (1, 2)</text></g> : null}
          {o1 > 0 ? <g opacity={o1}><circle cx={ox + u} cy={oy} r={14} fill={C.teal} /><text x={ox + u + 26} y={oy - 20} fill={C.text} fontFamily={MONO} fontSize={28} fontWeight={700}>y (1, 0)</text></g> : null}
        </Svg>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0805 Public, private, protected
const DOORS = [{k: 'public', c: PUB}, {k: 'protected', c: C.amber}, {k: 'private', c: PRIV}];
const Door: React.FC<{x: number; y: number; w: number; h: number; k: string; c: string; open: number; deny: number}> = ({x, y, w, h, k, c, open, deny}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: '14px 14px 0 0', background: '#05070f', border: `3px solid ${rgba(c, 0.9)}`}} />
    <div style={{position: 'absolute', inset: 3, borderRadius: '12px 12px 0 0', background: k === 'private' ? `${shade(1.6)}, #1a2240` : `linear-gradient(180deg, ${rgba(c, 0.3)}, ${rgba(c, 0.12)})`, transformOrigin: '0 50%', transform: `perspective(700px) rotateY(${-70 * open}deg)`}}>
      <div style={{position: 'absolute', right: 18, top: h / 2 - 10, width: 14, height: 14, borderRadius: 7, background: c}} />
    </div>
    {deny > 0 ? <div style={{position: 'absolute', left: 0, top: h / 2 - 50, width: w, textAlign: 'center', fontFamily: FONT, fontSize: 84, fontWeight: 900, color: C.red, opacity: deny}}>✗</div> : null}
    <div style={{position: 'absolute', left: -10, top: h + 10, width: w + 20, textAlign: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 700, color: c}}>{k}</div>
  </div>
);
const CALLERS = [{k: 'main', t: 'main()', sub: 'any code', c: C.blue, ok: [1, 0, 0]}, {k: 'derived', t: 'class D : public Stack', sub: 'derived from Stack', c: C.amber, ok: [1, 1, 0]}, {k: 'member', t: 'Stack::pop', sub: 'member function', c: C.teal, ok: [1, 1, 1]}];
export const S0805: React.FC = () => {
  const S = useS();
  const BX = 760, BY = 290, DW = 200, DH = 280, DY = BY + 110;
  // the caller whose turn it is, and each door's state
  let cur = -1;
  CALLERS.forEach((cl, i) => { if (S.on(cl.k)) cur = i; });
  const doorX = (j: number) => BX + 50 + j * 250;
  return (
    <>
      <H color={CLS}>Public, private, protected</H>
      {/* the building */}
      <In at="doors" x={BX} y={BY} w={800} h={480}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: '#101833', border: `3px solid ${rgba(CLS, 0.8)}`}} />
        <div style={{position: 'absolute', left: 0, top: 0, width: '100%', height: 70, borderRadius: '14px 14px 0 0', background: rgba(CLS, 0.22), display: 'flex', alignItems: 'center', paddingLeft: 26, fontFamily: MONO, fontSize: 34, fontWeight: 700}}>class Stack</div>
      </In>
      {S.on('doors') ? DOORS.map((dd, j) => {
        const cl = cur >= 0 ? CALLERS[cur] : null;
        const swipe = cl ? S.at(cl.k) + 18 + j * 14 : 1e9;
        const ok = cl ? cl.ok[j] : 0;
        const open = cl && ok ? S.ease(swipe, 14) : 0;
        const deny = cl && !ok ? S.lin(swipe, 6) : 0;
        return <Door key={j} x={doorX(j)} y={DY} w={DW} h={DH} k={dd.k} c={dd.c} open={open} deny={deny} />;
      }) : null}
      {/* callers with badges */}
      {CALLERS.map((cl, i) => {
        const lit = cur === i;
        return (
          <In key={cl.k} at="doors" d={10 + i * 8} x={100} y={320 + i * 150} w={560} h={124}>
            <div style={{display: 'flex', alignItems: 'center', gap: 18, height: '100%', boxSizing: 'border-box', padding: '0 22px', borderRadius: 16, background: lit ? rgba(cl.c, 0.18) : rgba(cl.c, 0.06), border: `3px solid ${rgba(cl.c, lit ? 1 : 0.4)}`}}>
              <div style={{width: 64, height: 44, borderRadius: 8, background: cl.c, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 18, fontWeight: 900, color: C.bg}}>ID</div>
              <div><T s={30} w={700}>{mono(cl.t)}</T><T s={22} w={600} c={C.dim}>{cl.sub}</T></div>
            </div>
          </In>
        );
      })}
      {/* access is by class: the member function also opens another Stack's private door */}
      <In at="member" d={70} x={1600} y={DY - 20} w={220} h={340}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: '#101833', border: `3px solid ${rgba(CLS, 0.6)}`}} />
        <div style={{position: 'absolute', left: 0, top: 12, width: '100%', textAlign: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 700}}>another Stack</div>
      </In>
      {S.on('member', 70) ? <Door x={1630} y={DY + 50} w={160} h={220} k="private" c={PRIV} open={S.ease('member', 14, 86)} deny={0} /> : null}
      <In at="member" d={96} x={760} y={810} w={1060}><T s={30} w={800} c={C.teal} center>access is by class, not by object</T></In>
      {/* struct and class */}
      {[{a: 'struct X { … }', b: 'class X { public: … }', d: 0}, {a: 'class X { … }', b: 'struct X { private: … }', d: 50}].map((r, i) => {
        if (!S.on('struct', r.d)) return null;
        const p = S.ease('struct', 22, r.d);
        return (
          <div key={i} style={{position: 'absolute', left: 260, top: 880 + i * 62, width: 1400, fontFamily: MONO, fontSize: 34, fontWeight: 700, opacity: Math.min(1, p * 2)}}>
            <span style={{position: 'absolute', left: lerp(-120, 0, p), color: C.text}}>{r.a}</span>
            <span style={{position: 'absolute', left: 470, color: C.gold, opacity: p}}>≡</span>
            <span style={{position: 'absolute', left: lerp(720, 560, p), color: C.text}}>{r.b}</span>
          </div>
        );
      })}
    </>
  );
};

// ---------------------------------------------------------------- S0901 Three ways to make an object
export const S0901: React.FC = () => {
  const S = useS();
  const CX0 = 520, CX1 = 1800, Y0 = 300;
  const tx = (f: number) => CX0 + (CX1 - CX0) * f;
  const rows = [
    {at: 'chart', t: 'Stack s;', sub: 'declared', a: 0.18, b: 0.48, c: C.teal, l: 'its activation'},
    {at: 'new', t: 'p = new Stack;', sub: 'from new', a: 0.3, b: 0.78, c: C.gold, l: 'until delete p'},
    {at: 'static', t: 'static Stack t;', sub: 'static', a: 0, b: 1, c: CLS, l: 'the whole program'},
  ];
  const sw = S.ease('this', 20, 50);
  const callS = !S.on('this', 50);
  return (
    <>
      <H color={C.gold}>Three ways to make an object</H>
      <In at="chart" x={CX0} y={Y0 + 3 * 92 + 6} w={CX1 - CX0}>
        <div style={{height: 4, background: C.dim, borderRadius: 2}} />
        <T s={22} w={600} c={C.dim} style={{marginTop: 6}}>time, while the program runs →</T>
      </In>
      {rows.map((r, i) => (
        <React.Fragment key={i}>
          <In at={r.at} x={100} y={Y0 + i * 92} w={410}><T s={28} w={700}>{mono(r.t, C.text)}</T><T s={22} w={600} c={C.dim}>{r.sub}</T></In>
          {S.on(r.at) ? (
            <div style={{position: 'absolute', left: tx(r.a), top: Y0 + i * 92 + 8, width: (tx(r.b) - tx(r.a)) * S.ease(r.at, 24, 6), height: 48, borderRadius: 10, background: rgba(r.c, 0.35), border: `2.5px solid ${r.c}`, boxSizing: 'border-box', overflow: 'hidden', whiteSpace: 'nowrap', padding: '6px 14px', fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.text}}>{r.l}</div>
          ) : null}
        </React.Fragment>
      ))}
      {/* notation */}
      <In at="arrow" x={100} y={680} w={560} h={300}>
        <div style={{height: '100%', boxSizing: 'border-box', padding: '20px 26px', borderRadius: 18, background: rgba(C.blue, 0.07), border: `2px solid ${rgba(C.blue, 0.45)}`}}>
          <T s={22} w={800} c={C.blue} style={{letterSpacing: 2, textTransform: 'uppercase'}}>arrow</T>
          <div style={{marginTop: 30, fontFamily: MONO, fontSize: 44, fontWeight: 700}}>p<span style={{color: C.gold}}>-&gt;</span>info</div>
          <div style={{marginTop: 16, fontFamily: MONO, fontSize: 44, fontWeight: 700, opacity: S.lin('arrow', 14, 30)}}><span style={{color: C.dim}}>≡ </span><span style={{color: C.gold}}>(*p).</span>info</div>
        </div>
      </In>
      <In at="null" x={700} y={680} w={420} h={300}>
        <div style={{height: '100%', boxSizing: 'border-box', padding: '20px 26px', borderRadius: 18, background: rgba(C.blue, 0.07), border: `2px solid ${rgba(C.blue, 0.45)}`}}>
          <T s={22} w={800} c={C.blue} style={{letterSpacing: 2, textTransform: 'uppercase'}}>null pointer</T>
          <div style={{marginTop: 34, display: 'flex', alignItems: 'center', gap: 20}}>
            <span style={{fontFamily: MONO, fontSize: 40, fontWeight: 700}}>p</span>
            <div style={{width: 120, height: 90, borderRadius: 12, border: `3px solid ${C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 52, fontWeight: 700, color: C.gold}}>0</div>
          </div>
          <T s={24} w={600} c={C.dim} style={{marginTop: 16}}>points at nothing</T>
        </div>
      </In>
      <In at="this" x={1160} y={680} w={660} h={300}>
        <div style={{height: '100%', boxSizing: 'border-box', padding: '20px 26px', borderRadius: 18, background: rgba(C.blue, 0.07), border: `2px solid ${rgba(C.blue, 0.45)}`}}>
          <T s={22} w={800} c={C.blue} style={{letterSpacing: 2, textTransform: 'uppercase'}}>this</T>
          <div style={{position: 'absolute', left: 26, top: 74, fontFamily: MONO, fontSize: 30, fontWeight: 700}}>{callS ? 's' : 't'}<span style={{color: C.teal}}>.pop()</span></div>
          <div style={{position: 'absolute', left: 26, top: 130, padding: '10px 16px', borderRadius: 10, background: '#0d1328', border: `2px solid ${rgba(C.slate, 0.5)}`, fontFamily: MONO, fontSize: 24}}>char Stack::pop() {'{'} … {'}'}</div>
          {['s', 't'].map((n, i) => (
            <div key={n} style={{position: 'absolute', left: 470, top: 56 + i * 112, width: 140, height: 86, borderRadius: 14, border: `3px solid ${(i === 0) === callS ? C.gold : rgba(C.slate, 0.5)}`, background: (i === 0) === callS ? rgba(C.gold, 0.14) : '#0c1226', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 36, fontWeight: 700}}>{n}</div>
          ))}
        </div>
      </In>
      {S.on('this', 16) ? (
        <Svg>
          <Arrow x1={1568} y1={832} x2={1626} y2={lerp(764, 900, sw)} at="this" d={16} color={C.gold} w={5} />
          <text x={1500} y={890} fill={C.gold} fontFamily={MONO} fontSize={26} fontWeight={700} opacity={S.lin('this', 10, 24)}>this</text>
        </Svg>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0902 A stack sized at run time
const HEAPSTACK = `class Stack {
  char* elements;
  int top, size;
public:
  void push(char);
  char pop();
  Stack(int n);
  ~Stack();
};
Stack::Stack(int n) {
  size = n;                  // set member size
  elements = new char[size]; // allocate an array
  top = 0;                   // initialize top
}
Stack::~Stack() { delete[] elements; }`;
export const S0902: React.FC = () => {
  const S = useS();
  const s0 = S.at('slider'), s1 = S.at('free');
  const ns = [8, 14, 4, 10];
  const seg = (s1 - s0) / 3;
  let n = 8;
  if (S.f >= s0) {
    const k = Math.min(2, Math.floor((S.f - s0) / seg));
    const t = clamp01((S.f - s0 - k * seg) / (seg * 0.7));
    n = Math.round(lerp(ns[k], ns[k + 1], t * t * (3 - 2 * t)));
  }
  const freed = S.lin('free', 16, 10);
  const OX = 1080, OY = 300, HX = 1060, HY = 580, CW = 44;
  const kx = interpolate(n, [2, 16], [HX + 40, HX + 680], CL);
  return (
    <>
      <H color={C.gold}>A stack sized at run time</H>
      <In at="obj" x={0} y={0}><Listing x={100} y={270} w={900} s={22} code={HEAPSTACK} hl={[{at: 'obj', a: 10, b: 14, c: C.gold}, {at: 'slider', a: 0, b: 0}, {at: 'free', a: 15, b: 15, c: C.red}, {at: 'wall', a: 10, b: 15, c: C.gold}]} /></In>
      <In at="obj" d={8} x={100} y={866}><T s={22} w={600} c={C.dim} style={{fontStyle: 'italic'}}>capacity checks omitted</T></In>
      {/* the object: always the same size */}
      <In at="obj" d={20} x={OX} y={OY} w={360} h={190}>
        <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 16, border: `3px solid ${C.gold}`, background: rgba(C.gold, 0.08), padding: '12px 20px', fontFamily: MONO, fontSize: 28}}>
          <div style={{color: C.gold, fontWeight: 700}}>s</div>
          <div>size <span style={{color: C.gold}}>{n}</span></div>
          <div>top  <span style={{color: C.gold}}>0</span></div>
          <div>elements ●</div>
        </div>
      </In>
      <In at="obj" d={28} x={HX - 20} y={HY - 50} w={800} h={190}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 18, border: `2px dashed ${rgba(C.slate, 0.55)}`}} />
        <div style={{position: 'absolute', right: 18, top: 10, fontFamily: FONT, fontSize: 22, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: C.dim}}>heap</div>
      </In>
      {S.on('obj', 34) ? Array.from({length: n}, (_, i) => (
        <div key={i} style={{position: 'absolute', left: HX + i * CW, top: HY + 10, width: CW, height: 70, boxSizing: 'border-box', border: `2.5px ${freed > 0.5 ? 'dashed' : 'solid'} ${rgba(C.gold, 0.9 - 0.6 * freed)}`, background: rgba(C.gold, 0.16 * (1 - freed))}} />
      )) : null}
      {S.on('obj', 34) ? <Svg><Arrow x1={OX + 190} y1={OY + 160} x2={HX + 20} y2={HY + 4} at="obj" d={34} color={C.gold} w={4} bend={-30} /></Svg> : null}
      <In at="obj" d={34} x={HX} y={HY + 92}><T s={22} w={600} c={C.dim}>{freed > 0.5 ? mono('delete[] elements', C.red, 24) : <>an array of <span style={{color: C.gold}}>n = {n}</span> chars</>}</T></In>
      {/* the slider for n */}
      <In at="slider" x={HX} y={HY + 210} w={760} h={60}>
        <div style={{position: 'absolute', left: 40, top: 26, width: 640, height: 8, borderRadius: 4, background: rgba(C.slate, 0.5)}} />
        <div style={{position: 'absolute', left: kx - HX - 18, top: 12, width: 36, height: 36, borderRadius: 18, background: C.gold}} />
        <div style={{position: 'absolute', left: 700, top: 10, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.gold}}>n</div>
      </In>
      {/* the boundary */}
      <In at="wall" x={OX - 50} y={OY - 30} w={830} h={600} from="fade">
        <div style={{position: 'absolute', inset: 0, borderRadius: 26, border: `4px dashed ${C.gold}`}} />
      </In>
      <In at="wall" d={14} x={HX - 20} y={OY + 590} w={800}><T s={26} w={700} c={C.gold}>storage managed inside the class only</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S0903 Cells and friends
const CELL = `class Cell {
  int info;
  Cell* next;
  Cell(int i) { info = i; next = this; }
  Cell(int i, Cell* n) { info = i; next = n; }
  friend class List;
};`;
const CellBox: React.FC<{x: number; y: number; v: string; lit?: boolean}> = ({x, y, v, lit}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 170, height: 80, display: 'flex', borderRadius: 12, overflow: 'hidden', border: `3px solid ${lit ? C.gold : C.slate}`, background: '#101833', fontFamily: MONO, fontSize: 30, fontWeight: 700}}>
    <div style={{flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: DATA, borderRight: `2px solid ${rgba(C.slate, 0.6)}`}}>{v}</div>
    <div style={{width: 64, display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.teal}}>●</div>
  </div>
);
export const S0903: React.FC = () => {
  const S = useS();
  const bp = S.ease('bridge', 24, 6);
  return (
    <>
      <H color={CLS}>Cells and friends</H>
      <In at="shade" x={0} y={0}><Listing x={100} y={270} w={880} s={24} code={CELL} hl={[{at: 'self', a: 4, b: 4}, {at: 'front', a: 5, b: 5}, {at: 'bridge', a: 6, b: 6, c: C.green}]} /></In>
      {/* the Cell box: no public half */}
      <In at="shade" d={10} x={1100} y={270} w={620} h={280}>
        <div style={{position: 'absolute', left: 0, top: 0, width: '100%', height: 58, borderRadius: '18px 18px 0 0', background: rgba(PRIV, 0.25), border: `2.5px solid ${PRIV}`, borderBottom: 'none', display: 'flex', alignItems: 'center', paddingLeft: 22, fontFamily: MONO, fontSize: 30, fontWeight: 700}}>Cell</div>
        <div style={{position: 'absolute', left: 0, top: 58, width: '100%', height: 222, boxSizing: 'border-box', borderRadius: '0 0 18px 18px', border: `2.5px solid ${PRIV}`, background: `${shade(1.4)}, #0c1226`, padding: '18px 22px', fontFamily: MONO, fontSize: 26, color: C.slate, lineHeight: 1.45}}>
          info · next<br />Cell(int)<br />Cell(int, Cell*)
          <div style={{position: 'absolute', right: 16, top: 10, fontFamily: FONT, fontSize: 17, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: PRIV}}>private</div>
        </div>
      </In>
      <In at="shade" d={24} x={1440} y={284} w={280}><T s={24} w={700} c={C.dim}>public: <span style={{color: C.red}}>nothing</span></T></In>
      {/* a cell that points to itself */}
      <In at="self" x={140} y={700} w={420} h={260}>
        <T s={24} w={700} c={C.dim}>{mono('Cell(0)', C.teal)}</T>
        <CellBox x={40} y={70} v="0" />
      </In>
      {S.on('self') ? (
        <Svg>
          <path d={`M${180 + 147},${770 + 40} C${180 + 260},${770 - 30} ${180 + 260},${770 + 160} ${180 + 120},${770 + 100}`} fill="none" stroke={C.teal} strokeWidth={5} strokeDasharray="600" strokeDashoffset={600 * (1 - S.ease('self', 22, 10))} />
          <polygon points="0,0 -16,-8 -16,8" fill={C.teal} transform={`translate(${180 + 116},${770 + 102}) rotate(160)`} opacity={S.lin('self', 6, 28)} />
        </Svg>
      ) : null}
      {/* a cell linked in front of n */}
      <In at="front" x={580} y={700} w={480} h={260}>
        <T s={24} w={700} c={C.dim}>{mono('Cell(i, n)', C.teal)}</T>
        <CellBox x={0} y={70} v="i" lit />
        <CellBox x={280} y={70} v="…" />
        <div style={{position: 'absolute', left: 300, top: 160, fontFamily: MONO, fontSize: 26, color: C.dim}}>n points here</div>
      </In>
      {S.on('front') ? <Svg><Arrow x1={580 + 140} y1={810} x2={580 + 276} y2={810} at="front" d={12} color={C.teal} w={5} /></Svg> : null}
      {/* friend: one bridge from List into Cell */}
      <In at="bridge" x={1100} y={720} w={300} h={110}>
        <div style={{height: '100%', borderRadius: 16, border: `3px solid ${C.green}`, background: rgba(C.green, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 34, fontWeight: 700}}>List</div>
      </In>
      {S.on('bridge') ? (
        <Svg>
          <g opacity={bp}>
            <rect x={1222} y={720 - 170 * bp} width={56} height={170 * bp} fill={rgba(C.green, 0.25)} stroke={C.green} strokeWidth={3} />
            {Array.from({length: 7}, (_, i) => (i + 1) * 24 < 170 * bp ? <line key={i} x1={1222} x2={1278} y1={720 - (i + 1) * 24} y2={720 - (i + 1) * 24} stroke={C.green} strokeWidth={3} /> : null)}
          </g>
        </Svg>
      ) : null}
      <In at="bridge" d={20} x={1300} y={600} w={420}><T s={24} w={700} c={C.green}>{mono('friend class List;', C.green)}</T></In>
      <In at="bridge" d={34} x={1480} y={720} w={240} h={110}>
        <div style={{height: '100%', borderRadius: 16, border: `3px solid ${rgba(C.slate, 0.6)}`, background: '#0c1226', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.dim}}>main <span style={{color: C.red, fontFamily: FONT, fontSize: 40}}>✗</span></div>
      </In>
      <In at="bridge" d={40} x={1480} y={850}><Illus x={0} y={0} /></In>
      <In at="bridge" d={40} x={1480} y={890} w={300}><T s={22} w={600} c={C.dim}>no way in</T></In>
    </>
  );
};

// ---------------------------------------------------------------- the list ring, with a cell lifted out (pop)
/** Same look as ListRing, but one cell is lifted outward and the arrow from rear bypasses it (pop). */
const LiftRing: React.FC<{cx: number; cy: number; r?: number; vals: (number | string | null)[]; lift: number; p: number; s?: number}> = ({cx, cy, r = 190, vals, lift, p, s = 92}) => {
  const n = vals.length;
  const P = vals.map((_, i) => ringPos(i, n, cx, cy, r));
  const L = P[lift];
  const dx = L.x - cx, dy = L.y - cy, dl = Math.hypot(dx, dy) || 1;
  const lx = L.x + (dx / dl) * 120 * p, ly = L.y + (dy / dl) * 120 * p;
  const a = P[lift - 1], b = P[(lift + 1) % n];
  const box = (x: number, y: number, v: React.ReactNode, rear: boolean, extra: React.CSSProperties = {}) => (
    <div style={{position: 'absolute', left: x - s / 2, top: y - s / 2, width: s, height: s, borderRadius: 16, boxSizing: 'border-box', border: `3px solid ${rear ? C.violet : rgba(C.slate, 0.9)}`, background: rear ? `${shade()}, #0c1226` : '#101833', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: s * 0.42, fontWeight: 700, color: DATA, ...extra}}>{v}</div>
  );
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080}}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <defs><marker id="lrh" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill={C.teal} /></marker>
          <marker id="lrg" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill={C.gold} /></marker></defs>
        {P.map((q0, i) => {
          if (i === lift - 1 || i === lift) return null;
          const q = P[(i + 1) % n];
          const ddx = q.x - q0.x, ddy = q.y - q0.y, LL = Math.hypot(ddx, ddy), k = (s * 0.62) / LL;
          return <line key={i} x1={q0.x + ddx * k} y1={q0.y + ddy * k} x2={q.x - ddx * k} y2={q.y - ddy * k} stroke={C.teal} strokeWidth={5} markerEnd="url(#lrh)" />;
        })}
        <path d={`M${a.x + s * 0.3},${a.y + s * 0.55} Q${cx + 70},${cy} ${b.x + s * 0.3},${b.y - s * 0.6}`} fill="none" stroke={C.gold} strokeWidth={6} strokeDasharray="900" strokeDashoffset={900 * (1 - Math.min(1, p * 1.4))} markerEnd={p > 0.6 ? 'url(#lrg)' : undefined} />
      </svg>
      {P.map((q, i) => (i === lift ? null : <React.Fragment key={i}>{box(q.x, q.y, i === 0 ? '' : vals[i], i === 0)}</React.Fragment>))}
      {box(lx, ly, vals[lift], false, {border: `3px solid ${C.gold}`, background: rgba(C.gold, 0.2), opacity: 1 - 0.7 * p})}
      <div style={{position: 'absolute', left: P[0].x - 70, top: P[0].y - s / 2 - 62, width: 140, textAlign: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.violet}}>rear ⚑</div>
    </div>
  );
};
/** Draws a ring state with a short cross-fade from the previous state. */
const RingStates: React.FC<{states: {at: number; vals: (number | string | null)[]; lit?: number}[]; cx: number; cy: number; r?: number}> = ({states, cx, cy, r}) => {
  const S = useS();
  let k = -1;
  states.forEach((st, i) => { if (S.f >= st.at) k = i; });
  if (k < 0) return null;
  const st = states[k];
  const fade = k > 0 ? S.lin(st.at, 8) : S.lin(st.at, 12);
  return <ListRing cx={cx} cy={cy} r={r} vals={st.vals} lit={S.f < st.at + 24 ? st.lit ?? -1 : -1} o={0.35 + 0.65 * fade} />;
};

// ---------------------------------------------------------------- S0904 A circular list
export const S0904: React.FC = () => {
  const S = useS();
  const CX = 1340, CY = 620;
  const put = S.at('put'), pop = S.at('pop');
  const popP = S.ease('pop', 30, 6);
  const afterPop = pop + 46;
  const states = [
    {at: S.at('ring'), vals: [null]},
    {at: S.at('push'), vals: [null, 5], lit: 1},
    {at: put + 24, vals: [null, 5, 7], lit: 0},
    {at: afterPop, vals: [null, 7]},
  ];
  const ops = [
    {at: 'ring', c: mono('List()', C.teal), t: 'one cell, pointing to itself'},
    {at: 'push', c: mono('push(5)', C.teal), t: 'a new cell just after rear: the front'},
    {at: 'put', c: mono('put(7)', C.teal), t: '7 into the rear cell; a fresh empty cell becomes rear'},
    {at: 'pop', c: mono('pop()', C.teal), t: 'reroute around the front cell; return its value'},
  ];
  let cur = 0;
  ops.forEach((o, i) => { if (S.on(o.at)) cur = i; });
  return (
    <>
      <H color={C.gold}>A circular list</H>
      <Illus x={1600} y={150} />
      {ops.map((o, i) => (
        <In key={i} at={o.at} x={100} y={300 + i * 132} w={760} h={112} from="left">
          <div style={{height: '100%', boxSizing: 'border-box', padding: '12px 22px', borderRadius: 14, background: i === cur ? rgba(C.teal, 0.12) : 'transparent', border: `2px solid ${rgba(C.teal, i === cur ? 0.7 : 0.25)}`}}>
            <T s={30} w={700}>{o.c}</T>
            <T s={23} w={600} c={C.dim}>{o.t}</T>
          </div>
        </In>
      ))}
      <In at="ring" d={20} x={100} y={860} w={760}><T s={26} w={700} c={C.violet}>empty exactly when {mono('rear == rear->next', C.text)}</T></In>
      {S.f >= pop && S.f < afterPop ? <LiftRing cx={CX} cy={CY} vals={[null, 5, 7]} lift={1} p={popP} /> : <RingStates states={states} cx={CX} cy={CY} />}
      {/* put: 7 written into the flagged cell first */}
      {S.f >= put && S.f < put + 24 ? (() => { const q = ringPos(0, 2, CX, CY, 190); return <div style={{position: 'absolute', left: q.x - 46, top: q.y - 46, width: 92, height: 92, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 40, fontWeight: 700, color: C.gold, opacity: S.lin(put, 6)}}>7</div>; })() : null}
      <In at="pop" d={24} x={CX + 250} y={CY - 280}><T s={30} w={800} c={C.gold}>returns {mono('5', C.gold)}</T></In>
      <In at="pop" d={Math.max(60, Math.round((S.dur - pop) * 0.55))} x={CX - 300} y={CY + 300} w={640}><T s={26} w={700} c={C.dim} center>on an empty list, {mono('pop()', C.teal)} returns {mono('0', C.gold)}</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S0905 Trace it (pause)
export const S0905: React.FC = () => {
  const S = useS();
  const CX = 1360, CY = 560;
  const a = S.at('ans');
  const build = [a, a + 6, a + 12, a + 18];
  const popAt = [a + 26, a + 40, a + 54, a + 70];
  const vals = ['2', '1', '3', '0'];
  const ringBy: {at: number; vals: (number | string | null)[]; lit?: number}[] = [
    {at: build[0], vals: [null]}, {at: build[1], vals: [null, 1], lit: 1}, {at: build[2], vals: [null, 2, 1], lit: 1}, {at: build[3], vals: [null, 2, 1, 3], lit: 3},
    {at: popAt[0], vals: [null, 1, 3]}, {at: popAt[1], vals: [null, 3]}, {at: popAt[2], vals: [null]},
  ];
  const d0 = S.at('dtor');
  const dtorStates: {at: number; vals: (number | string | null)[]}[] = [
    {at: d0, vals: [null, 2, 1, 3]}, {at: d0 + 16, vals: [null, 1, 3]}, {at: d0 + 28, vals: [null, 3]}, {at: d0 + 40, vals: [null]},
  ];
  const BX = 960, BY = 860;
  return (
    <>
      <H color={C.gold}>Trace it</H>
      <In at="q" x={0} y={0}><Listing x={100} y={290} w={520} s={30} code={`List s;\ns.push(1);\ns.push(2);\ns.put(3);\ns.pop();  s.pop();\ns.pop();  s.pop();`} /></In>
      <In at="q" d={10} x={100} y={680} w={720}><T s={32} w={700}>What do the four pops return?</T></In>
      <Ring x={1720} y={330} />
      {S.on('ans') ? <RingStates states={S.on('dtor') ? dtorStates : ringBy} cx={CX} cy={CY} r={170} /> : null}
      {/* answer boxes */}
      {S.on('q') ? [0, 1, 2, 3].map(i => {
        const got = S.on(popAt[i]);
        const p = S.sp(popAt[i]);
        return (
          <div key={i} style={{position: 'absolute', left: BX + i * 190, top: BY, width: 150, height: 110, borderRadius: 16, boxSizing: 'border-box', border: `3px solid ${got ? (i === 3 ? C.slate : C.gold) : rgba(C.slate, 0.5)}`, background: '#0c1226', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 56, fontWeight: 700, color: i === 3 ? C.dim : C.gold, opacity: S.lin('q', 10, 14)}}>
            {got ? <span style={{transform: `translateY(${(1 - p) * -60}px)`, opacity: Math.min(1, p * 2)}}>{vals[i]}</span> : null}
          </div>
        );
      }) : null}
      <In at="q" d={14} x={BX} y={BY - 44} w={760}><T s={24} w={700} c={C.dim}>pop() returns, in turn</T></In>
      <In at="why" x={100} y={760} w={760}><T s={26} w={700} c={C.teal}>{mono('push', C.teal)} adds at the front · {mono('put', C.amber)} at the back</T></In>
      <In at="dtor" x={100} y={812} w={760}><T s={26} w={700} c={C.dim}>{mono('~List()', C.red)}{': '}{mono('while (!empty()) pop();', C.text)}</T></In>
    </>
  );
};
