// Scenes for section 4: Valid and good triggers
import React from 'react';
import {liquidContours} from '@remotion/effects/liquid-contours';
import {C, M, MONO, H, Svg, rgba, useS, rnd} from '../kit';
import {ErrBlock} from '../verus';
import {Fx, Illus} from '../fx';
import {PCode, pcXY, pcH, Stamp, Ledge, Inst, Cap, Machine, lerp, txt, useFade, useTrack} from '../motifs';

// ---------------------------------------------------------------- F10 What can be a trigger
const HOLES = [
  {k: 'call', g: 'f(·)', w: '12.4s'},
  {k: 'field', g: '.x', w: '13.5s'},
  {k: 'index', g: '[·]', w: '14.6s'},
  {k: 'arithmetic', g: '+', w: '15.3s'},
];
const BAD = [{g: '==', w: '16.6s'}, {g: '<', w: '17.5s'}, {g: '&&', w: '18.6s'}, {g: '||', w: '19.4s'}];
const LIDY = 560, HX0 = 990, HDX = 230;
export const F10: React.FC = () => {
  const S = useS();
  const fade = useFade();
  const wire = S.ease('4.3s', 16);
  const fix = S.on('9.2s');
  const SX = 520, SY = 470;
  const SRC = '        forall|i: int| (#[trigger](0 <= i)) && i < s.len() ==> is_even(s[i]),';
  return (
    <>
      <H color={C.gold}>What can be a trigger</H>
      {/* s1: the stamp and its binder */}
      {S.on('s1') ? (
        <>
          <div style={{position: 'absolute', left: 140, top: 300, opacity: S.lin('s1', 10), padding: '10px 26px', borderRadius: 999, border: `3px solid ${C.teal}`, background: rgba(C.teal, 0.14), ...txt(34, 700, C.teal, true)}}>i</div>
          <div style={{position: 'absolute', left: 120, top: 380, opacity: S.lin('s1', 10), ...txt(24, 600, C.dim)}}>forall|i: int|</div>
          <Stamp x={SX} y={SY} faces={['s[?]']} s={34} vals={[fix ? '3' : null]} o={S.lin('s1', 10)} />
          <Svg>
            <path d={`M220,330 C320,330 380,${SY - 30} ${SX - 2},${SY - 30}`} fill="none" stroke={C.teal} strokeWidth={4} strokeDasharray="600" strokeDashoffset={600 * (1 - wire)} opacity={wire > 0 ? 1 : 0} />
            {fix ? <rect x={SX - 28} y={SY + 8} width={56} height={12} rx={4} fill={C.teal} opacity={S.lin('9.2s', 8)} transform={`translate(${(1 - S.ease('9.2s', 8)) * 40},0)`} /> : null}
          </Svg>
          <Cap x={140} y={500} at="9.2s" s={28} c={C.teal}>each variable gets a value</Cap>
        </>
      ) : null}
      {/* s2: the shape-sorter */}
      {S.on('s2') ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('s2', 12)}}>
          <div style={{position: 'absolute', left: 880, top: LIDY, width: 900, height: 34, borderRadius: 10, background: 'linear-gradient(180deg, #4a5060, #30343f)', border: `2px solid ${C.slate}`}} />
          {HOLES.map((h, i) => (
            <React.Fragment key={h.k}>
              <div style={{position: 'absolute', left: HX0 + i * HDX - 50, top: LIDY + 4, width: 100, height: 24, borderRadius: 8, background: '#0b0c10'}} />
              <div style={{position: 'absolute', left: HX0 + i * HDX - 100, width: 200, top: LIDY + 44, textAlign: 'center', ...txt(24, 700, C.text)}}>{h.k}</div>
              <div style={{position: 'absolute', left: HX0 + i * HDX - 100, width: 200, top: LIDY + 76, textAlign: 'center', ...txt(24, 600, C.dim, true)}}>{h.g}</div>
            </React.Fragment>
          ))}
        </div>
      ) : null}
      {HOLES.map((h, i) => {
        if (!S.on(h.w)) return null;
        const p = S.lin(h.w, 14);
        const y = lerp(270, LIDY + 10, p * p);
        if (p >= 1) return null;
        return <div key={h.k} style={{position: 'absolute', left: HX0 + i * HDX - 45, top: y - 60, width: 90, height: 60, borderRadius: 10, background: rgba(C.gold, 0.25), border: `3px solid ${C.gold}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(30, 700, C.gold, true), clipPath: `inset(0 0 ${Math.max(0, y - LIDY - 4)}px 0)`}}>{h.g}</div>;
      })}
      {BAD.map((b, i) => {
        if (!S.on(b.w)) return null;
        const p = S.lin(b.w, 10), q = S.lin(b.w, 16, 10);
        const x0 = HX0 + i * HDX + HDX / 2 - 45;
        const y = lerp(270, LIDY - 60, p * p) + q * q * 500;
        return <div key={b.g} style={{position: 'absolute', left: x0 + q * 60, top: y, width: 90, height: 60, transform: `rotate(${q * 70}deg)`, transformOrigin: '100% 100%', opacity: 1 - q, borderRadius: 10, background: rgba(C.red, 0.18), border: `3px solid ${C.red}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(30, 700, C.red, true)}}>{b.g}</div>;
      })}
      <Illus x={1590} y={150} at="s2" />
      {/* s3: the illegal trigger, refused before the solver runs */}
      <PCode x={100} y={690} w={1380} s={24} at="s3" lines={[{t: SRC, m: 'p', u: [{a: 23, b: 43, at: '26.6s'}]}]} />
      <Machine x={1600} y={700} s={0.55} at="24.0s" />
      {S.on('24.0s') ? <div style={{position: 'absolute', left: 1600 + 143 * 0.55 - 30, top: 696, width: 100, height: 14, borderRadius: 4, background: C.red, opacity: S.lin('24.0s', 8)}} /> : null}
      <Cap x={1600} y={850} at="24.0s" s={24} c={C.slate}>never runs</Cap>
      <ErrBlock x={100} y={770} w={1380} s={22} at="26.6s" msg="trigger must be a function call, a field access, or arithmetic operator" src={SRC} caret={[23, 20]} />
      {S.on('31.4s') ? (
        <div style={{position: 'absolute', left: 100, top: 936, opacity: S.lin('31.4s', 10), display: 'flex', gap: 20, alignItems: 'center'}}>
          <span style={{padding: '6px 14px', borderRadius: 10, background: '#111318', border: `2px solid ${C.line}`, ...txt(24, 500, C.text, true)}}>#[trigger] (s[i] == 0)</span>
          <span style={{...txt(22, 700, M.bad, true)}}>error: trigger must be a function call, …</span>
        </div>
      ) : null}
      <Cap x={1560} y={895} at="37.1s" s={40} c={C.gold} wt={800}>a term</Cap>
      {S.on('38.1s') ? (
        <div style={{position: 'absolute', left: 1560, top: 950, opacity: S.lin('38.1s', 8), ...txt(36, 700, C.dim)}}>
          not a test
          <div style={{position: 'absolute', left: -4, top: 22, height: 4, width: 190 * S.ease('38.1s', 10), background: M.bad}} />
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- F11 Legal, but useless
const L4 = '        forall|i: int| #[trigger] nonnegative(i) && i < s.len() ==> is_even(s[i]),';
const SCOLS = [36, 39, 49]; // the s in s.len(), the s in s[i] … columns of every s
export const F11: React.FC = () => {
  const S = useS();
  const fade = useFade();
  const track = useTrack();
  const s = 24;
  const wrap = S.ease('3.3s', 18);
  const l4 = pcXY(100, 240, s, 4, 0);
  const nn = pcXY(100, 240, s, 4, 34);
  const sCols = [L4.indexOf('s.len'), L4.indexOf('s[i]')];
  const assertN = pcXY(100, 240, s, 6, 11);
  const bob = Math.sin(S.f / 7) * 10;
  const down = S.on('19.4s') ? S.ease('19.4s', 8) * (1 - S.ease('20.8s', 12)) : 0;
  const stX = lerp(1520, assertN.x + 7 * assertN.cw, down), stY = lerp(470 + bob, assertN.y + 6, down);
  // the dial
  const needle = track([[0, 0.12], ['29.8s', 0.12], ['33.4s', 0.5], ['36.0s', 0.86]], 16);
  const DX = 300, DW = 1000, DY = 730;
  const nCards = Math.round(S.on('29.8s') ? lerp(1, 15, S.lin('29.8s', S.at('46.5s') - S.at('29.8s'))) : 0);
  const flood = S.on('44.2s') ? S.ease('44.2s', 60) : 0;
  const LY = 990;
  return (
    <>
      <H color={C.gold}>Legal, but useless</H>
      <PCode x={100} y={240} w={1220} s={s} lines={[
        {t: 'proof fn test_use_forall_bad2(s: Seq<int>)', m: 'p'},
        {t: '    requires', m: 'p'},
        {t: '        5 <= s.len(),', m: 'p'},
        {t: '', m: 'p'},
        {t: '{'},
        {t: '    assert(nonnegative(3));', m: 'p', at: 's2', tw: true, gold: [{a: 11, b: 25, at: '19.4s'}]},
        {t: '    assert(is_even(s[3])); // FAILS', m: 'p', bad: '15.4s', vout: '19.4s', ok: '19.4s', u: [{a: 11, b: 24, at: '15.4s', out: '19.4s'}]},
        {t: '}'},
      ]} />
      {/* the forall line: the test 0 <= i, then a box closing round it */}
      <div style={{position: 'absolute', left: l4.x, top: l4.y, fontFamily: MONO, fontSize: s, lineHeight: `${l4.lh}px`, whiteSpace: 'pre', color: C.text}}>
        <span>{'        '}</span><span style={{color: M.pf, fontWeight: 700}}>forall</span>|i: <span style={{color: '#e6c07b'}}>int</span>| <span style={{color: C.dim}}>#[trigger]</span> <span style={{opacity: 0}}>nonnegative(i)</span> &amp;&amp; i &lt; {sp('s', S.on('21.8s'))}.len() <span style={{color: M.pf, fontWeight: 700}}>==&gt;</span> is_even({sp('s', S.on('21.8s'))}[i]),
      </div>
      <div style={{position: 'absolute', left: nn.x - 6, top: l4.y + 2, width: 14 * nn.cw + 12, height: l4.lh - 4, borderRadius: 8, border: `2.5px solid ${rgba(C.violet, wrap)}`, background: rgba(C.violet, 0.12 * wrap), clipPath: `inset(0 ${(1 - wrap) * 50}% 0 ${(1 - wrap) * 50}%)`}} />
      <div style={{position: 'absolute', left: nn.x + 3.5 * nn.cw, top: l4.y, opacity: 1 - wrap, fontFamily: MONO, fontSize: s, lineHeight: `${l4.lh}px`, whiteSpace: 'pre', color: C.text}}>0 &lt;= i</div>
      <div style={{position: 'absolute', left: nn.x, top: l4.y, opacity: wrap, fontFamily: MONO, fontSize: s, lineHeight: `${l4.lh}px`, whiteSpace: 'pre', color: C.violet, fontWeight: 700}}>nonnegative(i)</div>
      <PCode x={100} y={575} w={620} s={22} at="3.3s" lines={[{t: 'spec fn nonnegative(i: int) -> bool {', m: 's'}, {t: '    0 <= i', m: 's'}, {t: '}', m: 's'}]} />
      <Cap x={760} y={600} at="9.0s" out="s3" s={28} c={C.green}>accepted: no error</Cap>
      {/* the stamp that never comes down (until something mentions nonnegative) */}
      {S.on('11.4s') ? <Stamp x={stX} y={stY} faces={['nonnegative(?)']} s={26} vals={[S.on('19.4s') ? '3' : null]} o={S.lin('11.4s', 10) * (1 - S.lin('s3', 12))} ink={down} /> : null}
      {S.on('21.8s') && !S.on('s3') ? (
        <>
          <Svg><path d={`M${nn.x + 7 * nn.cw},${l4.y + l4.lh} C${nn.x + 7 * nn.cw},${l4.y + 120} ${nn.x + 200},${l4.y + 120} ${nn.x + 240},${l4.y + 90}`} fill="none" stroke={C.violet} strokeWidth={3} strokeDasharray="5 8" opacity={S.lin('21.8s', 10)} /></Svg>
          <Cap x={nn.x + 250} y={l4.y + 70} at="21.8s" s={26} c={C.violet}>no s in it</Cap>
        </>
      ) : null}
      {/* the liquid flood, behind the ledge and the machine */}
      {flood > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, clipPath: `inset(${lerp(1080, 620, flood)}px 0 0 0)`, opacity: 0.7}}>
          <Fx x={0} y={0} w={1920} h={1080} effects={[liquidContours({firstColor: '#5b6272', secondColor: '#2a2f3a', spacing: 46, scale: 320, complexity: 0.3, smoothness: 0.6, seed: 7, offsetY: -S.f * 1.5, phase: S.f * 0.05})]}><div /></Fx>
        </div>
      ) : null}
      {/* the dial */}
      {S.on('s3') ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('s3', 12)}}>
          <div style={{position: 'absolute', left: DX, top: DY, width: DW, height: 16, borderRadius: 8, background: `linear-gradient(90deg, ${rgba(C.gold, 0.3)}, ${rgba(C.gold, 0.9)})`}} />
          <div style={{position: 'absolute', left: DX - 150, top: DY - 10, ...txt(28, 700, C.text)}}>picky</div>
          <div style={{position: 'absolute', left: DX + DW + 24, top: DY - 10, ...txt(28, 700, C.text)}}>eager</div>
          {[{p: 0.12, t: 'is_even(s[i])', k: '29.8s'}, {p: 0.5, t: 's[i]', k: '33.4s'}, {p: 0.86, t: '0 <= i', k: '36.0s', g: true}].map(m => S.on(m.k) ? (
            <div key={m.t} style={{position: 'absolute', left: DX + m.p * DW - 150, width: 300, top: DY + 30, textAlign: 'center', opacity: S.lin(m.k, 8)}}>
              <div style={txt(26, 700, m.g ? C.slate : C.gold, true)}>{m.t}</div>
              {m.g ? <div style={txt(24, 600, C.slate)}>illegal anyway</div> : null}
            </div>
          ) : null)}
          <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={10} height={10}>
            <polygon points={`${DX + needle * DW - 14},${DY - 30} ${DX + needle * DW + 14},${DY - 30} ${DX + needle * DW},${DY - 2}`} fill={C.text} />
          </svg>
        </div>
      ) : null}
      {S.on('29.8s') ? Array.from({length: nCards}, (_, k) => (
        <Inst key={k} x={120 + (k % 5) * 236 + rnd('cx' + k) * 8} y={LY - 50 - Math.floor(k / 5) * 46} t={`… is_even(s[${(k * 7) % 12}])`} s={22} />
      )) : null}
      <Ledge x={100} y={LY} w={1200} o={S.lin('29.8s', 10)} />
      <Machine x={1540} y={690} s={0.9} at="s4" busy={['s4', '44.2s']} blinkSlow={S.on('45.7s')} />
      <Cap x={1500} y={960} at="44.2s" s={28} c={C.slate}>more junk to wade through</Cap>
      <Illus x={1590} y={150} at="3.3s" />
    </>
  );
};
const sp = (t: string, lit: boolean) => <span style={lit ? {color: C.violet, fontWeight: 700, textShadow: `0 0 12px ${C.violet}`} : undefined}>{t}</span>;
