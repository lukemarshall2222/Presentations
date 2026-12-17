// Chapters 0 and 1: Refresher (S0001) and Applying functions (S0101–S0103).
import React from 'react';
import {bevelAlpha} from '@remotion/effects/bevel-alpha';
import {C, FONT, MONO, In, H, rgba, useS, interpolate, CL} from '../kit';
import {Session, ex, val0, Exchange, exReplyAt, Tower, PlateD, VTree, PTree, treeOf, patTree, layoutTree, Fx, Mono, Cap, clamp01, lerp, VALC, TYC, ERRC, CONC, tyColor, TypeChip} from '../motifs';
import {valueOf, drop2, VChip, PortBar, Marker, Toks, must} from './common';

// ---------------------------------------------------------------- S0001 What we lean on
const s0001 = new Session();
const R_L = ex(s0001, 'val l = 1 :: 2 :: nil;');
const R_HT = ex(s0001, 'val hd :: tl = l;');
const T12 = treeOf(valueOf('1 :: 2 :: nil'));
export const S0001: React.FC = () => {
  const S = useS();
  const L = layoutTree(T12, 330, 560, 190, 105);
  const seat = S.at('drop', 40);
  const dHt = S.on('drop') ? drop2(S, 'drop', seat) : 0;
  const lv = val0(R_L), hv = val0(R_HT, 0), tv = val0(R_HT, 1);
  const plates: PlateD[] = [
    {id: 'l', name: 'l', value: lv.value, type: lv.type, at: 'plate'},
    {id: 'hd', name: 'hd', value: hv.value, type: hv.type, at: seat + 30},
    {id: 'tl', name: 'tl', value: tv.value, type: tv.type, at: seat + 42},
  ];
  const fns = S.sp('fns');
  return (
    <>
      <H>What we lean on</H>
      <Exchange x={110} y={260} e={R_L} at="l" s={34} />
      <Exchange x={110} y={880} e={R_HT} at="drop" reply={seat + 14} s={30} />
      <Cap x={1430} y={820} w={420} s={24} c={C.dim} o={S.lin('plate', 10)} center>callback: the binding tower</Cap>
      <Tower plates={plates} at="plate" label="environment" base={760} />
      {S.on('tree') ? <Cap x={780} y={600} w={300} s={24} o={S.lin('tree', 10)}>callback: the constructor tree of l</Cap> : null}
      <VTree t={T12} x={330} y={560} lay={L} at="tree" s={32} />
      {S.on('drop') ? <PTree p={patTree('hd :: tl')} lay={L} drop={dHt} fill={S.lin(seat + 20, 8)} s={32} /> : null}
      {S.on('fns') ? (
        <div style={{position: 'absolute', left: 1000, top: 830, width: 850, opacity: Math.min(1, fns * 1.4), transform: `translateY(${(1 - fns) * 30}px)`}}>
          <div style={{fontFamily: FONT, fontSize: 40, fontWeight: 800, color: C.text}}>Now: functions</div>
          <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.dim, marginTop: 4}}>applied · defined · typed · values like any other</div>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0101 Application, by value
const s0101 = new Session();
const R_SIZE = ex(s0101, 'size "abc";');
const R_SIZEF = ex(s0101, 'size;');
const R_OP = ex(s0101, 'op + (3, 2);');
must(val0(R_OP).value, '5', 'S0101 op +');
export const S0101: React.FC = () => {
  const S = useS();
  const dimTop = 1 - 0.65 * S.lin('general', 12);
  const gather = S.ease('one', 26, 40);
  const infix = S.ease('infix', 24, 46);
  const m1 = S.sp('m1'), m2 = S.sp('m2'), m3 = S.sp('m3');
  const e1 = S.lin('m1', 10, 16), e2 = S.lin('m2', 10, 16), e3 = S.lin('m3', 10, 16);
  const res = val0(R_SIZE).value, fnv = val0(R_SIZEF).value;
  const EX = 520, EY = 700; // the general e e' line
  return (
    <>
      <H>Application, by value</H>
      <div style={{opacity: dimTop}}>
        {/* function next to its argument */}
        <In at="size" x={110} y={270} from="fade">
          <Toks t={[['size', C.text], [' '], ['"abc"', VALC]]} s={56} />
          <div style={{display: 'flex', gap: 60, marginTop: 6, fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.dim, letterSpacing: 1.5, textTransform: 'uppercase'}}>
            <span>function</span><span style={{marginLeft: 6}}>argument</span>
          </div>
          <div style={{fontFamily: FONT, fontSize: 26, color: C.dim, marginTop: 6}}>no parentheses needed</div>
        </In>
        {/* one argument: a pair */}
        {S.on('one') ? (
          <div style={{position: 'absolute', left: 700, top: 270, opacity: S.lin('one', 10)}}>
            <Toks t={[['append', C.text]]} s={50} />
            <div style={{position: 'absolute', left: 230, top: 0, width: 420, height: 70}}>
              {gather < 1 ? <>
                <div style={{position: 'absolute', left: lerp(10, 50, gather), top: lerp(-40, 4, gather), fontFamily: MONO, fontSize: 50, fontWeight: 700, color: VALC}}>l1</div>
                <div style={{position: 'absolute', left: lerp(240, 170, gather), top: lerp(50, 4, gather), fontFamily: MONO, fontSize: 50, fontWeight: 700, color: VALC}}>l2</div>
              </> : <div style={{position: 'absolute', left: 20, top: 4, whiteSpace: 'pre'}}><Toks t={[['(', C.text], ['l1', VALC], [', ', C.text], ['l2', VALC], [')', C.text]]} s={50} /></div>}
              <div style={{position: 'absolute', left: 4, top: 0, width: 280, height: 70, borderRadius: 14, border: `3px solid ${rgba(VALC, 0.8 * gather)}`}} />
            </div>
            <Cap x={0} y={86} w={500} s={26} o={S.lin('one', 10, 60)}>one argument: a pair</Cap>
          </div>
        ) : null}
        {/* infix is application to a pair */}
        {S.on('infix') ? (
          <div style={{position: 'absolute', left: 1360, top: 270, opacity: S.lin('infix', 10)}}>
            <div style={{position: 'absolute', left: 0, top: 0, opacity: 1 - infix, whiteSpace: 'pre'}}><Toks t={[['e1', VALC], [' + '], ['e2', VALC]]} s={50} /></div>
            <div style={{position: 'absolute', left: 0, top: 0, opacity: infix, whiteSpace: 'pre'}}><Toks t={[['op +', C.text], [' ('], ['e1', VALC], [', '], ['e2', VALC], [')']]} s={50} /></div>
            <Cap x={0} y={86} w={460} s={26} o={infix}>apply + to the pair</Cap>
          </div>
        ) : null}
      </div>
      {/* the general case: e e' */}
      {S.on('general') ? (
        <div style={{opacity: S.lin('general', 10)}}>
          <Cap x={110} y={540} s={28} c={C.text} wt={700}>In general:</Cap>
          <div style={{position: 'absolute', left: EX, top: EY, fontFamily: MONO, fontSize: 84, fontWeight: 700, whiteSpace: 'pre'}}>
            <span style={{color: C.text}}>e</span><span>{'   '}</span><span style={{color: VALC}}>e'</span>
          </div>
          <Cap x={EX - 30} y={EY + 120} w={140} s={22} center o={1 - e1}>any expression</Cap>
          <Marker n={1} x={EX + 25} y={EY - 40} p={m1} />
          <Marker n={2} x={EX + 235} y={EY - 40} p={m2} />
          <Marker n={3} x={EX + 130} y={EY - 40} p={m3} />
          {/* 1: e becomes size's function; 2: e' becomes "abc"; 3: the result */}
          {e1 > 0 ? <div style={{position: 'absolute', left: EX - 60, top: EY + 120, width: 170, textAlign: 'center', opacity: e1}}><Toks t={[['size', C.text]]} s={34} /><div style={{fontFamily: MONO, fontSize: 30, color: C.dim}}>↓</div><Toks t={[[fnv, C.text]]} s={40} /></div> : null}
          {e2 > 0 ? <div style={{position: 'absolute', left: EX + 160, top: EY + 120, width: 170, textAlign: 'center', opacity: e2}}><Toks t={[['"abc"', VALC]]} s={34} /><div style={{fontFamily: MONO, fontSize: 30, color: C.dim}}>↓</div><Toks t={[['"abc"', VALC]]} s={40} /></div> : null}
          {e3 > 0 ? (
            <div style={{position: 'absolute', left: EX + 440, top: EY + 4, opacity: e3, display: 'flex', alignItems: 'center', gap: 26}}>
              <span style={{fontFamily: MONO, fontSize: 60, color: C.dim}}>⇒</span>
              <VChip v={res} ty="int" s={64} />
            </div>
          ) : null}
          {S.on('cbv') ? (
            <div style={{position: 'absolute', left: 1180, top: 560, width: 640, padding: '18px 26px', borderRadius: 16, border: `3px solid ${C.amber}`, background: rgba(C.amber, 0.1 * S.lin('cbv', 10)), opacity: S.lin('cbv', 10)}}>
              <div style={{fontFamily: FONT, fontSize: 36, fontWeight: 800, color: C.amber}}>call-by-value</div>
              <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.text, marginTop: 4}}>marker 2 finishes before marker 3: the argument is evaluated before the call</div>
            </div>
          ) : null}
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0102 Function types
const s0102 = new Session();
const R2 = {size: ex(s0102, 'size;'), sabc: ex(s0102, 'size "abc";'), not: ex(s0102, 'not;'), not3: ex(s0102, 'not 3;'), len: ex(s0102, 'val len = size;'), labc: ex(s0102, 'len "abc";')};
if (R2.not3.lines[0].k !== 'tyerr') throw new Error('S0102: not 3 should be a type error');
/** A chip that docks into a bar's left port; on `bounce` it is pushed back instead. */
const dockX = (S: ReturnType<typeof useS>, at: number, x0: number, x1: number, bounce = false) => {
  const p = S.ease(at, 22);
  if (!bounce) return lerp(x0, x1, p);
  const back = S.ease(at + 24, 16);
  return lerp(x0, x1 - 40, p) - back * 140;
};
export const S0102: React.FC = () => {
  const S = useS();
  const sizeT = val0(R2.size).type; // string -> int
  const notT = val0(R2.not).type;   // bool -> bool
  const [dom1, rng1] = sizeT.split(' -> ');
  const [dom2, rng2] = notT.split(' -> ');
  const BX = 380, BY = 470, BW = 700;
  const BY2 = 720;
  const outIn = (at: number) => S.ease(at + 26, 18);
  const A1 = S.at('apply', 20), A2 = S.at('len', 4);
  const notIn = S.on('not') ? 1 - S.lin('val', 10) : 0;
  const N0 = S.at('clash', -16);
  const isLen = S.on('val');
  const label = isLen ? `len : ${val0(R2.len).type}` : `size : ${sizeT}`;
  const res1 = val0(R2.sabc).value, res2 = val0(R2.labc).value;
  const chip = (A: number, out: string) => (
    <>
      {S.f >= A ? <div style={{position: 'absolute', left: dockX(S, A, BX - 240, BX - 8), top: BY + 8, opacity: 1 - S.lin(A + 22, 6)}}><VChip v={'"abc"'} ty={dom1} s={32} /></div> : null}
      {S.f >= A + 26 ? <div style={{position: 'absolute', left: BX + BW - 30 + outIn(A) * 70, top: BY + 8, opacity: Math.min(1, outIn(A) * 2)}}><VChip v={out} ty={rng1} s={32} /></div> : null}
    </>
  );
  return (
    <>
      <H>Function types</H>
      <In at="bar" x={110} y={250} from="fade">
        <div style={{fontFamily: MONO, fontSize: 44, fontWeight: 700, color: C.text}}>σ -&gt; τ</div>
        <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim, marginTop: 2}}>given a σ, returns a τ (if it terminates) · <span style={{color: C.text}}>domain</span> σ, <span style={{color: C.text}}>range</span> τ</div>
      </In>
      {S.on('bar') ? <PortBar x={BX} y={BY} w={BW} dom={dom1} rng={rng1} label={label} o={S.lin('bar', 12, 20)} glow={S.on('val') ? 1 - S.lin('val', 30, 20) : 0} /> : null}
      {chip(A1, res1)}
      {S.on('val') ? chip(A2, res2) : null}
      {/* the typing rule */}
      {S.on('rule') ? (
        <div style={{position: 'absolute', left: 1180, top: 250, width: 640, padding: '16px 24px', borderRadius: 16, border: `2px solid ${C.line}`, background: rgba(C.panel, 0.9), opacity: S.lin('rule', 10) * (1 - 0.5 * S.lin('val', 10))}}>
          <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, letterSpacing: 1.5, textTransform: 'uppercase'}}>legal only if</div>
          <div style={{fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.text, marginTop: 6, whiteSpace: 'pre'}}>e : σ -&gt; τ   and   e' : σ</div>
          <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim, marginTop: 8}}>and then <span style={{fontFamily: MONO, color: C.text}}>e e' : τ</span></div>
        </div>
      ) : null}
      {/* not 3: the int chip bounces off a bool port */}
      {notIn > 0 ? (
        <div style={{opacity: notIn}}>
          <PortBar x={BX} y={BY2} w={BW} dom={dom2} rng={rng2} label={`not : ${notT}`} o={S.lin('not', 12)} />
          {S.f >= N0 ? <div style={{position: 'absolute', left: dockX(S, N0, BX - 260, BX - 8, true), top: BY2 + 8}}><VChip v="3" ty="int" s={32} /></div> : null}
          {S.f >= N0 + 22 ? <div style={{position: 'absolute', left: BX - 30, top: BY2 - 8, width: 80, height: 86, borderRadius: 18, boxShadow: `0 0 ${40 * (1 - S.lin(N0 + 22, 24))}px ${ERRC}`}} /> : null}
          <Exchange x={1180} y={680} e={R2.not3} at={N0} typed reply={N0 + 22} s={28} />
        </div>
      ) : null}
      {/* val binds functions too */}
      {isLen ? <Exchange x={110} y={720} e={R2.len} at="val" s={32} /> : null}
      {isLen ? <Exchange x={110} y={830} e={R2.labc} at="len" s={32} /> : null}
      <Tower plates={[{id: 'len', name: 'len', value: val0(R2.len).value, type: val0(R2.len).type, at: exReplyAt(S, {e: R2.len, at: 'val'}) + 14}]} at="val" label="environment" />
    </>
  );
};

// ---------------------------------------------------------------- S0103 Functions have no visible structure
const s0103 = new Session();
const EQ_ROWS = [['1', '1 = 1;'], ['"a"', '"a" = "a";'], ['(1, true)', '(1, true) = (1, true);'], ['not', 'not = not;']].map(([v, q]) => {
  const t = val0(ex(new Session(), v + ';')).type;
  const r = s0103.run(q)[0];
  return {t, ok: r.k === 'val' && r.value === 'true', err: r.k === 'tyerr'};
});
if (!EQ_ROWS[0].ok || !EQ_ROWS[1].ok || !EQ_ROWS[2].ok || !EQ_ROWS[3].err) throw new Error('S0103: equality rows changed');
const PAIRV = val0(ex(new Session(), '(1, true);'));
/** A function as a polished pebble: a plain shape that bevelAlpha lights like a stone. */
const Pebble: React.FC<{x: number; y: number; w: number; h: number; o?: number; label?: boolean; grey?: number}> = ({x, y, w, h, o = 1, label = true, grey = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, filter: grey ? `grayscale(${grey}) brightness(${1 - 0.4 * grey})` : undefined}}>
    <Fx x={0} y={0} w={w} h={h} effects={[bevelAlpha({edgeThickness: Math.round(Math.min(w, h) * 0.32), lightAngle: -50, lightIntensity: 0.85, lightColor: '#ffffff'})]}>
      <div style={{position: 'absolute', left: 6, top: 6, right: 6, bottom: 6, borderRadius: '50%', background: 'linear-gradient(160deg, #6f7fb8, #3a4678)'}} />
    </Fx>
    {label ? <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: Math.min(w, h) * 0.3, fontWeight: 700, color: '#eef2ff', textShadow: '0 2px 6px rgba(0,0,0,0.6)'}}>fn</div> : null}
  </div>
);
export const S0103: React.FC = () => {
  const S = useS();
  const open = S.ease('pair', 24, 30);
  const peb = S.sp('pebble');
  const eq = S.ease('eq', 22);
  const grey = S.lin('eq', 14, 26);
  return (
    <>
      <H>No visible structure</H>
      {/* the pair: a box that opens into its parts */}
      <In at="pair" x={130} y={280} from="fade">
        <div style={{position: 'relative', width: 520, height: 150}}>
          <div style={{position: 'absolute', left: -open * 40, top: 20, width: 240, height: 110, borderRadius: '18px 0 0 18px', border: `3px solid ${CONC}`, borderRight: `2px dashed ${rgba(CONC, 0.7)}`, background: rgba(CONC, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center'}}><VChip v="1" ty="int" s={44} /></div>
          <div style={{position: 'absolute', left: 240 + open * 40, top: 20, width: 240, height: 110, borderRadius: '0 18px 18px 0', border: `3px solid ${CONC}`, borderLeft: `2px dashed ${rgba(CONC, 0.7)}`, background: rgba(CONC, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center'}}><VChip v="true" ty="bool" s={44} /></div>
        </div>
        <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text, marginTop: 14}}>{'(1, true) '}<span style={{color: C.dim}}>: </span><TypeChip t={PAIRV.type} s={28} /></div>
        <Cap x={0} y={230} w={520} s={26} o={open}>built from parts; a pattern can open it</Cap>
      </In>
      {/* the function: a pebble with no seam */}
      {S.on('pebble') ? (
        <div style={{opacity: Math.min(1, peb * 1.4)}}>
          <Pebble x={1000} y={260} w={300} h={210} />
          <div style={{position: 'absolute', left: 1000, top: 490, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text}}>not <span style={{color: C.dim}}>: </span><TypeChip t={EQ_ROWS[3].t} s={28} /></div>
          <Cap x={1000} y={540} w={500} s={26}>prints as fn · no seam to open it by</Cap>
        </div>
      ) : null}
      {S.on('eq') ? (
        <div style={{opacity: S.lin('eq', 10)}}>
          <Pebble x={1560} y={300} w={230} h={160} grey={grey} />
          <div style={{position: 'absolute', left: lerp(1600, 1342, eq), top: 320, fontFamily: MONO, fontSize: 96, fontWeight: 800, color: grey > 0.5 ? C.dim : C.text, opacity: 1 - 0.5 * grey}}>=</div>
          {grey > 0 ? <Cap x={1240} y={600} w={560} s={26} c={ERRC} o={grey} wt={700}>can't be tested, even in principle</Cap> : null}
        </div>
      ) : null}
      {/* which types admit equality */}
      {S.on('admits') ? (
        <div style={{position: 'absolute', left: 130, top: 650}}>
          <Cap x={0} y={-10} s={26} c={C.text} wt={800} o={S.lin('admits', 10)} style={{whiteSpace: 'nowrap'}}>admits equality?</Cap>
          {EQ_ROWS.map((r, i) => {
            const at = i < 3 ? S.at('admits', 30 + i * 26) : S.at('fn', 10);
            if (S.f < at) return null;
            const p = S.sp(at);
            return (
              <div key={i} style={{position: 'absolute', left: (i % 2) * 560, top: 50 + Math.floor(i / 2) * 90, display: 'flex', alignItems: 'center', gap: 20, opacity: Math.min(1, p * 1.5), transform: `translateX(${(1 - p) * 30}px)`}}>
                <TypeChip t={r.t} s={36} />
                <span style={{fontFamily: FONT, fontSize: 46, fontWeight: 800, color: r.ok ? C.green : ERRC}}>{r.ok ? '✓' : '✗'}</span>
                {r.err ? <div style={{position: 'relative', width: 70, height: 50}}><Pebble x={0} y={0} w={70} h={50} label={false} /></div> : null}
              </div>
            );
          })}
          <Cap x={0} y={240} w={1100} s={28} c={C.text} wt={700} o={S.lin('fn', 10, 20)}>Rough rule: a type admits equality unless its values involve functions.</Cap>
        </div>
      ) : null}
    </>
  );
};
