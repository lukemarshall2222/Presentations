// Video 1, chapters 3 to 4: a diagram object; inheritance.
import React from 'react';
import {Easing} from 'remotion';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, Arrow, Ring, interpolate, CL} from '../kit';
import {Envelope, ClassBox, ShapeEl, Listing, Illus, lerp, clamp01, MSG, CLS, OBJ, PRIV} from '../motifs';

type SS = ReturnType<typeof useS>;
const F = (S: SS, a: string, b: string | null, f: number) => { const A = S.at(a); const B = b ? S.at(b) : S.dur - 15; return Math.round(A + (B - A) * f); };
const ez = (S: SS, fr: number, d = 20) => interpolate(S.f, [fr, fr + d], [0, 1], {...CL, easing: Easing.bezier(0.2, 0.7, 0.2, 1)});
const Lab: React.FC<{x: number; y: number; c?: string; s?: number; w?: number; center?: boolean; o?: number; children?: React.ReactNode}> = ({x, y, c = C.dim, s = 24, w, center, o = 1, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: center ? 'center' : undefined, fontFamily: FONT, fontSize: s, fontWeight: 700, color: c, opacity: o, whiteSpace: 'nowrap'}}>{children}</div>
);
const ObjBox: React.FC<{x: number; y: number; w: number; h: number; c?: string; o?: number; children?: React.ReactNode}> = ({x, y, w, h, c = OBJ, o = 1, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, boxSizing: 'border-box', borderRadius: 22, border: `3px solid ${c}`, background: `linear-gradient(180deg, ${rgba(c, 0.22)}, ${rgba(c, 0.08)})`}}>
    <div style={{position: 'absolute', top: 10, left: w / 2 - 26, width: 52, height: 7, borderRadius: 4, background: rgba('#000000', 0.5), border: `1.5px solid ${rgba(c, 0.8)}`}} />
    {children}
  </div>
);

// ---------------------------------------------------------------- S0301 Class Diagram
const DIAG_M = ['initialize', 'add', 'setangle', 'draw'], DIAG_V = ['shapelist', 'angle'];
const Clip: React.FC<{n: number}> = ({n}) => (
  <div style={{display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'center', paddingTop: 34}}>
    {Array.from({length: n}, (_, i) => <div key={i} style={{width: 120, height: 14, borderRadius: 4, background: rgba('#3a3328', 0.55)}} />)}
  </div>
);
export const S0301: React.FC = () => {
  const S = useS();
  const rows = [...DIAG_M, ...DIAG_V];
  const rowAt = (i: number) => S.at('box', 20 + i * 10);
  // the orbit: 0 deg right, 90 above, 180 left, 270 below (word times, as fractions of orbit..end)
  const stops = [27.5, 32.0, 33.9, 38.0].map(t => F(S, 'orbit', null, (t - 18.4) / 21.0));
  let ang = 0, idx = -1;
  stops.forEach((st, i) => { if (S.f >= st) idx = i; });
  if (idx >= 0) {
    const from = idx === 0 ? 0 : idx * 90 - 90, to = idx * 90;
    ang = lerp(from, to, ez(S, stops[idx], 14));
  }
  const OX = 1520, OY = 720, R = 165;
  const ex = OX + R * Math.cos((ang * Math.PI) / 180), ey = OY - R * Math.sin((ang * Math.PI) / 180);
  return (
    <>
      <H color={CLS}>Class Diagram</H>
      <ClassBox x={160} y={270} w={420} name="Diagram" methods={DIAG_M.map((m, i) => ({t: m, o: S.ease(rowAt(i), 10)}))} vars={DIAG_V.map((v, i) => ({t: v, o: S.ease(rowAt(4 + i), 10)}))} o={S.sp('box')} />
      {S.on('two') ? (
        <>
          {[{x: 700, n: 3, t: 'a diagram'}, {x: 1000, n: 6, t: 'another diagram'}].map((d, i) => (
            <In key={i} at="two" d={i * 10} x={d.x} y={270} w={260} h={250}>
              <ObjBox x={0} y={0} w={260} h={250}>
                <div style={{position: 'absolute', left: 50, top: 40, width: 160, height: 180, borderRadius: 10, background: '#d9cfb7', boxShadow: '0 6px 0 #8a7a5a'}}>
                  <div style={{position: 'absolute', left: 60, top: -10, width: 40, height: 18, borderRadius: 4, background: '#888'}} />
                  <Clip n={d.n} />
                </div>
              </ObjBox>
              <Lab x={0} y={258} w={260} center c={OBJ}>{d.t}</Lab>
            </In>
          ))}
          <In at="two" d={30} x={700} y={570} w={600}><T s={26} w={700} c={C.dim}>each diagram holds its own list</T></In>
        </>
      ) : null}
      {S.on('orbit') ? (
        <>
          <In at="orbit" x={160} y={640} w={1000}>
            <Listing x={0} y={0} w={1000} s={25} lang="pseudo" code={`class Diagram: method setangle(a);
    angle := a;
class Diagram: method initialize;
    shapelist := a new empty list of shapes;
    angle := 0;`} />
          </In>
          <div style={{opacity: S.ease('orbit', 20, 30)}}>
            <svg style={{position: 'absolute', left: 0, top: 0}} width={1920} height={1080}>
              <circle cx={OX} cy={OY} r={R} fill="none" stroke={rgba(C.slate, 0.3)} strokeWidth={2} strokeDasharray="6 8" />
              {[0, 90, 180, 270].map(a => {
                const x = OX + (R + 62) * Math.cos((a * Math.PI) / 180), y = OY - (R + 62) * Math.sin((a * Math.PI) / 180);
                return <text key={a} x={x} y={y + 9} textAnchor="middle" fill={idx >= 0 && a === idx * 90 ? C.gold : C.dim} fontFamily={MONO} fontSize={26} fontWeight={700}>{a}°</text>;
              })}
            </svg>
            <ShapeEl x={OX} y={OY} sp={{k: 'box', w: 160, h: 80, shaded: true}} />
            {idx >= 0 ? <ShapeEl x={ex} y={ey} sp={{k: 'ellipse', w: 150, h: 70}} color={C.gold} /> : null}
            <Lab x={OX - 130} y={OY - R - 150} w={260} center c={C.gold} s={28}>{idx >= 0 ? `angle = ${Math.round(ang)}` : 'angle = 0'}</Lab>
          </div>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0302 Add and draw
const CHAIN = [{k: 'ellipse', t: 'ellipse'}, {k: 'text', t: '"source"'}, {k: 'line', t: 'line'}, {k: 'box', t: 'box'}];
export const S0302: React.FC = () => {
  const S = useS();
  const env = S.ease('add', 36, 30);
  const hook = S.ease('chain', 26);
  const CX0 = 1000, CY = 520, LW = 170;
  const linkX = (i: number) => CX0 + i * (LW + 26);
  // draw: previous rides along; text returns previous (tag stays put)
  const T0 = S.at('tag', 20), step = Math.max(30, Math.round((S.dur - 30 - T0) / 4));
  const k = S.on('tag', 20) ? Math.min(3, Math.floor((S.f - T0) / step)) : -1; // index of shape now drawing
  // where the tag points: -1 = the dummy shape; text (i=1) keeps the tag on the ellipse
  const tagOn = (kk: number) => (kk < 0 ? -1 : kk === 1 ? 0 : kk);
  const tagIdx = k >= 0 ? tagOn(k) : -1;
  const tagX = tagIdx < 0 ? CX0 - 200 + 60 : linkX(tagIdx) + LW / 2;
  return (
    <>
      <H color={CLS}>Add and draw</H>
      <In at="add" x={120} y={260} w={860}>
        <Listing x={0} y={0} w={860} s={25} lang="pseudo" code={`class Diagram: method add(shape s);
    send message setalign(angle) to s;
    add s to the end of shapelist;`} hl={[{at: 'add', a: 2, b: 2, c: MSG, until: 'chain'}, {at: 'chain', a: 3, b: 3, c: C.teal, until: 'draw'}]} />
      </In>
      {/* a diagram object and the new shape */}
      <ObjBox x={1060} y={250} w={260} h={120} o={S.sp('add', 10)}><Lab x={0} y={44} w={260} center c={C.text} s={26}>a diagram</Lab></ObjBox>
      {!S.on('chain') ? (
        <div style={{opacity: S.sp('add', 16)}}><ShapeEl x={1640} y={310} sp={{k: 'box', w: 150, h: 70}} color={C.gold} /><Lab x={1565} y={360} w={150} center c={C.gold}>s</Lab></div>
      ) : null}
      {env > 0 && env < 1 ? <Envelope x={lerp(1330, 1560, env)} y={250 - Math.sin(Math.PI * env) * 40} label="setalign(angle)" s={0.8} /> : null}
      {/* shapelist as a chain */}
      <Lab x={CX0 - 200} y={CY - 110} c={C.dim} s={22} o={S.sp('add', 20)}>SHAPELIST</Lab>
      {CHAIN.map((c, i) => {
        const isNew = i === 3;
        if (isNew && !S.on('chain')) return null;
        const x = isNew ? lerp(1565, linkX(i), hook) : linkX(i), y = isNew ? lerp(310, CY, hook) - 35 : CY - 35;
        const drawing = k === i;
        return (
          <div key={i} style={{position: 'absolute', left: x, top: y, width: LW, height: 70, borderRadius: 14, border: `3px solid ${drawing ? C.gold : rgba(C.slate, 0.8)}`, background: drawing ? rgba(C.gold, 0.18) : '#101833', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.text, opacity: S.sp('add', 20 + i * 4)}}>{c.t}</div>
        );
      })}
      <svg style={{position: 'absolute', left: 0, top: 0}} width={1920} height={1080}>
        {[0, 1, 2].map(i => (i < 2 || hook > 0.95) ? <line key={i} x1={linkX(i) + LW} y1={CY} x2={linkX(i + 1)} y2={CY} stroke={C.slate} strokeWidth={6} strokeDasharray="10 6" opacity={S.sp('add', 30)} /> : null)}
      </svg>
      {S.on('draw') ? (
        <>
          <In at="draw" x={120} y={680} w={1100}>
            <Listing x={0} y={0} w={1100} s={25} lang="pseudo" code={`class Diagram: method draw;
    previous := a new shape;
    for each shape s on shapelist do
        previous := the result of sending draw(previous) to s;`} hl={[{at: 'draw', a: 2, b: 2, c: C.gold, until: 'tag'}, {at: 'tag', a: 3, b: 4, c: C.gold}]} />
          </In>
          {/* the dummy shape */}
          <div style={{position: 'absolute', left: CX0 - 200, top: CY - 35, width: 120, height: 70, borderRadius: 12, border: `2px dashed ${C.dim}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 22, color: C.dim, textAlign: 'center', lineHeight: 1.1, opacity: S.sp('draw', 10)}}>a new<br />shape</div>
          {/* the previous tag */}
          <div style={{position: 'absolute', left: tagX - 70, top: CY + 60, width: 140, textAlign: 'center', opacity: S.sp('draw', 20)}}>
            <div style={{fontSize: 30, color: C.gold, lineHeight: 1}}>▲</div>
            <div style={{fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.bg, background: C.gold, borderRadius: 8, padding: '3px 8px', display: 'inline-block'}}>previous</div>
          </div>
          {k === 1 ? <Lab x={linkX(1) - 40} y={CY + 140} w={260} center c={C.amber} s={22}>text returns previous</Lab> : null}
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0401 Inherit, add, override
const SH_M = ['initialize', 'draw', 'offset', 'setwidth', 'setheight', 'setalign'], SH_V = ['width', 'height', 'align'];
export const S0401: React.FC = () => {
  const S = useS();
  const pour = (i: number) => S.ease(F(S, 'rows', 'string', 6.4 / 16.7) + i * 6, 18);
  const firm = S.ease('string', 16, -20);
  const str = S.ease('string', 18);
  const over = S.ease('over', 30);
  const TX = 800, TY = 270, RH = 38;
  const rowY = (i: number) => TY + 100 + i * RH + (i >= 6 ? 40 : 0);
  return (
    <>
      <H color={CLS}>Inherit, add, override</H>
      <ClassBox x={160} y={270} w={400} name="Shape" methods={SH_M} vars={SH_V} s={26} o={S.sp('rows')} />
      {/* Text's box */}
      <div style={{position: 'absolute', left: TX, top: TY, width: 420, height: 560, boxSizing: 'border-box', borderRadius: 16, border: `2.5px solid ${rgba(CLS, 0.9)}`, background: '#101833', opacity: S.sp('rows', 10)}}>
        <div style={{padding: '8px 18px', background: rgba(CLS, 0.22), borderBottom: `2px solid ${rgba(CLS, 0.6)}`, fontFamily: FONT, fontSize: 27, fontWeight: 800}}><span style={{color: C.dim, fontSize: 21}}>class </span>Text <span style={{color: C.dim, fontSize: 18}}> ▸ Shape</span></div>
        <div style={{position: 'absolute', left: 18, top: 62, fontFamily: FONT, fontSize: 16, fontWeight: 800, letterSpacing: 2, color: C.dim}}>METHODS</div>
        <div style={{position: 'absolute', left: 18, top: 62 + 6 * RH + 40, fontFamily: FONT, fontSize: 16, fontWeight: 800, letterSpacing: 2, color: C.dim}}>VARIABLES</div>
      </div>
      <Svg><Arrow x1={TX} y1={TY + 40} x2={560} y2={TY + 40} at="rows" d={20} color={rgba(CLS, 0.8)} w={4} /></Svg>
      {/* inherited rows pour in */}
      {[...SH_M, ...SH_V].map((r, i) => {
        const p = pour(i);
        if (p <= 0) return null;
        const isOver = i < 2;
        const out = isOver ? over : 0;
        const x = lerp(180, TX + 20, p) + out * 460, y = lerp(270 + 80 + i * 38, rowY(i), p);
        return (
          <div key={r} style={{position: 'absolute', left: x, top: y, fontFamily: MONO, fontSize: 26, fontWeight: 600, color: out > 0.5 ? C.dim : C.text, opacity: (0.35 + 0.65 * firm) * (1 - 0.4 * out), textDecoration: out > 0.9 ? 'line-through' : undefined}}>{r}</div>
        );
      })}
      {S.on('string') ? <div style={{position: 'absolute', left: TX + 20, top: rowY(9), fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.gold, opacity: str, transform: `translateX(${(1 - str) * 40}px)`}}>string</div> : null}
      {/* Text's own initialize and draw slide in */}
      {S.on('over') ? ['initialize', 'draw'].map((r, i) => (
        <div key={r} style={{position: 'absolute', left: lerp(TX + 520, TX + 20, over), top: rowY(i), fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.gold}}>{r}</div>
      )) : null}
      {S.on('over', 30) ? <In at="over" d={30} x={TX + 470} y={rowY(0) - 40}><T s={22} w={800} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase'}}>overridden</T></In> : null}
      {S.on('rows', 40) ? <In at="rows" d={40} x={TX + 440} y={rowY(3)}><T s={22} w={800} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase'}}>← inherited</T></In> : null}
      {S.on('count') ? <In at="count" x={TX} y={TY + 580} w={420}><T s={30} w={800} c={C.text} center>6 methods · 4 variables</T></In> : null}
      {S.on('words') ? (
        <In at="words" x={160} y={900} w={1600}>
          <div style={{display: 'flex', gap: 40, fontFamily: FONT, fontSize: 28, fontWeight: 700}}>
            <span><span style={{color: C.gold}}>subclass / superclass</span> <span style={{color: C.dim}}>· Simula, Smalltalk</span></span>
            <span><span style={{color: C.blue}}>derived / base</span> <span style={{color: C.dim}}>· C++</span></span>
          </div>
        </In>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0402 The receiver decides
const HIER = [{n: 'Shape', x: 960, y: 690}, {n: 'Box', x: 560, y: 860}, {n: 'Ellipse', x: 820, y: 860}, {n: 'Line', x: 1080, y: 860}, {n: 'Text', x: 1340, y: 860}];
export const S0402: React.FC = () => {
  const S = useS();
  const e1 = S.ease('text', 30), e2 = S.ease('ellipse', 30);
  const r1 = S.ease('text', 30, 70), r2 = S.ease('ellipse', 30, 90);
  const arcIn = S.ease('arc', 30, 30);
  const arcDraw = S.ease('arc', 60, 160);
  const topO = S.on('arc') ? 1 - 0.55 * S.ease('arc', 20) : 1;
  return (
    <>
      <H color={CLS}>The receiver decides</H>
      <div style={{opacity: topO}}>
        {/* text: centres on prev, returns prev */}
        <Lab x={160} y={260} c={C.amber}>a text object</Lab>
        <ShapeEl x={420} y={430} sp={{k: 'box', w: 220, h: 80}} color={C.slate} />
        <Lab x={310} y={480} w={220} center c={C.dim} s={22}>prev</Lab>
        {e1 > 0 && e1 < 1 ? <Envelope x={lerp(160, 330, e1)} y={330} label="draw(prev)" s={0.8} /> : null}
        {S.on('text', 30) ? <ShapeEl x={420} y={430} sp={{k: 'text', t: 'compiler'}} draw={S.ease('text', 20, 30)} color={C.amber} /> : null}
        {r1 > 0 && !S.on('arc') ? <Envelope x={lerp(420, 700, r1)} y={570} label="↩ prev" s={0.8} o={S.sp('text', 70)} /> : null}
        {/* ellipse: lays itself out, returns itself */}
        <Lab x={1000} y={260} c={C.teal}>an ellipse object</Lab>
        <ShapeEl x={1180} y={430} sp={{k: 'box', w: 220, h: 80}} color={C.slate} />
        <Lab x={1070} y={480} w={220} center c={C.dim} s={22}>prev</Lab>
        {e2 > 0 && e2 < 1 ? <Envelope x={lerp(1000, 1180, e2)} y={330} label="draw(prev)" s={0.8} /> : null}
        {S.on('ellipse', 30) ? (
          <>
            <ShapeEl x={1360} y={430} sp={{k: 'line', w: 70}} draw={S.ease('ellipse', 16, 30)} color={C.teal} />
            <ShapeEl x={1530} y={430} sp={{k: 'ellipse', w: 200, h: 80}} draw={S.ease('ellipse', 24, 40)} color={C.teal} />
          </>
        ) : null}
        {r2 > 0 && !S.on('arc') ? <Envelope x={lerp(1530, 1700, r2)} y={570} label="↩ itself" s={0.8} o={S.sp('ellipse', 90)} /> : null}
      </div>
      {/* Arc joins the hierarchy */}
      {S.on('arc') ? (
        <>
          {HIER.map((h, i) => (
            <div key={i} style={{position: 'absolute', left: h.x - 110, top: h.y - 40, width: 220, opacity: S.sp('arc', i * 3)}}>
              <div style={{height: 60, borderRadius: 12, border: `2.5px solid ${rgba(CLS, 0.85)}`, background: rgba(CLS, 0.18), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 26, fontWeight: 800}}>{h.n}</div>
              <div style={{textAlign: 'center', fontFamily: MONO, fontSize: 20, color: C.dim, marginTop: 4}}>{i ? 'last modified: before' : 'last modified: before'}</div>
            </div>
          ))}
          <svg style={{position: 'absolute', left: 0, top: 0}} width={1920} height={1080} opacity={S.sp('arc', 10)}>
            {HIER.slice(1).map((h, i) => <line key={i} x1={960} y1={782} x2={h.x} y2={h.y - 40} stroke={rgba(CLS, 0.7)} strokeWidth={3} />)}
            {arcIn > 0 ? <line x1={960} y1={782} x2={1600} y2={820} stroke={C.green} strokeWidth={3} opacity={arcIn} /> : null}
          </svg>
          {arcIn > 0 ? (
            <div style={{position: 'absolute', left: 1600 - 110 + (1 - arcIn) * 160, top: 820, width: 220, opacity: arcIn}}>
              <div style={{height: 60, borderRadius: 12, border: `2.5px solid ${C.green}`, background: rgba(C.green, 0.18), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 26, fontWeight: 800}}>Arc</div>
              <div style={{textAlign: 'center', fontFamily: MONO, fontSize: 20, color: C.green, marginTop: 4}}>modified: just now</div>
            </div>
          ) : null}
          {/* the old diagram code draws an arc */}
          {S.on('arc', 160) ? (
            <>
              <svg style={{position: 'absolute', left: 1500, top: 560}} width={300} height={140}>
                <path d="M20,120 Q150,-20 280,120" fill="none" stroke={C.green} strokeWidth={4} strokeDasharray={420} strokeDashoffset={420 * (1 - arcDraw)} />
              </svg>
              <Lab x={1430} y={700} w={440} center c={C.green} s={22}>drawn by the old diagram code</Lab>
            </>
          ) : null}
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0403 The procedural alternative (pause 1)
const KINDS = ['BOX', 'ELLIPSE', 'LINE', 'TEXT'];
const PATCH = [C.teal, C.violet, C.blue, C.amber];
const Patch: React.FC<{x: number; y: number; t: string; c: string; o?: number; stitch?: number}> = ({x, y, t, c, o = 1, stitch = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 180, height: 110, opacity: o, boxSizing: 'border-box', borderRadius: 6, background: `repeating-linear-gradient(45deg, ${rgba(c, 0.35)} 0 8px, ${rgba(c, 0.22)} 8px 16px)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 800, color: C.text}}>
    <svg style={{position: 'absolute', left: 0, top: 0}} width={180} height={110}>
      <rect x={6} y={6} width={168} height={98} rx={4} fill="none" stroke="#f4ecd6" strokeWidth={2} strokeDasharray="8 6" pathLength={100} style={{strokeDasharray: `${stitch * 100} 100`}} />
    </svg>
    {t}
  </div>
);
export const S0403: React.FC = () => {
  const S = useS();
  const QX = 160, QY = 330;
  const st = (i: number) => S.ease('ans', 30, 10 + i * 40);
  const ooArc = S.ease('ans', 30, 110);
  return (
    <>
      <H color={CLS}>The procedural alternative</H>
      {['draw', 'offset'].map((p, r) => (
        <React.Fragment key={p}>
          <Lab x={QX} y={QY + r * 150 + 36} c={C.text} s={28}>procedure <span style={{color: C.gold, fontFamily: MONO}}>{p}</span></Lab>
          {KINDS.map((k, i) => <Patch key={k} x={QX + 300 + i * 190} y={QY + r * 150} t={k} c={PATCH[i]} o={S.sp('quilt', 10 + r * 10 + i * 3)} />)}
          {S.on('ans') ? <Patch x={QX + 300 + 4 * 190} y={QY + r * 150} t="ARC" c={C.green} o={st(r) > 0 ? 1 : 0} stitch={st(r)} /> : null}
        </React.Fragment>
      ))}
      {S.on('quilt', 40) ? <In at="quilt" d={40} x={QX} y={QY + 300} w={1100}><T s={26} w={600} c={C.dim}>one case per kind of shape, in every procedure</T></In> : null}
      {S.on('q') ? (
        <In at="q" x={QX} y={700} w={1150}>
          <div style={{borderRadius: 18, border: `2px solid ${rgba(C.amber, 0.6)}`, background: rgba(C.amber, 0.07), padding: '20px 28px'}}>
            <T s={24} w={800} c={C.amber} style={{letterSpacing: 2, textTransform: 'uppercase'}}>Try it</T>
            <T s={32} w={700} style={{marginTop: 6}}>To add arcs, what has to change here? And in the object-oriented version?</T>
          </div>
        </In>
      ) : null}
      <Ring x={1560} y={810} />
      {S.on('ans') ? (
        <>
          {/* object-oriented version: one new class box, nothing else moves */}
          <div style={{position: 'absolute', left: 1440, top: 300, width: 380, opacity: S.sp('ans', 80)}}>
            <Lab x={0} y={0} c={C.dim} s={22}>OBJECT-ORIENTED</Lab>
            {['Box', 'Ellipse', 'Line', 'Text'].map((n, i) => (
              <div key={n} style={{position: 'absolute', left: (i % 2) * 190, top: 40 + Math.floor(i / 2) * 70, width: 170, height: 54, borderRadius: 10, border: `2px solid ${rgba(CLS, 0.8)}`, background: rgba(CLS, 0.15), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 24, fontWeight: 700}}>{n}</div>
            ))}
            <div style={{position: 'absolute', left: 95, top: 190, width: 170, height: 54, borderRadius: 10, border: `2.5px solid ${C.green}`, background: rgba(C.green, 0.18), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 24, fontWeight: 800, opacity: ooArc, transform: `translateY(${(1 - ooArc) * 30}px)`}}>Arc</div>
          </div>
          <In at="ans" d={140} x={QX} y={940} w={1600}><T s={30} w={800} c={C.green}>procedural: a new case in every procedure · object-oriented: one new class</T></In>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0404 Hiding makes room for growth
const D2R = Math.PI / 180;
export const S0404: React.FC = () => {
  const S = useS();
  const off = S.on('offset');
  const capO = off ? 1 - 0.6 * S.ease('offset', 20) : 1;
  const sw = interpolate(S.f, [S.at('two', 20), S.at('two', 20) + 120], [0, 1], CL);
  const leaf = S.ease(F(S, 'two', 'offset', 8.7 / 18), 24);
  // geometry
  const B = {x: 700, y: 760}, BW = 300, BHh = 170;
  const E = {x: B.x + 440 * Math.cos(15 * D2R), y: B.y - 440 * Math.sin(15 * D2R)};
  const circ = S.ease('circle', 30);
  const isCirc = circ > 0.5;
  const RC = 120;
  const P = isCirc ? {x: B.x + RC * Math.cos(15 * D2R), y: B.y - RC * Math.sin(15 * D2R)} : {x: B.x + BW / 2, y: B.y - Math.tan(15 * D2R) * (BW / 2)};
  const base = isCirc ? S.at('circle', 30) : F(S, 'offset', 'circle', (25.6 - 18) / 21.6);
  const envP = ez(S, base, 30);
  const seg1 = ez(S, base + 34, 20), retP = ez(S, base + 56, 24), seg2 = ez(S, base + 84, 22);
  return (
    <>
      <H color={CLS}>Hiding makes room for growth</H>
      <div style={{opacity: capO}}>
        {/* implementation change: a box whose insides swap */}
        <In at="two" x={160} y={260} w={760} h={150}>
          <div style={{display: 'flex', alignItems: 'center', gap: 24}}>
            <div style={{position: 'relative', width: 140, height: 110, borderRadius: 14, border: `3px solid ${C.teal}`, overflow: 'hidden', background: '#101833'}}>
              <div style={{position: 'absolute', left: 0, right: 0, top: sw * -110, height: 220}}>
                <div style={{height: 110, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 50}}>⚙</div>
                <div style={{height: 110, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 50}}>▦</div>
              </div>
            </div>
            <T s={30} w={700}><b style={{color: C.teal}}>implementation</b> changes:<br /><span style={{color: C.dim, fontSize: 26}}>what's behind the interface</span></T>
          </div>
        </In>
        {/* inheritance change: a hierarchy gains a leaf */}
        <In at="two" d={F(S, 'two', 'offset', 8.7 / 18) - S.at('two')} x={1000} y={260} w={760} h={150}>
          <div style={{display: 'flex', alignItems: 'center', gap: 24}}>
            <svg width={150} height={120}>
              <circle cx={75} cy={20} r={14} fill={CLS} />
              {[25, 75].map(x => <g key={x}><line x1={75} y1={20} x2={x} y2={95} stroke={CLS} strokeWidth={3} /><circle cx={x} cy={95} r={12} fill={CLS} /></g>)}
              <line x1={75} y1={20} x2={125} y2={95} stroke={C.green} strokeWidth={3} opacity={leaf} /><circle cx={125} cy={95} r={12 * leaf} fill={C.green} />
            </svg>
            <T s={30} w={700}><b style={{color: CLS}}>inheritance</b> changes:<br /><span style={{color: C.dim, fontSize: 26}}>add subclasses</span></T>
          </div>
        </In>
      </div>
      {off ? (
        <>
          {/* the shaded shape: a box, then a circle */}
          <svg style={{position: 'absolute', left: 0, top: 0}} width={1920} height={1080}>
            <defs>
              <clipPath id="inB">{isCirc ? <circle cx={B.x} cy={B.y} r={RC} /> : <rect x={B.x - BW / 2} y={B.y - BHh / 2} width={BW} height={BHh} />}</clipPath>
              <clipPath id="inE"><ellipse cx={E.x} cy={E.y} rx={110} ry={150} /></clipPath>
            </defs>
            <rect x={B.x - BW / 2} y={B.y - BHh / 2} width={BW} height={BHh} fill={rgba(C.slate, 0.35)} stroke={C.slate} strokeWidth={3} opacity={(1 - circ) * S.sp('offset')} />
            <circle cx={B.x} cy={B.y} r={RC} fill={rgba(C.slate, 0.35)} stroke={C.slate} strokeWidth={3} opacity={circ} />
            <ellipse cx={E.x} cy={E.y} rx={110} ry={150} fill="none" stroke={C.gold} strokeWidth={3} opacity={S.sp('offset', 10)} />
            {/* the shape's own segment, clipped to its border */}
            <line x1={B.x} y1={B.y} x2={lerp(B.x, E.x, seg1)} y2={lerp(B.y, E.y, seg1)} stroke={C.slate} strokeWidth={5} strokeDasharray="10 8" clipPath="url(#inB)" />
            {/* the ellipse's segment, clipped to its border */}
            <line x1={P.x} y1={P.y} x2={lerp(P.x, E.x, seg2)} y2={lerp(P.y, E.y, seg2)} stroke={C.gold} strokeWidth={5} clipPath="url(#inE)" />
            <line x1={P.x} y1={P.y} x2={lerp(P.x, E.x, seg2)} y2={lerp(P.y, E.y, seg2)} stroke={rgba(C.gold, 0.35)} strokeWidth={3} />
            {seg1 > 0.9 ? <circle cx={P.x} cy={P.y} r={8} fill={C.text} /> : null}
            {seg2 > 0.9 ? <circle cx={E.x} cy={E.y} r={8} fill={C.gold} /> : null}
            <circle cx={B.x} cy={B.y} r={6} fill={C.slate} opacity={S.sp('offset')} />
          </svg>
          <Lab x={B.x - 40} y={B.y + 10} c={C.dim} s={24}>B</Lab>
          {seg1 > 0.9 ? <Lab x={P.x - 10} y={P.y - 46} c={C.text} s={26}>P</Lab> : null}
          {seg2 > 0.9 ? <Lab x={E.x + 14} y={E.y - 10} c={C.gold} s={26}>E</Lab> : null}
          {envP > 0 && envP < 1 ? <Envelope x={lerp(E.x + 40, B.x + 60, envP)} y={lerp(E.y - 210, B.y - 190, envP)} label="offset(15°)" s={0.85} /> : null}
          {retP > 0 && retP < 1 ? <Envelope x={lerp(B.x + 60, E.x + 40, retP)} y={lerp(B.y - 190, E.y - 210, retP)} label="↩ P" s={0.8} /> : null}
          <In at="offset" d={20} x={1330} y={470} w={480}>
            <T s={26} w={700} c={C.dim} lh={1.4}><span style={{color: C.slate}}>- - -</span> drawn by the {isCirc ? 'circle' : 'box'}, inside its own border<br /><span style={{color: C.gold}}>——</span> drawn by the ellipse, inside its border</T>
          </In>
          {S.on('circle') ? <In at="circle" d={40} x={1330} y={640} w={480}><T s={28} w={800} c={C.green}>same message, same ellipse code</T></In> : null}
        </>
      ) : null}
    </>
  );
};
