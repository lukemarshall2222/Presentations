// Chapter 2: Introduction to Prolog (S0201–S0206).
import React from 'react';
import {snowFall} from '@remotion/effects/snow-fall';
import {C, FONT, MONO, In, T, H, rgba, useS, Ring, interpolate, CL} from '../kit';
import {ask, session, PROGS, PlListing, Pl1, Fx, Illus, paintPl, lineY, charW, clamp01, lerp} from '../motifs';
import timingJson from '../timing.json';
import {LEAD} from '../timeline.mjs';

const TIMING = timingJson as Record<string, {words: {w: string; s: number}[]}>;
/** The frame (scene-local) of the nth word matching re in a scene's narration: follows the real audio once it exists. */
const wordF = (id: string, re: RegExp, nth = 0) => {
  let k = 0;
  for (const w of TIMING[id].words) if (re.test(w.w) && k++ === nth) return Math.round((w.s + LEAD) * 30) - 2;
  throw new Error(`${id}: no word ${re}`);
};
/** The frame of word i (0-based) of a scene's narration. */
const wordI = (id: string, i: number) => Math.round((TIMING[id].words[i].s + LEAD) * 30) - 2;
type SS = ReturnType<typeof useS>;
const ez = (S: SS, k: number | string, dur = 18) => { const f0 = S.at(k); return interpolate(S.f, [f0, f0 + dur], [0, 1], {...CL, easing: (t: number) => 1 - Math.pow(1 - t, 3)}); };
const Lab: React.FC<{x: number; y: number; c?: string; s?: number; w?: number; center?: boolean; o?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, c = C.dim, s = 24, w, center, o = 1, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: center ? 'center' : undefined, fontFamily: FONT, fontSize: s, fontWeight: 700, color: c, whiteSpace: w ? undefined : 'nowrap', lineHeight: 1.25, opacity: o, ...style}}>{children}</div>
);
const Mono: React.FC<{x: number; y: number; c?: string; s?: number; o?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, c = C.text, s = 34, o = 1, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, fontFamily: MONO, fontSize: s, fontWeight: 700, color: c, whiteSpace: 'pre', opacity: o, ...style}}>{children}</div>
);
/** Reveals listing lines: line i (0-based) appears at frame fr[i] (undefined = always shown). */
const revealer = (S: SS, fr: (number | undefined)[]) => (i: number) => fr[i] === undefined ? 1 : S.f >= (fr[i] as number) ? ez(S, fr[i] as number, 10) : 0;

// ================================================================ the language metro map (S0202–S0204)
// Station positions are layout only; the lines between them come from the link facts.
const STN: Record<string, {x: number; y: number; t: string; side: 'l' | 'r' | 'a' | 'b'}> = {
  fortran: {x: 200, y: 40, t: 'Fortran', side: 'r'},
  algol60: {x: 200, y: 180, t: 'Algol 60', side: 'l'},
  cpl: {x: 420, y: 300, t: 'CPL', side: 'l'},
  bcpl: {x: 420, y: 420, t: 'BCPL', side: 'l'},
  c: {x: 420, y: 540, t: 'C', side: 'l'},
  simula67: {x: 720, y: 180, t: 'Simula 67', side: 'a'},
  cplusplus: {x: 720, y: 540, t: 'C++', side: 'b'},
  smalltalk80: {x: 980, y: 300, t: 'Smalltalk-80', side: 'b'},
};
/** The eight links, computed from the facts in the order they are written. */
const LINKS: [string, string][] = ask(PROGS.links, 'link(A,B)', 20).sols.map(s => [s[0][1], s[1][1]]);
const ekey = (a: string, b: string) => a + '>' + b;
export const mapPos = (name: string, mx: number, my: number, sc: number) => ({x: mx + STN[name].x * sc, y: my + STN[name].y * sc});

type MapProps = {
  x: number; y: number; sc?: number; o?: number;
  draw?: (i: number) => number;                 // draw-on progress of link i (fact order)
  lit?: (a: string, b: string) => number;       // highlight of a link
  litC?: (a: string, b: string) => string;
  stn?: (s: string) => number;                  // highlight of a station
  loops?: number;                               // the zero-length path loop at every station
  badges?: Record<string, {n: string; c: string; o: number}[]>;
  blink?: (s: string) => number;                // an unknown end blinking
  fs?: number;                                  // label size in map units
};
const MetroMap: React.FC<MapProps> = ({x, y, sc = 1, o = 1, draw = () => 1, lit = () => 0, litC = () => C.gold, stn = () => 0, loops = 0, badges = {}, blink = () => 0, fs = 30}) => {
  const shownStn = (s: string) => {
    let v = 0;
    LINKS.forEach(([a, b], i) => { if (a === s || b === s) v = Math.max(v, clamp01(draw(i) * 3)); });
    return v;
  };
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 1200 * sc, height: 640 * sc, opacity: o}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1200, height: 640, transform: `scale(${sc})`, transformOrigin: '0 0'}}>
        <svg width={1200} height={640} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          {LINKS.map(([a, b], i) => {
            const p = draw(i); if (p <= 0) return null;
            const A = STN[a], B = STN[b]; const L = Math.hypot(B.x - A.x, B.y - A.y);
            const h = lit(a, b); const col = h > 0 ? litC(a, b) : C.slate;
            const mx = (A.x + B.x) / 2, my = (A.y + B.y) / 2; const ang = Math.atan2(B.y - A.y, B.x - A.x) * 180 / Math.PI;
            return (
              <g key={ekey(a, b)}>
                {h > 0 ? <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={rgba(col, 0.35 * h)} strokeWidth={30} strokeLinecap="round" /> : null}
                <line x1={A.x} y1={A.y} x2={lerp(A.x, B.x, p)} y2={lerp(A.y, B.y, p)} stroke={h > 0 ? col : rgba(C.slate, 0.8)} strokeWidth={12 + 4 * h} strokeLinecap="round" strokeDasharray={`${L} ${L}`} />
                {p > 0.6 ? <polygon points="12,0 -10,-11 -10,11" fill={h > 0 ? C.bg : '#0d1328'} transform={`translate(${mx},${my}) rotate(${ang})`} opacity={clamp01((p - 0.6) * 3)} /> : null}
              </g>
            );
          })}
          {loops > 0 ? Object.entries(STN).map(([k, s]) => (
            <circle key={k} cx={s.x} cy={s.y - 34} r={14} fill="none" stroke={C.teal} strokeWidth={4} opacity={loops} />
          )) : null}
          {Object.entries(STN).map(([k, s]) => {
            const v = shownStn(k); if (v <= 0) return null; const h = Math.max(stn(k), blink(k));
            return (
              <g key={k} opacity={v}>
                {h > 0 ? <circle cx={s.x} cy={s.y} r={34} fill={rgba(C.gold, 0.3 * h)} /> : null}
                <circle cx={s.x} cy={s.y} r={19} fill="#f4f6ff" stroke={h > 0 ? C.gold : '#0d1328'} strokeWidth={7} />
              </g>
            );
          })}
        </svg>
        {Object.entries(STN).map(([k, s]) => {
          const v = shownStn(k); if (v <= 0) return null;
          const st: React.CSSProperties = s.side === 'r' ? {left: s.x + 34, top: s.y - fs * 0.65} : s.side === 'l' ? {left: s.x - 34, top: s.y - fs * 0.65, transform: 'translateX(-100%)'}
            : s.side === 'a' ? {left: s.x, top: s.y - 34 - fs * 1.25, transform: 'translateX(-50%)'} : {left: s.x, top: s.y + 30, transform: 'translateX(-50%)'};
          return <div key={k} style={{position: 'absolute', ...st, fontFamily: FONT, fontSize: fs, fontWeight: 700, color: stn(k) > 0 ? C.gold : C.text, whiteSpace: 'nowrap', opacity: v}}>{s.t}</div>;
        })}
        {Object.entries(badges).map(([k, bs]) => bs.map((b, j) => {
          const s = STN[k]; if (b.o <= 0) return null;
          const dx = s.side === 'l' ? 30 + j * 56 : s.side === 'r' ? -86 - j * 56 : 30 + j * 56;
          return <div key={k + j} style={{position: 'absolute', left: s.x + dx, top: s.y + (s.side === 'b' ? -66 : 16), width: 46, height: 46, borderRadius: 23, background: b.c, color: C.bg, fontFamily: MONO, fontWeight: 800, fontSize: 26, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: b.o, transform: `scale(${0.6 + 0.4 * b.o})`, boxShadow: '0 6px 16px rgba(0,0,0,0.5)'}}>{b.n}</div>;
        }))}
      </div>
    </div>
  );
};

// ================================================================ S0201 Terms (a printer's type case)
const UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const LOWER = 'abcdefghijklmnopqrstuvwxyz'.split('');
const WOOD = '#8a5a33', WOOD2 = '#5e3b20';
const Sort: React.FC<{x: number; y: number; t: string; c?: string; s?: number; o?: number; bg?: string}> = ({x, y, t, c = C.text, s = 34, o = 1, bg = '#2a3150'}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, padding: '6px 14px', borderRadius: 8, background: `linear-gradient(180deg, ${bg}, #161b31)`, border: `2px solid ${rgba(c, 0.8)}`, boxShadow: '0 8px 18px rgba(0,0,0,0.45)', fontFamily: MONO, fontSize: s, fontWeight: 700, color: c, whiteSpace: 'nowrap'}}>{t}</div>
);
const Drawer: React.FC<{x: number; y: number; w: number; h: number; letters: string[]; cols: number; label: string; c: string; hot?: number; o?: number}> = ({x, y, w, h, letters, cols, label, c, hot = 0, o = 1}) => {
  const rows = Math.ceil(letters.length / cols); const cw = (w - 24) / cols, chh = (h - 54) / rows;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, borderRadius: 12, background: `linear-gradient(180deg, ${WOOD}, ${WOOD2})`, border: `3px solid ${hot > 0 ? c : '#3b2414'}`, boxShadow: hot > 0 ? `0 0 ${24 * hot}px ${rgba(c, 0.55)}` : '0 14px 30px rgba(0,0,0,0.45)'}}>
      <div style={{position: 'absolute', left: 14, top: 8, fontFamily: FONT, fontSize: 24, fontWeight: 800, color: '#f3dfc2', letterSpacing: 2, textTransform: 'uppercase'}}>{label}</div>
      {letters.map((l, i) => (
        <div key={i} style={{position: 'absolute', left: 12 + (i % cols) * cw, top: 44 + Math.floor(i / cols) * chh, width: cw - 6, height: chh - 6, borderRadius: 5, background: '#3a2414', border: '1px solid #2a180c', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 22, fontWeight: 700, color: '#d9c3a3'}}>{l}</div>
      ))}
    </div>
  );
};
export const S0201: React.FC = () => {
  const S = useS();
  const up = S.at('upper');
  const fl = (i: number) => ez(S, up + i * 22, 22);
  // sorts flying from the case (left) to the set lines (right)
  const fly = (i: number, from: [number, number], to: [number, number], t: string, c: string) => {
    const p = fl(i); if (p <= 0) return null;
    return <Sort key={t} x={lerp(from[0], to[0], p)} y={lerp(from[1], to[1], p) - Math.sin(p * Math.PI) * 60} t={t} c={c} />;
  };
  const RX = 1220;
  const stick = S.at('stick');
  const sp = (k: number) => ez(S, stick + k, 16);
  const bl = S.at('blank');
  const gr = S.at('grammar');
  const dimTop = 1 - 0.5 * S.lin('grammar', 12);
  return (
    <>
      <H color={C.gold}>Terms</H>
      {/* the type case */}
      <In at={0} x={0} y={0} from="fade">
        <Drawer x={100} y={270} w={700} h={190} letters={UPPER} cols={13} label="upper case" c={C.gold} hot={S.lin('upper', 10) * (1 - S.lin('stick', 10))} />
        <Drawer x={100} y={478} w={520} h={190} letters={LOWER} cols={9} label="lower case" c={C.text} hot={S.lin('upper', 10) * (1 - S.lin('stick', 10))} />
        <Drawer x={636} y={478} w={164} h={190} letters={'0123456789'.split('')} cols={3} label="figures" c={C.amber} hot={S.lin('upper', 10) * (1 - S.lin('stick', 10))} />
      </In>
      <In at="upper" x={860} y={292} from="fade"><Lab x={0} y={0} c={C.gold}>variables</Lab></In>
      <In at="upper" x={860} y={384} from="fade"><Lab x={0} y={0}>atoms</Lab></In>
      <In at="upper" x={860} y={476} from="fade"><Lab x={0} y={0} c={C.amber}>numbers</Lab></In>
      <div style={{opacity: dimTop}}>
        {fly(0, [400, 520], [RX - 200, 372], 'lisp', C.text)}
        {fly(1, [450, 520], [RX + 20, 372], 'algol60', C.text)}
        {fly(2, [300, 320], [RX - 200, 280], 'X', C.gold)}
        {fly(3, [500, 320], [RX - 60, 280], 'Source', C.gold)}
        {fly(4, [700, 520], [RX - 200, 464], '0', C.amber)}
        {fly(5, [720, 560], [RX - 90, 464], '1972', C.amber)}
      </div>
      {/* the composing stick */}
      {S.on('stick') ? (
        <div style={{opacity: dimTop}}>
          <div style={{position: 'absolute', left: 860, top: 586, width: 520, height: 96, borderRadius: 10, background: 'linear-gradient(180deg, #9aa3b5, #5f6676)', border: '3px solid #3d4250', opacity: sp(0)}} />
          <Sort x={890} y={600} t="link" c={C.blue} o={sp(0)} />
          <Sort x={1010} y={600} t="(" c={C.slate} o={sp(14)} />
          <Sort x={1070} y={600} t="bcpl" c={C.text} o={sp(26)} />
          <Sort x={1190} y={600} t="," c={C.slate} o={sp(26)} />
          <Sort x={1240} y={600} t="c" c={C.text} o={sp(38)} />
          <Sort x={1296} y={600} t=")" c={C.slate} o={sp(14)} />
          <Lab x={890} y={692} c={C.blue} o={sp(52)}>functor</Lab>
          <Lab x={1080} y={692} c={C.text} o={sp(60)}>arguments</Lab>
          <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: sp(60)}} width={1} height={1}>
            <path d="M1070,690 L1070,700 L1280,700 L1280,690" fill="none" stroke={C.dim} strokeWidth={3} />
          </svg>
          <Mono x={1450} y={612} s={32} o={ez(S, wordF('S0201', /^between/), 16)}>{paintPl('=(X,Y)')}</Mono>
          <Mono x={1450} y={660} s={26} c={C.dim} o={ez(S, wordF('S0201', /^between/), 16)}>is written</Mono>
          <Mono x={1640} y={656} s={32} o={ez(S, wordF('S0201', /^between/) + 10, 16)}>{paintPl('X = Y')}</Mono>
        </div>
      ) : null}
      {/* two independent blanks */}
      {S.on('blank') ? (
        <div style={{opacity: dimTop}}>
          <Mono x={1110} y={770} s={38}>
            <span style={{opacity: ez(S, bl, 16)}}>{paintPl('member(K, node(K,')}<span style={{color: C.bg, background: C.teal, borderRadius: 6, padding: '0 6px'}}>_</span>,<span style={{color: C.bg, background: C.violet, borderRadius: 6, padding: '0 6px'}}>_</span>{paintPl(')).')}</span>
          </Mono>
          <Lab x={1110} y={836} c={C.dim} o={ez(S, bl + 30, 16)}>two blanks, each its own unnamed term</Lab>
        </div>
      ) : null}
      {/* the grammar, pinned to the case */}
      {S.on('grammar') ? (
        <div style={{position: 'absolute', left: 100, top: 700, width: 900, opacity: ez(S, gr, 18), transform: `rotate(-1.2deg) translateY(${(1 - ez(S, gr, 18)) * 30}px)`, padding: '18px 26px', borderRadius: 8, background: '#f1ead8', boxShadow: '0 16px 36px rgba(0,0,0,0.5)'}}>
          <div style={{position: 'absolute', left: '48%', top: -10, width: 22, height: 22, borderRadius: 11, background: C.red, boxShadow: '0 3px 6px rgba(0,0,0,0.4)'}} />
          {[['fact', 'term .'], ['rule', 'term :- terms .'], ['query', 'terms .'], ['term', 'number | atom | variable | atom ( terms )'], ['terms', 'term | term , terms']].map(([l, r], i) => (
            <div key={l} style={{fontFamily: MONO, fontSize: 25, fontWeight: 600, color: '#2b2418', lineHeight: 1.45, whiteSpace: 'pre', opacity: ez(S, gr + 6 + i * 8, 12)}}>
              <span style={{color: '#7a4a12'}}>{('⟨' + l + '⟩').padEnd(8)}</span> ::= {r}
            </div>
          ))}
        </div>
      ) : null}
    </>
  );
};

// ================================================================ S0202 A database of links
const Q_GROUND = 'link(cpl,bcpl), link(bcpl,c)';
const Q_TWO = 'link(algol60,L), link(L,M)';
const TWO = ask(PROGS.links, Q_TWO, 10);
export const S0202: React.FC = () => {
  const S = useS();
  const c0 = S.at('consult');
  // each fact lands as the narration names its stations
  // words: 20 Fortran … 23 sixty, 26 C(PL), 30 B(CPL), 35 C, 37 C(++), 44 Simula, 47 C(++), 51 Smalltalk
  const factF = [20, 26, 30, 35, 37, 44, 47, 51].map(i => Math.max(c0 + 20, wordI('S0202', i)));
  const draw = (i: number) => ez(S, factF[i], 20);
  const g = S.at('ground');
  const two = S.at('two');
  const more = S.at('more');
  const ansF = [108, 124, 130, 136].map(i => wordI('S0202', i)); // L is CPL…; Simula; Simula; no.
  const ans = (k: number) => (S.on(ansF[k]) ? 1 : 0);
  const cur = [0, 1, 2].filter(k => S.f >= ansF[k] && (k === 2 ? S.f < ansF[3] : S.f < ansF[k + 1])).pop();
  const route = cur === undefined || !S.on('two') ? null : TWO.sols[cur];
  const routeEdges: [string, string][] = route ? [['algol60', route[0][1]], [route[0][1], route[1][1]]] : [];
  const groundOn = S.on(g + 30) && !S.on('two');
  const gEdge = (a: string, b: string) => {
    if (!groundOn) return 0;
    if (a === 'cpl' && b === 'bcpl') return ez(S, g + 30, 10) * (1 - (S.f > g + 70 ? 0 : 0));
    if (a === 'bcpl' && b === 'c') return ez(S, g + 60, 10);
    return 0;
  };
  const lit = (a: string, b: string) => Math.max(gEdge(a, b), routeEdges.some(([x, y]) => x === a && y === b) ? ez(S, ansF[cur as number], 10) : 0);
  const eith = S.at('either');
  const blink = (s: string) => {
    if (!S.on('either')) return 0;
    const ph = (S.f - eith) % 20 < 10 ? 1 : 0.35;
    const w2 = wordI('S0202', 149);
    if (s === 'bcpl') return 0;
    if (s === 'cpl' && S.f < w2) return ph;
    if (s === 'c' && S.f >= w2) return ph;
    return 0;
  };
  const stn = (s: string) => (S.on('either') && s === 'bcpl' ? 1 : 0);
  // listings
  const dbShow = (i: number) => (S.f >= factF[i] - 6 ? ez(S, factF[i] - 6, 10) : 0);
  const groundTxt = session(PROGS.links, Q_GROUND);
  const twoTxt = session(PROGS.links, Q_TWO, 6);
  const twoLines = twoTxt.split('\n');
  const twoShow = revealer(S, [two, ...ansF.slice(0, twoLines.length - 1)]);
  const eitherTxt = session(PROGS.links, 'link(L, bcpl)', 1, {stop: true}) + '\n' + session(PROGS.links, 'link(bcpl, M)', 1, {stop: true});
  const w2 = wordI('S0202', 149);
  return (
    <>
      <H color={C.blue}>A database of links</H>
      <In at={0} x={100} y={262} from="left">
        <Mono x={0} y={0} s={28} c={C.dim}>{'?- '}<span style={{color: C.text}}>{paintPl('consult(links).')}</span></Mono>
      </In>
      <PlListing x={100} y={316} w={660} s={24} title="links" code={PROGS.links} show={dbShow} />
      {/* query card: the ground query, then the two-hop query */}
      {S.on('ground') && !S.on('two') ? <PlListing x={100} y={656} w={660} s={25} code={groundTxt} show={revealer(S, [g, g + 90])} color={C.teal} /> : null}
      {S.on('two') && !S.on('either') ? <PlListing x={100} y={656} w={660} s={25} code={twoTxt} show={twoShow} color={C.teal} /> : null}
      {S.on('either') ? <PlListing x={100} y={656} w={660} s={25} code={eitherTxt} show={revealer(S, [eith + 30, eith + 60, w2, w2 + 30])} color={C.gold} style={{opacity: ez(S, eith, 12)}} /> : null}
      <MetroMap x={820} y={290} sc={0.88} draw={draw} lit={lit} litC={() => C.gold} blink={blink} stn={stn} />
      {S.on('two') && route ? <Lab x={1060} y={900} c={C.gold} s={28} o={ez(S, ansF[cur as number], 10)}>Algol 60 → {STN[route[0][1]].t} → {STN[route[1][1]].t}</Lab> : null}
      {S.on(ansF[3]) && !S.on('either') ? <Lab x={1060} y={900} c={C.dim} s={28} o={ez(S, ansF[3], 10)}>no more two-stop routes</Lab> : null}
    </>
  );
};

// ================================================================ S0203 Rules that hold for all
const PATHP = PROGS.links + '\n' + PROGS.path;
const PATHS = ask(PATHP, 'path(fortran, M)', 20);
export const S0203: React.FC = () => {
  const S = useS();
  const L1 = 'path(L, L).', L2 = 'path(L, M) :- link(L, X), path(X, M).';
  const s1 = 34, cw = charW(s1);
  const X0 = 100, Y1 = 290, Y2 = 420;
  const r = S.at('rule');
  // head / conditions braces on line 2
  const headEnd = L2.indexOf(':-');
  const pa = S.at('path');
  const loopP = ez(S, wordF('S0203', /^zero/), 16) * (1 - ez(S, wordF('S0203', /^And/), 12));
  // train: fortran -> algol60 (X), then onward dashed
  const tr0 = wordI('S0203', 40) + 4; // "L links to some X"
  const tp = ez(S, tr0, 30);
  const MX = 980, MY = 300, SC = 0.74;
  const A = mapPos('fortran', MX, MY, SC), B = mapPos('algol60', MX, MY, SC);
  const trainOn = S.on(tr0) && !S.on('train');
  const trn = S.at('train');
  const n = PATHS.sols.length;
  const ansF = (i: number) => trn + 12 + i * 20;
  const badges: Record<string, {n: string; c: string; o: number}[]> = {};
  let cppCount = 0;
  PATHS.sols.forEach((s, i) => {
    const st = s[0][1]; const isCpp = st === 'cplusplus';
    const col = isCpp ? (cppCount++ === 0 ? C.teal : C.amber) : C.gold;
    (badges[st] = badges[st] || []).push({n: String(i + 1), c: col, o: ez(S, ansF(i), 10)});
  });
  // the two routes into C++, traced in the order the answers find them
  const cppIdx = PATHS.sols.map((s, i) => (s[0][1] === 'cplusplus' ? i : -1)).filter(i => i >= 0);
  const route1 = new Set(['fortran>algol60', 'algol60>cpl', 'cpl>bcpl', 'bcpl>c', 'c>cplusplus']);
  const route2 = new Set(['fortran>algol60', 'algol60>simula67', 'simula67>cplusplus']);
  const r1 = S.on('train') ? ez(S, ansF(cppIdx[0]), 12) : 0, r2 = S.on('train') ? ez(S, ansF(cppIdx[1]), 12) : 0;
  const lit = (a: string, b: string) => {
    const k = ekey(a, b);
    if (trainOn && k === 'fortran>algol60') return tp;
    if (route2.has(k) && r2 > 0 && !route1.has(k)) return r2;
    if (route1.has(k)) return r1;
    return 0;
  };
  const litC = (a: string, b: string) => (route1.has(ekey(a, b)) ? C.teal : C.amber);
  const ansTxt = session(PATHP, 'path(fortran, M)', 12);
  const ansLines = ansTxt.split('\n');
  const q = S.at('quant');
  const tag = (col: number, line: 1 | 2, t: string, c: string, d: number) => (
    <Lab x={X0 + col * cw + cw / 2} y={(line === 1 ? Y1 : Y2) + 52} c={c} s={23} o={ez(S, d, 12)} style={{transform: 'translateX(-50%)'}}>▲ {t}</Lab>
  );
  return (
    <>
      <H color={C.teal}>Rules that hold for all</H>
      <Pl1 x={X0} y={Y1} t={L1} s={s1} o={ez(S, r, 14)} />
      <Pl1 x={X0} y={Y2} t={L2} s={s1} o={ez(S, r + 6, 14)} />
      {/* head and conditions */}
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: ez(S, wordF('S0203', /^head,/), 12) * (1 - ez(S, 'quant', 10))}} width={1} height={1}>
        <path d={`M${X0},${Y2 - 12} L${X0},${Y2 - 22} L${X0 + (headEnd - 1) * cw},${Y2 - 22} L${X0 + (headEnd - 1) * cw},${Y2 - 12}`} fill="none" stroke={C.blue} strokeWidth={3} />
        <path d={`M${X0 + (headEnd + 3) * cw},${Y2 - 12} L${X0 + (headEnd + 3) * cw},${Y2 - 22} L${X0 + L2.length * cw - cw},${Y2 - 22} L${X0 + L2.length * cw - cw},${Y2 - 12}`} fill="none" stroke={C.violet} strokeWidth={3} opacity={ez(S, wordF('S0203', /^conditions;/), 12) / Math.max(0.001, ez(S, wordF('S0203', /^head,/), 12))} />
      </svg>
      <Lab x={X0} y={Y2 - 58} c={C.blue} s={22} o={ez(S, wordF('S0203', /^head,/), 12) * (1 - ez(S, 'quant', 10))}>head</Lab>
      <Lab x={X0 + (headEnd + 3) * cw} y={Y2 - 58} c={C.violet} s={22} o={ez(S, wordF('S0203', /^conditions;/), 12) * (1 - ez(S, 'quant', 10))}>conditions</Lab>
      {/* answers */}
      {S.on('train') ? <PlListing x={X0} y={520} w={640} s={21} code={ansTxt} show={revealer(S, [trn, ...ansLines.slice(1).map((_, i) => (i < n ? ansF(i) : ansF(n - 1) + 20))])} color={C.gold} /> : null}
      {/* quantifier reading */}
      {S.on('quant') ? (
        <>
          {tag(5, 1, 'for all', C.gold, q)}
          {tag(5, 2, 'for all', C.gold, q + 6)}
          {tag(8, 2, '', C.gold, q + 6)}
          {tag(L2.indexOf('X'), 2, 'there exists', C.teal, wordF('S0203', /^"there/))}
        </>
      ) : null}
      {/* the map */}
      {S.on('path') ? (
        <>
          <MetroMap x={MX} y={MY} sc={SC} o={ez(S, pa, 16)} loops={loopP} lit={lit} litC={litC} badges={badges} stn={s => (trainOn && s === 'fortran' ? 1 : 0)} />
          {trainOn ? (
            <>
              <div style={{position: 'absolute', left: lerp(A.x, B.x, tp) - 30, top: lerp(A.y, B.y, tp) - 18, width: 60, height: 36, borderRadius: 10, background: C.teal, boxShadow: `0 0 18px ${rgba(C.teal, 0.7)}`}} />
              <Lab x={B.x - 120} y={B.y + 28} c={C.teal} s={26} o={tp}>X</Lab>
              <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
                <path d={`M${B.x + 10},${B.y + 10} Q${B.x + 120},${B.y + 160} ${B.x + 240},${B.y + 200}`} fill="none" stroke={C.teal} strokeWidth={4} strokeDasharray="10 10" opacity={ez(S, tr0 + 30, 14)} />
              </svg>
              <Lab x={B.x + 120} y={B.y + 210} c={C.teal} s={24} o={ez(S, tr0 + 30, 14)}>then a path from X to M</Lab>
            </>
          ) : null}
        </>
      ) : null}
      {S.on('train') ? <Lab x={MX + 90} y={MY + 520} c={C.dim} s={24} o={ez(S, ansF(n - 1), 12)}>{n} answers · C++ twice, one per route</Lab> : null}
    </>
  );
};

// ================================================================ S0204 If I can't prove it… (pause beat 1)
const LNP = PROGS.links + '\n' + PROGS.not;
const PAIRS = ask(LNP, 'link(L,N), link(M,N), not(L=M)', 10);
const FIRST = ask(LNP, 'link(L,N), link(M,N)', 1);
export const S0204: React.FC = () => {
  const S = useS();
  const q = S.at('question');
  const gone = 1 - S.lin('question', 10);       // everything before the question clears for the countdown
  const GX = 1340, GY = 540, GR = 320;           // the snow globe
  const g0 = wordF('S0204', /^Scheme\?/) + 4;    // the search shakes the globe
  const shake = S.f >= g0 && S.f < g0 + 50 ? Math.sin((S.f - g0) * 0.9) * 5 * (1 - (S.f - g0) / 50) : 0;
  const snowT = clamp01((S.f - g0) / 30 / 10) * 10;
  const snowO = S.f < g0 ? 0 : interpolate(S.f, [g0, g0 + 10, g0 + 110, g0 + 150], [0, 1, 1, 0], CL);
  const FW = 640, FX = Math.round(GX - FW / 2), FY = Math.round(GY - FW / 2);
  const MSC = 0.5, MX = 20, MY = 170;          // the map inside the globe (globe-local)
  const fort = mapPos('fortran', FX + MX, FY + MY, MSC);
  const cnode = mapPos('c', FX + MX, FY + MY, MSC), sim = mapPos('simula67', FX + MX, FY + MY, MSC);
  const pr = S.at('pairs');
  const addF = wordF('S0204', /^Add/);
  const roundF = wordF('S0204', /^round,/);
  const noF = wordF('S0204', /^no\.$/, 0);
  const lMpos = () => {
    if (S.f < addF + 20) return {L: fort, M: fort};
    const p = ez(S, addF + 20, 20);
    const sw = ez(S, roundF - 6, 16);
    const L1 = {x: lerp(fort.x, cnode.x, p), y: lerp(fort.y, cnode.y, p)}, M1 = {x: lerp(fort.x, sim.x, p), y: lerp(fort.y, sim.y, p)};
    return {L: {x: lerp(L1.x, M1.x, sw), y: lerp(L1.y, M1.y, sw)}, M: {x: lerp(M1.x, L1.x, sw), y: lerp(M1.y, L1.y, sw)}};
  };
  const tok = lMpos();
  const intoCpp = (a: string, b: string) => (S.f >= addF + 30 && b === 'cplusplus' && (a === 'c' || a === 'simula67') ? ez(S, addF + 30, 12) : 0);
  const firstTxt = session(LNP, 'link(L,N), link(M,N)', 1, {stop: true});
  const pairsTxt = session(LNP, 'link(L,N), link(M,N), not(L=M)', 6);
  const pl = pairsTxt.split('\n');
  const ans = S.at('answer');
  // the answer: two blank tokens snap together
  const snap = ez(S, ans + 40, 18);
  return (
    <>
      <H color={C.red}>If I can't prove it…</H>
      <div style={{opacity: gone}}>
        <PlListing x={100} y={280} w={720} s={26} code={session(PROGS.links, 'link(lisp, scheme)')} show={revealer(S, [undefined, wordF('S0204', /^No\.$/, 0)])} color={C.red} />
        <Lab x={100} y={400} c={C.red} s={28} o={ez(S, wordF('S0204', /^couldn't/), 12)}>no: can't prove it</Lab>
        <Lab x={100} y={446} w={720} c={C.dim} s={25} o={ez(S, 'not', 12)}>not(P) succeeds when P can't be proved</Lab>
        {S.on('pairs') ? <PlListing x={100} y={520} w={760} s={23} code={firstTxt} color={C.gold} style={{opacity: ez(S, pr, 12) * (1 - ez(S, addF, 10))}} /> : null}
        {S.on(addF) ? <PlListing x={100} y={520} w={760} s={23} code={pairsTxt} color={C.teal} show={revealer(S, [addF, addF + 40, roundF, noF])} style={{opacity: ez(S, addF, 12)}} /> : null}
        {/* the snow globe: the closed world */}
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `rotate(${shake}deg)`, transformOrigin: `${GX}px ${GY + GR}px`}}>
          <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
            <path d={`M${GX - 210},${GY + GR - 30} L${GX - 250},${GY + GR + 90} L${GX + 250},${GY + GR + 90} L${GX + 210},${GY + GR - 30} Z`} fill={WOOD} stroke="#3b2414" strokeWidth={4} />
          </svg>
          <div style={{position: 'absolute', left: FX, top: FY, width: FW, height: FW, borderRadius: '50%', overflow: 'hidden', background: 'radial-gradient(circle at 40% 35%, #1d2a52, #0b1124 75%)'}}>
            <Fx w={FW} h={FW} effects={snowO > 0 ? [snowFall({time: snowT, opacity: snowO, flakes: 2200, size: 7, speed: 140, wind: 60, seed: 11})] : []}>
              <MetroMap x={MX} y={MY} sc={MSC} fs={46} lit={intoCpp} litC={() => C.teal} />
            </Fx>
          </div>
          <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
            <circle cx={GX} cy={GY} r={FW / 2} fill="none" stroke="rgba(210,235,255,0.7)" strokeWidth={5} />
            <path d={`M${GX - 200},${GY - 120} A ${FW / 2 - 30} ${FW / 2 - 30} 0 0 1 ${GX - 60},${GY - 238}`} fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth={10} strokeLinecap="round" />
          </svg>
          <Lab x={GX - 60} y={GY + GR + 104} c={C.dim} s={22}>the database</Lab>
        </div>
        {/* outside the glass */}
        {['Lisp', 'Scheme'].map((t, i) => (
          <React.Fragment key={t}>
            <div style={{position: 'absolute', left: i === 0 ? GX - GR - 90 : GX + GR + 50, top: GY + 140, width: 34, height: 34, borderRadius: 17, background: '#f4f6ff', border: `7px solid ${C.dim}`, opacity: 0.8}} />
            <Lab x={i === 0 ? GX - GR - 120 : GX + GR + 20} y={GY + 186} c={C.dim} s={26}>{t}</Lab>
          </React.Fragment>
        ))}
        {/* L and M tokens */}
        {S.on(wordF('S0204', /^First/)) ? (['L', 'M'] as const).map((k, i) => (
          <div key={k} style={{position: 'absolute', left: tok[k].x - 24 + (k === 'M' && S.f < addF + 20 ? 44 : 0), top: tok[k].y - 24, width: 48, height: 48, borderRadius: 24, background: k === 'L' ? C.gold : C.violet, color: C.bg, fontFamily: MONO, fontSize: 28, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: ez(S, wordF('S0204', /^First/) + i * 6, 10), boxShadow: '0 6px 14px rgba(0,0,0,0.5)'}}>{k}</div>
        )) : null}
        <Lab x={fort.x + 80} y={fort.y - 64} c={C.gold} s={24} o={ez(S, wordI('S0204', 70), 10) * (1 - ez(S, addF, 10))}>the same language</Lab>
      </div>
      {/* the countdown: only the reordered query and the question */}
      <In at="question" x={100} y={330} from="fade">
        <PlListing x={0} y={0} w={1000} s={34} code={session(LNP, 'not(L=M), link(L,N), link(M,N)')} color={C.amber} show={revealer(S, [undefined, ans])} />
      </In>
      <In at="question" x={100} y={500} from="fade"><T s={44} w={700}>What does Prolog answer?</T></In>
      <Ring x={1500} y={560} />
      {S.on('answer') ? (
        <>
          {(['L', 'M'] as const).map((k, i) => {
            const x0 = i === 0 ? 1280 : 1600, xm = 1440;
            const x = lerp(x0, xm + (i === 0 ? -30 : 30), snap);
            return <div key={k} style={{position: 'absolute', left: x - 44, top: 620, width: 88, height: 88, borderRadius: 44, border: `4px dashed ${k === 'L' ? C.gold : C.violet}`, background: rgba(k === 'L' ? C.gold : C.violet, 0.12), color: C.text, fontFamily: MONO, fontSize: 36, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: ez(S, ans + 10, 12)}}>{k}</div>;
          })}
          <Lab x={1240} y={740} c={C.dim} s={25} o={ez(S, ans + 10, 12)}>unknown, unknown</Lab>
          <Lab x={1250} y={540} c={C.green} s={30} o={snap}>L = M succeeds</Lab>
          <Lab x={100} y={600} w={1000} c={C.text} s={32} o={ez(S, wordF('S0204', /^So$/), 14)}>Unknowns can be made equal, so <span style={{color: C.green}}>L = M</span> succeeds and <span style={{color: C.red}}>not(L=M)</span> fails.</Lab>
          <Lab x={100} y={720} w={1000} c={C.gold} s={32} o={ez(S, wordF('S0204', /^Use$/), 14)}>Rule of thumb: use not on values that are already known.</Lab>
        </>
      ) : null}
    </>
  );
};

// ================================================================ S0205 Unification (fill-in-the-blank forms)
type Slot = {t?: string; blank?: string; fill?: string; fillO?: number; bad?: string; badO?: number; c?: string};
/** A paper form: functor( slot, slot ), where a slot is printed text or a labelled blank that can be filled. */
const Form: React.FC<{x: number; y: number; fn: string; slots: Slot[]; o?: number; red?: number; ok?: number; tie?: number; s?: number}> = ({x, y, fn, slots, o = 1, red = 0, ok = 0, tie = 0, s = 34}) => {
  const bw = s * 4.2;
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: o, padding: '22px 26px 30px', borderRadius: 10, background: '#f1ead8', border: `4px solid ${red > 0 ? rgba(C.red, red) : ok > 0 ? rgba(C.green, ok) : 'transparent'}`, boxShadow: '0 14px 30px rgba(0,0,0,0.45)', display: 'flex', alignItems: 'flex-end', fontFamily: MONO, fontSize: s, fontWeight: 700, color: '#2b2418', whiteSpace: 'nowrap', position: 'absolute'} as React.CSSProperties}>
      <span style={{color: '#1f4f9a'}}>{fn}</span>(
      {slots.map((sl, i) => (
        <React.Fragment key={i}>
          {i > 0 ? <span>,&nbsp;</span> : null}
          {sl.blank !== undefined ? (
            <span style={{position: 'relative', display: 'inline-block', minWidth: bw, textAlign: 'center', borderBottom: `3px solid ${sl.c || '#7a4a12'}`}}>
              <span style={{position: 'absolute', left: 0, right: 0, top: s * 1.05, fontFamily: FONT, fontSize: s * 0.55, color: sl.c || '#7a4a12', textAlign: 'center'}}>{sl.blank}</span>
              <span style={{opacity: sl.fillO ?? 0, color: '#1d6b3a'}}>{sl.fill ?? ''}</span>
              {sl.bad ? <span style={{position: 'absolute', left: 0, right: 0, top: -s * 1.05, color: C.red, opacity: sl.badO ?? 0, textDecoration: 'line-through'}}>{sl.bad}</span> : null}
              &nbsp;
            </span>
          ) : <span style={{display: 'inline-block', minWidth: sl.t && sl.t.length < 3 ? bw : undefined, textAlign: 'center'}}>{sl.t}</span>}
        </React.Fragment>
      ))}
      )
      {tie > 0 ? <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
        <path d={`M${26 + s * 0.6 * (fn.length + 1) + bw / 2},${s * 2.4} Q${26 + s * 0.6 * (fn.length + 1) + bw + s * 0.6},${s * 3.6} ${26 + s * 0.6 * (fn.length + 3) + bw * 1.5},${s * 2.4}`} fill="none" stroke={C.violet} strokeWidth={3} strokeDasharray="8 7" opacity={tie} />
      </svg> : null}
    </div>
  );
};
const FQ = ask('', 'f(X,b) = f(a,Y)');
const G1 = ask('', 'g(X,X) = g(a,a)');
const G2 = ask('', 'g(X,X) = g(h(b),h(b))');
const G3 = ask('', 'g(X,X) = g(a,b)');
const IDQ = ask(PROGS.identity, 'identity(f(X,b), f(a,Y))');
const val = (a: ReturnType<typeof ask>, v: string) => (a.sols[0] || []).find(s => s[0] === v)?.[1] ?? '?';
export const S0205: React.FC = () => {
  const S = useS();
  const fo = S.at('forms'), fi = S.at('fill'), ti = S.at('tied'), cl = S.at('clash'), id = S.at('identity');
  const slide = ez(S, fi, 22);
  const filled = ez(S, fi + 22, 12);
  const dimRow1 = 1 - 0.55 * S.lin('tied', 10);
  const dimRow2 = 1 - 0.55 * S.lin('identity', 10);
  return (
    <>
      <H color={C.violet}>Unification</H>
      {/* row 1: f(X,b) = f(a,Y) */}
      <div style={{opacity: dimRow1}}>
        <PlListing x={100} y={270} w={640} s={28} code={session('', 'f(X,b) = f(a,Y)', 1, {stop: true})} show={revealer(S, [undefined, fi + 34])} color={C.violet} style={{opacity: ez(S, fo, 12)}} />
        {S.f < fi + 22 ? (
          <>
            <Form x={820} y={262} fn="f" o={ez(S, fo, 14)} slots={[{blank: 'X', c: C.amber}, {t: 'b'}]} />
            <Form x={lerp(1330, 820, slide)} y={262} fn="f" o={ez(S, fo + 8, 14) * (1 - 0.45 * slide)} slots={[{t: 'a'}, {blank: 'Y', c: C.amber}]} />
          </>
        ) : (
          <Form x={820} y={262} fn="f" ok={ez(S, fi + 34, 10)} slots={[{blank: 'X', fill: val(FQ, 'X'), fillO: filled, c: C.amber}, {blank: 'Y', fill: val(FQ, 'Y'), fillO: filled, c: C.amber}]} />
        )}
        <Lab x={830} y={410} c={C.green} s={26} o={ez(S, fi + 40, 12)}>both read f({val(FQ, 'X')},{val(FQ, 'Y')}): the common instance</Lab>
      </div>
      {/* row 2: g(X,X) laid over three terms */}
      {S.on('tied') ? (
        <div style={{opacity: dimRow2}}>
          <Pl1 x={100} y={530} t="g(X,X)" s={30} o={ez(S, ti, 12)} />
          <Lab x={100} y={580} c={C.violet} s={23} o={ez(S, ti, 12)}>one variable, tied twice</Lab>
          {[{t: 'g(a,a)', a: G1, x: 470, f: ti + 10}, {t: 'g(h(b),h(b))', a: G2, x: 980, f: ti + 40}].map((r, k) => (
            <React.Fragment key={r.t}>
              <Form x={r.x} y={500} fn="g" s={26} tie={1} o={ez(S, r.f, 12)} ok={ez(S, r.f + 20, 10)} slots={[{blank: 'X', fill: val(r.a, 'X'), fillO: ez(S, r.f + 14, 10), c: C.violet}, {blank: 'X', fill: val(r.a, 'X'), fillO: ez(S, r.f + 14, 10), c: C.violet}]} />
              <Lab x={r.x + 10} y={640} c={C.green} s={22} o={ez(S, r.f + 20, 10)}>over {r.t}: instance</Lab>
            </React.Fragment>
          ))}
          {S.on('clash') ? (
            <>
              <Form x={1490} y={500} fn="g" s={26} tie={1} o={ez(S, cl, 12)} red={ez(S, cl + 26, 10)} slots={[{blank: 'X', fill: 'a', fillO: ez(S, cl + 10, 10), c: C.violet}, {blank: 'X', fill: 'a', fillO: ez(S, cl + 18, 10), bad: 'b', badO: ez(S, cl + 26, 10), c: C.violet}]} />
              <Lab x={1500} y={640} c={C.red} s={22} o={ez(S, cl + 26, 10)}>over g(a,b): {G3.sols.length ? 'unifies' : 'no'}</Lab>
            </>
          ) : null}
        </div>
      ) : null}
      {/* row 3: identity(Z,Z) */}
      {S.on('identity') ? (
        <>
          <PlListing x={100} y={720} w={640} s={24} code={PROGS.identity + '\n' + session(PROGS.identity, 'identity(f(X,b), f(a,Y))', 1, {stop: true})} show={revealer(S, [undefined, id + 10, id + 70])} color={C.violet} style={{opacity: ez(S, id, 12)}} />
          <Form x={820} y={730} fn="identity" s={28} tie={1} o={ez(S, id, 12)} ok={ez(S, id + 70, 10)} slots={[
            {blank: 'Z', fill: S.f < id + 56 ? 'f(X,b)' : `f(${val(IDQ, 'X')},b)`, fillO: ez(S, id + 20, 12), c: C.violet},
            {blank: 'Z', fill: S.f < id + 56 ? 'f(a,Y)' : `f(a,${val(IDQ, 'Y')})`, fillO: ez(S, id + 32, 12), c: C.violet},
          ]} />
          <Lab x={830} y={880} c={C.green} s={24} o={ez(S, id + 70, 12)}>tied: each fills the other's blank, X = {val(IDQ, 'X')}, Y = {val(IDQ, 'Y')}</Lab>
        </>
      ) : null}
    </>
  );
};

// ================================================================ S0206 = is not arithmetic
const ISQ = ask('', 'X is 2+3');
export const S0206: React.FC = () => {
  const S = useS();
  const te = S.at('term'), ca = S.at('calc'), cl = S.at('clash');
  const code = [session('', 'X = 2+3', 1, {stop: true}), session('', 'X is 2+3', 1, {stop: true}), session('', 'X is 2+3, X = 5', 1, {stop: true}), session('', 'X is 2+3, X = 2+3', 1, {stop: true})].join('\n');
  const show = revealer(S, [te, te + 30, ca, ca + 30, ca + 50, ca + 80, cl, cl + 50]);
  const five = val(ISQ, 'X');
  const BX = 1130, BY = 330;            // X's box
  const tree = (x: number, y: number, o: number, c = C.violet) => (
    <div style={{position: 'absolute', left: x, top: y, opacity: o}}>
      <svg width={180} height={150} style={{overflow: 'visible'}}>
        <line x1={90} y1={34} x2={40} y2={110} stroke={c} strokeWidth={4} />
        <line x1={90} y1={34} x2={140} y2={110} stroke={c} strokeWidth={4} />
        <circle cx={90} cy={34} r={30} fill={C.panel2} stroke={c} strokeWidth={4} />
        <circle cx={40} cy={114} r={26} fill={C.panel2} stroke={c} strokeWidth={3} />
        <circle cx={140} cy={114} r={26} fill={C.panel2} stroke={c} strokeWidth={3} />
        <text x={90} y={46} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={34} fill={C.violet}>+</text>
        <text x={40} y={125} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={30} fill={C.amber}>2</text>
        <text x={140} y={125} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={30} fill={C.amber}>3</text>
      </svg>
    </div>
  );
  const inCalc = ez(S, ca + 6, 20);
  const dropFive = ez(S, ca + 40, 18);
  const lower = ez(S, cl + 40, 22);
  const mismatch = ez(S, cl + 62, 10);
  const termHere = S.f < ca;                        // during {term}, X holds the tree
  return (
    <>
      <H color={C.amber}>= is not arithmetic</H>
      <PlListing x={100} y={290} w={760} s={30} code={code} show={show} color={C.amber} />
      {/* X's box */}
      <In at="term" x={BX} y={BY} from="fade">
        <div style={{position: 'absolute', left: 0, top: 0, width: 260, height: 240, borderRadius: 18, border: `4px solid ${mismatch > 0 ? C.red : C.gold}`, background: rgba(C.gold, 0.08), boxShadow: mismatch > 0 ? `0 0 26px ${rgba(C.red, 0.6 * mismatch)}` : undefined}} />
        <Lab x={14} y={-40} c={C.gold} s={30}>X</Lab>
      </In>
      {termHere ? tree(BX + 40, BY + 50, ez(S, te + 40, 16)) : null}
      {S.on(te + 40) && termHere ? <Lab x={BX - 10} y={BY + 260} c={C.violet} s={24} o={ez(S, te + 50, 12)}>the term 2+3, untouched</Lab> : null}
      {/* the pocket calculator */}
      {S.on('calc') ? (
        <div style={{position: 'absolute', left: 1500, top: 300, width: 300, height: 420, borderRadius: 26, background: 'linear-gradient(180deg, #3a4260, #232a42)', border: '3px solid #12172a', boxShadow: '0 20px 40px rgba(0,0,0,0.5)', opacity: ez(S, ca, 14) * (1 - 0.5 * S.lin('clash', 10))}}>
          <div style={{position: 'absolute', left: 24, top: 26, width: 252, height: 86, borderRadius: 10, background: '#a9c49a', border: '3px solid #12172a', fontFamily: MONO, fontSize: 52, fontWeight: 700, color: '#1d2a18', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', paddingRight: 18, boxSizing: 'border-box'}}>{inCalc < 1 ? '2+3' : five}</div>
          {['7', '8', '9', '4', '5', '6', '1', '2', '3', '0', '+', '='].map((k, i) => (
            <div key={k} style={{position: 'absolute', left: 24 + (i % 3) * 86, top: 132 + Math.floor(i / 3) * 68, width: 76, height: 58, borderRadius: 10, background: k === '=' ? C.amber : '#59617f', fontFamily: MONO, fontSize: 28, fontWeight: 700, color: k === '=' ? C.bg : C.text, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: k === '=' && inCalc > 0 && inCalc < 1 ? 0.5 : 1}}>{k}</div>
          ))}
          <Lab x={86} y={430} c={C.amber} s={28}>is</Lab>
        </div>
      ) : null}
      {/* 5 drops into X */}
      {S.on(ca + 40) ? (
        <div style={{position: 'absolute', left: lerp(1580, BX + 80, dropFive), top: lerp(330, BY + 80, dropFive), width: 100, height: 100, borderRadius: 50, background: C.panel2, border: `4px solid ${C.amber}`, fontFamily: MONO, fontSize: 52, fontWeight: 800, color: C.amber, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{five}</div>
      ) : null}
      {/* the clash: the tree 2+3 lowered over the leaf 5 */}
      {S.on('clash') ? (
        <>
          {tree(BX + 40, lerp(BY - 260, BY + 30, lower), ez(S, cl + 30, 12), mismatch > 0 ? C.red : C.violet)}
          <Lab x={BX - 30} y={BY + 270} w={420} c={C.red} s={28} o={mismatch}>a tree is not a leaf: no</Lab>
        </>
      ) : null}
    </>
  );
};
