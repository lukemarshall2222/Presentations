// Scenes for section 3: Triggers
import React from 'react';
import {rings} from '@remotion/effects/rings';
import {C, M, MONO, H, Svg, Arrow, rgba, useS, Ring} from '../kit';
import {Mark} from '../verus';
import {Fx, Illus} from '../fx';
import {PCode, pcXY, pcH, Stamp, Ledge, Inst, Cap, Slot, SegLine, ResLine, lerp, txt, useFade, useTrack} from '../motifs';

const TRIG = '        forall|i: int| 0 <= i < s.len() ==> #[trigger] is_even(s[i]),';
const INST3 = '0 <= 3 < s.len() ==> is_even(s[3])';
const CIRC3: [number, number][] = [[5, 6], [31, 32]];
const PX = 100, PY = 240, SZ = 26;
const head = (name: string) => [
  {t: `proof fn ${name}(s: Seq<int>)`, m: 'p' as const},
  {t: '    requires', m: 'p' as const},
  {t: '        5 <= s.len(),', m: 'p' as const},
];

// ---------------------------------------------------------------- F06 A trigger is a shape
export const F06: React.FC = () => {
  const S = useS();
  const fade = useFade();
  const HX = 1560, HY = 470; // the stamp's hover point
  const term = pcXY(PX, PY, SZ, 6, 11); // is_even(s[3]) in the assert
  const tcx = term.x + 6.5 * term.cw, tcy = term.y;
  const trig = pcXY(PX, PY, SZ, 4, 44);
  // the stamp: lifts off the code, hovers, comes down on the assert's term, lifts again
  const born = S.ease('7.8s', 16);
  const down = S.on('23.0s') ? S.ease('23.0s', 8) * (1 - S.ease('24.6s', 14)) : 0;
  const hold = S.on('44.9s') ? S.ease('44.9s', 16) : 0;
  const sx = lerp(lerp(HX, tcx, down), 1480, hold), sy = lerp(lerp(HY, tcy + 6, down), tcy + term.lh + 6, hold);
  const swap = S.on('s3');
  // the printed card: out from under the stamp, then onto the ledge
  const pr = S.ease('23.5s', 16), sh = S.ease('30.0s', 18);
  const cardX = lerp(lerp(tcx - 260, 300, pr), 140, sh), cardY = lerp(lerp(tcy, 620, pr), 840, sh);
  const ringsOn = S.on('12.7s') && !S.on('16.3s');
  const LY = 896;
  return (
    <>
      <H color={C.gold}>A trigger is a shape</H>
      <PCode x={PX} y={PY} w={1180} s={SZ} lines={[
        ...head('test_use_forall'),
        {t: TRIG, m: 'p', gold: [{a: 44, b: 68, at: '2.7s'}]},
        {t: '{'},
        {t: '    assert(is_even(s[3]));', m: 'p', out: 's3', ok: '31.7s', gold: [{a: 11, b: 24, at: '16.3s', out: 's3'}]},
        {t: '    assert(s[3] % 2 == 0);', m: 'p', at: 's3', row: 5, gold: [{a: 11, b: 15, at: '41.8s', c: C.text}]},
        {t: '}', row: 6},
      ]} h={pcH(SZ, 7)} />
      {/* the marked term lifting off the code */}
      {S.on('7.8s') && born < 1 ? <div style={{position: 'absolute', left: lerp(trig.x + 11 * trig.cw, HX - 120, born), top: lerp(trig.y, HY - 50, born), ...txt(SZ, 700, C.gold, true)}}>is_even(s[i])</div> : null}
      {/* rings: the sweep, from the stamp across the proof */}
      {ringsOn ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, clipPath: 'inset(232px 300px 480px 92px round 16px)', mixBlendMode: 'screen', opacity: 0.55 * (1 - S.lin('16.3s', 8, -8))}}>
          <Fx x={0} y={0} w={1920} h={1080} effects={[rings({colors: ['#ffbf5e', '#7a5a22'], center: [HX / 1920, (HY - 40) / 1080], thickness: 4, gap: 110, offset: (S.f - S.at('12.7s')) * 5})]}><div /></Fx>
        </div>
      ) : null}
      {/* the echo off the matching term */}
      {S.on('16.3s') && !S.on('18.0s') ? (
        <Svg><circle cx={tcx} cy={tcy + 20} r={lerp(20, 140, S.lin('16.3s', 30))} fill="none" stroke={C.gold} strokeWidth={4} opacity={1 - S.lin('16.3s', 30)} /></Svg>
      ) : null}
      {S.on('16.3s') && !S.on('23.0s') ? <Svg><line x1={HX} y1={HY - 40} x2={tcx} y2={tcy + 20} stroke={C.gold} strokeWidth={2} strokeDasharray="6 8" opacity={0.6 * S.lin('16.3s', 10)} /></Svg> : null}
      {/* the empty slot where no card comes out */}
      <Slot x={300} y={620} w={600} h={58} o={fade('48.9s')} />
      <Cap x={920} y={630} at="48.9s" s={26} c={C.dim}>no instance printed</Cap>
      {S.on('23.5s') ? <Inst x={cardX} y={cardY} t={INST3} s={26} circ={CIRC3} o={pr * (1 - S.lin('s3', 10))} /> : null}
      <Ledge x={100} y={LY} w={1100} o={S.lin('23.5s', 12)} />
      {S.on('8.1s') ? <Stamp x={sx} y={sy} faces={[swap ? 'is_even(s[?])' : 'is_even(s[?])']} s={30} vals={[S.on('20.5s') && !swap ? '3' : null]} slotGlow={S.on('11.3s') && !S.on('11.9s') ? Math.sin(S.lin('11.3s', 18) * Math.PI) : 0} o={S.lin('8.1s', 8) * (1 - 0.3 * hold)} ink={down} /> : null}
      <Cap x={1400} y={500} at="8.1s" out="12.7s" s={26} c={C.gold}>the trigger stamp</Cap>
      <Illus x={1590} y={150} at="12.7s" />
    </>
  );
};

// ---------------------------------------------------------------- F07 Your turn: a second assert
const JIG = 14;
export const F07: React.FC = () => {
  const S = useS();
  const fade = useFade();
  const LY = 900;
  const term = pcXY(PX, PY, SZ, 6, 11);
  const caretY = lerp(pcXY(PX, PY, SZ, 6, 0).y, pcXY(PX, PY, SZ, 7, 0).y, S.ease('21.2s', 14));
  const slide = S.ease('24.4s', 22), click = S.ease('27.1s', 8);
  const IW = 34 * 14.4 + 34, ix = 140;
  const dx = lerp(1300, ix + IW + 22, slide) - click * 22;
  const seamUp = S.ease('28.4s', 22);
  const l7 = pcXY(PX, PY, SZ, 7, 11);
  return (
    <>
      <H color={C.amber}>Your turn: a second assert</H>
      <PCode x={PX} y={PY} w={1180} s={SZ} lines={[
        ...head('test_use_forall_succeeds1'),
        {t: TRIG, m: 'p', gold: [{a: 44, b: 68, at: 0}]},
        {t: '{'},
        {t: '    assert(is_even(s[3]));', m: 'p', at: '5.1s', ok: '16.2s', gold: [{a: 11, b: 24, at: '5.1s'}]},
        {t: '    assert(s[3] % 2 == 0);', m: 'p', at: '6.1s', ok: '16.2s'},
        {t: '}'},
      ]} />
      <Cap x={PX + 590} y={610} w={1180} center at="s1" out="s2" s={36} c={C.text} wt={700}>Same trigger. Does the second assert verify now?</Cap>
      <Ring x={1760} y={160} />
      <ResLine x={PX} y={606} at="16.2s" v={2} e={0} />
      {/* the execution caret stepping down the gutter */}
      {S.on('21.2s') ? <Svg><polygon points={`60,${caretY + 8} 82,${caretY + 19} 60,${caretY + 30}`} fill={C.teal} opacity={S.lin('21.2s', 8)} /></Svg> : null}
      <Ledge x={100} y={LY} w={1300} o={S.lin('18.0s', 10)} />
      {/* the instance card, with a tab on its right */}
      {S.on('18.0s') ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('18.0s', 10)}}>
          <Inst x={ix} y={LY - 58} t={INST3} s={24} circ={CIRC3} />
          <div style={{position: 'absolute', left: ix + IW - 2, top: LY - 58 + 29 - JIG, width: 2 * JIG, height: 2 * JIG, borderRadius: 99, background: '#262b35', border: `2px solid ${C.line}`, clipPath: 'inset(0 0 0 50%)'}} />
        </div>
      ) : null}
      {/* the definition card, with a socket on its left */}
      {S.on('24.4s') ? (
        <div style={{position: 'absolute', left: dx, top: LY - 58, opacity: S.lin('24.4s', 8)}}>
          <div style={{padding: '10.8px 16.8px', paddingLeft: 30, borderRadius: 10, background: rgba(C.violet, 0.14), border: `2px solid ${C.violet}`, whiteSpace: 'pre', ...txt(24, 500, C.text, true), lineHeight: 1.3, WebkitMaskImage: `radial-gradient(circle at 0 50%, transparent ${JIG}px, black ${JIG + 1}px)`, maskImage: `radial-gradient(circle at 0 50%, transparent ${JIG}px, black ${JIG + 1}px)`}}>is_even(x) == (x % 2 == 0)</div>
        </div>
      ) : null}
      {S.on('27.1s') ? <Svg><line x1={ix + IW + 6} y1={LY - 62} x2={ix + IW + 6} y2={LY - 2} stroke={C.text} strokeWidth={3} opacity={click * (1 - seamUp * 0.6)} /></Svg> : null}
      {S.on('27.1s') ? <div style={{position: 'absolute', left: lerp(ix + IW - 90, l7.x, seamUp), top: lerp(LY - 112, l7.y + 4, seamUp), opacity: S.lin('27.1s', 8) * (1 - S.lin('31.0s', 12)), ...txt(26, 700, C.text, true), background: rgba(C.bg, 0.8), borderRadius: 8, padding: '0 6px'}}>s[3] % 2 == 0</div> : null}
      {/* the pin */}
      {S.on('32.4s') ? (
        <div style={{position: 'absolute', left: ix + 12, top: LY - 74 - (1 - S.ease('32.4s', 8)) * 30, width: 26, height: 26, borderRadius: 99, background: C.red, boxShadow: '0 4px 8px rgba(0,0,0,0.6)'}} />
      ) : null}
      {S.on('36.0s') ? <Svg><Arrow x1={term.x + 15 * term.cw} y1={term.y + term.lh / 2} x2={ix + 420} y2={LY - 64} at="36.0s" color={C.gold} w={4} bend={-500} /></Svg> : null}
      <Cap x={870} y={700} at="36.0s" s={30} c={C.gold}>the term it needed</Cap>
      <Illus x={1450} y={960} at="21.2s" />
    </>
  );
};

// ---------------------------------------------------------------- F08 A less picky trigger
const PRE = '        forall|i: int| 0 <= i < s.len() ==> ';
const BIGFACE = 'is_even(s[?])';
export const F08: React.FC = () => {
  const S = useS();
  const HX = 1560, HY = 470;
  const mv = S.ease('3.4s', 22);
  const l4 = pcXY(PX, PY, SZ, 4, 0);
  const lx = l4.x;
  // letters of "is_even(" and ")" fall one at a time from 9.3 s
  const FALL = [0, 1, 2, 3, 4, 5, 6, 7, 12];
  const t0 = S.at('9.3s'), step = (S.at('11.0s') - t0) / FALL.length;
  const fallP = (k: number) => Math.max(0, (S.f - t0 - k * step) / 18);
  const small = S.f >= S.at('11.0s');
  const face = small ? 's[?]' : BIGFACE.split('').map((c, i) => (FALL.includes(i) && fallP(FALL.indexOf(i)) > 0 ? ' ' : c)).join('');
  const narrow = S.ease('11.0s', 10);
  const term = pcXY(PX, PY, SZ, 6, 11);
  const down = S.on('16.6s') ? S.ease('16.6s', 8) * (1 - S.ease('18.6s', 14)) : 0;
  const cmp = S.ease('22.9s', 18);
  const sx = lerp(lerp(HX, term.x + 2 * term.cw, down), 1180, cmp), sy = lerp(lerp(HY, term.y + 6, down), 700, cmp);
  const pr = S.ease('19.0s', 16);
  const LY = 960;
  // face text geometry (for the falling letters)
  const faceL = HX - (12 * 18 + 36 + 30) / 2 + 15;
  const charX = (i: number) => faceL + (i <= 9 ? i * 18 : 10 * 18 + 36 + (i - 11) * 18);
  return (
    <>
      <H color={C.gold}>A less picky trigger</H>
      <PCode x={PX} y={PY} w={1180} s={SZ} lines={[
        ...head('test_use_forall_succeeds2'),
        {t: ''},
        {t: '{'},
        {t: '    assert(s[3] % 2 == 0);', m: 'p', at: 's2', ok: '20.2s', gold: [{a: 11, b: 15, at: '13.6s'}]},
        {t: '}'},
      ]} />
      <SegLine x={lx} y={l4.y} s={SZ} segs={[
        {t: PRE, col: 0},
        {t: '#[trigger] ', col: lerp(44, 52, mv), c: C.gold},
        {t: 'is_even(', col: lerp(55, 44, mv)},
        {t: 's[i]),', col: 63},
      ]} />
      {/* the stamp: big face, letters falling, then the small face */}
      {!small ? <Stamp x={HX} y={HY} faces={[face]} s={30} /> : <Stamp x={sx} y={sy} faces={['s[?]']} s={30} scale={1} vals={[S.on('16.6s') && !S.on('22.9s') ? '3' : null]} ink={down} />}
      {!small && S.f >= t0 ? FALL.map((ci, k) => {
        const p = fallP(k);
        if (p <= 0) return null;
        return <div key={k} style={{position: 'absolute', left: charX(ci) + p * (k % 2 ? 30 : -20), top: HY - 52 + p * p * 700, transform: `rotate(${p * (k % 2 ? 160 : -140)}deg)`, ...txt(30, 700, C.gold, true)}}>{BIGFACE[ci]}</div>;
      }) : null}
      {small && narrow < 1 ? null : null}
      {/* the printed card */}
      {S.on('19.0s') ? <Inst x={lerp(term.x, 140, pr)} y={lerp(term.y + 40, LY - 58, pr)} t={INST3} s={24} circ={CIRC3} o={S.lin('19.0s', 8)} /> : null}
      <Ledge x={100} y={LY} w={1100} o={S.lin('19.0s', 10)} />
      {/* s3: old face and new face over a strip of terms */}
      {S.on('22.9s') ? <Stamp x={560} y={700} faces={[BIGFACE]} s={30} o={cmp} /> : null}
      {S.on('22.9s') ? (
        <div style={{position: 'absolute', left: 300, top: 740, display: 'flex', gap: 30, opacity: cmp}}>
          {['is_even(s[1])', 's[3] % 2', 's[0] + s[4]'].map(t => <div key={t} style={{padding: '8px 16px', borderRadius: 10, background: '#111318', border: `2px solid ${C.line}`, whiteSpace: 'pre', ...txt(28, 500, C.text, true)}}>{t}</div>)}
        </div>
      ) : null}
      <Illus x={1080} y={806} at="22.9s" t="for example" />
      <Cap x={730} y={610} at="27.7s" s={32} c={C.gold} wt={800}>fits 1</Cap>
      <Cap x={1280} y={610} at="27.7s" s={32} c={C.gold} wt={800}>fits 4</Cap>
      <Illus x={1590} y={150} at="9.3s" />
    </>
  );
};

// ---------------------------------------------------------------- F09 Letting Verus choose
const NOTE = [
  {t: 'note: automatically chose triggers for this expression:', at: '8.0s', k: 1},
  {t: '10 |         forall|i: int| 0 <= i < s.len() ==> is_even(s[i]),', at: '8.0s', k: 1},
  {t: '   |         ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^', at: '8.0s', k: 1, caret: true},
  {t: 'note:   trigger 1 of 1:', at: '11.3s', k: 2},
  {t: '10 |         forall|i: int| 0 <= i < s.len() ==> is_even(s[i]),', at: '11.3s', k: 2},
  {t: '   |                                                     ^^^^', at: '11.3s', k: 2, caret: true},
  {t: 'note: Verus printed one or more automatically chosen quantifier triggers', at: '12.6s', k: 3},
  {t: '      because it had low confidence in the chosen triggers.', at: '12.6s', k: 3},
  {t: '      …', at: '12.6s', k: 3},
];
export const F09: React.FC = () => {
  const S = useS();
  const s = 24;
  const l4 = pcXY(PX, PY, s, 4, 0);
  const lx = l4.x;
  const offP = S.ease('3.3s', 18);
  const autoP = S.ease('26.2s', 14);
  // pieces of the forall line: the mark dissolves and the gap closes; later #![auto] opens a gap after the bars
  const shift = 9 * autoP;
  const sCol = lerp(63, 52, offP) + shift;
  const ret = {x: lx + (sCol + 2) * l4.cw, y: l4.y + l4.lh / 2};
  const retIn = S.ease('4.3s', 20), lock = S.ease('28.8s', 8);
  const TX = 100, TY = 540, TW = 1200, ts = 22, tl = Math.round(ts * 1.45);
  const sink = S.ease('30.5s', 26);
  return (
    <>
      <H color={C.gold}>Letting Verus choose</H>
      <PCode x={PX} y={PY} w={1180} s={s} lines={[
        ...head('test_use_forall_succeeds3'),
        {t: ''},
        {t: '{'},
        {t: '    assert(s[3] % 2 == 0);', m: 'p'},
        {t: '}'},
      ]} />
      <SegLine x={lx} y={l4.y} s={s} segs={[
        {t: '        forall|i: int| ', col: 0},
        {t: '#![auto] ', col: 23, o: autoP, c: C.gold},
        {t: '0 <= i < s.len() ==> ', col: 23 + shift},
        {t: '#[trigger] ', col: 44 + shift, o: 1 - offP, c: C.gold},
        {t: 'is_even(', col: lerp(55, 44, offP) + shift},
        {t: 's[i]),', col: sCol},
      ]} />
      {/* brackets measuring the two candidate terms */}
      {S.on('17.9s') && !S.on('24.6s') ? (
        <Svg>
          <path d={`M${lx + sCol * l4.cw},${l4.y - 4} v-10 h${4 * l4.cw} v10`} fill="none" stroke={C.text} strokeWidth={3} opacity={S.lin('17.9s', 8)} />
          <path d={`M${lx + (sCol - 8) * l4.cw},${l4.y - 22} v-10 h${13 * l4.cw} v10`} fill="none" stroke={C.dim} strokeWidth={3} opacity={S.lin('17.9s', 8, 6)} />
        </Svg>
      ) : null}
      {/* the reticle */}
      {S.on('4.3s') ? (
        <Svg>
          <g transform={`translate(${lerp(ret.x + 260, ret.x, retIn)}, ${lerp(ret.y - 120, ret.y, retIn)})`} opacity={retIn}>
            {[0, 1].map(k => (
              <g key={k} opacity={lock ? 1 : k ? 0.35 : 0.5} transform={k && !lock ? 'translate(3,2)' : undefined}>
                <circle r={46} fill="none" stroke={lock ? C.gold : C.slate} strokeWidth={lock ? 4 : 3} />
                <line x1={-62} y1={0} x2={-34} y2={0} stroke={lock ? C.gold : C.slate} strokeWidth={3} />
                <line x1={34} y1={0} x2={62} y2={0} stroke={lock ? C.gold : C.slate} strokeWidth={3} />
                <line x1={0} y1={-62} x2={0} y2={-34} stroke={lock ? C.gold : C.slate} strokeWidth={3} />
                <line x1={0} y1={34} x2={0} y2={62} stroke={lock ? C.gold : C.slate} strokeWidth={3} />
              </g>
            ))}
          </g>
        </Svg>
      ) : null}
      <Cap x={ret.x + 70} y={ret.y - 100} at="4.3s" out="s1" s={26} c={C.slate}>Verus's pick</Cap>
      {/* the terminal */}
      {S.on('s1') ? (
        <div style={{position: 'absolute', left: TX, top: TY, width: TW, height: 450, opacity: S.lin('s1', 10), borderRadius: 14, background: '#0b0c10', border: `2px solid ${C.line}`, overflow: 'hidden'}}>
          <div style={{height: 34, background: C.panel, borderBottom: `1px solid ${C.line}`, ...txt(20, 600, C.dim, true), lineHeight: '34px', paddingLeft: 18}}>terminal</div>
          <div style={{position: 'absolute', left: 18, top: 46, transform: `translateY(${sink * 420}px)`, opacity: 1 - sink * 0.6}}>
            {NOTE.map((r, i) => {
              if (!S.on(r.at)) return null;
              const pulse = r.k === 2 && r.caret && S.on('23.8s') ? Math.sin(Math.min(1, S.lin('23.8s', 18)) * Math.PI) : 0;
              const head = r.t.startsWith('note');
              return (
                <div key={i} style={{fontFamily: MONO, fontSize: ts, lineHeight: `${tl}px`, whiteSpace: 'pre', color: r.caret ? C.gold : head ? C.text : '#c9ced8', fontWeight: head ? 700 : 400, opacity: S.lin(r.at, 8), textShadow: pulse ? `0 0 ${16 * pulse}px ${C.gold}` : undefined, transform: `scale(${1 + 0.04 * pulse})`, transformOrigin: '0 50%'}}>
                  {head ? <><span style={{color: C.blue}}>note</span>{r.t.slice(4)}</> : r.t}
                </div>
              );
            })}
          </div>
          {/* the eyepiece over the long note: two lines in the bright circle, the rest in the dark */}
          {S.on('12.6s') && sink < 0.05 ? (
            <div style={{position: 'absolute', left: 0, top: 46 + 6 * tl - 30, width: TW, height: 3 * tl + 50, opacity: S.lin('12.6s', 10), background: `radial-gradient(ellipse 560px 70px at 520px 52px, transparent 85%, rgba(0,0,0,0.78) 100%)`}}>
              <svg width={TW} height={3 * tl + 50} style={{position: 'absolute', left: 0, top: 0}}><ellipse cx={520} cy={52} rx={560} ry={70} fill="none" stroke={C.slate} strokeWidth={3} /></svg>
            </div>
          ) : null}
          <div style={{position: 'absolute', left: 0, right: 0, top: 400, height: 50, background: '#0b0c10', borderTop: `2px solid ${S.on('30.5s') ? C.slate : 'transparent'}`}} />
          {S.on('14.6s') ? <div style={{position: 'absolute', left: 18, top: lerp(46 + 9 * tl + 8, 60, sink), opacity: S.lin('14.6s', 8), fontFamily: MONO, fontSize: ts, whiteSpace: 'pre'}}><span style={{color: C.dim}}>verification results:: </span><span style={{color: M.ok, fontWeight: 700}}>2 verified, 0 errors</span></div> : null}
        </div>
      ) : null}
      <Illus x={1590} y={150} at="4.3s" />
    </>
  );
};
