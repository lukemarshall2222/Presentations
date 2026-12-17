// Chapters 0 to 2: cold open; exploring a list; declaring functions by cases.
import React from 'react';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, Arrow, Ring, interpolate, CL} from '../kit';
import {Listing, Illus, lerp, clamp01, VAL, TYP} from '../motifs';

type K = string | number;
type SS = ReturnType<typeof useS>;
/** A frame a fraction of the way from one cue to the next ('END' = end of scene). */
const btw = (S: SS, a: K, b: K | 'END', fr: number) => {
  const fa = S.at(a), fb = b === 'END' ? S.dur - 12 : S.at(b);
  return Math.round(fa + (fb - fa) * fr);
};
const ez = (S: SS, f0: number, dur = 18) => interpolate(S.f, [f0, f0 + dur], [0, 1], {...CL, easing: (t: number) => 1 - Math.pow(1 - t, 3)});

/** A list cell: a rounded chip with a value. */
const Cell: React.FC<{x: number; y: number; v: React.ReactNode; c?: string; o?: number; s?: number; w?: number}> = ({x, y, v, c = VAL, o = 1, s = 34, w}) => (
  <div style={{position: 'absolute', left: x, top: y, minWidth: w ?? s * 1.9, height: s * 1.9, padding: '0 10px', boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${rgba(c, 0.9)}`, background: rgba(c, 0.16), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: s, fontWeight: 700, color: C.text, opacity: o, whiteSpace: 'nowrap'}}>{v}</div>
);
const Lab: React.FC<{x: number; y: number; c?: string; s?: number; w?: number; center?: boolean; children?: React.ReactNode}> = ({x, y, c = C.dim, s = 24, w, center, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: center ? 'center' : undefined, fontFamily: FONT, fontSize: s, fontWeight: 700, color: c, whiteSpace: w ? undefined : 'nowrap', lineHeight: 1.25}}>{children}</div>
);
const Mono: React.FC<{x: number; y: number; c?: string; s?: number; o?: number; children?: React.ReactNode}> = ({x, y, c = C.text, s = 34, o = 1, children}) => (
  <div style={{position: 'absolute', left: x, top: y, fontFamily: MONO, fontSize: s, fontWeight: 700, color: c, whiteSpace: 'pre', opacity: o}}>{children}</div>
);

// ---------------------------------------------------------------- S0001 Not the functional language
const DIALS: {k: string; opts: string[]}[] = [
  {k: 'evaluation', opts: ['lazy', 'eager']},
  {k: 'references', opts: ['yes', 'no']},
  {k: 'exceptions', opts: ['how?', 'none']},
  {k: 'types', opts: ['params', 'poly']},
  {k: 'and so on', opts: ['…', '…']},
];
const SHARED = ['pure values', 'first-class functions', 'automatic storage'];
export const S0001: React.FC = () => {
  const S = useS();
  const sh = S.on('shared');
  const LX = 1010, LY = 200;
  return (
    <>
      <In at={0} x={100} y={210} w={820}>
        <div style={{boxSizing: 'border-box', padding: '28px 34px', borderRadius: 20, background: rgba(C.gold, 0.08), borderLeft: `8px solid ${C.gold}`, fontFamily: FONT}}>
          <div style={{fontSize: 34, fontWeight: 600, lineHeight: 1.34, color: C.text}}>“The proposed ML is not meant to be <i>the</i> functional language. There are too many degrees of freedom for such a thing to exist: lazy or eager evaluation, presence or absence of references and assignment, whether and how to handle exceptions, types-as-parameters or polymorphic type-checking, and so on.”</div>
          <div style={{marginTop: 18, fontSize: 26, fontWeight: 800, color: C.gold}}>R. Milner <span style={{color: C.dim, fontWeight: 600}}>· 1984</span></div>
        </div>
      </In>
      {/* the combination lock */}
      <In at={0} d={14} x={LX} y={LY} w={810} from="fade">
        <div style={{position: 'relative', width: 810, height: 470}}>
          <div style={{position: 'absolute', left: 300, top: 0, width: 210, height: 130, border: `22px solid #8a93ad`, borderBottom: 'none', borderRadius: '110px 110px 0 0', boxSizing: 'border-box'}} />
          <div style={{position: 'absolute', left: 0, top: 120, width: 810, height: 340, borderRadius: 30, background: 'linear-gradient(180deg,#3a4466,#252d48)', border: `3px solid ${rgba(C.slate, 0.6)}`, boxShadow: '0 20px 50px rgba(0,0,0,0.5)'}} />
        </div>
      </In>
      {DIALS.map((d, i) => {
        const x = LX + 30 + i * 152, y = LY + 180;
        const spin = S.f / 30 * (1.3 + i * 0.37) + i;
        const idx = Math.floor(spin) % 2, fr = spin - Math.floor(spin);
        const off = sh ? 0 : (fr < 0.25 ? (1 - fr / 0.25) * 40 : 0);
        return (
          <div key={i} style={{position: 'absolute', left: x, top: y, width: 140, opacity: S.sp(0, 20 + i * 4)}}>
            <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 800, color: C.text, textAlign: 'center', marginBottom: 10, height: 30}}>{d.k}</div>
            <div style={{height: 150, borderRadius: 14, background: 'linear-gradient(180deg,#0b0f1d,#1c2442 45%,#1c2442 55%,#0b0f1d)', border: `3px solid ${rgba(C.slate, 0.7)}`, overflow: 'hidden', position: 'relative'}}>
              <div style={{position: 'absolute', left: 0, right: 0, top: 55 - off, textAlign: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.gold}}>{d.opts[idx]}</div>
              <div style={{position: 'absolute', left: 0, right: 0, top: 55 - off + 40, textAlign: 'center', fontFamily: MONO, fontSize: 22, color: C.dim, opacity: 0.5}}>{d.opts[1 - idx]}</div>
            </div>
          </div>
        );
      })}
      <In at={0} d={40} x={LX} y={LY + 480} w={810}><T s={26} w={600} c={C.dim} center>each language sets the dials its own way</T></In>
      {sh ? (
        <>
          <In at="shared" x={LX} y={LY + 540} w={810}><T s={26} w={800} c={C.green} center>shared by every functional language</T></In>
          {SHARED.map((t, i) => (
            <In key={t} at="shared" d={10 + i * 8} x={LX + 20 + i * 265} y={LY + 590} w={250} h={90}>
              <div style={{height: '100%', borderRadius: 16, background: rgba(C.green, 0.18), border: `3px solid ${C.green}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 24, fontWeight: 800, color: C.text, textAlign: 'center', padding: '0 10px'}}>{t}</div>
            </In>
          ))}
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0002 A typed language
export const S0002: React.FC = () => {
  const S = useS();
  const src = '2+3*4;';
  const n = Math.floor(interpolate(S.f, [S.at('reply', 10), S.at('reply', 34)], [0, src.length], CL));
  const r1 = btw(S, 'reply', 'lisp', 0.45), r2 = btw(S, 'reply', 'lisp', 0.7);
  const lisp = '(+ 2 (* 3 4))';
  const ln = Math.floor(interpolate(S.f, [S.at('lisp', 6), S.at('lisp', 36)], [0, lisp.length], CL));
  const depthCol = [C.gold, C.teal, C.violet];
  let depth = 0;
  const lispChars = lisp.slice(0, ln).split('').map((ch, i) => {
    let col = C.text;
    if (ch === '(') { col = depthCol[depth % 3]; depth++; } else if (ch === ')') { depth--; col = depthCol[depth % 3]; }
    return <span key={i} style={{color: col}}>{ch}</span>;
  });
  return (
    <>
      <H color={C.violet}>A typed language</H>
      <In at={0} x={100} y={260} w={1700}><T s={30} w={600} c={C.dim}>ML, for <span style={{color: C.text}}>Meta Language</span>, was first designed for computer-assisted reasoning</T></In>
      <In at="reply" d={6} x={100} y={360} w={820} h={420}>
        <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 22, border: `2px solid ${rgba(C.violet, 0.5)}`, background: '#0d1328', padding: 30, position: 'relative'}}>
          <T s={24} w={800} c={C.violet} style={{letterSpacing: 2, textTransform: 'uppercase'}}>ML</T>
          <div style={{fontFamily: MONO, fontSize: 64, fontWeight: 700, color: C.text, marginTop: 20}}>{src.slice(0, n)}</div>
        </div>
      </In>
      {S.f >= r1 ? (
        <div style={{position: 'absolute', left: 300, top: 600, opacity: ez(S, r1, 12), transform: `scale(${0.85 + 0.15 * ez(S, r1, 12)})`, transformOrigin: '0 100%'}}>
          <div style={{position: 'relative', padding: '18px 34px', borderRadius: 26, background: '#f4ecd6', fontFamily: MONO, fontSize: 52, fontWeight: 700, color: '#1d2233', whiteSpace: 'nowrap'}}>
            14{S.f >= r2 ? <span style={{color: '#7a3fd0', display: 'inline-block', opacity: ez(S, r2, 12), transform: `translateX(${(1 - ez(S, r2, 12)) * 40}px)`}}> {'\u00a0'}: int</span> : null}
            <div style={{position: 'absolute', left: 40, top: -22, width: 0, height: 0, borderLeft: '18px solid transparent', borderRight: '18px solid transparent', borderBottom: '24px solid #f4ecd6'}} />
          </div>
        </div>
      ) : null}
      {S.f >= r2 + 14 ? <In at={r2 + 14} x={100} y={800} w={820}><T s={28} w={800} c={C.violet}>the reply carries its type</T></In> : null}
      <In at="lisp" x={1000} y={360} w={820} h={420}>
        <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 22, border: `2px solid ${rgba(C.slate, 0.35)}`, background: '#0d1328', padding: 30}}>
          <T s={24} w={800} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase'}}>a Lisp-family language</T>
          <div style={{fontFamily: MONO, fontSize: 64, fontWeight: 700, marginTop: 20}}>{lispChars}</div>
          {S.on('lisp', 44) ? <div style={{fontFamily: MONO, fontSize: 48, color: C.dim, marginTop: 30, paddingLeft: 30, opacity: S.lin('lisp', 10, 44)}}>14</div> : null}
          {S.on('lisp', 56) ? <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.dim, marginTop: 24, opacity: S.lin('lisp', 10, 56)}}>operator first · no static types</div> : null}
        </div>
      </In>
      {S.on('core') ? (
        <In at="core" x={1300} y={850} w={520}>
          <div style={{display: 'flex', gap: 16, justifyContent: 'flex-end'}}>
            <div style={{padding: '8px 20px', borderRadius: 999, border: `2px solid ${C.violet}`, background: rgba(C.violet, 0.15), fontFamily: FONT, fontSize: 26, fontWeight: 800, color: C.text}}>core ML</div>
            <div style={{padding: '8px 20px', borderRadius: 999, border: `2px dashed ${rgba(C.dim, 0.6)}`, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: rgba(C.dim, 0.7), textDecoration: 'line-through'}}>modules</div>
          </div>
        </In>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- the caterpillar
const SEG = 116;
/** A caterpillar: head segment carries vals[0], body segments the rest; it sits on a leaf. */
const Caterpillar: React.FC<{x: number; y: number; vals: (number | string)[]; o?: number; leaf?: boolean; wiggle?: number; headLabel?: boolean}> = ({x, y, vals, o = 1, leaf = true, wiggle = 0}) => {
  const n = vals.length;
  const bodyW = n * (SEG - 10) + 30;
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: o}}>
      {leaf ? <div style={{position: 'absolute', left: -40, top: SEG - 18, width: Math.max(260, bodyW + 80), height: 54, borderRadius: '50%', background: 'linear-gradient(180deg,#3f8a4a,#2b6234)', border: '3px solid #5fb36b'}} /> : null}
      {vals.map((v, i) => {
        const head = i === 0;
        const cx = i * (SEG - 10);
        const dy = Math.sin(wiggle + i * 0.9) * 6;
        return (
          <div key={i} style={{position: 'absolute', left: cx, top: dy + (head ? -10 : 0), width: head ? SEG + 10 : SEG, height: head ? SEG + 10 : SEG, borderRadius: '50%', background: head ? 'radial-gradient(circle at 40% 35%,#9be37a,#4f9e3f)' : 'radial-gradient(circle at 40% 35%,#7cc95f,#3f7f33)', border: '3px solid #2d5a26', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 46, fontWeight: 800, color: '#0e1a0c', zIndex: 10 - i}}>
            {head ? (
              <>
                <div style={{position: 'absolute', left: 34, top: -28, width: 5, height: 34, background: '#2d5a26', transform: 'rotate(-20deg)'}} />
                <div style={{position: 'absolute', left: 76, top: -28, width: 5, height: 34, background: '#2d5a26', transform: 'rotate(20deg)'}} />
              </>
            ) : null}
            {v}
          </div>
        );
      })}
    </div>
  );
};

// ---------------------------------------------------------------- S0101 Lists and their parts
export const S0101: React.FC = () => {
  const S = useS();
  const crawl = S.ease('cat', 50, 6);
  const CX = lerp(1100, 200, crawl), CY = 440;
  const lb = S.ease('cat', 16, btw(S, 'cat', 'empty', 0.55) - S.at('cat'));
  const em = S.on('empty');
  const fns = S.on('fns');
  const tags = [
    {t: 'null', s: 'on the leaf?', x: 1180, y: 830},
    {t: 'hd', s: 'the head', x: 1180, y: 830},
    {t: 'tl', s: 'the body', x: 1180, y: 830},
    {t: '::', s: 'adds a new head', x: 1180, y: 830},
  ];
  return (
    <>
      <H color={C.green}>Lists and their parts</H>
      <In at="cat" d={4} x={100} y={260} w={900}><T s={30} w={600} c={C.dim}>a sequence of elements, all of one type: <span style={{fontFamily: MONO, color: C.text}}>[1,2,3]</span></T></In>
      <Caterpillar x={CX} y={CY} vals={[1, 2, 3]} wiggle={S.f / 6} />
      {lb > 0 ? (
        <div style={{opacity: lb}}>
          <Lab x={CX + 10} y={CY - 100} c={C.gold} s={34}><span style={{fontFamily: MONO}}>a</span> · head</Lab>
          <svg style={{position: 'absolute', left: CX + 106, top: CY - 50, overflow: 'visible'}} width={230} height={30}>
            <path d="M5,28 L5,10 L215,10 L215,28" fill="none" stroke={C.teal} strokeWidth={4} />
          </svg>
          <Lab x={CX + 160} y={CY - 100} c={C.teal} s={34}><span style={{fontFamily: MONO}}>y</span> · tail</Lab>
          <Mono x={CX} y={CY + 200} s={44}>1 :: [2,3]  =  <span style={{color: C.gold}}>a</span> :: <span style={{color: C.teal}}>y</span></Mono>
        </div>
      ) : null}
      {em ? (
        <>
          <In at="empty" x={1080} y={300} w={360} h={250}>
            <div style={{position: 'relative', width: 360, height: 250}}>
              <div style={{position: 'absolute', left: 20, top: 110, width: 300, height: 60, borderRadius: '50%', background: 'linear-gradient(180deg,#3f8a4a,#2b6234)', border: '3px solid #5fb36b'}} />
              <Lab x={0} y={240} w={340} center c={C.text} s={30}><span style={{fontFamily: MONO}}>[]</span> or <span style={{fontFamily: MONO}}>nil</span></Lab>
              <Lab x={0} y={-10} w={340} center>the empty list: just the leaf</Lab>
            </div>
          </In>
          <In at="empty" d={btw(S, 'empty', 'fns', 0.5) - S.at('empty')} x={1500} y={300} w={360} h={250}>
            <div style={{position: 'relative', width: 360, height: 250}}>
              <Caterpillar x={120} y={70} vals={[7]} wiggle={S.f / 6} />
              <Lab x={0} y={-10} w={340} center>a head on an empty body</Lab>
              <Lab x={0} y={240} w={340} center c={C.text} s={30}><span style={{fontFamily: MONO}}>[7]</span> = <span style={{fontFamily: MONO}}>7::[]</span></Lab>
            </div>
          </In>
        </>
      ) : null}
      {fns ? (
        <In at="fns" x={1080} y={620} w={780} h={330}>
          <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 20, background: rgba(C.panel2, 0.9), border: `2px solid ${rgba(C.slate, 0.4)}`, padding: '22px 30px'}}>
            {tags.map((tg, i) => (
              <div key={tg.t} style={{display: 'flex', alignItems: 'center', gap: 22, marginTop: i ? 14 : 0, opacity: S.sp('fns', 8 + i * Math.round((btw(S, 'fns', 'END', 0.8) - S.at('fns')) / 4))}}>
                <div style={{width: 110, fontFamily: MONO, fontSize: 38, fontWeight: 800, color: C.gold}}>{tg.t}</div>
                <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.text}}>{tg.s}</div>
              </div>
            ))}
          </div>
        </In>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0102 append and reverse
const CODE_AR = `fun append(x, z) = if null(x) then z
    else hd(x) :: append(tl(x), z)
fun reverse(x, z) = if null(x) then z
    else reverse(tl(x), hd(x)::z)`;
/** A cairn: stones stacked bottom-up, top stone = head of the list. */
const Stone: React.FC<{x: number; y: number; v: number | string; o?: number}> = ({x, y, v, o = 1}) => (
  <div style={{position: 'absolute', left: x - 70, top: y - 34, width: 140, height: 68, borderRadius: '45% 50% 40% 48%', background: 'radial-gradient(circle at 40% 30%,#a7a9b4,#5c606f)', border: '3px solid #3b3f4c', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 36, fontWeight: 800, color: '#11131a', opacity: o}}>{v}</div>
);
export const S0102: React.FC = () => {
  const S = useS();
  const ap = S.on('append'), rv = S.on('reverse');
  // append [1,2] [3,4,5]: build from the back
  const aSteps = [btw(S, 'append', 'reverse', 0.35), btw(S, 'append', 'reverse', 0.55), btw(S, 'append', 'reverse', 0.75)];
  // reverse cairns: x = [1,2,3] (top = 1), moves at three times
  const rT = [btw(S, 'reverse', 'END', 0.3), btw(S, 'reverse', 'END', 0.5), btw(S, 'reverse', 'END', 0.7)];
  const moved = rT.filter(t => S.f >= t + 20).length;
  const mv = rT.findIndex(t => S.f >= t && S.f < t + 20);
  const XA = 1180, XB = 1620, BASE = 900;
  const xs = [1, 2, 3];
  return (
    <>
      <H color={C.blue}>Linear recursion: append and reverse</H>
      <In at="shape" x={100} y={270} w={860} h={210}>
        <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 18, border: `2px dashed ${rgba(C.slate, 0.5)}`, padding: '20px 28px', fontFamily: MONO, fontSize: 28, color: C.text, lineHeight: 1.5}}>
          <div>fun f(x) = if <span style={{color: C.teal}}>x is empty</span> then …</div>
          <div style={{paddingLeft: 40}}>else … <span style={{color: C.gold}}>hd(x)</span> … <span style={{color: C.gold}}>f(tl(x))</span> …</div>
          <div style={{fontFamily: FONT, fontSize: 24, color: C.dim, marginTop: 8}}>linear: <span style={{fontFamily: MONO, color: C.gold}}>f</span> appears once on the right</div>
        </div>
      </In>
      <Listing x={100} y={520} w={860} s={25} code={CODE_AR} hl={[{at: 'append', a: 1, b: 2, c: C.teal}, {at: 'reverse', a: 3, b: 4, c: C.gold}]} />
      {ap ? (
        <>
          <In at="append" x={1060} y={240} w={780}><T s={30} w={700} c={C.dim}><span style={{fontFamily: MONO, color: C.text}}>append([1,2],[3,4,5])</span></T></In>
          {[3, 4, 5].map((v, i) => <Cell key={v} x={1340 + i * 90} y={380} v={v} c={C.teal} o={S.lin('append', 10, 10)} s={32} />)}
          <Cell x={lerp(1160, 1250, ez(S, aSteps[0], 16))} y={lerp(300, 380, ez(S, aSteps[0], 16))} v={2} c={C.gold} o={S.lin('append', 10, 10)} s={32} />
          <Cell x={lerp(1070, 1160, ez(S, aSteps[1], 16))} y={lerp(300, 380, ez(S, aSteps[1], 16))} v={1} c={C.gold} o={S.lin('append', 10, 10)} s={32} />
          {S.f >= aSteps[2] ? <In at={aSteps[2]} x={1060} y={460} w={780}><T s={30} w={800} c={C.green}>= <span style={{fontFamily: MONO}}>[1,2,3,4,5]</span> · built from the back</T></In> : null}
        </>
      ) : null}
      {rv ? (
        <>
          <In at="reverse" x={1060} y={520} w={780}><T s={30} w={700} c={C.dim}><span style={{fontFamily: MONO, color: C.text}}>reverse([1,2,3], [])</span> · two cairns</T></In>
          {/* ground */}
          <div style={{position: 'absolute', left: 1060, top: BASE + 34, width: 760, height: 8, borderRadius: 4, background: rgba(C.slate, 0.4), opacity: S.lin('reverse', 10)}} />
          <Lab x={XA - 30} y={BASE + 50} c={C.text} s={30}><span style={{fontFamily: MONO}}>x</span></Lab>
          <Lab x={XB - 30} y={BASE + 50} c={C.text} s={30}><span style={{fontFamily: MONO}}>z</span></Lab>
          {xs.map((v, i) => {
            // stone v starts in x at height (2 - i) (top = 1); after its move it lands in z at height k (k = order moved)
            const startH = 2 - i, endH = i; // moved in order 1,2,3; i-th moved lands at height i
            const t0 = rT[i];
            const p = ez(S, t0, 20);
            const x = lerp(XA, XB, p), yBase = lerp(BASE - startH * 72, BASE - endH * 72, p) - Math.sin(Math.PI * p) * 160;
            return <Stone key={v} x={x} y={yBase} v={v} o={S.lin('reverse', 10, 6)} />;
          })}
          {moved === 3 ? <In at={rT[2] + 22} x={1060} y={600} w={780}><T s={30} w={800} c={C.green}>z = <span style={{fontFamily: MONO}}>[3,2,1]</span> · the order flips as they move</T></In> : null}
          {mv < 0 && moved === 3 ? <In at={rT[2] + 40} x={1440} y={650} w={400}><div style={{padding: '6px 16px', borderRadius: 10, border: `2px solid ${rgba(C.gold, 0.7)}`, fontFamily: MONO, fontSize: 24, color: C.gold, textAlign: 'center'}}>rev x = reverse(x, [])</div></In> : null}
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0103 Winding down, unwinding back
const RFACE = (x: number, y: number, w: number, h: number) => (
  <svg style={{position: 'absolute', left: x, top: y}} width={w} height={h}>
    <path d={`M0,0 L${w * 0.75},0 L${w * 0.6},${h * 0.3} L${w * 0.8},${h * 0.55} L${w * 0.62},${h * 0.8} L${w * 0.75},${h} L0,${h} Z`} fill="#3b3346" stroke="#5c5068" strokeWidth={3} />
  </svg>
);
const Ledges: React.FC<{x: number; y: number; labels: React.ReactNode[]; res?: (React.ReactNode | null)[]; climber: number; o?: number}> = ({x, y, labels, res = [], climber, o = 1}) => {
  // ledge i at (x + 40 + i*70, y + i*120)
  const L = (i: number) => ({lx: x + 40 + i * 60, ly: y + i * 118});
  const ci = Math.floor(climber), cf = climber - ci;
  const a = L(Math.min(3, ci)), b = L(Math.min(3, ci + 1));
  const px = lerp(a.lx, b.lx, cf) + 40, py = lerp(a.ly, b.ly, cf) - 28;
  return (
    <div style={{opacity: o}}>
      {RFACE(x - 60, y - 60, 300, 560)}
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
        <line x1={x + 70} y1={y - 60} x2={px} y2={py} stroke="#e8c27a" strokeWidth={3} strokeDasharray="6 5" />
      </svg>
      {labels.map((l, i) => {
        const {lx, ly} = L(i);
        return (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: lx, top: ly, width: 130, height: 14, borderRadius: 6, background: '#8a7b6e'}} />
            <div style={{position: 'absolute', left: lx + 150, top: ly - 26, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>{l}</div>
            {res[i] ? <div style={{position: 'absolute', left: lx + 150, top: ly + 8, fontFamily: MONO, fontSize: 26, fontWeight: 800, color: C.green, whiteSpace: 'nowrap'}}>{res[i]}</div> : null}
          </React.Fragment>
        );
      })}
      <div style={{position: 'absolute', left: px - 14, top: py - 14, width: 28, height: 28, borderRadius: 14, background: C.amber, border: '3px solid #fff3'}} />
    </div>
  );
};
export const S0103: React.FC = () => {
  const S = useS();
  const ans = S.on('ans'), app = S.on('append');
  // reverse: climber descends over the first 60% of ans → append
  const rDown = interpolate(S.f, [S.at('ans', 6), btw(S, 'ans', 'append', 0.6)], [0, 3], CL);
  // append: down over 30% of the span, back up over the rest
  const a0 = S.at('append', 6), aMid = btw(S, 'append', 'END', 0.3), a1 = btw(S, 'append', 'END', 0.85);
  const aClimb = S.f < aMid ? interpolate(S.f, [a0, aMid], [0, 3], CL) : interpolate(S.f, [aMid, a1], [3, 0], CL);
  const upStep = (i: number) => S.f >= aMid && aClimb <= i + 0.05; // ledge i shows its result once the climber is back at or above it
  const appRes = ['[2,3,4,1]', '[3,4,1]', '[4,1]', '[1]'];
  return (
    <>
      <H color={C.amber}>Winding down, unwinding back</H>
      <In at="phases" x={100} y={260} w={800}>
        <T s={28} w={600} c={C.text} lh={1.4}><span style={{color: C.amber, fontWeight: 800}}>winding</span>: work down the tail of the list<br /><span style={{color: C.green, fontWeight: 800}}>unwinding</span>: control comes back</T>
      </In>
      {S.on('q') ? (
        <In at="q" x={980} y={250} w={620} h={150}>
          <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 18, background: rgba(C.amber, 0.1), border: `2px solid ${rgba(C.amber, 0.6)}`, padding: '18px 26px'}}>
            <T s={22} w={800} c={C.amber} style={{letterSpacing: 2, textTransform: 'uppercase'}}>try it</T>
            <div style={{fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.text, marginTop: 8}}>reverse([2,3,4], [1]) = ?</div>
          </div>
        </In>
      ) : null}
      <Ring x={1740} y={325} />
      {ans ? (
        <>
          <Ledges x={140} y={500} climber={rDown} o={S.lin('ans', 10)}
            labels={['([2,3,4], [1])', '([3,4], [2,1])', '([4], [3,2,1])', '([], [4,3,2,1])']}
            res={[null, null, null, rDown >= 2.98 ? '= [4,3,2,1]' : null]} />
          <In at="ans" d={6} x={140} y={420} w={700}><T s={28} w={800} c={C.amber}>reverse: built on the way down</T></In>
        </>
      ) : null}
      {app ? (
        <>
          <Ledges x={1030} y={500} climber={aClimb} o={S.lin('append', 10)}
            labels={['append([2,3,4],[1])', 'append([3,4],[1])', 'append([4],[1])', 'append([],[1])']}
            res={appRes.map((r, i) => (upStep(i) ? '= ' + r : null))} />
          <In at="append" d={6} x={1030} y={420} w={800}><T s={28} w={800} c={C.green}>append: built on the way back</T></In>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0201 Cases replace tests
const LEN_CASES = `fun length([])   = 0
  | length(a::y) = 1 + length(y)`;
export const S0201: React.FC = () => {
  const S = useS();
  const span = btw(S, 'claw', 'append', 0.25), span2 = btw(S, 'claw', 'append', 0.55);
  // claw over [1,2,3]: grabs head at span2
  const grab = ez(S, span2, 24);
  const CX = 1180, CY = 600;
  const vals = [1, 2, 3];
  const app = S.on('append');
  return (
    <>
      <H color={C.teal}>Declaring by cases</H>
      <Listing x={100} y={270} w={820} s={30} code={LEN_CASES} hl={[{at: span, a: 1, b: 1, c: C.teal, until: span2}, {at: span2, a: 2, b: 2, c: C.gold, until: 'append'}]} o={app ? 1 - 0.6 * S.lin('append', 12) : 1} />
      {/* case []: empty tray */}
      <In at={span} x={1060} y={270} w={300} h={170}>
        <div style={{height: '100%', borderRadius: 16, border: `3px solid ${rgba(C.teal, 0.8)}`, background: rgba(C.teal, 0.08), display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8}}>
          <div style={{width: 200, height: 46, borderRadius: 10, border: `2px dashed ${rgba(C.slate, 0.6)}`}} />
          <div style={{fontFamily: MONO, fontSize: 28, color: C.text}}>[]  →  <span style={{color: C.teal, fontWeight: 800}}>0</span></div>
        </div>
      </In>
      {/* claw machine */}
      {S.f >= span ? (
        <div style={{opacity: S.lin(span, 12)}}>
          <div style={{position: 'absolute', left: 1440, top: 270, width: 400, height: 380, borderRadius: 18, border: `3px solid ${rgba(C.gold, 0.6)}`, background: 'linear-gradient(180deg,#151c36,#0d1328)'}} />
          <div style={{position: 'absolute', left: 1440, top: 300, width: 400, height: 6, background: '#6b6f80'}} />
          {(() => {
            const cx = 1500 + 8, drop = S.f < span2 ? interpolate(S.f, [span + 10, span2], [0, 1], CL) : 1 - grab;
            const cy = 306 + drop * 180;
            return (
              <>
                <div style={{position: 'absolute', left: cx + 35, top: 306, width: 4, height: cy - 306, background: '#c9ccd8'}} />
                <svg style={{position: 'absolute', left: cx, top: cy, overflow: 'visible'}} width={80} height={50}>
                  <path d={`M10,0 L40,0 L70,0 M10,0 L${S.f >= span2 ? 18 : 2},40 M70,0 L${S.f >= span2 ? 62 : 78},40`} stroke="#c9ccd8" strokeWidth={6} fill="none" strokeLinecap="round" />
                </svg>
                <Cell x={1490} y={S.f >= span2 ? cy + 26 : 520} v={1} c={C.gold} s={34} />
                {S.f >= span2 + 10 ? <Lab x={1590} y={S.f >= span2 ? cy + 40 : 530} c={C.gold} s={30}><span style={{fontFamily: MONO}}>a</span></Lab> : null}
              </>
            );
          })()}
          {vals.slice(1).map((v, i) => <Cell key={v} x={lerp(1580 + i * 80, 1600 + i * 80 + 40, grab)} y={590} v={v} c={C.teal} s={34} />)}
          {S.f >= span2 + 10 ? <Lab x={1600} y={660} c={C.teal} s={30}><span style={{fontFamily: MONO}}>y</span> = <span style={{fontFamily: MONO}}>[2,3]</span></Lab> : null}
        </div>
      ) : null}
      {app ? (
        <>
          <Listing x={100} y={560} w={860} s={24} title="with a conditional" code={`fun append(x, z) = if null(x) then z\n    else hd(x) :: append(tl(x), z)\nappend([1,2], [3,4,5]);\n> val it = [1,2,3,4,5] : int list`} style={{opacity: S.sp('append')}} />
          <Listing x={990} y={720} w={860} s={24} title="by cases" code={`fun append([], z)   = z\n  | append(a::y, z) = a :: append(y, z)\nappend([1,2], [3,4,5]);\n> val it = [1,2,3,4,5] : int list`} style={{opacity: S.sp('append', 14)}} />
          {S.on('append', 40) ? <In at="append" d={40} x={100} y={880} w={860}><T s={28} w={800} c={C.green}>same input, same result</T></In> : null}
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0202 Application binds tightest
export const S0202: React.FC = () => {
  const S = useS();
  const expr = '3 * succ 4 :: []';
  const s = 64, cw = s * 0.6, X = 200, Y = 420;
  const b = [btw(S, 'brackets', 'error', 0.45), btw(S, 'brackets', 'error', 0.6), btw(S, 'brackets', 'error', 0.75)];
  const brk = (from: number, to: number, lvl: number, col: string, f0: number, lab: string) => {
    if (S.f < f0) return null;
    const p = ez(S, f0, 14);
    const x1 = X + from * cw, x2 = X + to * cw, y = Y + s * 1.3 + lvl * 46;
    return (
      <g key={lab} opacity={p}>
        <path d={`M${x1},${y - 18} L${x1},${y} L${x2},${y} L${x2},${y - 18}`} fill="none" stroke={col} strokeWidth={5} />
        <text x={(x1 + x2) / 2} y={y + 34} textAnchor="middle" fill={col} fontFamily={MONO} fontSize={28} fontWeight={700}>{lab}</text>
      </g>
    );
  };
  const err = S.on('error');
  const PRE = ['application', '*  /  div  mod', '+  -  ^', '::  @', '<  <=  =  <>  >=  >'];
  return (
    <>
      <H color={C.gold}>Application binds tightest</H>
      <In at={0} d={10} x={1340} y={270} w={480}>
        <div style={{borderRadius: 18, border: `2px solid ${rgba(C.slate, 0.4)}`, background: rgba(C.panel2, 0.9), padding: '18px 24px'}}>
          <T s={22} w={800} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase', marginBottom: 8}}>binds · tightest first</T>
          {PRE.map((p, i) => <div key={p} style={{fontFamily: i ? MONO : FONT, fontSize: 26, fontWeight: 700, color: i === 0 ? C.gold : C.text, lineHeight: 1.6}}>{i + 1}. {p}</div>)}
        </div>
      </In>
      <In at={0} d={4} x={100} y={270} w={1200}><T s={28} w={600} c={C.dim}><span style={{fontFamily: MONO, color: C.text}}>f(x)</span> or <span style={{fontFamily: MONO, color: C.text}}>f x</span> · <span style={{fontFamily: MONO, color: C.text}}>f g x</span> = <span style={{fontFamily: MONO, color: C.text}}>(f g) x</span></T></In>
      <Mono x={X} y={Y} s={s} o={err ? 1 - 0.65 * S.lin('error', 12) : S.lin(0, 12, 10)}>{expr}</Mono>
      <Svg style={{opacity: err ? 1 - 0.65 * S.lin('error', 12) : 1}}>
        {brk(4, 10, 0, C.gold, b[0], 'succ 4 = 5')}
        {brk(0, 10, 1, C.teal, b[1], '3 * 5 = 15')}
        {brk(0, 16, 2, C.violet, b[2], '15 :: [] = [15]')}
      </Svg>
      {err ? (
        <>
          <Mono x={X} y={760} s={52}>length 7::[]</Mono>
          <Svg>
            {(() => {
              const cw2 = 52 * 0.6, x1 = X, x2 = X + 8 * cw2, y = 760 + 70, p = S.lin('error', 12, 10);
              return <path d={`M${x1},${y - 14} L${x1},${y} L${x2},${y} L${x2},${y - 14}`} fill="none" stroke={C.red} strokeWidth={5} opacity={p} />;
            })()}
          </Svg>
          <In at="error" d={14} x={X} y={850} w={700}><T s={28} w={800} c={C.red}>length 7 · a list was expected</T></In>
          {S.on('error', 70) ? <In at="error" d={70} x={1000} y={760} w={800}><div style={{fontFamily: MONO, fontSize: 52, fontWeight: 700, color: C.text}}>length(7::[]) <span style={{color: C.green}}>= 1</span></div></In> : null}
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0203 Patterns
const disc = (cx: number, cy: number, r: number, a0: number, a1: number) => {
  const p = (a: number) => [cx + r * Math.cos((a - 90) * Math.PI / 180), cy + r * Math.sin((a - 90) * Math.PI / 180)];
  const [x0, y0] = p(a0), [x1, y1] = p(a1);
  return `M${cx},${cy} L${x0},${y0} A${r},${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1},${y1} Z`;
};
export const S0203: React.FC = () => {
  const S = useS();
  const t1 = btw(S, 'disc', 'nul', 0.35), t2 = btw(S, 'disc', 'nul', 0.55), t3 = btw(S, 'disc', 'nul', 0.72), t4 = btw(S, 'disc', 'nul', 0.85);
  const nul = S.on('nul');
  const CX = 560, CY = 760, R = 190;
  const shade = ez(S, t1, 20);
  const dot1 = ez(S, t3, 16), dot2 = ez(S, t4, 16);
  return (
    <>
      <H color={C.teal}>Patterns</H>
      <In at="disc" d={4} x={100} y={260} w={1720}>
        <div style={{display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap'}}>
          <T s={26} w={600} c={C.dim}>made of variables, constants, tuples, constructors:</T>
          {['[]', 'a::y', '(x, y)', '_'].map(p => <div key={p} style={{padding: '4px 16px', borderRadius: 10, border: `2px solid ${rgba(C.teal, 0.7)}`, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.text}}>{p}</div>)}
          <T s={26} w={600} c={C.dim}>· cases tested in order</T>
        </div>
      </In>
      <Listing x={100} y={330} w={780} s={26} code={`fun head(a::y) = a;\nhead [7];\n> val it = 7 : int\nhead [];`} hl={[{at: t3, a: 2, b: 3, c: C.green, until: t4}, {at: t4, a: 4, b: 4, c: C.red}]} o={S.lin('disc', 12, 10)} />
      <Svg style={{opacity: S.lin('disc', 12, 10)}}>
        <text x={CX} y={CY - R - 20} textAnchor="middle" fill={C.dim} fontFamily={FONT} fontSize={24} fontWeight={700}>all lists</text>
        <path d={disc(CX, CY, R, 0, 320)} fill={rgba(C.gold, 0.08 + 0.35 * shade)} stroke={C.line} strokeWidth={3} />
        <path d={disc(CX, CY, R, 320, 360)} fill={rgba(C.slate, 0.06)} stroke={shade > 0.5 ? C.red : C.line} strokeWidth={3} strokeDasharray={shade > 0.5 ? '8 6' : undefined} />
        <text x={CX - 30} y={CY + 30} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={34} fontWeight={700}>a::y</text>
        <text x={CX + R * 0.62 * Math.cos((340 - 90) * Math.PI / 180)} y={CY + R * 0.62 * Math.sin((340 - 90) * Math.PI / 180) + 10} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={28} fontWeight={700}>[]</text>
        {S.f >= t3 ? <circle cx={lerp(CX + 300, CX + 40, dot1)} cy={lerp(CY - 300, CY + 90, dot1)} r={16} fill={C.green} /> : null}
        {S.f >= t4 ? <circle cx={lerp(CX + 300, CX - 48, dot2)} cy={lerp(CY - 300, CY - R + 28, dot2)} r={16} fill={C.red} /> : null}
      </Svg>
      {shade > 0.5 ? <In at={t2} x={CX - 280} y={CY + R + 22} w={560}><T s={26} w={800} c={C.red} center>warning: match not exhaustive</T></In> : null}
      {S.f >= t3 + 16 ? <In at={t3 + 16} x={CX + R + 30} y={CY + 50} w={300}><T s={28} w={800} c={C.green}>[7] → 7</T></In> : null}
      {S.f >= t4 + 16 ? <In at={t4 + 16} x={CX + R + 30} y={CY - R + 10} w={400}><T s={28} w={800} c={C.red}>[] → exception Match</T></In> : null}
      {nul ? (
        <>
          <Listing x={1060} y={330} w={760} s={26} code={`fun f(nul)  = 0\n  | f(a::y) = 1+f(y);`} style={{opacity: S.sp('nul')}} />
          <Svg>
            {(() => {
              const cx = 1440, cy = 760, r = 180, p = S.ease('nul', 24, 6), p2 = S.ease('nul', 18, 40);
              return (
                <g opacity={S.lin('nul', 10)}>
                  <path d={disc(cx, cy, r, 0, 359.9)} fill={rgba(C.teal, 0.08 + 0.4 * p)} stroke={C.teal} strokeWidth={3} />
                  <text x={cx} y={cy + 12} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={32} fontWeight={700}>nul</text>
                  <text x={cx} y={cy + 52} textAnchor="middle" fill={C.dim} fontFamily={FONT} fontSize={22} fontWeight={700}>a variable: matches every list</text>
                  {p2 > 0 ? <text x={cx} y={cy + r + 52} textAnchor="middle" fill={C.amber} fontFamily={FONT} fontSize={26} fontWeight={800} opacity={p2}>a::y: nothing left to cover · redundant</text> : null}
                </g>
              );
            })()}
          </Svg>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0204 One name per pattern
export const S0204: React.FC = () => {
  const S = useS();
  const L = [1, 1, 2, 3, 1, 1];
  const drop = [btw(S, 'strip', 'dup', 0.45), btw(S, 'strip', 'dup', 0.6)];
  const dup = S.on('dup'), gh = S.on('gh');
  return (
    <>
      <H color={C.violet}>One name per pattern</H>
      <In at="strip" d={4} x={100} y={270} w={1200}><T s={34} w={700} c={C.text}><span style={{fontFamily: MONO}}>strip(1, [1,1,2,3,1,1])</span> <span style={{color: C.dim, fontSize: 28}}>removes the leading 1s</span></T></In>
      {L.map((v, i) => {
        const gone = i < 2 && S.f >= drop[i];
        const p = i < 2 ? ez(S, drop[i], 18) : 0;
        const shift = ez(S, drop[1], 18) * 2 * 90;
        return <Cell key={i} x={150 + i * 90 - (i >= 2 ? shift : 0)} y={360 + (gone ? p * 160 : 0)} v={v} c={i < 2 ? C.amber : C.teal} o={(i < 2 ? 1 - p : 1) * S.lin('strip', 10, 10)} s={32} />;
      })}
      {S.f >= drop[1] + 20 ? <In at={drop[1] + 20} x={600} y={370} w={600}><T s={34} w={800} c={C.green}>= <span style={{fontFamily: MONO}}>[2,3,1,1]</span></T></In> : null}
      {dup ? (
        <>
          <In at="dup" x={100} y={500} w={860} h={200}>
            <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 18, border: `2px solid ${rgba(C.red, 0.6)}`, background: rgba(C.red, 0.06), padding: '20px 28px'}}>
              <div style={{fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.text}}>fun f(<span style={{color: C.red}}>a</span>, <span style={{color: C.red}}>a</span>::y) = f(a, y)</div>
              <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 800, color: C.red, marginTop: 18}}>error: duplicate variable in pattern</div>
              <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim, marginTop: 6}}>a name may appear only once in a pattern</div>
            </div>
          </In>
        </>
      ) : null}
      {gh ? (
        <>
          <Listing x={1000} y={490} w={820} s={23} title="by cases" code={`fun g(a, [])   = []\n  | g(a, b::y) = if a=b then g(a,y) else b::y;\ng(1, [1,1,2,3,1,1]);\n> val it = [2,3,1,1] : int list`} style={{opacity: S.sp('gh')}} />
          <Listing x={1000} y={740} w={820} s={23} title="with conditionals" code={`fun h(a,x) = if null(x) then nil\n  else if a=hd(x) then h(a,tl(x)) else x;\nh(1, [1,1,2,3,1,1]);\n> val it = [2,3,1,1] : int list`} style={{opacity: S.sp('gh', 16)}} />
          {S.on('gh', 50) ? <In at="gh" d={50} x={100} y={760} w={860}><T s={30} w={800} c={C.green}>both work · by cases usually reads better</T></In> : null}
        </>
      ) : null}
    </>
  );
};
