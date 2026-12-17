// Chapter 3: functors close the gaps (S0301 underlines, S0302 parameter signatures + the toy run, S0303 applying it, pause 4).
import React from 'react';
import {C, FONT, MONO, H, rgba, useS, Ring} from '../kit';
import {SmlListing, ModShape, Lab, Mono, Mark, Illus, ez, lerp, clamp01, paintSml, smlLine, lineY, colX} from '../motifs';
import {OTABLE, SYMTBLFCT, INTMAPSIG, VALSIG, SYMSIG, UPDATE, MYTBL, MYTBL_SIG, lines} from '../code';
import {STEPS, RUN, T4, trace, real, SQRT_PI} from '../symtbl';
import {Question, wordF, BucketRow, BucketPairs, bucketGeo, slotXY, ModBox} from './common';

// ================================================================ S0301 Free identifiers
const FS = 24, LH = FS * 1.42;
const FL = lines(SYMTBLFCT);              // the functor, 17 lines
const OL = lines(OTABLE);                 // signature OTable = sig ... end
const STR_SIDE = ['structure SymTbl =', ...FL.slice(10)]; // SymTbl as written beside OTable
const NAMES = ['IntMap', 'Val', 'Sym'] as const;
const NC: Record<string, string> = {IntMap: C.amber, Val: C.gold, Sym: C.teal};
/** One line with every use of IntMap., Val., Sym. underlined: dashed red while free, solid green once bound. */
const UnderLine: React.FC<{t: string; bound: (n: string) => number; show: number}> = ({t, bound, show}) => {
  const parts: React.ReactNode[] = [];
  let i = 0, k = 0;
  const re = /\b(IntMap|Val|Sym)\./g; let m: RegExpExecArray | null;
  while ((m = re.exec(t))) {
    if (m.index > i) parts.push(<span key={k++}>{paintSml(t.slice(i, m.index))}</span>);
    const b = bound(m[1]);
    parts.push(<span key={k++} style={{borderBottom: `${3}px ${b > 0.5 ? 'solid' : 'dashed'} ${b > 0.5 ? C.green : rgba(C.red, show)}`, paddingBottom: 1}}>{paintSml(m[1])}</span>);
    i = m.index + m[1].length;
  }
  if (i < t.length) parts.push(<span key={k++}>{paintSml(t.slice(i))}</span>);
  return <>{parts}</>;
};
export const S0301: React.FC = () => {
  const S = useS();
  const fU = S.at('under'), fF = S.at('fct'), fB = S.at('bound');
  const fP = [S.at('p1'), S.at('p2'), S.at('p3')];
  const und = S.on('under') ? ez(S, fU, 12) : 0;
  const mv = S.on('fct') ? ez(S, fF, 30) : 0;
  const bound = (n: string) => { const j = NAMES.indexOf(n as any); return S.on(fP[j]) ? ez(S, fP[j] + 4, 8) : 0; };
  const X0 = 90, Y0 = 236;                       // the functor listing, final
  const SX = {o: 90, s: 880}, SY = 300;           // side by side
  const fy = (i: number) => Y0 + 14 + i * LH;     // final line top
  const row = (key: string, t: string, x0: number, y0: number, x1: number, y1: number, op = 1) => (
    <div key={key} style={{position: 'absolute', left: lerp(x0, x1, mv), top: lerp(y0, y1, mv), fontFamily: MONO, fontSize: FS, fontWeight: 500, whiteSpace: 'pre', lineHeight: 1.42, opacity: op}}>
      <UnderLine t={t} bound={bound} show={und} />
    </div>
  );
  const cw = FS * 0.6;
  return (
    <>
      <H>Free identifiers</H>
      {/* the card behind the final listing */}
      <div style={{position: 'absolute', left: X0 - 20, top: Y0, width: 970, height: FL.length * LH + 28, borderRadius: 18, background: '#0d1328', border: `2px solid ${rgba(C.violet, 0.5)}`, opacity: mv}} />
      {/* OTable: header fades; sig … end moves into the result signature (indented 2) */}
      {OL.map((t, i) => i === 0
        ? row('o0', t, SX.o, SY, SX.o, SY, 1 - mv)
        : row('o' + i, (i === OL.length - 1 ? 'end' : t), SX.o, SY + i * LH, X0 + 2 * cw, fy(i + 3)))}
      {S.on('fct') ? <div style={{position: 'absolute', left: X0 + 2 * cw + 3 * cw, top: fy(9), fontFamily: MONO, fontSize: FS, whiteSpace: 'pre', lineHeight: 1.42, opacity: ez(S, fF + 20, 10)}}>{paintSml(' =')}</div> : null}
      {/* SymTbl: header fades; struct … end moves into the body */}
      {STR_SIDE.map((t, i) => i === 0
        ? row('s0', t, SX.s, SY, SX.s, SY, 1 - mv)
        : row('s' + i, t, SX.s, SY + i * LH, X0, fy(i + 9)))}
      {/* the header writes above, a parameter line at a time */}
      {S.on('fct') ? (
        <>
          <div style={{position: 'absolute', left: X0, top: fy(0), fontFamily: MONO, fontSize: FS, whiteSpace: 'pre', lineHeight: 1.42, opacity: ez(S, fF + 18, 10)}}>{paintSml(FL[0])}</div>
          {NAMES.map((n, j) => S.on(fP[j]) ? (
            <div key={n} style={{position: 'absolute', left: X0, top: fy(j + 1), fontFamily: MONO, fontSize: FS, whiteSpace: 'pre', lineHeight: 1.42, opacity: ez(S, fP[j], 10), background: rgba(C.green, 0.12 * (1 - ez(S, fP[j] + 30, 20))), borderRadius: 6}}>{paintSml(FL[j + 1])}</div>
          ) : null)}
        </>
      ) : null}
      {und > 0 ? <Lab x={SX.o} y={SY + 9 * LH + 30} w={1700} s={28} c={C.red} weight={600} o={und * (1 - (S.on('fct') ? ez(S, fF, 6) : 0))}>declared nowhere: <span style={{fontFamily: MONO}}>Sym</span>, <span style={{fontFamily: MONO}}>Val</span>, <span style={{fontFamily: MONO}}>IntMap</span>. Neither compiles in the initial top-level environment.</Lab> : null}
      {S.on('fct') ? <Lab x={1100} y={330} w={740} s={34} c={C.violet} o={ez(S, fF + 10, 12)}>abstract over the free identifiers: a functor</Lab> : null}
      {S.on('p1') ? NAMES.map((n, j) => <Lab key={n} x={1100} y={420 + j * 56} s={30} c={C.green} weight={700} o={bound(n)}><span style={{fontFamily: MONO}}>{n}</span>: a formal parameter</Lab>) : null}
      {S.on('bound') ? <Lab x={1100} y={620} w={740} s={28} c={C.text} weight={600} o={ez(S, fB, 12)}>bound in the result signature and in the body</Lab> : null}
      {S.on('bound') ? <Lab x={1100} y={700} w={740} s={26} c={C.dim} weight={600} o={ez(S, fB + 50, 12)}>still to write: <span style={{fontFamily: MONO}}>IntMapSig</span>, <span style={{fontFamily: MONO}}>ValSig</span>, <span style={{fontFamily: MONO}}>SymSig</span></Lab> : null}
    </>
  );
};

// ================================================================ S0302 What the table needs
const PS = 19;
const G4 = bucketGeo(960, 300, 200, 20, 190, 46);
export const S0302: React.FC = () => {
  const S = useS();
  const fSu = S.at('sum'), fI = S.at('intmap'), fV = S.at('val'), fY = S.at('sym'), fE = S.at('empty'), fR = S.at('run'), fL = S.at('look'), fA = S.at('absent');
  const fStep = [S.at('pi'), S.at('e'), S.at('ab'), S.at('cd')];
  const card = (k: number) => (S.on('sum') ? ez(S, fSu + k * 6, 14) : 0);
  // where the run is: the last update reached, and how far it has moved
  let k = 0; fStep.forEach((f, i) => { if (S.f >= f) k = i + 1; });
  const p = k === 0 ? 1 : ez(S, fStep[k - 1], 18);
  const run = S.on('run') ? ez(S, fR, 14) : 0;
  const lk = S.on('look') ? ez(S, fL, 12) : 0;
  const ab = trace(T4, 'x');
  const yI = 250, yV = 506, yS = 576, yU = 752;
  return (
    <>
      <H>What the table needs</H>
      <SmlListing x={80} y={yI} w={790} s={PS} code={INTMAPSIG} o={card(0)} hl={[{at: 'intmap', a: 1, b: 8, c: C.amber, until: 'val'}, {at: 'empty', a: 5, b: 5, c: C.green, until: 'run'}]} />
      <SmlListing x={80} y={yV} w={790} s={PS} code={VALSIG} o={card(1)} hl={[{at: 'val', a: 1, b: 1, c: C.gold, until: 'sym'}]} />
      <SmlListing x={80} y={yS} w={790} s={PS} code={SYMSIG} o={card(2)} hl={[{at: 'sym', a: 3, b: 3, c: C.teal, until: 'empty'}]} />
      {S.on('empty') ? <SmlListing x={80} y={yU} w={790} s={PS} code={UPDATE} o={ez(S, fE, 14)} hl={[{at: 'empty', a: 2, b: 2, c: C.green, until: 'run'}]} /> : null}
      {S.on('sym') ? <Lab x={900} y={yS + 40} w={900} s={26} c={C.teal} weight={600} o={ez(S, fY + 30, 12) * (1 - run)}><span style={{fontFamily: MONO}}>eqtype</span>: symbols can be compared with <span style={{fontFamily: MONO}}>=</span>, as <span style={{fontFamily: MONO}}>find</span> needs</Lab> : null}
      {S.on('empty') ? <Lab x={900} y={yU + 30} w={900} s={26} c={C.green} weight={600} o={ez(S, fE + 20, 12) * (1 - run)}>no way to make a table in the sketch: <span style={{fontFamily: MONO}}>empty</span> joins the signatures</Lab> : null}
      {/* the toy run, on the recurring buckets */}
      {run > 0 ? (
        <div style={{opacity: run}}>
          <Illus x={960} y={250} t="toy map; hash = length" />
          <BucketRow g={G4} n={4} hiB={k > 0 && p < 1 ? [2, 1, 2, 2][k - 1] : -1} hiP={1 - p} />
          <BucketPairs g={G4} t={STEPS[k]} prev={k > 0 ? STEPS[k - 1] : undefined} p={p}
            c={s => (lk > 0 ? C.green : undefined)} glow={s => (lk > 0 ? ez(S, fL + 4 + RUN.findIndex(r => r[0] === s) * 6, 8) * 0.6 : 0)} />
          {RUN.map(([s, v], i) => S.f >= fStep[i] ? (
            <div key={s} style={{position: 'absolute', left: 960, top: 560 + i * 44, fontFamily: MONO, fontSize: 24, fontWeight: 600, whiteSpace: 'pre', opacity: ez(S, fStep[i], 10)}}>
              {paintSml(`update(t, "${s}", ${real(v)})`)}
              {lk > 0 ? <span style={{color: C.green, opacity: ez(S, fL + 4 + i * 6, 8)}}>{'   '}lookup = {real(v)} ✓</span> : null}
            </div>
          ) : null)}
          {S.on('absent') ? (
            <div style={{position: 'absolute', left: 960, top: 560 + 4 * 44 + 20, fontFamily: MONO, fontSize: 24, fontWeight: 600, whiteSpace: 'pre', opacity: ez(S, fA, 10)}}>
              {paintSml('lookup(t, "x")')}<span style={{color: C.red}}>{'   '}raises {ab.exn}</span>
            </div>
          ) : null}
        </div>
      ) : null}
    </>
  );
};

// ================================================================ S0303 Applying it
const FX = {x: 820, y: 280, w: 980, h: 330};
const SLOTS = [{p: 'IntMap: IntMapSig', a: 'FastIntMap'}, {p: 'Val: ValSig', a: 'Data'}, {p: 'Sym: SymSig', a: 'Identifier'}];
const RSIG = lines(MYTBL_SIG);
export const S0303: React.FC = () => {
  const S = useS();
  const fA = S.at('apply'), fO = S.at('once'), fC = S.at('check'), fQ = S.at('q'), fN = S.at('ans'), fH = S.at('holes'), fF = S.at('fill'), fT = S.at('types'), fS = S.at('sqrt');
  const away = S.on('q') ? ez(S, fQ, 10) : 0;
  const ansO = S.on('ans') ? ez(S, fN, 12) : 0;
  const slotY = (i: number) => FX.y + 50 + i * 92;
  const RS = 26, RX = 300, RY = 540;
  const holes = S.on('holes') ? ez(S, fH, 14) : 0;
  const fill = (j: number) => (S.on('fill') ? ez(S, fF + 6 + j * 16, 22) : 0);
  const tys = S.on('types') ? ez(S, fT, 12) : 0;
  // hole positions in the result signature (lines 4 and 5, 1-based)
  const holeAt = (li: number, name: string) => ({x: colX(RX, RS, RSIG[li - 1].indexOf(name)), y: lineY(RY, RS, li)});
  const H1 = [holeAt(4, 'Identifier.sym'), holeAt(5, 'Identifier.sym')], H2 = [holeAt(4, 'Data.value'), holeAt(5, 'Data.value')];
  const ARG = {Identifier: {x: 300, y: 300, t: 'Identifier.sym', ty: 'string'}, Data: {x: 1000, y: 300, t: 'Data.value', ty: 'real'}};
  // render the result signature with the formal types, then holes, then the actual ones
  const rline = (i: number, ln: string): React.ReactNode | undefined => {
    if (i !== 3 && i !== 4) return undefined;
    const segs: React.ReactNode[] = []; let at = 0; let key = 0;
    const re = /Identifier\.sym|Data\.value/g; let m: RegExpExecArray | null;
    while ((m = re.exec(ln))) {
      segs.push(<span key={key++}>{paintSml(ln.slice(at, m.index))}</span>);
      const id = m[0] === 'Identifier.sym';
      const formal = id ? 'Sym.sym' : 'Val.value';
      const f = fill(id ? 0 : 1);
      segs.push(
        <span key={key++} style={{display: 'inline-block', position: 'relative', width: `${m[0].length * 0.6}em`, verticalAlign: 'top'}}>
          <span style={{position: 'absolute', left: 0, top: 0, opacity: 1 - holes, color: C.text}}>{paintSml(formal)}</span>
          <span style={{position: 'absolute', left: -4, right: -4, top: 2, bottom: 2, border: `2px dashed ${rgba(C.gold, holes * (1 - f))}`, borderRadius: 6}} />
          <span style={{opacity: f > 0.98 ? 1 : 0}}>{paintSml(m[0])}</span>
        </span>);
      at = m.index + m[0].length;
    }
    segs.push(<span key={key++}>{paintSml(ln.slice(at))}</span>);
    return <>{segs}</>;
  };
  return (
    <>
      <H>Applying it</H>
      <div style={{position: 'absolute', left: 0, top: 0, opacity: 1 - away}}>
        <ModShape x={FX.x} y={FX.y} w={FX.w} h={FX.h} kind="functor" label="functor SymTblFct" color={C.violet} p={1} labelS={26} />
        {SLOTS.map((s, i) => (
          <div key={i}>
            <div style={{position: 'absolute', left: FX.x + 70, top: slotY(i), width: 300, height: 68, boxSizing: 'border-box', border: `2.5px dashed ${rgba(C.slate, 0.6)}`, borderRadius: 12}} />
            <Mono x={FX.x + 400} y={slotY(i) + 14} s={30} c={C.text}>{paintSml(s.p)}</Mono>
          </div>
        ))}
        {SLOTS.map((s, i) => {
          const p = S.on('apply') ? ez(S, fA + 10 + i * 8, 24) : 0;
          return (
            <div key={'a' + i} style={{opacity: clamp01(p * 3)}}>
              <ModShape x={lerp(110, FX.x + 70, p)} y={slotY(i)} w={300} h={68} kind="structure" label="" color={C.blue} p={1} fill={0.22} />
              <Mono x={lerp(110, FX.x + 70, p) + 26} y={slotY(i) + 16} s={30} c={C.text}>{s.a}</Mono>
              {S.on('check') ? <Mark x={FX.x + 330} y={slotY(i) - 14} ok s={36} o={ez(S, fC + 6 + i * 6, 8)} /> : null}
            </div>
          );
        })}
        {S.on('apply') ? <SmlListing x={100} y={660} w={820} s={24} code={MYTBL} o={ez(S, fA + 30, 14)} /> : null}
        {S.on('once') ? <Lab x={1000} y={660} w={820} s={28} c={C.text} weight={600} o={ez(S, fO, 12)}>The body is evaluated once for each application, as a function's body runs once per call.</Lab> : null}
        {S.on('check') ? <Lab x={1000} y={780} w={820} s={26} c={C.dim} weight={600} o={ez(S, fC + 20, 12)}>Each argument must match its parameter's signature, or the application is rejected.</Lab> : null}
      </div>
      {/* the countdown: only the question */}
      {S.on('q') ? (
        <Question x={160} y={250} w={1200} o={ez(S, fQ + 4, 10) * (1 - ansO)}>
          <span style={{fontFamily: MONO, fontSize: 30}}>{paintSml('MyTbl = SymTblFct(... Data ... Identifier)')}</span><br />
          where <span style={{fontFamily: MONO, fontSize: 30}}>{paintSml('Identifier.sym')}</span> is <span style={{fontFamily: MONO, fontSize: 30}}>{paintSml('string')}</span> and <span style={{fontFamily: MONO, fontSize: 30}}>{paintSml('Data.value')}</span> is <span style={{fontFamily: MONO, fontSize: 30}}>{paintSml('real')}</span>.<br />
          Does <span style={{fontFamily: MONO, fontSize: 30}}>{paintSml('sqrt(MyTbl.lookup(t, "pi"))')}</span> type-check?
        </Question>
      ) : null}
      <Ring x={1600} y={500} />
      {/* the answer: the result signature, actual types dropped into its holes */}
      {ansO > 0 ? (
        <div style={{opacity: ansO}}>
          {(['Identifier', 'Data'] as const).map(n => (
            <ModBox key={n} x={ARG[n].x} y={ARG[n].y} w={n === 'Identifier' ? 520 : 440} h={110} name={n} c={C.blue} s={24}>
              <Mono x={24} y={30} s={30} c={C.text}>{paintSml(n === 'Identifier' ? 'type sym = string' : 'type value = real')}</Mono>
            </ModBox>
          ))}
          <Lab x={RX} y={RY - 52} s={24} c={C.dim} weight={600}>the result signature, with the actual argument types put in</Lab>
          <SmlListing x={RX} y={RY} w={1120} s={RS} code={MYTBL_SIG} line={rline} />
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            {(['Identifier', 'Data'] as const).map((n, j) => (j === 0 ? H1 : H2).map((h, q) => {
              const f = fill(j);
              if (f <= 0) return null;
              const sx = ARG[n].x + 120, sy = ARG[n].y + 110;
              return <path key={n + q} d={`M${sx},${sy} C${sx},${sy + 80} ${h.x + 60},${h.y - 120} ${h.x + 60},${h.y - 18}`} fill="none" stroke={rgba(C.gold, 0.7 * (1 - ez(S, fT + 30, 12)))} strokeWidth={3} strokeDasharray="6 8" />;
            }))}
          </svg>
          {/* the tokens dropping into the holes */}
          {(['Identifier', 'Data'] as const).map((n, j) => (j === 0 ? H1 : H2).map((h, q) => {
            const f = fill(j);
            if (f <= 0 || f > 0.98) return null;
            return <div key={n + q} style={{position: 'absolute', left: lerp(ARG[n].x + 24, h.x, f), top: lerp(ARG[n].y + 110, h.y - RS * 0.71, f), fontFamily: MONO, fontSize: RS, fontWeight: 600, whiteSpace: 'pre', lineHeight: 1.42}}>{paintSml(ARG[n].t)}</div>;
          }))}
          {/* under the card, pointing up at the holes: what the types are */}
          {tys > 0 ? [{h: H1[1], t: '↑ string'}, {h: H2[1], t: '↑ real'}].map((o, i) => (
            <div key={i} style={{position: 'absolute', left: o.h.x, top: RY + RSIG.length * RS * 1.42 + RS + 14, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.gold, opacity: ez(S, fT + i * 8, 10)}}>{o.t}</div>
          )) : null}
          {S.on('sqrt') ? (
            <div style={{position: 'absolute', left: RX, top: 900, display: 'flex', alignItems: 'center', gap: 22, opacity: ez(S, fS, 12)}}>
              <span style={{fontFamily: MONO, fontSize: 34, fontWeight: 600}}>{paintSml('sqrt(MyTbl.lookup(t, "pi"))')}</span>
              <span style={{fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.amber}}>= {SQRT_PI}</span>
            </div>
          ) : null}
          {S.on('sqrt') ? <Mark x={RX - 70} y={902} ok s={48} o={ez(S, fS + 10, 8)} /> : null}
        </div>
      ) : null}
    </>
  );
};
