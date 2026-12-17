// Chapters 7–8: functors with arguments (the stand-in parameter, sharing between argument and result, the recipe),
// explicit result signatures (a window frame over the body), close.
import React from 'react';
import {C, FONT, MONO, H, In, rgba, useS, Svg, Arrow} from '../kit';
import {Lab, Mark, Illus, Sml1, ez, lerp, clamp01, paintSml} from '../motifs';
import {DecoListing, decoGeom, NameChip} from '../deco';
import {SYMSIG2_D, SYMDIR1_D, ACTUAL, SYMDIR2_D, FN_DIR} from '../code';
import {symDirEx, showTy} from '../names';

const SD = symDirEx();
if (!SD.r.ok || !SD.fnOk2 || SD.fnOk1) throw new Error('S07: model disagrees');
const arrowTy = (t: string) => t.replace('→', ' -> ');
const CARD = '#b98b55';   // cardboard

// ================================================================ S0701 Assume exactly the signature
const P1 = {x: 80, y: 240}, P2 = {x: 80, y: 470}, S7 = 28;
export const S0701: React.FC = () => {
  const S = useS();
  const prec = S.on('precise') ? ez(S, S.at('precise'), 16) : 0;
  const names = S.on('names') ? ez(S, S.at('names'), 14) : 0;
  const act = S.on('actual') ? ez(S, S.at('actual') + 20, 26) : 0;
  const res = S.on('result') ? ez(S, S.at('result'), 16) : 0;
  const SI = {x: 1080, y: 300, w: 560, h: 220};
  return (
    <>
      <H>Assume exactly the signature</H>
      <In at="arg"><DecoListing x={P1.x} y={P1.y} s={S7} code={SYMSIG2_D} /></In>
      <In at="arg" d={8}><DecoListing x={P2.x} y={P2.y} s={S7} code={SYMDIR1_D} subO={k => (k === 0 ? names : 1)} lineBg={i => (i === 2 && names > 0 ? rgba(C.gold, 0.1 * names) : undefined)} /></In>
      {/* Actual slides in behind the stand-in */}
      {act > 0 ? (
        <div style={{position: 'absolute', left: SI.x + lerp(560, 40, act), top: SI.y + lerp(-20, 84, act), width: SI.w, height: SI.h, borderRadius: 18, background: `linear-gradient(${rgba(C.blue, 0.25)}, ${rgba(C.blue, 0.12)}), ${C.bg}`, border: `3px solid ${C.blue}`, opacity: clamp01(act * 2)}}>
          <div style={{position: 'absolute', right: 20, bottom: 16, fontFamily: MONO, fontSize: 30, fontWeight: 700, whiteSpace: 'pre'}}>{paintSml('type sym = string')}</div>
          <Lab x={20} y={SI.h - 48} s={28} c={C.blue} style={{fontFamily: MONO}}>Actual</Lab>
        </div>
      ) : null}
      {/* the parameter: a cardboard stand-in with exactly the signature's slots */}
      {prec > 0 ? (
        <div style={{position: 'absolute', left: SI.x, top: SI.y, width: SI.w, height: SI.h, opacity: prec, transform: `rotate(${(1 - prec) * -4}deg)`}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 10, background: `repeating-linear-gradient(90deg, ${rgba(CARD, 0.95)} 0 6px, ${rgba('#a87c49', 0.95)} 6px 9px)`, border: `3px solid #7d5a33`, boxShadow: '0 16px 36px rgba(0,0,0,0.5)'}} />
          <div style={{position: 'absolute', left: 28, top: 22, fontFamily: FONT, fontSize: 26, fontWeight: 800, color: '#3b2a16', letterSpacing: 2, textTransform: 'uppercase'}}>Sym: a stand-in</div>
          <div style={{position: 'absolute', left: 28, top: 80, width: SI.w - 56, height: 70, borderRadius: 12, border: '3px dashed #3b2a16', background: rgba('#3b2a16', 0.12)}} />
          <div style={{position: 'absolute', left: 50, top: 92, fontFamily: MONO, fontSize: 34, fontWeight: 700, color: '#20160a', whiteSpace: 'pre'}}>eqtype sym</div>
          <NameChip x={SI.w - 110} y={115} name="s1" s={30} o={1} />
          <NameChip x={SI.w - 70} y={36} name="m1" s={26} />
          <div style={{position: 'absolute', left: 28, top: 170, fontFamily: FONT, fontSize: 22, fontWeight: 700, color: '#3b2a16'}}>no more components, no more sharing</div>
        </div>
      ) : null}
      {names > 0 ? <Lab x={P2.x} y={P2.y + decoGeom(SYMDIR1_D, P2.x, P2.y, S7).height + 16} s={26} c={C.gold} o={names} weight={600}>generative names from m2 and s2 on</Lab> : null}
      {S.on('actual') ? <div style={{position: 'absolute', left: 0, top: 0, opacity: ez(S, S.at('actual'), 12)}}>
        {ACTUAL.split('\n').map((l, i) => <Sml1 key={i} x={P2.x} y={800 + i * 46} t={l} s={30} />)}
        <Mark x={SI.x + SI.w + 60} y={SI.y + 100} ok={SD.r.ok} o={ez(S, S.at('actual') + 46, 10)} />
      </div> : null}
      {res > 0 ? (
        <div style={{position: 'absolute', left: SI.x, top: 690, opacity: res}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: SI.w, height: 160, borderRadius: 18, border: `2px solid ${rgba(C.blue, 0.7)}`, background: rgba(C.blue, 0.07)}} />
          <Lab x={24} y={20} s={32} c={C.text} style={{fontFamily: MONO}}>Result</Lab>
          <NameChip x={330} y={42} name={SD.res1.name} s={30} glow={res < 1 ? C.gold : undefined} />
          <Lab x={50} y={92} s={30} c={C.dim} style={{fontFamily: MONO}}>dir</Lab>
          <NameChip x={330} y={112} name={showTy(SD.res1.types.dir)} s={30} glow={res < 1 ? C.gold : undefined} />
          <Lab x={400} y={60} s={24} c={C.gold} weight={700}>fresh</Lab>
        </div>
      ) : null}
    </>
  );
};

// ================================================================ S0702 Sharing between argument and result
const Q = {x: 80, y: 240}, S72 = 30;
const G_Q = decoGeom(SYMDIR2_D, Q.x, Q.y, S72);
export const S0702: React.FC = () => {
  const S = useS();
  const men = S.on('mention') ? ez(S, S.at('mention'), 16) : 0;
  const app = S.on('apply') ? ez(S, S.at('apply') + 6, 20) : 0;
  const fn = S.on('fn') ? ez(S, S.at('fn'), 14) : 0;
  const rec = S.on('recipe') ? ez(S, S.at('recipe'), 12) : 0;
  const dirChip = G_Q.chip(2, 0);              // dir's s1 (first token of "s1→int")
  const ARG = {x: 1180, y: 250, w: 560, h: 150};
  const argChip = {x: ARG.x + ARG.w - 110, y: ARG.y + 95};
  const filled = app > 0.5;
  return (
    <>
      <H>Sharing between argument and result</H>
      <DecoListing x={Q.x} y={Q.y} s={S72} code={SYMDIR2_D} lineBg={i => (i === 2 ? rgba(C.teal, 0.1 * men) : undefined)}
        chip={(k, j, n) => (k === 2 && n === 's1' && men > 0 ? {glow: filled ? C.teal : C.gold} : undefined)} />
      {/* the argument, its sym's name wired into dir's decoration */}
      <div style={{position: 'absolute', left: ARG.x, top: ARG.y, width: ARG.w, height: ARG.h, borderRadius: 18, border: `2px solid ${rgba(C.gold, 0.7)}`, background: rgba(C.gold, 0.06), opacity: men}}>
        <Lab x={24} y={18} s={28} c={C.gold} style={{fontFamily: MONO}}>{filled ? 'Actual' : 'Sym'}</Lab>
        <Lab x={24} y={78} s={32} c={C.text} style={{fontFamily: MONO}}>sym</Lab>
      </div>
      {men > 0 ? <NameChip x={argChip.x} y={argChip.y} name={filled ? 'string' : 's1'} kind={filled ? 'type' : 'bound'} s={32} o={men} glow={app > 0 && app < 1 ? C.teal : undefined} /> : null}
      {men > 0 && dirChip ? <Svg><path d={`M${argChip.x - 40},${argChip.y} C${argChip.x - 240},${argChip.y} ${Q.x + G_Q.width + 160},${G_Q.lineMid(1)} ${Q.x + G_Q.width - 40},${G_Q.lineMid(1)} L${dirChip.cx + 24},${G_Q.lineMid(1)} Q${dirChip.cx},${G_Q.lineMid(1)} ${dirChip.cx},${dirChip.cy - 18}`}
        fill="none" stroke={filled ? C.teal : C.gold} strokeWidth={5} strokeDasharray="1400 1400" strokeDashoffset={1400 * (1 - men)} /></Svg> : null}
      {app > 0 ? <Sml1 x={1180} y={440} t={`Result.dir = ${arrowTy(showTy(SD.dir2))}`} s={34} o={clamp01(app * 2 - 1)} /> : null}
      {fn > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: fn}}>
          <Sml1 x={Q.x} y={560} t={FN_DIR} s={34} />
          <Mark x={Q.x + FN_DIR.length * 34 * 0.6 + 30} y={562} ok={SD.fnOk2} />
          <div style={{position: 'absolute', left: Q.x + FN_DIR.length * 34 * 0.6 + 120, top: 566, opacity: 0.45, display: 'flex', alignItems: 'center', gap: 16}}>
            <span style={{fontFamily: MONO, fontSize: 26, color: C.dim, whiteSpace: 'pre'}}>datatype dir = DIR of …</span>
            <span style={{position: 'relative', width: 44, height: 44}}><Mark x={0} y={0} ok={SD.fnOk1} /></span>
          </div>
        </div>
      ) : null}
      {rec > 0 ? (
        <div style={{position: 'absolute', left: Q.x, top: 660, opacity: rec, width: 1700}}>
          <Lab x={0} y={0} s={30} c={C.gold}>The recipe for an application</Lab>
          {['match the actual argument against the parameter signature: a realisation of its bound names',
            'apply that realisation to the decoration of the functor body',
            'substitute fresh names for the body’s generative names'].map((t, i) => (
            <In key={i} at={`r${i + 1}`} x={0} y={56 + i * 62} from="left">
              <div style={{display: 'flex', gap: 22, alignItems: 'center', fontFamily: FONT, fontSize: 32, fontWeight: 600, color: C.text, whiteSpace: 'nowrap'}}>
                <span style={{fontFamily: MONO, fontWeight: 800, color: C.bg, background: C.gold, borderRadius: 999, width: 44, height: 44, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 28}}>{i + 1}</span>{t}</div>
            </In>
          ))}
        </div>
      ) : null}
    </>
  );
};

// ================================================================ S0703 Explicit result signatures (a schematic)
const ROWS = ['datatype dir', 'val update', 'val lookup', 'val helper'];
const BODY = {x: 260, y: 300, w: 640, row: 82};
export const S0703: React.FC = () => {
  const S = useS();
  const win = S.on('window') ? ez(S, S.at('window') + 10, 22) : 0;
  const rej = S.on('reject') ? ez(S, S.at('reject'), 16) : 0;
  const after = S.on('after') ? ez(S, S.at('after'), 14) : 0;
  const inWin = (i: number) => i < 3;
  // the window: the result signature, laid over the decorated body. Rejected case: one extra slot the body lacks.
  const WX = BODY.x - 24, WY = BODY.y + 60 - 16;
  return (
    <>
      <H>Explicit result signatures</H>
      <In at="explicit" x={BODY.x} y={BODY.y - 60}><Lab x={0} y={0} s={28} c={C.violet} style={{fontFamily: MONO}}>functor F(…) : ResultSig = struct … end</Lab></In>
      <In at="explicit" d={8}>
        <div style={{position: 'absolute', left: BODY.x, top: BODY.y + 30, width: BODY.w, height: ROWS.length * BODY.row + 60, borderRadius: 18, background: '#0d1328', border: `2px solid ${rgba(C.slate, 0.45)}`}} />
        {ROWS.map((r, i) => (
          <div key={r} style={{position: 'absolute', left: BODY.x + 40, top: BODY.y + 60 + i * BODY.row, fontFamily: MONO, fontSize: 34, fontWeight: 600, whiteSpace: 'pre', opacity: inWin(i) ? 1 : 1 - 0.8 * win}}>{paintSml(r)}</div>
        ))}
        <Lab x={BODY.x + 20} y={BODY.y + ROWS.length * BODY.row + 110} s={24} c={C.dim} weight={600}>the decorated body</Lab>
      </In>
      {win > 0 ? (
        <div style={{position: 'absolute', left: WX, top: WY - (1 - win) * 60, width: BODY.w + 48, height: 3 * BODY.row + 10, opacity: clamp01(win * 1.5),
          border: `10px solid ${C.gold}`, borderRadius: 8, boxShadow: `0 0 0 4px ${rgba(C.bg, 0.6)}, 0 18px 40px rgba(0,0,0,0.5)`}}>
          <div style={{position: 'absolute', left: '50%', top: 0, bottom: 0, width: 8, marginLeft: -4, background: rgba(C.gold, 0.85)}} />
          <Lab x={BODY.w + 40} y={-4} s={28} c={C.gold}>result signature</Lab>
        </div>
      ) : null}
      {win > 0.6 ? <Lab x={BODY.x + BODY.w + 120} y={BODY.y + 160} w={720} s={32} c={C.text} o={clamp01(win * 2.5 - 1.5)} weight={600}>Only what the window frames stays: <span style={{color: C.gold}}>an instance, or rejected</span></Lab> : null}
      {/* rejected: a window with a slot the body can't fill */}
      {rej > 0 ? (
        <div style={{position: 'absolute', left: 1140, top: 560, opacity: rej}}>
          <div style={{width: 520, height: 150, border: `8px solid ${C.red}`, borderRadius: 8, position: 'relative'}}>
            <div style={{position: 'absolute', left: 30, top: 18, fontFamily: MONO, fontSize: 30, fontWeight: 600, whiteSpace: 'pre'}}>{paintSml('val update')}</div>
            <div style={{position: 'absolute', left: 30, top: 76, fontFamily: MONO, fontSize: 30, fontWeight: 600, whiteSpace: 'pre', color: C.red}}>val remove  <span style={{fontFamily: FONT, fontSize: 24}}>not in the body</span></div>
          </div>
          <Mark x={540} y={50} ok={false} />
          <Lab x={0} y={168} s={26} c={C.red} weight={700}>no instance: the declaration is rejected</Lab>
        </div>
      ) : null}
      {after > 0 ? <Lab x={BODY.x} y={880} w={1500} s={32} c={C.dim} o={after} weight={600}>On application, sharing propagates as before; only the window’s components and polymorphism are visible.</Lab> : null}
      <Illus x={1660} y={140} o={ez(S, S.at('explicit') + 10, 10)} t="schematic" />
    </>
  );
};

// ================================================================ S0801 Close
const CLOSE = [
  {cue: 'c1', t: 'Names, not spellings, decide sharing.'},
  {cue: 'c2', t: 'struct and datatype are generative: a fresh name each time.'},
  {cue: 'c3', t: 'A signature binds names; a structure instantiates them.'},
  {cue: 'c4', t: 'Matching forgets components and polymorphism, never sharing.'},
  {cue: 'c5', t: 'Generative names renew at each application; external names stay.'},
];
const Icon: React.FC<{i: number; p: number}> = ({i, p}) => {
  if (i === 0) return <div style={{position: 'relative', width: 120, height: 60}}>
    <div style={{position: 'absolute', left: 0, top: 12, fontFamily: MONO, fontSize: 24, color: C.dim, textDecoration: 'line-through', opacity: 1 - 0.5 * p}}>stack</div>
    <NameChip x={92} y={28} name="t1" s={24} scale={0.6 + 0.4 * p} /></div>;
  if (i === 1) return <div style={{position: 'relative', width: 120, height: 60}}><div style={{position: 'absolute', left: 44, top: 14, width: 30, height: 30, borderRadius: 15, background: C.gold, boxShadow: `0 0 ${16 * p}px ${C.gold}`}} /></div>;
  if (i === 2) return <div style={{position: 'relative', width: 120, height: 60}}><NameChip x={60} y={30} name={p > 0.5 ? 'n1' : 'm1'} s={26} /></div>;
  if (i === 3) return <div style={{position: 'relative', width: 120, height: 60}}>
    <NameChip x={40} y={30} name="t1" s={26} />
    <div style={{position: 'absolute', left: 82, top: 0, height: 60, borderLeft: `3px dashed ${C.dim}`, opacity: p}} />
    <div style={{position: 'absolute', left: 92, top: 12, fontFamily: FONT, fontSize: 26, color: C.dim, opacity: p}}>✂</div></div>;
  return <div style={{position: 'relative', width: 120, height: 60}}>
    <svg width={120} height={60} style={{position: 'absolute', left: 0, top: 0}}><path d={`M0,30 L${70 * p},30`} stroke={C.blue} strokeWidth={5} /></svg>
    <NameChip x={90} y={30} name="n1" s={24} /></div>;
};
export const S0801: React.FC = () => {
  const S = useS();
  return (
    <>
      <H>Same name, same type</H>
      {CLOSE.map((c, i) => (
        <In key={c.cue} at={c.cue} x={150} y={280 + i * 120} from="left">
          <div style={{display: 'flex', alignItems: 'center', gap: 40}}>
            <Icon i={i} p={S.ease(c.cue, 20, 10)} />
            <div style={{fontFamily: FONT, fontSize: 42, fontWeight: 600, color: C.text, whiteSpace: 'nowrap'}}>{c.t}</div>
          </div>
        </In>
      ))}
    </>
  );
};
void Arrow; void Svg;
