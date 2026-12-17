// Video 1, chapters 0 to 2: cold open; shapes and diagrams; objects, classes, messages.
import React from 'react';
import {Easing} from 'remotion';
import {brightness} from '@remotion/effects/brightness';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, Arrow, interpolate, CL} from '../kit';
import {Envelope, ClassBox, Diagram, ShapeEl, SCT, layout, Listing, Quote, Illus, Fx, lerp, clamp01, MSG, CLS, OBJ, CPP, ST} from '../motifs';

type SS = ReturnType<typeof useS>;
/** A frame a fraction f of the way from cue a to cue b (or to the scene's end). */
const F = (S: SS, a: string, b: string | null, f: number) => { const A = S.at(a); const B = b ? S.at(b) : S.dur - 15; return Math.round(A + (B - A) * f); };
const ez = (S: SS, fr: number, d = 20) => interpolate(S.f, [fr, fr + d], [0, 1], {...CL, easing: Easing.bezier(0.2, 0.7, 0.2, 1)});
const Lab: React.FC<{x: number; y: number; c?: string; s?: number; w?: number; center?: boolean; o?: number; children?: React.ReactNode}> = ({x, y, c = C.dim, s = 24, w, center, o = 1, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: center ? 'center' : undefined, fontFamily: FONT, fontSize: s, fontWeight: 700, color: c, opacity: o, whiteSpace: 'nowrap'}}>{children}</div>
);
/** A generic object: a rounded square with a message slot. */
const Obj: React.FC<{x: number; y: number; w?: number; h?: number; label?: React.ReactNode; c?: string; o?: number; round?: number; slot?: boolean; glow?: number; children?: React.ReactNode}> = ({x, y, w = 200, h = 150, label, c = OBJ, o = 1, round = 26, slot = true, glow = 0, children}) => (
  <div style={{position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, opacity: o, boxSizing: 'border-box', borderRadius: round, border: `3px solid ${c}`, background: `linear-gradient(180deg, ${rgba(c, 0.26)}, ${rgba(c, 0.1)})`, boxShadow: glow ? `0 0 ${30 * glow}px ${rgba(c, 0.7 * glow)}` : undefined, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.text}}>
    {slot ? <div style={{position: 'absolute', top: 12, left: w / 2 - 28, width: 56, height: 8, borderRadius: 4, background: rgba('#000000', 0.5), border: `1.5px solid ${rgba(c, 0.8)}`}} /> : null}
    {label}{children}
  </div>
);

// ---------------------------------------------------------------- S0001 An airport, simulated
const QS = ['queue build-up?', 'time in line?', 'one more agent?'];
const Figure: React.FC<{x: number; y: number; c: string; morph: number}> = ({x, y, c, morph}) => {
  const r = lerp(50, 22, morph);
  return (
    <div style={{position: 'absolute', left: x - 30, top: y - 30, width: 60, height: 60, borderRadius: `${r}%`, background: c, border: `3px solid ${rgba('#ffffff', 0.25)}`}}>
      {morph > 0.5 ? <div style={{position: 'absolute', left: 18, top: 7, width: 24, height: 5, borderRadius: 3, background: rgba('#000000', 0.55), opacity: (morph - 0.5) * 2}} /> : null}
    </div>
  );
};
export const S0001: React.FC = () => {
  const S = useS();
  const tAir = F(S, 'sign', 'active', 15.2 / 38.9);
  const air = ez(S, tAir, 24);
  const qAt = [22.3, 26.0, 28.5].map(t => F(S, 'sign', 'active', t / 38.9));
  const act = S.ease('active', 16), swp = S.ease('swap', 16), even = S.ease('even', 40);
  // 0 = dim, 1 = bright. Before 1963: everyone neutral (0.6).
  const agentLit = S.on('swap') ? 1 - swp : S.on('active') ? lerp(0.6, 1, act) : 0.6;
  const passLit = S.on('swap') ? swp : S.on('active') ? lerp(0.6, 0, act) : 0.6;
  // bright teal minus a constant: the brightness effect adds the constant back
  const DROP = 110;
  const tone = (lit: number) => {
    const d = DROP * (1 - lit);
    return `rgb(${Math.round(130 - d)},${Math.round(230 - d)},${Math.round(215 - d)})`;
  };
  const QX0 = 240; // passenger line, right end
  const nPass = Math.min(7, Math.floor(interpolate(S.f, [tAir, tAir + 240], [0, 7], CL)));
  const passY = 760;
  // after the swap the agents are the dim group; brightness lifts them to the passengers' level
  const lift = S.on('even') ? (DROP / 255) * even : 0;
  const roleLab = (bright: boolean) => (bright ? 'active' : 'passive');
  return (
    <>
      {air < 1 ? (
        <div style={{opacity: 1 - air}}>
          <Quote x={160} y={300} w={1600} who="Nygaard and Dahl" year="1981" s={40}>Our main reference frame was a set of examples of systems in the world around us: job shops, airports, epidemics, harbors, etc.</Quote>
        </div>
      ) : null}
      {air > 0 ? (
        <div style={{opacity: air}}>
          {/* overhead sign */}
          <div style={{position: 'absolute', left: 160, top: 160 + (1 - air) * -80, width: 1600, height: 150, background: '#111111', borderRadius: 10, border: '4px solid #2b2b2b', boxShadow: '0 16px 40px rgba(0,0,0,0.5)', display: 'flex'}}>
            {QS.map((q, i) => {
              const p = ez(S, qAt[i], 12);
              return (
                <div key={i} style={{flex: 1, borderLeft: i ? '3px solid #2b2b2b' : undefined, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16}}>
                  <div style={{width: 48, height: 48, borderRadius: 8, background: '#ffcc00', color: '#111', fontFamily: FONT, fontWeight: 900, fontSize: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: p}}>{i + 1}</div>
                  <div style={{fontFamily: FONT, fontSize: 38, fontWeight: 800, color: '#ffcc00', opacity: p, transform: `translateY(${(1 - p) * 14}px)`}}>{q}</div>
                </div>
              );
            })}
          </div>
          {/* ticket desks */}
          {[0, 1].map(i => (
            <div key={i} style={{position: 'absolute', left: 1360, top: 560 + i * 200, width: 300, height: 70, borderRadius: 8, background: '#3a3f55', border: '3px solid #5b6488'}} />
          ))}
          <Lab x={1360} y={940} c={C.dim}>ticket agents</Lab>
          <Lab x={200} y={850} c={C.dim}>passengers in line</Lab>
          {/* passengers (no effect layer) */}
          {Array.from({length: nPass}, (_, i) => (
            <Figure key={i} x={1220 - i * 120} y={passY - 40 + (i % 2) * 0} c={tone(passLit)} morph={even} />
          ))}
          {/* agents, through the brightness effect from {even} */}
          <Fx x={1400} y={420} w={260} h={460} effects={S.on('even') ? [brightness({amount: lift})] : []}>
            {[0, 1].map(i => <Figure key={i} x={130} y={110 + i * 200} c={tone(agentLit)} morph={even} />)}
          </Fx>
          {S.on('active') ? (
            <>
              <Lab x={1690} y={600} s={26} c={agentLit > 0.5 ? C.teal : C.dim} o={1 - even}>{roleLab(agentLit > 0.5)}</Lab>
              <Lab x={500} y={640} s={26} c={passLit > 0.5 ? C.teal : C.dim} o={1 - even}>{roleLab(passLit > 0.5)}</Lab>
              <In at="active" x={160} y={340} w={1000}><T s={30} w={700} c={C.dim}>Simula, 1963: active and passive components</T></In>
            </>
          ) : null}
          {S.on('even') ? <In at="even" d={20} x={160} y={980} w={1600}><T s={32} w={800} c={C.teal} center>No more active and passive: every one of them is an object</T></In> : null}
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0002 Two views of an object
const OBJS = [{x: 420, t: 'passenger'}, {x: 960, t: 'ticket agent'}, {x: 1500, t: 'queue'}];
const TRIPS = [
  {from: 0, to: 2, m: 'join'}, {from: 1, to: 2, m: 'next'}, {from: 2, to: 1, m: 'passenger'}, {from: 1, to: 0, m: 'checkIn'}, {from: 0, to: 1, m: 'ticket'},
];
export const S0002: React.FC = () => {
  const S = useS();
  const inside = S.ease('inside', 30);
  const T0 = S.at('outside', 20), per = Math.max(60, Math.round((S.at('inside') - T0) / TRIPS.length));
  const tripP = (k: number) => interpolate(S.f, [T0 + k * per, T0 + k * per + per * 0.8], [0, 1], CL);
  const landed = TRIPS.filter((_, k) => tripP(k) >= 1).length;
  const OY = 520;
  // inside view
  const cover = S.ease('inside', 36, 26);
  const msgP = S.ease('msg', 40);
  const lineLit = S.on('msg', 40);
  const cellNew = S.on('msg', 60);
  const outP = S.ease('msg', 40, 80), repP = S.ease('msg', 40, 110);
  return (
    <>
      <H color={OBJ}>Two views of an object</H>
      {/* outside */}
      <div style={{opacity: 1 - inside}}>
        {OBJS.map((o, i) => <Obj key={i} x={o.x} y={OY} w={250} h={170} label={o.t} />)}
        {TRIPS.map((t, k) => {
          const p = tripP(k);
          if (p <= 0 || p >= 1) return null;
          const a = OBJS[t.from], b = OBJS[t.to];
          const x = lerp(a.x, b.x, p), y = OY - 130 - Math.sin(Math.PI * p) * 50;
          return <Envelope key={k} x={x} y={y} label={t.m} s={0.85} />;
        })}
        <In at="outside" d={10} x={1640} y={250}><Illus x={0} y={0} /></In>
        {S.on('log') ? (
          <In at="log" x={160} y={690} w={1600}>
            <T s={22} w={800} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase', marginBottom: 10}}>the computation: messages sent and received</T>
            <div style={{display: 'flex', gap: 14, minHeight: 60}}>
              {TRIPS.slice(0, landed).map((t, k) => (
                <div key={k} style={{fontFamily: MONO, fontSize: 24, fontWeight: 700, color: '#2a2418', background: '#f6eedb', border: `2px solid ${MSG}`, borderRadius: 8, padding: '8px 14px'}}>{OBJS[t.from].t} → {OBJS[t.to].t}: {t.m}</div>
              ))}
            </div>
          </In>
        ) : null}
      </div>
      {/* inside: a cutaway */}
      {inside > 0 ? (
        <div style={{opacity: inside}}>
          <div style={{position: 'absolute', left: 560, top: 290, width: 800, height: 520, borderRadius: 30, border: `4px solid ${OBJ}`, background: '#0c1226', overflow: 'hidden'}}>
            <Lab x={30} y={22} c={OBJ} s={26}>ticket agent · inside</Lab>
            {/* code */}
            <div style={{position: 'absolute', left: 30, top: 80, width: 430}}>
              <Lab x={0} y={0} c={C.dim} s={22}>CODE</Lab>
              {['on checkIn:', '  look at the ticket', '  served := served + 1', '  send next to the queue', '  return ok'].map((l, i) => (
                <div key={i} style={{position: 'absolute', top: 40 + i * 44, left: 0, fontFamily: MONO, fontSize: 25, color: C.text, padding: '2px 10px', borderRadius: 6, background: lineLit && i === 2 ? rgba(C.gold, 0.25) : undefined}}>{l}</div>
              ))}
            </div>
            {/* memory */}
            <div style={{position: 'absolute', left: 500, top: 80, width: 270}}>
              <Lab x={0} y={0} c={C.dim} s={22}>MEMORY</Lab>
              {[['desk', '2'], ['served', cellNew ? '42' : '41'], ['open', 'yes']].map(([k, v], i) => (
                <div key={i} style={{position: 'absolute', top: 44 + i * 74, left: 0, width: 250, height: 60, borderRadius: 10, border: `2px solid ${rgba(C.slate, 0.7)}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 14px', boxSizing: 'border-box', fontFamily: MONO, fontSize: 24, color: C.dim, background: cellNew && i === 1 ? rgba(C.gold, 0.2) : undefined}}>
                  {k}<span style={{color: C.gold, fontWeight: 700}}>{v}</span>
                </div>
              ))}
            </div>
            <Illus x={560} y={460} />
          </div>
          {/* the front half sliding away */}
          <div style={{position: 'absolute', left: 560, top: 290 - cover * 560, width: 800, height: 520, borderRadius: 30, border: `4px solid ${OBJ}`, background: `linear-gradient(180deg, ${rgba(OBJ, 0.3)}, ${rgba(OBJ, 0.12)}), #0e1a2e`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 40, fontWeight: 800, color: C.text, opacity: 1 - cover}}>ticket agent</div>
          {S.on('msg') && msgP < 1 ? <Envelope x={lerp(160, 500, msgP)} y={420} label="checkIn" s={0.9} /> : null}
          {outP > 0 && outP < 1 ? <Envelope x={lerp(1420, 1760, outP)} y={420} label="next" s={0.9} /> : null}
          {repP > 0 ? <Envelope x={lerp(500, 200, repP)} y={720} label="↩ ok" s={0.9} o={1 - 0.3 * repP} /> : null}
          {S.on('msg') ? <In at="msg" d={20} x={160} y={880} w={1600}><T s={30} w={700} c={C.dim} center>A message is like a procedure call: the receiver runs code, may change its memory, send messages, and return a value</T></In> : null}
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0101 A diagram built out of shapes
const PART_LAB = ['ellipse', 'text "source"', 'line', 'box', 'text "compiler"', 'line', 'ellipse', 'text "target"'];
export const S0101: React.FC = () => {
  const S = useS();
  const P = layout(SCT, 560, 380, 0, 1.2);
  const ex = S.ease('parts', 36);
  const same = S.ease('same', 24), all = S.ease('all', 24);
  const grid = (i: number) => ({x: 250 + (i % 4) * 470, y: 340 + Math.floor(i / 4) * 220});
  const pos = (i: number) => {
    const g = grid(i);
    return {x: lerp(P[i].x, g.x, ex), y: lerp(P[i].y, g.y, ex)};
  };
  const drawAt = [0, 5.8, 7.8, 8.8, 8.8, 10.4, 10.9, 10.9].map(t => F(S, 'diagram', 'parts', t / 14.8));
  const gridO = S.on('all') ? lerp(0.25, 1, all) : S.on('same') ? 1 - 0.75 * same : 1;
  // the three ellipses
  const ELL = [{w: 120, h: 70}, {w: 220, h: 110}, {w: 160, h: 140}];
  const norm = S.ease('same', 40, 60);
  return (
    <>
      <H color={OBJ}>A diagram built out of shapes</H>
      <div style={{opacity: gridO}}>
        {SCT.map((sp, i) => {
          const p = pos(i);
          return (
            <React.Fragment key={i}>
              <ShapeEl x={p.x} y={p.y} sp={sp} s={1.2} draw={ez(S, drawAt[i], 18)} />
              {ex > 0.6 ? <Lab x={p.x - 160} w={320} center y={p.y + 52} c={sp.k === 'text' ? C.amber : C.teal} s={24} o={(ex - 0.6) / 0.4}>{PART_LAB[i]}</Lab> : null}
              {S.on('all') && sp.k !== 'line' || (S.on('all') && sp.k === 'line') ? (() => {
                const w = (sp.k === 'text' ? (sp.t || '').length * 17 + 10 : sp.k === 'line' ? 84 : sp.k === 'box' ? 228 : 204);
                const h = sp.k === 'line' ? 24 : sp.k === 'text' ? 44 : sp.k === 'box' ? 74 : 70;
                const sh = sp.k === 'text' ? -6 : 0;
                return (
                  <div style={{position: 'absolute', left: p.x - w / 2 - 6, top: p.y - h / 2 - 6 + sh, width: w + 12, height: h + 12, border: `2px dashed ${C.blue}`, opacity: all, transform: `scale(${1.15 - 0.15 * all})`}}>
                    {[[0, 0], [1, 0], [0, 1], [1, 1]].map(([a, b], k) => <div key={k} style={{position: 'absolute', left: a ? w + 6 : -5, top: b ? h + 6 : -5, width: 10, height: 10, background: C.blue}} />)}
                    <div style={{position: 'absolute', left: 0, right: 0, top: -30, textAlign: 'center', fontFamily: MONO, fontSize: 22, color: C.blue}}>width</div>
                    <div style={{position: 'absolute', left: w + 20, top: h / 2 - 8, fontFamily: MONO, fontSize: 22, color: C.blue}}>height</div>
                  </div>
                );
              })() : null}
            </React.Fragment>
          );
        })}
      </div>
      {/* same geometry: three ellipses scaled to one unit outline */}
      {S.on('same') ? (
        <div style={{opacity: 1 - all}}>
          {ELL.map((e, i) => {
            const x = lerp(520 + i * 360, 1360, norm), y = 820;
            const sx = lerp(1, 160 / e.w, norm), sy = lerp(1, 100 / e.h, norm);
            return (
              <svg key={i} style={{position: 'absolute', left: x - 140, top: y - 90, overflow: 'visible', opacity: S.sp('same', i * 8)}} width={280} height={180}>
                <ellipse cx={140} cy={90} rx={(e.w / 2) * sx} ry={(e.h / 2) * sy} fill="none" stroke={[C.teal, C.gold, C.violet][i]} strokeWidth={4} />
              </svg>
            );
          })}
          <In at="same" d={60} x={160} y={940}><T s={32} w={800} c={C.text}>ellipses: <span style={{color: C.gold}}>same geometry</span>, any width and height</T></In>
        </div>
      ) : null}
      {S.on('all') ? <In at="all" d={20} x={160} y={900} w={1600}><T s={34} w={800} c={C.blue} center>every shape has a width and a height</T></In> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0102 Each shape draws itself
const Heading: React.FC<{x: number; y: number; deg: number}> = ({x, y, deg}) => (
  <div style={{position: 'absolute', left: x - 110, top: y - 110, width: 220, height: 220}}>
    <svg width={220} height={220} style={{position: 'absolute'}}>
      <circle cx={110} cy={110} r={104} fill="#0b0f18" stroke="#3a4260" strokeWidth={6} />
      <g transform={`rotate(${deg} 110 110)`}>
        {Array.from({length: 36}, (_, i) => (
          <line key={i} x1={110} y1={14} x2={110} y2={i % 3 ? 24 : 32} stroke="#cfd6ea" strokeWidth={i % 3 ? 2 : 3} transform={`rotate(${i * 10} 110 110)`} />
        ))}
        {['N', 'E', 'S', 'W'].map((t, i) => <text key={t} x={110} y={52} textAnchor="middle" fill="#cfd6ea" fontFamily={FONT} fontWeight={800} fontSize={22} transform={`rotate(${i * 90} 110 110)`}>{t}</text>)}
      </g>
      <path d="M110,70 L124,130 L110,122 L96,130 Z" fill={C.amber} />
    </svg>
    <div style={{position: 'absolute', top: 228, left: 0, right: 0, textAlign: 'center', fontFamily: MONO, fontSize: 24, color: C.amber}}>{Math.round(((-deg % 360) + 360) % 360)}°</div>
  </div>
);
const HANDS = ['ruled with a straight-edge', 'swept with a compass', 'typed', 'pulled taut'];
export const S0102: React.FC = () => {
  const S = useS();
  const tUp = F(S, 'heading', 'draw', 5.6 / 10.8), tSl = F(S, 'heading', 'draw', 7.2 / 10.8);
  const a1 = ez(S, tUp, 22), a2 = ez(S, tSl, 22);
  const deg = lerp(lerp(0, -90, a1), -25, a2);
  const redraw = S.on('draw');
  const n = SCT.length;
  const per = Math.max(14, Math.round((S.at('hands') - S.at('draw')) / n));
  const dI = (i: number) => (redraw ? ez(S, S.at('draw', 10) + i * per, per) : 1);
  const X = 720, Y = deg < -45 ? lerp(560, 330, clamp01((-deg - 45) / 45)) : 560;
  const P = layout(SCT, X, Y, deg, 1.1);
  const kindOf = (i: number) => (SCT[i].k === 'box' ? 0 : SCT[i].k === 'ellipse' ? 1 : SCT[i].k === 'text' ? 2 : 3);
  const cur = redraw ? Math.min(n - 1, Math.floor((S.f - S.at('draw', 10)) / per)) : -1;
  return (
    <>
      <H color={OBJ}>Each shape draws itself</H>
      <Heading x={1640} y={380} deg={-deg} />
      <Diagram x={X} y={Y} deg={deg} s={1.1} draw={dI} color={i => (redraw && i === cur ? C.gold : C.text)} />
      {redraw && cur >= 0 && cur < n && S.f < S.at('hands') ? (
        <Envelope x={P[cur].x} y={P[cur].y - 110} label="draw" s={0.75} />
      ) : null}
      {redraw && cur >= 0 && cur < n ? (
        <Lab x={P[cur].x - 200} w={400} center y={P[cur].y + 60} c={C.gold} s={24}>{HANDS[kindOf(cur)]}</Lab>
      ) : null}
      {S.on('draw') ? <In at="draw" x={160} y={790} w={1100}><T s={30} w={700} c={C.dim}>The diagram sends <span style={{color: MSG, fontFamily: MONO}}>draw</span> to each shape on its list.</T></In> : null}
      {S.on('hands') ? (
        <>
          {['known only to boxes', 'only to ellipses', 'only to text', 'only to lines'].map((t, i) => (
            <In key={i} at="hands" d={i * 8} x={160 + i * 400} y={880} w={380}>
              <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: [C.teal, C.violet, C.amber, C.blue][i], border: `2px solid ${rgba([C.teal, C.violet, C.amber, C.blue][i], 0.6)}`, borderRadius: 999, padding: '6px 16px', display: 'inline-block'}}>✎ {t}</div>
            </In>
          ))}
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0201 Six words
const WORDS = [
  {k: 't1', w: 'object', d: 'A collection of data and operations.', c: C.blue},
  {k: 't2', w: 'class', d: 'A description of a set of objects.', c: C.blue},
  {k: 't3', w: 'subclass', d: 'A subset of a class, with additional properties.', c: C.blue},
  {k: 't4', w: 'instance', d: 'A technical term for an object of a class.', c: C.blue},
  {k: 't5', w: 'method', d: 'A procedure body implementing an operation.', c: C.gold},
  {k: 't6', w: 'message', d: 'A procedure call; a request to execute a method.', c: C.gold},
];
export const S0201: React.FC = () => {
  const S = useS();
  const BX = 160, BY = 260, BH = 690;
  return (
    <>
      <H color={CLS}>Six words</H>
      {/* the book's fore-edge */}
      <In at="tabs" x={BX} y={BY} w={160} h={BH} from="left">
        <div style={{width: 160, height: BH, borderRadius: '6px 14px 14px 6px', background: 'repeating-linear-gradient(180deg, #e9e2cf 0 3px, #cfc6ae 3px 5px)', boxShadow: '0 16px 40px rgba(0,0,0,0.5)', border: '3px solid #8a7a5a'}} />
      </In>
      {WORDS.map((w, i) => {
        const y = BY + 30 + i * 108;
        const p = S.ease(w.k, 18);
        const tabW = lerp(60, 250, p);
        return (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: BX + 150, top: y, width: tabW, height: 72, borderRadius: '0 14px 14px 0', background: rgba(w.c, 0.85), opacity: S.sp('tabs', 6 + i * 3), display: 'flex', alignItems: 'center', paddingLeft: 20, boxSizing: 'border-box', fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.bg, overflow: 'hidden', whiteSpace: 'nowrap'}}>{p > 0.3 ? w.w : ''}</div>
            {S.on(w.k) ? (
              <In at={w.k} d={10} x={BX + 440} y={y + 12} w={1100} from="left"><T s={34} w={600}>{w.d}</T></In>
            ) : null}
          </React.Fragment>
        );
      })}
      {S.on('origin') ? (
        <In at="origin" x={BX + 440} y={BY + BH + 10} w={1300}>
          <div style={{display: 'flex', gap: 30, fontFamily: FONT, fontSize: 26, fontWeight: 700}}>
            <span><span style={{display: 'inline-block', width: 22, height: 22, borderRadius: 4, background: C.blue, marginRight: 10, verticalAlign: -3}} />from Simula</span>
            <span><span style={{display: 'inline-block', width: 22, height: 22, borderRadius: 4, background: C.gold, marginRight: 10, verticalAlign: -3}} />from Smalltalk, to set it apart from procedural programming</span>
          </div>
        </In>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0202 Classes and subclasses
type R = {x: number; y: number; w: number; h: number};
const REG: Record<string, R> = {
  Shape: {x: 160, y: 270, w: 1000, h: 690},
  Box: {x: 200, y: 330, w: 440, h: 290},
  Ellipse: {x: 680, y: 330, w: 440, h: 290},
  Circle: {x: 900, y: 420, w: 190, h: 170},
  Line: {x: 200, y: 640, w: 440, h: 290},
  Text: {x: 680, y: 640, w: 440, h: 290},
};
const NODE: Record<string, R> = {
  Shape: {x: 1260, y: 280, w: 200, h: 70},
  Box: {x: 860, y: 520, w: 170, h: 64},
  Ellipse: {x: 1110, y: 520, w: 170, h: 64},
  Circle: {x: 1110, y: 740, w: 170, h: 64},
  Line: {x: 1360, y: 520, w: 170, h: 64},
  Text: {x: 1610, y: 520, w: 170, h: 64},
};
const ICONS: {k: string; sp: any; x: number; y: number}[] = [
  {k: 'Box', sp: {k: 'box', w: 120, h: 50}, x: 330, y: 480}, {k: 'Box', sp: {k: 'box', w: 90, h: 70}, x: 520, y: 540},
  {k: 'Ellipse', sp: {k: 'ellipse', w: 130, h: 60}, x: 780, y: 470}, {k: 'Circle', sp: {k: 'ellipse', w: 80, h: 80}, x: 995, y: 515},
  {k: 'Line', sp: {k: 'line', w: 120}, x: 330, y: 780}, {k: 'Line', sp: {k: 'line', w: 90}, x: 520, y: 840},
  {k: 'Text', sp: {k: 'text', t: 'source'}, x: 800, y: 760}, {k: 'Text', sp: {k: 'text', t: 'target'}, x: 990, y: 860},
];
export const S0202: React.FC = () => {
  const S = useS();
  const sort = S.ease('sets', 40, 40);
  const tree = S.ease('tree', 40);
  const multi = S.ease('multi', 24);
  const mix = (a: R, b: R, t: number): R => ({x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t), w: lerp(a.w, b.w, t), h: lerp(a.h, b.h, t)});
  const order = ['Shape', 'Box', 'Ellipse', 'Line', 'Text', 'Circle'];
  const edges: [string, string][] = [['Shape', 'Box'], ['Shape', 'Ellipse'], ['Shape', 'Line'], ['Shape', 'Text'], ['Ellipse', 'Circle']];
  const bot = (r: R) => ({x: r.x + r.w / 2, y: r.y + r.h});
  const top = (r: R) => ({x: r.x + r.w / 2, y: r.y});
  return (
    <>
      <H color={CLS}>Classes and subclasses</H>
      {order.map((k, i) => {
        const r = mix(REG[k], NODE[k], tree);
        const isNode = tree > 0.85;
        return (
          <div key={k} style={{position: 'absolute', left: r.x, top: r.y, width: r.w, height: r.h, boxSizing: 'border-box', borderRadius: lerp(28, 14, tree), border: `3px solid ${rgba(CLS, 0.8)}`, background: rgba(CLS, lerp(0.05, 0.22, tree)), opacity: S.sp('sets', 30 + i * 4)}}>
            <div style={{position: 'absolute', left: isNode ? 0 : 16, right: isNode ? 0 : undefined, top: isNode ? r.h / 2 - 18 : 8, textAlign: isNode ? 'center' : undefined, fontFamily: FONT, fontSize: 28, fontWeight: 800, color: C.text}}>{k}</div>
          </div>
        );
      })}
      {/* scattered icons sort into the sets, then fade as the tree forms */}
      {ICONS.map((ic, i) => {
        const sx = 200 + ((i * 211) % 900), sy = 330 + ((i * 137) % 560);
        const x = lerp(sx, ic.x, sort), y = lerp(sy, ic.y, sort);
        return <div key={i} style={{opacity: (1 - tree) * S.sp('sets', i * 3)}}><ShapeEl x={x} y={y} sp={ic.sp} s={1} color={C.teal} /></div>;
      })}
      {S.on('sets') && !S.on('tree') ? <In at="sets" d={F(S, 'sets', 'tree', 12.6 / 16.6) - S.at('sets')} x={1220} y={420} w={600}><T s={32} w={700} c={C.dim}>Every box is a shape.<br />Not every shape is a box.</T></In> : null}
      {tree > 0.85 ? (
        <Svg>
          {edges.map(([a, b], i) => {
            const p = bot(NODE[a]), q = top(NODE[b]);
            return <Arrow key={i} x1={p.x} y1={p.y} x2={q.x} y2={q.y} at="tree" d={34 + i * 4} color={rgba(CLS, 0.9)} w={4} head={false} />;
          })}
        </Svg>
      ) : null}
      {S.on('tree', 50) ? (
        <In at="tree" d={50} x={560} y={330}>
          <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.gold, lineHeight: 1.4, textAlign: 'right', width: 520}}>Box is a <b>subclass</b> of Shape ↘<br />Shape is a <b>superclass</b> of Box ↖</div>
        </In>
      ) : null}
      {S.on('multi') ? (
        <>
          <div style={{position: 'absolute', left: 1600, top: 290, width: 220, height: 64, borderRadius: 14, border: `3px dashed ${C.amber}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.amber, opacity: multi}}>has a font</div>
          <Svg><Arrow x1={1710} y1={354} x2={1695} y2={520} at="multi" d={10} color={C.amber} w={4} dash head={false} /></Svg>
          <In at="multi" d={20} x={1600} y={230}><Illus x={0} y={0} /></In>
          <In at="multi" d={30} x={1500} y={620} w={360}><div style={{display: 'inline-block', fontFamily: FONT, fontSize: 24, fontWeight: 800, color: C.amber, border: `2px solid ${C.amber}`, borderRadius: 999, padding: '4px 14px'}}>multiple inheritance</div></In>
          <In at="multi" x={160} y={900} w={1100}><T s={28} w={700} c={C.dim}>single inheritance: one superclass each</T></In>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0203 Messages and state
const RECORDS = ['initialize', 'draw', 'offset', 'setwidth', 'setheight', 'setalign'];
export const S0203: React.FC = () => {
  const S = useS();
  const envP = S.ease('env', 40, 10);
  const sel = S.on('env', 50);
  const rep = S.ease('reply', 40);
  const inst = S.ease('inst', 30);
  const JX = 1180, JY = 270;
  return (
    <>
      <H color={CLS}>Messages and state</H>
      {/* the receiving ellipse object */}
      <Obj x={700} y={520} w={300} h={200} c={OBJ}><ShapeEl x={150} y={110} sp={{k: 'ellipse', w: 150, h: 70}} color={C.text} /></Obj>
      <Lab x={560} y={640} c={OBJ}>an ellipse object</Lab>
      {envP < 1 ? <Envelope x={lerp(180, 520, envP)} y={430} label="draw(prev)" s={0.95} o={S.sp('env', 10)} /> : null}
      {/* the class as a jukebox */}
      <In at="env" d={20} x={JX} y={JY} w={540} h={560}>
        <div style={{position: 'relative', width: 540, height: 560, borderRadius: '270px 270px 24px 24px', background: `linear-gradient(180deg, ${rgba(CLS, 0.45)}, ${rgba(CLS, 0.15)})`, border: `4px solid ${CLS}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)'}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 70, textAlign: 'center', fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.text}}>class Ellipse</div>
          <div style={{position: 'absolute', left: 60, right: 60, top: 130, height: 340, borderRadius: 16, background: '#0b0f22', border: `2px solid ${rgba(CLS, 0.6)}`, padding: '14px 20px', boxSizing: 'border-box'}}>
            {RECORDS.map((r, i) => (
              <div key={r} style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, lineHeight: '50px', color: sel && r === 'draw' ? C.bg : C.text, background: sel && r === 'draw' ? C.gold : undefined, borderRadius: 8, padding: '0 12px', display: 'flex', justifyContent: 'space-between'}}>
                <span>{r}</span>{sel && r === 'draw' ? <span style={{display: 'inline-block', transform: `rotate(${S.f * 6}deg)`}}>◉</span> : <span style={{color: C.dim}}>○</span>}
              </div>
            ))}
          </div>
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 26, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.dim}}>the message's name picks the method</div>
        </div>
      </In>
      {sel ? <Svg><Arrow x1={860} y1={470} x2={JX + 60} y2={JY + 210} at="env" d={50} color={C.gold} w={4} dash /></Svg> : null}
      {/* the reply: itself an object */}
      {S.on('reply') ? (
        <>
          <div style={{position: 'absolute', left: lerp(560, 250, rep), top: 760, opacity: rep}}><Obj x={0} y={0} w={130} h={100} label={<span style={{fontSize: 22}}>an object</span>} c={C.teal} slot /></div>
          <In at="reply" d={10} x={160} y={840} w={700}><T s={26} w={700} c={C.dim}>the result is itself an object</T></In>
        </>
      ) : null}
      {/* instance: storage allocated */}
      {S.on('inst') ? (
        <div style={{position: 'absolute', left: JX + 40, top: 880, width: 460, height: 110, borderRadius: 18, border: `3px ${inst > 0.9 ? 'solid' : 'dashed'} ${rgba(OBJ, inst)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16}}>
          {['width', 'height'].map((v, i) => (
            <div key={v} style={{width: 180, height: 60, borderRadius: 10, border: `2px solid ${rgba(C.slate, 0.8)}`, background: rgba(C.gold, 0.2 * S.ease('inst', 16, 12 + i * 10)), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 24, color: C.text}}>{v}</div>
          ))}
          <div style={{position: 'absolute', top: 30, left: -190, fontFamily: FONT, fontSize: 24, fontWeight: 800, color: OBJ, opacity: S.ease('inst', 16, 40)}}>an instance</div>
        </div>
      ) : null}
    </>
  );
};
