// Chapters 8 and 9: invariants Why3 can guess; close.
import React from 'react';
import {exposure} from '@remotion/effects/exposure';
import {C, FONT, MONO, rgba, useS} from '../kit';
import {Fx} from '../series';
import {Code4, At, Txt, Head, Slip, lerp, SEC, REMIND, INK, W, ATTR} from '../p4';
import {Wall, Prover} from './a';

// ---------------------------------------------------------------- S0801 Inferred invariants: a photo developing
const INCR = `let incr[@infer:4:Polyhedra](x:int) : int
  ensures { result = max x 0 }
= let i = ref 0 in
  while !i < x do
    variant { x - !i }
    incr i;
  done;
  !i`;
const GOALS = [
  ["incr'vc [VC for incr]", 0], ['split_vc', 1],
  ['0 [infer-loop (loop invariant init)]', 2], ['1 [loop variant decrease]', 2],
  ['2 [infer-loop (loop invariant preservation)]', 2], ['3 [postcondition]', 2],
] as const;
export const S0801: React.FC = () => {
  const S = useS();
  const dev = S.ease('goals', 50);
  const stops = 5 * (1 - dev);
  const PH = {x: 1010, y: 270, w: 820, h: 360};
  return (
    <>
      <Head c={SEC[7]}>Invariants Why3 can guess</Head>
      <At x={70} y={240} w={880}><Code4 code={INCR} size={26} tag="shortened" w={880} hl={[1]} hlColor={ATTR} /></At>
      <At at="flag" x={70} y={616} w={880}><Code4 code="$ why3 ide incr.mlw --debug=infer:loop" lang="shell" size={26} w={880} /></At>
      <At at="flag" d={10} x={80} y={704} w={880}><Txt s={26} c={C.dim}>default: Polyhedra, widening 3 · needs a build with this optional feature</Txt></At>
      <At at="dom" x={70} y={764} w={880}>
        <span style={{fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.text, background: rgba(ATTR, 0.15), border: `2px solid ${ATTR}`, borderRadius: 10, padding: '4px 14px'}}>
          <span style={{color: ATTR}}>[@infer:4:Polyhedra]</span> = <span style={{color: ATTR}}>[@infer:Polyhedra:4]</span>
        </span>
      </At>
      {/* the developing tray */}
      <At at="never" x={PH.x - 30} y={PH.y - 30} w={PH.w + 60} h={PH.h + 60} rise={0}>
        <div style={{width: '100%', height: '100%', borderRadius: 20, background: 'linear-gradient(180deg, #2a1f1a, #1a1411)', border: '3px solid #4a3a2c', boxShadow: 'inset 0 0 40px rgba(0,0,0,0.6)'}} />
      </At>
      {S.on('never') ? (
        <Fx x={PH.x} y={PH.y + (1 - S.ease('never', 30)) * 20} w={PH.w} h={PH.h} effects={[exposure({stops: S.on('goals') ? stops : 5})]}>
          <div style={{width: PH.w, height: PH.h, background: '#f6f4ee', padding: '24px 28px', boxSizing: 'border-box', color: '#222'}}>
            {GOALS.map(([t, d], i) => {
              const inf = /infer-loop/.test(t);
              return <div key={i} style={{fontFamily: MONO, fontSize: 26, fontWeight: inf ? 800 : 500, color: inf ? '#7a3c00' : '#222', paddingLeft: d * 30, height: 50, display: 'flex', alignItems: 'center',
                background: inf ? 'rgba(224,168,74,0.35)' : undefined, borderRadius: 6, whiteSpace: 'nowrap'}}>{t}</div>;
            })}
          </div>
        </Fx>
      ) : null}
      <At at="never" d={10} x={PH.x} y={PH.y + PH.h + 44} w={PH.w}><Txt s={26} c={C.dim} i>the goals, after splitting · the code card gains no invariant line</Txt></At>
      <At at="dbg" x={70} y={860} w={1780}>
        <div style={{display: 'flex', flexWrap: 'wrap', gap: 14}}>
          {[['infer:print_cfg', 'writes inferdbg.dot'], ['infer:print_ai_result', ''], ['print:inferred_invs', ''], ['print:domains_loop', '']].map(([f, n], i) => (
            <span key={f} style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.teal, border: `2px solid ${C.teal}`, background: rgba(C.teal, 0.12), borderRadius: 30, padding: '4px 16px', opacity: S.lin('dbg', 10, i * 6)}}>
              {f}{n ? <span style={{fontFamily: FONT, fontWeight: 500, color: C.dim}}> · {n}</span> : null}
            </span>
          ))}
        </div>
      </At>
      <At at="lim" x={70} y={940} w={1780}><Txt s={28} c={W.unknown} w={700}>limitation: only loops inside non-recursive let declarations</Txt></At>
    </>
  );
};

// ---------------------------------------------------------------- S0901 The question, read: back through the slot
const WX = 560;
export const S0901: React.FC = () => {
  const S = useS();
  const tabs = REMIND.map((_, i) => S.ease('tabs', 12, i * 10));
  const out = S.ease('read', 40);
  const fade = 1 - S.lin('read', 20);
  const SW = 1100, SH = 170, sx = lerp(680, 960 - SW / 2, out), sy = lerp(450, 300, out), sc = lerp(1, 1.3, out);
  const top = REMIND.slice(0, 4), bot = REMIND.slice(4);
  const TW = [170, 170, 300, 290], BW = [320, 140, 140, 120];
  const tabRow = (items: string[], ws: number[], off: number, up: boolean) => {
    let x = 30;
    return items.map((t, j) => {
      const i = j + off, p = tabs[i];
      const el = (
        <div key={i} style={{position: 'absolute', left: x, top: up ? -58 + (1 - p) * 58 : SH - 12 - (1 - p) * 58, width: ws[j], height: 70, borderRadius: up ? '14px 14px 0 0' : '0 0 14px 14px',
          background: SEC_TAB(i), opacity: p > 0 ? 1 : 0, display: 'flex', alignItems: up ? 'flex-start' : 'flex-end', justifyContent: 'center', padding: up ? '12px 0 0' : '0 0 12px', boxSizing: 'border-box',
          fontFamily: /[@_/·+]/.test(t) ? MONO : FONT, fontSize: 24, fontWeight: 800, color: C.bg, whiteSpace: 'nowrap'}}>{t}</div>
      );
      x += ws[j] + 12;
      return el;
    });
  };
  return (
    <>
      <div style={{opacity: fade}}>
        <Prover x={WX + 80} y={250} w={1220} h={560} lit={0.5} />
        <Wall p={1} x={WX} />
      </div>
      <div style={{position: 'absolute', left: sx, top: sy, width: SW, height: SH, transform: `scale(${sc})`, transformOrigin: '50% 50%', opacity: S.lin('slip', 10)}}>
        {tabRow(top, TW, 0, true)}
        {tabRow(bot, BW, 4, false)}
        <div style={{position: 'absolute', inset: 0}}>
          <Slip head="f'vc" w={SW} h={SH}>
            <div style={{fontFamily: MONO, fontSize: 44, fontWeight: 700, color: INK, whiteSpace: 'nowrap'}}>∀ x₁ … xₙ.  Pre ⇒ WP(body, Post)</div>
          </Slip>
        </div>
      </div>
      {S.on('read') ? (
        <div style={{position: 'absolute', left: 0, top: 740, width: 1920, textAlign: 'center', opacity: S.ease('read', 16, 20), fontFamily: FONT, fontSize: 96, fontWeight: 800, color: C.text}}>Read the question.</div>
      ) : null}
    </>
  );
};
const SEC_TAB = (i: number) => SEC[i];
