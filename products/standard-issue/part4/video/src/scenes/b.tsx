// Chapter 1: Structures (S0101–S0103). The framed structure (the binding tower, boxed) is introduced here.
import React from 'react';
import {checkerboard} from '@remotion/effects/checkerboard';
import {C, FONT, MONO, In, H, rgba, useS, interpolate, CL} from '../kit';
import {Session, ex, Exchange, exReplyAt, Tower, Plate, PlateD, towerLayout, Fx, Mono, Cap, wordAt, clamp01, lerp, paintML, TYC, VALC, CONC, ERRC, KWC, Illus} from '../motifs';
import {FramedStructure, structPlates, structRows, frameLayout, TypePlate, Listing, rowId, Row} from '../modmotifs';

type SS = ReturnType<typeof useS>;
const CW = (s: number) => s * 0.6; // JetBrains Mono advance

// one session for the chapter: S is bound once, then looked into and opened
const SRC = ['struct', '  type t = int', '  val x = 3', '  fun f(x) = if x=0 then 1 else x*f(x-1)', 'end'];
const s1 = new Session();
const BIND = ex(s1, 'structure S = ' + SRC.join(' ') + ';');
const ROWS: Row[] = structRows(s1, 'S');
const qX = ex(s1, 'x;'), qSx = ex(s1, 'S.x;'), qSf = ex(s1, 'S.f(S.x);'), qSt = ex(s1, 'S.x : S.t;');
const qLet = ex(s1, 'let open S in f(x) end;');
const qOpen = ex(s1, 'open S;'), qFx = ex(s1, 'f(x);');
const want = (e: typeof qX, txt: string) => { const got = e.lines.map(l => (l as any).text ?? `${(l as any).value} : ${(l as any).type}`).join(' / '); if (got !== txt) throw new Error(`${e.phrase}: ${got}`); };
want(qX, 'Unbound value identifier: x'); want(qSx, '3 : int'); want(qSf, '6 : int'); want(qSt, '3 : S.t'); want(qLet, '6 : int'); want(qFx, '6 : int');
if (ROWS.map(r => r.kind + ' ' + r.name).join(',') !== 'type t,val x,val f') throw new Error('S rows changed');

// ---------------------------------------------------------------- S0101 An environment you can name
export const S0101: React.FC = () => {
  const S = useS();
  const LX = 100, LY = 300, fs = 30, lh = fs * 1.45, rate = 1.8;
  const lineCue = [S.at('struct'), wordAt('S0101', 't'), wordAt('S0101', 'x'), wordAt('S0101', 'f'), 0];
  lineCue[4] = lineCue[3] + Math.ceil(SRC[3].length / rate) + 4;
  const done = (i: number) => lineCue[i] + Math.ceil(SRC[i].length / rate) + 2;
  const plates = structPlates(ROWS, (i) => done(i + 1));
  const FX = 1000, FB = 760, FW = 420;
  const G = frameLayout(plates, {x: FX, base: FB, w: FW});
  const bindAt = S.at('binding');
  const drift = S.ease('notop', 40);
  const TX = 1500, TW = 360;
  return (
    <>
      <H>An environment you can name</H>
      {/* `structure S =` types in before `struct` */}
      <Listing x={LX} y={LY - lh} lines={['structure S =']} at="binding" s={fs} />
      <Listing x={LX} y={LY} lines={SRC} at="struct" s={fs} lineAt={i => lineCue[i]} rate={rate}
        hl={i => (i >= 1 && i <= 3 && S.f >= done(i) && S.f < done(i) + 24 ? C.slate : undefined)} />
      <FramedStructure name="S" plates={plates} at="struct" lintel={bindAt + 8} x={FX} base={FB} w={FW} />
      {/* the top-level tower gets no plate: a faint copy drifts toward it and fades halfway */}
      <Tower plates={[]} at="struct" x={TX} base={900} w={TW} label="top level" />
      {drift > 0 && drift < 1 ? plates.map(p => {
        const r = G.plates[p.id];
        return (
          <div key={p.id} style={{position: 'absolute', left: lerp(r.x, TX - 30, drift * 0.55), top: lerp(r.y, r.y + 140, drift * 0.55), opacity: 0.45 * Math.sin(Math.PI * Math.min(1, drift * 1.1)) * (1 - drift)}}>
            {p.value === '' ? <TypePlate text={p.name} w={r.w} /> : <Plate name={p.name} value={p.value} type={p.type} w={r.w} />}
          </div>
        );
      }) : null}
      <In at="notop" d={34} x={TX - 20} y={960} w={TW + 40} from="up"><Cap x={0} y={0} s={24} c={C.dim} w={TW + 40} center>no new plate</Cap></In>
      <Exchange x={LX} y={880} e={BIND} at="reply" replyOnly s={28} />
    </>
  );
};

// ---------------------------------------------------------------- S0102 Qualified names
/** A small gold chevron pointing down, the lookup. */
const Chevron: React.FC<{x: number; y: number; o?: number}> = ({x, y, o = 1}) => (
  <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: o}}>
    <polygon points={`${x - 16},${y - 22} ${x + 16},${y - 22} ${x},${y}`} fill={VALC} stroke="#000" strokeOpacity={0.4} strokeWidth={2} />
  </svg>
);
/** Position along a list of stops, each reached `step` frames after the last, starting at t0. */
const walk = (S: SS, t0: number, stops: [number, number][], step: number): [number, number] | null => {
  if (S.f < t0) return null;
  const k = (S.f - t0) / step;
  const i = Math.min(stops.length - 1, Math.floor(k));
  if (i >= stops.length - 1) return stops[stops.length - 1];
  const u = interpolate(k - i, [0, 1], [0, 1], {...CL, easing: (t: number) => t * t * (3 - 2 * t)});
  return [lerp(stops[i][0], stops[i + 1][0], u), lerp(stops[i][1], stops[i + 1][1], u)];
};
export const S0102: React.FC = () => {
  const S = useS();
  const FX = 900, FB = 800, FW = 420;
  const plates = structPlates(ROWS, 0);
  const G = frameLayout(plates, {x: FX, base: FB, w: FW});
  const TX = 1500, TW = 360, TB = 900;
  const slot = towerLayout([{id: 'x', name: 'x', value: '', type: '', at: 0}], {x: TX, base: TB, w: TW}).x;
  const row = (id: string) => G.plates[id];
  const cx = (id: string) => row(id).x + 70, cy = (id: string) => row(id).y + 4;
  const lin = {x: G.lintel.x + G.lintel.w / 2, y: G.lintel.y + 2}, dot = {x: G.lintel.x + G.lintel.w / 2, y: G.lintel.y + 60};
  // the walks
  const tU = S.at('unbound', 4), tQ = S.at('qual', 30), tT = S.at('twice', 10), tTy = S.at('types', 70);
  const pU = walk(S, tU, [[slot.x + TW / 2, slot.y - 200], [slot.x + TW / 2, slot.y + 4]], 22);
  const pQ = walk(S, tQ, [[lin.x, lin.y - 60], [lin.x, lin.y + 4], [dot.x, dot.y], [cx('x'), cy('x')]], 12);
  const pF = walk(S, tT, [[lin.x, lin.y - 60], [lin.x, lin.y + 4], [cx('f'), cy('f')], [lin.x, lin.y + 4], [cx('x'), cy('x')]], 7);
  const pT = walk(S, tTy, [[lin.x, lin.y - 60], [lin.x, lin.y + 4], [dot.x, dot.y], [cx('type t'), cy('type t')]], 12);
  const live = [pU && S.f < tQ ? pU : null, pQ && S.f < tT ? pQ : null, pF && S.f < tTy ? pF : null, pT].filter(Boolean)[0] as [number, number] | undefined;
  const gapO = S.lin(tU + 18, 10);
  const lit = (id: string, t0: number, t1: number) => S.f >= t0 && S.f < t1;
  return (
    <>
      <H>Qualified names</H>
      <FramedStructure name="S" plates={plates} at={0} lintel={0} x={FX} base={FB} w={FW}
        style={id => (lit(id, tQ + 30, tT) && id === 'x') || (lit(id, tT + 12, tTy) && (id === 'f' || id === 'x')) || (S.f >= tTy + 34 && id === 'type t') ? {filter: `drop-shadow(0 0 14px ${rgba(VALC, 0.9)})`} : undefined} />
      <Tower plates={[]} at={0} x={TX} base={TB} w={TW} label="top level" />
      {/* where x would be: a transparent gap, drawn as an image editor's checkerboard */}
      {gapO > 0 ? (
        <div style={{opacity: gapO}}>
          <Fx x={slot.x} y={slot.y} w={slot.w} h={slot.h} effects={[checkerboard({colors: ['#c3c8d6', '#f2f4f8'], cellSize: 15})]}>
            <div style={{position: 'absolute', inset: 0, background: '#fff', borderRadius: 12}} />
          </Fx>
          <div style={{position: 'absolute', left: slot.x, top: slot.y, width: slot.w, height: slot.h, borderRadius: 12, border: `3px dashed ${rgba(ERRC, 0.9)}`}} />
          <Mono x={slot.x + 14} y={slot.y + 12} s={26} c="#2a3150">x</Mono>
        </div>
      ) : null}
      {live ? <Chevron x={live[0]} y={live[1]} /> : null}
      <Exchange x={100} y={270} e={qX} at="unbound" reply="unbound" rd={44} s={34} />
      <Exchange x={100} y={420} e={qSx} at="qual" reply="qual" rd={30 + 40} s={34} />
      <Exchange x={100} y={570} e={qSf} at="twice" reply="twice" rd={10 + 32} s={34} />
      <Exchange x={100} y={720} e={qSt} at="types" reply="types" rd={70 + 40} s={34} />
      <In at="types" d={10} x={100} y={880} w={700} from="up"><Cap x={0} y={0} s={28} c={C.dim} w={720}><span style={{fontFamily: MONO, color: TYC}}>S.t</span> is the type <span style={{fontFamily: MONO, color: TYC}}>t</span> declared in <span style={{fontFamily: MONO}}>S</span>: <span style={{fontFamily: MONO, color: TYC}}>int</span></Cap></In>
      <In at="qual" d={6} x={FX - 30} y={FB + 40} w={480} from="up"><Cap x={0} y={0} s={26} c={C.dim} w={480} center>a structure path, a dot, an identifier</Cap></In>
    </>
  );
};

// ---------------------------------------------------------------- S0103 Opening a structure
/** The framed structure with walls that fold down flat (open = 1) like a box opened out, rows lying loose inside. */
const FoldFrame: React.FC<{plates: PlateD[]; x: number; base: number; w: number; open: number; name: string; dx?: number; loose?: number; hide?: (id: string) => number}> = ({plates, x, base, w, open, name, dx = 0, loose = 0, hide}) => {
  const G = frameLayout(plates, {x, base, w});
  const b = G.box, D = 40 * open;
  const wall = rgba(C.slate, 0.7), flap = `linear-gradient(180deg, ${rgba(C.slate, 0.3)}, ${rgba(C.slate, 0.12)})`;
  return (
    <div style={{position: 'absolute', left: dx, top: 0, width: 1920, height: 1080}}>
      {/* floor */}
      <div style={{position: 'absolute', left: b.x, top: b.y, width: b.w, height: b.h, borderRadius: 18, background: rgba(C.slate, 0.04 + 0.05 * open), border: `2px dashed ${rgba(C.slate, 0.4 * open)}`}} />
      {/* side and bottom walls: edges when closed, flaps lying outward when open */}
      <div style={{position: 'absolute', left: b.x - D, top: b.y + 44, width: D + 3, height: b.h - 44, background: open > 0.05 ? flap : 'none', borderLeft: `3px solid ${wall}`, borderTop: open > 0.05 ? `2px solid ${wall}` : 'none', borderBottom: open > 0.05 ? `2px solid ${wall}` : 'none', borderRadius: '10px 0 0 10px'}} />
      <div style={{position: 'absolute', left: b.x + b.w - 3, top: b.y + 44, width: D + 3, height: b.h - 44, background: open > 0.05 ? flap : 'none', borderRight: `3px solid ${wall}`, borderTop: open > 0.05 ? `2px solid ${wall}` : 'none', borderBottom: open > 0.05 ? `2px solid ${wall}` : 'none', borderRadius: '0 10px 10px 0'}} />
      <div style={{position: 'absolute', left: b.x, top: b.y + b.h - 3, width: b.w, height: D + 3, background: open > 0.05 ? flap : 'none', borderBottom: `3px solid ${wall}`, borderLeft: open > 0.05 ? `2px solid ${wall}` : 'none', borderRight: open > 0.05 ? `2px solid ${wall}` : 'none', borderRadius: '0 0 12px 12px'}} />
      {/* the lintel folds back over the top edge */}
      <div style={{position: 'absolute', left: b.x, top: b.y, width: b.w, height: 44, perspective: 700}}>
        <div style={{width: '100%', height: '100%', transformOrigin: '50% 0%', transform: `rotateX(${open * 180}deg)`, background: rgba(C.slate, 0.25), border: `3px solid ${wall}`, borderRadius: '16px 16px 0 0', boxSizing: 'border-box', textAlign: 'center', lineHeight: '38px', fontFamily: MONO, fontWeight: 700, fontSize: 30, color: C.text, letterSpacing: 2}}><span style={{display: 'inline-block', transform: open > 0.5 ? 'rotateX(180deg)' : undefined}}>{name}</span></div>
      </div>
      {plates.map((p, i) => {
        const r = G.plates[p.id];
        const rot = loose * (i % 2 ? 3 : -2.5), sh = loose * (i % 2 ? 18 : -14);
        const o = 1 - (hide?.(p.id) ?? 0);
        return (
          <div key={p.id} style={{position: 'absolute', left: r.x + sh, top: r.y, transform: `rotate(${rot}deg)`, opacity: o}}>
            {p.value === '' ? <TypePlate text={p.name} w={r.w} /> : <Plate name={p.name} value={p.value} type={p.type} w={r.w} />}
          </div>
        );
      })}
    </div>
  );
};
export const S0103: React.FC = () => {
  const S = useS();
  const plates = structPlates(ROWS, 0);
  const FX = 300, FB = 830, FW = 400;
  const G = frameLayout(plates, {x: FX, base: FB, w: FW});
  // open inside the let, find f and x, close at `end` and step outside the brackets, then open at top level
  const o1 = S.ease('open', 18) * (1 - S.ease('inside', 18));
  const out = S.ease('inside', 26, 10);
  const topAt = S.at('top');
  const o2 = S.ease(topAt, 16);
  const fly = S.ease(topAt, 28, 18);
  const loose = Math.max(o1, o2 * (1 - fly));
  const bracketO = 1 - 0.75 * S.ease('inside', 18, 6);
  // body tokens: `in f(x) end` at the bracket's foot
  const BX = 130, BY = 920, bs = 40;
  const fTok = {x: BX + CW(bs) * 3.5, y: BY}, xTok = {x: BX + CW(bs) * 5.5, y: BY};
  const sixAt = S.at('six');
  const lf = S.ease(sixAt, 14), lx = S.ease(sixAt, 14, 8);
  const lineO = 1 - S.lin('inside', 10);
  const TX = 1460, TW = 400, TB = 960;
  const landAt = topAt + 18 + 28;
  const towerPlates: PlateD[] = plates.map(p => ({...p, at: landAt}));
  const TL = towerLayout(towerPlates, {x: TX, base: TB, w: TW});
  const DX = 620 * out; // the frame steps outside the brackets
  const pc = (id: string) => G.plates[id];
  return (
    <>
      <H>Opening a structure</H>
      {/* let … in … end, drawn as brackets around the frame */}
      <div style={{position: 'absolute', left: 100, top: 340, width: 760, height: 660, borderRadius: 26, border: `3px solid ${rgba(C.teal, 0.7)}`, background: rgba(C.teal, 0.04), opacity: bracketO * S.lin(0, 10)}}>
        <div style={{position: 'absolute', left: 26, top: 14, fontFamily: MONO, fontSize: bs, whiteSpace: 'pre'}}><span style={{color: KWC, fontWeight: 700}}>let</span> <span style={{color: KWC, fontWeight: 700}}>open</span> S</div>
      </div>
      <div style={{position: 'absolute', left: BX, top: BY - 4, fontFamily: MONO, fontSize: bs, whiteSpace: 'pre', opacity: bracketO * S.lin(0, 10)}}><span style={{color: KWC, fontWeight: 700}}>in</span> f(x) <span style={{color: KWC, fontWeight: 700}}>end</span></div>
      <FoldFrame plates={plates} x={FX} base={FB} w={FW} open={Math.max(o1, o2)} loose={loose} name="S" dx={DX} hide={() => (S.f >= landAt ? 1 : 0)} />
      {/* f and x in the body find their rows directly */}
      {lineO > 0 ? (
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: lineO}}>
          {lf > 0 ? <line x1={fTok.x} y1={fTok.y} x2={lerp(fTok.x, pc('f').x + 40, lf)} y2={lerp(fTok.y, pc('f').y + 30, lf)} stroke={VALC} strokeWidth={4} strokeLinecap="round" /> : null}
          {lx > 0 ? <line x1={xTok.x} y1={xTok.y} x2={lerp(xTok.x, pc('x').x + 40, lx)} y2={lerp(xTok.y, pc('x').y + 30, lx)} stroke={VALC} strokeWidth={4} strokeLinecap="round" /> : null}
        </svg>
      ) : null}
      {/* plates fly to the top-level tower, and stay */}
      {fly > 0 && S.f < landAt ? plates.map(p => {
        const a = G.plates[p.id], z = TL[p.id];
        return (
          <div key={p.id} style={{position: 'absolute', left: lerp(a.x + DX, z.x, fly), top: lerp(a.y, z.y, fly)}}>
            {p.value === '' ? <TypePlate text={p.name} w={lerp(a.w, z.w, fly)} /> : <Plate name={p.name} value={p.value} type={p.type} w={lerp(a.w, z.w, fly)} />}
          </div>
        );
      }) : null}
      <Tower plates={towerPlates} at={0} x={TX} base={TB} w={TW} label="top level" style={id => (plates.find(p => p.id === id)!.value === '' ? {opacity: 0} : undefined)} />
      {S.f >= landAt ? plates.filter(p => p.value === '').map(p => <div key={p.id} style={{position: 'absolute', left: TL[p.id].x, top: TL[p.id].y}}><TypePlate text={p.name} w={TL[p.id].w} /></div>) : null}
      <Exchange x={960} y={250} e={qLet} at="open" reply={sixAt} rd={20} s={30} />
      <In at="inside" d={4} x={960} y={360} w={460} from="up"><Cap x={0} y={0} s={26} c={C.dim} w={460}>visible only inside the <span style={{fontFamily: MONO, color: C.text}}>let</span></Cap></In>
      <Exchange x={1460} y={250} e={qOpen} at="top" noReply s={30} />
      <Exchange x={1460} y={310} e={qFx} at={landAt} d={6} s={30} />
    </>
  );
};
