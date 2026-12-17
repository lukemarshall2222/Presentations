// Chapter 3: Problem 3 (when a frame must outlive its call).
import React from 'react';
import {shadowsHighlights} from '@remotion/effects/shadows-highlights';
import {C, FONT, MONO, rgba, useS, Arrow, Svg} from '../kit';
import {L, QScene, QStrip, Takeaway, Pane, FrameCard, Rows, Lab, Mono, Illus, Fx, Wrong, ez, lerp, clamp01} from '../series';
import {adder} from '../model';

const m = (t: string, c: string = C.gold) => <span style={{fontFamily: MONO, fontSize: '0.9em', color: c}}>{t}</span>;
const P3STRIP = (k: number) => ['Frames live on a stack: what must be true of procedure calls?', 'ML breaks those assumptions: show it with a fragment'][k - 1];

// ================================================================ S0301 Q1
export const S0301: React.FC = () => (
  <QScene k={3} n={5} part={1} parts={2} text={['Activation records are usually allocated on a stack. What assumptions about procedure calls make that work?']} />
);

// ================================================================ S0302 W1: two assumptions
/** A call drawn as an arc above a time axis, from its start to its end; grows with p. */
const CallArc: React.FC<{x0: number; x1: number; base: number; h: number; p: number; c: string; label: string; o?: number}> = ({x0, x1, base, h, p, c, label, o = 1}) => {
  if (p <= 0) return null;
  const len = (x1 - x0) * 1.6 + h;
  return (
    <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: o}} width={1} height={1}>
      <path d={`M${x0},${base} C${x0},${base - h * 1.3} ${x1},${base - h * 1.3} ${x1},${base}`} fill="none" stroke={c} strokeWidth={5} strokeDasharray={len} strokeDashoffset={len * (1 - p)} strokeLinecap="round" />
      <text x={(x0 + x1) / 2} y={base - h - 12} textAnchor="middle" fill={c} fontFamily={MONO} fontWeight={700} fontSize={30} opacity={p}>{label}</text>
    </svg>
  );
};
export const S0302: React.FC = () => {
  const S = useS();
  const base = 500, ax0 = 900, ax1 = 1820;
  const axisP = S.on('nest') ? ez(S, 'nest', 12, -6) : 0;
  const pP = S.on('nest') ? ez(S, 'nest', 18) : 0, qP = S.on('nest') ? ez(S, 'nest', 16, 14) : 0;
  const crossP = S.on('lifo') ? ez(S, 'lifo', 18) : 0;
  // the little stack for row 2
  const sx = 1000, sw = 260, sh = 62, sy = (k: number) => 830 - k * 76;
  const popP = S.on('nothing') ? ez(S, 'nothing', 22) : 0;
  const snip = S.on('ptr') ? ez(S, 'ptr', 10) : 0;
  const fnX = S.on('fn') ? ez(S, 'fn', 12) : 0;
  return (
    <>
      <QStrip k={3} n={5} part={1} parts={2} text={P3STRIP(1)} shrink />
      <Rows x={100} y={250} w={720} s={31} gap={0} rows={[
        {at: 'nest', t: <><b>1. Lifetimes nest.</b> A call ends before its caller does: if P calls Q, Q's activation is over before P's. That's last-in, first-out.</>},
      ]} />
      <Rows x={100} y={600} w={720} s={31} gap={0} rows={[
        {at: 'nothing', t: <><b>2. Nothing outlives the call.</b> After a call returns, nothing still needs its locals: no pointer to them, and no procedure value that carries them along.</>},
      ]} />
      {/* row 1: calls as arcs over a time axis */}
      {axisP > 0 ? <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: axisP}} width={1} height={1}>
        <line x1={ax0} y1={base} x2={lerp(ax0, ax1, axisP)} y2={base} stroke={C.line} strokeWidth={5} strokeLinecap="round" />
        <text x={ax1} y={base + 36} textAnchor="end" fill={C.dim} fontFamily={FONT} fontSize={22}>time</text>
      </svg> : null}
      <CallArc x0={930} x1={1390} base={base} h={170} p={pP} c={C.blue} label="P" />
      <CallArc x0={1040} x1={1270} base={base} h={80} p={qP} c={C.teal} label="Q" />
      {/* an illustration: two lifetimes that cross, impossible for calls */}
      <CallArc x0={1470} x1={1680} base={base} h={110} p={crossP} c={C.dim} label="" />
      <CallArc x0={1580} x1={1790} base={base} h={110} p={crossP} c={C.dim} label="" />
      {crossP > 0 ? <Illus x={1470} y={base + 46} o={crossP} /> : null}
      <Wrong x={1590} y={base - 230} at="lifo" d={14} s={22} size={56} reason="not a call" />
      {/* row 2: a frame pops off; nothing may still be aiming at it */}
      {[0, 1].map(k => S.on('nothing', -40) ? <FrameCard key={k} x={sx} y={sy(k)} w={sw} h={sh} name={k === 0 ? 'P' : 'Q'} color={C.blue} s={26} o={S.lin('nothing', 8, -12)} style={{display: 'flex', alignItems: 'center'}} /> : null)}
      {S.on('nothing', -12) ? <FrameCard x={sx + popP * 120} y={sy(2) - popP * 120} w={sw} h={sh} name="R" color={C.teal} s={26} released={popP > 0.6} o={(1 - popP * 0.5) * S.lin('nothing', 8, -12)} style={{display: 'flex', alignItems: 'center', transform: `rotate(${popP * 8}deg)`}} /> : null}
      {S.on('nothing', -12) ? <Lab x={sx} y={sy(0) + sh + 12} s={20} c={C.dim} o={S.lin('nothing', 8, -12)}>stack</Lab> : null}
      {/* a stray arrow that was aiming at the popped frame, snipped short */}
      {S.on('ptr') ? <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
        <line x1={1700} y1={600} x2={lerp(1392, 1560, snip)} y2={600} stroke={C.red} strokeWidth={5} strokeLinecap="round" />
        {snip < 0.9 ? <polygon points={`${lerp(1392, 1560, snip) - 4},600 ${lerp(1392, 1560, snip) + 12},592 ${lerp(1392, 1560, snip) + 12},608`} fill={C.red} /> : <text x={1508} y={612} fill={C.red} fontFamily={FONT} fontSize={34} fontWeight={800}>✂</text>}
      </svg> : null}
      {S.on('ptr') ? <Lab x={1500} y={624} s={22} c={C.dim} o={S.lin('ptr', 10, 6)}>no pointer into it</Lab> : null}
      {/* a procedure value that would use its locals, crossed out */}
      {S.on('fn') ? <div style={{position: 'absolute', left: 1460, top: 740, opacity: S.lin('fn', 8)}}>
        <div style={{width: 110, height: 70, borderRadius: 12, border: `3px solid ${C.violet}`, background: rgba(C.violet, 0.14), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.violet}}>fn</div>
        <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}><line x1={-10} y1={80} x2={-10 + 130 * fnX} y2={80 - 90 * fnX} stroke={C.red} strokeWidth={6} strokeLinecap="round" /></svg>
        <Lab x={130} y={10} s={22} c={C.dim} w={220}>no procedure value that uses its locals</Lab>
      </div> : null}
      <Takeaway at="safe">A stack works when calls end in reverse order and leave nothing behind.</Takeaway>
    </>
  );
};

// ================================================================ S0303 Q2
export const S0303: React.FC = () => (
  <QScene k={3} n={5} part={2} parts={2} text={["These assumptions don't hold for ML. Give an ML fragment that shows it, and explain exactly how it violates them."]} />
);

// ================================================================ S0304 W2: a frame that outlives its call
export const S0304: React.FC = () => {
  const S = useS();
  const a5 = adder(5);
  const fx = 1180, fy = 260, fw = 520, fh = 250;
  const darkP = S.on('pop') ? ez(S, 'pop', 18) : 0;
  const lift = S.on('needs') ? ez(S, 'needs', 26) : 0;
  const gone = S.on('needs') ? ez(S, 'needs', 16, 22) : 0;
  // the n = 5 slot: inside the frame, then down to the heap beside the code card
  const slot0 = {x: fx + 40, y: fy + 150}, slot1 = {x: 1180, y: 760};
  const slotX = lerp(slot0.x, slot1.x, lift), slotY = lerp(slot0.y, slot1.y, lift) - Math.sin(lift * Math.PI) * 60;
  const heapP = S.on('needs') ? S.lin('needs', 10) : 0;
  const clasp = lift >= 1;
  return (
    <>
      <QStrip k={3} n={5} part={2} parts={2} text={P3STRIP(2)} shrink />
      <Pane x={100} y={240} w={920} s={34} lang="ml" lines={[
        {t: '- fun adder n = fn x => x + n;', at: 'adder'}, {t: '- val add5 = adder 5;', at: 'call'},
        {t: '- add5 3;', at: 'add5'}, {t: `val it = ${a5.apply(3)} : int`, reply: true, at: 'add5', d: 16},
      ]} />
      <Rows x={100} y={560} w={960} s={28} gap={14} rows={[
        {at: 'pop', t: <>{m('adder 5')} returns a function; on a stack its frame, holding {m('n = 5')}, would be popped.</>},
        {at: 'needs', t: <>{m('add5 3')} runs <i>later</i>, and needs that {m('n')}: the frame must outlive the call.</>},
        {at: 'broken', t: <>Assumption 2 fails, and with it last-in, first-out.</>, c: C.red},
        {at: 'closure', t: <>ML keeps {m('n')} in a <b>closure</b> on the heap: code plus the bindings it uses, freed by the collector when unreachable.</>},
      ]} />
      {/* the stack: adder's frame, with n = 5 */}
      {S.on('call', 8) ? <>
        <Lab x={fx} y={fy - 40} s={22} c={C.dim} o={S.lin('call', 8, 8)} style={{letterSpacing: 2, textTransform: 'uppercase'}}>stack</Lab>
        <div style={{position: 'absolute', left: fx, top: fy - gone * 80, opacity: S.lin('call', 8, 8) * (1 - gone)}}>
          <Fx w={fw} h={fh} effects={darkP > 0 ? [0, 1, 2, 3].map(k => shadowsHighlights(k === 0 ? {shadows: -darkP, highlights: 0.5 * darkP} : {shadows: -darkP})) : []}>
            <div style={{position: 'absolute', inset: 0, boxSizing: 'border-box', borderRadius: 16, background: '#3d5592', border: `3px solid ${C.blue}`, padding: '16px 26px'}}>
              <div style={{fontFamily: MONO, fontSize: 34, fontWeight: 700, color: '#d5def5'}}>adder</div>
              <div style={{fontFamily: FONT, fontSize: 22, color: '#a9b6da', marginTop: 6}}>saved state · return address</div>
              {/* the slot stays here until it lifts out */}
              {lift === 0 ? <div style={{position: 'absolute', left: 40, top: 150, width: 200, height: 70, borderRadius: 12, background: '#ffe9a8', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 34, fontWeight: 800, color: '#20180a'}}>n = 5</div> : null}
            </div>
          </Fx>
        </div>
      </> : null}
      {/* the heap, with the closure */}
      {heapP > 0 ? <>
        <div style={{position: 'absolute', left: 1140, top: 640, width: 680, height: 260, borderRadius: 18, border: `2px dashed ${rgba(C.dim, 0.5)}`, opacity: heapP}} />
        <Lab x={1160} y={652} s={22} c={C.dim} o={heapP} style={{letterSpacing: 2, textTransform: 'uppercase'}}>heap</Lab>
        <div style={{position: 'absolute', left: 1400, top: 760, width: 360, height: 70, borderRadius: 12, background: rgba(C.violet, 0.16), border: `3px solid ${C.violet}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text, opacity: heapP}}>{a5.code}</div>
      </> : null}
      {lift > 0 ? <div style={{position: 'absolute', left: slotX, top: slotY, width: 200, height: 70, borderRadius: 12, background: '#ffe9a8', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 34, fontWeight: 800, color: '#20180a', boxShadow: `0 0 ${30 * (1 - lift) + 10}px ${rgba(C.gold, 0.6)}`}}>n = {a5.env.n}</div> : null}
      {clasp ? <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: S.lin('needs', 8, 26)}} width={1} height={1}>
        <path d="M1180,850 V868 H1760 V850" fill="none" stroke={C.gold} strokeWidth={4} />
        <text x={1470} y={898} textAnchor="middle" fill={C.gold} fontFamily={FONT} fontWeight={800} fontSize={26}>closure</text>
      </svg> : null}
      {/* a thin line from the reply 8 to the clasped n = 5 */}
      {S.on('closure') ? (() => { const ry = 240 + 34 * 0.55 + 3.5 * 34 * 1.42 + 2, d = `M470,${ry} H1060 Q1120,${ry} 1120,${ry + 60} V770 Q1120,795 1176,795`; const p = ez(S, 'closure', 20); return (
        <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}><path d={d} fill="none" stroke={C.gold} strokeWidth={3} strokeDasharray="1200" strokeDashoffset={1200 * (1 - p)} /></svg>); })() : null}
      <Takeaway at="closure" d={30}>A function returned as a value carries its frame out with it.</Takeaway>
    </>
  );
};
