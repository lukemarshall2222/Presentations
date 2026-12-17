// Chapters 4 and 5: Dependence and substructures (S0401–S0404), Close (S0501). The dangling leg is introduced in S0403.
import React from 'react';
import {halftoneLinearGradient} from '@remotion/effects/halftone-linear-gradient';
import {noiseDisplacement} from '@remotion/effects/noise-displacement';
import {pattern} from '@remotion/effects/pattern';
import {C, FONT, MONO, In, H, rgba, useS, interpolate, CL, Ring, Arrow, Svg} from '../kit';
import {Session, ex, Exchange, Fx, Mono, Cap, wordAt, clamp01, lerp, paintML, Question, Illus, VTree, TN, layoutTree, TYC, VALC, CONC, ERRC, KWC, Ex, V, parseSig, sigNames} from '../motifs';
import {FramedStructure, structPlates, structRows, frameLayout, Listing, SigCard, ExnToken, Leg, TypePlate, paintSpec} from '../modmotifs';

const replyTxt = (e: Ex) => e.lines.map(l => (l as any).text ?? `${(l as any).value} : ${(l as any).type}`).join(' / ');
const must = (e: Ex, txt: string) => { if (replyTxt(e) !== txt) throw new Error(`${e.phrase}: ${replyTxt(e)}`); };
const CW = (s: number) => s * 0.6;

// ---------------------------------------------------------------- S0401 Built from another, then free of it
const s41 = new Session();
const T41 = ex(s41, 'structure T = struct val x = 7 end;'), S41 = ex(s41, 'structure S = struct val y = T.x + 1 end;');
const Y41 = ex(s41, 'S.y;');
must(Y41, '8 : int');
const RT41 = structRows(s41, 'T'), RS41 = structRows(s41, 'S');
export const S0401: React.FC = () => {
  const S = useS();
  const pT = structPlates(RT41, 'frames', () => C.teal), pS = structPlates(RS41, 'frames', () => VALC);
  const GT = frameLayout(pT, {x: 260, base: 560, w: 380}), GS = frameLayout(pS, {x: 1280, base: 560, w: 380});
  const arrowAt = S.at('arrow', 10);
  const freeAt = S.at('free', 4);
  const thin = S.ease(freeAt, 34);
  const lift = S.ease(freeAt, 30, 44);
  const eightO = S.lin(arrowAt, 12, 16);
  const val = s41.get('S.y').value; // 8
  const BX = 960 - 170, BY = 640, BW = 340, BH = 330;
  const ghost = 1 - 0.7 * lift;
  return (
    <>
      <H>Built from another, then free of it</H>
      <div style={{transform: `translateY(${-760 * lift}px)`, opacity: 1 - 0.3 * lift}}>
        <FramedStructure name="T" plates={pT} at="frames" x={260} base={560} w={380} />
      </div>
      <FramedStructure name="S" plates={pS} at="frames" x={1280} base={560} w={380} />
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: ghost}}>
        <Arrow x1={GT.plates.x.x + GT.plates.x.w + 4} y1={GT.plates.x.y + 30} x2={GS.plates.y.x - 6} y2={GS.plates.y.y + 30} at={arrowAt} color={C.teal} w={5} bend={-60} dash={lift > 0.5} />
      </svg>
      {/* S.y's value, large: printed in T's colour as halftone dots, which thin away from T's side */}
      {eightO > 0 ? (
        <div style={{opacity: eightO}}>
          <Mono x={BX - 250} y={BY + 110} s={64} c={C.text}>S.y =</Mono>
          <div style={{position: 'absolute', left: BX, top: BY, width: BW, height: BH, textAlign: 'center', lineHeight: `${BH}px`, fontFamily: MONO, fontWeight: 700, fontSize: 300, color: VALC, opacity: thin}}>{val}</div>
          <Fx x={BX} y={BY} w={BW} h={BH} effects={[halftoneLinearGradient({colorMode: 'solid', dotColor: C.teal, gridSize: 16, maskToSourceAlpha: true,
            firstStopPosition: [lerp(-0.45, 1.15, thin), 0.5], secondStopPosition: [lerp(-0.45, 1.15, thin) + 0.4, 0.5], firstStopDotSize: 0, secondStopDotSize: 17})]}>
            <div style={{position: 'absolute', inset: 0, textAlign: 'center', lineHeight: `${BH}px`, fontFamily: MONO, fontWeight: 700, fontSize: 300, color: '#ffffff'}}>{val}</div>
          </Fx>
        </div>
      ) : null}
      <Exchange x={1240} y={720} e={Y41} at={freeAt + 80} s={36} />
      <In at="label" d={4} x={560} y={430} w={800} from="up"><Cap x={0} y={0} w={800} s={34} c={C.text} wt={800} center>dependence by construction</Cap><Cap x={0} y={46} w={800} s={26} c={C.dim} center>inessential</Cap></In>
    </>
  );
};

// ---------------------------------------------------------------- S0402 Essential but implicit
const s42 = new Session();
ex(s42, 'structure T = struct exception Barf fun foo(x) = if x=0 then raise Barf else 3 div x end;');
ex(s42, 'structure S = struct fun g(x) = T.foo(x) + 1 end;');
const G3 = ex(s42, 'S.g(3);'), G0 = ex(s42, 'S.g(0);'), GH = ex(s42, 'S.g(0) handle T.Barf => 0;');
must(G3, '2 : int'); must(G0, 'uncaught exception Barf'); must(GH, '0 : int');
const SIG42 = s42.specs('S');
if (SIG42.join() !== 'val g : int -> int') throw new Error('S0402 sig');
const RT42 = structRows(s42, 'T'), RS42 = structRows(s42, 'S');
export const S0402: React.FC = () => {
  const S = useS();
  const pT = structPlates(RT42, 0, () => C.teal), pS = structPlates(RS42, 0, () => VALC);
  const GT = frameLayout(pT, {x: 170, base: 560, w: 440}), GS = frameLayout(pS, {x: 800, base: 560, w: 380});
  const raiseAt = S.at('raise', 6);
  const tr = S.ease(raiseAt, 50);
  const x0 = GS.box.x + GS.box.w / 2, y0 = GS.plates.g.y + 30;
  const tx = lerp(x0, 1560, tr), ty = lerp(y0, 780, tr) - 60 * Math.sin(Math.PI * tr);
  const edge = GS.box.x + GS.box.w;
  const warp = clamp01((tx - edge + 40) / 260);
  const cardX = 1340, cardY = 330;
  const handleAt = S.at('handle', 4);
  const impl = S.ease('implicit', 14);
  return (
    <>
      <H>Essential but implicit</H>
      <FramedStructure name="T" plates={pT} at={0} lintel={0} x={170} base={560} w={440} />
      <FramedStructure name="S" plates={pS} at={0} lintel={0} x={800} base={560} w={380} />
      {/* outside, only S's signature is known */}
      <SigCard x={cardX} y={cardY} w={470} lines={SIG42} name="" o={S.lin(0, 10)} />
      <div style={{position: 'absolute', left: cardX - 12, top: cardY - 12, width: 494, height: 150, borderRadius: 24, border: `4px solid ${rgba(C.amber, impl)}`, boxShadow: `0 0 26px ${rgba(C.amber, 0.4 * impl)}`}} />
      <Cap x={cardX} y={cardY + 150} w={470} s={26} c={C.dim} center>outside <span style={{fontFamily: MONO, color: C.text}}>S</span>: only its signature</Cap>
      <In at="implicit" d={10} x={cardX} y={cardY + 196} w={470} from="up"><Cap x={0} y={0} w={470} s={30} c={C.amber} wt={800} center>no <span style={{fontFamily: MONO}}>T</span> in it</Cap></In>
      {/* T.Barf leaves S's frame; past the edge its name warps until nothing can read it */}
      {S.f >= raiseAt ? (
        <Fx x={tx - 110} y={ty - 110} w={220} h={220} effects={warp > 0 ? [noiseDisplacement({center: [0.5, 0.5], radius: 0.7, strength: 46 * warp, grainSize: 7, seed: 3, passes: 6, feather: 0.4})] : []}>
          <ExnToken x={110} y={110} face="T.Barf" r={84} />
        </Fx>
      ) : null}
      {/* code that can see T reads the name clearly */}
      {S.f >= handleAt ? (
        <div style={{opacity: S.lin(handleAt, 10)}}>
          <Mono x={150} y={680} s={30}>{paintML('S.g(0) handle T.Barf => 0')}</Mono>
          <ExnToken x={GT.box.x + 300} y={800} face="T.Barf" r={60} />
        </div>
      ) : null}
      <Exchange x={150} y={880} e={G3} at="two" s={30} />
      <Exchange x={700} y={880} e={G0} at="raise" reply={raiseAt + 20} s={30} />
    </>
  );
};

// ---------------------------------------------------------------- S0403 Essential and explicit
const s43 = new Session();
ex(s43, "structure T = struct datatype 'a List = Nil | Cons of 'a * 'a List fun len(Nil) = 0 | len(Cons(h,t)) = 1 + len(t) end;");
const E43 = ex(s43, 'structure S = struct val len = T.len end;');
must(E43, "structure S : sig val len : 'a T.List -> int end");
const SIG43 = s43.specs('S')[0]; // val len : 'a T.List -> int
const NAMES43 = sigNames(parseSig(`sig ${SIG43} end`));
const RT43 = structRows(s43, 'T'), RS43 = structRows(s43, 'S');
export const S0403: React.FC = () => {
  const S = useS();
  const pT = structPlates(RT43, 0, () => C.teal), pS = structPlates(RS43, 0, () => VALC);
  const close = S.ease('unit', 30, 6);
  const fade = 1 - S.ease('unit', 16);
  const TXp = 120 + 120 * close, SXp = 1300 - 220 * close;
  const GT = frameLayout(pT, {x: TXp, base: 980, w: 720});
  const CX = 700, CY = 350, CWd = 560, fs = 27;
  const lineY = CY + 48 + 36;
  const tokX = (tok: string) => CX + 20 + (SIG43.indexOf(tok) + tok.length / 2) * CW(fs);
  const GTOP = 560, GH = 110, GX = 640, GWd = 680;
  const legsAt = S.at('legs', 6);
  const legs = NAMES43.map((n, i) => ({n, x: tokX(n.name), p: S.ease(legsAt + i * 10, 14), land: n.from !== 'free'}));
  const tl = legs.find(l => !l.land)!;
  const holeW = 150;
  const lineP = S.ease('line', 20, 4);
  return (
    <>
      <H>Essential and explicit</H>
      <Exchange x={100} y={240} e={E43} at={0} typed reply="reply" rd={4} s={30} />
      <FramedStructure name="T" plates={pT} at={0} lintel={0} x={TXp} base={980} w={720} />
      <FramedStructure name="S" plates={pS} at={0} lintel={0} x={SXp} base={980} w={480} />
      {fade > 0 ? (
        <div style={{opacity: fade}}>
          {/* the ground: the pervasives, a repeating pattern of built-in symbols */}
          <Fx x={GX} y={GTOP} w={GWd} h={GH} effects={[pattern({scale: 0.25})]}>
            <div style={{position: 'absolute', inset: 0, background: rgba(C.slate, 0.14), display: 'flex', alignItems: 'center', justifyContent: 'space-around', fontFamily: MONO, fontWeight: 700, fontSize: 96, color: rgba(C.slate, 0.85), whiteSpace: 'pre'}}>
              <span>+</span><span>::</span><span>int</span><span>{'->'}</span>
            </div>
          </Fx>
          {/* no ground under T: T is not a pervasive */}
          <div style={{position: 'absolute', left: tl.x - holeW / 2, top: GTOP - 2, width: holeW, height: GH + 4, background: C.bg, borderLeft: `3px dashed ${rgba(ERRC, 0.7)}`, borderRight: `3px dashed ${rgba(ERRC, 0.7)}`}} />
          <Cap x={GX} y={GTOP + GH + 10} w={GWd} s={24} c={C.dim} center>the pervasives: built-in names every signature may use</Cap>
          <SigCard x={CX} y={CY} w={CWd} lines={[SIG43]} s={fs} />
          {legs.map((l, i) => <Leg key={i} x={l.x} y={lineY + 18} len={GTOP - lineY - 18} p={l.p} land={l.land} />)}
          {S.on('legs', 40) ? <Cap x={tl.x - 150} y={GTOP + 30} w={300} s={24} c={ERRC} wt={800} center o={S.lin('legs', 10, 40)}>nothing under T</Cap> : null}
          {/* explicit dependence: T.List leads back to T */}
          {lineP > 0 ? (
            <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
              <path d={`M ${tl.x - 40} ${lineY + 4} C ${tl.x - 260} ${lineY + 40}, ${GT.box.x + GT.box.w - 40} ${GT.box.y - 220}, ${GT.box.x + GT.box.w - 80} ${GT.box.y + 4}`} fill="none" stroke={C.teal} strokeWidth={3} pathLength={1} strokeDasharray={`${lineP} 2`} />
            </svg>
          ) : null}
          <In at="rule" d={4} x={1360} y={360} w={500} from="right"><Cap x={0} y={0} w={480} s={28} c={C.text}>signature closure rule: free names only <span style={{color: C.slate}}>signatures</span> and <span style={{color: C.slate}}>pervasives</span></Cap></In>
        </div>
      ) : null}
      <In at="unit" d={30} x={560} y={560} w={800} from="up"><Cap x={0} y={0} w={800} s={36} c={C.text} wt={800} center><span style={{fontFamily: MONO}}>S</span> and <span style={{fontFamily: MONO}}>T</span> belong in one unit</Cap></In>
    </>
  );
};

// ---------------------------------------------------------------- S0404 Substructures (pause beat 3)
const s44 = new Session();
const SIGT = "sig datatype 'a List = Nil | Cons of 'a * 'a List val len : 'a List -> int end";
const SIGS = "sig structure T : SIGT val len : 'a T.List -> int end";
ex(s44, `signature SIGT = ${SIGT};`); ex(s44, `signature SIGS = ${SIGS};`);
const E44 = ex(s44, "structure S : SIGS = struct structure T = struct datatype 'a List = Nil | Cons of 'a * 'a List fun len(Nil) = 0 | len(Cons(h,t)) = 1 + len(t) end val len = T.len end;");
const L44 = ex(s44, 'S.T.len;');
if (E44.lines[0].k === 'tyerr') throw new Error('S0404 SIGS');
const CLOSED = sigNames(parseSig(SIGS));
if (CLOSED.some(n => n.from === 'free')) throw new Error('SIGS not closed');
// EXP and SUBST, a substitution, and the question's answer
const s44b = new Session();
const EXP = 'sig datatype id = Id of string datatype exp = Var of id | App of id * (exp list) end';
const SUBST = 'sig structure E : EXP type subst val subst : (E.id * E.exp) list -> subst val lookup : E.id * subst -> E.exp val substitute : subst -> E.exp -> E.exp end';
ex(s44b, `signature EXP = ${EXP};`); ex(s44b, `signature SUBST = ${SUBST};`);
ex(s44b, 'structure Exp : EXP = struct datatype id = Id of string datatype exp = Var of id | App of id * (exp list) end;');
const SUB = ex(s44b, `structure Subst : SUBST = struct structure E = Exp type subst = (E.id * E.exp) list fun subst(l) = l
  fun lookup(id, nil) = E.Var id | lookup(id, (id', e) :: l) = if id = id' then e else lookup(id, l)
  fun substs s nil = nil | substs s (e :: es) = substitute s e :: substs s es
  and substitute s (E.Var id) = lookup(id, s) | substitute s (E.App(id, args)) = E.App(id, substs s args) end;`);
if (SUB.lines[0].k === 'tyerr') throw new Error('S0404 Subst');
ex(s44b, 'open Exp;');
ex(s44b, 'val s = Subst.subst [(Id "x", App(Id "f", [Var (Id "y")]))];');
ex(s44b, 'val e = App(Id "g", [Var (Id "x"), Var (Id "z")]);');
ex(s44b, 'val r = Subst.substitute s e;');
const toTree = (v: V): TN => {
  const c = v as any;
  if (c.c === 'Var') return {label: c.a.a.s, kind: 'leaf'};
  const args: V[] = []; let l = c.a.f[1][1];
  while (l.c === '::') { args.push(l.a.f[0][1]); l = l.a.f[1][1]; }
  return {label: c.a.f[0][1].a.s, kind: 'con', kids: args.map(toTree)};
};
const show = (t: TN): string => (t.kids ? `${t.label}(${t.kids.map(show).join(', ')})` : t.label);
const TREE_E = toTree(s44b.raw('e')), TREE_R = toTree(s44b.raw('r'));
if (show(TREE_E) !== 'g(x, z)' || show(TREE_R) !== 'g(f(y), z)') throw new Error('S0404 substitution: ' + show(TREE_R));
export const S0404: React.FC = () => {
  const S = useS();
  const closedAt = S.at('closed'), expAt = S.at('exp'), qAt = S.at('question'), aAt = S.at('answer');
  const phA = 1 - S.lin(closedAt - 6, 10), phB = S.lin(closedAt - 6, 10) * (1 - S.lin(expAt - 6, 10));
  const phC = S.lin(expAt - 6, 10) * (1 - S.lin(qAt - 8, 8)), phD = S.lin(qAt - 8, 8);
  // phase A: T slides into S like the inner tube of a telescope; then S.T.len extends one segment per name
  const ins = S.ease('inside', 30);
  const pathAt = S.at('path', 4);
  const seg = (i: number) => S.ease(pathAt + i * 16, 14) * (1 - S.ease(pathAt + 80, 18));
  const TX0 = 100, TY0 = 380, TW0 = 640, TH0 = 260;
  const SX = 860, SY = 300, SW = 720, SH = 440;
  const tx = lerp(TX0, SX + 40, ins), ty = lerp(TY0, SY + 66, ins), tw = 640, th = lerp(TH0, 210, ins);
  // phase B: SIGS with SIGT inside it; the leg that dangled now lands, green
  const legP = S.ease(closedAt, 24, 40);
  const LAND = {x: 300 + 60 + 20 + CW(28) * 46 + 16, y: 290 + 120 + 48 + 29};
  // phase D: the tree
  const lay = layoutTree(TREE_R, 1180, 520, 200, 130);
  const lift = S.ease(aAt, 16, 6), drop = S.ease(aAt, 18, 22);
  return (
    <>
      <H>Substructures</H>
      {phA > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: phA}}>
          {/* S, with T going inside */}
          <div style={{position: 'absolute', left: SX, top: SY, width: SW, height: SH, borderRadius: 18, border: `3px solid ${rgba(C.slate, 0.7)}`}}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 44, background: rgba(C.slate, 0.25), borderBottom: `3px solid ${rgba(C.slate, 0.7)}`, borderRadius: '16px 16px 0 0', textAlign: 'center', lineHeight: '42px', fontFamily: MONO, fontWeight: 700, fontSize: 30}}>S</div>
            <div style={{position: 'absolute', left: 40, top: 300}}><TypePlate text="val len : 'a T.List -> int" w={560} c={VALC} /></div>
          </div>
          <div style={{position: 'absolute', left: tx, top: ty, width: tw, height: th, borderRadius: 16, border: `3px solid ${rgba(C.teal, 0.8)}`, background: rgba(C.teal, 0.06)}}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 40, background: rgba(C.teal, 0.2), borderBottom: `3px solid ${rgba(C.teal, 0.8)}`, borderRadius: '14px 14px 0 0', textAlign: 'center', lineHeight: '38px', fontFamily: MONO, fontWeight: 700, fontSize: 28}}>T</div>
            <div style={{position: 'absolute', left: 20, top: 60}}><TypePlate text="datatype 'a List = Nil | Cons of 'a * 'a List" w={tw - 40} c={C.teal} /></div>
            <div style={{position: 'absolute', left: 20, top: 130}}><TypePlate text="val len : 'a List -> int" w={tw - 40} c={C.teal} /></div>
          </div>
          <Mono x={140} y={TY0 - 60} s={28} c={C.dim} o={1 - ins}>{paintML('structure T = …')}</Mono>
          {/* the telescope: S, then T, then len */}
          {S.f >= pathAt ? (
            <div style={{position: 'absolute', left: 120, top: 800}}>
              {[{l: 'S', w: 320, h: 92, c: C.slate}, {l: 'T', w: 260, h: 76, c: C.teal}, {l: 'len', w: 220, h: 60, c: VALC}].map((g, i) => {
                const p = i === 0 ? 1 - S.ease(pathAt + 80, 18) * 0.0 : seg(i);
                const left = i === 0 ? 0 : i === 1 ? 300 * p : 300 * seg(1) + 240 * p;
                return (
                  <div key={g.l} style={{position: 'absolute', left, top: (92 - g.h) / 2, width: g.w, height: g.h, borderRadius: 14, border: `3px solid ${g.c}`, background: `linear-gradient(180deg, ${rgba(g.c, 0.25)}, ${rgba(g.c, 0.08)})`, zIndex: 3 - i,
                    display: 'flex', alignItems: 'center', justifyContent: 'flex-end', paddingRight: 18, boxSizing: 'border-box', fontFamily: MONO, fontWeight: 700, fontSize: 30, color: C.text, opacity: i === 0 ? 1 : Math.min(1, p * 3)}}>{g.l}</div>
                );
              })}
              <Exchange x={0} y={120} e={L44} at={pathAt} d={30} rate={2} s={30} />
            </div>
          ) : null}
        </div>
      ) : null}
      {phB > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: phB}}>
          <SigCard x={300} y={290} w={1300} h={520} lines={[]} name="SIGS">
            <div style={{position: 'absolute', left: 30, top: 60, fontFamily: MONO, fontSize: 30, whiteSpace: 'pre'}}>{paintML('structure T : SIGT')}</div>
            <SigCard x={60} y={120} w={1180} h={200} name="SIGT" lines={SIGT.slice(4, -4).replace(' val ', '\nval ').split('\n')} s={28} rowH={58} />
            <div style={{position: 'absolute', left: 30, top: 380, fontFamily: MONO, fontSize: 30, whiteSpace: 'pre'}}>{paintSpec("val len : 'a T.List -> int")}</div>
          </SigCard>
          {/* the leg from T.List lands on T's own datatype, inside SIGS */}
          {legP > 0 ? (
            <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
              <path d={`M ${330 + CW(30) * 16} 718 C ${330 + CW(30) * 16} 770, 1660 770, 1660 620 S 1360 ${LAND.y}, ${LAND.x} ${LAND.y}`} fill="none" stroke={C.green} strokeWidth={4} pathLength={1} strokeDasharray={`${legP} 2`} />
              {legP >= 1 ? <circle cx={LAND.x} cy={LAND.y} r={8} fill={C.green} /> : null}
            </svg>
          ) : null}
          <In at="closed" d={50} x={300} y={840} w={1300} from="up"><Cap x={0} y={0} w={1300} s={30} c={C.text} center><span style={{fontFamily: MONO}}>T.List</span> is local to <span style={{fontFamily: MONO}}>SIGS</span>: <span style={{color: C.green}}>closed</span></Cap></In>
        </div>
      ) : null}
      {phC > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: phC}}>
          <Listing x={100} y={270} lines={['signature EXP = sig', '  datatype id = Id of string', '  datatype exp = Var of id', '               | App of id * (exp list)', 'end']} at={expAt} rate={4} s={26} />
          <Listing x={100} y={500} lines={['signature SUBST = sig', '  structure E : EXP', '  type subst', '  val subst : (E.id * E.exp) list -> subst', '  val lookup : E.id * subst -> E.exp', '  val substitute : subst -> E.exp -> E.exp', 'end']} at={expAt} d={30} rate={4} s={26} hl={i => (i === 4 && S.on('lookup') && !S.on('substitute') ? C.amber : i === 5 && S.on('substitute') ? C.amber : undefined)} />
          <In at="lookup" x={1060} y={600} w={780} from="right"><Cap x={0} y={0} w={780} s={30} c={C.text}><span style={{fontFamily: MONO, color: VALC}}>lookup</span>: the expression an identifier is paired with, or the variable itself if it's unmapped</Cap></In>
          <In at="substitute" x={1060} y={760} w={780} from="right"><Cap x={0} y={0} w={780} s={30} c={C.text}><span style={{fontFamily: MONO, color: VALC}}>substitute</span>: replaces each variable, and maps over the arguments of applications</Cap></In>
          <In at={expAt} d={10} x={1060} y={300} w={780} from="right"><Cap x={0} y={0} w={780} s={28} c={C.dim}>a substitution is kept as a list of pairs</Cap></In>
        </div>
      ) : null}
      {phD > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: phD}}>
          <Question x={100} y={240} w={880}>
            <div style={{fontFamily: FONT, fontSize: 32, fontWeight: 600, color: C.text, lineHeight: 1.4}}>
              <span style={{fontFamily: MONO}}>s</span> maps <span style={{fontFamily: MONO, color: VALC}}>x</span> to <span style={{fontFamily: MONO, color: VALC}}>f(y)</span>.<br />What is <span style={{fontFamily: MONO}}>substitute s</span> applied to <span style={{fontFamily: MONO, color: VALC}}>g(x, z)</span>?
            </div>
          </Question>
          {S.f < aAt ? <Ring x={540} y={700} /> : null}
          <Mono x={1060} y={300} s={34} c={C.text}>{'s : x → f(y)'}</Mono>
          {/* g(x, z): g and z stay; x lifts out and f(y) drops into its place */}
          <VTree t={TREE_R} x={1180} y={520} dx={200} dy={130} lay={lay} appear={p => (p === 'r.0' || p === 'r.0.0' ? (S.f >= aAt ? aAt + 22 : 99999) : 0)} style={p => (p === 'r.0' || p === 'r.0.0' ? {dy: -140 * (1 - drop)} : undefined)} s={34} />
          {lift < 1 ? <div style={{position: 'absolute', left: lay['r.0'].x, top: lay['r.0'].y - 150 * lift, transform: 'translate(-50%, -50%)', opacity: 1 - lift, padding: '4px 14px', borderRadius: 10, border: `2.5px solid ${rgba(VALC, 0.9)}`, background: C.bg, fontFamily: MONO, fontWeight: 700, fontSize: 34, color: VALC}}>x</div> : null}
          {lift < 1 ? <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: 1 - lift}}><line x1={lay.r.x} y1={lay.r.y} x2={lay['r.0'].x} y2={lay['r.0'].y - 150 * lift} stroke={rgba(CONC, 0.7)} strokeWidth={4} /></svg> : null}
          {S.f >= aAt + 30 ? <Cap x={lay['r.1'].x - 90} y={lay['r.1'].y + 40} w={180} s={24} c={C.dim} center o={S.lin(aAt + 30, 10)}>unmapped</Cap> : null}
          {S.f >= aAt + 44 ? <Mono x={1060} y={880} s={44} c={VALC} o={S.lin(aAt + 44, 10)}>{show(TREE_R)}</Mono> : null}
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0501 Environments you can hold
const s51 = new Session();
ex(s51, 'structure S = struct type t = int val x = 3 fun f(x) = if x=0 then 1 else x*f(x-1) end;');
const R51 = structRows(s51, 'S');
const V51 = ex(s51, 'structure V : sig val x : int val f : int -> int end = S;');
const VIEW51 = structRows(s51, 'V').map(r => r.name);
if (VIEW51.join() !== 'x,f') throw new Error('S0501 view');
export const S0501: React.FC = () => {
  const S = useS();
  const plates = structPlates(R51, 0);
  const FX = 750, FB = 760, FW = 420;
  const G = frameLayout(plates, {x: FX, base: FB, w: FW});
  const pk = S.ease('pocket', 30);
  const sc = lerp(1, 0.86, pk);
  const ox = G.box.x + G.box.w / 2, oy = G.box.y + G.box.h / 2;
  const tf = (x: number, y: number) => ({x: ox + (x - ox) * sc, y: oy + (y - oy) * sc});
  const slv = S.ease('sleeve', 28);
  const b0 = tf(G.box.x, G.box.y), b1 = tf(G.box.x + G.box.w, G.box.y + G.box.h);
  const pad = 26;
  const sw = Math.max(b1.x - b0.x + 2 * pad, 700), sx = (b0.x + b1.x) / 2 - sw / 2, sy = b0.y - pad - 70, sh = b1.y - b0.y + 2 * pad + 70;
  const slideY = (1 - slv) * 700;
  const wins = VIEW51.map(n => { const r = G.plates[n]; const a = tf(r.x, r.y), b = tf(r.x + r.w, r.y + r.h); return {x: a.x - 8 - sx, y: a.y - 8 - sy, w: b.x - a.x + 16, h: b.y - a.y + 16}; });
  const pathD = `M0,0 H${sw} V${sh} H0 Z ` + wins.map(w => `M${w.x},${w.y} h${w.w} v${w.h} h${-w.w} Z`).join(' ');
  return (
    <>
      <H>Environments you can hold</H>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${sc})`, transformOrigin: `${ox}px ${oy}px`}}>
        <FramedStructure name="S" plates={plates} at={0} lintel={0} x={FX} base={FB} w={FW} />
      </div>
      {/* the sleeve, shaped like a signature, with windows over what it names */}
      {slv > 0 ? (
        <div style={{position: 'absolute', left: sx, top: sy + slideY, width: sw, height: sh}}>
          <svg width={sw} height={sh} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
            <path d={pathD} fillRule="evenodd" fill={C.panel2} stroke={TYC} strokeWidth={3} />
            {wins.map((w, i) => <rect key={i} x={w.x} y={w.y} width={w.w} height={w.h} rx={10} fill="none" stroke={rgba(TYC, 0.8)} strokeWidth={2.5} />)}
          </svg>
          <div style={{position: 'absolute', left: 22, top: 16, fontFamily: MONO, fontSize: 24, whiteSpace: 'pre'}}>{paintML(V51.phrase.slice('structure V : '.length, V51.phrase.indexOf(' end') + 4))}</div>
          <Illus x={sw - 170} y={sh + 12} />
        </div>
      ) : null}
      <In at="types" x={1480} y={420} w={400} from="right"><div style={{fontFamily: MONO, fontSize: 32, lineHeight: 1.7, color: TYC, fontWeight: 700}}><div>S.t</div><div>'a T.List</div></div><Cap x={0} y={130} w={400} s={24} c={C.dim}>types travel with their structures</Cap></In>
      <In at="line" d={6} x={160} y={900} w={1600} from="up"><div style={{fontFamily: FONT, fontSize: 40, fontWeight: 800, color: C.text, textAlign: 'center'}}>A structure is an environment you can hold;<br /><span style={{color: VALC}}>a signature says which part of it the world gets to see.</span></div></In>
    </>
  );
};
