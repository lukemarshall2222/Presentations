// Chapter 4: Bindings and environments (S0401–S0403). The binding tower is introduced here.
import React from 'react';
import {regionBlur} from '@remotion/effects/region-blur';
import {C, FONT, MONO, In, H, rgba, useS, Ring, interpolate, CL} from '../kit';
import {Session, ex, Exchange, exReplyAt, TypeChip, Tower, Plate, PlateD, towerLayout, Question, Fx, Mono, Cap, wordAt, clamp01, lerp, ERRC, TYC, VALC, CONC, val0, Ex} from '../motifs';

type SS = ReturnType<typeof useS>;
/** The frame the value of an exchange's reply line prints (chip first, then value: R + 14). */
const valueAt = (S: SS, e: Ex, at: string | number, line = 0, d = 0) => exReplyAt(S, {e, at, d}) + 14 + line * 10;
/** A plate for a binding reply line of an exchange. */
const plateOf = (e: Ex, i: number, id: string, at: number, over?: string): PlateD => {
  const l = e.lines[i];
  if (l.k !== 'val') throw new Error(`no binding in reply to ${e.phrase}`);
  return {id, name: l.name ?? 'it', value: l.value, type: l.type, at, over};
};
/** A thread drawn from one point to another along a curve bulging left; it draws itself in over `p`. */
const Thread: React.FC<{x1: number; y1: number; x2: number; y2: number; p: number; c?: string; bend?: number; o?: number; dash?: boolean}> = ({x1, y1, x2, y2, p, c = C.teal, bend = -90, o = 1, dash}) => {
  if (p <= 0) return null;
  const cx = Math.min(x1, x2) + bend, cy = (y1 + y2) / 2;
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: o}}>
      <path d={`M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`} fill="none" stroke={c} strokeWidth={4} strokeLinecap="round" pathLength={1} strokeDasharray={dash ? '0.02 0.015' : `${p} 2`} />
      {p >= 1 ? <circle cx={x2} cy={y2} r={7} fill={c} /> : null}
    </svg>
  );
};

// ---------------------------------------------------------------- S0401 val binds, it doesn't assign
const s0401 = new Session();
const B1 = {x: ex(s0401, 'val x = 4*5;'), s: ex(s0401, 'val s = "Abc" ^ "def";'), pair: ex(s0401, 'val pair = (x, s);'), size: ex(s0401, 'size s;'), it1: ex(s0401, 'it + 1;')};
export const S0401: React.FC = () => {
  const S = useS();
  const itAt = wordAt('S0401', 'then');
  const plates: PlateD[] = [
    plateOf(B1.x, 0, 'x', valueAt(S, B1.x, 'x')),
    plateOf(B1.s, 0, 's', valueAt(S, B1.s, 's')),
    plateOf(B1.pair, 0, 'pair', valueAt(S, B1.pair, 'pair')),
    plateOf(B1.size, 0, 'it1', valueAt(S, B1.size, 'it')),
    plateOf(B1.it1, 0, 'it2', valueAt(S, B1.it1, itAt), 'it1'),
  ];
  return (
    <>
      <H><span style={{fontFamily: MONO, color: C.slate}}>val</span> binds; it doesn't assign</H>
      <Exchange x={110} y={260} e={B1.x} at="x" s={36} />
      <Exchange x={110} y={380} e={B1.s} at="s" s={36} />
      <Exchange x={110} y={500} e={B1.pair} at="pair" s={36} />
      <Exchange x={110} y={620} e={B1.size} at="it" s={36} />
      <Exchange x={110} y={740} e={B1.it1} at={itAt} s={36} />
      <Tower plates={plates} at="x" base={900} label="bindings" />
      <In at="notassign" d={6} x={1250} y={960} w={620} from="up">
        <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.text, textAlign: 'center'}}>a binding adds a plate; <span style={{color: VALC}}>no plate is ever rewritten</span></div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0402 Hiding, and and
const s0402 = new Session();
const B2 = {x17: ex(s0402, 'val x = 17;'), y: ex(s0402, 'val y = x;'), xt: ex(s0402, 'val x = true;'), z: ex(s0402, 'val z = x;'), y2: ex(s0402, 'y;')};
const s0402b = new Session();
const B3 = {x17: ex(s0402b, 'val x = 17;'), and: ex(s0402b, 'val x = true and y = x;')};
export const S0402: React.FC = () => {
  const S = useS();
  const tY = wordAt('S0402', 'then');
  const tZ = S.at('z');
  const phase2 = S.lin('and', 14);
  const p1o = 1 - phase2;
  // phase 1 tower
  const P1: PlateD[] = [
    plateOf(B2.x17, 0, 'x1', valueAt(S, B2.x17, 'x17')),
    plateOf(B2.y, 0, 'y', valueAt(S, B2.y, tY)),
    plateOf(B2.xt, 0, 'x2', valueAt(S, B2.xt, 'hide'), 'x1'),
    plateOf(B2.z, 0, 'z', valueAt(S, B2.z, tZ)),
  ];
  const G = towerLayout(P1, {base: 900});
  const hidden = S.ease(P1[2].at as number, 20, 6);
  const x1At = P1[0].at as number;
  const yThread = S.ease(P1[1].at as number, 14, -8);
  const zThread = S.ease(P1[3].at as number, 14, -8);
  // phase 2: `and` reads the tower as it stood
  const P2: PlateD[] = [
    plateOf(B3.x17, 0, 'x1', S.at('and', 30)),
    plateOf(B3.and, 0, 'x2', valueAt(S, B3.and, 'and', 0, 60), 'x1'),
    {...plateOf(B3.and, 1, 'y', 0), at: valueAt(S, B3.and, 'and', 0, 60)},
  ];
  const G2 = towerLayout(P2, {base: 900});
  const read = S.ease(exReplyAt(S, {e: B3.and, at: 'and', d: 60}) - 30, 18);
  const sp = S.sp(x1At);
  return (
    <>
      <H>Hiding, and <span style={{fontFamily: MONO, color: C.slate}}>and</span></H>
      <div style={{position: 'absolute', inset: 0, opacity: p1o}}>
        <Exchange x={110} y={260} e={B2.x17} at="x17" s={36} />
        <Exchange x={110} y={380} e={B2.y} at={tY} s={36} />
        <Exchange x={110} y={500} e={B2.xt} at="hide" s={36} />
        <Exchange x={110} y={620} e={B2.z} at={tZ} s={36} />
        <Exchange x={110} y={740} e={B2.y2} at={tZ} d={50} s={36} />
        {/* the hidden x: blurred, never changed */}
        {S.f >= x1At ? (
          <Fx x={G.x1.x - 10} y={G.x1.y - 10} w={G.x1.w + 20} h={G.x1.h + 20} effects={hidden > 0 ? [regionBlur({topLeft: [0, 0], bottomRight: [1, 1], blurRadius: 5 * hidden, feather: 0})] : []}>
            <div style={{position: 'absolute', left: 10, top: 10, opacity: Math.min(1, sp * 1.6), transform: `translateY(${(1 - sp) * -70}px)`}}>
              <Plate name="x" value={val0(B2.x17).value} type={val0(B2.x17).type} w={G.x1.w} h={G.x1.h} dim={0.3 * hidden} />
            </div>
          </Fx>
        ) : null}
        <Tower plates={P1} at="x17" base={900} label="environment" style={id => (id === 'x1' ? {opacity: 0} : undefined)} />
        {/* y reads the plate it was bound from; z reads the top plate */}
        <Thread x1={G.y.x} y1={G.y.y + 30} x2={G.x1.x} y2={G.x1.y + 44} p={yThread} c={C.teal} bend={-70} />
        <Thread x1={G.z.x} y1={G.z.y + 30} x2={G.x2.x} y2={G.x2.y + 30} p={zThread} c={C.amber} bend={-120} />
        {S.on('hide', 30) ? <Cap x={1010} y={G.x1.y - 6} w={360} s={24} c={C.dim} o={S.lin('hide', 10, 30)} style={{textAlign: 'right'}}>hidden, not changed</Cap> : null}
      </div>
      {phase2 > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: phase2}}>
          <Exchange x={110} y={260} e={B3.x17} at="and" d={10} s={36} />
          <Exchange x={110} y={380} e={B3.and} at="and" d={60} s={36} />
          <Tower plates={P2} at="and" base={900} label="environment" />
          {/* both right-hand sides read the tower as it stood */}
          {S.on(exReplyAt(S, {e: B3.and, at: 'and', d: 60}) - 30) ? (
            <div style={{position: 'absolute', left: 900, top: 560, opacity: S.lin(exReplyAt(S, {e: B3.and, at: 'and', d: 60}) - 30, 8)}}>
              <Cap x={0} y={0} w={380} s={24} c={C.dim} wt={800} style={{letterSpacing: 2, textTransform: 'uppercase'}}>right-hand sides first</Cap>
              <Mono x={0} y={40} s={32} c={C.text}>true  <span style={{color: C.dim}}>→</span> <span style={{color: VALC}}>true</span></Mono>
              <Mono x={0} y={90} s={32} c={C.text}>x     <span style={{color: C.dim}}>→</span> <span style={{color: VALC}}>{read >= 1 ? val0(B3.x17).value : ''}</span></Mono>
            </div>
          ) : null}
          <Thread x1={1000} y1={668} x2={G2.x1.x} y2={G2.x1.y + 44} p={read} c={C.teal} bend={-10} />
        </div>
      ) : null}
      <In at="env" x={110} y={560} w={720} from="up">
        <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.text, lineHeight: 1.3}}>a declaration builds an <span style={{color: C.teal}}>environment</span>: what each name means</div>
        <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 500, color: C.dim, marginTop: 16, lineHeight: 1.35}}><span style={{fontFamily: MONO, color: C.text}}>d1 ; d2</span>: d2 is evaluated in the environment d1 produced</div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0403 local and let (pause 2)
const s0403 = new Session();
const B4 = {
  local: ex(s0403, 'local val x = 10 in\n    val u = x*x + x*x\n    val v = 2*x + (x div 5)\n  end;'),
  let_: ex(s0403, 'let val x = 10 in x*x + 2*x + 1 end;'),
};
const s0403b = new Session();
const B5 = {x: ex(s0403b, 'val x = 1;'), local: ex(s0403b, 'local val x = 2 in val y = x+1 end;'), z: ex(s0403b, 'val z = x+1;')};
const Q2 = 'let val x = 1 in let val x = 2 and y = x in x + y end end';
const E_q2 = ex(new Session(), Q2 + ';');
const Q2_INNER = {x: val0(ex(new Session(), 'let val x = 1 in let val x = 2 and y = x in x end end;')).value, y: val0(ex(new Session(), 'let val x = 1 in let val x = 2 and y = x in y end end;')).value};
/** A side annex beside the tower: a dashed box holding temporary plates, which folds away. */
const Annex: React.FC<{x: number; y: number; label: string; plates: {name: string; value: string; type: string; at: number}[]; open: number; fold: number}> = ({x, y, label, plates, open, fold}) => {
  const S = useS();
  if (open <= 0 || fold >= 1) return null;
  const h = 40 + plates.length * 72 + 20;
  return (
    <div style={{position: 'absolute', left: x, top: y - h, width: 440, height: h, opacity: open * (1 - fold), transform: `scaleY(${1 - fold})`, transformOrigin: '50% 100%'}}>
      <div style={{position: 'absolute', inset: 0, border: `3px dashed ${C.violet}`, borderRadius: 18, background: rgba(C.violet, 0.05)}} />
      <div style={{position: 'absolute', left: 16, top: 6, fontFamily: MONO, fontWeight: 700, fontSize: 24, color: C.violet}}>{label}</div>
      {plates.map((p, i) => {
        if (S.f < p.at) return null;
        const sp = S.sp(p.at);
        return <div key={i} style={{position: 'absolute', left: 10, top: 40 + i * 72, opacity: Math.min(1, sp * 1.6), transform: `translateY(${(1 - sp) * -40}px)`}}><Plate name={p.name} value={p.value} type={p.type} w={420} /></div>;
      })}
    </div>
  );
};
export const S0403: React.FC = () => {
  const S = useS();
  const A = S.at('local'), W = S.at('worked'), Qq = S.at('question'), An = S.at('answer');
  const oA = 1 - S.lin(W, 12), oB = S.lin(W, 12) * (1 - S.lin(Qq, 10)), oD = S.lin(An, 10);
  // phase A: local
  const uAt = Math.max(valueAt(S, B4.local, 'local'), S.at('here', 30)), vAt = uAt + 10;
  const PA: PlateD[] = [plateOf(B4.local, 0, 'u', uAt), plateOf(B4.local, 1, 'v', vAt)];
  const GA = towerLayout(PA, {base: 900});
  const annexA = {open: S.lin('here', 10), fold: S.ease(vAt + 30, 18)};
  const letAt = wordAt('S0403', 'let');
  // phase B: the worked example
  const tLocal = wordAt('S0403', 'local', 1), tAfter = S.at('after');
  const PB: PlateD[] = [plateOf(B5.x, 0, 'x', valueAt(S, B5.x, W)), plateOf(B5.local, 0, 'y', valueAt(S, B5.local, tLocal)), plateOf(B5.z, 0, 'z', valueAt(S, B5.z, tAfter))];
  const GB = towerLayout(PB, {base: 900});
  const annexB = {open: S.lin(tLocal, 10, 10), fold: S.ease(tAfter - 10, 16)};
  const zRead = S.ease(PB[2].at as number, 14, -6);
  // phase D: the answer
  const ax = An + 14, ay = An + 34, ar = An + 60, sum = An + 92;
  const PD: PlateD[] = [{id: 'x', name: 'x', value: '1', type: 'int', at: An + 4}];
  if (val0(ex(new Session(), 'let val x = 1 in x end;')).value !== PD[0].value) throw new Error('S0403: outer x');
  const GD = towerLayout(PD, {base: 900});
  const yRead = S.ease(ar, 22);
  return (
    <>
      <H><span style={{fontFamily: MONO, color: C.slate}}>local</span> and <span style={{fontFamily: MONO, color: C.slate}}>let</span></H>
      {oA > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: oA}}>
          <Exchange x={110} y={260} e={B4.local} at="local" reply={uAt - 14} s={32} />
          <Exchange x={110} y={620} e={B4.let_} at={letAt} s={32} />
          <Tower plates={PA} at="local" base={900} label="environment" />
          <Annex x={960} y={900} label="local" plates={[{name: 'x', value: '10', type: 'int', at: S.at('here', 6)}]} open={annexA.open} fold={annexA.fold} />
          <Thread x1={GA.u.x} y1={GA.u.y + 30} x2={1180} y2={800} p={S.ease(uAt - 10, 12) * (1 - annexA.fold)} c={C.violet} bend={-40} />
          <Thread x1={GA.v.x} y1={GA.v.y + 30} x2={1180} y2={810} p={S.ease(vAt - 10, 12) * (1 - annexA.fold)} c={C.violet} bend={-60} />
          {annexA.fold >= 1 ? <Cap x={960} y={780} w={440} s={26} c={C.dim} center>x is gone</Cap> : null}
        </div>
      ) : null}
      {oB > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: oB}}>
          <Exchange x={110} y={260} e={B5.x} at={W} s={32} />
          <Exchange x={110} y={370} e={B5.local} at={tLocal} s={32} />
          <Exchange x={110} y={480} e={B5.z} at={tAfter} s={32} />
          <Tower plates={PB} at={W} base={900} label="environment" />
          <Annex x={960} y={900} label="local" plates={[{name: 'x', value: '2', type: 'int', at: tLocal + 16}]} open={annexB.open} fold={annexB.fold} />
          <Thread x1={GB.z.x} y1={GB.z.y + 30} x2={GB.x.x} y2={GB.x.y + 30} p={zRead} c={C.amber} bend={-90} />
        </div>
      ) : null}
      {/* the question: only the card and the ring */}
      {S.on('question') ? (
        <div style={{opacity: S.lin('question', 10)}}>
          <Question x={110} y={260} w={1360}>
            <div style={{fontFamily: MONO, fontSize: 40, fontWeight: 700, color: C.text, whiteSpace: 'pre'}}>{Q2}</div>
          </Question>
        </div>
      ) : null}
      <Ring x={1680} y={340} />
      {oD > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: oD}}>
          <Tower plates={PD} at={An} base={900} label="outer let" />
          <Annex x={900} y={900} label="inner let" plates={[{name: 'x', value: Q2_INNER.x, type: 'int', at: ax}, {name: 'y', value: Q2_INNER.y, type: 'int', at: ay + 30}]} open={S.lin(An, 10, 8)} fold={0} />
          <Thread x1={1330} y1={900 - 20 - 42} x2={GD.x.x} y2={GD.x.y + 30} p={yRead} c={C.teal} bend={0} />
          {S.f >= ay ? <Cap x={340} y={640} w={520} s={26} c={C.dim} o={S.lin(ay, 8)}>y is bound at the same moment as the inner x, so it reads the outer x</Cap> : null}
          {S.f >= sum ? <Mono x={340} y={760} s={44} c={C.text} o={S.lin(sum, 8)}>x + y  =  {Q2_INNER.x} + {Q2_INNER.y}</Mono> : null}
          <Exchange x={340} y={850} e={E_q2} at={sum + 20} typed replyOnly reply={sum + 20} s={44} />
        </div>
      ) : null}
    </>
  );
};
