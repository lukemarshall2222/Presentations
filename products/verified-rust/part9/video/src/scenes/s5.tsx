// Scenes for section 5: Operators that are method calls
import React from 'react';
import {C, M, FONT, MONO, H, In, Svg, rgba, useS, interpolate, CL} from '../kit';
import {CodeCard, paintRust} from '../verus';
import {Illus} from '../fx';
import {Corner, Lb, Cap, lerp, clamp01} from '../motifs';

// ---------------------------------------------------------------- F14 Your type, the same operators
const BAG = [
  {t: 'struct Bag { items: Vec<u64> }', m: 'e' as const},
  {t: 'impl Bag {', m: 'e' as const},
  {t: '    spec fn spec_has(&self, x: u64) -> bool {', m: 's' as const},
  {t: '        self.items@.contains(x)', m: 's' as const},
  {t: '    }', m: 's' as const},
  {t: '    spec fn spec_index(&self, i: int) -> u64 {', m: 's' as const},
  {t: '        self.items@[i]', m: 's' as const},
  {t: '    }', m: 's' as const},
  {t: '}', m: 'e' as const},
];
const CEL = [
  {t: 'struct Celsius { tenths: i32 }', m: 'e' as const},
  {t: 'impl Celsius {', m: 'e' as const},
  {t: '    spec fn view(&self) -> int {', m: 's' as const},
  {t: '        self.tenths / 10', m: 's' as const},
  {t: '    }', m: 's' as const},
  {t: '}', m: 'e' as const},
];
/** A spec expression whose operator is masked by a paper strip; on `lift` the mask flies off and the
    line reads as the method call. */
const Masked: React.FC<{x: number; y: number; pre: string; op: string; post: string; call: string; at: string; lift: string}> = ({x, y, pre, op, post, call, at, lift}) => {
  const S = useS();
  const lp = S.ease(lift, 14);
  const cw = 32 * 0.6;
  return (
    <In at={at} x={x} y={y} from="left">
      <div style={{position: 'relative', fontFamily: MONO, fontSize: 32, whiteSpace: 'pre', color: C.text, height: 48}}>
        <div style={{position: 'absolute', left: 0, top: 0, opacity: 1 - lp}}>{paintRust(pre + op + post, 'a' + pre)}</div>
        <div style={{position: 'absolute', left: 0, top: 0, opacity: lp}}>{paintRust(call, 'b' + call)}</div>
        {lp < 1 ? <div style={{position: 'absolute', left: pre.length * cw - 6, top: -4 - 50 * lp, width: op.length * cw + 12, height: 52, borderRadius: 4, background: '#e9e3d4', opacity: 1 - lp, transform: `rotate(${-14 * lp}deg)`, boxShadow: '0 4px 10px rgba(0,0,0,0.4)'}} /> : null}
      </div>
    </In>
  );
};
export const F14: React.FC = () => {
  const S = useS();
  const CX = 120, CY = 250, cs = 24, lh = cs * 1.45;
  const lineY = (i: number) => CY + cs * 0.5 + i * lh + lh / 2;
  const glow = S.on('30.0s') ? 0.5 + 0.5 * Math.sin((S.f - S.at('30.0s')) / 5) : 0;
  const thread = (k: string, x1: number, y1: number, x2: number, y2: number, c: string) => {
    const p = S.ease(k, 16);
    if (p <= 0) return null;
    return <path d={`M${x1},${y1} C${x1 - 120},${y1} ${x2 + 160},${y2} ${x2},${y2}`} fill="none" stroke={c} strokeWidth={3 + 3 * glow} strokeDasharray={`${2000 * p} 2000`} opacity={0.85} />;
  };
  const temp = S.ease('23.5s', 30);
  return (
    <>
      <H color={C.violet}>Your type, the same operators</H>
      <CodeCard x={CX} y={CY} w={760} s={cs} gut lines={BAG} />
      <CodeCard x={CX} y={640} w={760} s={cs} gut at="s3" lines={CEL} />
      <Lb x={1060} y={238} s={26} c={C.dim}>for a bag b holding 7 and 9:</Lb>
      <Masked x={1060} y={290} pre="b " op="has" post=" 9" call="b.spec_has(9)" at="s1" lift="9.9s" />
      <Masked x={1060} y={370} pre="b " op="!has" post=" 8" call="!b.spec_has(8)" at="12.8s" lift="13.6s" />
      <Masked x={1060} y={450} pre="b" op="[1]" post=" == 9" call="b.spec_index(1) == 9" at="s2" lift="15.8s" />
      <Lb x={1060} y={520} s={26} c={C.green} at="18.6s">all verify, with no hints</Lb>
      <div style={{position: 'absolute', left: 1500, top: 520, display: 'flex', gap: 6, opacity: S.lin('18.6s', 10)}}>
        {[7, 9].map((v, i) => <div key={v} style={{width: 64, height: 50, borderRadius: 8, border: `3px solid ${i === 1 ? C.gold : C.violet}`, background: i === 1 ? rgba(C.gold, 0.25) : undefined, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.text, textAlign: 'center', lineHeight: '44px'}}>{v}</div>)}
      </div>
      <Masked x={1060} y={680} pre="t" op="@" post=" == 21" call="t.view() == 21" at="19.9s" lift="20.6s" />
      {S.on('23.5s') ? (
        <>
          <div style={{position: 'absolute', left: lerp(920, 1150, temp), top: lerp(760, 790, temp), fontFamily: MONO, fontSize: 30, fontWeight: 700, color: S.on('26.5s') ? C.gold : C.text}}>{S.on('26.5s') ? '21' : 'tenths: 215'}</div>
          <Lb x={1060} y={840} s={26} c={C.dim} at="23.5s">a plain spec fn view, no View trait</Lb>
        </>
      ) : null}
      <Svg>
        {thread('9.9s', 1060, 314, CX + 760 - 10, lineY(2), C.violet)}
        {thread('15.8s', 1060, 474, CX + 760 - 10, lineY(5), C.violet)}
        {thread('20.6s', 1060, 704, CX + 760 - 10, 640 + cs * 0.5 + 2 * lh + lh / 2, C.violet)}
      </Svg>
      <Cap at="30.0s" y={890} x={300} w={1500} c={C.violet}>Found by ordinary method lookup: give your type the method, it gets the operator.</Cap>
      <Illus x={1060} y={590} t="masks, threads: illustration" at="s1" />
      <Corner />
    </>
  );
};

// ---------------------------------------------------------------- F15 Two ways to match
const SX = 260, SY = 480;
const Tray: React.FC<{x: number; ok: boolean; lit: number; label: string}> = ({x, ok, lit, label}) => (
  <div style={{position: 'absolute', left: x, top: 720, width: 280, height: 120, borderRadius: '0 0 20px 20px', border: `4px solid ${ok ? C.green : C.red}`, borderTop: 'none', background: rgba(ok ? C.green : C.red, 0.06 + 0.16 * lit)}}>
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 12, textAlign: 'center', fontFamily: FONT, fontSize: 32, fontWeight: 800, color: ok ? C.green : C.red}}>{label}</div>
  </div>
);
const Token: React.FC<{x: number; y: number; t: string; c?: string; o?: number}> = ({x, y, t, c = '#e6c07b', o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, padding: '6px 18px', borderRadius: 12, background: rgba(c, 0.18), border: `3px solid ${c}`, fontFamily: MONO, fontSize: 32, fontWeight: 700, color: c, whiteSpace: 'nowrap'}}>{t}</div>
);
export const F15: React.FC = () => {
  const S = useS();
  const impl = S.on('s2');
  const n1 = S.ease('10.2s', 22), n2 = S.ease('18.5s', 22), sm = S.ease('20.6s', 20);
  const fall = (p: number) => ({x: lerp(1000, SX + 80, Math.min(1, p * 1.6)), y: p < 0.62 ? SY + 20 : lerp(SY + 20, 728, (p - 0.62) / 0.38)});
  const tN1 = fall(n1), tN2 = fall(n2);
  const hook = S.ease('25.6s', 16);
  const fd = S.ease('30.8s', 22);
  return (
    <>
      <H color={C.gold}>Two ways to match</H>
      <div style={{position: 'absolute', left: 260, top: 230, fontFamily: MONO, fontSize: 30, lineHeight: 1.45, whiteSpace: 'pre', color: C.text, background: '#111318', border: `2px solid ${C.line}`, borderRadius: 12, padding: '8px 20px'}}>
        <div><span style={{color: M.pf, fontWeight: 700}}>ensures</span></div>
        <div>{'    r '}<span style={{color: C.bg, background: C.gold, borderRadius: 4, padding: '0 4px'}}>matches</span>{paintRust(' Some(d) ==> d < 10,', 'm')}</div>
        <div>{'    r '}<span style={{color: C.bg, background: C.gold, borderRadius: 4, padding: '0 4px'}}>is</span>{paintRust(' None <== v@.len() == 0,', 'i')}</div>
      </div>
      <Lb x={SX} y={SY - 70} s={30} mono at="1.5s"><span>{paintRust('x matches Some(v) ', 's')}</span><span style={{color: C.gold, fontWeight: 700}}>{impl ? '==>' : '&&'}</span><span>{paintRust(' v > 3', 't')}</span></Lb>
      {/* the stencil */}
      <In at="1.5s" x={SX} y={SY} w={420} h={110} from="fade">
        <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: '#3a404d', border: `3px solid ${C.slate}`}} />
        <div style={{position: 'absolute', left: 40, top: 22, width: 340, height: 66, borderRadius: 33, background: C.bg, border: `3px dashed ${C.dim}`, fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.dim, lineHeight: '60px', paddingLeft: 30, boxSizing: 'border-box'}}>Some(<span style={{display: 'inline-block', width: 70}} />)</div>
      </In>
      <Lb x={SX + 440} y={SY + 34} s={34} mono c={C.gold} at="1.5s">{impl ? '==>' : '&&'}</Lb>
      <Tray x={SX - 60} ok={false} lit={S.on('10.2s', 20) ? 1 : 0} label="false" />
      <Tray x={SX + 260} ok lit={S.on('18.5s', 20) ? 1 : 0} label="true" />
      {S.on('10.2s') && !S.on('s2') ? <Token x={tN1.x - 70} y={tN1.y} t="None" /> : null}
      {S.on('18.5s') && !S.on('20.6s') ? <Token x={tN2.x + 250} y={tN2.y} t="None" /> : null}
      <Lb x={SX + 560} y={760} s={30} c={C.green} at="19.2s" out="s3">no match ⇒ true</Lb>
      {S.on('20.6s') && !S.on('s3') ? (
        <>
          <Token x={lerp(1000, SX + 112, sm)} y={SY + 20} t="Some(5)" />
          <Lb x={SX + 560} y={SY + 100} s={28} c={C.green} at="20.6s" d={18}>Some(5): 5 &gt; 3, both forms true</Lb>
        </>
      ) : null}
      {/* is, and the thin arrow */}
      {S.on('s3') ? (
        <>
          <Lb x={1050} y={250} s={30} mono at="s3"><span>{paintRust('x is None    x !is Some', 'is')}</span></Lb>
          <Lb x={1050} y={310} s={26} c={C.dim} at="s3">is names the variant</Lb>
          <Token x={1080} y={430} t="Some(5)" />
          <div style={{position: 'absolute', left: 1240, top: lerp(470, 380, hook), fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.gold, opacity: S.lin('25.6s', 8)}}>5</div>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            {S.on('25.6s') ? <path d={`M1360,${330} V${lerp(470, 390, hook)} q0,20 -20,20 h-60`} fill="none" stroke={C.gold} strokeWidth={4} opacity={S.lin('25.6s', 8)} /> : null}
          </svg>
          <Lb x={1400} y={430} s={32} mono at="25.6s"><span>{paintRust('x->0 == 5', 'h')}</span></Lb>
        </>
      ) : null}
      {S.on('30.8s') ? (
        <>
          <div style={{position: 'absolute', left: 1080, top: 580, width: 300, height: 80, borderRadius: 14, border: `3px solid ${C.blue}`, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.blue, textAlign: 'center', lineHeight: '74px'}}>first_digit</div>
          <Token x={lerp(1170, SX + 330, fd)} y={fd < 0.5 ? lerp(670, SY + 20, fd * 2) : lerp(SY + 20, 728, (fd - 0.5) * 2)} t="None" />
          <Lb x={1080} y={690} s={28} c={C.green} at="31.6s" d={10}>finds nothing: nothing to check</Lb>
        </>
      ) : null}
      <Illus x={1500} y={880} t="stencil, trays: illustration" at="1.5s" />
      <Corner blink={5} at={0} />
    </>
  );
};
