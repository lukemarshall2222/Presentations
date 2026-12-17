// Video 2, chapter 2: derived classes and information hiding.
import React from 'react';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, Ring, interpolate, CL} from '../kit';
import {Envelope, Listing, Illus, lerp, clamp01, MSG, CLS, OBJ, CPP, PRIV, PROT, shade} from '../motifs';

const PUBC = C.teal;
const accC = (a: 'pub' | 'prot' | 'priv') => (a === 'pub' ? PUBC : a === 'prot' ? PROT : PRIV);

const Obj: React.FC<{x: number; y: number; w?: number; h?: number; label: React.ReactNode; c?: string; o?: number}> = ({x, y, w = 300, h = 150, label, c = OBJ, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, boxSizing: 'border-box', borderRadius: 34, border: `3px solid ${c}`, background: `linear-gradient(180deg, ${rgba(c, 0.22)}, ${rgba(c, 0.08)})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 32, fontWeight: 800, color: C.text, boxShadow: '0 14px 34px rgba(0,0,0,0.45)'}}>{label}</div>
);

/** A class panel with coloured member rows (access by colour). */
type Mem = {t: string; a: 'pub' | 'prot' | 'priv'; o?: number; note?: React.ReactNode};
const MemBox: React.FC<{x: number; y: number; w: number; name: React.ReactNode; rows: Mem[]; s?: number; c?: string; o?: number}> = ({x, y, w, name, rows, s = 26, c = CLS, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, boxSizing: 'border-box', borderRadius: 16, background: '#101833', border: `2.5px solid ${rgba(c, 0.9)}`, boxShadow: '0 14px 34px rgba(0,0,0,0.45)', overflow: 'hidden'}}>
    <div style={{padding: `${s * 0.3}px ${s * 0.7}px`, background: rgba(c, 0.22), borderBottom: `2px solid ${rgba(c, 0.6)}`, fontFamily: MONO, fontSize: s * 1.0, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>{name}</div>
    <div style={{padding: `${s * 0.4}px ${s * 0.6}px`}}>
      {rows.map((r, i) => (
        <div key={i} style={{display: 'flex', alignItems: 'center', gap: 12, margin: '6px 0', opacity: r.o ?? 1}}>
          <div style={{padding: '3px 12px', borderRadius: 8, background: r.a === 'priv' ? `${shade(1.4)}, ${rgba(PRIV, 0.2)}` : rgba(accC(r.a), 0.18), border: `2px solid ${accC(r.a)}`, fontFamily: MONO, fontSize: s, fontWeight: 700, color: r.a === 'priv' ? C.slate : C.text, whiteSpace: 'nowrap'}}>{r.t}</div>
          {r.note ? <div style={{fontFamily: FONT, fontSize: s * 0.85, fontWeight: 600, color: C.dim, whiteSpace: 'nowrap'}}>{r.note}</div> : null}
        </div>
      ))}
    </div>
  </div>
);
const Legend: React.FC<{x: number; y: number}> = ({x, y}) => (
  <div style={{position: 'absolute', left: x, top: y, display: 'flex', gap: 22, fontFamily: FONT, fontSize: 24, fontWeight: 700}}>
    {(['pub', 'prot', 'priv'] as const).map(a => (
      <div key={a} style={{display: 'flex', alignItems: 'center', gap: 8, color: C.dim}}>
        <div style={{width: 22, height: 22, borderRadius: 5, border: `2px solid ${accC(a)}`, background: rgba(accC(a), 0.3)}} />{a === 'pub' ? 'public' : a === 'prot' ? 'protected' : 'private'}
      </div>
    ))}
  </div>
);

// ---------------------------------------------------------------- S0201 Hiding can break "is-a"
const MSGS = ['push(x)', 'add(x)', 'get()', 'empty()'];
export const S0201: React.FC = () => {
  const S = useS();
  const LX = 170, SX = 1450, OY = 420, EX = 960;
  const env = (i: number, cue: string, to: number, back: boolean) => {
    const t0 = S.at(cue, 30 + i * 28);
    const go = interpolate(S.f, [t0, t0 + 18], [0, 1], CL);
    const ret = back ? interpolate(S.f, [t0 + 24, t0 + 44], [0, 1], CL) : 0;
    if (S.f < t0) return null;
    const x = lerp(EX, to, go) + (EX - to) * ret * 0.75;
    const y = lerp(300 + i * 110, OY + 75, go) + ret * (300 + i * 110 - OY - 75) * 0.75;
    const arrived = go >= 1 && !back;
    return arrived ? null : <Envelope key={cue + i} x={x} y={y} s={0.8} label={MSGS[i]} stamp={back && ret > 0.3 ? 'return to sender' : undefined} rot={back ? -6 * ret : 0} o={back ? 1 : 1 - interpolate(go, [0.85, 1], [0, 1], CL)} />;
  };
  const answered = (cue: string, i: number, x: number, ok: boolean) => {
    const t0 = S.at(cue, 30 + i * 28 + 20);
    if (S.f < t0) return null;
    return <div key={cue + 'a' + i} style={{position: 'absolute', left: x, top: 600 + i * 46, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: ok ? C.green : C.red, opacity: S.lin(t0, 8)}}>{ok ? '✓' : '✗'} {MSGS[i]}</div>;
  };
  const snap = S.ease('snap', 30);
  const linkOn = S.on('stack', 150);
  return (
    <>
      <H color={CPP}>Hiding can break “is-a”</H>
      <In at="list" x={LX} y={OY} w={320} h={150}><Obj x={0} y={0} w={320} label="a List" /></In>
      {S.on('list') ? <div style={{position: 'absolute', left: EX - 140, top: 250, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, opacity: S.lin('list', 10)}}>messages a list answers</div> : null}
      {MSGS.map((_, i) => env(i, 'list', LX + 160, false))}
      {MSGS.map((_, i) => answered('list', i, LX + 40, true))}
      {S.on('stack') ? <In at="stack" x={SX - 160} y={OY} w={320} h={150}><Obj x={0} y={0} w={320} label="a stack" c={C.amber} /></In> : null}
      {S.on('stack') ? <div style={{position: 'absolute', left: SX - 160, top: OY - 56, fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim, width: 420, opacity: S.lin('stack', 10)}}>one end only: hides <span style={{fontFamily: MONO, color: C.text}}>add</span></div> : null}
      {MSGS.map((_, i) => env(i, 'stack', SX, i === 1))}
      {MSGS.map((_, i) => answered('stack', i, SX - 120, i !== 1))}
      {/* the is-a link, then it snaps */}
      {linkOn ? (
        <Svg>
          <g opacity={1 - snap * 0.7}>
            <path d={`M ${LX + 320} ${OY + 40} Q ${(LX + SX) / 2 - 30} ${OY - 120 + snap * 160} ${(LX + SX) / 2 - 20} ${OY - 40 + snap * 220}`} stroke={snap > 0 ? C.red : C.slate} strokeWidth={5} fill="none" />
            <path d={`M ${SX - 160} ${OY + 40} Q ${(LX + SX) / 2 + 30} ${OY - 120 + snap * 160} ${(LX + SX) / 2 + 20} ${OY - 40 + snap * 220}`} stroke={snap > 0 ? C.red : C.slate} strokeWidth={5} fill="none" />
          </g>
          <text x={(LX + SX) / 2} y={OY - 70 + snap * 40} textAnchor="middle" fill={snap > 0 ? C.red : C.slate} fontFamily={FONT} fontSize={30} fontWeight={800}>{snap > 0.3 ? 'no longer “is a”' : 'is a'}</text>
        </Svg>
      ) : null}
      <In at="snap" d={30} x={100} y={900} w={1720}><T s={30} w={700} c={C.dim} center>C++ lets a derived class restrict access; Smalltalk does not.</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S0202 Public and private base classes
const bez = (p0: number[], p1: number[], p2: number[], p3: number[], t: number) => {
  const u = 1 - t;
  return [0, 1].map(k => u * u * u * p0[k] + 3 * u * u * t * p1[k] + 3 * u * t * t * p2[k] + t * t * t * p3[k]);
};
const INH: Mem[] = [{t: 'empty()', a: 'pub'}, {t: 'add(int)', a: 'prot'}, {t: 'push(int)', a: 'prot'}, {t: 'get()', a: 'prot'}];
export const S0202: React.FC = () => {
  const S = useS();
  const LP: number[][] = [[860, 600], [860, 660], [400, 640], [400, 718]];
  const RP: number[][] = [[1060, 600], [1060, 660], [1520, 640], [1520, 718]];
  const BATH = 0.5; // the dye bath sits at the middle of the right pipe
  const arrivedL = INH.filter((_, i) => S.f >= S.at('pipes', 40 + i * 30 + 40)).length;
  const arrivedR = INH.filter((_, i) => S.f >= S.at('pipes', 40 + i * 30 + 40)).length;
  const emptyBack = S.on('empty');
  const bathPos = bez(RP[0], RP[1], RP[2], RP[3], BATH);
  return (
    <>
      <H color={CLS}>Public and private base classes</H>
      <In at="list" x={760} y={240} w={400}>
        <MemBox x={0} y={0} w={400} name="class List" s={24} rows={[{t: 'Cell * rear;', a: 'priv'}, {t: 'List()', a: 'pub'}, {t: 'int empty()', a: 'pub'}, {t: 'void add(int)', a: 'prot'}, {t: 'void push(int)', a: 'prot'}, {t: 'int get()', a: 'prot'}]} />
      </In>
      <In at="list" d={20} x={1240} y={260} w={600}><Legend x={0} y={0} /></In>
      {S.on('pipes') ? (
        <>
          <Svg>
            <path d={`M ${LP[0]} C ${LP[1]} ${LP[2]} ${LP[3]}`} stroke={PUBC} strokeWidth={8} fill="none" opacity={S.lin('pipes', 14)} />
            <path d={`M ${RP[0]} C ${RP[1]} ${RP[2]} ${RP[3]}`} stroke={PRIV} strokeWidth={8} strokeDasharray="14 12" fill="none" opacity={S.lin('pipes', 14)} />
          </Svg>
          <div style={{position: 'absolute', left: 120, top: 640, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: PUBC, opacity: S.lin('pipes', 14)}}>: public List</div>
          <div style={{position: 'absolute', left: 120, top: 680, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, opacity: S.lin('pipes', 14, 10)}}>is a</div>
          <div style={{position: 'absolute', left: 1580, top: 640, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.slate, opacity: S.lin('pipes', 14)}}>: private List</div>
          {/* the dye bath */}
          <div style={{position: 'absolute', left: bathPos[0] - 70, top: bathPos[1] - 34, width: 140, height: 68, borderRadius: '10px 10px 30px 30px', background: `linear-gradient(180deg, ${rgba(PRIV, 0.25)}, ${rgba(PRIV, 0.75)})`, border: `2px solid ${PRIV}`, opacity: S.lin('pipes', 14), display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 4, boxSizing: 'border-box', fontFamily: FONT, fontSize: 22, fontWeight: 800, color: '#0d1328'}}>private</div>
        </>
      ) : null}
      {/* members travelling down both pipes */}
      {INH.map((m, i) => {
        const t0 = S.at('pipes', 40 + i * 30);
        if (S.f < t0) return null;
        const p = interpolate(S.f, [t0, t0 + 40], [0, 1], CL);
        if (p >= 1) return null;
        const [lx, ly] = bez(LP[0], LP[1], LP[2], LP[3], p), [rx, ry] = bez(RP[0], RP[1], RP[2], RP[3], p);
        const dyed = p > BATH;
        const chip = (x: number, y: number, a: Mem['a'], k: string) => (
          <div key={k} style={{position: 'absolute', left: x - 70, top: y - 20, padding: '2px 10px', borderRadius: 8, background: '#101833', border: `2px solid ${accC(a)}`, fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.text, whiteSpace: 'nowrap', zIndex: 4}}>{m.t}</div>
        );
        return <React.Fragment key={i}>{chip(lx, ly, m.a, 'l')}{chip(rx, ry, dyed ? 'priv' : m.a, 'r')}</React.Fragment>;
      })}
      {S.on('pipes') ? (
        <In at="pipes" d={10} x={140} y={720} w={520}>
          <MemBox x={0} y={0} w={520} name="class Queue : public List" s={22} rows={INH.slice(0, arrivedL).map(m => ({...m, note: 'inherited'}))} c={OBJ} />
        </In>
      ) : null}
      {S.on('pipes') ? (
        <In at="pipes" d={10} x={1260} y={720} w={560}>
          <MemBox x={0} y={0} w={560} name="class Stack : private List" s={22} c={C.amber} rows={INH.slice(0, arrivedR).map((m, i) => i === 0 && emptyBack ? {t: 'empty()', a: 'pub' as const, note: <span style={{fontFamily: MONO, color: PUBC}}>using List::empty;</span>} : {...m, a: 'priv' as const, note: 'now private'})} />
        </In>
      ) : null}
      {S.on('pipes', 200) ? <div style={{position: 'absolute', left: 1580, top: 682, fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.dim, opacity: S.lin('pipes', 14, 200), whiteSpace: 'nowrap'}}>shares the code, not is-a</div> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0203 The privacy principle
export const S0203: React.FC = () => {
  const S = useS();
  const sl = S.ease('sleeves', 24);
  const gh = S.ease('ghost', 20);
  const strike = S.ease('ghost', 20, 60);
  const LX = 660, LY = 250;
  return (
    <>
      <H color={CLS}>The privacy principle</H>
      <In at="rear" x={LX} y={LY} w={600}>
        <div style={{boxSizing: 'border-box', width: 600, borderRadius: 16, background: '#101833', border: `2.5px solid ${rgba(CLS, 0.9)}`, overflow: 'hidden'}}>
          <div style={{padding: '8px 18px', background: rgba(CLS, 0.22), fontFamily: MONO, fontSize: 26, fontWeight: 700}}>class List</div>
          <div style={{padding: '14px 18px', background: `${shade(1.5)}, #0c1226`, display: 'flex', alignItems: 'center', gap: 14}}>
            <span style={{fontSize: 30}}>🔒</span>
            <span style={{fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.slate}}>Cell * rear;</span>
            <span style={{fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.dim}}>only List's own functions</span>
          </div>
        </div>
      </In>
      {/* Queue and Stack reach for rear and are stopped */}
      <In at="rear" d={20} x={100} y={560} w={760} h={300}>
        <div style={{boxSizing: 'border-box', height: '100%', borderRadius: 16, background: '#101833', border: `2.5px solid ${OBJ}`, padding: '12px 20px'}}>
          <div style={{fontFamily: MONO, fontSize: 26, fontWeight: 700}}>class Queue : public List</div>
          {S.on('sleeves') ? (
            <div style={{marginTop: 18, opacity: sl}}>
              {[['int get()', 'return List::get();'], ['void put(int x)', 'add(x);']].map(([outer, inner], i) => (
                <div key={i} style={{display: 'flex', alignItems: 'center', gap: 10, margin: '12px 0', padding: '8px 12px', borderRadius: 26, border: `3px solid ${PUBC}`, background: rgba(PUBC, 0.08), width: 'fit-content'}}>
                  <span style={{fontFamily: MONO, fontSize: 25, fontWeight: 700, color: PUBC}}>{outer} {'{'}</span>
                  <span style={{fontFamily: MONO, fontSize: 25, fontWeight: 700, padding: '2px 10px', borderRadius: 8, border: `2px solid ${PROT}`, background: rgba(PROT, 0.15)}}>{inner}</span>
                  <span style={{fontFamily: MONO, fontSize: 25, fontWeight: 700, color: PUBC}}>{'}'}</span>
                </div>
              ))}
              <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.dim}}>public sleeves around protected calls</div>
            </div>
          ) : null}
        </div>
      </In>
      <In at="rear" d={30} x={1060} y={560} w={760} h={120}>
        <div style={{boxSizing: 'border-box', height: '100%', borderRadius: 16, background: '#101833', border: `2.5px solid ${C.amber}`, padding: '12px 20px', fontFamily: MONO, fontSize: 26, fontWeight: 700}}>class Stack : private List</div>
      </In>
      <Svg>
        {S.on('rear', 50) ? (
          <g opacity={S.lin('rear', 12, 50)}>
            <line x1={480} y1={560} x2={LX + 40} y2={LY + 120} stroke={C.red} strokeWidth={4} strokeDasharray="10 8" />
            <line x1={1440} y1={560} x2={LX + 560} y2={LY + 120} stroke={C.red} strokeWidth={4} strokeDasharray="10 8" />
            <text x={LX + 30} y={LY + 190} fill={C.red} fontSize={40} fontWeight={800} fontFamily={FONT}>✕</text>
            <text x={LX + 540} y={LY + 190} fill={C.red} fontSize={40} fontWeight={800} fontFamily={FONT}>✕</text>
          </g>
        ) : null}
      </Svg>
      <In at="rear" d={90} x={1060} y={846} w={760}><T s={28} w={700} c={C.text}>The private members of a class are accessible only to its own member functions.</T></In>
      {/* the ghost sleeve */}
      {S.on('ghost') ? (
        <div style={{position: 'absolute', left: 1060, top: 720, opacity: gh}}>
          <div style={{position: 'relative', padding: '8px 14px', borderRadius: 26, border: `3px dashed ${C.red}`, background: rgba(C.red, 0.08), fontFamily: MONO, fontSize: 25, fontWeight: 700, color: rgba(C.red, 0.95), whiteSpace: 'nowrap'}}>
            int rearInfo() {'{'} return rear-&gt;info; {'}'}
            <div style={{position: 'absolute', left: 8, right: 8 - (1 - strike) * 600, top: '50%', height: 4, background: C.red, opacity: strike > 0 ? 1 : 0}} />
          </div>
          <div style={{position: 'relative', marginTop: 10, height: 34}}>
            <Illus x={0} y={0} t="what if" />
          </div>
        </div>
      ) : null}
      <In at="ghost" d={70} x={100} y={930} w={1720}><T s={34} w={800} c={C.red} center>Private means private, from derived classes too.</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S0204 What can a stack do?
const STACK = `class Stack : private List {
public:
    Stack() {}
    int pop() { return get(); }
    void push(int x) { List::push(x); }
    using List::empty;
};`;
const ROWS: {h: string; items: string[]; c: string}[] = [
  {h: 'public', items: ['Queue  added', 'get  added', 'put  added', 'List::empty  inherited'], c: PUBC},
  {h: 'protected', items: ['add  inherited', 'push  inherited', 'List::get  inherited'], c: PROT},
  {h: 'private, for Queue’s functions', items: ['none'], c: PRIV},
  {h: 'private, only List’s functions', items: ['rear  inherited'], c: PRIV},
];
export const S0204: React.FC = () => {
  const S = useS();
  const fade = 1 - S.lin('q', 12);
  const ans = S.on('ans');
  const uses = ['s.empty();', 's.add(4);', 'List *l = &s;'];
  const res: [boolean, string][] = [
    [true, 'accepted'],
    [false, "error: 'add' is a private member of 'List'"],
    [false, "error: cannot cast 'Stack' to its private base class 'List'"],
  ];
  return (
    <>
      <H color={C.amber}>What can a stack do?</H>
      {fade > 0 ? (
        <div style={{opacity: fade}}>
          <In at="table" x={100} y={250} w={880}><T s={26} w={800} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase'}}>every member of a Queue</T></In>
          {ROWS.map((r, i) => (
            <In key={i} at="table" d={20 + i * 24} x={100} y={300 + [0, 120, 240, 330][i]} w={880}>
              <div style={{display: 'flex', gap: 16, alignItems: 'flex-start'}}>
                <div style={{width: 250, flexShrink: 0, fontFamily: FONT, fontSize: 24, fontWeight: 800, color: r.c, paddingTop: 6}}>{r.h}</div>
                <div style={{display: 'flex', flexWrap: 'wrap', gap: 10}}>
                  {r.items.map((it, k) => {
                    const [n, tag] = it.split('  ');
                    return <div key={k} style={{padding: '4px 12px', borderRadius: 8, border: `2px solid ${r.c}`, background: i >= 2 ? `${shade(1.2)}, #0c1226` : rgba(r.c, 0.14), fontFamily: MONO, fontSize: 24, fontWeight: 700, color: n === 'none' ? C.dim : C.text}}>{n}{tag ? <span style={{fontFamily: FONT, fontSize: 20, color: C.dim, marginLeft: 8}}>{tag}</span> : null}</div>;
                  })}
                </div>
              </div>
            </In>
          ))}
          <In at="table" d={130} x={100} y={720} w={880}><T s={26} w={600} c={C.dim}>Constructors are not inherited.</T></In>
          {S.on('stack') ? (
            <In at="stack" x={1010} y={250} w={820}>
              <Listing x={0} y={0} w={820} s={25} code={STACK} hl={[{at: 'stack', a: 6, b: 6, c: C.teal}, {at: S.at('stack', 120), a: 5, b: 5, c: C.gold}]} />
            </In>
          ) : null}
          <In at="stack" d={40} x={1010} y={570} w={820}><T s={26} w={700}>Naming <span style={{fontFamily: MONO}}>empty</span> makes it public again.</T></In>
          <In at="stack" d={120} x={1010} y={620} w={820}><T s={26} w={700} c={C.dim}>Naming can't raise access: <span style={{fontFamily: MONO, color: C.text}}>push</span> stays protected, so Stack declares its own.</T></In>
        </div>
      ) : null}
      {S.on('q') ? (
        <In at="q" d={6} x={260} y={290} w={1400} from="fade">
          <div style={{boxSizing: 'border-box', borderRadius: 18, border: `2.5px solid ${rgba(C.amber, 0.7)}`, background: rgba(C.amber, 0.08), padding: '22px 32px'}}>
            <T s={24} w={800} c={C.amber} style={{letterSpacing: 2, textTransform: 'uppercase'}}>Try it</T>
            <T s={32} w={700} style={{marginTop: 6}}>With <span style={{fontFamily: MONO}}>Stack s;</span> and <span style={{fontFamily: MONO}}>class Stack : private List</span>, which does the compiler accept from outside code?</T>
            <div style={{display: 'flex', gap: 30, marginTop: 18}}>
              {uses.map((u, i) => <div key={i} style={{padding: '8px 18px', borderRadius: 10, background: '#0d1328', border: `2px solid ${rgba(C.slate, 0.5)}`, fontFamily: MONO, fontSize: 30, fontWeight: 700}}>{u}</div>)}
            </div>
          </div>
        </In>
      ) : null}
      {S.on('q') && !ans ? <Ring x={960} y={720} /> : null}
      {ans ? (
        <In at="ans" x={260} y={620} w={1400} h={300} from="fade">
          <div style={{boxSizing: 'border-box', height: '100%', borderRadius: 16, background: '#070b16', border: `2px solid ${rgba(C.slate, 0.4)}`, padding: '18px 26px', fontFamily: MONO}}>
            <div style={{fontSize: 22, color: C.dim}}>$ c++ stack.cpp</div>
            {res.map(([ok, msg], i) => S.f >= S.at('ans', 20 + i * 26) ? (
              <div key={i} style={{marginTop: 14, fontSize: 25, fontWeight: 700, color: ok ? C.green : C.red, opacity: S.lin(S.at('ans', 20 + i * 26), 8), whiteSpace: 'nowrap'}}>
                <span style={{color: C.text}}>{uses[i]}</span>  {ok ? '✓ ' : '✗ '}{msg}
              </div>
            ) : null)}
          </div>
        </In>
      ) : null}
    </>
  );
};
