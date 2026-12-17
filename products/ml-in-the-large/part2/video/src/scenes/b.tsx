// Chapters 1–2: sketch with signatures (S0101 fisheye, S0102 the buckets), a structure and its views
// (S0201 lookup traced, S0202 dropShadow).
import React from 'react';
import {fisheye} from '@remotion/effects/fisheye';
import {dropShadow} from '@remotion/effects/drop-shadow';
import {C, FONT, MONO, H, rgba, useS} from '../kit';
import {SmlListing, Fx, Lab, Mono, Mark, Illus, ez, lerp, clamp01, paintSml, smlLine, lineY, colX} from '../motifs';
import {OTABLE, TTABLE, SYMTBL, SYMTBL_OT, lines} from '../code';
import {T4, RUN, trace, real, hash} from '../symtbl';
import {wordF, BucketRow, BucketPairs, bucketGeo, slotXY, PairChip, ModBox} from './common';

// ================================================================ S0101 Start in the middle
const STK = {x: 100, y: 236, w: 960, h: 680};
const LAY = [{t: 'parser', y: 0, h: 110, c: C.slate}, {t: 'symbol table', y: 128, h: 420, c: C.gold}, {t: 'symbols and values', y: 566, h: 110, c: C.slate}];
const OT = {x: 30, s: 26}; // OTable inside the middle layer (stack-local)
export const S0101: React.FC = () => {
  const S = useS();
  const fM = S.at('mid'), fS = S.at('sketch'), fF = S.at('free'), fL = S.at('long'), fW = S.at('freeword');
  // the bulge rises on "intermediate", holds, then relaxes before OTable is written
  const bulge = S.on('mid') ? ez(S, fM, 18) * (1 - ez(S, fM + 54, 22)) : 0;
  const write = S.on('sketch') ? clamp01((S.f - fS) / 40) : 0;
  const ol = lines(OTABLE);
  const ghost = S.on('free') ? ez(S, fF, 16) : 0;
  // where Sym and Val occur in OTable (lines 5 and 6, 1-based)
  const occ: {name: 'Sym' | 'Val'; line: number; col: number}[] = [];
  ol.forEach((ln, i) => { for (const nm of ['Sym', 'Val'] as const) { let k = ln.indexOf(nm + '.'); while (k >= 0) { occ.push({name: nm, line: i + 1, col: k}); k = ln.indexOf(nm + '.', k + 1); } } });
  const GX = {Sym: {x: 1420, y: 500}, Val: {x: 1420, y: 700}};
  return (
    <>
      <H>Start in the middle</H>
      <Fx x={STK.x} y={STK.y} w={STK.w} h={STK.h} effects={bulge > 0.001 ? [fisheye({fieldOfView: 0.05 + 2.1 * bulge, center: [0.5, (LAY[1].y + LAY[1].h / 2) / STK.h], radius: 0.62, zoom: 1})] : []}>
        {LAY.map((l, i) => (
          <div key={i} style={{position: 'absolute', left: 0, top: l.y, width: STK.w, height: l.h, boxSizing: 'border-box', borderRadius: 18, border: `3px solid ${rgba(l.c, i === 1 ? 0.85 : 0.5)}`, background: rgba(l.c, i === 1 ? 0.1 : 0.06)}}>
            <div style={{position: 'absolute', left: 26, top: i === 1 ? 18 : l.h / 2 - 22, fontFamily: FONT, fontSize: 34, fontWeight: 800, color: i === 1 ? C.gold : C.dim}}>{l.t}</div>
          </div>
        ))}
        {write > 0 ? <SmlListing x={OT.x} y={LAY[1].y + 66} w={STK.w - 2 * OT.x} s={OT.s} code={OTABLE} show={i => clamp01(write * ol.length - i)} style={{background: 'transparent', border: 'none', boxShadow: 'none'}} /> : null}
      </Fx>
      <Illus x={STK.x} y={STK.y + STK.h + 16} />
      {S.on('sketch') ? <Lab x={1120} y={262} w={740} s={30} c={C.text} weight={600} o={ez(S, fS + 20, 12)}>Sketch a structure by writing its <span style={{color: C.gold}}>signature</span>. <span style={{color: C.dim}}>OTable is </span><span style={{color: C.teal}}>opaque</span><span style={{color: C.dim}}>: few implementation details.</span></Lab> : null}
      {/* Sym and Val: imagined structures outside the stack, free in OTable */}
      {ghost > 0 ? (
        <>
          {(['Sym', 'Val'] as const).map(nm => (
            <ModBox key={nm} x={GX[nm].x} y={GX[nm].y} w={400} h={120} name={nm} c={C.teal} dashed o={ghost} s={28}>
              <Mono x={26} y={34} s={30} c={C.dim}>{nm === 'Sym' ? 'type sym' : 'type value'}</Mono>
            </ModBox>
          ))}
          {/* each use, outlined where it stands */}
          {occ.map((o, i) => (
            <div key={i} style={{position: 'absolute', left: colX(STK.x + OT.x, OT.s, o.col) - 4, top: lineY(STK.y + LAY[1].y + 66, OT.s, o.line) - OT.s * 0.72, width: OT.s * 0.6 * 3 + 8, height: OT.s * 1.42, boxSizing: 'border-box', border: `2.5px dashed ${C.teal}`, borderRadius: 6, opacity: ez(S, fF + 6 + i * 4, 10)}} />
          ))}
          {/* and joined, from the end of its line, to the imagined structure */}
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            {[5, 6].flatMap(li => (['Sym', 'Val'] as const).map((nm, j) => {
              const x0 = colX(STK.x + OT.x, OT.s, ol[li - 1].length) + 10, y0 = lineY(STK.y + LAY[1].y + 66, OT.s, li);
              const G = GX[nm], y1 = G.y + 60;
              return <path key={li + nm} d={`M${x0},${y0} C${x0 + 120},${y0} ${G.x - 140},${y1} ${G.x},${y1}`} fill="none" stroke={C.teal} strokeWidth={3} strokeDasharray="9 8" opacity={0.8 * ez(S, fF + 14 + (li - 5) * 6 + j * 3, 12)} />;
            }))}
          </svg>
        </>
      ) : null}
      {S.on('long') ? <Lab x={1120} y={392} s={30} c={C.text} weight={600} o={ez(S, fL, 12)}><span style={{fontFamily: MONO, color: C.teal}}>Sym.sym</span>: a long type constructor</Lab> : null}
      {S.on('freeword') ? <Lab x={1420} y={856} w={440} s={28} c={C.teal} o={ez(S, fW, 12)}>free in OTable: mentioned, declared nowhere in it</Lab> : null}
    </>
  );
};

// ================================================================ S0102 Choosing an implementation
const G2 = bucketGeo(260, 390);
const ALIST = [...RUN].reverse(); // the same four updates as an association list: newest first
export const S0102: React.FC = () => {
  const S = useS();
  const fA = S.at('alist'), fR = S.at('array'), fH = S.at('hash'), fQ = S.at('req'), fD = S.at('drop'), fB = S.at('buckets'), fT = S.at('ttable');
  const phase = (a: number, b: number) => (S.f < a ? 0 : ez(S, a, 14) * (1 - ez(S, b - 6, 10)));
  const pA = phase(fA, fR), pR = phase(fR, fH), pH = S.on('hash') ? ez(S, fH, 16) : 0;
  // association list: a pointer walks pair by pair to "pi" (last)
  const walkStep = S.on('alist') ? Math.min(ALIST.length - 1, Math.floor(Math.max(0, S.f - fA - 30) / 22)) : 0;
  // array: the card flies to a slot and bounces off
  const tR = S.f - fR - 20;
  const bounce = tR < 0 ? 0 : tR < 16 ? tR / 16 : Math.max(0, 1 - (tR - 16) / 14) * 0.55 + 0.45 * Math.exp(-(tR - 16) / 6) * 0;
  // hash: "pi" drops into bucket 2
  const n = hash('pi');
  const drop = S.on('drop') ? ez(S, fD + 20, 20) : 0;
  const slot = slotXY(G2, n, 0);
  const card = {x: slot.x, y: lerp(268, slot.y, drop)};
  const full = S.on('buckets') ? ez(S, fB + 10, 20) : 0;
  return (
    <>
      <H>Choosing an implementation</H>
      {/* 1: an association list */}
      {pA > 0 ? (
        <div style={{opacity: pA}}>
          <Lab x={120} y={260} s={28} c={C.slate}>an association list</Lab>
          {ALIST.map((pr, i) => (
            <React.Fragment key={i}>
              <PairChip x={140 + i * 330} y={470} p={pr} w={260} s={28} c={i === walkStep && i === ALIST.length - 1 && S.f > fA + 30 + 22 * 3 + 8 ? C.green : C.blue} glow={i === walkStep ? 0.6 : 0} />
              {i < ALIST.length - 1 ? <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}><line x1={140 + i * 330 + 266} y1={495} x2={140 + (i + 1) * 330 - 8} y2={495} stroke={C.slate} strokeWidth={4} /><polygon points={`${140 + (i + 1) * 330 - 6},495 ${140 + (i + 1) * 330 - 22},487 ${140 + (i + 1) * 330 - 22},503`} fill={C.slate} /></svg> : null}
            </React.Fragment>
          ))}
          <div style={{position: 'absolute', left: 140 + walkStep * 330 + 112, top: 420, fontSize: 36, color: C.gold, fontWeight: 800}}>▼</div>
          <Lab x={140} y={580} s={30} c={C.dim} weight={600}>finding <span style={{fontFamily: MONO, color: C.green}}>"pi"</span>: one step per pair, {walkStep + 1} so far</Lab>
        </div>
      ) : null}
      {/* 2: an array */}
      {pR > 0 ? (
        <div style={{opacity: pR}}>
          <Lab x={120} y={260} s={28} c={C.slate}>an array</Lab>
          {Array.from({length: 6}, (_, i) => (
            <div key={i} style={{position: 'absolute', left: 520 + i * 150, top: 450, width: 130, height: 90, boxSizing: 'border-box', border: `3px solid ${rgba(C.slate, 0.7)}`, borderRadius: 10, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 4, fontFamily: MONO, fontSize: 22, color: C.dim}}>{i === 5 ? 'n' : i}</div>
          ))}
          <Lab x={520} y={414} s={24} c={C.dim} weight={600}>indexed by integers 0 … n</Lab>
          <div style={{position: 'absolute', left: lerp(160, 800, bounce), top: lerp(470, 462, bounce), fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.green, padding: '8px 16px', borderRadius: 10, background: rgba(C.green, 0.12), border: `2.5px solid ${rgba(C.green, 0.8)}`}}>"pi"</div>
          {tR > 16 ? <Mark x={940} y={380} ok={false} s={48} o={ez(S, fR + 36, 8)} /> : null}
          <Lab x={520} y={570} s={30} c={C.dim} weight={600}>arrays map integers to values, not symbols</Lab>
          <Lab x={520} y={618} s={24} c={C.dim} weight={500} o={ez(S, fR + 60, 12)}>(Standard ML of the time had no arrays; most implementations provided them)</Lab>
        </div>
      ) : null}
      {/* 3: a hash table, the recurring buckets */}
      {pH > 0 ? (
        <div style={{opacity: pH}}>
          <Lab x={120} y={260} s={28} c={C.slate}>a hash table</Lab>
          <BucketRow g={G2} hiB={drop > 0.95 && full < 1 ? n : -1} hiP={1 - full} />
          {full > 0 ? <BucketPairs g={G2} t={T4} o={s => (s === 'pi' ? 1 : full)} /> : null}
          {S.on('drop') && full === 0 ? <PairChip x={card.x} y={card.y} p={['pi', 3.14159]} w={G2.bw - 20} s={22} c={C.blue} /> : null}
          {S.on('drop') ? <Lab x={card.x + G2.bw + 10} y={card.y + 4} s={28} c={C.gold} o={ez(S, fD, 10) * (1 - ez(S, fD + 20, 10))}><span style={{fontFamily: MONO}}>hash "pi" = 2</span></Lab> : null}
          {S.on('drop') ? <Illus x={1660} y={330} t="toy hash: length" o={ez(S, fD, 12)} /> : null}
        </div>
      ) : null}
      {S.on('req') ? (
        <div style={{opacity: ez(S, fQ, 14)}}>
          <Lab x={1110} y={680} s={28} c={C.text} weight={600}><span style={{fontFamily: MONO, color: C.teal}}>Sym</span> provides <span style={{fontFamily: MONO}}>{paintSml('hash: sym -> int')}</span></Lab>
          <Lab x={1110} y={730} s={28} c={C.text} weight={600}><span style={{fontFamily: MONO, color: C.teal}}>IntMap</span> maps integers to values</Lab>
          {S.on('buckets') ? <Lab x={1110} y={780} w={720} s={26} c={C.dim} weight={600} o={ez(S, fB, 12)}>here, each integer to a list of (symbol, value) pairs</Lab> : null}
        </div>
      ) : null}
      {S.on('ttable') ? <SmlListing x={100} y={660} w={980} s={22} code={TTABLE} hl={[{at: 'ttable', a: 3, b: 3, c: C.gold}]} o={ez(S, fT, 14)} /> : null}
    </>
  );
};

// ================================================================ S0201 The symbol table
const LS = 22, LX = 60, LY = 250;
const BOX = {x: 1010, y: 270, w: 850, h: 530};
const G3 = bucketGeo(BOX.x + 36, BOX.y + 200, 182, 18, 190, 46);
export const S0201: React.FC = () => {
  const S = useS();
  const fK = S.at('lookup'), fF = S.at('fetch'), fN = S.at('find'), fV = S.at('value'), fM = S.at('missing'), fE = S.at('nf'), fX = S.at('flip');
  const tr = trace(T4, 'pi'), tt = trace(T4, 'tau');
  const step = S.on('find') ? Math.min(tr.at, Math.floor((S.f - fN) / 18)) : -1;
  const lift = S.on('value') ? ez(S, fV + 4, 18) : 0;
  const phase2 = S.on('missing') ? ez(S, fM, 12) : 0;
  // the token waits in the empty bucket as IntMap.NotFound, then travels down across the structure's border
  const tok = S.on('nf') ? ez(S, fE + 24, 34) : 0;
  const tokY = lerp(G3.y + G3.h + 44, BOX.y + BOX.h + 60, tok);
  const flipped = tokY > BOX.y + BOX.h;
  const hiB = phase2 > 0 ? tt.n : S.on('fetch') ? tr.n : -1;
  const sym = phase2 > 0.5 ? 'tau' : 'pi';
  const res = slotXY(G3, tr.n, tr.at);
  return (
    <>
      <H>The symbol table</H>
      <SmlListing x={LX} y={LY} w={920} s={LS} code={SYMTBL} hl={[{at: 'lookup', a: 10, b: 11, c: C.gold}, {at: 'fetch', a: 12, b: 12, c: C.gold}, {at: 'find', a: 6, b: 8, c: C.teal}, {at: 'value', a: 13, b: 13, c: C.green}, {at: 'missing', a: 12, b: 12, c: C.amber}, {at: 'flip', a: 14, b: 14, c: C.red}]} />
      <ModBox x={BOX.x} y={BOX.y} w={BOX.w} h={BOX.h} name="SymTbl" c={C.blue} s={26} />
      {S.on('lookup') ? (
        <div style={{position: 'absolute', left: BOX.x + 36, top: BOX.y + 36, fontFamily: MONO, fontSize: 30, fontWeight: 600, whiteSpace: 'pre', opacity: ez(S, fK, 10)}}>
          {paintSml(`lookup(t, "${sym}")`)}
          <span style={{color: C.gold}}>{'   '}hash = {phase2 > 0.5 ? tt.n : tr.n}</span>
        </div>
      ) : null}
      <BucketRow g={G3} n={4} hiB={hiB} hiP={S.on('fetch') ? ez(S, phase2 > 0 ? fM : fF, 12) : 0} hiC={phase2 > 0 ? C.amber : C.gold} />
      <BucketPairs g={G3} t={T4} c={s => (phase2 > 0 ? undefined : step >= 0 && tr.bucket![Math.min(step, tr.at)][0] === s ? (s === 'pi' && S.on('value') ? C.green : C.gold) : undefined)} glow={s => (phase2 === 0 && step >= 0 && tr.bucket![Math.min(step, tr.at)][0] === s ? 0.7 : 0)} />
      {/* the value lifts out */}
      {lift > 0 ? <div style={{position: 'absolute', left: lerp(res.x + 40, BOX.x + 560, lift), top: lerp(res.y, BOX.y + 96, lift), fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.amber, opacity: 1 - phase2, padding: '2px 14px', borderRadius: 10, background: rgba(C.amber, 0.12), border: `2px solid ${rgba(C.amber, 0.7)}`}}>{real(tr.value!)}</div> : null}
      {S.on('value') ? <Lab x={BOX.x} y={BOX.y + BOX.h + 26} s={28} c={C.green} o={ez(S, fV + 16, 12) * (1 - phase2)}><span style={{fontFamily: MONO}}>lookup(t, "pi")</span> gives {real(tr.value!)}: the {['first', 'second', 'third'][tr.at]} pair along</Lab> : null}
      {S.on('missing') ? <Illus x={BOX.x + BOX.w - 190} y={BOX.y + 40} t="for example" o={phase2} /> : null}
      {S.on('missing') ? <Lab x={G3.x + tt.n * (G3.bw + G3.gap) + 30} y={G3.y + 30} s={22} c={C.amber} weight={600} o={ez(S, fM + 10, 10) * (1 - tok)}>no bucket</Lab> : null}
      {/* the exception token: IntMap.NotFound inside, Lookup once it crosses the border */}
      {S.on('nf') ? <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}><line x1={G3.x + tt.n * (G3.bw + G3.gap) + G3.bw / 2} y1={G3.y + G3.h + 4} x2={G3.x + tt.n * (G3.bw + G3.gap) + G3.bw / 2} y2={tokY} stroke={C.amber} strokeWidth={3} strokeDasharray="6 6" opacity={ez(S, fE, 8)} /></svg> : null}
      {S.on('nf') ? (
        <div style={{position: 'absolute', left: Math.min(1840 - 360, G3.x + tt.n * (G3.bw + G3.gap) + G3.bw / 2 - 180), width: 360, textAlign: 'center', boxSizing: 'border-box', top: tokY, fontFamily: MONO, fontSize: 28, fontWeight: 700, whiteSpace: 'nowrap', padding: '6px 16px', borderRadius: 12, color: flipped ? C.red : C.amber, background: `${rgba(flipped ? C.red : C.amber, 0.14)}`, border: `2.5px solid ${flipped ? C.red : C.amber}`, opacity: ez(S, fE, 8)}}>
          raise {flipped ? 'Lookup' : 'IntMap.NotFound'}
        </div>
      ) : null}
      {S.on('flip') ? <Lab x={BOX.x} y={BOX.y + BOX.h + 150} w={850} s={26} c={C.dim} weight={600} o={ez(S, fX + 10, 12)}>users of the table see only its own exception</Lab> : null}
    </>
  );
};

// ================================================================ S0202 One structure, several views
const VS = 24;
export const S0202: React.FC = () => {
  const S = useS();
  const fH = S.at('hides'), fV = S.at('views'), fT = S.at('twice'), fO = S.at('one'), fW = S.at('two'), fS = S.at('shared'), fY = S.at('today');
  const grey = S.on('hides') ? ez(S, fH + 10, 16) : 0;
  const p1 = 1 - (S.on('views') ? ez(S, fV + 30, 14) : 0);
  const tags = S.on('twice') ? ez(S, fT, 18) : 0;
  const lift = S.on('one') ? ez(S, fO + 26, 30) : 0;
  const TAG = [
    {x: 100, title: 'structure SymTbl : TTable', sub: '= struct ... end', c: C.blue, rows: ['datatype table = TBL of ...', 'exception Lookup', 'val lookup', 'val update']},
    {x: 1250, title: 'structure SmallTbl : OTable', sub: '= SymTbl', c: C.gold, rows: ['type table', 'exception Lookup', 'val lookup', 'val update']},
  ];
  const TY = 330, ROWY = (k: number) => TY + 110 + k * 46, TW = 570;
  const BLK = {x: 750, y: 470, w: 420, h: 170};
  const FN = {x: 810, y: 760, w: 300, h: 92};
  return (
    <>
      <H>One structure, several views</H>
      {p1 > 0 ? (
        <div style={{opacity: p1}}>
          <SmlListing x={100} y={280} w={1000} s={VS} code={SYMTBL_OT} line={(i, ln) => {
            if (i === 2) { const k = ln.indexOf('TBL'); return <>{paintSml(ln.slice(0, k))}<span style={{opacity: 1 - 0.75 * grey}}>{paintSml(ln.slice(k, k + 3))}</span>{paintSml(ln.slice(k + 3))}</>; }
            if (i === 4) return <span style={{opacity: 1 - 0.75 * grey}}>{smlLine(ln)}</span>;
            if (i === 0) return <>{paintSml('structure SymTbl ')}<span style={{background: rgba(C.gold, 0.2 * grey), borderRadius: 6}}>{paintSml(': OTable')}</span>{paintSml(' =')}</>;
            return undefined;
          }} />
          <Lab x={1160} y={340} s={30} c={C.text} weight={600} o={grey}>hidden by <span style={{fontFamily: MONO, color: C.gold}}>OTable</span>:</Lab>
          <Lab x={1160} y={392} s={30} c={C.dim} weight={600} o={grey}>the constructor <span style={{fontFamily: MONO}}>TBL</span>, and <span style={{fontFamily: MONO}}>find</span></Lab>
          <Mark x={1160} y={470} ok={false} s={44} o={ez(S, fH + 40, 10)} />
          <Lab x={1220} y={474} s={30} c={C.red} o={ez(S, fH + 40, 10)}><span style={{fontFamily: MONO}}>SymTbl.find</span>: not visible</Lab>
          {S.on('views') ? <Lab x={100} y={660} w={1700} s={30} c={C.text} weight={600} o={ez(S, fV, 12)}>The parser should see the opaque view; a structure that prints the table, for testing, needs more.</Lab> : null}
        </div>
      ) : null}
      {tags > 0 ? (
        <>
          {/* one block: one environment */}
          <div style={{position: 'absolute', left: BLK.x, top: BLK.y, width: BLK.w, height: BLK.h, boxSizing: 'border-box', borderRadius: 20, border: `4px solid ${C.violet}`, background: `linear-gradient(${rgba(C.violet, 0.24)}, ${rgba(C.violet, 0.1)}), ${C.bg}`, opacity: tags, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
            <div style={{fontFamily: MONO, fontSize: 32, fontWeight: 700}}>{paintSml('struct ... end')}</div>
            <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim, marginTop: 6}}>one environment</div>
          </div>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: tags}}>
            <path d={`M${TAG[0].x + TW},${TY + 40} Q${BLK.x - 40},${TY + 40} ${BLK.x + 30},${BLK.y}`} fill="none" stroke={C.blue} strokeWidth={4} />
            <path d={`M${TAG[1].x},${TY + 40} Q${BLK.x + BLK.w + 40},${TY + 40} ${BLK.x + BLK.w - 30},${BLK.y}`} fill="none" stroke={C.gold} strokeWidth={4} />
          </svg>
          {TAG.map((t, i) => (
            <div key={i} style={{position: 'absolute', left: t.x, top: TY - (1 - tags) * 40, width: TW, height: 320, boxSizing: 'border-box', borderRadius: 18, border: `3px solid ${rgba(t.c, 0.85)}`, background: `linear-gradient(${rgba(t.c, 0.12)}, ${rgba(t.c, 0.05)}), ${C.bg}`, opacity: tags}}>
              <div style={{position: 'absolute', left: 22, top: 14, fontFamily: MONO, fontSize: 25, fontWeight: 700, whiteSpace: 'pre'}}>{paintSml(t.title)}</div>
              <div style={{position: 'absolute', left: 22, top: 50, fontFamily: MONO, fontSize: 22, fontWeight: 600, whiteSpace: 'pre', color: C.dim}}>{'  '}{paintSml(t.sub)}</div>
            </div>
          ))}
          {TAG.map((t, i) => t.rows.map((r, k) => (
            <div key={i + '-' + k} style={{position: 'absolute', left: t.x + 34, top: ROWY(k) - 20, fontFamily: MONO, fontSize: 24, fontWeight: 600, whiteSpace: 'pre', opacity: tags * ez(S, fT + 10 + k * 4, 10), padding: '0 8px', borderRadius: 8, background: k === 2 && S.on('one') ? rgba(C.teal, 0.18 * ez(S, fO, 10)) : undefined}}>{paintSml(r)}</div>
          )))}
        </>
      ) : null}
      {/* one lookup function, two views; it lifts off the page */}
      {S.on('one') ? (
        <>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            {[{x: TAG[0].x + 230, y: ROWY(2) + 6}, {x: TAG[1].x + 34, y: ROWY(2) + 6}].map((a, i) => {
              const p = ez(S, fO + 6 + i * 6, 18);
              const bx = FN.x + (i === 0 ? 40 : FN.w - 40), by = FN.y + 10;
              return <path key={i} d={`M${a.x},${a.y} C${a.x + (i === 0 ? 120 : -120)},${a.y + 200} ${bx},${by - 160} ${lerp(a.x, bx, p)},${lerp(a.y, by, p)}`} fill="none" stroke={C.teal} strokeWidth={4} strokeDasharray="3 9" strokeLinecap="round" />;
            })}
          </svg>
          <Fx x={FN.x - 60} y={FN.y - 50} w={FN.w + 120} h={FN.h + 120} effects={[dropShadow({radius: 4 + 26 * lift, offsetX: 6 * lift, offsetY: 4 + 26 * lift, opacity: 0.25 + 0.5 * lift, color: '#000000'})]}>
            <div style={{position: 'absolute', left: 60, top: 50 - 16 * lift, width: FN.w, height: FN.h, transform: `scale(${1 + 0.05 * lift})`, boxSizing: 'border-box', borderRadius: 16, background: `linear-gradient(${rgba(C.teal, 0.3)}, ${rgba(C.teal, 0.16)}), ${C.bg}`, border: `3px solid ${C.teal}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 700, opacity: ez(S, fO + 10, 12)}}><span style={{whiteSpace: 'pre'}}>{paintSml('fun lookup ...')}</span></div>
          </Fx>
          <Lab x={FN.x - 100} y={FN.y + FN.h + 30} w={FN.w + 200} center s={24} c={C.teal} weight={600} o={ez(S, fO + 30, 12)}>one function, at run time</Lab>
        </>
      ) : null}
      {S.on('two') ? <Lab x={100} y={700} w={560} s={26} c={C.text} weight={600} o={ez(S, fW, 12)}>two views of it, at compile time; one function, so one type</Lab> : null}
      {S.on('shared') ? <Mono x={560} y={256} s={34} c={C.green} o={ez(S, fS, 14)}>SymTbl.table = SmallTbl.table</Mono> : null}
      {S.on('today') ? <Lab x={1250} y={700} w={570} s={24} c={C.dim} weight={600} o={ez(S, fY, 12)}>This <span style={{fontFamily: MONO, color: C.violet}}>:</span> is the transparent constraint. Today's <span style={{fontFamily: MONO, color: C.violet}}>:&gt;</span> would make <span style={{fontFamily: MONO}}>SmallTbl.table</span> a new abstract type.</Lab> : null}
    </>
  );
};
