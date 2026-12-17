// Chapter 2: Signatures and matching (S0201–S0205).
import React from 'react';
import {colorKey} from '@remotion/effects/color-key';
import {C, FONT, MONO, In, H, rgba, useS, interpolate, CL, Ring} from '../kit';
import {Session, ex, Exchange, exReplyAt, Plate, PlateD, Fx, Mono, Cap, wordAt, clamp01, lerp, paintML, Question, Illus, TYC, VALC, CONC, ERRC, KWC, Ex} from '../motifs';
import {FramedStructure, structPlates, structRows, frameLayout, TypePlate, Listing, SigCard, ExnToken, Row, paintSpec} from '../modmotifs';

type SS = ReturnType<typeof useS>;
type R = {x: number; y: number; w: number; h: number};
const replyTxt = (e: Ex) => e.lines.map(l => (l as any).text ?? `${(l as any).value} : ${(l as any).type}`).join(' / ');
const must = (e: Ex, txt: string) => { if (replyTxt(e) !== txt) throw new Error(`${e.phrase}: ${replyTxt(e)}`); };
/** x of the start of a plate's type text (Plate: 7 px border + 14 px padding, font shrunk to fit). */
const plateTypeX = (r: R, p: {name: string; value: string; type: string}) => {
  const len = p.name.length + p.value.length + p.type.length + 6;
  const fs = Math.min(27, (r.w - 40) / (len * 0.6));
  return {x: r.x + 21 + (p.name.length + 3 + p.value.length + 3) * fs * 0.6, fs};
};
/** A plate that turns pure key green and is then keyed out (colorKey). k: 0 plate, 0.5 all green, 1 gone. */
const KeyedPlate: React.FC<{r: R; p: PlateD; k: number}> = ({r, p, k}) => {
  if (k >= 1) return null;
  const g = clamp01(k * 2), sim = interpolate(k, [0.5, 1], [0, 0.55], CL);
  const m = 16;
  return (
    <Fx x={r.x - m} y={r.y - m} w={r.w + 2 * m} h={r.h + 2 * m} effects={sim > 0 ? [colorKey({keyColor: '#00ff00', similarity: sim, smoothness: 0.08, spillSuppression: 0})] : []}>
      <div style={{position: 'absolute', left: m, top: m}}>
        <Plate name={p.name} value={p.value} type={p.type} w={r.w} h={r.h} c={p.c} style={{boxShadow: 'none'}} />
        <div style={{position: 'absolute', left: 0, top: 0, width: r.w, height: r.h, borderRadius: 12, background: '#00ff00', opacity: g}} />
      </div>
    </Fx>
  );
};

// ---------------------------------------------------------------- S0201 A signature describes a structure
const s21 = new Session();
const E21 = ex(s21, 'structure S = struct val x = 2+2 val b = (x=4) end;');
const R21 = structRows(s21, 'S');
const SPEC21 = s21.specs('S');
const SIG21 = ex(s21, 'signature SIG = sig val x : int val b : bool end;');
must(E21, 'structure S : sig val x : int val b : bool end');
if (R21.map(r => r.value).join(',') !== '4,true') throw new Error('S0201 values');
export const S0201: React.FC = () => {
  const S = useS();
  const structTxt = `struct ${R21.map(r => `val ${r.name} = ${r.value}`).join(' ')} end`;
  const sigTxt = `sig ${SPEC21.join(' ')} end`;
  const fs = 34, cw = fs * 0.6;
  const lineW = (structTxt.length + 3 + sigTxt.length) * cw;
  const LX = 960 - lineW / 2, LY = 320;
  const colonX = LX + (structTxt.length + 1) * cw;
  const split = S.ease('split', 26);
  const plates = structPlates(R21, 'split');
  const FX = 330, FB = 800, FW = 420;
  const G = frameLayout(plates, {x: FX, base: FB, w: FW});
  const CX = 1170, CWd = 470;
  const ys = R21.map(r => G.plates[r.name].y + 30);
  const hinge = {x: 960, y: 650};
  const specP = S.ease('spec', 16);
  const bindP = S.sp('bind');
  return (
    <>
      <H>A signature describes a structure</H>
      {/* the imagined reply, one wide line; it splits at its colon */}
      {S.on('line') ? (
        <div style={{opacity: S.lin('line', 10)}}>
          <Illus x={LX} y={LY - 54} t="illustration · M L doesn't print this" />
          <div style={{position: 'absolute', left: LX + (FX - LX) * split * 0.6, top: LY - 240 * split * 0, fontFamily: MONO, fontSize: fs, whiteSpace: 'pre', opacity: 1 - split, transform: `translate(${-120 * split}px, ${200 * split}px)`}}>{paintML(structTxt)}</div>
          <div style={{position: 'absolute', left: colonX + 2 * cw, top: LY, fontFamily: MONO, fontSize: fs, whiteSpace: 'pre', opacity: 1 - split, transform: `translate(${160 * split}px, ${240 * split}px)`}}>{paintML(sigTxt)}</div>
          <div style={{position: 'absolute', left: lerp(colonX, hinge.x - cw / 2, split), top: lerp(LY, hinge.y - fs * 0.7, split), fontFamily: MONO, fontSize: fs, fontWeight: 700, color: C.dim}}>:</div>
        </div>
      ) : null}
      {split > 0 ? (
        <>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: split}}>
            <circle cx={hinge.x} cy={hinge.y} r={24} fill="none" stroke={C.dim} strokeWidth={3} />
            <line x1={hinge.x - 24} y1={hinge.y} x2={G.box.x + G.box.w} y2={hinge.y} stroke={C.dim} strokeWidth={3} />
            <line x1={hinge.x + 24} y1={hinge.y} x2={CX} y2={hinge.y} stroke={C.dim} strokeWidth={3} />
          </svg>
          <FramedStructure name="S" plates={plates} at="split" x={FX} base={FB} w={FW} />
          <SigCard x={CX} y={G.box.y} w={CWd} h={G.box.h} lines={SPEC21} ys={ys} name={bindP > 0.05 ? 'SIG' : undefined} o={split}
            rowStyle={i => ({borderBottom: specP > 0 ? `3px solid ${rgba(C.amber, 0.9 * specP)}` : undefined})} />
          {specP > 0 ? SPEC21.map((_, i) => <Cap key={i} x={CX + CWd + 18} y={ys[i] - 16} s={22} c={C.amber} wt={800} o={specP} style={{letterSpacing: 1.5, textTransform: 'uppercase'}}>specification</Cap>) : null}
          <Cap x={G.box.x} y={G.box.y + G.box.h + 14} w={G.box.w} s={26} c={C.dim} center o={split}>values: the structure</Cap>
          <Cap x={CX} y={G.box.y + G.box.h + 14} w={CWd} s={26} c={C.dim} center o={split}>types: the signature</Cap>
        </>
      ) : null}
      <Exchange x={100} y={910} e={SIG21} at="bind" d={8} s={26} />
    </>
  );
};

// ---------------------------------------------------------------- S0202 Matching
const s22 = new Session();
ex(s22, 'signature SIG = sig val x : int val b : bool end;');
const E22 = ex(s22, 'structure S : SIG = struct val x = 2+1 val b = x=7 end;');
const R22 = structRows(s22, 'S');
const SPEC22 = s22.specs('S');
must(E22, 'structure S : sig val x : int val b : bool end');
if (R22.map(r => r.value).join(',') !== '3,false') throw new Error('S0202 values');
/** The SIG card docking beside a frame: it lowers from above; each row's type then slides across into the plate's type. */
const Dock: React.FC<{G: ReturnType<typeof frameLayout>; plates: PlateD[]; spec: string[]; ids: string[]; lowerAt: number; clicks: number[]; name: string; cw?: number; dx?: number; o?: number}> =
  ({G, plates, spec, ids, lowerAt, clicks, name, cw = 360, dx = 0, o = 1}) => {
    const S = useS();
    const drop = S.ease(lowerAt, 26);
    const off = (1 - drop) * -330;
    const cx = G.box.x - cw - 6 + dx;
    const ys = ids.map(id => G.plates[id].y + 30);
    const heads = spec.map(sp => sp.slice(0, sp.indexOf(' : ') + 2));
    const tys = spec.map(sp => sp.slice(sp.indexOf(' : ') + 3));
    return (
      <div style={{position: 'absolute', inset: 0, opacity: o}}>
        <SigCard x={cx} y={G.box.y + off} w={cw} h={G.box.h} lines={heads} ys={ys.map(y => y + off)} name={name} />
        {tys.map((t, i) => {
          const p = plates.find(q => q.id === ids[i])!;
          const r = G.plates[ids[i]];
          const tgt = plateTypeX(r, p);
          const c0 = clicks[i];
          const mv = S.ease(c0, 14);
          const fuse = S.lin(c0 + 14, 10);
          const x0 = cx + 20 + heads[i].length * 27 * 0.6 + 27 * 0.6;
          const x = lerp(x0, tgt.x, mv), y = lerp(ys[i] + off, ys[i], 1) - 19;
          return (
            <React.Fragment key={i}>
              {S.f >= c0 && S.f < c0 + 24 ? <div style={{position: 'absolute', left: cx + cw - 10, top: ys[i] - 3, width: G.plates[ids[i]].x - (cx + cw) + 20, height: 6, borderRadius: 3, background: rgba(C.green, 0.8 * (1 - S.lin(c0 + 12, 12)))}} /> : null}
              <div style={{position: 'absolute', left: x, top: y + (S.f < c0 ? 0 : 0), fontFamily: MONO, fontSize: mv > 0 ? lerp(27, tgt.fs, mv) : 27, fontWeight: 700, color: TYC, whiteSpace: 'pre', opacity: 1 - fuse,
                textShadow: mv > 0.6 ? `0 0 14px ${rgba(TYC, 0.9)}` : undefined}}>{t}</div>
            </React.Fragment>
          );
        })}
      </div>
    );
  };
export const S0202: React.FC = () => {
  const S = useS();
  const plates = structPlates(R22, 0);
  const FX = 1060, FB = 820, FW = 420;
  const G = frameLayout(plates, {x: FX, base: FB, w: FW});
  const lowerAt = S.at('lower', 6);
  const clicks = [lowerAt + 40, lowerAt + 70];
  const fused = (id: string, i: number) => S.f >= clicks[i] + 14;
  const lock = S.ease('accept', 16, 30);
  return (
    <>
      <H>Matching</H>
      <Exchange x={100} y={250} e={E22} at={0} typed reply="accept" rd={30} s={30} />
      {lock > 0 ? <div style={{position: 'absolute', left: 100 + (E22.phrase.length + 3) * 18, top: 248, fontFamily: FONT, fontSize: 44, fontWeight: 900, color: C.green, transform: `scale(${0.6 + 0.4 * lock})`, opacity: lock}}>✓</div> : null}
      <FramedStructure name="S" plates={plates} at={0} lintel={0} x={FX} base={FB} w={FW}
        style={id => { const i = ['x', 'b'].indexOf(id); return i >= 0 && fused(id, i) ? {filter: `drop-shadow(0 0 ${10 * (1 - S.lin(clicks[i] + 14, 30))}px ${rgba(TYC, 0.9)})`} : undefined; }} />
      <Dock G={G} plates={plates} spec={SPEC22} ids={['x', 'b']} lowerAt={lowerAt} clicks={clicks} name="SIG" />
      {lock > 0 ? <div style={{position: 'absolute', left: G.box.x - 366 - 10, top: G.box.y - 10, width: G.box.w + 366 + 20, height: G.box.h + 20, borderRadius: 24, border: `4px solid ${rgba(C.green, 0.85 * lock)}`, boxShadow: `0 0 30px ${rgba(C.green, 0.4 * lock)}`}} /> : null}
      <In at="accept" d={36} x={G.box.x - 366} y={G.box.y + G.box.h + 30} w={G.box.w + 366} from="up"><Cap x={0} y={0} w={G.box.w + 366} s={28} c={C.text} center>every specification satisfied: <span style={{color: C.green}}>accepted</span></Cap></In>
    </>
  );
};

// ---------------------------------------------------------------- S0203 A view, not a copy
const s23 = new Session();
ex(s23, 'signature SIG = sig val x : int val b : bool end;');
const E23 = ex(s23, 'structure S : SIG = struct val x = 2+1 val b = false val s = "Garbage" end;');
const E23s = ex(s23, 'S.s;');
must(E23, 'structure S : sig val x : int val b : bool end'); must(E23s, 'Unbound value identifier: S.s');
const s23b = new Session();
ex(s23b, 'structure S = struct val x = 2+1 val b = false val s = "Garbage" end;');
const R23 = structRows(s23b, 'S');
const SIGP = ex(s23b, "signature SIG' = sig val x : int val b : bool end;"), SIGPP = ex(s23b, "signature SIG'' = sig val b : bool val s : string end;");
const E23v = ex(s23b, "structure S' : SIG' = S and S'' : SIG'' = S;");
const V1 = structRows(s23b, "S'").map(r => r.name), V2 = structRows(s23b, "S''").map(r => r.name);
if (V1.join() !== 'x,b' || V2.join() !== 'b,s') throw new Error('S0203 views');
export const S0203: React.FC = () => {
  const S = useS();
  const plates = structPlates(R23, 0);
  const ph2 = S.ease('views', 18);
  const FX = 1060, FB = 860, FW = 420;
  const G = frameLayout(plates, {x: FX, base: FB, w: FW});
  const lowerAt = S.at('three', 30);
  const clicks = [lowerAt + 34, lowerAt + 56];
  const goneAt = S.at('gone');
  const k1 = interpolate(S.f, [lowerAt + 26, goneAt, goneAt + 26], [0, 0.5, 1], CL);
  // phase 2: the original above, two views below
  const OX = 760, OB = 530, VW = 400;
  const GO = frameLayout(plates, {x: OX, base: OB, w: VW});
  const GL = frameLayout(plates, {x: 260, base: 960, w: VW}), GR = frameLayout(plates, {x: 1260, base: 960, w: VW});
  const kv = interpolate(S.f, [S.at('views', 30), S.at('views', 60), S.at('views', 86)], [0, 0.5, 1], CL);
  const sty = (hideId: string) => (id: string) => (id === hideId ? {opacity: 0} : undefined);
  const lines = S.ease('views', 20, 10);
  return (
    <>
      <H>A view, not a copy</H>
      {ph2 < 1 ? (
        <div style={{position: 'absolute', inset: 0, opacity: 1 - ph2}}>
          <Exchange x={100} y={250} e={E23} at="three" s={26} />
          <FramedStructure name="S" plates={plates} at={0} lintel={0} x={FX} base={FB} w={FW} style={sty('s')} />
          <KeyedPlate r={G.plates.s} p={plates.find(p => p.id === 's')!} k={k1} />
          <Dock G={G} plates={plates} spec={['val x : int', 'val b : bool']} ids={['x', 'b']} lowerAt={lowerAt} clicks={clicks} name="SIG" />
          <Exchange x={100} y={420} e={E23s} at="gone" d={30} s={30} />
          <In at="gone" d={50} x={100} y={560} w={700} from="up"><Cap x={0} y={0} w={700} s={30} c={C.text}>Matching keeps only what the signature mentions: <span style={{color: VALC}}>a view</span>.</Cap></In>
        </div>
      ) : null}
      {ph2 > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: ph2}}>
          <FramedStructure name="S" plates={plates} at={0} lintel={0} x={OX} base={OB} w={VW} />
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            {lines > 0 ? [GL, GR].map((g, i) => <line key={i} x1={960} y1={GO.box.y + GO.box.h} x2={lerp(960, g.box.x + g.box.w / 2, lines)} y2={lerp(GO.box.y + GO.box.h, g.box.y - 52, lines)} stroke={C.slate} strokeWidth={2.5} strokeDasharray="8 8" />) : null}
          </svg>
          {[{g: GL, x: 260, sig: SIGP, hide: 's', name: "S'"}, {g: GR, x: 1260, sig: SIGPP, hide: 'x', name: "S''"}].map(v => (
            <React.Fragment key={v.name}>
              <div style={{position: 'absolute', left: v.g.box.x, top: v.g.box.y - 52, fontFamily: MONO, fontSize: 22, whiteSpace: 'pre', color: C.text}}>{paintML(v.sig.phrase.slice('signature '.length, -1))}</div>
              <FramedStructure name={v.name} plates={plates} at={0} lintel={0} x={v.x} base={960} w={VW} style={sty(v.hide)} />
              <KeyedPlate r={v.g.plates[v.hide]} p={plates.find(p => p.id === v.hide)!} k={kv} />
            </React.Fragment>
          ))}
          <Cap x={GO.box.x + GO.box.w + 30} y={GO.box.y + 80} w={420} s={28} c={C.dim}>one structure,<br /><span style={{color: C.text}}>two views</span></Cap>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0204 At least as general (pause beat 1)
const s24 = new Session();
const T_nil = ex(s24, 'nil;'), T_id = ex(s24, 'fn x => x;'), T_34 = ex(s24, '[3,4];');
const SIG24 = ex(s24, "signature SIG = sig val n : 'a list val l : int list val f : 'a list -> 'a list end;");
const OK24 = ex(s24, 'structure S : SIG = struct val n = nil val l = nil fun f(x) = x end;');
const TRUE24 = ex(s24, 'true :: S.n;');
const BAD24 = ex(s24, 'structure S : SIG = struct val n = [3,4] val l = nil fun f(x) = x end;');
must(T_nil, "[] : 'a list"); must(T_id, "fn : 'a -> 'a"); must(T_34, '[3,4] : int list'); must(TRUE24, '[true] : bool list');
must(OK24, "structure S : sig val n : 'a list val l : int list val f : 'a list -> 'a list end");
if (BAD24.lines[0].k !== 'tyerr' || (BAD24.lines[0] as any).want !== "'a list" || (BAD24.lines[0] as any).got !== 'int list') throw new Error('S0204 rejection');
const LISTC: [string, string][] = [['int list', C.blue], ['bool list', C.green], ['string list', C.teal], ['real list', '#ff8fd0']];
const Chip: React.FC<{x: number; y: number; txt: string; c?: string | null; w?: number; o?: number; red?: number}> = ({x, y, txt, c = null, w = 300, o = 1, red = 0}) => {
  const col = red > 0 ? ERRC : c;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: 70, borderRadius: 35, boxSizing: 'border-box', border: `3px solid ${col ? rgba(col, 0.95) : rgba('#ffffff', 0.7)}`, background: col ? rgba(col, 0.32) : rgba('#ffffff', 0.06), boxShadow: col ? `0 0 22px ${rgba(col, 0.45)}` : `inset 0 0 18px ${rgba('#ffffff', 0.15)}`,
      display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.text, whiteSpace: 'pre', opacity: o}}>{txt}</div>
  );
};
const Slot: React.FC<{x: number; y: number; w: number; label: string; c: string; sub?: string}> = ({x, y, w, label, c, sub}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: 110, borderRadius: 22, border: `4px dashed ${c}`, background: rgba(c, 0.08)}}>
    <div style={{position: 'absolute', left: 0, right: 0, top: 118, textAlign: 'center', fontFamily: MONO, fontSize: 28, fontWeight: 700, color: c}}>{label}</div>
    {sub ? <div style={{position: 'absolute', left: 0, right: 0, top: 156, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 600, color: C.dim}}>{sub}</div> : null}
  </div>
);
export const S0204: React.FC = () => {
  const S = useS();
  const qAt = S.at('question'), aAt = S.at('answer');
  const pre = 1 - S.lin(qAt - 8, 8);
  const cyc = (t0: number) => Math.floor(Math.max(0, S.f - t0) / 26) % LISTC.length;
  const nilT = (val => val)((T_nil.lines[0] as any).type), idT = (T_id.lines[0] as any).type;
  const drop1 = S.ease('clear', 20, 26), drop2 = S.ease('clear', 20, 56);
  const cyAt = S.at('cycle');
  const [cn, cc] = LISTC[cyc(cyAt)];
  const idDrop = S.ease('cycle', 18, 30);
  // answer
  const a = S.f >= aAt;
  const [an, ac] = LISTC[cyc(aAt + 16)];
  const clashAt = aAt + 16 + 26; // the first change: int list (blue) to bool list (green)
  const clash = S.f >= clashAt;
  const chipDrop = S.ease(aAt, 16, 4);
  return (
    <>
      <H>At least as general</H>
      {pre > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: pre}}>
          <Illus x={1600} y={140} />
          {/* nil: a clear chip that takes the colour of each slot it drops into */}
          <In at="clear" x={100} y={250} from="up"><Chip x={0} y={0} txt={`nil : ${nilT}`} w={320} /></In>
          {S.on('clear') ? (
            <>
              <Slot x={100} y={420} w={340} label="int list" c={C.blue} />
              <Slot x={500} y={420} w={340} label="bool list list" c={C.green} />
              {drop1 > 0 ? <Chip x={110} y={lerp(260, 440, drop1)} txt="nil" c={drop1 > 0.9 ? C.blue : null} w={320} /> : null}
              {drop2 > 0 ? <Chip x={510} y={lerp(260, 440, drop2)} txt="nil" c={drop2 > 0.9 ? C.green : null} w={320} /> : null}
            </>
          ) : null}
          {/* a polymorphic specification: one slot standing for every list type at once */}
          {S.on('cycle') ? (
            <>
              <Slot x={1060} y={420} w={420} label="'a list" c={cc} sub={cn} />
              <Chip x={1080} y={lerp(260, 440, idDrop)} txt={`fn x => x : ${idT}`} w={380} />
              <Cap x={1510} y={440} w={340} s={26} c={C.dim} o={S.lin('cycle', 10, 40)}>fits every list type</Cap>
            </>
          ) : null}
          <Listing x={100} y={680} lines={['signature SIG = sig', "  val n : 'a list", '  val l : int list', "  val f : 'a list -> 'a list", 'end']} at="cycle" d={50} typed s={26} />
          <Exchange x={100} y={900} e={OK24} at="cycle" d={70} rate={3} s={24} />
        </div>
      ) : null}
      {/* the pause: only the question */}
      {S.f >= qAt - 8 ? (
        <div style={{opacity: S.lin(qAt - 8, 8) * (1 - 0.0 * (a ? 1 : 0))}}>
          <Question x={100} y={a ? 220 : 300} w={1300}>
            <div style={{fontFamily: FONT, fontSize: 32, fontWeight: 600, color: C.text, marginBottom: 14}}><span style={{fontFamily: MONO}}>SIG</span> asks for <span style={{fontFamily: MONO, color: TYC}}>val n : 'a list</span>. What's wrong with this?</div>
            <div style={{fontFamily: MONO, fontSize: 28, whiteSpace: 'pre', lineHeight: 1.5}}>
              <div>{paintML('structure S : SIG = struct')}</div>
              <div style={{background: rgba(C.amber, 0.18), boxShadow: `inset 5px 0 0 ${C.amber}`, borderRadius: 6, paddingLeft: 10, marginLeft: -10}}>{paintML('  val n = [3,4]')}</div>
              <div>{paintML('  val l = nil')}</div>
              <div>{paintML('  fun f(x) = x')}</div>
              <div>{paintML('end')}</div>
            </div>
          </Question>
          <Ring x={1640} y={480} />
        </div>
      ) : null}
      {a ? (
        <>
          <Slot x={1060} y={640} w={420} label="'a list" c={clash ? C.green : ac} sub={clash ? 'bool list' : an} />
          <Chip x={1080} y={lerp(520, 660, chipDrop)} txt={`[3,4] : ${(T_34.lines[0] as any).type}`} c={C.blue} red={clash ? 1 : 0} w={380} />
          {clash ? <Exchange x={1520} y={660} e={TRUE24} at={clashAt} d={4} noReply s={28} /> : null}
          {clash ? <Cap x={1520} y={720} w={360} s={24} c={C.dim}>would have to be legal</Cap> : null}
          <Exchange x={100} y={860} e={BAD24} at={clashAt} d={20} replyOnly s={28} />
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0205 Exceptions in structures
const s25 = new Session();
const SRC25 = ['structure S = struct', '  exception Barf', '  exception Crap = Barf', '  fun f(x) = if x=0 then raise Barf', '             else if x=1 then raise Crap else 7', 'end'];
const E25 = ex(s25, SRC25.join(' ') + ';');
const R25 = structRows(s25, 'S');
const F4 = ex(s25, 'S.f(4);'), F0 = ex(s25, 'S.f(0);'), F1 = ex(s25, 'S.f(1);');
must(E25, 'structure S : sig exception Barf exception Crap val f : int -> int end');
must(F4, '7 : int'); must(F0, 'uncaught exception Barf'); must(F1, 'uncaught exception Barf');
export const S0205: React.FC = () => {
  const S = useS();
  const plates = structPlates(R25, 0);
  const FX = 1330, FB = 820, FW = 480;
  const G = frameLayout(plates, {x: FX, base: FB, w: FW});
  const home = {x: 1180, y: (G.plates['exception Barf'].y + G.plates['exception Crap'].y) / 2 + 30};
  const aliasAt = S.at('alias', 10);
  const turn0 = S.ease(aliasAt, 40, 14);
  const z0 = S.at('zero', 26), o0 = S.at('one', 26);
  const fly1 = S.ease(z0, 22), fly2 = S.ease(o0, 30);
  let tok: {x: number; y: number; face: string; back: string; turn: number; o: number} | null = null;
  if (S.f >= aliasAt) tok = {x: home.x, y: home.y, face: 'Barf', back: 'Crap', turn: turn0, o: S.lin(aliasAt, 8)};
  if (S.f >= z0) tok = {x: home.x, y: lerp(home.y, 300, fly1), face: 'Barf', back: 'Crap', turn: 1, o: 1 - S.lin(z0 + 40, 10)};
  if (S.f >= o0 - 10) tok = {x: home.x, y: lerp(home.y, 300, fly2), face: 'Barf', back: 'Crap', turn: 0.5 + 0.5 * fly2, o: S.lin(o0 - 10, 8)};
  return (
    <>
      <H>Exceptions in structures</H>
      <Listing x={100} y={270} lines={SRC25} at="struct" typed s={28} hl={i => (i === 2 && S.on('alias') ? C.amber : undefined)} />
      <FramedStructure name="S" plates={plates} at="struct" lintel="struct" x={FX} base={FB} w={FW} />
      {tok ? <ExnToken x={tok.x} y={tok.y} face={tok.face} back={tok.back} turn={tok.turn} o={tok.o} /> : null}
      {S.on('alias', 20) ? <Cap x={home.x - 150} y={home.y + 74} w={300} s={22} c={C.dim} center o={S.lin('alias', 10, 20) * (S.f < z0 ? 1 : 0)}>one exception, two names</Cap> : null}
      <Exchange x={100} y={600} e={F4} at="seven" s={30} />
      <Exchange x={100} y={720} e={F0} at="zero" reply={z0} rd={20} s={30} />
      <Exchange x={100} y={840} e={F1} at="one" reply={o0} rd={30} s={30} />
    </>
  );
};
